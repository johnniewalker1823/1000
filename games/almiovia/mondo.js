// La pianta: stanze, muri sottili, porte, finestre, mobili; vista, strade e suono. Nessun disegno qui dentro.
// 1 casella = 1 metro. I muri stanno sui bordi delle caselle. Le porte sono aperte o chiuse secondo D (vettore dello stato: 0 chiusa, 1 aperta, 2 abbattuta).
import { rng } from '../../js/util.js';
const { floor, abs, min, max, hypot, sin, cos, sqrt } = Math;
export const MURO = 1, VETRO = 2, VARCO = 3, PORTA = 10, F = 4; // F = caselle fini per metro
// nome, misure, altezza (1 basso: ripara ma si vede sopra; 2 alto: copre la vista), dove sta
export const MOBILI = { letto: [2, 2, 1, 'm'], lettino: [1, 2, 1, 'm'], armadio: [2, 1, 2, 'm'], divano: [2, 1, 1, 'm'], poltrona: [1, 1, 1, 'm'], tavolino: [1, 1, 1, 'c'], tv: [2, 1, 1, 'm'], tavolo: [2, 1, 1, 'c'], tavolone: [3, 2, 1, 'c'], cucina: [3, 1, 1, 'm'], frigo: [1, 1, 2, 'm'], scrivania: [2, 1, 1, 'q'], libreria: [2, 1, 2, 'm'], scaffale: [3, 1, 2, 'q'], pianta: [1, 1, 1, 'm'], casse: [1, 1, 1, 'q'], cassone: [2, 1, 2, 'q'], vasca: [2, 1, 1, 'm'], lavabo: [1, 1, 1, 'm'], wc: [1, 1, 1, 'm'], bancone: [3, 1, 1, 'c'], colonna: [1, 1, 2, 'c'], tondo: [1, 1, 1, 'c'], server: [1, 1, 2, 'm'], banco: [2, 1, 1, 'm'], auto: [2, 4, 1, 'c'], furgone: [2, 5, 2, 'c'], cespuglio: [1, 1, 1, 'q'], panca: [2, 1, 1, 'q'], biliardo: [3, 2, 1, 'c'], vetrina: [2, 1, 1, 'c'], barile: [1, 1, 1, 'm'], brandina: [1, 2, 1, 'm'], macchina: [2, 2, 2, 'q'] };
export const ARREDO = {
  salotto: ['divano', 'tavolino', 'tv', 'libreria', 'poltrona', 'pianta'], cucina: ['cucina', 'frigo', 'tavolo', 'pianta'], camera: ['letto', 'armadio', 'scrivania', 'pianta'], cameretta: ['lettino', 'libreria', 'scrivania'], bagno: ['vasca', 'lavabo', 'wc'], ufficio: ['scrivania', 'scrivania', 'libreria', 'pianta', 'scrivania', 'armadio'], riunioni: ['tavolone', 'pianta', 'libreria'], corridoio: ['pianta'], atrio: ['bancone', 'pianta', 'panca', 'pianta', 'colonna'], deposito: ['scaffale', 'cassone', 'casse', 'casse', 'scaffale', 'cassone', 'casse'], officina: ['banco', 'macchina', 'barile', 'banco', 'casse', 'barile'], garage: ['auto', 'banco', 'barile', 'casse'], archivio: ['scaffale', 'scaffale', 'scrivania', 'scaffale'], bar: ['bancone', 'tondo', 'tondo', 'tondo', 'frigo', 'pianta'], negozio: ['vetrina', 'vetrina', 'bancone', 'libreria', 'pianta'], sala: ['biliardo', 'divano', 'tondo', 'tondo', 'pianta'], mensa: ['tavolo', 'tavolo', 'tavolo', 'banco', 'frigo'], server: ['server', 'server', 'server', 'server', 'scrivania'], cella: ['brandina', 'tavolino'], laboratorio: ['tavolone', 'banco', 'barile', 'banco', 'armadio'], ripostiglio: ['casse', 'cassone'], cortile: ['auto', 'cespuglio', 'casse', 'cespuglio'], vuota: [] };
export const NOMI = { salotto: 'Salotto', cucina: 'Cucina', camera: 'Camera', cameretta: 'Cameretta', bagno: 'Bagno', ufficio: 'Ufficio', riunioni: 'Sala riunioni', corridoio: 'Corridoio', atrio: 'Atrio', deposito: 'Deposito', officina: 'Officina', garage: 'Rimessa', archivio: 'Archivio', bar: 'Bar', negozio: 'Negozio', sala: 'Sala giochi', mensa: 'Mensa', server: 'Sala dei computer', cella: 'Stanzino', laboratorio: 'Laboratorio', ripostiglio: 'Ripostiglio', cortile: 'Cortile', vuota: 'Stanza', fuori: 'Fuori' };

// M: la missione scritta a mano o generata. Restituisce la pianta pronta.
export function crea(M) {
  const { W, H } = M, C = new Int16Array(W * H), V = new Int16Array((W + 1) * H), O = new Int16Array(W * (H + 1)), occ = new Uint8Array(W * H), r = rng(M.seme || 7), S = [{ x: 0, y: 0, w: W, h: H, k: 'fuori', n: 'Fuori', fuori: true }];
  for (const [x, y, w, h, k, n] of M.stanze) { const i = S.push({ x, y, w, h, k, n: n || NOMI[k] }) - 1; for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) C[b * W + a] = i; }
  const c = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : C[y * W + x], cortile = i => S[i].k === 'cortile';
  for (let y = 0; y < H; y++) for (let x = 0; x <= W; x++) { const a = c(x - 1, y), b = c(x, y); if (a !== b || x === 0 || x === W) V[y * (W + 1) + x] = MURO; }
  for (let y = 0; y <= H; y++) for (let x = 0; x < W; x++) { const a = c(x, y - 1), b = c(x, y); if (a !== b || y === 0 || y === H) O[y * W + x] = MURO; }
  const P = []; for (const [x, y, o, t = ''] of M.porte) { if (t === 'v') { o ? O[y * W + x] = VARCO : V[y * (W + 1) + x] = VARCO; continue; } const i = P.push({ i: P.length, x, y, o, t, a: o ? c(x, y - 1) : c(x - 1, y), b: c(x, y), cx: o ? x + .5 : x, cy: o ? y : y + .5 }) - 1; o ? O[y * W + x] = PORTA + i : V[y * (W + 1) + x] = PORTA + i; }
  for (const [x, y, o] of M.finestre || []) o ? O[y * W + x] = VETRO : V[y * (W + 1) + x] = VETRO;
  const m = { W, H, C, V, O, occ, S, P, mob: [] };
  // arredamento: le persone e le porte restano libere, e ogni stanza resta tutta percorribile
  const tieni = new Set(), T = (x, y) => tieni.add(floor(y) * W + floor(x));
  for (const e of [...M.nemici || [], ...M.civili || []]) { T(e.x, e.y); for (const q of e.alt || []) T(q[0], q[1]); for (const q of e.r || []) T(q[0], q[1]); if (e.osta) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) T(e.x + a, e.y + b); }
  for (const o of M.oggetti || []) { T(o.x, o.y); } for (const q of M.partenze) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) T(q[0] + a, q[1] + b); for (const q of M.uscite || []) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) T(q[0] + a, q[1] + b);
  const vicinoPorta = (x, y) => { for (const p of [...P, ...M.porte.filter(q => q[3] === 'v').map(q => ({ x: q[0], y: q[1], o: q[2] }))]) { const L = p.o ? [[p.x, p.y - 1], [p.x, p.y], [p.x, p.y - 2], [p.x, p.y + 1], [p.x - 1, p.y - 1], [p.x + 1, p.y - 1], [p.x - 1, p.y], [p.x + 1, p.y]] : [[p.x - 1, p.y], [p.x, p.y], [p.x - 2, p.y], [p.x + 1, p.y], [p.x - 1, p.y - 1], [p.x - 1, p.y + 1], [p.x, p.y - 1], [p.x, p.y + 1]]; if (L.some(q => q[0] === x && q[1] === y)) return true; } return false; };
  const V_ = (x, y) => V[y * (W + 1) + x], O_ = (x, y) => O[y * W + x], intera = s => { const Q = [], v = new Set(); let n = 0; for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) if (!occ[y * W + x] && c(x, y) === s.i) { n++; if (!Q.length) Q.push([x, y]); } if (!n) return false; v.add(Q[0][1] * W + Q[0][0]); while (Q.length) { const [x, y] = Q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b, k = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= H || v.has(k) || occ[k] || C[k] !== s.i) continue; v.add(k); Q.push([X, Y]); } } return v.size === n; };
  const metti = (n, x, y, w, h, giro) => { for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) occ[b * W + a] = MOBILI[n][2]; m.mob.push({ n, x, y, w, h, giro, s: r.int(1, 1e6) }); };
  const cabe = (s, x, y, w, h) => { for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) { if (a < 0 || b < 0 || a >= W || b >= H || C[b * W + a] !== s.i || occ[b * W + a] || tieni.has(b * W + a) || vicinoPorta(a, b)) return false; if (a > x && V_(a, b)) return false; if (b > y && O_(a, b)) return false; } return true; };
  const togli = q => { for (let b = q.y; b < q.y + q.h; b++) for (let a = q.x; a < q.x + q.w; a++) occ[b * W + a] = 0; m.mob.pop(); };
  S.forEach((s, i) => { s.i = i; });
  for (const [n, x, y, w, h, g] of M.mobili || []) metti(n, x, y, w || MOBILI[n][0], h || MOBILI[n][1], g || 0);
  for (const s of S) {
    if (s.fuori) continue; let resta = s.w * s.h * (s.k === 'corridoio' ? .08 : .36);
    for (const n of ARREDO[s.k] || []) { const [w0, h0, , dove] = MOBILI[n]; if (resta < w0 * h0 * .8) continue;
      for (let k = 0; k < 40; k++) {
        const l = r.int(0, 3), gir = l % 2, w = gir ? h0 : w0, h = gir ? w0 : h0; let x = r.int(s.x, s.x + s.w - w), y = r.int(s.y, s.y + s.h - h);
        if (dove === 'm' || dove === 'q' && k < 20) { if (l === 0) y = s.y; else if (l === 1) x = s.x + s.w - w; else if (l === 2) y = s.y + s.h - h; else x = s.x; } else if (s.w > 4 && s.h > 4 && (x === s.x || y === s.y || x + w === s.x + s.w || y + h === s.y + s.h) && k < 30) continue;
        if (!cabe(s, x, y, w, h)) continue; metti(n, x, y, w, h, l); if (!intera(s)) { togli(m.mob.at(-1)); continue; } resta -= w0 * h0; break;
      } }
  }
  naviga(m); m.angoli = spigoli(m); return m;
}
// caselle fini in cui può stare il centro di una persona
function naviga(m) {
  const { W, H, V, O, occ } = m, w = W * F, h = H * F, N = new Uint8Array(w * h).fill(1), lon = .29;
  const via = (x0, y0, x1, y1) => { for (let b = max(0, floor((y0 - lon) * F)); b < min(h, (y1 + lon) * F); b++) for (let a = max(0, floor((x0 - lon) * F)); a < min(w, (x1 + lon) * F); a++) { const x = (a + .5) / F, y = (b + .5) / F, dx = max(x0 - x, 0, x - x1), dy = max(y0 - y, 0, y - y1); if (dx * dx + dy * dy < lon * lon) N[b * w + a] = 0; } };
  for (let y = 0; y < H; y++) for (let x = 0; x <= W; x++) { const v = V[y * (W + 1) + x]; if (v === MURO || v === VETRO) via(x, y, x, y + 1); }
  for (let y = 0; y <= H; y++) for (let x = 0; x < W; x++) { const v = O[y * W + x]; if (v === MURO || v === VETRO) via(x, y, x + 1, y); }
  for (const q of m.mob) via(q.x + .12, q.y + .12, q.x + q.w - .12, q.y + q.h - .12);
  m.fw = w; m.fh = h; m.nav = N; const K = m.costo = new Float32Array(w * h).fill(1); for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) if (N[b * w + a]) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = a + i, y = b + j; if (x < 0 || y < 0 || x >= w || y >= h || !N[y * w + x]) K[b * w + a] = 1.5; }
}
const spigoli = m => { const { W, H, V, O, occ } = m, L = [], t = v => v && v !== VARCO && v !== VETRO; for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) { const a = y > 0 && t(V[(y - 1) * (W + 1) + x]), b = y < H && t(V[y * (W + 1) + x]), c = x > 0 && t(O[y * W + x - 1]), d = x < W && t(O[y * W + x]), o = (i, j) => i >= 0 && j >= 0 && i < W && j < H && occ[j * W + i] === 2, n = o(x - 1, y - 1) + o(x, y - 1) + o(x - 1, y) + o(x, y); if ((a || b || c || d) && !(a && b && !c && !d) && !(c && d && !a && !b) || n === 1 || n === 3) L.push(x, y); } for (const p of m.P) L.push(p.x, p.y, p.o ? p.x + 1 : p.x, p.o ? p.y : p.y + 1); return L; };

export const libera = (m, x, y) => { const a = floor(x * F), b = floor(y * F); return a >= 0 && b >= 0 && a < m.fw && b < m.fh && m.nav[b * m.fw + a] === 1; };
// il punto libero più vicino
export function vicina(m, x, y, R = 3) { if (libera(m, x, y)) return [x, y]; const a0 = floor(x * F), b0 = floor(y * F); let z = null, d = 1e9; for (let k = 1; k <= R * F; k++) { for (let b = -k; b <= k; b++) for (let a = -k; a <= k; a++) { if (max(abs(a), abs(b)) !== k) continue; const X = a0 + a, Y = b0 + b; if (X < 0 || Y < 0 || X >= m.fw || Y >= m.fh || !m.nav[Y * m.fw + X]) continue; const px = (X + .5) / F, py = (Y + .5) / F, q = hypot(px - x, py - y); if (q < d) { d = q; z = [px, py]; } } if (z && k / F > d) break; } return z; }
// si può andare diritti?
export function diritto(m, x0, y0, x1, y1) { const d = hypot(x1 - x0, y1 - y0), n = max(1, Math.ceil(d / .1)); for (let i = 1; i <= n; i++) if (!libera(m, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }
const mucchio = () => { const A = [], B = []; return { get n() { return A.length; }, su(k, v) { let i = A.length; A.push(k); B.push(v); while (i) { const p = (i - 1) >> 1; if (A[p] <= k) break; A[i] = A[p]; B[i] = B[p]; i = p; } A[i] = k; B[i] = v; }, giu() { const v = B[0], k = A.pop(), w = B.pop(), n = A.length; if (n) { let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && A[c + 1] < A[c]) c++; if (A[c] >= k) break; A[i] = A[c]; B[i] = B[c]; i = c; } A[i] = k; B[i] = w; } return v; } }; };
const VIC = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]];
// strada più corta che gira attorno a tutto; evita: funzione (indice porta) → vero se di lì non si passa
export function strada(m, x0, y0, x1, y1, evita, extra) {
  const a = vicina(m, x0, y0), z = vicina(m, x1, y1); if (!a || !z) return null; if (!evita && !extra && diritto(m, a[0], a[1], z[0], z[1])) return [a, z]; const { fw: w, fh: h, nav, costo } = m, G = m.g_ ||= new Float32Array(w * h), D = m.d_ ||= new Int32Array(w * h), U = m.u_ ||= new Int32Array(w * h), giro = m.giro_ = (m.giro_ || 0) + 1, q = mucchio(), s = floor(a[1] * F) * w + floor(a[0] * F), t = floor(z[1] * F) * w + floor(z[0] * F), tx = t % w, ty = floor(t / w);
  G[s] = 0; U[s] = giro; D[s] = -1; q.su(0, s); const bloc = evita && new Set(m.P.filter(p => evita(p.i)).flatMap(p => { const L = []; for (let k = 0; k < F; k++) for (const d of [-1, 0]) L.push(p.o ? (p.y * F + d) * w + p.x * F + k : (p.y * F + k) * w + p.x * F + d); return L; })), chiusi = m.c_ ||= new Int32Array(w * h);
  while (q.n) { const i = q.giu(); if (i === t) break; if (chiusi[i] === giro) continue; chiusi[i] = giro; const x = i % w, y = floor(i / w); for (const [dx, dy, l] of VIC) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (!nav[j] || bloc?.has(j) || dx && dy && (!nav[y * w + X] || !nav[Y * w + x])) continue; const g = G[i] + l * costo[j] * (extra ? extra[floor(Y / F) * m.W + floor(X / F)] : 1); if (U[j] === giro && G[j] <= g) continue; U[j] = giro; G[j] = g; D[j] = i; const ax = abs(X - tx), ay = abs(Y - ty); q.su(g + max(ax, ay) + .4142 * min(ax, ay), j); } }
  if (U[t] !== giro) return null; const L = [z]; for (let i = D[t]; i > 0 && i !== s; i = D[i]) L.push([(i % w + .5) / F, (floor(i / w) + .5) / F]); L.push(a); L.reverse(); return extra ? sfoltisci(m, L) : liscia(m, L);
}
export function liscia(m, L) { const R = [L[0]]; let i = 0; while (i < L.length - 1) { let j = min(L.length - 1, i + 60); while (j > i + 1 && !diritto(m, L[i][0], L[i][1], L[j][0], L[j][1])) j--; R.push(L[j]); i = j; } return R; }
const sfoltisci = (m, L) => { const R = [L[0]]; let i = 0; while (i < L.length - 1) { let j = min(L.length - 1, i + 8); while (j > i + 1 && !diritto(m, L[i][0], L[i][1], L[j][0], L[j][1])) j--; R.push(L[j]); i = j; } return R; };
export const lunga = L => { let d = 0; for (let i = 1; i < L.length; i++) d += hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); return d; };
// il segno del dito diventa una strada vera: ogni punto va sul posto libero più vicino, e dove il dito salta un muro si gira attorno
export function segna(m, L) { const R = []; for (const [x, y] of L) { const p = vicina(m, x, y, 2); if (!p) continue; const z = R.at(-1); if (!z) { R.push(p); continue; } if (hypot(z[0] - p[0], z[1] - p[1]) < .1) continue; if (diritto(m, z[0], z[1], p[0], p[1])) R.push(p); else { const s = strada(m, z[0], z[1], p[0], p[1]); if (s) R.push(...s.slice(1)); } } return semplice(m, R); }
// meno punti, stessa forma
function semplice(m, L, e = .13) { if (L.length < 3) return L; const [a, z] = [L[0], L.at(-1)], dx = z[0] - a[0], dy = z[1] - a[1], l = hypot(dx, dy) || 1; let k = -1, d = e; for (let i = 1; i < L.length - 1; i++) { const q = l < .2 ? hypot(L[i][0] - a[0], L[i][1] - a[1]) : abs((L[i][0] - a[0]) * dy - (L[i][1] - a[1]) * dx) / l; if (q > d) { d = q; k = i; } } if (k < 0) { if (diritto(m, a[0], a[1], z[0], z[1])) return [a, z]; k = L.length >> 1; } return [...semplice(m, L.slice(0, k + 1), e), ...semplice(m, L.slice(k), e).slice(1)]; }

// ---- vista ---- quanto lontano arriva lo sguardo in una direzione (dx, dy di lunghezza 1)
export function raggio(m, D, x, y, dx, dy, R) {
  const { W, H, V, O, occ } = m; let cx = floor(x), cy = floor(y); const sx = dx > 0 ? 1 : -1, sy = dy > 0 ? 1 : -1, ix = dx ? abs(1 / dx) : 1e9, iy = dy ? abs(1 / dy) : 1e9; let tx = dx ? (dx > 0 ? cx + 1 - x : x - cx) * ix : 1e9, ty = dy ? (dy > 0 ? cy + 1 - y : y - cy) * iy : 1e9;
  for (; ;) { let t, v; if (tx < ty) { t = tx; if (t >= R) return R; v = V[cy * (W + 1) + (sx > 0 ? cx + 1 : cx)]; cx += sx; tx += ix; } else { t = ty; if (t >= R) return R; v = O[(sy > 0 ? cy + 1 : cy) * W + cx]; cy += sy; ty += iy; } if (v === MURO || v >= PORTA && !D[v - PORTA] || cx < 0 || cy < 0 || cx >= W || cy >= H) return t; if (occ[cy * W + cx] === 2) return t; }
}
export const vede = (m, D, x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, d = hypot(dx, dy); return d < .01 || raggio(m, D, x0, y0, dx / d, dy / d, d) >= d - .001; };
// c'è un mobile basso subito davanti a chi sta in (x1, y1)?
export const riparo = (m, x0, y0, x1, y1) => { const d = hypot(x1 - x0, y1 - y0); for (let k = .4; k < 1.5 && k < d - .7; k += .2) { const x = x1 + (x0 - x1) * k / d, y = y1 + (y0 - y1) * k / d; if (m.occ[floor(y) * m.W + floor(x)] === 1) return true; } return false; };
// la forma del campo visivo: punti del contorno
export function campo(m, D, x, y, a, half, R) {
  const A = [], n = Math.ceil(half * 2 / .09), tutto = half > 3.1; for (let i = 0; i <= n; i++) A.push(-half + 2 * half * i / n); const L = m.angoli; for (let i = 0; i < L.length; i += 2) { const dx = L[i] - x, dy = L[i + 1] - y; if (dx * dx + dy * dy > R * R) continue; let q = Math.atan2(dy, dx) - a; q = Math.atan2(sin(q), cos(q)); if (abs(q) < half) A.push(q - .0008, q + .0008); } A.sort((p, q) => p - q); const P = tutto ? [] : [x, y]; for (const q of A) { const c = cos(a + q), s = sin(a + q), d = raggio(m, D, x, y, c, s, R); P.push(x + c * d, y + s * d); } return P;
}
// ---- suono ---- distanza percorsa dal rumore, casella per casella: le porte chiuse e i vetri lo smorzano, i muri lo fermano
export function sente(m, D, x, y, R) {
  const { W, H, V, O } = m, G = new Float32Array(W * H).fill(1e9), q = mucchio(), s = floor(y) * W + floor(x), passa = v => v === MURO ? 9 : v === VETRO ? 5 : v >= PORTA && !D[v - PORTA] ? 4 : 0; G[s] = 0; q.su(0, s);
  while (q.n) { const i = q.giu(), g = G[i]; if (g > R) break; const cx = i % W, cy = floor(i / W); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = cx + dx, Y = cy + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const d = g + 1 + passa(dx ? V[cy * (W + 1) + max(cx, X)] : O[max(cy, Y) * W + cx]), j = Y * W + X; if (d < G[j] && d <= R) { G[j] = d; q.su(d, j); } } } return G;
}
export const stanza = (m, x, y) => m.C[floor(y) * m.W + floor(x)] || 0;
// la prima porta attraversata andando diritti da a a b: [indice, frazione del tratto]
export function porteFra(m, x0, y0, x1, y1) { const R = []; for (const p of m.P) { if (p.o) { if ((y0 < p.y) === (y1 < p.y)) continue; const k = (p.y - y0) / (y1 - y0), x = x0 + (x1 - x0) * k; if (x > p.x && x < p.x + 1) R.push([p.i, k]); } else { if ((x0 < p.x) === (x1 < p.x)) continue; const k = (p.x - x0) / (x1 - x0), y = y0 + (y1 - y0) * k; if (y > p.y && y < p.y + 1) R.push([p.i, k]); } } return R.sort((a, b) => a[1] - b[1]); }
