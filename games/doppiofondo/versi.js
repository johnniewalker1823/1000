// I versi: ogni gioco ha un titolo (il soggetto che si vede) e, per ogni parola della soluzione, versi che si leggono in due modi.
// tipo|difficoltà|TITOLO poi, per ogni parola: parola|tema|verso / verso|perché. In coda, solo aggiunte: chi ha già giocato ricorda le chiavi, fatte con tipo e parole.
export const TESTO = `
indovinello|1|VECCHIA ATTRICE
candela|una cosa di casa|Un tempo fu la luce della sala: / adesso, lacrimando, si consuma.|La luce che faceva era vera, di fiamma. Le lacrime sono la cera che cola, e bruciando si consuma davvero.

indovinello|2|COLLEGA CHIUSO
ombrello|una cosa che si porta con sé|S’apre soltanto quando il cielo è nero, / e all’ingresso lo lasciano in un canto.|Non apre l’animo: si apre lui, quando piove. E in casa si lascia gocciolare in un canto, cioè in un angolo.

indovinello|2|LA SEGRETARIA PAZIENTE
scala|una cosa di casa|Gradino per gradino è andata su, / e chi vuol stare in alto la calpesta.|I gradini non sono quelli della carriera: sono i suoi. E chi vuole salire ci mette sopra i piedi.

indovinello|2|DUE SORELLE
forbici|un attrezzo|Legate, e per la vite, e sempre pronte / a darci un taglio, appena stanno accanto.|«Per la vite», non «per la vita»: è la vite di metallo che tiene insieme le due lame. Quando le lame si accostano, il taglio lo danno sul serio.

indovinello|1|IL CAPUFFICIO
orologio|una cosa di casa|Conta i minuti, e batte, e segna tutto: / ma si ferma, se nessuno lo carica.|Non batte i pugni: batte le ore. E si carica con la chiavetta, non di lavoro.

indovinello|1|DAL FISIOTERAPISTA
libro|una cosa che si tiene in mano|Ha il dorso curvo, porta la fascetta, / e quando si apre ne ha da raccontare.|Il dorso è quello della copertina, la fascetta è la striscia di carta dell’editore. E quando si apre, racconta davvero.

indovinello|3|DITTA IN CATTIVE ACQUE
chitarra|uno strumento|C’è un buco nella cassa, e per l’accordo / bisognerà tirare un po’ la corda.|La cassa non è quella dei soldi, è quella di legno che fa risuonare le note. E l’accordo riesce se le corde sono tese bene.

indovinello|2|UN TIPO DELICATO
uovo|una cosa da mangiare|Basta un colpetto, e mostra il cuore d’oro; / sotto le botte, invece, si fa neve.|Il colpetto rompe il guscio e dentro c’è il tuorlo, giallo oro. A furia di sbatterlo, l’albume monta a neve.

indovinello|1|AMICA UMORALE
luna|sta in cielo|A volte è piena, a volte sta a metà; / ma che abbia un lato oscuro è cosa certa.|Piena e mezza sono le sue fasi. Il lato oscuro è la faccia che dalla Terra non si vede.

indovinello|1|VECCHIO LUPO DI MARE
sale|una cosa da mangiare|Viene dal mare, e a tavola è gradito; / ma, quando esagera, fa venir sete.|Dal mare lo ricavano le saline. In tavola ci vuole, ma se è troppo si beve tutta la notte.

indovinello|1|AMICO SINCERO
specchio|una cosa di casa|Riflette molto, e dice ciò che vede; / ma chi lo rompe paga per sette anni.|Riflette la luce, non i pensieri. E i sette anni sono quelli di sfortuna che si dicono a chi lo manda in pezzi.

indovinello|2|LA PROPOSTA DELLA CAPITANA
ancora|una cosa di mare|Quando è gettata a mare, tocca il fondo; / ed è così che tiene tutti fermi.|Toccare il fondo, per lei, è il mestiere: è lì che fa presa, e la nave non si muove più.

indovinello|2|IL PUGILE SUONATO
chiodo|un attrezzo|Più colpi in testa prende, e più sta fermo, / e tiene su da solo tutto il quadro.|I colpi in testa sono quelli del martello. Il quadro non è la situazione: è proprio il quadro appeso alla parete.

indovinello|1|MALATO IRREQUIETO
fiume|sta in natura|Di corsa notte e giorno nel suo letto; / e quando è in piena, non lo ferma un ponte.|Il letto è quello fra le due sponde. E la piena porta via anche i ponti.

indovinello|2|IL CANE DEL MAESTRO
pianoforte|uno strumento|Ha la coda, sta immobile in salotto; / ma se lo toccano, si sente eccome.|La coda è quella dello strumento da concerto, che in salotto occupa mezza stanza. A toccarlo sui tasti, suona.

indovinello|1|SPOSA SFORTUNATA
neve|sta in natura|Tutta di bianco, cade in mezzo al viale; / e c’è chi, per pulire, prende il sale.|Cade dal cielo, a fiocchi. E il sale si sparge sulle strade per scioglierla.

indovinello|1|LO ZIO DI PASSAGGIO
treno|un mezzo di trasporto|Arriva, sbuffa, e poi riparte in fretta; / e c’è chi, per un attimo, lo perde.|Sbuffava quando andava a vapore. E a perderlo sono i viaggiatori arrivati tardi in stazione.

indovinello|2|IL CONFIDENTE
cuscino|una cosa di casa|Riceve i nostri sogni ad uno ad uno, / e, quando è floscio, lo si prende a schiaffi.|Ci si appoggia la testa e ci si sogna sopra. Gli schiaffi servono a ridargli la forma quando è schiacciato.

indovinello|1|IL TIMIDO
semaforo|una cosa di strada|Diventa rosso, e allora tutto il mondo / si ferma, ad aspettare che sia verde.|Non arrossisce di vergogna: è la luce rossa, che ferma le auto finché non torna verde.

indovinello|1|RAGAZZA BRILLANTE
lampadina|una cosa di casa|Brilla per tutti, appesa a un solo filo; / ma basta poco, e resta fulminata.|Il filo è quello elettrico. E «fulminata» si dice di quella che si è bruciata e va cambiata.

indovinello|2|LA SECONDINA
chiave|una cosa che si porta con sé|Fa quattro giri, e mette tutti dentro; / ma la si può trovare sotto un vaso.|I giri sono quelli nella serratura: chiudono in casa. E sotto il vaso, o lo zerbino, la nasconde chi teme di restare fuori.

indovinello|2|IL FORESTIERO
fungo|sta in natura|Sta sotto un albero, col suo cappello, / e chi non lo conosce non si fidi.|Il cappello è la parte larga sopra il gambo. E chi non sa riconoscerlo rischia di raccoglierne uno velenoso.

indovinello|2|L’ONOREVOLE
ascensore|una cosa del palazzo|Lo chiamano, e lui porta tutti in alto; / ma, quando è pieno, non si muove più.|Lo si chiama con il pulsante, e porta ai piani alti. Se sale troppa gente, si blocca per il peso.

indovinello|1|AMICA SENZA TATTO
bilancia|una cosa di casa|Se le si sale sopra, dice il vero; / e c’è chi, per dispetto, non la guarda.|Ci si sale per pesarsi. E il numero, dopo le feste, qualcuno preferisce non leggerlo.

indovinello|2|VECCHIO SERGENTE
tamburo|uno strumento|Ha la pelle tirata, e prende botte; / ma è lui che fa marciare il reggimento.|La pelle è la membrana tesa sul fusto, e le botte sono quelle delle bacchette. Il suo ritmo dà il passo alla marcia.

indovinello|2|IL FIGLIO RIBELLE
aquilone|un gioco|Più gli dai corda, e più se ne va in alto; / ma se tagli quel filo, è bell’e perso.|Dare corda qui vuol dire svolgere lo spago: e lui sale nel vento. Tagliato il filo, non torna più.

indovinello|2|IL FUMATORE EDUCATO
camino|una cosa di casa|Fuma soltanto quando fuori è freddo, / e va sul tetto, per non dar fastidio.|Fuma perché sotto c’è il fuoco acceso, d’inverno. E sbuca sul tetto, così il fumo non resta in casa.

indovinello|1|IMPIEGATO SFRUTTATO
tappeto|una cosa di casa|Gli passano ogni giorno sopra i piedi, / e infine lo si sbatte alla finestra.|Ci si cammina sopra, e per togliere la polvere lo si sbatte dal davanzale.

indovinello|2|BAGNANTE INDECISA
onda|una cosa di mare|Viene a baciare i piedi sulla riva, / e mentre si ritira già ritorna.|Arriva sulla spiaggia, bagna i piedi, torna indietro: e la prossima è già lì.

indovinello|1|AMICA SENZA IDEE
eco|sta fra i monti|Dice la stessa cosa che si è detta, / e ha l’ultima parola in ogni caso.|Ripete quello che si grida fra le montagne. E, arrivando dopo, l’ultima parola è sempre la sua.

indovinello|2|UN TIPO FREDDO
ghiaccio|sta in natura|Lo si rompe, per fare conoscenza; / e, se si scalda, piange a goccia a goccia.|«Rompere il ghiaccio» vuol dire vincere l’imbarazzo iniziale. E al caldo si scioglie, gocciolando.

indovinello|1|LA TURISTA
cartolina|una cosa di carta|Viaggia, senza bagaglio, con un bollo, / e porta a casa saluti dal mare.|Il bollo è il francobollo: viaggia per posta. E dietro ci sono scritti i saluti.

indovinello|2|IL GIOCATORE INCALLITO
rubinetto|una cosa di casa|Di notte perde, e non la smette più, / finché qualcuno non gli dà una stretta.|Non perde soldi, perde acqua, goccia a goccia. E la stretta gliela dà la mano che lo chiude bene.

indovinello|3|NOBILE SVENTATO
ventaglio|una cosa che si porta con sé|Si spiega appena il caldo dà fastidio, / e fa dell’aria davanti alle dame.|Si spiega, cioè si apre lungo le pieghe. E non si dà arie: l’aria la fa, sul viso di chi ha caldo.

indovinello|4|IL DUBBIO DEL FILOSOFO
tarlo|un animale|Passa le notti dentro la credenza, / e rode, e rode, finché non la buca.|La credenza non è quello in cui si crede: è il mobile della cucina. E lui, un insetto, ne rode il legno facendo buchi.

indovinello|2|SIGNORA DEL NOIR
matita|una cosa per scrivere|Ha un’anima sottile, tutta nera, / e quando le fan punta si fa corta.|L’anima nera è la mina, chiusa nel legno. E ogni volta che la si tempera, si accorcia.

indovinello|2|GEMELLE TACITURNE
scarpe|una cosa che si indossa|Hanno la lingua, e non l’han mai usata / per dire dove vanno tutto il giorno.|La lingua è quella sotto i lacci. E in giro ci vanno dalla mattina alla sera, ai piedi di qualcuno.

indovinello|1|TIPI INSOLENTI
occhiali|una cosa che si indossa|Montati, stanno sempre sopra il naso, / e a chi li porta fanno veder bene.|Non sono montati di superbia: hanno la montatura. E le lenti fanno vedere bene chi li porta.

indovinello|1|UN COLLEGA OPPRIMENTE
cravatta|una cosa che si indossa|Con quel suo nodo, ci sta sempre al collo, / e solo a sera la si può allentare.|Si annoda proprio intorno al collo. Finito l’ufficio, finalmente si allenta.

indovinello|1|MODELLA VOLUBILE
nuvola|sta in cielo|Vaga, leggera, con la testa in aria; / e quando si fa nera, scoppia in lacrime.|In aria ci sta tutta. Quando diventa nera, scoppia il temporale.

indovinello|1|IL PACIERE
arcobaleno|sta in cielo|Arriva solo dopo la tempesta, / e ce ne fa veder d’ogni colore.|La tempesta è un temporale vero. E «di ogni colore» ce ne sono sette, uno sull’altro.

indovinello|2|IL CONTRIBUENTE
calendario|una cosa di carta|Ogni mese gli strappano qualcosa, / e alla fine dell’anno non c’è più.|Gli strappano il foglio del mese appena finito. A dicembre non resta niente da strappare.

indovinello|2|UN TIPO FALSO
dado|un gioco|Ha molte facce, ed è un tipo quadrato: / chi si fida di lui, lo fa per gioco.|Le facce sono sei, tutte quadrate. E ci si affida al suo numero proprio giocando.

bisenso|2|LA BARACCA DELLA VIGNA
vite|un attrezzo|Se è a posto, tiene insieme la baracca; / spanata, gira tutto il giorno a vuoto.|È quella di metallo: ben stretta tiene insieme i pezzi, ma se la filettatura è consumata (spanata) gira e non stringe.
vite|una pianta|Ama star lunga al sole sopra un colle, / e quel che dà, lo danno poi da bere.|È la pianta dell’uva: si coltiva in filari sulle colline, e i suoi frutti diventano vino.

bisenso|2|IN CASA DELLA NONNA
credenza|un mobile|Custodisce i bicchieri della festa|È il mobile dove si tengono piatti e bicchieri buoni.
credenza|un’idea|e, quando è popolare, non si prova.|È anche ciò in cui si crede: quella popolare si tramanda, ma nessuno l’ha mai dimostrata.

bisenso|2|IL MEDICO SPORTIVO
calcio|uno sport|Riempie la domenica allo stadio|È lo sport del pallone, che riempie gli stadi.
calcio|una sostanza|e i bicchieri di latte, per le ossa.|È anche il minerale che il latte contiene, e che fa bene alle ossa.

bisenso|3|IL RAPINATORE
tasso|un animale|Dorme di giorno, ha il muso mascherato,|È un animale notturno, con due strisce nere sul muso bianco che sembrano una maschera.
tasso|una parola della banca|e in banca, quando sale, fa paura.|È anche la percentuale degli interessi: quando sale, il mutuo costa di più.

bisenso|2|TIPO APPICCICOSO
boa|un animale|Stringe d’amore fino a soffocare,|È il serpente che uccide stringendo la preda fra le sue spire.
boa|una cosa di mare|e in mare aspetta sempre chi si attracca.|È anche il galleggiante al quale si legano le barche.

bisenso|1|MUSICISTA STANCA
batteria|uno strumento|In fondo al palco picchia tutta sera,|È lo strumento fatto di tamburi e piatti: sta dietro, e si suona picchiando.
batteria|un pezzo del telefono|e nel telefono si è scaricata.|È anche quella che dà corrente al telefono, e la sera è vuota.

bisenso|2|VECCHIA GLORIA
lira|uno strumento|Nelle mani di Orfeo commosse i sassi;|È lo strumento a corde con cui Orfeo, nel mito, incantava anche le pietre.
lira|una moneta|poi, con l’euro, nessuno l’ha più avuta.|È anche la vecchia moneta italiana, sparita quando è arrivato l’euro.

bisenso|2|UN TIPO NERVOSO
espresso|una bevanda|Al bar lo vogliono ristretto e caldo,|È il caffè del bar.
espresso|un mezzo di trasporto|e, una volta, correva tra città.|Era anche un treno veloce, che si fermava solo nelle stazioni importanti.

bisenso|2|LA CASA NUOVA
pianta|sta in natura|Cresce in salotto, se qualcuno bagna,|È quella nel vaso: va annaffiata.
pianta|un disegno|e mostra dove stanno il bagno e il letto.|È anche il disegno della casa vista dall’alto, con tutte le stanze.

bisenso|3|VIAGGIO DEL RISPARMIATORE
capitale|un luogo|Ci si va in gita, ed ha il suo Parlamento,|È la città dove ha sede il governo.
capitale|una parola della banca|ma in banca c’è chi l’ha perso d’un colpo.|È anche una somma di denaro investita, che si può perdere tutta insieme.

bisenso|2|LA MAESTRA IN GIARDINO
radice|sta in natura|Sta sotto terra, e beve per la pianta;|È la parte della pianta che prende l’acqua dal terreno.
radice|una parola della matematica|ma, se è quadrata, nove vale tre.|È anche l’operazione: quella quadrata di nove è tre.

bisenso|1|DONNA DI PORTO
rete|una cosa di mare|I pescatori, a sera, l’han tirata;|È quella dei pescatori, che si tira su piena di pesci.
rete|una parola dello sport|e allo stadio si gonfia, e fa gridare.|È anche quella della porta: quando il pallone la gonfia, è gol.

bisenso|3|IL PREGIUDICATO
motivo|una cosa che si sente|Si fischietta, sapendolo a memoria;|È una melodia, di quelle che restano in testa.
motivo|un’idea|e il giudice lo cerca in ogni caso.|È anche la ragione di un gesto: in un caso, il giudice vuole sapere il perché.

accento|1|LA TIPA INSISTENTE
àncora|una cosa di mare|Buttata a mare, giù, finisce a fondo,|Con l’accento sulla prima A, àncora: quella della nave, che si getta sul fondo.
ancóra|vuol dire «di nuovo»|eppure torna, un’altra volta, sempre.|Con l’accento sulla O, ancóra: un’altra volta, di nuovo. Le lettere sono le stesse.

accento|2|UOMINI D’ALTRI TEMPI
prìncipi|persone nobili|Nelle favole sposano le belle,|Con l’accento sulla prima I, prìncipi: i figli del re.
princìpi|un’idea|e c’è chi non li tradirebbe mai.|Con l’accento sulla seconda I, princìpi: le regole morali di una persona.

accento|2|DOMENICA TRANQUILLA
pésca|un passatempo|Vuole silenzio, un fiume e una gran calma;|Con la E chiusa, pésca: quella con la canna, in riva al fiume.
pèsca|un frutto|e, vellutata, ha un nocciolo per cuore.|Con la E aperta, pèsca: il frutto con la buccia di velluto e il nocciolo in mezzo.

accento|3|GUAI IN SQUADRA
capitàno|una persona che comanda|Ha la fascia sul braccio, e guida tutti;|Con l’accento sulla A in fondo, capitàno: il giocatore con la fascia.
càpitano|vuol dire «succedono»|succedono, anche a chi non se l’aspetta.|Con l’accento sulla prima A, càpitano: accadono, detto dei guai.

accento|3|L’OFFESO
sùbito|quando?|Senza aspettare nemmeno un momento,|Con l’accento sulla U, sùbito: immediatamente.
subìto|vuol dire «sopportato»|l’ha sopportato chi ha patito un torto.|Con l’accento sulla I, subìto: ricevuto senza potersi difendere.

accento|4|PREMIO ALLA CARRIERA
àmbito|vuol dire «settore»|È il settore nel quale ci si muove,|Con l’accento sulla prima A, àmbito: il campo di attività.
ambìto|vuol dire «desiderato»|e il premio che ciascuno sogna e vuole.|Con l’accento sulla I, ambìto: molto desiderato.

accento|2|DISCORSO DA GIARDINIERI
nòcciolo|sta dentro un frutto|Sta in mezzo alla questione e alla ciliegia,|Con l’accento sulla prima O, nòcciolo: il seme duro, e anche il punto centrale di un discorso.
nocciòlo|una pianta|e allo scoiattolo fa da dispensa.|Con l’accento sulla seconda O, nocciòlo: l’albero delle nocciole.

accento|3|LO STRAPPO
tèndine|una parte del corpo|Quando si strappa, ferma il corridore;|Con l’accento sulla E, tèndine: quello di Achille è il più famoso.
tendìne|una cosa di casa|alla finestra, fermano gli sguardi.|Con l’accento sulla I, tendìne: le tende leggere, che riparano dai curiosi.

sciarada|2|MALE DI STAGIONE
tè|una bevanda|Nella tazza, alle cinque, scalda Londra;|È la bevanda degli inglesi, che si serve alle cinque.
gola|una parte del corpo|se è secca, basta un sorso e torna a posto;|Quando è secca, si beve.
tegola|sta sul tetto|ma quando cade, è bene star lontano.|È quella del tetto: se cade, fa male. E «una tegola» è anche una disgrazia improvvisa.

sciarada|3|PARENTE IN VACANZA
spa|un luogo di vacanza|Ci si va per star bene, fra i vapori;|È il centro benessere, con la sauna e il bagno turco.
zio|un parente|è figlio della nonna, e non è il babbo;|È il fratello della mamma o del papà.
spazio|sta in cielo|è tutto quello che c’è fra le stelle.|È quello degli astronauti.

sciarada|3|IL NUOVO IMPIEGATO
pos|una cosa del negozio|Vuole la carta, e un codice segreto;|È l’apparecchio che nei negozi legge la carta e chiede il codice.
tino|una cosa della cantina|si riempie d’uva, e poi ribolle tutto;|È il recipiente dove il mosto fermenta.
postino|un mestiere|suona due volte, e lascia qualche busta.|Consegna le lettere. «Il postino suona sempre due volte» è un titolo famoso.

sciarada|2|SETTIMANA BIANCA
sci|una cosa di montagna|Lo calza chi discende per le nevi;|Si aggancia allo scarpone.
arpa|uno strumento|ha tante corde, e piace pure agli angeli;|È lo strumento che i pittori mettono in mano agli angeli.
sciarpa|una cosa che si indossa|d’inverno ci si butta al collo, e scalda.|Non si butta al collo per affetto: è di lana.

sciarada|2|IL CAPO DEI TRASPORTI
tir|un mezzo di trasporto|In autostrada va con il rimorchio;|È il camion più grosso.
anno|una misura del tempo|è vecchio a San Silvestro, e poi si cambia;|Il 31 dicembre finisce, e ne comincia uno nuovo.
tiranno|una persona che comanda|comanda solo lui, finché non cade.|È chi governa senza ascoltare nessuno, finché qualcuno non lo rovescia.

sciarada|2|LA GOVERNANTE DEVOTA
asse|una cosa di casa|Di legno, ci si stira la camicia;|È la tavola da stiro.
Dio|sta in cielo|chi ci crede lo prega ginocchioni;|È quello delle preghiere.
assedio|una parola della guerra|lo mette chi, da fuori, vuole entrare.|È l’esercito tutto intorno alle mura di una città.

sciarada|2|FERRAGOSTO ROMANO
papa|una persona importante|Si affaccia la domenica in San Pietro;|Alla finestra, per l’Angelus.
razzo|una cosa che vola|parte, fa luce, e finisce in un botto;|È quello dei fuochi d’artificio.
paparazzo|un mestiere|aspetta, appeso a un muro, la sua diva.|È il fotografo che insegue le persone famose.

sciarada|1|IL NONNO SMEMORATO
pappa|una cosa da mangiare|Chi è senza denti la vuole ben cotta;|È quella dei bambini piccoli, che i denti non li hanno ancora.
gallo|un animale|canta da solo, quando il cielo è rosa;|È il canto dell’alba.
pappagallo|un animale|dice soltanto ciò che ha già sentito.|Ripete le parole che gli insegnano.

sciarada|3|RICORDO D’AFRICA
avo|un parente|Sta in cornice, in salotto, da cent’anni;|È un antenato, in un vecchio ritratto.
rio|una cosa d’acqua|scende cantando, e basta un salto al guado;|È un ruscello: così piccolo che si attraversa con un salto.
avorio|una materia preziosa|all’elefante costa anche la vita.|È quello delle zanne, per cui gli elefanti vengono uccisi.

sciarada|2|CINEMA DI PROVINCIA
sala|un luogo chiuso|Quando si spegne, inizia lo spettacolo;|È quella del cinema: si fa buio, e parte il film.
rio|una cosa d’acqua|è piccolo, ma va diritto al fiume;|È un ruscello, che finisce nel fiume.
salario|una parola del lavoro|arriva a fine mese, e non ci arriva.|È la paga: la danno a fine mese, ma spesso è finita prima. «Arrivare a fine mese» vuol dire farsela bastare.

sciarada|3|VIAGGIO PER MARE
bara|una cassa|È fatta per chi parte e non ritorna;|È quella dei funerali.
onda|una cosa di mare|arriva a riva, e a riva ci si rompe;|Si infrange sulla spiaggia.
baraonda|una gran confusione|tutti che gridano, e nessuno ascolta.|È il chiasso di quando c’è troppa gente.

sciarada|3|IL TENORE RAFFREDDATO
la|una nota|Lo dà il diapason, sempre uguale a sé;|È la nota su cui tutti gli strumenti si accordano.
mento|una parte del corpo|sta sotto i baffi, e a volte ha una fossetta;|È la parte del viso sotto la bocca.
lamento|una cosa che si sente|è ciò che esce di bocca a chi sta male.|È il gemito di chi soffre.

sciarada|2|AVVENTURA NEL BOSCO
tre|un numero|Sono le Grazie, e pure i moschettieri;|Le Grazie del mito sono in questo numero, come i moschettieri del romanzo.
more|una cosa da mangiare|nere, in mezzo alle spine, fanno gola;|Sono i frutti del rovo.
tremore|una cosa che si prova|viene alle mani, quando c’è paura.|Non viene alle mani per litigare: sono le mani che tremano.

sciarada|4|MERCANTI DI TAPPETI
caro|vuol dire «costoso»|Costa un occhio, eppure gli si vuol bene;|Ha due significati: costoso, e amato.
vana|vuol dire «inutile»|si guarda sempre, e non approda a niente;|È la persona vanitosa, e anche la fatica che non serve.
carovana|un modo di viaggiare|in fila, a passo lento di cammello.|È il convoglio dei mercanti nel deserto.

incatenata|2|IL COMIZIANTE
disco|una cosa che suona|Gira, gira, e ripete la canzone;|È quello che gira sul piatto del giradischi.
orso|un animale|va in letargo, ed è meglio non svegliarlo;|È l’animale che d’inverno dorme.
discorso|una cosa che si ascolta|è lungo, e chi lo ascolta già sbadiglia.|È quello di chi parla in pubblico.

incatenata|1|LA SARTINA
colla|una cosa della cartoleria|Con lei si resta sempre molto uniti;|È quella che attacca.
lana|una cosa morbida|la pecora la perde a primavera;|Si tosa quando comincia il caldo.
collana|un gioiello|di perle, sta sul collo, ed è un tesoro.|È il gioiello che si porta al collo.

incatenata|1|SERATA ALL’OPERA
bis|una cosa del teatro|Lo grida chi non vuole andare a casa;|È il grido del pubblico che vuole ancora una canzone.
sogno|una cosa della notte|si fa dormendo, e al risveglio è svanito;|È quello che si vede nel sonno.
bisogno|una mancanza|aguzza, a quanto dicono, l’ingegno.|«Il bisogno aguzza l’ingegno», dice il proverbio.

incatenata|2|IL RICERCATORE A CENA
cavia|un animale|Prova per prima tutto, e non lo sceglie;|È l’animaletto degli esperimenti di laboratorio.
viale|una cosa di strada|ha gli alberi ai due lati, e porta al parco;|È una strada larga e alberata.
caviale|una cosa da mangiare|nero, si spalma, e costa una fortuna.|Sono le uova di storione.

alterna|4|LA GITA DEI DIPENDENTI
ente|un ufficio|È pubblico, ed ha sempre uno sportello;|È un’istituzione dello Stato, con i suoi uffici.
oca|un animale|starnazza, e salvò Roma una nottata;|Le oche del Campidoglio, starnazzando, svegliarono i Romani assaliti dai Galli.
enoteca|un negozio|ha buone annate, e le conserva al fresco.|Le annate sono quelle dei vini.

alterna|3|DERBY VENEZIANO
gol|una parola dello sport|Quando si segna, fa saltare tutti;|È il punto nel calcio: i tifosi saltano in piedi.
onda|una cosa di mare|si alza, si gonfia, e poi finisce in schiuma;|È quella del mare.
gondola|un mezzo di trasporto|porta gli sposi sotto tanti ponti.|È la barca di Venezia.

alterna|3|IL CORTIGIANO
sire|una persona importante|S’inchina, chi lo dice a chi ha corona;|È il titolo con cui ci si rivolge a un re.
gatta|un animale|per la fretta, fa ciechi i suoi piccini;|«La gatta frettolosa fece i gattini ciechi», dice il proverbio.
sigaretta|una cosa che si accende|si consuma in silenzio fra le dita.|È quella che si fuma, tenuta fra due dita.

incastro|2|DOMENICA IN CAMPAGNA
pera|un frutto|Si sbuccia, e col formaggio è una bontà;|«Al contadino non far sapere quanto è buono il formaggio con…»: è questo frutto.
gol|una parola dello sport|chi lo subisce va a cercarlo in rete;|È il punto nel calcio: il portiere raccoglie il pallone dalla rete.
pergola|una cosa del giardino|si copre d’uva, e fa pranzare all’ombra.|È l’intelaiatura su cui si arrampica la vite.

incastro|2|NIPOTE RIBELLE
molla|un pezzo meccanico|Se la si carica, scatta da sola;|È quella delle sveglie e dei giocattoli.
eco|sta fra i monti|risponde sempre, e solo a chi la chiama;|Fra le montagne restituisce la voce.
molecola|una cosa piccolissima|è fatta d’atomi, e nessun la vede.|Quella dell’acqua ha tre atomi, e a occhio nudo è invisibile.

incastro|3|CAMIONISTA CREDENTE
mare|un luogo di vacanza|S’agita, e poi si calma, e non si asciuga;|È quello delle vacanze: mosso o calmo, resta bagnato.
tir|un mezzo di trasporto|a ferragosto non può circolare;|È il camion: nei giorni di festa ha il divieto.
martire|una persona di fede|la fede, per tenerla, ci morì.|È chi si fa uccidere piuttosto che rinnegare la propria fede.

incastro|2|DAL DENTISTA
pinza|un attrezzo|Stringe, e non molla, finché viene via;|È l’attrezzo che afferra il chiodo e lo tira fuori.
età|una cosa che cresce|chiederla a una signora non sta bene;|È il numero degli anni.
pietanza|una cosa da mangiare|la porta il cameriere, e si raffredda.|È il piatto di portata.

intarsio|4|IL PRANZO DEGLI UFFICIALI
sala|un luogo chiuso|Quella da ballo è tutta quanta specchi;|È la grande stanza delle feste.
cibo|serve per vivere|lo si manda giù, e serve a stare in piedi;|Si inghiotte, e dà forza.
sciabola|un’arma|al fianco del dragone, aspetta il duello.|Il dragone non è un drago: è un soldato a cavallo, con la sua lama ricurva.

intarsio|4|FINE DI UN MATRIMONIO
atto|una parola del teatro|Finisce quando cade giù il sipario;|È ciascuna delle parti di una commedia.
nido|una casa|chi ha messo le ali, un giorno l’abbandona;|È quello degli uccellini, che imparano a volare e se ne vanno.
antidoto|una medicina|a chi ha inghiottito il peggio, salva i giorni.|È il rimedio contro il veleno.

zeppa|2|LO SCRITTORE IN CELLA
pena|una parola del tribunale|La sconta chi ha sbagliato, fino in fondo;|È quella decisa dal giudice. Non è uno sconto: scontare vuol dire pagare.
penna|una cosa per scrivere|in mano a chi ci sa fare, fa versi.|Non fa smorfie: scrive poesie.

zeppa|2|L’ILLUSIONISTA
mago|una persona dello spettacolo|Dal suo cilindro tira fuori tutto;|Conigli, colombe e fazzoletti, dal cappello a cilindro.
mango|un frutto|è maturo, ma viene da lontano.|È un frutto dei Paesi caldi.

zeppa|2|SORELLE DIVERSE
spia|un segnale|Si accende rossa, e dice che c’è un guasto;|È la lucina sul cruscotto dell’auto.
spiga|sta nei campi|bionda, si piega quando tira vento.|È quella del grano maturo.

zeppa|2|LA SFORTUNA DELLA GIRAFFA
collo|una parte del corpo|La giraffa ce l’ha che non finisce;|È lunghissimo.
crollo|una rovina|in Borsa, o in una casa, è la rovina.|In Borsa cadono i prezzi, nella casa i muri.

zeppa|2|VENDEMMIA DA PAURA
mosto|una cosa della cantina|Ribolle al buio, e poi diventa buono;|È il succo d’uva che fermenta e si fa vino.
mostro|una creatura da paura|di notte, sotto il letto, non c’è mai.|È quello di cui hanno paura i bambini.

zeppa|3|GITA SFORTUNATA
campo|un luogo aperto|Se non c’è, il telefonino sta muto;|È il segnale: dove manca, non si telefona.
crampo|una cosa che si prova|prende alla gamba, e ferma il corridore.|È il muscolo che si contrae all’improvviso.

zeppa|1|LA CHIACCHIERONA
bocca|una parte del corpo|È sempre aperta, quando si sbadiglia;|Sbadigliare a bocca chiusa non riesce.
brocca|una cosa da tavola|è piena, e si rovescia sui bicchieri.|È la caraffa dell’acqua, con cui si riempiono i bicchieri.

zeppa|3|LADRI A TEATRO
palo|un complice|Resta di fuori, mentre gli altri rubano;|Nel gergo dei ladri è chi sta di guardia: «fare da palo».
palco|una parola del teatro|chi ci sta sopra aspetta un bell’applauso.|È dove recitano gli attori.

agginiz|2|NOTTE IN TERRAZZA
ufo|sta in cielo|C’è chi lo vede, e poi nessun ci crede;|È il disco volante.
gufo|un animale|sta sveglio tutta notte, a occhi sgranati.|È l’uccello notturno dagli occhi grandi.

agginiz|2|I DUE VICINI
orto|sta in campagna|Chi lo coltiva, mangia le sue rape;|È il pezzo di terra con gli ortaggi.
torto|il contrario della ragione|chi ce l’ha, grida forte, e non l’ammette.|Chi non ha ragione, di solito, alza la voce.

agginiz|3|VITA NEI BOSCHI
alce|un animale|Con quelle corna, gira per il Nord;|È il grande cervo dei Paesi freddi.
falce|un attrezzo|la luna la ricorda, e il grano cade.|È la lama ricurva della mietitura. La luna sottile ne ha la forma.

agginiz|2|IL VICINO RISERVATO
uscio|una cosa di casa|S’apre un momento, e poi si chiude in faccia;|È la porta di casa.
guscio|una casa piccola|la lumaca lo porta sempre addosso.|È la sua casetta.

aggfin|2|ROMANZO DI CITTÀ
tram|un mezzo di trasporto|Va per la sua strada, e non può deviare;|Corre sulle rotaie: girare dove vuole non può.
trama|una cosa dei romanzi|si fa più fitta, e non si sa chi è stato.|È l’intreccio di un giallo.

aggfin|3|L’ULTIMO GIRO
bar|un luogo di città|Di mattina ci vanno per svegliarsi;|Per il primo caffè della giornata.
bara|una cassa|è un posto fisso: chi ci va, ci resta.|È quella dei funerali.

scarto|1|SERATA NAPOLETANA
piazza|un luogo di città|Quand’è gremita, ascolta l’oratore;|È quella dei comizi, piena di gente.
pizza|una cosa da mangiare|gira per aria, e poi finisce al forno.|È quella che il pizzaiolo fa volteggiare.

scarto|1|QUESTIONE DI PAZIENZA
corda|un attrezzo|Tirala troppo, e prima o poi si spezza;|«Tirare la corda» vuol dire abusare della pazienza di qualcuno.
coda|una fila|alla posta, è un supplizio farla tutta.|È la fila allo sportello.

scarto|1|DAL MACELLAIO
carne|una cosa da mangiare|C’è chi la vuole al sangue, e chi nemmeno;|Al sangue è poco cotta. E i vegetariani non la vogliono per niente.
cane|un animale|il padrone assicura che non morde.|È quello che dicono tutti, tenendolo al guinzaglio.

scarto|2|NUOTATORE DI RITORNO
salmone|un animale|Risale la corrente, e poi si affumica;|È il pesce che torna a monte per deporre le uova. In tavola è spesso affumicato.
salone|un luogo chiuso|c’è quello d’auto, e quello del barbiere.|Si chiama così la mostra delle automobili, e anche la bottega di chi taglia i capelli.

scarto|3|ASSEMBLEA DI CONDOMINIO
vetro|una materia|Trasparente, ma basta un sasso e cede;|È quello delle finestre.
veto|una parola della politica|basta che uno lo metta, e non si passa.|È il «no» di uno solo che blocca la decisione di tutti.

scarto|3|LA DOMESTICA DISONESTA
cresta|la porta un animale|Chi la fa sulla spesa, ne approfitta;|«Fare la cresta» vuol dire dichiarare un prezzo più alto e tenersi la differenza.
cesta|un recipiente|piena d’uova, la si regge pian piano.|È il paniere di vimini.

scarto|2|CAMERIERE FISSATO
mancia|una cosa del ristorante|La si lascia sul tavolo, all’uscita;|È il regalo per chi ha servito.
mania|una fissazione|chi ne ha una, ci pensa tutto il giorno.|È un’idea fissa.

scariniz|2|DOPO LA PIOGGIA
frana|un disastro|Viene giù tutta insieme dal suo monte;|È la terra che si stacca dopo troppa pioggia.
rana|un animale|nello stagno ha un suo stile, anche in piscina.|È anche il nome di uno stile di nuoto.

scariniz|3|IL COMICO
spalla|una parte del corpo|Al comico dà sempre la battuta;|È l’attore che sta accanto al comico e gli prepara la risata.
palla|un gioco|la prende al balzo chi sa approfittarne.|«Prendere la palla al balzo» vuol dire cogliere l’occasione.

scariniz|2|IL FOTOGRAFO
sposa|una persona in festa|Arriva tardi, eppure tutti aspettano;|È la tradizione: in chiesa si fa attendere.
posa|una cosa del pittore|chi vi si mette, non si muove più.|È quella di chi si fa ritrarre o fotografare.

scariniz|1|L’INAUGURAZIONE
nastro|una striscia|Il sindaco lo taglia, e tutti applaudono;|È quello che si taglia alle inaugurazioni.
astro|sta in cielo|brilla, ma è lontanissimo da qui.|È una stella, o un altro corpo celeste.

scarfin|3|LO SPOGLIATOIO
mistero|una cosa che non si spiega|Nessuno l’ha risolto, e resta tale;|È un enigma rimasto senza risposta.
mister|una persona che comanda|se la squadra va male, cambia lui.|È l’allenatore di calcio: il primo a essere mandato via.

scarsill|1|LEZIONE IN SPIAGGIA
gelato|una cosa da mangiare|Prendilo in cono, prima che si sciolga;|Il cono è quello di cialda.
lato|una parola della geometria|il quadrato ne ha quattro, tutti uguali.|È ognuno dei segmenti che chiudono la figura.

scarsill|2|ADDIO DEL CAVALIERE
lacrima|una cosa degli occhi|Riga la guancia, salata e sincera;|Scende dagli occhi di chi è triste.
lama|una cosa che taglia|affilata, nel buio fa paura.|È quella del coltello o della spada.

cambvoc|2|IL PICCOLO SOVRANO
ragno|un animale|Vive nell’angolo, appeso a un suo filo;|Il filo lo produce lui, per la tela.
regno|un Paese|ha un trono, e chi ci siede se lo tiene.|È lo Stato del re.

cambvoc|1|VACANZE BLOCCATE
nave|un mezzo di trasporto|Va in porto, se non trova mare grosso;|«Andare in porto» vuol dire riuscire: lei lo fa davvero.
neve|sta in natura|chiude le scuole, e i bimbi fanno festa.|Quando ne cade tanta, si resta a casa.

cambvoc|2|IL PUGILE IN BOLLETTA
pugno|un colpo|Chi lo riceve, può finire a terra;|È quello del pugile.
pegno|una garanzia|lo lascia, chi ha bisogno di quattrini.|È l’oggetto lasciato in cambio di un prestito.

cambvoc|1|NOTTE DI NATALE
stalla|un luogo chiuso|Sa di fieno, ci dormono le vacche;|È la casa delle mucche.
stella|sta in cielo|cade d’agosto, e c’è chi le fa un voto.|È quella cadente, a San Lorenzo: si esprime un desiderio.

cambcons|1|I RISPARMI DEL PESCATORE
barca|un mezzo di trasporto|Se ha una falla, va a fondo poco a poco;|La falla è un buco nello scafo.
banca|un luogo di città|presta soltanto a chi ne ha già abbastanza.|Prima di dare un prestito, vuole sapere quanti soldi hai.

cambcons|2|SERATA TRANQUILLA
libro|una cosa che si tiene in mano|Chi lo divora, poi ne vuole un altro;|«Divorare» vuol dire leggerlo tutto d’un fiato.
litro|una misura|all’oste se ne chiede almeno mezzo.|È la misura del vino.

cambcons|2|IL COMPLEANNO
festa|un’occasione allegra|Quando è passata, gabbano anche il santo;|«Passata la festa, gabbato lo santo», dice il proverbio.
fetta|un pezzo|se è di torta, la vogliono più grande.|È il pezzo tagliato col coltello.

cambiniz|1|CASA DOLCE CASA
letto|una cosa di casa|Chi si alza tardi, non lo vuol lasciare;|È quello in cui si dorme.
tetto|una parte della casa|il gatto ci passeggia quando è luna.|È quello coperto di tegole.

cambiniz|3|LA MOGLIE SAGGIA
botte|una cosa della cantina|Chi la vuol piena, ha la consorte sobria;|«Non si può avere la botte piena e la moglie ubriaca», dice il proverbio.
notte|una parte del giorno|porta consiglio, ma soltanto a letto.|«La notte porta consiglio»: prima di decidere, si dorme.

cambiniz|1|BUONA SALUTE
mela|un frutto|Una al giorno, e il dottore sta lontano;|«Una mela al giorno toglie il medico di torno».
vela|una cosa di mare|se è gonfia, si va avanti che è un piacere.|È gonfia di vento, e la barca corre.

cambgen|2|LA BANDA DEL TELEFONO
colpo|una rapina|Per farlo in banca, serve un buon autista;|È la rapina: l’autista serve per scappare.
colpa|una parola del tribunale|è di nessuno, e tutti se la danno.|Ognuno la dà a un altro.

cambgen|1|FESTA AL GIRO D’ITALIA
tappo|una cosa della bottiglia|Salta col botto, al brindisi finale;|È quello dello spumante.
tappa|una parte di un viaggio|di montagna, la vince chi ha buon fiato.|È quella di una corsa di ciclisti.

cambgen|1|AMORE IN GIARDINO
pianto|una cosa che si prova|Vien giù a dirotto, e non è un temporale;|Sono lacrime, non pioggia: «piangere a dirotto».
pianta|sta in natura|c’è chi le parla, e lei continua a crescere.|È quella nel vaso.

cambgen|3|L’EROE E LA PRIGIONIERA
busto|un’opera d’arte|È un grande, e non gli fecero le gambe;|È una scultura che si ferma al petto.
busta|una cosa di carta|chiusa, si affranca, e parte per lontano.|Non si libera: le mettono il francobollo.

cambfin|1|DONNA DI LUSSO
sete|una cosa che si prova|Viene a chi ha corso, e se ne va bevendo;|È la voglia di bere.
seta|una stoffa|è un verme che la fila, ed è pregiata.|La produce il baco da seta.

spostamento|3|PRIMAVERA IN CITTÀ
galleria|un luogo chiuso|C’è chi ci va per i quadri, e chi in treno;|È quella d’arte, e anche il tunnel sotto la montagna.
allergia|un malanno|col polline ritorna, e fa starnuti.|È quella di primavera.

spostamento|3|BATTESIMO IN FATTORIA
mandria|un gruppo di animali|Pascola tutta insieme, e poi muggisce;|È il branco delle mucche.
madrina|una persona in festa|tiene il bambino al fonte, e poi lo vizia.|Il fonte è quello del battesimo.

scambcons|2|DISPENSA SVALIGIATA
ladro|una persona da cui guardarsi|Ha buone mani, e se ne va di notte;|Lavora di mano, e di notte.
lardo|una cosa da mangiare|a fettine, sul pane, si fa sciogliere.|È il grasso del maiale, buono sul pane caldo.

scambcons|3|M’AMA, NON M’AMA
petalo|una parte del fiore|Cade, e decide lui se c’è l’amore;|È quello della margherita: l’ultimo dice «m’ama» o «non m’ama».
pelato|una cosa da cucina|non vuole il pettine, e finisce in sugo.|Una testa così non si pettina; ma qui è il pomodoro in scatola.

scambvoc|4|SERATA IN GIALLO
delitto|una parola del tribunale|Perfetto non esiste, dice il giudice;|«Il delitto perfetto non esiste»: qualcosa tradisce sempre.
diletto|un piacere|si fa per questo, e non per professione.|Chi fa qualcosa «per diletto» lo fa per piacere, non per lavoro.

anagramma|2|AFFARI POCO CHIARI
pentola|una cosa da cucina|Dentro ci bolle sempre qualche cosa;|«Qualcosa bolle in pentola» vuol dire che si prepara una sorpresa.
polenta|una cosa da mangiare|gialla, si versa e si taglia col filo.|È quella di granturco: una volta si tagliava con un filo di cotone.

anagramma|3|L’ALBA AL CASTELLO
guardia|una persona in divisa|Quando si cambia, vengono i turisti;|È il «cambio della guardia» davanti al palazzo.
rugiada|una cosa del mattino|all’alba, sopra i fili, sembra perle.|I fili sono d’erba, e le perle sono gocce.

anagramma|3|IL VILLAGGIO
stregone|una persona che cura|Guarisce la tribù con la sua danza;|È il guaritore del villaggio.
sorgente|una cosa d’acqua|ha il fiume in testa, e ancora non lo sa.|È dove il fiume comincia, ancora sottile.

anagramma|2|UNA STORIA GROSSA
balena|un animale|Soffia sul mare, e Giona ci fu dentro;|Nel racconto della Bibbia Giona passò tre giorni nel ventre di un grande pesce, che la tradizione immagina così.
banale|vuol dire «risaputo»|è ciò che tutti avrebbero già detto.|Si dice di una frase scontata.

anagramma|2|IL FIDANZATO GELOSO
rapitore|una persona da cui guardarsi|Telefona di notte, e vuole i soldi;|Chiede il riscatto.
portiera|un pezzo dell’auto|chi sale in macchina, la sbatte sempre.|È lo sportello dell’automobile.

bifronte|2|IL CAMPIONE MAGRO
ossa|una parte del corpo|Duecentosei ne abbiamo, e stanno dentro;|È il numero di quelle di un adulto.
asso|una carta|nella manica, l’ha chi bara bene.|«Un asso nella manica» è una risorsa nascosta. Per il baro è vero.

bifronte|4|STORIA DI FAMIGLIA
avi|parenti|Riposano sui rami più lontani;|I rami sono quelli dell’albero genealogico: gli antenati.
IVA|una tassa|sullo scontrino, è per lo Stato, e basta.|È la tassa compresa nel prezzo di quello che si compra.

bifronte|3|SICILIA IN CASA
Etna|sta in natura|Quando ha la febbre, illumina Catania;|È il vulcano: quando erutta, di notte si vede da lontano.
ante|una parte del mobile|sono due, e chiudono bene l’armadio.|Sono gli sportelli.

bifcoda|3|COMPAGNO DI CORDATA
amico|una persona cara|Chi lo trova ha trovato una fortuna;|«Chi trova un amico trova un tesoro».
cima|una cosa di montagna|chi ci arriva, può solo andare giù.|È il punto più alto.

bifcoda|3|PRIMI PASSI
alluce|una parte del corpo|È il più grosso, ma vive in una scarpa;|È il dito più grosso del piede.
culla|un mobile|dondola, e chi ci sta non paga affitto.|È il lettino dei neonati.

palindromo|1|IL GUARDIANO NOTTURNO
radar|un apparecchio|Vede di notte, e guarda in tutti i versi; / avanti o indietro, per lui fa lo stesso.|Trova navi e aerei anche al buio, girando. E la parola si legge uguale nei due sensi.

palindromo|2|IL PATTINATORE STANCO
otto|un numero|Sdraiato, non finisce proprio mai; / in piedi, sta fra il sette e il nove, e basta.|Sdraiato, il segno 8 diventa quello dell’infinito. In piedi è un numero.

palindromo|2|PARENTE DEGLI ANGELI
ala|una parte di un animale|Una sola non basta per volare; / serve al castello, al passero e alla squadra.|È quella degli uccelli, ma anche una parte del castello, e l’attaccante che gioca di lato.

antipodo|1|GITA SUL LAGO
capra|un animale|Va traghettata, e i cavoli con lei;|È il vecchio indovinello del barcaiolo, con il lupo, la capra e i cavoli.
carpa|un animale|sta nello stagno, e tace come un pesce.|È un pesce, quindi tace per forza.

antipodo|2|IL CONTE IN POLTRONA
gatto|un animale|Si lava con la lingua, e ha sette vite;|Le sette vite sono quelle che gli dà il proverbio.
gotta|una malattia|morde l’alluce a chi fa troppi pranzi.|Era la malattia dei ricchi: fa gonfiare il dito del piede.

antipinv|2|IL GIARDINO DEI PIRATI
roseto|una cosa del giardino|Ha tante spine, e profuma di maggio;|È l’aiuola delle rose.
tesoro|una cosa preziosa|chi ce l’ha, sulla mappa fa una croce.|Sulla mappa dei pirati, la croce dice dove scavare.

antipinv|1|PESCATORE IN PASTICCERIA
torta|una cosa da mangiare|Spente le candeline, va tagliata;|È quella del compleanno.
trota|un animale|risale il fiume, e finisce in padella.|È un pesce d’acqua dolce.

lucchetto|3|RICORDI DI SCUOLA
fiaba|una cosa per bambini|Finisce bene, e tutti vanno a letto;|È quella che si racconta la sera.
banco|una cosa di scuola|a scuola, è sempre meglio star nell’ultimo;|L’ultimo banco è il più lontano dalla cattedra.
fianco|una parte del corpo|a prestarlo, si rischia una stoccata.|«Prestare il fianco» vuol dire esporsi alle critiche.

lucchetto|3|LA ZIA BRONTOLONA
piaga|una cosa che fa male|Chi ci rigira il dito, lo fa apposta;|«Girare il dito nella piaga» vuol dire insistere su ciò che fa soffrire.
gatto|un animale|quando non c’è, ballano tutti i topi;|«Quando il gatto non c’è, i topi ballano».
piatto|una cosa da tavola|al poker piange, e a tavola è fumante.|A poker «il piatto piange» quando mancano le puntate.

lucchetto|2|LA MATTINA DEL CACCIATORE
gioco|un passatempo|Se è bello, dura poco, e non per niente;|«Un bel gioco dura poco».
corno|la porta un animale|contro la iella, va toccato rosso;|È il portafortuna napoletano.
giorno|una misura del tempo|nasce all’alba, e la sera è già finito.|È quello che va da un’alba all’altra.

lucchetto|3|VACANZA LEGGENDARIA
saga|una cosa da leggere|Racconta la famiglia per volumi;|È un racconto lunghissimo, su più generazioni.
gabbia|una prigione|ci canta, chi vorrebbe starne fuori;|È quella del canarino.
sabbia|una cosa di mare|chi non vuol guai, ci infila dentro il capo.|«Mettere la testa sotto la sabbia», come si racconta dello struzzo.

lucchetto|2|UN TIPO DI PORTO
faro|una cosa di mare|Gira tutta la notte per chi viaggia;|È la luce che guida le navi.
roccia|sta in natura|chi si arrampica, la conosce a mano;|È la parete degli scalatori.
faccia|una parte del corpo|a perderla, ci si vergogna tanto.|«Perdere la faccia» vuol dire fare una pessima figura.

luccrif|4|IL CAVALIERE NEL DESERTO
duna|sta in natura|Il vento la trasporta un po’ più in là;|È la collina di sabbia.
anello|un gioiello|si mette al dito, e vale una promessa;|È quello di fidanzamento.
duello|un combattimento|all’alba, in due, con tanto di padrini.|I padrini sono i testimoni dei due sfidanti.

cerniera|4|CENA ALL’APERTO
nota|una cosa che si sente|Se è stonata, la sente tutto il coro;|È quella che si canta.
volano|un gioco|con le sue piume, vola a racchettate;|È la pallina con le piume del badminton.
tavola|una cosa di casa|ci si siede, e nessuno vuole alzarsi.|È quella apparecchiata.

biscarto|4|IL DIRETTORE DEL GIORNALE
posta|una puntata|Chi la mette, al tavolo, rischia tutto;|È la somma che si gioca. Il tavolo è quello da poker.
pompa|un attrezzo|in gran parata è magna; in bici, gonfia;|«In pompa magna» vuol dire con grande sfarzo. Quella da bici gonfia le gomme.
stampa|una parola del giornale|libera, dà fastidio a chi comanda.|Sono i giornali.

biscarto|3|L’INCANTATORE
cobra|un animale|Se il flauto suona, lui si alza a danzare;|È il serpente degli incantatori.
coccio|un pezzo rotto|chi ha rotto il vaso, lo trova per terra;|È un frammento di terracotta.
braccio|una parte del corpo|se è di ferro, nessuno vuole cedere.|Il «braccio di ferro» è la gara a chi piega l’altro.

estrazione|5|IL GENERALE COMICO
risata|una cosa che si sente|Una, si dice, vi seppellirà;|«Una risata vi seppellirà» è un vecchio slogan.
ritirata|una parola della guerra|la batte, chi non vuole più combattere;|«Battere la ritirata» vuol dire dare il segnale di tornare indietro, col tamburo.
satira|una cosa da leggere|ci casca dentro chi ha qualche potere.|È il genere che prende in giro i potenti.

falsacc|1|TEMPORALE NEL BOSCO
lampo|sta in cielo|Dura un istante, e il tuono gli va dietro;|È quello del temporale.
lampone|un frutto|rosso, fra i rovi, macchia dita e labbra.|È il frutto di bosco. Sembra «un grande lampo», ma non c’entra.

falsacc|2|LA CONTESSA
viso|una parte del corpo|Al sole si colora, e poi si trucca;|È la faccia, abbronzata e poi truccata.
visone|un animale|ci lasciava la pelle, per le dame.|È l’animale delle pellicce. Sembra «un gran viso», ma non c’entra.

falsacc|2|SCACCHI DI NATALE
torre|un edificio|A Pisa pende, e agli scacchi va dritta;|Quella di Pisa è storta; negli scacchi si muove in linea retta.
torrone|una cosa da mangiare|a Natale, fa lavorare i denti.|È il dolce duro di mandorle. Sembra «una grande torre», ma non c’entra.

falsacc|2|CUCINA DI BORDO
timo|una pianta|È un’erbetta, e l’arrosto ne ha bisogno;|È un’erba che profuma i cibi.
timone|una cosa di mare|chi ce l’ha in mano, dice dove andare.|È quello della nave. Sembra «un gran timo», ma non c’entra.

falsdim|2|L’ORTOLANO DERUBATO
rapa|una verdura|Per spremerla, il suo sangue non lo dà;|«Non si cava sangue da una rapa».
rapina|un delitto|mani in alto, per chi sta dietro il banco.|È quella in banca. Sembra «una piccola rapa», ma non c’entra.

falsdim|1|IL CIRCO DELL’AIA
pulce|un animale|Con un salto, va a vivere sul cane;|È l’insetto che salta.
pulcino|un animale|rompe il guscio, e si mette a pigolare.|È il figlio della gallina. Sembra «una piccola pulce», ma non c’entra.

falsdim|2|ALITO DA PENSATORE
mente|serve per pensare|Chi ce l’ha fredda, non perde la testa;|«A mente fredda» vuol dire con calma.
mentina|una caramella|si scioglie in bocca a chi vuol dare un bacio.|Rinfresca l’alito. Sembra «una piccola mente», ma non c’entra.

falsdim|2|SOTTOSUOLO MUSICALE
canto|una cosa che si sente|Cento ne scrisse Dante, uno per volta;|La Divina Commedia ne ha cento.
cantina|un luogo chiuso|sta sotto a tutti, e invecchia bene il rosso.|È sotto la casa, e il rosso è il vino. Sembra «un piccolo canto», ma non c’entra.

falsvez|3|TIPO CORNUTO
cervo|un animale|Ha un palco in testa, e mai nessun teatro;|Il palco è il nome delle sue corna ramificate.
cervello|una parte del corpo|chi se lo spreme, trova le risposte.|«Spremersi il cervello» vuol dire pensarci bene. Non è un piccolo cervo.

falsvez|1|DOMENICA AL PARCO
panca|un sedile|Al parco, è di chi vuole riposare;|È il sedile di legno.
pancetta|una cosa da mangiare|con l’uovo, e il pecorino, va in padella.|È quella della carbonara di casa. Non è una piccola panca.
`;
let memo;
// → [{ id, t, d, ti, P: [parole], te: [temi], v: [[righe]], s: [spiegazioni] }]
export const VERSI = () => memo ??= TESTO.trim().split(/\n\s*\n/).map(b => { const [h, ...R] = b.split('\n'), [t, d, ti] = h.split('|'), Q = R.map(r => r.split('|')); return { t, d: +d, ti, P: Q.map(q => q[0]), te: Q.map(q => q[1]), v: Q.map(q => q[2].split(' / ')), s: Q.map(q => q[3]) }; }).map(g => ({ ...g, id: `v:${g.t}:${g.P.map(w => w.toLowerCase()).join('-')}`, k: 'versi' }));
