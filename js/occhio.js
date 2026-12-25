// Guarda un disegno (tratti: liste di [x,y]) e dice che cosa potrebbe essere. Rete piccola, tutta sul telefono.
const { hypot, atan2, PI, max, min, floor, ceil } = Math;
export const NF = 12 * 12 * 4 + 20 * 20;
export function tratti(D) { // -> Float32Array di caratteristiche
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const s of D) for (const p of s) { a = min(a, p[0]); b = min(b, p[1]); c = max(c, p[0]); d = max(d, p[1]); } const S = max(c - a, d - b, 1), ox = (S - (c - a)) / 2 - a, oy = (S - (d - b)) / 2 - b, F = new Float32Array(NF);
  const met = (o, n, x, y, v, m, k) => { const X = x * (n - 1), Y = y * (n - 1), i = floor(X), j = floor(Y), u = X - i, w = Y - j; for (const [e, f, q] of [[i, j, (1 - u) * (1 - w)], [i + 1, j, u * (1 - w)], [i, j + 1, (1 - u) * w], [i + 1, j + 1, u * w]]) if (e < n && f < n && q > 0) F[o + (f * n + e) * m + k] += q * v; };
  for (const s of D) for (let i = 0; i < s.length; i++) { const p = s[i], q = s[min(i + 1, s.length - 1)], l = hypot(q[0] - p[0], q[1] - p[1]) / S; if (!l && s.length > 1) continue; const n = max(1, ceil(l * 40)), th = (atan2(q[1] - p[1], q[0] - p[0]) + 2 * PI) % PI / PI * 4, k = floor(th) % 4, u = th - floor(th); for (let j = 0; j < n; j++) { const t = (j + .5) / n, x = (p[0] + (q[0] - p[0]) * t + ox) / S, y = (p[1] + (q[1] - p[1]) * t + oy) / S, v = max(l, .02) / n * 40; met(0, 12, x, y, v * (1 - u), 4, k); met(0, 12, x, y, v * u, 4, (k + 1) % 4); met(576, 20, x, y, v, 1, 0); } }
  for (let i = 0; i < NF; i++) F[i] = Math.tanh(F[i] * (i < 576 ? .45 : .8)); return F;
}
let R = null; const b64 = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };
export function rete(o) { R = { H: o.H, C: o.C, a: b64(o.a, Int8Array), b: b64(o.b, Int8Array), sa: b64(o.sa, Float32Array), sb: b64(o.sb, Float32Array), ba: b64(o.ba, Float32Array), bb: b64(o.bb, Float32Array) }; return R; }
export async function carica() { return R || rete(await (await fetch(new URL('../dati/occhio.json', import.meta.url))).json()); }
// -> [[indice, probabilità]...] dal più probabile
export function guarda(D) { const F = tratti(D), { H, C, a, b, sa, sb, ba, bb } = R, h = new Float32Array(H), z = new Float32Array(C); for (let i = 0; i < H; i++) { let t = 0; const o = i * NF; for (let j = 0; j < NF; j++) if (F[j]) t += a[o + j] * F[j]; h[i] = max(0, t * sa[i] + ba[i]); } let M = -1e9; for (let i = 0; i < C; i++) { let t = 0; const o = i * H; for (let j = 0; j < H; j++) if (h[j]) t += b[o + j] * h[j]; z[i] = t * sb[i] + bb[i]; M = max(M, z[i]); } let s = 0; for (let i = 0; i < C; i++) s += z[i] = Math.exp(z[i] - M); return [...z].map((v, i) => [i, v / s]).sort((x, y) => y[1] - x[1]); }
