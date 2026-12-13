(() => {
  if (window.__wishLantern) return window.__wishLantern;
  const MAX = 100;
  const LIFE_MS = 55000;
  const Y = -0.93;
  const W = 1.15;
  // Official Pages serves this repo at /yisikgaan/. /pixpreview/lotus1-cut.png
  // 404s on that host, and a blob iframe cannot use a path relative to the scene.
  // The picker sets __WISH_ASSET_BASE to its own directory before this script runs.
  function wishTexUrl() {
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
    return base + "assets/lotus1-cut.png";
  }
  const TEX_URL = wishTexUrl();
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
    if (document.getElementById('qsWishBtn')) return;
    const st = document.createElement('style');
    const rules = [];
    rules.push('#qsWishBtn{position:fixed;z-index:50;right:14px;bottom:calc(18px + env(safe-area-inset-bottom));padding:.7em 1.1em;border-radius:1em;border:1px solid #f3ead888;background:#1b1620ee;color:#f3ead8;font:600 15px/1.2 system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;pointer-events:auto;touch-action:manipulation;box-shadow:0 4px 18px #0008}');
    rules.push('#qsWishPanel{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:#0008;padding:18px}');
    rules.push('#qsWishPanel.on{display:flex}');
    rules.push('#qsWishCard{width:min(420px,92vw);background:#1b1620f2;border:1px solid #f3ead855;border-radius:1.1em;padding:1.1em 1em 1em;color:#f3ead8;font:15px/1.45 system-ui,sans-serif;box-shadow:0 10px 40px #000a}');
    rules.push('#qsWishCard h3{margin:0 0 .55em;font:600 17px/1.3 system-ui,sans-serif;letter-spacing:.06em}');
    rules.push('#qsWishCard p{margin:0 0 .7em;opacity:.9;font-size:13px}');
    rules.push('#qsWishInput{width:100%;box-sizing:border-box;border-radius:.7em;border:1px solid #f3ead866;background:#2a2230;color:#f3ead8;padding:.7em .8em;font:16px/1.3 system-ui,sans-serif;outline:none}');
    rules.push('#qsWishActions{display:flex;gap:.6em;justify-content:flex-end;margin-top:.9em}');
    rules.push('#qsWishActions button{padding:.55em 1em;border-radius:.8em;border:1px solid #f3ead866;background:#3a3144;color:#f3ead8;font:600 14px system-ui,sans-serif;cursor:pointer}');
    rules.push('#qsWishActions .ok{background:#6b3d5a;border-color:#e9b7c988}');
    st.textContent = rules.join(String.fromCharCode(10));
    document.head.appendChild(st);

    const btn = document.createElement('button');
    btn.id = 'qsWishBtn';
    btn.type = 'button';
    btn.textContent = '點水燈';
    document.body.appendChild(btn);

    const panel = document.createElement('div');
    panel.id = 'qsWishPanel';
    panel.innerHTML = '<div id="qsWishCard"><h3>寫低你嘅心願</h3><p>字會寫喺蓮花水燈上面，再放到河面慢慢飄走。</p><input id="qsWishInput" maxlength="12" placeholder="例如：願家人平安" autocomplete="off" /><div id="qsWishActions"><button type="button" id="qsWishCancel">取消</button><button type="button" class="ok" id="qsWishOk">放到河面</button></div></div>';
    document.body.appendChild(panel);

    const input = panel.querySelector('#qsWishInput');
    btn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      panel.classList.add('on');
      input.value = '';
      setTimeout(() => input.focus(), 50);
    });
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
      api.release(text);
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
    c.width = 64; c.height = 32;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 16, 2, 32, 16, 30);
    g.addColorStop(0, 'rgba(20,25,20,0.38)');
    g.addColorStop(1, 'rgba(20,25,20,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 32);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  }

  function drawWishOnBase(baseImg, text) {
    const c = document.createElement('canvas');
    c.width = baseImg.width;
    c.height = baseImg.height;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(baseImg, 0, 0);
    const raw = String(text || '').trim().slice(0, 12);
    if (!raw) return c;
    const tx = c.width * 0.5;
    const ty = c.height * 0.76;
    const maxW = c.width * 0.62;
    let fontSize = Math.floor(c.height * 0.08);
    const fontFamily = '"Noto Sans CJK TC","Noto Sans CJK HK","Noto Sans CJK SC","Noto Sans TC","PingFang HK","Microsoft JhengHei",sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 10; i++) {
      ctx.font = '700 ' + fontSize + 'px ' + fontFamily;
      if (ctx.measureText(raw).width <= maxW) break;
      fontSize -= 2;
    }
    const w = ctx.measureText(raw).width;
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.lineWidth = Math.max(5, Math.round(fontSize * 0.22));
    ctx.strokeStyle = 'rgba(12,28,12,0.95)';
    ctx.fillStyle = '#fff8e6';
    ctx.strokeText(raw, tx, ty);
    ctx.fillText(raw, tx, ty);
    c.dataset.wishW = String(Math.round(w));
    c.dataset.fontSize = String(fontSize);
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
        this.fontInfo = await ensureWishFont();
        this.baseImg = await new Promise((res, rej) => {
          const im = new Image();
          im.crossOrigin = 'anonymous';
          im.onload = () => res(im);
          im.onerror = rej;
          im.src = TEX_URL + '?v=' + Date.now();
        });
        ensureUI();
        if (!Array.isArray(window.__tick)) window.__tick = [];
        window.__tick.push(() => this._tick());
        this.ready = true;
        return this;
      })();
      return this._boot;
    },
    _spawnPos() {
      const boats = window.__river && window.__river.boats;
      let x = 42.5, z = -8.5, fromBoat = false;
      if (boats && boats[0]) {
        x = boats[0].position.x + 2.2 + Math.random() * 1.5;
        z = boats[0].position.z + 1.5 + Math.random() * 2.0;
        fromBoat = true;
      } else {
        x = 42 + Math.random() * 4;
        z = -9 + Math.random() * 3;
      }
      x += (Math.random() - 0.5) * 1.2;
      z += (Math.random() - 0.5) * 1.2;
      return { x, z, fromBoat };
    },
    release(text) {
      if (!this.ready) return null;
      const T = window.__S.THREE;
      while (this.items.length >= MAX) this._removeOldest();
      const canvas = drawWishOnBase(this.baseImg, text);
      const tex = new T.CanvasTexture(canvas);
      tex.magFilter = T.NearestFilter;
      tex.minFilter = T.NearestFilter;
      tex.generateMipmaps = false;
      tex.colorSpace = T.SRGBColorSpace;
      const asp = canvas.width / canvas.height;
      const grp = new T.Group();
      const spr = new T.Sprite(new T.SpriteMaterial({
        map: tex, transparent: true, depthWrite: false, alphaTest: 0.02
      }));
      const h = W / asp;
      spr.scale.set(W, h, 1);
      spr.center.set(0.5, 0.012);
      spr.renderOrder = 12;
      grp.add(spr);
      const sh = new T.Sprite(new T.SpriteMaterial({
        map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.8
      }));
      sh.scale.set(W * 1.0, W * 0.28, 1);
      sh.center.set(0.5, 0.5);
      sh.position.y = 0.005;
      sh.renderOrder = 11;
      grp.add(sh);
      const glow = new T.Sprite(new T.SpriteMaterial({
        map: this.glowTex, transparent: true, depthWrite: false,
        blending: T.NormalBlending, opacity: 0.9
      }));
      glow.scale.set(0.62, 0.62, 1);
      glow.center.set(0.5, 0.5);
      glow.position.set(0.004, 0.761, 0.02);
      glow.renderOrder = 13;
      grp.add(glow);
      const pos = this._spawnPos();
      grp.position.set(pos.x, Y, pos.z);
      const now = performance.now();
      grp.userData = {
        text: String(text || '').trim().slice(0, 12),
        born: now,
        life: LIFE_MS,
        phase: Math.random() * 6.28,
        vx: 0.15 + Math.random() * 0.12,
        vz: -0.55 - Math.random() * 0.35,
        spreadX: 0,
        spreadZ: 0,
        spreadMs: 8000 + Math.random() * 2000,
        x0: pos.x,
        z0: pos.z,
        tex, spr, sh, glow,
        wishW: canvas.dataset.wishW,
        fontSize: canvas.dataset.fontSize
      };
      this.root.add(grp);
      this.items.push(grp);
      this._layoutSpread();
      return { n: this.items.length, text: grp.userData.text, fromBoat: pos.fromBoat, pos: [pos.x, Y, pos.z], wishW: grp.userData.wishW };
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
    _tick() {
      if (!this.ready) return;
      const now = performance.now();
      const cam = window.__S.cam;
      const keep = [];
      for (const g of this.items) {
        const u = g.userData;
        const age = now - u.born;
        const t = age / 1000;
        const span = u.spreadMs || 8000;
        const k = Math.min(1, age / span);
        const e = k * k * (3 - 2 * k);
        const tx = (u.spreadX == null ? u.x0 : u.spreadX);
        const tz = (u.spreadZ == null ? u.z0 : u.spreadZ);
        g.position.x = u.x0 + (tx - u.x0) * e + Math.sin(t * 0.7 + u.phase) * 0.18;
        g.position.z = u.z0 + (tz - u.z0) * e + Math.cos(t * 0.55 + u.phase) * 0.12;
        g.position.y = Y + 0.02 * Math.sin(t * 1.5 + u.phase);
        let opacity = 1;
        if (age > u.life - 4000) opacity = Math.max(0, (u.life - age) / 4000);
        const v = g.position.clone().project(cam);
        const onScreen = v.z < 1 && v.x > -1.35 && v.x < 1.35 && v.y > -1.35 && v.y < 1.35;
        if (!onScreen && age > 8000) opacity = Math.min(opacity, Math.max(0, 1 - (age - 8000) / 6000));
        if (u.spr && u.spr.material) u.spr.material.opacity = opacity;
        if (u.sh && u.sh.material) u.sh.material.opacity = 0.8 * opacity;
        if (u.glow && u.glow.material) {
          const flick = 0.78 + 0.22 * Math.sin(t * 7.3 + u.phase) + 0.08 * Math.sin(t * 13.1 + u.phase * 1.7);
          u.glow.material.opacity = Math.max(0, Math.min(1, flick)) * opacity;
          const gs = 0.62 + 0.03 * Math.sin(t * 6.1 + u.phase);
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
      const baseTex = await new Promise((res, rej) => new T.TextureLoader().load(TEX_URL + '?v=' + Date.now(), t => {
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
        wishMeta: this.items.map(g => ({ wishW: g.userData.wishW, fontSize: g.userData.fontSize }))
      };
    }
  };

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
