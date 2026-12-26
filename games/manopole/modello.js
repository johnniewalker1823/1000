// L'orecchio calcolato: da un suono e da una frase ricava, istante per istante, quanta forza c'è in ogni zona dell'udito (scala ERB), con soglia di udibilità e mascheramento.
// Serve a tre cose: pareggiare i volumi, dire quanto due suoni sono diversi ALL'ORECCHIO (distanza 1 = appena una differenza sicura), disegnare il confronto. Niente pagina, niente WebAudio.
import { valori, armonica, ampiezza, motoFiltro, caduta, calofm, nota, LFO } from './suono.js';
const { sin, cos, PI, max, min, exp, log2, log10, abs, sqrt } = Math, SR = 48000;
// ---- filtro: le stesse formule del BiquadFilter
function biq(tipo, f0, Q) { const w = 2 * PI * min(f0, SR * .499) / SR, c = cos(w), s = sin(w), a = tipo === 'bandpass' ? s / (2 * Q) : s / (2 * 10 ** (Q / 20)); return tipo === 'lowpass' ? [(1 - c) / 2, 1 - c, (1 - c) / 2, 1 + a, -2 * c, 1 - a] : tipo === 'highpass' ? [(1 + c) / 2, -1 - c, (1 + c) / 2, 1 + a, -2 * c, 1 - a] : [a, 0, -a, 1 + a, -2 * c, 1 - a]; }
const risp = (B, f) => { const w = 2 * PI * f / SR, c = cos(w), s = sin(w), c2 = cos(2 * w), s2 = sin(2 * w), nr = B[0] + B[1] * c + B[2] * c2, ni = -B[1] * s - B[2] * s2, dr = B[3] + B[4] * c + B[5] * c2, di = -B[4] * s - B[5] * s2, m = dr * dr + di * di; return [(nr * dr + ni * di) / m, (ni * dr - nr * di) / m]; };
const potc = (B, c) => { const d = 2 * c * c - 1; return (B[0] * B[0] + B[1] * B[1] + B[2] * B[2] + 2 * B[1] * (B[0] + B[2]) * c + 2 * B[0] * B[2] * d) / (B[3] * B[3] + B[4] * B[4] + B[5] * B[5] + 2 * B[4] * (B[3] + B[5]) * c + 2 * B[3] * B[5] * d); };
export function filtri(v, su = 0) { const f = max(10, v.taglio * 2 ** su), q = v.tipo === 'bandpass' ? .9 * 10 ** (v.ris / 40) : 0; return q ? [biq(v.tipo, f, q), biq(v.tipo, f, q)] : [biq(v.tipo, f, -5.33), biq(v.tipo, f, 2.32 + v.ris)]; }
const passac = (F, c) => potc(F[0], c) * potc(F[1], c); export const passa = (F, f) => passac(F, cos(2 * PI * f / SR));
// ---- componenti: [frequenza, seno, coseno]
const bes = (n, x) => { let s = 0; const N = 40; for (let i = 0; i < N; i++) { const t = PI * (i + .5) / N; s += cos(n * t - x * sin(t)); } return s / N; };
export function parti(v, f0, I = v.fm) {
  const M = new Map(), add = (f, re, im) => { if (f < 0) { f = -f; re = -re; } if (f < 15 || f > 17000 || re * re + im * im < 1e-10) return; const k = Math.round(f * 20), o = M.get(k); if (o) { o[1] += re; o[2] += im; } else M.set(k, [f, re, im]); }; // Im[(re + j im)·e^{jθ}]
  if (I > .01) for (let k = 1; k < 9; k++) { const [a, b] = armonica(v.onda, k, v.larg), J = k * I, A = [b * cos(J) - a * sin(J), b * sin(J) + a * cos(J)]; if (abs(a) + abs(b) < .004) continue; const n1 = Math.ceil(J + 6); for (let n = -n1; n <= n1; n++) { const j = bes(n, J), z = ((n % 4) + 4) % 4, [x, y] = z === 0 ? A : z === 1 ? [A[1], -A[0]] : z === 2 ? [-A[0], -A[1]] : [-A[1], A[0]]; add(k * f0 + n * v.fmr * f0, x * j, y * j); } }
  else for (let k = 1; k * f0 < 17000 && k < 400; k++) { const [a, b] = armonica(v.onda, k, v.larg); add(k * f0, b, a); }
  if (v.sub) for (let k = 1; k * f0 / 2 < 17000 && k < 400; k += 2) { const [a, b] = armonica('pulse', k, .5); add(k * f0 / 2, b * v.sub, a * v.sub); }
  if (v.vol2) { const f2 = f0 * 2 ** (v.int2 / 12 + v.scord / 1200); for (let k = 1; k * f2 < 17000 && k < 400; k++) { const [a, b] = armonica(v.onda2, k, v.larg); add(k * f2, b * v.vol2, a * v.vol2); } }
  return [...M.values()];
}
// le componenti fitte in alto si uniscono: 24 zone per ottava
function strette(L) { const M = new Map(); for (const [f, a, b] of L) { const p = (a * a + b * b) / 2; if (p < 1e-9) continue; const k = Math.round(24 * log2(f)), o = M.get(k); if (o) { o[0] += f * p; o[1] += p; } else M.set(k, [f * p, p]); } return [...M.values()].map(([a, p]) => comp(a / p, p)); }
// ---- orecchio
const PASSO = .75, Z0 = 1, NB = 50, erb = f => 21.4 * log10(1 + .00437 * f), fz = z => (10 ** (z / 21.4) - 1) / .00437;
const FC = Array.from({ length: NB }, (_, i) => fz(Z0 + i * PASSO)), TQ = FC.map(f => { const k = f / 1000; return 10 ** ((3.64 * k ** -.8 - 6.5 * exp(-.6 * (k - 3.3) ** 2) + .001 * k ** 4) / 10); });
// componente pronta: frequenza, potenza, coseno per il filtro, zona dell'udito, peso di volume
const comp = (f, p) => [f, p, cos(2 * PI * f / SR), Math.round((erb(f) - Z0) / PASSO), kw(f)];
const SPR = Array.from({ length: 16 }, (_, i) => { const d = (i - 5) * PASSO; return 10 ** (-(d < 0 ? -d * 22 : d * 12) / 10); });
// l'altoparlante di un telefono non rende i bassi: ogni differenza deve sentirsi anche da lì
const tel = f => { const q = (f / 280) ** 2; return (q * q) / (1 + q * q); }, TEL = FC.map(tel);
const kw = f => { const a = f * f / (f * f + 2500); return a * a * (1 + 1.5 * f * f / (f * f + 2.25e6)); };
const NOI = Array.from({ length: 40 }, (_, i) => { const f = 28 * 2 ** (i / 4.2); return [f, f * (2 ** (1 / 8.4) - 2 ** (-1 / 8.4)) / 24000 * .25]; }).filter(q => q[0] < 17500).map(q => comp(...q));
const SPL = 10 ** 6.5 / .01; // potenza .01 = 65 dB
export const BERSAGLIO = .105;
const tempi = (dur, v, coda) => { const T = []; for (let t = .0015; t < dur * .97; t *= 1.8) T.push(t); T.push(dur * .985); for (const x of [.03, .1, .28, .7, 1.5]) if (x < coda) T.push(dur + x); return T; };
const quale = F => F.q ??= (() => { const L = [...F.n].sort((a, b) => b[1] - a[1] || a[2] - b[2])[0], poli = Math.max(...F.n.map(n => F.n.filter(m => m[0] === n[0]).length)); let voce = 0; const S = [...F.n].sort((a, b) => a[0] - b[0]); let fin = 0; for (const n of S) { voce += max(0, n[0] + n[1] - max(fin, n[0])); fin = max(fin, n[0] + n[1]); } const dopo = S.find(n => n[0] > L[0] + .01); return { altre: [...new Set(S.map(n => n[2]))].slice(0, 3).map(m => 2 ** ((m - L[2]) / 12)), dur: L[1], m: L[2], poli, coda: max(.04, (dopo ? dopo[0] : F.T) - L[0] - L[1]) + (F.k === 'soffio' || !dopo ? .5 : .15), pausa: 1 - voce / F.T, salti: S.filter((n, i) => i && n[0] > S[i - 1][0] && n[2] !== S[i - 1][2]).length, passo: min(...S.map((n, i) => i && n[0] > S[i - 1][0] ? n[0] - S[i - 1][0] : 9)) }; })();
function spettro(L, F, sp, rum) {
  const E = new Float64Array(NB); let P = 0, A = 0, U = 0; const metti = (i, p) => { if (p > 1e-13) for (let j = i < 5 ? 5 - i : 0; j < 16; j++) { const b = i + j - 5; if (b >= NB) break; E[b] += p * SPR[j]; } };
  for (let q of L) { if (sp !== 1) { const f = q[0] * sp; if (f > 19000) continue; q = comp(f, q[1]); } const w = q[1] * passac(F, q[2]); P += w * q[4]; A += sqrt(2 * w); U += w; metti(q[3], w); }
  if (rum) for (const q of NOI) { const w = q[1] * 3 * rum * rum * passac(F, q[2]); P += w * q[4]; U += w; metti(q[3], w); } return { E, P, A, U };
}
const potenza = (L, F, sp, rum) => { let P = 0; if (rum) for (const q of NOI) P += q[1] * 3 * rum * rum * passac(F, q[2]) * q[4]; for (const q of L) { const f = q[0] * sp; if (f > 9000 || q[1] < 1e-5) continue; P += q[1] * (sp === 1 ? passac(F, q[2]) * q[4] : passa(F, f) * kw(f)); } return P; };
const sonoro = (E, k, T) => { const N = new Float64Array(NB); let S = 0; for (let b = 0; b < NB; b++) { const e = E[b] * k * (T ? T[b] : 1) / TQ[b]; if (e > 1) S += N[b] = sqrt(sqrt(e)) - 1; } N.S = S; return N; };
// le componenti dipendono solo dalle onde: si tengono da parte, così girare filtro e tempi costa poco
const PRONTE = new Map(), pronte = (v, f0, I) => { const k = [f0, v.onda, v.larg, v.sub, v.vol2, v.vol2 && v.onda2 + v.int2 + '/' + v.scord, I > .01 && I + '/' + v.fmr].join(); let q = PRONTE.get(k); if (!q) { if (PRONTE.size > 300) PRONTE.clear(); PRONTE.set(k, q = strette(parti(v, f0, I))); } return q; };
export function analisi(p, F) {
  const Q = quale(F), v = valori(p), f0 = nota(Q.m), T = tempi(Q.dur, v, Q.coda), L0 = pronte(v, f0, v.fm ? v.fm * .6 : 0), fermo = !v.fq, R = []; let base = null, ew = 0, forte = 0, pt = 0, punta = 0, zf = 0;
  for (const t of T) { const a = ampiezza(v, t, Q.dur), su = v.fq * motoFiltro(v, t), sq = v.pe ? 2 ** (caduta(v, t) / 12) : 1, sp = sq < 1.004 ? 1 : sq; let S; if (fermo && sp === 1 && !v.fm && base) S = base; else { S = spettro(v.fm ? pronte(v, f0, v.fm * calofm(v, t)) : L0, filtri(v, su), sp, v.rum); if (sp === 1) base = S; } const dt = t - pt;
    // con molta risonanza conta se un'armonica cade proprio sul fischio: si guardano anche le altre note e i momenti in mezzo
    // e, se il filtro ondeggia, anche i suoi estremi
    let Z = 1; const on = v.lfod === 'filtro' && v.lfop ? LFO.filtro[v.lfop] * min(1, 4 * Q.dur * v.lfov) * .8 : 0; if ((v.ris > 9 || on) && a > .05) { if (fermo && zf) Z = zf; else { let m = S.P; for (const d of v.ris > 9 ? Q.altre : [1]) for (const h of fermo ? [0] : [0, .5]) for (const o of on ? [-on, 0, on] : [0]) m = max(m, potenza(L0, filtri(v, v.fq * motoFiltro(v, t - dt * h) + o), sp * d, v.rum)); Z = min(12, m / max(1e-9, S.P)); if (fermo) zf = Z; } } pt = t; ew = ew * exp(-dt / .12) + S.P * a * a * Z * (1 - exp(-dt / .12)); forte = max(forte, ew); punta = max(punta, a * max(2.5 * sqrt(max(S.P, S.U) * Z), v.onda === 'pulse' || v.vol2 && v.onda2 === 'pulse' ? S.A : 0)); R.push({ t, dt, a, S }); }
  // ondeggio del volume: la media cala, e si tiene conto che i picchi restano
  const gain = min(8, BERSAGLIO / sqrt(max(forte, 1e-7) * Q.poli), .5 / max(1e-4, punta * sqrt(Q.poli))), k = gain * gain * Q.poli * SPL, o = { v, Q, T, gain, forte, wt: R.map(r => sqrt(r.dt)) }; o.sw = o.wt.reduce((a, b) => a + b, 0);
  o.C = R.map(r => sonoro(r.S.E, k * r.a * r.a)); o.B = R.map(r => sonoro(r.S.E, k * r.a * r.a, TEL)); o.amp = R.map(r => r.a); o.E = R.map(r => r.S.E); o.k = k;
  o.mC = max(...o.C.map(n => n.S)); o.mB = max(...o.B.map(n => n.S));
  // ondeggio: quanto si sente muovere il suono (in unità di differenza)
  const dep = LFO[v.lfod][v.lfop], giri = min(1, Q.dur * v.lfov / 1.2) * min(1, Q.dur / .35); o.lfo = 0; if (dep) { if (v.lfod === 'tono') o.lfo = dep / 7; else if (v.lfod === 'volume') o.lfo = -20 * log10(max(.05, 1 - dep)) / 1.3; else { const X = spettro(L0, filtri(v, dep), 1, v.rum), Y = spettro(L0, filtri(v, -dep), 1, v.rum); o.lfo = dist1(sonoro(X.E, k), sonoro(Y.E, k)) * .8; } o.lfo *= giri * min(1, max(...o.amp.slice(2, -1)) * 2 * media(o.amp)); }
  // due onde scordate: battimento, dove le loro componenti stanno vicine
  o.batti = 0; if (v.vol2 && v.scord) { const A = parti({ ...v, vol2: 0, sub: 0, fm: 0 }, f0), fi = filtri(v, v.fq * .3), r2 = 2 ** (v.int2 / 12 + v.scord / 1200); let tot = 1e-12, ins = 0, veloce = 0; for (const [f, a, b] of A) { const w = passa(fi, f) * kw(f) * tel(f), P1 = (a * a + b * b) * w; tot += P1; const h = f / (f0 * 2 ** (v.int2 / 12)), n = Math.round(h); if (n > 0 && abs(h - n) < .02) { const [x, y] = armonica(v.onda2, n, v.larg), P2 = (x * x + y * y) * v.vol2 ** 2 * w; ins += 2 * min(P1, P2); veloce += min(P1, P2) * 2 * abs(n * f0 * r2 - f); } } if (ins > 0) { veloce /= ins; o.batti = min(1, 1.6 * ins / tot) * min(1, Q.dur * veloce) * (2.2 * log2(1 + v.scord / 5)); } }
  o.scivolo = v.port && Q.salti ? 2.1 * log2(1 + min(v.port, Q.passo * 1.2) / .035) : 0;
  const libero = min(1, max(0, Q.pausa * 1.6)) * exp(-v.r / .9); o.eco = v.eco ? libero * 2.1 * log2(1 + v.eco / .07) : 0; o.ecot = log2(v.ecot); o.riv = v.riv ? (.25 + .75 * libero) * 2 * log2(1 + v.riv / .08) : 0;
  return o;
}
const media = L => L.reduce((a, b) => a + b, 0) / L.length, NRIF = 50, // un fischio stretto (la risonanza) si nota più di quanto pesi in tutto il suono: metà conta la differenza totale, metà quella concentrata
divario = (A, B) => { let s = 0, q = 0; for (let b = 0; b < NB; b++) { const d = abs(A[b] - B[b]); s += d; q += d * d; } return .5 * s + .5 * sqrt(q * 20); }, dist1 = (A, B) => divario(A, B) / max(NRIF * .35, A.S, B.S) / .055;
const quadri = (A, B, wt, sw, m) => { let s = 0; for (let i = 0; i < A.length; i++) s += divario(A[i], B[i]) * wt[i]; return s / sw / max(NRIF * .35, m) / .055; };
// distanza all'orecchio fra due suoni sulla stessa frase: la più piccola fra cuffie e altoparlante del telefono (cuffie = solo quella)
export function distanza(x, y, cuffie) {
  if (x === y) return 0; const n = min(x.C.length, y.C.length); let s = 0; const c = quadri(x.C, y.C, x.wt, x.sw, max(x.mC, y.mC)); s += (cuffie ? c : min(c, quadri(x.B, y.B, x.wt, x.sw, max(x.mB, y.mB)))) ** 2;
  const a = x.v, b = y.v; if (x.lfo || y.lfo) { const l = a.lfod === b.lfod ? 1.7 * abs(log2((x.lfo + 1) / (y.lfo + 1))) + 2.6 * abs(log2(a.lfov / b.lfov)) * min(1, min(x.lfo, y.lfo) / 2.5) : 1.5 * (log2(x.lfo + 1) + log2(y.lfo + 1)); s += l * l; }
  s += (x.batti - y.batti) ** 2 + (x.scivolo - y.scivolo) ** 2 + (x.riv - y.riv) ** 2 + (x.eco - y.eco) ** 2 + (3 * (x.ecot - y.ecot) * min(1, min(x.eco, y.eco) / 2)) ** 2;
  // intervalli diversi si riconoscono anche quando le zone dell'udito sono quasi le stesse
  if (a.int2 !== b.int2 && a.vol2 && b.vol2) s += (2 * min(1, min(a.vol2, b.vol2) / .3)) ** 2 * (min(x.mB, y.mB) > 6 ? 1 : 0); return sqrt(s);
}
const LIV = new Map(); export function livello(p, F) { const k = JSON.stringify([valori(p), F.n]); let g = LIV.get(k); if (g === undefined) { g = analisi(p, F).gain; if (LIV.size > 400) LIV.clear(); LIV.set(k, g); } return g; }
// ---- disegni: due giri d'onda, spettro in dB, volume nel tempo
export function ondaDis(p, F, n = 240, q = .35) { const v = valori(p), Q = quale(F), f0 = nota(Q.m), t = min(q, Q.dur * .5), fi = filtri(v, v.fq * motoFiltro(v, t)), Y = new Float64Array(n), giri = v.sub || v.int2 < 0 && v.vol2 ? 2 : 2; for (const [f, a, b] of parti(v, f0, v.fm * calofm(v, t))) { const h = f / f0; if (h > n / 5) continue; const [r1, i1] = risp(fi[0], f), [r2, i2] = risp(fi[1], f), R = r1 * r2 - i1 * i2, I = r1 * i2 + i1 * r2, x = a * R - b * I, y = a * I + b * R; if (x * x + y * y < 1e-7) continue; for (let i = 0; i < n; i++) { const th = 2 * PI * h * giri * i / n; Y[i] += x * sin(th) + y * cos(th); } } if (v.rum) { let s = 9; const w = sqrt(NOI.reduce((a, [f, p]) => a + p * 3 * v.rum ** 2 * passa(fi, f), 0)); for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; Y[i] += w * 1.7 * (s / 1073741823.5 - 1); } } const m = max(.02, ...Y.map(abs)); return Y.map(y => y / m); }
export function spettroDis(p, F, n = 90) { const o = analisi(p, F), i = o.amp.reduce((b, a, j) => a * o.E[j].reduce((x, y) => x + y, 0) > o.amp[b] * o.E[b].reduce((x, y) => x + y, 0) ? j : b, 0), v = o.v, Q = o.Q, t = o.T[i], fi = filtri(v, v.fq * motoFiltro(v, t)), sp = 2 ** (caduta(v, t) / 12), Y = new Float64Array(n); for (const [f, a, b] of parti(v, nota(Q.m) * sp, v.fm * calofm(v, t))) { const j = Math.round(log2(f / 30) / log2(16000 / 30) * (n - 1)); if (j >= 0 && j < n) Y[j] += (a * a + b * b) / 2 * passa(fi, f); } if (v.rum) for (let j = 0; j < n; j++) { const f = 30 * (16000 / 30) ** (j / (n - 1)); Y[j] += .25 * 3 * v.rum ** 2 * f * .07 / 24000 * passa(fi, f); } const k = o.gain ** 2 * Q.poli; return Y.map(y => max(0, min(1, (10 * log10(y * k + 1e-12) + 78) / 62))); }
export function volumeDis(p, F, n = 120) { const v = valori(p), Q = quale(F), T = Q.dur + min(1.2, max(Q.coda, .3)); return Array.from({ length: n }, (_, i) => { const t = T * i / (n - 1), a = ampiezza(v, t, Q.dur), l = LFO.volume[v.lfop]; return a * (v.lfod === 'volume' && l ? 1 - l / 2 + l / 2 * sin(2 * PI * v.lfov * t) : 1); }); }
