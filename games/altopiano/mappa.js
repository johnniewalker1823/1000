// Il terreno: generatore (sempre uguale per le due parti, girato di mezzo giro), chi passa dove, linee di vista, strade.
import { rng } from '../../js/util.js';
const { hypot, abs, min, max, floor, sin, sqrt } = Math;
export const LX = 18, LY = 26, N = LX * LY, ERBA = 0, ROCCIA = 1, ACQUA = 2, BOSCO = 3, ALTURA = 4, PONTE = 5;
export const TIPI = ['fiume', 'boschi', 'gole', 'alture'], NOMI = { fiume: 'Fiume e ponti', boschi: 'Boschi', gole: 'Gole di roccia', alture: 'Alture' };
export const ix = (x, y) => y * LX + x, dentro = (x, y) => x >= 0 && y >= 0 && x < LX && y < LY;
export const casella = (x, y) => ix(max(0, min(LX - 1, floor(x))), max(0, min(LY - 1, floor(y))));
// ---------- posti fissi ----------
export const COMANDO = [[9, 24], [9, 2]];
const giraP = ([x, y]) => [LX - x, LY - y];
// m = { tipo, seme, T: terreno, D: giacimenti { x, y, q (vicino a chi), ricco }, P: piazzole { x, y, q } }
export function genera(seme, tipo) { for (let k = 0; k < 400; k++) { const m = tenta(seme + k * 7919, tipo); if (m) return m; } throw new Error('nessun terreno'); }
function tenta(seme, tipo) {
  const r = rng(seme), T = new Array(N).fill(ERBA); if (!TIPI.includes(tipo)) tipo = r.pick(TIPI);
  const put = (x, y, v, su) => { for (const [a, b] of [[x, y], [LX - 1 - x, LY - 1 - y]]) if (dentro(a, b) && (su === undefined || T[ix(a, b)] === su)) T[ix(a, b)] = v; };
  const macchia = (x, y, n, v) => { const C = [[x, y]]; put(x, y, v, ERBA); for (let i = 1; i < n * 4 && C.length < n; i++) { const [a, b] = r.pick(C), [c, d] = r.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); const X = a + c, Y = b + d; if (dentro(X, Y) && T[ix(X, Y)] === ERBA) { put(X, Y, v, ERBA); C.push([X, Y]); } } };
  // giacimenti: due in casa, uno poco fuori, uno conteso
  let bx = 3; const lato = r.int(0, 1), nx = lato ? 16 : 2, D0 = [[2, 24, 1], [16, 24, 1], [nx, r.int(16, 17), 2], [LX - nx, tipo === 'fiume' ? 15 : r.int(14, 15), 3]], D = [], P = [];
  for (const [x, y, c] of D0) { D.push({ x, y, q: 0, c }); const [a, b] = giraP([x, y]); D.push({ x: a, y: b, q: 1, c }); }
  const P0 = [[4, 22], [14, 22], [6, 19], [12, 19], [lato ? 6 : 12, 15]]; for (const p of P0) { P.push({ x: p[0], y: p[1], q: 0 }); const [a, b] = giraP(p); P.push({ x: a, y: b, q: 1 }); }
  // terreno
  const y0 = () => r.int(13, 17), x0 = () => r.int(1, 16);
  if (tipo === 'fiume') { const am = .6 + r() * .7; for (let x = 0; x < LX; x++) { const u = (x - 8.5) / 8.5, c = 12.5 + am * sin(u * 3.1416) * (lato ? 1 : -1); for (let y = 0; y < LY; y++) if (abs(y - c) < 1.02) T[ix(x, y)] = ACQUA; } const b = bx = r.int(3, 5), cent = r() < .6; for (let x = 0; x < LX; x++) if ((x >= b - 1 && x <= b + 1) || (x >= 16 - b && x <= 18 - b) || (cent && (x === 8 || x === 9))) for (let y = 0; y < LY; y++) if (T[ix(x, y)] === ACQUA) T[ix(x, y)] = PONTE; for (let i = 0; i < 4; i++) macchia(x0(), y0(), r.int(3, 7), BOSCO); macchia(x0(), y0(), 3, ROCCIA); macchia(r.int(5, 12), r.int(15, 17), r.int(5, 8), ALTURA); }
  if (tipo === 'boschi') { for (let i = 0; i < 6; i++) macchia(x0(), r.int(12, 17), r.int(5, 11), BOSCO); for (let i = 0; i < 2; i++) macchia(x0(), y0(), r.int(2, 4), ROCCIA); macchia(x0(), y0(), r.int(3, 5), ACQUA); }
  if (tipo === 'gole') { const v1 = r.int(2, 4), v2 = r.int(8, 9); for (let x = 0; x < LX; x++) { const vuoto = (x >= v1 && x <= v1 + 2) || (x >= v2 && x <= v2 + 2) || x > 14; if (!vuoto) { const y = 14 + (r() < .4 ? 1 : 0); put(x, y, ROCCIA, ERBA); if (r() < .6) put(x, y - 1, ROCCIA, ERBA); } } for (let i = 0; i < 2; i++) macchia(x0(), r.int(15, 17), r.int(2, 4), ROCCIA); for (let i = 0; i < 3; i++) macchia(x0(), r.int(13, 17), r.int(3, 7), BOSCO); macchia(x0(), 13, 5, ALTURA); }
  if (tipo === 'alture') { macchia(r.int(6, 11), 13, r.int(9, 13), ALTURA); macchia(x0(), r.int(15, 17), r.int(6, 10), ALTURA); for (let i = 0; i < 3; i++) macchia(x0(), y0(), r.int(3, 6), BOSCO); for (let i = 0; i < 3; i++) macchia(x0(), y0(), r.int(2, 4), ROCCIA); }
  // intorno a ciò che si costruisce resta libero, e così le due basi
  const libera = (x, y, w, h) => { for (let a = floor(x - w); a < x + w; a++) for (let b = floor(y - h); b < y + h; b++) if (dentro(a, b) && T[ix(a, b)] !== PONTE) T[ix(a, b)] = ERBA; };
  if (tipo === 'fiume') for (const d of [...D, ...P]) for (let a = d.x - 1; a < d.x + 1; a++) for (let b = d.y - 1; b < d.y + 1; b++) if ([ACQUA, PONTE].includes(T[ix(a, b)])) return null;
  const acq = tipo === 'fiume' && T.map(v => v === ACQUA); for (const d of D) libera(d.x, d.y, 2, 2); for (const p of P) libera(p.x, p.y, 2, 2); for (let y = 0; y < LY; y++) for (let x = 0; x < LX; x++) if (y > 18 || y < 7) T[ix(x, y)] = ERBA; if (acq) acq.forEach((v, i) => { if (v) T[i] = ACQUA; });
  // due sentieri che serpeggiano da una base all'altra
  let sx = tipo === 'fiume' ? bx : r.int(3, 9); for (let y = 18; y > 6; y--) { if (tipo !== 'fiume' && r() < .4) sx = max(3, min(13, sx + r.pick([-1, 1]))); for (const a of [sx - 1, sx, sx + 1]) if ([BOSCO, ROCCIA].includes(T[ix(a, y)])) put(a, y, ERBA); }
  // controllo: un varco largo due caselle fra tutto ciò che conta, con tutto costruito
  const O = new Uint8Array(N); for (const d of [...D, ...P]) for (let a = d.x - 1; a < d.x + 1; a++) for (let b = d.y - 1; b < d.y + 1; b++) O[ix(a, b)] = 1; for (const [x, y] of COMANDO) for (let a = x - 2; a < x + 2; a++) for (let b = y - 1; b < y + 1; b++) O[ix(a, b)] = 1;
  const ok = (x, y) => dentro(x, y) && !O[ix(x, y)] && [ERBA, ALTURA, PONTE].includes(T[ix(x, y)]), lar = (x, y) => ok(x, y) && ok(x + 1, y) && ok(x, y + 1) && ok(x + 1, y + 1), V = new Uint8Array(N), C = [[8, 21]]; V[ix(8, 21)] = 1; if (!lar(8, 21)) return null;
  while (C.length) { const [x, y] = C.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (lar(x + a, y + b) && !V[ix(x + a, y + b)]) { V[ix(x + a, y + b)] = 1; C.push([x + a, y + b]); } }
  if (!V[ix(8, 3)]) return null; for (const d of D) { let v = 0; for (let a = d.x - 3; a <= d.x + 1; a++) for (let b = d.y - 3; b <= d.y + 1; b++) if (dentro(a, b) && V[ix(a, b)]) v++; if (v < 2) return null; }
  const n = v => T.filter(t => t === v).length; if (n(BOSCO) < 10 || (tipo !== 'fiume' && n(ROCCIA) < 4)) return null;
  return { tipo, seme, T, D, P };
}
// ---------- chi passa dove ----------
// O = caselle occupate da edifici; veic: i mezzi non entrano nei boschi
export const passa = (T, O, i, veic) => !O[i] && T[i] !== ROCCIA && T[i] !== ACQUA && !(veic && T[i] === BOSCO);
export function griglia(T, O, veic) { const G = new Uint8Array(N); for (let i = 0; i < N; i++) G[i] = passa(T, O, i, veic) ? 1 : 0; return G; }
export const libero = (G, x, y) => x >= 0 && y >= 0 && x < LX && y < LY && G[floor(y) * LX + floor(x)] === 1;
// un corpo largo r va dritto da a a b senza toccare niente?
export function dritto(G, ax, ay, bx, by, r = .36) { const dx = bx - ax, dy = by - ay, d = hypot(dx, dy); if (d < .01) return true; const n = Math.ceil(d / .3), ox = -dy / d * r, oy = dx / d * r; for (let i = 0; i <= n; i++) { const x = ax + dx * i / n, y = ay + dy * i / n; if (!libero(G, x, y) || !libero(G, x + ox, y + oy) || !libero(G, x - ox, y - oy)) return false; } return true; }
export function vicinoLibero(G, x, y) { x = max(.5, min(LX - .5, x)); y = max(.5, min(LY - .5, y)); if (libero(G, x, y)) return [x, y]; let b = null, bd = 1e9; for (let i = 0; i < N; i++) if (G[i]) { const cx = i % LX + .5, cy = floor(i / LX) + .5, d = hypot(cx - x, cy - y); if (d < bd) { bd = d; b = [cx, cy]; } } return b; }
const V8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]];
// strada più breve (A*), con un costo in più per casella (extra), poi raddrizzata. Restituisce i punti dopo la partenza, o null
const gS = new Float64Array(N), da = new Int16Array(N), chiuso = new Uint8Array(N);
export function strada(G, T, ax, ay, bx, by, extra) {
  const p = vicinoLibero(G, ax, ay), z = vicinoLibero(G, bx, by); if (!p || !z) return null; if (!extra && dritto(G, ax, ay, z[0], z[1]) && !T.includes(9)) return [z];
  const s = casella(p[0], p[1]), e = casella(z[0], z[1]), ex = e % LX, ey = floor(e / LX), h = i => { const a = abs(i % LX - ex), b = abs(floor(i / LX) - ey); return max(a, b) + .42 * min(a, b); }; gS.fill(1e9); da.fill(-1); chiuso.fill(0); gS[s] = 0;
  const Q = [[h(s), s]]; const spingi = q => { let i = Q.push(q) - 1; while (i) { const k = (i - 1) >> 1; if (Q[k][0] <= Q[i][0]) break; [Q[k], Q[i]] = [Q[i], Q[k]]; i = k; } }, tira = () => { const v = Q[0], l = Q.pop(); if (Q.length) { Q[0] = l; let i = 0; for (;;) { let k = 2 * i + 1; if (k >= Q.length) break; if (k + 1 < Q.length && Q[k + 1][0] < Q[k][0]) k++; if (Q[i][0] <= Q[k][0]) break; [Q[k], Q[i]] = [Q[i], Q[k]]; i = k; } } return v; };
  while (Q.length) { const [, i] = tira(); if (chiuso[i]) continue; chiuso[i] = 1; if (i === e) break; const x = i % LX, y = floor(i / LX); for (const [dx, dy, c] of V8) { const X = x + dx, Y = y + dy; if (!dentro(X, Y)) continue; const j = ix(X, Y); if (!G[j] || chiuso[j] || (dx && dy && (!G[ix(X, y)] || !G[ix(x, Y)]))) continue; let k = c * (T[j] === ALTURA ? 1.25 : T[j] === BOSCO ? 1.35 : 1) + (extra ? extra[j] : 0); if (!G[ix(max(0, X - 1), Y)] || !G[ix(min(LX - 1, X + 1), Y)]) k += .15; const g = gS[i] + k; if (g < gS[j]) { gS[j] = g; da[j] = i; spingi([g + h(j), j]); } } }
  if (e !== s && da[e] < 0) return null; const L = []; for (let i = e; i >= 0 && i !== s; i = da[i]) L.push([i % LX + .5, floor(i / LX) + .5]); L.reverse(); if (L.length) L[L.length - 1] = z; else L.push(z);
  return raddrizza(G, [ax, ay], L, extra);
}
export function raddrizza(G, p, L, extra) { const R = []; let a = p, i = 0; const caro = (u, v) => { if (!extra) return false; const n = Math.ceil(hypot(v[0] - u[0], v[1] - u[1]) * 2); let c = 0; for (let k = 0; k <= n; k++) c = max(c, extra[casella(u[0] + (v[0] - u[0]) * k / n, u[1] + (v[1] - u[1]) * k / n)]); return c > .5; }; while (i < L.length) { let j = i; for (let k = min(L.length - 1, i + 14); k > i; k--) if (dritto(G, a[0], a[1], L[k][0], L[k][1]) && !caro(a, L[k])) { j = k; break; } R.push(L[j]); a = L[j]; i = j + 1; } return R; }
// ---------- vista ----------
// la roccia ferma lo sguardo e il tiro diretto; il bosco lascia passare ma nasconde chi c'è dentro
export function siVede(T, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, n = Math.ceil(hypot(dx, dy) / .35), fine = casella(bx, by), inizio = casella(ax, ay); for (let i = 1; i < n; i++) { const c = casella(ax + dx * i / n, ay + dy * i / n); if (T[c] === ROCCIA && c !== fine && c !== inizio) return false; } return true; }
const memo = new WeakMap();
export function vistaDa(m, c, r) { let M = memo.get(m); if (!M) memo.set(m, M = new Map()); const k = c * 100 + Math.round(r * 2); let v = M.get(k); if (!v) { const x = c % LX + .5, y = floor(c / LX) + .5, L = []; for (let b = max(0, floor(y - r)); b < min(LY, y + r); b++) for (let a = max(0, floor(x - r)); a < min(LX, x + r); a++) if (hypot(a + .5 - x, b + .5 - y) <= r + .2 && siVede(m.T, x, y, a + .5, b + .5)) L.push(ix(a, b)); M.set(k, v = Uint16Array.from(L)); } return v; }
