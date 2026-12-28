// Una leva a pollice: nasce dove si appoggia il dito e gli corre dietro. Riusabile: non sa niente del gioco.
const { hypot, atan2, min } = Math;
export class Leva {
  constructor(r = 44, morto = 6) { this.r = r; this.morto = morto; this.d = null; }
  get id() { return this.d?.id; } get attiva() { return !!this.d; }
  giu(p) { if (this.d) return false; this.d = { id: p.id, x0: p.x, y0: p.y, x: p.x, y: p.y }; return true; }
  muovi(p) { const d = this.d; if (!d || d.id !== p.id) return; d.x = p.x; d.y = p.y; const X = p.x - d.x0, Y = p.y - d.y0, D = hypot(X, Y); if (D > this.r) { d.x0 += X / D * (D - this.r); d.y0 += Y / D * (D - this.r); } }
  su(p) { if (this.d?.id === p.id) this.d = null; }
  annulla() { this.d = null; }
  // [x, y, quanto da 0 a 1, angolo] oppure null se è ferma
  get verso() { const d = this.d; if (!d) return null; const X = d.x - d.x0, Y = d.y - d.y0, D = hypot(X, Y); return D < this.morto ? null : [X / D, Y / D, min(1, D / this.r), atan2(Y, X)]; }
}
// Aiuto alla mira: fra i bersagli in vista sceglie quello più vicino alla direzione voluta e ci avvicina la canna, anticipando chi corre.
//  L = [{ x, y, vx, vy, r, peso }], v = velocità dei colpi. forza: 0 niente, 1 leggero, 2 forte
const giro = a => { a %= Math.PI * 2; return a > Math.PI ? a - Math.PI * 2 : a < -Math.PI ? a + Math.PI * 2 : a; };
export function aiuta(x, y, ang, L, v, forza) {
  if (!forza) return { ang, b: null }; const cono = forza === 1 ? .2 : .46, tira = forza === 1 ? .6 : .92; let b = null, bv = 1; for (const e of L) { const d = hypot(e.x - x, e.y - y) || 1, t = min(1.2, d / v), a = atan2(e.y + e.vy * t * .8 - y, e.x + e.vx * t * .8 - x), q = Math.abs(giro(a - ang)), lim = cono + e.r / d; if (q > lim) continue; const w = (q / lim * .7 + d / 1800 * .3) / (e.peso || 1); if (w < bv) { bv = w; b = { e, a, d }; } } return b ? { ang: ang + giro(b.a - ang) * tira, b: b.e, d: b.d } : { ang, b: null };
}
