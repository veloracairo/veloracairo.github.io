(() => {
  const T = JSON.parse(document.getElementById('data').textContent), $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rtl = document.dir === 'rtl', c = window.carry && window.carry.state;

  // ---- the seam: one object, two views ----
  const hero = $('.hero'), rng = $('#seam'), biz = $('.biz'), tagBox = $('.tags'), seamEl = $('.seam'), beam = $('.beam'), btns = $$('.seg3 button[data-s]'), scenes = btns.map(b => b.dataset.s);
  const rest = innerWidth < 1000 ? 43 : 50; let hp = 0, at = rest, goal = rest, v = 0, raf = 0, scene = scenes[0], drag = null, touched = !!c, hint = false, swapping = 0;
  // Written straight to the four moving elements, so nothing else on the page is recalculated while dragging.
  let W = 0, H = 0, lean = 0, hy = 0, gl = null;
  const paint = () => { const x = at / 100 * W, a = x - lean / 2, b = x + lean / 2, q = rtl ? `polygon(${W - a}px 0,-30% 0,-30% 100%,${W - b}px 100%)` : `polygon(${a}px 0,130% 0,130% 100%,${b}px 100%)`;
    biz.style.clipPath = tagBox.style.clipPath = q; const sx = x + lean * (hy / H - .5), px = rtl ? W - sx : sx; seamEl.style.transform = rng.style.transform = `translate(${px}px,${hy}px)`; beam.style.transform = `translateX(${rtl ? W - x : x}px) skewX(${(rtl ? -1 : 1) * Math.atan(lean / H)}rad)`; if (gl) gl.seam({ x, lean, rtl }); tilt(); };
  const tilt = () => { if (scene !== 'day' || calm) return; const ry = (at - 50) * (rtl ? .35 : -.35) + hp * 16; $$('.day').forEach(d => d.style.transform = `perspective(900px) rotateX(${6 + hp * 16}deg) rotateY(${ry}deg)`); if (hp !== tilt.p) { tilt.p = hp; $$('.day .mine').forEach(l => l.style.transform = `scale(${1 + hp * .07})`); } };
  const measure = () => { W = hero.clientWidth; H = hero.clientHeight; const cs = getComputedStyle(hero); lean = Math.max(110, Math.min(240, innerHeight * .24)); hy = H - $('.ctl').offsetHeight - (W < 1000 ? 26 : 96); hero.classList.add('js'); paint(); };
  const say = () => { rng.value = goal; rng.setAttribute('aria-valuetext', `${Math.round(goal)}%`); };
  // A light spring, so the edge can be caught and redirected at any moment.
  const run = () => { raf = 0; v = (v + (goal - at) * .055) * .76; at += v; if (Math.abs(goal - at) < .05 && Math.abs(v) < .05) { at = goal; v = 0; paint(); return; } paint(); raf = requestAnimationFrame(run); };
  const to = (g, now) => { goal = g; if (now || calm) { at = g; v = 0; cancelAnimationFrame(raf); raf = 0; paint(); } else if (!raf) raf = requestAnimationFrame(run); if (g >= 0 && g <= 100) say(); };
  const lim = n => Math.max(4, Math.min(96, n));
  hero.addEventListener('pointerdown', e => { if (e.button || e.target.closest('.ctl')) return; touched = true; drag = { x: e.clientX, y: e.clientY, from: at, on: e.pointerType === 'mouse' }; if (drag.on) hero.setPointerCapture(e.pointerId); hero.classList.toggle('hold', drag.on); });
  hero.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (!drag.on) { if (Math.abs(dx) < 6) return; drag.on = true; drag.x = e.clientX; hero.setPointerCapture(e.pointerId); hero.classList.add('hold'); return; } to(lim(drag.from + (e.clientX - drag.x) * (rtl ? -1 : 1) / hero.clientWidth * 100), true); });
  ['pointerup', 'pointercancel'].forEach(n => hero.addEventListener(n, () => { drag = null; hero.classList.remove('hold'); }));
  rng.addEventListener('input', () => { touched = true; to(+rng.value); });
  // Changing the example: the edge sweeps across, the picture changes behind it, and it comes back.
  const ready = k => setTimeout(() => gl && gl.prep(scenes[(scenes.indexOf(k) + 1) % scenes.length]), 1500);
  const show = k => { scene = k; ready(k); $$('.sc,.tg,.th').forEach(s => s.classList.toggle('on', s.dataset.s === k)); if (gl) gl.show(k); paint(); };
  const strip = $('#strip'), centre = (b, now) => { const s = strip.getBoundingClientRect(), r = b.getBoundingClientRect(); strip.scrollBy({ left: r.left + r.width / 2 - s.left - s.width / 2, behavior: now || calm ? 'instant' : 'smooth' }); };
  const pick = k => { const b = btns.find(x => x.dataset.s === k), n = ++swapping; btns.forEach(x => x.setAttribute('aria-pressed', x === b)); $('#dm').href = b.dataset.href; centre(b);
    if (calm) return show(k); const back = lim(goal > 100 || hint ? rest : goal); hint = false; to(135); setTimeout(() => { if (n !== swapping) return; show(k); at = -35; v = 0; to(back < 12 || back > 88 ? rest : back); }, 360); };
  btns.forEach(b => b.onclick = () => { touched = true; if (b.dataset.s !== scene) pick(b.dataset.s); });
  // The businesses take turns. A touch holds the one on screen for longer; the pause button stops it.
  const auto = $('#auto'), STAY = 6500; let play = !calm, left = STAY, tick = 0;
  const face = () => { auto.setAttribute('aria-label', play ? auto.dataset.hold : auto.dataset.play); auto.classList.toggle('off', !play); btns.forEach(b => b.style.setProperty('--k', play && b.dataset.s === scene ? Math.max(0, Math.min(1, 1 - left / STAY)).toFixed(3) : 0)); };
  const turn = () => { const t = performance.now(), dt = Math.min(400, t - tick); tick = t; if (!play || document.hidden || drag || hp > .04 || scrollY > H * .5 || $('.ctl :focus-visible')) return;
    left -= dt; if (left <= 0) { left = STAY; pick(scenes[(scenes.indexOf(scene) + 1) % scenes.length]); } face(); };
  const wait = () => { left = STAY * 2; };
  hero.addEventListener('pointerdown', wait); rng.addEventListener('input', wait);
  auto.onclick = () => { play = !play; left = STAY; face(); };
  if (!calm) { auto.hidden = false; tick = performance.now(); face(); setInterval(turn, 200); }
  new ResizeObserver(measure).observe(hero); measure();
  if (c) { if (c.scene !== scene) { show(c.scene); btns.forEach(x => x.setAttribute('aria-pressed', x.dataset.s === c.scene)); $('#dm').href = btns.find(x => x.dataset.s === c.scene).dataset.href; centre(btns.find(x => x.dataset.s === c.scene), true); } to(c.at, true); }
  else if (!calm) setTimeout(() => { if (!touched) { hint = true; to(64); setTimeout(() => { hint = false; touched || to(rest); }, 620); } }, 1500); // shows once that the edge moves

  // ---- live 3D and scroll motion, loaded after the page is usable ----
  if (!calm) { const base = document.currentScript.src, at3 = f => new URL(T[f], base).href, later = f => 'requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 1200 }) : setTimeout(f, 300);
    const begin = () => later(async () => {
      import(at3('scroll')).then(m => m.scroll(p => { hp = p; if (gl) gl.progress(p); tilt(); })).catch(() => document.documentElement.classList.remove('motion'));
      if (navigator.connection && navigator.connection.saveData) return;
      try { const m = await import(at3('scene')), tags = {}; $$('.tg').forEach(t => tags[t.dataset.s] = [...t.children]); const g = await m.start({ hero, canvas: $('.gl'), obj: $('.cust .obj'), tags, root: document.body.dataset.root, lite: innerWidth < 700 }); gl = g; paint(); g.progress(hp); await g.show(scene); ready(scene); } catch (e) { console.warn('3D off, pictures stay:', e); } });
    document.readyState === 'complete' ? begin() : addEventListener('load', begin); }

  // ---- blades: the one being looked at opens wider ----
  const bl = $$('.blades li'); bl.forEach(li => { ['pointerenter', 'focusin'].forEach(n => li.addEventListener(n, () => bl.forEach(x => x.classList.toggle('on', x === li)))); li.addEventListener('pointerleave', () => li.classList.remove('on')); });

  // ---- what keeps going wrong ----
  const f = $('#form'), boxes = $$('.picks input'), jump = $('#jump'), fixes = $$('#fix li'); let near = false;
  const N = n => n.toLocaleString(rtl ? 'ar-EG' : 'en');
  const sync = quiet => { const on = boxes.filter(b => b.checked), need = new Set(on.map(b => b.dataset.f)); $('#none').hidden = on.length > 0;
    fixes.forEach(li => { const show = need.has(li.dataset.f); if (show && li.hidden && !quiet) li.classList.add('new'); if (!show) li.classList.remove('new'); li.hidden = !show; });
    jump.hidden = !on.length || near; jump.firstElementChild.textContent = N(on.length); };
  if (c) c.picks.forEach(i => boxes[i].checked = true); boxes.forEach(b => b.onchange = () => sync()); sync(true);
  new IntersectionObserver(e => { near = e[0].isIntersecting; sync(true); }, { rootMargin: '0px 0px -25% 0px' }).observe(f);
  window.getState = () => ({ scene, at: Math.round(lim(goal)), picks: boxes.flatMap((b, i) => b.checked ? [i] : []) });
  f.biz.addEventListener('input', () => { if (f.biz.value.trim()) { $('#err').hidden = true; f.biz.removeAttribute('aria-invalid'); } });
  f.onsubmit = e => {
    e.preventDefault(); const biz = f.biz.value.trim(), bad = !biz;
    $('#err').hidden = !bad; f.biz.setAttribute('aria-invalid', bad); if (bad) return f.biz.focus();
    const on = boxes.filter(b => b.checked), need = [...new Set(on.map(b => b.dataset.f))].map(k => T.fix[k]).join('، ') || T.fix.none, more = f.more.value.trim(), w = T.wa;
    const text = [w.hi, `${w.biz}: ${biz}`, `${w.need}: ${need}`, on.length && `المشاكل:\n${on.map(b => '- ' + T.needs[b.value]).join('\n')}`, more && `${w.more}: ${more}`, w.end].filter(Boolean).join('\n');
    const url = `https://wa.me/${T.phone}?text=${encodeURIComponent(text)}`;
    $('#sent a').href = url; $('#sent').hidden = false; window.open(url, '_blank', 'noopener');
  };
})();
