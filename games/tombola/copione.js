// Quello che si dice a tavola. # = quando può capitare. Chi parla: n Titina, p Peppe, c Carmela, g Gaetano, l Lello, s Sara, k Nico, f Franco,
// T chi tira i numeri, X la persona di cui si parla ({x} il suo nome), U chi gioca ({u}). {v} chi ha vinto, {p} il premio, {n} il numero.
const T = `#inizio
n: Allora, tutti seduti? Chi manca? > c: Nessuno, mamma. > n: E perché c’è tutto questo silenzio?
c: Chi ha i fagioli? > k: Io! > c: Tutti? > k: Mi servono.
p: Io ve lo dico subito: quest’anno smetto. > l: Lo dici dal novantotto.
f: Cartelle nuove, per favore. L’anno scorso avevo quella col segno del sugo. > s: E ha vinto? > f: No, e lo so io perché.
g: A che si gioca? > n: A tombola, Gaetano. > g: Ah. E chi vince? > n: Siediti.
s: Regole: niente scambi di cartelle a partita iniziata. > l: Perché guardi me? > s: Perché mi ricordo.
k: Posso tirare io? > c: L’anno scorso hai tirato i numeri addosso al gatto.
l: Signore e signori, benvenuti alla rovina di zio Peppe. > p: Ridi, ridi.
c: Prima di cominciare: i telefoni nella ciotola. > s: Aspetto un messaggio. > c: Di chi? > s: …Nella ciotola.
n: Un attimo, che cambio gli occhiali. Questi sono da vicino. > l: E la cartella dov’è? > n: Vicino. Allora vanno bene.
T: Mischio. Sentite che bella musica. > p: A me sembra una marcia funebre.
f: Il piattino lo tengo io. > c: Il piattino lo tiene mamma. > f: Era un’offerta gentile.
#poco
p: Tre numeri e già non ne ho uno. > s: Sono usciti tre numeri, zio. > p: Appunto.
k: Ho vinto? > s: Ti serve un ambo, Nico. Due sulla stessa riga. > k: Li ho su due righe diverse. > s: Allora no.
l: Io sento che è la mia sera. > c: L’hai detto pure al concorso.
f: Mischia bene, che stanno tutti attaccati. > T: Vuoi venire tu? > f: Volentieri. > T: No.
g: Ha già vinto qualcuno? > n: Non abbiamo quasi cominciato. > g: Mi sembrava.
c: Piano, piano, che devo guardarne tre. > s: Mamma, chi ti ha detto di comprarne tre? > c: Il cuore.
l: Fateli respirare, questi numeri. > T: Ne ho novanta, quanto devono respirare?
n: I primi numeri sono per gli impazienti, gli ultimi per i fortunati. > p: E in mezzo ci sto io.
#tiro
p: Ma che numeri stai tirando fuori? > T: I numeri da uno a novanta!
f: Ma li stai mischiando? > T: No, li sto accarezzando.
l: Tira un numero bello. > T: Sono tutti belli, è la tua cartella che è brutta.
c: Più forte, che nonno non sente! > g: Io sento benissimo. > c: Allora che numero è? > g: Quello di prima.
s: Puoi ripetere? > T: No, è una cosa che capita una volta sola nella vita. > s: Il numero. > T: {n}.
p: Per favore, metti la mano più in fondo. > T: Se la metto più in fondo tocco il pavimento.
k: Tira il mio! > T: E quale sarebbe? > k: Tutti quelli che mi mancano.
f: Fai vedere il numero. > T: Eccolo. > f: E se era un sei girato? > T: C’è la righetta sotto, Franco. C’è dal 1950.
l: Io ti pago, se tiri il cinquantacinque. > T: Quanto? > l: Un mandarino. > T: Mi offendi. Facciamo due? > s: Vi sento.
c: Madonna, che lentezza. > T: Se vado veloce vi lamentate, se vado piano vi lamentate. > c: Vedi che ci conosci?
p: Ti sei dimenticato la mia decina. > T: La tua decina è in ferie.
n: Tiralo con dolcezza, che i numeri sentono. > l: Nonna, i numeri non sentono neanche nonno.
f: Chi ha dato il panariello a te, si può sapere? > T: Una votazione democratica. > f: Io non ho votato. > T: Ecco perché era democratica.
s: Hai già detto il numero? > T: Sì. > s: Quando? > T: Mentre chiedevi se l’avevo detto.
l: Dammi una soddisfazione. > T: Sei la persona più simpatica del tavolo. > l: Intendevo un numero.
p: Sono sicuro che i miei sono rimasti incollati sul fondo. > T: Controllo. No, sul fondo c’è un pistacchio.
k: Posso guardare dentro? > T: No. > k: Posso guardare dentro adesso? > T: No.
c: Il numero, tesoro, poi la smorfia, poi il commento. In quest’ordine. > T: Zitti voi e io li dico in ordine.
f: Secondo me li leggi prima. > T: Se li leggessi prima, starei vincendo.
g: Bravo, tira bene. > T: Grazie, nonno. > g: Come si chiama questo gioco?
p: Io cambierei chi tira. > T: Io cambierei chi perde.
l: Questo numero era usurato, si vede. > T: Pure la battuta, Lello.
n: Quando tirava la buonanima di mio padre, usciva sempre la quaterna a me. > c: Mamma, perché barava per te. > n: Era un uomo innamorato della famiglia.
s: Sono usciti più pari che dispari. > T: Vuoi un grafico? > s: Se c’è, sì.
#generale
c: Mandarini? Chi vuole i mandarini? > l: Le bucce servono a me per segnare. > c: Così li mangi tu e le bucce le usi tu. > l: Un sistema perfetto.
p: Io non gioco per vincere. > f: Si vede.
n: Avete mangiato? > c: Mamma, siamo a tavola da mezzogiorno. > n: Appunto, è passato tempo.
g: Chi ha aperto la finestra? > n: Nessuno. > g: Allora è lo spirito del Natale. > n: È lo spiffero della porta.
c: Sapete chi ho incontrato dal fruttivendolo? > s: No, ma fra poco sì. > c: La moglie di Tonino. Da sola. > n: Ah. > c: Ah, dico io.
k: Quanto manca? > s: A che cosa? > k: A tutto.
l: Questa me la segno. > s: Che cosa? > l: Niente, è per far preoccupare Franco. > f: Che cosa si è segnato?
f: Qualcuno ha spostato i miei fagioli. > k: Erano ceci. > f: Perché «erano»?
p: Io ho smesso di credere nelle cartelle. Credo solo nel dolce.
n: Chi vuole il torrone? > g: Quello morbido. > n: Quello morbido l’hai finito tu ieri. > g: Allora mi ricordo bene che era buono.
c: Lello, ma la fidanzata? > l: Zia, mi manca solo il trentuno. > c: Non cambiare discorso. > l: È l’unico discorso che ho.
s: Hai segnato un numero che non è uscito. > l: L’ho segnato in anticipo. > s: Non funziona così. > l: Che mancanza di fiducia nel futuro.
f: Io ho un metodo. > s: Quale? > f: Se te lo dico non funziona più. > p: E adesso funziona? > f: No.
g: Ai miei tempi si giocava con i sassolini. > k: E non vi annoiavate? > g: No, li tiravamo.
c: Chi ha il telecomando? > n: Nessuno accende niente. > c: Volevo solo il volume. > n: Il volume qui siete voi.
l: Un brindisi ai presenti. > n: E agli assenti. > c: Gli assenti hanno fatto una scusa ridicola. > l: E alle scuse ridicole!
k: Se vinco compro un cane. > c: Se vinci compri un quaderno.
p: Il segreto è non guardare la cartella. > f: E come fai a segnare? > p: Appunto, non segno mai niente.
n: Sara, sei troppo magra. > s: Nonna, ho mangiato la lasagna due volte. > n: Due volte poca.
f: La prossima partita raddoppiamo la posta. > c: La prossima partita prendi tu il caffè per tutti.
c: Attenti alla tovaglia, è quella buona. > l: E noi saremmo gli invitati buoni? > c: Attenti alla tovaglia.
g: Che ore sono? > s: Le nove. > g: Di sera? > s: Nonno, è buio. > g: D’inverno non vuol dire niente.
l: Facciamo che chi perde lava i piatti. > p: Perché mi guardi? > l: Per organizzarmi.
n: Mi raccomando, chi vince non si vanta. > l: E se vince Franco? > n: Soprattutto.
c: Ma l’avete vista la vicina? Ha messo le luci anche sull’antenna. > s: Mamma, le hai messe pure tu. > c: Le mie sono sobrie.
k: Ho freddo. > c: Mettiti il maglione. > k: Ho caldo. > c: Hai le idee chiare, tu.
s: Io dico solo che la probabilità è uguale per tutti. > p: Dillo alla mia cartella.
l: Zio, ti vedo pallido. > p: È la luce. > l: È la cartella.
n: Una volta la tombola si faceva pure con i vicini. > c: Poi hanno vinto. > n: E non si è fatta più.
f: Ho una riga che fa paura. > s: Quanti numeri? > f: Uno. Ma ben messo.
c: Chi mi passa le noci? > l: Lo schiaccianoci è rotto. > c: Dall’anno scorso! > l: Allora non sono stato io, quest’anno.
p: Mia moglie ha fatto bene a restare a casa. > c: Ha detto che aveva mal di testa. > p: Ha detto che aveva mal di me.
g: Questa sedia scricchiola. > n: Non è la sedia.
k: Perché si usano i fagioli? > n: Perché le lenticchie scappano.
s: Avete visto quanti messaggi di auguri con lo stesso gattino? > c: Il mio era con la renna. > s: Era lo stesso gattino vestito da renna.
f: Quando ho comprato la macchina nuova… > l: Ecco, l’ha detto. Chi aveva «entro le nove»?
n: Io voglio solo che stiate bene. E che qualcuno mi aggiusti la tapparella. > p: Che numero è uscito? > n: Vedi come scappano.
l: Io ho lo sguardo del vincitore. > s: Hai lo zucchero a velo sul naso.
c: Se suona il citofono non ci siamo. > f: Chi aspetti? > c: Nessuno, ma non ci siamo.
p: Il prossimo anno la facciamo da me, la tombola. > n: E chi cucina? > p: Allora la facciamo qui.
g: Mi è venuta fame. > c: Papà, hai la bocca piena. > g: E infatti mi è venuta.
s: Lello, togli il gomito dalla mia cartella. > l: Le portavo fortuna. > s: Le portavi salsa.
f: La statistica dice che tocca a me. > s: Io studio statistica. Non dice così. > f: La tua no.
n: Chi ha lasciato la luce del corridoio accesa? > g: Io, per i ladri. > n: Per farli venire? > g: Per farli vedere.
k: Nonno, è vero che hai fatto la guerra? > n: È del quarantotto, Nico. > g: Ho fatto le file alla posta. Peggio.
l: Se vinco, porto tutti a cena. > s: L’hai detto anche l’anno scorso. > l: E ho vinto? > s: Sì. > l: Che memoria antipatica.
c: Il panettone lo tagliamo adesso o dopo? > p: Adesso. > g: Adesso. > k: Adesso. > c: Allora dopo.
p: Qualcuno mi ha guardato male la cartella. > f: Io non credo a queste cose. > p: Chi ha detto che eri tu? > f: …
s: Nonna, hai due fagioli sullo stesso numero. > n: Uno è di scorta.
c: Mi sembra di sentire odore di bruciato. > n: Sono le candele. > c: Mi sembra di sentire odore di candele.
l: Vi ricordate quando zio Peppe ha fatto tombola? > s: No. > c: No. > p: Nemmeno io.
f: A me la fortuna mi rispetta. > l: Sì, mantiene le distanze.
g: Ragazzi, che bella famiglia. > n: Gaetano! > g: Che ho detto? > n: Niente. Dillo più spesso.
k: Se metto il dolce sulla cartella, vale come fagiolo? > s: Quanto è grande il dolce? > k: Copre tutta la riga. > s: Allora no.
n: Peppe, siediti dritto. > p: Mamma, ho cinquantotto anni. > n: E la schiena di uno di ottanta.
c: Io non dico niente. > s: Grazie. > c: Però una cosa la dico.
l: Silenzio, sto pensando. > s: Che cos’è questo rumore? > l: Appunto.
f: Io le cartelle le ho scelte a occhio. > p: Quale? > f: Tutti e due, gli occhi! > p: No, dicevo quale cartella.
#presa
c: Peppe, ma tu respiri fra una lamentela e l’altra? > p: Solo col naso.
s: Zio, hai detto «mai» sedici volte. > p: Le conti? > s: Diciassette, con quella di prima.
l: Franco, è nuovo quel maglione? > f: Sì, perché? > l: No, no. Coraggioso.
f: Lello, la battuta era tua o l’hai trovata nel panettone? > l: Nel panettone. Con i canditi.
n: Lello, tagliati quei capelli. > l: Nonna, sono di moda. > n: Dove?
p: Sara, tu che sei laureata, quando vinco? > s: Zio, non è quella laurea.
c: Franco si crede furbo. > f: Io sono furbo. > c: Ecco.
l: Nico, chi è il cugino preferito? > k: Sara. > l: Ti ho regalato il robot! > k: Era senza pile.
k: Zio Peppe, perché sei sempre triste? > p: Io? Questa è la mia faccia allegra.
g: Lello, quando ti sposi? > l: Nonno, pure tu? > g: No, è che ho un vestito che mi va ancora per poco.
s: Mamma, hai finito di dire i fatti di tutti? > c: Mi mancano due palazzi.
f: Sara, tu non ridi mai? > s: Rido dentro. > l: E non facciamo entrare nessuno.
n: Franco, mangia piano. > f: Finisce! > n: Ce n’è per tre giorni. > f: Lo dicevi anche del tiramisù.
l: Zia, la ricetta della parmigiana? > c: È un segreto. > n: È la mia, gliel’ho data io. > c: È un segreto di famiglia.
p: Quando ero giovane ero fortunato. > n: Quando eri giovane non pagavi tu le cartelle.
s: Lello, le bucce nel piatto. > l: Sono la mia riserva strategica.
c: Gaetano sta dormendo. > g: Sto guardando la cartella a occhi chiusi.
k: Lello, sai fare un trucco di magia? > l: Faccio sparire questo mostacciolo. > c: L’ha fatto già tre volte.
f: Io quest’anno ho deciso di essere più generoso. > c: Allora il piattino passalo. > f: Da gennaio.
n: Peppe, il dottore che ha detto? > p: Di evitare le emozioni. > l: Allora qua sei al sicuro.
l: Franco ha contato i premi tre volte. > f: Controllavo. > l: Il risultato è cambiato? > f: No, ed è sospetto.
c: Sara, quel ragazzo dell’altra volta? > s: Quale? > c: Allora sono due!
g: Peppe mi somiglia. > n: Non dirlo che ci rimane male. > p: Chi, io o lui?
s: Zio Franco, quella è la cartella di zia Carmela. > f: Lo so. La sorveglio.
#secco
X: Niente. Non ne esce uno. > T: Hai provato a girare la cartella? > X: Dall’altra parte è bianca. > T: Appunto, cambia poco.
X: La mia cartella è in sciopero.
X: Qualcuno mi spiega perché ho comprato proprio questa? > l: Perché era l’ultima. > X: Un motivo c’era.
X: È mezz’ora che non segno niente. > s: Sono quattro minuti. > X: Di sofferenza vale mezz’ora.
X: Mi si sono addormentati i fagioli.
X: Io ormai guardo e basta, come al cinema. > c: Al cinema però si sta zitti.
X: Non è possibile, questi numeri non esistono. > n: Esistono, esistono. Sono sulle cartelle degli altri.
X: Scusate, ma nella mia cartella ci sono numeri normali? > s: Fammi vedere. Sì. > X: Peccato, speravo in un errore.
X: Se esce un altro numero che non ho, me ne vado. > T: Mischio subito.
X: Datemi un numero. Uno. Anche usato.
X: Ho i fagioli nuovi, mai toccati. > c: Rimettili nel sacchetto, almeno domani li cuociamo.
X: Io questa cartella la conosco: è quella dell’anno scorso. > n: Pure la faccia che fai è quella dell’anno scorso.
X: Ma siamo sicuri che dentro ci siano tutti? > T: Novanta. Contati. > X: Da chi? > T: Da Nico. > X: Ecco.
X: Mi vendo la cartella a metà prezzo. > l: Un terzo. > X: Affare fatto. > s: Non si può!
X: Chiamate un prete. > n: A quest’ora sta giocando a tombola pure lui.
X: Ho capito il trucco: non devo volerlo. Non lo voglio. Non lo voglio. > T: E infatti non è uscito.
#uno
X: Me ne manca uno! Uno! > c: Quale? > X: Non lo dico, che porta male. > l: È il {q}, si vede da qui.
X: Fermi tutti. Nessuno respiri. > k: Neanche io? > X: Tu piano.
X: Il {q}. Solo il {q}. È chiedere tanto? > T: È chiedere il {q}.
X: Se esce adesso faccio il caffè per tutti. > g: Tirate quel numero, che mi va un caffè!
X: Ce l’ho sulla punta della cartella.
X: Cambiate argomento, che mi manca un numero e sudo. > c: Sapete della moglie di Tonino?
X: Guardate le mie mani, tremano. > n: Mangia qualcosa.
X: Tieni la mano ferma e pesca col cuore. > T: Col cuore pescherei i miei.
X: Uno solo. > p: Pure a me ne manca uno solo. Di riga in riga.
X: Io sono qui, tranquillità assoluta. > s: Ti stai mangiando un fagiolo crudo.
X: Lo sento, è il prossimo. > f: L’hai detto anche del precedente.
X: Zitti, che adesso esce. > T: Un momento, mi gratto il naso. > X: ADESSO?
X: Se non esce, giuro che non gioco più. > n: Non si giura a Natale. > X: Allora lo prometto forte.
X: Nonna, dimmi una preghiera corta. > n: Il {q}. È la più corta che so.
#tusecco
l: {u}, ti vedo in pensiero. > c: Lascia stare, che la fortuna gira. > p: Gira al largo.
n: {u}, vuoi cambiare posto? Vicino al termosifone si vince di più. > c: Quello è il mio posto!
k: {u}, i tuoi numeri dormono? > n: Nico, non si dice. Però dormono.
p: {u}, eccoti nel club. Le riunioni sono a ogni festa.
f: {u}, se vuoi compro io la tua cartella. A poco. > s: Non dargli retta.
g: Coraggio, {u}. Io una volta ho vinto con l’ultimo numero. > n: Era un ambo, Gaetano. > g: L’ultimo ambo.
c: {u}, mangia uno struffolo, che i numeri vengono. > s: È scientifico? > c: È di mia madre.
s: {u}, tranquillità: fra poco la media si riequilibra. > l: Traduco: speriamo.
#tuuno
c: Attenti a {u}, che gliene manca uno! > f: Come fai a saperlo? > c: Io so tutto.
l: {u} non parla più. Brutto segno. > p: Per noi.
f: Io dico solo che a {u} manca un numero. Lo dico per tutti.
n: {u}, respira. > k: Io ho visto qual è! > n: E stai zitto.
s: {u}, ti manca il {q}, vero? Non rispondere.
p: Ecco, adesso vince {u}. L’ho visto nella mia cartella: è vuota.
#vicini
T: Ancora vicino a quello di prima! > f: Non li hai mischiati! > T: Li ho mischiati così bene che si sono messi in ordine.
l: Escono in famiglia, stasera. > n: Come noi.
f: Un altro della stessa decina. Io qualche domanda me la farei. > T: Falla. > f: Hai mischiato? > T: Prossima domanda.
s: Due di fila nella stessa colonna: capita più spesso di quanto sembri. > p: Agli altri.
c: Si vogliono bene, questi numeri. > l: Vengono pure insieme al ristorante.
p: Tutti lì, tutti lì! E le altre colonne che sono, figlie di nessuno?
#tardi
g: Ne mancano ancora tanti? > T: Meno di prima. > g: Ah, bene.
f: Adesso si fa sul serio. > s: E prima? > f: Prima era riscaldamento.
c: A questo punto della sera mio cognato faceva sempre tombola. > n: Pace all’anima sua. > c: Mamma, si è trasferito a Modena.
l: Sento odore di tombola. > n: È il ragù di domani.
p: Il panariello è mezzo vuoto, come me. > n: Tu sei mezzo pieno, di struffoli.
k: Sto per vincere! > s: Ti mancano sei numeri. > k: Solo sei!
n: Tiratemi un numero buono, che poi devo mettere le lenticchie in ammollo.
T: Pochi numeri ancora, signori. > f: Piano, adesso. Piano. > c: Prima volevi veloce! > f: Prima perdevo tranquillo.
l: Chi non ha ancora vinto niente? > p: Alzo le mani per non stancarmi dopo.
s: Statisticamente entro dieci numeri qualcuno la fa. > g: Che cosa? > s: Tombola, nonno. > g: Ah, bello! E quando si gioca?
c: Io ho i crampi al dito dei fagioli.
f: Nessuno si alzi dal tavolo. > k: Devo fare pipì. > f: Nessuno tranne Nico.
#vinto
X: {p}! {p}! Fermi con le mani! > s: Controlliamo. Sì, è giusto. > p: Figuriamoci.
X: {p}! L’avevo detto io! > c: Non l’hai mai detto. > X: L’avevo pensato forte.
X: Scusate se disturbo: {p}. > f: Fa pure l’elegante.
X: {p}! Zitti tutti, voglio sentire il rumore dei soldi. > l: Sono quattro monete. > X: Suonano benissimo.
X: E questo è {a}! > T: Fammi vedere. Numero, numero, numero… Bene. Purtroppo.
X: {p}! > p: Ma come? Me ne mancava uno! > s: Zio, te ne mancavano tre.
X: Ho fatto {p}. Non lo volevo dire per non farvi rimanere male. > l: Che cuore. > X: Il piattino, grazie.
X: {p}, signori! Offro da bere. > n: Il vino è mio. > X: Offro il vino di nonna!
#dopo
f: Quello era il mio premio. > s: Perché tuo? > f: Ci ero affezionato.
p: Vince sempre chi non ne ha bisogno. > c: Come fai a saperlo? > p: Perché io ne ho bisogno.
l: Un applauso a {x}. Breve, che mi fanno male le mani.
c: Bravi quelli che vincono e bravi quelli che sparecchiano. > l: Che numero è uscito?
n: L’importante è stare insieme. > f: E il prossimo premio.
k: Anch’io volevo vincere! > n: Vieni qua, che ti do un torroncino. > p: E a me?
s: Sto tenendo il conto delle monete di {x}. > X: Non tenerlo.
g: Ha vinto {x}? Bene, bene. Chi è {x}?
#vintotu
c: Ma guarda {u}, in silenzio, in silenzio… > l: Le acque chete.
p: {u}, ti ho sempre voluto bene. Mi presti qualcosa?
f: Controllate la cartella di {u}. > s: Controllata. > f: Ricontrollate.
n: Brava la mia creatura! Lo dicevo io, che {u} ha la mano buona. > c: Mamma, lo dici a tutti. > n: Ma a {u} ci credo.
l: {u}, i soldi non fanno la felicità. Dalli a me che ci sto attento io.
k: {u} ha vinto! {u} ha vinto! Mi compri un cane? > c: Nico!
g: Bravura, bravura. Ai miei tempi al vincitore si dava il posto vicino alla stufa. > c: Non ci provate.
s: Regolare. Ho verificato tre volte. > f: Verifica la quarta.
#falso
s: Aspetta, fammi vedere… No, {u}. Quello non è uscito. > l: Bel tentativo, però!
f: Lo sapevo! Lo sapevo! > c: Franco, siediti. È solo un numero letto male.
n: {u}, tesoro, ti presto gli occhiali? > g: Quelli sono i miei.
p: Per un momento ho avuto paura. Poi mi sono ricordato che perdo comunque.
l: Falso allarme, riprendete i vostri mandarini.
c: Ancora no, {u}. Mangia qualcosa, che vedi doppio.
#persa
s: {u}, ma quello non era {p}? L’avevi sulla cartella. > f: Troppo tardi! Chi dorme non piglia pesci. > n: Franco, che brutto carattere.
c: {u}! Avevi {p} e non hai detto niente? > l: Signorilità.
p: {u} ha lasciato passare {p}. Finalmente qualcuno come me.
#ripete
s: Questa la dici ogni anno.
c: L’hai già detta, questa. > l: E ha fatto ridere già allora?
f: Ancora con questa? > n: Lasciatelo dire, le cose belle si ripetono.
k: L’ha detta anche prima!
l: Questa la conosco. Finisce che nessuno ride.
n: Sempre la stessa. Come il presepe: guai se cambia.
p: Ecco la replica.
c: Se la dice un’altra volta, la incornicio.
s: Tengo il conto, eh. Di quante volte l’avete detta.
g: Bella, questa! Nuova? > n: Sì, Gaetano. Nuova.
#tombola
X: Tombola! TOMBOLA! > c: No! > f: No! > p: Ma certo. > k: Rifacciamo! Rifacciamo!
X: Tombola. > p: L’ha detto piano. Forse scherza. > s: Non scherza. È giusta.
X: Tombola, signori miei! > l: Ha rovesciato i fagioli dalla gioia. > n: Raccoglieteli, che sono per domani.
#fine
n: Un’altra? > c: Mamma, è tardi. > n: Un’altra. > c: E un’altra, va bene.
p: Io smetto. Definitivamente. > l: A Capodanno alla stessa ora? > p: Porto io le cartelle.
f: Le monete le rimetto a posto io. > c: Le contiamo prima, durante e dopo.
g: Bella partita. Quando si comincia? > n: Vieni, Gaetano, che ti copro.
k: Non ho sonno. > c: Ha gli occhi chiusi. > k: Li sto riposando.
l: Allora, chi mi aiuta con i piatti? … Come immaginavo.
`;
// domande per chi gioca: due risposte brevi, e come reagisce la tavola
const D = `c: {u}, ma tu quando ci porti qualcuno a cena?|Presto, zia|c: Presto quando? Prendo il calendario.|Prima vinco|l: Allora campa cavallo.
p: {u}, dimmi la verità: secondo te porto sfortuna?|Un pochino|p: Lo vedete? Pure {u}.|Ma no, zio|p: Grazie. > l: Intanto {u} si allontana di una sedia.
k: {u}, mi fai vedere la tua cartella?|Guarda pure|k: Che brutta! > n: Nico!|Segreto|k: Allora è bella. L’ha detto lo zio Franco.
f: {u}, facciamo a metà se vinciamo?|Va bene|f: Perfetto. Siete tutti testimoni. > s: Di che cosa? Io non ho sentito.|Scordatelo|f: Era per educare al risparmio.
n: {u}, hai mangiato abbastanza?|Sì, nonna|n: Allora ti metto da parte solo due porzioni.|Un altro po’|n: Questa è una persona che capisce la vita!
l: {u}, dimmi se fa ridere: perché il novanta ha paura?|Perché?|l: Perché dopo di lui non c’è più nessuno! > s: Lello, basta.|La so già|l: Peccato. L’avevo anche provata allo specchio.
s: {u}, stai segnando anche gli ultimi due numeri?|Sì, tutto|s: Bene. Almeno siamo in due.|Un attimo!|s: Ecco, lo sapevo. Guarda bene.
g: {u}, tu di quale famiglia sei?|Nonno, sono io!|g: Ma certo! Scherzavo. > n: Non scherzava.|Dei vicini|g: Ah, brave persone. > n: Gaetano!
c: {u}, tu lo sai della moglie di Tonino?|No, racconta|c: Finalmente qualcuno interessato! Allora, martedì… > s: Mamma, il numero!|Non voglio saperlo|c: E fai male. È una bella storia.
p: {u}, me lo presti un numero?|Quale vuoi?|p: Uno che esce. > l: Esigente.|Sono contati|p: Pure i miei. Sono contati zero.
l: {u}, scommettiamo un mandarino che vince Franco?|Ci sto|f: Sento il mio nome. > l: Parlavamo bene di te, è finita subito.|Non scommetto|l: Persona saggia. Allora me lo mangio.
n: {u}, me lo leggi questo numero? È un sei o un nove?|Un sei|n: Lo dicevo io. > c: Mamma, è un sessantasei.|Un nove|n: Allora l’ho segnato giusto. > s: Fammi controllare, nonna.
f: {u}, ma tu hai fiducia in chi tira?|Totale|T: Grazie, {u}. Il prossimo te lo dedico.|Mica tanto|T: Bene. Ingratitudine a tavola, come in ogni Natale.
c: {u}, che ne pensi del mio centrotavola?|Bellissimo|c: L’ho fatto io! > s: L’hai comprato. > c: L’ho scelto io!|Copre i numeri|c: E sposta la cartella, no? Il centrotavola resta lì.
k: {u}, se vinci mi dai un euro?|Affare fatto|k: {u} deve vincere! Tutti tifano {u}!|Mezzo|k: Sessanta centesimi. > f: Questo ragazzo farà strada.
g: {u}, che numero è uscito?|L’ultimo che hanno detto|g: Ah, quello! Non ce l’ho.|Il novanta|g: Mamma mia. La paura! > n: Non fategli gli scherzi.`;
export const NOMI = { n: 'Nonna Titina', p: 'Zio Peppe', c: 'Zia Carmela', g: 'Nonno Gaetano', l: 'Lello', s: 'Sara', k: 'Nico', f: 'Franco' };
export const taglia = t => t.split(' > ').map(x => { const m = x.match(/^([a-zA-Z]|\{x\}): (.*)$/s); return m ? [m[1] === '{x}' ? 'X' : m[1], m[2]] : ['l', x]; });
export const COP = {}; { let k = '', i = 0; for (const x of T.trim().split('\n')) { if (x[0] === '#') { k = x.slice(1); i = 0; COP[k] = []; } else COP[k].push({ id: k + i++, b: x }); } }
COP.domanda = D.split('\n').map((x, i) => { const [q, a, ra, b, rb] = x.split('|'); return { id: 'domanda' + i, b: q, r: [[a, ra], [b, rb]] }; });
