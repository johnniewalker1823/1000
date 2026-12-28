// Il terreno: dove c'è asfalto, dove marciapiede, dove una casa; corsie, linee, incroci, righe d'arresto, e il tracciato che un'auto ben guidata farebbe. Senza disegno.
import { giro, LARGHE } from './mappa.js';
const { min, max, abs, hypot, atan2, sin, cos, PI, floor, ceil, sqrt } = Math;
export const VICINO = 10; // «in prossimità» di un incrocio, in metri oltre il suo bordo: il Codice non dà un numero, questo lo mette il gioco
const dentro = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > y !== p[j + 1] > y && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; return c; };
export { dentro };
export class Terreno {
  constructor(C) { this.C = C; this.N = new Map(); this.G = new Map(); this.traffico = 0; this.seme = 1; C.girabile = e => this.girabile(e); }
  // ---------- vie e incroci
  auto(e) { return this.C.ver[e] > 0; }
  hw(e) { return this.C.ver[e] ? this.C.w[e] / 2 : LARGHE[this.C.cl[e]] * .4; }
  livello(e) { return this.C.fl[e] & 3; }
  // n: raccordi e braccia. incrocio = almeno tre strade per le auto
  nodo(n) {
    let q = this.N.get(n); if (q) return q; const C = this.C, x = C.X[n], y = C.Y[n], A = [...C.archi(n)].filter(z => C.ver[z >> 1]).map(z => ({ z, a: C.verso(z), h: C.w[z >> 1] / 2, l: C.len[z >> 1] })).sort((a, b) => a.a - b.a), F = [], incrocio = A.length > 2;
    if (A.length > 1) A.forEach((a, i) => { const b = A[(i + 1) % A.length]; let g = b.a - a.a; if (g <= 0) g += 2 * PI; if (g < .5 || g > 2.3) return; const ua = [cos(a.a), sin(a.a)], ub = [cos(b.a), sin(b.a)], ax = x - ua[1] * a.h, ay = y + ua[0] * a.h, bx = x + ub[1] * b.h, by = y - ub[0] * b.h, den = ua[0] * ub[1] - ua[1] * ub[0]; if (abs(den) < .3) return; const t = ((bx - ax) * ub[1] - (by - ay) * ub[0]) / den, px = ax + ua[0] * t, py = ay + ua[1] * t, r = min(3.4, a.l * .5, b.l * .5) * min(1, 1.6 / g), P = [px + ua[0] * r, py + ua[1] * r], Q = [px + ub[0] * r, py + ub[1] * r]; if (hypot(px - x, py - y) > 16 || r < .4) return; const M = [.25 * P[0] + .5 * px + .25 * Q[0], .25 * P[1] + .5 * py + .25 * Q[1]]; F.push([px, py, ...P, ...M, ...Q]); });
    let R = 0; for (const a of A) R = max(R, a.h); q = { n, x, y, A, F, R, k: A.length, incrocio, zona: incrocio ? R + 1.6 : 0 }; this.N.set(n, q); return q;
  }
  // a che distanza dal centro ci si ferma per non stare sull'asfalto di chi passa: negli angoli stretti è più lontano
  soglia(z) { const C = this.C, k = this.sog ||= new Map(); let r = k.get(z); if (r !== undefined) return r; const q = this.nodo(C.al(z)), io = q.A.find(a => a.z === (z ^ 1)); r = q.zona; if (io && q.incrocio) for (const b of q.A) if (b !== io) { const g = abs(giro(b.a - io.a)); if (g < 1.25 && g > .12) r = max(r, min(19, (io.h + b.h) / sin(g) * .92 + .6)); } r = min(r, max(q.zona, C.len[z >> 1] * .6)); k.set(z, r); return r; }
  corsie(e) { const w = this.C.w[e]; return this.C.ver[e] === 3 ? (w >= 11.5 ? 2 : 1) : max(1, floor(w / 3.1)); }
  // quanto a destra dell'asse sta il centro della corsia di destra
  destra(z) { const e = z >> 1, w = this.C.w[e], n = this.corsie(e); return this.C.ver[e] === 3 ? max(0, min(w / 2 - w / 4 / n, w / 2 - 1.35)) : w / 2 - w / 2 / n; }
  // dentro la zona di un incrocio?
  inIncrocio(e, s, m = 0) { const C = this.C, a = this.nodo(C.a[e]), b = this.nodo(C.b[e]); return a.incrocio && s < a.zona + m || b.incrocio && C.len[e] - s < b.zona + m; }
  // la linea continua in mezzo (non è nei dati: la mette il gioco sulle strade grandi a due sensi, e si interrompe agli incroci)
  continua(e, s) { const C = this.C; return C.ver[e] === 3 && C.cl[e] < 4 && C.w[e] >= 6 && !C.fl[e] && (s === undefined || s > this.nodo(C.a[e]).zona + 2.5 && s < C.len[e] - this.nodo(C.b[e]).zona - 2.5); }
  tratteggiata(e) { const C = this.C; return C.ver[e] === 3 && C.cl[e] < 5 && C.w[e] >= 6 && !this.continua(e); }
  // quanto gira la via fra s-m e s+m
  piega(e, s, m = 14) { const C = this.C, L = C.len[e], a = max(0, s - m), b = min(L, s + m); let t = 0, p = C.punto(2 * e, a).a; for (let k = a; k <= b; k += 3) { const q = C.punto(2 * e, k).a; t += giro(q - p); p = q; } return abs(t); }
  // il tratto della via in cui ci si può girare senza infrazioni: [da, a] dal capo a, oppure null
  dove(e) {
    let q = this.G.get(e); if (q !== undefined) return q; const C = this.C, L = C.len[e]; q = null; if (C.ver[e] === 3 && C.w[e] >= 5.6 && !this.continua(e) && !C.fl[e]) { const A = this.nodo(C.a[e]), B = this.nodo(C.b[e]), a = A.incrocio ? A.zona + VICINO + 6 : 4, b = L - (B.incrocio ? B.zona + VICINO + 6 : 4); let m = 0; for (let s = a, s0 = null; s <= b + 2; s += 2) { const ok = s <= b && this.piega(e, s, 15) < .45; if (ok && s0 === null) s0 = s; if (!ok && s0 !== null) { if (s - 2 - s0 > m) { m = s - 2 - s0; q = [s0, s - 2]; } s0 = null; } } if (m < 5) q = null; }
    this.G.set(e, q); return q;
  }
  // con z e s: ci si può ancora girare più avanti, andando nel verso di z?
  // sotto i sei metri l'auto non si gira senza salire sul marciapiede (misurato)
  girabile(e, z, s) { if (this.C.w[e] < 5.95) return false; const q = this.dove(e); return !!q && (z === undefined || (z & 1 ? this.C.len[e] - q[0] : q[1]) - s > 5); }
  // ---------- righe d'arresto: { s, t: 0 semaforo, 1 stop, 2 precedenza, n, f }
  arresti(z) {
    const C = this.C; let q = (this.R ||= new Map()).get(z); if (q) return q; const e = z >> 1, L = C.len[e], B = this.nodo(C.al(z)), S = (C.stri.get(e) || []).map(c => z & 1 ? L - c.s : c.s); q = (C.ctl.get(z) || []).map(c => { let s = c.s; if (L - s < 26 && B.k > 2) s = min(s, L - this.soglia(z) - .6); for (const k of S) if (k > s - 1.5 && k - s < 9 || abs(k - s) < 2.8) s = min(s, k - 2.6); return { ...c, s: max(min(2, L / 2), s) }; }); this.R.set(z, q); return q;
  }
  strisce(e) { const C = this.C, L = C.len[e]; let q = (this.S ||= new Map()).get(e); if (q) return q; const a = this.nodo(C.a[e]), b = this.nodo(C.b[e]), m = a.incrocio ? a.R + 2 : 2, M = L - (b.incrocio ? b.R + 2 : 2); q = C.ver[e] && M - m > 1 && !(C.fl[e] & 1) ? (C.stri.get(e) || []).map((c, i) => ({ ...c, s: min(M, max(m, c.s)), id: e * 16 + i })) : []; this.S.set(e, q); return q; }
  // i tempi dei semafori li mette il gioco: 'v' verde, 'g' giallo, 'r' rosso; il secondo numero è da quanto
  luce(n, f, t) { const due = this.C.fasi.get(n) === 3, G = due ? 15 : 19, T = due ? 41 : 34; let u = (t + n * 7.37 + (due && f ? T / 2 : 0)) % T; return u < G ? ['v', u, G - u] : u < G + 3 ? ['g', u - G, 0] : ['r', u - G - 3, T - u]; }
  // ---------- furgoni in doppia fila: posti dal gioco, sempre dove resta spazio per passare
  furgoni(e) {
    if (!this.traffico) return []; const C = this.C, L = C.len[e], k = abs(sin((e + 1) * 12.9898 + this.seme * 78.233) * 43758.5453) % 1; let q = (this.F ||= new Map()).get(e); if (q) return q; q = []; const w = C.w[e];
    if (L > 52 && !C.fl[e] && C.cl[e] > 3 && C.cl[e] < 6 && !this.continua(e) && k < (this.traffico > 1 ? .085 : .04) && (C.ver[e] !== 3 ? w >= 5.3 : w >= 7.9)) { const z = C.ver[e] === 2 ? 2 * e + 1 : 2 * e, A = this.nodo(C.da(z)), B = this.nodo(C.al(z)), s = L * (.4 + k * 2), S = this.strisce(e).map(c => z & 1 ? L - c.s : c.s); if (s > A.zona + 14 && L - s > B.zona + 18 && this.piega(e, L * .5, 20) < .25 && !S.some(c => abs(c - s) < 12)) { const p = C.punto(z, s), o = w / 2 - .95; q.push({ e, z, s, o, x: p.x - sin(p.a) * o, y: p.y + cos(p.a) * o, a: p.a, tipo: 'furgone', col: ['#f0ede4', '#c9d3d8', '#d9b45a', '#8fa6b5'][floor(k * 9973) % 4], fermo: 1, v: 0, l: 2.55, h: .98 }); } }
    this.F.set(e, q); return q;
  }
  nuovoGiorno(seme, traffico) { this.seme = seme; this.traffico = traffico; this.F = new Map(); }
  // ---------- che cosa c'è sotto un punto
  attorno(x, y) {
    const v = this.va; if (v && hypot(v.x - x, v.y - y) < 7) return v; const C = this.C, E = [...C.strade(x - 34, y - 34, x + 34, y + 34)], S = new Set(); for (const e of E) if (C.ver[e]) for (const n of [C.a[e], C.b[e]]) if (hypot(C.X[n] - x, C.Y[n] - y) < 46) S.add(n);
    const case_ = []; for (const t of C.tessere(x - 40, y - 40, x + 40, y + 40)) for (const c of t.case) if (hypot(c.x - x, c.y - y) < c.r + 26) { if (c.arco === undefined) c.arco = this.passante(c); if (!c.arco) case_.push(c); }
    return this.va = { x, y, E, N: [...S].map(n => this.nodo(n)), case: case_ };
  }
  // una casa che la strada attraversa davvero (archi, sottopassi): non ferma l'auto
  passante(c) { const C = this.C; for (const e of C.strade(c.x - c.r, c.y - c.r, c.x + c.r, c.y + c.r)) if (C.ver[e] && !(C.fl[e] & 1)) for (let s = 2; s < C.len[e]; s += 4) { const p = C.punto(2 * e, s); if (abs(p.x - c.x) < c.r && abs(p.y - c.y) < c.r && dentro(c.p, p.x, p.y)) return true; } return false; }
  // distanza dal bordo dell'asfalto: negativa = sull'asfalto. sotto = si è in galleria
  bordo(x, y, sotto = false, pie = false) {
    const { E, N } = this.attorno(x, y), C = this.C; let m = 1e9; for (const e of E) { if (pie ? C.ver[e] : !C.ver[e]) continue; if (!pie && !sotto && C.fl[e] & 1 && min(hypot(C.X[C.a[e]] - x, C.Y[C.a[e]] - y), hypot(C.X[C.b[e]] - x, C.Y[C.b[e]] - y)) > 14) continue; const h = this.hw(e), b = C.bb; if (x < b[e * 4] - h - 4 || x > b[e * 4 + 2] + h + 4 || y < b[e * 4 + 1] - h - 4 || y > b[e * 4 + 3] + h + 4) continue; m = min(m, this.dista(e, x, y) - h); if (m < -.6) return m; }
    if (!pie && m > -.1) for (const q of N) if (abs(q.x - x) < 20 && abs(q.y - y) < 20) for (const f of q.F) if (dentro(f, x, y)) return -.3; return m;
  }
  dista(e, x, y) { const p = this.C.P[e]; let m = 1e9; for (let i = 2; i < p.length; i += 2) { const ax = p[i - 2], ay = p[i - 1], dx = p[i] - ax, dy = p[i + 1] - ay, t = min(1, max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1e-9))), d = (x - ax - dx * t) ** 2 + (y - ay - dy * t) ** 2; if (d < m) m = d; } return sqrt(m); }
  // la casa in cui cade un punto fuori dall'asfalto, con la via più corta per uscirne: { x, y } spinta, oppure null
  muro(x, y, sotto) {
    if (sotto) { const b = this.bordo(x, y, true); if (b <= .35) return null; const q = this.C.accanto(x, y, 30, e => this.C.ver[e]); if (!q || !q.d) return null; return { x: (q.x - x) / q.d * b, y: (q.y - y) / q.d * b }; }
    for (const c of this.attorno(x, y).case) { if (abs(c.x - x) > c.r || abs(c.y - y) > c.r || !dentro(c.p, x, y)) continue; if (this.bordo(x, y) <= .15) return null; let m = null; const p = c.p; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const dx = p[i] - p[j], dy = p[i + 1] - p[j + 1], t = min(1, max(0, ((x - p[j]) * dx + (y - p[j + 1]) * dy) / (dx * dx + dy * dy || 1e-9))), qx = p[j] + dx * t - x, qy = p[j + 1] + dy * t - y, d = hypot(qx, qy); if (!m || d < m.d) m = { x: qx, y: qy, d }; } return m; } return null;
  }
  // ---------- il tracciato di chi guida bene: punti a un metro l'uno dall'altro { x, y, k (quale arco), s, a, v (velocità giusta) }
  tracciato(archi, s0 = 0, o = {}) {
    const C = this.C, R = []; archi.forEach((z, k) => {
      const e = z >> 1, L = C.len[e], d = this.destra(z), F = this.furgoni(e), Q = [], a = k ? 0 : min(s0, L - .1), n = max(1, ceil((L - a) / 2)); for (let i = 0; i <= n; i++) { const s = a + (L - a) * i / n, p = C.punto(z, s); let l = d; for (const f of F) { const g = (f.z === z ? f.s : L - f.s) - s, lim = f.z === z ? C.w[e] / 2 - 3.25 : 9; if (g > -8 && g < 8) l = min(l, lim); } Q.push({ x: p.x - sin(p.a) * l, y: p.y + cos(p.a) * l, k, s }); }
      if (!R.length) { R.push(...Q); return; } this.unisci(R, Q);
    });
    // passo di un metro, poi si arrotondano gli angoli
    const P = [R[0]]; let r = 0; for (let i = 1; i < R.length; i++) { const A = R[i - 1], B = R[i], l = hypot(B.x - A.x, B.y - A.y); if (l < 1e-6) continue; let t = 1 - r; while (t <= l) { const f = t / l; P.push({ x: A.x + (B.x - A.x) * f, y: A.y + (B.y - A.y) * f, k: f > .5 || B.k === A.k ? B.k : A.k, s: B.k === A.k ? A.s + (B.s - A.s) * f : f > .5 ? B.s : A.s }); t++; } r = l - (t - 1); }
    const n = P.length, H = new Uint8Array(n).fill(2); for (let i = 5; i < n - 5; i++) { const t = abs(giro(atan2(P[i + 5].y - P[i + 1].y, P[i + 5].x - P[i + 1].x) - atan2(P[i - 1].y - P[i - 5].y, P[i - 1].x - P[i - 5].x))); if (t > 1.7) { const h = min(5, 2 + ceil((t - 1.7) * 3)); for (let j = max(0, i - 6); j < min(n, i + 7); j++) H[j] = max(H[j], h); } }
    for (let g = 0; g < 2; g++) { const X = P.map(p => p.x), Y = P.map(p => p.y); for (let i = 0; i < n; i++) { const q = min(H[i], i, n - 1 - i); let x = 0, y = 0; for (let j = i - q; j <= i + q; j++) { x += X[j]; y += Y[j]; } P[i].x = x / (2 * q + 1); P[i].y = y / (2 * q + 1); } }
    for (let i = 0; i < n; i++) { const p = P[i], u = P[max(0, i - 2)], w = P[min(n - 1, i + 2)]; p.a = atan2(w.y - u.y, w.x - u.x); } for (let i = 0; i < n; i++) { const u = P[max(0, i - 2)], w = P[min(n - 1, i + 2)], c = abs(giro(w.a - u.a)) / max(1, min(n - 1, i + 2) - max(0, i - 2)); P[i].v = min(25, sqrt(2.3 / max(.0035, c))); } return P;
  }
  // attacca la via Q in coda a R: se si incrociano si taglia lì, se restano aperte si prolungano fino a incontrarsi
  unisci(R, Q) {
    let l = 0; for (let i = R.length - 1; i > 0 && l < 24; i--) { const a = R[i - 1], b = R[i]; l += hypot(b.x - a.x, b.y - a.y); let m = 0; for (let j = 1; j < Q.length && m < 24; j++) { const c = Q[j - 1], d = Q[j], x1 = b.x - a.x, y1 = b.y - a.y, x2 = d.x - c.x, y2 = d.y - c.y, D = x1 * y2 - y1 * x2; m += hypot(x2, y2); if (abs(D) < 1e-6) continue; const t = ((c.x - a.x) * y2 - (c.y - a.y) * x2) / D, u = ((c.x - a.x) * y1 - (c.y - a.y) * x1) / D; if (t >= 0 && t <= 1 && u >= 0 && u <= 1) { R.length = i; R.push({ ...a, x: a.x + x1 * t, y: a.y + y1 * t }, ...Q.slice(j)); return; } } }
    const n = R.length, b = R[n - 1], a = R[max(0, n - 3)], c = Q[0], d = Q[min(2, Q.length - 1)], x1 = b.x - a.x, y1 = b.y - a.y, x2 = c.x - d.x, y2 = c.y - d.y, D = x1 * y2 - y1 * x2, l1 = hypot(x1, y1) || 1, l2 = hypot(x2, y2) || 1; if (abs(D) / l1 / l2 > .34) { const t = ((c.x - b.x) * y2 - (c.y - b.y) * x2) / D, u = ((c.x - b.x) * y1 - (c.y - b.y) * x1) / D; if (t > 0 && u > 0 && t * l1 < 13 && u * l2 < 13) R.push({ ...b, x: b.x + x1 * t, y: b.y + y1 * t }); } R.push(...Q);
  }
}
