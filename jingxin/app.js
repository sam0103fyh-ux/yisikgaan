(() => {
  const STORE_KEY = "jingxin-cabin-v1";
  const ORB_GOAL = 20;
  const MOODS = [
    { id: "calm", label: "平靜", face: "😌", color: "#7FB892", rank: 4 },
    { id: "happy", label: "開心", face: "🙂", color: "#E8A06A", rank: 5 },
    { id: "tired", label: "有啲攰", face: "😮‍💨", color: "#A58BC8", rank: 3 },
    { id: "home", label: "想家", face: "🏠", color: "#7BA7C9", rank: 2 },
    { id: "low", label: "低落", face: "😔", color: "#D67A8F", rank: 1 },
    { id: "inspire", label: "充滿靈感", face: "✨", color: "#D4B84A", rank: 5 },
  ];
  // 六個心情跟參考圖：平靜、開心、有點累→有啲攰、想家、低落、充滿靈感→靈感（粵語短稱，方便六格排得落）

  const REMINDERS = [
    "風暴大雨都會過，天空本質冇變，你都係",
    "你唔使變得平靜先至坐得。坐住，已經喺度望住一切。",
    "一息之間，已經夠。唔使趕下一啖氣。",
    "心嘈嘅時候，都仍然可以返屋企。",
    "今日做到幾多就幾多，唔坐都冇對唔住邊個。",
    "光唔使好刺眼。微微一點，都已經喺度。",
    "你寫畀自己嘅一句，已經係一種溫柔。",
  ];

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

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { entries: [], orbs: 0, lantern: false };
      const data = JSON.parse(raw);
      return {
        entries: Array.isArray(data.entries) ? data.entries : [],
        orbs: Number(data.orbs) || 0,
        lantern: !!data.lantern,
      };
    } catch {
      return { entries: [], orbs: 0, lantern: false };
    }
  }
  function save(state) {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }

  let state = load();
  let selectedMood = null;
  let editId = null;
  let calCursor = new Date();
  calCursor.setDate(1);
  let selectedDay = null; // {y, m, day} 兩個日曆共用
  let draftMood = null; // 揀咗但未儲存
  let leftWithDraft = false;
  let currentPage = "home";
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

  function todayKey(d = new Date()) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function formatTopDate(d = new Date()) {
    return d.getMonth() + 1 + "月" + d.getDate() + "日 星期" + weekdays[d.getDay()];
  }
  function greetingTitle() {
    const h = new Date().getHours();
    if (h < 11) return "早晨，返到靜心小屋";
    if (h < 18) return "午安，返到靜心小屋";
    return "晚安，返到靜心小屋";
  }

  function monthLabel(y, m) {
    return y + "年" + (m + 1) + "月";
  }
  function isCurrentMonth(y, m) {
    const now = new Date();
    return now.getFullYear() === y && now.getMonth() === m;
  }
  function isFutureMonth(y, m) {
    const now = new Date();
    return y > now.getFullYear() || (y === now.getFullYear() && m > now.getMonth());
  }
  function dayEntries(y, m, day) {
    const key = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
    return state.entries.filter((en) => en.date === key).sort((a, b) => b.createdAt - a.createdAt);
  }
  function describeDay(y, m, day) {
    const list = dayEntries(y, m, day);
    if (!list.length) return "呢日未有紀錄";
    return list
      .map((en) => {
        const mood = moodById(en.mood);
        return en.date + " · " + (mood ? mood.label : "") + (en.note ? "：「" + en.note + "」" : "（當日未寫一句）");
      })
      .join("　");
  }
  // 小屋首頁同紀錄頁用同一個日曆：同一個月份、同一個揀中日子、同一套行為
  function renderCalendars() {
    const y = calCursor.getFullYear();
    const m = calCursor.getMonth();
    const today = new Date();
    const byDay = {};
    monthEntries(y, m).forEach((en) => {
      const day = Number(en.date.slice(8, 10));
      if (!byDay[day] || en.createdAt > byDay[day].createdAt) byDay[day] = en;
    });
    const atCurrent = isCurrentMonth(y, m) || isFutureMonth(y, m);
    $$(".jx-cal, #page-history .card").forEach(() => {});
    const cards = $$("#jingxinApp .cal-grid").map((g) => g.parentElement);
    cards.forEach((card) => {
      const title = card.querySelector(".cal-title");
      if (title) title.textContent = monthLabel(y, m);
      const next = card.querySelector(".cal-next");
      if (next) {
        next.disabled = atCurrent;
        next.setAttribute("aria-disabled", atCurrent ? "true" : "false");
      }
      const back = card.querySelector(".cal-today-btn");
      if (back) back.hidden = isCurrentMonth(y, m);
      const grid = card.querySelector(".cal-grid");
      grid.innerHTML = "";
      weekdays.forEach((w) => {
        const d = document.createElement("div");
        d.className = "dow";
        d.textContent = w;
        grid.appendChild(d);
      });
      const startPad = new Date(y, m, 1).getDay();
      for (let i = 0; i < startPad; i++) {
        const cell = document.createElement("div");
        cell.className = "cal-day muted";
        cell.setAttribute("aria-hidden", "true");
        grid.appendChild(cell);
      }
      const days = new Date(y, m + 1, 0).getDate();
      for (let day = 1; day <= days; day++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day";
        btn.dataset.day = String(day);
        if (today.getFullYear() === y && today.getMonth() === m && today.getDate() === day) btn.classList.add("today");
        const sel = selectedDay && selectedDay.y === y && selectedDay.m === m && selectedDay.day === day;
        if (sel) {
          btn.classList.add("selected");
          btn.setAttribute("aria-pressed", "true");
        }
        const en = byDay[day];
        btn.innerHTML = "<span>" + day + "</span>" + (en ? '<span class="dot ' + en.mood + '"></span>' : "");
        btn.setAttribute("aria-label", monthLabel(y, m) + day + "日" + (en ? "，有紀錄" : ""));
        btn.addEventListener("click", () => {
          selectedDay = { y, m, day };
          const msg = describeDay(y, m, day);
          renderCalendars();
          $$("#jingxinApp .cal-detail").forEach((el) => (el.textContent = msg));
          revealDayDetail(card.querySelector(".cal-detail"));
          const hint = $("#chartHint");
          if (hint && dayEntries(y, m, day).length) hint.textContent = msg;
        });
        grid.appendChild(btn);
      }
      const detail = card.querySelector(".cal-detail");
      if (detail) {
        if (selectedDay && selectedDay.y === y && selectedDay.m === m) detail.textContent = describeDay(y, m, selectedDay.day);
        else detail.textContent = "撳一個日子，睇吓嗰日嘅心情。";
      }
    });
  }
  // 撳完日子，如果嗰日嘅說明俾底部導覽遮住或者喺畫面外，就捲到見到為止
  function revealDayDetail(detail) {
    if (!detail) return;
    const page = detail.closest(".page");
    const nav = $(".nav");
    if (!page || !nav) return;
    const d = detail.getBoundingClientRect();
    const n = nav.getBoundingClientRect();
    const p = page.getBoundingClientRect();
    if (d.bottom > n.top - 8 || d.top < p.top) {
      // 只捲小屋入面嗰頁，唔好連帶郁到外層畫面（外層一郁，成個小屋會向下移）
      const pr = page.getBoundingClientRect();
      const dr = detail.getBoundingClientRect();
      const delta = dr.top - pr.top - (page.clientHeight - dr.height) / 2;
      page.scrollTo({ top: Math.max(0, page.scrollTop + delta), behavior: "smooth" });
    }
  }
  function renderHomeCalendar() {
    renderCalendars();
  }
  function shiftMonth(delta) {
    const next = new Date(calCursor.getFullYear(), calCursor.getMonth() + delta, 1);
    if (delta > 0 && isFutureMonth(next.getFullYear(), next.getMonth())) return;
    calCursor = next;
    selectedDay = null;
    const hint = $("#chartHint");
    if (hint) hint.textContent = "撳圓點可以睇當日一句";
    renderHistory();
  }
  function goCurrentMonth() {
    calCursor = new Date();
    calCursor.setDate(1);
    selectedDay = null;
    const hint = $("#chartHint");
    if (hint) hint.textContent = "撳圓點可以睇當日一句";
    renderHistory();
  }
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }
  function moodById(id) {
    return MOODS.find((m) => m.id === id);
  }

  // 柔和粉彩圓臉，跟參考圖
  function faceSvg(id) {
    const ink = { calm: "#6E9A7C", happy: "#D08A5E", tired: "#8C78B0", home: "#6C93B8", low: "#C77C90", inspire: "#C4A040" }[id] || "#8A7B6C";
    let eyes = '<circle cx="15" cy="19" r="1.9" fill="' + ink + '"/><circle cx="25" cy="19" r="1.9" fill="' + ink + '"/>';
    let mouth = '<path d="M16.5 24.5 Q20 27.5 23.5 24.5" fill="none" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';
    let extra = '';
    if (id === "calm") {
      eyes = '<path d="M12.5 19.5 Q15 17 17.5 19.5" fill="none" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/><path d="M22.5 19.5 Q25 17 27.5 19.5" fill="none" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';
      mouth = '<path d="M17.5 24.5 Q20 26.5 22.5 24.5" fill="none" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';
    } else if (id === "happy") {
      mouth = '<path d="M15.5 23.5 Q20 29 24.5 23.5 Z" fill="' + ink + '" opacity=".85"/>';
    } else if (id === "tired") {
      eyes = '<path d="M12.5 19 H17.5" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/><path d="M22.5 19 H27.5" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';
      mouth = '<path d="M17.5 25.5 H22.5" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';
    } else if (id === "home") {
      mouth = '<path d="M17.5 25.5 Q20 24.5 22.5 25.5" fill="none" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';
      extra = '<path d="M27.5 22.5 q-2.4 3.2 0 4.6 q2.4 -1.4 0 -4.6Z" fill="#8FB9DC"/>';
    } else if (id === "low") {
      mouth = '<path d="M16.5 26.5 Q20 23.5 23.5 26.5" fill="none" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round"/>';
    } else if (id === "inspire") {
      eyes = '<path d="M15 16.6 l.9 1.9 2 .3 -1.5 1.4 .4 2 -1.8 -1 -1.8 1 .4 -2 -1.5 -1.4 2 -.3Z" fill="' + ink + '"/><path d="M25 16.6 l.9 1.9 2 .3 -1.5 1.4 .4 2 -1.8 -1 -1.8 1 .4 -2 -1.5 -1.4 2 -.3Z" fill="' + ink + '"/>';
      extra = '<path d="M32 7 l1 2.4 2.4 1 -2.4 1 -1 2.4 -1 -2.4 -2.4 -1 2.4 -1Z" fill="#E8C55A"/><path d="M8 9 l.7 1.6 1.6.7 -1.6.7 -.7 1.6 -.7 -1.6 -1.6 -.7 1.6 -.7Z" fill="#E8C55A"/>';
    }
    const blush = '<circle cx="12" cy="23" r="2" fill="#F2B8B0" opacity=".55"/><circle cx="28" cy="23" r="2" fill="#F2B8B0" opacity=".55"/>';
    return '<svg viewBox="0 0 40 40" aria-hidden="true">' + eyes + mouth + blush + extra + "</svg>";
  }

  function renderMoodButtons(container, selected, onPick) {
    if (!container) return;
    container.innerHTML = "";
    MOODS.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mood" + (selected === m.id ? " sel" : "");
      btn.dataset.m = m.id;
      btn.innerHTML = '<span class="face" aria-hidden="true">' + faceSvg(m.id) + '</span><span class="lab">' + m.label + "</span>";
      btn.setAttribute("aria-pressed", selected === m.id ? "true" : "false");
      btn.setAttribute("aria-label", m.label);
      btn.addEventListener("click", () => onPick(m.id));
      container.appendChild(btn);
    });
  }

  function renderOrbs() {
    const n = Math.min(ORB_GOAL, state.orbs);
    const pct = (n / ORB_GOAL) * 100;
    const fill = $("#orbFill");
    const fill2 = $("#orbFill2");
    if (fill) fill.style.width = pct + "%";
    if (fill2) fill2.style.width = pct + "%";
    const c1 = $("#orbCount");
    const c2 = $("#orbCount2");
    if (c1) c1.textContent = n + "／" + ORB_GOAL;
    if (c2) c2.textContent = n + "／" + ORB_GOAL;
    [$("#orbRow"), $("#orbRow2")].forEach((row) => {
      if (!row) return;
      row.innerHTML = "";
      // show 20 dots in a wrapping row; lit up to n
      for (let i = 0; i < ORB_GOAL; i++) {
        const d = document.createElement("div");
        d.className = "orb-dot" + (i < n ? " lit" : "");
        row.appendChild(d);
      }
    });
    const unlocked = state.lantern || state.orbs >= ORB_GOAL;
    state.lantern = unlocked;
    const hl = $("#homeLantern");
    if (hl) hl.classList.toggle("lit", unlocked);
    const note = $("#orbNote");
    if (note) {
      const left = Math.max(0, ORB_GOAL - n);
      note.textContent = unlocked ? "提燈已經點亮。唔使趕，慢慢嚟。" : "再收集 " + left + " 粒光，就點亮你嘅提燈。";
    }
    const badge = $("#lanternBadge");
    if (badge) badge.classList.toggle("on", unlocked);
    const st = $("#lanternStatus");
    if (st) {
      st.textContent = unlocked
        ? "提燈已經喺小屋亮起。之後每次靜心，仍然可以繼續收集光，純屬溫柔記念。"
        : "仲未點亮。收集滿 " + ORB_GOAL + " 粒光，提燈會喺小屋亮起。唔趕，唔坐都冇事。";
    }
    const hint = $("#orbHint");
    if (hint) {
      hint.textContent =
        "每次記低今日感覺可以收集一粒光。集齊 " + ORB_GOAL + " 粒，小屋提燈會亮起。唔使趕，唔記都冇事。";
    }
  }

  function updateUnsaved() {
    const b = $("#unsavedBadge");
    if (!b) return;
    const show = !!draftMood && leftWithDraft && currentPage === "home";
    b.hidden = !show;
  }
  function pickMood(id) {
    selectedMood = id;
    draftMood = id;
    updateUnsaved();
    renderMoodButtons($("#moodRow"), selectedMood, pickMood);
  }
  function pickEditMood(id) {
    selectedMood = id;
    renderMoodButtons($("#editMoods"), selectedMood, pickEditMood);
  }

  // 心情直接喺主畫面，冇底部彈出頁
  function openSheet() {
    showPage("home");
    const card = $(".mood-card");
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function playCatHeart() {
    const h = $("#catHeart");
    if (!h) return;
    h.classList.remove("show");
    void h.offsetWidth;
    h.classList.add("show");
  }
  function reminderForToday() {
    const day = Math.floor(Date.now() / 86400000);
    return REMINDERS[day % REMINDERS.length];
  }
  function showReminder() {
    const line = $("#reminderLine");
    const card = $("#reminderCard");
    if (line) line.textContent = reminderForToday();
    if (card) card.classList.add("show");
  }
  function addOrbOncePerDay() {
    const key = todayKey();
    const already = state.entries.some((e) => e.date === key && e.gotOrb);
    if (already) return false;
    state.orbs = Math.min(999, state.orbs + 1);
    if (state.orbs >= ORB_GOAL) state.lantern = true;
    return true;
  }

  function onSave() {
    if (!selectedMood) {
      toast("揀一個心情先啦");
      return;
    }
    const note = (($("#noteInput") && $("#noteInput").value) || "").trim();
    const gotOrb = addOrbOncePerDay();
    state.entries.unshift({
      id: "e" + Date.now(),
      date: todayKey(),
      mood: selectedMood,
      note,
      gotOrb,
      createdAt: Date.now(),
    });
    save(state);
    selectedMood = null;
    draftMood = null;
    leftWithDraft = false;
    updateUnsaved();
    if ($("#noteInput")) $("#noteInput").value = "";
    renderMoodButtons($("#moodRow"), null, pickMood);
    renderHomeCalendar();
    playCatHeart();
    renderOrbs();
    showReminder();
    const qh = $("#questHint");
    if (qh) qh.textContent = gotOrb ? "今日嘅光已經收埋。想再寫都可以。" : "今日已經收過一粒光。呢句都幫你記低咗。";
    toast(gotOrb ? "已儲存 · 多咗一粒光" : "已儲存");
    renderHistory();
  }
  function onSkip() {
    // 唔記住：清走未儲存嘅心情同句子，唔會寫入紀錄
    selectedMood = null;
    draftMood = null;
    leftWithDraft = false;
    updateUnsaved();
    if ($("#noteInput")) $("#noteInput").value = "";
    renderMoodButtons($("#moodRow"), null, pickMood);
    toast("已清走，冇記住");
  }

  function monthEntries(y, m) {
    const prefix = y + "-" + String(m + 1).padStart(2, "0");
    return state.entries.filter((e) => e.date.startsWith(prefix));
  }

  function renderCalendar() {
    renderCalendars();
  }

  function renderChart() {
    const y = calCursor.getFullYear();
    const m = calCursor.getMonth();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const map = {};
    monthEntries(y, m).forEach((e) => {
      const day = Number(e.date.slice(8, 10));
      if (!map[day] || e.createdAt > map[day].createdAt) map[day] = e;
    });
    const points = [];
    for (let day = 1; day <= daysInMonth; day++) {
      if (map[day]) {
        const mood = moodById(map[day].mood);
        points.push({ day, rank: mood ? mood.rank : 3, entry: map[day], mood });
      }
    }
    const svg = $("#moodChart");
    if (!svg) return;
    const W = 320, H = 170, pad = 22;
    const wrap = svg.parentElement;
    if (!points.length) {
      svg.setAttribute("viewBox", "0 0 320 64");
      if (wrap) wrap.classList.add("empty-chart");
      svg.innerHTML = '<text x="160" y="40" text-anchor="middle" fill="#5A4838" font-size="16">' + (isCurrentMonth(y, m) ? "呢個月未有心情點" : monthLabel(y, m) + "未有心情點") + "</text>";
      return;
    }
    svg.setAttribute("viewBox", "0 0 320 170");
    if (wrap) wrap.classList.remove("empty-chart");
    const xAt = (day) => pad + ((day - 1) / Math.max(1, daysInMonth - 1)) * (W - pad * 2);
    const yAt = (rank) => H - pad - ((rank - 1) / 4) * (H - pad * 2);
    // 單調三次插值：曲線順住點嘅高低走，唔會喺兩點之間沉落去或者彈高
    const xs = points.map((p) => xAt(p.day));
    const ys = points.map((p) => yAt(p.rank));
    let curve = "M" + xs[0].toFixed(1) + " " + ys[0].toFixed(1);
    if (points.length === 2) {
      curve += " L" + xs[1].toFixed(1) + " " + ys[1].toFixed(1);
    } else if (points.length > 2) {
      const n = xs.length;
      const dx = [], dy = [], m = [];
      for (let i = 0; i < n - 1; i++) {
        dx.push(xs[i + 1] - xs[i]);
        dy.push(ys[i + 1] - ys[i]);
        m.push(dy[i] / dx[i]);
      }
      const t = [m[0]];
      for (let i = 1; i < n - 1; i++) {
        if (m[i - 1] * m[i] <= 0) t.push(0);
        else {
          const w1 = 2 * dx[i] + dx[i - 1], w2 = dx[i] + 2 * dx[i - 1];
          t.push((w1 + w2) / (w1 / m[i - 1] + w2 / m[i]));
        }
      }
      t.push(m[n - 2]);
      for (let i = 0; i < n - 1; i++) {
        const h = dx[i] / 3;
        curve +=
          " C " + (xs[i] + h).toFixed(1) + " " + (ys[i] + t[i] * h).toFixed(1) +
          " " + (xs[i + 1] - h).toFixed(1) + " " + (ys[i + 1] - t[i + 1] * h).toFixed(1) +
          " " + xs[i + 1].toFixed(1) + " " + ys[i + 1].toFixed(1);
      }
    }
    let dots = "";
    points.forEach((p) => {
      const x = xAt(p.day), y = yAt(p.rank);
      dots +=
        '<circle class="chart-dot" data-id="' +
        p.entry.id +
        '" cx="' +
        x.toFixed(1) +
        '" cy="' +
        y.toFixed(1) +
        '" r="7" fill="' +
        (p.mood ? p.mood.color : "#C0B0A0") +
        '" stroke="#FFF9F1" stroke-width="3" style="cursor:pointer" />';
    });
    svg.innerHTML =
      '<path d="' + curve + '" fill="none" stroke="#E2D3BF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>' + dots;
    $$(".chart-dot", svg).forEach((c) => {
      c.addEventListener("click", () => {
        const entry = state.entries.find((e) => e.id === c.getAttribute("data-id"));
        if (!entry) return;
        const mood = moodById(entry.mood);
        const hint = $("#chartHint");
        if (hint)
          hint.textContent =
            entry.date + " · " + (mood ? mood.label : "") + (entry.note ? "：「" + entry.note + "」" : "（當日未寫一句）");
      });
    });
  }

  function renderSummary() {
    const y = calCursor.getFullYear();
    const m = calCursor.getMonth();
    const list = monthEntries(y, m);
    const days = new Set(list.map((e) => e.date));
    const sc = $("#sumCount");
    if (sc) sc.textContent = String(days.size);
    const counts = {};
    list.forEach((e) => {
      counts[e.mood] = (counts[e.mood] || 0) + 1;
    });
    let best = null, bestN = 0;
    Object.keys(counts).forEach((k) => {
      if (counts[k] > bestN) {
        bestN = counts[k];
        best = k;
      }
    });
    const sm = $("#sumMood");
    if (sm) sm.textContent = best ? moodById(best).label : "—";
    const prefix = isCurrentMonth(y, m) ? "今個月" : monthLabel(y, m);
    const lbl = $("#sumCountLbl");
    if (lbl) lbl.textContent = prefix + "記咗";
    const ct = $("#chartTitle");
    if (ct) ct.textContent = prefix + "心情起伏";
    const svg = $("#moodChart");
    if (svg) svg.setAttribute("aria-label", prefix + "心情起伏");
  }

  function lowMoodNudge() {
    const sorted = [...state.entries].sort((a, b) => b.createdAt - a.createdAt);
    const recent = [];
    const seen = new Set();
    for (const e of sorted) {
      if (seen.has(e.date)) continue;
      seen.add(e.date);
      recent.push(e);
      if (recent.length >= 3) break;
    }
    const low = recent.length >= 3 && recent.every((e) => e.mood === "low");
    const nudge = $("#lowNudge");
    if (nudge) nudge.classList.toggle("show", low);
  }

  function renderList() {
    const box = $("#entryList");
    if (!box) return;
    const list = [...state.entries].sort((a, b) => b.createdAt - a.createdAt);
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
      row.className = "list-item";
      row.innerHTML =
        '<div class="list-top"><span class="list-mood">' +
        (mood ? mood.face + " " + mood.label : "") +
        '</span><span class="list-date">' +
        e.date +
        "</span></div>" +
        '<div class="list-note">' +
        (e.note ? e.note : "（未寫一句）") +
        "</div>" +
        '<div class="list-actions">' +
        '<button type="button" class="btn btn-ghost" data-edit="' +
        e.id +
        '">改</button>' +
        '<button type="button" class="btn btn-danger" data-del="' +
        e.id +
        '">刪</button></div>';
      box.appendChild(row);
    });
    $$("[data-edit]", box).forEach((btn) => btn.addEventListener("click", () => openEdit(btn.getAttribute("data-edit"))));
    $$("[data-del]", box).forEach((btn) =>
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del");
        if (!confirm("刪咗呢句？只係刪本地紀錄。")) return;
        state.entries = state.entries.filter((e) => e.id !== id);
        save(state);
        renderHistory();
        renderHomeCalendar();
        toast("已刪除");
      })
    );
  }

  function openEdit(id) {
    const entry = state.entries.find((e) => e.id === id);
    if (!entry) return;
    editId = id;
    selectedMood = entry.mood;
    const en = $("#editNote");
    if (en) en.value = entry.note || "";
    renderMoodButtons($("#editMoods"), selectedMood, pickEditMood);
    $("#editMask") && $("#editMask").classList.add("open");
  }

  function renderHistory() {
    renderSummary();
    renderCalendar();
    renderChart();
    renderList();
    lowMoodNudge();
  }

  function renderSupport() {
    Object.keys(SUPPORT).forEach((key) => {
      const pane = $("#tab-" + key);
      if (!pane) return;
      pane.innerHTML = SUPPORT[key]
        .map(
          (h) =>
            '<div class="helpline"><div><div class="name">' +
            h.name +
            '</div><div class="meta">' +
            h.phone +
            " · " +
            h.meta +
            '</div></div><a href="tel:' +
            h.tel +
            '">致電</a></div>'
        )
        .join("");
    });
  }

  function showPage(name) {
    if (currentPage === "home" && name !== "home" && draftMood) leftWithDraft = true;
    currentPage = name;
    $$(".page").forEach((p) => p.classList.add("hidden"));
    const pg = $("#page-" + name);
    if (pg) pg.classList.remove("hidden");
    $$(".nav button").forEach((b) => b.classList.toggle("on", b.dataset.page === name));
    if (name === "history") renderHistory();
    if (name === "light") renderOrbs();
    if (name === "home") renderHomeCalendar();
    if (pg) pg.scrollTop = 0;
    updateUnsaved();
  }

  async function fetchWeather(lat, lon) {
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=" +
      lat +
      "&longitude=" +
      lon +
      "&current=temperature_2m,weather_code&timezone=auto";
    const res = await fetch(url);
    if (!res.ok) throw new Error("weather");
    const data = await res.json();
    const temp = Math.round(data.current.temperature_2m);
    const code = data.current.weather_code;
    const icon = code === 0 ? "☀️" : code <= 3 ? "🌤" : code <= 67 ? "🌧" : code <= 77 ? "🌨" : "☁️";
    let place = "你附近";
    try {
      const r = await fetch(
        "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" +
          lat +
          "&longitude=" +
          lon +
          "&localityLanguage=zh"
      );
      if (r.ok) {
        const j = await r.json();
        place = j.city || j.locality || j.principalSubdivision || place;
      }
    } catch (_) {}
    return { temp, icon, place };
  }

  function setWxNeed() {
    const btn = $("#wxBtn");
    if (btn) btn.classList.add("need");
    const t = $("#wxTemp");
    const p = $("#wxPlace");
    const ic = $("#wxBtn .icon");
    if (t) t.textContent = "撳呢度開位置";
    if (p) p.textContent = "用嚟顯示你附近天氣";
    if (ic) ic.textContent = "🌤";
  }

  function requestWeather() {
    if (!navigator.geolocation) {
      setWxNeed();
      toast("呢部機唔支援定位");
      return;
    }
    const t = $("#wxTemp");
    if (t) t.textContent = "讀緊…";
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const w = await fetchWeather(pos.coords.latitude, pos.coords.longitude);
          $("#wxBtn") && $("#wxBtn").classList.remove("need");
          const ic = $("#wxBtn .icon");
          if (ic) ic.textContent = w.icon;
          if ($("#wxTemp")) $("#wxTemp").textContent = w.temp + "°";
          if ($("#wxPlace")) $("#wxPlace").textContent = w.place;
        } catch (e) {
          setWxNeed();
          toast("天氣暫時讀唔到");
        }
      },
      () => {
        setWxNeed();
        toast("未開位置權限，所以唔顯示天氣");
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 }
    );
  }

  function wire() {
    const td = $("#topDate");
    if (td) td.textContent = formatTopDate();
    const gt = $("#greetTitle");
    if (gt) gt.textContent = greetingTitle();
    renderHomeCalendar();
    renderOrbs();
    renderSupport();
    renderMoodButtons($("#moodRow"), null, pickMood);

    $$(".nav button").forEach((b) => b.addEventListener("click", () => showPage(b.dataset.page)));
    $("#btnSitDone") && $("#btnSitDone").addEventListener("click", openSheet);
    $("#btnOpenMood") && $("#btnOpenMood").addEventListener("click", openSheet);
    $("#btnSave") && $("#btnSave").addEventListener("click", onSave);
    $("#btnSkip") && $("#btnSkip").addEventListener("click", onSkip);
    $("#wxBtn") && $("#wxBtn").addEventListener("click", requestWeather);
    $$(".cal-prev").forEach((b) => b.addEventListener("click", () => shiftMonth(-1)));
    $$(".cal-next").forEach((b) => b.addEventListener("click", () => shiftMonth(1)));
    $$(".cal-today-btn").forEach((b) => b.addEventListener("click", () => goCurrentMonth()));
    $$(".tabs button").forEach((b) =>
      b.addEventListener("click", () => {
        $$(".tabs button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        $$(".support-pane").forEach((p) => p.classList.remove("on"));
        const pane = $("#tab-" + b.dataset.tab);
        if (pane) pane.classList.add("on");
      })
    );
    $("#btnEditCancel") && $("#btnEditCancel").addEventListener("click", () => $("#editMask").classList.remove("open"));
    $("#editMask") &&
      $("#editMask").addEventListener("click", (e) => {
        if (e.target === $("#editMask")) $("#editMask").classList.remove("open");
      });
    $("#btnEditSave") &&
      $("#btnEditSave").addEventListener("click", () => {
        if (!editId || !selectedMood) return;
        const entry = state.entries.find((e) => e.id === editId);
        if (!entry) return;
        entry.mood = selectedMood;
        entry.note = (($("#editNote") && $("#editNote").value) || "").trim();
        save(state);
        $("#editMask").classList.remove("open");
        renderHistory();
        renderHomeCalendar();
        toast("已改好");
      });

    if (state.entries.some((e) => e.date === todayKey())) {
      const qh = $("#questHint");
      if (qh) qh.textContent = "今日已經寫過。想再寫一句都可以。";
      showReminder();
    }
  }

  // Public API for homepage shell
  window.__jingxin = {
    openSheet,
    refresh() {
      state = load();
      renderOrbs();
      renderHistory();
      renderHomeCalendar();
    },
    showPage,
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
