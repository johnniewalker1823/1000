// Freccette: bersaglio, punteggi, chiusure e avversari. Misure in millimetri, y verso il basso, (0,0) = centro. Niente disegno.
export const NUM = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
export const R = { d: 170, di: 162, t: 107, ti: 99, b: 15.9, bb: 6.35, tot: 225.5 };
// che cosa si prende in (x, y): { n, m } con m = 0 fuori, 1, 2, 3; centro: n 25, m 1 o 2
export function presa(x, y) { const r = Math.hypot(x, y); if (r <= R.bb) return { n: 25, m: 2 }; if (r <= R.b) return { n: 25, m: 1 }; if (r > R.d) return { n: 0, m: 0 }; const a = (Math.atan2(x, -y) * 180 / Math.PI + 369) % 360, n = NUM[Math.floor(a / 18)]; return { n, m: r >= R.di ? 2 : r >= R.ti && r <= R.t ? 3 : 1 }; }
export const val = q => q.n * q.m, cod = q => q.m === 0 ? 'fuori' : q.n === 25 ? q.m === 2 ? '50' : '25' : (q.m === 3 ? 'T' : q.m === 2 ? 'D' : '') + q.n;
export const dice = q => q.m === 0 ? 'Fuori' : q.n === 25 ? q.m === 2 ? 'Centro pieno, 50' : 'Centro, 25' : q.m === 3 ? `Triplo ${q.n}, ${q.n * 3}` : q.m === 2 ? `Doppio ${q.n}, ${q.n * 2}` : `${q.n}`;
// dove si mira per prendere un settore
export function mira(q) { if (q.n === 25) return [0, 0]; const a = NUM.indexOf(q.n) * Math.PI / 10, r = q.m === 3 ? (R.t + R.ti) / 2 : q.m === 2 ? (R.d + R.di) / 2 : 134; return [Math.sin(a) * r, -Math.cos(a) * r]; }
// ---- chiusure: l'ultima deve essere un doppio (il centro pieno vale come doppio)
const DP = { 20: 0, 16: 0, 8: .3, 12: .5, 10: .5, 18: .6, 4: .6, 14: .9, 6: .9, 2: 1, 9: 1.3, 15: 1.3, 5: 1.4, 7: 1.4, 11: 1.4, 13: 1.5, 17: 1.5, 19: 1.5, 3: 1.6, 1: 2, 25: 2.6 };
const TIRI = [...NUM.map(n => ({ n, m: 1, c: 1 })), ...NUM.map(n => ({ n, m: 3, c: n > 14 ? 2.6 - (n - 15) * .06 : 3.4 })), ...NUM.map(n => ({ n, m: 2, c: 4 })), { n: 25, m: 2, c: 4.4 }, { n: 25, m: 1, c: 2.9 }];
const MEM = new Map();
export function chiusura(resto, k) {
  if (resto < 2 || resto > 170 || k < 1) return null; const id = resto * 4 + k; if (MEM.has(id)) return MEM.get(id); let best = null; const D = resto === 50 ? 25 : resto % 2 === 0 && resto <= 40 ? resto / 2 : 0; if (D) best = { c: 3 + DP[D], L: [{ n: D, m: 2 }] };
  if (!best && k > 1) for (const t of TIRI) { const v = t.n * t.m, z = chiusura(resto - v, k - 1); if (!z) continue; const c = t.c + z.c + (z.L.length > 1 ? 1.5 : 0); if (!best || c < best.c - 1e-9) best = { c, L: [{ n: t.n, m: t.m }, ...z.L] }; } MEM.set(id, best); return best;
}
// il tiro consigliato con k freccette in mano
export function consiglio(resto, k) { const z = chiusura(resto, k); if (z) return z.L; if (resto > 170) return [{ n: 20, m: 3 }]; if (resto <= 40 && resto % 2) { for (const d of [32, 40, 16, 24, 8, 20, 36, 4, 28, 12, 2]) if (resto - d > 0 && resto - d <= 20) return [{ n: resto - d, m: 1 }]; }
  // non si chiude in questo turno: si prepara un buon resto
  let b = null; for (const t of TIRI) { if (t.m === 2) continue; const u = resto - t.n * t.m; if (u < 2) continue; const z = k > 1 ? chiusura(u, k - 1) : null, p = z ? z.c : chiusura(u, 3) ? 8 + chiusura(u, 3).c : 14, c = t.c * .8 + p - t.n * t.m * .02; if (!b || c < b[0]) b = [c, t]; } return [b ? { n: b[1].n, m: b[1].m } : { n: 20, m: 1 }]; }
// ---- turno del 501. s: { resto, inizio (del turno), usate }. Restituisce 'ok' | 'sfora' | 'chiuso'
export function tira(s, q) { const u = s.resto - val(q); s.usate++; if (u === 0 && q.m === 2) { s.resto = 0; return 'chiuso'; } if (u < 2) { s.resto = s.inizio; return 'sfora'; } s.resto = u; return 'ok'; }
// ---- cricket: 15-20 e centro. g: { seg: {n: 0-3}, p }
export const CRI = [20, 19, 18, 17, 16, 15, 25];
export function tiraCri(io, lui, q) { if (!CRI.includes(q.n) || !q.m) return 0; let v = 0; for (let i = 0; i < q.m; i++) { if ((io.seg[q.n] || 0) < 3) io.seg[q.n] = (io.seg[q.n] || 0) + 1; else if ((lui.seg[q.n] || 0) < 3) v += q.n; } io.p += v; return v; }
export const vintoCri = (io, lui) => CRI.every(n => (io.seg[n] || 0) >= 3) && io.p >= lui.p;
export function mossaCri(io, lui, s) { const ap = CRI.filter(n => (io.seg[n] || 0) < 3), ch = n => (io.seg[n] || 0) >= 3 && (lui.seg[n] || 0) < 3, tr = n => n === 25 ? { n, m: s > 24 ? 1 : 2 } : { n, m: s > 42 ? 1 : 3 }; if (!ap.length) return tr(CRI.find(ch) || 20); if (io.p < lui.p) { const k = CRI.find(n => n !== 25 && ch(n)); if (k) return tr(k); } const peri = ap.filter(n => (lui.seg[n] || 0) >= 3); return tr(peri.length && lui.p >= io.p ? peri[0] : ap[0]); }
// ---- avversario: s = precisione (scarto in mm). Sceglie dove mirare come farebbe una persona con quella mano
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const ATT = {}; // punti attesi mirando a un settore, per precisione
export function atteso(q, s) { const id = cod(q) + '|' + Math.round(s / 2); if (ATT[id] !== undefined) return ATT[id]; const [x, y] = mira(q); let t = 0, w = 0; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const g = Math.exp(-(i * i + j * j) / 18); t += g * val(presa(x + i * s / 3, y + j * s / 3)); w += g; } return ATT[id] = t / w; }
export function mossa501(resto, k, s) { if (resto <= 170) { const z = chiusura(resto, k); if (z || resto <= 60) return consiglio(resto, k)[0]; } const L = [{ n: 20, m: 3 }, { n: 19, m: 3 }, { n: 25, m: 2 }, { n: 16, m: 3 }, { n: 14, m: 1 }, { n: 11, m: 1 }]; let b = L[0], v = -1; for (const q of L) { const a = atteso(q, s); if (a > v + (q === L[0] ? 0 : .4)) { v = a; b = q; } } return b; }
export function lancio(r, q, s, dop = 1) { const [x, y] = mira(q), k = q.m === 2 ? s * dop : s; return [x + gauss(r) * k, y + gauss(r) * k * 1.12]; }
// una partita intera senza disegno: quanti turni servono
export function sola(r, s, da = 501, dop = 1.1) { let resto = da, turni = 0, fr = 0; while (turni < 200) { turni++; const q = { resto, inizio: resto, usate: 0 }; for (let k = 3; k > 0; k--) { fr++; const [x, y] = lancio(r, mossa501(q.resto, k, s), s, dop), e = tira(q, presa(x, y)); if (e === 'chiuso') return { turni, fr, media: da / fr * 3 }; if (e === 'sfora') break; } resto = q.resto; } return { turni, fr, media: (da - resto) / fr * 3 }; }
