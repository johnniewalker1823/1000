import { Lanes } from '../../js/lanes.js';
import { C, LANE, clamp, judge } from '../../js/base.js';
export default class extends Lanes {
  constructor(api) { super(api); this.startSong(api.opt.brano); this.chart(this.by(1, .5, .5), 5); const S = this.sw = this.spb * this.song.bar; let c = 0; const ms = this.notes.map(n => n.m), lo = Math.min(...ms), hi = Math.max(...ms); this.notes.forEach((n, i) => { n.k = Math.floor(n.t / S + 1e-6); const f = n.t / S - n.k; n.y = n.k % 2 ? 1 - f : f; n.x = .1 + .8 * (n.m - lo) / Math.max(1, hi - lo); const p = this.notes[i - 1]; if (p && Math.abs(p.x - n.x) < .12 && Math.abs(p.y - n.y) < .16) n.x = p.x > .5 ? p.x - .24 : p.x + .24; n.color = LANE[n.k % 4]; n.y2 = n.hold ? n.y + (n.k % 2 ? -1 : 1) * Math.min(n.hold / S, 1 - f) : n.y; if (n.hold) n.hold = Math.min(n.hold, (1 - f) * S); }); }
  at(n) { return [n.x * this.W, 90 + n.y * (this.H - 130)]; }
  touch(p) { const t = this.pl.pos(p.t); let best = null; for (const n of this.notes) { if (n.t > t + .16) break; if (n.st) continue; const [x, y] = this.at(n), d = Math.hypot(p.x - x, p.y - y); if (d < 62 && Math.abs(n.t - t) < .14 && !best) best = n; } if (!best) return; this.hitNote(best, p, t); }
  hitNote(n, p, t) { const [x, y] = this.at(n); n.st = n.hold ? 1 : 2; if (n.hold) this.grip[p.id] = n; this.good(judge(clamp(t - n.t, -.139, .139)), x, y, n.color); this.play('hat', 0, 0, .1, .9); }
  frame(now) {
    this.begin(now); const t = this.step(now), g = this.g, { W, H, sw } = this, k = Math.floor(t / sw), f = t / sw - k, Y = v => 90 + v * (H - 130), y = Y(k % 2 ? 1 - f : f), R = clamp(W * .075, 26, 40);
    for (const n of [...this.seen(t, sw * 1.1)].reverse()) { if (n.k > k + 1) continue; const [x, ny] = this.at(n), soon = n.k === k, a = soon ? 1 : .3; g.globalAlpha = a; if (n.hold) { g.strokeStyle = n.color; g.lineWidth = R * .8; g.lineCap = 'round'; g.globalAlpha = a * .4; g.beginPath(); g.moveTo(x, ny); g.lineTo(x, Y(n.y2)); g.stroke(); g.lineCap = 'butt'; g.globalAlpha = a; } g.fillStyle = n.st === 3 ? '#47605e' : n.color; const s = soon ? clamp(1.05 - (n.t - t) / sw * .5, .5, 1.05) : .5; g.beginPath(); g.arc(x, ny, R * s, 0, 7); g.fill(); g.fillStyle = C.bg; g.beginPath(); g.arc(x, ny, R * s * .45, 0, 7); g.fill(); g.globalAlpha = 1; }
    if (t > -sw) { g.fillStyle = C.ink; g.fillRect(0, y - 2, W, 4); g.fillStyle = C.ink; g.beginPath(); const d = k % 2 ? -1 : 1; g.moveTo(0, y - 9); g.lineTo(0, y + 9); g.lineTo(14, y); g.moveTo(W, y - 9); g.lineTo(W, y + 9); g.lineTo(W - 14, y); g.fill(); } this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); this.intro(t); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) this.hitNote(n, { id: 'd' + n.t }, n.t); }
}
