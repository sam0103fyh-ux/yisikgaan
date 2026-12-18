(() => {
  const STORE_KEY = "jingxin-cabin-v1";
  const ORB_GOAL = 20;
  const SIT_KEY = "yisik_quiet_minutes_v1";
  const UNLOCKS = [
    { min: 60, label: "解鎖 · 60 分鐘" },
    { min: 300, label: "解鎖 · 300 分鐘" },
    { min: 1000, label: "解鎖 · 1000 分鐘" },
  ];

  const MOODS = [
    { id: "calm", label: "平靜", face: "😌", color: "#7FB892", rank: 4, img: "jingxin/assets/moods/calm.png" },
    { id: "happy", label: "開心", face: "🙂", color: "#E8A06A", rank: 5, img: "jingxin/assets/moods/happy.png" },
    { id: "tired", label: "有啲攰", face: "😮‍💨", color: "#A58BC8", rank: 3, img: "jingxin/assets/moods/tired.png" },
    { id: "home", label: "想家", face: "🏠", color: "#7BA7C9", rank: 2, img: "jingxin/assets/moods/home.png" },
    { id: "low", label: "低落", face: "😔", color: "#D67A8F", rank: 1, img: "jingxin/assets/moods/low.png" },
    { id: "inspire", label: "充滿靈感", face: "💡", color: "#D4B84A", rank: 5, img: "jingxin/assets/moods/inspire.png" },
  ];

  const REMINDERS = [
    "風暴大雨都會過，天空本質冇變，你都係",
    "你唔使變得平靜先至坐得。坐住，已經喺度望住一切。",
    "一息之間，已經夠。唔使趕下一啖氣。",
    "心嘈嘅時候，都仍然可以返屋企。",
    "今日做到幾多就幾多，唔坐都冇對唔住邊個。",
    "光唔使好刺眼。微微一點，都已經喺度。",
    "你寫畀自己嘅一句，已經係一種溫柔。",
  ];

  const DEFAULT_TODOS = [
    { id: "t1", text: "飲杯水，伸下個懶腰", mins: 5, icon: "💧" },
    { id: "t2", text: "出去行下，曬下太陽", mins: 10, icon: "☀️" },
    { id: "t3", text: "寫低一件令自己開心嘅小事", mins: 0, icon: "📝" },
  ];

  const NOISES = [
    { id: "rain", label: "落雨聲", icon: "🌧️", kind: "rain" },
    { id: "waves", label: "海浪", icon: "🌊", kind: "waves" },
    { id: "forest", label: "森林", icon: "🌲", kind: "forest" },
    { id: "night", label: "夜晚", icon: "🌙", kind: "night" },
  ];
  const SCENES_SIT = [
    { id: "haakok", label: "海角禪院" },
    { id: "thai", label: "泰國寺" },
    { id: "kamakura", label: "鎌倉大佛" },
  ];
  const CUSTOM = {
    gender: [
      { id: "girl", label: "女生" },
      { id: "boy", label: "男生" },
      { id: "neutral", label: "不指定" },
    ],
    cat: [
      { id: "orange", label: "橙色" },
      { id: "white", label: "白色" },
      { id: "tabby", label: "虎斑" },
      { id: "black", label: "黑色" },
    ],
    shirt: [
      { id: "cream", label: "米色" },
      { id: "pink", label: "粉色" },
      { id: "blue", label: "藍色" },
      { id: "green", label: "綠色" },
    ],
  };

  const SUPPORT = {
    hk: [
      { name: "情緒通", phone: "18111", tel: "18111", meta: "24小時" },
      { name: "明愛向晴熱線", phone: "18288", tel: "18288", meta: "24小時" },
      { name: "生命熱線", phone: "2382 0000", tel: "23820000", meta: "24小時" },
      { name: "慈山寺", phone: "3162 6388", tel: "31626388", meta: "可致電查詢" },
      { name: "菩提在線", phone: "3952 7888", tel: "39527888", meta: "星期一至五 12:00–18:00" },
    ],
    th: [
      { name: "1323", phone: "1323", tel: "1323", meta: "24小時 · 泰文" },
      { name: "Samaritans", phone: "02-113-6789", tel: "021136789", meta: "撳 2 英文 · 每日 12:00–22:00" },
    ],
    jp: [
      { name: "よりそいホットライン / Yorisoi", phone: "0120-279-338", tel: "0120279338", meta: "撳 2 外語 · 每日 10:00–22:00" },
      { name: "TELL", phone: "0800-300-8355", tel: "08003008355", meta: "英文 · 請睇官方時間" },
    ],
  };

  const root = document.getElementById("jingxinApp") || document;
  const $ = (sel, r = root) => r.querySelector(sel);
  const $$ = (sel, r = root) => [...r.querySelectorAll(sel)];

  let state = load();
  let selectedMood = null;
  let editId = null;
  let calCursor = (() => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; })();
  let noise = { id: "rain", playing: false, elapsed: 0, duration: 900, timer: null, fav: false };
  let audioCtx = null;
  let noiseNodes = null;

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return blank();
      const data = JSON.parse(raw);
      return {
        entries: Array.isArray(data.entries) ? data.entries : [],
        orbs: Number(data.orbs) || 0,
        lantern: !!data.lantern,
        todos: Array.isArray(data.todos) ? data.todos : DEFAULT_TODOS.map((t) => ({ ...t, done: false })),
        settings: {
          autoPeriod: data.settings?.autoPeriod !== false,
                    gender: data.settings?.gender || "girl",
          cat: data.settings?.cat || "orange",
          shirt: data.settings?.shirt || "cream",
        },
        orbDays: data.orbDays || {},
      };
    } catch (e) {
      return blank();
    }
  }
  function blank() {
    return {
      entries: [],
      orbs: 0,
      lantern: false,
      todos: DEFAULT_TODOS.map((t) => ({ ...t, done: false })),
      settings: { autoPeriod: true, gender: "girl", cat: "orange", shirt: "cream" },
      orbDays: {},
    };
  }
  function save() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }

  function todayKey(d = new Date()) {
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }
  function formatTopDate(d = new Date()) {
    const wk = ["日", "一", "二", "三", "四", "五", "六"][d.getDay()];
    return `${d.getMonth() + 1}月${d.getDate()}日 星期${wk}`;
  }
  function formatTime(d = new Date()) {
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  function periodLabel(d = new Date()) {
    const h = d.getHours();
    if (h >= 6 && h < 11) return { key: "morning", label: "朝早" };
    if (h >= 11 && h < 17) return { key: "midday", label: "正午" };
    if (h >= 17 && h < 20) return { key: "dusk", label: "黃昏" };
    return { key: "night", label: "夜晚" };
  }
  function softLineForPeriod(p) {
    if (p === "morning") return "朝早 · 慢慢嚟都得";
    if (p === "dusk") return "黃昏 · 慢慢嚟都得";
    if (p === "night") return "夜晚 · 慢慢嚟都得";
    return "中午 · 慢慢嚟都得";
  }

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  function moodById(id) {
    return MOODS.find((m) => m.id === id);
  }

  function renderMoodButtons(container, selected, onPick) {
    if (!container) return;
    container.innerHTML = "";
    MOODS.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mood-btn" + (selected === m.id ? " on" : "");
      b.dataset.id = m.id;
      b.dataset.mood = m.id;
      b.innerHTML = `<img src="${m.img}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span class="face-fallback" style="display:none;align-items:center;justify-content:center;font-size:28px;width:64px;height:64px;border-radius:16px;background:${m.color}33">${m.face}</span><span class="mlabel">${m.label}</span>`;
      b.addEventListener("click", () => onPick(m.id));
      container.appendChild(b);
    });
  }

  function renderOrbs() {
    const n = Math.min(ORB_GOAL, state.orbs | 0);
    const pct = (n / ORB_GOAL) * 100;
    [["orbFill", "orbCount", "orbRow"], ["orbFill2", "orbCount2", "orbRow2"]].forEach(([f, c, r]) => {
      const fill = $("#" + f);
      const count = $("#" + c);
      const row = $("#" + r);
      if (fill) fill.style.width = pct + "%";
      if (count) count.textContent = n + "／" + ORB_GOAL;
      if (row) {
        row.innerHTML = "";
        for (let i = 0; i < ORB_GOAL; i++) {
          const d = document.createElement("div");
          d.className = "orb-dot" + (i < n ? " on" : "");
          row.appendChild(d);
        }
      }
    });
    const badge = $("#lanternBadge");
    if (badge) badge.classList.toggle("on", !!state.lantern);
    const ls = $("#lanternStatus");
    if (ls) {
      ls.textContent = state.lantern
        ? "提燈已經亮起。你慢慢收集嘅光，都仍然會留喺呢度。"
        : "仲未點亮。收集滿二十粒光，提燈會喺小屋亮起。";
    }
  }

  function playCatHeart() { /* disabled: 唔好遮人物塊面 */ }

  function reminderForToday() {
    const i = new Date().getDate() % REMINDERS.length;
    return REMINDERS[i];
  }
  function showReminder() {
    const line = $("#reminderLine");
    if (line) line.textContent = reminderForToday();
  }

  function addOrbOncePerDay() {
    const k = todayKey();
    if (state.orbDays[k]) return false;
    state.orbDays[k] = 1;
    state.orbs = Math.min(ORB_GOAL, (state.orbs | 0) + 1);
    if (state.orbs >= ORB_GOAL) state.lantern = true;
    return true;
  }

  function onSave() {
    const homeNote = $("#noteInputHome");
    const moodNote = $("#noteInput");
    if (homeNote && moodNote && homeNote.value && !moodNote.value) moodNote.value = homeNote.value;
    if (!selectedMood) {
      toast("揀一個心情先");
      return;
    }
    const note = ($("#noteInput")?.value || "").trim();
    const entry = {
      id: "e" + Date.now(),
      date: todayKey(),
      mood: selectedMood,
      note,
      at: new Date().toISOString(),
    };
    state.entries.unshift(entry);
    addOrbOncePerDay();
    save();
    playCatHeart();
    renderOrbs();
    renderHistoryBits();
    const hint = $("#moodSavedHint");
    if (hint) hint.textContent = "已儲存。返主頁會見到貓貓心心。";
    toast("儲存咗 ♡");
    updateQuestHint();
  }

  function onSkip() {
    selectedMood = null;
    if ($("#noteInput")) $("#noteInput").value = "";
    renderMoodButtons($("#moodRow"), null, pickMood);
    toast("唔緊要，之後再寫都得");
  }

  function pickMood(id) {
    selectedMood = id;
    renderMoodButtons($("#moodRow"), selectedMood, pickMood);
  }

  function updateQuestHint() {
    const today = todayKey();
    const has = state.entries.some((e) => e.date === today);
    const q = $("#questHint");
    if (q) q.textContent = has ? "今日已經記過，想改可以去「心情」" : "隨時可以記低心情同一句";
  }


  let purrMuted = false;
  let purrNodes = null;
  let purrCtx = null;

  let purrOn = false;
  let purrTimer = null;
  let purrLive = [];

  function purrBurst() {
    if (!purrOn || purrMuted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!purrCtx) purrCtx = new AC();
      if (purrCtx.state === "suspended") purrCtx.resume();
      const ctx = purrCtx;
      const dur = 1.6;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 28;
      lfo.frequency.value = 8;
      lfoGain.gain.value = 6;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      lfo.start();
      osc.stop(ctx.currentTime + dur + 0.05);
      lfo.stop(ctx.currentTime + dur + 0.05);
      purrLive = [osc, lfo];
    } catch (e) {}
  }

  function stopPurrSound() {
    clearTimeout(purrTimer);
    purrTimer = null;
    purrLive.forEach((n) => { try { n.stop(); } catch (e) {} });
    purrLive = [];
  }

  function purrLoop() {
    if (!purrOn || purrMuted) return;
    purrBurst();
    purrTimer = setTimeout(purrLoop, 1500);
  }

  function updatePurrMuteBtn() {
    const muteBtn = $("#purrMute");
    if (!muteBtn) return;
    muteBtn.classList.toggle("on", purrMuted);
    muteBtn.textContent = purrMuted ? "🐱 呼嚕聲：靜音" : "🐱 呼嚕聲：開";
    muteBtn.setAttribute("aria-pressed", purrMuted ? "false" : "true");
    muteBtn.setAttribute("aria-label", purrMuted ? "呼嚕聲已靜音，撳一下開返" : "呼嚕聲開住，撳一下靜音");
  }

  function playPurr() {
    // 撳貓：開關呼嚕聲
    purrOn = !purrOn;
    if (purrOn) {
      if (!purrMuted) purrLoop();
      toast("呼嚕聲開");
    } else {
      stopPurrSound();
      toast("呼嚕聲關");
    }
  }

  function setRainFx(on) {
    const stage = $("#cabinStage");
    if (stage) stage.classList.toggle("fx-rain-on", !!on);
  }

  function renderCabinChrome() {
    const now = new Date();
    if ($("#moodTopDate")) $("#moodTopDate").textContent = formatTopDate(now);
    const scene = $("#cabinScene");
    const period = state.settings.autoPeriod !== false ? periodLabel(now).key : (state.settings.forcePeriod || "midday");
    // 底圖永遠 cabin-scene（raw 純裁），像素唔改；時段只改 data-period 透明疊層
    if (scene) {
      const fixed = "jingxin/assets/cabin/cabin-full.png";
      if (!scene.getAttribute("src") || !String(scene.getAttribute("src")).includes("cabin-raw.png")) {
        scene.src = fixed;
      }
    }
    const stage = $("#cabinStage");
    if (stage) stage.setAttribute("data-period", period);
    // 夜晚湖面微閃；風喺朝早；霧喺黃昏
    if (stage) {
      stage.classList.toggle("fx-lake-on", period === "midday" || period === "morning");
      stage.classList.toggle("fx-wind-on", period === "morning");
      stage.classList.toggle("fx-fog-on", period === "dusk");
    }
    updateCabinDateChip(now, period);
    applyCabinCustom();
  }

  function updateCabinDateChip(now, periodKey) {
    const pl = periodLabel(now);
    const key = periodKey || pl.key;
    const softMap = {
      morning: "朝早 · 慢慢嚟都得",
      midday: "中午 · 慢慢嚟都得",
      dusk: "黃昏 · 慢慢嚟都得",
      night: "夜晚 · 慢慢嚟都得",
    };
    if ($("#cabinTime")) {
      $("#cabinTime").textContent = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    }
    if ($("#cabinDay")) {
      const wk = ["日", "一", "二", "三", "四", "五", "六"][now.getDay()];
      $("#cabinDay").textContent = (now.getMonth() + 1) + "月" + now.getDate() + "日 星期" + wk;
    }
    if ($("#cabinSoft")) $("#cabinSoft").textContent = softMap[key] || softMap.midday;
  }

  function applyCabinCustom() {
    // 自訂人物／貓疊層有爛面：永遠唔疊，保留原圖人物同貓
    const chars = $("#cabinChars");
    if (chars) {
      chars.hidden = true;
      chars.setAttribute("aria-hidden", "true");
    }
    const note = $("#customOverlayNote");
    if (note) {
      note.textContent = "人物疊層暫時停用：現有自訂圖有爛面，小屋保留原圖人物同貓，唔再疊爛圖。自訂選項只記偏好，唔會改畫面。";
    }
  }

  function renderCustom() {
    const thumb = {
      gender: (id) => "jingxin/assets/cabin/custom/gender-" + id + ".png",
      cat: (id) => "jingxin/assets/cabin/custom/cat-" + id + ".png",
      shirt: (id) => "jingxin/assets/cabin/custom/shirt-" + id + ".png",
    };
    const bind = (elId, key, options) => {
      const row = $("#" + elId);
      if (!row) return;
      row.innerHTML = "";
      options.forEach((o) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip chip-visual" + (state.settings[key] === o.id ? " on" : "");
        const img = document.createElement("img");
        img.src = thumb[key](o.id);
        img.alt = o.label;
        img.width = 56;
        img.height = 56;
        const lab = document.createElement("span");
        lab.textContent = o.label;
        b.appendChild(img);
        b.appendChild(lab);
        b.addEventListener("click", () => {
          state.settings[key] = o.id;
          save();
          renderCustom();
          applyCabinCustom();
          renderCabinChrome();
        });
        row.appendChild(b);
      });
    };
    bind("customGender", "gender", CUSTOM.gender);
    bind("customCat", "cat", CUSTOM.cat);
    bind("customShirt", "shirt", CUSTOM.shirt);
    applyCabinCustom();
  }

  function readSitData() {
    const out = { totalMinutes: 0, scenes: { haakok: 0, thai: 0, kamakura: 0 } };
    try {
      const raw = localStorage.getItem(SIT_KEY);
      if (!raw) return out;
      const d = JSON.parse(raw);
      out.totalMinutes = Number(d.totalMinutes || d.minutes || d.total || 0) || 0;
      const sc = d.scenes || d.byScene || d.sceneMinutes || {};
      SCENES_SIT.forEach((s) => {
        out.scenes[s.id] = Number(sc[s.id] || sc[s.label] || 0) || 0;
      });
      if (!out.totalMinutes) {
        out.totalMinutes = SCENES_SIT.reduce((a, s) => a + (out.scenes[s.id] || 0), 0);
      }
    } catch (e) {}
    return out;
  }

  function dayEntries(y, m, day) {
    const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return state.entries.filter((e) => e.date === key);
  }

  function renderCalendar() {
    const grid = $("#calGrid");
    const title = $("#calTitle");
    if (!grid || !title) return;
    const { y, m } = calCursor;
    title.textContent = `${y}年${m + 1}月`;
    grid.innerHTML = "";
    ["日", "一", "二", "三", "四", "五", "六"].forEach((w) => {
      const h = document.createElement("div");
      h.className = "hd";
      h.textContent = w;
      grid.appendChild(h);
    });
    const first = new Date(y, m, 1);
    const start = first.getDay();
    const days = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < start; i++) {
      const e = document.createElement("div");
      grid.appendChild(e);
    }
    for (let d = 1; d <= days; d++) {
      const cell = document.createElement("div");
      const ents = dayEntries(y, m, d);
      cell.className = "cal-day" + (ents.length ? " has" : "");
      cell.textContent = String(d);
      if (ents.length) {
        const dot = document.createElement("div");
        dot.className = "dot";
        cell.appendChild(dot);
      }
      cell.addEventListener("click", () => {
        if (!ents.length) return;
        const e0 = ents[0];
        const mood = moodById(e0.mood);
        toast(`${d}日 · ${mood ? mood.label : ""}${e0.note ? " · " + e0.note : ""}`);
      });
      grid.appendChild(cell);
    }
  }

  function renderSummary() {
    const { y, m } = calCursor;
    const monthKeys = state.entries.filter((e) => {
      const [yy, mm] = e.date.split("-").map(Number);
      return yy === y && mm === m + 1;
    });
    if ($("#sumCount")) $("#sumCount").textContent = String(monthKeys.length);
    const counts = {};
    monthKeys.forEach((e) => { counts[e.mood] = (counts[e.mood] || 0) + 1; });
    let best = null, bestN = 0;
    Object.entries(counts).forEach(([id, n]) => { if (n > bestN) { best = id; bestN = n; } });
    const bm = best ? moodById(best) : null;
    if ($("#sumMood")) $("#sumMood").textContent = bm ? bm.label : "—";
  }

  function lowMoodNudge() {
    const recent = state.entries.slice(0, 5);
    const lowN = recent.filter((e) => e.mood === "low").length;
    const el = $("#lowNudge");
    if (el) el.classList.toggle("show", lowN >= 2);
  }

  function renderList() {
    const box = $("#entryList");
    if (!box) return;
    const list = state.entries.slice(0, 12);
    if (!list.length) {
      box.className = "empty";
      box.textContent = "暫時未有紀錄";
      return;
    }
    box.className = "";
    box.innerHTML = "";
    list.forEach((e) => {
      const mood = moodById(e.mood);
      const row = document.createElement("div");
      row.className = "entry";
      row.innerHTML = `<div style="font-size:1.4rem">${mood ? mood.face : "·"}</div><div style="flex:1"><div style="font-weight:700">${e.date} · ${mood ? mood.label : ""}</div><div style="color:var(--muted);font-size:.9rem">${e.note || "（冇寫一句）"}</div></div><button type="button" class="btn btn-ghost" style="min-height:36px;padding:6px 12px;font-size:.85rem">改</button>`;
      row.querySelector("button").addEventListener("click", () => openEdit(e.id));
      box.appendChild(row);
    });
  }

  function renderTodaySentence() {
    const el = $("#todaySentence");
    if (!el) return;
    const today = state.entries.find((e) => e.date === todayKey());
    if (!today) {
      el.className = "empty";
      el.textContent = "今日未寫一句";
      return;
    }
    const mood = moodById(today.mood);
    el.className = "";
    el.textContent = `${mood ? mood.label + " · " : ""}${today.note || "（冇寫一句）"}`;
  }

  function openEdit(id) {
    editId = id;
    const e = state.entries.find((x) => x.id === id);
    if (!e) return;
    e._editMood = e.mood;
    const pick = (mid) => {
      e._editMood = mid;
      renderMoodButtons($("#editMoods"), mid, pick);
    };
    renderMoodButtons($("#editMoods"), e.mood, pick);
    if ($("#editNote")) $("#editNote").value = e.note || "";
    $("#editMask")?.classList.add("open");
  }

  function renderSupport() {
    Object.keys(SUPPORT).forEach((k) => {
      const pane = $("#tab-" + k);
      if (!pane) return;
      pane.innerHTML = "";
      SUPPORT[k].forEach((s) => {
        const row = document.createElement("div");
        row.className = "support-item";
        row.innerHTML = `<div><div style="font-weight:700">${s.name}</div><div style="font-size:.8rem;color:var(--muted)">${s.meta}</div></div><a href="tel:${s.tel}">${s.phone}</a>`;
        pane.appendChild(row);
      });
    });
  }

  function renderHistoryBits() {
    renderCalendar();
    renderSummary();
    renderList();
    renderTodaySentence();
    lowMoodNudge();
    renderOrbs();
  }

  function renderTodos() {
    const box = $("#todoList");
    if (!box) return;
    box.innerHTML = "";
    state.todos.forEach((t) => {
      const row = document.createElement("div");
      row.className = "todo-item" + (t.done ? " done" : "");
      row.innerHTML = `<input type="checkbox" ${t.done ? "checked" : ""} aria-label="完成"><div class="ttext">${t.text}</div><span aria-hidden="true">${t.icon || ""}</span>${t.mins ? `<span class="tmins">${t.mins} 分鐘</span>` : ""}`;
      row.querySelector("input").addEventListener("change", (ev) => {
        t.done = !!ev.target.checked;
        save();
        renderTodos();
      });
      box.appendChild(row);
    });
  }

  function renderUnlocks() {
    const sit = readSitData();
    const mins = sit.totalMinutes;
    const line = $("#sitMinutesLine");
    if (line) {
      line.textContent = mins > 0
        ? "三個場景一共大約 " + Math.floor(mins) + " 分鐘（只你自己睇到）"
        : "喺海角禪院、泰國寺、鎌倉大佛坐低之後，分鐘會累積喺呢度。";
    }
    const scenes = $("#sitScenes");
    if (scenes) {
      scenes.innerHTML = "";
      SCENES_SIT.forEach((s) => {
        const el = document.createElement("div");
        el.className = "sit-scene-row";
        const m = Math.floor(sit.scenes[s.id] || 0);
        el.innerHTML = "<span>" + s.label + "</span><strong>" + m + " 分鐘</strong>";
        scenes.appendChild(el);
      });
    }
    const row = $("#unlockRow");
    if (!row) return;
    row.innerHTML = "";
    UNLOCKS.forEach((u) => {
      const el = document.createElement("div");
      el.className = "unlock-item" + (mins >= u.min ? " on" : "");
      el.innerHTML = "<span>" + u.label + "</span><span>" + (mins >= u.min ? "已達成" : Math.floor(mins) + "／" + u.min) + "</span>";
      row.appendChild(el);
    });
  }

  /* —— WebAudio soft noise (no external files) —— */
  function ensureAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  }
  function stopNoiseNodes() {
    if (!noiseNodes) return;
    try { noiseNodes.gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.15); } catch (e) {}
    setTimeout(() => {
      try { noiseNodes.src.stop(); } catch (e) {}
      try { noiseNodes.src.disconnect(); noiseNodes.filter.disconnect(); noiseNodes.gain.disconnect(); } catch (e) {}
      noiseNodes = null;
    }, 200);
  }
  function startNoise(kind) {
    const ctx = ensureAudio();
    stopNoiseNodes();
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    if (kind === "rain") { filter.type = "lowpass"; filter.frequency.value = 900; gain.gain.value = 0.08; }
    else if (kind === "waves") { filter.type = "lowpass"; filter.frequency.value = 400; gain.gain.value = 0.1; }
    else if (kind === "forest") { filter.type = "bandpass"; filter.frequency.value = 1200; filter.Q.value = 0.7; gain.gain.value = 0.06; }
    else { filter.type = "lowpass"; filter.frequency.value = 280; gain.gain.value = 0.05; }
    src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    src.start();
    noiseNodes = { src, filter, gain };
    setRainFx(kind === "rain");
  }

  function renderNoiseGrid() {
    const grid = $("#noiseGrid");
    if (!grid) return;
    grid.innerHTML = "";
    NOISES.forEach((n) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "noise-tile" + (noise.id === n.id ? " on" : "");
      b.innerHTML = `<span class="nico"><img class="nico-img" src="jingxin/assets/noise/${n.id}.png" alt="" draggable="false"></span><span class="nlabel">${n.label}</span>`;
      b.addEventListener("click", () => {
        noise.id = n.id;
        renderNoiseGrid();
        if (noise.playing) startNoise(n.kind);
      });
      grid.appendChild(b);
    });
  }

  function fmtSec(s) {
    s = Math.max(0, Math.floor(s));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }
  function updateNoiseUI() {
    if ($("#noiseElapsed")) $("#noiseElapsed").textContent = fmtSec(noise.elapsed);
    if ($("#noiseTotal")) $("#noiseTotal").textContent = fmtSec(noise.duration);
    if ($("#noiseSeek")) $("#noiseSeek").value = String(noise.elapsed);
    if ($("#noiseTimerChip")) $("#noiseTimerChip").textContent = Math.round(noise.duration / 60) + " 分鐘 ▾";
    const play = $("#noisePlay");
    if (play) play.textContent = noise.playing ? "⏸" : "▶";
  }
  function tickNoise() {
    if (!noise.playing) return;
    noise.elapsed += 1;
    if (noise.elapsed >= noise.duration) {
      noise.playing = false;
      stopNoiseNodes();
      setRainFx(false);
      noise.elapsed = 0;
      clearInterval(noise.timer);
      noise.timer = null;
    }
    updateNoiseUI();
  }
  function toggleNoise() {
    const n = NOISES.find((x) => x.id === noise.id) || NOISES[0];
    if (noise.playing) {
      noise.playing = false;
      stopNoiseNodes();
      setRainFx(false);
      clearInterval(noise.timer);
      noise.timer = null;
    } else {
      noise.playing = true;
      startNoise(n.kind);
      clearInterval(noise.timer);
      noise.timer = setInterval(tickNoise, 1000);
    }
    updateNoiseUI();
  }

  function wxLabel(code) {
    if (code === 0) return "晴朗";
    if (code === 1 || code === 2) return "多雲";
    if (code === 3) return "陰天";
    if (code === 45 || code === 48) return "有霧";
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "有雨";
    if ([71, 73, 75, 85, 86].includes(code)) return "有雪";
    if ([95, 96, 99].includes(code)) return "雷暴";
    return "多雲";
  }
  async function fetchWeather(lat, lon, place) {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,weather_code&timezone=auto";
    const res = await fetch(url);
    const data = await res.json();
    const t = data && data.current && data.current.temperature_2m;
    const code = data && data.current && data.current.weather_code;
    const icons = { 0: "☀️", 1: "🌤", 2: "⛅", 3: "☁️", 45: "🌫", 61: "🌧", 80: "🌧", 95: "⛈" };
    return {
      temp: t != null ? Math.round(t) + "°" : "—°",
      icon: icons[code] || "⛅",
      place: place || "深水埗",
      desc: wxLabel(code),
    };
  }
  function setWxDisplay(place, temp, desc) {
    const line = $("#wxLine");
    const placeT = place || "深水埗";
    const tempT = (temp === null || temp === undefined || temp === "") ? "—°" : (String(temp).includes("°") ? String(temp) : String(temp) + "°");
    const descT = desc || "—";
    const real = !!place && temp !== null && temp !== undefined && temp !== "" && !String(temp).includes("—") && !!desc && desc !== "—";
    const btnEl = $("#wxBtn");
    if (!real) {
      if (line) line.textContent = "天氣載入中";
      if (btnEl) btnEl.classList.add("wx-loading");
      return;
    }
    if (btnEl) btnEl.classList.remove("wx-loading");
    if (line) line.textContent = placeT + " " + tempT + " " + descT;
    // legacy nodes if present
    if ($("#wxPlace")) $("#wxPlace").textContent = placeT;
    if ($("#wxTemp")) $("#wxTemp").textContent = tempT;
    if ($("#wxDesc")) $("#wxDesc").textContent = descT;
  }


  function applyWeather(w) {
    $("#wxBtn") && $("#wxBtn").classList.remove("need");
    setWxDisplay(w.place, w.temp, w.desc);
    if ($("#wxIcon")) $("#wxIcon").textContent = w.icon || "⛅";
  }
  async function loadDefaultWeather() {
    try {
      const w = await fetchWeather(22.3308, 114.1622, "深水埗");
      applyWeather(w);
    } catch (e) {
      setWxDisplay(null, null, null);
    }
  }
    function requestWeather() {
    if (!navigator.geolocation) { loadDefaultWeather(); return; }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const w = await fetchWeather(pos.coords.latitude, pos.coords.longitude, "你附近");
          applyWeather(w);
        } catch (e) { toast("天氣暫時拎唔到"); }
      },
      () => loadDefaultWeather(),
      { enableHighAccuracy: false, timeout: 8000 }
    );
  }

  function showPage(name) {
    let page = name;
    if (name === "mood" || name === "noise") page = "home";
    $$(".page").forEach((p) => p.classList.add("hidden"));
    const pg = $("#page-" + page);
    if (pg) pg.classList.remove("hidden");
    $$(".nav button").forEach((b) => {
      if (name === "mood" || name === "noise") b.classList.toggle("on", b.dataset.page === name);
      else b.classList.toggle("on", b.dataset.page === name);
    });
    if (page === "home") {
      renderCabinChrome();
      renderOrbs();
      updateQuestHint();
      renderMoodButtons($("#moodRowHome"), selectedMood, pickMood);
      renderMoodButtons($("#moodRow"), selectedMood, pickMood);
      renderNoiseGrid();
      updateNoiseUI();
      renderTodos();
      if (name === "mood") $("#homeMoodBlock") && $("#homeMoodBlock").scrollIntoView({ behavior: "smooth", block: "start" });
      if (name === "noise") $("#homeNoiseBlock") && $("#homeNoiseBlock").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (name === "record") renderHistoryBits();
    if (name === "me") { renderCustom(); renderUnlocks(); renderCabinChrome(); }
  }

  function wire() {
    $$(".nav button").forEach((b) => b.addEventListener("click", () => showPage(b.dataset.page)));
    $("#btnSave")?.addEventListener("click", onSave);
    $("#btnSaveHome")?.addEventListener("click", () => {
      const homeNote = $("#noteInputHome");
      const moodNote = $("#noteInput");
      if (homeNote && moodNote) moodNote.value = homeNote.value;
      onSave();
    });
    $("#btnSkip")?.addEventListener("click", onSkip);
    $("#wxBtn")?.addEventListener("click", requestWeather);
    $("#noiseGoHome")?.addEventListener("click", () => showPage("noise"));
    $("#calPrev")?.addEventListener("click", () => { calCursor.m--; if (calCursor.m < 0) { calCursor.m = 11; calCursor.y--; } renderHistoryBits(); });
    $("#calNext")?.addEventListener("click", () => { calCursor.m++; if (calCursor.m > 11) { calCursor.m = 0; calCursor.y++; } renderHistoryBits(); });
    $$(".tabs button").forEach((b) => b.addEventListener("click", () => {
      $$(".tabs button").forEach((x) => x.classList.toggle("on", x === b));
      $$(".support-pane").forEach((p) => p.classList.toggle("on", p.id === "tab-" + b.dataset.tab));
    }));
    $("#btnEditCancel")?.addEventListener("click", () => { $("#editMask")?.classList.remove("open"); editId = null; });
    $("#btnEditSave")?.addEventListener("click", () => {
      const e = state.entries.find((x) => x.id === editId);
      if (e) {
        e.mood = e._editMood || e.mood;
        e.note = ($("#editNote")?.value || "").trim();
        save();
        renderHistoryBits();
        toast("改好咗");
      }
      $("#editMask")?.classList.remove("open");
      editId = null;
    });
    $("#noisePlay")?.addEventListener("click", toggleNoise);
    $("#noisePrev")?.addEventListener("click", () => {
      const i = NOISES.findIndex((n) => n.id === noise.id);
      noise.id = NOISES[(i - 1 + NOISES.length) % NOISES.length].id;
      renderNoiseGrid();
      if (noise.playing) startNoise(NOISES.find((n) => n.id === noise.id).kind);
    });
    $("#noiseNext")?.addEventListener("click", () => {
      const i = NOISES.findIndex((n) => n.id === noise.id);
      noise.id = NOISES[(i + 1) % NOISES.length].id;
      renderNoiseGrid();
      if (noise.playing) startNoise(NOISES.find((n) => n.id === noise.id).kind);
    });
    $("#noiseFav")?.addEventListener("click", () => {
      noise.fav = !noise.fav;
      $("#noiseFav").textContent = noise.fav ? "♥" : "♡";
    });
    $("#noiseSeek")?.addEventListener("input", (ev) => {
      noise.elapsed = Number(ev.target.value) || 0;
      updateNoiseUI();
    });
    $("#noiseTimerChip")?.addEventListener("click", () => {
      const opts = [300, 600, 900, 1800];
      const i = opts.indexOf(noise.duration);
      noise.duration = opts[(i + 1) % opts.length];
      if ($("#noiseSeek")) $("#noiseSeek").max = String(noise.duration);
      updateNoiseUI();
    });
    $("#todoAdd")?.addEventListener("click", () => {
      const text = prompt("寫低一件細細嘅事", "休息五分鐘");
      if (!text) return;
      state.todos.push({ id: "t" + Date.now(), text: text.trim(), mins: 0, icon: "✨", done: false });
      save();
      renderTodos();
    });
    $("#optAutoPeriod")?.addEventListener("change", (ev) => {
      state.settings.autoPeriod = !!ev.target.checked;
      save();
      renderCabinChrome();
    });
    $("#catHotspot")?.addEventListener("click", () => playPurr());
    const muteBtn = $("#purrMute");
    if (muteBtn) {
      muteBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        purrMuted = !purrMuted;
        if (purrMuted) stopPurrSound();
        else if (purrOn) purrLoop();
        updatePurrMuteBtn();
      });
    }
  }

  function refresh() {
    state = load();
    if ($("#optAutoPeriod")) $("#optAutoPeriod").checked = state.settings.autoPeriod !== false;
    renderCabinChrome();
    renderMoodButtons($("#moodRowHome"), selectedMood, pickMood);
    renderMoodButtons($("#moodRow"), selectedMood, pickMood);
    renderOrbs();
    showReminder();
    updateQuestHint();
    renderSupport();
    renderHistoryBits();
    renderTodos();
    renderCustom();
    renderUnlocks();
    renderNoiseGrid();
    updateNoiseUI();
    loadDefaultWeather();
  }

  const closeBtn = $("#jingxinClose");
  const closeGlobal = document.getElementById("jingxinCloseGlobal");
  function requestClose() {
    try {
      if (window.__jingxinClose) window.__jingxinClose();
      else {
        const host = document.getElementById("jingxinHost");
        if (host) {
          host.classList.remove("open");
          host.setAttribute("aria-hidden", "true");
          document.body.classList.remove("jingxin-open");
        }
      }
    } catch (e) {}
  }
  closeGlobal?.addEventListener("click", requestClose);
  // cabin float shares id jingxinClose; bridge usually binds it

  wire();
  refresh();
  setInterval(renderCabinChrome, 30000);
  window.__jingxin = {
    refresh,
    showPage,
    storeKey: STORE_KEY,
    setPeriod(key) {
      state.settings.autoPeriod = false;
      state.settings.forcePeriod = key;
      renderCabinChrome();
    },
    playPurr,
    setRainFx,
  };
})();
