(() => {
  if (window.__wishLantern) return window.__wishLantern;
  const MAX = 100;
  const LIFE_MS = 55000;
  const Y = -0.93;
  const W = 1.15;
  // Official Pages serves this repo at /yisikgaan/. The preview copy loads
  // pixpreview images from the site root, which 404s on that host, and a blob
  // iframe cannot resolve a root-relative path. The picker sets __WISH_ASSET_BASE
  // to its own directory before this script runs.
  function wishAsset(file) {
    var base = window.__WISH_ASSET_BASE || "";
    if (!base) {
      try {
        var loc = window.parent && window.parent.location;
        var path = (loc && loc.pathname) || "/";
        if (path.charAt(path.length - 1) !== "/") path = path.slice(0, path.lastIndexOf("/") + 1);
        base = ((loc && loc.origin) || "") + path;
      } catch (e) {
        base = "/";
      }
    }
    if (base.charAt(base.length - 1) !== "/") base += "/";
    return base + "pixpreview/" + file;
  }
  const TEX_LOTUS = wishAsset("lotus.png");
  const TEX_LOTUS_FRONT = wishAsset("lotus1-cut.png"); // 之前做好嘅正面粉紅蓮花，坐喺圓形綠葉
  const TEX_SQUARE = wishAsset("square.png");
  const TEX_URL = TEX_LOTUS; // stand / fallback
  const SPREAD_SLOTS = [
    [66.732, 1.129], [43.682, -1.297], [52.98, -5.467], [46.288, 0.833], [57.808, -12.225],
    [43.879, -2.648], [51.799, -6.483], [45.459, -0.242], [44.565, -1.408], [56.182, -1.172],
    [70.323, -3.445], [58.411, -3.375], [41.714, -3.758], [53.79, -4.417], [53.915, -9.898],
    [52.341, -12.218], [49.432, 0.968], [61.549, 1.87], [42.692, -2.625], [47.454, -2.007],
    [47.239, -8.159], [46.562, -0.745], [42.806, -6.066], [44.445, 0.004], [42.11, -4.747],
    [54.24, 0.518], [63.491, 2.997], [65.504, -0.031], [50.491, -0.31], [46.232, -6.182],
    [61.245, 0.907], [56.38, -5.397], [44.283, -3.823], [46.879, -2.954], [55.998, -0.215],
    [55.234, -7.519], [51.255, -7.538], [46.73, -9.485], [53.371, -0.398], [58.539, -11.04],
    [45.286, -5.156], [50.511, -8.584], [48.167, -7.498], [54.555, -2.271], [64.287, -3.421],
    [63.552, -4.676], [44.42, -6.057], [51.91, 1.69], [47.375, 0.308], [49.117, -2.205],
    [43.728, -7.139], [41.727, -2.677], [59.458, -8.021], [60.218, -0.106], [55.549, -6.457],
    [43.771, 0.06], [57.631, 0.723], [49.242, -10.523], [61.804, -7.257], [48.092, -0.954],
    [45.76, -1.759], [54.259, 1.466], [48.902, -6.431], [65.701, -0.996], [61.16, -5.524],
    [69.058, 3.898], [69.441, -4.741], [45.035, -2.852], [63.493, -2.054], [46.992, -5.215],
    [51.306, 0.819], [54.728, -3.28], [73.208, 1.37], [52.201, -1.331], [49.589, -5.408],
    [51.473, -2.208], [55.623, -12.88], [48.884, -0.038], [58.888, -2.121], [68.537, 2.581],
    [58.397, -9.306], [50.731, -3.166], [46.009, -4.156], [57.478, 1.675], [65.226, -9.129],
    [64.631, -10.796], [59.535, -1.158], [49.928, -1.317], [47.579, -4.179], [54.494, -8.694],
    [48.665, -3.302], [44.917, -8.026], [57.459, -4.355], [45.573, -6.953], [49.868, -9.551],
    [43.464, -4.859], [42.883, -1.332], [42.954, -3.65], [50.621, -4.52], [52.936, -11.112],
  ];

  function ensureUI() {
    if (document.getElementById('qsWishPanel')) return;
    const st = document.createElement('style');
    const rules = [];
    rules.push('#qsWishPanel{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:#0008;padding:18px}');
    rules.push('#qsWishPanel.on{display:flex}');
    rules.push('#qsWishCard{width:min(420px,92vw);background:#1b1620f2;border:1px solid #f3ead855;border-radius:1.1em;padding:1.1em 1em 1em;color:#f3ead8;font:15px/1.45 system-ui,sans-serif;box-shadow:0 10px 40px #000a}');
    rules.push('#qsWishCard h3{margin:0 0 .55em;font:600 17px/1.3 system-ui,sans-serif;letter-spacing:.06em}');
    rules.push('#qsWishCard p{margin:0 0 .7em;opacity:.9;font-size:13px}');
    rules.push('#qsWishInput{width:100%;box-sizing:border-box;border-radius:.7em;border:1px solid #f3ead866;background:#2a2230;color:#f3ead8;padding:.7em .8em;font:16px/1.3 system-ui,sans-serif;outline:none}');
    rules.push('#qsWishActions{display:flex;gap:.6em;justify-content:flex-end;margin-top:.9em}');
    rules.push('#qsWishActions button{padding:.55em 1em;border-radius:.8em;border:1px solid #f3ead866;background:#3a3144;color:#f3ead8;font:600 14px system-ui,sans-serif;cursor:pointer}');
    rules.push('#qsWishActions .ok{background:#6b3d5a;border-color:#e9b7c988}');
    rules.push('#qsWishPick{margin:0 0 .7em;padding:.45em .7em;border-radius:.7em;background:#2a2230;border:1px solid #f3ead844;font-size:13px;letter-spacing:.04em}');
    rules.push('#qsWishPick b{color:#f0d7a0}');
    st.textContent = rules.join(String.fromCharCode(10));
    document.head.appendChild(st);

    const panel = document.createElement('div');
    panel.id = 'qsWishPanel';
    panel.innerHTML = '<div id="qsWishCard"><h3>寫低你嘅心願</h3><p id="qsWishPick">而家揀咗：<b id="qsWishPickLabel">蓮花水燈</b></p><p>字會寫喺水燈上面，再由碼頭慢慢向南飄走。</p><input id="qsWishInput" maxlength="12" placeholder="例如：願家人平安" autocomplete="off" /><div id="qsWishActions"><button type="button" id="qsWishCancel">取消</button><button type="button" class="ok" id="qsWishOk">放到河面</button></div></div>';
    document.body.appendChild(panel);

    const input = panel.querySelector('#qsWishInput');
    panel.querySelector('#qsWishCancel').addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      panel.classList.remove('on');
    });
    panel.addEventListener('click', (e) => {
      if (e.target === panel) panel.classList.remove('on');
    });
    panel.querySelector('#qsWishOk').addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const text = (input.value || '').trim();
      if (!text) { input.focus(); return; }
      panel.classList.remove('on');
      if (!nearStand()) return;
      api.release(text, { shape: selectedShape || 'lotus' });
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        panel.querySelector('#qsWishOk').click();
      }
    });
  }


  function makeGlowTex(T) {
    const N = 17;
    const c = document.createElement('canvas');
    c.width = N; c.height = N;
    const x = c.getContext('2d');
    const cx = (N - 1) / 2;
    const cy = (N - 1) / 2;
    for (let y = 0; y < N; y++) {
      for (let xx = 0; xx < N; xx++) {
        const d = Math.hypot(xx - cx, y - cy);
        const checker = (xx + y) % 2 === 0;
        let col = null;
        if (d < 1.5) col = 'rgba(255, 248, 210, 0.16)';
        else if (d < 3.0) col = 'rgba(255, 234, 140, 0.80)';
        else if (d < 4.4) col = 'rgba(255, 204, 64, 0.70)';
        else if (d < 5.8) col = checker ? 'rgba(255, 176, 40, 0.62)' : null;
        else if (d < 7.0) col = checker ? 'rgba(255, 156, 30, 0.42)' : null;
        if (!col) continue;
        x.fillStyle = col;
        x.fillRect(xx, y, 1, 1);
      }
    }
    const t = new T.CanvasTexture(c);
    t.magFilter = T.NearestFilter;
    t.minFilter = T.NearestFilter;
    t.generateMipmaps = false;
    t.colorSpace = T.SRGBColorSpace;
    return t;
  }

  function makeShadowTex(T) {
    const c = document.createElement('canvas');
    c.width = 32; c.height = 16;
    const x = c.getContext('2d');
    // 像素感接觸影：細而貼底，唔用大模糊圓
    for (let y = 0; y < 16; y++) {
      for (let xx = 0; xx < 32; xx++) {
        const dx = (xx + 0.5 - 16) / 15;
        const dy = (y + 0.5 - 8) / 7;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > 1) continue;
        const a = Math.pow(1 - d, 1.6) * 0.48;
        if (a < 0.02) continue;
        x.fillStyle = 'rgba(10,16,12,' + a.toFixed(3) + ')';
        x.fillRect(xx, y, 1, 1);
      }
    }
    const t = new T.CanvasTexture(c);
    t.magFilter = T.NearestFilter;
    t.minFilter = T.NearestFilter;
    t.generateMipmaps = false;
    t.colorSpace = T.SRGBColorSpace;
    return t;
  }

  // 第四點：船嘅碼頭 = 場景入面木碼頭（xe: z=-15, len=12, w=6，由 Te.x0=34 伸出），可行範圍大約 x 33..45.7, z -17.75..-12.25
  const DOCK = { x0: 33.0, x1: 46.0, z0: -18.0, z1: -12.0 };
  function atDock() {
    const S = window.__xp && window.__xp.S;
    if (!S || !S.on) return false;
    return S.x >= DOCK.x0 && S.x <= DOCK.x1 && S.z >= DOCK.z0 && S.z <= DOCK.z1;
  }
  function updateDockBtn() {
    const on = nearStand();
    if (!on) {
      const panel = document.getElementById('qsWishPanel');
      if (panel) panel.classList.remove('on');
    }
  }

  // 碼頭展示水燈裝置：長枱並排擺立體蓮花同方形米紙燈。撳邊盞就揀邊款，行近再開心願框。
  // 場景南向：小地圖「北」喺頂，toM 用細 z 對應畫布頂，minimap camera up=(0,0,-1) ⇒ 北=-Z、南=+Z。
  const STAND = { x: 39.6, z: -16.95, near: 2.8, floor: 0.08 };
  // 展示燈基準：舊展示蓮花闊 0.25；用戶要再大三分之二 ⇒ 0.25 * 5/3。
  const SHOW_LOTUS_W0 = 0.25;
  const SHOW_SCALE_MUL = 5 / 3;
  const SHOW_LOTUS_W = SHOW_LOTUS_W0 * SHOW_SCALE_MUL; // ≈0.4167
  // 河面立體蓮花葉直徑約 1.28，用呢個做縮放基準
  const RIVER_LOTUS_DIAM = 1.28;
  const SHOW_MODEL_SCALE = SHOW_LOTUS_W / RIVER_LOTUS_DIAM;
  const TABLE_TOP_W = 0.60 * 2; // 長一倍，兩盞並排
  const TABLE_TOP_D = 0.43;
  let standRoot = null;
  let standTaps = 0;
  let selectedShape = 'lotus';
  function shapeLabel(shape) {
    return shape === 'square' ? '方形水燈' : '蓮花水燈';
  }
  function syncWishPickUI() {
    const el = document.getElementById('qsWishPickLabel');
    if (el) el.textContent = shapeLabel(selectedShape);
  }
  function nearStand() {
    const S = window.__xp && window.__xp.S;
    if (!S || !S.on || !standRoot) return false;
    return Math.hypot(S.x - STAND.x, S.z - STAND.z) <= STAND.near;
  }
  function openWishPanel(shape) {
    if (!nearStand()) return false;
    if (shape === 'lotus' || shape === 'square') selectedShape = shape;
    const panel = document.getElementById('qsWishPanel');
    const input = document.getElementById('qsWishInput');
    if (!panel || !input) return false;
    syncWishPickUI();
    panel.classList.add('on');
    input.value = '';
    setTimeout(() => input.focus(), 50);
    return true;
  }
  function makePixelGlowTex(T) {
    const glowCanvas = document.createElement('canvas');
    const GN = 21;
    glowCanvas.width = GN; glowCanvas.height = GN;
    const gctx = glowCanvas.getContext('2d');
    const gcx = (GN - 1) / 2;
    for (let gy = 0; gy < GN; gy++) {
      for (let gx = 0; gx < GN; gx++) {
        const d = Math.hypot(gx - gcx, gy - gcx);
        let col = null;
        if (d < 2.2) col = 'rgba(255, 248, 206, 0.92)';
        else if (d < 4.1) col = 'rgba(255, 226, 120, 0.78)';
        else if (d < 6.0) col = 'rgba(255, 196, 64, 0.58)';
        else if (d < 7.8) col = 'rgba(255, 168, 42, 0.36)';
        else if (d < 9.3) col = 'rgba(255, 146, 32, 0.18)';
        if (!col) continue;
        gctx.fillStyle = col;
        gctx.fillRect(gx, gy, 1, 1);
      }
    }
    const tex = new T.CanvasTexture(glowCanvas);
    tex.magFilter = T.NearestFilter;
    tex.minFilter = T.NearestFilter;
    tex.generateMipmaps = false;
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }
  function buildShowLotus3D(T, glowTex) {
    const pivot = new T.Group();
    pivot.name = 'standLotus3D';
    pivot.userData.standShape = 'lotus';
    const petalShape = new T.Shape();
    petalShape.moveTo(0, 0);
    petalShape.bezierCurveTo(0.16, 0.08, 0.18, 0.42, 0.0, 0.62);
    petalShape.bezierCurveTo(-0.18, 0.42, -0.16, 0.08, 0, 0);
    const petalGeo = new T.ExtrudeGeometry(petalShape, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 1, curveSegments: 8 });
    const pp = petalGeo.attributes.position;
    for (let i = 0; i < pp.count; i++) {
      const y = pp.getY(i);
      const t = Math.max(0, Math.min(1, y / 0.62));
      pp.setZ(i, pp.getZ(i) + Math.sin(t * Math.PI) * 0.06 - t * t * 0.02);
    }
    pp.needsUpdate = true;
    petalGeo.computeVertexNormals();
    const addRing = (count, scale, radius, tilt, y0, color, phase) => {
      for (let i = 0; i < count; i++) {
        const a = phase + i / count * Math.PI * 2;
        const holder = new T.Group();
        holder.rotation.y = a;
        const petal = new T.Mesh(petalGeo, new T.MeshLambertMaterial({ color, side: T.DoubleSide }));
        petal.userData.standShape = 'lotus';
        petal.scale.setScalar(scale);
        petal.position.set(0, y0, radius);
        petal.rotation.x = tilt;
        holder.add(petal);
        pivot.add(holder);
      }
    };
    const leaf = new T.Mesh(
      new T.CylinderGeometry(0.64, 0.60, 0.10, 32),
      [
        new T.MeshLambertMaterial({ color: 0x3d6122 }),
        new T.MeshLambertMaterial({ color: 0x6e9238 }),
        new T.MeshLambertMaterial({ color: 0x2c4a18 })
      ]
    );
    leaf.position.y = 0.05;
    leaf.userData.standShape = 'lotus';
    pivot.add(leaf);
    addRing(8, 1.05, 0.28, 0.95, 0.10, 0xd85a88, 0.15);
    addRing(8, 0.95, 0.18, 0.55, 0.12, 0xee78a2, 0.52);
    addRing(6, 0.70, 0.16, 0.62, 0.13, 0xf7a0bc, 0.05);
    addRing(5, 0.52, 0.13, 0.78, 0.12, 0xffc2d4, 0.35);
    const candle = new T.Mesh(new T.CylinderGeometry(0.09, 0.11, 0.07, 16), new T.MeshBasicMaterial({ color: 0xf2b52a }));
    candle.position.y = 0.40;
    candle.userData.standShape = 'lotus';
    pivot.add(candle);
    const candleTop = new T.Mesh(new T.CylinderGeometry(0.07, 0.085, 0.025, 16), new T.MeshBasicMaterial({ color: 0xffd978 }));
    candleTop.position.y = 0.445;
    candleTop.userData.standShape = 'lotus';
    pivot.add(candleTop);
    const flame = new T.Mesh(new T.ConeGeometry(0.038, 0.16, 10), new T.MeshBasicMaterial({ color: 0xfff4b0 }));
    flame.position.y = 0.54;
    flame.userData.standShape = 'lotus';
    pivot.add(flame);
    const flameCore = new T.Mesh(new T.ConeGeometry(0.018, 0.09, 8), new T.MeshBasicMaterial({ color: 0xfffbe8 }));
    flameCore.position.y = 0.525;
    flameCore.userData.standShape = 'lotus';
    pivot.add(flameCore);
    const lotusGlow = new T.Sprite(new T.SpriteMaterial({
      map: glowTex, transparent: true, opacity: 0.9,
      depthWrite: false, blending: T.AdditiveBlending
    }));
    lotusGlow.scale.set(0.46, 0.50, 1);
    lotusGlow.position.set(0, 0.50, 0.02);
    lotusGlow.renderOrder = 8;
    lotusGlow.userData.standShape = 'lotus';
    pivot.add(lotusGlow);
    // 願平安標籤
    const textCanvas = document.createElement('canvas');
    textCanvas.width = 256; textCanvas.height = 80;
    const tctx = textCanvas.getContext('2d');
    tctx.clearRect(0, 0, 256, 80);
    tctx.textAlign = 'center';
    tctx.textBaseline = 'middle';
    tctx.font = '700 36px "Noto Sans CJK TC","Noto Sans CJK HK","PingFang HK","Microsoft JhengHei",sans-serif';
    tctx.lineJoin = 'round';
    tctx.lineWidth = 6;
    tctx.strokeStyle = 'rgba(12,28,12,0.95)';
    tctx.fillStyle = '#fff8e6';
    tctx.strokeText('願平安', 128, 42);
    tctx.fillText('願平安', 128, 42);
    const textTex = new T.CanvasTexture(textCanvas);
    textTex.magFilter = T.NearestFilter;
    textTex.minFilter = T.NearestFilter;
    textTex.generateMipmaps = false;
    textTex.colorSpace = T.SRGBColorSpace;
    const label = new T.Mesh(
      new T.PlaneGeometry(0.9, 0.28),
      new T.MeshBasicMaterial({ map: textTex, transparent: true, depthWrite: false, side: T.DoubleSide })
    );
    label.position.set(0, 0.12, 0.55);
    label.userData.standShape = 'lotus';
    pivot.add(label);
    pivot.scale.setScalar(SHOW_MODEL_SCALE);
    return pivot;
  }
  function buildShowSquare3D(T, glowTex) {
    const grp = new T.Group();
    grp.name = 'standSquare3D';
    grp.userData.standShape = 'square';
    const mat = (color) => new T.MeshBasicMaterial({ color });
    const box = (w, h, d, color, x, y, z) => {
      const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(color));
      m.position.set(x, y, z);
      m.userData.standShape = 'square';
      grp.add(m);
      return m;
    };
    const base = new T.Mesh(new T.BoxGeometry(1.05, 0.07, 1.05), mat(0x6b8f3a));
    base.position.y = 0.035;
    base.userData.standShape = 'square';
    grp.add(base);
    const top = new T.Mesh(new T.BoxGeometry(0.92, 0.03, 0.92), mat(0x87a84a));
    top.position.y = 0.08;
    top.userData.standShape = 'square';
    grp.add(top);
    const rimC = 0x4e7028;
    box(1.08, 0.05, 0.08, rimC, 0, 0.09, 0.50);
    box(1.08, 0.05, 0.08, rimC, 0, 0.09, -0.50);
    box(0.08, 0.05, 1.08, rimC, 0.50, 0.09, 0);
    box(0.08, 0.05, 1.08, rimC, -0.50, 0.09, 0);
    const flower = (x, z, c) => {
      box(0.16, 0.05, 0.16, c, x, 0.12, z);
      box(0.08, 0.04, 0.08, 0xf2d27a, x, 0.16, z);
    };
    flower(0.32, 0.32, 0xe36a96);
    flower(-0.32, 0.32, 0xf07aa4);
    flower(0.32, -0.32, 0xd85a88);
    flower(-0.32, -0.32, 0xe878a0);
    const candleScale = 5;
    const paperCanvas = document.createElement('canvas');
    paperCanvas.width = 64;
    paperCanvas.height = 64;
    const pctx = paperCanvas.getContext('2d');
    pctx.fillStyle = '#f6c56a';
    pctx.fillRect(0, 0, 64, 64);
    const warm = pctx.createRadialGradient(32, 36, 2, 32, 34, 30);
    warm.addColorStop(0, 'rgba(255, 140, 28, 1)');
    warm.addColorStop(0.42, 'rgba(255, 168, 48, 0.95)');
    warm.addColorStop(0.78, 'rgba(255, 196, 80, 0.62)');
    warm.addColorStop(1, 'rgba(255, 214, 120, 0.22)');
    pctx.fillStyle = warm;
    pctx.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 90; i++) {
      const x = (i * 17) % 64;
      const y = (i * 29) % 64;
      pctx.strokeStyle = i % 3 === 0 ? 'rgba(196,176,140,0.35)' : 'rgba(255,250,240,0.45)';
      pctx.beginPath();
      pctx.moveTo(x, y);
      pctx.lineTo(x + 6 + (i % 5), y + ((i % 4) - 1));
      pctx.stroke();
    }
    const paperTex = new T.CanvasTexture(paperCanvas);
    paperTex.magFilter = T.NearestFilter;
    paperTex.minFilter = T.NearestFilter;
    const paperOpt = (color) => new T.MeshBasicMaterial({
      map: paperTex, color, transparent: true, opacity: 0.58, depthWrite: false
    });
    const candleMats = [
      paperOpt(0xf0c878), paperOpt(0xf3d08a), paperOpt(0xf6dc9a),
      paperOpt(0xe0b45e), paperOpt(0xf4d28c), paperOpt(0xecc47a)
    ];
    const candleH = 0.22 * candleScale / 2;
    const candleW = 0.12 * candleScale;
    const inner = new T.Mesh(
      new T.BoxGeometry(candleW * 0.28, candleH * 0.62, candleW * 0.28),
      new T.MeshBasicMaterial({ color: 0xfff3b0 })
    );
    inner.position.y = 0.09 + candleH * 0.34;
    inner.renderOrder = 2;
    inner.userData.standShape = 'square';
    grp.add(inner);
    const innerFlame = new T.Mesh(
      new T.BoxGeometry(candleW * 0.10, candleH * 0.18, candleW * 0.10),
      new T.MeshBasicMaterial({ color: 0xffffff })
    );
    innerFlame.position.y = 0.09 + candleH * 0.72;
    innerFlame.renderOrder = 2;
    innerFlame.userData.standShape = 'square';
    grp.add(innerFlame);
    const innerGlow = new T.Sprite(new T.SpriteMaterial({
      map: glowTex, color: 0xff9a2e, transparent: true, opacity: 1,
      depthWrite: false, depthTest: false, blending: T.AdditiveBlending
    }));
    innerGlow.scale.set(candleW * 0.86, candleH * 0.88, 1);
    innerGlow.position.set(0, 0.09 + candleH * 0.48, 0);
    innerGlow.renderOrder = 6;
    innerGlow.userData.standShape = 'square';
    grp.add(innerGlow);
    const candle = new T.Mesh(new T.BoxGeometry(candleW, candleH, candleW), candleMats);
    candle.position.y = 0.09 + candleH / 2;
    candle.renderOrder = 4;
    candle.userData.standShape = 'square';
    grp.add(candle);
    const wishCanvas = document.createElement('canvas');
    wishCanvas.width = 128; wishCanvas.height = 40;
    const wctx = wishCanvas.getContext('2d');
    wctx.clearRect(0, 0, 128, 40);
    wctx.textAlign = 'center';
    wctx.textBaseline = 'middle';
    wctx.font = '700 26px "Noto Sans CJK TC","Noto Sans CJK HK","PingFang HK",sans-serif';
    wctx.lineWidth = 5;
    wctx.strokeStyle = 'rgba(12,28,12,0.95)';
    wctx.fillStyle = '#fff8e6';
    wctx.strokeText('願平安', 64, 20);
    wctx.fillText('願平安', 64, 20);
    const wishTex = new T.CanvasTexture(wishCanvas);
    wishTex.magFilter = T.NearestFilter;
    wishTex.minFilter = T.NearestFilter;
    wishTex.generateMipmaps = false;
    wishTex.colorSpace = T.SRGBColorSpace;
    const label = new T.Mesh(
      new T.PlaneGeometry(0.62, 0.20),
      new T.MeshBasicMaterial({ map: wishTex, transparent: true, depthWrite: false, side: T.DoubleSide })
    );
    label.rotation.x = -Math.PI / 2;
    label.position.set(0, 0.105, 0.30);
    label.renderOrder = 14;
    label.userData.standShape = 'square';
    grp.add(label);
    grp.scale.setScalar(SHOW_MODEL_SCALE);
    return grp;
  }
  function buildStand(T, scene, img) {
    if (standRoot) return standRoot;
    const grp = new T.Group();
    grp.name = 'wishLanternStand';
    grp.userData.noCollide = true; // 展示位要行得過
    const woodSide = new T.MeshLambertMaterial({ color: 0x6b3f22 });
    const woodTop = new T.MeshLambertMaterial({ color: 0xa9683a });
    const woodDark = new T.MeshLambertMaterial({ color: 0x4a2a16 });
    const woodDarkTop = new T.MeshLambertMaterial({ color: 0x6a3f22 });
    const gold = new T.MeshLambertMaterial({ color: 0xd9a441 });
    const goldSide = new T.MeshLambertMaterial({ color: 0xa87a28 });
    const boxMats = (side, top) => [side, side, top, side, side, side];
    const add = (geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.userData.noCollide = true; grp.add(m); return m; };
    // 底座加長
    add(new T.BoxGeometry(TABLE_TOP_W + 0.025, 0.06, TABLE_TOP_D + 0.045), boxMats(woodDark, woodDarkTop), 0, 0.03, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      add(new T.BoxGeometry(0.07, 0.21, 0.07), boxMats(woodSide, woodTop), sx * (TABLE_TOP_W * 0.38), 0.06 + 0.105, sz * 0.12);
    }
    add(new T.BoxGeometry(TABLE_TOP_W * 0.73, 0.025, TABLE_TOP_D * 0.74), boxMats(woodDark, woodDarkTop), 0, 0.14, 0);
    add(new T.BoxGeometry(TABLE_TOP_W, 0.05, TABLE_TOP_D), boxMats(woodSide, woodTop), 0, 0.295, 0);
    add(new T.BoxGeometry(TABLE_TOP_W + 0.01, 0.012, TABLE_TOP_D + 0.01), boxMats(goldSide, gold), 0, 0.326, 0);
    const topY = 0.332;
    const glowTex = makePixelGlowTex(T);
    const lotus = buildShowLotus3D(T, glowTex);
    lotus.position.set(-TABLE_TOP_W * 0.22, topY, 0);
    lotus.rotation.y = 20 * Math.PI / 180;
    grp.add(lotus);
    const square = buildShowSquare3D(T, glowTex);
    square.position.set(TABLE_TOP_W * 0.22, topY, 0);
    square.rotation.y = -15 * Math.PI / 180;
    grp.add(square);
    // 各盞獨立撳掣盒
    const mkHit = (shape, x) => {
      const hit = new T.Mesh(
        new T.BoxGeometry(TABLE_TOP_W * 0.48, 1.15, 0.85),
        new T.MeshBasicMaterial({ visible: false })
      );
      hit.position.set(x, 0.55, 0);
      hit.name = shape === 'lotus' ? 'wishStandHitLotus' : 'wishStandHitSquare';
      hit.userData.standShape = shape;
      hit.userData.noCollide = true;
      grp.add(hit);
      return hit;
    };
    const hitLotus = mkHit('lotus', -TABLE_TOP_W * 0.22);
    const hitSquare = mkHit('square', TABLE_TOP_W * 0.22);
    // 兼容舊邏輯：成個枱都有一個大 hit
    const hit = new T.Mesh(
      new T.BoxGeometry(TABLE_TOP_W + 0.3, 1.0, 0.85),
      new T.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.5;
    hit.name = 'wishLanternStandHit';
    hit.userData.noCollide = true;
    grp.add(hit);
    grp.userData.lotus = lotus;
    grp.userData.square = square;
    grp.userData.hit = hit;
    grp.userData.hitLotus = hitLotus;
    grp.userData.hitSquare = hitSquare;
    grp.userData.dims = {
      lotusW: SHOW_LOTUS_W,
      lotusW0: SHOW_LOTUS_W0,
      scaleMul: SHOW_SCALE_MUL,
      modelScale: SHOW_MODEL_SCALE,
      topW: TABLE_TOP_W,
      topD: TABLE_TOP_D,
      topThick: 0.05
    };
    grp.position.set(STAND.x, STAND.floor, STAND.z);
    // 場景碰撞只睇網格同直接父層。展示蓮花同方燈係巢狀，逐件標成行得過。
    grp.traverse((o) => { o.userData.noCollide = true; });
    scene.add(grp);
    standRoot = grp;
    bindStandTap();
    return grp;
  }
  function shapeFromStandHit(obj) {
    for (let q = obj; q; q = q.parent) {
      if (q.userData && (q.userData.standShape === 'lotus' || q.userData.standShape === 'square')) {
        return q.userData.standShape;
      }
      if (q === standRoot) break;
    }
    return null;
  }
  function tapHitsStand(cx, cy) {
    if (!standRoot || !window.__S || !window.__S.cam) return null;
    const T = window.__S.THREE;
    const cam = window.__S.cam;
    const cv = (window.__S.renderer && window.__S.renderer.domElement) || document.querySelector('canvas');
    if (!cv) return null;
    const r = cv.getBoundingClientRect();
    const ndc = new T.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    cam.updateMatrixWorld();
    standRoot.updateMatrixWorld(true);
    const ray = new T.Raycaster();
    ray.setFromCamera(ndc, cam);
    const hits = ray.intersectObject(standRoot, true);
    if (!hits.length) return null;
    let shapeHit = null;
    let shapeDist = Infinity;
    for (const h of hits) {
      const sh = shapeFromStandHit(h.object);
      if (sh && h.distance < shapeDist) { shapeHit = sh; shapeDist = h.distance; }
    }
    const first = hits[0].distance;
    const sceneHits = ray.intersectObject(window.__S.scene, true);
    let blocked = false;
    for (const sh of sceneHits) {
      if (sh.distance >= first - 0.01) break;
      const o = sh.object;
      if (!o.visible || o === standRoot) continue;
      let inStand = false;
      for (let q = o; q; q = q.parent) if (q === standRoot) inStand = true;
      if (inStand) continue;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!m || m.visible === false) continue;
      if (m.transparent && (m.opacity == null ? 1 : m.opacity) < 0.6) continue;
      if (o.isSprite) continue;
      if (nearStand() && shapeHit && sh.distance > shapeDist - 0.35) continue;
      blocked = true;
      break;
    }
    if (blocked && !shapeHit) return null;
    if (blocked && shapeHit && !nearStand()) return null;
    if (shapeHit) return shapeHit;
    return selectedShape || 'lotus';
  }
  let tapBound = false;
  function bindStandTap() {
    if (tapBound) return;
    tapBound = true;
    let down = null;
    window.addEventListener('pointerdown', (e) => {
      down = { x: e.clientX, y: e.clientY, id: e.pointerId, t: performance.now() };
    }, true);
    window.addEventListener('pointercancel', () => { down = null; }, true);
    window.addEventListener('pointerup', (e) => {
      if (!down || down.id !== e.pointerId) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const dt = performance.now() - down.t;
      down = null;
      if (moved > 14 || dt > 700) return;
      const tg = e.target;
      if (tg && tg.closest && tg.closest('button, input, #qsWishPanel, a, #xpJoy')) return;
      const panel = document.getElementById('qsWishPanel');
      if (panel && panel.classList.contains('on')) return;
      const shape = tapHitsStand(e.clientX, e.clientY);
      if (!shape) return;
      standTaps++;
      openWishPanel(shape);
    }, true);
  }

  // 物理：燈半徑（蓮花闊 1.15，半徑約 0.55）
  const LR = 0.55;
  // 飄出時間倍數：1.5 = 慢一半時間多五成
  const SPREAD_SLOW = 1.5;
  // 船身尺寸（場景：長 R、闊 1.5），[半長, 半闊]
  const BOAT_DIMS = [[4.5, 0.8], [5.5, 0.8], [4.0, 0.8]];

  const TILT = 22 * Math.PI / 180; // 微傾：由垂直向後傾 22 度

  function makeRippleTex(T) {
    // 開羅像素：一格格嘅同心圓水紋，外圈更淡，唔用平滑抗鋸齒曲線
    const N = 64;
    const c = document.createElement('canvas');
    c.width = N; c.height = N;
    const x = c.getContext('2d');
    const cx = (N - 1) / 2, cy = (N - 1) / 2;
    const rings = [
      { r: 10, w: 1, a: 0.55 },
      { r: 18, w: 1, a: 0.40 },
      { r: 26, w: 1, a: 0.26 },
      { r: 32, w: 1, a: 0.14 },
    ];
    for (let y = 0; y < N; y++) {
      for (let xx = 0; xx < N; xx++) {
        const dq = Math.round(Math.hypot(xx - cx, y - cy));
        let best = 0;
        for (const ring of rings) {
          const dist = Math.abs(dq - ring.r);
          if (dist <= ring.w) {
            const fall = dist === 0 ? 1 : 0.4;
            best = Math.max(best, ring.a * fall);
          }
        }
        if (best <= 0.01) continue;
        // 柔和青灰水色，夠睇又唔刺眼白
        x.fillStyle = 'rgba(232, 238, 232,' + best.toFixed(3) + ')';
        x.fillRect(xx, y, 1, 1);
      }
    }
    const t = new T.CanvasTexture(c);
    t.magFilter = T.NearestFilter;
    t.minFilter = T.NearestFilter;
    t.generateMipmaps = false;
    t.colorSpace = T.SRGBColorSpace;
    return t;
  }

  function makeReflectionCanvas(src) {
    const c = document.createElement('canvas');
    c.width = src.width; c.height = src.height;
    const ctx = c.getContext('2d');
    ctx.translate(0, c.height);
    ctx.scale(1, -1);
    ctx.drawImage(src, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const img = ctx.getImageData(0, 0, c.width, c.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 8) continue;
      d[i + 3] = Math.round(d[i + 3] * 0.42);
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  function drawWishOnBase(baseImg, text, shape) {
    // 將細像素圖放大再寫字，保持 nearest，字先睇得清
    const SCALE = 3;
    const c = document.createElement('canvas');
    c.width = baseImg.width * SCALE;
    c.height = baseImg.height * SCALE;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(baseImg, 0, 0, c.width, c.height);
    const raw = String(text || '').trim().slice(0, 12);
    if (!raw) {
      c.dataset.shape = shape || 'lotus';
      return c;
    }
    const tx = c.width * 0.5;
    // 蓮花字寫喺葉面；方燈字寫喺燈身中下
    const ty = c.height * (shape === 'square' ? 0.58 : 0.70);
    const maxW = c.width * (shape === 'square' ? 0.58 : 0.62);
    let fontSize = Math.max(14, Math.floor(c.height * (shape === 'square' ? 0.12 : 0.125)));
    const fontFamily = '"Noto Sans CJK TC","Noto Sans CJK HK","Noto Sans CJK SC","Noto Sans TC","PingFang HK","Microsoft JhengHei",sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 16; i++) {
      ctx.font = '700 ' + fontSize + 'px ' + fontFamily;
      if (ctx.measureText(raw).width <= maxW) break;
      fontSize -= 1;
    }
    const w = ctx.measureText(raw).width;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.lineWidth = Math.max(3, Math.round(fontSize * 0.26));
    ctx.strokeStyle = 'rgba(12,28,12,0.95)';
    ctx.fillStyle = '#fff8e6';
    ctx.strokeText(raw, tx, ty);
    ctx.fillText(raw, tx, ty);
    c.dataset.wishW = String(Math.round(w));
    c.dataset.fontSize = String(fontSize);
    c.dataset.shape = shape || 'lotus';
    return c;
  }

  async function ensureWishFont() {
    if (window.__wishFontReady) return window.__wishFontReady;
    window.__wishFontReady = (async () => {
      const families = ['Noto Sans CJK TC', 'Noto Sans CJK HK', 'Noto Sans CJK SC', 'Noto Sans TC'];
      if (document.fonts && document.fonts.load) {
        for (const f of families) {
          try { await document.fonts.load('700 32px "' + f + '"'); } catch (e) {}
          try { await document.fonts.load('32px "' + f + '"'); } catch (e) {}
        }
        try { await document.fonts.ready; } catch (e) {}
      }
      const c = document.createElement('canvas');
      const x = c.getContext('2d');
      x.font = '700 32px "Noto Sans CJK TC","Noto Sans CJK HK",sans-serif';
      const w = x.measureText('願家人平安').width;
      return { w, ok: w > 60 };
    })();
    return window.__wishFontReady;
  }

  const api = {
    ready: false,
    max: MAX,
    items: [],
    baseImg: null,
    shadowTex: null,
    root: null,
    fontInfo: null,
    _boot: null,
    async init() {
      if (this.ready) return this;
      if (this._boot) return this._boot;
      this._boot = (async () => {
        const waitReady = () => new Promise((res) => {
          const t0 = performance.now();
          const tick = () => {
            if (window.__S && window.__S.THREE && window.__S.scene && window.__ready) return res(true);
            if (performance.now() - t0 > 180000) return res(false);
            requestAnimationFrame(tick);
          };
          tick();
        });
        const ok = await waitReady();
        if (!ok) throw new Error('scene not ready');
        const T = window.__S.THREE;
        const scene = window.__S.scene;
        this.root = new T.Group();
        this.root.name = 'wishLanterns';
        scene.add(this.root);
        this.shadowTex = makeShadowTex(T);
        this.glowTex = makeGlowTex(T);
        this.rippleTex = makeRippleTex(T);
        this.fontInfo = await ensureWishFont();
        const loadImg = (url) => new Promise((res, rej) => {
          const im = new Image();
          im.crossOrigin = 'anonymous';
          im.onload = () => res(im);
          im.onerror = rej;
          im.src = url + '?v=' + Date.now();
        });
        this.baseLotus = await loadImg(TEX_LOTUS);
        this.baseLotusFront = await loadImg(TEX_LOTUS_FRONT);
        this.baseSquare = await loadImg(TEX_SQUARE);
        this.baseImg = this.baseLotus;
        this._shapeIdx = 0;
        ensureUI();
        buildStand(T, scene, this.baseLotus);
        if (!Array.isArray(window.__tick)) window.__tick = [];
        window.__tick.push(() => this._tick());
        this.ready = true;
        return this;
      })();
      return this._boot;
    },
    _spawnPos() {
      // 由碼頭出發，之後向南（+Z）飄
      const x = STAND.x + 1.2 + (Math.random() - 0.5) * 1.4;
      const z = -14.2 + (Math.random() - 0.5) * 0.8;
      return { x, z, fromBoat: false };
    },
    release(text, opts) {
      if (!this.ready) return null;
      const T = window.__S.THREE;
      while (this.items.length >= MAX) this._removeOldest();
      const forceShape = opts && opts.shape;
      const shape = forceShape === 'lotus' || forceShape === 'square'
        ? forceShape
        : (selectedShape === 'square' ? 'square' : 'lotus');
      const grp = new T.Group();
      const WW = shape === 'square' ? 1.25 : 1.55;

      const mat = (color) => new T.MeshBasicMaterial({ color });
      const box = (w, h, d, color, x, y, z, ry, rx) => {
        const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(color));
        m.position.set(x, y, z);
        if (ry) m.rotation.y = ry;
        if (rx) m.rotation.x = rx;
        grp.add(m);
        return m;
      };

      // 3D 水燈：唔再用側視圖貼喺直立長方形平面。
      // lotus.png 雖然邊角透明，但花後面有一大塊不透明深色底，輪廓係圓頂；
      // square.png 成張都係不透明長方形（連天空背景）。直立之後就變成一幅長方形圖。
      // 改為用矮身立體：蓮花瓣一圈圈向外攤開，坐喺水面，唔加高底座。
      let tex = null, spr = null, sh = null, glow = null, lean = null, pivot = null, refl = null, reflTex = null, h = 0.4;
      let lotusWishW = '', lotusFont = '';
      if (shape === 'lotus') {
        // 還原之前做好嘅第一款正面粉紅蓮花：花坐喺圓形綠葉，微傾，面向鏡頭。
        // 唔再用 lotus.png 直立長方形，亦唔加綠色八角座。
        const baseImg = this.baseLotusFront || this.baseLotus;
        const canvas = document.createElement('canvas');
        canvas.width = baseImg.width;
        canvas.height = baseImg.height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(baseImg, 0, 0);
        const raw = String(text || '').trim().slice(0, 12) || '願平安';
        const tx = canvas.width * 0.5;
        const ty = canvas.height * 0.76;
        const maxW = canvas.width * 0.62;
        let fontSize = Math.floor(canvas.height * 0.115); // 字位唔搬，只加大到接近參考圖
        const fontFamily = '"Noto Sans CJK TC","Noto Sans CJK HK","Noto Sans CJK SC","Noto Sans TC","PingFang HK","Microsoft JhengHei",sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 10; i++) {
          ctx.font = '700 ' + fontSize + 'px ' + fontFamily;
          if (ctx.measureText(raw).width <= maxW) break;
          fontSize -= 2;
        }
        ctx.lineJoin = 'round';
        ctx.miterLimit = 2;
        ctx.lineWidth = Math.max(5, Math.round(fontSize * 0.22));
        ctx.strokeStyle = 'rgba(12,28,12,0.95)';
        ctx.fillStyle = '#fff8e6';
        ctx.strokeText(raw, tx, ty);
        ctx.fillText(raw, tx, ty);
        lotusWishW = String(Math.round(ctx.measureText(raw).width));
        lotusFont = String(fontSize);
        tex = new T.CanvasTexture(canvas);
        tex.magFilter = T.NearestFilter;
        tex.minFilter = T.NearestFilter;
        tex.generateMipmaps = false;
        tex.colorSpace = T.SRGBColorSpace;
        const asp = canvas.width / canvas.height;
        h = W / asp;
        pivot = new T.Group();
        lean = new T.Group();
        lean.rotation.x = TILT;
        pivot.add(lean);
        spr = new T.Mesh(
          new T.PlaneGeometry(1, 1),
          new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, alphaTest: 0.02, side: T.DoubleSide })
        );
        spr.scale.set(W, h, 1);
        spr.position.y = h * (0.5 - 0.012);
        spr.renderOrder = 12;
        spr.visible = false;
        lean.add(spr);
        grp.add(pivot);

        // 立體粉紅蓮花：每片花瓣有厚度同弧度，向上兜開，坐喺厚身圓葉。願平安仍放喺葉前面。
        const petalShape = new T.Shape();
        petalShape.moveTo(0, 0);
        petalShape.bezierCurveTo(0.16, 0.08, 0.18, 0.42, 0.0, 0.62);
        petalShape.bezierCurveTo(-0.18, 0.42, -0.16, 0.08, 0, 0);
        const petalGeo = new T.ExtrudeGeometry(petalShape, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 1, curveSegments: 8 });
        const pp = petalGeo.attributes.position;
        for (let i = 0; i < pp.count; i++) {
          const y = pp.getY(i);
          const t = Math.max(0, Math.min(1, y / 0.62));
          pp.setZ(i, pp.getZ(i) + Math.sin(t * Math.PI) * 0.06 - t * t * 0.02);
        }
        pp.needsUpdate = true;
        petalGeo.computeVertexNormals();

        const addRing = (count, scale, radius, tilt, y0, color, phase) => {
          for (let i = 0; i < count; i++) {
            const a = phase + i / count * Math.PI * 2;
            const holder = new T.Group();
            holder.rotation.y = a;
            const petal = new T.Mesh(petalGeo, new T.MeshLambertMaterial({ color, side: T.DoubleSide }));
            petal.scale.setScalar(scale);
            petal.position.set(0, y0, radius);
            petal.rotation.x = tilt;
            holder.add(petal);
            pivot.add(holder);
          }
        };
        const leaf = new T.Mesh(
          new T.CylinderGeometry(0.64, 0.60, 0.10, 32),
          [
            new T.MeshLambertMaterial({ color: 0x3d6122 }),
            new T.MeshLambertMaterial({ color: 0x6e9238 }),
            new T.MeshLambertMaterial({ color: 0x2c4a18 })
          ]
        );
        leaf.position.y = 0.05;
        grp.add(leaf);
        addRing(8, 1.05, 0.28, 0.95, 0.10, 0xd85a88, 0.15);
        addRing(8, 0.95, 0.18, 0.55, 0.12, 0xee78a2, 0.52);
        addRing(6, 0.70, 0.16, 0.62, 0.13, 0xf7a0bc, 0.05);
        addRing(5, 0.52, 0.13, 0.78, 0.12, 0xffc2d4, 0.35);
        // 花心燭光：黃色燭座、火焰，同暖光，坐喺打開咗嘅花心
        const candle = new T.Mesh(new T.CylinderGeometry(0.09, 0.11, 0.07, 16), new T.MeshBasicMaterial({ color: 0xf2b52a }));
        candle.position.y = 0.40;
        pivot.add(candle);
        const candleTop = new T.Mesh(new T.CylinderGeometry(0.07, 0.085, 0.025, 16), new T.MeshBasicMaterial({ color: 0xffd978 }));
        candleTop.position.y = 0.445;
        pivot.add(candleTop);
        const flame = new T.Mesh(new T.ConeGeometry(0.038, 0.16, 10), new T.MeshBasicMaterial({ color: 0xfff4b0 }));
        flame.position.y = 0.54;
        pivot.add(flame);
        const flameCore = new T.Mesh(new T.ConeGeometry(0.018, 0.09, 8), new T.MeshBasicMaterial({ color: 0xfffbe8 }));
        flameCore.position.y = 0.525;
        pivot.add(flameCore);
        const glowCanvas = document.createElement('canvas');
        const GN = 21;
        glowCanvas.width = GN; glowCanvas.height = GN;
        const gctx = glowCanvas.getContext('2d');
        const gcx = (GN - 1) / 2;
        for (let gy = 0; gy < GN; gy++) {
          for (let gx = 0; gx < GN; gx++) {
            const d = Math.hypot(gx - gcx, gy - gcx);
            let col = null;
            if (d < 2.2) col = 'rgba(255, 248, 206, 0.92)';
            else if (d < 4.1) col = 'rgba(255, 226, 120, 0.78)';
            else if (d < 6.0) col = 'rgba(255, 196, 64, 0.58)';
            else if (d < 7.8) col = 'rgba(255, 168, 42, 0.36)';
            else if (d < 9.3) col = 'rgba(255, 146, 32, 0.18)';
            if (!col) continue;
            gctx.fillStyle = col;
            gctx.fillRect(gx, gy, 1, 1);
          }
        }
        const lotusGlowTex = new T.CanvasTexture(glowCanvas);
        lotusGlowTex.magFilter = T.NearestFilter;
        lotusGlowTex.minFilter = T.NearestFilter;
        lotusGlowTex.generateMipmaps = false;
        lotusGlowTex.colorSpace = T.SRGBColorSpace;
        const lotusGlow = new T.Sprite(new T.SpriteMaterial({
          map: lotusGlowTex, transparent: true, opacity: 0.9,
          depthWrite: false, blending: T.AdditiveBlending
        }));
        lotusGlow.scale.set(0.46, 0.50, 1);
        lotusGlow.position.set(0, 0.50, 0.02);
        lotusGlow.renderOrder = 8;
        pivot.add(lotusGlow);

        const textCanvas = document.createElement('canvas');
        textCanvas.width = 256; textCanvas.height = 80;
        const tctx = textCanvas.getContext('2d');
        tctx.clearRect(0, 0, 256, 80);
        tctx.textAlign = 'center';
        tctx.textBaseline = 'middle';
        tctx.font = '700 ' + Math.max(30, fontSize) + 'px ' + fontFamily;
        tctx.lineJoin = 'round';
        tctx.lineWidth = Math.max(5, Math.round(fontSize * 0.22));
        tctx.strokeStyle = 'rgba(12,28,12,0.95)';
        tctx.fillStyle = '#fff8e6';
        tctx.strokeText(raw, 128, 42);
        tctx.fillText(raw, 128, 42);
        const textTex = new T.CanvasTexture(textCanvas);
        textTex.magFilter = T.NearestFilter;
        textTex.minFilter = T.NearestFilter;
        textTex.colorSpace = T.SRGBColorSpace;
        const wishPlane = new T.Mesh(
          new T.PlaneGeometry(0.50, 0.16),
          new T.MeshBasicMaterial({ map: textTex, transparent: true, depthWrite: false, side: T.DoubleSide })
        );
        wishPlane.position.set(0, 0.11, 0.52);
        wishPlane.renderOrder = 16;
        pivot.add(wishPlane);

        const reflCanvas = makeReflectionCanvas(canvas);
        reflTex = new T.CanvasTexture(reflCanvas);
        reflTex.magFilter = T.NearestFilter;
        reflTex.minFilter = T.NearestFilter;
        reflTex.generateMipmaps = false;
        reflTex.colorSpace = T.SRGBColorSpace;
        const reflPivot = new T.Group();
        refl = new T.Mesh(
          new T.PlaneGeometry(1, 1),
          new T.MeshBasicMaterial({ map: reflTex, transparent: true, depthWrite: false, side: T.DoubleSide })
        );
        refl.rotation.x = -Math.PI / 2;
        refl.visible = false; // 參考圖水面冇一大塊攤平蓮花倒影
        refl.scale.set(W, h * 0.85, 1);
        refl.position.set(0, 0.002, h * 0.85 * 0.5 - 0.03);
        refl.renderOrder = 10;
        reflPivot.add(refl);
        grp.add(reflPivot);

        sh = new T.Sprite(new T.SpriteMaterial({
          map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.55
        }));
        sh.scale.set(W * 1.0, W * 0.28, 1);
        sh.center.set(0.5, 0.5);
        sh.position.y = 0.005;
        sh.renderOrder = 11;
        grp.add(sh);

        glow = new T.Sprite(new T.SpriteMaterial({
          map: this.glowTex, transparent: true, depthWrite: false,
          blending: T.NormalBlending, opacity: 0.9
        }));
        glow.scale.set(0.34, 0.34, 1);
        glow.center.set(0.5, 0.5);
        glow.position.set(0.004, 0.761 - 0.012 * h, 0.02);
        glow.visible = false;
        lean.add(glow);
        glow.renderOrder = 13;
      } else {
        // 方燈：矮身正方形蕉葉座，坐喺水面，唔企起嚟
        const base = new T.Mesh(new T.BoxGeometry(1.05, 0.07, 1.05), mat(0x6b8f3a));
        base.position.y = 0.035;
        grp.add(base);
        const top = new T.Mesh(new T.BoxGeometry(0.92, 0.03, 0.92), mat(0x87a84a));
        top.position.y = 0.08;
        grp.add(top);
        // 四邊摺葉，矮，唔好似招牌腳
        const rimC = 0x4e7028;
        box(1.08, 0.05, 0.08, rimC, 0, 0.09, 0.50);
        box(1.08, 0.05, 0.08, rimC, 0, 0.09, -0.50);
        box(0.08, 0.05, 1.08, rimC, 0.50, 0.09, 0);
        box(0.08, 0.05, 1.08, rimC, -0.50, 0.09, 0);
        // 四角小花
        const flower = (x, z, c) => {
          box(0.16, 0.05, 0.16, c, x, 0.12, z);
          box(0.08, 0.04, 0.08, 0xf2d27a, x, 0.16, z);
        };
        flower(0.32, 0.32, 0xe36a96);
        flower(-0.32, 0.32, 0xf07aa4);
        flower(0.32, -0.32, 0xd85a88);
        flower(-0.32, -0.32, 0xe878a0);
        // 黃色蠟燭本身係盒，放大五倍，坐返喺綠色方形盒上面。火光跟住升高，唔改「願平安」。
        const candleScale = 5;
        // 六面用唔同深淺，等支盒形蠟燭睇到側面同頂面，唔好似平面圖
        // 黃色改做米紙色：淺暖米白，加少少纖維紋，六面深淺唔同，仍然睇到盒嘅側面同頂面
        const paperCanvas = document.createElement('canvas');
        paperCanvas.width = 64;
        paperCanvas.height = 64;
        const pctx = paperCanvas.getContext('2d');
        pctx.fillStyle = '#f6c56a';
        pctx.fillRect(0, 0, 64, 64);
        // 米紙面上由入面透出嘅暖光，中間亮、邊位仍係米紙色
        const warm = pctx.createRadialGradient(32, 36, 2, 32, 34, 30);
        warm.addColorStop(0, 'rgba(255, 140, 28, 1)');
        warm.addColorStop(0.42, 'rgba(255, 168, 48, 0.95)');
        warm.addColorStop(0.78, 'rgba(255, 196, 80, 0.62)');
        warm.addColorStop(1, 'rgba(255, 214, 120, 0.22)');
        pctx.fillStyle = warm;
        pctx.fillRect(0, 0, 64, 64);
        for (let i = 0; i < 90; i++) {
          const x = (i * 17) % 64;
          const y = (i * 29) % 64;
          pctx.strokeStyle = i % 3 === 0 ? 'rgba(196,176,140,0.35)' : 'rgba(255,250,240,0.45)';
          pctx.beginPath();
          pctx.moveTo(x, y);
          pctx.lineTo(x + 6 + (i % 5), y + ((i % 4) - 1));
          pctx.stroke();
        }
        const paperTex = new T.CanvasTexture(paperCanvas);
        paperTex.magFilter = T.NearestFilter;
        paperTex.minFilter = T.NearestFilter;
        // 米紙盒半透明，尺寸維持而家呢個盒，入面放蠟燭，光由米紙透出。
        const paperOpt = (color) => new T.MeshBasicMaterial({
          map: paperTex, color, transparent: true, opacity: 0.58, depthWrite: false
        });
        const candleMats = [
          paperOpt(0xf0c878),
          paperOpt(0xf3d08a),
          paperOpt(0xf6dc9a),
          paperOpt(0xe0b45e),
          paperOpt(0xf4d28c),
          paperOpt(0xecc47a)
        ];
        // 高度斬一半，闊同深維持放大五倍。外盒尺寸唔改。
        const candleH = 0.22 * candleScale / 2;
        const candleW = 0.12 * candleScale;
        const inner = new T.Mesh(
          new T.BoxGeometry(candleW * 0.28, candleH * 0.62, candleW * 0.28),
          new T.MeshBasicMaterial({ color: 0xfff3b0 })
        );
        inner.position.y = 0.09 + candleH * 0.34;
        inner.renderOrder = 2;
        grp.add(inner);
        const innerFlame = new T.Mesh(
          new T.BoxGeometry(candleW * 0.10, candleH * 0.18, candleW * 0.10),
          new T.MeshBasicMaterial({ color: 0xffffff })
        );
        innerFlame.position.y = 0.09 + candleH * 0.72;
        innerFlame.renderOrder = 2;
        grp.add(innerFlame);
        const innerGlow = new T.Sprite(new T.SpriteMaterial({
          map: this.glowTex, color: 0xff9a2e, transparent: true, opacity: 1,
          depthWrite: false, depthTest: false, blending: T.AdditiveBlending
        }));
        innerGlow.scale.set(candleW * 0.86, candleH * 0.88, 1);
        innerGlow.position.set(0, 0.09 + candleH * 0.48, 0);
        innerGlow.renderOrder = 6;
        grp.add(innerGlow);
        const innerGlow2 = new T.Sprite(new T.SpriteMaterial({
          map: this.glowTex, color: 0xffb040, transparent: true, opacity: 1,
          depthWrite: false, depthTest: false, blending: T.AdditiveBlending
        }));
        innerGlow2.scale.set(candleW * 0.80, candleH * 0.84, 1);
        innerGlow2.position.set(0, 0.09 + candleH * 0.50, 0);
        innerGlow2.renderOrder = 7;
        grp.add(innerGlow2);
        const candle = new T.Mesh(new T.BoxGeometry(candleW, candleH, candleW), candleMats);
        candle.position.y = 0.09 + candleH / 2;
        candle.renderOrder = 4;
        grp.add(candle);
      }

      // 方燈「願平安」寫喺燈身；蓮花字改寫喺第一款蓮花葉面
      let label = null;
      let wishTex = null;
      if (shape !== 'lotus') {
      const wishCanvas = document.createElement('canvas');
      wishCanvas.width = 128;
      wishCanvas.height = 40;
      const wctx = wishCanvas.getContext('2d');
      wctx.clearRect(0, 0, 128, 40);
      const raw = String(text || '').trim().slice(0, 12) || '願平安';
      const fontFamily = '"Noto Sans CJK TC","Noto Sans CJK HK","Noto Sans TC","Noto Serif CJK TC",sans-serif';
      let fontSize = 26;
      wctx.textAlign = 'center';
      wctx.textBaseline = 'middle';
      for (let i = 0; i < 12; i++) {
        wctx.font = '700 ' + fontSize + 'px ' + fontFamily;
        if (wctx.measureText(raw).width <= 116) break;
        fontSize -= 1;
      }
      wctx.lineJoin = 'round';
      wctx.lineWidth = 4;
      wctx.strokeStyle = 'rgba(18, 40, 16, 0.95)';
      wctx.fillStyle = '#fff8e6';
      wctx.strokeText(raw, 64, 21);
      wctx.fillText(raw, 64, 21);
      wishTex = new T.CanvasTexture(wishCanvas);
      wishTex.magFilter = T.NearestFilter;
      wishTex.minFilter = T.NearestFilter;
      wishTex.generateMipmaps = false;
      wishTex.colorSpace = T.SRGBColorSpace;
      label = new T.Mesh(
        new T.PlaneGeometry(0.62, 0.20),
        new T.MeshBasicMaterial({ map: wishTex, transparent: true, depthWrite: false, side: T.DoubleSide })
      );
      label.rotation.x = -Math.PI / 2;
      label.position.set(0, 0.105, 0.30);
      label.renderOrder = 14;
      grp.add(label);
      }

      const ripple = new T.Mesh(
        new T.PlaneGeometry(1, 1),
        new T.MeshBasicMaterial({ map: this.rippleTex, transparent: true, depthWrite: false, side: T.DoubleSide, opacity: 0.46 })
      );
      ripple.rotation.x = -Math.PI / 2;
      ripple.scale.set(WW * 1.7, WW * 1.7, 1);
      ripple.position.y = 0.012;
      ripple.renderOrder = 9;
      grp.add(ripple);

      const ripple2 = new T.Mesh(
        new T.PlaneGeometry(1, 1),
        new T.MeshBasicMaterial({ map: this.rippleTex, transparent: true, depthWrite: false, side: T.DoubleSide, opacity: 0.26 })
      );
      ripple2.rotation.x = -Math.PI / 2;
      ripple2.scale.set(WW * 2.3, WW * 2.3, 1);
      ripple2.position.y = 0.008;
      ripple2.renderOrder = 8;
      grp.add(ripple2);

      if (shape !== 'lotus') {
        tex = wishTex;
        spr = label;
      }

      const pos = (opts && opts.x != null && opts.z != null)
        ? { x: opts.x, z: opts.z, fromBoat: false }
        : this._spawnPos();
      // 燈身貼水面
      const yaw0 = (Math.random() - 0.5) * 0.6;
      if (pivot) pivot.rotation.y = yaw0;
      grp.position.set(pos.x, Y, pos.z);
      const now = performance.now();
      const stay = !!(opts && opts.x != null && opts.z != null);
      // 南＝+Z（小地圖北在頂／toM／up=(0,0,-1)）。由碼頭向南飄到 SOUTH_END_Z 後淡出。
      const SOUTH_END_Z = 10.0;
      const southSpeed = stay ? 0 : (0.42 + Math.random() * 0.12); // 單位／秒
      const travelZ = Math.max(2, SOUTH_END_Z - pos.z);
      const travelMs = stay ? LIFE_MS : (travelZ / southSpeed) * 1000;
      const life = stay ? LIFE_MS : travelMs + 4500;
      grp.userData = {
        text: String(text || '').trim().slice(0, 12),
        shape,
        born: now,
        life,
        phase: Math.random() * 6.28,
        south: true,
        southSpeed,
        southEndZ: SOUTH_END_Z,
        px: 0,
        pz: 0,
        x0: pos.x,
        z0: pos.z,
        // 指定座標釋放：停喺原位
        stay: stay,
        spreadX: stay ? pos.x : pos.x + (Math.random() - 0.5) * 2.5,
        spreadZ: stay ? pos.z : SOUTH_END_Z,
        spreadMs: stay ? 1 : travelMs,
        slot: stay ? -1 : undefined,
        WW,
        yaw0,
        tex, spr, sh, glow, lean, pivot, ripple, ripple2, refl, reflTex, hh: h,
        wishW: lotusWishW,
        fontSize: lotusFont
      };
      this.root.add(grp);
      this.items.push(grp);
      // 唔再排去預設散佈槽；向南飄。燈互撞同船推開仍由 _physics 處理。
      return { n: this.items.length, text: grp.userData.text, shape, fromBoat: pos.fromBoat, pos: [pos.x, Y, pos.z], wishW: grp.userData.wishW, southEndZ: SOUTH_END_Z, southSpeed };
    },

    _layoutSpread() {
      const slots = SPREAD_SLOTS;
      const used = new Set();
      for (const g of this.items) {
        if (g.userData.slot != null) used.add(g.userData.slot);
      }
      for (const g of this.items) {
        if (g.userData.slot != null) continue;
        let slot = -1;
        for (let i = 0; i < slots.length; i++) {
          if (!used.has(i)) { slot = i; break; }
        }
        if (slot < 0) slot = 0;
        used.add(slot);
        g.userData.slot = slot;
        g.userData.spreadX = slots[slot][0];
        g.userData.spreadZ = slots[slot][1];
      }
    },
    _removeOldest() {
      const g = this.items.shift();
      if (!g) return;
      this.root.remove(g);
      const ud = g.userData || {};
      if (ud.tex) ud.tex.dispose();
      if (ud.spr && ud.spr.material) ud.spr.material.dispose();
      if (ud.sh && ud.sh.material) ud.sh.material.dispose();
      if (ud.glow && ud.glow.material) ud.glow.material.dispose();
    },
    _boats() {
      const bs = (window.__river && window.__river.boats) || [];
      const out = [];
      bs.forEach((b, i) => {
        const dim = BOAT_DIMS[i] || [4.5, 0.8];
        const sideways = Math.abs(Math.sin(b.rotation.y)) > 0.5; // 停泊船轉咗 90 度
        out.push({ x: b.position.x, z: b.position.z, hx: sideways ? dim[0] : dim[1], hz: sideways ? dim[1] : dim[0] });
      });
      return out;
    },
    _physics(dt) {
      const items = this.items;
      const n = items.length;
      const damp = Math.exp(-dt / 2.5);
      for (const g of items) {
        const u = g.userData;
        u.px = (u.px || 0) * damp;
        u.pz = (u.pz || 0) * damp;
        g.position.x += u.px;
        g.position.z += u.pz;
      }
      const boats = this._boats();
      for (let iter = 0; iter < 4; iter++) {
        for (let i = 0; i < n; i++) {
          const a = items[i];
          for (let j = i + 1; j < n; j++) {
            const b = items[j];
            let dx = b.position.x - a.position.x;
            let dz = b.position.z - a.position.z;
            let d = Math.hypot(dx, dz);
            const minD = LR * 2;
            if (d >= minD) continue;
            if (d < 1e-4) { dx = 1; dz = 0; d = 1; }
            const push = (minD - d) / 2 + 0.001;
            const nx = dx / d, nz = dz / d;
            a.position.x -= nx * push; a.position.z -= nz * push;
            b.position.x += nx * push; b.position.z += nz * push;
            a.userData.px -= nx * push; a.userData.pz -= nz * push;
            b.userData.px += nx * push; b.userData.pz += nz * push;
          }
        }
        for (const g of items) {
          for (const bt of boats) {
            const ex = bt.hx + LR, ez = bt.hz + LR;
            const dx = g.position.x - bt.x, dz = g.position.z - bt.z;
            const qx = Math.abs(dx) - ex, qz = Math.abs(dz) - ez;
            if (qx >= 0 || qz >= 0) continue;
            // 喺船身範圍入面：由最近嗰邊推出
            const moored = bt.hz < bt.hx; // 停泊船沿 x 躺
            const useX = true; // 一律向左右（x）推開
            if (useX) {
              const s = dx >= 0 ? 1 : -1;
              const push = -qx + 0.001;
              g.position.x += s * push;
              // 停泊船：只移位置、唔加橫向速度，否則每幀累積嘅 px 會將水燈彈去好遠。
              // 沿 z 行嘅船：保留原本「推向旁邊」嘅橫向速度。
              if (!moored) g.userData.px += s * push;
            } else {
              const s = dz >= 0 ? 1 : -1;
              const push = -qz + 0.001;
              g.position.z += s * push; g.userData.pz += s * push;
            }
          }
        }
      }
    },
    _tick() {
      if (!this.ready) return;
      updateDockBtn();
      const now = performance.now();
      const dt = Math.min(0.1, Math.max(0, (now - (this._lastT || now)) / 1000));
      this._lastT = now;
      const cam = window.__S.cam;
      const keep = [];
      for (const g of this.items) {
        const u = g.userData;
        const age = now - u.born;
        const t = age / 1000;
        if (u.stay) {
          g.position.x = u.x0 + Math.sin(t * 0.7 + u.phase) * 0.05;
          g.position.z = u.z0 + Math.cos(t * 0.55 + u.phase) * 0.04;
        } else {
          // 向南（+Z）勻速飄；船推開之後以而家位置做新基準，唔好拉返去舊軌
          const spd = u.southSpeed || 0.45;
          const bobX = Math.sin(t * 0.7 + u.phase) * 0.18;
          const bobZ = Math.cos(t * 0.55 + u.phase) * 0.12;
          g.position.x = u.x0 + bobX;
          g.position.z = u.z0 + spd * t + bobZ;
          if (u.southEndZ != null && g.position.z > u.southEndZ) {
            g.position.z = u.southEndZ + Math.min(1.2, g.position.z - u.southEndZ) * 0.15 + bobZ * 0.3;
          }
        }
        g.position.y = Y + 0.012 * Math.sin(t * 1.5 + u.phase);
        if (u.pivot && cam) {
          // 側視蓮花面向鏡頭，先睇到蓮花輪廓；底座同厚度令佢坐喺水面
          const yaw = Math.atan2(cam.position.x - g.position.x, cam.position.z - g.position.z);
          u.pivot.rotation.y = yaw;
          if (u.refl && u.refl.parent) u.refl.parent.rotation.y = yaw;
        }
        let opacity = 1;
        if (age > u.life - 4000) opacity = Math.max(0, (u.life - age) / 4000);
        // 接近南邊盡頭再淡出（雙重保險）
        if (!u.stay && u.southEndZ != null && g.position.z > u.southEndZ - 2.5) {
          const southFade = Math.max(0, (u.southEndZ + 0.5 - g.position.z) / 3.0);
          opacity = Math.min(opacity, southFade);
        }
        // 唔再因鏡頭移近／離屏提早淡走，避免驗證截圖時空水
        if (u.spr && u.spr.material) u.spr.material.opacity = opacity;
        if (u.sh && u.sh.material) u.sh.material.opacity = 0.45 * opacity;
        if (u.ripple && u.ripple.material) {
          const cycle = 2.8;
          const phase = ((t * 0.9 + u.phase) % cycle) / cycle;
          const ww = u.WW || 1.5;
          const sc = ww * (1.15 + phase * 0.85);
          u.ripple.scale.set(sc, sc, 1);
          // 保留底限透明度，像素環唔會完全消失
          const fade = 0.22 + 0.78 * (1 - phase) * (1 - phase);
          u.ripple.material.opacity = 0.72 * fade * opacity;
        }
        if (u.ripple2 && u.ripple2.material) {
          const cycle = 2.8;
          const phase = ((t * 0.9 + u.phase + cycle * 0.5) % cycle) / cycle;
          const ww = u.WW || 1.5;
          const sc = ww * (1.55 + phase * 0.95);
          u.ripple2.scale.set(sc, sc, 1);
          const fade = 0.18 + 0.82 * (1 - phase) * (1 - phase);
          u.ripple2.material.opacity = 0.48 * fade * opacity;
        }
        if (u.refl && u.refl.material) u.refl.material.opacity = 0.35 * opacity;
        if (u.glow && u.glow.material) {
          const flick = 0.78 + 0.22 * Math.sin(t * 7.3 + u.phase) + 0.08 * Math.sin(t * 13.1 + u.phase * 1.7);
          u.glow.material.opacity = Math.max(0, Math.min(1, flick)) * opacity;
          const gs = 0.3 + 0.02 * Math.sin(t * 6.1 + u.phase);
          u.glow.scale.set(gs, gs, 1);
        }
        if (opacity <= 0.02 || age >= u.life) {
          this.root.remove(g);
          if (u.tex) u.tex.dispose();
          if (u.spr && u.spr.material) u.spr.material.dispose();
          if (u.sh && u.sh.material) u.sh.material.dispose();
          if (u.glow && u.glow.material) u.glow.material.dispose();
        } else {
          keep.push(g);
        }
      }
      this.items = keep;
      this._physics(dt);
      for (const g of this.items) {
        const u = g.userData;
        if (!u || u.stay || !u.south) continue;
        const tSec = (now - u.born) / 1000;
        const spd = u.southSpeed || 0.45;
        const bobX = Math.sin(tSec * 0.7 + u.phase) * 0.18;
        const bobZ = Math.cos(tSec * 0.55 + u.phase) * 0.12;
        u.x0 = g.position.x - bobX;
        u.z0 = g.position.z - spd * tSec - bobZ;
      }
    },
    async previewCount(n, opts) {
      await this.init();
      const T = window.__S.THREE;
      if (window.__wishCountRoot) {
        window.__S.scene.remove(window.__wishCountRoot);
        window.__wishCountRoot = null;
      }
      const root = new T.Group();
      root.name = 'wishCountPreview';
      window.__wishCountRoot = root;
      window.__S.scene.add(root);
      const baseTex = await new Promise((res, rej) => new T.TextureLoader().load(TEX_LOTUS + '?v=' + Date.now(), t => {
        t.magFilter = T.NearestFilter;
        t.minFilter = T.NearestFilter;
        t.generateMipmaps = false;
        t.colorSpace = T.SRGBColorSpace;
        res(t);
      }, undefined, rej));
      const asp = baseTex.image.width / baseTex.image.height;
      const w = (opts && opts.w) || 1.05;
      const h = w / asp;
      const x0 = 41.5, x1 = 62.0;
      const z0 = -3.5, z1 = -24.0;
      const cols = Math.ceil(Math.sqrt(n * (n > 40 ? 2.4 : 1.6)));
      const rows = Math.ceil(n / cols);
      let i = 0;
      for (let r = 0; r < rows && i < n; r++) {
        for (let c = 0; c < cols && i < n; c++) {
          const u = (c + 0.5 + (Math.random() - 0.5) * 0.7) / cols;
          const v = (r + 0.5 + (Math.random() - 0.5) * 0.7) / rows;
          const x = x0 + (x1 - x0) * u + Math.sin(i * 1.7) * 0.25;
          const z = z0 + (z1 - z0) * v + Math.cos(i * 1.3) * 0.25;
          const grp = new T.Group();
          const spr = new T.Sprite(new T.SpriteMaterial({
            map: baseTex, transparent: true, depthWrite: false, alphaTest: 0.02
          }));
          spr.scale.set(w, h, 1);
          spr.center.set(0.5, 0.012);
          spr.renderOrder = 10;
          grp.add(spr);
          const sh = new T.Sprite(new T.SpriteMaterial({
            map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.75
          }));
          sh.scale.set(w, w * 0.28, 1);
          sh.center.set(0.5, 0.5);
          sh.position.y = 0.005;
          sh.renderOrder = 9;
          grp.add(sh);
          grp.position.set(x, Y, z);
          root.add(grp);
          i++;
        }
      }
      return { n: i, bounds: { x0, x1, z0, z1 } };
    },
    status() {
      return {
        ready: this.ready,
        count: this.items.length,
        max: MAX,
        fontInfo: this.fontInfo || null,
        texts: this.items.map(g => g.userData.text),
        positions: this.items.map(g => g.position.toArray().map(v => +v.toFixed(2))),
        atDock: atDock(),
        nearStand: nearStand(),
        standTaps,
        stand: standRoot ? { x: STAND.x, z: STAND.z, near: STAND.near, count: window.__S.scene.children.filter(o => o.name === 'wishLanternStand').length, dims: standRoot.userData.dims || null, hasLotus3D: !!standRoot.getObjectByName('standLotus3D'), hasSquare3D: !!standRoot.getObjectByName('standSquare3D') } : null,
        selectedShape,
        southAxis: { north: '-Z', south: '+Z', evidence: 'minimap 北 at top; toM maps smaller z to canvas top; mcam.up=(0,0,-1)' },
        btnDisplay: (() => { const b = document.getElementById('qsWishBtn'); return b ? getComputedStyle(b).display : 'missing'; })(),
        panelOn: (() => { const p = document.getElementById('qsWishPanel'); return !!(p && p.classList.contains('on')); })(),
        player: window.__xp && window.__xp.S ? { on: !!window.__xp.S.on, x: +window.__xp.S.x.toFixed(2), z: +window.__xp.S.z.toFixed(2) } : null,
        push: this.items.map(g => [+(g.userData.px || 0).toFixed(2), +(g.userData.pz || 0).toFixed(2)]),
        spans: this.items.map(g => Math.round(g.userData.spreadMs)),
        wishMeta: this.items.map(g => ({ wishW: g.userData.wishW, fontSize: g.userData.fontSize }))
      };
    }
  };

  api.openWishPanel = openWishPanel;
  api.tapHitsStand = tapHitsStand;
  api.getSelectedShape = () => selectedShape;
  api.setSelectedShape = (s) => { if (s === 'lotus' || s === 'square') selectedShape = s; syncWishPickUI(); return selectedShape; };
  api.nearStand = nearStand;
  api.getStand = () => standRoot;
  window.__wishLantern = api;
  if (window.__S && window.__ready) api.init().catch(e => console.warn('wish init', e));
  else {
    const iv = setInterval(() => {
      if (window.__S && window.__ready) {
        clearInterval(iv);
        api.init().catch(e => console.warn('wish init', e));
      }
    }, 200);
  }
  return api;
})();
