// La stanza che cresce: luoghi con i loro posti, e le cose da aggiungere. tipo|nome|ricetta (che cosa se ne percepisce)
export const LUOGHI = [
  { id: 'mare', n: 'Una casa sul mare', t: 'Una stanza sola, con il pavimento di legno chiaro. Fuori si sente l’acqua.', P: ['accanto alla porta', 'sotto la finestra', 'sul tavolo', 'in fondo a destra', 'vicino al letto', 'sulla mensola', 'nell’angolo a sinistra', 'al centro del pavimento', 'dietro la tenda', 'appena fuori, sulla veranda'] },
  { id: 'soffitta', n: 'Una soffitta', t: 'Il tetto scende da una parte. Si sta in piedi solo nel mezzo. C’è un lucernario.', P: ['in cima alla scala', 'sotto il lucernario', 'dove il tetto è più basso', 'sulla trave', 'accanto al baule', 'contro la parete di mattoni', 'nell’angolo in ombra', 'al centro, dove si sta in piedi', 'dietro la porta', 'sul davanzale'] },
  { id: 'giardino', n: 'Un giardino chiuso', t: 'Quattro muri, un cancello, un albero solo. Il cielo è un quadrato.', P: ['accanto al cancello', 'sotto l’albero', 'sul ramo più basso', 'contro il muro al sole', 'contro il muro in ombra', 'sulla panca di pietra', 'vicino alla fontana', 'nell’erba alta', 'sul sentiero', 'in cima al muro'] },
  { id: 'cabina', n: 'La cabina di una barca', t: 'Tutto è piccolo, e ha il suo posto. Ogni tanto il pavimento si inclina.', P: ['ai piedi della scaletta', 'sulla cuccetta', 'sotto l’oblò', 'sul tavolo che si ripiega', 'appeso al soffitto', 'nel ripostiglio', 'accanto alla lampada', 'dietro la tendina', 'sul gradino', 'sopra, sul ponte'] },
  { id: 'biblio', n: 'Una biblioteca', t: 'Una sala tonda, con i libri fino al soffitto e una scala su rotelle.', P: ['sulla soglia', 'in cima alla scala su rotelle', 'sul leggio', 'sul tappeto', 'nello scaffale più basso', 'nello scaffale più alto', 'accanto alla poltrona', 'sotto il lampadario', 'sul davanzale', 'dietro la porticina'] },
  { id: 'cucina', n: 'Una cucina di campagna', t: 'Un tavolo grande, le pareti bianche, una porta che dà sul cortile.', P: ['sul tavolo grande', 'accanto alla stufa', 'sul davanzale', 'appeso alla parete', 'nella credenza', 'sotto il tavolo', 'vicino alla porta del cortile', 'sull’acquaio', 'sulla sedia in fondo', 'appena fuori, nel cortile'] },
];
export const COSE = `
luce|una lampada verde|Il paralume è di vetro. Fa un cerchio di luce stretto, e il resto resta fuori.
luce|una candela in un bicchiere|La fiamma trema a ogni passo, e l’ombra del bicchiere trema con lei.
luce|una striscia di sole|È larga una mano, e dentro ci passa la polvere, piano.
luce|una lanterna di ferro|I buchi disegnano puntini sul muro. Se la tocchi, i puntini girano.
luce|un filo di lucine|Sono undici. Una è bruciata, la quarta.
suono|un orologio che ticchetta|È rotondo e pesante. Ogni tanto sembra saltare un secondo.
suono|una radio bassa|Una voce che non si capisce, e una canzone che riconosci a metà.
suono|una finestra che cigola|Due note: una all’andata, una al ritorno.
suono|un campanello appeso|Suona solo quando nessuno lo guarda, per un filo d’aria.
suono|una pentola che borbotta|Il coperchio batte tre volte, si ferma, batte ancora.
odore|un mazzo di lavanda|È secca. Se la sfiori perde un granello, e l’odore si allarga.
odore|una scatola di sigari vuota|Legno dolce e tabacco vecchio. Dentro c’è un bottone.
odore|un’arancia sbucciata|La buccia è rimasta intera, in un ricciolo solo.
odore|del pane sotto un panno|È ancora tiepido. Il panno è a righe blu.
odore|una giacca bagnata|Lana e pioggia. Gocciola, e sotto si è fatto uno scuro.
oggetto|un tappeto rosso|È consumato al centro, dove tutti hanno girato intorno a qualcosa.
oggetto|uno specchio con la cornice storta|Pende di un dito verso destra. Tutto, dentro, sembra scivolare.
oggetto|una sedia blu|La vernice è scrostata sul bordo, e sotto è gialla.
oggetto|un pianoforte chiuso|Sul coperchio c’è un segno tondo, lasciato da un bicchiere.
oggetto|una valigia con le etichette|Quattro città. Una è scritta sbagliata.
oggetto|un vaso senza fiori|È pesante, grigio, freddo anche d’estate.
oggetto|una coperta a quadri|È piegata in tre, male, da qualcuno che aveva fretta.
oggetto|una mappa appesa|C’è una puntina rossa, in mezzo al mare.
oggetto|una scacchiera con una partita a metà|Tocca al bianco. Il cavallo è fuori posto.
oggetto|un ombrello giallo|È aperto, ad asciugare, e occupa più spazio di quanto dovrebbe.
oggetto|una bottiglia con dentro una nave|La nave ha una vela sola, e pende.
oggetto|un paio di stivali|Uno è in piedi, l’altro si è seduto.
oggetto|un telefono nero|La cornetta pesa. Dentro c’è il rumore del mare, o della linea.
presenza|un gatto grigio|Dorme, ma un orecchio ti segue.
presenza|una donna anziana che cuce|Non alza gli occhi. Il filo è bianco, e non finisce mai.
presenza|un bambino che disegna|È sdraiato a pancia in giù. Batte un piede a tempo.
presenza|un uomo che guarda fuori|Vedi solo la schiena, e le mani dietro la schiena.
presenza|un uccello che è entrato|È piccolo e marrone. Sta fermissimo, sperando di non essere visto.
presenza|una ragazza che legge|Gira pagina sempre un attimo dopo che te lo aspetti.
presenza|un cane vecchio|Ti saluta con la coda, tre colpi, senza alzarsi.
presenza|qualcuno che conosci|Scegli tu chi. Non dice niente: fa cenno di sederti.
tempo|la pioggia sui vetri|Gocce grosse e lente. Una riga d’acqua ha preso una strada tutta sua.
tempo|un filo di fumo|Sale dritto, e a un certo punto cambia idea.
tempo|una pozza d’acqua|Riflette il soffitto. Ogni tanto cade una goccia, e il soffitto si rompe.
tempo|una corrente fredda|Arriva alle caviglie, e non si capisce da dove.`.trim().split('\n').map((r, i) => { const [k, n, t] = r.split('|'); return { id: 'c' + i, k, n, t }; });
export const TIPI = { luce: ['Luce', 'immagine'], suono: ['Suono', 'suono'], odore: ['Odore', 'odore'], oggetto: ['Oggetto', 'immagine'], presenza: ['Presenza', 'emozione'], tempo: ['Tempo', 'corpo'] };
