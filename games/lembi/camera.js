// La telecamera di un foglio visto dall'alto: segue qualcuno, guarda un po' avanti, si allontana quando serve, trema per i colpi. Riusabile.
const { exp, max, min, sqrt, cos, sin, random } = Math;
export class Camera {
  constructor() { this.x = 0; this.y = 0; this.z = 7; this.base = 7; this.k = 1; this.W = 1; this.H = 1; this.scossa = 0; this.ox = 0; this.oy = 0; }
  // celle: quante unità quadrate del mondo si devono vedere, uguali in verticale e in orizzontale (così nessun formato vede di più)
  misura(W, H, celle = 4784) { this.W = W; this.H = H; this.base = sqrt(W * H / celle); this.z = this.base * this.k; }
  salta(x, y) { this.x = x; this.y = y; }
  // o: { avanti: [vx, vy] scostamento voluto, k: ingrandimento voluto (1 = normale), lesto: prontezza }
  segui(x, y, dt, o = {}) { const e = 1 - exp(-dt * (o.lesto || 7)), a = o.avanti || [0, 0]; this.ax = (this.ax || 0) + (a[0] - (this.ax || 0)) * (1 - exp(-dt * 2.2)); this.ay = (this.ay || 0) + (a[1] - (this.ay || 0)) * (1 - exp(-dt * 2.2)); this.x += (x + this.ax - this.x) * e; this.y += (y + this.ay - this.y) * e; this.k += ((o.k || 1) - this.k) * (1 - exp(-dt * .9)); this.z = this.base * this.k; this.scossa = max(0, this.scossa - dt * 2.6); const s = this.scossa ** 2 * 9, t = random() * 6.3; this.ox = cos(t) * s; this.oy = sin(t) * s; }
  colpo(f) { this.scossa = min(1, max(this.scossa, f)); }
  X(x) { return (x - this.x) * this.z + this.W / 2 + this.ox; } Y(y) { return (y - this.y) * this.z + this.H / 2 + this.oy; }
  // mette la tela in unità del mondo (dopo g.save())
  mondo(g) { g.translate(this.W / 2 + this.ox, this.H / 2 + this.oy); g.scale(this.z, this.z); g.translate(-this.x, -this.y); }
  vede(x, y, m = 0) { return Math.abs(x - this.x) < this.W / 2 / this.z + m && Math.abs(y - this.y) < this.H / 2 / this.z + m; }
  get riquadro() { const a = this.W / 2 / this.z, b = this.H / 2 / this.z; return [this.x - a, this.y - b, this.x + a, this.y + b]; }
}
