# Grimorio: che cosa c'è dentro

Gioco di carte a due con mana, creature, magie e pila. Nome, carte, testi e personaggi sono nostri: nessuna carta esistente è copiata, e nessun testo, nome o immagine di altri giochi sta in questa cartella.

## I pezzi
- `lettore.js`: legge il testo di una carta (inglese formulare) e lo trasforma in istruzioni. Se resta anche una sola frase non capita, la carta non è giocabile.
- `motore.js`: le regole. Turno a fasi, pila e priorità, combattimento con primo colpo e travolgere, strati degli effetti, azioni di stato.
- `regole.mjs`: 59 situazioni con il risultato atteso. `node games/grimorio/regole.mjs`
- `ia.js`: l'avversario. Facile sceglie spesso a caso, medio valuta ogni mossa, difficile prova le mosse in avanti senza guardare le carte coperte.
- `nostre.js`: le 245 carte (cinque terre base comprese), una per riga. `dire.js` ne ricava il testo italiano, così testo ed effetto non possono dire cose diverse.
- `carte.js`: raccolta e dieci mazzi pronti. `scuola.js`: dodici lezioni.
- `prova.mjs`: quanto conta giocare bene. `node games/grimorio/prova.mjs 1 0 30`

## Misure
- Chi non fa niente vince 0 partite su 4080 contro il livello facile, chi gioca a caso il 15%. Medio contro facile 73%, difficile contro medio circa 64%.
- Mazzi pronti, tutti contro tutti a livello medio: dal 43% al 59% di vittorie.

## Che cosa manca
Una partita sola, mazzi da 60 carte, nessuna riserva. Niente campagne, tornei, buste o rompicapi.

## Fonti
Sagome delle illustrazioni: [game-icons.net](https://game-icons.net), autori vari, licenza [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), ricolorate e ritagliate.
