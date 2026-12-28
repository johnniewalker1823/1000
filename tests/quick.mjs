// FINE=1 T=150000 aspetta la fine della partita; LV=difficile cambia livello; BRANO=reg:funk sceglie il brano.
// Prova rapida: avvia ogni gioco, lo gioca col suo demo() e poi con tocchi a caso. Uso: PART=0/3 node tests/quick.mjs [screenshot]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '..'), out = process.argv[2], MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const p = new URL(q.url, 'http://x').pathname, b = await readFile(join(root, p === '/' ? 'index.html' : p)); r.writeHead(200, { 'content-type': MIME[extname(p)] || (p === '/' ? 'text/html' : 'application/octet-stream') }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
const url = `http://localhost:${srv.address().port}/`, only = process.env.ONLY?.split(','), [part, parts] = (process.env.PART || '0/1').split('/').map(Number), T = +process.env.T || 11000;
const games = JSON.parse(await readFile(join(root, 'games/index.json'), 'utf8')).filter((g, i) => only ? only.includes(g.id) : i % parts === part);
const br = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), jobs = [...games]; let bad = 0;
await Promise.all(Array.from({ length: +process.env.JOBS || 3 }, async () => { while (jobs.length) {
  const g = jobs.shift(), cx = await br.newContext({ viewport: { width: 393, height: 780 }, hasTouch: true, serviceWorkers: 'block' }), pg = await cx.newPage(), err = []; pg.on('pageerror', e => err.push(e.stack.split('\n').slice(0, 4).join(' '))); pg.on('console', m => m.type() === 'error' && err.push(m.text()));
  await pg.goto(url); await pg.waitForSelector('.tile'); await pg.evaluate(([id, lv, br]) => { __mille.store.set('latency', .02); const o = {}; if (lv) o.livello = lv; if (br) o.brano = br; __mille.store.set('opt:' + id, o); }, [g.id, process.env.LV || '', process.env.BRANO || '']);
  await pg.goto(url + '#/g/' + g.id); await pg.click('#play'); await pg.waitForFunction(() => __mille.run); if (process.env.BRANO) console.log('    ', g.id, await pg.evaluate(() => __mille.run.game.song?.title)); await pg.evaluate(() => { const G = __mille.run.game; if (G.demo) window.bot = setInterval(() => { document.querySelector('.pick')?.click(); if (__mille.run?.game === G && !__mille.run.paused && !__mille.run.done) G.demo(__mille.audio.heard(performance.now())); }, 6); });
  await pg.waitForTimeout(1300); if (out) await pg.screenshot({ path: join(out, g.id + '-0.png') }); await (process.env.FINE ? pg.waitForFunction(() => __mille.run?.done, null, { timeout: T }).catch(() => 0) : pg.waitForTimeout(T)); if (out) await pg.screenshot({ path: join(out, g.id + '-1.png') });
  const s = await pg.evaluate(async () => { const r = __mille.run, G = r.game; let n = 0; const t0 = performance.now(); await new Promise(f => { const k = () => { n++; performance.now() - t0 < 700 ? requestAnimationFrame(k) : f(); }; k(); }); return { score: Math.round(G.score ?? G.gold), hits: G.hits, round: G.round, lives: G.lives, done: r.done, fps: Math.round(n / .7) }; });
  // tocchi e trascinamenti a caso: non devono causare errori
  await pg.evaluate(async () => { clearInterval(window.bot); const c = document.querySelector('#cv'), ev = (t, id, x, y) => c.dispatchEvent(new PointerEvent(t, { pointerId: id, clientX: x, clientY: y, bubbles: true, cancelable: true })); for (let i = 0; i < 90; i++) { document.querySelector('.pick')?.click(); const id = 1 + i % 3; let x = Math.random() * 393, y = Math.random() * 780; ev('pointerdown', id, x, y); for (let k = 0; k < 4; k++) { x += Math.random() * 60 - 30; y += Math.random() * 60 - 30; ev('pointermove', id, x, y); } if (i % 5) ev('pointerup', id, x, y); await new Promise(r => setTimeout(r, 22)); } });
  const ok = !err.length && (s.score > 0 || s.hits > 0 || !['ritmici', 'musica', 'chord'].includes(g.family)); // negli altri generi i primi secondi possono dare zero punti
  if (!ok) bad++; console.log(ok ? 'ok ' : 'NO ', g.id, JSON.stringify(s), [...new Set(err)].slice(0, 3).join('\n   ')); await cx.close();
} }));
await br.close(); srv.close(); process.exitCode = bad ? 1 : 0;
