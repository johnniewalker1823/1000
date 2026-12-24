// Audio condiviso: orologio unico, strumenti sintetizzati, riproduttore di brani.
// Il tempo di gioco è sempre quello dell'audio: sospendendo il contesto si mette tutto in pausa.
import { store } from './store.js';

let ctx, master, wet, noise, offset = null;
const freq = m => 440 * 2 ** ((m - 69) / 12);

export const audio = {
  get ctx() { return ctx; },
  async unlock() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 5; comp.connect(ctx.destination);
      master = ctx.createGain(); master.gain.value = store.get('volume', 0.8); master.connect(comp);
      const n = ctx.sampleRate; noise = ctx.createBuffer(1, n, n);
      const d = noise.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      // eco leggero, molto più economico di un riverbero
      wet = ctx.createGain(); wet.gain.value = 0.22;
      const del = ctx.createDelay(1), fb = ctx.createGain(), lp = ctx.createBiquadFilter();
      del.delayTime.value = 0.23; fb.gain.value = 0.32; lp.frequency.value = 2400;
      wet.connect(del); del.connect(lp); lp.connect(fb); fb.connect(del); lp.connect(master);
    }
    await this.resume();
  },
  async resume() { if (ctx && ctx.state !== 'running') await ctx.resume(); offset = null; },
  async suspend() { if (ctx && ctx.state === 'running') await ctx.suspend(); },
  setVolume(v) { store.set('volume', v); if (master) master.gain.value = v; },
  get latency() { return store.get('latency', null) ?? (ctx ? ctx.outputLatency || 0.05 : 0.05); },
  // Istante audio (ctx) corrispondente a un timestamp del browser, smussato
  raw(perf = performance.now()) {
    const d = ctx.currentTime - performance.now() / 1000;
    if (offset === null || Math.abs(d - offset) > 0.06) offset = d; else offset += (d - offset) * 0.05;
    return offset + perf / 1000;
  },
  // Istante che il giocatore sta sentendo in quel momento
  heard(perf) { return this.raw(perf) - this.latency; },
  bus(gain = 1) { const g = ctx.createGain(); g.gain.value = gain; g.connect(master); return g; },
  play(inst, midi, when, dur = 0.3, vel = 0.8, dest = master) {
    when = Math.max(when ?? 0, ctx.currentTime);
    (INST[inst] || INST.lead)(midi, when, dur, vel, dest);
  },
};

function env(when, peak, a, dur, r, dest) {
  const g = ctx.createGain(); g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(peak, when + a);
  g.gain.setTargetAtTime(peak * 0.6, when + a, 0.12);
  g.gain.setTargetAtTime(0, when + Math.max(a, dur), r);
  g.connect(dest); return g;
}
function osc(type, f, when, end, dest, detune = 0) {
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, when); o.detune.value = detune;
  o.connect(dest); o.start(when); o.stop(end); return o;
}
function hiss(when, len, type, f, q, vel, dest) {
  const s = ctx.createBufferSource(); s.buffer = noise;
  const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q;
  const g = ctx.createGain(); g.gain.setValueAtTime(vel, when); g.gain.exponentialRampToValueAtTime(0.001, when + len);
  s.connect(b); b.connect(g); g.connect(dest); s.start(when, Math.random() * 0.5); s.stop(when + len + 0.02);
}
const filt = (f, dest, q = 1) => { const b = ctx.createBiquadFilter(); b.frequency.value = f; b.Q.value = q; b.connect(dest); return b; };

const INST = {
  kick(m, t, d, v, out) {
    const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.28); g.connect(out);
    osc('sine', 150, t, t + 0.3, g).frequency.exponentialRampToValueAtTime(44, t + 0.09);
  },
  snare(m, t, d, v, out) {
    hiss(t, 0.17, 'bandpass', 2100, 0.7, v * 0.75, out);
    const g = ctx.createGain(); g.gain.setValueAtTime(v * 0.45, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1); g.connect(out);
    osc('triangle', 210, t, t + 0.12, g).frequency.exponentialRampToValueAtTime(140, t + 0.08);
  },
  hat(m, t, d, v, out) { hiss(t, 0.05, 'highpass', 8000, 0.8, v * 0.32, out); },
  click(m, t, d, v, out) {
    const g = ctx.createGain(); g.gain.setValueAtTime(v * 0.7, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07); g.connect(out);
    osc('triangle', m ? freq(m) : 1000, t, t + 0.08, g);
  },
  bass(m, t, d, v, out) {
    const g = env(t, v * 0.42, 0.008, d * 0.9, 0.04, out), f = filt(700, g, 3);
    f.frequency.setValueAtTime(1100, t); f.frequency.exponentialRampToValueAtTime(320, t + 0.18);
    osc('sawtooth', freq(m), t, t + d + 0.25, f); osc('sine', freq(m), t, t + d + 0.25, g);
  },
  pad(m, t, d, v, out) {
    const g = env(t, v * 0.1, 0.06, d, 0.12, out), f = filt(1300, g);
    osc('sawtooth', freq(m), t, t + d + 0.6, f, -7); osc('sawtooth', freq(m), t, t + d + 0.6, f, 7);
  },
  stab(m, t, d, v, out) {
    const g = env(t, v * 0.12, 0.004, 0.09, 0.05, out);
    osc('square', freq(m), t, t + 0.4, filt(1900, g));
  },
  lead(m, t, d, v, out) {
    const g = env(t, v * 0.22, 0.008, d * 0.92, 0.05, out); g.connect(wet);
    const f = filt(3200, g); osc('square', freq(m), t, t + d + 0.3, f); osc('sawtooth', freq(m), t, t + d + 0.3, f, 9);
  },
  pluck(m, t, d, v, out) {
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.42, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.35 + d * 0.5); g.connect(out); g.connect(wet);
    osc('triangle', freq(m), t, t + 0.4 + d * 0.5, g); osc('square', freq(m), t, t + 0.4 + d * 0.5, filt(1500, g));
  },
  piano(m, t, d, v, out) {
    const len = 0.7 + d, end = t + len + 0.05;
    [[1, 0.42], [2, 0.16], [3, 0.08], [4.01, 0.04]].forEach(([k, a]) => {
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0008, t + len / Math.sqrt(k)); g.connect(out);
      osc(k === 1 ? 'triangle' : 'sine', freq(m) * k, t, end, g);
    });
  },
};

// Riproduce un brano {bpm, beats, tracks}. pos(now) dà i secondi dall'inizio.
export class Player {
  constructor(song, { loop = false, delay = 2 } = {}) {
    this.song = song; this.loop = loop; this.spb = 60 / song.bpm; this.idx = 0; this.pass = 0;
    this.out = audio.bus(1); this.gains = {};
    this.events = [];
    for (const [name, tr] of Object.entries(song.tracks)) {
      const g = this.gains[name] = ctx.createGain(); g.gain.value = tr.gain ?? 1; g.connect(this.out);
      for (const [b, d, m, v] of tr.notes) this.events.push([b, d, m, v ?? 0.8, tr.inst || name, g]);
    }
    this.events.sort((a, b) => a[0] - b[0]);
    this.t0 = ctx.currentTime + delay;
    this.timer = setInterval(() => this.tick(), 60); this.tick();
  }
  get length() { return this.song.beats * this.spb; }
  pos(now) { return now - this.t0; }
  beat(now) { return (now - this.t0) / this.spb; }
  tick() {
    const lim = ctx.currentTime + 0.35;
    while (this.events.length) {
      if (this.idx >= this.events.length) { if (!this.loop) return; this.idx = 0; this.pass++; }
      const [b, d, m, v, inst, g] = this.events[this.idx];
      const t = this.t0 + (b + this.pass * this.song.beats) * this.spb;
      if (t > lim) return;
      if (t > ctx.currentTime - 0.05) audio.play(inst, m, t, d * this.spb, v, g);
      this.idx++;
    }
  }
  level(track, v) { this.gains[track]?.gain.setTargetAtTime(v * (this.song.tracks[track].gain ?? 1), ctx.currentTime, 0.015); }
  countIn(n = 4) {
    for (let i = n; i > 0; i--) audio.play('click', i === n ? 91 : 84, this.t0 - i * this.spb, 0.1, 0.8, this.out);
  }
  stop() {
    clearInterval(this.timer); const o = this.out;
    o.gain.setTargetAtTime(0, ctx.currentTime, 0.03); setTimeout(() => o.disconnect(), 300);
  }
}
