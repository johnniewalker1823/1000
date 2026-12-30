// La guida da corsa. Un dito dovunque sulla strada: di lato gira il volante, in avanti è il gas, indietro frena e poi fa retromarcia; alzandolo il taxi rallenta e si ferma.
// Con due dita il primo tiene il volante e il secondo il gas; tirato indietro, freno e retromarcia. Con il telefono in orizzontale il gas è la metà destra.
// Si prova con node: tassista/provaleva.mjs
import { Levetta, RAGGIO } from '../../js/levetta.js';
import { text } from '../../js/util.js';
const { min, max, abs } = Math; export const R = RAGGIO;
export class Leva extends Levetta {
  constructor() { super(RAGGIO, .1); Object.assign(this, { modo: 'leva', passo_: 0, st: 0, retro: false, p2: null, usato: 0 }); }
  misura(W, H) { this.W = W; this.H = H; }
  libera() { super.libera(); this.p2 = null; this.retro = false; this.st = 0; }
  down(p) { const o = this.W > this.H, i = p.id ?? 0; if (!this.p2 && (o ? p.x > this.W / 2 : this.d)) { this.p2 = { id: i, x: p.x, y0: p.y, y: p.y }; return true; } return super.down(p); }
  move(p) { const q = this.p2; if (q && q.id === (p.id ?? 0)) { q.x = p.x; q.y = p.y; if (q.y - q.y0 > 46) q.y0 = q.y - 46; if (q.y < q.y0) q.y0 = q.y; return; } super.move(p); }
  up(p) { if (this.p2?.id === (p.id ?? 0)) { this.p2 = null; return; } super.up(p); }
  // quanto si spinge, da -1 (indietro) a 1 (tutto gas); null = nessun dito
  get spinta() { const q = this.p2; if (q) return q.y - q.y0 > 16 ? -min(1, (q.y - q.y0) / 40) : 1; return this.d ? this.W > this.H ? this.y < -.3 ? this.y : max(.12, this.y) : this.y : null; }
  // limite: la velocità della via, in metri al secondo
  passo(dt, v, limite = 14) {
    this.dt = dt; const s = this.spinta, x = this.st = this.x; if (s === null) { this.retro = false; return { st: 0, gas: 0, freno: abs(v) > .05 ? .42 : 0 }; }
    // indietro resta indietro anche sterzando fino in fondo: si esce solo riportando il dito in avanti
    if (s < (this.retro || this.frena ? -.12 : -.3)) { this.frena = true; if (v < .5) this.retro = true; return this.retro ? { st: x, gas: 0, freno: 0, retro: true } : { st: x, gas: 0, freno: min(1, .45 + -s * .7) }; }
    this.retro = this.frena = false; const corsa = 5 + (max(limite, 5) - 5) * max(0, s), curva = 5.2 + max(0, s) * 1.6, t = corsa + (min(corsa, curva) - corsa) * abs(x) ** 1.6, e = t - v; // più si sterza, più rallenta da solo
    return { st: x, gas: e > .1 ? min(1, .4 + e * .5) : 0, freno: e < -.5 ? min(.6, -e * .14) : 0 };
  }
  disegna(g, v = 0) {
    super.disegna(g, .016, !this.p2 && this.frena ? '#ff7a5c' : '#ffc233'); const o = this.W > this.H, q = this.p2; if (!o && !q) return; const X = q ? q.x : this.W - 74, Y = q ? q.y0 : this.H - 92, k = this.frena && q; g.save(); g.globalAlpha = q ? .9 : .6; g.fillStyle = k ? '#ff7a5c' : q ? '#5fd08a' : '#0d2526c0'; g.strokeStyle = '#f6ecd8'; g.lineWidth = 3; g.beginPath(); g.roundRect(X - 31, Y - 46, 62, 92, 16); g.fill(); g.stroke(); g.globalAlpha = 1; text(g, k ? this.retro ? 'Retro' : 'Freno' : 'Gas', X, Y, 17, q ? '#0d2526' : '#f6ecd8', 'center', 800); g.restore();
  }
}
