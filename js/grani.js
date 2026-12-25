// Suoni fatti di grani: ogni suono è una manciata di numeri, e fra due suoni si passa senza stacchi.
import { audio } from './audio.js';
// ra grani al secondo, f frequenza, sp larghezza in ottave, q risonanza, d durata, v volume, to quanto è una nota, re regolarità, on [giri al secondo, profondità] dell'onda, bv fondo di rumore, bf filtro del fondo
export const SUONI = {
  pioggia: { ra: 48, f: 3600, sp: 1.6, q: 2, d: .022, v: .22, to: .05, re: 0, ow: .07, od: .2, bv: .05, bf: 5200 }, applauso: { ra: 44, f: 1250, sp: .7, q: 1.6, d: .034, v: .42, to: 0, re: .1, ow: .22, od: .25, bv: .02, bf: 1500 },
  camino: { ra: 9, f: 2100, sp: 1.8, q: 3, d: .016, v: .6, to: .05, re: 0, ow: .13, od: .5, bv: .05, bf: 260 }, foglie: { ra: 26, f: 3300, sp: .9, q: 1, d: .06, v: .22, to: 0, re: .1, ow: .55, od: .8, bv: .015, bf: 3000 },
  mare: { ra: 6, f: 900, sp: 1, q: .7, d: .25, v: .16, to: 0, re: 0, ow: .11, od: .85, bv: .4, bf: 700 }, folla: { ra: 30, f: 520, sp: 1.2, q: 5, d: .16, v: .16, to: .35, re: 0, ow: .09, od: .6, bv: .1, bf: 900 },
  orologio: { ra: 2, f: 2600, sp: .05, q: 9, d: .02, v: .9, to: .3, re: 1, ow: .1, od: 0, bv: .004, bf: 300 }, tacchi: { ra: 3.6, f: 420, sp: .25, q: 2.5, d: .05, v: 1, to: .1, re: .93, ow: .2, od: .1, bv: .008, bf: 500 },
  tastiera: { ra: 8, f: 1900, sp: .5, q: 3, d: .014, v: .5, to: .05, re: .35, ow: .3, od: .6, bv: .02, bf: 200 }, tagliere: { ra: 6, f: 620, sp: .15, q: 4, d: .04, v: .85, to: .2, re: .95, ow: .16, od: .5, bv: .03, bf: 400 },
  grilli: { ra: 22, f: 4300, sp: .06, q: 30, d: .03, v: .16, to: .95, re: .9, ow: 1.1, od: .75, bv: .008, bf: 3000 }, archi: { ra: 9, f: 440, sp: 1.6, q: 18, d: .7, v: .09, to: .95, re: 0, ow: .12, od: .3, bv: .01, bf: 700 },
  vento: { ra: 3, f: 700, sp: .8, q: 5, d: .8, v: .08, to: .05, re: 0, ow: .14, od: .6, bv: .16, bf: 620 }, respiro: { ra: 4, f: 480, sp: .3, q: 1.5, d: .35, v: .03, to: 0, re: 0, ow: .24, od: .97, bv: .28, bf: 520 },
  treno: { ra: 4.4, f: 170, sp: .4, q: 3, d: .07, v: 1, to: .15, re: .96, ow: .55, od: .35, bv: .09, bf: 240 }, cuore: { ra: 2.3, f: 98, sp: .2, q: 2, d: .1, v: .75, to: .6, re: .97, ow: .1, od: .05, bv: .006, bf: 180 },
};
const LOG = ['ra', 'f', 'd', 'bf', 'q', 'ow'];
export const misto = (a, b, k) => Object.fromEntries(Object.keys(a).map(x => [x, LOG.includes(x) ? a[x] * (b[x] / a[x]) ** k : a[x] + (b[x] - a[x]) * k]));
export class Grani {
  constructor() { const x = audio.ctx; this.ok = !!x?.createBufferSource && !!x.createGain && x.sampleRate > 0; if (!this.ok) return; try { this.out = audio.bus(2.4); const b = this.nb = x.createBuffer(1, x.sampleRate * 2, x.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.f = x.createBiquadFilter(); this.f.type = 'lowpass'; this.bg = x.createGain(); this.bg.gain.value = 0; this.s = x.createBufferSource(); this.s.buffer = b; this.s.loop = true; this.s.connect(this.f); this.f.connect(this.bg); this.bg.connect(this.out); this.s.start(); this.t = 0; } catch { this.ok = false; } }
  // da chiamare a ogni fotogramma con i numeri del suono e un volume 0–1
  va(p, vol = 1) {
    if (!this.ok) return; const x = audio.ctx, n = x.currentTime; if (this.t < n) this.t = n + .02; const on = t => 1 - p.od * (.5 + .5 * Math.cos(t * p.ow * 6.283)); this.f.frequency.setTargetAtTime(p.bf, n, .08); this.bg.gain.setTargetAtTime(p.bv * on(n) * vol, n, .06); if (vol < .02) { this.t = n + .02; return; }
    while (this.t < n + .12) { const t = this.t, v = p.v * on(t) * vol * (.45 + Math.random() * .55), f = p.f * 2 ** ((Math.random() - .5) * 2 * p.sp); this.t += p.re > .5 || Math.random() < p.re ? (1 + (Math.random() - .5) * 2 * (1 - p.re)) / p.ra : -Math.log(1 - Math.random() * .98) / p.ra; if (v < .004) continue; const g = x.createGain(), e = t + Math.max(.006, p.d) * 3; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + Math.min(p.d * .3, .2) + .001); g.gain.exponentialRampToValueAtTime(.001, e); g.connect(this.out);
      if (p.to < .98) { const s = x.createBufferSource(), q = x.createBiquadFilter(), a = x.createGain(); q.type = 'bandpass'; q.frequency.value = Math.min(f, 12000); q.Q.value = p.q; a.gain.value = v * (1 - p.to) * Math.sqrt(p.q) * 1.4; s.buffer = this.nb; s.connect(q); q.connect(a); a.connect(g); s.start(t, Math.random() * 1.5); s.stop(e + .01); } if (p.to > .02) { const o = x.createOscillator(), a = x.createGain(); o.frequency.value = f; a.gain.value = v * p.to; o.connect(a); a.connect(g); o.start(t); o.stop(e + .01); }
      setTimeout(() => g.disconnect(), (e - n) * 1000 + 120); }
  }
  via() { if (!this.ok) return; try { this.s.stop(); this.out.disconnect(); } catch { } this.ok = false; }
}
