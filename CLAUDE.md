# Regole di Mille

Raccolta di giochi per telefono (Android, app installata), in italiano, giocabile senza rete. Valgono per i giochi nuovi e per ogni correzione.

## La regola che viene prima di tutte
**Un difetto segnalato in un gioco va cercato in tutti gli altri, e corretto ovunque ci sia.** Prima si corregge quello segnalato, poi si guardano tutti gli altri della stessa specie (schermata per schermata, non solo il codice), poi si annota qui la regola generale. Una segnalazione è chiusa solo quando il giro è finito.

**È un blocco, non un promemoria:** ogni difetto segnalato si scrive subito in `tests/difetti.json` (parole di chi gioca, regola, quali giochi) e per ogni gioco di quella specie si scrive l'esito dopo averlo guardato davvero. Finché ne manca uno, `tools/build.mjs` non pubblica; vale anche per i giochi nuovi. `node tests/difetti.mjs` dice che cosa manca. Mai scrivere un esito per un gioco non controllato.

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
- **Le facce reagiscono**: chi pensa, chi dubita, chi ci crede, chi vince e chi perde si vede in faccia. Nei giochi di bluff è il cuore del gioco.
- Ritmo calmo come valore di partenza; chi vuole lo accelera dalle opzioni o toccando il tavolo.
- **Chi si muove da solo trova la strada**: gira attorno a ostacoli, muri, acqua e compagni, non ci si pianta contro. Si misura con una prova automatica (quanto tempo resta fermo chi vorrebbe andare).
- Movimento dolce: velocità graduali; il passo dipende dalla strada fatta, mai dal tempo.
- Le collisioni usano la forma disegnata. Tenere premuto un tasto non deve bastare a finire un gioco.

## Il gusto
- Niente trovate strambe fini a sé stesse: armi, personaggi e luoghi credibili. L'umorismo solo nelle commedie.
- Giochi ispirati ad altri: nome, personaggi, disegni e musica originali; il titolo d'origine solo fra le etichette di ricerca. Prima di rifarne uno, conoscerlo bene. **Nelle storie mai la trama dell'originale con i dettagli cambiati**: chi gioca la conosce già. Si prendono solo le dinamiche e l'atmosfera; svolte, personaggi, rivelazioni e finali sono nuovi.
- **Storie inventate da noi: non sempre la stessa.** Il tic da evitare: un luogo chiuso, una vecchia colpa, tutti che nascondono qualcosa, il tono malinconico, l'idea insolita. Nel dubbio si sceglie il genere classico, con la sua formula riconoscibile, eseguito bene. **Meglio il cliché (il principe che salva la principessa) di una premessa quirky e originale**: l'originalità sta negli enigmi, nei dialoghi e nella cura, non nella trovata di partenza. Prima di scrivere si confronta la premessa con quelle già fatte (`dati/origini.json`, `idee/`).
- Musica solo nei giochi musicali; negli altri effetti sonori.
- Testi senza maschile o femminile riferito a chi gioca. Frasi semplici.
- Niente potenziamenti permanenti che fingono bravura: chi gioca senza pensare deve perdere.

## Il resto
- Contenuti finiti: dire quanti ne restano da vedere e poterne creare altri con l'AI (`scorta`). L'AI è sempre facoltativa e spenta in partenza. Le chiavi stanno solo sul telefono: mai nel codice, mai chieste in chat.
- **Un contenuto creato sul telefono si trova sempre**: se la ricerca non riesce in fretta si passa a una forma più facile, mai «non riuscito». Una parola senza definizione non si chiede.
- Il menu (`#casa`) resta sempre in pagina con uno scorrimento suo, le altre schermate (`#view`) gli stanno sopra: mai rifarlo o rimetterlo a posto tornando da un gioco.
- Regolamenti veri con la fonte (federazioni, codici di gara), mai inventati.
- **Prima di creare o riscrivere un file comune in `js/`, guardare se esiste già e chi lo usa.** Dopo una modifica comune si provano tutti i giochi che la usano, non solo quello nuovo.
- Le decisioni già prese non si richiedono; le idee non scelte non si ripropongono. L'elenco è in `idee/README.md`.
- **Si prova con il dito, non chiamando le azioni:** `ONLY=id FOTO=cartella node tests/dito.mjs` tocca i tasti veri a 360×640, dice quali mancano o sono coperti e quanto si aspetta. Trascinamenti provati anche lenti.
- **Giochi tv** (`js/studio.js`): prima si legge il regolamento vero; ogni prova ha spiegazione, esempio e un tocco per cominciare; si risponde toccando una scelta o poche lettere grandi, **mai scrivendo di fretta su una tastiera**; il ritmo è svelto e i turni degli altri si possono saltare.
- Uscendo da un gioco non deve restare niente acceso: `node tests/resta.mjs`.
- Dopo ogni modifica: guardare le schermate, `ONLY=id node tests/continua.mjs` (la partita a metà si riprende e si può ricominciare), `node tests/pezzi.mjs` (nessun gioco usa un pezzo che non c'è più), `node tests/quick.mjs`, `node tests/stabile.mjs`, `node tests/menu.mjs`; poi `node tools/build.mjs`.
- **Chi cammina usa `js/passo.js`** (passi, gambe che si alternano, svolte graduali): mai gambe mosse a mano nei singoli giochi.
- **Difficoltà:** dove si allena una capacità il livello sale e scende da solo (`js/sali.js`, 60 livelli), si parte facile, e il massimo deve essere davvero difficile. Le prove si generano a parte dal disegno, così si controllano a migliaia con node.
- Prove a orecchio: `js/sentire.js` (ascolti contati, tasti, ritmi, file di suoni, tempo nel silenzio). Chiedere di **rifare**, non solo di riconoscere.
- **Storie (visual novel):** motore `js/romanzo.js`, figure `js/attori.js`, luoghi `js/luoghi.js`; guida in `idee/come-si-scrive-una-storia.md`, controllo `node tests/storie.mjs <id>`. Sempre nelle cinque lingue, con parole toccabili. Cambiando luogo la scena si svuota, e chi parla si vede in faccia (`node tests/facce.mjs`). Per gli altri giochi la guida è `idee/come-si-fa-un-gioco.md`.
- **Novità mostra tutti i giochi, in ordine di arrivo**: la data viene da git (`tools/build.mjs`), non c'è nessun elenco da aggiornare a mano.
- **Ogni gioco nuovo ha la sua scheda «Com'è nato»** in `dati/origini.json`: ispirazione, richiesta e ragionamento, 1-3 frasi, solo cose dette davvero. È l'unico posto dell'app dove il titolo d'origine si legge. Interruttore generale: `ATTIVO` in `js/origini.js`.
- Quando un gioco racconta persone o fatti veri (`games/davanti`), o scene di opere esistenti: solo ciò che si è letto nella fonte, con la fonte scritta. Mai gesti o citazioni a memoria.
- Le classi css dei singoli giochi hanno un prefisso proprio: i nomi corti sono quasi tutti già presi in `css/app.css`.
- Un indirizzo nuovo in rete va aggiunto anche alla Content-Security-Policy di `index.html`, altrimenti il telefono lo rifiuta.
