import { Scopa } from '../../js/scopa.js';
export default class extends Scopa { constructor(api) { super(api); this.quanti = +api.opt.giocatori || 2; this.inMano = 3; this.sulTavolo = 4; this.avvia(); this.score = this.s.pt[0] * 100; } }
