export const ARG = ['acqua', 'bestie', 'forza', 'cibo', 'fuoco', 'strade'];
export const RUOLI = ['fa il pescatore da quarant’anni', 'fa il guardiacaccia', 'lavora in ferriera', 'cucina per le nozze', 'fa il carbone nel bosco', 'porta la posta a piedi'];
// tema: titolo, invito, imprese (argomento | grandezza | testo)
export const TEMI = `La tempesta#Raccontate la vostra tempesta, quella vera.
0|2|ho remato tutta la notte
0|4|ho svuotato la barca con un cappello
0|6|ho tenuto il timone con i denti
0|9|ho raddrizzato la barca a nuoto
0|12|ho fatto il giro dell’isola reggendomi all’ancora
1|3|ho preso un pesce al volo
1|7|ho cavalcato uno storione fino al porto
1|10|ho fatto da guida a una balena che si era persa
2|5|ho sollevato l’albero maestro
2|8|ho tirato a riva la nave con una corda
2|11|ho spinto lo scoglio due metri più in là
3|3|ho fritto le sardine sul ponte
3|6|ho cenato con l’onda che mi salava la zuppa
4|5|ho acceso la lanterna con un fulmine
4|9|ho riparato il faro con il fulmine dentro
5|4|ho trovato la rotta annusando il vento
5|8|ho tirato fuori dalla nebbia undici navi, una per una
Il valico#Tutti hanno passato quel valico. Come l’avete passato voi?
5|2|ho passato il valico in giornata
5|5|ho trovato la strada sotto tre metri di frana
5|8|ho portato di là un pianoforte
5|11|ho spostato il valico più a valle, che era scomodo
1|3|ho parlato a un lupo finché se n’è andato
1|6|ho dormito fra due orsi per stare al caldo
1|10|ho insegnato la strada alle aquile
2|4|ho portato il mulo sulle spalle
2|7|ho fermato una frana con la schiena
2|12|ho fatto cadere un masso che adesso è un paese
0|4|ho attraversato il torrente in piena
0|8|ho bevuto il torrente per passare all’asciutto
3|3|ho diviso una crosta di pane in quaranta
3|7|ho nutrito un reggimento con una rapa
4|5|ho acceso il fuoco sfregando due pietre bagnate
4|9|ho scaldato la valle con un solo ceppo
La bestia del bosco#Chi l’ha vista, la bestia del bosco? E com’era?
1|2|ho visto le impronte della bestia
1|5|ho guardato la bestia negli occhi e ha abbassato i suoi
1|8|ho tolto una spina alla bestia e mi ha detto grazie
1|12|ho cavalcato la bestia fino in chiesa
2|4|ho piegato un’inferriata per uscire dalla tana
2|7|ho tenuto la bestia per la coda fino all’alba
2|10|ho sradicato una quercia per farle il solletico
3|3|le ho lanciato il mio formaggio
3|6|ho cucinato per la bestia, e ha chiesto il bis
3|9|la bestia mi ha lasciato la ricetta
4|4|l’ho tenuta lontana con un fiammifero
4|8|ho spento con il mantello l’incendio di mezzo bosco
5|3|ho seguito le tracce per sei valli
5|7|ho corso più veloce di lei, in salita
0|5|ho passato il fiume tenendo il fucile asciutto fra i denti
0|9|ho aspettato sul fondo dello stagno per un’ora
Il banchetto#Il più grande banchetto della vostra vita. Chi comincia?
3|2|ho mangiato un’oca intera
3|5|ho finito la polenta di nove persone
3|8|ho mangiato il bue, e poi ho chiesto dell’altro
3|11|ho mangiato la tavola, credendola torrone
2|4|ho portato il calderone pieno, da sala a cucina
2|7|ho aperto le noci di tutti con due dita
2|10|ho retto il soffitto finché non è arrivato il dolce
1|3|ho convinto l’oca a entrare in cucina
1|6|ho fatto servire a tavola dai cani
1|9|ho fatto ballare il bue prima di cuocerlo
0|4|ho bevuto la botte piccola
0|8|ho bevuto la botte grande, e poi il pozzo per togliermi la sete
4|5|ho cotto l’arrosto con il sole e una lente
4|9|ho acceso trecento candele con uno starnuto
5|4|ho portato il pane caldo da due paesi più in là
5|7|ho fatto il giro dei tavoli, e ci ho messo due giorni
La grande strada#Il viaggio più lungo che avete fatto. Senza modestie.
5|2|ho camminato da qui alla città
5|5|ho consumato quattro paia di scarpe e un bastone di ferro
5|8|ho camminato tanto da incontrare la mia schiena
5|12|ho raggiunto il punto dove finisce la strada, e ne ho aggiunto un pezzo
1|3|ho viaggiato su un’oca selvatica fino al lago
1|6|ho barattato il cavallo con un cervo, e ci ho guadagnato
1|9|ho guidato un carro tirato da sei cinghiali
2|4|ho tirato il carro al posto del bue
2|7|ho portato la carrozza sulla testa, con dentro il vescovo
2|10|ho girato un ponte che andava dalla parte sbagliata
0|4|ho passato il mare a piedi, con la bassa marea
0|9|ho passato il mare a piedi, con l’alta marea
3|3|ho vissuto un mese di more
3|6|ho pagato l’albergo con una frittata sola
4|5|ho dormito dentro un camino acceso
4|8|ho attraversato una foresta in fiamme per fare prima`.split('\n').reduce((a, l) => { if (l.includes('#')) { const [n, q] = l.split('#'); a.push({ n, q, imp: [] }); } else { const [t, g, x] = l.split('|'); a.at(-1).imp.push({ t: +t, g: +g, x }); } return a; }, []);
// dimensione | valore | grandezza | testo: due valori diversi della stessa riga non possono essere veri nella stessa avventura
export const DET = `s|0|2|con un metro di neve per terra
s|0|3|con un gelo che spaccava le campane
s|1|2|con un caldo che bolliva i pozzi
s|1|3|in pieno agosto, con le pietre che fumavano
o|0|2|di notte, senza nemmeno una candela
o|0|1|che era buio pesto
o|1|1|a mezzogiorno in punto
o|1|2|in pieno giorno, davanti a tutti
c|0|2|senza nessuno accanto
c|0|1|e non c’era un’anima per miglia
c|1|1|con mio cognato che guardava
c|1|3|portando in spalla mio cognato
b|0|3|con un braccio rotto
b|0|2|con una mano sola, l’altra era fasciata
b|1|2|usando tutte e due le mani, e meno male che erano sane
p|0|2|a piedi nudi
p|0|3|senza scarpe, che me le avevano rubate
p|1|2|con gli stivali pieni di pietre
p|1|1|con gli stivali nuovi che facevano male
e|0|4|e avevo sette anni
e|0|3|ed ero ancora alle elementari
e|1|4|e avevo già ottant’anni
e|1|3|e avevo già i nipoti grandi
f|0|3|senza mangiare da cinque giorni
f|0|2|a stomaco vuoto
f|1|2|appena finito un pranzo di nozze
t|0|3|in meno di un’ora
t|0|2|prima che si freddasse il caffè
t|1|3|per tre giorni di fila
t|1|2|senza fermarmi per una settimana`.split('\n').map(l => { const [d, v, g, x] = l.split('|'); return { d, v: +v, g: +g, x }; });
export const DIM = { s: ['c’era la neve', 'faceva caldo'], o: ['era notte', 'era giorno'], c: ['non c’era nessuno', 'c’era un cognato'], b: ['un braccio fuori uso', 'due mani sane'], p: ['senza scarpe', 'con gli stivali'], e: ['da bambini', 'in tarda età'], f: ['a digiuno', 'a pancia piena'], t: ['in poco tempo', 'per giorni'] };
export const PROVE = [[3, 'Mostro la cicatrice'], [3, 'Tiro fuori il bottone che persi quel giorno'], [4, 'Chiamo l’oste: lui se lo ricorda'], [4, 'Appoggio sul tavolo il dente'], [5, 'Leggo la lettera firmata dal parroco'], [5, 'Entra mio cognato, e conferma'], [2, 'Lo giuro sulla mia vecchia pipa'], [6, 'Apro il giornale di allora, terza pagina']];
