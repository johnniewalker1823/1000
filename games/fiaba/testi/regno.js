// Parte prima: di qua dal ponte. Villaggio, mulino, bosco, casa della strega, lago.
export default `
## villaggio.entra
Il villaggio stava sotto il castello come i pulcini sotto la chioccia. Quella mattina non usciva fumo da nessun camino, e le case parevano senza cappello.
## fornaia.ciao
fornaia: Buongiorno, Rolando. Pane non ce n'è. Lo dico subito, così ci resto male una volta sola.
--
fornaia: Se vuoi scaldarti, il forno è freddo anche lui.
--
fornaia: Dimmi, dimmi.
## fornaia2.ciao
fornaia(contento): Vieni, che è appena uscito. Senti che crosta: canta.
--
fornaia(contento): Pane ce n'è. Sembra poco, detto così.
--
fornaia: Dimmi, figlio.
## fornaia.pane
> Come mai niente pane?
fornaia(triste): Niente acqua, niente mulino. Niente mulino, niente farina. Il drago è passato una notte, e sono tre giorni che non mangiamo per colpa sua.
fornaia: Portami un sacco di farina, e ti faccio la pagnotta più bella del regno. Te la do. A te non la vendo.
[!farina_sai]
## fornaia.strega
> Conosci la strega del bosco?
fornaia: Conosco la regola. Chi mangia alla sua tavola, le deve qualcosa. Mio cognato ci mangiò una prugna, e le ha tagliato la legna per undici anni.
r: E se fosse lei a mangiare da qualcuno?
fornaia(sorpreso): Dalla strega? Non l'ha mai invitata nessuno. Ma una regola è una regola, credo, anche girata.
[!ospite_legge]
## fornaia.elena
> Elena passava di qui?
fornaia: Ogni mattina. Leggeva camminando e mangiava leggendo. Le mettevo il pane in mano e lei ringraziava il pane.
## fornaia.altro
> Avrei bisogno di un'altra pagnotta.
fornaia(contento): Chi parte ne porta sempre una sola, e chi torna ne chiede due. Tieni.
[+pane]
## fornaia.via
> Buona giornata, Agnese.
fornaia: Vai piano nel bosco, e saluta.
--
> A presto.
fornaia: Mangia, quando puoi. Un cavaliere vuoto non sta in piedi.
## pane.fatto
fornaia(contento): Farina! Fammi sentire. Macinata fina, asciutta. Siediti lì e non parlare, che il pane ascolta.
[-farina] [!forno] [suono:fuoco]
Il forno si accese. Dopo un'ora l'odore era arrivato fino al castello, e per la prima volta da quella notte qualcuno aprì una finestra.
fornaia: Ecco. La prima è tua.
[+pane]

## bimbo.ciao
bimbo: Tu vai dal drago? Davvero davvero?
r: Davvero.
bimbo(orgoglioso): Io ho una fionda.
--
bimbo: Sei ancora vivo! Avevo scommesso di sì.
--
bimbo: Senti, senti.
## bimbo.indovinello
> Sai qualche indovinello?
bimbo(contento): Uno che non lo sa nemmeno il vecchio del ponte! Gliel'ho gridato da lontano e lui è rimasto zitto fino a sera.
bimbo: «È tuo, e tu non lo usi quasi mai. Gli altri lo usano sempre, e non te lo portano via.»
r(pensoso): ...Il nome.
bimbo(sorpreso): Accidenti. Però lui no, non l'ha indovinato. Mia nonna dice che il suo non glielo dice più nessuno, e allora se l'è scordato.
[!indovinello]
## bimbo.lumi
> Hai mai visto la palude?
bimbo: Di nascosto. Di notte ci sono tre lumi. C'è la conta: «Il primo balla e ti fa ballare, il secondo chiama e ti fa chiamare, il terzo sta fermo: ti lascia passare».
r: E chi segue il primo?
bimbo: Quelli non sono tornati a dirlo.
[!lumi_sai]
## bimbo.strega
> Dalla strega ci sei stato?
bimbo(spaventato): Fino alla porta. La casa si è voltata e mi ha fatto vedere la schiena.
r: Hai bussato?
bimbo: Una volta. Mio fratello due. Tre non ha avuto coraggio nessuno.
[!bussare_sai]
## bimbo.via
> Ciao, Nino.
bimbo: Se trovi una scaglia me la fai vedere? Solo vedere.
--
> Fai il bravo.
bimbo: Lo faccio da stamattina.

## mulino.entra
Il mulino non faceva rumore. A chi c'era nato, pareva una casa in cui qualcuno trattiene il fiato.
## mulino.entra2
[suono:acqua]
La ruota girava. Ogni pala portava su un po' di sole e lo rovesciava dall'altra parte.
## mugnaia.ciao
mugnaia: Chi è? Parla forte. Sono abituata alla ruota, e adesso che sta zitta non sento niente.
--
mugnaia: Ah, Rolando. Attento all'asino. Non andargli dietro, eh? Davanti è un santo.
--
mugnaia: Dimmi pure.
## mugnaia.ruota
> Da quando è ferma la ruota?
mugnaia(triste): Dalla notte del drago. L'acqua viene dal lago, e il lago dalla fonte. Sono andata a vedere: la fonte bolle come una pentola. C'è qualcosa di rosso, in fondo, che non si raffredda.
r: E tirarlo fuori?
mugnaia: Con che cosa? Con le mani no. Ci vorrebbe roba da fabbro.
[!fonte_sai]
## mugnaia.farina
> La ruota gira!
mugnaia(contento): L'ho sentita prima io di lei. Ero già in piedi. Tieni, il primo sacco: portalo ad Agnese, che il villaggio ha fame.
[+farina] [!farina]
## mugnaia.api
> Quante api!
mugnaia: Sono offese. In questa casa le notizie si dicono prima alle api, e poi alla gente. Chi nasce, chi muore, chi parte. È sempre stato così.
r: E adesso?
mugnaia(imbarazzato): Della principessa non ho avuto cuore di dirglielo. Hanno capito che c'è qualcosa, e da allora pungono.
[!api_sai]
## mugnaia.asino
> Come sta Quirino?
mugnaia: Gli ballano i due ferri davanti. Sono vecchi quanto me, hanno fatto la strada del mercato diecimila volte. Ma non se li lascia toccare, se non è di buon umore.
r: E quando è di buon umore?
mugnaia: Quando è stagione di mele.
[!asino_sai]
## mugnaia.ponte
> Conosci il vecchio del ponte?
mugnaia(pensoso): Era zio di mia nonna. Da ragazzo ci si mise a sedere per aspettare qualcuno, e disse: «Mi alzo quando mi chiamano». Poi quelli che lo chiamavano per nome sono morti tutti.
r: E come si chiama?
mugnaia: Anselmo. Che strano, dirlo. Saranno trent'anni che non lo diceva nessuno.
[!anselmo]
## mugnaia.fame
> Avresti qualcosa da mangiare, per la strada?
mugnaia: Un formaggio di capra. È fresco e tondo, l'altra settimana l'ho scambiato per un sasso e ci ho fermato la porta. Tieni.
[+formaggio] [!formaggio]
mugnaia: Quando lo stringi, piange. Avvolgilo bene.
## mugnaia.lana
> Come si fa a non perdersi, nel bosco?
mugnaia: O ti accompagna uno del bosco, o leghi un filo al primo albero e non lo lasci. Gli alberi ti girano intorno, ma il filo non lo sanno girare. Prendi la mia lana, è rossa.
[+gomitolo] [!gomitolo]
## mugnaia.via
> Grazie, Berta.
mugnaia: E non andargli dietro!
r: Al drago?
mugnaia: All'asino!
--
> Vado.
mugnaia: Se la fonte si aggiusta, me ne accorgo. Tu torna a prendere la farina.
## asino.ciao
Rolando gli disse buongiorno. Quirino mosse un orecchio, uno solo, per non impegnarsi.
--
L'asino pensava. Quando pensava, spostava il peso da un ferro all'altro, e il ferro ballava: tac.
## asino.usa
Rolando gli girò intorno per guardare meglio i ferri. Arrivato a metà del giro, vide un orecchio che andava indietro e uno zoccolo che si sollevava, con calma.
Tornò davanti. Lo zoccolo tornò giù.
--
Passò dietro.
[suono:colpo] [morte:m_asino]
## asino.amico
Rolando gli accarezzò la fronte. Quirino chiuse gli occhi. Sapeva ancora di mela.
## asino.mela
[-mela] [!mela_data]
Quirino guardò la mela. Poi guardò Rolando. Poi la mela non c'era più.
Poiché era un asino di parola, sollevò la zampa davanti e la posò sul ginocchio del cavaliere. Il ferro venne via da solo, e anche l'altro.
[suono:ferro] [+ferri] [!ferri_asino]
## melo.prendi
Rolando salì sul primo ramo e scelse una mela rossa. Il melo si chinò un poco, come fa chi accompagna alla porta.
[+mela]
## melo.basta
Una in tasca c'era già. Le altre dovevano finire di arrossire.
## macina.usa
Rolando posò la mano sulla pietra. Era fredda e pesante, e aspettava.
## ruota.usa
La ruota passava, passava, passava. Veniva voglia di salirci sopra. Una pala gli prese il lembo del mantello, tirò due volte, e poi lasciò.
--
Ci salì sopra.
[suono:tuffo] [morte:m_macina]
## arnie.menu
Le tre arnie ronzavano basso, come un discorso che si interrompe quando entra qualcuno. Le api uscirono e si misero in riga davanti a lui, tutte con la testa nella sua direzione.
## arnie.mano
>* Infila la mano nell'arnia
[suono:api]
La mano entrò. Le api, invece, uscirono.
[morte:m_api]
## arnie.notizie
>* Racconta alle api che cosa è successo
Rolando si tolse il guanto e bussò piano, tre volte, come si bussa a una camera.
r: Vi porto una notizia, e chiedo scusa del ritardo. Hanno portato via la principessa Elena. Vado a riprenderla.
Il ronzio smise. Per un momento si sentì crescere l'erba.
Poi le api rientrarono, a una a una. Sulla soglia, quando furono dentro, c'era un pezzo di cera pulita, grande come un pugno.
[+cera] [!cera_notizie]
## arnie.lascia
>* Torna indietro piano
Fece due passi all'indietro. Le api tornarono al loro discorso.
## arnie.fumo
[suono:fuoco]
Rolando accostò il pentolino di brace all'arnia e ci soffiò sopra. Il fumo entrò, le api tossirono e si fecero da parte. Prese un pezzo di cera, in fretta, senza guardarle.
[+cera] [!cera_fumo]
## arnie.basta
Le api avevano da fare. Una si posò sulla sua mano, fece due passi e ripartì.
--
Il ronzio, adesso, era quello di una casa in cui si parla d'altro.

## bosco.entra
Il bosco di Valverde era antico e ci teneva. Rolando si fermò al primo albero e disse buongiorno. Un ramo si spostò, e lui poté entrare.
[suono:lamento]
Poco più in là, qualcuno si lamentava sottovoce.
## volpe.ciao
volpe(sospetto): Fermo lì. Se sei venuto per la pelliccia, è occupata.
r: Sono venuto perché ti lamentavi.
volpe: Io? Cantavo. Però ho una zampa in un ferro che ha lo stemma del principe Ottone, e questo mi abbassa la voce.
--
volpe(triste): Lo dico senza dare importanza alla cosa. Fa male.
## volpe.mani
Rolando prese il ferro con tutte e due le mani e tirò. Si aprì di un dito e si richiuse.
volpe: Bravo. Adesso fa male da due parti. Serve una leva, cavaliere. Quella che porti al fianco è decorativa?
## volpe.libera
[suono:ferro]
Rolando infilò la spada fra i denti del ferro e spinse. La tagliola si aprì con uno sbadiglio e non si richiuse più.
[!volpe_libera]
La volpe fece tre passi, si sedette e si guardò la zampa come se fosse di un'altra.
volpe(sorpreso): Potevi tenerti la pelliccia. Le volpi queste cose se le ricordano. È il nostro difetto.
## volpe.fascia
[-nastro] [!volpe_fascia]
Rolando slegò il nastro azzurro dal polso, dove lo teneva, e lo girò tre volte attorno alla zampa.
volpe: Questo era di qualcuno.
r: Lo è ancora.
volpe(pensoso): Allora te lo riporto. Pulito.
## volpe2.ciao
volpe(contento): Cavaliere. Cammino già meglio di certi principi.
--
volpe: Ti ho sentito arrivare da quando eri un'idea.
--
volpe: Dimmi. Le orecchie ce le ho tutte e due.
## volpe.strada
> Dov'è la casa della strega?
volpe: Dove vuole lei. Ma il fumo non lo può spostare. Vieni, ti faccio vedere come si cammina qui: si guarda il fumo e si lascia che gli alberi dicano la loro.
[suono:foglie]
Fra due querce che un momento prima si tenevano per mano, c'era un viottolo.
[!sentiero] [!sentiero_volpe]
## volpe.strega
> Com'è, la strega?
volpe: Precisa. Tiene un libro dei conti da trecento anni. Se ti offre la zuppa, hai già sbagliato a sederti.
[!conti_sai]
## volpe.aiuto
> Grazie dell'aiuto.
volpe: Non ho ancora cominciato. Una volpe rende sempre in un altro posto, e quando fa più freddo.
## volpe.via
> Riposati.
volpe: Riposare è metà del mio mestiere.
--
> Ciao, volpe.
volpe: Guarda il fumo.
## bivio.usa
Rolando prese il sentiero di mezzo. Camminò un'ora. Poi vide un fungo che gli parve di conoscere, e dietro il fungo tre sentieri uguali.
--
Prese quello di destra. Il bosco lo riportò indietro con garbo, tenendolo per il mantello. Il sole era basso. Gli alberi si erano fatti più vicini, e uno aveva quasi un naso.
--
Per la terza volta prese un sentiero a caso. Ma la terza volta è diversa.
[morte:m_bosco]
## bivio.basta
Il viottolo giusto era lì, dietro le due querce, con il fumo in fondo.
## bivio.filo
[-gomitolo] [suono:foglie]
Rolando legò la lana al primo albero e s'incamminò, svolgendola. Il bosco girò, girò, girò. Il filo rosso rimase dritto.
Quando gli alberi si furono stancati, in fondo al filo c'erano una casetta e il suo fumo.
[!sentiero] [!sentiero_filo]
## quercia.usa
La quercia era cava, e dentro c'era un letto di muschio. Rolando si sedette un momento. Accanto a lui, sotto il muschio, c'era un altro cavaliere, che russava dal tempo di suo nonno.
Si rialzò. Sulla manica gli era già cresciuto un filo d'erba.
--
Solo cinque minuti, pensò Rolando, e ci si sdraiò.
[morte:m_muschio]
## alberi.usa
r: Buongiorno a tutti.
Gli alberi fecero quel rumore che sembra vento. A tenere l'orecchio bene accostato, diceva: «Tre volte. Alla porta della vecchia, tre volte».
[!bussare_sai]
--
Un ramo gli tolse una foglia dalla spalla.
## bussa.menu
La casa della strega stava in mezzo alla radura e gli dava le spalle. Non c'erano finestre, da quella parte: solo una porta stretta, che lo guardava dalla serratura.
--
La casa era ancora lì, voltata. Fumava con impazienza.
## bussa.una
>* Bussa una volta
[suono:colpo]
La casa si alzò di un palmo, fece mezzo giro e si rimise giù. Dov'era la porta, adesso c'era il muro. Poi, a poco a poco, tornò a girarsi.
## bussa.due
>* Bussa due volte
[suono:colpo]
Dentro qualcuno disse: «E la terza?» Poi la casa si voltò dall'altra parte, offesa.
## bussa.tre
>* Bussa tre volte
[suono:colpo] [pausa]
Al terzo colpo la casa sospirò, si girò tutta e aprì la porta come si apre un armadio.
[!casa] [vai:strega]
strega: Avanti, avanti. Quello che bussa tre volte vuole qualcosa. Gli altri vogliono solo raccontarlo.
strega(contento): Siediti. C'è la zuppa. Avrai fame, dopo tanta strada.
Era una vecchina pulita, con gli occhi chiari come acqua. La zuppa aveva un odore meraviglioso.
## bussa.calcio
>* Spinge la porta con la spalla
La porta non c'era più. La casa si era spostata di tre passi, e Rolando attraversò di corsa la radura fino a un cespuglio.
## bussa.lascia
>* Aspetta ancora un po'
Fece qualche passo indietro. La casa fece finta di niente.

## strega.ciao
strega: Allora? La zuppa si raffredda.
--
strega: Ancora in piedi. Mi piace chi sa stare in piedi. Però mi insospettisce.
--
strega: Sì?
## strega2.ciao
strega: Vieni pure. Con te sono pari, e con pochi si sta così bene.
--
strega: Che pane, quello. Ci penso ancora.
## strega3.ciao
strega(sospetto): Il mio fuoco ha una fiamma di meno. Il gatto dice che è stato il vento. Il vento con le tenaglie.
--
strega: Ti tengo d'occhio. Tutti e due, gli occhi.
## strega.fuoco
> Mi servirebbe il suo fuoco.
strega: Il mio fuoco è acceso da trecento anni. Non l'ho mai spento, non l'ho mai prestato, e non l'ho mai regalato.
r: Potrei pagarlo.
strega: Con che cosa? Un favore si chiede a chi ti deve qualcosa. E io non devo niente a nessuno: guarda pure il libro.
[!fuoco_strega]
## strega.regola
> Che cosa succede a chi mangia la zuppa?
strega(contento): Niente di male. Mangia, si riposa, e poi lava una pentola.
r: Una?
strega: Alla volta.
[!ospite_legge]
## strega.dama
> Chi è la dama con lo zaffiro?
strega: Non dico i nomi dei clienti. Ma le maniche si bruciano, a chi chiama i draghi senza saperlo fare.
r: Che cosa le ha venduto?
strega: Un fischietto. D'osso, nero. Con quello e un giuramento si lega chi non si dovrebbe legare. Ha mangiato tre bocconi, ha detto «ripasso», e non è ripassata.
r: E se passasse lei, a riscuotere?
strega: Io? Io vado dove il mio conto viene detto ad alta voce. Finora ha avuto l'accortezza di non parlarne.
[!debito]
## strega.drago
> Che cosa può fermare un drago?
strega: La gente dice: una spada. La spada lo ferma, sì. Come un sasso ferma un ruscello.
r: E che altro?
strega: Il nome. Quello vero, non Fulgor. Chi conosce il nome vero può chiamarlo, e chi viene chiamato deve ascoltare. È scritto addosso a lui, un pezzo per scaglia, ma chi si ferma a leggere?
[!nome_legge]
## strega.gigante
> Come si parla con un gigante?
strega: Subito. Prima che senta l'odore. Gli si chiede ospitalità con un inchino: un gigante non mangia i suoi ospiti. È la sola cosa che la sua mamma gli abbia insegnato.
[!gigante_legge]
## strega.via
> Buona giornata, signora.
strega: Torna quando hai fame.
--
> La lascio alla sua zuppa.
strega: È sempre lì. È la stessa da trecento anni, ci aggiungo una carota.
## zuppa.usa
Rolando si sedette solo per educazione. Il cucchiaio si alzò da solo e gli venne incontro.
Nell'angolo c'era una pila di pentole alta fino alle travi. In cima, un vecchio con l'elmo in testa ne lavava una. «Ha detto una sola» mormorò. «Una alla volta.»
Rolando posò il cucchiaio. Il cucchiaio parve deluso.
--
Era buonissima.
[morte:m_zuppa]
## pane.strega
r: È lei che mi ospita, e io non ho portato niente. Ho del pane. Vuole favorire?
La strega si fermò con il mestolo in aria. In trecento anni aveva offerto molto. Le aveva mai offerto qualcosa qualcuno? Ci pensò. No.
strega(sorpreso): È caldo?
r: Di stamattina.
[-pane]
Mangiò piano, tenendo la mano sotto il mento per le briciole. Poi guardò la crosta che le restava fra le dita, e capì.
strega: Ah. Ho mangiato alla tavola di un altro.
r: Alla sua tavola. Il pane era mio.
strega(contento): Furbo ed educato. Di solito è l'uno o l'altro. Va bene: ti devo una cosa. Scegli bene.
[!strega_pane]
r: Un poco del suo fuoco.
[suono:fuoco] [+brace]
strega: Tieni, in un pentolino. Non si spegne né col vento né con l'acqua. Trattalo bene, è più vecchio di me.
## pane.tavola
Rolando mise il pane in mezzo alla tavola, spezzato in due, come si fa in casa propria.
## forno.menu
Nel forno il fuoco stava seduto e pensava. Faceva un caldo tondo. La strega si era avvicinata senza rumore, e adesso era proprio dietro di lui.
strega: Bello, eh? Guarda pure dentro. Più dentro.
## forno.mano
>* Prende una brace con la mano
Le braci di trecento anni sono molto più calde di quelle di una sera.
[suono:fuoco] [morte:m_brace]
## forno.sporgi
>* Si sporge a guardare
Si sporse. Sentì una mano piccola e forte appoggiarsi sulla schiena.
[suono:porta] [morte:m_forno]
## forno.lascia
>* Si sposta di lato
Rolando fece un passo di lato. La strega, con naturalezza, chiuse lo sportello.
strega: Un'altra volta.
## forno.basta
Un poco di quel fuoco ce l'aveva già lui. L'altro restò seduto a pensare.
## forno.ruba
Rolando aspettò che la strega si voltasse verso il gatto. Poi le tenaglie entrarono nel forno e uscirono con una brace.
[suono:fuoco] [+brace] [!brace_rubata]
Il gatto aveva visto tutto. Fece cenno di no con la testa, lentamente, e tornò a dormire.
## conti.usa
Rolando voltò le pagine del libro. Trecento anni di prugne, zuppe e bucati. Quasi tutto era cancellato con una riga dritta: pagato, pagato, pagato.
L'ultimo conto era ancora aperto. «Una dama con lo zaffiro al dito. Tre bocconi di arrosto. Un fischietto d'osso. Ha detto che ripassa.»
[!conti] [!conti_sai]
--
«Una dama con lo zaffiro al dito.» Accanto la strega aveva disegnato una pentola, piccola, con cura.

## lago.entra
Del lago era rimasta metà. L'altra metà saliva al cielo in vapore, dalla parte della fonte.
## lago.entra2
[suono:acqua]
L'acqua era tornata al suo posto, e i pesci facevano il giro per vedere se mancava qualcosa.
## fonte.usa
Rolando si inginocchiò sul bordo. In fondo alla vasca ardeva una cosa rossa, larga come un piatto. L'acqua bolliva così forte che una rosa caduta dentro era già tisana.
Tese la mano, e il guanto cominciò a fumare. La ritirò.
--
Tese la mano fino in fondo.
[morte:m_fonte]
## fonte.tenaglie
[suono:vapore]
Le tenaglie entrarono nell'acqua, cercarono e strinsero. Venne su una scaglia di drago, rossa e oro, che cantava come il ferro caldo.
Appena fu fuori, la fonte tirò un lungo respiro. Poi si alzò limpida, scavalcò la pietra e corse giù verso il mulino.
[+scaglia1] [!scaglia1] [!fonte] [suono:acqua]
Sull'acqua, dove prima c'era il vapore, stava in piedi una donna trasparente.
fata(contento): Che brutto sogno. Ho sognato di essere un brodo.
## fonte.scudo
[suono:vapore]
Rolando infilò nella vasca lo scudo che non brucia, come un mestolo. Venne su una scaglia di drago, rossa e oro, che cantava come il ferro caldo.
La fonte tirò un lungo respiro. Poi si alzò limpida, scavalcò la pietra e corse giù verso il mulino.
[+scaglia1] [!scaglia1] [!fonte] [suono:acqua]
Sull'acqua, dove prima c'era il vapore, stava in piedi una donna trasparente.
fata(contento): Che brutto sogno. Ho sognato di essere un brodo.
## fonte.bevi
Rolando bevve dalle mani. Era fredda e sapeva di neve e di menta. Gli passò la stanchezza dalle ginocchia in giù.
--
Bevve ancora. In fondo alla fonte, un sasso bianco lo salutò, o forse era la luce.
## fata.ciao
fata(contento): Il cavaliere delle tenaglie. L'acqua parla molto bene di te, e l'acqua parla tutto il giorno.
--
fata: Siediti sul bordo. Da vicino mi si vede meglio, ma non molto.
--
fata: Dimmi.
## fata.drago
> Il drago ha fatto bollire la fonte apposta?
fata(triste): No. Si è fermato a bere, di notte, come una volta. Aveva un cerchio nero al collo, e il cerchio lo tirava. Si è strappato una scaglia cercando di toglierselo.
r: Un cerchio? Chi gliel'ha messo?
fata: Non lo so. Piangeva, e le lacrime di drago scottano.
[!collare_sai]
## fata.regina
> Lei ha conosciuto la regina?
fata: Si fermava qui, salendo alla montagna. Portava una torta. Una fetta per me e il resto per lui, che ama i canditi.
r: Per il re?
fata(contento): Per il drago.
[!regina_drago]
## fata.rana
> C'è qualcosa che posso fare per lei?
fata(pensoso): Avevo una rana. Teneva il tempo, la sera: senza di lei il lago va fuori ritmo. La notte del drago il vento se l'è portata verso la palude.
fata: Se la incontri, dille che l'acqua è tornata buona. A chi me la riporta riempio una fiala della mia.
[!rana_sai]
## fata.via
> A presto, signora.
fata: L'acqua ripassa sempre.
--
> Devo andare.
fata: Vai in discesa. Io faccio così.
## rana.casa
[suono:rana]
rana: Fermo. È qui. Riconosco il fango: è di famiglia.
[-rana] [!promessa]
Fece un salto lungo e perfetto. Dopo un momento, da tutte le rive, il lago cominciò ad andare a tempo.
rana(contento): Hai mantenuto. Ne ho conosciuti tre, di cavalieri. Gli altri due mi hanno detto «vediamo».
fata: Una cosa per una cosa. Tieni. Una goccia sveglia chi dorme male, e lava via quello che un altro ha versato.
[+fiala]
## rana.brodo
rana(spaventato): Lì dentro? Quella non è acqua, è minestra! Prima aggiusta la fonte. La promessa la tengo ferma io, intanto.
## rana2.ciao
rana(contento): Uno, due, tre. Uno, due, tre. Scusa, se parlo perdo il tempo.
--
rana: Gli altri cavalieri baciavano. Tu hai camminato. Molto meglio.
## fonte.basta
La fonte era tornata a essere una fonte. Non aveva bisogno di altro.
`;
