# La montagna di vetro — elenco per chi disegna

Contratto fra logica (`logica.js`, `testi/`, `game.js`) e disegni (`scene.js`, `gente.js`). Gli id non cambiano più.
Aspetto: libro illustrato antico. Acquerello caldo, contorni a inchiostro, luce dorata; regno verde e largo, da averne voglia. Niente caricature: una fiaba raccontata sul serio.

## Convenzioni (le stesse di `games/ladri`)
- Misure in unità di scena: altezza sempre 400. Sul telefono in verticale si vedono circa 450–500 unità di larghezza per volta.
- `export const SCENE = { id: { w, suolo, ostacoli, davanti(y), cose, fondo(g,o), vivo(g,o,t), avanti(g,o,t) } }` in `scene.js`; `persona`, `volto`, `oggetto` in `gente.js`, con le stesse firme dei ladri.
- **Persone**: a scala 1 un adulto è alto 100; `davanti(y)` di solito da 1.2 (in fondo) a 1.9 (vicino). `passo` 0–1, `am` 0–1, `dir` da −1 a 1 (mai 0), `t` secondi, `parla` bool. `espr`: normale, contento, triste, arrabbiato, sorpreso, sospetto, imbarazzato, pensoso, orgoglioso, spaventato. `gesto`: null, 'mano', 'indica', 'spalle', 'braccia', 'inchino', 'dorme', 'seduto'.
- Le persone (e gli animali, il gigante, il drago) le mette in scena il motore con `persona(...)`: in `fondo/vivo/avanti` non vanno disegnate. In `cose` c'è una voce con l'id della persona: `x,y,w,h` = rettangolo che la contiene, piedi in `(x+w/2, y+h)`; `dir` 1 o −1; `gesto` facoltativo; `px,py` = dove si ferma chi le parla. `_2`, `_3` = altra posizione della stessa persona.
- `cose[...]`: `x,y` = angolo in alto a sinistra, almeno 44×44, ben distanti fra loro; `px,py` dentro `suolo`. `suolo`: un poligono solo. `ostacoli` facoltativi.
- Uscite: id `a_<scena>`, anche loro in `cose` (porta, sentiero, arco, scala), con la loro forma riconoscibile.
- Una cosa assente (es. `scaglia: false`) non si disegna. I valori di `o` sono scritti sotto; `o.sera` = luce del tramonto con lanterne (atto quarto), altrimenti giorno.
- **Protagonisti**: `rolando` ed `elena` (si guidano tutti e due, quindi camminano tutti e due bene).

## Scene
| scena | w | luce | stati in `o` | persone in `cose` | cose | uscite |
|---|---|---|---|---|---|---|
| **trono** — sala del trono di Valverde, piccola, calda, una vetrata sfondata | 900 | giorno e sera | `sera`, `festa: bool` (stendardi neri col corvo per l'incoronazione di Morgana) | re (seduto sul trono, `gesto:'seduto'`), morgana (dietro la spalla del re), morgana_2 (sul gradino del trono della regina), morgana_3 (seduta sul trono della regina), ottone, strega (sulla porta, atto quarto) | trono_regina (il posto vuoto della regina), arazzo (una montagna di vetro, un drago e la stella della sera, ricamati), candele (metà bianche, metà nere), vetrata (sfondata dal drago), corvo (nero, sul suo trespolo) | a_cortile |
| **cortile** — cortile del castello | 900 | giorno e sera | `sera`, `ferri: bool` (due vecchi ferri di cavallo sopra la porta della stalla) | guardia, ottone (fra i bauli, si specchia nello scudo) | pozzo, stalla, ferri, carro (il bagaglio di Ottone: bauli, una vasca da bagno, stendardi), torre (la torre di Elena vista da fuori) | a_trono, a_torre, a_villaggio |
| **torre** — camera di Elena, in cima, piena di libri | 660 | giorno e sera | `sera`, `scaglia: bool` (grande come un piatto, rosso-oro, piantata nel davanzale) | — | finestra (strappata dagli artigli), scaglia, diario (sullo scrittoio), libri (scaffale), carillon (con una stella d'argento sul coperchio), letto | a_cortile |
| **villaggio** — la piazza sotto il castello | 1000 | giorno e sera | `sera`, `forno: spento\|acceso`, `carro: bool` (carro di pani per la festa, coperto da un telo) | fornaia, bimbo, guardia (davanti al portone, atto quarto), mugnaia (atto quarto), gigante (atto quarto: spunta dietro i tetti, busto e testa) | forno, fontana, bando (il proclama del re inchiodato al tiglio), portone (del castello, in fondo alla salita), carro | a_cortile, a_mulino, a_bosco, a_ponte |
| **mulino** — mulino ad acqua, orto, frutteto | 900 | giorno | `ruota: ferma\|gira` (ferma = canale asciutto) | mugnaia, asino (di fianco, si vedono i ferri) | ruota, macina, arnie (tre, di paglia), melo (con mele rosse), canale | a_villaggio, a_lago |
| **bosco** — bosco incantato, alberi con mezze facce, luce verde e oro | 1000 | giorno | `trappola: chiusa\|aperta`, `sentiero: bool` (true = si vede il viottolo verso la casa della strega, col fumo) | volpe (presa nella tagliola; con `trappola: aperta` siede libera) | trappola, alberi, bivio (tre sentieri uguali), quercia (cava, con muschio comodo), funghi | a_villaggio, a_lago, a_strega |
| **strega** — dentro la casa della strega, ordinata, erbe appese | 760 | interno | — | strega | forno (acceso da trecento anni), tavola (una scodella di zuppa fumante), scaffali (barattoli), conti (grosso libro dei conti sul leggio), gatto (sulla sedia) | a_bosco |
| **lago** — il lago e la fonte che lo riempie | 900 | giorno | `fonte: bolle\|limpida` (bolle = vapore, una scaglia rovente in fondo alla vasca, lago basso; limpida = acqua che corre) | fata (sull'acqua), rana (su una ninfea) | fonte, lago, salice, pietra (con una scritta antica), canne | a_bosco, a_mulino |
| **ponte** — ponte di pietra sul fiume in un burrone verde | 800 | giorno | — | vecchio (seduto in mezzo al ponte, `gesto:'seduto'`; vecchio_2 = in piedi, di lato, il passo è libero) | parapetto (lettere incise), fiume, lanterna, pietra (tre tacche) | a_villaggio, a_palude, a_fucina |
| **palude** | 1000 | giorno fosco | — | rana (su un tronco) | fuochi (tre lumi: due che si muovono, uno fermo), fango, giunchi, tronco (bruciato dal drago) | a_ponte, a_riva |
| **riva** — spiaggia chiara, scogli vicini | 900 | giorno | `conchiglia: bool` (grande, sulla sabbia) | sirena1 (la maggiore, chiave d'argento al collo), sirena2, sirena3 (la più giovane, capelli arruffati, in disparte) | conchiglia, scogli, mare, relitto (chiglia di nave) | a_palude |
| **fucina** — grotta del nano fabbro | 780 | interno | `fuoco: spento\|acceso`, `scarpe: bool` (un paio di scarpe di ferro dorate appese, con un cartellino) | nano (all'incudine) | focolare, incudine, maglio (grosso martello ad acqua che batte da solo), tenaglie (appese), scarpe_ottone | a_ponte, a_gigante |
| **gigante** — la casa del gigante, tutto enorme | 1000 | interno | `scudo: bool` (scudo rosso cupo che fa da coperchio alla pentola), `arpa: rotta\|intera` (d'oro, una corda manca) | gigante (seduto al tavolo), gigante_2 (addormentato con la testa sul tavolo, `gesto:'dorme'`) | scudo, pentola (appesa a una corda sul fuoco), arpa, tavolo, pietre (mucchio di sassi bianchi) | a_fucina, a_passo (la porta di dietro: si vede la salita con tre pietre ritte) |
| **passo** — valico di neve sopra le nuvole | 1000 | giorno freddo | `pino: ritto\|caduto` (caduto = fa da ponte sul crepaccio), `aquilotto: bool`, `scaglia: bool` | tobia (rannicchiato, `gesto:'seduto'`), volpe, aquila (sul nido) | ponte_rotto (di corda, tagliato), pino (secco, col nido in cima), nido, aquilotto (nella neve), neve (un ponte di neve che pare solido), scaglia | a_mare (di là dal crepaccio) |
| **mare** — riva di sassi scuri, la montagna di vetro all'orizzonte | 900 | giorno | `barca: rotta\|sana`, `vela: bool` | sirena3 (vicino alla barca) | barca, vela (un vecchio telo sul relitto), relitto, onde, impronte (di stivali con lo sperone) | a_vetro |
| **vetro** — i piedi della montagna di vetro | 800 | tramonto d'oro | — | ottone (appeso a un lastrone), ottone_2 (in piedi, salvo, senza una scarpa) | parete, riflesso (il drago riflesso nel vetro), armature (mucchio, tutte con le suole fuse), bandiera (di Ottone), porta (d'argento, altissima) | — |
| **cengia** — cornicione di vetro fuori dalla montagna (Rolando) | 800 | notte di luna e stelle | `prisma: spento\|rosso\|oro\|azzurro` (colore del raggio), `gradini: bool` (gradini di vetro usciti dalla parete) | — | prisma (grande cristallo su un perno), fessura (crepa nella parete, con luce dietro), abisso, porta (d'argento, chiusa dietro di lui), gradini | a_camino |
| **camera** — la stanza di vetro di Elena, ricca, senza chiave | 700 | notte, lume caldo | `porta: chiusa\|aperta` (tre vetri: rosso, oro, azzurro) | — | porta, fessura, finestra (sul vuoto), letto, libri (di draghi), specchio | a_tesoro |
| **tesoro** — il tesoro del drago | 900 | interno, luccichio | `bilancia: su\|giu` | — | bilancia (grande, d'ottone, due piatti), monete (mucchi), coppe, corone, ritratto (una regina giovane che accarezza un drago) | a_camera, a_cuore |
| **cuore** — la sala grande nel cuore della montagna | 1000 | interno, luce di brace | `colonna: intera\|caduta`, `drago: presente\|via` | drago (accucciato, `gesto:'dorme'`), drago_2 (testa alta, sveglio), elena, rolando | collare (di ferro nero, scritto, al collo del drago), catena (sale nel camino), colonna (di vetro incrinata, sopra il drago), braciere | a_tesoro, a_camino |
| **camino** — pozzo verticale di vetro con una scala | 640 | notte, riflessi | `catena: tesa\|spezzata` | — | catena, anello (con un sigillo: un corvo), scala, vuoto | a_cengia, a_cuore |

## Persone (aspetto)
- **rolando** 20 anni, cavaliere: tunica verde e cotta leggera, mantello rosso rattoppato, capelli castani, viso aperto e serio.
- **elena** 20, principessa: treccia scura, abito azzurro comodo, maniche rimboccate, sguardo svelto; al collo una stella d'argento.
- **re** Guglielmo, 60, grande, barba bianca, corona un po' storta, occhi rossi di pianto. **morgana** 45, bellissima, veste viola e nera, anello con lo zaffiro, orlo della manica bruciacchiato.
- **ottone** 25, principe: riccioli biondi, corazza d'oro, piume. **guardia** Baldo, 40, alabarda, onesto e lento. **fornaia** Agnese, 45, robusta, grembiule. **bimbo** Nino, 7, berretto, una fionda in tasca.
- **mugnaia** Berta, 50, foulard, braccia forti. **asino** Quirino, grigio, orecchie lunghe (alto 90). **volpe** rossa, zampa ferita (alta 42 seduta; dopo, una fascia azzurra se `gesto` non è null).
- **strega** molto vecchia, piccola, pulita, scialle di lana, occhi chiarissimi, naso lungo. **vecchio** del ponte, 85, barba lunghissima, bastone. **rana** verde, occhi d'oro (alta 22). **fata** della fonte, trasparente, capelli d'acqua, a mezzo busto o intera sull'acqua.
- **nano** Barbarossa Tenaglia, 200 anni, barba rossa intrecciata, grembiule di cuoio (alto 68). **gigante** Brom, barba nera, camicia rattoppata (seduto: alto 230). **sirena1** Marea, **sirena2** Risacca, **sirena3** Perla: a sedere sugli scogli, code verdi, azzurre, madreperla.
- **tobia** 17, scudiero di Ottone, livrea leggera, infreddolito. **aquila** grande, bruna e oro. **drago** Fulgor: rosso e oro, stanco, nobile, occhi verdi (accucciato: largo 380, alto 200; drago_2 alto 300).

## Oggetti dell'inventario
- `spada` — la spada del padre di Rolando, semplice · `nastro` — nastro azzurro di Elena · `vino` — fiaschetta d'argento col corvo
- `tenaglie` — da fabbro, lunghe · `scaglia1`, `scaglia2`, `scaglia3` — scaglie di drago rosso-oro, ciascuna con un segno inciso diverso
- `farina` — sacchetto · `pane` — pagnotta dorata · `formaggio` — formaggio bianco e tondo, sembra un sasso · `gomitolo` — lana rossa · `mela` — rossa
- `ferri` — due vecchi ferri di cavallo · `brace` — brace viva in un pentolino di coccio · `cera` — pezzo di cera d'api
- `conchiglia` — grande, rosata · `pettine` — pettine di corallo · `capello` — un capello d'oro lunghissimo, avvolto · `rana` — la rana (in una mano)
- `fiala` — fiala d'acqua luminosa · `scudo` — rosso cupo, ammaccato · `chiave` — d'argento, sottile · `scarpe` — scarpe di ferro con le punte
- `aquilotto` — batuffolo grigio, becco grande · `vela` — telo rattoppato · `corno` — corno d'argento di Ottone
- `collana` — stella d'argento su un filo · `coppa` — coppa d'oro · `fischio` — fischietto d'osso nero · `pagina` — pagina di diario strappata

## Morti
`export const MORTI = { m_vino(g, t) {…}, … }` in `scene.js`: vignette da libro, 400×300 unità, con una cornice miniata. Mai sangue, mai crudeli: si capisce che cosa è successo e si sorride appena. Bastano poche figure, ma ben riconoscibili (si può usare `persona`).
| id | che cosa si vede |
|---|---|
| m_vino | Rolando addormentato su una panca, rose che gli crescono addosso, la fiaschetta per terra |
| m_pozzo | il pozzo del cortile, solo due stivali che spuntano |
| m_corvo | sul trespolo di Morgana due corvi: uno ha un mantellino rosso |
| m_asino | l'asino di schiena, tranquillo; Rolando in volo sopra il tetto del mulino |
| m_macina | la ruota del mulino che porta in tondo Rolando |
| m_api | uno sciame a forma di cavaliere |
| m_bosco | il bosco, un albero nuovo che ha la faccia di Rolando |
| m_muschio | Rolando dorme sotto la quercia, coperto di muschio e funghi, barba lunghissima |
| m_zuppa | Rolando con la barba bianca lava una montagna di pentole |
| m_forno | la porta del forno chiusa, la strega si pulisce le mani, un mantello sull'attaccapanni |
| m_brace | un'orma nera di mani e una nuvoletta di cenere a forma di cavaliere |
| m_ponte | il vecchio seduto; sotto, un tuffo nel fiume |
| m_fiume | la corrente porta via un mantello rosso e una mano che saluta |
| m_fuochi | un lumino in più che balla nella palude, con un elmetto |
| m_fango | nel fango resta solo la punta di una spada |
| m_fonte | la fonte bolle, una nuvola di vapore a forma di Rolando |
| m_sirene | il fondo del mare, Rolando seduto fra le sirene, sorridente, con i pesci fra i capelli |
| m_scoglio | tre code che si tuffano, uno stivale che galleggia |
| m_maglio | uno scudo piatto e tondo con dentro il profilo di Rolando |
| m_cena | un piatto enorme, un coperchio enorme, il gigante si annoda il tovagliolo |
| m_piede | un'orma di gigante con dentro la forma di un cavaliere |
| m_pentola | la pentola del gigante, due bolle e un elmo |
| m_drago | sul sentiero due stivali che fumano, il drago lontano nel cielo |
| m_ghiaccio | una lunga scia dritta giù per il pendio, in fondo una nuvola di neve |
| m_porta | Rolando di ghiaccio davanti alla porta d'argento chiusa, la mano alzata per bussare |
| m_neve | il ponte di neve con un buco a forma di cavaliere |
| m_freddo | un pupazzo di neve seduto, con un mantello rosso |
| m_onda | un'onda enorme, arricciata come in una stampa, e una barchetta sotto |
| m_barca | un cappello di bolle dove c'era la barca |
| m_fiamma | sulla parete di vetro l'ombra nera di un cavaliere, e niente cavaliere |
| m_scivolo | Rolando scivola giù per la montagna seduto, la bocca aperta |
| m_vento | sulla cengia vuota il vento porta via un mantello, fra le stelle |
| m_finestra | la finestra di vetro spalancata, una scarpetta azzurra sul davanzale |
| m_bilancia | un piatto della bilancia su, l'altro giù, ed Elena sparita in una botola |
| m_nome | il drago chiude gli occhi, davanti a lui una nuvoletta di fumo |
| m_coda | una coda di drago finisce il suo giro; in alto, lontano, una stella nuova |
| m_guardie | una finestrella con le sbarre, due mani |
| m_statua | una statua di pietra di Rolando nel cortile, con un piccione in testa |
