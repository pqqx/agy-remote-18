// SPDX-License-Identifier: AGPL-3.0-only
//! Built-in PWA web server for AGY Remote over HTTP + Server-Sent Events.

use std::convert::Infallible;
use std::net::SocketAddr;
use std::path::{Path, PathBuf};
use std::pin::Pin;
use std::sync::Arc;
use std::task::{Context, Poll};
use std::time::Duration;

use axum::extract::{DefaultBodyLimit, Query, State};
use axum::http::header::{CACHE_CONTROL, CONTENT_TYPE, COOKIE, LOCATION, SET_COOKIE};
use axum::http::{HeaderMap, HeaderName, HeaderValue, StatusCode};
use axum::response::sse::{Event, KeepAlive, Sse};
use axum::response::{IntoResponse, Response};
use axum::routing::{get, post};
use axum::{Json, Router};
use data_encoding::HEXLOWER;
use serde::Deserialize;
use serde_json::{Value, json};
use tokio::sync::mpsc;
use tokio_stream::Stream;
use tracing::{info, warn};

use crate::bridge::Bridge;

pub const DEFAULT_WEB_ADDR: &str = "127.0.0.1:18492";
const COOKIE_NAME: &str = "agy_web_token";
const MAX_BODY_BYTES: usize = 24 * 1024 * 1024;

const INDEX_HTML: &str = include_str!("web_assets/index.html");
const APP_CSS: &str = include_str!("web_assets/app.css");
const APP_JS: &str = include_str!("web_assets/app.js");
const MANIFEST_JSON: &str = include_str!("web_assets/manifest.webmanifest");
const SW_JS: &str = include_str!("web_assets/sw.js");
const ICON_192: &[u8] = include_bytes!("web_assets/icon-192.png");
const ICON_512: &[u8] = include_bytes!("web_assets/icon-512.png");
const APPLE_ICON: &[u8] = include_bytes!("web_assets/apple-touch-icon.png");

#[derive(Clone)]
struct WebState {
    bridge: Arc<Bridge>,
    dir: PathBuf,
}

#[derive(Deserialize)]
struct IndexQuery {
    token: Option<String>,
}

#[derive(Deserialize)]
struct AuthBody {
    token: String,
}

#[derive(Deserialize)]
struct RpcBody {
    method: String,
    #[serde(default)]
    params: Value,
}

pub fn configured_web_addr(dir: &Path) -> Option<String> {
    let raw = std::fs::read(dir.join("config.json"))
        .ok()
        .and_then(|b| serde_json::from_slice::<Value>(&b).ok())
        .unwrap_or(Value::Null);
    if matches!(raw.get("web_enabled"), Some(Value::Bool(false))) {
        return None;
    }
    match raw.get("web_addr").and_then(Value::as_str) {
        Some(s) if s.eq_ignore_ascii_case("off") || s.trim().is_empty() => None,
        Some(s) => Some(s.trim().to_string()),
        None => Some(DEFAULT_WEB_ADDR.to_string()),
    }
}

pub fn ensure_web_token(dir: &Path) -> Result<String, String> {
    let path = dir.join("web_token");
    if let Ok(raw) = std::fs::read_to_string(&path) {
        let t = raw.trim().to_string();
        if t.len() >= 32 {
            return Ok(t);
        }
    }
    reset_web_token(dir)
}

pub fn reset_web_token(dir: &Path) -> Result<String, String> {
    let token = HEXLOWER.encode(&rand::random::<[u8; 32]>());
    crate::write_private_file(&dir.join("web_token"), token.as_bytes())?;
    Ok(token)
}

fn current_token(dir: &Path) -> Option<String> {
    std::fs::read_to_string(dir.join("web_token"))
        .ok()
        .map(|s| s.trim().to_string())
        .filter(|s| s.len() >= 32)
}

fn ct_eq(a: &str, b: &str) -> bool {
    let (ab, bb) = (a.as_bytes(), b.as_bytes());
    if ab.len() != bb.len() {
        return false;
    }
    let mut diff = 0u8;
    for (x, y) in ab.iter().zip(bb.iter()) {
        diff |= x ^ y;
    }
    diff == 0
}

fn extract_token(headers: &HeaderMap) -> Option<String> {
    if let Some(auth) = headers.get("authorization").and_then(|v| v.to_str().ok())
        && let Some(bearer) = auth.strip_prefix("Bearer ").or_else(|| auth.strip_prefix("bearer "))
    {
        return Some(bearer.trim().to_string());
    }
    let cookie_hdr = headers.get(COOKIE)?.to_str().ok()?;
    for part in cookie_hdr.split(';') {
        if let Some((k, v)) = part.trim().split_once('=')
            && k.trim() == COOKIE_NAME
        {
            return Some(v.trim().to_string());
        }
    }
    None
}

fn is_authenticated(dir: &Path, headers: &HeaderMap) -> bool {
    let Some(expected) = current_token(dir) else { return false };
    let Some(given) = extract_token(headers) else { return false };
    ct_eq(&expected, &given)
}

fn auth_cookie(token: &str) -> String {
    format!("{COOKIE_NAME}={token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=31536000")
}

fn security_headers(res: &mut Response) {
    let h = res.headers_mut();
    h.insert(HeaderName::from_static("x-content-type-options"), HeaderValue::from_static("nosniff"));
    h.insert(HeaderName::from_static("x-frame-options"), HeaderValue::from_static("DENY"));
    h.insert(HeaderName::from_static("referrer-policy"), HeaderValue::from_static("no-referrer"));
}

fn static_resp(content_type: &'static str, body: impl IntoResponse, cache: &'static str) -> Response {
    let mut res = body.into_response();
    let h = res.headers_mut();
    h.insert(CONTENT_TYPE, HeaderValue::from_static(content_type));
    h.insert(CACHE_CONTROL, HeaderValue::from_static(cache));
    security_headers(&mut res);
    res
}

async fn handle_index(State(st): State<WebState>, Query(q): Query<IndexQuery>) -> Response {
    if let Some(tok) = q.token
        && let Some(expected) = current_token(&st.dir)
        && ct_eq(tok.trim(), &expected)
    {
        let mut res = StatusCode::FOUND.into_response();
        let h = res.headers_mut();
        h.insert(LOCATION, HeaderValue::from_static("/"));
        if let Ok(c) = HeaderValue::from_str(&auth_cookie(&expected)) {
            h.insert(SET_COOKIE, c);
        }
        security_headers(&mut res);
        return res;
    }
    static_resp("text/html; charset=utf-8", INDEX_HTML, "no-cache")
}

async fn handle_session(State(st): State<WebState>, headers: HeaderMap) -> Response {
    if is_authenticated(&st.dir, &headers) {
        Json(json!({ "ok": true, "authenticated": true })).into_response()
    } else {
        (StatusCode::UNAUTHORIZED, Json(json!({ "ok": false, "authenticated": false }))).into_response()
    }
}

async fn handle_auth(State(st): State<WebState>, Json(body): Json<AuthBody>) -> Response {
    let Some(expected) = current_token(&st.dir) else {
        return (StatusCode::INTERNAL_SERVER_ERROR, Json(json!({ "ok": false }))).into_response();
    };
    if !ct_eq(body.token.trim(), &expected) {
        return (StatusCode::UNAUTHORIZED, Json(json!({ "ok": false, "error": "invalid token" }))).into_response();
    }
    let mut res = Json(json!({ "ok": true })).into_response();
    if let Ok(c) = HeaderValue::from_str(&auth_cookie(&expected)) {
        res.headers_mut().insert(SET_COOKIE, c);
    }
    security_headers(&mut res);
    res
}

async fn handle_logout() -> Response {
    let mut res = Json(json!({ "ok": true })).into_response();
    res.headers_mut().insert(
        SET_COOKIE,
        HeaderValue::from_static("agy_web_token=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0"),
    );
    security_headers(&mut res);
    res
}

async fn handle_rpc(State(st): State<WebState>, headers: HeaderMap, Json(body): Json<RpcBody>) -> Response {
    if !is_authenticated(&st.dir, &headers) {
        return (StatusCode::UNAUTHORIZED, Json(json!({ "ok": false, "error": { "code": "unauthorized", "message": "sign in required" } }))).into_response();
    }
    let reply = st
        .bridge
        .handle("web", &body.method, &body.params)
        .await
        .unwrap_or_else(|m| json!({ "ok": false, "error": { "code": "internal", "message": m } }));
    Json(reply).into_response()
}

struct TurnStream {
    rx: mpsc::UnboundedReceiver<Value>,
    bridge: Arc<Bridge>,
    request_id: String,
    finished: bool,
}

impl Stream for TurnStream {
    type Item = Result<Event, Infallible>;

    fn poll_next(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Option<Self::Item>> {
        match Pin::new(&mut self.rx).poll_recv(cx) {
            Poll::Ready(Some(val)) => Poll::Ready(Some(Ok(Event::default().data(val.to_string())))),
            Poll::Ready(None) => {
                self.finished = true;
                Poll::Ready(None)
            }
            Poll::Pending => Poll::Pending,
        }
    }
}

impl Drop for TurnStream {
    fn drop(&mut self) {
        if !self.finished {
            let bridge = Arc::clone(&self.bridge);
            let rid = self.request_id.clone();
            tokio::spawn(async move {
                bridge.detach_request(&rid).await;
            });
        }
    }
}

async fn handle_turn_start(State(st): State<WebState>, headers: HeaderMap, Json(params): Json<Value>) -> Response {
    if !is_authenticated(&st.dir, &headers) {
        return (StatusCode::UNAUTHORIZED, Json(json!({ "ok": false, "error": { "code": "unauthorized", "message": "sign in required" } }))).into_response();
    }
    let request_id = format!("web-{}", HEXLOWER.encode(&rand::random::<[u8; 12]>()));
    let rx = st.bridge.start_prompt(request_id.clone(), params);
    let stream = TurnStream { rx, bridge: Arc::clone(&st.bridge), request_id, finished: false };
    Sse::new(stream)
        .keep_alive(KeepAlive::new().interval(Duration::from_secs(15)).text("ping"))
        .into_response()
}

pub fn spawn(dir: PathBuf, bridge: Arc<Bridge>) {
    let Some(addr_str) = configured_web_addr(&dir) else {
        info!("web UI disabled");
        return;
    };
    let addr: SocketAddr = match addr_str.parse() {
        Ok(a) => a,
        Err(e) => {
            warn!("invalid web_addr {addr_str:?}: {e}");
            return;
        }
    };
    if let Err(e) = ensure_web_token(&dir) {
        warn!("could not initialize web_token: {e}");
        return;
    }

    let state = WebState { bridge, dir };
    let app = Router::new()
        .route("/", get(handle_index))
        .route("/app.css", get(|| async { static_resp("text/css; charset=utf-8", APP_CSS, "no-cache") }))
        .route("/app.js", get(|| async { static_resp("application/javascript; charset=utf-8", APP_JS, "no-cache") }))
        .route("/manifest.webmanifest", get(|| async { static_resp("application/manifest+json; charset=utf-8", MANIFEST_JSON, "no-cache") }))
        .route("/sw.js", get(|| async { static_resp("application/javascript; charset=utf-8", SW_JS, "no-cache") }))
        .route("/icon-192.png", get(|| async { static_resp("image/png", ICON_192, "public, max-age=86400") }))
        .route("/icon-512.png", get(|| async { static_resp("image/png", ICON_512, "public, max-age=86400") }))
        .route("/apple-touch-icon.png", get(|| async { static_resp("image/png", APPLE_ICON, "public, max-age=86400") }))
        .route("/api/session", get(handle_session))
        .route("/api/auth", post(handle_auth))
        .route("/api/logout", post(handle_logout))
        .route("/api/rpc", post(handle_rpc))
        .route("/api/turn/start", post(handle_turn_start))
        .layer(DefaultBodyLimit::max(MAX_BODY_BYTES))
        .with_state(state);

    tokio::spawn(async move {
        match tokio::net::TcpListener::bind(addr).await {
            Ok(listener) => {
                info!("web PWA listening on http://{addr}");
                if let Err(e) = axum::serve(listener, app).await {
                    warn!("web server stopped: {e}");
                }
            }
            Err(e) => warn!("could not bind web server on {addr}: {e}"),
        }
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn token_round_trip_and_constant_time_eq() {
        let dir = std::env::temp_dir().join(format!("agy-web-test-{}", HEXLOWER.encode(&rand::random::<[u8; 8]>())));
        std::fs::create_dir_all(&dir).unwrap();
        let t1 = ensure_web_token(&dir).unwrap();
        assert_eq!(t1.len(), 64);
        assert_eq!(ensure_web_token(&dir).unwrap(), t1);
        assert!(ct_eq(&t1, &t1));
        assert!(!ct_eq(&t1, "wrong"));
        let t2 = reset_web_token(&dir).unwrap();
        assert_ne!(t1, t2);
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn configured_web_addr_defaults_and_disables() {
        let dir = std::env::temp_dir().join(format!("agy-web-cfg-{}", HEXLOWER.encode(&rand::random::<[u8; 8]>())));
        std::fs::create_dir_all(&dir).unwrap();
        assert_eq!(configured_web_addr(&dir).as_deref(), Some(DEFAULT_WEB_ADDR));
        std::fs::write(dir.join("config.json"), r#"{"web_addr":"127.0.0.1:9999"}"#).unwrap();
        assert_eq!(configured_web_addr(&dir).as_deref(), Some("127.0.0.1:9999"));
        std::fs::write(dir.join("config.json"), r#"{"web_addr":"off"}"#).unwrap();
        assert_eq!(configured_web_addr(&dir), None);
        let _ = std::fs::remove_dir_all(&dir);
    }
}
