# L'esame dei ladri — elenco per chi disegna

Contratto fra logica (`logica.js`, `testi.js`, `game.js`) e disegni (`scene.js`, `gente.js`). Gli id non cambiano più.

## Convenzioni
- Misure in unità di scena: altezza sempre 400. Sul telefono in verticale si vedono circa 450–500 unità di larghezza per volta.
- **Persone**: a scala 1 un adulto è alto 100 (anche a 45 da terra, come in `js/passo.js`); `davanti(y)` di solito va da 1.2 (in fondo) a 1.9 (vicino). `passo` = fase 0–1 (`e.ps` di passo.js), `am` = quanto si muove 0–1 (`e.am`), `dir` da −1 a 1 (graduale, mai 0), `t` secondi. `parla` bool. `espr`: normale, contento, triste, arrabbiato, sorpreso, sospetto, imbarazzato, pensoso, orgoglioso, spaventato. `gesto`: null, 'mano' (porge o prende), 'indica', 'spalle' (alza le spalle), 'braccia' (conserte), 'inchino', 'dorme', 'seduto'.
- Le persone le mette in scena il motore con `persona(...)`: in `fondo/vivo/avanti` non vanno disegnate. In `cose` c'è una voce con l'id della persona: `x,y,w,h` = rettangolo che la contiene, piedi in `(x+w/2, y+h)`; `dir` (1 o −1) = dove guarda; `gesto` facoltativo. `px,py` = dove si ferma Milo per parlarle.
- `cose[...]`: `x,y` = angolo in alto a sinistra, almeno 44×44. `px,py` dentro `suolo`.
- `suolo`: un poligono solo, anche concavo. Facoltativo `ostacoli: [[x,y,w,h],…]` (basi dei mobili a cui si gira attorno).
- Uscite: id `a_<scena>`, anche loro in `cose` (porta, arco, strada, scala).
- `o.giorno`: false = notte con lanterne, true = giorno. Gli altri campi di `o` sono scritti sotto. Una cosa assente (es. `penna: false`) semplicemente non si disegna.
- La gente e gli oggetti restano gli stessi in tutto il gioco. Clotilde (oca) a scala 1 è alta 45.

## Scene
| scena | w | luce | stati in `o` | persone in `cose` | cose | uscite |
|---|---|---|---|---|---|---|
| **gilda** — sala dei ladri, nel retro della taverna, vecchia e dignitosa | 760 | notte e giorno (interno) | `tesoro: chiuso\|aperto` | ottoline (al tavolo), perpetua, maestro1, maestro2, maestro3, maestro4 | tavolo (lungo, apparecchiato), cucchiaio (sul tavolo), targhe (parete con targhette dei soci), fondatrice (ritratto della fondatrice), porta_tesoro (blindata) , camino | a_taverna |
| **taverna** — «Il gancio dritto» | 820 | notte e giorno | `lampada: cappello\|paralume` (un cappello da ammiraglio fa da paralume sopra il marinaio) | marinaio (seduto sotto la lampada), perpetua, maestro1 | lampada, pane (tavolo con pagnotta), cartello («Vietato cantare La Campana»), botti, gancio (un gancio da pesce dritto, appeso come insegna sopra il banco) | a_gilda, a_molo, a_vicolo |
| **molo** — banchina, vele, torre sullo sfondo | 1000 | notte e giorno | `barca: bool` (quella del pescatore), `campana: bool` (si vede sulla torre lontana) | pescatore, finch, maestro3 | cozze (pali coperti di cozze blu), barca, secchio (seppie), reti, mare, lanterna | a_taverna, a_torre, a_lowe, a_mercato |
| **torre** — cella campanaria, con la branda del campanaro | 600 | notte e giorno | `campana: appesa\|tolta` | quill (sulla branda o in piedi) | campana (grande come un secchio, liscia e lucida), calzino (di lana, infilato sul battaglio), catena (con lucchetto), branda, finestra (vista sul porto) | a_molo |
| **lowe** — salotto di casa Lowe, pieno di cimeli di mare | 780 | notte e giorno | `parete: vuota\|nuovo` (vuota = rettangolo chiaro sulla tappezzeria; nuovo = ritratto di Grole col cappello da ammiraglio), `paralume: bool` (con frangia e battaglie navali) | hesper | parete, paralume, caminetto, poltrona, bottiglia (nave in bottiglia), tamburo (tamburo di bordo) | a_giardino, a_molo |
| **giardino** — strada, cancello e prato della casa del giudice, vista dalla strada | 900 | notte e giorno | `cancello: chiuso\|aperto`, `penna: bool` (penna d'oca per terra), `oca: bool` (se l'oca abita ancora qui; false = nido vuoto) | clotilde (sul prato), crane (alla finestra, notte), crane_g (al tavolo nel prato, giorno), postino (vicino al cancello, in strada) | cancello, muro, siepe, nido, finestra, cassetta (delle lettere), penna, stagno | a_guardia, a_lowe |
| **vicolo** — il banco dei pegni di Ismene dà sulla strada; di fronte Barnaby dipinge insegne alla lanterna | 900 | notte e giorno | `quadro: vuoto\|tela\|finito` (sul cavalletto) | ismene (dietro il banco), barnaby, grole (in posa davanti al cavalletto) | registro (dei pegni, sul banco), mortaio, vetrina (oggetti impegnati), insegna (a metà), cavalletto | a_taverna, a_bottega, a_guardia, a_mercato |
| **guardia** — posto di guardia, ordinatissimo, polveroso | 780 | notte e giorno | `celle: chiuse\|aperte` | grole (alla scrivania), hesper | moduli (pila altissima), timbro (sulla scrivania), capitani (parete di ritratti, l'ultimo chiodo è vuoto con la targhetta già pronta), celle (porta), rastrelliera, regolamento (appeso) | a_vicolo, a_giardino |
| **bottega** — officina di Tarr padre, serrature ovunque | 720 | notte e giorno | — | tarr (al banco) | serrature (parete), incudine, forziere (in lavorazione), culla (piena di chiodi), finestrella (aperta: ci rientra lui), martelletti | a_vicolo |
| **tesoro** — camera del tesoro: scaffali vuoti, polvere, una pedana di pietra | 640 | interno | `sacchi: bool` (sacchi di sabbia nera sulla pedana) | perpetua | pedana, sacchi, scaffali, cuscino (vuoto, da corona), pavimento (lastra che bascula) | a_gilda |
| **mercato** | 1000 | giorno | — | maestro2, barnaby, postino, finch | manifesto (nomina di Lord Finch), pesce, frutta, quadri (banco di Barnaby), fontanella | a_vicolo, a_molo, a_piazza |
| **faro** — isolotto di sabbia nera | 900 | giorno | `lampada: accesa\|spenta`, `bicchiere: bool` (calice di cristallo fra gli scogli) | guardiano | lampada (in cima), sabbia, barca_finch (barca elegante tirata in secca, stemma con la vela), bicchiere, scogli, mare | a_molo (la barca del pescatore) |
| **piazza** — facciata del palazzo Finch | 1100 | sera (atto terzo) e giorno (atto quarto) | `palco: bool`, `festa: bool` (finestre accese) | finch (sul palco), hesper, grole, crane, ismene, barnaby, quill, tarr, ottoline, perpetua, postino | portone, servizio (porta di servizio con spioncino), palco, fontana, statua, bandiere | a_mercato, a_finch_cucina |
| **finch_cucina** | 680 | sera | — | clotilde (in un angolo) | pentole, forno, cantina (porta aperta su una scala buia), vassoi, dispensa | a_piazza, a_finch_sala |
| **finch_sala** — ricevimento | 1100 | sera | — | finch, finch_2, hesper, hesper_2 (con Grole), grole (davanti alla porta della galleria), grole_2 (balla o conversa con Hesper), crane, crane_2 (che trattiene Finch), ismene, ismene_2 (con Barnaby), barnaby | decreto (in cornice su un leggio), buffet, specchio, lampadario, pianoforte | a_finch_cucina, a_finch_galleria |
| **finch_galleria** | 820 | sera | `studio: chiuso\|aperto` | perpetua | antenati, busto, tenda, ritratto_finch (il padrone di casa da giovane), studio (la porta con la serratura di Tarr) | a_finch_sala, a_finch_studio |
| **finch_studio** | 700 | sera | `forziere: chiuso\|aperto` (dentro: un libro grosso e una campana crepata) | finch (sulla porta), perpetua | forziere (tre rotelle con figurine), scrivania, carta (filigranata, con lo stemma della vela), fermacarte (un'oca di bronzo), libreria | a_finch_galleria |
| **cella** | 560 | notte | — | perpetua (seduta), perpetua_2 (aggrappata alla finestrella, di spalle), grole (oltre le sbarre) | sbarre, finestrella, panca, giacca (di Perpetua, appesa; dalla tasca esce un cordino rosso se `cordino: true`), scritte (graffiti di vecchi ospiti) | — |

`_2` e `_g` sono solo posizioni diverse della stessa persona.

## Persone (aspetto)
- **milo** 19 anni, alto, magro, faccia onesta, giacca del padre troppo grande.
- **ottoline** 70, diritta, calma, scialle scuro, le manca il mignolo sinistro.
- **perpetua** 20, svelta, capelli corti, giacca attillata con molte tasche.
- **quill** 65, camicia da notte, berretta, occhiaie. **hesper** 50, vedova vestita di giallo. **crane** 60, giudice, vestaglia di notte (di giorno toga), occhiaie eleganti.
- **clotilde** oca bianca con medaglietta. **grole** 50, capitano, baffi curati, divisa tirata a lucido.
- **ismene** 45, lente all'occhio, scialle, precisa. **barnaby** 40, tondo, macchiato di colore, basco. **tarr** 55, il padre di Milo, grembiule di cuoio, mani grosse.
- **finch** 48, elegante, sorriso buono. **pescatore** 60 berretto di lana. **postino** 35, borsa e lanterna. **guardiano** 70, barba, cerata. **marinaio** 45, orecchino, voce grossa.
- **maestro1** Osric Penn, uomo grande e lento. **maestro2** Cornelia Voss, signora elegante. **maestro3** Dunstan Reed, uomo piccolo e nervoso. **maestro4** Agatha Lorne, vecchia asciutta col bastone. Tutti sui 75.

## Oggetti dell'inventario
- `chiave` — chiave di casa con un cordino rosso
- `grimaldelli` — astuccio di grimaldelli nuovi
- `martelletto` — martelletto d'ottone da serraturiere, per ascoltare il metallo
- `paralume` — paralume con frangia e battaglie navali
- `cappello` — cappello da ammiraglio, un po' cotto dalla lampada
- `cozze` — un pugno di gusci di cozza blu
- `azzurro` — ciotolina di polvere azzurra
- `tela` — il vecchio ritratto dell'ammiraglio Lowe, severo, arrotolato e mezzo aperto
- `ritratto` — il ritratto nuovo: Grole col cappello da ammiraglio
- `pane` — un pezzo di pane fresco
- `mollica` — mollica premuta, con l'impronta del timbro
- `timbro` — la mollica indurita e inchiostrata, pronta da timbrare
- `modulo` — modulo di citazione in bianco
- `citazione` — modulo compilato e timbrato
- `penna` — penna d'oca
- `inchiostro` — boccetta d'inchiostro di seppia
- `campana` — la campana del porto, liscia e lucida
- `campana_crepata` — la campana vecchia, scura, con una crepa
- `sabbia` — sacchetto di sabbia nera
- `uovo` — uovo d'oca
- `bicchiere` — calice di cristallo con una F incisa
- `lettera_crane`, `lettera_lowe`, `lettera_grole` — tre lettere sulla stessa carta (piega e sigillo diversi)
- `registro` — il registro degli esami, grosso, consumato
- `cucchiaio` — cucchiaio d'argento
