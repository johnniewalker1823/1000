// Battute del ciuccio: X è la persona di cui si parla.
import { copione } from '../../js/tavolata.js';
import { COP as TOM } from '../tombola/copione.js';
import { CHI } from '../tombola/chiacchiere.js';
const T = `#inizio
n: Tre cavalli via, e ne resta uno. Chi se lo tiene è il ciuccio. > l: Come ogni anno: zio Peppe.
c: Le coppie si buttano, e non si guarda nella mano degli altri. > f: Dillo a Lello.
k: Io so già chi fa il ciuccio! > n: Tesoro, non si dice. Si aspetta.
g: A che si gioca? > s: Al ciuccio, nonno. > g: E chi lo fa? > s: Lo scopriremo.
p: Se resta a me, me ne vado. > c: Lo dici ogni volta, e poi mangi il torrone.
#esce
X: Finite! Io sono salvo. > p: Beato te.
X: Ultima coppia, e tanti saluti. > c: Adesso si vede chi ce l’ha.
X: Fuori! Guardo voi soffrire. > f: Che cuore d’oro.
X: Libero. E non dico chi ha il ciuccio. > s: Se lo sai, l’hai avuto.
X: Ho finito prima io! > n: Bravo, allora metti su il caffè.
#ciuccio
X: No. No! Il ciuccio a me? > l: Ti sta anche bene, con quelle orecchie.
X: Mi avete incastrato. > c: Ti sei incastrato da solo.
X: Va bene, sono il ciuccio. Contenti? > k: Fai il verso! Fai il verso!
X: Io lo sentivo, che era quella carta. > s: E l’hai presa lo stesso.
X: Rifacciamola. > f: Dicono tutti così.
X: L’avevo dato via! È tornato! > n: Le cose nostre tornano sempre.
#tuciuccio
l: {u}, girati un momento. Sì, le orecchie ci sono. > n: Lello, lascia stare.
c: Il ciuccio è {u}! E io che avrei scommesso su Franco. > f: Ringrazio.
k: {u}, fai il verso! > n: Dopo mangiato.
p: {u}, ti capisco. Io ci sono passato. > c: Ci sei passato ogni anno.
#coppia
X: Coppia!
X: Due uguali, e via.
X: Oh, questa mi serviva.
#presa
X: Uffa.
X: Niente coppia.
X: Va bene, va bene.
X: Questa non la volevo.
#fine
n: Abbiamo giocato, abbiamo riso, nessuno ha litigato. > f: Per me quella mano era da rifare.
g: Allora, a che si giocava? > s: Al ciuccio, nonno.`;
const via = /numer|cartell|fagiol|tombol|ambo|terno|quatern|cinquin|segna|panariell|vinc|\bT:/i;
export const TUTTE = [...CHI, ...Object.entries(copione(T)).flatMap(([k, L]) => L.map(x => ({ ...x, k }))), ...['generale'].flatMap(k => TOM[k].filter(x => !via.test(x.b)).map(x => ({ ...x, k: 'generale', id: 't' + x.id })))];
// che cosa fa ognuno quando gli sfiori una carta: [se è il ciuccio, se è un'altra], e l'abitudine quando pesca
export const SEGNI = {
  n: { si: ['sorride più del solito.', 'ti offre un mandarino.'], no: ['aspetta, tranquilla.', 'si sistema lo scialle.'], d: 'quando tocchi il ciuccio diventa gentilissima' },
  p: { si: ['smette di lamentarsi.', 'trattiene il fiato.'], no: ['sospira.', 'brontola qualcosa.'], d: 'quando tocchi il ciuccio smette di lamentarsi' },
  c: { si: ['cambia discorso.', 'guarda la finestra.'], no: ['ti guarda dritto negli occhi.', 'dice «prego».'], d: 'quando tocchi il ciuccio guarda altrove' },
  g: { si: ['si aggiusta il cappello.', 'tossisce piano.'], no: ['mastica un’oliva.', 'guarda le carte da vicino.'], d: 'quando tocchi il ciuccio si tocca il cappello o tossisce' },
  l: { si: ['resta serio.', 'non fa nessuna battuta.'], no: ['fischietta.', 'fa finta di svenire.'], d: 'quando tocchi il ciuccio diventa serio' },
  s: { si: ['si aggiusta gli occhiali.', 'sbatte le ciglia due volte.'], no: ['non si muove.', 'tiene lo sguardo fermo.'], d: 'quando tocchi il ciuccio le si muovono gli occhi' },
  k: { si: ['si morde il labbro per non ridere.', 'dondola sulla sedia.'], no: ['ti fa la lingua.', 'sbadiglia.'], d: 'quando tocchi il ciuccio non riesce a stare fermo' },
  f: { si: ['dice «prendi, prendi».', 'allarga le carte verso di te.'], no: ['stringe le carte.', 'dice «sbrigati».'], d: 'quando tocchi il ciuccio diventa generoso' },
};
