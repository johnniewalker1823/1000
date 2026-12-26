// Come ragiona chi sta dall’altra parte: prova i turni interi possibili, e i più bravi immaginano anche la risposta. File puro.
import { SPECIE, MOSSE, forza } from './specie.js';
import { copia, azioni, applica, chiE, incampo, quanto } from './regole.js';
// quanto è buona la situazione per la parte l. car: carattere di chi gioca { foga, attesa, cura }
export function valuta(st, l, car = {}) {
  if (st.fine !== null) return st.fine === l ? 1000 - st.giro : -1000 + st.giro; let v = 0;
  for (const q of [0, 1]) { let s = 0; for (const c of st.S[q]) if (c.v > 0) { s += 13 + c.v; if (c.p >= 0) { s += c.g * .35 + c.sp * .3 + c.ca * .5 + c.sc * 2.5 - c.im * 1.5 - c.se * .5 - c.ve * 1.8; } } s += st.E[q] * 1.1;
    // colpi in arrivo: contano per intero se chi li subisce non può più reagire
    for (const c of st.S[q]) if (c.pr && c.v > 0) { const M = MOSSE[c.pr.m]; let d = 0; for (const p of c.pr.C) { const z = chiE(st, 1 - q, p); if (z) d += Math.min(z.v + 6, quanto(st, q, c, c.pr.m, z).d); else if (M.f?.segue) d += 5; } s += d * (st.L === q ? .95 : .55) + c.pr.C.length * .5 + (car.attesa || 0); }
    // chi ha davanti un avversario battuto per natura sta meglio
    for (const c of st.S[q]) if (c.p >= 0 && c.v > 0) { const z = chiE(st, 1 - q, c.p); if (z) s += (forza(SPECIE[c.id].nat, SPECIE[z.id].nat) - 1) * 3; }
    v += q === l ? s * (1 + (car.cura || 0)) : -s * (1 + (car.foga || 0)); }
  if (st.reg === 'marea') for (const q of [0, 1]) { const c = chiE(st, q, st.R); if (c && SPECIE[c.id].nat !== 'acqua' && SPECIE[c.id].i !== 'volo') v += (q === l ? -1 : 1) * 3; }
  if (st.reg === 'capofila') v += (l === 0 ? 1 : -1) * st.fid * 26; return v;
}
const firma = st => { let s = st.E.join(); for (const q of [0, 1]) for (const c of st.S[q]) s += '|' + c.v + ',' + c.p + ',' + (c.pr ? c.pr.m + c.pr.C.join('') : '') + c.g + c.sp + c.ca + c.sc + c.im + c.ve + c.se + c.fa + c.pa + c.en; return s; };
// tutti i turni sensati: [{ A: azioni, st: dopo la fine del turno, v }]
export function turni(st0, largo, car, l = st0.L) {
  let F = [{ A: [], st: st0 }]; const O = [], visti = new Set(); for (let g = 0; g < 7 && F.length; g++) { const N = []; for (const n of F) { const chiusa = copia(n.st); applica(chiusa, { t: 'fine' }); O.push({ A: [...n.A, { t: 'fine' }], st: chiusa, v: valuta(chiusa, l, car) }); for (const a of azioni(n.st)) { const s = copia(n.st); applica(s, a); if (s.fine !== null) { O.push({ A: [...n.A, a], st: s, v: valuta(s, l, car) }); continue; } const k = firma(s); if (visti.has(k)) continue; visti.add(k); N.push({ A: [...n.A, a], st: s, h: valuta(s, l, car) }); } } N.sort((a, b) => b.h - a.h); F = N.slice(0, largo); } return O.sort((a, b) => b.v - a.v);
}
export const LIVELLI = { facile: { largo: 5, risp: 0, sbaglia: .3 }, medio: { largo: 10, risp: 3, r2: 4, sbaglia: .08 }, difficile: { largo: 20, risp: 7, r2: 7, sbaglia: 0 } };
export function pensa(st, liv = 'medio', car = {}, caso = Math.random) {
  const L = LIVELLI[liv] || LIVELLI.medio, l = st.L, T = turni(st, L.largo, car); if (!T.length) return [{ t: 'fine' }]; if (L.sbaglia && caso() < L.sbaglia) return T[Math.min(T.length - 1, 1 + Math.floor(caso() * 4))].A; if (!L.risp || T[0].st.fine === l) return T[0].A;
  let b = null, bv = -1e9; const scelti = [], fir = new Set(); for (const t of T) { const k = t.st.S[l].map(c => c.p + (c.pr ? c.pr.m + c.pr.C : '')).join(); if (fir.has(k) && scelti.length > 2) continue; fir.add(k); scelti.push(t); if (scelti.length >= L.risp) break; }
  for (const t of scelti) { let v; if (t.st.fine !== null) v = t.v; else { const R = turni(t.st, L.r2, {}, t.st.L)[0]; v = .75 * valuta(R.st, l, car) + .25 * t.v; } if (v > bv) { bv = v; b = t; } } return b.A;
}
export const aCaso = (st, caso = Math.random) => { const A = azioni(st); return caso() < .25 || !A.length ? { t: 'fine' } : A[Math.floor(caso() * A.length)]; };
// chi colpisce sempre con quello che fa più male, senza guardare altro
export const ingordo = st => { let b = null, bd = 0; for (const a of azioni(st)) { if (a.t === 'entra') return a; if (a.t !== 'mossa' || !MOSSE[a.m].d) continue; const c = st.S[st.L][a.k], M = MOSSE[a.m], C = M.a === 'fronte' ? [c.p] : M.a === 'coppia' ? [a.x, a.x + 1] : M.a === 'tutti' ? [0, 1, 2] : M.a === 'lati' ? [c.p - 1, c.p + 1] : [a.x]; let d = 0; for (const p of C) { const z = chiE(st, 1 - st.L, p); if (z) d += quanto(st, st.L, c, a.m, z).d; } if (d > bd) { bd = d; b = a; } } return b || { t: 'fine' }; };
