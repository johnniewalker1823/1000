import { Lanes } from '../../js/lanes.js';
import { C, text } from '../../js/base.js';
export default class extends Lanes {
  constructor(api) { super(api); this.startSong(api.opt.brano); this.chart(this.by(1, .5, .25), 4); let prev = 0; this.notes.forEach((n, i) => { n.lane = i % 4 === 0 ? 0 : n.m > prev ? 1 : n.m < prev ? 0 : this.notes[i - 1].lane; prev = n.m; n.color = n.lane ? C.sky : C.red; n.roll = n.hold; n.hold = 0; n.big = i % 16 === 0; }); this.fl = [0, 0]; this.rolls = 0; }
  get cx() { return this.W * .2; } at() { return [this.cx, this.H * .3]; }
  get dr() { return Math.min(this.W * .4, this.H * .24); }
  touch(p) { const d = Math.hypot(p.x - this.W / 2, p.y - this.H * .7), l = d < this.dr * .72 ? 0 : 1; this.beatIt(l, p); }
  beatIt(l, p) { this.play(l ? 'click' : 'kick', l ? 82 : 0, 0, .1, l ? .7 : 1); this.fl[l] = 1; const n = this.strike(l, p.t, p.id); if (n?.big) this.score += 300; const t = this.pl.pos(p.t); if (!n && this.notes.some(n => n.roll && t > n.t + .1 && t < n.t + n.roll)) { this.score += 100; this.rolls++; this.fx.burst(this.cx, this.H * .3, C.yel, 5); } }
  key(k, t, r) { if (!r && 'fjdk'.includes(k)) this.beatIt('fj'.includes(k) ? 0 : 1, { t }); }
  frame(now) {
    this.begin(now); const t = this.step(now), g = this.g, { W, H, cx } = this, y = H * .3, see = this.by(2.2, 1.7, 1.35), px = (W - cx) / see * .95, R = Math.min(30, H * .045); g.fillStyle = C.up; g.fillRect(0, y - 58, W, 116); g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.arc(cx, y, R + 6, 0, 7); g.stroke();
    for (let b = Math.ceil(t / this.spb / 4); b * 4 * this.spb < t + see; b++) { g.fillStyle = C.mid; g.fillRect(cx + (b * 4 * this.spb - t) * px, y - 58, 2, 116); } const l = [...this.seen(t, see)].reverse(); for (const n of this.notes) if (n.roll && n.t < t + see && n.t + n.roll > t) { const a = cx + (Math.max(t, n.t) - t) * px; g.fillStyle = C.yel; g.fillRect(a, y - R * .6, Math.max(0, cx + (n.t + n.roll - t) * px - a), R * 1.2); }
    for (const n of l) { const x = cx + (n.t - t) * px, r = n.big ? R * 1.35 : R; if (x < -40) continue; g.fillStyle = C.ink; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = n.st === 3 ? '#47605e' : n.color; g.beginPath(); g.arc(x, y, r - 4, 0, 7); g.fill(); }
    this.fl = this.fl.map(v => Math.max(0, v - this.dt * 7)); const D = this.dr, dy = H * .7; g.fillStyle = this.fl[1] > .1 ? C.ink : C.sky; g.beginPath(); g.arc(W / 2, dy, D, 0, 7); g.fill(); g.fillStyle = this.fl[0] > .1 ? C.ink : C.red; g.beginPath(); g.arc(W / 2, dy, D * .72, 0, 7); g.fill(); text(g, 'CENTRO', W / 2, dy, 32, C.bg); text(g, 'BORDO', W / 2, dy - D * .86, 22, C.bg); this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); if (this.combo > 4) this.say(this.combo, H * .13, 40, C.dim); if (t < 0) this.say(this.song.title, y, 30); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) this.beatIt(n.lane, { t: now, id: 'd' }); }
}
