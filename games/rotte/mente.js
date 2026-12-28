// Chi ragiona sul carico e sulla rotta: i tre rivali, la seconda nave, e chi gioca da solo nelle prove. Sa solo ciò che gli viene detto (notizie sentite, prezzi visti).
import { strada } from './mare.js';
import * as R from './regole.js';
const { min, max, floor, round, exp } = Math;
// quanta merce ci si aspetta di trovare in un porto, rispetto al normale, fra «fra» giorni
export function atteso(s, p, g, fra, note = [], tac) {
  let q = R.stagione(p, g, s.g + fra); const v = tac?.[p]; if (v?.p[g]) { const k = v.p[g] / R.solito(p, g), x = k ** (-1 / .6); q = q + (x - q) * exp(-R.RIP * (s.g + fra - v.g)); }
  for (const e of note) if (e.p === p && e.f[g] && s.g + fra >= e.in + 2 && s.g + fra < e.fi - 1) q = e.f[g] < 1 ? min(q, max(e.f[g], q * .4 + e.f[g] * .6)) : max(q, e.f[g] * .8); return q;
}
const forma = q => max(.35, min(3, max(.02, q) ** -.6));
// il miglior carico per una meta: si aggiunge a passi dove rende di più
export function carico(s, da, a, o) {
  const fra = round(strada(da, a).g * (o.vel || 1)), G = R.M.filter(g => R.PORTO[da].k[g] && R.PORTO[a].k[g] && (!o.merce || g === o.merce)), n = {}, lim = R.LIV[s.liv].n; let oro = o.oro, posto = o.cap, tot = 0; const Q = {}, S = {}; for (const g of G) { n[g] = R.MERCI[g].n * lim; Q[g] = atteso(s, a, g, fra, o.note, o.tac) * n[g]; S[g] = 0; if (o.tieni?.[g]) Q[g] += o.tieni[g]; }
  const pa = max(1, round(o.cap / 25)); for (let k = 0; k < 60 && posto >= pa; k++) { let b, bv = 0; for (const g of G) { if (s.m[da][g] - S[g] - pa < 2) continue; const c = R.solito(da, g) * forma((s.m[da][g] - S[g] - pa / 2) / n[g]) * 1.04, v = R.solito(a, g) * forma((Q[g] + S[g] + pa / 2) / n[g]) * .96 * (1 - (R.MERCI[g].gua || 0) * fra), u = (v - c); if (c * pa > oro || u < c * (o.soglia ?? .08)) continue; const w = (oro < o.cap * c ? u / c * 40 : u) * (o.ama ? o.ama.includes(g) ? 1.35 : .6 : 1); if (w > bv) { bv = w; b = [g, c, u]; } } if (!b) break; S[b[0]] += pa; posto -= pa; oro -= b[1] * pa; tot += b[2] * pa; }
  return { lista: Object.entries(S).filter(x => x[1] > 0), utile: tot, fra };
}
export function piano(s, da, o) {
  let m = null; for (const a of o.solo ? o.solo.filter(x => x !== da) : R.PORTI) { if (a === da) continue; const c = carico(s, da, a, o); let v = c.utile; if (o.tieni) for (const g in o.tieni) if (R.PORTO[a].k[g]) { const q = floor(o.tieni[g]); v += q * R.solito(a, g) * forma(atteso(s, a, g, c.fra, o.note, o.tac) + q / 2 / (R.MERCI[g].n * R.LIV[s.liv].n)) * .96; } if (o.corre && o.note?.some(e => e.p === a && Object.values(e.f).some(x => x < .5))) v *= 1.3; if (o.poi) v += o.poi(a, c) ; v = (v - (o.paga || 0) * c.fra) / (c.fra + 2); if (o.solo ? !m : v > 0 && (!m || v > m.v)) m = { dest: a, lista: c.lista, v, utile: c.utile }; }
  return m;
}
