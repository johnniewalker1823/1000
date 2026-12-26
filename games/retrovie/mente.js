// L'altro stato maggiore: usa gli stessi ordini di chi gioca (strade, depositi, che cosa mandare) e vede le stesse cose.
import { N, VIC, dist, ROCCIA, FIUME } from './mappa.js';
import { RAG, DEP, COSTO, DT, reti, passo, clona, buona, noDeposito, tratto, costoVia, costoCasella, ordinaStrada, ordinaDeposito, imposta, precedenza, forza, terre, unito } from './regole.js';
const { max, min } = Math;
export const nuovaMente = (q, liv) => ({ q, liv, t: liv === 'facile' ? 9 : 2, r: 7 + q * 13, tp: 0 });
const caso = a => { a.r = a.r * 48271 % 2147483647; return a.r / 2147483647; };
const nascondi = (o, k, v) => Object.defineProperty(o, k, { value: v, enumerable: false, configurable: true, writable: true });

// quanto costa arrivare in ogni casella partendo dalla rete che funziona
function costi(s, q) { const C = reti(s)[q].casa, D = new Float32Array(N).fill(1e9), F = new Set(), pr = new Int16Array(N).fill(-1); for (let i = 0; i < N; i++) if (C[i] >= 0) { D[i] = C[i] * .12; F.add(i); } while (F.size) { let i = -1; for (const x of F) if (i < 0 || D[x] < D[i]) i = x; F.delete(i); for (const j of VIC[i]) { if (!buona(s, q, j)) continue; const c = D[i] + .6 + costoCasella(s, j); if (c < D[j] - 1e-6) { D[j] = c; pr[j] = i; F.add(j); } } } return { D, pr, C }; }
const via = (K, i) => { const R = [i]; while (K.pr[R[0]] >= 0) R.unshift(K.pr[R[0]]); return R; };
// quanti depositi restano a secco se cade una casella di strada
export function nodi(s, q) { const N_ = reti(s)[q].casa, W = new Float32Array(N), D = s.D.filter(d => d.q === q && !d.staz && N_[d.i] >= 0); for (const d of D) { let i = d.i; const F = N_; while (F[i] > 0) { W[i] += 1; i = VIC[i].find(j => F[j] === F[i] - 1); } } for (let i = 0; i < N; i++) if (W[i] && !s.D.some(d => d.i === i)) { const V = new Set([i, s.m.S[q]]), Q = [s.m.S[q]]; for (const a of Q) for (const b of VIC[a]) if (!V.has(b) && s.R[b] && s.O[b] === q) { V.add(b); Q.push(b); } W[i] = D.filter(d => !V.has(d.i)).length; } return W; }

// le cose che si potrebbero fare adesso, dalla migliore
export function mosse(s, q, o = {}) {
  const K = costi(s, q), L = [], op = 1 - q, D = s.D.filter(d => d.q === q), mie = D.filter(d => !d.staz && K.C[d.i] >= 0), T = nodi(s, op), io = nodi(s, q), sue = s.S.filter(e => e.q === op), miei = s.S.filter(e => e.q === q), cop = new Uint8Array(N); for (const d of D) if (K.C[d.i] >= 0) for (let i = 0; i < N; i++) if (dist(i, d.i) <= (d.staz ? 3 : RAG)) cop[i]++;
  const E = s.D.filter(d => d.q === op);
  for (let i = 0; i < N; i++) {
    if (K.D[i] > 90 || s.m.T[i] === ROCCIA || s.m.T[i] === FIUME || noDeposito(s, q, i)) continue; const V = via(K, i), c = costoVia(s, V) + DEP; if (c > 75) continue; let v = 0, per = 0, aiu = 0; for (const e of sue) { const d = dist(e.i, i); if (d <= 3) per += e.h / 100 * (4 - d) / 3; } for (const e of miei) if (dist(e.i, i) <= 3) aiu += e.h / 100;
    for (let j = 0; j < N; j++) { if (dist(i, j) > RAG || s.m.T[j] >= ROCCIA) continue; const u = cop[j]; if (s.O[j] === op) { v += u ? .12 : .32; if (s.R[j]) v += (o.tagli ?? 1) * min(4, T[j]) * (u ? .25 : .8); } else if (s.O[j] < 0) v += u ? .06 : .26; else if (!u) v += .04; }
    for (const e of E) if (dist(e.i, i) <= RAG) v += e.staz ? 9 : 2.5; for (const w of s.m.V) if (s.O[w.i] !== q && dist(w.i, i) <= 3) v += 3; v -= dist(i, s.m.S[op]) * (o.av ?? .35); v -= max(0, per - aiu * .6) * (o.per ?? 4); const gir = K.C[V[0]] + V.length; v -= gir * (o.gir ?? .42); if (mie.length < 2) v += 5; if (mie.length > (o.mx ?? 6)) v -= (mie.length - (o.mx ?? 6)) * 2.5;
    L.push({ k: 'dep', i, via: V, c, p: v - c * (o.co ?? .24) });
  }
  L.sort((a, b) => b.p - a.p); const M = []; for (const l of L) if (M.every(m => dist(m.i, l.i) > 2) && M.push(l) >= 5) break;
  for (const w of s.m.V) if (K.C[w.i] < 0 && K.D[w.i] < 60 && s.O[w.i] !== op) { const V = via(K, w.i), c = costoVia(s, V), per = sue.filter(e => dist(e.i, w.i) <= 2).length; M.push({ k: 'villa', i: w.i, via: V, c, p: (w.k === 'segheria' ? (s.t < 420 ? 11 : 4) : w.k === 'rimessa' ? 7 + mie.length : 6 + mie.length) - c * .16 - per * 4 }); }
  // una seconda strada dove una sola casella tiene in vita più depositi
  if (o.doppie !== 0) { let b = -1; for (let i = 0; i < N; i++) if (io[i] >= 2 && (b < 0 || io[i] > io[b])) { const p = Math.min(...sue.map(e => dist(e.i, i)), 9); if (p <= 5) b = i; } if (b >= 0 && mie.length > 1) { const f = mie.reduce((a, d) => K.C[d.i] > K.C[a.i] ? d : a), ex = new Float32Array(N); for (let i = 0; i < N; i++) if (s.R[i] && io[i]) ex[i] = 3; ex[b] = 60; const V = tratto(s, q, s.m.S[q], f.i, ex); if (V && !V.includes(b)) { const c = costoVia(s, V); if (c > 2 && c < 45) M.push({ k: 'giro', i: f.i, via: V, c, p: 2 + io[b] * 2.2 - c * .16 }); } } }
  return M.sort((a, b) => b.p - a.p);
}
export function fai(s, q, m) { let n = 0; const V = m.via; let a = 0; if (m.k === 'giro') { for (const i of V) if (!s.R[i] && !s.L[q].some(l => l.i === i)) { s.L[q].push({ k: 'via', i }); n++; } return n; } if (V.length > 1) n = ordinaStrada(s, q, V.slice(a), m.k === 'dep'); else if (m.k === 'dep') n = ordinaDeposito(s, q, m.i); return n; }
// che cosa mandare a ogni deposito, e chi ha la precedenza
export function dosa(s, q, z = 2) { let b = null, bp = 0; for (const d of s.D) { if (d.q !== q || d.staz) continue; let io = 0, lo = 0; for (const e of s.S) if (dist(e.i, d.i) <= RAG + 1) { if (e.q === q) io += e.h / 100 * (.4 + min(1, e.am)); else lo += e.h / 100 * (.4 + min(1, e.am)); } imposta(s, q, d.id, z === 0 ? 0 : z === 2 ? (lo > .5 && d.m < d.p ? 1 : lo > .5 && d.p < 4 ? 2 : 0) : lo < .5 ? 0 : io > lo * 1.15 || d.m < 3 ? 1 : lo > io * 1.5 ? 2 : 0); const p = lo * (d.p < 5 || d.m < 5 ? 2 : 1) + (s.t - d.nato < 25 && lo > 0 ? 1 : 0); if (p > bp) { bp = p; b = d; } } if (b && !b.pr && z !== 3) precedenza(s, q, b.id); }
// quanto sta bene una parte: serve a confrontare i futuri provati
export function giudizio(s, q) { if (s.esito !== null) return s.esito === q ? 900 : s.esito === 2 ? 0 : -900; const v = p => { const R = reti(s)[p].casa; let a = terre(s, p) + forza(s, p) * .06 + s.M[p] * .25; for (const d of s.D) if (d.q === p && !d.staz) a += R[d.i] >= 0 ? 9 + min(12, d.p + d.m) * .4 : 1; for (const w of s.m.V) if (s.O[w.i] === p && R[w.i] >= 0) a += w.k === 'rimessa' ? 16 : 12; return a - s.iso[p] * 2; }; return v(q) - v(1 - q); }

export function pensa(s, a, dt) {
  if (s.esito !== null) return; const q = a.q; if ((a.tp -= dt) <= 0) { a.tp = a.liv === 'facile' ? 9 : a.liv === 'medio' ? 7 : 2; if (a.st !== undefined) { for (const d of s.D) if (d.q === q && !d.staz) d.st = a.st; } else if (a.liv !== 'facile') dosa(s, q, a.z); else for (const d of s.D) if (d.q === q && !d.staz) d.st = 1; }
  if (a.F) return futuri(s, a); if ((a.t -= dt) > 0) return; a.t = a.liv === 'facile' ? 5 : 1.4; if (s.L[q].length) { if (a.liv !== 'facile' && s.L[q].length && s.G[q].attesa && s.S.some(e => e.q !== q && dist(e.i, s.L[q][0].i) <= 1)) s.L[q] = []; return; }
  if (a.liv === 'facile') { const M = mosse(s, q, { tagli: 0, doppie: 0 }).filter(m => m.c <= s.M[q] + 25); if (!M.length) return; const m = M[min(M.length - 1, caso(a) < .55 ? 0 : 1 + (caso(a) * 3 | 0))]; if (m.p > -8) fai(s, q, m); a.t = 13; return; }
  const M = mosse(s, q, a.o).filter(m => m.p > -14); if (!M.length) return; const P = M.filter(m => m.c <= s.M[q] + 14).slice(0, a.liv === 'medio' ? 2 : 5); if (!P.length) return; nascondi(a, 'F', { P: [...P, null], k: 0, c: null, n: 0, v: [], passi: a.liv === 'medio' ? 70 : 180 });
}
// prova nella testa ogni mossa, la guarda andare avanti (un quarto di minuto, o più di mezzo per il più capace) e sceglie
const FETTA = 45;
function futuri(s, a) { const F = a.F, q = a.q, PASSI = F.passi; if (!F.c) { F.c = clona(s); F.n = 0; const m = F.P[F.k]; if (m) fai(F.c, q, m); } for (let i = 0; i < FETTA && F.n < PASSI && F.c.esito === null; i++, F.n++) { passo(F.c); if (F.n % 25 === 0) { dosa(F.c, q); dosa(F.c, 1 - q); } } if (F.n < PASSI && F.c.esito === null) return; F.v[F.k] = giudizio(F.c, q) + (F.P[F.k] ? F.P[F.k].p * .4 : -3); F.c = null; if (++F.k < F.P.length) return; let b = 0; F.v.forEach((v, i) => { if (v > F.v[b]) b = i; }); const m = F.P[b]; a.F = null; if (m && !s.L[q].length && m.via.every(i => buona(s, q, i))) fai(s, q, m); a.t = a.liv === 'medio' ? 6 : m ? .6 : 3; }

// ---------- giocatori di prova ----------
export function aCaso(s, a, dt) { if ((a.t -= dt) > 0) return; a.t = 4; const q = a.q; for (const d of s.D) if (d.q === q && caso(a) < .2) d.st = caso(a) * 3 | 0; if (s.L[q].length) return; const K = costi(s, q), C = []; for (let i = 0; i < N; i++) if (K.D[i] < 45 && K.C[i] < 0) C.push(i); if (C.length) { const i = C[caso(a) * C.length | 0]; fai(s, q, { k: caso(a) < .6 ? 'dep' : 'via', i, via: via(K, i) }); } }
// dritto verso la stazione dell'altro, solo munizioni
export function ingordo(s, a, dt) { if ((a.t -= dt) > 0) return; a.t = 1.5; const q = a.q; for (const d of s.D) if (d.q === q) d.st = 1; if (s.L[q].length) return; const K = costi(s, q), op = s.m.S[1 - q]; let b = -1, v = 1e9; for (let i = 0; i < N; i++) { if (K.D[i] > 60 || s.m.T[i] === FIUME || noDeposito(s, q, i)) continue; const V = via(K, i); if (V.length > 6) continue; const c = dist(i, op) * 4 + costoVia(s, V) * .3; if (c < v) { v = c; b = i; } } if (b >= 0 && costoVia(s, via(K, b)) + DEP <= s.M[q] + 20) fai(s, q, { k: 'dep', i: b, via: via(K, b) }); }
