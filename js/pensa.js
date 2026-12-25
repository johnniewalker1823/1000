// Lavora in disparte, così la scacchiera non si ferma mentre l'avversario pensa.
import { Motore, scegli } from './motore.js';
import { tre, crea } from './creafinali.js';
export function esegui({ k, f, H = [], o = {}, st, mano, libero, L }) {
  if (k === 'serie') { const M = new Motore(f), V = [M.analizza({ ms: o.ms, tante: o.tante || 1 }).slice(0, 3)]; for (const m of H) { M.fa(m); V.push(M.mosse().length ? M.analizza({ ms: o.ms, tante: o.tante || 1 }).slice(0, 3) : []); } return V; }
  if (k === 'molte') return L.map(x => { const M = new Motore(x.f); return M.analizza({ ...o, ...x.o }).slice(0, o.max || 5); });
  if (k === 'tre') return tre(f); if (k === 'finale') return crea(o);
  if (k === 'gioca') { const M = new Motore(f), V = []; for (let i = 0; i < o.n && !M.esito(); i++) { const m = M.analizza({ ms: o.ms })[0].m; V.push(m); M.fa(m); } return V; }
  const M = new Motore(f, { st, mano, libero }); for (const m of H) M.fa(m); return k === 'scegli' ? scegli(M, o) : M.analizza(o);
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = e => { let r = null; try { r = esegui(e.data); } catch (x) { console.error(x); } postMessage({ id: e.data.id, r }); };
