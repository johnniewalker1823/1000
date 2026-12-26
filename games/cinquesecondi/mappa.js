// Edifici generati, uguali per le due squadre (metà ruotata di mezzo giro). Muri sui lati delle caselle. Niente disegno qui.
export const LX = 12, LY = 16, MURO = 1, PORTA = 2, VETRO = 3, F = 8;
const { floor, min, max, abs, hypot, round } = Math;
// lati: V[y*(LX+1)+x] fra (x-1,y) e (x,y); O[y*LX+x] fra (x,y-1) e (x,y)
const iv = (x, y) => y * (LX + 1) + x, io = (x, y) => y * LX + x, ic = io;
// mobili: [nome, larghezza, altezza, alto?]
const ARREDO = {
  ufficio: [['scrivania', 2, 1, 0], ['scrivania', 1, 2, 0], ['armadio', 1, 1, 1], ['scrivania', 2, 1, 0]],
  riunioni: [['tavolo', 2, 2, 0], ['armadio', 1, 1, 1], ['pianta', 1, 1, 0]],
  archivio: [['scaffale', 2, 1, 1], ['scaffale', 2, 1, 1], ['scaffale', 1, 2, 1], ['casse', 1, 1, 0]],
  deposito: [['casse', 1, 1, 0], ['casse', 2, 1, 0], ['pila', 1, 1, 1], ['casse', 1, 1, 0], ['pila', 1, 1, 1]],
  ristoro: [['bancone', 2, 1, 0], ['tondo', 1, 1, 0], ['frigo', 1, 1, 1], ['tondo', 1, 1, 0]],
  atrio: [['divano', 2, 1, 0], ['colonna', 1, 1, 1], ['divano', 1, 2, 0], ['pianta', 1, 1, 0], ['colonna', 1, 1, 1]],
  officina: [['banco', 2, 1, 0], ['banco', 1, 2, 0], ['armadio', 1, 1, 1], ['casse', 1, 1, 0]],
  corridoio: [['pianta', 1, 1, 0]]
};
export function genera(r, mis = 'elimina', n = 4, lato = 0) { for (let k = 0; k < 4000; k++) { const m = tenta(r, mis, n, lato); if (m) return m; } return null; }

// un tentativo solo: nullo se l'edificio non è venuto bene
export function tenta(r, mis, n, lato) {
  const HY = LY / 2, R = [], pick = (a, b) => r.int(a, b);
  const taglia = (x, y, w, h, d) => {
    if (d && w >= 8 && r() < .3) { const c = pick(3, w - 5); taglia(x, y, c, h, d - 1); R.push([x + c, y, 2, h, 'corridoio']); taglia(x + c + 2, y, w - c - 2, h, d - 1); return; }
    const a = w >= 6, b = h >= 6; if (!d || (!a && !b) || (w * h < 26 && r() < .35)) { R.push([x, y, w, h]); return; }
    if (a && (!b || w > h || r() < .4)) { const c = pick(3, w - 3); taglia(x, y, c, h, d - 1); taglia(x + c, y, w - c, h, d - 1); } else { const c = pick(3, h - 3); taglia(x, y, w, c, d - 1); taglia(x, y + c, w, h - c, d - 1); }
  };
  taglia(0, 0, LX, HY, 3); const nr = R.length; if (nr < 4 || nr > 7) return null;
  // stanza di ogni casella: 0..nr-1 sopra, nr.. sotto, poi quelle di mezzo unite
  const C = new Array(LX * LY); R.forEach(([x, y, w, h], i) => { for (let a = x; a < x + w; a++) for (let b = y; b < y + h; b++) { C[ic(a, b)] = i; C[ic(LX - 1 - a, LY - 1 - b)] = i + nr; } });
  const mezzo = R.map((q, i) => [i, min(q[0] + q[2], LX - q[0]) - max(q[0], LX - q[0] - q[2]), q]).filter(([, o, q]) => q[1] + q[3] === HY && o >= 2).sort((a, b) => b[1] - a[1])[0];
  let sala = -1; if (mezzo && (mis === 'difendi' || r() < .8)) { sala = mezzo[0]; for (let k = 0; k < C.length; k++) if (C[k] === sala + nr) C[k] = sala; } if (mis === 'difendi' && (sala < 0 || C.filter(c => c === sala).length > 40)) return null;
  const spec = c => c === sala ? c : c < nr ? c + nr : c - nr, V = new Uint8Array((LX + 1) * LY), O = new Uint8Array(LX * (LY + 1)), M = new Map();
  for (let y = 0; y < LY; y++) for (let x = 0; x <= LX; x++) { const a = x ? C[ic(x - 1, y)] : -1, b = x < LX ? C[ic(x, y)] : -1; if (a !== b) { V[iv(x, y)] = MURO; if (a >= 0 && b >= 0) nota(a, b, [0, x, y]); } }
  for (let y = 0; y <= LY; y++) for (let x = 0; x < LX; x++) { const a = y ? C[ic(x, y - 1)] : -1, b = y < LY ? C[ic(x, y)] : -1; if (a !== b) { O[io(x, y)] = MURO; if (a >= 0 && b >= 0) nota(a, b, [1, x, y]); } }
  function nota(a, b, e) { const k = min(a, b) + ',' + max(a, b); (M.get(k) || M.set(k, []).get(k)).push(e); }
  const metti = ([o, x, y], t) => { if (o) { O[io(x, y)] = t; O[io(LX - 1 - x, LY - y)] = t; } else { V[iv(x, y)] = t; V[iv(LX - x, LY - 1 - y)] = t; } }, che = ([o, x, y]) => o ? O[io(x, y)] : V[iv(x, y)];
  const fatte = new Set(), chiave = (a, b) => min(a, b) + ',' + max(a, b);
  for (const [k, L] of M) {
    if (fatte.has(k)) continue; const [a, b] = k.split(',').map(Number); fatte.add(k); fatte.add(chiave(spec(a), spec(b)));
    // si preferisce non mettere la porta proprio nell'angolo
    const cen = L.filter(e => L.some(f => f[0] === e[0] && f[1] === e[1] - e[0] && f[2] === e[2] - 1 + e[0]) && L.some(f => f[0] === e[0] && f[1] === e[1] + e[0] && f[2] === e[2] + 1 - e[0])), Q = cen.length ? cen : L;
    if (r() < .88) { const e = r.pick(Q); metti(e, PORTA); if (L.length >= 5 && r() < .5) { const f = r.pick(L.filter(f => abs(f[1] - e[1]) + abs(f[2] - e[2]) >= 3)); if (f) metti(f, PORTA); } }
    if (r() < .5) for (const e of [r.pick(L)]) { if (che(e) !== MURO) continue; metti(e, VETRO); const f = L.find(f => f[0] === e[0] && abs(f[1] - e[1]) + abs(f[2] - e[2]) === 1 && che(f) === MURO); if (f && r() < .6) metti(f, VETRO); }
  }
  // stanze: che cosa sono
  const N = Array.from({ length: nr * 2 }, (_, i) => ({ t: '', c: [] })); C.forEach((c, k) => N[c].c.push([k % LX, floor(k / LX)]));
  const usi = r.shuffle(['ufficio', 'archivio', 'riunioni', 'deposito', 'ristoro', 'officina', 'ufficio']); for (let i = 0; i < nr; i++) { const t = R[i][4] || (i === sala ? r.pick(['atrio', 'atrio', 'deposito', 'officina']) : usi[i % usi.length]); N[i].t = t; if (i !== sala) N[i + nr].t = t; }
  // mobili
  const occ = new Uint8Array(LX * LY), libero = new Uint8Array(LX * LY), P = [];
  for (let y = 0; y < LY; y++) for (let x = 0; x < LX; x++) { if (V[iv(x, y)] === PORTA || V[iv(x + 1, y)] === PORTA || O[io(x, y)] === PORTA || O[io(x, y + 1)] === PORTA) libero[ic(x, y)] = 1; }
  for (let i = 0; i < nr; i++) {
    const c = N[i].c.filter(([, y]) => y < HY || i === sala), A = c.length; if (!A) continue; const L = ARREDO[N[i].t], q = N[i].t === 'corridoio' ? (r() < .5 ? 1 : 0) : max(1, round((i === sala ? A / 2 : A) / 6 + r() * .8));
    for (let j = 0, f = 0; j < q && f < 40; f++) {
      const [nome, w, h, alto] = L[(j + f) % L.length], [x, y] = r.pick(c), K = []; let ok = 1; for (let a = x; a < x + w; a++) for (let b = y; b < y + h; b++) { if (a >= LX || b >= LY || C[ic(a, b)] !== i || occ[ic(a, b)] || libero[ic(a, b)]) ok = 0; else K.push([a, b]); }
      if (!ok) continue; const S = K.map(([a, b]) => [LX - 1 - a, LY - 1 - b]); if (S.some(([a, b]) => K.some(([c, d]) => c === a && d === b) || occ[ic(a, b)])) continue;
      const v = 1 + alto; for (const [a, b] of [...K, ...S]) occ[ic(a, b)] = v; if (!unito(occ, V, O)) { for (const [a, b] of [...K, ...S]) occ[ic(a, b)] = 0; continue; }
      const s = r.int(0, 999); P.push({ n: nome, x, y, w, h, alto, s }, { n: nome, x: LX - x - w, y: LY - y - h, w, h, alto, s, giro: 1 }); j++;
    }
  }
  if (!unito(occ, V, O)) return null;
  const m = { V: [...V], O: [...O], C, N: N.map(q => q.t), occ: [...occ], P, mis, sala, lato }; prepara(m);
  // nessun passaggio unico: tolta una porta qualunque si deve arrivare lo stesso
  for (const [A, nn] of [[V, 0], [O, 1]]) for (let k = 0; k < A.length; k++) if (A[k] === PORTA) { A[k] = MURO; const ok = arriva(occ, V, O); A[k] = PORTA; if (!ok) return null; }
  // partenze
  const lib = (y0, y1, f) => { const L = []; for (let y = y0; y <= y1; y++) for (let x = 0; x < LX; x++) if (!occ[ic(x, y)] && (!f || f(x, y))) L.push([x + .5, y + .5]); return L; };
  const scegli = (L, n, d, no = []) => { const Q = []; for (const p of r.shuffle(L)) { if (Q.length >= n) break; if (Q.every(q => hypot(q[0] - p[0], q[1] - p[1]) >= d) && no.every(q => !vede(m, p[0], p[1], q[0], q[1]))) Q.push(p); } return Q.length === n ? Q : null; };
  const gira = L => L.map(([x, y]) => [LX - x, LY - y]); let a, b;
  if (mis === 'elimina') { a = scegli(lib(13, 15), n, 1.6); if (!a) return null; b = gira(a); if (a.some(p => b.some(q => vede(m, ...p, ...q)))) return null; }
  else if (mis === 'difendi') { // lato = chi difende; n = chi difende, chi attacca ne ha una in più
    const w = scegli(lib(4, 11, (x, y) => C[ic(x, y)] === sala || y < 7), n, 1.6); if (!w || w.filter(p => C[ic(floor(p[0]), floor(p[1]))] === sala).length < 2) return null; const z = scegli(lib(13, 15), n + 1, 1.3, w); if (!z) return null; [a, b] = lato === 0 ? [gira(w), gira(z)] : [z, w];
  } else { // scorta: lato = chi accompagna; la persona da portare fuori è l'ultima
    const z = scegli(lib(13, 15), n + 1, 1.3); if (!z) return null; z.sort((p, q) => abs(q[0] - 6) - abs(p[0] - 6)); const w = scegli(lib(3, 7), n - 1, 1.6, z); if (!w) return null; const u = [0, 1, 2, 3].filter(x => !occ[ic(x, 0)]), v = [8, 9, 10, 11].filter(x => !occ[ic(x, 0)]); if (!u.length || !v.length) return null;
    let E = [[r.pick(u) + .5, .5], [r.pick(v) + .5, .5]]; if (lato === 0) { a = z; b = w; } else { a = gira(w); b = gira(z); E = gira(E); } m.uscite = E;
  }
  if (a.some(p => b.some(q => vede(m, ...p, ...q)))) return null; m.part = [a, b]; return m;
}
const passa = (V, O, x, y, d) => d === 0 ? x < LX - 1 && !ch(V[iv(x + 1, y)]) : d === 1 ? x > 0 && !ch(V[iv(x, y)]) : d === 2 ? y < LY - 1 && !ch(O[io(x, y + 1)]) : y > 0 && !ch(O[io(x, y)]), ch = t => t === MURO || t === VETRO, DX = [1, -1, 0, 0], DY = [0, 0, 1, -1];
function onda(occ, V, O, k0) { const S = new Uint8Array(LX * LY), Q = [k0]; S[k0] = 1; while (Q.length) { const k = Q.pop(), x = k % LX, y = floor(k / LX); for (let d = 0; d < 4; d++) if (passa(V, O, x, y, d)) { const j = ic(x + DX[d], y + DY[d]); if (!occ[j] && !S[j]) { S[j] = 1; Q.push(j); } } } return S; }
function unito(occ, V, O) { const k = occ.indexOf(0), S = onda(occ, V, O, k); for (let i = 0; i < S.length; i++) if (!S[i] && !occ[i]) return false; return true; }
function arriva(occ, V, O) { let a = -1, b = -1; for (let i = 0; i < LX; i++) { if (!occ[ic(i, LY - 1)]) a = ic(i, LY - 1); if (!occ[ic(i, 0)]) b = ic(i, 0); } return a >= 0 && b >= 0 && onda(occ, V, O, a)[b]; }

// ---- cose calcolate una volta: dove si può stare, scatole dei mobili ----
const BORDO = .07;
export function prepara(m) {
  const s = p => [p.x + BORDO, p.y + BORDO, p.x + p.w - BORDO, p.y + p.h - BORDO], X = { alti: m.P.filter(p => p.alto).map(s), bassi: m.P.filter(p => !p.alto).map(s) }; Object.defineProperty(m, 'X', { value: X, enumerable: false, configurable: true });
  X.V = Uint8Array.from(m.V); X.O = Uint8Array.from(m.O); const tutti = [...X.alti, ...X.bassi], W = LX * F, H = LY * F, L = X.lib = new Uint8Array((W + 1) * (H + 1));
  for (let j = 0; j <= H; j++) for (let i = 0; i <= W; i++) { const x = i / F, y = j / F; let ok = x > .3 && y > .3 && x < LX - .3 && y < LY - .3; if (ok) for (const [a, b, c, d] of tutti) if (hypot(max(a - x, 0, x - c), max(b - y, 0, y - d)) < .24) { ok = false; break; } if (ok) ok = lontano(X, x, y, .33); L[j * (W + 1) + i] = ok ? 1 : 0; }
  return m;
}
function lontano(X, x, y, r) { const a = floor(x), b = floor(y); for (let j = max(0, b - 1); j <= min(LY - 1, b + 1); j++) for (let i = max(0, a - 1); i <= min(LX, a + 2); i++) if (ch(X.V[iv(i, j)]) && hypot(x - i, max(j - y, 0, y - j - 1)) < r) return false; for (let j = max(0, b - 1); j <= min(LY, b + 2); j++) for (let i = max(0, a - 1); i <= min(LX - 1, a + 1); i++) if (ch(X.O[io(i, j)]) && hypot(max(i - x, 0, x - i - 1), y - j) < r) return false; return true; }
export const libero = (m, x, y) => x > 0 && y > 0 && x < LX && y < LY && m.X.lib[round(y * F) * (LX * F + 1) + round(x * F)] === 1;
export const stanza = (m, x, y) => m.C[ic(min(LX - 1, max(0, floor(x))), min(LY - 1, max(0, floor(y))))];
export const taglia = (x0, y0, dx, dy, [a, b, c, d]) => { let t0 = 0, t1 = 1; if (abs(dx) < 1e-9) { if (x0 < a || x0 > c) return -1; } else { let u = (a - x0) / dx, v = (c - x0) / dx; if (u > v) [u, v] = [v, u]; t0 = max(t0, u); t1 = min(t1, v); } if (abs(dy) < 1e-9) { if (y0 < b || y0 > d) return -1; } else { let u = (b - y0) / dy, v = (d - y0) / dy; if (u > v) [u, v] = [v, u]; t0 = max(t0, u); t1 = min(t1, v); } return t0 <= t1 ? t0 : -1; };
// si vedono? (muri e mobili alti fermano, vetri e porte no). Uguale nei due versi.
export function vede(m, x0, y0, x1, y1) {
  const X = m.X, dx = x1 - x0, dy = y1 - y0; if (dx) { const a = min(x0, x1), b = max(x0, x1); for (let k = floor(a) + 1; k <= b; k++) if (k > a && X.V[k + floor(y0 + dy * (k - x0) / dx) * (LX + 1)] === MURO) return false; }
  if (dy) { const a = min(y0, y1), b = max(y0, y1); for (let k = floor(a) + 1; k <= b; k++) if (k > a && X.O[floor(x0 + dx * (k - y0) / dy) + k * LX] === MURO) return false; }
  const a = min(x0, x1), b = max(x0, x1), c = min(y0, y1), d = max(y0, y1); for (const q of X.alti) if (q[0] < b && q[2] > a && q[1] < d && q[3] > c && taglia(x0, y0, dx, dy, q) >= 0) return false; return true;
}
// fin dove arriva lo sguardo in una direzione (per il disegno)
export function raggio(m, x, y, a, D) { const dx = Math.cos(a) * D, dy = Math.sin(a) * D, X = m.X; let t = 1; for (let k = 1; k < D + 2; k++) { if (dx) { const g = dx > 0 ? floor(x) + k : Math.ceil(x) - k, u = (g - x) / dx; if (u < t && g >= 0 && g <= LX) { const j = floor(y + dy * u); if (j >= 0 && j < LY && X.V[iv(g, j)] === MURO) t = u; } } if (dy) { const g = dy > 0 ? floor(y) + k : Math.ceil(y) - k, u = (g - y) / dy; if (u < t && g >= 0 && g <= LY) { const j = floor(x + dx * u); if (j >= 0 && j < LX && X.O[io(j, g)] === MURO) t = u; } } } for (const q of X.alti) { const u = taglia(x, y, dx, dy, q); if (u >= 0 && u < t) t = u; } return t * D; }
// riparato: chi sta giù ha un mobile basso fra sé e chi guarda, vicino a sé
export function riparo(m, x, y, sx, sy) { for (const q of m.X.bassi) if (hypot(max(q[0] - x, 0, x - q[2]), max(q[1] - y, 0, y - q[3])) < .95 && taglia(x, y, sx - x, sy - y, q) >= 0) return true; return false; }

// ---- strade ----
const PX = LX * 2 + 1, PY = LY * 2 + 1, PN = PX * PY; export const nodo = (x, y) => round(y * 2) * PX + round(x * 2), nx = k => (k % PX) / 2, ny = k => floor(k / PX) / 2;
export function dritta(m, a, b, c, d) { const l = hypot(c - a, d - b), n = Math.ceil(l / .1); for (let i = 1; i <= n; i++) if (!libero(m, a + (c - a) * i / n, b + (d - b) * i / n)) return false; return true; }
function vicini(m) { const X = m.X; if (X.vic) return X.vic; const T = new Array(PN); for (let k = 0; k < PN; k++) { const x = nx(k), y = ny(k); if (!libero(m, x, y)) continue; const L = T[k] = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (a || b) { const u = x + a / 2, v = y + b / 2; if (libero(m, u, v) && dritta(m, x, y, u, v)) L.push(nodo(u, v), a && b ? .7071 : .5); } } return X.vic = T; }
export function vicino(m, x, y) { let k = -1, d0 = 9; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const u = (round(x * 2) + a) / 2, v = (round(y * 2) + b) / 2; if (!libero(m, u, v)) continue; const d = hypot(u - x, v - y) + (dritta(m, x, y, u, v) ? 0 : 2); if (d < d0) { d0 = d; k = nodo(u, v); } } return k; }
// distanza da uno o più punti a tutto l'edificio, con la strada per tornare
export function campo(m, L) {
  const T = vicini(m), D = new Float32Array(PN).fill(999), da = new Int32Array(PN).fill(-1), S = Array.from({ length: 200 }, () => []); // secchi da .25
  for (const [x, y] of L) { const k = vicino(m, x, y); if (k >= 0) { D[k] = hypot(nx(k) - x, ny(k) - y); S[floor(D[k] * 4)].push(k); } }
  for (let s = 0; s < 200; s++) for (let q = 0; q < S[s].length; q++) { const k = S[s][q], d = D[k]; if (floor(d * 4) !== s) continue; const A = T[k]; if (A) for (let i = 0; i < A.length; i += 2) { const j = A[i], e = d + A[i + 1]; if (e < D[j] - 1e-5) { D[j] = e; da[j] = k; S[min(199, floor(e * 4))].push(j); } } }
  return { D, da };
}
export const dista = (m, c, x, y) => { const k = vicino(m, x, y); return k < 0 ? 99 : c.D[k]; };
// strada dal centro del campo fino al nodo k, tirata come un filo
export function filo(m, c, k, x0, y0) { const L = []; for (let j = k; j >= 0; j = c.da[j]) L.push([nx(j), ny(j)]); L.push([x0, y0]); L.reverse(); return tira(m, L); }
export function tira(m, L) { const Q = [L[0]]; let i = 0; while (i < L.length - 1) { let j = L.length - 1; while (j > i + 1 && !dritta(m, L[i][0], L[i][1], L[j][0], L[j][1])) j--; Q.push(L[j]); i = j; } return Q; }
export function strada(m, x0, y0, x1, y1) { const c = campo(m, [[x0, y0]]); let k = vicino(m, x1, y1); if (k < 0) { let d0 = 1e9; for (let j = 0; j < PN; j++) if (c.D[j] < 900) { const d = hypot(nx(j) - x1, ny(j) - y1); if (d < d0) { d0 = d; k = j; } } } if (k < 0 || c.D[k] > 900) return null; const L = filo(m, c, k, x0, y0), z = L.at(-1); if (libero(m, x1, y1) && dritta(m, z[0], z[1], x1, y1)) { L.push([x1, y1]); return tira(m, L); } return L; }
export const lungo = L => { let s = 0; for (let i = 1; i < L.length; i++) s += hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); return s; };
// strada tracciata col dito: si tengono i punti che contano, e dove il dito attraversa un muro si gira attorno
export function traccia(m, L) {
  const S = (a, b) => { if (b - a < 2) return []; let w = 0, k = 0; const [x0, y0] = L[a], [x1, y1] = L[b], l = hypot(x1 - x0, y1 - y0) || 1e-6; for (let i = a + 1; i < b; i++) { const d = abs((L[i][0] - x0) * (y1 - y0) - (L[i][1] - y0) * (x1 - x0)) / l; if (d > w) { w = d; k = i; } } return w > .3 ? [...S(a, k), L[k], ...S(k, b)] : []; };
  const A = [...S(0, L.length - 1), L.at(-1)], Q = [L[0]]; for (const p of A) { const u = Q.at(-1); if (hypot(p[0] - u[0], p[1] - u[1]) < .3) continue; if (libero(m, p[0], p[1]) && dritta(m, u[0], u[1], p[0], p[1])) { Q.push(p); continue; } const s = strada(m, u[0], u[1], p[0], p[1]); if (!s) continue; const d = lungo(s); if (p !== A.at(-1) && d > hypot(p[0] - u[0], p[1] - u[1]) * 2.2 + 1) continue; Q.push(...s.slice(1)); } return Q;
}
