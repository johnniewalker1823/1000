// Atto secondo: il treno del deserto.
export default `
## treno.entra
_: Giovedì, le nove di sera. Il treno del deserto corre verso sud con sei carrozze e una settimana di polvere.
rusk: Professore, ingegnera. Che piacere. Ha cambiato idea sullo stipendio?
Ho cambiato aria.
rusk: Il deserto è caro, in questa stagione. Buon appetito.
brandt: Signori. Mi segnalano due biglietti del museo rubati. I vostri sono due, e sono del museo.
amina: Chi lo segnala?
brandt: Un signore magro che conta i vagoni. Finché non vedo un documento, restate in questa carrozza.
[!fermi]
## bagagliaio.entra
_: Il bagagliaio balla più del resto del treno. In mezzo c'è la cassa di Rusk, e intorno alla cassa ci sono Pock e Lund.
lund: Dodici bauli, una gabbia, una cassa. E adesso due persone di troppo.
## treno.fermi
brandt: Prima un documento, prego. Poi il treno è tutto vostro, tranne la locomotiva.
## brandt.ciao
brandt: Buonasera. Tutto regolare?
--
brandt: Dica, ma dica in fretta. Fra poco c'è la galleria lunga.
## brandt.biglietti
> I biglietti non sono rubati.
brandt: Le credo. Ma credere non è una voce del modulo. Mi serve una carta con i vostri nomi, la data e una firma.
## brandt.regole
> Che regole ci sono per i bagagli?
brandt: Diciotto. La più importante è quella degli animali vivi: la cassa si apre, si dà aria, si controlla il fondo. Senza eccezioni.
Anche se il proprietario protesta?
brandt: Soprattutto. Nel ventinove abbiamo avuto un coccodrillo dichiarato come contrabbasso.
[!sai_animali]
## brandt.fischi
> Che cosa vogliono dire i fischi?
brandt: Uno lungo, galleria: giù la testa. Due brevi, curva: tenersi. Tre brevi, via libera. Li ha scelti mio nonno, che era sordo.
[!fischi]
## brandt.animali
> Nel bagagliaio c'è una cassa con animali vivi. Chiusa.
brandt: Chiusa? Con l'etichetta sopra?
L'ha vista anche l'ingegnera.
brandt: Mi segua.
[+controllo vai:bagagliaio]
brandt: Chi è il responsabile di questa cassa?
lund: Io. Contiene una pietra.
brandt: Qui c'è scritto animali vivi. Regola quattro: si apre, si dà aria, si controlla il fondo.
lund: È un errore.
brandt: Allora la pietra non avrà freddo. Apra.
[!m2_ing]
_: Lund solleva la tavoletta e la tiene di taglio, per far vedere che non respira. A me va benissimo di taglio.
## brandt.via
>* Buon viaggio.
brandt: Quello lo dico io.
## brandt.visto
brandt: Museo delle antichità. Landi, Rezk. Missione «idrualica».
amina: È un termine tecnico.
brandt: Tre firme e un timbro. Questa è una carta come si deve. Scusate il disturbo, il treno è vostro.
[-fermi !visto]

## amina2.ciao
amina: Dormiremo quando saremo vecchi. Dimmi.
--
amina: Che c'è?
## amina2.calco
> Guarda il calco. C'è qualcosa che non torna.
amina: L'ultima fila si interrompe a metà di un segno.
Le righe arrivano al bordo e girano. Hanno scritto anche sul taglio.
amina: E noi abbiamo copiato solo la faccia. La cassa è nel bagagliaio.
[!bordo]
## amina2.cassa
> Come facciamo a vedere il taglio della tavoletta?
amina: O la fa aprire qualcuno che ha il diritto di farlo, o ci invitano a sedere, o la guardiamo da sopra.
Da sopra c'è il tetto.
amina: E sul tetto c'è un lucernario. Io ti reggo la scaletta, che è la parte importante.
## amina2.dorn
> Che cosa pensi di Hedda Dorn?
amina: È brava. Ha controllato le uscite prima di sedersi. Non le piace il suo padrone, ma le piace finire i lavori.
## amina2.perche
> Perché sei venuta?
amina: Perché qualcuno mille anni fa ha progettato un impianto che funziona ancora, e io voglio vedere le guarnizioni.
Io voglio vedere chi l'ha firmato.
amina: Allora ci serviamo tutti e due.
## amina2.via
>* Andiamo avanti.
amina: Dietro di te. Occhio alla porta.
## amina2.freno
amina: Il volano è bloccato dalla ruggine! Prima ungilo, poi facciamo leva. A mano non si muove.

## rusk2.ciao
rusk: Si sieda. Il caffè lo offro io, il resto lo compro.
--
rusk: Mi dica, professore.
## rusk2.acqua
> Che cosa farà con l'acqua del Luma?
rusk: Una diga. Un milione di balle di cotone. Strade, scuole, un ospedale con il mio nome.
E gli orti di Ashkera?
rusk: Compreranno la verdura. Come tutti.
## rusk2.airone
> E se l'airone non fosse quello che crede?
rusk: L'usanza dice chi lo tiene. Non dice che cos'è.
_: Prende due zollette, le posa su una bilancina d'argento, ne rimette via un pezzetto.
## rusk2.pesa
> Pesa anche lo zucchero?
rusk: Peso tutto quello che compro. Una volta mi hanno venduto un Buddha d'oro che era ottone. Mancava metà del peso.
rusk: Da allora la bilancia viaggia con me. Non si offende nessuno, tranne chi ha qualcosa da nascondere.
[!pesa]
## rusk2.paga
> Chi paga la sua spedizione?
rusk: Il colonnello Strand. Il suo governo ha molte divise da cucire e poco cotone. Paga in anticipo, che è la sua qualità migliore.
## rusk2.via
>* Le lascio lo zucchero.
rusk: Quarantuno grammi. Se ne manca uno, so dove trovarla.
## dorn2.ciao
dorn: Landi. L'ho letta. L'articolo sui magazzini di grano. Chiaro, e corto.
--
dorn: Dica.
## dorn2.lavoro
> Lavora per Rusk da molto?
dorn: Lavoro per chi paga. Porto la gente dove vuole andare e la riporto indietro intera. Finora ha funzionato.
E lui paga?
dorn: Alla consegna.
## dorn2.noi
> Ha intenzione di fermarci?
dorn: Ho il compito di arrivare prima. Se la fermo è perché mi sta davanti.
## dorn2.mott
> Che cosa dice Mott della tavoletta?
dorn: Che è un inno alla regina delle rane. Lo dice da ieri mattina, con sempre meno rane.
## dorn2.via
>* Buona serata.
dorn: Lo è. Non succede niente.
## jonas.ciao
jonas: Zuppa, pollo o zuppa di pollo?
--
jonas: Un altro caffè? Lo faccio lungo, così arriva fino al confine.
## jonas.carte
> Ha un mazzo di carte?
jonas: Per i clienti che non dormono. Mancava il sette di fiori, ne ho disegnato uno io. Si riconosce, ha le foglie.
[+mazzo]
## jonas.pock
> Quei due nel bagagliaio cenano?
jonas: Il grosso è venuto tre volte. Ha detto che non mangia, che fa compagnia al pollo. Giocherebbe a carte, se trovasse in quattro.
[!sai_quattro]
## jonas.treno
> È da molto su questo treno?
jonas: Undici anni. Ho attraversato il deserto novecento volte e non l'ho mai visto di giorno.
## jonas.via
>* Grazie, Jonas.
jonas: A lei. Si tenga al bancone, che curviamo.
## oberlin.ciao
oberlin: Abbassi la voce, sto ascoltando. No, era un cuscinetto. Mi era sembrato un succiacapre.
Ettore Landi. Lei è?
oberlin: Oberlin, ornitologa. Vado a contare gli aironi del Luma. È il quarto anno, e non stanno mai fermi quando arrivo al duecento.
--
oberlin: Si sieda, ma non davanti al finestrino.
## oberlin.aironi
> Che cosa sa degli aironi?
oberlin: Che hanno le gambe lunghe e poca voglia di bagnarsi la pancia. Dove un airone sta in piedi, l'acqua è bassa. Si fidi più di lui che di una carta.
[!aironi]
## oberlin.carte
> Gioca a carte?
oberlin: Ho svernato tre volte in un faro con due biologi. Gioco a tutto.
Ci serve una quarta, nel bagagliaio.
oberlin: Prendo la giacca. E gli spiccioli.
[!oberlin_gioca]
## oberlin.gabbia
> È sua la gabbia nel bagagliaio?
oberlin: Vuota, all'andata. Al ritorno porto un paio di anelli e molte piume. L'etichetta si stacca da sola, ne ho una scorta.
## oberlin.via
>* La lascio ascoltare.
oberlin: Cuscinetto. Di nuovo.
## pock2.ciao
pock: Ah, quello della frittata. Cioè. Quello del museo.
--
pock: Qui non si tocca niente, dice Lund.
## pock2.carte
> Le piacciono le carte?
pock: Tanto. Ma Lund non gioca, dice che chi conta le carte viene cacciato. Ci vorrebbero altri tre.
[!sai_quattro]
## pock2.dorme
> Si dorme, sopra una cassa?
pock: Ho dormito dentro un pianoforte. Una cassa è un albergo.
## pock2.via
>* Buona guardia.
pock: Se lo dice lei.
## lund2.ciao
lund: Il documento era in regola, ho sentito. Me ne dispiace.
--
lund: Trecentododici traversine da quando mi parla.
## lund2.biglietti
> È stato lei a denunciare i biglietti.
lund: Ho segnalato una probabilità.
## lund2.cassa
> Se la cassa contenesse un animale, la aprirebbe?
lund: Aprirei a un funzionario con la regola in mano. Contro una regola non c'è niente da fare. È il suo bello.
[!sai_animali]
## lund2.via
>* Continui pure.
lund: Trecentosessanta.

## carte.due
pock: In due è malinconia. In quattro è una partita. Trovi una quarta persona, e la cassa fa da tavolo.
## carte.gioca
[+partita]
_: Pock spazza la cassa con la manica. La signora Oberlin dà le carte. Amina ha già capito che il sette di fiori ha le foglie.
[suono:carta]
pock: Vedo.
oberlin: E io rilancio, giovanotto.
_: Pock si appoggia al coperchio per pensare. Il coperchio scivola di una spanna. La tavoletta è di taglio, proprio sotto il mio naso.
amina: Ettore, tocca a te. Ettore?
Passo. Passo volentieri.
[-mazzo !m2_com]
## etichetta.prendi
L'etichetta penzola dalla gabbia vuota. «Animali vivi». Viene via con un dito.
[+etichetta]
--
Una mi basta. Con due sembrerebbe uno zoo.
## etichetta.attacca
Lund conta le traversine e Pock guarda Lund. Un po' di saliva, una pressione del pollice.
[-etichetta !etichettata]
amina: Adesso ci vuole qualcuno che legga le etichette per mestiere.
## tetto.entra
_: Il vento prova tutte le tasche. Davanti, la luna e il fumo. Il lucernario del bagagliaio è in fondo alla carrozza.
amina: Ascolta la locomotiva! I fischi vogliono dire qualcosa!
## tetto.uno
Un passo alla volta.
[suono:fischio_lungo]
_: Un fischio, lungo.
--
Da capo. Un passo alla volta.
[suono:fischio_lungo]
_: Un fischio, lungo.
## tetto.due
[suono:fischio_due]
_: Due fischi, brevi.
## tetto.tre
[suono:fischio_tre]
_: Tre fischi, brevi.
## tetto.sdraia
> Mi sdraio.
## tetto.aggrappa
> Mi aggrappo al bordo.
## tetto.corri
> Corro avanti.
## tetto.sdraia_ok
_: Il monte passa a un palmo dalla schiena. Buio, fumo, poi di nuovo le stelle.
La galleria l'ho sentita con i capelli.
## tetto.aggrappa_ok
_: La carrozza si piega tutta da una parte. Le gambe ci vanno. Le mani no.
Curva finita.
## tetto.corri_ok
_: Rettilineo. Dodici passi di corsa, e sotto i piedi c'è vetro invece di lamiera.
Dal lucernario vedo Mott che ha lasciato la cassa aperta e la lampada accesa. La tavoletta è in piedi, di taglio.
[!m2_azi]
_: Leggo a testa in giù. Poi torno indietro, che è uguale ma con più sonno.
[vai:bagagliaio]
## tetto.sbaglio
_: Non era il fischio giusto per quello. Un urto, una scivolata, e la scaletta mi ferma con una certa decisione.
amina: Ti tengo! Un fischio lungo è galleria, due sono curva, tre via libera. Riprova con calma, il treno non scappa.
[!fischi]
## tetto.lascia
>* Torno alla scaletta.
Ci ripenso dal lato della scaletta.
## taglio.letto
Eccolo, il taglio. Il sole con una barra. La foglia con una barra e una goccia. L'onda con due barre.
amina: Tre, quattro, sei. Sole, foglia, onda. Magra, semina, piena?
E in fondo: «Alla semina si vede la strada.» Con una coppa disegnata accanto.
amina: Una coppa. Ad Ashkera misurano l'acqua con le coppe. Dobbiamo trovare quella giusta.
[!taglio pausa suono:colpo]
_: Un colpo. Poi un silenzio che un treno non dovrebbe fare.
amina: Ettore. La locomotiva si allontana.
Forse siamo noi che ci allontaniamo.
_: Dalla coda del treno Pock ci saluta con la mano. Con l'altra tiene il gancio della carrozza. La cassa di Rusk è già di là.
pock: Mi dispiace! È venuto l'ordine!
[+sganciata -controllo -partita vai:bagagliaio]
amina: Siamo in discesa. E in fondo alla discesa c'è un viadotto.
amina: Il freno a mano! Quel volano là!
## freno.mani
Tiro con tutto il peso. Il volano mi guarda e resta dov'è.
amina: È ruggine! Ci vuole qualcosa che scivoli, e poi qualcosa che faccia leva!
--
A mani nude no. Unto, e con una leva.
## freno.secco
La spranga entra fra i raggi, ma il volano non cede. Se insisto si piega la spranga.
amina: Prima ungi il perno!
## freno.unge
_: L'olio cola sul perno. La ruggine cambia colore e, un poco, idea.
[-olio !unto]
amina: Adesso la leva!
## freno.fermo
Al tre. Uno, due...
[suono:ferro]
_: Tiriamo tutti e due al due. Le ruote urlano, la carrozza trema, rallenta, si ferma.
_: Davanti ai respingenti comincia il viadotto. Sotto il viadotto non comincia niente.
amina: Avevi detto al tre.
Hai tirato anche tu.
amina: Certo. Ti conosco.
_: All'alba un carro di meloni ci porta in città.
[-spranga atto:3 vai:bazar]
## lanterna.svita
L'olio della lanterna. Ne basta mezzo serbatoio, l'altra metà continua a farci luce.
[+olio]
--
L'olio che serve l'ho già preso.
## lanterna.presto
Fa già poca luce così.
## attrezzi.prendi
Una spranga di ferro, lunga un braccio. Era appesa sotto la scritta «Solo in caso di necessità».
[+spranga]
--
Il resto sono martelli. Non è una situazione da martelli.
## attrezzi.presto
«Solo in caso di necessità». Per ora ho solo una curiosità.
## cassa2.no
lund: Quella cassa è a trentadue centimetri dalla sua mano. Vorrei che fossero di più.
--
pock: È chiusa, professore. Ci sto seduto io.
## bauli.fruga
Il primo baule è chiuso. Il secondo contiene cappelli. Lund ha già scritto che ho aperto il secondo.
--
Cappelli. Sempre cappelli.
## tendina.scosta
Buio, e il mio naso. Ogni tanto un fuoco lontano, di qualcuno che conosce la strada.
## vista.fischi
[!fischi]
«Segnali. Uno lungo: galleria. Due brevi: curva. Tre brevi: via libera.» Sotto: «È vietato salire sul tetto». Sotto, a mano: «anche a Lei, signora Oberlin».
--
Uno lungo, galleria. Due brevi, curva. Tre brevi, via libera.
## vista.regole
[!sai_animali]
«Regola quattro. Le casse con animali vivi si aprono e si arieggiano alla presenza del capotreno.» È l'unica riga sottolineata due volte.
--
«Animali vivi: si apre.» Le altre diciassette regole dicono che non si apre niente.
`;
