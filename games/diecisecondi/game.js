import { Base, C, clamp, text } from '../../js/base.js';
export default class extends Base {
  constructor(api) { super(api); this.i = -1; this.sum = 0; this.next(); }
  next() { this.i++; if (this.i >= 5) return this.end(this.score >= 850 ? 3 : this.score >= 650 ? 2 : this.score >= 400 ? 1 : 0, [['Scarto medio', (this.sum / 5).toFixed(2).replace('.', ',') + ' s']]); this.goal = this.by([5, 10, 7, 12, 10], [10, 7.5, 13, 4.2, 10], [10, 16.5, 6.7, 21, 10])[this.i]; this.st = 0; }
  touch(p) {
    if (this.st === 0) { this.st = 1; this.s = p.t; this.play('click', 84); if (this.lv === 2) { let t = 1; const sp = .7 + this.r() * .7; while (t < this.goal) { this.play('click', 60, this.ct + t, .05, .5); t += sp; } } } // ticchettio ingannevole
    else if (this.st === 1 && p.t - this.s > .5) { this.e = p.t - this.s - this.goal; this.sum += Math.abs(this.e); this.pts = Math.round(200 * clamp(1 - (Math.abs(this.e) - .03) / (this.goal * .16), 0, 1)); this.score += this.pts; this.st = 2; this.s2 = p.t; this.play('pluck', this.pts > 150 ? 84 : 62); this.api.buzz(20); this.bus.gain.setTargetAtTime(0, this.ct + .4, .05); }
  }
  passa() { this.bus.gain.cancelScheduledValues(0); this.bus.disconnect(); this.bus = this.A.bus(1); this.next(); }
  frame(now) {
    const run = this.st === 1; this.begin(now, run ? C.bg : C.mint); if (this.over) return; const fg = run ? C.ink : C.bg, f = x => x.toFixed(2).replace('.', ','), H = this.H; this.hud(fg, `Prova ${Math.min(5, this.i + 1)} di 5`);
    if (this.st === 0) { this.say(String(this.goal).replace('.', ','), H * .36, 150, fg); this.say('secondi esatti', H * .36 + 90, 30, fg); this.say('Tocca per partire, ritocca per fermare', H * .72, 18, fg, 400); }
    else if (run) { const e = now - this.s, a = clamp(2.2 - e, 0, 1); this.g.globalAlpha = a; this.say(f(Math.max(0, e)), H * .42, 110, fg); this.g.globalAlpha = 1; if (e > 2.2) this.say('?', H * .42, 150, C.mid); this.say(`Fermati a ${String(this.goal).replace('.', ',')}`, H * .72, 26, C.dim); }
    else { this.say(f(this.goal + this.e), H * .34, 120, fg); this.say(`${this.e < 0 ? 'in anticipo' : 'in ritardo'} di ${f(Math.abs(this.e))} s`, H * .34 + 80, 24, fg); this.say('+' + this.pts, H * .6, 60, fg); this.attendi(2.6, () => this.passa(), { k: this.i, t: '', y: H * .74, fg }); } this.fx.draw(this.g, now);
  }
  demo(now) { if (this.st === 2) return; if (this.st !== 1 ? this.ready(now, .8) : now - this.s >= this.goal) this.touch({ t: now }); }
}
