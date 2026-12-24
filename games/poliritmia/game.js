import { Base, C, judge, text, clamp } from '../../js/base.js';
const SET = [[[2, 1], [2, 3], [3, 2], [4, 2], [3, 4]], [[2, 3], [3, 4], [4, 3], [2, 5], [5, 3]], [[3, 4], [5, 4], [4, 5], [7, 4], [5, 7]]];
export default class extends Base {
  constructor(api) { super(api); this.i = -1; this.next(); }
  next() { this.i++; if (this.i >= 5) return this.byAcc(); [this.a, this.b] = SET[this.lv][this.i]; this.cy = Math.max(this.a, this.b) * this.by(.52, .45, .4); this.t0 = this.ct + 1.4; this.cycles = 8; const n = []; for (let c = 0; c < this.cycles; c++) { [this.a, this.b].forEach((k, s) => { for (let i = 0; i < k; i++) { const t = this.t0 + (c + i / k) * this.cy; if (c < 4) this.play(s ? 'pluck' : 'click', s ? (i ? 72 : 79) : (i ? 67 : 74), t, .08, c < 2 ? .9 : .4); if (c > 1) n.push({ t, s, st: 0 }); } }); } this.notes = n; this.total += n.length; this.fl = [0, 0]; }
  hit(s, now) { this.fl[s] = 1; const n = this.notes.find(n => !n.st && n.s === s && Math.abs(n.t - now) < .13), x = this.W * (s ? .75 : .25), y = this.H * .7; if (now < this.t0 + 1.85 * this.cy) return; if (!n) return this.bad(x, y, 'FUORI'); n.st = 1; this.good(judge(now - n.t), x, y, s ? C.yel : C.red); }
  frame(now) {
    this.begin(now); if (this.over) return; const g = this.g, { W, H } = this, c = (now - this.t0) / this.cy, ph = ((c % 1) + 1) % 1; for (const n of this.notes) if (!n.st && now > n.t + .13) { n.st = 2; this.bad(); } if (c > this.cycles + .2) this.next(); if (this.over) return;
    this.hud(C.ink, `Prova ${Math.min(5, this.i + 1)} di 5`); this.say(`${this.a} contro ${this.b}`, H * .17, 52); this.say(c < 0 ? 'Pronti' : c < 2 ? 'Ascolta' : c < 4 ? 'Suona insieme' : 'Da solo', H * .17 + 44, 24, C.mint);
    const cx = W / 2, cy = H * .4, R = Math.min(W * .3, H * .15); [[this.a, R, C.red, 0], [this.b, R * .62, C.yel, 1]].forEach(([k, r, col, s]) => { g.strokeStyle = C.mid; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); for (let i = 0; i < k; i++) { const a = i / k * 6.2832 - 1.5708, near = Math.abs(((ph - i / k + 1.5) % 1) - .5) < .03 && c >= 0; g.fillStyle = col; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, near ? 14 : 9, 0, 7); g.fill(); } }); if (c >= 0) { const a = ph * 6.2832 - 1.5708; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R * 1.1, cy + Math.sin(a) * R * 1.1); g.stroke(); }
    [0, 1].forEach(s => { this.fl[s] = clamp(this.fl[s] - this.dt * 6, 0, 1); this.btn(String(s ? this.b : this.a), 10 + s * (W / 2 - 5), H * .62, W / 2 - 15, H * .38 - 16, p => this.hit(s, p.t), { bg: this.fl[s] > .1 ? C.ink : s ? C.yel : C.red, px: 72 }); }); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.notes) if (!n.st && now >= n.t) this.hit(n.s, now); }
}
