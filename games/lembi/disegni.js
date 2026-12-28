// Tutto quello che si vede sul foglio: carta, territori con lo spessore, scie, pedine, piantina. I territori si disegnano a riquadri tenuti da parte,
// e si rifanno solo dove qualcosa è cambiato: così un fotogramma costa uguale anche con il foglio quasi pieno.
import { contorno } from './terra.js';
import { misto } from './volti.js';
const TAU = Math.PI * 2, { cos, sin, min, max, floor, round, ceil, hypot } = Math;
export const TAVOLO = '#4b6072', CARTA = '#f6f0e2';
// ---------- motivi, disegnati in unità del mondo su un quadro che si ripete
const LATOM = 6, motivi = new Map();
const MOT = {
  puntini: (g, s) => { for (const [x, y] of [[1.5, 1.5], [4.5, 4.5]]) { g.beginPath(); g.arc(x * s, y * s, .55 * s, 0, TAU); g.fill(); } }, punti: (g, s) => { for (const [x, y] of [[1.5, 1.5], [4.5, 1.5], [3, 4.5], [0, 4.5], [6, 4.5]]) { g.beginPath(); g.arc(x * s, y * s, .42 * s, 0, TAU); g.fill(); } },
  righe: (g, s) => { g.fillRect(0, 0, 6 * s, .9 * s); g.fillRect(0, 3 * s, 6 * s, .9 * s); }, diagonali: (g, s) => { g.lineWidth = .8 * s; g.beginPath(); for (const d of [-6, -3, 0, 3, 6]) { g.moveTo((d - 1) * s, 7 * s); g.lineTo((d + 7) * s, -1 * s); } g.stroke(); },
  onde: (g, s) => { g.lineWidth = .6 * s; for (const y of [1.5, 4.5]) { g.beginPath(); for (let i = -1; i <= 25; i++) { const x = i / 24 * 6; g.lineTo(x * s, (y + sin(x / 6 * TAU * 2) * .6) * s); } g.stroke(); } }, scaglie: (g, s) => { g.lineWidth = .45 * s; for (const [x, y] of [[0, 0], [3, 0], [6, 0], [1.5, 3], [4.5, 3], [-1.5, 3], [0, 6], [3, 6], [6, 6]]) { g.beginPath(); g.arc(x * s, y * s, 1.5 * s, 0, Math.PI); g.stroke(); } },
  quadri: (g, s) => { g.fillRect(0, 0, 3 * s, 3 * s); g.fillRect(3 * s, 3 * s, 3 * s, 3 * s); }, graticcio: (g, s) => { g.lineWidth = .5 * s; g.beginPath(); for (const d of [0, 6, 12]) { g.moveTo((d - 7) * s, -1 * s); g.lineTo((d + 1) * s, 7 * s); g.moveTo((d + 1) * s, -1 * s); g.lineTo((d - 7) * s, 7 * s); } g.stroke(); },
  croci: (g, s) => { for (const [x, y] of [[1.5, 1.5], [4.5, 4.5]]) { g.fillRect((x - .9) * s, (y - .25) * s, 1.8 * s, .5 * s); g.fillRect((x - .25) * s, (y - .9) * s, .5 * s, 1.8 * s); } }, stelle: (g, s) => { for (const [x, y] of [[1.5, 1.5], [4.5, 4.5]]) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -TAU / 4 + i * TAU / 10, r = i % 2 ? .42 : 1; g.lineTo((x + cos(a) * r) * s, (y + sin(a) * r) * s); } g.fill(); } },
};
function motivo(g0, k, c) { if (!MOT[k]) return null; const id = k + c, v = motivi.get(id); if (v) return v; const s = 12, t = document.createElement('canvas'); t.width = t.height = LATOM * s; const g = t.getContext('2d'); g.fillStyle = g.strokeStyle = misto(c, k === 'quadri' ? .1 : .17); MOT[k](g, s); const p = g0.createPattern(t, 'repeat'); p.setTransform(new DOMMatrix([1 / s, 0, 0, 1 / s, 0, 0])); motivi.set(id, p); return p; }
// i puntini della carta, uno ogni quattro quadretti
let PU = null; const puntini = g0 => { if (PU) return PU; const s = 12, t = document.createElement('canvas'); t.width = t.height = 4 * s; const g = t.getContext('2d'); g.fillStyle = 'rgba(120,104,70,.15)'; g.beginPath(); g.arc(2 * s, 2 * s, .22 * s, 0, TAU); g.fill(); PU = g0.createPattern(t, 'repeat'); PU.setTransform(new DOMMatrix([1 / s, 0, 0, 1 / s, 0, 0])); return PU; };
const strada = L => { const p = new Path2D(); for (const a of L) { p.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) p.lineTo(a[i], a[i + 1]); p.closePath(); } return p; };
// ---------- il foglio a riquadri
export const Q = 16; // lato di un riquadro: piccolo, così il lavoro si divide bene fra i fotogrammi
export class Foglio {
  static motivo(g, k, c) { return motivo(g, k, c); }
  constructor(T, tinte) { this.T = T; this.n = T.n; this.tinte = tinte; this.K = ceil(T.n / Q); this.r = new Map(); this.sporchi = new Set(); this.uso = 0; this.px = 12; this.libere = []; }
  misura(px) { if (this.px !== px) { this.px = px; this.r.clear(); this.libere.length = 0; } }
  sporca(celle) { const n = this.n; let u = -1; for (const i of celle) { const x = i % n, y = (i - x) / n; for (const a of [x - 4, x + 4]) for (const b of [y - 4, y + 4]) { const k = (b < 0 ? 0 : b / Q | 0) * this.K + (a < 0 ? 0 : a / Q | 0); if (k !== u && this.r.has(k)) this.sporchi.add(k); u = k; } } }
  tutto() { for (const k of this.r.keys()) this.sporchi.add(k); }
  // un riquadro nuovo (r assente) o da rifare. Usarlo subito una volta, fuori dalla tela, costringe a finirlo adesso e non a metà di un fotogramma futuro
  rifai(g, k, x, y) {
    let r = this.r.get(k); if (!r) { const M = this.px * (Q + 2); r = this.libere.pop() || { t: document.createElement('canvas') }; if (!r.g) { r.t.width = r.t.height = M; r.g = r.t.getContext('2d', { alpha: false }); } this.r.set(k, r); }
    this.fai(r, x, y); this.sporchi.delete(k); r.u = this.uso; g.drawImage(r.t, 0, 0, 1, 1, -9, -9, 1, 1); return r;
  }
  // disegna i riquadri in vista. Per fotogramma ne prepara pochi: prima quelli in vista, poi, se avanza tempo, quelli verso cui si va.
  // Chi ancora manca (la vista è saltata lontano) si vede per un attimo preso dalla piantina. verso: angolo di chi si segue
  disegna(g, C, dpr, pianta, verso, quanti = 5) {
    const [a, b, c, d] = C.riquadro, K = this.K, q = (v, f) => max(0, min(K - 1, f(v / Q))), X0 = q(a, floor), X1 = q(c, floor), Y0 = q(b, floor), Y1 = q(d, floor), v = x => round(x * dpr) / dpr, primo = this.uso++ < 2; let resta = primo ? 999 : quanti;
    for (const manca of [true, false]) for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const k = y * K + x; if (resta > 0 && (manca ? !this.r.has(k) : this.sporchi.has(k))) { this.rifai(g, k, x, y); resta--; } }
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const r = this.r.get(y * K + x), x0 = v(C.X(x * Q)), y0 = v(C.Y(y * Q)), x1 = v(C.X((x + 1) * Q)), y1 = v(C.Y((y + 1) * Q)); if (r) { r.u = this.uso; g.drawImage(r.t, this.px, this.px, this.px * Q, this.px * Q, x0, y0, x1 - x0, y1 - y0); } else pianta?.pezzo(g, x * Q, y * Q, Q, x0, y0, x1 - x0, y1 - y0); }
    if (resta === quanti) { const lento = this.uso % 4; const vx = verso === undefined ? 0 : cos(verso) * 16, vy = verso === undefined ? 0 : sin(verso) * 16, A = q(a - 12 + min(0, vx), floor), B = q(c + 12 + max(0, vx), floor), D = q(b - 12 + min(0, vy), floor), E = q(d + 12 + max(0, vy), floor), mx = (a + c) / 2 + vx, my = (b + d) / 2 + vy; let m = null, mv = 1e9; for (let y = D; y <= E; y++) for (let x = A; x <= B; x++) { const k = y * K + x, r = this.r.get(k); if (r) r.u = this.uso; if (r && (lento || !this.sporchi.has(k))) continue; const l = hypot((x + .5) * Q - mx, (y + .5) * Q - my); if (l < mv) { mv = l; m = [k, x, y]; } } if (m) this.rifai(g, ...m); }
    if (this.r.size > 150) for (const [k, r] of this.r) if (r.u < this.uso - 40) { this.r.delete(k); this.sporchi.delete(k); this.libere.push(r); if (this.r.size <= 130) break; } if (this.libere.length > 16) this.libere.length = 16;
  }
  pulito(L) { for (const k of L) if (this.sporchi.has(k)) return false; return true; }
  fai(r, cx, cy) {
    const g = r.g, T = this.T, n = this.n, P = this.px, x0 = cx * Q - 1, y0 = cy * Q - 1, w = Q + 2, C = T.chi, W = T.muri, m = 6; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = TAVOLO; g.fillRect(0, 0, P * w, P * w); g.setTransform(P, 0, 0, P, -x0 * P, -y0 * P);
    const visti = new Set(); let carta = 0; for (let y = max(0, y0 - m); y < min(n, y0 + w + m); y++) for (let x = max(0, x0 - m); x < min(n, x0 + w + m); x++) { const i = y * n + x; if (!W[i]) { carta++; visti.add(C[i]); } } if (!carta) return; visti.delete(0);
    const zona = f => strada(contorno(n, f, x0 - m, y0 - m, w + m * 2, w + m * 2)), tutta = carta === (w + m * 2) ** 2, F = tutta ? null : zona(i => !W[i]), sposta = (p, dy, c) => { g.translate(0, dy); g.fillStyle = c; g.fill(p); g.translate(0, -dy); };
    g.fillStyle = CARTA; if (tutta) g.fillRect(x0, y0, w, w); else { sposta(F, 2, 'rgba(20,28,40,.16)'); sposta(F, 1.4, 'rgba(20,28,40,.2)'); sposta(F, .8, '#cdc3ab'); g.fillStyle = CARTA; g.fill(F); }
    g.fillStyle = puntini(g); if (tutta) g.fillRect(x0, y0, w, w); else g.fill(F);
    const L = [...visti].map(t => [this.tinte[t], zona(i => C[i] === t)]); for (const [, p] of L) sposta(p, 1.25, 'rgba(30,24,16,.17)'); for (const [c, p] of L) sposta(p, .72, misto(c.c, -.3)); for (const [c, p] of L) { g.fillStyle = c.c; g.fill(p); const q = motivo(g, c.m, c.c); if (q) { g.fillStyle = q; g.fill(p); } } g.lineWidth = .28; g.lineJoin = 'round'; for (const [c, p] of L) { g.strokeStyle = misto(c.c, .38); g.stroke(p); }
  }
}
export { strada };
// ---------- scie
export function scia(g, p, c, tipo, C, tinta2) {
  const X = p.tx, Y = p.ty, n = X.length; if (!n || !p.box) return; const [a, b, x1, y1] = C.riquadro, B = p.box; if (B[2] < a - 3 || B[0] > x1 + 3 || B[3] < b - 3 || B[1] > y1 + 3) return; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(X[0], Y[0]); for (let i = 1; i < n; i++) g.lineTo(X[i], Y[i]); g.lineTo(p.x, p.y); const w = 2.3;
  g.lineWidth = w; g.save(); g.translate(0, .55); g.strokeStyle = 'rgba(30,24,16,.28)'; g.stroke(); g.restore(); g.strokeStyle = misto(c, -.28); g.lineWidth = w; g.stroke(); g.strokeStyle = misto(c, .24); g.lineWidth = w - .55; g.stroke(); const l = tinta2 || misto(c, .72); g.strokeStyle = l;
  if (tipo === 'cucitura') { g.lineCap = 'butt'; g.setLineDash([1.6, 1.2]); g.lineWidth = .5; g.stroke(); } else if (tipo === 'binario') { g.lineCap = 'butt'; g.setLineDash([.5, 1.1]); g.lineWidth = 1.5; g.stroke(); } else if (tipo === 'perline') { g.setLineDash([.01, 2]); g.lineWidth = 1.15; g.stroke(); } else if (tipo === 'spina') { g.lineWidth = .3; g.setLineDash([]); g.stroke(); g.beginPath(); for (let i = 2; i < n; i += 2) { const dx = X[i] - X[i - 1], dy = Y[i] - Y[i - 1], k = hypot(dx, dy) || 1, u = dx / k * .8, v = dy / k * .8; g.moveTo(X[i] - u - v * .9, Y[i] - v + u * .9); g.lineTo(X[i], Y[i]); g.lineTo(X[i] - u + v * .9, Y[i] - v - u * .9); } g.lineWidth = .32; g.stroke(); } g.setLineDash([]); g.lineCap = 'butt';
}
// ---------- pedine: un gettone di cartone con lo spessore, la punta dice dove va, la faccia resta dritta
export const EMBLEMI = {
  cerchio: g => { g.beginPath(); g.arc(0, 0, .52, 0, TAU); g.fill(); g.globalAlpha *= .45; g.lineWidth = .13; g.beginPath(); g.arc(0, 0, .76, 0, TAU); g.stroke(); },
  barca: g => { g.beginPath(); g.moveTo(-.72, .18); g.lineTo(.72, .18); g.lineTo(.42, .6); g.lineTo(-.42, .6); g.closePath(); g.fill(); g.beginPath(); g.moveTo(.02, .06); g.lineTo(.02, -.72); g.lineTo(.56, .06); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-.1, .06); g.lineTo(-.1, -.5); g.lineTo(-.5, .06); g.closePath(); g.fill(); },
  foglia: g => { g.beginPath(); g.moveTo(-.56, .56); g.bezierCurveTo(-.86, -.3, -.1, -.78, .66, -.66); g.bezierCurveTo(.78, .1, .3, .86, -.56, .56); g.fill(); g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = .1; g.beginPath(); g.moveTo(-.62, .62); g.quadraticCurveTo(-.05, .1, .42, -.42); g.stroke(); },
  stella: g => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -TAU / 4 + i * TAU / 10, r = i % 2 ? .36 : .8; g.lineTo(cos(a) * r, sin(a) * r + .05); } g.closePath(); g.fill(); },
  gatto: g => { g.beginPath(); g.moveTo(-.62, -.66); g.lineTo(-.22, -.42); g.lineTo(.22, -.42); g.lineTo(.62, -.66); g.lineTo(.64, .1); g.quadraticCurveTo(.5, .62, 0, .62); g.quadraticCurveTo(-.5, .62, -.64, .1); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,.6)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * .27, -.02, .09, .15, 0, 0, TAU); g.fill(); } g.beginPath(); g.moveTo(-.09, .24); g.lineTo(.09, .24); g.lineTo(0, .35); g.closePath(); g.fill(); },
  corona: g => { g.beginPath(); g.moveTo(-.66, .44); g.lineTo(-.72, -.4); g.lineTo(-.32, -.02); g.lineTo(0, -.62); g.lineTo(.32, -.02); g.lineTo(.72, -.4); g.lineTo(.66, .44); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-.6, .24, 1.2, .1); },
};
export function pedina(g, x, y, r, o) { // o: { a, c, volto, emblema, io, salto 0-1, anello }
  const c = o.c, s = o.salto || 0, k = 1 + s * .28; g.save(); g.translate(x, y); g.fillStyle = 'rgba(25,22,18,.26)'; g.beginPath(); g.ellipse(0, r * (.42 + s * .5), r * 1.02, r * .86, 0, 0, TAU); g.fill(); g.translate(0, -r * s * .7); g.scale(k, k);
  if (o.a !== undefined) { g.save(); g.translate(0, r * .1); g.rotate(o.a); g.fillStyle = o.io ? '#fff' : misto(c, -.35); g.beginPath(); g.moveTo(r * .72, -r * .62); g.lineTo(r * 1.5, 0); g.lineTo(r * .72, r * .62); g.closePath(); g.fill(); g.restore(); }
  g.fillStyle = misto(c, -.38); g.beginPath(); g.arc(0, r * .16, r, 0, TAU); g.fill(); g.fillStyle = o.io ? '#fff' : c; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); const q = r * .86;
  if (o.volto) g.drawImage(o.volto, -q, -q, q * 2, q * 2); else { g.fillStyle = o.io ? c : misto(c, .3); g.beginPath(); g.arc(0, 0, q, 0, TAU); g.fill(); if (o.emblema) { g.save(); g.scale(r * .8, r * .8); g.fillStyle = g.strokeStyle = '#fff'; EMBLEMI[o.emblema](g); g.restore(); } } g.restore();
}
// la piantina: tutto il foglio in piccolo
export class Piantina {
  constructor(T, tinte) { this.T = T; this.tinte = tinte.map(c => c ? [1, 3, 5].map(i => parseInt(c.c.slice(i, i + 2), 16)) : null); this.m = ceil(T.n / 2); this.t = document.createElement('canvas'); this.t.width = this.t.height = this.m; this.g = this.t.getContext('2d'); this.d = this.g.createImageData(this.m, this.m); this.q = 0; }
  // un pezzo di foglio preso da qui e ingrandito: serve finché il riquadro vero non è pronto
  pezzo(g, x, y, l, X, Y, W, H) { g.drawImage(this.t, x / 2, y / 2, l / 2, l / 2, X, Y, W, H); }
  disegna(g, x, y, l, now) { if (now > this.q) { this.q = now + .4; const { T, m, d } = this, D = d.data; for (let b = 0; b < m; b++) for (let a = 0; a < m; a++) { const i = min(T.n - 1, b * 2) * T.n + min(T.n - 1, a * 2), j = (b * m + a) * 4; if (T.muri[i]) { D[j + 3] = 0; continue; } const c = this.tinte[T.chi[i]]; D[j] = c ? c[0] : 246; D[j + 1] = c ? c[1] : 240; D[j + 2] = c ? c[2] : 226; D[j + 3] = 255; } this.g.putImageData(d, 0, 0); } g.drawImage(this.t, x, y, l, l); }
}
