// Neve a Roccanera. Formato: vedi motore.js
export default `
= titolo | Neve a Roccanera
= genere | Il delitto
= epoca | Castello di Roccanera, gennaio 1927
= invito | Un castello chiuso dalla neve, sei persone sveglie, una tazza ancora tiepida. E un commissario a riposo che voleva solo un telefono.
= atto1 | Le undici di sera · Una tazza tiepida
= atto2 | Mezzanotte · Il veleno sbagliato
= atto3 | L’una di notte · Tutti in salone
= fine.caso | Caso chiuso | All’alba lo spazzaneve arrivò con due carabinieri intirizziti. Livia Conti salì in carrozza senza voltarsi. La contessa Ginevra fece preparare un tè col limone, lo guardò a lungo, e lo bevve. Celso Marani ritrovò la sua automobile nel fosso, con mezzo metro di neve sul tetto. Sul sedile qualcuno aveva lasciato una coperta, un cestino e un biglietto: «Per il viaggio. Con la gratitudine di una persona viva».
= fine.orme | Orme nella neve | Il nome era quello giusto, ma un nome non basta. «Belle parole, commissario», disse Livia Conti, «e nemmeno una prova». Alle sei, quando arrivarono i carabinieri, la sua stanza era vuota. Dalla porta della cucina partiva una fila di orme piccole, diritte, che scendeva fino alla strada. Lì finivano. Celso Marani le guardò sparire sotto la neve nuova, una per una.
= fine.persona | La persona sbagliata | I carabinieri portarono via la persona che Celso Marani aveva indicato. Il processo durò due giorni: troppi conti non tornavano, e tornò a casa. Un anno dopo la contessa Ginevra morì all’improvviso, dopo la tisana della sera. La segretaria, che le era stata vicina fino all’ultimo, partì per l’America con due bauli. Marani lesse la notizia sul giornale, e per molto tempo non riuscì a bere il tè.

* salone | Il salone
chi: norma?!riuniti raimondo?riuniti contessa?riuniti norma?riuniti serra?riuniti livia?riuniti battista?riuniti
esce: studio cucina camera giardino archivio
* studio | Lo studio del conte
chi: serra?!riuniti
esce: salone
* cucina | La cucina
chi: battista?!riuniti
esce: salone
* archivio | L’archivio
chi: livia?!riuniti
esce: salone
* giardino | Il giardino d’inverno
chi: raimondo?!riuniti
esce: salone
* camera | La camera della contessa
chi: contessa?!riuniti
esce: salone

& milo | Marani | #e8c878
& contessa | La contessa Ginevra | #d8b0d8
g: Ginevra di Roccanera. Sessant’anni, schiena diritta, uno scialle che le mani non smettono di piegare.
& raimondo | Raimondo | #90c0a0
g: Raimondo, il nipote. Smoking perfetto, unghie mangiate. Sorride quando non serve.
& serra | Il dottor Serra | #a8b8d8
g: Il dottor Serra, medico di famiglia. Ha chiuso gli occhi al conte, e poi si è pulito gli occhiali tre volte.
& livia | Livia | #e0a090
g: Livia Conti, segretaria. Occhiali tondi, polsini bianchi, ogni capello al suo posto. Sulla punta dell’indice, un’ombra di viola.
& battista | Battista | #c8c0a8
g: Battista, maggiordomo da trentun anni. Tiene le mani dietro la schiena perché non si veda che tremano.
& norma | Norma | #f0a0b8
g: Norma Vesari, soprano. Anche seduta sembra che aspetti un applauso.

@ salone.pendola | La pendola
g: Una pendola a pesi, alta come un granatiere. Va avanti da centodieci anni senza chiedere niente a nessuno.
[!pendola]
u: La confronto col mio orologio da taschino. Vanno d’accordo al secondo.
[!pendola]
@ salone.orologio | L’orologio elettrico della scala
g: Un orologio elettrico, modernissimo. Il conte l’ha fatto montare a Natale. Sta sopra il primo gradino, e lo vede chiunque sale.
u: Non ha chiave né pesi: solo un filo che entra nel muro. Per sapere se dice il vero, ci vuole un altro orologio.
@ salone.credenza | La credenza
g: Marmo nero. Ci sono due aloni rotondi lasciati da due vassoi, uno a destra e uno a sinistra. Sul marmo, una goccia di miele.
[!aloni]
u: Passo un dito. A destra miele, a sinistra niente. Due vassoi, due persone, due abitudini.
[!aloni]
@ salone.piano | Il pianoforte
g: Un gran coda lucido come un lago. Lo spartito è aperto su una ninnananna.
u: Un do. Accordato. In questa casa le cose funzionano meglio delle persone.
@ salone.poltrona | La poltrona accanto al fuoco | Siediti a pensare
g: Una poltrona di cuoio davanti al camino. Il posto giusto per mettere in fila sei racconti.
u: Mi siedo un momento. No: mi mancano ancora dei pezzi. Prima li ascolto tutti, poi penso.
@ studio.conte | Il conte Aurelio
g: Sembra addormentato sulla sua scrivania. Qualcuno gli ha messo una coperta sulle spalle, come se potesse avere freddo.
u: Chiedo scusa, signor conte. Nel taschino del panciotto c’è una chiave piccola, da cassetto.
[+chiave]
@ studio.tazza | La tazza | Prendi ? !presa_tazza
g: Una tazza di porcellana, quasi vuota. Il fondo è ancora tiepido.
u: L’avvicino al naso. Tè. E limone, molto limone. Sotto il limone, qualcosa di amaro.
[+tazza] [!presa_tazza] [!limone_t]
@ studio.fazzoletti | I fazzoletti sulla scrivania
g: Sei fazzoletti appallottolati, un vasetto di mentolo, un termometro. Il conte aveva un raffreddore da cavallo.
[!raffreddore]
u: Il mentolo mi arriva fino agli occhi. Con un naso così, non si sente nemmeno l’aceto.
[!raffreddore]
@ studio.cassetto | Il cassetto della scrivania | Apri
g: Un cassetto con una serratura d’ottone. L’unico chiuso di tutta la stanza.
u: Chiuso. Le cose chiuse, in una casa così gentile, mi incuriosiscono.
@ studio.finestra | La finestra
g: Neve alta un metro, liscia come un lenzuolo. Nessuna orma: né per entrare, né per uscire. Chi ha fatto questo è ancora in casa.
[!neve]
u: Apro. Il freddo entra come un parente. Fuori, nemmeno il segno di un passero.
[!neve]
@ cucina.lavagnetta | La lavagnetta del servizio | Leggi
g: Gli ordini della sera, in gesso.
u: «Signora contessa: tè al limone. Signor conte: camomilla al miele. Signorina Vesari: niente dopo le nove, per la voce.»
[!ordini]
@ cucina.bollitore | Il bollitore | Versa ? !te+!tecon+!servita
g: Un bollitore di rame che fischia piano, da solo, come chi ha paura.
u: L’acqua è calda e il tè è lì accanto. Preparo una tazza. In una notte così, prima o poi serve a qualcuno.
[+te]
@ cucina.limoni | Il cesto dei limoni | Prendi
g: Limoni di Sorrento. A gennaio, in montagna. I ricchi hanno strane forme di coraggio.
u: Ne taglio uno.
[+limone]
@ cucina.fusibili | Il quadro elettrico
g: Una fila di valvole di porcellana. Una è nuova, bianchissima. Quella vecchia, annerita, è ancora per terra.
[!valvola]
u: La raccolgo e la annuso. Bruciata stasera, e non da sola: qualcuno l’ha allentata.
[!valvola]
@ cucina.scala | La porta della cantina
g: Una scala ripida che scende al buio. Per arrivare in fondo e tornare, al lume di candela, ci vuole un quarto d’ora.
u: Conto i gradini dalla porta: quaranta. Le mie ginocchia dicono che bastano così.
@ archivio.macchina | La macchina da scrivere
g: Una macchina da scrivere nuova. Il nastro è viola. Chi la usa si porta il viola sulle dita.
[!viola]
u: Batto tre lettere. Il nastro lascia viola anche me.
[!viola]
@ archivio.stufa | La stufa | Fruga
g: Una stufetta di ghisa. È spenta, ma dentro la cenere è tutta di carta.
u: Sotto la cenere c’è un angolo di lettera che non ha voluto bruciare.
[+lettera]
@ archivio.scaffali | Gli scaffali
g: Tre secoli di Roccanera, legati con lo spago. L’ultimo scaffale è suo: ogni ricevuta ha un numero, ogni numero una scheda.
u: Tiro fuori una cartella a caso. In ordine. Tutto troppo in ordine.
@ archivio.lampada | La lampada
g: Una lampadina e basta. Qui dentro non ci sono finestre: senza corrente non si vedrebbe la propria mano.
[!senza_finestre]
u: La spengo un momento. Buio totale. La riaccendo prima di inciampare nella storia di famiglia.
[!senza_finestre]
@ giardino.camelia | Il vaso della camelia | Fruga
g: Una camelia bianca, fiorita in piena neve. Intorno al piede la terra è scura e smossa.
u: Terra fresca. Qualcuno ha rinvasato la camelia, o ha seppellito qualcosa. Finché non so che cosa cercare, la lascio in pace.
@ giardino.panchina | La panchina di ghisa
g: Una panchina bianca, con un cuscino a fiori. Il cuscino sta storto.
u: Alzo il cuscino. Quattro cambiali piegate in due, tutte firmate da Raimondo. Tremila lire l’una.
[+cambiali] [!trovate]
@ giardino.vetrata | La vetrata
g: Dietro i vetri il bosco è sparito. Restano la neve e il riflesso di un signore anziano con i baffi. Ah: sono io.
[!neve]
u: Il gelo ci ha disegnato delle felci. Dentro, felci vere. Fuori, felci finte.
@ giardino.canarino | La gabbia del canarino
g: Un canarino giallo che non canta. Ha visto passare qualcuno stanotte, e non lo dirà mai.
u: Gli offro un dito. Mi giudica. Conosco giudici più indulgenti.
@ camera.toeletta | Lo scrittoio
g: Una lettera cominciata: «Caro notaio…». La firma della contessa ha una G con un ricciolo, come una chiocciola.
[!firma]
u: Non leggo la lettera. La firma sì: quella è fatta per essere vista.
[!firma]
@ camera.campanello | Il campanello
g: Un cordone di velluto. In cucina suona una campanella col suo nome.
u: Meglio di no. Battista ha già corso abbastanza, stanotte.
@ camera.ritratto | Il ritratto di nozze
g: Il conte e la contessa, trent’anni fa. Lui guarda il fotografo. Lei guarda lui.
u: Lo raddrizzo. La contessa mi ringrazia con gli occhi.
@ camera.letto | Il letto
g: Lenzuola aperte, nessuno le ha usate. Sul comodino, il posto vuoto di una tazza.
u: Non si toccano i letti altrui. È una regola della polizia, e anche di mia madre.

$ orologio | Il mio orologio da taschino
i: Me l’hanno regalato i colleghi, quando ho smesso. Perde un minuto ogni dieci anni. Come me.
o: Non è questione di minuti. // Lo rimetto nel taschino: qui il tempo non c’entra.
$ lente | La lente
i: Una lente da orologiaio. Vede le cose piccole, e le cose piccole parlano volentieri.
o: Guardo da vicino. Bello, ma innocente. // Con la lente è solo più grande.
$ tazza | La tazza del delitto
i: Porcellana di Sèvres. Fondo di tè, molto limone, e sotto un amaro che non è limone.
o: Questa tazza la voglio tenere lontana da tutto e da tutti. // No. È una prova, non un servizio da tè.
$ te | Una tazza di tè
i: Tè nero, bollente. Manca qualcosa, ma dipende da chi lo beve.
o: Il tè si offre alle persone. // Se lo verso lì, Battista mi toglie il saluto.
$ limone | Una fetta di limone
i: Una fetta sottile. Da sola fa solo venire l’acquolina.
o: Limone? Lì no. // Ha bisogno di una tazza, il limone.
$ tecon | Il tè col limone
i: Tè col limone, come lo scrivono sulla lavagnetta per la signora contessa.
o: Si raffredda. Meglio portarlo a chi lo beve così. // No: è pronto, e ha già un indirizzo.
$ chiave | La chiave del conte
i: Una chiave da cassetto. Il conte la portava addosso anche col mal di testa.
o: Troppo piccola per quella serratura, se fosse una serratura. // Questa chiave apre un cassetto.
$ registro | Il registro degli assegni
i: Undici assegni in otto mesi, tutti alla ditta «Fornari e Figli». Quarantamila lire. La firma è della contessa, ma la G è diritta come un palo.
o: Le cifre parlano solo a chi le ha scritte, o a chi le ha pagate. // Lo tengo sotto il braccio.
$ lettera | Un angolo di lettera
i: Carta spessa, bruciata per tre quarti. Si legge: «…domani mattina mi spiegherà questi assegni. G.» Più su c’è un nome, ma è troppo annerito.
o: È carta bruciata: se la strofino, sparisce. // Meglio mostrarla a qualcuno che la conosca.
$ fiala | Una fiala vuota
i: Vetro marrone, etichetta «Digitale». Dieci gocce aiutano un cuore, cento lo fermano. Sul vetro c’è un’impronta viola.
o: Vuota, per fortuna. E per disgrazia. // La avvolgo nel fazzoletto: c’è un’impronta sopra.
$ cambiali | Le cambiali di Raimondo
i: Quattro cambiali da tremila lire. Debiti di gioco. In un angolo c’è il timbro del conte: le aveva comprate lui.
o: Non sono cose da sventolare. // Queste interessano a una persona sola.

% neve | Intorno al castello la neve è intatta. Nessuno è entrato e nessuno è uscito.
% buio | La corrente è mancata dalle 22.05 alle 22.20. Battista ha guardato la pendola.
% pendola | La pendola del salone va a pesi: segna l’ora giusta.
% raffreddore | Il conte aveva un forte raffreddore. Non sentiva né odori né sapori.
% limone_t | Nella tazza del conte c’era tè al limone, con qualcosa di amaro.
% ordini | La contessa beve tè al limone. Il conte beveva camomilla al miele.
% scambio | Al buio i vassoi si sono scambiati: il conte ha bevuto dalla tazza della contessa. Il veleno era per lei.
% orologio_f | L’orologio elettrico della scala è indietro di un quarto d’ora: si è fermato durante il buio.
% passi | Norma, al buio, ha sentito dei passi dal divano verso lo studio. Tacchi da uomo.
% ladro | Raimondo, al buio, è entrato nello studio a riprendersi le cambiali. Il conte era ancora vivo.
% fiala_manca | Dalla borsa del dottore manca una fiala di digitale. Livia era andata da lui per il mal di testa.
% impronta | La fiala era sepolta sotto la camelia. Sul vetro c’è un’impronta viola.
% assegni | Undici assegni per quarantamila lire. La contessa non li ha mai firmati.
% destino | La lettera bruciata comincia con «Cara Livia». La contessa voleva spiegazioni sugli assegni.
% alibi | Due racconti non reggono. Raimondo si è alzato dal divano. Livia non può aver letto l’ora sull’orologio della scala.

? tazza | inizio | presa_tazza | Che cosa ha bevuto il conte? | L’ultima cosa che ha toccato è ancora sulla scrivania. | Una tazza ha un odore. | Nello studio, prendi la tazza.
? strana | limone_t | scambio | Era davvero la sua tazza? | Ognuno, in questa casa, beve sempre la stessa cosa. | La lavagnetta in cucina dice che cosa. Battista li ha portati di persona. | Mostra la tazza a Battista.
? contessa | scambio | nemici | Chi voleva fare del male alla contessa? | Lei lo sa, forse, ma trema troppo per parlare. | Una cosa calda, fatta come piace a lei. | In cucina versa il tè, uniscici una fetta di limone e portalo alla contessa.
? soldi | nemici | assegni | Che cosa sono questi assegni? | Il conte teneva i conti sotto chiave. | La chiave ce l’ha ancora addosso. | Prendi la chiave dal panciotto del conte, apri il cassetto e mostra il registro alla contessa.
? veleno | limone_t | fiala | Da dove viene il veleno? | In casa c’è una borsa piena di medicine. | Chiedi al dottore che cosa gli manca. Poi cerca un posto dove si nasconde qualcosa di piccolo. | Dopo aver parlato con Serra, fruga nel vaso della camelia.
? ora | buio | orologio_f | Tutti gli orologi dicono la stessa ora? | Uno va a pesi, uno va a corrente. | Confronta quello della scala con uno di cui ti fidi. | Usa il tuo orologio da taschino sull’orologio della scala.
? passi | buio | passi | Chi si è mosso al buio? | Al buio si sente meglio che alla luce. | Una persona, in salone, ha un orecchio da teatro. | Chiedi a Norma che cosa ha sentito. Poi alza il cuscino in giardino.
? racconti | orologio_f+passi+neve | alibi | Chi mente? | Quando i racconti ci sono tutti, si mettono in fila. | Serve un posto comodo per pensare. | Parla con tutti e sei, poi siediti nella poltrona del salone.
? nome | alibi | riuniti | E adesso? | Un’accusa si fa davanti a tutti. | Battista sa come riunire una famiglia. | Chiedi a Battista di chiamare tutti in salone.

~ contessa
orologio: Che ore sono? No, non me lo dica. È tardi comunque.
lente: Il mio primo marito collezionava farfalle con una lente così. Per questo l’ho lasciato.
tazza(paura): Quella tazza… è la mia. Ha una crepa sul manico, vede? È la mia.
te: Senza limone? Lei è molto gentile, commissario. Ma no, grazie.
limone: Una fetta di limone, così, da sola? / Mi manca il resto. / Allora lo cerchi.
chiave: È la chiave di Aurelio. Non se ne separava mai, nemmeno al mare.
fiala(paura): La porti via, la prego.
cambiali: Lo sapevo. Aurelio le aveva comprate per strapparle davanti a lui, il giorno del suo compleanno.
resto: Mi perdoni. Stasera capisco le cose con un po’ di ritardo. // Lo mostri a Battista: lui sa sempre dove vanno le cose. // Non so che dirle, commissario.
~ raimondo
orologio: Bello. Quanto vale? / Trent’anni di servizio. / Allora niente.
tazza(paura): La tenga lontana. Io bevo solo cose col ghiaccio.
te|tecon: A quest’ora? Ha mica del cognac?
lente: Mi guarda da vicino? Ho dormito poco, si vede.
registro: Assegni? Io firmo solo cambiali. (Se ne pente subito.)
lettera: Non è la mia calligrafia. Io, quando brucio qualcosa, lo brucio tutto.
fiala: Una medicina? Sono sano. È l’unica cosa che ho ereditato finora.
resto: Non è mio. Di mio, qui, non c’è niente. // Lo chieda alla segretaria: lei ha una scheda per tutto. // Molto interessante. Posso andare?
~ serra
tazza: Posso? Tè, limone… e digitale. Tanta. Non serve un laboratorio, purtroppo.
fiala(sorpreso): È lei! La mia digitale. Vuota. Dove l’ha trovata? / Sotto una camelia. / Povera camelia.
chiave: Era nel panciotto. L’ho sentita, quando ho ascoltato il cuore.
registro: Di conti capisco poco. I miei pazienti mi pagano in galline.
te|tecon: Grazie. Lo berrei, ma stanotte preferisco vedere chi lo prepara.
lente(sorride): Lei fa il mio mestiere, commissario. Solo che i suoi pazienti sono tutti morti.
resto: Non è materia medica. // Lo tenga da parte. Il tempo fa bene anche alle prove. // Se vuole un parere: non lo so.
~ livia
orologio: Le undici e dodici. Lei è un uomo puntuale, commissario. Lo sono anch’io.
tazza: Porcellana di Sèvres, dodici pezzi, inventario numero quaranta. / Undici, adesso. / Undici.
registro(sospetto): Dove l’ha preso? / In un cassetto. / Allora saprà già che è tutto in ordine. Lo tengo io.
lettera(sospetto): In quella stufa brucio la carta vecchia ogni sera. È nel regolamento.
fiala: Non so che cosa sia. / È vuota. / Allora non serve più.
lente: Se cerca polvere, non ne troverà.
te|tecon: No, grazie. Mentre lavoro non bevo.
cambiali: Le quattro cambiali del signor Raimondo. Mancavano dallo schedario. Grazie.
chiave: È del signor conte. Va restituita. Con ricevuta.
resto: Non risulta in inventario. // Lo lasci sul tavolo, lo metterò in ordine. // Mi dispiace, ho molto da fare.
~ battista
orologio(sorride): Un bell’orologio, signore. Noi del servizio li giudichiamo dal rumore.
lente: Se mi consente, signore, l’argenteria va guardata da lontano.
te: Lo ha fatto da solo, signore? / Sì. / Si vede, signore.
limone: Li scelgo io, uno per uno. La signora se ne accorge.
tecon: Per la signora? Porti anche un cucchiaino. Lo gira sempre tre volte.
chiave: La chiave del signor conte. Non credevo di vederla mai in mano ad altri.
fiala: Nella mia cucina non entra niente che non conosca, signore. Quella no.
cambiali: Il signor Raimondo gioca, signore. Il guaio è che gioca male.
registro: I conti li tiene la signorina Conti. Io tengo solo il conto delle bottiglie.
resto: Se posso permettermi, signore: no. // Lo spolvero e glielo rendo, signore? // Non appartiene al servizio, signore.
~ norma
orologio: In teatro non si guarda mai l’orologio. Porta male.
lente: Da vicino no, commissario. Dalla terza fila in poi.
tazza(paura): No! E pensare che gliel’ho vista portare via, tutta fumante.
te|tecon: Dopo le nove, niente. La voce è un cane da guardia: sente tutto.
cambiali: Raimondo? Povero ragazzo. Perde anche quando gioca da solo.
fiala: Nel terzo atto della «Regina del lago» ne bevo una così ogni sera. Ma è sciroppo.
registro: Numeri. Mi viene freddo.
resto: Non fa scena, mi creda. // Un oggetto così non canta. // Lo dia a Livia: lei cataloga anche i sospiri.

## inizio
_: Neve da tre giorni. Alle dieci e mezzo di sera un’automobile finisce in un fosso, sotto il castello di Roccanera. Ne esce un signore coi baffi, di pessimo umore.
_: Alle undici meno dieci il signore bussa. Vuole un telefono. Trova sei persone che non si guardano.
battista(paura): Il telefono non funziona, signore. I fili sono giù. E noi avremmo… avremmo un morto.
milo(sorpreso): Un morto?
serra: Il conte Aurelio. Mezz’ora fa, nel suo studio. Io sono il medico. E non è stato il cuore. Non da solo.
contessa(triste): Lei chi è?
milo: Celso Marani. Commissario di polizia. A riposo, fino a stasera.
livia(calmo): Allora ci dirà lei che cosa bisogna fare. Io ho già preparato una lista dei presenti.
milo(pensoso): Una lista. In mezz’ora. Molto bene. Nessuno esca dal castello.
raimondo: E dove vuole che andiamo? C’è un metro di neve.
milo: Appunto. Nessuno esce, e nessuno è entrato. Torni ognuno al suo posto. Verrò io a trovarvi, uno alla volta.
[+orologio] [+lente] [!inizio]

## contessa.ciao
contessa(triste): Si sieda, commissario. Scusi il disordine. Aurelio diceva che il disordine è la prova che si è vivi.
--
contessa: Mi dica.
## contessa.ciao@2 ? riuniti # solo
contessa: Sono pronta. Dica quel che deve dire.
## contessa.racconto
> Che cosa ha fatto stasera, dalle dieci in poi?
contessa: Alle dieci ero in salone, nella mia poltrona. Battista ha posato i vassoi sulla credenza. Poi è andata via la luce.
contessa: Sono rimasta lì. Norma ha continuato a suonare, al buio, per non farci paura.
contessa(dubbio): Quando la luce è tornata, Battista mi ha portato una tazza. Era camomilla. Non ho detto niente: con quello che costa la servitù, si beve quel che arriva.
milo(pensoso): Camomilla. A lei.
[!r_contessa]
## contessa.nemici ? servita
> Chi può volerle male, signora?
contessa(sorpreso): A me? Ma è morto Aurelio.
milo: È morto dalla sua tazza. Il veleno era per lei.
contessa(paura): Oh.
_: Gira il cucchiaino. Tre volte. Le mani adesso sono ferme.
contessa: Ieri ho scritto un biglietto. In banca mi hanno parlato di certi assegni con la mia firma. Io non firmo assegni da un anno. Aurelio tiene tutto chiuso nel cassetto.
milo: E a chi l’ha scritto, il biglietto?
contessa: Mi perdoni… prima ne vorrei essere sicura. Trovi gli assegni, commissario. Non accuso nessuno per un dubbio.
[!nemici]
## contessa.aurelio
> Che tipo era suo marito?
contessa(sorride): Rumoroso. Generoso. Convinto che l’elettricità avrebbe risolto tutto. A Natale ha fatto mettere un orologio elettrico sulla scala, e ogni sera lo salutava.
contessa(triste): Con quel raffreddore non sentiva più nemmeno il profumo delle mie rose. E rideva.
[!raffreddore]
## contessa.livia ? nemici
> Si fida della sua segretaria?
contessa: Di Livia? È qui da due anni. Non ha mai sbagliato una virgola.
contessa(dubbio): Io, invece, ne sbaglio parecchie. Forse per questo non siamo mai diventate amiche.
## con.tecon.contessa
_: Il vapore sale piano. Lei chiude gli occhi.
contessa(sorpreso): Col limone. Come faceva a saperlo?
milo: Sta scritto in cucina. Per lei il limone, per il conte il miele. Sempre?
contessa: Da trent’anni. Aurelio diceva che il limone è un frutto offeso.
contessa(calmo): Grazie. Adesso posso rispondere, se mi fa una domanda alla volta.
[-tecon] [!servita] [!ordini]
## con.registro.contessa
contessa(sorpreso): Fornari e Figli? Non conosco nessun Fornari. E questa non è la mia firma. Guardi la G: la mia ha un ricciolo.
milo: Quarantamila lire. Chi compila gli assegni, in questa casa?
contessa(triste): Li prepara Livia. Io firmo. O almeno, così credevo.
[!assegni]
## con.lettera.contessa
contessa(paura): È il mio biglietto. Quello di ieri. Chi l’ha bruciato?
milo: A chi era diretto?
contessa: C’è scritto in cima, commissario. Se riesce a leggerlo, non sarò io ad averlo detto.
[!mio_biglietto]

## raimondo.ciao
raimondo(sorride): Commissario! Una sigaretta? No? Fa bene. Io ne ho fumate undici.
--
raimondo: Ancora io? Che onore.
## raimondo.ciao@2 ? riuniti # solo
raimondo(paura): Guardi che io non ho fatto niente. Niente di grave.
## raimondo.racconto
> Dov’era quando è mancata la luce?
raimondo: In salone, sul divano. E ci sono rimasto. Dal primo minuto all’ultimo. Mai mosso.
milo: Mai?
raimondo(sospetto): Mai. Al buio inciampo.
[!r_raimondo]
## raimondo.eredita
> Adesso il castello sarà suo.
raimondo(ride): Della zia, commissario. Tutto alla zia. A me vanno i fucili da caccia, e io ho paura del rumore.
raimondo(triste): Lo zio mi sgridava ogni domenica. Domenica prossima non mi sgriderà nessuno. È strano come mi dispiace.
## raimondo.passi ? passi+!ladro
> Qualcuno si è alzato dal divano, al buio. Tacchi da uomo.
raimondo(paura): Sarà stato… il castello. Scricchiola.
milo(pensoso): Un castello coi tacchi. Ci penserò.
## con.cambiali.raimondo
raimondo(paura): Ah. Il cuscino.
milo: Le ha prese stasera, al buio, nello studio di suo zio.
raimondo(triste): Lo zio dormicchiava sulla poltrona. Tossiva. Ho preso le cambiali dal vassoio della posta e sono scappato. Era vivo, glielo giuro. Russava.
milo: E la tazza?
raimondo: Non c’era ancora nessuna tazza. Battista è arrivato quando è tornata la luce.
[!ladro]
## raimondo.livia
> Che cosa pensa della signorina Conti?
raimondo(furbo): Che un giorno governerà un ministero. L’altra sera l’ho vista copiare la firma della zia su un tovagliolo. «Per allenarmi alla bella calligrafia», ha detto.
milo(dubbio): E lei che cosa ha risposto?
raimondo: Che veniva benissimo.

## serra.ciao
serra: Commissario. Resto qui con lui. Mi sembra brutto lasciarlo solo.
--
serra: Eccomi.
## serra.ciao@2 ? riuniti # solo
serra: Se si sente male qualcuno, sono qui. Stavolta arrivo in tempo.
## serra.causa ? !causa
> Di che cosa è morto?
serra: Digitale. Poche gocce curano il cuore, molte lo fermano. È amara, ma con abbastanza limone può passare. E lui, col naso chiuso, non avrebbe sentito nemmeno il petrolio.
milo: Limone, ha detto.
serra: La tazza è ancora lì. La annusi, se vuole.
[!causa] [!raffreddore]
## serra.racconto
> E lei, dottore, dov’era?
serra: In camera mia dalle nove e mezzo. Leggevo. Quando è mancata la luce ho acceso una candela e ho finito il capitolo.
serra: Mi hanno chiamato alle dieci e mezzo. Era già tardi.
[!r_serra]
## serra.borsa ? causa
> Lei tiene digitale nella borsa?
serra(triste): Una fiala, sempre. Ho guardato appena ho capito. Non c’è più.
milo: Chi è entrato in camera sua, oggi?
serra: Battista, per il fuoco. Raimondo, per chiedermi un prestito. E la signorina Conti, verso le sei, per il mal di testa. Le ho dato una polverina. Sono andato a prendere l’acqua, e la borsa era aperta.
[!fiala_manca]

## livia.ciao
livia(calmo): Commissario. Le ho preparato la lista dei presenti in tre copie.
--
livia: Prego. Ho ancora due minuti.
## livia.ciao@2 ? riuniti # solo
livia(calmo): Ho portato il taccuino. Qualcuno dovrà pur prendere nota.
## livia.racconto
> Dov’era lei, tra le dieci e le dieci e mezzo?
livia: Qui, al lavoro. Sono salita dal salone alle dieci e un quarto precise. Ho guardato l’orologio della scala.
milo: Quello elettrico?
livia: L’unico che si legge dai gradini. Le dieci e un quarto. Poi ho scritto a macchina fino alle grida.
milo(pensoso): Precisa come sempre.
livia: È il mio mestiere.
[!r_livia]
## livia.buio
> E quando è mancata la corrente?
livia(dubbio): La corrente? Sì. Un fastidio breve. Ho aspettato.
milo: Al buio, in una stanza senza finestre.
livia: Non ho paura del buio, commissario. Ho paura del disordine.
[!senza_finestre]
## livia.assegni ? registro|assegni
> Conosce la ditta Fornari e Figli?
livia(calmo): Riparazioni del tetto. C’è la scheda.
milo: Il tetto perde.
livia(sospetto): Infatti stiamo ancora pagando.
## livia.contessa
> Che rapporti ha con la contessa?
livia: Ottimi. La signora firma, io preparo. Non legge mai quello che firma. Gliel’ho detto molte volte.
milo: Che non dovrebbe fidarsi così?
livia: Che è una perdita di tempo leggere.

## battista.ciao
battista: Signore. Posso offrirle qualcosa? Scusi. Forse stasera è meglio di no.
--
battista: Signore.
## battista.ciao@2 ? riuniti # solo
battista: Sono tutti qui, signore. Quando vuole.
## battista.racconto
> Mi racconti la serata. Con gli orari.
battista: Alle dieci in punto, dalla pendola, ho portato in salone due vassoi. Li ho posati sulla credenza. Alle dieci e cinque è mancata la corrente.
battista: Sono sceso in cantina a cercare una valvola. Alle dieci e venti ho riportato la luce. Un quarto d’ora giusto: l’ho visto sulla pendola.
battista(triste): Poi ho servito. Un vassoio alla signora, uno al signor conte, nello studio. Alle dieci e mezzo la signorina Vesari ha gridato.
[!r_battista] [!buio]
## battista.vassoi ? r_battista+!scambio
> I due vassoi: come li distingueva?
battista: Dal posto, signore. A sinistra la signora, a destra il signor conte. Sempre così, da trentun anni.
milo: E al ritorno dalla cantina erano ancora ai loro posti?
battista(dubbio): Io… al buio ho urtato la credenza, scendendo. Li ho risistemati a tastoni.
## con.tazza.battista
battista(sorpreso): Dove l’ha trovata, signore?
milo: Sulla scrivania del conte.
battista(paura): Non è possibile. Questa ha la crepa sul manico. È la tazza della signora. Al buio ho urtato la credenza… li ho scambiati io.
battista(triste): Ho dato al signor conte la tazza della signora. E lui non se n’è accorto.
milo: Con quel raffreddore non poteva. Battista, si sieda. Lei non ha avvelenato nessuno. Ma il veleno non era per il conte.
battista(paura): Era per la signora.
[!scambio] [!ordini] [atto:2]
## battista.riunione ? r_contessa+r_raimondo+r_serra+r_livia+r_battista+r_norma+presa_tazza # resta fine
> Battista, riunisca tutti in salone.
battista: Tutti, signore? Allora lei sa.
milo(dubbio): Lo so davvero?
[menu:certo]
## certo.si # fine
> Sì. Ho un nome da fare.
battista(deciso): Suono il gong, signore.
[!riuniti] [pausa] [vai:salone]
_: Uno alla volta scendono tutti. Il fuoco è alto. Nessuno sceglie la poltrona del conte.
milo: Signori, uno di voi stasera ha ucciso un uomo che non voleva uccidere.
[prova:accusa]
## certo.no # resta fine
> No. Mi manca ancora qualcosa.
battista: Allora aspetto, signore. Aspettare lo so fare.

## norma.ciao
norma(triste): L’ho trovato io, sa? In scena ho visto morire sette tenori. Non serve a niente.
--
norma: Mi chieda pure. A teatro mi facevano sempre le stesse domande.
## norma.ciao@2 ? riuniti # solo
norma: Che silenzio. Un silenzio così, a teatro, costa un anno di prove.
## norma.racconto
> Dov’era quando è mancata la luce?
norma: Al pianoforte. Ho continuato a suonare: le mani la strada la sanno. Una ninnananna, tre volte.
norma: Alle dieci e mezzo sono andata a dare la buonanotte ad Aurelio. E ho gridato. Un si bemolle, credo.
[!r_norma]
## norma.passi ? r_norma
> Al buio ha sentito qualcosa?
norma(pensoso): Passi. Tacchi da uomo, dal divano verso lo studio, e poi indietro. Uno che cammina in punta di piedi con le scarpe nuove.
milo: Uno solo?
norma: Uno coi tacchi. E poi, più tardi, un fruscio vicino alla credenza. Come una gonna. O una tenda. Al buio non giurerei.
[!passi]
## norma.voce ? r_norma
> Perché suonava una ninnananna?
norma(sorride): La chiede sempre Ginevra. Dice che da bambina aveva paura del buio.
norma(triste): Stasera al buio c’era davvero qualcosa di cui avere paura. E noi, a cantare.

## con.orologio.salone.orologio
Il mio dice la verità. Quello della scala è indietro di un quarto d’ora esatto.
Certo: senza corrente si ferma. È rimasto fermo per tutto il buio, dalle dieci e cinque alle dieci e venti.
milo(pensoso): In quel quarto d’ora chi avesse guardato quell’orologio avrebbe letto sempre la stessa cosa: le dieci e cinque. Se avesse potuto leggerla.
[!orologio_f]
## con.orologio.salone.pendola
Vanno d’accordo al secondo. La pendola ha i pesi: del buio non si è nemmeno accorta.
[!pendola]
## unisci.te.limone
Una fetta di limone nel tè. Così lo beve la signora contessa.
[-te] [-limone] [+tecon]
## unisci.lente.lettera
Piego la carta verso la luce. Sotto il nero, la penna ha lasciato un solco. «Cara Livia…»
milo(deciso): «Cara Livia, domani mattina mi spiegherà questi assegni.» E domani mattina doveva non arrivare mai.
[!destino]
## unisci.lente.fiala
Un polpastrello piccolo, viola. Il viola di un nastro da macchina da scrivere.
[!impronta]
## unisci.lente.registro
La G di questa firma è diritta e lenta. È stata disegnata, non scritta.
[!firma_f]
## unisci.lente.tazza
Una crepa sottile sul manico. Vecchia. Una tazza così chi la usa la riconosce al tatto.
## con.lente.salone.credenza
Una goccia di tè, poi una di miele, trascinate. Qualcuno ha spostato i vassoi in fretta, senza vederli.
[!aloni]
## con.lente.studio.finestra
Nemmeno la traccia di un gatto. Il castello è un barattolo chiuso.
[!neve]
## con.chiave.studio.cassetto ? !aperto
La chiave gira senza rumore. Dentro c’è un registro degli assegni, e un biglietto del conte: «Chiedere a Ginevra chi è questo Fornari».
[!aperto] [-chiave] [+registro]
## usa.studio.cassetto@2 ? aperto
Dentro restano una pipa, due francobolli e una caramella alla menta. Le ultime cose di un uomo sono sempre piccole.
## usa.studio.conte@2 ? chiave|aperto
Lo lascio in pace. Quello che poteva dirmi, me l’ha detto.
## usa.giardino.camelia@2 ? fiala_manca+!fiala
Scavo con due dita. Sotto le radici c’è un vetro freddo. Una fiala vuota: «Digitale».
milo(pensoso): Sul vetro c’è una macchia viola. Un dito, direi. Quella camelia non aveva sete.
[+fiala] [!impronta]
## usa.giardino.camelia@3 ? fiala
Rimetto la terra a posto. La camelia non ha colpa.
## usa.giardino.panchina@2 ? trovate
Sotto il cuscino non c’è altro. Un fiammifero, e una briciola.
## usa.archivio.stufa@2 ? lettera
Solo cenere, ormai. Il resto di quella lettera se l’è mangiato il fuoco.
## usa.cucina.limoni@2 ? limone|tecon|servita
Di limoni ne ho abbastanza. In questa storia sono già troppi.
## usa.salone.poltrona@2 ? r_contessa+r_raimondo+r_serra+r_livia+r_battista+r_norma+passi+buio+orologio_f+neve+!alibi
Mi siedo. Chiudo gli occhi. Sei voci, e tre fatti che non hanno paura di nessuno.
[prova:alibi]
## usa.salone.poltrona@3 ? alibi
Ho già pensato. Adesso tocca parlare.
## prova.alibi.si
milo(deciso): Raimondo si è alzato: i passi venivano dal suo divano. E Livia non può aver letto le dieci e un quarto. A quell’ora l’orologio della scala era fermo sulle dieci e cinque. E al buio.
[!alibi] [atto:3]
milo: Manca solo un gong. Battista avrà un gong.
## prova.alibi.no
milo(dubbio): No, così non torna. Un racconto regge, o c’è un fatto che lo smonta. Ricominciamo con calma.
## prova.alibi.oltre
milo(pensoso): Lascio stare i volti e tengo solo le ore. Il divano di Raimondo aveva i tacchi. E Livia ha letto l’ora su un orologio fermo, al buio.
[!alibi] [atto:3]

## prova.accusa.si
milo: Il veleno era nella tazza della contessa. Battista, al buio, ha scambiato i vassoi. E il conte, col raffreddore, ha bevuto senza sentire niente.
norma(paura): Allora era per Ginevra…
milo: Sì. Ginevra aveva scoperto undici assegni falsi, e lo aveva scritto a una persona sola. Livia Conti.
livia(calmo): Io alle dieci e un quarto salivo la scala. Gliel’ho detto.
milo(deciso): Me l’ha detto. Ha letto l’ora su un orologio elettrico, mentre in tutto il castello mancava la corrente. Quell’orologio era fermo, signorina. Lei non l’ha guardato: l’ha immaginato.
_: Per la prima volta, un capello di Livia Conti non è al suo posto.
livia(offeso): Due anni a mettere in ordine la vita degli altri. Lei non sa quanto costa vivere in ordine, commissario. Quarantamila lire sono anche poche.
contessa(triste): Me lo poteva chiedere, Livia. Glieli avrei dati.
[pausa] [fine:caso]
## prova.accusa.si@2 ? !assegni|!orologio_f
milo(deciso): È stata lei, signorina Conti. Il veleno era per la contessa, e il motivo sono gli assegni.
livia(calmo): Quali assegni, commissario? Li ha mostrati alla signora? Ha controllato quell’orologio? No. Lei indovina.
milo(dubbio): Indovino bene.
livia: Forse. Ma un giudice non prende nota di quello che si indovina.
[pausa] [fine:orme]
## prova.accusa.deboli
milo(deciso): È stata lei, signorina Conti.
livia(calmo): E perché mai? Lei dice una cosa, poi ne dice un’altra. Ho preso nota di tutte e due.
_: Gli altri si guardano. Il dottore abbassa gli occhi. Il nome è giusto, ma i pezzi non si toccano.
serra(dubbio): Commissario… senza una prova, domattina i carabinieri la lasceranno andare.
[pausa] [fine:orme]
## prova.accusa.no
_: Il nome cade nel silenzio. Chi l’ha sentito si alza in piedi, bianco come la neve.
norma(sorpreso): Non è possibile…
livia(calmo): Io lo scrivo, commissario. Con l’ora esatta.
_: Nessuno protesta abbastanza forte. Fuori, ricomincia a nevicare.
[pausa] [fine:persona]
`;
