// Shared by every page: language switch, app tabs, installing, updates and offline.
(() => {
  const page = document.body.dataset.page, key = 'velora-carry', root = document.documentElement, $ = q => document.querySelector(q);
  const T = JSON.parse(document.getElementById('app').textContent), R = document.body.dataset.root;
  // Language: remembers the choice, stays on the same page, and carries over what was typed or chosen.
  try { const c = JSON.parse(sessionStorage.getItem(key) || 'null'); sessionStorage.removeItem(key); if (c && c.page === page) window.carry = c; } catch (e) {}
  document.querySelectorAll('.lang').forEach(a => a.addEventListener('click', e => {
    const fields = {}; document.querySelectorAll('input[id],select[id],textarea[id]').forEach(f => { if (f.type !== 'range') fields[f.id] = f.value; });
    const max = root.scrollHeight - innerHeight;
    try { localStorage.setItem('velora-language', a.dataset.lang); sessionStorage.setItem(key, JSON.stringify({ page, fields, at: max > 0 ? scrollY / max : 0, state: window.getState ? window.getState() : null })); } catch (err) {}
    if (location.hash || location.search) { e.preventDefault(); location.href = a.href; }
  }));
  addEventListener('load', () => { const c = window.carry; if (!c) return; for (const id in c.fields) { const f = document.getElementById(id); if (f) f.value = c.fields[id]; } scrollTo({ top: c.at * (root.scrollHeight - innerHeight), behavior: 'instant' }); });

  // Tabs follow the section on screen.
  const tabs = [...document.querySelectorAll('.tabs a[data-at]')];
  if (page === 'home' && tabs.length) { const secs = tabs.map(a => document.getElementById(a.dataset.at)), on = () => { let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) k = i; }); tabs.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }; addEventListener('scroll', on, { passive: true }); on(); }

  // Installing
  const app = matchMedia('(display-mode:standalone)').matches || navigator.standalone === true, ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  root.classList.toggle('is-app', app); let ask = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; }); addEventListener('appinstalled', () => { root.classList.add('is-app'); ask = null; });
  const how = $('#how'); document.querySelectorAll('[data-install]').forEach(b => b.onclick = async () => { if (ask) { ask.prompt(); await ask.userChoice; ask = null; return; } how.dataset.os = ios ? 'ios' : 'other'; how.showModal(); });
  if (how) how.addEventListener('click', e => { if (e.target === how || e.target.closest('[data-close]')) how.close(); });

  // Offline and updates. A new version waits until the visitor accepts it.
  const bar = $('#note'), note = (text, act, fn) => { bar.firstElementChild.textContent = text; const b = bar.lastElementChild; b.hidden = !act; b.textContent = act || ''; b.onclick = fn; bar.hidden = false; };
  const net = () => { if (!navigator.onLine) note(T.off); else if (!bar.lastElementChild.onclick) bar.hidden = true; }; addEventListener('online', net); addEventListener('offline', net); net();
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'saved' && !bar.lastElementChild.onclick) note(T.off); }); navigator.serviceWorker.startMessages();
  addEventListener('load', async () => { try {
    const had = !!navigator.serviceWorker.controller, r = await navigator.serviceWorker.register(R + 'sw.js', { scope: R }); let go = false;
    const ready = w => note(T.upd, T.updBtn, () => { go = true; w.postMessage('go'); });
    if (r.waiting && had) ready(r.waiting);
    r.addEventListener('updatefound', () => { const w = r.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) ready(w); }); });
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (go) location.reload(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
  } catch (e) {} });
})();
