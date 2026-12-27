// Due timbri morbidi e ben distinti, fatti al momento: voce che canta, viola, organo, flauto. Un piccolo riverbero di chiesa.
import { audio } from '../../js/audio.js';
const hz = m => 440 * 2 ** ((m - 69) / 12);
// coppie di timbri: [voce scritta, canto dato]
export const COPPIE = { voce: ['canto', 'organo'], viola: ['viola', 'organo'], flauto: ['flauto', 'viola'], cori: ['canto', 'viola'] };
export class Coro {
  constructor(bus) { this.bus = bus; this.vivi = new Set(); this.t0 = 0; this.dur = 0; this.dalla = 0; }
  get x() { const x = audio.ctx; return x && x.state === 'running' ? x : null; }
  uscita() {
    const x = this.x; if (!x) return null; if (this.out && this.out.context === x) return this.out;
    const o = x.createGain(), secco = x.createGain(), bagn = x.createGain(), c = x.createConvolver(), n = Math.floor(x.sampleRate * 1.3), b = x.createBuffer(2, n, x.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { const e = (1 - i / n) ** 2.6; l += ((Math.random() * 2 - 1) - l) * (.55 - .4 * i / n); d[i] = l * e; } } c.buffer = b;
    o.gain.value = .9; secco.gain.value = .85; bagn.gain.value = .55; o.connect(secco); secco.connect(this.bus); o.connect(c); c.connect(bagn); bagn.connect(this.bus); this.out = o; this.nodi = [o, secco, bagn, c]; return o;
  }
  // una nota: timbro, altezza, inizio (secondi dell'audio), durata, volume, uscita
  nota(tipo, m, t, d, v, out) {
    const x = this.x; if (!x) return; const f = hz(m), g = x.createGain(), S = [], fine = t + d + .5, lascia = tipo === 'organo' ? .07 : .11, att = tipo === 'organo' ? .025 : tipo === 'flauto' ? .045 : .06; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(att, d * .4)); if (tipo !== 'organo') g.gain.setTargetAtTime(v * .82, t + att, .25); g.gain.setTargetAtTime(0, t + Math.max(att, d - .03), lascia); g.connect(out);
    const osc = (ty, k, vol, det, to) => { const o = x.createOscillator(), a = x.createGain(); o.type = ty; o.frequency.value = f * k; o.detune.value = det; a.gain.value = vol; o.connect(a); a.connect(to); o.start(t); o.stop(fine); S.push(o); return o; }, vib = (os, n, vel) => { if (d < .4) return; const l = x.createOscillator(), a = x.createGain(); l.frequency.value = vel; a.gain.setValueAtTime(0, t); a.gain.setValueAtTime(0, t + .18); a.gain.linearRampToValueAtTime(n, t + .6); l.connect(a); os.forEach(o => a.connect(o.detune)); l.start(t); l.stop(fine); S.push(l); };
    if (tipo === 'organo') { for (const [k, w] of [[1, .5], [2, .26], [3, .1], [4, .1], [6, .03]]) osc('sine', k, w, k * 1.2 - 2, g); }
    else if (tipo === 'viola') { const lp = x.createBiquadFilter(), pk = x.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.linearRampToValueAtTime(Math.min(3000, 1300 + f * 1.6), t + .14); pk.type = 'peaking'; pk.frequency.value = 480; pk.gain.value = 5; pk.Q.value = 1; lp.connect(pk); pk.connect(g); vib([osc('sawtooth', 1, .2, -4, lp), osc('sawtooth', 1, .2, 5, lp), osc('triangle', 1, .14, 0, lp)], 11, 5.1); }
    else if (tipo === 'flauto') { vib([osc('sine', 1, .62, 0, g), osc('triangle', 1, .12, 3, g), osc('sine', 2, .07, 0, g)], 8, 4.8); }
    else { // voce: due corde vocali appena scordate passano per le formanti di una «a» scura
      const s = x.createGain(), lp = x.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3300; for (const [ff, q, w] of [[Math.max(560, f * 1.02), 5, 1.15], [980, 7, .75], [2600, 9, .28]]) { const b = x.createBiquadFilter(), a = x.createGain(); b.type = 'bandpass'; b.frequency.value = ff; b.Q.value = q; a.gain.value = w; s.connect(b); b.connect(a); a.connect(lp); } const c = x.createGain(); c.gain.value = .16; s.connect(c); c.connect(lp); lp.connect(g); vib([osc('sawtooth', 1, .5, -5, s), osc('sawtooth', 1, .5, 6, s), osc('sine', 1, .55, 0, c)], 22, 5.4); }
    const q = { g, S, fine }; this.vivi.add(q); S[0].onended = () => { this.vivi.delete(q); try { g.disconnect(); } catch { /* già via */ } };
  }
  // esegue una lista [inizio, durata, nota, timbro, volume] in secondi; muto se l'audio non è acceso, ma il tempo scorre
  suona(L, dur) { this.ferma(); this.t0 = performance.now() + 90; this.dur = dur; const x = this.x, out = this.uscita(); if (!x) return; const p = this.p = x.createGain(); p.connect(out); const t0 = x.currentTime + .09; for (const [t, d, m, k, v] of L) this.nota(k, m, t0 + t, d, v, p); }
  // una nota subito, per chi trascina: la precedente tace
  tocca(L) { this.suona(L, .9); this.solo = 1; }
  // secondi trascorsi, oppure -1 se tace
  get pos() { if (!this.dur) return -1; const t = (performance.now() - this.t0) / 1000 - Math.min(.2, audio.latency || 0); if (t > this.dur + .15) { this.dur = 0; return -1; } return Math.max(0, t); }
  get attivo() { return this.pos >= 0 && !this.solo; }
  ferma() { this.solo = 0; this.dur = 0; const x = audio.ctx, p = this.p; this.p = null; if (!x || !p) return; try { p.gain.setTargetAtTime(0, x.currentTime, .025); } catch { /* spento */ } for (const q of this.vivi) for (const s of q.S) try { s.stop(x.currentTime + .15); } catch { /* finito */ } setTimeout(() => { try { p.disconnect(); } catch { /* già via */ } }, 260); }
  via() { this.ferma(); const x = audio.ctx; for (const q of this.vivi) for (const s of q.S) try { s.stop(x.currentTime); } catch { /* finito */ } this.vivi.clear(); for (const n of this.nodi || []) try { n.disconnect(); } catch { /* già via */ } this.out = null; this.nodi = null; }
}
// lista da suonare: due voci (events), secondi per battuta
const VOL = { canto: .56, viola: .5, organo: .26, flauto: .27 };
export function lista(cf, E, sec, timbri, chi = 'due', da = 0, a = cf.length) { const L = [], u = sec / 8, fin = (a - da) * sec; if (chi !== 'mia') for (let k = da; k < a; k++) L.push([(k - da) * sec, sec * (k === a - 1 ? .98 : .99), cf[k], timbri[1], VOL[timbri[1]]]); if (chi !== 'canto') for (const e of E) { const t = Math.max(e.t, da * 8), z = Math.min(e.t + e.d, a * 8); if (z > t) L.push([(t - da * 8) * u, (z - t) * u, e.p, timbri[0], VOL[timbri[0]]]); } return [L, fin]; }
export const vol = k => VOL[k];
