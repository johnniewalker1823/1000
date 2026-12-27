// I testi in italiano, una riga per frase: chiave e frase. Le traduzioni stanno in lingue/<lingua>.js con la stessa chiave; le unisce lingue.js.
// <a> e <b> sono nomi di chi studia; {o|a} è il maschile o femminile di <a>. Mai riferito a chi gioca.
// Schede: .c carattere .f famiglia .p paura .s segreto detto a voce .q da dove comincia all’esame .1-.4 dieci anni dopo (sogno riuscito, strada di casa, strada più lunga, salita)
const R = `
amina.c Finisce gli esercizi e poi guarda chi non li ha finiti.
amina.f Il padre guida l’autobus e firma i compiti al volante, quando è fermo.
amina.p Ha paura di parlare davanti a tutti: cerca ogni parola due volte.
amina.s «A casa leggo io le lettere della banca. Se sbaglio io, sbagliamo tutti.»
amina.q Comincia da una partita a scacchi e arriva alle potenze del due.
amina.1 Studia matematica. Il sabato insegna gli scacchi ai bambini in biblioteca.
amina.2 Tiene i conti di tre negozi. A scacchi vince ancora contro tutti.
amina.3 Ha cambiato scuola due volte. Adesso programma gli orari degli autobus, anche quello di suo padre.
amina.4 Ha smesso di studiare a diciassette anni. A ventuno ha ricominciato, la sera.
andrei.c Parla poco. Quando parla, gli altri abbassano la voce.
andrei.f La madre lavora di notte e la mattina gli lascia un biglietto sul tavolo.
andrei.p Ha paura di sembrare più grande di quello che è.
andrei.s «Il pranzo lo cucino io, per me e per mia sorella. Non è difficile. È sempre uguale.»
andrei.q Comincia dal motore di una vecchia moto e spiega come si muove l’energia.
andrei.1 Ripara motori elettrici in una grande officina. Lo chiamano quando nessuno trova il guasto.
andrei.2 Studia ingegneria, come voleva sua madre. La moto è ancora in garage.
andrei.3 Ha lavorato due anni prima di finire la scuola. Adesso ha un’officina con un amico.
andrei.4 Fa lavori diversi, un mese qui e un mese là. La domenica sistema la moto.
bianca.c Prende nove e chiede dove ha sbagliato.
bianca.f I genitori guardano il registro prima di dire buongiorno.
bianca.p Ha paura del foglio bianco e dell’orologio.
bianca.s «Il pianoforte mi piace solo quando in casa non c’è nessuno che ascolta.»
bianca.q Comincia da una sonata e racconta che cosa succedeva in Europa in quegli anni.
bianca.1 Suona in un’orchestra di giovani. Prima dei concerti dorme benissimo.
bianca.2 Studia lettere antiche. Ha un pianoforte piccolo, e i vicini lo sanno.
bianca.3 Ha lasciato la musica per tre anni. Poi ha ricominciato, senza esami.
bianca.4 Ha finito la scuola con voti alti e molta stanchezza. Adesso impara a fare le cose piano.
bruno.c Entra in classe prima lui, poi la sua voce.
bruno.f Il padre viaggia per lavoro. Risponde ai messaggi con un pollice.
bruno.p Ha paura che qualcuno si accorga che legge piano.
bruno.s «Quando leggo le lettere si muovono. Allora faccio rumore, così nessuno mi fa leggere.»
bruno.q Comincia dalla partita di domenica e arriva alle regole che valgono per tutti.
bruno.1 Allena una squadra di bambini. Nessuno resta in panchina per più di un tempo.
bruno.2 Lavora con i computer. Legge con un programma che gli parla all’orecchio.
bruno.3 Ha perso un anno, poi ha chiesto aiuto. Adesso fa l’arbitro e spiega ogni decisione.
bruno.4 Ha cambiato tre scuole. Oggi lavora in un magazzino, e ha chiesto scusa a due persone.
carlo.c Ha sempre fame, anche di risposte degli altri.
carlo.f I nonni hanno una trattoria. Vengono ai colloqui con una torta.
carlo.p Ha paura di restare solo davanti a una domanda.
carlo.s «Copio perché penso che la mia risposta sia sbagliata. A volte era giusta.»
carlo.q Comincia dal pane e spiega perché cresce.
carlo.1 Cucina in un ristorante di Bologna. Le ricette le inventa, non le copia.
carlo.2 Ha studiato economia e aiuta i nonni con i conti. Il pranzo lo prepara lui.
carlo.3 Ha provato tre lavori. Al quarto, il pane, si è fermato.
carlo.4 Ha lasciato la scuola a sedici anni. Lava i piatti in trattoria e la sera studia.
chiara.c Sa tutto di tutti, e lo racconta bene.
chiara.f La madre è parrucchiera: in famiglia le notizie arrivano presto.
chiara.p Ha paura del silenzio, perché le sembra che qualcuno sia arrabbiato.
chiara.s «Parlo tanto così nessuno mi chiede come sto.»
chiara.q Comincia da un film inglese visto senza sottotitoli.
chiara.1 Fa l’interprete. Ascolta prima di parlare: è il suo lavoro.
chiara.2 Lavora in una scuola dell’infanzia. I bambini le raccontano tutto.
chiara.3 Ha studiato lingue, poi teatro, poi ancora lingue. Adesso fa la guida in un museo.
chiara.4 Ha litigato con la scuola per due anni. Oggi lavora in un negozio e segue un corso d’inglese.
dalia.c Disegna sul margine del quaderno. Il margine è più pieno della pagina.
dalia.f La madre pulisce gli uffici e tiene ogni disegno, anche quelli sui tovaglioli.
dalia.p Ha paura che qualcuno dica il suo nome ad alta voce.
dalia.s «Ho disegnato tutta la classe. Se vuole, un giorno glielo faccio vedere.»
dalia.q Comincia da un quadro e spiega da dove viene la luce.
dalia.1 Disegna libri per bambini. In uno c’è un’aula con venti banchi.
dalia.2 Aiuta i bambini che non parlano ancora. Con loro disegna molto.
dalia.3 Ha cominciato una scuola e l’ha lasciata. Poi ha dipinto un muro, e il muro le ha trovato un lavoro.
dalia.4 Per anni non ha fatto vedere i suoi disegni. L’anno scorso ne ha appeso uno al bar.
diego.c Sulla sedia ci sta in cinque modi, nessuno è quello normale.
diego.f I genitori lo portano ovunque in bicicletta, per stancarlo. Si stancano loro.
diego.p Ha paura di deludere la squadra.
diego.s «Non sto fermo perché, se sto fermo, penso a quando il nonno stava male.»
diego.q Comincia da una punizione calciata bene e disegna la curva della palla.
diego.1 Studia per fare il preparatore di una squadra. Si alza alle sei e corre.
diego.2 Costruisce scale e ponteggi. In ufficio dura un’ora, fuori tutto il giorno.
diego.3 Ha fatto il cameriere in tre paesi. Poi ha aperto una palestra piccola e rumorosa.
diego.4 Si è fatto male a un ginocchio e ha perso un anno. Ha ripreso a camminare, poi a studiare.
elena.c Alza la mano prima della fine della domanda.
elena.f Due sorelle grandi, tutte e due brave. A casa se ne parla spesso.
elena.p Ha paura di arrivare seconda.
elena.s «Se prendo otto, a tavola nessuno chiede altro. Se prendo dieci, nemmeno.»
elena.q Comincia da un libro letto in una notte e difende il personaggio cattivo.
elena.1 Scrive per un giornale. Arriva prima, ma aspetta i colleghi.
elena.2 Studia medicina, come le sorelle. Nella borsa ha sempre un romanzo.
elena.3 Ha cambiato università a metà. Dice che è stata la prima scelta tutta sua.
elena.4 È stata la migliore della scuola, e un giorno ha detto basta. Adesso lavora in una libreria e dorme.
enea.c Guarda fuori, e a volte torna con una buona domanda.
enea.f Vive con il padre, che ripara orologi e arriva sempre in ritardo.
enea.p Ha paura che gli chiedano: «Che cosa ho appena detto?»
enea.s «Sul tetto ho un telescopio fatto con due tubi. Funziona, se non c’è vento.»
enea.q Comincia da Giove e calcola quanto ci mette la luce ad arrivare.
enea.1 Studia fisica. Passa le notti in montagna, davanti a un telescopio vero.
enea.2 Lavora con le macchine di una fabbrica. Il cielo lo guarda dalla finestra.
enea.3 Ha fatto il pastore per due estati, poi ha capito perché. Adesso guida le visite in un osservatorio.
enea.4 Si è perso qualche anno. Suo padre gli ha dato un orologio, e lui un lavoro in negozio.
fatou.c Presta la penna, la gomma e, se serve, anche la merenda.
fatou.f Quattro fratelli e una madre che canta mentre stira.
fatou.p Ha paura che nessuno si ricordi del suo compleanno, e non lo dice.
fatou.s «Mi chiedono sempre da dove vengo. Vengo da via Garibaldi, dodici.»
fatou.q Comincia da una canzone in tre lingue e spiega chi le parla.
fatou.1 Lavora con le famiglie appena arrivate in città. Conosce quattro lingue e tutte le strade.
fatou.2 Lavora in un albergo sul lago. I clienti chiedono sempre di lei.
fatou.3 Ha cantato, ha servito ai tavoli, ha studiato. Adesso dirige un coro di quartiere.
fatou.4 Ha lasciato la scuola per aiutare a casa. Da settembre i fratelli sono grandi, e tocca a lei.
filippo.c Ha una battuta per tutto, soprattutto per quello che non sa.
filippo.f I genitori sono avvocati e non ridono. Lui ci prova da tredici anni.
filippo.p Ha paura del momento in cui nessuno ride.
filippo.s «Faccio ridere per primo, così non tocca a me.»
filippo.q Comincia da un film muto e racconta la guerra senza fare battute.
filippo.1 Scrive commedie per la radio. Le parti più belle sono quelle serie.
filippo.2 Studia legge. In tribunale non ride, a cena sì.
filippo.3 È stato bocciato una volta. Ci ha scritto uno spettacolo, e il preside era in prima fila.
filippo.4 Ha fatto il simpatico fino a vent’anni. Adesso cerca un lavoro, e qualcuno con cui stare zitto.
gabriele.c Chiede tre volte se il compito vale davvero.
gabriele.f La madre prepara lo zaino, il padre lo controlla, poi lo controlla lui.
gabriele.p Ha paura di quasi tutto, tranne dei cani grandi.
gabriele.s «Porto a spasso i cani del palazzo. Con loro non sbaglio mai.»
gabriele.q Comincia dal lupo e spiega chi mangia chi, senza spaventarsi.
gabriele.1 Studia veterinaria. I cani difficili li danno a lui.
gabriele.2 Lavora in banca. Il suo cane dorme sotto la scrivania.
gabriele.3 Ha cominciato economia e ha finito in un canile, per scelta. Lo dirige.
gabriele.4 Per qualche anno è uscito poco di casa. Il primo passo è stato un cane.
ginevra.c Decide chi è simpatico, e la lista cambia ogni lunedì.
ginevra.f Una casa grande, una tata gentile, due genitori sempre in viaggio.
ginevra.p Ha paura di sedersi a mensa e restare sola.
ginevra.s «Se non dico io chi sta fuori, un giorno ci sto io.»
ginevra.q Comincia da un discorso famoso e spiega come si convince la gente.
ginevra.1 Lavora a Bruxelles. Nelle riunioni si accorge subito di chi non parla.
ginevra.2 Studia storia antica. Ha poche amiche, ma da molto tempo.
ginevra.3 È andata lontano, è tornata, ha chiesto scusa. Adesso organizza viaggi per le scuole.
ginevra.4 Ha perso il gruppo nel primo anno di superiori. Ci ha messo molto a trovarne uno vero.
hamza.c Batte il tempo sul banco, sulla sedia, sul vicino.
hamza.f Il padre ha un furgone. Il sabato lo caricano insieme.
hamza.p Ha paura di addormentarsi in classe, e infatti si muove.
hamza.s «Mi alzo alle cinque per aiutare al mercato. Poi qui mi dicono che sono agitato.»
hamza.q Comincia dal furgone di suo padre e calcola quanto consuma in un anno.
hamza.1 Progetta furgoni elettrici. Il primo l’ha provato suo padre.
hamza.2 Ha due banchi al mercato e un sito. La mattina presto è ancora il suo momento.
hamza.3 Ha fatto il corriere, poi il meccanico, poi è tornato a scuola. In quest’ordine.
hamza.4 Ha lasciato la scuola a sedici anni per il mercato. Dice che un giorno la finisce, e ha ancora i libri.
irene.c Legge sotto il banco. Non romanzi: il libro del prossimo anno.
irene.f I genitori hanno una libreria dell’usato e un gatto che dorme in vetrina.
irene.p Ha paura dei lavori di gruppo più che delle verifiche.
irene.s «Non è che sto sola. È che nessuno mi chiede che cosa leggo.»
irene.q Comincia da una lettera del 1917 e la legge come se fosse di ieri.
irene.1 Studia storia. Ha trovato in un archivio una lettera che nessuno aveva aperto.
irene.2 Insegna ai bambini a leggere. A chi non vuole fa scegliere il libro.
irene.3 Ha viaggiato con uno zaino pieno di libri. Adesso guida una biblioteca su ruote.
irene.4 Ha passato anni con molti libri e poca gente. Da un mese c’è un gruppo di lettura, in quattro.
ivan.c Risponde giusto, ma solo se glielo chiedono.
ivan.f Vive con la nonna, che al telefono dice sempre: «Sì, sì, bravo ragazzo.»
ivan.p Ha paura che cambino di nuovo casa.
ivan.s «Questa è la quarta scuola. Non disfo mai tutto lo zaino.»
ivan.q Comincia da un problema con due soluzioni e preferisce la più corta.
ivan.1 Scrive programmi per gli ospedali. Vive nella stessa casa da sei anni.
ivan.2 Studia ingegneria. Il giovedì gioca a scacchi al parco con la nonna.
ivan.3 Ha lasciato la scuola, l’ha ripresa, l’ha finita. Adesso ripara computer e ha disfatto lo zaino.
ivan.4 Ha cambiato città altre due volte. Quando può, scrive a qualcuno di voi.
jacopo.c Commenta la lezione come una partita, con i supplementari.
jacopo.f Il padre ha una radio locale. A casa si parla uno sopra l’altro.
jacopo.p Ha paura di essere noioso.
jacopo.s «Dopo la separazione parlano tutti e due con me. Mai fra loro.»
jacopo.q Comincia da una radiocronaca e finisce nella storia della radio.
jacopo.1 Vende pubblicità e ha un programma alla radio. Parla molto, ma lascia finire gli altri.
jacopo.2 Studia filosofia. Le discussioni durano fino a mezzanotte, e a lui va bene.
jacopo.3 Ha perso la voce per un mese, a diciotto anni. Ha imparato ad ascoltare, e adesso fa interviste.
jacopo.4 Ha cominciato molte cose. Le racconta tutte benissimo, e una forse la finisce.
leo.c Dice la risposta giusta così piano che la sente solo il quaderno.
leo.f Due mamme e una cena alle sette in punto, sempre con una domanda di scienze.
leo.p Ha paura della sua voce, che cambia nel mezzo delle parole.
leo.s «La sera conto le stelle dal balcone. Ho un quaderno. Ma non è da grandi.»
leo.q Comincia da una notte sul balcone e dalle stelle che si vedono anche in città.
leo.1 Studia gli astri in Germania. Ogni tanto parla davanti a cento persone.
leo.2 Costruisce lenti per occhiali e telescopi. Le prova sempre dal balcone.
leo.3 Ha fatto un anno in mare, su una nave. Di notte lì le stelle sono tante. Poi ha ripreso a studiare.
leo.4 Ha passato le superiori all’ultimo banco. Il quaderno delle stelle, però, è al numero nove.
lucia.c Quando due litigano, si siede in mezzo e chiede l’ora.
lucia.f I genitori hanno un orto e troppe zucchine. Le ha anche la sala insegnanti.
lucia.p Ha paura delle decisioni: tutti le chiedono un consiglio, e lei a chi?
lucia.s «Tutti mi dicono i loro segreti. I miei stanno stretti.»
lucia.q Comincia da un seme di zucca e racconta un anno intero.
lucia.1 Ha un campo suo e vende al mercato. Il martedì ci lavora una classe.
lucia.2 Aiuta le famiglie che si separano. Chiede ancora l’ora, e funziona.
lucia.3 Ha provato la città, poi il mare, poi l’orto. L’orto ha vinto.
lucia.4 Ha detto sempre sì a tutti, per anni. Adesso impara a dire no, a cominciare dalle zucchine.
marco.c Dice «lo sapevo» subito dopo la soluzione.
marco.f Il padre vuole un ingegnere. Ha già scelto l’università.
marco.p Ha paura della faccia di suo padre davanti ai voti.
marco.s «I voti bassi li ho nascosti in un guanto. È quasi pieno.»
marco.q Comincia da una bicicletta smontata e rimontata, con un pezzo in più.
marco.1 Costruisce biciclette su misura. Il padre ne ha una, e si vanta.
marco.2 Studia ingegneria. Il guanto l’ha buttato via.
marco.3 Ha detto la verità a diciassette anni, a cena. Adesso fa il meccanico e la cena è più lunga.
marco.4 Ha copiato anche alle superiori, finché ha potuto. Poi ha ricominciato da capo, con i libri facili.
marta.c Organizza tutto: la fila, la festa, anche l’insegnante.
marta.f A casa ci sono tre gatti, un coniglio e un padre allergico.
marta.p Ha paura di non piacere quando non serve a niente.
marta.s «Se non organizzo io, non mi chiama nessuno.»
marta.q Comincia dal coniglio e spiega l’evoluzione in quattro minuti esatti.
marta.1 Studia biologia e segue gli uccelli con una radio. Li chiama per nome.
marta.2 Lavora in un aeroporto e parla tre lingue. I ritardi non la spaventano.
marta.3 Ha organizzato feste, viaggi, un matrimonio. Poi ha aperto un rifugio per gatti.
marta.4 Ha fatto troppe cose insieme e si è fermata per un po’. Gli amici sono venuti lo stesso.
mei.c Consegna il compito e chiede scusa perché è finito.
mei.f I genitori hanno un bar. Lei studia al tavolo vicino alla macchina del caffè.
mei.p Ha paura di sbagliare l’accento e di sentire ridere.
mei.s «Disegno i clienti del bar sugli scontrini. Mia madre pensa che faccia i conti.»
mei.q Comincia dai disegni sugli scontrini e parla di chi lavora di notte.
mei.1 Disegna manifesti per il teatro della città. In uno c’è il bar dei suoi.
mei.2 Ha studiato economia e ha cambiato il bar: adesso ci sono anche i suoi disegni.
mei.3 Ha lavorato al bar per tre anni, disegnando. Uno dei clienti faceva libri.
mei.4 Ha studiato quello che volevano gli altri. Gli scontrini, però, li tiene tutti in una scatola.
nico.c Fa ridere anche il bidello, che è un uomo difficile.
nico.f Il fratello grande è nella sedia a rotelle, e fa battute peggiori delle sue.
nico.p Ha paura che gli altri abbiano pena della sua famiglia.
nico.s «Quando mio fratello sta male, cucino. Lui dice che è peggio della malattia.»
nico.q Comincia da un piatto di pasta e fa il giro del mondo.
nico.1 Ha un ristorante piccolo, senza gradini. Il tavolo migliore è del fratello.
nico.2 Fa l’elettricista. Porta il pranzo a tutti, e tutti lo mangiano per amicizia.
nico.3 Ha cucinato su una nave, in una scuola, in un ospedale. Dice che i bambini sono i più severi.
nico.4 È rimasto a casa per aiutare. Adesso, due sere alla settimana, studia cucina.
noemi.c Trova un insetto in ogni aula e lo porta fuori con un bicchiere.
noemi.f La nonna vive con loro e le insegna i nomi delle piante.
noemi.p Ha paura che la nonna dimentichi anche il suo.
noemi.s «La nonna a volte mi chiama come mia madre. Io rispondo.»
noemi.q Comincia da una foglia presa in cortile quella mattina.
noemi.1 Cura gli alberi della città. Sa quali sono malati prima di loro.
noemi.2 Studia lettere. Scrive storie in cui le piante hanno un nome.
noemi.3 Ha raccolto mele, uva e olive in tre regioni. Poi ha preso il diploma, con la terra sulle scarpe.
noemi.4 Ha avuto anni confusi, dopo la nonna. Ha tenuto le piante, e sono vive tutte.
omar.c Tiene la porta aperta e aspetta che passino tutti.
omar.f Il padre fa il pane di notte. La classe lo sa dal profumo dello zaino.
omar.p Ha paura dell’inglese, perché lì non riesce a essere gentile.
omar.s «Alla mia squadra ho detto che mi sono fatto male. Non avevo i soldi per le scarpe.»
omar.q Comincia da un gol non segnato e parla di che cosa è giusto.
omar.1 È educatore in un centro per ragazzi. Tiene la porta aperta, è il suo lavoro.
omar.2 Fa il falegname. Ha fatto lui le panchine del campo.
omar.3 Ha fatto il pane, poi il militare, poi ancora il pane. Il profumo è rimasto.
omar.4 Ha smesso presto di studiare. La sera allena i piccoli, e controlla che facciano i compiti.
pietro.c Gioca a scacchi anche quando si sceglie il posto a mensa.
pietro.f Il padre fa domande a cena, e tiene il conto.
pietro.p Ha paura di non essere speciale.
pietro.s «Ho perso una finale e ho detto che ero malato. Lo sa solo Lei.»
pietro.q Comincia da una partita persa e trova l’errore alla mossa diciotto.
pietro.1 Studia matematica e perde a scacchi almeno una volta a settimana. Dice che gli serve.
pietro.2 Studia latino e greco. Il padre fa ancora domande, e lui adesso ne fa altre.
pietro.3 Ha lasciato l’università per un anno e ha insegnato scacchi in un carcere. Poi è tornato.
pietro.4 Ha vinto molto e ha perso gli amici. Ha cominciato a chiamarli uno alla volta.
rosa.c Si accorge se qualcuno ha pianto, anche il giorno prima.
rosa.f La madre lavora in un ospedale e fa i turni. Il frigorifero è pieno di foglietti.
rosa.p Ha paura di chiedere aiuto, perché di solito lo dà.
rosa.s «Non capisco le frazioni da due anni. Tutti pensano che stia solo aiutando gli altri.»
rosa.q Comincia da una torta divisa in otto e le frazioni, finalmente, tornano.
rosa.1 Fa dolci per una scuola e due ospedali. Le dosi le calcola a mente.
rosa.2 Fa l’infermiera, come sua madre. Hanno turni diversi e lo stesso frigorifero.
rosa.3 Ha curato bambini, anziani, un pappagallo. Poi ha capito che voleva una pasticceria.
rosa.4 Ha pensato a tutti e poco a sé. Quest’anno, per la prima volta, ha chiesto un aiuto.
samuele.c Ha le cuffie anche quando sono spente.
samuele.f Vive un po’ dal padre e un po’ dalla madre. I libri sono sempre dall’altra parte.
samuele.p Ha paura di sentire la sua voce registrata.
samuele.s «Scrivo canzoni. Se le sente qualcuno, cambio scuola.»
samuele.q Comincia da tre note e fa sentire, piano, da dove viene il blues.
samuele.1 Suona in un gruppo. Canta lui, con gli occhi chiusi.
samuele.2 Sistema i microfoni nei teatri. La sera prova da solo, a sala vuota.
samuele.3 Ha smesso di suonare a sedici anni e ha ripreso a venti. Il primo pubblico era un ospedale.
samuele.4 Ha cambiato casa molte volte e scuola due. Una canzone, però, l’ha finita.
sofia.c Cancella così tanto che il foglio diventa trasparente.
sofia.f I genitori le dicono: «Basta fare del tuo meglio.» Poi chiedono quanto.
sofia.p Ha paura di consegnare.
sofia.s «A casa ho quaranta disegni quasi finiti. Finiti, nessuno.»
sofia.q Comincia da un ponte disegnato a mano e ne spiega i pesi.
sofia.1 Disegna case. A un certo punto posa la matita e dice: «Va bene così.»
sofia.2 Studia chimica. Sul bancone ci sono piccoli disegni, tutti finiti.
sofia.3 Ha lasciato due scuole. Alla terza un’insegnante le ha tolto la gomma.
sofia.4 Ha rimandato molti esami. Il mese scorso ne ha dato uno, con una macchia sul foglio.
teresa.c A ricreazione vince lei, a qualsiasi cosa si giochi.
teresa.f Tre fratelli maschi. Ha imparato presto a prendere l’ultima fetta.
teresa.p Ha paura che le dicano di stare composta.
teresa.s «La squadra femminile chiude. Non l’ho ancora detto a casa.»
teresa.q Comincia dal calcio e racconta quando alle donne non era permesso giocare.
teresa.1 Gioca in serie B e studia. Nel suo paese adesso c’è una squadra per ragazze.
teresa.2 Studia geologia. Corre su montagne che poi disegna.
teresa.3 Ha smesso di giocare, ha fatto la bagnina, ha salvato due persone. Poi è tornata in campo ad allenare.
teresa.4 Senza la squadra ha perso la voglia, per un po’. Adesso gioca il giovedì, con chi capita.
tommaso.c Arriva in ritardo perché c’era un gatto.
tommaso.f La madre lavora all’estero e chiama la domenica. Lui risponde dal pollaio dello zio.
tommaso.p Ha paura delle domeniche in cui il telefono non suona.
tommaso.s «Racconto a mia madre che va tutto bene. Mi viene meglio dei temi.»
tommaso.q Comincia dalle galline dello zio e parla di come vivono gli animali che mangiamo.
tommaso.1 Lavora in una fattoria che riceve le scuole. Le galline hanno tutte un nome.
tommaso.2 Studia scienze. In laboratorio parla con i topi, piano.
tommaso.3 È andato a vivere da sua madre, poi è tornato. Adesso ha un piccolo allevamento di api.
tommaso.4 È arrivato in ritardo a molte cose. Alla prima fattoria che lo ha preso è arrivato alle cinque.
ugo.c Saluta tutti per nome, anche i professori delle altre classi.
ugo.f Il nonno era ferroviere. A Natale in salotto passa un treno.
ugo.p Ha paura dei cambi di programma.
ugo.s «A volte non capisco se scherzano con me o di me. Rido lo stesso.»
ugo.q Comincia dall’orario dei treni e trova il viaggio più breve per Vienna.
ugo.1 Guida un treno regionale. È in orario, e lo annuncia con gioia.
ugo.2 Lavora con gli anziani. Ricorda i nomi di tutti, anche dei nipoti.
ugo.3 Ha cambiato scuola a metà anno, e non era nel programma. È andata bene: adesso fa il controllore.
ugo.4 Ha faticato a trovare un posto dove non ridessero. Lo ha trovato in stazione, fra gente come lui.
viola.c Ha un posto suo in cortile, e nessuno ci si siede.
viola.f La madre recita e parte spesso. Il frigorifero lo riempie una zia.
viola.p Ha paura che, se fa amicizia, poi debba salutare.
viola.s «Suono la batteria in cantina. I vicini credono che siano i tubi.»
viola.q Comincia dal silenzio fra due note e parla di chi non può parlare.
viola.1 Suona la batteria in giro per l’Europa. La sua sedia, in cortile, è ancora lì.
viola.2 Traduce romanzi. Lavora da sola, e il venerdì suona in cantina con quattro amici.
viola.3 È partita con un circo, è tornata con un cane. Adesso insegna musica in una scuola.
viola.4 Ha tenuto tutti lontano per anni. La batteria è in salotto, e qualche volta qualcuno bussa.
yasmin.c Traduce tutto: l’inglese, il francese e quello che voleva dire l’insegnante.
yasmin.f Il padre è severo sui voti e tenero con le piante.
yasmin.p Ha paura di avere due voci diverse, una a casa e una fuori.
yasmin.s «Ho scritto un film. Dura quattro minuti e muoiono tutti, ma con eleganza.»
yasmin.q Comincia da una scena girata con il telefono e racconta una partenza.
yasmin.1 Scrive i sottotitoli dei film. Il suo, più lungo, esce in autunno.
yasmin.2 Lavora per un’azienda che vende in dieci paesi. Li ha visti quasi tutti.
yasmin.3 Ha lasciato economia per una scuola di cinema. Il padre non ha parlato per un mese, poi ha chiesto un biglietto.
yasmin.4 Ha fatto due anni di una scuola che non era sua. Adesso lavora in un cinema, alla cassa, e scrive.
zoe.c Cambia astuccio, capelli e migliore amica ogni due mesi.
zoe.f La madre lavora fino a tardi. Zoe sa cucire, cucinare e firmare.
zoe.p Ha paura che qualcuno guardi le sue scarpe.
zoe.s «I vestiti li faccio io. Dico che sono di una marca straniera.»
zoe.q Comincia da un cappotto rovesciato e racconta il lavoro delle donne in fabbrica.
zoe.1 Disegna vestiti. La marca adesso ha il suo nome.
zoe.2 Cucina in una mensa. I grembiuli li ha rifatti tutti lei.
zoe.3 Ha venduto scarpe, tagliato capelli, cucito tende. Poi un teatro le ha chiesto i costumi.
zoe.4 Ha cambiato strada ogni anno. La macchina per cucire, però, l’ha sempre portata con sé.
s.bruno.dalia Bruno tiene fermo il foglio con due dita. Dalia disegna, e nessuno dei due parla.
s.filippo.irene Irene corregge le battute di Filippo con la matita rossa. Diventano più belle.
s.bianca.hamza Hamza batte il tempo sul banco. Bianca scrive a quel ritmo e non guarda l’orologio.
s.ginevra.ugo Ginevra parla male di qualcuno. Ugo chiede «perché?», davvero, e lei si ferma.
s.diego.leo Diego fa girare il compasso. Leo ci disegna intorno un pianeta.
s.nico.viola Nico canta piano, e stona. Viola gli dà la nota giusta, poi canta anche lei.
s.pietro.zoe Zoe disegna il problema. Pietro lo guarda e scopre una strada che non conosceva.
s.chiara.ivan Chiara parla per dieci minuti. Ivan ascolta e alla fine dice tre parole, quelle giuste.
s.samuele.teresa Teresa lancia la gomma, Samuele la prende al volo. Al decimo lancio ridono.
s.andrei.sofia Sofia vuole cancellare. Andrei le nasconde la gomma, e il disegno è finito.
s.jacopo.mei Jacopo racconta la lezione come una partita. Mei la disegna, azione per azione.
s.marta.tommaso Marta gli ha scritto l’orario sulla mano. Tommaso è arrivato in tempo, con il gatto.
s.carlo.elena Carlo chiede: «Ma a che serve?» Elena non lo sa, e per una volta ci pensa.
s.gabriele.omar Omar risponde ogni volta «sì, vale davvero». Dopo tre volte Gabriele non chiede più.
s.marco.yasmin Marco scrive una risposta sbagliata, tutta sua. Yasmin la legge e dice: «Quasi.»
s.enea.rosa Enea perde il filo. Rosa gli mette un dito sulla riga, senza guardarlo.
m.bigl <a> e <b> si passano un biglietto. La lezione è altrove.
m.intesa <a> e <b> lavorano in silenzio, gomito a gomito.
m.spiega <a> spiega e <b> ascolta. Il quaderno si riempie.
m.dipende <b> non prova più: aspetta la risposta di <a>.
m.copia <b> copia dal quaderno di <a>. Anche la data.
m.scambio <a> aiuta <b>, poi si scambiano i quaderni. Ognuno sa quello che manca all’altro.
m.disturba <a> non sta zitt{o|a} un momento. <b> rilegge la stessa riga.
m.spegne <a> parla forte. <b> si fa piccol{o|a} e smette di scrivere.
m.fiorisce <a> chiede una cosa a bassa voce. <b> alza la testa e risponde.
m.ride <a> dice qualcosa e <b> ride. Le spalle si abbassano.
m.confus <a> e <b> ridono e non si fermano più. Si gira tutta la fila.
m.gara <a> e <b> alzano la mano insieme, sempre più in alto.
m.calma <b> comincia ad agitarsi. <a> resta tranquill{o|a}, e dopo un po’ anche <b>.
m.schiaccia <a> prende l’astuccio di <b> e ride. <b> non dice niente.
m.rispetto <a> prova a fare rumore. <b> non si muove, e <a> smette.
m.scopre <a> e <b> scoprono di amare la stessa cosa.
m.litigio Fra <a> e <b> c’è un muro. Uno zaino, per la precisione.
m.sogna <a> guarda fuori. Sul quaderno c’è solo la data.
m.respira <a> alza gli occhi, guarda il cielo e respira. Poi scrive.
m.strizza <a> stringe gli occhi verso la lavagna e copia dal vicino i numeri che non vede.
m.blocca Sotto la cattedra <a> non alza la testa. La penna è ferma.
m.segue Da qui <a> segue: guarda la lavagna, scrive, guarda ancora.
m.telefono La faccia di <a> è illuminata da sotto. Non è il sole.
m.rifugio In fondo nessuno disturba <a>. E il lavoro va avanti.
m.solo Intorno a <a> non parla nessuno. Nemmeno per chiedere una gomma.
m.spaesato <a> cerca le sue cose. Il posto è nuovo un’altra volta.
v.voce Parla con chiunque abbia accanto. Se sono in due a parlare, è peggio.
v.spiega Spiega volentieri a chi fa più fatica. Ma non per sempre alla stessa persona.
v.copia Accanto a chi va molto bene copia. Accanto agli altri ci prova.
v.timido Vicino alle voci forti si spegne. Vicino a chi è gentile torna.
v.buffo Fa bene a chi è triste. Insieme a chi si distrae, fa festa.
v.sogna Accanto alla finestra parte. Davanti segue.
v.ansia Davanti alla cattedra si blocca. La finestra e le persone calme aiutano.
v.prepot Si prende tutto da chi è debole. Con chi non si lascia impressionare, si calma.
v.calmo Chi si agita, qui vicino si calma.
v.gara Con un’altra persona che ama vincere impara molto, e dorme poco.
v.occhi Dalla terza fila in poi non vede la lavagna. Non lo dice.
v.moto Non riesce a stare ferm{o|a}. Davanti, o accanto a chi è calmo, va meglio.
v.solo Ha bisogno di spazio. In fondo lavora bene.
v.gentile Chi è timido, qui vicino parla.
z.scacchi «Gli scacchi. Lì nessuno ti interrompe.»
z.motori «I motori. Li smonto e poi, di solito, li rimonto.»
z.musica «La musica. Ma quella che ascolto io, non quella della festa.»
z.calcio «Il calcio. Ho giocato anche con la febbre.»
z.cucina «Cucinare. Se qualcuno mangia tutto, è un bel giorno.»
z.cinema «I film. Li guardo due volte: la seconda guardo come sono fatti.»
z.disegno «Disegnare. Mi viene meglio che parlare.»
z.libri «I libri. Li finisco sempre troppo presto.»
z.stelle «Le stelle. Ci sono anche adesso, solo che non si vedono.»
z.animali «Gli animali. Capiscono prima.»
z.natura «Le piante, gli insetti, la terra. Le cose che crescono.»
a.alta.1 «Bene. Davvero bene, non per dire.»
a.alta.2 «Bene! Posso tornare in classe? È una bella ora.»
a.media.1 «Abbastanza. C’è un giorno sì e un giorno no.»
a.media.2 «Normale. Normale va bene, no?»
a.bassa.1 «Bene.» Ma guarda la porta.
a.bassa.2 «La mattina ho mal di pancia. Il sabato no.»
a.amico «Con <b> sto bene.»
a.nessuno «Con chi? Non saprei. Con tutti e con nessuno.»
a.vorrei «Non lo dico in giro, ma vorrei conoscere meglio <b>.»
a.nonlui «Dove vuole. Ma non accanto a <b>, per favore.»
d.come Come va?
d.chi Con chi stai bene?
d.ama Che cosa ti piace fare?
d.bella Racconto una cosa bella.
d.preoc Dico che cosa mi preoccupa.
d.casa Chiedo come va a casa.
f.p.bella Al telefono ridono: a casa non lo sapevano, e ne parleranno a cena.
f.p.preoc Ascoltano e fanno domande giuste. Promettono di provarci insieme.
f.p.casa «Tutto bene, grazie. È bello che qualcuno lo chieda.»
f.s.bella Un silenzio, poi: «Ha sempre fatto il suo dovere.» Però la voce è contenta.
f.s.preoc «Ci pensiamo noi.» Il giorno dopo il quaderno è perfetto e gli occhi sono rossi.
f.s.casa «A casa si studia.» Poi, più piano: «Forse troppo.»
f.a.bella Risponde la segreteria. Tre giorni dopo arriva un messaggio: «Grazie. Non lo sapevo.»
f.a.preoc «Adesso sono in riunione.» La sera, però, richiama.
f.a.casa Una lunga pausa. «Ci vediamo poco. Mi dica Lei come sta.»
f.t.bella «È la prima volta che la scuola chiama per una cosa bella.» E si sente che si siede.
f.t.preoc «Faccio quello che posso.» Lo dice due volte. Era meglio cominciare da un’altra parte.
f.t.casa Racconta dei turni, dei soldi, della stanchezza. Alla fine dice: «Grazie, ne avevo bisogno.»
j.ok <a> risponde bene, e se ne accorge mentre parla.
j.mezzo <a> ne sa metà. L’altra metà la inventa, con coraggio.
j.no <a> guarda il libro chiuso. Il libro non aiuta.
j.copia I compiti di <a> erano perfetti. Alla lavagna, però, non c’è nessuno da cui copiare.
j.ansia <a> sa tutto, e non esce una parola.
j.ripasso Un’ora insieme, senza fretta. <a> fa una domanda che non aveva mai fatto.
j.ripasso.no <a> ascolta, ma è stanc{o|a}. Un’altra ora ancora, no.
o.sguardo.1 Basta uno sguardo dalla cattedra: tutto si ferma.
o.sguardo.2 Lo sguardo arriva a chi ha paura. <a> diventa ross{o|a} e posa la penna.
o.domanda.1 «Tu che cosa ne pensi?» <a> ci pensa, e risponde.
o.domanda.2 «Tu che cosa ne pensi?» <a> non trova le parole. La classe aspetta.
o.lascia Passa da sé. O forse no.
e.litigio <a> e <b> non si parlano più. Pare che c’entri una felpa prestata.
e.litigio.1 Ascolto prima un nome, poi l’altro.
e.litigio.2 Chiedo di fare pace, adesso.
e.litigio.3 Aspetto qualche giorno.
e.litigio.r1 Erano due versioni della stessa felpa. Quasi si salutano.
e.litigio.r2 Si danno la mano come due ambasciatori. Il muro resta.
e.litigio.r3 Il silenzio continua. La felpa ha cambiato armadietto.
e.bullo L’astuccio di <b> era sopra l’armadio. <a> ride più degli altri.
e.bullo.1 Parlo con <b>, senza nessuno intorno.
e.bullo.2 Chiedo davanti a tutti chi è stato.
e.bullo.3 Sarà uno scherzo.
e.bullo.r1 «Non è niente», dice. Poi racconta degli ultimi tre lunedì.
e.bullo.r2 Nessuno parla. <b> guarda il banco e vorrebbe essere sopra l’armadio.
e.bullo.r3 La lezione comincia. L’astuccio il giorno dopo non c’è più.
e.lunedi <b> manca ogni lunedì. Il lunedì c’è educazione fisica, con <a>.
e.lunedi.1 Parlo con <a>: che cosa succede davvero?
e.lunedi.2 Chiamo la famiglia di <b> e chiedo com’è il lunedì.
e.lunedi.3 Segno le assenze sul registro.
e.lunedi.r1 Prima ride. Poi dice: «Se non lo faccio io, lo fanno a me.» Il lunedì dopo ci sono tutti e due.
e.lunedi.r2 A casa avevano notato il mal di pancia, non il giorno. Da adesso siamo in tre a guardare.
e.lunedi.r3 Le assenze sono scritte bene. Il lunedì dopo, un’altra.
e.cellulare Durante la verifica suona un telefono. È di <a>, e la canzone è terribile.
e.cellulare.1 Resta sulla cattedra fino alla fine della giornata.
e.cellulare.2 Chiedo che cosa c’è di così urgente.
e.cellulare.3 Una nota sul registro, e avanti.
e.cellulare.r1 All’uscita <a> lo riprende. Ha fatto la verifica senza guardarlo, e lo ammette.
e.cellulare.r2 Era sua nonna, che ha imparato a mandare i messaggi vocali. Ride anche <a>.
e.cellulare.r3 La nota è giusta. La canzone però resta in testa a tutti.
e.libri <a> viene senza libri da dieci giorni. «Li ho dimenticati», dice ogni mattina.
e.libri.1 La scuola li presta. Lo sappiamo solo noi.
e.libri.2 Chiamo a casa con una domanda semplice.
e.libri.3 Segno la mancanza sul registro.
e.libri.r1 I libri sono nell’armadietto, senza biglietto. <a> li ha coperti con cura.
e.libri.r2 A casa quest’anno è difficile. Lo dicono piano, e la scuola può fare qualcosa.
e.libri.r3 Dieci segni in fila. Il giorno dopo <a> non alza più la mano.
e.temi I temi di <a> e <b> sono uguali. Anche nello stesso errore.
e.temi.1 Riscrivete il tema qui, insieme, con parole nuove.
e.temi.2 Un quattro a tutti e due.
e.temi.3 Chiedo chi ha copiato.
e.temi.r1 Il secondo tema è peggiore, ed è loro. Lo leggono ad alta voce.
e.temi.r2 Il voto è giusto. Nessuno dei due capisce che cosa manca.
e.temi.r3 Dicono tutti e due: «Io.» Potrebbe essere la cosa migliore dell’anno.
e.supplente Per tre giorni c’è una supplenza. Al ritorno sulla cattedra c’è una lista di nomi, con <a> in cima.
e.supplente.1 Chiedo alla classe com’è andata.
e.supplente.2 Una nota a chi è sulla lista.
e.supplente.3 Butto la lista e ricomincio.
e.supplente.r1 Raccontano tutto, anche quello che la lista non diceva. <a> chiede scusa per l’aeroplano.
e.supplente.r2 La lista era lunga e non molto precisa. Due nomi non c’entravano.
e.supplente.r3 Sollievo generale. Qualcuno pensa di provarci ancora, alla prossima supplenza.
e.febbre <a> ha la febbre da una settimana. Chi porta i compiti?
e.febbre.1 Li porta <b>, che abita vicino.
e.febbre.2 Li mando io, con due righe scritte a mano.
e.febbre.3 Li recupera quando torna.
e.febbre.r1 <b> doveva restare cinque minuti. È tornat{o|a} a casa per cena.
e.febbre.r2 La lettera torna indietro con le risposte e un disegno sul retro.
e.febbre.r3 Al ritorno <a> trova dodici pagine nuove e un banco pieno di fogli.
e.festa <a> compie quattordici anni e invita quasi tutti. <b> non sa niente.
e.festa.1 Lo dico a <a>, con calma.
e.festa.2 Una torta in classe, per tutti.
e.festa.3 Le feste non riguardano la scuola.
e.festa.r1 «Pensavo che non volesse venire.» Alla festa <b> resta fino alla fine.
e.festa.r2 La torta è finita in quattro minuti. Per quattro minuti la classe è una sola.
e.festa.r3 Il lunedì tutti parlano della festa. Tutti meno uno.
e.cotta <a> guarda <b> e a una domanda di storia risponde: «Sette.»
e.cotta.1 Faccio finta di niente.
e.cotta.2 Faccio subito una domanda facile.
e.cotta.3 Faccio una battuta.
e.cotta.r1 Nessuno se n’è accorto. O tutti, ma con educazione.
e.cotta.r2 <a> risponde bene e torna a respirare. <b> sorride al quaderno.
e.cotta.r3 Ridono tutti. <a> per due giorni non alza gli occhi.
e.freddo Il riscaldamento è rotto. Vicino alla finestra si scrive con i guanti.
e.freddo.1 Lezione in biblioteca, tutti intorno a un tavolo.
e.freddo.2 Si resta qui, con la giacca.
e.freddo.3 Scrivo alla scuola, al Comune e al tecnico.
e.freddo.r1 In venti intorno a un tavolo si legge piano e si ride piano. Fa quasi caldo.
e.freddo.r2 La lezione va avanti fino all’ultima pagina. I nasi sono rossi.
e.freddo.r3 Il tecnico arriva dopo una settimana e dice che era spento.
e.verifica La verifica di matematica è andata male a metà della classe.
e.verifica.1 Chi ha capito spiega a chi non ha capito.
e.verifica.2 La rifacciamo da capo, tutti.
e.verifica.3 Il voto resta.
e.verifica.r1 Per un’ora ci sono dieci insegnanti. Alcuni sono anche bravi.
e.verifica.r2 Va meglio a quasi tutti. Chi era andato bene guarda il soffitto.
e.verifica.r3 I voti restano. Restano anche le frazioni, dov’erano.
e.presenta Per la festa della scuola serve qualcuno che presenti. <a> alza la mano a metà.
e.presenta.1 Lo chiedo a <a>.
e.presenta.2 Lo chiedo a <b>, che parla sempre.
e.presenta.3 Decide il caso.
e.presenta.r1 <a> parla davanti a duecento persone. La voce trema per una frase sola.
e.presenta.r2 <b> è perfett{o|a}, e lo sapevano tutti. <a> abbassa la mano.
e.presenta.r3 Esce un nome a caso, e il caso ha paura del microfono.
e.chat Nel gruppo della classe gira una foto di <a>. Tutti ridono, tranne <a>.
e.chat.1 Ne parliamo in classe, senza fare nomi.
e.chat.2 Parlo prima con <a>.
e.chat.3 È successo fuori dalla scuola.
e.chat.r1 Qualcuno diventa rosso, qualcuno cancella. La sera la foto non c’è più.
e.chat.r2 «Non dica niente. Però grazie.» Il giorno dopo decidiamo insieme che cosa fare.
e.chat.r3 La foto gira per altre due settimane. <a> esce dal gruppo.
e.consiglio Al consiglio di classe un collega dice: «<a> non ha voglia di fare niente.»
e.consiglio.1 Racconto quello che ho visto in classe.
e.consiglio.2 Propongo tre ore di aiuto dopo la scuola.
e.consiglio.3 Non dico niente.
e.consiglio.r1 Il collega ci pensa. La settimana dopo fa a <a> una domanda diversa.
e.consiglio.r2 Tre ore in più. Servono, anche se nessuno le chiama un premio.
e.consiglio.r3 Sul verbale resta scritto: «Non ha voglia di fare niente.»
e.invalsi Arrivano le prove INVALSI. Non cambiano il voto, ma <a> non ha dormito.
e.invalsi.1 Spiego ancora a che cosa servono.
e.invalsi.2 Prima delle prove, dieci minuti in cortile.
e.invalsi.3 Si comincia. Il tempo parte.
e.invalsi.r1 «Quindi non è l’esame?» No. In classe si sente un respiro lungo.
e.invalsi.r2 Rientrano con le guance rosse e le scarpe sporche. Scrivono tutti.
e.invalsi.r3 Silenzio perfetto. <a> legge la prima domanda per dodici minuti.
e.sole C’è il sole e nessuno ascolta. Il cortile è lì sotto.
e.sole.1 Lezione in cortile.
e.sole.2 Finestra aperta, e pagina duecentoquattordici.
e.sole.3 Interrogo.
e.sole.r1 Si legge sull’erba. Un piccione segue meglio di <a>.
e.sole.r2 L’aria aiuta. Alla fine dell’ora la pagina è fatta.
e.sole.r3 Quattro interrogazioni e molti sospiri. Il sole aspetta fuori.
e.nuovo È arrivat{o|a} <a>, da un’altra città. Lo zaino resta sulle spalle.
e.nuovo.1 Chiedo a <b> di fare da guida.
e.nuovo.2 Una presentazione alla lavagna.
e.nuovo.3 Comincio la lezione, come sempre.
e.nuovo.r1 <b> mostra il bagno, il bar e chi evitare. Alla terza ora lo zaino è a terra.
e.nuovo.r2 Nome, città, silenzio. Dieci secondi molto lunghi.
e.nuovo.r3 Nessuna domanda. Forse è un aiuto, forse no.
q.L1 In che anno è diventata Repubblica l’Italia?
q.L1.s «Nel 1946. E votarono anche le donne.»
q.L1.n «Nel… 1861? No, quello era il Regno.»
q.L2 Che cosa dice l’articolo tre della Costituzione?
q.L2.s «Che siamo uguali davanti alla legge. E che bisogna togliere gli ostacoli.»
q.L2.n «Parla del lavoro. O quello è il primo?»
q.L3 Perché Renzo e Lucia non si possono sposare?
q.L3.s «Perché don Rodrigo la vuole, e don Abbondio ha paura.»
q.L3.n «Perché lui è di Milano e lei del lago?»
q.L4 Come vivevano i soldati nelle trincee?
q.L4.s «Nel fango, vicinissimi. Certe volte sentivano cantare dall’altra parte.»
q.L4.n «Male. Molto male. In un buco, credo.»
q.M1 Una felpa costa quaranta euro. C’è uno sconto del venti per cento. Quanto paghi?
q.M1.s «Trentadue. Ma aspetterei i saldi.»
q.M1.n «Venti? No, venti è lo sconto. Forse.»
q.M2 Un triangolo ha i cateti di tre e quattro. Quanto misura l’altro lato?
q.M2.s «Cinque. È quasi sempre cinque, quando la domanda è gentile.»
q.M2.n «Sette, perché li sommo. No?»
q.M3 Perché vediamo prima il lampo e poi sentiamo il tuono?
q.M3.s «Perché la luce corre molto più del suono.»
q.M3.n «Perché gli occhi stanno davanti alle orecchie.»
q.M4 Lanci una moneta due volte. Quante probabilità hai di vedere due teste?
q.M4.s «Una su quattro. Le ho contate tutte.»
q.M4.n «Metà e metà, come sempre. Credo.»
q.I1 Racconta in inglese che cosa hai fatto ieri.
q.I1.s «Yesterday I studied, then I went to the river with my friends.»
q.I1.n «Yesterday I… go. Went? I went sleep.»
q.I2 In quale paese si parla sia francese sia inglese, e fa molto freddo?
q.I2.s «In Canada. E in inverno a Montreal si cammina sotto terra.»
q.I2.n «In Svizzera. Però l’inglese…»
q.I3 Come si chiede con gentilezza un bicchiere d’acqua, in inglese?
q.I3.s «Could I have a glass of water, please?»
q.I3.n «Water! Please.»
q.I4 Come si presenta, in inglese, la tua città a chi non c’è mai stato?
q.I4.s «It’s small, but the ice cream is great and everybody says hello.»
q.I4.n «My city is… is my city.»
x.ama.31 Parla come se la commissione non ci fosse. Poi si accorge che tutti ascoltano.
x.ama.32 Le mani disegnano in aria. Una professoressa posa la penna per sentire meglio.
x.ama.21 Parte piano, trova la strada, arriva in fondo.
x.ama.22 Salta un passaggio, torna indietro, lo dice bene.
x.ama.11 Comincia bene, poi le parole finiscono prima dell’idea.
x.ama.12 Guarda la porta. Dice metà di quello che sa.
y.amico Dietro il vetro della porta <b> alza il pollice.
y.spiega Usa una spiegazione di <b>, parola per parola.
y.segreto Prima di cominciare ti guarda. Basta un piccolo sì.
y.solo Fuori dalla porta non aspetta nessuno.
y.occhiali Sistema gli occhiali nuovi e legge la domanda in un secondo.
y.bullo Controlla chi c’è in corridoio, poi si siede di spalle.
y.salvo In corridoio c’è <b>. Nessun problema: si salutano.
y.calmo Si siede, beve un sorso d’acqua e sorride.
y.teso La sedia è troppo alta, la stanza troppo grande.
k.segreto «Una volta mi ha chiesto come stavo. E ha aspettato la risposta.»
k.banco «Mi ricordo il banco accanto a <b>. All’inizio non ci parlavamo.»
k.spiega «Spiegavo le cose a <b>. È lì che le ho capite davvero.»
k.salvo «Quell’anno qualcuno mi dava fastidio. Lei ha visto, e poi è finita.»
k.bullo «Il lunedì avevo sempre mal di pancia. Nessuno mi ha chiesto perché.»
k.mosso «Cambiavo posto ogni settimana. Lo zaino non sapeva più dove andare.»
k.solo «Il banco vuoto accanto al mio. Me lo ricordo meglio delle lezioni.»
k.fondo «Dall’ultima fila si vedono tutte le schiene. Le riconosco ancora, per strada.»
k.occhiali «Gli occhiali! Fino a quel giorno la lavagna, per me, era un’opinione.»
k.casa «Ha chiamato a casa per dire una cosa bella. Ne parliamo ancora.»
k.casano «Quando suonava il telefono, speravo che non fosse la scuola.»
k.sogno «Sul foglio avevo cancellato una parola. Lei l’ha letta lo stesso.»
k.sognono «Avevo cancellato una parola, sul foglio della scelta. Era quella giusta.»
k.esame «All’esame mi ha fatto cominciare da quello che amavo. Mi sono dimenticat{o|a} di avere paura.»
k.gita «La stanza della gita, alle due di notte. Sì, eravamo noi a fare rumore.»
k.nuovo «Sono arrivat{o|a} a gennaio. C’era un banco libero, e qualcuno accanto.»
k.niente «Mi ricordo la classe e la campanella. Io parlavo poco, forse non si ricorda di me.»
k.scintilla «Io accanto a <b>. Chi l’avrebbe mai detto? Lei, a quanto pare.»
c.una.t Una classe sola
c.una Il giorno dei risultati nessuno se ne va. Guardano i voti di tutti, non solo il proprio.
c.bravi.t I voti più alti della scuola
c.bravi La preside è molto contenta. In cortile, dopo i risultati, ognuno va a casa per conto suo.
c.gita.t Quelli della terza C
c.gita Qualche voto poteva essere più alto. Ma ogni anno, a giugno, cenano insieme, e non manca nessuno.
c.strade.t Venti strade
c.strade Ognuno è uscito da una porta diversa. Quasi tutti sapevano dove volevano andare.
c.divisa.t Due metà
c.divisa Nella foto di fine anno c’è uno spazio in mezzo. Da una parte ridono, dall’altra aspettano.
c.salita.t Un anno in salita
c.salita È stato un anno difficile, e si vede. Ma il primo che ti incontra per strada attraversa per salutare.
n.1 L’esame ha tre prove scritte: italiano, matematica, lingue. Poi c’è un colloquio.
n.2 Per l’ammissione servono tre quarti delle ore di presenza, le prove INVALSI e almeno sei nel comportamento.
n.3 Il voto finale è la media fra il voto di ammissione e la media delle prove. Da mezzo punto in su si arrotonda in alto.
n.4 Si passa con almeno sei. Con dieci la commissione può dare la lode, se tutti sono d’accordo.
n.5 Fonte: decreto legislativo 62 del 2017, articolo 8.
h.1 La terza C ha venti banchi. Chi sta accanto a chi cambia tutti e due.
h.2 Durante la lezione succedono molte cose. Tocca chi vuoi guardare: la lezione si ferma e capisci che cosa c’è.
h.3 Ogni cosa si vede due volte prima di pesare davvero.
h.4 Poi ci sono due ore per parlare, telefonare, interrogare o fare un lavoro di gruppo.
h.5 Alla fine sposta i banchi: tieni il dito su una persona e portala dove vuoi.
h.6 Vicino alla cattedra si segue di più, ma lo sguardo pesa. In fondo c’è libertà, anche troppa.
h.7 Separare tutti dà silenzio. Il silenzio però non è un’amicizia.
h.8 A giugno ognuno passa davanti alla commissione, e davanti a te.
h.mese Hai la terza C per l’ultimo mese. Quattro settimane, poi l’esame.
w.9 A settembre tutti hanno l’astuccio nuovo e nessuno ha una penna.
w.10 Ottobre: la classe ha già i suoi posti segreti.
w.11 Novembre: piove, e l’aula sa di ombrelli.
w.12 A dicembre qualcuno conta i giorni sul banco, a matita.
w.1 Gennaio: si sceglie la scuola di domani.
w.2 A febbraio metà classe tossisce, l’altra metà ride della prima.
w.3 Marzo: le giacche restano sulle sedie.
w.4 Ad aprile le gambe non stanno più sotto il banco.
w.5 Maggio: i giorni sono pochi, e lo sanno anche loro.
w.6 Giugno: la porta resta aperta.
g.bus Due giorni a Ravenna. Prima di tutto, chi sta accanto a chi in pullman.
g.stanze In albergo ci sono sei stanze. Chi dorme con chi?
g.fine Si torna tardi. Dormono quasi tutti, e ognuno su una spalla.
g.gruppi Cinque tavoli da quattro. Decidi chi lavora con chi.
g.scelta Sul foglio c’è scritto: <a>. Sotto, cancellato, si legge ancora: <b>.
g.scelta.i Entro gennaio il consiglio di classe consiglia una scuola a ognuno.
g.scritti Tre mattine di prove scritte. I banchi sono lontani, si sentono solo le penne.
g.occhiali <a> strizza gli occhi da settimane. Ne parli con la famiglia, e arrivano gli occhiali.
l.scientifico liceo scientifico
l.classico liceo classico
l.linguistico liceo linguistico
l.artistico liceo artistico
l.musicale liceo musicale
l.umane liceo delle scienze umane
l.sportivo liceo sportivo
l.tecnico istituto tecnico
l.economico istituto economico
l.alberghiero scuola alberghiera
l.agrario istituto agrario
t.st.3 Impara in fretta, e si vede.
t.st.2 Segue, con qualche buco.
t.st.1 Ha perso il filo da un po’.
t.ser.3 Entra in classe sorridendo.
t.ser.2 Ci sono giorni buoni e giorni meno buoni.
t.ser.1 Conta i minuti che mancano alla campanella.
t.leg.3 A ricreazione non è mai sol{o|a}.
t.leg.2 Ha qualcuno con cui parlare.
t.leg.1 A ricreazione resta vicino al muro.
u.avanti Avanti
u.comincia Comincia l’anno
u.mese Comincia il mese
u.lezione Entra in classe
u.finelez Fine della lezione
u.capito Ho capito
u.lascia Lascia
u.sguardo Sguardo
u.domanda Domanda
u.parla Parla
u.famiglia Famiglia
u.interroga Interroga
u.gruppo Gruppo
u.ripasso Ripasso
u.posti Sposta i banchi
u.ora Che cosa fai in quest’ora?
u.chi Con chi? Tocca una persona.
u.lunedi Va bene così
u.annulla Rimetti com’era
u.taccuino Taccuino
u.classe La classe
u.annota Adesso lo sai
u.esame L’esame
u.ama Da quello che ama
u.forte Da quello che sa meglio
u.debole Da dove ha fatto più fatica
u.dieci Dieci anni dopo
u.ricorda Che cosa ricorda di te
u.gita La gita
u.scelta La scelta
u.consiglia Quale scuola consigli?
u.regole Come funziona l’esame
u.settimana Settimana <n> di <m>
u.voto Voto finale: <n>
u.lode dieci e lode
u.sorteggia Un’altra classe
u.fine La fine dell’anno
u.L italiano
u.M matematica
u.I lingue
u.bravo Va bene in <a>, fa fatica in <b>.
u.vuoto Niente da segnare, per ora.
u.album Rivedi tutti
u.studio Impara
u.sereno Sta bene
u.legami Ha legami
u.sale sale
u.scende scende
u.ha Con chi sta bene: <a>.
u.contro Con chi non si parla: <a>.
`;
export const TESTI = Object.fromEntries(R.trim().split('\n').map(r => { const i = r.indexOf(' '); return [r.slice(0, i), r.slice(i + 1)]; }));
