// Lo schema del cruciverba si trova sempre, in ogni lingua, livello e griglia, anche su un telefono lento. LINGUA=de,ru node tests/cruciverba.mjs
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { createRequire } from 'node:module';
const { chromium } = createRequire('/')('playwright'), root = join(import.meta.dirname, '..'), M = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = createServer(async (q, r) => { try { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p === '/') p = '/index.html'; const b = await readFile(join(root, p)); r.writeHead(200, { 'content-type': M[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0); await new Promise(r => srv.once('listening', r));
const b = await chromium.launch(); let ko = 0;
await Promise.all((process.env.LINGUA || 'it,en,de,ru,zh').split(',').map(async l => {
  for (const [livello, lato, schema] of [['facile', '9', 'normale'], ['difficile', '9', 'normale'], ['medio', '7', 'cieco'], ['medio', '11', 'normale']]) {
    const c = await b.newContext({ viewport: { width: 393, height: 780 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), p = await c.newPage(); let err = ''; p.on('pageerror', e => { err = e.message; });
    await p.addInitScript(o => { localStorage.setItem('mille:skipcal', 'true'); localStorage.setItem('mille:opt:cruciverba', o); }, JSON.stringify({ lingua: l, hsk: '3', livello, lato, schema, ai: 'no' }));
    await p.goto(`http://localhost:${srv.address().port}/#/g/cruciverba`); await p.waitForSelector('#play'); const cdp = await c.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +(process.env.LENTO || 6) }); const t = Date.now(); await p.evaluate(() => document.querySelector('#play').click());
    const ok = await p.waitForFunction(() => __mille.run?.game?.s.fase === 'gioca', null, { timeout: 25000 }).then(() => 1, () => 0), s = ok && await p.evaluate(() => { const s = __mille.run.game.s; return { n: s.n, parole: s.v.length, senza: s.v.filter(v => !v.d).map(v => v.w), nere: s.sol.filter(x => x === null).length }; });
    if (process.env.FOTO && ok) await p.screenshot({ path: `${process.env.FOTO}/cv-${l}-${lato}-${livello}.png` });
    if (!ok || err || s.senza.length) ko++; console.log(ok && !err && !s.senza.length ? 'ok ' : 'KO ', l, livello, lato + '×' + lato, schema, ok ? `${((Date.now() - t) / 1000).toFixed(1)} s, ${s.parole} parole, ${s.nere} nere${s.senza.length ? ', senza definizione: ' + s.senza : ''}` : 'schema non trovato', err); await c.close();
  }
}));
await b.close(); srv.close(); process.exit(ko ? 1 : 0);
