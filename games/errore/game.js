import { Quiz, C, clamp } from '../../js/base.js';
import { staff, note, keyName } from '../../js/staff.js';
export default class extends Quiz {
  constructor(api) { super(api, 10); }
  next() { const r = this.r; this.min = this.lv > 0 && r() < .5; this.tonic = r.pick([0, 2, 3, 5, 7, 9, 10].filter(x => x !== this.tonic)); this.ph = this.phrase(this.by(5, 7, 9), this.tonic, this.min, 60, 77); this.bad_ = r.int(1, this.ph.length - 1); const o = this.ph[this.bad_].m; let m; do m = o + r.pick(this.by([-5, -4, -3, 3, 4, 5], [-3, -2, 2, 3], [-1, 1, -2, 2])); while (m < 58 || m > 80); this.snd = this.ph.map((n, i) => i === this.bad_ ? { ...n, m } : n); this.pick = -1; this.listen(this.cadence(this.tonic, this.min)); }
  listen(w = .2, ph = this.snd) { this.state = 'ascolta'; const d = this.playPhrase(ph, this.ct + w, this.by(.62, .52, .45)); this.after(w + d * .6, () => { if (this.state === 'ascolta') this.state = 'scegli'; }); }
  choose(i) { if (this.state === 'esito') return; this.pick = i; this.q = this.q.filter(() => false); this.answer(i === this.bad_ ? 100 : 0, i === this.bad_ ? 'TROVATA' : 'ERA UN’ALTRA', 2.2); }
  frame(now) {
    this.begin(now, C.yel); this.head('Una nota è diversa', this.ph ? 'Segui lo spartito e toccala · ' + keyName(this.tonic, this.min) : ''); if (!this.ph) return; const g = this.g, { W, H } = this, n = this.ph.length, s = clamp(H * .019, 10, 16), w = Math.min(W - 16, 640), x0 = (W - w) / 2, y = H * .5, dx = (w - s * 5) / n; staff(g, x0, y, w, s);
    this.ph.forEach((q, i) => { const x = x0 + s * 4.8 + dx * (i + .5), es = this.state === 'esito'; if (es && i === this.bad_) { g.fillStyle = C.mint; g.fillRect(x - dx / 2, y - s * 8, dx, s * 12); } else if (es && i === this.pick) { g.fillStyle = 'rgba(255,90,60,.5)'; g.fillRect(x - dx / 2, y - s * 8, dx, s * 12); } note(g, x, y, s, q.m, q.d, C.bg, 'violino', this.tonic, this.min); this.ui.push({ x: x - dx / 2, y: y - s * 10, w: dx, h: s * 16, fn: () => this.choose(i) }); });
    this.grid(['Riascolta', 'Tonalità'], H - 90, 2, 60, i => { if (i) this.cadence(this.tonic, this.min); else { this.used++; this.listen(); } }, () => ({ bg: C.bg, fg: C.ink, off: this.state !== 'scegli' })); this.fx.draw(g, now);
  }
  demo(now) { if (this.state === 'scegli' && this.ready(now, .5)) this.choose(this.bad_); }
}
