import { Base, C, clamp, text } from '../../js/base.js';
import { getSong } from '../../js/music.js';
const DYN = [['pp', .3], ['p', .5], ['f', .8], ['ff', 1]];
export default class extends Base {
  constructor(api) {
    super(api); this.song = getSong(api.opt.brano); this.ev = Object.entries(this.song.tracks).flatMap(([k, t]) => t.notes.map(n => [n[0], n[1], n[2], (n[3] ?? .8) * (t.gain ?? 1), t.inst || k])).sort((a, b) => a[0] - b[0]); this.beats = Math.min(this.song.beats, 96); this.k = 0; this.n = 0; this.spb = 60 / this.song.bpm; this.vol = .6; this.tq = 0; this.dq = 0; this.samples = 0;
    const base = this.song.bpm * .8; this.plan = []; for (let b = 0; b < this.beats; b += 12) this.plan.push({ b, bpm: Math.round(base * (b ? this.r.pick(this.by([.85, 1, 1.15], [.75, .9, 1.1, 1.3], [.65, .85, 1.15, 1.45])) : 1)), dyn: this.r.int(0, 3) }); this.trail = []; this.amp = 0;
  }
  get goal() { return this.plan.findLast(p => p.b <= this.n) || this.plan[0]; }
  // il colpo di bacchetta: il gesto scende e inverte. Ampiezza = dinamica
  ictus(t, amp) {
    if (this.last && t - this.last < .22) return; if (this.last) { const d = t - this.last; if (d < 1.6) this.spb = this.spb * .35 + d * .65; } this.last = t; this.vol = this.vol * .4 + clamp(amp / (this.H * .3), .2, 1) * .6; const at = this.ct + .01; while (this.k < this.ev.length && this.ev[this.k][0] < this.n + 1) { const [b, d, m, v, i] = this.ev[this.k++]; this.play(i, m, at + (b - this.n) * this.spb, d * this.spb, v * this.vol * 1.1); }
    const g = this.goal, e = Math.abs(60 / this.spb - g.bpm) / g.bpm, de = Math.abs(this.vol - DYN[g.dyn][1]); if (this.n - g.b >= 2) { const a = clamp(1.25 - e * 5, 0, 1), b2 = clamp(1.25 - de * 2.6, 0, 1); this.tq += a; this.dq += b2; this.samples++; this.score += (a * 60 + b2 * 40) * 2; } this.n++; this.puls = 1; this.api.buzz(8); if (this.n >= this.beats) { const q = (this.tq + this.dq) / 2 / this.samples; this.after(1, () => this.end(q > .8 ? 3 : q > .6 ? 2 : q > .35 ? 1 : 0, [['Tempo', Math.round(this.tq / this.samples * 100) + '%'], ['Dinamica', Math.round(this.dq / this.samples * 100) + '%']], this.song.title)); }
  }
  touch(p) { this.id = p.id; this.y = this.top = p.y; this.dir = 0; this.trail = [[p.x, p.y]]; }
  move(p) { if (p.id !== this.id || this.n >= this.beats) return; const d = p.y - this.y; this.trail.push([p.x, p.y]); if (this.trail.length > 24) this.trail.shift(); if (Math.abs(d) < 3) return; const nd = Math.sign(d); if (nd < 0 && this.dir > 0 && this.y - this.top > 22) this.ictus(p.t, this.y - this.top); if (nd > 0 && this.dir <= 0) this.top = this.y; this.dir = nd; this.y = p.y; }
  lift(p) { if (p.id === this.id) { this.id = null; } }
  frame(now) {
    this.begin(now); const g = this.g, { W, H } = this, gl = this.goal, bpm = 60 / this.spb, up = this.plan.find(p => p.b > this.n); this.hud(C.ink, `${Math.min(this.n, this.beats)} di ${this.beats} battiti`); this.puls = Math.max(0, (this.puls || 0) - this.dt * 4);
    // leggio: tempo e dinamica richiesti contro i tuoi
    const bar = (y, lab, v, goal, col, tx) => { text(g, lab, 20, y - 20, 20, C.dim, 'left'); text(g, tx, W - 20, y - 20, 24, C.ink, 'right'); g.fillStyle = C.up; g.fillRect(20, y, W - 40, 16); g.fillStyle = C.ink; g.fillRect(20 + (W - 40) * clamp(goal, 0, 1) - 16, y - 5, 32, 26); g.fillStyle = col; g.beginPath(); g.arc(20 + (W - 40) * clamp(v, 0, 1), y + 8, 11, 0, 7); g.fill(); }; const mp = x => (x / this.song.bpm - .35) / 1.1; bar(H * .19, 'Tempo', mp(bpm), mp(gl.bpm), C.red, bpm < gl.bpm * .93 ? 'Più veloce' : bpm > gl.bpm * 1.07 ? 'Più lento' : 'Così'); bar(H * .29, 'Dinamica', this.vol, DYN[gl.dyn][1], C.mint, DYN[gl.dyn][0]); if (up && up.b - this.n <= 4) this.say(`Tra ${up.b - this.n}: ${up.bpm > gl.bpm * 1.04 ? 'più veloce' : up.bpm < gl.bpm * .96 ? 'più lento' : 'stesso tempo'}, ${DYN[up.dyn][0]}`, H * .36, 20, C.yel);
    g.fillStyle = C.up; for (let r = 0; r < 3; r++) for (let i = 0; i < 7 + r * 2; i++) { const a = Math.PI + (i + .5) / (7 + r * 2) * Math.PI, R = W * (.2 + r * .11) + this.puls * 8 * this.vol; g.beginPath(); g.arc(W / 2 + Math.cos(a) * R, H * .62 + Math.sin(a) * R * .55, 10, 0, 7); g.fill(); } g.strokeStyle = C.yel; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.beginPath(); this.trail.forEach(q => g.lineTo(...q)); g.stroke(); g.lineCap = 'butt';
    if (!this.n) { this.say('Muovi il dito su e giù', H * .74, 32); this.say('Ogni volta che risali, l’orchestra fa un battito', H * .74 + 34, 16, C.dim, 400); } this.fx.draw(g, now);
  }
  demo(now) { if (this.n < this.beats && (!this.last || now - this.last >= 60 / this.goal.bpm)) this.ictus(now, DYN[this.goal.dyn][1] * this.H * .3); }
}
