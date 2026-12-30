# Vetrino: fonti e scelte

Gioco originale nello stile di Agar.io. Dall'originale vengono le regole e il genere. Nome, ambiente (una goccia d'acqua al microscopio), personaggi, facce, disegni, testi e suoni sono nostri.

**Come sono state lette le fonti.** Aperta davvero: la voce inglese di Wikipedia «Agar.io». Le altre (Agar.io Wiki su fandom.com, guide) non si aprivano da qui: ne sono stati letti solo gli estratti trovati con la ricerca. Quando più fonti non vanno d'accordo è scritto.

| Regola | Nell'originale | Fonte | Da noi |
|---|---|---|---|
| Crescere | Mangiando i puntini sparsi e i corpi più piccoli | Wikipedia | Uguale |
| Chi si può mangiare | Serve essere più grandi del 25% circa; la soglia cambia un po' fra le versioni | Guide (estratti) | 1,25 volte la massa, coprendo l'altro quasi del tutto |
| Velocità | Cala con la massa elevata a 0,2245: inseguendo e basta non si raggiunge quasi mai chi è più piccolo | Codice di MultiOgar (server libero che rifà l'originale), `Cell.js` | Uguale |
| Massa che cala | Poco alla volta, sempre; chi è grande perde di più | Wikipedia e guide (estratti) | 0,2% al secondo per chi è piccolo, di più per chi è grande (a 500 il doppio); mai sotto 20 |
| Dividersi | In due parti uguali, una scatta avanti; al massimo 16 pezzi; servono 36 di massa. La metà lanciata fa 780 delle loro misure (78 delle nostre), qualunque sia la grandezza | Wikipedia; MultiOgar, `GameServer.js` | Uguale |
| Quanto si vede | 1920 × 1080 delle loro misure, più largo per chi cresce | MultiOgar, `PlayerTracker.js` | Circa tre quarti: di più, su un telefono, sarebbe troppo piccolo |
| Con chi si gioca | Si entra in una partita già cominciata: di continuo c'è chi arriva piccolo e chi se ne va, accanto a chi gioca da molto | Funzionamento dei server; Wikipedia | Chi è già lì parte fra 20 e 60, e in più otto vanno e vengono ogni 30-55 secondi. Tranne in «La goccia si asciuga», dove si parte tutti uguali |
| Riunirsi | Circa 30 secondi più il 2,33% della massa; altre guide dicono 15 secondi o un minuto | Agar.io Wiki e guide (estratti) | 30 secondi più il 2,33% della massa del pezzo |
| Espellere massa | Una piccola parte, anche per nutrire altri; non torna tutta | Wikipedia e guide (estratti) | Costa 18, la goccia vale 13, e vola lontano quanto la metà lanciata (in MultiOgar 18 e 14) |
| Corpi spinosi (virus verdi) | Chi li mangia si spezza in tanti pezzi e prende 100 di massa; chi è piccolo ci si nasconde sotto | Wikipedia | Uguale |
| Da quando si scoppia | Oltre 130 o 133 | Guide (estratti) | 133 |
| Nutrire un corpo spinoso | Dopo 7 gocce ne parte uno nuovo, nella direzione dell'ultima | Guide (estratti); Wikipedia dice solo che si divide in due | Uguale |
| Sorgenti rosse (virus rossi) | Mangiano chi ha meno di 200 e ne ributtano la massa in puntini; chi ha più di 200 può mangiarle e prende 200. Solo in Experimental e Battle Royale. In Experimental lasciano anche cibo attorno e le gocce spingono | Wikipedia; il cibo attorno da una guida (estratto) | Uguale, nel vetrino «Sorgenti rosse». Mangiarle fa anche scoppiare, come le verdi. Le gocce spingono solo le rosse |
| Chi viene mangiato del tutto | Riparte piccolo | Wikipedia | Riparte da 20; nei modi a una vita sola la partita finisce |
| Squadre | Tre colori, fra compagni non ci si mangia, conta la massa della squadra | Guide (estratti) | Uguale, cinque contro cinque contro cinque |
| Battle Royale | L'ultimo che resta, zona che si stringe dopo circa due minuti | Guide (estratti) | «La goccia si asciuga»: una vita, l'acqua si ritira dopo 45 secondi |
| Tutti contro tutti | Ci sono (Free-For-All, e Classic sul telefono); che non abbia un termine non è scritto nelle fonti lette | Wikipedia | «Sei minuti» con un traguardo, e «Senza fine» |

Lasciati fuori: Party (serve la rete), Rush e Burst (le fonti ne danno solo il nome), ogni aumento di massa comprato.

## Scelte nostre
- **Senza fine:** una vita sola. A 300, 650, 1100, 1650, 2300 e poi ogni 800 il vetrino si allarga, arrivano altri, sono più svegli, e la massa di tutti cala più in fretta.
- **Tre squadre:** per vincere almeno un decimo della massa della squadra deve essere di chi gioca, contando in parte anche quella regalata ai compagni. Così nessuno vince stando fermo.
- **All'asciutto** si perde massa in fretta, e sotto 9 si sparisce.
- **Triangoli:** verde si può mangiare, rosso può mangiarti, vuoto può mangiare solo i tuoi pezzi piccoli. Dicono solo ciò che si vede già dalla grandezza.
- **Comando:** la direzione resta anche alzando il dito, così lo stesso dito può premere un tasto; un tocco senza trascinare ferma.
- **Avversari guidati dal telefono, e il gioco lo dice.** Stesse regole e stessi comandi. Vedono soltanto un riquadro grande quanto lo schermo di chi gioca alla loro taglia, com'era da un quarto di secondo a mezzo secondo prima; non vedono chi è del tutto sotto un corpo spinoso; sbagliano le misure a occhio. La difficoltà cambia solo questi difetti e quanto osano. La piantina mostra solo chi gioca, i compagni e i corpi spinosi.
- **Ci si fa prendere per come si gioca, mai per finta distrazione.** Chi è sullo schermo si vede sempre. Gli errori sono di giudizio (`LIV` in `testa.js`): quanto lontano arriva chi si divide, quanto ci si avvicina al pericolo per mangiare, se la fuga porta contro il bordo o addosso a un altro. La difficoltà cambia questi. Il vetrino è più piccolo di prima (da 400 a 300 di lato), così le strade chiuse si creano da sole, anche per chi gioca.
- **Partenza:** chi gioca comincia da 36, 28 o 20 secondo il livello.
- **Nessun potenziamento.** I sei colori sono aperti da subito.
- Classifica, comando, telecamera e facce sulla tela vengono da `games/lembi`.

## Prove
`node games/vetrino/prova.mjs` con `partite`, `caratteri`, `regole`, `fermi`, `tempi`: gli usi sono scritti in testa al file.

`succede` misura quanto succede a chi gioca senza trucchi (`insegue`) o dividendosi (`taglia`). `come` dice in che modo avviene ogni cattura: divisione, a pezzi, bordo, in mezzo a due, o semplice rincorsa. La rincorsa deve restare una piccola parte.
