(function () {
  "use strict";

  const STORAGE_KEY = "cuz-law-lottery-state-v1";
  const SUPABASE_URL = "https://tyvyidqolkmicyvxnqxs.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_yMqok7UuWVITpvssXZjBKg_qvjMm1w2";
  const SUPABASE_ADMIN_EMAIL = "3698540483@qq.com";
  const DEFAULT_RULES = [
    "每人仅有一次答题机会，请认真作答。",
    "请在页面显示的限时内完成答题，超时将自动提交。",
    "本场随机抽取题目，全部答对方可进入抽奖池。",
    "现场大屏展示抽奖池名单，并由主持人统一抽奖。",
    "中奖结果以现场公示为准，请妥善保管个人物品。"
  ];
  const ICONS = {
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3Z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.3 2.3 4.7-4.7"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z"/><circle cx="12" cy="13" r="3"/>',
    play: '<path d="m7 4 13 8-13 8Z"/>',
    square: '<rect width="14" height="14" x="5" y="5" rx="1"/>',
    rotate: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v5M14 11v5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21h-4v-.08a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3v-4h.08a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3h4v.08a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.13.62.7 1 1.55 1H21v4h-.08a1.7 1.7 0 0 0-1.52 1Z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>',
    logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    login: '<path d="m10 17 5-5-5-5M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    fullscreen: '<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>',
    sparkles: '<path d="m12 3-1.6 4.4L6 9l4.4 1.6L12 15l1.6-4.4L18 9l-4.4-1.6Z"/><path d="m5 3-.7 2.3L2 6l2.3.7L5 9l.7-2.3L8 6l-2.3-.7ZM19 15l-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7Z"/>',
    lock: '<rect width="16" height="12" x="4" y="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1"/>'
  };

  const app = document.getElementById("app");
  const header = document.getElementById("site-header");
  const main = document.getElementById("main-content");
  const footer = document.getElementById("site-footer");
  const toastRoot = document.getElementById("toast-root");
  const modalRoot = document.getElementById("modal-root");
  const siteImages = window.SITE_IMAGES || {
    logo: "./law-school-logo.png",
    emblem: "./law-school-emblem.jpg"
  };
  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
  const cloud = {
    ready: false,
    loading: false,
    userId: "",
    user: null,
    profile: null,
    isAdmin: false,
    stats: {
      participantCount: 0,
      qualifiedCount: 0,
      winnerCount: 0,
      roundCount: 0
    },
    allUsers: [],
    error: ""
  };

  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon) favicon.href = siteImages.emblem;

  const ui = {
    adminTab: "overview",
    adminError: "",
    loginError: "",
    questionSearch: "",
    questionType: "all",
    screenMode: "idle",
    screenCurrentWinners: [],
    screenRollingWinner: [],
    screenDismissedRound: 0,
    profileError: false,
    nicknameError: "",
    submitting: false
  };

  const pageTimers = [];
  let state = loadState();
  let lastMobileMode = isMobileClient();

  function icon(name, className) {
    return `<svg class="icon ${className || ""}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  function goatMarkSvg(className) {
    return `
      <svg class="goat-mark ${className || ""}" viewBox="0 0 260 170" aria-hidden="true">
        <path d="M116 132c-24-15-38-41-33-66 3-17 14-30 29-36-10 12-12 26-4 38 8 12 21 16 28 28"/>
        <path d="M144 132c24-15 38-41 33-66-3-17-14-30-29-36 10 12 12 26 4 38-8 12-21 16-28 28"/>
        <path d="M130 28v104M105 72c9 8 17 12 25 12s16-4 25-12M108 132l22 20 22-20"/>
        <path d="M91 105c-15 2-26 9-31 21M169 105c15 2 26 9 31 21"/>
      </svg>`;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getInitial(value) {
    const characters = Array.from(String(value || "").trim());
    return characters[0] || "宾";
  }

  function clampInteger(value, min, max, fallback) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, Math.round(number)));
  }

  function defaultState() {
    return {
      version: 1,
      settings: {
        eventTitle: "长治学院法律系迎新年法学知识答题抽奖",
        subtitle: "学法学知识 · 赢新年好运",
        rules: DEFAULT_RULES.slice(),
        questionCount: 10,
        quizDurationSeconds: 300,
        lotteryCount: 1,
        registrationOpen: true,
        quizPublished: true,
        allowRepeatWinners: false,
        publicUrl: "https://18931226mzd.github.io/new/"
      },
      admin: {
        displayName: "现场管理员"
      },
      user: {
        nickname: "",
        phone: "",
        avatar: ""
      },
      participants: [],
      winners: [],
      nextRound: 1,
      currentAttempt: null,
      result: null,
      disabledQuestions: []
    };
  }

  function loadState() {
    const fallback = defaultState();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return fallback;
      return {
        ...fallback,
        settings: { ...fallback.settings, ...(saved.settings || {}) },
        admin: { ...fallback.admin, ...(saved.admin || {}) },
        user: { ...fallback.user, ...(saved.user || {}) },
        currentAttempt: saved.currentAttempt && typeof saved.currentAttempt === "object" ? saved.currentAttempt : null,
        disabledQuestions: Array.isArray(saved.disabledQuestions) ? saved.disabledQuestions : []
      };
    } catch (error) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: state.version,
        settings: state.settings,
        admin: state.admin,
        user: state.user,
        currentAttempt: state.currentAttempt,
        disabledQuestions: state.disabledQuestions
      }));
    } catch (error) {
      showToast("本地存储空间不足，头像可能未保存。", "error");
    }
  }

  function supabaseErrorMessage(error, fallback) {
    const message = String(error && error.message ? error.message : "");
    if (/anonymous sign-ins are disabled/i.test(message)) {
      return "Supabase 尚未开启匿名登录，请在 Authentication 设置中启用 Anonymous Sign-Ins。";
    }
    if (/Failed to fetch|NetworkError|Network request failed/i.test(message)) {
      return "无法连接 Supabase，请检查网络和 Project URL。";
    }
    return message || fallback;
  }

  function isNicknameTakenError(error) {
    const text = [error && error.message, error && error.details, error && error.hint].filter(Boolean).join(" ");
    return (error && error.code === "23505") || /NICKNAME_TAKEN|users_nickname_unique|duplicate key/i.test(text);
  }

  function applyCloudProfile(profile) {
    cloud.profile = profile || null;
    if (!profile) return;
    state.user.nickname = profile.nickname || state.user.nickname;
    state.user.phone = profile.phone || "";
    state.user.avatar = profile.avatar_data || state.user.avatar;
  }

  function answerToResult(answer, profile) {
    if (!answer) return null;
    return {
      id: answer.id,
      nickname: (profile && profile.nickname) || state.user.nickname || "参与者",
      avatar: (profile && profile.avatar_data) || state.user.avatar || "",
      passed: Number(answer.score) === Number(answer.total) && !answer.timed_out,
      timedOut: Boolean(answer.timed_out),
      score: Number(answer.score) || 0,
      total: Number(answer.total) || 0,
      durationMs: Number(answer.duration_ms) || 0,
      submittedAt: answer.answered_at
    };
  }

  async function refreshPublicStats() {
    const { data, error } = await db.rpc("public_stats");
    if (error) throw error;
    cloud.stats = {
      participantCount: Number(data && data.participant_count) || 0,
      qualifiedCount: Number(data && data.qualified_count) || 0,
      winnerCount: Number(data && data.winner_count) || 0,
      roundCount: Number(data && data.round_count) || 0
    };
  }

  async function refreshOwnData() {
    if (!cloud.userId || cloud.isAdmin) return;
    cloud.error = "";
    const [profileResult, answerResult] = await Promise.all([
      db.from("users").select("*").eq("id", cloud.userId).maybeSingle(),
      db.from("answers").select("*").eq("user_id", cloud.userId).order("answered_at", { ascending: false }).limit(1).maybeSingle()
    ]);
    if (profileResult.error) throw profileResult.error;
    if (answerResult.error) throw answerResult.error;
    applyCloudProfile(profileResult.data);
    state.result = answerToResult(answerResult.data, profileResult.data);
    await refreshPublicStats();
  }

  async function refreshAdminData() {
    if (!cloud.isAdmin) return;
    cloud.error = "";
    const { data, error } = await db
      .from("users")
      .select("id,nickname,phone,joined_at,avatar_data,is_winner,winner_round,won_at,answers(id,score,total,duration_ms,timed_out,answered_at)")
      .order("joined_at", { ascending: true });
    if (error) throw error;

    cloud.allUsers = (Array.isArray(data) ? data : []).map((user) => ({
      ...user,
      answers: Array.isArray(user.answers) ? user.answers : user.answers ? [user.answers] : []
    }));
    state.participants = cloud.allUsers
      .filter((user) => Array.isArray(user.answers) && user.answers.some((answer) => Number(answer.score) === Number(answer.total) && !answer.timed_out))
      .map((user) => ({
        id: user.id,
        nickname: user.nickname,
        avatar: user.avatar_data || "",
        enteredAt: user.joined_at
      }));
    state.winners = cloud.allUsers
      .filter((user) => user.is_winner)
      .map((user) => ({
        id: `${user.id}-${user.winner_round}`,
        participantId: user.id,
        nickname: user.nickname,
        avatar: user.avatar_data || "",
        round: Number(user.winner_round) || 0,
        drawnAt: user.won_at
      }))
      .sort((left, right) => left.round - right.round);
    state.nextRound = state.winners.reduce((max, winner) => Math.max(max, winner.round), 0) + 1;
    const qualifiedCount = state.participants.length;
    cloud.stats = {
      participantCount: cloud.allUsers.length,
      qualifiedCount,
      winnerCount: state.winners.length,
      roundCount: state.nextRound - 1
    };
  }

  async function refreshCloudData() {
    if (cloud.isAdmin) {
      await refreshAdminData();
      return;
    }
    await refreshOwnData();
  }

  async function ensureCloudAuth() {
    let sessionResult = await db.auth.getSession();
    if (sessionResult.error) throw sessionResult.error;
    if (!sessionResult.data.session) {
      const anonymousResult = await db.auth.signInAnonymously();
      if (anonymousResult.error) throw anonymousResult.error;
      sessionResult = await db.auth.getSession();
      if (sessionResult.error) throw sessionResult.error;
    }
    const userResult = await db.auth.getUser();
    if (userResult.error) throw userResult.error;
    cloud.user = userResult.data.user;
    cloud.userId = cloud.user ? cloud.user.id : "";
    cloud.isAdmin = Boolean(cloud.user && (
      (cloud.user.app_metadata && cloud.user.app_metadata.role === "admin")
      || String(cloud.user.email || "").toLowerCase() === SUPABASE_ADMIN_EMAIL.toLowerCase()
    ));
    return cloud.user;
  }

  async function bootstrapCloud() {
    cloud.loading = true;
    cloud.error = "";
    render();
    try {
      await ensureCloudAuth();
      await refreshCloudData();
      cloud.ready = true;
    } catch (error) {
      cloud.ready = true;
      cloud.error = supabaseErrorMessage(error, "云端数据加载失败");
      showToast(cloud.error, "error");
    } finally {
      cloud.loading = false;
      render();
    }
  }

  function routeName() {
    const hash = window.location.hash.replace(/^#\/?/, "");
    return (hash.split("?")[0] || "home").trim();
  }

  function isMobileClient() {
    const userAgent = navigator.userAgent || "";
    const mobileHint = navigator.userAgentData && typeof navigator.userAgentData.mobile === "boolean"
      ? navigator.userAgentData.mobile
      : null;
    return mobileHint === true
      || /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(userAgent)
      || (window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 1024)
      || window.innerWidth <= 640;
  }

  function navigate(path) {
    if (routeName() === path) {
      render();
      return;
    }
    window.location.hash = `#/${path}`;
  }

  function clearPageTimers() {
    while (pageTimers.length) {
      clearInterval(pageTimers.pop());
    }
  }

  function addPageTimer(timer) {
    pageTimers.push(timer);
  }

  function formatTimeLimit(seconds) {
    const value = Number(seconds) || 0;
    if (value < 60) return `${value} 秒`;
    if (value % 60 === 0) return `${value / 60} 分钟`;
    return `${Math.floor(value / 60)} 分 ${value % 60} 秒`;
  }

  function formatDateTime(value) {
    const date = value ? new Date(value) : new Date();
    if (Number.isNaN(date.getTime())) return "--";
    const pad = (number) => String(number).padStart(2, "0");
    return `${date.getMonth() + 1}月${date.getDate()}日 ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function formatDuration(milliseconds) {
    const totalSeconds = Math.max(0, Math.round((Number(milliseconds) || 0) / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}分${String(seconds).padStart(2, "0")}秒`;
  }

  function formatCountdown(milliseconds) {
    const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function normalizePublicBaseUrl(value) {
    const fallback = "https://18931226mzd.github.io/new/";
    let raw = String(value || "").trim() || fallback;
    if (!/^https?:\/\//i.test(raw)) {
      raw = `https://${raw}`;
    }
    try {
      const url = new URL(raw);
      if (!["http:", "https:"].includes(url.protocol)) return fallback;
      url.hash = "";
      url.search = "";
      if (!url.pathname.endsWith("/")) {
        url.pathname += "/";
      }
      return url.href;
    } catch (error) {
      return fallback;
    }
  }

  function activityEntryUrl() {
    return `${normalizePublicBaseUrl(state.settings.publicUrl)}#/home`;
  }

  function buildQrSvg(url) {
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(url, "Byte");
      qr.make();
      return qr.createSvgTag({
        cellSize: 7,
        margin: 4,
        scalable: true,
        alt: "活动入口二维码",
        title: "扫码进入法学知识答题抽奖"
      });
    } catch (error) {
      return '<div class="qr-error">二维码生成失败，请检查活动地址。</div>';
    }
  }

  function activeQuestions() {
    const disabled = new Set(state.disabledQuestions);
    return (window.APP_QUESTIONS || []).filter((question) => !disabled.has(question.id));
  }

  function questionById(id) {
    return (window.APP_QUESTIONS || []).find((question) => question.id === id) || null;
  }

  function shuffle(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const target = Math.floor(Math.random() * (index + 1));
      [result[index], result[target]] = [result[target], result[index]];
    }
    return result;
  }

  function pickRandom(items, count) {
    return shuffle(items).slice(0, Math.min(count, items.length));
  }

  function eligibleParticipants() {
    if (state.settings.allowRepeatWinners) return state.participants.slice();
    const winnerIds = new Set(state.winners.map((winner) => winner.participantId));
    return state.participants.filter((participant) => !winnerIds.has(participant.id));
  }

  function currentUserDisplay() {
    return state.user.nickname.trim() || "参与者";
  }

  function avatarMarkup(participant, className) {
    const avatar = participant && participant.avatar ? participant.avatar : "";
    const nickname = participant && participant.nickname ? participant.nickname : "宾";
    return avatar
      ? `<span class="person-avatar ${className || ""}"><img src="${escapeHtml(avatar)}" alt="" data-fallback="${escapeHtml(getInitial(nickname))}"></span>`
      : `<span class="person-avatar ${className || ""}">${escapeHtml(getInitial(nickname))}</span>`;
  }

  function showToast(message, tone) {
    const element = document.createElement("div");
    element.className = `toast ${tone || ""}`.trim();
    element.innerHTML = `${icon(tone === "error" ? "alert" : "checkCircle", "sm")}<span>${escapeHtml(message)}</span>`;
    toastRoot.appendChild(element);
    window.setTimeout(() => {
      element.style.opacity = "0";
      element.style.transform = "translateY(6px)";
      window.setTimeout(() => element.remove(), 180);
    }, 2800);
  }

  function confirmDialog(options) {
    const settings = {
      title: "确认操作",
      message: "此操作无法撤销。",
      confirmText: "确认",
      cancelText: "取消",
      danger: false,
      ...options
    };
    return new Promise((resolve) => {
      modalRoot.innerHTML = `
        <div class="modal-backdrop" role="presentation">
          <section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <h2 id="modal-title">${escapeHtml(settings.title)}</h2>
            <p>${escapeHtml(settings.message)}</p>
            <div class="modal-actions">
              <button class="btn btn-ghost" type="button" data-modal-cancel>${escapeHtml(settings.cancelText)}</button>
              <button class="btn ${settings.danger ? "btn-danger" : "btn-primary"}" type="button" data-modal-confirm>
                ${escapeHtml(settings.confirmText)}
              </button>
            </div>
          </section>
        </div>`;
      const close = (value) => {
        modalRoot.innerHTML = "";
        document.removeEventListener("keydown", onKeydown);
        resolve(value);
      };
      const onKeydown = (event) => {
        if (event.key === "Escape") close(false);
      };
      modalRoot.querySelector("[data-modal-cancel]").addEventListener("click", () => close(false));
      modalRoot.querySelector("[data-modal-confirm]").addEventListener("click", () => close(true));
      modalRoot.querySelector(".modal-backdrop").addEventListener("click", (event) => {
        if (event.target === event.currentTarget) close(false);
      });
      document.addEventListener("keydown", onKeydown);
      modalRoot.querySelector("[data-modal-confirm]").focus();
    });
  }

  function renderHeader(route) {
    const mobile = isMobileClient();
    const navItems = [
      { path: "home", label: "观众入口", icon: "home", active: route === "home" || route === "quiz" || route === "result" },
      { path: "screen", label: "现场大屏", icon: "monitor", active: route === "screen" },
      { path: "admin", label: "管理端", icon: "shield", active: route.startsWith("admin") }
    ].filter((item) => !mobile || item.path === "home");
    if (mobile && navItems[0]) navItems[0].label = "答题入口";
    header.innerHTML = `
      <a class="skip-link" href="#main-content">跳到主要内容</a>
      <div class="header-inner">
        <a class="brand" href="#/home" aria-label="返回活动首页">
          <img src="${siteImages.logo}" alt="长治学院法律系" data-fallback="法" data-fallback-class="brand-image-fallback">
          <span class="brand-divider"></span>
          <span class="brand-copy">
            <strong>法学知识答题抽奖</strong>
            <span>长治学院法律系 · 迎新年主题活动</span>
          </span>
        </a>
        <nav class="main-nav" aria-label="主导航">
          ${navItems.map((item) => `
            <a class="nav-link ${item.active ? "active" : ""}" href="#/${item.path}">
              ${icon(item.icon, "sm")}
              <span>${item.label}</span>
            </a>`).join("")}
        </nav>
        <span class="header-status"><span class="status-pulse"></span>活动系统已就绪</span>
      </div>`;
  }

  function renderFooter() {
    footer.innerHTML = `
      <div class="footer-inner">
        <span class="footer-brand">
          <img src="${siteImages.emblem}" alt="" data-fallback="法" data-fallback-class="footer-emblem-fallback">
          <span>长治学院法律系 · 学法学知识，赢新年好运</span>
        </span>
        <span class="footer-meta">
          <span>Supabase 云端共享版</span>
          <span>参与者与答题数据由行级安全策略保护</span>
          <span>© ${new Date().getFullYear()} CZU Law School</span>
        </span>
      </div>`;
  }

  function renderHome() {
    const settings = state.settings;
    const result = state.result;
    const attempt = state.currentAttempt;
    let statusMarkup = "";
    let startLabel = "开始答题";

    if (result) {
      statusMarkup = `
        <div class="status-strip ${result.passed ? "success" : "failed"}">
          ${icon(result.passed ? "checkCircle" : "alert", "sm")}
          <span>${result.passed ? "你已通过答题，抽奖资格已记录。" : "本次答题已结束，可查看答题结果。"}</span>
        </div>`;
      startLabel = "查看答题结果";
    } else if (attempt) {
      statusMarkup = `
        <div class="status-strip pending">
          ${icon("clock", "sm")}
          <span>有一份答卷尚未提交，继续作答不会更换题目。</span>
        </div>`;
      startLabel = "继续答题";
    }

    const poolCount = cloud.stats.qualifiedCount;
    const winnerCount = cloud.stats.winnerCount;
    main.innerHTML = `
      <section class="hero" aria-labelledby="hero-title">
        <span class="hero-grid-line"></span>
        <div class="hero-seal" aria-hidden="true">法</div>
        <div class="hero-inner">
          <div class="hero-kicker">长治学院法律系 · 迎新年主题活动</div>
          <h1 id="hero-title">法学知识<br><span class="accent">答题抽奖</span></h1>
          <p class="hero-subtitle">${escapeHtml(settings.subtitle)}。完成随机法学知识挑战，全部答对即可获得现场抽奖资格。</p>
          <div class="hero-meta">
            <span class="meta-pill">${icon("book", "sm")}每场 ${settings.questionCount} 题</span>
            <span class="meta-pill">${icon("clock", "sm")}限时 ${formatTimeLimit(settings.quizDurationSeconds)}</span>
            <span class="meta-pill">${icon("award", "sm")}每轮抽取 ${settings.lotteryCount} 人</span>
          </div>
        </div>
      </section>

      <section class="page-section">
        <div class="participant-layout">
          <div>
            <div class="section-heading">
              <div>
                <div class="eyebrow">参与说明</div>
                <h2>先读规则，再开始挑战</h2>
              </div>
              <p class="section-note">题目从已启用题库中随机生成，选择后自动记录；全部答对才会进入现场抽奖池。</p>
            </div>
            <div class="rules-list">
              ${settings.rules.map((rule, index) => `
                <div class="rule-row">
                  <span class="rule-index">${String(index + 1).padStart(2, "0")}</span>
                  <span class="rule-copy">${escapeHtml(rule)}</span>
                </div>`).join("")}
            </div>
          </div>

          <aside class="profile-panel" aria-labelledby="profile-title">
            <h2 id="profile-title" class="profile-title">参与答题</h2>
            <p class="profile-copy">填写姓名或昵称，手机号与头像可选。参与信息会安全保存到云端，并在通过后进入现场抽奖池。</p>
            <form id="profile-form" novalidate>
              <div class="avatar-field">
                <label class="avatar-button" for="avatar-input" aria-label="上传头像">
                  ${state.user.avatar
                    ? `<img id="avatar-preview" src="${escapeHtml(state.user.avatar)}" alt="" data-fallback="${escapeHtml(getInitial(state.user.nickname))}" data-fallback-class="avatar-fallback-text" data-avatar-initial>`
                    : `<span id="avatar-preview" data-avatar-initial>${escapeHtml(getInitial(state.user.nickname))}</span>`}
                  <input id="avatar-input" type="file" accept="image/png,image/jpeg,image/webp" hidden>
                </label>
                <div class="avatar-hint">
                  <strong>${state.user.avatar ? "头像已上传" : "添加个人头像"}</strong>
                  <span>点击左侧头像选择图片，不上传也可以参与。</span>
                </div>
              </div>
              <div class="field">
                <label for="nickname">姓名或昵称</label>
                <input
                  id="nickname"
                  class="text-input ${ui.profileError || ui.nicknameError ? "input-error" : ""}"
                  name="nickname"
                  maxlength="20"
                  autocomplete="nickname"
                  placeholder="请输入姓名或昵称"
                  value="${escapeHtml(state.user.nickname)}"
                  data-action="nickname-input"
                >
                ${ui.profileError
                  ? '<span class="field-help" style="color: var(--danger);">请先填写姓名或昵称。</span>'
                  : ui.nicknameError
                    ? `<span class="field-help" style="color: var(--danger);">${escapeHtml(ui.nicknameError)}</span>`
                    : ""}
              </div>
              ${statusMarkup}
              <div class="field">
                <label for="phone">手机号（可选）</label>
                <input
                  id="phone"
                  class="text-input"
                  name="phone"
                  type="tel"
                  maxlength="30"
                  autocomplete="tel"
                  placeholder="用于活动联系，可不填写"
                  value="${escapeHtml(state.user.phone)}"
                  data-action="phone-input"
                >
              </div>
              ${cloud.error ? `
                <div class="status-strip failed">
                  ${icon("alert", "sm")}
                  <span>${escapeHtml(cloud.error)}</span>
                  <button class="btn btn-sm btn-ghost" type="button" data-action="retry-cloud">重试</button>
                </div>` : ""}
              ${!settings.registrationOpen ? `
                <div class="status-strip failed">${icon("lock", "sm")}<span>本场答题通道已关闭。</span></div>` : ""}
              ${!settings.quizPublished ? `
                <div class="status-strip pending">${icon("alert", "sm")}<span>本场题目尚未发布，请留意现场通知。</span></div>` : ""}
              <button
                class="btn btn-primary btn-lg btn-block"
                type="submit"
                ${ui.submitting || cloud.loading || !cloud.ready || cloud.error ? "disabled" : ""}
              >
                ${ui.submitting || cloud.loading || !cloud.ready ? "正在连接云端" : cloud.error ? "云端暂不可用" : startLabel}
                ${icon(result || attempt ? "chevronRight" : "arrowRight")}
              </button>
              <p class="minor-note">每人仅有一次答题机会。超时答卷将自动提交。</p>
            </form>
          </aside>
        </div>
      </section>

      <section class="activity-band">
        <div class="activity-summary">
          <div class="activity-summary-copy">
            <h2>现场抽奖正在进行</h2>
            <p>参与人数与答题记录实时保存到云端，中奖结果以活动现场大屏公示为准。</p>
          </div>
          <div class="summary-stats">
            <div class="summary-stat"><strong>${poolCount}</strong><span>现场抽奖池人数</span></div>
            <div class="summary-stat"><strong>${winnerCount}</strong><span>累计中奖人次</span></div>
            <div class="summary-stat"><strong>${activeQuestions().length}</strong><span>当前已启用题目</span></div>
          </div>
        </div>
      </section>`;
  }

  function renderQuiz() {
    if (cloud.ready && state.result) {
      navigate("result");
      return;
    }
    const attempt = state.currentAttempt;
    if (!attempt) {
      navigate("home");
      return;
    }
    const questions = attempt.questionIds.map(questionById).filter(Boolean);
    const currentIndex = Math.min(attempt.currentIndex || 0, Math.max(0, questions.length - 1));
    const question = questions[currentIndex];
    if (!question) {
      state.currentAttempt = null;
      saveState();
      navigate("home");
      return;
    }
    const answer = attempt.answers[question.id] || "";
    const answeredCount = Object.keys(attempt.answers).filter((id) => attempt.questionIds.includes(id)).length;
    const progress = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
    const remaining = Math.max(0, new Date(attempt.deadlineAt).getTime() - Date.now());

    main.innerHTML = `
      <section class="quiz-page">
        <div class="quiz-shell">
          <div class="quiz-toolbar">
            <div>
              <div class="quiz-kicker">${escapeHtml(state.settings.eventTitle)}</div>
              <div class="quiz-progress-label">第 <strong>${currentIndex + 1}</strong> / ${questions.length} 题</div>
            </div>
            <div id="quiz-timer" class="timer ${remaining <= 60000 ? "warning" : ""}">
              ${icon("clock", "sm")}
              <span>${formatCountdown(remaining)}</span>
            </div>
          </div>
          <div class="progress-track" aria-label="答题进度">
            <div id="quiz-progress" class="progress-fill" style="width: ${progress}%"></div>
          </div>
          <article class="question-panel">
            <span class="question-type">${question.type === "judge" ? "判断正误" : "单项选择"}</span>
            <h1 class="question-title">${escapeHtml(question.stem)}</h1>
            <div class="quiz-options" role="radiogroup" aria-label="请选择一个答案">
              ${question.options.map((option) => `
                <button
                  class="quiz-option ${answer === option.key ? "selected" : ""}"
                  type="button"
                  role="radio"
                  aria-checked="${answer === option.key ? "true" : "false"}"
                  data-action="select-option"
                  data-answer="${escapeHtml(option.key)}"
                >
                  <span class="option-key">${escapeHtml(option.key)}</span>
                  <span class="option-text">${escapeHtml(option.text)}</span>
                  <span class="option-marker">${icon("check", "sm")}</span>
                </button>`).join("")}
            </div>
            <div class="quiz-actions">
              <button class="btn btn-secondary" type="button" data-action="quiz-prev" ${currentIndex === 0 ? "disabled" : ""}>
                ${icon("chevronLeft")}上一题
              </button>
              <button class="btn btn-primary" type="button" data-action="quiz-next" ${ui.submitting ? "disabled" : ""}>
                ${currentIndex === questions.length - 1 ? "提交答卷" : "下一题"}
                ${icon(currentIndex === questions.length - 1 ? "check" : "chevronRight")}
              </button>
            </div>
          </article>
          <p class="quiz-help">已作答 ${answeredCount} 题 · 提交后不可修改答案</p>
        </div>
      </section>`;
  }

  function renderResult() {
    if (!cloud.ready || cloud.loading) {
      main.innerHTML = '<section class="result-page"><div class="result-shell"><div class="result-head"><div class="result-emblem"><span>法</span></div><h1>正在读取结果</h1></div></div></section>';
      return;
    }
    const result = state.result;
    if (!result) {
      navigate("home");
      return;
    }
    const nickname = result.nickname || currentUserDisplay();
    main.innerHTML = `
      <section class="result-page ${result.passed ? "" : "failed"}">
        <div class="result-shell">
          <div class="result-head">
            <div class="result-emblem"><span>${result.passed ? "入池" : "再会"}</span></div>
            <h1>${result.passed ? "恭喜通过" : result.timedOut ? "答题超时" : "感谢参与"}</h1>
            <p>${result.passed
              ? "你已获得现场抽奖资格，请留意现场大屏公示。"
              : result.timedOut
                ? "答卷已自动提交，本次答题未进入抽奖池。"
                : "法治学习贵在积累，期待下次与你相遇。"}</p>
          </div>
          <div class="score-panel">
            <div class="score-user">
              <span class="score-avatar">${result.avatar
                ? `<img src="${escapeHtml(result.avatar)}" alt="" data-fallback="${escapeHtml(getInitial(nickname))}">`
                : escapeHtml(getInitial(nickname))}</span>
              <div class="score-user-main">
                <strong>${escapeHtml(nickname)}</strong>
                <span>${result.passed ? "抽奖资格已确认" : "本场答题已结束"}</span>
              </div>
              <span class="result-stamp">${result.passed ? "已入池" : result.timedOut ? "已超时" : "未入池"}</span>
            </div>
            <div class="score-grid">
              <div class="score-number">
                <span>答对题数</span>
                <strong>${Number(result.score) || 0}<small> / ${Number(result.total) || 0}</small></strong>
              </div>
              <div class="score-details">
                <div class="score-detail"><span>答题用时</span><strong>${formatDuration(result.durationMs)}</strong></div>
                <div class="score-detail"><span>完成时间</span><strong>${formatDateTime(result.submittedAt)}</strong></div>
                <div class="score-detail"><span>抽奖状态</span><strong>${result.passed ? "已进入现场名单" : "未进入抽奖池"}</strong></div>
              </div>
            </div>
          </div>
          <div class="result-message">
            <span class="message-icon">${icon(result.passed ? "check" : "alert", "sm")}</span>
            <div>
              <strong>${result.passed ? "答题结果已记录" : "本次答题已完成"}</strong>
              <p>${result.passed
                ? "你的答题结果已保存到 Supabase，并已进入现场抽奖池。活动现场请以大屏公示为最终结果。"
                : "每位参与者只有一次答题机会，感谢你关注本次法学知识活动。"}</p>
            </div>
          </div>
          <div class="result-actions">
            <a class="btn btn-secondary" href="#/home">${icon("home")}返回活动首页</a>
            ${result.passed ? `<a class="btn btn-primary" href="#/screen">${icon("monitor")}查看现场大屏</a>` : ""}
          </div>
        </div>
      </section>`;
  }

  function renderScreen() {
    if (!cloud.ready || cloud.loading) {
      main.innerHTML = '<section class="screen-page"><div class="screen-shell"><div class="pool-empty">正在读取 Supabase 实时抽奖数据</div></div></section>';
      return;
    }
    if (!cloud.isAdmin) {
      renderAdminLogin();
      return;
    }
    const participants = state.participants.slice().reverse();
    const eligible = eligibleParticipants();
    const count = Number(state.settings.lotteryCount) || 1;
    const canDraw = eligible.length >= count;
    const screenWinners = ui.screenCurrentWinners.map((winner) => {
      return state.participants.find((participant) => participant.id === winner.participantId) || winner;
    });
    const displayRound = ui.screenMode === "result"
      ? (ui.screenCurrentWinners[0] && ui.screenCurrentWinners[0].round) || Math.max(1, state.nextRound - 1)
      : state.nextRound;

    let stage = `
      <div class="draw-content">
        <div class="stage-seal"><span>抽</span></div>
        <div class="stage-kicker">第 ${displayRound} 轮</div>
        <div class="stage-title">等待开始</div>
        <p class="stage-copy">羊年好运 · 本轮将从 ${eligible.length} 名可抽取参与者中随机抽出 ${count} 人</p>
        <button class="draw-button" type="button" data-action="screen-start" ${canDraw ? "" : "disabled"}>
          ${canDraw ? "开始抽奖" : "可抽取人数不足"}
        </button>
      </div>`;

    if (ui.screenMode === "rolling") {
      const slots = ui.screenRollingWinner.length ? ui.screenRollingWinner : pickRandom(eligible, count);
      stage = `
        <div class="draw-content">
          <div class="rolling-label">名单滚动中</div>
          <div class="rolling-slots">
            ${slots.map((person) => `
              <div class="rolling-person">
                ${avatarMarkup(person)}
                <strong>${escapeHtml(person.nickname)}</strong>
              </div>`).join("")}
          </div>
          <button class="draw-button" type="button" data-action="screen-stop">${icon("square", "sm")}停止抽奖</button>
        </div>`;
    } else if (ui.screenMode === "result") {
      stage = `
        <div class="confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <div class="draw-content">
          <div class="stage-kicker">第 ${displayRound} 轮</div>
          <div class="stage-title">恭喜中奖</div>
          <div class="winner-slots">
            ${screenWinners.map((person) => `
              <div class="winner-person">
                ${avatarMarkup(person)}
                <strong>${escapeHtml(person.nickname)}</strong>
                <span class="winner-tag">中奖</span>
              </div>`).join("")}
          </div>
          <button class="draw-button" type="button" data-action="screen-continue">继续下一轮</button>
        </div>`;
    }

    main.innerHTML = `
      <section class="screen-page">
        <div class="screen-shell">
          <header class="screen-head">
            <div class="screen-brand">
              <img src="${siteImages.emblem}" alt="" data-fallback="法" data-fallback-class="screen-emblem-fallback">
              <div>
                <h1>${escapeHtml(state.settings.eventTitle)}</h1>
                <p>${escapeHtml(state.settings.subtitle)} · 丁未羊年 · 现场抽奖实时名单</p>
              </div>
            </div>
            <div class="screen-zodiac" aria-label="丁未羊年，福满新岁">
              <span class="screen-zodiac-character">羊</span>
              <span>
                <strong>丁未羊年</strong>
                <small>福满新岁</small>
              </span>
            </div>
            <div class="screen-stats">
              <div class="screen-stat"><span>抽奖池人数</span><strong>${state.participants.length}</strong></div>
              <div class="screen-stat gold"><span>本轮名额</span><strong>${count}</strong></div>
              <div class="screen-stat"><span>可抽取人数</span><strong>${eligible.length}</strong></div>
            </div>
          </header>
          <div class="screen-grid">
            <aside class="pool-board">
              <div class="board-head">
                <div>
                  <p>LIVE ROSTER</p>
                  <h2>现场抽奖池</h2>
                </div>
                <span class="live-badge"><span class="live-dot"></span>已入池 ${state.participants.length} 人</span>
              </div>
              <div class="pool-list">
                ${participants.length
                  ? participants.map((person) => `
                      <div class="pool-person">
                        ${avatarMarkup(person)}
                        <strong>${escapeHtml(person.nickname)}</strong>
                        <time>${formatDateTime(person.enteredAt).split(" ")[1] || ""}</time>
                      </div>`).join("")
                  : '<div class="pool-empty">等待第一位答题通过者</div>'}
              </div>
            </aside>
            <section class="draw-stage ${ui.screenMode}" aria-live="polite">
              <div class="goat-watermark">${goatMarkSvg()}</div>
              <div class="stage-year">2027 · 丁未羊年</div>
              ${stage}
            </section>
          </div>
          <footer class="screen-foot">
            <span>Supabase 云端数据 · 每人随机 ${state.settings.questionCount} 题 · 限时 ${formatTimeLimit(state.settings.quizDurationSeconds)}</span>
            <div class="button-row">
              <button class="btn btn-sm btn-ghost" type="button" data-action="fullscreen">${icon("fullscreen", "sm")}全屏显示</button>
              <a class="btn btn-sm btn-ghost" href="#/admin">${icon("settings", "sm")}大屏设置</a>
            </div>
          </footer>
        </div>
      </section>`;
  }

  function renderAdminLogin() {
    main.innerHTML = `
      <section class="admin-page">
        <div class="admin-shell">
          <div class="admin-login">
            <div class="admin-login-intro">
              <div class="admin-mark">法</div>
              <div class="eyebrow">活动管理端</div>
              <h1>掌控题库、名单与现场抽奖节奏</h1>
              <p>查看云端实时抽奖池、导出名单、调整活动规则并进入现场大屏。管理员身份由 Supabase Auth 与行级安全策略共同验证。</p>
            </div>
            <div class="admin-login-card">
              <h2>管理员登录</h2>
              <p>输入 Supabase 管理员账号密码进入管理台。</p>
              <form id="admin-login-form">
                <div class="field">
                  <label for="admin-password">登录密码</label>
                  <input id="admin-password" class="text-input" name="password" type="password" autocomplete="current-password" placeholder="请输入登录密码" required>
                </div>
                ${ui.loginError ? `<div class="status-strip failed">${icon("alert", "sm")}<span>${escapeHtml(ui.loginError)}</span></div>` : ""}
                <button class="btn btn-primary btn-lg btn-block" type="submit">${icon("lock")}进入管理端</button>
              </form>
              <div class="demo-credential">
                管理员邮箱：<strong>${escapeHtml(SUPABASE_ADMIN_EMAIL)}</strong><br>
                请先在 Supabase Authentication 中创建此账号，并将会话用户的 <strong>app_metadata.role</strong> 设置为 <strong>admin</strong>。
              </div>
              <p class="minor-note"><a href="#/home">返回观众答题首页</a></p>
            </div>
          </div>
        </div>
      </section>`;
  }

  function adminTabButton(tab, label, iconName) {
    return `
      <button class="tab-button ${ui.adminTab === tab ? "active" : ""}" type="button" data-action="admin-tab" data-tab="${tab}">
        ${icon(iconName, "sm")}${label}
      </button>`;
  }

  function renderAdminOverview() {
    const rounds = state.winners.reduce((max, winner) => Math.max(max, Number(winner.round) || 0), 0);
    const recent = state.winners.slice(-5).reverse();
    return `
      <div class="metric-grid">
        <div class="metric"><strong>${state.participants.length}</strong><span>抽奖池人数</span></div>
        <div class="metric"><strong>${rounds}</strong><span>已抽轮次</span></div>
        <div class="metric"><strong>${state.winners.length}</strong><span>中奖人次</span></div>
        <div class="metric"><strong>${activeQuestions().length}</strong><span>已启用题目</span></div>
      </div>
      <div class="overview-grid">
        <section class="overview-block">
          <h3>现场控制</h3>
          <div class="quick-actions">
            <a class="quick-action" href="#/screen">
              ${icon("monitor", "lg")}
              <span><strong>进入现场大屏</strong><span>滚动抽奖与中奖公示</span></span>
            </a>
            <button class="quick-action" type="button" data-action="admin-tab" data-tab="data">
              ${icon("database", "lg")}
              <span><strong>抽奖数据</strong><span>名单、中奖记录与导出</span></span>
            </button>
            <button class="quick-action" type="button" data-action="admin-tab" data-tab="questions">
              ${icon("list", "lg")}
              <span><strong>题库管理</strong><span>查看科目与启用状态</span></span>
            </button>
            <button class="quick-action" type="button" data-action="admin-tab" data-tab="settings">
              ${icon("settings", "lg")}
              <span><strong>活动设置</strong><span>题量、限时与抽奖人数</span></span>
            </button>
            <button class="quick-action" type="button" data-action="admin-tab" data-tab="qrcode">
              ${icon("qr", "lg")}
              <span><strong>发布二维码</strong><span>生成、下载与打印活动入口</span></span>
            </button>
          </div>
        </section>
        <section class="overview-block">
          <h3>最近中奖</h3>
          ${recent.length
            ? `<div class="recent-list">${recent.map((winner) => `
                <div class="recent-row">
                  <span class="round-tag">第${winner.round}轮</span>
                  <span class="recent-name">${escapeHtml(winner.nickname)}</span>
                  <time class="recent-time">${formatDateTime(winner.drawnAt).split(" ")[1] || ""}</time>
                </div>`).join("")}</div>`
            : '<div class="admin-empty">尚未产生中奖记录<br>进入现场大屏开始第一轮抽奖</div>'}
        </section>
      </div>`;
  }

  function renderAdminSettings() {
    const settings = state.settings;
    return `
      <form id="settings-form">
        <div class="form-grid">
          <div class="field span-2">
            <label for="event-title">活动标题</label>
            <input id="event-title" class="text-input" name="eventTitle" maxlength="60" value="${escapeHtml(settings.eventTitle)}">
          </div>
          <div class="field span-2">
            <label for="event-subtitle">活动副标题</label>
            <input id="event-subtitle" class="text-input" name="subtitle" maxlength="40" value="${escapeHtml(settings.subtitle)}">
          </div>
          <div class="field">
            <label for="question-count">每人随机题量</label>
            <input id="question-count" class="text-input" name="questionCount" type="number" min="1" max="${activeQuestions().length}" value="${settings.questionCount}">
            <span class="field-help">当前启用题目共 ${activeQuestions().length} 道。</span>
          </div>
          <div class="field">
            <label for="quiz-duration">答题限时（分钟）</label>
            <input id="quiz-duration" class="text-input" name="quizDurationMinutes" type="number" min="1" max="60" step="1" value="${settings.quizDurationSeconds / 60}">
          </div>
          <div class="field">
            <label for="lottery-count">每轮抽取人数</label>
            <select id="lottery-count" class="select-input" name="lotteryCount">
              ${[1, 2, 3].map((count) => `<option value="${count}" ${Number(settings.lotteryCount) === count ? "selected" : ""}>${count} 人</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="admin-display-name">管理员显示名称</label>
            <input id="admin-display-name" class="text-input" name="displayName" maxlength="30" value="${escapeHtml(state.admin.displayName)}">
          </div>
          <div class="field span-2">
            <label for="rules-text">活动规则（每行一条）</label>
            <textarea id="rules-text" class="text-area" name="rules">${escapeHtml(settings.rules.join("\n"))}</textarea>
          </div>
        </div>
        <div class="switch-row">
          <div class="switch-copy"><strong>开放答题通道</strong><span>关闭后观众将无法开始新的答题。</span></div>
          <label class="switch"><input name="registrationOpen" type="checkbox" ${settings.registrationOpen ? "checked" : ""}><span class="switch-ui"></span></label>
        </div>
        <div class="switch-row">
          <div class="switch-copy"><strong>发布当前题库</strong><span>关闭后首页会提示题目尚未发布。</span></div>
          <label class="switch"><input name="quizPublished" type="checkbox" ${settings.quizPublished ? "checked" : ""}><span class="switch-ui"></span></label>
        </div>
        <div class="settings-actions">
          <button class="btn btn-primary" type="submit">${icon("check")}保存活动设置</button>
        </div>
      </form>`;
  }

  function renderAdminQuestions() {
    const questions = (window.APP_QUESTIONS || []).filter((question) => {
      const matchesSearch = !ui.questionSearch || question.stem.includes(ui.questionSearch);
      const matchesType = ui.questionType === "all" || question.type === ui.questionType;
      return matchesSearch && matchesType;
    });
    return `
      <div class="question-tools">
        <input class="text-input" type="search" placeholder="搜索题目内容" value="${escapeHtml(ui.questionSearch)}" data-action="filter-questions">
        <select class="select-input" data-action="filter-question-type">
          <option value="all" ${ui.questionType === "all" ? "selected" : ""}>全部题型</option>
          <option value="single" ${ui.questionType === "single" ? "selected" : ""}>单项选择</option>
          <option value="judge" ${ui.questionType === "judge" ? "selected" : ""}>判断正误</option>
        </select>
      </div>
      <div class="question-list">
        ${questions.map((question) => {
          const enabled = !state.disabledQuestions.includes(question.id);
          return `
            <div class="question-row">
              <div class="question-copy">
                <strong>${escapeHtml(question.stem)}</strong>
                <div class="question-meta">
                  <span>${question.id.toUpperCase()}</span>
                  <span>${question.type === "judge" ? "判断正误" : "单项选择"}</span>
                  <span>正确答案 ${question.correctAnswer}</span>
                </div>
              </div>
              <button class="question-state ${enabled ? "" : "off"}" type="button" data-action="toggle-question" data-question-id="${question.id}">
                ${enabled ? "已启用" : "已停用"}
              </button>
            </div>`;
        }).join("") || '<div class="admin-empty">没有符合条件的题目</div>'}
      </div>`;
  }

  function renderAdminData() {
    const participants = cloud.allUsers.slice().reverse();
    const winners = state.winners.slice().reverse();
    return `
      <div class="data-actions" style="margin-bottom: 18px;">
        <button class="btn btn-secondary btn-sm" type="button" data-action="refresh-cloud">${icon("rotate", "sm")}刷新云端数据</button>
        <button class="btn btn-secondary btn-sm" type="button" data-action="export-pool">${icon("download", "sm")}导出参与者</button>
        <button class="btn btn-secondary btn-sm" type="button" data-action="export-winners">${icon("download", "sm")}导出中奖记录</button>
        <button class="btn btn-danger btn-sm" type="button" data-action="clear-winners">${icon("rotate", "sm")}重置中奖状态</button>
      </div>
      <div class="overview-grid">
        <section class="overview-block">
          <h3>参与者名单 · ${participants.length} 人</h3>
          ${participants.length
            ? `<div class="data-list">${participants.map((person) => `
                <div class="data-row">
                  <div class="data-person">
                    ${avatarMarkup(person)}
                    <div class="data-person-main">
                      <strong>${escapeHtml(person.nickname)}</strong>
                      <span class="data-meta">${formatDateTime(person.joined_at)}${person.phone ? ` · ${escapeHtml(person.phone)}` : ""}</span>
                    </div>
                  </div>
                  ${person.is_winner
                    ? `<span class="winner-status">第${person.winner_round || "-"}轮中奖</span>`
                    : Array.isArray(person.answers) && person.answers.some((answer) => Number(answer.score) === Number(answer.total) && !answer.timed_out)
                      ? '<span class="data-meta">已入池</span>'
                      : Array.isArray(person.answers) && person.answers.length
                        ? '<span class="data-meta">已答题未通过</span>'
                        : '<span class="data-meta">未答题</span>'}
                </div>`).join("")}</div>`
            : '<div class="admin-empty">云端暂无参与者</div>'}
        </section>
        <section class="overview-block">
          <h3>中奖记录 · ${winners.length} 人次</h3>
          ${winners.length
            ? `<div class="recent-list">${winners.map((winner) => `
                <div class="recent-row">
                  <span class="round-tag">第${winner.round}轮</span>
                  <span class="recent-name">${escapeHtml(winner.nickname)}</span>
                  <time class="recent-time">${formatDateTime(winner.drawnAt)}</time>
                </div>`).join("")}</div>`
            : '<div class="admin-empty">尚未产生中奖记录</div>'}
        </section>
      </div>`;
  }

  function renderAdminQrCode() {
    const publicBaseUrl = normalizePublicBaseUrl(state.settings.publicUrl);
    const entryUrl = activityEntryUrl();
    return `
      <div class="qr-layout">
        <section class="qr-poster" aria-label="活动二维码海报预览">
          <div class="qr-poster-brand">
            <img src="${siteImages.emblem}" alt="" data-fallback="法" data-fallback-class="qr-emblem-fallback">
            <div>
              <span>长治学院法律系</span>
              <strong>迎新年法学知识答题抽奖</strong>
            </div>
          </div>
          <div class="qr-code">${buildQrSvg(entryUrl)}</div>
          <h3>扫码进入答题</h3>
          <p>${escapeHtml(state.settings.subtitle)}</p>
          <span class="qr-poster-foot">完成全部题目即可进入现场抽奖池</span>
        </section>
        <section class="qr-editor">
          <div class="eyebrow">发布二维码</div>
          <h3>生成活动入口码</h3>
          <p>二维码会直接打开当前网站的用户答题首页。可下载 SVG 用于海报排版，或直接打印发布。</p>
          <form id="qr-form">
            <div class="field">
              <label for="public-url">网站公开地址</label>
              <input
                id="public-url"
                class="text-input"
                name="publicUrl"
                type="url"
                value="${escapeHtml(publicBaseUrl)}"
                placeholder="https://example.github.io/new/"
                required
              >
              <span class="field-help">修改后点击“更新二维码”，二维码内容会同步更新。</span>
            </div>
            <button class="btn btn-primary btn-block" type="submit">${icon("qr")}更新二维码</button>
          </form>
          <div class="qr-link-box">
            <span>二维码跳转地址</span>
            <strong>${escapeHtml(entryUrl)}</strong>
          </div>
          <div class="button-row qr-actions">
            <button class="btn btn-secondary" type="button" data-action="download-qr">${icon("download")}下载 SVG</button>
            <button class="btn btn-secondary" type="button" data-action="print-qr">${icon("fullscreen")}打印海报</button>
            <button class="btn btn-ghost" type="button" data-action="copy-link">${icon("copy")}复制链接</button>
          </div>
          <p class="qr-note">二维码由本机生成，不依赖第三方在线接口。现场打印时建议使用 5 厘米以上的二维码尺寸。</p>
        </section>
      </div>`;
  }

  function renderAdminSecurity() {
    return `
      <div class="overview-grid">
        <form id="password-form" class="overview-block">
          <h3>修改 Supabase 管理员密码</h3>
          <div class="field">
            <label for="new-password">新密码</label>
            <input id="new-password" class="text-input" type="password" name="newPassword" autocomplete="new-password" minlength="8" required>
            <span class="field-help">新密码至少 8 位，并同时包含字母和数字。</span>
          </div>
          <div class="field">
            <label for="confirm-password">确认新密码</label>
            <input id="confirm-password" class="text-input" type="password" name="confirmPassword" autocomplete="new-password" required>
          </div>
          <button class="btn btn-primary" type="submit">${icon("lock")}更新密码</button>
        </form>
        <section class="overview-block">
          <h3>活动链接</h3>
          <p class="field-help" style="font-size: 12px; line-height: 1.8;">将公开活动链接发送给参与者，或在大屏设备上打开现场抽奖页面。参与者和答题数据通过 Supabase 云端共享。</p>
          <div class="field">
            <label for="activity-link">当前活动地址</label>
            <input id="activity-link" class="text-input" readonly value="${escapeHtml(activityEntryUrl())}">
          </div>
          <div class="button-row">
            <button class="btn btn-secondary" type="button" data-action="copy-link">${icon("copy")}复制链接</button>
            <button class="btn btn-secondary" type="button" data-action="admin-tab" data-tab="qrcode">${icon("qr")}发布二维码</button>
            <a class="btn btn-ghost" href="#/home" target="_blank" rel="noopener">${icon("eye")}预览观众端</a>
          </div>
        </section>
      </div>`;
  }

  function renderAdminDashboard() {
    const panelContent = {
      overview: renderAdminOverview,
      settings: renderAdminSettings,
      questions: renderAdminQuestions,
      data: renderAdminData,
      qrcode: renderAdminQrCode,
      security: renderAdminSecurity
    }[ui.adminTab] || renderAdminOverview;

    main.innerHTML = `
      <section class="admin-page">
        <div class="admin-shell">
          <header class="admin-top">
            <div>
              <div class="eyebrow">活动管理台</div>
              <h1>${escapeHtml(state.settings.eventTitle)}</h1>
              <p>${escapeHtml(state.admin.displayName)} · ${state.settings.registrationOpen ? "答题开放中" : "答题已关闭"} · 每轮抽取 ${state.settings.lotteryCount} 人</p>
            </div>
            <div class="button-row">
              <a class="btn btn-secondary" href="#/screen">${icon("monitor")}现场大屏</a>
              <button class="btn btn-ghost" type="button" data-action="admin-logout">${icon("logout")}退出</button>
            </div>
          </header>
          <nav class="admin-tabs" aria-label="管理功能">
            ${adminTabButton("overview", "总览", "home")}
            ${adminTabButton("settings", "活动设置", "settings")}
            ${adminTabButton("questions", "题库管理", "list")}
            ${adminTabButton("data", "抽奖数据", "database")}
            ${adminTabButton("qrcode", "发布二维码", "qr")}
            ${adminTabButton("security", "安全与链接", "shield")}
          </nav>
          <section class="admin-panel">
            <div class="admin-panel-head">
              <div>
                <h2>${{ overview: "活动总览", settings: "活动设置", questions: "题库管理", data: "抽奖数据", qrcode: "发布二维码", security: "安全与链接" }[ui.adminTab]}</h2>
                <p>${{
                  overview: "查看活动状态并快速进入常用管理功能。",
                  settings: "调整活动名称、规则、题量、限时与抽奖人数。",
                  questions: "查看题目答案并控制本场启用范围。",
                  data: "核对现场名单、中奖结果并导出 CSV 文件。",
                  qrcode: "生成指向用户答题首页的活动二维码，并下载或打印发布。",
                  security: "更新本地管理密码并复制活动链接。"
                }[ui.adminTab]}</p>
              </div>
            </div>
            ${panelContent()}
          </section>
        </div>
      </section>`;
  }

  function renderAdmin() {
    if (!cloud.isAdmin) {
      document.title = "管理员登录 | 长治学院法律系";
      renderAdminLogin();
      return;
    }
    document.title = "活动管理台 | 长治学院法律系";
    renderAdminDashboard();
  }

  function render() {
    clearPageTimers();
    const route = routeName();
    const mobile = isMobileClient();
    document.body.classList.toggle("mobile-client", mobile);
    if (mobile && (route === "screen" || route === "admin")) {
      window.location.replace("#/home");
      return;
    }
    renderHeader(route);
    renderFooter();
    document.title = {
      home: "法学知识答题抽奖",
      quiz: "正在答题",
      result: "答题结果",
      screen: "现场抽奖大屏",
      admin: cloud.isAdmin ? "活动管理台" : "管理员登录"
    }[route] + " | 长治学院法律系";

    if (route === "home") {
      renderHome();
    } else if (route === "quiz") {
      renderQuiz();
      startQuizTimer();
    } else if (route === "result") {
      renderResult();
    } else if (route === "screen") {
      if (ui.screenMode !== "idle") {
        // Keep the current stage when moving between screen re-renders.
      }
      renderScreen();
      if (ui.screenMode === "rolling") startRollingTimer();
      startScreenPolling();
    } else if (route === "admin") {
      renderAdmin();
    } else {
      navigate("home");
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    main.focus({ preventScroll: true });
  }

  function startQuizTimer() {
    const timerElement = document.getElementById("quiz-timer");
    const interval = window.setInterval(() => {
      const attempt = state.currentAttempt;
      if (!attempt || !timerElement) {
        clearPageTimers();
        return;
      }
      const remaining = Math.max(0, new Date(attempt.deadlineAt).getTime() - Date.now());
      timerElement.classList.toggle("warning", remaining <= 60000);
      const text = timerElement.querySelector("span");
      if (text) text.textContent = formatCountdown(remaining);
      if (remaining <= 0) {
        clearPageTimers();
        submitQuiz(true);
      }
    }, 1000);
    addPageTimer(interval);
  }

  function startRollingTimer() {
    if (ui.screenMode !== "rolling") return;
    const eligible = eligibleParticipants();
    const count = Number(state.settings.lotteryCount) || 1;
    if (eligible.length < count) {
      ui.screenMode = "idle";
      return;
    }
    if (!ui.screenRollingWinner.length) {
      ui.screenRollingWinner = pickRandom(eligible, count);
    }
    const slots = document.querySelector(".rolling-slots");
    const interval = window.setInterval(() => {
      if (ui.screenMode !== "rolling" || !document.body.contains(slots)) {
        return;
      }
      const next = pickRandom(eligible, count);
      slots.innerHTML = next.map((person) => `
        <div class="rolling-person">
          ${avatarMarkup(person)}
          <strong>${escapeHtml(person.nickname)}</strong>
        </div>`).join("");
    }, 90);
    addPageTimer(interval);
  }

  function startScreenPolling() {
    if (!cloud.isAdmin) return;
    const interval = window.setInterval(async () => {
      if (routeName() !== "screen") return;
      try {
        await refreshAdminData();
        if (ui.screenMode !== "rolling") renderScreen();
      } catch (error) {
        // The next poll retries; the current screen should stay visible.
      }
    }, 3000);
    addPageTimer(interval);
  }

  async function startQuizFromHome() {
    if (!cloud.ready || cloud.loading || cloud.error) {
      showToast(cloud.error || "云端尚未连接，请稍后重试。", "error");
      return;
    }
    if (state.result) {
      navigate("result");
      return;
    }
    const nickname = state.user.nickname.trim();
    if (!nickname) {
      ui.profileError = true;
      ui.nicknameError = "";
      renderHome();
      const input = document.getElementById("nickname");
      if (input) input.focus();
      showToast("请先填写姓名或昵称。", "error");
      return;
    }
    ui.profileError = false;
    ui.nicknameError = "";
    ui.submitting = true;
    renderHome();
    try {
      const profileResult = await db.rpc("upsert_profile", {
        p_nickname: nickname,
        p_phone: state.user.phone.trim() || null,
        p_avatar_data: state.user.avatar || null
      });
      if (profileResult.error) throw profileResult.error;
      applyCloudProfile(Array.isArray(profileResult.data) ? profileResult.data[0] : profileResult.data);
      await refreshOwnData();
      if (state.result) {
        navigate("result");
        return;
      }
      if (state.currentAttempt) {
        navigate("quiz");
        return;
      }
      if (!state.settings.registrationOpen) {
        showToast("本场答题通道已关闭。", "error");
        return;
      }
      if (!state.settings.quizPublished) {
        showToast("本场题目尚未发布。", "error");
        return;
      }
      const available = activeQuestions();
      if (!available.length) {
        showToast("当前没有已启用题目。", "error");
        return;
      }
      const count = Math.min(Math.max(1, Number(state.settings.questionCount) || 1), available.length);
      const selected = pickRandom(available, count);
      state.currentAttempt = {
        id: `attempt-${Date.now()}`,
        startedAt: new Date().toISOString(),
        deadlineAt: new Date(Date.now() + Math.max(15, Number(state.settings.quizDurationSeconds) || 300) * 1000).toISOString(),
        questionIds: selected.map((question) => question.id),
        answers: {},
        currentIndex: 0
      };
      state.result = null;
      saveState();
      navigate("quiz");
    } catch (error) {
      if (isNicknameTakenError(error)) {
        ui.nicknameError = "该昵称已被使用";
        showToast("该昵称已被使用", "error");
      } else {
        showToast(supabaseErrorMessage(error, "参与信息保存失败，请稍后重试。"), "error");
      }
    } finally {
      ui.submitting = false;
      if (routeName() === "home") renderHome();
    }
  }

  function selectQuizOption(answer) {
    const attempt = state.currentAttempt;
    if (!attempt) return;
    const question = attempt.questionIds.map(questionById).filter(Boolean)[attempt.currentIndex];
    if (!question) return;
    attempt.answers[question.id] = answer;
    saveState();
    const buttons = main.querySelectorAll(".quiz-option");
    buttons.forEach((button) => {
      const selected = button.dataset.answer === answer;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-checked", selected ? "true" : "false");
    });
    const answeredCount = Object.keys(attempt.answers).filter((id) => attempt.questionIds.includes(id)).length;
    const progress = Math.round((answeredCount / attempt.questionIds.length) * 100);
    const progressBar = document.getElementById("quiz-progress");
    if (progressBar) progressBar.style.width = `${progress}%`;
    const help = main.querySelector(".quiz-help");
    if (help) help.textContent = `已作答 ${answeredCount} 题 · 提交后不可修改答案`;
  }

  function goQuizPrevious() {
    const attempt = state.currentAttempt;
    if (!attempt || attempt.currentIndex <= 0) return;
    attempt.currentIndex -= 1;
    saveState();
    clearPageTimers();
    renderQuiz();
    startQuizTimer();
  }

  async function goQuizNext() {
    const attempt = state.currentAttempt;
    if (!attempt) return;
    const question = attempt.questionIds.map(questionById).filter(Boolean)[attempt.currentIndex];
    if (!question || !attempt.answers[question.id]) {
      showToast("请先选择一个答案。", "error");
      return;
    }
    if (attempt.currentIndex >= attempt.questionIds.length - 1) {
      const unanswered = attempt.questionIds.length - Object.keys(attempt.answers).length;
      const confirmed = await confirmDialog({
        title: "确认提交答卷",
        message: unanswered > 0 ? `还有 ${unanswered} 道题未作答，提交后将直接判定。` : "提交后不可修改答案，确认提交答卷吗？",
        confirmText: "确认提交"
      });
      if (confirmed) await submitQuiz(false);
      return;
    }
    attempt.currentIndex += 1;
    saveState();
    clearPageTimers();
    renderQuiz();
    startQuizTimer();
  }

  async function submitQuiz(timedOut) {
    if (ui.submitting) return;
    const attempt = state.currentAttempt;
    if (!attempt) {
      navigate("home");
      return;
    }
    ui.submitting = true;
    clearPageTimers();
    const questions = attempt.questionIds.map(questionById).filter(Boolean);
    let score = 0;
    questions.forEach((question) => {
      if (attempt.answers[question.id] === question.correctAnswer) score += 1;
    });
    const isTimedOut = Boolean(timedOut) || Date.now() >= new Date(attempt.deadlineAt).getTime();
    const durationMs = Math.max(0, Date.now() - new Date(attempt.startedAt).getTime());
    try {
      let answerResult = await db
        .from("answers")
        .insert({
          user_id: cloud.userId,
          score,
          total: questions.length,
          duration_ms: durationMs,
          timed_out: isTimedOut,
          details: attempt.answers
        })
        .select("*")
        .single();

      if (answerResult.error && answerResult.error.code === "23505") {
        answerResult = await db
          .from("answers")
          .select("*")
          .eq("user_id", cloud.userId)
          .order("answered_at", { ascending: false })
          .limit(1)
          .single();
      }
      if (answerResult.error) throw answerResult.error;

      state.result = answerToResult(answerResult.data, cloud.profile);
      state.currentAttempt = null;
      saveState();
      await refreshPublicStats();
      ui.submitting = false;
      navigate("result");
    } catch (error) {
      ui.submitting = false;
      showToast(supabaseErrorMessage(error, "答卷提交失败，请稍后重试。"), "error");
      renderQuiz();
      startQuizTimer();
    }
  }

  async function handleAvatar(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("请选择图片文件。", "error");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showToast("图片不能超过 8MB。", "error");
      return;
    }
    try {
      const dataUrl = await compressImage(file);
      state.user.avatar = dataUrl;
      saveState();
      renderHome();
      document.getElementById("nickname").value = state.user.nickname;
      showToast("头像已更新。", "success");
    } catch (error) {
      showToast("头像处理失败，请换一张图片重试。", "error");
    }
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const image = new Image();
        image.onerror = reject;
        image.onload = () => {
          const maxSize = 240;
          const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
          const width = Math.max(1, Math.round(image.width * scale));
          const height = Math.max(1, Math.round(image.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext("2d");
          context.drawImage(image, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function startScreenDraw() {
    const eligible = eligibleParticipants();
    const count = Number(state.settings.lotteryCount) || 1;
    if (eligible.length < count) {
      showToast("可抽取人数不足。", "error");
      return;
    }
    ui.screenMode = "rolling";
    ui.screenRollingWinner = pickRandom(eligible, count);
    ui.screenCurrentWinners = [];
    renderScreen();
    startRollingTimer();
  }

  async function stopScreenDraw() {
    if (ui.screenMode !== "rolling") return;
    clearPageTimers();
    try {
      const count = Number(state.settings.lotteryCount) || 1;
      const { data, error } = await db.rpc("draw_winners", { p_count: count });
      if (error) throw error;
      const winners = Array.isArray(data) ? data : [];
      if (!winners.length) throw new Error("本轮没有产生中奖者");
      ui.screenCurrentWinners = winners.map((winner) => ({
        participantId: winner.id,
        nickname: winner.nickname,
        avatar: winner.avatar_data || "",
        round: winner.winner_round
      }));
      await refreshAdminData();
      ui.screenMode = "result";
      renderScreen();
    } catch (error) {
      ui.screenMode = "idle";
      ui.screenCurrentWinners = [];
      ui.screenRollingWinner = [];
      showToast(
        /NOT_ENOUGH_ELIGIBLE/.test(String(error.message))
          ? "可抽取人数不足，请先让更多参与者完成答题。"
          : supabaseErrorMessage(error, "云端抽奖失败，请稍后重试。"),
        "error"
      );
      renderScreen();
    }
  }

  async function continueScreenRound() {
    try {
      await refreshAdminData();
    } catch (error) {
      showToast(supabaseErrorMessage(error, "刷新参与名单失败。"), "error");
    }
    ui.screenDismissedRound = Math.max(ui.screenDismissedRound, state.nextRound - 1);
    ui.screenMode = "idle";
    ui.screenCurrentWinners = [];
    ui.screenRollingWinner = [];
    renderScreen();
  }

  function exportCsv(type) {
    const sanitize = (value) => {
      const text = String(value == null ? "" : value);
      return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
    };
    let filename = "";
    let headers = [];
    let rows = [];
    if (type === "winners") {
      filename = "中奖记录.csv";
      headers = ["轮次", "姓名", "抽奖时间"];
      rows = state.winners.map((winner) => [winner.round, winner.nickname, formatDateTime(winner.drawnAt)]);
    } else {
      filename = "参与者名单.csv";
      headers = ["姓名", "手机号", "参与时间", "答对题数", "总题数", "是否中奖", "中奖轮次"];
      rows = cloud.allUsers.map((person) => {
        const answer = Array.isArray(person.answers) ? person.answers[0] : null;
        return [
        person.nickname,
        person.phone || "",
        formatDateTime(person.joined_at),
        answer ? answer.score : "",
        answer ? answer.total : "",
        person.is_winner ? "是" : "否",
        person.winner_round || ""
        ];
      });
    }
    const csv = `\ufeff${[headers, ...rows].map((row) => row.map(sanitize).join(",")).join("\r\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`已导出${filename}。`, "success");
  }

  async function logoutAdmin() {
    const confirmed = await confirmDialog({
      title: "退出管理端",
      message: "确认退出当前管理员账号吗？",
      confirmText: "退出"
    });
    if (!confirmed) return;
    await db.auth.signOut();
    cloud.isAdmin = false;
    cloud.user = null;
    cloud.userId = "";
    cloud.allUsers = [];
    state.participants = [];
    state.winners = [];
    state.nextRound = 1;
    ui.screenMode = "idle";
    ui.screenCurrentWinners = [];
    ui.adminTab = "overview";
    try {
      await ensureCloudAuth();
      await refreshOwnData();
    } catch (error) {
      cloud.error = supabaseErrorMessage(error, "退出后匿名身份初始化失败");
    }
    navigate("home");
  }

  async function clearWinners() {
    const confirmed = await confirmDialog({
      title: "重置中奖状态",
      message: "所有参与者的中奖状态将被清除，之后可以重新进行多轮抽奖。",
      confirmText: "确认重置",
      danger: true
    });
    if (!confirmed) return;
    try {
      const { error } = await db.rpc("reset_winners");
      if (error) throw error;
      await refreshAdminData();
      ui.screenMode = "idle";
      ui.screenCurrentWinners = [];
      renderAdmin();
      showToast("中奖状态已重置。", "success");
    } catch (error) {
      showToast(supabaseErrorMessage(error, "重置中奖状态失败。"), "error");
    }
  }

  function updateSettings(form) {
    const data = new FormData(form);
    const availableCount = activeQuestions().length;
    const questionCount = clampInteger(data.get("questionCount"), 1, Math.max(1, availableCount), 10);
    const durationMinutes = Math.min(60, Math.max(1, Math.round(Number(data.get("quizDurationMinutes")) || 5)));
    const lotteryCount = clampInteger(data.get("lotteryCount"), 1, 3, 1);
    const rules = String(data.get("rules") || "")
      .split(/\r?\n/)
      .map((rule) => rule.trim())
      .filter(Boolean);
    state.settings = {
      ...state.settings,
      eventTitle: String(data.get("eventTitle") || "").trim() || "法学知识答题抽奖",
      subtitle: String(data.get("subtitle") || "").trim() || "学法学知识 · 赢新年好运",
      questionCount,
      quizDurationSeconds: Math.round(durationMinutes * 60),
      lotteryCount,
      registrationOpen: data.get("registrationOpen") === "on",
      quizPublished: data.get("quizPublished") === "on",
      allowRepeatWinners: false,
      rules: rules.length ? rules : DEFAULT_RULES.slice()
    };
    state.admin.displayName = String(data.get("displayName") || "").trim() || "现场管理员";
    saveState();
    renderAdmin();
    showToast("活动设置已保存。", "success");
  }

  function updateQrSettings(form) {
    const data = new FormData(form);
    const raw = String(data.get("publicUrl") || "").trim();
    try {
      const url = new URL(raw);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error("Unsupported protocol");
    } catch (error) {
      showToast("请输入完整的 http:// 或 https:// 活动地址。", "error");
      return;
    }
    state.settings.publicUrl = normalizePublicBaseUrl(raw);
    saveState();
    renderAdmin();
    showToast("二维码与活动链接已更新。", "success");
  }

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch (error) {
      const input = document.createElement("textarea");
      input.value = value;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
  }

  function downloadQrSvg() {
    const svg = main.querySelector(".qr-code svg");
    if (!svg) {
      showToast("当前没有可下载的二维码。", "error");
      return;
    }
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const content = `<?xml version="1.0" encoding="UTF-8"?>\n${clone.outerHTML}`;
    const blob = new Blob([content], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "法学知识答题抽奖-活动二维码.svg";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("二维码 SVG 已下载。", "success");
  }

  function printQrPoster() {
    if (!main.querySelector(".qr-poster")) {
      showToast("当前没有可打印的二维码海报。", "error");
      return;
    }
    document.body.classList.add("printing-qr");
    const cleanup = () => document.body.classList.remove("printing-qr");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    window.setTimeout(cleanup, 1500);
  }

  async function updatePassword(form) {
    const data = new FormData(form);
    const next = String(data.get("newPassword") || "");
    const confirm = String(data.get("confirmPassword") || "");
    if (next.length < 8 || !/[A-Za-z]/.test(next) || !/\d/.test(next)) {
      showToast("新密码至少 8 位，并同时包含字母和数字。", "error");
      return;
    }
    if (next !== confirm) {
      showToast("两次输入的新密码不一致。", "error");
      return;
    }
    const { error } = await db.auth.updateUser({ password: next });
    if (error) {
      showToast(supabaseErrorMessage(error, "密码更新失败。"), "error");
      return;
    }
    form.reset();
    showToast("Supabase 管理员密码已更新。", "success");
  }

  function filterQuestionRows() {
    const query = ui.questionSearch.trim();
    main.querySelectorAll(".question-row").forEach((row) => {
      const text = row.textContent || "";
      const questionId = row.querySelector("[data-question-id]")?.dataset.questionId || "";
      const question = questionById(questionId);
      const typeMatches = ui.questionType === "all" || (question && question.type === ui.questionType);
      row.hidden = (query && !text.includes(query)) || !typeMatches;
    });
  }

  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.dataset.fallback) return;
    const fallback = document.createElement("span");
    fallback.className = `${image.dataset.fallbackClass || "image-fallback"} image-fallback`;
    fallback.textContent = image.dataset.fallback;
    if (image.id) fallback.id = image.id;
    if (image.hasAttribute("data-avatar-initial")) {
      fallback.setAttribute("data-avatar-initial", "");
    }
    image.replaceWith(fallback);
  }, true);

  document.addEventListener("click", async (event) => {
    const actionTarget = event.target.closest("[data-action]");
    if (!actionTarget) return;
    const action = actionTarget.dataset.action;
    if (action === "select-option") {
      selectQuizOption(actionTarget.dataset.answer || "");
    } else if (action === "quiz-prev") {
      goQuizPrevious();
    } else if (action === "quiz-next") {
      await goQuizNext();
    } else if (action === "admin-tab") {
      ui.adminTab = actionTarget.dataset.tab || "overview";
      renderAdmin();
    } else if (action === "toggle-question") {
      const id = actionTarget.dataset.questionId;
      if (!id) return;
      if (state.disabledQuestions.includes(id)) {
        state.disabledQuestions = state.disabledQuestions.filter((questionId) => questionId !== id);
      } else {
        state.disabledQuestions.push(id);
      }
      saveState();
      renderAdmin();
    } else if (action === "screen-start") {
      startScreenDraw();
    } else if (action === "screen-stop") {
      await stopScreenDraw();
    } else if (action === "screen-continue") {
      await continueScreenRound();
    } else if (action === "export-pool") {
      exportCsv("pool");
    } else if (action === "export-winners") {
      exportCsv("winners");
    } else if (action === "refresh-cloud") {
      try {
        await refreshAdminData();
        renderAdmin();
        showToast("云端数据已刷新。", "success");
      } catch (error) {
        showToast(supabaseErrorMessage(error, "刷新云端数据失败。"), "error");
      }
    } else if (action === "retry-cloud") {
      cloud.loading = true;
      cloud.error = "";
      render();
      try {
        await ensureCloudAuth();
        await refreshCloudData();
        cloud.ready = true;
        render();
        showToast("云端连接已恢复。", "success");
      } catch (error) {
        cloud.error = supabaseErrorMessage(error, "云端数据加载失败");
        render();
        showToast(cloud.error, "error");
      } finally {
        cloud.loading = false;
        render();
      }
    } else if (action === "clear-winners") {
      await clearWinners();
    } else if (action === "admin-logout") {
      await logoutAdmin();
    } else if (action === "copy-link") {
      await copyText(activityEntryUrl());
      showToast("活动链接已复制。", "success");
    } else if (action === "download-qr") {
      downloadQrSvg();
    } else if (action === "print-qr") {
      printQrPoster();
    } else if (action === "fullscreen") {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {
          showToast("当前浏览器不支持全屏显示。", "error");
        });
      } else {
        document.exitFullscreen?.();
      }
    }
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.dataset.action === "nickname-input") {
      state.user.nickname = target.value.slice(0, 20);
      const initial = main.querySelector("[data-avatar-initial]");
      if (initial) initial.textContent = getInitial(state.user.nickname);
      if (ui.profileError && state.user.nickname.trim()) {
        ui.profileError = false;
        target.classList.remove("input-error");
      }
      if (ui.nicknameError) {
        ui.nicknameError = "";
        target.classList.remove("input-error");
        const help = target.parentElement.querySelector(".field-help");
        if (help) help.remove();
      }
    } else if (target.dataset.action === "phone-input") {
      state.user.phone = target.value.slice(0, 30);
    } else if (target.dataset.action === "filter-questions") {
      ui.questionSearch = target.value;
      filterQuestionRows();
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.id === "avatar-input") {
      handleAvatar(target.files && target.files[0]);
    } else if (target.dataset.action === "filter-question-type") {
      ui.questionType = target.value;
      filterQuestionRows();
    }
  });

  document.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.target;
    if (form.id === "profile-form") {
      const nicknameInput = form.querySelector('[name="nickname"]');
      const phoneInput = form.querySelector('[name="phone"]');
      state.user.nickname = String(nicknameInput.value || "").trim().slice(0, 20);
      state.user.phone = String(phoneInput && phoneInput.value || "").trim().slice(0, 30);
      saveState();
      await startQuizFromHome();
    } else if (form.id === "admin-login-form") {
      const data = new FormData(form);
      const password = String(data.get("password") || "");
      ui.loginError = "";
      const loginResult = await db.auth.signInWithPassword({
        email: SUPABASE_ADMIN_EMAIL,
        password
      });
      if (loginResult.error) {
        ui.loginError = supabaseErrorMessage(loginResult.error, "管理员密码不正确。");
        renderAdminLogin();
        return;
      }
      cloud.user = loginResult.data.user;
      cloud.userId = cloud.user.id;
      cloud.isAdmin = Boolean(
        (cloud.user.app_metadata && cloud.user.app_metadata.role === "admin")
        || String(cloud.user.email || "").toLowerCase() === SUPABASE_ADMIN_EMAIL.toLowerCase()
      );
      if (!cloud.isAdmin) {
        await db.auth.signOut();
        ui.loginError = "该账号尚未设置 app_metadata.role = admin。";
        renderAdminLogin();
        return;
      }
      try {
        await refreshAdminData();
        cloud.ready = true;
        if (routeName() === "screen") {
          renderScreen();
          startScreenPolling();
        } else {
          renderAdmin();
        }
        showToast("已连接到 Supabase 管理端。", "success");
      } catch (error) {
        ui.loginError = supabaseErrorMessage(error, "管理员数据加载失败。");
        renderAdminLogin();
      }
    } else if (form.id === "settings-form") {
      updateSettings(form);
    } else if (form.id === "qr-form") {
      updateQrSettings(form);
    } else if (form.id === "password-form") {
      await updatePassword(form);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (routeName() !== "quiz") return;
    if (/^[1-6]$/.test(event.key)) {
      const index = Number(event.key) - 1;
      const button = main.querySelectorAll(".quiz-option")[index];
      if (button) button.click();
    } else if (event.key === "ArrowLeft") {
      const button = main.querySelector('[data-action="quiz-prev"]');
      if (button && !button.disabled) button.click();
    } else if (event.key === "ArrowRight") {
      const button = main.querySelector('[data-action="quiz-next"]');
      if (button && !button.disabled) button.click();
    }
  });

  window.addEventListener("hashchange", () => {
    const route = routeName();
    if (route !== "screen" && ui.screenMode === "rolling") {
      clearPageTimers();
      ui.screenMode = "idle";
      ui.screenRollingWinner = [];
    }
    render();
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    state = loadState();
    if (routeName() === "screen") renderScreen();
    if (routeName() === "admin") renderAdmin();
  });

  window.addEventListener("resize", () => {
    const nextMobileMode = isMobileClient();
    if (nextMobileMode !== lastMobileMode) {
      lastMobileMode = nextMobileMode;
      render();
    }
  });

  bootstrapCloud();
})();
