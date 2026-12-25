import { Frasi } from '../../js/frasi.js';
import { C } from '../../js/base.js';
import Tappe from './tappe.js';
// giri di batteria in sedicesimi e una frase di piano sopra, ogni volta nuovi
const G = {
  rock: { v: 1, K: [['x.......x.......', 'x.......x.x.....'], ['x.....x.x.......', 'x..x....x.x.....']], S: '....x.......x...' }, ballata: { v: .8, K: [['x...............', 'x.........x.....'], ['x.....x...x.....', 'x......xx.......']], S: '........x.......' }, disco: { v: 1.15, K: [['x...x...x...x...', 'x...x...x...x...'], ['x...x...x...x...', 'x...x...x...x.x.']], S: '....x.......x...' }, funk: { v: .96, K: [['x.x.......x.....', 'x.....x...x.....'], ['x..x......x..x..', 'x.x....x..x.....']], S: '....x.......x...' },
};
class Ricrea extends Frasi {
  constructor(api) { super(api); this.gen = api.opt.base && api.opt.base !== 'tutte' ? [api.opt.base] : Object.keys(G); this.parte(); }
  nuova(k) {
    const r = this.r, X = G[this.gen[k % this.gen.length]], fit = Math.min(3, this.lv + Math.floor(k / 3)), nb = k < 2 && !this.lv ? 1 : 2, tamb = [], n = []; for (let b = 0; b < nb; b++) { const K = X.K[fit > 1 ? 1 : 0][r.int(0, 1)]; for (let i = 0; i < 16; i++) { if (K[i] === 'x') tamb.push([b * 4 + i / 4, .2, 0]); if (X.S[i] === 'x' && (fit || i === 12 || X.S[4] !== 'x' || r() < .5)) tamb.push([b * 4 + i / 4, .2, 1]); if (fit === 2 && i % 4 === 0 || fit === 3 && i % 2 === 0) tamb.push([b * 4 + i / 4, .2, 2]); } }
    const ton = r.pick([[57, 60, 62, 64, 67, 69], [60, 62, 64, 67, 69, 72], [62, 65, 67, 69, 72, 74], [64, 67, 69, 71, 74, 76]]), passi = fit === 0 ? [0, 4, 8, 12] : fit < 3 ? [0, 2, 4, 6, 8, 10, 12, 14] : [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14]; const quante = [3, 4, 5, 6][fit]; let p = r.int(0, 3); const cella = r.shuffle(passi.filter(q => q)).slice(0, quante - 1).concat(0).sort((a, b) => a - b); for (let b = 0; b < nb; b++) cella.forEach((q, i) => { if (b && i === cella.length - 1) p = p > 2 ? 3 : 0; else if (i || b) p = Math.max(0, Math.min(5, p + r.pick([-2, -1, -1, 1, 1, 2]))); const s = (cella[i + 1] ?? 16) - q; n.push([b * 4 + q / 4, Math.min(1.5, s / 4), ton[p]]); });
    return { bpm: Math.round(this.by(72, 84, 98) * X.v), bar: 4, beats: nb * 4, parti: [{ n: 'PIANO', b: 'PIANO', col: C.mint, note: n }, { n: 'TAMBURI', b: 'TAMBURI', col: C.yel, tamb: true, note: tamb }] };
  }
}
export default class { constructor(api) { return new (api.opt.modo === 'tappe' || api.opt.modo === 'libero' ? Tappe : Ricrea)(api); } }
