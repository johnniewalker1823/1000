# Lembi: fonti e scelte

Gioco originale nello stile di Paper.io. Dall'originale vengono solo le regole di base e il genere. Nome, personaggi, facce, fogli, motivi, aspetti, testi, disegni e suoni sono nostri.

**Come sono state lette le fonti:** solo estratti trovati con la ricerca. Le pagine non si aprivano da qui, quindi nessuna è stata letta per intero. Dove una regola viene da una fonte sola è scritto.

| Che cosa | Nell'originale | Fonte | Da noi |
|---|---|---|---|
| La propria scia | Chi la tocca perde | io-games.fandom.com/wiki/Paper.io | Uguale |
| La scia degli altri | Chi la tocca elimina chi l'ha lasciata | io-games.fandom.com/wiki/Paper.io | Uguale |
| Chiudere | La scia deve tornare al proprio territorio; quello che racchiude diventa di chi chiude, anche se era di altri | crazygames.com/game/paper-io-2 e varie guide | Uguale |
| Scontro di testa | Su terreno libero cadono entrambi, sul proprio si è avvantaggiati | Una guida a Paper.io 3D. Per il primo e il secondo gioco non trovato. Una fonte debole (seeles.ai) dice invece che cade chi ha meno territorio | Chi è sul proprio colore si salva, gli altri cadono |
| Chi cade | Il suo territorio sparisce | Una fonte sola | Uguale; a squadre sparisce solo il pezzo preso da chi cade |
| Rientro | Gli avversari rientrano, chi gioca no | Una fonte sola | Dipende dal modo, vedi sotto |
| Modi | Classic, Small, Fast, World Conflict | io-games.fandom.com | Quattro modi nostri |
| Squadre | Ci sono | Scheda dell'App Store | Tre contro tre, con regole nostre |

## Non trovato, deciso da noi
- **Chi viene chiuso del tutto:** chi resta senza nemmeno un quadretto cade, anche se nessuno ha toccato la sua scia.
- **Il bordo del foglio:** non fa cadere, ci si scivola contro. Le fonti non erano chiare.
- **Arrivare a casa e venire tagliati nello stesso istante:** prima si chiude, quindi chi arriva è salvo.

## Scelte nostre
- **Modi.** Tre minuti: si rientra sempre, conta il foglio alla fine. Tutto il foglio: pedine contate (4, 2, 2); chi viene tagliato da chi gioca non rientra; con il foglio vuoto di avversari e almeno metà conquistata, il resto si riempie da sé. Senza fine: una pedina sola, avversari che si svegliano con il tempo. Tre contro tre: pedine contate per chi gioca (5, 4, 4), si rientra sul foglio della squadra; per vincere, almeno il 10% del foglio va preso di persona, così nessuno vince stando fermo dietro ai compagni.
- **Compagni di squadra** meno intraprendenti degli avversari, perché la partita la decida chi gioca.
- **Nessun potenziamento.** Colori, motivi, scie e pedine si aprono giocando e cambiano solo l'aspetto.
- **Avversari guidati dal telefono, e il gioco lo dice.** Vedono solo il foglio attorno a loro, con ritardo, e sbagliano le distanze; muovono la stessa cosa di chi gioca, la direzione. Più il livello è alto, meno i difetti del carattere costano.
- **Comando:** velocità, raggio della leva e modo di partenza scelti con un dito simulato (`prova.mjs comandi`), non con persone.
- **Stelle:** soglie tarate sulle partite simulate. A squadre contano solo se si vince, e misurano quanto foglio si è preso di persona.

## Prove
`node games/lembi/prova.mjs` con `partite`, `caratteri`, `comandi`, `velocita`, `riempi`, `regole`: gli usi sono scritti in testa al file.
