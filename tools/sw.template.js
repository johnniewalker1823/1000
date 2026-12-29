// Generato da tools/build.mjs: non modificare sw.js a mano.
// versione 'mille-__VERSION__'
const DATA = '__DATA__', FILES = __FILES__; // [percorso, impronta del contenuto]
// Un archivio solo, che resta da una versione all'altra: ogni file sta sotto «percorso?v=impronta». Aggiornare vuol dire scaricare i file cambiati e basta,
// e trovare un file non costringe a scorrere tutti gli altri (con ignoreSearch il telefono li apre uno per uno).
const CASA = 'mille-file', VERS = new Map(FILES), chiave = f => `${f}?v=${VERS.get(f)}`, assoluta = k => new URL(k, self.registration.scope).href;
const impronta = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 6).map(x => x.toString(16).padStart(2, '0')).join('');
const avvisa = async m => { for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(m); };
// si scarica piano, e ci si ferma mentre qualcuno tocca lo schermo: a tutta forza il menu e i giochi andavano a scatti. Di corsa solo la prima volta o se lo si chiede dalle Opzioni
let tocco = 0, corsa = !self.registration.active, gioca = false; const dormi = t => new Promise(q => setTimeout(q, t));
const calma = async inizio => { if (corsa) return; await dormi(gioca ? 220 : 45); while (!corsa && Date.now() - tocco < 900 && Date.now() - inizio < 12e4) await dormi(150); };
const vecchie = async () => (await caches.keys()).filter(k => k.startsWith('mille-') && k !== CASA);
async function installa() {
  const c = await caches.open(CASA), ho = new Set((await c.keys()).map(r => r.url)), prima = await Promise.all((await vecchie()).map(k => caches.open(k))), coda = FILES.map(x => x[0]).filter(f => !ho.has(assoluta(chiave(f)))), tot = coda.length; let fatti = 0, err = null;
  const uno = async f => { const h = VERS.get(f);
    for (const v of prima) { const r = await v.match(f); if (r && r.headers.get('x-h') === h) return c.put(chiave(f), r); } // solo la prima volta: dal vecchio archivio
    for (let k = 0; ; k++) try { const r = await fetch(chiave(f), { cache: 'reload' }); if (!r.ok) throw new Error('rete'); const b = await r.arrayBuffer(); if (await impronta(b) !== h) throw new Error('vecchio'); return await c.put(chiave(f), new Response(b, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream', 'x-h': h } })); } catch (e) { if (k > 1) throw e; await new Promise(q => setTimeout(q, 800 * (k + 1))); }
  };
  const inizio = Date.now(), passo = Math.max(1, Math.min(20, Math.ceil(tot / 50))); await Promise.all(Array.from({ length: 6 }, async (_, n) => { while (coda.length && !err) { if (n && !corsa) { await dormi(400); continue; } await calma(inizio); if (!coda.length) break; try { await uno(coda.shift()); } catch (e) { err = e; } if (++fatti % passo === 0) avvisa({ scarico: fatti / tot }); } }));
  if (err) { avvisa({ guasto: 1 }); throw err; }
}
self.addEventListener('install', e => e.waitUntil(installa()));
// quando la versione nuova entra in servizio si buttano i file che non servono più
self.addEventListener('activate', e => e.waitUntil((async () => { await self.clients.claim(); const c = await caches.open(CASA), buoni = new Set(FILES.map(x => assoluta(chiave(x[0])))); for (const r of await c.keys()) if (!buoni.has(r.url)) await c.delete(r); for (const k of await vecchie()) await caches.delete(k); })()));
self.addEventListener('message', e => { if (e.data === 'aggiorna') self.skipWaiting(); if (e.data === 'tocco') tocco = Date.now(); if (e.data === 'corsa') corsa = true; if (e.data?.gioca !== undefined) gioca = e.data.gioca; if (e.data === 'versione') e.source?.postMessage({ versione: DATA }); });
let casa;
self.addEventListener('fetch', e => {
  // immagine o canzoni condivise da un'altra app: le mette da parte e apre Istantanea o La tua musica
  if (e.request.method === 'POST' && new URL(e.request.url).pathname.endsWith('/condividi')) { e.respondWith((async () => { try { const D = await e.request.formData(), B = D.getAll('brani').filter(x => x.size), f = D.get('foto'); if (B.length) { const c = await caches.open('condivisa-1'); for (let i = 0; i < B.length; i++) await c.put('brano-' + i, new Response(B[i], { headers: { 'content-type': B[i].type || 'audio/mpeg', 'x-nome': encodeURIComponent(B[i].name) } })); return Response.redirect('./#/miamusica', 303); } if (f) await (await caches.open('condivisa-1')).put('foto', new Response(f, { headers: { 'content-type': f.type } })); } catch { /* si apre comunque il gioco */ } return Response.redirect('./#/g/istantanea', 303); })()); return; }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/music\/[^/]+\.(ogg|json)$/.test(new URL(e.request.url).pathname) && !e.request.url.endsWith('index.json')) { e.respondWith(caches.open('musica-1').then(async c => { const h = await c.match(e.request); if (h) return h; const r = await fetch(e.request); if (r.status === 200) await c.put(e.request, r.clone()); return r; })); return; }
  const u = new URL(e.request.url), p = decodeURI(u.href.split(/[?#]/)[0]).slice(self.registration.scope.length), f = [p || './', 'index.html'].slice(0, p ? 1 : 2).find(x => VERS.has(x));
  if (f) e.respondWith((casa ||= caches.open(CASA)).then(c => c.match(chiave(f))).then(r => r || fetch(e.request)));
});
