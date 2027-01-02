/* =========================================================
   期末刷题室 · 思想道德与法治 / 中国近现代史纲要 / 大学英语
   纯原生 JS，无第三方依赖；各门课的进度分别保存在浏览器 localStorage
   ========================================================= */
(function () {
  "use strict";

  const BUNDLES = window.SUBJECT_BUNDLES || {};
  const SUBJECT_IDS = Object.keys(BUNDLES);
  const htmlEl = document.documentElement;
  const SUBJECT = BUNDLES[htmlEl.getAttribute("data-subject")] || BUNDLES[SUBJECT_IDS[0]];
  const DATA = SUBJECT;
  const { questions, chapters, chapterMap, byId, subjective, subjById, meta } = DATA;
  const IS_EN = SUBJECT.lang === "en";
  const TOTAL = questions.length;
  const SUBJ_TOTAL = subjective.length;
  const STORAGE_KEY = SUBJECT.storageKey;
  const CHAPTER_WORD = SUBJECT.chapterWord || "章节";
  const CHAPTER_ONE = IS_EN ? "单元" : "章";
  const CHAPTER_UNIT = SUBJECT.chapterUnit || "章";
  const SUBJ_KIND_ORDER = ["简答", "论述", "材料分析", "汉译英"];
  const SUBJ_KINDS = SUBJ_KIND_ORDER.filter((k) => subjective.some((s) => s.kind === k));
  const subjKindText = SUBJ_KINDS.length > 1
    ? SUBJ_KINDS.slice(0, -1).join("、") + "与" + SUBJ_KINDS[SUBJ_KINDS.length - 1]
    : SUBJ_KINDS[0] || "";
  const SUBJ_KIND_BRIEF = { "简答": "简答", "论述": "论述", "材料分析": "材料", "汉译英": "翻译" };
  const subjKindStat = SUBJ_KINDS.map((k) => SUBJ_KIND_BRIEF[k] + " " + subjective.filter((s) => s.kind === k).length).join(" · ");

  /* ---------------- 图标 ---------------- */
  const ICON_PATHS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    shuffle: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    rotate: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-3-2-6-5-8 .3 2-.5 3.5-2 4.5C12.5 8 11 5 8 3c.3 4-3 6-3 11 0 4.4 3 8 7 8Z"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    alert: '<path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    chevronDown: '<polyline points="6 9 12 15 18 9"/>',
    chevronUp: '<polyline points="18 15 12 9 6 15"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><polyline points="9 12 11 14 15 10"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/><polyline points="12 7 12 12 16 14"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><polyline points="8 12 11 15 16 9"/>',
    spark: '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2Z"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3.5 8 10 8a9.7 9.7 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/>'
  };

  function icon(name, size) {
    const s = size || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON_PATHS[name] || "") + "</svg>";
  }

  /* ---------------- 基础工具 ---------------- */
  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastRoot = document.getElementById("toast-root");

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  function formatInline(text) {
    return escapeHtml(text).replace(/\n/g, "<br>");
  }

  function truncate(text, max) {
    const plain = String(text == null ? "" : text).replace(/\s+/g, " ").trim();
    return plain.length > max ? plain.slice(0, max) + "…" : plain;
  }

  const pad2 = (n) => String(n).padStart(2, "0");
  const dateKey = (d) => {
    const x = d || new Date();
    return x.getFullYear() + "-" + pad2(x.getMonth() + 1) + "-" + pad2(x.getDate());
  };
  function addDays(base, n) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    d.setDate(d.getDate() + n);
    return d;
  }
  const WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

  function formatDateTime(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    const now = new Date();
    const hm = pad2(d.getHours()) + ":" + pad2(d.getMinutes());
    if (dateKey(d) === dateKey(now)) return "今天 " + hm;
    if (dateKey(d) === dateKey(addDays(now, -1))) return "昨天 " + hm;
    return (d.getMonth() + 1) + " 月 " + d.getDate() + " 日 " + hm;
  }

  function formatDuration(ms) {
    const sec = Math.max(1, Math.round((ms || 0) / 1000));
    if (sec < 60) return sec + " 秒";
    const min = Math.floor(sec / 60);
    if (min < 60) return min + " 分 " + (sec % 60) + " 秒";
    return Math.floor(min / 60) + " 小时 " + (min % 60) + " 分";
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return "夜深了";
    if (h < 11) return "早上好";
    if (h < 14) return "中午好";
    if (h < 18) return "下午好";
    return "晚上好";
  }

  function chapterLabel(id) {
    const ch = chapterMap[id];
    return ch ? ch.label + " · " + ch.name : "第 " + id + " 章";
  }

  function chapterBadge(id) {
    const ch = chapterMap[id];
    if (!ch) return "第 " + id + " 章";
    return ch.short === ch.label ? ch.label : ch.label + " · " + ch.short;
  }

  const TYPE_MAP = {};
  (SUBJECT.types || []).forEach(function (t) { TYPE_MAP[t.key] = t; });

  function typeLabel(type) {
    if (type === "all") return "全部题型";
    if (TYPE_MAP[type]) return TYPE_MAP[type].label;
    return type === "single" ? "单选题" : type === "multi" ? "多选题" : "全部题型";
  }

  function isSingleAnswer(q) {
    return !!(q && q.answers && q.answers.length === 1);
  }

  function letterOf(idx) {
    return "ABCDEFGHIJKLMNO"[idx] || "?";
  }

  function isCloze(q) {
    return !!(q && q.type === "cloze" && q.passageId && SUBJECT.cloze && SUBJECT.cloze[q.passageId]);
  }

  function clozeBlankCount(q) {
    if (!isCloze(q)) return 0;
    if (q.blankCount) return q.blankCount;
    const m = SUBJECT.cloze[q.passageId].paragraphs.join(" ").match(/\{\{\d+\}\}/g);
    return m ? m.length : 0;
  }

  function isListenGroup(q) {
    return !!(q && q.type === "listening" && Array.isArray(q.subQuestions) && q.subQuestions.length);
  }

  function listenCount(q) {
    return isListenGroup(q) ? q.subQuestions.length : 0;
  }

  function questionTitle(q) {
    if (isCloze(q)) return "选词填空 · " + SUBJECT.cloze[q.passageId].title;
    if (isListenGroup(q)) {
      const a = SUBJECT.audios && SUBJECT.audios[q.audioId];
      return a ? "听力 · " + a.kind + " · " + a.title : "听力";
    }
    return truncate(q.stem, 64);
  }

  /* ---------------- 本地存储 ---------------- */
  let storageAvailable = true;
  try {
    const testKey = "__" + STORAGE_KEY + "_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
  } catch (err) {
    storageAvailable = false;
  }

  function defaultState() {
    return {
      records: {},
      subjective: {},
      activity: {},
      lastSession: null,
      lastSummary: null,
      settings: { shuffleOptions: true },
      createdAt: Date.now()
    };
  }

  function loadState() {
    const base = defaultState();
    if (!storageAvailable) return base;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return base;
      const state = Object.assign(base, parsed);
      state.records = parsed.records && typeof parsed.records === "object" ? parsed.records : {};
      state.subjective = parsed.subjective && typeof parsed.subjective === "object" ? parsed.subjective : {};
      state.activity = parsed.activity && typeof parsed.activity === "object" ? parsed.activity : {};
      state.settings = Object.assign({ shuffleOptions: true }, parsed.settings || {});
      Object.keys(state.records).forEach((id) => {
        if (!byId[id]) delete state.records[id];
      });
      Object.keys(state.subjective).forEach((id) => {
        if (!subjById[id]) delete state.subjective[id];
      });
      if (state.lastSummary && Array.isArray(state.lastSummary.wrongIds) && state.lastSummary.wrongIds.some((id) => !byId[id])) {
        state.lastSummary = null;
      }
      if (state.lastSummary) {
        const staleReview = (list) => Array.isArray(list) && list.some((item) => !item || !byId[item.id]);
        if (staleReview(state.lastSummary.clozeReview) || staleReview(state.lastSummary.listenReview)) {
          state.lastSummary = null;
        }
      }
      return state;
    } catch (err) {
      return base;
    }
  }

  let state = loadState();

  function saveState() {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      storageAvailable = false;
    }
  }

  let session = null;

  const ui = {
    route: "home",
    setup: {
      mode: "seq",
      type: "all",
      chapter: null,
      count: "all",
      shuffleOptions: state.settings.shuffleOptions !== false
    },
    wrongTab: "pending",
    wrongType: "all",
    expandedWrong: {},
    subjKind: "all",
    subjChapter: null,
    subjStatus: "all",
    expandedSubj: {},
    scriptOpen: {},
    showRef: {},
    transDrafts: {},
    clozeActive: {},
    listenActive: {},
    ttsRate: 1,
    modal: null
  };

  /* ---------------- 统计 ---------------- */
  function getStats() {
    let seen = 0, mastered = 0, correct = 0, wrongAttempts = 0, pending = 0, wrongTotal = 0;
    questions.forEach((q) => {
      const r = state.records[q.id];
      if (!r || !r.seen) return;
      seen++;
      if (r.lastCorrect) mastered++;
      correct += r.correctCount || 0;
      wrongAttempts += r.wrongCount || 0;
      if (r.inWrongBook) {
        wrongTotal++;
        if (!r.wrongMastered) pending++;
      }
    });
    const attempts = correct + wrongAttempts;
    const accuracy = attempts ? Math.round((correct / attempts) * 100) : 0;
    const todayCount = state.activity[dateKey()] || 0;

    let cursor = new Date();
    if (!state.activity[dateKey(cursor)]) cursor = addDays(cursor, -1);
    let streak = 0;
    let guard = 0;
    while (state.activity[dateKey(cursor)] > 0 && guard < 3660) {
      streak++;
      cursor = addDays(cursor, -1);
      guard++;
    }

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(new Date(), -i);
      days.push({
        key: dateKey(d),
        label: i === 0 ? "今天" : WEEKDAYS[d.getDay()],
        count: state.activity[dateKey(d)] || 0,
        isToday: i === 0
      });
    }
    return { seen, mastered, correct, wrongAttempts, attempts, accuracy, pending, wrongTotal, todayCount, streak, days };
  }

  function isSubjMastered(id) {
    return !!(state.subjective[id] && state.subjective[id].mastered);
  }

  function getSubjStats() {
    let mastered = 0;
    subjective.forEach((s) => { if (isSubjMastered(s.id)) mastered++; });
    return { total: SUBJ_TOTAL, mastered, pending: SUBJ_TOTAL - mastered };
  }

  function getResumeInfo() {
    const s = state.lastSession;
    if (!s || !Array.isArray(s.ids) || !s.ids.length) return null;
    if (s.ids.some((id) => !byId[id])) return null;
    const idx = Math.min(Math.max(0, Number(s.index) || 0), s.ids.length - 1);
    return {
      label: s.label || "练习",
      index: idx,
      total: s.ids.length,
      answered: Object.keys(s.results || {}).length
    };
  }

  function scopeText(cfg) {
    const ch = (cfg.chapter === null || cfg.chapter === undefined || cfg.chapter === "") ? "全部" + CHAPTER_WORD : chapterLabel(Number(cfg.chapter));
    return typeLabel(cfg.type) + " · " + ch;
  }

  /* ---------------- 练习会话 ---------------- */
  function buildPool(cfg) {
    if (cfg.mode === "wrong") {
      return questions.filter((q) => {
        const r = state.records[q.id];
        return !!(r && r.inWrongBook && !r.wrongMastered);
      });
    }
    const noChapter = cfg.chapter === null || cfg.chapter === undefined || cfg.chapter === "";
    return questions.filter((q) => {
      return (cfg.type === "all" || q.type === cfg.type) && (noChapter || q.chapter === Number(cfg.chapter));
    });
  }

  function restoreSession() {
    const s = state.lastSession;
    if (!s || !Array.isArray(s.ids) || !s.ids.length || s.ids.some((id) => !byId[id])) {
      state.lastSession = null;
      session = null;
      saveState();
      return false;
    }
    if (!s.results || typeof s.results !== "object") s.results = {};
    if (!s.orders || typeof s.orders !== "object") s.orders = {};
    if (!s.drafts || typeof s.drafts !== "object") s.drafts = {};
    if (!s.config || typeof s.config !== "object") s.config = { mode: "seq", type: "all", chapter: null, count: "all", shuffleOptions: false };
    if (s.config.chapter === undefined) s.config.chapter = null;
    if (!Number.isInteger(s.index) || s.index < 0 || s.index >= s.ids.length) s.index = 0;
    session = s;
    return true;
  }

  function startNewSession(cfg, opts) {
    opts = opts || {};
    let ids;
    if (opts.ids) {
      ids = opts.ids.slice();
    } else {
      const poolIds = buildPool(cfg).map((q) => q.id);
      if (cfg.mode === "random" || cfg.mode === "wrong") ids = shuffle(poolIds);
      else ids = poolIds;
      if (cfg.mode !== "wrong" && cfg.count !== "all") ids = ids.slice(0, Number(cfg.count));
    }
    if (!ids.length) {
      showToast("当前范围内没有可练习的题目", "warn");
      return false;
    }
    const labels = { seq: "顺序练习", random: "随机练习", wrong: "错题复习", single: "单题练习" };
    session = {
      ids: ids,
      index: 0,
      results: {},
      orders: {},
      drafts: {},
      config: Object.assign({}, cfg),
      label: opts.label || labels[cfg.mode] || "练习",
      startedAt: Date.now()
    };
    state.lastSession = session;
    saveState();
    if (ui.route === "quiz") render();
    else navigate("quiz");
    return true;
  }

  function resumeSession() {
    if (restoreSession()) {
      navigate("quiz");
    } else {
      showToast("上次的练习已失效，请重新开始", "warn");
      render();
    }
  }

  function discardSession() {
    state.lastSession = null;
    session = null;
    saveState();
    closeModal();
    showToast("已放弃上次练习");
    render({ keepScroll: true });
  }

  function quickStart() {
    if (getResumeInfo()) resumeSession();
    else navigate("practice");
  }

  function quickRandom() {
    const cfg = { mode: "random", type: "all", chapter: null, count: 20, shuffleOptions: true };
    ui.setup = Object.assign({}, cfg);
    state.settings.shuffleOptions = true;
    saveState();
    startNewSession(cfg);
  }

  function practiceChapter(chapterId) {
    ui.setup = {
      mode: "seq",
      type: "all",
      chapter: Number(chapterId),
      count: "all",
      shuffleOptions: state.settings.shuffleOptions !== false
    };
    navigate("practice");
  }

  function startFromSetup() {
    const cfg = {
      mode: ui.setup.mode,
      type: ui.setup.type,
      chapter: (ui.setup.chapter === null || ui.setup.chapter === "" || ui.setup.chapter === undefined) ? null : Number(ui.setup.chapter),
      count: ui.setup.count === "all" ? "all" : Number(ui.setup.count),
      shuffleOptions: !!ui.setup.shuffleOptions
    };
    if (!buildPool(cfg).length) {
      showToast("当前范围内没有题目，换个条件试试", "warn");
      return;
    }
    state.settings.shuffleOptions = cfg.shuffleOptions;
    saveState();
    startNewSession(cfg);
  }

  function practiceOne(qid) {
    const q = byId[qid];
    if (!q) return;
    const cfg = {
      mode: "single",
      type: q.type,
      chapter: q.chapter,
      count: "all",
      shuffleOptions: state.settings.shuffleOptions !== false
    };
    startNewSession(cfg, { ids: [qid], label: "单题练习" });
  }

  function reviewWrong() {
    const pending = buildPool({ mode: "wrong" }).map((q) => q.id);
    if (!pending.length) {
      showToast("待复习的错题已经清空，去刷题吧", "success");
      return;
    }
    startNewSession(
      { mode: "wrong", type: "all", chapter: null, count: "all", shuffleOptions: state.settings.shuffleOptions !== false },
      { label: "错题复习" }
    );
  }

  function currentQuestion() {
    return session ? byId[session.ids[session.index]] : null;
  }

  function getOrder(q) {
    if (!session.orders) session.orders = {};
    const cached = session.orders[q.id];
    if (Array.isArray(cached) && cached.length === q.options.length) return cached;
    let order = q.options.map((_, i) => i);
    if (session.config.shuffleOptions && !q.noShuffle) {
      const pinned = order.filter((i) => /^以上/.test(q.options[i]));
      const movable = order.filter((i) => !/^以上/.test(q.options[i]));
      order = shuffle(movable).concat(pinned);
    }
    session.orders[q.id] = order;
    saveState();
    return order;
  }

  function getSubOrder(q, si) {
    if (!session.orders) session.orders = {};
    const opts = q.subQuestions[si].options;
    const key = q.id + ":" + si;
    const cached = session.orders[key];
    if (Array.isArray(cached) && cached.length === opts.length) return cached;
    let order = opts.map((_, i) => i);
    if (session.config.shuffleOptions && !q.noShuffle) {
      const pinned = order.filter((i) => /^以上/.test(opts[i]));
      const movable = order.filter((i) => !/^以上/.test(opts[i]));
      order = shuffle(movable).concat(pinned);
    }
    session.orders[key] = order;
    saveState();
    return order;
  }

  function subOrderFor(q, si) {
    const opts = q.subQuestions[si].options;
    const cached = session && session.orders ? session.orders[q.id + ":" + si] : null;
    if (Array.isArray(cached) && cached.length === opts.length) return cached;
    return opts.map(function (_, i) { return i; });
  }

  function recordAnswer(q, answer, correct) {
    const rec = state.records[q.id] || {
      seen: false, correctCount: 0, wrongCount: 0, lastCorrect: false,
      inWrongBook: false, wrongMastered: false
    };
    rec.correctCount = rec.correctCount || 0;
    rec.wrongCount = rec.wrongCount || 0;
    const wasPendingWrong = !!(rec.inWrongBook && !rec.wrongMastered);
    rec.seen = true;
    if (correct) {
      rec.correctCount++;
      rec.lastCorrect = true;
      if (rec.inWrongBook) rec.wrongMastered = true;
    } else {
      rec.wrongCount++;
      rec.lastCorrect = false;
      rec.inWrongBook = true;
      rec.wrongMastered = false;
    }
    rec.lastAnswer = answer;
    rec.lastAt = Date.now();
    state.records[q.id] = rec;
    const key = dateKey();
    state.activity[key] = (state.activity[key] || 0) + 1;
    return { justMastered: correct && wasPendingWrong };
  }

  function answerSingle(origIdx) {
    if (!session) return;
    const q = currentQuestion();
    if (!q || !isSingleAnswer(q) || session.results[q.id]) return;
    if (origIdx < 0 || origIdx >= q.options.length) return;
    stopTTS();
    const correct = origIdx === q.answers[0];
    const meta = recordAnswer(q, { kind: "single", chosenIndex: origIdx }, correct);
    session.results[q.id] = { correct: correct, chosenIndex: origIdx, justMastered: meta.justMastered, at: Date.now() };
    saveState();
    render({ keepScroll: true, feedback: true });
  }

  function toggleMulti(origIdx) {
    if (!session) return;
    const q = currentQuestion();
    if (!q || q.type !== "multi" || session.results[q.id]) return;
    if (origIdx < 0 || origIdx >= q.options.length) return;
    if (!session.drafts) session.drafts = {};
    const draft = Array.isArray(session.drafts[q.id]) ? session.drafts[q.id].slice() : [];
    const pos = draft.indexOf(origIdx);
    if (pos >= 0) draft.splice(pos, 1);
    else draft.push(origIdx);
    draft.sort((a, b) => a - b);
    session.drafts[q.id] = draft;
    saveState();
    render({ keepScroll: true });
  }

  function submitMulti() {
    if (!session) return;
    const q = currentQuestion();
    if (!q || q.type !== "multi" || session.results[q.id]) return;
    const draft = Array.isArray(session.drafts[q.id]) ? session.drafts[q.id].slice().sort((a, b) => a - b) : [];
    if (!draft.length) {
      showToast("请至少选择一项再提交", "warn");
      return;
    }
    const correct = draft.length === q.answers.length && draft.every((v, i) => v === q.answers[i]);
    const meta = recordAnswer(q, { kind: "multi", chosen: draft }, correct);
    session.results[q.id] = { correct: correct, chosen: draft, justMastered: meta.justMastered, at: Date.now() };
    saveState();
    render({ keepScroll: true, feedback: true });
  }

  /* ---- 选词填空：整篇为一题，逐空把词填进短文，填满 10 空后统一提交 ---- */
  function clozeDraft(q) {
    const n = clozeBlankCount(q);
    const arr = session && session.drafts && Array.isArray(session.drafts[q.id]) ? session.drafts[q.id].slice(0, n) : [];
    while (arr.length < n) arr.push(null);
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== null && (typeof arr[i] !== "number" || arr[i] < 0 || arr[i] >= q.options.length)) arr[i] = null;
    }
    return arr;
  }

  function activeClozeBlank(q, draft) {
    const n = clozeBlankCount(q);
    const d = draft || clozeDraft(q);
    let a = ui.clozeActive[q.id];
    if (typeof a !== "number" || a < 0 || a >= n) a = -1;
    if (a >= 0 && d[a] !== null) {
      const firstEmpty = d.indexOf(null);
      if (firstEmpty >= 0) a = firstEmpty;
    }
    if (a < 0) {
      const firstEmpty = d.indexOf(null);
      a = firstEmpty >= 0 ? firstEmpty : 0;
    }
    return a;
  }

  function pickClozeWord(origIdx) {
    if (!session) return;
    const q = currentQuestion();
    if (!isCloze(q) || session.results[q.id]) return;
    if (origIdx < 0 || origIdx >= q.options.length) return;
    const n = clozeBlankCount(q);
    const draft = clozeDraft(q);
    const usedAt = draft.indexOf(origIdx);
    if (usedAt >= 0) {
      ui.clozeActive[q.id] = usedAt;
      showToast("「" + q.options[origIdx] + "」已填在第 " + (usedAt + 1) + " 空，点击该空格可取出", "warn");
      render({ keepScroll: true });
      return;
    }
    let a = ui.clozeActive[q.id];
    if (typeof a !== "number" || a < 0 || a >= n || draft[a] !== null) {
      a = draft.indexOf(null);
      if (a < 0) {
        showToast(n + " 个空都已填满，可点击空格取回修改，或直接提交答案", "warn");
        return;
      }
    }
    draft[a] = origIdx;
    session.drafts[q.id] = draft;
    let next = -1;
    for (let i = 1; i <= n; i++) {
      const j = (a + i) % n;
      if (draft[j] === null) { next = j; break; }
    }
    ui.clozeActive[q.id] = next >= 0 ? next : a;
    saveState();
    render({ keepScroll: true });
  }

  function clearClozeBlank(i) {
    if (!session) return;
    const q = currentQuestion();
    if (!isCloze(q) || session.results[q.id]) return;
    const draft = clozeDraft(q);
    if (i < 0 || i >= draft.length) return;
    if (draft[i] !== null) {
      draft[i] = null;
      session.drafts[q.id] = draft;
      saveState();
    }
    ui.clozeActive[q.id] = i;
    render({ keepScroll: true });
  }

  function clearClozeActive(q) {
    const draft = clozeDraft(q);
    const a = activeClozeBlank(q, draft);
    if (draft[a] !== null) { clearClozeBlank(a); return; }
    for (let i = a - 1; i >= 0; i--) {
      if (draft[i] !== null) { clearClozeBlank(i); return; }
    }
    for (let i = draft.length - 1; i >= 0; i--) {
      if (draft[i] !== null) { clearClozeBlank(i); return; }
    }
  }

  function clearClozeAll() {
    if (!session) return;
    const q = currentQuestion();
    if (!isCloze(q) || session.results[q.id]) return;
    const draft = clozeDraft(q);
    if (draft.every(function (v) { return v === null; })) return;
    session.drafts[q.id] = draft.map(function () { return null; });
    ui.clozeActive[q.id] = 0;
    saveState();
    showToast("已清空短文中的词，重新选吧");
    render({ keepScroll: true });
  }

  function submitCloze() {
    if (!session) return;
    const q = currentQuestion();
    if (!isCloze(q) || session.results[q.id]) return;
    const n = clozeBlankCount(q);
    const draft = clozeDraft(q);
    const empty = [];
    draft.forEach(function (v, i) { if (v === null) empty.push(i + 1); });
    if (empty.length) {
      ui.clozeActive[q.id] = draft.indexOf(null);
      render({ keepScroll: true });
      showToast("还有 " + empty.length + " 空没填（第 " + empty.join("、") + " 空）", "warn");
      return;
    }
    const correctCount = draft.filter(function (v, i) { return v === q.answers[i]; }).length;
    const correct = correctCount === n;
    const meta = recordAnswer(q, { kind: "cloze", chosen: draft.slice(), correctCount: correctCount }, correct);
    session.results[q.id] = { correct: correct, chosen: draft.slice(), correctCount: correctCount, total: n, justMastered: meta.justMastered, at: Date.now() };
    saveState();
    render({ keepScroll: true, feedback: true });
  }

  /* ---- 听力：整段音频为一题，内含 1–2 个小题，逐小题选好后统一提交 ---- */
  function listenDraft(q) {
    const n = listenCount(q);
    const arr = session && session.drafts && Array.isArray(session.drafts[q.id]) ? session.drafts[q.id].slice(0, n) : [];
    while (arr.length < n) arr.push(null);
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== null && (typeof arr[i] !== "number" || arr[i] < 0 || arr[i] >= q.subQuestions[i].options.length)) arr[i] = null;
    }
    return arr;
  }

  function activeListenSub(q, draft) {
    const n = listenCount(q);
    const d = draft || listenDraft(q);
    let a = ui.listenActive[q.id];
    if (typeof a !== "number" || a < 0 || a >= n) a = -1;
    if (a >= 0 && d[a] !== null) {
      const firstEmpty = d.indexOf(null);
      if (firstEmpty >= 0) a = firstEmpty;
    }
    if (a < 0) {
      const firstEmpty = d.indexOf(null);
      a = firstEmpty >= 0 ? firstEmpty : 0;
    }
    return a;
  }

  function pickListenOption(si, origIdx) {
    if (!session) return;
    const q = currentQuestion();
    if (!isListenGroup(q) || session.results[q.id]) return;
    const subs = q.subQuestions;
    if (si < 0 || si >= subs.length) return;
    if (origIdx < 0 || origIdx >= subs[si].options.length) return;
    const draft = listenDraft(q);
    draft[si] = origIdx;
    session.drafts[q.id] = draft;
    let next = -1;
    for (let i = 1; i <= subs.length; i++) {
      const j = (si + i) % subs.length;
      if (draft[j] === null) { next = j; break; }
    }
    ui.listenActive[q.id] = next >= 0 ? next : si;
    saveState();
    render({ keepScroll: true });
  }

  function submitListen() {
    if (!session) return;
    const q = currentQuestion();
    if (!isListenGroup(q) || session.results[q.id]) return;
    const n = listenCount(q);
    const draft = listenDraft(q);
    const empty = [];
    draft.forEach(function (v, i) { if (v === null) empty.push(i + 1); });
    if (empty.length) {
      ui.listenActive[q.id] = draft.indexOf(null);
      render({ keepScroll: true });
      showToast("还有 " + empty.length + " 小题没选（第 " + empty.join("、") + " 小题）", "warn");
      return;
    }
    stopTTS();
    const correctCount = draft.filter(function (v, i) { return v === q.subQuestions[i].answer; }).length;
    const correct = correctCount === n;
    const meta = recordAnswer(q, { kind: "listening", chosen: draft.slice(), correctCount: correctCount }, correct);
    session.results[q.id] = { correct: correct, chosen: draft.slice(), correctCount: correctCount, total: n, justMastered: meta.justMastered, at: Date.now() };
    saveState();
    render({ keepScroll: true, feedback: true });
  }

  function nextQuestion() {
    if (!session) return;
    stopTTS();
    if (session.index >= session.ids.length - 1) {
      finishSession();
      return;
    }
    session.index++;
    saveState();
    render();
  }

  function prevQuestion() {
    if (!session || session.index <= 0) return;
    stopTTS();
    session.index--;
    saveState();
    render();
  }

  function finishSession() {
    if (!session) return;
    stopTTS();
    const total = session.ids.length;
    let correct = 0, wrong = 0, skipped = 0;
    const wrongIds = [];
    let masteredCount = 0;
    session.ids.forEach((id) => {
      const r = session.results[id];
      if (!r) {
        skipped++;
        return;
      }
      if (r.correct) {
        correct++;
        const rec = state.records[id];
        if (rec && rec.inWrongBook && rec.wrongMastered) masteredCount++;
      } else {
        wrong++;
        wrongIds.push(id);
      }
    });
    const answered = correct + wrong;
    const clozeReview = [];
    const listenReview = [];
    session.ids.forEach((id) => {
      const q = byId[id];
      const r = session.results[id];
      if (isCloze(q)) {
        clozeReview.push({
          id: id,
          answered: !!r,
          chosen: r && Array.isArray(r.chosen) ? r.chosen.slice() : null,
          correctCount: r && typeof r.correctCount === "number" ? r.correctCount : 0,
          total: clozeBlankCount(q)
        });
      }
      if (isListenGroup(q)) {
        listenReview.push({
          id: id,
          answered: !!r,
          chosen: r && Array.isArray(r.chosen) ? r.chosen.slice() : null,
          correctCount: r && typeof r.correctCount === "number" ? r.correctCount : 0,
          total: listenCount(q)
        });
      }
    });
    const summary = {
      mode: session.config.mode,
      config: Object.assign({}, session.config),
      label: session.label,
      total: total,
      correct: correct,
      wrong: wrong,
      skipped: skipped,
      wrongIds: wrongIds,
      clozeReview: clozeReview,
      listenReview: listenReview,
      masteredCount: masteredCount,
      accuracy: answered ? Math.round((correct / answered) * 100) : 0,
      duration: Date.now() - (session.startedAt || Date.now()),
      finishedAt: Date.now()
    };
    state.lastSummary = summary;
    state.lastSession = null;
    session = null;
    saveState();
    navigate("summary");
  }

  function repeatLastSummary() {
    const s = state.lastSummary;
    if (!s) return;
    if (s.mode === "wrong" || s.mode === "single") {
      reviewWrong();
      return;
    }
    const cfg = Object.assign({}, s.config);
    ui.setup = Object.assign({}, cfg);
    state.settings.shuffleOptions = !!cfg.shuffleOptions;
    saveState();
    startNewSession(cfg);
  }

  /* ---------------- 错题本操作 ---------------- */
  function removeWrong(qid) {
    const rec = state.records[qid];
    if (!rec) return;
    rec.inWrongBook = false;
    rec.wrongMastered = false;
    delete ui.expandedWrong[qid];
    saveState();
    showToast("已移出错题本");
    render({ keepScroll: true });
  }

  function clearMastered() {
    let count = 0;
    Object.keys(state.records).forEach((id) => {
      const rec = state.records[id];
      if (rec && rec.inWrongBook && rec.wrongMastered) {
        rec.inWrongBook = false;
        rec.wrongMastered = false;
        delete ui.expandedWrong[id];
        count++;
      }
    });
    saveState();
    closeModal();
    showToast("已清空 " + count + " 道已掌握错题", "success");
    render({ keepScroll: true });
  }

  /* ---------------- 主观题操作 ---------------- */
  function toggleSubjMastered(id) {
    const s = subjById[id];
    if (!s) return;
    if (IS_EN) {
      const cur = state.subjective[id] || {};
      if (cur.mastered) {
        cur.mastered = false;
        state.subjective[id] = cur;
        showToast("已移回待练习");
      } else {
        state.subjective[id] = Object.assign({}, cur, { mastered: true, at: Date.now() });
        showToast("已标记为掌握", "success");
      }
      saveState();
      render({ keepScroll: true });
      return;
    }
    if (isSubjMastered(id)) {
      delete state.subjective[id];
      showToast("已移回待背诵");
    } else {
      state.subjective[id] = { mastered: true, at: Date.now() };
      showToast("已标记为掌握", "success");
    }
    saveState();
    render({ keepScroll: true });
  }

  function toggleSubjDetail(id) {
    if (!subjById[id]) return;
    if (ui.expandedSubj[id]) delete ui.expandedSubj[id];
    else ui.expandedSubj[id] = true;
    render({ keepScroll: true });
  }

  function randomSubj() {
    const pending = subjective.filter((s) => !isSubjMastered(s.id));
    const pool = pending.length ? pending : subjective;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    ui.subjKind = "all";
    ui.subjChapter = null;
    ui.subjStatus = "all";
    ui.expandedSubj[pick.id] = true;
    render({ keepScroll: true });
    window.requestAnimationFrame(function () {
      const el = document.getElementById("subj-" + pick.id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    showToast(pending.length ? "随机抽到一道" + pick.kind + "题" : "全部已掌握，再巩固一道" + pick.kind + "题", "success");
  }

  function resetSubjFilters() {
    ui.subjKind = "all";
    ui.subjChapter = null;
    ui.subjStatus = "all";
    render({ keepScroll: true });
  }

  /* ---------------- 弹窗 / 轻提示 ---------------- */
  function openModal(type) {
    ui.modal = { type: type };
    renderModal();
  }

  function closeModal() {
    ui.modal = null;
    renderModal();
  }

  function renderModal() {
    if (!ui.modal) {
      modalRoot.innerHTML = "";
      document.body.classList.remove("modal-open");
      return;
    }
    if (ui.modal.type === "subjects") {
      modalRoot.innerHTML =
        '<div class="modal-backdrop" data-action="backdrop">' +
          '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
            '<div class="modal-icon gold">' + icon("layers", 22) + "</div>" +
            '<h3 id="modal-title">切换科目</h3>' +
            "<p>各门课的进度、错题本和翻译/背诵记录分别保存在当前浏览器，切换不会互相覆盖。</p>" +
            '<div class="subject-pick-list">' +
              SUBJECT_IDS.map(function (id) {
                const b = BUNDLES[id];
                const active = id === SUBJECT.id;
                return '<a class="subject-pick" href="?s=' + id + '#/home">' +
                  '<span class="subject-pick-mark" style="background:' + b.accent + '">' + escapeHtml(b.mark) + "</span>" +
                  '<span class="subject-pick-text"><strong>' + escapeHtml(b.name) + "</strong><span>" + escapeHtml(b.course) + "</span><small>" + subjectCountText(b) + "</small></span>" +
                  (active ? '<span class="subject-pick-tag">当前</span>' : "") +
                "</a>";
              }).join("") +
            "</div>" +
            '<div class="modal-actions" style="margin-top:18px"><button type="button" class="btn btn-ghost" data-action="close-modal">关闭</button></div>' +
          "</div>" +
        "</div>";
      document.body.classList.add("modal-open");
      return;
    }
    const stats = getStats();
    let title = "", desc = "", confirmLabel = "确认", confirmAction = "", danger = true, iconName = "alert", iconClass = "";
    if (ui.modal.type === "reset") {
      title = "重置全部学习进度？";
      desc = "已练记录、错题本、主观题掌握标记、学习统计和未完成的练习都会被清空，且无法恢复。题库本身不会受影响。";
      confirmLabel = "确认重置";
      confirmAction = "confirm-reset";
    } else if (ui.modal.type === "clearMastered") {
      title = "清空已掌握的错题？";
      desc = "将把 " + stats.wrongTotal + " 道错题中已掌握的 " + (stats.wrongTotal - stats.pending) + " 道移出错题本，不影响你的答题统计。";
      confirmLabel = "清空已掌握";
      confirmAction = "confirm-clear-mastered";
      danger = false;
      iconName = "checkCircle";
      iconClass = "gold";
    } else if (ui.modal.type === "discard") {
      title = "放弃上次练习？";
      desc = "当前未完成的练习进度会被清除；已经答过的题目记录仍会保留在总览和错题本中。";
      confirmLabel = "放弃练习";
      confirmAction = "confirm-discard";
    }
    modalRoot.innerHTML =
      '<div class="modal-backdrop" data-action="backdrop">' +
        '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
          '<div class="modal-icon ' + iconClass + '">' + icon(iconName, 22) + "</div>" +
          '<h3 id="modal-title">' + escapeHtml(title) + "</h3>" +
          "<p>" + escapeHtml(desc) + "</p>" +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-ghost" data-action="close-modal">取消</button>' +
            '<button type="button" class="btn ' + (danger ? "btn-danger" : "btn-primary") + '" data-action="' + confirmAction + '">' + escapeHtml(confirmLabel) + "</button>" +
          "</div>" +
        "</div>" +
      "</div>";
    document.body.classList.add("modal-open");
  }

  function resetAll() {
    state = defaultState();
    session = null;
    ui.setup = { mode: "seq", type: "all", chapter: null, count: "all", shuffleOptions: true };
    ui.wrongTab = "pending";
    ui.wrongType = "all";
    ui.expandedWrong = {};
    ui.subjKind = "all";
    ui.subjChapter = null;
    ui.subjStatus = "all";
    ui.expandedSubj = {};
    ui.modal = null;
    saveState();
    renderModal();
    showToast("已重置全部学习进度", "success");
    navigate("home");
  }

  function showToast(message, tone) {
    if (!toastRoot) return;
    const el = document.createElement("div");
    el.className = "toast" + (tone ? " " + tone : "");
    const iconName = tone === "success" ? "checkCircle" : tone === "warn" ? "alert" : "spark";
    el.innerHTML = icon(iconName, 15) + "<span>" + escapeHtml(message) + "</span>";
    toastRoot.appendChild(el);
    window.setTimeout(function () {
      el.classList.add("out");
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }, 2400);
  }

  /* ---------------- 渲染：外壳 ---------------- */
  function navItems() {
    const stats = getStats();
    return [
      { key: "home", href: "#/home", iconName: "grid", label: "总览" },
      { key: "practice", href: "#/practice", iconName: "edit", label: "刷题" },
      { key: "subjective", href: "#/subjective", iconName: "clipboard", label: SUBJECT.subjectiveNav || "主观题" },
      { key: "wrong", href: "#/wrong", iconName: "book", label: "错题本", badge: stats.pending }
    ];
  }

  function activeNavKey() {
    if (ui.route === "quiz" || ui.route === "summary") return "practice";
    return ui.route;
  }

  function subjectCountText(b) {
    if (b.countText) return b.countText;
    return b.questions.length + " 客观 · " + b.subjective.length + " 主观";
  }

  function renderSubjectSwitch() {
    const opts = SUBJECT_IDS.map(function (id) {
      const b = BUNDLES[id];
      const active = id === SUBJECT.id;
      return '<a class="subject-option' + (active ? " active" : "") + '" href="?s=' + id + '#/home"' + (active ? ' aria-current="true"' : "") + ">" +
        '<span class="subject-option-mark" style="background:' + b.accent + '">' + escapeHtml(b.mark) + "</span>" +
        '<span class="subject-option-text"><strong>' + escapeHtml(b.course) + "</strong><small>" + subjectCountText(b) + "</small></span>" +
      "</a>";
    }).join("");
    return '<div class="subject-switch" aria-label="切换科目"><span class="subject-switch-label">科目 · SUBJECT</span>' + opts + "</div>";
  }

  function renderMobileSubject() {
    return '<div class="mobile-subject" aria-label="切换科目">' + SUBJECT_IDS.map(function (id) {
      const b = BUNDLES[id];
      const active = id === SUBJECT.id;
      return '<a class="mobile-subject-item' + (active ? " active" : "") + '" href="?s=' + id + '#/home"' + (active ? ' aria-current="true"' : "") + ">" +
        '<span class="mark">' + escapeHtml(b.mark) + "</span>" + escapeHtml(b.shortCourse || b.course) + "</a>";
    }).join("") + "</div>";
  }

  function renderSidebar() {
    const active = activeNavKey();
    const items = navItems().map((n) => {
      return '<a class="nav-item' + (active === n.key ? " active" : "") + '" href="' + n.href + '"' + (active === n.key ? ' aria-current="page"' : "") + ">" +
        icon(n.iconName) + "<span>" + n.label + "</span>" +
        (n.badge ? '<span class="nav-badge">' + n.badge + "</span>" : "") +
        "</a>";
    }).join("");
    return '<aside class="sidebar">' +
      '<a class="brand" href="#/home" aria-label="' + escapeHtml(SUBJECT.name) + '，返回总览">' +
        '<span class="brand-mark">' + escapeHtml(SUBJECT.mark) + "</span>" +
        '<span class="brand-text"><strong>' + escapeHtml(SUBJECT.name) + "</strong><small>" + escapeHtml(SUBJECT.en) + "</small></span>" +
      "</a>" +
      renderSubjectSwitch() +
      '<nav class="nav" aria-label="主导航">' + items + "</nav>" +
      '<div class="sidebar-card">' +
        '<div class="sidebar-card-icon">' + icon("shield") + "</div>" +
        "<p>进度自动保存在<br>当前浏览器</p>" +
        "<span>" + (storageAvailable ? "仅本机可见，不上传云端" : "本地存储不可用，刷新后进度会丢失") + "</span>" +
      "</div>" +
      '<div class="sidebar-foot">' + (SUBJECT.footText || (TOTAL + " 客观题 · " + SUBJ_TOTAL + " 主观题")) + "</div>" +
    "</aside>";
  }

  function renderBottomNav() {
    const active = activeNavKey();
    const items = navItems().map((n) => {
      return '<a class="' + (active === n.key ? "active" : "") + '" href="' + n.href + '"' + (active === n.key ? ' aria-current="page"' : "") + ">" +
        icon(n.iconName) + "<span>" + n.label + "</span>" +
        (n.badge ? '<span class="nav-badge">' + n.badge + "</span>" : "") +
        "</a>";
    }).join("");
    return '<nav class="bottom-nav" aria-label="底部导航">' + items +
      '<button type="button" class="nav-subject" data-action="open-subjects" aria-label="切换科目">' + icon("layers") + "<span>科目</span></button>" +
    "</nav>";
  }

  function renderResumeBanner(resume) {
    if (!resume) return "";
    return '<div class="resume-banner">' +
      '<div class="resume-icon">' + icon("history") + "</div>" +
      '<div class="resume-text"><strong>上次练习还没做完</strong><p>' + escapeHtml(resume.label) + " · 第 " + (resume.index + 1) + " / " + resume.total + " 题 · 已答 " + resume.answered + " 题</p></div>" +
      '<div class="resume-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="resume">' + icon("play") + " 继续练习</button>" +
        '<button type="button" class="btn btn-text btn-sm" data-action="discard-session">放弃</button>' +
      "</div>" +
    "</div>";
  }

  /* ---------------- 渲染：首页 ---------------- */
  function renderHome() {
    const stats = getStats();
    const subjStats = getSubjStats();
    const resume = getResumeInfo();
    const pct = Math.round((stats.mastered / TOTAL) * 100);
    const subjPct = Math.round((subjStats.mastered / SUBJ_TOTAL) * 100);
    const r = 54;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - Math.min(100, Math.max(0, pct)) / 100);
    const today = new Date();
    const dateStr = (today.getMonth() + 1) + " 月 " + today.getDate() + " 日 · " + WEEKDAYS[today.getDay()];

    const chapterRows = chapters.map((ch) => {
      const list = questions.filter((q) => q.chapter === ch.id);
      const mastered = list.filter((q) => state.records[q.id] && state.records[q.id].lastCorrect).length;
      const singleN = list.filter((q) => q.type === "single").length;
      const multiN = list.filter((q) => q.type === "multi").length;
      const subjN = subjective.filter((s) => s.chapter === ch.id).length;
      const breakdown = IS_EN
        ? SUBJECT.types.map(function (t) { return t.short + " " + list.filter((q) => q.type === t.key).length + (t.unit || ""); }).join(" · ") + " · 翻译 " + subjN
        : "单选 " + singleN + " · 多选 " + multiN + " · 主观 " + subjN;
      const p = list.length ? Math.round((mastered / list.length) * 100) : 0;
      const no = ch.no;
      return '<div class="chapter-row' + (p === 100 ? " done" : "") + '">' +
        '<span class="chapter-no">' + no + "</span>" +
        '<div class="chapter-name"><strong>' + escapeHtml(ch.name) + "</strong><span>" + escapeHtml(breakdown) + "</span></div>" +
        '<div class="chapter-progress"><div class="chapter-bar"><i style="width:' + p + '%"></i></div><span class="chapter-progress-text">已掌握 ' + mastered + " / " + list.length + "</span></div>" +
        '<span class="chapter-pct">' + p + "%</span>" +
        '<button type="button" class="chapter-btn" data-action="practice-chapter" data-chapter="' + ch.id + '">练本' + CHAPTER_ONE + "</button>" +
      "</div>";
    }).join("");

    const maxCount = Math.max.apply(null, [1].concat(stats.days.map((d) => d.count)));
    const bars = stats.days.map((d) => {
      const h = d.count ? Math.max(9, Math.round((d.count / maxCount) * 100)) : 0;
      return '<div class="bar-col' + (d.isToday ? " today" : "") + '">' +
        '<span class="bar-count">' + (d.count || "") + "</span>" +
        '<div class="bar-track"><i class="bar-fill" style="height:' + h + '%"></i></div>' +
        '<span class="bar-label">' + d.label + "</span>" +
      "</div>";
    }).join("");
    const sum7 = stats.days.reduce((s, d) => s + d.count, 0);

    const recentWrong = questions
      .filter((q) => {
        const rec = state.records[q.id];
        return rec && rec.inWrongBook && !rec.wrongMastered;
      })
      .sort((a, b) => (state.records[b.id].lastAt || 0) - (state.records[a.id].lastAt || 0))
      .slice(0, 3);

    const recentHtml = recentWrong.length
      ? '<div class="recent-list">' + recentWrong.map((q) => {
          const rec = state.records[q.id];
          return '<a class="recent-item" href="#/wrong">' +
            '<span class="recent-dot"></span>' +
            '<span class="recent-item-body"><p>' + escapeHtml(questionTitle(q)) + "</p>" +
            "<span>" + q.typeLabel + " · " + escapeHtml(chapterBadge(q.chapter)) + " · 错 " + rec.wrongCount + " 次</span></span>" +
          "</a>";
        }).join("") + "</div>"
      : '<div class="recent-empty"><span class="mini-ring">' + icon("check") + "</span><span>还没有待复习的错题。<br>保持手感，继续稳扎稳打。</span></div>";

    return (
      renderMobileSubject() +
      '<header class="topbar">' +
        '<div><p class="eyebrow">' + dateStr + '</p><h1>' + greeting() + "，今天也来刷几题。</h1></div>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="open-reset">' + icon("trash") + " 重置进度</button>" +
      "</header>" +

      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<span class="hero-tag">' + icon("book") + " " + SUBJECT.heroTag + "</span>" +
          "<h2>" + SUBJECT.heroTitle + "</h2>" +
          '<p class="hero-desc">' + (IS_EN
            ? TOTAL + ' 道客观题（' + escapeHtml(meta.typeSummary) + '）与 ' + SUBJ_TOTAL + ' 句汉译英，' + escapeHtml(SUBJECT.heroDesc) + '顺序打基础，随机查漏补缺，答错的题自动收进错题本。'
            : TOTAL + ' 道客观题（单选 ' + meta.singleCount + ' · 多选 ' + meta.multiCount + '）与 ' + SUBJ_TOTAL + ' 道主观题，' + escapeHtml(SUBJECT.heroDesc) + '顺序打基础，随机查漏补缺，答错的题自动收进错题本。') + '</p>' +
          '<div class="hero-actions">' +
            (resume
              ? '<button type="button" class="btn btn-accent" data-action="resume">继续上次练习' + icon("arrowRight") + "</button>"
              : '<button type="button" class="btn btn-accent" data-action="quick-start">开始刷题' + icon("arrowRight") + "</button>") +
            '<button type="button" class="btn btn-ghost-light" data-action="quick-random">' + icon("shuffle") + " 随机来一组</button>" +
          "</div>" +
          (resume ? '<p class="hero-resume-note">上次：' + escapeHtml(resume.label) + " · 第 " + (resume.index + 1) + " / " + resume.total + " 题</p>" : "") +
        "</div>" +
        '<div class="hero-visual">' +
          '<span class="floating-code code-a">' + escapeHtml(SUBJECT.quotes[0]) + "</span>" +
          '<div class="ring-wrap">' +
            '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-track" cx="60" cy="60" r="54" fill="none" stroke-width="9"/><circle class="ring-progress" cx="60" cy="60" r="54" fill="none" stroke-width="9" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"/></svg>' +
            '<div class="ring-center"><strong>' + stats.mastered + "</strong><span>/ " + TOTAL + " " + (SUBJECT.objectiveShort || "客观题") + "已掌握</span></div>" +
          "</div>" +
          '<span class="floating-code code-b">' + escapeHtml(SUBJECT.quotes[1]) + "</span>" +
        "</div>" +
      "</section>" +
      (IS_EN && SUBJECT.examNote ? '<div class="exam-strip">' + icon("bulb", 15) + "<span>" + escapeHtml(SUBJECT.examNote) + "</span></div>" : "") +

      '<section class="stat-grid">' +
        '<div class="stat-card accent"><div class="stat-top"><span>已练题目</span><span class="stat-icon">' + icon("edit") + "</span></div><strong>" + stats.seen + "<small>/ " + TOTAL + '</small></strong><span class="stat-foot">覆盖 ' + Math.round((stats.seen / TOTAL) * 100) + "% " + (SUBJECT.objectiveShort || "客观题") + "</span></div>" +
        '<div class="stat-card green"><div class="stat-top"><span>正确率</span><span class="stat-icon">' + icon("target") + "</span></div><strong>" + stats.accuracy + '<small>%</small></strong><span class="stat-foot">累计作答 ' + stats.attempts + " 次</span></div>" +
        '<div class="stat-card red"><div class="stat-top"><span>待复习错题</span><span class="stat-icon">' + icon("alert") + "</span></div><strong>" + stats.pending + '<small>道</small></strong><span class="stat-foot">错题本共 ' + stats.wrongTotal + " 道</span></div>" +
        '<div class="stat-card gold"><div class="stat-top"><span>今日已练</span><span class="stat-icon">' + icon("flame") + "</span></div><strong>" + stats.todayCount + '<small>题</small></strong><span class="stat-foot">连续学习 ' + stats.streak + " 天</span></div>" +
      "</section>" +

      '<div class="dash-grid">' +
        '<section class="panel chapter-panel">' +
          '<div class="panel-head"><div><h3>' + CHAPTER_WORD + '掌握</h3><p>按' + CHAPTER_WORD + '查看客观题掌握情况，点击「练本' + CHAPTER_ONE + '」进入专项练习</p></div><a class="link-btn" href="#/practice">更多练习设置' + icon("arrowRight") + "</a></div>" +
          '<div class="chapter-list">' + chapterRows + "</div>" +
        "</section>" +
        '<div class="dash-side">' +
          '<section class="panel subj-progress-panel">' +
            '<div class="panel-head"><h3>' + (SUBJECT.subjectiveName || "主观题背诵") + '</h3><a class="link-btn" href="#/subjective">' + (IS_EN ? "去翻译" : "去背诵") + icon("arrowRight") + "</a></div>" +
            '<div class="subj-progress-bar"><i style="width:' + subjPct + '%"></i></div>' +
            '<p class="subj-progress-text"><span>已掌握 <strong>' + subjStats.mastered + "</strong> / " + SUBJ_TOTAL + " " + (IS_EN ? "句" : "道") + "</span><span>" + subjStats.pending + (IS_EN ? " 句待练习" : " 道待背诵") + "</span></p>" +
            '<a class="btn btn-ghost btn-sm" href="#/subjective">' + icon("clipboard") + " " + (IS_EN ? "汉译英 · 翻译比对" : SUBJ_KINDS.join(" · ")) + "</a>" +
          "</section>" +
          '<section class="panel activity-panel">' +
            '<div class="panel-head"><h3>近 7 天</h3><span class="muted">共答 ' + sum7 + " 题</span></div>" +
            '<div class="bars">' + bars + "</div>" +
            '<div class="activity-foot">连续学习 <strong>' + stats.streak + "</strong> 天<span>·</span>今日已练 <strong>" + stats.todayCount + "</strong> 题</div>" +
          "</section>" +
          '<section class="panel recent-panel">' +
            '<div class="panel-head"><h3>最近错题</h3><a class="link-btn" href="#/wrong">全部错题' + icon("arrowRight") + "</a></div>" +
            recentHtml +
          "</section>" +
        "</div>" +
      "</div>"
    );
  }

  /* ---------------- 渲染：练习设置 ---------------- */
  function renderPractice() {
    const cfg = ui.setup;
    const resume = getResumeInfo();
    const pool = buildPool(cfg);
    const available = pool.length;
    let countLabel;
    if (!available) countLabel = "0 题";
    else if (cfg.count === "all" || Number(cfg.count) >= available) countLabel = "全部 " + available + " 题";
    else if (cfg.mode === "random") countLabel = "随机抽取 " + cfg.count + " 题";
    else countLabel = "按顺序取前 " + cfg.count + " 题";

    const modeName = cfg.mode === "random" ? "随机练习" : "顺序练习";
    const chapterText = (cfg.chapter === null || cfg.chapter === undefined) ? "全部" + CHAPTER_WORD : chapterLabel(Number(cfg.chapter));
    const optLabel = cfg.shuffleOptions ? "选项乱序" : "选项保持原顺序";

    const chapterOptions = '<option value="all"' + (cfg.chapter === null ? " selected" : "") + ">全部" + CHAPTER_WORD + "（" + chapters.length + " " + CHAPTER_UNIT + "）</option>" +
      chapters.map((ch) => '<option value="' + ch.id + '"' + (cfg.chapter === ch.id ? " selected" : "") + ">" + escapeHtml(ch.label + " · " + ch.name) + "</option>").join("");
    const typeOptions = [{ key: "all", label: "全部", count: TOTAL }].concat(
      SUBJECT.types
        ? SUBJECT.types.map(function (t) { return { key: t.key, label: t.short || t.label, count: t.count, unit: t.unit || "" }; })
        : [{ key: "single", label: "单选题", count: meta.singleCount }, { key: "multi", label: "多选题", count: meta.multiCount }]
    );
    const typeButtons = typeOptions.map(function (t) {
      return '<button type="button" class="' + (cfg.type === t.key ? "active" : "") + '" data-action="set-type" data-type="' + t.key + '">' + escapeHtml(t.label) + " <em>" + t.count + escapeHtml(t.unit || "") + "</em></button>";
    }).join("");

    return (
      '<header class="page-head">' +
        '<div><p class="eyebrow">PRACTICE SETUP</p><h1>开始刷题</h1><p class="page-desc">选好练习模式和范围，随时开始。每次作答都会自动保存到当前浏览器。</p></div>' +
      "</header>" +
      renderResumeBanner(resume) +
      '<div class="setup-grid">' +
        '<div class="setup-main">' +
          '<section class="panel">' +
            '<h3 class="section-title"><span class="step-no">01</span>练习模式</h3>' +
            '<div class="mode-grid">' +
              '<button type="button" class="mode-card' + (cfg.mode === "seq" ? " selected" : "") + '" data-action="set-mode" data-mode="seq" aria-pressed="' + (cfg.mode === "seq") + '">' +
                '<span class="mode-icon">' + icon("list") + '</span><span class="mode-check">' + icon("check") + "</span>" +
                "<strong>顺序练习</strong><p>按章节和题号依次作答，适合系统地把题库过一遍。</p>" +
              "</button>" +
              '<button type="button" class="mode-card' + (cfg.mode === "random" ? " selected" : "") + '" data-action="set-mode" data-mode="random" aria-pressed="' + (cfg.mode === "random") + '">' +
                '<span class="mode-icon">' + icon("shuffle") + '</span><span class="mode-check">' + icon("check") + "</span>" +
                "<strong>随机练习</strong><p>题目顺序完全打乱，检验真实掌握程度，避免按题号背答案。</p>" +
              "</button>" +
            "</div>" +
          "</section>" +
          '<section class="panel">' +
            '<h3 class="section-title"><span class="step-no">02</span>题目范围</h3>' +
            '<div class="form-row">' +
              '<label>题型</label>' +
              '<div class="segmented">' + typeButtons + "</div>" +
            "</div>" +
            '<div class="form-row">' +
              '<label for="chapter-select">' + CHAPTER_WORD + '</label>' +
              '<div class="select-wrap"><select id="chapter-select" aria-label="选择' + CHAPTER_WORD + '">' + chapterOptions + "</select>" + icon("chevronDown", 16) + "</div>" +
            "</div>" +
            '<div class="form-row">' +
              '<label>题量<span class="label-note">当前范围内共 ' + available + " 题</span></label>" +
              '<div class="segmented">' +
                '<button type="button" class="' + (cfg.count === "all" ? "active" : "") + '" data-action="set-count" data-count="all">全部</button>' +
                '<button type="button" class="' + (cfg.count === 10 ? "active" : "") + '" data-action="set-count" data-count="10">10 题</button>' +
                '<button type="button" class="' + (cfg.count === 20 ? "active" : "") + '" data-action="set-count" data-count="20">20 题</button>' +
                '<button type="button" class="' + (cfg.count === 50 ? "active" : "") + '" data-action="set-count" data-count="50">50 题</button>' +
              "</div>" +
              '<p class="hint">随机模式会从符合条件的题目中抽取；题量超过可用题数时，自动取全部可用题目。</p>' +
            "</div>" +
            '<div class="form-row switch-row">' +
              '<div><label>打乱选项顺序</label><p class="hint">' + escapeHtml(SUBJECT.shuffleHint || "单选题与多选题的选项顺序随机变化，避免死记选项字母。") + "</p></div>" +
              '<button type="button" class="switch' + (cfg.shuffleOptions ? " on" : "") + '" role="switch" aria-checked="' + (!!cfg.shuffleOptions) + '" aria-label="打乱选项顺序" data-action="toggle-shuffle"><span></span></button>' +
            "</div>" +
          "</section>" +
        "</div>" +
        '<aside class="setup-aside">' +
          '<div class="panel start-panel">' +
            '<p class="eyebrow">READY?</p>' +
            "<h3>" + modeName + "</h3>" +
            '<ul class="summary-list">' +
              "<li><span>题型</span><strong>" + typeLabel(cfg.type) + "</strong></li>" +
              "<li><span>" + CHAPTER_WORD + "</span><strong>" + escapeHtml(chapterText) + "</strong></li>" +
              "<li><span>题量</span><strong>" + countLabel + "</strong></li>" +
              "<li><span>选项</span><strong>" + optLabel + "</strong></li>" +
            "</ul>" +
            (available
              ? '<button type="button" class="btn btn-primary btn-block" data-action="start-session">' + icon("play") + " 开始练习</button>"
              : '<div class="start-empty">这个章节暂时没有所选题型的题目，换一个题型或章节试试。</div><button type="button" class="btn btn-primary btn-block" disabled>' + icon("play") + " 开始练习</button>") +
            '<p class="hint center">' + escapeHtml(SUBJECT.practiceHint || "单选 A–D 直接作答；多选 A–D 勾选后 Enter 提交") + "</p>" +
          "</div>" +
        "</aside>" +
      "</div>"
    );
  }

  /* ---------------- 听力播放（浏览器语音合成） ---------------- */
  const tts = { qid: null, playing: false, paused: false, token: 0 };
  const TTS_RATES = [0.85, 1, 1.15];

  function ttsSupported() {
    return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  }

  function getEnglishVoices() {
    if (!ttsSupported()) return [];
    const voices = window.speechSynthesis.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
    const preferred = voices.filter(function (v) { return /US|United States|GB|UK/i.test(v.lang); });
    return preferred.length ? preferred : voices;
  }

  function setAudioState(panel, state) {
    panel.classList.toggle("playing", state === "playing");
    panel.classList.toggle("paused", state === "paused");
    const btn = panel.querySelector(".audio-play");
    if (btn) btn.innerHTML = icon(state === "playing" ? "pause" : "play", 20);
    const st = panel.querySelector(".audio-status");
    if (st) {
      st.textContent = state === "playing"
        ? "正在播放…"
        : state === "paused"
          ? "已暂停，点击继续"
          : (ttsSupported() ? "点击播放，可重听" : "当前浏览器不支持语音播放，可展开原文");
    }
  }

  function syncAudioUI() {
    document.querySelectorAll(".audio-panel").forEach(function (panel) {
      const qid = panel.getAttribute("data-audio-qid");
      if (tts.qid === qid && tts.playing) setAudioState(panel, tts.paused ? "paused" : "playing");
      else setAudioState(panel, "idle");
    });
  }

  function stopTTS() {
    tts.token++;
    tts.qid = null;
    tts.playing = false;
    tts.paused = false;
    if (ttsSupported()) window.speechSynthesis.cancel();
    syncAudioUI();
  }

  function playAudio(qid) {
    if (!ttsSupported()) {
      showToast("当前浏览器不支持语音播放，请点击「显示原文」", "warn");
      return;
    }
    const q = byId[qid];
    const audio = q && q.audioId && SUBJECT.audios ? SUBJECT.audios[q.audioId] : null;
    if (!audio) return;
    const synth = window.speechSynthesis;
    if (tts.qid === qid && tts.playing) {
      if (!tts.paused) { synth.pause(); tts.paused = true; }
      else { synth.resume(); tts.paused = false; }
      syncAudioUI();
      return;
    }
    const token = ++tts.token;
    synth.cancel();
    tts.qid = qid;
    tts.playing = true;
    tts.paused = false;
    syncAudioUI();
    const voices = getEnglishVoices();
    let i = 0;
    const speakNext = function () {
      if (token !== tts.token) return;
      if (i >= audio.lines.length) {
        tts.qid = null;
        tts.playing = false;
        tts.paused = false;
        syncAudioUI();
        return;
      }
      const line = audio.lines[i++];
      const u = new SpeechSynthesisUtterance(line.text);
      u.lang = "en-US";
      u.rate = ui.ttsRate || 1;
      if (voices.length) {
        let v = voices[0];
        if (line.who === "W" && voices.length > 1) v = voices[1];
        else if (line.who === "M") v = voices[0];
        u.voice = v;
      }
      if (line.who === "W") u.pitch = 1.12;
      else if (line.who === "M") u.pitch = 0.92;
      u.onend = function () { if (token === tts.token) speakNext(); };
      u.onerror = function () {
        if (token === tts.token) {
          tts.qid = null;
          tts.playing = false;
          tts.paused = false;
          syncAudioUI();
        }
      };
      synth.speak(u);
    };
    speakNext();
  }

  function replayAudio(qid) {
    if (!ttsSupported()) {
      showToast("当前浏览器不支持语音播放，请点击「显示原文」", "warn");
      return;
    }
    window.speechSynthesis.cancel();
    tts.token++;
    tts.qid = null;
    tts.playing = false;
    tts.paused = false;
    playAudio(qid);
  }

  function cycleTtsRate() {
    const idx = TTS_RATES.indexOf(ui.ttsRate || 1);
    ui.ttsRate = TTS_RATES[(idx + 1) % TTS_RATES.length];
    const wasPlaying = tts.qid && tts.playing ? tts.qid : null;
    if (wasPlaying) replayAudio(wasPlaying);
    render({ keepScroll: true });
    showToast("语速已调为 " + ui.ttsRate + "×");
  }

  function toggleScript(qid) {
    if (ui.scriptOpen[qid]) delete ui.scriptOpen[qid];
    else ui.scriptOpen[qid] = true;
    render({ keepScroll: true });
  }

  function renderScriptHtml(audio) {
    return audio.lines.map(function (l) {
      if (l.who === "N") return '<p class="script-line narrator">' + escapeHtml(l.text) + "</p>";
      return '<p class="script-line"><span class="script-who">' + (l.who === "W" ? "W" : "M") + "</span>" + escapeHtml(l.text) + "</p>";
    }).join("");
  }

  function renderAudioPanel(q, audio, opts) {
    opts = opts || {};
    const showScript = opts.forceScript || !!ui.scriptOpen[q.id];
    const supported = ttsSupported();
    const lines = renderScriptHtml(audio);
    return '<section class="audio-panel" data-audio-qid="' + q.id + '">' +
      '<div class="audio-main">' +
        '<button type="button" class="audio-play" data-action="tts-play" data-qid="' + q.id + '" aria-label="播放听力">' + icon("play", 20) + "</button>" +
        '<div class="audio-info"><strong>' + escapeHtml(audio.kind) + " · " + escapeHtml(audio.title) + '</strong><span class="audio-status">' + (supported ? "点击播放，可重听" : "当前浏览器不支持语音播放，可展开原文") + "</span></div>" +
        '<div class="audio-tools">' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="tts-replay" data-qid="' + q.id + '">' + icon("rotate", 14) + " 重听</button>" +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="tts-speed" data-qid="' + q.id + '">' + icon("spark", 14) + " 语速 " + (ui.ttsRate || 1) + "×</button>" +
          (opts.forceScript ? "" : '<button type="button" class="btn btn-sm btn-ghost" data-action="toggle-script" data-qid="' + q.id + '">' + icon(showScript ? "eyeOff" : "eye", 14) + (showScript ? " 隐藏原文" : " 显示原文") + "</button>") +
        "</div>" +
      "</div>" +
      (showScript ? '<div class="audio-script"><span class="audio-script-label">' + icon("book", 13) + " 听力原文</span>" + lines + "</div>" : "") +
    "</section>";
  }

  function renderPassage(passage) {
    return '<section class="passage-panel" aria-label="阅读材料">' +
      '<div class="passage-head"><span class="passage-label">' + icon("book", 14) + ' 阅读材料</span><h3>' + escapeHtml(passage.title) + "</h3></div>" +
      passage.paragraphs.map(function (p) { return "<p>" + escapeHtml(p) + "</p>"; }).join("") +
    "</section>";
  }

  /* ---------------- 选词填空：短文 + 词库 + 结算回顾 ---------------- */
  function clozeBlankHtml(q, num, ctx) {
    const i = num - 1;
    const correctIdx = q.answers[i];
    const correctWord = q.options[correctIdx];
    if (ctx.answered) {
      const chosen = Array.isArray(ctx.chosen) ? ctx.chosen[i] : correctIdx;
      if (chosen === correctIdx || chosen === null || chosen === undefined) {
        return '<span class="cloze-blank filled correct" title="第 ' + num + " 空：" + escapeHtml(correctWord) + '">' + escapeHtml(correctWord) + "</span>";
      }
      const tip = "第 " + num + " 空：你填的是 " + q.options[chosen] + "，正确答案是 " + correctWord;
      return '<span class="cloze-blank filled wrong" title="' + escapeHtml(tip) + '">' + escapeHtml(q.options[chosen]) +
        '<span class="cloze-fix">→ ' + escapeHtml(correctWord) + "</span></span>";
    }
    const val = ctx.draft ? ctx.draft[i] : null;
    const isActive = ctx.active === i;
    const cls = "cloze-blank pick" + (val === null ? " empty" : " filled") + (isActive ? " active" : "");
    const label = val === null
      ? "第 " + num + " 空，未填" + (isActive ? "，当前空格" : "")
      : "第 " + num + " 空，已填 " + q.options[val] + "，点击取回";
    return '<button type="button" class="' + cls + '" data-action="cloze-blank" data-blank="' + i + '" aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '">' +
      (val === null ? String(num) : escapeHtml(q.options[val])) + "</button>";
  }

  function renderClozePassage(q, cloze, opts) {
    opts = opts || {};
    const answered = !!opts.answered;
    const ctx = {
      answered: answered,
      chosen: opts.chosen || null,
      draft: opts.draft || null,
      active: typeof opts.active === "number" ? opts.active : -1
    };
    const body = cloze.paragraphs.map(function (para) {
      const filled = escapeHtml(para).replace(/\{\{(\d+)\}\}/g, function (m, n) {
        return clozeBlankHtml(q, Number(n), ctx);
      });
      return "<p>" + filled + "</p>";
    }).join("");
    const n = clozeBlankCount(q);
    let badge;
    if (answered) {
      if (!Array.isArray(ctx.chosen)) {
        badge = '<span class="cloze-progress">未作答 · 已填出正确答案</span>';
      } else {
        const okN = q.answers.filter(function (a, i) { return ctx.chosen[i] === a; }).length;
        badge = '<span class="cloze-progress' + (okN === n ? " all-right" : "") + '">填对 ' + okN + " / " + n + " 空</span>";
      }
    } else {
      const done = ctx.draft ? ctx.draft.filter(function (v) { return v !== null && v !== undefined; }).length : 0;
      badge = '<span class="cloze-progress">已填 ' + done + " / " + n + " 空</span>";
    }
    return '<section class="passage-panel cloze-panel" aria-label="选词填空短文">' +
      '<div class="passage-head"><span class="passage-label">' + icon("edit", 14) + " 选词填空 · " + escapeHtml(cloze.title) + "</span>" + badge + "</div>" +
      body +
    "</section>";
  }

  function renderClozeBank(q, draft) {
    return '<div class="options bank cloze-bank" role="group" aria-label="词库（每词只用一次）">' + q.options.map(function (word, idx) {
      const usedAt = draft.indexOf(idx);
      const used = usedAt >= 0;
      return '<button type="button" class="option cloze-word' + (used ? " used" : "") + '" data-action="cloze-word" data-orig="' + idx + '" aria-pressed="' + (used ? "true" : "false") + '"' +
        (used ? ' title="已填入第 ' + (usedAt + 1) + ' 空"' : "") + ">" +
        '<span class="option-letter">' + letterOf(idx) + "</span>" +
        '<span class="option-text">' + escapeHtml(word) + "</span>" +
        (used ? '<span class="option-mark">' + icon("check", 14) + "</span>" : "") +
      "</button>";
    }).join("") + "</div>";
  }

  function renderClozeActions(q, draft) {
    const n = clozeBlankCount(q);
    const done = draft.filter(function (v) { return v !== null; }).length;
    return '<div class="cloze-submit">' +
      '<span class="cloze-submit-note">已填 <strong>' + done + "</strong> / " + n + " 空 · 每词只用一次" + (done === n ? "，可以提交了" : "") + "</span>" +
      '<div class="cloze-submit-btns">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="cloze-clear"' + (done ? "" : " disabled") + ">" + icon("rotate", 14) + " 清空重填</button>" +
        '<button type="button" class="btn ' + (done === n ? "btn-primary" : "btn-outline") + '" data-action="submit-cloze">' + icon("check") + " 提交答案</button>" +
      "</div>" +
    "</div>";
  }

  function renderClozeReviewList(q, cloze, chosen) {
    const n = clozeBlankCount(q);
    const items = q.answers.map(function (ansIdx, i) {
      const word = q.options[ansIdx];
      const meaning = cloze.meanings && cloze.meanings[ansIdx] ? cloze.meanings[ansIdx] : "";
      const picked = Array.isArray(chosen) ? chosen[i] : null;
      const ok = picked === null || picked === undefined ? null : picked === ansIdx;
      const cls = ok === null ? " neutral" : ok ? " ok" : " bad";
      const yours = ok === false ? '<p class="cloze-review-yours">你填的是 <s>' + escapeHtml(q.options[picked]) + "</s></p>" : "";
      const explain = q.blankExplains && q.blankExplains[i] ? '<p class="cloze-review-explain">' + escapeHtml(q.blankExplains[i]) + "</p>" : "";
      return '<li class="cloze-review-item' + cls + '">' +
        '<span class="cloze-review-no">' + (i + 1) + "</span>" +
        '<div class="cloze-review-body">' +
          '<p class="cloze-review-word"><strong>' + escapeHtml(word) + '</strong><span class="cloze-review-meaning">' + escapeHtml(meaning) + "</span>" +
            (ok === false ? '<span class="cloze-review-flag">' + icon("x", 12) + " 填错</span>" : "") + "</p>" +
          explain + yours +
        "</div>" +
      "</li>";
    }).join("");
    return '<div class="cloze-review">' +
      '<div class="cloze-review-head"><span class="explain-label">' + icon("list", 14) + " 逐空对照 · 正确答案与词义</span>" +
        '<span class="cloze-review-count">共 ' + n + " 空</span></div>" +
      '<ol class="cloze-review-list">' + items + "</ol>" +
    "</div>";
  }

  function renderWordGloss(q, cloze) {
    const list = q.options.map(function (word, idx) {
      const blankNo = q.answers.indexOf(idx) + 1;
      const isAns = blankNo > 0;
      const meaning = cloze.meanings && cloze.meanings[idx] ? cloze.meanings[idx] : "";
      return '<li class="word-gloss-item' + (isAns ? " is-answer" : "") + '">' +
        '<span class="word-gloss-letter">' + letterOf(idx) + "</span>" +
        '<span class="word-gloss-body"><strong>' + escapeHtml(word) + "</strong><span>" + escapeHtml(meaning) + "</span></span>" +
        (isAns ? '<em class="word-gloss-tag">第 ' + blankNo + " 空</em>" : '<em class="word-gloss-tag ghost">干扰项</em>') +
      "</li>";
    }).join("");
    return '<div class="word-gloss">' +
      '<div class="word-gloss-head"><span class="explain-label">' + icon("book", 14) + " 词库词义 · 全部 " + q.options.length + ' 个词</span><span class="word-gloss-note">标「第 N 空」的是正确答案，其余为干扰项</span></div>' +
      '<ul class="word-gloss-list">' + list + "</ul>" +
    "</div>";
  }

  function renderClozeFeedback(q, cloze, result) {
    const n = clozeBlankCount(q);
    const okN = typeof result.correctCount === "number" ? result.correctCount : q.answers.filter(function (a, i) { return result.chosen[i] === a; }).length;
    const correct = !!result.correct;
    let title = correct ? "全部填对，回答正确" : "还有空填错了，已收进错题本";
    if (correct && result.justMastered) title = "全部填对，这道错题已掌握";
    return '<div class="feedback ' + (correct ? "correct" : "wrong") + ' cloze-feedback">' +
      '<div class="feedback-head">' +
        '<span class="feedback-icon">' + icon(correct ? "check" : "x", 17) + "</span>" +
        '<div><strong class="feedback-title">' + title + "</strong><p>填对 <strong class=\"ans-strong\">" + okN + " / " + n + "</strong> 空 · 每词只用一次，下面可以逐空对照答案、词义和解析。</p></div>" +
      "</div>" +
      renderClozeReviewList(q, cloze, result.chosen) +
      renderWordGloss(q, cloze) +
    "</div>";
  }

  /* ---------------- 听力：整段音频 + 小题组 ---------------- */
  function renderListenOptions(q, si, order, draftVal, result) {
    const sub = q.subQuestions[si];
    return '<div class="options listen-options" role="group" aria-label="第 ' + (si + 1) + ' 小题选项">' + order.map(function (origIdx, pos) {
      const letter = letterOf(pos);
      const isCorrect = sub.answer === origIdx;
      let cls = "";
      let mark = "";
      let selected = false;
      if (result) {
        const chosen = Array.isArray(result.chosen) ? result.chosen[si] : null;
        if (isCorrect) cls = " correct";
        else if (chosen === origIdx) cls = " wrong";
        else cls = " dim";
        if (isCorrect) mark = '<span class="option-mark">' + icon("check", 14) + "</span>";
        else if (chosen === origIdx) mark = '<span class="option-mark">' + icon("x", 14) + "</span>";
      } else if (draftVal === origIdx) {
        cls = " selected";
        selected = true;
        mark = '<span class="option-mark check-box">' + icon("check", 14) + "</span>";
      }
      return '<button type="button" class="option' + cls + '" data-action="listen-option" data-sub="' + si + '" data-orig="' + origIdx + '"' + (result ? " disabled" : "") + ' aria-pressed="' + (selected ? "true" : "false") + '">' +
        '<span class="option-letter">' + letter + "</span>" +
        '<span class="option-text">' + escapeHtml(sub.options[origIdx]) + "</span>" +
        mark +
      "</button>";
    }).join("") + "</div>";
  }

  function renderListenGroups(q, result, draft, active) {
    const silent = !!(result && result.silent);
    return '<div class="listen-list">' + q.subQuestions.map(function (sub, si) {
      const isActive = !result && active === si;
      const picked = result ? null : draft[si];
      const chosen = result && Array.isArray(result.chosen) ? result.chosen[si] : null;
      const ok = result ? chosen === sub.answer : null;
      const stateCls = result ? (silent ? "" : ok ? " is-right" : " is-wrong") : (picked !== null ? " is-picked" : "");
      const order = result ? subOrderFor(q, si) : getSubOrder(q, si);
      let flag = "";
      if (result && !silent) {
        flag = ok
          ? '<span class="listen-flag ok">' + icon("check", 12) + " 正确</span>"
          : '<span class="listen-flag bad">' + icon("x", 12) + " 错误</span>";
      }
      return '<section class="listen-item' + (isActive ? " is-active" : "") + stateCls + '" data-sub="' + si + '">' +
        '<div class="listen-stem"><span class="listen-no">' + (si + 1) + "</span><span>" + escapeHtml(sub.stem) + "</span>" + flag + "</div>" +
        renderListenOptions(q, si, order, picked, result) +
      "</section>";
    }).join("") + "</div>";
  }

  function renderListenActions(q, draft) {
    const n = listenCount(q);
    const done = draft.filter(function (v) { return v !== null; }).length;
    return '<div class="cloze-submit listen-submit">' +
      '<span class="cloze-submit-note">已答 <strong>' + done + "</strong> / " + n + " 小题 · 全部选好后统一提交" + (done === n ? "，可以提交了" : "") + "</span>" +
      '<div class="cloze-submit-btns">' +
        '<button type="button" class="btn ' + (done === n ? "btn-primary" : "btn-outline") + '" data-action="submit-listen">' + icon("check") + " 提交答案</button>" +
      "</div>" +
    "</div>";
  }

  function renderListenReviewList(q, chosen) {
    const items = q.subQuestions.map(function (sub, si) {
      const correctIdx = sub.answer;
      const picked = Array.isArray(chosen) ? chosen[si] : null;
      const ok = picked === null || picked === undefined ? null : picked === correctIdx;
      const cls = ok === null ? " neutral" : ok ? " ok" : " bad";
      const yourLine = ok === false ? '<p class="cloze-review-yours">你选的是 <s>' + escapeHtml(sub.options[picked]) + "</s></p>" : "";
      return '<li class="cloze-review-item' + cls + '">' +
        '<span class="cloze-review-no">' + (si + 1) + "</span>" +
        '<div class="cloze-review-body">' +
          '<p class="cloze-review-word"><span class="listen-review-stem">' + escapeHtml(sub.stem) + "</span>" +
            (ok === false ? '<span class="cloze-review-flag">' + icon("x", 12) + " 选错</span>" : "") + "</p>" +
          '<p class="listen-review-answer">正确答案：<strong>' + escapeHtml(sub.options[correctIdx]) + "</strong></p>" +
          yourLine +
          '<p class="cloze-review-explain">' + escapeHtml(sub.explain) + "</p>" +
        "</div>" +
      "</li>";
    }).join("");
    return '<div class="cloze-review listen-review">' +
      '<div class="cloze-review-head"><span class="explain-label">' + icon("list", 14) + " 逐题对照 · 正确答案与解析</span>" +
        '<span class="cloze-review-count">共 ' + q.subQuestions.length + " 小题</span></div>" +
      '<ol class="cloze-review-list">' + items + "</ol>" +
    "</div>";
  }

  function renderListenFeedback(q, result) {
    const n = listenCount(q);
    const okN = typeof result.correctCount === "number" ? result.correctCount : q.subQuestions.filter(function (s, i) { return result.chosen[i] === s.answer; }).length;
    const correct = !!result.correct;
    let title = correct ? "全部答对，回答正确" : "答对 " + okN + " / " + n + " 小题，已收进错题本";
    if (correct && result.justMastered) title = "全部答对，这道错题已掌握";
    return '<div class="feedback ' + (correct ? "correct" : "wrong") + ' listen-feedback">' +
      '<div class="feedback-head">' +
        '<span class="feedback-icon">' + icon(correct ? "check" : "x", 17) + "</span>" +
        '<div><strong class="feedback-title">' + title + "</strong><p>答对 <strong class=\"ans-strong\">" + okN + " / " + n + "</strong> 小题 · 听力原文已在上面展开，下面可以逐题对照答案与解析。</p></div>" +
      "</div>" +
      renderListenReviewList(q, result.chosen) +
    "</div>";
  }

  /* ---------------- 渲染：答题 ---------------- */
  function renderChoiceOptions(q, order, result) {
    const isMulti = q.type === "multi";
    const draft = session && session.drafts && Array.isArray(session.drafts[q.id]) ? session.drafts[q.id] : [];
    return '<div class="options' + (isMulti ? " multi" : "") + (q.type === "cloze" ? " bank" : "") + '" role="group" aria-label="选项">' + order.map((origIdx, pos) => {
      const letter = letterOf(pos);
      const isCorrect = q.answers.indexOf(origIdx) >= 0;
      let cls = "";
      let mark = "";
      let selected = false;
      if (result) {
        const chosen = isMulti ? (result.chosen || []).indexOf(origIdx) >= 0 : result.chosenIndex === origIdx;
        if (isCorrect) cls = " correct";
        else if (chosen) cls = " wrong";
        else cls = " dim";
        if (isCorrect) mark = '<span class="option-mark">' + icon("check", 14) + "</span>";
        else if (chosen) mark = '<span class="option-mark">' + icon("x", 14) + "</span>";
      } else if (isMulti) {
        selected = draft.indexOf(origIdx) >= 0;
        if (selected) cls = " selected";
        mark = '<span class="option-mark check-box">' + icon("check", 14) + "</span>";
      }
      const text = q.options[origIdx];
      return '<button type="button" class="option' + cls + '" data-action="' + (isMulti ? "toggle-option" : "select-option") + '" data-orig="' + origIdx + '"' + (result ? " disabled" : "") + (isMulti ? ' aria-pressed="' + (selected ? "true" : "false") + '"' : "") + ">" +
        '<span class="option-letter">' + letter + "</span>" +
        '<span class="option-text">' + escapeHtml(text) + "</span>" +
        mark +
      "</button>";
    }).join("") + "</div>";
  }

  function answerText(q) {
    if (isCloze(q)) {
      return "正确答案：" + q.answers.map(function (a, i) { return (i + 1) + ". " + q.options[a]; }).join("  ");
    }
    if (isListenGroup(q)) {
      return "正确答案：" + q.subQuestions.map(function (s, i) { return (i + 1) + ". " + s.options[s.answer]; }).join("  ");
    }
    if (isSingleAnswer(q)) {
      const idx = q.answers[0];
      return "正确答案：" + letterOf(idx) + ". " + q.options[idx];
    }
    return "正确答案：" + q.answers.map((i) => letterOf(i)).join("、");
  }

  function renderFeedback(q, result, order) {
    const correct = result.correct;
    let title = correct ? "回答正确" : "答错了，已收进错题本";
    if (correct && result.justMastered) title = "答对了，这道错题已掌握";
    let answerLine = "";
    if (isSingleAnswer(q)) {
      const ansIdx = q.answers[0];
      const letter = letterOf(order.indexOf(ansIdx));
      answerLine = "正确答案：<strong class=\"ans-strong\">" + letter + ". " + escapeHtml(q.options[ansIdx]) + "</strong>";
    } else {
      const letters = q.answers.map((i) => letterOf(order.indexOf(i))).sort().join("、");
      answerLine = "正确答案：<strong class=\"ans-strong\">" + letters + "</strong>";
    }

    let extra = "";
    if (!correct) {
      if (isSingleAnswer(q)) {
        const chosenPos = order.indexOf(result.chosenIndex);
        extra = '<p class="your-answer">你的选择：' + letterOf(chosenPos) + ". " + escapeHtml(q.options[result.chosenIndex]) + "</p>";
      } else {
        const chosen = (result.chosen || []).map((i) => letterOf(order.indexOf(i))).sort().join("、");
        extra = '<p class="your-answer">你的选择：' + (chosen || "（未选）") + "</p>";
      }
    }

    return '<div class="feedback ' + (correct ? "correct" : "wrong") + '">' +
      '<div class="feedback-head">' +
        '<span class="feedback-icon">' + icon(correct ? "check" : "x", 17) + "</span>" +
        '<div><strong class="feedback-title">' + title + "</strong><p>" + answerLine + "</p></div>" +
      "</div>" +
      extra +
      '<div class="explain"><span class="explain-label">' + icon("bulb", 14) + ' 解析</span><p>' + formatInline(q.explain) + "</p></div>" +
    "</div>";
  }

  function renderQuiz() {
    if (!session) return "";
    const q = currentQuestion();
    if (!q) return "";
    const result = session.results[q.id];
    const answered = !!result;
    const rec = state.records[q.id];
    const listen = isListenGroup(q);
    const order = (isCloze(q) || listen) ? null : getOrder(q);
    const total = session.ids.length;
    const pct = Math.round(((session.index + 1) / total) * 100);
    const answeredList = Object.values(session.results);
    const correctN = answeredList.filter((r) => r.correct).length;
    const wrongN = answeredList.length - correctN;
    const isMulti = q.type === "multi";
    const draft = session.drafts && Array.isArray(session.drafts[q.id]) ? session.drafts[q.id] : [];
    const audio = q.audioId && SUBJECT.audios ? SUBJECT.audios[q.audioId] : null;
    const passage = q.type === "reading" && q.passageId && SUBJECT.passages ? SUBJECT.passages[q.passageId] : null;
    const cloze = isCloze(q) ? SUBJECT.cloze[q.passageId] : null;
    const cDraft = cloze ? clozeDraft(q) : null;
    const cActive = cloze && !answered ? activeClozeBlank(q, cDraft) : -1;
    const lDraft = listen ? listenDraft(q) : null;
    const lActive = listen && !answered ? activeListenSub(q, lDraft) : -1;

    let modeHint = "按顺序作答";
    if (session.config.mode === "random") modeHint = "题目已乱序";
    else if (session.config.mode === "wrong") modeHint = "错题乱序复习";
    else if (session.config.mode === "single") modeHint = "单题巩固";
    else if (session.config.shuffleOptions) modeHint = "选项已乱序";
    if (cloze && modeHint === "选项已乱序") modeHint = "词库顺序固定";

    const optNote = cloze ? "词库固定，每词一次" : (session.config.shuffleOptions ? "选项乱序" : "选项原序");
    const scope = scopeText(session.config) + " · " + optNote;

    let nextLabel = "跳过本题";
    if (answered) nextLabel = session.index === total - 1 ? "查看结果" : "下一题";
    else if (session.index === total - 1) nextLabel = "查看结果";

    let hint = "";
    if (cloze) hint = answered ? "Enter 继续" : "A–O 填词 · Backspace 取回 · Enter 提交";
    else if (listen) hint = answered ? "Enter 继续" : "A–D / 1–4 选选项 · Enter 提交";
    else if (isMulti) hint = answered ? "Enter 继续" : "A–D 多选，Enter 提交";
    else hint = answered ? "Enter 继续" : "快捷键 A–D / 1–4";

    const masteredBadge = answered && result.correct && rec && rec.inWrongBook && rec.wrongMastered
      ? '<span class="badge badge-mastered">' + icon("check", 12) + " 错题已掌握</span>"
      : "";

    const multiSubmit = isMulti && !answered
      ? '<div class="multi-submit">' +
          '<span class="multi-submit-note">已选 <strong>' + draft.length + '</strong> 项 · 多选题少选、错选均不得分</span>' +
          '<button type="button" class="btn btn-primary" data-action="submit-multi">' + icon("check") + " 提交答案</button>" +
        "</div>"
      : "";

    const clozeSubmit = cloze && !answered ? renderClozeActions(q, cDraft) : "";
    const listenSubmit = listen && !answered ? renderListenActions(q, lDraft) : "";

    const hintText = cloze
      ? "选词填空：点词库里的词，它会自动填入当前空格；点已填的空格可把词取回重填；填满 10 空后统一提交"
      : listen
        ? "听力：先播放音频（可暂停、重听、调语速），逐小题选好答案后点击「提交答案」；提交后会展开听力原文与逐题解析"
        : isMulti
          ? "多选题：选出所有正确选项后点击「提交答案」"
          : q.type === "reading"
            ? "阅读理解：阅读短文后点击选项作答"
            : "点击选项即可作答，作答后显示解析";
    const answerHint = answered ? "" : '<div class="answer-hint">' + icon("target", 14) + hintText + "</div>";

    return '<div class="quiz-wrap">' +
      '<header class="quiz-top">' +
        '<button type="button" class="icon-btn" data-action="exit-quiz" aria-label="退出练习，返回设置">' + icon("arrowLeft") + "</button>" +
        '<div class="quiz-title"><strong>' + escapeHtml(session.label) + "</strong><span>" + escapeHtml(scope) + "</span></div>" +
        '<div class="quiz-top-right">' +
          '<span class="pill good">' + icon("check", 13) + " 答对 " + correctN + "</span>" +
          '<span class="pill bad">' + icon("x", 13) + " 答错 " + wrongN + "</span>" +
        "</div>" +
      "</header>" +
      '<div class="quiz-progress">' +
        '<div class="progress-meta"><span>第 <strong>' + (session.index + 1) + "</strong> / " + total + " 题</span><span>" + modeHint + "</span></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      "</div>" +
      '<article class="question-card' + (answered ? (result.correct ? " is-correct" : " is-wrong") : "") + '">' +
        '<div class="q-meta">' +
          '<span class="badge badge-type ' + q.type + '">' + q.typeLabel + "</span>" +
          '<span class="badge badge-chapter">' + escapeHtml(chapterBadge(q.chapter)) + "</span>" +
          masteredBadge +
          '<span class="q-index">' + (IS_EN ? "Q" + q.number : "原题 " + q.number) + "</span>" +
        "</div>" +
        (audio ? renderAudioPanel(q, audio, listen && answered ? { forceScript: true } : {}) : "") +
        (cloze ? renderClozePassage(q, cloze, answered ? { answered: true, chosen: result.chosen } : { draft: cDraft, active: cActive }) : "") +
        (passage ? renderPassage(passage) : "") +
        '<div class="q-stem">' + formatInline(q.stem) + "</div>" +
        (listen
          ? renderListenGroups(q, answered ? result : null, lDraft, lActive)
          : (cloze ? (answered ? "" : renderClozeBank(q, cDraft)) : renderChoiceOptions(q, order, result))) +
        multiSubmit +
        clozeSubmit +
        listenSubmit +
        (answered ? (cloze ? renderClozeFeedback(q, cloze, result) : listen ? renderListenFeedback(q, result) : renderFeedback(q, result, order)) : answerHint) +
      "</article>" +
      '<div class="quiz-footer">' +
        '<button type="button" class="btn btn-ghost" data-action="prev-question"' + (session.index === 0 ? " disabled" : "") + ">" + icon("arrowLeft") + " 上一题</button>" +
        '<span class="shortcut-hint">' + hint + "</span>" +
        '<button type="button" class="btn ' + (answered ? "btn-primary" : "btn-outline") + '" data-action="next-question">' + nextLabel + " " + icon("arrowRight") + "</button>" +
      "</div>" +
    "</div>";
  }

  /* ---------------- 渲染：错题本 ---------------- */
  function formatUserAnswer(q, ans) {
    if (!ans) return "—";
    if (ans.kind === "cloze") {
      const total = clozeBlankCount(q) || (ans.chosen ? ans.chosen.length : 0);
      const okN = typeof ans.correctCount === "number" ? ans.correctCount : 0;
      return "填对 " + okN + " / " + total + " 空";
    }
    if (ans.kind === "listening") {
      const total = listenCount(q) || (ans.chosen ? ans.chosen.length : 0);
      const okN = typeof ans.correctCount === "number" ? ans.correctCount : 0;
      return "答对 " + okN + " / " + total + " 小题";
    }
    if (ans.kind === "single") {
      const idx = ans.chosenIndex;
      if (idx == null || !q.options[idx]) return "—";
      return letterOf(idx) + ". " + truncate(q.options[idx], 42);
    }
    if (ans.kind === "multi") {
      const chosen = (ans.chosen || []).slice().sort((a, b) => a - b);
      if (!chosen.length) return "—";
      return chosen.map((i) => letterOf(i)).join("、");
    }
    return "—";
  }

  function renderWrongDetail(q, rec) {
    const ans = rec.lastAnswer;
    const chosen = ans ? (ans.kind === "single" ? [ans.chosenIndex] : ans.kind === "multi" ? (ans.chosen || []) : []) : [];
    const audio = q.audioId && SUBJECT.audios ? SUBJECT.audios[q.audioId] : null;
    const passage = q.type === "reading" && q.passageId && SUBJECT.passages ? SUBJECT.passages[q.passageId] : null;
    const cloze = isCloze(q) ? SUBJECT.cloze[q.passageId] : null;
    if (cloze) {
      const picked = ans && ans.kind === "cloze" && Array.isArray(ans.chosen) ? ans.chosen : null;
      return '<div class="wrong-detail">' +
        renderClozePassage(q, cloze, { answered: true, chosen: picked }) +
        '<div class="detail-answer"><strong>你的上次作答：</strong>' + escapeHtml(formatUserAnswer(q, ans)) + "</div>" +
        renderClozeReviewList(q, cloze, picked) +
        renderWordGloss(q, cloze) +
      "</div>";
    }
    if (isListenGroup(q)) {
      const picked = ans && ans.kind === "listening" && Array.isArray(ans.chosen) ? ans.chosen : null;
      const shown = picked || q.subQuestions.map(function (s) { return s.answer; });
      return '<div class="wrong-detail">' +
        (audio ? renderAudioPanel(q, audio, { forceScript: true }) : "") +
        '<div class="q-stem">' + formatInline(q.stem) + "</div>" +
        renderListenGroups(q, { chosen: shown, silent: !picked }, null, -1) +
        '<div class="detail-answer"><strong>你的上次作答：</strong>' + escapeHtml(formatUserAnswer(q, ans)) + "</div>" +
        renderListenReviewList(q, picked) +
      "</div>";
    }
    const optionsHtml = '<div class="options' + (q.type === "multi" ? " multi" : "") + '">' + q.options.map((text, idx) => {
      const isCorrect = q.answers.indexOf(idx) >= 0;
      const isUserWrong = chosen.indexOf(idx) >= 0 && !isCorrect;
      const cls = isCorrect ? " correct" : isUserWrong ? " wrong" : " dim";
      const mark = isCorrect ? icon("check", 14) : isUserWrong ? icon("x", 14) : "";
      return '<div class="option' + cls + '"><span class="option-letter">' + letterOf(idx) + '</span><span class="option-text">' + escapeHtml(text) + '</span><span class="option-mark">' + mark + "</span></div>";
    }).join("") + "</div>";
    const userAnswer = formatUserAnswer(q, ans);
    return '<div class="wrong-detail">' +
      (audio ? renderAudioPanel(q, audio, { forceScript: true }) : "") +
      (passage ? renderPassage(passage) : "") +
      '<div class="q-stem">' + formatInline(q.stem) + "</div>" +
      optionsHtml +
      '<div class="detail-answer"><strong>你的上次作答：</strong>' + escapeHtml(userAnswer) + "</div>" +
      '<div class="detail-answer"><strong>' + escapeHtml(answerText(q)) + "</strong></div>" +
      '<div class="detail-explain"><b>解析：</b>' + formatInline(q.explain) + "</div>" +
    "</div>";
  }

  function wrongCardTitle(q) {
    if (isCloze(q)) return SUBJECT.cloze[q.passageId].title + "（" + clozeBlankCount(q) + " 空）";
    if (isListenGroup(q)) {
      const a = SUBJECT.audios && SUBJECT.audios[q.audioId];
      return (a ? a.kind + " · " + a.title : "听力") + "（" + listenCount(q) + " 小题）";
    }
    return truncate(q.stem, 130);
  }

  function renderWrongCard(q, rec) {
    const open = !!ui.expandedWrong[q.id];
    const badge = rec.wrongMastered
      ? '<span class="badge badge-mastered">' + icon("check", 12) + " 已掌握</span>"
      : '<span class="badge badge-pending">待复习</span>';
    return '<article class="wrong-card' + (rec.wrongMastered ? " mastered" : "") + '">' +
      '<div class="q-meta">' +
        '<span class="badge badge-type ' + q.type + '">' + q.typeLabel + "</span>" +
        '<span class="badge badge-chapter">' + escapeHtml(chapterBadge(q.chapter)) + "</span>" +
        badge +
        '<span class="wrong-count">错 ' + rec.wrongCount + " 次</span>" +
      "</div>" +
      '<h3 class="wrong-stem">' + escapeHtml(wrongCardTitle(q)) + "</h3>" +
      '<div class="wrong-meta-line"><span>最近作答：' + formatDateTime(rec.lastAt) + "</span><span>你的答案：<b>" + escapeHtml(formatUserAnswer(q, rec.lastAnswer)) + "</b></span></div>" +
      '<div class="wrong-actions">' +
        '<button type="button" class="btn btn-sm btn-primary-soft" data-action="practice-one" data-qid="' + q.id + '">' + icon("play", 14) + " 练这题</button>" +
        '<button type="button" class="btn btn-sm btn-ghost" data-action="toggle-wrong-detail" data-qid="' + q.id + '">' + (open ? "收起解析" : "查看解析") + " " + icon(open ? "chevronUp" : "chevronDown", 14) + "</button>" +
        '<button type="button" class="btn btn-sm btn-text-danger" data-action="remove-wrong" data-qid="' + q.id + '">' + icon("trash", 14) + " 移出</button>" +
      "</div>" +
      (open ? renderWrongDetail(q, rec) : "") +
    "</article>";
  }

  function renderWrongEmpty(allWrong, pending, mastered) {
    let title = "错题本还是空的";
    let desc = "答错的题会自动收进来。去刷一组题，遇到不确定的题目也别怕错，错题本会帮你记住它们。";
    let cta = '<button type="button" class="btn btn-primary" data-action="quick-random">' + icon("shuffle") + " 随机来一组</button>";
    let art = icon("book", 32);
    let artClass = "";

    if (allWrong.length) {
      if (ui.wrongType !== "all") {
        title = "这个题型下没有错题";
        desc = "换一个题型筛选，或者看看全部错题。";
        cta = '<button type="button" class="btn btn-primary" data-action="set-wrong-type" data-type="all">查看全部题型</button>';
      } else if (ui.wrongTab === "pending" && mastered.length) {
        title = "待复习的错题清空了";
        desc = "所有错题都已经复习并答对，已归入「已掌握」。想再巩固一遍，也可以去已掌握里看看。";
        cta = '<button type="button" class="btn btn-primary" data-action="set-wrong-tab" data-tab="mastered">查看已掌握</button>';
        art = icon("checkCircle", 32);
        artClass = " good";
      } else if (ui.wrongTab === "mastered") {
        title = "还没有已掌握的错题";
        desc = "在错题复习中答对，或在普通练习中再次答对，错题就会自动进入「已掌握」。";
        cta = pending.length
          ? '<button type="button" class="btn btn-primary" data-action="review-wrong">' + icon("rotate") + " 复习待巩固错题</button>"
          : '<button type="button" class="btn btn-primary" data-action="quick-random">' + icon("shuffle") + " 随机来一组</button>";
      }
    }
    return '<div class="empty-state"><div class="empty-art' + artClass + '">' + art + "</div><h3>" + title + "</h3><p>" + desc + "</p>" + cta + "</div>";
  }

  function renderWrong() {
    const allWrong = questions
      .filter((q) => state.records[q.id] && state.records[q.id].inWrongBook)
      .sort((a, b) => (state.records[b.id].lastAt || 0) - (state.records[a.id].lastAt || 0));
    const pending = allWrong.filter((q) => !state.records[q.id].wrongMastered);
    const mastered = allWrong.filter((q) => state.records[q.id].wrongMastered);
    const totalWrongAttempts = questions.reduce((sum, q) => sum + ((state.records[q.id] && state.records[q.id].wrongCount) || 0), 0);

    let byTab;
    if (ui.wrongTab === "mastered") byTab = mastered;
    else if (ui.wrongTab === "all") byTab = allWrong;
    else byTab = pending;
    const shown = ui.wrongType === "all" ? byTab : byTab.filter((q) => q.type === ui.wrongType);

    return (
      '<header class="page-head">' +
        '<div><p class="eyebrow">MISTAKE BOOK</p><h1>错题本</h1><p class="page-desc">答错的题会自动收进来；在复习中答对后进入「已掌握」，也可以手动移出。错题记录同样只保存在当前浏览器。</p></div>' +
        '<div class="page-head-actions">' +
          (pending.length ? '<button type="button" class="btn btn-primary" data-action="review-wrong">' + icon("rotate") + " 复习待巩固（" + pending.length + "）</button>" : "") +
          (mastered.length ? '<button type="button" class="btn btn-ghost" data-action="clear-mastered">' + icon("trash") + " 清空已掌握</button>" : "") +
        "</div>" +
      "</header>" +
      '<div class="wrong-summary">' +
        '<div class="mini-stat pending"><span>待复习</span><strong>' + pending.length + "</strong><small>道错题等待巩固</small></div>" +
        '<div class="mini-stat mastered"><span>已掌握</span><strong>' + mastered.length + "</strong><small>复习答对后自动归类</small></div>" +
        '<div class="mini-stat"><span>累计错答</span><strong>' + totalWrongAttempts + "</strong><small>所有题目的错误次数</small></div>" +
      "</div>" +
      '<div class="wrong-toolbar">' +
        '<div class="tabs" role="tablist" aria-label="错题状态">' +
          '<button type="button" class="tab' + (ui.wrongTab === "pending" ? " active" : "") + '" data-action="set-wrong-tab" data-tab="pending">待复习 <em>' + pending.length + "</em></button>" +
          '<button type="button" class="tab' + (ui.wrongTab === "mastered" ? " active" : "") + '" data-action="set-wrong-tab" data-tab="mastered">已掌握 <em>' + mastered.length + "</em></button>" +
          '<button type="button" class="tab' + (ui.wrongTab === "all" ? " active" : "") + '" data-action="set-wrong-tab" data-tab="all">全部错题 <em>' + allWrong.length + "</em></button>" +
        "</div>" +
        '<div class="chips" aria-label="按题型筛选">' +
          '<button type="button" class="chip' + (ui.wrongType === "all" ? " active" : "") + '" data-action="set-wrong-type" data-type="all">全部题型</button>' +
          (SUBJECT.types
            ? SUBJECT.types.map(function (t) {
                return '<button type="button" class="chip' + (ui.wrongType === t.key ? " active" : "") + '" data-action="set-wrong-type" data-type="' + t.key + '">' + escapeHtml(t.label) + "</button>";
              }).join("")
            : '<button type="button" class="chip' + (ui.wrongType === "single" ? " active" : "") + '" data-action="set-wrong-type" data-type="single">单选题</button>' +
              '<button type="button" class="chip' + (ui.wrongType === "multi" ? " active" : "") + '" data-action="set-wrong-type" data-type="multi">多选题</button>') +
        "</div>" +
      "</div>" +
      (shown.length
        ? '<div class="wrong-list">' + shown.map((q) => renderWrongCard(q, state.records[q.id])).join("") + "</div>"
        : renderWrongEmpty(allWrong, pending, mastered))
    );
  }

  /* ---------------- 渲染：主观题 ---------------- */
  function subjKindClass(kind) {
    return kind === "简答" ? "jd" : kind === "论述" ? "ld" : kind === "汉译英" ? "hy" : "cl";
  }

  function subjHeadline(s) {
    if (s.material.length) {
      const first = s.material.find((p) => !/^材料\d+$/.test(p)) || "";
      return truncate(first, 96);
    }
    return truncate(s.prompt[0] || "", 110);
  }

  function isAnsHead(text) {
    return /^[（(]\d+[）)]/.test(text) && /[：:]$/.test(text) && text.length < 46;
  }

  function renderSubjDetail(s) {
    const materialHtml = s.material.length
      ? '<div class="subj-material"><span class="subj-block-label">' + icon("book", 14) + ' 材料</span>' +
          s.material.map((p) => {
            if (/^材料\d+$/.test(p)) return '<p class="material-head">' + escapeHtml(p) + "</p>";
            if (/^——/.test(p)) return '<p class="material-source">' + escapeHtml(p) + "</p>";
            return "<p>" + escapeHtml(p) + "</p>";
          }).join("") +
        "</div>"
      : "";
    const promptHtml = '<div class="subj-prompt"><span class="subj-block-label">' + icon("edit", 14) + ' 题目</span>' +
      s.prompt.map((p) => "<p>" + escapeHtml(p) + "</p>").join("") +
      "</div>";
    const answerHtml = '<div class="subj-answer"><span class="subj-block-label">' + icon("bulb", 14) + ' 参考答案</span>' +
      s.answer.map((p) => "<p" + (isAnsHead(p) ? ' class="ans-head"' : "") + ">" + escapeHtml(p) + "</p>").join("") +
      "</div>";
    return '<div class="subj-detail">' + materialHtml + promptHtml + answerHtml + "</div>";
  }

  function renderSubjCard(s) {
    const mastered = isSubjMastered(s.id);
    const open = !!ui.expandedSubj[s.id];
    const badge = mastered
      ? '<span class="badge badge-mastered">' + icon("check", 12) + " 已掌握</span>"
      : '<span class="badge badge-pending">待背诵</span>';
    return '<article class="subj-card' + (mastered ? " mastered" : "") + '" id="subj-' + s.id + '">' +
      '<div class="q-meta">' +
        '<span class="badge badge-kind ' + subjKindClass(s.kind) + '">' + s.kind + "</span>" +
        '<span class="badge badge-chapter">' + escapeHtml(chapterBadge(s.chapter)) + "</span>" +
        badge +
        '<span class="q-index">原题 ' + s.number + "</span>" +
      "</div>" +
      (open ? "" : '<h3 class="subj-title">' + escapeHtml(subjHeadline(s)) + "</h3>") +
      (open ? renderSubjDetail(s) : "") +
      '<div class="subj-actions"' + (open ? ' style="margin-top:14px"' : "") + ">" +
        '<button type="button" class="btn btn-sm btn-primary-soft" data-action="toggle-subj" data-id="' + s.id + '">' + icon(open ? "eyeOff" : "eye", 14) + (open ? " 收起答案" : " 查看参考答案") + "</button>" +
        '<button type="button" class="btn btn-sm btn-ghost" data-action="toggle-subj-mastered" data-id="' + s.id + '">' + icon(mastered ? "rotate" : "check", 14) + (mastered ? " 取消已掌握" : " 标记已掌握") + "</button>" +
      "</div>" +
    "</article>";
  }

  function renderSubjective() {
    if (IS_EN) return renderTranslationPage();
    const stats = getSubjStats();
    const kindCount = { "简答": 0, "论述": 0, "材料分析": 0 };
    subjective.forEach((s) => { kindCount[s.kind] = (kindCount[s.kind] || 0) + 1; });

    const shown = subjective.filter((s) => {
      if (ui.subjKind !== "all" && s.kind !== ui.subjKind) return false;
      if (ui.subjChapter !== null && s.chapter !== ui.subjChapter) return false;
      if (ui.subjStatus === "mastered" && !isSubjMastered(s.id)) return false;
      if (ui.subjStatus === "pending" && isSubjMastered(s.id)) return false;
      return true;
    });

    const chapterOptions = '<option value="all"' + (ui.subjChapter === null ? " selected" : "") + ">全部章节</option>" +
      chapters.map((ch) => '<option value="' + ch.id + '"' + (ui.subjChapter === ch.id ? " selected" : "") + ">" + escapeHtml(ch.label + " · " + ch.name) + "</option>").join("");

    const listHtml = shown.length
      ? '<div class="subj-list">' + shown.map(renderSubjCard).join("") + "</div>"
      : '<div class="empty-state subj-empty"><div class="empty-art">' + icon("clipboard", 32) + "</div><h3>没有符合条件的主观题</h3><p>换个题型、章节或背诵状态筛选试试；也可以直接随机抽一道。</p><button type=\"button\" class=\"btn btn-primary\" data-action=\"reset-subj-filters\">重置筛选</button></div>";

    return (
      '<header class="page-head">' +
        '<div><p class="eyebrow">SUBJECTIVE RECITATION</p><h1>主观题背诵</h1><p class="page-desc">' + subjKindText + '共 ' + SUBJ_TOTAL + ' 道，参考答案来自题库文档。先自己梳理要点，再展开对照；标记「已掌握」后可用于筛选复习。</p></div>' +
        '<div class="subj-head-actions">' +
          '<button type="button" class="btn btn-primary" data-action="random-subj">' + icon("shuffle") + " 随机抽一题</button>" +
        "</div>" +
      "</header>" +
      '<div class="wrong-summary">' +
        '<div class="mini-stat"><span>主观题总数</span><strong>' + stats.total + "</strong><small>" + subjKindStat + "</small></div>" +
        '<div class="mini-stat mastered"><span>已掌握</span><strong>' + stats.mastered + "</strong><small>标记为已背诵</small></div>" +
        '<div class="mini-stat pending"><span>待背诵</span><strong>' + stats.pending + "</strong><small>还没标记掌握</small></div>" +
      "</div>" +
      '<div class="subj-filters">' +
        '<div class="subj-filter-row"><label>题型</label><div class="chips">' +
          '<button type="button" class="chip' + (ui.subjKind === "all" ? " active" : "") + '" data-action="set-subj-kind" data-kind="all">全部 ' + SUBJ_TOTAL + "</button>" +
          SUBJ_KINDS.map(function (k) {
            return '<button type="button" class="chip' + (ui.subjKind === k ? " active" : "") + '" data-action="set-subj-kind" data-kind="' + k + '">' + k + " " + kindCount[k] + "</button>";
          }).join("") +
        "</div></div>" +
        '<div class="subj-filter-row"><label>状态</label><div class="chips">' +
          '<button type="button" class="chip' + (ui.subjStatus === "all" ? " active" : "") + '" data-action="set-subj-status" data-status="all">全部</button>' +
          '<button type="button" class="chip' + (ui.subjStatus === "pending" ? " active" : "") + '" data-action="set-subj-status" data-status="pending">待背诵 ' + stats.pending + "</button>" +
          '<button type="button" class="chip' + (ui.subjStatus === "mastered" ? " active" : "") + '" data-action="set-subj-status" data-status="mastered">已掌握 ' + stats.mastered + "</button>" +
        "</div></div>" +
        '<div class="subj-filter-row"><label for="subj-chapter-select">章节</label><div class="select-wrap"><select id="subj-chapter-select" aria-label="按章节筛选主观题">' + chapterOptions + "</select>" + icon("chevronDown", 16) + "</div></div>" +
      "</div>" +
      listHtml
    );
  }

  /* ---------------- 渲染：汉译英 ---------------- */
  function normalizeEnText(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z0-9' ]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function gradeTranslation(text, s) {
    const norm = normalizeEnText(text);
    const padded = " " + norm + " ";
    const matched = [];
    const missed = [];
    s.keyPoints.forEach(function (pt) {
      const ok = pt.alts.some(function (alt) {
        const a = normalizeEnText(alt);
        if (!a) return false;
        if (a.indexOf(" ") >= 0) return padded.indexOf(" " + a + " ") >= 0 || norm.indexOf(a) >= 0;
        return padded.indexOf(" " + a + " ") >= 0;
      });
      if (ok) matched.push(pt.label);
      else missed.push(pt.label);
    });
    const score = s.keyPoints.length ? Math.round((matched.length / s.keyPoints.length) * 100) : 0;
    return { score: score, matched: matched, missed: missed, passed: score >= 60 };
  }

  function submitTranslation(id) {
    const s = subjById[id];
    if (!s) return;
    const input = document.getElementById("trans-input-" + id);
    const text = (input ? input.value : (ui.transDrafts[id] || "")).trim();
    if (!text) {
      showToast("请先输入英文译文再提交", "warn");
      return;
    }
    const res = gradeTranslation(text, s);
    const prev = state.subjective[id] || {};
    state.subjective[id] = {
      mastered: !!prev.mastered || res.passed,
      lastText: text,
      lastScore: res.score,
      lastMatched: res.matched,
      lastMissed: res.missed,
      lastAt: Date.now(),
      at: prev.at || Date.now()
    };
    ui.transDrafts[id] = text;
    const key = dateKey();
    state.activity[key] = (state.activity[key] || 0) + 1;
    saveState();
    showToast(res.passed ? (prev.mastered ? "要点基本齐全，继续保持" : "要点基本齐全，已自动标记为掌握") : "还差一些要点，对照参考译文再试试", res.passed ? "success" : "warn");
    render({ keepScroll: true });
  }

  function toggleRef(id) {
    const st = state.subjective[id];
    const hasAttempt = !!(st && st.lastText);
    const cur = ui.showRef[id] !== undefined ? ui.showRef[id] : hasAttempt;
    ui.showRef[id] = !cur;
    render({ keepScroll: true });
  }

  function renderTransCard(s) {
    const st = state.subjective[s.id] || {};
    const mastered = !!st.mastered;
    const hasAttempt = typeof st.lastText === "string" && st.lastText.length > 0;
    const draft = ui.transDrafts[s.id] !== undefined ? ui.transDrafts[s.id] : (hasAttempt ? st.lastText : "");
    const showRef = ui.showRef[s.id] !== undefined ? ui.showRef[s.id] : hasAttempt;
    const zh = s.prompt.join("");
    const ref = s.answer.join("");
    const matched = Array.isArray(st.lastMatched) ? st.lastMatched : [];
    const pointsHtml = s.keyPoints.map(function (pt) {
      const ok = matched.indexOf(pt.label) >= 0;
      return '<span class="kp' + (ok ? " ok" : " miss") + '">' + (ok ? icon("check", 12) : "·") + " " + escapeHtml(pt.label) + "</span>";
    }).join("");
    const resultHtml = hasAttempt
      ? '<div class="trans-result ' + (st.lastScore >= 60 ? "pass" : "fail") + '">' +
          '<div class="trans-result-head"><strong>' + (st.lastScore >= 60 ? "要点基本齐全" : "要点还不完整") + "</strong><span>要点命中 " + matched.length + " / " + s.keyPoints.length + " · " + st.lastScore + "%</span></div>" +
          '<div class="trans-points">' + pointsHtml + "</div>" +
          '<div class="trans-user"><b>你的译文</b><p>' + escapeHtml(st.lastText) + "</p></div>" +
        "</div>"
      : "";
    const refHtml = showRef
      ? '<div class="trans-ref"><span class="subj-block-label">' + icon("bulb", 14) + ' 参考译文</span><p>' + escapeHtml(ref) + "</p></div>"
      : "";
    return '<article class="trans-card' + (mastered ? " mastered" : "") + '" id="subj-' + s.id + '">' +
      '<div class="q-meta">' +
        '<span class="badge badge-kind hy">汉译英</span>' +
        '<span class="badge badge-chapter">' + escapeHtml(chapterBadge(s.chapter)) + "</span>" +
        (mastered ? '<span class="badge badge-mastered">' + icon("check", 12) + " 已掌握</span>" : '<span class="badge badge-pending">待练习</span>') +
        '<span class="q-index">原题 ' + s.number + "</span>" +
      "</div>" +
      '<div class="trans-prompt"><span class="subj-block-label">' + icon("edit", 14) + ' 中文原句</span><p>' + escapeHtml(zh) + "</p></div>" +
      '<textarea class="trans-input" id="trans-input-' + s.id + '" data-id="' + s.id + '" rows="3" spellcheck="false" placeholder="在这里输入你的英文译文…" aria-label="输入英文译文">' + escapeHtml(draft) + "</textarea>" +
      '<div class="trans-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="submit-trans" data-id="' + s.id + '">' + icon("check", 14) + " " + (hasAttempt ? "重新提交" : "提交译文") + "</button>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="toggle-ref" data-id="' + s.id + '">' + icon(showRef ? "eyeOff" : "eye", 14) + (showRef ? " 隐藏参考译文" : " 查看参考译文") + "</button>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="toggle-subj-mastered" data-id="' + s.id + '">' + icon(mastered ? "rotate" : "check", 14) + (mastered ? " 取消已掌握" : " 标记已掌握") + "</button>" +
        '<span class="trans-tip">Ctrl + Enter 提交</span>' +
      "</div>" +
      resultHtml +
      refHtml +
    "</article>";
  }

  function renderTranslationPage() {
    const stats = getSubjStats();
    const shown = subjective.filter(function (s) {
      if (ui.subjChapter !== null && s.chapter !== ui.subjChapter) return false;
      if (ui.subjStatus === "mastered" && !isSubjMastered(s.id)) return false;
      if (ui.subjStatus === "pending" && isSubjMastered(s.id)) return false;
      return true;
    });
    const chapterOptions = '<option value="all"' + (ui.subjChapter === null ? " selected" : "") + ">全部" + CHAPTER_WORD + "</option>" +
      chapters.map(function (ch) {
        return '<option value="' + ch.id + '"' + (ui.subjChapter === ch.id ? " selected" : "") + ">" + escapeHtml(ch.label + " · " + ch.name) + "</option>";
      }).join("");
    const listHtml = shown.length
      ? '<div class="trans-list">' + shown.map(renderTransCard).join("") + "</div>"
      : '<div class="empty-state subj-empty"><div class="empty-art">' + icon("edit", 32) + '</div><h3>没有符合条件的句子</h3><p>换个单元或状态筛选试试；也可以直接随机抽一句。</p><button type="button" class="btn btn-primary" data-action="reset-subj-filters">重置筛选</button></div>';

    return (
      '<header class="page-head">' +
        '<div><p class="eyebrow">TRANSLATION PRACTICE</p><h1>汉译英</h1><p class="page-desc">前四单元翻译练习共 ' + SUBJ_TOTAL + ' 句，考试从中选 5 句。输入英文译文后提交，系统按关键要点自动比对并给出参考译文；标为「已掌握」后可筛选复习。</p></div>' +
        '<div class="subj-head-actions"><button type="button" class="btn btn-primary" data-action="random-subj">' + icon("shuffle") + " 随机抽一句</button></div>" +
      "</header>" +
      '<div class="wrong-summary">' +
        '<div class="mini-stat"><span>句子总数</span><strong>' + stats.total + "</strong><small>Unit 1–4 · 每单元 6 句</small></div>" +
        '<div class="mini-stat mastered"><span>已掌握</span><strong>' + stats.mastered + "</strong><small>要点齐全或手动标记</small></div>" +
        '<div class="mini-stat pending"><span>待练习</span><strong>' + stats.pending + "</strong><small>还没掌握的句子</small></div>" +
      "</div>" +
      '<div class="subj-filters">' +
        '<div class="subj-filter-row"><label>状态</label><div class="chips">' +
          '<button type="button" class="chip' + (ui.subjStatus === "all" ? " active" : "") + '" data-action="set-subj-status" data-status="all">全部 ' + SUBJ_TOTAL + "</button>" +
          '<button type="button" class="chip' + (ui.subjStatus === "pending" ? " active" : "") + '" data-action="set-subj-status" data-status="pending">待练习 ' + stats.pending + "</button>" +
          '<button type="button" class="chip' + (ui.subjStatus === "mastered" ? " active" : "") + '" data-action="set-subj-status" data-status="mastered">已掌握 ' + stats.mastered + "</button>" +
        "</div></div>" +
        '<div class="subj-filter-row"><label for="subj-chapter-select">' + CHAPTER_WORD + '</label><div class="select-wrap"><select id="subj-chapter-select" aria-label="按单元筛选">' + chapterOptions + "</select>" + icon("chevronDown", 16) + "</div></div>" +
      "</div>" +
      listHtml
    );
  }

  /* ---------------- 渲染：结果页 ---------------- */
  function renderSummary() {
    const s = state.lastSummary;
    if (!s) return "";
    const r = 54;
    const c = 2 * Math.PI * r;
    const pct = Math.min(100, Math.max(0, s.accuracy));
    const offset = c * (1 - pct / 100);
    const isWrongMode = s.mode === "wrong" || s.mode === "single";
    let verdict = "别急，把错题过一遍就是进步。";
    if (s.correct + s.wrong === 0) verdict = "这组题还没有作答，下次试着先选一个答案。";
    else if (s.accuracy >= 90) verdict = "太稳了，继续保持这个手感！";
    else if (s.accuracy >= 75) verdict = "不错，离全对只差一点。";
    else if (s.accuracy >= 60) verdict = "基础在线，把错题再巩固一下。";

    const clozeMap = {};
    (s.clozeReview || []).forEach(function (cr) { clozeMap[cr.id] = cr; });
    const listenMap = {};
    (s.listenReview || []).forEach(function (lr) { listenMap[lr.id] = lr; });

    const wrongItems = s.wrongIds.map((id) => {
      const q = byId[id];
      if (!q) return "";
      let title = truncate(q.stem, 100);
      let sub = q.typeLabel + " · " + escapeHtml(chapterBadge(q.chapter)) + " · " + escapeHtml(truncate(answerText(q), 90));
      if (isCloze(q)) {
        const cr = clozeMap[id];
        title = "选词填空 · " + SUBJECT.cloze[q.passageId].title;
        sub = "选词填空 · " + escapeHtml(chapterBadge(q.chapter)) + " · 填对 " + (cr && cr.chosen ? cr.correctCount : 0) + " / " + clozeBlankCount(q) + " 空";
      } else if (isListenGroup(q)) {
        const lr = listenMap[id];
        const a = SUBJECT.audios && SUBJECT.audios[q.audioId];
        title = "听力 · " + (a ? a.kind + " · " + a.title : "");
        sub = "听力 · " + escapeHtml(chapterBadge(q.chapter)) + " · 答对 " + (lr && lr.chosen ? lr.correctCount : 0) + " / " + listenCount(q) + " 小题";
      }
      return '<div class="summary-wrong-item">' +
        '<div><p>' + escapeHtml(title) + "</p><span>" + sub + "</span></div>" +
        '<button type="button" class="btn btn-sm btn-ghost" data-action="practice-one" data-qid="' + q.id + '">练这题</button>' +
      "</div>";
    }).join("");

    const clozeRecaps = (s.clozeReview || []).map(function (cr) {
      const q = byId[cr.id];
      if (!q || !isCloze(q)) return "";
      const cloze = SUBJECT.cloze[q.passageId];
      const chosen = Array.isArray(cr.chosen) ? cr.chosen : null;
      const okN = chosen ? q.answers.filter(function (a, i) { return chosen[i] === a; }).length : 0;
      const status = !cr.answered
        ? '<span class="badge badge-pending">未作答</span>'
        : okN === cr.total
          ? '<span class="badge badge-mastered">' + icon("check", 12) + " 全部填对</span>"
          : '<span class="badge badge-pending">填对 ' + okN + " / " + cr.total + " 空</span>";
      return '<details class="cloze-recap" open>' +
        '<summary><span class="cloze-recap-title">' + escapeHtml(cloze.title) + '</span><span class="cloze-recap-meta">' + escapeHtml(chapterBadge(q.chapter)) + " · " + cr.total + " 空</span>" + status + "</summary>" +
        renderClozePassage(q, cloze, { answered: true, chosen: chosen }) +
        renderClozeReviewList(q, cloze, chosen) +
        renderWordGloss(q, cloze) +
      "</details>";
    }).join("");

    const listenRecaps = (s.listenReview || []).map(function (lr) {
      const q = byId[lr.id];
      if (!q || !isListenGroup(q)) return "";
      const audio = SUBJECT.audios && SUBJECT.audios[q.audioId];
      if (!audio) return "";
      const chosen = Array.isArray(lr.chosen) ? lr.chosen : null;
      const okN = chosen ? q.subQuestions.filter(function (sub, i) { return chosen[i] === sub.answer; }).length : 0;
      const status = !lr.answered
        ? '<span class="badge badge-pending">未作答</span>'
        : okN === lr.total
          ? '<span class="badge badge-mastered">' + icon("check", 12) + " 全部答对</span>"
          : '<span class="badge badge-pending">答对 ' + okN + " / " + lr.total + " 小题</span>";
      const shown = chosen || q.subQuestions.map(function (sub) { return sub.answer; });
      return '<details class="cloze-recap listen-recap" open>' +
        '<summary><span class="cloze-recap-title">' + escapeHtml(audio.kind + " · " + audio.title) + '</span><span class="cloze-recap-meta">' + escapeHtml(chapterBadge(q.chapter)) + " · " + lr.total + " 小题</span>" + status + "</summary>" +
        renderAudioPanel(q, audio, { forceScript: true }) +
        renderListenGroups(q, { chosen: shown, silent: !chosen }, null, -1) +
        renderListenReviewList(q, chosen) +
      "</details>";
    }).join("");

    return (
      '<header class="page-head" style="justify-content:center;text-align:center;margin-bottom:20px">' +
        '<div><p class="eyebrow">SESSION COMPLETE</p><h1>' + (s.mode === "wrong" ? "错题复习完成" : s.mode === "single" ? "单题练习完成" : "这组题刷完了") + "</h1></div>" +
      "</header>" +
      '<section class="panel summary-card">' +
        '<div class="summary-ring">' +
          '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="track" cx="60" cy="60" r="54" fill="none" stroke-width="9"/><circle class="progress" cx="60" cy="60" r="54" fill="none" stroke-width="9" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"/></svg>' +
          '<div class="summary-ring-center"><strong>' + s.accuracy + '%</strong><span>正确率</span></div>' +
        "</div>" +
        '<div class="summary-main">' +
          '<h2 class="summary-title">' + verdict + "</h2>" +
          '<p class="summary-sub">' + escapeHtml(s.label) + " · 共 " + s.total + " 题 · 用时 " + formatDuration(s.duration) + (s.skipped ? " · 未作答 " + s.skipped + " 题" : "") + "</p>" +
          '<div class="summary-stats">' +
            '<div><strong class="text-green">' + s.correct + "</strong><span>答对</span></div>" +
            '<div><strong class="text-red">' + s.wrong + "</strong><span>答错</span></div>" +
            "<div><strong>" + s.skipped + "</strong><span>未作答</span></div>" +
          "</div>" +
          ((s.mode === "wrong" || s.mode === "single") && s.masteredCount
            ? '<p class="mastered-note">' + icon("checkCircle", 14) + " 本次有 " + s.masteredCount + " 道错题回答正确，已移入「已掌握」</p>"
            : "") +
        "</div>" +
      "</section>" +
      (s.wrongIds.length
        ? '<section class="panel summary-wrong"><div class="panel-head"><h3>本次答错的题</h3><span class="muted">' + s.wrongIds.length + " 题</span></div>" + wrongItems + "</section>"
        : '<div class="panel summary-wrong"><div class="recent-empty"><span class="mini-ring">' + icon("check") + "</span><span>" + (s.correct + s.wrong > 0 ? "已作答的题目全部正确，保持这个手感。" : "没有答错的题目。") + "</span></div></div>") +
      (clozeRecaps
        ? '<section class="panel summary-cloze"><div class="panel-head"><h3>选词填空回顾</h3><span class="muted">' + (s.clozeReview || []).length + " 篇 · 结算后展示每空答案、解析与词语意思</span></div>" + clozeRecaps + "</section>"
        : "") +
      (listenRecaps
        ? '<section class="panel summary-cloze summary-listen"><div class="panel-head"><h3>听力回顾</h3><span class="muted">' + (s.listenReview || []).length + " 段 · 结算后展开听力原文、答案与解析</span></div>" + listenRecaps + "</section>"
        : "") +
      '<div class="summary-actions">' +
        (isWrongMode
          ? '<button type="button" class="btn btn-primary" data-action="review-wrong">' + icon("rotate") + ' 继续复习未掌握</button><a class="btn btn-ghost" href="#/wrong">返回错题本</a>'
          : '<button type="button" class="btn btn-primary" data-action="repeat-session">' + icon("rotate") + ' 再来一组</button><a class="btn btn-ghost" href="#/practice">调整范围</a>') +
        '<a class="btn btn-ghost" href="#/home">回到总览</a>' +
      "</div>"
    );
  }

  /* ---------------- 渲染入口 ---------------- */
  function render(opts) {
    opts = opts || {};
    const y = window.scrollY;
    document.body.dataset.route = ui.route;
    let page = "";
    if (ui.route === "practice") page = renderPractice();
    else if (ui.route === "quiz") page = renderQuiz();
    else if (ui.route === "wrong") page = renderWrong();
    else if (ui.route === "subjective") page = renderSubjective();
    else if (ui.route === "summary") page = renderSummary();
    else page = renderHome();

    app.innerHTML = '<div class="app-shell">' + renderSidebar() + '<main class="main"><div class="page">' + page + "</div></main>" + renderBottomNav() + "</div>";
    renderModal();
    syncAudioUI();
    if (opts.keepScroll) window.scrollTo(0, y);
    else window.scrollTo(0, 0);

    if (opts.feedback) {
      window.requestAnimationFrame(function () {
        const fb = document.querySelector(".feedback");
        if (!fb) return;
        const rect = fb.getBoundingClientRect();
        if (rect.bottom > window.innerHeight - 86) {
          fb.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }
  }

  /* ---------------- 路由 ---------------- */
  const ROUTES = ["home", "practice", "quiz", "wrong", "subjective", "summary"];

  function parseRoute() {
    const raw = (location.hash || "").replace(/^#\/?/, "").split("?")[0];
    return ROUTES.indexOf(raw) >= 0 ? raw : "home";
  }

  function navigate(route) {
    const target = "#/" + route;
    if (location.hash === target) onRouteChange();
    else location.hash = target;
  }

  function onRouteChange() {
    const route = parseRoute();
    if (route === "quiz" && !restoreSession()) {
      location.hash = "#/practice";
      return;
    }
    if (route === "summary" && !state.lastSummary) {
      location.hash = "#/home";
      return;
    }
    if (route !== "quiz") stopTTS();
    ui.route = route;
    render();
  }

  /* ---------------- 事件委托 ---------------- */
  document.addEventListener("click", function (e) {
    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    if (action === "backdrop") {
      if (e.target === actionEl) closeModal();
      return;
    }
    if (action === "close-modal") {
      closeModal();
      return;
    }
    if (action === "open-subjects") {
      openModal("subjects");
      return;
    }

    switch (action) {
      case "resume":
        resumeSession();
        break;
      case "quick-start":
        quickStart();
        break;
      case "quick-random":
        quickRandom();
        break;
      case "open-reset":
        openModal("reset");
        break;
      case "confirm-reset":
        resetAll();
        break;
      case "discard-session":
        openModal("discard");
        break;
      case "confirm-discard":
        discardSession();
        break;
      case "clear-mastered":
        openModal("clearMastered");
        break;
      case "confirm-clear-mastered":
        clearMastered();
        break;
      case "practice-chapter":
        practiceChapter(actionEl.dataset.chapter);
        break;
      case "set-mode":
        ui.setup.mode = actionEl.dataset.mode === "random" ? "random" : "seq";
        render({ keepScroll: true });
        break;
      case "set-type":
        ui.setup.type = actionEl.dataset.type;
        render({ keepScroll: true });
        break;
      case "set-count": {
        const raw = actionEl.dataset.count;
        ui.setup.count = raw === "all" ? "all" : Number(raw);
        render({ keepScroll: true });
        break;
      }
      case "toggle-shuffle":
        ui.setup.shuffleOptions = !ui.setup.shuffleOptions;
        render({ keepScroll: true });
        break;
      case "start-session":
        startFromSetup();
        break;
      case "exit-quiz":
        navigate("practice");
        break;
      case "select-option":
        answerSingle(Number(actionEl.dataset.orig));
        break;
      case "toggle-option":
        toggleMulti(Number(actionEl.dataset.orig));
        break;
      case "submit-multi":
        submitMulti();
        break;
      case "cloze-word":
        pickClozeWord(Number(actionEl.dataset.orig));
        break;
      case "cloze-blank":
        clearClozeBlank(Number(actionEl.dataset.blank));
        break;
      case "cloze-clear":
        clearClozeAll();
        break;
      case "submit-cloze":
        submitCloze();
        break;
      case "listen-option":
        pickListenOption(Number(actionEl.dataset.sub), Number(actionEl.dataset.orig));
        break;
      case "submit-listen":
        submitListen();
        break;
      case "prev-question":
        prevQuestion();
        break;
      case "next-question":
        nextQuestion();
        break;
      case "set-wrong-tab":
        ui.wrongTab = actionEl.dataset.tab;
        ui.expandedWrong = {};
        render();
        break;
      case "set-wrong-type":
        ui.wrongType = actionEl.dataset.type;
        ui.expandedWrong = {};
        render({ keepScroll: true });
        break;
      case "toggle-wrong-detail": {
        const qid = actionEl.dataset.qid;
        if (ui.expandedWrong[qid]) delete ui.expandedWrong[qid];
        else ui.expandedWrong[qid] = true;
        render({ keepScroll: true });
        break;
      }
      case "remove-wrong":
        removeWrong(actionEl.dataset.qid);
        break;
      case "practice-one":
        practiceOne(actionEl.dataset.qid);
        break;
      case "review-wrong":
        reviewWrong();
        break;
      case "repeat-session":
        repeatLastSummary();
        break;
      case "set-subj-kind":
        ui.subjKind = actionEl.dataset.kind;
        render({ keepScroll: true });
        break;
      case "set-subj-status":
        ui.subjStatus = actionEl.dataset.status;
        render({ keepScroll: true });
        break;
      case "toggle-subj":
        toggleSubjDetail(actionEl.dataset.id);
        break;
      case "toggle-subj-mastered":
        toggleSubjMastered(actionEl.dataset.id);
        break;
      case "random-subj":
        randomSubj();
        break;
      case "reset-subj-filters":
        resetSubjFilters();
        break;
      case "tts-play":
        playAudio(actionEl.dataset.qid);
        break;
      case "tts-replay":
        replayAudio(actionEl.dataset.qid);
        break;
      case "tts-speed":
        cycleTtsRate();
        break;
      case "toggle-script":
        toggleScript(actionEl.dataset.qid);
        break;
      case "submit-trans":
        submitTranslation(actionEl.dataset.id);
        break;
      case "toggle-ref":
        toggleRef(actionEl.dataset.id);
        break;
      default:
        break;
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target && e.target.classList && e.target.classList.contains("trans-input")) {
      ui.transDrafts[e.target.dataset.id] = e.target.value;
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "chapter-select") {
      const v = e.target.value;
      ui.setup.chapter = v === "all" ? null : Number(v);
      render({ keepScroll: true });
    }
    if (e.target && e.target.id === "subj-chapter-select") {
      const v = e.target.value;
      ui.subjChapter = v === "all" ? null : Number(v);
      render({ keepScroll: true });
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (ui.modal) {
        closeModal();
        return;
      }
    }
    if (ui.modal) return;
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.target && e.target.classList && e.target.classList.contains("trans-input")) {
      e.preventDefault();
      submitTranslation(e.target.dataset.id);
      return;
    }
    if (ui.route !== "quiz" || !session) return;
    const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    const q = currentQuestion();
    if (!q) return;
    const result = session.results[q.id];
    const act = e.target && e.target.dataset ? e.target.dataset.action : "";

    if (e.key === "ArrowRight" && result) {
      e.preventDefault();
      nextQuestion();
      return;
    }
    if (e.key === "ArrowLeft" && session.index > 0) {
      e.preventDefault();
      prevQuestion();
      return;
    }
    if (e.key === "Enter") {
      if (act === "next-question" || act === "prev-question" || act === "exit-quiz" || act === "submit-multi" || act === "submit-cloze" || act === "submit-listen") return;
      if (result) {
        e.preventDefault();
        nextQuestion();
        return;
      }
      if (isCloze(q)) {
        e.preventDefault();
        submitCloze();
        return;
      }
      if (isListenGroup(q)) {
        e.preventDefault();
        submitListen();
        return;
      }
      if (q.type === "multi") {
        e.preventDefault();
        submitMulti();
        return;
      }
      return;
    }
    if (!result) {
      const k = e.key.toLowerCase();
      const letterKeys = "abcdefghijklmno";
      if (isListenGroup(q)) {
        const subs = q.subQuestions;
        let si = ui.listenActive[q.id];
        if (typeof si !== "number" || si < 0 || si >= subs.length) si = 0;
        const sOrder = getSubOrder(q, si);
        let lpos = -1;
        if (k.length === 1 && "abcd".indexOf(k) >= 0) lpos = "abcd".indexOf(k);
        else if (/^[1-4]$/.test(k)) lpos = Number(k) - 1;
        if (lpos >= 0 && lpos < sOrder.length) {
          e.preventDefault();
          pickListenOption(si, sOrder[lpos]);
        }
        return;
      }
      const order = getOrder(q);
      if (isCloze(q)) {
        if (e.key === "Backspace" || e.key === "Delete") {
          e.preventDefault();
          clearClozeActive(q);
          return;
        }
        let cpos = -1;
        if (k.length === 1 && letterKeys.indexOf(k) >= 0) cpos = letterKeys.indexOf(k);
        else if (/^[1-9]$/.test(k)) cpos = Number(k) - 1;
        if (cpos >= 0 && cpos < order.length) {
          e.preventDefault();
          pickClozeWord(order[cpos]);
        }
        return;
      }
      let pos = -1;
      if (k.length === 1 && letterKeys.indexOf(k) >= 0) pos = letterKeys.indexOf(k);
      else if (/^[1-9]$/.test(k)) pos = Number(k) - 1;
      if (pos >= 0) {
        if (pos < order.length) {
          e.preventDefault();
          if (isSingleAnswer(q)) answerSingle(order[pos]);
          else toggleMulti(order[pos]);
        }
      }
    }
  });

  /* ---------------- 启动 ---------------- */
  htmlEl.setAttribute("data-subject", SUBJECT.id);
  document.title = SUBJECT.docTitle;
  (function () {
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", SUBJECT.description);
    const mt = document.querySelector('meta[name="theme-color"]');
    if (mt) mt.setAttribute("content", SUBJECT.themeColor);
  })();
  try { localStorage.setItem("shuati-subject", SUBJECT.id); } catch (err) {}
  window.addEventListener("hashchange", onRouteChange);
  onRouteChange();
})();
