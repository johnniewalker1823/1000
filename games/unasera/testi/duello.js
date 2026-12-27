// Mezzogiorno a Cedar Hill. Formato: vedi motore.js
export default `
= titolo | Mezzogiorno a Cedar Hill
= genere | Il duello
= epoca | Cedar Hill, estate 1881
= invito | Tre uomini hanno sfidato Silas Crow a mezzogiorno. Tre croci sulla collina. Oggi tocca allo sceriffo nuovo.
= atto1 | Le otto del mattino · La sfida
= atto2 | Le dieci e mezzo · Undici rintocchi
= atto3 | Mancano pochi minuti · Mezzogiorno
= fine.giusto | Mezzogiorno giusto | Dodici rintocchi, contati uno per uno da tutta Cedar Hill. Silas Crow partì la sera stessa per il tribunale di Santa Rita, con i polsi legati e un anello in meno. Virgil Pike raccontò tutto al giudice, date comprese. La sorgente rimase dov’era, cioè di Martha Reed. Sulla porta dell’ufficio, sotto il nome di Tom Harlan, qualcuno aggiunse col gesso: «E Danny».
= fine.sveglia | La città si sveglia | Il colpo di Crow portò via a Tom Harlan il cappello e la pistola. Ma quando Crow alzò di nuovo la mano, sentì uno scatto alle sue spalle. Poi un altro, poi venti. Belle, Doc, il fabbro, la maestra: erano tutti in strada, ognuno con quello che aveva trovato in casa. Crow contò i fucili, poi le scope, e lasciò cadere la pistola. «Ci abbiamo messo tre croci», disse Belle, «ma ci siamo svegliati».
= fine.undici | Undici rintocchi | Tom Harlan arrivò in mezzo alla strada con la mano ferma e gli occhi su Silas Crow. Guardava dalla parte sbagliata. All’undicesimo rintocco un colpo venne dal cielo, e Tom cadde con la spalla rotta prima di toccare la pistola. Doc lo salvò. Crow rilevò la sorgente per un dollaro. Dal letto, per tutto l’inverno, Tom sentì suonare mezzogiorno. E una volta, contando, capì.

* strada | La strada di Cedar Hill
chi: virgil?!preso
esce: saloon ufficio stalla campanile fattoria
* saloon | Il saloon di Belle
chi: crow belle
esce: strada
* ufficio | L’ufficio dello sceriffo
chi: danny virgil?preso
esce: strada
* stalla | La stalla
chi: doc
esce: strada
* campanile | Il campanile
esce: strada
* fattoria | La fattoria Reed
chi: martha
esce: strada

& milo | Tom | #f0b86a
& crow | Silas Crow | #d88a70
g: Silas Crow. Vestito nero senza un granello di polvere, in un posto fatto di polvere. All’indice porta un anello con una pietra rossa.
& belle | Belle | #f090a0
g: Belle Duvall. Il saloon è suo, le carte sono sue, i guai sono di tutti. Asciuga lo stesso bicchiere da un pezzo.
& virgil | Virgil | #a8c0a0
g: Virgil Pike. Telegrafista di mestiere, campanaro per mancanza d’altri. Quando gli parlo guarda in alto.
& martha | Martha Reed | #b8d080
g: Martha Reed. Mani da aratro, cappello da uomo, l’unica acqua buona in venti miglia.
& doc | Doc Whitby | #c8b8d8
g: Doc Whitby. Era il miglior medico della contea. Adesso è il migliore anche a dormire nella paglia.
& danny | Danny | #f0d888
g: Danny ha diciassette anni e una stella troppo grande. La lucida ogni mattina, casomai si accorcia.

@ strada.insegna | L’insegna del barbiere
g: Una forbice di legno appesa a due catene. In mezzo c’è un foro di pallottola.
u: Ci infilo un dito. Il foro non va dritto: scende. Chi ha sparato stava in alto, molto più in alto di un uomo in strada.
[!foro]
@ strada.croci | Le tre croci | Leggi
g: Sulla collina dietro le case ci sono tre croci nuove. Il legno non ha ancora fatto in tempo a scurirsi.
u: «Amos Tate, sceriffo.» «Joe Reed, allevatore.» «Il signor Lark, maestro.» Tutti e tre un sabato, tutti e tre a mezzogiorno.
[!tre_croci]
@ strada.centro | Il centro della strada | Aspetta mezzogiorno
g: Qui la polvere è più battuta. È il punto dove ci si mette per morire, a quanto pare.
u: L’ombra del campanile si accorcia. Se mi fermo qui, il prossimo che passa è Silas Crow.
[menu:pronto]
@ strada.abbeveratoio | L’abbeveratoio
g: Mezzo secco. Da quando Crow ha chiuso il canale, i cavalli bevono a turno.
u: Mi bagno la faccia. L’acqua è tiepida e sa di ferro.
@ saloon.piano | Il pianoforte
g: Un pianoforte con due tasti rotti. Belle dice che così le canzoni tristi durano meno.
u: Provo una nota. Crow alza un dito, e nel locale si smette di respirare. Suono la seconda.
@ saloon.specchio | Lo specchio
g: Lo specchio dietro il banco è incrinato in tre punti. Belle ci ha attaccato tre fiori secchi. Uno per croce.
[!tre_croci]
u: Mi guardo. La stella è dritta. La faccia, meno.
@ saloon.bottiglie | Le bottiglie
g: Whisky, whisky, sciroppo d’acero, whisky. E un barattolo del caffè. Vuoto.
u: Lascio stare. Mi serve la testa, almeno fino a mezzogiorno.
@ ufficio.registro | Il registro di Amos | Leggi
g: Il registro dello sceriffo Amos Tate. Calligrafia larga, frasi corte.
u: «Sabato 7: Joe Reed e Crow, mezzogiorno. Crow non ha quasi mosso la mano. Joe è morto. Non capisco.» L’ultima riga dice: «Guardare in su».
[!registro]
@ ufficio.cella | La cella
g: Quattro sbarre, un pagliericcio, un secchio. Danny ci tiene le scope.
u: La serratura gira. Per la prima volta in un anno la cella è pronta. Le scope vanno in un angolo.
@ ufficio.cassetto | Il cassetto delle prove | Cerca
g: Il cassetto dove Amos teneva quello che trovava per terra.
u: Un bossolo corto e tozzo, con un cartellino: «Colt di Crow, calibro 44». Amos era un uomo ordinato.
[+colt]
@ ufficio.manifesti | I manifesti
g: Facce e cifre. Quella di Crow non c’è: nessuno ha mai avuto il coraggio di attaccarla.
u: Stacco un manifesto vecchio. Dietro è bianco. Potrebbe servire presto.
@ stalla.cavallo | Domenica, la cavalla
g: Una cavalla grigia, larga come una porta. Sta proprio davanti alla parete degli attrezzi, e non ha appuntamenti.
u: La spingo. Domenica mi appoggia il muso sulla spalla e pesa un po’ di più.
@ stalla.scala | La scala a pioli | Prendi
g: Una scala lunga, appoggiata dietro la cavalla. Domenica le fa la guardia col sedere.
u: Non ci arrivo. Tra me e la scala ci sono sei quintali di tranquillità.
@ stalla.forgia | La forgia
g: Il fabbro è andato via dopo la seconda croce. La brace la tiene viva Danny, per i ferri.
u: Un colpo di mantice. La brace si sveglia. Più in fretta di Doc.
@ stalla.paglia | La balla di paglia
g: Paglia, un cappello, una bottiglia vuota. Il letto di un medico.
u: Ci sono solo pulci e rimorsi.
@ campanile.gradini | I gradini | Sali ? !su
g: Una scala di legno che gira nella torre. A metà mancano sei gradini. Il taglio è netto: li ha segati qualcuno.
[!segati]
u: Arrivo fino al buco. Oltre non si passa, senza una scala a pioli. Eppure qualcuno ci passa, e poi se la tira su.
[!segati]
@ campanile.corda | La corda della campana
g: La corda scende fino a terra. In basso è lucida di mani. Ma più in alto ha un secondo nodo, lucido anche quello.
u: Non la tiro: con un rintocco fuori orario farei prendere un colpo a mezza città.
@ campanile.orme | Le orme nella polvere
g: Stivali piccoli, tacco consumato a sinistra. Salgono e scendono, sempre gli stessi.
u: Ci metto accanto il mio stivale. Troppo grande. Non sono di Crow e non sono miei.
@ campanile.finestra | La feritoia ? su
g: Da qui la strada è tutta sotto: il barbiere, il saloon, il centro. Sul legno c’è un’ombra nera di polvere da sparo.
[!polvere]
u: Mi stendo dove si è steso lui. Ho il centro della strada dritto davanti agli occhi. Un bambino non lo sbaglierebbe.
[!polvere]
@ campanile.bossolo | Qualcosa che brilla ? su+!bossolo
g: In una fessura del pavimento c’è un pezzetto d’ottone.
u: Un bossolo lungo e sottile. Un fucile. Lo hanno cercato, credo, ma con la mano sbagliata.
[+bossolo]
@ fattoria.sorgente | La sorgente
g: L’acqua esce dalla roccia fredda e chiara, e non chiede il permesso a nessuno. È per questa che Crow vuole la terra.
[!sorgente]
u: Bevo. Capisco Martha. Capisco perfino Crow, per un secondo.
[!sorgente]
@ fattoria.melo | Il melo | Cogli
g: L’unico melo di Cedar Hill. Le mele sono piccole e orgogliose.
u: Ne prendo una. Martha fa finta di non vedere.
[+mela]
@ fattoria.portico | Il portico
g: Due sedie. Una è girata verso il muro da maggio.
u: Mi appoggio alla ringhiera. Da qui il campanile sembra un dito alzato.
@ fattoria.recinto | Il recinto
g: Sei galline e un tacchino che si crede sceriffo.
u: Il tacchino mi sbarra la strada. Uno a zero per lui.

$ colt | Il bossolo della Colt
i: Corto, grosso, calibro 44. È della pistola di Crow.
o: Da solo dice soltanto che Crow ha sparato. Lo sapevamo. // Va confrontato con qualcos’altro.
$ chicchi | Un sacchetto di caffè
i: Caffè in chicchi, tostato da Martha. Profuma da dentro il sacchetto.
o: I chicchi si macinano e si bollono. Io so solo berlo. // Ci vuole una caffettiera, e una persona capace.
$ caffe | Un caffè nero
i: Il caffè di Belle. Il cucchiaino sta in piedi da solo.
o: Sprecarlo così sarebbe un reato, e lo sceriffo sono io. // È per qualcuno che dorme troppo.
$ mela | Una mela
i: Piccola, dura, profumata. Conosco qualcuno che per una mela si sposterebbe.
o: Lì una mela non serve. // La tengo per chi se la merita.
$ scala | La scala a pioli
i: Tre metri di scala. Portarla a spasso per la città non passa inosservato.
o: Qui non c’è niente da raggiungere. // Ci sbatto contro una trave. La scala non è fatta per girare in tondo.
$ pallottola | La seconda pallottola
i: L’ha tolta Doc dalla schiena di Amos. È lunga e sottile. Non viene da una pistola.
o: La rimetto in tasca. Pesa più di quello che pesa. // Serve qualcosa con cui confrontarla.
$ bossolo | Il bossolo di fucile
i: Ottone, lungo, sottile. L’ho trovato nel campanile, dove di solito si va a suonare.
o: Lo stringo nel pugno. Non è ancora il momento. // Questo deve vederlo la persona giusta.

% sfida | Crow mi ha sfidato: oggi, a mezzogiorno, in mezzo alla strada.
% tre_croci | Tre persone hanno affrontato Crow, e tre sono morte. Sempre a mezzogiorno.
% foro | Il foro nell’insegna del barbiere scende dall’alto: qualcuno ha sparato da un punto molto alto.
% registro | L’ultima riga di Amos nel registro: «Guardare in su».
% sorgente | Crow vuole la sorgente di Martha. Chi si oppone, viene sfidato.
% due_colpi | Amos aveva due pallottole in corpo. Una di Crow, una nella schiena.
% fucile | La pallottola nella schiena di Amos viene da un fucile, non dalla Colt di Crow.
% rintocchi | Il giorno in cui morì Amos, la campana suonò undici volte. Chi suonava aveva le mani occupate.
% segati | I gradini del campanile sono stati segati. Ci sale solo chi ha una scala.
% polvere | Dalla feritoia del campanile si vede il centro della strada. Il legno è nero di polvere da sparo.
% preso | Virgil sparava dal campanile, coperto dalla campana. Adesso è in cella.
% campanaro | Oggi a mezzogiorno la campana la suona Martha. Dodici colpi, contati.
% anello | Quando Crow bluffa, gira l’anello. Quando fa sul serio, l’anello sta fermo.

? alto | inizio | foro | Come muoiono gli avversari di Crow? | Qualcosa, in strada, porta ancora il segno dell’ultimo duello. | Un foro ha una direzione. | Tocca l’insegna del barbiere e infilaci il dito.
? doc | inizio | sveglio | Come si sveglia Doc? | Un dottore si cura come tutti: col caffè. | Belle ha la caffettiera, Martha ha il caffè. | Chiedi il caffè a Martha, portalo a Belle, e poi porta la tazza a Doc.
? colpi | due_colpi | fucile | Da dove viene la seconda pallottola? | Amos teneva un esempio dei colpi di Crow. | È nel cassetto delle prove, in ufficio. | Cerca nel cassetto e unisci la pallottola al bossolo della Colt.
? torre | foro | su | Come si sale sul campanile? | Mancano sei gradini: serve una scala. | Nella stalla ce n’è una, ma c’è qualcuno davanti. | Cogli una mela alla fattoria, dalla a Domenica e porta la scala al campanile.
? chi | bossolo | preso | Chi ha sparato dal campanile? | Chi ha la chiave della campana. | Il giorno in cui morì Amos mancava un rintocco. | Mostra il bossolo a Virgil, in strada.
? crow | preso | anello | Come si batte Crow? | Prima di guardarlo a mezzogiorno, bisogna imparare a leggerlo. | Gioca a carte tutto il giorno. | Vai al saloon e chiedi a Crow una partita.
? campana | preso | campanaro | Chi suona la campana, adesso? | Serve qualcuno che sappia contare fino a dodici. | Qualcuno conta i rintocchi da mesi. | Chiedilo a Martha.

~ crow
colt(sorride): Quella è mia. Tienila pure: ne ho altre cinque.
chicchi|caffe: Il caffè lo bevo dopo. Dopo mezzogiorno ha un altro sapore.
mela: Una mela per il maestro? Anche il vostro maestro era un tipo gentile.
pallottola(sospetto): Dove l’hai presa? / In una schiena. / Le schiene sono piene di sorprese.
bossolo(sospetto): Bell’oggetto. Un po’ lungo, per un uomo corto come te.
scala: Vuoi scappare dal tetto? La porta è lì, sceriffo.
resto: Non compro niente. Io prendo. // Ti tremano le mani, o è l’oggetto? // Rimettilo via, prima che mi annoi.
~ belle
colt: Quel rumore lo conosco. Mi è costato uno specchio.
mela: Una mela? Sei il primo che mi porta qualcosa invece di chiedermi credito.
caffe: È per Doc? Portaglielo, prima che si addensi del tutto.
pallottola(triste): Amos… metteva sempre lo zucchero due volte. Trova chi è stato, Tom.
bossolo(sorpreso): Un fucile? In questa città hanno il fucile in quattro. Uno solo ha anche la chiave del campanile.
scala: Nel mio locale? Se rompi il lampadario, lo canti tu il sabato.
resto: Mettilo sul banco e vediamo se qualcuno lo compra. // Tom, tesoro, io vendo da bere. // Bello. Adesso rimettilo dov’era.
~ virgil
colt: Una Colt. Sì. Crow. Lo sanno tutti. Buona giornata.
pallottola(paura): Non… non è roba da telegrafo. Io mando solo parole.
scala(paura): Quella scala? A che cosa ti serve? / A salire. / Certo. Che sciocco. A salire.
mela: No, grazie. Ho lo stomaco chiuso. Da maggio.
chicchi|caffe: Mi rende nervoso. Di più.
resto: Dieci centesimi a parola, sceriffo. Quello non è una parola. // Devo stare vicino al telegrafo. // Non so niente. Di niente.
~ martha
colt: Joe ne aveva una uguale. Non ha fatto in tempo a tirarla fuori.
mela(sorride): Ti ho visto, sai. Le mele rubate sono le più buone.
chicchi: È per Doc? Digli che se torna medico, gliene mando un sacco.
caffe: Belle lo fa da tagliare col coltello. Ma il caffè è mio.
pallottola: Allora c’era un secondo sparo. Lo dicevo, io, e tutti a guardarmi con pietà.
bossolo(offeso): Dal campanile. Dove andiamo a pregare. / Sopra. / Ancora peggio.
scala: Se è per il tetto, comincia dalla parte che perde.
resto: Alla terra non serve. Quindi neanche a me. // Mettilo giù e dammi una mano col secchio. // Non so. Io so di pioggia e di galline.
~ doc
colt: Grossa, lenta, rumorosa. Le conosco da dentro, quelle.
mela(sorride): Una mela al giorno leva il medico di torno. Vuoi che me ne vada?
chicchi: Così interi no. Ho ancora qualche dente e ci tengo.
pallottola: È lei. L’ho guardata tutte le sere, per tre mesi, attraverso il fondo del bicchiere.
bossolo: E questa è la sua casa. Entrano una nell’altra come un cassetto. / Sei sicuro? / Oggi sono sobrio. Oggi sono sicuro.
scala: Per tirarmi su bastava il caffè.
resto: Non è un sintomo che conosco. // Mettici del ghiaccio. Va bene quasi per tutto. // Te lo dico dopo il secondo caffè.
~ danny
colt: L’ha etichettata Amos. Io ho tenuto il cassetto in ordine, per quando tornava qualcuno.
mela: È per Domenica? Per una mela, quella, traslocherebbe.
chicchi|caffe: Io bevo latte, signore. Cioè… sì, anche caffè. Nero.
bossolo(sorpreso): Un trentotto lungo! È da fucile, signore. Non da pistola.
scala: La tengo io, se sale! Le scale le tengo benissimo.
resto: Lo scrivo nel registro, signore? // Posso toccarlo? No? Va bene. // Amos avrebbe detto: «Prima pensa, poi chiedi a Danny».

## inizio
_: Le otto del mattino. Il sole ha già deciso che sarà una brutta giornata. In mezzo alla strada, un uomo in nero aspetta lo sceriffo nuovo.
crow(sorride): Tom Harlan. Da una settimana hai la stella, e già dici a Martha Reed di non vendere.
milo: La terra è sua. Se non vuole vendere, non vende.
crow: Anche Joe la pensava così. E Amos. E il maestro, pover’uomo.
crow(calmo): Facciamo le cose per bene. Oggi. Mezzogiorno. Quando la campana smette di suonare, uno di noi due compra la sorgente.
_: Gira l’anello col pollice, sorride e rientra nel saloon. La strada ricomincia a respirare.
danny(paura): Signore… tre su tre. Non è solo veloce. Certe volte la mano nemmeno la muove.
milo(pensoso): Allora ho quattro ore per capire come fa.
[!sfida] [!inizio]

## crow.ciao
crow(sorride): Lo sceriffo. Siediti. Mancano ancora delle ore, e io detesto aspettare da solo.
--
crow: Ancora vivo? Bravo.
## crow.ciao@2 ? preso
crow(sospetto): Il telegrafista non è al suo posto. Spero che stia bene. Mi mancherebbe.
## crow.perche
> Perché proprio la sorgente?
crow: Perché chi ha l’acqua ha la città. Chi ha la città non deve più alzare la voce. A me fa male, alzare la voce.
[!sorgente]
## crow.mani
> Dicono che tu la mano non la muova nemmeno.
crow(furbo): Dicono tante cose. Quelli che possono dirlo erano sul marciapiede. Gli altri tre non hanno lasciato commenti.
## crow.partita ? !anello # resta
> Una partita a carte, per ingannare l’attesa.
crow(sorride): Sette mani. Se mi leggi in faccia, sei morto. In faccia non ho mai scritto niente.
[prova:carte]
## crow.dopo ? anello
> Bella partita.
crow(offeso): Le carte sono carta, sceriffo. Il piombo pesa.
## prova.carte.si
_: Crow posa le carte. Il pollice, senza che lui se ne accorga, è tornato sull’anello.
milo(pensoso): In faccia no. In mano sì. Quando non ha niente, gira l’anello. Quando ha le carte buone, sta fermo.
[!anello]
crow(offeso): Goditi le monete. Sono fino a mezzogiorno.
## prova.carte.no
crow(ride): Tu guardi dove voglio io, sceriffo. Il cappello, il sorriso, le dita. Torna quando hai imparato dove si guarda.
## prova.carte.oltre
belle(calmo): Tom. Vieni qui, ti asciugo il gomito.
_: Belle passa lo straccio sul banco e parla senza muovere le labbra.
belle: L’anello. Quando non ha niente in mano, lo gira. Lo vedo da due anni, nello specchio.
[!anello]

## belle.ciao
belle: Ciao, Tom. Da bere? È presto, ma oggi è tardi.
--
belle: Dimmi, Tom.
## belle.ciao@2 ? preso
belle(sorride): Danny l’ha raccontato a mezza città. L’altra metà l’ho avvisata io.
## belle.duelli
> Che cosa hai visto, negli altri duelli?
belle(triste): Quello che vedono tutti. La campana comincia, e nessuno parla. All’improvviso uno sparo, uno cade. Crow ha la pistola in mano. Ma io non l’ho mai vista uscire dalla fondina.
milo: Con la campana che suona, si sentirebbe un secondo sparo?
belle(pensoso): No. Con quella campana non si sentirebbe nemmeno un treno.
[!tre_croci]
## belle.caffe ? !caffe+!sveglio+!chicchi
> Ho bisogno di un caffè forte. Per Doc.
belle: Il barattolo è vuoto: Crow se lo beve tutto e non paga. Se mi porti dei chicchi, te lo faccio così forte che il cucchiaino resta in piedi. Martha se lo tosta da sola.
## belle.carte
> Crow gioca sempre a quel tavolo?
belle: Dalla mattina alla sera. Vince quasi sempre. Dicono che non si riesca a leggergli la faccia.
belle(furbo): È vero. La faccia no.
## belle.virgil ? !preso
> Che tipo è Virgil Pike?
belle: Un brav’uomo che gioca male. A marzo doveva a Crow quattrocento dollari. In aprile non gli doveva più niente. Io con le carte non ho mai visto un miracolo.
[!debito]
## con.chicchi.belle
belle(sorride): Questo è caffè. Dammi due minuti.
_: Macina, bolle, versa. L’odore fa voltare perfino Crow.
belle: Attento. Non farlo cadere: buca il pavimento.
[-chicchi] [+caffe]

## virgil.ciao
virgil(paura): Sceriffo. Oggi il telegrafo è… è molto occupato.
--
virgil: Sì? No. Cioè, dica.
## virgil.ciao@2 ? preso
virgil(triste): Mi porti notizie, o solo la cena?
## virgil.campana ? !preso
> È lei che suona la campana?
virgil: Da quando è morto il sagrestano. Dodici colpi a mezzogiorno. Non è difficile.
milo: Sempre dodici?
virgil(dubbio): Sempre. Certo. Dodici. Perché, qualcuno conta?
[!campanaro_v]
## virgil.torre ? segati+!preso
> I gradini del campanile sono segati.
virgil(paura): Il legno vecchio… cade. Io suono da terra. La corda arriva fino a terra. Non c’è motivo di salire, lassù. Nessuno.
## virgil.rintocchi ? rintocchi+!preso
> Il giorno di Amos i rintocchi furono undici.
virgil(paura): Il vento. Con il vento un colpo si perde.
milo(sospetto): Quel giorno non c’era vento. C’era una polvere ferma come oggi.
virgil: Non mi ricordo. Mi scusi. Il telegrafo.
## virgil.debito ? debito+!preso
> Come ha pagato quei quattrocento dollari a Crow?
virgil(triste): Ho… lavorato.
milo: A battere telegrammi?
virgil: Non mi chieda altro, la prego. Non qui, in strada.
## con.bossolo.virgil ? !preso
_: Virgil guarda il pezzetto d’ottone. Poi guarda il campanile. Poi si siede per terra, come se qualcuno gli avesse tolto le ossa.
virgil(triste): L’ho cercato per tre mesi. In ginocchio. Tutte le notti.
milo: Quattrocento dollari.
virgil: Doveva essere una volta sola. Mi legavo la corda a un piede, tiravo, e al rintocco… sparavo. Con Amos ho perso il conto. Lui mi aveva insegnato a pescare.
milo(triste): In piedi, Virgil.
_: Danny arriva di corsa, con le manette già in mano. Le mani gli tremano, ma la voce no.
danny(deciso): Virgil Pike, la dichiaro in arresto. Si dice così, vero, signore?
milo: Si dice così.
[!preso] [atto:2]
## virgil.perche ? preso
> Crow ti aspetta lassù, a mezzogiorno?
virgil: Sì. Guarderà la feritoia, prima di cominciare. Se non vede niente, capirà di essere solo.
virgil(triste): E da solo Crow è veloce, sceriffo. Molto. Ma ha più paura di quanta ne mostri.
## virgil.giudice ? preso
> Lo ripeterai davanti al giudice?
virgil(deciso): Ogni parola. Gratis.

## martha.ciao
martha: Harlan. Se sei venuto a dirmi di vendere, il tacchino morde.
--
martha: Dimmi, ma cammina: l’acqua non si porta da sola.
## martha.sorgente
> Quanto ti ha offerto Crow?
martha: Prima cento dollari. Poi cinquanta. Poi Joe. Mio fratello gli ha detto di no in mezzo alla strada, a mezzogiorno.
martha(triste): Da allora mi offre un dollaro, e lo dice sorridendo.
[!sorgente]
## martha.rintocchi
> Da qui si sente la campana?
martha: Si sente bene. Io conto. Da quando è morto Joe conto sempre, non so perché. Con Joe dodici, col maestro dodici.
martha(dubbio): Con Amos, undici. Ho pensato di avere sbagliato io.
milo(pensoso): Forse ha sbagliato chi suonava. O aveva le mani occupate.
[!rintocchi]
## martha.caffe ? !chicchi+!caffe+!sveglio
> Mi servirebbe del caffè, per svegliare Doc.
martha: Svegliare Doc? Allora ci credi davvero, a quello che fai. Tieni. L’ho tostato ieri.
[+chicchi]
## martha.campana ? preso+!campanaro
> Oggi manca chi suona la campana. Tu sai contare fino a dodici.
martha(sorpreso): Io? Lassù?
milo: Da terra. La corda arriva fino a terra.
martha(deciso): Dodici colpi. Né uno di più, né uno di meno. Uno è per Joe.
[!campanaro]
## martha.tacchino
> E quel tacchino?
martha: Si chiama Generale. Ha già cacciato due uomini di Crow. Se perdi, a mezzogiorno e cinque la stella la do a lui.

## doc.ciao ? sveglio
doc: Sobrio alle nove di mattina. Non mi succedeva da maggio. La luce è un po’ forte.
--
doc: Sono qui. Più o meno tutto.
## doc.ciao@2 ? !sveglio # solo
_: Doc russa con precisione professionale. Lo scuoto. Mi augura la buonanotte, in latino.
--
_: Niente da fare. Ci vuole qualcosa di più forte di uno sceriffo.
## con.caffe.doc ? !sveglio
_: Gli passo la tazza sotto il naso. Prima si sveglia il naso, poi un occhio, poi la coscienza.
doc(sorpreso): Questo caffè è illegale.
milo: L’ha fatto Belle. Amos Tate, Doc. L’hai esaminato tu.
doc(triste): Speravo che nessuno me lo chiedesse più. E speravo tutti i giorni che qualcuno me lo chiedesse.
[-caffe] [!sveglio] [menu:doc]
## doc.amos ? sveglio
> Di che cosa è morto Amos?
doc: Aveva due pallottole. Una grossa nella spalla, davanti: quella di Crow. Con quella ci si sposa e si balla ancora.
doc(triste): L’altra era nella schiena. Dall’alto verso il basso. È quella che l’ha ucciso.
milo: E non l’hai detto a nessuno.
doc: Quella sera sul mio letto c’era un biglietto: «Le mani servono, a un dottore». Ho cominciato a bere prima di finire di leggerlo.
[!due_colpi]
## doc.palla ? due_colpi+!pallottola+!fucile
> Hai conservato la seconda pallottola?
doc: Nella fodera del cappello. È lì che tengo i miei rimorsi.
[+pallottola]
## doc.mani ? sveglio
> Come stanno le mani?
doc(sorpreso): Guarda. Ferme. Se a mezzogiorno ti serve un medico, ne avrai uno.

## danny.ciao
danny(sorride): Signore! Ho lucidato la stella. Tutte e due.
--
danny: Agli ordini, signore.
## danny.ciao@2 ? preso
danny(orgoglioso): Il prigioniero è tranquillo, signore. Gli ho dato la coperta buona.
## danny.amos
> Che cosa ti ha insegnato Amos?
danny: Tre cose. Arrivare prima. Parlare dopo. E guardare sempre dove gli altri non guardano.
danny(triste): La terza l’ha scritta anche nel registro. Io però non ho capito dove.
## danny.armi
> Come si riconosce una pallottola di fucile?
danny(sorride): È più lunga, signore. E più magra. Se ne mette una accanto a quella di una pistola, sembrano due parenti che non si parlano. Nel cassetto delle prove c’è un colpo di Crow.
## danny.paura
> Hai paura, Danny?
danny(dubbio): No, signore. Cioè sì. Lei?
milo: Sì. Tienitela stretta: chi non ce l’ha, di solito, non arriva a pranzo.
## danny.piano ? preso
> A mezzogiorno voglio la gente lontana dalla strada.
danny(deciso): Glielo dico io, porta per porta. Però, signore… certi non vogliono più stare lontani.

## unisci.pallottola.colt
Le metto una accanto all’altra. Quella di Crow è corta e grossa. Quella di Amos è lunga e sottile.
milo(deciso): Un fucile. Mentre tutti guardavano Crow, sparava qualcun altro.
[!fucile]
## unisci.pallottola.bossolo
La pallottola entra nel bossolo come una spada nel fodero. Amos è morto da qui.
[!fucile]
## con.bossolo.danny
danny(sorpreso): Un trentotto lungo! È da fucile, signore. Dove l’ha trovato?
milo: Dove si guarda in su.
danny(triste): Il campanile. Me lo aveva scritto. Me lo aveva scritto, e io cercavo un nido.
## con.pallottola.danny
danny(pensoso): Lunga e magra. Il colpo di Crow è nel cassetto delle prove, signore: li metta vicini.
## con.mela.stalla.cavallo
_: Domenica annusa la mela. Fa un passo. Ne fa un altro, con dignità, e si sposta alla luce per mangiarsela in pace.
[-mela] [!spostata]
La scala adesso è libera.
## usa.stalla.cavallo@2 ? spostata
Le gratto la fronte. Siamo amici. Costa una mela.
## usa.stalla.scala@2 ? spostata+!scala+!su
Tre metri di scala in spalla. Domenica mi guarda come se la stessi derubando.
[+scala]
## con.mela.stalla.scala
La mela non è per la scala. È per chi ci sta davanti.
## con.scala.campanile.gradini ? !su
Appoggio la scala sul bordo buono e supero il buco. Sopra, la torre odora di polvere. Non quella della strada: quella da sparo.
[-scala] [!su] [!segati]
## guarda.stalla.scala@2 ? su|scala
Lì c’era la scala. Adesso c’è solo il suo segno sul muro.
## usa.stalla.scala@3 ? su|scala
L’ho già presa.
## usa.fattoria.melo@2 ? mela|spostata
Una basta. Martha ha smesso di fare finta di non vedere.
## usa.ufficio.cassetto@2 ? colt
Il resto è spago, una matita e un bottone. Le prove di una vita tranquilla.
## usa.ufficio.cella@2 ? preso
Virgil si è seduto in fondo. La porta è chiusa bene. Non ha nemmeno provato a spingerla.
## guarda.campanile.corda@2 ? su
Il secondo nodo è all’altezza di un piede. Chi stava sdraiato lassù suonava con lo stivale. Se doveva mirare meglio, saltava un colpo.

## entra.campanile
_: Dentro il campanile è buio e fresco. In alto, una striscia di luce e la pancia nera della campana.
## entra.fattoria
_: Mezzo miglio fuori città, l’erba diventa verde all’improvviso. È come entrare in un altro quadro.

## pronto.si # resta fine
> Sono pronto.
[menu:sicuro]
## pronto.no # resta fine
> Non ancora.
Mi sposto all’ombra. C’è ancora tempo.
## sicuro.vai ? preso # resta fine
> Aspetto Crow, qui, in mezzo alla strada.
[atto:3]
_: Mezzogiorno meno un minuto. Le porte si chiudono, una dopo l’altra. Una sola persona cammina.
crow(sorride): Puntuale. Mi piacciono gli uomini puntuali.
_: Alza gli occhi verso il campanile. La feritoia è vuota. Per la prima volta, il sorriso di Silas Crow resta senza niente dietro.
milo(calmo): Lassù non c’è nessuno, Crow. Virgil ti saluta dalla cella.
crow(offeso): Allora faccio da solo. Come ai vecchi tempi.
_: Il primo rintocco. La polvere si ferma a mezz’aria.
[suono:campana] [prova:duello]
## sicuro.cieco ? !preso # resta fine
> Aspetto Crow. Vada come vada.
_: Mezzogiorno. La campana comincia a suonare. Crow è fermo in fondo alla strada, e non muove nemmeno la mano.
milo(dubbio): Non guarda me. Guarda qualcosa sopra di me.
_: Uno, due, tre… dieci. Undici.
[suono:sparo] [pausa] [fine:undici]
## sicuro.no # resta fine
> Aspetta. Devo ancora capire una cosa.
Tre croci bastano. Prima di mettermi qui, voglio sapere come fa.

## prova.duello.si
_: Un colpo solo. La pistola di Crow vola via e gira nella polvere, come una moneta. Lui si guarda la mano vuota.
crow(sorpreso): Come… come hai fatto a sapere?
milo: Alle carte, quando bluffavi, giravi l’anello. Adesso l’hai lasciato stare.
_: La campana finisce. Dodici. Da qualche parte, in alto, Martha Reed ride.
danny(orgoglioso): Silas Crow, la dichiaro in arresto. Questa la so, signore.
[pausa] [fine:giusto]
## prova.duello.no
_: Un lampo, un colpo. Il cappello di Tom vola, la pistola gli salta di mano. È in ginocchio nella polvere.
crow(sorride): Buon pomeriggio, sceriffo.
_: Il pollice arma il cane. Poi un altro scatto, dietro di lui. E un altro. E un altro ancora.
belle(deciso): Metti giù, Silas. Siamo in tanti, e io non ho nemmeno chiuso il conto.
[pausa] [fine:sveglia]
## prova.duello.oltre
_: Tom smette di guardare la pistola. Guarda solo l’anello. Gira. Gira. Gira. Poi si ferma, e il mondo con lui.
_: Un colpo. La Colt di Crow salta nella polvere.
crow(sorpreso): L’anello…
milo: L’anello, sì.
danny(orgoglioso): Silas Crow, la dichiaro in arresto!
[pausa] [fine:giusto]
`;
