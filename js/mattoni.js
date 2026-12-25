// Fisica 2D per cose impilate: poligoni convessi e palle, contatti che ricordano la spinta del passo prima (le torri stanno in piedi), sonno.
const { max, min, hypot, cos, sin, abs, sqrt } = Math;
let ID = 1;
export class Pezzo {
  // scatola: { w, h } · poligono: { V: [[x, y]…] in senso orario sullo schermo } · palla: { r }
  constructor(x, y, o) {
    this.id = ID++; this.o = o; this.x = x; this.y = y; this.a = o.a || 0; this.vx = this.vy = this.w = 0; this.r = o.r || 0; this.dens = o.dens ?? 1; this.mu = o.mu ?? .6; this.e = o.e ?? .05; this.fermo = 0; this.dorme = false; this.hp = o.hp ?? Infinity; this.hp0 = this.hp;
    if (o.r) { this.m = Math.PI * o.r * o.r * this.dens; this.I = this.m * o.r * o.r / 2; this.R = o.r; }
    else { const V = o.V || [[-o.w / 2, -o.h / 2], [o.w / 2, -o.h / 2], [o.w / 2, o.h / 2], [-o.w / 2, o.h / 2]]; let A = 0, cx = 0, cy = 0, J = 0; V.forEach((p, i) => { const q = V[(i + 1) % V.length], c = p[0] * q[1] - q[0] * p[1]; A += c; cx += (p[0] + q[0]) * c; cy += (p[1] + q[1]) * c; }); cx /= 3 * A; cy /= 3 * A; this.L = V.map(p => [p[0] - cx, p[1] - cy]); this.x += cx; this.y += cy; this.L.forEach((p, i) => { const q = this.L[(i + 1) % V.length], c = p[0] * q[1] - q[0] * p[1]; J += c * (p[0] ** 2 + p[0] * q[0] + q[0] ** 2 + p[1] ** 2 + p[1] * q[1] + q[1] ** 2); }); this.m = abs(A) / 2 * this.dens; this.I = abs(J) / 12 * this.dens; this.N = this.L.map((p, i) => { const q = this.L[(i + 1) % V.length], dx = q[0] - p[0], dy = q[1] - p[1], l = hypot(dx, dy); return [dy / l, -dx / l]; }); this.R = max(...this.L.map(p => hypot(p[0], p[1]))); }
    this.im = o.fisso ? 0 : 1 / this.m; this.ii = o.fisso ? 0 : 1 / this.I; this.agg();
  }
  agg() { if (this.r) { this.x0 = this.x - this.r; this.x1 = this.x + this.r; this.y0 = this.y - this.r; this.y1 = this.y + this.r; return; } const c = cos(this.a), s = sin(this.a); this.P = this.L.map(p => [this.x + p[0] * c - p[1] * s, this.y + p[0] * s + p[1] * c]); this.M = this.N.map(n => [n[0] * c - n[1] * s, n[0] * s + n[1] * c]); this.x0 = min(...this.P.map(p => p[0])); this.x1 = max(...this.P.map(p => p[0])); this.y0 = min(...this.P.map(p => p[1])); this.y1 = max(...this.P.map(p => p[1])); }
  sveglia() { if (this.im) { this.dorme = false; this.fermo = 0; } }
  spingi(jx, jy, px = this.x, py = this.y) { this.sveglia(); this.vx += jx * this.im; this.vy += jy * this.im; this.w += ((px - this.x) * jy - (py - this.y) * jx) * this.ii; }
}
// separazione massima lungo le normali di A
const sep = (A, B) => { let d = -1e9, k = 0; for (let i = 0; i < A.P.length; i++) { const n = A.M[i], p = A.P[i]; let m = 1e9; for (const q of B.P) { const t = (q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1]; if (t < m) m = t; } if (m > d) { d = m; k = i; } } return [d, k]; };
function pp(A, B) {
  const [da, ka] = sep(A, B); if (da > 0) return null; const [db, kb] = sep(B, A); if (db > 0) return null; const gira = db > da + .4, R = gira ? B : A, I = gira ? A : B, k = gira ? kb : ka, n = R.M[k]; let q = 0, m = 1e9; I.M.forEach((z, i) => { const t = z[0] * n[0] + z[1] * n[1]; if (t < m) { m = t; q = i; } });
  let S = [[...I.P[q], q * 2], [...I.P[(q + 1) % I.P.length], q * 2 + 1]]; const a = R.P[k], b = R.P[(k + 1) % R.P.length], l = hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  const taglia = (tx, ty, c, f) => { const d0 = S[0][0] * tx + S[0][1] * ty - c, d1 = S[1][0] * tx + S[1][1] * ty - c, o = []; if (d0 <= 0) o.push(S[0]); if (d1 <= 0) o.push(S[1]); if (d0 * d1 < 0) { const u = d0 / (d0 - d1); o.push([S[0][0] + (S[1][0] - S[0][0]) * u, S[0][1] + (S[1][1] - S[0][1]) * u, f]); } S = o; return o.length > 1; };
  if (!taglia(-t[0], -t[1], -(a[0] * t[0] + a[1] * t[1]), 101) || !taglia(t[0], t[1], b[0] * t[0] + b[1] * t[1], 102)) return null;
  const s = gira ? -1 : 1, K = []; for (const p of S) { const d = (p[0] - a[0]) * n[0] + (p[1] - a[1]) * n[1]; if (d <= 0) K.push({ x: p[0], y: p[1], nx: n[0] * s, ny: n[1] * s, d: -d, f: (gira ? 1000 : 0) + k * 150 + p[2] }); } return K; // normale da A verso B
}
function cp(C, A) { // palla C contro poligono A: normale da A verso C
  let d = -1e9, k = 0; A.P.forEach((p, i) => { const t = (C.x - p[0]) * A.M[i][0] + (C.y - p[1]) * A.M[i][1]; if (t > d) { d = t; k = i; } }); if (d > C.r) return null; const a = A.P[k], b = A.P[(k + 1) % A.P.length], n = A.M[k]; if (d > 0) { const dx = b[0] - a[0], dy = b[1] - a[1], u = ((C.x - a[0]) * dx + (C.y - a[1]) * dy) / (dx * dx + dy * dy); if (u < 0 || u > 1) { const v = u < 0 ? a : b, D = hypot(C.x - v[0], C.y - v[1]); if (D > C.r) return null; return [{ x: v[0], y: v[1], nx: (C.x - v[0]) / (D || 1), ny: (C.y - v[1]) / (D || 1), d: C.r - D, f: 1 }]; } } return [{ x: C.x - n[0] * C.r, y: C.y - n[1] * C.r, nx: n[0], ny: n[1], d: C.r - d, f: 1 }];
}
const urta = (A, B) => { if (A.r && B.r) { const dx = B.x - A.x, dy = B.y - A.y, D = hypot(dx, dy); return D > A.r + B.r ? null : [{ x: A.x + dx / (D || 1) * A.r, y: A.y + dy / (D || 1) * A.r, nx: dx / (D || 1), ny: D ? dy / D : 1, d: A.r + B.r - D, f: 1 }]; } if (B.r) return cp(B, A); if (A.r) { const K = cp(A, B); K?.forEach(k => { k.nx = -k.nx; k.ny = -k.ny; }); return K; } return pp(A, B); };
export class Cantiere {
  constructor(g = 520) { this.g = g; this.B = []; this.mem = new Map(); this.K = []; }
  add(b) { this.B.push(b); return b; }
  via(b) { this.B = this.B.filter(x => x !== b); for (const c of this.B) if (c.dorme && c.x0 < b.x1 + 3 && c.x1 > b.x0 - 3 && c.y0 < b.y1 + 3 && c.y1 > b.y0 - 3) c.sveglia(); }
  // urto(a, b, energia, velocità, x, y) viene chiamato ai colpi veri
  passo(dt) {
    const B = this.B, K = [], mem = new Map(), O = B.slice().sort((a, b) => a.x0 - b.x0);
    for (const b of B) if (b.im && !b.dorme) { b.vy += this.g * dt; if (b.o.aria) { b.vx *= 1 - b.o.aria * dt; } b.w *= 1 - (b.r ? .8 : .25) * dt; }
    for (let i = 0; i < O.length; i++) { const a = O[i]; for (let j = i + 1; j < O.length && O[j].x0 <= a.x1 + 1; j++) { const b = O[j]; if (a.y0 > b.y1 + 1 || b.y0 > a.y1 + 1 || !a.im && !b.im || (a.dorme || !a.im) && (b.dorme || !b.im) || a.o.passa && b.o.passa || a.o.gr && a.o.gr === b.o.gr) continue; if (a.dorme && hypot(b.vx, b.vy) + abs(b.w) * 9 > 16) a.sveglia(); if (b.dorme && hypot(a.vx, a.vy) + abs(a.w) * 9 > 16) b.sveglia(); const A = a.id < b.id ? a : b, C = A === a ? b : a, Q = urta(A, C); if (!Q) continue; for (const k of Q) { k.a = A; k.b = C; k.key = A.id * 1e6 + C.id * 10 + 0 + ':' + k.f; const v = this.mem.get(k.key); k.jn = v ? v[0] : 0; k.jt = v ? v[1] : 0; k.nuovo = !v; K.push(k); }
      } }
    this.K = K; const colpi = [];
    for (const k of K) { const { a, b, nx, ny } = k; k.ax = k.x - a.x; k.ay = k.y - a.y; k.bx = k.x - b.x; k.by = k.y - b.y; k.ia = a.dorme ? 0 : a.im; k.ib = b.dorme ? 0 : b.im; k.ja = a.dorme ? 0 : a.ii; k.jb = b.dorme ? 0 : b.ii; const ra = k.ax * ny - k.ay * nx, rb = k.bx * ny - k.by * nx, ta = k.ax * nx + k.ay * ny, tb = k.bx * nx + k.by * ny; k.mn = 1 / (k.ia + k.ib + ra * ra * k.ja + rb * rb * k.jb || 1); k.mt = 1 / (k.ia + k.ib + ta * ta * k.ja + tb * tb * k.jb || 1); k.mu = sqrt(a.mu * b.mu); const vn = (b.vx - b.w * k.by - a.vx + a.w * k.ay) * nx + (b.vy + b.w * k.bx - a.vy - a.w * k.ax) * ny; k.v = min(110, max(0, k.d - .35) * .18 / dt); if (vn < -45) { k.v = max(k.v, -vn * max(a.e, b.e)); if (k.nuovo) { k.jn = k.jt = 0; const mr = 1 / (a.im + b.im); colpi.push([a, b, .5 * mr * vn * vn, -vn, k.x, k.y]); } } const X = nx * k.jn - ny * k.jt, Y = ny * k.jn + nx * k.jt; this.dai(k, X, Y); }
    for (let it = 0; it < 12; it++) for (const k of K) { const { a, b, nx, ny } = k; let vx = b.vx - b.w * k.by - a.vx + a.w * k.ay, vy = b.vy + b.w * k.bx - a.vy - a.w * k.ax; const M = k.mu * k.jn, o = k.jt; k.jt = max(-M, min(M, o - (vy * nx - vx * ny) * k.mt)); let d = k.jt - o; this.dai(k, -ny * d, nx * d); vx = b.vx - b.w * k.by - a.vx + a.w * k.ay; vy = b.vy + b.w * k.bx - a.vy - a.w * k.ax; const p = k.jn; k.jn = max(0, p + (k.v - vx * nx - vy * ny) * k.mn); d = k.jn - p; this.dai(k, nx * d, ny * d); }
    for (const k of K) mem.set(k.key, [k.jn, k.jt]); this.mem = mem;
    for (const b of B) if (b.im && !b.dorme) { const V = hypot(b.vx, b.vy); if (V > 1400) { b.vx *= 1400 / V; b.vy *= 1400 / V; } b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; b.agg(); if (V < 7 && abs(b.w) < .09) { b.fermo += dt; if (b.fermo > .6 && !b.o.insonne) { b.dorme = true; b.vx = b.vy = b.w = 0; } } else b.fermo = 0; }
    if (this.urto) for (const c of colpi) this.urto(...c);
  }
  dai(k, x, y) { const { a, b } = k; a.vx -= x * k.ia; a.vy -= y * k.ia; a.w -= (k.ax * y - k.ay * x) * k.ja; b.vx += x * k.ib; b.vy += y * k.ib; b.w += (k.bx * y - k.by * x) * k.jb; }
  scoppio(x, y, R, F, chi) { for (const b of this.B) { if (!b.im || b === chi) continue; const dx = b.x - x, dy = b.y - y, D = max(8, hypot(dx, dy)); if (D > R + b.R) continue; const f = F * max(.12, 1 - D / (R + b.R)); b.sveglia(); b.vx += dx / D * f; b.vy += dy / D * f - f * .25; b.w += (dx > 0 ? 1 : -1) * f * .008; } }
  get calmo() { return this.B.every(b => !b.im || b.dorme || hypot(b.vx, b.vy) < 9 && abs(b.w) < .15); }
}
