import { Quiz, C, clamp } from '../../js/base.js';
import { staff, note, keyName } from '../../js/staff.js';
export default class extends Quiz {
  constructor(api) { super(api, 8); }
  next() {
    const r = this.r, lv = this.lv; this.min = lv > 0 && r() < .5; this.tonic = this.api.opt.tono === 'do' ? 0 : r.pick([0, 2, 3, 5, 7, 9, 10, 4, 8, 11].slice(0, this.by(7, 8, 10)).filter(x => x !== this.tonic)); this.ph = this.phrase(this.by(4, 5, 6) + (this.round >> 1), this.tonic, this.min, 60, lv ? 76 : 72, { chrom: lv > 1 ? .2 : 0 }); this.mine = []; this.shown = false; this.state = 'ascolta';
    this.listen(this.cadence(this.tonic, this.min));
  }
  listen(wait = .2) { this.state = 'ascolta'; const d = this.playPhrase(this.ph, this.ct + wait, .62); this.after(wait + d + this.A.latency, () => { this.state = 'scrivi'; }); }
  note(m) { if (this.state !== 'scrivi' || this.mine.length >= this.ph.length) return; this.play('piano', m, 0, .4); this.mine.push(m); }
  check() { const ok = this.ph.filter((n, i) => n.m === this.mine[i]).length; this.shown = true; this.answer(ok === this.ph.length ? 100 : ok / this.ph.length * 70, `${ok} su ${this.ph.length}`, 3); }
  frame(now) {
    this.begin(now, C.yel); this.head(this.state === 'ascolta' ? 'Ascolta' : this.state === 'scrivi' ? 'Scrivi quello che senti' : ' ', this.ph ? keyName(this.tonic, this.min) : ''); if (!this.ph) return;
    const g = this.g, n = this.ph.length, s = clamp(this.H * .017, 9, 14), w = Math.min(this.W - 24, 620), x0 = (this.W - w) / 2, y = this.H * .41, dx = (w - s * 5) / n; staff(g, x0, y, w, s);
    this.ph.forEach((q, i) => { const x = x0 + s * 4.6 + dx * (i + .5), mine = this.mine[i]; if (this.shown) { if (mine !== q.m) mine && note(g, x - s * .1, y, s, mine, q.d, '#c22c12', 'violino', this.tonic, this.min); note(g, x, y, s, q.m, q.d, mine === q.m ? C.bg : 'rgba(13,37,38,.45)', 'violino', this.tonic, this.min); } else if (mine) note(g, x, y, s, mine, q.d, C.bg, 'violino', this.tonic, this.min); else { g.fillStyle = 'rgba(13,37,38,.18)'; g.fillRect(x - dx * .3, y - 4 * s, dx * .6, 4 * s); } });
    const lo = 60, hi = this.lv ? 76 : 72, kh = clamp(this.H * .26, 110, 210), ky = this.H - kh - 12, on = this.state === 'scrivi';
    this.grid(['Riascolta', 'Tonalità', 'Cancella', 'Controlla'], ky - 112, 2, 46, i => { if (i === 0) { this.used++; this.listen(); } else if (i === 1) this.cadence(this.tonic, this.min); else if (i === 2) this.mine.pop(); else this.check(); }, i => ({ bg: C.bg, fg: C.ink, off: !on || (i === 3 && this.mine.length < n) || (i === 2 && !this.mine.length) }));
    this.kb(lo, hi, { h: kh, dot: this.tonic, fill: m => on && !this.mine.length && m === this.ph[0].m ? C.mint : null }); this.fx.draw(g, now);
  }
  demo(now) { if (this.state === 'scrivi' && this.ready(now)) this.mine.length < this.ph.length ? this.tapKey(this.ph[this.mine.length].m, now) : this.check(); }
}
