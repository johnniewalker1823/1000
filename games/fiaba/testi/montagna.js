// Parte terza: dentro la montagna. Si guidano Rolando ed Elena, uno alla volta, quando si vuole.
export default `
## atto3.apre
[atto:3] [vai:cengia]
Dietro la porta non c'era una sala. C'era un cornicione di vetro, largo quanto un letto, con la notte da una parte e la montagna dall'altra.
[suono:porta]
La porta si richiuse da sola. Dentro la parete, molto vicino, qualcuno voltò una pagina.
Ma qui bisogna lasciare Rolando al vento per un momento, e raccontare di Elena.
[cambia:elena]
La principessa era lì da undici giorni. Il drago le aveva dato la stanza migliore, con un letto, un lume e i libri di sua madre. Non le aveva dato la chiave, ma si era scusato.
Il primo giorno Elena aveva gridato. Il secondo aveva pensato. Dal terzo in poi aveva letto, e adesso conosceva la lingua dei draghi abbastanza da sbagliare solo i verbi.
e: Mi resta da capire la porta, il drago e questo colpo di tosse nel muro. Comincio dal muro.
[!attesa]

## fessura.primo_e
Nella parete c'era una crepa sottile. Dall'altra parte qualcuno batteva i piedi per il freddo, a tempo.
Elena bussò tre volte.
r: ...Chi è?
e(sorpreso): Rolando? Sei venuto a piedi?
r: Quasi sempre.
e(contento): Mi devi un terzo di quelle ciliegie.
r: Lo so. Sono qui per quello.
[!contatto]
Per un po' non dissero niente. La crepa era larga un dito, e ognuno ci appoggiò la mano dalla sua parte.
e: Bene. Io vedo dentro, tu vedi fuori. Fra tutti e due vediamo una montagna intera. Che cosa hai lì?
## fessura.primo_r
Nella parete c'era una crepa sottile, con un po' di luce dietro. Rolando ci accostò l'orecchio. Qualcuno leggeva sottovoce, e a un tratto smise.
Bussò tre volte.
e: ...Un drago non bussa.
r(contento): Elena.
e(sorpreso): Rolando? Sei venuto a piedi?
r: Quasi sempre.
e(contento): Mi devi un terzo di quelle ciliegie.
r: Lo so. Sono qui per quello.
[!contatto]
Per un po' non dissero niente. La crepa era larga un dito, e ognuno ci appoggiò la mano dalla sua parte.
e: Bene. Io vedo dentro, tu vedi fuori. Fra tutti e due vediamo una montagna intera.
## fessura.menu_e
Elena accostò la bocca alla crepa.
--
r: Sono qui.
--
r: Ti sento.
## fessura.menu_r
Rolando accostò la bocca alla crepa.
--
e: Sono qui. Dove vuoi che sia.
--
e: Ti sento.
## fe.porta
> La mia porta ha tre vetri colorati e nessuna maniglia.
r: Qui fuori c'è un cristallo su un perno. Raccoglie la luna e la butta dove vuole lui. A girarlo cambia colore.
e(pensoso): Rosso, oro, azzurro?
r: Rosso, oro, azzurro. Dimmi in che ordine.
[!prisma_detto]
## fe.ordine
> L'ordine è scritto sulla porta: «Prima il papavero, poi il grano, poi il cielo».
r: Rosso, oro, azzurro. Lo giro io. Tu stai lontana dal vetro.
[!ordine_detto]
## fe.fuori
> Che cosa ti ferma, là fuori?
r: Il cornicione finisce. Più in là c'è un buco nella parete, ma in mezzo ci sono sei passi di notte.
e: Dovrebbe esserci una scala. Nei libri c'è: «gradini che escono dal muro, quando la bilancia è contenta».
[!scala_sai]
## fe.bilancia
> La bilancia vuole una cosa cara. Che cosa può essere?
r: Costosa?
e: No. Cara. L'oro non lo sente nemmeno.
r: ...Ho il tuo nastro. L'ho raccolto dal pavimento prima che lo pestassero.
e(sorpreso): L'hai portato fin qui?
r: Non pesava.
[!nastro_detto]
## fe.nome
> Al drago hanno tolto il nome. Tu ne sai qualcosa?
r: Una strega mi ha detto che ce l'ha scritto addosso, un pezzo per scaglia.
e: Se ne trovi una, passamela. Io le so leggere.
--
> Il nome del drago. Pensiamoci ancora.
r: Brom, il gigante, dice che era una cosa della sera.
e(pensoso): Della sera. Anche la mamma cantava una cosa della sera.
[!sera_sai]
## fe.catena
> Bisogna tagliare la catena. Sale verso di te.
r: La vedo da qui, o quasi. Dimmi quando.
e: Prima lo chiamo per nome. Una catena così, finché lui non ascolta, non si taglia.
[!catena_detta]
## fe.via
> Torno a guardarmi intorno.
r: Io intanto congelo. Fai con calma.
--
> A dopo.
r: A dopo.
## fr.come
> Come stai?
e: Annoiata, arrabbiata e in ottima salute. Il drago mi porta il tè. Scotta sempre.
r: Il re tiene il segno. Pagina novantuno.
Dall'altra parte ci fu un silenzio, e poi qualcuno si soffiò il naso.
## fr.prisma
> Qui c'è un cristallo che fa luce di tre colori.
e(contento): E io ho una porta con tre vetri. Rosso, oro e azzurro. Sopra c'è scritto qualcosa: la leggo e te lo dico.
[!prisma_detto]
## fr.ordine
> In che ordine giro il cristallo?
e: «Prima il papavero, poi il grano, poi il cielo.» Rosso, oro, azzurro.
[!ordine_detto]
## fr.strada
> Il cornicione finisce nel vuoto.
e: Nei libri c'è una scala che esce dal muro, «quando la bilancia è contenta». Dev'essere di là, nel tesoro. Ci arrivo, se mi apri la porta.
[!scala_sai]
## fr.nastro
> Ho il tuo nastro azzurro.
e(sorpreso): Quello che avevo quella sera? Credevo che fosse bruciato.
r: Passa dalla crepa, se lo vuoi.
[!nastro_detto]
## fr.scaglie
> Ho trovato delle scaglie con dei segni dentro.
e(contento): Dei segni? Passamele. È la prima cosa scritta che non ho ancora letto, qui dentro.
[!scaglie_dette]
## fr.via
> Torno al vento.
e: Coprilo di complimenti. Magari smette.
--
> A dopo.
e: Non cadere.
## fessura.passa
La cosa passò nella crepa, e dall'altra parte due dita la presero.
--
Una spinta, un fruscio, e fu di là.
--
«Presa» disse una voce, dall'altra parte del vetro.
## fessura.grande
Era più grande della crepa. Ci provarono da tutte e due le parti, ridendo piano, e poi se la tenne chi l'aveva.
## fessura.presto
Dall'altra parte non rispondeva nessuno. Prima di infilare qualcosa in un muro conviene sapere chi c'è dietro.
## porta_vetro.usa
La porta non aveva maniglia né serratura. Aveva tre vetri, uno rosso, uno oro, uno azzurro, tutti spenti. Elena spinse. La porta la lasciò spingere.
## porta_vetro.legge
Intorno ai vetri correva una scritta, nella lingua dei draghi. Elena la lesse a voce alta, sbagliando solo un verbo: «Prima il papavero, poi il grano, poi il cielo».
[!porta_letta]
--
«Prima il papavero, poi il grano, poi il cielo.» I tre vetri aspettavano una luce che venisse da fuori.
## prisma.menu
Il cristallo era alto come un uomo e girava su un perno d'argento. Prendeva la luna e la mandava dentro la montagna. Girandolo, la luce cambiava.
--
Il cristallo girò sul perno, e fu di nuovo spento e pronto.
## prisma.rosso
>* Luce rossa
[suono:vetro]
La luce diventò rossa come un prato di papaveri.
## prisma.oro
>* Luce d'oro
[suono:vetro]
La luce diventò d'oro come il grano a luglio.
## prisma.azzurro
>* Luce azzurra
[suono:vetro]
La luce diventò azzurra come il cielo dopo la pioggia.
## prisma.lascia
>* Lo lascia fermo
La luce si spense piano.
## prisma.apre
[suono:porta] [!porta_vetro]
Dentro la montagna qualcosa fece tre rintocchi, uno per colore. Poi si sentì una porta, e subito dopo una voce che diceva: «Oh».
## prisma.sbaglia
Dentro la montagna qualcosa suonò male, come un bicchiere rotto. I tre colori si spensero. Da capo.
## prisma.fatto
La porta di Elena era aperta. Il cristallo si riposava, pieno di luna.
## finestra_e.usa
La finestra si apriva. Il drago gliel'aveva detto, il primo giorno: «Si apre, ma sotto non c'è niente. Te lo dico perché sei una che legge camminando».
Elena guardò. Era vero: non c'era niente, e ce n'era moltissimo.
--
Si sporse per vedere se si vedeva Rolando. Ancora un poco. Ancora.
[suono:vento] [morte:m_finestra]
## abisso.usa
Rolando si avvicinò al bordo. Una folata lo prese alle spalle, gli gonfiò la tunica e lo riportò indietro per un capello. Il vento, lassù, veniva sempre a ondate.
--
Tornò sul bordo a misurare i sei passi. Il vento tornò a misurare lui.
[suono:vento] [morte:m_vento]
## libri_e.usa
Nove libri nella lingua dei draghi, con il nome di sua madre sulla prima pagina. Elena ripassò le lettere. Ne contò ventisette, più una che era solo un soffio.
In fondo c'era la regola: «Un drago ha un nome solo, in tre parti. Chi lo lega glielo toglie. Chi glielo rende, lo scioglie».
[!alfabeto] [!nome_legge]
--
«Chi glielo rende, lo scioglie.» Accanto sua madre aveva disegnato una stella, e poi due ali alla stella.
[!ritratto_visto]
## specchio_e.usa
Elena provò allo specchio la faccia di chi non ha paura. Venne bene al terzo tentativo.
--
Dietro di lei, nello specchio, la scritta della porta si leggeva al contrario. Non diceva niente di nuovo, ma lo diceva con un altro accento.
## letto_e.usa
Il letto era di piume. Non si chiese di chi. Sotto il cuscino teneva la stella d'argento di sua madre, ma quella adesso ce l'aveva al collo.
## tesoro.entra
Elena uscì dalla stanza ed entrò nel tesoro. C'erano mucchi d'oro alti come covoni. Il drago li spolverava il giovedì.
## bilancia.usa
Era una bilancia alta come una casa, con due piatti. Su uno c'era un sasso qualunque. L'altro era vuoto e aspettava. Sotto il piatto vuoto si apriva una botola, scura.
Elena ci appoggiò un piede. Il piatto scese di un palmo, e la botola sbadigliò.
--
Ci salì sopra. Era cara a parecchia gente, dopotutto.
[suono:catena] [morte:m_bilancia]
## bilancia.legge
Sul braccio c'era scritto, in lingua di drago: «Pesa quello che ti è caro, non quello che costa».
[!bilancia_letta]
--
«Quello che ti è caro.» I draghi hanno due parole diverse, per caro e per costoso. Noi una sola, e ci sbagliamo sempre.
## bilancia.coppa
[suono:metallo]
Elena posò la coppa d'oro sul piatto. Il piatto non se ne accorse. Provò con dieci monete, poi con una corona. Salì di un dito, quasi per scherno.
Riprese la coppa.
[!oro_inutile]
## bilancia.nastro
[-nastro] [!gradini] [!bil_nastro] [suono:catena]
Posò il nastro sul piatto. Pesava quanto un respiro.
Il piatto scese fino in fondo, piano e sicuro, come se ci si fosse seduto qualcuno.
[suono:vetro]
Fuori, nella notte, sei gradini di vetro uscirono dalla parete, uno alla volta. E una voce disse: «Oh».
## bilancia.collana
[-collana] [!gradini] [!bil_collana] [suono:catena]
Elena si tolse la stella di sua madre. La tenne un momento nel pugno, per scaldarla, e la posò sul piatto.
Il piatto scese fino in fondo. Dalla botola venne su un'aria che sapeva di torta.
[suono:vetro]
Fuori, nella notte, sei gradini di vetro uscirono dalla parete, uno alla volta. E una voce disse: «Oh».
## bilancia.altro
Il piatto restò dov'era. Era una cosa utile, ed Elena ci teneva abbastanza. Abbastanza non bastava.
## bilancia.fatta
Il piatto era in fondo e ci stava bene. Meglio non toccare una bilancia contenta.
## coppe.prendi
Elena scelse la più piccola. Dentro c'era un ragno, e gli chiese scusa.
[+coppa]
## coppe.basta
Una bastava. Il ragno si era già trasferito in un'altra.
## monete.usa
Elena infilò la mano nelle monete. Erano fredde. Sotto, a mezzo braccio di profondità, trovò una biglia, un fischietto di legno e un disegno di bambina: un drago verde, con scritto «GRAZIE DEL GIRO».
Era la sua scrittura.
[!disegno]
--
«Grazie del giro.» Non se ne ricordava. Aveva tre anni, forse. Però adesso, da qualche parte, le tornava in mente un vento caldo.
## corone.usa
Elena se ne provò una. Le scese sugli occhi. Se la tolse: i re di una volta avevano la testa grande, o l'avevano sempre gonfia.
--
Le rimise in fila per grandezza, come le aveva trovate.

## cuore.entra
Il cuore della montagna era caldo come una cucina. Al centro dormiva il drago Fulgor. Ogni volta che respirava, si accendevano le pareti.
Al collo aveva un cerchio di ferro nero. Dal cerchio partiva una catena, che saliva in un camino e spariva nel buio.
## drago.ciao
drago: Non dormo. Riposo gli occhi. Buonasera, principessa.
e: Buonasera. Ho aperto la porta.
drago: L'ho sentito. Dovrei riportarti di là. Ma nessuno me l'ha ordinato, e io, se non me lo ordinano, sto fermo volentieri.
--
drago: Ancora sveglia. Il tè è lì. Scotta.
--
drago: Ti ascolto.
## drago.perche
> Perché mi hai portata qui?
drago(triste): Perché mi è stato detto. Fischiano, e il cerchio tira. Io vado dove tira. Ho cercato di farlo piano: la vetrata mi dispiace.
[!drago_perche]
## drago.chi
> Chi è che fischia?
drago: È...
[suono:catena]
Il cerchio si strinse. Il drago tossì una fiammella e scosse la testa.
drago: Non posso dirlo. Posso dirti che ha lo zaffiro al dito e che cammina come tua madre. Ma tua madre non fischiava. Tua madre bussava.
[!zaffiro_sai]
## drago.mamma
> Conoscevi mia madre?
drago(contento): Veniva per il mio compleanno. Lei diceva che era il suo, ma era per non farmi imbarazzare. Portava i canditi. Cantava.
drago(triste): Mi chiamava per nome. Dopo, non mi ha più chiamato nessuno, e quando quel cerchio si è chiuso, il nome è rimasto di fuori. Non lo so più.
[!regina_drago]
## drago.canta
> Conosco quella canzone. La cantava anche a me.
e: «Vespero, chiudi le ali, che la notte è di tutti...»
[suono:ninna] [pausa]
Il drago sollevò la testa, piano, come si alza un ponte. Era altissimo. Sotto la gola il ferro nero era coperto di lettere.
drago(sorpreso): Questa. Era questa. Cantala ancora. No. Dopo. Ho paura che finisca.
[!testa] [!ninna]
## drago.nome
> Voglio provare a chiamarti.
drago: Fai piano. Un nome sbagliato, il cerchio lo prende per un ordine. Una volta lo sopporto, due anche. La terza è diversa.
[!nome_provato]
--
> Provo di nuovo a chiamarti.
drago: Sono qui. Comincia dall'inizio.
## drago.via
> Buonanotte.
drago: È già passata metà. Ma grazie.
--
> Torno fra poco.
drago: Io sono sempre qui. È questo il problema.
## drago2.ciao
drago(contento): Vespero. Ho detto il mio nome da solo, tre volte. Che bel rumore fa.
--
drago: La catena, principessa. Adesso è solo ferro. Ma è ancora ferro.
## collare.usa
Elena toccò il cerchio. Era gelato. Le lettere, sotto le dita, si muovevano come formiche.
## collare.testa
Il drago teneva il mento sul collare, per scaldarlo o per nasconderlo. Per leggere bisognava che alzasse la testa. Ma chi alza la testa, da legato?
## collare.legge
Elena lesse girando intorno. Le ci volle un po': era una lingua antica, usata male.
«Finché soffio, verrai. Finché stringo, starai. Ti sciolga chi ti chiama, e una lama che non ti vuole male.»
e(pensoso): Chi ti chiama. E una lama. Quindi siamo in due.
[!giuramento]
--
«Ti sciolga chi ti chiama, e una lama che non ti vuole male.» Prima il nome, dunque. Poi la catena.
## catena_e.usa
Elena tirò la catena. Era tesa e saliva nel camino. Lassù c'era abbastanza silenzio perché ci fosse qualcuno in ascolto.
## colonna.usa
Sopra il drago c'era una colonna di vetro, spessa come una quercia e piena di crepe. Bastava un colpo ben dato, nel punto giusto, e sarebbe venuto giù tutto.
Elena tolse la mano. Certe cose è meglio saperle che farle.
[!colonna_sai]
## nome1.ful
> «Ful...»
drago: Così mi chiamano per spaventare i bambini.
## nome1.ve
> «Ve...»
Le pareti si accesero, tutte insieme, come quando qualcuno alza la testa in una stanza affollata.
## nome1.au
> «Au...»
drago: Questo era mio cugino.
## nome2.go
> «...go...»
Il cerchio di ferro ebbe un brivido.
## nome2.spe
> «...spe...»
Da qualche parte, nella montagna, qualcosa smise di gocciolare.
## nome2.re
> «...re...»
Il cerchio di ferro ebbe un brivido.
## nome3.ro
> «...ro.»
La parola finì, e ci fu un momento in cui non successe niente.
## nome3.r
> «...r.»
La parola finì, e ci fu un momento in cui non successe niente.
## nome3.lio
> «...lio.»
La parola finì, e ci fu un momento in cui non successe niente.
## nome.lascia
> Aspetta. Ci devo pensare.
drago: Aspetto. Sono bravo.
## nome.giusto
[!nome] [pausa]
e: Vespero.
[suono:arpa]
Il drago chiuse gli occhi. Quando li riaprì erano gli stessi, ma ci abitava qualcuno.
drago: Sì. Eccomi.
La scritta sul ferro si spense, una lettera per volta. Il cerchio, però, era ancora lì, e la catena saliva ancora nel buio, tesa.
e: Rolando! Adesso!
## nome.sbaglio
[suono:drago]
drago(arrabbiato): No!
Il cerchio lo strattonò contro il pavimento. Quando si rialzò, aveva negli occhi una luce che non era sua. Poi passò.
drago(triste): Scusa. Non sono stato io. Leggi meglio, ti prego. Un nome si trova, non si tira a indovinare.
--
[suono:drago]
Il cerchio diventò rosso. Il drago voltò la testa dall'altra parte, appena in tempo, e la parete di fronte non ci fu più.
drago(spaventato): Un'altra volta non riesco a girarmi. Vai a cercare. Le scaglie, la canzone, qualunque cosa. Ti aspetto.
--
Il drago non riuscì a girarsi.
[suono:fuoco] [morte:m_nome]
## s_ve
Elena la voltò verso il lume. Il segno era una lettera doppia, quella che si scrive con due ali: «VE».
[!s_ve]
## s_spe
Il segno dentro la scaglia era lungo, con un ricciolo: «SPE». Come speranza, pensò. O come spegnere.
[!s_spe]
## s_ro
Il segno era tondo e finiva con un punto. Nella lingua dei draghi il punto chiude i nomi: «RO».
[!s_ro]
## s_tutte
Tre scaglie, tre pezzi. Elena li mise in fila, ma il punto andava per ultimo, e le ali per prime.
e(sorpreso): Oh. Lo so. L'ho sempre saputo. Me lo cantavano per farmi dormire.
[!nome_sai]
## camino.entra
Rolando salì i sei gradini. Fece in tempo a contarli: a ogni passo, quello di prima rientrava nel muro.
[suono:vetro]
Dietro la parete c'era un pozzo di vetro, alto e stretto come un camino. In mezzo pendeva una catena nera, tesa, che spariva giù verso una luce rossa.
## camino.entra2
La scala del camino. La catena era sempre lì, e da sotto veniva su un'aria calda.
## anello.usa
La catena era chiusa in alto da un anello. Sopra l'anello, nella ceralacca nera, c'era un sigillo: un corvo con una chiave nel becco.
r(sospetto): Questo l'ho già visto. Su una fiaschetta.
[!sigillo]
--
Un corvo con una chiave nel becco. Lo stesso del tappo del vino di more.
## catena.no
[suono:ferro]
Rolando colpì. La spada rimbalzò e la catena non ebbe un graffio. Giù in fondo qualcosa di molto grande gemette nel sonno.
Non era una catena che si tagliasse con la forza. O non soltanto.
[!catena_no]
--
[suono:ferro]
Colpì di nuovo. Le stesse scintille, lo stesso gemito. Mancava qualcosa, e non mancava alla spada.
## catena.taglia
Da sotto arrivò una voce: «Rolando! Adesso!»
Alzò la spada di suo padre. Non era incantata, non aveva un nome. Tagliava, se la si teneva dritta.
La tenne dritta.
[suono:ferro] [suono:catena] [!libero]
La catena si aprì come un filo di paglia. Per un momento la montagna intera trattenne il respiro. E poi suonò tutta, da cima a fondo, come un bicchiere toccato con un dito.
## vuoto.usa
Rolando lasciò cadere un bottone e contò. A trenta smise di contare.
--
Un altro bottone. Gliene restavano due, e quelli servivano.
## scendi.menu
Rolando scese fino all'ultimo gradino. Di sotto dormiva il drago, e accanto, piccola e dritta, si vedeva una treccia scura.
Aveva la spada e lo scudo. Poteva finire tutto adesso, come nelle canzoni. O poteva tornare su e sentire che cosa ne pensava Elena.
--
Il drago respirava. L'ultimo gradino era lì.
## scendi.combatti
>* Scende a combattere il drago
Saltò giù. Lo scudo batté sul vetro e fece un gran rumore.
[suono:drago] [vai:cuore]
e: Rolando, no! Non è lui che...
Il drago si era già alzato. Il cerchio nero gli tirava la testa, e gli occhi non erano più i suoi. Aprì la bocca. In fondo si accese una luce.
## scendi.no
>* Torna su
Risalì. Una spada, se non serve oggi, serve domani.
## scendi.nome
e: Non qui! Lassù! La catena, Rolando, la catena!
Rolando risalì tre gradini per volta.
## lotta1.scudo
>* Si ripara dietro lo scudo
[suono:fuoco]
Il fuoco si aprì in due sullo scudo e gli passò accanto come un fiume. Quando finì, il drago girò su sé stesso. La coda disegnò un grande cerchio, bassa, vicino al pavimento.
## lotta1.spada
>* Corre avanti con la spada
Il fuoco andava dalla parte opposta, e andava più in fretta.
[suono:fuoco] [morte:m_fiamma]
## lotta1.parla
>* Gli dice di fermarsi
r: Fermati!
Il drago avrebbe voluto. Glielo si vide negli occhi. Ma il cerchio tirò, e gli occhi si spensero.
[suono:fuoco] [morte:m_fiamma]
## lotta2.salta
>* Salta
La coda gli passò sotto gli stivali e portò via un pezzo di parete. Il drago si drizzò, alto fino al soffitto, e tirò il fiato. Tirava, e tirava, e tutta l'aria della sala andava dalla sua parte.
e: La terza è diversa! Rolando, sopra di lui! La colonna!
## lotta2.scudo
>* Si ripara dietro lo scudo
Lo scudo non brucia. Ma non pesa abbastanza.
[suono:colpo] [morte:m_coda]
## lotta2.spada
>* Para con la spada
Una coda di drago non è una cosa che si para.
[suono:colpo] [morte:m_coda]
## lotta3.scudo
>* Si ripara dietro lo scudo
Tre soffi in uno. Lo scudo tenne. Il pavimento, no.
[suono:fuoco] [morte:m_fiamma]
## lotta3.colonna
>* Colpisce la colonna incrinata
[suono:vetro] [suono:tonfo]
Rolando colpì una volta sola. La colonna cantò, si piegò e venne giù. Il drago scomparve sotto una pioggia di luce, e la parete dietro di lui si spalancò sul mare.
Si sentì il cerchio di ferro che si spezzava. Poi due ali rosse, storte, che si allontanavano basse sull'acqua, verso dove non c'è nome sulle carte.
[!sconfitto]
Non tornò più a Valverde. Nelle notti chiare i pescatori vedevano una luce, molto lontana, e rientravano.
e(triste): Era legato, Rolando.
r: L'ho visto alla fine. Negli occhi.
Elena gli prese la mano. Per un pezzo guardarono tutti e due il buco nella parete.
## lotta3.spada
>* Corre avanti con la spada
Anche l'aria andava da quella parte. Arrivò in fretta, molto più di quanto volesse.
[suono:fuoco] [morte:m_fiamma]
## catena.mani
Rolando prese la catena con tutte e due le mani e tirò. La catena non se ne accorse. Giù in fondo qualcuno, nel sonno, tossì.
--
Con le mani, no. E con la sola spada, forse, neppure.
## catena.adesso
La catena aspettava, e non faceva più freddo. Adesso ci voleva una lama tenuta dritta.
## s_gia
Quel segno Elena l'aveva già letto. Le mancavano gli altri pezzi della parola.
--
Lo rilesse. Diceva ancora la stessa cosa, con la stessa pazienza.
## s_nome
Tre segni in fila: VE, SPE, RO. A guardarli si sentiva la musica.
`;
