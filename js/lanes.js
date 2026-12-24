// Giochi a corsie: assegna le note, giudica i colpi, gestisce note tenute e mancate.
import { Base, judge } from './base.js';
import { chartOf } from './music.js';
export function contour(ch, N) {
  let lane = N >> 1, prev = null; return ch.map(n => {
    if (prev !== null && n.m !== prev) { const d = n.m > prev ? 1 : -1; lane += d * (Math.abs(n.m - prev) > 4 ? 2 : 1); if (lane < 0) lane = Math.min(N - 1, -lane); if (lane > N - 1) lane = Math.max(0, 2 * N - 2 - lane); }
    prev = n.m; return lane;
  });
}
export class Lanes extends Base {
  chart(gap, N, { holds = true } = {}) { const ch = chartOf(this.song, gap), ls = contour(ch, N); this.setNotes(ch.map((n, i) => ({ t: n.b * this.spb, lane: ls[i], m: n.m, hold: holds && n.d >= 1.4 && n.gap >= 1.5 ? (Math.min(n.d, n.gap) - .5) * this.spb : 0 }))); }
  setNotes(a) { this.notes = a.sort((x, y) => x.t - y.t); this.notes.forEach(n => { n.st = 0; n.hold ||= 0; }); this.total = a.length; this.first = 0; this.grip = {}; }
  strike(lane, now, id, win = .14) {
    const t = this.pl.pos(now); let best = null; for (let i = this.first; i < this.notes.length; i++) { const n = this.notes[i]; if (n.t > t + win) break; if (n.st === 0 && n.lane === lane && Math.abs(n.t - t) <= win) { best = n; break; } }
    if (!best) return null; const j = judge(Math.min(.139, Math.abs(t - best.t) * .14 / win)); best.st = best.hold ? 1 : 2; if (best.hold) this.grip[id] = best; if (this.duck) this.pl.level('lead', 1); const [x, y] = this.at(best); this.good(j, x, y, best.color); return best;
  }
  lift(p) { const n = this.grip?.[p.id]; if (!n) return; delete this.grip[p.id]; const ok = this.pl.pos(p.t) >= n.t + n.hold - .16; n.st = ok ? 2 : 3; if (!ok && this.duck) this.pl.level('lead', .15); }
  cancel() { super.cancel(); this.grip = {}; for (const n of this.notes || []) if (n.st === 1) n.st = 2; }
  step(now, win = .14) {
    const t = this.pl.pos(now); while (this.first < this.notes.length && this.notes[this.first].st > 1 && this.notes[this.first].t + this.notes[this.first].hold < t - .4) this.first++;
    for (let i = this.first; i < this.notes.length; i++) { const n = this.notes[i]; if (n.t > t - win) break; if (n.st === 0) { n.st = 3; this.bad(); if (this.duck) this.pl.level('lead', .15); this.missed?.(n); } }
    for (const [id, n] of Object.entries(this.grip)) { this.score += this.dt * 400 * this.mult; if (t >= n.t + n.hold) { n.st = 2; delete this.grip[id]; } }
    if (t > this.pl.length + 1.3) this.byAcc(); return t;
  }
  *seen(t, ahead) { for (let i = this.first; i < this.notes.length; i++) { const n = this.notes[i]; if (n.t > t + ahead) break; if (n.st !== 2) yield n; } }
  intro(t) { if (t < 0) { this.say(this.song.title, this.H * .34, 32); this.say(this.song.by, this.H * .34 + 30, 16, '#a9c0b6', 400); } }
  combo_() { if (this.combo > 4) this.say(this.combo, this.H * .46, 54, 'rgba(246,236,214,.6)'); }
  due(now) { const t = this.pl.pos(now); return this.notes.filter(n => n.st === 0 && t >= n.t && t < n.t + .1); }
}
