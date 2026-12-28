// Navi, pezzi, mari e comandanti di Bordate. Solo dati: nessun disegno, nessuna regola.
// Lunghezza e larghezza in unità di mare; vel = andatura massima; gira = radianti al secondo; can = cannoni per fianco.
export const NAVI = {
  mia: { n: 'La tua nave', L: 68, W: 21, vel: 80, gira: 1.12, scafo: 100, vele: 60, ciurma: 40, can: 4, alb: 2 },
  cutter: { n: 'Cutter', L: 46, W: 15, vel: 86, gira: 1.35, scafo: 24, vele: 22, ciurma: 14, can: 2, alb: 1, fa: 'vespa', peso: 1, d: 'Piccolo e svelto. Ti gira dietro e scappa mentre ricarica.' },
  brigantino: { n: 'Brigantino', L: 64, W: 20, vel: 74, gira: 1, scafo: 52, vele: 40, ciurma: 26, can: 4, alb: 2, fa: 'bordata', peso: 2, d: 'Cerca di mostrarti il fianco, come fai tu.' },
  fluyt: { n: 'Mercantile', L: 74, W: 29, vel: 58, gira: .7, scafo: 62, vele: 40, ciurma: 18, can: 2, alb: 2, fa: 'fugge', peso: 2, d: 'Pancia larga, pochi cannoni. Scappa: tagliagli la strada.' },
  galea: { n: 'Galea', L: 88, W: 17, vel: 74, gira: .92, scafo: 62, vele: 30, ciurma: 34, can: 0, alb: 1, fa: 'sperone', peso: 2.2, d: 'Va a remi anche contro vento e punta lo sperone. I fianchi sono nudi.' },
  bombarda: { n: 'Bombarda', L: 60, W: 25, vel: 54, gira: .72, scafo: 46, vele: 30, ciurma: 20, can: 1, alb: 1, fa: 'lontano', peso: 2.2, d: 'Un mortaio che tira da lontano. Il cerchio dice dove cade.' },
  brulotto: { n: 'Brulotto', L: 50, W: 17, vel: 78, gira: .95, scafo: 16, vele: 20, ciurma: 4, can: 0, alb: 1, fa: 'brucia', peso: 1.2, d: 'Carico di polvere: ti viene addosso e scoppia. Colpiscilo prima.' },
  fregata: { n: 'Fregata', L: 82, W: 23, vel: 80, gira: .92, scafo: 82, vele: 56, ciurma: 36, can: 5, alb: 3, fa: 'sopravento', peso: 3.2, d: 'Veloce e armata. Vuole sempre il vento alle spalle.' },
  galeone: { n: 'Galeone', L: 94, W: 32, vel: 56, gira: .62, scafo: 125, vele: 70, ciurma: 50, can: 6, alb: 3, fa: 'bordata', peso: 4, d: 'Lento e pesante. Mai restargli di fianco: prua e poppa sono scoperte.' },
  vascello: { n: 'Vascello', L: 114, W: 35, vel: 60, gira: .6, scafo: 210, vele: 90, ciurma: 70, can: 8, alb: 3, fa: 'bordata', peso: 7, d: 'Due ponti di cannoni. Colpiscilo da prua e da poppa.' },
};
// forma dello scafo: mezza larghezza alla posizione s, da -1 (poppa) a 1 (prua). La usano il disegno e gli urti.
const PANCIA = { galeone: [.8, .3, 1.7], fluyt: [.74, .42, 2.2], vascello: [.76, .4, 2], galea: [.5, .1, 1.5], cutter: [.68, -.05, 1.8], bombarda: [.8, .35, 2.1] };
export const mezzo = (k, s) => { const [p, c, e] = PANCIA[k] || [.72, .12, 1.9]; if (s < -1 || s > 1) return -1; return s < -.45 ? p + (1 - p) * Math.sin((s + 1) / .55 * Math.PI / 2) : s < c ? 1 : Math.max(0, 1 - ((s - c) / (1 - c)) ** e); };

// ---------- pezzi: nessuno è migliore, ognuno dà una cosa e ne toglie un’altra
// cannoni: gitta, v = velocità palla, ric = ricarica, ap = apertura, [scafo, vele, ciurma] per palla
export const PEZZI = {
  bordo: { t: 'cannoni', n: 'Cannoni di bordo', gitta: 215, v: 310, ric: 4.2, ap: .05, danno: [5.6, 1.3, .7], piu: 'Buoni a ogni distanza', meno: 'Niente di speciale' },
  lunghi: { t: 'cannoni', n: 'Cannoni lunghi', gitta: 330, v: 430, ric: 6, ap: .028, danno: [6, 1.3, .7], piu: 'Tiro lungo e preciso', meno: 'Ricarica lenta' },
  carronate: { t: 'cannoni', n: 'Carronate', gitta: 122, v: 250, ric: 4, ap: .07, danno: [10.5, 1.8, 1.4], piu: 'Colpi pesantissimi', meno: 'Solo da molto vicino' },
  catene: { t: 'cannoni', n: 'Palle incatenate', gitta: 205, v: 280, ric: 4.3, ap: .07, danno: [2.4, 7.5, .6], piu: 'Spezzano gli alberi: chi non si muove si abborda', meno: 'Poco danno allo scafo' },
  mitraglia: { t: 'cannoni', n: 'Mitraglia', gitta: 140, v: 300, ric: 3.6, ap: .24, palle: 2.5, danno: [1, .6, 1.25], piu: 'Falcia la ciurma: la nave si arrende', meno: 'Non sfonda lo scafo' },
  roventi: { t: 'cannoni', n: 'Palle roventi', gitta: 200, v: 290, ric: 5.2, ap: .06, danno: [4.4, 1.6, .7], fuoco: 1.8, piu: 'Danno fuoco a chi colpiscono', meno: 'Ricarica lenta' },
  quadre: { t: 'vele', n: 'Vele quadre', pol: [.88, 1, .95, .62, .24, .08], gira: 1, piu: 'Forti col vento dietro', meno: 'Ferme controvento' },
  latine: { t: 'vele', n: 'Vele latine', pol: [.7, .82, .97, .9, .55, .14], gira: 1.12, piu: 'Salgono bene controvento e virano strette', meno: 'Più lente in poppa' },
  scopamari: { t: 'vele', n: 'Scopamari', pol: [1.32, 1.25, .9, .48, .16, .05], gira: .86, piu: 'Velocissime in poppa', meno: 'Virata larga' },
  remi: { t: 'vele', n: 'Remi e vela', pol: [.76, .76, .72, .68, .66, .64], gira: 1.06, piu: 'Il vento non conta quasi più', meno: 'Mai davvero veloce' },
  polena: { t: 'prua', n: 'Polena', piu: 'Prua leggera', meno: 'Urtare fa male anche a te' },
  rostro: { t: 'prua', n: 'Rostro', urto: 3.4, gira: .95, piu: 'Sperona: a tutta velocità sfonda gli scafi', meno: 'Virata un po’ più larga' },
  caccia: { t: 'prua', n: 'Pezzo da caccia', piu: 'Un cannone che spara dritto davanti', meno: 'Un cannone in meno a lato' },
  rampini: { t: 'prua', n: 'Rampini', lancio: 74, piu: 'Agganciano da lontano per l’abbordaggio', meno: 'Un cuore in meno in duello' },
  marinai: { t: 'ponte', n: 'Marinai', piu: 'Fanno un po’ di tutto', meno: 'Niente di speciale' },
  carpentieri: { t: 'ponte', n: 'Carpentieri', ric: 1.3, piu: 'Lontano dai colpi riparano lo scafo', meno: 'Ricarica più lenta' },
  fucilieri: { t: 'ponte', n: 'Fucilieri', ric: 1.14, tiro: 125, piu: 'Da vicino sparano alla ciurma nemica', meno: 'Ricarica più lenta' },
  pece: { t: 'ponte', n: 'Barili di pece', scafo: .92, piu: 'Lasci fuoco in acqua a chi ti insegue', meno: 'Scafo più debole' },
};
export const SLOT = { cannoni: 'Cannoni', vele: 'Vele', prua: 'Prua', ponte: 'Ponte' };
export const BASE = { cannoni: 'bordo', vele: 'quadre', prua: 'polena', ponte: 'marinai' };

// ---------- comandanti: volto, nave, pezzo per cui sono temuti
export const CAPI = {
  murena: { n: 'Ines Tarsia', s: 'la Murena', nave: 'fregata', monta: { vele: 'latine' }, scafo: .85, vela: '#e8896a', d: 'Conosce ogni secca e sale controvento.', v: 'Fra i coralli comando io.', persa: 'Prendi le mie vele. Te le sei meritate.' },
  doganiere: { n: 'Ottavio Brandi', s: 'il Doganiere', nave: 'galeone', monta: { cannoni: 'carronate', ponte: 'carpentieri' }, scafo: .85, vela: '#d9c48a', d: 'Carronate: da vicino schianta, da lontano non arriva.', v: 'Da qui non passa nessuno senza pagare.', persa: 'La baia è tua. Per oggi.' },
  vedova: { n: 'Lucrezia Vahl', s: 'la Vedova', nave: 'fregata', monta: { cannoni: 'lunghi', ponte: 'fucilieri' }, scafo: .95, vela: '#5b5670', d: 'Spara da dove non la vedi, poi sparisce.', v: 'Sentirai il colpo prima di vedere me.', persa: 'La nebbia non mi ha nascosta abbastanza.' },
  toro: { n: 'Barnaba Kroll', s: 'il Toro', nave: 'galea', monta: { prua: 'rostro', vele: 'remi', cannoni: 'mitraglia' }, scafo: 1.55, can: 3, gira: 1.1, vela: '#b5483a', d: 'Remi e rostro. Aspettalo, poi scansati.', v: 'Con questo mare io vado dritto. E tu?', persa: 'Mai visto nessuno scansarsi così.' },
  orsa: { n: 'Sigrid Holm', s: 'l’Orsa', nave: 'fregata', monta: { prua: 'rampini', vele: 'scopamari', cannoni: 'roventi' }, scafo: 1.25, vela: '#c9dce6', d: 'Palle roventi in mezzo al ghiaccio.', v: 'Qui si gela. Ti scaldo io.', persa: 'Hai la mano ferma. Tieni, ti serviranno.' },
  ammiraglio: { n: 'Leone Dorante', s: 'l’Ammiraglio', nave: 'vascello', monta: { cannoni: 'bordo', ponte: 'pece', prua: 'caccia' }, scafo: .75, vela: '#f3e6c4', d: 'Due ponti di cannoni e barili di pece in scia.', v: 'Tutta questa fatica, per arrivare a me.', persa: 'Da oggi il mare ha un altro nome da temere.' },
};
// ---------- mari. lista di scontri: ogni voce [nave, pezzo speciale] o capo
export const MARI = [
  { k: 'coralli', n: 'I Coralli', d: 'Le palle passano sopra i coralli, le navi no.', capo: 'murena', scontri: [['cutter'], ['cutter', ['brigantino', 'catene']]], scorta: [] },
  { k: 'forti', n: 'Baia dei Due Forti', d: 'I forti sparano dove vedi il cerchio. Si possono zittire.', capo: 'doganiere', scontri: [[['brigantino', 'carpentieri'], 'cutter'], [['fluyt', 'mitraglia'], ['brigantino', 'carronate']]], scorta: [] },
  { k: 'nebbia', n: 'Banco delle Nebbie', d: 'Si vede poco. Chi spara si scopre.', capo: 'vedova', scontri: [[['bombarda', 'fucilieri']], [['brigantino', 'lunghi'], ['cutter', 'pece']]], scorta: [] },
  { k: 'tempesta', n: 'Capo Tempesta', d: 'Il vento salta: guarda la freccia che lampeggia.', capo: 'toro', scontri: [[['galea', 'remi'], 'cutter'], [['brigantino', 'rostro'], 'brulotto', 'brulotto']], scorta: ['cutter'] },
  { k: 'ghiacci', n: 'Mare dei Ghiacci', d: 'I lastroni si spostano e si spezzano a cannonate.', capo: 'orsa', scontri: [[['brigantino', 'roventi'], 'cutter', 'cutter'], [['fregata', 'scopamari']]], scorta: ['cutter'] },
  { k: 'gorghi', n: 'Stretto dei Gorghi', d: 'La corrente gira attorno ai gorghi: usala.', capo: 'ammiraglio', scontri: [[['galeone', 'caccia'], 'cutter'], [['fregata', 'rampini'], ['galea', 'rostro']]], scorta: ['cutter'] },
];
export const LIVELLI = [
  { danno: .48, ric: 1.75, mira: 34, miccia: .75, pensa: .34, vista: .9, scafo: .85, duello: .8, prud: .4 },
  { danno: .74, ric: 1.36, mira: 20, miccia: .55, pensa: .24, vista: 1, scafo: 1, duello: 1, prud: .8 },
  { danno: .96, ric: 1.05, mira: 8, miccia: .4, pensa: .15, vista: 1.05, scafo: 1.25, duello: 1.2, prud: 1.1 },
];
