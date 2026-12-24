import * as X from './three.js';
const T = JSON.parse(document.getElementById('data').textContent), $ = i => document.getElementById(i), N = (n, d = 0) => n.toLocaleString(T.loc, { maximumFractionDigits: d });
const D = 32, TH = 2.4, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let S = { w: 180, h: 200, s: 4, c: 3, m: 1 };
if (window.carry && window.carry.state) S = window.carry.state;
window.getState = () => S;
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const tone = [['#c79a63', '#a87941', '#dcb682'], ['#6a4227', '#432613', '#8a5a38'], ['#eeece4', '#e3e0d6', '#f6f4ee']];
// Wood grain is drawn here, so there is no image to download.
function grain(i) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'), R = rnd(31 + i * 77); g.fillStyle = tone[i][0]; g.fillRect(0, 0, 1024, 256); if (i === 2) return c;
  const knots = [[220, 90], [780, 180]], bend = (x, y) => knots.reduce((a, [kx, ky]) => a + Math.sign(y - ky || 1) * 26 * Math.exp(-(((x - kx) / 95) ** 2) - (((y - ky) / 46) ** 2)), 0);
  for (let k = 0; k < 230; k++) { const y0 = R() * 256, dark = R() < .55; g.strokeStyle = tone[i][dark ? 1 : 2]; g.globalAlpha = .08 + R() * .26; g.lineWidth = .5 + R() * 2.2; g.beginPath(); for (let x = 0; x <= 1024; x += 16) { const y = y0 + Math.sin(x / 163 * 2 + y0 / 40) * 3 + bend(x, y0); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.globalAlpha = .3; g.fillStyle = tone[i][1]; for (let k = 0; k < 1500; k++) g.fillRect(R() * 1024, R() * 256, 5 + R() * 16, .8); g.globalAlpha = 1; return c;
}
const art = [0, 1, 2].map(grain);
let ren; const cv = $('cv');
try { ren = new X.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); } catch (e) { $('flat').hidden = false; }
let build = () => {}, frame = () => {};
if (ren) {
  ren.outputColorSpace = X.SRGBColorSpace; ren.toneMapping = X.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05; ren.shadowMap.enabled = true; ren.shadowMap.type = X.PCFSoftShadowMap;
  const sc = new X.Scene(); sc.background = new X.Color('#c9cdc2'); const cam = new X.PerspectiveCamera(30, 1, 10, 3000);
  sc.add(new X.HemisphereLight('#ffffff', '#a59a86', 1.7)); const sun = new X.DirectionalLight('#fff2dd', 3.1); sun.position.set(-210, 330, 300); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .6; Object.assign(sun.shadow.camera, { left: -280, right: 280, top: 280, bottom: -280, near: 50, far: 900 }); sc.add(sun);
  const add = (geo, col, rough = .9) => { const m = new X.Mesh(geo, new X.MeshStandardMaterial({ color: col, roughness: rough })); m.receiveShadow = true; sc.add(m); return m; };
  const wall = add(new X.PlaneGeometry(3000, 1400), '#d3d6cb'); wall.position.set(0, 700, -1); const floor = add(new X.PlaneGeometry(3000, 1600), '#b3a78f'); floor.rotation.x = -Math.PI / 2; floor.position.z = 799; const sk = add(new X.BoxGeometry(3000, 9, 1.6), '#e9eae3'); sk.position.set(0, 4.5, 0);
  const maps = art.map(c => { const t = new X.CanvasTexture(c); t.colorSpace = X.SRGBColorSpace; t.wrapS = t.wrapT = X.RepeatWrapping; t.anisotropy = 8; return t; });
  const mats = maps.map((m, i) => new X.MeshStandardMaterial({ map: m, roughness: i === 2 ? .5 : .62 }));
  const G = new X.Group(); sc.add(G); let ry = -.42, goal = ry, mid = 0;
  const uv = (geo, w, h, d, k) => { const p = geo.attributes.position, n = geo.attributes.normal, u = geo.attributes.uv; const long = w > h ? 0 : 1; for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], ax = Math.abs(n.getX(i)) > .5 ? 0 : Math.abs(n.getY(i)) > .5 ? 1 : 2; let a = v[long], b = ax === 2 ? v[1 - long] : v[2]; if (ax === long) { a = v[1 - long]; } u.setXY(i, a / 130 + k * .37, b / 36 + k * .61); } };
  const box = (w, h, d, x, y, z, k, mat) => { const g = new X.BoxGeometry(w, h, d); uv(g, w, h, d, k); const m = new X.Mesh(g, mat || mats[S.m]); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; G.add(m); return m; };
  const M = (color, roughness = .6) => new X.MeshStandardMaterial({ color, roughness });
  const clay = ['#ece7dc', '#55665f', '#b86f4e', '#24353a', '#cfc3ab'].map(c => M(c, .5)), linen = ['#e8e2d5', '#b9c0b6', '#8b9a92', '#d3b99a', '#55665f'].map(c => M(c, .95));
  const weave = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#b08d5c'; g.fillRect(0, 0, 128, 128); for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { const k = g.createLinearGradient(0, y * 8, 0, y * 8 + 8); k.addColorStop(0, '#e0c08c'); k.addColorStop(1, '#8a673a'); g.fillStyle = k; g.fillRect(x * 16 + (y % 2) * 8, y * 8 + 1, 14, 6); } const t = new X.CanvasTexture(c); t.colorSpace = X.SRGBColorSpace; t.wrapS = t.wrapT = X.RepeatWrapping; t.repeat.set(3, 2); return new X.MeshStandardMaterial({ map: t, roughness: .95 }); })();
  const forms = [[[0, 0], [.2, 0], [.36, .2], [.4, .42], [.27, .68], [.12, .82], [.15, 1], [.12, 1]], [[0, 0], [.16, 0], [.2, .1], [.19, .5], [.2, .9], [.21, 1], [.18, 1]], [[0, 0], [.3, 0], [.43, .3], [.46, .5], [.38, .82], [.3, 1], [.27, 1]], [[0, 0], [.13, 0], [.2, .25], [.17, .5], [.07, .7], [.065, 1], [.05, 1]]];
  const pot = (x, y, z, h, f, c) => { const p = forms[f % 4], v = []; for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < 8; k++) { const t = k / 8, q = j => p[Math.max(0, Math.min(p.length - 1, j))], cr = d => .5 * (2 * q(i)[d] + (q(i + 1)[d] - q(i - 1)[d]) * t + (2 * q(i - 1)[d] - 5 * q(i)[d] + 4 * q(i + 1)[d] - q(i + 2)[d]) * t * t + (3 * q(i)[d] - q(i - 1)[d] - 3 * q(i + 1)[d] + q(i + 2)[d]) * t * t * t); v.push(new X.Vector2(Math.max(0, cr(0)) * h, Math.max(0, cr(1)) * h)); } const m = new X.Mesh(new X.LatheGeometry(v, 48), clay[c % 5]); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; G.add(m); };
  const bowls = (x, y, z, r, c) => { for (let i = 0; i < 4; i++) { const v = [[0, 0], [.35, .02], [.75, .22], [1, .55], [.95, .55], [.7, .27], [0, .08]].map(([a, b]) => new X.Vector2(a * r, b * r + i * 2.1)); const m = new X.Mesh(new X.LatheGeometry(v, 48), clay[(c + (i > 2)) % 5]); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; G.add(m); } };
  build = () => {
    while (G.children.length) { const m = G.children.pop(); m.geometry.dispose(); }
    G.children.length = 0; const { w, h, s, c } = S, z = 0, foot = 7; mid = h / 2;
    box(TH, h, D, -w / 2 + TH / 2, h / 2, z, 1); box(TH, h, D, w / 2 - TH / 2, h / 2, z, 2); box(w - TH * 2, TH, D, 0, h - TH / 2, z, 3); box(w - TH * 2, TH, D, 0, foot + TH / 2, z, 4); box(w - TH * 2, foot, TH, 0, foot / 2, D / 2 - 3, 5); box(w - TH * 2, h - foot, .8, 0, foot + (h - foot) / 2, -D / 2 + .4, 6);
    const inW = (w - TH * (c + 1)) / c, inH = h - foot - TH * 2, gap = (inH - s * TH) / (s + 1), y0 = foot + TH;
    for (let i = 1; i < c; i++) box(TH, inH, D - 1, -w / 2 + TH + i * (inW + TH) - TH / 2, y0 + inH / 2, z, 6 + i);
    for (let col = 0; col < c; col++) { const x0 = -w / 2 + TH + col * (inW + TH), mx = x0 + inW / 2;
      for (let r = 0; r <= s; r++) { const y = y0 + r * (gap + TH), room = Math.min(gap - 4, 30), k = (col * 2 + (s - r) * 3 + ((s - r) >> 1)) % 6; if (r) box(inW, TH, D - 1.4, mx, y - TH / 2, z, 11 + r + col * 3); if (gap < 12) continue;
        if (!r) { const bw = Math.min(inW - 5, 62), bh = Math.min(room, 24); box(bw, bh, 25, mx, y + bh / 2, 1, 0, weave); }
        else if (k === 0) { pot(mx - inW * .17, y, 1, Math.min(room, inW * .5), 0, col); if (inW > 36) pot(mx + inW * .2, y, 3, Math.min(room, inW * .5) * .62, 2, col + 3); }
        else if (k === 1 || k === 4) { const lw = Math.min(inW * .68, 40), n = Math.min(5, Math.floor(room / 4.4)); for (let i = 0; i < n; i++) box(lw - (i % 2) * 1.2, 4.1, 23, mx + (i % 2) * .5, y + 2.05 + i * 4.3, 1.5, 0, linen[(i + col + r) % 5]); }
        else if (k === 2) bowls(mx, y, 2, Math.min(inW * .28, 13), col + r);
        else if (k === 3) { pot(mx + inW * .2, y, 1, Math.min(room, inW * .6), 3, col + 2); pot(mx + inW * .02, y, 5, Math.min(room, inW * .6) * .66, 1, col + 4); if (inW > 40) pot(mx - inW * .2, y, 2, Math.min(room, inW * .5) * .8, 1, col); }
        else pot(mx, y, 1, Math.min(room, inW * .6), 2, col + 1); } }
    frame();
  };
  const put = (el, v) => { const p = v.applyMatrix4(G.matrixWorld).project(cam); el.style.transform = `translate(${(p.x + 1) / 2 * cv.clientWidth}px,${(1 - p.y) / 2 * cv.clientHeight}px) translate(-50%,-50%)`; };
  frame = () => { const W = cv.clientWidth, H = cv.clientHeight; if (!W) return; const dpr = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(W * dpr)) { ren.setPixelRatio(dpr); ren.setSize(W, H, false); }
    const a = W / H; cam.aspect = a; const spanW = 1.16 * (S.w * Math.cos(ry) + D * Math.abs(Math.sin(ry))) + 34, gz = D / 2 * Math.cos(ry) + S.w / 2 * Math.abs(Math.sin(ry)) + 2, need = Math.max(S.h * 1.32 + 16, spanW / a, 150), d = need / 2 / Math.tan(Math.PI / 12) + gz + D / 2; cam.position.set(0, mid + d * .11, d); cam.lookAt(0, mid - 5, gz); cam.updateProjectionMatrix();
    G.rotation.y = ry; G.position.z = gz; G.updateMatrixWorld(true); ren.render(sc, cam);
    put($('dw'), new X.Vector3(0, -9, D / 2 + 8)); put($('dh'), new X.Vector3(-S.w / 2 - 6, S.h / 2, D / 2)); };
  const lim = v => Math.max(-.75, Math.min(.75, v)); let down = null; cv.onpointerdown = e => { down = [e.clientX, goal]; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (!down) return; goal = lim(down[1] + (e.clientX - down[0]) / 260); spin(); }; cv.onpointerup = cv.onpointercancel = () => down = null;
  let raf; const spin = () => { cancelAnimationFrame(raf); const f = () => { ry += (goal - ry) * (still ? 1 : .2); frame(); if (Math.abs(goal - ry) > .002) raf = requestAnimationFrame(f); }; f(); };
  new ResizeObserver(() => { cv.width = 0; frame(); }).observe($('room'));
}
const n = k => ({ w: `${N(S.w)} ${T.cm}`, h: `${N(S.h)} ${T.cm}`, s: N(S.s), c: N(S.c) })[k];
function draw() { ['w', 'h', 's', 'c'].forEach(k => { $(k).value = S[k]; $(k + 'o').textContent = n(k); $(k).setAttribute('aria-valuetext', n(k)); }); $('dw').textContent = n('w'); $('dh').textContent = n('h'); $('tk').hidden = true;
  $('wd').replaceChildren(...T.woods.map((w, i) => { const b = document.createElement('button'), s = document.createElement('i'); b.type = 'button'; s.style.backgroundImage = `url(${sw[i]})`; b.append(s, w); b.setAttribute('aria-pressed', i === S.m); b.onclick = () => { S.m = i; draw(); $('wd').children[i].focus(); }; return b; })); build(); }
const sw = art.map(a => { const c = document.createElement('canvas'); c.width = 240; c.height = 110; c.getContext('2d').drawImage(a, 90, 20, 360, 165, 0, 0, 240, 110); return c.toDataURL('image/jpeg', .85); });
['w', 'h', 's', 'c'].forEach(k => $(k).oninput = e => { S[k] = +e.target.value; draw(); });
$('go').onclick = () => { const { w, h, s, c } = S, iw = (w - TH * (c + 1)) / c, gap = (h - 7 - TH * 2 - s * TH) / (s + 1), area = (2 * h * D + 2 * w * D + (c - 1) * h * D + s * c * iw * D) / 1e4, k = $('tk'), dl = document.createElement('dl'), hd = document.createElement('h2'), p = document.createElement('p'); hd.textContent = T.ot; p.textContent = T.note;
  const X3 = (...a) => a.map(v => N(v, 1)).join(` ${T.x} `) + ` ${T.cm}`; [[T.size, X3(w, h, D)], [T.each, X3(iw, D - 1.4, TH)], [T.gap, `${N(gap, 1)} ${T.cm}`], [T.sec, N(c)], [T.mat, T.woods[S.m]], [T.sheet, `${N(area, 1)} ${T.m2}`]].forEach(([a, b]) => { const r = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = a[0].toUpperCase() + a.slice(1); v.textContent = b; r.append(t, v); dl.append(r); }); k.replaceChildren(hd, dl, p); k.hidden = false; k.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }); };
draw();
