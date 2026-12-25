// I morti ci provano. TRA: tranelli per chi gioca (chi|domanda|risposta|risposta). VIVI: domande vere dei vivi, chi risponde riceve un indizio.
import { copione } from '../../js/tavolata.js';
import { COP as TOM } from '../tombola/copione.js';
import { CHI } from '../tombola/chiacchiere.js';
const riga = x => x.trim().split('\n').map((r, i) => { const [chi, d, a, b] = r.split('|'); return { id: i, chi, d, r: [a, b] }; });
export const TRA = riga(`
*|{u}, tocca a te! Tieni o cambi?|Tengo|Cambio
*|{u}, mi passi l’acqua?|Ecco|Un attimo
*|Scusa {u}, che ore sono?|Le undici|È tardi
*|{u}, ma quante vite hai?|Guarda lì|Abbastanza
*|{u}, hai una macchia sulla maglia.|Dove?|Non è vero
*|{u}, è uscito un re, vero?|Sì|No
*|Bravo {u}, bella mossa!|Grazie|Fortuna
*|{u}, sei tu che hai preso il mio posto?|No|Scusa
*|{u}, ma io sono fuori o no? Non ho capito.|Sì!|No
*|{u}, ti suona il telefono.|Davvero?|È spento
*|{u}, chi fa le carte adesso?|Non io|Boh
*|Aspettate, non è giusto! {u}, diglielo tu!|Che cosa?|È giusto
*|{u}, c’è un errore, io ho ancora una vita. Vero?|Vero|No
*|{u}, attento al bicchiere!|Quale?|Grazie
n|{u}, tesoro, hai mangiato?|Sì, nonna|Ho fame
n|{u}, me lo porti lo scialle?|Subito|Dov’è?
n|{u}, ma ce l’hai con me?|No, nonna!|Ma dai
n|Ho visto gli occhiali di {u} da qualche parte. Li vuoi?|Sì|Li ho qui
p|{u}, tanto lo so che non mi vuoi bene.|Ma sì!|Zio!
p|Nessuno parla mai con me. Neanche {u}.|Io sì|Povero zio
p|{u}, sei l’unica persona buona qui dentro.|Grazie|Lo so
c|{u}, lo sai che cosa mi hanno detto di te?|Che cosa?|Chi?
c|{u}, la moglie di Tonino è tornata! E indovina con chi?|Con chi?|No!
c|Io so un segreto su {u}. Lo dico?|No!|Quale?
c|{u}, il citofono! È per te.|Chi è?|Arrivo
g|{u}, ma chi ha vinto?|Nessuno|Ancora no
g|{u}, che gioco è questo?|Il morto|Nonno!
g|{u}, parla più forte, che non ti sento.|Non parlo!|Ho detto…
g|{u}, dove sono i miei denti?|Nel bicchiere|In bocca
l|{u}, sai qual è il colmo per un morto?|Qual è?|La so
l|{u}, scommetto che non sai stare in silenzio.|Sì che so|Perso
l|Toc toc.|Chi è?|Avanti
l|{u}, mezza parola. Dimmi solo mezza parola.|Me…|No
s|{u}, le regole dicono che dopo tre giri si può parlare. Le hai lette?|Sì|No
s|{u}, quanto fa nove per sette?|63|56
s|{u}, tecnicamente non sono morta, ho solo finito le vite.|È uguale|Ah sì?
k|{u}, mi scappa la pipì!|Vai!|Tienila
k|{u}, posso dormire da te?|Sì|Chiedi a mamma
k|{u}, guarda! Ho un ragno sulla mano!|Dove?|Toglilo
k|{u}, mi vuoi bene?|Certo|Tantissimo
f|{u}, la tua macchina è in doppia fila.|No!|La sposto
f|{u}, hai imbrogliato. L’ho visto.|Non è vero|Quando?
f|{u}, quanto mi dai se sto zitto?|Niente|Un euro
f|{u}, il caffè lo vuoi?|Sì|No, grazie`);
export const VIVI = riga(`
n|{u}, vuoi un consiglio della nonna?|Sì, nonna|No, grazie
p|{u}, ti dico come la vedo io?|Dimmi|Lascia stare
c|{u}, vuoi sapere una cosa che ho visto?|Certo!|Meglio di no
g|{u}, vuoi sapere che carta ho avuto, prima?|Quale?|Fa niente
l|{u}, ti interessa un’informazione riservata?|Spara|No
s|{u}, vuoi un parere basato sui numeri?|Volentieri|Faccio da me
k|{u}, vuoi sapere un segreto delle carte?|Sì!|Dopo
f|{u}, facciamo un patto? Ti dico una cosa.|Sentiamo|Mai`);
// tranelli contro i parenti: tipo della debolezza e frase. L: chi è debole a che cosa
export const TIPI = { cibo: 'Il cibo', fatti: 'I pettegolezzi', onore: 'L’onore', aiuto: 'La gentilezza', lamento: 'I lamenti', dolci: 'I dolci', errore: 'Un errore', risata: 'Una battuta' };
export const DEBOLE = { n: ['cibo', 'aiuto'], p: ['lamento', 'cibo'], c: ['fatti', 'onore'], g: ['aiuto', 'cibo'], l: ['risata', 'onore'], s: ['errore', 'aiuto'], k: ['dolci', 'risata'], f: ['onore', 'errore'] };
export const FRASI = {
  cibo: ['Nel ragù manca il sale, eh.', 'Ma il dolce era comprato?', 'Chi ha bruciato la crosta?', 'Io la parmigiana l’avrei fatta diversa.'],
  fatti: ['Hai sentito della moglie di Tonino?', 'Lo sai chi si sposa a maggio?', 'Ho visto una cosa, giù al portone…', 'Mi hanno raccontato tutto, sai?'],
  onore: ['Hai paura di questa carta, si vede.', 'L’anno scorso hai barato tu.', 'Giochi peggio del gatto.', 'Senza fortuna saresti fuori da un’ora.'],
  aiuto: ['Mi aiuti un momento? Non trovo gli occhiali.', 'Mi gira la testa… mi senti?', 'Mi passi un fazzoletto, per favore?', 'È caduta una cosa sotto il tavolo, la vedi?'],
  lamento: ['Che serata sfortunata, vero?', 'Alla nostra età, che acciacchi…', 'Mai una gioia, dico bene?', 'Il tempo peggiora, me lo sento nel ginocchio.'],
  dolci: ['Chi vuole l’ultimo cioccolatino?', 'Ho nascosto tre torroncini. Indovina dove?', 'Lo zucchero filato lo vuoi rosa o bianco?', 'Il gelato si scioglie, eh!'],
  errore: ['Quaranta diviso otto fa sei.', 'La capitale dell’Australia è Sydney.', 'Il re vale meno del cavallo, no?', 'Il Vesuvio è alto quattromila metri.'],
  risata: ['Sai che cosa dice un morto al citofono?', 'Toc toc.', 'Ti sfido a dire «trentatré trentini».', 'Conosci quella del fantasma a dieta?'],
};
// come cade e come resiste ognuno
export const CADE = { n: ['A me? Il mio ragù è perfetto! …Ah, mannaggia.', 'Aspetta, tesoro, che ti aiuto. …Oh, Madonna.', 'Che dici, che dici! …Ho parlato, vero?'], p: ['Lo dici a me? È una vita che… no. No!', 'Eh, sì… Ma tu guarda.', 'Finalmente uno che mi capisce! …Ah, già. È morto.'], c: ['Chi? Quando? Con chi? …Non vale!', 'Questa la sapevo prima io! …Oh no.', 'Io? Ma come ti permetti! …Mannaggia a te.'], g: ['Eh? Come hai detto? …Ho risposto?', 'Presente! …Perché ridete?', 'Dov’è? Dove? …Ma con chi parlo?'], l: ['Ahah! Questa è bella. …Nooo.', 'Sì che lo so! …Eccomi qua.', 'Ma se ti batto a occhi chiusi! …Appunto, chiusi.'], s: ['Veramente non è così. …Non ci credo, ci sono cascata.', 'È sbagliato! …L’ho corretto. A un morto.', 'Certo, dimmi. …No.'], k: ['Io! Io! Io! …Che ho detto?', 'Dove? Dove? …Uffa!', 'Ahahah! …Non vale, mi hai fatto ridere!'], f: ['Io barare? IO? …Ah.', 'Ripetilo! …No, non ripeterlo.', 'Ti sbagli di grosso! …E pure io.'] };
export const RESISTE = { n: ['Si fa il segno della croce, e guarda la carta.', 'Canticchia, come se non sentisse.'], p: ['Sospira. In silenzio.', 'Alza gli occhi al cielo, zitto zitto.'], c: ['Si morde la lingua. Si vede che soffre.', 'Diventa rossa, ma non parla.'], g: ['Sorride. Non ha sentito.', 'Mangia un mandarino, tranquillo.'], l: ['Si tappa la bocca con due mani.', 'Trattiene la risata per miracolo.'], s: ['Ti guarda un secondo. Poi torna alla carta.', 'Alza un sopracciglio, e basta.'], k: ['Si infila il maglione in bocca.', 'Scuote la testa fortissimo.'], f: ['Stringe i denti.', 'Indica la candela davanti a te, e tace.'] };
const T = `#inizio
n: Tre vite a testa. E chi muore, muore. > g: Che allegria, a Natale.
s: Ripasso: chi è morto non esiste. Non gli si parla, non gli si risponde. > l: Come con Franco a Ferragosto.
c: Io con i morti non ci ho mai parlato. > l: L’anno scorso hai dato la ricetta delle zeppole a zio Peppe. > c: Era morto?!
k: Posso fare io il morto? > n: Aspetta di perdere, tesoro.
#muore
X: Ecco, sono fra i più. Seppellitemi vicino al frigorifero. > n: Una candela per {x}.
X: È finita. Dite a tutti che ho giocato bene. > s: Non possiamo dire bugie.
X: È la mia fine. > c: Pace all’anima sua. E adesso silenzio, che non si parla coi morti.
X: Vado, ma vi parlo dall’aldilà. > f: È quello che ci preoccupa.
X: Addio, mondo crudele. > l: Addio! …Contava ancora fra i vivi, vero? Mezzo secondo?
#torna
X: Risurrezione! > n: Come il pane.
X: Eccomi! Sentivate la mancanza? > c: Per due minuti di pace.
X: Di nuovo fra i vivi! Datemi una carta! > s: Regolare. Purtroppo.
X: Grazie della vita, la tratterò meglio della prima.
#cucu
X: Cucù! > c: Un re! E ti pareva.
X: Cucù! Qui non si passa. > p: Lo sapevo. Lo sapevo.
X: Cucù! > g: Chi è?
X: Cucù! Ripassa domani.
#perde
X: Io. La più bassa. Non dite niente. > l: Non diciamo niente. Ridiamo.
X: Una vita in meno. > n: Ne hai ancora, tesoro.
X: E chi se lo aspettava? > s: Tutti.
X: L’ho sentito dal cartoncino che era bassa.
X: Mi fa male il cuore. > n: È lo struffolo.
#tuperdi
l: {u}, quella carta era proprio bassa. > c: Lello, un po’ di tatto.
n: Su, {u}, è solo una vita.
p: Anche {u}! Mi sento meno solo.
#tumorto
n: {u} non c’è più. Una candela. > c: Proprio stasera, che c’era il torrone.
l: {u} è fra i più. Adesso silenzio, che ci proverà. > f: Io non parlo coi morti. > s: E allora smetti di parlarne.
#fine
n: Hai resistito ai vivi e ai morti. > g: E chi erano i morti?
c: Adesso si può parlare? > s: Sì. > c: Allora: la moglie di Tonino…`;
const via = /numer|cartell|fagiol|tombol|ambo|terno|quatern|cinquin|segna|panariell|vinc|\bT:/i;
export const TUTTE = [...CHI, ...Object.entries(copione(T)).flatMap(([k, L]) => L.map(x => ({ ...x, k }))), ...['generale', 'presa'].flatMap(k => TOM[k].filter(x => !via.test(x.b)).map(x => ({ ...x, k: 'generale', id: 't' + x.id })))];
