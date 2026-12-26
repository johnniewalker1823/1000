# Come si scrive una visual novel per Mille

Esempio completo da leggere per intero prima di cominciare: `games/nebbia/` (`storia.js`, `game.js`, `meta.json`, `icon.svg`). Motore: `js/romanzo.js` (il formato è spiegato in cima). Figure: `js/attori.js`. Luoghi: `js/luoghi.js`. Controllo: `V=1 H=1 node tests/storie.mjs <id>`.

## La storia
- **Mai la trama dell'opera da cui viene l'idea**, nemmeno con i dettagli cambiati: chi legge la conosce. Si prendono dinamiche e atmosfera; personaggi, svolte, rivelazioni e finali sono nuovi.
- Persone adulte e credibili, con un modo di parlare riconoscibile. Battute brevi (una o due frasi, al massimo quattro righe di telefono). Quello che conta si capisce da ciò che la gente evita di dire. Niente trovate strambe, niente ironia che rompe l'atmosfera; l'umorismo solo se la storia è una commedia, e nasce dalle persone. Niente frasi fatte da intelligenza artificiale: elenchi di tre, «non è X, è Y», chiuse sentenziose a ogni scena.
- Scelte poche e vere: cambiano scene, non solo una riga. Quello che si scopre in un ramo serve negli altri. Almeno quattro finali diversi, nessuno «sbagliato» per caso: si deve poter capire perché. Chi sceglie senza pensare non arriva al finale migliore.
- La trama torna: date, età, chi sa che cosa e da quando. Un particolare messo all'inizio serve alla fine.
- Lunghezza: 160–220 frasi, 2.500–3.500 parole in italiano.
- Niente contenuti sessuali, niente violenza descritta con gusto. Nessun riferimento al maschile o femminile di chi legge.
- Dove il gioco d'origine ha una meccanica (interrogare, scegliere l'espressione, scambiare frasi), si fa con le scelte e i segni del motore, oppure con pagine aggiunte nel `game.js` della storia estendendo `Romanzo`. Mai modificare i file comuni.

## Le lingue
Ogni frase, scelta e titolo di finale in italiano, inglese, tedesco, russo, cinese. Non parola per parola: ogni lingua suona scritta da chi la parla, anche a costo di dire la cosa in un altro modo.
- **Inglese e tedesco** normali, vivi. **Russo B1**: frasi semplici, parole comuni, accento scritto (U+0301 dopo la vocale) su ogni parola con più di una vocale, tranne quelle con ё. **Cinese: HSK 3.0 (2026), livello 4**: il controllo dice quali parole lo superano; massimo 5%, e solo quando servono alla storia.
- **Ogni parola ha il suo significato in quella frase**: `parola{senso}`. Il senso è l'italiano che ci starebbe lì, non la voce del vocabolario. Le parole che hanno sempre lo stesso senso (articoli, pronomi, nomi propri, parole ricorrenti) vanno una volta sola in `voci`. Se in una frase cambiano senso, si riscrive il senso lì. Espressioni di più parole: `[più parole]{senso}`. I verbi separabili tedeschi: senso sul verbo, `(…)` sulla particella.
- In cinese le parole sono separate da spazi e la punteggiatura è quella cinese; se il pinyin non è nel vocabolario o la lettura è un'altra: `词{senso|pīnyīn}`.
- Dentro `storia.js` niente accento grave e niente `${`.

## Personaggi e luoghi
- Ogni personaggio ha `n nr nz` (nome, russo, cinese; `ne nd` se in inglese o tedesco cambia), `col` (colore chiaro del nome), e aspetto ben diverso dagli altri: taglio, capelli, vestiti, età, occhiali, barba. Più vestiti o epoche = più voci nel cast. Al massimo tre in scena.
- Tagli: corti ordinati riga spettinati rasati stempiati ricci lunghi mossi caschetto raccolti coda treccia. Abiti: camicia giacca cappotto maglione vestito grembiule divisa maglietta tunica pelliccia. Espressioni: calmo sorride ride triste piange rabbia duro stupore paura pensa chiusi imbarazzo.
- I luoghi che mancano si disegnano nel `game.js` della storia con `aggiungi({ nome: h => svg })` e gli `attrezzi` di `js/luoghi.js`, stessa cura e stessi colori: prospettiva, luce, oggetti che raccontano chi ci vive. Il centro (x 250–750) è quello che si vede sul telefono in verticale; sotto y 700 è coperto dal testo. I nomi nuovi si registrano prima di esportare, così il controllo li trova.

## Alla fine
Controllo pulito, poi schermate vere guardate una per una (tutte le scene, tutti i luoghi nuovi, un finale) a 393×780 e una a 800×360.
