// I calcoli stanno in due fili a parte: uno per chi siede al tavolo, uno per l'altra sala e le analisi. Lo schermo resta libero.
import * as R from './regole.js'; import { decidi, licita, carta } from './mente.js'; import { percorso, tabella, racconta, miglior } from './analisi.js'; import { finale, manoIntera, perfetto } from './problemi.js'; import { ogni } from './solutore.js';
export function altraSala(q, r) { const s = R.nuova(q.n, q.H, { maz: q.maz, z: q.z }); while (s.fase !== 'conti') { if (s.fase === 'presa') { R.raccogli(s); continue; } const v = R.vista(s, R.chiMuove(s)); if (s.fase === 'asta') R.dichiara(s, licita(v.a, v.maz, v.z, v.H[v.g]).c); else R.gioca(s, carta(v, q.lv, r, { ms: q.ms ?? 170, tetto: 350000 }).c); } return { t: R.esito(s).t, con: s.con, pr: s.con ? s.pr[s.con.d & 1] : 0, a: s.a }; }
export function esegui(q) {
  const r = R.rng(q.seme ?? Math.random() * 1e9 | 0); if (q.k === 'decidi') return decidi(q.v, q.lv, r, q.o || {}); if (q.k === 'perfetto') return { c: perfetto(q.s) }; if (q.k === 'altra') return altraSala(q, r);
  if (q.k === 'rivedi') { const W = percorso(q.s); return racconta(q.s, W, q.io, q.nomi, r, q.ms, q.fin); } if (q.k === 'tabella') { const T = tabella(q.H); return { T, B: miglior(T, q.z) }; } if (q.k === 'ogni') return ogni(q.H, q.at, q.g, q.t, q.capo);
  if (q.k === 'crea') return q.tipo === 'finale' ? finale(r, q.n || 5, 6000) : manoIntera(r, q.tipo, { fino: 16000 });
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = e => { let r = null; try { r = esegui(e.data); } catch (x) { console.error(x); } postMessage({ id: e.data.id, r }); };
let id = 0; const fili = [undefined, undefined], att = [new Map(), new Map()];
export function chiedi(q, f = 0) {
  return new Promise(ok => { const qui = () => setTimeout(() => { let r = null; try { r = esegui({ ...q, ms: 60, o: { ...q.o, ms: 200, n: 6 } }); } catch (e) { console.error(e); } ok(r); }, 0);
    if (fili[f] === undefined) { try { const w = fili[f] = new Worker(new URL('./lavoro.js', import.meta.url), { type: 'module' }); w.onmessage = e => { att[f].get(e.data.id)?.[0](e.data.r); att[f].delete(e.data.id); }; w.onerror = e => { e.preventDefault?.(); fili[f] = null; for (const [, g] of att[f].values()) g(); att[f].clear(); }; } catch { fili[f] = null; } }
    if (!fili[f]) return qui(); const n = ++id; att[f].set(n, [ok, qui]); fili[f].postMessage({ ...q, id: n }); });
}
export const smetti = f => { for (const i of f === undefined ? [0, 1] : [f]) { fili[i]?.terminate(); fili[i] = undefined; att[i].clear(); } };
