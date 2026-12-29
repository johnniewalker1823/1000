// Chi gioca contro: stesse regole, stessa nebbia, stessi soldi. Un generatore che racconta ogni mossa.
import { CR, FILA, ED, AR, MA, ER } from './dati.js';
import * as M from './mondo.js';
import { forza, forzaE, valore, stat } from './lotta.js';
const { max, min, floor } = Math;
const ORD = {
  0: ['taverna', 'casa2', 'casa3', 'mercato', 'piazza2', 'magi1', 'casa4', 'mura', 'granaio', 'casa5', 'casa6'],
  1: ['casa2', 'taverna', 'casa3', 'piazza2', 'casa4', 'mercato', 'magi1', 'granaio', 'casa5', 'mura', 'piazza3', 'magi2', 'casa6', 'magi3'],
  2: ['taverna', 'piazza2', 'casa2', 'casa3', 'mercato', 'casa4', 'piazza3', 'granaio', 'magi1', 'casa5', 'mura', 'magi2', 'casa6', 'magi3'],
};
export const potenza = h => forza(h.es) * forzaE(h);
export function potenzaDi(S, con) { let f = forza(M.nemicoDi(S, con)); if (con.t === 'eroe') f *= forzaE(M.eroeId(S, con.e)); if (con.t === 'citta') { const c = S.C[con.c], h = M.eroeIn(S, c.i); f = f * (h ? forzaE(h) : 1) * (c.ed.mura ? 1.3 : 1) + M.torriDi(c) * 2; } return f; }
const lottaDi = (S, h, i) => { const e = M.eroeIn(S, i), c = M.cittaIn(S, i), o = M.oggetto(S, i); if (c && c.p !== h.p) return e || c.es.some(Boolean) ? { t: 'citta', c: c.id } : null; if (e && e.p !== h.p) return { t: 'eroe', e: e.id }; if (o?.k === 'mostro') return { t: 'mostro', o: o.id }; if (o?.k === 'rovine' && !o.vuota) return { t: 'rovine', o: o.id }; const z = !c && !e && !o && M.zonaMostro(S, i); return z ? { t: 'mostro', o: z.id } : null; };
export { lottaDi };
// costruire e assoldare in tutte le città
export function* cittadina(S, p, r, liv) {
  const P = S.P[p]; for (const c of M.citta(S, p)) {
    const L = ORD[liv]; let manca = null; if (c.costr !== S.giorno) for (const k of L) { const q = M.puoCostruire(S, c, k); if (!q) { M.costruisci(S, c, k, r); yield { k: 'edifica', c: c.id, e: k }; break; } if (q === 'costo') { manca ||= k; if (liv === 0 || ED[k][1].o > P.ris.o * 3) continue; break; } }
    // chi è bravo compra al mercato quello che manca
    if (liv && manca && M.mercati(S, p)) { const co = ED[manca][1]; let costo = co.o; for (const k of ['l', 'p', 'c']) costo += max(0, (co[k] || 0) - P.ris[k]) * M.prezzo(S, p, 'compra', k); if (P.ris.o >= costo) { for (const k of ['l', 'p', 'c']) { const n = max(0, (co[k] || 0) - P.ris[k]); if (n) M.scambia(S, p, 'compra', k, n); } if (M.costruisci(S, c, manca, r)) yield { k: 'edifica', c: c.id, e: manca }; } }
    const F = FILA(c.f), h = M.eroeIn(S, c.i), serba = 0 && M.delGiorno(S) < 6 && manca && ['piazza2', 'casa3', 'casa4', 'casa5', 'piazza3'].includes(manca) && S.giorno > 1 && !minacciata(S, c, p) ? min(P.ris.o, ED[manca][1].o * .6) : 0;
    for (let g = 5; g >= 0; g--) { const k = F[g]; if (!c.disp[k]) continue; const n = min(M.quantePuo(P, k, c.disp[k]), floor(max(0, P.ris.o - serba) / CR[k].o)); if (n > 0) M.assolda(S, c, k, n, M.posto(c.es, k) >= 0 ? c.es : h?.es || c.es); }
    if (h) prendiTutto(S, h, c);
  }
}
export function prendiTutto(S, h, c) { // le truppe migliori a chi parte, il resto resta
  const T = [...h.es, ...c.es].filter(Boolean), m = {}; for (const x of T) m[x.k] = (m[x.k] || 0) + x.n; const O = Object.entries(m).map(([k, n]) => ({ k, n })).sort((a, b) => b.n * valore(b.k) - a.n * valore(a.k)); h.es = M.V6(); c.es = M.V6(); O.forEach((x, i) => { if (i < 6) h.es[i] = x; else M.unisci(c.es, x.k, x.n); }); }
const minacciata = (S, c, p) => S.E.some(e => e.p !== p && S.P[p].vis[e.i] && M.lunge(S, e.i, c.i) < 14 && potenza(e) > (forza(c.es) + (M.eroeIn(S, c.i)?.p === p ? potenza(M.eroeIn(S, c.i)) : 0)) * .8);
const VR = { o: 9, c: 7, l: 5, p: 5 };
function bersaglio(S, h, capo, liv, r, presi) {
  const W = M.cammini(S, h), io = potenza(h), V = S.P[h.p].vis, day = M.stradaMax(h), O = [], P = S.P[h.p], marg = [1.15, 1.35, 1.3][liv]; const giorni = c => max(0, c - h.mov) / day + .35;
  const nem = S.E.filter(e => e.p !== h.p && V[e.i]), peric = i => liv ? nem.reduce((s, e) => { const d = M.lunge(S, e.i, i); return d < 13 && potenza(e) > io * 1.15 ? max(s, 1 - d / 18) : s; }, 0) : 0;
  const rischio = con => { const f = potenzaDi(S, con); return io > f * marg ? 1 - f / io * .7 : 0; };
  const metti = (i, v, con) => { const c = W.C[i]; if (c > 1e8 || presi.has(i)) return; let q = 1; if (con) { q = rischio(con); if (!q) return; } const via = W.via(i); if (!via) return; const u = via.at(-1), z = lottaDi(S, h, u); if (z && !con) { q = rischio(z); if (!q) return; v += 4; } O.push([v * q / giorni(c) * (1 - .8 * peric(i)), i, via, v]); };
  const nCr = P.ris; for (const o of S.O) { if (!V[o.i]) continue; let v = 0, con = null; switch (o.k) { case 'mucchio': v = 3 + (o.r === 'o' ? o.q / 350 : o.r === 'c' ? 2 : nCr[o.r] < 8 ? 2.5 : 1); break; case 'forziere': v = 5; break; case 'arte': v = 4 + AR[o.a][2] * 2.5; break; case 'mina': v = o.p === h.p ? 0 : VR[o.r] * (S.giorno < 25 ? 1.5 : 1) * (o.p >= 0 ? 1.2 : 1); break; case 'mulino': v = o.set === M.settimana(S) ? 0 : 3; break; case 'fonte': v = h.mana < M.manaMax(h) * .3 && !o.u?.includes(h.id + M.settimana(S)) ? 2 : 0; break; case 'sapere': case 'arena': v = o.u?.includes(h.id) ? 0 : capo ? 6 : 3; break; case 'altare': v = h.mag.includes(o.m) || !M.sa(h, o.m) ? 0 : 2.5; break; case 'torre': v = o.u?.includes(h.p) ? 0 : 3; break; case 'casa': v = M.posto(h.es, o.m) >= 0 && o.n > 0 ? min(o.n, M.quantePuo(P, o.m, o.n)) * valore(o.m) / 25 : 0; break; case 'rovine': v = o.vuota ? 0 : 9; con = { t: 'rovine', o: o.id }; break; case 'mostro': v = o.passo ? 5 : 2.5; con = { t: 'mostro', o: o.id }; break; } if (v > 0) metti(o.i, v, con); }
  for (const c of S.C) { if (!V[c.i]) continue; if (M.tregua(S, c, h.p)) continue; if (c.p !== h.p) metti(c.i, c.p < 0 ? 26 : 40, lottaDi(S, h, c.i)); else { const f = forza(c.es); if (capo && f > forza(h.es) * .22 && !M.eroeIn(S, c.i)) metti(c.i, 6 + min(24, f / max(20, forza(h.es)) * 16)); if (minacciata(S, c, h.p) && capo) metti(c.i, 14); if (h.mana < 5 && c.ed.magi1 && h.mag.length > 2 && h.i !== c.i) metti(c.i, 3); } }
  for (const e of nem) metti(e.i, 16 + e.liv * 1.5, { t: 'eroe', e: e.id });
  // esplorare: il bordo del visto
  let b = null; for (let i = 0; i < V.length; i++) { const c = W.C[i]; if (c > 1e8 || !V[i] || M.zonaMostro(S, i) || M.oggetto(S, i) || M.eroeIn(S, i) || M.cittaIn(S, i)) continue; let n = 0; const [x, y] = M.xyN(S, i); for (const [a, d] of [[4, 0], [-4, 0], [0, 4], [0, -4], [3, 3], [-3, 3], [3, -3], [-3, -3]]) { const X = x + a, Y = y + d; if (X > 0 && Y > 0 && X < S.N - 1 && Y < S.N - 1 && !V[Y * S.N + X]) n++; } if (n < 2) continue; const v = n * .75 / giorni(c) * (1 - .8 * peric(i)); if (!b || v > b[0]) b = [v, i]; } if (b) { const via = W.via(b[1]); if (via?.length) O.push([b[0], b[1], via, 3]); }
  if (liv === 0) for (const o of O) o[0] *= .5 + r(); O.sort((a, b) => b[0] - a[0]); return O[0];
}
export function abilita(h, liv) { const V = { offesa: 7, corazza: 7, logistica: 8, tiro: 5, comando: 5, saggezza: ER[h.k].t === 'm' ? 8 : 4, stregoneria: ER[h.k].t === 'm' ? 6 : 1, fortuna: 4, finanza: 4, vista: 2, assedio: 3, necromanzia: 9 }; while (h.sc.length) { const a = h.sc[0].ab; M.scegliAb(h, liv ? [...a].sort((x, y) => V[y] - V[x])[0] : a[0]); } }
// chi guida l'esecuzione risponde alle lotte con l'esito: const R = yield { k: 'lotta', h, con }
export function* turno(S, r) {
  const p = S.chi, P = S.P[p], liv = P.liv ?? 1; yield* cittadina(S, p, r, liv);
  // altri eroi
  const E0 = M.eroi(S, p), vuole = liv === 0 ? 1 + (S.giorno > 10) : S.giorno < 3 ? 2 : S.giorno < 16 ? 2 : 3; if (E0.length < vuole) for (const c of M.citta(S, p)) if (!M.eroeIn(S, c.i) && P.ris.o >= M.INGAGGIO + (E0.length ? 300 : 0)) { const T = M.inTaverna(S, p); if (T[0]) { const h = M.ingaggia(S, c, T[0], r); if (h) { yield { k: 'nasce', h: h.id }; break; } } }
  const H = M.eroi(S, p).sort((a, b) => potenza(b) + b.liv * 5 - potenza(a) - a.liv * 5), presi = new Set();
  for (const h of H) { const capo = h === H[0]; for (let g = 0; g < 25 && S.E.includes(h) && P.vivo; g++) {
    if (h.mov < 1) break; const c0 = M.cittaIn(S, h.i); if (c0?.p === p) { if (capo) prendiTutto(S, h, c0); M.studia(S, h, c0); if (g > 6 && c0) { /* esce comunque */ } }
    const b = bersaglio(S, h, capo, liv, r, presi); if (!b || b[0] < .2) break; const [, i, via] = b; let fermo = 0;
    for (const j of via) { const da = h.i, q = M.passo(S, h, j); if (q.ko) { fermo = q.ko === 'stanco' ? 2 : 1; break; } if (q.passo) yield { k: 'passo', h: h.id, da, i: h.i }; if (q.presa) yield { k: 'presa', c: q.entra.id, p, da: q.presa.da }; if (q.incontro) { fermo = 1; presi.add(i); if (capo || potenza(q.incontro) > potenza(h) !== !capo) void 0; break; }
      if (q.prendi) { const o = q.prendi; let R = M.prendi(S, h, o, r); if (R.scegli) { const k = o.k === 'forziere' ? (capo && S.giorno > 7 ? 'es' : 'oro') : o.k === 'arena' ? (h.st[0] <= h.st[1] ? 'a' : 'd') : 'si'; R = M.prendi(S, h, o, r, k); } if (R.assolda) R = M.prendi(S, h, o, r, 99); presi.add(o.i); yield { k: 'preso', h: h.id, o, R }; if (R.lotta) { const E = yield { k: 'lotta', h, con: R.lotta }; void E; if (!S.E.includes(h)) break; } fermo = 1; break; }
      if (q.lotta) { const E = yield { k: 'lotta', h, con: q.lotta }; if (!E?.v || !S.E.includes(h)) { fermo = 1; } else abilita(h, liv); fermo = 1; break; } }
    for (const e of M.eroi(S, p)) abilita(e, liv); if (fermo === 2) break; if (!fermo && h.i === i && c0?.i === i) break; if (!fermo) presi.add(i);
  } }
  yield* cittadina(S, p, r, liv); void stat; void MA;
}
