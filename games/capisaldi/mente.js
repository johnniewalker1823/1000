// Chi muove i reparti: guarda le stesse cose che vede chi gioca, con le stesse regole. Un ordine alla volta.
// L’impulsivo ogni giorno dimentica qualche reparto e guarda solo una parte delle mosse.
import { N, VIC, TIPI, CARTE, carta, dist, su, mosse, prevedi, puo, puoPonte, rompi, muovi, attacca, chiudi, arriva, riparo, costo, uscite, copia, punti, conto, stelle, meteo, corridoio } from './regole.js';
import { rng } from '../../js/util.js';
const { max, min, exp } = Math;
// indoli: quanto vale colpire (at), quanto pesano i luoghi (ob), la prudenza (pr), tagliare i rifornimenti (ta), riposare (ri)
export const INDOLI = { pari: { at: 1, ob: 1, pr: 1, ta: 1, ri: 1 }, duro: { at: 1.35, ob: 1.1, pr: .7, ta: 1, ri: .7 }, cauto: { at: .9, ob: .8, pr: 1.5, ta: .8, ri: 1.4 }, meta: { at: .9, ob: 1.8, pr: .8, ta: .8, ri: .7 }, taglia: { at: .9, ob: .9, pr: 1, ta: 2.4, ri: .9 }, assalto: { at: 1.15, ob: 2.8, pr: .4, ta: .6, ri: .8 }, fretta: { at: 1.5, ob: .7, pr: .15, ta: 0, ri: .2 } };
const lontano = new Map(); // distanza vera da una casella, a passi di fanteria
function via(s, i, acqua) { const k = s.b + i + acqua; let D = lontano.get(k); if (D) return D; const T = carta(s).T, P = carta(s).P; D = new Float32Array(N).fill(99); D[i] = 0; const Q = [i]; while (Q.length) { const a = Q.shift(); for (const b of VIC[a]) { if (T[b] === 'a' || T[b] === 'f' && (acqua ? 1 : !P[b])) continue; const n = D[a] + (carta(s).S.has(a * N + b) ? .7 : T[b] === '.' ? 1 : 1.35); if (n < D[b] - .01) { D[b] = n; Q.push(b); } } } lontano.set(k, D); return D; }
// quanto rischia chi sta in j: forza che ogni avversario può portarci al prossimo turno
function minaccia(s, q) { const M = new Float32Array(N), K = new Float32Array(N); for (const e of s.U) { if (e.q === q) continue; const f = (1 - .5 * e.st / 100) * (e.r <= 0 ? .5 : 1) * e.h / 10, a = TIPI[e.t].a * f, c = TIPI[e.t].c * f, S = new Set(); if (e.t === 'art') { for (let i = 0; i < N; i++) if (dist(i, e.i) <= 3) S.add(i); } else { const z = { ...e, m: 0 }; for (const [j, v] of mosse(s, z)) if (!v.no) for (const k of VIC[j]) S.add(k); } for (const i of S) { M[i] += a; K[i] += c; } } return { M, K }; }
function mete(s, q) {
  const c = carta(s), B = c.b, L = []; const E = s.U.filter(u => u.q !== q), A = s.U.filter(u => u.q === q); for (const o of c.obj) { const mio = s.O[o.i] === q, vic = E.reduce((a, u) => Math.min(a, dist(u.i, o.i)), 9); L.push({ i: o.i, v: o.v * (mio ? vic <= 1 ? 1.5 : vic <= 3 ? .9 : .18 : 1), mio, n: A.filter(u => dist(u.i, o.i) <= 1).length }); }
  if (B.giornata && s.t <= B.giornata.a) { const i = B.giornata.i[1] * 8 + B.giornata.i[0]; L.push({ i, v: q ? 4 : 3, mio: s.O[i] === q, n: A.filter(u => dist(u.i, i) <= 1).length }); }
  if (B.corridoio && s.t >= 5) L.push({ i: 8 * 8 + 3, v: 4, mio: false, n: 0 });
  for (const i of uscite(s, q)) L.push({ i, v: 6, esce: 1, n: 0 });
  // chi deve solo distruggere cerca i più deboli
  if (B.colpo >= 1 || !L.length) for (const e of E) L.push({ i: e.i, v: (1 + (e.r <= 0 ? .8 : 0) + e.st / 100 - e.tr * .2) * B.colpo * (q ? .5 : .8), n: A.filter(u => dist(u.i, e.i) <= 1).length, e: 1 });
  if (B.fuga?.q === 1 && q === 0) for (const i of c.usc) L.push({ i, v: s.t >= B.fuga.da - 1 ? 2.2 : 1.5, n: A.filter(u => dist(u.i, i) <= 1).length }); return L;
}
export function valuta(s, u, C, I) { // tutte le possibilità di u, la migliore
  const { q } = u, W = C, acqua = meteo(s) === 'piena' ? 1 : 0, B = carta(s).b, esco = uscite(s, q).length, T = TIPI[u.t], loss = i => { const d = (u.t === 'car' ? W.R.K : W.R.M)[i], tr = i === u.i && !u.m ? u.tr : carta(s).O[i] ? 1 : 0; return min(u.h, .42 * d / riparo(s, i, u) / (1 + (u.t === 'car' ? 0 : tr * .3))); };
  const casa = i => { let v = 0, som = 0; for (const m of W.L) { const D = via(s, m.i, acqua)[i], x = m.i === i && m.e ? 0 : m.v * (m.mio || m.e ? 1 / (1 + .55 * max(0, m.n - (dist(u.i, m.i) <= 1 ? 1 : 0))) : 1 / (1 + .16 * m.n)) * (D === 0 ? 1.5 : D < 1.5 ? .95 : 1.05 * exp(-D * (m.esce ? .16 : u.t === 'cav' ? .13 : .24))); som += x; v = max(v, x); } return (v + som * .12) * I.ob; };
  const sup = i => W.D[i] >= 0 || VIC[i].some(j => W.D[j] >= 0) ? 0 : B.raggio[q] ? (u.r <= 1 ? 2.2 : u.r === 2 ? .9 : .35) : 0;
  const M = mosse(s, u), out = []; let base = null;
  for (const [i, m] of M) {
    if (m.no) continue; const fermo = i === u.i; if (q === 1 && B.fermi >= s.t && dist(i, u.i) > 1) continue; if (W.J && !fermo && W.J() < .4) continue; let p = casa(i) - loss(i) * .62 * T.val * I.pr - sup(i); if (u.t === 'art' && VIC[i].some(j => { const x = su(s, j); return x && x.q !== q; })) p -= 1.6; if (!fermo) p -= .12 + u.st / 90 * I.ri + (u.tr && W.R.M[u.i] > 0 ? .22 * u.tr : 0); if (esco && uscite(s, q).includes(i)) p += 6;
    if (I.ta && W.taglio) { const t = W.taglio(i); p += t * I.ta * .55; } const T0 = carta(s).T[i]; if (T0 === 'f' && B.meteo[s.t] === 'piena' && W.sa) p -= 5; if (W.sa && T0 === 'f') p -= .6;
    let q0 = p + (fermo ? (u.st / 100 * 1.5 + (u.tr < 3 ? .15 : 0)) * I.ri : 0), best = { u: u.id, i, e: 0, v: q0 }; if (fermo) base = q0;
    for (const e of s.U) { if (!puo(s, u, e, i)) continue; const r = prevedi(s, u, e, i), vo = carta(s).obj.find(o => o.i === e.i)?.v || 0; let v = p + I.at * (r.x * TIPI[e.t].val * (W.sa ? 1 : .8) + (r.muore ? 1.6 + B.colpo * 1.3 : r.via && r.dove >= 0 ? .7 + vo * .4 : r.via ? .5 : 0) + (u.t === 'art' && e.tr ? .45 : 0)) - r.y * TIPI[u.t].val * .85 * min(1.2, I.pr + .15) - (r.muoio ? 2.5 * I.pr : 0) - (u.st > 60 ? .7 * I.pr : .12); if (!B.raggio[q] && u.r <= 1) v -= .7; if (v > best.v) best = { u: u.id, i, e: e.id, v, x: r.x }; }
    if (W.ponti && u.t === 'art' && fermo) for (const j of W.ponti) if (puoPonte(s, u, j)) { const v = p + W.valP(j); if (v > best.v) best = { u: u.id, i, e: 0, ponte: j, v }; }
    out.push(best);
  }
  let b = out[0]; for (const o of out) if (o.v > b.v) b = o; b.g = b.v - (base ?? b.v); return b;
}
function quadro(s, q, liv, r) {
  const C = { R: minaccia(s, q), L: mete(s, q), D: arriva(s, q), sa: liv !== 'facile', J: liv === 'facile' ? r : null }, B = carta(s).b;
  if (liv !== 'facile') { const E = s.U.filter(u => u.q !== q), n = X => E.reduce((a, u) => a + (X[u.i] >= 0 || VIC[u.i].some(j => X[j] >= 0) ? 0 : 1), 0), n0 = n(arriva(s, 1 - q)), mem = new Map(), peso = meteo(s) === 'gelo' ? 1.5 : 1, caldi = new Set(); if (B.raggio[1 - q]) { const D0 = arriva(s, 1 - q); C.taglio = i => { if (D0[i] < 0 && !VIC[i].some(j => D0[j] >= 0) || su(s, i)?.q === q) return 0; let v = mem.get(i); if (v === undefined) { const f = { id: -1, q, t: 'fan', i }; s.U.push(f); v = min(4, max(0, n(arriva(s, 1 - q)) - n0)) * peso; s.U.pop(); mem.set(i, v); } return v; }; }
    if (B.ponti && !B.fragili && q === 0 && B.id !== 'sharon') { C.ponti = B.ponti.map(p => p[1] * 8 + p[0]); C.valP = i => { const oltre = E.filter(e => carta(s).O && dist(e.i, i) <= 3 && s.O[e.i] === 1 && VIC[i].some(j => dist(j, e.i) <= 2)); return oltre.length * .45; }; } }
  return C;
}
export function prossima(s, q, liv = 'medio', ind = 'pari', r) { // il prossimo ordine, o null
  r ||= rng(s.seme + s.t * 977 + s.U.length * 13); const I = INDOLI[ind] || INDOLI.pari, C = quadro(s, q, liv, r); let b = null; for (const u of s.U) { if (u.q !== q || u.f || (s.saltati || []).includes(u.id) || liv === 'facile' && (u.id * 7919 + s.t * 104729 + (s.seme >>> 3)) % 10 < 3) continue; const o = valuta(s, u, C, I); if (o.i === u.i && !o.e && o.ponte === undefined) continue; const t = o.g + (u.t === 'art' ? 1.5 : 0) + (o.e ? .4 : 0); if (o.g > .02 && (!b || t > b.t)) b = { ...o, t }; } return b;
}
export function esegui(s, o, ev = []) { const u = s.U.find(x => x.id === o.u); if (!u) return ev; if (o.i !== u.i && !u.m) muovi(s, u, o.i, ev); if (!s.U.includes(u)) return ev; if (o.ponte !== undefined) { if (puoPonte(s, u, o.ponte)) rompi(s, u, o.ponte, ev); return ev; } const e = o.e && s.U.find(x => x.id === o.e); if (e && puo(s, u, e)) attacca(s, u, e, ev); else if (o.i === u.i || !o.e) u.fermo = s.t; return ev; }
export function turnoIntero(s, q, liv, ind, r) { let n = 0; s.saltati = []; while (n++ < 40 && s.esito === null) { const o = prossima(s, q, liv, ind, r); if (!o) break; esegui(s, o); if (!o.e && o.ponte === undefined) s.saltati.push(o.u); } s.saltati = []; }
// quanto è messa bene la parte 0
const lato = (s, q) => s.U.reduce((a, u) => a + (u.q === q ? TIPI[u.t].val * (u.h * .1 + .35) * (1 - u.st / 260) * (u.r <= 0 ? .65 : u.r === 1 ? .85 : 1) : 0), 0);
export function stima(s) { const k = 1.1 + (carta(s).b.turni - s.t) / carta(s).b.turni * 1.1; let v = punti(s) * 1.0 + (lato(s, 0) - lato(s, 1)) * k * .9; for (const m of mete(s, 0)) if (!m.mio && !m.e) { let d = 9; for (const u of s.U) if (!u.q) d = min(d, via(s, m.i, 0)[u.i]); v += m.v * .35 * exp(-d * .3); } for (const m of mete(s, 1)) if (!m.mio && !m.e) { let d = 9; for (const u of s.U) if (u.q) d = min(d, via(s, m.i, 0)[u.i]); v -= m.v * .35 * exp(-d * .3); } return v; }
// il livello alto prova nella testa ogni indole, fa rispondere l'altro e sceglie
export function prova(s, q, k) { const c = copia(s); c.r = (c.r + 7919) | 0; turnoIntero(c, q, 'medio', k); chiudi(c); if (c.esito === null) { turnoIntero(c, 1 - q, 'medio', 'pari'); chiudi(c); } return (c.esito !== null ? punti(c) * 1.5 : stima(c)) * (q ? -1 : 1) + (k === 'pari' ? .1 : 0); }
export const scegli = (s, q, quali) => quali.map(k => [prova(s, q, k), k]).reduce((a, b) => b[0] > a[0] ? b : a)[1];
// certe giornate hanno un ordine dall'alto: chi comanda spinge comunque, come accadde
const spinta = (s, q) => q === 1 && (carta(s).b.assalto || []).includes(s.t);
export const pensieri = (s, q) => spinta(s, q) ? ['assalto', 'duro', 'meta'] : ['pari', 'cauto', 'meta', 'duro', 'taglia'];
export const indole = (s, liv, q = 1) => liv === 'facile' ? 'fretta' : liv === 'difficile' ? scegli(s, q, pensieri(s, q)) : spinta(s, q) ? 'assalto' : 'pari';
// giocatori di prova: a caso, e chi va sempre addosso al più vicino
export function aCaso(s, q, r) { for (const u of s.U.filter(u => u.q === q)) { if (!s.U.includes(u)) continue; const M = [...mosse(s, u)].filter(m => !m[1].no).map(m => m[0]); if (r() < .7) muovi(s, u, r.pick(M)); if (!s.U.includes(u)) continue; const E = s.U.filter(e => puo(s, u, e)); if (E.length && r() < .7) attacca(s, u, r.pick(E)); } }
export function vicino(s, q) { for (const u of s.U.filter(u => u.q === q)) { if (!s.U.includes(u)) continue; const E = () => s.U.filter(e => e.q !== q).sort((a, b) => dist(a.i, u.i) - dist(b.i, u.i)); let e = E()[0]; if (!e) return; if (dist(e.i, u.i) > TIPI[u.t].ga) { let b = u.i, bd = dist(u.i, e.i); for (const [j, m] of mosse(s, u)) if (!m.no && dist(j, e.i) < bd) { bd = dist(j, e.i); b = j; } if (b !== u.i) muovi(s, u, b); } if (!s.U.includes(u)) continue; e = E().find(e => puo(s, u, e)); if (e) attacca(s, u, e); } }
