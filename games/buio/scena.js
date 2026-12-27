// Le orecchie di chi gioca: ogni suono arriva dalla sua direzione (HRTF), si spegne con la distanza, passa per le porte e riempie la stanza.
// Funziona uguale dal vivo e in un OfflineAudioContext: ogni comando accetta il suo istante t.
import { voce, anelloDi, versioni, coda } from './sintesi.js';
import { arriva, forza, eco, muro, giro, verso } from './casa.js';
const { sin, cos, abs, max, min, exp, PI, random } = Math;
export const TETTO = .5; // nessun campione può superarlo, qualunque cosa succeda: lo taglia l'ultimo anello della catena
const FREQ = 32000, VEL = 130; // il suono di casa va più piano del vero (130 m/s invece di 340): così una parete a tre metri si distingue da una a sei
const curva = (() => { const n = 4097, c = new Float32Array(n), G = .32; for (let i = 0; i < n; i++) { const v = (i / (n - 1) * 2 - 1) * 1, a = abs(v) * 2; c[i] = Math.sign(v) * (a < G ? a : G + (TETTO - G) * Math.tanh((a - G) / (TETTO - G))); } return c; })();
const SUONI = new Map(); // i suoni già calcolati, uguali per tutte le partite
const campioni = (k, v, anello) => { const n = (anello ? '~' : '') + k + '/' + v; let b = SUONI.get(n); if (!b) SUONI.set(n, b = anello ? anelloDi(k, FREQ) : voce(k, FREQ, v)); return b; };
export class Orecchie {
  constructor(x, dest, scambia = 0) {
    this.x = x; this.vivi = new Set(); this.B = new Map(); this.E = new Map(); this.lim = x.createWaveShaper(); this.lim.curve = curva; const meta = x.createGain(); meta.gain.value = .5; // la curva lavora fra -2 e 2
    this.vol = x.createGain(); this.vol.gain.value = 0; this.vol.connect(meta); meta.connect(this.lim); this.fine = x.createGain(); this.lim.connect(this.fine); if (scambia) { const a = x.createChannelSplitter(2), b = x.createChannelMerger(2); this.fine.connect(a); a.connect(b, 0, 1); a.connect(b, 1, 0); b.connect(dest); this.inv = [a, b]; } else this.fine.connect(dest); this.stanza = null; this.usata = 0;
  }
  buf(k, anello) { const v = anello ? 0 : Math.floor(random() * versioni(k)), n = (anello ? '~' : '') + k + '/' + v; let b = this.B.get(n); if (!b) { const c = campioni(k, v, anello); b = this.x.createBuffer(1, c.length, FREQ); b.copyToChannel ? b.copyToChannel(c, 0) : b.getChannelData(0).set(c); this.B.set(n, b); } return b; }
  // si preparano prima, a pezzi, così camminando niente si inceppa
  async prepara(c, extra = [], pausa) { const K = ['mano_muro', 'mano_mobile', 'mano_stipite', 'mano_aria', 'urto', 'urto_mobile', 'batti', 'inspira', 'espira', 'rantolo', 'fatto', 'presa', 'cuore', 'click', 'quarto', 'porta', ...extra], S = new Set(c.R.map(r => r.mat)); for (const m of S) K.push('passo_' + m, 'bastone_' + m); const L = ['aria', 'mio', 'affanno', 'respiro', ...c.S.map(s => s.k), ...c.O.map(o => 'o_' + o.k), ...(c.tempesta ? ['pioggia'] : [])]; const F = [...K.flatMap(k => Array.from({ length: versioni(k) }, (_, v) => () => campioni(k, v))), ...L.map(k => () => campioni(k, 0, 1)), ...c.R.map(r => () => this.ir(eco(r)))]; let t = performance.now(); for (const f of F) { f(); if (pausa && performance.now() - t > 12) { await pausa(); t = performance.now(); } } }
  ir(e) { let b = this.E.get(e.k); if (!b) { const C = coda(e, this.x.sampleRate), n = C[0].length; b = this.x.createBuffer(2, n, this.x.sampleRate); for (const i of [0, 1]) b.getChannelData(i).set(C[i]); this.E.set(e.k, b); } return b; }
  accendi(v = 1, t = this.x.currentTime, d = 1) { this.vol.gain.cancelScheduledValues(t); this.vol.gain.setTargetAtTime(v, t, d / 3); }
  // cambio di stanza: la nuova eco entra mentre la vecchia finisce di suonare
  entra(e, t = this.x.currentTime) { if (this.stanza?.k === e.k) return; const x = this.x, c = x.createConvolver(); c.normalize = false; c.buffer = this.ir(e); const dentro = x.createGain(), fuori = x.createGain(); dentro.gain.value = 0; dentro.gain.setValueAtTime(0, t); dentro.gain.linearRampToValueAtTime(1, t + .12); dentro.connect(c); c.connect(fuori); fuori.connect(this.vol); this.mando ??= x.createGain(); this.mando.connect(dentro); const p = this.stanza; if (p) { p.dentro.gain.setTargetAtTime(0, t, .04); p.via = t + 4; (this.vecchie ??= []).push(p); } this.stanza = { k: e.k, dentro, fuori, c, e }; this.pulisci(); }
  pulisci() { for (const q of [...this.vecchie || []]) if (q.via < this.x.currentTime) { this.vecchie.splice(this.vecchie.indexOf(q), 1); try { this.mando.disconnect(q.dentro); } catch { /* già tolta */ } q.fuori.disconnect(); q.dentro.disconnect(); } }
  // catena di una sorgente: filtro (distanza, porte, dietro) → direzione → uscita, più la parte che riempie la stanza
  canale(t = this.x.currentTime) { const x = this.x, i = x.createGain(), f = x.createBiquadFilter(), g = x.createGain(), p = x.createPanner(), l = x.createStereoPanner(), w = x.createGain(); f.type = 'lowpass'; f.Q.value = .4; p.panningModel = 'HRTF'; p.distanceModel = 'linear'; p.rolloffFactor = 0; g.gain.value = 0; w.gain.value = 0; i.connect(f); f.connect(g); g.connect(p); p.connect(l); l.connect(this.vol); this.mando ??= x.createGain(); f.connect(w); w.connect(this.mando); const c = { i, f, g, p, l, w, n: 0 }; this.vivi.add(c); return c; }
  metti(c, az, d, porte = 0, dritto = 1, v = 1, t = this.x.currentTime, tau = .05) {
    const k = forza(d, porte, dritto), dietro = max(0, -cos(az)), f = min(15000, 17000 * exp(-d / 13)) * (1 - .9 * dietro ** .8) * (porte ? .12 : dritto ? 1 : .55), P = (a, v) => { c.n ? a.setTargetAtTime(v, t, tau) : a.setValueAtTime(v, t); }; P(c.f.frequency, max(260, f)); P(c.g.gain, v * k * (1 - .12 * dietro)); P(c.l.pan, .55 * sin(az)); P(c.w.gain, v * k ** .55 * .34 * (dritto ? 1 : .6)); const X = sin(az), Z = -cos(az); if (c.p.positionX) { P(c.p.positionX, X); P(c.p.positionY, 0); P(c.p.positionZ, Z); } else c.p.setPosition(X, 0, Z); c.n = 1; return k;
  }
  chiudi(c) { if (!this.vivi.delete(c)) return; try { c.s?.stop(); } catch { /* non era partito */ } for (const k of ['s', 'i', 'f', 'g', 'p', 'l', 'w']) c[k]?.disconnect(); }
  // suono breve che arriva da un punto
  colpo(k, az, d, { v = 1, porte = 0, dritto = 1, alt = 1, t = this.x.currentTime } = {}) { const c = this.canale(t), s = this.x.createBufferSource(); s.buffer = this.buf(k); s.playbackRate.value = alt * (.97 + random() * .06); this.metti(c, az, d, porte, dritto, v, t); s.connect(c.i); c.s = s; s.onended = () => this.chiudi(c); s.start(t); return c; }
  // suono che non smette
  acceso(k, { t = this.x.currentTime } = {}) { const c = this.canale(t), s = this.x.createBufferSource(); s.buffer = this.buf(k, 1); s.loop = true; s.connect(c.i); c.s = s; s.start(t, random() * s.buffer.duration); return c; }
  // suoni di chi gioca: nella testa, con un filo di lato, e quanto ne va alla stanza
  mio(k, { v = 1, lato = 0, stanza = .5, alt = 1, t = this.x.currentTime, anello = 0 } = {}) { const x = this.x, s = x.createBufferSource(), i = x.createGain(), g = x.createGain(), p = x.createStereoPanner(), w = x.createGain(); s.buffer = this.buf(k, anello); s.playbackRate.value = alt * (anello ? 1 : .96 + random() * .08); s.loop = !!anello; g.gain.value = v; p.pan.value = lato; w.gain.value = v * stanza; s.connect(i); i.connect(g); g.connect(p); p.connect(this.vol); this.mando ??= x.createGain(); i.connect(w); w.connect(this.mando); const c = { s, i, g, p, w }; this.vivi.add(c); s.onended = () => this.chiudi(c); s.start(t); return c; }
  // le pareti rispondono: una copia del suono per direzione, tanto più tardi quanto più sono lontane
  pareti(k, L, { v = 1, t = this.x.currentTime, chiaro = 4000, hrtf = 1 } = {}) { const b = this.buf(k), x = this.x; for (const [az, d] of L) { if (d > 12) continue; const s = x.createBufferSource(), V = v * 1.15 / (1 + d * .42), F = max(500, chiaro * exp(-d / 9)); let c; s.buffer = b; if (hrtf) { c = this.canale(t); this.metti(c, az, 1, 0, 1, 0, t); c.f.frequency.setValueAtTime(F, t); c.g.gain.setValueAtTime(V, t); s.connect(c.i); } else { const f = x.createBiquadFilter(), g = x.createGain(), p = x.createStereoPanner(); f.type = 'lowpass'; f.frequency.value = F * (1 - .7 * max(0, -cos(az))); g.gain.value = V; p.pan.value = sin(az); s.connect(f); f.connect(g); g.connect(p); p.connect(this.vol); this.vivi.add(c = { f, g, p }); } c.s = s; s.onended = () => this.chiudi(c); s.start(t + 2 * d / VEL); } }
  zitto() { for (const c of [...this.vivi]) this.chiudi(c); }
  spegni() { this.zitto(); for (const n of [this.vol, this.lim, this.fine, this.mando, this.stanza?.c, this.stanza?.fuori, ...this.inv || []]) try { n?.disconnect(); } catch { /* già staccato */ } this.stanza = null; }
}
// che cosa si sente in una notte: legge il Mondo e comanda le Orecchie
export class Regia {
  constructor(m, o, dopo = {}) { this.m = m; this.o = o; this.dopo = dopo; this.F = new Map(); this.att = 0; this.batte = 0; this.tuona = 9 + random() * 10; this.segni = []; const c = m.c; this.mio = o.mio('mio', { anello: 1, v: 0, stanza: 0 }); this.aff = o.mio('affanno', { anello: 1, v: 0, stanza: 0 }); this.aria = o.mio('aria', { anello: 1, v: .25, stanza: 1.2 }); if (c.tempesta) this.pio = [-1, 1].map(l => o.mio('pioggia', { anello: 1, v: .62, lato: l * .8, stanza: .05 })); if (m.lui) this.fiato = o.acceso('respiro'); this.stanza(); }
  stanza(t) { const s = this.m.st; if (s >= 0 && s !== this.st) { this.st = s; this.o.entra(eco(this.m.c.R[s]), t); } }
  da(x, y) { const m = this.m, i = m.io, a = arriva(m.c, m.F, i.x, i.y, x, y); a.az = giro(verso(a.x - i.x, a.y - i.y) - i.a); if (Math.hypot(a.x - i.x, a.y - i.y) < .25) a.az = 0; return a; }
  qui(k, x, y, v, t) { const a = this.da(x, y); if (a.d > 40) return; this.o.colpo(k, a.az, a.d, { v, porte: a.porte, dritto: a.dritto, t }); this.segno(a, k, v); }
  segno(a, k, v = 1) { const f = forza(a.d, a.porte, a.dritto) * v; if (f > .06) this.segni.push({ az: a.az, f, k, t: this.m.t }); if (this.segni.length > 30) this.segni.shift(); }
  passo(dt, t = this.o.x.currentTime) {
    const m = this.m, o = this.o, c = m.c, i = m.io; this.stanza(t); for (const e of m.ev.splice(0)) this.evento(e, t); this.att -= dt; const pr = abs(giro(i.a - (this.a0 ?? i.a))) > .02; if (this.att > 0 && !pr) return; this.att = .08; this.a0 = i.a; o.pulisci();
    const S = [...c.S.map(s => [s, s.k, s.muto ? 0 : 1]), ...c.O.map(q => [q, 'o_' + q.k, q.preso ? 0 : 1])]; for (const [s, k, v] of S) { let n = this.F.get(s); const a = v ? this.da(s.x, s.y) : null, va = a && forza(a.d, a.porte, a.dritto) * v > .025 && (k[1] !== '_' || a.d < 7); if (!va) { if (n) { n.g.gain.setTargetAtTime(0, t, .15); n.w.gain.setTargetAtTime(0, t, .15); n.fino ??= m.t + 1; if (m.t > n.fino) { o.chiudi(n); this.F.delete(s); } } continue; } if (!n) this.F.set(s, n = o.acceso(k, { t })); n.fino = undefined; const vv = v * (k[1] === '_' ? 1.5 * max(0, 1 - a.d / 7) : 1); o.metti(n, a.az, a.d, a.porte, a.dritto, vv, t); if (this.luce) this.segno(a, k, vv); }
    const l = m.lui; if (l) { const a = this.da(l.x, l.y), v = m.calmo > 0 ? 0 : (l.att > 0 ? 1.15 : .7) * (l.s === 'cerca' ? 1.2 : 1); o.metti(this.fiato, a.az, a.d, a.porte, a.dritto, v, t, .12); this.vicino = m.calmo > 0 ? 99 : a.d + a.porte * 1.5; if (this.vicino < 5 && !m.fine) { if (m.t > this.batte) { o.mio('cuore', { v: .75 - this.vicino * .11, stanza: 0, t }); this.batte = m.t + .5 + this.vicino * .13; } } }
    const P = (n, v) => n.g.gain.setTargetAtTime(v, t, .12); P(this.mio, i.f || i.aff > 0 || m.cmd.va ? 0 : 1); P(this.aff, i.f ? 0 : min(1, i.aff / 2) * .9); if (c.tempesta && m.t > this.tuona) { this.tuona = m.t + 22 + random() * 20; o.mio('tuono', { v: .8, lato: random() * 1.2 - .6, stanza: .2, t }); }
  }
  // direzione e distanza delle pareti attorno, per la risposta delle mani e dei passi
  attorno(n) { const m = this.m, i = m.io; return Array.from({ length: n }, (_, k) => { const a = k * 2 * PI / n; return [giro(a), muro(m.c, i.x, i.y, i.a + a)]; }); }
  evento(e, t) {
    const o = this.o, m = this.m, D = this.dopo, r = m.st >= 0 ? m.c.R[m.st] : m.c.R[0], ch = eco(r).chiaro; switch (e.t) {
      case 'passo': { const k = 'passo_' + e.mat, v = e.forte > 1 ? 1 : .62; o.mio(k, { v, lato: e.piede ? .22 : -.22, stanza: .42, alt: e.forte > 1 ? 1.06 : .98, t }); o.pareti(k, this.attorno(4), { v: v * .3, t, chiaro: ch, hrtf: 0 }); D.buzz?.(e.forte > 1 ? 14 : 7); break; }
      case 'batti': o.mio('batti', { v: 1, stanza: 1, t }); o.pareti('batti', this.attorno(8), { v: .8, t, chiaro: ch }); D.buzz?.([18, 30, 18]); break;
      case 'mano': o.colpo('mano_' + e.su, 0, .6, { v: 1, t }); D.buzz?.(e.su === 'aria' ? 5 : 16); break;
      case 'urto': o.colpo(e.su === 'muro' ? 'urto' : 'urto_mobile', 0, .5, { v: e.forte > 1 ? 1 : .55, t }); D.buzz?.(e.forte > 1 ? [40, 40, 40] : 30); break;
      case 'bastone': this.qui('bastone_' + e.mat, e.x, e.y, e.cerca ? 1.1 : 1, t); break;
      case 'apri': this.qui('porta', e.x, e.y, 1, t); break; case 'chiusa': this.qui('chiusa', e.x, e.y, 1, t); D.buzz?.([20, 60, 20]); break; case 'serratura': this.qui('serratura', e.x, e.y, 1, t); break;
      case 'campana': this.qui('campana', e.x, e.y, 1, t); D.buzz?.([8, 30, 8]); break; case 'togli': this.qui('campana', e.x, e.y, 1.1, t); break; case 'campanella': this.qui('campanella', e.x, e.y, 1.1, t); D.buzz?.([30, 200, 30, 200, 30]); break;
      case 'preso': o.colpo(e.o, 0, .7, { v: 1, t }); D.buzz?.([25, 40, 60]); break; case 'fatto': o.mio('fatto', { v: .9, stanza: .4, t: t + .55 }); D.buzz?.([30, 60, 90]); break; case 'vinta': o.mio('fatto', { v: 1, stanza: .5, t: t + .3 }); D.buzz?.([30, 60, 30, 60, 160]); break;
      case 'tocca': o.colpo(e.fa === 'spegni' ? 'vetri' : e.fa === 'accendi' ? 'serratura' : 'mano_mobile', 0, .7, { v: 1, t }); D.buzz?.(20); break; case 'manca': o.colpo('mano_mobile', 0, .7, { v: .8, t }); o.mio('quarto', { v: 1, stanza: 0, t: t + .25 }); D.buzz?.([12, 80, 12]); break;
      case 'orecchio': o.mio('mano_stipite', { v: .7, stanza: .1, t }); D.buzz?.(12); break; case 'trattieni': o.mio('inspira', { v: 1, stanza: 0, t }); D.buzz?.(10); break; case 'lascia': o.mio('espira', { v: 1, stanza: .1, t }); break; case 'rantolo': o.mio('rantolo', { v: 1, stanza: .5, t }); D.buzz?.([50, 50, 50]); break;
      case 'preda': o.mio('presa', { v: 1, stanza: .3, t }); D.buzz?.([10, 30, 20, 30, 40, 30, 80]); this.st = -1; break;
    } D[e.t]?.(e);
  }
}

