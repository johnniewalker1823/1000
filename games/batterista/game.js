import { Lanes } from '../../js/lanes.js';
import { C } from '../../js/base.js';
const P = [['hat', 'PIATTO', C.sky], ['snare', 'RULLANTE', C.yel], ['kick', 'CASSA', C.red], ['clap', 'TOM', C.mint]];
// ogni groove: [nome, piatto, rullante, cassa, tom] su 16 sedicesimi
const G = [['Quattro quarti', 'x.x.x.x.x.x.x.x.', '....x.......x...', 'x.......x.......', ''], ['Rock', 'x.x.x.x.x.x.x.x.', '....x.......x...', 'x.....x.x.......', ''], ['Disco', '..x...x...x...x.', '....x.......x...', 'x...x...x...x...', ''], ['Terzinato', 'x..x..x..x..x...', '....x.......x...', 'x.....x...x.....', ''], ['Con il tom', 'x.x.x.x.x.x.....', '....x.......x...', 'x.....x.x.......', '............x.xx'], ['Funk', 'x.x.x.x.x.x.x.x.', '....x..x.x..x...', 'x.x.......x..x..', ''], ['Rotto', 'x.x.x.x.x.x.x.x.', '....x..x.x..x..x', 'x.x.......xx....', ''], ['Tribale', '....x.......x...', '..x.......x.....', 'x.....x.x.....x.', '...x.x.....x.x..']];
export default class extends Lanes {
  constructor(api) {
    super(api); const set = this.by([0, 1, 2, 4], [1, 2, 3, 5, 4], [3, 5, 6, 7, 5, 6]), T = { bass: { gain: .7, notes: [] }, chords: { inst: 'stab', gain: .6, notes: [] }, click: { inst: 'click', gain: .3, notes: [] } }, notes = []; let b = 0; const bpm = this.by(84, 98, 112), spb = 60 / bpm; this.marks = [];
    set.forEach((gi, k) => { const gr = G[gi]; this.marks.push([b * spb, gr[0]]); for (let bar = 0; bar < 4; bar++) { const rt = [33, 33, 36, 31][bar]; [0, 1.5, 2.5].forEach(x => T.bass.notes.push([b + x, .5, rt, .8])); [.5, 2.5].forEach(x => [24, 27, 31].forEach(c => T.chords.notes.push([b + x, .3, rt + c, .6]))); for (let i = 0; i < 4; i++) T.click.notes.push([b + i, .05, 80, .5]); for (let l = 0; l < 4; l++) for (let s = 0; s < 16; s++) if (gr[l + 1][s] === 'x' && (this.lv || l || s % 4 === 0 || bar > 1)) notes.push({ t: (b + s / 4) * spb, lane: l, color: P[l][2] }); b += 4; } });
    this.startSong({ title: 'Scuola di batteria', by: `${set.length} groove`, bpm, bar: 4, beats: b, sections: [], tracks: T }); this.setNotes(notes); this.fl = [0, 0, 0, 0];
  }
  get y0() { return this.H * .7; } at(n) { return [this.W * (n.lane + .5) / 4, this.y0]; }
  pad(l, p) { this.fl[l] = 1; l === 3 ? this.play('kick', 0, 0, .2, .6) : this.play(P[l][0], 0, 0, .2, 1); if (l === 3) this.play('snare', 0, 0, .1, .25); this.strike(l, p.t, p.id); }
  frame(now) {
    this.begin(now); const t = this.step(now), g = this.g, { W, H, y0 } = this, see = 1.9, px = (y0 - 70) / see; for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? C.bg : C.up; g.fillRect(W * i / 4, 0, W / 4, y0); } for (let b = Math.ceil(t / this.spb); b * this.spb < t + see; b++) { g.fillStyle = b % 4 ? 'rgba(246,236,214,.1)' : 'rgba(246,236,214,.35)'; g.fillRect(0, y0 - (b * this.spb - t) * px, W, 2); }
    for (const n of this.seen(t, see)) { const [x] = this.at(n), y = y0 - (n.t - t) * px; if (y > y0 + 20) continue; g.fillStyle = n.st === 3 ? '#47605e' : n.color; g.beginPath(); g.roundRect(x - W * .105, y - 9, W * .21, 18, 9); g.fill(); } g.fillStyle = C.ink; g.fillRect(0, y0 - 2, W, 4);
    P.forEach((p, l) => { this.fl[l] = Math.max(0, this.fl[l] - this.dt * 6); this.btn(p[1], W * l / 4 + 4, y0 + 10, W / 4 - 8, H - y0 - 22, q => this.pad(l, q), { bg: this.fl[l] > .1 ? C.ink : p[2], px: Math.min(24, W / 19) }); }); const m = this.marks.findLast(m => m[0] <= t + 1); if (m && t > -1) this.say(m[1], 40, 26); this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); this.combo_(); this.intro(t); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) this.pad(n.lane, { t: now, id: 'd' }); }
}
