// Risolutore a carte scoperte per tre mani: quante prese fa chi interessa (D) se tutti giocano al meglio.
// Carta = seme * 8 + rango. Semi in ordine di dichiarazione: 0 picche, 1 fiori, 2 quadri, 3 cuori. Rango 0..7 = 7, 8, 9, 10, J, Q, K, A.
// Obblighi: rispondere al seme; se non si può, tagliare; altrimenti si scarta quello che si vuole.
const BIT = 17, DIM = 1 << BIT, TK = new Int32Array(DIM * 5);
let GEN = 0, h = [0, 0, 0], atout = -1, D = 0, SU = true, tal = null, primo = 0, quattro = false, nodi = 0, K0 = 0, K1 = 0, K2 = 0;
export const maschera = l => l.reduce((a, c) => a | (1 << c), 0) | 0;
export const lista = m => { const l = []; for (let c = 0; c < 32; c++) if (m >>> c & 1) l.push(c); return l; };
const conta = m => { m -= m >>> 1 & 0x55555555; m = (m & 0x33333333) + (m >>> 2 & 0x33333333); return (m + (m >>> 4) & 0x0f0f0f0f) * 0x01010101 >>> 24; };
export const quante = conta;
const batte = (a, b, seme) => { const x = a >> 3, y = b >> 3; return x === y ? a > b : x === atout; };
// carte da provare: fra carte equivalenti (senza carte altrui in mezzo) basta la più bassa
function mosse(p, seme, inTav, out) {
  const m = h[p]; let ok = m; if (seme >= 0) { const s = m & (255 << seme * 8); if (s) ok = s; else if (atout >= 0) { const t = m & (255 << atout * 8); if (t) ok = t; } }
  const altri = (h[0] | h[1] | h[2] | inTav) & ~m; let n = 0;
  for (let s = 0; s < 4; s++) { let q = ok >>> s * 8 & 255; if (!q) continue; const a = altri >>> s * 8 & 255; let prec = -1; for (let r = 0; r < 8; r++) if (q >> r & 1) { if (prec >= 0 && !(a & ((1 << r) - 1 & ~((1 << prec) - 1)))) { prec = r; continue; } out[n++] = s * 8 + r; prec = r; } }
  return n;
}
// ranghi compressi: conta solo l'ordine fra le carte rimaste, così posizioni equivalenti si ritrovano
const PX = new Uint8Array(65536); for (let u = 0; u < 256; u++) for (let m = 0; m < 256; m++) { let o = 0, k = 0; for (let r = 0; r < 8; r++) if (u >> r & 1) { if (m >> r & 1) o |= 1 << k; k++; } PX[u << 8 | m] = o; }
const HI = new Int32Array(96);
const BUF = Array.from({ length: 44 }, () => new Int8Array(12)), PES = Array.from({ length: 44 }, () => new Int16Array(12));
const ordina = (b, w, n) => { for (let i = 1; i < n; i++) { const x = b[i], y = w[i]; let j = i - 1; while (j >= 0 && w[j] < y) { b[j + 1] = b[j]; w[j + 1] = w[j]; j--; } b[j + 1] = x; w[j + 1] = y; } };
// inizio di una presa, n carte a testa; torna le prese di D fra a e b (fail-soft)
function presa(capo, n, a, b) {
  if (n === 0) return 0; nodi++;
  const T = tal && n > 8 ? tal[10 - n] : -1; let i = 0; const k0 = h[0], k1 = h[1], k2 = h[2];
  if (atout >= 0) { // le briscole più alte prendono di sicuro
    const t = atout * 8, mio = h[D] >>> t & 255, u = (h[0] | h[1] | h[2]) >>> t & 255; let lo = 0, hi = n, r = 7; const chi = m => { while (r >= 0 && !(u >> r & 1)) r--; return r < 0 ? -1 : m >> r & 1; }; let x = chi(mio); if (x === 1) { while (chi(mio) === 1) { lo++; r--; } } else if (x === 0) { const g = h[D === 0 ? 1 : 0] >>> t >> r & 1 ? (D === 0 ? 1 : 0) : (D === 2 ? 1 : 2), m = h[g] >>> t & 255; while (chi(m) === 1) { hi--; r--; } }
    if (lo >= b) return lo; if (hi <= a) return hi; if (lo >= hi) return lo;
  }
  if (n > 1) {
    const u = k0 | k1 | k2, u0 = (u & 255) << 8, u1 = u & 0xff00, u2 = u >>> 8 & 0xff00, u3 = u >>> 16 & 0xff00;
    K0 = PX[u0 | k0 & 255] | PX[u1 | k0 >>> 8 & 255] << 8 | PX[u2 | k0 >>> 16 & 255] << 16 | PX[u3 | k0 >>> 24] << 24; K1 = PX[u0 | k1 & 255] | PX[u1 | k1 >>> 8 & 255] << 8 | PX[u2 | k1 >>> 16 & 255] << 16 | PX[u3 | k1 >>> 24] << 24; K2 = PX[u0 | k2 & 255] | PX[u1 | k2 >>> 8 & 255] << 8 | PX[u2 | k2 >>> 16 & 255] << 16 | PX[u3 | k2 >>> 24] << 24;
    let x = Math.imul(K0, 0x9E3779B1) ^ Math.imul(K1, 0x85EBCA77) ^ Math.imul(K2, 0xC2B2AE3D) ^ Math.imul(capo + 1, 0x27D4EB2F); x ^= x >>> 15; x = Math.imul(x, 0x2C1B3C6D); x ^= x >>> 13; i = (x >>> 32 - BIT) * 5;
    if (TK[i] === K0 && TK[i + 1] === K1 && TK[i + 2] === K2 && TK[i + 3] === GEN * 4 + capo) { const v = TK[i + 4], lo = v & 15, hi = v >> 4; if (lo >= b) return lo; if (hi <= a) return hi; if (lo === hi) return lo; if (lo > a) a = lo; if (hi < b) b = hi; }
  }
  const a0 = a, b0 = b; const q0 = K0, q1 = K1, q2 = K2; let v;
  if (T >= 0) v = ply(1, primo, T >> 3, quattro ? T : -1, -1, 1 << T, n, a, b); else v = ply(0, capo, -1, -1, -1, 0, n, a, b);
  if (n > 1) { const mio = TK[i] === q0 && TK[i + 1] === q1 && TK[i + 2] === q2 && TK[i + 3] === GEN * 4 + capo; let lo = mio ? TK[i + 4] & 15 : 0, hi = mio ? TK[i + 4] >> 4 : n; if (v > a0) lo = Math.max(lo, v); if (v < b0) hi = Math.min(hi, v); TK[i] = q0; TK[i + 1] = q1; TK[i + 2] = q2; TK[i + 3] = GEN * 4 + capo; TK[i + 4] = hi << 4 | lo; }
  return v;
}
// k = carte già sul tavolo (con la carta del tallone si parte da 1 e si arriva a 4)
function ply(k, p, seme, top, chi, inTav, n, a, b) {
  const fineP = tal && n > 8 ? 4 : 3;
  if (k === fineP) { const w = tal && n > 8 ? primo : chi, u = chi === D ? 1 : 0; return u + presa(tal && n > 8 ? primo : w, n - 1, a - u, b - u); }
  const lv = (10 - n) * 4 + k, B = BUF[lv], W = PES[lv], c = mosse(p, seme, inTav, B), max = (p === D) === SU, q = p === 2 ? 0 : p + 1;
  if (c > 1) { for (let i = 0; i < c; i++) { const x = B[i], r = x & 7, s = x >> 3; let w; if (seme < 0) { const alt = (h[0] | h[1] | h[2]) & ~h[p] & (255 << s * 8), alta = !(alt >>> 0 > (1 << x) >>> 0 && (alt >>> x)); w = (alta ? 40 : 0) + r; if (!max !== !SU ? false : s === atout) w += 12; if (!((p === D) === SU) && !SU) w = 20 - r; if (SU === false && p === D) w = 20 - r; } else { const vin = top < 0 ? s === seme : batte(x, top); if (SU) w = vin ? (chi >= 0 && (chi === D) === (p === D) ? 5 - r : 40 - r) : 20 - r; else if (p === D) w = vin ? 10 - r : 40 + r; else w = vin ? 20 - r : 20 + r; } W[i] = SU ? w : w * 4 + Math.min(120, HI[p * 32 + x] >> 3); } ordina(B, W, c); }
  let best = max ? -1 : 99;
  for (let i = 0; i < c; i++) { const x = B[i], bit = 1 << x, nuovo = seme < 0 || (top < 0 ? x >> 3 === seme : batte(x, top)); h[p] &= ~bit; const v = ply(k + 1, q, seme < 0 ? x >> 3 : seme, nuovo ? x : top, nuovo ? p : chi, inTav | bit, n, a, b); h[p] |= bit; if (max) { if (v > best) best = v; if (v > a) a = v; } else { if (v < best) best = v; if (v < b) b = v; } if (a >= b) { if (!SU) HI[p * 32 + x] += n * n; break; } }
  return best;
}
// q: { H: tre maschere, br: briscola o -1, d: chi interessa, su: true se D vuole tante prese, capo: chi apre la presa, tav: [[chi, carta]…], tal: carte del tallone nelle mani a passare, primo: prima mano, quattro }
// a, b: finestra (prese di D da qui in poi)
export function risolvi(q, a = 0, b = 10) {
  h = [q.H[0], q.H[1], q.H[2]]; atout = q.br; D = q.d; SU = q.su; tal = q.tal || null; primo = q.primo || 0; quattro = !!q.quattro; GEN = GEN + 1 & 0xffffff; HI.fill(0);
  return avvia(q, a, b);
}
function avvia(q, a, b) {
  const t = q.tav || []; let n = Math.max(conta(h[0]), conta(h[1]), conta(h[2])); if (!n) return 0;
  // con carte già sul tavolo, n conta la presa in corso
  if (!t.length) { return mtd(a, b, (x, y) => presa(q.capo, n, x, y), n); }
  const T = tal && n > 8 ? tal[10 - n] : -1; let seme = T >= 0 ? T >> 3 : t[0][1] >> 3, top = T >= 0 && quattro ? T : -1, chi = -1, inT = T >= 0 ? 1 << T : 0; for (const [g, c] of t) { if (top < 0 ? c >> 3 === seme : batte(c, top)) { top = c; chi = g; } inT |= 1 << c; } const p = (t[t.length - 1][0] + 1) % 3, k = t.length + (T >= 0 ? 1 : 0);
  return mtd(a, b, (x, y) => ply(k, p, seme, top, chi, inT, n, x, y), n);
}
function mtd(a, b, f, n) { let lo = Math.max(0, a), hi = Math.min(n, b); if (lo >= hi) return lo; let g = Math.round((lo + hi) / 2); while (lo < hi) { const m = Math.max(lo + 1, Math.min(hi, g)), v = f(m - 1, m); if (v >= m) { lo = Math.min(n, v); g = lo + 1; } else { hi = Math.max(0, v); g = hi; } } return lo; }
// valore di ogni carta possibile: [[carta, prese di D contando la presa in corso]…]
export function valuta(q, L) {
  h = [q.H[0], q.H[1], q.H[2]]; atout = q.br; D = q.d; SU = q.su; tal = q.tal || null; primo = q.primo || 0; quattro = !!q.quattro; GEN = GEN + 1 & 0xffffff; HI.fill(0); const g = q.tocca, R = [];
  for (const c of L) { const t = [...(q.tav || []), [g, c]]; h[g] &= ~(1 << c); let v; const T = tal && conta(q.H[g]) > 8;
    if (t.length === 3) { const n = conta(h[g]), w = vince(t, atout, T ? tal[10 - n - 1] : -1, quattro), u = w === D ? 1 : 0; v = u + (n ? mtd(0, n, (x, y) => presa(T ? primo : w, n, x, y), n) : 0); } else v = avvia({ ...q, tav: t }, 0, 10); R.push([c, v]); h[g] |= 1 << c; }
  return R;
}
export function vince(t, br, T = -1, con = false) { const seme = T >= 0 ? T >> 3 : t[0][1] >> 3; let top = con ? T : -1, chi = -1; for (const [g, c] of t) if (top < 0 ? c >> 3 === seme : c >> 3 === top >> 3 ? c > top : c >> 3 === br) { top = c; chi = g; } return chi; }
export const contaNodi = () => { const n = nodi; nodi = 0; return n; };
