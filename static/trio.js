(() => {
  const T = JSON.parse(document.getElementById('data').textContent), $ = i => document.getElementById(i), K = T.kind, rtl = T.lang === 'ar', calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const N = n => n.toLocaleString(T.loc), two = n => rtl ? n.toLocaleString('ar-EG', { minimumIntegerDigits: 2 }) : String(n).padStart(2, '0');
  const clock = m => { const h = Math.floor(m / 60); return `${N(h > 12 ? h - 12 : h)}:${two(m % 60)}`; }, mins = n => `${N(n)} ${T.min}`;
  const days = []; for (let i = 1; days.length < 5; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (d.getDay() !== 5) days.push(d); }
  const full = i => days[i].toLocaleDateString(T.loc, { weekday: 'long', day: 'numeric', month: 'long' }), sep = rtl ? '، ' : ', ';
  const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; };
  let S = { view: 0, day: 0, on: K === 'garage' ? ['oil'] : K === 'salon' ? ['dry'] : [], q: [7, 5, 6, 5], paper: 0, staff: -1, time: null, job: null, booked: [], arr: [], v: Object.fromEntries((T.groups || []).map(g => [g.id, g.t === 'step' ? g.o.map(o => o[4]) : g.d ?? 0])), sold: {} };
  if (window.carry && window.carry.state) S = window.carry.state;
  window.getState = () => S;

  // ---- the 3D object: the edge between the two sides sweeps across when the view changes ----
  const stage = $('stage'), dark = $('dark'); let G = null, x = S.view ? -.2 : 1.2, open = 0, raf = 0, W = 0, H = 0, bunch = '';
  const place = () => { const lean = H * .22, a = x * W - lean / 2, b = x * W + lean / 2; dark.style.clipPath = rtl ? `polygon(${W - a}px 0,-50% 0,-50% 100%,${W - b}px 100%)` : `polygon(${a}px 0,150% 0,150% 100%,${b}px 100%)`; if (G) { G.seam({ x: x * W, lean, rtl }); G.progress(open); } };
  const wantOpen = () => K === 'shop' ? (S.view ? (S.job ? T.open * (1 - S.job.cut.length / S.job.todo.length) : T.open) : 0) : K === 'garage' ? (lit().some(j => j === 'oil' || j === 'battery') ? .75 : lit().length ? .35 : 0) : K === 'salon' ? (S.view ? .8 : S.on.length * .12) : S.view ? .38 : 0;
  const lit = () => K !== 'garage' ? [] : S.view && S.job ? S.job.on.filter((_, i) => S.job.st[i] < 2) : S.on;
  const glide = () => { raf = 0; const gx = S.view ? -.2 : 1.2, go = wantOpen(), k = calm ? 1 : .085; x += (gx - x) * k; open += (go - open) * k; const rest = Math.abs(gx - x) + Math.abs(go - open) < .003; if (rest) { x = gx; open = go; } place(); if (!rest) raf = requestAnimationFrame(glide); };
  const move = () => { if (!raf) raf = requestAnimationFrame(glide); if (!G) return; if (K === 'garage') G.light(new Set(lit())); if (K === 'shop') G.dress((S.view && S.job || S).v); if (K === 'flowers') { const o = S.view && S.job || S, key = [...o.q, o.paper].join(); if (key !== bunch) { bunch = key; G.flowers(o.q, o.paper); } } };
  new ResizeObserver(() => { W = stage.clientWidth; H = stage.clientHeight; place(); }).observe(stage);
  import(new URL(T.scene, document.currentScript.src).href).then(async m => { const g = await m.start({ hero: stage, canvas: $('cv'), obj: $('obj'), tags: {}, root: T.root, lite: innerWidth < 700, calm }); G = g; place(); if (K !== 'flowers') await g.show(T.obj || (K === 'garage' ? 'car' : 'hair')); move(); }).catch(e => console.warn('3D off, the picture stays:', e));

  // ---- shared controls: built once, then only their state changes, so focus is never lost ----
  const pressed = []; const press = (box, items, is, pick) => box.append(...items.map((kids, i) => { const b = el('button'); b.type = 'button'; b.append(...kids); b.onclick = () => { pick(i); draw(); }; pressed.push([b, () => is(i)]); return b; }));
  press($('days'), days.map(d => [el('span', d.toLocaleDateString(T.loc, { weekday: 'short' })), el('b', d.toLocaleDateString(T.loc, { day: 'numeric' })), el('span', d.toLocaleDateString(T.loc, { month: 'short' }))]), i => i === S.day, i => S.day = i);
  if ($('opts')) press($('opts'), T.jobs.map(j => [el('b', j[1]), el('span', mins(j[2])), el('small', j[3])]), i => S.on.includes(T.jobs[i][0]), i => { const k = T.jobs[i][0]; S.on = S.on.includes(k) ? S.on.filter(z => z !== k) : [...S.on, k]; });
  const J = k => T.jobs.find(j => j[0] === k), len = a => a.reduce((n, k) => n + J(k)[2], 0), names = a => T.jobs.filter(j => a.includes(j[0])).map(j => j[1]).join(sep);
  const row = (a, b) => { const d = el('div'); d.append(el('dt', a), el('dd', b)); return d; }, sum = (label, val, note) => { const s = $('sum'); s.replaceChildren(el('span', label), el('strong', val)); if (note) s.append(el('small', note)); };
  const say = t => { $('say').textContent = t; return false; }, empty = () => { const b = el('button', T.back, 'plain'); b.type = 'button'; b.onclick = () => { view(0); $('tp').focus(); }; $('board').replaceChildren(el('p', T.none, 'lede'), b); };
  const again = () => { const b = el('button', T.again, 'plain'); b.type = 'button'; b.onclick = () => { S.job = null; say(''); $('see').hidden = true; view(0); $('tp').focus(); }; return b; };

  const kinds = {
    garage: { draw() { sum(T.time, mins(len(S.on)));
        const L = $('live'); L.hidden = !S.job; if (S.job) { const d = S.job.st.filter(s => s > 1).length, n = S.job.on.length, bar = el('i'); bar.style.setProperty('--p', d / n); L.replaceChildren(el('b', T.track), el('span', d === n ? T.ready : `${N(d)} ${T.of} ${N(n)} ${T.prog}`), bar); } },
      send() { if (!S.on.length) return say(T.need); if (!$('who').value.trim()) { $('who').focus(); return say(T.needN); } const on = T.jobs.map(j => j[0]).filter(k => S.on.includes(k)); S.job = { on, st: on.map(() => 0), car: $('who').value.trim(), day: S.day }; return true; },
      board() { if (!S.job) return empty(); const o = S.job, dl = el('dl'), ul = el('ul', null, 'jobs'), done = o.st.every(s => s > 1); dl.append(row(T.car, o.car), row(T.day, full(o.day)), row(T.time, mins(len(o.on))));
        ul.append(...o.on.map((k, i) => { const li = el('li', null, 's' + o.st[i]), d = el('div'), b = el('button', T.st[o.st[i]]); d.append(el('b', J(k)[1]), el('small', T.sl[o.st[i]])); b.type = 'button'; b.disabled = o.st[i] > 1; b.setAttribute('aria-label', `${T.st[o.st[i]]}: ${J(k)[1]}`); b.onclick = () => { o.st[i]++; draw(); const q = [...$('board').querySelectorAll('.jobs button')]; (q[i].disabled ? q.find(z => !z.disabled) || $('board').querySelector('.plain') : q[i])?.focus(); }; li.append(d, b); return li; }));
        $('board').replaceChildren(dl, ul); if (done) $('board').append(el('p', T.ready, 'ready'), again()); } },

    flowers: { init() { T.stems.forEach((n, i) => { const li = el('li'), a = el('button', '−'), o = el('output'), b = el('button', '+'), q = el('div', null, 'q'); [a, b].forEach((z, j) => { z.type = 'button'; z.setAttribute('aria-label', `${j ? T.more : T.less}: ${n}`); z.onclick = () => { S.q[i] += j ? 1 : -1; draw(); if (z.disabled) (j ? a : b).focus(); }; }); q.append(a, o, b); li.append(el('i', null, 'dot d' + i), el('b', n), q); $('stems').append(li); });
        press($('papers'), T.papers.map((p, i) => [el('i', null, 'pp p' + i), el('span', p)]), i => S.paper === i, i => S.paper = i); },
      price: o => 60 + o.q[0] * 25 + o.q[1] * 20 + o.q[2] * 12 + o.q[3] * 10,
      draw() { [...$('stems').children].forEach((li, i) => { const [a, b] = li.querySelectorAll('button'); li.querySelector('output').textContent = N(S.q[i]); a.disabled = !S.q[i]; b.disabled = S.q[i] > 8; }); sum(T.total, `${N(this.price(S))} ${T.cur}`, T.sample);
        const L = $('live'); L.hidden = !S.job; if (S.job) L.replaceChildren(el('b', T.track), el('span', S.job.cut.length === S.job.q.filter(Boolean).length ? T.ready : T.making)); },
      send() { if (S.q.reduce((a, b) => a + b) < 3) return say(T.need); S.job = { q: [...S.q], paper: S.paper, card: $('who').value.trim(), day: S.day, cut: [] }; return true; },
      board() { if (!S.job) return empty(); const o = S.job, dl = el('dl'), ul = el('ul', null, 'jobs cut'); dl.append(row(T.day, full(o.day)), row(T.paper, T.papers[o.paper]), row(T.card, o.card || T.noCard), row(T.total, `${N(kinds.flowers.price(o))} ${T.cur}`));
        ul.append(...T.stems.map((n, i) => { if (!o.q[i]) return ''; const li = el('li'), l = el('label'), c = el('input'); c.type = 'checkbox'; c.checked = o.cut.includes(i); c.dataset.i = i; c.onchange = () => { o.cut = c.checked ? [...o.cut, i] : o.cut.filter(z => z !== i); draw(); $('board').querySelector(`[data-i="${i}"]`).focus(); }; l.append(c, el('i', null, 'dot d' + i), el('b', n), el('strong', N(o.q[i]))); li.append(l); return li; }));
        $('board').replaceChildren(dl, el('p', T.cut, 'lede'), ul); if (o.cut.length === o.q.filter(Boolean).length) $('board').append(el('p', T.ready, 'ready'), again()); } },

    salon: { init() { press($('staff'), [T.any, ...T.staff].map(n => [n]), i => S.staff === i - 1, i => S.staff = i - 1); },
      base: [[[660, 45, 'cut'], [840, 90, 'colour']], [[720, 45, 'dry'], [960, 30, 'nails']], [[660, 90, 'colour'], [900, 45, 'cut']], [[780, 30, 'nails'], [990, 45, 'dry']], [[690, 45, 'cut'], [870, 45, 'dry']]],
      list(d, st) { return [...this.base[(d * 2 + st) % 5].map(([t, l, k], i) => ({ id: `${d}${st}${i}`, t, l, on: [k], n: `${T.sample} ${N(st * 2 + i + 1)}` })), ...S.booked.filter(b => b.d === d && b.st === st)].sort((a, b) => a.t - b.t); },
      who(t, l) { return (S.staff < 0 ? [0, 1, 2] : [S.staff]).find(st => t + l <= 1140 && this.list(S.day, st).every(b => t + l <= b.t || t >= b.t + b.l)); },
      draw() { const l = len(S.on), box = $('times'), had = document.activeElement?.dataset?.t; if (S.time !== null && (!l || this.who(S.time, l) === undefined)) S.time = null; const list = []; if (l) for (let t = 660; t < 1140; t += 30) if (this.who(t, l) !== undefined) list.push(t);
        box.replaceChildren(...list.map(t => { const b = el('button', clock(t)); b.type = 'button'; b.dataset.t = t; b.setAttribute('aria-pressed', t === S.time); b.onclick = () => { S.time = t; draw(); }; return b; })); if (!list.length) box.append(el('p', l ? T.full : T.need)); if (had) box.querySelector(`[data-t="${had}"]`)?.focus();
        sum(T.time, mins(l), S.time === null ? '' : `${clock(S.time)} – ${clock(S.time + l)} ${T.with} ${T.staff[this.who(S.time, l)]}`); },
      send() { const l = len(S.on); if (!l) return say(T.need); if (S.time === null) return say(T.needT); if (!$('who').value.trim()) { $('who').focus(); return say(T.needN); } S.booked.push({ id: 'm' + S.booked.length, d: S.day, st: this.who(S.time, l), t: S.time, l, on: [...S.on], n: $('who').value.trim(), mine: 1 }); S.time = null; return true; },
      board() { const cols = el('div', null, 'cols'); cols.append(...T.staff.map((n, st) => { const c = el('div', null, 'col'); c.append(el('h3', n)); const ol = el('ol'); ol.append(...this.list(S.day, st).map(b => { const li = el('li', null, (b.mine ? 'mine' : '') + (S.arr.includes(b.id) ? ' in' : '')), p = el('div'), a = el('button', T.arr); li.style.setProperty('--n', b.l); p.append(el('time', `${clock(b.t)} – ${clock(b.t + b.l)}`), el('b', b.n), el('small', names(b.on) + (b.mine ? `${rtl ? '، ' : ', '}${T.neu}` : ''))); a.type = 'button'; a.dataset.id = b.id; a.setAttribute('aria-pressed', S.arr.includes(b.id)); a.setAttribute('aria-label', `${T.arr}: ${b.n}`); a.onclick = () => { S.arr = S.arr.includes(b.id) ? S.arr.filter(z => z !== b.id) : [...S.arr, b.id]; draw(); $('board').querySelector(`[data-id="${b.id}"]`).focus(); }; li.append(p, a); return li; })); c.append(ol); return c; }));
        $('board').replaceChildren(el('p', full(S.day), 'lede'), cols); } }
,

    // One engine for the five shops: what can be chosen, what it costs and what has to be done all come from the page's data.
    shop: { init() { T.groups.forEach(g => { const box = $('g-' + g.id); if (g.t === 'step') return box.append(...g.o.map(([n, , , , , , , sub], i) => { const li = el('li'), b = el('b', n), q = el('div', null, 'q'), o = el('output'), z = ['−', '+'].map((c, j) => { const k = el('button', c); k.type = 'button'; k.setAttribute('aria-label', `${j ? T.more : T.less}: ${n}`); k.onclick = () => { S.v[g.id][i] += (j ? 1 : -1) * g.o[i][3]; draw(); if (k.disabled) z[1 - j].focus(); }; return k; }); if (sub) b.append(el('small', sub)); q.append(z[0], o, z[1]); li.append(b, q); return li; }));
          press(box, g.o.map(o => { if (g.t === 'sw') { const i = el('i'); i.style.background = o[1]; return [i, el('span', o[0])]; } return g.stock ? [el('span', o[0]), el('small')] : [el('span', o[0])]; }), i => S.v[g.id] === i, i => S.v[g.id] = i); }); },
      left(i, c = S.v.col) { return Math.max(0, (c * 2 + i * 3 + 3) % 5 - (S.sold[c + '-' + i] || 0)); },
      size: (T.groups || []).find(g => g.stock), qty: (T.groups || []).find(g => g.id === 'qty'),
      price(v) { let n = T.base; T.groups.forEach(g => { if (g === this.qty) return; g.t === 'step' ? g.o.forEach((o, i) => n += v[g.id][i] * (o[6] || 0)) : v[g.id] !== null && (n += g.o[v[g.id]][2] || 0); }); return n * (this.qty ? v.qty[0] : 1); },
      worth(g, o, n) { return o[5] ? `${N(n)} ${o[5]}` : N(n); },
      draw() { const z = this.size; if (z) { if (S.v[z.id] !== null && !this.left(S.v[z.id])) S.v[z.id] = null; [...$('g-' + z.id).children].forEach((b, i) => { const n = this.left(i); b.disabled = !n; b.lastChild.textContent = n ? `${N(n)} ${T.left}` : T.out; b.setAttribute('aria-pressed', S.v[z.id] === i); }); }
        T.groups.filter(g => g.t === 'step').forEach(g => [...$('g-' + g.id).children].forEach((li, i) => { const o = g.o[i], max = g === this.qty && z ? Math.max(1, S.v[z.id] === null ? 1 : this.left(S.v[z.id])) : o[2]; if (S.v[g.id][i] > max) S.v[g.id][i] = max; const n = S.v[g.id][i], [a, b] = li.querySelectorAll('button'); li.querySelector('output').textContent = this.worth(g, o, n); a.disabled = n <= o[1]; b.disabled = n >= max; }));
        sum(T.total, `${N(this.price(S.v))} ${T.cur}`, T.sample); const L = $('live'); L.hidden = !S.job; if (S.job) L.replaceChildren(el('b', T.track), el('span', S.job.cut.length === S.job.todo.length ? T.ready : T.making)); },
      send() { const z = this.size, t = $('who').value.trim(), v = structuredClone(S.v), items = T.groups.find(g => g.pack); if (z && v[z.id] === null) return say(T.needS); if (items && !v[items.id].some(Boolean)) return say(T.need); if (T.needN && !t) { $('who').focus(); return say(T.needN); }
        // Kept as numbers, not words, so the list follows the page when the language changes.
        const extra = first => (T.extra || []).flatMap((e, i) => v[e[0]] === e[1] && !!e[3] === first ? [['extra', i]] : []), todo = [...extra(true), ...(items ? items.o.flatMap((o, i) => v[items.id][i] ? [['item', i]] : []) : []), ...T.steps.map((_, i) => ['step', i]), ...extra(false)]; let hit = null;
        if (z) { hit = [v.col, v[z.id]]; const k = hit.join('-'); S.sold[k] = (S.sold[k] || 0) + (this.qty ? v.qty[0] : 1); } S.job = { v, who: t, day: S.day, cut: [], todo, hit }; return true; },
      task(o, [k, i]) { if (k === 'step') return T.steps[i]; if (k === 'extra') return T.extra[i][2]; const g = T.groups.find(q => q.pack); return `${N(o.v[g.id][i])} × ${g.o[i][0]}`; },
      board() { if (!S.job) return empty(); const o = S.job, dl = el('dl'), ul = el('ul', null, 'jobs cut'), z = this.size, out = [dl];
        T.groups.forEach(g => { if (g.pack) return; g.t === 'step' ? g.o.forEach((q, i) => dl.append(row(q[0], this.worth(g, q, o.v[g.id][i])))) : dl.append(row(g.l, g.o[o.v[g.id]][0])); }); dl.append(row(T.dayL, full(o.day)), row(T.whoL, o.who || T.noWho), row(T.total, `${N(this.price(o.v))} ${T.cur}`));
        if (z) { const s = el('ul', null, 'stock'); s.append(...z.o.map((q, i) => { const li = el('li', null, i === o.hit[1] ? 'hit' : ''); li.append(el('b', q[0]), el('span', this.left(i, o.hit[0]) ? `${N(this.left(i, o.hit[0]))} ${T.left}` : T.out)); return li; })); out.push(el('h3', `${T.stockL}: ${T.groups.find(g => g.id === 'col').o[o.hit[0]][0]}`), s); }
        ul.append(...o.todo.map((n, i) => { const li = el('li'), l = el('label'), c = el('input'); c.type = 'checkbox'; c.checked = o.cut.includes(i); c.dataset.i = i; c.onchange = () => { o.cut = c.checked ? [...o.cut, i] : o.cut.filter(q => q !== i); draw(); $('board').querySelector(`[data-i="${i}"]`).focus(); }; l.append(c, el('b', this.task(o, n))); li.append(l); return li; })); out.push(el('p', T.tick, 'lede'), ul); if (o.cut.length === o.todo.length) out.push(el('p', T.ready, 'ready'), again()); $('board').replaceChildren(...out); } }
  }, M = kinds[K];

  function draw() { pressed.forEach(([b, is]) => b.setAttribute('aria-pressed', is())); M.draw(); M.board(); move(); }
  function view(v) { S.view = v; $('cust').hidden = !!v; $('own').hidden = !v; $('tp').setAttribute('aria-pressed', !v); $('td').setAttribute('aria-pressed', !!v); draw(); }
  $('tp').onclick = () => view(0); $('td').onclick = () => view(1); $('see').textContent = T.see; $('see').onclick = () => { view(1); $('td').focus({ preventScroll: true }); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); };
  $('cust').onsubmit = e => { e.preventDefault(); $('see').hidden = true; if (!M.send()) return; draw(); say(T.ok); $('see').hidden = false; };
  $('cust').addEventListener('click', e => { if (e.target.closest('fieldset')) { say(''); $('see').hidden = true; } });
  if (M.init) M.init(); view(S.view);
})();
