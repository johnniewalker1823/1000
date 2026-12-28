import { Quiz, C } from '../../js/base.js';
import { nameOf, keyName } from '../../js/staff.js';
import { composeBase as compose } from '../../js/music.js';
export default class extends Quiz {
  constructor(api) { super(api, 6); }
  next() { this.pl?.stop(); let s; do s = compose({ seed: this.r.int(1, 1e9), bpm: this.by(84, 96, 108), form: [['A', 4, this.by(1, 2, 3), this.lv ? 1 : 0]] }); while (new Set(this.roots(s)).size < 3); this.sol = this.roots(s); this.brano = s; this.solo = false; this.rif = 0; this.suona(null, this.cadence(s.tonic, s.min) + .4); this.mine = [null, null, null, null]; this.sel = 0; this.state = 'scrivi'; }
  roots(s) { return [0, 1, 2, 3].map(b => s.tracks.bass.notes.filter(n => n[0] >= b * 4 && n[0] < b * 4 + 4).sort((a, c) => a[0] - c[0])[0][2] % 12); }
  // il giro intero, oppure una battuta sola che poi si ferma. Provando una nota il giro tace: si sente solo la propria.
  suona(bat = null, delay = .12) { this.pl?.stop(); const tutto = bat === null; this.startSong(this.brano, { loop: tutto, delay, count: 0, from: tutto ? 0 : bat * 4 }); this.fino = tutto ? null : (bat + 1) * 4; this.va = true; this.volumi(); }
  ferma() { this.pl?.stop(); this.va = false; }
  volumi() { for (const k of ['kick', 'snare', 'hat', 'chords', 'lead', 'bass']) this.pl?.level(k, k === 'bass' ? 1 : this.solo ? 0 : k === 'chords' && !this.lv ? .5 : 1); }
  tonalita() { if (this.rif) return; this.ferma(); this.rif = 1; this.after(this.cadence(this.brano.tonic, this.brano.min) + .1, () => { this.rif = 0; }); }
  note(m) { if (this.state !== 'scrivi') return; this.ferma(); this.play('bass', m - 24, 0, .7, 1); this.mine[this.sel] = m % 12; const e = this.mine.indexOf(null); this.sel = e >= 0 ? e : this.sel; }
  zitto() { this.bus.disconnect(); this.bus = this.A.bus(1); } // chi passa oltre non si porta dietro le note della soluzione
  check() { const ok = this.sol.filter((x, i) => x === this.mine[i]).length; this.ferma(); this.answer(ok === 4 ? 100 : ok * 20, `${ok} su 4`, 3.4); this.sol.forEach((n, i) => this.play('bass', 36 + n, .5 + i * .6, .5, 1)); }
  frame(now) {
    this.begin(now, C.yel); const H = this.H, W = this.W, N = Array.from({ length: 12 }, (_, i) => nameOf(i, this.song?.tonic, this.song?.min)); this.head('Cosa fa il basso?', this.sol ? `${keyName(this.song.tonic, this.song.min)}. Trova la prima nota di ogni battuta` : ''); if (!this.sol) return; const on = this.state === 'scrivi', bt = this.va ? this.pl.beat(now) : -1; if (this.va && this.fino && bt >= this.fino) this.ferma();
    const bar = !this.va || bt < 0 ? -1 : Math.floor(bt % 16 / 4), y = H * .28, kh = Math.min(200, H * .27), ky = H - kh - 12;
    this.grid([0, 1, 2, 3].map(i => this.state === 'esito' ? N[this.sol[i]] : this.mine[i] === null ? '?' : N[this.mine[i]]), y, 4, 76, i => { if (!on) return; this.sel = i; this.suona(i); }, i => ({ px: 30, bg: this.state === 'esito' ? (this.sol[i] === this.mine[i] ? C.mint : C.red) : this.sel === i ? C.ink : 'rgba(13,37,38,.16)' })); if (on && bar >= 0) { this.g.fillStyle = C.bg; this.g.fillRect(12 + bar * (W - 24) / 4 + 6, y + 82, (W - 24) / 4 - 12, 6); }
    if (on) this.say('Tocca una casella per sentire solo quella battuta', y + 108, 15, C.bg, 400);
    this.grid([this.va ? 'Ferma' : 'Ascolta tutto', this.solo ? 'Tutti insieme' : 'Solo il basso', 'Tonalità', 'Controlla'], ky - 118, 2, 50, i => { if (!i) return this.va ? this.ferma() : this.suona(); if (i === 2) return this.tonalita(); if (i === 3) return this.check(); if (!this.solo) this.used += 2; this.solo = !this.solo; this.va ? this.volumi() : this.suona(this.sel); }, i => ({ px: 20, bg: C.bg, fg: C.ink, off: !on || (i === 3 && this.mine.includes(null)) || !!this.rif })); this.kb(60, 72, { h: kh, dot: this.song.tonic }); this.fx.draw(this.g, now);
  }
  demo(now) { if (this.state === 'scrivi' && this.ready(now)) { const i = this.mine.indexOf(null); i < 0 ? this.check() : this.tapKey(60 + this.sol[i], now); } }
}
