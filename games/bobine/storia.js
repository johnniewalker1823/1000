// La notte: ogni bobina ha un'etichetta (ora, stanza, voci che si sentono) e le sue battute, «voce|frase». * = un rumore.
// La voce X è quella che nessuno conosce. L'ordine delle bobine è quello della notte; le etichette si ricavano sempre da ciò che si è già sentito.
export const VOCI = {
  V: { n: 'Voss', chi: 'il padrone di casa', col: '#e2a15f' }, I: { n: 'Ida', chi: 'sua moglie', col: '#c9a4e0' }, K: { n: 'Kessler', chi: 'apre casseforti', col: '#a9c0b6' }, R: { n: 'Rita', chi: 'la cantante', col: '#f07f8a' },
  T: { n: 'Tommy', chi: 'l’autista', col: '#7fc4ea' }, S: { n: 'Stark', chi: 'la pistola', col: '#e8685a' }, F: { n: 'Finch', chi: 'il medico', col: '#8fd19a' }, X: { n: 'Voce ignota', chi: 'nessuno sa di chi è', col: '#f3e3b0' },
  A: { n: 'Signora Aldrich', chi: 'la gioielliera', col: '#e6c06a' }, D: { n: 'Dobbs', chi: 'il magazziniere', col: '#9fb7c9' }, H: { n: 'Capitano Hale', chi: 'polizia', col: '#8fb0f0' }, M: { n: 'Sceriffo Moss', chi: 'ha trovato i corpi', col: '#d6a06a' }, P: { n: 'Signorina Pell', chi: 'batteva le etichette', col: '#e39ac0' },
};
export const SETTE = [...'VIKRTSF'], STANZE = { B: 'Camera', S: 'Studio', E: 'Ingresso', L: 'Salotto', C: 'Cucina', D: 'Cantina' }, ORE = [18, 19, 20, 21, 22, 23, 0, 1, 2, 3];
const b = (o, st, v, t) => ({ o, st, v: [...v].sort().join(''), t: t.trim().split('\n').map(r => { const i = r.indexOf('|'); return [r.slice(0, i).trim(), r.slice(i + 1).trim()]; }) });
export const BOBINE = [
  b(18, 'E', 'VIKR', `
V|Chiudete la porta, entra la neve. Tommy sta mettendo la macchina in garage.
R|La radio dice che stanotte chiudono la strada.
K|E Stark? L’abbiamo lasciato dal medico con un braccio fuori uso.
V|Arrivano insieme, prima delle sette. Il dottor Finch resta qui stanotte: ha visto troppo per tornare a casa.
I|Allora siamo in sette. Preparo i letti.
V|Alle sette vi voglio tutti in salotto, tutti e sette. Conto le pietre davanti a voi, così domani nessuno dice che ne manca una.
K|E chi non viene?
V|Chi non viene non ha la sua parte.`),
  b(19, 'L', 'VIKRTSF', `
V|Duecentoquaranta diamanti. Una mattina di lavoro.
T|Io non ho neanche spento il motore.
S|A me è costata una pallottola nel braccio.
F|Io sono qui solo per quella, sia chiaro.
V|Le pietre stanno nella mia cassaforte fino a mezzanotte. Poi brindiamo all’anno nuovo, si divide e ognuno va per la sua strada.
R|E la combinazione?
V|La so io e basta. Kessler, alle otto vieni con me nello studio. Le pesiamo noi due.
K|Porto la bilancia.
I|Si cena tardi. Alle otto mi servono due persone in cucina: Rita, Tommy, venite con me.
F|E noi due in camera, Stark, alla stessa ora. Quel braccio va ricucito.`),
  b(20, 'B', 'SF', `
F|Fermo. Ancora tre punti.
S|Mi dia qualcosa da bere.
F|Con questa medicina niente alcol fino a domani. Neanche un sorso.
S|E a mezzanotte brindo con l’acqua?
F|Come me. Non bevo da tre anni.
S|Alle nove devo andare nello studio. Voss vuole parlarmi da solo.
F|Io ho promesso a Kessler una partita a carte. Alle nove, in salotto, vicino al camino.`),
  b(20, 'S', 'VK', `
K|Il peso è giusto. Non manca niente.
V|Adesso chiudo io. Girati.
K|Harlan, una cassaforte così la apro in quattro minuti. Se volevo rubarle, non aspettavo te.
V|Lo so. Per questo ti pago.
K|Dietro i tuoi libri c’è un filo. Sottile, nuovo. Non è della luce.
V|Sarà del vecchio campanello.
K|Un vecchio campanello non ha fili nuovi. Questo va giù, verso la cantina. Alle dieci, finita la partita, scendo a vedere dove finisce.`),
  b(20, 'C', 'IRT', `
I|Tommy, le patate. Rita, i bicchieri belli, quelli per mezzanotte.
T|Per me niente vino, signora. Se devo guidare non bevo.
I|A mezzanotte bevono tutti. Porta fortuna.
R|Da quanto tempo siete sposati, lei e Harlan?
I|Da ventisei anni. Il dodici aprile. Lui usa quella data per tutto, così non la dimentica.
R|Che cosa romantica.
I|No, è solo pigro. Alle nove scendo in cantina a prendere le bottiglie. Voi due restate qui e finite i piatti.`),
  b(21, 'C', 'RT', `
T|Finalmente soli.
R|Parla piano. Se Harlan capisce che stiamo insieme, siamo nei guai.
T|Prendiamo la nostra parte e andiamo al mare. L’hai promesso.
R|Zitto. Senti? Sotto di noi, in cantina.
T|È la signora Ida. Cerca il vino.
R|E con chi parla? Quella è la voce di un uomo.
T|Harlan è nello studio con Stark. Kessler e il dottore giocano a carte. E io sono qui.
R|Allora in questa casa c’è qualcun altro.
T|Ne parliamo alle undici, in camera, quando nessuno ci cerca.`),
  b(21, 'S', 'VS', `
V|Qualcuno ha parlato. In gioielleria la guardia era al posto sbagliato, come se sapesse.
S|Chi è stato?
V|Rita lavorava lì da un mese. Alle dieci la voglio in questa stanza, da sola con me.
S|E il ragazzo? La guarda sempre.
V|Del ragazzo occupati tu. Alle dieci portalo in salotto e fallo parlare.
S|E se uno tocca la cassaforte?
V|Spari. Chiunque sia.`),
  b(21, 'L', 'KF', `
F|Ha la faccia grigia, Kessler. Da quanto prende quelle gocce?
K|Da quando ho un cuore malato. Giochi.
F|Perché è venuto stasera?
K|È l’ultimo colpo. Lo dico da dieci anni. E lei?
F|Debiti. Con Harlan.
K|Alle dieci la lascio solo, dottore. Devo guardare una cosa in cantina.
F|Io non mi muovo da qui. È l’unica stanza calda.
K|Sente odore di sigaretta? Strano. In questa casa non fuma nessuno, Ida non vuole.`),
  b(21, 'D', 'IX', `
X|Sei in ritardo.
I|Sono le nove in punto.
X|Per me sono le nove e dieci. Lo tengo avanti, così non arrivo mai tardi.
I|Da quanto tempo sei qui sotto?
X|Da ieri. Dietro il muro delle bottiglie c’è posto per me e per il registratore.
I|E adesso registra anche noi?
X|No. Il microfono della cantina lo stacco sempre, quando ci sono io.
X|Prendi. Dieci gocce in ogni bicchiere, a mezzanotte. Dormiranno fino a mezzogiorno.
I|Dormiranno e basta?
X|E basta. All’una scendi da me e mi racconti. Poi prendiamo le pietre e il primo treno. Metà per uno.`),
  b(22, 'D', 'KI', `
I|Cerchi qualcosa, Kessler?
K|Un filo. Parte dallo studio e finisce dietro quelle bottiglie.
I|È della caldaia. Harlan l’ha fatta cambiare.
K|E questa? Una sigaretta. È ancora calda.
I|Sarà di Tommy.
K|Tommy non fuma. Ida, qui sotto stasera c’è stato qualcuno.
I|Vieni su, fa freddo. Ti fa male al cuore.
K|Alle undici lo dico a Harlan, nello studio. E voglio che ci sia anche Stark, con la pistola.`),
  b(22, 'S', 'VR', `
V|Siediti. Per un mese hai lavorato in quella gioielleria. Con chi hai parlato?
R|Con te. Solo con te.
V|La guardia era al posto sbagliato.
R|Aveva cambiato turno. Succede. Se volevo venderti, adesso saresti in prigione.
V|Ti credo. Quasi.
R|Chiedi a tua moglie con chi parla in cantina.
V|Ida parla da sola da ventisei anni.
V|A mezzanotte tutti in salotto per il brindisi. Vi voglio guardare in faccia uno per uno.`),
  b(22, 'L', 'STF', `
S|Le chiavi della macchina, ragazzo.
T|Sono nel cassetto dell’ingresso.
S|E lì restano. Stanotte non esce nessuno.
T|Con le catene passo anche con questa neve.
S|Guardi sempre Rita.
T|Guardo anche te. Hai una bella faccia.
F|Basta così. Stark, si sieda, la ferita si riapre.
S|Lei pensi ai suoi debiti, dottore.
F|Alle undici vado in cucina a prendere dell’acqua. Ida sarà lì a preparare i bicchieri. Almeno lei è gentile.`),
  b(23, 'S', 'VKS', `
K|Un filo nuovo, una sigaretta calda. Harlan, questi sono microfoni. Qualcuno ci ascolta.
S|La polizia? Allora perché non sono già qui?
V|Perché chi ascolta non vuole arrestarci. Vuole le pietre.
K|Ed è in cantina.
S|Scendo e gli sparo.
V|No. Se uno di noi lo aiuta, voglio sapere chi è. A mezzanotte brindiamo, come se niente fosse. Poi chiudiamo le porte e cerchiamo.
K|Mi tremano le mani.
V|Bevi un bicchiere e ti passa.`),
  b(23, 'B', 'RT', `
R|Harlan sospetta di me.
T|E Stark di me. Siamo una bella coppia.
R|Sono passata davanti alla cucina. Ida contava delle gocce nei bicchieri. In tutti i bicchieri.
T|Io non bevo comunque.
R|Stanotte neanch’io. Il mio lo verso nella pianta.
T|Prendi tu la mia pistola. A me servono le mani per guidare.
R|All’una nell’ingresso. Prendiamo le chiavi e ce ne andiamo, con i diamanti o senza.`),
  b(23, 'C', 'IF', `
F|Scusi, cercavo dell’acqua. Che cosa mette nei bicchieri?
I|Una cosa per dormire. È per me.
F|Mi faccia vedere la boccetta. «Infermeria, nono distretto». Questa viene dalla polizia.
I|Me l’ha data un amico.
F|E quante gocce ha detto, il suo amico?
I|Dieci.
F|Con due si dorme. Con dieci non ci si sveglia più.
I|Il mio amico se ne intende.
F|Allora non è un suo amico.`),
  b(0, 'L', 'VIKRTSF', `
V|Buon anno a tutti. Al nostro ultimo lavoro.
K|Al mio di sicuro.
T|Io guido, niente vino.
S|Io ho la medicina.
F|Acqua anche per me, grazie.
V|Che bella compagnia. Allora bevo io per tutti.
R|Harlan? Harlan, che cos’hai?
F|Fatemi passare. Non respira. Neanche Kessler.
I|Dovevano solo dormire…
S|Qui c’è una persona sola che conosce i veleni. Lei viene con me nello studio, dottore.
R|Ida, il suo bicchiere è ancora pieno.`),
  b(1, 'S', 'SF', `
S|Parli. Chi la paga?
F|Nessuno. La boccetta ce l’aveva Ida, in cucina. C’è scritto «nono distretto».
S|Ida piange suo marito. Lei no.
F|Ragioni. Se volevo uccidere qualcuno, quel braccio lo lasciavo com’era.
S|Si allontani dalla cassaforte.
F|Non l’ho toccata! Aspetti!
*|Uno sparo.
S|E uno. Adesso il ragazzo. Sarà andato in garage.`),
  b(1, 'E', 'RT', `
T|Ecco le chiavi. Hai sentito? Hanno sparato, nello studio.
R|Andiamo via, subito.
T|Devo montare le catene. Dieci minuti, in garage. Tu resta qui e chiudi la porta.
R|E se arriva Stark?
T|La pistola ce l’hai tu.
R|Ti aspetto qui fino alle due.
T|Poi il mare. Te l’ho promesso.`),
  b(1, 'D', 'IX', `
I|Sono morti! Avevi detto che dormivano!
X|Abbassa la voce. Meno persone, meno problemi.
I|Mi hai usata.
X|Vent’anni al nono distretto. Sai che cosa mi hanno regalato? Un orologio. Stanotte mi pago da solo.
I|Stark è armato.
X|Stark cerca il ragazzo in garage. Alle due lo studio è vuoto. Ci vai da sola e apri la cassaforte.
I|E tu?
X|Con questo ginocchio, le scale le faccio una volta sola. Ti aspetto qui alle tre, con le pietre.`),
  b(2, 'E', 'RS', `
S|Il ragazzo non viene. L’ho trovato in garage.
R|Che cosa gli hai fatto?
S|Quello che ho fatto al dottore. Eravate tutti d’accordo.
R|Nessuno era d’accordo, stupido. C’è un uomo in cantina. È stato lui dall’inizio.
S|Metti giù quella pistola.
R|Prima tu.
*|Due spari.
R|Tommy voleva vedere il mare.
R|Sento Ida nello studio. Quando scende in cantina, le vado dietro. Voglio vedere in faccia quell’uomo.`),
  b(2, 'S', 'I', `
I|Parlo a te che ascolti. So che il microfono è qui, dietro i libri.
I|Dodici, quattro, trentatré. La nostra data. Harlan, sei sempre stato pigro.
I|Lui crede che il microfono della cantina sia staccato. L’ho riattaccato io, alle nove. Mi fido di lui come di mio marito.
I|Non dico il suo nome. Se esco viva, mi serve in debito con me.
I|Se non esco, avete la sua voce. Alle tre, in cantina.`),
  b(3, 'D', 'IRX', `
I|Ecco. Duecentoquaranta. Contale, se vuoi.
X|Mi fido. Brindiamo? È una bottiglia buona.
R|Ferma, Ida! Non bere!
I|Ho già bevuto.
X|E lei, signorina, stia attenta allo scalino.
*|Una caduta. Poi niente.
X|Ecco le luci dello spazzaneve. Così presto…
X|Le bobine sono troppe, non ci stanno in macchina. Prendo il registro: senza quello non trovano niente.
X|Stazione centrale, armadietto centodiciotto. E poi a letto. Domani mi chiamano, e devo sembrare sorpreso.`),
];
// telefonate e visite di oggi: arrivano dopo un certo numero di bobine sentite
const t = s => b(0, 'E', '', s).t;
export const INIZIO = t(`
A|Sette persone in una casa isolata dalla neve. La mattina dopo, sette morti. E i miei diamanti spariti.
A|La polizia aveva messo dei microfoni in sei stanze. C’è una bobina per ogni ora e per ogni stanza, ma solo se qualcuno parlava.
A|Per la polizia si sono uccisi fra loro. Io voglio sapere com’è andata davvero.
D|Le bobine sono tutte qui, ma il registro è sparito. Io ne prendo una solo con l’etichetta giusta: l’ora, la stanza e chi si sente parlare.
D|Tutti quelli che si sentono, e nessuno di troppo. Chi sta zitto non è sull’etichetta.
D|La prima la conosco a memoria: ore diciotto, ingresso. Voss, Ida, Kessler e Rita.`);
export const VISITE = [
  [5, t(`
H|Sono il capitano Hale. So che qualcuno ascolta le mie bobine.
H|Se sente una voce che non è dei sette, chiami me. Solo me.
H|Passo giovedì alle tre. Mi vedrà alle tre meno dieci: faccio sempre così.`)],
  [9, t(`
M|Sono lo sceriffo Moss. Quella mattina sono arrivato io, alle quattro, dietro lo spazzaneve.
M|Voss e Kessler in salotto. Il dottore nello studio. Tommy in garage, Stark nell’ingresso. Le due donne in cantina.
M|Impronte? Nevicava. Ma in garage c’era il segno di una seconda macchina.
M|Ho chiamato subito la città. Ventun anni di servizio, e una casa così non l’avevo mai vista.`)],
  [13, t(`
D|Ne vuole una? Fumo due pacchetti al giorno, non lo dica a nessuno.
D|I microfoni della casa li ho montati io, sa? Allora lavoravo per la polizia. Poi mi sono fatto male alla schiena.
D|Che ore sono? Io l’orologio non lo porto mai.`)],
  [16, t(`
P|Sono la signorina Pell. Le etichette le ho battute io, tutte.
P|C’era una voce senza nome. Ho chiesto in ufficio di chi fosse.
P|Il giorno dopo mi hanno mandata in pensione.`)],
  [19, t(`
H|Ancora Hale. Ha trovato qualcosa?
H|Vengo a prendere le bobine io, ma piano: con questo freddo il ginocchio non mi lascia in pace.
H|Oppure me le porti. Nono distretto, secondo piano.`)],
];
// di chi è la mano: per ogni morte, chi ha fatto il gesto
export const MANI = { V: 'I', K: 'I', F: 'S', T: 'S', S: 'R', I: 'X', R: 'X' }, DOVE = { V: 'L', K: 'L', F: 'S', T: 'G', S: 'E', I: 'D', R: 'D' }, SOSPETTI = [...'HMDP'], DESTINO = [...'AMH'];
export const FINALI = {
  giusto: { t: 'L’orologio del capitano', s: 3, f: t(`
A|Armadietto centodiciotto. Duecentoquaranta diamanti, non ne manca uno.
H|Dove avete preso quella voce? Il microfono era staccato.
A|Qualcuno l’aveva riattaccato. Si fidava di lei come di suo marito.
M|Vent’anni di servizio, capitano. Mi dia l’orologio.`) },
  meta: { t: 'Un furto e basta', s: 2, f: t(`
A|I diamanti c’erano. Il capitano ha confessato il furto.
A|Per i morti, invece, il suo avvocato ha trovato troppi errori nel racconto.
M|Fra otto anni è fuori.`) },
  altro: { t: 'La persona sbagliata', s: 1, f: t(`
A|Abbiamo arrestato la persona che mi ha indicato. Non sapeva niente dell’armadietto.
H|Succede. Quelle bobine si sentono così male.
A|Quando siamo arrivati alla stazione, l’armadietto era vuoto.`) },
  fuoco: { t: 'Uno scaffale solo', s: 1, f: t(`
H|Ottimo lavoro. Lasci pure tutto sul tavolo, ci penso io.
D|Stanotte il magazzino ha preso fuoco. Uno scaffale solo, il suo. Strano, no?
A|Il capitano Hale è andato in pensione. Dicono che ha comprato una casa al mare.`) },
};
export const TUTTE = [INIZIO, ...BOBINE.map(x => x.t), ...VISITE.map(x => x[1]), ...Object.values(FINALI).map(x => x.f)].flat();
// indizi: per ogni bobina, quali bobine già sentite bastano a scriverne l'etichetta (numeri nell'ordine qui sopra)
export const DA = [[], [0], [1], [1], [1], [4], [2], [2, 3], [4, 5], [3, 6, 11], [6], [6, 7], [9], [5], [11], [10], [15], [13], [8], [17, 16], [18], [18, 19]];
export const nome = o => o < 12 && o ? `Le ${o} di notte` : o ? `Ore ${o}` : 'Mezzanotte';
