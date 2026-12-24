// Language switch: remembers the choice, stays on the same page, and carries over
// the scroll position and anything the visitor has already filled in or selected.
(() => {
  const page = document.body.dataset.page, key = 'velora-carry';
  try {
    const c = JSON.parse(sessionStorage.getItem(key) || 'null');
    sessionStorage.removeItem(key);
    if (c && c.page === page) window.carry = c;
  } catch (e) {}
  document.querySelectorAll('.lang').forEach(a => a.addEventListener('click', e => {
    const fields = {};
    document.querySelectorAll('input[id],select[id],textarea[id]').forEach(f => { if (f.type !== 'range') fields[f.id] = f.value; });
    const max = document.documentElement.scrollHeight - innerHeight;
    try {
      localStorage.setItem('velora-lang', a.dataset.lang);
      sessionStorage.setItem(key, JSON.stringify({ page, fields, at: max > 0 ? scrollY / max : 0, state: window.getState ? window.getState() : null }));
    } catch (err) {}
    if (location.hash || location.search) { e.preventDefault(); location.href = a.href + location.search; }
  }));
  addEventListener('load', () => {
    const c = window.carry; if (!c) return;
    for (const id in c.fields) { const f = document.getElementById(id); if (f) f.value = c.fields[id]; }
    scrollTo({ top: c.at * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' });
  });

  // Navigation: shrinks after scrolling, back-to-top appears further down.
  const root = document.documentElement, on = () => { root.classList.toggle('small-nav', scrollY > 40); root.classList.toggle('far', scrollY > innerHeight * 1.5); };
  addEventListener('scroll', on, { passive: true }); on();
  const drop = document.querySelector('.drop'), fine = matchMedia('(hover:hover) and (pointer:fine)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (drop) {
    const b = drop.firstElementChild, set = v => b.setAttribute('aria-expanded', v); let byHover = 0;
    b.onclick = () => { if (Date.now() - byHover < 400) return; set(b.getAttribute('aria-expanded') !== 'true'); };
    if (fine) { drop.onpointerenter = () => { byHover = Date.now(); set(true); }; drop.onpointerleave = () => set(false); }
    drop.addEventListener('focusout', e => { if (e.relatedTarget && !drop.contains(e.relatedTarget)) set(false); });
    drop.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); b.focus(); } });
  }
  if (calm) return;
  // Sections ease in once. Anything already on screen, or without JavaScript, is simply visible.
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add('seen'); e.target.classList.remove('wait'); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.live h2,.stage>*:not(.hint),.work .lead,.serv h2,.spot,.proc h2,.proc li,.faq h2,details,.contact>*,.parts>*,.pair').forEach(e => { if (e.getBoundingClientRect().top < innerHeight) return; e.style.setProperty('--d', [...e.parentElement.children].indexOf(e) % 4 * .08 + 's'); e.classList.add('wait'); io.observe(e); });
  if (!fine) return;
  // Magnetic main button.
  document.querySelectorAll('#cta,.pend .btn,#form .btn').forEach(b => { b.style.transition = 'background .2s,translate .35s cubic-bezier(.2,.8,.2,1)'; b.onpointermove = e => { const r = b.getBoundingClientRect(); b.style.translate = (e.clientX - r.left - r.width / 2) * .22 + 'px ' + (e.clientY - r.top - r.height / 2) * .3 + 'px'; }; b.onpointerleave = () => b.style.translate = ''; });
  // Light that follows the mouse across the services.
  const cols = document.querySelector('.cols'); if (cols) cols.onpointermove = e => cols.querySelectorAll('.spot').forEach(c => { const r = c.getBoundingClientRect(); c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px'); });
  // Project screens tilt towards the mouse.
  document.querySelectorAll('.pan').forEach(p => { p.onpointermove = e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; p.style.setProperty('--ry', x * 9 + 'deg'); p.style.setProperty('--rx', y * -7 + 'deg'); p.style.setProperty('--tx', x * -26 + 'px'); p.style.setProperty('--ty', y * -18 + 'px'); }; p.onpointerleave = () => ['--rx', '--ry', '--tx', '--ty'].forEach(v => p.style.removeProperty(v)); });
  // Cursor over the opening panels.
  const reel = document.querySelector('.reel');
  if (reel) { const c = document.createElement('div'); c.className = 'chip'; c.setAttribute('aria-hidden', 'true'); c.textContent = reel.dataset.cursor; document.body.append(c); root.classList.add('has-chip'); reel.onpointermove = e => { c.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; c.classList.add('show'); }; reel.onpointerleave = () => c.classList.remove('show'); addEventListener('scroll', () => c.classList.remove('show'), { passive: true }); }
})();
