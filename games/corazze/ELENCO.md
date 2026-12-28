# Corazze: fonti e scelte

Gioco originale nello stile di Diep.io. Dall'originale vengono le regole: forme da distruggere, livelli, otto qualità, albero dei carri, droni, trappole, rinculo, urti, guardiani. Nome, personaggi, facce, disegni, testi, suoni e codice sono nostri.

## Fonti
Lette per intero:
- **[W]** en.wikipedia.org/wiki/Diep.io
- **[T]** github.com/ABCxFF/diepindepth: `extras/tankdefs.json`, `extras/stats.md`, `physics/README.txt` (misure dell'originale raccolte dagli appassionati, licenza Apache 2.0)
- **[S]** github.com/ABCxFF/diepcustom: un server rifatto da appassionati (licenza AGPL). Consultato solo per i numeri, nessuna riga copiata.

Solo estratti trovati con la ricerca, pagine non aperte: **[F]** diepio.fandom.com (Polygons, Stats, Upgrades, Dominator, Crashers, i guardiani). La vita dei guardiani cambia da una fonte all'altra.

| Che cosa | Nell'originale | Fonte | Da noi |
|---|---|---|---|
| Esperienza | Da forme, carri e guardiani | W | Uguale, moltiplicata (vedi sotto) |
| Forme | Quadrato 10 di vita e 10 punti; triangolo 30 e 25; pentagono 100 e 130; pentagono gigante 3000 e 3000 | S, F | Uguali le prime tre; il gigante ha 1500 di vita e vale 2200 |
| Schegge che inseguono | 10 e 30 di vita, 15 e 25 punti | S, F | Uguale |
| Livelli | Fino a 45, curva che cresce del 6% a livello | S | Uguale |
| Punti | Uno a livello fino al 28, poi uno ogni tre: 33 in tutto | S, F | Uguale |
| Otto qualità | Cura, vita, danno da urto, velocità, tenuta e danno dei colpi, ricarica, velocità del carro; fino a 7 (10 per chi vive di urti) | T, F | Uguale, con nomi nostri |
| Vita | 50, più 2 a livello, più 20 a punto | T | Uguale |
| Dimensione e velocità | Salendo si diventa più grandi e più lenti | W, T | Uguale |
| Carri nuovi | Ai livelli 15, 30 e 45; dal carro di base si può saltare al 30 al carro da urto | W, F | Uguale |
| Rinculo | Sparare sposta indietro; le canne rivolte dietro danno velocità | W, T | Uguale |
| Urti | Il danno si divide in proporzione a chi ha meno vita | T | Uguale |
| Chi cade | Rientra a un livello più basso, tenendo parte dell'esperienza | W, S | Uguale |
| Guardiani | Quattro: uno sforna schegge, uno quadrati dai quattro lati, uno trappole, uno è un carro abbandonato | W, S | Quattro nostri con le stesse abitudini; il Relitto carica spinto dalle canne posteriori, senza droni |
| Bastioni | Quattro, neutrali; la squadra di chi li abbatte li prende | W, S | Uguale; un bastione nemico torna prima neutrale (F) |
| Basi delle squadre | Chi entra in quella nemica viene distrutto | W | Uguale: brucia in fretta |
| Nave madre | Una per squadra, si vince abbattendo quella nemica | W, F | «Le due rocche», ferme |
| Tutti contro tutti a eliminazione | Un cerchio che si stringe | W | «L'ultimo carro» |
| Labirinto | Un modo a parte | W | Un campo, da usare in ogni modo |

## Scelte nostre
- **Partite con una fine.** L'esperienza vale da 2,3 a 3,4 volte tanto, così il livello 45 è alla portata di una partita andata bene. Tutti contro tutti dura 7 minuti, L'ultimo carro 6 e mezzo al massimo, i modi a squadre 9 al massimo.
- **Classifica sui punti fatti in tutta la partita**, non su quelli rimasti dopo una caduta: altrimenti decideva l'ultimo minuto.
- **Danno fra carri più basso** dell'originale: dà il tempo di scappare a chi gioca con i pollici.
- **I cristalli ricrescono lontano dai carri**, così stando fermi non si raccoglie niente.
- **Il premio dei guardiani si divide secondo i danni fatti**; nell'originale va a chi dà l'ultimo colpo.
- **Vittoria di squadra** solo con almeno il 5% del lavoro fatto di persona.
- **L'ultimo carro:** un minuto di tregua per crescere e un carro di scorta a testa.
- **Senza fine:** tre carri, avversari che nel tempo diventano più svegli.
- **Mentre si scelgono i punti o il carro il tempo è fermo**: non c'è rete, quindi non toglie niente a nessuno.
- **Bastioni:** 700 punti, oppure tutti e quattro tenuti per 25 secondi.
- **Rimasti fuori:** gioco del rincorrersi fra squadre, cattura della bandiera, evasione, prova libera, forme brillanti, quattro squadre e alcuni carri molto simili ad altri.
- **Avversari guidati dal telefono.** Undici caratteri. Vedono solo quello che starebbe in uno schermo, reagiscono in ritardo, girano la canna a velocità umana e sbagliano la mira.

## Carri
Quarantatré più quello di partenza, nell'ordine dell'albero in `classi.js`. Si distinguono per come si usano: colpi in avanti, tutto attorno, da lontano, invisibili da fermi, droni, sciami, trappole, spinta, torrette che mirano da sole, urti.

## Prove
`node games/corazze/prova.mjs` con `partite`, `classi`, `duelli`, `fermi`, `regole`, `cause`: gli usi sono scritti in testa al file.
