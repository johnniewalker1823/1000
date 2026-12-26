# 133 — Il tassista (Roma, strade vere)

> **DA RIVEDERE prima di costruire (26 dic, sera). Quello che segue non va bene così.** Parole di chi gioca: «Se deve servire a imparare le strade non può darmi indicazioni durante il viaggio, né a voce né in altro modo. Farlo in 3d sarebbe bello ma quello che vedrei non c'entrerebbe nulla con la strada vera. C'è bisogno di un modo per espandere e allenare la memoria della mappa più la possibilità di improvvisare quando ti accorgi che non ricordi le istruzioni, oppure che le avevi interpretate male: capire dove ti potresti essere sbagliato, tornare indietro, fare il giro, usare la conoscenza già acquisita dell'area circostante o l'intuito per fare ipotesi, e se anche alla fine non trovi l'obiettivo, quanto meno hai esplorato la zona e ora la conosci un po' meglio.»
> Quindi: **niente aiuti in viaggio, niente città finta in 3D.** Prima si studia, poi si va a memoria, perdersi è parte del gioco e non è una sconfitta.
>
> **Deciso il 26 dic (sera):** si studia la mappa o si ascolta una spiegazione sola, poi si guida vedendo solo l'incrocio in cui si è (forma vera, resto buio, niente nord); chi si perde torna indietro, fa ipotesi, segna dove crede di essere e scopre alla fine se era giusto; le vie percorse entrano nella mappa personale; le vie dimenticate tornano più spesso; la zona cresce a mano o da sola.
> **Nomi delle vie: opzione** vederli o no («darebbero un aiuto che nella realtà spesso non c'è»).
> **Niente foto vere** (ci vorrebbe un account: «allora lascia stare»). Non riproporle.
> **Arrivo (approvato, «fallo poi provo e capiamo»):** il gioco non dice mai che si è arrivati; si accosta e si preme «È qui». Andando piano si vedono civici e insegne; coi nomi spenti si cerca la targa (costa tempo, a volte manca); un passante dice solo se la via è quella giusta. Dopo: com'è andata, quanto si era lontani, dove si è sbagliato; si riprova o si chiude.
> **Dati:** Overture Maps, uscita 2026-12-16 (strade da OpenStreetMap, licenza ODbL: va scritta la fonte nel gioco). Contiene forma delle vie, nomi, sensi, divieti di svolta.

**Che cosa allena:** sapersi muovere in una città vera, in modo che valga anche fuori dal gioco. Regola di chi gioca (26 dic): «non possiamo semplicemente mostrare la mappa intera, se no si capirebbe da lì dove andare. Bisogna simulare le stesse sfide che ci sono normalmente per uno che guida».

## Che cosa si vede guidando
- La strada dal posto di guida, in tre dimensioni: carreggiata con la larghezza vera, incroci con gli angoli veri, case con la pianta e l'altezza vere, alberi, semafori, fermate, chiese, monumenti, parchi, Tevere, binari del tram.
- **Mai la mappa, mai una freccia, mai una bussola, mai la propria posizione.** I nomi delle vie stanno sulle targhe di marmo agli angoli e si leggono solo da vicino, come nella realtà; ai grandi incroci ci sono i cartelli di direzione dove la fonte li dà.
- Specchietti e sguardo a destra e a sinistra: a un incrocio si può guardare dentro le traverse prima di decidere.

## Le difficoltà di chi guida davvero
1. **Decidere in tempo.** L'auto va avanti; se si sceglie tardi l'incrocio è passato. Il ritmo è calmo all'inizio e si può accostare (il tassametro corre).
2. **Il ritorno non è l'andata.** Sensi unici, svolte vietate, corsie: dai dati veri. Rifare la stessa corsa al contrario è una prova a sé.
3. **Rimediare.** Sbagliata una svolta, si rientra con le strade che ci sono: niente inversioni dove non si può.
4. **La destinazione è detta da una persona**, non da un punto: «via Merulana, all'altezza di Santa Maria Maggiore», «dietro la stazione», «al Policlinico, ingresso dal viale». A volte due tappe, a volte cambia idea.
5. **Partenza da un punto qualunque, girati in un verso qualunque.** Prima bisogna capire dove si è.
6. **Strade chiuse** (cantiere, corteo, mercato): la strada solita non c'è, serve l'alternativa.
7. **Notte e pioggia**: le targhe si leggono peggio, contano le forme dei luoghi.
8. Da non fare: traffico inventato spacciato per vero, scorciatoie che non esistono, tempi finti.

## Come si impara
- **A corsa finita, e solo allora, la mappa:** la strada fatta, la più breve, i punti dove si sono separate. È il momento in cui la mappa insegna.
- **Studio**, a parte e mai durante una corsa: si percorre una via dall'inizio alla fine con i nomi delle traverse; si guarda la mappa di una zona, poi si ricostruisce («quale via taglia queste due?», «indica da che parte è…» puntando il dito dal posto di guida, «di' le strade in ordine da qui a lì» come nell'esame dei tassisti di Londra).
- **Aiuti che costano mancia e calano:** chiedere al cliente («dopo il semaforo a destra») o a un passante; la risposta è a parole, come dal vero.
- Ripetizione distanziata sulle vie: tornano quelle dimenticate o sbagliate. Il livello lo regola `js/sali.js`.

## La zona
- Si sceglie il punto di partenza sulla mappa dei quartieri (o scrivendo una via, per esempio quella di casa) e la grandezza.
- Ampliare: **a mano**, un pezzo alla volta e dalla parte che si vuole, oppure **da solo**: quando la zona è conosciuta si aggiunge il pezzo confinante più utile. Le due cose si scambiano quando si vuole.
- «Conosciuta» si misura per via, non a punti: percorsa, riconosciuta senza targa, usata bene in una corsa. La zona si colora di ciò che si sa davvero.

## I dati
- OpenStreetMap, licenza ODbL: «© chi contribuisce a OpenStreetMap» sempre leggibile nel gioco. Roma dall'archivio Geofabrik (Centro), tagliata in tessere; altre città dal telefono, una volta sola, con lo stesso convertitore (`overpass-api.de` va nella Content-Security-Policy).
- Un solo formato per tutte: nodi, archi (nome, tipo, senso, corsie, larghezza, limite), divieti di svolta, case (pianta, piani), luoghi con nome. Tessere scaricate quando si apre la zona e poi tenute per giocare senza rete.
- Dove l'altezza di una casa manca si usa la media della via: è dichiarato nel gioco che le facciate sono indicative e le strade no.

## Com'è fatto
- `js/citta.js` (comune): convertitore, tessere, grafo, strada più breve con sensi e divieti, frasi per indicare un luogo. Provato con node su migliaia di corse: ogni destinazione raggiungibile, mai una svolta vietata nella strada consigliata.
- `games/tassista/`: vista (webgl, strade e case a tessere con nebbia in fondo), guida, clienti, studio, esame.
- Guida: l'auto segue da sola la corsia; chi gioca decide freccia a destra, a sinistra o dritto, velocità e accosto. Non si allena il volante, si allena la strada.
