# Mira lunga: che cosa c'è e da dove viene

Prima si prepara, poi si guarda. Un grafico vero senza nome (160 candele), si disegna, si prepara il colpo o si passa, poi scorre il seguito vero (50 candele, circa 20 secondi) e alla fine si scopre che cos'era. Dodici grafici per stagione, un solo capitale, tre rivali sugli stessi grafici.

## La raccolta nell'app
1210 tratti, 12.140 pezzi da giocare, 810 mercati diversi, 1,43 MB: azioni 5492, valute 2101, materie prime 1827, indici 1948, titoli di Stato e tassi 715, criptovalute 57.

| File | Fonte | Che cosa | Date | Licenza |
|---|---|---|---|---|
| `dati/azioni1.bin`, `azioni2.bin` | github.com/pickdani/sp500-historical | 503 azioni americane, quattro prezzi e volumi | dalla prima quotazione al 24 aprile 2024 | MIT |
| `dati/cambi.bin` | github.com/datasets/exchange-rates (Federal Reserve Board, H.10) | 20 valute con il dollaro e 20 incroci calcolati | 1971 – dicembre 2026 | PDDL |
| `dati/cambi.bin` | datasets/oil-prices, datasets/natural-gas (EIA), datasets/finance-vix (Cboe) | petrolio, gas, indice VIX | fino al 2026 | PDDL; dati EIA di pubblico dominio |
| `dati-gpl/mondo.bin` | pacchetto R `qrmdata` (CRAN), prezzi presi dagli autori da Yahoo Finance | azioni di EuroStoxx, FTSE e Hang Seng, 12 indici, 4 criptovalute | 1950 – 2018 | GPL-2 o GPL-3 |
| `dati-gpl/futures.bin` | github.com/robcarver17/pysystemtrade | circa 150 futures: materie prime, indici, tassi, valute | 1969 – 28 marzo 2024 | GPL-3 |

I due file GPL stanno in una cartella a parte con la loro licenza, e gli script che li hanno prodotti sono in `prepara/`. Togliendo quella cartella il gioco funziona lo stesso con il resto. La licenza è quella dichiarata da ogni archivio: a monte alcuni prezzi vengono da servizi commerciali (Yahoo Finance, Barchart). I nomi delle società vengono da datasets/s-and-p-500-companies (Wikipedia, CC BY-SA).

**Difetti noti dei dati.** Le azioni americane sono solo quelle ancora oggi nell'indice: chi è fallito non c'è, perciò chi punta sempre in alto va meglio del vero. Azioni e futures sono rettificati (frazionamenti, dividendi, cambi di scadenza): forma vera, livello antico diverso. Le candele dei futures più recenti nascono da almeno sei rilevazioni al giorno: le ombre possono essere un po' più corte del vero. Dove c'è solo la chiusura si disegna una linea.

**Controlli.** Scartati i tratti con buchi oltre 16 giorni, salti oltre il 50% in scala logaritmica, prezzi fermi o agganciati, andate e ritorni assurdi, righe incoerenti (119 salti e 36 righe nelle azioni americane). Riletti in node: nessuna candela impossibile.

**Scartate.** Archivi senza licenza (fra cui Pubmarks/datasets); Stooq e CFTC, che rifiutano gli accessi automatici; Zenodo, Mendeley, Hugging Face e UCI, non raggiungibili; argento mensile della Banca Mondiale (sono medie); Binance dentro l'app, perché le condizioni per ridistribuirlo non sono verificate.

## Altri grafici, sul telefono
- **Scaricati** (`archivio.js`): criptovalute da `data-api.binance.vision`, giornaliere o di un'ora; cambi con l'euro da `data-api.ecb.europa.eu` (fonte citata, dati non modificati). Restano nella memoria del telefono.
- **Portati** (`csv.js`): qualunque CSV con una data e un prezzo. Prova: `node provacsv.mjs`, 15 formati e 12 file rotti.
- **Servizi con chiave gratuita: nessuno.** Quello guardato (Twelve Data) nel piano gratuito non consente di mostrare i prezzi ad altri, e non si è potuto verificare che risponda al telefono.

## Che cosa era successo
Mostrato solo quando la data cade nella parte che scorre, e solo se letto nella pagina citata (Wikipedia in inglese, aperte il 28 dicembre 2026). Testi e pagine in `fatti.js`: 23 fatti, 161 pezzi. Una volta a stagione ne esce uno, se ce ne sono ancora. In tutti gli altri casi solo nome e date.

## La scuola
`conta.mjs` ha cercato le 12 figure in 5.683.034 candele di 1059 serie (tutti i dati scaricati, non solo la raccolta). Entrata alla chiusura, uscita a due passi medi, traguardo a tre, al massimo 50 candele, costi compresi. Percentuale che arriva al traguardo, confronto con un momento a caso della stessa serie e incertezza:

| Figura | Casi | Riesce | A caso | ± |
|---|---|---|---|---|
| Rimbalzo | 4831 | 43,5 | 44,2 | 2,3 |
| Rottura | 56.286 | 45,4 | 44,6 | 1,2 |
| Linea di tendenza | 23.909 | 43,7 | 44,2 | 1,5 |
| Canale | 19.288 | 44,1 | 44,2 | 1,6 |
| Ritracciamento | 28.885 | 44,9 | 44,7 | 1,3 |
| Doppio massimo | 10.330 | 36,7 | 34,9 | 2,2 |
| Testa e spalle | 3173 | 35,4 | 34,9 | 2,5 |
| Triangolo | 21.364 | 40,9 | 39,7 | 1,0 |
| Incrocio di medie | 15.630 | 43,4 | 44,3 | 1,7 |
| Forza | 43.560 | 42,9 | 44,3 | 2,2 |
| Martello | 9862 | 40,4 | 43,7 | 2,7 |
| Inghiottimento | 10.138 | 43,3 | 43,9 | 2,1 |

Undici su dodici non si distinguono dal caso o quasi; il martello fa peggio; il triangolo è appena sopra, ma provando dodici figure uno così capita. Le definizioni sono nostre: chi le disegna in un altro modo può trovare numeri un po' diversi.

## Il punteggio
Dato che nessuna figura batte il caso, si premia ciò che dipende da chi gioca. **Metodo** (su 100): appoggio 30 (uscita dietro a una linea che il prezzo ha toccato davvero), misura 20 (rischio fino al 2%), respiro 15, premio 15, pazienza 20. Stagione vinta: metodo almeno 80, 90 o 95, almeno sei colpi, e davanti alla moneta, a un altro rivale, o a tutti. Il terzo obiettivo cambia ogni volta. Sotto il 60% del capitale la stagione finisce.

**Rivali**, regole dichiarate toccandoli: Adele segue la media di 50 candele, Bruno le va contro, la moneta tira a sorte. Tutti 2% di rischio, uscita a due passi medi, traguardo a tre.

**Diario**: guadagno medio per tipo di colpo con l'incertezza. Sotto 20 prove dice che sono troppo poche. «Tu contro la moneta» confronta ogni piano con lo stesso piano capovolto.

## Misure (`node prova.mjs 200`)
| Chi gioca | Vince facile / medio / difficile | Capitale finale mediano | Rovina |
|---|---|---|---|
| Passa sempre | 0 / 0 / 0 % | 10.000 | 0% |
| A caso | 0 / 0 / 0 | 9209 | 15% |
| Sempre su | 0 / 0 / 0 | 10.057 | 0% |
| Moneta | 0 / 0 / 0 | 10.007 | 0% |
| Segue la tendenza, alla cieca | 0 / 0 / 0 | 9983 | 0% |
| Controcorrente, alla cieca | 0 / 0 / 0 | 9977 | 0% |
| Rischia tutto | 0 / 0 / 0 | 5781 | 58% |
| Linee giuste tre volte su quattro | 53 / 31 / 8 | 10.180 | 0% |
| Buon metodo, rischio 1% | 51 / 46 / 18 | 10.055 | 0% |
| Buon metodo, rischio 2% | 53 / 48 / 29 | 10.091 | 0% |

Quanto conta la fortuna in una stagione: tutta, o quasi, nella somma dei guadagni; 40% nei punti; 3% nel metodo. Con lo stesso buon metodo la somma va da −5,2 a +6,8 volte il rischio in otto stagioni su dieci. Nel gioco è scritto.

File: `regole.js` conti, `figure.js` figure, `grafico.js` foglio, `game.js`, `disegni.js`, `stile.js`, `archivio.js`, `csv.js`, `fatti.js`, `scuola.js` (scritto da `conta.mjs`).
