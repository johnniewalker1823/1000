// La versione per il computer: ogni gioco con dei tasti (js/tastiera.js) si apre nella cornice, e ogni tasto della tabella deve trovare il suo posto sullo schermo.
// ONLY=id,id  VP=1440x900  FOTO=cartella
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import { TASTI } from '../js/tastiera.js';
const { chromium } = createRequire(import.meta.url)('playwright'), R = new URL('..', import.meta.url).pathname, T = { js: 'text/javascript', html: 'text/html', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', wasm: 'application/wasm' };
const s = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; try { const b = fs.readFileSync(R + p); r.writeHead(200, { 'content-type': T[p.split('.').pop()] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0); await new Promise(f => s.on('listening', f));
const [W, H] = (process.env.VP || '1440x900').split('x').map(Number), q = (process.env.ONLY ? process.env.ONLY.split(',') : Object.keys(TASTI)), F = process.env.FOTO; if (F) fs.mkdirSync(F, { recursive: true });
// qui la parte d'azione arriva dopo una scelta, o i tasti valgono solo in certi momenti (un'arma da raccogliere, l'alzata, il duello): con Invio non ci si arriva, si guardano a mano
const POI = new Set(['tassista', 'stormo', 'eclissi', 'volley', 'fermo', 'frontiera', 'stanze']);
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); let male = 0;
await Promise.all([0, 1, 2].map(async () => {
  while (q.length) {
    const id = q.shift(), cx = await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' }), p = await cx.newPage(), er = [], note = []; await cx.addInitScript(() => localStorage.setItem('mille:skipcal', 'true')); p.on('pageerror', e => er.push(e.message));
    try {
      await p.goto(`http://localhost:${s.address().port}/#/g/${id}`, { timeout: 15000 }); await p.waitForFunction(() => frames[0]?.__mille); const f = p.frames()[1]; await f.waitForSelector('#play'); await f.focus('body').catch(() => {}); await p.keyboard.press('Enter');
      await f.waitForFunction(() => __mille.run && self.__tastiera, null, { timeout: 8000 }); await p.waitForTimeout(900);
      // si arriva a giocare con Invio, come farebbe chi non tocca il mouse; poi si provano i tasti finché trovano un posto
      const K = Object.keys(TASTI[id].k || {}), v = {}, leve = TASTI[id].l || TASTI[id].tr || TASTI[id].guida || TASTI[id].gira; let lv = !leve;
      for (let g = 0; g < 7 && (g < 2 || !lv || K.some(k => !v[k])); g++) {
        if (g) { await p.keyboard.press('Enter'); await p.waitForTimeout(g < 4 ? 500 : 900); } if (await f.evaluate(() => !__mille.run || __mille.run.done)) break;
        if (leve) for (const k of ['d', 's', 'ArrowRight']) { await p.keyboard.down(k); await p.waitForTimeout(90); if (await f.evaluate(() => ['leva', 'leva2', 'tra', 'ster'].some(n => __tastiera.dita.has(n)))) lv = true; await p.keyboard.up(k); }
        for (const k of K) { if (v[k]) continue; await p.keyboard.down(k === ' ' ? 'Space' : k); const r = await f.evaluate(k => { const d = __tastiera.dita.get('k' + k), G = __mille.run?.game; if (!d || !G) return null; const u = (G.ui || []).findLast(b => d.x >= b.x && d.x <= b.x + b.w && d.y >= b.y && d.y <= b.y + b.h); return `${Math.round(d.x)},${Math.round(d.y)}${u ? ' «' + String(u.k ?? u.t ?? '?').slice(0, 14) + '»' : ''}`; }, k); await p.waitForTimeout(70); await p.keyboard.up(k === ' ' ? 'Space' : k); if (r) v[k] = r; }
      }
      // due tasti insieme e poi uno solo: la leva del gioco non deve conservare un po' della direzione di prima
      if (TASTI[id].l && lv && !TASTI[id].soloLati) { await p.keyboard.down('d'); await p.waitForTimeout(90); await p.keyboard.down('w'); await p.waitForTimeout(90); await p.keyboard.up('d'); await p.waitForTimeout(90); const st = await f.evaluate(() => { const G = __mille.run?.game, n = __tastiera.dita.get('leva')?.id; if (!G || !n) return 0; let v = 0; for (const o of Object.values(G)) for (const q of [o, o?.d]) if (q && q.id === n) { const X = typeof (q.x0 ?? q.ox) === 'number' ? q.x - (q.x0 ?? q.ox) : typeof q.dx === 'number' ? q.dx * 50 : 0; if (Math.abs(X) > Math.abs(v)) v = X; } return v; }); await p.keyboard.up('w'); if (Math.abs(st) > 2) note.push(`dopo due tasti insieme va storto di ${st.toFixed(0)}`); }
      const r = await f.evaluate(() => __tastiera.dita.size); if (r) { await p.waitForTimeout(300); if (await f.evaluate(() => __tastiera.dita.size)) note.push('resta un dito giù'); } if (!lv && !v.ArrowLeft) note.push('la leva non nasce'); const no = K.filter(k => !v[k]); if (no.length > K.length / 2) note.push('non trovano il posto: ' + no.join(' ')); // qualche tasto vale solo in certi momenti
      const st = await f.evaluate(() => { const G = __mille.run?.game; return G ? `${G.W}x${G.H} ${[G.fase, G.vista].filter(x => typeof x === 'string')}` : 'chiuso'; }); if (F) await p.screenshot({ path: `${F}/${id}.png` }); console.log(id, er.length ? 'ERRORE ' + er[0].slice(0, 160) : note.length ? (POI.has(id) ? 'a mano: ' : 'DA VEDERE ') + note.join('; ') : 'ok' + (no.length ? ' (solo a volte: ' + no.join(' ') + ')' : ''), process.env.TUTTO ? `[${st}] ${JSON.stringify(v)}` : ''); if (er.length || note.length && !POI.has(id)) male++;
    } catch (e) { male++; console.log(id, 'ERRORE', (er[0] || e.message).slice(0, 200)); } await cx.close();
  }
})); console.log(male ? male + ' da vedere' : 'tutti a posto'); process.exit(male ? 1 : 0);
