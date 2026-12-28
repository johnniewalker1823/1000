// La musica: rada e scura, scritta per questo gioco. Ogni sogno ha una nota tenuta, un motivo di poche note e un battito lento.
// b: nota bassa, m: motivo (nota dal basso in semitoni, durata in passi; x = silenzio), v: voce, p: secondi per passo, h: battito (ogni quanti passi, strumento)
const TEMI = {
  stanza: { b: 38, v: 'campane', p: .62, m: '24.3 x.2 19.2 x.5 20.3 x.3 17.4 x.8' }, corsia: { b: 36, v: 'chip2', p: .36, m: '24.2 27.1 x.3 26.2 x.4 19.4 x.4 24.1 23.1 x.2 20.5 x.6', h: [8, 'kick'] },
  cappotti: { b: 33, v: 'marimba', p: .42, m: '24.1 x.5 25.1 x.3 31.1 x.6 24.1 30.1 x.8', h: [12, 'legno'] }, cassettone: { b: 40, v: 'clav', p: .27, m: '12.1 15.1 19.1 x.1 18.1 x.3 12.1 15.1 20.1 x.1 19.1 x.7', h: [8, 'tamburo'] },
  tavola: { b: 41, v: 'epiano', p: .4, m: '24.2 23.1 24.3 x.2 19.2 20.4 x.4 15.2 14.1 15.3 x.6' }, telefono: { b: 34, v: 'chip2', p: .4, m: '27.1 x.2 27.1 x.5 26.3 x.4 22.4 x.7', h: [16, 'kick'] },
  tetti: { b: 38, v: 'flauto', p: .5, m: '19.4 24.3 26.2 27.6 x.3 26.2 24.3 20.6 x.7' }, stiro: { b: 31, v: 'clav', p: .31, m: '12.1 x.3 12.1 13.1 x.5 12.1 x.3 18.2 x.6', h: [4, 'kick'] },
  biblioteca: { b: 36, v: 'marimba', p: .3, m: '24.1 26.1 27.1 31.1 x.4 30.1 27.1 x.6 24.1 26.1 29.1 x.9' }, attesa: { b: 33, v: 'epiano', p: .6, m: '19.3 24.2 28.4 x.3 26.3 21.5 x.6' },
  galleria: { b: 37, v: 'archi', p: .55, m: '12.6 13.6 x.4 12.4 18.8 x.6' }, salotto: { b: 36, v: 'chip2', p: .2, m: '12.1 x.1 12.1 x.1 15.1 x.1 12.1 x.1 18.1 x.1 17.1 x.1 15.1 x.9', h: [4, 'hat'] },
  sartoria: { b: 40, v: 'clav', p: .23, m: '12.1 12.1 x.1 15.1 x.2 12.1 x.1 20.1 19.1 x.2 15.1 x.3', h: [4, 'rim'] }, orologio: { b: 38, v: 'marimba', p: .32, m: '24.1 x.3 19.1 x.3 20.1 x.3 15.1 x.3 24.1 x.3 27.1 x.3 26.1 x.7', h: [8, 'legno'] },
  passaggio: { b: 35, v: 'flauto', p: .6, m: '24.3 x.9 23.4 x.14' }, mezzogiorno: { b: 41, v: 'archi', p: .58, m: '19.6 x.6 18.5 x.11' }, giostra: { b: 38, v: 'campane', p: .24, m: '24.1 28.1 31.1 28.1 24.1 27.1 31.1 x.5 23.1 27.1 30.1 x.9', h: [6, 'legno'] }, giardino: { b: 43, v: 'clav', p: .3, m: '24.1 26.1 28.1 x.1 31.1 x.3 24.1 26.1 27.1 x.13' },
  natura: { b: 36, v: 'epiano', p: .46, m: '24.2 x.4 28.2 x.4 26.4 x.12' }, spiaggia: { b: 34, v: 'flauto', p: .44, m: '24.2 x.3 31.2 x.7 24.2 x.3 30.2 x.11', h: [16, 'kick'] },
  neve: { b: 43, v: 'campane', p: .48, m: '24.2 31.2 30.2 x.4 24.2 27.2 26.3 x.7' }, persiane: { b: 36, v: 'archi', p: .5, m: '12.4 19.4 21.4 24.6 x.2 23.4 19.8 x.4', h: [16, 'tamburo'] },
};
const leggi = new Map(Object.entries(TEMI).map(([k, t]) => { let n = 0; const N = t.m.split(' ').map(s => { const [a, d] = s.split('.'), o = { a: a === 'x' ? null : +a, da: n, d: +d }; n += o.d; return o; }); return [k, { ...t, N, L: n }]; }));
export class Banda {
  constructor(A, on) { this.A = A; this.on = on; this.k = null; this.bus = null; }
  vai(k) { if (this.k === k) return; this.k = k; this.zitta(); if (!this.on || !leggi.has(k)) return; this.T = leggi.get(k); this.bus = this.A.bus(.42); this.t = null; this.i = 0; }
  // da chiamare a ogni fotogramma: prepara soltanto i prossimi decimi di secondo
  suona() {
    if (!this.bus) return; const { T } = this, ora = this.A.ora; if (this.t === null || this.t < ora - 1) this.t = ora + .4; while (this.t < ora + .3) { const i = this.i % T.L, g = floor(this.i / T.L), P = (n, m, d, v) => this.A.play(n, m, this.t, d, v, this.bus);
      if (i % 16 === 0) { const c = [0, 0, -2, 1][floor(this.i / 32) % 4]; P('pad', T.b + c, T.p * 15, .75); P('pad', T.b + c + 7, T.p * 15, .4); P('tri', T.b + c - (T.b > 36 ? 12 : 0), T.p * 6, .28); } const n = T.N.find(n => n.da === i && n.a !== null); if (n && g % 3 !== 2) P(T.v, T.b + n.a + (g % 4 === 3 ? -2 : 0), n.d * T.p * .9, .5); if (T.h && this.i % T.h[0] === 0) P(T.h[1], 0, .1, .3); this.i++; this.t += T.p; }
  }
  zitta() { this.bus?.disconnect(); this.bus = null; }
  via() { this.zitta(); this.k = null; }
}
const { floor } = Math;
