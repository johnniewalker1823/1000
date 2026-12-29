// Le sette tavole da diciotto caselle e i nove pezzi. La sala, le luci e i segni dei tre principi sono quelli di Nigredo.
import { text } from '../../js/util.js';
import { segno, tempio } from '../nigredo/disegno.js';
import { TAVOLE, FIGURA, primo, secondo } from './regole.js';
const { max, min, round } = Math, ROMANI = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
export const LATI = { '1': { n: 'Bianco', c: '#f0e2c4', a: '#fbf1da', b: '#cdb78f', d: '#6f5836', s: '#7a1010' }, '-1': { n: 'Nero', c: '#ff7a66', a: '#4b4552', b: '#1d1a21', d: '#060507', s: '#ff6a52' } };
// ogni tavola ha la luce della sua stella: bianco azzurro, arancio, rosso, oro, azzurro, bianco, viola
const LUCE = [['#9db4c4', '#5d7383'], ['#c08a55', '#7d5230'], ['#b3645a', '#6d322d'], ['#e3b750', '#94691d'], ['#7e9dc4', '#435b80'], ['#b9bcbc', '#6b6f70'], ['#a08cc0', '#5a4a78']];
// il pezzo: la sagoma dice il primo segno (Sale quadrato, Mercurio tondo, Zolfo a punta), accanto c'è il secondo
export function pezzo(g, x, y, w, p, o = {}) {
  const L = LATI[p > 0 ? 1 : -1], f = primo(p), s = secondo(p), h = w * 1.02, sp = w * .13; g.save(); g.globalAlpha *= o.al ?? 1; g.translate(x, y - (o.su || 0));
  const forma = dy => { g.beginPath(); if (f === 0) g.roundRect(-w / 2, -h / 2 + dy + h * .04, w, h * .92, w * .1); else if (f === 1) g.ellipse(0, dy, w * .52, h * .5, 0, 0, 7); else { g.moveTo(0, -h * .62 + dy); g.lineTo(w * .54, h * .02 + dy); g.lineTo(w * .47, h * .46 + dy); g.lineTo(-w * .47, h * .46 + dy); g.lineTo(-w * .54, h * .02 + dy); g.closePath(); } };
  if (o.piu) { g.shadowColor = o.piu; g.shadowBlur = 14; } else { g.shadowColor = '#000b'; g.shadowBlur = 5; g.shadowOffsetY = 2; } forma(sp); g.fillStyle = L.d; g.fill(); g.shadowBlur = 0; g.shadowOffsetY = 0;
  const q = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); q.addColorStop(0, L.a); q.addColorStop(1, L.b); forma(0); g.fillStyle = q; g.fill(); g.strokeStyle = o.piu || (p > 0 ? '#5b4526' : '#8a8394'); g.lineWidth = o.piu ? 2 : 1; g.stroke();
  segno(g, f + 1, -w * .2, h * .06, w * .25, L.s, max(1.5, w * .068)); segno(g, s + 1, w * .25, h * .16, w * .155, L.s, max(1.1, w * .045)); g.restore();
}
export class Sala {
  // in piedi quattro tavole sotto e tre sopra, a serpentina: da Mira si sale a Rigel, che le sta sopra. Di traverso tutte in fila
  misura(W, H, x0, y0, x1, y1) {
    const k = [W, H, x0, y0, x1, y1].join(); if (k === this.k) return; this.k = k; Object.assign(this, { W, H }); const lar = x1 - x0, alt = y1 - y0, or = lar > alt * 1.15; this.or = or; this.T = []; const n = or ? 7 : 4, p = lar / n, R = or ? 1 : 2, h = alt / R, bordo = 20;
    for (let t = 0; t < 7; t++) { const c = or || t < 4 ? t : 7 - t, r = or || t > 3 ? 0 : 1; this.T.push({ t, cx: x0 + p * (c + .5), w: p - 5, y: y0 + r * h + 7, h: h - bordo - 13, bordo }); }
    this.cw = this.T[0].w / 3; this.ch = this.T[0].h / 6; this.u = min(this.cw * .84, this.ch * .8, 46); this.ruota = or ? null : { x: x0 + 2, y: y0 + 7, w: p - 5, h: h - bordo - 13 }; this.sfondo = null;
  }
  punto(t, u, v) { const T = this.T[t]; return [T.cx + (u / 1.5 - 1) * T.w / 2 * (.93 + .07 * v / 6), T.y + v / 6 * T.h]; }
  centro(k) { const i = k % 18; return this.punto(k / 18 | 0, i % 3 + .5, (i / 3 | 0) + .5); }
  casella(x, y) { for (const T of this.T) { const v = (y - T.y) / T.h * 6; if (v < -.25 || v > 6.25) continue; const u = ((x - T.cx) / (T.w / 2 * (.93 + .07 * max(0, min(6, v)) / 6)) + 1) * 1.5; if (u < -.12 || u > 3.12) continue; return T.t * 18 + max(0, min(5, v | 0)) * 3 + max(0, min(2, u | 0)); } return -1; }
  quadro(g, k, m = .05) { const i = k % 18, t = k / 18 | 0, a = i % 3, b = i / 3 | 0; g.beginPath(); [[a + m, b + m], [a + 1 - m, b + m], [a + 1 - m, b + 1 - m], [a + m, b + 1 - m]].forEach((p, j) => g[j ? 'lineTo' : 'moveTo'](...this.punto(t, ...p))); g.closePath(); }
  fondo(z) {
    const { W, H } = this, c = this.sfondo = document.createElement('canvas'); c.width = round(W * z); c.height = round(H * z); const g = c.getContext('2d'); g.scale(z, z); tempio(g, W, H);
    const C = this.T.map(T => [T.cx, T.y + T.h * .5]); for (const [w, col] of [[9, '#000a'], [4, '#7c1218'], [1.5, '#ff6a4a']]) { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); C.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); }
    for (const T of this.T) this.tavola(g, T);
  }
  tavola(g, T) {
    const [a, b] = LUCE[T.t], P = (u, v) => this.punto(T.t, u, v), forma = L => { g.beginPath(); L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.closePath(); }, [xl, yb] = P(0, 6), [xr] = P(3, 6), yf = yb + T.bordo, oro = T.t === 3 || T.t === 6;
    g.save(); g.shadowColor = T.t === 3 ? '#ffb02c' : T.t === 6 ? '#b08cff' : '#000'; g.shadowBlur = oro ? 20 : 12; g.shadowOffsetY = oro ? 0 : 6; forma([P(0, 0), P(3, 0), [xr, yb], [xr - 2, yf], [xl + 2, yf], [xl, yb]]); g.fillStyle = '#0d090b'; g.fill(); g.restore();
    let q = g.createLinearGradient(xl, T.y, xr, yb); q.addColorStop(0, a); q.addColorStop(.5, b); q.addColorStop(1, a); forma([P(0, 0), P(3, 0), P(3, 6), P(0, 6)]); g.fillStyle = q; g.fill();
    for (let i = 0; i < 18; i++) if (((i / 3 | 0) + i % 3) % 2 === 0) { this.quadro(g, T.t * 18 + i, 0); g.fillStyle = '#120c10c4'; g.fill(); }
    g.strokeStyle = '#0009'; g.lineWidth = 1; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(...P(0, i)); g.lineTo(...P(3, i)); if (i < 4) { g.moveTo(...P(i, 0)); g.lineTo(...P(i, 6)); } g.stroke(); }
    g.fillStyle = a; g.fillRect(xl, yb - .5, xr - xl, 1.6); text(g, (T.w > 92 ? ROMANI[T.t] + ' ' : '') + TAVOLE[T.t], T.cx, yb + T.bordo / 2 + 1, 14, T.t === 3 ? '#ffdf8a' : T.t === 6 ? '#dccbff' : '#eadfcb', 'center', 700);
    if (T.t === 3) for (const c of [1, -1]) for (const [k, f] of FIGURA[c]) { const [x, y] = this.centro(k), u = this.u; this.quadro(g, k, .07); g.strokeStyle = LATI[c].c; g.setLineDash([3, 3]); g.lineWidth = 1.5; g.stroke(); g.setLineDash([]); const col = c > 0 ? '#fff3d6' : '#7a0c0a'; segno(g, 1, x - u * .2, y + u * .06, u * .24, col, 1.6); segno(g, f, x + u * .25, y + u * .14, u * .15, col, 1.2); g.globalAlpha = 1; }
  }
}
