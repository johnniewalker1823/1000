// La leva che nasce sotto il dito, dovunque lo si appoggi, e lo segue: non c'è un posto fisso da guardare. x a destra, y in avanti, da -1 a 1.
const { min, max, abs, sign, hypot, exp } = Math;
export const RAGGIO = 54;
export class Levetta {
  constructor(r = RAGGIO, morto = .13) { Object.assign(this, { r, morto, d: null, k: 0 }); }
  down(p) { if (this.d) return false; this.d = { id: p.id ?? 0, x0: p.x, y0: p.y, x: p.x, y: p.y }; return true; } // conta il primo dito
  // oltre la corsa la leva segue il dito: per tornare indietro bastano pochi millimetri
  move(p) { const d = this.d, R = this.r; if (!d || d.id !== (p.id ?? 0)) return; d.x = p.x; d.y = p.y; const X = d.x - d.x0, Y = d.y - d.y0, D = hypot(X, Y); if (D > R) { d.x0 += X / D * (D - R); d.y0 += Y / D * (D - R); } }
  up(p) { if (this.d?.id === (p.id ?? 0)) this.d = null; }
  libera() { this.d = null; }
  asse(q) { return max(-1, min(1, sign(q) * max(0, abs(q) - this.morto) / (1 - this.morto))); }
  get x() { return this.d ? this.asse((this.d.x - this.d.x0) / this.r) : 0; }
  get y() { return this.d ? this.asse((this.d.y0 - this.d.y) / this.r) : 0; }
  // solo un anello e un pomello leggero: sotto si continua a vedere il gioco. col: il colore del pomello
  disegna(g, dt = .016, col = '#ffc233', vis = 1) {
    const R = this.r; this.k += ((this.d ? 1 : 0) - this.k) * (1 - exp(-dt * 16)); if (this.d) this.u = { ...this.d }; const u = this.u; if (!u || this.k < .03) return; const X = max(-R, min(R, u.x - u.x0)), Y = max(-R, min(R, u.y - u.y0)); g.save(); g.globalAlpha = this.k * vis;
    g.strokeStyle = '#0d252699'; g.lineWidth = 7; g.beginPath(); g.arc(u.x0, u.y0, R + 14, 0, 7); g.stroke(); g.strokeStyle = '#f6ecd8'; g.lineWidth = 3; g.stroke(); g.globalAlpha = this.k * .72 * vis; g.fillStyle = col; g.strokeStyle = '#0d2526'; g.beginPath(); g.arc(u.x0 + X, u.y0 + Y, 25, 0, 7); g.fill(); g.stroke(); g.restore();
  }
}
