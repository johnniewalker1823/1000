import { Lanes } from '../../js/lanes.js';
import { C, clamp } from '../../js/base.js';
import { staff, note } from '../../js/staff.js';
export default class extends Lanes {
  constructor(api) {
    super(api); this.clef = api.opt.chiave; const bass = this.clef === 'basso', lo = bass ? 43 : 60, hi = lo + this.by(9, 16, 17), bpm = this.by(56, 68, 84), notes = [], T = { click: { inst: 'click', gain: .4, notes: [] } }; let b = 0, ph = []; this.lo = bass ? 43 : 60; this.hi = bass ? 60 : 77;
    while (b < 72) { const p = this.phrase(8, 0, false, lo, hi, { chrom: this.lv > 1 ? .18 : 0 }); for (const n of p) { if (b >= 72) break; const d = this.lv ? n.d : 1; ph.push([b, d, n.m]); b += d; } b = Math.ceil(b); } b = Math.ceil(b / 4) * 4;
    for (let i = 0; i < b; i++) T.click.notes.push([i, .05, i % 4 ? 72 : 79, .6]); this.startSong({ title: 'Lettura a prima vista', by: `chiave di ${this.clef}`, bpm, bar: 4, beats: b, sections: [], tracks: T }); this.setNotes(ph.map(([x, d, m]) => ({ t: x * this.spb, lane: m, m, d, color: C.bg }))); this.ny = this.H * .3;
  }
  at() { return [this.W * .3, this.H * .42]; }
  note(m, p) { this.play('piano', m, 0, .4, .9); if (!this.strike(m, p.t, p.id, .22)) { const t = this.pl.pos(p.t), n = this.notes.find(n => !n.st && Math.abs(n.t - t) < .3); if (n) this.bad(this.W * .3, this.H * .42, 'ALTRA NOTA'); } }
  missed(n) { this.play('piano', n.m, 0, .3, .25); }
  frame(now) {
    this.begin(now, C.yel); const t = this.step(now, .22), g = this.g, { W, H } = this, s = clamp(H * .019, 11, 17), y = H * .33, x0 = W * .3, px = Math.max(70, s * 6.2) / (this.spb * .8); staff(g, 8, y, W - 16, s, this.clef); g.fillStyle = 'rgba(217,58,30,.8)'; g.fillRect(x0 - 2, y - s * 7, 4, s * 10);
    for (const n of this.seen(t, W / px)) { const x = x0 + (n.t - t) * px; if (x > s * 4.5) note(g, x, y, s, n.m, n.d, n.st === 3 ? '#c22c12' : C.bg, this.clef); } this.kb(this.lo, this.hi, { h: clamp(H * .3, 120, 240) }); this.hud(C.bg, this.mult > 1 ? '×' + this.mult : ''); if (t < 0) this.say(`Chiave di ${this.clef}`, H * .52, 32, C.bg); this.fx.draw(g, now);
  }
  demo(now) { for (const n of this.due(now)) this.tapKey(n.m, now); }
}
