// Tutto quello che si vede nel vetrino: acqua, alghe, corpi spinosi e corpi vivi con la pelle che si deforma. Nessuna regola qui.
import { TAU, rng } from '../../js/util.js';
import { misto } from '../lembi/volti.js';
export { misto };
const { cos, sin, hypot, PI, min, max, abs, sqrt, floor, round, exp, atan2, asin } = Math;
export const INCHIOSTRO = '#123236', TAVOLO = '#1b2f36';
const tela = (w, h = w) => { const t = document.createElement('canvas'); t.width = w; t.height = h; return [t, t.getContext('2d')]; };
const rgba = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const tondo = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); };
// ---------- l'acqua vista al microscopio: chiara, con filamenti e granelli; si ripete senza che si veda il bordo
export function acqua(g) {
  const L = 512, [t, c] = tela(L), r = rng(11); c.fillStyle = '#d3ebe4'; c.fillRect(0, 0, L, L); const giro = (x, y, m, f) => { for (const a of [-L, 0, L]) for (const b of [-L, 0, L]) if (x + a > -m && x + a < L + m && y + b > -m && y + b < L + m) { c.save(); c.translate(x + a, y + b); f(); c.restore(); } };
  for (let i = 0; i < 22; i++) { const R = 50 + r() * 100, k = r(), col = ['255,255,240', '150,208,196', '178,216,226'][r.int(0, 2)]; giro(r() * L, r() * L, R, () => { const q = c.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, `rgba(${col},${.22 + k * .2})`); q.addColorStop(1, `rgba(${col},0)`); c.fillStyle = q; c.fillRect(-R, -R, 2 * R, 2 * R); }); }
  c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = r() * TAU, l = 30 + r() * 50, k = (r() - .5) * 60, w = 1.4 + r() * 2; giro(r() * L, r() * L, 100, () => { c.rotate(a); c.strokeStyle = 'rgba(66,128,120,.16)'; c.lineWidth = w; c.beginPath(); c.moveTo(-l, 0); c.bezierCurveTo(-l / 3, k, l / 3, -k, l, 0); c.stroke(); }); }
  for (let i = 0; i < 60; i++) { const R = .8 + r() * 2.2, s = r(); giro(r() * L, r() * L, 8, () => { tondo(c, 0, 0, R); if (s < .4) { c.strokeStyle = 'rgba(50,110,106,.3)'; c.lineWidth = 1; c.stroke(); } else { c.fillStyle = 'rgba(60,120,110,.2)'; c.fill(); } }); } return g.createPattern(t, 'repeat');
}
// macchie fuori fuoco: stanno più in basso, e scorrono più piano
export function sfocati() { return ['#6fb79b', '#8fbfd0', '#c9c583'].map(col => { const [t, c] = tela(128), q = c.createRadialGradient(64, 64, 10, 64, 64, 62); q.addColorStop(0, rgba(col, .3)); q.addColorStop(.7, rgba(col, .2)); q.addColorStop(.86, rgba(col, .26)); q.addColorStop(1, rgba(col, 0)); c.fillStyle = q; c.fillRect(0, 0, 128, 128); return t; }); }
// l'oculare: ombra morbida ai bordi dello schermo
export function oculare(W, H) { const [t, c] = tela(max(2, round(W / 4)), max(2, round(H / 4))), w = t.width, h = t.height; c.save(); c.translate(w / 2, h / 2); c.scale(w / 2, h / 2); const q = c.createRadialGradient(0, 0, .72, 0, 0, 1.42); q.addColorStop(0, 'rgba(14,44,50,0)'); q.addColorStop(1, 'rgba(14,44,50,.42)'); c.fillStyle = q; c.fillRect(-1, -1, 2, 2); c.restore(); return t; }
// ---------- alghe e semi: sette figure, ognuna già girata in sei modi
const ALGHE = [
  c => { tondo(c, 0, 0, 13); c.fillStyle = '#57a838'; c.fill(); c.strokeStyle = '#2f6d22'; c.lineWidth = 2.4; c.stroke(); for (const [x, y] of [[-5, -3], [5, -4], [0, 5]]) { tondo(c, x, y, 3.6); c.fillStyle = '#2f7d2a'; c.fill(); } tondo(c, -5, -7, 2.4); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); },
  c => { c.beginPath(); c.moveTo(-20, 0); c.quadraticCurveTo(0, -15, 20, 0); c.quadraticCurveTo(0, 15, -20, 0); c.fillStyle = '#d99a2b'; c.fill(); c.strokeStyle = '#8a5512'; c.lineWidth = 2.4; c.stroke(); c.lineWidth = 1.5; for (let x = -11; x <= 11; x += 5.5) { c.beginPath(); c.moveTo(x, -5); c.lineTo(x, 5); c.stroke(); } c.beginPath(); c.moveTo(-15, 0); c.lineTo(15, 0); c.stroke(); },
  c => { c.beginPath(); c.arc(0, 9, 19, PI * 1.12, PI * 1.88); c.arc(0, 15, 18, PI * 1.8, PI * 1.2, true); c.closePath(); c.fillStyle = '#7cc142'; c.fill(); c.strokeStyle = '#3c7a1f'; c.lineWidth = 2.4; c.stroke(); tondo(c, 0, -6, 2.4); c.fillStyle = '#3c7a1f'; c.fill(); },
  c => { c.beginPath(); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU - PI / 2, b = a + PI / 3; c[i ? 'quadraticCurveTo' : 'moveTo'](...(i ? [cos(a - PI / 3) * 3, sin(a - PI / 3) * 3, cos(a) * 17, sin(a) * 17] : [cos(a) * 17, sin(a) * 17])); if (i === 2) c.quadraticCurveTo(cos(b) * 3, sin(b) * 3, 0, -17); } c.fillStyle = '#e6bf45'; c.fill(); c.strokeStyle = '#94701a'; c.lineWidth = 2.6; c.lineJoin = 'round'; c.stroke(); tondo(c, 0, 0, 3); c.fillStyle = '#94701a'; c.fill(); },
  c => { for (const [x, y] of [[-12, 4], [0, -3], [12, 3]]) { tondo(c, x, y, 7.4); c.fillStyle = '#2fa9a0'; c.fill(); c.strokeStyle = '#13635f'; c.lineWidth = 2.2; c.stroke(); tondo(c, x - 2, y - 3, 1.8); c.fillStyle = 'rgba(255,255,255,.8)'; c.fill(); } },
  c => { c.beginPath(); c.ellipse(0, 0, 15, 10, 0, 0, TAU); c.fillStyle = '#e88aa0'; c.fill(); c.strokeStyle = '#9d3f5c'; c.lineWidth = 2.4; c.stroke(); tondo(c, 4, 1, 3.8); c.fillStyle = '#b04c6c'; c.fill(); tondo(c, -6, -3, 2.4); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); },
  c => { tondo(c, 0, 0, 11); c.fillStyle = '#f2694a'; c.fill(); c.strokeStyle = '#96271a'; c.lineWidth = 2.6; c.stroke(); tondo(c, -3, -4, 3); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill(); },
];
export function alghe() { return ALGHE.map(f => Array.from({ length: 6 }, (_, i) => { const [t, c] = tela(44); c.translate(22, 22); c.rotate(i / 6 * TAU + .3); f(c); return t; })); }
// ---------- corpo spinoso: guscio di vetro bucherellato e aculei. Le punte arrivano dove comincia davvero
export function spinoso(rosso) {
  const [t, c] = tela(288), R = 104, P = rosso ? ['#ffd2bd', '#e4573c', '#8e1f16', '#5e120d'] : ['#dcf7c4', '#57b545', '#1f7034', '#0f4a26'], n = rosso ? 26 : 22; c.translate(144, 144);
  for (let i = 0; i < n; i++) { c.save(); c.rotate(i / n * TAU); const l = R * (i % 2 ? 1.3 : 1.14), q = c.createLinearGradient(R * .6, 0, l, 0); q.addColorStop(0, P[1]); q.addColorStop(1, P[0]); c.fillStyle = q; c.strokeStyle = P[2]; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(R * .72, -9.5); c.lineTo(l, 0); c.lineTo(R * .72, 9.5); c.fill(); c.stroke(); c.restore(); }
  const q = c.createRadialGradient(-R * .3, -R * .35, R * .05, 0, 0, R * .84); q.addColorStop(0, P[0]); q.addColorStop(.45, P[1]); q.addColorStop(1, P[2]); tondo(c, 0, 0, R * .84); c.fillStyle = q; c.fill(); c.strokeStyle = P[3]; c.lineWidth = 5; c.stroke();
  const buco = (x, y, r) => { tondo(c, x, y, r); c.fillStyle = rosso ? 'rgba(94,18,13,.5)' : 'rgba(15,74,38,.42)'; c.fill(); c.strokeStyle = P[0]; c.globalAlpha = .55; c.lineWidth = 2; c.stroke(); c.globalAlpha = 1; }; buco(0, 0, 15); for (let i = 0; i < 6; i++) buco(cos(i / 6 * TAU) * 36, sin(i / 6 * TAU) * 36, 12.5); for (let i = 0; i < 12; i++) buco(cos((i + .5) / 12 * TAU) * 66, sin((i + .5) / 12 * TAU) * 66, 10);
  c.beginPath(); c.ellipse(-R * .34, -R * .46, 24, 12, -.7, 0, TAU); c.fillStyle = 'rgba(255,255,255,.5)'; c.fill(); return { t, k: 144 / R };
}
// ---------- quello che c'è dentro un corpo: citoplasma, granuli, vacuoli. Uno per colore
export function dentro(col, seme) {
  const [t, c] = tela(224), r = rng(seme * 77 + 5), R = 112; c.translate(R, R); const q = c.createRadialGradient(-18, -22, 8, 0, 0, R); q.addColorStop(0, 'rgba(255,255,255,.62)'); q.addColorStop(.42, rgba(misto(col, .45), .42)); q.addColorStop(.78, rgba(col, .16)); q.addColorStop(1, rgba(col, 0)); tondo(c, 0, 0, R); c.fillStyle = q; c.fill();
  const posto = (a, b) => { const an = r() * TAU, d = R * (a + r() * (b - a)); return [cos(an) * d, sin(an) * d]; };
  for (let i = 0; i < 46; i++) { const [x, y] = posto(.42, .84); tondo(c, x, y, 1.2 + r() * 2.2); c.fillStyle = rgba(misto(col, -.45), .45); c.fill(); }
  for (let i = 0; i < 6; i++) { const [x, y] = posto(.58, .78), l = 7 + r() * 6; c.save(); c.translate(x, y); c.rotate(r() * TAU); c.beginPath(); c.ellipse(0, 0, l, l * .45, 0, 0, TAU); c.fillStyle = rgba(misto(col, -.3), .55); c.fill(); c.strokeStyle = rgba(misto(col, .5), .7); c.lineWidth = 1.4; c.beginPath(); c.moveTo(-l * .6, 0); c.quadraticCurveTo(-l * .3, -l * .3, 0, 0); c.quadraticCurveTo(l * .3, l * .3, l * .6, 0); c.stroke(); c.restore(); }
  for (let i = 0; i < 4; i++) { const [x, y] = posto(.6, .74), l = 6 + r() * 7; tondo(c, x, y, l); c.fillStyle = 'rgba(255,255,255,.34)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; c.stroke(); } return t;
}
export function ombra() { const [t, c] = tela(96), q = c.createRadialGradient(48, 48, 26, 48, 48, 48); q.addColorStop(0, 'rgba(16,60,62,.34)'); q.addColorStop(1, 'rgba(16,60,62,0)'); c.fillStyle = q; c.fillRect(0, 0, 96, 96); return t; }
// il nucleo di chi gioca: dorato, con il filo del dna arrotolato
export function nucleo() { const [t, c] = tela(128); c.translate(64, 64); const q = c.createRadialGradient(-14, -18, 4, 0, 0, 60); q.addColorStop(0, '#fffbe4'); q.addColorStop(.55, '#ffd75e'); q.addColorStop(1, '#e8980f'); tondo(c, 0, 0, 60); c.fillStyle = q; c.fill(); c.lineCap = 'round'; for (const [col, w] of [['#a85f05', 11], ['#fff3c0', 4.5]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let a = 0; a < TAU * 1.9; a += .2) { const d = 8 + a * 3; c.lineTo(cos(a) * d, sin(a) * d); } c.stroke(); } return t; }
// ---------- la pelle: un anello di punti con la loro molla. Ondeggia, si allunga correndo, si appiattisce contro chi tocca
const TAB = {}; const tab = n => TAB[n] ||= { c: Float32Array.from({ length: n }, (_, i) => cos(i / n * TAU)), s: Float32Array.from({ length: n }, (_, i) => sin(i / n * TAU)) };
let semi = 0;
export class Pelle {
  constructor(r) { this.n = 0; this.r = r; this.s = (semi = semi + 1.7) % 50; this.nx = 0; this.ny = 0; this.vx = 0; this.vy = 0; this.a = this.s; this.visto = 0; }
  punti(n) { const o = new Float32Array(n), v = new Float32Array(n); for (let i = 0; i < n; i++) { if (this.n) { const j = i * this.n / n | 0; o[i] = this.o[j]; v[i] = this.v[j]; } else o[i] = this.r; } this.n = n; this.o = o; this.v = v; }
  colpo(a, f) { for (let i = 0; i < this.n; i++) this.v[i] += f * this.r * max(0, cos(i / this.n * TAU - a)) ** 3; }
  // c: { x, y, m, vx, vy, bx, by }; V: i vicini [dx, dy, distanza, raggio, tipo]  tipo 0 si preme contro, 1 lo sto mangiando, 2 mi sta mangiando; W: le pareti [sinistra, alto, destra, basso]
  passo(c, V, W, z, t, dt) {
    const R = sqrt(c.m), px = R * z, n = px < 9 ? 12 : px < 24 ? 20 : px < 60 ? 32 : 48; this.r += (R - this.r) * (1 - exp(-dt * 11)); const r = this.r; if (n !== this.n) this.punti(n); const T = tab(n), o = this.o, v = this.v, sx = c.vx + c.bx * .6, sy = c.vy + c.by * .6, sp = hypot(sx, sy), al = sp > 1 ? atan2(sy, sx) : 0, e = min(.13, sp * .0022), ca = cos(2 * al), sa = sin(2 * al), s = this.s, K = 190, D = exp(-dt * 11), amp = r < 5 ? .7 : 1;
    const w1 = t * 1.6 + s, w2 = -t * 2.1 + s * 2, w3 = t * .9 + s * 3;
    for (let i = 0; i < n; i++) {
      const cx = T.c[i], cy = T.s[i], th = i / n * TAU; let q = r * (1 + amp * (.022 * sin(3 * th + w1) + .016 * sin(5 * th + w2) + .02 * sin(2 * th + w3)) + e * ((cx * cx - cy * cy) * ca + 2 * cx * cy * sa));
      for (const k of V) { const ux = k[0] / k[2], uy = k[1] / k[2], co = cx * ux + cy * uy; if (co <= .04) continue; if (k[4] === 0) { const l = (k[2] * k[2] + r * r - k[3] * k[3]) / (2 * k[2]) / co; if (l < q) q = max(l, r * .3); } else if (k[4] === 1) { const a = Math.acos(min(1, co)), w = asin(min(1, k[3] / max(k[2], k[3]))) * 1.1, u = (a - w) / .24, vic = min(1, max(0, (r + k[3] * 1.4 - k[2]) / k[3])); q += k[3] * .42 * vic * exp(-u * u); } else q *= 1 - .14 * co * co; }
      if (c.x + q * cx < W[0]) q = max(r * .2, (W[0] - c.x) / cx); else if (c.x + q * cx > W[2]) q = max(r * .2, (W[2] - c.x) / cx); if (c.y + q * cy < W[1]) q = max(r * .2, (W[1] - c.y) / cy); else if (c.y + q * cy > W[3]) q = max(r * .2, (W[3] - c.y) / cy);
      const lap = (o[(i + 1) % n] + o[(i + n - 1) % n]) / 2 - o[i]; v[i] = (v[i] + ((q - o[i]) * K + lap * 60) * dt) * D;
    } for (let i = 0; i < n; i++) o[i] += v[i] * dt;
    // il nucleo resta un po' indietro
    const tx = -c.vx * .035 * min(1, r / 10) - c.bx * .02, ty = -c.vy * .035 * min(1, r / 10) - c.by * .02, l = hypot(tx, ty), k = l > r * .3 ? r * .3 / l : 1; this.vx = (this.vx + (tx * k - this.nx) * 90 * dt) * exp(-dt * 9); this.vy = (this.vy + (ty * k - this.ny) * 90 * dt) * exp(-dt * 9); this.nx += this.vx * dt; this.ny += this.vy * dt; this.a += dt * .12;
  }
  traccia(g, x, y, z, k = 1) { const n = this.n, T = tab(n), o = this.o; let px = x + o[n - 1] * T.c[n - 1] * z * k, py = y + o[n - 1] * T.s[n - 1] * z * k, qx = x + o[0] * T.c[0] * z * k, qy = y + o[0] * T.s[0] * z * k; g.beginPath(); g.moveTo((px + qx) / 2, (py + qy) / 2); for (let i = 0; i < n; i++) { const j = i + 1 === n ? 0 : i + 1, X = x + o[j] * T.c[j] * z * k, Y = y + o[j] * T.s[j] * z * k; g.quadraticCurveTo(qx, qy, (qx + X) / 2, (qy + Y) / 2); qx = X; qy = Y; } g.closePath(); }
}
export const tinte = (c, i) => ({ c, corpo: rgba(misto(c, .22), .8), bordo: misto(c, -.38), luce: rgba(misto(c, .7), .85), scritta: misto(c, .62), dentro: dentro(c, i + 1) });
// figura = tela tonda da mettere nel nucleo (il volto, o il nucleo di chi gioca)
export function corpo(g, P, x, y, z, T, figura, om, io) {
  const r = P.r * z; if (r > 7) g.drawImage(om, x - r * 1.18 + r * .07, y - r * 1.18 + r * .13, r * 2.36, r * 2.36); P.traccia(g, x, y, z); g.fillStyle = T.corpo; g.fill(); if (r > 6) { g.save(); g.translate(x + P.nx * z * .4, y + P.ny * z * .4); g.rotate(P.a); g.drawImage(T.dentro, -r * .93, -r * .93, r * 1.86, r * 1.86); g.restore(); P.traccia(g, x, y, z); }
  g.lineWidth = min(6, max(1.6, r * .075)); g.strokeStyle = T.bordo; g.lineJoin = 'round'; g.stroke(); if (r > 10) { P.traccia(g, x, y, z, .93 - 1 / r); g.lineWidth = min(3.4, max(1, r * .035)); g.strokeStyle = T.luce; g.globalAlpha *= .75; g.stroke(); g.globalAlpha /= .75; }
  if (r > 8) { const n = min(max(r * .47, min(r * .74, 12)), 64), X = x + P.nx * z, Y = y + P.ny * z; tondo(g, X, Y, n + max(1.2, n * .09)); g.fillStyle = io ? '#8a4b04' : T.bordo; g.fill(); if (figura) g.drawImage(figura, X - n, Y - n, n * 2, n * 2); else { tondo(g, X, Y, n); g.fillStyle = T.luce; g.fill(); } }
}
// le due azioni, disegnate: un corpo che si divide, un corpo che sputa una goccia
export function icona(g, che, x, y, r, c) {
  g.save(); g.translate(x, y); g.lineWidth = r * .13; g.strokeStyle = misto(c, -.45); g.fillStyle = misto(c, .25); if (che === 'dividi') { g.beginPath(); g.moveTo(0, -r * .22); g.bezierCurveTo(-r * .3, -r * .75, -r * 1.02, -r * .55, -r * 1.02, 0); g.bezierCurveTo(-r * 1.02, r * .55, -r * .3, r * .75, 0, r * .22); g.bezierCurveTo(r * .3, r * .75, r * 1.02, r * .55, r * 1.02, 0); g.bezierCurveTo(r * 1.02, -r * .55, r * .3, -r * .75, 0, -r * .22); g.fill(); g.stroke(); for (const s of [-.52, .52]) { tondo(g, r * s, 0, r * .22); g.fillStyle = '#ffd75e'; g.fill(); } }
  else { tondo(g, -r * .32, 0, r * .62); g.fill(); g.stroke(); tondo(g, -r * .36, 0, r * .24); g.fillStyle = '#ffd75e'; g.fill(); g.fillStyle = misto(c, .25); g.lineWidth = r * .1; tondo(g, r * .58, 0, r * .19); g.fill(); g.stroke(); tondo(g, r * .98, 0, r * .12); g.fill(); g.stroke(); } g.restore();
}
