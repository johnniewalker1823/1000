# Sette anni di magia — elenco e regole di lavoro

Si disegnano rune col dito e si combinano. Il mondo della stanza è simulato: le soluzioni si trovano, non si indovinano.

## Il sistema
- **La stanza** è una griglia di 40×24 caselle (`mondo.js`): calore, acqua, ghiaccio, vapore, vento, luce, suono, legno, piante, mattoni, corde e oggetti con peso. Ogni passo vale un ventesimo di secondo; mentre si disegna il tempo sta fermo.
- **L'incantesimo** è fatto di una fino a cinque rune in qualunque ordine, salvo che un'azione agisce sulla cosa scritta dopo. Una *cosa* da sola appare; un'*azione* cambia ciò che le succede; una *forma* dice dove; una *misura* quanto, per quanto, quando.
- **Nessuna tabella di ricette**: ogni runa cambia il mondo e il mondo fa il resto. «Togli fuoco» è gelo perché toglie calore; il gelo sui mattoni caldi li spacca; il ghiaccio che si scioglie bagna ciò che sta sotto.
- **Il libro** segna da solo ogni combinazione nuova con ciò che è successo davvero e un disegno.
- **La mano**: il riconoscimento (`rune.js`) guarda forma, angoli e chiusura, non la velocità. Se il segno non si legge dice che cosa manca; se è fra due chiede quale. La precisione vale da 0,8 a 1,15 di forza, mai un «riprova».

## Le 22 rune
Cose: fuoco, acqua, aria, pietra, luce, radice, suono. Azioni: togli, spingi, attira, ferma, specchio, rompi. Forme: raggio, muro, cerchio, pioggia, passaggio. Misure: grande, lungo, dopo, due.

Anno 1 fuoco, aria, raggio, acqua, spingi · anno 2 pietra, togli, cerchio, grande · anni 3-5 i tre indirizzi, nell'ordine scelto: fucina (rompi, muro, attira), serra (radice, ferma, pioggia), torre (luce, suono, specchio) · anno 6 passaggio, lungo, dopo, due · anno 7 tutte.

## Le stanze
40 scritte a mano (`stanze.js`), 164 soluzioni controllate (`soluzioni.js`, le più sicure prima): almeno tre modi davvero diversi con ogni insieme di rune con cui la stanza può capitare, qualunque indirizzo si sia scelto. Più tre mappe di laboratorio e le stanze nuove senza fine (`genera.js`, livelli 1-60), pubblicate solo se il programma ha già trovato una soluzione.

Mete: accendere bracieri, illuminare cristalli, suonare campane, girare ruote, far fiorire, premere piastre, portare la gemma, far passare la volpe, riempire vasche, spegnere tutto, oscurare l'occhio di pietra.

Esami: 1, 2 o 3 modi diversi a seconda della difficoltà. Tranquilla: incantesimi senza limite. Media: quattro più del necessario. Difficile: due più del necessario. Mai un conto alla rovescia.

## Persone
Tilde (figlia di chi fa carri; aggiusta tutto), Corin (viene dal mare; ha paura del vuoto), Selva (ottava generazione; sempre prima), la direttrice Orsola, Falco della fucina, Viola della serra, Elio della torre che non vede più, Lothar fratello di Selva, la volpe Cenere, Nevara.

Dal quinto anno le amicizie aiutano nelle prove: Tilde lascia una cassa, Corin trova due incantesimi in più, Selva dà piena forza a un segno.

## Trama
Anno 1 l'arrivo al ponte di Pontalto, una nevicata a maggio. Anno 2 le campane da sole, una pietra rotta sotto il ponte. Anno 3 chi è Nevara; si sceglie un maestro. Anno 4 Lothar e la sua lezione; quattro pietre rotte. Anno 5 l'inverno non finisce: mulino o serra. Anno 6 la montagna: liberare Lothar o salvare la pietra. Anno 7 il diploma e la notte di Nevara.

**Sei finali**, decisi da ciò che si fa nell'ultima stanza e non da un menu: sonno (campane), catena (piastre), fuoco (bracieri), volo (la volta), patto (luce al cristallo e fiore), un inverno alla volta (come il patto, se si è salvata la pietra). Più gli epiloghi di Tilde, Corin, Selva e Lothar. L'ultima notte si può rivivere.

## Letto con occhio ostile
- *Drago addormentato e sigilli che si rompono: già visto.* Sì, è la formula classica, scelta apposta. Di nostro ci sono il ponte-scuola, la magia scritta, il fatto che nessuno è cattivo fino in fondo, un finale che si gioca invece di sceglierlo.
- *Scuola di magia: ricorda opere famose?* Niente case, bacchette, treni, cappelli, sport, prescelti, orfani, profezie. Chi gioca viene da un mulino e ha una madre che manda farina.
- *La volpe nella scuola non è troppo carina?* Serve: è la meta che cammina da sola e dice se una strada è sicura.
- *Una soluzione vale tutte?* No: prova «ingordo» (una mossa buona per volta) vince meno di metà delle stanze; a caso una su dieci.
- *Si può passare tutto con i consigli?* Sì, è voluto: la storia non si nega a nessuno. Agli esami serve comunque un modo diverso.
- *Nell'ultima stanza un incantesimo solo basta?* Con una runa sola nessun finale riesce; con due o tre ben combinate sì.
- *Limiti*: il drago nell'ultima stanza è uno sfondo; reagisce nel finale, non durante la prova.

## Lingue
`testi.js` e `lingue/en|de|ru|zh.js`, stesse chiavi. In russo mai un passato rivolto a chi gioca. Nessuna traduzione è stata rivista da madrelingua.

## Prove
`node games/rune/prova.mjs stanze|rune|blocchi|giocatori|generate [N]` · nuove soluzioni: `node games/rune/trova.mjs id secondi` (`RIFA=1` rifà) · `node tests/lingue.mjs rune`. Dopo ogni modifica a `mondo.js` o a una mappa si rilancia `stanze`.
