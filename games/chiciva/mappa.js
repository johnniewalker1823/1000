// La valle: fiume e ponti, boschi, rocce, il paese nel mezzo, i posti pericolosi attorno. Chi cammina passa per una griglia fine (mezza casella).
import { rng } from '../../js/util.js';
const { hypot, abs, min, max, floor, sin, sqrt, round } = Math;
export const LX = 13, LY = 18, C = .5, NX = LX / C, NY = LY / C, CORPO = .2;
// tag = che cosa fa paura; f = chi ci sta; rende = monete al secondo quando è libero
export const LUOGHI = {
  campi: { n: 'I campi bassi', chi: 'cinghiali', tag: ['bestie'], f: ['cinghiale', 'cinghiale'], piu: 'cinghiale', rende: .34, poi: 'Il campo dà grano', liv: 1 },
  bosco: { n: 'Il bosco vecchio', chi: 'lupi', tag: ['bestie'], f: ['lupo', 'lupo', 'lupo'], piu: 'lupo', rende: .34, poi: 'Si taglia legna', liv: 1 },
  mulino: { n: 'Il mulino', chi: 'briganti', tag: ['uomini', 'acqua'], f: ['brigante', 'brigante', 'arciere'], piu: 'brigante', rende: .55, poi: 'Il mulino macina', liv: 2 },
  guado: { n: 'Il guado morto', chi: 'briganti', tag: ['uomini', 'acqua'], f: ['brigante', 'arciere'], piu: 'arciere', rende: .45, poi: 'Si pesca al guado', liv: 2 },
  miniera: { n: 'La miniera', chi: 'briganti', tag: ['uomini', 'buio'], f: ['brigante', 'brigante', 'brigante', 'arciere'], piu: 'brigante', rende: .8, poi: 'La miniera dà ferro', liv: 3 },
  grotta: { n: 'La grotta', chi: 'un orso', tag: ['bestie', 'buio'], f: ['orso'], piu: 'lupo', rende: .5, poi: 'Nella grotta matura il formaggio', liv: 3 },
  cengia: { n: 'La cengia', chi: 'linci', tag: ['bestie', 'altezza'], f: ['lince', 'lince', 'lince'], piu: 'lince', rende: .5, poi: 'Le pecore tornano in alto', liv: 3 },
  torre: { n: 'La torre rotta', chi: 'briganti', tag: ['uomini', 'altezza'], f: ['brigante', 'arciere', 'arciere', 'brigante'], piu: 'arciere', rende: .45, poi: 'Dalla torre si avvista chi arriva', liv: 3 },
  rocca: { n: 'La Rocca del passo', chi: 'la banda del passo', tag: ['uomini', 'altezza'], f: ['capo', 'brigante', 'brigante', 'arciere', 'arciere'], piu: 'brigante', rende: 0, poi: 'Il passo è aperto', liv: 5 },
};
export const PIAZZA = [6.5, 12.35], BACHECA = [6.5, 11.35];
// le case crescono da sole, in quest'ordine
export const CASE = [[4.9, 10.75], [8.1, 10.75], [3.75, 12.2], [9.25, 12.2], [5.0, 15.0], [8.0, 15.0], [3.7, 13.9], [9.3, 13.9], [5.2, 16.6], [7.8, 16.6]];
export const OPERE = { locanda: { x: 6.5, y: 10.2, n: 'Locanda', c: 90, dice: 'Si riposa in fretta e si spende in paese. Attira altra gente.' }, erbe: { x: 5.05, y: 13.2, n: 'Casa delle erbe', c: 80, dice: 'Cura in fretta le ferite: chi sta male non parte.' }, fucina: { x: 7.95, y: 13.2, n: 'Fucina', c: 110, dice: 'Chi ha 45 monete si compra una lama migliore.' }, guardia: { x: 6.5, y: 14.3, n: 'Torre di guardia', c: 110, dice: 'Tira su chi assale il paese. Da sola non basta.' } };
const RL = .46, H = [.62, .42]; // mezzo ingombro di case e opere
export const yf = (m, x) => m.fy + sin(x * .62 + m.ff) * .38 + sin(x * 1.3 + m.ff * 2) * .12;
export function genera(seme) { for (let k = 0; k < 200; k++) { const m = tenta(seme + k * 7919); if (m) return m; } throw new Error('nessuna valle'); }
function tenta(seme) {
  const r = rng(seme), gi = r() < .5, X = x => gi ? LX - x : x, j = (a = .3) => (r() * 2 - 1) * a, m = { seme, fy: 8.05 + j(.2), ff: r() * 6, ponti: [3.75 + j(.4), 9.25 + j(.4)], boschi: [], rocce: [], L: [] };
  const su = r.shuffle(['miniera', 'grotta', 'cengia', 'torre']), [a, b] = r.shuffle(['campi', 'bosco']), [c, d] = r.shuffle(['mulino', 'guado']);
  const put = (k, x, y) => m.L.push({ k, x: X(x), y });
  put(a, 1.75 + j(.15), 16.1 + j(.25)); put(b, 11.2 + j(.15), 15.5 + j(.4)); put(c, 1.55, yf(m, X(1.55)) + 1.5); put(d, 11.4, yf(m, X(11.4)) + 1.5);
  put(su[0], 1.7 + j(.15), 5.9 + j(.25)); put(su[1], 11.3 + j(.15), 5.8 + j(.25)); put(su[2], 2.1 + j(.3), 2.7 + j(.2)); put(su[3], 10.9 + j(.3), 2.7 + j(.2)); m.L.push({ k: 'rocca', x: 6.5, y: 3.1 });
  // rocce e boschetti dove non danno fastidio ai posti
  const lib = (x, y, R) => m.L.every(l => hypot(l.x - x, l.y - .4 - y) > R + 1.25) && abs(y - yf(m, x)) > R + .75 && !(x > 2.8 && x < 10.2 && y > 9.4 && y < 17.4) && x > R * .6 && x < LX - R * .6 && m.rocce.every(o => hypot(o.x - x, o.y - y) > o.r + R + .75) && m.boschi.every(o => hypot(o.x - x, o.y - y) > (o.r + R) * .8) && m.ponti.every(p => abs(p - x) > R + .8 || abs(y - yf(m, x)) > 1.9);
  for (const [x, y] of [[4.5, 2.3], [8.5, 2.3]]) m.rocce.push({ x: x + j(.12), y: y + j(.15), r: .62 });
  for (let i = 0; i < 120 && m.rocce.length < 9; i++) { const x = r() * LX, y = 3 + r() * 14.5, R = .32 + r() * .3; if (lib(x, y, R)) m.rocce.push({ x, y, r: R }); }
  for (let i = 0; i < 160 && m.boschi.length < 9; i++) { const x = r() * LX, y = .8 + r() * 16.8, R = .6 + r() * .55; if (lib(x, y, R)) m.boschi.push({ x, y, r: R }); }
  m.G = griglia(m); m.F = fine(m); const D = campoDa(m.G, ...PIAZZA); if (m.L.some(l => !(D[cella(l.x, l.y)] < 1e8))) return null; if (D[cella(6.5, 17.8)] > 1e8) return null; return m;
}
export const cella = (x, y) => max(0, min(NY - 1, floor(y / C))) * NX + max(0, min(NX - 1, floor(x / C)));
export const centro = i => [(i % NX + .5) * C, (floor(i / NX) + .5) * C];
// la forma disegnata di ciò che ingombra: si passa a CORPO di distanza
export function dentro(m, x, y, c = CORPO) {
  if (x < c || y < .5 || x > LX - c || y > LY - .02) return true;
  if (abs(y - yf(m, x)) < .5 + c * .6 && !m.ponti.some(p => abs(p - x) < .5 - c * .5)) return true; for (const o of m.rocce) if (hypot((o.x - x), (o.y - y) * 1.25) < o.r + c) return true;
  const q = (X, Y, w, h) => abs(X - x) < w + c && y > Y - h - c * .6 && y < Y + .06 + c * .5; for (const [a, b] of CASE) if (q(a, b, RL, .5)) return true; for (const k in OPERE) if (q(OPERE[k].x, OPERE[k].y, k === 'guardia' ? .3 : RL + .06, .5)) return true;
  if (abs(BACHECA[0] - x) < .42 + c && abs(BACHECA[1] - .05 - y) < .1 + c) return true;
  for (const l of m.L) { const w = l.k === 'rocca' ? 1.3 : l.k === 'campi' ? .4 : .55, dy = l.k === 'rocca' ? .75 : .72; if (q(l.x, l.y - dy, w, .5)) return true; } return false;
}
export function griglia(m) { const G = new Array(NX * NY); for (let i = 0; i < NX * NY; i++) { const [x, y] = centro(i); G[i] = dentro(m, x, y) ? 0 : m.boschi.some(b => hypot(b.x - x, b.y - y) < b.r) ? 1.5 : 1; } return G; }
// maschera fitta (un decimo di casella): 0 libero, 1 stretto (ci si sta ma non ci si passa in linea), 2 pieno
const FX = LX * 10, FY = LY * 10; const fine = m => { const F = new Uint8Array(FX * FY); for (let y = 0; y < FY; y++) for (let x = 0; x < FX; x++) { const a = (x + .5) / 10, b = (y + .5) / 10; F[y * FX + x] = dentro(m, a, b, .12) ? 2 : dentro(m, a, b, .19) ? 1 : 0; } return F; };
export const pieno = (m, x, y, k = 2) => x < 0 || y < 0 || x >= LX || y >= LY || m.F[floor(y * 10) * FX + floor(x * 10)] >= k;
export const VIC = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]];
export function campoDa(G, x, y) { const D = new Float64Array(NX * NY).fill(1e9), s = vicina(G, x, y), Q = [[0, s]]; D[s] = 0; while (Q.length) { let b = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[b][0]) b = i; const [d, i] = Q[b]; Q[b] = Q.at(-1); Q.pop(); if (d > D[i]) continue; for (const [j, c] of accanto(G, i)) { const n = d + c * C; if (n < D[j] - 1e-9) { D[j] = n; Q.push([n, j]); } } } return D; }
function accanto(G, i) { const x = i % NX, y = floor(i / NX), R = []; for (const [a, b, c] of VIC) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= NX || Y >= NY) continue; const j = Y * NX + X; if (!G[j]) continue; if (a && b && (!G[y * NX + X] || !G[Y * NX + x])) continue; R.push([j, c * G[j]]); } return R; }
export function vicina(G, x, y) { const i = cella(x, y); if (G[i]) return i; let b = -1, bd = 1e9; for (let j = 0; j < G.length; j++) if (G[j]) { const [a, c] = centro(j), d = hypot(a - x, c - y); if (d < bd) { bd = d; b = j; } } return b; }
export function dritto(m, x0, y0, x1, y1) { const d = hypot(x1 - x0, y1 - y0), n = max(1, round(d / .09)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (pieno(m, x, y, i / n * d < .3 ? 2 : 1)) return false; } return true; }
// strada da un punto all'altro, già lisciata. extra: celle occupate da chi sta fermo, che costano di più
export function strada(m, x0, y0, x1, y1, extra) {
  const G = m.G, a = vicina(G, x0, y0), z = vicina(G, x1, y1); if (a < 0 || z < 0) return []; const [zx, zy] = centro(z), D = new Map([[a, 0]]), da = new Map(), F = new Set(), Q = [[0, a]]; let ok = a === z;
  while (Q.length) { let b = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[b][0]) b = i; const i = Q[b][1]; Q[b] = Q.at(-1); Q.pop(); if (i === z) { ok = true; break; } if (F.has(i)) continue; F.add(i); for (const [j, c] of accanto(G, i)) { if (F.has(j)) continue; const n = D.get(i) + c * C + (extra?.get(j) || 0); if (n < (D.get(j) ?? 1e9)) { D.set(j, n); da.set(j, i); const [x, y] = centro(j); Q.push([n + hypot(x - zx, y - zy), j]); } } }
  if (!ok) return []; let P = []; for (let i = z; i !== undefined; i = da.get(i)) P.push(centro(i)); P.reverse(); P.unshift([x0, y0]); const fine = G[cella(x1, y1)] ? [x1, y1] : centro(z); P[P.length - 1] = fine; if (P.length === 1) P = [[x0, y0], fine];
  const R = []; let i = 0; while (i < P.length - 1) { let j = P.length - 1; while (j > i + 1 && (!dritto(m, ...P[i], ...P[j]) || (extra && [...Array(j - i - 1)].some((_, k) => extra.has(cella(...P[i + 1 + k])))))) j--; R.push(P[j]); i = j; } return R;
}
