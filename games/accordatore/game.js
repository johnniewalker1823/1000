import { Quiz, C, clamp, text } from '../../js/base.js';
export default class extends Quiz {
  constructor(api) { super(api, 8); this.errs = []; }
  stats() { return [['Errore medio', Math.round(this.errs.reduce((a, b) => a + b, 0) / this.errs.length) + ' centesimi']]; }
  next() {
    const r = this.r; this.ref = r.int(55, 67); this.iv = this.lv === 2 ? r.pick([0, 7, 12, 4]) : this.lv === 1 ? r.pick([0, 0, 12]) : 0; this.range = [180, 120, 90, 70, 60, 50, 45, 40][this.round - 1]; this.zero = r() * .6 + .2; this.pos = r() < .5 ? .02 : .98; if (Math.abs(this.pos - this.zero) < .35) this.pos = 1 - this.pos; this.state = 'accorda'; this.close(); this.tone();
  }
  cents() { return (this.pos - this.zero) * this.range * 2; }
  // due oscillatori continui: riferimento e nota da accordare
  tone() {
    const c = this.A.ctx, mk = (f, type, v, pan) => { const o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner(), l = c.createBiquadFilter(); o.type = type; o.frequency.value = f; l.frequency.value = 1500; g.gain.value = 0; g.gain.setTargetAtTime(v, c.currentTime, .05); p.pan.value = pan; o.connect(l); l.connect(g); g.connect(p); p.connect(this.bus); o.start(); return { o, g }; };
    const f = 440 * 2 ** ((this.ref - 69) / 12); this.a = mk(f, 'triangle', .22, -.35); this.b = mk(f, 'sawtooth', .1, .35); this.tune(); this.mode = 'insieme';
  }
  tune() { this.b?.o.frequency.setTargetAtTime(440 * 2 ** ((this.ref + this.iv - 69 + this.cents() / 100) / 12), this.A.ctx.currentTime, .015); }
  close() { for (const x of [this.a, this.b]) if (x) { x.g.gain.setTargetAtTime(0, this.A.ctx.currentTime, .03); x.o.stop(this.A.ctx.currentTime + .3); } this.a = this.b = null; }
  solo(m) { this.mode = m; const t = this.A.ctx.currentTime; this.a.g.gain.setTargetAtTime(m === 'mia' ? 0 : .22, t, .03); this.b.g.gain.setTargetAtTime(m === 'modello' ? 0 : .1, t, .03); }
  touch(p) { this.move(p); this.drag = p.id; }
  move(p) { if (p.id !== this.drag || this.state !== 'accorda') return; if (this.lx !== undefined) { this.pos = clamp(this.pos + (p.x - this.lx) / this.W * .7, 0, 1); this.tune(); } this.lx = p.x; }
  lift(p) { if (p.id === this.drag) { this.drag = null; this.lx = undefined; } }
  ok() { const e = Math.abs(this.cents()); this.errs.push(e); this.close(); this.last = this.cents(); this.answer(e < 3 ? 100 : 100 - (e - 3) * 3, e < 3 ? 'PERFETTA' : `${Math.round(e)} centesimi`, 1.8); }
  frame(now) {
    this.begin(now, C.yel); const g = this.g, H = this.H, W = this.W, nm = { 0: 'Stessa nota del modello', 12: 'Un’ottava sopra il modello', 7: 'Una quinta sopra il modello', 4: 'Una terza maggiore sopra' }; this.head('Accorda', nm[this.iv]); if (this.state === 'attesa') return;
    // manopola: gira all'infinito, non dà indizi sulla posizione giusta
    const cx = W / 2, cy = H * .45, R = Math.min(W * .3, H * .17); g.fillStyle = C.bg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); const a = this.pos * 9 + this.round; g.strokeStyle = C.yel; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + Math.cos(a) * R * .45, cy + Math.sin(a) * R * .45); g.lineTo(cx + Math.cos(a) * R * .85, cy + Math.sin(a) * R * .85); g.stroke(); g.lineCap = 'butt';
    if (this.state === 'esito') text(g, (this.last > 0 ? 'eri sopra di ' : 'eri sotto di ') + Math.abs(this.last).toFixed(0), cx, cy + R + 30, 24, C.bg); else this.say('Trascina a destra o a sinistra', cy + R + 30, 17, C.bg, 400);
    const on = this.state === 'accorda'; this.grid(['Modello', 'Insieme', 'La mia'], H - 168, 3, 56, i => this.solo(['modello', 'insieme', 'mia'][i]), i => ({ off: !on, bg: this.mode === ['modello', 'insieme', 'mia'][i] ? C.ink : 'rgba(13,37,38,.16)' })); this.btn('È accordata', 12, H - 88, W - 24, 68, () => this.ok(), { bg: C.bg, fg: C.ink, off: !on }); this.fx.draw(g, now);
  }
  demo(now) { if (this.state === 'accorda' && this.ready(now, .05)) { this.pos += clamp(this.zero - this.pos, -.05, .05); this.tune(); if (Math.abs(this.cents()) < 1) this.ok(); } }
}
