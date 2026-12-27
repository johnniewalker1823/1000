// Tavola e pezzi degli scacchi cinesi: legno, incisione, luce dall'alto a sinistra. Tutto disegnato qui, niente caratteri del telefono.
import { IDEO } from './ideo.js';
import { PUNTI, px, py } from './motore.js';
// figure in un riquadro 100×100: [pieno, righe scavate, tondi scavati]
export const FIG = [null,
  // soldato: cappello a cono, busto, lancia
  ['M40 12 L72 38 Q56 44 40 44 Q24 44 8 38 Z M24 47 Q40 51 56 47 L55 57 Q50 69 40 69 Q30 69 25 57 Z M30 71 Q40 78 50 71 L62 77 Q68 81 68 94 L12 94 Q12 81 18 77 Z M80 30 L84 30 L84 94 L78 94 L78 30 Z M81 4 L89 24 L81 33 L73 24 Z', 'M22 36 Q40 30 58 36 M40 14 L40 32 M40 80 L40 92'],
  // consigliere: berretto con le due ali, viso, veste
  ['M33 8 Q50 1 67 8 L70 22 L72 38 L28 38 L30 22 Z M66 26 L99 21 Q101 27 98 32 L68 35 Z M34 26 L1 21 Q-1 27 2 32 L32 35 Z M31 41 L69 41 L68 55 Q64 71 50 74 Q36 71 32 55 Z M47 73 L53 73 L51 84 L49 84 Z M34 74 Q50 88 66 74 L82 81 Q88 85 88 97 L12 97 Q12 85 18 81 Z', 'M31 23 Q50 17 69 23 M36 82 L50 97 L64 82', [[42, 53, 2.6], [58, 53, 2.6], [50, 12, 2.4]]],
  // elefante di profilo
  ['M22 34 Q34 16 58 18 Q86 20 90 46 L92 88 L74 88 L73 70 Q62 74 50 71 L50 88 L33 88 L32 66 Q24 64 21 58 Q19 72 21 80 Q22 86 15 87 Q9 88 9 80 Q8 74 12 52 Q14 40 22 34 Z', 'M44 26 Q36 46 48 58 Q60 54 58 32 M22 59 Q27 66 34 64 M88 46 Q94 54 92 64', [[29, 42, 3]]],
  // cavallo
  ['M30 94 Q28 72 44 58 Q34 62 26 60 Q14 62 10 52 Q8 45 16 39 L34 24 L36 8 L48 18 Q74 20 82 46 Q88 68 84 94 Z', 'M48 18 Q62 34 66 52 Q70 72 66 92 M60 20 Q78 40 77 66 M17 51 L25 50', [[37, 35, 3.4]]],
  // cannone su ruota
  ['M6 34 L16 24 L84 44 Q93 48 90 58 Q86 67 76 64 L10 46 Z M50 50 A22 22 0 1 1 49.9 50 Z M8 88 L92 88 L92 95 L8 95 Z M70 60 L94 86 L82 86 L62 66 Z', 'M50 54 L50 90 M32 72 L68 72 M37 59 L63 85 M63 59 L37 85 M24 28 L20 47', [[50, 72, 5]]],
  // carro da guerra: baldacchino, cassa, ruota
  ['M18 20 Q50 0 82 20 L86 28 L14 28 Z M46 28 L54 28 L54 44 L46 44 Z M22 42 L80 42 L76 62 L26 62 Z M50 50 A22 22 0 1 1 49.9 50 Z M2 58 L26 54 L26 61 L4 65 Z', 'M50 54 L50 90 M32 72 L68 72 M37 59 L63 85 M63 59 L37 85 M28 50 L74 50', [[50, 72, 5]]],
  // generale: elmo con pennacchio, barba, corazza
  ['M47 2 L53 2 L55 13 Q76 18 78 42 L84 46 L82 58 L73 50 L27 50 L18 58 L16 46 L22 42 Q24 18 45 13 Z M30 53 L70 53 Q70 70 58 76 L50 86 L42 76 Q30 70 30 53 Z M34 77 L48 91 L52 91 L66 77 L86 82 Q92 86 92 97 L8 97 Q8 86 14 82 Z', 'M24 41 Q50 32 76 41 M50 14 L50 35 M39 68 Q50 63 61 68', [[42, 59, 2.8], [58, 59, 2.8], [50, 25, 4]]]];
const IDE = ['', '兵仕相傌炮俥帥', '卒士象馬砲車將'];
export const TINTA = { 1: ['#b4231a', '#7e120d'], '-1': ['#1c4038', '#0c241f'] };
const cache = new Map();
// un pezzo in un quadrato di lato L: disco di legno tornito, anello inciso, segno
function scolpisci(g, p, L, stile, capo) {
  const w = p > 0 ? 1 : -1, k = p * w, [c1, c2] = TINTA[w], z = L / 100; g.save(); g.scale(z, z); g.lineCap = g.lineJoin = 'round';
  g.fillStyle = '#0000003d'; g.beginPath(); g.ellipse(52.5, 56.5, 44, 43, 0, 0, 7); g.fill(); g.fillStyle = '#7d5226'; g.beginPath(); g.arc(50, 52.5, 44.5, 0, 7); g.fill(); g.fillStyle = '#a87436'; g.beginPath(); g.arc(50, 50.5, 44.5, 0, 7); g.fill();
  const r = g.createRadialGradient(36, 28, 6, 50, 50, 50); r.addColorStop(0, '#fff3d6'); r.addColorStop(.55, '#f0d5a0'); r.addColorStop(1, '#d9b06c'); g.fillStyle = r; g.beginPath(); g.arc(50, 48, 44, 0, 7); g.fill();
  g.save(); g.beginPath(); g.arc(50, 48, 44, 0, 7); g.clip(); g.strokeStyle = '#a8702a26'; g.lineWidth = 1.4; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, 6 + i * 11 + (k * 3 + i * 5) % 7); g.bezierCurveTo(30, 2 + i * 11, 60, 14 + i * 11, 100, 5 + i * 11); g.stroke(); } g.restore();
  g.strokeStyle = '#fff8'; g.lineWidth = 2; g.beginPath(); g.arc(50, 48, 42.5, 3.5, 5.2); g.stroke(); g.strokeStyle = '#fff6de99'; g.lineWidth = 2.6; g.beginPath(); g.arc(50, 49.2, 37.5, 0, 7); g.stroke(); g.strokeStyle = c1; g.lineWidth = 2.6; g.beginPath(); g.arc(50, 48, 37.5, 0, 7); g.stroke();
  if (capo) { g.translate(50, 48); g.rotate(Math.PI); g.translate(-50, -48); }
  const segno = (d, x, y, l, fig) => { const u = l / 100, a = new Path2D(fig ? d[0] : d); g.save(); g.translate(x, y + 1.3); g.scale(u, u); g.fillStyle = '#fff4d6b0'; g.fill(a); g.restore(); g.save(); g.translate(x, y); g.scale(u, u); const h = g.createLinearGradient(0, 0, 0, 100); h.addColorStop(0, c2); h.addColorStop(1, c1); g.fillStyle = h; g.fill(a); if (fig) { g.strokeStyle = '#f3dcae'; g.lineWidth = 4.6; g.stroke(new Path2D(d[1])); g.fillStyle = '#f3dcae'; for (const [cx, cy, q] of d[2] || []) { g.beginPath(); g.arc(cx, cy, q + .8, 0, 7); g.fill(); } } g.restore(); };
  const id = IDEO[IDE[w > 0 ? 1 : 2][k - 1]]; if (stile === 'ideo') segno(id, 24, 22, 52); else if (stile === 'figure') segno(FIG[k], 23, 19, 54, 1); else { segno(FIG[k], 29, 11.5, 42, 1); segno(id, 32.5, 50.5, 35); } g.restore();
}
export const LATO = .97;
export function pezzo(g, p, cx, cy, u, o = {}) { const l = u * LATO * (o.k || 1), L = Math.max(10, Math.round(l * (o.dpr || globalThis.devicePixelRatio || 1))), k = [p, L, o.stile, o.capo ? 1 : 0].join(); let c = cache.get(k); if (!c) { if (cache.size > 260) cache.clear(); c = document.createElement('canvas'); c.width = c.height = L; scolpisci(c.getContext('2d'), p, L, o.stile, o.capo); cache.set(k, c); } if (o.sx !== undefined && o.sx < 1) { const w = l * Math.max(.04, o.sx); g.drawImage(c, cx - w / 2, cy - l / 2, w, l); } else g.drawImage(c, cx - l / 2, cy - l / 2, l, l); }
const foto = new Map();
export function img(p, l, stile, capo) { const k = [p, l, stile, capo].join(); let u = foto.get(k); if (!u) { const L = Math.round(l * Math.min(3, globalThis.devicePixelRatio || 1)), c = document.createElement('canvas'); c.width = c.height = L; const g = c.getContext?.('2d'); if (g) scolpisci(g, p, L, stile, capo); u = c.toDataURL?.() || ''; foto.set(k, u); } return `<img src="${u}" width="${l}" height="${l}" alt="" draggable="false" style="flex:none;display:block">`; }
// ---- tavola
export const FORMA = [9.3, 10.3];
export function geo(w, h, gira) { const u = Math.min(w / FORMA[0], h / FORMA[1]), mx = (w - 8 * u) / 2, my = (h - 9 * u) / 2, C = c => gira ? 8 - c : c, R = r => gira ? 9 - r : r; return { u, X: s => mx + C(px(s)) * u, Y: s => my + R(py(s)) * u, dove: (x, y) => { const c = C(Math.round((x - mx) / u)), r = R(Math.round((y - my) / u)); return c < 0 || c > 8 || r < 0 || r > 9 ? -1 : (r + 2) * 16 + c + 3; } }; }
const rumore = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
export function legno(g, w, h, a, b, vena, n = 34) { const q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const x = rumore(i) * w, l = 1 + rumore(i + 50) * w * .012, d = (rumore(i + 99) - .5) * w * .05; g.strokeStyle = vena; g.globalAlpha = .05 + rumore(i + 7) * .13; g.lineWidth = l; g.beginPath(); g.moveTo(x, -4); g.bezierCurveTo(x + d, h * .3, x - d * 1.4, h * .65, x + d * .7, h + 4); g.stroke(); } g.globalAlpha = 1; }
export function fondo(g, w, h, gira) {
  const { u } = geo(w, h, false), mx = (w - 8 * u) / 2, my = (h - 9 * u) / 2, X = c => mx + c * u, Y = r => my + r * u; legno(g, w, h, '#e9c583', '#cf9d55', '#8a5620');
  // il fiume: una vena più chiara, con l'acqua appena accennata
  const f = g.createLinearGradient(0, Y(4), 0, Y(5)); f.addColorStop(0, '#7fa79a00'); f.addColorStop(.2, '#7fa79a66'); f.addColorStop(.8, '#7fa79a66'); f.addColorStop(1, '#7fa79a00'); g.fillStyle = f; g.fillRect(X(0), Y(4), 8 * u, u); g.save(); g.beginPath(); g.rect(X(0), Y(4) + 1, 8 * u, u - 2); g.clip(); g.strokeStyle = '#3f6f6538'; g.lineWidth = Math.max(1, u * .03); for (let i = 0; i < 4; i++) { g.beginPath(); for (let x = 0; x <= 40; x++) { const xx = X(0) + x * u * .2, yy = Y(4) + u * (.2 + i * .2) + Math.sin(x * .8 + i * 2) * u * .035; g[x ? 'lineTo' : 'moveTo'](xx, yy); } g.stroke(); } g.restore();
  // palazzi
  for (const r of [0, 7]) { g.fillStyle = '#b8702c2e'; g.fillRect(X(3), Y(r), 2 * u, 2 * u); }
  const linee = (dx, col, sp) => { g.save(); g.translate(dx, dx); g.strokeStyle = col; g.lineWidth = sp; g.lineCap = 'round'; g.beginPath(); for (let r = 0; r < 10; r++) { g.moveTo(X(0), Y(r)); g.lineTo(X(8), Y(r)); } for (let c = 0; c < 9; c++) { if (c === 0 || c === 8) { g.moveTo(X(c), Y(0)); g.lineTo(X(c), Y(9)); } else { g.moveTo(X(c), Y(0)); g.lineTo(X(c), Y(4)); g.moveTo(X(c), Y(5)); g.lineTo(X(c), Y(9)); } } for (const r of [0, 7]) { g.moveTo(X(3), Y(r)); g.lineTo(X(5), Y(r + 2)); g.moveTo(X(5), Y(r)); g.lineTo(X(3), Y(r + 2)); } g.stroke(); const t = u * .07, l = u * .17; g.beginPath(); for (const [c, r] of [[1, 2], [7, 2], [0, 3], [2, 3], [4, 3], [6, 3], [8, 3], [0, 6], [2, 6], [4, 6], [6, 6], [8, 6], [1, 7], [7, 7]]) for (const sx of [-1, 1]) for (const sy of [-1, 1]) { if (c + sx < 0 || c + sx > 8) continue; g.moveTo(X(c) + sx * (t + l), Y(r) + sy * t); g.lineTo(X(c) + sx * t, Y(r) + sy * t); g.lineTo(X(c) + sx * t, Y(r) + sy * (t + l)); } g.stroke(); g.strokeRect(X(0) - u * .1, Y(0) - u * .1, 8.2 * u, 9.2 * u); g.restore(); };
  linee(Math.max(.7, u * .022), '#ffe9b870', Math.max(1, u * .03)); linee(0, '#4a2a10', Math.max(1, u * .03));
  const scritta = (t, c, giu) => { g.save(); g.translate(X(c), Y(4.5)); if (giu) g.rotate(Math.PI); g.scale(u * .0062, u * .0062); g.translate(-50, -50); g.fillStyle = '#4a2a10c0'; g.fill(new Path2D(IDEO[t])); g.restore(); }; scritta('楚', 1.1); scritta('河', 2.4); scritta('漢', 6.9, 1); scritta('界', 5.6, 1); void gira;
  const b = Math.max(2, u * .07); g.strokeStyle = '#5b3414'; g.lineWidth = b * 2; g.strokeRect(0, 0, w, h); g.strokeStyle = '#ffe2a855'; g.lineWidth = 1; g.strokeRect(b + .5, b + .5, w - 2 * b - 1, h - 2 * b - 1); void PUNTI;
}
export function cella(g, x, y, u, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, u * .53, 0, 7); g.fill(); }
