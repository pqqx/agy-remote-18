// SPDX-License-Identifier: AGPL-3.0-only
//! A minimal JSON-RPC 2.0 client for `agy acp` (the Agent Client Protocol over stdio).
//!
//! Requests we make are matched to replies by numeric id. Everything agy sends on its own
//! (session updates and requests such as permission prompts) is fanned out on a broadcast
//! channel so several listeners can follow one process.

use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::process::Stdio;
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{Arc, Mutex as StdMutex, OnceLock};
use std::time::Duration;

use serde_json::{Value, json};
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::process::{Child, ChildStdin, Command};
use tokio::sync::{Mutex, broadcast, oneshot};

#[cfg(windows)]
pub(crate) mod win_job {
    use std::ffi::c_void;
    use std::mem::{size_of, zeroed};
    use std::ptr::null;

    const JOB_OBJECT_EXTENDED_LIMIT_INFORMATION: u32 = 9;
    const JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE: u32 = 0x0000_2000;

    #[repr(C)]
    struct JobObjectBasicLimitInformation {
        per_process_user_time_limit: i64,
        per_job_user_time_limit: i64,
        limit_flags: u32,
        minimum_working_set_size: usize,
        maximum_working_set_size: usize,
        active_process_limit: u32,
        affinity: usize,
        priority_class: u32,
        scheduling_class: u32,
    }

    #[repr(C)]
    struct IoCounters {
        read_operation_count: u64,
        write_operation_count: u64,
        other_operation_count: u64,
        read_transfer_count: u64,
        write_transfer_count: u64,
        other_transfer_count: u64,
    }

    #[repr(C)]
    struct JobObjectExtendedLimitInformation {
        basic_limit_information: JobObjectBasicLimitInformation,
        io_info: IoCounters,
        process_memory_limit: usize,
        job_memory_limit: usize,
        peak_process_memory_used: usize,
        peak_job_memory_used: usize,
    }

    #[link(name = "kernel32")]
    unsafe extern "system" {
        fn CreateJobObjectW(lp_job_attributes: *const c_void, lp_name: *const u16) -> *mut c_void;
        fn SetInformationJobObject(
            h_job: *mut c_void,
            job_object_information_class: u32,
            lp_job_object_information: *const c_void,
            cb_job_object_information_length: u32,
        ) -> i32;
        fn AssignProcessToJobObject(h_job: *mut c_void, h_process: *mut c_void) -> i32;
        fn TerminateJobObject(h_job: *mut c_void, u_exit_code: u32) -> i32;
        fn CloseHandle(h_object: *mut c_void) -> i32;
    }

    pub(crate) struct ProcessTreeJob {
        handle: *mut c_void,
    }

    unsafe impl Send for ProcessTreeJob {}
    unsafe impl Sync for ProcessTreeJob {}

    impl ProcessTreeJob {
        pub(crate) fn new() -> Option<Self> {
            unsafe {
                let handle = CreateJobObjectW(null(), null());
                if handle.is_null() {
                    return None;
                }
                let mut info: JobObjectExtendedLimitInformation = zeroed();
                info.basic_limit_information.limit_flags = JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE;
                let ok = SetInformationJobObject(
                    handle,
                    JOB_OBJECT_EXTENDED_LIMIT_INFORMATION,
                    (&info as *const JobObjectExtendedLimitInformation).cast(),
                    size_of::<JobObjectExtendedLimitInformation>() as u32,
                );
                if ok == 0 {
                    CloseHandle(handle);
                    return None;
                }
                Some(Self { handle })
            }
        }

        pub(crate) fn assign_raw(&self, process_handle: *mut c_void) -> bool {
            if process_handle.is_null() {
                return false;
            }
            unsafe { AssignProcessToJobObject(self.handle, process_handle) != 0 }
        }

        pub(crate) fn terminate(&self) {
            unsafe {
                TerminateJobObject(self.handle, 1);
            }
        }
    }

    impl Drop for ProcessTreeJob {
        fn drop(&mut self) {
            unsafe {
                TerminateJobObject(self.handle, 1);
                CloseHandle(self.handle);
            }
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn job_object_initializes() {
            #[cfg(target_pointer_width = "64")]
            assert_eq!(size_of::<JobObjectExtendedLimitInformation>(), 144);
            let job = ProcessTreeJob::new();
            assert!(job.is_some());
        }
    }
}

/// Something agy sent that is not a reply to one of our calls.
#[derive(Clone, Debug)]
pub enum Inbound {
    /// A `session/update` notification.
    Update { session_id: String, update: Value },
    /// agy asks us something (for example `session/request_permission`).
    Request { id: Value, method: String, params: Value },
    /// The process closed its stdout.
    Exited,
}

type Waiter = oneshot::Sender<Result<Value, String>>;

pub struct AcpProcess {
    writer: Mutex<Option<ChildStdin>>,
    waiting: StdMutex<HashMap<u64, Waiter>>,
    counter: AtomicU64,
    events: broadcast::Sender<Inbound>,
    child: Mutex<Option<Child>>,
    #[cfg(windows)]
    job: StdMutex<Option<win_job::ProcessTreeJob>>,
    running: AtomicBool,
    info: OnceLock<Value>,
}

/// A JSON-RPC 2.0 message with the given members.
fn rpc<const N: usize>(members: [(&str, Value); N]) -> Value {
    let mut obj = serde_json::Map::new();
    obj.insert("jsonrpc".to_owned(), Value::from("2.0"));
    obj.extend(members.into_iter().map(|(k, v)| (k.to_owned(), v)));
    Value::Object(obj)
}

/// Where the agy binary lives: `~/.gemini/bin/agy`, else the first `agy` on `PATH`.
pub fn find_agy() -> Option<PathBuf> {
    // Windows looks for agy.exe (then .cmd/.bat shims); Unix for plain `agy`.
    let names: &[&str] = if cfg!(windows) { &["agy.exe", "agy.cmd", "agy.bat"] } else { &["agy"] };
    let home = crate::home_dir();
    let mut dirs: Vec<PathBuf> = home.iter().map(|h| h.join(".gemini").join("bin")).collect();
    dirs.extend(std::env::var_os("PATH").into_iter().flat_map(|v| std::env::split_paths(&v).collect::<Vec<_>>()));
    // Services start with a bare PATH, so also try the usual per-user and system spots.
    if let Some(h) = &home {
        dirs.push(h.join(".local").join("bin"));
    }
    if cfg!(windows) {
        if let Some(local) = std::env::var_os("LOCALAPPDATA").map(PathBuf::from) {
            dirs.push(local.join("agy").join("bin"));
            dirs.push(local.join("Programs").join("agy"));
            dirs.push(local.join("Programs").join("Antigravity").join("bin"));
        }
        if let Some(appdata) = std::env::var_os("APPDATA").map(PathBuf::from) {
            dirs.push(appdata.join("npm"));
        }
    } else {
        dirs.extend(["/usr/local/bin", "/opt/homebrew/bin", "/usr/bin"].map(PathBuf::from));
    }
    dirs.iter().flat_map(|d| names.iter().map(move |n| d.join(n))).find(|p| runnable(p))
}

/// Keeps console programs started from the background connector from opening a window.
#[cfg(windows)]
pub const CREATE_NO_WINDOW: u32 = 0x0800_0000;

/// A regular file with some execute bit set (any regular file off Unix).
fn runnable(p: &Path) -> bool {
    match std::fs::metadata(p) {
        Ok(m) if m.is_file() => has_exec_bit(&m),
        _ => false,
    }
}

#[cfg(unix)]
fn has_exec_bit(m: &std::fs::Metadata) -> bool {
    std::os::unix::fs::PermissionsExt::mode(&m.permissions()) & 0o111 > 0
}

#[cfg(not(unix))]
fn has_exec_bit(_: &std::fs::Metadata) -> bool {
    true
}

impl AcpProcess {
    /// Starts `agy [--log-file <path>] acp` in `cwd` and performs the `initialize` handshake.
    pub async fn start(cwd: &Path, log_file: Option<&Path>, app_data_dir: Option<&str>) -> Result<Arc<Self>, String> {
        let binary = find_agy().ok_or("agy CLI not found: install Antigravity's agy CLI (looked in ~/.gemini/bin, PATH and ~/.local/bin)")?;
        let mut cmd = Command::new(&binary);
        if let Some(log) = log_file {
            cmd.arg("--log-file").arg(log);
        }
        cmd.arg("acp");
        if let Some(dir) = app_data_dir.filter(|d| !d.is_empty() && *d != "antigravity-cli") {
            cmd.arg("--app-data-dir").arg(dir);
        }
        cmd.current_dir(cwd)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .kill_on_drop(true);
        #[cfg(windows)]
        cmd.creation_flags(CREATE_NO_WINDOW);
        let mut child = match cmd.spawn() {
            Ok(c) => c,
            Err(e) => return Err(format!("failed to start {}: {e}", binary.display())),
        };
        #[cfg(windows)]
        let job = {
            let j = win_job::ProcessTreeJob::new();
            if let (Some(job_ref), Some(raw)) = (&j, child.raw_handle()) {
                let _ = job_ref.assign_raw(raw);
            }
            j
        };
        let stdin = child.stdin.take().ok_or("agy acp has no stdin")?;
        let stdout = child.stdout.take().ok_or("agy acp has no stdout")?;
        let (events, _) = broadcast::channel(4096);
        let proc = Arc::new(Self {
            writer: Mutex::new(Some(stdin)),
            waiting: StdMutex::new(HashMap::new()),
            counter: AtomicU64::new(1),
            events,
            child: Mutex::new(Some(child)),
            #[cfg(windows)]
            job: StdMutex::new(job),
            running: AtomicBool::new(true),
            info: OnceLock::new(),
        });

        let reader_side = Arc::downgrade(&proc);
        let mut lines = BufReader::with_capacity(1024 * 1024, stdout).lines();
        tokio::spawn(async move {
            while let Ok(Some(line)) = lines.next_line().await {
                let Some(proc_ref) = reader_side.upgrade() else { break };
                if let Ok(msg) = serde_json::from_str::<Value>(&line) {
                    proc_ref.route(msg);
                }
            }
            if let Some(proc_ref) = reader_side.upgrade() {
                proc_ref.running.store(false, Ordering::SeqCst);
                let orphans: Vec<Waiter> = match proc_ref.waiting.lock() {
                    Ok(mut map) => map.drain().map(|(_, w)| w).collect(),
                    Err(_) => Vec::new(),
                };
                for w in orphans {
                    let _ = w.send(Err("agy acp exited".into()));
                }
                let _ = proc_ref.events.send(Inbound::Exited);
            }
        });

        let hello = json!({ "protocolVersion": 1, "clientCapabilities": { "elicitation": { "form": {} } } });
        let reply = match proc.call("initialize", hello, Duration::from_secs(30)).await {
            Ok(r) => r,
            Err(e) => {
                proc.kill().await;
                return Err(e);
            }
        };
        let agent = reply.get("agentInfo").cloned().unwrap_or_default();
        proc.info.get_or_init(|| agent);
        Ok(proc)
    }

    /// What agy said about itself in `initialize` (`name`, `version`, …), or null.
    pub fn agent_info(&self) -> Value {
        self.info.get().cloned().unwrap_or(Value::Null)
    }

    fn route(&self, msg: Value) {
        let method = msg.get("method").and_then(Value::as_str);
        let id = msg.get("id");
        match (method, id) {
            (None, Some(id)) => {
                let Some(num) = id.as_u64() else { return };
                let waiter = self.waiting.lock().ok().and_then(|mut m| m.remove(&num));
                let Some(waiter) = waiter else { return };
                let outcome = match msg.get("error") {
                    Some(e) => Err(e
                        .get("message")
                        .and_then(Value::as_str)
                        .unwrap_or("agent error")
                        .to_string()),
                    None => Ok(msg.get("result").cloned().unwrap_or(Value::Null)),
                };
                let _ = waiter.send(outcome);
            }
            (Some(m), Some(id)) => {
                let _ = self.events.send(Inbound::Request {
                    id: id.clone(),
                    method: m.to_string(),
                    params: msg.get("params").cloned().unwrap_or_default(),
                });
            }
            (Some("session/update"), None) => {
                let body = &msg["params"];
                let update = body["update"].clone();
                let session_id = body["sessionId"].as_str().map(str::to_owned).unwrap_or_default();
                let _ = self.events.send(Inbound::Update { session_id, update });
            }
            _ => {}
        }
    }

    async fn send_line(&self, msg: &Value) -> Result<(), String> {
        let mut bytes = msg.to_string().into_bytes();
        bytes.push(b'\n');
        let mut guard = self.writer.lock().await;
        let Some(w) = guard.as_mut() else {
            return Err("agy acp stdin closed".into());
        };
        if let Err(e) = w.write_all(&bytes).await {
            return Err(format!("agy acp write: {e}"));
        }
        match w.flush().await {
            Ok(()) => Ok(()),
            Err(e) => Err(format!("agy acp flush: {e}")),
        }
    }

    /// Sends a request and waits for its reply (or `timeout`).
    pub async fn call(&self, method: &str, params: Value, timeout: Duration) -> Result<Value, String> {
        let id = self.counter.fetch_add(1, Ordering::SeqCst);
        let (done, reply) = oneshot::channel();
        if let Ok(mut m) = self.waiting.lock() {
            m.insert(id, done);
        }
        let forget = || {
            if let Ok(mut m) = self.waiting.lock() {
                m.remove(&id);
            }
        };
        let frame = rpc([("id", json!(id)), ("method", json!(method)), ("params", params)]);
        if let Err(e) = self.send_line(&frame).await {
            forget();
            return Err(e);
        }
        match tokio::time::timeout(timeout, reply).await {
            Ok(Ok(outcome)) => outcome,
            Ok(Err(_)) => Err("agy acp dropped the request".into()),
            Err(_) => {
                forget();
                Err(format!("{method} timed out"))
            }
        }
    }

    pub async fn notify(&self, method: &str, params: Value) -> Result<(), String> {
        self.send_line(&rpc([("method", json!(method)), ("params", params)])).await
    }

    pub async fn respond(&self, id: Value, result: Value) -> Result<(), String> {
        self.send_line(&rpc([("id", id), ("result", result)])).await
    }

    pub async fn respond_unsupported(&self, id: Value, method: &str) -> Result<(), String> {
        let message = format!("unsupported: {method}");
        self.send_line(&rpc([("id", id), ("error", json!({ "message": message, "code": -32601 }))])).await
    }

    pub fn subscribe(&self) -> broadcast::Receiver<Inbound> {
        self.events.subscribe()
    }

    pub async fn kill(&self) {
        self.running.store(false, Ordering::SeqCst);
        let _ = self.writer.lock().await.take();
        if let Some(mut child) = self.child.lock().await.take() {
            if tokio::time::timeout(Duration::from_millis(500), child.wait()).await.is_err() {
                #[cfg(windows)]
                if let Ok(mut slot) = self.job.lock()
                    && let Some(job) = slot.take()
                {
                    job.terminate();
                }
                let _ = child.kill().await;
                let _ = child.wait().await;
            }
        }
        #[cfg(windows)]
        if let Ok(mut slot) = self.job.lock() {
            let _ = slot.take();
        }
    }

    pub fn is_alive(&self) -> bool {
        self.running.load(Ordering::SeqCst)
    }
}
