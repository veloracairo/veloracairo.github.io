// Velora offline support. Built by src/build.mjs, which fills in the version and the file list.
const V = '8ca83611ab', SHELL = 'velora-shell-' + V, SEEN = 'velora-seen-' + V, FILES = ["./","en/","ar/","offline/index.html","en/offline/index.html","base.css?v=d29c1f8b","home.css?v=bc75d9f8","home.js?v=e78fd624","site.js?v=bf2a8175","scroll.js?v=96dfd917","scene.js?v=e7102263","models/car.glb","models/flowers.glb","favicon.svg","manifest.webmanifest","en/manifest.webmanifest","fonts/mona.woff2","fonts/plex-ar-400.woff2","fonts/plex-ar-600.woff2","img/side-cup-a.webp","img/side-shelf-a.webp","img/side-shelf-b.webp","img/side-car-a.webp","img/side-car-b.webp","img/side-bloom-a.webp","img/side-bloom-b.webp","img/side-hair-a.webp","img/side-hair-b.webp","img/side-abaya-a.webp","img/side-abaya-b.webp","img/side-shoe-a.webp","img/side-shoe-b.webp","img/side-shirt-a.webp","img/side-shirt-b.webp","img/side-pharma-a.webp","img/side-pharma-b.webp","img/side-watch-a.webp","img/side-watch-b.webp","img/close-garage.webp","img/close-flowers.webp","img/close-salon.webp","img/close-abaya-shop.webp","img/close-shoes.webp","img/close-clothing.webp","img/close-pharmacy.webp","img/close-accessories.webp","img/close-koshary.webp","img/close-workshop.webp","img/close-clinic-en.webp","img/close-clinic-ar.webp","img/abayas-home-en.webp","img/abayas-phone-en.webp","img/abayas-home-ar.webp","img/abayas-phone-ar.webp","img/layer-0.webp","img/layer-1.webp","img/layer-2.webp","img/layer-3.webp","img/layer-4.webp","img/layer-5.webp","app/icon-192.png"];
const at = p => new URL(p, registration.scope).href;
addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(at(f), { cache: 'reload' }))))));
// After an update nothing old is kept. Pages opened before are fetched again with their styles, so they still work offline.
addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => /^velora-(seen|shell-)/.test(k) && k !== SHELL && k !== SEEN), pages = new Set();
  for (const k of old) { if (k.startsWith('velora-seen')) for (const r of await (await caches.open(k)).keys()) { const u = new URL(r.url); if (u.pathname.endsWith('/')) pages.add(u.origin + u.pathname); } await caches.delete(k); }
  await clients.claim(); const c = await caches.open(SEEN);
  for (const p of pages) try {
    const x = await fetch(p, { cache: 'no-cache' }); if (!x.ok) continue; const h = await x.clone().text(); await c.put(p, x);
    for (const [, f] of h.matchAll(/(?:href|src)="([^"]+\.(?:css|js)\?v=[^"]+)"/g)) { const u = new URL(f, p).href; if (!await saved(u)) { const y = await fetch(u); if (y.ok) await c.put(u, y); } }
  } catch {}
})()));
// Only this version's copies count.
const saved = async (r, o) => { for (const k of [SHELL, SEEN]) { const x = await (await caches.open(k)).match(r, o); if (x) return x; } };
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
const keep = async (r, res) => { if (res.ok) { const c = await caches.open(SEEN); await c.put(r, res.clone()); const ks = await c.keys(); for (const k of ks.slice(0, Math.max(0, ks.length - 90))) await c.delete(k); } return res; };
// Tells the page it is a saved copy; phones often claim to be online when nothing loads.
const tell = async id => { for (const ms of [900, 1600]) { await new Promise(y => setTimeout(y, ms)); const c = id && await clients.get(id); if (c) c.postMessage('saved'); } };
// Pages: fresh when the network answers within 4 seconds, otherwise the saved copy, otherwise the offline page.
async function pageFor(r, e) {
  const net = fetch(r).then(x => keep(r, x).catch(() => x)), held = async () => await (await caches.open(SEEN)).match(r, { ignoreSearch: true }) || saved(r, { ignoreSearch: true });
  try { return await Promise.race([net, new Promise((_, no) => setTimeout(no, 4000))]); }
  catch { const s = await held(); if (s) { e.waitUntil(tell(e.resultingClientId)); return s; } try { return await net; } catch { return saved(at(r.url.includes('/en/') ? 'en/offline/index.html' : 'offline/index.html')); } }
}
addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/')) return;
  if (r.mode === 'navigate') return e.respondWith(pageFor(r, e));
  // One retry, so a momentary failure never leaves a page without its styles.
  // Files without a version in their address are checked with the server, so an old copy is never saved again.
  const get = () => u.search ? fetch(r) : fetch(r, { cache: 'no-cache' }), net = () => get().catch(() => new Promise(y => setTimeout(y, 350)).then(get));
  e.respondWith(saved(r).catch(() => null).then(s => s || net().then(x => { if (x.status === 200) e.waitUntil(keep(r, x.clone()).catch(() => {})); return x; })));
});
