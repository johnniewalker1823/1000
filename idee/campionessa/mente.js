// Una testa che gioca a scacchi con i suoi difetti, senza disegno: si prova con node (prova.mjs).
// Il motore calcola le mosse buone; qui si decide se chi gioca le VEDE. Quattro capacità da 0 a 100:
//   difesa   accorgersi di che cosa minaccia l'altro     attacco  vedere il colpo che c'è
//   aperture mettere fuori i pezzi nelle prime mosse       finali   giocare con pochi pezzi
// Una mossa è un «momento» quando quasi tutte le altre fanno perdere molto: lì conta la capacità, altrove si gioca una mossa sensata secondo il piano.
import { Motore, da, a, pr, tipo, VAL, PED, RE, MATTO } from '../../js/motore.js';
export const TEMI = ['difesa', 'attacco', 'aperture', 'finali'], PIANI = ['aperta', 'chiusa', 'cambi'];
const { max, min, exp, abs } = Math, lim = v => max(-1500, min(1500, v));
export const finale = M => { let n = 0; for (let s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } const p = abs(M.b[s]); if (p > PED && p < RE) n += VAL[p]; } return n <= 2700; };
// quanto perderebbe chi muove se l'altro potesse giocare subito due volte: è la minaccia
export function minaccia(M) { if (M.scacco()) return { v: 0 }; const fermo = M.valuta(); M.passa(); const R = M.analizza({ ms: 60, prof: 2 }); const v = R.length ? R[0].v + fermo : 0, m = R[0]?.m; M.ripassa(); return { v, m }; }
// che cosa vede chi guarda in fretta: il valore subito dopo la mossa, contando solo le riprese sulla stessa casella
export function svelta(M, m) { if (!M.fa(m)) return -9999; const t = a(m); let v = -M.valuta(); const R = M.genera(true).filter(x => a(x) === t); let peggio = 0; for (const x of R) { const q = VAL[abs(M.b[t])] - VAL[abs(M.b[da(x)])] * .5; if (q > peggio) peggio = q; } M.disfa(); return v - peggio; }
// centro, colonne e cambi: quanto una mossa tranquilla somiglia al piano
export function gusto(M, m, piano) {
  const b = M.b, p = abs(b[da(m)]), x = abs(b[a(m)]), f = a(m) & 7, w = M.t; let g = 0; if (piano === 'cambi') { if (x > PED && abs(VAL[x] - VAL[p]) < 60) g += 60; if (x > PED) g += 15; }
  else if (piano === 'aperta') { if (p === PED && x === PED) g += 40; if (p === PED && (f === 3 || f === 4 || f === 5)) g += 22; if (x > PED && abs(VAL[x] - VAL[p]) < 60) g -= 25; const y = w > 0 ? 7 - (a(m) >> 4) : a(m) >> 4; if (p > PED && p < RE) g += y * 3; }
  else if (piano === 'chiusa') { if (p === PED && x === PED) g -= 40; if (p === PED && !x) g += 12; if (x > PED) g -= 20; if (tipo(m) === 3 || tipo(m) === 4) g += 30; }
  return g;
}
export const vede = (cap, diff) => 1 / (1 + exp(-(cap - diff) / 11));
// una mossa. testa: { difesa, attacco, aperture, finali } · o: { nervi (tolti a ogni capacità), piano, ply, ms, prof }
// restituisce { m, v (valore vero per chi muove prima), perso, giusta, tema se c'era un momento, visto }
export function pensa(M, testa, o = {}, rnd = Math.random) {
  const R = M.analizza({ ms: o.ms || 400, prof: o.prof || 4, tante: 8 }); if (!R.length) return null; const b = lim(R[0].v), per = x => b - lim(x.v), buone = R.filter(x => per(x) <= 45), n = M.mosse().length, meno = o.nervi || 0; let tema = null, diff = 0, soglia = 150;
  const ply = o.ply ?? 99, fin = finale(M); if (n > 1 && abs(b) < 1400) { const strette = R.slice(0, 8).filter(x => per(x) < soglia).length; if (strette <= 3 && n > strette) { const mi = minaccia(M); tema = fin ? 'finali' : mi.v >= 150 ? 'difesa' : 'attacco'; const S = M.analizza({ ms: 60, prof: 2 }); diff = per(R.find(x => x.m === S[0].m) || R.at(-1)) < 60 ? 34 : 58; if (M.b[a(R[0].m)] && VAL[abs(M.b[a(R[0].m)])] > VAL[abs(M.b[da(R[0].m)])]) diff -= 12; if (M.H.length && a(M.H.at(-1)[0]) === a(R[0].m)) diff -= 22; /* riprendere dove si è appena preso lo vedono tutti */ } }
  if (!tema && ply < 16 && n > 6) { tema = 'aperture'; diff = 40; } const visto = !tema || rnd() < vede(testa[tema] - meno, diff);
  let m; if (visto) { const Q = buone.map(x => ({ m: x.m, g: gusto(M, x.m, o.piano) - per(x) + rnd() * 34 })); Q.sort((x, y) => y.g - x.g); m = Q[0].m; }
  else { const cattive = tema === 'aperture' ? R.filter(x => per(x) > 25 && per(x) < 130) : M.mosse().filter(x => !R.some(y => y.m === x && per(y) < soglia)).map(x => ({ m: x })); const Q = cattive.map(x => ({ m: x.m, g: svelta(M, x.m) + gusto(M, x.m, o.piano) + rnd() * 50 })); Q.sort((x, y) => y.g - x.g); m = Q.length ? Q[0].m : R[0].m; }
  const r = R.find(x => x.m === m); let v = r && R.indexOf(r) < 8 ? lim(r.v) : null; if (v === null) { M.fa(m); const q = M.mosse().length ? M.analizza({ ms: 200, prof: 3 }) : null; v = q ? -lim(q[0].v) : M.scacco() ? 1500 : 0; M.disfa(); }
  return { m, v: b, perso: max(0, b - v), giusta: R[0].m, risposta: null, tema: visto && tema === 'aperture' ? null : tema, visto };
}
// una partita intera fra due teste: per le partite fuori scena e per le prove
export function partita(bi, ne, o = {}, rnd = Math.random) {
  const M = new Motore(), H = [], T = { 1: bi, '-1': ne }; let scossa = { 1: 0, '-1': 0 }, e = ''; while (!(e = M.esito()) && H.length < (o.max || 160)) { const w = M.t, x = pensa(M, T[w], { ...o, nervi: (o.nervi?.[w] || 0) + scossa[w], piano: o.piani?.[w], ply: H.length }, rnd); M.fa(x.m); scossa[w] = x.perso >= 150 ? 12 : max(0, scossa[w] - 3); H.push({ ...x, chi: w }); if (H.length > 24 && H.length % 2 === 0 && abs(x.v) > 900 && H.slice(-6).every(y => abs(y.v) > 700)) { e = 'resa'; break; } }
  const v = e === 'matto' ? -M.t : e === 'resa' ? (H.at(-1).v > 0 ? H.at(-1).chi : -H.at(-1).chi) : 0; return { v, e: e || 'lunga', H };
}
