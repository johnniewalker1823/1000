# Anni al rialzo: che cosa c’è

Milano, 1985-87. Uno studio di Borsa, dieci milioni di lire, sei settimane da cinque giorni, una per capitolo. Al centro ci sono la vita e la carriera: i soldi da soli non bastano per il finale migliore.

## La giornata
1. **Mattina, in ufficio:** il giornale, da una a tre notizie disegnate. Con poca energia se ne leggono meno.
2. **Telefono:** un cliente chiede «tengo o vendo?». Un consiglio costa una forza; se è giusto paga e fa crescere la fiducia.
3. **Borsa:** da tre a sei titoli. Ogni ordine costa una forza e lo 0,7% di commissione. Poi si suona la campana, i prezzi si muovono un titolo alla volta, e un tocco dice perché.
4. **Sera:** una cosa sola fra riposo, famiglia, sport e lavoro (straordinario, corso, cena con un cliente). Certe sere sono speciali: compleanno, recita, tennis.

**Il corpo:** l’energia dà le forze (da 1 a 4, più una con l’ufficio grande) e le notizie leggibili; la salute dice fin dove risale l’energia; gli affetti fanno dormire meglio, e sotto un quarto tolgono una forza. A terra si va in ospedale: la Borsa va avanti da sola.

## Perché i prezzi si muovono (`logica.js`)
Il copione della settimana è scritto prima, come somma di cause: ciò che fa chi gioca non lo cambia. Resta solo un tremolio piccolo (circa l’1% al giorno), dichiarato come tale.

| Causa | Che cosa succede |
|---|---|
| Fatto | in parte già all’apertura, il resto fra oggi e i due giorni dopo; alcuni toccano più titoli |
| Voce | il prezzo si è già mosso, poi torna indietro |
| Notizia vecchia | niente: il prezzo si era mosso due giorni prima |
| Conti | annunciati prima, poi un indizio (giusto 88 volte su 100), poi il salto |
| Dividendo | si incassa, e il prezzo scende della stessa cifra |
| Umore della Borsa | muove tutti i titoli insieme |
| Notizia a metà seduta | metà effetto subito, metà il giorno dopo, quando si legge |

I tre corsi serali mostrano accanto alle notizie: quali titoli toccano, se sono voci o cose vecchie, quanto sono forti. Mai la direzione. A facile il primo aiuto c’è già.

## La carriera
Quattro uffici, tre case, tre modi di viaggiare, vacanza al mare; quattro clienti; Adele Brambati che dirige lo studio; Renzo Folli che offre soffiate vietate (tre volte: si può sempre dire di no, e si vince senza). Sette finali: un nome sulla porta, l’attico silenzioso, il conto del corpo, una vita a misura, si ricomincia da poco, la scrivania vuota, fuori dal recinto.

53 fatti, 12 voci, 12 indizi, 9 notizie sull’umore della Borsa: si mescolano ogni volta.

## Dal gioco che ha ispirato questo
**Che cosa si è potuto leggere di STONKS-9800:** solo i riassunti dei risultati di ricerca (Steam, GOG, Gamers Heroes, TV Tropes); le pagine non erano raggiungibili. Dicono: vita di chi lavora in Borsa nel Giappone degli anni Ottanta, fatta soprattutto di testo; si comprano azioni, si incassano dividendi, si seguono i prezzi; c’è la salute da tenere d’occhio; ci sono pachinko e corse dei cavalli.

**Come lì:** l’epoca, le azioni con i dividendi, la salute che conta insieme ai soldi.
**Nostro:** Milano, la giornata in quattro momenti, le forze, le cause scritte dietro ogni prezzo, le telefonate, le sere, i capitoli, i finali, e tutti i nomi, i disegni e i testi. Niente gioco d’azzardo.

## Fatti veri e fonti
Letti nella pagina:
- Ottobre 1987: disavanzo commerciale americano annunciato il 14, New York giù il 14, il 15 e di più il 16; Londra chiusa il 16 per la tempesta; il 19 crollo prima in Asia, poi in Europa, poi a New York (−22,6%): Wikipedia in inglese, «Black Monday (1987)».
- Facciata della Borsa in travertino con scalinata e sculture, contrattazioni a voce fino all’inizio degli anni Novanta: Wikipedia, «Palazzo Mezzanotte». Il disegno è semplificato e le statue sono nostre.

Letti solo nel riassunto dei risultati di ricerca, non nella pagina intera:
- acquisti dei fondi comuni che spingono la Borsa a inizio 1986; invito alla prudenza del presidente della Consob (3 aprile 1986); caduta di martedì 8 aprile e risalita con gli acquisti delle banche (11 aprile 1986); Milano giù di circa un terzo nel 1987: archivio de «l’Unità»;
- l’uso di notizie riservate diventa reato in Italia solo con la legge 157 del 17 maggio 1991: per questo qui il divieto è una regola dello studio, non una legge.

**Scelte nostre:** l’ampiezza dei movimenti a Milano giorno per giorno, i riscatti dei fondi nel giugno 1987, prezzi, paghe, multe, titoli di giornale, e i conti chiusi alla fine di ogni settimana.

## Prove
`node games/alrialzo/prova.mjs [partite] [livello]`: undici modi di giocare. Con 1000 partite per riga (facile / medio / difficile):

| Chi gioca | Finale migliore | Fuori dallo studio |
|---|---|---|
| non fa niente | 0% / 0% / 0% | 100% / 100% / 100% |
| compra a caso | 0% / 0% / 0% | 75% / 96% / 99% |
| lavora sempre, legge le notizie | 0% / 0% / 0% | 1% / 39% / 54% |
| compra e tiene | 0% / 0% / 0% | 99% / 100% / 100% |
| insegue chi è salito ieri | 0% / 0% / 0% | 73% / 97% / 100% |
| compra chi è nominato | 0% / 0% / 0% | 86% / 98% / 99% |
| solo vita, niente Borsa | 0% / 0% / 0% | 100% / 100% / 100% |
| legge le notizie, sere a caso | 10% / 4% / 1% | 0% / 27% / 54% |
| discreto: legge e si cura | 48% / 21% / 2% | 0% / 16% / 44% |
| bravo: legge, pesa e si cura | 89% / 66% / 17% | 0% / 3% / 18% |
| bravo + soffiate | 27% / 18% / 5% | 37% / 75% / 78% |
