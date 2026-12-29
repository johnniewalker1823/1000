# Eclissi: da dove viene ogni cosa

Ripresa fedele delle **regole** di Archon (Free Fall Associates, Commodore 64, 1983). Nome, figure, testi, melodia e suoni sono nostri.

## Fonti
- Manuale del 1983: schieramento, movimento, ciclo di luce, punti di potere, sette incantesimi, arena, ostacoli, campanella di ricarica.
- C64-Wiki, voce «Archon»: scacchiera casella per casella, velocità.
- StrategyWiki, «Archon»: vita, danno, passo, vantaggio di luce per ogni tono.
- Filmato di una partita su C64: tempi, misure dell'arena (320 × 200), ricariche.

## Fedele
Scacchiera 9 × 9 con le stesse caselle, 18 figure per parte nello stesso ordine, sei toni di luce che avanzano di un gradino ogni due turni, cinque punti di potere, sette incantesimi una volta sola, vantaggio di vita per tono, mutaforma, fenice, banshee, quattro spiriti, ostacoli che vanno e vengono, colpo nella direzione della leva con il tasto giù, avversario che si adatta a chi gioca.

## Aggiunto da noi
- Prima di uno scontro si vede quanta vita avrà ciascuno; «Valori» lo mostra per ogni casella.
- Prima partita guidata, allenamento a uno scontro, tre livelli, partita che si riprende anche a metà scontro.
- Il telefono vede l’avversario e i colpi con il ritardo di occhi umani: 0,43 secondi a Facile, 0,25 a Medio, 0,2 a Difficile.
- Con il tasto giù la leva sceglie la traiettoria vera più vicina a dove punta: un colpo in diagonale viaggia a 27 gradi, non a 45.
- I turni degli altri si accelerano con un tocco.

## Misure (`node games/eclissi/prova.mjs`)
Con figure alla pari, chi gioca con riflessi da persona (0,25 secondi) e la stessa abilità del livello vince circa metà degli scontri: 55% a Facile per chi comincia, 50% a Medio, 48% a Difficile. Chi sta fermo non vince mai. Chi tiene solo premuto vince il 39% a Facile, il 27% a Medio, il 17% a Difficile; chi insegue e martella il 66%, il 33% e il 21%. Puntando la leva verso un avversario fermo il colpo va a segno 95 volte su 100 (erano 80), con sei gradi di errore del pollice.
Non misurato: i suoni non sono mai stati ascoltati da noi, solo confrontati nei numeri.
