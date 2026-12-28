// La musica: frasi con melodia in cima, accordi veri sotto, condotta delle voci scelta passo per passo. File puro, si prova con node games/disotto/prova.mjs
import { TIPI, cerca, suoni, dita, CORDE, ruolo } from '../incima/accordi.js';
export { TIPI, ruolo, suoni };
const { floor, abs, max, min, round } = Math;
export const U = 12, mod = x => ((x % 12) + 12) % 12, BASSO = [40, 53]; // sotto i 40 un telefono fa sentire poco
export const caso = s => { let a = (s * 2654435761 ^ 0x9e3779b9) >>> 0; const f = () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f(); f(); f.int = (x, y) => x + floor(f() * (y - x + 1)); f.pick = L => L[floor(f() * L.length)]; f.mischia = L => { const o = [...L]; for (let i = o.length - 1; i > 0; i--) { const j = floor(f() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; }; return f; };
const NL = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const leggi = (s, t = 0) => s.split(' ').map(x => { const [c, bs] = x.split('/'), m = c.match(/^([A-G])([#b]?)(.*)$/), n = y => mod(NL[y[0]] + (y[1] === '#' ? 1 : y[1] === 'b' ? -1 : 0) + t), a = { r: n(m[1] + m[2]), q: m[3] }; if (bs) a.bs = n(bs); return a; });
export const stesso = (a, b) => a.r === b.r && String(a.q) === String(b.q) && (a.bs ?? a.r) === (b.bs ?? b.r);
export const insieme = M => [...new Set(M.map(mod))].sort((a, b) => a - b).join();
// suonano uguali: stesse note, stesso basso. Il nome non conta (Do con la sesta e La minore settima sul do sono la stessa cosa)
export const uguali = (A, B) => mod(A[0]) === mod(B[0]) && insieme(A) === insieme(B);
// ---- quali note stanno bene sopra un accordo, oltre a quelle sue
const TENS = { '': [2, 9], m: [2, 5], 7: [2, 9], maj7: [2, 6, 9], m7: [2, 5], m7b5: [5, 8], dim7: [2, 5, 8, 11], 6: [2], m6: [2], sus4: [2], '7sus4': [2, 9], '7b9': [8], mmaj7: [2], 9: [9], maj9: [6, 9], m9: [5] };
export const dentro = (a, m) => TIPI[a.q].includes(mod(m - a.r));
export const regge = (a, m, larga = 1) => dentro(a, m) || larga && (TENS[a.q] || []).includes(mod(m - a.r));
// ---- giri veri, in do maggiore o in la minore; si trasportano. Per difficoltà: triadi, settime, rivolti e dominanti di passaggio, sostituzioni
const GIRI = [
  [['C F C', 'C G C', 'C F G', 'C Am F', 'C Dm G', 'C G Am', 'C Em F', 'C F G C', 'C Am F G', 'C Dm G C', 'C G Am F', 'C Am Dm G', 'C Em F G', 'C F Dm G', 'C F C G', 'C F Am G', 'C Em Am F', 'C Am Em F', 'C G F C'], ['Am Dm Am', 'Am E Am', 'Am F G', 'Am G F', 'Am Dm E', 'Am Dm E Am', 'Am F G Am', 'Am F C G', 'Am G F E', 'Am C G Dm', 'Am Dm G C', 'Am F Dm E', 'Am G C E', 'Am C F E']],
  [['Cmaj7 Am7 Dm7 G7', 'Dm7 G7 Cmaj7', 'Cmaj7 Dm7 G7 Cmaj7', 'Cmaj7 Em7 Am7 Dm7', 'Cmaj7 Fmaj7 Dm7 G7', 'Fmaj7 G7 Em7 Am7', 'Cmaj7 Fmaj7 Em7 Am7', 'Am7 Dm7 G7 Cmaj7', 'Fmaj7 Em7 Dm7 Cmaj7', 'Cmaj7 Em7 Fmaj7 G7', 'Em7 Am7 Dm7 G7 Cmaj7', 'Cmaj7 Am7 Fmaj7 G7 Cmaj7'], ['Am7 Dm7 E7 Am7', 'Bm7b5 E7 Am7', 'Am7 Bm7b5 E7 Am7', 'Am7 Fmaj7 Bm7b5 E7', 'Am7 Dm7 G7 Cmaj7', 'Am7 D7 Dm7 E7', 'Am7 Fmaj7 Dm7 E7', 'Am7 Dm7 Bm7b5 E7 Am7', 'Dm7 G7 Cmaj7 Fmaj7 E7']],
  [['C C/E F G', 'C G/B Am G F', 'C G/B Am F G', 'Cmaj7 A7 Dm7 G7', 'C E7 Am F G', 'C C7/E F Fm C', 'C D7 G7 C', 'C C#dim7 Dm7 G7', 'C C/E F D7/F# G', 'Cmaj7 A7/C# Dm7 G7 Cmaj7', 'C G/B Am7 D7 G', 'F F#dim7 C/G A7 Dm7 G7', 'C E7/G# Am C7/G F G', 'C/E F D7/F# G E7/G# Am', 'C B7 Em A7 Dm7 G7 C'], ['Am E/G# Am7/G F E', 'Am Am7/G Fmaj7 E7', 'Am A7/C# Dm E7', 'Am E7/G# C/G F E7 Am', 'Am C7 F E7 Am', 'Dm A7/C# Dm7 E7 Am', 'Am7 A7 Dm7 G7 Cmaj7 E7', 'Am G#dim7 Am7/G F#m7b5 Fmaj7 E7', 'Am B7 E7 Am']],
  [['Dm7 Db7 Cmaj7', 'Cmaj7 C#dim7 Dm7 D#dim7 Em7', 'Em7b5 A7b9 Dm7 Db7 Cmaj7', 'Fmaj7 Fm6 Em7 A7b9 Dm7 G7', 'Cmaj7 Em7 Ebdim7 Dm7 Db7 Cmaj7', 'Cmaj7 A7b9 Dm7 Db7 Cmaj7', 'Fmaj7 Bb7 Cmaj7 A7 Ab7 G7', 'Cmaj7 Gm7 C7 Fmaj7 Fm6 Cmaj7', 'Cmaj7 F#m7b5 B7b9 Em7 A7 Dm7 G7', 'Cmaj7 C#dim7 Dm7 G7 Em7 A7 Dm7 Db7', 'Em7 A7 Dm7 G7sus4 G7 Cmaj7', 'Fmaj7 F#dim7 C/G A7b9 Dm7 G7b9 Cmaj7', 'Cmaj7 B7 Bb7 A7 Dm7 Db7 Cmaj7'], ['Am7 D7 Bm7b5 Bb7 Am7', 'Am7 F#m7b5 Fmaj7 E7b9 Am7', 'Am7 Eb7 Dm7 G7 Cmaj7 Fmaj7 E7b9', 'Am7 A7b9 Dm7 Bb7 Bm7b5 E7b9', 'Dm7 G7 Cmaj7 C#dim7 Dm7 E7b9 Am7', 'Am7 Ab7 Gm7 C7 Fmaj7 Bb7 E7b9 Am7', 'Bm7b5 Bb7 Am7 D7 Bm7b5 E7b9 Am7']]];
export const TUTTI = GIRI.flat(2);
const DUR = { 2: [4, 4], 3: [4, 4, 4], 4: [4, 4, 4, 4], 5: [4, 4, 2, 2, 4], 6: [4, 2, 2, 2, 2, 4], 7: [2, 2, 2, 2, 2, 2, 4], 8: [2, 2, 2, 2, 2, 2, 2, 2] };
const TON = [[0, 2, 3, 4, 5, 7, 9, 10], [9, 4, 2, 7, 0, 11, 5]];
export const scala = (k, m) => (k.min ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).includes(mod(m - k.pc));
// ---- posizioni: solo quelle complete, che si possono suonare, con il basso dove il telefono lo fa sentire
const PO = new Map();
export function candidate(str, a, mel) {
  const h = [str, a.r, a.q, a.bs ?? a.r, mel].join(); let L = PO.get(h); if (L) return L;
  const T = cerca(str, a, mel, null, str === 'chitarra' ? { limite: 60, tetto: 14 } : { limite: 90 }), buona = (p, stretta) => { const M = suoni(p), e = p.e; return M.at(-1) === mel && M[0] >= BASSO[0] && M[0] <= (str === 'chitarra' ? 57 : 55) && mod(M[0]) === (a.bs ?? a.r) && !e.gravi.length && !e.manca.includes(0) && M.length >= 3 && M.length <= 6 && M.every((m, i) => !i || m > M[i - 1]) && (!stretta || M[0] <= BASSO[1] && M.length > 3 && !(e.manca.includes(7) && TIPI[a.q].length < 4 && mod(mel - a.r) !== 7) && M.slice(1).every((m, i) => m - M[i] >= (m < 55 ? 5 : m < 60 ? 2 : 1))); };
  L = T.filter(p => buona(p, 1)); if (!L.length) L = T.filter(p => buona(p, 0)); L = L.map(p => { const x = { M: suoni(p), f: p.facile }; if (p.f) x.g = { f: p.f, d: p.d, barre: p.barre }; else x.k = { s: p.s, d: p.d }; return x; }); if (PO.size > 900) PO.clear(); PO.set(h, L); return L;
}
// quanto passa male un accordo nel seguente: voci che saltano, quinte e ottave parallele, settime che non scendono
export function salto(A, a, B) {
  const [M, N] = [A.M, B.M], db = N[0] - M[0], dt = N.at(-1) - M.at(-1); let c = max(0, abs(db) - 5) * .22; if (db && dt && Math.sign(db) === Math.sign(dt) && [0, 7].includes(mod(N.at(-1) - N[0])) && mod(M.at(-1) - M[0]) === mod(N.at(-1) - N[0])) c += 3;
  const I = M.slice(1, -1), J = N.slice(1, -1); for (const n of J) c += min(...(I.length ? I : M).map(m => abs(m - n))) * .28; for (let x = 0; x < min(I.length, J.length); x++) { const p = I.at(-1 - x), q = J.at(-1 - x), y = mod(M.at(-1) - p); if (q !== p && dt && (y === 0 || y === 7) && mod(N.at(-1) - q) === y) c += .8; }
  if (a && TIPI[a.q].includes(10)) { const s = I.filter(m => mod(m - a.r) === 10); if (s.length && !s.some(m => N.some(n => m - n >= 0 && m - n <= 2))) c += 1.1; } return c + abs(N.length - M.length) * .3;
}
export function disponi(str, acc, tops) { // il giro di posizioni migliore, tutto insieme
  const C = acc.map((a, i) => candidate(str, a, tops[i]).slice(0, 26)); if (C.some(L => !L.length)) return null; let P = C[0].map(x => ({ c: x.f * .55, v: [x] }));
  for (let i = 1; i < C.length; i++) P = C[i].map(x => { let b = null; for (const p of P) { const c = p.c + salto(p.v.at(-1), acc[i - 1], x) + x.f * .55; if (!b || c < b.c) b = { c, p }; } return { c: b.c, v: [...b.p.v, x] }; }); return P.reduce((a, b) => b.c < a.c ? b : a).v;
}
export const nella = (str, a, mel, prima, pa) => { const L = candidate(str, a, mel); if (!L.length) return null; let b = null, bc = 1e9; for (const x of L) { const c = x.f * .55 + (prima ? salto(prima, pa, x) : 0); if (c < bc) { bc = c; b = x; } } return b; };
// ---- melodia: una nota forte per accordo, scelta tutta insieme perché canti, e un disegno che ritorna
const RIT = { 4: [[2, 1, 1], [3, 1], [2, 2], [1.5, .5, 2], [1, 1, 2]], 2: [[2], [1, 1], [1.5, .5]] };
const passi = (k, m, n) => { const d = Math.sign(n); let x = m; for (let i = 0; i < abs(n);) { x += d; if (scala(k, x)) i++; } return x; };
export function melodia(r, k, acc, dur, { lo = 63, hi = 76, tens = 0, semplice = 0 } = {}) {
  const n = acc.length, cima = r.int(1, max(1, n - 2)), fine = acc[n - 1]; const C = acc.map((a, i) => { const L = []; for (let m = lo; m <= hi; m++) if (dentro(a, m) || tens && i && i < n - 1 && regge(a, m) && (scala(k, m) || !scala(k, a.r) || dentro(a, m))) L.push(m); return L; });
  let P = C[0].map(m => ({ c: abs(m - (lo + hi) / 2) * .12 + r(), v: [m] })); for (let i = 1; i < n; i++) P = C[i].map(m => { let b = null; for (const p of P) { const q = p.v.at(-1), d = m - q, A = abs(d); let c = p.c + (A === 0 ? .9 + (p.v.length > 1 && p.v.at(-2) === q ? 2.5 : 0) : A <= 2 ? 0 : A <= 5 ? .5 : A <= 7 ? 1.3 : 4) + r() * 1.5 + (dentro(acc[i], m) ? 0 : -.55 * tens + r() * .8) + (i === cima ? (hi - m) * .1 : (m >= hi - 1 ? .8 : 0)); const bd = (acc[i].bs ?? acc[i].r) - (acc[i - 1].bs ?? acc[i - 1].r), v0 = mod(q - (acc[i - 1].bs ?? acc[i - 1].r)), v1 = mod(m - (acc[i].bs ?? acc[i].r)); if (bd && d && v0 === v1 && (v0 === 0 || v0 === 7)) c += 2.2; if (i === n - 1 && !dentro(fine, m)) c += 3; if (i === n - 1 && mod(m - fine.r) === 7) c += .8; if (!b || c < b.c) b = { c, p }; } return { c: b.c, v: [...b.p.v, m] }; });
  const F = P.reduce((a, b) => b.c < a.c ? b : a).v, mel = [], pat = { 4: r.pick(RIT[4]), 2: r.pick(RIT[2]) }, alt = { 4: r.pick(RIT[4]), 2: r.pick(RIT[2]) }, gesto = r.pick([[1, 2], [-1, 0], [1, 0], [-1, -2], [1, -1], [-2, -1]]); let b = 0;
  F.forEach((m, i) => { const D = dur[i], ult = i === n - 1, R = semplice || ult ? [D] : (n === 4 && i === 2 ? alt : pat)[D] || [D]; let t = b; R.forEach((d, j) => { let x = m; if (j) { x = passi(k, m, gesto[(j - 1) % 2] || 0); if (gesto[(j - 1) % 2] === 0) x = m; const pros = F[i + 1]; if (j === R.length - 1 && R.length > 1 && abs(x - pros) > 5) x = passi(k, pros, x < pros ? -1 : 1); if (d >= 2 && !regge(acc[i], x) || x > hi + 1 || x < lo - 2) x = m; if (acc[i].q !== '' && !scala(k, acc[i].r) && !regge(acc[i], x)) x = m; } mel.push({ b: round(t * U), d: round(d * U), m: x }); t += d; }); b += D; }); return { mel, tops: F, forma: { pat, gesto } };
}
// ---- una frase intera
export function frase(r, str, { liv, n, tens = 0, semplice = 0, giro, minore } = {}) {
  for (let z = 0; z < 60; z++) {
    const mi = minore ?? (r() < .38 ? 1 : 0), L = giro ? [giro] : GIRI[liv][mi].filter(s => !n || s.split(' ').length >= n[0] && s.split(' ').length <= n[1]); if (!L.length) { if (z > 30) n = null; continue; }
    const pc = r.pick(TON[mi]), ton = { pc, min: mi }, s = r.pick(L), A = leggi(s, mi ? pc - 9 : pc), dur = DUR[A.length], { mel, tops, forma } = melodia(r, ton, A, dur, { tens: z < 40 ? tens : 0, semplice }), V = disponi(str, A, tops); if (!V) continue; let b = 0; const acc = A.map((a, i) => { const x = { b: b * U, ...a, ...V[i] }; b += dur[i]; return x; }); return { ton, bar: 4, bpm: r.int(20, 25) * 4, mel, acc, tops, fine: b, giro: s, forma };
  } return frase(r, str, { liv: 0, n: [3, 4], semplice: 1, minore: 0 });
}
// quattro o più note precise sulla chitarra: una per corda, se la mano ci arriva
export function metti(M) { let R = null; const f = [-1, -1, -1, -1, -1, -1], giu = (j, c0) => { if (j === M.length) { const d = dita(f); if (d && (!R || d.costo < R.costo)) R = { f: [...f], d: d.d, barre: d.barre, costo: d.costo }; return; } for (let c = c0; c < 6; c++) { const t = M[j] - CORDE[c]; if (t < 0 || t > 12) continue; f[c] = t; giu(j + 1, c + 1); f[c] = -1; } }; giu(0, 0); return R; }
