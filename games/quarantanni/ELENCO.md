# Quarant'anni
Una vita dai 25 ai 65 anni, un mese dopo l'altro. Due traguardi insieme: soldi che bastino fino a 90 anni e abbastanza ricordi. Quattro persone fra cui scegliere, 122 partenze possibili (ogni sei mesi dal 1926 al 1986), 20 episodi di vita, 9 guai, 8 proposte (3 vere, 5 false, una delle false in due tempi), 2 momenti di Borsa che capitano quando capitano davvero nei dati. Nessun contenuto finito da esaurire: ogni vita è sorteggiata.

**File.** `regole.js` tutte le regole, senza disegno · `eventi.js` episodi e testi · `storico.js` dati veri, riusabili da altri giochi (nessun import; `valore`, `posto`, `data`, `borsaTotale`, `statoTotale`) · `prepara-dati.mjs` li rifà dai file scaricati · `disegni.js`, `stile.js`, `game.js` · `prova.mjs` vite simulate.

**Regole.** I costi sono in mesi di vita; un mese costa 100 monete all'inizio e segue i prezzi veri. Tre posti: barattolo (non rende), Stato (titoli a dieci anni sempre rinnovati), Borsa (dividendi reinvestiti). Vendere costa 2 su 100 con calma, 10 su 100 di fretta. Prestito: tasso dello Stato più 8 punti. Casa: 60 mesi di vita, 12 subito, il resto in 20 anni al tasso dello Stato più 1,3 punti; affitto 30 monete su 100 di spesa, che sale con i prezzi. Dopo un crollo di almeno il 20% è più facile restare senza lavoro. In pensione i soldi rimasti tengono il passo dei prezzi, senza altro guadagno.
**Inventati da noi**, non presi da una statistica: paghe, costi, probabilità dei guai, spese di vendita, pensione, tassi del prestito e del mutuo, esito delle proposte.
**Le facce** di chi propone sono uguali per tutti: una truffa si riconosce solo dalle carte.

## Fonti dei dati (scaricati il 28 dicembre 2026)
Raccolte di https://github.com/datasets:
- `s-and-p-500` (ODC PDDL): Borsa, dividendi, prezzi al consumo e interesse a lunga scadenza negli Stati Uniti dal 1871, preparati da Robert Shiller, https://shillerdata.com/. È la sola raccolta usata nel gioco.
- Solo in `storico.js`, per altri giochi: `gold-prices` (ODC PDDL; prezzi World Bank, CC BY 4.0), `oil-prices` (ODC PDDL; U.S. Energy Information Administration), `exchange-rates` (ODC PDDL; Federal Reserve Board H.10), `house-prices-us` (ODC PDDL; solo la serie pubblica FHFA), `cpi` (CC BY 4.0; World Bank da IMF, solo Italia).
- Il Giappone e i 34 anni dal massimo del 1989 (superato il 22 febbraio 2024): Wikipedia in inglese, `Nikkei_225`.

**Non trovati** con fonte raggiungibile e licenza chiara: Borsa italiana, titoli di Stato italiani, conti di risparmio. Per questo tutto il gioco usa i dati americani, e lo dice.

## Misure
`node prova.mjs 1000`: mille vite per livello. Quante volte si raggiungono entrambi i traguardi, e fra parentesi fino a che età durano i soldi nella vita di mezzo.

| Come si gioca | Facile | Medio | Difficile |
|---|---|---|---|
| fermo (sempre no, tutto nel barattolo) | 0% (76) | 0% (73) | 0% (72) |
| a caso | 11% (93) | 3% (85) | 1% (81) |
| discreto: una scelta su quattro a caso, divide 2-3-5 | 74% (126) | 45% (101) | 32% (92) |
| sempre il primo tasto | 14% (93) | 6% (85) | 1% (80) |
| prende ciò che costa di più | 51% (103) | 14% (86) | 5% (80) |
| accetta ogni proposta, poi bene | 94% (117) | 47% (91) | 24% (83) |
| rifiuta ogni proposta, poi bene | 97% (122) | 53% (91) | 35% (85) |
| vita buona, soldi nel barattolo | 99% (110) | 54% (94) | 28% (87) |
| vita buona, tutto allo Stato | 99% (123) | 69% (101) | 46% (92) |
| insegue ciò che è salito | 97% (122) | 65% (99) | 44% (91) |
| vende quando crolla | 98% (125) | 68% (101) | 50% (94) |
| tutto in Borsa, niente riserva | 98% (139) | 74% (107) | 63% (98) |
| divide 2-3-5 e tiene | 97% (131) | 72% (103) | 53% (95) |
| paziente: riserva di 6 mesi e Borsa | 99% (131) | 68% (100) | 43% (90) |
| paziente: riserva di 3 mesi e Borsa | 99% (136) | 71% (103) | 50% (94) |
| paziente, più calmo dopo i 57 | 99% (128) | 68% (100) | 44% (90) |
| paziente avaro (pochi ricordi) | 0% (169) | 0% (138) | 0% (125) |
| paziente che non rinuncia a niente | 42% (89) | 10% (80) | 2% (76) |
| bravo: riserva, conta i ricordi | 93% (142) | 75% (113) | 59% (100) |

**Solo i soldi, a parità di vita**: 120 mesi versati in quarant'anni, senza imprevisti, da tutte le 122 partenze. Mesi di vita alla fine.

| Dove si mettono | Mediana | Peggiore | Migliore | Quante volte batte la Borsa tenuta |
|---|---|---|---|---|
| tutto nel barattolo | 65 | 46 | 81 | 0% |
| tutto allo Stato | 218 | 76 | 373 | 0% |
| tutto in Borsa e pazienza | 638 | 318 | 1216 | 0% |
| divide 2-3-5 e tiene | 413 | 194 | 663 | 0% |
| a caso, ogni anno | 130 | 64 | 198 | 0% |
| insegue ciò che è salito nell’ultimo anno | 294 | 100 | 596 | 2% |
| vende dopo −20%, rientra dopo +50% in tre anni | 431 | 179 | 767 | 1% |
| vende dopo −20%, rientra al nuovo massimo | 444 | 209 | 970 | 0% |

In questi dati la strategia semplice vince quasi sempre (dal 98% al 100% delle partenze): tenere la Borsa e aspettare. Inseguire, vendere nei crolli e lasciare tutto nel barattolo rende meno, e una riserva grande in media costa più di quanto salvi. Per questo il gioco non sta nell'indovinare la Borsa, ma nel resto: quando spendere per un ricordo e quando no, il tenore di vita, casa o affitto, la polizza, le proposte da leggere, e non farsi svuotare da un guaio. Chi pensa solo ai soldi non vince mai, e chi non rinuncia a niente perde quasi sempre a medio e difficile, due volte su tre a facile.
