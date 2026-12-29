// La sala, le sette tavole e i pezzi. Tutto disegnato qui; le regole stanno in regole.js.
import { text, clamp } from '../../js/util.js';
import { TAVOLE } from './regole.js';
const { sin, cos, abs, min, max, PI, round, hypot } = Math, ROMANI = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
// ogni tavola è fatta del metallo del suo astro: argento, argento vivo, rame, oro, ferro, stagno, piombo
const METALLI = [['#c9ced2', '#8b9298', '#4b5157'], ['#aab9c4', '#6d7f8c', '#38454e'], ['#c98256', '#8f5230', '#4c2916'], ['#f0c65a', '#b3832a', '#5f4212'], ['#8d6f68', '#5c423d', '#2e1f1d'], ['#a3a9a0', '#6c726a', '#3a3f39'], ['#767a86', '#4b4e59', '#26282f']];
export const LATI = { '1': { n: 'Avorio', c: '#f0e2c4', l: '#f8edd6', m: '#cdb78f', d: '#806a48', s: '#8a1212' }, '-1': { n: 'Ferro', c: '#ff6a55', l: '#827c8a', m: '#3f3b46', d: '#121115', s: '#ff4a35' } };
// i segni antichi dei tre principi: sale, mercurio, zolfo
export function segno(g, f, x, y, r, c, w = max(1.5, r * .24)) {
  g.save(); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath();
  if (f === 1) { g.arc(x, y, r * .8, 0, 7); g.moveTo(x - r * .8, y); g.lineTo(x + r * .8, y); }
  else if (f === 2) { g.arc(x, y - r * .15, r * .42, 0, 7); g.moveTo(x + r * .42, y - r * .98); g.arc(x, y - r * .98, r * .42, 0, PI); g.moveTo(x, y + r * .27); g.lineTo(x, y + r); g.moveTo(x - r * .36, y + r * .64); g.lineTo(x + r * .36, y + r * .64); }
  else { g.moveTo(x, y - r); g.lineTo(x + r * .66, y + r * .16); g.lineTo(x - r * .66, y + r * .16); g.closePath(); g.moveTo(x, y + r * .16); g.lineTo(x, y + r); g.moveTo(x - r * .36, y + r * .6); g.lineTo(x + r * .36, y + r * .6); }
  g.stroke(); g.restore();
}
export const segnoSvg = (f, c, px = 22) => `<svg viewBox="-12 -12 24 24" width="${px}" height="${px}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${f === 1 ? '<circle r="8.5"/><path d="M-8.5 0H8.5"/>' : f === 2 ? '<circle cy="-1.5" r="4.3"/><path d="M-4.3 -10a4.3 4.3 0 0 0 8.6 0M0 2.8V10.4M-3.8 6.6H3.8"/>' : '<path d="M0 -10L7 1.8H-7ZM0 1.8V10.4M-3.8 6.2H3.8"/>'}</svg>`;
// un pezzo in piedi: (x, y) è il centro della casella, u la sua misura. Corpo = blocco, spirito = obelisco, anima = piramide accesa
export function pezzo(g, x, y, u, f, chi, o = {}) {
  const L = LATI[chi], F = (P, c) => { g.fillStyle = c; g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](x + p[0] * u, y + p[1] * u)); g.closePath(); g.fill(); }, gr = (a, b, t0, t1) => { const q = g.createLinearGradient(x, y + t0 * u, x, y + t1 * u); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
  g.save(); g.globalAlpha *= o.al ?? 1; if (!o.su) { g.fillStyle = '#0009'; g.beginPath(); g.ellipse(x + u * .1, y + u * .2, u * .5, u * .18, 0, 0, 7); g.fill(); } y -= (o.su || 0); if (o.piu) { g.shadowColor = o.piu; g.shadowBlur = 16; }
  let sy, sr; if (f === 1) { F([[-.4, -.42], [.2, -.42], [.2, .22], [-.4, .22]], gr(L.l, L.m, -.42, .22)); g.shadowBlur = 0; F([[.2, -.42], [.42, -.56], [.42, .06], [.2, .22]], L.d); F([[-.4, -.42], [-.18, -.56], [.42, -.56], [.2, -.42]], chi > 0 ? '#fffaf0' : '#8a8492'); sy = -.1; sr = .25; x -= u * .1; }
  else if (f === 2) { F([[-.3, .2], [.08, .24], [.02, -.96], [-.2, -.94]], gr(L.l, L.m, -.95, .2)); g.shadowBlur = 0; F([[.08, .24], [.32, .1], [.18, -.98], [.02, -.96]], L.d); F([[-.2, -.94], [.02, -1.26], [.02, -.96]], chi > 0 ? '#fffaf0' : '#8a8492'); F([[.02, -.96], [.02, -1.26], [.18, -.98]], L.m); sy = -.3; sr = .25; x -= u * .1; }
  else { F([[-.48, .18], [.12, .26], [0, -.86]], gr(L.l, L.m, -.86, .2)); g.shadowBlur = 0; F([[.12, .26], [.46, .04], [0, -.86]], L.d); g.strokeStyle = chi > 0 ? '#c8452e' : '#ff5a3c'; g.lineWidth = max(1, u * .045); g.beginPath(); g.moveTo(x + .12 * u, y + .24 * u); g.lineTo(x, y - .84 * u); g.stroke(); sy = -.08; sr = .23; x -= u * .11; }
  if (chi < 0) { g.shadowColor = '#ff2a15'; g.shadowBlur = 5; } segno(g, f, x, y + sy * u, sr * u, L.s); g.restore();
}
// i segni tradizionali dei sette astri, da Luna a Saturno
export function astro(g, t, x, y, r, c, w = max(1.4, r * .2)) {
  g.save(); g.translate(x, y); g.scale(r, r); g.strokeStyle = g.fillStyle = c; g.lineWidth = w / r; g.lineCap = g.lineJoin = 'round'; g.beginPath(); const L = (...P) => P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)), O = (a, b, q) => { g.moveTo(a + q, b); g.arc(a, b, q, 0, 7); };
  if (t === 0) { g.arc(-.1, 0, .9, -1.9, 1.9); g.moveTo(-.4, -.85); g.bezierCurveTo(.35, -.5, .35, .5, -.4, .85); }
  if (t === 1) { O(0, -.12, .42); g.moveTo(.42, -.96); g.arc(0, -.96, .42, 0, PI); L([0, .3], [0, 1]); L([-.36, .65], [.36, .65]); }
  if (t === 2) { O(0, -.42, .52); L([0, .1], [0, 1]); L([-.4, .56], [.4, .56]); }
  if (t === 3) { O(0, 0, .85); O(0, 0, .1); }
  if (t === 4) { O(-.2, .25, .6); L([.24, -.2], [.85, -.82]); L([.4, -.85], [.88, -.85], [.88, -.38]); }
  if (t === 5) { g.moveTo(-.7, -.55); g.bezierCurveTo(-.5, -1.1, .3, -1, .05, -.3); g.quadraticCurveTo(-.15, .2, -.75, .4); g.lineTo(.8, .4); L([.4, -.75], [.4, .98]); }
  if (t === 6) { L([-.35, -1], [-.35, .55]); L([-.72, -.68], [.1, -.68]); g.moveTo(-.35, -.05); g.bezierCurveTo(.1, -.5, .75, -.25, .45, .35); g.quadraticCurveTo(.15, .75, .3, .95); g.quadraticCurveTo(.45, 1.05, .6, .85); }
  g.stroke(); g.restore();
}
function braciere(g, x, y, h) {
  const q = g.createRadialGradient(x, y - h, 2, x, y - h, h * 1.5); q.addColorStop(0, '#ff9a3a88'); q.addColorStop(1, '#ff4a1000'); g.fillStyle = q; g.fillRect(x - h * 1.5, y - h * 2.5, h * 3, h * 3); g.fillStyle = '#17100f'; g.beginPath(); g.moveTo(x - h * .34, y - h * .86); g.lineTo(x + h * .34, y - h * .86); g.lineTo(x + h * .1, y - h * .62); g.lineTo(x + h * .2, y); g.lineTo(x - h * .2, y); g.lineTo(x - h * .1, y - h * .62); g.closePath(); g.fill();
  for (const [k, c] of [[1, '#e0371a'], [.68, '#ff8a26'], [.38, '#ffe28a']]) { g.fillStyle = c; g.beginPath(); g.moveTo(x - h * .28 * k, y - h * .86); g.bezierCurveTo(x - h * .4 * k, y - h * (.86 + .34 * k), x - h * .04 * k, y - h * (.86 + .36 * k), x + h * .02, y - h * (.86 + .85 * k)); g.bezierCurveTo(x + h * .1 * k, y - h * (.86 + .45 * k), x + h * .4 * k, y - h * (.86 + .32 * k), x + h * .28 * k, y - h * .86); g.closePath(); g.fill(); }
}
// la sala: pietra nera squadrata, tende, candele, fuoco, stelle. I soli segni sono quelli degli astri, incisi
export function tempio(g, W, H, segni) {
  const lato = W > H; let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#07060a'); q.addColorStop(.6, '#2a080c'); q.addColorStop(1, '#0a0506'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  // la volta: stelle deboli, sempre le stesse
  for (let i = 0; i < 150; i++) { const a = abs(sin(i * 12.9898) * 43758.5453) % 1, b = abs(sin(i * 78.233) * 12543.123) % 1, c = abs(sin(i * 39.42) * 9871.7) % 1; g.fillStyle = `rgba(255,226,190,${.12 + c * .5})`; g.beginPath(); g.arc(a * W, b * b * H * .5, .5 + c * 1.1, 0, 7); g.fill(); }
  // gradoni e facciata in fondo
  const fy = H * (lato ? .84 : .7), fw = min(W * .74, H * .72), fh = H * (lato ? .6 : .36); g.fillStyle = '#120c0f'; g.fillRect(W / 2 - fw / 2, fy - fh, fw, fh); g.fillStyle = '#1e1519'; g.fillRect(W / 2 - fw / 2 - 8, fy - fh - 10, fw + 16, 12); g.fillRect(W / 2 - fw / 2 - 3, fy - fh + 14, fw + 6, 4); for (let i = 0; i < 9; i++) { const x = W / 2 - fw / 2 + (i + .5) * fw / 9; q = g.createLinearGradient(x - fw * .03, 0, x + fw * .03, 0); q.addColorStop(0, '#3a2a2d'); q.addColorStop(.4, '#221619'); q.addColorStop(1, '#060405'); g.fillStyle = q; g.fillRect(x - fw * .03, fy - fh + 20, fw * .06, fh - 20); }
  // la porta in fondo e, sull'architrave, i sette astri
  const ir = min(W, H) * .17, dw = fw * .15, dh = fh * .7; q = g.createRadialGradient(W / 2, fy - dh * .4, 4, W / 2, fy - dh * .4, ir * 3); q.addColorStop(0, '#ff4a2488'); q.addColorStop(1, '#ff3b1c00'); g.fillStyle = q; g.fillRect(W / 2 - ir * 3, fy - dh * .4 - ir * 3, ir * 6, ir * 6); g.fillStyle = '#050304'; g.fillRect(W / 2 - dw * .72, fy - dh * 1.05, dw * 1.44, dh * 1.05); q = g.createLinearGradient(0, fy - dh, 0, fy); q.addColorStop(0, '#6e0d12'); q.addColorStop(1, '#ffb45a'); g.fillStyle = q; g.fillRect(W / 2 - dw / 2, fy - dh, dw, dh);
  if (segni) for (let i = 0; i < 7; i++) astro(g, i, W / 2 + (i - 3) * min(fw / 7.6, W * .066), fy - fh - 26, min(11, fw / 26, W * .022), i === 3 ? '#ffce58' : '#a4543f');
  for (let i = 0; i < 7; i++) { const y = fy + i * i * (H - fy) / 42; g.fillStyle = i % 2 ? '#1a1013' : '#120b0d'; g.fillRect(0, y, W, H - y); g.fillStyle = '#4a2226'; g.fillRect(0, y, W, 1.2); }
  // pilastri e stendardi ai lati
  const P = lato ? [.02, .16, .62, .76, .98] : [.0, .2, .8, 1], pw = lato ? W * .035 : W * .07; for (const f of P) { const x = f * W; q = g.createLinearGradient(x - pw, 0, x + pw, 0); q.addColorStop(0, '#0a0708'); q.addColorStop(.3, '#3a2b2f'); q.addColorStop(.36, '#1a1215'); q.addColorStop(1, '#050304'); g.fillStyle = q; g.fillRect(x - pw, 0, pw * 2, H * .94); g.fillStyle = '#241a1d'; g.fillRect(x - pw * 1.3, H * .92, pw * 2.6, H * .08); }
  // tende pesanti ai due lati, con le pieghe
  for (const s of [-1, 1]) { const lar = lato ? W * .1 : W * .17, X = s < 0 ? 0 : W; for (let i = 5; i >= 0; i--) { const a = X - s * lar * (i / 6), b = X - s * lar * ((i + 1.15) / 6); q = g.createLinearGradient(a, 0, b, 0); q.addColorStop(0, '#2a0508'); q.addColorStop(.45, i % 2 ? '#6d0e14' : '#7f1219'); q.addColorStop(1, '#1b0305'); g.fillStyle = q; g.beginPath(); g.moveTo(a, 0); g.lineTo(b, 0); g.quadraticCurveTo(b + s * lar * .1, H * .5, b - s * lar * .05 * sin(i * 2), H * .96); g.lineTo(a, H * .97); g.closePath(); g.fill(); } }
  // fumo basso e candele di altezze diverse
  for (let i = 0; i < 9; i++) { const x = (i + .5) / 9 * W, y = H * (.8 + .06 * sin(i * 2.3)), R = min(W, H) * .34; q = g.createRadialGradient(x, y, 2, x, y, R); q.addColorStop(0, '#b9a0a014'); q.addColorStop(1, '#b9a0a000'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
  const can = (x, y, h) => { const w = h * .24; q = g.createRadialGradient(x, y - h * 1.2, 1, x, y - h * 1.2, h * 2); q.addColorStop(0, '#ffab4a66'); q.addColorStop(1, '#ff7a2000'); g.fillStyle = q; g.fillRect(x - h * 2, y - h * 3.2, h * 4, h * 4); q = g.createLinearGradient(x - w, 0, x + w, 0); q.addColorStop(0, '#1b1213'); q.addColorStop(.4, '#4a3532'); q.addColorStop(1, '#0d0809'); g.fillStyle = q; g.beginPath(); g.roundRect(x - w, y - h, w * 2, h, [w * .5, w * .5, 0, 0]); g.fill(); g.fillStyle = '#ff9a3a'; g.beginPath(); g.moveTo(x, y - h * 1.62); g.quadraticCurveTo(x + w * .9, y - h * 1.12, x, y - h * 1.02); g.quadraticCurveTo(x - w * .9, y - h * 1.12, x, y - h * 1.62); g.fill(); g.fillStyle = '#fff0b8'; g.beginPath(); g.ellipse(x, y - h * 1.14, w * .22, h * .11, 0, 0, 7); g.fill(); }; const hc = min(W, H) * .06; for (const [f, a, y] of [[.23, 1.3, .9], [.29, .8, .92], [.335, 1.05, .88], [.665, .9, .88], [.72, 1.35, .91], [.775, .75, .925]]) can(f * W, H * y, hc * a);
  for (const f of lato ? [.05, .125, .2, .655] : [.24, .38, .62, .76]) braciere(g, f * W, H * .97, H * (lato ? .22 : .1));
  q = g.createRadialGradient(W / 2, H * .5, min(W, H) * .3, W / 2, H * .5, max(W, H) * .72); q.addColorStop(0, '#0000'); q.addColorStop(1, '#000a'); g.fillStyle = q; g.fillRect(0, 0, W, H);
}
export class Sala {
  // spazio delle tavole: x0..x1, y0..y1. In piedi le tavole sono 2-3-2, di traverso a zigzag; la linea rossa dice in che ordine si sale
  misura(W, H, x0, y0, x1, y1) {
    const k = [W, H, x0, y0, x1, y1].join(); if (k === this.k) return; this.k = k; Object.assign(this, { W, H }); const lar = x1 - x0, alt = y1 - y0, or = lar > alt * 1.15; this.T = [];
    for (let t = 0; t < 7; t++) { let cx, cy, w, h; if (or) { const p = lar / 8; w = p * 2 - 12; h = alt / 2; cx = x0 + p * (t + 1); cy = y0 + (t % 2 ? .5 : 1.5) * h; } else { h = alt / 3; w = min(lar / 3 - 5, h * 1.25); const [c, r] = [[-.56, 2], [.56, 2], [1, 1], [0, 1], [-1, 1], [-.56, 0], [.56, 0]][t]; cx = (x0 + x1) / 2 + c * lar / 3; cy = y0 + (r + .5) * h; } const bordo = 19, testa = min(24, h * .16); this.T.push({ t, cx, w, y: cy - h / 2 + testa, h: h - bordo - testa - 5, bordo }); }
    this.u = min(this.T[0].w / 3 * .98, this.T[0].h / 3 * 1.12, 58); this.sfondo = null;
  }
  punto(t, u, v) { const T = this.T[t], hw = T.w / 2 * (.87 + .13 * v / 3); return [T.cx + (u / 1.5 - 1) * hw, T.y + v / 3 * T.h]; }
  centro(k) { const i = k % 9; return this.punto(k / 9 | 0, i % 3 + .5, (i / 3 | 0) + .56); }
  casella(x, y) { let b = 1e9, r = -1; for (let k = 0; k < 63; k++) { const [X, Y] = this.centro(k), T = this.T[k / 9 | 0], dx = (x - X) / (T.w / 3), dy = (y - Y + this.u * .12) / (T.h / 3), d = dx * dx + dy * dy; if (d < b) { b = d; r = k; } } return b < .75 ? r : -1; }
  quadro(g, k, m = .06) { const i = k % 9, t = k / 9 | 0, a = i % 3, b = i / 3 | 0; g.beginPath(); [[a + m, b + m], [a + 1 - m, b + m], [a + 1 - m, b + 1 - m], [a + m, b + 1 - m]].forEach((p, j) => g[j ? 'lineTo' : 'moveTo'](...this.punto(t, ...p))); g.closePath(); }
  fondo(z) { // la sala: pilastri neri, fasci di luce, drappi rossi
    const { W, H } = this, c = this.sfondo = document.createElement('canvas'); c.width = round(W * z); c.height = round(H * z); const g = c.getContext('2d'); g.scale(z, z);     tempio(g, W, H);
    // la scala: da una tavola alla seguente
    const C = this.T.map(T => [T.cx, T.y + T.h * .55]); for (const [w, col] of [[9, '#000a'], [4, '#7c1218'], [1.5, '#ff6a4a']]) { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); C.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); }
    for (const T of this.T) this.tavola(g, T);
  }
  tavola(g, T) {
    const [a, b, d] = METALLI[T.t], P = (u, v) => this.punto(T.t, u, v), forma = L => { g.beginPath(); L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.closePath(); }, [xl, yb] = P(0, 3), [xr] = P(3, 3), yf = yb + T.bordo;
    g.save(); g.shadowColor = T.t === 3 ? '#ffb02c' : '#000'; g.shadowBlur = T.t === 3 ? 22 : 14; g.shadowOffsetY = T.t === 3 ? 0 : 7; forma([P(0, 0), P(3, 0), [xr, yb], [xr - 3, yf], [xl + 3, yf], [xl, yb]]); g.fillStyle = d; g.fill(); g.restore();
    let q = g.createLinearGradient(xl, T.y, xr, yb); q.addColorStop(0, b); q.addColorStop(.42, a); q.addColorStop(.6, b); q.addColorStop(1, a); forma([P(0, 0), P(3, 0), P(3, 3), P(0, 3)]); g.fillStyle = q; g.fill(); g.fillStyle = '#0003'; g.fill();
    for (let i = 0; i < 9; i++) if (i % 2) { this.quadro(g, T.t * 9 + i, 0); g.fillStyle = '#00000038'; g.fill(); } g.strokeStyle = '#0007'; g.lineWidth = 1.4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(...P(i, 0)); g.lineTo(...P(i, 3)); g.moveTo(...P(0, i)); g.lineTo(...P(3, i)); g.stroke(); }
    q = g.createLinearGradient(0, yb, 0, yf); q.addColorStop(0, d); q.addColorStop(1, '#0a0708'); g.fillStyle = q; forma([[xl, yb], [xr, yb], [xr - 3, yf], [xl + 3, yf]]); g.fill(); g.fillStyle = a; g.fillRect(xl, yb - 1, xr - xl, 1.6); text(g, `${ROMANI[T.t]} ${TAVOLE[T.t]}`, T.cx - (T.w > 104 ? 7 : 0), yb + T.bordo / 2 + 1, 14, T.t === 3 ? '#ffdf8a' : '#eadfcb', 'center', 700); if (T.w > 104) astro(g, T.t, xr - 13, yb + T.bordo / 2 + .5, 6, T.t === 3 ? '#ffce58' : '#cdbda4', 1.4);
  }
}
