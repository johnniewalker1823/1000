# Acque vive: fonti e scelte

Gioco originale nello stile di Deeeep.io. Dall'originale vengono le regole e il genere. Nome, mappa, animali disegnati, personaggi, testi e suoni sono nostri.

**Come sono state lette le fonti.** Né la wiki dell'originale (deeeepio.fandom.com) né la guida dei giocatori su Google Sites si aprivano da qui: ne sono stati letti solo gli **estratti trovati con la ricerca**, come per tutte le altre pagine citate sotto. Dove una regola non è stata trovata è scritto.

| Regola | Nell'originale (estratti) | Fonte | Da noi |
|---|---|---|---|
| Crescere | Si nasce animali piccoli, si mangia, si evolve | TV Tropes, Kotaku | Uguale |
| Gradini | Dieci, con più di cento animali | Guida dei giocatori, wiki | Sette, con trentadue animali |
| Scelta | Dal gradino 1 al 2 dipende dall'animale; dopo si sceglie liberamente. Si può anche non evolvere | Guida | Tre proposte per volta, secondo l'albero dell'album; si può non scegliere |
| Chi viene preso | Lascia bocconi che valgono molto | Guida | Uguale |
| Perdita quando si viene presi | Non trovata nelle fonti lette | – | Scelta nostra: resta il 45% dell'esperienza e si riparte da un gradino più basso |
| Ambienti | Oceano, barriera, foresta di alghe, Artico, estuario, palude, lago e, sotto a tutto, l'abisso | Wiki, guida | Fiume, barriera, mare aperto con foresta di alghe e isola, mare gelato, abisso sotto a tutto |
| Ossigeno, pressione, temperatura, salinità | Ogni animale resiste un certo numero di secondi (per il pesce palla 15 fuori dall'acqua, 10 al freddo, 5 nell'abisso) | Wiki | Uguale; i secondi degli animali sono nostri. Finiti quelli si perde vita |
| Scatto caricato | Tocco = normale; tenuto e lasciato = caricato; sul telefono si annulla portando via il dito dal tasto | Wiki, comandi | Uguale |
| Barre dello scatto | Si riempiono mangiando; le abilità di solito ne costano una | Guida | Uguale; da noi tornano anche da sole, più piano |
| Abilità | Pesce palla che si gonfia, sta fermo e restituisce il danno; rana pescatrice nascosta con un'esca; anguilla elettrica; polpo che si maschera; orca che afferra; capodoglio con un'onda | Wiki, guida | Stesso principio, numeri nostri; le altre abilità partono da come vive l'animale |
| Perle (Pearl Defense) | Due squadre; prima la conchiglia più lontana dalla base; la perla si porta alla propria conchiglia; toccandola la squadra di casa la rimanda indietro; chi le ha entrambe vince; dentro il territorio altrui si perde vita; remore di guardia; alberi di evoluzione diversi | Wiki, guida | Uguale, cinque contro cinque, si parte dal gradino 3 |
| Tutti contro tutti | C'è, senza un termine nelle fonti lette | Wiki | «Otto minuti» con un traguardo, e «Senza fine» |

Lasciati fuori: tutti contro tutti a squadre e uno contro uno (la prima somiglia alle perle senza obiettivo, la seconda dura poco), ogni aspetto comprato.

## Fatti sugli animali
Nell'album c'è un fatto solo dove una fonte lo dice (estratti trovati con la ricerca, pagine non aperte): krill, murena, cavalluccio, spinarello, lontra gigante, anguilla elettrica, luccio (Wikipedia; per il cavalluccio anche Scripps e National Geographic; per il luccio anche IGB Berlino); squalo martello (Florida Atlantic University, American Museum of Natural History); pinguino imperatore (National Geographic; Davenport 2011); capodoglio (Scientific Reports, Smithsonian); nautilo (Aquarium of the Pacific, San Francisco Zoo); pulcinella di mare (National Geographic, BirdLife); orca (CBC); tartaruga, medusa, polpo, rana pescatrice (Smithsonian); balena azzurra (Natural History Museum, American Museum of Natural History). **Senza fatto**, perché non è stata trovata una fonte: gli altri. Le grandezze nel gioco non sono in scala.

## Scelte nostre
- **Gradino più alto non vuol dire vittoria sicura**, ma quasi: si può mordere chiunque. Rosso = più in alto di te, verde = più in basso.
- **Senza fine:** una vita sola. Superando certe quote di esperienza arrivano altri, più svegli.
- **Le perle:** per vincere almeno il 15% del lavoro della squadra deve essere di chi gioca, così nessuno vince stando fermo.
- **Nessun sangue:** chi viene preso si scioglie in bolle e lascia bocconi dorati.
- **Avversari guidati dal telefono, e il gioco lo dice.** Stesse regole e stessi comandi. Vedono solo un riquadro grande quanto lo schermo di chi gioca alla loro taglia, con un ritardo umano; non vedono chi è nascosto, nell'inchiostro o nel buio. La difficoltà cambia solo ritardo, errori, distrazione e quanto usano l'abilità. La faccia dice come stanno, mai che cosa faranno.
- **Nessun potenziamento** che resti fra una partita e l'altra: i tre animali di partenza sono aperti da subito.
- Il terreno disegnato e quello degli urti sono lo stesso campo di distanze.
- Classifica, comando, telecamera e facce sulla tela vengono da `games/lembi`.

## Prove
`node games/acquevive/prova.mjs` con `partite`, `forza`, `fermi`, `regole`, `crescita`, `tempi`: gli usi sono scritti in testa al file.
