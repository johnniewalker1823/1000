# Dentro o fuori: che cosa c'è e perché

Il grafico corre: dito giù possiedi, dito su hai venduto. Giornate di due minuti. Tutto inventato: aziende, notizie, persone, prezzi. Nessun dato vero e nessun consiglio.

**Il prezzo ha sempre una causa.** `mercato.js` scrive la giornata prima che cominci, come somma di cause; ognuna ha un segno visibile, un ritardo e un effetto. Il disegno mostra il segno, il muro sta all'altezza vera. Sopra c'è solo un tremolio piccolo, che costa più di quanto rende.

| Causa | Segno | Effetto |
|---|---|---|
| Notizia | busta che arriva da destra e si apre | quando tocca la linea di adesso |
| Conti | attesi, poi usciti | conta la differenza |
| Muro | tante file regge, due file cede | rimbalzo o sfondamento |
| Muro finto | blocco unico a strisce | sparisce, il prezzo passa |
| Volumi | colonne che crescono a prezzo fermo | il prezzo segue |
| Salita (o discesa) stanca | colonne che si accorciano | il prezzo gira |
| Titolo legato | petrolio o rame nel riquadro in alto | uguale o contrario, dopo |
| Apertura, chiusura | quanti comprano e quanti vendono | salto che in parte rientra; corsa finale |
| Voce | si dice, poi confermato | alla conferma va dalla parte opposta |
| Fondo pensioni | un gettone per ordine | finiti i gettoni torna indietro |
| Costretti | linea tratteggiata e volumi | se cresce scoppia, se cala non ci arriva |
| Strappo, notizia che non conta | senza volumi, o senza peso | torna dov'era |

- **Campagna:** 20 giorni, una cosa nuova alla volta; dal giorno 11 lo scoperto (metà sinistra), dal 16 il debito con il richiamo. Ogni tentativo ha una giornata nuova. Il venerdì bisogna anche finire davanti ai rivali.
- **Senza fine:** ogni giorno un titolo fra tre, si chiede sempre di più; alla seconda giornata sotto l'obiettivo si chiude. Lì i rivali sono solo compagnia.
- **Rivali** (Dora, Livio, Irma, Nino): stessi soldi, stesso prezzo, stesse commissioni. Ognuno guarda solo le cause scritte nella sua scheda, con ritardo. Le loro facce reagiscono a com'è andata, non anticipano niente. Gli ordini di chi gioca e dei rivali non spostano il prezzo; fondo pensioni e costretti sì.
- **Obiettivo:** una parte di ciò che guadagna, su quella stessa giornata, un pilota che legge tutto con ritardo da persona; sempre più di quanto si farebbe tenendo il dito giù tutto il giorno, anche a debito.
- **Semplificazioni:** due minuti per giornata, movimenti molto più grandi del vero, richiamo a perdita fissa (12% dei propri soldi), scoperto senza costo del prestito.

File: `mercato.js` cause e conti, `pilota.js` chi gioca da solo, `dati.js` titoli, giorni, rivali, parole, `disegni.js`, `game.js`, `prova.mjs` (`giorni`, `libera`, `inseguitori`: gli usi sono in testa al file).
