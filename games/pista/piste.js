// Pista elettrica: i pezzi, come si agganciano, le piste montate, il controllo delle sovrapposizioni, la chiusura automatica e il generatore.
// Nessun disegno: si prova con node. Misure in metri veri (scala 1:32). x a destra, y in basso, z in alto; «destra» è quella di chi guida.
import { rng } from '../../js/util.js';
const { PI, sin, cos, sqrt, abs, min, max, round, floor, hypot, sign } = Math, TAU = PI * 2, dolce = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (t * 6 - 15) + 10), liscio = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
export const PASSO = .09, LARGA = .4, MEZZA = .2, DS = .01, CORSIE = [-.135, -.045, .045, .135], ALTEZZA = .135, RAGGI = { s: .32, m: .52, l: .72, p: .72 }, BANCO = .36, RG = .13, SCARTO = .46;
// ---------- i pezzi. l lunghezza sul centro; k famiglia; g gradi (positivi a destra); r raggio
const D = (l, k = 'dritto', o = {}) => ({ k, l, ...o }), Q = (g, r) => ({ k: 'curva', g, r: RAGGI[r], rr: r, l: abs(g) * PI / 180 * RAGGI[r], par: r === 'p' });
export const PEZZI = { d2: D(.2), d4: D(.4), d8: D(.8), dosso: D(.7, 'dosso'), doppio: D(1.1, 'doppio'), stretta: D(1, 'stretta'), scA: D(.8, 'scambio', { sc: [1, 0, 3, 2] }), scB: D(.8, 'scambio', { sc: [0, 2, 1, 3] }), su: D(.9, 'su'), giu: D(.9, 'giu'), giroD: D(1.6, 'giro', { v: 1 }), giroS: D(1.6, 'giro', { v: -1 }) };
for (const v of ['D', 'S']) for (const g of [45, 90]) for (const r of 'smlp') if (r !== 'p' || g === 90) PEZZI[v + g + r] = Q(v === 'D' ? g : -g, r);
export const pezzo = t => { if (PEZZI[t]) return PEZZI[t]; const m = /^d(\d+)$/.exec(t) || /^=(.+)$/.exec(t); if (!m) throw new Error('pezzo sconosciuto: ' + t); return D(t[0] === '=' ? +m[1] : m[1] / 10); };
export const NOMI = { dritto: 'Rettilineo', curva: 'Curva', dosso: 'Dosso', doppio: 'Doppio dosso', stretta: 'Strettoia', scambio: 'Scambio di corsie', su: 'Salita', giu: 'Discesa', giro: 'Giro della morte' };
// dove finisce un pezzo che comincia in q = {x, y, h, z}
export function dopo(q, p) {
  const c = cos(q.h), s = sin(q.h), via = (a, b, dh = 0, dz = 0) => ({ x: q.x + a * c - b * s, y: q.y + a * s + b * c, h: q.h + dh, z: q.z + dz });
  if (p.k === 'curva') { const a = abs(p.g) * PI / 180, v = sign(p.g); return via(p.r * sin(a), v * p.r * (1 - cos(a)), v * a); }
  if (p.k === 'giro') return via(.5, p.v * SCARTO); return via(p.l, 0, 0, p.k === 'su' ? ALTEZZA : p.k === 'giu' ? -ALTEZZA : 0);
}
// punto al centro di un pezzo, u da 0 a 1: [x, y, h, z, destra xyz]
function centro(q, p, u) {
  const c = cos(q.h), s = sin(q.h); let a = p.l * u, b = 0, h = q.h, z = q.z;
  if (p.k === 'curva') { const t = abs(p.g) * PI / 180 * u, v = sign(p.g); a = p.r * sin(t); b = v * p.r * (1 - cos(t)); h += v * t; }
  else if (p.k === 'dosso') z += .05 * sin(PI * u) ** 2; else if (p.k === 'doppio') z += .042 * sin(TAU * u) ** 2; else if (p.k === 'su') z += ALTEZZA * dolce(u); else if (p.k === 'giu') z -= ALTEZZA * dolce(u);
  else if (p.k === 'giro') { // .15 di ingresso, l'anello, .15 di uscita; intanto scarta di lato di una pista intera
    const L = TAU * RG, tot = .3 + L, d = u * tot; if (d < .15) a = d; else if (d > .15 + L) a = .35 + d - .15 - L; else { const t = (d - .15) / L, w = TAU * t; a = .15 + .2 * t + RG * sin(w); z += RG * (1 - cos(w)); } b = p.v * SCARTO * dolce((d - .1) / (L + .1)); }
  return { x: q.x + a * c - b * s, y: q.y + a * s + b * c, h, z };
}
const lungo = p => p.k === 'giro' ? .3 + TAU * RG : p.l;
// ---------- montaggio: dalle sigle alla pista pronta per correre
export function chiudi(L) { // «d8?» è un rettilineo su misura: le lunghezze si aggiustano perché la pista si chiuda
  const P = L.map(t => t.endsWith('?') ? { ...pezzo(t.slice(0, -1)), v: 0, mis: 1 } : pezzo(t)); let q = { x: 0, y: 0, h: 0, z: 0 }; const Dv = []; for (const p of P) { if (p.mis) Dv.push([cos(q.h), sin(q.h), p]); q = dopo(q, p); }
  if (Dv.length > 1) for (let giro = 0; giro < 6; giro++) { q = { x: 0, y: 0, h: 0, z: 0 }; for (const p of P) q = dopo(q, p); let a = 0, b = 0, d = 0; for (const [x, y, p] of Dv) if (!p.f) { a += x * x; b += x * y; d += y * y; } const det = a * d - b * b; if (det < 1e-6) break; const lx = (-q.x * d + q.y * b) / det, ly = (-q.y * a + q.x * b) / det; let ok = 1; for (const [x, y, p] of Dv) if (!p.f) { p.l += lx * x + ly * y; if (p.l < .1) { p.l = .1; p.f = 1; ok = 0; } } if (ok) break; }
  return P;
}
export function posa(P, q0 = { x: 0, y: 0, h: 0, z: 0 }) { const J = [q0]; for (const p of P) J.push(dopo(J.at(-1), p)); return J; }
const giro2 = a => { a = (a + PI) % TAU; if (a < 0) a += TAU; return a - PI; };
export const manca = J => { const a = J[0], b = J.at(-1); return { d: hypot(b.x - a.x, b.y - a.y), dx: b.x - a.x, dy: b.y - a.y, dh: giro2(b.h - a.h), dz: b.z - a.z }; };
export const chiusa = (J, tol = .06) => { const m = manca(J); return J.length > 4 && m.d < tol && abs(m.dh) < .02 && abs(m.dz) < .01; };
// campioni al centro ogni 4 cm, per capire se i pezzi si toccano
const traccia = (P, J, da = 0) => { const T = []; let s = 0; for (let i = 0; i < P.length; i++) { const L = lungo(P[i]), n = max(2, Math.ceil(L / .045)); if (i >= da) for (let j = 0; j < n; j++) { const c = centro(J[i], P[i], (j + .5) / n); T.push({ x: c.x, y: c.y, z: c.z, c: cos(c.h), s: sin(c.h), i, d: s + L * (j + .5) / n, piano: P[i].k === 'dritto', giro: P[i].k === 'giro' }); } s += L; } T.L = s; return T; };
// restituisce { male: [coppie di pezzi che si toccano], croci: [punti d'incrocio a raso], ponti }
export function tocchi(P, J, chiude = true) {
  const T = traccia(P, J), male = new Set(), croci = [], C = new Map(), k = (x, y) => floor(x / .5) * 4096 + floor(y / .5); T.forEach((t, i) => { const q = k(t.x, t.y); (C.get(q) || C.set(q, []).get(q)).push(i); });
  for (let i = 0; i < T.length; i++) { const t = T[i]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const j of C.get(k(t.x + a * .5, t.y + b * .5)) || []) {
    if (j <= i) continue; const r = T[j]; let ds = r.d - t.d; if (chiude) ds = min(ds, T.L - ds); if (ds < .62 || t.i === r.i) continue; const dx = r.x - t.x, dy = r.y - t.y; if (dx * dx + dy * dy > .17) continue;
    let su = 0; for (const o of [-.19, 0, .19]) { const x = dx - r.s * o, y = dy + r.c * o; if (abs(x * t.c + y * t.s) < .024 && abs(-x * t.s + y * t.c) < .2) su = 1; } if (!su) for (const o of [-.19, 0, .19]) { const x = -dx - t.s * o, y = -dy + t.c * o; if (abs(x * r.c + y * r.s) < .024 && abs(-x * r.s + y * r.c) < .2) su = 1; } if (!su) continue;
    const dz = abs(t.z - r.z); if (dz > .1 && !t.giro && !r.giro) continue; if (t.piano && r.piano && dz < .005 && abs(t.c * r.c + t.s * r.s) < .1) { if (dx * dx + dy * dy < .0014) { if (!croci.some(c => hypot(c.x - t.x, c.y - t.y) < .3)) croci.push({ x: t.x, y: t.y, h: Math.atan2(t.s, t.c), a: t.d, b: r.d, ia: t.i, ib: r.i, z: t.z }); } continue; } male.add(t.i + ',' + r.i);
  } }
  return { male: [...male].map(s => s.split(',').map(Number)), croci };
}
// ---------- la pista finita: quattro fili (uno per corsia di partenza), ognuno campionato ogni centimetro con la sua terna di assi
export class Pista {
  constructor(L, o = {}) {
    this.sigle = L; if (L[0] === 'd8' && !o.aperta) L = ['d4', ...L.slice(1), 'd4']; // il traguardo sta a metà del pezzo di partenza
    this.nome = o.nome || ''; this.stanza = o.stanza || 'salotto'; this.seme = o.seme ?? 1; const P = this.P = L.some(t => t.endsWith('?')) ? chiudi(L) : L.map(pezzo); let J = posa(P, { x: 0, y: 0, h: o.gira ? PI / 2 : 0, z: 0 }); this.m = manca(J);
    // il gioco dei giunti: lo scarto che resta si spalma su tutta la pista
    const n = P.length, H = o.aperta ? { x: 0, y: 0 } : { x: -this.m.dx, y: -this.m.dy }; this.aperta = !!o.aperta; let tot = 0; const S = [0]; for (const p of P) S.push(tot += lungo(p)); J = J.map((q, i) => ({ ...q, x: q.x + H.x * S[i] / tot, y: q.y + H.y * S[i] / tot })); this.J = J; this.S = S; this.lung = tot; const T = tocchi(P, J, !o.aperta); this.male = T.male; this.croci = T.croci;
    // sopraelevate: l'inclinazione cresce e cala su tutta la fila di curve inclinate
    const banco = i => P[i].par ? sign(P[i].g) : 0, inizio = i => { let d = 0; for (let j = i; ; j = (j + n - 1) % n) { const k = (j + n - 1) % n; if (banco(k) !== banco(i) || k === i) return d; d += lungo(P[k]); } }, fila = P.map((p, i) => { if (!p.par) return null; const d0 = inizio(i); let L = d0; for (let j = i, t = 0; t < n; t++) { L += lungo(P[j]); j = (j + 1) % n; if (banco(j) !== banco(i)) break; } return [d0, L]; });
    this.fila = fila; this.passa = i => u => { const f = fila[i]; if (!f) return 0; const d = f[0] + u * lungo(P[i]), t = min(.62, f[1] * .42); return BANCO * liscio(d / t) * liscio((f[1] - d) / t); };
    // corsie: scambi e strettoie
    const fili = [0, 1, 2, 3].map(() => []), perm = [0, 1, 2, 3]; this.pc = []; P.forEach((p, i) => { const N = max(6, round(lungo(p) / DS)); this.pc.push([...perm]); for (let j = 0; j < N; j++) { const u = j / N, f = this.telaio(i, u); for (let k = 0; k < 4; k++) { const c = perm[k]; let o = CORSIE[c]; if (p.sc) o += (CORSIE[p.sc[c]] - o) * dolce(u); if (p.k === 'stretta') o *= 1 - .44 * liscio(u / .36) * liscio((1 - u) / .36); fili[k].push([f.x + f.B[0] * o, f.y + f.B[1] * o, f.z + f.B[2] * o, f.B, i]); } } if (p.sc) for (let k = 0; k < 4; k++) perm[k] = p.sc[perm[k]]; });
    this.perm = perm; this.F = fili.map((f, k) => this.filo(f, o.aperta ? f.at(-1) : fili[perm[k]][0])); this.cicla = perm.some((c, k) => c !== k);
    // zone delicate: incroci a raso, scambi, strettoie (dove ci si può toccare), giri della morte
    this.F.forEach((f, k) => { f.zona = new Uint8Array(f.n); for (let i = 0; i < f.n; i++) { const p = P[f.pz[i]]; let z = p.k === 'scambio' ? 1 : p.k === 'stretta' ? 2 : p.k === 'giro' ? 4 : 0; for (const c of this.croci) if (abs(f.x[i] - c.x) < .24 && abs(f.y[i] - c.y) < .24 && abs(f.z[i] - c.z) < .05 && (f.pz[i] === c.ia || f.pz[i] === c.ib || true)) z = 3; f.zona[i] = z; } });
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9, alt = 0; for (const f of this.F) for (let i = 0; i < f.n; i++) { a = min(a, f.x[i]); b = min(b, f.y[i]); c = max(c, f.x[i]); d = max(d, f.y[i]); alt = max(alt, f.z[i]); } this.box = [a - .07, b - .07, c + .07, d + .07]; this.alto = alt;
  }
  // posizione e assi della sede (centro) in un punto di un pezzo: B è la direzione verso destra, che si inclina nelle sopraelevate
  telaio(i, u) {
    const p = this.P[i], q = centro(this.J[i], p, u), dJ = { x: this.J[i + 1].x, y: this.J[i + 1].y }, e = centro(this.J[i], p, 1); q.x += (dJ.x - e.x) * u; q.y += (dJ.y - e.y) * u; let B = [-sin(q.h), cos(q.h), 0]; if (p.par) { const v = sign(p.g), b = this.passa(i)(u), c = cos(b), s = sin(b); B = [B[0] * c, B[1] * c, -v * s]; const m = MEZZA * (1 - c) * v; q.x += -sin(q.h) * m; q.y += cos(q.h) * m; q.z += MEZZA * s; } return { ...q, B };
  }
  filo(f, coda) {
    const X = [...f, [...coda.slice(0, 4), 0]], d = [0]; for (let i = 1; i < X.length; i++) d.push(d[i - 1] + hypot(X[i][0] - X[i - 1][0], X[i][1] - X[i - 1][1], X[i][2] - X[i - 1][2])); const L = d.at(-1), n = round(L / DS), ds = L / n, A = () => new Float64Array(n), o = { L, n, ds, x: A(), y: A(), z: A(), tx: A(), ty: A(), tz: A(), bx: A(), by: A(), bz: A(), nx: A(), ny: A(), nz: A(), kg: A(), kn: A(), pz: new Uint16Array(n) };
    for (let i = 0, j = 0; i < n; i++) { const s = i * ds; while (j < X.length - 2 && d[j + 1] <= s) j++; const u = (s - d[j]) / (d[j + 1] - d[j] || 1), a = X[j], b = X[j + 1]; o.x[i] = a[0] + (b[0] - a[0]) * u; o.y[i] = a[1] + (b[1] - a[1]) * u; o.z[i] = a[2] + (b[2] - a[2]) * u; for (let k = 0; k < 3; k++) o[['bx', 'by', 'bz'][k]][i] = a[3][k] + (b[3][k] - a[3][k]) * u; o.pz[i] = a[4]; }
    o.fine = coda; return o;
  }
  // tangenti e curvature si calcolano quando si conoscono anche i vicini oltre il traguardo (le corsie possono scambiarsi)
  pronta() {
    if (this.ok) return this; this.ok = 1; const inv = []; this.perm.forEach((c, k) => { inv[c] = k; }); const F = this.F, val = (k, i) => { while (i < 0) { k = inv[k]; i += F[k].n; } while (i >= F[k].n) { i -= F[k].n; k = this.perm[k]; } return [F[k], i]; };
    F.forEach((f, k) => { for (let i = 0; i < f.n; i++) { const [a, ia] = val(k, i - 2), [b, ib] = val(k, i + 2); let x = b.x[ib] - a.x[ia], y = b.y[ib] - a.y[ia], z = b.z[ib] - a.z[ia]; const l = hypot(x, y, z); x /= l; y /= l; z /= l; f.tx[i] = x; f.ty[i] = y; f.tz[i] = z; let bx = f.bx[i], by = f.by[i], bz = f.bz[i]; const e = bx * x + by * y + bz * z; bx -= e * x; by -= e * y; bz -= e * z; const m = hypot(bx, by, bz); bx /= m; by /= m; bz /= m; f.bx[i] = bx; f.by[i] = by; f.bz[i] = bz; f.nx[i] = y * bz - z * by; f.ny[i] = z * bx - x * bz; f.nz[i] = x * by - y * bx; } });
    const R = F.map((f, k) => { const g = new Float64Array(f.n), n = new Float64Array(f.n); for (let i = 0; i < f.n; i++) { const [a, ia] = val(k, i - 3), [b, ib] = val(k, i + 3), l = 6 * f.ds, x = (b.tx[ib] - a.tx[ia]) / l, y = (b.ty[ib] - a.ty[ia]) / l, z = (b.tz[ib] - a.tz[ia]) / l; g[i] = x * f.bx[i] + y * f.by[i] + z * f.bz[i]; n[i] = x * f.nx[i] + y * f.ny[i] + z * f.nz[i]; } return [g, n]; });
    F.forEach((f, k) => { const m = 4, i2 = (j, w) => { let q = k, i = j; while (i < 0) { q = inv[q]; i += F[q].n; } while (i >= F[q].n) { i -= F[q].n; q = this.perm[q]; } return R[q][w][i]; }; for (let i = 0; i < f.n; i++) { let a = 0, b = 0; for (let j = -m; j <= m; j++) { a += i2(i + j, 0); b += i2(i + j, 1); } f.kg[i] = a / (2 * m + 1); f.kn[i] = b / (2 * m + 1); } }); return this;
  }
  // dopo il traguardo il filo k continua sul filo perm[k]
  avanti(k, s) { while (s >= this.F[k].L) { s -= this.F[k].L; k = this.perm[k]; } while (s < 0) { k = this.perm.indexOf(k); s += this.F[k].L; } return [k, s]; }
  get giri4() { return this.F.reduce((a, f) => a + f.L, 0) / 4; }
}
// ---------- chiusura automatica: curve più rettilinei su misura che riportano alla partenza, la via più corta che non tocca niente
const CC = ['D45s', 'S45s', 'D90s', 'S90s', 'D45m', 'S45m', 'D90m', 'S90m', 'D90l', 'S90l'];
export function completa(L, quante = 4, tempo = 700) {
  const P0 = L.map(pezzo), J0 = posa(P0), q0 = J0.at(-1), t0 = Date.now(); if (abs(q0.z) > .01) { const r = completa([...L, 'giu'], quante, tempo); return r && ['giu', ...r]; }
  let sol = []; const prova = (cu) => { let q = q0; const dir = [[cos(q.h), sin(q.h)]]; for (const c of cu) { q = dopo(q, PEZZI[c]); dir.push([cos(q.h), sin(q.h)]); } if (abs(giro2(q.h)) > .02) return; const rx = -q.x, ry = -q.y, n = dir.length; let lc = 0; for (const c of cu) lc += PEZZI[c].l;
    if (hypot(rx, ry) < .03) sol.push([lc, cu, []]); for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { const [a, b] = dir[i], [c, d] = dir[j], det = a * d - b * c; if (i === j) { const l = rx * a + ry * b; if (l > .04 && hypot(rx - l * a, ry - l * b) < .03) sol.push([lc + l, cu, [[i, l]]]); } else if (abs(det) > .1) { const l1 = (rx * d - ry * c) / det, l2 = (a * ry - b * rx) / det; if (l1 > .04 && l2 > .04 && l1 + l2 < 9) sol.push([lc + l1 + l2, cu, [[i, l1], [j, l2]]]); } } };
  const giu = [[]]; prova([]); for (let liv = 1; liv <= quante && Date.now() - t0 < tempo; liv++) { const pr = giu.splice(0); for (const c of pr) for (const x of CC) { const y = [...c, x]; prova(y); if (liv < quante) giu.push(y); } sol.sort((a, b) => a[0] - b[0]); let k = 0; for (const s of sol) { if (k++ > 260 || Date.now() - t0 > tempo) break; const R = []; const met = i => { for (const [j, l] of s[2]) if (j === i) R.push('=' + l.toFixed(4)); }; met(0); s[1].forEach((c, i) => { R.push(c); met(i + 1); }); const T = [...L, ...R], P = T.map(pezzo), J = posa(P); if (!tocchi(P, J).male.length) return R; } sol = []; }
  return null;
}
// ---------- generatore: un anello di pezzi scelti a caso che si chiude senza toccarsi
export function genera(seme, o = {}) {
  const r = rng(seme), diff = o.diff ?? 1; for (let t = 0; t < 400; t++) {
    const L = ['d8']; const n = r.int(5, 8); let speciali = 0, alto = 0, verso = r() < .5 ? 'D' : 'S';
    for (let i = 0; i < n; i++) { const v = r() < .62 ? verso : verso === 'D' ? 'S' : 'D', tipo = r(); L.push(tipo < .16 ? v + '90p' : v + r.pick(['90', '90', '45']) + r.pick(diff > 1 ? ['s', 's', 'm'] : ['s', 'm', 'm', 'l'])); const x = r(); if (x < .34 && speciali < 3) { const q = r.pick(diff ? ['dosso', 'stretta', 'scA', 'scB', 'doppio', 'giroD', 'giroS'] : ['dosso', 'scA', 'scB']); if (!L.includes(q) && !(q.startsWith('giro') && L.some(a => a.startsWith('giro')))) { if (q.startsWith('giro')) L.push('d8'); L.push(q); speciali++; } } else if (x < .75) L.push(r.pick(['d4', 'd4', 'd8'])); }
    let P = L.map(pezzo), J = posa(P); if (tocchi(P, J, false).male.length) continue; const m = manca(J); if (m.d > 3.4) continue; if (!L.includes('scA') && r() < .5) L.push('scA'); if (L.includes('scA') && !L.includes('scB')) L.push('scB'); P = L.map(pezzo); J = posa(P); if (tocchi(P, J, false).male.length) continue; const C = completa(L, 3, 160); if (!C) continue; const T = [...L, ...C]; P = T.map(pezzo); J = posa(P); let tot = 0, a = 0, b = 0, c = 0, d = 0; for (const p of P) tot += lungo(p); for (const q of J) { a = min(a, q.x); b = min(b, q.y); c = max(c, q.x); d = max(d, q.y); } if (tot < 7 || tot > 16 || c - a > 4.2 || d - b > 4.2) continue; if (!chiusa(J)) continue; return T;
  } return ['d8?', 'D90m', 'dosso', 'D90m', 'd8?', 'scA', 'scB', 'D90m', 'd8?', 'D90m'];
}
