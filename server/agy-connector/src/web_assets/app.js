(() => {
  'use strict';

  const LS = {
    theme: 'color-scheme',
    lang: 'agy.pref.language',
    thinking: 'agy.pref.thinkingStyle',
    folder: 'agy.pref.selectedFolder',
    model: 'agy.pref.selectedBaseModelId',
    effort: 'agy.pref.selectedEffort',
    mode: 'agy.pref.selectedModeId',
    flat: 'agy.pref.showAllSessionsFlat',
    sort: 'agy.pref.projectSort',
    collapsed: 'agy.pref.projectsCollapsed',
    openFolders: 'agy.pref.expandedProjectIds',
    quotaDismissals: 'agy.pref.quotaNoticeDismissals',
    notifyOn: 'agy.pref.notificationsEnabled',
    notifyKinds: 'agy.pref.notificationKinds',
  };

  const JA = {
    'New chat': '新しいチャット',
    'Projects': 'プロジェクト',
    'All': 'すべて',
    'Search': '検索',
    'Select model': 'モデルを選択',
    'More models': 'その他のモデル',
    'Effort': '推論レベル',
    'Usage': '使用状況',
    'Done': '完了',
    'Back': '戻る',
    '‹ Back': '‹ 戻る',
    '‹ Back to models': '‹ モデル一覧に戻る',
    'Settings': '設定',
    'Appearance': '外観',
    'Notifications': '通知',
    'License': 'ライセンス',
    'Source Code': 'ソースコード',
    'Privacy Policy': 'プライバシーポリシー',
    'Theme': 'テーマ',
    'Language': '言語',
    'System': 'システム',
    'Dark': 'ダーク',
    'Light': 'ライト',
    'Thinking Indicator': '思考中インジケーター',
    'Random picks a different shape each time the agent starts thinking.': '「ランダム」は思考開始ごとに異なる形状を選びます。',
    'Higher effort means more thorough responses, but takes longer and uses your limits faster.': '推論レベルを上げるとより丁寧な応答になりますが、時間がかかり使用上限の消費も増えます。',
    'Add to Agy': 'Agy に追加',
    'Camera': 'カメラ',
    'Photos': '写真',
    'Files': 'ファイル',
    'Paste': 'ペースト',
    'Agy Context & Tools': 'Agy コンテキスト・ツール',
    'Workspace File Context': 'ワークスペースのファイル',
    'Slash Commands & Skills': 'スラッシュコマンド・スキル',
    'Quick Commands': 'クイックコマンド',
    'Workspace Files': 'ワークスペースファイル',
    'Filter files…': 'ファイルを絞り込み…',
    'Search commands & skills…': 'コマンド・スキルを検索…',
    'Search chats, folders, models…': 'チャット・フォルダ・モデルを検索…',
    'Choose a Folder': 'フォルダを選択',
    'Open this link?': 'このリンクを開きますか？',
    'Open in Browser': 'ブラウザで開く',
    'Copy Link': 'リンクをコピー',
    'Cancel': 'キャンセル',
    'Copy': 'コピー',
    'Copied': 'コピー済み',
    'Share': '共有',
    'Retry': '再実行',
    'Send': '送信',
    'Skip': 'スキップ',
    'Refresh Now': '今すぐ更新',
    'Recently used': '最近使った順',
    'Name': '名前順',
    'Show all chats': 'すべてのチャットを表示',
    'Sessions without a project': 'プロジェクトなしのセッション',
    'Models': 'モデル',
    'Model': 'モデル',
    'Mode': 'モード',
    'Chat': 'チャット',
    'About': 'このアプリについて',
    'Version': 'バージョン',
    'Connection': '接続',
    'Status': '状態',
    'Transport': '通信方式',
    'Latency': 'レイテンシ',
    'Online': 'オンライン',
    'Offline': 'オフライン',
    'Connecting…': '接続中…',
    'Loading chat…': 'チャットを読み込み中…',
    'Loading models…': 'モデルを読み込み中…',
    'Loading file…': 'ファイルを読み込み中…',
    'Loading workspace files…': 'ファイルを読み込み中…',
    'No models available': '利用可能なモデルがありません',
    'No matching files': '一致するファイルがありません',
    'No matching commands': '一致するコマンドがありません',
    'No matches': '一致する項目がありません',
    'No folder selected': 'フォルダが選択されていません',
    'Untitled chat': '無題のチャット',
    'Context': 'コンテキスト',
    'Used': '使用済み',
    'Open a chat to see how much of the context window it uses.': 'チャットを開くとコンテキスト使用量が表示されます。',
    'Plan limits remaining': 'プラン上限の残り',
    'Checking your limits…': '使用上限を確認中…',
    'AI credits': 'AI クレジット',
    'Plan': 'プラン',
    'Thought': '思考',
    'Thinking': '思考中',
    'Responding': '応答中',
    'Working': '処理中',
    'Reading': '読み込み中',
    'Editing': '編集中',
    'Searching': '検索中',
    'Running': '実行中',
    'Fetching': '取得中',
    'Waiting for approval': '承認待ち',
    'Waiting for your answer': '回答待ち',
    'Needs your approval': '承認が必要です',
    'The agent has a question': 'エージェントからの質問',
    'Select all that apply': '該当するものをすべて選択',
    'Other answer': 'その他の回答',
    'Run a command': 'コマンドを実行',
    'Use a tool': 'ツールを使用',
    'Answered': '回答済み',
    'Skipped': 'スキップ済み',
    'This question is no longer waiting.': 'この質問の受付は終了しました。',
    'Allow Notifications': '通知を許可',
    'Notify Me When': '通知するタイミング',
    'Finished': '応答完了',
    'Failed': 'エラー発生',
    'Needs Approval': '承認待ち',
    'agy CLI session released': 'agy CLI セッション解放',
    'Notifications are delivered via the browser while this PWA is open or in background.': 'PWA 起動中・バックグラウンド時にブラウザ通知を送信します（アプリ完全終了時のプッシュには未対応）。',
    'Notifications are not supported in this browser.': 'このブラウザは通知 API に対応していません。',
    'On': 'オン',
    'Off': 'オフ',
    'Sign Out & Clear Local Preferences': 'サインアウトしてローカル設定を消去',
    'Ask Agy': 'Agy に質問',
    'You can reply here now · ': 'ここから返信できるようになりました · ',
    'The agy CLI session was released.': 'agy CLI のセッションが解放されました。',
    'Close this chat in the agy CLI to continue it here.': '続けるには agy CLI 側でこのチャットを閉じてください。',
    'The agent will read and edit files in the folder you choose.': 'エージェントは選択したフォルダ内のファイルを読み書きします。',
    'Cached offline view': 'オフラインキャッシュを表示中',
    'Show less': '折りたたむ',
    'Load earlier messages': '以前のメッセージを表示',
    'Show full thought': '思考をすべて表示',
    'Show full output': '出力をすべて表示',
    'Collapse': '折りたたむ',
    'Close this chat in Antigravity or the agy CLI to continue it here.': '続けるには PC 側の Antigravity または agy CLI でこのチャットを閉じてください。',
    'The PC session was released.': 'PC 側のセッションが解放されました。',
    'The agy CLI opened this chat during the turn.': '応答中に PC 側でチャットが開かれました。',
    'Link copied': 'リンクをコピーしました',
    'Copied file contents': 'ファイル内容をコピーしました',
    'Attached image from clipboard': 'クリップボードの画像を添付しました',
    'Pasted from clipboard': 'クリップボードから貼り付けました',
    'Clipboard is empty': 'クリップボードは空です',
    'Clipboard permission denied': 'クリップボードの権限がありません',
    'Random': 'ランダム',
  };

  const DEFAULT_NOTIFY_KINDS = ['finished', 'failed', 'approval', 'cli_released'];

  const MODE_META = {
    default: { name: 'Default', desc: 'Ask before edits and commands, per your permission settings.' },
    'accept-edits': { name: 'Accept edits', desc: 'Approve file edits in the workspace without asking.' },
    auto: { name: 'Auto', desc: 'Approve edits and safe commands; ask before irreversible actions.' },
    plan: { name: 'Plan', desc: 'Plan carefully before executing a task.' },
    turbo: { name: 'Turbo', desc: "Runs in agy's auto mode and allows every request once, without asking." },
  };

  const THINKING_STYLES = [
    { id: 'ring', title: 'Ring' },
    { id: 'prompt', title: 'Prompt  >_' },
    { id: 'braille', title: 'Braille' },
    { id: 'infinity', title: 'Infinity' },
    { id: 'brackets', title: 'Brackets  < >' },
    { id: 'mobius', title: 'Möbius strip' },
    { id: 'dots', title: 'Dots' },
    { id: 'random', title: 'Random' },
  ];

  const CONCRETE_STYLES = THINKING_STYLES.map((s) => s.id).filter((id) => id !== 'random');

  const INITIAL_VISIBLE_MESSAGES = 20;
  const LOAD_MORE_MESSAGES = 20;
  const THOUGHT_PREVIEW_CHARS = 2400;
  const STEP_DETAIL_PREVIEW_CHARS = 1600;
  const STEP_COLLAPSE_THRESHOLD = 12;

  const KEYWORDS = new Set((
    'func fn def class struct enum protocol interface trait impl extension typealias type ' +
    'let var const mut static public private internal fileprivate protected open ' +
    'export import from package module use mod pub extern final override abstract sealed ' +
    'data object companion init deinit new delete namespace using include where lazy ' +
    'if else elif elseif then fi for while do done loop repeat in of until switch match ' +
    'when case default break continue return yield goto fallthrough async await go chan ' +
    'select try catch except finally throw throws raise defer guard with as is not and or ' +
    'pass lambda esac true false nil null None True False undefined self Self this super NULL ' +
    'String Int Int64 Int32 Double Float Bool Void Character UInt ' +
    'int float double char bool void long short unsigned str bytes ' +
    'i8 i16 i32 i64 u8 u16 u32 u64 usize isize'
  ).split(' '));

  const getStore = (k, fallback = null) => {
    try { const v = localStorage.getItem(k); return v === null ? fallback : v; } catch { return fallback; }
  };
  const setStore = (k, v) => {
    try { if (v === null || v === undefined) localStorage.removeItem(k); else localStorage.setItem(k, String(v)); } catch {}
  };
  const getJson = (k, fallback) => {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  };

  const state = {
    authenticated: false,
    connected: false,
    connecting: true,
    latencyMs: 0,
    computer: { name: 'Computer', model: '', os: '' },
    agy: { name: '', version: '' },
    connector: { version: '', minAppVersion: '', autoUpdate: false, updateNote: null },
    folders: [],
    chats: [],
    models: [],
    modes: [],
    commands: [],
    defaults: {},
    quota: null,
    lastQuotaAt: 0,
    quotaDismissals: getJson(LS.quotaDismissals, {}),
    selectedChatId: null,
    viewingDraftKey: null,
    currentFolderPath: getStore(LS.folder, null),
    selectedModelId: getStore(LS.model, null),
    selectedEffort: getStore(LS.effort, null),
    selectedModeId: getStore(LS.mode, 'default'),
    theme: getStore(LS.theme, 'system'),
    lang: getStore(LS.lang, 'system'),
    thinkingStyle: getStore(LS.thinking, 'random'),
    notifyEnabled: getStore(LS.notifyOn, 'false') === 'true',
    notifyKinds: new Set(getJson(LS.notifyKinds, DEFAULT_NOTIFY_KINDS)),
    groupByFolder: getStore(LS.flat, 'false') !== 'true',
    folderSort: getStore(LS.sort, 'recent'),
    projectsCollapsed: getStore(LS.collapsed, 'false') === 'true',
    openFolders: new Set(getJson(LS.openFolders, [])),
    autoExpandDone: getStore(LS.openFolders, null) !== null,
    sidebarSearchActive: false,
    sidebarQuery: '',
    messagesByChat: new Map(),
    usageByChat: new Map(),
    unreadableByChat: new Map(),
    loadedStamp: new Map(),
    expandedSteps: new Set(),
    expandedThoughts: new Set(),
    expandedFullThoughts: new Set(),
    expandedStepDetails: new Set(),
    expandedFullStepDetails: new Set(),
    expandedAllSteps: new Set(),
    expandedCode: new Set(),
    visibleCountByChat: new Map(),
    renderedViewKey: null,
    renderedLang: null,
    renderedStartIdx: 0,
    renderedNodes: new Map(),
    liveRenderRaf: null,
    liveRenderTimer: null,
    liveRenderLastAt: 0,
    liveRenderPendingKey: null,
    rolledThinkingByKey: new Map(),
    indicatorStartByKey: new Map(),
    planDockOpen: false,
    lastOpenInCli: new Set(),
    activeTurns: new Map(),
    draft: '',
    draftAttachments: [],
    isLoadingChat: false,
    pendingSendForFolder: null,
    pendingWebLink: null,
    settingsPage: 'root',
    modelSheetView: 'main',
    syncTimer: null,
    lastInfoAt: 0,
    pinnedBottom: true,
    unseenOutput: false,
    lastOpenInFlight: new Set(),
    lastCliReload: new Map(),
    toastTimer: null,
    availableAgainTitle: null,
    availableAgainTimer: null,
  };

  function isJa() {
    if (state.lang === 'ja') return true;
    if (state.lang === 'en') return false;
    return (navigator.language || '').toLowerCase().startsWith('ja');
  }

  function t(key) {
    return isJa() ? (JA[key] || key) : key;
  }

  function applyStaticLocale() {
    document.documentElement.lang = isJa() ? 'ja' : 'en';
    const setText = (sel, key) => { const n = document.querySelector(sel); if (n) n.textContent = t(key); };
    const setPh = (id, key) => { const n = $(id); if (n) n.placeholder = t(key); };
    setText('#sb-new-chat .row-label', 'New chat');
    setText('#dlg-usage-title', 'Usage');
    setText('#dlg-add-title', 'Add to Agy');
    setText('#dlg-commands-title', 'Slash Commands & Skills');
    setText('#dlg-search-title', 'Search');
    setText('#dlg-folder-title', 'Choose a Folder');
    setText('#dlg-link-title', 'Open this link?');
    setText('#dlg-link-open', 'Open in Browser');
    setText('#dlg-link-copy', 'Copy Link');
    setText('#dlg-link form button', 'Cancel');
    setText('#file-copy-btn', 'Copy');
    setText('#settings-back-btn', '‹ Back');
    for (const b of document.querySelectorAll('.sheet-done')) b.textContent = t('Done');
    setPh('sidebar-query', 'Search');
    setPh('ws-files-query', 'Filter files…');
    setPh('commands-query', 'Search commands & skills…');
    setPh('global-search-query', 'Search chats, folders, models…');
  }

  // MARK: Offline IndexedDB Cache
  let idbPromise = null;
  function openCacheDb() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve) => {
      if (!('indexedDB' in window)) { resolve(null); return; }
      try {
        const req = indexedDB.open('agy-remote-cache', 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
    return idbPromise;
  }

  async function cacheSet(key, val) {
    const db = await openCacheDb();
    if (!db) return;
    try {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(val, key);
    } catch {}
  }

  async function cacheGet(key) {
    const db = await openCacheDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction('kv', 'readonly');
        const req = tx.objectStore('kv').get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }

  async function cacheClearAll() {
    const db = await openCacheDb();
    if (!db) return;
    try {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').clear();
    } catch {}
  }

  async function hydrateFromCache() {
    const meta = await cacheGet('workspace-meta');
    if (meta) {
      if (!state.chats.length && Array.isArray(meta.chats)) state.chats = meta.chats;
      if (!state.folders.length && Array.isArray(meta.folders)) state.folders = meta.folders;
      if (!state.models.length && Array.isArray(meta.models)) state.models = meta.models;
      if (!state.modes.length && Array.isArray(meta.modes)) state.modes = meta.modes;
      if (meta.computer && state.computer.name === 'Computer') state.computer = meta.computer;
      renderAll();
    }
  }

  // MARK: Browser / SW Notifications
  async function notifyEvent(kind, title, body) {
    if (!state.notifyEnabled || !state.notifyKinds.has(kind)) return;
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if (document.visibilityState === 'visible' && document.hasFocus()) return;
    const opts = { body: body || '', icon: '/icon-192.png', badge: '/icon-192.png', tag: `agy-${kind}` };
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.showNotification) { await reg.showNotification(title, opts); return; }
      }
      new Notification(title, opts);
    } catch {}
  }

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  };

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ICON_PATHS = {
    sparkles: [['path', 'M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3zM18.5 15l.9 2.6L22 18.5l-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z']],
    bolt: [['path', 'M13 2L4 14h7l-1 8 9-12h-7l1-8z']],
    checklist: [['path', 'M9 6h11M9 12h11M9 18h11M4 6l1.5 1.5L7.5 5M4 12l1.5 1.5L7.5 11M4 18l1.5 1.5L7.5 17']],
    sliders: [['path', 'M4 6h16M4 12h16M4 18h16'], ['circle', '9,6,2'], ['circle', '15,12,2'], ['circle', '11,18,2']],
    pencil: [['path', 'M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5z']],
    shield: [['path', 'M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z']],
    doc: [['path', 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5zM14 3v5h5']],
    trash: [['path', 'M3 6h18M8 6V4h8v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14M10 11v6M14 11v6']],
    arrowRight: [['path', 'M5 12h14M13 6l6 6-6 6']],
    search: [['circle', '11,11,7'], ['path', 'M20 20l-3.5-3.5']],
    terminal: [['path', 'M4 17l6-5-6-5M12 19h8']],
    globe: [['circle', '12,12,9'], ['path', 'M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18']],
    think: [['circle', '12,12,8'], ['path', 'M12 8v4l2.5 2.5']],
    tool: [['path', 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.4-2.2z']],
    alert: [['circle', '12,12,9'], ['path', 'M12 8v5M12 16h.01']],
    check: [['path', 'M5 12.5l4.5 4.5L19 7.5']],
    checkCircle: [['circle', '12,12,9'], ['path', 'M8.5 12.5l2.3 2.3 4.7-5']],
    circleDot: [['circle', '12,12,9'], ['circle', '12,12,3.2', true]],
    circleEmpty: [['circle', '12,12,9']],
    clock: [['circle', '12,12,9'], ['path', 'M12 7v5l3 2']],
    skip: [['path', 'M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5']],
    xmark: [['path', 'M6 6l12 12M18 6L6 18']],
    question: [['circle', '12,12,9'], ['path', 'M9.5 9.5a2.6 2.6 0 0 1 5 .8c0 1.7-2.5 2.2-2.5 3.7M12 17h.01']],
    copy: [['rect', '9,9,11,11,2'], ['path', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1']],
    share: [['path', 'M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7']],
    retry: [['path', 'M21 12a9 9 0 1 1-2.64-6.36L21 8M21 3v5h-5']],
    history: [['path', 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2']],
    camera: [['path', 'M4 8h3l2-2h6l2 2h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z'], ['circle', '12,14,3.5']],
    photo: [['rect', '3,4,18,16,2.5'], ['circle', '8.5,9.5,1.5', true], ['path', 'M21 16l-5-5-6 6-2-2-5 5']],
    folder: [['path', 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z']],
    clipboard: [['rect', '5,4,14,17,2'], ['path', 'M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1M9 11h6M9 15h4']],
    at: [['circle', '12,12,4'], ['path', 'M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-4 7.5']],
    slash: [['path', 'M15 4L9 20']],
    chat: [['path', 'M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.8-.9L3 20l1.1-4.8A8.4 8.4 0 0 1 3.5 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5z']],
    computer: [['rect', '3,4,18,12,2'], ['path', 'M8 20h8M12 16v4']],
    contrast: [['circle', '12,12,9'], ['path', 'M12 3a9 9 0 0 1 0 18z', true]],
    info: [['circle', '12,12,9'], ['path', 'M12 11v5M12 8h.01']],
    logout: [['path', 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9']],
    chevronRight: [['path', 'M9 6l6 6-6 6']],
    chevronDown: [['path', 'M6 9l6 6 6-6']],
    chevronUp: [['path', 'M6 15l6-6 6 6']],
    plus: [['path', 'M12 5v14M5 12h14']],
    bell: [['path', 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0']],
    code: [['path', 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16']],
    cube: [['path', 'M12 2l8.5 5v10L12 22l-8.5-5V7L12 2zM12 22V12M20.5 7L12 12 3.5 7']],
    layers: [['path', 'M12 2l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5']],
    gear: [['circle', '12,12,3'], ['path', 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z']],
    externalLink: [['path', 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3']],
    shieldCheck: [['path', 'M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3zM9 12l2 2 4-4']],
  };

  function folderIconName(kind) {
    const k = (kind || '').toLowerCase();
    if (k === 'swift') return 'code';
    if (k === 'rust') return 'gear';
    if (k === 'node') return 'cube';
    if (k === 'python') return 'terminal';
    if (k === 'go') return 'layers';
    return 'folder';
  }

  function svgIcon(name, size = 18, extraClass = '') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', extraClass ? `ic ${extraClass}` : 'ic');
    for (const [kind, spec, filled] of ICON_PATHS[name] || ICON_PATHS.tool) {
      const node = document.createElementNS(SVG_NS, kind);
      if (kind === 'path') {
        node.setAttribute('d', spec);
      } else if (kind === 'circle') {
        const [cx, cy, r] = spec.split(',');
        node.setAttribute('cx', cx);
        node.setAttribute('cy', cy);
        node.setAttribute('r', r);
      } else if (kind === 'rect') {
        const [x, y, w, h, rx] = spec.split(',');
        node.setAttribute('x', x);
        node.setAttribute('y', y);
        node.setAttribute('width', w);
        node.setAttribute('height', h);
        node.setAttribute('rx', rx);
      }
      if (filled) {
        node.setAttribute('fill', 'currentColor');
        node.setAttribute('stroke', 'none');
      } else {
        node.setAttribute('fill', 'none');
        node.setAttribute('stroke', 'currentColor');
        node.setAttribute('stroke-width', '1.85');
        node.setAttribute('stroke-linecap', 'round');
        node.setAttribute('stroke-linejoin', 'round');
      }
      svg.appendChild(node);
    }
    return svg;
  }

  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
  const wideMedia = window.matchMedia('(min-width: 900px)');

  function isDarkNow() {
    if (state.theme === 'dark') return true;
    if (state.theme === 'light') return false;
    return darkMedia.matches;
  }

  function applyTheme(mode) {
    state.theme = mode === 'dark' || mode === 'light' ? mode : 'system';
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (state.theme === 'system') {
      setStore(LS.theme, null);
      if (meta) meta.content = 'light dark';
    } else {
      setStore(LS.theme, state.theme);
      if (meta) meta.content = state.theme;
    }
  }

  window.addEventListener('storage', (e) => {
    if (e.key === LS.theme) {
      applyTheme(e.newValue || 'system');
      if ($('dlg-settings').open && state.settingsPage === 'appearance') renderSettingsSheet();
    }
  });
  darkMedia.addEventListener('change', () => {
    if ($('dlg-settings').open && state.settingsPage === 'appearance') renderSettingsSheet();
  });

  // MARK: API & SSE
  async function rpc(method, params = {}) {
    const t0 = performance.now();
    const res = await fetch('/api/rpc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ method, params }),
    });
    if (res.status === 401) {
      showAuthGate();
      throw Object.assign(new Error('Unauthorized'), { code: 'unauthorized' });
    }
    const data = await res.json();
    state.latencyMs = Math.max(1, Math.round(performance.now() - t0));
    if (!data.ok) {
      const err = data.error || {};
      throw Object.assign(new Error(err.message || err.code || 'Request failed'), { code: err.code || 'internal' });
    }
    return data;
  }

  async function streamTurn(payload, onEvent, signal) {
    const res = await fetch('/api/turn/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
    if (res.status === 401) {
      showAuthGate();
      throw new Error('Unauthorized');
    }
    if (!res.ok || !res.body) {
      throw new Error(`HTTP ${res.status}`);
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let idx;
      while ((idx = buf.indexOf('\n\n')) !== -1) {
        const chunk = buf.slice(0, idx);
        buf = buf.slice(idx + 2);
        const lines = chunk.split('\n');
        const dataLines = [];
        for (const l of lines) {
          if (l.startsWith('data:')) dataLines.push(l.slice(5).trimStart());
        }
        if (dataLines.length) {
          try { onEvent(JSON.parse(dataLines.join('\n'))); } catch {}
        }
      }
    }
  }

  // MARK: Toast & Banners
  function showToast(text) {
    if (!text) return;
    clearTimeout(state.toastTimer);
    renderTopNotices(text);
    state.toastTimer = setTimeout(() => renderTopNotices(null), 3200);
  }

  function renderTopNotices(toastText) {
    const box = $('top-notices');
    box.replaceChildren();
    if (toastText) {
      box.appendChild(el('div', 'toast-pill glass', toastText));
    }
    if (state.availableAgainTitle !== null) {
      const b = el('div', 'toast-pill glass');
      const strong = el('strong', '', t('You can reply here now · '));
      const sub = el('span', '', state.availableAgainTitle ? `${state.availableAgainTitle}: ${t('The PC session was released.')}` : t('The PC session was released.'));
      b.append(strong, sub);
      box.appendChild(b);
    }
  }

  // MARK: Formatters & Helpers
  function shortModelName(name) {
    let out = (name || '').trim();
    for (const brand of ['Gemini ', 'Claude ']) {
      if (out.startsWith(brand)) { out = out.slice(brand.length); break; }
    }
    if (out.endsWith(')')) {
      const open = out.lastIndexOf(' (');
      if (open > 0) {
        const inner = out.slice(open + 2, -1);
        if (inner && /^[A-Za-z]+$/.test(inner)) out = out.slice(0, open);
      }
    }
    return out.trim() || name || '';
  }

  function effortDisplayName(val, name) {
    const v = (val || '').toLowerCase();
    if (v === 'xhigh' || v === 'extra_high' || v === 'extra-high') return 'Extra';
    if (v === 'max') return 'Max';
    return name || val;
  }

  function compactNum(n) {
    if (n >= 1_000_000) return n % 1_000_000 === 0 ? `${n / 1_000_000}M` : `${(n / 1e6).toFixed(1)}M`;
    if (n >= 10_000) return `${Math.round(n / 1e3)}K`;
    if (n >= 1_000) return `${(n / 1e3).toFixed(1)}K`;
    return String(n);
  }

  function formatDuration(sec) {
    const s = Math.max(1, Math.round(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return m > 0 ? `${h}h ${m}m` : `${h}h`;
    if (m > 0) return r > 0 ? `${m}m ${r}s` : `${m}m`;
    return `${r}s`;
  }

  function formatResets(iso) {
    if (!iso) return '';
    const diff = (Date.parse(iso) - Date.now()) / 1000;
    if (!Number.isFinite(diff)) return '';
    if (diff <= 0) return 'now';
    const d = Math.floor(diff / 86400);
    const h = Math.floor((diff % 86400) / 3600);
    const m = Math.max(1, Math.floor((diff % 3600) / 60));
    if (d > 0) return `in ${d}d ${h}h`;
    if (h > 0) return `in ${h}h ${m}m`;
    return `in ${m}m`;
  }

  function baseName(p) {
    if (!p) return '';
    const cleaned = p.replace(/[\\/]+$/, '');
    const i = Math.max(cleaned.lastIndexOf('/'), cleaned.lastIndexOf('\\'));
    return i >= 0 ? cleaned.slice(i + 1) : cleaned;
  }

  function limitTint(rem) {
    if (rem >= 25) return 'var(--primary)';
    return rem >= 10 ? 'var(--amber)' : 'var(--red)';
  }

  function currentFolderObj() {
    return state.folders.find((f) => f.path === state.currentFolderPath) || state.folders[0] || null;
  }

  function selectedChatObj() {
    return state.chats.find((c) => c.id === state.selectedChatId) || null;
  }

  function selectedModelObj() {
    return state.models.find((m) => m.id === state.selectedModelId) || state.models[0] || null;
  }

  function selectedModeObj() {
    return state.modes.find((m) => m.id === state.selectedModeId) || state.modes[0] || null;
  }

  function currentViewKey() {
    return state.selectedChatId || state.viewingDraftKey;
  }

  function currentMessages() {
    const k = currentViewKey();
    return k ? (state.messagesByChat.get(k) || []) : [];
  }

  function isEmptyChat() {
    return !state.selectedChatId && currentMessages().length === 0;
  }

  function isChatRunning(chatId) {
    if (chatId && state.activeTurns.has(chatId)) return true;
    if (!chatId && state.viewingDraftKey && state.activeTurns.has(state.viewingDraftKey)) return true;
    const c = state.chats.find((x) => x.id === chatId);
    return c?.state === 'running';
  }

  function isCurrentRunning() {
    const msgs = currentMessages();
    if (msgs.length && msgs[msgs.length - 1].live) return true;
    return isChatRunning(state.selectedChatId);
  }

  function isCurrentOpenInCli() {
    const c = selectedChatObj();
    return c?.state === 'open_in_cli';
  }

  function liveStatusOf(m) {
    const open = (m.approvals || []).find((a) => !a.answer && !a._answered);
    if (open) return open.what === 'question' ? t('Waiting for your answer') : t('Waiting for approval');
    const running = [...(m.steps || [])].reverse().find((s) => s.status === 'running');
    if (running) {
      const title = (running.title || '').trim();
      if (title) return title.length > 38 ? title.slice(0, 37) + '…' : title;
      const map = { read: 'Reading', edit: 'Editing', delete: 'Editing', move: 'Editing', search: 'Searching', run: 'Running', fetch: 'Fetching', think: 'Thinking' };
      return t(map[running.kind] || 'Working');
    }
    if ((m.text || '').length > 0) return t('Responding');
    return t('Thinking');
  }

  function chatLiveStatus(chatId) {
    const msgs = state.messagesByChat.get(chatId) || [];
    const last = [...msgs].reverse().find((m) => m.from === 'agent' && m.live);
    return last ? liveStatusOf(last) : t('Working');
  }

  function headerPlanLimit() {
    const all = state.quota?.limits || [];
    if (!all.length) return null;
    const gemini = all.filter((l) => /gemini/i.test(l.group || ''));
    const pool = gemini.length ? gemini : all;
    return pool.reduce((min, cur) => (cur.remaining < min.remaining ? cur : min), pool[0]);
  }

  // MARK: Thinking Indicator Canvas (7 shapes + random)
  const canvasAnimations = new Set();
  let animFrameId = null;

  function cometColor(u) {
    const q = Math.round(Math.max(0, Math.min(1, u)) * 48) / 48;
    const tail = [0.56, 0.42, 1.0];
    const mid = [0.22, 0.66, 0.98];
    const head = [0.10, 0.82, 0.72];
    const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    const rgb = q <= 0.6 ? mix(tail, mid, q / 0.6) : mix(mid, head, (q - 0.6) / 0.4);
    const a = Math.min(1, 1.15 * q + 0.08);
    return `rgba(${Math.round(rgb[0] * 255)},${Math.round(rgb[1] * 255)},${Math.round(rgb[2] * 255)},${a.toFixed(3)})`;
  }

  const DOT_FIGURES = [
    { n: 6, r: 0.07, place: (i, n, t) => { const a = 2 * Math.PI * i / n + t * 1.6; return [0.32 * Math.cos(a), 0.32 * Math.sin(a)]; } },
    { n: 3, r: 0.09, place: (i, _, t) => [(i - 1) * 0.28, 0.08 - 0.26 * Math.abs(Math.sin(t * 4 - i * 0.7))] },
    { n: 9, r: 0.058, place: (i, _, t) => { const cx = (i % 3) - 1, cy = Math.floor(i / 3) - 1; const d = Math.hypot(cx, cy); const k = 0.27 + 0.05 * Math.sin(t * 4.5 - d * 2.2); return [cx * k, cy * k]; } },
    { n: 8, r: 0.05, place: (i, _, t) => { const a = i * 0.85 - t * 2.4, r = 0.06 + 0.04 * i; return [r * Math.cos(a), r * Math.sin(a)]; }, pulse: (i) => 0.7 + 0.06 * i },
    { n: 4, r: 0.075, place: (i, _, t) => { const pair = Math.floor(i / 2), side = i % 2 === 0 ? 1 : -1; const a1 = t * 1.3 + pair * Math.PI, a2 = t * 4.2; return [0.2 * Math.cos(a1) + 0.12 * side * Math.cos(a2), 0.2 * Math.sin(a1) + 0.12 * side * Math.sin(a2)]; } },
    { n: 1, r: 0.16, place: () => [0, 0], pulse: (_, t) => { const b = (t * 1.4) % 1; return 0.75 + 0.3 * Math.exp(-Math.pow((b - 0.1) * 14, 2)) + 0.18 * Math.exp(-Math.pow((b - 0.32) * 14, 2)); } },
    { n: 7, r: 0.055, place: (i, _, t) => [(i - 3) * 0.12, 0.2 * Math.sin(t * 4.2 - i * 0.8)] },
    { n: 6, r: 0.058, place: (i, _, t) => { const c = Math.floor(i / 2) * 2 * Math.PI / 3 + t * 1.1; const p1 = [0.34 * Math.cos(c), 0.34 * Math.sin(c)]; if (i % 2 === 0) return p1; const c2 = c + 2 * Math.PI / 3; return [(p1[0] + 0.34 * Math.cos(c2)) * 0.5, (p1[1] + 0.34 * Math.sin(c2)) * 0.5]; } },
    { n: 5, r: 0.06, place: (i, _, t) => { const a = t * 1.8 - i * 0.42; return [0.36 * Math.sin(a), 0.3 * Math.sin(a) * Math.cos(a)]; }, pulse: (i) => 1 - 0.13 * i },
    { n: 5, r: 0.065, place: (i, _, t) => { if (i === 0) return [0, 0]; const r = 0.16 + 0.14 * (0.5 + 0.5 * Math.sin(t * 3)); const a = i * Math.PI / 2 + Math.PI / 4; return [r * Math.cos(a), r * Math.sin(a)]; } },
    { n: 4, r: 0.075, place: (i, _, t) => { const f = (t * 0.9) % 1; const x = Math.min(1, Math.max(0, f * 1.6)); const turn = x * x * (3 - 2 * x); const a = (i + Math.floor(t * 0.9) + turn) * Math.PI / 2 + Math.PI / 4; return [0.3 * Math.cos(a), 0.3 * Math.sin(a)]; } },
  ];

  function drawIndicator(ctx, size, shape, t, dark) {
    const s = size;
    const w = Math.max(2, s * 0.15);
    const track = dark ? 'rgba(238,242,241,0.14)' : 'rgba(26,31,32,0.09)';
    ctx.clearRect(0, 0, s, s);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = w;

    if (shape === 'ring') {
      const r = s / 2 - w / 2;
      ctx.strokeStyle = track;
      ctx.beginPath(); ctx.arc(s / 2, s / 2, r, 0, Math.PI * 2); ctx.stroke();
      const head = ((t * 0.83 + 0.11 * Math.sin(t * 2.4 - 0.8)) % 1 + 1) % 1;
      const span = 0.475 + 0.225 * Math.sin(t * 2.4);
      const segs = 20;
      for (let k = 1; k <= segs; k++) {
        const a0 = (head - span * (1 - (k - 1) / segs)) * Math.PI * 2 - Math.PI / 2;
        const a1 = (head - span * (1 - k / segs)) * Math.PI * 2 - Math.PI / 2;
        ctx.strokeStyle = cometColor(k / segs);
        ctx.beginPath(); ctx.arc(s / 2, s / 2, r, a0, a1); ctx.stroke();
      }
    } else if (shape === 'prompt') {
      ctx.strokeStyle = track;
      ctx.beginPath(); ctx.moveTo(0.08 * s, 0.2 * s); ctx.lineTo(0.44 * s, 0.5 * s); ctx.lineTo(0.08 * s, 0.8 * s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0.56 * s, 0.8 * s); ctx.lineTo(0.94 * s, 0.8 * s); ctx.stroke();
      const phase = (t % 1.6) / 1.6;
      const sweep = Math.min(1, phase / 0.55);
      const head = 1.6 * sweep * sweep;
      const pt = (u) => u <= 0.5
        ? [s * (0.08 + 0.72 * u), s * (0.2 + 0.6 * u)]
        : [s * (0.44 - 0.72 * (u - 0.5)), s * (0.5 + 0.6 * (u - 0.5))];
      const segs = 16;
      for (let k = 1; k <= segs; k++) {
        const lo = Math.max(0, Math.min(1, head - 0.6 * (1 - (k - 1) / segs)));
        const hi = Math.max(0, Math.min(1, head - 0.6 * (1 - k / segs)));
        if (hi <= lo) continue;
        const p0 = pt(lo), p1 = pt(hi);
        ctx.strokeStyle = cometColor(k / segs);
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
      }
      const blink = phase >= 0.5 ? (1 - Math.cos(8 * Math.PI * (phase - 0.5))) / 2 : 0;
      ctx.strokeStyle = `rgba(26,209,184,${(0.25 + blink * 0.75).toFixed(3)})`;
      ctx.beginPath(); ctx.moveTo(0.56 * s, 0.8 * s); ctx.lineTo(0.94 * s, 0.8 * s); ctx.stroke();
    } else if (shape === 'braille') {
      const walk = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [0, 3], [0, 2], [0, 1]];
      const px = 0.34 * s, py = 0.27 * s;
      const ox = s / 2 - px / 2, oy = s / 2 - py * 1.5;
      const lead = t * 9;
      walk.forEach(([cx, cy], k) => {
        const lag = (((lead - k) % 8) + 8) % 8;
        const glow = Math.max(0, 1 - lag / 4.5);
        const r = s * 0.1 * (0.75 + 0.35 * glow);
        const x = ox + cx * px, y = oy + cy * py;
        ctx.fillStyle = track;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        if (glow > 0.001) {
          ctx.fillStyle = cometColor(glow);
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
      });
    } else if (shape === 'infinity') {
      const hw = s / 2 - w / 2, hh = s * 0.372;
      const at = (u) => { const th = u * Math.PI * 2; return [s / 2 + hw * Math.sin(th), s / 2 + hh * Math.sin(th) * Math.cos(th)]; };
      ctx.strokeStyle = track;
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) { const [x, y] = at(i / 64); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.closePath(); ctx.stroke();
      const head = (t * 0.55) % 1, span = 0.42 + 0.08 * Math.sin(t * 1.7);
      const segs = 22;
      for (let k = 1; k <= segs; k++) {
        const u0 = ((head - span * (1 - (k - 1) / segs)) % 1 + 1) % 1;
        const u1 = ((head - span * (1 - k / segs)) % 1 + 1) % 1;
        const [x0, y0] = at(u0), [x1, y1] = at(u1);
        ctx.strokeStyle = cometColor(k / segs);
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
    } else if (shape === 'brackets') {
      const spread = s * (0.03 + 0.05 * (0.5 + 0.5 * Math.sin(t * 3)));
      const upper = s * 0.18, lower = s * 0.82;
      for (const side of [-1, 1]) {
        const foot = s / 2 + side * (s * 0.2 + spread);
        const tip = s / 2 + side * (s * 0.46 + spread);
        ctx.strokeStyle = cometColor(side < 0 ? 0.45 : 0.85);
        ctx.beginPath(); ctx.moveTo(foot, upper); ctx.lineTo(tip, s / 2); ctx.lineTo(foot, lower); ctx.stroke();
      }
      for (let k = 0; k < 3; k++) {
        const wave = 0.5 + 0.5 * Math.sin(t * 6 - 0.9 * k);
        ctx.fillStyle = cometColor(0.35 + 0.65 * wave);
        ctx.beginPath(); ctx.arc(s / 2 + (k - 1) * s * 0.17, s / 2 - s * 0.06 * wave, s * 0.06 * (0.7 + 0.5 * wave), 0, Math.PI * 2); ctx.fill();
      }
    } else if (shape === 'mobius') {
      const n = 64, spin = t * 0.6, tilt = 1.0 + 0.16 * Math.sin(t * 0.7), yaw = 0.28 * Math.sin(t * 0.45);
      const radius = 0.30, width = 0.16, focal = 1.7;
      const pt3 = (u, v) => {
        const half = u / 2;
        const x = (radius + v * Math.cos(half)) * Math.cos(u + spin);
        const y = (radius + v * Math.cos(half)) * Math.sin(u + spin);
        const z = v * Math.sin(half);
        const y1 = y * Math.cos(tilt) - z * Math.sin(tilt), z1 = y * Math.sin(tilt) + z * Math.cos(tilt);
        return [x * Math.cos(yaw) + z1 * Math.sin(yaw), y1, -x * Math.sin(yaw) + z1 * Math.cos(yaw)];
      };
      const proj = (p) => { const k = focal / (focal - p[2]); return [s * (0.5 + p[0] * k * 1.25), s * (0.5 + p[1] * k * 1.25)]; };
      const lx = -0.45, ly = -0.6, lz = 0.75;
      const lm = Math.hypot(lx, ly, lz);
      const L = [lx / lm, ly / lm, lz / lm];
      const facets = [];
      for (let i = 0; i < n; i++) {
        const u0 = (i / n) * Math.PI * 2, u1 = ((i + 1) / n) * Math.PI * 2;
        const c = [pt3(u0, -width), pt3(u1, -width), pt3(u1, width), pt3(u0, width)];
        facets.push({ c, u: i / n, depth: (c[0][2] + c[1][2] + c[2][2] + c[3][2]) / 4 });
      }
      facets.sort((a, b) => a.depth - b.depth);
      const head = (t * 0.35) % 1;
      for (const f of facets) {
        const c = f.c;
        const pts = c.map(proj);
        const e1 = [c[1][0] - c[0][0], c[1][1] - c[0][1], c[1][2] - c[0][2]];
        const e2 = [c[3][0] - c[0][0], c[3][1] - c[0][1], c[3][2] - c[0][2]];
        const nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nz = e1[0] * e2[1] - e1[1] * e2[0];
        const nm = Math.hypot(nx, ny, nz) || 1;
        const facing = Math.abs((nx * L[0] + ny * L[1] + nz * L[2]) / nm);
        const near = Math.max(0, Math.min(1, (f.depth + 0.35) / 0.7));
        const lit = 0.22 + 0.78 * facing;
        const behind = ((head - f.u) % 1 + 1) % 1;
        const glow = Math.max(0, 1 - behind / 0.55);
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        ctx.lineTo(pts[1][0], pts[1][1]);
        ctx.lineTo(pts[2][0], pts[2][1]);
        ctx.lineTo(pts[3][0], pts[3][1]);
        ctx.closePath();
        ctx.fillStyle = track;
        ctx.fill();
        ctx.fillStyle = cometColor(0.3 + 0.7 * glow * (0.5 + 0.5 * near));
        ctx.fill();
        ctx.fillStyle = `rgba(0,0,0,${((1 - lit) * 0.62 + (1 - near) * 0.18).toFixed(3)})`;
        ctx.fill();
        const glint = Math.pow(facing, 14) * (0.35 + 0.4 * near);
        if (glint > 0.02) {
          ctx.fillStyle = `rgba(255,255,255,${glint.toFixed(3)})`;
          ctx.fill();
        }
        ctx.strokeStyle = `rgba(255,255,255,${(0.1 + 0.22 * near * facing).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, s * 0.012);
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]);
        ctx.moveTo(pts[2][0], pts[2][1]); ctx.lineTo(pts[3][0], pts[3][1]);
        ctx.stroke();
      }
    } else if (shape === 'dots') {
      const hold = 4.2, morph = 1.3;
      const safeT = Math.max(0, t);
      const step = safeT / hold, idx = Math.floor(step), local = (step - idx) * hold;
      const x = Math.max(0, Math.min(1, (local - (hold - morph)) / morph));
      const blend = x * x * (3 - 2 * x);
      const len = DOT_FIGURES.length;
      const from = DOT_FIGURES[((idx % len) + len) % len];
      const to = DOT_FIGURES[(((idx + 1) % len) + len) % len];
      const count = Math.max(from.n, to.n);
      for (let i = 0; i < count; i++) {
        const a = from.place(i % from.n, from.n, safeT);
        const b = to.place(i % to.n, to.n, safeT);
        const rA = i < from.n ? from.r * (from.pulse ? from.pulse(i, safeT) : 1) : 0;
        const rB = i < to.n ? to.r * (to.pulse ? to.pulse(i, safeT) : 1) : 0;
        const px = a[0] + (b[0] - a[0]) * blend, py = a[1] + (b[1] - a[1]) * blend;
        const r = rA + (rB - rA) * blend;
        if (r <= 0.02) continue;
        const tone = 0.5 + 0.5 * Math.sin(safeT * 2.6 - i * 0.75);
        ctx.fillStyle = cometColor(0.35 + 0.65 * tone);
        ctx.beginPath(); ctx.arc(s * (0.5 + px), s * (0.5 + py), s * r, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  function tickIndicators(now) {
    for (const item of [...canvasAnimations]) {
      if (!item.canvas.isConnected) {
        canvasAnimations.delete(item);
        continue;
      }
      const elapsed = Math.max(0, (now - item.t0) / 1000);
      drawIndicator(item.ctx, item.size, item.shape, elapsed, isDarkNow());
    }
    if (canvasAnimations.size > 0) {
      animFrameId = requestAnimationFrame(tickIndicators);
    } else {
      animFrameId = null;
    }
  }

  function createThinkingIndicator(size = 18, fixedStyle = null, animKey = null) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    canvas.setAttribute('aria-label', 'Processing');
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const wanted = fixedStyle || state.thinkingStyle || 'random';
    let shape = wanted;
    if (wanted === 'random') {
      if (animKey && state.rolledThinkingByKey.has(animKey)) {
        shape = state.rolledThinkingByKey.get(animKey);
      } else {
        shape = CONCRETE_STYLES[Math.floor(Math.random() * CONCRETE_STYLES.length)];
        if (animKey) state.rolledThinkingByKey.set(animKey, shape);
      }
    }
    let t0 = performance.now();
    if (animKey) {
      if (state.indicatorStartByKey.has(animKey)) t0 = state.indicatorStartByKey.get(animKey);
      else state.indicatorStartByKey.set(animKey, t0);
    }
    const item = { canvas, ctx, size, shape, t0 };
    canvasAnimations.add(item);
    drawIndicator(ctx, size, shape, (performance.now() - t0) / 1000, isDarkNow());
    if (!animFrameId) animFrameId = requestAnimationFrame(tickIndicators);
    return canvas;
  }

  // MARK: Markdown + Syntax Highlighter (DOM-only, XSS-safe)
  function parseMarkdownBlocks(source) {
    const out = [];
    let para = [], items = [], quote = [], pipes = [], fenceLang = null, fence = [];

    const closePara = () => {
      const s = para.join('\n').trim();
      if (s) out.push({ type: 'paragraph', text: s });
      para = [];
    };
    const closeList = () => { if (items.length) out.push({ type: 'list', items }); items = []; };
    const closeQuote = () => { if (quote.length) out.push({ type: 'quote', text: quote.join('\n') }); quote = []; };
    const tableCells = (line) => {
      let s = line.trim();
      if (s.startsWith('|')) s = s.slice(1);
      if (s.endsWith('|')) s = s.slice(0, -1);
      return s.split('|').map((c) => c.trim());
    };
    const isTableSep = (line) => {
      const cells = tableCells(line);
      return cells.length > 0 && cells.every((c) => c.includes('-') && /^[-:]+$/.test(c));
    };
    const closePipes = () => {
      if (!pipes.length) return;
      if (pipes.length >= 2 && isTableSep(pipes[1])) {
        closePara();
        out.push({ type: 'table', header: tableCells(pipes[0]), rows: pipes.slice(2).map(tableCells) });
      } else {
        para.push(...pipes);
      }
      pipes = [];
    };
    const closeAll = () => { closePipes(); closePara(); closeList(); closeQuote(); };
    const leadingCols = (line) => {
      let n = 0;
      for (const ch of line) { if (ch === ' ') n += 1; else if (ch === '\t') n += 4; else break; }
      return n;
    };

    for (const raw of (source || '').split('\n')) {
      const t = raw.trim();
      if (fenceLang !== null) {
        if (t.startsWith('```')) {
          out.push({ type: 'code', lang: fenceLang, code: fence.join('\n') });
          fence = []; fenceLang = null;
        } else {
          fence.push(raw);
        }
        continue;
      }
      if (t.startsWith('```')) {
        closeAll();
        fenceLang = t.slice(3).trim().toLowerCase();
        continue;
      }
      if (!t) { closeAll(); continue; }
      if (t.startsWith('|')) {
        if (!pipes.length) { closeList(); closeQuote(); }
        pipes.push(t);
        continue;
      }
      closePipes();
      const hm = t.match(/^(#{1,6})\s+(.*)$/);
      if (hm) {
        closePara(); closeList(); closeQuote();
        out.push({ type: 'heading', level: hm[1].length, text: hm[2].trim() });
        continue;
      }
      if (t === '---' || t === '***' || t === '___') {
        closePara(); closeList(); closeQuote();
        out.push({ type: 'rule' });
        continue;
      }
      const ul = t.match(/^[-*+][ \t]+(.*)$/);
      const ol = !ul && t.match(/^(\d{1,3})[.)][ \t]+(.*)$/);
      if (ul || ol) {
        closePara(); closeQuote();
        items.push({
          indent: Math.floor(leadingCols(raw) / 2),
          number: ol ? Number(ol[1]) : null,
          text: (ul ? ul[1] : ol[2]).trim(),
        });
        continue;
      }
      if (t.startsWith('>')) {
        closePara(); closeList();
        quote.push(t.slice(1).trim());
        continue;
      }
      if (items.length && !para.length && !quote.length && leadingCols(raw) >= 2) {
        items[items.length - 1].text += ' ' + t;
        continue;
      }
      closeList(); closeQuote();
      para.push(raw);
    }
    if (fenceLang !== null && fence.some((l) => l.trim())) {
      out.push({ type: 'code', lang: fenceLang, code: fence.join('\n') });
    }
    closeAll();
    return out;
  }

  function appendInlineMarkdown(parent, text) {
    const tokenRe = /(`[^`\n]+`)|(\[[^\]]+\]\([^)\s]+(?:\s+"[^"]*")?\))|(\*\*\*[^*\n]+\*\*\*)|(\*\*[^*\n]+\*\*)|(~~[^~\n]+~~)|(\*[^*\n]+\*)|(https?:\/\/[^\s<>()]+)/g;
    let last = 0;
    let m;
    while ((m = tokenRe.exec(text)) !== null) {
      if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
      const full = m[0];
      if (m[1]) {
        parent.appendChild(el('code', 'inline-code', full.slice(1, -1)));
      } else if (m[2]) {
        const lm = full.match(/^\[([^\]]+)\]\(([^)\s]+)/);
        if (lm) {
          const a = el('a', '', lm[1]);
          a.href = '#';
          a.dataset.chatLink = lm[2];
          a.addEventListener('click', (e) => { e.preventDefault(); handleChatLink(lm[2]); });
          parent.appendChild(a);
        } else {
          parent.appendChild(document.createTextNode(full));
        }
      } else if (m[3]) {
        const s = document.createElement('strong');
        const em = document.createElement('em');
        em.textContent = full.slice(3, -3);
        s.appendChild(em);
        parent.appendChild(s);
      } else if (m[4]) {
        const s = document.createElement('strong');
        s.textContent = full.slice(2, -2);
        parent.appendChild(s);
      } else if (m[5]) {
        const d = document.createElement('del');
        d.textContent = full.slice(2, -2);
        parent.appendChild(d);
      } else if (m[6]) {
        const em = document.createElement('em');
        em.textContent = full.slice(1, -1);
        parent.appendChild(em);
      } else if (m[7]) {
        const a = el('a', '', full);
        a.href = '#';
        a.dataset.chatLink = full;
        a.addEventListener('click', (e) => { e.preventDefault(); handleChatLink(full); });
        parent.appendChild(a);
      }
      last = tokenRe.lastIndex;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  function renderHighlightedCode(pre, source) {
    let i = 0;
    let startOfLine = true;
    const n = source.length;
    const frag = document.createDocumentFragment();
    const push = (cls, str) => {
      if (!str) return;
      if (!cls) frag.appendChild(document.createTextNode(str));
      else frag.appendChild(el('span', cls, str));
    };
    const eol = (from) => { const idx = source.indexOf('\n', from); return idx === -1 ? n : idx; };
    while (i < n) {
      const ch = source[i];
      if (ch === '\n') { push('', '\n'); i++; startOfLine = true; continue; }
      if (ch === ' ' || ch === '\t') { push('', ch); i++; continue; }
      if (ch === '/' && source[i + 1] === '/') { const e = eol(i); push('tok-cmt', source.slice(i, e)); i = e; continue; }
      if (ch === '/' && source[i + 1] === '*') {
        let e = source.indexOf('*/', i + 2);
        e = e === -1 ? n : e + 2;
        push('tok-cmt', source.slice(i, e)); i = e; startOfLine = false; continue;
      }
      if (ch === '#' && startOfLine && source[i + 1] !== '!') { const e = eol(i); push('tok-cmt', source.slice(i, e)); i = e; continue; }
      startOfLine = false;
      if (ch === '"' || ch === "'" || ch === '`') {
        let j = i + 1, closed = false;
        while (j < n && source[j] !== '\n') {
          if (source[j] === '\\') { j += 2; continue; }
          if (source[j] === ch) { closed = true; j++; break; }
          j++;
        }
        j = Math.min(j, n);
        if (!closed && ch === "'") { push('', ch); i++; }
        else { push('tok-str', source.slice(i, j)); i = j; }
        continue;
      }
      if (ch >= '0' && ch <= '9') {
        let j = i + 1;
        if (ch === '0' && (source[j] === 'x' || source[j] === 'X')) {
          j++; while (j < n && /[0-9a-fA-F]/.test(source[j])) j++;
        } else {
          while (j < n && /[0-9]/.test(source[j])) j++;
          if (source[j] === '.' && j + 1 < n && /[0-9]/.test(source[j + 1])) {
            j++; while (j < n && /[0-9]/.test(source[j])) j++;
          }
        }
        push('tok-num', source.slice(i, j)); i = j; continue;
      }
      if (ch === '_' || /[A-Za-z]/.test(ch)) {
        let j = i + 1;
        while (j < n && (source[j] === '_' || /[A-Za-z0-9]/.test(source[j]))) j++;
        const word = source.slice(i, j);
        push(KEYWORDS.has(word) ? 'tok-kw' : '', word);
        i = j; continue;
      }
      push('', ch); i++;
    }
    pre.appendChild(frag);
  }

  function renderCodeCard(b, key) {
    const lines = b.code.split('\n');
    const canFold = lines.length > 20;
    const expanded = state.expandedCode.has(key);
    const visibleLines = canFold && !expanded ? lines.slice(0, 16) : lines;

    const card = el('div', 'code-card');
    const head = el('div', 'code-head');
    head.appendChild(el('span', 'code-lang', b.lang || 'code'));
    const copyBtn = el('button', 'code-copy-btn', t('Copy'));
    copyBtn.type = 'button';
    copyBtn.addEventListener('click', async () => {
      await copyText(b.code);
      copyBtn.textContent = t('Copied');
      copyBtn.classList.add('copied');
      setTimeout(() => { copyBtn.textContent = t('Copy'); copyBtn.classList.remove('copied'); }, 1400);
    });
    head.appendChild(copyBtn);
    card.appendChild(head);

    const sc = el('div', 'code-scroll');
    const grid = el('div', 'code-grid');
    if (lines.length > 1) {
      grid.appendChild(el('div', 'code-gutter', visibleLines.map((_, i) => String(i + 1)).join('\n')));
    }
    const pre = el('pre', 'code-pre');
    renderHighlightedCode(pre, visibleLines.join('\n'));
    grid.appendChild(pre);
    sc.appendChild(grid);
    card.appendChild(sc);

    if (canFold) {
      const foldBtn = el('button', 'code-fold-btn', expanded ? t('Show less') : `Show all ${lines.length} lines`);
      foldBtn.type = 'button';
      foldBtn.addEventListener('click', () => {
        if (state.expandedCode.has(key)) state.expandedCode.delete(key);
        else state.expandedCode.add(key);
        card.replaceWith(renderCodeCard(b, key));
      });
      card.appendChild(foldBtn);
    }
    return card;
  }

  function renderMarkdown(text, blockKeyPrefix = '') {
    const wrap = el('div', 'md-body');
    const blocks = parseMarkdownBlocks(text);
    blocks.forEach((b, idx) => {
      if (b.type === 'paragraph') {
        const p = document.createElement('p');
        appendInlineMarkdown(p, b.text);
        wrap.appendChild(p);
      } else if (b.type === 'heading') {
        const h = document.createElement(`h${Math.min(6, Math.max(1, b.level))}`);
        appendInlineMarkdown(h, b.text);
        wrap.appendChild(h);
      } else if (b.type === 'rule') {
        wrap.appendChild(document.createElement('hr'));
      } else if (b.type === 'quote') {
        const q = document.createElement('blockquote');
        const p = document.createElement('p');
        appendInlineMarkdown(p, b.text);
        q.appendChild(p);
        wrap.appendChild(q);
      } else if (b.type === 'list') {
        const list = el('div', 'md-list');
        for (const it of b.items) {
          const row = el('div', 'md-list-row');
          row.style.paddingLeft = `${it.indent * 18}px`;
          row.appendChild(el('span', 'md-list-marker', it.number !== null ? `${it.number}.` : '•'));
          const body = el('div', 'md-list-body');
          appendInlineMarkdown(body, it.text);
          row.appendChild(body);
          list.appendChild(row);
        }
        wrap.appendChild(list);
      } else if (b.type === 'table') {
        const tw = el('div', 'md-table-wrap');
        const tbl = el('table', 'md-table');
        const thead = document.createElement('thead');
        const hr = document.createElement('tr');
        const cols = b.rows.reduce((m, r) => Math.max(m, r.length), b.header.length);
        for (let c = 0; c < cols; c++) {
          const th = document.createElement('th');
          appendInlineMarkdown(th, b.header[c] || '');
          hr.appendChild(th);
        }
        thead.appendChild(hr);
        const tbody = document.createElement('tbody');
        for (const r of b.rows) {
          const tr = document.createElement('tr');
          for (let c = 0; c < cols; c++) {
            const td = document.createElement('td');
            appendInlineMarkdown(td, r[c] || '');
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
        }
        tbl.append(thead, tbody);
        tw.appendChild(tbl);
        wrap.appendChild(tw);
      } else if (b.type === 'code') {
        wrap.appendChild(renderCodeCard(b, `${blockKeyPrefix}:c${idx}`));
      }
    });
    return wrap;
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
  }

  // MARK: Chat links (http/https confirm, file:// or relative -> files.read)
  function handleChatLink(raw) {
    const trimmed = (raw || '').trim();
    if (!trimmed) return;
    if (/^https?:\/\//i.test(trimmed)) {
      state.pendingWebLink = trimmed;
      $('dlg-link-url').textContent = trimmed;
      openModal($('dlg-link'));
      return;
    }
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) && !/^file:/i.test(trimmed)) {
      showToast("AGY Remote doesn't open this kind of link.");
      return;
    }
    openFileViewer(trimmed);
  }

  async function openFileViewer(link) {
    const [base, frag] = link.split('#');
    const lineMatch = (frag || '').match(/^L(\d+)/);
    const focusLine = lineMatch ? Number(lineMatch[1]) : null;
    const title = baseName(decodeURIComponent(base.replace(/^file:\/\//i, ''))) || link;
    $('dlg-file-title').textContent = title;
    const copyBtn = $('file-copy-btn');
    copyBtn.hidden = true;
    const body = $('dlg-file-body');
    body.replaceChildren(el('div', 'center-status', 'Loading file…'));
    openModal($('dlg-file'));
    try {
      const params = { path: link };
      if (state.selectedChatId) params.chatId = state.selectedChatId;
      const r = await rpc('files.read', params);
      $('dlg-file-title').textContent = r.name || title;
      const text = r.text || '';
      copyBtn.hidden = false;
      copyBtn.onclick = async () => { await copyText(text); showToast('Copied file contents'); };
      const lines = text.split('\n');
      const pad = String(lines.length).length;
      const box = el('div', 'file-lines');
      let focusEl = null;
      lines.forEach((ln, i) => {
        const row = el('div', 'file-line' + (i + 1 === focusLine ? ' focus' : ''));
        const num = el('span', 'file-line-num', String(i + 1).padStart(pad, ' '));
        const txt = el('span', '', ln || ' ');
        row.append(num, txt);
        if (i + 1 === focusLine) focusEl = row;
        box.appendChild(row);
      });
      if (r.truncated) {
        box.appendChild(el('div', 'sheet-section-footer', 'The file is longer; only the first 1 MB is shown.'));
      }
      body.replaceChildren(box);
      if (focusEl) requestAnimationFrame(() => focusEl.scrollIntoView({ block: 'center' }));
    } catch (e) {
      const msg = e.code === 'not_allowed' ? 'This file is outside the folders the computer shares.'
        : e.code === 'not_text' ? "This file isn't text, so it can't be shown here."
        : e.message;
      body.replaceChildren(el('div', 'center-status', msg));
    }
  }

  // MARK: Reply splitting & Step summary (mirrors MessageComponents.swift)
  function splitReplyParts(m) {
    const text = m.text || '';
    const steps = m.steps || [];
    const parts = [];
    let cursor = 0;
    let group = [];
    let groupAt = 0;
    for (const s of steps) {
      const at = Math.min(Math.max(s.at ?? 0, 0), text.length);
      const between = at > cursor ? text.slice(cursor, at) : '';
      if (between.trim()) {
        if (group.length) { parts.push({ type: 'steps', id: `s${groupAt}`, steps: group }); group = []; }
        parts.push({ type: 'text', id: `t${cursor}`, text: between.replace(/^\n+|\n+$/g, '') });
      }
      if (at > cursor) cursor = at;
      if (!group.length) groupAt = cursor;
      group.push(s);
    }
    if (group.length) parts.push({ type: 'steps', id: `s${groupAt}`, steps: group });
    const rest = text.slice(cursor);
    if (rest.trim()) parts.push({ type: 'text', id: `t${cursor}`, text: rest.replace(/^\n+|\n+$/g, '') });
    return parts;
  }

  function summarizeSteps(calls) {
    const order = [];
    const byKind = new Map();
    for (const c of calls) {
      const k = c.status === 'done' && ['read', 'edit', 'run', 'search', 'fetch', 'delete'].includes(c.kind) ? c.kind : 'other';
      if (!byKind.has(k)) { order.push(k); byKind.set(k, []); }
      byKind.get(k).push(c);
    }
    const pieces = order.map((k) => {
      const list = byKind.get(k);
      const files = new Set(list.map((x) => x.path).filter(Boolean)).size;
      const one = baseName(list[0]?.path);
      const n = Math.max(files, ['read', 'edit', 'delete'].includes(k) ? 1 : list.length);
      if (k === 'read') return files <= 1 && one ? `Read ${one}` : `Read ${n} files`;
      if (k === 'edit') return files <= 1 && one ? `Edited ${one}` : `Edited ${n} files`;
      if (k === 'delete') return `Deleted ${n} files`;
      if (k === 'run') return list.length === 1 ? 'Ran 1 command' : `Ran ${list.length} commands`;
      if (k === 'search') return list.length === 1 ? 'Searched 1 time' : `Searched ${list.length} times`;
      if (k === 'fetch') return list.length === 1 ? 'Fetched 1 page' : `Fetched ${list.length} pages`;
      return list.length === 1 ? '1 step' : `${list.length} steps`;
    });
    return pieces.length ? pieces.join(', ') : t('Working');
  }

  function stepIconName(kind) {
    const map = { read: 'doc', edit: 'pencil', delete: 'trash', move: 'arrowRight', search: 'search', run: 'terminal', fetch: 'globe', think: 'think' };
    return map[kind] || 'tool';
  }

  function clipAtBoundary(text, limit) {
    if (!text || text.length <= limit + 400) return text || '';
    const winStart = Math.max(0, limit - 400);
    const doubleNl = text.lastIndexOf('\n\n', limit);
    if (doubleNl >= winStart) return text.slice(0, doubleNl);
    const singleNl = text.lastIndexOf('\n', limit);
    if (singleNl >= winStart) return text.slice(0, singleNl);
    return text.slice(0, limit);
  }

  function thoughtSnippet(text) {
    for (const raw of (text || '').split('\n')) {
      const clean = raw.trim().replace(/^([#>*+-]|\d+\.)\s+/, '').replace(/[*_`]/g, '').trim();
      if (clean) return clean.length > 52 ? clean.slice(0, 51) + '…' : clean;
    }
    return '';
  }

  // MARK: Render Transcript
  function renderThoughtCard(thought, thoughtKey, live) {
    const expanded = state.expandedThoughts.has(thoughtKey);
    const card = el('div', 'thought-card' + (expanded ? ' open' : ''));
    const toggle = el('button', 'thought-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.append(
      svgIcon('think', 15, 'thought-ic'),
      el('span', 'thought-label', live ? t('Thinking') : t('Thought'))
    );
    const snippet = thoughtSnippet(thought);
    if (!expanded && snippet) toggle.appendChild(el('span', 'thought-preview', snippet));
    toggle.append(
      el('span', 'thought-meta', compactNum(thought.length)),
      svgIcon('chevronRight', 13, 'chevron' + (expanded ? ' open' : ''))
    );
    toggle.addEventListener('click', () => {
      if (state.expandedThoughts.has(thoughtKey)) state.expandedThoughts.delete(thoughtKey);
      else state.expandedThoughts.add(thoughtKey);
      card.replaceWith(renderThoughtCard(thought, thoughtKey, live));
    });
    card.appendChild(toggle);

    if (expanded) {
      const body = el('div', 'thought-body');
      const showFull = state.expandedFullThoughts.has(thoughtKey);
      const isTruncated = !showFull && thought.length > THOUGHT_PREVIEW_CHARS + 400;
      const shown = isTruncated ? clipAtBoundary(thought, THOUGHT_PREVIEW_CHARS) : thought;
      body.appendChild(renderMarkdown(shown, `${thoughtKey}:md`));

      if (isTruncated || thought.length > 800) {
        const acts = el('div', 'thought-actions');
        if (isTruncated) {
          const remaining = thought.length - shown.length;
          const moreBtn = el('button', 'thought-action-btn', isJa() ? `思考をすべて表示 (+${compactNum(remaining)})` : `Show full thought (+${compactNum(remaining)})`);
          moreBtn.type = 'button';
          moreBtn.addEventListener('click', () => {
            state.expandedFullThoughts.add(thoughtKey);
            card.replaceWith(renderThoughtCard(thought, thoughtKey, live));
          });
          acts.appendChild(moreBtn);
        }
        const colBtn = el('button', 'thought-action-btn', t('Collapse'));
        colBtn.type = 'button';
        colBtn.addEventListener('click', () => {
          state.expandedThoughts.delete(thoughtKey);
          card.replaceWith(renderThoughtCard(thought, thoughtKey, live));
        });
        acts.appendChild(colBtn);
        body.appendChild(acts);
      }
      card.appendChild(body);
    }
    return card;
  }

  function renderStepRow(s, stepKey, isLast) {
    const row = el('div', 'step-row');
    const rail = el('div', 'step-rail');
    const dot = el('span', 'step-dot' + (s.status === 'failed' ? ' failed' : ''));
    if (s.status === 'running') dot.appendChild(el('span', 'running-spinner'));
    else dot.appendChild(svgIcon(s.status === 'failed' ? 'alert' : stepIconName(s.kind), 13));
    rail.appendChild(dot);
    if (!isLast) rail.appendChild(el('span', 'step-line'));

    const body = el('div', 'step-body');
    const detailOpen = !!(s.detail && state.expandedStepDetails.has(stepKey));
    if (s.detail) {
      const btn = el('button', 'step-row-btn');
      btn.type = 'button';
      btn.setAttribute('aria-expanded', String(detailOpen));
      btn.appendChild(el('span', 'step-row-title', s.title));
      if (s.added + s.removed > 0) {
        const d = el('span', 'line-delta');
        if (s.added > 0) d.appendChild(el('span', 'delta-add', `+${s.added}`));
        if (s.removed > 0) d.appendChild(el('span', 'delta-rem', `−${s.removed}`));
        btn.appendChild(d);
      }
      btn.appendChild(svgIcon('chevronRight', 12, 'chevron' + (detailOpen ? ' open' : '')));
      btn.addEventListener('click', () => {
        if (state.expandedStepDetails.has(stepKey)) state.expandedStepDetails.delete(stepKey);
        else state.expandedStepDetails.add(stepKey);
        row.replaceWith(renderStepRow(s, stepKey, isLast));
      });
      body.appendChild(btn);

      if (detailOpen) {
        const box = el('div', 'step-detail-box');
        const fullOut = state.expandedFullStepDetails.has(stepKey);
        const clipped = !fullOut && s.detail.length > STEP_DETAIL_PREVIEW_CHARS + 300;
        const shown = clipped ? clipAtBoundary(s.detail, STEP_DETAIL_PREVIEW_CHARS) : s.detail;
        box.appendChild(el('pre', 'step-detail-pre', shown));
        if (clipped) {
          const rem = s.detail.length - shown.length;
          const mBtn = el('button', 'step-detail-more-btn', isJa() ? `出力をすべて表示 (+${compactNum(rem)})` : `Show full output (+${compactNum(rem)})`);
          mBtn.type = 'button';
          mBtn.addEventListener('click', () => {
            state.expandedFullStepDetails.add(stepKey);
            row.replaceWith(renderStepRow(s, stepKey, isLast));
          });
          box.appendChild(mBtn);
        }
        body.appendChild(box);
      }
    } else {
      const tr = el('div', 'step-title-row');
      tr.appendChild(el('span', 'step-row-title', s.title));
      if (s.added + s.removed > 0) {
        const d = el('span', 'line-delta');
        if (s.added > 0) d.appendChild(el('span', 'delta-add', `+${s.added}`));
        if (s.removed > 0) d.appendChild(el('span', 'delta-rem', `−${s.removed}`));
        tr.appendChild(d);
      }
      body.appendChild(tr);
    }

    row.append(rail, body);
    return row;
  }

  function renderStepGroup(calls, groupKey, live) {
    const wrap = el('div', 'step-group');
    const expanded = state.expandedSteps.has(groupKey);
    const btn = el('button', 'step-group-toggle');
    btn.type = 'button';
    btn.appendChild(el('span', '', summarizeSteps(calls)));
    let added = 0, removed = 0;
    for (const c of calls) {
      if (c.status === 'done') { added += c.added || 0; removed += c.removed || 0; }
    }
    if (added + removed > 0) {
      const delta = el('span', 'line-delta');
      if (added > 0) delta.appendChild(el('span', 'delta-add', `+${added}`));
      if (removed > 0) delta.appendChild(el('span', 'delta-rem', `−${removed}`));
      btn.appendChild(delta);
    }
    btn.appendChild(svgIcon('chevronRight', 13, 'chevron' + (expanded ? ' open' : '')));
    btn.addEventListener('click', () => {
      if (state.expandedSteps.has(groupKey)) state.expandedSteps.delete(groupKey);
      else state.expandedSteps.add(groupKey);
      wrap.replaceWith(renderStepGroup(calls, groupKey, live));
    });
    wrap.appendChild(btn);

    if (expanded) {
      const tl = el('div', 'step-timeline');
      const expandAll = state.expandedAllSteps.has(groupKey) || calls.length <= STEP_COLLAPSE_THRESHOLD;
      const mkStepRow = (c, origIdx, isLast) => {
        const st = c.status === 'failed' ? 'failed' : c.status === 'done' ? 'done' : (live && origIdx === calls.length - 1 ? 'running' : 'done');
        const step = {
          id: c.id || String(origIdx),
          kind: c.kind,
          title: baseName(c.path) || c.title || c.kind || 'Tool',
          detail: c.detail || null,
          status: st,
          added: c.added || 0,
          removed: c.removed || 0,
        };
        return renderStepRow(step, `${groupKey}:step:${step.id}`, isLast);
      };
      if (expandAll) {
        calls.forEach((c, i) => tl.appendChild(mkStepRow(c, i, i === calls.length - 1)));
      } else {
        for (let i = 0; i < 4; i++) tl.appendChild(mkStepRow(calls[i], i, false));
        const hiddenCount = calls.length - 10;
        const moreBtn = el('button', 'step-more-btn', isJa() ? `他 ${hiddenCount} 件のステップを表示` : `Show ${hiddenCount} more steps`);
        moreBtn.type = 'button';
        moreBtn.addEventListener('click', () => {
          state.expandedAllSteps.add(groupKey);
          wrap.replaceWith(renderStepGroup(calls, groupKey, live));
        });
        tl.appendChild(moreBtn);
        for (let i = calls.length - 6; i < calls.length; i++) {
          tl.appendChild(mkStepRow(calls[i], i, i === calls.length - 1));
        }
      }
      wrap.appendChild(tl);
    }
    return wrap;
  }

  function renderPlanMark(status) {
    const cls = status === 'done' ? 'done' : status === 'active' ? 'active' : 'pending';
    const icon = status === 'done' ? 'checkCircle' : status === 'active' ? 'circleDot' : 'circleEmpty';
    const wrap = el('span', `plan-mark ${cls}`);
    wrap.appendChild(svgIcon(icon, 15));
    return wrap;
  }

  function renderPlanCard(plan) {
    const card = el('div', 'plan-card');
    const done = plan.filter((p) => p.status === 'done').length;
    const head = el('div', 'plan-head');
    head.append(el('span', '', 'Plan'), el('span', 'plan-count', `${done}/${plan.length}`));
    const list = el('div', 'plan-entries');
    for (const p of plan) {
      const row = el('div', 'plan-entry' + (p.status === 'done' ? ' completed' : ''));
      row.append(renderPlanMark(p.status), el('span', '', p.text || ''));
      list.appendChild(row);
    }
    card.append(head, list);
    return card;
  }

  function renderDiffBox(before, after) {
    const oldL = (before || '').split('\n');
    const newL = (after || '').split('\n');
    while (oldL.length && newL.length && oldL[0] === newL[0]) { oldL.shift(); newL.shift(); }
    while (oldL.length && newL.length && oldL[oldL.length - 1] === newL[newL.length - 1]) { oldL.pop(); newL.pop(); }
    const box = el('div', 'approval-codebox');
    const rem = oldL.length > 4 && newL.length ? [...oldL.slice(0, 3).map((l) => `- ${l}`), `… ${oldL.length - 3} more`] : oldL.map((l) => `- ${l}`);
    const add = newL.map((l) => `+ ${l}`);
    rem.forEach((l, i) => {
      if (i > 0) box.appendChild(document.createTextNode('\n'));
      box.appendChild(el('span', 'diff-rem', l));
    });
    if (rem.length && add.length) box.appendChild(document.createTextNode('\n'));
    add.forEach((l, i) => {
      if (i > 0) box.appendChild(document.createTextNode('\n'));
      box.appendChild(el('span', 'diff-add', l));
    });
    return box;
  }

  function renderApprovalCard(req, live) {
    const answered = req._answered || req.answer;
    const stale = !live && !answered;

    if (req.what === 'question') {
      if (stale) {
        const line = el('div', 'approval-answered');
        line.append(svgIcon('clock', 15), el('span', 'summary', 'This question is no longer waiting.'));
        return line;
      }
      if (answered) {
        const line = el('div', 'approval-answered');
        line.append(svgIcon(answered === 'skipped' ? 'skip' : 'check', 15), el('span', 'summary', answered === 'skipped' ? 'Skipped' : 'Answered'));
        return line;
      }
      const card = el('div', 'approval-card');
      const kicker = el('div', 'approval-kicker');
      kicker.append(svgIcon('question', 15), el('span', '', 'The agent has a question'));
      card.appendChild(kicker);
      const picked = new Map();
      const written = new Map();
      const sendBtn = el('button', 'btn-prominent', 'Send');
      sendBtn.type = 'button';
      sendBtn.disabled = true;

      const updateComplete = () => {
        const ok = (req.questions || []).every((q) => (picked.get(q.key)?.size || 0) > 0 || (written.get(q.key) || '').trim().length > 0);
        sendBtn.disabled = !ok;
      };

      for (const q of req.questions || []) {
        const qb = el('div', 'question-block');
        qb.appendChild(el('div', 'approval-title', q.question || ''));
        if (q.multi) qb.appendChild(el('div', 'sheet-row-sub', 'Select all that apply'));
        for (const opt of q.options || []) {
          const lbl = el('label', 'question-option');
          const inp = document.createElement('input');
          inp.type = q.multi ? 'checkbox' : 'radio';
          inp.name = `q-${req.id}-${q.key}`;
          inp.addEventListener('change', () => {
            const set = picked.get(q.key) || new Set();
            if (q.multi) { if (inp.checked) set.add(opt.id); else set.delete(opt.id); }
            else { set.clear(); if (inp.checked) set.add(opt.id); }
            picked.set(q.key, set);
            updateComplete();
          });
          lbl.append(inp, el('span', '', opt.label));
          qb.appendChild(lbl);
        }
        if (q.other) {
          const inp = el('input', 'question-other');
          inp.placeholder = 'Other answer';
          inp.addEventListener('input', () => { written.set(q.key, inp.value); updateComplete(); });
          qb.appendChild(inp);
        }
        card.appendChild(qb);
      }

      const actions = el('div', 'approval-actions');
      const skipBtn = el('button', 'btn-secondary', 'Skip');
      skipBtn.type = 'button';
      skipBtn.addEventListener('click', async () => {
        req._answered = 'skipped';
        card.replaceWith(renderApprovalCard(req, live));
        try { await rpc('question.answer', { approvalId: req.id, skip: true }); } catch (e) { showToast(e.message); }
      });
      sendBtn.addEventListener('click', async () => {
        const answers = {};
        for (const q of req.questions || []) {
          const set = picked.get(q.key) || new Set();
          if (q.multi) answers[q.key] = (q.options || []).map((o) => o.id).filter((id) => set.has(id));
          else if (set.size) answers[q.key] = [...set][0];
          const txt = (written.get(q.key) || '').trim();
          if (q.other && txt) answers[q.other] = txt;
        }
        req._answered = 'answered';
        card.replaceWith(renderApprovalCard(req, live));
        try { await rpc('question.answer', { approvalId: req.id, answers }); } catch (e) { showToast(e.message); }
      });
      actions.append(skipBtn, el('span', 'spacer'), sendBtn);
      card.appendChild(actions);
      return card;
    }

    if (answered || stale) {
      const opt = (req.choices || []).find((c) => c.id === answered);
      const allowed = (opt?.effect || '').startsWith('allow');
      const line = el('div', 'approval-answered');
      line.appendChild(svgIcon(stale ? 'clock' : (allowed ? 'check' : 'xmark'), 15));
      const summary = req.command || (req.path ? `${req.what === 'write' ? 'Create' : 'Edit'} ${baseName(req.path)}` : req.title || 'Approval');
      line.appendChild(el('span', 'summary' + (req.command ? ' mono' : ''), summary));
      if (opt) line.appendChild(el('span', '', opt.label));
      return line;
    }

    const card = el('div', 'approval-card');
    card.appendChild(el('div', 'approval-kicker', 'Needs your approval'));
    if (req.command) {
      card.appendChild(el('div', 'approval-title', 'Run a command'));
      card.appendChild(el('div', 'approval-codebox', req.command));
    } else if (req.path && req.before && req.after) {
      card.appendChild(el('div', 'approval-title', `Edit ${baseName(req.path)}`));
      card.appendChild(renderDiffBox(req.before, req.after));
    } else if (req.path && req.after) {
      card.appendChild(el('div', 'approval-title', `Create ${baseName(req.path)}`));
      const lines = req.after.split('\n').length;
      card.appendChild(el('div', 'sheet-row-sub mono', `${req.path} · ${lines} lines`));
    } else {
      card.appendChild(el('div', 'approval-title', req.title || 'Use a tool'));
    }

    const actions = el('div', 'approval-actions');
    const choices = req.choices || [];
    const denies = choices.filter((c) => !(c.effect || '').startsWith('allow'));
    const allows = choices.filter((c) => (c.effect || '').startsWith('allow'));
    const answerClick = async (choice) => {
      req._answered = choice.id;
      card.replaceWith(renderApprovalCard(req, live));
      try { await rpc('approval.answer', { approvalId: req.id, choice: choice.id }); } catch (e) { showToast(e.message); }
    };
    for (const c of denies) {
      const b = el('button', 'btn-secondary', c.label);
      b.type = 'button';
      b.addEventListener('click', () => answerClick(c));
      actions.appendChild(b);
    }
    actions.appendChild(el('span', 'spacer'));
    for (const c of allows) {
      const prom = c.effect === 'allow_once' || allows.length === 1;
      const b = el('button', prom ? 'btn-prominent' : 'btn-secondary', c.label);
      b.type = 'button';
      b.addEventListener('click', () => answerClick(c));
      actions.appendChild(b);
    }
    card.appendChild(actions);
    return card;
  }

  function tailHash(s) {
    if (!s) return '0';
    return `${s.length}:${s.slice(0, 32)}:${s.slice(-32)}`;
  }

  function messageSignature(m) {
    const stepsSig = (m.steps || [])
      .map((s) => `${s.id}:${s.status}:${s.title || ''}:${s.detail ? s.detail.length : 0}:${s.added || 0}:${s.removed || 0}`)
      .join(';');
    const planSig = (m.plan || []).map((p) => `${p.status}:${(p.text || '').length}`).join(';');
    const appSig = (m.approvals || []).map((a) => `${a.id}:${a._answered || a.answer || ''}`).join(';');
    return [
      m.id,
      m.from,
      m.live ? 1 : 0,
      m.seconds ?? '',
      tailHash(m.text),
      (m.attachments || []).length,
      tailHash(m.thinking),
      stepsSig,
      planSig,
      appSig,
    ].join('|');
  }

  function renderMessageNode(m, viewKey, deferRender) {
    if (m.from === 'user') {
      const row = el('div', 'msg-user' + (deferRender ? ' msg-deferred' : ''));
      row.dataset.msgId = m.id;
      if (m.attachments && m.attachments.length) {
        const atts = el('div', 'msg-user-attachments');
        for (const a of m.attachments) {
          if (a.kind === 'image' && a.previewUrl) {
            const img = el('img', 'att-thumb-img');
            img.src = a.previewUrl;
            img.alt = a.name || 'image';
            atts.appendChild(img);
          } else {
            const pill = el('div', 'att-pill' + (a.workspacePath ? ' mono' : ''));
            pill.append(el('span', '', a.workspacePath ? `@ ${a.workspacePath}` : a.name || 'file'));
            atts.appendChild(pill);
          }
        }
        row.appendChild(atts);
      }
      if (m.text) {
        const bw = el('div', 'user-bubble-wrap');
        const uCopy = el('button', 'user-copy-btn');
        uCopy.type = 'button';
        uCopy.title = t('Copy');
        uCopy.setAttribute('aria-label', t('Copy'));
        uCopy.appendChild(svgIcon('copy', 14));
        uCopy.addEventListener('click', async () => {
          await copyText(m.text);
          uCopy.replaceChildren(svgIcon('check', 14));
          setTimeout(() => { uCopy.replaceChildren(svgIcon('copy', 14)); }, 1400);
        });
        bw.append(uCopy, el('div', 'user-bubble', m.text));
        row.appendChild(bw);
      }
      return row;
    }

    const col = el('div', 'msg-agent' + (deferRender ? ' msg-deferred' : ''));
    col.dataset.msgId = m.id;
    if (m.plan && m.plan.length && !m.live) {
      col.appendChild(renderPlanCard(m.plan));
    }
    if ((m.thinking || '').trim()) {
      const thoughtKey = `${viewKey || 'd'}:${m.id}:thought`;
      col.appendChild(renderThoughtCard(m.thinking, thoughtKey, m.live && !(m.text || '').trim()));
    }
    const parts = splitReplyParts(m);
    parts.forEach((part, pIdx) => {
      const isLast = pIdx === parts.length - 1;
      if (part.type === 'text') {
        col.appendChild(renderMarkdown(part.text, `${m.id}:${part.id}`));
      } else {
        const gKey = `${viewKey || 'd'}:${m.id}:${part.id}`;
        col.appendChild(renderStepGroup(part.steps, gKey, m.live && isLast));
      }
    });

    for (const req of m.approvals || []) {
      col.appendChild(renderApprovalCard(req, m.live));
    }

    if (m.live) {
      const line = el('div', 'live-status-line');
      const animKey = `live:${viewKey || 'draft'}:${m.id}`;
      line.append(createThinkingIndicator(16, null, animKey), el('span', '', liveStatusOf(m)));
      col.appendChild(line);
    } else if (typeof m.seconds === 'number') {
      const dur = formatDuration(m.seconds);
      col.appendChild(el('div', 'worked-duration', isJa() ? `${dur} 処理しました` : `Worked for ${dur}`));
    }

    if (!m.live && (m.text || '').trim()) {
      const acts = el('div', 'msg-actions');
      const copyBtn = el('button', 'msg-action-btn');
      copyBtn.type = 'button';
      copyBtn.title = t('Copy');
      copyBtn.setAttribute('aria-label', t('Copy'));
      copyBtn.appendChild(svgIcon('copy', 15));
      copyBtn.addEventListener('click', async () => {
        await copyText(m.text);
        copyBtn.replaceChildren(svgIcon('check', 15));
        setTimeout(() => { copyBtn.replaceChildren(svgIcon('copy', 15)); }, 1400);
      });
      acts.appendChild(copyBtn);

      if (navigator.share) {
        const shareBtn = el('button', 'msg-action-btn');
        shareBtn.type = 'button';
        shareBtn.title = t('Share');
        shareBtn.setAttribute('aria-label', t('Share'));
        shareBtn.appendChild(svgIcon('share', 15));
        shareBtn.addEventListener('click', () => { navigator.share({ text: m.text }).catch(() => {}); });
        acts.appendChild(shareBtn);
      }

      const retryBtn = el('button', 'msg-action-btn');
      retryBtn.type = 'button';
      retryBtn.title = t('Retry');
      retryBtn.setAttribute('aria-label', t('Retry'));
      retryBtn.appendChild(svgIcon('retry', 15));
      retryBtn.addEventListener('click', () => {
        const curMsgs = currentMessages();
        const curIdx = curMsgs.findIndex((x) => x.id === m.id);
        for (let j = curIdx - 1; j >= 0; j--) {
          if (curMsgs[j].from === 'user') { submitPrompt(curMsgs[j].text, [], false); break; }
        }
      });
      acts.appendChild(retryBtn);
      col.appendChild(acts);
    }

    return col;
  }

  function renderTranscript(opts = {}) {
    const force = !!opts.force;
    const viewKey = currentViewKey();
    const langNow = isJa() ? 'ja' : 'en';
    const msgs = currentMessages();
    const wrap = $('transcript');
    const scroller = $('transcript-scroll');
    const wasPinned = state.pinnedBottom;
    const visibleCount = viewKey ? (state.visibleCountByChat.get(viewKey) || INITIAL_VISIBLE_MESSAGES) : INITIAL_VISIBLE_MESSAGES;
    const startIdx = Math.max(0, msgs.length - visibleCount);

    const makeLoadEarlierBtn = (hiddenCount) => {
      const b = el(
        'button',
        'load-earlier-btn',
        isJa() ? `以前のメッセージを表示（残り ${hiddenCount} 件）` : `Load earlier messages (${hiddenCount} more)`
      );
      b.type = 'button';
      b.addEventListener('click', () => {
        const prevFromBottom = scroller.scrollHeight - scroller.scrollTop;
        const curVisible = state.visibleCountByChat.get(viewKey) || INITIAL_VISIBLE_MESSAGES;
        state.visibleCountByChat.set(viewKey, Math.min(msgs.length, curVisible + LOAD_MORE_MESSAGES));
        renderTranscript();
        scroller.scrollTop = scroller.scrollHeight - prevFromBottom;
      });
      return b;
    };

    if (force || state.renderedViewKey !== viewKey || state.renderedLang !== langNow) {
      state.renderedNodes.clear();
      const frag = document.createDocumentFragment();
      if (startIdx > 0) frag.appendChild(makeLoadEarlierBtn(startIdx));
      for (let i = startIdx; i < msgs.length; i++) {
        const m = msgs[i];
        const node = renderMessageNode(m, viewKey, i < msgs.length - 4);
        state.renderedNodes.set(m.id, { el: node, sig: messageSignature(m) });
        frag.appendChild(node);
      }
      wrap.replaceChildren(frag);
      state.renderedViewKey = viewKey;
      state.renderedLang = langNow;
      state.renderedStartIdx = startIdx;
      if (wasPinned) {
        requestAnimationFrame(() => { scroller.scrollTop = scroller.scrollHeight; });
      } else if (msgs.length) {
        state.unseenOutput = true;
        updateJumpButton();
      }
      renderComposerNotices();
      return;
    }

    const existingLoadBtn = wrap.querySelector(':scope > .load-earlier-btn');
    if (startIdx > 0) {
      const nextBtn = makeLoadEarlierBtn(startIdx);
      if (existingLoadBtn) existingLoadBtn.replaceWith(nextBtn);
      else wrap.prepend(nextBtn);
    } else if (existingLoadBtn) {
      existingLoadBtn.remove();
    }

    const validIds = new Set();
    for (let i = startIdx; i < msgs.length; i++) validIds.add(msgs[i].id);
    for (const [id, entry] of [...state.renderedNodes.entries()]) {
      if (!validIds.has(id) || !entry.el.isConnected) {
        if (entry.el.isConnected) entry.el.remove();
        state.renderedNodes.delete(id);
      }
    }

    if (startIdx < state.renderedStartIdx) {
      const anchor = wrap.querySelector(':scope > [data-msg-id]');
      const preFrag = document.createDocumentFragment();
      const limit = Math.min(state.renderedStartIdx, msgs.length);
      for (let i = startIdx; i < limit; i++) {
        const m = msgs[i];
        if (state.renderedNodes.has(m.id)) continue;
        const node = renderMessageNode(m, viewKey, i < msgs.length - 4);
        state.renderedNodes.set(m.id, { el: node, sig: messageSignature(m) });
        preFrag.appendChild(node);
      }
      if (preFrag.childNodes.length) {
        if (anchor) anchor.before(preFrag);
        else wrap.appendChild(preFrag);
      }
    }
    state.renderedStartIdx = startIdx;

    let changed = false;
    for (let i = startIdx; i < msgs.length; i++) {
      const m = msgs[i];
      const sig = messageSignature(m);
      const defer = i < msgs.length - 4;
      const entry = state.renderedNodes.get(m.id);
      if (entry && entry.sig === sig && entry.el.isConnected) {
        entry.el.classList.toggle('msg-deferred', defer);
        continue;
      }
      const nextEl = renderMessageNode(m, viewKey, defer);
      if (entry && entry.el.isConnected) entry.el.replaceWith(nextEl);
      else wrap.appendChild(nextEl);
      state.renderedNodes.set(m.id, { el: nextEl, sig });
      changed = true;
    }

    if (changed) {
      if (wasPinned) {
        requestAnimationFrame(() => { scroller.scrollTop = scroller.scrollHeight; });
      } else if (msgs.length) {
        state.unseenOutput = true;
        updateJumpButton();
      }
    }
    renderComposerNotices();
  }

  // MARK: Render Header, ZeroState, Sidebar, Composer
  function renderHeader() {
    const model = selectedModelObj();
    $('header-model-short').textContent = model ? shortModelName(model.name) : '';
    $('header-connected-dot').hidden = !state.connected;

    const empty = isEmptyChat();
    $('header-trailing-empty').hidden = !empty;
    $('header-trailing-chat').hidden = empty;

    const ring = $('hdr-computer-btn');
    ring.classList.toggle('online', state.connected);
    ring.classList.toggle('standby', state.connecting && !state.connected);

    const usageBtn = $('hdr-usage-btn');
    const lim = headerPlanLimit();
    const ctx = state.selectedChatId ? state.usageByChat.get(state.selectedChatId) : null;
    if (lim || ctx) {
      usageBtn.hidden = false;
      if (lim) {
        const pct = Math.floor(lim.remaining);
        usageBtn.textContent = `${pct}%`;
        usageBtn.style.color = pct < 25 ? limitTint(pct) : 'var(--on-surface-variant)';
      } else {
        usageBtn.textContent = `${Math.round((ctx.used / Math.max(1, ctx.size)) * 100)}%`;
        usageBtn.style.color = 'var(--on-surface-variant)';
      }
    } else {
      usageBtn.hidden = true;
    }
  }

  function renderStage() {
    const empty = isEmptyChat();
    const reason = state.selectedChatId ? state.unreadableByChat.get(state.selectedChatId) : null;
    const msgs = currentMessages();

    $('aurora-backdrop').classList.toggle('active', empty);
    $('working-glow').hidden = !(isCurrentRunning() && state.pinnedBottom && !empty);

    const zeroEl = $('zero-state');
    const centerEl = $('center-status');
    const transEl = $('transcript-scroll');

    if (!state.connected && (empty || !msgs.length)) {
      zeroEl.hidden = true; transEl.hidden = true; centerEl.hidden = false;
      centerEl.replaceChildren();
      if (state.connecting) {
        centerEl.append(createThinkingIndicator(22), el('p', '', `Connecting to ${state.computer.name || 'computer'}…`));
      } else {
        centerEl.append(
          el('h2', '', `Can't reach ${state.computer.name || 'computer'}`),
          el('p', '', "Make sure it's on and agy-connector is running. Retrying…")
        );
      }
      return;
    }

    if (empty) {
      centerEl.hidden = true; transEl.hidden = true; zeroEl.hidden = false;
      zeroEl.replaceChildren();
      if (state.draft.trim()) return;
      const folder = currentFolderObj();
      if (folder) {
        const chip = el('button', 'project-chip');
        chip.type = 'button';
        chip.append(el('span', '', folder.name));
        if (folder.kind) chip.append(el('span', 'stack-tag', folder.kind));
        chip.addEventListener('click', () => openDrawer());
        zeroEl.appendChild(chip);
      }
      const local = folder ? state.chats.filter((c) => c.folder === folder.path) : [];
      const picks = (local.length ? local : state.chats).slice(0, 4);
      for (const c of picks) {
        const row = el('button', 'recent-chat-row');
        row.type = 'button';
        row.append(svgIcon('history', 16, 'recent-ic'), el('span', '', c.title || 'Untitled chat'));
        row.addEventListener('click', () => openChat(c.id));
        zeroEl.appendChild(row);
      }
      return;
    }

    if (reason && !msgs.length) {
      zeroEl.hidden = true; transEl.hidden = true; centerEl.hidden = false;
      centerEl.replaceChildren(
        el('h2', '', reason === 'cli_unsaved' ? "Can't show this chat yet" : 'Open this chat on your computer'),
        el('p', '', reason === 'cli_unsaved'
          ? "It's open in the agy CLI, but agy couldn't save it where other apps can read it."
          : 'This chat could not be loaded by agy.')
      );
      return;
    }

    if (state.isLoadingChat && !msgs.length) {
      zeroEl.hidden = true; transEl.hidden = true; centerEl.hidden = false;
      centerEl.replaceChildren(createThinkingIndicator(20), el('p', '', 'Loading chat…'));
      return;
    }

    zeroEl.hidden = true; centerEl.hidden = true; transEl.hidden = false;
    renderTranscript();
  }

  function renderSidebar() {
    const searching = state.sidebarSearchActive;
    $('sidebar-brand').hidden = searching;
    $('sidebar-search-btn').hidden = searching;
    $('sidebar-search-box').hidden = !searching;
    $('sidebar-query-clear').hidden = !state.sidebarQuery;
    const closeBtn = $('drawer-close');
    closeBtn.classList.toggle('search-closing', searching);
    if (wideMedia.matches) closeBtn.hidden = !searching;
    else closeBtn.hidden = false;

    const folder = currentFolderObj();
    $('sb-current-folder').textContent = folder ? folder.name : '';
    $('sb-new-chat').classList.toggle('active', isEmptyChat());

    const mode = selectedModeObj();
    $('sb-mode-btn').hidden = state.modes.length === 0;
    if (mode) {
      $('sb-mode-label').textContent = mode.name;
      const modeIcon = mode.id === 'turbo' ? 'bolt' : mode.id === 'plan' ? 'checklist' : mode.id === 'auto' ? 'sliders' : mode.id === 'accept-edits' ? 'pencil' : 'shield';
      $('sb-mode-ic').replaceChildren(svgIcon(modeIcon, 17));
      $('sb-mode-ic').style.color = mode.id === 'turbo' ? 'var(--amber)' : '';
    }

    const model = selectedModelObj();
    $('sb-model-btn').hidden = state.models.length === 0;
    if (model) {
      const eff = (model.efforts || []).find((e) => e.id === state.selectedEffort);
      $('sb-model-label').textContent = eff ? `${model.name} · ${effortDisplayName(eff.id, eff.name)}` : model.name;
    }

    const needle = state.sidebarQuery.trim().toLowerCase();
    $('sidebar-shortcuts').hidden = !!needle;
    $('sb-list-title').textContent = state.groupByFolder ? t('Projects') : t('All');
    $('sb-collapse-btn').hidden = !state.groupByFolder;
    const colIcon = $('sb-collapse-btn').querySelector('.chevron');
    if (colIcon) colIcon.classList.toggle('open', !state.projectsCollapsed);

    const listEl = $('sidebar-list');
    listEl.replaceChildren();

    const matches = (s) => !needle || (s || '').toLowerCase().includes(needle);
    const allFolders = [...state.folders];
    const knownPaths = new Set(allFolders.map((f) => f.path));
    for (const c of state.chats) {
      if (c.folder && !knownPaths.has(c.folder)) {
        knownPaths.add(c.folder);
        allFolders.push({ path: c.folder, name: baseName(c.folder), kind: null });
      }
    }

    const byFolder = new Map();
    const unfiled = [];
    for (const c of state.chats) {
      if (c.folder && knownPaths.has(c.folder)) {
        if (!byFolder.has(c.folder)) byFolder.set(c.folder, []);
        byFolder.get(c.folder).push(c);
      } else {
        unfiled.push(c);
      }
    }

    const renderChatRow = (c, indent, showFolder) => {
      const b = el('button', 'drawer-row' + (indent ? ' indent' : '') + (c.id === state.selectedChatId ? ' active' : ''));
      b.type = 'button';
      b.dataset.chatId = c.id;
      b.appendChild(el('span', 'row-label', c.title || t('Untitled chat')));
      if (isChatRunning(c.id)) {
        const st = el('span', 'row-status');
        if (!showFolder) st.appendChild(el('span', 'row-status-text', chatLiveStatus(c.id)));
        st.appendChild(el('span', 'running-spinner'));
        b.appendChild(st);
      } else if (showFolder && c.folder) {
        b.appendChild(el('span', 'row-meta', baseName(c.folder)));
      }
      b.addEventListener('click', () => { openChat(c.id); closeDrawer(); });
      return b;
    };

    if (!state.groupByFolder && !needle) {
      for (const c of state.chats) listEl.appendChild(renderChatRow(c, false, true));
    } else {
      const filteredFolders = allFolders.filter((f) => {
        if (!needle) return true;
        if (matches(f.name) || matches(f.path)) return true;
        return (byFolder.get(f.path) || []).some((c) => matches(c.title));
      });
      filteredFolders.sort((a, b) => {
        if (state.folderSort === 'name') return a.name.localeCompare(b.name);
        const ta = Date.parse(byFolder.get(a.path)?.[0]?.updated || '') || 0;
        const tb = Date.parse(byFolder.get(b.path)?.[0]?.updated || '') || 0;
        return ta === tb ? a.name.localeCompare(b.name) : tb - ta;
      });

      const loose = unfiled.filter((c) => matches(c.title));
      const modelHits = needle ? state.models.filter((m) => matches(m.name) || matches(m.id)) : [];

      if (needle && !filteredFolders.length && !loose.length && !modelHits.length) {
        listEl.appendChild(el('div', 'empty-search-note', t('No matches')));
      } else {
        const foldedAll = state.groupByFolder && state.projectsCollapsed && !needle;
        if (!foldedAll) {
          for (const f of filteredFolders) {
            const kids = (byFolder.get(f.path) || []).filter((c) => !needle || matches(f.name) || matches(f.path) || matches(c.title));
            const expanded = !!needle || state.openFolders.has(f.path);
            const grp = el('div', 'folder-group');
            const head = el('div', 'folder-header' + (isEmptyChat() && currentFolderObj()?.path === f.path ? ' current' : ''));
            const mainBtn = el('button', 'folder-main-btn');
            mainBtn.type = 'button';
            const fIc = el('span', 'folder-ic');
            fIc.appendChild(svgIcon(folderIconName(f.kind), 15));
            mainBtn.appendChild(fIc);
            mainBtn.appendChild(el('span', 'folder-name', f.name));
            if (f.kind) mainBtn.appendChild(el('span', 'stack-tag', f.kind));
            mainBtn.appendChild(el('span', 'header-spacer'));
            if (!expanded && kids.some((c) => isChatRunning(c.id))) mainBtn.appendChild(el('span', 'running-spinner'));
            if (kids.length) mainBtn.appendChild(svgIcon('chevronRight', 13, 'chevron' + (expanded ? ' open' : '')));
            mainBtn.addEventListener('click', () => {
              if (!kids.length) { startNewChat(f.path); closeDrawer(); return; }
              if (state.openFolders.has(f.path)) state.openFolders.delete(f.path);
              else state.openFolders.add(f.path);
              setStore(LS.openFolders, JSON.stringify([...state.openFolders]));
              renderSidebar();
            });
            const plus = el('button', 'folder-plus-btn');
            plus.type = 'button';
            plus.setAttribute('aria-label', `New chat in ${f.name}`);
            plus.appendChild(svgIcon('plus', 15));
            plus.addEventListener('click', () => { startNewChat(f.path); closeDrawer(); });
            head.append(mainBtn, plus);
            grp.appendChild(head);
            if (expanded) {
              for (const c of kids) grp.appendChild(renderChatRow(c, true, false));
            }
            listEl.appendChild(grp);
          }
        }
        if (loose.length) {
          listEl.appendChild(el('div', 'sidebar-subhead', t('Sessions without a project')));
          for (const c of loose) listEl.appendChild(renderChatRow(c, false, false));
        }
        if (modelHits.length) {
          listEl.appendChild(el('div', 'sidebar-subhead', t('Models')));
          for (const m of modelHits) {
            const r = el('button', 'drawer-row' + (selectedModelObj()?.id === m.id ? ' active' : ''));
            r.type = 'button';
            const ic = el('span', 'row-ic');
            ic.appendChild(svgIcon('sparkles', 17));
            r.append(ic, el('span', 'row-label', m.name));
            r.addEventListener('click', () => { selectModel(m.id); closeDrawer(); });
            listEl.appendChild(r);
          }
        }
      }
    }

    $('sb-host-name').textContent = state.computer.name || 'Computer';
    $('sb-host-sub').textContent = state.connected
      ? `${state.agy.version ? 'agy ' + state.agy.version : t('Online')} · ${state.latencyMs}ms`
      : (state.connecting ? t('Connecting…') : t('Offline'));
    const sbRing = $('sb-computer-ring');
    sbRing.classList.toggle('online', state.connected);
    sbRing.classList.toggle('standby', state.connecting && !state.connected);
  }

  function revealSelectedChat() {
    const id = state.selectedChatId;
    if (!id) return;
    const chat = selectedChatObj();
    if (chat?.folder && !state.openFolders.has(chat.folder)) {
      state.openFolders.add(chat.folder);
      setStore(LS.openFolders, JSON.stringify([...state.openFolders]));
      renderSidebar();
    }
    requestAnimationFrame(() => {
      const row = $('sidebar-list')?.querySelector(`[data-chat-id="${CSS.escape(id)}"]`);
      if (row) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }

  function renderComposerNotices() {
    const box = $('composer-notices');
    box.replaceChildren();

    const msgs = currentMessages();
    const lastAgent = [...msgs].reverse().find((m) => m.from === 'agent' && m.live);
    if (lastAgent && lastAgent.plan && lastAgent.plan.length) {
      const entries = lastAgent.plan;
      const done = entries.filter((p) => p.status === 'done').length;
      const cur = entries.find((p) => p.status === 'active') || entries.find((p) => p.status === 'pending') || entries[entries.length - 1];
      const dock = el('div', 'plan-dock');
      if (state.planDockOpen) {
        const head = el('div', 'plan-dock-row');
        head.append(el('span', 'plan-dock-text', 'Plan'), el('span', 'plan-count', `${done}/${entries.length}`), svgIcon('chevronDown', 14));
        dock.appendChild(head);
        const list = el('div', 'plan-entries');
        for (const p of entries) {
          const r = el('div', 'plan-entry' + (p.status === 'done' ? ' completed' : ''));
          r.append(renderPlanMark(p.status), el('span', '', p.text || ''));
          list.appendChild(r);
        }
        dock.appendChild(list);
      } else {
        const row = el('div', 'plan-dock-row');
        row.append(renderPlanMark(cur.status), el('span', 'plan-dock-text', cur.text || ''), el('span', 'plan-count', `${done}/${entries.length}`), svgIcon('chevronUp', 14));
        dock.appendChild(row);
      }
      dock.addEventListener('click', () => { state.planDockOpen = !state.planDockOpen; renderComposerNotices(); });
      box.appendChild(dock);
    }

    if (!state.connected && state.selectedChatId && msgs.length) {
      box.appendChild(el('div', 'notice-banner', t('Cached offline view')));
    }

    if (isCurrentOpenInCli()) {
      const host = state.computer.name ? ` on ${state.computer.name}` : '';
      const msg = isJa()
        ? `${state.computer.name ? `${state.computer.name} の ` : ''}Antigravity / agy CLI で開かれています（リアルタイム同期中）。ここから返信するには PC 側でチャットを閉じてください。`
        : `Open in Antigravity / agy CLI${host} · updating live. Close it there to reply here.`;
      const banner = el('div', 'notice-banner');
      banner.append(svgIcon('terminal', 15), el('span', '', msg));
      box.appendChild(banner);
    }

    const low = quotaNoticeLimit();
    if (low) {
      const b = el('div', 'notice-banner');
      const who = low.group || low.label;
      const resets = low.resets ? ` · resets ${formatResets(low.resets)}` : '';
      const txt = el('span', '', `${who}: ${Math.round(low.remaining)}% of ${low.window === 'five_hours' ? '5-hour' : low.window} limit left${resets}`);
      if (low.remaining <= 25) txt.style.color = limitTint(low.remaining);
      const x = el('button', 'dismiss-x', '×');
      x.type = 'button';
      x.setAttribute('aria-label', 'Dismiss');
      x.addEventListener('click', () => {
        const level = [50, 10, 5].filter((t) => low.remaining <= t).at(-1);
        if (level !== undefined) {
          state.quotaDismissals[low.id] = level;
          setStore(LS.quotaDismissals, JSON.stringify(state.quotaDismissals));
          renderComposerNotices();
        }
      });
      b.append(txt, x);
      box.appendChild(b);
    }
  }

  function quotaNoticeLimit() {
    const limits = state.quota?.limits || [];
    const hits = limits.filter((l) => {
      const levels = [50, 10, 5].filter((t) => l.remaining <= t);
      if (!levels.length) return false;
      const lvl = Math.min(...levels);
      const dismissed = state.quotaDismissals[l.id];
      return dismissed === undefined || lvl < dismissed;
    });
    if (!hits.length) return null;
    return hits.reduce((a, b) => (b.remaining < a.remaining ? b : a));
  }

  function renderComposer() {
    const running = isCurrentRunning();
    const openCli = isCurrentOpenInCli();
    const unreadable = state.selectedChatId && state.unreadableByChat.get(state.selectedChatId) && !currentMessages().length;
    const input = $('draft-input');
    input.disabled = openCli;

    const chat = selectedChatObj();
    const folderPath = chat?.folder || currentFolderObj()?.path;
    input.placeholder = folderPath
      ? (isJa() ? `${baseName(folderPath)} で質問` : `Ask in ${baseName(folderPath)}`)
      : t('Ask Agy');

    const canSubmit = !openCli && !unreadable && (state.draft.trim().length > 0 || state.draftAttachments.length > 0);
    const sendBtn = $('send-btn');
    sendBtn.disabled = !running && !canSubmit;
    sendBtn.classList.toggle('running', running);
    sendBtn.setAttribute('aria-label', running ? 'Stop' : 'Send');
    $('send-icon').hidden = running;
    $('stop-icon').hidden = !running;

    // Mode chips
    const slashMatches = matchingSlashCommands();
    const showSlash = slashMatches.length > 0;
    const slashBar = $('slash-bar');
    slashBar.hidden = !showSlash;
    if (showSlash) {
      slashBar.replaceChildren();
      for (const cmd of slashMatches) {
        const pill = el('button', 'slash-pill glass-pill');
        pill.type = 'button';
        pill.appendChild(el('span', 'cmd-name', '/' + cmd.name));
        if (cmd.description) pill.appendChild(el('span', 'cmd-desc', cmd.description));
        pill.addEventListener('click', () => insertSlashCommand(cmd));
        slashBar.appendChild(pill);
      }
    }

    const modeWrap = $('mode-chips-wrap');
    const showModes = state.modes.length > 0 && !running && !showSlash && (isEmptyChat() || document.activeElement === input);
    modeWrap.hidden = !showModes;
    if (showModes) {
      const chips = $('mode-chips');
      chips.replaceChildren();
      const curId = selectedModeObj()?.id;
      for (const m of state.modes) {
        const active = m.id === curId;
        const c = el('button', 'mode-chip' + (active ? ' active' : '') + (m.id === 'turbo' ? ' turbo' : ''), m.name);
        c.type = 'button';
        c.setAttribute('role', 'radio');
        c.setAttribute('aria-checked', String(active));
        c.addEventListener('click', () => selectMode(m.id));
        chips.appendChild(c);
      }
    }

    // Attachments
    const attBox = $('draft-attachments');
    attBox.hidden = state.draftAttachments.length === 0;
    attBox.replaceChildren();
    for (const a of state.draftAttachments) {
      if (a.kind === 'image') {
        const box = el('div', 'draft-att-img');
        const img = document.createElement('img');
        img.src = a.previewUrl;
        img.alt = a.name;
        const rm = el('button', 'att-remove-btn', '×');
        rm.type = 'button';
        rm.setAttribute('aria-label', 'Remove');
        rm.addEventListener('click', () => { state.draftAttachments = state.draftAttachments.filter((x) => x.id !== a.id); renderComposer(); });
        box.append(img, rm);
        attBox.appendChild(box);
      } else {
        const pill = el('div', 'draft-att-pill');
        pill.appendChild(el('span', '', a.workspacePath ? `@ ${a.workspacePath}` : a.name));
        const rm = el('button', 'att-remove-btn', '×');
        rm.type = 'button';
        rm.setAttribute('aria-label', 'Remove');
        rm.addEventListener('click', () => { state.draftAttachments = state.draftAttachments.filter((x) => x.id !== a.id); renderComposer(); });
        pill.appendChild(rm);
        attBox.appendChild(pill);
      }
    }
  }

  function matchingSlashCommands() {
    const t = state.draft.trim();
    if (!t.startsWith('/') || t.includes(' ')) return [];
    const q = t.slice(1).toLowerCase();
    if (!q) return state.commands.slice(0, 8);
    return state.commands.filter((c) => c.name.toLowerCase().includes(q) || (c.description || '').toLowerCase().includes(q));
  }

  function insertSlashCommand(cmd) {
    let rest = state.draft;
    if (rest.startsWith('/')) {
      rest = rest.replace(/^\/\S*\s*/, '');
    }
    state.draft = `/${cmd.name} ${rest}`;
    const inp = $('draft-input');
    inp.value = state.draft;
    autoResizeTextarea(inp);
    inp.focus();
    renderComposer();
  }

  function atQueryOf(draft) {
    const m = draft.match(/(?:^|\s)[@＠](\S*)$/);
    return m ? m[1] : null;
  }

  let fileSuggestTimer = null;
  function refreshFileSuggestions() {
    clearTimeout(fileSuggestTimer);
    const panel = $('file-suggestions');
    const q = atQueryOf(state.draft);
    if (q === null) { panel.hidden = true; panel.replaceChildren(); return; }
    fileSuggestTimer = setTimeout(async () => {
      const folder = selectedChatObj()?.folder || currentFolderObj()?.path;
      if (!folder) { panel.hidden = true; return; }
      try {
        const r = await rpc('files.search', { folder, query: q });
        if (atQueryOf(state.draft) !== q) return;
        const hits = (r.files || []).slice(0, 6);
        panel.replaceChildren();
        panel.hidden = hits.length === 0;
        for (const f of hits) {
          const item = el('button', 'suggestion-item');
          item.type = 'button';
          item.append(el('span', 'suggestion-name', baseName(f.path)), el('span', 'suggestion-path', f.path));
          item.addEventListener('click', () => {
            state.draft = state.draft.replace(/[@＠]\S*$/, `@${f.path} `);
            $('draft-input').value = state.draft;
            if (!state.draftAttachments.some((a) => a.workspacePath === f.path)) {
              state.draftAttachments.push({ id: crypto.randomUUID(), kind: 'file', name: baseName(f.path), workspacePath: f.path });
            }
            panel.hidden = true;
            renderComposer();
            $('draft-input').focus();
          });
          panel.appendChild(item);
        }
      } catch {
        panel.hidden = true;
      }
    }, 150);
  }

  function renderAll() {
    renderHeader();
    renderStage();
    renderSidebar();
    renderComposer();
  }

  // MARK: Sync & Chat Actions
  async function sync(full = false) {
    if (!state.authenticated) return;
    try {
      const needInfo = full || !state.connected || (Date.now() - state.lastInfoAt > 60_000);
      if (needInfo) {
        const info = await rpc('connector.info');
        state.lastInfoAt = Date.now();
        state.computer = info.computer || state.computer;
        state.agy = info.agy || state.agy;
        state.connector = info.connector || state.connector;
        state.folders = info.folders || [];
        state.models = info.models || [];
        state.modes = (info.modes || []).map((m) => ({
          id: m.id,
          name: MODE_META[m.id]?.name || m.name || m.id,
          description: MODE_META[m.id]?.desc || m.description || '',
        }));
        state.commands = info.commands || [];
        state.defaults = info.defaults || {};
        if (!state.selectedModelId || !state.models.some((m) => m.id === state.selectedModelId)) {
          state.selectedModelId = state.defaults.model || state.models[0]?.id || null;
        }
        validateEffort(state.defaults.effort);
        if (!state.modes.some((m) => m.id === state.selectedModeId)) {
          state.selectedModeId = state.defaults.mode || state.modes[0]?.id || 'default';
        }
      }
      const list = await rpc('chats.list');
      state.connected = true;
      state.connecting = false;
      const prevCli = state.lastOpenInCli;
      state.chats = list.chats || [];

      if (!state.autoExpandDone && state.folders.length) {
        state.autoExpandDone = true;
        for (const f of state.folders.slice(0, 3)) state.openFolders.add(f.path);
        setStore(LS.openFolders, JSON.stringify([...state.openFolders]));
      }

      const nowCli = new Set(state.chats.filter((c) => c.state === 'open_in_cli').map((c) => c.id));
      if (state.selectedChatId && prevCli.has(state.selectedChatId) && !nowCli.has(state.selectedChatId)) {
        const title = selectedChatObj()?.title || '';
        state.availableAgainTitle = title;
        renderTopNotices(null);
        clearTimeout(state.availableAgainTimer);
        state.availableAgainTimer = setTimeout(() => { state.availableAgainTitle = null; renderTopNotices(null); }, 4500);
        notifyEvent('cli_released', t('You can reply here now · ').replace(/ · $/, ''), title || t('The PC session was released.'));
        loadChat(state.selectedChatId, true);
      }
      state.lastOpenInCli = nowCli;

      cacheSet('workspace-meta', {
        chats: state.chats,
        folders: state.folders,
        models: state.models,
        modes: state.modes,
        computer: state.computer,
      });

      if (state.selectedChatId && !state.activeTurns.has(state.selectedChatId)) {
        const c = selectedChatObj();
        if (c) {
          const stamp = `${c.updated || ''}|${c.state}`;
          const cliDue = c.state === 'open_in_cli' && (Date.now() - (state.lastCliReload.get(c.id) || 0) > 4500);
          if (cliDue) state.lastCliReload.set(c.id, Date.now());
          if (c.state === 'running' || cliDue || state.loadedStamp.get(c.id) !== stamp) {
            loadChat(c.id, true);
          }
        }
      }

      if (Date.now() - state.lastQuotaAt > 60_000) refreshQuota(false);
      renderHeader();
      renderSidebar();
      if (isEmptyChat()) renderStage();
      renderComposer();
      renderComposerNotices();
      if ($('dlg-model').open) renderModelSheet();
    } catch (e) {
      if (e.code === 'unauthorized') return;
      state.connected = false;
      state.connecting = false;
      renderHeader();
      renderSidebar();
      if (isEmptyChat() || !currentMessages().length) renderStage();
    }
  }

  function startSyncLoop() {
    clearInterval(state.syncTimer);
    state.syncTimer = setInterval(() => {
      if (document.visibilityState === 'visible') sync(false);
    }, 2500);
  }

  async function refreshQuota(force) {
    if (!state.authenticated) return;
    if (!force && Date.now() - state.lastQuotaAt < 60_000) return;
    state.lastQuotaAt = Date.now();
    try {
      const r = await rpc('limits.get', { refresh: !!force });
      state.quota = { limits: r.limits || [], credits: r.credits, fetched: r.fetched || new Date().toISOString() };
      renderHeader();
      renderComposerNotices();
      if ($('dlg-usage').open) renderUsageSheet();
    } catch {}
  }

  async function openChat(id) {
    state.selectedChatId = id;
    state.viewingDraftKey = null;
    state.pinnedBottom = true;
    state.unseenOutput = false;
    state.visibleCountByChat.set(id, INITIAL_VISIBLE_MESSAGES);
    state.renderedViewKey = null;
    const c = selectedChatObj();
    if (c?.folder) { state.currentFolderPath = c.folder; setStore(LS.folder, c.folder); }
    if (!state.messagesByChat.get(id)?.length) {
      const cached = await cacheGet(`chat:${id}`);
      if (cached && Array.isArray(cached.messages) && cached.messages.length && !state.messagesByChat.get(id)?.length) {
        state.messagesByChat.set(id, cached.messages);
        if (cached.context) state.usageByChat.set(id, cached.context);
      }
    }
    state.isLoadingChat = !(state.messagesByChat.get(id)?.length);
    renderAll();
    revealSelectedChat();
    await loadChat(id, false);
  }

  async function loadChat(id, quiet) {
    if (quiet && state.lastOpenInFlight.has(id)) return;
    state.lastOpenInFlight.add(id);
    try {
      const r = await rpc('chat.open', { chatId: id });
      if (r.readable === false) state.unreadableByChat.set(id, r.unreadableReason || 'desktop_app');
      else state.unreadableByChat.delete(id);
      if (r.context) state.usageByChat.set(id, r.context);
      if (!state.activeTurns.has(id)) {
        const incoming = r.messages || [];
        const prev = state.messagesByChat.get(id) || [];
        const unchanged = prev.length === incoming.length && prev.every((m, idx) => messageSignature(m) === messageSignature(incoming[idx]));
        if (!unchanged || !prev.length) {
          state.messagesByChat.set(id, incoming);
          cacheSet(`chat:${id}`, { messages: incoming, context: r.context || null, updatedAt: Date.now() });
        }
      }
      const c = state.chats.find((x) => x.id === id);
      if (c) {
        c.state = r.state || c.state;
        state.loadedStamp.set(id, `${c.updated || ''}|${c.state}`);
      }
      if (id === state.selectedChatId) {
        state.isLoadingChat = false;
        if (r.options && !state.activeTurns.has(id)) adoptOptions(r.options);
        renderAll();
      }
    } catch (e) {
      if (id === state.selectedChatId) state.isLoadingChat = false;
      if (!quiet) showToast(e.message);
      renderStage();
    } finally {
      state.lastOpenInFlight.delete(id);
    }
  }

  function adoptOptions(o) {
    if (o.model && state.models.some((m) => m.id === o.model)) {
      state.selectedModelId = o.model; setStore(LS.model, o.model);
    }
    validateEffort(o.effort);
    if (o.mode && state.modes.some((m) => m.id === o.mode)) {
      state.selectedModeId = o.mode; setStore(LS.mode, o.mode);
    }
  }

  function validateEffort(preferred) {
    const model = selectedModelObj();
    const efforts = model?.efforts || [];
    if (!efforts.length) { state.selectedEffort = null; return; }
    if (efforts.some((e) => e.id === state.selectedEffort)) return;
    state.selectedEffort = efforts.find((e) => e.id === preferred)?.id
      || efforts.find((e) => e.id === 'medium')?.id
      || efforts[0].id;
    setStore(LS.effort, state.selectedEffort);
  }

  function startNewChat(folderPath = null) {
    if (folderPath) { state.currentFolderPath = folderPath; setStore(LS.folder, folderPath); }
    state.selectedChatId = null;
    state.viewingDraftKey = null;
    state.isLoadingChat = false;
    state.pinnedBottom = true;
    renderAll();
  }

  async function selectModel(modelId) {
    state.selectedModelId = modelId;
    setStore(LS.model, modelId);
    validateEffort();
    renderHeader(); renderSidebar();
    try {
      await rpc('chat.set_option', { chatId: state.selectedChatId || null, option: 'model', value: modelId });
      if (state.selectedEffort) {
        await rpc('chat.set_option', { chatId: state.selectedChatId || null, option: 'effort', value: state.selectedEffort });
      }
    } catch (e) { showToast(e.message); }
  }

  async function selectEffort(effortId) {
    state.selectedEffort = effortId;
    setStore(LS.effort, effortId);
    renderHeader(); renderSidebar();
    try {
      await rpc('chat.set_option', { chatId: state.selectedChatId || null, option: 'effort', value: effortId });
    } catch (e) { showToast(e.message); }
  }

  async function selectMode(modeId) {
    state.selectedModeId = modeId;
    setStore(LS.mode, modeId);
    renderComposer(); renderSidebar();
    try {
      await rpc('chat.set_option', { chatId: state.selectedChatId || null, option: 'mode', value: modeId });
    } catch (e) { showToast(e.message); }
  }

  async function stopTurn() {
    const cid = state.selectedChatId;
    if (!cid) return;
    try { await rpc('turn.stop', { chatId: cid }); } catch (e) { showToast(e.message); }
  }

  function scheduleLiveRender(targetKey, immediate = false) {
    if (state.liveRenderRaf) {
      cancelAnimationFrame(state.liveRenderRaf);
      state.liveRenderRaf = null;
    }
    if (state.liveRenderTimer) {
      clearTimeout(state.liveRenderTimer);
      state.liveRenderTimer = null;
    }
    const flush = () => {
      state.liveRenderRaf = null;
      state.liveRenderTimer = null;
      state.liveRenderLastAt = performance.now();
      state.liveRenderPendingKey = null;
      if (currentViewKey() === targetKey) {
        renderTranscript();
        renderComposer();
        $('working-glow').hidden = !(isCurrentRunning() && state.pinnedBottom && !isEmptyChat());
      }
    };
    if (immediate) {
      flush();
      return;
    }
    state.liveRenderPendingKey = targetKey;
    const elapsed = performance.now() - state.liveRenderLastAt;
    if (elapsed >= 64) {
      state.liveRenderRaf = requestAnimationFrame(flush);
    } else {
      state.liveRenderTimer = setTimeout(() => {
        state.liveRenderTimer = null;
        state.liveRenderRaf = requestAnimationFrame(flush);
      }, Math.max(0, 64 - elapsed));
    }
  }

  async function submitPrompt(rawText, attachments, fromComposer) {
    const text = (rawText || '').trim();
    if (!text && !attachments.length) return;
    if (isCurrentRunning()) return;
    if (isCurrentOpenInCli()) { showToast(t('Close this chat in Antigravity or the agy CLI to continue it here.')); return; }

    const chat = selectedChatObj();
    if (chat && !chat.folder) {
      state.pendingSendForFolder = { text, attachments, fromComposer };
      openFolderPicker();
      return;
    }

    let promptText = text;
    const wireAttachments = [];
    for (const a of attachments) {
      if (a.workspacePath) {
        wireAttachments.push({ kind: 'file', path: a.workspacePath });
      } else if (a.kind === 'image' && a.base64) {
        wireAttachments.push({ kind: 'image', name: a.name, mime: a.mime || 'image/jpeg', data: a.base64 });
      } else if (a.textContent !== undefined) {
        promptText += `\n\n\`${a.name}\`:\n\`\`\`\n${a.textContent}\n\`\`\``;
      }
    }

    if (fromComposer) {
      state.draft = '';
      state.draftAttachments = [];
      const inp = $('draft-input');
      inp.value = '';
      autoResizeTextarea(inp);
      $('file-suggestions').hidden = true;
    }

    const folder = chat?.folder || currentFolderObj()?.path || null;
    const draftKey = state.selectedChatId || `draft-${Date.now()}`;
    if (!state.selectedChatId) state.viewingDraftKey = draftKey;

    const list = [...(state.messagesByChat.get(draftKey) || [])];
    list.push({ id: `u-${Date.now()}`, from: 'user', text: promptText, attachments: attachments.map((a) => ({ ...a })) });
    const agentMsg = { id: `a-${Date.now()}`, from: 'agent', text: '', thinking: '', steps: [], plan: [], approvals: [], seconds: null, live: true };
    list.push(agentMsg);
    state.messagesByChat.set(draftKey, list);
    state.pinnedBottom = true;
    state.unseenOutput = false;

    const turnState = { key: draftKey, chatId: state.selectedChatId, ac: new AbortController() };
    state.activeTurns.set(draftKey, turnState);
    renderAll();

    const options = {};
    if (state.selectedModelId) options.model = state.selectedModelId;
    if (state.selectedEffort) options.effort = state.selectedEffort;
    if (state.selectedModeId) options.mode = state.selectedModeId;

    const payload = {
      chatId: state.selectedChatId || null,
      folder,
      text: promptText,
      attachments: wireAttachments,
      options,
    };

    try {
      await streamTurn(payload, (ev) => {
        if (ev.event === 'turn.chat' && ev.chatId) {
          const oldKey = turnState.key;
          turnState.chatId = ev.chatId;
          if (oldKey !== ev.chatId) {
            state.messagesByChat.set(ev.chatId, state.messagesByChat.get(oldKey) || list);
            state.messagesByChat.delete(oldKey);
            state.activeTurns.delete(oldKey);
            state.activeTurns.set(ev.chatId, turnState);
            if (state.visibleCountByChat.has(oldKey)) {
              state.visibleCountByChat.set(ev.chatId, state.visibleCountByChat.get(oldKey));
              state.visibleCountByChat.delete(oldKey);
            }
            if (state.renderedViewKey === oldKey) state.renderedViewKey = ev.chatId;
            if (state.viewingDraftKey === oldKey) {
              state.selectedChatId = ev.chatId;
              state.viewingDraftKey = null;
            }
          }
          if (!state.chats.some((c) => c.id === ev.chatId)) {
            state.chats.unshift({ id: ev.chatId, title: promptText.slice(0, 60), folder: ev.folder || folder, updated: new Date().toISOString(), state: 'running' });
          }
          renderHeader(); renderSidebar();
          return;
        }
        let liveMode = null;
        if (ev.event === 'turn.text') {
          agentMsg.text += ev.text || '';
          liveMode = 'throttle';
        } else if (ev.event === 'turn.thinking') {
          agentMsg.thinking += ev.text || '';
          liveMode = 'throttle';
        } else if (ev.event === 'turn.step' && ev.step) {
          const i = agentMsg.steps.findIndex((s) => s.id === ev.step.id);
          if (i >= 0) agentMsg.steps[i] = ev.step; else agentMsg.steps.push(ev.step);
          liveMode = 'throttle';
        } else if (ev.event === 'turn.plan' && Array.isArray(ev.plan)) {
          agentMsg.plan = ev.plan;
          liveMode = 'throttle';
        } else if (ev.event === 'turn.context') {
          if (turnState.chatId) state.usageByChat.set(turnState.chatId, { used: ev.used, size: ev.size });
          renderHeader();
        } else if (ev.event === 'turn.title' && ev.title && turnState.chatId) {
          const c = state.chats.find((x) => x.id === turnState.chatId);
          if (c) c.title = ev.title;
          renderSidebar();
        } else if (ev.event === 'turn.approval' && ev.approval) {
          agentMsg.approvals.push(ev.approval);
          const subj = ev.approval.command || ev.approval.path || ev.approval.title || t('Needs your approval');
          notifyEvent('approval', t('Needs your approval'), subj);
          liveMode = 'immediate';
        } else if (ev.event === 'turn.notice' && ev.code === 'cli_touched') {
          showToast(t('The agy CLI opened this chat during the turn.'));
        } else if (ev.event === 'turn.finished') {
          agentMsg.live = false;
          agentMsg.seconds = ev.seconds ?? null;
          const c = turnState.chatId ? state.chats.find((x) => x.id === turnState.chatId) : null;
          notifyEvent('finished', c?.title || 'AGY Remote', (agentMsg.text || t('Finished')).slice(0, 140));
          liveMode = 'immediate';
        } else if (ev.event === 'turn.stopped') {
          agentMsg.live = false;
          liveMode = 'immediate';
        } else if (ev.event === 'turn.failed') {
          agentMsg.live = false;
          const msg = ev.error?.message || ev.error?.code || 'Turn failed';
          showToast(msg);
          notifyEvent('failed', t('Failed'), msg);
          liveMode = 'immediate';
        }
        if (liveMode) {
          scheduleLiveRender(turnState.chatId || turnState.key, liveMode === 'immediate');
        }
      }, turnState.ac.signal);
    } catch (e) {
      agentMsg.live = false;
      if (e.name !== 'AbortError') showToast(e.message);
    } finally {
      if (state.liveRenderRaf) {
        cancelAnimationFrame(state.liveRenderRaf);
        state.liveRenderRaf = null;
      }
      if (state.liveRenderTimer) {
        clearTimeout(state.liveRenderTimer);
        state.liveRenderTimer = null;
      }
      agentMsg.live = false;
      state.activeTurns.delete(turnState.key);
      if (turnState.chatId) state.activeTurns.delete(turnState.chatId);
      renderAll();
      sync(false);
    }
  }

  // MARK: Attachments (Camera / Photos / Files / Clipboard)
  function resizeImageFile(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxEdge = 1920;
          const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          const dataUrl = c.toDataURL('image/jpeg', 0.84);
          const base64 = dataUrl.split(',')[1];
          const stem = (file.name || 'photo').replace(/\.[^.]+$/, '') || 'photo';
          resolve({ id: crypto.randomUUID(), kind: 'image', name: `${stem}.jpg`, mime: 'image/jpeg', base64, previewUrl: dataUrl });
        };
        img.onerror = () => resolve(null);
        img.src = reader.result;
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  }

  async function handlePickedFiles(files) {
    for (const file of files) {
      if (file.type.startsWith('image/')) {
        if (file.size > 40 * 1024 * 1024) { showToast(`${file.name} exceeds 40 MB limit`); continue; }
        const att = await resizeImageFile(file);
        if (att) state.draftAttachments.push(att);
      } else {
        if (file.size > 10 * 1024 * 1024) { showToast(`${file.name} exceeds 10 MB limit`); continue; }
        const buf = await file.arrayBuffer();
        try {
          const textContent = new TextDecoder('utf-8', { fatal: true }).decode(buf);
          state.draftAttachments.push({ id: crypto.randomUUID(), kind: 'file', name: file.name, textContent, byteCount: file.size });
        } catch {
          showToast(`${file.name} can't be sent: only images and UTF-8 text files are supported.`);
        }
      }
    }
    renderComposer();
  }

  async function pasteFromClipboard() {
    try {
      if (navigator.clipboard.read) {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith('image/'));
          if (imgType) {
            const blob = await item.getType(imgType);
            const att = await resizeImageFile(new File([blob], 'pasted.jpg', { type: imgType }));
            if (att) { state.draftAttachments.push(att); renderComposer(); showToast('Attached image from clipboard'); return; }
          }
        }
      }
      const txt = (await navigator.clipboard.readText()).trim();
      if (txt) {
        state.draft = state.draft ? `${state.draft}\n${txt}` : txt;
        $('draft-input').value = state.draft;
        autoResizeTextarea($('draft-input'));
        renderComposer();
        showToast('Pasted from clipboard');
      } else {
        showToast('Clipboard is empty');
      }
    } catch {
      showToast('Clipboard permission denied');
    }
  }

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return !!(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  function openModal(dlg) {
    if (!dlg) return;
    dlg.removeAttribute('data-closing');
    if (dlg.open) return;
    dlg.showModal();
  }

  async function closeDialog(dlg) {
    if (!dlg || !dlg.open) return;
    if (!supportsTopLayerExit()) {
      if (dlg.hasAttribute('data-closing')) return;
      dlg.setAttribute('data-closing', '');
      const anims = typeof dlg.getAnimations === 'function' ? dlg.getAnimations({ subtree: true }) : [];
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 400)),
        ]);
      }
      if (!dlg.hasAttribute('data-closing')) return;
      dlg.removeAttribute('data-closing');
    }
    if (dlg.open) dlg.close();
  }

  // MARK: Sheets & Popovers
  function openModelSheet() {
    state.modelSheetView = 'main';
    renderModelSheet();
    openModal($('dlg-model'));
    if (!state.models.length) sync(true);
  }

  function renderModelSheet() {
    const body = $('dlg-model-body');
    const title = $('dlg-model-title');
    body.replaceChildren();
    if (!state.models.length) {
      title.textContent = t('Select model');
      body.appendChild(el('div', 'empty-search-note', state.connected ? t('No models available') : t('Loading models…')));
      return;
    }
    const cur = selectedModelObj();

    if (state.modelSheetView === 'effort') {
      title.textContent = t('Effort');
      const sec = el('div', 'sheet-section');
      const grp = el('div', 'sheet-group');
      for (const e of cur?.efforts || []) {
        const r = el('button', 'sheet-row clickable');
        r.type = 'button';
        r.append(el('span', 'sheet-row-main', effortDisplayName(e.id, e.name)));
        if (e.id === state.selectedEffort) r.append(svgIcon('check', 16, 'sheet-row-check'));
        r.addEventListener('click', () => { selectEffort(e.id); renderModelSheet(); });
        grp.appendChild(r);
      }
      sec.append(grp, el('div', 'sheet-section-footer', t('Higher effort means more thorough responses, but takes longer and uses your limits faster.')));
      const back = el('button', 'btn-secondary', t('‹ Back to models'));
      back.type = 'button';
      back.addEventListener('click', () => { state.modelSheetView = 'main'; renderModelSheet(); });
      body.append(sec, back);
      return;
    }

    const featured = state.models.slice(0, 4);
    if (cur && !featured.some((m) => m.id === cur.id)) featured.push(cur);
    const featuredIds = new Set(featured.map((m) => m.id));
    const others = state.models.filter((m) => !featuredIds.has(m.id));

    if (state.modelSheetView === 'more') {
      title.textContent = t('More models');
      const grp = el('div', 'sheet-group');
      for (const m of others) {
        const r = el('button', 'sheet-row clickable');
        r.type = 'button';
        r.append(el('span', 'sheet-row-main', m.name));
        if (m.id === cur?.id) r.append(svgIcon('check', 16, 'sheet-row-check'));
        r.addEventListener('click', () => { selectModel(m.id); closeDialog($('dlg-model')); });
        grp.appendChild(r);
      }
      const back = el('button', 'btn-secondary', t('‹ Back'));
      back.type = 'button';
      back.addEventListener('click', () => { state.modelSheetView = 'main'; renderModelSheet(); });
      body.append(grp, back);
      return;
    }

    title.textContent = t('Select model');
    const grp = el('div', 'sheet-group');
    for (const m of featured) {
      const r = el('button', 'sheet-row clickable');
      r.type = 'button';
      r.append(el('span', 'sheet-row-main', m.name));
      if (m.id === cur?.id) r.append(svgIcon('check', 16, 'sheet-row-check'));
      r.addEventListener('click', () => { selectModel(m.id); closeDialog($('dlg-model')); });
      grp.appendChild(r);
    }
    body.appendChild(grp);

    if (cur?.efforts?.length) {
      const effGrp = el('div', 'sheet-group');
      const effBtn = el('button', 'sheet-row clickable');
      effBtn.type = 'button';
      const curEff = cur.efforts.find((e) => e.id === state.selectedEffort);
      effBtn.append(el('span', 'sheet-row-main', t('Effort')), el('span', 'sheet-row-val', curEff ? effortDisplayName(curEff.id, curEff.name) : ''), svgIcon('chevronRight', 15, 'sheet-row-val'));
      effBtn.addEventListener('click', () => { state.modelSheetView = 'effort'; renderModelSheet(); });
      effGrp.appendChild(effBtn);
      body.appendChild(effGrp);
    }

    if (others.length) {
      const moreGrp = el('div', 'sheet-group');
      const moreBtn = el('button', 'sheet-row clickable');
      moreBtn.type = 'button';
      moreBtn.append(el('span', 'sheet-row-main', t('More models')), svgIcon('chevronRight', 15, 'sheet-row-val'));
      moreBtn.addEventListener('click', () => { state.modelSheetView = 'more'; renderModelSheet(); });
      moreGrp.appendChild(moreBtn);
      body.appendChild(moreGrp);
    }
  }

  function openUsageSheet() {
    renderUsageSheet();
    openModal($('dlg-usage'));
    refreshQuota(true);
  }

  function renderUsageSheet() {
    const body = $('dlg-usage-body');
    body.replaceChildren();

    const ctxSec = el('div', 'sheet-section');
    ctxSec.appendChild(el('div', 'sheet-section-title', t('Context')));
    const ctxGrp = el('div', 'sheet-group');
    const usage = state.selectedChatId ? state.usageByChat.get(state.selectedChatId) : null;
    if (usage && usage.size > 0) {
      const frac = Math.min(1, Math.max(0, usage.used / usage.size));
      const tint = frac > 0.9 ? 'var(--red)' : frac > 0.75 ? 'var(--amber)' : 'var(--primary)';
      const row = el('div', 'usage-row');
      const top = el('div', 'usage-top');
      top.append(el('span', '', t('Used')), el('strong', '', `${Math.round(frac * 100)}%`));
      const track = el('div', 'usage-track');
      const fill = el('div', 'usage-fill');
      fill.style.width = `${Math.round(frac * 100)}%`;
      fill.style.background = tint;
      track.appendChild(fill);
      row.append(top, track, el('div', 'usage-caption', `${compactNum(usage.used)} / ${compactNum(usage.size)} tokens`));
      ctxGrp.appendChild(row);
    } else {
      ctxGrp.appendChild(el('div', 'sheet-row', t('Open a chat to see how much of the context window it uses.')));
    }
    ctxSec.appendChild(ctxGrp);
    body.appendChild(ctxSec);

    const limSec = el('div', 'sheet-section');
    limSec.appendChild(el('div', 'sheet-section-title', t('Plan limits remaining')));
    const limGrp = el('div', 'sheet-group');
    if (state.quota?.limits?.length) {
      for (const l of state.quota.limits) {
        const row = el('div', 'usage-row');
        const top = el('div', 'usage-top');
        const heading = l.group ? `${l.group} · ${l.label}` : l.label;
        top.append(el('span', '', heading), el('strong', '', `${Math.round(l.remaining)}%`));
        const track = el('div', 'usage-track');
        const fill = el('div', 'usage-fill');
        fill.style.width = `${Math.max(0, Math.min(100, l.remaining))}%`;
        fill.style.background = limitTint(l.remaining);
        track.appendChild(fill);
        row.append(top, track);
        if (l.resets) row.appendChild(el('div', 'usage-caption', `Resets ${formatResets(l.resets)}`));
        limGrp.appendChild(row);
      }
      if (state.quota.credits !== null && state.quota.credits !== undefined) {
        const r = el('div', 'sheet-row');
        r.append(el('span', 'sheet-row-main', t('AI credits')), el('span', 'sheet-row-val', String(state.quota.credits)));
        limGrp.appendChild(r);
      }
    } else {
      limGrp.appendChild(el('div', 'sheet-row', t('Checking your limits…')));
    }
    limSec.appendChild(limGrp);
    body.appendChild(limSec);
  }

  function openAddSheet() {
    const body = $('dlg-add-body');
    body.replaceChildren();

    const tiles = el('div', 'add-tiles');
    const mkTile = (iconName, label, color, onClick) => {
      const b = el('button', 'add-tile glass');
      b.type = 'button';
      const ic = svgIcon(iconName, 22);
      ic.style.color = color;
      b.append(ic, el('span', '', label));
      b.addEventListener('click', onClick);
      return b;
    };
    tiles.append(
      mkTile('camera', t('Camera'), 'var(--brand-sky)', () => { $('dlg-add').close(); $('input-camera').click(); }),
      mkTile('photo', t('Photos'), 'var(--brand-violet)', () => { $('dlg-add').close(); $('input-photos').click(); }),
      mkTile('folder', t('Files'), 'var(--green)', () => { $('dlg-add').close(); $('input-files').click(); }),
      mkTile('clipboard', t('Paste'), 'var(--amber)', () => { $('dlg-add').close(); pasteFromClipboard(); })
    );
    body.appendChild(tiles);

    const ctxSec = el('div', 'sheet-section');
    ctxSec.appendChild(el('div', 'sheet-section-title', t('Agy Context & Tools')));
    const grp = el('div', 'sheet-group');
    const wsBtn = el('button', 'sheet-row clickable');
    wsBtn.type = 'button';
    const wsIc = el('span', 'sheet-row-icon');
    wsIc.appendChild(svgIcon('at', 16));
    const wsMain = el('span', 'sheet-row-main');
    wsMain.append(el('span', '', t('Workspace File Context')), el('span', 'sheet-row-sub', currentFolderObj() ? (isJa() ? `${currentFolderObj().name} のファイルを添付` : `Attach files from ${currentFolderObj().name}`) : (isJa() ? 'PC のファイルを添付' : 'Attach files from your computer')));
    wsBtn.append(wsIc, wsMain, svgIcon('chevronRight', 15, 'sheet-row-val'));
    wsBtn.addEventListener('click', () => { $('dlg-add').close(); openWorkspaceFilePicker(); });
    grp.appendChild(wsBtn);

    if (state.commands.length) {
      const cmdBtn = el('button', 'sheet-row clickable');
      cmdBtn.type = 'button';
      const cmdIc = el('span', 'sheet-row-icon');
      cmdIc.appendChild(svgIcon('slash', 16));
      const cmdMain = el('span', 'sheet-row-main');
      cmdMain.append(el('span', '', t('Slash Commands & Skills')), el('span', 'sheet-row-sub', isJa() ? `${state.commands.length} 件のコマンド・スキル` : `${state.commands.length} commands & skills from connected agy`));
      cmdBtn.append(cmdIc, cmdMain, svgIcon('chevronRight', 15, 'sheet-row-val'));
      cmdBtn.addEventListener('click', () => { $('dlg-add').close(); openSlashCommandPicker(); });
      grp.appendChild(cmdBtn);
    }
    ctxSec.appendChild(grp);
    body.appendChild(ctxSec);

    if (state.commands.length) {
      const qSec = el('div', 'sheet-section');
      qSec.appendChild(el('div', 'sheet-section-title', t('Quick Commands')));
      const row = el('div', 'quick-cmd-row');
      for (const c of state.commands.slice(0, 9)) {
        const p = el('button', 'quick-cmd-pill', '/' + c.name);
        p.type = 'button';
        p.addEventListener('click', () => { insertSlashCommand(c); $('dlg-add').close(); });
        row.appendChild(p);
      }
      qSec.appendChild(row);
      body.appendChild(qSec);
    }

    openModal($('dlg-add'));
  }

  let wsFilesTimer = null;
  function openWorkspaceFilePicker() {
    const f = currentFolderObj();
    $('dlg-ws-files-title').textContent = f ? `@ ${f.name}` : 'Workspace Files';
    $('ws-files-query').value = '';
    openModal($('dlg-ws-files'));
    loadWorkspaceFiles('');
  }

  async function loadWorkspaceFiles(query) {
    const body = $('dlg-ws-files-body');
    const folder = selectedChatObj()?.folder || currentFolderObj()?.path;
    if (!folder) { body.replaceChildren(el('div', 'empty-search-note', 'No folder selected')); return; }
    body.replaceChildren(el('div', 'empty-search-note', 'Loading workspace files…'));
    try {
      const r = await rpc('files.search', { folder, query });
      const files = r.files || [];
      if (!files.length) { body.replaceChildren(el('div', 'empty-search-note', 'No matching files')); return; }
      const grp = el('div', 'sheet-group');
      for (const f of files) {
        const attached = state.draftAttachments.some((a) => a.workspacePath === f.path);
        const row = el('button', 'sheet-row clickable');
        row.type = 'button';
        const main = el('span', 'sheet-row-main');
        main.append(el('span', '', baseName(f.path)), el('span', 'sheet-row-sub mono', f.path));
        row.append(main);
        if (attached) row.append(svgIcon('check', 16, 'sheet-row-check'));
        row.addEventListener('click', () => {
          const ex = state.draftAttachments.find((a) => a.workspacePath === f.path);
          if (ex) state.draftAttachments = state.draftAttachments.filter((a) => a.id !== ex.id);
          else state.draftAttachments.push({ id: crypto.randomUUID(), kind: 'file', name: baseName(f.path), workspacePath: f.path });
          renderComposer();
          loadWorkspaceFiles($('ws-files-query').value);
        });
        grp.appendChild(row);
      }
      body.replaceChildren(grp);
    } catch (e) {
      body.replaceChildren(el('div', 'empty-search-note', e.message));
    }
  }

  function openSlashCommandPicker() {
    $('commands-query').value = '';
    renderSlashCommandList('');
    openModal($('dlg-commands'));
  }

  function renderSlashCommandList(q) {
    const needle = q.trim().toLowerCase();
    const hits = state.commands.filter((c) => !needle || c.name.toLowerCase().includes(needle) || (c.description || '').toLowerCase().includes(needle));
    const body = $('dlg-commands-body');
    if (!hits.length) { body.replaceChildren(el('div', 'empty-search-note', 'No matching commands')); return; }
    const grp = el('div', 'sheet-group');
    for (const c of hits) {
      const row = el('button', 'sheet-row clickable');
      row.type = 'button';
      const main = el('span', 'sheet-row-main');
      const title = el('span', '', '/' + c.name);
      title.style.fontFamily = 'var(--font-mono)';
      title.style.color = 'var(--primary)';
      title.style.fontWeight = '600';
      main.appendChild(title);
      if (c.description) main.appendChild(el('span', 'sheet-row-sub', c.description));
      row.appendChild(main);
      row.addEventListener('click', () => { insertSlashCommand(c); $('dlg-commands').close(); });
      grp.appendChild(row);
    }
    body.replaceChildren(grp);
  }

  function openGlobalSearch() {
    $('global-search-query').value = '';
    renderGlobalSearch('');
    openModal($('dlg-search'));
    $('global-search-query').focus();
  }

  function renderGlobalSearch(q) {
    const needle = q.trim().toLowerCase();
    const body = $('dlg-search-body');
    const grp = el('div', 'sheet-group');
    let count = 0;

    const mkRowIcon = (name) => {
      const s = el('span', 'sheet-row-icon');
      s.appendChild(svgIcon(name, 16));
      return s;
    };

    for (const c of state.chats) {
      if (!needle || (c.title || '').toLowerCase().includes(needle)) {
        const r = el('button', 'sheet-row clickable');
        r.type = 'button';
        const m = el('span', 'sheet-row-main');
        m.append(el('span', '', c.title || 'Untitled chat'));
        if (c.folder) m.appendChild(el('span', 'sheet-row-sub', baseName(c.folder)));
        r.append(mkRowIcon('chat'), m);
        r.addEventListener('click', () => { $('dlg-search').close(); openChat(c.id); });
        grp.appendChild(r);
        count++;
      }
    }
    for (const f of state.folders) {
      if (!needle || f.name.toLowerCase().includes(needle) || f.path.toLowerCase().includes(needle)) {
        const r = el('button', 'sheet-row clickable');
        r.type = 'button';
        const m = el('span', 'sheet-row-main');
        m.append(el('span', '', f.name), el('span', 'sheet-row-sub mono', f.path));
        r.append(mkRowIcon('folder'), m);
        r.addEventListener('click', () => { $('dlg-search').close(); startNewChat(f.path); });
        grp.appendChild(r);
        count++;
      }
    }
    if (needle) {
      for (const md of state.models) {
        if (md.name.toLowerCase().includes(needle) || md.id.toLowerCase().includes(needle)) {
          const r = el('button', 'sheet-row clickable');
          r.type = 'button';
          const m = el('span', 'sheet-row-main');
          m.append(el('span', '', md.name), el('span', 'sheet-row-sub mono', md.id));
          r.append(mkRowIcon('sparkles'), m);
          r.addEventListener('click', () => { $('dlg-search').close(); selectModel(md.id); });
          grp.appendChild(r);
          count++;
        }
      }
      for (const [cid, list] of state.messagesByChat.entries()) {
        if (cid.startsWith('draft-')) continue;
        for (const msg of list) {
          if ((msg.text || '').toLowerCase().includes(needle)) {
            const r = el('button', 'sheet-row clickable');
            r.type = 'button';
            r.appendChild(el('span', 'sheet-row-main', msg.text.slice(0, 120)));
            r.addEventListener('click', () => { $('dlg-search').close(); openChat(cid); });
            grp.appendChild(r);
            count++;
          }
        }
      }
    }
    body.replaceChildren(count ? grp : el('div', 'empty-search-note', 'No matches'));
  }

  function openFolderPicker() {
    const body = $('dlg-folder-body');
    const sec = el('div', 'sheet-section');
    const grp = el('div', 'sheet-group');
    for (const f of state.folders) {
      const r = el('button', 'sheet-row clickable');
      r.type = 'button';
      const m = el('span', 'sheet-row-main');
      m.append(el('span', '', f.name), el('span', 'sheet-row-sub mono', f.path));
      r.appendChild(m);
      r.addEventListener('click', async () => {
        const pending = state.pendingSendForFolder;
        state.pendingSendForFolder = null;
        $('dlg-folder').close();
        if (!state.selectedChatId) return;
        try {
          await rpc('chat.set_folder', { chatId: state.selectedChatId, folder: f.path });
          const c = selectedChatObj();
          if (c) c.folder = f.path;
          state.currentFolderPath = f.path;
          setStore(LS.folder, f.path);
          if (pending) submitPrompt(pending.text, pending.attachments, pending.fromComposer);
        } catch (e) { showToast(e.message); }
      });
      grp.appendChild(r);
    }
    sec.append(grp, el('div', 'sheet-section-footer', 'The agent will read and edit files in the folder you choose.'));
    body.replaceChildren(sec);
    openModal($('dlg-folder'));
  }

  function openSettingsSheet(page = 'root') {
    state.settingsPage = page;
    renderSettingsSheet();
    openModal($('dlg-settings'));
  }

  function renderSettingsSheet() {
    const body = $('dlg-settings-body');
    const title = $('dlg-settings-title');
    const back = $('settings-back-btn');
    body.replaceChildren();
    back.hidden = state.settingsPage === 'root';

    if (state.settingsPage === 'computer') {
      title.textContent = state.computer.name || 'Computer';
      const sec1 = el('div', 'sheet-section');
      const g1 = el('div', 'sheet-group');
      const fact = (k, v) => {
        if (!v) return;
        const r = el('div', 'sheet-row');
        r.append(el('span', 'sheet-row-main', k), el('span', 'sheet-row-val', v));
        g1.appendChild(r);
      };
      fact(t('Name'), state.computer.name);
      fact('Hardware', state.computer.model);
      fact('OS', state.computer.os);
      fact('agy', state.agy.version);
      fact('agy-connector', state.connector.version || 'Unknown');
      sec1.appendChild(g1);

      const sec2 = el('div', 'sheet-section');
      sec2.appendChild(el('div', 'sheet-section-title', t('Connection')));
      const g2 = el('div', 'sheet-group');
      const r1 = el('div', 'sheet-row'); r1.append(el('span', 'sheet-row-main', t('Status')), el('span', 'sheet-row-val', state.connected ? t('Online') : t('Offline')));
      const r2 = el('div', 'sheet-row'); r2.append(el('span', 'sheet-row-main', t('Transport')), el('span', 'sheet-row-val', location.protocol === 'https:' ? 'HTTPS (PWA)' : 'HTTP'));
      const r3 = el('div', 'sheet-row'); r3.append(el('span', 'sheet-row-main', t('Latency')), el('span', 'sheet-row-val', `${state.latencyMs} ms`));
      g2.append(r1, r2, r3);
      sec2.appendChild(g2);

      const refreshBtn = el('button', 'btn-secondary', t('Refresh Now'));
      refreshBtn.type = 'button';
      refreshBtn.addEventListener('click', async () => { await sync(true); renderSettingsSheet(); showToast(`${state.computer.name} · ${state.latencyMs}ms`); });
      body.append(sec1, sec2, refreshBtn);
      return;
    }

    if (state.settingsPage === 'notifications') {
      title.textContent = t('Notifications');
      const supported = 'Notification' in window;
      const mSec = el('div', 'sheet-section');
      const mGrp = el('div', 'sheet-group');
      const mRow = el('label', 'sheet-row');
      const mChk = el('input', 'toggle-switch');
      mChk.type = 'checkbox';
      mChk.checked = state.notifyEnabled && supported && Notification.permission === 'granted';
      mChk.disabled = !supported;
      mChk.addEventListener('change', async () => {
        if (!supported) return;
        if (mChk.checked) {
          const perm = await Notification.requestPermission().catch(() => 'denied');
          state.notifyEnabled = perm === 'granted';
          if (perm !== 'granted') showToast(t('Notifications are not supported in this browser.'));
        } else {
          state.notifyEnabled = false;
        }
        setStore(LS.notifyOn, String(state.notifyEnabled));
        renderSettingsSheet();
      });
      mRow.append(el('span', 'sheet-row-main', t('Allow Notifications')), mChk);
      mGrp.appendChild(mRow);
      mSec.append(mGrp, el('div', 'sheet-section-footer', supported ? t('Notifications are delivered via the browser while this PWA is open or in background.') : t('Notifications are not supported in this browser.')));
      body.appendChild(mSec);

      if (state.notifyEnabled && supported && Notification.permission === 'granted') {
        const kSec = el('div', 'sheet-section');
        kSec.appendChild(el('div', 'sheet-section-title', t('Notify Me When')));
        const kGrp = el('div', 'sheet-group');
        const kinds = [
          ['finished', t('Finished')],
          ['failed', t('Failed')],
          ['approval', t('Needs Approval')],
          ['cli_released', t('agy CLI session released')],
        ];
        for (const [id, lbl] of kinds) {
          const row = el('label', 'sheet-row');
          const chk = el('input', 'toggle-switch');
          chk.type = 'checkbox';
          chk.checked = state.notifyKinds.has(id);
          chk.addEventListener('change', () => {
            if (chk.checked) state.notifyKinds.add(id);
            else state.notifyKinds.delete(id);
            setStore(LS.notifyKinds, JSON.stringify([...state.notifyKinds]));
          });
          row.append(el('span', 'sheet-row-main', lbl), chk);
          kGrp.appendChild(row);
        }
        kSec.appendChild(kGrp);
        body.appendChild(kSec);
      }
      return;
    }

    if (state.settingsPage === 'licenses') {
      title.textContent = t('License');
      const appSec = el('div', 'sheet-section');
      const appGrp = el('div', 'sheet-group');
      const r0 = el('div', 'sheet-row');
      r0.append(el('span', 'sheet-row-main', 'AGY Remote'), el('span', 'sheet-row-val', 'AGPL-3.0-only'));
      appGrp.appendChild(r0);
      appGrp.appendChild(el('pre', 'license-pre',
        'AGY Remote is free software licensed under the GNU Affero General Public License v3.0 (AGPL-3.0-only).\n\n' +
        'Bundled server & runtime components:\n' +
        '• axum / tokio / tokio-stream — MIT\n' +
        '• iroh / n0-mainline — Apache-2.0 / MIT\n' +
        '• serde / serde_json / clap / reqwest — Apache-2.0 / MIT\n' +
        '• chacha20poly1305 / sha2 / rand — Apache-2.0 / MIT\n' +
        '• qrcode — Apache-2.0 / MIT'));
      appSec.appendChild(appGrp);
      body.appendChild(appSec);
      return;
    }

    if (state.settingsPage === 'appearance') {
      title.textContent = t('Appearance');
      const tSec = el('div', 'sheet-section');
      tSec.appendChild(el('div', 'sheet-section-title', t('Theme')));
      const tGrp = el('div', 'sheet-group');
      const sysLabel = `${t('System')} (${darkMedia.matches ? t('Dark') : t('Light')})`;
      for (const [val, lbl] of [['system', sysLabel], ['dark', t('Dark')], ['light', t('Light')]]) {
        const r = el('button', 'sheet-row clickable');
        r.type = 'button';
        r.append(el('span', 'sheet-row-main', lbl));
        if (state.theme === val) r.append(svgIcon('check', 16, 'sheet-row-check'));
        r.addEventListener('click', () => { applyTheme(val); renderSettingsSheet(); });
        tGrp.appendChild(r);
      }
      tSec.appendChild(tGrp);

      const lSec = el('div', 'sheet-section');
      lSec.appendChild(el('div', 'sheet-section-title', t('Language')));
      const lGrp = el('div', 'sheet-group');
      for (const [val, lbl] of [['system', t('System')], ['ja', '日本語'], ['en', 'English']]) {
        const r = el('button', 'sheet-row clickable');
        r.type = 'button';
        r.append(el('span', 'sheet-row-main', lbl));
        if (state.lang === val) r.append(svgIcon('check', 16, 'sheet-row-check'));
        r.addEventListener('click', () => {
          state.lang = val;
          setStore(LS.lang, val);
          applyStaticLocale();
          renderAll();
          renderSettingsSheet();
        });
        lGrp.appendChild(r);
      }
      lSec.appendChild(lGrp);

      const iSec = el('div', 'sheet-section');
      iSec.appendChild(el('div', 'sheet-section-title', t('Thinking Indicator')));
      const iGrp = el('div', 'sheet-group');
      for (const s of THINKING_STYLES) {
        const r = el('button', 'sheet-row clickable');
        r.type = 'button';
        r.append(createThinkingIndicator(20, s.id, `preview:${s.id}`), el('span', 'sheet-row-main', s.id === 'random' ? t('Random') : s.title));
        if (state.thinkingStyle === s.id) r.append(svgIcon('check', 16, 'sheet-row-check'));
        r.addEventListener('click', () => {
          state.thinkingStyle = s.id;
          state.rolledThinkingByKey.clear();
          setStore(LS.thinking, s.id);
          renderSettingsSheet();
        });
        iGrp.appendChild(r);
      }
      iSec.append(iGrp, el('div', 'sheet-section-footer', t('Random picks a different shape each time the agent starts thinking.')));
      body.append(tSec, lSec, iSec);
      return;
    }

    const mkSettingIcon = (name) => {
      const s = el('span', 'sheet-row-icon');
      s.appendChild(svgIcon(name, 16));
      return s;
    };

    title.textContent = t('Settings');
    const hostGrp = el('div', 'sheet-group');
    const hostRow = el('button', 'sheet-row clickable');
    hostRow.type = 'button';
    const hm = el('span', 'sheet-row-main');
    hm.append(el('span', '', state.computer.name || 'Computer'), el('span', 'sheet-row-sub', state.connected ? `${t('Online')} · ${state.latencyMs} ms` : t('Offline')));
    hostRow.append(mkSettingIcon('computer'), hm, svgIcon('chevronRight', 15, 'sheet-row-val'));
    hostRow.addEventListener('click', () => { state.settingsPage = 'computer'; renderSettingsSheet(); });
    hostGrp.appendChild(hostRow);

    const prefGrp = el('div', 'sheet-group');
    const notifRow = el('button', 'sheet-row clickable');
    notifRow.type = 'button';
    const notifOn = state.notifyEnabled && 'Notification' in window && Notification.permission === 'granted';
    notifRow.append(mkSettingIcon('bell'), el('span', 'sheet-row-main', t('Notifications')), el('span', 'sheet-row-val', notifOn ? t('On') : t('Off')), svgIcon('chevronRight', 15, 'sheet-row-val'));
    notifRow.addEventListener('click', () => { state.settingsPage = 'notifications'; renderSettingsSheet(); });
    prefGrp.appendChild(notifRow);

    const appRow = el('button', 'sheet-row clickable');
    appRow.type = 'button';
    const themeLabel = state.theme === 'dark' ? t('Dark') : state.theme === 'light' ? t('Light') : t('System');
    appRow.append(mkSettingIcon('contrast'), el('span', 'sheet-row-main', t('Appearance')), el('span', 'sheet-row-val', themeLabel), svgIcon('chevronRight', 15, 'sheet-row-val'));
    appRow.addEventListener('click', () => { state.settingsPage = 'appearance'; renderSettingsSheet(); });
    prefGrp.appendChild(appRow);

    const chatSec = el('div', 'sheet-section');
    chatSec.appendChild(el('div', 'sheet-section-title', t('Chat')));
    const chatGrp = el('div', 'sheet-group');
    if (state.models.length) {
      const mRow = el('button', 'sheet-row clickable');
      mRow.type = 'button';
      mRow.append(mkSettingIcon('sparkles'), el('span', 'sheet-row-main', t('Model')), el('span', 'sheet-row-val', selectedModelObj()?.name || ''), svgIcon('chevronRight', 15, 'sheet-row-val'));
      mRow.addEventListener('click', () => { $('dlg-settings').close(); openModelSheet(); });
      chatGrp.appendChild(mRow);
    }
    if (state.modes.length) {
      const modeRow = el('div', 'sheet-row');
      const sel = document.createElement('select');
      sel.style.background = 'transparent';
      sel.style.border = 'none';
      sel.style.color = 'var(--on-surface-variant)';
      for (const m of state.modes) {
        const o = document.createElement('option');
        o.value = m.id; o.textContent = m.name; o.selected = m.id === state.selectedModeId;
        sel.appendChild(o);
      }
      sel.addEventListener('change', () => { selectMode(sel.value); renderSettingsSheet(); });
      modeRow.append(mkSettingIcon('sliders'), el('span', 'sheet-row-main', t('Mode')), sel);
      chatGrp.appendChild(modeRow);
    }
    chatSec.appendChild(chatGrp);
    if (selectedModeObj()?.description) chatSec.appendChild(el('div', 'sheet-section-footer', selectedModeObj().description));

    const aboutSec = el('div', 'sheet-section');
    aboutSec.appendChild(el('div', 'sheet-section-title', t('About')));
    const aboutGrp = el('div', 'sheet-group');
    const vRow = el('div', 'sheet-row');
    vRow.append(mkSettingIcon('info'), el('span', 'sheet-row-main', t('Version')), el('span', 'sheet-row-val', `PWA · ${state.connector.version || 'dev'}`));
    aboutGrp.appendChild(vRow);

    const licRow = el('button', 'sheet-row clickable');
    licRow.type = 'button';
    licRow.append(mkSettingIcon('doc'), el('span', 'sheet-row-main', t('License')), el('span', 'sheet-row-val', 'AGPL-3.0'), svgIcon('chevronRight', 15, 'sheet-row-val'));
    licRow.addEventListener('click', () => { state.settingsPage = 'licenses'; renderSettingsSheet(); });
    aboutGrp.appendChild(licRow);

    const srcRow = el('button', 'sheet-row clickable');
    srcRow.type = 'button';
    srcRow.append(mkSettingIcon('code'), el('span', 'sheet-row-main', t('Source Code')), el('span', 'sheet-row-val', 'GitHub'), svgIcon('externalLink', 14, 'sheet-row-val'));
    srcRow.addEventListener('click', () => window.open('https://github.com/NarYuki/agy-remote', '_blank', 'noopener,noreferrer'));
    aboutGrp.appendChild(srcRow);

    const privRow = el('button', 'sheet-row clickable');
    privRow.type = 'button';
    privRow.append(mkSettingIcon('shieldCheck'), el('span', 'sheet-row-main', t('Privacy Policy')), svgIcon('externalLink', 14, 'sheet-row-val'));
    privRow.addEventListener('click', () => window.open('https://n4t.su/agy/privacy', '_blank', 'noopener,noreferrer'));
    aboutGrp.appendChild(privRow);
    aboutSec.appendChild(aboutGrp);

    const resetGrp = el('div', 'sheet-group');
    const logoutBtn = el('button', 'sheet-row clickable destructive');
    logoutBtn.type = 'button';
    logoutBtn.append(mkSettingIcon('logout'), el('span', 'sheet-row-main', t('Sign Out & Clear Local Preferences')));
    logoutBtn.addEventListener('click', async () => {
      await fetch('/api/logout', { method: 'POST' }).catch(() => {});
      await cacheClearAll();
      try { localStorage.clear(); } catch {}
      $('dlg-settings').close();
      location.reload();
    });
    resetGrp.appendChild(logoutBtn);

    body.append(hostGrp, prefGrp, chatSec, aboutSec, resetGrp);
  }

  const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover') && typeof HTMLElement.prototype.showPopover === 'function';
  let openFallbackPopover = null;

  function hidePopoverEl(pop) {
    if (!pop) return;
    if (supportsPopover) {
      try { if (pop.matches(':popover-open')) pop.hidePopover(); } catch {}
    } else {
      pop.classList.remove('fallback-open');
      if (openFallbackPopover === pop) openFallbackPopover = null;
    }
  }

  if (!supportsPopover) {
    document.addEventListener('pointerdown', (e) => {
      if (openFallbackPopover && !openFallbackPopover.contains(e.target)) {
        hidePopoverEl(openFallbackPopover);
      }
    });
  }

  function showMenuPopover(pop, anchor, items) {
    pop.replaceChildren();
    for (const it of items) {
      if (it.sep) { pop.appendChild(el('div', 'menu-sep')); continue; }
      const b = el('button', 'menu-item');
      b.type = 'button';
      b.appendChild(el('span', '', it.label));
      if (it.checked) b.appendChild(svgIcon('check', 15, 'check'));
      b.addEventListener('click', () => { hidePopoverEl(pop); it.onClick(); });
      pop.appendChild(b);
    }
    if (supportsPopover) {
      if (!pop.matches(':popover-open')) pop.showPopover();
    } else {
      if (openFallbackPopover && openFallbackPopover !== pop) hidePopoverEl(openFallbackPopover);
      pop.classList.add('fallback-open');
      openFallbackPopover = pop;
    }
    const r = anchor.getBoundingClientRect();
    const pw = pop.offsetWidth || 220;
    const ph = pop.offsetHeight || 160;
    const left = Math.max(12, Math.min(window.innerWidth - pw - 12, r.right - pw));
    const top = Math.min(window.innerHeight - ph - 12, r.bottom + 8);
    pop.style.position = 'fixed';
    pop.style.left = `${left}px`;
    pop.style.top = `${Math.max(12, top)}px`;
  }

  // MARK: Navigation Drawer (scroll-snap + IntersectionObserver + fallbacks)
  const drawer = $('drawer');
  const drawerScroller = drawer.querySelector('.Drawer-scroller');
  const drawerSheet = $('sidebar-sheet');
  const openBtn = $('drawer-open');
  const mainEl = $('workspace-main');
  let drawerOpening = false;

  function syncDrawerRole() {
    if (wideMedia.matches) {
      drawer.removeAttribute('role');
      drawer.removeAttribute('aria-modal');
      drawer.classList.remove('fallback-open', 'fallback-closed');
      mainEl.inert = false;
      if (supportsPopover && drawer.matches(':popover-open')) { try { drawer.hidePopover(); } catch {} }
    } else {
      drawer.setAttribute('role', 'dialog');
      if (!supportsPopover && !drawer.hasAttribute('aria-modal')) {
        drawer.classList.add('fallback-closed');
      }
    }
    renderSidebar();
  }
  wideMedia.addEventListener('change', syncDrawerRole);

  async function openDrawer() {
    if (wideMedia.matches) return;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    drawerOpening = true;
    if (supportsPopover) {
      if (!drawer.matches(':popover-open')) drawer.showPopover();
    } else {
      drawer.classList.remove('fallback-closed');
      drawer.classList.add('fallback-open');
    }
    mainEl.inert = true;
    drawer.setAttribute('aria-modal', 'true');
    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      drawerScroller.scrollTo({ left: drawerScroller.offsetWidth, behavior: 'instant' });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    drawerScroller.scrollTo({ left: 0, behavior: 'auto' });
    setTimeout(() => { drawerOpening = false; }, 180);
    revealSelectedChat();
    sync(false);
  }

  function closeDrawer() {
    if (wideMedia.matches || !drawer.hasAttribute('aria-modal')) return;
    drawerOpening = false;
    drawerScroller.scrollTo({ left: drawerScroller.offsetWidth, behavior: 'auto' });
  }

  function finishDrawerClose(restoreFocus = true) {
    if (!drawer.hasAttribute('aria-modal')) return;
    drawerOpening = false;
    if (supportsPopover) {
      try { if (drawer.matches(':popover-open')) drawer.hidePopover(); } catch {}
    } else {
      drawer.classList.remove('fallback-open');
      drawer.classList.add('fallback-closed');
    }
    mainEl.inert = false;
    drawer.removeAttribute('aria-modal');
    openBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) openBtn.focus();
  }

  function closeDrawerImmediate() {
    if (wideMedia.matches || !drawer.hasAttribute('aria-modal')) return;
    drawerScroller.scrollTo({ left: drawerScroller.offsetWidth, behavior: 'instant' });
    finishDrawerClose(false);
  }

  const drawerVisThreshold = Math.max(0.002, 1 / Math.max(320, window.innerWidth));
  const drawerObserver = new IntersectionObserver((entries) => {
    if (wideMedia.matches || drawerOpening) return;
    const entry = entries[entries.length - 1];
    if (!entry) return;
    if (entry.intersectionRatio < drawerVisThreshold) finishDrawerClose(true);
    if (entry.intersectionRatio >= 0.99) openBtn.setAttribute('aria-expanded', 'true');
  }, { root: drawer, threshold: [drawerVisThreshold, 0.99] });
  drawerObserver.observe(drawerSheet);

  if (!CSS.supports('animation-timeline: scroll()')) {
    drawerScroller.addEventListener('scroll', () => {
      if (wideMedia.matches) return;
      const w = drawerSheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - drawerScroller.scrollLeft / w));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    }, { passive: true });
  }

  drawer.addEventListener('click', (e) => {
    if (!wideMedia.matches && !drawerSheet.contains(e.target)) closeDrawer();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !wideMedia.matches && drawer.hasAttribute('aria-modal')) {
      closeDrawer();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey) {
      const k = e.key.toLowerCase();
      if (k === 'k') {
        e.preventDefault();
        openGlobalSearch();
      } else if (k === 'n') {
        e.preventDefault();
        startNewChat(currentFolderObj()?.path || null);
      }
    }
  });

  // Left-edge swipe to open drawer on mobile
  let edgeTouch = null;
  mainEl.addEventListener('touchstart', (e) => {
    if (wideMedia.matches || drawer.hasAttribute('aria-modal') || e.touches.length !== 1) return;
    const t0 = e.touches[0];
    if (t0.clientX <= 26) edgeTouch = { x: t0.clientX, y: t0.clientY, triggered: false };
    else edgeTouch = null;
  }, { passive: true });
  mainEl.addEventListener('touchmove', (e) => {
    if (!edgeTouch || edgeTouch.triggered || e.touches.length !== 1) return;
    const t1 = e.touches[0];
    const dx = t1.clientX - edgeTouch.x;
    const dy = t1.clientY - edgeTouch.y;
    if (dx > 42 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      edgeTouch.triggered = true;
      openDrawer();
    } else if (Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(dx)) {
      edgeTouch = null;
    }
  }, { passive: true });
  mainEl.addEventListener('touchend', () => { edgeTouch = null; }, { passive: true });
  mainEl.addEventListener('touchcancel', () => { edgeTouch = null; }, { passive: true });

  // MARK: Dialog closedby fallback & returnValue reset
  function initDialogs() {
    const dialogs = document.querySelectorAll('dialog');
    for (const d of dialogs) {
      d.addEventListener('close', () => { d.removeAttribute('data-closing'); d.returnValue = ''; });
      d.addEventListener('cancel', (e) => {
        if (!supportsTopLayerExit()) {
          e.preventDefault();
          closeDialog(d);
        }
      });
      for (const btn of d.querySelectorAll('[data-close-dialog]')) {
        btn.addEventListener('click', () => closeDialog(d));
      }
    }
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, d) => {
        const r = d.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const d of document.querySelectorAll('dialog[closedby="any"]')) {
        let downOut = false;
        d.addEventListener('pointerdown', (e) => { downOut = d.open && e.target === d && outside(e, d); });
        d.addEventListener('pointerup', (e) => { if (downOut && d.open && e.target === d && outside(e, d)) closeDialog(d); downOut = false; });
      }
    }
  }

  // MARK: Transcript scroll & Jump button
  function updateJumpButton() {
    const sc = $('transcript-scroll');
    const fromBottom = sc.scrollHeight - sc.scrollTop - sc.clientHeight;
    const shown = !state.pinnedBottom && fromBottom > Math.max(160, sc.clientHeight * 0.4) && !isEmptyChat();
    $('jump-latest-btn').hidden = !shown;
    $('jump-unseen-dot').hidden = !state.unseenOutput;
    $('working-glow').hidden = !(isCurrentRunning() && state.pinnedBottom && !isEmptyChat());
  }

  function autoResizeTextarea(ta) {
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(130, ta.scrollHeight)}px`;
  }

  // MARK: Speech dictation (Web Speech API)
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognizer = null;
  let listening = false;
  if (SpeechRec) {
    const micBtn = $('mic-btn');
    micBtn.hidden = false;
    micBtn.addEventListener('click', () => {
      if (listening && recognizer) { recognizer.stop(); return; }
      const rec = new SpeechRec();
      recognizer = rec;
      rec.continuous = true;
      rec.interimResults = true;
      const prefix = state.draft ? state.draft + ' ' : '';
      rec.onstart = () => { listening = true; micBtn.classList.add('listening'); };
      rec.onend = () => { listening = false; micBtn.classList.remove('listening'); recognizer = null; };
      rec.onerror = () => { listening = false; micBtn.classList.remove('listening'); };
      rec.onresult = (ev) => {
        let transcript = '';
        for (let i = 0; i < ev.results.length; i++) transcript += ev.results[i][0].transcript;
        state.draft = prefix + transcript;
        $('draft-input').value = state.draft;
        autoResizeTextarea($('draft-input'));
        renderComposer();
      };
      rec.start();
    });
  }

  // MARK: Auth
  function showAuthGate(errMsg = '') {
    state.authenticated = false;
    clearInterval(state.syncTimer);
    $('auth-gate').hidden = false;
    const err = $('auth-error');
    err.hidden = !errMsg;
    err.textContent = errMsg;
  }

  async function checkSession() {
    try {
      const res = await fetch('/api/session');
      if (res.ok) {
        state.authenticated = true;
        $('auth-gate').hidden = true;
        await sync(true);
        startSyncLoop();
        return;
      }
    } catch {}
    showAuthGate();
  }

  $('auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    let val = $('auth-token-input').value.trim();
    try {
      const u = new URL(val);
      const t = u.searchParams.get('token');
      if (t) val = t;
    } catch {}
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: val }),
      });
      if (!res.ok) { showAuthGate('Invalid token. Run `agy-connector web-url` on your PC.'); return; }
      $('auth-token-input').value = '';
      state.authenticated = true;
      $('auth-gate').hidden = true;
      await sync(true);
      startSyncLoop();
    } catch {
      showAuthGate('Could not reach agy-connector.');
    }
  });

  // MARK: Wire UI events
  applyStaticLocale();
  initDialogs();
  syncDrawerRole();
  hydrateFromCache();

  openBtn.addEventListener('click', openDrawer);
  $('drawer-close').addEventListener('click', () => {
    if (state.sidebarSearchActive) {
      state.sidebarSearchActive = false;
      state.sidebarQuery = '';
      $('sidebar-query').value = '';
      renderSidebar();
    } else {
      closeDrawer();
    }
  });
  $('sidebar-search-btn').addEventListener('click', () => {
    state.sidebarSearchActive = true;
    renderSidebar();
    $('sidebar-query').focus();
  });
  $('sidebar-query').addEventListener('input', (e) => {
    state.sidebarQuery = e.target.value;
    renderSidebar();
  });
  $('sidebar-query-clear').addEventListener('click', () => {
    state.sidebarQuery = '';
    $('sidebar-query').value = '';
    renderSidebar();
    $('sidebar-query').focus();
  });
  $('sb-new-chat').addEventListener('click', () => { startNewChat(currentFolderObj()?.path || null); closeDrawer(); });
  $('sb-mode-btn').addEventListener('click', (e) => {
    showMenuPopover($('mode-popover'), e.currentTarget, state.modes.map((m) => ({
      label: m.name,
      checked: m.id === state.selectedModeId,
      onClick: () => selectMode(m.id),
    })));
  });
  $('sb-model-btn').addEventListener('click', () => { closeDrawerImmediate(); openModelSheet(); });
  $('sb-sort-btn').addEventListener('click', (e) => {
    showMenuPopover($('sort-popover'), e.currentTarget, [
      { label: t('Recently used'), checked: state.folderSort === 'recent', onClick: () => { state.folderSort = 'recent'; setStore(LS.sort, 'recent'); renderSidebar(); } },
      { label: t('Name'), checked: state.folderSort === 'name', onClick: () => { state.folderSort = 'name'; setStore(LS.sort, 'name'); renderSidebar(); } },
      { sep: true },
      { label: t('Show all chats'), checked: !state.groupByFolder, onClick: () => { state.groupByFolder = !state.groupByFolder; setStore(LS.flat, String(!state.groupByFolder)); renderSidebar(); } },
    ]);
  });
  $('sb-collapse-btn').addEventListener('click', () => {
    state.projectsCollapsed = !state.projectsCollapsed;
    setStore(LS.collapsed, String(state.projectsCollapsed));
    renderSidebar();
  });
  $('sb-host-btn').addEventListener('click', () => { closeDrawerImmediate(); openSettingsSheet('computer'); });
  $('sb-settings-btn').addEventListener('click', () => { closeDrawerImmediate(); openSettingsSheet('root'); });

  $('header-model-btn').addEventListener('click', openModelSheet);
  $('hdr-search-btn').addEventListener('click', openGlobalSearch);
  $('hdr-computer-btn').addEventListener('click', () => openSettingsSheet('computer'));
  $('hdr-usage-btn').addEventListener('click', openUsageSheet);
  $('hdr-new-chat-btn').addEventListener('click', () => startNewChat(currentFolderObj()?.path || null));
  $('hdr-more-btn').addEventListener('click', (e) => {
    const items = state.modes.map((m) => ({
      label: m.name,
      checked: m.id === state.selectedModeId,
      onClick: () => selectMode(m.id),
    }));
    items.push(
      { sep: true },
      { label: t('New chat'), onClick: () => startNewChat(currentFolderObj()?.path || null) },
      { label: t('Search'), onClick: openGlobalSearch },
      { label: t('Usage'), onClick: openUsageSheet },
      { label: t('Settings'), onClick: () => openSettingsSheet('root') }
    );
    showMenuPopover($('more-popover'), e.currentTarget, items);
  });

  $('usage-refresh-btn').addEventListener('click', () => refreshQuota(true));
  $('settings-back-btn').addEventListener('click', () => { state.settingsPage = 'root'; renderSettingsSheet(); });
  $('ws-files-query').addEventListener('input', (e) => {
    clearTimeout(wsFilesTimer);
    wsFilesTimer = setTimeout(() => loadWorkspaceFiles(e.target.value), 160);
  });
  $('commands-query').addEventListener('input', (e) => renderSlashCommandList(e.target.value));
  $('global-search-query').addEventListener('input', (e) => renderGlobalSearch(e.target.value));

  $('dlg-link-open').addEventListener('click', () => {
    const url = state.pendingWebLink;
    $('dlg-link').close();
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  });
  $('dlg-link-copy').addEventListener('click', async () => {
    const url = state.pendingWebLink;
    $('dlg-link').close();
    if (url) { await copyText(url); showToast('Link copied'); }
  });

  $('add-btn').addEventListener('click', openAddSheet);
  $('input-camera').addEventListener('change', (e) => { handlePickedFiles([...e.target.files]); e.target.value = ''; });
  $('input-photos').addEventListener('change', (e) => { handlePickedFiles([...e.target.files]); e.target.value = ''; });
  $('input-files').addEventListener('change', (e) => { handlePickedFiles([...e.target.files]); e.target.value = ''; });

  const draftInput = $('draft-input');
  draftInput.addEventListener('input', () => {
    state.draft = draftInput.value;
    autoResizeTextarea(draftInput);
    renderComposer();
    if (isEmptyChat()) renderStage();
    refreshFileSuggestions();
  });
  draftInput.addEventListener('focus', () => renderComposer());
  draftInput.addEventListener('blur', () => setTimeout(renderComposer, 120));
  draftInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !window.matchMedia('(pointer: coarse)').matches) {
      e.preventDefault();
      if (!$('send-btn').disabled && !isCurrentRunning()) {
        submitPrompt(state.draft, state.draftAttachments, true);
      }
    }
  });
  draftInput.addEventListener('paste', (e) => {
    const imgs = [...(e.clipboardData?.files || [])].filter((f) => f.type.startsWith('image/'));
    if (imgs.length) {
      e.preventDefault();
      handlePickedFiles(imgs);
    }
  });

  $('send-btn').addEventListener('click', () => {
    if (isCurrentRunning()) {
      stopTurn();
    } else {
      if (listening && recognizer) recognizer.stop();
      submitPrompt(state.draft, state.draftAttachments, true);
    }
  });

  const transcriptScroller = $('transcript-scroll');
  transcriptScroller.addEventListener('scroll', () => {
    const fromBottom = transcriptScroller.scrollHeight - transcriptScroller.scrollTop - transcriptScroller.clientHeight;
    state.pinnedBottom = fromBottom <= 48;
    if (state.pinnedBottom) state.unseenOutput = false;
    updateJumpButton();
  }, { passive: true });

  $('jump-latest-btn').addEventListener('click', () => {
    state.pinnedBottom = true;
    state.unseenOutput = false;
    transcriptScroller.scrollTo({ top: transcriptScroller.scrollHeight, behavior: 'smooth' });
    updateJumpButton();
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  checkSession();
})();
