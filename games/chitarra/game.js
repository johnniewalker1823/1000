import { Lanes } from '../../js/lanes.js';
import { C, LANE, text } from '../../js/base.js';
export default class extends Lanes {
  constructor(api) {
    super(api); this.N = this.by(3, 4, 5); this.startSong(api.opt.brano); this.duck = true; this.chart(this.by(1, .5, .25), this.N); this.notes.forEach((n, i) => { n.color = LANE[n.lane]; const p = this.notes[i - 1]; n.ho = p && n.t - p.t < this.spb * .6 && p.lane !== n.lane && this.lv > 0; if (this.lv === 2 && i % 8 === 0 && !n.ho) n.two = (n.lane + 2) % this.N; }); this.fr = new Map(); this.stru = 0;
  }
  get yl() { return this.H * .66; } get lw() { return this.W / this.N; } at(n) { return [this.lw * (n.lane + .5), this.yl]; }
  held() { return new Set(this.fr.values()); }
  // con una mano tieni i tasti, con l'altra plettri; hammer-on: basta cambiare tasto
  strum(p) { this.stru = 1; this.play('click', 50, 0, .02, .25); const t = this.pl.pos(p.t), h = this.held(), n = this.notes.find(n => !n.st && Math.abs(n.t - t) < .14); if (!n) return; const need = n.two === undefined ? [n.lane] : [n.lane, n.two]; if (need.length === h.size && need.every(x => h.has(x))) { this.strike(n.lane, p.t, 'corda'); if (n.two !== undefined) this.score += 200; } else this.bad(...this.at(n), 'TASTO SBAGLIATO'); }
  fret(i, p) { this.fr.set(p.id, i); const t = this.pl.pos(p.t), k = this.notes.findIndex(n => !n.st && Math.abs(n.t - t) < .12), n = this.notes[k]; if (n?.ho && n.lane === i && this.notes[k - 1]?.st === 2 && this.held().size === 1) this.strike(i, p.t, 'corda'); }
  lift(p) { if (this.fr.has(p.id)) { const i = this.fr.get(p.id); this.fr.delete(p.id); if (this.grip.corda?.lane === i) super.lift({ id: 'corda', t: p.t }); } }
  move(p) { if (this.fr.has(p.id) && p.y > this.H * .8) { const i = Math.floor(p.x / (this.W * .66 / this.N)); if (i >= 0 && i < this.N && i !== this.fr.get(p.id)) { this.lift(p); this.fret(i, p); } } }
  cancel() { super.cancel(); this.fr.clear(); }
  frame(now) {
    this.begin(now); const t = this.step(now), g = this.g, { W, H, yl, lw, N } = this, see = this.by(2.2, 1.8, 1.5), px = yl / see, h = this.held(); for (let i = 0; i < N; i++) { g.fillStyle = h.has(i) ? C.mid : i % 2 ? C.bg : C.up; g.fillRect(i * lw, 0, lw, yl); g.fillStyle = C.dim; g.fillRect((i + .5) * lw - 1, 0, 1 + i * .5, yl); } for (let b = Math.ceil(t / this.spb); b * this.spb < t + see; b++) { g.fillStyle = 'rgba(246,236,214,.16)'; g.fillRect(0, yl - (b * this.spb - t) * px, W, b % this.song.bar ? 1 : 4); }
    for (const n of this.seen(t, see)) for (const l of n.two === undefined ? [n.lane] : [n.lane, n.two]) { const x = (l + .5) * lw, y = n.st === 1 ? yl : yl - (n.t - t) * px, c = n.st === 3 ? '#47605e' : LANE[l]; g.fillStyle = c; if (n.hold) g.fillRect(x - 6, yl - (n.t + n.hold - t) * px, 12, Math.max(0, (n.t + n.hold - t) * px - (yl - y))); if (y > yl + 40) continue; g.beginPath(); g.roundRect(x - lw * .32, y - 13, lw * .64, 26, 13); g.fill(); g.fillStyle = n.ho ? C.ink : C.bg; g.beginPath(); g.arc(x, y, n.ho ? 8 : 5, 0, 7); g.fill(); } g.fillStyle = C.ink; g.fillRect(0, yl - 2, W, 4); g.fillStyle = C.deep; g.fillRect(0, yl + 2, W, H);
    this.stru = Math.max(0, this.stru - this.dt * 6); const fw = W * .66 / N, y = H * .8, hh = H * .2 - 10; for (let i = 0; i < N; i++) this.btn('', i * fw + 4, y, fw - 8, hh, p => this.fret(i, p), { bg: h.has(i) ? C.ink : LANE[i] }); this.btn('PLETTRO', W * .66 + 6, yl + 22, W * .34 - 12, H - yl - 32, p => this.strum(p), { bg: this.stru > .1 ? C.yel : C.ink, px: Math.min(30, W * .065) }); text(g, 'Tieni i tasti qui', W * .33, H * .8 - 20, 18, C.dim, 'center', 400); this.hud(C.ink, this.mult > 1 ? '×' + this.mult : ''); this.combo_(); this.intro(t); this.fx.draw(g, now);
  }
  demo(now) { const t = this.pl.pos(now); for (const n of this.due(now)) { this.fr.clear(); this.fr.set('a', n.lane); if (n.two !== undefined) this.fr.set('b', n.two); this.strum({ t: now }); } }
}
