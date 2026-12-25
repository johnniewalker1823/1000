# Mille

Grande collezione di giochi per telefono, anche offline: https://johnniewalker1823.github.io/1000/

È un sito statico senza librerie né compilazione. Menu, impostazioni, record, audio e sincronia sono comuni a tutti i giochi.

## Aggiungere un gioco

1. Crea `games/<id>/` con `meta.json` (titolo, famiglia, istruzioni, opzioni), `icon.svg` e `game.js`.
2. `game.js` esporta una classe: `constructor(api)`, `frame(now)`, `stop()` e, se servono, `down/move/up(p)`, `key(tasto, t)`, `resize()`, `cancel()`.
3. Lancia `node tools/build.mjs`, che aggiorna l'elenco dei giochi e i file offline.

Per non ripartire da zero ci sono delle basi pronte: `js/base.js` (punteggio, pulsanti, tastiera, prove d'orecchio), `js/lanes.js` (note che cadono), `js/dan.js` (proiettili), `js/ray.js` (3D), `js/staff.js` (pentagramma). Il metodo facoltativo `demo(now)` fa giocare il gioco da solo nelle prove.

Il tempo passato ai giochi (`now`, `p.t`) è quello dell'audio, già corretto con la calibrazione: usa sempre quello, così pausa e sincronia funzionano da sole.
`js/music.js` contiene i brani, `js/audio.js` gli strumenti e il riproduttore.

## Musica

- `js/genera.js` compone: genere, atmosfera, tempo e quattro semi danno sempre lo stesso brano (`gen:funk:solare:106:1:2:3:4`). Un genere nuovo è una riga in `GENERI`. La pagina "Fai musica" è `js/musica.js`.
- `music/` contiene i brani registrati (Kevin MacLeod, CC BY 4.0). Per aggiungerne uno: `python3 tools/brano.py file.mp3 id "Titolo" "Autore" 120`, poi una riga in `music/index.json`. Si accettano solo brani a tempo costante: `--prova` mostra la deriva senza scrivere nulla.

## Contenuti che finiscono

Se un gioco ha storie, casi o domande contate, `meta.json` porta la chiave `scorta` e la pagina del gioco dice quante ne restano di mai viste (`js/scorta.js`).

- `{"n": 26, "tanti": "domande", "f": 1, "mai": "viste", "ai": 10}`: contenuti contati; con `ai` compare il pulsante per crearne altri.
- `{"sempre": "..."}` per i giochi composti al momento, `{"unica": "..."}` per le storie singole, `{"livelli": "stelle", "n": 60}` per i livelli.
- Il gioco registra la sua raccolta con `scorta.banca(id, elenco)` e pesca con `scorta.ordine` o `scorta.prima`, che danno prima quelle non viste. Le richieste per l'AI stanno in `js/pacchi.js`, che impara la forma dagli esempi e scarta ciò che non torna.

## AI

Sempre facoltativa, con la chiave di chi gioca salvata solo sul telefono. `js/ai.js` parla con i servizi, `js/esperto.js` è la finestra per chiedere spiegazioni.

## Altre basi

`js/tavolo.js` (turni), `js/tavolata.js` (partite di carte con avversari che parlano), `js/duelli.js` (duelli di parole), `js/mestiere.js` (mestieri, con ripasso a distanza di tempo), `js/mente.js` (immaginazione e concentrazione), `js/foto.js` (foto e domande), `js/facce.js` (volti in 3D), `js/citta.js` (città vista dall'alto).

## Provare

`node tests/stabile.mjs` segnala i tasti che si spostano mentre si gioca, `node tests/turni.mjs` gioca partite intere dei giochi a turni, `node tests/menu.mjs` prova il menu.

`node tests/smoke.mjs [cartella-screenshot]` gioca automaticamente tutti i giochi (serve Playwright). `node tests/quick.mjs [cartella]` fa una prova rapida (`ONLY=id,id`, `PART=0/3`, `LV=difficile`, `FINE=1 T=170000` per arrivare in fondo).
`node tests/musica.mjs` prova la pagina della musica, i brani registrati e l'allineamento fra note e suono.
Lancia `tools/build.mjs` prima di ogni pubblicazione.

## Parole e dizionari

`js/parole/` contiene i dizionari di italiano, inglese, tedesco, russo e cinese, rielaborati da Wiktionary, FrequencyWords, Leipzig Corpora (pacchetti @langle), CC-CEDICT e ConceptNet Numberbatch 19.08. Questi file sono distribuiti con licenza [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.it). Contengono anche dati da paroleitaliane, an-array-of-english-words e hsk3.1-syllabus (MIT). Le componenti dei caratteri cinesi vengono da HanziJS e cjk-decomp (MIT).

- `js/parole.js` carica i dizionari, `js/vicine.js` misura la vicinanza di significato, `js/crucigen.js` compone gli schemi dei cruciverba, `js/mosse.js` cerca le mosse dello Scarabeo.
- I giochi a turni usano `js/tavolo.js`, quelli in tempo reale `js/base.js`.

`js/tracciati.js` contiene le sagome di [game-icons.net](https://game-icons.net) (Lorc, Delapouite e altri autori), licenza [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.it). Colori, ombre e sfondi sono aggiunti da `js/figure.js`.
