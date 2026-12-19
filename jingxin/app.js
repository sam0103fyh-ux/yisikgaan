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
    hair: [
      { id: "long", label: "長髮" },
      { id: "short", label: "短髮" },
      { id: "bun", label: "紮髻" },
      { id: "braid", label: "麻花辮" },
      { id: "twintail", label: "雙馬尾" },
      { id: "undercut", label: "剷青" },
      { id: "slick", label: "油頭" },
      { id: "bald", label: "光頭" },
    ],
    cat: [
      { id: "orange", label: "橙色" },
      { id: "white", label: "白色" },
      { id: "tabby", label: "虎斑" },
      { id: "black", label: "黑色" },
      { id: "siamese", label: "暹羅貓" },
      { id: "maine-coon", label: "緬因貓" },
    ],
    shirt: [
      { id: "beige", label: "米色" },
      { id: "pink", label: "粉色" },
      { id: "blue", label: "藍色" },
      { id: "green", label: "綠色" },
    ],
  };
  const HAIR_DEFAULT = { girl: "long", boy: "short", neutral: "short" };
  const V4_BASE = "jingxin/assets/cabin/v4/";
  const V4_HAIR_CARDS = "jingxin/assets/cabin/v4hair-cards/";
  function normShirt(s) {
    if (s === "cream") return "beige";
    return ["beige", "pink", "blue", "green"].includes(s) ? s : "beige";
  }
  function normGender(g) {
    return ["girl", "boy", "neutral"].includes(g) ? g : "girl";
  }
  function normCat(c) {
    return ["orange", "white", "tabby", "black", "siamese", "maine-coon"].includes(c) ? c : "orange";
  }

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
          gender: normGender(data.settings?.gender),
          hair: data.settings?.hair || HAIR_DEFAULT[normGender(data.settings?.gender)] || "long",
          cat: normCat(data.settings?.cat),
          shirt: normShirt(data.settings?.shirt),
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
      settings: { autoPeriod: true, gender: "girl", hair: "long", cat: "orange", shirt: "beige" },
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
      b.setAttribute("aria-pressed", selected === m.id ? "true" : "false");
      b.innerHTML = `<span class="mood-check" aria-hidden="true">✓</span><img src="${m.img}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span class="face-fallback" style="display:none;align-items:center;justify-content:center;font-size:28px;width:64px;height:64px;border-radius:16px;background:${m.color}33">${m.face}</span><span class="mlabel">${m.label}</span>`;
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
    const moodPageHidden = !$("#page-mood") || $("#page-mood").classList.contains("hidden");
    const note = ((moodPageHidden && homeNote ? homeNote.value : (moodNote?.value || homeNote?.value || "")) || "").trim();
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
    toast("記低咗");
    const hc = $("#homeMoodConfirm");
    if (hc) hc.textContent = "記低咗 ♡ 今日嘅心情同句子已經留喺呢部機。";
    if (homeNote) homeNote.value = note;
    if (moodNote) moodNote.value = note;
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
    renderMoodButtons($("#moodRowHome"), selectedMood, pickMood);
    const c = $("#homeMoodConfirm");
    if (c) c.textContent = "";
  }

  function updateQuestHint() {
    const today = todayKey();
    const has = state.entries.some((e) => e.date === today);
    const q = $("#questHint");
    if (q) q.textContent = has ? "今日已經記過，想改可以去「心情」" : "隨時可以記低心情同一句";
  }


  let purrMuted = true;
  let purrNodes = null;
  let purrCtx = null;

  let purrOn = false;
  let purrTimer = null;
  let purrLive = [];

  function purrBurst(forceOnce) {
    if (!forceOnce && (!purrOn || purrMuted)) return;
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
    const isOn = purrOn && !purrMuted;
    muteBtn.classList.toggle("on", !isOn);
    muteBtn.textContent = isOn ? "🐱 呼嚕聲：開" : "🐱 呼嚕聲：關";
    muteBtn.setAttribute("aria-pressed", isOn ? "true" : "false");
    muteBtn.setAttribute("aria-label", isOn ? "呼嚕聲開住，撳一下關" : "呼嚕聲已關，撳一下開返");
  }

  function playPurr() {
    // 撳貓：播撒嬌動畫＋短呼嚕聲（永唔自動播放；連續呼嚕預設關）
    triggerCatAffection();
    purrBurst(true);
    toast("貓貓撒嬌緊 ♡");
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
    // GB89：預設女仔＋有雨用深度空間底圖；其他維持舊底圖。時段只改 data-period 透明疊層
    syncCabinDepthGb89Scene();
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

  // v4 官方素材疊層與自然安靜實時貓貓動畫（零改圖、零濾鏡、雙緩衝淡入淡出）
  // v4b：瞓覺只做貼地慢呼吸（底部中心 scaleY 1.000–1.015，4.5 秒），行路每幀連續移動＋按路程同步腳步
  const HOME_PERSON_LEFT = "36.5%";   // GB87 主頁小屋人物中心（自訂預覽維持 32%）
  const HOME_CAT_X = 58.75;         // GB87 主頁瞓覺貓固定位置（自訂預覽維持 56）

  // GB93: empty-cabin weather videos as looping plates; person/cat always overlays
  const GB93_VID_BASE = V4_BASE + "weather-videos/";
  const GB93_WEATHER_VID = {
    "晴朗": { key: "sunny", file: "sunny.mp4", poster: "sunny-poster.jpg", cls: "wx-vid-sunny" },
    "多雲": { key: "cloudy", file: "cloudy.mp4", poster: "cloudy-poster.jpg", cls: "wx-vid-cloudy" },
    "陰天": { key: "overcast", file: "overcast.mp4", poster: "overcast-poster.jpg", cls: "wx-vid-overcast" },
    "有霧": { key: "fog", file: "fog.mp4", poster: "fog-poster.jpg", cls: "wx-vid-fog" },
    "有雪": { key: "snow", file: "snow.mp4", poster: "snow-poster.jpg", cls: "wx-vid-snow" },
    "有雨": { key: "rain", file: "rain.mp4", poster: "rain-poster.jpg", cls: "wx-vid-rain" },
    "落雨": { key: "rain", file: "rain.mp4", poster: "rain-poster.jpg", cls: "wx-vid-rain" },
    "雷暴": { key: "rain", file: "rain.mp4", poster: "rain-poster.jpg", cls: "wx-vid-thunder" },
  };
  const GB93_PERSON_LEFT = "41.20%";
  const GB93_PERSON_TOP = "83.60%";
  const GB93_PERSON_WIDTH = "30%";
  const GB93_CAT_X = 58.80;
  const GB93_CAT_Y = 86.40;
  const GB93_CAT_SCALE = 18.5 / 22;
  const GB92_CAT_SCALE = GB93_CAT_SCALE;
  const GB92_PERSON_LEFT = GB93_PERSON_LEFT;
  const GB92_PERSON_TOP = GB93_PERSON_TOP;
  let gb93CurrentVidKey = "";
  let gb93CabinObserver = null;

  function gb93WeatherInfo(desc) {
    return GB93_WEATHER_VID[desc] || GB93_WEATHER_VID["多雲"];
  }
  function gb93ShouldAnimateVideo() {
    if (document.hidden) return false;
    if (typeof reducedMotionMQ !== "undefined" && reducedMotionMQ && reducedMotionMQ.matches) return false;
    const stage = document.getElementById("cabinStage");
    if (!stage || !stage.classList.contains("cabin-video-gb93")) return false;
    const home = document.getElementById("page-home");
    if (home && home.classList.contains("hidden")) return false;
    if (stage.dataset.gb93InView === "0") return false;
    return true;
  }
  function gb93ApplyStageVidClass(info) {
    const stage = document.getElementById("cabinStage");
    if (!stage) return;
    ["wx-vid-sunny","wx-vid-cloudy","wx-vid-overcast","wx-vid-fog","wx-vid-snow","wx-vid-rain","wx-vid-thunder"].forEach((c) => stage.classList.remove(c));
    if (info && info.cls) stage.classList.add(info.cls);
  }
  function gb93SyncWeatherVideo(desc) {
    const info = gb93WeatherInfo(desc || "多雲");
    const vid = document.getElementById("cabinBgVideo");
    const still = document.getElementById("cabinBgStill");
    const posterUrl = GB93_VID_BASE + info.poster;
    const videoUrl = GB93_VID_BASE + info.file;
    gb93ApplyStageVidClass(info);
    if (still && still.getAttribute("src") !== posterUrl) still.setAttribute("src", posterUrl);
    const wantAnim = gb93ShouldAnimateVideo();
    if (!wantAnim) {
      if (vid) { try { vid.pause(); } catch (e) {} vid.setAttribute("hidden", ""); }
      if (still) still.removeAttribute("hidden");
      gb93CurrentVidKey = info.key + ":still";
      return;
    }
    if (still) still.setAttribute("hidden", "");
    if (!vid) return;
    vid.removeAttribute("hidden");
    if (gb93CurrentVidKey !== info.key) {
      if (vid.getAttribute("src") !== videoUrl) {
        vid.setAttribute("poster", posterUrl);
        vid.src = videoUrl;
        try { vid.load(); } catch (e) {}
        const playWhenReady = function() {
          if (!gb93ShouldAnimateVideo()) return;
          var p = vid.play();
          if (p && p.catch) p.catch(function(){});
        };
        if (vid.readyState >= 2) playWhenReady();
        else vid.addEventListener("canplay", playWhenReady, { once: true });
      } else {
        var p2 = vid.play();
        if (p2 && p2.catch) p2.catch(function(){});
      }
      gb93CurrentVidKey = info.key;
    } else if (vid.paused) {
      var p3 = vid.play();
      if (p3 && p3.catch) p3.catch(function(){});
    }
  }
  function gb93PauseVideoIfNeeded() {
    var vid = document.getElementById("cabinBgVideo");
    var still = document.getElementById("cabinBgStill");
    if (!gb93ShouldAnimateVideo()) {
      if (vid) { try { vid.pause(); } catch (e) {} vid.setAttribute("hidden", ""); }
      if (still) still.removeAttribute("hidden");
    } else {
      var desc = "多雲";
      try { if (lastWeatherSnap && lastWeatherSnap.desc) desc = lastWeatherSnap.desc; } catch (e) {}
      if (String(gb93CurrentVidKey).indexOf(":still") >= 0) gb93CurrentVidKey = "";
      gb93SyncWeatherVideo(desc);
    }
  }
  function gb93InitVideoLifecycle() {
    var stage = document.getElementById("cabinStage");
    if (!stage) return;
    stage.classList.add("cabin-video-gb93");
    if (!stage.dataset.gb93InView) stage.dataset.gb93InView = "1";
    if (!gb93CabinObserver && typeof IntersectionObserver === "function") {
      gb93CabinObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(en) {
          en.target.dataset.gb93InView = (en.isIntersecting && en.intersectionRatio > 0.05) ? "1" : "0";
        });
        gb93PauseVideoIfNeeded();
      }, { threshold: [0, 0.05, 0.2] });
      gb93CabinObserver.observe(stage);
    }
    if (!window.__gb93VisHook) {
      window.__gb93VisHook = true;
      document.addEventListener("visibilitychange", gb93PauseVideoIfNeeded);
      if (typeof reducedMotionMQ !== "undefined" && reducedMotionMQ) {
        var onrm = function() { gb93PauseVideoIfNeeded(); };
        if (reducedMotionMQ.addEventListener) reducedMotionMQ.addEventListener("change", onrm);
        else if (reducedMotionMQ.addListener) reducedMotionMQ.addListener(onrm);
      }
    }
  }

  function isCabinDepthGb89Proof() {
    return false;
  }
  function gb92RoomOn() {
    return true;
  }
  function gb92SunnyOn() {
    try { return !!(lastWeatherSnap && lastWeatherSnap.desc === "晴朗"); } catch (e) { return false; }
  }
  function gb92SyncPreview() {
    var pv = document.getElementById("customPreviewCabin");
    var desc = "多雲";
    try { if (lastWeatherSnap && lastWeatherSnap.desc) desc = lastWeatherSnap.desc; } catch (e) {}
    var info = gb93WeatherInfo(desc);
    var want = GB93_VID_BASE + info.poster;
    if (pv && pv.getAttribute("src") !== want) pv.setAttribute("src", want);
    var pw = document.getElementById("cclPreview");
    if (pw) pw.classList.add("gb92-room-preview");
  }
  function syncCabinDepthGb89Scene() {
    var stage = $("#cabinStage");
    if (stage) {
      stage.classList.remove("cabin-depth-gb89");
      stage.classList.add("cabin-video-gb93");
      stage.classList.add("cabin-room-gb92");
    }
    var desc = "多雲";
    try { if (lastWeatherSnap && lastWeatherSnap.desc) desc = lastWeatherSnap.desc; } catch (e) {}
    gb93SyncWeatherVideo(desc);
    var plaque = $("#plaqueLogoV18");
    if (plaque && plaque.style.opacity === "0") plaque.style.opacity = "";
    return false;
  }

  const CAT_BASE_W = 22.0;          // 統一比例，全程唔突變大細
  const CAT_MAINE_SCALE = 1.15;     // 緬因貓放大約 15%
  const CAT_ANCHOR_TY = -94.5;      // v4 全部 120 幀統一底部留白 14/256 (5.47%)
  const BREATH_MS = 4500;           // 呼吸週期 4.5 秒
  const BREATH_AMP = 0.012;         // scaleY 1.000 → 1.015
  const GB93_SLEEP_ONLY = true;
  const WALK_PEAK_PXPS = 16;        // 三次方緩入緩出嘅最高速度（390px 闊手機基準）≈ 12–18 px/s
  const WALK_FRAME_PEAK_MS = 105;   // 最高速時每格約 105ms（90–120ms）
  const WALK_FRAME_MAX_HOLD_MS = 140;
  const WALK_FRAME_MIN_MS = 90;

  const urlParams = (() => {
    try { return new URLSearchParams(window.location.search); } catch (e) { return new URLSearchParams(); }
  })();
  const CAT_MODE = urlParams.get("cattest") === "rig60"
    ? "rig60"
    : (urlParams.get("cattest") === "rigslowmo"
      ? "rigslowmo"
      : (urlParams.get("cattest") === "realtime30"
        ? "realtime30"
        : (urlParams.get("cattest") === "realtime60"
          ? "realtime60"
          : (urlParams.get("catdemo") === "1" ? "demo" : "realtime"))));

  function randRange(minMs, maxMs) {
    return minMs + Math.random() * (maxMs - minMs);
  }

  // 自動暫停偵測：頁面隱藏 / 減少動態偏好 / 省電模式
  let powerSaving = !!(navigator.connection && navigator.connection.saveData);
  const reducedMotionMQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function isAnimPaused() {
    if (document.hidden) return true;
    if (reducedMotionMQ && reducedMotionMQ.matches) return true;
    if (powerSaving) return true;
    return false;
  }
  function syncPauseClass() {
    const stage = $("#cabinStage");
    if (stage) stage.classList.toggle("cabin-paused", isAnimPaused());
  }
  if (navigator.getBattery) {
    navigator.getBattery().then((bat) => {
      const upd = () => {
        powerSaving = !!(navigator.connection && navigator.connection.saveData) || (!bat.charging && bat.level <= 0.2);
        syncPauseClass();
      };
      upd();
      bat.addEventListener("levelchange", upd);
      bat.addEventListener("chargingchange", upd);
    }).catch(() => {});
  }
  document.addEventListener("visibilitychange", syncPauseClass);
  if (reducedMotionMQ && reducedMotionMQ.addEventListener) {
    reducedMotionMQ.addEventListener("change", syncPauseClass);
  }

  const SEQ_WAKE  = [1, 2, 1, 2];
  const SEQ_STRETCH = [1, 2, 3, 3, 2, 1];
  const SEQ_SIT = [1, 2, 3, 4, 3, 2];
  const SEQ_AFFECTION = [1, 2, 3, 4, 3, 2];

  // 瞓覺：大部分時間用 sleep-1 貼地呼吸；偶爾先慢慢淡入一個輕微郁尾巴尖／耳仔嘅瞓覺格
  // （maine-coon 嘅 sleep-3 係坐起身，會令成隻貓離墊，所以永遠唔用嚟做呼吸）
  function subtleSleepAlt() {
    return catAnim.breed === "maine-coon" ? 4 : 3;
  }

  const catAnim = {
    breed: "orange",
    state: "sleep",
    seqIdx: 0,
    x: HOME_CAT_X,
    y: 92,
    fromX: HOME_CAT_X,
    fromY: 92,
    toX: HOME_CAT_X,
    toY: 92,
    flipX: false,
    bobPx: 0,
    swayDeg: 0,
    breathSy: 1,
    stateStart: performance.now(),
    stateDur: 240000,
    lastFrameAt: performance.now(),
    activeBuf: "a",
    shownSrc: "",
    rafId: null,
    pausedAt: null,
    lastTick: null,
    cyclesSinceAffection: 0,
    // 瞓覺細動作
    sleepAltNextAt: 0,
    sleepAltUntil: 0,
    sleepShowingAlt: false,
    // 行路
    stridePhase: 0,
    walkFrameIdx: 0,
    lastWalkFrameAt: 0,
    distPx: 1,
    strideLenPx: 1.6,
    preloaded: new Set(),
  };

  function preloadCatBreed(breed) {
    if (catAnim.preloaded.has(breed)) return;
    catAnim.preloaded.add(breed);
    ["sleep", "stretch", "walk", "sit-window", "affection"].forEach((st) => {
      for (let i = 1; i <= 4; i++) {
        const im = new Image();
        im.src = V4_BASE + "cat/" + breed + "/" + st + "-" + i + ".png";
      }
    });
  }

  function isWalkingState(st) {
    return st === "walk-1" || st === "walk-2" || st === "walk-back" || st === "walk-to-affection" || st === "walk-from-affection";
  }

  function stateSpriteAndSeq(st) {
    if (st === "sleep") return { sp: "sleep", seq: [1], fms: 1e9 };
    if (st === "wake-sit" || st === "walk-pause" || st === "settle-sit") {
      return { sp: "sit-window", seq: SEQ_WAKE, fms: CAT_MODE === "demo" ? 420 : 1400 };
    }
    if (st === "stretch") return { sp: "stretch", seq: SEQ_STRETCH, fms: CAT_MODE === "demo" ? 230 : 500 };
    if (isWalkingState(st)) return { sp: "walk", seq: [1, 2, 3, 4], fms: 105 };
    if (st === "sit-window") return { sp: "sit-window", seq: SEQ_SIT, fms: CAT_MODE === "demo" ? 360 : 900 };
    if (st === "affection") return { sp: "affection", seq: SEQ_AFFECTION, fms: CAT_MODE === "demo" ? 300 : 450 };
    return { sp: "sleep", seq: [1], fms: 1e9 };
  }

  function stageSize() {
    const stage = $("#cabinStage");
    return {
      w: (stage && stage.clientWidth) ? stage.clientWidth : 390,
      h: (stage && stage.clientHeight) ? stage.clientHeight : 303,
    };
  }

  function distPxBetween(x1, y1, x2, y2) {
    const s = stageSize();
    return Math.hypot(((x2 - x1) / 100) * s.w, ((y2 - y1) / 100) * s.h);
  }

  function walkDurationMs(x1, y1, x2, y2) {
    const distPx = distPxBetween(x1, y1, x2, y2);
    const k = stageSize().w / 390;
    if (CAT_MODE === "demo") return Math.max(950, Math.round((distPx / (38 * k)) * 1000));
    // 三次方緩入緩出：最高速度 = 1.5 × 平均速度
    return Math.max(1200, Math.round((3 * distPx / (WALK_PEAK_PXPS * k)) * 1000));
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  function easeInOutCubicDeriv(t) {
    return t < 0.5 ? 12 * t * t : 12 * (1 - t) * (1 - t);
  }

  // fade: "pose" 250ms（預設）｜"sleep" 600ms｜"walk" 60ms｜instant
  function crossfadeCatSprite(box, src, fade) {
    if (!box) return;
    const a = box.querySelector(".ccl-cat-a");
    const b = box.querySelector(".ccl-cat-b");
    if (!a || !b) return;
    const instant = fade === "instant";
    if (catAnim.shownSrc === src && !instant) return;
    catAnim.shownSrc = src;
    if (instant) {
      a.style.transitionDuration = "0ms";
      b.style.transitionDuration = "0ms";
      a.setAttribute("src", src);
      a.classList.add("active");
      b.classList.remove("active");
      catAnim.activeBuf = "a";
      requestAnimationFrame(() => { a.style.transitionDuration = ""; b.style.transitionDuration = ""; });
      return;
    }
    const dur = fade === "sleep" ? "600ms" : (fade === "walk" ? "60ms" : "250ms");
    const nextBuf = catAnim.activeBuf === "a" ? "b" : "a";
    const incoming = nextBuf === "a" ? a : b;
    const outgoing = nextBuf === "a" ? b : a;
    const doSwap = () => {
      incoming.style.transitionDuration = dur;
      outgoing.style.transitionDuration = dur;
      incoming.classList.add("active");
      outgoing.classList.remove("active");
      catAnim.activeBuf = nextBuf;
    };
    if (incoming.getAttribute("src") === src && incoming.complete) {
      doSwap();
    } else {
      incoming.onload = () => { incoming.onload = null; doSwap(); };
      incoming.setAttribute("src", src);
      if (incoming.complete) { incoming.onload = null; doSwap(); }
    }
  }

  function currentSpriteSrc() {
    const info = stateSpriteAndSeq(catAnim.state);
    let frameNum;
    if (catAnim.state === "sleep") frameNum = catAnim.sleepShowingAlt ? subtleSleepAlt() : 1;
    else if (isWalkingState(catAnim.state)) frameNum = (catAnim.walkFrameIdx % 4) + 1;
    else frameNum = info.seq[catAnim.seqIdx % info.seq.length];
    return { sp: info.sp, src: V4_BASE + "cat/" + catAnim.breed + "/" + info.sp + "-" + frameNum + ".png" };
  }

  function renderHomeCat(instant, fadeOverride) {
    const wrap = document.getElementById("cclHome");
    if (!wrap) return;
    const box = wrap.querySelector(".ccl-cat-box");
    const sh = wrap.querySelector(".ccl-cat-shadow");
    const cur = currentSpriteSrc();
    const wPct = catAnim.breed === "maine-coon" ? +(CAT_BASE_W * CAT_MAINE_SCALE).toFixed(2) : CAT_BASE_W;

    if (box) {
      let fade = "pose";
      if (instant) fade = "instant";
      else if (fadeOverride) fade = fadeOverride;
      else if (catAnim.state === "sleep" && cur.sp === "sleep" && /\/sleep-/.test(box.querySelector(".ccl-cat-img.active")?.getAttribute("src") || "")) fade = "sleep";
      else if (isWalkingState(catAnim.state) && cur.sp === "walk" && /\/walk-/.test(box.querySelector(".ccl-cat-img.active")?.getAttribute("src") || "")) fade = "walk";
      crossfadeCatSprite(box, cur.src, fade);
      box.style.left = catAnim.x.toFixed(3) + "%";
      box.style.top = catAnim.y.toFixed(3) + "%";
      box.style.width = wPct + "%";
      if (catAnim.state === "sleep") {
        box.style.left = GB93_CAT_X.toFixed(3) + "%";
        box.style.top = GB93_CAT_Y.toFixed(3) + "%";
        box.style.width = (wPct * GB93_CAT_SCALE).toFixed(2) + "%";
        catAnim.x = GB93_CAT_X;
        catAnim.y = GB93_CAT_Y;
      }

      let tf = "translate(-50%, " + CAT_ANCHOR_TY + "%)";
      if (catAnim.flipX) tf += " scaleX(-1)";
      if (catAnim.state === "sleep") {
        // GB91：唔再 scaleY，呼吸改由胸腔上下起伏畫布處理
      } else if (isWalkingState(catAnim.state)) {
        if (catAnim.bobPx) tf += " translateY(" + catAnim.bobPx.toFixed(3) + "px)";
        if (catAnim.swayDeg) tf += " rotate(" + catAnim.swayDeg.toFixed(3) + "deg)";
      }
      box.style.transform = tf;
      box.classList.toggle("cat-sleeping", catAnim.state === "sleep");
      box.classList.toggle("cat-walking", isWalkingState(catAnim.state));

      const zzz = box.querySelector(".ccl-cat-zzz");
      if (zzz) zzz.classList.toggle("show", catAnim.state === "sleep");
      const heart = box.querySelector(".ccl-cat-heart");
      if (heart) heart.classList.toggle("show", catAnim.state === "affection");
    }
    if (sh) {
      sh.style.left = catAnim.x.toFixed(3) + "%";
      sh.style.top = (catAnim.y - 0.6).toFixed(3) + "%";
      sh.style.width = (wPct * 0.76).toFixed(2) + "%";
      sh.style.height = "3.4%";
    }
    const hot = $("#catHotspot");
    if (hot) {
      hot.style.left = Math.max(0, catAnim.x - wPct * 0.55).toFixed(2) + "%";
      hot.style.top = Math.max(0, catAnim.y - 22).toFixed(2) + "%";
      hot.style.width = (wPct * 1.1).toFixed(2) + "%";
      hot.style.height = "24%";
    }
  }

  function renderPreviewCat(breed) {
    const wrap = document.getElementById("cclPreview");
    if (!wrap) return;
    const img = wrap.querySelector(".ccl-cat");
    const sh = wrap.querySelector(".ccl-cat-shadow");
    const wPct = breed === "maine-coon" ? +(CAT_BASE_W * CAT_MAINE_SCALE).toFixed(2) : CAT_BASE_W;
    const src = V4_BASE + "cat/" + breed + "/sleep-1.png";
    if (img) {
      if (img.getAttribute("src") !== src) img.setAttribute("src", src);
      img.style.left = GB93_CAT_X.toFixed(3) + "%";
      img.style.top = GB93_CAT_Y.toFixed(3) + "%";
      img.style.width = (wPct * GB93_CAT_SCALE).toFixed(2) + "%";
      img.style.transform = "translate(-50%, " + CAT_ANCHOR_TY + "%)";
    }
    if (sh) {
      sh.style.left = GB93_CAT_X.toFixed(3) + "%";
      sh.style.top = (GB93_CAT_Y - 0.6).toFixed(3) + "%";
      sh.style.width = (wPct * 0.76).toFixed(2) + "%";
      sh.style.height = "3.4%";
    }
  }

  function setCatState(nextState, instant) {
    // force fixed sleep for ordinary cat
    nextState = "sleep";
    const now = performance.now();
    catAnim.state = nextState;
    catAnim.seqIdx = 0;
    catAnim.stateStart = now;
    catAnim.lastFrameAt = now;
    catAnim.bobPx = 0;
    catAnim.swayDeg = 0;
    catAnim.breathSy = 1;
    const M30 = CAT_MODE === "realtime30";

    if (nextState === "sleep") {
      catAnim.x = HOME_CAT_X; catAnim.y = 92; catAnim.flipX = false;
      catAnim.stateDur = CAT_MODE === "demo" ? 1600
        : (M30 ? 16000 : (CAT_MODE === "realtime60" ? 34000 : randRange(180000, 480000)));
      catAnim.sleepShowingAlt = false;
      catAnim.sleepAltNextAt = now + (M30 ? 6500 : randRange(9000, 16000));
      catAnim.sleepAltUntil = 0;
    } else if (nextState === "wake-sit") {
      catAnim.x = HOME_CAT_X; catAnim.y = 92; catAnim.flipX = false;
      catAnim.stateDur = CAT_MODE === "demo" ? 1000
        : (M30 ? 2000 : (CAT_MODE === "realtime60" ? 7000 : randRange(20000, 40000)));
    } else if (nextState === "stretch") {
      catAnim.x = 54; catAnim.y = 93; catAnim.flipX = false;
      catAnim.stateDur = CAT_MODE === "demo" ? 1600 : 3000;
    } else if (nextState === "walk-1") {
      catAnim.fromX = catAnim.x; catAnim.fromY = catAnim.y;
      if (M30) { catAnim.toX = 50.4; catAnim.toY = 92; }
      else { catAnim.toX = 62; catAnim.toY = 90; }
      catAnim.flipX = catAnim.toX < catAnim.fromX;
      catAnim.stateDur = walkDurationMs(catAnim.fromX, catAnim.fromY, catAnim.toX, catAnim.toY);
    } else if (nextState === "walk-pause") {
      catAnim.flipX = M30 ? true : false;
      catAnim.stateDur = CAT_MODE === "demo" ? 1000
        : (M30 ? 2500 : (CAT_MODE === "realtime60" ? 6000 : randRange(5000, 15000)));
    } else if (nextState === "walk-2") {
      catAnim.fromX = catAnim.x; catAnim.fromY = catAnim.y;
      if (M30) { catAnim.toX = 44.8; catAnim.toY = 92; }
      else { catAnim.toX = 68; catAnim.toY = 88; }
      catAnim.flipX = catAnim.toX < catAnim.fromX;
      catAnim.stateDur = walkDurationMs(catAnim.fromX, catAnim.fromY, catAnim.toX, catAnim.toY);
    } else if (nextState === "sit-window") {
      if (!M30) { catAnim.x = 68; catAnim.y = 88; }
      catAnim.flipX = false;
      catAnim.stateDur = CAT_MODE === "demo" ? 1600 : (M30 ? 60000 : randRange(120000, 300000));
    } else if (nextState === "walk-back") {
      catAnim.fromX = catAnim.x; catAnim.fromY = catAnim.y;
      catAnim.toX = 56; catAnim.toY = 92; catAnim.flipX = catAnim.toX < catAnim.fromX;
      catAnim.stateDur = walkDurationMs(catAnim.fromX, catAnim.fromY, catAnim.toX, catAnim.toY);
    } else if (nextState === "settle-sit") {
      catAnim.x = HOME_CAT_X; catAnim.y = 92; catAnim.flipX = false;
      catAnim.stateDur = CAT_MODE === "demo" ? 800 : randRange(3000, 5000);
    } else if (nextState === "walk-to-affection") {
      catAnim.fromX = catAnim.x; catAnim.fromY = catAnim.y;
      catAnim.toX = 42; catAnim.toY = 94;
      catAnim.flipX = catAnim.toX < catAnim.fromX;
      catAnim.stateDur = walkDurationMs(catAnim.fromX, catAnim.fromY, catAnim.toX, catAnim.toY);
    } else if (nextState === "affection") {
      catAnim.x = 42; catAnim.y = 94; catAnim.flipX = false;
      catAnim.stateDur = CAT_MODE === "demo" ? 2000 : 4200;
    } else if (nextState === "walk-from-affection") {
      catAnim.fromX = catAnim.x; catAnim.fromY = catAnim.y;
      catAnim.toX = 56; catAnim.toY = 92; catAnim.flipX = catAnim.toX < catAnim.fromX;
      catAnim.stateDur = walkDurationMs(catAnim.fromX, catAnim.fromY, catAnim.toX, catAnim.toY);
    }
    if (isWalkingState(nextState)) {
      catAnim.distPx = Math.max(1, distPxBetween(catAnim.fromX, catAnim.fromY, catAnim.toX, catAnim.toY));
      const k = stageSize().w / 390;
      // 最高速時每格約 105ms：一步（一格）= 最高速 × 105ms
      catAnim.strideLenPx = Math.max(0.6, WALK_PEAK_PXPS * k * (WALK_FRAME_PEAK_MS / 1000));
      catAnim.walkFrameIdx = 0;
      catAnim.stridePhase = 0;
      catAnim.lastWalkFrameAt = now;
    }
    renderHomeCat(instant);
  }

  function triggerCatAffection() {
    // keep sleep pose/position; brief heart only (purr still tap-to-play)
    const wrap = document.getElementById("cclHome");
    const heart = wrap && wrap.querySelector(".ccl-cat-heart");
    if (heart) {
      heart.classList.add("show");
      clearTimeout(catAnim._heartT);
      catAnim._heartT = setTimeout(function () { heart.classList.remove("show"); }, 1400);
    }
  }

  function tickCatAnim(now) {
    // GB93_SLEEP_ONLY clamp
    if (typeof GB93_SLEEP_ONLY !== "undefined" && GB93_SLEEP_ONLY) {
      if (catAnim.state !== "sleep" && catAnim.state !== "affection") {
        catAnim.state = "sleep";
        catAnim.x = GB93_CAT_X;
        catAnim.y = GB93_CAT_Y;
        catAnim.flipX = false;
      } else if (catAnim.state === "sleep") {
        catAnim.x = GB93_CAT_X;
        catAnim.y = GB93_CAT_Y;
      }
    }

    if (isAnimPaused()) {
      if (catAnim.pausedAt === null) catAnim.pausedAt = now;
      catAnim.lastTick = null;
      catAnim.rafId = requestAnimationFrame(tickCatAnim);
      return;
    }
    // ordinary cat: disable skeletal rig canvas forever
    const rigBox = document.querySelector("#cclHome .ccl-cat-box");
    if (rigBox) {
      rigBox.classList.remove("rig-active");
      const rigCv = rigBox.querySelector(".ccl-cat-rig");
      if (rigCv) { rigCv.style.display = "none"; }
    }
    if (catAnim.pausedAt !== null) {
      const pauseDelta = now - catAnim.pausedAt;
      catAnim.stateStart += pauseDelta;
      catAnim.lastFrameAt += pauseDelta;
      catAnim.lastWalkFrameAt += pauseDelta;
      if (catAnim.sleepAltNextAt) catAnim.sleepAltNextAt += pauseDelta;
      if (catAnim.sleepAltUntil) catAnim.sleepAltUntil += pauseDelta;
      catAnim.pausedAt = null;
    }
    const dt = catAnim.lastTick === null ? 0 : Math.min(0.1, (now - catAnim.lastTick) / 1000);
    catAnim.lastTick = now;

    const elapsed = now - catAnim.stateStart;
    const info = stateSpriteAndSeq(catAnim.state);
    const walking = isWalkingState(catAnim.state);

    if (!walking && catAnim.state !== "sleep" && now - catAnim.lastFrameAt >= info.fms) {
      catAnim.seqIdx = (catAnim.seqIdx + 1) % info.seq.length;
      catAnim.lastFrameAt = now;
    }

    // ordinary fixed sleep-1 only: planted breath 1.000-1.012 over 4.5s
    // no walk/stretch/roam/pose-swap; blink/tail reported separately
    catAnim.state = "sleep";
    catAnim.x = HOME_CAT_X;
    catAnim.y = 92;
    catAnim.flipX = false;
    catAnim.bobPx = 0;
    catAnim.swayDeg = 0;
    catAnim.sleepShowingAlt = false;
    const ph = ((now - catAnim.stateStart) % BREATH_MS) / BREATH_MS;
    catAnim.breathSy = 1 + BREATH_AMP * (0.5 - 0.5 * Math.cos(2 * Math.PI * ph));

    renderHomeCat(false);
    catAnim.rafId = requestAnimationFrame(tickCatAnim);
  }

  function ensureCatAnimRunning() {
    syncPauseClass();
    if (!catAnim.rafId) {
      setCatState(catAnim.state || "sleep", true);
      catAnim.rafId = requestAnimationFrame(tickCatAnim);
    }
  }


  // =========================================================================
  // 2D 骨骼橘貓原型（只套用於 orange；其餘五款貓保持原有精靈圖完全不變）
  // =========================================================================
  const RIG_ORANGE_DIR = "jingxin/assets/cabin/rig/orange/";
  const RIG_META = {
    body_chest:            { file: "body_chest.png",            px: 64, py: 44 },
    head:                  { file: "head.png",                  px: 40, py: 64 },
    head_blink:            { file: "head_blink.png",            px: 40, py: 64 },
    ear_left:              { file: "ear_left.png",              px: 20, py: 32 },
    ear_right:             { file: "ear_right.png",             px: 20, py: 32 },
    tail_base:             { file: "tail_base.png",             px: 36, py: 16 },
    tail_middle:           { file: "tail_middle.png",           px: 32, py: 16 },
    tail_tip:              { file: "tail_tip.png",              px: 32, py: 16 },
    leg_front_left:        { file: "leg_front_left.png",        px: 20, py: 12 },
    leg_front_left_lower:  { file: "leg_front_left_lower.png",  px: 20, py: 8  },
    leg_front_right:       { file: "leg_front_right.png",       px: 20, py: 12 },
    leg_front_right_lower: { file: "leg_front_right_lower.png", px: 20, py: 8  },
    leg_back_left:         { file: "leg_back_left.png",         px: 20, py: 12 },
    leg_back_left_lower:   { file: "leg_back_left_lower.png",   px: 20, py: 8  },
    leg_back_right:        { file: "leg_back_right.png",        px: 20, py: 12 },
    leg_back_right_lower:  { file: "leg_back_right_lower.png",  px: 20, py: 8  },
  };

  const RIG_POSES = {
    stand:   { bx: 120, by: 180, bang: 0,   fl_u: -4,  fl_l: 4,   fr_u: 6,   fr_l: 0,   bl_u: 4,   bl_l: 0,   br_u: -4,  br_l: 4,   t1: 36,  t2: 26,  t3: 18,  hang: 0   },
    sleep:   { bx: 122, by: 215, bang: 2,   fl_u: -80, fl_l: 4,   fr_u: -76, fr_l: 4,   bl_u: -78, bl_l: 126, br_u: -74, br_l: 124, t1: -48, t2: -44, t3: -34, hang: 10  },
    sit:     { bx: 114, by: 192, bang: -36, fl_u: 36,  fl_l: 0,   fr_u: 38,  fr_l: 0,   bl_u: -60, bl_l: 96,  br_u: -56, br_l: 92,  t1: 16,  t2: 24,  t3: 28,  hang: -4  },
    stretch: { bx: 124, by: 186, bang: 22,  fl_u: -76, fl_l: -6,  fr_u: -68, fr_l: -6,  bl_u: -18, bl_l: 6,   br_u: -14, br_l: 6,   t1: 60,  t2: 26,  t3: 12,  hang: 14  },
    affect:  { bx: 116, by: 192, bang: -30, fl_u: 30,  fl_l: 0,   fr_u: 32,  fr_l: 0,   bl_u: -58, bl_l: 94,  br_u: -54, br_l: 90,  t1: 42,  t2: 30,  t3: 22,  hang: -12 },
  };
  const POSE_KEYS = ["bx","by","bang","fl_u","fl_l","fr_u","fr_l","bl_u","bl_l","br_u","br_l","t1","t2","t3","hang"];

  const orangeRig = {
    imgs: {},
    loaded: false,
    loading: false,
    simNow: 0,
    lastReal: null,
    state: "sleep",
    stateStart: 0,
    stateDur: 240000,
    x: 56, y: 92,
    fromX: 56, fromY: 92, toX: 56, toY: 92,
    flipX: false,
    distPx: 1,
    curPose: { ...RIG_POSES.sleep },
    startPose: { ...RIG_POSES.sleep },
    targetPose: { ...RIG_POSES.sleep },
    transStart: 0,
    transDur: 600,
    breathSy: 1.0,
    blinkNextAt: 4200,
    blinkUntil: 0,
    isBlinking: false,
    earNextAt: 5200,
    earSide: "left",
    earTwitchStart: -9999,
    elOff: 0, erOff: 0,
    headLookStart: 0,
    headLookDur: 750,
    headFrom: 0, headTo: 0, headCur: 0,
    headNextAt: 2200,
    tail: [
      { a: -48, v: 0 },
      { a: -44, v: 0 },
      { a: -34, v: 0 },
    ],
    gaitPhase: 0,
    bobPx: 0,
    lastSpeedPxPs: 0,
    cycles: 0,
  };

  function loadOrangeRigImages() {
    if (orangeRig.loading || orangeRig.loaded) return;
    orangeRig.loading = true;
    const keys = Object.keys(RIG_META);
    let done = 0;
    keys.forEach((k) => {
      const im = new Image();
      im.onload = im.onerror = () => {
        done++;
        if (done >= keys.length) orangeRig.loaded = true;
      };
      im.src = RIG_ORANGE_DIR + RIG_META[k].file;
      orangeRig.imgs[k] = im;
    });
  }

  function rigLerpPose(a, b, t) {
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const out = {};
    for (let i = 0; i < POSE_KEYS.length; i++) {
      const k = POSE_KEYS[i];
      out[k] = a[k] + (b[k] - a[k]) * e;
    }
    return out;
  }

  function rigTrapWalk(t, durSec) {
    const ramp = Math.min(0.25, 0.6 / Math.max(0.5, durSec));
    const norm = 1 - ramp;
    let pos, deriv;
    if (t < ramp) {
      const u = t / ramp;
      pos = (ramp * (0.5 * u - Math.sin(Math.PI * u) / (2 * Math.PI))) / norm;
      deriv = (0.5 - 0.5 * Math.cos(Math.PI * u)) / norm;
    } else if (t > 1 - ramp) {
      const u = (1 - t) / ramp;
      pos = 1 - (ramp * (0.5 * u - Math.sin(Math.PI * u) / (2 * Math.PI))) / norm;
      deriv = (0.5 - 0.5 * Math.cos(Math.PI * u)) / norm;
    } else {
      const midArea = (ramp * 0.5) + (t - ramp);
      pos = midArea / norm;
      deriv = 1 / norm;
    }
    return { pos: Math.max(0, Math.min(1, pos)), deriv };
  }

  function rigWalkDurationMs(x1, y1, x2, y2) {
    const dist = distPxBetween(x1, y1, x2, y2);
    const k = stageSize().w / 390;
    const cruisePxPs = 15.0 * k;
    return Math.max(1800, Math.round((dist / cruisePxPs + 0.6) * 1000));
  }

  function rigPoseForState(st) {
    if (st === "sleep") return RIG_POSES.sleep;
    if (st === "wake-sit" || st === "walk-pause" || st === "sit-window" || st === "settle-sit") return RIG_POSES.sit;
    if (st === "stretch") return RIG_POSES.stretch;
    if (st === "affection") return RIG_POSES.affect;
    return RIG_POSES.stand;
  }

  function setOrangeRigState(nextState, instant) {
    const now = orangeRig.simNow;
    orangeRig.state = nextState;
    orangeRig.stateStart = now;
    orangeRig.startPose = { ...orangeRig.curPose };
    orangeRig.targetPose = { ...rigPoseForState(nextState) };
    orangeRig.transStart = now;
    orangeRig.transDur = instant ? 0 : (nextState === "stretch" ? 750 : 600);
    if (instant) {
      orangeRig.curPose = { ...orangeRig.targetPose };
      orangeRig.tail[0].a = orangeRig.curPose.t1; orangeRig.tail[0].v = 0;
      orangeRig.tail[1].a = orangeRig.curPose.t2; orangeRig.tail[1].v = 0;
      orangeRig.tail[2].a = orangeRig.curPose.t3; orangeRig.tail[2].v = 0;
    }

    const M60 = CAT_MODE === "rig60";
    const MSLO = CAT_MODE === "rigslowmo";

    if (nextState === "sleep") {
      orangeRig.x = M60 ? 71 : 56; orangeRig.y = M60 ? 90.5 : 92; orangeRig.flipX = false;
      orangeRig.stateDur = M60 ? 18000 : (CAT_MODE === "demo" ? 2000 : randRange(180000, 480000));
    } else if (nextState === "wake-sit") {
      orangeRig.x = M60 ? 71 : 56; orangeRig.y = M60 ? 90.5 : 92; orangeRig.flipX = false;
      orangeRig.stateDur = M60 ? 8000 : (CAT_MODE === "demo" ? 1400 : randRange(20000, 40000));
      orangeRig.headNextAt = now + 900;
    } else if (nextState === "stretch") {
      orangeRig.x = M60 ? 70 : 55; orangeRig.y = M60 ? 91 : 92.5; orangeRig.flipX = false;
      orangeRig.stateDur = M60 ? 5000 : 3200;
    } else if (nextState === "walk-1") {
      orangeRig.fromX = orangeRig.x; orangeRig.fromY = orangeRig.y;
      if (MSLO) { orangeRig.fromX = 72; orangeRig.fromY = 92; orangeRig.x = 72; orangeRig.y = 92; orangeRig.toX = 36; orangeRig.toY = 92; }
      else if (M60) { orangeRig.toX = 56; orangeRig.toY = 92; }
      else { orangeRig.toX = 63; orangeRig.toY = 90; }
      orangeRig.flipX = orangeRig.toX < orangeRig.fromX;
      orangeRig.distPx = Math.max(1, distPxBetween(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY));
      orangeRig.stateDur = rigWalkDurationMs(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY);
    } else if (nextState === "walk-pause") {
      orangeRig.stateDur = M60 ? 5200 : (CAT_MODE === "demo" ? 1400 : randRange(5000, 15000));
      orangeRig.headNextAt = now + 600;
    } else if (nextState === "walk-2") {
      orangeRig.fromX = orangeRig.x; orangeRig.fromY = orangeRig.y;
      if (M60) { orangeRig.toX = 41; orangeRig.toY = 93; }
      else { orangeRig.toX = 68; orangeRig.toY = 88; }
      orangeRig.flipX = orangeRig.toX < orangeRig.fromX;
      orangeRig.distPx = Math.max(1, distPxBetween(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY));
      orangeRig.stateDur = rigWalkDurationMs(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY);
    } else if (nextState === "sit-window") {
      orangeRig.flipX = false;
      orangeRig.stateDur = M60 ? 60000 : (CAT_MODE === "demo" ? 2000 : randRange(120000, 300000));
      orangeRig.headNextAt = now + 900;
    } else if (nextState === "walk-back") {
      orangeRig.fromX = orangeRig.x; orangeRig.fromY = orangeRig.y;
      orangeRig.toX = 56; orangeRig.toY = 92;
      orangeRig.flipX = orangeRig.toX < orangeRig.fromX;
      orangeRig.distPx = Math.max(1, distPxBetween(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY));
      orangeRig.stateDur = rigWalkDurationMs(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY);
    } else if (nextState === "settle-sit") {
      orangeRig.x = 56; orangeRig.y = 92; orangeRig.flipX = false;
      orangeRig.stateDur = CAT_MODE === "demo" ? 1000 : randRange(3000, 5000);
    } else if (nextState === "walk-to-affection") {
      orangeRig.fromX = orangeRig.x; orangeRig.fromY = orangeRig.y;
      orangeRig.toX = 42; orangeRig.toY = 94;
      orangeRig.flipX = orangeRig.toX < orangeRig.fromX;
      orangeRig.distPx = Math.max(1, distPxBetween(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY));
      orangeRig.stateDur = rigWalkDurationMs(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY);
    } else if (nextState === "affection") {
      orangeRig.x = 42; orangeRig.y = 94; orangeRig.flipX = false;
      orangeRig.stateDur = 4500;
    } else if (nextState === "walk-from-affection") {
      orangeRig.fromX = orangeRig.x; orangeRig.fromY = orangeRig.y;
      orangeRig.toX = 56; orangeRig.toY = 92;
      orangeRig.flipX = orangeRig.toX < orangeRig.fromX;
      orangeRig.distPx = Math.max(1, distPxBetween(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY));
      orangeRig.stateDur = rigWalkDurationMs(orangeRig.fromX, orangeRig.fromY, orangeRig.toX, orangeRig.toY);
    }
  }

  function stepOrangeRig(realNow) {
    loadOrangeRigImages();
    const rawDt = orangeRig.lastReal === null ? 0 : Math.min(0.05, (realNow - orangeRig.lastReal) / 1000);
    orangeRig.lastReal = realNow;
    const timeScale = CAT_MODE === "rigslowmo" ? 0.25 : 1.0;
    const dt = rawDt * timeScale;
    orangeRig.simNow += dt * 1000;
    const now = orangeRig.simNow;

    const transT = orangeRig.transDur <= 0 ? 1 : Math.min(1, (now - orangeRig.transStart) / orangeRig.transDur);
    orangeRig.curPose = rigLerpPose(orangeRig.startPose, orangeRig.targetPose, transT);

    const breathPh = (now % 4500) / 4500;
    orangeRig.breathSy = 1.0 + 0.018 * (0.5 - 0.5 * Math.cos(2 * Math.PI * breathPh));

    if (orangeRig.state === "sleep" || orangeRig.state === "affection") {
      orangeRig.isBlinking = true;
    } else {
      if (now >= orangeRig.blinkNextAt && now >= orangeRig.blinkUntil) {
        orangeRig.blinkUntil = now + 180;
        orangeRig.blinkNextAt = now + randRange(3000, 7000);
      }
      orangeRig.isBlinking = now < orangeRig.blinkUntil;
    }

    if (now >= orangeRig.earNextAt) {
      orangeRig.earTwitchStart = now;
      orangeRig.earSide = Math.random() < 0.5 ? "left" : "right";
      orangeRig.earNextAt = now + randRange(4200, 9500);
    }
    const earAge = (now - orangeRig.earTwitchStart) / 1000;
    const twitchVal = (earAge >= 0 && earAge < 0.28)
      ? Math.sin(earAge / 0.28 * Math.PI * 2) * Math.exp(-earAge * 6) * 14
      : 0;
    orangeRig.elOff = orangeRig.earSide === "left" ? twitchVal : 0;
    orangeRig.erOff = orangeRig.earSide === "right" ? -twitchVal : 0;

    if ((orangeRig.state === "wake-sit" || orangeRig.state === "walk-pause" || orangeRig.state === "sit-window") && now >= orangeRig.headNextAt) {
      orangeRig.headFrom = orangeRig.headCur;
      const targets = [-10, -4, 0, 8, 12];
      orangeRig.headTo = targets[Math.floor(Math.random() * targets.length)];
      orangeRig.headLookStart = now;
      orangeRig.headLookDur = randRange(600, 900);
      orangeRig.headNextAt = now + randRange(2200, 4800);
    } else if (orangeRig.state === "affection") {
      orangeRig.headCur = Math.sin(now * 0.0045) * 9;
    } else if (orangeRig.state === "sleep") {
      orangeRig.headCur *= 0.94;
    }
    if (orangeRig.state === "wake-sit" || orangeRig.state === "walk-pause" || orangeRig.state === "sit-window") {
      const ht = Math.min(1, (now - orangeRig.headLookStart) / Math.max(1, orangeRig.headLookDur));
      const he = ht < 0.5 ? 4 * ht * ht * ht : 1 - Math.pow(-2 * ht + 2, 3) / 2;
      orangeRig.headCur = orangeRig.headFrom + (orangeRig.headTo - orangeRig.headFrom) * he;
    }

    const elapsed = now - orangeRig.stateStart;
    const walking = isWalkingState(orangeRig.state);
    orangeRig.bobPx = 0;
    orangeRig.lastSpeedPxPs = 0;

    const p = { ...orangeRig.curPose };
    if (orangeRig.state === "stretch") {
      const stT = Math.min(1, elapsed / Math.max(1, orangeRig.stateDur));
      const curve = Math.sin(stT * Math.PI);
      const mix = rigLerpPose(RIG_POSES.stand, RIG_POSES.stretch, curve);
      Object.assign(p, mix);
    }

    if (walking) {
      const t = Math.min(1, elapsed / Math.max(1, orangeRig.stateDur));
      const durSec = orangeRig.stateDur / 1000;
      const tr = rigTrapWalk(t, durSec);
      orangeRig.x = orangeRig.fromX + (orangeRig.toX - orangeRig.fromX) * tr.pos;
      orangeRig.y = orangeRig.fromY + (orangeRig.toY - orangeRig.fromY) * tr.pos;

      const vPxPs = orangeRig.distPx * tr.deriv / Math.max(0.1, durSec);
      orangeRig.lastSpeedPxPs = vPxPs * (390 / stageSize().w);

      const catDispW = stageSize().w * (CAT_BASE_W / 100);
      const fullStridePx = catDispW * 0.278;
      orangeRig.gaitPhase += (vPxPs * dt / Math.max(1, fullStridePx)) * Math.PI * 2;

      const ph = orangeRig.gaitPhase;
      const amp = Math.min(1, vPxPs / (6 * (stageSize().w / 390)));

      function legAngles(phi) {
        const s = Math.sin(phi);
        const c = Math.cos(phi);
        const upper = s * 24 * amp;
        const swingLift = Math.max(0, c);
        const lower = swingLift * 26 * amp - Math.max(0, -c) * 4 * amp;
        return [upper, lower];
      }
      const [flU, flL] = legAngles(ph);
      const [brU, brL] = legAngles(ph);
      const [frU, frL] = legAngles(ph + Math.PI);
      const [blU, blL] = legAngles(ph + Math.PI);

      p.fl_u = flU; p.fl_l = flL;
      p.br_u = brU; p.br_l = brL;
      p.fr_u = frU; p.fr_l = frL;
      p.bl_u = blU; p.bl_l = blL;

      const doubleBob = Math.abs(Math.sin(ph)) * amp;
      orangeRig.bobPx = -doubleBob * 1.0;
      p.bang += Math.sin(ph * 2) * 2.2 * amp;
      p.hang += -Math.sin(ph * 2) * 2.0 * amp;
      p.t1 += Math.sin(ph) * 9 * amp;

      if (t >= 1) {
        orangeRig.bobPx = 0;
        if (CAT_MODE === "rigslowmo") {
          setOrangeRigState("walk-1", true);
        } else if (orangeRig.state === "walk-1") setOrangeRigState("walk-pause");
        else if (orangeRig.state === "walk-2") setOrangeRigState("sit-window");
        else if (orangeRig.state === "walk-back") setOrangeRigState("settle-sit");
        else if (orangeRig.state === "walk-to-affection") setOrangeRigState("affection");
        else if (orangeRig.state === "walk-from-affection") setOrangeRigState("settle-sit");
      }
    } else if (elapsed >= orangeRig.stateDur) {
      if (orangeRig.state === "sleep") setOrangeRigState("wake-sit");
      else if (orangeRig.state === "wake-sit") setOrangeRigState("stretch");
      else if (orangeRig.state === "stretch") setOrangeRigState("walk-1");
      else if (orangeRig.state === "walk-pause") setOrangeRigState("walk-2");
      else if (orangeRig.state === "sit-window") setOrangeRigState("walk-back");
      else if (orangeRig.state === "settle-sit") {
        orangeRig.cycles++;
        if (CAT_MODE === "realtime" && orangeRig.cycles >= 2 && Math.random() < 0.35) {
          orangeRig.cycles = 0;
          setOrangeRigState("walk-to-affection");
        } else {
          setOrangeRigState("sleep");
        }
      } else if (orangeRig.state === "affection") setOrangeRigState("walk-from-affection");
    }

    const sway = orangeRig.state === "sleep"
      ? Math.sin(now * 0.0011) * 4.5
      : Math.sin(now * 0.0021) * 11;
    const tTargets = [
      p.t1 + sway * 0.45,
      p.t2 + sway * 0.75 + (orangeRig.tail[0].v * 0.03),
      p.t3 + sway * 1.05 + (orangeRig.tail[1].v * 0.04),
    ];
    const springs = [
      { k: 34, c: 7.2 },
      { k: 26, c: 6.0 },
      { k: 20, c: 5.0 },
    ];
    const stepDt = Math.min(0.033, dt);
    for (let i = 0; i < 3; i++) {
      const seg = orangeRig.tail[i];
      const acc = springs[i].k * (tTargets[i] - seg.a) - springs[i].c * seg.v;
      seg.v += acc * stepDt;
      seg.a += seg.v * stepDt;
    }

    drawOrangeRigCanvas(p);
  }

  function ensureRigCanvas(box) {
    let cv = box.querySelector(".ccl-cat-rig");
    if (!cv) {
      cv = document.createElement("canvas");
      cv.className = "ccl-cat-rig";
      cv.width = 256;
      cv.height = 256;
      box.insertBefore(cv, box.firstChild);
    }
    return cv;
  }

  function drawRigPart(ctx, name, wx, wy, angDeg, sx, sy) {
    const im = orangeRig.imgs[name];
    const m = RIG_META[name];
    if (!im || !im.complete || !im.naturalWidth) return;
    ctx.save();
    ctx.translate(wx, wy);
    if (angDeg) ctx.rotate((angDeg * Math.PI) / 180);
    if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
    ctx.drawImage(im, -m.px, -m.py);
    ctx.restore();
  }

  function drawOrangeRigCanvas(p) {
    const wrap = document.getElementById("cclHome");
    if (!wrap) return;
    const box = wrap.querySelector(".ccl-cat-box");
    const sh = wrap.querySelector(".ccl-cat-shadow");
    if (!box) return;

    box.classList.add("rig-active");
    const cv = ensureRigCanvas(box);
    const ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, 256, 256);
    ctx.imageSmoothingEnabled = false;

    const bx = p.bx;
    const bsy = orangeRig.breathSy;
    const by = p.by - (bsy - 1.0) * 28;
    const bang = p.bang;

    function bodyPt(dx, dy) {
      const r = (bang * Math.PI) / 180;
      const rx = dx * Math.cos(r) - dy * Math.sin(r);
      const ry = dx * Math.sin(r) + dy * Math.cos(r);
      return [bx + rx, p.by + ry];
    }

    [
      ["leg_back_right", -22, 12, p.br_u, p.br_l],
      ["leg_front_right", 30, 12, p.fr_u, p.fr_l],
    ].forEach(([lname, dx, dy, ua, la]) => {
      const [jx, jy] = bodyPt(dx, dy);
      const a1 = bang + ua;
      drawRigPart(ctx, lname, jx, jy, a1, 1, 1);
      const kr = (a1 * Math.PI) / 180;
      const kx = jx - Math.sin(kr) * 22;
      const ky = jy + Math.cos(kr) * 22;
      drawRigPart(ctx, lname + "_lower", kx, ky, a1 + la, 1, 1);
    });

    const [tx, ty] = bodyPt(-40, -10);
    const ta1 = bang + orangeRig.tail[0].a;
    drawRigPart(ctx, "tail_base", tx, ty, ta1, 1, 1);
    const t2x = tx - Math.cos((ta1 * Math.PI) / 180) * 26;
    const t2y = ty - Math.sin((ta1 * Math.PI) / 180) * 26;
    const ta2 = ta1 + orangeRig.tail[1].a;
    drawRigPart(ctx, "tail_middle", t2x, t2y, ta2, 1, 1);
    const t3x = t2x - Math.cos((ta2 * Math.PI) / 180) * 22;
    const t3y = t2y - Math.sin((ta2 * Math.PI) / 180) * 22;
    drawRigPart(ctx, "tail_tip", t3x, t3y, ta2 + orangeRig.tail[2].a, 1, 1);

    drawRigPart(ctx, "body_chest", bx, by, bang, 1, bsy);

    [
      ["leg_back_left", -34, 12, p.bl_u, p.bl_l],
      ["leg_front_left", 18, 12, p.fl_u, p.fl_l],
    ].forEach(([lname, dx, dy, ua, la]) => {
      const [jx, jy] = bodyPt(dx, dy);
      const a1 = bang + ua;
      drawRigPart(ctx, lname, jx, jy, a1, 1, 1);
      const kr = (a1 * Math.PI) / 180;
      const kx = jx - Math.sin(kr) * 22;
      const ky = jy + Math.cos(kr) * 22;
      drawRigPart(ctx, lname + "_lower", kx, ky, a1 + la, 1, 1);
    });

    const [hx, hy0] = bodyPt(36, -12);
    const hy = hy0 - orangeRig.bobPx * 1.1;
    const hang = p.hang + orangeRig.headCur;
    const hr = (hang * Math.PI) / 180;
    function headPt(dx, dy) {
      return [hx + dx * Math.cos(hr) - dy * Math.sin(hr), hy + dx * Math.sin(hr) + dy * Math.cos(hr)];
    }
    const [erx, ery] = headPt(26, -42);
    drawRigPart(ctx, "ear_right", erx, ery, hang + 8 + orangeRig.erOff, 1, 1);
    drawRigPart(ctx, orangeRig.isBlinking ? "head_blink" : "head", hx, hy, hang, 1, 1);
    const [elx, ely] = headPt(-6, -42);
    drawRigPart(ctx, "ear_left", elx, ely, hang - 8 + orangeRig.elOff, 1, 1);

    const wPct = CAT_BASE_W;
    box.style.left = orangeRig.x.toFixed(3) + "%";
    box.style.top = orangeRig.y.toFixed(3) + "%";
    box.style.width = wPct + "%";
    let tf = "translate(-50%, " + CAT_ANCHOR_TY + "%)";
    if (orangeRig.flipX) tf += " scaleX(-1)";
    if (orangeRig.bobPx) tf += " translateY(" + orangeRig.bobPx.toFixed(3) + "px)";
    box.style.transform = tf;

    const zzz = box.querySelector(".ccl-cat-zzz");
    if (zzz) zzz.classList.toggle("show", orangeRig.state === "sleep");
    const heart = box.querySelector(".ccl-cat-heart");
    if (heart) heart.classList.toggle("show", orangeRig.state === "affection");

    if (sh) {
      sh.style.left = orangeRig.x.toFixed(3) + "%";
      sh.style.top = (orangeRig.y - 0.6).toFixed(3) + "%";
      sh.style.width = (wPct * 0.76).toFixed(2) + "%";
      sh.style.height = "3.4%";
    }
    const hot = $("#catHotspot");
    if (hot) {
      hot.style.left = Math.max(0, orangeRig.x - wPct * 0.55).toFixed(2) + "%";
      hot.style.top = Math.max(0, orangeRig.y - 22).toFixed(2) + "%";
      hot.style.width = (wPct * 1.1).toFixed(2) + "%";
      hot.style.height = "24%";
    }
  }

  function applyCabinCustom() {
    const chars = $("#cabinChars");
    if (chars) {
      chars.hidden = true;
      chars.setAttribute("aria-hidden", "true");
    }
    const homeShadow = document.querySelector("#cclHome .ccl-char-shadow");
    if (homeShadow) homeShadow.style.left = HOME_PERSON_LEFT;
    const g = normGender(state.settings.gender);
    const shirt = normShirt(state.settings.shirt);
    const cat = normCat(state.settings.cat);
    if (!state.settings.hair) state.settings.hair = HAIR_DEFAULT[g] || "long";
    const hair = state.settings.hair;
    const hairDef = HAIR_DEFAULT[g] || "long";
    const charSrc = (hair === hairDef)
      ? (V4_BASE + "character/" + g + "-" + shirt + ".png")
      : (V4_HAIR_CARDS + g + "-" + hair + "-" + shirt + ".png");
    ["cclHome", "cclPreview"].forEach((id) => {
      const wrap = document.getElementById(id);
      if (!wrap) return;
      wrap.hidden = false;
      const pImg = wrap.querySelector(".ccl-person");
      if (pImg) {
        // GB93：全部組合一律用 lookcat 透明圖層
        const useSrc = V4_BASE + "lookcat/" + g + "-" + hair + "-" + shirt + ".png";
        if (pImg.getAttribute("src") !== useSrc) pImg.setAttribute("src", useSrc);
        // GB93 fixed anchors for every combo
        syncCabinDepthGb89Scene();
        pImg.style.left = GB93_PERSON_LEFT;
        pImg.style.top = GB93_PERSON_TOP;
        pImg.style.width = GB93_PERSON_WIDTH;
        pImg.style.transform = "translate(-50%, -100%)";
        pImg.style.opacity = "";
        if (id === "cclHome") {
          const zEl = document.getElementById("cclZaisuGb89");
          if (zEl) zEl.hidden = true;
          if (homeShadow) {
            homeShadow.style.display = "";
            homeShadow.style.left = GB93_PERSON_LEFT;
            homeShadow.style.top = GB93_PERSON_TOP;
            homeShadow.style.transform = "translate(-50%, -30%)";
          }
          const catBox = document.querySelector("#cclHome .ccl-cat-box");
          if (catBox) catBox.style.opacity = "";
          const catSh = document.querySelector("#cclHome .ccl-cat-shadow");
          if (catSh) catSh.style.opacity = "";
        }

      }
    });
    gb92SyncPreview();

    // 自訂預覽頁嘅貓：安靜瞓覺姿勢（原圖，零濾鏡）
    renderPreviewCat(cat);

    // 主頁小屋嘅貓：自然安靜實時五態動畫
    preloadCatBreed(cat);
    const breedChanged = catAnim.breed !== cat;
    catAnim.breed = cat;
    // all six breeds: fixed v4 sleep-1, skeletal canvas disabled
    const rigBox = document.querySelector("#cclHome .ccl-cat-box");
    if (rigBox) {
      rigBox.classList.remove("rig-active");
      const rigCv = rigBox.querySelector(".ccl-cat-rig");
      if (rigCv) { rigCv.style.display = "none"; }
    }
    if (breedChanged || !catAnim.rafId) {
      catAnim.shownSrc = "";
      catAnim.state = "sleep";
      catAnim.x = GB93_CAT_X;
      catAnim.y = GB93_CAT_Y;
      catAnim.flipX = false;
      renderHomeCat(true);
    }
    ensureCatAnimRunning();
  }

  function renderCustom() {
    const g = normGender(state.settings.gender);
    const hairNow = state.settings.hair || HAIR_DEFAULT[g] || "long";
    const shirtNow = normShirt(state.settings.shirt);
    const catNow = normCat(state.settings.cat);
    state.settings.gender = g;
    state.settings.shirt = shirtNow;
    state.settings.cat = catNow;

    // GB90：選項卡縮圖都用望貓 lookcat（預設女生長髮米色用官方檔）
    const lookcatThumb = (gg, hh, ss) => (gg === "girl" && hh === "long" && ss === "beige")
      ? (V4_BASE + "lookcat/girl-long-beige.png")
      : (V4_BASE + "lookcat/" + gg + "-" + hh + "-" + ss + ".png");
    const thumb = {
      gender: (id) => lookcatThumb(id, HAIR_DEFAULT[id] || "short", shirtNow),
      hair: (id) => lookcatThumb(g, id, shirtNow),
      cat: (id) => V4_BASE + "cat/" + id + "/sleep-1.png",
      shirt: (id) => lookcatThumb(g, hairNow, id),
    };
    const bind = (elId, key, options) => {
      const row = $("#" + elId);
      if (!row) return;
      row.innerHTML = "";
      options.forEach((o) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "look-card" + (state.settings[key] === o.id ? " on" : "");
        b.setAttribute("aria-pressed", state.settings[key] === o.id ? "true" : "false");
        const art = document.createElement("span");
        art.className = "look-art";
        const img = document.createElement("img");
        img.src = thumb[key](o.id);
        img.alt = o.label;
        img.loading = "lazy";
        art.appendChild(img);
        const lab = document.createElement("span");
        lab.className = "look-name";
        lab.textContent = o.label;
        b.appendChild(art);
        b.appendChild(lab);
        b.addEventListener("click", () => {
          state.settings[key] = o.id;
          if (key === "gender") {
            state.settings.hair = HAIR_DEFAULT[o.id] || "short";
          }
          save();
          renderCustom();
          applyCabinCustom();
          renderCabinChrome();
        });
        row.appendChild(b);
      });
    };
    if (!state.settings.hair) {
      state.settings.hair = HAIR_DEFAULT[g] || "long";
    }
    bind("customGender", "gender", CUSTOM.gender);
    bind("customHair", "hair", CUSTOM.hair);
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

  /* —— WebAudio distinctive ambiences (local synthesis) —— */
  function ensureAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function stopNoiseNodes() {
    if (!noiseNodes) return;
    const nodes = noiseNodes;
    noiseNodes = null;
    try { nodes.master.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.12); } catch (e) {}
    setTimeout(() => {
      (nodes.stoppers || []).forEach((fn) => { try { fn(); } catch (e) {} });
      (nodes.graph || []).forEach((n) => { try { n.disconnect(); } catch (e) {} });
    }, 180);
  }
  function makeNoiseBuffer(ctx, seconds, fn) {
    const len = Math.max(1, Math.floor(seconds * ctx.sampleRate));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = fn(i, ctx.sampleRate);
    return buffer;
  }
  function startNoise(kind) {
    const ctx = ensureAudio();
    stopNoiseNodes();
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    const graph = [master];
    const stoppers = [];
    const t0 = ctx.currentTime;

    if (kind === "rain") {
      const bed = makeNoiseBuffer(ctx, 2.5, (i) => {
        const n = Math.random() * 2 - 1;
        const spark = (Math.random() < 0.012 ? (Math.random() * 2 - 1) * 0.9 : 0);
        return n * 0.55 + spark;
      });
      const src = ctx.createBufferSource();
      src.buffer = bed; src.loop = true;
      const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 600;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3800; lp.Q.value = 0.5;
      const g = ctx.createGain(); g.gain.value = 0.11;
      src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master);
      src.start();
      stoppers.push(() => { try { src.stop(); } catch (e) {} });
      graph.push(src, hp, lp, g);
      const dripBuf = makeNoiseBuffer(ctx, 0.08, (i, s) => {
        const t = i / s;
        return (Math.random() * 2 - 1) * Math.exp(-t * 55);
      });
      let dripTimer = null;
      const scheduleDrip = () => {
        if (!noiseNodes || noiseNodes.kind !== "rain") return;
        const dsrc = ctx.createBufferSource();
        dsrc.buffer = dripBuf;
        const dg = ctx.createGain(); dg.gain.value = 0.035 + Math.random() * 0.03;
        const df = ctx.createBiquadFilter(); df.type = "bandpass"; df.frequency.value = 1800 + Math.random() * 2200; df.Q.value = 1.2;
        dsrc.connect(df); df.connect(dg); dg.connect(master);
        dsrc.start();
        dripTimer = setTimeout(scheduleDrip, 140 + Math.random() * 320);
      };
      scheduleDrip();
      stoppers.push(() => clearTimeout(dripTimer));
      master.gain.linearRampToValueAtTime(1, t0 + 0.2);
    } else if (kind === "waves") {
      const bed = makeNoiseBuffer(ctx, 4, (i) => Math.random() * 2 - 1);
      const src = ctx.createBufferSource();
      src.buffer = bed; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 320; lp.Q.value = 0.7;
      const g = ctx.createGain(); g.gain.value = 0.02;
      const lfo = ctx.createOscillator(); lfo.type = "sine"; lfo.frequency.value = 0.08;
      const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.09;
      lfo.connect(lfoGain); lfoGain.connect(g.gain);
      const lfo2 = ctx.createOscillator(); lfo2.type = "sine"; lfo2.frequency.value = 0.05;
      const lfo2g = ctx.createGain(); lfo2g.gain.value = 180;
      lfo2.connect(lfo2g); lfo2g.connect(lp.frequency);
      src.connect(lp); lp.connect(g); g.connect(master);
      src.start(); lfo.start(); lfo2.start();
      stoppers.push(() => { try { src.stop(); lfo.stop(); lfo2.stop(); } catch (e) {} });
      graph.push(src, lp, g, lfo, lfoGain, lfo2, lfo2g);
      master.gain.linearRampToValueAtTime(1, t0 + 0.35);
    } else if (kind === "forest") {
      const bed = makeNoiseBuffer(ctx, 3, (i, s) => {
        const n = Math.random() * 2 - 1;
        const wind = Math.sin((i / s) * Math.PI * 2 * 0.15) * 0.15;
        return n * 0.35 + wind;
      });
      const src = ctx.createBufferSource();
      src.buffer = bed; src.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 900; bp.Q.value = 0.55;
      const g = ctx.createGain(); g.gain.value = 0.055;
      src.connect(bp); bp.connect(g); g.connect(master);
      src.start();
      stoppers.push(() => { try { src.stop(); } catch (e) {} });
      graph.push(src, bp, g);
      let chirpTimer = null;
      const chirp = () => {
        if (!noiseNodes || noiseNodes.kind !== "forest") return;
        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        const now = ctx.currentTime;
        const f0 = 1800 + Math.random() * 2400;
        osc.frequency.setValueAtTime(f0, now);
        osc.frequency.exponentialRampToValueAtTime(f0 * (0.7 + Math.random() * 0.5), now + 0.12);
        og.gain.setValueAtTime(0.0001, now);
        og.gain.linearRampToValueAtTime(0.018 + Math.random() * 0.012, now + 0.02);
        og.gain.exponentialRampToValueAtTime(0.0001, now + 0.14 + Math.random() * 0.1);
        osc.connect(og); og.connect(master);
        osc.start(now); osc.stop(now + 0.3);
        if (Math.random() < 0.45) {
          const tick = ctx.createOscillator();
          const tg = ctx.createGain();
          tick.type = "square";
          tick.frequency.value = 5200 + Math.random() * 1800;
          tg.gain.setValueAtTime(0.004, now);
          tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
          tick.connect(tg); tg.connect(master);
          tick.start(now); tick.stop(now + 0.05);
        }
        chirpTimer = setTimeout(chirp, 700 + Math.random() * 2200);
      };
      chirpTimer = setTimeout(chirp, 400);
      stoppers.push(() => clearTimeout(chirpTimer));
      master.gain.linearRampToValueAtTime(1, t0 + 0.25);
    } else {
      const bed = makeNoiseBuffer(ctx, 4, (i) => (Math.random() * 2 - 1) * 0.25);
      const src = ctx.createBufferSource();
      src.buffer = bed; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 240; lp.Q.value = 0.6;
      const g = ctx.createGain(); g.gain.value = 0.022;
      src.connect(lp); lp.connect(g); g.connect(master);
      src.start();
      stoppers.push(() => { try { src.stop(); } catch (e) {} });
      graph.push(src, lp, g);
      let cricketTimer = null;
      const cricket = () => {
        if (!noiseNodes || noiseNodes.kind !== "night") return;
        const now = ctx.currentTime;
        for (let k = 0; k < 3; k++) {
          const osc = ctx.createOscillator();
          const og = ctx.createGain();
          const t = now + k * 0.07;
          osc.frequency.value = 3400 + Math.random() * 400;
          og.gain.setValueAtTime(0.0001, t);
          og.gain.linearRampToValueAtTime(0.006, t + 0.01);
          og.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
          osc.connect(og); og.connect(master);
          osc.start(t); osc.stop(t + 0.08);
        }
        cricketTimer = setTimeout(cricket, 2800 + Math.random() * 4500);
      };
      cricketTimer = setTimeout(cricket, 1600);
      stoppers.push(() => clearTimeout(cricketTimer));
      master.gain.linearRampToValueAtTime(1, t0 + 0.4);
    }

    noiseNodes = { kind, master, graph, stoppers };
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
      if (lastWeatherSnap) applyWeather(lastWeatherSnap); else setRainFx(false);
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
      if (lastWeatherSnap) applyWeather(lastWeatherSnap); else setRainFx(false);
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


  let lastWeatherSnap = null;
  function applyWeather(w) {
    lastWeatherSnap = w;
    $("#wxBtn") && $("#wxBtn").classList.remove("need");
    // weather label and window rain must agree
    const raining = w && (w.desc === "有雨" || w.desc === "落雨" || w.desc === "雷暴");
    const stageGb88 = $("#cabinStage");
    if (stageGb88) stageGb88.classList.toggle("wx-rain-scene-gb88", false);
    gb93SyncWeatherVideo(w && w.desc);
    syncCabinDepthGb89Scene();
    if (typeof applyCabinCustom === "function") {
      try { applyCabinCustom(); } catch (e) {}
    }
    const noiseRain = !!(noise.playing && ((NOISES.find((x) => x.id === noise.id) || {}).kind === "rain"));
    if (raining) {
      setRainFx(true);
      setWxDisplay(w.place, w.temp, w.desc);
    } else {
      if (!noiseRain) setRainFx(false);
      setWxDisplay(w.place, w.temp, w.desc);
    }
    if ($("#wxIcon")) $("#wxIcon").textContent = w.icon || "⛅";
  }
  async function loadDefaultWeather() {
    try { gb93InitVideoLifecycle(); } catch (e) {}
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
    // noise stays embedded on home; mood opens dedicated page with #noteInput / #btnSave
    if (name === "noise") page = "home";
    $$(".page").forEach((p) => p.classList.add("hidden"));
    const pg = $("#page-" + page);
    if (pg) pg.classList.remove("hidden");
    $$(".nav button").forEach((b) => {
      if (name === "noise") b.classList.toggle("on", b.dataset.page === name);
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
      if (name === "noise") $("#homeNoiseBlock") && $("#homeNoiseBlock").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (page === "mood") {
      renderMoodButtons($("#moodRow"), selectedMood, pickMood);
      if ($("#moodTopDate")) $("#moodTopDate").textContent = formatTopDate(new Date());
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
        const nextOn = !(purrOn && !purrMuted);
        purrOn = nextOn;
        purrMuted = !nextOn;
        if (nextOn) purrLoop();
        else stopPurrSound();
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
    updatePurrMuteBtn();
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
    setCatState,
    triggerCatAffection,
    catDebug() {
      return { rig: false, mode: CAT_MODE, state: catAnim.state, x: catAnim.x, y: catAnim.y, breathSy: catAnim.breathSy,
        bobPx: catAnim.bobPx, swayDeg: catAnim.swayDeg, stridePhase: catAnim.stridePhase, src: catAnim.shownSrc,
        breed: catAnim.breed };
    },
  };
  // =========================================================================
  // GB91：橙貓呼吸改做胸腔上下起伏（唔再 scaleY 1.000→1.012，避免望落似想企起身）
  // 貓背／胸腔向上輕移，腳、肚底、身體底部唔郁；頭同尾尖只跟少少，尾尖冇擺動（0 度，唔超過 4 度）
  // 套用：主頁深度底圖（貓烤入底圖）→ 喺底圖上面加一塊只蓋貓位置嘅畫布；
  //       主頁其他組合嘅貓疊層 → 喺貓框入面用畫布畫；自訂外觀預覽嘅貓 → 同樣用畫布畫
  // =========================================================================
  const GB91_CSS_LIFT = 2.0;          // 吸氣頂點：貓背向上移 2 CSS px（390 闊畫面）
  const GB91_DEPTH_SRC = V4_BASE + "cabin-depth-gb89-curtain-full-gb89.png";
  const GB91_MASK_SRC = V4_BASE + "cat-breath-mask-gb91.png";
  const gb91 = {
    depthImg: null, maskImg: null, depthPix: null, maskPix: null, depthLoading: false,
    sprites: {}, canvases: {}, lastBreath: -1, lastKey: "",
  };
  function gb91Smooth(a, b, x) {
    let t = (x - a) / (b - a);
    t = t < 0 ? 0 : (t > 1 ? 1 : t);
    return t * t * (3 - 2 * t);
  }
  function gb91BreathAmount(now) {
    if (isAnimPaused()) return 0;
    const ph = ((now - catAnim.stateStart) % BREATH_MS) / BREATH_MS;
    return 0.5 - 0.5 * Math.cos(2 * Math.PI * ph);
  }
  function gb91LoadImage(src, cb) {
    const im = new Image();
    im.onload = () => cb(im);
    im.src = src;
    return im;
  }
  function gb91Pixels(img) {
    const c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    const x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    return x.getImageData(0, 0, c.width, c.height);
  }
  function gb91EnsureDepth() {
    if (gb91.depthPix || gb91.depthLoading) return;
    gb91.depthLoading = true;
    let n = 0;
    const done = () => { if (++n === 2) { gb91.depthPix = gb91Pixels(gb91.depthImg); gb91.maskPix = gb91Pixels(gb91.maskImg); gb91.depthLoading = false; gb91.lastKey = ""; } };
    gb91LoadImage(GB91_DEPTH_SRC, (im) => { gb91.depthImg = im; done(); });
    gb91LoadImage(GB91_MASK_SRC, (im) => { gb91.maskImg = im; done(); });
  }
  // 由 alpha 計出貓嘅範圍，再計每個來源像素向上移幾多（來源像素單位）
  function gb91DispField(alphaAt, W, H, box, A, opt) {
    const { x0, x1, y0, y1 } = box;
    const h = y1 - y0;
    const w = x1 - x0;
    const d = new Float32Array(W * H);
    for (let y = Math.max(0, y0 - 3); y <= Math.min(H - 1, y1 + 3); y++) {
      const fy = 1 - gb91Smooth(y0 + 0.45 * h, y1 - 0.05 * h, y);
      if (fy <= 0) continue;
      for (let x = Math.max(0, x0 - 3); x <= Math.min(W - 1, x1 + 3); x++) {
        if (!alphaAt(x, y)) continue;
        let fx = opt.head + (1 - opt.head) * gb91Smooth(x0 + opt.hx0 * w, x0 + opt.hx1 * w, x);
        fx *= 1 - (1 - opt.tail) * gb91Smooth(x0 + opt.tx0 * w, x0 + opt.tx1 * w, x);
        d[y * W + x] = A * fy * fx;
      }
    }
    return d;
  }
  // 前向位移：來源像素 y 移去 y − d；目標行用反插值搵返來源行（最近鄰，保持像素風格）
  function gb91ForwardWarp(srcData, W, H, d, box, out) {
    out.set(srcData);
    const yTop = Math.max(0, box.y0 - 14), yBot = Math.min(H - 1, box.y1 + 3);
    const xL = Math.max(0, box.x0 - 3), xR = Math.min(W - 1, box.x1 + 3);
    const n = yBot - yTop + 1;
    const dst = new Float32Array(n);
    for (let x = xL; x <= xR; x++) {
      let any = false;
      for (let i = 0; i < n; i++) { const y = yTop + i; dst[i] = y - d[y * W + x]; if (d[y * W + x] > 0) any = true; }
      if (!any) continue;
      let j = 0;
      for (let Y = yTop; Y <= yBot; Y++) {
        while (j < n - 2 && dst[j + 1] < Y) j++;
        let s;
        const a = dst[j], b = dst[j + 1];
        if (Y <= dst[0]) s = yTop;
        else if (b === a) s = yTop + j;
        else s = yTop + j + (Y - a) / (b - a);
        const si = Math.round(s);
        const srcIdx = (si * W + x) * 4, dstIdx = (Y * W + x) * 4;
        out[dstIdx] = srcData[srcIdx]; out[dstIdx + 1] = srcData[srcIdx + 1];
        out[dstIdx + 2] = srcData[srcIdx + 2]; out[dstIdx + 3] = srcData[srcIdx + 3];
      }
    }
  }
  function gb91AlphaBox(data, W, H) {
    let x0 = W, x1 = -1, y0 = H, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    return { x0, x1, y0, y1 };
  }
  function gb91MakeCanvas(parent, cls) {
    let cv = parent.querySelector(":scope > canvas." + cls);
    if (!cv) {
      cv = document.createElement("canvas");
      cv.className = cls;
      cv.setAttribute("aria-hidden", "true");
      cv.style.position = "absolute";
      cv.style.pointerEvents = "none";
      parent.appendChild(cv);
    }
    return cv;
  }
  // ---------- 深度底圖：貓烤入底圖 ----------
  // 用同底圖一樣大（1771×1328）嘅透明圖，只喺貓位置放入起伏後嘅像素，再用同底圖一樣嘅尺寸／object-fit 顯示，
  // 咁瀏覽器縮放方式同底圖一樣，靜止時同原圖一致，唔會變矇或者有接縫
  function gb91MakeDepthImg(stage) {
    let im = stage.querySelector(":scope > img.gb91-depth-breath");
    if (!im) {
      im = document.createElement("img");
      im.className = "gb91-depth-breath";
      im.alt = "";
      im.setAttribute("aria-hidden", "true");
      im.draggable = false;
      im.style.cssText = "position:absolute;left:0;top:0;pointer-events:none;z-index:1;object-fit:contain;object-position:50% 0%;";
      stage.appendChild(im);
    }
    return im;
  }
  function gb91RenderDepth(breath, stageW) {
    const stage = document.getElementById("cabinStage");
    const scene = document.getElementById("cabinScene");
    if (!stage || !scene) return;
    gb91EnsureDepth();
    const im = gb91MakeDepthImg(stage);
    const depthOn = stage.classList.contains("cabin-depth-gb89") && (scene.getAttribute("src") || "").indexOf("cabin-depth-gb89-curtain-full-gb89") >= 0;
    if (!depthOn || !gb91.depthPix) { im.style.display = "none"; return; }
    const ir = scene.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    im.style.display = "block";
    im.style.left = (ir.left - sr.left) + "px";
    im.style.top = (ir.top - sr.top) + "px";
    im.style.width = ir.width + "px";
    im.style.height = ir.height + "px";
    const scale = ir.width / gb91.depthPix.width;
    if (!(scale > 0)) { im.style.display = "none"; return; }
    const Araw = GB91_CSS_LIFT * breath * ((stageW || 390) / 390) / scale;   // 來源像素
    const A = Math.round(Araw * 4) / 4;
    const key = "d" + A.toFixed(2);
    if (im.dataset.k === key) return;
    im.dataset.k = key;
    const pix = gb91.depthPix, mp = gb91.maskPix.data;
    const NW = pix.width, NH = pix.height;
    if (!gb91.depthFieldBox) gb91.depthFieldBox = gb91AlphaBox(mp, NW, NH);
    const alphaAt = (x, y) => mp[(y * NW + x) * 4 + 3] > 20;
    const d = gb91DispField(alphaAt, NW, NH, gb91.depthFieldBox, A, { head: 0.3, hx0: 0.22, hx1: 0.40, tail: 0.5, tx0: 0.88, tx1: 0.99 });
    if (!gb91.depthOut) gb91.depthOut = new Uint8ClampedArray(pix.data.length);
    gb91ForwardWarp(pix.data, NW, NH, d, gb91.depthFieldBox, gb91.depthOut);
    // 只保留貓位置附近（連向上移出嚟嘅範圍），其餘透明
    const bx = gb91.depthFieldBox;
    const out = gb91.depthOut;
    const rgba = new Uint8ClampedArray(out.length);
    const px0 = Math.max(0, bx.x0 - 4), px1 = Math.min(NW - 1, bx.x1 + 4);
    const py0 = Math.max(0, bx.y0 - 14), py1 = Math.min(NH - 1, bx.y1 + 4);
    for (let y = py0; y <= py1; y++) {
      const a = (y * NW + px0) * 4, bidx = (y * NW + px1) * 4 + 4;
      rgba.set(out.subarray(a, bidx), a);
      for (let x = px0; x <= px1; x++) rgba[(y * NW + x) * 4 + 3] = 255;
    }
    if (!gb91.depthTmp) gb91.depthTmp = document.createElement("canvas");
    const tmp = gb91.depthTmp; tmp.width = NW; tmp.height = NH;
    tmp.getContext("2d").putImageData(new ImageData(rgba, NW, NH), 0, 0);
    const seq = (gb91.depthSeq = (gb91.depthSeq || 0) + 1);
    tmp.toBlob((blob) => {
      if (!blob || seq !== gb91.depthSeq) return;
      const url = URL.createObjectURL(blob);
      const prev = im.dataset.url;
      im.onload = () => { if (prev) URL.revokeObjectURL(prev); };
      im.src = url;
      im.dataset.url = url;
    }, "image/png");
    im.dataset.liftSrc = A.toFixed(3);
  }
  // ---------- 疊層貓（主頁其他組合）同自訂預覽 ----------
  function gb91Sprite(src, cb) {
    let e = gb91.sprites[src];
    if (e) { if (e.ready) cb(e); else e.cbs.push(cb); return; }
    e = gb91.sprites[src] = { ready: false, cbs: [cb] };
    gb91LoadImage(src, (im) => {
      const px = gb91Pixels(im);
      e.img = im; e.pix = px; e.box = gb91AlphaBox(px.data, px.width, px.height);
      e.W = px.width; e.H = px.height; e.out = new Uint8ClampedArray(px.data.length);
      e.tmp = document.createElement("canvas"); e.tmp.width = e.W; e.tmp.height = e.H;
      e.ready = true; e.cbs.forEach((f) => f(e)); e.cbs = [];
    });
  }
  function gb91DrawSprite(cv, e, A, hideEls) {
    const dpr = window.devicePixelRatio || 1;
    const r = cv.getBoundingClientRect();
    const cw = Math.max(1, Math.round(r.width * dpr)), ch = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; cv.dataset.k = ""; }
    const key = "s" + A.toFixed(3) + "_" + e.img.src + "_" + cw;
    if (cv.dataset.k === key) return;
    cv.dataset.k = key;
    const W = e.W, H = e.H, data = e.pix.data;
    const alphaAt = (x, y) => data[(y * W + x) * 4 + 3] > 20;
    const d = gb91DispField(alphaAt, W, H, e.box, A, { head: 0.3, hx0: 0.22, hx1: 0.40, tail: 0.5, tx0: 0.88, tx1: 0.99 });
    gb91ForwardWarp(data, W, H, d, e.box, e.out);
    e.tmp.getContext("2d").putImageData(new ImageData(e.out, W, H), 0, 0);
    const ctx = cv.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(e.tmp, 0, 0, cw, ch);
    cv.dataset.liftSrc = A.toFixed(3);
  }
  function gb91RenderOverlay(breath, stageW) {
    const stage = document.getElementById("cabinStage");
    const wrap = document.getElementById("cclHome");
    if (!stage || !wrap) return;
    const box = wrap.querySelector(".ccl-cat-box");
    if (!box) return;
    const cv = gb91MakeCanvas(box, "gb91-cat-breath");
    cv.style.left = "0"; cv.style.top = "0"; cv.style.width = "100%"; cv.style.height = "100%";
    const depthOn = stage.classList.contains("cabin-depth-gb89");
    const img = box.querySelector(".ccl-cat-img.active") || box.querySelector(".ccl-cat-img");
    const src = img && img.getAttribute("src");
    if (depthOn || !src) {
      cv.style.display = "none";
      box.querySelectorAll(".ccl-cat-img").forEach((el) => { if (el.dataset.gb91hid) { el.style.visibility = ""; delete el.dataset.gb91hid; } });
      return;
    }
    gb91Sprite(src, (e) => {
      const r = box.getBoundingClientRect();
      if (!r.width) return;
      const A = GB91_CSS_LIFT * breath * (stageW / 390) / (r.width / e.W);
      cv.style.display = "block";
      gb91DrawSprite(cv, e, A);
      box.querySelectorAll(".ccl-cat-img").forEach((el) => { el.style.visibility = "hidden"; el.dataset.gb91hid = "1"; });
    });
  }
  function gb91RenderPreview(breath) {
    const wrap = document.getElementById("cclPreview");
    if (!wrap) return;
    const img = wrap.querySelector(":scope > img.ccl-cat");
    if (!img) return;
    const cv = gb91MakeCanvas(wrap, "gb91-preview-breath");
    const src = img.getAttribute("src");
    if (!src) { cv.style.display = "none"; return; }
    const sync = () => {
      cv.style.left = img.style.left; cv.style.top = img.style.top; cv.style.width = img.style.width;
      cv.style.height = img.getBoundingClientRect().height + "px";
      cv.style.transform = img.style.transform || "translate(-50%, -94.5%)";
      cv.style.zIndex = getComputedStyle(img).zIndex === "auto" ? "3" : getComputedStyle(img).zIndex;
    };
    gb91Sprite(src, (e) => {
      sync();
      const r = img.getBoundingClientRect();
      if (!r.width) { cv.style.display = "none"; return; }
      const stageEl = wrap.parentElement;
      const sw = stageEl ? stageEl.getBoundingClientRect().width : 390;
      const A = GB91_CSS_LIFT * breath * ((sw || 390) / 390) / (r.width / e.W);
      cv.style.display = "block";
      gb91DrawSprite(cv, e, A);
      img.style.visibility = "hidden"; img.dataset.gb91hid = "1";
    });
  }
  function gb91Tick(now) {
    const stage = document.getElementById("cabinStage");
    const stageW = stage ? stage.getBoundingClientRect().width : 390;
    const breath = gb91BreathAmount(now || performance.now());
    gb91RenderDepth(breath, stageW || 390);
    gb91RenderOverlay(breath, stageW || 390);
    gb91RenderPreview(breath);
    gb91.raf = requestAnimationFrame(gb91Tick);
  }
  gb91.raf = requestAnimationFrame(gb91Tick);
  window.__gb91 = gb91;

  (function initSupportToggleGb93() {
    var btn = document.getElementById("supportToggle");
    var panel = document.getElementById("supportPanel");
    if (!btn || !panel) return;
    btn.addEventListener("click", function() {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (open) panel.setAttribute("hidden", "");
      else panel.removeAttribute("hidden");
    });
  })();
  window.__gb93SetWeather = function(desc) {
    var cur = lastWeatherSnap || { place: "深水埗", temp: "24°", icon: "⛅", desc: "多雲" };
    applyWeather(Object.assign({}, cur, { desc: desc }));
  };
  window.__gb93GetAnchors = function() {
    var p = document.querySelector("#cclHome .ccl-person");
    var c = document.querySelector("#cclHome .ccl-cat-box");
    return {
      person: p ? { left: p.style.left, top: p.style.top, width: p.style.width, src: p.getAttribute("src") } : null,
      cat: c ? { left: c.style.left, top: c.style.top, width: c.style.width } : null,
      vidKey: gb93CurrentVidKey,
    };
  };

})();
