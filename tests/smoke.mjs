// Prova tutti i giochi in un telefono simulato. Uso: node tests/smoke.mjs [cartella-screenshot]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '..'), out = process.argv[2], MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = createServer(async (q, r) => { // sotto /1000/ come su GitHub Pages
  let p = new URL(q.url, 'http://x').pathname; if (!p.startsWith('/1000/')) { r.writeHead(404); return r.end(); } p = normalize(p.slice(6)) || '.'; if (p === '.' || p === './') p = 'index.html';
  try { const b = await readFile(join(root, p)); r.writeHead(200, { 'content-type': MIME[extname(p)] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(0);
const url = `http://localhost:${srv.address().port}/1000/`;
const br = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const errors = [], ok = (c, m) => { console.log(c ? 'ok  ' : 'NO  ', m); if (!c) process.exitCode = 1; };
const games = JSON.parse(await readFile(join(root, 'games/index.json'), 'utf8'));
async function phone() { // ogni parte ha il suo telefono, con salvataggi separati
  const cx = await br.newContext({ viewport: { width: 393, height: 780 }, hasTouch: true, isMobile: true, locale: 'it-IT' }), pg = await cx.newPage();
  pg.on('pageerror', e => errors.push(e.stack)); pg.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await pg.goto(url); await pg.waitForSelector('.tile');
  return { cx, pg, shot: n => out && pg.screenshot({ path: join(out, n + '.png') }), wait: ms => pg.waitForTimeout(ms) };
}
async function calibration() {
const { cx, pg, shot, wait } = await phone(); await wait(500); await shot('menu');
await pg.click('.go'); await pg.click('#play'); await wait(200); ok(await pg.isVisible('#tap'), 'prima partita: propone la calibrazione'); await shot('calibra');
// tocchi sintetici in ritardo di 80 ms rispetto ai colpi
const lat = await pg.evaluate(async () => {
  const tap = document.querySelector('#tap'), A = window.__mille.audio, orig = A.play; const hits = []; A.play = function (i, m, t, ...r) { if (i === 'click') hits.push(t); return orig.call(this, i, m, t, ...r); };
  const fire = () => tap.dispatchEvent(new PointerEvent('pointerdown')); fire();
  await new Promise(res => { let k = 0; const f = () => { if (hits[k] && A.ctx.currentTime >= hits[k] + .08) { fire(); if (++k === 16) return res(); } setTimeout(f, 2); }; f(); }); A.play = orig; return window.__mille.store.get('latency');
});
ok(lat > .05 && lat < .13, `calibrazione: atteso circa 80 ms, misurato ${Math.round(lat * 1000)}`);
await cx.close();
}
async function play(g, lv) {
  const { cx, pg, shot, wait } = await phone(); await pg.evaluate(() => window.__mille.store.set('latency', .02));
  await pg.goto(url + '#/'); await pg.evaluate(([id, lv]) => { const o = window.__mille.store.get('opt:' + id, {}); window.__mille.store.set('opt:' + id, { ...o, livello: lv }); }, [g.id, lv]);
  await pg.goto(url + '#/g/' + g.id); await pg.waitForSelector('#play'); if (lv === 'facile') { await wait(150); await shot(g.id + '-scheda'); }
  await pg.click('#play'); await pg.waitForFunction(() => window.__mille.run); 
  // giocatore automatico
  await pg.evaluate(id => {
    const M = window.__mille, G = M.run.game, A = M.audio, api = M.run.api; let k = 0; const now = () => A.heard(performance.now()); let done = new Set();
    window.__bot = setInterval(() => { if (G.demo) document.querySelector('.pick')?.click();
      if (!M.run || M.run.paused || M.run.done || M.run.game !== G) return; const t = now(); if (G.demo) return G.demo(t);
      if (id === 'autostrada') { const p = G.pl.pos(t); for (const q of G.notes) if (!done.has(q) && p >= q.t) { done.add(q); G.press(q.lane, t, 'b' + k); const i = 'b' + k++; } }
      if (id === 'cerchi') { const p = G.pl.pos(t); for (const q of G.objs) { if (q.t > p) break; if (q.kind === 's') { if (p < q.end) { const [x, y] = G.xy([.5, .5]); if (!G.ptr.has('s')) G.down({ id: 's', x: x + 80, y, t }); k += .25; G.move({ id: 's', x: x + Math.cos(k) * 80, y: y + Math.sin(k) * 80, t }); } continue; } if (!done.has(q)) { done.add(q); const [x, y] = G.xy(q.a); G.down({ id: 'x', x, y, t }); } if (q.st === 1) { const [x, y] = G.ball(q, p); G.move({ id: 'x', x, y, t }); } } }
      if (id === 'risposta' && G.state === 'tocca') { const w = G.phrase[G.got.length]; if (!G.got.length || t >= G.got[0] + w.b * G.spb) { const key = G.layout().find(q => q.m === w.m); G.down({ id: 1, x: key.x + key.w / 2, y: key.y + key.h - 6, t }); G.up({ id: 1 }); } }
      if (id === 'metronomo') { if (G.res) { if (t > G.res.at + 1.5) G.down({ t }); } else { const b = Math.floor((t - G.t0) / G.spb); if (b >= 0 && b > G.taps.length - 1) G.down({ t }); } }
      if (id === 'sparano') { let fx = 0, fy = (G.h * .8 - G.y) * .002; for (const b of G.bul) { const dx = G.x - b.x - b.vx * .25, dy = G.y - b.y - b.vy * .25, d = Math.hypot(dx, dy); if (d < 70) { fx += dx / d * 30 / d; fy += dy / d * 30 / d; } } fx += (180 - G.x) * .003; if (!G.ptr.size) G.down({ id: 1, x: 0, y: 0 }); const o = G.ptr.get(1); G.move({ id: 1, x: o.x + Math.max(-4, Math.min(4, fx * 3)), y: o.y + Math.max(-4, Math.min(4, fy * 3)) }); }
      if (id === 'dungeon') { const c = document.querySelector('.pick'); if (c) return c.click(); const b = Math.floor(G.pl.beat(t)); if (b >= 1 && b > G.turn && !G.busy) { // cammino minimo fino alla scala
        const Q = [[G.p.x, G.p.y]], from = new Map([[Q[0].join(), null]]); let hit; while (Q.length) { const [x, y] = Q.shift(); if (x === G.stairs[0] && y === G.stairs[1]) { hit = [x, y]; break; } for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const s = [x + a, y + c]; if (G.map[s[1]][s[0]] === 0 && !from.has(s.join())) { from.set(s.join(), [x, y]); Q.push(s); } } }
        if (!hit) { window.__stuck = true; return; } let s = hit; while (from.get(s.join()) && from.get(s.join()).join() !== [G.p.x, G.p.y].join()) s = from.get(s.join()); const was = [G.p.x, G.p.y].join() + G.kills; G.act([s[0] - G.p.x, s[1] - G.p.y], t); if (was !== [G.p.x, G.p.y].join() + G.kills) window.__moves = (window.__moves || 0) + 1; } }
    }, 4);
  }, g.id);
  await wait(1000); if (lv === 'facile') await shot(g.id + '-inizio'); await wait(11000); await shot(`${g.id}-${lv}`); await wait(g.id === 'sparano' ? 25000 : 6000); await shot(`${g.id}-${lv}-2`);
  const s = await pg.evaluate(() => { const r = window.__mille.run, G = r.game; return { done: r.done, score: Math.round(G.score ?? G.gold), combo: G.maxCombo, hit: G.hit, perf: G.perf, right: G.right, lives: G.lives, floor: G.floor, bul: G.bul?.length, hits: G.hits, round: G.round, total: G.total, r: G.r === undefined ? undefined : +G.r || 0, stuck: window.__stuck, moves: window.__moves }; });
  ok((g.id === 'dungeon' ? s.moves > 8 : s.score > 0) && !s.stuck, `${g.id} ${lv}: ${JSON.stringify(s)}`);
  if (lv === 'facile' && !s.done) { await pg.click('#pause'); ok(await pg.isVisible('text=Riprendi'), g.id + ': pausa'); const a = await pg.evaluate(() => window.__mille.audio.ctx.currentTime); await wait(300); ok(a === await pg.evaluate(() => window.__mille.audio.ctx.currentTime), g.id + ': il tempo si ferma'); await pg.click('text=Riprendi'); await wait(400); }
  await pg.evaluate(() => clearInterval(window.__bot)); await pg.goBack(); await wait(200); ok(await pg.isVisible('#play'), g.id + ': indietro torna alla scheda'); await cx.close();
}
async function full() {
const { cx, pg, shot, wait } = await phone(); await pg.evaluate(() => window.__mille.store.set('latency', .02));
// una partita completa fino ai risultati e al record
await pg.goto(url + '#/g/autostrada'); await pg.click('[data-v=cancan]'); await pg.click('[data-v=facile]'); await pg.click('#play'); await pg.waitForFunction(() => window.__mille.run);
await pg.evaluate(() => { const M = window.__mille, G = M.run.game, d = new Set(); window.__bot = setInterval(() => { const t = M.audio.heard(performance.now()), p = G.pl.pos(t); for (const q of G.notes) if (!d.has(q) && p >= q.t) { d.add(q); G.press(q.lane, t, 'b'); } }, 4); });
await pg.waitForSelector('.score', { timeout: 120000 }); await shot('risultati'); ok(await pg.isVisible('text=Nuovo record'), 'partita completa e record: ' + await pg.innerText('.score'));
await pg.click('text=Ancora'); await wait(500); ok(await pg.evaluate(() => !window.__mille.run.done), 'Ancora riavvia'); await pg.goBack(); await wait(300);
await pg.goto(url + '#/opzioni'); await wait(200); await shot('opzioni');
await cx.close();
}
async function offline() { // per ultima: spegne il server
const { cx, pg, wait } = await phone(); await pg.evaluate(() => window.__mille.store.set('latency', .02));
await pg.evaluate(() => navigator.serviceWorker.ready); await wait(500); await cx.setOffline(true); srv.close(); srv.closeAllConnections(); await pg.goto(url); await pg.waitForSelector('.tile'); await pg.goto(url + '#/g/dungeon'); await pg.click('#play'); await pg.waitForFunction(() => window.__mille.run, null, { timeout: 5000 }); ok(true, 'funziona offline');
}
// ONLY=dungeon,offline limita le prove; la calibrazione gira da sola perché misura tempi
const only = process.env.ONLY?.split(','), want = n => !only || only.includes(n);
if (want('calibrazione')) await calibration();
const jobs = [...(want('completa') ? [full] : []), ...games.filter(g => want(g.id)).flatMap(g => ['facile', 'difficile'].map(lv => () => play(g, lv)))];
await Promise.all(Array.from({ length: +process.env.JOBS || 4 }, async () => { while (jobs.length) await jobs.shift()(); }));
if (want('offline')) await offline();
ok(!errors.length, 'nessun errore' + errors.map(e => '\n' + e).join('')); await br.close(); srv.close(); srv.closeAllConnections();
