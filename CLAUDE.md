# Regole di Mille

Raccolta di giochi per telefono (Android, app installata), in italiano, giocabile senza rete. Valgono per i giochi nuovi e per ogni correzione.

## La regola che viene prima di tutte
**Un difetto segnalato in un gioco va cercato in tutti gli altri, e corretto ovunque ci sia.** Prima si corregge quello segnalato, poi si guardano tutti gli altri della stessa specie (schermata per schermata, non solo il codice), poi si annota qui la regola generale. Una segnalazione è chiusa solo quando il giro è finito.

**È un blocco, non un promemoria:** ogni difetto segnalato si scrive subito in `tests/difetti.json` (il difetto in breve con parole nostre, regola, quali giochi) e per ogni gioco di quella specie si scrive l'esito dopo averlo guardato davvero. Finché ne manca uno, `tools/build.mjs` non pubblica; vale anche per i giochi nuovi. `node tests/difetti.mjs` dice che cosa manca. Mai scrivere un esito per un gioco non controllato.

## Prima si discute
**Se nel messaggio di chi gioca ci sono dubbi, domande o considerazioni aperte, si risponde e si decide insieme prima di cominciare**: niente lavori avviati, niente permessi chiesti. Un «vai» vale per ciò che è già stato discusso.

## Quello che si vede
- **Mai un gioco fatto di etichette.** Un gioco si capisce guardandolo: carte illustrate, personaggi con una faccia o una figura, luoghi disegnati, effetti mostrati con icona grande e numero. Il testo spiega, non sostituisce il disegno. Vale per i mazzi da costruire, per Rioni (quello delle proprietà) e per tutti gli altri.
- Le figure passano da punti comuni (`js/illustra.js` testo → scena, `js/carta.js` carte, `js/cose.js` oggetti al posto delle emoji, `viso()` volti): un domani si sostituiscono con immagini generate cambiando solo lì. Mai figure sparse nei singoli giochi quando basta una comune.
- **Niente emoji del telefono** come illustrazioni: cambiano da un telefono all'altro.
- **Chi sta attorno a un tavolo si vede attorno a un tavolo**: persone sedute in tondo con ritratto, nome e quello che hanno davanti a loro (`js/seduti.js`). Mai nomi in righe o colonne.
- **Chi o che cosa viene nominato si deve riconoscere subito**: nome, volto e colore degli avversari sempre in vista, e il nome scritto nel loro colore; i luoghi di una missione si accendono sulla carta.
- Testo leggibile: mai sotto i 14 px per qualcosa che serve a giocare. Ogni termine del gioco si può toccare o leggere spiegato.
- Ciò che si tocca non cambia posto mentre si gioca (`node tests/stabile.mjs`).
- I giochi reggono anche il telefono in orizzontale (800×360), altrimenti `"dritto": true` in `meta.json`.

## Quello che succede
- **Si deve poter seguire che cosa fanno gli altri.** Le mosse degli avversari avvengono una alla volta, con calma, con un movimento visibile dal punto di partenza a quello d'arrivo: la carta va da chi la gioca al tavolo, il bicchiere passa di mano, la pedina cammina casella per casella, i soldi passano da uno all'altro. Mai un risultato che compare già fatto.
- **Di chi è il turno si vede al volo**: scritta grande «Tocca a te» o il nome di chi gioca nel suo colore, gli altri in ombra, tasti spenti quando non tocca a te. **Nessuna prova a tempo si vince stando fermi**: chi tace conta come chi sbaglia.
- **Nessun tasto inutile per proseguire**: fra una prova e la seguente si va avanti da soli dopo il tempo di vedere com'è andata, e un tocco dovunque anticipa. Si aspetta solo se c'è da leggere o da scegliere. **Un gesto fa una cosa sola**: girare la vista e agire hanno posti diversi.
- **Le facce reagiscono**: chi pensa, chi dubita, chi ci crede, chi vince e chi perde si vede in faccia. **Ma la faccia non è mai un indizio**: chi gioca contro il telefono capisce un avversario da ciò che fa, per un motivo vero (come dichiara, che cosa compra, a chi crede), mai da un'espressione o un gesto assegnati a caso. Non si portano nel gioco da soli meccaniche che funzionano solo fra persone vere. Se il gioco sta nel capire gli altri, si misura che chi li capisce vinca davvero di più (esempio: `games/dubito/prova.mjs`).
- Ritmo calmo come valore di partenza; chi vuole lo accelera dalle opzioni o toccando il tavolo.
- **Chi si muove da solo trova la strada**: gira attorno a ostacoli, muri, acqua e compagni, non ci si pianta contro. Si misura con una prova automatica (quanto tempo resta fermo chi vorrebbe andare).
- Movimento dolce: velocità graduali; il passo dipende dalla strada fatta, mai dal tempo.
- Le collisioni usano la forma disegnata. Tenere premuto un tasto non deve bastare a finire un gioco.

## Il gusto
- Niente trovate strambe fini a sé stesse: armi, personaggi e luoghi credibili. L'umorismo solo nelle commedie.
- Giochi ispirati ad altri: nome, personaggi, disegni e musica originali; il titolo d'origine solo fra le etichette di ricerca. Prima di rifarne uno, conoscerlo bene. **Nelle storie mai la trama dell'originale con i dettagli cambiati**: chi gioca la conosce già. Si prendono solo le dinamiche e l'atmosfera; svolte, personaggi, rivelazioni e finali sono nuovi.
- **Storie inventate da noi: non sempre la stessa.** Il tic da evitare: un luogo chiuso, una vecchia colpa, tutti che nascondono qualcosa, il tono malinconico, l'idea insolita. Nel dubbio si sceglie il genere classico, con la sua formula riconoscibile, eseguito bene. **Meglio il cliché (il principe che salva la principessa) di una premessa quirky e originale**: l'originalità sta negli enigmi, nei dialoghi e nella cura, non nella trovata di partenza. Prima di scrivere si confronta la premessa con quelle già fatte (`dati/origini.json` e gli appunti).
- Musica solo nei giochi musicali; negli altri effetti sonori.
- Testi senza maschile o femminile riferito a chi gioca. Frasi semplici.
- Niente potenziamenti permanenti che fingono bravura: chi gioca senza pensare deve perdere.

## Il resto
- Contenuti finiti: dire quanti ne restano da vedere e poterne creare altri con l'AI (`scorta`). L'AI è sempre facoltativa e spenta in partenza. Le chiavi stanno solo sul telefono: mai nel codice, mai chieste in chat.
- **Un contenuto creato sul telefono si trova sempre**: se la ricerca non riesce in fretta si passa a una forma più facile, mai «non riuscito». Una parola senza definizione non si chiede.
- Il menu (`#casa`) resta sempre in pagina con uno scorrimento suo, le altre schermate (`#view`) gli stanno sopra: mai rifarlo o rimetterlo a posto tornando da un gioco.
- **Ogni lavoro dell'AI ha il suo servizio** (`LAVORI` in `js/ai.js`: testi, foto, ascolto, immagini, voce), scelto nelle Opzioni. Nei giochi si chiede `ai.puo('ascolto')` e si mostra `ai.manca('ascolto')`, mai il nome di un servizio. Prova: `node tests/ai.mjs`.
- Regolamenti veri con la fonte (federazioni, codici di gara), mai inventati.
- **Prima di creare o riscrivere un file comune in `js/`, guardare se esiste già e chi lo usa.** Dopo una modifica comune si provano tutti i giochi che la usano, non solo quello nuovo.
- Le decisioni già prese non si richiedono; le idee non scelte non si ripropongono. L'elenco, la coda e i progetti stanno negli **appunti privati**, non qui: pagina «Mille, appunti di lavoro» fra gli artefatti di chi gioca. Si legge all'inizio del lavoro e si aggiorna lì. **Il progetto è pubblico: niente conversazioni, richieste o dati personali in file, commenti e messaggi di commit.**
- **Si prova con il dito, non chiamando le azioni:** `ONLY=id FOTO=cartella node tests/dito.mjs` tocca i tasti veri a 360×640, dice quali mancano o sono coperti e quanto si aspetta. Trascinamenti provati anche lenti.
- **Giochi tv** (`js/studio.js`): prima si legge il regolamento vero; ogni prova ha spiegazione, esempio e un tocco per cominciare; si risponde toccando una scelta o poche lettere grandi, **mai scrivendo di fretta su una tastiera**; il ritmo è svelto e i turni degli altri si possono saltare.
- Uscendo da un gioco non deve restare niente acceso: `node tests/resta.mjs`.
- Dopo ogni modifica: guardare le schermate, `ONLY=id node tests/continua.mjs` (la partita a metà si riprende e si può ricominciare), `node tests/pezzi.mjs` (nessun gioco usa un pezzo che non c'è più), `node tests/quick.mjs`, `node tests/stabile.mjs`, `node tests/menu.mjs`; poi `node tools/build.mjs`.
- **Chi cammina usa `js/passo.js`** (passi, gambe che si alternano, svolte graduali): mai gambe mosse a mano nei singoli giochi.
- **Difficoltà:** dove si allena una capacità il livello sale e scende da solo (`js/sali.js`, 60 livelli), si parte facile, e il massimo deve essere davvero difficile. Le prove si generano a parte dal disegno, così si controllano a migliaia con node.
- Prove a orecchio: `js/sentire.js` (ascolti contati, tasti, ritmi, file di suoni, tempo nel silenzio). Chiedere di **rifare**, non solo di riconoscere.
- **Storie (visual novel):** motore `js/romanzo.js`, figure `js/attori.js`, luoghi `js/luoghi.js`; guida in `idee/come-si-scrive-una-storia.md`, controllo `node tests/storie.mjs <id>`. Sempre nelle cinque lingue, con parole toccabili. Cambiando luogo la scena si svuota, e chi parla si vede in faccia (`node tests/facce.mjs`). Per gli altri giochi la guida è `idee/come-si-fa-un-gioco.md`.
- **Scorrimento del menu:** dopo una modifica a menu, service worker o aggiornamenti si misura con `node tests/scorre.mjs` (anche mentre scarica). La scelta di che cosa giocare sta in cima alla scheda del gioco, mai sotto le spiegazioni.
- **Aggiornamenti:** dopo una modifica a `tools/sw.template.js`, `js/novita.js` o `aggiorna.html` si prova l'aggiornamento vero con `node tests/aggiorna.mjs` (e `VECCHIO=<commit>` per partire da una versione già pubblicata). Le Opzioni sono sezioni chiuse che dicono già com'è impostato: una voce nuova entra in una sezione, mai sciolta nella pagina.
- **Novità mostra tutti i giochi, in ordine di arrivo**: la data viene da git (`tools/build.mjs`), non c'è nessun elenco da aggiornare a mano.
- **Com'è nato:** in `dati/origini.json` ogni gioco nuovo ha solo l'ispirazione (`{"da": "Titolo"}`, o `{}` se non c'è un'opera dietro). **Mai richieste, frasi o ragionamenti della chat in ciò che si pubblica**: né nelle schede, né nei testi, né nei commenti. La versione completa (ispirazione, richiesta, ragionamento, 1-3 frasi, solo cose dette davvero) si aggiunge alla pagina privata di chi gioca «Mille, com'è nato ogni gioco» (si trova fra i suoi artefatti: si aggiunge una voce in cima ai dati), a ogni gioco nuovo. Interruttore generale: `ATTIVO` in `js/origini.js`.
- Quando un gioco racconta persone o fatti veri (`games/davanti`), o scene di opere esistenti: solo ciò che si è letto nella fonte, con la fonte scritta. Mai gesti o citazioni a memoria.
- Le classi css dei singoli giochi hanno un prefisso proprio: i nomi corti sono quasi tutti già presi in `css/app.css`.
- Un indirizzo nuovo in rete va aggiunto anche alla Content-Security-Policy di `index.html`, altrimenti il telefono lo rifiuta.
- **Guidare senza guardare i comandi:** dove si guida o ci si muove dal vivo la leva nasce sotto il dito, dovunque lo si appoggi, e lo segue (`js/levetta.js`): di lato si sterza, avanti si corre, indietro si frena. Mai una fila di tasti fissi per guidare, se non come scelta nelle opzioni. La guida libera si misura con una persona simulata (`games/tassista/provaleva.mjs`).
- **Pezzi comuni da conoscere prima di scrivere:** `js/turno.js` (striscia «Tocca a te», e `segue()` per andare avanti da soli), `js/lingue.js` (testi in cinque lingue per i giochi che non sono romanzi), `js/avventura.js` con `js/avvlingue.js` (avventure punta e tocca), `js/assedio.js` (difese viste di profilo).
- **Tasti d'azione sempre in vista:** `ONLY=id node tests/fuori.mjs`, anche con `VP=800x360`: nessun tasto che serve a giocare sotto il bordo, coperto o più piccolo di 40 px.
- **Un indizio non deve bastare da solo:** se si prova l’orecchio o la memoria, ciò che si dice prima vale per tutte le risposte fra cui si sceglie (esempio: `asta()` in `games/pochenote/regole.js`).
- **La domanda dice la regola, e il giudizio usa solo quella.** Se si chiede «quale accordo ha il sol?», è giusto chi ha il sol e sbagliato chi non ce l'ha: le eccezioni raffinate non si mettono fra le scelte, e il motivo dell'errore ripete la regola. Una prova separata rilegge la regola da capo (esempio: `games/vesti/regola.mjs`). Mai titoli inventati accanto al livello: si scambiano per istruzioni.
- **Il gioco sta sempre esattamente nello spazio che si vede, con e senza le barre di Android.** Lo spazio lo misura solo `js/app.js` a ogni cambiamento e il gioco si ridisegna lì dentro: mai tenerlo fermo mentre lo schermo cambia, mai coprire una striscia vuota invece di riempirla. Nei giochi: altezza utile `self.UTILE` o `var(--utile)`, finestra `var(--pieno)`; mai `innerHeight`, `vh`, `env(safe-area-inset-…)`; in fondo a un foglio `var(--sotto,0px)`, per ciò che è `position:fixed` `var(--basso,0px)`. Le misure ricordate da prima si buttano quando lo spazio cambia. Prove: `node tests/barre.mjs` (con `TAGLI=1` cerca anche scritte tagliate) e `BASSO=48 VP=393x780 node tests/fuori.mjs`.
- **Nelle viste 3D** un dito gira, due dita avvicinano, e agire ha un posto suo.
- **Musica fuori dai giochi musicali** solo in avventure, giochi di servizio e sezione Fabio, sempre con l'interruttore.
- **Dopo aver pubblicato** si controlla che la pubblicazione riguardi l'ultimo commit, non solo che sia verde.
- **Categorie:** un gioco nuovo va nella categoria che gli somiglia davvero (`FAM` in `js/app.js`). Se non ce n'è una, lo si dice e si propone una categoria nuova, mai infilarlo in una qualunque. I nomi delle categorie sono di una o due parole; quelle grandi si dividono con `sotto`.
- **Inizi guidati:** ogni passo si deve poter chiudere col dito, anche con il tempo fermo, premendo prima altri tasti o uscendo e rientrando. Prova: `ONLY=id CAOS=8 node tests/guida.mjs`.
- **File del telefono:** si aprono solo passando da `js/file.js` (intercetta ogni `<input type="file">`): un modo solo per tutta l'app, ricordato, che si cambia tenendo premuto. Un tasto che apre un file ha `data-apre-file` (nei tavoli `bt(…, { file: 1 })`). Prova: `node tests/file.mjs`.
- **Il dito prende ciò che sta sotto, anche in orizzontale con la fotocamera di lato:** i margini li toglie solo `js/app.js`. Prova: `node tests/lato.mjs`.
- **Chi combatte dal vivo per il telefono ha riflessi umani:** vede con un ritardo, e la difficoltà si misura con una persona simulata (stessa bravura, stesso ritardo), non a impressione (esempio: `games/eclissi/duello.js`).
- **Lo stato del gioco limita le mosse, mai le mani.** Carte e pezzi si toccano e si trascinano dove servono (`js/trascina.js`), senza finestre o conferme per una mossa sola. Una fase (attacco, scelta di un bersaglio, turno dell’altro) decide soltanto che cosa vale come mossa: leggere una carta, sollevarla, riordinare le proprie, guardare il tavolo e i cimiteri, ripensarci resta possibile sempre. Un blocco è ammesso solo se lo chiede una regola del gioco (esempio: `games/grimorio/mani.js`).
- **Guidare:** ci si deve poter girare in pochi secondi anche in una via stretta e col muso contro un muro; il mezzo ha la misura di quelli veri che ha attorno; lo sterzo non si rovescia mai (la vista gira col mezzo, o il mezzo va verso il dito); si gioca anche in orizzontale, volante a sinistra e gas a destra. Si misura: `node games/tassista/provagiro.mjs`.
- **Rumore di motore:** `motore()` in `js/rumori.js`, mai una nota tenuta. Da fermi tace.
- **Mappe da studiare:** ciò che limita il percorso (sensi unici) si vede tutto e viene prima dei nomi; nasconderlo è un’opzione detta chiaramente.
- **Il telefono si ruota quando si vuole:** ruotando a partita aperta tutto si rifà con la misura nuova, tele, foto e posto dei tasti. Lo fa `Tavolo.resize`; chi ne scrive uno suo chiama `super.resize()`. Prova: `node tests/gira.mjs`.
- **Partite salvate da una versione precedente:** cambiando ciò che si salva, si prova a riaprire una partita vecchia in ogni fase, anche quando i dati scaricati arrivano dopo. Prova: `ONLY=id node tests/vecchia.mjs`.
- **Dove ci si insegue, qualcuno si deve prendere, e senza barare.** Gli avversari vedono sempre chi hanno sullo schermo: si fanno prendere perché valutano male, rischiano o finiscono in una strada chiusa, mai perché resi ciechi o distratti. Il livello cambia quanto ragionano bene. Si misura con una persona simulata: prese al minuto, dopo quanto arriva la prima e **in che modo** avviene ogni cattura (esempio: `node games/vetrino/prova.mjs come`).
- **Suoni fatti con la bocca:** analisi in `js/bocca.js` (si prova con `node tests/bocca.mjs`), microfono in `js/boccamic.js`, suoni costruiti per esempi e prove in `js/boccafinta.js`. **Mai chiedere a chi gioca di insegnare i suoni al telefono**: è chi gioca a imparare. Il giudizio nomina ciò che si misura (più scuro, più lungo), mai «suono sbagliato»; ciò che non si riesce a misurare si dice.
