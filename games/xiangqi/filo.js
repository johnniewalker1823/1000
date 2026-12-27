// I calcoli stanno in un filo a parte, così la tavola resta libera. Vale per ogni gioco con un Motore fatto come ricerca.js.
import { Matto, scegli, caso, MATTO } from './ricerca.js';
const apri = (Mt, f, H = []) => { const M = new Mt(f); for (const m of H) M.fa(m); return M; };
export function esegui(Mt, q) {
  const M = q.f && apri(Mt, q.f, q.H), o = q.o || {}; if (q.k === 'scegli') { return { m: scegli(M, { ...o, fuori: m => { if (!M.fa(m)) return true; const p = M.perpetuo?.(); M.disfa(); return !!p && p.v === 1; } }, q.seme ? caso(q.seme) : Math.random) }; }
  if (q.k === 'analizza') return M.analizza(o).slice(0, 5); if (q.k === 'serie') { const N = new Mt(q.f), V = [N.analizza(o)[0]]; for (const m of q.H) { N.fa(m); V.push(N.haMosse() ? N.analizza(o)[0] : null); } return V; }
  // un problema: la mossa giocata tiene il matto in n? Se sì, la difesa che dura di più; se no, la risposta che lo rovina
  if (q.k === 'prova') { const X = new Matto(M, M.soloScacchi, 6e6); M.fa(q.m); if (!M.haMosse()) return { ok: M.scacco() || M.stalloVince, finito: 1 }; const ok = (M.scacco() || !M.soloScacchi) && X.subisce(q.n - 1); if (ok) { const d = X.difesa(q.n - 1); return { ok, d: d.m, resta: d.k }; } const L = M.mosse(); for (const m of L) { M.fa(m); const v = X.da(q.n - 1); M.disfa(); if (!v) return { ok: false, d: m }; } return { ok: false, d: L[0] }; }
  if (q.k === 'chiavi') return new Matto(M, M.soloScacchi, 6e6).chiavi(q.n); if (q.k === 'crea') return crea(Mt, q);
}
// Problemi nuovi, in due modi: pezzi messi a caso secondo una ricetta, oppure due che giocano così così finché spunta un matto. In tutti e due
// si tiene solo se il matto arriva proprio in n mosse, con una sola prima mossa giusta, guardando ogni risposta.
export function crea(Mt, { n = 2, ms = 3000, seme = 1, tanti = 1, misto = .97 }) {
  const r = caso(seme), t0 = Date.now(), O = [], visti = new Set(), via = () => Date.now() - t0 > ms || O.length >= tanti, piu = p => { if (p && !visti.has(p.f)) { visti.add(p.f); O.push(p); } };
  while (!via()) {
    if (Mt.ricette?.(n) && r() < misto) { const L = Mt.ricette(n), q = L[r() * L.length | 0]; for (let i = 0; i < 60 && !via(); i++) { const M = componi(Mt, q, r); if (!M) continue; const k = unica(M, n, n > 2 ? 160000 : 60000); if (k) { piu({ f: M.fen(), n, d: difficolta(M, n, k) }); break; } } continue; }
    const M = new Mt(), t1 = Date.now(); for (let i = 0; i < 170 && !via() && Date.now() - t1 < ms / 2; i++) {
      const L = M.mosse(); if (!L.length) break; if (i > 16) { let k = 0; const X = new Matto(M, n > 1 && r() < .93 || M.soloScacchi, 30000 * n); for (let j = 1; j <= n && !k; j++) if (X.da(j)) k = j; if (k === n && X.n < X.max) { piu(pulisci(Mt, M.fen(), n, r)); if (r() < .5) break; } }
      if (i < 4) M.fa(L[r() * L.length | 0]); else M.fa(scegli(M, { prof: r() < .3 ? 1 : 2, ms: 60, err: 70 }, r)); if (M.perpetuo?.()) break;
    }
  } return O;
}
// ricetta: { nero: [pezzi], rosso: [pezzi], vicino, mano } → posizione in regola con il rosso che muove, o niente
export function componi(Mt, q, r) {
  const M = new Mt(Mt.VUOTA), metti = (k, w) => { const P = M.posti(k); for (let i = 0; i < 30; i++) { let s = P[r() * P.length | 0]; if (w < 0) s = Mt.specchio(s); if (M.b[s]) continue; if (q.vicino && k !== M.RE_) { const K = M.K[1]; if (Math.max(Math.abs((s & 15) - (K & 15)), Math.abs((s >> 4) - (K >> 4))) > q.vicino) continue; } M.rimetti(k * w, s); return true; } return false; };
  for (const k of q.nero) if (!metti(k, -1)) return null; for (const k of q.rosso) if (!metti(k, 1)) return null; if (M.regolare && !M.regolare()) return null; if (q.mano) M.daiMano(q.mano, q.mano2); return M.scacco(1) || M.scacco(-1) ? null : M;
}
export const unica = (M, n, lim = 90000) => { const X = new Matto(M, M.soloScacchi, lim * n); if (X.minimo(n) !== n) return 0; const C = X.chiavi(n); return C.length === 1 && X.n < X.max ? C[0] : 0; };
export function pulisci(Mt, f, n, r) {
  let M = new Mt(f); if (M.t < 0) M = new Mt(Mt.capovolgi(f)); M.tsume?.(); let k = unica(M, n); if (!k) return null; const tieni = r() * .25, S = [...M.pezzi()].filter(s => !M.reale(M.b[s]) || M.b[s] > 0 && M.soloScacchi); for (let i = S.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [S[i], S[j]] = [S[j], S[i]]; }
  for (const s of S) { if (s === M.da(k) && !M.getta(k) || r() < tieni) continue; const p = M.b[s]; M.togli(s, 1); const q = !M.attaccata(M.K[1], 1) && unica(M, n); if (q !== k) M.rimetti(p, s, 1); }
  if (M.sfoltisci) M.sfoltisci(() => unica(M, n) === k); k = unica(M, n); if (!k || M.attaccata(M.K[1], 1)) return null; return { f: M.fen(), n, d: difficolta(M, n, k) };
}
// quanto è nascosto: numero di mosse, scacchi che ingannano, sacrificio, mossa tranquilla, pezzi in tavola
export function difficolta(M, n, k) {
  const P = [...M.pezzi()].length, T = M.mosse(); let sc = 0; for (const m of T) { M.fa(m); if (M.scacco()) sc++; M.disfa(); } M.fa(k); const quieta = !M.scacco(); let presa = 0; for (const m of M.genera(true)) if (M.a(m) === M.a(k) && M.fa(m)) { presa = 1; M.disfa(); } M.disfa(); const cattura = M.peso(k) > 0;
  return Math.max(1, Math.min(99, Math.round((n - 1) * 24 + Math.min(12, sc * 1.6) + (quieta && n > 1 ? 13 : 0) + (presa && n > 1 ? 9 : 0) + Math.min(9, P * .6) + Math.min(9, T.length * .09) - (cattura ? 5 : 0) + 1)));
}
export function servi(Mt) { if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = e => { let r = null; try { r = esegui(Mt, e.data); } catch (x) { console.error(x); } postMessage({ id: e.data.id, r }); }; }
// dalla parte della pagina: chiedi(q) → promessa; se il filo non parte si calcola qui, più in fretta
export function linea(Mt, url) {
  let id = 0, filo; const att = new Map(), qui = (q, ok) => setTimeout(() => { let r = null; try { r = esegui(Mt, { ...q, ms: Math.min(q.ms || 900, 900), o: { ...q.o, ms: Math.min(q.o?.ms || 200, 200) } }); } catch (e) { console.error(e); } ok(r); }, 0);
  return { chiedi: q => new Promise(ok => { if (filo === undefined) { try { const w = filo = new Worker(url, { type: 'module' }); w.onmessage = e => { att.get(e.data.id)?.[0](e.data.r); att.delete(e.data.id); }; w.onerror = e => { e.preventDefault?.(); filo = null; for (const [f, z] of att.values()) qui(z, f); att.clear(); }; } catch { filo = null; } } if (!filo) return qui(q, ok); const n = ++id; att.set(n, [ok, q]); filo.postMessage({ ...q, id: n }); }), smetti: () => { filo?.terminate(); filo = undefined; att.clear(); } };
}
export { MATTO };
