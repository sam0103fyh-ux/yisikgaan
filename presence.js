/* 清風寮：多人即時在場（只顯示其他訪客嘅角色，冇傾偈、冇名字、冇排名）
   由首頁注入：只限三個共用冥想場景（海角禪院、泰國寺、鎌倉大佛）。靜心小屋係私人空間。
   設定：window.__QS_PRESENCE = { url: "ws://...", transport: "ws" | "supabase", ... }
   冇設定或者冇網址就完全唔啟動。 */
(function () {
  "use strict";
  if (window.__qsPresenceLoaded) return;
  window.__qsPresenceLoaded = true;

  var CFG = window.__QS_PRESENCE || null;
  var ROOM = window.__QS_PRESENCE_ROOM || null;
  if (!CFG || !CFG.url || !ROOM) return;
  if (ROOM === "jingxin") return;
  if (["tszshan", "thai", "kama"].indexOf(ROOM) < 0) return;
  if (/\/jingxin\/(index\.html)?$/.test(location.pathname)) return;

  var peers = new Map();   // id -> {id, slot, look, obj}
  var selfId = null;
  var selfSlot = 0;
  var connected = false;
  var sock = null;
  var retry = 0;
  var closedByUs = false;
  var onlineTotal = 1;     // 包括自己
  var sbClient = null;
  var sbChannel = null;
  var TRANSPORT = CFG.transport || "ws";

  // ---------- 外觀 ----------
  var SKIN = { light: ["#efcab3", "#d4a58a"], mid: ["#dcae8a", "#b98a66"], tan: ["#b9825a", "#94623f"], deep: ["#7d5438", "#5e3d27"] };
  var CLOTH = {
    robe: ["#b9b09e", "#948b79"], tee: ["#f1efe8", "#d0cec7"], polo: ["#3c4f6e", "#2d3b52"],
    cream: ["#e9dcc0", "#c9b99a"], olive: ["#6f7a4a", "#545d37"], hoodie: ["#8d8f96", "#6c6e75"],
    pink: ["#e79ab0", "#c4768d"], blue: ["#6f95c9", "#52739f"], green: ["#7fae7a", "#5f8a5b"], beige: ["#dcc9a6", "#bba782"]
  };
  var HAIR = { bald: null, short: "#2b211c", long: "#2b211c", bun: "#2b211c" };
  var OUT = "#2b211c";

  function lookKey(l) { l = l || {}; return [l.hair, l.clothes, l.bottom, l.skin, l.kind, l.gender].join("|"); }

  // 畫一個坐低、背向鏡頭嘅像素人物（背面），用嚟代表其他在場嘅人
  function drawSeated(look) {
    look = look || {};
    var W = 32, H = 36;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var g = c.getContext("2d");
    var skin = SKIN[look.skin] || SKIN.light;
    var cloth = CLOTH[look.clothes] || CLOTH.robe;
    var hair = look.hair in HAIR ? HAIR[look.hair] : null;
    function R(x, y, w, h, col) { g.fillStyle = col; g.fillRect(x, y, w, h); }
    // 坐墊
    R(4, 31, 24, 4, "#a8452f"); R(5, 30, 22, 1, "#c9603f"); R(4, 34, 24, 1, "#7a2f20");
    // 身體（背面）
    R(8, 17, 16, 14, OUT); R(9, 18, 14, 12, cloth[0]); R(9, 26, 14, 4, cloth[1]);
    // 手臂
    R(6, 19, 3, 9, OUT); R(7, 20, 2, 7, cloth[1]);
    R(23, 19, 3, 9, OUT); R(23, 20, 2, 7, cloth[1]);
    // 盤坐腳
    R(7, 28, 18, 3, OUT); R(8, 28, 16, 2, look.bottom === "skirt" ? cloth[1] : "#3a3440");
    // 頭
    R(9, 4, 14, 14, OUT); R(10, 5, 12, 12, skin[0]); R(10, 14, 12, 3, skin[1]);
    // 耳
    R(8, 10, 2, 3, skin[1]); R(22, 10, 2, 3, skin[1]);
    if (hair) {
      R(9, 3, 14, 8, hair); R(10, 2, 12, 2, hair);
      if (look.hair === "long") { R(9, 8, 3, 12, hair); R(20, 8, 3, 12, hair); R(11, 10, 10, 3, hair); }
      if (look.hair === "bun") { R(13, 0, 6, 4, hair); }
      if (look.hair === "short") { R(9, 8, 2, 4, hair); R(21, 8, 2, 4, hair); }
    }
    return c;
  }


  // ---------- 在場人數（只計同一個場景，包括自己） ----------
  var badge = null;
  function ensureBadge() {
    if (badge && badge.isConnected) return badge;
    badge = document.getElementById("qsPresenceCount");
    if (badge) return badge;
    var st = document.createElement("style");
    st.textContent = "#qsPresenceCount{position:fixed;left:50%;transform:translateX(-50%);z-index:40;pointer-events:none;" +
      "padding:5px 12px;border-radius:999px;background:rgba(28,24,22,.58);color:#f6efe3;" +
      "font:500 13px/1.3 system-ui,-apple-system,'PingFang HK','Noto Sans CJK HK','Noto Sans TC',sans-serif;" +
      "letter-spacing:.04em;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,.25);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}" +
      "#qsPresenceCount[hidden]{display:none}";
    document.head.appendChild(st);
    badge = document.createElement("div");
    badge.id = "qsPresenceCount";
    badge.setAttribute("aria-live", "polite");
    document.body.appendChild(badge);
    placeBadge();
    addEventListener("resize", placeBadge);
    return badge;
  }
  function rectOf(el) {
    if (!el) return null;
    var cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) return null;
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    return r;
  }
  // 頂部中間通常係空位；如果有其他掣喺嗰度，就移到佢下面，避免遮住
  function placeBadge() {
    if (!badge) return;
    var top = 10;
    badge.style.top = top + "px";
    var sels = ["button", "[role=button]", "[class*=pill]", "[class*=weather]", "[class*=chip]"];
    var nodes = [];
    sels.forEach(function (sel) { try { document.querySelectorAll(sel).forEach(function (n) { if (nodes.indexOf(n) < 0) nodes.push(n); }); } catch (e) {} });
    for (var pass = 0; pass < 4; pass++) {
      var moved = false;
      var b = badge.getBoundingClientRect();
      nodes.forEach(function (n) {
        if (n === badge || badge.contains(n)) return;
        var r = rectOf(n);
        if (!r) return;
        var hit = !(r.right < b.left - 6 || r.left > b.right + 6 || r.bottom < b.top - 4 || r.top > b.bottom + 4);
        if (hit && r.bottom + 6 > top) { top = r.bottom + 6; moved = true; }
      });
      badge.style.top = top + "px";
      if (!moved) break;
    }
  }
  function updateBadge() {
    var el = ensureBadge();
    var n = connected ? Math.max(1, onlineTotal) : 1;
    el.textContent = "在場 " + n + " 人";
    el.dataset.count = String(n);
    placeBadge();
  }

  // ---------- 場景接入 ----------
  var adapter = null;

  function sceneAdapter() {
    var S = window.__S;
    if (!S || !S.scene || !S.THREE) return null;
    var T = S.THREE;
    var group = new T.Group();
    group.name = "qsPresenceVisitors";
    S.scene.add(group);
    var scale = ROOM === "tszshan" ? 1 : 0.5;
    function groundAt(x, z) {
      var xp = window.__xp;
      try {
        if (xp && typeof xp.ground === "function") { var y = xp.ground(x, z); if (typeof y === "number" && isFinite(y)) return y; }
        if (xp && typeof xp.yAt === "function") { var y2 = xp.yAt(x, z); if (typeof y2 === "number" && isFinite(y2)) return y2; }
      } catch (e) {}
      var st = xp && xp.S;
      return st && typeof st.y === "number" ? st.y : 0;
    }
    // 用固定起步位置做基準，咁每個訪客喺所有人畫面入面都坐喺同一個位
    var fixedAnchor = null;
    function anchor() {
      if (fixedAnchor) return fixedAnchor;
      var xp = window.__xp, st = xp && xp.S;
      if (st && typeof st.x === "number") { fixedAnchor = { x: st.x, z: st.z }; return fixedAnchor; }
      return { x: 0, z: 0 };
    }
    // 喺自己起步位置前面，左右排開坐
    function slotPos(slot) {
      var a = anchor();
      var row = Math.floor(slot / 6), col = slot % 6;
      var side = col % 2 === 0 ? -1 : 1;
      var k = Math.floor(col / 2) + 1;
      var x = a.x + side * (0.9 + (k - 1) * 1.0) * (ROOM === "tszshan" ? 1.6 : 1);
      var z = a.z - (2.4 + row * 1.3) * (ROOM === "tszshan" ? 1.6 : 1);
      return { x: x, y: groundAt(x, z), z: z };
    }
    return {
      add: function (p) {
        var tex = new T.CanvasTexture(drawSeated(p.look));
        tex.magFilter = T.NearestFilter; tex.minFilter = T.NearestFilter;
        if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
        var mat = new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
        var sp = new T.Sprite(mat);
        var h = 1.25 * scale, w = h * 32 / 36;
        sp.scale.set(w, h, 1);
        sp.center.set(0.5, 0.08);
        var pos = slotPos(p.slot);
        sp.position.set(pos.x, pos.y, pos.z);
        sp.userData.presence = p.id;
        group.add(sp);
        p.obj = sp;
      },
      update: function (p) {
        if (!p.obj) return;
        var tex = new T.CanvasTexture(drawSeated(p.look));
        tex.magFilter = T.NearestFilter; tex.minFilter = T.NearestFilter;
        if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
        p.obj.material.map = tex; p.obj.material.needsUpdate = true;
      },
      remove: function (p) {
        if (!p.obj) return;
        group.remove(p.obj);
        if (p.obj.material.map) p.obj.material.map.dispose();
        p.obj.material.dispose();
        p.obj = null;
      },
      reslot: function (p) {
        if (!p.obj) return;
        var pos = slotPos(p.slot);
        p.obj.position.set(pos.x, pos.y, pos.z);
      }
    };
  }

  // 靜心小屋：房間嘅 renderer.render 喺啟動時已經綁定，截唔到場景，所以用同一部鏡頭公式，
  // 將其他訪客畫喺房間畫布上面嘅透明圖層。鏡頭轉動或者縮放時，圖層會跟住郁。
  function cabinAdapter() {
    var T = window.THREE;
    if (!T) return null;
    var canvas = document.querySelector("canvas");
    if (!canvas) return null;
    var layer = document.createElement("div");
    layer.id = "qsPresenceLayer";
    layer.style.cssText = "position:absolute;pointer-events:none;overflow:hidden;z-index:5;";
    document.body.appendChild(layer);
    var cam = new T.PerspectiveCamera(24, 1.5, 1, 100);
    var az = 0, el = 10.5, zoom = 1, zoomManual = false;
    var drag = null;

    function fitZoom() {
      if (!(document.documentElement.classList.contains("embedded") && innerWidth >= 768)) return 1;
      var cw = innerWidth, barh = parseFloat(getComputedStyle(document.body).getPropertyValue("--barh")) || 0;
      var ch = Math.max(1, innerHeight - barh);
      var aspect = cw / ch, f = aspect >= 1.22 ? 1 : aspect / 1.22;
      return Math.max(0.62, Math.min(1, 0.9 / f));
    }
    function placeLayer() {
      var r = canvas.getBoundingClientRect();
      layer.style.left = (r.left + scrollX) + "px";
      layer.style.top = (r.top + scrollY) + "px";
      layer.style.width = r.width + "px";
      layer.style.height = r.height + "px";
      return r;
    }
    function updateCam(r) {
      var aspect = r.width / Math.max(1, r.height);
      cam.aspect = aspect;
      cam.fov = aspect < 1.22 ? 2 * Math.atan(Math.tan(24 * Math.PI / 360) * 1.22 / aspect) * 180 / Math.PI : 24;
      if (aspect < 1.22 && document.documentElement.classList.contains("embedded") && innerWidth < 768) cam.fov = 2 * Math.atan(Math.tan(cam.fov * Math.PI / 360) / 1.06) * 180 / Math.PI;
      var z = zoomManual ? zoom : fitZoom();
      var a = Math.PI / 4 + az, dist = Math.hypot(18.2, 10.5), pitch = Math.atan2(el, 18.2);
      var hd = dist * Math.cos(pitch), vy = dist * Math.sin(pitch);
      cam.position.set(2.6 + Math.sin(a) * hd * z, 1 + vy * z, 2.6 + Math.cos(a) * hd * z);
      cam.lookAt(2.6, 1, 2.6);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
    }
    // 跟返房間本身嘅拖動同縮放
    canvas.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: false, id: e.pointerId }; }, true);
    addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
      if (!drag.moved) return;
      az = Math.max(-0.45, Math.min(0.45, az - (e.clientX - drag.lx) * 0.004));
      el = Math.max(6.5, Math.min(15, el - (e.clientY - drag.ly) * 0.022));
      drag.lx = e.clientX; drag.ly = e.clientY;
    }, true);
    addEventListener("pointerup", function () { drag = null; }, true);
    addEventListener("pointercancel", function () { drag = null; }, true);
    canvas.addEventListener("wheel", function (e) {
      // 房間滾輪縮放；如果頁面之後改成滾輪拉頁，呢度都唔影響位置太多
      zoomManual = true;
      var cur = zoom;
      zoom = Math.max(0.5, Math.min(1.6, cur * (e.deltaY > 0 ? 1.08 : 0.92)));
    }, { passive: true, capture: true });
    document.addEventListener("click", function (e) {
      var b = e.target && e.target.closest && e.target.closest("button");
      if (!b) return;
      var t = (b.textContent || "").trim();
      if (t === "＋" || t === "+") { zoomManual = true; zoom = Math.max(0.5, zoom * 0.9); }
      if (t === "－" || t === "-" || t === "−") { zoomManual = true; zoom = Math.min(1.6, zoom * 1.1); }
    }, true);

    var SPOTS = [[4.6, 2.2], [4.9, 4.3], [5.0, 4.6], [1.1, 4.6], [3.6, 5.2], [2.0, 5.2], [5.1, 1.1], [0.9, 1.3], [4.3, 5.4], [1.6, 5.5], [0.7, 3.3], [3.0, 0.9]];
    function project(x, y, z, r) {
      var v = new T.Vector3(x, y, z).project(cam);
      return [(v.x + 1) / 2 * r.width, (1 - v.y) / 2 * r.height];
    }
    function layout() {
      var r = placeLayer();
      updateCam(r);
      peers.forEach(function (p) {
        if (!p.obj) return;
        var s = SPOTS[p.slot % SPOTS.length];
        var foot = project(s[0], 0, s[1], r);
        var head = project(s[0], 1.35, s[1], r);
        var h = Math.max(12, Math.abs(foot[1] - head[1]));
        var w = h * 32 / 36;
        p.obj.style.height = h + "px";
        p.obj.style.width = w + "px";
        p.obj.style.left = (foot[0] - w / 2) + "px";
        p.obj.style.top = (foot[1] - h * 0.94) + "px";
      });
      requestAnimationFrame(layout);
    }
    requestAnimationFrame(layout);
    return {
      add: function (p) {
        var img = document.createElement("img");
        img.alt = "";
        img.src = drawSeated(p.look).toDataURL();
        img.style.cssText = "position:absolute;image-rendering:pixelated;image-rendering:crisp-edges;";
        img.dataset.presence = p.id;
        layer.appendChild(img);
        p.obj = img;
      },
      update: function (p) { if (p.obj) p.obj.src = drawSeated(p.look).toDataURL(); },
      remove: function (p) { if (p.obj) { p.obj.remove(); p.obj = null; } },
      reslot: function () {}
    };
  }

  // ---------- 自己嘅外觀（只傳外觀選項，唔傳名字或其他資料） ----------
  function myLook() {
    if (ROOM === "jingxin") {
      var st = {};
      try { st = JSON.parse(localStorage.getItem("jingxin-room3d-v2") || "{}") || {}; } catch (e) {}
      var hairMap = { bald: "bald", short: "short", undercut: "short", slick: "short", long: "long", braid: "long", twintail: "long", bun: "bun" };
      return { kind: "cabin", gender: st.gender || "girl", hair: hairMap[st.hair] || (st.gender === "boy" ? "short" : "long"), clothes: st.shirt || "pink", bottom: "trousers", skin: "light" };
    }
    var l = null;
    try { if (window.__QSAvatarLook && window.__QSAvatarLook.getLook) l = window.__QSAvatarLook.getLook(); } catch (e) {}
    if (!l) { try { l = JSON.parse(localStorage.getItem("yisik.look") || "null"); } catch (e) {} }
    l = l || {};
    return { kind: "scene", hair: l.hair || "bald", clothes: l.clothes || "robe", bottom: l.bottom || "trousers", skin: l.skin || "light" };
  }
  var lastLook = "";
  function pushLook() {
    var l = myLook(), k = lookKey(l);
    if (k === lastLook) return;
    lastLook = k;
    if (!connected) return;
    if (TRANSPORT === "supabase") { try { sbChannel && sbChannel.track({ look: l }); } catch (e) {} return; }
    sendMsg({ t: "look", look: l });
  }

  // ---------- 同步 ----------
  function sendMsg(m) { if (sock && sock.readyState === 1) sock.send(JSON.stringify(m)); }

  function upsert(info) {
    if (!info || info.id === selfId) return;
    var p = peers.get(info.id);
    if (p) {
      var changed = lookKey(p.look) !== lookKey(info.look);
      p.look = info.look; p.slot = info.slot;
      if (changed && adapter) adapter.update(p);
      if (adapter) adapter.reslot(p);
      return;
    }
    p = { id: info.id, slot: info.slot || 0, look: info.look, obj: null };
    peers.set(p.id, p);
    if (adapter) adapter.add(p);
    if (TRANSPORT === "ws") { onlineTotal = peers.size + 1; updateBadge(); }
  }
  function removePeer(id) {
    var p = peers.get(id);
    if (!p) return;
    if (adapter) adapter.remove(p);
    peers.delete(id);
    if (TRANSPORT === "ws") { onlineTotal = peers.size + 1; updateBadge(); }
  }

  function onMsg(m) {
    if (!m || typeof m !== "object") return;
    if (m.t === "welcome") {
      selfId = m.id; selfSlot = m.slot;
      var keep = new Set((m.peers || []).map(function (x) { return x.id; }));
      Array.from(peers.keys()).forEach(function (id) { if (!keep.has(id)) removePeer(id); });
      (m.peers || []).forEach(upsert);
    } else if (m.t === "peer") upsert(m.peer);
    else if (m.t === "leave") removePeer(m.id);
    else if (m.t === "look") { var p = peers.get(m.id); if (p) { p.look = m.look; if (adapter) adapter.update(p); } }
  }

  function connectWS() {
    try { sock = new WebSocket(CFG.url); } catch (e) { scheduleRetry(); return; }
    sock.onopen = function () {
      connected = true; retry = 0;
      onlineTotal = peers.size + 1; updateBadge();
      lastLook = lookKey(myLook());
      sendMsg({ t: "join", room: ROOM, look: myLook() });
    };
    sock.onmessage = function (e) { try { onMsg(JSON.parse(e.data)); } catch (err) {} };
    sock.onclose = function () {
      connected = false;
      onlineTotal = 1; updateBadge();
      Array.from(peers.keys()).forEach(removePeer);
      if (!closedByUs) scheduleRetry();
    };
    sock.onerror = function () {};
  }
  function scheduleRetry() {
    retry = Math.min(retry + 1, 6);
    setTimeout(connectWS, 1000 * retry);
  }


  // ---------- 網上即時在場（Supabase Realtime Presence） ----------
  function sbSync() {
    if (!sbChannel) return;
    var state = {};
    try { state = sbChannel.presenceState() || {}; } catch (e) { state = {}; }
    var ids = Object.keys(state).sort();
    var total = ids.length;
    if (ids.indexOf(selfId) < 0) total += 1;
    onlineTotal = total;
    // 座位：所有人（包括自己）按識別碼排序，次序就係座位號，大家畫面一致而且唔會重疊
    var keep = new Set();
    ids.forEach(function (id, idx) {
      if (id === selfId) { selfSlot = idx; return; }
      keep.add(id);
      var metas = state[id] || [];
      var meta = metas[metas.length - 1] || {};
      upsert({ id: id, slot: idx, look: meta.look || null });
    });
    Array.from(peers.keys()).forEach(function (id) { if (!keep.has(id)) removePeer(id); });
    updateBadge();
  }
  function sbRetry() {
    if (closedByUs) return;
    retry = Math.min(retry + 1, 6);
    setTimeout(connectSupabase, 1000 * retry);
  }
  function connectSupabase() {
    if (closedByUs) return;
    var lib = window.supabase;
    if (!lib || typeof lib.createClient !== "function" || !CFG.key) { sbRetry(); return; }
    try {
      if (sbClient && sbChannel) { try { sbClient.removeChannel(sbChannel); } catch (e) {} }
      if (!sbClient) sbClient = lib.createClient(CFG.url, CFG.key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
      if (!selfId) {
        selfId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + Math.random().toString(36).slice(2));
      }
      var ch = sbClient.channel("qingfengliao-" + ROOM, { config: { presence: { key: selfId } } });
      sbChannel = ch;
      ch.on("presence", { event: "sync" }, function () { if (ch === sbChannel) sbSync(); });
      ch.on("presence", { event: "join" }, function () { if (ch === sbChannel) sbSync(); });
      ch.on("presence", { event: "leave" }, function () { if (ch === sbChannel) sbSync(); });
      ch.subscribe(function (status) {
        if (ch !== sbChannel) return;
        if (status === "SUBSCRIBED") {
          retry = 0;
          lastLook = lookKey(myLook());
          ch.track({ look: myLook() }).then(function () {
            if (ch !== sbChannel) return;
            connected = true;
            sbSync();
          }, function () {});
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
          connected = false;
          onlineTotal = 1;
          Array.from(peers.keys()).forEach(removePeer);
          updateBadge();
          sbChannel = null;
          sbRetry();
        }
      });
    } catch (e) { sbRetry(); }
  }

  function boot() {
    adapter = ROOM === "jingxin" ? cabinAdapter() : sceneAdapter();
    if (!adapter) { setTimeout(boot, 500); return; }
    ensureBadge(); updateBadge();
    setInterval(function () { if (badge) placeBadge(); }, 1500);
    if (TRANSPORT === "ws") connectWS();
    else if (TRANSPORT === "supabase") connectSupabase();
    setInterval(pushLook, 2000);
    window.addEventListener("pagehide", function () {
      closedByUs = true;
      try { sock && sock.close(); } catch (e) {}
      try { if (sbChannel) sbChannel.untrack(); } catch (e) {}
      try { if (sbClient && sbChannel) sbClient.removeChannel(sbChannel); } catch (e) {}
    });
    window.__qsPresence = {
      room: ROOM,
      count: function () { return peers.size; },
      online: function () { return connected ? Math.max(1, onlineTotal) : 1; },
      transport: TRANSPORT,
      peers: function () { return Array.from(peers.values()).map(function (p) { return { id: p.id, slot: p.slot, look: p.look, placed: !!p.obj, pos: p.obj && p.obj.position ? p.obj.position.toArray() : null }; }); },
      connected: function () { return connected; },
      self: function () { return { id: selfId, slot: selfSlot }; }
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
