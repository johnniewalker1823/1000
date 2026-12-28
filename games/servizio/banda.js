// La musica: un tema per l'albergo e uno per ogni stanza, tutti di quattro battute, alla stessa velocità e nella stessa famiglia di tonalità.
// Un solo contatore di sedicesimi non si ferma mai: cambiando stanza cambia soltanto quale tema si legge, dal movimento dopo e dallo stesso punto della battuta. Perciò non c'è mai un salto.
// Tre voci come su quel chip: basso a ottave a dente di sega, canto a onda quadra (larga o stretta secondo la stanza, con un filo di vibrato), arpeggio rapidissimo al posto degli accordi. Nessuna batteria.
export const BPM = 126, PASSO = 60 / BPM / 4;
const NO = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const AC = { A: [45, 0, 3, 7], C: [48, 0, 4, 7], D: [50, 0, 3, 7], E: [40, 0, 4, 7], e: [40, 0, 3, 7], F: [41, 0, 4, 7], G: [43, 0, 4, 7], B: [46, 0, 4, 7] }; // accordi: nota bassa e intervalli (E maggiore, e minore, B = si bemolle)
// basso: che cosa suona in ognuno degli otto ottavi di battuta (0 fondamentale, 8 ottava, 5 quinta, . pausa)
const BASSI = { ottave: '08080808', molla: '0.080.08', passo: '0.5.8.5.', corsa: '00800080', sincope: '0..80.8.', marcia: '0.8.0.88', gira: '05850585' };
// b: accordi di mezza battuta; m: note con la durata in sedicesimi (r = pausa)
export const TEMI = {
  albergo: { b: 'AAFFDDEE', p: 'ottave', v: 'chip', m: 'a4.3 c5.1 e5.2 c5.2 d5.2 e5.2 c5.4 a4.3 c5.1 f5.2 e5.2 c5.6 r.2 d5.3 f5.1 a5.2 f5.2 e5.2 d5.2 f5.4 e5.2 b4.2 e5.2 g#5.2 b5.4 r.4' },
  palloncini: { b: 'CCaaFFGG', p: 'molla', v: 'flauto', m: 'g4.2 c5.2 e5.4 d5.2 c5.2 g5.4 e5.2 c5.2 a4.4 b4.2 c5.2 e5.4 f5.2 e5.2 d5.4 c5.2 a4.2 f5.4 d5.2 e5.2 d5.2 b4.2 g4.4 r.4' },
  pollaio: { b: 'CGCGFCGC', p: 'passo', v: 'marimba', m: 'e5.1 r.1 e5.1 r.1 g5.2 e5.1 d5.1 b4.2 d5.2 g5.2 r.2 e5.1 r.1 e5.1 r.1 c5.2 e5.1 g5.1 b5.2 a5.1 g5.1 d5.2 r.2 a5.2 f5.1 a5.1 c5.2 f5.2 g5.2 e5.1 c5.1 e5.4 d5.2 g5.1 f5.1 d5.2 b4.2 c5.2 g4.2 c5.4' },
  strada: { b: 'DDCCBBAA', p: 'corsa', v: 'chip', m: 'd5.2 a5.2 r.2 a5.2 f5.2 d5.2 f5.2 a5.2 g5.2 e5.2 r.2 e5.2 c5.4 e5.4 f5.2 d5.2 r.2 d5.2 a#4.2 d5.2 f5.4 e5.3 f5.1 e5.2 c5.2 a4.4 c5.4' },
  invasori: { b: 'AAAAGGFE', p: 'marcia', v: 'synth', m: 'a4.2 r.2 a4.2 c5.2 b4.2 r.2 e4.4 a4.2 r.2 c5.2 e5.2 d5.2 c5.2 b4.4 g4.2 r.2 g4.2 b4.2 d5.2 r.2 b4.4 f4.2 a4.2 c5.4 b4.2 g#4.2 e4.4' },
  dischi: { b: 'FFGGAAAA', p: 'sincope', v: 'melodica', m: 'c5.6 a4.2 f5.4 e5.4 d5.6 b4.2 g5.4 f5.4 e5.6 c5.2 a5.8 g5.3 e5.3 c5.2 e5.4 r.4' },
  soccorso: { b: 'DDAADDEA', p: 'gira', v: 'organ', m: 'f4.4 a4.2 d5.2 e5.2 d5.2 a4.4 e4.4 a4.2 c5.2 d5.2 c5.2 e5.4 f5.4 e5.2 d5.2 a4.2 d5.2 f5.4 e5.2 d5.2 b4.2 g#4.2 a4.6 r.2' },
  cuscino: { b: 'CCGGFFCC', p: 'molla', v: 'epiano', m: 'e5.3 g5.3 c5.2 e5.4 d5.4 d5.3 g5.3 b4.2 d5.6 r.2 c5.3 f5.3 a4.2 c5.4 a5.4 g5.3 e5.3 d5.2 c5.6 r.2' },
  polvere: { b: 'FFCCGGAA', p: 'corsa', v: 'chip', m: 'a4.1 c5.1 f5.2 a4.1 c5.1 f5.2 e5.2 f5.2 c5.4 g4.1 c5.1 e5.2 g4.1 c5.1 e5.2 d5.2 e5.2 g5.4 b4.1 d5.1 g5.2 b4.1 d5.1 g5.2 f5.2 d5.2 b4.4 c5.1 e5.1 a5.2 g5.2 e5.2 c5.4 a4.4' },
  colli: { b: 'CCFFCCGG', p: 'passo', v: 'corno', m: 'c5.4 g4.2 c5.2 e5.4 g5.4 a5.6 f5.2 c5.8 e5.4 c5.2 e5.2 g5.4 c6.4 b5.6 g5.2 d5.4 r.4' },
  ossi: { b: 'eeeeAABB', p: 'sincope', v: 'clav', m: 'e5.2 r.1 e5.1 g5.2 r.2 b4.2 e5.2 r.4 e5.2 r.1 g5.1 b5.2 r.2 a5.2 g5.2 e5.4 a5.2 r.1 a5.1 e5.2 r.2 c5.2 e5.2 r.4 f5.2 r.1 f5.1 d5.2 r.2 a#4.4 b4.4' },
  forchette: { b: 'GGCCDDGG', p: 'passo', v: 'marimba', m: 'd5.2 b4.1 g4.1 b4.2 d5.2 g5.3 f5.1 d5.4 e5.2 c5.1 g4.1 c5.2 e5.2 g5.3 e5.1 c5.4 f5.2 d5.1 a4.1 d5.2 f5.2 a5.3 g5.1 f5.4 g5.2 d5.2 b4.2 a4.2 g4.4 r.4' },
  muretto: { b: 'AAeeFFee', p: 'gira', v: 'clav', m: 'a4.2 b4.2 c5.2 a4.2 e5.4 c5.4 b4.2 c5.2 d5.2 b4.2 g4.8 a4.2 c5.2 f5.2 c5.2 a5.4 f5.4 g5.2 e5.2 d5.2 b4.2 e5.6 r.2' },
  wafer: { b: 'CCDDFFGG', p: 'corsa', v: 'synth', m: 'g5.1 e5.1 c5.2 g5.1 e5.1 c5.2 e5.4 g5.4 a5.1 f5.1 d5.2 a5.1 f5.1 d5.2 f5.4 a5.4 c6.1 a5.1 f5.2 c6.1 a5.1 f5.2 a5.2 g5.2 f5.4 d5.2 g5.2 b5.2 a5.2 g5.4 r.4' },
  mattoni: { b: 'AAGGFFEE', p: 'marcia', v: 'chip', m: 'e5.2 a5.2 e5.2 c5.2 e5.2 d5.2 c5.4 d5.2 g5.2 d5.2 b4.2 d5.2 c5.2 b4.4 c5.2 f5.2 c5.2 a4.2 c5.2 b4.2 a4.4 b4.2 e5.2 g#4.2 b4.2 e5.4 r.4' },
  bancone: { b: 'DDGGCCAA', p: 'passo', v: 'epiano', m: 'a4.3 d5.1 f5.4 e5.3 d5.1 a4.4 b4.3 d5.1 g5.4 f5.3 d5.1 b4.4 g4.3 c5.1 e5.4 d5.3 c5.1 g4.4 c5.3 e5.1 a5.2 g5.2 e5.4 r.4' },
  letto: { b: 'FFeeDDeA', p: 'molla', v: 'campane', m: 'c5.6 a4.2 e5.8 b4.6 g4.2 d5.8 a4.6 f4.2 c5.4 d5.4 b4.4 g4.4 a4.8' },
  scope: { b: 'AAAADDEE', p: 'molla', v: 'tri', m: 'a4.1 r.3 c5.1 r.3 b4.1 r.1 a4.1 r.5 e4.1 r.3 a4.1 r.3 g4.1 r.1 e4.1 r.5 d5.1 r.3 f5.1 r.3 e5.1 r.1 d5.1 r.5 b4.1 r.3 g#4.1 r.3 e4.4 r.4' },
  bagno: { b: 'CCFFGGCC', p: 'sincope', v: 'marimba', m: 'c5.2 d5.1 e5.1 g5.4 e5.4 r.4 f5.2 e5.1 f5.1 a5.4 f5.4 r.4 g5.2 f5.1 d5.1 b4.4 d5.4 r.4 e5.2 d5.1 b4.1 c5.8 r.4' },
  chiavi: { b: 'FFGGCCAA', p: 'passo', v: 'epiano', m: 'a4.4 c5.4 f5.6 e5.2 d5.4 b4.4 g5.6 f5.2 e5.4 c5.4 g4.6 c5.2 e5.4 d5.2 c5.2 a4.8' },
};
for (const T of Object.values(TEMI)) { T.S = Array(64).fill(null); let n = 0; for (const q of T.m.split(' ')) { const [, a, d, o, l] = /^([a-gr])(#?)(\d?)\.(\d+)$/.exec(q); if (a !== 'r') T.S[n] = [NO[a] + (d ? 1 : 0) + 12 * (+o + 1), +l]; n += +l; } T.lungo = n; }
// le note di un sedicesimo: [strumento, nota, durata in passi, forza]
export function passo16(k, n) {
  const T = TEMI[k], q = n % 64, A = AC[T.b[q >> 3]] || AC[T.b[q >> 3].toUpperCase()], L = []; if (q % 2 === 0) { const c = BASSI[T.p][(q % 16) / 2]; if (c !== '.') L.push(['basso', A[0] + (c === '8' ? 12 : c === '5' ? 7 : 0), 1.7, .5]); } if (T.S[q]) L.push([T.v, T.S[q][0], T.S[q][1] * .9, VOL[T.v]]);
  if (ARPA[T.p].includes(q % 16)) L.push(['arpa', A[0] + 24, 1.8, .3, [A[1], A[2], A[3]]]); return L;
}
const VOL = { chip: .62, synth: .55, flauto: .6, marimba: .6, melodica: .6, organ: .55, epiano: .6, corno: .58, clav: .55, campane: .6, tri: .5 };
// dove cade l'arpeggio nella battuta, secondo il passo del basso
const ARPA = { ottave: [2, 6, 10, 14], molla: [4, 12], passo: [2, 6, 10, 14], corsa: [4, 12], sincope: [2, 8, 14], marcia: [4, 6, 12, 14], gira: [0, 8] };
// larghezza dell'onda quadra: mezza è piena e morbida, un ottavo è nasale
const LARGA = { chip: .5, synth: .25, flauto: .5, marimba: .125, melodica: .33, organ: .4, epiano: .3, corno: .45, clav: .15, campane: .125, tri: .5 }, SECCA = new Set(['marimba', 'clav', 'tri']);
const HZ = m => 440 * 2 ** ((m - 69) / 12), ONDE = new WeakMap();
const onda = (c, w) => { let o = ONDE.get(c); if (!o) ONDE.set(c, o = {}); if (!o[w]) { const N = 24, a = new Float32Array(N), b = new Float32Array(N); for (let n = 1; n < N; n++) a[n] = 2 / (n * Math.PI) * Math.sin(Math.PI * n * w); o[w] = c.createPeriodicWave(a, b); } return o[w]; };
export function voce(c, dest, [k, m, , v, acc], t, d) {
  const o = c.createOscillator(), g = c.createGain(), f = o.frequency; if (k === 'basso') { o.type = 'sawtooth'; f.setValueAtTime(HZ(m), t); } else if (k === 'arpa') { o.setPeriodicWave(onda(c, .5)); for (let n = 0, x = t; x < t + d; n++, x += .02) f.setValueAtTime(HZ(m + acc[n % 3]), x); } else { o.setPeriodicWave(onda(c, LARGA[k] ?? .5)); f.setValueAtTime(HZ(m), t); if (d > .22) for (let x = t + .16, n = 0; x < t + d; x += .035, n++) f.setValueAtTime(HZ(m + .16 * [0, 1, 0, -1][n % 4]), x); }
  const a = v * (k === 'basso' ? .17 : k === 'arpa' ? .13 : .2), e = SECCA.has(k) ? Math.min(d, .16) : d; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .004); g.gain.linearRampToValueAtTime(a * .62, t + Math.min(.06, e * .5)); g.gain.setValueAtTime(a * .62, t + Math.max(.06, e * .8)); g.gain.linearRampToValueAtTime(0, t + e + .012); o.connect(g); g.connect(dest); o.start(t); o.stop(t + e + .03);
}

export class Banda {
  constructor(A, accesa) { this.A = A; this.on = accesa; this.k = this.poi = null; this.n = 0; this.t = 0; this.bus = accesa ? A.bus(.8) : null; }
  vai(k) { this.poi = k; this.k ??= k; }
  battito() { return this.on ? ((this.A.ora - this.t) / PASSO + this.n) / 4 : 0; }
  suona() { if (!this.on || !this.k) return; const ora = this.A.ora; if (this.t < ora - .3) this.t = ora + .06; for (let g = 0; this.t < ora + .16 && g < 6; g++) { if (this.n % 4 === 0) this.k = this.poi; for (const q of passo16(this.k, this.n)) voce(this.A.ctx, this.bus, q, this.t, q[2] * PASSO); this.n++; this.t += PASSO; } }
  piano(v) { try { this.bus?.gain.setTargetAtTime(v, this.A.ctx.currentTime, .08); } catch { } }
  via() { this.on = false; try { this.bus?.disconnect(); } catch { } this.bus = null; }
}
