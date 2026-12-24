import { nameOf } from '../../js/staff.js';
import { Base, C, clamp, text } from '../../js/base.js';
import { composeBase as compose } from '../../js/music.js';
export default class extends Base {
  constructor(api) {
    super(api); const s = compose({ seed: this.r.int(1, 1e9), bpm: this.by(84, 96, 116), form: [['A', 8, 1, 0], ['B', 8, 2, 0], ['A', 8, 2, 0], ['B', 8, 3, 0]] }); this.startSong(s); this.ch = []; for (let b = 0; b < s.beats; b += 4) this.ch.push([...new Set(s.tracks.chords.notes.filter(n => n[0] >= b && n[0] < b + 4).map(n => n[2] % 12))]);
    this.scale = new Set(this.ch.flat()); this.last = 0; this.strong = 0; this.out = 0; this.heat = 0; this.lastM = null; this.hist = []; // la scala nasce dagli accordi del brano
    for (let m = 0; m < 12; m++) if (![...this.scale].some(x => (m - x + 12) % 12 === 1) && !this.scale.has(m)) this.scale.add(m);
  }
  cur(t, off = 0) { return this.ch[clamp(Math.floor(t / this.spb / 4 + off), 0, this.ch.length - 1)]; }
  note(m, p) {
    this.play('lead', m, 0, .28, .8); const t = this.pl.pos(p.t); if (t < 0 || t > this.pl.length) return; const pc = m % 12, b = t / this.spb, on = this.cur(t + .06).includes(pc), str = Math.abs(b - Math.round(b)) * this.spb < .1, half = Math.abs(b * 2 - Math.round(b * 2)) / 2 * this.spb < .09, [x, y, w] = this.keyRect(m); let pts = 0, s, c;
    if (this.lastM === m) this.same = (this.same || 0) + 1; else this.same = 0; if (on) { pts = str ? 120 : half ? 70 : 30; s = str ? 'SULL’ACCORDO' : ''; c = C.mint; if (str) this.strong++; if (this.wasOut) { pts += 150; s = 'RISOLTA'; c = C.yel; } this.wasOut = false; } else if (this.scale.has(pc)) { pts = half ? 45 : 15; c = C.sky; this.wasOut = false; } else { this.wasOut = true; this.out++; c = C.red; s = 'TENSIONE'; this.heat *= .8; }
    pts /= 1 + Math.max(0, this.same - 1); this.heat = clamp(this.heat + (pts > 40 ? .05 : -.02), 0, 1); this.score += pts * (1 + this.heat * 2); this.hits++; this.lastM = m; this.fx.burst(x + w / 2, y, c, 7); if (s) this.fx.say(s, x + w / 2, y - 30, c, 20); this.hist.push([t, m, c]); if (this.hist.length > 80) this.hist.shift();
  }
  frame(now) {
    this.begin(now); const g = this.g, { W, H } = this, t = this.pl.pos(now), cur = this.cur(t), nx = this.cur(t, 1), N = Array.from({ length: 12 }, (_, i) => nameOf(i, this.song.tonic, this.song.min)); this.heat = Math.max(0, this.heat - this.dt * .03); g.fillStyle = `rgba(255,90,60,${this.heat * .3})`; g.fillRect(0, 0, W, H);
    this.hud(C.ink, `Calore ×${(1 + this.heat * 2).toFixed(1).replace('.', ',')}`); this.say(cur.map(x => N[x]).join('  '), H * .2, 44, C.mint); this.say('poi  ' + nx.map(x => N[x]).join('  '), H * .2 + 42, 22, C.dim); const ph = ((t / this.spb / 4 % 1) + 1) % 1; g.fillStyle = C.up; g.fillRect(20, H * .29, W - 40, 8); g.fillStyle = C.ink; g.fillRect(20, H * .29, (W - 40) * ph, 8);
    for (const [ht, m, c] of this.hist) { const x = W * .9 - (t - ht) * 90; if (x > 0) { g.fillStyle = c; g.beginPath(); g.arc(x, H * .57 - (m - 60) / 17 * H * .22, 7, 0, 7); g.fill(); } }
    this.kb(60, 77, { h: clamp(H * .34, 130, 260), fill: m => this.lv === 2 ? null : cur.includes(m % 12) ? C.mint : this.scale.has(m % 12) ? null : this.lv === 0 ? ([1, 3, 6, 8, 10].includes(m % 12) ? '#47605e' : '#a39c88') : null }); if (t < 0) this.say('Improvvisa', H * .45, 48); this.fx.draw(g, now); if (t > this.pl.length + .5) this.end(this.score > 25000 ? 3 : this.score > 12000 ? 2 : this.score > 4000 ? 1 : 0, [['Note suonate', this.hits], ['Forti sull’accordo', this.strong], ['Tensioni', this.out]], this.song.title);
  }
  demo(now) { const t = this.pl.pos(now); if (t > 0 && Math.floor(t / this.spb * 2) > this.last) { this.last = Math.floor(t / this.spb * 2); const ok = []; for (let m = 60; m < 78; m++) if (this.cur(t).includes(m % 12)) ok.push(m); this.tapKey(ok[this.last * 5 % ok.length], now); } }
}
