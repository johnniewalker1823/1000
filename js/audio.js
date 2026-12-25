// Audio condiviso: orologio unico, strumenti sintetizzati, riproduttore di brani.
// Il tempo di gioco è sempre quello dell'audio: sospendendo il contesto si mette tutto in pausa.
import { store } from './store.js';

let ctx, master, wet, noise, offset = null, lat = null, giri = 0, fuori = 0, slitta = 0, libero = false; // slitta: secondi passati mentre l'audio del telefono non era ancora partito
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
  async resume() { if (ctx && ctx.state !== 'running') await ctx.resume(); offset = null; lat = null; },
  // Accende l'audio senza far aspettare chi gioca: i giochi non musicali partono comunque e il suono arriva appena può (soloSuono = false).
  // Quelli musicali hanno bisogno dell'audio: si aspetta, e se resta bloccato lo si riapre da capo. Risponde se si può partire.
  async pronto(soloSuono) {
    const entro = ms => Promise.race([this.unlock().then(() => true, () => false), new Promise(f => setTimeout(f, ms, false))]);
    if (await entro(soloSuono ? 2500 : 400)) { slitta = 0; libero = false; offset = null; return true; }
    if (!soloSuono) return !!ctx;
    try { ctx?.close().catch(() => {}); } catch { /* già chiuso */ } ctx = null; const ok = await entro(2500); slitta = 0; libero = false; offset = null; return ok;
  },
  get ora() { return ctx.currentTime + slitta; },
  async suspend() { if (ctx && ctx.state === 'running') await ctx.suspend(); },
  setVolume(v) { store.set('volume', v); if (master) master.gain.value = v; },
  get latency() { const fissa = store.get('latency', null); if (fissa !== null) return fissa; const l = ctx ? ctx.outputLatency || 0.05 : 0.05; if (lat === null || Math.abs(l - lat) > 0.12) lat = l; else lat += (l - lat) * 0.004; return lat; },
  // Istante audio (ctx) corrispondente a un timestamp del browser, smussato
  raw(perf = performance.now()) {
    const adesso = performance.now() / 1000;
    if (ctx.state !== 'running') { offset ??= ctx.currentTime + slitta - adesso; libero = true; return offset + perf / 1000; }
    if (libero) { libero = false; if (offset !== null) slitta = Math.max(0, offset + adesso - ctx.currentTime); }
    const d = ctx.currentTime + slitta - adesso;
    // il telefono aggiorna l'orologio del suono a gradini: ci si avvicina in fretta all'inizio e poi pianissimo, così il movimento non trema
    if (offset === null) { offset = d; giri = 0; fuori = 0; } else if (Math.abs(d - offset) > 0.09) { if (++fuori > 12) { offset = d; giri = 0; fuori = 0; } } else { fuori = 0; giri++; offset += (d - offset) * Math.max(0.004, 1 / (giri + 1)); }
    return offset + perf / 1000;
  },
  // Istante che il giocatore sta sentendo in quel momento
  heard(perf) { return this.raw(perf) - this.latency; },
  bus(gain = 1) { const g = ctx.createGain(); g.gain.value = gain; g.connect(master); return g; },
  play(inst, midi, when, dur = 0.3, vel = 0.8, dest = master) {
    if (ctx.state !== 'running') return; // niente mucchio di suoni arretrati quando l'audio si accende
    when = Math.max((when ?? 0) - slitta, ctx.currentTime);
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

// voce generica: onde [tipo, rapporto, volume, scordatura], inviluppo e filtro che si chiude
const voce = (m, t, d, v, out, { w, vol = .2, a = .005, r = .06, f0 = 0, f1 = 0, ft = .2, q = 1, dec = 0, eco = 0, vib = 0 }) => {
  const end = t + (dec || d) + r * 6 + .05; let g;
  if (dec) { g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * vol, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + dec + d * .4); g.connect(out); } else g = env(t, v * vol, a, d, r, out);
  if (eco) g.connect(wet); let to = g; if (f0) { to = filt(f0, g, q); to.frequency.setValueAtTime(f0, t); to.frequency.exponentialRampToValueAtTime(f1 || f0, t + ft); }
  for (const [ty, k, x = 1, det = 0] of w) { let z = to; if (x !== 1) { z = ctx.createGain(); z.gain.value = x; z.connect(to); } const o = osc(ty, freq(m) * k, t, end + (dec ? d * .4 : 0), z, det); if (vib && d > .3) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(vib, t + .35); l.connect(lg); lg.connect(o.detune); l.start(t); l.stop(end); } }
};
const VOCI = {
  acid: { w: [['sawtooth', 1]], vol: .3, f0: 2600, f1: 260, ft: .16, q: 9, r: .03 },
  sub: { w: [['sine', 1], ['triangle', 1, .5]], vol: .62, r: .05 },
  basso: { w: [['triangle', 1], ['sawtooth', 1, .25]], vol: .55, f0: 1500, f1: 400, r: .04 },
  slap: { w: [['sawtooth', 1], ['square', 1, .4]], vol: .4, f0: 3800, f1: 380, ft: .09, q: 4, r: .02 },
  reese: { w: [['sawtooth', 1, 1, -16], ['sawtooth', 1, 1, 16], ['sine', .5, .8]], vol: .26, f0: 800, f1: 420, ft: .4, r: .06 },
  tri: { w: [['triangle', 1]], vol: .6, r: .015 },
  organ: { w: [['sine', 1], ['sine', 2, .6], ['sine', 3, .35], ['sine', 4, .2]], vol: .1, a: .004, r: .03 },
  epiano: { w: [['sine', 1], ['sine', 2, .3], ['triangle', 1, .3], ['sine', 7, .05]], vol: .22, dec: .9, eco: 1 },
  clav: { w: [['square', 1], ['sawtooth', 2, .3]], vol: .13, f0: 3400, f1: 700, ft: .08, q: 3, dec: .16 },
  chitarra: { w: [['sawtooth', 1, 1, -6], ['sawtooth', 1, 1, 6], ['square', .5, .5]], vol: .1, f0: 2300, f1: 1300, a: .003, r: .05 },
  assolo: { w: [['sawtooth', 1], ['square', 1, .5, 5]], vol: .17, f0: 3600, f1: 2200, eco: 1, vib: 18 },
  synth: { w: [['sawtooth', 1, 1, -9], ['sawtooth', 1, 1, 9]], vol: .15, f0: 4200, f1: 900, ft: .25, q: 4, eco: 1 },
  brass: { w: [['sawtooth', 1, 1, -4], ['sawtooth', 1, 1, 4]], vol: .16, f0: 900, f1: 2900, ft: .07, a: .018, r: .05, eco: 1 },
  corno: { w: [['sawtooth', 1], ['triangle', 1, .8]], vol: .2, f0: 700, f1: 1700, ft: .12, a: .03, r: .09, eco: 1, vib: 8 },
  archi: { w: [['sawtooth', 1, 1, -8], ['sawtooth', 1, 1, 8]], vol: .1, f0: 1700, f1: 1900, a: .05, r: .12, eco: 1 },
  melodica: { w: [['square', 1, .6], ['triangle', 1]], vol: .2, f0: 2200, f1: 1900, a: .02, r: .04, eco: 1, vib: 12 },
  flauto: { w: [['sine', 1], ['triangle', 1, .3], ['sine', 2, .1]], vol: .36, a: .03, r: .06, eco: 1, vib: 14 },
  marimba: { w: [['sine', 1], ['sine', 4, .25]], vol: .34, dec: .32, eco: 1 },
  campane: { w: [['sine', 1], ['sine', 2.76, .3], ['sine', 5.4, .1]], vol: .26, dec: 1.6, eco: 1 },
  chip: { w: [['square', 1]], vol: .13, r: .012, vib: 12 }, chip2: { w: [['square', 1]], vol: .065, r: .012 },
};
const INST = {
  ...Object.fromEntries(Object.entries(VOCI).map(([k, o]) => [k, (m, t, d, v, out) => voce(m, t, d, v, out, o)])),
  clap(m, t, d, v, out) { for (const x of [0, .011, .024]) hiss(t + x, .03, 'bandpass', 1500, 1.4, v * .7, out); hiss(t + .03, .15, 'bandpass', 1400, 1, v * .7, out); },
  rim(m, t, d, v, out) { voce(98, t, .01, v, out, { w: [['triangle', 1], ['square', .52, .4]], vol: .5, dec: .035 }); },
  noise(m, t, d, v, out) { hiss(t, .11, 'highpass', 1800, .5, v * .5, out); },
  tamburo(m, t, d, v, out) { const g = ctx.createGain(); g.gain.setValueAtTime(v * 1.1, t); g.gain.exponentialRampToValueAtTime(.001, t + .5); g.connect(out); osc('sine', 130, t, t + .5, g).frequency.exponentialRampToValueAtTime(70, t + .2); hiss(t, .06, 'lowpass', 900, 1, v, out); },
  conga(m, t, d, v, out) { const g = ctx.createGain(); g.gain.setValueAtTime(v * .6, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); g.connect(out); osc('sine', 330, t, t + .17, g).frequency.exponentialRampToValueAtTime(220, t + .05); },
  legno(m, t, d, v, out) { voce(86, t, .01, v, out, { w: [['sine', 1], ['triangle', 2.6, .3]], vol: .5, dec: .05 }); },
  open(m, t, d, v, out) { hiss(t, .22, 'highpass', 7500, .8, v * .3, out); },
  crash(m, t, d, v, out) { hiss(t, .9, 'highpass', 5200, .6, v * .32, out); },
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
  constructor(song, { loop = false, delay = 2, from = 0 } = {}) {
    this.song = song; this.loop = loop; this.spb = 60 / song.bpm; this.idx = 0; this.pass = 0;
    this.out = audio.bus(song.audio ? 1.5 : song.gain ?? 1); this.gains = {};
    this.events = []; if (song.audio) { this.reg(delay); return; }
    for (const [name, tr] of Object.entries(song.tracks)) {
      const g = this.gains[name] = ctx.createGain(); g.gain.value = tr.gain ?? 1; g.connect(this.out);
      for (const [b, d, m, v] of tr.notes) this.events.push([b, d, m, v ?? 0.8, tr.inst || name, g]);
    }
    this.events.sort((a, b) => a[0] - b[0]);
    this.t0 = ctx.currentTime + delay - from * this.spb; if (from) { this.pass = Math.floor(from / song.beats); const b = from % song.beats; this.idx = this.events.findIndex(e => e[0] >= b); if (this.idx < 0) this.idx = this.events.length; }
    this.timer = setInterval(() => this.tick(), 60); this.tick();
  }
  // brano registrato: suona il file, le note servono solo ai giochi
  reg(delay) {
    this.t0 = ctx.currentTime + delay; const off = this.song.offset; this.gains.tutto = this.out;
    const s = this.src = ctx.createBufferSource(); s.buffer = this.song.audio; s.connect(this.out);
    if (this.loop) { s.loop = true; s.loopStart = off; s.loopEnd = off + this.length; }
    const lead = Math.min(delay, off); s.start(this.t0 - lead, off - lead);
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
  level(track, v) { if (this.song.audio) return; this.gains[track]?.gain.setTargetAtTime(v * (this.song.tracks[track].gain ?? 1), ctx.currentTime, 0.015); }
  countIn(n = 4) {
    for (let i = n; i > 0; i--) audio.play('click', i === n ? 91 : 84, this.t0 - i * this.spb, 0.1, 0.8, this.out);
  }
  stop() {
    clearInterval(this.timer); const o = this.out; this.src?.stop(ctx.currentTime + .3);
    o.gain.setTargetAtTime(0, ctx.currentTime, 0.03); setTimeout(() => o.disconnect(), 300);
  }
}
