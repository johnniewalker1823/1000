// Come ragiona chi siede al tavolo, e che cosa si può capire guardandolo. Nessuno vede ciò che non dovrebbe:
// ognuno parte dalla propria soffiata, dalla notizia pubblica e da ciò che ha visto fare.
import { SCALA, MOSSE, minimo, puo, cabe, spiabili, quante } from './regole.js';
const { exp, log, max, min } = Math;
// leggere = quanto si tiene conto delle mosse altrui; caldo = quanto si sbaglia
export const LIV = { facile: { leggere: .1, caldo: 1.7, sbaglia: .16 }, medio: { leggere: .5, caldo: 1.2, sbaglia: .08 }, difficile: { leggere: 1, caldo: .35, sbaglia: 0 } };
const media = L => L.length ? L.reduce((a, x) => a + x, 0) / L.length : 0;
// movimento atteso di ogni titolo sapendo solo le coppie note { titolo: mossa }
const daNote = (G, note) => { const R = MOSSE[G.K].slice(); for (const x in note) R.splice(R.indexOf(note[x]), 1); const m = media(R); return Array.from({ length: G.K }, (_, x) => note[x] ?? m); };
export const pubbliche = G => Object.fromEntries(G.pub.map(x => [x, G.mov[x]]));
export const note = (G, i) => { const n = pubbliche(G); n[G.tip[i]] = G.mov[G.tip[i]]; for (const j of G.sa[i]) n[G.tip[j]] = G.mov[G.tip[j]]; return n; };
// ---- le letture: L[j]["x,m"] = quanto le mosse di j si spiegano con «sa che x si muove di m» (logaritmo)
export function letture(G) { if (!G.L) { const p = pubbliche(G), M = MOSSE[G.K].filter(m => !Object.values(p).includes(m)); G.L = G.P.map(() => { const o = {}; for (let x = 0; x < G.K; x++) if (!(x in p)) for (const m of M) o[x + ',' + m] = 0; return o; }); } return G.L; }
const guarda = (G, j, f) => { const o = letture(G)[j], p = pubbliche(G); for (const k in o) { const [x, m] = k.split(',').map(Number); o[k] += log(max(.03, f(daNote(G, { ...p, [x]: m }), x, m))); } };
// tutte le combinazioni ancora possibili per chi guarda, con il loro peso: { E: movimento atteso, chi[j]: { "x,m": probabilità } }
export function credenza(G, i, w = 1) {
  const n = note(G, i), E0 = daNote(G, n); const L = letture(G), J = [...Array(G.N).keys()].filter(j => j !== i && !G.sa[i].includes(j)), U = [...Array(G.K).keys()].filter(x => !(x in n)), M = MOSSE[G.K].filter(m => !Object.values(n).includes(m)); if (!w || !J.length) return { E: E0, chi: {}, n, P: null };
  const S = Array(G.K).fill(0), chi = Object.fromEntries(J.map(j => [j, {}])), P = {}; let T = 0; const mov = {}, da = {};
  const asse = (q, usati, l) => { if (q === J.length) { const p = exp(l); T += p; for (const x of U) { S[x] += p * mov[x]; P[x + ',' + mov[x]] = (P[x + ',' + mov[x]] || 0) + p; } for (const j of J) { const k = da[j] + ',' + mov[da[j]]; chi[j][k] = (chi[j][k] || 0) + p; } return; } for (const x of U) if (!usati.includes(x)) { da[J[q]] = x; asse(q + 1, [...usati, x], l + w * (L[J[q]][x + ',' + mov[x]] || 0)); } };
  const perm = (q, R) => { if (q === U.length) return asse(0, [], 0); R.forEach((m, k) => { mov[U[q]] = m; perm(q + 1, R.filter((_, h) => h !== k)); }); }; perm(0, M);
  for (const j of J) for (const k in chi[j]) chi[j][k] /= T; for (const k in P) P[k] /= T; return { E: E0.map((e, x) => U.includes(x) ? S[x] / T : e), chi, n, P };
}
// ---- quanto vale un mucchio: un'azione si può rivendere subito al prezzo di adesso, quindi una discesa non toglie nulla
const azione = (G, x, E) => G.pr[x] + max(0, E[x]) * .9;
export const vale = (G, l, E, i) => G.lotti[l].c.reduce((a, c) => a + (c.cop && c.da !== i ? 4.5 : c.t === 'a' ? c.q * azione(G, c.x, E) : c.t === 's' ? (G.P[i]?.pot === 'spese' ? 0 : -c.n) : 3), 0);
const morbido = (O, t) => { const m = max(...O.map(o => o.u)); let s = 0; for (const o of O) s += o.p = exp((o.u - m) / t); for (const o of O) o.p /= s; return O; };
// le offerte possibili per i e quanto gli convengono, secondo il suo modo di fare
export function offerte(G, i, E, io) {
  const tipo = G.P[i].tipo, O = [], prima = G.offerte[i] === 0, chi = io ? i : -2;
  for (let l = 0; l < G.N; l++) {
    const g = minimo(G, l); if (!puo(G, i, l, g)) continue; let u = vale(G, l, E, chi) - SCALA[g]; const vede = G.lotti[l].c.filter(c => c.t === 'a' && (!c.cop || io && c.da === i));
    if (tipo === 'prudente' && SCALA[g] > 8) u -= 30; if (tipo === 'poco' && G.fatti[i].some(f => f.k === 'offre' && f.l === l)) u += 3;
    if (tipo === 'finta' && prima && SCALA[g] <= 3 && vede.some(c => E[c.x] <= -2)) u += 7;
    if (tipo === 'diretta' && vede.some(c => E[c.x] >= 3 && c.q)) { let h = g + 2; while (h > g && !puo(G, i, l, h)) h--; O.push({ l, g: h, u: u - (SCALA[h] - SCALA[g]) * .3 + 1 }); } else O.push({ l, g, u });
  } return O;
}
// da quale movimento atteso in giù si vende
const soglia = (G, i) => ({ prudente: 1.6, raccoglie: -1.5 })[G.P[i].tipo] ?? (G.P[i].soldi < 6 ? .7 : .2);
const probVende = (G, i, e, t = .8) => 1 / (1 + exp((e - soglia(G, i)) / t));
// comprare: quanto rende ogni titolo, contro il tenersi le monete
const acquisti = (G, i, E, X = []) => { const t = G.P[i].tipo, O = [{ x: null, u: t === 'raccoglie' ? .8 : 1.6 }]; for (let x = 0; x < G.K; x++) { const n = quante(G, i, x, X); if (!n) continue; O.push({ x, u: n * E[x] - (t === 'prudente' && E[x] < 1.6 ? 6 : 0) }); } return O; };
const quale = (r, O) => { let q = r(); for (const o of O) if ((q -= o.p) <= 0) return o; return O.at(-1); };
export const attese = (G, i, liv) => credenza(G, i, G.P[i].tipo === 'segue' ? max(.7, LIV[liv].leggere) : LIV[liv].leggere).E;
// ---- le decisioni
export function scegliMetti(G, i, r, E) { // la carta che gli interessa di più va coperta, in un mucchio che sembra povero; le spese vanno dove gli altri vorranno andare
  const H = G.mani[i], v = c => c.t === 'a' ? c.q * azione(G, c.x, E) : c.t === 's' ? -c.n : 3, A = [...H.keys()].sort((a, b) => v(H[a]) - v(H[b])), liberi = [...Array(G.N).keys()].filter(l => cabe(G, l)).sort((a, b) => vale(G, a, E, i) - vale(G, b, E, i)); const k = G.posa ? A.at(-1) : A.at(-2) ?? A[0], c = H[k];
  if (c.t === 's') return [k, liberi.at(-1)]; if (G.posa) return [k, liberi[0]]; return [k, liberi[Math.min(liberi.length - 1, 1 + Math.floor(r() * 2))]];
}
export const scegliOfferta = (G, i, r, E, caldo) => quale(r, morbido(offerte(G, i, E, 1), caldo));
export function scegliSpia(G, i, r) { const S = spiabili(G, i), c = credenza(G, i, 1).chi; const sic = j => c[j] ? max(...Object.values(c[j])) : 1; return S.sort((a, b) => sic(a) - sic(b))[0]; }
export const scegliVendi = (G, i, r, E, sb = 0) => { const p = G.P[i]; if (G.g >= G.max) return p.az.flatMap((n, x) => n && (E[x] < 0) !== (r() < sb) ? [x] : []); return p.az.flatMap((n, x) => n && (E[x] < soglia(G, i)) !== (r() < sb) ? [x] : []); };
export const scegliCompra = (G, i, r, E, X, caldo) => quale(r, morbido(acquisti(G, i, E, X), caldo)).x;
export function decidi(G, i, r, liv) {
  const E = attese(G, i, liv), l = LIV[liv];
  if (G.fase === 'carte') return ['metti', ...scegliMetti(G, i, r, E)]; if (G.fase === 'asta') { const o = scegliOfferta(G, i, r, E, l.caldo); return ['offri', o.l, o.g]; } if (G.fase === 'spia') return ['spia', scegliSpia(G, i, r)]; if (G.fase === 'vende') { const X = scegliVendi(G, i, r, E, l.sbaglia); return ['vendi', X, scegliCompra(G, i, r, E, X, l.caldo * .8)]; }
}
// ---- che cosa si impara da una mossa: si chiama PRIMA di farla, per tutti allo stesso modo
export function osservaOfferta(G, j, l, g) { guarda(G, j, E => { const O = morbido(offerte(G, j, E, 0), 2.2), q = O.filter(o => o.l === l), p = q.reduce((a, o) => a + o.p, 0), salto = g - minimo(G, l); return p * (G.P[j].tipo === 'diretta' && q[0] ? (q[0].g - minimo(G, l) > 0) === (salto > 0) ? .9 : .15 : 1); }); }
export function osservaVendita(G, j, X, c = null) { guarda(G, j, E => .02 + .98 * morbido(acquisti(G, j, E, X), 1.2).find(o => o.x === c)?.p); const ult = G.g >= G.max; for (let x = 0; x < G.K; x++) if (G.P[j].az[x]) guarda(G, j, E => { const p = ult ? 1 / (1 + exp(E[x] / .8)) : probVende(G, j, E[x]); return .06 + .88 * (X.includes(x) ? p : 1 - p); }); }
// quando i mucchi si aprono si vede che cosa ognuno aveva coperto: la carta che gli interessava di più
export function osservaCoperte(G) { for (let j = 0; j < G.N; j++) { const C = G.lotti.flatMap(l => l.c).filter(c => c.da === j), F = G.fatti[j].filter(f => f.k === 'metti'), s = C.find(c => c.id === F.find(f => !f.cop)?.id), n = C.find(c => c.id === F.find(f => f.cop)?.id); if (s?.t !== 'a' || n?.t !== 'a' || s.x === n.x) continue; guarda(G, j, E => 1 / (1 + exp((s.q * azione(G, s.x, E) - n.q * azione(G, n.x, E)) / 1.5))); } }
