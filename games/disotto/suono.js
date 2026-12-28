// Suona l'originale e la versione di chi gioca, sullo stesso orologio. I suoni sono quelli di «Melodia in cima» (corda e tasto calcolati).
import { audio } from '../../js/audio.js'; import { corda, tasto, colpo } from '../incima/corde.js';
const { max, min } = Math, VOL = { mel: .62, voci: .34, bas: .5 };
export class Suono {
  constructor(bus, str) { this.bus = bus; this.str = str; this.B = new Map(); this.vivi = new Set(); this.S = null; }
  get x() { return audio.ctx; }
  esci() { const x = this.x; if (!x) return null; if (this.o?.x !== x) { const g = x.createGain(); g.gain.value = .95; g.connect(this.bus); this.o = { x, g }; } return this.o.g; }
  camp(k) { let b = this.B.get(k); if (b) return b; const x = this.x, sr = x.sampleRate, d = typeof k === 'string' ? colpo(k, sr) : this.str === 'chitarra' ? corda(k, sr, 3) : tasto(k, sr, 3); b = x.createBuffer(1, d.length, sr); b.copyToChannel(d, 0); this.B.set(k, b); return b; }
  // i suoni si preparano uno per volta, nei momenti liberi
  pre(L) { const K = [...new Set(L)].filter(k => !this.B.has(k)); clearTimeout(this.pt); const va = () => { if (!K.length || !this.x) return; this.camp(K.pop()); this.pt = setTimeout(va, 14); }; this.pt = setTimeout(va, 60); }
  un(k, t, dur, vel) { const x = this.x, out = this.esci(); if (!out || x.state !== 'running') return; const b = this.camp(k), s = x.createBufferSource(), g = x.createGain(), q = max(x.currentTime, t), f = q + max(.12, dur); s.buffer = b; g.gain.setValueAtTime(vel, q); if (f < q + b.duration - .1) g.gain.setTargetAtTime(0, f - .02, .06); s.connect(g); g.connect(out); s.start(q); s.stop(min(q + b.duration, f + .5)); const v = { s, g }; this.vivi.add(v); s.onended = () => { this.vivi.delete(v); g.disconnect(); }; }
  // E: [{ b, d, M, k, chi }] in battiti. o: { bpm, conto (battiti di attesa), tamb, muto, finito }
  parti(E, fine, o = {}) { this.ferma(); if (!this.esci()) { return; } const sp = 60 / (o.bpm || 88), nc = o.conto || 0; E = [...E].sort((a, b) => a.b - b.b); for (const e of E) if (e.b < .1) for (const m of e.M) this.camp(m); this.S = { E, fine, sp, i: 0, tb: 0, ...o, t0: this.x.currentTime + .1 + nc * sp }; for (let c = 0; c < nc; c++) this.clic(this.S.t0 + (c - nc) * sp, !c); this.passo(); this.tm = setInterval(() => this.passo(), 50); }
  clic(t, forte) { const x = this.x, o = x.createOscillator(), g = x.createGain(); o.type = 'triangle'; o.frequency.value = forte ? 1760 : 1180; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .002); g.gain.exponentialRampToValueAtTime(.0008, t + .06); o.connect(g); g.connect(this.esci()); o.start(t); o.stop(t + .08); const v = { s: o, g }; this.vivi.add(v); o.onended = () => { this.vivi.delete(v); g.disconnect(); }; }
  passo() { const S = this.S, x = this.x; if (!S) return; const ora = x.currentTime, lim = ora + .3; while (S.i < S.E.length && S.t0 + S.E[S.i].b * S.sp < lim) { const e = S.E[S.i++], t = S.t0 + e.b * S.sp; e.M.forEach((m, j) => this.un(m, t + (e.k === 'voci' && this.str === 'chitarra' ? (j + 1) * .013 : 0), e.d * S.sp + .03, (VOL[e.k] || .4) * (S.solo ? 1.25 : 1))); } if (S.tamb) while (S.tb < S.fine && S.t0 + S.tb * S.sp < lim) { const t = S.t0 + S.tb * S.sp, u = S.tb % 4; if (u === 0 || u === 2) this.un('cassa', t, .3, u ? .2 : .32); if (u === 1 || u === 3) this.un('rullo', t, .2, .1); this.un('piatto', t, .06, .15); S.tb++; } if (ora > S.t0 + S.fine * S.sp + .35) { const f = S.finito; clearInterval(this.tm); this.S = null; f?.(); } }
  // un accordo subito
  tocca(M, mel, dur = 1.7) { const E = [], K = M.slice(); if (K.length > 1 || mel == null) E.push({ b: 0, d: dur, M: K.slice(0, 1), k: 'bas' }); if (K.length > 2) E.push({ b: 0, d: dur, M: K.slice(1, -1), k: 'voci' }); if (K.length) E.push({ b: 0, d: dur, M: K.slice(-1), k: 'mel' }); this.parti(E, dur, { bpm: 60, uno: 1 }); }
  colpetto(k) { this.un(k, 0, .1, .3); }
  get suona() { return !!this.S; }
  // il battito che si sente adesso (dopo il ritardo dell'altoparlante)
  get b() { const S = this.S; return S ? (this.x.currentTime - (audio.latency || 0) - S.t0) / S.sp : null; }
  ferma() { clearInterval(this.tm); this.S = null; const x = this.x; if (!x) return; const t = x.currentTime; for (const { s, g } of this.vivi) try { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .02); s.stop(t + .12); } catch { /* già finito */ } this.vivi.clear(); }
  via() { this.ferma(); clearTimeout(this.pt); const g = this.o?.g; this.o = null; if (g) setTimeout(() => { try { g.disconnect(); } catch { /* già via */ } }, 150); this.B.clear(); }
}
