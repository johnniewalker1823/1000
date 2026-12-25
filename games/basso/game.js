import { Quiz, C } from '../../js/base.js';
import { nameOf, keyName } from '../../js/staff.js';
import { composeBase as compose } from '../../js/music.js';
export default class extends Quiz {
  constructor(api) { super(api, 6); }
  next() { this.pl?.stop(); let s; do s = compose({ seed: this.r.int(1, 1e9), bpm: this.by(84, 96, 108), form: [['A', 4, this.by(1, 2, 3), this.lv ? 1 : 0]] }); while (new Set(this.roots(s)).size < 3); this.sol = this.roots(s); this.startSong(s, { loop: true, delay: this.cadence(s.tonic, s.min) + .4, count: 0 }); this.rif = 0; this.solo = false; this.volumi(); this.mine = [null, null, null, null]; this.sel = 0; this.state = 'scrivi'; this.solo = false; }
  roots(s) { return [0, 1, 2, 3].map(b => s.tracks.bass.notes.filter(n => n[0] >= b * 4 && n[0] < b * 4 + 4).sort((a, c) => a[0] - c[0])[0][2] % 12); }
  // chi si sente: durante la cadenza di riferimento il brano tace, poi riprende com'era
  volumi() { for (const k of ['kick', 'snare', 'hat', 'chords', 'lead', 'bass']) this.pl?.level(k, this.rif ? 0 : k === 'bass' ? 1 : this.solo ? 0 : k === 'chords' && !this.lv ? .5 : 1); }
  tonalita() { if (this.rif) return; const pl = this.pl; this.rif = 1; this.volumi(); this.after(this.cadence(this.song.tonic, this.song.min) + .1, () => { if (this.pl !== pl) return; this.rif = 0; this.volumi(); }); }
  note(m) { this.play('bass', m - 24, 0, .5, 1); if (this.state !== 'scrivi') return; this.mine[this.sel] = m % 12; const e = this.mine.indexOf(null); this.sel = e >= 0 ? e : this.sel; }
  check() { const ok = this.sol.filter((x, i) => x === this.mine[i]).length; this.pl.stop(); this.answer(ok === 4 ? 100 : ok * 20, `${ok} su 4`, 2.4); }
  frame(now) {
    this.begin(now, C.yel); const H = this.H, W = this.W, N = Array.from({ length: 12 }, (_, i) => nameOf(i, this.song?.tonic, this.song?.min)); this.head('Cosa fa il basso?', this.sol ? `${keyName(this.song.tonic, this.song.min)}. La prima nota di ogni battuta` : ''); if (!this.sol) return; const bt = this.pl.beat(now), bar = bt < 0 ? -1 : Math.floor(bt % 16 / 4), on = this.state === 'scrivi', y = H * .3;
    this.grid([0, 1, 2, 3].map(i => this.state === 'esito' ? N[this.sol[i]] : this.mine[i] === null ? '?' : N[this.mine[i]]), y, 4, 84, i => { if (on) this.sel = i; }, i => ({ px: 32, bg: this.state === 'esito' ? (this.sol[i] === this.mine[i] ? C.mint : C.red) : this.sel === i ? C.ink : 'rgba(13,37,38,.16)' })); if (on && bar >= 0) { this.g.fillStyle = C.bg; this.g.fillRect(12 + bar * (W - 24) / 4 + 6, y + 92, (W - 24) / 4 - 12, 6); }
    const kh = Math.min(230, H * .3), ky = H - kh - 12; this.grid(['Tonalità', this.solo ? 'Tutti insieme' : 'Solo il basso', 'Controlla'], ky - 62, 3, 50, i => { if (!i) return this.tonalita(); if (i === 2) return this.check(); if (!this.solo) this.used += 2; this.solo = !this.solo; this.volumi(); }, i => ({ px: 20, bg: C.bg, fg: C.ink, off: !on || (i === 2 && this.mine.includes(null)) || (!i && !!this.rif) })); this.kb(60, 72, { h: kh, dot: this.song.tonic }); this.fx.draw(this.g, now);
  }
  demo(now) { if (this.state === 'scrivi' && this.ready(now)) { const i = this.mine.indexOf(null); i < 0 ? this.check() : this.tapKey(60 + this.sol[i], now); } }
}
