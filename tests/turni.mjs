// Gioca molte partite intere dei giochi a turni col giocatore automatico, senza attese.
// Uso: ONLY=scalata,poker N=6 LV=medio OPT='{"giocatori":"4"}' node tests/turni.mjs [cartella-screenshot]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '..'), out = process.argv[2], MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const p = new URL(q.url, 'http://x').pathname, b = await readFile(join(root, p === '/' ? 'index.html' : p)); r.writeHead(200, { 'content-type': MIME[extname(p)] || (p === '/' ? 'text/html' : 'application/octet-stream') }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
const url = `http://localhost:${srv.address().port}/`, only = process.env.ONLY?.split(','), N = +process.env.N || 5, MAX = +process.env.MAX || 9000;
const all = JSON.parse(await readFile(join(root, 'games/index.json'), 'utf8')), games = []; for (const g of all) if (only ? only.includes(g.id) : (await readFile(join(root, `games/${g.id}/game.js`), 'utf8')).includes('tavolo.js')) games.push(g);
const br = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), jobs = [...games]; let bad = 0;
await Promise.all(Array.from({ length: +process.env.JOBS || 3 }, async () => { while (jobs.length) {
  const g = jobs.shift(), cx = await br.newContext({ viewport: { width: 393, height: 780 }, hasTouch: true, serviceWorkers: 'block', deviceScaleFactor: 1 }), pg = await cx.newPage(), err = []; pg.on('pageerror', e => err.push(e.stack.split('\n').slice(0, 4).join(' '))); pg.on('console', m => m.type() === 'error' && err.push(m.text()));
  await pg.goto(url); await pg.waitForSelector('.tile'); await pg.evaluate(([id, lv, o]) => { __mille.store.set('latency', .02); __mille.store.set('opt:' + id, { ...(lv && { livello: lv }), ...o }); }, [g.id, process.env.LV || '', JSON.parse(process.env.OPT || '{}')]); await pg.goto(url + '#/g/' + g.id); await pg.click('#play');
  const res = [];
  try {
    await pg.waitForFunction(() => __mille.run, null, { timeout: 8000 }); await pg.waitForTimeout(400); if (out) await pg.screenshot({ path: join(out, g.id + '-0.png') });
    for (let i = 0; i < N; i++) { const r = await pg.evaluate(async MAX => { const R = __mille.run, G = R.game; let k = 0, larg = 0, T = (G.now || 0) + 1; R.paused = true; cancelAnimationFrame(R.raf); __mille.audio.play = () => {}; const t0 = performance.now(); while (!R.done && k < MAX && performance.now() - t0 < 9000) { G.passo(); k++; if (!R.done) for (let z = 0; z < 4 && !R.done; z++) G.frame(T += .25); if (k % 40 === 0) { larg = Math.max(larg, G.el.scrollWidth - G.el.clientWidth); await new Promise(f => setTimeout(f)); } } return { k, done: R.done, p: Math.round(G.score), st: +(document.querySelector('.starrow')?.ariaLabel?.[0] ?? -1), larg, ora: R.done ? '' : G.el.innerText.slice(0, 160) }; }, MAX);
      res.push(r); if (err.length > 4) break; if (!r.done) break; if (i < N - 1) { await pg.click('text=/^Ancora$/'); await pg.waitForTimeout(120); if (i === 0 && out) { await pg.evaluate(() => { const G = __mille.run.game; for (let i = 0; i < 25 && !__mille.run.done; i++) G.passo(); }); await pg.waitForTimeout(1100); await pg.screenshot({ path: join(out, g.id + '-1.png') }); } } }
    // esce a metà partita e riprende da dove era
    if (await pg.evaluate(() => __mille.run?.done)) { await pg.click('text=/^Ancora$/'); await pg.waitForTimeout(150); }
    const st = await pg.evaluate(() => { const G = __mille.run.game; for (let i = 0; i < 6 && !__mille.run.done; i++) G.passo(); return __mille.run.done ? null : JSON.stringify(G.s); });
    if (st) { await pg.goBack(); await pg.waitForSelector('#nuova:not([hidden])', { timeout: 3000 }); await pg.click('#play'); await pg.waitForFunction(() => __mille.run, null, { timeout: 4000 }); if (st !== await pg.evaluate(() => JSON.stringify(__mille.run.game.s))) err.push('ripresa diversa dalla partita lasciata'); }
  } catch (e) { err.push(String(e).split('\n')[0]); }
  const ok = !err.length && res.length && res.every(r => r.done && r.larg < 2); if (!ok) bad++;
  console.log(ok ? 'ok ' : 'NO ', g.id, 'stelle', res.map(r => r.st).join(''), 'mosse', res.map(r => r.k).join(' '), 'punti', res.map(r => r.p).join(' '), res.some(r => r.larg > 1) ? 'TROPPO LARGO' : '', res.filter(r => !r.done).map(r => 'FERMO: ' + r.ora.replace(/\n/g, ' / ')).join(), [...new Set(err)].slice(0, 3).join('\n   ')); await cx.close();
} }));
await br.close(); srv.close(); process.exitCode = bad ? 1 : 0;
