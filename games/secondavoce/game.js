import { Lanes } from '../../js/lanes.js';
import { C, judge } from '../../js/base.js';
const BL = [1, 3, 6, 8, 10];
export default class extends Lanes {
  constructor(api) { super(api); this.startSong(api.opt.brano, { delay: 3 }); this.chart(this.by(2, 1, 1), 4, { holds: false }); const pcs = this.song.tracks.lead.notes.map(n => n[2] % 12), cnt = Array(12).fill(0); pcs.forEach(p => cnt[p]++); let best = [0, -1]; for (let t = 0; t < 12; t++) { const s = [0, 2, 4, 5, 7, 9, 11].reduce((a, x) => a + cnt[(t + x) % 12], 0) + cnt[t] * .1; if (s > best[1]) best = [t, s]; } this.sc = new Set([0, 2, 4, 5, 7, 9, 11].map(x => (x + best[0]) % 12)); const ms = this.notes.map(n => n.m); this.lo = Math.min(...ms) - 5; this.hi = Math.max(...ms) + 5; if (BL.includes(this.lo % 12)) this.lo--; if (BL.includes(this.hi % 12)) this.hi++; }
  // terza o sesta nella scala: voce piena; quinta, quarta, ottava: accettata
  rate(m, x) { const i = Math.abs(x - m) % 12; if (x === m) return 0; if ([3, 4, 8, 9].includes(i) && this.sc.has(x % 12)) return 2; if ([0, 5, 7].includes(i)) return 1; return 0; }
  at(n) { const [x, y, w] = this.keyRect(n.m); return [x + w / 2, y]; }
  note(x, p) { this.play('piano', x, 0, .5, .85); const t = this.pl.pos(p.t), n = this.notes.find(n => !n.st && Math.abs(n.t - t) < .2); if (!n) return; const [kx, y, w] = this.keyRect(x), q = this.rate(n.m, x); if (!q) { n.st = 3; return this.bad(kx + w / 2, y - 20, x === n.m ? 'È LA MELODIA' : 'STONA'); } n.st = 2; const j = judge(Math.min(.139, Math.abs(t - n.t) * .7)); this.good(q === 2 ? j : { ...j, pts: j.pts / 2, name: 'VUOTA' }, kx + w / 2, y, q === 2 ? C.mint : C.sky); }
  frame(now) {
    this.begin(now); const t = this.step(now, .2), g = this.g, next = this.notes.find(n => !n.st), ok = next && next.t - t < 1.2, ky = this.kb(this.lo, this.hi, { fill: m => ok && m === next.m ? C.yel : ok && this.lv === 0 && this.rate(next.m, m) === 2 ? C.mint : null }), see = 2.8, px = (ky - 70) / see; g.save(); g.beginPath(); g.rect(0, 0, this.W, ky); g.clip(); for (const n of this.seen(t, see)) { const [x, , w] = this.keyRect(n.m), y = ky - (n.t - t) * px; g.fillStyle = n.st === 3 ? '#47605e' : C.yel; g.beginPath(); g.roundRect(x + 1, y - 26, w - 2, 26, 6); g.fill(); } g.restore();
    g.fillStyle = C.red; g.fillRect(0, ky - 4, this.W, 4); this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); this.intro(t); if (t < 0) this.say('Il giallo è la melodia: tu suona una terza o una sesta', this.H * .46, 15, C.ink, 400); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) { for (let m = this.lo; m <= this.hi; m++) if (this.rate(n.m, m) === 2) { this.tapKey(m, now); break; } } }
}
