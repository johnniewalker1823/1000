import { Quiz, C } from '../../js/base.js';
import { compose } from '../../js/music.js';
export default class extends Quiz {
  constructor(api) { super(api, 10); this.f = this.by([100, 400, 1600, 6000], [80, 200, 500, 1200, 3000, 7500], [60, 125, 250, 500, 1000, 2000, 4000, 8000]); this.gain = this.by(15, 11, 8); const c = this.A.ctx; this.eq = c.createBiquadFilter(); this.eq.type = 'peaking'; this.eq.Q.value = 1.4; this.eq.gain.value = 0; this.eq.connect(this.bus); this.bus.gain.value = .6; }
  next() {
    this.pl?.stop(); this.noise?.stop(); this.noise = null; this.ans = this.r.int(0, this.f.length - 1); this.cut = this.lv > 0 && this.r() < .4; this.eq.frequency.value = this.f[this.ans]; this.setOn(true); this.state = 'scegli'; this.pick = -1;
    if (this.round % 3 === 0) { // rumore rosa: tutte le frequenze insieme
      const c = this.A.ctx, n = c.sampleRate * 2, b = c.createBuffer(1, n, n / 2), d = b.getChannelData(0); let p = [0, 0, 0]; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; p[0] = .99765 * p[0] + w * .099; p[1] = .963 * p[1] + w * .2965; p[2] = .57 * p[2] + w * 1.0527; d[i] = (p[0] + p[1] + p[2] + w * .1848) * .06; } this.noise = c.createBufferSource(); this.noise.buffer = b; this.noise.loop = true; this.noise.connect(this.eq); this.noise.start();
    } else { this.startSong(compose({ seed: this.r.int(1, 1e9), form: [['A', 8, 3, 1]] }), { loop: true, delay: .3, count: 0 }); this.pl.out.disconnect(); this.pl.out.connect(this.eq); }
  }
  setOn(v) { this.on = v; this.eq.gain.setTargetAtTime(v ? (this.cut ? -this.gain - 6 : this.gain) : 0, this.A.ctx.currentTime, .02); }
  choose(i) { if (this.state !== 'scegli') return; this.pick = i; const d = Math.abs(i - this.ans); this.setOn(false); this.answer(d === 0 ? 100 : d === 1 ? 30 : 0, d === 0 ? 'ORECCHIO FINO' : d === 1 ? 'QUASI' : 'LONTANO', 1.8); }
  close() { this.noise?.stop(); this.noise = null; }
  frame(now) {
    this.begin(now, C.yel); const { H, W, g } = this; this.head(this.cut ? 'Cosa è stato tagliato?' : 'Cosa è stato alzato?', 'Confronta e scegli la frequenza'); if (this.state === 'attesa') return; const on = this.state === 'scegli', n = this.f.length;
    const y = H * .42, w = W - 40; g.strokeStyle = C.bg; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 60; i++) { const k = this.state === 'esito' ? Math.exp(-(((i / 60) - (this.ans + .5) / n) ** 2) * 180) * (this.cut ? -1 : 1) : Math.sin(i * .5 + now * 4) * .08 * (this.on ? 1 : 0); g.lineTo(20 + w * i / 60, y - k * H * .1); } g.stroke();
    this.grid(['Originale', 'Modificato'], H * .55, 2, 62, i => this.setOn(i === 1), i => ({ off: !on, bg: this.on === (i === 1) ? C.bg : 'rgba(13,37,38,.16)', fg: this.on === (i === 1) ? C.ink : C.bg })); const cols = n > 6 ? 4 : n > 4 ? 3 : 2; this.grid(this.f.map(x => x >= 1000 ? `${String(x / 1000).replace('.', ',')} kHz` : `${x} Hz`), H * .55 + 84, cols, Math.min(66, (H * .45 - 110) / Math.ceil(n / cols) - 8), i => this.choose(i), i => ({ off: !on && i !== this.ans && i !== this.pick, bg: !on && i === this.ans ? C.mint : !on && i === this.pick ? C.red : C.ink, px: 24 })); this.fx.draw(g, now);
  }
  demo(now) { if (this.state === 'scegli' && this.ready(now, 1)) this.choose(this.ans); }
}
