// Quello che si dice mentre si vende, si compra e si scopre. T è il mercante. {k} la carta, {o} il prezzo, {x} la persona.
import { copione, taglia } from '../../js/tavolata.js';
import { COP as TOM } from '../tombola/copione.js';
import { CHI } from '../tombola/chiacchiere.js';
const T = `#inizio
T: Signore e signori, venghino! Merce di prima qualità, appena arrivata dal cassetto. > c: Quel cassetto non si apre dal 2015.
T: Prezzi onesti, mercante pure. > s: Una delle due la dimostriamo, l’altra la speriamo.
n: Le carte sono quelle di mia madre, piano con gli angoli. > k: Perché puzzano di naftalina? > n: Perché sono buone.
p: Quest’anno compro poco e bene. > c: L’anno scorso hai comprato tanto e male. > p: Appunto, sto migliorando.
g: Che si compra stasera? > n: Le figure, Gaetano. > g: E a che servono? > n: A litigare.
f: Voglio vedere il mazzo prima. > T: Guardare è gratis. Toccare no.
T: Ricordo a tutti che non si accettano assegni, mandarini e promesse. > l: E allora io con che pago?
k: Io voglio l’elefante! > T: Mai dirlo al mercante, piccolo. Adesso costa il doppio.
c: L’anno scorso il mercante si è tenuto il resto. > T: Era una mancia. > c: Non te l’avevo data.
#asta
T: Guardate che colori! > f: Guardo che prezzo.
T: Chi offre di più? Non fate i timidi, siamo in famiglia. > p: È proprio per quello.
T: A questo prezzo ci rimetto. > s: Le hai avute gratis. > T: Ci rimetto il cuore.
T: Un affare così capita una volta. > c: L’hai detto pure prima. > T: Allora due.
T: Guardatela bene, perché chi non compra se la sogna. > g: Io dormo senza sogni.
f: Scusa, è graffiata. > T: È vissuta.
p: Se offro io, non esce. Lo so già. > l: Allora offri tu, che così noi prendiamo le altre.
T: Sento odore di vincita. > n: È il caffè.
c: Il prezzo sale come le scale di casa mia. > n: E pure tu ti fermi al secondo piano.
s: Il prezzo giusto è molto più basso. > T: E la soddisfazione, dove la metti?
T: Io con questi soldi ci devo pagare il panettone. > c: Il panettone l’ho portato io! > T: E io devo ripagartelo.
k: Quanto fa in caramelle? > T: Troppe, per un bambino solo.
g: Offro! > n: Che cosa? > g: Da bere.
l: Datemi un minuto, sto calcolando. > s: Con le dita? > l: Con l’istinto. Le dita servono per la calcolatrice.
f: Il mercante parla troppo. > T: È compreso nel prezzo.
T: Va via, eh! La vedo che va via! > p: Pure la mia pazienza.
#buio
T: Queste non le mostro. Posso solo dire: beati voi. > f: E se sono brutte? > T: Beati voi lo stesso.
T: Carte coperte, signori. Chi ha coraggio? > p: Io ho paura di quelle scoperte, figurati.
T: Al buio! Come il primo appuntamento dei nonni. > g: C’era la luna. > n: C’era mia madre.
s: Comprare senza guardare non è razionale. > T: Neanche giocare con noi, eppure sei qui.
#rilancio
X: {o}! E non ne parliamo più. > T: Parliamone, invece.
X: {o}. Ma solo perché è Natale.
X: Vado a {o}. > c: Ma sei fuori? > X: Un po’.
X: Dico {o}. > T: Sento {o} da {x}! Chi sale?
X: {o}, e guardo negli occhi chi rilancia. > l: Io porto gli occhiali da sole.
X: Metto {o}. Le voglio e basta.
X: {o}! > n: Piano con i soldi, che poi piangi.
X: Facciamo {o}. > p: Mi hai tolto la parola di bocca. E la carta di mano.
X: {o}. Ultima offerta. > s: Hai detto così anche prima.
X: Ci sono anch’io: {o}.
#aggiudicata
T: Aggiudicata a {x}! Un applauso e fuori le monete. > X: Con calma. > T: Con le monete.
T: Venduta a {x}! Felicità in più, {o} monete in meno.
T: Tutto di {x}. > f: L’avrei presa io, a metà. > T: E io l’avrei tenuta.
T: Aggiudicata. {x}, è stato un piacere fare affari col tuo portafoglio.
T: E va a {x}! > p: La mia. > X: Era in vendita, zio. > p: Nel mio cuore no.
T: Venduta a {x} per {o}. Non si accettano ripensamenti. > X: Nemmeno piccoli? > T: Nemmeno.
#aggtu
T: Aggiudicata a {u}! Ottimo gusto. > s: L’ha detto a tutti. > T: Ma con {u} ero sincero.
T: Va a {u}! {o} monete, grazie. > c: {u} compra come me ai saldi.
T: Venduta a {u}! > f: Troppo. > l: Lo dici perché la volevi.
T: {u} si porta via il pezzo migliore! > n: Bravura. E adesso mangia qualcosa.
#nessuno
T: Nessuno? Nessuno?! Me la ricorderò, questa. > s: Allora che si fa? > T: La do via per niente a chi ha meno carte. Mi piange il cuore.
T: Che pubblico difficile. > c: Che prezzi difficili.
#esce
X: No! {k} no! > T: Mi dispiace. > X: Non è vero. > T: Non è vero.
X: Ecco, l’avevo pagata {k}! > s: Il passato non si rivende.
X: {k} era la mia preferita. > c: Fino a un minuto fa era la più brutta.
X: Addio, {k}. Eri di una bellezza inutile.
X: E una in meno. > p: Benvenuti nel mio mondo.
X: Chi ha mischiato? > T: Io. > X: Si sente.
X: Me lo aspettavo. > l: Hai detto una parola irripetibile. > X: Me lo aspettavo male.
X: Va bene, tanto avevo puntato su altro. > f: Su che cosa? > X: Non lo so più.
X: Passi {k}. Ma la prossima me la lasciate!
X: Io quella la volevo in salotto, incorniciata.
#esctu
T: {k}! Di chi è? > s: Di {u}. > T: Era, di {u}.
T: {k}. Chi piange? > l: {u}, con dignità.
c: Oh no, {u}, proprio {k}! > p: Vieni qua, ti insegno a perdere. È un’arte.
T: Salutiamo {k}, che era di {u}. > n: Non fa niente, tesoro. C’è il torrone.
f: Quella l’avevi pagata tanto, {u}? > s: Franco, che delicatezza.
#giro
T: Mischio il destino… e volto! > p: Voltalo dall’altra parte, il destino.
T: Trattenete il fiato. > g: A me lo trattiene già il maglione.
T: Un’altra che se ne va. Come i capelli di zio Peppe. > p: Ti ho sentito.
c: Più lentamente, che mi piace soffrire. > s: L’avevamo capito quando hai visto tutta la telenovela.
f: Quante ne restano? > s: Conta. > f: Speravo in qualcuno più simpatico.
T: Attenzione… attenzione… > k: Volta! > T: Il pubblico è impaziente.
l: Io lo sento: la mia è fra i premi. > T: Io lo so: chissà.
n: Volta piano, che si rovina la figura.
p: Le mie escono in ordine di prezzo. Prima le care.
s: Ormai le probabilità cominciano a essere interessanti. > l: Come tutto quello che dici, Sara. > s: Grazie. > l: Dicevo «come», non «quanto».
g: È uscita la mia? > n: Quale avevi? > g: Quella con la figura.
T: Vi vedo pallidi. Vi porto l’acqua? > f: Portaci i premi.
#senza
X: Basta, non ho più carte. > T: Ma hai ancora monete? > X: Sei senza cuore. > T: Ma con un listino.
X: Sono a mani vuote. > p: Siediti qui, che ti tengo il posto da un’ora.
X: Finite. Tutte. > l: Un record! > X: Quanto si vince, per il record?
#tusenza
c: {u} non ha più carte! > l: Il mercante può rimediare. > T: Il mercante rimedia sempre.
p: {u}, mani vuote? Vieni, facciamo il tifo contro Franco.
#compra
X: {u}, ti do {o} monete per {k}.
X: Senti, {u}: {k}, {o} monete. Subito, senza pensarci.
X: {u}, {k} sta male con te. Con me starebbe meglio. {o}?
X: {k}. {o} monete. E non lo dico agli altri.
X: Ti libero io di {k}: {o} monete, {u}, e dormi tranquillo stanotte.
X: {u}, ho sempre desiderato {k}. {o} monete e siamo amici per sempre.
#vende
X: {u}, vuoi {k}? {o} monete e te la incarto.
X: Mi separo da {k} per {o}. Solo perché sei tu, {u}.
X: {k}, quasi nuova: {o} monete.
X: {u}, ho un presentimento su {k}. Te lo vendo per {o}. > s: Se è un buon presentimento, perché lo vendi?
X: Mi servono monete: {k} per {o}?
#si
X: Affare fatto! > c: Fatemi capire chi ha imbrogliato chi.
X: Qua la mano. > s: Le monete, prima. > X: Che famiglia di ragionieri.
X: Così mi piace. > f: Io avrei chiesto di più.
X: Grazie. Non te ne pentirai. > l: L’hanno detto pure a me quando ho comprato la macchina.
X: Perfetto. Nessuno lo dica al mercante. > T: Il mercante è qui.
#no
X: Peccato. Ripasso più tardi, col prezzo più triste.
X: Come vuoi. Poi però non venire a piangere da me. > n: Da me può venire quando vuole.
X: Testa dura. È di famiglia.
X: Non insisto. > c: Insisterà.
X: Va bene, va bene. Era per scaldarsi.
#affari
X: Chi mi compra {k}? > p: Se la vuoi vendere, un motivo c’è.
c: Io e Franco ci siamo scambiati una carta. > s: E chi ci ha guadagnato? > f: Io. > c: Io.
l: Nonno, mi vendi la tua? > g: Quale? > l: Quella in mano. > g: Questo è un biscotto.
s: Mamma, non puoi pagare con i centrini. > c: Sono fatti a mano!
n: Nico, quanto hai pagato quella? > k: Tutto. > n: Tutto quanto? > k: Tutto tutto.
f: Vendo tutto a prezzo di costo. > s: Quanto costavano? > f: Dipende da chi compra.
#finale
T: Ed eccoci. Cinque carte coperte, cinque premi. Da questo momento si suda. > c: Aprite una finestra.
T: Restano solo loro. Chi ha una carta in mano, ha un premio. Quale, lo dice il mazzo. > p: E io lo guardo da lontano, come al solito.
T: Silenzio in sala. > g: Che ha detto? > n: SILENZIO!
#premio
X: Mia! È mia! {o} monete! > f: Ricontate.
X: {k}! Lo sapevo, lo sapevo! > c: Un attimo fa la vendevi.
X: {o} monete per {k}! > n: E adesso offri il gelato. > X: A gennaio? > n: A gennaio.
X: Grazie, grazie. Dedico {k} a chi non ci ha creduto. > l: Cioè a te.
X: {o} monete! E pensare che l’avevo presa perché stava bene col centrotavola.
#premiotu
T: {k}! E {k} ce l’ha… {u}! {o} monete! > p: Io lo dicevo. > s: Che cosa dicevi? > p: Niente, ma lo dicevo.
c: {u}! {k}! Corri, prima che Franco conti le monete! > f: Le ho già contate. Sono {o}.
n: Brava la mia creatura, {o} monete! > l: Adesso ci offre la pizza.
T: {k}, premio di {o} monete, a {u}. Il mercante si inchina. > k: Mi presti cinque euro?
#fine
T: La fiera chiude. Il mercante ringrazia e conta. > c: Il mercante sparecchia.
n: Rimettete le carte in ordine, che l’anno prossimo servono ancora. > l: Se il gatto non le mangia. > k: Il gatto è uscito al terzo giro.
p: Anche quest’anno ho fatto girare l’economia. > s: In una direzione sola.
g: Bello. E il mercante quando arriva? > n: L’anno prossimo, Gaetano.
f: L’anno prossimo il mercante lo faccio io. > c: L’hai già fatto. > f: E infatti avevamo guadagnato. > c: Avevi.
`;
// una battuta per ogni figura che esce
const F = `gatto|n: Il gatto! Quello vero dorme sui cappotti degli ospiti. > c: Sui cappotti neri, naturalmente.
gallo|p: Il gallo. Quello del vicino canta alle quattro. > l: Pure lui ha vinto più di te.
lanterna|c: La lanterna! Ne avevamo una così in cantina. > n: C’è ancora. È la cantina che non si trova.
maschera|l: La maschera. Chi se la toglie per primo? > s: Tu non puoi, è la tua faccia.
giraffa|k: Quanto è alta? > l: Come il conto della luce di zia Carmela.
veliero|g: Il veliero! Io sono stato in marina. > n: Sei stato alla Marina. Al mare.
mongolfiera|s: La mongolfiera. > l: Sale con l’aria calda. Come zio Franco. > f: Ho sentito.
luna|n: La luna. Quando è piena, vostro nonno si alza e mangia il formaggio. > g: È la luna, mica io.
sole|p: Il sole. Me lo ricordo.
fontana|c: La fontana. Vi ricordate Lello dentro la fontana della piazza? > l: Avevo caldo.
pesce|n: Il pesce! Quello di domani è già pulito. > p: Domani? Si mangia pure domani?
cigno|l: Il cigno. Elegante sopra, sotto nuota come un pazzo. > c: Come me la vigilia.
castello|f: Il castello. Come casa mia. > s: Hai un bilocale. > f: Con le torri lo diventa.
chitarra|l: La chitarra! Vado a prendere la mia? > c: No! > n: No! > s: Si è rotta. L’abbiamo rotta noi.
ombrello|c: L’ombrello! Il mio l’ha preso qualcuno a Pasqua. Non faccio nomi. Franco.
cappello|g: Il cappello! Ridatemelo. > n: Ce l’hai in testa.
rosa|n: La rosa. Senza spine non è una rosa. > g: Parla di sé.
cactus|l: Il cactus. L’unica pianta che resiste a zia Carmela. > c: Gli parlo! > l: Appunto.
fungo|p: Il fungo rosso. Bello e velenoso. Come le offerte di Franco.
civetta|c: La civetta. Guarda tutto e non dice niente. > s: Impara, mamma.
elefante|k: L’elefante! Era il mio preferito! > n: Quello non dimentica niente. Come me i compleanni.
treno|p: Il treno. In ritardo pure lui.
bicicletta|s: La bicicletta. Nonno, è vero che andavi al lavoro in bici? > g: Fino a quando me l’hanno rubata. Poi correvo.
orologio|c: L’orologio! Madonna, che ore sono? > n: È presto. > c: Mamma, è l’una. > n: Appunto.
chiave|n: La chiave. Quella della cantina, se qualcuno la trova… > l: Io non la cercavo.
corona|f: La corona. Finalmente una carta alla mia altezza. > c: Bassa?
campana|g: La campana! Questa l’ho sentita.
candela|c: La candela. Quelle profumate mi fanno starnutire. > l: Me ne hai regalate sei. > c: Appunto, così le ho date via.
ancora|l: L’ancora. > g: Ancora che cosa? > l: Niente nonno, è la figura.
faro|n: Il faro. Così vedo dove ho messo gli occhiali. > k: In testa, nonna.
tamburo|k: Il tamburo! Io ce l’ho! > c: Non più. > k: Dov’è? > c: In un posto felice.
teiera|s: La teiera. Qualcuno vuole una tisana? > p: Io voglio una carta che resti.
ciliegie|c: Le ciliegie. Una tira l’altra. > s: Come le tue storie.
uva|n: L’uva. A Capodanno dodici chicchi, ricordatevelo. > p: L’anno scorso mi sono fermato a nove, e si è visto.
farfalla|s: La farfalla. Che carina. > l: Ha detto una cosa dolce. Segnate l’ora.
tartaruga|f: La tartaruga. Lenta ma arriva. > l: Come le tue scuse.
lumaca|p: La lumaca. Mi ricorda la fila alle poste. > g: Belle, le file.
stella|n: La stella! Quella sull’albero pende. > c: È l’albero che pende.
mulino|l: Il mulino. Gira, gira e non va da nessuna parte. > s: Come la tua tesi.
trottola|k: La trottola! Ne voglio una! > n: Quella di legno era di tuo nonno. > g: E ancora mi gira la testa.`;
const via = /numer|cartell|fagiol|tombol|ambo|terno|quatern|cinquin|segna|panariell|\bT:/i;
export const TUTTE = [...CHI, ...Object.entries(copione(T)).flatMap(([k, L]) => L.map(x => ({ ...x, k }))), ...F.split('\n').map(x => { const [k, b] = x.split('|'); return { id: 'f-' + k, k: 'f-' + k, b }; }), ...['generale', 'presa'].flatMap(k => TOM[k].filter(x => !via.test(x.b)).map(x => ({ ...x, k: 'generale', id: 't' + x.id })))];
