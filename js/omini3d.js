// Gli omini di js/corpo.js visti in tre dimensioni: la fisica resta quella, qui si dà profondità a braccia, gambe e stanza.
import { Tre, Mondo, m0, mt, mx } from './tre.js';
const { sin, cos, hypot, min, max, PI, atan2, sqrt } = Math, U = 1 / 57, LU = [.98, .96, .92];
let T = null; const accendi = () => { if (!T || !T.gl || T.gl.isContextLost()) { T = new Tre(); T.neb = [[.07, .1, .11], 14, 34]; T.fov = 50; } return !!T.gl; };
export const pronta3d = () => accendi();
// z di ogni punto: i lati vicini verso chi guarda (z negativa)
const ZZ = { te: 0, co: 0, ba: 0, gA: -.13, pA: -.14, gB: .13, pB: .14, eA: -.27, mA: -.13, eB: .27, mB: .13 }, SP = .2, AN = .095;
const osso = (a, b, r0, c, f = 'cil', sz = r0) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = hypot(dx, dy, dz) || .001, y = [dx / l, dy / l, dz / l]; let q = [0, 0, 1]; const d = y[2]; q = [-d * y[0], -d * y[1], 1 - d * y[2]]; let n = hypot(...q); if (n < .05) { q = [1, 0, 0]; n = 1; } q = q.map(v => v / n); const x = [y[1] * q[2] - y[2] * q[1], y[2] * q[0] - y[0] * q[2], y[0] * q[1] - y[1] * q[0]]; T.forma(f, [...x, ...y, ...q, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], r0, l, sz, c, LU); };
const palla = (p, r, c, f = 'sfera') => T.forma(f, m0(...p), r, r, r, c, LU);
export class Sala {
  // sumo: raggio del cerchio in unità della fisica (0 = tatami)
  constructor(sumo = 0) {
    this.a = .32; this.b = -.16; this.cx = 0; this.D = 5; const M = this.M = new Mondo(); M.amb = [.5, .5, .52]; M.sole = { d: [.35, .8, -.48], c: [.42, .4, .34] }; const B = (...a) => M.box(...a);
    B(-9, -.4, -5, 9, -.02, 4.6, { c: '#4a3a2c', m: 2, no: ['y-'] }); if (sumo) { const R = sumo * U; B(-R - .7, -.02, -2.6, R + .7, 0, 2.6, { c: '#c2a06c', m: 4 }); for (const s of [-1, 1]) B(s * R - .05, 0, -2.4, s * R + .05, .05, 2.4, { c: '#efe4c8' }); } else for (let i = -3; i < 3; i++) for (let j = -2; j < 2; j++) B(i * 1.9 + .02, -.02, j * 1.6 + .02, i * 1.9 + 1.88, 0, j * 1.6 + 1.58, { c: (i + j) & 1 ? '#5e8a62' : '#6b966c' });
    B(-9, 0, 4.6, 9, 4.6, 4.9, { c: '#d8cdb4' }); for (let i = -4; i <= 4; i++) B(i * 2 - .08, 0, 4.48, i * 2 + .08, 4.6, 4.6, { c: '#5a4230' }); B(-9, 1, 4.52, 9, 1.12, 4.6, { c: '#5a4230' }); B(-9, 2.9, 4.5, 9, 3.06, 4.6, { c: '#5a4230' }); B(-9, 4.4, -5, 9, 4.6, 4.9, { c: '#3a2c22' }); for (const s of [-1, 1]) { B(s > 0 ? 8 : -8.3, 0, -5, s > 0 ? 8.3 : -8, 4.6, 4.9, { c: '#c4b89e' }); B(s * 5 - .5, 1.3, 4.46, s * 5 + .5, 2.7, 4.52, { c: '#a8432f' }); } M.cuoci(1.2, false);
  }
  // segue i due corpi; ex = larghezza da far entrare
  segui(x0, x1, alto, W, H, k = .08) { this.W = W; this.H = H; const ce = (x0 + x1) / 2 * U, la = max(2.3, (x1 - x0) * U), v = T.fov; T.misura(W, H); const D = max(la * T.J[0] / 2 * 1.12, max(2.1, alto * U + .75) * T.J[1] / 2 * 1.05) + .25; this.cx += (ce - this.cx) * k; this.D += (D - this.D) * (this.fatto ? k : 1); if (!this.fatto) this.cx = ce; this.fatto = 1; this.mira(); }
  mira() { const { a, b, D } = this, F = [sin(a) * cos(b), sin(b), cos(a) * cos(b)], y = this.alt ?? 1; T.camera(this.cx - F[0] * D, max(.25, y - F[1] * D), -F[2] * D, a, b); }
  ruota(dx, dy) { this.a = max(-1.15, min(1.15, this.a + dx * .008)); this.b = max(-.75, min(.02, this.b - dy * .005)); }
  p(o, k) { const q = o[k] || k; return [q.x * U, -q.y * U, k in ZZ ? ZZ[k] : 0]; }
  schermo(o, k) { const p = this.p(o, k); if (k === 'co_A' || k === 'co_B') p[2] = 0; return T.scr(...p) || [-99, -99, 1]; }
  spalla(o, s) { const p = this.p(o, 'co'); p[2] = s * SP; return p; } anca(o, s) { const p = this.p(o, 'ba'); p[2] = s * AN; return p; }
  punto(x, y, z = 0) { return T.scr(x * U, -y * U, z) || [-99, -99, 1]; }
  // dal dito al piano della lotta, in unità della fisica
  piano(px, py, z = 0) { const d = T.dir(px, py), E = T.cam.E, t = (z - E[2]) / (d[2] || .001); return [(E[0] + d[0] * t) / U, -(E[1] + d[1] * t) / U]; }
  // c: { giacca, gambe, pelle, capelli, cinta }
  omino(o, c) {
    const P = k => this.p(o, k), s = o.s, te = P('te'), co = P('co'), ba = P('ba'); T.forma('cil', m0(ba[0], .012, 0), .8, .01, .5, '#33452f', [.8, .8, .8]);
    for (const [q, A] of [[1, 'B'], [-1, 'A']]) { const a = this.anca(o, q), g = P('g' + A), p = P('p' + A); osso(a, g, .185 * s, c.gambe); palla(g, .17 * s, c.gambe); osso(g, p, .15 * s, c.gambe); const v = [g[0] - p[0], g[1] - p[1]], l = hypot(...v) || 1, d = o.d; const pu = [p[0] + (v[1] / l) * d * .17, p[1] - (v[0] / l) * d * .17, p[2]], ta = [p[0] - (v[1] / l) * d * .05, p[1] + (v[0] / l) * d * .05, p[2]]; osso(ta, pu, .1 * s, c.pelle, 'cil', .1 * s); palla(pu, .1 * s, c.pelle); palla(ta, .11 * s, c.pelle);
      const h = this.spalla(o, q), e = P('e' + A), m = P('m' + A); palla(h, .19 * s, c.giacca); osso(h, e, .15 * s, c.giacca); palla(e, .13 * s, c.giacca); osso(e, m, .105 * s, c.pelle); palla(m, .15 * s, o.ma?.[A === 'B' ? 1 : 0] ? '#ffc233' : c.pelle); }
    osso([ba[0] + (co[0] - ba[0]) * .02, ba[1] + (co[1] - ba[1]) * .02, 0], co, .27 * s, c.giacca, 'cil', .44 * s); palla(co, .3 * s, c.giacca); palla(ba, .3 * s, c.gambe); const v = [co[0] - ba[0], co[1] - ba[1]], cz = k => [ba[0] + v[0] * k, ba[1] + v[1] * k, 0]; osso(cz(.1), cz(.2), .295 * s, c.cinta, 'cil', .465 * s); osso(co, te, .12 * s, c.pelle);
    // testa: guarda nel verso o.d, inclinata come il collo
    const an = atan2(te[0] - co[0], te[1] - co[1]), M = mx([0, 0, -o.d, 0, 1, 0, o.d, 0, 0, te[0], te[1] + .01, te[2]], o.d * an); const F = (f, x, y, z, a, b, e, k) => T.forma(f, mt(M, x * s, y * s, z * s), a * s, b * s, e * s, k, LU); F('sfera', 0, .02, 0, .28, .35, .31, c.pelle); F('sfera', 0, .075, -.03, .305, .29, .315, c.capelli); F('cubo', 0, -.01, .155, .045, .07, .05, c.pelle); for (const q of [-1, 1]) { F('cubo', q * .062, .035, .142, .05, .03, .02, '#fff'); F('cubo', q * .062, .035, .152, .024, .03, .012, '#1a1418'); F('cubo', q * .062, .075, .145, .065, .016, .02, c.capelli); } F('cubo', 0, -.085, .135, .08, .018, .02, '#8a3a34');
  }
  // figura leggera: solo le ossa, luminose
  ombra(o, c, r = .035) { const P = k => this.p(o, k), te = P('te'), co = P('co'), ba = P('ba'), L = (a, b) => T.linea(a, b, r, c); L(te, co); L(co, ba); T.forma('sfera', m0(...te), .24, .28, .26, c, 'acceso'); for (const [q, A] of [[1, 'B'], [-1, 'A']]) { const a = this.anca(o, q), h = this.spalla(o, q), g = P('g' + A), e = P('e' + A); L(ba, a); L(a, g); L(g, P('p' + A)); L(co, h); L(h, e); L(e, P('m' + A)); } }
  inizia() { T.inizia(); }
  mostra(g, W, H, t) { T.mostra(g, W, H, this.M, t); }
}
