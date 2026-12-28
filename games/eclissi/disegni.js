// Il disegno a punti: tavolozza misurata sullo schermo del C64, carattere nostro, e tutto ciò che si vede dentro l'immagine da 320 × 200: scacchiera, figure, ostacoli, colpi, linee della vita. Niente sfumature né trasparenze.
import { TAV, ARE } from './figure.js'; import { TIPI, SUOLO, PUNTI, cx, cy } from './regole.js'; import { misura, RIGA } from './duello.js';
const { round, abs, floor, max, min, sin } = Math;
//                  0 nero   1 bianco   2 rosso    3 ciano    4 viola    5 verde    6 blu      7 giallo   8 arancio  9 marrone  10 rosa    11 grigio s 12 grigio  13 verde c 14 azzurro 15 grigio c
export const C64 = ['#000000', '#ffffff', '#894036', '#7abfc7', '#8a46ae', '#68a941', '#3e31a2', '#d0dc71', '#905f25', '#5c4700', '#bb776d', '#555555', '#808080', '#acea88', '#7c70da', '#ababab'];
export const foglio = (w, h, f) => { const t = document.createElement('canvas'); t.width = max(1, round(w)); t.height = max(1, round(h)); const g = t.getContext('2d'); g.imageSmoothingEnabled = false; f?.(g, t); return t; };
export const R = (g, x, y, w, h, c) => { g.fillStyle = C64[c]; g.fillRect(round(x), round(y), round(w), round(h)); };
// ---------- il carattere: sei punti per sette, a tratto doppio
const F = {};
`A .####. ##..## ##..## ###### ##..## ##..## ##..##
B #####. ##..## ##..## #####. ##..## ##..## #####.
C .####. ##..## ##.... ##.... ##.... ##..## .####.
D ####.. ##.##. ##..## ##..## ##..## ##.##. ####..
E ###### ##.... ##.... ####.. ##.... ##.... ######
F ###### ##.... ##.... ####.. ##.... ##.... ##....
G .####. ##..## ##.... ##.### ##..## ##..## .#####
H ##..## ##..## ##..## ###### ##..## ##..## ##..##
I #### .##. .##. .##. .##. .##. ####
J ...### ....## ....## ....## ....## ##..## .####.
K ##..## ##.##. ####.. ###... ####.. ##.##. ##..##
L ##.... ##.... ##.... ##.... ##.... ##.... ######
M ##...## ###.### ####### ##.#.## ##...## ##...## ##...##
N ##..## ###.## ###### ###### ##.### ##..## ##..##
O .####. ##..## ##..## ##..## ##..## ##..## .####.
P #####. ##..## ##..## #####. ##.... ##.... ##....
Q .####. ##..## ##..## ##..## ##..## .####. ....##
R #####. ##..## ##..## #####. ####.. ##.##. ##..##
S .####. ##..## ##.... .####. ....## ##..## .####.
T ###### ..##.. ..##.. ..##.. ..##.. ..##.. ..##..
U ##..## ##..## ##..## ##..## ##..## ##..## .####.
V ##..## ##..## ##..## ##..## ##..## .####. ..##..
W ##...## ##...## ##...## ##.#.## ####### ###.### ##...##
X ##..## ##..## .####. ..##.. .####. ##..## ##..##
Y ##..## ##..## ##..## .####. ..##.. ..##.. ..##..
Z ###### ....## ...##. ..##.. .##... ##.... ######
0 .####. ##..## ##.### ###.## ##..## ##..## .####.
1 ..##.. ..##.. .###.. ..##.. ..##.. ..##.. ######
2 .####. ##..## ....## ...##. .##... ##.... ######
3 .####. ##..## ....## ..###. ....## ##..## .####.
4 ....## ...### ..#### ##..## ###### ....## ....##
5 ###### ##.... #####. ....## ....## ##..## .####.
6 .####. ##..## ##.... #####. ##..## ##..## .####.
7 ###### ##..## ...##. ..##.. ..##.. ..##.. ..##..
8 .####. ##..## ##..## .####. ##..## ##..## .####.
9 .####. ##..## ##..## .##### ....## ##..## .####.
. .. .. .. .. .. ## ##
, .. .. .. .. ## ## #.
: .. ## ## .. ## ## ..
! ## ## ## ## .. .. ##
' ## ## #. .. .. .. ..
+ ...... ..##.. ..##.. ###### ..##.. ..##.. ......
- ..... ..... ..... ##### ..... ..... .....
* ..... ##.## .###. ..#.. .###. ##.## .....
( ..## .##. ##.. ##.. ##.. .##. ..##
) ##.. .##. ..## ..## ..## .##. ##..
? .####. ##..## ....## ...##. ..##.. ...... ..##..`.split('\n').forEach(r => { const [k, ...q] = r.split(' '); F[k] = q; }); F[' '] = Array(7).fill('...');
const CAR = new Map(), piano = s => String(s).toUpperCase().replace(/À/g, "A'").replace(/[ÈÉ]/g, "E'").replace(/Ì/g, "I'").replace(/Ò/g, "O'").replace(/Ù/g, "U'").replace(/’/g, "'").replace(/…/g, '...');
export const largo = s => { let n = -1; for (const k of piano(s)) n += (F[k] || F['?'])[0].length + 1; return n; };
export function T(g, s, x, y, c = 1, al = 'left') { s = piano(s); const w = largo(s); x = round(al === 'center' ? x - w / 2 : al === 'right' ? x - w : x); y = round(y); for (const k of s) { const f = F[k] || F['?'], id = k + c; let t = CAR.get(id); if (!t) CAR.set(id, t = foglio(f[0].length, 7, q => f.forEach((r, j) => [...r].forEach((p, i) => { if (p === '#') R(q, i, j, 1, 1, c); })))); g.drawImage(t, x, y); x += f[0].length + 1; } return w; }

export const X0 = 48, Y0 = 24, CW = 24, CH = 16, COL = [7, 14], TONI = [0, 6, 4, 5, 3, 1]; // colori delle parti e dei sei gradini di luce
const EL = { terra: 9, acqua: 6, aria: 15, fuoco: 8 };
export const tinta = (k, p) => EL[k] ?? COL[p];
// una maschera di punti diventa un piccolo foglio; con il contorno nero quando sta sulla scacchiera
const FF = new Map();
export function stampo(id, M, c, giro, orlo) { const k = [id, c, giro ? 1 : 0, orlo ? 1 : 0].join(); let t = FF.get(k); if (t) return t; const h = M.length, w = M[0].length; t = foglio(w * 2 + 4, h + 2, g => { const P = f => M.forEach((r, j) => { for (let i = 0; i < w; i++) if (r[giro ? w - 1 - i : i] === '#') f(2 + i * 2, 1 + j); }); if (orlo) P((x, y) => R(g, x - 2, y - 1, 6, 3, 0)); P((x, y) => R(g, x, y, 2, 1, c)); }); FF.set(k, t); return t; }
// ritratto: la figura grande delle schede. pezzo: quella piccola che sta sulla scacchiera, girata verso l'altra parte
export const ritratto = (k, p, c = tinta(k, p)) => TAV[k] ? stampo('t' + k, TAV[k], c, 0, 1) : pezzo(k, p, c);
const FRONTE = ['golem', 'fenice', 'genio'];
export const pezzo = (k, p, c = tinta(k, p)) => { const v = FRONTE.includes(k) ? 'd' : 's'; return stampo('b' + k + v, ARE[k][v][0], c, p === 1 && v === 's', 1); };
export function arena(k, vista, n, c, giro, orlo) { const F = ARE[k][vista], i = n % F.length; return stamp0(k, vista, i, F[i], c, giro, orlo); }
const stamp0 = (k, v, i, M, c, giro, orlo) => stampo(k + v + i, M, c, giro, orlo);
export const centro = (g, t, x, y) => g.drawImage(t, round(x - t.width / 2), round(y - t.height / 2));
// occhio che segna un punto di potere
const occhio = (g, x, y, c) => { R(g, x + 8, y + 5, 8, 1, c); R(g, x + 6, y + 6, 2, 1, c); R(g, x + 16, y + 6, 2, 1, c); R(g, x + 4, y + 7, 2, 2, c); R(g, x + 18, y + 7, 2, 2, c); R(g, x + 10, y + 7, 4, 2, c); R(g, x + 6, y + 9, 2, 1, c); R(g, x + 16, y + 9, 2, 1, c); R(g, x + 8, y + 10, 8, 1, c); };
export const colore = (q, t) => SUOLO[q] === 'W' ? 1 : SUOLO[q] === 'K' ? 0 : TONI[t];
// cornice e caselle; riga: fin dove è già passata la luce nuova (t) al posto della vecchia (prima)
export function tavola(g, chi, t, prima, riga, T, fino = 144) { R(g, X0 - 8, Y0 - 8, 232, 160, COL[chi]); R(g, X0, Y0, 216, 144, 0); for (let q = 0; q < 81; q++) { const y = cy(q) * CH; if (y >= fino) break; R(g, X0 + cx(q) * CW, Y0 + y, CW, min(CH, fino - y), colore(q, y < riga ? t : prima)); } if (fino < 144) return; const n = floor(T / .32) % 5, q = PUNTI[n]; occhio(g, X0 + cx(q) * CW, Y0 + cy(q) * CH, floor(T / .16) % 2 ? 2 : 12); }
export const riquadro = (g, x, y, c) => { R(g, x, y, 24, 2, c); R(g, x, y + 14, 24, 2, c); R(g, x, y, 2, 16, c); R(g, x + 22, y, 2, 16, c); };
export function figure(g, F, salta) { for (const f of F) if (f.id !== salta) { const x = X0 + cx(f.q) * CW, y = Y0 + cy(f.q) * CH; centro(g, pezzo(f.k, f.p), x + 12, y + 8); if (f.pr) sbarre(g, x, y); } }
const sbarre = (g, x, y) => { for (let i = 1; i < 24; i += 7) { R(g, x + i - 1, y, 3, 16, 0); R(g, x + i, y, 1, 16, 15); } };
export const titolo = (g, c) => T(g, 'Eclissi', 160, 6, c, 'center');
export function scritte(g, a, b) { if (a) T(g, a, 160, 183, 1, 'center'); if (b) T(g, b, 160, 192, 1, 'center'); }
// ---------- l'arena
const PIENO = [0, 6, 2, 4, 5, 7, 3, 1];
export function ostacolo(g, o, t) { if (!t) return; const r = RIGA[o.f], c = PIENO[t]; r.forEach((w, j) => { if (t === 1) { for (let i = -w; i < w; i += 4) R(g, o.x + i + (j % 2) * 2, o.y - 5 + j, 2, 1, c); } else R(g, o.x - w, o.y - 5 + j, w * 2, 1, c); }); }
export function barra(g, i, v) { const h = max(0, 8 * v - 2); if (v > 0) R(g, i ? 312 : 0, 192 - h, 8, h, COL[i]); }
export function colpo(g, c, T) {
  const [w, h] = misura(c), x = round(c.x), y = round(c.y), f = floor(T * 20) % 2, linea = (n, s, col) => { for (let i = -n; i <= n; i++) R(g, x + c.dx * i * 2, y + (c.dx ? c.dy * i : c.dy * i * 2), 2, s, col); };
  switch (c.k) {
    case 'freccia': linea(3, 1, 8); R(g, x + c.dx * 6, y + c.dy * (c.dx ? 3 : 6), 2, 2, 15); break; case 'lancia': linea(4, 1, 7); R(g, x + c.dx * 8 - (c.dx ? 0 : 1), y + c.dy * (c.dx ? 4 : 8), 3, 2, 1); break;
    case 'raggio': linea(4, 1, 7); if (f) linea(2, 1, 1); break; case 'aculei': for (const s of [-3, 0, 3]) { const a = c.dx && c.dy ? s : 0; R(g, x - 3 + (c.dx ? a : s * 1.4), y + (c.dx ? s : 0), 6, 1, 14); } break;
    case 'sasso': R(g, x - 4, y - 4, 8, 8, 9); R(g, x - 6, y - 2, 12, 5, 9); R(g, x - 2, y - 2, 4, 1, 8); break; case 'fiamma': R(g, x - 6, y - 1, 12, 3, 2); R(g, x - 4 + f * 2, y - 4, 4, 8, 2); R(g, x - 2, y - 1, 4, 2, 8); break;
    case 'tromba': R(g, x - 5, y - 3, 10, 1, 15); R(g, x - 3 + f, y - 1, 6, 1, 15); R(g, x - 1 - f, y + 1, 4, 1, 15); R(g, x - 1, y + 3, 2, 1, 15); break; case 'palla': R(g, x - 3, y - 3, 6, 6, f ? 8 : 7); R(g, x - 4, y - 1, 8, 3, f ? 7 : 8); break;
    case 'sguardo': R(g, x - 5, y - 2, 10, 1, 13); R(g, x - 5, y + 1, 10, 1, 13); break; case 'fulmine': for (let i = -3; i < 3; i++) R(g, x + i * 2, y + (abs((i + 6 + f) % 3 - 1)) * 2 - 2, 2, 2, f ? 1 : 15); break;
    case 'onda': R(g, x - 4, y - 1, 8, 3, 6); R(g, x - 2 + f * 2, y - 3, 4, 2, 14); break; default: R(g, x - 4 + f, y - 2, 6, 1, 15); R(g, x - 3, y, 6, 1, 1); R(g, x - 4 + f * 2, y + 2, 4, 1, 15);
  }
}
const disco = (g, x, y, rx, ry, fn) => { for (let j = -ry; j <= ry; j++) { const w = floor(rx * Math.sqrt(max(0, 1 - (j / (ry + .5)) ** 2)) / 2) * 2; if (w > 0) fn(j, w); } };
export function lottatore(g, D, i, T) {
  const f = D.A[i], M = ARE[f.forma === 'mutaforma' ? f.k : f.forma], k = f.forma === 'mutaforma' ? f.k : f.forma, c = f.forma === 'mutaforma' ? 14 : tinta(f.forma, i), v = f.gesto > 0 ? f.atto || 'a' : f.vista, n = f.gesto > 0 ? 0 : floor(f.pa / 7);
  if (f.urlo > 0) { const fase = floor(f.urlo / 3) % 2; disco(g, f.x, f.y, 24, 21, (j, w) => { if ((j + 40 + fase) % 2 === 0) R(g, f.x - w, f.y + j, w * 2, 1, 14); }); }
  if (f.fuma > 0) { const s = floor((60 - f.fuma) / 12), [rx, ry] = [[10, 9], [15, 14], [24, 21], [15, 14], [10, 9]][s]; disco(g, f.x, f.y, rx, ry, (j, w) => { const a = abs(j) / ry; R(g, f.x - w, f.y + j, w * 2, 1, (j + 40 + s) % 2 ? (a > .6 ? 2 : 8) : a > .7 ? 8 : 7); }); return; }
  centro(g, stamp0(k, v, n % M[v].length, M[v][n % M[v].length], c, f.dx < 0, f.urlo > 0), f.x, f.y);
}
