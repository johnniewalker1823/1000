# Grimorio: che cosa c'è dentro

Gioco di carte a due con mana, creature, magie e pila. Nome, carte, testi e personaggi sono nostri: nessuna carta esistente è copiata, e nessun testo, nome o immagine di altri giochi sta in questa cartella. Chi vuole può scaricare sul proprio telefono carte esistenti: restano solo lì, e qui non ce n’è traccia.

## I pezzi
- `lettore.js`: legge il testo di una carta (inglese formulare) e lo trasforma in istruzioni. Se resta anche una sola frase non capita, la carta non è giocabile.
- `motore.js`: le regole. Turno a fasi, pila e priorità, combattimento con primo colpo e travolgere, strati degli effetti, azioni di stato.
- `formule.js`, `formule2.js`, `formule3.js`, `opere.js`, `formule4.js`, `opere2.js`, `opere3.js`: le frasi che il lettore sa capire e gli effetti corrispondenti.
- `rilegge.js`: ripete in italiano ciò che il lettore ha capito, per poterlo confrontare con il testo della carta.
- `regole.mjs`, `regole2.mjs`, `regole3.mjs`, `regole4.mjs`, `regole5.mjs`: situazioni con il risultato atteso (`banco.mjs` è il tavolo di prova). `node games/grimorio/regole.mjs`
- `vere.js`: il deposito privato sul telefono (richieste a Scryfall rispettandone i limiti, pacchetti senza doppioni, immagini, mazzi fatti dall’app). `vetrina.js`: le pagine delle carte vere.
- `ia.js`: l'avversario. Facile sceglie spesso a caso, medio valuta ogni mossa, difficile prova le mosse in avanti senza guardare le carte coperte.
- `nostre.js`: le 245 carte (cinque terre base comprese), una per riga. `dire.js` ne ricava il testo italiano, così testo ed effetto non possono dire cose diverse.
- `carte.js`: raccolta e dieci mazzi pronti. `scuola.js`: dodici lezioni.
- `pratica.js`: le pagine della pratica. `rompicapi.js` costruisce i «vinci in questo turno» e prova tutte le mosse contro tutti i blocchi: entrano solo quelli con la vittoria certa e che non si risolvono giocando d’istinto; `enigmi.js` li raccoglie, e il telefono ne può creare altri. `pila.js` costruisce domande sulla pila, dodici livelli: la risposta la dà il motore.
- `prova.mjs`: quanto conta giocare bene. `node games/grimorio/prova.mjs 1 0 30`

## Misure
- Chi non fa niente vince 0 partite su 4080 contro il livello facile, chi gioca a caso il 15%. Medio contro facile 73%, difficile contro medio circa 64%.
- Mazzi pronti, tutti contro tutti a livello medio: dal 43% al 59% di vittorie.

## Che cosa manca
Una partita sola, mazzi da 60 carte, nessuna riserva. Niente campagne, tornei o buste.

## Fonti
Sagome delle illustrazioni: [game-icons.net](https://game-icons.net), autori vari, licenza [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), ricolorate e ritagliate.
