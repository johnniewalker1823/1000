import { Lanes, contour } from '../../js/lanes.js';
import { C } from '../../js/base.js';
import { chartOf } from '../../js/music.js';
export default class extends Lanes {
  constructor(api) {
    super(api); this.K = +api.opt.tasti; this.startSong(api.opt.brano); this.duck = true; const ch = chartOf(this.song, this.by(.5, .5, .25)), ls = contour(ch, this.K), S = this.spb, N = ch.map((n, i) => ({ t: n.b * S, lane: ls[i], hold: n.d >= 1.4 && n.gap >= 1.5 ? (Math.min(n.d, n.gap) - .5) * S : 0 }));
    if (this.lv) for (const [k, off] of [['kick', 0], ['snare', this.K - 1]]) for (const [b] of this.song.tracks[k].notes) { if (this.lv === 1 && b % 4) continue; const t = b * S, busy = new Set(N.filter(n => t >= n.t - .02 && t <= n.t + n.hold + .1).map(n => n.lane)); for (const l of [off, off ? off - 1 : 1]) if (!busy.has(l) && !N.some(n => n.lane === l && Math.abs(n.t - t) < .12)) { N.push({ t, lane: l }); break; } } // batteria sulle corsie esterne
    N.forEach(n => { n.color = [C.sky, C.ink][n.lane % 2 ^ (this.K === 7 && n.lane > 3 ? 1 : 0)]; if (this.K % 2 && n.lane === this.K >> 1) n.color = C.yel; }); this.setNotes(N); this.fl = Array(this.K).fill(0);
  }
  get w() { return Math.min(this.W, 620) / this.K; } get x0() { return (this.W - this.w * this.K) / 2; } get yl() { return this.H * .8; } at(n) { return [this.x0 + (n.lane + .5) * this.w, this.yl]; }
  tap(l, p) { this.fl[l] = 1; this.strike(l, p.t, p.id); }
  touch(p) { const l = Math.floor((p.x - this.x0) / this.w); if (l >= 0 && l < this.K) this.tap(l, p); }
  frame(now) {
    this.begin(now, C.deep); const t = this.step(now), g = this.g, { H, w, x0, yl, K } = this, see = this.by(1.5, 1.15, .85), px = yl / see; for (let i = 0; i < K; i++) { this.fl[i] = Math.max(0, this.fl[i] - this.dt * 6); g.fillStyle = i % 2 ? C.bg : C.up; g.fillRect(x0 + i * w, 0, w, H); if (this.fl[i]) { g.globalAlpha = this.fl[i] * .35; g.fillStyle = C.ink; g.fillRect(x0 + i * w, 0, w, H); g.globalAlpha = 1; } g.fillStyle = C.mid; g.fillRect(x0 + i * w + 4, yl + 8, w - 8, H - yl - 18); }
    for (const n of this.seen(t, see)) { const x = x0 + n.lane * w + 3, y = n.st === 1 ? yl : yl - (n.t - t) * px, c = n.st === 3 ? '#47605e' : n.color; g.fillStyle = c; if (n.hold) { const y2 = yl - (n.t + n.hold - t) * px; g.globalAlpha = .55; g.fillRect(x + w * .15, y2, w * .7 - 6, Math.max(0, y - y2)); g.globalAlpha = 1; } if (y < yl + 30) g.fillRect(x, y - 16, w - 6, 18); } g.fillStyle = C.red; g.fillRect(x0, yl - 2, w * K, 5); this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); this.combo_(); this.intro(t); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) this.tap(n.lane, { t: now, id: 'd' + n.lane }); }
}
