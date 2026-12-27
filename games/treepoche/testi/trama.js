// L'inizio, il camino, i passaggi da un atto all'altro, l'assemblea, i finali e gli epiloghi.
export default `
## inizio
eufemia(orgoglioso): Tre difensori, uno per ogni età! Che il camino vi porti qui, tutti insieme, adesso!
bice(sorpreso): C'è un uomo nel camino.
tommaso(spaventato): C'è una spada nel camino.
nives(sospetto): Chi ha autorizzato un fuoco nell'atrio?
eufemia(imbarazzato): Ecco. Doveva finire in un altro modo.
nives: Questo l'avevo capito.
eufemia: Sono Mastra Eufemia, maga del castello di Pietralta. Tu, con la spada, sei nel milletrecentoventisei.
bice(orgoglioso): Lo so. Ci vivo.
eufemia: Tu, con la giacca blu, sei settecento anni dopo. E tu, con le chiavi, ottocento.
tommaso: Quindi il camino è lo stesso, e siamo noi a non essere nello stesso posto.
eufemia: Siete nello stesso posto. Non siete nello stesso giorno.
nives: E lei dov'è?
eufemia(imbarazzato): Io sono rimasta nel fuoco. È asciutto. Non parliamone.
eufemia(spaventato): Ieri ho chiuso nella torre un mago, Radamante. Voleva il castello e il tempo di chi ci abita. Ma il mio sigillo dura soltanto ottocento anni.
nives: Cioè scade da me.
eufemia: Stanotte.
nives: Stanotte ho già l'assemblea di condominio.
bice: Allora giuro di fermarlo, sulla mia spada e sul nome che porto.
tommaso: Giuri spesso?
bice: Ogni volta che serve.
eufemia: Salite nella torre, tutti e tre, ciascuno nel suo tempo. Guardatelo in faccia. Poi tornate a dirmi che cosa vuole.
[!sigillo_sai]
## eufemia.ciao
eufemia: Eccomi. Non vado da nessuna parte.
--
eufemia: Parla piano, che il fuoco si agita.
--
eufemia(contento): Aggiungi un legno, se passi di lì. No? Non importa.
--
eufemia: Dimmi. Ho tempo. Ne ho da tre parti.
## eufemia.regola
> Che cosa passa dal camino?
eufemia: Tutto quello che entra nella cappa, che non è vivo e che non è incantato. Dallo a me e dimmi a chi va: gli finisce in tasca, dovunque sia.
nives: E un seme? È vivo?
eufemia: Un seme dorme. Il camino non sveglia nessuno.
[!regola_sai]
## eufemia.cambia
> Se cambio qualcosa qui, che cosa succede agli altri?
eufemia: Dopo di te, cambia tutto quello che viene dopo. La gente avrà sempre vissuto così, e non ci farà caso.
eufemia: Voi tre invece vi ricorderete com'era. Avete addosso la mia fuliggine.
tommaso: Va via?
eufemia: Con la cenere e il limone. Ma dopo, per favore.
[!ricordi_sai]
## eufemia.goccia
> Perché proprio ottocento anni?
eufemia(imbarazzato): Dovevano essere ottomila. Mi è venuta giù una goccia di vetro sull'ultima parola.
bice: Non potevate rifarlo?
eufemia: C'era dentro un mago che bussava.
## eufemia.legge
> Come si ferma un mago per sempre?
eufemia: Con la forza no. L'ho provata, e guarda dove abito.
eufemia(pensoso): Però c'è la prima legge della magia. Un mago che deve dei soldi non può alzare un dito finché non ha pagato.
nives: È una legge seria.
eufemia: L'hanno scritta i locandieri.
tommaso: E Radamante deve dei soldi a qualcuno?
eufemia(triste): A nessuno. È cattivo, ma paga alla consegna.
nives(pensoso): Allora bisogna trovargli una spesa.
[!legge]
## eufemia.nome
> Lei è mai stata sposata?
eufemia: Col mestiere. Poi lui ha preso un'altra piega.
## chat.bt
> Bice, Tommaso: tutto bene laggiù?
bice: Ho detto alle guardie che parlo con uno nel camino.
tommaso: E loro?
bice: Hanno chiesto se paghi l'affitto.
--
>* Fare due chiacchiere: Bice e Tommaso
tommaso: Ai visitatori racconto che nella sala del trono si tenevano tornei.
bice(sospetto): Al chiuso? Con i cavalli?
tommaso: Piccoli.
bice(arrabbiato): Ma non è vero!
tommaso(imbarazzato): No. Però piace.
--
>* Fare ancora due chiacchiere: Bice e Tommaso
bice: Come si vive senza giurare niente?
tommaso: Si dice «ti faccio sapere».
bice: E poi fai sapere?
tommaso(imbarazzato): Ecco, no.
## chat.bn
> Bice, Nives: ci siete tutte e due?
nives: Tu quante guardie hai?
bice(orgoglioso): Una. Baldo. Ma vale per due.
nives: Io ho un citofono. Non vale neanche per uno.
--
>* Fare due chiacchiere: Bice e Nives
bice: Voi comandate il castello?
nives: No. Io ho le chiavi.
bice: È la stessa cosa.
nives(contento): Dillo tu a quelli del secondo piano.
--
>* Fare ancora due chiacchiere: Bice e Nives
nives: Hai mangiato?
bice: Una scudiera non ha fame prima della vittoria.
nives: Non è una risposta.
bice(imbarazzato): No.
## chat.tn
> Tommaso, Nives: mi sentite?
tommaso: Com'è il futuro? Ci sono le macchine che volano?
nives: Ce n'era una. Parcheggiava sul tetto. Abbiamo fatto una riunione.
--
>* Fare due chiacchiere: Tommaso e Nives
tommaso: Fra cent'anni qualcuno si ricorda delle guide del museo?
nives: C'è una sala Folchi.
tommaso(felice): Davvero?
nives: Ci teniamo i bidoni.
--
>* Fare ancora due chiacchiere: Tommaso e Nives
nives: Lei parla molto.
tommaso: È il mio lavoro.
nives: Adesso non sta lavorando.
tommaso(pensoso): No. È che, quando smetto, di solito la gente se ne va.
nives: Io resto. Ho il turno.
## chiama.storia
> Bice, mi serve una storia vera. Con una femmina che combatte.
bice(sorpreso): Una storia? Io non so raccontare. Le cose le faccio e basta.
tommaso: Benissimo. Che cosa hai fatto martedì?
bice: Ho difeso il ponte dalla capra.
tommaso: Da sola?
bice(orgoglioso): Tutta la notte. Voleva passare a ogni costo. All'alba si è seduta. Mi sono seduta anch'io.
tommaso: E chi ha vinto?
bice: Nessuna delle due è passata.
tommaso(felice): Questa non la tocco. Va bene così com'è.
[!storia]
## eufemia.via
> Vado.
eufemia: E io sto.
--
> A dopo.
eufemia: Portami notizie. Qui dentro arriva solo la cenere.
## passa.bice
>* A Bice, nel 1326
[passa:bice suono:camino]
eufemia: Fatto. Se l'è trovato in tasca e ha già messo la mano sulla spada.
--
>* A Bice, nel 1326
[passa:bice suono:camino]
eufemia: Arrivato. Dice «grazie» e fa un inchino. Glielo riferisco solo io, perché il camino non lo mostra.
--
>* A Bice, nel 1326
[passa:bice suono:camino]
eufemia: Consegnato a Bice.
## passa.tommaso
>* A Tommaso, oggi
[passa:tommaso suono:camino]
eufemia: Arrivato a Tommaso. Sta già spiegando a qualcuno che cos'è.
--
>* A Tommaso, oggi
[passa:tommaso suono:camino]
eufemia: Fatto. Settecento anni in un soffio, e un po' di cenere sulla giacca.
--
>* A Tommaso, oggi
[passa:tommaso suono:camino]
eufemia: Consegnato a Tommaso.
## passa.nives
>* A Nives, nel 2126
[passa:nives suono:camino]
eufemia: Arrivato a Nives. L'ha spolverato prima ancora di guardarlo.
--
>* A Nives, nel 2126
[passa:nives suono:camino]
eufemia: Fatto. Ha detto «firmo io?». Le ho detto di no. Ci è rimasta un po' male.
--
>* A Nives, nel 2126
[passa:nives suono:camino]
eufemia: Consegnato a Nives.
## passa.no
>* Tenerlo ancora un po'
eufemia: Il camino non ha fretta.
## np.spada
eufemia: Troppo lunga. Nella cappa c'è la curva.
bice: Meglio. Senza spada dormo male.
## np.lume
eufemia: Quello è incantato, l'ho acceso io. Nel mio fuoco farebbe un litigio.
bice: Allora lo tengo.
## np.mazza
eufemia: Quella non entra nella cappa neanche a spingere.
bice: Ho spinto. È vero.
## np.libro
eufemia(sospetto): Fermo. Se lo mando io, salta cent'anni in un soffio, e cent'anni di pagine restano bianche.
tommaso: Quindi non serve a niente.
eufemia: Un conto lungo vuole qualcuno che lo tenga giorno per giorno. Qualcuno giovane, e molto preciso.
[!libro_sai]
## np.conto
eufemia: Quello serve a te, stasera. E poi non lo reggo: pesa ottocento anni.
## np.quaderno
eufemia: Quello è appena arrivato a piedi, un giorno alla volta. Non fargli rifare la strada.
## atto2
eufemia(sorpreso): L'avete visto tutti e tre. E allora?
bice: Dice che è un equivoco. Mentiva.
tommaso: Da me è un ometto pallido che si annoia. Però quando parla, le candele si voltano.
nives: Da me ha la barba pettinata. Stasera l'assemblea vota se dargli il castello. Punto sette.
eufemia(spaventato): Qualcuno lo chiamerà signore!
nives: La maggioranza è cinquecentouno millesimi. Contro, per ora, siamo in due: io e la signora Ghini. Centosessanta.
tommaso: E gli altri perché votano per lui?
nives: Ha parlato con tutti, dalle cappe dei camini. Per mesi. A ognuno ha promesso proprio la cosa che gli manca.
bice(pensoso): Se la cosa non mancasse, non avrebbe più niente da promettere.
eufemia(contento): Le cose mancano al tempo di Nives, ma si sono perse prima. E prima ci siete voi.
eufemia: Due lavori, dunque. Restituire quello che si è perso. E trovare il modo di legare un mago per sempre: di quello chiedetemi pure.
[!voti_sai atto:2]
## atto3
radm(orgoglioso): Padrone! Da questa pietra a quella tegola! Sentite come suona diverso il pavimento?
bice: È lo stesso pavimento.
radm: Adesso è MIO. E la prima cosa che fa un padrone è chiudere gli spifferi. Cominciando dal camino della sala.
[suono:spegne]
bice(spaventato): Eufemia!
radm(contento): Gli altri camini li lascio aperti. Quelli mi servono, per fare conversazione.
bice(pensoso): Gli altri.
[!camino_spento atto:3]
## atto3.dopo
dalia: Nives, dalla cappa della cucina si sente una che brontola. È tua?
nives(sorpreso): Che cosa dice?
dalia: «Fatemi posto». E poi: «Fuoco. Tutte e tre le cucine. Ditelo anche a quei due».
nives: È mia.
[!cucine_sai]
## atto4
eufemia(felice): Aria! Che cappa! Che odore di cipolla! Qui sì che si sta bene.
tommaso: Mastra Eufemia! Credevamo di averla persa.
eufemia: Ero fra un camino e l'altro. È come stare in un corridoio, ma verticale.
nives: Bene. Allora: ha firmato, la torre è sua. Adesso deve pagarla.
bice: Nessuno gli ha mai chiesto niente.
nives: Perché nessuno ha segnato niente. Una spesa che non è scritta è un'opinione.
tommaso(pensoso): La contessa tiene un libro dei conti. Il castello lo tiene ancora. Se la torre ci entrasse nel milletrecentoventisei…
nives(contento): …stasera io avrei in mano ottocento anni di arretrati.
eufemia: E lui non potrebbe alzare un dito. Mi piacciono i locandieri.
[!conto_sai atto:4]
## atto5
[atto:5]
sforza: Sono presenti millesimi mille su mille. Punto sette: riapertura della torre e nomina di un signore. Chi è contro alzi la mano.
sforza(sorpreso): Contro… la maggioranza. Il punto è respinto.
[suono:tuono]
radf(arrabbiato): RESPINTO?
nives: È a verbale.
radf: Ottocento anni di buone maniere! E mi si respinge, fra la caldaia e le varie ed eventuali?
radf: Sta bene. Padrone della torre lo sono già. E un padrone qualche cosa può. Vi prendo un minuto. A tutti.
[suono:gelo]
nives(spaventato): Ragionier Sforza? Signora Ersilia? Non si muovono.
radf(contento): Tu ti muovi perché hai addosso la cenere di quella donna. Ma sei sola, e dalla sala non si esce.
nives: Meglio. Così non devo cercarla. Lei ha un conto da pagare.
radf(sospetto): Io? Ho tre obiezioni. Prima: la torre non è mia. Seconda: nessuno mi ha mai invitato a saldare. Terza: in ottocento anni non ho avuto nemmeno un sollecito!
nives: Se gliele tolgo tutte e tre?
radf(orgoglioso): Allora pagherei. Ma non puoi. Le carte che ti servono non sono di questo secolo.
nives(pensoso): No. Quelle no.
[!obiezioni]
## obi.conto
nives: Prima obiezione. Pagina uno: «Io, Radamante, accetto la torre, e quel che mi spetta». Firma. Timbro. Ricciolo.
radf(sorpreso): Quella firma…
nives: È sua?
radf: È la mia firma più bella.
nives: Quindi la torre è sua. Totale in fondo.
[-conto !obi1]
## obi.invito
nives: «La contessa Adelasia invita il signor Radamante a saldare, senza fretta, ma prima di sera». Milletrecentoventisei.
radf(imbarazzato): Non mi è mai arrivato.
nives: C'è scritto dietro, a mano: «Consegnato alla torre. Ha detto: DOPO».
radf(sospetto): Potrei averlo detto.
[-invito !obi2]
## obi.sollecito
nives: Sollecito di pagamento. Duemilaventisei. Lo firma la direttrice del museo.
radf(sospetto): «Gentile signor Radamante, forse le è sfuggito». Sfuggito? A ME?
nives: Settecento anni di arretrati. Dice «cordiali saluti».
radf(spaventato): È il «cordiali» che fa paura.
[-sollecito !obi3]
## obi.fine
radf(arrabbiato): E va bene! Le carte sono in regola! Ma io posso ancora…
radf(sorpreso): Il dito. Non si alza il dito.
nives: Prima legge della magia.
radf(spaventato): Quella dei locandieri?
nives: Quella.
[suono:campanella]
sforza(sorpreso): Dicevo. Punto otto, varie ed eventuali. Perché ho il naso freddo?
nives: C'è il signor Radamante per un arretrato.
sforza(contento): Un ARRETRATO. Si accomodi. Quanto?
nives: Ottocento anni di torre. Riscaldamento, tetto, luce delle scale.
radf: Le scale non le ho mai usate!
sforza: Si pagano lo stesso.
nives(pensoso): Adesso bisogna decidere che cosa farne.
## fin.chiuso
> Torna nella torre. E la luce la paga lui.
nives: Il sigillo si rinnova con la bolletta. Finché non salda, resta dentro.
radf(arrabbiato): E quando finirò di pagare?
sforza: Con gli interessi? Mai.
radf(triste): Mi si lasci almeno la finestra.
nives: La finestra è compresa.
[!f_chiuso]
## fin.rate
> Paga a rate. Lavorando.
radf(sorpreso): Lavorando? Con le mani?
nives: Lei non può fare magie finché non salda. Ma scopare le scale non è magia.
radf(imbarazzato): Una candela, al buio, me l'hanno portata. E un foglio con le caselle, che non finiva mai. Nessuno era obbligato.
nives: No.
radf: Allora prendo la scopa. Ma la prendo con DISPREZZO.
nives: Si comincia dall'ultimo piano.
[!f_rate]
## fin.torta
radf(pensoso): La torta era buona. Lo dico adesso perché resti a verbale.
sforza: A verbale.
## ep.apre
voce: E così andò a finire. Ma un castello ha tre età, e ognuna ebbe la sua sera.
## ep.liuto.si
voce: Folco non lasciò più il liuto sul pozzo. Settecento anni dopo suonava ancora. Folco un po' meno, ma lo ricordavano tutti.
## ep.liuto.no
voce: Il liuto di Folco rimase in vetrina, gonfio come un pane. Leone lo guardava, e cantava senza.
## ep.pace.si
voce: Baldo e Ghina si sposarono in primavera, sulle mura. Il falco portò gli anelli. Quasi fino in fondo.
## ep.pace.no
voce: I Bardi e i Ghini continuarono a non salutarsi, con grande puntualità, per altri cent'anni.
## ep.albero.si
voce: Il cotogno fece frutti ogni autunno. L'anello di ferro nel tronco non se lo spiegò mai nessuno, tranne tre persone.
## ep.albero.no
voce: Nel cortile restò l'aiuola, un po' triste. La capra invece era in ottima salute.
## ep.pepe
voce: Oretta mise il pepe dappertutto. Dopo la seconda settimana, la contessa nominò un assaggiatore.
## ep.museo
voce: Il museo restò aperto altri quarant'anni. Un castello con un credito di sette secoli non è in perdita: è in attesa.
## ep.ersilia
voce: Ersilia tenne il suo libro fino all'ultima riga. Poi ne cominciò un altro, sul condominio. Il condominio si comportò subito meglio.
## ep.tommaso
voce: Tommaso tolse dalla visita i tornei al chiuso. Al loro posto raccontava di una scudiera e di una capra. Era vero, e la gente restava.
## ep.bice
voce: Bice fu armata cavaliere davanti a tutti. Giurò una cosa sola. La mantenne.
## ep.nives
voce: Nives appese in guardiola un ritratto col naso sbagliato. A chi chiedeva rispondeva: «Una di famiglia».
## fine.chiuso
radf: Custode! Qui la lampadina è debole!
nives: È quella che ha pagato.
voce: Fu l'ultima volta che qualcuno, a Pietralta, chiamò la torre «quella del mago». Da allora fu «quella che è indietro con le rate».
[fine:chiuso]
## fine.rate
sforza: Signor Radamante, al terzo piano c'è una macchia.
radf(arrabbiato): Io ho fatto tremare i RE!
sforza: E col mocio come va?
radf(imbarazzato): Migliora.
voce: Alla sera, prima di spegnere, passava dalla guardiola a dire buonanotte. Con disprezzo, si capisce.
[fine:rate]
## cena.entra
eufemia(felice): Un debito che si comincia a pagare fa una luce che non avete idea. Presto, presto! Il camino è aperto!
bice(sorpreso): Aperto come?
eufemia: Come una porta. Per una sera sola. Portate le sedie!
[suono:camino vai:cena]
## cena.festa
nives: Bice?
bice: Nives?
nives(contento): Sei più bassa di come ti sentivo.
bice(orgoglioso): Sono in ginocchio. È un saluto solenne.
nives: Alzati, che si raffredda.
adelasia: Chi siede a capotavola?
sforza: Per millesimi o per età?
adelasia(sorpreso): Finalmente uno che ragiona.
oretta(sospetto): In questa torta c'è il mio pepe.
dalia(orgoglioso): È la tua torta.
oretta(contento): Allora ne voglio ancora.
folco: Suono io?
leone: Suono io?
folco(sorpreso): Quello è il mio liuto.
leone: È il MIO liuto.
folco(felice): Allora suoniamo.
bimba: Tu sei me?
ersilia: Fra cent'anni.
bimba: E il nonno?
ersilia(contento): È in poltrona. Ti saluta.
baldo: Una di voi ha il naso dei Ghini e il berretto dei Bardi.
ghina: Si chiamano nipoti, Baldo.
radf(imbarazzato): È avanzata una sedia. Non che mi interessi.
nives: È la sua. L'ho presa in conto.
tommaso(pensoso): Domani non mi crederà nessuno.
bice: Tu racconta com'è andata. Senza cavalli piccoli.
tommaso(contento): Senza cavalli piccoli.
eufemia: Ottocento anni, e nessuno che abbia portato il limone per la fuliggine.
voce: Mangiarono fino all'ultima candela. Poi ognuno tornò a casa sua, che era sempre la stessa.
[fine:cena]
`;
