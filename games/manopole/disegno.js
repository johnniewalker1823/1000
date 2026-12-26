// I disegni dello strumento: pomelli, oscilloscopio, confronto fra due suoni.
import { P, MODULI, scritto } from './suono.js';
import { ondaDis, spettroDis, volumeDis } from './modello.js';
const { sin, cos, PI, max, min, abs } = Math, A0 = PI * .75, A1 = PI * 2.25;
export const TUO = '#ff8a6a', SUO = '#5fe0b0', ORA = '#ffc233';
// segni piccoli: forme d'onda, tipi di filtro, che cosa ondeggia
export function segno(g, k, x, y, s, col) {
  g.save(); g.translate(x, y); g.strokeStyle = col; g.lineWidth = max(1.4, s * .13); g.lineJoin = g.lineCap = 'round'; g.beginPath(); const L = { tri: [[-1, 0], [-.5, -.8], [.5, .8], [1, 0]], saw: [[-1, .7], [0, -.7], [0, .7], [1, -.7], [1, .7]], pulse: [[-1, .7], [-1, -.7], [0, -.7], [0, .7], [1, .7], [1, -.7]], lowpass: [[-1, -.5], [.1, -.5], [.8, .8]], highpass: [[1, -.5], [-.1, -.5], [-.8, .8]], bandpass: [[-1, .8], [-.35, -.6], [.35, -.6], [1, .8]], volume: [[-1, .7], [1, .7], [1, -.8], [-1, .7]], filtro: [[-1, -.5], [0, -.5], [.6, .8]] }[k];
  if (L) L.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a * s / 2, b * s / 2)); else for (let i = 0; i <= 16; i++) { const t = i / 8 - 1; g[i ? 'lineTo' : 'moveTo'](t * s / 2, -sin(t * PI) * s * .36); } g.stroke(); if (k === 'filtro') { g.beginPath(); g.moveTo(s * .3, -s * .3); g.lineTo(s * .5, -s * .3); g.stroke(); } g.restore();
}
// pomello: i = scatto, S = scatti possibili, segna = scatto giusto da mostrare
export function pomello(g, w, h, k, i, S, { spenta = 0, segna = null, preso = 0 } = {}) {
  const x = w / 2, y = h / 2 + h * .03, R = min(w, h) / 2, r = R * .64, col = MODULI[P[k].m][1], n = S.length, an = j => n < 2 ? PI * 1.5 : A0 + (A1 - A0) * max(0, S.indexOf(j)) / (n - 1), a = an(i), gl = P[k].sc && n <= 4 && k !== 'int2' && k !== 'fmr'; g.globalAlpha = spenta ? .5 : 1;
  // corona accesa e tacche
  g.lineCap = 'round'; g.lineWidth = max(2.5, R * .07); g.strokeStyle = 'rgba(255,240,210,.13)'; if (!gl) { g.beginPath(); g.arc(x, y, R * .83, A0, A1); g.stroke(); g.strokeStyle = col; g.beginPath(); g.arc(x, y, R * .83, A0, a); if (a > A0 + .01) g.stroke(); }
  for (const j of S) { const t = an(j), on = j === i; if (gl) segno(g, P[k].V[j], x + cos(t) * R * .86, y + sin(t) * R * .86, R * .3, on ? col : 'rgba(246,236,214,.5)'); else { g.fillStyle = on ? col : 'rgba(246,236,214,.55)'; g.beginPath(); g.arc(x + cos(t) * R * .96, y + sin(t) * R * .96, on ? R * .045 : R * .028, 0, 7); g.fill(); } }
  if (segna !== null) { const t = an(segna); g.fillStyle = SUO; g.strokeStyle = '#0a1c1d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + cos(t) * R * .7, y + sin(t) * R * .7); g.lineTo(x + cos(t + .16) * R * .99, y + sin(t + .16) * R * .99); g.lineTo(x + cos(t - .16) * R * .99, y + sin(t - .16) * R * .99); g.closePath(); g.fill(); g.stroke(); }
  // ombra, gonna zigrinata, cappello
  g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(x, y + r * .16, r * 1.04, r * 1.02, 0, 0, 7); g.fill(); const s = g.createLinearGradient(x - r, y - r, x + r, y + r); s.addColorStop(0, preso ? '#6a625a' : '#57504a'); s.addColorStop(.5, '#2b2724'); s.addColorStop(1, '#14110f'); g.fillStyle = s; g.beginPath(); for (let j = 0; j < 72; j++) { const t = a + j / 72 * 2 * PI, q = r * (j % 3 ? 1 : .955); g[j ? 'lineTo' : 'moveTo'](x + cos(t) * q, y + sin(t) * q); } g.closePath(); g.fill();
  const c = g.createRadialGradient(x - r * .3, y - r * .38, r * .05, x, y, r * .82); c.addColorStop(0, '#8d857b'); c.addColorStop(.35, '#4a443f'); c.addColorStop(1, '#262220'); g.fillStyle = c; g.beginPath(); g.arc(x, y, r * .76, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; g.stroke();
  g.strokeStyle = '#fff4dc'; g.lineWidth = max(3, r * .13); g.beginPath(); g.moveTo(x + cos(a) * r * .34, y + sin(a) * r * .34); g.lineTo(x + cos(a) * r * .9, y + sin(a) * r * .9); g.stroke(); g.globalAlpha = 1;
}
// vetro dell'oscilloscopio con la griglia
function vetro(g, x, y, w, h, t, col = 'rgba(160,220,200,.75)') { const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, '#0b1f1c'); q.addColorStop(1, '#071412'); g.fillStyle = q; g.beginPath(); g.roundRect(x, y, w, h, 7); g.fill(); g.strokeStyle = 'rgba(120,200,180,.13)'; g.lineWidth = 1; g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(x + 2, y + h * i / 4); g.lineTo(x + w - 2, y + h * i / 4); } for (let i = 1; i < 6; i++) { g.moveTo(x + w * i / 6, y + 2); g.lineTo(x + w * i / 6, y + h - 2); } g.stroke(); if (t) { g.fillStyle = col; g.font = '700 14px Body, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(t, x + 7, y + 5); } }
const linea = (g, Y, x, y, w, h, col, sp = 2.2) => { g.strokeStyle = col; g.lineWidth = sp; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < Y.length; i++) g[i ? 'lineTo' : 'moveTo'](x + 4 + (w - 8) * i / (Y.length - 1), y + h / 2 - Y[i] * h * .42); g.stroke(); };
const colline = (g, Y, x, y, w, h, col, pieno) => { const Z = Array.from(Y, (v, i) => max(v, (Y[i - 1] || 0) * .55, (Y[i + 1] || 0) * .55)); g.beginPath(); g.moveTo(x + 4, y + h - 3); Z.forEach((v, i) => g.lineTo(x + 4 + (w - 8) * i / (Z.length - 1), y + h - 3 - v * (h - 24))); g.lineTo(x + w - 4, y + h - 3); if (pieno) { g.globalAlpha = .28; g.fillStyle = col; g.fill(); g.globalAlpha = 1; } g.strokeStyle = col; g.lineWidth = 2; g.stroke(); };
const vol = (g, Y, x, y, w, h, col) => { g.strokeStyle = col; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); Y.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](x + 4 + (w - 8) * i / (Y.length - 1), y + h - 4 - v * (h - 28))); g.stroke(); };
// dal vivo: a sinistra l'onda, a destra le frequenze. an = analizzatore acceso, p = suono fermo da disegnare
export class Vista {
  constructor() { this.K = {}; }
  calc(p, F) { const k = JSON.stringify([p, F.n[0]]); if (this.k !== k) { this.k = k; this.o = ondaDis(p, F); this.s = spettroDis(p, F); } return this; }
  viva(g, w, h, an, p, F, SR = 48000) {
    const m = w * .5 - 3; vetro(g, 0, 0, m, h, 'Onda'); vetro(g, m + 6, 0, w - m - 6, h, 'Frequenze'); if (!an) { this.calc(p, F); linea(g, this.o, 0, 14, m, h - 16, 'rgba(255,194,51,.5)'); colline(g, this.s, m + 6, 0, w - m - 6, h, 'rgba(255,194,51,.6)', 1); return; }
    const n = an.fftSize, D = this.D ??= new Float32Array(n), B = this.B ??= new Uint8Array(an.frequencyBinCount); an.getFloatTimeDomainData(D); an.getByteFrequencyData(B); let z = 0, pk = .02; for (let i = 0; i < n; i++) pk = max(pk, abs(D[i])); for (let i = 1; i < n / 2; i++) if (D[i - 1] < 0 && D[i] >= 0) { z = i; break; } this.pk = max(pk, (this.pk || .1) * .97); const L = Math.floor(n / 2), Y = []; for (let i = 0; i < 180; i++) Y.push(D[z + Math.floor(i / 180 * L)] / this.pk); linea(g, Y, 0, 14, m, h - 16, ORA);
    const Z = []; for (let i = 0; i < 80; i++) { const f = 30 * (16000 / 30) ** (i / 79), f2 = 30 * (16000 / 30) ** ((i + 1) / 79); let q = 0; for (let j = Math.floor(f / SR * n); j <= Math.min(B.length - 1, Math.max(Math.floor(f / SR * n), Math.floor(f2 / SR * n))); j++) q = max(q, B[j]); Z.push(q / 255); } colline(g, Z, m + 6, 0, w - m - 6, h, ORA, 1);
  }
  // l'originale non si vede: solo un orecchio che ascolta
  orecchio(g, w, h, now, quota, scritta) {
    vetro(g, 0, 0, w, h); const s = min(h * .62, 64), x = w * .5, y = h * .5; if (quota !== null) for (let i = 0; i < 3; i++) { const q = (now * .8 + i / 3) % 1; g.strokeStyle = `rgba(95,224,176,${.5 * (1 - q)})`; g.lineWidth = 2; for (const v of [-1, 1]) { g.beginPath(); g.arc(x, y, s * .6 + q * w * .32, v > 0 ? -.45 : PI - .45, v > 0 ? .45 : PI + .45); g.stroke(); } }
    g.save(); g.translate(x, y); g.scale(s / 60, s / 60); g.strokeStyle = quota === null ? 'rgba(169,192,182,.7)' : SUO; g.lineWidth = 4.5; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-14, -6); g.bezierCurveTo(-15, -34, 20, -34, 18, -8); g.bezierCurveTo(17, 6, 6, 8, 5, 18); g.bezierCurveTo(3, 30, -12, 29, -12, 17); g.stroke(); g.beginPath(); g.moveTo(-5, -6); g.bezierCurveTo(-5, -19, 9, -19, 8, -7); g.bezierCurveTo(7, 0, -1, 0, 0, 8); g.stroke(); g.restore(); if (quota !== null) { g.fillStyle = SUO; g.fillRect(5, h - 6, (w - 10) * min(1, max(0, quota)), 3); } if (scritta) { g.fillStyle = '#a9c0b6'; g.font = '700 14px Body, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(scritta, 8, 6); }
  }
  // confronto: A = giusto (o prima), B = il tuo (o dopo)
  confronto(g, w, h, A, B, F) {
    const k = JSON.stringify([A, B, F.n[0]]); if (this.ck !== k) { this.ck = k; this.c = [A, B].map(p => [ondaDis(p, F, 200), spettroDis(p, F, 80), volumeDis(p, F, 110)]); } const u = (h - 12) / 3, coric = w > h * 2.2, C = coric ? [0, 1, 2].map(i => [i * (w + 6) / 3, 0, (w - 12) / 3, h]) : [0, 1, 2].map(i => [0, i * (u + 6), w, u]); ['Onda', 'Frequenze', 'Volume nel tempo'].forEach((t, i) => { const [x, y, a, b] = C[i]; vetro(g, x, y, a, b, t); for (const j of [0, 1]) { const Y = this.c[j][i], col = j ? TUO : SUO; if (i === 0) linea(g, Y, x, y + 16, a, b - 18, col, j ? 2 : 3.4); else if (i === 1) colline(g, Y, x, y, a, b, col, !j); else vol(g, Y, x, y, a, b, col); } });
  }
}
// figurine per l'elenco dei suoni: la sua onda e il suo volume nel tempo, su una targhetta
export function targhetta(g, w, h, p, F, K) { const o = K.o ??= ondaDis(p, F, 120, .3), v = K.v ??= volumeDis(p, F, 60); vetro(g, 0, 0, w, h); g.beginPath(); v.forEach((a, i) => g.lineTo(3 + (w - 6) * i / 59, h / 2 - a * h * .4)); [...v].reverse().forEach((a, i) => g.lineTo(3 + (w - 6) * (59 - i) / 59, h / 2 + a * h * .4)); g.fillStyle = 'rgba(255,194,51,.22)'; g.fill(); linea(g, Array.from(o, (y, i) => y * v[Math.floor(i / 2)] * .9), 0, 0, w, h, ORA, 1.8); }
export { scritto };
