// Velora offline support. Built by src/build.mjs, which fills in the version and the file list.
const V = '__V__', SHELL = 'velora-shell-' + V, SEEN = 'velora-seen-2', FILES = __FILES__;
const at = p => new URL(p, registration.scope).href;
addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(at(f), { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k === 'velora-seen' || (k.startsWith('velora-shell-') && k !== SHELL)) await caches.delete(k); await clients.claim(); })()));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
const keep = async (r, res) => { if (res.ok) { const c = await caches.open(SEEN); await c.put(r, res.clone()); const ks = await c.keys(); for (const k of ks.slice(0, Math.max(0, ks.length - 90))) await c.delete(k); } return res; };
// Tells the page it is a saved copy; phones often claim to be online when nothing loads.
const tell = async id => { for (const ms of [900, 1600]) { await new Promise(y => setTimeout(y, ms)); const c = id && await clients.get(id); if (c) c.postMessage('saved'); } };
// Pages: fresh when the network answers within 4 seconds, otherwise the saved copy, otherwise the offline page.
async function pageFor(r, e) {
  const net = fetch(r).then(x => keep(r, x).catch(() => x)), saved = async () => (await caches.match(r, { ignoreSearch: true }));
  try { return await Promise.race([net, new Promise((_, no) => setTimeout(no, 4000))]); }
  catch { const s = await saved(); if (s) { e.waitUntil(tell(e.resultingClientId)); return s; } try { return await net; } catch { return caches.match(at(r.url.includes('/en/') ? 'en/offline/index.html' : 'offline/index.html')); } }
}
addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/')) return;
  if (r.mode === 'navigate') return e.respondWith(pageFor(r, e));
  // One retry, so a momentary failure never leaves a page without its styles.
  const net = () => fetch(r).catch(() => new Promise(y => setTimeout(y, 350)).then(() => fetch(r)));
  e.respondWith(caches.match(r).catch(() => null).then(s => s || net().then(x => { if (x.status === 200) e.waitUntil(keep(r, x.clone()).catch(() => {})); return x; })));
});
