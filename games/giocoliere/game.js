import { Base, C, LANE, clamp, judge, text } from '../../js/base.js';
export default class extends Base {
  constructor(api) { super(api); this.lives = 3; this.balls = []; this.t = 0; this.hand = [0, 0]; this.after(.8, () => this.add()); }
  add() { const k = this.balls.length, T = [1.5, 1.15, 1.85, .95, 1.6, 1.3, 2.05][k % 7] * this.by(1.15, 1, .85); this.balls.push({ T, side: k % 2, from: 1 - k % 2, at: this.now, col: LANE[k % 6], land: this.now + T + .6, up: T + .6 }); this.fx.say(k ? 'UN’ALTRA' : 'PRONTO', this.W / 2, this.H * .3, C.mint, 40); }
  touch(p) {
    const s = p.x < this.W / 2 ? 0 : 1; this.hand[s] = 1; const b = this.balls.filter(b => b.side === s && Math.abs(b.land - p.t) < .17).sort((a, c) => a.land - c.land)[0], [x, y] = this.xy(s); if (!b) { this.bad(x, y - 60, 'A VUOTO'); return; }
    const j = judge(p.t - b.land) || { pts: 50, name: 'PER UN PELO', color: C.dim }; this.good(j, x, y - 30, b.col); this.play('click', 60 + this.balls.indexOf(b) * 3, 0, .05, .5); b.from = s; b.side = 1 - s; b.up = b.T; b.at = b.land; b.land += b.T;
  }
  xy(s) { return [this.W * (s ? .76 : .24), this.H * .72]; }
  frame(now) {
    this.begin(now); const g = this.g, { W, H } = this; this.t += this.dt; if (this.balls.length && this.t > this.balls.length * this.by(16, 13, 11) && this.balls.length < 7) this.add();
    // giocoliere
    g.fillStyle = C.up; g.beginPath(); g.moveTo(W * .5 - 60, H); g.quadraticCurveTo(W * .5 - 70, H * .72, W * .5, H * .7); g.quadraticCurveTo(W * .5 + 70, H * .72, W * .5 + 60, H); g.fill(); g.fillStyle = C.ink; g.beginPath(); g.arc(W / 2, H * .64, 36, 0, 7); g.fill(); g.fillStyle = C.red; g.beginPath(); g.moveTo(W / 2 - 34, H * .64 - 18); g.lineTo(W / 2, H * .64 - 74); g.lineTo(W / 2 + 34, H * .64 - 18); g.fill(); const lk = this.balls[0] ? Math.sin(this.t * 3) * 5 : 0; g.fillStyle = C.bg; g.fillRect(W / 2 - 14 + lk, H * .64 - 8, 6, 9); g.fillRect(W / 2 + 8 + lk, H * .64 - 8, 6, 9);
    [0, 1].forEach(s => { const [x, y] = this.xy(s); this.hand[s] = Math.max(0, this.hand[s] - this.dt * 6); g.strokeStyle = C.up; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(W / 2 + (s ? 46 : -46), H * .85); g.lineTo(x, y + 26 - this.hand[s] * 18); g.stroke(); g.lineCap = 'butt'; g.fillStyle = C.yel; g.beginPath(); g.ellipse(x, y + 18 - this.hand[s] * 18, 46, 14, 0, 0, 7); g.fill(); });
    for (const b of this.balls) { const k = (now - b.at) / b.up, [x0, y] = this.xy(b.from), [x1] = this.xy(b.side), x = x0 + (x1 - x0) * k, h = (H * .52) * clamp(b.T / 2, .4, 1); const yy = y - 4 * h * k * (1 - k); g.fillStyle = b.col; g.beginPath(); g.arc(x, yy, 17, 0, 7); g.fill(); if (now > b.land + .17) { this.lives--; this.bad(x1, y - 50, 'CADUTA'); this.api.buzz(80); this.play('kick'); b.at = now + .6; b.up = b.T + .4; b.land = b.at + b.up; b.from = 1 - b.side; if (this.lives <= 0) return this.end(this.balls.length > 5 ? 3 : this.balls.length > 3 ? 2 : this.balls.length > 1 ? 1 : 0, [['Palline in aria', this.balls.length], ['Prese', this.hits], ['Durata', Math.round(this.t) + ' s']]); } }
    this.hud(C.ink, `${this.balls.length} in aria`); this.fx.draw(g, now);
  }
  demo(now) { for (const b of this.balls) if (now >= b.land) this.touch({ x: b.side ? this.W - 5 : 5, y: 0, t: now }); }
}
