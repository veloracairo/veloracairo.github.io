// The opening in live 3D. One object is drawn twice from the same camera and cut by the same slanted plane:
// solid materials on the customer's side, glowing construction lines on the owner's side.
// World units are screen pixels at z=0, so 3D lines up with the page. Loaded late; pictures stand in until it's ready.
import * as X from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { car, bouquet, dryer } from './things.mjs';
import { load as model } from './real.mjs';
import { shirt, abaya, shoe, pharma, watch } from './wear.mjs';
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const WARM = '#ffb783', ICE = '#a9ecf5';

export async function start({ hero, canvas, obj, tags, root, lite, calm }) {
  const ren = new X.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  ren.toneMapping = X.ACESFilmicToneMapping; ren.toneMappingExposure = 1.12; ren.autoClear = false; ren.debug.checkShaderErrors = false;
  const A = new X.Scene(), B = new X.Scene(), cam = new X.PerspectiveCamera(24, 1, 10, 9000), pm = new X.PMREMGenerator(ren);
  A.environment = pm.fromScene(new RoomEnvironment(), .03).texture; A.environmentIntensity = .75;
  const key = new X.DirectionalLight('#fff3e2', 2.6); key.position.set(-1.2, 1.6, 2); A.add(key); const rim = new X.DirectionalLight('#ffd2ad', 1.6); rim.position.set(2, .6, -1.4); A.add(rim);
  const load = u => new X.TextureLoader().loadAsync(root + u).then(t => { t.colorSpace = X.SRGBColorSpace; t.wrapS = t.wrapT = X.MirroredRepeatWrapping; t.anisotropy = 8; return t; });

  // ---- shared looks ----
  const glow = (c, o) => new X.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: X.AdditiveBlending, depthWrite: false, toneMapped: false });
  const core = glow('#ffffff', .95), near = glow(ICE, .2), far = glow(ICE, .07), hot = [glow('#fff4ea', 1), glow(WARM, .42), glow(WARM, .13)], fill = glow('#4fc3d6', .055), fillHot = glow(WARM, .34);
  // Edge light: bright where the surface turns away from the eye.
  const edge = (color, base, power, gain, add) => new X.ShaderMaterial({ clipping: true, transparent: true, depthWrite: false, side: X.DoubleSide, blending: add ? X.AdditiveBlending : X.NormalBlending, uniforms: { c: { value: new X.Color(color) }, o: { value: 1 } },
    vertexShader: '#include <clipping_planes_pars_vertex>\nvarying vec3 n,v,q;void main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-mvPosition.xyz);q=position;gl_Position=projectionMatrix*mvPosition;\n#include <clipping_planes_vertex>\n}',
    fragmentShader: `#include <clipping_planes_pars_fragment>\nuniform vec3 c;uniform float o;varying vec3 n,v,q;void main(){\n#include <clipping_planes_fragment>\nvec3 m=normalize(n);float f=pow(1.-abs(dot(m,normalize(v))),${power.toFixed(1)});float s=smoothstep(.06,.0,abs(m.x+.62))*.5+smoothstep(.03,.0,abs(m.x-.74))*.28;gl_FragColor=vec4(c,(${base.toFixed(3)}+f*${gain.toFixed(2)}${add ? '' : '+s'})*o);}` });
  const tube = (r, t, m) => { const o = new X.Mesh(new X.TorusGeometry(r, t, 6, 96), m); o.rotation.x = Math.PI / 2; return o; };
  const ring = (r, set = [core, near, far], t = .0021) => { const g = new X.Group(); set.forEach((m, i) => g.add(tube(r, t * [1, 3.4, 8][i], m))); return g; };
  const soft = (color, size) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), k = g.createRadialGradient(64, 64, 0, 64, 64, 64); k.addColorStop(0, color); k.addColorStop(.45, color.slice(0, 7) + '55'); k.addColorStop(1, color.slice(0, 7) + '00'); g.fillStyle = k; g.fillRect(0, 0, 128, 128); const t = new X.CanvasTexture(c); t.colorSpace = X.SRGBColorSpace; return t; };
  const pool = (color, add) => new X.MeshBasicMaterial({ map: soft(color), transparent: true, depthWrite: false, toneMapped: false, blending: add ? X.AdditiveBlending : X.NormalBlending });

  // ---- the koshary cup ----
  async function cup() {
    const tex = await Promise.all([0, 1, 2, 3, 4, 5].map(i => load(`img/layer-${i}.webp`))), a = new X.Group(), b = new X.Group(), R = y => .27 + .095 * (y + .5), H = .112, y0 = -.485, parts = [];
    tex.forEach((t, i) => {
      const lo = y0 + i * H, hi = lo + H, g = new X.CylinderGeometry(R(hi) - .012, R(lo) - .012, H, 96, 1), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
      for (let k = 0; k < p.count; k++) { const cap = Math.abs(n.getY(k)) > .9, th = Math.atan2(p.getZ(k), p.getX(k)), up = p.getY(k) > 0, w = Math.hypot(p.getX(k), p.getZ(k)) < .01 ? 0 : Math.sin(th * 3 + i * 1.9) * .006 + Math.sin(th * 7 + i) * .003;
        if (cap) u.setXY(k, p.getX(k) * 1.15 + i * .3, p.getZ(k) * 3.1 + .5); else u.setXY(k, u.getX(k) * 2, (up ? .36 : 0) + i * .21); p.setY(k, p.getY(k) + ((up && i < 5) || (!up && i) ? (up ? w : Math.sin(th * 3 + (i - 1) * 1.9) * .006 + Math.sin(th * 7 + i - 1) * .003) : 0)); }
      const m = new X.Mesh(g, new X.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 2.4, roughness: i === 3 ? .28 : .66 })), la = new X.Group(), lb = new X.Group(), mid = (lo + hi) / 2; la.position.y = lb.position.y = mid; la.add(m);
      const top = ring(R(hi) - .012), hotTop = ring(R(hi) - .012, hot); top.position.y = hotTop.position.y = H / 2; const bot = ring(R(lo) - .012); bot.position.y = -H / 2; const body = new X.Mesh(new X.CylinderGeometry(R(hi) - .012, R(lo) - .012, H, 64, 1, true), fill), warm = new X.Mesh(body.geometry, fillHot.clone()); hotTop.visible = false;
      lb.add(top, bot, hotTop, body, warm); a.add(la); b.add(lb); parts.push({ la, lb, mid, hotTop, warm, r: R(mid) });
    });
    // A real tangle of fried onions on top
    const q = rnd(77), cols = ['#5b2c10', '#7a3f16', '#93531f', '#4a220c'], curl = new X.InstancedMesh(new X.TorusGeometry(.034, .0056, 5, 12, Math.PI * 1.25), new X.MeshStandardMaterial({ roughness: .5 }), 150), M = new X.Matrix4(), Q = new X.Quaternion(), S = new X.Vector3();
    for (let i = 0; i < 150; i++) { const th = q() * 6.283, d = Math.sqrt(q()) * .285, s = .6 + q() * .8; Q.setFromEuler(new X.Euler(Math.PI / 2 + (q() - .5) * 1.5, (q() - .5) * 1.2, q() * 6.28)); M.compose(new X.Vector3(Math.cos(th) * d, H / 2 + .004 + (1 - d / .3) * .035 * q() + q() * .008, Math.sin(th) * d), Q, S.setScalar(s)); curl.setMatrixAt(i, M); curl.setColorAt(i, new X.Color(cols[(q() * 4) | 0])); } parts[5].la.add(curl);
    const prof = [[0, -.5], [.235, -.5], [.262, -.488], [.272, -.46], [.365, .5]].map(([x, y]) => new X.Vector2(x, y)), shell = new X.LatheGeometry(prof, 96), glassA = new X.Group(), glassB = new X.Group();
    const ga = edge('#ffffff', .05, 2.2, .75, false), gb = edge(ICE, .012, 2.4, .5, true); const s1 = new X.Mesh(shell, ga); s1.renderOrder = 3; glassA.add(s1); const lip = tube(.365, .0052, new X.MeshStandardMaterial({ color: '#fff', roughness: .08, transparent: true, opacity: .85 })); lip.position.y = .5; glassA.add(lip);
    glassB.add(new X.Mesh(shell, gb)); const r1 = ring(.365, undefined, .0028); r1.position.y = .5; const r2 = ring(.262, undefined, .0026); r2.position.y = -.488; glassB.add(r1, r2); a.add(glassA); b.add(glassB);
    const scan = ring(.3, hot, .003); b.add(scan);
    const lift = m => { m.transparent = true; };
    lift(lip.material);
    return { a, b, tall: 1.04, step(e, t) {
      parts.forEach((p, i) => { const y = p.mid + e * ((i - 2.5) * .082 + .165); p.la.position.y = p.lb.position.y = y; p.la.rotation.y = p.lb.rotation.y = e * (i % 2 ? -.5 : .5); });
      glassA.position.y = glassB.position.y = e * .55; const o = clamp(1 - e * 2.4, 0, 1); ga.uniforms.o.value = gb.uniforms.o.value = o; lip.material.opacity = .85 * o; glassA.visible = o > 0; r1.visible = r2.visible = o > .45;
      const k = (t / 5.2) % 1, sy = mix(-.52, .32, clamp(k * 1.5, 0, 1)), on = k < .66; scan.visible = on && e < .3; scan.position.y = sy; scan.scale.setScalar(R(sy) / .3); scan.children.forEach(m => m.scale.z = .3 / R(sy));
      parts.forEach((p, i) => { const d = e > .3 ? Math.max(0, 1 - Math.abs(((t * .9) % 7.5) - i) * 1.1) : on ? Math.max(0, 1 - Math.abs(sy - p.mid) * 9) : 0; p.warm.material.opacity = .02 + d * .3; p.hotTop.visible = d > .45; });
      return parts.map(p => [p.r - .035, p.la.position.y, 0]); } };
  }

  // ---- the made-to-measure shelf: 180 x 200 x 32 cm, the same boards as the furniture demo ----
  function shelf() {
    const U = 1 / 200, w = 180, h = 200, D = 32, TH = 2.4, s = 4, c = 3, foot = 7, a = new X.Group(), b = new X.Group(), G = new X.Group(), parts = [];
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const g = cv.getContext('2d'), R = rnd(108), tone = ['#6a4227', '#432613', '#8a5a38']; g.fillStyle = tone[0]; g.fillRect(0, 0, 1024, 256);
    for (let k = 0; k < 230; k++) { const y0 = R() * 256; g.strokeStyle = tone[R() < .55 ? 1 : 2]; g.globalAlpha = .08 + R() * .26; g.lineWidth = .5 + R() * 2.2; g.beginPath(); for (let x = 0; x <= 1024; x += 16) { const y = y0 + Math.sin(x / 82 + y0 / 40) * 3; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    const map = new X.CanvasTexture(cv); map.colorSpace = X.SRGBColorSpace; map.wrapS = map.wrapT = X.RepeatWrapping; map.anisotropy = 8; const wood = new X.MeshStandardMaterial({ map, roughness: .5 }), dark = new X.MeshStandardMaterial({ map, roughness: .8, color: '#8d7a70' });
    const uv = (geo, w, h, k) => { const p = geo.attributes.position, n = geo.attributes.normal, u = geo.attributes.uv, L = w > h ? 0 : 1; for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], ax = Math.abs(n.getX(i)) > .5 ? 0 : Math.abs(n.getY(i)) > .5 ? 1 : 2; u.setXY(i, (ax === L ? v[1 - L] : v[L]) / 130 + k * .37, (ax === 2 ? v[1 - L] : v[2]) / 36 + k * .61); } };
    const unit = new X.BoxGeometry(1, 1, 1);
    const board = (bw, bh, bd, x, y, z, k, out, back) => { const geo = new X.BoxGeometry(bw, bh, bd); uv(geo, bw, bh, k); geo.scale(U, U, U); const m = new X.Mesh(geo, back ? dark : wood), e = new X.Group(), at = new X.Vector3(x * U, (y - h / 2) * U, z * U); m.position.copy(at); e.position.copy(at);
      const ed = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) { ed.push([0, sx * bh / 2, sy * bd / 2, bw, 0, 0], [sx * bw / 2, 0, sy * bd / 2, 0, bh, 0], [sx * bw / 2, sy * bh / 2, 0, 0, 0, bd]); }
      const mat = new X.Matrix4(); [[core, .55], [near, 1.9]].forEach(([mm, t]) => { const im = new X.InstancedMesh(unit, mm, 12); ed.forEach((q, i) => { mat.makeScale((q[3] + t) * U, (q[4] + t) * U, (q[5] + t) * U); mat.setPosition(q[0] * U, q[1] * U, q[2] * U); im.setMatrixAt(i, mat); }); e.add(im); }); e.add(new X.Mesh(geo, back ? glow('#1f8ea3', .1) : fill)); const warm = new X.Mesh(geo, glow(WARM, 0)); e.add(warm);
      G.add(m); b.add(e); parts.push({ m, e, at, out: new X.Vector3(...out), warm }); return m; };
    a.add(G); const inW = (w - TH * (c + 1)) / c, inH = h - foot - TH * 2, gap = (inH - s * TH) / (s + 1), y0 = foot + TH;
    board(w - TH * 2, h - foot, .8, 0, foot + (h - foot) / 2, -D / 2 + .4, 6, [0, 0, -.42], true); board(TH, h, D, -w / 2 + TH / 2, h / 2, 0, 1, [-.13, 0, 0]); board(TH, h, D, w / 2 - TH / 2, h / 2, 0, 2, [.13, 0, 0]); board(w - TH * 2, TH, D, 0, h - TH / 2, 0, 3, [0, .13, 0]); board(w - TH * 2, TH, D, 0, foot + TH / 2, 0, 4, [0, -.1, 0]); board(w - TH * 2, foot, TH, 0, foot / 2, D / 2 - 3, 5, [0, -.13, .12]);
    for (let i = 1; i < c; i++) board(TH, inH, D - 1, -w / 2 + TH + i * (inW + TH) - TH / 2, y0 + inH / 2, 0, 6 + i, [0, 0, -.18]);
    const things = new X.Group(); a.add(things); const M = (color, r = .55) => new X.MeshStandardMaterial({ color, roughness: r }), clay = ['#ece7dc', '#55665f', '#b86f4e', '#24353a', '#cfc3ab'].map(k => M(k, .42)), linen = ['#e8e2d5', '#b9c0b6', '#8b9a92', '#d3b99a', '#55665f'].map(k => M(k, .95)), straw = M('#c69f63', .95);
    const put = (geo, mat, x, y, z) => { geo.scale(U, U, U); geo.translate(x * U, (y - h / 2) * U, z * U); batch.has(mat) || batch.set(mat, []); batch.get(mat).push(geo.index ? geo.toNonIndexed() : geo); }, batch = new Map();
    const forms = [[[0, 0], [.2, 0], [.36, .2], [.4, .42], [.27, .68], [.12, .82], [.15, 1], [.12, 1]], [[0, 0], [.16, 0], [.2, .1], [.19, .5], [.2, .9], [.21, 1], [.18, 1]], [[0, 0], [.3, 0], [.43, .3], [.46, .5], [.38, .82], [.3, 1], [.27, 1]], [[0, 0], [.13, 0], [.2, .25], [.17, .5], [.07, .7], [.065, 1], [.05, 1]]];
    const pot = (x, y, z, ph, f, k) => { const cu = new X.SplineCurve(forms[f].map(q => new X.Vector2(...q))); put(new X.LatheGeometry(cu.getPoints(40).map(p => new X.Vector2(Math.max(0, p.x) * ph, Math.max(0, p.y) * ph)), 40), clay[k % 5], x, y, z); };
    const bowls = (x, y, z, r, k) => { for (let i = 0; i < 4; i++) put(new X.LatheGeometry([[0, 0], [.35, .02], [.75, .22], [1, .55], [.95, .55], [.7, .27], [0, .08]].map(([p, q]) => new X.Vector2(p * r, q * r + i * 2.1)), 40), clay[(k + (i > 2)) % 5], x, y, z); };
    for (let col = 0; col < c; col++) { const mx = -w / 2 + TH + col * (inW + TH) + inW / 2; for (let r = 0; r <= s; r++) { const y = y0 + r * (gap + TH), room = Math.min(gap - 4, 30), k = (col * 2 + (s - r) * 3 + ((s - r) >> 1)) % 6; if (r) board(inW, TH, D - 1.4, mx, y - TH / 2, 0, 11 + r + col * 3, [0, 0, .16 + ((r + col) % 3) * .13]);
      if (!r) put(new X.BoxGeometry(inW - 5, 23, 25), straw, mx, y + 11.5, 1); else if (k === 0) { pot(mx - inW * .17, y, 1, 28, 0, col); pot(mx + inW * .2, y, 3, 17, 2, col + 3); } else if (k === 1 || k === 4) for (let i = 0; i < 5; i++) put(new X.BoxGeometry(38 - (i % 2) * 1.2, 4.1, 23), linen[(i + col + r) % 5], mx + (i % 2) * .5, y + 2.05 + i * 4.3, 1.5); else if (k === 2) bowls(mx, y, 2, 13, col + r); else if (k === 3) { pot(mx + inW * .2, y, 1, 30, 3, col + 2); pot(mx + inW * .02, y, 5, 20, 1, col + 4); pot(mx - inW * .2, y, 2, 22, 1, col); } else pot(mx, y, 1, 30, 2, col + 1); } }
    batch.forEach((g, mat) => things.add(new X.Mesh(mergeGeometries(g), mat)));
    return { a, b, tall: 1.1, step(e, t) { parts.forEach((p, i) => { p.m.position.copy(p.at).addScaledVector(p.out, e); p.e.position.copy(p.m.position); p.warm.material.opacity = Math.max(0, 1 - Math.abs(((t * 4) % 34) - i) * .5) * .34; }); const o = clamp(1 - e * 2.2, 0, 1); things.scale.setScalar(Math.max(.001, o)); things.visible = o > .01;
      return [[.34, -.575 - e * .1, .08], [.57 + e * .13, .0, .08], [0, .385, .08 + e * .1], [0, .2, .08 + e * .1]]; } };
  }

  const kit = { core, near, far, hot, fill, fillHot, glow, edge, ring }, made = {}, make = { cup, shelf, car: async () => car(kit, await model(root + 'models/car.glb')), bloom: async () => bouquet(kit, await model(root + 'models/flowers.glb')), hair: () => dryer(kit), shirt: () => shirt(kit), abaya: () => abaya(kit), shoe: () => shoe(kit), pharma: () => pharma(kit), watch: () => watch(kit) }, floorA = new X.Mesh(new X.PlaneGeometry(1, 1), pool('#5a2306cc')), floorB = new X.Mesh(new X.PlaneGeometry(1, 1), pool('#38b7cbaa', true)); A.add(floorA); B.add(floorB); floorB.renderOrder = -1;
  let cur = null, name = '', W = 0, Hh = 0, box = null, dist = 1, dpr = Math.min(devicePixelRatio || 1, lite ? 1.6 : 2), seam = { x: 0, lean: 0, rtl: false }, prog = 0, live = false, seen = true, born = 0, yaw = -1.2, vy = 0, px = 0, py = 0, tx = 0, ty = 0, slow = 0, frames = 0, last = 0, raf = 0, dead = false, on = null, ask = 0, ready = new Set();
  // Built and handed to the graphics card in the background, so nothing on the page stalls when it appears.
  const warm = async m => { ren.clippingPlanes = [pl]; await Promise.all([ren.compileAsync(m.a, cam, A), ren.compileAsync(m.b, cam, B)]); return m; }, build = k => made[k] ??= Promise.resolve(make[k]()).then(warm);
  const size = () => { const r = hero.getBoundingClientRect(), o = obj.getBoundingClientRect(); W = r.width; Hh = r.height; ren.setPixelRatio(dpr); ren.setSize(W, Hh, false); dist = Hh / 2 / Math.tan(Math.PI / 15); cam.fov = 24; cam.aspect = W / Hh; cam.position.set(0, 0, dist); cam.near = dist * .2; cam.far = dist * 3; cam.updateProjectionMatrix(); box = { x: o.left - r.left + o.width / 2 - W / 2 + (W < 700 ? W * .05 * (document.dir === 'rtl' ? -1 : 1) : 0), y: Hh / 2 - (o.top - r.top + o.height / 2), h: o.height, w: o.width }; };
  const pl = new X.Plane(), nl = new X.Plane(), v1 = new X.Vector3(), v2 = new X.Vector3(), v3 = new X.Vector3();
  const cut = () => { const k = seam.rtl ? -1 : 1, x = (seam.rtl ? W - seam.x : seam.x) - W / 2; v1.set(x - k * seam.lean / 2, Hh / 2, 0); v2.set(x + k * seam.lean / 2, -Hh / 2, 0); pl.setFromCoplanarPoints(cam.position, v1, v2); if ((pl.distanceToPoint(v3.set(-1e5, 0, 0)) > 0) === seam.rtl) pl.negate(); nl.copy(pl).negate(); };
  const draw = ms => { raf = 0; if (!cur || !seen || document.hidden) return; if (!calm) raf = requestAnimationFrame(draw);
    const dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms; if (!born) born = ms; const t = calm ? 3 : (ms - born) / 1000;
    if (frames++ > 20 && frames < 200) { slow += dt > .03 ? 1 : 0; if (slow > 40 && dpr > 1) { dpr = 1; size(); slow = 0; } }
    tx += (px - tx) * .06; ty += (py - ty) * .06; const e = prog * prog * (3 - 2 * prog), aim = Math.sin(t * .55) * (cur.face || name === 'shoe' ? .16 : .24) + tx * .45 + (seam.x / W - .5) * (cur.face || name === 'shoe' ? .3 : .8) * (seam.rtl ? 1 : -1) + e * (cur.spin ?? (cur.face ? .2 : cur.turn ? .7 : 1.15)) * (seam.rtl ? -1 : 1) + (cur.turn ? (seam.rtl ? Math.PI - cur.turn : cur.turn) : (cur.face || 0) * (seam.rtl ? -1 : 1));
    vy = (vy + (aim - yaw) * .035) * .82; yaw = calm ? aim : yaw + vy; const full = Math.min(box.h / cur.tall, box.w * (cur.fit || (name === 'cup' ? 1.32 : .93))), s = full * mix(1, name === 'cup' ? .84 : .82, e) * mix(.86, 1, 1 - Math.pow(1 - clamp(t / .9, 0, 1), 4)), pitch = mix(.13, .27, e) + ty * .12;
    for (const g of [cur.a, cur.b]) { g.position.set(box.x, box.y, 0); g.scale.setScalar(s); g.rotation.set(pitch, yaw, 0); }
    const pts = cur.step(e, t, on), foot = box.y - s * (cur.foot || .52) * Math.cos(pitch) - s * e * .1; floorA.position.set(box.x, foot, -s * .3); floorA.scale.set(s * 1.25, s * .2, 1); floorB.position.set(box.x, foot, -s * .3); floorB.scale.set(s * 1.5, s * .3, 1);
    cut(); ren.setScissorTest(false); ren.clear(); ren.clippingPlanes = [pl]; ren.render(A, cam); ren.clearDepth(); ren.clippingPlanes = [nl]; ren.render(B, cam);
    const T = tags[name] || [], taken = []; cur.b.updateMatrixWorld(); pts.forEach((p, i) => { const el = T[i]; if (!el) return; const flat = name === 'cup'; v1.set(flat ? 0 : p[0], p[1], p[2]).applyMatrix4(cur.b.matrixWorld); if (flat) v1.x += (seam.rtl ? -1 : 1) * p[0] * s; v1.project(cam); let X0 = (v1.x + 1) / 2 * W; let Y0 = (1 - v1.y) / 2 * Hh;
      // A label the seam would cut steps clear of it, or fades out when most of it is on the customer's side.
      if (!flat) { const half = (el._w ||= el.offsetWidth) / 2 + 6, k = seam.rtl ? -1 : 1, line = (seam.rtl ? W - seam.x : seam.x) + k * seam.lean * (Y0 / Hh - .5), gap = (X0 - line) * k; el.style.opacity = gap < -half * .45 ? 0 : 1; if (gap < half) X0 = line + k * half;
        // Labels never sit on top of each other: a later one slides below, gently.
        if (gap >= -half * .45) { let down = 0; for (const [x, y, w] of [...taken].sort((a, b) => a[1] - b[1])) if (Math.abs(x - X0) < w + half && Math.abs(y - Y0 - down) < 27) down = y + 27 - Y0; el._d = el._d === undefined || calm ? down : el._d + (down - el._d) * .12; Y0 += el._d; taken.push([X0, Y0 - el._d + down, half]); } } el.style.transform = `translate(${X0.toFixed(1)}px,${Y0.toFixed(1)}px) translate(${flat ? (seam.rtl ? '0' : '-100%') : '-50%'},-50%)`; });
    if (!live && !ren.getContext().isContextLost()) { live = true; hero.classList.add('live'); }
  };
  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } };
  new ResizeObserver(() => { size(); go(); }).observe(hero); new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) go(); }).observe(hero); document.addEventListener('visibilitychange', () => document.hidden || go());
  canvas.addEventListener('webglcontextlost', e => { dead = true; hero.classList.remove('live'); cur = null; });
  if (!calm && matchMedia('(hover:hover) and (pointer:fine)').matches) hero.addEventListener('pointermove', e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; });
  size();
  const api = { prep(k) { if (make[k] && !dead) build(k).then(() => ready.add(k), () => { delete made[k]; }); }, yaw: () => yaw, seam(s) { seam = s; if (calm) go(); }, progress(p) { prog = p; if (calm) go(); }, light(s) { on = s; if (calm) go(); }, dress(c) { if (cur && cur.set) cur.set(c); if (calm) go(); },
    // A new bouquet for the flower demo: same place, same turn, old shapes freed.
    async flowers(count, paper) { const n = ++ask; let B0; try { B0 = await model(root + 'models/flowers.glb'); } catch { return; } if (dead || n !== ask) return; const old = cur, next = bouquet(kit, B0, count, paper); if (!old) { await warm(next); if (dead || n !== ask) return; } made.bloom = Promise.resolve(cur = next); if (old) { A.remove(old.a); B.remove(old.b); for (const g of [old.a, old.b]) g.traverse(o => o.geometry && o.geometry.dispose()); } name = 'bloom'; A.add(cur.a); B.add(cur.b); if (!old) born = performance.now() - 900; go(); },
     async show(k) { if (dead) return; name = k; if (cur) { A.remove(cur.a); B.remove(cur.b); cur = null; } if (!make[k]) { hero.classList.remove('live'); live = false; ren.clear(); return; } build(k); if (!ready.has(k)) { hero.classList.remove('live'); live = false; ren.clear(); } let m; try { m = await made[k]; } catch (e) { delete made[k]; console.warn('3D model missing, the picture stays:', k); return; } ready.add(k); if (dead || name !== k) return; cur = m; A.add(cur.a); B.add(cur.b); born = performance.now() - 900; go(); } };
  return api;
}
