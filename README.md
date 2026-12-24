# Mille

Collezione di minigiochi di musica e ritmo, da telefono e anche offline: https://johnniewalker1823.github.io/1000/

È un sito statico senza librerie né compilazione. Menu, impostazioni, record, audio e sincronia sono comuni a tutti i giochi.

## Aggiungere un gioco

1. Crea `games/<id>/` con `meta.json` (titolo, famiglia, istruzioni, opzioni), `icon.svg` e `game.js`.
2. `game.js` esporta una classe: `constructor(api)`, `frame(now)`, `stop()` e, se servono, `down/move/up(p)`, `key(tasto, t)`, `resize()`, `cancel()`.
3. Lancia `node tools/build.mjs`, che aggiorna l'elenco dei giochi e i file offline.

Il tempo passato ai giochi (`now`, `p.t`) è quello dell'audio, già corretto con la calibrazione: usa sempre quello, così pausa e sincronia funzionano da sole.
`js/music.js` contiene i brani, `js/audio.js` gli strumenti e il riproduttore.

## Provare

`node tests/smoke.mjs [cartella-screenshot]` gioca automaticamente tutti i giochi (serve Playwright). Lancia `tools/build.mjs` prima di ogni pubblicazione.
