# Prima pagina

Esce una notizia: chi sale e chi scende? Poi la catena delle conseguenze scorre un passo alla volta, disegnata.

- `rete.js`: la rete delle cause. 93 cose (merci, aziende, fatti) e 128 legami, ognuno scritto nei due versi. Specie: costo, domanda, sostituto, beni che vanno insieme, chi vende proprio quello. I legami sono il ragionamento comune dei primi capitoli di qualunque manuale: niente dati, niente previsioni, nessuna fonte da citare.
- `notizie.js`: 196 prime pagine inventate. Vere e lunghe, brevi (passano in pochi giorni), attese (già nel prezzo), sorprese (conta la differenza da ciò che ci si aspettava), vuote (non spostano niente), smentite (rimettono tutto com’era).
- `logica.js`: dalle notizie alle conseguenze; generazione delle prove per 60 livelli; voto; controllo delle pagine create con l’AI. Niente disegno.
- `disegni.js`: 101 figure e 16 luoghi per 9 tempi, in SVG.
- `crea-ai.js`: pagine nuove con l’AI. Può muovere solo cose che la rete conosce: le catene restano quelle controllate.
- `prova.mjs`: `node games/primapagina/prova.mjs` (circa un minuto).

## Quando una domanda non si fa
- Se due strade portano allo stesso bene con versi opposti.
- Se c’è un effetto contrario che la rete non misura (elenco `DUBBI` in `logica.js`, campo `x` delle notizie).
- «Resta ferma» si chiede solo se non c’è nessuna strada e se la notizia parla di tutt’altro (le `zone` in `rete.js`).
- Due notizie si annullano solo quando la seconda smentisce la prima.

## Livelli
1 un legame, due figure · 6 tre figure · 8 due legami · 10 qualcuna resta ferma · 14 notizie che non contano · 18 la catena da mettere in ordine · 20 tre legami · 22 due notizie · 26 attese e sorprese · 30 trova la notizia · 34 oggi o fra sei mesi, magazzini pieni · 40 quattro figure · 46 smentite · 50 tre notizie. Dal 25 in su un dubbio sbagliato si perdona sempre meno.
