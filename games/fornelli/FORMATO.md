# Il formato dei ricettari di Fornelli

Un ricettario è un file (`cina.js`, `grecia.js`, `america.js`) scritto come `italia.js`, più una riga in `ricette.js`. Il motore non va toccato. Prima di scrivere, leggi due piatti interi di `italia.js` (gricia e pizza).

Prova: `node games/fornelli/prova.mjs [id]`. Deve finire con «tutto a posto».

## Le regole sulle ricette
- La base di ogni piatto e ogni scelta vengono da una pagina **letta davvero**, scritta in `fonti`. Mai medie, mai dosi a memoria. Fonte non letta: la versione resta fuori.
- I fatti si prendono, il testo no: frasi scritte da zero, corte, senza ricalcare la pagina.
- Se una dose è un conto nostro (per esempio lo zucchero di una scelta che la fonte descrive a parole) si scrive `stima: 1`: il gioco lo dice.
- Dove le scuole litigano: una riga in `lite`, senza decidere.
- Sicurezza (uova, pollo, macinato, riso, avanzi): `salute` con `saluteF`, fonte ufficiale. Niente termometro: un segnale al suo posto.
- Niente maschile o femminile rivolto a chi gioca. Frasi semplici.
- Strumenti: casseruola, padella, forno, microonde, wok, piastra che si chiude, frullatore, bilancia, mani, ciotola.
- Ordine dei piatti = ordine in cui si imparano: ognuno aggiunge una tecnica (`nuova`).

## Il file
```js
export default {
  id: 'cina', nome: 'Cina', sotto: 'Casa e Sichuan', colore: '#c23b2a',
  fonti: { gz1: ['Chi', 'Titolo della pagina', 'https://…'] },
  piatti: [ /* … */ ],
};
```

## Un piatto
| campo | che cos'è |
|---|---|
| `id`, `nome`, `luogo`, `tempo`, `intro` | `id` unico fra **tutti** i ricettari |
| `cerca` | espressione regolare (testo) che riconosce il titolo nei libri di chi gioca. Stretta: «pizza» da sola prenderebbe ogni pizza |
| `porz`, `resa` | persone; `resa: ['teglia', 'teglie']` se non si conta a persone |
| `dolce: 1` | niente dosi a occhio: resta la bilancia |
| `f` | la fonte della base |
| `nuova`, `tec`, `strum` | tecnica nuova (frase), tecniche, strumenti |
| `ing` | `{ id, n, q, u, fig, occhio, per, f }`. `u`: g, ml, pz, cucchiai, cucchiaini, bicchieri, tazze, qb (con `q: null`). `occhio`: tolleranza a occhio (.25 nei sughi, .15 nel sale), solo se `u` è g e `fig` sta in `PESO` di `logica.js`. `per: 'per ogni litro'` non cresce con le persone. `f` se la dose viene da un'altra fonte |
| `altri` | ingredienti usati solo da qualche scelta: `{ id: { n, u, fig } }` |
| `dosi` | **le dosi come le scrive ogni fonte**: `{ fonte: { porz: 4, pasta: 400 } }`. `porz: null` se non lo dice; `rif: 'farina'` se contano solo le proporzioni. La prova confronta `ing` e `cambia` con queste, scalate |
| `passi` | sotto |
| `assi` | `corpo, sapore, grasso, acido, croc, rischio`, da 0 a 6 |
| `vede` | come si disegna il piatto finito, sotto |
| `bivi` | da 3 a 5, sotto |
| `autori` | `{ id, f, v: { bivio: scelta }, vuole }`: solo i bivi dove lascia la base; `vuole` = il risultato che cerca. Uno è la base, con `v: {}` |
| `chieste` | `{ t, ok: [[bivio, scelta], …] }`: una richiesta sul **risultato**, mai il nome della ricetta. Tutte le scelte valide vanno in `ok` |
| `errori` | almeno 2: `{ id, n, v (come si presenta), causa, salva: 0/1, come, f, vede }` |
| `rapporti` | `{ a, b, num: [qa, qb], t }`, per esempio 1 uovo ogni 100 g di farina |
| `salute`, `saluteF` | sicurezza e fonte |

## Un passo
`{ id, t, w, e, usa: [ingredienti], tec, chiave: 1, sicuro, fig, c }`
- `t` che cosa si fa (massimo 190 lettere), `w` perché, `e` errore tipico.
- `chiave: 1` sui passi che decidono il piatto: tornano nel ripasso.
- Senza `c` si vede una figura: `fig: { ing: 'pollo' }`, oppure `{ f: 'sugo' | 'grasso' | 'ciotola' | 'piatto' | 'fontana' | 'impasto' | 'sfoglia' | 'lievita' | 'strati' | 'teglia', col, cond }`.
- Con `c` si cuoce:

| campo di `c` | |
|---|---|
| `k` | come si muove il disegno: `soffritto grasso sugo bolle salta crema tosta sfuma rosola carne salsa impasto lievita monta forno frigge piastra wok frulla micro` |
| `d` | dove: `casseruola padella wok forno microonde piastra frullatore mani ciotola` |
| `i` | che cosa cuoce, con l'articolo: «il guanciale» |
| `f` | fuoco giusto: 0 spento, 1 basso, 2 medio, 3 vivo; `null` dove il fuoco non c'è (impasto, lievito, frullatore, montare) |
| `gradi` | solo forno: tre temperature in ordine; quella giusta è la numero `f` |
| `gira` | 0 mai toccare (la crosta), 1 ogni tanto, 2 spesso |
| `min` | `[da, a]` in minuti veri, dalla fonte |
| `stima` | `1` se la fonte non dice i minuti: il gioco scrive «calcolato da noi» |
| `ok`, `no`, `su` | che cosa si vede quando è pronto, quando manca, quando è troppo. Senza punto finale |
| `od`, `ta` | odore e tatto (facoltativi) |
| `col` | tre colori: crudo, giusto, bruciato |
| `pezzi`, `misto`, `larga`, `corta`, `sopra`, `copre` | quanti pezzi; verdure di tre colori; pasta larga o corta; `sopra: 'prosciutto'`; coperchio. Con `soffritto`, `pezzi` disegna spicchi d’aglio; con `forno`, `ferro: 1` è una teglia di metallo invece del coccio |

## Un bivio
```js
{ id: 'grasso', d: 'Con quale grasso', p: 'soffritto', s: [
  { id: 'olio', n: 'Olio, 30 g', base: 1, f: 'gz1', t: '…', v: '…' },
  { id: 'burro', n: 'Burro, 70 g', f: 'altra', eff: { grasso: 2, acido: -2 }, cambia: { olio: null, burro: 70 },
    t: 'Che cosa succede e perché.', v: 'Come si sente in bocca.', fai: 'Che cosa si fa di diverso.', vede: { col: '#e07a50' }, lite: '…' } ] }
```
- `p` è il passo dove si sceglie. Una sola `base`, da 2 a 4 scelte.
- `eff`: di quanto cambia ogni asse. Il gioco chiede di prevedere il primo per grandezza: dev'essere quello che si sente davvero.
- `cambia`: nuove dosi, già riportate alle porzioni della base (`null` toglie). Se la fonte dà solo proporzioni: `per: 'farina'`.
- `v` serve all'assaggio alla cieca: descrive il risultato, **senza nominare la scelta**.
- `vede`: che cosa cambia nel disegno. Se il risultato è diverso, si deve vedere.

## Le figure (`figure.js`)
- `fig` degli ingredienti: l'elenco `FIGURE`. Ci sono già zenzero, cipollotto, soia, aceto, noodle, tofu, riso, legumi, gamberi, pesce, manzo, feta, yogurt, limone, melanzane, miele, cioccolato, panna, formaggio, pane, patate, insalata.
- `vede.f`: `nido corta fette pezzi strati pizza torta riso ciotola panino biscotti insalata spiedini`. Con `col`, `salsa`, `q` (quanta salsa, 0-1), `lucido`, `larga`, `pozza`, `grumi`, `cola`, e `pezzi: { nome: quanti }` (elenco `SPARSI`).
- Manca una figura? Si aggiunge in `figure.js`, che è l'unico posto dove si disegna. Poi si guarda davvero, nel piatto, in pentola e a 360 px.

## Un piatto breve, per esempio (inventato: serve solo a vedere la forma)
```js
{ id: 'verdure-wok', nome: 'Verdure saltate', cerca: 'verdure saltate', luogo: 'Esempio', porz: 2, f: 'es', tempo: '15 minuti', nuova: 'Il fuoco vivo del wok', tec: ['wok'], strum: ['wok', 'bilancia'],
  intro: 'Poche verdure, fuoco vivo, due minuti.',
  ing: [{ id: 'verdure', n: 'verdure', q: 300, u: 'g', fig: 'peperoniverdi' }, { id: 'olio', n: 'olio', q: 15, u: 'g', fig: 'olio', occhio: .25 }],
  dosi: { es: { porz: 2, verdure: 300, olio: 15 } },
  passi: [{ id: 'salta', t: 'Scalda il wok, versa l’olio e salta le verdure.', w: 'Il calore forte asciuga prima che esca l’acqua.', e: 'Troppe verdure insieme: si lessano.', usa: ['verdure', 'olio'], tec: 'wok', chiave: 1,
    c: { k: 'wok', d: 'wok', i: 'le verdure', f: 3, gira: 2, min: [2, 3], ok: 'Lucide, con qualche bordo scuro', no: 'Sono crude e opache', su: 'Sono molli e bruciate', col: ['#6fb04a', '#4f8c30', '#26301a'] } }],
  assi: { corpo: 1, sapore: 3, grasso: 2, acido: 0, croc: 5, rischio: 3 }, vede: { f: 'pezzi', col: '#5f9c3c', salsa: '#8a5a20', q: .2 },
  bivi: [/* 3-5 */], autori: [/* … */], chieste: [/* … */], errori: [/* almeno 2 */], rapporti: [{ a: 'verdure', b: 'olio', num: [300, 15], t: 'Un cucchiaio d’olio ogni 300 g.' }] }
```

## I libri di chi gioca
`libri.js` porta un libro in questo stesso formato: un piatto nuovo ha `mio` (il libro), `ai: ['w', 'c', 'e']` nei passi per ciò che ha aggiunto l'AI, fonti che cominciano con `libro:`. Se il titolo corrisponde a `cerca`, la ricetta diventa un altro autore del piatto. Prova: `node games/fornelli/provalibri.mjs [file epub o pdf]`.
