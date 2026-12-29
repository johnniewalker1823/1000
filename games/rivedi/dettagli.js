// Che cosa si vede davvero in ogni carta del mazzo Waite-Smith a colori del 1909, guardata una per una.
// Una domanda per riga: domanda | risposta giusta | altre risposte. Sinistra e destra sono quelle di chi guarda la carta.
export const COLORI = { giallo: '#f0d43c', azzurro: '#7fc0d4', grigio: '#b9aeae', rosso: '#d63226', nero: '#17151c', bianco: '#f7f3ea', verde: '#7f9a45', viola: '#7a4a6c', arancione: '#e8853a' };
const T = `
M0
Di che colore è il cielo?|giallo|azzurro|grigio|arancione
Dove guarda il viandante?|In alto|Il cane|Il precipizio|Chi guarda la carta
Di che colore è il sole?|bianco|giallo|rosso|arancione
Che cosa ha sul cappello?|Una piuma|Una corona|Una stella|Un fiore bianco
M1
Di che colore è il mantello?|rosso|azzurro|verde|viola
Che cosa gli sta sopra la testa?|Un otto coricato|Una stella|Una corona|Un sole
Quale braccio è alzato?|Quello a sinistra|Quello a destra|Tutti e due|Nessuno
Di che colore è il fondo?|giallo|azzurro|grigio|nero
M2
Da che parte sta la colonna nera?|A sinistra|A destra|Sono nere tutte e due|Sono bianche tutte e due
Che cosa ha sul petto?|Una croce|Una stella|Un sole|Una chiave
Di che colore è la veste?|azzurro|rosso|verde|giallo
Che lettere ci sono sulle colonne?|B e J|A e Z|R e C|I e V
M3
Di che cosa è fatta la corona?|Stelle|Foglie|Punte d’oro|Rose
Di che colore è il cuscino a cui si appoggia?|rosso|azzurro|verde|viola
Che cosa c’è a destra, sotto gli alberi?|Una cascata|Un castello|Un leone|Un ponte
Che segno porta il cuore di pietra?|Quello di Venere|Una croce sola|Una stella|Una mezzaluna
M4
Di che colore è il cielo?|arancione|azzurro|giallo|grigio
Che cosa porta sotto la veste?|Un’armatura|Calze rosse|Un’altra veste, bianca|Sandali
Di che colore è la barba?|bianco|nero|rosso|giallo
Quali animali sono scolpiti sul trono?|Arieti|Leoni|Tori|Aquile
M5
Di che colore è la veste?|rosso|bianco|azzurro|viola
Quante persone gli stanno davanti?|Due|Una|Tre|Nessuna
Come sono le chiavi?|Incrociate|Una sopra l’altra, dritte|Appese alla cintura|Nella sua mano
Quale mano è alzata?|Quella a sinistra|Quella a destra|Tutte e due|Nessuna
M6
Chi sta a sinistra?|La donna|L’uomo|Il serpente da solo|Nessuno
Che cosa cresce sull’albero dietro l’uomo?|Fiamme|Mele|Stelle|Rose
Di che colore sono le ali dell’angelo?|rosso|bianco|azzurro|nero
Quante montagne ci sono in fondo?|Una|Due|Tre|Nessuna
M7
Da che parte sta la sfinge nera?|A sinistra|A destra|Sono nere tutte e due|Non c’è: ci sono due cavalli
Che cosa è disegnato sul baldacchino?|Stelle|Gigli|Rose|Mezzelune
Che cosa c’è sulla corona?|Una stella|Una croce|Un sole|Una piuma
Di che colore è il cielo?|giallo|azzurro|grigio|nero
M8
Da che parte sta la spada?|A sinistra|A destra|Sulle ginocchia|Dietro il trono
Di che colore è la veste?|rosso|bianco|azzurro|verde
Come sono gli occhi?|Aperti|Bendati|Chiusi|Rivolti alla bilancia
Come tiene la spada?|Dritta, con la punta in su|Con la punta a terra|Coricata|Nel fodero
M9
Da che parte sta la lanterna?|A sinistra|A destra|Per terra|In cima al bastone
Che cosa c’è ai suoi piedi?|Neve|Erba|Acqua|Un pavimento
Come tiene la testa?|Bassa|Alta|Girata di spalle|Appoggiata alla mano
Di che colore è il bastone?|giallo|rosso|nero|bianco
M10
Di che colore è la ruota?|arancione|azzurro|giallo|grigio
Che cosa tiene la sfinge?|Una spada|Un libro|Una chiave|Una coppa
Che cosa hanno i quattro animali negli angoli?|Un libro|Una spada|Una corona|Una coppa
Da che parte sta il serpente?|A sinistra|A destra|In cima|Al centro della ruota
M11
Di che colore è il leone?|rosso|giallo|bianco|nero
Di che colore è la veste?|bianco|azzurro|rosso|verde
Che cosa ha la donna sopra la testa?|Un otto coricato|Una stella|Un sole|Una mezzaluna
Di che colore è il cielo?|giallo|azzurro|grigio|nero
M12
Di che colore sono le calze?|rosso|azzurro|giallo|verde
Dove sono le mani?|Dietro la schiena|Giunte sul petto|Penzolano in giù|Sul viso
Di che colore è la giacca?|azzurro|rosso|giallo|verde
Com’è il legno?|Ha foglie vive|È secco e nudo|È una trave di pietra|È in fiamme
M13
Di che colore è il cavallo?|bianco|nero|grigio|rosso
Che cosa c’è sulla bandiera?|Un fiore|Un teschio|Una croce|Una stella
Da che parte va il cavallo?|Verso destra|Verso sinistra|Viene verso chi guarda|È fermo di spalle
Di che colore è l’armatura?|nero|grigio|rosso|bianco
M14
Di che colore sono le ali?|rosso|bianco|azzurro|giallo
Dove sono i piedi?|Uno nell’acqua e uno a terra|Tutti e due nell’acqua|Tutti e due a terra|Sospesi in aria
Che cosa ha sul petto?|Un triangolo|Una croce|Un cuore|Una chiave
Che cosa c’è in fondo al sentiero?|Una luce|Un castello|Una torre|Un ponte
M15
Di che colore è il fondo?|nero|rosso|grigio|arancione
Come sono le ali?|Da pipistrello|Da aquila|Da farfalla|Non ne ha
Che cosa ha sopra la fronte?|Una stella rovesciata|Una corona|Una fiamma|Una mezzaluna
Come tiene la fiaccola?|Rivolta in giù|Rivolta in su|Spenta|La tiene l’uomo
M16
Di che colore è il cielo?|nero|azzurro|rosso|grigio
Quante persone cadono?|Due|Una|Tre|Quattro
Da che parte arriva il fulmine?|Da destra|Da sinistra|Dal basso|Dritto dall’alto
Quante finestre ha la torre?|Tre|Una|Due|Cinque
M17
Quante stelle ci sono in tutto?|Otto|Sette|Sei|Dodici
Di che colore è la stella grande?|giallo|bianco|azzurro|rosso
Com’è la donna?|Con un ginocchio a terra|In piedi|Seduta|Stesa
Da che parte sta l’albero con l’uccello?|A destra|A sinistra|Al centro|Non c’è
M18
Quale animale esce dall’acqua?|Un gambero|Un pesce|Un serpente|Una rana
Quante torri ci sono?|Due|Una|Tre|Nessuna
Che cosa cade dalla luna?|Gocce|Stelle|Foglie|Niente
Di che colore è il cielo?|azzurro|nero|viola|giallo
M19
Di che colore è la bandiera?|rosso|giallo|azzurro|bianco
Di che colore è il cavallo?|bianco|nero|rosso|giallo
Che cosa c’è dietro il muro?|Girasoli|Rose|Un castello|Il mare
Quanti bambini ci sono?|Uno|Due|Tre|Nessuno
M20
Di che colore è la croce sulla bandiera?|rosso|nero|azzurro|giallo
Di che colore sono i corpi?|grigio|bianco|arancione|azzurro
Che cosa c’è in fondo?|Montagne con la neve|Una città|Un bosco|Due torri
Che cosa fa l’angelo?|Suona|Prega|Scrive|Versa acqua
M21
Di che colore sono i nastri della ghirlanda?|rosso|azzurro|giallo|bianco
Chi c’è nell’angolo in alto a destra?|L’aquila|Il leone|Il toro|Il volto umano
Di che colore è la fascia della donna?|viola|rosso|bianco|verde
Chi c’è nell’angolo in basso a sinistra?|Il toro|Il leone|L’aquila|Il volto umano
b1
Da che parte esce la mano?|Da destra|Da sinistra|Dal basso|Dall’alto
Di che colore è il cielo?|grigio|azzurro|giallo|nero
Che cosa c’è sulla collina?|Un castello|Un albero|Una croce|Un cavallo
b2
Di che colore è il cappello?|rosso|verde|nero|giallo
Che cosa tiene nella mano libera?|Un mappamondo|Una lettera|Un uccello|Una coppa
Da che parte guarda?|A sinistra|A destra|Verso chi guarda|In alto
Che cosa si vede oltre il muro?|Il mare|Una città|Un deserto|Un bosco fitto
b3
Come si vede l’uomo?|Di spalle|Di fronte|Di profilo|Seduto
Di che colore è il cielo?|giallo|azzurro|grigio|nero
Da che parte sta il bastone che tiene?|A destra|A sinistra|Davanti a lui, al centro|Non ne tiene nessuno
b4
Che cosa è appeso ai bastoni?|Una ghirlanda|Una bandiera|Una lanterna|Una tenda
Che cosa alzano le due persone?|Mazzi di fiori|Coppe|Bastoni|Bandiere
Di che colore è il cielo?|giallo|azzurro|grigio|arancione
Di che colore è il tetto a punta?|rosso|azzurro|verde|nero
b5
Quante persone ci sono?|Cinque|Quattro|Sei|Tre
Di che colore è il cielo?|azzurro|giallo|grigio|nero
Che cosa hanno in mano?|Un bastone ciascuno|Bastoni e scudi|Solo uno ha il bastone|Spade
b6
Da che parte va il cavallo?|Verso destra|Verso sinistra|Viene verso chi guarda|Si allontana
Di che colore è il mantello?|rosso|verde|azzurro|nero
Di che colore è il cavallo?|bianco|nero|rosso|grigio
Che cosa ha in testa il cavaliere?|Una corona d’alloro|Un elmo|Un cappello con la piuma|Niente
b7
Di che colore è la tunica?|verde|rosso|azzurro|giallo
Quanti bastoni salgono dal basso?|Sei|Cinque|Quattro|Otto
Dove sta l’uomo?|Più in alto degli altri|In una fossa|Dietro un muro|Su un cavallo
b8
Quante persone ci sono?|Nessuna|Una|Due|Tre
Da che parte scendono i bastoni?|Verso destra|Verso sinistra|Dritti in giù|Salgono
Che cosa c’è in basso?|Campi e un fiume|Il mare|Una città|Un deserto
b9
Che cosa ha sulla fronte?|Una fascia|Una corona|Un elmo|Un cappello
Quanti bastoni stanno dietro di lui?|Otto|Sei|Sette|Dieci
Di che colore è il cielo?|azzurro|giallo|grigio|nero
b10
Da che parte cammina?|Verso destra|Verso sinistra|Verso chi guarda|È fermo
Che cosa c’è in fondo?|Case|Il mare|Montagne|Un cavallo
Come porta i bastoni?|Stretti fra le braccia|Sulle spalle|Su un carro|Li trascina
b11
Che cosa ha sul cappello?|Una piuma|Una stella|Un fiore|Una fibbia
Dove guarda?|La cima del bastone|A terra|Chi guarda la carta|Indietro
Che cosa c’è in fondo?|Montagne|Il mare|Un castello|Un bosco
b12
Che cosa fa il cavallo?|Si impenna|È fermo|Beve|Si allontana al passo
Da che parte guarda il cavallo?|A sinistra|A destra|Verso chi guarda|Indietro
Di che colore sono le piume sull’elmo?|rosso|bianco|azzurro|verde
Di che colore è la tunica?|giallo|rosso|azzurro|bianco
b13
Quale animale ha davanti ai piedi?|Un gatto|Un cane|Una salamandra|Un coniglio
Di che colore è il gatto?|nero|bianco|grigio|arancione
Che fiore tiene?|Un girasole|Una rosa|Un giglio|Un’iris
Di che colore è la veste?|giallo|rosso|verde|azzurro
b14
Da che parte guarda?|A sinistra|A destra|Verso chi guarda|In basso
Quale animaletto c’è per terra?|Una salamandra|Un gatto|Una lumaca|Un coniglio
Di che colore è la veste?|rosso|giallo|azzurro|bianco
c1
Che cosa porta la colomba?|Un disco con la croce|Un ramo d’ulivo|Una lettera|Un anello
Che cosa galleggia sull’acqua?|Ninfee|Una barca|Pesci|Petali di rosa
Da che parte esce la mano?|Da destra|Da sinistra|Dal basso|Dall’alto
Di che colore è il cielo?|grigio|azzurro|giallo|nero
c2
Chi sta a sinistra?|La donna|L’uomo|Un bambino|Il leone
Di che colore è il leone con le ali?|rosso|giallo|bianco|nero
Che cosa ha la donna in testa?|Una corona di foglie|Un velo|Un cappello|Una corona d’oro
c3
Quante ragazze ci sono?|Tre|Due|Quattro|Cinque
Come si vede quella al centro?|Di spalle|Di fronte|Seduta|Di profilo, in ginocchio
Che cosa c’è per terra?|Frutti e zucche|Coppe rovesciate|Rose|Un cane
c4
Come tiene le braccia?|Incrociate|Aperte|Alzate|Dietro la testa
Da dove arriva la quarta coppa?|Da una nuvola|Dall’albero|Dall’acqua|Da un’altra persona
Quante coppe sono per terra?|Tre|Due|Quattro|Nessuna
Di che colore è il cielo?|azzurro|grigio|giallo|nero
c5
Quante coppe sono rovesciate?|Tre|Due|Una|Cinque
Di che colore è il mantello?|nero|rosso|azzurro|grigio
Che cosa c’è sul fiume?|Un ponte|Una barca|Un mulino|Un cigno
c6
Che cosa c’è dentro le coppe?|Fiori|Frutti|Monete|Vino
Che cosa ha in testa il ragazzo?|Un cappuccio rosso|Un cappello di paglia|Una corona|Niente
Quante coppe ci sono in fila davanti?|Quattro|Tre|Due|Sei
c7
Come si vede l’uomo?|Di spalle, in ombra|Di fronte|Seduto|Steso
Che cosa esce dalla coppa in alto a destra?|Un serpente|Un drago|Una testa|Un castello
Che cosa copre la figura al centro in alto?|Un velo|Un’armatura|Una nuvola|Fiamme
Su che cosa stanno le coppe?|Nuvole|Un tavolo|Rocce|Un muro
c8
Di che colore è il mantello?|rosso|nero|azzurro|giallo
Come si vede l’uomo?|Di spalle, che se ne va|Di fronte, che arriva|Seduto sulla riva|Steso
Quante coppe ci sono nella fila sopra?|Tre|Due|Quattro|Cinque
Che cosa ha la luna?|Un volto|Un anello|Tre stelle vicino|Una nuvola davanti
c9
Di che colore è il cappello?|rosso|nero|verde|giallo
Come tiene le braccia?|Incrociate|Aperte|Alzate|Sulle ginocchia
Di che colore è la tenda dietro?|azzurro|rosso|verde|viola
Dove sta seduto?|Su una panca|Su un trono|Per terra|Su una botte
c10
Dove stanno le coppe?|Sull’arcobaleno|Per terra|Sul tetto|Nelle mani
Che cosa fanno i bambini?|Ballano|Dormono|Mangiano|Corrono verso la casa
Di che colore è il tetto della casa?|rosso|giallo|azzurro|nero
c11
Che cosa esce dalla coppa?|Un pesce|Un serpente|Un fiore|Un uccello
Di che colore è il cappello?|azzurro|rosso|giallo|verde
Che cosa c’è dietro?|Il mare|Un castello|Un bosco|Un muro
c12
Che cosa c’è sull’elmo?|Ali|Una piuma rossa|Corna|Una stella
Da che parte va?|Verso destra|Verso sinistra|Verso chi guarda|Si allontana
Come va il cavallo?|Al passo|Al galoppo|È impennato|È sdraiato
c13
Dove guarda?|La coppa|Il mare|Chi guarda la carta|Il cielo
Com’è la coppa?|Chiusa, con due angeli ai lati|Aperta e piena di fiori|Rovesciata|Con un pesce
Che cosa c’è ai suoi piedi?|Sassi colorati|Un gatto|Rose|Un tappeto
c14
Su che cosa poggia il trono?|Sul mare|Su un prato|Sulla neve|Su una scala
Quale animale salta fuori a sinistra?|Un pesce|Un cavallo|Un cane|Un serpente
Di che colore è la nave?|rosso|nero|bianco|giallo
s1
Che cosa c’è in cima alla spada?|Una corona|Una colomba|Una stella|Un cuore
Da che parte esce la mano?|Da sinistra|Da destra|Dal basso|Dall’alto
Che cosa pende dalla corona?|Due rami|Una bandiera|Una catena|Due campane
s2
Come tiene le braccia?|Incrociate sul petto|Aperte|Lungo i fianchi|Alzate sopra la testa
Che cosa c’è in cielo?|Una falce di luna|Il sole|Tre stelle|Una nuvola nera
Che cosa c’è dietro di lei?|Il mare|Un muro|Un castello|Un bosco
Di che colore è la veste?|bianco|rosso|azzurro|nero
s3
Che tempo fa?|Piove|C’è il sole|Nevica|È notte serena
Quante persone ci sono?|Nessuna|Una|Due|Tre
Di che colore è il cuore?|rosso|nero|viola|bianco
s4
Come tiene le mani?|Giunte|Lungo i fianchi|Sulla spada|Dietro la testa
Quante spade stanno sul muro?|Tre|Due|Quattro|Nessuna
Da che parte sta la testa?|A destra|A sinistra|Non si vede|Verso chi guarda
Di che cosa è fatta la finestra?|Vetri colorati|Vetro bianco|Una grata|È murata
s5
Di che colore sono i capelli?|rosso|nero|bianco|giallo
Quante spade sono per terra?|Due|Tre|Una|Cinque
Di che colore è la tunica?|verde|rosso|azzurro|giallo
Che cosa fanno gli altri due?|Se ne vanno|Combattono|Dormono|Ridono
s6
Come si vede il barcaiolo?|Di spalle|Di fronte|Seduto|Non c’è
Quante persone ci sono sulla barca?|Tre|Due|Una|Quattro
Dove stanno le spade?|Piantate nella barca|In acqua|Sulla riva|Nelle mani del barcaiolo
s7
Quante spade lascia indietro?|Due|Tre|Una|Nessuna
Di che colore è il cielo?|giallo|azzurro|nero|grigio
Dove guarda l’uomo?|Indietro|Avanti|In alto|Le proprie mani
Che cosa c’è in fondo a destra?|Tende|Una nave|Un castello|Montagne con la neve
s8
Di che colore è la veste?|rosso|bianco|azzurro|nero
Quante spade ci sono a sinistra?|Tre|Quattro|Due|Nessuna
Che cosa c’è in alto, in fondo?|Un castello|Una nave|La luna|Un cavaliere
s9
Come tiene le mani?|Sul viso|Giunte|Sulla coperta|Alzate
Di che colore è il fondo?|nero|azzurro|grigio|giallo
Che fiori ci sono sulla coperta?|Rose|Gigli|Girasoli|Ninfee
Verso dove puntano le spade sul muro?|Verso destra|Verso sinistra|In basso|In alto
s10
Di che colore è il cielo in alto?|nero|azzurro|rosso|grigio
Da che parte sta la testa?|A destra|A sinistra|Non si vede|Verso chi guarda
Di che colore è il drappo addosso all’uomo?|rosso|nero|bianco|azzurro
s11
Con quante mani tiene la spada?|Due|Una|Nessuna: è a terra|La tiene sulla spalla
Da che parte guarda?|A sinistra|A destra|In alto|Verso chi guarda
Che cosa vola in alto?|Uccelli|Foglie|Farfalle|Niente
s12
Da che parte corre?|Verso sinistra|Verso destra|Verso chi guarda|Si allontana
Di che colore è il pennacchio?|rosso|bianco|azzurro|nero
Come sono gli alberi?|Piegati dal vento|Dritti|In fiore|Non ce ne sono
s13
Da che parte guarda?|A destra|A sinistra|Verso chi guarda|In basso
Quanti uccelli ci sono in cielo?|Uno|Due|Cinque|Nessuno
Che cosa è scolpito sul fianco del trono?|Una testa di bambino|Un leone|Un ariete|Una croce
Dove stanno le nuvole?|In basso|Solo in alto|Coprono tutto|Non ci sono
s14
Dove guarda?|Verso chi guarda|A sinistra|A destra|La spada
Di che colore è la veste?|azzurro|rosso|bianco|verde
Quali animali decorano il trono?|Farfalle|Leoni|Arieti|Serpenti
d1
Da che parte esce la mano?|Da sinistra|Da destra|Dal basso|Dall’alto
Che cosa c’è fra i cespugli?|Un’apertura ad arco|Una statua|Una fontana|Un cane
Di che colore sono i gigli?|bianco|giallo|rosso|viola
d2
Di che colore è il nastro?|verde|rosso|giallo|azzurro
Che cosa c’è sul mare?|Navi|Un’isola|Un pesce che salta|Un ponte
Com’è il cappello?|Alto e rosso|Basso e verde|Con una piuma|Non ce l’ha
d3
Dove sta il ragazzo che lavora?|In piedi su una panca|Seduto per terra|Su una scala|In ginocchio
Quante persone ci sono?|Tre|Due|Quattro|Una
Che posto è?|L’interno di una chiesa|Una bottega|Una piazza|Una cantina
d4
Che cosa c’è dietro?|Una città|Il mare|Un bosco|Un muro
Quante monete tiene sotto i piedi?|Due|Una|Tre|Nessuna
Che cosa ha in testa?|Una corona, e sopra una moneta|Un cappello|Un elmo|Un cappuccio
d5
Che tempo fa?|Nevica|Piove|C’è il sole|C’è vento e basta
Che cosa usa l’uomo per camminare?|Due stampelle|Un bastone solo|Un carretto|Niente
Quante monete ci sono nella finestra?|Cinque|Tre|Quattro|Nessuna
Come sono i piedi della donna?|Scalzi|Con stivali|Con sandali d’oro|Non si vedono
d6
Che cosa tiene il ricco nella mano a destra?|Una bilancia|Una borsa|Una spada|Un libro
Di che colore è il mantello del ricco?|rosso|azzurro|verde|nero
Come sono i due poveri?|In ginocchio|In piedi|Stesi a terra|Seduti a tavola
d7
Di che colore è la tunica?|arancione|verde|azzurro|rosso
Quante monete ci sono sul cespuglio?|Sei|Cinque|Sette|Tre
Come sta il contadino?|Appoggiato alla zappa|Chino a raccogliere|Seduto|Che zappa
d8
Dove sta seduto?|Su una panca|Per terra|Su un trono|Sta in piedi
Di che colore sono le calze?|rosso|azzurro|verde|bianco
Che cosa c’è in fondo a sinistra?|Una città|Il mare|Una montagna|Un cavallo
d9
Che cosa ha sulla mano?|Un falco|Una colomba|Un gatto|Una coppa
Quale animaletto c’è per terra?|Una lumaca|Un coniglio|Una salamandra|Un topo
Che cosa cresce dietro di lei?|Uva|Grano|Rose|Mele
Di che colore è il cappello?|rosso|verde|azzurro|bianco
d10
Quanti cani ci sono?|Due|Uno|Tre|Nessuno
Di che colore sono i capelli del vecchio?|bianco|nero|rosso|giallo
Chi sta vicino ai cani?|Un bambino|Un soldato|Un mercante|Nessuno
Che cosa si vede attraverso l’arco?|Una torre|Il mare|Una nave|La luna
d11
Che cosa guarda?|La moneta|Le montagne|Chi guarda la carta|I propri piedi
Di che colore è la tunica?|verde|rosso|azzurro|giallo
Di che colore è il cappello?|rosso|verde|nero|bianco
d12
Di che colore è il cavallo?|nero|bianco|rosso|grigio
Come sta il cavallo?|Fermo|Al galoppo|Impennato|Che beve
Da che parte guarda il cavaliere?|A destra|A sinistra|Verso chi guarda|Indietro
Di che colore è il cielo?|giallo|azzurro|grigio|nero
d13
Quale animale c’è in basso a destra?|Un coniglio|Un gatto|Una lumaca|Un cane
Che fiori ci sono sopra di lei?|Rose|Girasoli|Gigli|Ninfee
Dove guarda?|La moneta|Il coniglio|Chi guarda la carta|Il cielo
Di che colore è la veste?|rosso|azzurro|giallo|bianco
d14
Quali animali sono scolpiti sul trono?|Tori|Arieti|Leoni|Aquile
Che frutti ci sono sulla veste?|Uva|Mele|Melagrane|Limoni
Che cosa c’è in fondo a destra?|Un castello|Il mare|Un ponte|Una nave
Di che colore è il cielo?|giallo|azzurro|grigio|nero`;
export const DETT = {}; let k = null; for (const r of T.trim().split('\n')) { if (!r.includes('|')) DETT[k = r] = []; else { const [q, ...O] = r.split('|'); DETT[k].push({ q, O, col: O.every(o => COLORI[o]) }); } }
