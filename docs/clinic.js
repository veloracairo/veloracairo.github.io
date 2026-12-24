(() => {
  const T = JSON.parse(document.getElementById('data').textContent), $ = i => document.getElementById(i);
  const N = n => n.toLocaleString(T.loc), two = n => T.lang === 'ar' ? n.toLocaleString('ar-EG', { minimumIntegerDigits: 2 }) : String(n).padStart(2, '0');
  const clock = m => { const h = Math.floor(m / 60); return `${N(h > 12 ? h - 12 : h)}:${two(m % 60)}`; };
  const days = []; for (let i = 1; days.length < 6; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (d.getDay() !== 5) days.push(d); }
  const fmt = (d, o) => d.toLocaleDateString(T.loc, o);
  const base = [[[600, 1], [690, 0], [840, 2], [1020, 0]], [[630, 0], [720, 3], [960, 1]], [[600, 2], [780, 0], [900, 1], [1080, 0]], [[660, 1], [870, 0], [990, 3]], [[600, 0], [750, 2], [930, 0]], [[720, 1], [810, 0], [1050, 2]]];
  const parts = [[600, 720], [720, 1020], [1020, 1200]];
  let S = { sv: 0, day: 0, time: null, view: 0, booked: [], arrived: [] };
  if (window.carry && window.carry.state) S = window.carry.state;
  window.getState = () => S;
  const list = d => [...base[d].map(([t, s], i) => ({ id: d + '-' + i, t, s, n: `${T.sample} ${N(i + 1)}` })), ...S.booked.filter(b => b.day === d).map((b, i) => ({ id: 'm' + d + '-' + i, t: b.t, s: b.s, n: b.n, mine: 1 }))].sort((a, b) => a.t - b.t);
  const free = (d, t, len) => t + len <= 1200 && list(d).every(a => t + len <= a.t || t >= a.t + T.sv[a.s][1]);
  const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; };
  const group = (box, items, on, pick) => box.replaceChildren(...items.map((kids, i) => { const b = el('button'); b.type = 'button'; b.append(...kids); b.setAttribute('aria-pressed', on(i)); b.onclick = () => { pick(i); draw(); box.children[i].focus(); }; return b; }));
  function draw() {
    const len = T.sv[S.sv][1]; if (S.time !== null && !free(S.day, S.time, len)) S.time = null;
    group($('sv'), T.sv.map(s => [el('b', s[0]), el('span', `${N(s[1])} ${T.min}`), el('small', s[2])]), i => i === S.sv, i => S.sv = i);
    const dk = days.map(d => [el('span', fmt(d, { weekday: 'short' })), el('b', fmt(d, { day: 'numeric' })), el('span', fmt(d, { month: 'short' }))]);
    group($('days'), dk, i => i === S.day, i => S.day = i);
    group($('dd'), dk.map(k => k.map(x => x.cloneNode(true))), i => i === S.day, i => S.day = i);
    $('times').replaceChildren(...parts.map(([a, z], pi) => {
      const p = el('div', null, 'part'), box = el('div', null, 'slots'); p.append(el('p', T.parts[pi]), box);
      for (let t = a; t < z; t += 30) if (free(S.day, t, len)) { const b = el('button', clock(t)); b.type = 'button'; b.dataset.t = t; b.setAttribute('aria-pressed', S.time === t); b.onclick = () => { S.time = t; $('say').textContent = ''; $('seeit').hidden = true; draw(); document.querySelector(`[data-t="${t}"]`).focus(); }; box.append(b); }
      if (!box.children.length) box.append(el('p', T.full)); return p; }));
    const rows = [[$('sv').closest('fieldset').firstChild.textContent, T.sv[S.sv][0]], [$('days').closest('fieldset').firstChild.textContent, fmt(days[S.day], { weekday: 'long', day: 'numeric', month: 'long' })], [$('times').closest('fieldset').firstChild.textContent, S.time === null ? '–' : `${clock(S.time)} – ${clock(S.time + len)}`]];
    $('sum').replaceChildren(...rows.map(([a, b]) => { const d = el('div'); d.append(el('dt', a), el('dd', b)); return d; }));
    desk();
  }
  function desk() {
    const l = list(S.day); $('dt').replaceChildren(`${fmt(days[S.day], { weekday: 'long', day: 'numeric', month: 'long' })}`, el('small', `${N(l.length)} ${T.cnt}`));
    const g = $('grid'); g.replaceChildren(); for (let h = 10; h < 20; h++) { const r = el('div', null, 'hr'); r.append(el('span', clock(h * 60))); g.append(r); }
    const pad = innerWidth <= 560 ? '1.2rem' : '1.4rem';
    l.forEach(a => { const len = T.sv[a.s][1], d = el('div', null, 'ap' + (a.mine ? ' mine' : '') + (S.arrived.includes(a.id) ? ' in' : '')); d.style.top = `calc(${pad} + var(--h) * ${(a.t - 600) / 60} + 2px)`; d.style.height = `calc(var(--h) * ${len / 60} - 4px)`;
      const b = el('button', S.arrived.includes(a.id) ? T.here : T.arr); b.type = 'button'; b.onclick = () => { S.arrived = S.arrived.includes(a.id) ? S.arrived.filter(x => x !== a.id) : [...S.arrived, a.id]; desk(); g.querySelector(`[data-id="${a.id}"]`).focus(); }; b.dataset.id = a.id; b.setAttribute('aria-label', `${b.textContent}: ${a.n}`);
      d.append(el('b', a.n), el('span', `${T.sv[a.s][0]}, ${clock(a.t)}${a.mine ? `. ${T.neu}` : ''}`), b); g.append(d); });
  }
  const view = v => { S.view = v; $('pat').hidden = !!v; $('desk').hidden = !v; $('tp').setAttribute('aria-pressed', !v); $('td').setAttribute('aria-pressed', !!v); };
  $('tp').onclick = () => view(0); $('td').onclick = () => view(1);
  $('seeit').textContent = T.see; $('seeit').onclick = () => { view(1); $('td').focus(); scrollTo({ top: 0 }); };
  $('f').onsubmit = e => { e.preventDefault(); const n = $('pname').value.trim(); if (S.time === null) { $('say').textContent = T.needT; return; } if (!n) { $('say').textContent = T.needN; $('pname').focus(); return; }
    S.booked.push({ day: S.day, t: S.time, s: S.sv, n }); S.time = null; draw(); $('say').textContent = T.ok; $('seeit').hidden = false; };
  draw(); view(S.view);
})();
