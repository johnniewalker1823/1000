import { Quiz, C, clamp } from '../../js/base.js';
const FR = [[[1, 2]], [[1, 2], [1, 3], [2, 3]], [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]], NM = { '1/2': 'a metà', '1/3': 'a un terzo', '2/3': 'a due terzi', '1/4': 'a un quarto', '3/4': 'a tre quarti', '2/5': 'a due quinti' };
export default class extends Quiz {
  constructor(api) { super(api, 10); this.errs = []; }
  stats() { return [['Errore medio', (this.errs.reduce((a, b) => a + b, 0) / this.errs.length * 100).toFixed(1).replace('.', ',') + '%']]; }
  next() { this.f = this.r.pick(FR[this.lv]); this.T = 1.1 + this.r() * this.by(1, 1.6, 2.4); this.t0 = this.now + .8; this.state = 'gioca'; this.tapAt = null; }
  // A–B, A–B, poi un'ultima volta: si tocca dentro l'intervallo
  start(i) { return this.t0 + i * (this.T + .7); }
  touch(p) { const s = this.start(2); if (this.state !== 'gioca' || p.t < s || p.t > s + this.T || this.tapAt) return; this.tapAt = p.t; const e = Math.abs((p.t - s) / this.T - this.f[0] / this.f[1]); this.errs.push(e); this.after(Math.max(0, s + this.T - p.t) + .1, () => this.answer(100 * clamp(1.05 - Math.max(0, e - .012) * 7, 0, 1), e < .02 ? 'ESATTO' : null, 1.6)); }
  frame(now) {
    this.begin(now, C.mint); const g = this.g, { W, H } = this; if (this.state === 'attesa') return; const s2 = this.start(2), nm = NM[this.f.join('/')]; this.head(`Tocca ${nm}`, now < s2 ? 'Guarda quanto dura' : 'Adesso'); const on = t => { const d = now - t; return d >= 0 && d < .16 ? 1 - d / .16 : 0; }, a = Math.max(on(this.start(0)), on(this.start(1)), on(s2)), b = Math.max(on(this.start(0) + this.T), on(this.start(1) + this.T), on(s2 + this.T)), y = H * .48;
    [[W * .2, a], [W * .8, b]].forEach(([x, v]) => { g.fillStyle = v ? C.ink : C.bg; g.beginPath(); g.arc(x, y, 40 + v * 24, 0, 7); g.fill(); }); if (now > s2 && now < s2 + this.T + .2) this.say('?', y, 90, C.bg); if (this.state === 'esito' && this.tapAt) { const x = k => W * .2 + W * .6 * k; g.fillStyle = C.bg; g.fillRect(W * .2, y + 90, W * .6, 5); g.fillRect(x(this.f[0] / this.f[1]) - 3, y + 72, 6, 40); g.fillStyle = '#c22c12'; g.beginPath(); g.arc(x((this.tapAt - s2) / this.T), y + 92, 10, 0, 7); g.fill(); } if (this.state === 'gioca' && !this.tapAt && now > s2 + this.T + .3) { this.errs.push(.5); this.answer(0, 'SALTATO'); } this.fx.draw(g, now);
  }
  demo(now) { if (this.state === 'gioca' && !this.tapAt && now >= this.start(2) + this.T * this.f[0] / this.f[1]) this.touch({ t: now }); }
}
