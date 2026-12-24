// Generato da tools/build.mjs: non modificare sw.js a mano.
const CACHE = 'mille-d8ee3ffeba';
const FILES = ["./","css/app.css","fonts/LICENSE.txt","fonts/atkinson-hyperlegible-latin-400-normal.woff2","fonts/atkinson-hyperlegible-latin-700-normal.woff2","fonts/display.woff2","games/autostrada/game.js","games/autostrada/icon.svg","games/autostrada/meta.json","games/cerchi/game.js","games/cerchi/icon.svg","games/cerchi/meta.json","games/dungeon/game.js","games/dungeon/icon.svg","games/dungeon/meta.json","games/index.json","games/metronomo/game.js","games/metronomo/icon.svg","games/metronomo/meta.json","games/risposta/game.js","games/risposta/icon.svg","games/risposta/meta.json","games/sparano/game.js","games/sparano/icon.svg","games/sparano/meta.json","icons/192.png","icons/512.png","icons/icon.svg","index.html","js/app.js","js/audio.js","js/music.js","js/store.js","js/util.js","manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mille-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'aggiorna') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
