# Rondone: fonti e scelte

Gioco nostro, che riprende le regole e la struttura di Galaxy Force II (Sega, sala giochi, 1988). Nome, astronave, nemici, mondi, testi, disegni e suoni sono originali: nessuna immagine, nessun suono, nessuna melodia, nessun dato e nessun testo dell'originale.

## Fonti
Pagine aperte e lette:
- **[W]** en.wikipedia.org, «Galaxy Force».
- **[A]** archive.org, scheda di una partita completa all'edizione PS2 «Special Extended Edition».

Letti solo negli estratti dati dalla ricerca (la pagina non si apriva da qui, quindi valgono meno):
- **[S]** games.sega.com, scheda «3D Galaxy Force II».
- **[N]** NamuWiki, voce sul gioco (inglese e giapponese).
- **[L]** LaunchBox Games Database, scheda del primo Galaxy Force.
- **[R]** recensioni: GameFAQs 152702, Nintendo Life e NintendoRKS dell'edizione 3DS, Classic-Games.net dell'edizione Mega Drive.
- **[J]** ゲームカタログ@Wiki e un articolo su ameblo.jp.
- **[M]** SMS Power, manuale dell'edizione Master System.

Non raggiungibili: hardcoregaming101.net, segaretro.org, arcade-museum.com, strategywiki.org, ja.wikipedia.org.

| Che cosa | Nell'originale | Fonte | Da noi |
|---|---|---|---|
| Vista | Da dietro l'astronave, su una rotta | [W] | Uguale; l'orizzonte si inclina con la guida e con la curva |
| Struttura di un mondo | Un tratto all'aperto, poi la fortezza dai passaggi tortuosi; chi tocca le pareti si danneggia | [N] | Uno o due tratti all'aperto, la bocca della fortezza, il cunicolo, il nucleo, la fuga |
| Scopo | Distruggere il nucleo in fondo alla fortezza prima che finisca l'energia | [S] [N] | Uguale |
| Quanti mondi | Sei; la versione II ne aggiunge due | [W] [N] | Sei |
| Ordine | Si comincia da uno qualunque dei primi cinque, il sesto si apre dopo gli altri | [R] [J] | Uguale, sulla carta |
| Aspetto dei mondi | Spazio con un'enorme corazzata; pianeta artificiale; pianeta vulcanico; pianeta di piante che crescono in fretta e avvolgono; pianeta di sabbia con nemici a serpente e navi giganti; pianeta di nuvole con grandi formazioni | [N] [L] | Cintura, Ferrigna, Brace, Fronda, Ambra, Nembo |
| Due fortezze nel mondo vulcanico | Sì | [L] | Brace ne ha due; anche Nembo |
| Energia | Scende sempre, con gli spari e con gli urti; a zero la partita finisce | [W] | Uguale |
| Energia di partenza | 1200 | [R] (edizione Mega Drive) | 1200 |
| Ricarica | Il bonus cresce con gli abbattuti e si somma all'energia uscendo da certi passaggi e a fine mondo | [S] [R] [N] | Uscendo dalla prima fortezza di Brace e di Nembo, e distruggendo ogni nucleo |
| Più nemici con una raffica | Bonus più alto | [R] [J] | +5 con due, +12 con tre, +24 con quattro |
| Velocità | L'energia cala a ritmo fisso: conviene correre e rallentare solo nei cunicoli stretti | [A] | Uguale |
| Scudo | Separato; assorbe un certo numero di colpi, poi ogni colpo toglie molta energia e rallenta | [A] | Uguale |
| Colori dello scudo | Azzurro, giallo, rosso | [R] | Uguali |
| Quanto scudo | Sedici tacche: una per un urto o uno sparo, due per un missile | [M] | 24, 16 o 12 tacche secondo il livello; due anche contro porte, colonne, fiamme e turbini |
| Lo scudo torna? | No, nella sala giochi | [R] | No |
| Missili | A ricerca; nella II partono quattro insieme | [W] | Fino a quattro agganci da soli, un tocco li lancia |
| Quanti missili | Le fonti non concordano: scorta limitata per [W], senza limite per altri | [W] [R] | Senza limite, un secondo di ricarica |
| Dove sta il cruscotto | Scudo in basso a sinistra, energia in basso | [W] | In alto: in basso ci sono i pollici |

## Conosciuto, non riletto in una fonte
Archi di fiamma sul mondo vulcanico, asteroidi nel primo mondo, torri sulle pareti, leva della velocità nel mobile, nucleo colpito alla fine di un passaggio.

## Scelte nostre
- Disposizione dei percorsi, ondate, porte, pale, generatori e petali dei nuclei, turbini: scritti in `mondi.js`. Chi non distrugge il nucleo in tempo fa un altro passaggio, e paga in energia.
- Aiuti che non risultano nelle fonti: luci dei portali, frecce sulle pareti e segnale in alto prima di ogni curva secca; laser che spara da solo quando c'è un nemico davanti (si può avere con un tasto); colpi che piegano di poco verso chi è già quasi nel mirino.
- Un tocco sulla carta mostra il mondo, «Parti» comincia. «Un mondo solo» fa giocare un mondo qualunque, anche l'ultimo.
- Niente musica, solo effetti.

## File
`volo.js` regole senza disegno · `mondi.js` percorsi · `pilota.js` chi guida da solo nelle prove · `prova.mjs` misure · `tela.js` WebGL, e lo stesso disegno a mano dove non c'è · `modelli.js` astronavi · `quinte.js` cieli, terreni, cunicoli · `game.js` comandi e schermate.
