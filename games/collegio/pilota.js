// Chi suona da solo nelle prove: una persona finta con una certa bravura (0-1), che sbaglia il tempo e le note come una persona vera. Non vede niente che lo schermo non mostri.
import { Giudice, semi, cl } from './prove.js';
const { max, min, abs } = Math, gauss = r => (r() + r() + r() + r() - 2) * 1.0;
// chi: { b bravura, fermo, caso, orecchio, doti che non c'entrano con lo studio }. Ritorna l'esito del giudice
export function suona(P, chi, seme = 1) {
  const r = semi(seme), G = new Giudice(P), s = 60 / P.bpm, b = chi.b ?? .5; if (chi.fermo) { G.passa(P.len + 9); return G.esito(); }
  if (chi.caso) { if (P.libera) while (!G.finito) G.on(0, r.di(P.corsie)); else for (let t = 0; t < P.len; t += (.2 + r() * .4) / s) { G.on(t, r.di(P.corsie), r()); } G.passa(P.len + 9); return G.esito(); }
  if (chi.martello) { for (let t = 0; t < P.len; t += .16 / s) G.on(t, P.corsie[P.corsie.length >> 1], .6); G.passa(P.len + 9); return G.esito(); }
  // quante note al secondo e quanti salti regge: oltre, sbaglia sempre di più
  const nps = P.libera ? 0 : P.N.length / (P.len * s), regge = .9 + b * 3.6, fatica = max(0, nps - regge) * .16, sig = .2 - b * .13;
  if (P.libera) { const mem = 2.2 + b * 7.5 + (P.ascolti || 3) * .3; P.N.forEach((n, i) => { const p = P.tipo === 'orecchio' ? cl(.02 + max(0, P.N.length - mem) * .1 + P.l * .004 * (1.1 - b)) : cl(.02 + (1 - b) * .12 * (P.nomi ? .25 : 1) + P.l * .003 * (1 - b)); G.on(0, n.g !== 2 && r() < p ? r.di(P.corsie) : n.m); }); return G.esito(); }
  for (const n of P.N) { G.passa(n.b - G.W(n)); const cieco = P.unSuono ? P.l * .0035 * (1.2 - b) : n.g === 2 ? 0 : (n.g === 1 ? .1 : .34) * (1.25 - b), x = r(); if (x < cl(.015 + (1 - b) * .05 + fatica * .5 + cieco * .3)) continue; const m = r() < cl((1 - b) * .05 + fatica * .4 + cieco * .6) ? r.di(P.corsie) : n.m; const t = n.b + (gauss(r) * sig * (1 + fatica) + (n.g ? 0 : cieco * .1)) / s, v = n.v === undefined ? .6 : cl(n.v + gauss(r) * (.5 - b * .38)); G.on(t, m, v); const h = n.art === 's' ? .3 + (1 - b) * r() * .8 : n.art === 't' ? .95 - (1 - b) * r() * .7 : .9 - (1 - b) * r() * .4; G.off(t + n.d * h); }
  G.passa(P.len + 9); return G.esito();
}
