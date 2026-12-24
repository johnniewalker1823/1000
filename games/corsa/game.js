import { Lanes } from '../../js/lanes.js';
import { C, clamp, text } from '../../js/base.js';
export default class extends Lanes {
  constructor(api) { super(api); this.startSong(api.opt.brano); this.chart(this.by(2, 1, 1), 4, { holds: false }); let prev = 60; this.notes.forEach((n, i) => { n.kind = i % 5 === 3 && i > 3 ? 'alto' : n.m > prev + 4 && i > 6 ? 'doppio' : 'basso'; prev = n.m; }); if (this.lv === 2) this.notes = this.notes.filter((n, i) => true); this.lives = this.by(8, 6, 5); this.j = -9; this.s = -9; this.trail = 0; }
  at() { return [this.W * .26, this.H * .62]; }
  get jt() { return Math.min(.52, this.spb * .95); }
  act(kind, now) { const t = this.pl.pos(now); if (kind === 'giu') { this.s = t; this.j = -9; } else { if (t - this.j < this.jt * .8) return; this.j = t; this.s = -9; } this.play(kind === 'giu' ? 'hat' : 'click', 76, 0, .05, .5); const n = this.notes.find(n => !n.st && Math.abs(n.t - t) < .16); if (n && (n.kind === 'alto') === (kind === 'giu')) this.strike(n.lane, now, 'x', .16); }
  touch(p) { this.act(p.x < this.W / 2 ? 'giu' : 'su', p.t); }
  key(k, t, r) { if (!r) this.act(k === 'ArrowDown' ? 'giu' : 'su', t); }
  bad(...a) { super.bad(...a); } missed() { this.lives--; this.hurt = this.now; this.play('kick', 0, 0, .2, 1); this.api.buzz(70); if (!this.lives) this.end(0, [['Ostacoli superati', this.hits], ['Brano', Math.round(this.pl.pos(this.now) / this.pl.length * 100) + '%']], this.song.title); }
  frame(now) {
    this.begin(now, C.red); const t = this.step(now, .16); if (this.over) return; const g = this.g, { W, H } = this, px = W * .42, fy = H * .66, X = W * .26, k = (t - this.j) / this.jt, y = k >= 0 && k < 1 ? 4 * k * (1 - k) * 92 : 0, sl = t - this.s < .34 && t > this.s, pul = 1 - (((t / this.spb) % 1) + 1) % 1;
    g.fillStyle = C.yel; g.beginPath(); g.arc(W * .72, H * .3, W * .17 + pul * 10, 0, 7); g.fill(); for (const [sp, h, c] of [[.12, .3, '#e04a2c'], [.35, .17, '#b53a22']]) { g.fillStyle = c; for (let i = -1; i < 7; i++) { const x = ((i * W * .3 - t * px * sp) % (W * 1.8) + W * 1.8) % (W * 1.8) - W * .3, hh = H * h * (.6 + .4 * Math.abs(Math.sin(i * 7.3))); g.fillRect(x, fy - hh, W * .2, hh); } }
    g.fillStyle = C.bg; g.fillRect(0, fy, W, H); g.fillStyle = C.up; for (let b = Math.floor(t / this.spb) - 2; b * this.spb < t + 2.5; b++) g.fillRect(X + (b * this.spb - t) * px, fy + 6, 4, 14);
    for (const n of this.notes) { if (n.t < t - 1) continue; if (n.t > t + 2) break; const x = X + (n.t + this.jt * .45 - (n.kind === 'alto' ? this.jt * .3 : 0) - t) * px; g.fillStyle = n.st === 3 ? '#47605e' : C.bg; if (n.kind === 'alto') { g.fillRect(x - 20, fy - 190, 40, 152); g.fillStyle = C.yel; g.fillRect(x - 20, fy - 46, 40, 8); } else { const w = n.kind === 'doppio' ? 26 : 17; g.beginPath(); g.moveTo(x - w, fy); g.lineTo(x, fy - 46); g.lineTo(x + w, fy); g.fill(); } }
    // corridore
    const run = Math.sin(t * 16) * 13; if (this.now - (this.hurt || -9) < .6 && Math.floor(now * 14) % 2) g.globalAlpha = .4; g.save(); g.translate(X, fy - y); if (sl) { g.fillStyle = C.ink; g.beginPath(); g.roundRect(-30, -24, 52, 20, 9); g.fill(); g.beginPath(); g.arc(26, -17, 13, 0, 7); g.fill(); } else { g.strokeStyle = C.ink; g.lineWidth = 8; g.lineCap = 'round'; const a = y ? 14 : run; g.beginPath(); g.moveTo(0, -30); g.lineTo(a, -4); g.moveTo(0, -30); g.lineTo(-a, -4); g.moveTo(0, -52); g.lineTo(-a * 1.1, -38); g.moveTo(0, -52); g.lineTo(a * 1.1, -42); g.moveTo(0, -56); g.lineTo(0, -30); g.stroke(); g.lineCap = 'butt'; g.fillStyle = C.ink; g.beginPath(); g.arc(3, -72, 14, 0, 7); g.fill(); g.fillStyle = C.bg; g.fillRect(6, -77, 12, 5); } g.restore(); g.globalAlpha = 1;
    this.hud(C.bg, this.mult > 1 ? '×' + this.mult : ''); this.say('', H * .85, 34, C.dim); text(this.g, 'SCIVOLA', this.W * .25, H * .84, 34, C.dim); text(this.g, 'SALTA', this.W * .75, H * .84, 34, C.dim); this.g.fillStyle = C.up; this.g.fillRect(this.W / 2 - 1, H * .7, 2, H * .3); if (t < 0) this.say(this.song.title, H * .2, 32, C.bg); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) this.act(n.kind === 'alto' ? 'giu' : 'su', now); }
}
