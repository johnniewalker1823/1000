// Generato da tools/build.mjs: non modificare sw.js a mano.
const CACHE = 'mille-__VERSION__';
const FILES = __FILES__;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mille-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'aggiorna') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  // immagine condivisa da un'altra app: la mette da parte e apre Istantanea
  if (e.request.method === 'POST' && new URL(e.request.url).pathname.endsWith('/condividi')) { e.respondWith((async () => { try { const f = (await e.request.formData()).get('foto'); if (f) await (await caches.open('condivisa-1')).put('foto', new Response(f, { headers: { 'content-type': f.type } })); } catch { /* si apre comunque il gioco */ } return Response.redirect('./#/g/istantanea', 303); })()); return; }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/music\/[^/]+\.(ogg|json)$/.test(new URL(e.request.url).pathname) && !e.request.url.endsWith('index.json')) { e.respondWith(caches.open('musica-1').then(async c => { const h = await c.match(e.request); if (h) return h; const r = await fetch(e.request); if (r.status === 200) await c.put(e.request, r.clone()); return r; })); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
