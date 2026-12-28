# Palla di neve: che cosa c’è

Una palla di neve rotola a valle e prende tutto ciò che è più piccolo di lei. Regole, montagne, disegni, nomi, testi e suoni sono nostri; dall’opera indicata fra i tag viene solo l’idea di una palla che cresce prendendo le cose.

## Montagne
| Montagna | Ora | Arrivo | Misura chiesta (facile, medio, difficile) | Compiti |
|---|---|---|---|---|
| Pratofreddo | mattino | la piazza: la palla diventa il pupazzo di neve del paese | 9,3 / 15 / 19,5 m | pupazzi di neve travolti; pochi urti |
| Corno Bianco | giorno | la vecchia stazione della funivia | 9,9 / 16 / 20,8 m | salti; bandiere rosse |
| Gola del Torrente | sole basso | la gola: la palla prende il posto del ponte | 11,7 / 19 / 24,7 m | lontano dall’acqua; cose prese di slancio |
| Lago delle Lanterne | notte | il lago ghiacciato, che si apre sotto il peso | 13,6 / 22 / 28,6 m | poche persone fatte cadere; palla molto grande |
| Rocca Spezzata | tramonto | le mura di un castello vuoto | 14,8 / 24 / 31,2 m | strettoie; tante cose di fila senza urti |

Le montagne si aprono con le stelle (0, 1, 3, 5, 7). Le stelle non rendono la palla più forte: aprono solo luoghi nuovi. Ogni discesa ha una mappa fissa per livello; «Senza fine» ne genera una nuova ogni volta, sempre un po’ più dura.

## Cose
24, da una pigna a un albergo, in `dati.js` con misure in metri e con il diametro che serve per prenderle. Gli urti usano `profili.js`: quanto sporge ogni disegno a otto altezze, misurato sul disegno stesso.

## Persone e animali
Escono di corsa, si tuffano di lato o finiscono a gambe all’aria nella neve e si rialzano. Chi guida un veicolo salta giù prima. Gli animali scappano sempre in tempo.

## File
- `dati.js` cose, montagne, livelli · `monte.js` generatore · `discesa.js` regole · `pilota.js` giocatori simulati · `prova.mjs` prove
- `disegni.js` figure · `scena.js` prospettiva, palla, terreno, arrivi · `game.js` comandi e schermate
