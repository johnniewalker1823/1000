import { Lanes } from '../../js/lanes.js';
import { C } from '../../js/base.js';
export default class extends Lanes {
  constructor(api) { super(api); this.startSong(api.opt.brano, { delay: 3 }); this.pl.level('lead', 0); this.chart(this.by(1, .5, .25), 4); this.notes.forEach(n => { n.lane = n.m; n.color = C.mint; }); const ms = this.notes.map(n => n.m); this.lo = Math.min(...ms); this.hi = Math.max(...ms); while (this.hi - this.lo < 11) this.hi++; if ([1, 3, 6, 8, 10].includes(this.lo % 12)) this.lo--; if ([1, 3, 6, 8, 10].includes(this.hi % 12)) this.hi++; this.see = this.by(2.6, 2.1, 1.7); }
  at(n) { const [x, y, w] = this.keyRect(n.m); return [x + w / 2, y]; }
  note(m, p) { this.play('piano', m, 0, .35, .9); if (!this.strike(m, p.t, p.id)) { const t = this.pl.pos(p.t); if (this.notes.some(n => !n.st && Math.abs(n.t - t) < .2)) { const [x, y, w] = this.keyRect(m); this.bad(x + w / 2, y - 20, 'NOTA SBAGLIATA'); } } }
  frame(now) {
    this.begin(now); const t = this.step(now), g = this.g, next = this.notes.find(n => !n.st), ky = this.kb(this.lo, this.hi, { fill: m => next && this.lv < 2 && next.m === m && next.t - t < 1 ? C.mint : null }), px = (ky - 70) / this.see; g.save(); g.beginPath(); g.rect(0, 0, this.W, ky); g.clip();
    for (let m = this.lo; m <= this.hi; m++) if (m % 12 === 0) { g.fillStyle = C.up; g.fillRect(this.keyRect(m)[0], 0, 2, ky); } for (let b = Math.ceil(t / this.spb / this.song.bar); b * this.song.bar * this.spb < t + this.see; b++) { g.fillStyle = C.up; g.fillRect(0, ky - (b * this.song.bar * this.spb - t) * px, this.W, 2); }
    for (const n of this.seen(t, this.see)) { const [x, , w] = this.keyRect(n.m), h = Math.max(20, (n.hold || this.spb * .22) * px), y = ky - (n.t - t) * px; g.fillStyle = n.st === 3 ? '#47605e' : [1, 3, 6, 8, 10].includes(n.m % 12) ? C.sky : C.mint; g.beginPath(); g.roundRect(x + 2, y - h, w - 4, h, 5); g.fill(); } g.restore(); g.fillStyle = C.red; g.fillRect(0, ky - 4, this.W, 4); this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); this.combo_(); this.intro(t); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) this.tapKey(n.m, now); }
}
