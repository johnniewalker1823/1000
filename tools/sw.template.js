// Generato da tools/build.mjs: non modificare sw.js a mano.
const CACHE = 'mille-__VERSION__';
const DATA = '__DATA__', FILES = __FILES__; // [percorso, impronta del contenuto]
// Aggiornamento: si scaricano solo i file cambiati, gli altri si copiano dalla versione che c'è già. Se la rete cade, la volta dopo riprende da dove era.
const impronta = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 6).map(x => x.toString(16).padStart(2, '0')).join('');
const avvisa = async m => { for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(m); };
async function installa() {
  const c = await caches.open(CACHE), vecchie = await Promise.all((await caches.keys()).filter(k => k.startsWith('mille-') && k !== CACHE).map(k => caches.open(k))), coda = [...FILES]; let fatti = 0, err = null;
  const uno = async ([f, h]) => {
    for (const v of [c, ...vecchie]) { const r = await v.match(f); if (r && r.headers.get('x-h') === h) { if (v !== c) await c.put(f, r); return; } }
    for (let k = 0; ; k++) try { const r = await fetch(`${f}?v=${h}`, { cache: 'reload' }); if (!r.ok) throw new Error('rete'); const b = await r.arrayBuffer(); if (await impronta(b) !== h) throw new Error('vecchio'); await c.put(f, new Response(b, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream', 'x-h': h } })); return; } catch (e) { if (k > 1) throw e; await new Promise(q => setTimeout(q, 800 * (k + 1))); }
  };
  await Promise.all(Array.from({ length: 8 }, async () => { while (coda.length && !err) { try { await uno(coda.shift()); } catch (e) { err = e; } if (++fatti % 20 === 0) avvisa({ scarico: fatti / FILES.length }); } }));
  if (err) { avvisa({ guasto: 1 }); throw err; }
}
self.addEventListener('install', e => e.waitUntil(installa()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mille-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'aggiorna') self.skipWaiting(); if (e.data === 'versione') e.source?.postMessage({ versione: DATA }); });
self.addEventListener('fetch', e => {
  // immagine condivisa da un'altra app: la mette da parte e apre Istantanea
  if (e.request.method === 'POST' && new URL(e.request.url).pathname.endsWith('/condividi')) { e.respondWith((async () => { try { const f = (await e.request.formData()).get('foto'); if (f) await (await caches.open('condivisa-1')).put('foto', new Response(f, { headers: { 'content-type': f.type } })); } catch { /* si apre comunque il gioco */ } return Response.redirect('./#/g/istantanea', 303); })()); return; }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/music\/[^/]+\.(ogg|json)$/.test(new URL(e.request.url).pathname) && !e.request.url.endsWith('index.json')) { e.respondWith(caches.open('musica-1').then(async c => { const h = await c.match(e.request); if (h) return h; const r = await fetch(e.request); if (r.status === 200) await c.put(e.request, r.clone()); return r; })); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
