(() => {
  const T = JSON.parse(document.getElementById('data').textContent), $ = i => document.getElementById(i), N = n => n.toLocaleString(T.loc);
  let S = { q: [1, 1, 1, 1, 1, 1], size: 1, ex: [true, false] };
  if (window.carry && window.carry.state) S = window.carry.state;
  window.getState = () => S;
  const src = base => T.root + 'img/layer-' + base + '.webp';
  const cv = $('cv'), g = cv.getContext('2d'); let tex, W, H, dpr, cur = [...S.q], sz = S.size, raf;
  function setup() { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;  render(); }
  function render() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const k = Math.min(W / 460, H / 620) * (.86 + sz * .07), cx = W / 2; g.translate(cx, H * .5); g.scale(k, k);
    const top = -250, bot = 238, rt = 178, rb = 132, half = y => rb + (rt - rb) * (bot - y) / (bot - top);
    const sh = g.createRadialGradient(0, bot + 20, 10, 0, bot + 20, 230); sh.addColorStop(0, '#2a0502c0'); sh.addColorStop(1, '#2a050200'); g.save(); g.translate(0, (bot + 20) * .86); g.scale(1, .14); g.fillStyle = sh; g.beginPath(); g.arc(0, bot + 20, 230, 0, 7); g.fill(); g.restore();
    const cup = () => { g.beginPath(); g.moveTo(-rt, top); g.lineTo(-rb - 3, bot - 16); g.quadraticCurveTo(-rb, bot + 10, -rb + 26, bot + 14); g.quadraticCurveTo(0, bot + 24, rb - 26, bot + 14); g.quadraticCurveTo(rb, bot + 10, rb + 3, bot - 16); g.lineTo(rt, top); g.ellipse(0, top, rt, 24, 0, 0, Math.PI, false); g.closePath(); };
    g.fillStyle = '#ffffff24'; g.beginPath(); g.ellipse(0, top, rt, 24, 0, 0, 7); g.fill();
    g.save(); cup(); g.clip(); g.fillStyle = '#ffffff1f'; g.fillRect(-200, top - 30, 400, 540);
    let y = bot + 26; const lv = cur.map(q => { const a = y; y -= q * 57; return [a, y]; }); let last = -1; cur.forEach((q, i) => { if (q > .02) last = i; });
    for (let i = last; i >= 0; i--) { const [a, b] = lv[i]; if (a - b < 1) continue; const wave = x => b + Math.sin(x / 47 + i * 1.9) * 4.5 + Math.sin(x / 19 + i) * 2;
      g.save(); g.beginPath(); g.moveTo(-200, a + 14); for (let x = -200; x <= 200; x += 8) g.lineTo(x, i === last ? b : wave(x)); g.lineTo(200, a + 14); g.closePath(); g.clip(); g.drawImage(tex[i], -230, b - 12, 460, 170);
      if (i !== last) { const s = g.createLinearGradient(0, b, 0, b + 20); s.addColorStop(0, '#1a050070'); s.addColorStop(1, '#1a050000'); g.fillStyle = s; g.fillRect(-200, b - 8, 400, 32); } g.restore(); }
    if (last >= 0) { const b = lv[last][1], w = half(b); g.save(); g.beginPath(); g.ellipse(0, b, w, 19, 0, 0, 7); g.clip(); g.drawImage(tex[last], -230, b - 60, 460, 170); const s = g.createLinearGradient(0, b - 20, 0, b + 20); s.addColorStop(0, '#1a050088'); s.addColorStop(.6, '#ffffff10'); s.addColorStop(1, '#fff3'); g.fillStyle = s; g.fillRect(-200, b - 24, 400, 48); g.restore(); }
    const v = g.createLinearGradient(-rt, 0, rt, 0); [[0, '#1a030099'], [.13, '#1a030022'], [.3, '#ffffff16'], [.62, '#ffffff00'], [.87, '#1a030030'], [1, '#1a0300a6']].forEach(s => v.addColorStop(...s)); g.fillStyle = v; g.fillRect(-200, top - 30, 400, 560); g.restore();
    g.save(); cup(); g.clip(); const hl = g.createLinearGradient(-150, 0, -88, 0); hl.addColorStop(0, '#fff0'); hl.addColorStop(.35, '#ffffff80'); hl.addColorStop(1, '#fff0'); g.fillStyle = hl; g.beginPath(); g.moveTo(-150, top); g.lineTo(-100, top); g.lineTo(-78, bot); g.lineTo(-108, bot); g.fill(); g.restore();
    cup(); g.strokeStyle = '#ffffff70'; g.lineWidth = 1.6; g.stroke(); g.beginPath(); g.ellipse(0, top, rt, 24, 0, 0, 7); g.lineWidth = 5; g.strokeStyle = '#ffffffc8'; g.stroke(); g.lineWidth = 1; g.strokeStyle = '#6b120a55'; g.stroke();
  }
  function move() { cancelAnimationFrame(raf); const still = matchMedia('(prefers-reduced-motion:reduce)').matches; const f = () => { let go = false; cur = cur.map((c, i) => { const d = S.q[i] - c; if (Math.abs(d) < .005 || still) return S.q[i]; go = true; return c + d * .17; }); const d = S.size - sz; if (Math.abs(d) > .005 && !still) { sz += d * .17; go = true; } else sz = S.size; render(); if (go) raf = requestAnimationFrame(f); }; f(); }
  const btn = (t, on, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', on); b.onclick = f; return b; };
  const redo = (box, i) => { draw(); $(box).children[i].focus(); };
  const word = q => [T.none, T.one, T.two][q];
  T.layers.forEach((l, i) => { const li = document.createElement('li'); li.innerHTML = '<span></span><div><b></b><small></small></div><div class="q"><button type="button">−</button><output></output><button type="button">+</button></div>'; li.children[0].style.backgroundImage = `url(${src(i)})`; li.querySelector('b').textContent = l; li.querySelector('small').textContent = T.notes[i];
    const [a, b] = li.querySelectorAll('button'); a.setAttribute('aria-label', `${T.less}: ${l}`); b.setAttribute('aria-label', `${T.more}: ${l}`); a.onclick = () => { S.q[i]--; draw(); if (a.disabled) b.focus(); }; b.onclick = () => { S.q[i]++; draw(); if (b.disabled) a.focus(); }; $('ly').append(li); });
  const price = () => 15 + S.size * 12 + S.q.reduce((a, b) => a + b * 5, 0) + (S.ex[1] ? 3 : 0);
  function draw() { const sum = S.q.reduce((a, b) => a + b, 0); [...$('ly').children].forEach((li, i) => { const [a, b] = li.querySelectorAll('button'); li.querySelector('output').textContent = word(S.q[i]); a.disabled = !S.q[i]; b.disabled = S.q[i] > 1 || sum > 7; });
    $('sizes').replaceChildren(...T.sizes.map((s, i) => btn(s, i === S.size, () => { S.size = i; redo('sizes', i); }))); $('ex').replaceChildren(...T.extras.map((s, i) => btn(s, S.ex[i], () => { S.ex[i] = !S.ex[i]; redo('ex', i); })));
    $('tt').textContent = `${N(price())} ${T.cur}`; $('tk').hidden = true; if (tex) move(); }
  $('go').onclick = () => { const k = $('tk'), l = T.layers.map((x, i) => S.q[i] && x + (S.q[i] > 1 ? ` (${T.dbl})` : '')).filter(Boolean), sep = T.lang === 'ar' ? '، ' : ', '; k.hidden = false; k.replaceChildren();
    if (!l.length) k.textContent = T.empty; else { const h = document.createElement('h3'), d = document.createElement('dl'), p = document.createElement('p'); h.textContent = T.ot; p.textContent = T.note; const title = T.lang === 'ar' ? `${T.box} ${T.sizes[S.size]}` : `${T.sizes[S.size]} ${T.box}`;
      [[title, `${N(price())} ${T.cur}`], [T.wi, l.join(sep)], [T.side, T.extras.filter((_, i) => S.ex[i]).join(sep) || T.nope]].forEach(([a, b]) => { const r = document.createElement('div'), x = document.createElement('dt'), z = document.createElement('dd'); x.textContent = a; z.textContent = b; r.append(x, z); d.append(r); }); k.append(h, d, p); }
    k.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  draw(); Promise.all([0, 1, 2, 3, 4, 5].map(i => { const m = new Image(); m.src = src(i); return m.decode().then(() => m); })).then(t => { tex = t; setup(); }); let to; addEventListener('resize', () => { clearTimeout(to); to = setTimeout(() => { if (tex && cv.clientWidth !== W) setup(); }, 150); });
})();
