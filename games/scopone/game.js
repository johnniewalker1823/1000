import { Scopa } from '../../js/scopa.js';
export default class extends Scopa { constructor(api) { super(api); const sc = api.opt.regole !== 'classico'; this.quanti = 4; this.inMano = sc ? 10 : 9; this.sulTavolo = sc ? 0 : 4; this.avvia(); this.score = this.s.pt[0] * 100; } }
