# Quarto di questo nome — elenco per chi disegna

Contratto fra logica (`logica.js`, `testi/`, `game.js`) e disegni (`scene.js`, `gente.js`). Gli id non cambiano più. Forma dei file identica a `games/ladri`: `SCENE[id] = { w, h: 400, suolo, ostacoli?, davanti(y), fondo(g, o), vivo(g, o, t), avanti(g, o, t), cose }`; `persona(g, id, x, y, scala, {dir, passo, am, parla, espr, gesto, t})`, `volto(g, id, s, espr, {t, parla})`, `oggetto(g, id, s)`.

## Aria
Drasna, valle di confine di un impero stanco e inventato, autunno 1901. **È sempre notte** (il gioco è raccontato da chi di giorno non può uscire): fuori luna, lanterne a petrolio, finestre accese, nebbia bassa sul fiume; dentro candele, lampade a olio, stufe. Mai buio illeggibile: blu, verde bottiglia, vinaccia, oro delle luci. Vecchio ma tenuto bene, un po' consumato; niente gotico da baraccone, niente pipistrelli, teschi, stemmi, gufi. In mezzo alle cose vecchie, le nuove del 1901: telegrafo, rotaie, lampade da minatore, un vagone. Le violenze non si vedono mai.

## Convenzioni
- Misure in unità di scena: altezza sempre 400. In verticale si vedono circa 450–500 unità per volta.
- **Persone**: a scala 1 un adulto è alto 100. `davanti(y)` da 1.2 (in fondo) a 1.9 (vicino). `espr`: normale, contento, triste, arrabbiato, sorpreso, sospetto, imbarazzato, pensoso, orgoglioso, spaventato. `gesto`: null, 'mano' (porge o prende), 'indica', 'spalle', 'braccia' (conserte), 'inchino', 'dorme', 'seduto'.
- Le persone le mette in scena il motore: nei disegni della scena non vanno. In `cose` c'è una voce con l'id della persona: `x,y,w,h` = rettangolo che la contiene, piedi in `(x+w/2, y+h)`; `dir` = dove guarda; `gesto` facoltativo; `px,py` = dove si ferma il conte per parlarle (dentro `suolo`).
- `cose[...]`: `x,y` angolo in alto a sinistra, almeno 44×44, `px,py` dentro `suolo`. Uscite: `a_<scena>`, anche loro in `cose`.
- `suolo`: un poligono solo. Facoltativo `ostacoli: [[x,y,w,h],…]`.
- `o` contiene gli stati scritti sotto. In tutte le scene all'aperto c'è anche `o.neve` (true solo nell'ultima notte: prima neve, sottile, che cade ancora). Una cosa assente non si disegna.
- `_2` è solo un'altra posizione della stessa persona. Dove sono scritte molte persone, **non ci sono mai tutte insieme** (di solito una o due), salvo alla stazione nell'ultima notte.

## Scene
| scena | w | luce | stati in `o` | persone in `cose` | cose | uscite |
|---|---|---|---|---|---|---|
| **studio** — stanza del conte in cima al castello: scrivania, letto normale, libri. Comoda, un po' disordinata | 780 | notte, candele e lampada verde | `posta: bool` (lettere sulla scrivania) | ludmila (con il vassoio), toll (davanti alla scrivania) | scrivania, archivio (armadio di carte e pergamene), finestra (tende pesantissime scostate, la valle con poche luci), letto (a baldacchino, tende spesse), cornice (cornice dorata da specchio che contiene una carta della valle invece del vetro), pendola | a_sala |
| **sala** — salone d'ingresso del castello, scalone, quattro ritratti dello stesso uomo in costumi di quattro secoli | 1050 | notte, camino e candelieri | `velo: bool` (sulla cassapanca c'è ancora un velo da lutto nero), `cena: bool` (tavola apparecchiata bene per due) | breza, leopoldine, hollar, rehm, sternau (a tavola, seduta), weiss (a tavola, seduto), pavel (in piedi vicino alla porta, berretto in mano), vera | ritratti, tavola, scalone, camino, cassapanca, portone | a_studio, a_cucina, a_cripta, a_ponte |
| **cucina** — regno di Ludmila, basso, caldo, rame lucido | 700 | notte, stufa e una lampada | `sedia: bool` (una sedia vicino alla stufa, con una coperta: compare quando Ludmila è stanca) | ludmila (in piedi al tavolo), ludmila_2 (seduta sulla sedia), rosalia | fornello, dispensa, campanelli (fila di campanelli della servitù, un solo cordone nuovo), tavolo, scatola (scatola di latta su una mensola), scala (gradini ripidi) | a_sala |
| **cripta** — cripta di famiglia, asciutta, ordinata come un archivio | 820 | notte, una lanterna e luce di luna da una grata | `picchetti: bool` (picchetti da geometra con nastrini rossi in mezzo al pavimento), `nicchia: murata\|aperta` (una nicchia chiusa da mattoni più recenti; aperta = mattoni tolti e solo buio dentro) | leopoldine, rehm | tombe (tre tombe uguali in fila, stesso nome KASIMIR, morti nel 1718, 1779, 1851), nicchia, picchetti, cassa (una bara aperta, vuota, con un cuscino), lapide (lapide nuova, pronta, con la data in bianco), grata | a_sala |
| **bosco** — limite del bosco, casa di Rosalia con la finestra accesa | 960 | notte, luna fra i tronchi | `neve` | rosalia (sulla porta di casa) | casa, catasta (legna accatastata perfetta), quercia (enorme, con un segno rosso da geometra), lupi (occhi lontani fra gli alberi, due paia), sentiero, croce (croce di legno al bordo della strada) | a_ponte, a_mulino |
| **ponte** — ponte di pietra su un fiume largo e veloce; di qua il castello, di là il paese | 1150 | notte, luna e nebbia; con `alba` cielo che schiarisce a oriente, rosa e grigio, ancora senza sole | `ponte: intero\|demolito` (demolito = i piloni, e accanto una passerella di traversine e un vagoncino chiuso), `alba: bool`, `neve` | viandante (seduto sul parapetto, con uno zaino), breza, ludmila (con uno scialle, ultima notte) | ponte, fiume, statua (santo di pietra senza testa), cartello (avviso del comune inchiodato), parapetto | a_sala, a_bosco, a_mulino, a_piazza |
| **mulino** — il mulino Orn da fuori, ben tenuto, ruota che gira | 860 | notte, una finestra accesa | `neve` | jakob (sulla porta), klara (rientra con una lanterna) | ruota, porta, finestra (si vede una tavola), sacchi, panca, gelso (un albero con i resti di un'altalena: solo le due corde) | a_ponte, a_bosco, a_mulino_dentro (la porta) |
| **mulino_dentro** — cucina del mulino, pulita, povera, tutto contato | 640 | notte, una lampada bassa | — | jakob (seduto a tavola), klara (in piedi) | tavola (tre posti apparecchiati, uno con la tazza capovolta), stipite (tacche di altezza di due bambine sullo stipite della porta), cassetto (pieno di ricevute legate con lo spago), stufa, sedia (una sedia che nessuno usa) | a_mulino |
| **piazza** — piazza del paese, casette strette, fontana, chiesa da un lato | 1500 | notte, lanterne, finestre | `aglio: bool` (trecce d'aglio a tutte le porte), `manifesti: bool` (manifesti di una compagnia di teatro), `tacche: 0…4` (segni col gesso sulla lavagnetta della macelleria), `neve` | macellaio (alla finestra del retrobottega, col grembiule), hollar (di ronda), sax (con un taccuino), florian, breza | avviso (bacheca del comune), fontana, macelleria (vetrina con lavagnetta), panca (panca d'attesa sotto la targa del medico), aglio, manifesto (di teatro), campanello (della farmacia) | a_ponte, a_farmacia, a_ambulatorio, a_giornale, a_locanda, a_chiesa, a_stazione |
| **farmacia** — farmacia del sindaco, e nel retro il tavolo del consiglio comunale | 760 | notte, lampada bianca a gas | `verdetto: bool` (sul tavolo carta e timbri dopo il voto) | breza (dietro il banco), toll | vasi (di maiolica), bilancia, registro (del consiglio, grande), tavolo (del consiglio, sei sedie), fascia (fascia tricolore da sindaco appesa a un chiodo) | a_piazza |
| **ambulatorio** — studio della dottoressa, nuovo, bianco, appena imbiancato | 720 | notte, lampada a gas | `spilli: 0…5` (spilli rossi sulla carta della valle, che si dispongono attorno al castello) | vera (alla scrivania) | carta (la carta della valle, grande, al muro), lettino, microscopio, specchietto (specchio tondo da medico appeso), schedario, stetoscopio | a_piazza |
| **giornale** — «L'Eco di Drasna»: tipografia e redazione in una stanza sola | 720 | notte, lampade basse, carta ovunque | `necrologio: bool` (una prima pagina listata a lutto appesa ad asciugare) | sax (al bancone, maniche corte, dita nere), florian | torchio, bozze (appese a un filo), cassa (cassetti di caratteri), annate (scaffale di annate rilegate), cestino | a_piazza |
| **locanda** — «Al cervo stanco»: sala comune, scale per le camere | 900 | notte, camino, lampade | `specchio: scoperto\|velato` (grande specchio dietro il banco; velato = coperto da un velo nero), `baule: bool` (un baule da viaggio aperto con delle carte) | berta (al banco), leopoldine (a un tavolo), leopoldine_2 (in piedi vicino al baule), florian (a un tavolo con uno specchietto da trucco), krone (a un tavolo da solo, cena abbondante), viandante (vicino alla stufa), rehm, macellaio | specchio, banco, scale, ospiti (libro degli ospiti), stufa, baule | a_piazza |
| **chiesa** — la soglia della chiesa vista dal sagrato: portale aperto, dentro candele; accanto il piccolo cimitero | 820 | notte, luce che esce dal portale | `candele: bool` (false = chiesa spenta), `sedia: bool` (la sedia del parroco e la scacchiera sulla soglia; false = solo la scacchiera su uno sgabello) | matej (seduto appena dentro la soglia, davanti a una scacchiera), klara (nel cimitero) | scacchiera, soglia (il gradino, molto consumato), banco (dentro, il banco di famiglia, lucidissimo, mai usato), corda (della campana), lapidi (il cimitero), lapide (una lapide piccola e pulita, con fiori freschi) | a_piazza |
| **cantiere** — baracche, traversine, il vagone-ufficio di Rehm | 1000 | notte, fuochi in bidoni e lampade | `croci: 0…4` (croci di legno in fila), `gente: bool` (false = cantiere vuoto, fuochi spenti), `neve` | rehm (davanti al vagone), marko (vicino al fuoco) | lampade (rastrelliera di lampade da minatore), plastico (tavolo con carta e modellino del tracciato), cassa (grande cassa con scritto VENTILATORE), croci, vagone, baracche | a_stazione, a_galleria |
| **galleria** — l'inizio della galleria, puntelli, binari stretti | 900 | notte, lampade rade che verso il fondo si spengono | `lampada: accesa\|spenta` (l'ultima lampada in fondo) | marko, rehm | puntelli, lampada (l'ultima), giacche (quattro giacche appese a un chiodo), carrello, fondo (il fronte di scavo), mantice (vecchio mantice a mano rotto) | a_cantiere |
| **stazione** — stazione nuova, telegrafo con lo sportello, un binario | 1700 | notte, lampade a gas nuovissime | `festa: bool` (ultima notte: nastro, lampioncini, palchetto, banda di sedie vuote), `treno: bool` (un vagone nero di lusso, finestrini con le tende e una luce), `neve` | klara (allo sportello del telegrafo), hollar, e nell'ultima notte: klara_2 (in piedi), rehm, breza, vera, sax, hollar_2, leopoldine, jakob, macellaio, berta, krone, toll, rosalia, ludmila, marko, sternau (sul predellino del vagone) | telegrafo, orario (tabellone), orologio, binario, nastro, palco, vagone | a_piazza, a_cantiere |

Servono anche, da dietro o in parte (li disegna la logica): niente.

## Persone (aspetto)
- **conte** — chi gioca. Kasimir Morvany. Sembra sui cinquanta, quasi tre secoli. Alto, magro, elegantissimo con roba buona di vent'anni prima; mani belle, naso lungo, palpebre pigre, aria annoiata e cortesissima. Pallido il giusto, non un mostro. Mantello scuro col collo di pelliccia un po' spelacchiato, guanti. Niente denti in vista, mai. Sorride a bocca chiusa.
- **ludmila** 61, governante: piccola, diritta, grigio e bianco, chiavi alla cintura, scialle; i polsini sempre abbottonati. Gesti: mano, braccia, seduto.
- **toll** 50, amministratore: tondo, lucido, occhialini, cartella di cuoio stretta al petto. Mano, spalle.
- **breza** 47, sindaco e farmacista: asciutto, camice sotto la giacca, baffi corti, mento avanti. Braccia, indica.
- **vera** 32, medico: capelli raccolti in fretta, camicia bianca con le maniche rimboccate, matita dietro l'orecchio. Indica, mano, braccia.
- **sax** 38, giornalista: spettinato, dita nere d'inchiostro, panciotto, entusiasta. Mano, indica.
- **hollar** 44, sergente dei gendarmi: grande, stanco, divisa stretta, baffoni, taccuino. Braccia, spalle.
- **rehm** 35, ingegnere: biondo, stivali sporchi, sciarpa a quadri, sorriso largo. Mano, spalle.
- **leopoldine** 42, la cugina: **stesso naso del conte**, vestito buono rammendato, cappellino storto, occhi divertiti. Mano, seduto, spalle.
- **matej** 74, parroco: magrissimo, tonaca lisa, coperta sulle ginocchia, occhi vivi. Seduto (quasi sempre).
- **jakob** 58, mugnaio: largo, bianco di farina, faccia chiusa, mani enormi. Seduto, mano.
- **klara** 27, sua figlia, telegrafista: visiera da impiegata, manicotti neri, treccia, sguardo fermo. Braccia, mano, indica.
- **sternau** — vedova Sternau, sembra sui quaranta, molto più vecchia del conte: impeccabile, grigio perla, veletta, sorriso affettuoso, sempre un po' troppo pulita. Seduto, mano.
- **florian** 45, attore di giro: somiglia al conte quanto basta da lontano, più largo, tinto, gesti grandi. Se porta il mantello del conte si chiama **florian_c** (stessa faccia, vestito come il conte, un po' tirato). Inchino, mano.
- **berta** 55, locandiera: grande, braccia nude, grembiule. Braccia, mano.
- **macellaio** 40, Bruno: grembiule, basco, matita sull'orecchio, buono e preciso. Mano, spalle.
- **rosalia** 69, vedova del guardaboschi: secca, scialle rosso scuro, pipa spenta. Braccia, seduto.
- **krone** 60, banchiere: enorme, tovagliolo al collo, anelli. Seduto.
- **weiss** 52, consigliere ministeriale: piccolo, cravatta stretta, cartella, golosissimo. Seduto, inchino.
- **viandante** 40, stagnino ambulante: zaino di pentole, barba, allegro. Seduto, mano.
- **pavel** 26, operaio: giacca corta, berretto in mano, imbarazzato, alto.
- **marko** 50, caposquadra: spalle larghe, mani fasciate, lampada alla cintura. Braccia, seduto.

## Oggetti (icone dell'inventario)
- `orologio` — orologio da tasca d'oro, grosso, che si sente ticchettare
- `lettera` — lettera del ministero, busta lunga con timbri
- `supplica` — foglio a righe piegato, scritto a mano da chi scrive poco, un segno di matita rossa
- `puntata` — pagina di giornale con un disegno di un signore col mantello
- `pergamena` — pergamena vecchia con sigillo di cera
- `velo` — velo da lutto nero, piegato
- `anello` — anello d'oro da uomo, antico, con una pietra verde
- `carte` — documenti di famiglia legati con un nastro
- `lampada` — lampada da minatore spenta
- `certificato` — certificato medico con timbro
- `fotografia` — fotografia in cartoncino: un uomo in posa col mantello, in pieno sole
- `mantello` — mantello buono del conte, piegato
- `telegramma` — striscia di telegramma incollata su un modulo
- `fattura` — fattura con una riga cancellata e disegno di un ventilatore
- `perizia` — foglio medico con un profilo di uomo e una guancia rosa
- `testamento` — foglio piegato in tre con ceralacca
- `bottiglia` — bottiglia di vetro scuro tappata, etichetta scritta a mano
- `sorella` — lettera in busta povera, francobollo storto
- `alfiere` — un alfiere bianco di legno
- `ricevute` — mazzetto di ricevute legato con lo spago
- `cambiale` — cambiale di banca

## Voci del quaderno «Dicono di me» (stesso contratto degli oggetti: `oggetto(g, id, s)`)
Disegnate come una vignetta da giornale popolare: inchiostro nero su carta crema, un solo colore rosso.
- `v_bara` — un uomo in bara con il cuscino · `v_orn` — una ruota di mulino e un fiocco · `v_eterno` — quattro profili uguali in fila · `v_lupi` — il conte che porta al guinzaglio tre lupi · `v_specchi` — uno specchio vuoto · `v_culla` — una culla portata via da un uomo con cartella · `v_tesoro` — monete dentro una tomba · `v_ponte` — un ponte con sotto delle croci · `v_aglio` — una treccia d'aglio e un naso lungo · `v_spose` — tre veli da sposa · `v_giorno` — il conte col parasole sotto un gran sole · `v_sogno` — un uomo che dorme e un signore seduto sul letto · `v_sangue` — una bottiglia e una lavagnetta · `v_galleria` — la bocca di una galleria con due occhi · `v_vedova` — due sagome sottobraccio sotto la luna · `v_aria` — una fiammella che si spegne · `v_spento` — un cappello a cilindro posato su un mantello vuoto

## Insegne
- `sete` — un calice (la logica disegna da sola quanto è pieno; qui basta l'icona)
