// La scuola. Pagine: { h, t } testo · { es, t } esempio animato · { x, m } esercizio: t = dove si taglia, g = che gioco è, s = il segnale, w = scrivi la parola · { q } allenamento sulle sigle
// Regole lette in en.wikipedia.org, «Cryptic crossword» e «Crossword abbreviations» (26 dicembre 2026).
export const SEZIONI = ['Le basi', 'Un gioco alla volta', 'Gli attrezzi', 'Lo schema'];
export const LEZ = [
  { s: 0, n: 'Due strade, una parola', P: [
    { h: 'Non è una frase', t: 'Una definizione criptica sembra una frase normale. Non lo è: è un’istruzione in codice.\n\nDentro ci sono sempre due cose: una <b>definizione</b> vera, come in un cruciverba qualsiasi, e un <b>gioco di parole</b> che costruisce la stessa soluzione lettera per lettera. In fondo, il numero di lettere.' },
    { es: 'KEYBOARD', t: 'Guarda come si smonta. Tocca Avanti a ogni passo.' },
    { h: 'Perché è più facile di quanto sembra', t: 'La soluzione è detta due volte, in due modi diversi. Quando le due strade arrivano alla stessa parola, è quella: non serve chiedere conferma.\n\n«Type of tree», tre lettere, può essere quasi qualunque albero. Qui invece la parola giusta è una sola.\n\nOgni parola inglese si può <b>toccare</b> per vedere che cosa vuol dire.' },
    { x: 'PASSPORT', m: 'w', t: 'Passare + porto = un documento.' } ] },
  { s: 0, n: 'Dove si taglia', P: [
    { h: 'A un capo della frase', t: 'La definizione sta quasi sempre <b>all’inizio o alla fine</b>, mai in mezzo. Il lavoro vero è trovare il punto del taglio.\n\nFra le due metà a volte c’è una parola di passaggio: for, from, in, is, gives. Non fa parte né dell’una né dell’altra.' },
    { es: 'SEASON', t: 'Qui il taglio cade in un punto dove la frase non farebbe mai una pausa.' },
    { h: 'La parola ha la stessa forma', t: 'La definizione e la soluzione vanno d’accordo: se una è un verbo al passato, lo è anche l’altra; se una è al plurale, anche l’altra. È un modo per scartare subito tante idee.' },
    { x: 'NOTICE', m: 'tw' }, { x: 'NETWORK', m: 'tw' }, { x: 'HEADLINE', m: 'tw' } ] },
  { s: 0, n: 'La superficie inganna', P: [
    { h: 'Una storia che non c’entra', t: 'La <b>superficie</b> è quello che la frase racconta quando la leggi normalmente. Quasi sempre è lì per portarti lontano.\n\nIl trucco più usato sono le parole con due significati. La regola del gioco, scritta nel 1946 da Afrit, che componeva cruciverba, dice: puoi non intendere quello che dici, ma devi dire quello che intendi.' },
    { es: 'TREE', t: 'Un cane? Aspetta.' },
    { h: 'Dizionario della malafede', t: '<b>flower</b> può essere un fiore, o qualcosa che scorre (flow): un fiume.\n<b>lead</b> è piombo, guinzaglio, guidare, la parte principale.\n<b>Nice</b>, a inizio frase, può essere la città: allora si parla francese.\n<b>novel</b> è un romanzo, ma anche «nuovo».\n\nSe una parola ti sembra strana in quel posto, è lì che si nasconde qualcosa.' },
    { x: 'PALM', m: 'tw' }, { x: 'BANK', m: 'tw' } ] },
  { s: 1, n: 'Anagram', P: [
    { h: 'Le lettere si mescolano', t: 'Le lettere da mescolare sono scritte nella frase. Accanto c’è un <b>segnale</b>: una parola che parla di cambiamento, movimento, rottura, disordine.\n\nSegnali tipici: broken, wild, strange, mixed, ruined, dancing, drunk, novel, cooked, possibly.\n\nLa prova: conta. Se vicino al segnale ci sono parole con lo stesso numero di lettere della soluzione, è quasi certo.' },
    { es: 'CANOE', t: 'Conta le lettere di ocean.' }, { x: 'LEMON', m: 'tsw' }, { x: 'BELOW', m: 'sw' }, { x: 'GARDEN', m: 'w' } ] },
  { s: 1, n: 'Charade', P: [
    { h: 'Pezzi in fila', t: 'La soluzione si divide in pezzi, e ogni pezzo ha la sua piccola definizione. Si mettono uno dopo l’altro, come i vagoni.\n\nQui non c’è bisogno di un segnale. A volte una parolina dice l’ordine: with, before, after.' },
    { es: 'CARPET', t: 'Due sinonimi corti, uno dietro l’altro.' }, { x: 'KIDNAP', m: 'tw' }, { x: 'LAPTOP', m: 'tw' }, { x: 'MANAGE', m: 'w' } ] },
  { s: 1, n: 'Container', P: [
    { h: 'Uno dentro l’altro', t: 'Un pezzo entra dentro un altro, o gli sta intorno.\n\nPer entrare: in, inside, enters, held by.\nPer stare intorno: around, about, over, clutching, covering.\n\nAttenzione al verso: chi contiene e chi è contenuto si scambiano facilmente.' },
    { es: 'SPORT', t: 'Un posto intorno alla destra.' }, { x: 'BLAND', m: 'tsw' }, { x: 'SPAIN', m: 'sw' }, { x: 'BOAST', m: 'w' } ] },
  { s: 1, n: 'Hidden word', P: [
    { h: 'È già scritta', t: 'La soluzione è lì, intera, con le lettere in ordine: comincia dentro una parola e spesso finisce in un’altra. Basta non vedere gli spazi.\n\nSegnali: some, part of, in, within, hides, partially.\n\nÈ il gioco più facile e quello che sfugge più spesso. Controllalo sempre per primo.' },
    { es: 'OVEN', t: 'Leggi le due parole di fila, senza spazio.' }, { x: 'ROME', m: 'sw' }, { x: 'VERANDA', m: 'tw' }, { x: 'GRIP', m: 'w' } ] },
  { s: 1, n: 'Reversal', P: [
    { h: 'Al contrario', t: 'Una parola letta all’indietro ne dà un’altra.\n\nSegnali: back, returned, sent back, turned over. Nelle parole verticali anche rising, up, mounted, perché lì si scrive dall’alto in basso: al contrario vuol dire salire.' },
    { es: 'STRESSED', t: 'Otto lettere, da leggere all’indietro.' }, { x: 'EVIL', m: 'sw' }, { x: 'LOOT', m: 'tw' }, { x: 'REWARD', m: 'w' } ] },
  { s: 1, n: 'Homophone', P: [
    { h: 'Stesso suono', t: 'Due parole scritte in modo diverso, ma pronunciate allo stesso modo.\n\nSegnali: tutto ciò che riguarda voce e orecchio. We hear, reportedly, they say, out loud, on the radio, in conversation.\n\nIl segnale sta accanto alla parola che <b>suona</b>, non accanto alla definizione: così si sa quale delle due va scritta. Vale la pronuncia britannica.' },
    { es: 'FLOWER', t: 'Dillo a voce alta.' }, { x: 'MALE', m: 'sw' }, { x: 'TALE', m: 'tw' }, { x: 'PEACE', m: 'w' } ] },
  { s: 1, n: 'Deletion', P: [
    { h: 'Una lettera di meno', t: 'Una parola perde una lettera e ne diventa un’altra.\n\n<b>Beheadment</b>, senza testa: topless, headless, don’t start, after the first.\n<b>Curtailment</b>, senza coda: endless, nearly, almost, unfinished, cut short.\n<b>Senza cuore</b>, cioè senza la lettera di mezzo: heartless.' },
    { es: 'CARE', t: 'Via la testa.' }, { es: 'PLAN', t: 'Via la coda.' }, { es: 'CHAT', t: 'Via il cuore.' }, { x: 'LOWER', m: 'sw' }, { x: 'SPIN', m: 'tsw', t: 'Attenzione: back non è il segnale di un rovescio.' }, { x: 'COST', m: 'w' } ] },
  { s: 1, n: 'Le prime, le ultime, una sì e una no', P: [
    { h: 'Solo certe lettere', t: 'Di ogni parola si prende una lettera sola.\n\nLe <b>prime</b>: initially, at first, starts to, primarily, leaders of.\nLe <b>ultime</b>: ends, in the end, tails, finally.\n<b>Una sì e una no</b>: oddly, odd bits, evenly, regularly.\n\nConta le parole: se sono tante quante le lettere, ci sei.' },
    { es: 'MAP', t: 'Dopo il segnale ci sono tre parole: tre lettere.' }, { x: 'SONG', m: 'tsw' }, { x: 'NEST', m: 'sw' }, { x: 'COLD', m: 'w', t: 'Gli spazi non contano.' } ] },
  { s: 1, n: 'Substitution', P: [
    { h: 'Una lettera per un’altra', t: 'Si trova una parola e le si cambia una lettera: la frase dice quale esce e quale entra. Spesso le due lettere sono abbreviazioni, come R per right e L per left.\n\nLa forma tipica è: X, with A for B. Vuol dire: prendi X e metti A al posto di B.' },
    { es: 'ROAD', t: 'La destra prende il posto della sinistra.' }, { x: 'MOUSE', m: 'tw' }, { x: 'PINE', m: 'w' } ] },
  { s: 1, n: 'Double definition', P: [
    { h: 'Due definizioni', t: 'Niente gioco di lettere: due definizioni una accanto all’altra, per due significati della stessa parola.\n\nNon c’è segnale. L’indizio è la lunghezza: se la definizione è di due o tre parole, quasi sempre è questa.' },
    { es: 'FAIR', t: 'Due parole, due definizioni.' }, { x: 'SPRING', m: 'tw' }, { x: 'MATCH', m: 'tw' }, { x: 'WATCH', m: 'w' } ] },
  { s: 1, n: 'Cryptic definition', P: [
    { h: 'Una sola, ma storta', t: 'Tutta la frase è definizione. Non si taglia niente: si guarda la stessa cosa da un’altra angolazione, come in un indovinello.\n\nSpesso c’è un punto interrogativo, che ammette la battuta. È anche l’unico gioco in cui le lettere non aiutano: servono gli incroci.' },
    { es: 'MOTORWAY', t: 'Marmellata?' }, { x: 'DANCER', m: 'w' }, { x: 'SOCKET', m: 'w' } ] },
  { s: 1, n: '&lit', P: [
    { h: 'Tutto insieme', t: 'Si legge «and lit», cioè «e anche alla lettera». Il nome viene da Ximenes, che scriveva i cruciverba dell’Observer.\n\nQui non si taglia, perché la stessa frase fa due lavori: letta come istruzione costruisce la parola, letta normalmente la descrive. Di solito finisce con un punto esclamativo. È la più rara, e chi scrive cruciverba ne va fiero.' },
    { es: 'STAR', t: 'Prima come istruzione, poi come descrizione.' }, { x: 'RAIN', m: 'sw' }, { x: 'OGRE', m: 'w' } ] },
  { s: 1, n: 'Due giochi insieme', P: [
    { h: 'Combinazioni', t: 'Le parole più lunghe chiedono spesso due giochi: un anagramma più una lettera, un rovescio dentro una charade.\n\nSi procede a pezzi: trova un segnale, risolvi quello, e guarda che cosa resta scoperto. <b>Ogni parola ha un compito</b>: se ne avanza una, manca ancora qualcosa.' },
    { es: 'THREAD', t: 'Un anagramma, e poi una lettera.' }, { x: 'HANDLE', m: 'tw' }, { x: 'SLEEP', m: 'sw' }, { x: 'WINTER', m: 'w' } ] },
  { s: 2, n: 'Le abbreviazioni', P: [
    { h: 'I mattoncini', t: 'Per le lettere che avanzano ci sono abbreviazioni fisse, sempre le stesse: L è learner, la L di chi impara a guidare; P è quiet, il piano della musica; AB è sailor, il marinaio scelto; O è love, lo zero del tennis.\n\nNon hanno un segnale, e all’inizio sembrano arbitrarie. Se ne imparano una ventina e si riconoscono ovunque. Sono tutte in Sigle, da cercare quando vuoi.' },
    { es: 'BRIGHT', t: 'Una lettera e una parola.' }, { x: 'GOLD', m: 'w' }, { x: 'PLATE', m: 'gw' }, { x: 'STABLE', m: 'gw' }, { q: 8 } ] },
  { s: 2, n: 'La punteggiatura mente', P: [
    { h: 'Virgole e punti non contano', t: 'Virgole, punti, due punti, virgolette e maiuscole servono solo alla superficie. Quando smonti la definizione, <b>toglili tutti</b>: possono cadere in mezzo a un pezzo, o separare due parole che lavorano insieme.\n\nDue segni invece dicono la verità: il punto interrogativo (qui c’è un esempio o una battuta) e, a volte, l’esclamativo della &lit.' },
    { es: 'NOMAD', t: 'Un grido, poi un matto.' }, { x: 'TEAM', m: 'gw', t: 'Togli la virgola.' }, { x: 'RADIO', m: 'gsw' } ] },
  { s: 3, n: 'Come si attacca uno schema', P: [
    { h: 'La griglia aiuta', t: 'Lo schema britannico è una grata: metà delle caselle appartiene a due parole, l’altra metà a una sola. Le caselle nere sono simmetriche: se giri il foglio di mezzo giro, il disegno è lo stesso.\n\nOgni parola trovata regala lettere alle altre, e una lettera iniziale vale più di tutte.', f: 'griglia' },
    { h: 'Da dove si comincia', t: '1. Leggile tutte una volta, senza fermarti.\n2. Cerca le <b>nascoste</b>: some, part of, in.\n3. Cerca gli <b>anagrammi</b>: un segnale di disordine e il numero giusto di lettere.\n4. Guarda le più <b>corte</b>: due o tre parole, doppia definizione.\n5. Poi le altre, passando agli incroci appena una parola è sicura.' },
    { h: 'Quando ti fermi', t: 'Prova prima un capo, poi l’altro: quale potrebbe essere la definizione? Leggi la frase al contrario, per rompere la storia. Chiediti che lavoro fa ogni parola.\n\nSe non viene, passa oltre e torna dopo: la soluzione arriva spesso quando non la guardi.\n\nE ogni volta che trovi una parola senza sapere perché, tocca <b>Perché</b>. È lì che si impara.' },
    { schema: 'a1' } ] },
];
export const FONTI = 'Regole ed elenchi: en.wikipedia.org, «Cryptic crossword», «Crossword abbreviations» e «Crossword». Tutte le definizioni sono scritte per questo gioco.';
