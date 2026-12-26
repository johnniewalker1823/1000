# Come si fa un gioco per Mille

Prima leggere per intero `CLAUDE.md` (regole) e `README.md`, poi le basi: `js/base.js` (tela, tempo reale: classe `Base`), `js/tavolo.js` (pagina HTML a turni: classe `Tavolo`), e uno o due giochi simili già fatti. Prima di disegnare qualcosa, cercare se c'è già: `js/omo.js`, `js/passo.js` (camminata), `js/figure.js` e `js/figure3d.js`, `js/cose.js`, `js/attori.js` (persone intere con espressione, SVG), `js/luoghi.js` (sfondi SVG), `js/ritratti.js`, `js/pensa.js`, `js/numeri.js`.

- `games/<id>/`: `meta.json`, `icon.svg` (100×100, curata, un solo `<svg>`), `game.js` (classe esportata di default), e se servono altri file: **la logica (regole, avversario, generatori) in un file puro senza disegno**, così si prova a migliaia con node. Creare subito tutti e tre i file obbligatori insieme.
- `meta.json`: `order, title, family, tags, blurb, how, options (il primo valore è quello di partenza), muto, scorta, dritto`. Il titolo dell'opera d'ispirazione solo fra i `tags`.
- Toccare **solo** la propria cartella. I file comuni non si modificano (`css/app.css` compreso: gli stili propri si mettono con un `<style>` nella pagina o con stili in linea). Un difetto in un file comune si segnala nel resoconto. Niente commit.
- `BOZZE=1 node tools/build.mjs` aggiorna l'elenco (serve perché il gioco compaia).
- Tela: in alto a destra restano liberi ~58 px (tasto pausa). Nomi già usati dalle basi, da non riutilizzare per i propri dati: `stop, q, A, ui, g, W, H, up, down, touch, move, lift, cancel, end, by, bad, good, phrase, say, play, ready, begin, r, cadence, grid, hud, kb, mult, passo, fai, disegna, avvia, salva, num, volo, vola, fine, tempo, dopo, chiave, ferme, alti, anc`.
- Il gioco si riprende: in `Tavolo` lo stato `this.s` è JSON e si salva da solo; in `Base` guardare come fanno i giochi lunghi con `api.save/load`.
- `demo(now)` (o `mossa()` in `Tavolo`) fa giocare il gioco da solo nelle prove.

## Che cosa si vuole
- Un gioco **bello da vedere**, che si capisce guardandolo: figure disegnate con cura (corpo, luce, ombra, materiali), non quadrati colorati, non etichette, non emoji.
- **Profondo**: le scelte contano, l'avversario ragiona davvero con le stesse regole di chi gioca. Si dimostra con numeri: far giocare da soli un giocatore a caso, uno ingordo e uno che ragiona, a ogni difficoltà; quello a caso e quello ingordo devono perdere quasi sempre al livello medio, quello che ragiona vincere spesso. Riportare le percentuali.
- **Chiaro**: si vede in anticipo l'effetto di una mossa; le mosse degli altri si seguono una per una, con movimento dal punto di partenza all'arrivo; ogni termine spiegato con un tocco.
- **Con un dito solo**, bersagli almeno 44 px, testo almeno 14 px, niente che cambia posto sotto il dito.
- Chi si muove da solo trova la strada. Movimento graduale. Collisioni sulla forma disegnata.
- Tono credibile, niente trovate buffe. Nomi, luoghi e personaggi originali. Testi in italiano semplici, senza maschile o femminile riferito a chi gioca.
- Nessuna musica (solo effetti), a meno che il gioco sia musicale.
- Partite di 10–15 minuti se non detto altrimenti; più mappe o situazioni generate, così è sempre diverso.

## Prove
- Schermate: dentro `/tmp/claude-0/s/638566222169/scratchpad` c'è `fo.py`: `from fo import foto; foto('id','393x780',{opzioni},[(ms,"js con G = gioco","nome"),…],'uscita')` crea `uscita.png` con le immagini affiancate (nome None = nessuna foto). Mettere i propri script in una sottocartella (con `sys.path.insert(0, '..')`), e lasciare `fo.py` com'è. **Guardare davvero le immagini** e correggere, a 393×780, 360×640 e 800×360 (oppure `"dritto": true`).
- `ONLY=<id> T=15000 node tests/quick.mjs`, `ONLY=<id> node tests/stabile.mjs`, `node tests/pezzi.mjs`.
- La macchina ha 4 processori ed è condivisa: una prova alla volta, comandi sotto i 110 secondi.
