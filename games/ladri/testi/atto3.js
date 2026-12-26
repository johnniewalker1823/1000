// Atto terzo: casa Finch, la cella. Atto quarto: la piazza e i finali.
export default `
## palazzo.arrivo
_: La sera stessa, davanti al palazzo.
[atto:3] [vai:piazza]
ottoline: Le lettere e la campana le tengo io. Lei tenga le mani in tasca, come al solito.
perpetua: Io entro da sopra. Tu entra da dove ti fanno entrare.
milo: E da dove mi fanno entrare?
perpetua(contento): Tu parla con qualcuno. Di solito finisce che ti danno qualcosa.

## perpetua3.ciao
perpetua: Sono ancora qui solo perché il tetto è pieno di piccioni. Appena si addormentano, salgo.
--
perpetua: Tarr. Dimmi.
## perpetua3.oca
> L'oca fa troppo rumore.
perpetua: Il giudice, di notte, le metteva un cesto sulla testa. L'ho visto dal tetto. Un secondo prima urlava, un secondo dopo dormiva in piedi.
milo: Non ho un cesto.
perpetua: Neanche il giudice ha sempre avuto un'oca. Uno si adatta.
[!cesto]
## perpetua3.dentro
> Come faccio a entrare?
perpetua: Dal portone passano gli invitati. Dalla cucina passa la roba da mangiare. Tu non hai l'invito.
Tutti e due guardiamo Clotilde. Clotilde guarda noi.
clotilde: Onk.
## perpetua3.via
> A dopo, dentro.
perpetua: Io ci sarò già.

## ottoline3.ciao
ottoline: Io faccio il palo. Non lo facevo dai vent'anni, e mi hanno già salutata in nove.
--
ottoline: Entri, signor Tarr. Dalla porta che le somiglia di più.

## portone.bussa
[suono:colpo]
voce: L'invito, prego.
milo: Non ce l'ho.
voce: Allora buonasera.
--
[suono:colpo]
voce: L'invito, prego.
milo: Sono quello di prima.
voce: Anche l'invito.
## servizio.menu
[suono:colpo]
voce(arrabbiato): Chi è? Qui si cucina!
--
[suono:colpo]
voce(arrabbiato): E adesso chi è?
## servizio.invitato
> Sono qui per il ricevimento.
voce: Gli invitati entrano davanti e hanno le scarpe pulite. Io da qui ti vedo le scarpe.
## servizio.milo
> Sono Milo Tarr.
voce: E io sono la cuoca. Ci siamo presentati. Buonasera.
## servizio.oca
> Ho qui un'oca.
voce: Quella per il pranzo di domani? Era ora! Fa' vedere.
clotilde(arrabbiato): ONK!
voce: Ma urla! Di là c'è Lord Finch che parla agli ospiti. Quell'oca o entra zitta o non entra.
milo: Non è d'accordo con il pranzo.
voce: Non lo è mai nessuna. Zitta, ho detto.
[!oca_zitta]
## servizio.dorme
> Ho qui un'oca. Zitta.
[suono:porta]
voce: Oh, brava bestia. ...Perché ha un cappello?
milo: Ha preso freddo.
voce: Entra, entra. Mettila vicino al forno. Vicino, ho detto, è per domani. Io scendo in cantina a litigare con il vino.
[!dentro_palazzo] [vai:finch_cucina]
## servizio.lascia
> Torno dopo.
voce: Ecco, bravo. Con un'oca.
## oca.cappello
[-cappello] [!oca_dorme] [suono:stoffa]
clotilde: On...
Le copre anche il collo. Dondola un momento, poi più niente. Dorme in piedi, vestita da ammiraglio. Se cammino piano, mi viene dietro.
## oca.sveglia
Dorme. Sotto quel cappello si è addormentata gente più importante.

## cucina.entra
Una cucina grande come la nostra casa. Dalla cantina sale una voce che insulta una botte.
## cucina.fuori
voce: Ehi! Di là senza vassoio non ci va nessuno! Che cosa sei, un invitato?
--
voce: Il vassoio!
## vassoio.prendi
[!vassoio]
Crostini. Con un vassoio in mano divento invisibile. È la prima volta che mi riesce qualcosa da ladro, ed è un lavoro da cameriere.

## sala.entra
Trecento candele. Cinquanta invitati. E io, con i crostini.
finch: Prego, signora Marsh, da questa parte. La caviglia? Benissimo. ...Signor Tarr! Che piacere. I crostini vanno verso il pianoforte.
milo(sorpreso): Sì, signore.
Non mi ha chiesto niente. Non so se è una buona notizia.
## sala.no_grole
grole: Di qui non si passa. Lord Finch me lo ha chiesto per favore.
milo: Capitano, sono io.
grole(triste): Lo so. Me lo ha chiesto molto per favore.
--
grole: Non si passa, giovanotto. Non mi faccia fare la faccia.
## sala.no_finch
finch: La galleria è chiusa, signor Tarr. Gli antenati a quest'ora riposano. Un crostino? Ah, giusto, li ha lei.
--
finch: Milo, dall'altra parte. Non si preoccupi, con questa luce si sbagliano tutti.
## decreto.leggi
«Noi, Consiglio di Ormeza, nominiamo governatore Lord Aldous Finch. Dato oggi alle ore sei, al suono della campana del porto.»
Ieri alle sei la campana del porto era in braccio a me.
[!decreto]
--
«Dato alle ore sei, al suono della campana del porto.» Bella calligrafia. Brutta giornata per la campana.

## hesper3.ciao
barnaby: ...perché il naso, signora, è una questione di coraggio...
hesper: Caro! Un crostino. Anche due. Dammi una ragione per girarmi.
--
barnaby: ...e poi c'è il mento, che è un'altra faccenda...
hesper: Caro, non andare via.
## hesper3.libera
hesper: Che silenzio. Mi ha spiegato il naso per quaranta minuti.
--
hesper: Dimmi, caro.
## hesper3.capitano
> Il capitano è solo, davanti a quella porta.
hesper(triste): L'ho visto. Mi saluta con un baffo solo. Ma come ci arrivo? Il signor Moss è arrivato alle orecchie, e di orecchie ce ne sono due.
## hesper3.balla
> Il capitano è solo, davanti a quella porta.
hesper: È in servizio, pover'uomo.
milo: C'è la musica.
hesper(imbarazzato): Caro, ho cinquant'anni.
milo: Lui guarda da questa parte da un'ora.
hesper: ...Reggimi il bicchiere.
hesper: Capitano. Quella porta scappa?
grole(sorpreso): No, signora.
hesper: Allora balli.
[!coppia_hesper] [suono:ninna]
Il capitano ha lasciato la porta. Credo che non sappia più nemmeno che cos'è, una porta.
## hesper3.crane
> Parli un po' con il giudice.
hesper: Con Amadeus? Appena mi vede pensa all'oca, io lo vedo che pensa all'oca e mi viene da ridere. No, caro.
## hesper3.ismene
> Parli un po' con Ismene.
hesper: Mi ha già valutato la collana. E poi il collo.
## hesper3.via
> Torno a servire.
hesper: Lascia qui il vassoio. No? Peccato.
## hesper3.dopo
Balla. Il capitano conta i passi a voce bassa. Meglio non disturbarli: è arrivato a sette.
## barnaby3.ciao
barnaby(contento): Stavo spiegando alla signora il naso. Che attenzione! Non ha detto una parola.
hesper: Caro. Aiuto.
--
barnaby: Un momento, sono alle narici.
## barnaby3.ismene
> Vada a parlare con Ismene.
barnaby(spaventato): Io da lei? E che cosa le dico? Sono tre giorni che aspetto un prezzo. No, no. Se viene lei, è un'altra cosa.
## barnaby3.grole
> Vada a parlare con il capitano.
barnaby: Appena mi vede si mette di profilo. Non riesco a finire una frase.
## barnaby3.crane
> Vada a parlare con il giudice.
barnaby: Gli ho dipinto una bilancia, una volta. Pendeva. Non mi ha più salutato.
## barnaby3.via
> La lascio al naso.
barnaby: Il naso non finisce mai, ragazzo.
## barnaby3.dopo
Parlano. Cioè, tacciono, ma uno alla volta. Li lascio stare.
## ismene3.ciao
ismene: Trecento candele, sei monete il cento. Cinquanta bicchieri, dodici col bordo d'oro. Uno manca.
milo: Lo sa a occhio?
ismene: Mi sto annoiando, signor Tarr. Quando mi annoio, conto.
--
ismene: Il pianoforte è scordato. Meno quaranta.
## ismene3.barnaby
> Barnaby aspetta ancora un prezzo.
ismene(sospetto): Chi glielo ha detto?
milo: Lui. Da tre giorni. È laggiù che spiega un naso alla signora Lowe, e guarda da questa parte.
ismene: ...Un naso.
[pausa]
ismene: Signor Moss. Del ritratto del capitano non le ho detto il prezzo.
barnaby(triste): Lo so. Non vale niente.
ismene: Non lo trovo.
barnaby(sorpreso): Che cosa?
ismene: Il prezzo. Ho cercato tre giorni. Venga, che mi spiega come ha fatto le orecchie.
[!coppia_ismene]
Si sono messi vicino al buffet. Lei non sta contando le tartine.
## ismene3.crane
> Parli un po' con il giudice.
ismene: Il giudice dice sempre quello che pensa, e io dico sempre quanto costa. In due minuti sapremmo tutto.
## ismene3.grole
> Parli un po' con il capitano.
ismene: Una volta mi ha chiesto quanto valeva la sua spada. Non farei una cosa simile a un uomo due volte.
## ismene3.via
> Torno a servire.
ismene: Quel vassoio è peltro. Se glielo spacciano per argento, non firmi.
## ismene3.dopo
Ismene ascolta. Da quando la conosco è la prima cosa che prende senza chiedere quanto viene.
## crane3.ciao
crane: Signor Tarr. Lei qui è un invitato, un cameriere o un indizio?
--
crane: Mangio un crostino. Lo dichiaro.
## crane3.decreto
> Il decreto dice «al suono della campana». Ma ieri la campana non ha suonato.
crane(sorpreso): Come sarebbe?
milo: Non era nella torre. Era... altrove.
crane: Un atto deve essere vero in ogni sua parola. Se una parola è falsa, l'atto zoppica.
milo: Magari non è importante.
crane(arrabbiato): Non è IMPORTANTE? ...Mi scusi. So che quell'uomo dovrei lasciarlo in pace, ho una lettera che lo consiglia. Ma un vizio di forma è più forte di me.
crane: Eccellenza! Una parola. Anzi, una parola di troppo.
finch(contento): Giudice! Adesso?
crane: Sono undici commi.
finch: ...Con vero piacere. Mi dica.
[!coppia_crane]
Lo ascolta sorridendo. È al comma uno. Lord Finch non può andarsene: sarebbe scortese.
## crane3.hesper
> Parli un po' con la signora Lowe.
crane: Ogni volta che mi guarda le trema il mento. Credo che le ricordi un lutto.
## crane3.barnaby
> Parli un po' con il signor Moss.
crane: Ha dipinto una bilancia che pendeva a destra. Ci vuole tempo.
## crane3.finch
> Vada a parlare con Lord Finch.
crane: E di che cosa? Per disturbare un uomo a casa sua mi serve un motivo. Possibilmente numerato.
## crane3.via
> Torno a servire.
crane: Vada. Ha un crostino storto, a sinistra.
## crane3.dopo
crane: ...e veniamo al comma quarto, che si divide in due.
finch(contento): Che meraviglia.
## grole3.ciao
grole: Sono di guardia alla galleria. La signora Lowe è là. Io sono qui. È una bella festa.
--
grole: È ancora là?
milo: Sì.
grole: Io sono ancora qui.
## grole3.balla
> Perché non la invita a ballare?
grole(imbarazzato): Un capitano non lascia il posto. E poi dovrei attraversare tutta la sala. Con le gambe.
## grole3.via
> Resista.
grole: Resisto.
## finch3.ciao
finch: Signor Tarr. Li ha assaggiati, i crostini? La signora Oates si alza alle quattro, per il pane. Vedova da Natale. Due figli.
milo: Sa tutto di tutti.
finch: So i nomi. Il resto viene da sé, se uno ha pazienza.
--
finch: Si diverta, Milo. Anche chi serve deve divertirsi, lo dico sempre.
## galleria.entra
perpetua: Pss. Tarr. Dietro la tenda.
milo: Da quanto sei lì?
perpetua(arrabbiato): Da un quarto d'ora. Ho guardato quella serratura in tutti i modi. A un certo punto ha cominciato a guardarmi lei.
## perpetua4.ciao
perpetua: Shh. Che c'è?
## perpetua4.serratura
> Non riesci ad aprirla?
perpetua: Ha una manopola che va avanti a tacche. La spingi per un tratto lungo o per un tratto corto. Sei volte, credo. Se sbagli torna indietro e fa un rumorino soddisfatto. Tuo padre l'ha fatta per offendere.
## perpetua4.via
> Ci provo io.
perpetua(sorpreso): Tu?
## perpetua4.dopo
> Dentro c'è un forziere.
perpetua: Tre rotelle, sei figurine. Duecentosedici combinazioni. Se le proviamo tutte arriviamo a colazione. Uno le figurine non le sceglie a caso, Tarr. Le sceglie perché gli dicono qualcosa.
## serratura.menu
La manopola va avanti a tacche. Un tratto lungo o uno corto?
--
Dall'inizio. Un tratto lungo o uno corto?
## serratura.lungo
>* Un tratto lungo.
[suono:lunga]
## serratura.corto
>* Un tratto corto.
[suono:corta]
## serratura.lascia
>* Lascio stare, per adesso.
La manopola torna indietro da sola. Mio padre ha pensato anche a chi rinuncia.
## serratura.sbaglio
[suono:scatto]
Tac. La manopola torna al suo posto, con educazione.
--
[suono:scatto]
Tac. Mio padre lascia sempre un modo. E lo ripete ogni sera da diciannove anni, fischiando.
--
[suono:scatto]
Tac. Niente.
## serratura.apre
[suono:serratura] [!studio]
Clic.
perpetua(sorpreso): Come hai fatto?
milo: Due lunghe, tre corte, una lunga. È la mia ninna nanna.
perpetua: Tuo padre ti cantava una serratura.
milo: Io credevo che fosse una canzone.
## studio.entra
perpetua: Bella stanza. Senti com'è tranquilla. Le stanze dei ladri sono sempre disordinate.
## forziere.menu
Tre rotelle, con le figurine. La prima?
--
Da capo. La prima rotella?
## forziere.campana
>* La campana.
[suono:tacca]
## forziere.ritratto
>* Il ritratto.
[suono:tacca]
## forziere.oca
>* L'oca.
[suono:tacca]
## forziere.nave
>* La nave.
[suono:tacca]
## forziere.pesce
>* Il pesce.
[suono:tacca]
## forziere.chiave
>* La chiave.
[suono:tacca]
## forziere.lascia
>* Ci penso.
Le rotelle girano a vuoto e si fermano dove vogliono loro.
## forziere.sbaglio
[suono:scatto]
Niente. Tre figurine, e un uomo che le ha scelte.
--
[suono:scatto]
Niente. Che cosa può contare in quest'ordine, per uno come lui?
perpetua: Tre cose. In quest'ordine si dice, e poi si fa come si può.
milo: Questa l'ho già sentita.
## forziere.apre
[suono:serratura] [!forziere]
perpetua(sorpreso): Campana, ritratto, oca. È l'esame. Perché un lord ha l'esame sul forziere?
milo: Il registro c'è. E c'è dell'altro.
perpetua: Una campana. Con i guanti dentro. ...Tarr, è crepata.
milo: «E da allora canta rauca.»
Il registro si apre da solo, come fanno i libri letti sempre nello stesso punto. Ma lì la pagina non c'è. Tagliata bene, con la riga.
milo: L'anno è trent'anni fa.
[suono:passo]
finch: Suo padre dev'essere un uomo orgoglioso.
[!finch_entra]
finch: Buonasera, signorina Vane. Non si scomodi, la finestra è chiusa. L'ho chiusa io, c'era corrente.
milo: Lei era al comma quarto.
finch: Al sesto. Il giudice è una persona deliziosa, ma alla parola «sesto» ha dovuto bere un sorso d'acqua.
milo: Che cosa vuole fare con quel libro?
finch: Niente. È questo il bello. Non ho chiesto una moneta a nessuno, si informi. Ho chiesto solo un po' di gentilezza.
milo: Con delle lettere.
finch: Alla gente bisogna scrivere, sa, altrimenti si dimentica. Io non mi sono mai dimenticato di nessuno.
[pausa]
finch(triste): E nessuno, in trent'anni, che mi abbia chiesto se sono contento. Lei lo avrebbe fatto, credo. È un peccato. ...Capitano!
[!grole_studio]
grole: Eccellenza. ...Oh, no.
finch: Il signor Tarr e la signorina erano davanti al mio forziere. Provveda lei. Senza fretta, e attento allo scalino.
grole(triste): Vi dichiaro... Siete... Come si dice?
milo: In arresto.
grole: Ecco. Grazie. In arresto. ...Undici anni che lo aspettavo, e doveva essere lei.
[-martelletto] [-chiave] [!in_cella] [vai:cella]
_: Posto di guardia, cella numero uno. È anche l'unica.
perpetua: Bella. L'ultima volta che ne ho vista una così era un armadio.

## perpetua5.ciao
perpetua: Tarr, sei un disastro. Avevi il registro in mano. In mano! E invece di scappare gli hai fatto una domanda.
--
perpetua: Dimmi. Tanto non ho impegni.
## perpetua5.sbarre
> Quella serratura si apre?
perpetua: È di tuo padre anche questa. E i ferri me li ha presi Grole. Ha voluto anche la ricevuta.
milo: Non serve aprirla. Basta che la apra lui.
perpetua: Tu parli come se la gente fosse una porta.
milo: No. Le porte non hanno voglia di aprirsi.
## perpetua5.campana
> Hai visto quella campana?
perpetua: L'ho vista. Un uomo che tiene una campana crepata in cassaforte, e ci mette dentro i guanti. O non sa che cos'è, o lo sa benissimo.
## perpetua5.finestra
> Dalla finestrella si vede il palazzo?
perpetua: Dalla finestrella si vede tutto, basta arrampicarsi. Aspetta.
[!alla_finestra] [suono:passo]
perpetua: Luci accese. Musica. C'è il giudice in giardino, che parla da solo. Credo che sia al comma nove.
È appesa alle sbarre, di spalle. Ha lasciato la giacca al gancio.
## perpetua5.esame
> Mi dispiace per il tuo esame.
perpetua: Lascia stare. Rubare lo so fare. Lo faccio così bene che non se ne accorge nessuno, e non lo può sapere nessuno. È un po' come dormire da soli.
## perpetua5.via
> Ci penso un momento.
perpetua: Fai con comodo. Il pavimento è gratis.
## giacca.no
La giacca di Perpetua. Non è roba mia.
## giacca.guarda
La giacca di Perpetua, con troppe tasche. Da una spunta un cordino rosso.
[!notato] [!cordino]
Il cordino è quello che mio padre mise alla mia chiave, perché non la perdessi.
## giacca.vista
Perpetua mi sta guardando. A lei non si porta via niente, mentre guarda. L'ha detto anche lei: rende sempre tutto. Di questa, però, non ha detto niente.
## giacca.prendi
Lei è alla finestra. La giacca è qui.
[suono:passo]
Un piede. L'altro piede. Due dita, il cordino, piano...
[pausa]
[+chiave] [!ripresa]
perpetua: Che stai facendo?
milo: Niente.
perpetua: Lo so, che non stai facendo niente. Era per parlare.
Non se n'è accorta. Mi tremano le ginocchia.
## giacca.dopo
La giacca di Perpetua. C'è una tasca con una cosa in meno. Meglio non guardarla troppo.

## grole5.ciao
grole: Vi ho portato la minestra. È quella del regolamento, ma ci ho messo l'alloro.
--
grole: La minestra è buona? No, dica, dica pure. È la prima che servo.
## grole5.ob1
grole(triste): So che cosa vuole chiedermi, e non posso aprire. Ho degli ordini.
## grole5.ob1.chi
> Ordini di chi?
grole: Di Lord Finch.
milo: È governatore?
grole: Domani.
milo: E stanotte?
grole(pensoso): ...Stanotte è un signore con una bella casa.
## grole5.ob1.innocenti
> Siamo innocenti.
grole: Eravate davanti al forziere aperto, con il registro in mano.
perpetua: Detta così sembra peggio.
grole: L'ho riletta tre volte. Viene sempre uguale.
## grole5.ob1.porta
> Mi sembra che la porta l'abbia chiusa male.
grole(spaventato): Davvero? ...No, no. È chiusa. L'ho provata sei volte. Ero emozionato.
## grole5.ob2
grole: Però se vi apro, domani lui legge la mia pagina davanti a tutti. E la signora Lowe saprà che ero un ladro. Incastrato.
## grole5.ob2.capira
> La signora Lowe capirà.
grole: Lei è giovane. Le signore capiscono sempre, e poi non ti invitano più.
## grole5.ob2.segreto
> Le dico io una cosa della signora Lowe.
grole(sorpreso): Che cosa?
milo: ...No. Mi scusi. Non è mia, non gliela posso dare.
grole: Una cosa brutta?
milo: Una cosa sua.
## grole5.ob2.minestra
> Quella notte, da ragazzo, chi le diede la minestra?
grole: Il capitano Aldrin. Il sesto da sinistra. Mi tolse dalla finestra, mi mise una coperta e disse: «Mangia, che poi vediamo».
milo: E a chi lo raccontò?
grole: A nessuno. Mai. Nemmeno quando... Nemmeno quando scrisse il mio nome per la promozione.
milo: Quindi uno che lo sapeva c'è stato. E l'ha fatta capitano.
grole(pensoso): ...Era una buona minestra.
## grole5.ob3
grole: Mettiamo che apra. Lei che cosa farebbe, là fuori?
## grole5.ob3.ruba
> Rubo il registro.
grole: Giovanotto, l'ho vista rubare. Resti qui, sta più comodo.
## grole5.ob3.scappo
> Scappo il più lontano possibile.
grole: Con la barca del pescatore? Serve un uovo.
## grole5.ob3.parlo
> Parlo con le persone. Prima che lo faccia lui.
grole: Tutto qui?
milo: Lui può leggere quei nomi solo finché nessuno li dice. Se li dicono loro, gli resta in mano un libro vecchio.
grole(spaventato): Dovrei dirlo anch'io. Davanti a lei.
milo: Non per primo. Comincio da chi ha meno paura.
[pausa]
[suono:catena] [!libero]
grole: Undici anni per fare un arresto, e mi è durato tre ore.
perpetua: È stato un bell'arresto.
grole(sorpreso): Davvero?
perpetua: Il migliore che ho avuto. Molto rispettoso.
grole: Questo lo aveva in tasca lei. Il martelletto. Me lo ero segnato.
[+martelletto]
grole: Adesso, a rigore, dovrei arrestarmi. Mi siedo qui un momento. Vada, vada. La minestra la finisco io.
perpetua: Tarr, io ho lasciato una cosa al palazzo. Tu va' in piazza e fai quello che sai fare.
[atto:4] [vai:piazza]
_: La mattina dopo. Tutta Ormeza è in piazza, vestita bene e zitta.
ottoline: Lord Finch comincia a mezzogiorno, al suono della campana.
milo: E la campana chi la suona?
ottoline: Eccola. Ce l'ha lei.
[+campana]
milo: Allora mezzogiorno è quando voglio io.
ottoline: Quando è pronto, signor Tarr. Lo ripeto: non siamo barbari.
## grole5.via
> Ci penso ancora.
grole: Io sono qui. È il mio lavoro.
`;
