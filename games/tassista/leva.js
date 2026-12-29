// La guida da corsa: il dito si appoggia dovunque sulla strada e lì nasce la leva (js/levetta.js). Di lato si sterza, in avanti si corre, indietro si frena e poi si va in retro; alzando il dito il taxi si ferma.
// Si prova con node: tassista/provaleva.mjs
import { Levetta, RAGGIO } from '../../js/levetta.js';
const { min, max, abs } = Math; export const R = RAGGIO;
export class Leva extends Levetta {
  constructor() { super(); Object.assign(this, { modo: 'leva', passo_: 0, st: 0, retro: false }); }
  misura(W, H) { this.W = W; this.H = H; }
  libera() { super.libera(); this.retro = false; this.st = 0; }
  // limite: la velocità della via, in metri al secondo
  passo(dt, v, limite = 14) {
    this.dt = dt; if (!this.d) { this.retro = false; this.st = 0; return { st: 0, gas: 0, freno: abs(v) > .05 ? .5 : 0 }; }
    const { x, y } = this; this.st = x; if (y < -.45 && abs(y) > abs(x) * .8) { if (v < .35) this.retro = true; return this.retro ? { st: x, gas: 0, freno: 0, retro: true } : { st: x, gas: 0, freno: min(1, .35 + (-y - .45) * 1.2) }; }
    this.retro = false; const corsa = 6.5 + (max(limite, 6.5) - 6.5) * max(0, y), t = min(corsa, limite) * (1 - abs(x) ** 1.3) + 4.6 * abs(x) ** 1.3, e = t - v; // più si sterza, più rallenta da solo: le svolte riescono con un dito
    return { st: x, gas: e > .1 ? min(1, .3 + e * .5) : 0, freno: e < -.5 ? min(.6, -e * .16) : 0 };
  }
  disegna(g) { super.disegna(g, .016, this.y < -.45 ? '#ff7a5c' : '#ffc233'); }
}
