// La voce della recitazione: le registrazioni di ogni strofa in tre parti (parole e passi, treccia, campana). Se mancano, si cantano le vocali sui tre toni.
import * as S from './sandhi.js';
const FO = { a: [700, 1150], ā: [780, 1200], i: [310, 2150], ī: [290, 2300], u: [330, 850], ū: [310, 750], e: [430, 2000], o: [450, 850], ai: [620, 1700], au: [620, 950], 'r̥': [420, 1300], 'r̥̄': [420, 1300], 'l̥': [400, 1100] };
export const ALT = { g: -2, u: 0, p: 0, s: 1, k: 1 }, lunga = v => !['a', 'i', 'u', 'r̥', 'l̥'].includes(v);
const url = f => new URL('voci/' + f, import.meta.url);
export class Voce {
  constructor(g) { this.gi = g; this.att = []; this.M = null; this.B = {}; }
  get x() { return this.gi.A.ctx; }
  // grado 0: solo la prima parte, 1: anche la treccia, 2: tutto. Le altre strofe non restano in memoria
  async carica(id, grado) { try { const m = await (await fetch(url(id + '.json'))).json(), P = 'abc'.slice(0, grado + 1); const B = {}; for (const p of P) B[p] = await this.x.decodeAudioData(await (await fetch(url(id + p + '.ogg'))).arrayBuffer()); if (this.morta) return; this.B = B; this.M = m; } catch { this.M = null; } }
  basta() { for (const n of this.att) try { n.stop(); } catch { } this.att = []; }
  // un pezzo registrato: da e a sono posizioni nella fila; svelto cambia un po' la voce, per gli allievi. Torna i secondi, 0 se non c'è
  suona(k, da = 0, a = 99, poi = 0, svelto = 1) {
    const m = this.M?.[k], b = m && this.B[m[0]], x = this.x; if (!b || !x) return 0; const L = m[2], i = L[Math.min(da, L.length - 1)], f = a + 1 < L.length ? L[a + 1] : m[3], d = f - i; if (d < .02) return .01;
    const t = this.gi.ct + .03 + poi, s = x.createBufferSource(), g = x.createGain(), v = d / svelto; s.buffer = b; s.playbackRate.value = svelto; s.connect(g); g.connect(this.gi.bus); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .01); g.gain.setValueAtTime(1, t + Math.max(.011, v - .02)); g.gain.linearRampToValueAtTime(0, t + v); s.start(t, m[1] + i, d); this.att.push(s); return v;
  }
  // h: metà della strofa, u: posizioni vere, F: la frase; da, a: posizioni nella fila. Torna quanto dura in secondi
  dici(h, u, F, da = 0, a = 99, poi = 0, svelto = 1) {
    if (F.sc === 'pada') { let t = poi; u.forEach((w, n) => { if (n < da || n > a) return; t += (this.suona(h + ':' + w, 0, 99, t, svelto) || this.canta({ ...F, C: [F.C[n]] }, 0, 99, t)) + .16; }); return t; }
    const d = this.suona(h + ':' + (F.sc === 'tutta' ? 't' : u.join('.')), da, a, poi, svelto); return d ? d + poi : this.canta(F, da, a, poi) + poi;
  }
  canta(F, da, a, poi) { if (!this.x) return 0; const t0 = this.gi.ct + .04 + poi; let t = t0; for (const c of F.C) { if (c.k.at(-1) < da || c.k[0] > a) continue; for (let i = c.da; i <= c.a; i++) { const q = c.P[i]; if (S.vocale(q)) t = this.vocale(q.s, c.T.get(i), t); else if (q.s === 'ḥ') t += .08; } } return t - t0; }
  // solo i suoni con il loro tono, quando non c'è una registrazione
  mugola(q, poi = 0) { if (!this.x) return 0; const t0 = this.gi.ct + .04 + poi; let t = t0; for (const [s, k] of q) if (S.vocale({ s })) t = this.vocale(s, k, t); return t - t0; }
  vocale(v, tono, t) {
    const x = this.x, d = lunga(v) ? .42 : .22, f = 130.8 * 2 ** ((ALT[tono] ?? 0) / 12), o = x.createOscillator(), g = x.createGain(), f1 = x.createBiquadFilter(), f2 = x.createBiquadFilter(), m = x.createGain(); const [a, b] = FO[v] || FO.a;
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); f1.type = f2.type = 'bandpass'; f1.frequency.value = a; f1.Q.value = 6; f2.frequency.value = b; f2.Q.value = 9; m.gain.value = .5; o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(m); m.connect(g); g.connect(this.gi.bus);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.8, t + .035); g.gain.setValueAtTime(.8, t + d - .06); g.gain.linearRampToValueAtTime(0, t + d); o.start(t); o.stop(t + d + .02); this.att.push(o); return t + d;
  }
  tono(k) { this.basta(); this.vocale('a', k, this.gi.ct + .02); }
}
