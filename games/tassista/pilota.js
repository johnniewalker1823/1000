// Un autista automatico che ha solo volante e pedali: serve a provare che ogni corsa si può fare rispettando le regole, e a mostrare il gioco da solo.
import { giro } from './mappa.js';
import { TAXI } from './guida.js';
import { BARRA } from './regole.js';
const { min, max, abs, hypot, cos, sin, atan, atan2, sqrt, sign } = Math;
export class Pilota {
  constructor(C, T, meta, D = C.mancante(meta)) { Object.assign(this, { C, T, meta, D, fermo: 0 }); this.sm = meta.s; }
  piano(G) {
    const { C, T } = this; let z0 = G.z, s0_ = G.s; if (!C.puo(z0)) { let m = 1e9; for (const e of T.attorno(G.x, G.y).E) { if (!C.ver[e]) continue; const p = G.proietta(e), z = 2 * e + (cos(G.a - p.a) < 0 ? 1 : 0); if (C.puo(z) && p.d < T.hw(e) + 1.5 && p.d < m) { m = p.d; z0 = z; s0_ = z & 1 ? C.len[e] - p.s : p.s; } } }
    const q = C.percorso(z0, s0_, this.meta, this.D); this.ok = !!q; if (!q) return; let A = q.archi, g = -1; for (let i = 1; i < A.length; i++) if (A[i] === (A[i - 1] ^ 1)) { g = i - 1; break; }
    this.gira = null; if (g >= 0) { const z = A[g], [a, b] = T.dove(z >> 1) || [0, C.len[z >> 1]], L = C.len[z >> 1], s0 = z & 1 ? L - b : a, s1 = z & 1 ? L - a : b; this.gira = { z, s: min(s1, max(s0, g ? s0 + 1 : s0_)) }; A = A.slice(0, g + 1); }
    this.A = A; this.P = T.tracciato(A, max(0, s0_ - 3)); this.i = 0; this.fine = this.gira ? null : (A[A.length - 1] & 1 ? C.len[this.meta.e] - this.meta.s : this.meta.s);
  }
  // m: { ora, ostacoli: [{ x, y, r }], attende(z, s): c'è gente sulle strisce } → comandi
  passo(dt, G, m) {
    const { C, T } = this; if (this.man) return this.gir(dt, G); this.via = this.P && this.b_ > 1.3 && !this.A.some(z => z >> 1 === G.e) ? (this.via || 0) + dt : 0; if (!this.P || this.via > 1.2) { this.via = 0; this.piano(G); if (!this.ok) return { st: 0, gas: 0, freno: 1 }; }
    if (this.dietro > .3 && this.occupato(m, G, -3.4, -2.2)) this.dietro = .3; if (this.dietro > 0) { this.dietro -= dt; if (this.dietro <= 0) { this.rientra = 1; this.i = max(0, this.i - 4); this.via = -4; } if (this.dietro > .3 && [[-2.9, -.8], [-2.9, .8]].some(([p, q]) => { const [x, y] = G.punto(p, q); return T.bordo(x, y, G.sotto) > .1; })) this.dietro = .3; return this.dietro > .3 ? { st: -this.stu, retro: true } : { st: 0, freno: 1 }; }
    const P = this.P; let k = this.i, b = 1e9; for (let i = max(0, this.i - 3); i < min(P.length, this.i + 14); i++) { const d = hypot(P[i].x - G.x, P[i].y - G.y); if (d < b) { b = d; k = i; } } this.i = k; this.b_ = b; if (b > 3.6 && !this.rientra) { this.piano(G); this.perso = (this.perso || 0) + 1; this.rientra = 1; return { st: 0, freno: .5 }; } if (b < 1.5) this.rientra = 0;
    // volante: si mira a un punto un po' più avanti
    const av = 2.9 + max(0, G.v) * .4, j = min(P.length - 1, k + Math.round(av)); let q = P[j]; if (j === P.length - 1) { const u = P[P.length - 1], x = av - (j - k); q = { x: u.x + cos(u.a) * x, y: u.y + sin(u.a) * x }; } const rx = G.x - cos(G.a) * TAXI.dietro, ry = G.y - sin(G.a) * TAXI.dietro, dx = q.x - rx, dy = q.y - ry, al = giro(atan2(dy, dx) - G.a), ang = atan(2 * TAXI.passo * sin(al) / hypot(dx, dy)), pieno = min(TAXI.st, atan(TAXI.passo * 6.6 / max(4, G.v * G.v))), u = max(-1, min(1, ang / pieno)), st = sign(u) * abs(u) ** (1 / 1.35);
    if (this.pzv !== G.z) { this.passati?.delete(this.pzv); this.pzv = G.z; }
    // velocità: curve, limiti, righe d'arresto, gente, arrivo
    let v = min(14, C.limite(G.e) / 3.6 - .6); for (let i = k; i < min(P.length, k + 46); i++) { const d = max(0, i - k - 1), l = min(P[i].v, C.limite(this.A[P[i].k] >> 1) / 3.6 - .6); v = min(v, sqrt(l * l + 2 * 3 * d)); }
    if (this.rientra) v = min(v, 2.2); if (abs(G.st) > .12) v = min(v, sqrt(7 / Math.tan(abs(G.st)))); if (b > .45) v = min(v, 3); const ferma = d => { v = min(v, d < .25 ? 0 : sqrt(2 * 2.6 * max(0, d - .25))); }; this.aspetta = '';
    const oltre = (G.x - P[k].x) * cos(P[k].a) + (G.y - P[k].y) * sin(P[k].a), so = P[k].s + oltre; let dd = -so; for (let h = P[k].k; h < this.A.length && dd < 60; h++) { const z = this.A[h], e = z >> 1, L = C.len[e], base = h === P[k].k ? P[k].s : 0; if (h === P[k].k) dd = -so; for (const r of T.arresti(z)) { const d = dd + r.s - BARRA; if (d < -.7 || base > r.s) continue; if (r.t === 0) { const [l, t] = T.luce(r.n, r.f, m.ora); if (l === 'r' || l === 'g' && d > G.v * G.v / 12) { ferma(d - .7); if (d < 2.6) this.aspetta = 'rosso'; } } if (r.t === 1 && this.fatto !== z) { ferma(d - .7); if (d < 1.7 && G.v < .25) this.fatto = z; } } for (const c of T.strisce(e)) { const s = z & 1 ? L - c.s : c.s, d = dd + s - 2.2; if (d > -1 && d < 40 && m.attende?.(c)) { ferma(d - 1.8); if (d < 5) this.aspetta = 'pedoni'; } } const o = this.A[h + 1], q = o && T.nodo(C.al(z)); if (q?.incrocio && m.libero) { const d = dd + L - T.soglia(z) - BARRA; if (d > -1 && d < 34 && !this.passati?.has(z) && !m.libero(z, o, this.A, h)) { if (d > G.v * G.v / 14) ferma(d - .3); if (d < 3) this.aspetta = 'incrocio'; } else if (d < .8 && d > -1) { for (const c of m.catena?.(this.A, h) || []) (this.passati ||= new Set()).add(c.z); this.passi = z; } } dd += L; }
    for (const o of m.ostacoli || []) for (let i = k; i < min(P.length, k + 34); i++) if (hypot(P[i].x - o.x, P[i].y - o.y) < o.r + 1.15) { ferma(i - k - oltre - 2.9); if (i - k < 6) this.aspetta = 'auto'; break; }
    if (this.fine !== null) { const d = this.manca_(this.fine, k, so); if (d < 60) ferma(d); if (d < 1.4 && G.v < .3) this.arrivato = true; }
    else { const g = this.gira, d = this.manca_(g.s, k, so); if (d < 60) ferma(d); if (d < 1.2 && G.v < .3) { this.man = { d: 1, a0: G.a, n: 0, t: 0 }; } }
    if (G.v < 5 && G.v > -.1 && abs(G.st) > .06 && this.sbatte(G, m)) { v = 0; if (G.v < .1) { this.dietro = 2.1; this.stu = sign(G.st); } }
    // davanti a un'auto che non può passare si torna un po' indietro
    this.muso = this.aspetta === 'auto' && G.v < .1 && (m.ostacoli || []).some(o => hypot(o.x - G.x, o.y - G.y) < 5 && o.contro) ? (this.muso || 0) + dt : 0; if (this.muso > 6 && !(m.ostacoli || []).some(o => { const [x, y] = G.punto(-3.6, 0); return hypot(o.x - x, o.y - y) < 2; })) { this.muso = 0; this.dietro = 2.2; this.stu = 0; }
    const e = v - G.v; this.preme = e > .5 && G.v < .35 ? (this.preme || 0) + dt : 0; if (this.preme > 1.1) { this.preme = 0; this.dietro = 1.9; this.stu = sign(st); }
    return { st, gas: e > .1 ? min(1, .25 + e * .5) : 0, freno: v < .05 ? (G.v > 1 ? 1 : .6) : e < -.5 ? min(1, -e * .35) : 0, v };
  }
  manca_(s, k, so) { const P = this.P, u = this.A.length - 1; if (P[k].k === u) return s - so; for (let i = k; i < P.length && i < k + 70; i++) if (P[i].k === u && P[i].s >= s - 1) return i - k; return 99; }
  // andando avanti così si finisce contro una casa o sul marciapiede?
  occupato(m, G, a, b) { return (m.ostacoli || []).some(o => { for (let p = a; p <= b; p += .6) { const [x, y] = G.punto(p, 0); if (hypot(o.x - x, o.y - y) < o.r + 1.05) return true; } return false; }); }
  sbatte(G, m) {
    const T = this.T, w = Math.tan(G.st) / TAXI.passo, D = .6 + G.v * G.v / 11 + G.v * .1; let a = G.a, x = G.x - cos(a) * TAXI.dietro, y = G.y - sin(a) * TAXI.dietro; for (let d = 0; d < D; d += .3) { x += cos(a) * .3; y += sin(a) * .3; a += w * .3; }
    const c = cos(a), s = sin(a), pt = (p, q) => [x + c * (p + TAXI.dietro) - s * q, y + s * (p + TAXI.dietro) + c * q]; for (const [p, q] of [[2.3, -.64], [2.3, .64], [1.75, -1], [1.75, 1]]) if (T.muro(...pt(p, q), G.sotto)) return true; const [mx, my] = pt(1.75, 0); if ((m?.ostacoli || []).some(o => hypot(o.x - mx, o.y - my) < o.r + .95)) return true;
    let n = 0; for (const [p, q] of [[1.4, -.8], [1.4, .8], [-1.2, -.8], [-1.2, .8]]) if (T.bordo(...pt(p, q), G.sotto) > .26) n++; return n > 1;
  }
  // inversione in più mosse, senza toccare i marciapiedi
  gir(dt, G) {
    const M = this.man, T = this.T, h = T.hw(G.e), fatto = giro(G.a - M.a0); M.t += dt; if (M.t > 60 || M.z0 !== undefined && G.e !== M.z0) { this.man = null; this.P = null; return { st: 0, freno: 1 }; } M.z0 = G.e; const giri = fatto > 1.8 ? fatto - 2 * Math.PI : fatto; // si gira a sinistra: l'angolo scende
    if (giri < -2.75 || giri < -2.2 && M.d > 0 && abs(G.lat) < h - 1.2 && M.n > 0 && this.libera(G)) { this.man = null; this.P = null; return { st: 0, freno: G.v > 1 ? .5 : 0 }; }
    const fuori = P => P.some(([p, q]) => { const [x, y] = G.punto(p, q); return T.bordo(x, y, G.sotto) > -.12; });
    if (M.d > 0) { if (fuori([[2.7, -.8], [2.7, .8], [2.45, 0]]) || M.stop) { M.stop = 1; if (G.v < .06) { M.d = -1; M.n++; M.stop = 0; } return { st: -1, freno: 1 }; } return { st: -1, gas: G.v < 1.3 ? .3 : 0, freno: G.v > 1.7 ? .3 : 0 }; }
    if (fuori([[-2.65, -.8], [-2.65, .8]]) || M.stop) { M.stop = 1; if (G.v > -.06) { M.d = 1; M.stop = 0; } return { st: 1, freno: 1 }; } return { st: 1, retro: G.v > -1.3 };
  }
  libera(G) { const T = this.T; for (let d = 1; d < 5; d++) { const [x, y] = G.punto(2.2 + d * .8, -.9), [X, Y] = G.punto(2.2 + d * .8, .9); if (T.bordo(x, y, G.sotto) > -.1 || T.bordo(X, Y, G.sotto) > -.1) return false; } return true; }
}
