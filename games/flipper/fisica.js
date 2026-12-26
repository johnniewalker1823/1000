// Fisica del flipper, senza disegno: si prova a migliaia di partite con node.
// Unità: 654 = un metro. Il piano è inclinato di 6,5 gradi; la palla scivola e poi rotola (attrito vero), gira su sé stessa
// quando tocca le gomme, e il passo è fisso: 1200 al secondo, mai più di 2 unità per volta con una palla che ne misura 9 di raggio.
const { sqrt, abs, min, max, cos, sin, PI, atan2, sign } = Math;
const hypot = (a, b, c = 0, d = 0) => sqrt(a * a + b * b + c * c + d * d); // Math.hypot è dieci volte più lenta
export const DT = 1 / 1200, R = 9, VMAX = 2300, LARGO = 400, ALTO = 700;
const NORM = 6370; // gravità contro il piano
export const MAT = { gomma: [.78, .0005, .5], legno: [.5, .0004, .16], metallo: [.42, .0003, .08], bersaglio: [.5, .0005, .2], paletta: [.62, .0008, .45] };
// ---------- distanza di un punto dalle forme fisse: [distanza dal filo, nx, ny]
const DI = [0, 0, 0];
export function vicino(f, x, y) {
  let cx, cy;
  if (f.t === 's') { const l2 = f.dx * f.dx + f.dy * f.dy, k = l2 ? max(0, min(1, ((x - f.x1) * f.dx + (y - f.y1) * f.dy) / l2)) : 0; cx = f.x1 + f.dx * k; cy = f.y1 + f.dy * k; DI.k = k; }
  else if (f.t === 'c') { cx = f.x; cy = f.y; }
  else { const q = sqrt((x - f.x) * (x - f.x) + (y - f.y) * (y - f.y)); if (abs(q - f.r) > 45) { DI[0] = abs(q - f.r); DI[1] = 0; DI[2] = 1; return DI; } let a = atan2(y - f.y, x - f.x); while (a < f.a0) a += 2 * PI; if (a > f.a1) { const b = a - f.a1, c = f.a0 + 2 * PI - a; a = b < c ? f.a1 : f.a0; } cx = f.x + f.r * cos(a); cy = f.y + f.r * sin(a); }
  let nx = x - cx, ny = y - cy; const d = hypot(nx, ny) || 1e-6; DI[0] = d; DI[1] = nx / d; DI[2] = ny / d; return DI;
}
// ---------- costruzione di un tavolo
export class Banco {
  constructor() { this.F = []; this.S = []; this.B = []; this.V = []; this.P = []; this.G = []; this.L = {}; this.prig = []; this.seq = []; }
  seg(x1, y1, x2, y2, o = {}) { const f = { t: 's', x1, y1, x2, y2, dx: x2 - x1, dy: y2 - y1, sp: 3, m: 'metallo', ...o, i: this.F.length }; this.F.push(f); return f; }
  linea(pp, o) { for (let i = 1; i < pp.length; i++) this.seg(...pp[i - 1], ...pp[i], o); return this; }
  arco(x, y, r, a0, a1, o = {}) { const f = { t: 'a', x, y, r, a0, a1, sp: 3, m: 'metallo', ...o, i: this.F.length }; this.F.push(f); return f; }
  tondo(x, y, sp, o = {}) { const f = { t: 'c', x, y, sp, m: 'gomma', ...o, i: this.F.length }; this.F.push(f); return f; }
  palo(x, y, sp = 5) { return this.tondo(x, y, sp, { k: 'palo' }); }
  fungo(x, y, tag, sp = 19) { return this.tondo(x, y, sp, { k: 'fungo', tag }); }
  fisso(x1, y1, x2, y2, tag, o = {}) { return this.seg(x1, y1, x2, y2, { sp: 4, m: 'bersaglio', k: 'fisso', tag, ...o }); }
  // fila di bersagli che cadono fra due punti
  cadono(x1, y1, x2, y2, n, tag, gruppo) { const l = hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, w = l / n, out = []; for (let i = 0; i < n; i++) out.push(this.seg(x1 + ux * (w * i + 4), y1 + uy * (w * i + 4), x1 + ux * (w * (i + 1) - 4), y1 + uy * (w * (i + 1) - 4), { sp: 4, m: 'bersaglio', k: 'cade', tag: tag + (i + 1), gruppo: gruppo || tag })); return out; }
  porta(x1, y1, x2, y2, px, py) { const l = hypot(px, py); return this.seg(x1, y1, x2, y2, { sp: 1.5, k: 'porta', px: px / l, py: py / l }); } // si passa solo nel verso p
  sensore(x1, y1, x2, y2, tag, o = {}) { const f = { t: 's', x1, y1, x2, y2, dx: x2 - x1, dy: y2 - y1, tag, ...o, i: this.S.length }; this.S.push(f); return f; }
  gira(x1, y1, x2, y2, tag) { this.G.push({ x1, y1, x2, y2, tag, i: this.G.length }); return this.sensore(x1, y1, x2, y2, null, { gira: this.G.length - 1 }); }
  buca(x, y, tag, vx, vy, o = {}) { this.B.push({ x, y, tag, vx, vy, r: 12, ...o, i: this.B.length }); }
  paletta(x, y, s, lung = 57, o = {}) { this.P.push({ x, y, s, l: lung, r1: 9, r2: 5.2, giu: .5, su: -.52, lato: s > 0 ? 0 : 1, ...o, i: this.P.length }); }
  // rampa: punti [x, y, z]; la palla ci sale solo se ha abbastanza slancio, altrimenti torna indietro
  rampa(pp, tag, o = {}) {
    const Q = [], n = pp.length, C = i => pp[max(0, min(n - 1, i))]; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 16; k++) { const t = k / 16, t2 = t * t, t3 = t2 * t, [a, b, c, d] = [C(i - 1), C(i), C(i + 1), C(i + 2)]; Q.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)).concat(b[2] + (c[2] - b[2]) * t * t * (3 - 2 * t))); } Q.push([...pp[n - 1]]);
    const L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const tx = Q[1][0] - Q[0][0], ty = Q[1][1] - Q[0][1], l = hypot(tx, ty);
    const v = { Q, L, lung: L.at(-1), tag, largo: 42, tx: tx / l, ty: ty / l, x: pp[0][0], y: pp[0][1], ...o, i: this.V.length }; this.V.push(v);
    // sponde dell'imboccatura e fondo chiuso: sotto la rampa non si entra
    const nx = -v.ty, ny = v.tx, h = v.largo / 2, b = 26; for (const k of [-1, 1]) { this.seg(v.x + nx * h * k * 1.12 - v.tx * 10, v.y + ny * h * k * 1.12 - v.ty * 10, v.x + nx * h * k + v.tx * b, v.y + ny * h * k + v.ty * b, { k: 'sponda', sp: 2.5 }); } for (const k of [-1, 1]) this.seg(v.x + nx * h * k + v.tx * b, v.y + ny * h * k + v.ty * b, v.x + v.tx * (b + 14), v.y + v.ty * (b + 14), { k: 'sponda', sp: 2.5 }); return v;
  }
  luce(tag, x, y, a = -PI / 2, o = {}) { this.L[tag] = { x, y, a, ...o }; }
  sequenza(tag, da, a, entro = 1.6) { this.seq.push({ tag, da, a, entro }); }
  // la parte bassa: corsie laterali, fionde, palette. m = centro
  fondo(o = {}) {
    const m = 184, { apre = 66, py = 612, lung = 57, fuori = 38, fi = 66, alta = 480, corsia = 500 } = o, u = Math.cos(.5), w = Math.sin(.5);
    for (const s of [1, -1]) {
      const X = x => s > 0 ? x : 2 * m - x, px = m - apre; this.paletta(X(px), py, s, lung);
      const gx = px - w * -6 - u * 9, gy = py - u * 6 - w * 9, y0 = gy - (gx - fuori) * w / u; // il filo della guida è allineato alla paletta ferma
      this.seg(X(fuori), corsia, X(fuori), y0, { k: 'guida' }); this.seg(X(fuori), y0, X(gx), gy, { k: 'guida' });
      const d = 30, by = x => gy - (gx - x) * w / u - d, fx = px - 10; // fionda: triangolo di gomma, scatta sul lato lungo
      this.seg(X(fi), alta, X(fi), by(fi), { m: 'gomma', k: 'gomma', sp: 3.5 }); this.seg(X(fi), by(fi), X(fx), by(fx), { m: 'gomma', k: 'gomma', sp: 3.5 }); this.seg(X(fi), alta, X(fx), by(fx), { m: 'gomma', k: 'fionda', sp: 3.5, tag: 'fionda', lato: s });
      this.fionde = [...(this.fionde || []), [[X(fi), alta], [X(fi), by(fi)], [X(fx), by(fx)]]];
      this.sensore(X(10 + 4), corsia + 34, X(fuori - 4), corsia + 34, s > 0 ? 'fuoriS' : 'fuoriD'); this.sensore(X(fuori + 4), corsia + 26, X(fi - 4), corsia + 26, s > 0 ? 'dentroS' : 'dentroD');
      this.seg(X(10), s > 0 ? 200 : 178, X(10), 720, { m: 'legno', k: 'bordo' });
    }
    if (o.paletto) this.tondo(m, 672, 5, { k: 'palo', m: 'gomma' }); // al livello facile un paletto fra le due palette
    // corsia di lancio
    this.arco(200, 200, 190, PI, 2 * PI, { k: 'bordo', m: 'metallo' }); this.seg(390, 200, 390, 720, { m: 'legno', k: 'bordo' }); this.seg(362, 178, 362, 720, { m: 'legno', k: 'bordo' }); this.seg(362, 653, 390, 653, { k: 'molla', m: 'legno' }); this.porta(362, 178, 381, 146, -.86, -.5); return this;
  }
  fatto() { // griglia: per ogni casella le forme che la palla può toccare
    const q = 25; this.nc = Math.ceil(LARGO / q) + 1; this.nr = Math.ceil((ALTO + 60) / q) + 2; this.q = q; const fai = (A, extra) => { const g = []; for (let r = 0; r < this.nr; r++) for (let c = 0; c < this.nc; c++) g.push(A.filter(f => vicino(f, (c + .5) * q, (r - .5) * q)[0] < q * .71 + R + (f.sp || 0) + extra)); return g; };
    this.gF = fai(this.F, 3); this.gS = fai(this.S, 3); return this;
  }
}
// ---------- il mondo che si muove
export class Mondo {
  constructor(banco, o = {}) { this.T = banco; this.g = 725 * (o.pend || 1); this.giu = new Uint8Array(banco.F.length); this.ev = []; this.t = 0; this.palle = banco.prig.map(([x, y]) => this.nuova(x, y, { prig: 1 })); this.P = banco.P.map(p => ({ a: p.giu, w: 0, on: false })); this.Gi = banco.G.map(() => ({ a: 0, w: 0 })); this.spente = false; this.colpi = {}; this.seqT = {}; this.pe = [0, 0, 0, 0]; this.pf = 0; this.sx = this.sy = 0; }
  nuova(x, y, o = {}) { return { x, y, vx: 0, vy: 0, w: 0, ux: 0, uy: 0, z: 0, via: -1, s: 0, vs: 0, off: 0, buca: -1, tb: 0, den: 0, id: this.idn = (this.idn || 0) + 1, ferma: 0, sonno: 0, ...o }; }
  copia() { const c = Object.create(Mondo.prototype); Object.assign(c, this, { giu: this.giu.slice(), ev: [], palle: this.palle.map(b => ({ ...b })), P: this.P.map(p => ({ ...p })), Gi: this.Gi.map(p => ({ ...p })), colpi: { ...this.colpi }, seqT: { ...this.seqT }, pe: [...this.pe], prova: true }); return c; }
  stato() { return { giu: [...this.giu], palle: this.palle.map(b => ({ ...b })), t: this.t, idn: this.idn, spente: this.spente }; }
  metti(s) { this.giu.set(s.giu); this.palle = s.palle.map(b => ({ ...b })); this.t = s.t; this.idn = s.idn; this.spente = s.spente; return this; }
  get libere() { return this.palle.filter(b => !b.prig); }
  inCorsia(b) { return b.via < 0 && b.x > 364 && b.y > 180; }
  pronta() { return this.palle.find(b => !b.prig && this.inCorsia(b) && b.y > 634 && abs(b.vy) < 30); }
  metteInCorsia() { const b = this.nuova(376, 600); this.palle.push(b); return b; }
  lancia(k, b = this.pronta()) { if (!b) return false; b.vy = -(1010 + 720 * max(0, min(1, k))); b.y -= 1; this.ev.push({ k: 'lancio', v: k }); return true; }
  premi(lato, on) { this.T.P.forEach((p, i) => { if (p.lato === lato) { const q = this.P[i]; if (q.on !== on && !this.spente) this.ev.push({ k: on ? 'su' : 'giu', lato }); q.on = on; } }); }
  // scossa: il tavolo si sposta sotto la palla; il pendolo dell'inclinazione se ne accorge
  scossa(dx, dy) { for (const b of this.palle) if (b.via < 0 && b.buca < 0) { b.sonno = 0; b.vx += dx * 125; b.vy += dy * 125; } this.sx += dx * 7; this.sy += dy * 7; this.pf += hypot(dx, dy); this.pe[2] += dx; this.pe[3] += dy; this.ev.push({ k: 'scossa' }); }
  get pendolo() { const e = this.pe; return max(this.pf, hypot(e[0] * 9.4, e[1] * 9.4, e[2], e[3])); } // le scosse vicine si sommano sempre, anche contrarie
  alza(gruppo) { const L = this.T.F.filter(f => f.k === 'cade' && f.gruppo === gruppo && this.giu[f.i]); if (L.some(f => this.palle.some(b => b.via < 0 && vicino(f, b.x, b.y)[0] < R + f.sp + 1))) return false; L.forEach(f => { this.giu[f.i] = 0; }); return true; }
  gruppoGiu(gruppo) { return this.T.F.every(f => f.gruppo !== gruppo || this.giu[f.i]); }
  sputa(tag, k = 1, dev = 0) { const n = this.T.B.findIndex(b => b.tag === tag), B = this.T.B[n]; let fatto = 0; for (const b of this.palle) if (b.buca === n) { const c = cos(dev), s = sin(dev); b.buca = -1; b.tb = this.t + .5; b.vx = (B.vx * c - B.vy * s) * k; b.vy = (B.vx * s + B.vy * c) * k; b.ux = b.uy = 0; b.w = 0; fatto = 1; } if (fatto) this.ev.push({ k: 'sputa', tag, x: B.x, y: B.y }); return fatto; }
  urto(b, nx, ny, sx, sy, m, e0) {
    const [e1, ce, mu] = m, vn = (b.vx - sx) * nx + (b.vy - sy) * ny; if (vn >= 0) return 0; const e = vn < -28 ? (e0 ?? e1) / (1 - ce * vn) : 0, jn = -(1 + e) * vn; b.vx += jn * nx; b.vy += jn * ny;
    const tx = -ny, ty = nx, sl = (b.vx - sx) * tx + (b.vy - sy) * ty - b.w * R, jt = max(-mu * jn, min(mu * jn, -sl / 3.5)); b.vx += jt * tx; b.vy += jt * ty; b.w -= 2.5 * jt / R; return -vn;
  }
  passo() {
    this.t += DT; const T = this.T, t = this.t;
    for (let i = 0; i < 2; i++) { const a = -88 * this.pe[i] - 1.7 * this.pe[i + 2]; this.pe[i + 2] += a * DT; this.pe[i] += this.pe[i + 2] * DT; }
    this.pf *= 1 - .9 * DT; const k = 1 - 9 * DT; this.sx *= k; this.sy *= k;
    for (let i = 0; i < this.P.length; i++) { // palette: scatto rapido, ritorno più lento, fermo corsa
      const q = this.P[i], p = T.P[i]; if (q.w === 0 && q.a === (q.on && !this.spente ? p.su : p.giu)) continue; const su = q.on && !this.spente, v = su ? -34 : 17, acc = (su ? 5200 : 2200) * DT; q.w += max(-acc, min(acc, v - q.w)); q.a += q.w * DT; if (q.a <= p.su) { q.a = p.su; q.w = max(0, q.w); if (su) q.w = 0; } if (q.a >= p.giu) { q.a = p.giu; if (!su) q.w = 0; else q.w = min(0, q.w); }
    }
    for (let i = 0; i < this.Gi.length; i++) { const q = this.Gi[i]; if (abs(q.w) < .6) { q.w = 0; continue; } const a = q.a; q.a += q.w * DT; q.w *= 1 - 1.15 * DT; if (Math.floor(a / PI) !== Math.floor(q.a / PI)) this.ev.push({ k: 'gira', tag: T.G[i].tag }); }
    let cade = false; for (const b of this.palle) { if (b.buca >= 0) { const B = T.B[b.buca]; b.x += (B.x - b.x) * .02; b.y += (B.y - b.y) * .02; continue; } if (b.via >= 0) this.suVia(b); else { this.muovi(b); if (b.y > ALTO + 25) { cade = true; b.persa = true; } } }
    if (this.palle.length > 1) this.fraLoro();
    if (cade) { this.palle = this.palle.filter(b => { if (b.persa) this.ev.push({ k: 'persa', x: b.x }); return !b.persa; }); }
  }
  avanza(s) { for (let n = Math.round(s / DT); n-- > 0;) this.passo(); }
  suVia(b) {
    const V = this.T.V[b.via], { Q, L } = V; let i = b.vi || 0; while (i < L.length - 2 && L[i + 1] < b.s) i++; while (i > 0 && L[i] > b.s) i--; b.vi = i; const dl = L[i + 1] - L[i] || 1, k = max(0, min(1, (b.s - L[i]) / dl)), A = Q[i], B = Q[i + 1], tx = (B[0] - A[0]) / dl, ty = (B[1] - A[1]) / dl, tz = (B[2] - A[2]) / dl;
    b.vs += (5 / 7) * (this.g * ty - NORM * tz) * DT; b.vs *= 1 - .16 * DT; b.vs = min(b.vs, V.freno || 1500); b.s += b.vs * DT; b.off *= 1 - 9 * DT; b.x = A[0] + (B[0] - A[0]) * k - ty * b.off; b.y = A[1] + (B[1] - A[1]) * k + tx * b.off; b.z = A[2] + (B[2] - A[2]) * k; b.vx = b.ux = tx * b.vs; b.vy = b.uy = ty * b.vs; b.w *= .999;
    if (b.s < 0) { b.via = -1; b.z = 0; b.x -= V.tx; b.y -= V.ty; b.tv = this.t + .02; this.ev.push({ k: 'torna', tag: V.tag }); }
    else if (b.s >= V.lung) { b.via = -1; const v = hypot(b.vx, b.vy), k = min(1, 260 / (v || 1)); b.vx *= k; b.vy *= k; b.ux = b.vx; b.uy = b.vy; this.ev.push({ k: 'via', tag: V.tag, x: b.x, y: b.y }); }
  }
  muovi(b) {
    if (b.prig) { if (abs(b.vx) + abs(b.vy) < 4) { if (++b.sonno > 60) { b.vx = b.vy = b.ux = b.uy = 0; return; } } else b.sonno = 0; }
    const T = this.T; b.vy += this.g * DT;
    // scivola finché il rotolamento non raggiunge la velocità: poi rotola (5/7 della spinta)
    let sx = b.vx - b.ux, sy = b.vy - b.uy; const sl = hypot(sx, sy); if (sl > 0) { const d = min(sl * 2 / 7, .075 * NORM * DT) / sl; b.vx -= sx * d; b.vy -= sy * d; b.ux += sx * d * 2.5; b.uy += sy * d * 2.5; } const at = 1 - .06 * DT; b.vx *= at; b.vy *= at; b.w *= 1 - .9 * DT; if (b.z > 0) b.z = max(0, b.z - 160 * DT);
    const v = hypot(b.vx, b.vy); if (v > VMAX) { b.vx *= VMAX / v; b.vy *= VMAX / v; } b.x += b.vx * DT; b.y += b.vy * DT;
    const c = (b.x / T.q | 0) + ((b.y / T.q + 1) | 0) * T.nc;
    for (const f of T.gF[c] || []) {
      if (f.k === 'cade' && this.giu[f.i]) continue; const D = vicino(f, b.x, b.y), pen = R + f.sp - D[0]; if (pen <= 0) continue; const nx = D[1], ny = D[2], kk = D.k;
      if (f.k === 'porta') { const lato = (b.x - f.x1) * f.px + (b.y - f.y1) * f.py; if (lato < 0 || b.vx * f.px + b.vy * f.py > 0) continue; }
      b.x += nx * pen; b.y += ny * pen; const u = this.urto(b, nx, ny, 0, 0, MAT[f.m]); if (u <= 0) continue;
      if (f.k === 'fungo' && u > 12 && !this.spente) { const vn = b.vx * nx + b.vy * ny, vuole = 560 + u * .25; if (vn < vuole) { b.vx += (vuole - vn) * nx; b.vy += (vuole - vn) * ny; } this.colpi[f.i] = this.t; this.ev.push({ k: 'fungo', tag: f.tag, x: f.x, y: f.y, i: f.i }); }
      else if (f.k === 'fionda' && u > 55 && kk > .12 && kk < .9 && !this.spente && nx * f.lato > 0) { const kick = 330 + 150 * (1 - abs(kk - .5) * 2); b.vx += nx * kick; b.vy += ny * kick; this.colpi[f.i] = this.t; this.ev.push({ k: 'fionda', x: b.x, y: b.y, i: f.i, tag: 'fionda' }); }
      else if (f.k === 'cade' && u > 45) { this.giu[f.i] = 1; this.colpi[f.i] = this.t; this.ev.push({ k: 'cade', tag: f.tag, gruppo: f.gruppo, x: b.x, y: b.y, i: f.i }); }
      else if (f.k === 'fisso' && u > 45) { if (this.t - (this.colpi[f.i] || -1) > .12) { this.colpi[f.i] = this.t; this.ev.push({ k: 'fisso', tag: f.tag, x: b.x, y: b.y, i: f.i }); } }
      else if (u > 90) this.ev.push({ k: 'tocco', m: f.m, u, x: b.x, y: b.y });
    }
    for (let i = 0; i < T.P.length; i++) this.paletta(b, T.P[i], this.P[i]);
    if (b.prig) return;
    for (const f of T.gS[c] || []) { const d = vicino(f, b.x, b.y)[0], dentro = b.den & (1 << f.i); if (d < R * .7) { if (!dentro) { b.den |= 1 << f.i; if (f.gira !== undefined) { const q = this.Gi[f.gira], v = b.vx * -f.dy + b.vy * f.dx; q.w = sign(v) * min(75, hypot(b.vx, b.vy) * .055); b.vx *= .96; b.vy *= .96; } else { this.segna(f.tag); this.ev.push({ k: 'passa', tag: f.tag, x: b.x, y: b.y, su: b.vy < 0 }); } } } else if (dentro && d > R * 1.1) b.den &= ~(1 << f.i); }
    for (const V of T.V) { const dx = b.x - V.x, dy = b.y - V.y, l = dx * V.tx + dy * V.ty, o = -dx * V.ty + dy * V.tx; if (l >= 0 && l < 14 && abs(o) < V.largo / 2 && this.t > (b.tv || 0)) { const vs = b.vx * V.tx + b.vy * V.ty; if (vs > 60) { b.via = V.i; b.s = l; b.vs = vs; b.vi = 0; b.off = o; this.ev.push({ k: 'sale', tag: V.tag, x: b.x, y: b.y }); return; } } }
    for (const B of T.B) if (hypot(b.x - B.x, b.y - B.y) < B.r && this.t > b.tb) { const vv = hypot(b.vx, b.vy); if (vv < (B.vmax || 900) && !this.palle.some(q => q.buca === B.i)) { b.buca = B.i; b.vx = b.vy = b.ux = b.uy = b.w = 0; b.tb = this.t; this.ev.push({ k: 'buca', tag: B.tag, x: B.x, y: B.y }); return; } }
  }
  segna(tag) { for (const s of this.T.seq) { if (s.a === tag && this.t - (this.seqT[s.da] ?? -9) < s.entro) { this.ev.push({ k: 'giro', tag: s.tag }); this.seqT[s.da] = -9; } } this.seqT[tag] = this.t; }
  paletta(b, p, q) {
    const dx = b.x - p.x, dy = b.y - p.y; if (abs(dx) > p.l + 26 || abs(dy) > p.l + 26) return; const cx = p.s * cos(q.a), cy = sin(q.a), y = dx * cx + dy * cy, px = -dx * cy + dy * cx, sg = px < 0 ? -1 : 1, x = abs(px), h = p.l, bb = (p.r1 - p.r2) / h, a = sqrt(1 - bb * bb), k = -bb * x + a * y; let d, nl, nt;
    if (k < 0) { const l = hypot(x, y) || 1e-6; d = l - p.r1; nt = x / l; nl = y / l; } else if (k > a * h) { const l = hypot(x, y - h) || 1e-6; d = l - p.r2; nt = x / l; nl = (y - h) / l; } else { d = x * a + y * bb - p.r1; nt = a; nl = bb; }
    const pen = R - d; if (pen <= 0) return; nt *= sg; const nx = nl * cx - nt * cy, ny = nl * cy + nt * cx, om = p.s * q.w, rx = dx - nx * R, ry = dy - ny * R; b.x += nx * pen; b.y += ny * pen; const u = this.urto(b, nx, ny, -om * ry, om * rx, MAT.paletta); if (u > 120) this.ev.push({ k: 'paletta', u, x: b.x, y: b.y });
  }
  fraLoro() {
    const P = this.palle; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j]; if (a.via !== b.via || a.buca >= 0 || b.buca >= 0) continue; if (a.via >= 0) { const d = b.s - a.s, s = sign(d) || 1; if (abs(d) < 2 * R) { const c = (2 * R - abs(d)) / 2 * s; a.s -= c; b.s += c; if ((b.vs - a.vs) * s < 0) [a.vs, b.vs] = [b.vs, a.vs]; } continue; }
      let nx = b.x - a.x, ny = b.y - a.y; if (abs(nx) > 18 || abs(ny) > 18) continue; const d = hypot(nx, ny) || 1e-6; if (d >= 2 * R) continue; nx /= d; ny /= d; const pen = (2 * R - d) / 2; a.x -= nx * pen; a.y -= ny * pen; b.x += nx * pen; b.y += ny * pen; const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { const j = -(1 + .9) * v / 2; a.vx -= j * nx; a.vy -= j * ny; b.vx += j * nx; b.vy += j * ny; a.sonno = b.sonno = 0; if (-v > 40) this.ev.push({ k: 'palle', u: -v, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, prig: a.prig || b.prig, tag: a.prig || b.prig ? 'campana' : null }); } }
  }
}
