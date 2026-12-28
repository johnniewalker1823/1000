# Giostra in volo: che cosa c'è

Cavalcature alate, lance e un mondo che si chiude ad anello. In uno scontro vince chi ha la lancia più alta; chi cade va raccolto in tempo, altrimenti rimonta in sella più forte.

- **Luoghi, 6** (cinque assalti l'uno, il quinto col campione): Castello di Altacorte (ponti che bruciano), Lago di Vetranera (serpente), Passo dei Venti (correnti), Rovine (gargolle che sputano fuoco), Scogli della Tempesta (raffiche, fulmini annunciati), Campo del Re (ripiani mobili). Si aprono con 0, 1, 2, 4, 6, 8 stelle.
- **Cavalcature, 5**, tutte disponibili subito: grifone, ippogrifo, destriero alato, gran gufo, dragone.
- **Rivali, 5 più i campioni**: novizio, agguato, cacciatore, ariete, ombra. Chi indugia viene cacciato dalla viverna.
- **Modi, 4**: torneo, infinito (ogni tre assalti si cambia luogo), in due insieme, in due contro (a 7). In due serve il telefono girato.
- **Comandi, 2**: due lati (tocco = colpo d'ala da quella parte, tenere = planare) oppure leva e tasto ala.
- **Stelle**: torneo vinto; al massimo una caduta; nessun rivale rimontato.

## Dove si cambia che cosa
- `dati.js`: numeri di cavalcature, rivali, luoghi, assalti e livelli. Un luogo nuovo è una voce in `LUOGHI` più il fondale in `disegni.js`.
- `volo.js`: le regole, senza disegno. `disegni.js`: figure e luoghi. `game.js`: schermate, dita, effetti.
- `pilota.js`, `comandi.js`, `prova.mjs`: solo per misurare. `node games/giostra/prova.mjs base|cav|comandi|mira|strade|infinito|due|contro|duelli|ripresa|cause|tara N`.

La difficoltà sta in un numero per casella: `FORZA` in `dati.js` (luogo × livello, 0 = rivali lenti e distratti, 1 = rapidi e precisi). Si tara col dito simulato: `node games/giostra/prova.mjs tara 60 lago 1 .4,.5`. Mete: facile bravo 80-100% e discreto 50-75; medio 45-75 e 15-40; difficile 10-35 e sotto 10.

Dopo ogni ritocco ai numeri: `tara` sui luoghi toccati, `base` (fermo e caso devono restare a zero), `duelli 9 discreto 1`, `strade` e `ripresa`.
