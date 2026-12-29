/* =========================================================
   C 刷题室 · 应用逻辑
   纯原生 JS，无第三方依赖；进度保存在浏览器 localStorage
   ========================================================= */
(function () {
  "use strict";

  const DATA = window.QUIZ_DATA;
  const { questions, chapters, chapterMap, byId } = DATA;
  const TOTAL = questions.length;
  const STORAGE_KEY = "c-quiz-studio-v1";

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
    alert: '<path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    chevronDown: '<polyline points="6 9 12 15 18 9"/>',
    chevronUp: '<polyline points="18 15 12 9 6 15"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><polyline points="9 12 11 14 15 10"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/><polyline points="12 7 12 12 16 14"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><polyline points="8 12 11 15 16 9"/>',
    spark: '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2Z"/>'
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

  function normalizeAnswer(value) {
    let out = "";
    for (const ch of String(value == null ? "" : value)) {
      const code = ch.charCodeAt(0);
      if (code === 0x3000) out += " ";
      else if (code >= 0xff01 && code <= 0xff5e) out += String.fromCharCode(code - 0xfee0);
      else if (ch === "‘" || ch === "’") out += "'";
      else if (ch === "“" || ch === "”") out += '"';
      else out += ch;
    }
    return out.toLowerCase().replace(/\s+/g, "");
  }

  function formatInline(text) {
    return escapeHtml(text)
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\n/g, "<br>");
  }

  function truncate(text, max) {
    const plain = String(text == null ? "" : text).replace(/`/g, "").replace(/\s+/g, " ").trim();
    return plain.length > max ? plain.slice(0, max) + "…" : plain;
  }

  function looksLikeCode(text) {
    const s = String(text || "").trim();
    if (/[;(){}\[\]=%*&<>\\]|->|\+\+|--/.test(s)) return true;
    if (/^(char|int|float|double|struct|typedef|for|while|if|else|return|scanf|printf|getchar|putchar)\b/.test(s)) return true;
    if (/^['"]/.test(s)) return true;
    if (/^\d+(\.\d+)?$/.test(s)) return true;
    return false;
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

  /* ---------------- 本地存储 ---------------- */
  let storageAvailable = true;
  try {
    const testKey = "__cquiz_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
  } catch (err) {
    storageAvailable = false;
  }

  function defaultState() {
    return {
      records: {},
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
      state.activity = parsed.activity && typeof parsed.activity === "object" ? parsed.activity : {};
      state.settings = Object.assign({ shuffleOptions: true }, parsed.settings || {});
      Object.keys(state.records).forEach((id) => {
        if (!byId[id]) delete state.records[id];
      });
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
      chapter: 0,
      count: "all",
      shuffleOptions: state.settings.shuffleOptions !== false
    },
    wrongTab: "pending",
    wrongType: "all",
    expandedWrong: {},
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
    const typeLabel = cfg.type === "choice" ? "选择题" : cfg.type === "fill" ? "填空题" : "全部题型";
    const ch = cfg.chapter ? "第 " + cfg.chapter + " 章 " + (chapterMap[cfg.chapter] ? chapterMap[cfg.chapter].name : "") : "全部章节";
    return typeLabel + " · " + ch;
  }

  /* ---------------- 练习会话 ---------------- */
  function buildPool(cfg) {
    if (cfg.mode === "wrong") {
      return questions.filter((q) => {
        const r = state.records[q.id];
        return !!(r && r.inWrongBook && !r.wrongMastered);
      });
    }
    return questions.filter((q) => {
      return (cfg.type === "all" || q.type === cfg.type) && (!cfg.chapter || q.chapter === Number(cfg.chapter));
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
    if (!s.config || typeof s.config !== "object") s.config = { mode: "seq", type: "all", chapter: 0, count: "all", shuffleOptions: false };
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
    const cfg = { mode: "random", type: "all", chapter: 0, count: 20, shuffleOptions: true };
    ui.setup = Object.assign({}, cfg);
    state.settings.shuffleOptions = true;
    saveState();
    startNewSession(cfg);
  }

  function practiceChapter(chapterId) {
    ui.setup = {
      mode: "seq",
      type: "all",
      chapter: Number(chapterId) || 0,
      count: "all",
      shuffleOptions: state.settings.shuffleOptions !== false
    };
    navigate("practice");
  }

  function startFromSetup() {
    const cfg = {
      mode: ui.setup.mode,
      type: ui.setup.type,
      chapter: Number(ui.setup.chapter) || 0,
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
      { mode: "wrong", type: "all", chapter: 0, count: "all", shuffleOptions: state.settings.shuffleOptions !== false },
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
    if (session.config.shuffleOptions) {
      const pinned = order.filter((i) => /^以上/.test(q.options[i]));
      const movable = order.filter((i) => !/^以上/.test(q.options[i]));
      order = shuffle(movable).concat(pinned);
    }
    session.orders[q.id] = order;
    saveState();
    return order;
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

  function answerChoice(origIdx) {
    if (!session) return;
    const q = currentQuestion();
    if (!q || q.type !== "choice" || session.results[q.id]) return;
    if (origIdx < 0 || origIdx >= q.options.length) return;
    const correct = origIdx === q.answer;
    const meta = recordAnswer(q, { kind: "choice", chosenIndex: origIdx }, correct);
    session.results[q.id] = { correct: correct, chosenIndex: origIdx, justMastered: meta.justMastered, at: Date.now() };
    saveState();
    render({ keepScroll: true, feedback: true });
  }

  function submitFill() {
    if (!session) return;
    const q = currentQuestion();
    if (!q || q.type !== "fill" || session.results[q.id]) return;
    const inputs = Array.from(document.querySelectorAll(".blank-input"));
    if (inputs.length !== q.answers.length) return;
    const values = inputs.map((el) => el.value.trim());
    const emptyIndex = values.findIndex((v) => !v);
    if (emptyIndex >= 0) {
      showToast("第 " + (emptyIndex + 1) + " 空还没填", "warn");
      inputs[emptyIndex].focus();
      return;
    }
    const blankResults = q.answers.map((a, i) => {
      const user = normalizeAnswer(values[i]);
      return a.accept.some((acc) => normalizeAnswer(acc) === user);
    });
    const correct = blankResults.every(Boolean);
    const meta = recordAnswer(q, { kind: "fill", values: values }, correct);
    session.results[q.id] = { correct: correct, values: values, blankResults: blankResults, justMastered: meta.justMastered, at: Date.now() };
    saveState();
    render({ keepScroll: true, feedback: true });
  }

  function nextQuestion() {
    if (!session) return;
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
    session.index--;
    saveState();
    render();
  }

  function finishSession() {
    if (!session) return;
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
    const summary = {
      mode: session.config.mode,
      config: Object.assign({}, session.config),
      label: session.label,
      total: total,
      correct: correct,
      wrong: wrong,
      skipped: skipped,
      wrongIds: wrongIds,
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
    const stats = getStats();
    let title = "", desc = "", confirmLabel = "确认", confirmAction = "", danger = true, iconName = "alert", iconClass = "";
    if (ui.modal.type === "reset") {
      title = "重置全部学习进度？";
      desc = "已练记录、错题本、学习统计和未完成的练习都会被清空，且无法恢复。题库本身不会受影响。";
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
    ui.setup = { mode: "seq", type: "all", chapter: 0, count: "all", shuffleOptions: true };
    ui.wrongTab = "pending";
    ui.wrongType = "all";
    ui.expandedWrong = {};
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

  function copyCode(qid) {
    const q = byId[qid];
    if (!q || !q.code) return;
    const done = function () { showToast("代码已复制", "success"); };
    const fallback = function () {
      try {
        const ta = document.createElement("textarea");
        ta.value = q.code;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch (err) {
        showToast("复制失败，请手动选择代码", "warn");
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(q.code).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  /* ---------------- 渲染：外壳 ---------------- */
  function navItems() {
    const stats = getStats();
    return [
      { key: "home", href: "#/home", iconName: "grid", label: "总览" },
      { key: "practice", href: "#/practice", iconName: "edit", label: "刷题" },
      { key: "wrong", href: "#/wrong", iconName: "book", label: "错题本", badge: stats.pending }
    ];
  }

  function activeNavKey() {
    if (ui.route === "quiz" || ui.route === "summary") return "practice";
    return ui.route;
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
      '<a class="brand" href="#/home" aria-label="C 刷题室，返回总览">' +
        '<span class="brand-mark">{ }</span>' +
        '<span class="brand-text"><strong>C 刷题室</strong><small>C LANGUAGE LAB</small></span>' +
      "</a>" +
      '<nav class="nav" aria-label="主导航">' + items + "</nav>" +
      '<div class="sidebar-card">' +
        '<div class="sidebar-card-icon">' + icon("shield") + "</div>" +
        "<p>进度自动保存在<br>当前浏览器</p>" +
        "<span>" + (storageAvailable ? "仅本机可见，不上传云端" : "本地存储不可用，刷新后进度会丢失") + "</span>" +
      "</div>" +
      '<div class="sidebar-foot">C 语言模拟题 · ' + TOTAL + " 题</div>" +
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
    return '<nav class="bottom-nav" aria-label="底部导航">' + items + "</nav>";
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
    const resume = getResumeInfo();
    const pct = Math.round((stats.mastered / TOTAL) * 100);
    const r = 54;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - Math.min(100, Math.max(0, pct)) / 100);
    const today = new Date();
    const dateStr = (today.getMonth() + 1) + " 月 " + today.getDate() + " 日 · " + WEEKDAYS[today.getDay()];

    const chapterRows = chapters.map((ch) => {
      const list = questions.filter((q) => q.chapter === ch.id);
      const mastered = list.filter((q) => state.records[q.id] && state.records[q.id].lastCorrect).length;
      const choiceN = list.filter((q) => q.type === "choice").length;
      const fillN = list.filter((q) => q.type === "fill").length;
      const p = list.length ? Math.round((mastered / list.length) * 100) : 0;
      return '<div class="chapter-row' + (p === 100 ? " done" : "") + '">' +
        '<span class="chapter-no">' + pad2(ch.id) + "</span>" +
        '<div class="chapter-name"><strong>' + escapeHtml(ch.name) + "</strong><span>选择 " + choiceN + " 题 · 填空 " + fillN + " 题</span></div>" +
        '<div class="chapter-progress"><div class="chapter-bar"><i style="width:' + p + '%"></i></div><span class="chapter-progress-text">已掌握 ' + mastered + " / " + list.length + "</span></div>" +
        '<span class="chapter-pct">' + p + "%</span>" +
        '<button type="button" class="chapter-btn" data-action="practice-chapter" data-chapter="' + ch.id + '">练本章</button>' +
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
            '<span class="recent-item-body"><p>' + escapeHtml(truncate(q.stem, 64)) + "</p>" +
            "<span>" + q.typeLabel + " · 第 " + q.chapter + " 章 · 错 " + rec.wrongCount + " 次</span></span>" +
          "</a>";
        }).join("") + "</div>"
      : '<div class="recent-empty"><span class="mini-ring">' + icon("check") + "</span><span>还没有待复习的错题。<br>保持手感，继续稳扎稳打。</span></div>";

    return (
      '<header class="topbar">' +
        '<div><p class="eyebrow">' + dateStr + '</p><h1>' + greeting() + "，今天也来刷几题。</h1></div>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="open-reset">' + icon("trash") + " 重置进度</button>" +
      "</header>" +

      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<span class="hero-tag">' + icon("terminal") + " C LANGUAGE PRACTICE</span>" +
          '<h2>把 C 语言，<br>练成<span class="hl">肌肉记忆</span>。</h2>' +
          '<p class="hero-desc">' + TOTAL + ' 道模拟题，覆盖 10 个章节。顺序打基础，乱序查漏补缺，答错的题自动收进错题本。</p>' +
          '<div class="hero-actions">' +
            (resume
              ? '<button type="button" class="btn btn-accent" data-action="resume">继续上次练习' + icon("arrowRight") + "</button>"
              : '<button type="button" class="btn btn-accent" data-action="quick-start">开始刷题' + icon("arrowRight") + "</button>") +
            '<button type="button" class="btn btn-ghost-light" data-action="quick-random">' + icon("shuffle") + " 随机来一组</button>" +
          "</div>" +
          (resume ? '<p class="hero-resume-note">上次：' + escapeHtml(resume.label) + " · 第 " + (resume.index + 1) + " / " + resume.total + " 题</p>" : "") +
        "</div>" +
        '<div class="hero-visual">' +
          '<span class="floating-code code-a">printf("hello, world");</span>' +
          '<div class="ring-wrap">' +
            '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-track" cx="60" cy="60" r="54" fill="none" stroke-width="9"/><circle class="ring-progress" cx="60" cy="60" r="54" fill="none" stroke-width="9" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"/></svg>' +
            '<div class="ring-center"><strong>' + stats.mastered + "</strong><span>/ " + TOTAL + " 已掌握</span></div>" +
          "</div>" +
          '<span class="floating-code code-b">for (i = 0; i &lt; n; i++)</span>' +
        "</div>" +
      "</section>" +

      '<section class="stat-grid">' +
        '<div class="stat-card accent"><div class="stat-top"><span>已练题目</span><span class="stat-icon">' + icon("edit") + "</span></div><strong>" + stats.seen + "<small>/ " + TOTAL + '</small></strong><span class="stat-foot">覆盖 ' + Math.round((stats.seen / TOTAL) * 100) + "% 题库</span></div>" +
        '<div class="stat-card green"><div class="stat-top"><span>正确率</span><span class="stat-icon">' + icon("target") + "</span></div><strong>" + stats.accuracy + '<small>%</small></strong><span class="stat-foot">累计作答 ' + stats.attempts + " 次</span></div>" +
        '<div class="stat-card red"><div class="stat-top"><span>待复习错题</span><span class="stat-icon">' + icon("alert") + "</span></div><strong>" + stats.pending + '<small>道</small></strong><span class="stat-foot">错题本共 ' + stats.wrongTotal + " 道</span></div>" +
        '<div class="stat-card gold"><div class="stat-top"><span>今日已练</span><span class="stat-icon">' + icon("flame") + "</span></div><strong>" + stats.todayCount + '<small>题</small></strong><span class="stat-foot">连续学习 ' + stats.streak + " 天</span></div>" +
      "</section>" +

      '<div class="dash-grid">' +
        '<section class="panel chapter-panel">' +
          '<div class="panel-head"><div><h3>章节掌握</h3><p>按章节查看掌握情况，点击「练本章」进入专项练习</p></div><a class="link-btn" href="#/practice">更多练习设置' + icon("arrowRight") + "</a></div>" +
          '<div class="chapter-list">' + chapterRows + "</div>" +
        "</section>" +
        '<div class="dash-side">' +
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
    const countNum = cfg.count === "all" ? available : Math.min(Number(cfg.count), available);
    let countLabel;
    if (!available) countLabel = "0 题";
    else if (cfg.count === "all" || Number(cfg.count) >= available) countLabel = "全部 " + available + " 题";
    else if (cfg.mode === "random") countLabel = "随机抽取 " + cfg.count + " 题";
    else countLabel = "按顺序取前 " + cfg.count + " 题";

    const modeName = cfg.mode === "random" ? "随机练习" : "顺序练习";
    const typeLabel = cfg.type === "choice" ? "选择题" : cfg.type === "fill" ? "填空题" : "全部题型";
    const chapterLabel = cfg.chapter ? "第 " + cfg.chapter + " 章 · " + chapterMap[cfg.chapter].name : "全部章节";
    const optLabel = cfg.shuffleOptions ? "选项乱序" : "选项保持原顺序";

    const chapterOptions = '<option value="0"' + (cfg.chapter === 0 ? " selected" : "") + ">全部章节（10 章）</option>" +
      chapters.map((ch) => '<option value="' + ch.id + '"' + (cfg.chapter === ch.id ? " selected" : "") + ">第 " + ch.id + " 章 · " + escapeHtml(ch.name) + "</option>").join("");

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
              '<div class="segmented">' +
                '<button type="button" class="' + (cfg.type === "all" ? "active" : "") + '" data-action="set-type" data-type="all">全部 <em>' + TOTAL + "</em></button>" +
                '<button type="button" class="' + (cfg.type === "choice" ? "active" : "") + '" data-action="set-type" data-type="choice">选择题 <em>' + DATA.meta.choiceCount + "</em></button>" +
                '<button type="button" class="' + (cfg.type === "fill" ? "active" : "") + '" data-action="set-type" data-type="fill">填空题 <em>' + DATA.meta.fillCount + "</em></button>" +
              "</div>" +
            "</div>" +
            '<div class="form-row">' +
              '<label for="chapter-select">章节</label>' +
              '<div class="select-wrap"><select id="chapter-select" aria-label="选择章节">' + chapterOptions + "</select>" + icon("chevronDown", 16) + "</div>" +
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
              '<div><label>打乱选项顺序</label><p class="hint">选择题的 A / B / C / D 顺序随机变化，避免死记选项字母。</p></div>' +
              '<button type="button" class="switch' + (cfg.shuffleOptions ? " on" : "") + '" role="switch" aria-checked="' + (!!cfg.shuffleOptions) + '" aria-label="打乱选项顺序" data-action="toggle-shuffle"><span></span></button>' +
            "</div>" +
          "</section>" +
        "</div>" +
        '<aside class="setup-aside">' +
          '<div class="panel start-panel">' +
            '<p class="eyebrow">READY?</p>' +
            "<h3>" + modeName + "</h3>" +
            '<ul class="summary-list">' +
              "<li><span>题型</span><strong>" + typeLabel + "</strong></li>" +
              "<li><span>章节</span><strong>" + escapeHtml(chapterLabel) + "</strong></li>" +
              "<li><span>题量</span><strong>" + countLabel + "</strong></li>" +
              "<li><span>选项</span><strong>" + optLabel + "</strong></li>" +
            "</ul>" +
            (available
              ? '<button type="button" class="btn btn-primary btn-block" data-action="start-session">' + icon("play") + " 开始练习</button>"
              : '<div class="start-empty">这个章节暂时没有所选题型的题目，换一个题型或章节试试。</div><button type="button" class="btn btn-primary btn-block" disabled>' + icon("play") + " 开始练习</button>") +
            '<p class="hint center">键盘：A–D 或 1–4 选择，Enter 提交 / 下一题</p>' +
          "</div>" +
        "</aside>" +
      "</div>"
    );
  }

  /* ---------------- 渲染：答题 ---------------- */
  function renderChoiceOptions(q, order, result) {
    return '<div class="options" role="group" aria-label="选项">' + order.map((origIdx, pos) => {
      const letter = "ABCD"[pos];
      const selected = result && result.chosenIndex === origIdx;
      const isCorrect = origIdx === q.answer;
      let cls = "";
      if (result) {
        if (isCorrect) cls = " correct";
        else if (selected) cls = " wrong";
        else cls = " dim";
      }
      const text = q.options[origIdx];
      let mark = "";
      if (result && isCorrect) mark = '<span class="option-mark">' + icon("check", 14) + "</span>";
      else if (result && selected) mark = '<span class="option-mark">' + icon("x", 14) + "</span>";
      return '<button type="button" class="option' + cls + '" data-action="select-option" data-orig="' + origIdx + '"' + (result ? " disabled" : "") + ">" +
        '<span class="option-letter">' + letter + "</span>" +
        '<span class="option-text' + (looksLikeCode(text) ? " mono" : "") + '">' + escapeHtml(text) + "</span>" +
        mark +
      "</button>";
    }).join("") + "</div>";
  }

  function renderFillForm(q, result) {
    const values = result && result.values ? result.values : [];
    const fields = q.answers.map((a, i) => {
      const ok = result && result.blankResults ? result.blankResults[i] : null;
      const cls = ok === true ? " is-correct" : ok === false ? " is-wrong" : "";
      const stateIcon = ok === true ? icon("check", 13) : ok === false ? icon("x", 13) : "";
      return '<label class="blank-field' + cls + '">' +
        '<span class="blank-label">第 ' + (i + 1) + " 空</span>" +
        '<span class="blank-input-wrap">' +
          '<input class="blank-input" type="text" name="blank-' + i + '" value="' + escapeHtml(values[i] || "") + '" placeholder="输入答案" autocomplete="off" autocapitalize="off" spellcheck="false"' + (result ? " disabled" : "") + ">" +
          '<span class="blank-state">' + stateIcon + "</span>" +
        "</span>" +
      "</label>";
    }).join("");
    return '<form class="fill-form" data-form="fill" autocomplete="off" novalidate>' +
      '<div class="fill-inputs' + (q.answers.length > 1 ? " multi" : "") + '">' + fields + "</div>" +
      (result ? "" :
        '<div class="fill-actions"><button type="submit" class="btn btn-primary">' + icon("check") + ' 提交答案</button><button type="button" class="btn btn-text" data-action="clear-fill">清空</button></div>') +
    "</form>";
  }

  function renderFeedback(q, result, order) {
    const correct = result.correct;
    let title = correct ? "回答正确" : "答错了，已收进错题本";
    if (correct && result.justMastered) title = "答对了，这道错题已掌握";
    let answerLine = "";
    if (q.type === "choice") {
      const pos = order.indexOf(q.answer);
      const letter = "ABCD"[pos];
      const text = q.options[q.answer];
      answerLine = "正确答案：" + (looksLikeCode(text) ? '<span class="ans-code">' + letter + ". " + escapeHtml(text) + "</span>" : '<strong class="ans-strong">' + letter + ". " + escapeHtml(text) + "</strong>");
    } else {
      answerLine = "参考答案：" + q.answers.map((a) => '<span class="ans-code">' + escapeHtml(a.display) + "</span>").join(" / ");
    }

    let extra = "";
    if (q.type === "choice" && !correct) {
      const chosenPos = order.indexOf(result.chosenIndex);
      extra = '<p class="your-answer">你的选择：' + "ABCD"[chosenPos] + ". " + escapeHtml(q.options[result.chosenIndex]) + "</p>";
    }
    if (q.type === "fill" && !correct) {
      const rows = q.answers.map((a, i) => {
        const ok = result.blankResults[i];
        return '<div class="blank-review-row"><span>第 ' + (i + 1) + ' 空</span><span class="tag ' + (ok ? "ok" : "bad") + '">你的答案：' + escapeHtml(result.values[i] || "（空）") + '</span><span>参考答案</span><span class="tag ok">' + escapeHtml(a.display) + "</span></div>";
      }).join("");
      extra = '<div class="blank-review">' + rows + "</div>";
    }

    return '<div class="feedback ' + (correct ? "correct" : "wrong") + '">' +
      '<div class="feedback-head">' +
        '<span class="feedback-icon">' + icon(correct ? "check" : "x", 17) + "</span>" +
        "<div><strong class=\"feedback-title\">" + title + "</strong><p>" + answerLine + "</p></div>" +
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
    const order = q.type === "choice" ? getOrder(q) : null;
    const total = session.ids.length;
    const pct = Math.round(((session.index + 1) / total) * 100);
    const answeredList = Object.values(session.results);
    const correctN = answeredList.filter((r) => r.correct).length;
    const wrongN = answeredList.length - correctN;

    let modeHint = "按顺序作答";
    if (session.config.mode === "random") modeHint = "题目已乱序";
    else if (session.config.mode === "wrong") modeHint = "错题乱序复习";
    else if (session.config.mode === "single") modeHint = "单题巩固";
    else if (session.config.shuffleOptions && q.type === "choice") modeHint = "选项已乱序";

    const optNote = q.type === "choice" && session.config.shuffleOptions ? "选项乱序" : "选项原序";
    const scope = scopeText(session.config) + (q.type === "choice" ? " · " + optNote : "");

    let nextLabel = "跳过本题";
    if (answered) nextLabel = session.index === total - 1 ? "查看结果" : "下一题";
    else if (session.index === total - 1) nextLabel = "查看结果";

    let hint = "填完后按 Enter 提交";
    if (q.type === "choice") hint = answered ? "Enter 继续" : "快捷键 A–D / 1–4";
    else if (answered) hint = "Enter 继续";

    const masteredBadge = answered && result.correct && rec && rec.inWrongBook && rec.wrongMastered
      ? '<span class="badge badge-mastered">' + icon("check", 12) + " 错题已掌握</span>"
      : "";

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
          '<span class="badge badge-chapter">第 ' + q.chapter + " 章 · " + escapeHtml(chapterMap[q.chapter].name) + "</span>" +
          masteredBadge +
          '<span class="q-index">原题 ' + q.number + "</span>" +
        "</div>" +
        '<div class="q-stem">' + formatInline(q.stem) + "</div>" +
        (q.code
          ? '<div class="code-block"><div class="code-head"><span class="code-label">代码</span><button type="button" class="copy-btn" data-action="copy-code" data-qid="' + q.id + '">' + icon("copy", 12) + " 复制</button></div><pre><code>" + escapeHtml(q.code) + "</code></pre></div>"
          : "") +
        (q.type === "choice" ? renderChoiceOptions(q, order, result) : renderFillForm(q, result)) +
        (answered ? renderFeedback(q, result, order) : '<div class="answer-hint">' + icon(q.type === "choice" ? "target" : "edit", 14) + (q.type === "choice" ? "点击选项即可作答，作答后显示解析" : "在输入框中填写答案，然后提交") + "</div>") +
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
    if (ans.kind === "choice") {
      const idx = ans.chosenIndex;
      if (idx == null || !q.options[idx]) return "—";
      return "ABCD"[idx] + ". " + truncate(q.options[idx], 42);
    }
    if (ans.kind === "fill") {
      const vals = ans.values || [];
      const text = vals.map((v) => (v ? v : "（空）")).join(" / ");
      return text || "—";
    }
    return "—";
  }

  function renderWrongDetail(q, rec) {
    const ans = rec.lastAnswer;
    let optionsHtml = "";
    if (q.type === "choice") {
      optionsHtml = '<div class="options">' + q.options.map((text, idx) => {
        const isCorrect = idx === q.answer;
        const isUserWrong = !!(ans && ans.kind === "choice" && ans.chosenIndex === idx && idx !== q.answer);
        const cls = isCorrect ? " correct" : isUserWrong ? " wrong" : " dim";
        const mark = isCorrect ? icon("check", 14) : isUserWrong ? icon("x", 14) : "";
        return '<div class="option' + cls + '"><span class="option-letter">' + "ABCD"[idx] + '</span><span class="option-text' + (looksLikeCode(text) ? " mono" : "") + '">' + escapeHtml(text) + '</span><span class="option-mark">' + mark + "</span></div>";
      }).join("") + "</div>";
    }
    const answerText = q.type === "choice"
      ? "正确答案：" + "ABCD"[q.answer] + ". " + q.options[q.answer]
      : "参考答案：" + q.answers.map((a) => a.display).join("  /  ");
    const fillReview = q.type === "fill" && ans && ans.kind === "fill"
      ? '<div class="detail-answer"><strong>你的上次作答：</strong>' + escapeHtml((ans.values || []).map((v) => (v ? v : "（空）")).join("  /  ")) + "</div>"
      : "";
    return '<div class="wrong-detail">' +
      '<div class="q-stem">' + formatInline(q.stem) + "</div>" +
      (q.code ? '<div class="code-block"><div class="code-head"><span class="code-label">代码</span><button type="button" class="copy-btn" data-action="copy-code" data-qid="' + q.id + '">' + icon("copy", 12) + " 复制</button></div><pre><code>" + escapeHtml(q.code) + "</code></pre></div>" : "") +
      optionsHtml +
      fillReview +
      '<div class="detail-answer"><strong>' + escapeHtml(answerText) + "</strong></div>" +
      '<div class="detail-explain"><b>解析：</b>' + formatInline(q.explain) + "</div>" +
    "</div>";
  }

  function renderWrongCard(q, rec) {
    const open = !!ui.expandedWrong[q.id];
    const badge = rec.wrongMastered
      ? '<span class="badge badge-mastered">' + icon("check", 12) + " 已掌握</span>"
      : '<span class="badge badge-pending">待复习</span>';
    return '<article class="wrong-card' + (rec.wrongMastered ? " mastered" : "") + '">' +
      '<div class="q-meta">' +
        '<span class="badge badge-type ' + q.type + '">' + q.typeLabel + "</span>" +
        '<span class="badge badge-chapter">第 ' + q.chapter + " 章 · " + escapeHtml(chapterMap[q.chapter].name) + "</span>" +
        badge +
        '<span class="wrong-count">错 ' + rec.wrongCount + " 次</span>" +
      "</div>" +
      '<h3 class="wrong-stem">' + escapeHtml(truncate(q.stem, 130)) + "</h3>" +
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
          '<button type="button" class="chip' + (ui.wrongType === "choice" ? " active" : "") + '" data-action="set-wrong-type" data-type="choice">选择题</button>' +
          '<button type="button" class="chip' + (ui.wrongType === "fill" ? " active" : "") + '" data-action="set-wrong-type" data-type="fill">填空题</button>' +
        "</div>" +
      "</div>" +
      (shown.length
        ? '<div class="wrong-list">' + shown.map((q) => renderWrongCard(q, state.records[q.id])).join("") + "</div>"
        : renderWrongEmpty(allWrong, pending, mastered))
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

    const wrongItems = s.wrongIds.map((id) => {
      const q = byId[id];
      if (!q) return "";
      const ansText = q.type === "choice" ? "正确答案：" + "ABCD"[q.answer] + ". " + q.options[q.answer] : "参考答案：" + q.answers.map((a) => a.display).join("  /  ");
      return '<div class="summary-wrong-item">' +
        '<div><p>' + escapeHtml(truncate(q.stem, 100)) + "</p><span>" + q.typeLabel + " · 第 " + q.chapter + " 章 · " + escapeHtml(ansText) + "</span></div>" +
        '<button type="button" class="btn btn-sm btn-ghost" data-action="practice-one" data-qid="' + q.id + '">练这题</button>' +
      "</div>";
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
    else if (ui.route === "summary") page = renderSummary();
    else page = renderHome();

    app.innerHTML = '<div class="app-shell">' + renderSidebar() + '<main class="main"><div class="page">' + page + "</div></main>" + renderBottomNav() + "</div>";
    renderModal();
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
  const ROUTES = ["home", "practice", "quiz", "wrong", "summary"];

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
        answerChoice(Number(actionEl.dataset.orig));
        break;
      case "prev-question":
        prevQuestion();
        break;
      case "next-question":
        nextQuestion();
        break;
      case "clear-fill":
        Array.from(document.querySelectorAll(".blank-input")).forEach(function (el) {
          if (!el.disabled) el.value = "";
        });
        {
          const first = document.querySelector(".blank-input:not(:disabled)");
          if (first) first.focus();
        }
        break;
      case "copy-code":
        copyCode(actionEl.dataset.qid);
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
      default:
        break;
    }
  });

  document.addEventListener("submit", function (e) {
    const form = e.target.closest ? e.target.closest('[data-form="fill"]') : null;
    if (form) {
      e.preventDefault();
      submitFill();
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "chapter-select") {
      ui.setup.chapter = Number(e.target.value) || 0;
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
    if (ui.route !== "quiz" || !session) return;
    const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "Enter" && (tag === "button" || tag === "a")) return;

    const q = currentQuestion();
    if (!q) return;
    const result = session.results[q.id];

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
      if (result) {
        e.preventDefault();
        nextQuestion();
      }
      return;
    }
    if (!result && q.type === "choice") {
      const k = e.key.toLowerCase();
      let pos = -1;
      if (k.length === 1 && "abcd".indexOf(k) >= 0) pos = "abcd".indexOf(k);
      else if (["1", "2", "3", "4"].indexOf(k) >= 0) pos = Number(k) - 1;
      if (pos >= 0) {
        const order = getOrder(q);
        if (pos < order.length) {
          e.preventDefault();
          answerChoice(order[pos]);
        }
      }
    }
  });

  /* ---------------- 启动 ---------------- */
  window.addEventListener("hashchange", onRouteChange);
  onRouteChange();
})();
