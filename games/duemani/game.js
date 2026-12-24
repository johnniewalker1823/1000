import { Base, C, judge, clamp, text } from '../../js/base.js';
const PAIR = [[[1, 1.5], [1.2, .9], [.8, 1.2], [1.1, .75]], [[.8, 1.1], [.9, .66], [.7, 1.05], [.62, .85]], [[.7, .92], [.55, .8], [.62, .47], [.5, .68]]];
export default class extends Base {
  constructor(api) { super(api); this.lives = 5; this.i = -1; this.next(); }
  next() { this.i++; this.per = this.i < 4 ? PAIR[this.lv][this.i] : [.45 + this.r() * .6, .45 + this.r() * .6]; this.t0 = this.now + 1.2; this.k = [0, 0]; this.until = this.t0 + 14; if (this.i) this.fx.say('NUOVI TEMPI', this.W / 2, this.H * .5, C.mint, 40); }
  hit(s, now) { const T = this.t0 + this.k[s] * this.per[s], e = now - T, x = this.W * (s ? .75 : .25), y = this.H / 2; if (Math.abs(e) < .15) { this.good(judge(clamp(e, -.139, .139)), x, y, s ? C.sky : C.red); this.k[s]++; } else if (now > this.t0 - .3) { this.bad(x, y, e < 0 ? 'PRESTO' : 'TARDI'); if (this.lv) this.lose(); } }
  lose() { this.lives--; this.api.buzz(70); if (this.lives <= 0) this.end(this.i > 4 ? 3 : this.i > 2 ? 2 : this.i > 0 ? 1 : 0, [['Coppie di tempi superate', this.i], ['Colpi giusti', this.hits], ['Serie migliore', this.maxCombo]]); }
  touch(p) { this.hit(p.x < this.W / 2 ? 0 : 1, p.t); }
  frame(now) { this.begin(now); const g = this.g, { W, H } = this; [0, 1].forEach(s => { const x = W * (s ? .75 : .25), y = H / 2, R = W * .15, per = this.per[s]; if (now > this.t0 + this.k[s] * per + .15) { this.k[s]++; this.bad(x, y); this.lose(); } const left = this.t0 + this.k[s] * per - now, q = clamp(left / per, 0, 1.6); g.fillStyle = s ? '#17394a' : '#4a2620'; g.fillRect(s * W / 2, 0, W / 2, H); g.fillStyle = s ? C.sky : C.red; g.beginPath(); g.arc(x, y, R * (1 + clamp(1 - Math.abs(left) * 8, 0, 1) * .12), 0, 7); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 5; g.beginPath(); g.arc(x, y, R * (1 + q * 1.1), 0, 7); g.stroke(); }); this.hud(C.ink, `Coppia ${this.i + 1}`); if (now < this.t0) this.say('Un pollice per lato', H * .8, 28); if (now > this.until) this.next(); this.fx.draw(g, now); }
  demo(now) { [0, 1].forEach(s => { if (now >= this.t0 + this.k[s] * this.per[s]) this.hit(s, now); }); }
}
