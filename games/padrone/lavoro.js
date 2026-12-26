// I calcoli stanno in un filo a parte, così lo schermo resta libero.
import { ragiona, decidi } from './mente.js'; import { crea, difendi } from './solutore.js';
export const rng = s => { const f = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.int = (a, b) => a + Math.floor(f() * (b - a + 1)); f.shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }; f.pick = a => a[f.int(0, a.length - 1)]; return f; };
export function esegui(q) { const r = rng(q.seme ?? (Math.random() * 1e9 | 0)); if (q.k === 'decidi') return { m: decidi(q.v, q.lv, r, q.o || {}) }; if (q.k === 'consiglio') return ragiona(q.v, r, { n: 300, cand: 9, prove: 4, rum: .06, ms: 700, ...q.o }); if (q.k === 'difendi') return difendi(q.s, r); if (q.k === 'crea') return crea(r, q.d, { ms: q.ms || 3000 }); }
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = e => { let r = null; try { r = esegui(e.data); } catch (x) { console.error(x); } postMessage({ id: e.data.id, r }); };
let id = 0, filo; const att = new Map();
export function chiedi(q) {
  return new Promise(ok => { const qui = () => setTimeout(() => { let r = null; try { r = esegui({ ...q, ms: 900, o: { ...q.o, ms: 150 } }); } catch (e) { console.error(e); } ok(r); }, 0);
    if (filo === undefined) { try { const w = filo = new Worker(new URL('./lavoro.js', import.meta.url), { type: 'module' }); w.onmessage = e => { att.get(e.data.id)?.[0](e.data.r); att.delete(e.data.id); }; w.onerror = e => { e.preventDefault?.(); filo = null; for (const [, g] of att.values()) g(); att.clear(); }; } catch { filo = null; } }
    if (!filo) return qui(); const n = ++id; att.set(n, [ok, qui]); filo.postMessage({ ...q, id: n }); });
}
export const smetti = () => { filo?.terminate(); filo = undefined; att.clear(); };
