// Il campo di battaglia: uguale per le due parti, girato di mezzo giro. Boschi, alture, fiume con ponti e guado, rocce. Strade su una griglia di mezza casella.
import { rng } from '../../js/util.js';
const { hypot, abs, min, max, floor, round, sin } = Math;
export const LX = 16, LY = 23, C = .5, NX = 32, NY = 46, ERBA = 0, BOSCO = 1, ACQUA = 2, GUADO = 3, PONTE = 4, ROCCIA = 5;
export const TIPI = ['colline', 'fiume', 'boschi', 'piana'], NOMI = { colline: 'Le due alture', fiume: 'Il guado di mezzo', boschi: 'Le macchie', piana: 'La piana aperta' };
export const LENTO = [1, .62, 0, .5, .95, 0];
export const cella = (x, y) => max(0, min(NY - 1, floor(y / C))) * NX + max(0, min(NX - 1, floor(x / C))), centro = i => [(i % NX + .5) * C, (floor(i / NX) + .5) * C];
export const yf = (m, x) => LY / 2 + (m.fiume ? m.fiume * sin((x - LX / 2) * .42) : 0);
export function genera(seme, tipo) { for (let k = 0; k < 300; k++) { const m = tenta(seme + k * 7919, tipo); if (m) return m; } throw new Error('nessun campo'); }
function tenta(seme, tipo) {
  const r = rng(seme); if (!TIPI.includes(tipo)) tipo = r.pick(TIPI); const m = { seme, tipo, boschi: [], colli: [], rocce: [], ponti: [], guadi: [], fiume: 0 }, due = (L, o) => { L.push(o); L.push({ ...o, x: LX - o.x, y: LY - o.y }); };
  if (tipo === 'fiume') { m.fiume = r.pick([-1, 1]) * (.5 + r() * .5); const d = r.int(35, 48) / 10; m.ponti = [LX / 2 - d, LX / 2 + d]; m.guadi = [LX / 2]; }
  const lib = (x, y, R, k = 1) => y > 6.6 - (k === 3 ? 1.5 : 0) && y < LY - 6.6 + (k === 3 ? 1.5 : 0) && x > R * .7 && x < LX - R * .7 && (tipo !== 'fiume' || (abs(y - yf(m, x)) > R + 1.5)) && [...m.boschi, ...m.colli, ...m.rocce].every(o => hypot(o.x - x, o.y - y) > (o.r + R) * .95 + .35) && hypot(x - LX / 2, y - LY / 2) > R + (tipo === 'colline' || tipo === 'boschi' ? .4 : .9);
  const metti = (L, n, a, b, k) => { for (let i = 0; i < 90 && n > 0; i++) { const R = a + r() * (b - a), x = r() * LX, y = 6 + r() * (LY / 2 - 6.2); if (lib(x, y, R, k)) { due(L, { x, y, r: R }); n--; } } };
  if (tipo === 'colline') { metti(m.colli, 1, 1.9, 2.4, 1); metti(m.colli, r.int(0, 1), 1.3, 1.6, 1); metti(m.boschi, 1, .9, 1.3, 1); metti(m.rocce, 1, .4, .6, 1); } if (tipo === 'fiume') { metti(m.boschi, r.int(1, 2), .9, 1.3, 3); metti(m.colli, 1, 1.4, 1.8, 3); } if (tipo === 'boschi') { metti(m.boschi, 3, 1, 1.7, 1); metti(m.colli, r.int(0, 1), 1.4, 1.8, 1); metti(m.rocce, 1, .35, .5, 1); } if (tipo === 'piana') { metti(m.colli, 1, 1.2, 1.5, 1); metti(m.boschi, 1, .8, 1.1, 1); metti(m.rocce, 2, .3, .55, 1); }
  m.T = new Array(NX * NY); for (let i = 0; i < NX * NY; i++) { const [x, y] = centro(i); let t = ERBA; if (m.boschi.some(b => hypot(b.x - x, b.y - y) < b.r)) t = BOSCO; if (m.rocce.some(b => hypot(b.x - x, b.y - y) < b.r + .3)) t = ROCCIA; if (tipo === 'fiume' && abs(y - yf(m, x)) < .62) t = m.ponti.some(p => abs(p - x) < .62) ? PONTE : m.guadi.some(p => abs(p - x) < 1.3) ? GUADO : ACQUA; m.T[i] = t; }
  return m;
}
export const terr = (m, x, y) => m.T[cella(x, y)], alto = (m, x, y) => m.colli.some(c => hypot(c.x - x, c.y - y) < c.r);
const VIC = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]];
const passa = (m, i) => LENTO[m.T[i]] > 0;
// chi è largo gira un po' al largo da acqua e rocce
export function costi(m) { const K = new Float32Array(NX * NY); for (let i = 0; i < K.length; i++) { if (!passa(m, i)) { K[i] = 0; continue; } const x = i % NX, y = floor(i / NX); let c = 1 / LENTO[m.T[i]]; if (m.T[i] !== PONTE) for (const [a, b] of VIC) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= NX || Y >= NY || !passa(m, Y * NX + X)) { c += .5; break; } } K[i] = c; } return K; }
export function vicina(m, x, y) { const i = cella(x, y); if (passa(m, i)) return i; let b = 0, bd = 1e9; for (let j = 0; j < NX * NY; j++) if (passa(m, j)) { const [a, c] = centro(j), d = hypot(a - x, c - y); if (d < bd) { bd = d; b = j; } } return b; }
export const libero = (m, x, y) => x > .3 && y > .3 && x < LX - .3 && y < LY - .3 && passa(m, cella(x, y));
export function dritto(m, K, x0, y0, x1, y1) { const d = hypot(x1 - x0, y1 - y0), n = max(1, round(d / .2)); for (let i = 0; i <= n; i++) { const k = K[cella(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)]; if (!k || (k > 1.45 && i > 1 && i < n - 1)) return false; } return true; }
export function strada(m, K, x0, y0, x1, y1, X) {
  const a = vicina(m, x0, y0), z = vicina(m, x1, y1), [zx, zy] = centro(z), D = new Map([[a, 0]]), da = new Map(), F = new Set(), Q = [[0, a]]; let ok = a === z;
  while (Q.length) { let b = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[b][0]) b = i; const i = Q[b][1]; Q[b] = Q.at(-1); Q.pop(); if (i === z) { ok = true; break; } if (F.has(i)) continue; F.add(i); const x = i % NX, y = floor(i / NX); for (const [p, q, c] of VIC) { const u = x + p, v = y + q; if (u < 0 || v < 0 || u >= NX || v >= NY) continue; const j = v * NX + u; if (!K[j] || F.has(j) || (p && q && (!K[y * NX + u] || !K[v * NX + x]))) continue; const n = D.get(i) + c * C * K[j] + (X?.get(j) || 0); if (n < (D.get(j) ?? 1e9)) { D.set(j, n); da.set(j, i); const [e, f] = centro(j); Q.push([n + hypot(e - zx, f - zy), j]); } } }
  if (!ok) return []; const P = []; for (let i = z; i !== undefined; i = da.get(i)) P.push(centro(i)); P.reverse(); P.unshift([x0, y0]); if (passa(m, cella(x1, y1))) P.push([x1, y1]); const R = []; let i = 0; while (i < P.length - 1) { let j = P.length - 1; while (j > i + 1 && !dritto(m, K, ...P[i], ...P[j])) j--; R.push(P[j]); i = j; } return R;
}
// si vede da qui a lì? I boschi in mezzo coprono; dall'altura si vede sopra
export function vede(m, x0, y0, x1, y1) { if (alto(m, x0, y0)) return true; const d = hypot(x1 - x0, y1 - y0), n = max(1, round(d / .4)); let b = 0; for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (terr(m, x, y) === BOSCO && hypot(x - x0, y - y0) > .9 && hypot(x - x1, y - y1) > .9) b++; if (alto(m, x, y) && !alto(m, x1, y1) && hypot(x - x0, y - y0) > .5) b++; } return b < 2; }
