# La soffiata
Sei aziende (cinque al tavolo, sei con quattro avversari), sei caratteri, sei vantaggi, 4, 5 o 7 giri. Ogni giro è sorteggiato, quindi le partite non finiscono.

## Da dove viene la struttura
Genere di riferimento: Stockpile (Seth Van Orden, Brett Sobol; Nauvoo Games).

**Letto solo nei riassunti del motore di ricerca** (28 dicembre 2026), non nelle pagine: ultraboardgames.com/stockpile/game-rules.php ed en.doc.boardgamearena.com/Gamehelpstockpile non si aprono da questa sessione (nome non risolto), e il regolamento dell'editore (nauvoogames.com/rules/Stockpile_Rules.pdf) non è stato aperto. Da rileggere quando si può.

Come lì, secondo quei riassunti:
- ognuno riceve in segreto un'azienda con la sua previsione;
- i mucchi sono tanti quante le persone e cominciano con una carta scoperta; ognuno mette una carta scoperta e una coperta, nello stesso mucchio o in due diversi;
- si offre a turno finché ogni mucchio ha una sola persona sopra;
- fra le carte ci sono spese da pagare; dopo l'asta si vende, poi i prezzi si muovono;
- un titolo che sale troppo raddoppia le azioni, uno che arriva a zero le fa perdere;
- persone con un vantaggio iniziale diverso.

## Scelte nostre
- Nomi, aziende, disegni, persone, caratteri, testi, suoni.
- Tutti i numeri: 20 monete, prezzi da 5, movimenti +4 +3 +1 −2 −3 (con sei titoli anche −1), offerte 0 1 3 5 8 11 15 19 24, al massimo quattro carte per mucchio, spese da 2 a 4.
- A 12 le azioni raddoppiano e il prezzo si dimezza, quindi il valore resta quasi uguale. A zero il titolo riparte da 4.
- Nella vendita si possono anche **comprare** fino a due azioni di un titolo: è il modo di usare ciò che si è capito.
- Chi ha offerto meno vende per primo, chi ha offerto di più per ultimo: pagare dà anche informazioni.
- La carta soffiata fa leggere la busta di un'altra persona.
- Si vende un titolo intero, i mucchi si aprono davanti a tutti, niente premio di maggioranza.
- Il taccuino, le letture suggerite a livello facile, la revisione a fine giro, i sei vantaggi.

## Avversari
Stesse regole e stesse informazioni di chi gioca (`mente.js`). Decidono dal movimento atteso di ogni titolo, partendo dalla propria busta. Da ogni offerta, vendita, acquisto e carta coperta si calcola quanto si spiega con ciascuna busta possibile (`letture`): lo stesso conto serve agli avversari, ai suggerimenti del taccuino e alle prove. Il livello cambia quanto leggono gli altri (0,1, 0,5 e 1) e quanto sbagliano, mai che cosa vedono. Leggono anche chi gioca, che quindi può fingere.
Ognuno ha sempre lo stesso carattere: Tullio non rischia, Rosa tiene tutto, Nando fa finte, Ines salta in alto, Bruno rilancia poco, Elsa guarda gli altri. Le facce reagiscono solo ai prezzi già scoperti.

## Misure
`node games/soffiata/prova.mjs [partite] [chi,chi] [avversari] [livello]`. Vittorie contro tre avversari, 5 giri, 300 partite per casella (alla pari 25%), fra parentesi il patrimonio medio:

| chi gioca | facile | medio | difficile |
|---|---|---|---|
| fermo | 0% (106) | 0% (107) | 0% (105) |
| a caso | 0% (90) | 0% (89) | 0% (90) |
| vende sempre tutto | 0% (100) | 0% (99) | 0% (98) |
| tiene sempre tutto | 5% (133) | 5% (134) | 2% (130) |
| non offre mai | 17% (171) | 7% (171) | 3% (168) |
| offre a caso | 19% (167) | 8% (163) | 3% (163) |
| usa solo la propria busta | 39% (186) | 23% (184) | 15% (185) |
| guarda anche gli altri, con distrazioni | 38% (182) | 23% (184) | 15% (182) |
| guarda anche gli altri | 50% (194) | 31% (196) | 23% (197) |
| combina tutti gli indizi | 58% (201) | 45% (204) | 32% (200) |

«Non offre mai» e «offre a caso» per il resto giocano bene (comprano e vendono secondo la propria busta). «Guarda» usa poche regole a occhio, senza formule. Con due avversari (100 partite) leggere rende meno, perché c'è meno da leggere: propria busta 56, 35, 28%; guarda 55, 42, 35%; combina 60, 40, 37%. Con quattro, a medio (60 partite): 18, 28, 30%.
