// Disegno a pixel: forme semplici posate su una griglia piccola, tre toni per colore con la luce da in alto a sinistra, e un contorno scuro attorno. Nessuna sfumatura.
export class Pix {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Array(w * h).fill(0); }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  // ellisse: r = colore solo, oppure [ombra, tinta, luce]
  el(cx, cy, rx, ry, r, o = {}) { const a = o.a || 0, ca = Math.cos(a), sa = Math.sin(a), R = Math.max(rx, ry) + 1; for (let y = Math.floor(cy - R); y <= cy + R; y++) for (let x = Math.floor(cx - R); x <= cx + R; x++) { const X = x + .5 - cx, Y = y + .5 - cy, u = (X * ca + Y * sa) / rx, v = (-X * sa + Y * ca) / ry, q = u * u + v * v; if (q > 1 || o.su !== undefined && y >= o.su || o.giu !== undefined && y < o.giu) continue; this.px(x, y, Array.isArray(r) ? tono(r, -X / R * .55 - Y / R * .85, q) : r); } return this; }
  re(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, Array.isArray(c) ? c[i < Math.max(1, w * .22) ? 2 : i >= w * .72 ? 0 : 1] : c); return this; }
  po(P, c) { let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; for (const [x, y] of P) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); } for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) { let d = false; const X = x + .5, Y = y + .5; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > Y !== P[j][1] > Y && X < (P[j][0] - P[i][0]) * (Y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) d = !d; if (d) this.px(x, y, Array.isArray(c) ? tono(c, -(X - (x0 + x1) / 2) / (x1 - x0 + 1) * 1.3 - (Y - (y0 + y1) / 2) / (y1 - y0 + 1) * .7, 0) : c); } return this; }
  li(x0, y0, x1, y1, c, s = 1) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) this.px(x + a - (s - 1) / 2 + .001, y + b - (s - 1) / 2 + .001, c); } return this; }
  // disegno a mano: righe di lettere, una per colore
  tx(x, y, R, C) { R.forEach((r, j) => [...r].forEach((k, i) => { if (k !== '.' && k !== ' ') this.px(x + i, y + j, C[k]); })); return this; }
  via(x, y, w, h) { return this.re(x, y, w, h, 0); }
  bordo(c = '#1b1420') { const e = this.d.slice(), { w, h } = this; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!e[y * w + x] && (x && e[y * w + x - 1] || x < w - 1 && e[y * w + x + 1] || y && e[(y - 1) * w + x] || y < h - 1 && e[(y + 1) * w + x])) this.d[y * w + x] = c; return this; }
  tela(o = {}) { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; const g = c.getContext('2d'); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const k = this.d[y * this.w + x]; if (k) { g.fillStyle = o.tutto || k; g.fillRect(o.sp ? this.w - 1 - x : x, y, 1, 1); } } return c; }
}
const tono = (r, l, q) => r[l > .34 ? 2 : l < -.36 - (q > .75 ? -.12 : 0) ? 0 : 1];
// una figura pronta: normale, a specchio e tutta bianca (quando è colpita)
export const fig = (w, h, f, o = {}) => { const p = new Pix(w, h); f(p); if (o.b !== false) p.bordo(o.b); return { w, h, n: p.tela(), s: p.tela({ sp: 1 }), l: p.tela({ tutto: '#fff6e0' }) }; };
