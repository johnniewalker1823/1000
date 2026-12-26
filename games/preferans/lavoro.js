// I calcoli stanno in un filo a parte: lo schermo resta libero mentre gli altri pensano.
import { decidi } from './mente.js'; import { rng, vista } from './regole.js'; import { rivedi, riavvolgi } from './consigli.js'; import { genera, generaMano } from './problemi.js'; import { carta } from './mente.js';
export function esegui(q) {
  const r = rng(q.seme ?? Math.random() * 1e9 | 0); if (q.k === 'decidi') return decidi(q.v, q.lv, r, q.o || {});
  if (q.k === 'rivedi') { const R = rivedi(q.s, 0), P = []; for (const e of [...R.err].sort((a, b) => b.perse - a.perse).slice(0, 2)) { const z = riavvolgi(q.s, e.k), d = carta({ ...vista(z, 0), leg: vista({ ...z }, z.com === 0 && z.tu !== z.dec ? 0 : z.tu).leg }, 2, r, { ms: 900 }); P.push({ k: e.k, d: d.m }); } return { R, P }; }
  if (q.k === 'problema') return ['scarto', 'conta'].includes(q.tipo) ? generaMano(q.tipo, r, 30) : genera(q.tipo, r, 9000);
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = e => { let r = null; try { r = esegui(e.data); } catch (x) { console.error(x); } postMessage({ id: e.data.id, r }); };
let lav, id = 0; const att = new Map();
export function chiedi(q) { return new Promise(ok => { const qui = () => setTimeout(() => { let r = null; try { r = esegui({ ...q, o: { ...q.o, leggero: 1, ms: 250 } }); } catch (e) { console.error(e); } ok(r); }, 0); if (lav === undefined) { try { lav = new Worker(new URL('./lavoro.js', import.meta.url), { type: 'module' }); lav.onmessage = e => { att.get(e.data.id)?.[0](e.data.r); att.delete(e.data.id); }; lav.onerror = e => { e.preventDefault?.(); lav = null; for (const [, f] of att.values()) f(); att.clear(); }; } catch { lav = null; } } if (!lav) return qui(); const n = ++id; att.set(n, [ok, qui]); lav.postMessage({ ...q, id: n }); }); }
export const smetti = () => { lav?.terminate(); lav = undefined; att.clear(); };
