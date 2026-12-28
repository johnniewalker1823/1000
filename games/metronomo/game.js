import { text, clamp } from '../../js/util.js';

const LV = { facile: { bpm: [88, 116], on: 8, off: [6, 8, 8, 10, 12] }, medio: { bpm: [66, 140], on: 6, off: [8, 10, 12, 14, 16] }, difficile: { bpm: [48, 168], on: 4, off: [10, 12, 16, 20, 24] } };

export default class {
  constructor(api) { this.api = api; this.lv = LV[api.opt.livello]; this.score = 0; this.r = -1; this.all = []; this.audio = api.audio; this.bus = this.audio.bus(1); this.next(); }
  next() {
    this.r++; const [a, b] = this.lv.bpm; let bpm; do bpm = a + Math.random() * (b - a); while (this.bpm && Math.abs(bpm - this.bpm) < 8);
    this.bpm = bpm; this.spb = 60 / bpm; this.t0 = this.audio.ctx.currentTime + 1.2; this.on = this.lv.on; this.n = this.on + this.lv.off[this.r]; this.taps = []; this.res = null; this.ring = 0;
    for (let i = 0; i < this.on; i++) this.audio.play('click', i % 4 ? 84 : 91, this.t0 + i * this.spb, .1, 1 - Math.max(0, i - this.on + 3) * .25, this.bus);
  }
  down(p) {
    if (this.res) { if (p.t > this.res.at + .5) this.r === 4 ? this.end() : this.next(); return; }
    this.taps.push(p.t); this.ring = 1; this.api.buzz(10);
  }
  key(k, t, rep) { if (k === ' ' && !rep) this.down({ t }); }
  close(now) { // assegno a ogni battito muto il tocco più vicino
    const errs = [], used = new Set();
    for (let i = this.on; i < this.n; i++) {
      const T = this.t0 + i * this.spb; let best = -1; this.taps.forEach((x, k) => { if (!used.has(k) && Math.abs(x - T) < this.spb * .5 && (best < 0 || Math.abs(x - T) < Math.abs(this.taps[best] - T))) best = k; });
      if (best < 0) errs.push(null); else { used.add(best); errs.push(this.taps[best] - T); }
    }
    const extra = this.taps.filter((x, k) => !used.has(k) && x > this.t0 + (this.on - .5) * this.spb).length;
    const pt = errs.reduce((s, e) => s + (e === null ? 0 : 1 - clamp((Math.abs(e) - .012) / (this.spb * .3), 0, 1)), 0), pts = Math.round(200 * Math.max(0, pt - extra * .5) / errs.length);
    const ok = errs.filter(e => e !== null); this.all.push(...ok); this.score += pts; this.res = { errs, pts, at: now, drift: ok.length ? ok.at(-1) : null, avg: ok.length ? ok.reduce((s, e) => s + Math.abs(e), 0) / ok.length : null };
    this.audio.play('pluck', pts > 160 ? 84 : pts > 100 ? 79 : 67, 0, .4, .8, this.bus);
  }
  end() {
    const m = this.all.length ? this.all.reduce((s, e) => s + e, 0) / this.all.length : 0, a = this.all.length ? this.all.reduce((s, e) => s + Math.abs(e), 0) / this.all.length : 0;
    this.api.finish({ score: this.score, stars: this.score >= 850 ? 3 : this.score >= 650 ? 2 : this.score >= 400 ? 1 : 0, stats: [['Errore medio', this.all.length ? Math.round(a * 1000) + ' ms' : '—'], ['Tendenza', Math.abs(m) < .008 ? 'in centro' : m < 0 ? 'in anticipo' : 'in ritardo']] });
  }
  frame(now) {
    const { g, W, H, fx } = this.api, ink = '#0d2526', b = (now - this.t0) / this.spb;
    if (!this.res && b > this.n - .45) this.close(now);
    const silent = b >= this.on - .5 && !this.res; g.fillStyle = silent ? ink : '#5fe0b0'; g.fillRect(0, 0, W, H); const fg = silent ? '#f6ecd6' : ink;
    text(g, this.score, 18, 30, 34, fg, 'left'); text(g, `Prova ${this.r + 1} di 5`, 18, 60, 17, fg, 'left', 400);
    const cx = W / 2, cy = H * .46, R = Math.min(W, H) * .3;
    if (this.res) {
      const r = this.res; text(g, '+' + r.pts, cx, H * .2, 84, ink); text(g, r.avg === null ? 'Nessun tocco sentito' : `Errore medio ${Math.round(r.avg * 1000)} ms`, cx, H * .2 + 56, 19, ink, 'center', 700);
      const x0 = 34, w = W - 68, y = H * .52, sc = H * .16 / .15; g.strokeStyle = ink; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke();
      text(g, 'in ritardo', x0, y - H * .17, 15, ink, 'left', 400); text(g, 'in anticipo', x0, y + H * .17, 15, ink, 'left', 400);
      g.beginPath(); let pen = false; r.errs.forEach((e, i) => { if (e === null) { pen = false; return; } const x = x0 + w * (i + .5) / r.errs.length, yy = y - clamp(e, -.15, .15) * sc; pen ? g.lineTo(x, yy) : g.moveTo(x, yy); pen = true; }); g.lineWidth = 3; g.stroke();
      r.errs.forEach((e, i) => { const x = x0 + w * (i + .5) / r.errs.length; if (e === null) text(g, '×', x, y, 24, '#c22c12'); else { g.fillStyle = Math.abs(e) < .03 ? ink : '#c22c12'; g.beginPath(); g.arc(x, y - clamp(e, -.15, .15) * sc, 6, 0, 7); g.fill(); } });
      const q = clamp((now - r.at) / 5, 0, 1), bw = Math.min(200, W - 60); g.fillStyle = '#0d252640'; g.fillRect(cx - bw / 2, H * .87, bw, 5); g.fillStyle = ink; g.fillRect(cx - bw / 2, H * .87, bw * q, 5); if (q >= 1 && !this.via_) { this.r === 4 ? (this.via_ = 1, this.end()) : this.next(); } // si va avanti da soli, un tocco anticipa
      return;
    }
    // pendolo visibile solo finché c'è il suono
    const ph = 1 - clamp((((b % 1) + 1) % 1) * 2.2, 0, 1);
    if (!silent) { g.fillStyle = ink; g.beginPath(); g.arc(cx, cy, R * (.72 + (b >= -.05 ? ph * .28 : 0)), 0, 7); g.fill(); text(g, b < 0 ? 'Ascolta' : 'Tocca', cx, cy, 46, '#5fe0b0'); }
    else { g.strokeStyle = '#2a5a5b'; g.lineWidth = 3; g.setLineDash([8, 12]); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.setLineDash([]); text(g, 'Continua tu', cx, cy, 44, '#f6ecd6'); }
    if (this.ring > 0) { g.globalAlpha = this.ring; g.strokeStyle = fg; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R * (1.5 - this.ring * .4), 0, 7); g.stroke(); g.globalAlpha = 1; this.ring -= .05; }
    if (silent) { const tapsN = this.taps.filter(x => x > this.t0 + (this.on - .5) * this.spb).length, tot = this.n - this.on; for (let i = 0; i < tot; i++) { g.fillStyle = i < tapsN ? '#5fe0b0' : '#2a5a5b'; g.fillRect(34 + (W - 68) * i / tot + 2, H * .84, (W - 68) / tot - 4, 8); } }
    fx.draw(g, now);
  }
  stop() { this.bus.disconnect(); }
}
