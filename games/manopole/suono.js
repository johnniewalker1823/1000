// Il sintetizzatore: le manopole con i loro scatti, le frasi da suonare, e il suono vero fatto con WebAudio (va bene anche un OfflineAudioContext).
// Un suono è un oggetto { manopola: numero dello scatto }. Niente pagina qui dentro.
import { livello } from './modello.js';
const { sin, PI, max, min, exp } = Math, it = x => String(Math.round(x * 100) / 100).replace('.', ',');
export const hz = f => f >= 1000 ? `${it(Math.round(f / 100) / 10)} kHz` : `${Math.round(f)} Hz`, ms = t => t >= 1 ? `${it(t)} s` : `${Math.round(t * 1000)} ms`, pc = x => `${Math.round(x * 100)}%`;
const semi = { '-12': 'Ottava sotto', 0: 'Stessa nota', 3: 'Terza minore', 4: 'Terza maggiore', 5: 'Quarta', 7: 'Quinta', 12: 'Ottava sopra', 19: 'Ottava e quinta', 24: 'Due ottave' };
// moduli dello strumento, nell'ordine in cui il suono li attraversa
export const MODULI = { onda: ['Onde', '#ffc233'], mix: ['Miscela', '#ff9a3c'], filtro: ['Filtro', '#5fe0b0'], fenv: ['Moto filtro', '#7fd0a0'], amp: ['Volume', '#ff7a5f'], lfo: ['Ondeggio', '#b79cf0'], tono: ['Tono', '#ff8fb8'], fm: ['FM', '#e8d27a'], spazio: ['Spazio', '#6cc4ff'] };
// V = valore di ogni scatto · da = livello in cui si incontra · su/giu = che cosa si sente alzando o abbassando
export const P = {
  taglio: { n: 'Taglio', m: 'filtro', da: 1, V: [125, 180, 250, 355, 500, 710, 1000, 1400, 2000, 2800, 4000, 5600, 8000, 16000], f: v => v > 15000 ? 'Aperto' : hz(v), che: 'Il filtro lascia passare ciò che sta sotto il taglio e toglie il resto.', su: 'passano più armoniche: il suono è più chiaro', giu: 'passano meno armoniche: il suono è più scuro e ovattato' },
  onda: { n: 'Onda', m: 'onda', da: 1, sc: 1, V: ['sine', 'tri', 'saw', 'pulse'], f: v => ({ sine: 'Sinusoide', tri: 'Triangolo', saw: 'Sega', pulse: 'Quadra' })[v], che: 'La forma dell’onda decide quali armoniche ci sono: è la materia prima del suono.', cosa: ['la sinusoide è una nota sola, liscia, senza armoniche', 'il triangolo ha poche armoniche deboli: dolce, come un flauto', 'la sega ha tutte le armoniche: piena e ronzante, come archi e ottoni', 'la quadra ha solo le armoniche dispari: vuota e nasale, come un clarinetto'] },
  a: { n: 'Attacco', m: 'amp', da: 2, V: [.004, .015, .035, .09, .22, .5, 1.1], f: ms, che: 'Quanto ci mette il suono ad arrivare al volume pieno.', su: 'il suono entra piano, come un arco o un soffio', giu: 'il suono parte più secco, come un colpo o una corda pizzicata' },
  r: { n: 'Rilascio', m: 'amp', da: 4, V: [.03, .1, .25, .6, 1.3, 2.8], f: ms, che: 'Quanto il suono resta nell’aria dopo che si lascia il tasto.', su: 'la nota lascia una coda più lunga', giu: 'la nota si ferma prima, quando si lascia il tasto' },
  larg: { n: 'Larghezza', m: 'onda', da: 5, V: [.5, .38, .28, .2, .13, .08, .045], f: pc, che: 'Quanto a lungo l’onda quadra resta alta in ogni giro. Conta solo con la quadra.', su: 'l’impulso è più stretto: suono sottile, nasale, pungente', giu: 'l’impulso è più largo: suono più pieno e rotondo' },
  s: { n: 'Tenuta', m: 'amp', da: 7, V: [0, .12, .28, .55, 1], f: pc, che: 'Il volume che resta finché si tiene il tasto, dopo il decadimento.', su: 'la nota resta forte finché la si tiene, come un organo', giu: 'la nota si abbassa di più mentre la si tiene, come una corda' },
  d: { n: 'Decadimento', m: 'amp', da: 8, V: [.05, .12, .28, .6, 1.4, 3], f: ms, che: 'Quanto ci mette il volume a scendere, dal colpo iniziale fino alla tenuta.', su: 'il volume cala lentamente: la nota è più lunga', giu: 'il volume cala più in fretta: la nota è più breve' },
  ris: { n: 'Risonanza', m: 'filtro', da: 9, V: [0, 5, 10, 15, 20, 24], f: v => v ? '+' + v + ' dB' : 'Zero', che: 'Gonfia le frequenze proprio attorno al taglio.', su: 'attorno al taglio il fischio è più forte, quasi una vocale', giu: 'il filtro è più liscio, fischia meno' },
  rum: { n: 'Rumore', m: 'mix', da: 11, V: [0, .1, .22, .5, 1, 2.2], f: v => v ? pc(v / 2.2) : 'Zero', che: 'Un soffio con tutte le frequenze insieme: aria, vento, piatti.', su: 'c’è più soffio, più aria', giu: 'c’è meno soffio: la nota è più pulita' },
  sub: { n: 'Sotto', m: 'mix', da: 12, V: [0, .25, .5, 1, 2], f: v => v ? pc(v / 2) : 'Zero', che: 'Un’onda quadra un’ottava sotto la nota, per dare peso.', su: 'c’è più peso in basso, il suono è più grosso', giu: 'c’è meno peso in basso: il suono è più leggero' },
  vol2: { n: 'Volume onda 2', m: 'mix', da: 14, V: [0, .15, .35, .65, 1], f: pc, che: 'Quanta seconda onda si aggiunge alla prima.', su: 'la seconda onda si sente di più', giu: 'la seconda onda si sente di meno' },
  int2: { n: 'Distanza onda 2', m: 'onda', da: 15, sc: 1, V: [-12, 0, 3, 4, 5, 7, 12, 19, 24], f: v => semi[v], che: 'A quale distanza suona la seconda onda rispetto alla prima.', su: 'la seconda onda suona più in alto', giu: 'la seconda onda suona più in basso' },
  scord: { n: 'Scordatura', m: 'onda', da: 16, V: [0, 5, 11, 22, 45], f: v => v ? v + ' cent' : 'Zero', che: 'Stona appena la seconda onda: le due si rincorrono e il suono si muove.', su: 'le due onde battono più in fretta: suono largo, corale', giu: 'le due onde battono più piano: suono più fermo' },
  fq: { n: 'Quanto si muove', m: 'fenv', da: 18, V: [-2, -1, 0, 1, 2, 3, 4, 5], f: v => v ? `${v > 0 ? '+' : '−'}${Math.abs(v)} ottav${Math.abs(v) === 1 ? 'a' : 'e'}` : 'Fermo', che: 'A ogni nota il taglio salta di queste ottave e poi torna al suo posto.', su: 'il filtro si apre di più a ogni nota: attacco più brillante', giu: 'il filtro si muove meno: attacco più scuro' },
  fd: { n: 'Ritorno filtro', m: 'fenv', da: 19, V: [.05, .13, .32, .8, 2], f: ms, che: 'Quanto ci mette il taglio a tornare al suo posto.', su: 'il filtro si richiude con calma: si sente il suono che scurisce', giu: 'il filtro si richiude prima: resta più uno schiocco' },
  lfop: { n: 'Quanto ondeggia', m: 'lfo', da: 21, V: [0, 1, 2, 3, 4], f: v => ['Zero', 'Poco', 'Medio', 'Molto', 'Tutto'][v], che: 'Un’onda lentissima muove da sola un’altra manopola. Questa dice di quanto.', su: 'l’ondeggio è più largo', giu: 'l’ondeggio è più piccolo' },
  lfov: { n: 'Velocità ondeggio', m: 'lfo', da: 22, V: [.12, .3, .8, 1.8, 3.6, 6, 10], f: v => it(v) + ' al secondo', che: 'Quanti ondeggi al secondo.', su: 'l’ondeggio è più veloce', giu: 'l’ondeggio è più lento' },
  lfod: { n: 'Che cosa ondeggia', m: 'lfo', da: 23, sc: 1, V: ['tono', 'volume', 'filtro'], f: v => ({ tono: 'Il tono', volume: 'Il volume', filtro: 'Il filtro' })[v], che: 'Il tono dà il vibrato, il volume il tremolo, il filtro un «ua-ua».', cosa: ['ondeggia l’altezza della nota: è un vibrato', 'ondeggia il volume: è un tremolo', 'ondeggia il taglio del filtro: il suono fa «ua-ua»'] },
  tipo: { n: 'Tipo di filtro', m: 'filtro', da: 25, sc: 1, V: ['lowpass', 'bandpass', 'highpass'], f: v => ({ lowpass: 'Passa basso', bandpass: 'Passa banda', highpass: 'Passa alto' })[v], che: 'Che cosa resta: ciò che sta sotto il taglio, attorno, oppure sopra.', cosa: ['restano le frequenze sotto il taglio: suono rotondo', 'resta solo una striscia attorno al taglio: suono da telefono', 'restano le frequenze sopra il taglio: suono sottile, senza corpo'] },
  fa: { n: 'Salita filtro', m: 'fenv', da: 27, V: [.002, .04, .12, .35, 1], f: ms, che: 'Quanto ci mette il taglio ad arrivare in cima al suo salto.', su: 'il filtro si apre piano: «uà», come un ottone', giu: 'il filtro si apre prima: attacco più netto' },
  port: { n: 'Scivolo', m: 'tono', da: 29, V: [0, .05, .12, .28, .6], f: v => v ? ms(v) : 'Zero', che: 'Il portamento: la nota parte da quella di prima e scivola fino alla sua.', su: 'le note scivolano una nell’altra con calma', giu: 'le note scivolano meno: ognuna arriva subito alla sua altezza' },
  pe: { n: 'Caduta di tono', m: 'tono', da: 31, V: [0, 7, 14, 24, 36, 48], f: v => v ? v + ' semitoni' : 'Zero', che: 'La nota parte più in alto e cade al suo posto: è il cuore di ogni cassa.', su: 'la nota cade da più in alto: colpo più schioccante', giu: 'la nota cade da meno in alto: colpo più morbido' },
  pet: { n: 'Durata caduta', m: 'tono', da: 32, V: [.02, .06, .16, .45, 1.2], f: ms, che: 'Quanto dura la caduta di tono.', su: 'la caduta si sente come uno scivolo verso il basso', giu: 'la caduta è più breve: sembra un colpetto' },
  eco: { n: 'Eco', m: 'spazio', da: 35, V: [0, .15, .32, .55, .8], f: v => v ? pc(v) : 'Zero', che: 'Il suono torna indietro, più volte, sempre più piano.', su: 'le ripetizioni sono più forti', giu: 'le ripetizioni sono più deboli' },
  ecot: { n: 'Tempo eco', m: 'spazio', da: 36, V: [.08, .15, .27, .46], f: ms, che: 'Quanto passa fra una ripetizione e la seguente.', su: 'le ripetizioni sono più distanti', giu: 'le ripetizioni sono fitte' },
  riv: { n: 'Riverbero', m: 'spazio', da: 38, V: [0, .16, .4, .9], f: v => ['Zero', 'Stanza', 'Sala', 'Cattedrale'][[0, .16, .4, .9].indexOf(v)], che: 'La stanza attorno al suono: una nuvola di echi fitti.', su: 'lo spazio attorno è più grande', giu: 'il suono è più vicino e asciutto' },
  onda2: { n: 'Onda 2', m: 'onda', da: 40, sc: 1, V: ['sine', 'tri', 'saw', 'pulse'], f: v => ({ sine: 'Sinusoide', tri: 'Triangolo', saw: 'Sega', pulse: 'Quadra' })[v], che: 'La forma della seconda onda.', cosa: ['la seconda onda è una sinusoide: aggiunge una nota liscia', 'la seconda onda è un triangolo: aggiunge poco e dolce', 'la seconda onda è una sega: aggiunge ronzio e tutte le armoniche', 'la seconda onda è una quadra: aggiunge solo armoniche dispari'] },
  fm: { n: 'Quanta FM', m: 'fm', da: 43, V: [0, .5, 1.2, 2.5, 4.5, 8], f: v => v ? it(v) : 'Zero', che: 'Un’altra onda scuote la prima così in fretta che nascono frequenze nuove.', su: 'nascono più frequenze: suono metallico', giu: 'nascono meno frequenze: suono più semplice' },
  fmr: { n: 'Rapporto FM', m: 'fm', da: 45, sc: 1, V: [.5, 1, 1.41, 2, 3, 3.5, 5, 7], f: v => '× ' + it(v), che: 'Quante volte più veloce della nota va l’onda che la scuote. Intero: suono di strumento. Con la virgola: campana.', su: 'le frequenze nuove stanno più in alto', giu: 'le frequenze nuove stanno più vicine alla nota' },
  fmd: { n: 'Durata FM', m: 'fm', da: 47, V: [.05, .15, .4, 1.1, 3], f: ms, che: 'Quanto resta il metallo prima che la nota torni liscia.', su: 'il metallo resta a lungo', giu: 'il metallo si sente solo nel colpo iniziale' },
};
export const IDS = Object.keys(P), ZERO = { taglio: 13, onda: 2, a: 0, r: 0, larg: 0, s: 4, d: 2, ris: 0, rum: 0, sub: 0, vol2: 0, int2: 1, scord: 0, fq: 2, fd: 2, lfop: 0, lfov: 4, lfod: 0, tipo: 0, fa: 0, port: 0, pe: 0, pet: 1, eco: 0, ecot: 2, riv: 0, onda2: 2, fm: 0, fmr: 3, fmd: 2 };
export const valori = p => { const o = {}; for (const k of IDS) o[k] = P[k].V[p[k] ?? ZERO[k]]; return o; }, scritto = (k, i) => P[k].f(P[k].V[i]);
// una manopola che in questo momento non cambia niente (la larghezza senza quadra, la velocità di un ondeggio a zero…)
export const spenta = (p, k) => { const v = valori(p); return k === 'larg' ? !(v.onda === 'pulse' || v.onda2 === 'pulse' && v.vol2) : k === 'int2' || k === 'scord' || k === 'onda2' ? !v.vol2 : k === 'd' ? v.s === 1 : k === 'fd' || k === 'fa' ? !v.fq : k === 'lfov' || k === 'lfod' ? !v.lfop : k === 'pet' ? !v.pe : k === 'ecot' ? !v.eco : k === 'fmr' || k === 'fmd' ? !v.fm : false; };
// quanto muove ogni ondeggio: centesimi di semitono, parte di volume, ottave di filtro
export const LFO = { tono: [0, 18, 45, 120, 500], volume: [0, .3, .55, .8, 1], filtro: [0, .5, 1, 1.8, 3] };

// ---- le forme del tempo, uguali per il suono e per i calcoli
// ampiezza al secondo t di una nota lunga dur
export function tieni(v, t) { return t < 0 ? 0 : t < v.a ? t / v.a : v.s + (1 - v.s) * exp(-(t - v.a) / (v.d / 3)); }
export const ampiezza = (v, t, dur) => t <= dur ? tieni(v, t) : tieni(v, dur) * exp(-(t - dur) / (v.r / 3.5));
export const motoFiltro = (v, t) => t < v.fa ? t / v.fa : exp(-(t - v.fa) / (v.fd / 3));
export const caduta = (v, t) => v.pe * exp(-t / (v.pet / 3));
export const calofm = (v, t) => .12 + .88 * exp(-t / (v.fmd / 2.5));

// ---- armoniche: x(θ) = Σ a·cos kθ + b·sin kθ, tutte con la stessa forza media
export function armonica(o, k, w) { const d = k & 1, q = PI * k; if (o === 'sine') return k === 1 ? [0, .707] : [0, 0]; if (o === 'tri') return d ? [0, .8662 * 8 / (PI * PI) / (k * k) * (k % 4 === 1 ? 1 : -1)] : [0, 0]; if (o === 'saw') return [0, .8662 * 2 / q * (d ? 1 : -1)]; const z = .5 / Math.sqrt(1 - (2 * w - 1) ** 2); return [z * 4 / q * sin(q * w), 0]; }

// ---- frasi: { n: [[quando, durata, nota]], T: lunghezza del giro, k: tipo }
const PEN = [0, 3, 5, 7, 10], MAG = [0, 2, 4, 7, 9];
export function frase(r, k) {
  const b = r.int(-3, 4), S = r() < .5 ? PEN : MAG, g = (i, base) => base + b + S[((i % 5) + 5) % 5] + 12 * Math.floor(i / 5), N = [];
  if (k === 'lunga') return { k, n: [[0, 1.7, 57 + b]], T: 2.4 };
  if (k === 'bassa') return { k, n: [[0, 1.5, 38 + b]], T: 2.2 };
  if (k === 'accordo') { const q = r.pick([[0, 3, 7, 10], [0, 4, 7, 11], [0, 5, 7, 12], [0, 3, 7, 12]]); return { k, n: q.map(x => [0, 1.8, 52 + b + x]), T: 2.7 }; }
  if (k === 'tappeto') { const q = r.pick([[[0, 7, 12, 15], [-4, 3, 8, 12]], [[0, 7, 11, 16], [-3, 4, 9, 12]]]); q.forEach((L, i) => L.forEach(x => N.push([i * 2.6, 2.4, 50 + b + x]))); return { k, n: N, T: 5.4 }; }
  if (k === 'basso') { const R = r.pick([[0, .75, 1.5, 2, 2.75], [0, .5, 1.5, 2, 3], [0, 1, 1.5, 2.5, 3]]), M = [0, r.pick([0, 5]), r.pick([2, 3]), 0, r.pick([1, 4])]; R.forEach((t, i) => N.push([t * .5, min(.34, ((R[i + 1] ?? 4) - t) * .42), g(M[i], 33)])); return { k, n: N, T: 2.2 }; }
  if (k === 'melodia' || k === 'legata') { const D = r.pick([[1, 1, 2, 2], [2, 1, 1, 2], [1, 1, 1, 3]]), le = k === 'legata'; let t = 0, i = r.int(3, 5); const u = le ? .4 : .27; D.forEach((d, j) => { N.push([t, d * u * (le ? 1 : .82), g(i, 50)]); t += d * u; i += j === 2 ? -1 : r.pick(le ? [-3, 3, 4, -4] : [-2, -1, 1, 2]); }); return { k, n: N, T: t + .5 }; }
  if (k === 'pizzico') { [0, 2, 4, 3].forEach((i, j) => N.push([j * .42, .3, g(i + 2, 52)])); return { k, n: N, T: 2.1 }; }
  if (k === 'rintocchi') { [0, 2].forEach((i, j) => N.push([j * 1.5, 1.2, g(i + 3, 53)])); return { k, n: N, T: 3.4 }; }
  if (k === 'cassa') { for (let i = 0; i < 4; i++) N.push([i * .5, .28, 33 + b]); return { k, n: N, T: 2 }; }
  if (k === 'colpi') { [0, .5, 1, 1.25].forEach(t => N.push([t, .18, 50 + b])); return { k, n: N, T: 2 }; }
  return { k: 'soffio', n: [[0, 5.6, 45 + b]], T: 6.4 };
}
export const FRASI = { lunga: 'Nota lunga', bassa: 'Nota bassa', basso: 'Giro di basso', melodia: 'Melodia', legata: 'Note legate', pizzico: 'Arpeggio', accordo: 'Accordo', tappeto: 'Due accordi', rintocchi: 'Rintocchi', cassa: 'Quattro colpi bassi', colpi: 'Colpi', soffio: 'Soffio lungo' };
export const nota = m => 440 * 2 ** ((m - 69) / 12);

// ---- il suono vero
const RUM = new WeakMap(), RIV = new WeakMap(), ONDE = new WeakMap(); let seme = 1; const caso = () => { seme = (seme * 16807) % 2147483647; return seme / 1073741823.5 - 1; };
const rumoreDi = x => { let b = RUM.get(x); if (!b) { seme = 77; const n = Math.round(x.sampleRate * 3); b = x.createBuffer(1, n, x.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = caso() * 1.5; RUM.set(x, b); } return b; };
const stanza = x => { let b = RIV.get(x); if (!b) { seme = 41; const n = Math.round(x.sampleRate * 2.2); b = x.createBuffer(2, n, x.sampleRate); let E = 0; for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; E = 0; for (let i = 0; i < n; i++) { const t = i / x.sampleRate; y += (caso() - y) * (.75 - .5 * min(1, t / 1.4)); d[i] = y * exp(-t / .42) * min(1, t / .012); E += d[i] * d[i]; } } const k = 1 / Math.sqrt(E); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] *= k; } RIV.set(x, b); } return b; };
export function onda(x, o, w = .5) { let M = ONDE.get(x); if (!M) ONDE.set(x, M = {}); const k = o === 'pulse' ? o + w : o; if (M[k]) return M[k]; const n = 700, R = new Float32Array(n), I = new Float32Array(n); for (let i = 1; i < n; i++) { const [a, b] = armonica(o, i, w); R[i] = a; I[i] = b; } return M[k] = x.createPeriodicWave(R, I, { disableNormalization: true }); }
const q1 = (v, i) => v.tipo === 'bandpass' ? .9 * 10 ** (v.ris / 40) : i ? 2.32 + v.ris : -5.33;
// Una esecuzione: una frase suonata con un suono, una volta o in giro. giro(ora) prepara le note che stanno per arrivare: lo chiama il gioco a ogni fotogramma, così non resta mai niente acceso da solo.
export class Esecuzione {
  constructor(x, dest, p, F, { giri = 1, da = .08, t0 = null } = {}) {
    this.x = x; this.F = F; this.giri = giri; this.voci = []; this.t0 = (t0 ?? x.currentTime + da); this.i = 0; this.g = 0; this.dest = dest; this.v = valori(p); const v = this.v, G = (n, to) => { const g = x.createGain(); g.gain.value = n; if (to) g.connect(to); return g; };
    this.out = G(1, dest); this.liv = G(this.vol(p), this.out); this.voce = G(1, this.liv); const v0 = this.voce;
    this.eD = x.createDelay(1); this.eD.delayTime.value = v.ecot; this.eS = G(v.eco); this.eF = G(.5); this.voce.connect(this.eS); this.eS.connect(this.eD); this.eD.connect(this.eF); this.eF.connect(this.eD); this.eD.connect(this.liv); this.rS = G(v.riv); this.voce.connect(this.rS); if (v.riv) this.conR();
  }
  conR() { if (this.rC) return; const c = this.rC = this.x.createConvolver(); c.normalize = false; c.buffer = stanza(this.x); this.rS.connect(c); c.connect(this.liv); }
  vol(p) { return livello(p, this.F); }
  get fine() { return this.t0 + this.giri * this.F.T + 1.2; }
  get finita() { return this.giri < 1e3 && this.x.currentTime > this.t0 + (this.giri - 1) * this.F.T + Math.max(...this.F.n.map(n => n[0] + n[1])) + min(1.4, this.v.r + (this.v.eco ? 1 : 0) + (this.v.riv ? .8 : 0)); }
  giro(avanti = .25) {
    const N = this.F.n, x = this.x; while (this.g < this.giri) { const n = N[this.i], t = this.t0 + this.g * this.F.T + n[0]; if (t > x.currentTime + avanti) break; const pr = this.i && this.F.n.filter(q => q[0] < n[0]).at(-1); if (t > x.currentTime - .02) this.suona(max(t, x.currentTime + .001), n[1], n[2], pr ? pr[2] : null); if (++this.i >= N.length) { this.i = 0; this.g++; } }
    this.voci = this.voci.filter(q => q.fine > x.currentTime);
  }
  suona(t, dur, m, da = null) {
    const x = this.x, v = this.v, G = (n, to) => { const g = x.createGain(); g.gain.value = n; if (to) g.connect(to); return g; }, f = nota(m), fine = t + dur + v.r * 2.2 + .05, S = [], O = (w, fr, to) => { const o = x.createOscillator(); if (w) o.setPeriodicWave(w); o.frequency.value = fr; o.connect(to); S.push(o); return o; }, K = () => { const c = x.createConstantSource(); c.offset.value = 0; S.push(c); return c; };
    const q = { t, dur, m, f, fine, v }; q.trem = G(1, this.voce); q.amp = G(0, q.trem); q.f2 = x.createBiquadFilter(); q.f1 = x.createBiquadFilter(); q.f1.connect(q.f2); q.f2.connect(q.amp); q.mix = G(1, q.f1);
    q.g2 = G(v.vol2, q.mix); q.gs = G(v.sub, q.mix); q.gn = G(v.rum, q.mix); q.det = G(1);
    q.o1 = O(onda(x, v.onda, v.larg), f, q.mix); q.o2 = O(onda(x, v.onda2, v.larg), f * 2 ** (v.int2 / 12 + v.scord / 1200), q.g2); q.os = O(onda(x, 'pulse', .5), f / 2, q.gs);
    q.om = O(null, f * v.fmr, q.fmg = G(0)); q.fmg.connect(q.fmi = G(v.fm * v.fmr * f)); q.fmi.connect(q.o1.frequency); q.fmg.gain.setValueAtTime(1, t); q.fmg.gain.setTargetAtTime(.12, t, v.fmd / 2.5);
    for (const o of [q.o1, q.o2, q.os, q.om]) q.det.connect(o.detune);
    const s = x.createBufferSource(); s.buffer = rumoreDi(x); s.loop = true; s.connect(q.gn); S.push(s);
    for (const b of [q.f1, q.f2]) { b.type = v.tipo; b.frequency.value = v.taglio; } q.f1.Q.value = q1(v, 0); q.f2.Q.value = q1(v, 1);
    // scivolo e caduta di tono, in centesimi
    if (da !== null && v.port && da !== m) { const c = K(); c.offset.setValueAtTime((da - m) * 100, t); c.offset.linearRampToValueAtTime(0, t + v.port); c.connect(q.det); }
    const pe = K(); q.pg = G(v.pe * 100, q.det); pe.connect(q.pg); pe.offset.setValueAtTime(1, t); pe.offset.setTargetAtTime(0, t, v.pet / 3);
    const fe = K(); q.fg = G(v.fq * 1200); fe.connect(q.fg); fe.offset.setValueAtTime(0, t); fe.offset.linearRampToValueAtTime(1, t + v.fa); fe.offset.setTargetAtTime(0, t + v.fa, v.fd / 3); q.fl = G(0); for (const b of [q.f1, q.f2]) { q.fg.connect(b.detune); q.fl.connect(b.detune); }
    const l = O(null, v.lfov, q.lt = G(0, q.det)); q.lfo = l; q.lv = G(0, q.trem.gain); l.connect(q.lv); l.connect(q.fl); this.ondeggia(q, v, 0);
    const a = q.amp.gain; a.setValueAtTime(0, t); if (dur < v.a) a.linearRampToValueAtTime(tieni(v, dur), t + dur); else { a.linearRampToValueAtTime(1, t + v.a); a.setTargetAtTime(v.s, t + v.a, v.d / 3); a.setValueAtTime(tieni(v, dur), t + dur); } a.setTargetAtTime(0, t + dur, v.r / 3.5);
    for (const o of S) { o.start(t); o.stop(fine); } S[0].onended = () => { q.trem.disconnect(); q.det.disconnect(); }; q.S = S; this.voci.push(q); return q;
  }
  ondeggia(q, v, w = .02) { const L = LFO[v.lfod][v.lfop], set = (g, n) => w ? g.gain.setTargetAtTime(n, this.x.currentTime, w) : g.gain.value = n; set(q.lt, v.lfod === 'tono' ? L : 0); set(q.fl, v.lfod === 'filtro' ? L * 1200 : 0); set(q.lv, v.lfod === 'volume' ? L / 2 : 0); set(q.trem, v.lfod === 'volume' ? 1 - L / 2 : 1); }
  // girare una manopola mentre suona: tutto scivola al valore nuovo; le forme d'onda cambiano dentro un respiro di pochi millesimi
  cambia(p) {
    const x = this.x, v = valori(p), u = this.v, t = x.currentTime, S = (a, n, w = .02) => a.setTargetAtTime(n, t, w); this.v = v; S(this.liv.gain, this.vol(p), .03); S(this.eS.gain, v.eco); if (v.ecot !== u.ecot) S(this.eD.delayTime, v.ecot, .05); if (v.riv) this.conR(); S(this.rS.gain, v.riv);
    const taglia = v.onda !== u.onda || v.onda2 !== u.onda2 || v.larg !== u.larg || v.tipo !== u.tipo;
    for (const q of this.voci) { S(q.g2.gain, v.vol2); S(q.gs.gain, v.sub); S(q.gn.gain, v.rum); S(q.fmi.gain, v.fm * v.fmr * q.f); if (v.fmr !== u.fmr) S(q.om.frequency, q.f * v.fmr); S(q.o2.frequency, q.f * 2 ** (v.int2 / 12 + v.scord / 1200)); S(q.pg.gain, v.pe * 100); S(q.fg.gain, v.fq * 1200); S(q.lfo.frequency, v.lfov); for (const b of [q.f1, q.f2]) S(b.frequency, v.taglio); if (!taglia) { S(q.f1.Q, q1(v, 0)); S(q.f2.Q, q1(v, 1)); } this.ondeggia(q, v); }
    if (taglia) { this.out.gain.cancelScheduledValues(t); this.out.gain.setTargetAtTime(0, t, .004); clearTimeout(this.tm); this.tm = setTimeout(() => { if (this.chiusa) return; const z = this.v; for (const q of this.voci) { q.o1.setPeriodicWave(onda(x, z.onda, z.larg)); q.o2.setPeriodicWave(onda(x, z.onda2, z.larg)); for (const b of [q.f1, q.f2]) b.type = z.tipo; q.f1.Q.value = q1(z, 0); q.f2.Q.value = q1(z, 1); } this.out.gain.setTargetAtTime(1, x.currentTime + .004, .008); }, 26); }
  }
  // lasciare una nota tenuta con il dito
  lascia(q) { const x = this.x, t = max(x.currentTime, q.t + .005), a = q.amp.gain; if (a.cancelAndHoldAtTime) a.cancelAndHoldAtTime(t); else { a.cancelScheduledValues(t); a.setValueAtTime(tieni(q.v, t - q.t), t); } a.setTargetAtTime(0, t, q.v.r / 3.5); q.fine = t + q.v.r * 2.2 + .05; for (const o of q.S) o.stop(q.fine); }
  ferma() { if (this.chiusa) return; this.chiusa = 1; clearTimeout(this.tm); const t = this.x.currentTime, g = this.out.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0, t, .008); for (const q of this.voci) for (const o of q.S) try { o.stop(t + .06); } catch { /* già ferma */ } setTimeout(() => { this.out.disconnect(); this.voce.disconnect(); this.eF.disconnect(); this.eD.disconnect(); this.rS.disconnect(); }, 80); }
}
