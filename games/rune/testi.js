// Testi italiani, una riga per frase: chiave e frase. Traduzioni in lingue/<lingua>.js con la stessa chiave; le unisce lingue.js.
// Mai maschile o femminile riferito a chi gioca. Scene: <scena>.<numero>, nell’ordine di storia.js.
const R = `
r.fuoco Fuoco
r.acqua Acqua
r.aria Aria
r.pietra Pietra
r.luce Luce
r.radice Radice
r.suono Suono
r.togli Togli
r.spingi Spingi
r.attira Attira
r.ferma Ferma
r.specchio Specchio
r.rompi Rompi
r.raggio Raggio
r.muro Muro
r.cerchio Cerchio
r.pioggia Pioggia
r.passaggio Passaggio
r.grande Grande
r.lungo A lungo
r.dopo Dopo
r.due Due volte
q.fuoco Porta calore: accende, scioglie, fa bollire.
q.acqua Porta acqua: cade, scorre, spegne, fa salire ciò che galleggia.
q.aria Porta vento: muove le cose leggere e porta con sé il fuoco.
q.pietra Porta un masso. Governa anche ferro e gemme: tutto ciò che pesa.
q.luce Porta luce. Governa anche vetro e lanterne.
q.radice Fa crescere rami da qualcosa di solido. Governa anche il legno.
q.suono Manda un’onda: suona le campane e, se è forte, rompe il vetro.
q.togli Toglie la cosa scritta dopo: senza fuoco c’è gelo, senza pietra non c’è peso.
q.spingi Spinge via la cosa scritta dopo, nella direzione in cui trascini il dito.
q.attira Chiama la cosa scritta dopo verso il punto che tocchi.
q.ferma Tiene ferma per un po’ la cosa scritta dopo, anche a mezz’aria.
q.specchio Chi arriva qui riparte nella direzione in cui trascini il dito.
q.rompi Spezza la cosa scritta dopo. La pietra di montagna resiste.
q.raggio L’incantesimo parte dalla tua mano e va dritto verso il punto che tocchi.
q.muro L’incantesimo si stende in una linea, dove trascini il dito.
q.cerchio L’incantesimo si allarga tutto intorno al punto.
q.pioggia L’incantesimo scende dal soffitto, sopra il punto.
q.passaggio Unisce due punti: la cosa scritta entra dal primo ed esce dal secondo.
q.grande Più largo e più forte.
q.lungo Dura tre volte tanto.
q.dopo Aspetta tre secondi, poi succede.
q.due Succede una volta, e poco dopo un’altra.
n.cosa Cosa
n.azione Azione
n.forma Forma
n.misura Misura
u.avanti Avanti
u.libro Il libro
u.stanze Le stanze
u.lab Laboratorio
u.nuove Stanze nuove
u.anno Anno <n>
u.lezione Lezione: <a>
u.stanza Stanza: <a>
u.esame Esame: <a>
u.sera La sera
u.scena Continua la storia
u.capito Ho capito
u.ancora Un’altra stanza
u.altromodo Cerco un altro modo
u.lascia La lascio per dopo
u.scrivi Scrivi le rune per me
u.piu Un altro aiuto
u.finito Finisci
u.incantesimi Incantesimi
u.modi Modi trovati: <n>
u.modie Modi trovati: <n> su <m>
u.resta Incantesimi: <n>
u.livello Livello <n>
u.rivedi Rivivi l’ultima notte
u.nessuno Il libro si riempie da solo con ciò che fai succedere.
u.salta La disegno dopo
h.1 Disegna le rune sul foglio, una alla volta, senza staccare il dito. Vai piano quanto vuoi: mentre disegni il tempo si ferma.
h.2 Poi tocca la stanza nel punto dove vuoi l’incantesimo. Se trascini, scegli la direzione.
h.3 Le rune si combinano. Una cosa da sola la fa apparire, un’azione cambia ciò che le succede, una forma dice dove.
h.4 La stanza segue le sue regole: il fuoco cammina, l’acqua scende, il vento passa dove può.
h.5 Non c’è una sola risposta. Ogni stanza si risolve in almeno tre modi.
l.guarda Guarda il segno, poi ripassalo con il dito.
l.solo Adesso da te, sul foglio bianco.
l.prova Provala: tocca un punto della stanza.
l.bene Bene. La runa è nel tuo libro.
e.simile Somiglia a: <a>.
e.quale Quale delle due?
e.piccola Il segno è troppo piccolo. Usa tutto il foglio.
e.aperta La fine deve tornare dove hai cominciato.
e.manca Manca un pezzo del segno.
e.troppo C’è un giro di troppo.
e.storta Il segno è girato su un lato.
e.stretta Il segno è troppo largo e basso.
e.larga Il segno è troppo alto e stretto.
e.spigoli Gli angoli devono essere netti.
e.inizio Guarda l’inizio, in rosso.
e.mezzo Guarda la parte di mezzo, in rosso.
e.fine Guarda la fine, in rosso.
e.ignota È una runa che non conosci ancora.
e.nonvede Da dove sei quel punto non si vede.
e.due Per il passaggio tocca il primo punto e trascina fino al secondo.
e.vuoto Una forma o una misura da sola non basta: serve una cosa o un’azione.
e.pieno Il foglio tiene cinque rune.
e.finiti Gli incantesimi sono finiti. Si ricomincia, e quello che hai capito resta.
e.persa La cosa da proteggere si è rotta. Si ricomincia da capo.
e.uguale Questo modo l’hai già usato. L’esame ne chiede un altro.
e.vinta La stanza è risolta.
e.vintae Un altro modo! Ne manca ancora: <n>.
g.B Accendi i bracieri.
g.Q Porta luce al cristallo.
g.N Fai suonare le campane.
g.R Fai girare la ruota.
g.V Fai aprire il fiore.
g._ Metti un peso sulla piastra.
g.U Porta la gemma nel cesto.
g.X Apri una strada a Cenere, la volpe.
g.T Riempi la vasca.
g.S Spegni ogni fuoco.
g.Y L’occhio di pietra apre la porta solo al buio.
g.fine Decidi che cosa sarà di Nevara.
k.B Un braciere si accende con il calore, da qualunque parte arrivi. Anche una fiamma vicina va bene.
k.Q Il cristallo vuole luce: una magia, una lanterna, o qualcosa che brucia vicino.
k.N Una campana suona con un’onda, con un colpo di vento, o se qualcosa la urta.
k.R La ruota gira con il vento, con l’acqua che cade, o con ciò che le cade addosso.
k.V Il fiore vuole acqua o luce. Oppure una runa che fa crescere.
k._ Conta il peso: un masso basta, le casse vanno in due.
k.U La gemma pesa: ubbidisce alla pietra, scivola sul ghiaccio e cade se le togli il piano.
k.X Cenere sale piccoli gradini, salta buche strette, si arrampica su rami e casse. Non nuota.
k.T L’acqua viene da una runa, da una vasca più alta o dal ghiaccio.
k.S Il fuoco muore con l’acqua, con il gelo, o senza aria.
c.rune Prova con queste rune, nell’ordine.
c.dove Tocca il segno d’oro. La stanza ricomincia da capo.
a.tilde Tilde ti lascia una cassa: tocca dove la vuoi.
a.corin Corin ha contato meglio di te: hai due incantesimi in più.
a.selva Selva ti tiene il polso: il prossimo segno avrà tutta la forza.
f.acceso Qualcosa ha preso fuoco.
f.spento Un fuoco si è spento.
f.gelo L’acqua è diventata ghiaccio.
f.disgelo Il ghiaccio si è sciolto.
f.vapore L’acqua è diventata vapore.
f.rotto Qualcosa si è rotto.
f.crepa La pietra calda si è spaccata con il freddo.
f.suona Una campana ha suonato.
f.cresce Sono cresciuti dei rami.
f.appiglio I rami vogliono qualcosa di solido da cui partire.
f.secca Le piante sono seccate.
f.mosso Qualcosa si è spostato.
f.lieve Qualcosa ha perso il suo peso.
f.fermo Qualcosa è rimasto fermo dov’era.
f.specchio Una cosa è tornata indietro.
f.passa Due punti si sono uniti.
f.scorre L’acqua ha cambiato strada.
f.fiammata Una fiamma è corsa lontano.
f.cenere È rimasta solo cenere.
f.fiorisce Il fiore si è aperto.
f.asciuga L’acqua è sparita.
f.caduto Qualcosa è caduto dalla corda.
f.porta Una porta si è aperta.
f.buio È sceso il buio.
f.zitto È sceso il silenzio.
f.arriva Cenere è passata.
f.poco Lì non c’era posto.
s.braciere Il primo fuoco
i.braciere C’è già un fuoco acceso. Si può farne un altro, o far viaggiare quello.
s.buca La buca
i.buca Una cassa può diventare un gradino. Anche quella in fondo, se qualcosa la fa salire.
s.campanile La campana alta
i.campanile Le corde bruciano, e quello che cade fa rumore.
s.scaffale Fuoco in biblioteca
i.scaffale Guarda sopra il fuoco: quel ghiaccio è acqua che aspetta.
s.ruota La ruota ferma
i.ruota Basta che qualcosa le passi attraverso: aria, acqua o legno.
s.piastra Il peso giusto
i.piastra Il masso è appeso a una corda. Oppure ci sono due casse.
s.stagno Lo stagno
i.stagno L’acqua fredda abbastanza regge una volpe.
s.grata Sotto la grata
i.grata Il braciere non si vede da qui. I rami però arrivano fino a lui.
s.gemma La gemma nel ghiaccio
i.gemma Sotto il ghiaccio c’è già il cesto. Manca solo il vuoto in mezzo.
s.cisterna La cisterna
i.cisterna In alto c’è acqua per tutti, chiusa da una porta di ghiaccio.
s.cortile Il cortile
i.cortile Prima la piastra, poi la pozza oltre la porta. Quando la porta si apre, vedi più lontano.
s.murovecchio Il muro vecchio
i.murovecchio I mattoni non amano passare dal caldo al freddo.
s.pozzo Il pozzo
i.pozzo Chiama la gemma un poco per volta, da un punto all’altro.
s.gradino Il gradino alto
i.gradino Una cassa o un masso contro la parete, e il gradino diventa due.
s.giardino Il giardino secco
i.giardino Sopra il fiore c’è un inverno intero da sciogliere.
s.parete La parete
i.parete Dove c’è un ramo, Cenere si arrampica.
s.fosso Il fosso
i.fosso L’acqua si può gelare, coprire di rami, o tenere ferma.
s.cristallo Il cristallo
i.cristallo La lanterna fa luce da tutte le parti. Serve solo da una.
s.campanalontana La campana lontana
i.campanalontana Il suono gira gli angoli. La luce no.
s.occhio L’occhio di pietra
i.occhio Prima il buio per l’occhio, poi la luce per il cristallo.
s.ponterotto Il ponte rotto
i.ponterotto La cassa appesa e quella a terra possono finire nell’acqua. Anche il gelo fa da ponte.
s.cucine Le cucine
i.cucine Una sola fiamma può bastare per due lavori, se passa vicino al ghiaccio.
s.argano L’argano
i.argano La ruota in alto apre la porta. Falla girare da sotto o da sopra.
s.roveto Il roveto
i.roveto Le spine bruciano in fretta. Il fuoco è già nella stanza.
s.orologio La torre dell’orologio
i.orologio Due corde, due cose appese, due compiti.
s.mulino Il mulino di ghiaccio
i.mulino Libera la ruota, poi dalle una ragione per girare.
s.incendio La serra brucia
i.incendio Se togli l’aria, il fuoco non respira. Poi pensa al fiore.
s.guardiano Il guardiano
i.guardiano L’occhio vuole buio, il cristallo vuole luce. Fra loro c’è una porta.
s.granaio Il granaio
i.granaio Cenere salta giù da sola. La ruota e le spine toccano a te.
s.tesoro La sala del tesoro
i.tesoro Tre compiti. Un fuoco ne può fare due, se sai dove metterlo.
s.crepaccio Il fiume nella grotta
i.crepaccio È largo: gelalo in due volte, o porta dei rami da una riva all’altra.
s.cuorebianco Il cuore bianco
i.cuorebianco La luce passa attraverso il ghiaccio. Il calore no.
s.cancelli I due cancelli
i.cancelli Il primo vuole un peso, il secondo una campana. La corda aiuta.
s.sigillo Il sigillo
i.sigillo Sul ghiaccio la gemma scivola con poco. Il cesto è proprio sotto.
s.duello La sala di Lothar
i.duello Accendi il cristallo, poi spegni quello che trovi dietro la porta.
s.valanga La valanga
i.valanga Cenere aspetta di là. In mezzo ci sono sassi e ghiaccio.
s.casefuoco Le case sulla roccia
i.casefuoco Due fuochi da spegnere e una vasca da riempire. Il ghiaccio in alto è vicino alla vasca.
s.diploma La prova dei tre maestri
i.diploma Suona per Elio, fai fiorire per Viola, accendi per Falco.
s.altare L’altare vecchio
i.altare Il masso apre la porta. Poi restano una buca e un cristallo.
s.nevara Nevara
i.nevara Campane per il sonno, piastre per la catena, bracieri per il fuoco, la volta aperta per il volo. Oppure luce al cristallo e un fiore.
arrivo.1 Pontalto è un ponte di pietra con sei torri. Sotto passa il fiume, sopra passa la strada per le montagne.
arrivo.2 Arrivi dal mulino della valle con una borsa, una coperta e una lettera.
arrivo.3 Qui la magia si scrive. Chi ha la mano ferma comincia. Chi non ce l’ha, impara.
arrivo.4 Io sono Tilde. Mio padre fa carri. Se si rompe qualcosa, prima chiama me e poi la magia.
arrivo.5 Corin. Vengo dal mare. Nessuno mi ha detto che la scuola era così in alto.
arrivo.6 Selva. A casa mia si disegnano rune da otto generazioni. E al mulino?
arrivo.a Al mulino si macina il grano. Anche il tuo.
arrivo.b Al mulino c’è una ruota che non si ferma mai.
arrivo.7 Basta così. Domani si comincia con il fuoco, perché fa freddo.
volpe.1 Nell’aula di sotto vive una volpe grigia. Si chiama Cenere e non è di nessuno.
volpe.2 Cenere attraversa le stanze di prova da prima che arrivassi io. Se c’è una strada sicura, passa. Se no, aspetta.
volpe.3 Non vi chiedo la risposta giusta. Vi chiedo una risposta che funziona.
parapetto.1 Una notte Corin resta fermo a metà del ponte. C’è vento, e non riesce più a muoversi.
parapetto.2 Tutti dicono di non guardare giù. Io ho già guardato.
parapetto.a Gli dai la mano e contate i passi.
parapetto.b Gli chiedi di raccontarti il mare.
parapetto.a1 Quarantadue passi. Domani li conto senza di te.
parapetto.b1 Di notte il mare si sente anche da qui, se qualcuno ascolta.
neve.1 A maggio, il giorno dopo l’esame, nevica.
neve.2 Le rose erano già aperte. In trent’anni non l’ho mai visto.
neve.3 È solo una nevicata.
neve.4 Ma prima di chiudere la finestra guarda a lungo il Corno Bianco, la montagna più alta.
secondo.1 Il mio esame l’ho finito in due incantesimi. E tu?
secondo.2 Si trattava di farlo, non di contarli.
secondo.3 Quest’anno la pietra, le misure e il contrario di ogni cosa. Togliere è più difficile che mettere.
campane.1 A mezzanotte le campane suonano da sole. I bicchieri tremano sul tavolo.
campane.2 Non è il vento. Si muove la montagna.
campane.3 Io scendo a vedere. Vieni, o resti qui a tremare con i bicchieri?
campane.a Scendi con Selva sotto il ponte.
campane.b Vai a svegliare la direttrice.
campane.a1 Sotto il ponte c’è una pietra alta come una porta, con una runa mai vista. È spaccata in due.
campane.a2 Questa non si è rotta. Qualcuno l’ha rotta.
campane.b1 Torna a letto. Adesso.
campane.b2 Più tardi la vedi scendere con una lanterna. Quando risale ha le mani gelate.
storia.1 In autunno salgono le famiglie della valle. I campi sono gelati già a settembre.
storia.2 È ora che lo sappiate. Sotto il Corno Bianco dorme Nevara, il drago dell’inverno.
storia.3 Trecento anni fa sette maghi l’hanno addormentata con sette pietre. La scuola è nata per fare la guardia.
storia.4 Due pietre sono già rotte. Quando si rompe la settima, lei si sveglia.
via.1 Da quest’anno si sceglie un maestro. Le altre rune arrivano dopo, ma la prima strada resta nelle mani.
via.a Falco e la fucina: rompere, alzare muri, attirare.
via.b Viola e la serra: radici, cose che si fermano, pioggia.
via.c Elio e la torre: luce, suono, specchi.
via.a1 Ero soldato. Ho imparato tardi che un muro serve più di una spada.
via.b1 Le piante hanno pazienza. Io meno. Imparerai da loro.
via.c1 Non vedo da vent’anni. Ti insegno la luce perché me la ricordo bene.
ospite.1 Nel quarto anno arriva un ospite con un mantello chiaro. I maestri si alzano in piedi.
ospite.2 Lothar. Ho studiato qui. Il mio nome è ancora inciso sotto un banco.
ospite.3 È mio fratello. Il migliore che Pontalto abbia mai avuto.
ospite.4 Finora, aggiunge mia sorella quando nessuno la sente.
offerta.1 I maestri vi insegnano a chiudere le porte. Io posso insegnarti a usare quello che c’è dietro.
offerta.2 Con il freddo di Nevara, un mago solo potrebbe fermare un esercito.
offerta.a Accetti una lezione.
offerta.b Dici di no, e ne parli con Selva.
offerta.a1 È una buona lezione. Alla fine ti chiede quante pietre ha contato la direttrice.
offerta.b1 Mio fratello fa sempre domande. Le faceva anche a me, da piccola, e io rispondevo.
quarta.1 La notte dell’esame si rompono altre quattro pietre. La stanza di Lothar è vuota.
quarta.2 Ha lasciato il mantello. Dentro c’è una mappa delle sette pietre. L’ha disegnata a dodici anni.
inverno.1 L’inverno non finisce. A giugno il fiume è ancora ghiacciato.
inverno.2 Tiene ancora una pietra sola, la settima. È dentro la montagna, e Lothar la cerca.
soccorso.1 Due notizie, tutte e due brutte. Il mulino della tua valle è chiuso nel ghiaccio. E la serra brucia.
soccorso.2 Con questo gelo i bracieri restano accesi giorno e notte. Doveva succedere.
soccorso.a Corri al mulino.
soccorso.b Corri alla serra.
dopomulino.1 La ruota riparte. Tua madre ti mette in mano un sacco di farina e ti chiede solo se mangi abbastanza.
dopomulino.2 Alla serra ci abbiamo pensato noi. È rimasto metà tetto. È la metà che ho fatto io.
doposerra.1 Trent’anni di rose. Le hai salvate quasi tutte.
doposerra.2 Al mulino è andato Falco. Dice che tua madre gli ha dato da mangiare tre volte.
partenza.1 Vado a riprendermi mio fratello. Non chiedo a nessuno di venire.
partenza.2 Infatti non l’hai chiesto. La slitta è già pronta.
partenza.3 La montagna è più alta del ponte. Bene. Così il ponte mi sembrerà basso.
salita.1 Nel sesto anno la scuola sale in montagna, a gruppi, con le corde e le lanterne.
salita.2 Le ultime rune servono a chi non può essere in due posti: passare, durare, aspettare, ripetere.
settima.1 La settima pietra è in una sala di ghiaccio. Lothar è già lì, e non riesce a staccare la mano.
settima.2 Volevo il suo freddo. Adesso è lei che tiene me.
settima.3 Se rompo il ghiaccio lo libero. Ma si spacca anche la pietra.
settima.a Liberate Lothar.
settima.b Salvate la pietra.
settima.a1 La pietra cade in due pezzi. Lothar respira. Sotto i vostri piedi si apre un occhio grande come una ruota.
settima.b1 La pietra tiene ancora qualche mese. A Lothar il ghiaccio prende la magia, e poi lo lascia andare.
settima.b2 Torna a casa vivo. Per oggi mi basta.
sveglia.1 Nevara è sveglia. Vola in cerchio sopra il Corno Bianco, e ogni giro è un giorno di neve.
sveglia.2 Potrei dirvi che siete pronti. Vi dico che ci siete solo voi.
sveglia.3 Prima gli esami. Chi scende in valle deve saper fare tutto, anche con le mani fredde.
vigilia.1 L’ultima sera siete in quattro sul ponte. Corin è seduto sul parapetto, con le gambe di fuori.
vigilia.2 Ho montato due campane, due bracieri e due piastre di ferro. Il resto lo fate voi.
vigilia.3 Con le campane dorme. Con le piastre resta legata. Con il fuoco muore.
vigilia.4 Oppure apriamo la volta di ghiaccio e la lasciamo andare.
vigilia.5 C’è anche il cristallo dei sette maghi. Volevano parlarle, e non hanno avuto il coraggio. Pare che le piacessero i fiori.
sera.chi Con chi passi la serata?
tilde.1.1 Tilde sta aggiustando una sedia che non è sua.
tilde.1.2 Faceva rumore. Non riuscivo a pensare.
tilde.1.3 Mio padre dice che un lavoro è finito quando non ha più bisogno di te. Io non ho ancora finito niente.
tilde.2.1 Guarda, un ponte di carta. Regge tre libri.
tilde.2.2 Ne regge quattro. Al quinto ridete insieme.
tilde.2.3 Un giorno ne faccio uno vero. Senza magia, così sta su anche quando dormo.
tilde.3.1 Mi offrono un lavoro in città. Potrei partire domani.
tilde.3.2 La lettera sul tavolo è piegata in quattro, poi in otto.
tilde.3.3 Ho risposto che prima finisco qui. Non farmi cambiare idea.
tilde.4.1 Se va male, nella mia cassa ci sono i disegni del ponte.
tilde.4.2 Se va bene, me li tieni fermi mentre misuro.
corin.1.1 Corin legge con una candela sola, per non consumarne due.
corin.1.2 In biblioteca c’è un libro sulle maree. Qui non serve a niente. L’ho letto due volte.
corin.1.3 Se vuoi te ne leggo un pezzo. È noioso nel modo giusto.
corin.2.1 Ho scoperto una cosa. Se geli l’acqua mentre cade, resta la forma della caduta.
corin.2.2 Ti mostra un filo di ghiaccio, sottile come un capello.
corin.2.3 Non serve a niente. Però volevo farlo vedere a qualcuno.
corin.3.1 Ieri ho attraversato il ponte di corsa. Quarantadue passi.
corin.3.2 Poi diventa rosso, perché non l’ha visto nessuno.
corin.3.3 Adesso lo sai tu. Mi basta.
corin.4.1 Mia madre scrive che il porto è gelato. Le barche sono ferme come in un quadro.
corin.4.2 Prima avevo paura di cadere. Adesso ho paura per chi sta in basso. È meglio, credo.
selva.1.1 Selva ripete la stessa runa venti volte. La ventunesima è uguale alle altre.
selva.1.2 Che guardi? La mano si stanca prima della testa. Bisogna saperlo.
selva.1.3 Se vuoi, resta. In silenzio.
selva.2.1 La tua acqua gira a sinistra. È sbagliato.
selva.2.2 Prova anche lei, a sinistra. Poi prova ancora.
selva.2.3 È sbagliato, ma scorre meglio. Non dirlo a nessuno.
selva.3.1 In ogni lettera mia madre chiede se sono ancora la prima.
selva.3.2 Non chiede mai se dormo.
selva.3.3 Dividete il pane. Ti lascia la parte più grande e fa finta di niente.
selva.4.1 Da piccola copiavo tutto da Lothar. Anche il modo di tenere la penna.
selva.4.2 Poi ho cambiato mano. Ci ho messo un anno.
selva.4.3 Se domani sbaglio, dimmelo. Da te lo accetto.
sonno.t Il lungo sonno
sonno.1 Le campane suonano per tre giorni. Nevara si gira, sospira e chiude gli occhi.
sonno.2 Ogni anno, nella notte più lunga, qualcuno di Pontalto sale a suonare. La prima volta ci vai tu.
sonno.3 La primavera arriva a marzo, come deve.
catena.t La catena
catena.1 Le piastre scendono e il ferro si chiude. Nevara tira una volta sola, poi guarda la valle.
catena.2 La neve smette. Di notte, dal fondo della montagna, si sente respirare.
catena.3 Resti a Pontalto a controllare gli anelli. Nessuno dice che è stato un errore. Nessuno dice che è finita.
cuore.t Il fuoco
cuore.1 I due fuochi si toccano sopra di lei. Alla fine resta solo acqua calda.
cuore.2 In valle cantano una canzone su quella notte. Tu non la canti mai.
cuore.3 L’estate dopo è la più secca di sempre. L’inverno, adesso, bisogna farlo a mano.
volo.t La via del nord
volo.1 La volta si apre. Nevara esce, grande come una nuvola, e non tocca nemmeno un tetto.
volo.2 Vola a nord, dove l’inverno è di casa.
volo.3 A Pontalto resta un buco nella montagna, e da lì si vedono più stelle.
patto.t Il patto
patto.1 La luce entra nel cristallo e il fiore si apre. Nevara abbassa piano la testa per vederlo da vicino.
patto.2 «Nessuno me ne ha mai portato uno.» Ha la voce della neve sul tetto.
patto.3 Da allora l’inverno arriva a dicembre e se ne va a marzo. In cambio vuole un fiore all’anno.
patto.4 Insegni a Pontalto. La prima lezione è sempre all’aperto.
guardia.t Un inverno per volta
guardia.1 La luce entra nel cristallo e il fiore si apre. Nevara guarda, ma non si fida ancora.
guardia.2 Resta sul Corno Bianco. La neve si ferma prima delle case, e ogni anno bisogna tornare a parlarle.
guardia.3 Ci vai tu. Un inverno, arrivando in cima, vedi che ti aspettava.
ep.tilde1 Tilde costruisce ponti in tutta la valle. Su ognuno lascia una runa piccola, la prima che hai disegnato.
ep.tilde0 Tilde costruisce ponti in città. Ogni tanto scrive.
ep.corin1 Corin vive nella torre più alta. Dice che da lì si vede il mare. Una volta l’hai visto anche tu.
ep.corin0 Corin è tornato al mare. Lavora in un faro, e le scale non gli fanno più paura.
ep.selva1 Selva dirige la scuola. Litigate ogni settimana, sempre allo stesso tavolo.
ep.selva0 Selva dirige la scuola. Ti saluta per prima, e per lei è molto.
ep.lothar1 Lothar ripara le pietre che ha rotto, una all’anno. Selva gli porta il pranzo.
ep.lothar0 Lothar non disegna più. A volte guarda la neve, e sorride.`;
export const TESTI = Object.fromEntries(R.trim().split('\n').map(r => { const i = r.indexOf(' '); return [r.slice(0, i), r.slice(i + 1)]; }));
