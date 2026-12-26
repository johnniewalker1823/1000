// Risolutore a carte scoperte: quante prese fa Nord-Sud (posti 0 e 2) se tutti e quattro giocano al meglio vedendo tutto.
// Alfa-beta a finestra nulla; le posizioni già viste si riconoscono dalla distribuzione e da chi ha le carte alte che contano davvero.
const HS = 1 << 15, ND = 60000, NE = 260000;
const hd = new Int32Array(HS), dA = new Int32Array(ND), dB = new Int32Array(ND), dC = new Int32Array(ND), dN = new Int32Array(ND), dF = new Int32Array(ND);
const eV = [0, 1, 2, 3].map(() => new Int32Array(NE)), eM = [0, 1, 2, 3].map(() => new Int32Array(NE)), eK = new Int32Array(NE), eN = new Int32Array(NE), eL = new Int8Array(NE), eH = new Int8Array(NE), eB = new Int8Array(NE);
const P = [-1.04, 1.65, -8.75, 1.89, 2.2, 76.11, 0.86, -78.52, -47.61, -23.99, -8.13, 94.86, 101.87, 167.56, 8.62, -5.55, 94.66, -10.57, 247.22, -1.13, 3.1, 1.85, -1.32, 29.21, 109.6, -0.68, 27.52, 42.95, 1.89, 0.34, -21.77, 35.49, 4.44, -0.48, 0.91]; export const pesi = P;
let nd = 1, ne = 1, at = 4, nodi = 0, limite = 1e9, stufo = false;
const h = new Int32Array(16), ag = new Int32Array(4), own = new Int8Array(52), seq = new Int32Array(4 * 8192), len = new Int32Array(4 * 8192), W = new Int8Array(4 * 60), TC = new Int8Array(60), kill = new Int8Array(60), mv = Array.from({ length: 60 }, () => new Int8Array(16)), mw = Array.from({ length: 60 }, () => new Int32Array(16));
const pop = new Int8Array(8192), alto = new Int8Array(8192), basso = new Int8Array(8192); for (let i = 1; i < 8192; i++) { pop[i] = pop[i >> 1] + (i & 1); alto[i] = 31 - Math.clz32(i); basso[i] = 31 - Math.clz32(i & -i); } alto[0] = basso[0] = -1;
const MK = new Int32Array(14); for (let k = 1; k < 14; k++) MK[k] = MK[k - 1] | 3 << (26 - 2 * k);
let era = 0; const svuota = () => { hd.fill(0); nd = 1; ne = 1; era++; };
function chiaveS(s, a) { const i = s * 8192 + a; let v = 0, p = 24, l = 0; for (let x = a; x;) { const r = alto[x]; x ^= 1 << r; const o = own[s * 13 + r]; v |= o << p; p -= 2; l += 1 << o * 4; } seq[i] = v | 1 << 30; len[i] = l; }
// prese sicure di chi muove (mano a, compagno p), senza ridare la mano. Scrive in q0..q3 il rango più basso che serve
const Q = new Int8Array(4);
function sicure(a, n, vuole) {
  const p = a + 2 & 3, x = a + 1 & 3, y = a + 3 & 3, tx = at < 4 ? h[x * 4 + at] : 0, ty = at < 4 ? h[y * 4 + at] : 0; let t = 0, tp = 0, passa = false; Q[0] = Q[1] = Q[2] = Q[3] = 13; const conta = [0, 0, 0, 0], Pq = [0, 0, 0, 0], R = [13, 13, 13, 13];
  for (let i = 0; i < 4; i++) {
    const s = i ? i <= at || at === 4 ? i - 1 + (at === 4 ? 1 : 0) : i : at === 4 ? 0 : at, g = ag[s]; if (!g) continue; const o = own[s * 13 + alto[g]]; if ((o ^ a) & 1) continue; const m = h[o * 4 + s]; let z = g, k = 0, r = 13; while (z) { const q = alto[z]; if (!(m >> q & 1)) break; z ^= 1 << q; r = q; k++; }
    const lx = pop[h[x * 4 + s]], ly = pop[h[y * 4 + s]], lo = pop[h[(o ^ 2) * 4 + s]]; let c = k >= lx && k >= ly && k >= lo ? pop[m] : k; if (!(lx | ly | lo)) r = 13; if (s !== at) { if (tx && c > lx) c = lx; if (ty && c > ly) c = ly; } if (!c) continue;
    if (o === a) { conta[s] = c; t += c; if (r < Q[s]) Q[s] = r; if (t >= vuole) return t; } else { Pq[s] = c; R[s] = r; tp += c; if (h[a * 4 + s] && (s === at || (!tx || lx) && (!ty || ly))) passa = true; }
  }
  let meglio = t, via = -1; if (passa) meglio += tp;
  // un seme con le alte divise fra le due mani: si incassano insieme, partendo da qui
  if (meglio < vuole) for (let s = 0; s < 4; s++) {
    const g = ag[s], ma = h[a * 4 + s], mp = h[p * 4 + s]; if (!ma || !mp || (own[s * 13 + alto[g]] ^ a) & 1) continue; const av = (h[x * 4 + s] | h[y * 4 + s]); let z = g & ~(av ? (1 << alto[av] + 1) - 1 : 0), J = pop[z]; if (J < 2) continue; const la = pop[ma], lp = pop[mp], ua = pop[ma & z], up = pop[mp & z]; if (!ua || !up) continue; const cA = la <= lp, a_ = cA ? la : lp, u = cA ? ua : up, b_ = cA ? lp : la, v = cA ? up : ua; let c;
    if (b_ - v < u || a_ <= u) continue; c = J; const lx = pop[h[x * 4 + s]], ly = pop[h[y * 4 + s]]; if (c >= lx && c >= ly) c = b_; if (s !== at) { if (tx && c > lx) c = lx; if (ty && c > ly) c = ly; } const mio = own[s * 13 + alto[g]] === a, resto = mio ? t - conta[s] : t; if (c > b_ || resto + c <= meglio || resto > n - lp) continue; meglio = resto + c; via = s; if (meglio >= vuole) break;
  }
  if (via >= 0 && meglio > t + (passa ? tp : 0)) { let z = ag[via], r = alto[z]; const av = h[x * 4 + via] | h[y * 4 + via], w = z & ~((1 << alto[av] + 1) - 1); r = av ? basso[w] : 13; if (r < Q[via]) Q[via] = r; t = meglio; } else if (passa) { t += tp; for (let s = 0; s < 4; s++) if (Pq[s] && R[s] < Q[s]) Q[s] = R[s]; } return t > n ? n : t;
}
// a = chi muove, n = prese che restano, vuole = quante ne servono a Nord-Sud. pl = profondità in carte
function giro(a, n, vuole, pl) {
  const w = pl * 4; W[w] = W[w + 1] = W[w + 2] = W[w + 3] = 13; if (vuole <= 0) return true; if (vuole > n) return false; if (++nodi > limite) { stufo = true; return false; }
  const ns = !(a & 1);
  { const s = ns ? vuole : n - vuole + 1, t = sicure(a, n, s); if (t >= s) { W[w] = Q[0]; W[w + 1] = Q[1]; W[w + 2] = Q[2]; W[w + 3] = Q[3]; return ns; } }
  if (at < 4 && ag[at]) { // le atout più alte in una mano sola prendono sempre
    let z = ag[at], o = own[at * 13 + alto[z]], k = 0, r = 13; const m = h[o * 4 + at]; while (z) { const q = alto[z]; if (!(m >> q & 1)) break; z ^= 1 << q; r = q; k++; } if (o & 1 ? n - k < vuole : k >= vuole) { W[w + at] = r; return !(o & 1); }
  } else { let ok = 1; for (let s = 0; s < 4; s++) if (h[a * 4 + s] && !((own[s * 13 + alto[ag[s]]] ^ a) & 1)) { ok = 0; break; } if (ok && (ns ? n - 1 < vuole : 1 >= vuole)) { for (let s = 0; s < 4; s++) if (h[a * 4 + s]) W[w + s] = alto[ag[s]]; return !ns; } }
  const i0 = ag[0], i1 = 8192 + ag[1], i2 = 16384 + ag[2], i3 = 24576 + ag[3]; if (!seq[i0]) chiaveS(0, ag[0]); if (!seq[i1]) chiaveS(1, ag[1]); if (!seq[i2]) chiaveS(2, ag[2]); if (!seq[i3]) chiaveS(3, ag[3]);
  const A = len[i0] | len[i1] << 16, B = len[i2] | len[i3] << 16, s0 = seq[i0], s1 = seq[i1], s2 = seq[i2], s3 = seq[i3]; let k = Math.imul(A ^ a * 0x9E3779B1, 0x85EBCA6B) ^ Math.imul(B, 0xC2B2AE35); k = (k ^ k >>> 15) & HS - 1; let d = hd[k], best = -1; const mia = era;
  while (d && (dA[d] !== A || dB[d] !== B || dC[d] !== a)) d = dN[d];
  if (d) for (let e = dF[d]; e; e = eN[e]) if ((s0 & eM[0][e]) === eV[0][e] && (s1 & eM[1][e]) === eV[1][e] && (s2 & eM[2][e]) === eV[2][e] && (s3 & eM[3][e]) === eV[3][e]) { if (eL[e] >= vuole || eH[e] < vuole) { for (let s = 0; s < 4; s++) { const q = eK[e] >> s * 4 & 15; let z = ag[s], r = 13; for (let j = 0; j < q; j++) { r = alto[z]; z ^= 1 << r; } W[w + s] = r; } return eL[e] >= vuole; } best = eB[e]; }
  if (best >= 0) kill[pl] = best;
  const R = n === 1 ? ultima(a, pl, vuole) : muovi(a, 0, n, vuole, pl); if (stufo) return false;
  // si scrive quello che si è imparato
  if (ne >= NE - 1 || nd >= ND - 1) svuota(); if (era !== mia) { d = hd[k]; while (d && (dA[d] !== A || dB[d] !== B || dC[d] !== a)) d = dN[d]; } if (!d) { d = nd++; dA[d] = A; dB[d] = B; dC[d] = a; dF[d] = 0; dN[d] = hd[k]; hd[k] = d; }
  let K = 0; for (let s = 0; s < 4; s++) { const q = W[w + s] > 12 ? 0 : pop[ag[s] >> W[w + s]]; K |= q << s * 4; }
  const m0 = MK[K & 15], m1 = MK[K >> 4 & 15], m2 = MK[K >> 8 & 15], m3 = MK[K >> 12 & 15]; for (let e = dF[d]; e; e = eN[e]) if (eK[e] === K && eV[0][e] === (s0 & m0) && eV[1][e] === (s1 & m1) && eV[2][e] === (s2 & m2) && eV[3][e] === (s3 & m3)) { if (R) { if (vuole > eL[e]) eL[e] = vuole; } else if (vuole - 1 < eH[e]) eH[e] = vuole - 1; eB[e] = kill[pl]; return R; }
  const e = ne++; eM[0][e] = m0; eM[1][e] = m1; eM[2][e] = m2; eM[3][e] = m3; eV[0][e] = s0 & m0; eV[1][e] = s1 & m1; eV[2][e] = s2 & m2; eV[3][e] = s3 & m3; eK[e] = K; eL[e] = R ? vuole : 0; eH[e] = R ? n : vuole - 1; eB[e] = kill[pl]; eN[e] = dF[d]; dF[d] = e; return R;
}
function ultima(a, pl, vuole) { let b = -1, w = a, quante = 0, sb = -1; for (let i = 0; i < 4; i++) { const g = a + i & 3; for (let s = 0; s < 4; s++) if (h[g * 4 + s]) { const c = s * 13 + alto[h[g * 4 + s]]; if (b < 0) { b = c; sb = s; quante = 1; } else if (s === sb) { quante++; if (c > b) { b = c; w = g; } } else if (s === at) { b = c; sb = s; w = g; quante = 1; } } } if (quante > 1) W[pl * 4 + sb] = b % 13; return !(w & 1) ? vuole <= 1 : vuole <= 0; }
function muovi(g, pos, n, vuole, pl) {
  const w = pl * 4, M = mv[pl], V = mw[pl], ns = !(g & 1), T0 = pl - pos, p = g + 2 & 3; let nm = 0, ls = -1, vi = -1, vc = -1; // chi sta vincendo e con che carta
  if (pos) { ls = TC[T0] / 13 | 0; vi = 0; vc = TC[T0]; for (let i = 1; i < pos; i++) { const c = TC[T0 + i], s = c / 13 | 0, vs = vc / 13 | 0; if (s === vs ? c > vc : s === at) { vi = i; vc = c; } } }
  const vs = vc < 0 ? -1 : vc / 13 | 0, amico = pos > 1 && vi === pos - 2, solo = pos && h[g * 4 + ls] ? ls : -1, sa = solo < 0 ? 0 : solo, sz = solo < 0 ? 3 : solo, K = kill[pl];
  for (let s = sa; s <= sz; s++) { const m = h[g * 4 + s], altre = ag[s] & ~m; let x = m; while (x) { let r = alto[x]; x ^= 1 << r; let q = r; while (x) { const r2 = alto[x]; if (altre >> r2 + 1 & (1 << r - r2 - 1) - 1 && altre & (1 << r) - (1 << r2 + 1)) break; if (altre & (1 << r) - (1 << r2 + 1)) break; q = r2; x ^= 1 << r2; } // la più bassa fra le uguali
    const c = s * 13 + q; let v;
    if (!pos) { // apertura
      const top = own[s * 13 + alto[ag[s]]], sx = g + 1 & 3, dx = g + 3 & 3, lx = h[sx * 4 + s], ly = h[dx * 4 + s], lp = h[p * 4 + s]; v = pop[m] * P[0] + pop[lp] * P[1] - (pop[lx] + pop[ly]) * P[2] - q * P[3];
      if (r === alto[ag[s]]) v += P[4]; else if (top === p) v += P[5]; else if (top === sx) v += alto[lp] > alto[lx & ~(1 << alto[lx])] ? P[6] : P[7]; else if (top === dx) v += P[8]; else v += P[8];
      if (top !== g && altre && r > alto[altre & ~(1 << alto[altre])]) v += P[9];
      if (at < 4) { if (s === at) v += P[10]; else { if (!lp && h[p * 4 + at]) v += P[11]; if (!lx && h[sx * 4 + at]) v -= P[12]; if (!ly && h[dx * 4 + at]) v -= P[13]; } }
    } else if (s !== ls) { // non si risponde
      if (s === at) { const b = s === vs ? c > vc : true; if (!b) v = -P[14] - q; else if (pos === 3) v = amico ? -P[15] - q : P[16] - q; else { const d = g + 1 & 3, sopra = !h[d * 4 + ls] && h[d * 4 + at] >> q; v = amico ? -P[17] - q : P[18] - q * (sopra ? -.3 : 1) - (sopra ? P[19] : 0); } } else v = pop[m] * P[20] - q - (r === alto[ag[s]] ? P[21] : 0) - (pop[m] === 2 && alto[m] === alto[ag[s] & ~(1 << alto[ag[s]])] ? P[22] : 0);
    } else { const batte = s === vs && c > vc;
      if (pos === 3) v = amico ? (batte ? -P[23] : 0) - q : batte ? P[24] - q : -q;
      else { const d = g + 1 & 3, hd = h[d * 4 + ls], ruffa = !hd && at < 4 && h[d * 4 + at], maxd = hd ? alto[hd] : -1;
        if (pos === 2) { if (amico) { const sic = !ruffa && !(maxd > vc % 13 && vs === ls); v = batte ? sic ? -P[25] - q : q > maxd && !ruffa ? P[26] - q : -q : sic ? P[25] - q : -q; } else v = batte ? ruffa ? -q : q > maxd ? P[27] - q : P[28] + q * P[29] : -q; }
        else { const lp = h[p * 4 + ls], maxp = lp ? alto[lp] : -1, pv = !ruffa && (maxp > Math.max(maxd, vc % 13) || !lp && at < 4 && h[p * 4 + at]); v = batte ? !ruffa && q > maxd ? (pv ? P[30] : P[31]) - q : (pv ? -P[32] : P[33]) - q * .3 : -q; } } }
    if (c === K) v += P[34]; let j = nm++; while (j && V[j - 1] < v * 10) { V[j] = V[j - 1]; M[j] = M[j - 1]; j--; } V[j] = v * 10; M[j] = c; } }
  for (let i = 0; i < nm; i++) {
    const c = M[i], s = c / 13 | 0, r = c - s * 13; h[g * 4 + s] ^= 1 << r; TC[pl] = c; let R; const u = w + 4;
    if (pos < 3) R = muovi(g + 1 & 3, pos + 1, n, vuole, pl + 1);
    else { let vi2 = vi, vc2 = vc; if (s === vs ? c > vc : s === at) { vi2 = 3; vc2 = c; } const cap = g + 1 + vi2 & 3, s2 = vc2 / 13 | 0; let q = 0; for (let j = 0; j < 4; j++) { const c2 = TC[T0 + j], z = c2 / 13 | 0; ag[z] ^= 1 << c2 - z * 13; if (z === s2) q++; } R = giro(cap, n - 1, vuole - (cap & 1 ? 0 : 1), pl + 1); for (let j = 0; j < 4; j++) { const c2 = TC[T0 + j], z = c2 / 13 | 0; ag[z] ^= 1 << c2 - z * 13; } if (q > 1 && vc2 - s2 * 13 < W[u + s2]) W[u + s2] = vc2 - s2 * 13; }
    h[g * 4 + s] ^= 1 << r; if (stufo) return false;
    if (R === ns) { W[w] = W[u]; W[w + 1] = W[u + 1]; W[w + 2] = W[u + 2]; W[w + 3] = W[u + 3]; kill[pl] = c; return R; }
    if (!i) { W[w] = W[u]; W[w + 1] = W[u + 1]; W[w + 2] = W[u + 2]; W[w + 3] = W[u + 3]; } else for (let j = 0; j < 4; j++) if (W[u + j] < W[w + j]) W[w + j] = W[u + j];
  }
  return !ns;
}
let ultimoH = '', ultimoAt = -1;
// H: quattro mani (dopo aver tolto le carte già sul tavolo), t: carte sul tavolo, capo: chi ha aperto la presa
function prepara(H, t, capo, a) { h.fill(0); ag.fill(0); const tutte = H.map(l => [...l]); t.forEach((c, i) => tutte[capo + i & 3].push(c)); const k = tutte.map(l => l.slice().sort((x, y) => x - y).join()).join('/'); if (k !== ultimoH || a !== ultimoAt) { const stessa = a === ultimoAt && tutte.every((l, g) => l.every(c => own[c] === g)) && ultimoH; if (!stessa) { svuota(); own.fill(9); seq.fill(0); tutte.forEach((l, g) => l.forEach(c => { own[c] = g; })); } ultimoH = k; ultimoAt = a; } at = a; H.forEach((l, g) => l.forEach(c => { h[g * 4 + (c / 13 | 0)] |= 1 << c % 13; })); tutte.forEach(l => l.forEach(c => { ag[c / 13 | 0] |= 1 << c % 13; })); kill.fill(-1); t.forEach((c, i) => { TC[i] = c; }); nodi = 0; stufo = false; return tutte[capo].length; }
const prova = (chi, pos, n, v) => pos ? muovi(chi, pos, n, v, pos) : giro(chi, n, v, 0);
function cerca(chi, pos, n, g0) { let lo = 0, hi = n, v = Math.max(1, Math.min(n, g0)); while (lo < hi) { if (prova(chi, pos, n, v)) lo = v; else hi = v - 1; if (stufo) return -1; v = v > hi ? hi : Math.max(lo + 1, Math.min(hi, lo === v ? v + 1 : hi)); } return lo; }
// prese di Nord-Sud da qui alla fine, presa in corso compresa
export function risolvi(H, atout, chi, t = [], capo = chi, g0 = -1) { limite = 1e9; const n = prepara(H, t, capo, atout); return n ? cerca(chi, t.length, n, g0 < 0 ? stima(n) : g0) : 0; }
// da dove cominciare a cercare: le quattro carte più alte di ogni seme e la lunghezza dell’atout
function stima(n) { let p = 0; for (let s = 0; s < 4; s++) { let z = ag[s]; for (let k = 4; k && z; k--) { const r = alto[z]; z ^= 1 << r; p += own[s * 13 + r] & 1 ? -k : k; } } let v = n / 2 + p / 80 * n * 1.3; if (at < 4) v += (pop[h[at]] + pop[h[8 + at]] - pop[h[4 + at]] - pop[h[12 + at]]) * .22; return Math.max(1, Math.min(n, Math.round(v))); }
// ogni carta di chi muove con le prese che ne vengono per la sua parte. tetto = nodi al massimo (poi null)
export function ogni(H, atout, chi, t = [], capo = chi, { g0 = -1, tetto = 1e9, solo } = {}) {
  limite = tetto; const n = prepara(H, t, capo, atout), ls = t.length ? t[0] / 13 | 0 : -1, ns = !(chi & 1); let L = H[chi]; if (ls >= 0) { const l = L.filter(c => (c / 13 | 0) === ls); if (l.length) L = l; } const out = []; let prev = null, g = g0; L = [...L].sort((a, b) => b - a);
  for (const c of L) {
    const s = c / 13 | 0, r = c % 13; if (prev && (prev[0] / 13 | 0) === s) { let u = true; for (let x = c + 1; x < prev[0]; x++) if (ag[s] >> x % 13 & 1 && !(h[chi * 4 + s] >> x % 13 & 1)) { u = false; break; } if (u) { out.push([c, prev[1]]); prev = [c, prev[1]]; continue; } }
    if (solo && !solo.includes(c)) continue;
    h[chi * 4 + s] ^= 1 << r; TC[t.length] = c; let v; kill.fill(-1);
    if (t.length < 3) v = cercaDopo(chi + 1 & 3, t.length + 1, n, g < 0 ? stima(n) : g); else { const T = [...t, c]; let w = 0; for (let i = 1; i < 4; i++) { const a = T[i], b = T[w]; if ((a / 13 | 0) === (b / 13 | 0) ? a > b : (a / 13 | 0) === atout) w = i; } const cap = capo + w & 3; for (const x of T) ag[x / 13 | 0] ^= 1 << x % 13; v = cercaGiro(cap, n - 1, g) + (cap & 1 ? 0 : 1); for (const x of T) ag[x / 13 | 0] ^= 1 << x % 13; }
    h[chi * 4 + s] ^= 1 << r; if (stufo) return null; g = g < 0 ? v : ns ? Math.max(g, v) : Math.min(g, v); prev = [c, ns ? v : n - v]; out.push([c, prev[1]]);
  }
  return out;
}
const cercaDopo = (chi, pos, n, g) => cerca(chi, pos, n, g || 1), cercaGiro = (chi, n, g) => { if (!n) return 0; let lo = 0, hi = n, v = Math.max(1, Math.min(n, g < 0 ? stima(n) : g)); while (lo < hi) { if (giro(chi, n, v, 4)) lo = v; else hi = v - 1; if (stufo) return -1; v = lo === v ? v + 1 : hi; if (v <= lo) v = lo + 1; } return lo; };
export const nodiUsati = () => nodi;
