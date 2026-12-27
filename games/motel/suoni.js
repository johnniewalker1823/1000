// I suoni della notte: pioggia, ronzio del neon, passi di sopra, la radio che gracchia (melodia nostra).
import { rumore, continuo } from '../../js/rumori.js';
const FUORI = ['strada', 'parcheggio', 'piscina'], VETRI = ['auto', 'cabina', 'stanza9', 'reception', 'sala', 's1', 's2', 's3', 's4', 's6', 's7', 's10', 'soffitta'];
const ARIA = [[57, 1], [60, .5], [64, 1.5], [62, 1], [60, .5], [59, 1.5], [57, 1], [55, .5], [60, 1.5], [59, 2], [52, 1], [57, 1], [60, .5], [65, 1.5], [64, 1], [62, .5], [60, 1.5], [59, 1], [56, .5], [57, 3]];
export class Notturno {
  constructor(g) { this.g = g; this.dopo = []; this.p = continuo('rumore', 0, 1500); this.n = continuo('sawtooth', 100, 420); this.t = 0; this.p.set(0); this.n.set(0); }
  luogo(l, peso, fuori) { const v = FUORI.includes(l) ? .16 : VETRI.includes(l) ? .055 : .025; this.p.set(fuori ? .02 : v); this.n.set(['reception', 'corr1', 'corr2', 'bagno', 'ufficio', 'lavanderia', 'distributore', 'parcheggio', 'sala'].includes(l) && !fuori ? .012 + Math.min(6, peso) * .004 : 0); }
  tra(s, f) { this.dopo.push([this.t + s, f]); }
  uno(k) {
    if (k === 'campanello') { this.g.play('pluck', 93, 0, .8, .5); this.tra(.05, () => this.g.play('pluck', 98, 0, 1, .28)); } if (k === 'chiave') { [0, .12, .3].forEach((s, i) => this.tra(s, () => rumore('tic', .5, 1.4 + i * .3))); } if (k === 'porta') rumore('porta', .35, .8);
    if (k === 'ronzio') { [0, .16, .22, .5].forEach(s => this.tra(s, () => rumore('tic', .5, .6))); this.n.set(.07); this.tra(.8, () => this.n.set(.014)); } if (k === 'sopra') for (let i = 0; i < 6; i++) this.tra(.2 + i * .62 + (i % 2) * .05, () => rumore('passo', .8, .45, -.6 + i * .22)); if (k === 'passi') for (let i = 0; i < 3; i++) this.tra(i * .2, () => rumore('passo', .3, 1));
  }
  radio(s = 14) { let t = .2; for (const [m, d] of ARIA) { if (t > s) break; const v = .2 + Math.random() * .16; this.tra(t, () => this.g.play('pluck', m + 12, 0, d * .5, v)); if (Math.random() < .45) this.tra(t + d * .2, () => rumore('tic', .2, .5 + Math.random())); t += d * .46; } }
  tuono() { rumore('tuono', .3, .6); }
  frame(t) { this.t = t; if (!this.dopo.length) return; const O = this.dopo.filter(x => x[0] <= t); if (O.length) { this.dopo = this.dopo.filter(x => x[0] > t); O.forEach(x => x[1]()); } }
  via() { this.dopo = []; this.p.via(); this.n.via(); }
}
