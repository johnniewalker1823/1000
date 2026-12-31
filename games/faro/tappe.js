// Le stanze delle tappe. Il suolo si descrive a tratti [colonne, riga del suolo] (null = acqua), le cose con [colonna, riga, scritta]: ogni lettera è una casella.
// Caselle: e erba, t terra, s sabbia, g grotta, m muschio, p pietra, M molo pieno, = molo che si attraversa da sotto, * cassa con la stella, # cassa, x pietra crepata, w acqua
// k bosco, j terra scura, l lastra, r rovina, z lastra sottile (cede sotto un gran peso), _ si cammina ma non si vede
// Nel bosco: c cinghiale, a ragno, f fuoco fatuo, Q rovo, b fungo che fa rimbalzare, y pozzo, J chiave; G, V e i rami hanno un altro aspetto
// Cose: o goccia, O boccetta, H cuore, A tavoletta, K baule, L lume, Z stele, C bottega, D uscita, F fine; G granchio, N paguro, B gabbiano, P pesce, V pipistrello, U lumaca, I riccio, R botti che rotolano
const PELLE = { prato: ['e', 't'], spiaggia: ['s', 'S'], grotta: ['m', 'g'], molo: ['M', '.'], bosco: ['k', 'j'], rovina: ['l', 'r'], strana: ['_', '_'], terme: ['1', '2'], vulcano: ['3', '4'] };
export function stanza({ h = 13, tipo = 'prato', suolo, metti = [], cambi = [], ...resto }) {
  const w = suolo.reduce((a, s) => a + s[0], 0), G = Array.from({ length: h }, () => Array(w).fill('.')), E = [], cima = suolo.flatMap(([n, su]) => Array(n).fill(su ?? h - 2)); let x = 0;
  for (const [n, su, giu, pelle] of suolo) { const [a, b] = PELLE[pelle || tipo]; for (let i = 0; i < n; i++, x++) { if (giu != null) for (let y = 0; y < giu; y++) G[y][x] = tipo === 'vulcano' ? '4' : 'g'; if (su == null) { G[h - 2][x] = 'w'; G[h - 1][x] = 'W'; } else for (let y = su; y < h; y++) { const q = y === su ? a : b; G[y][x] = q === '.' ? y >= h - 2 ? y === h - 2 ? 'w' : 'W' : '.' : q; } } }
  for (const [cx, cy, s, n = 1] of [...cambi, ...metti]) for (let r = 0; r < n; r++) [...s].forEach((c, i) => { const X = cx + i, Y = cy + r; if (c === ' ') return; if ('.etTsSgmpM=*#xwkjlrz_1234q'.includes(c)) G[Y][X] = c; else E.push({ k: c, x: X * 16 + 8, y: Y * 16 + 16, id: X + ',' + Y }); });
  return { w, h, G, E, cima, tipo, ...resto };
}
// Una stanza si disegna per scene, una dopo l'altra. Ogni scena ha un perché, scritto accanto: insegna, chiede, combina, premia o fa riposare. Ciò che non ha un perché non ci va.
// Le colonne partono da zero in ogni scena; t, s, d sono tavolette, stele e contenuto delle casse, con la colonna della scena.
const fila = (testa, ...S) => {
  let x = 0; const o = { ...testa, via: S[0].via, suolo: [], arredi: [], metti: [], tavolette: {}, stele: {}, bauli: {}, dentro: {}, getti: [] }, sposta = (a, b) => { for (const k in b || {}) { const [c, r] = k.split(',').map(Number); a[c + x + ',' + r] = b[k]; } };
  for (const c of S) { o.suolo.push(...c.suolo); for (const [n, q] of c.arredi || []) o.arredi.push([n, q + x]); for (const [q, ...r] of c.metti || []) o.metti.push([q + x, ...r]); for (const [q, ...r] of c.g || []) o.getti.push([q + x, ...r]); sposta(o.tavolette, c.t); sposta(o.stele, c.s); sposta(o.bauli, c.b); sposta(o.dentro, c.d); if (c.mago) o.mago = [c.mago + x, 9]; x += c.suolo.reduce((a, q) => a + q[0], 0); }
  return stanza(o);
};
// Idea della stanza: il pugno. Che cosa apre, che cosa manda via, e una cosa su cui non serve.
const costa = () => fila({ sfondo: 'fmare', musica: 'costa', inizio: [6, 10] },
  // insegna: camminare e saltare, con il faro alle spalle e niente da temere. Le gocce disegnano i due salti
  { suolo: [[15, 10], [8, 8]], arredi: [['faro', 2.5], ['cespuglio', 17]], metti: [[10, 9, 'Z'], [14, 7, 'o'], [18, 5, 'o']], s: { '10,9': 0 } },
  // insegna: una catasta chiude la strada ed è troppo alta. Si rompe col pugno, e chi la rompe ci trova le gocce
  { suolo: [[13, 10]], arredi: [['pino', 2]], metti: [[7, 5, '#'], [7, 6, '#'], [7, 7, '#'], [7, 8, '*'], [7, 9, '*']] },
  // presenta: il granchio, solo e in piano. Il pugno appena imparato basta
  { suolo: [[13, 10]], arredi: [['cespuglio', 3]], metti: [[8, 9, 'G']] },
  // insegna: l'acqua. Un salto corto, poi uno con il pesce: esce sempre dallo stesso punto e prima fa le bolle
  { suolo: [[3, null], [9, 10], [5, null]], arredi: [['sassi', 7]], metti: [[1, 6, 'o'], [14, 11, 'P']] },
  // riposo: la bottega e il primo lume. Sopra il tetto si vede un ripiano con qualcosa che brilla
  { suolo: [[17, 10]], arredi: [['bottega', 5], ['pino', 14]], metti: [[2, 9, 'L'], [5, 9, 'C'], [9, 6, '==='], [13, 3, '==='], [14, 2, 'A']], t: { '14,2': 'A' } },
  // sorpresa: il paguro non si stende, si chiude. Il guscio parte e porta via i granchi in fila dietro di lui
  { suolo: [[2, 9], [18, 10], [6, 8]], metti: [[7, 9, 'N'], [12, 9, 'G'], [15, 9, 'G'], [21, 5, 'o'], [23, 5, 'o']] },
  // presenta: il gabbiano, a cielo aperto. Punta e scende una volta sola: basta non stare fermi
  { suolo: [[16, 8]], arredi: [['cespuglio', 3]], metti: [[13, 1, 'B']] },
  // chiede: due pontili e il pesce in mezzo, con il lume appena prima
  { suolo: [[4, 9], [9, null]], metti: [[1, 8, 'L'], [6, 8, '=='], [8, 11, 'P'], [10, 8, '=='], [6, 6, 'oo'], [10, 6, 'oo']] },
  // rovescia: il riccio. Qui il pugno non serve, si salta. È solo, sulla strada, prima della casetta di casse
  { suolo: [[11, 10]], metti: [[6, 9, 'I']] },
  // premia: una casetta di casse con la tavoletta dentro, che si vede da fuori
  { suolo: [[12, 10]], arredi: [['pino', 10]], metti: [[4, 6, '#####'], [4, 7, '#   #'], [4, 8, '#   #'], [4, 9, '# A #']], t: { '6,9': 'N' } },
  // chiede tutto: il paguro davanti, il riccio dietro. Il guscio torna indietro: lo si salta, come il riccio
  { suolo: [[17, 10], [15, 8]], arredi: [['sassi', 14], ['cespuglio', 21]], metti: [[4, 9, 'N'], [11, 9, 'I'], [19, 4, '***'], [28, 7, 'D']], d: { '20,4': 'H' } });
// Idea della stanza: la pietra crepata. Prima chiude la strada, poi, a chi se la ricorda, apre una stanza che nessuno nomina.
const grotta = () => fila({ h: 26, tipo: 'grotta', sfondo: 'fgrotta', musica: 'grotta', inizio: [2, 10] },
  // insegna: la crepa è sulla strada, dal pavimento al soffitto. Cede al pugno
  { suolo: [[12, 10, 3]], metti: [[8, 3, 'x', 7]] },
  // presenta: il pipistrello dorme sul piano. Si vede prima, si sveglia quando ci si passa sotto
  { suolo: [[13, 10, 3]], metti: [[8, 3, 'V'], [11, 7, 'o']] },
  // presenta: la lumaca, lenta, sull'orlo di un salto corto
  { suolo: [[3, null, 3], [11, 10, 3]], metti: [[1, 6, 'o'], [8, 9, 'U']] },
  // si scende: il pozzo, ripiano per ripiano. In fondo a sinistra la parete ha la stessa crepa dell'inizio; di là, murata, la stele del mago
  { suolo: [[7, 10, 3], [6, 23, 3], [9, 23, 14]], metti: [[1, 20, '......', 3], [7, 19, 'g'], [7, 20, 'g'], [7, 21, 'x', 2], [0, 23, 'mmmmmmm'], [7, 13, '=='], [11, 16, '=='], [7, 11, 'o'], [11, 14, 'o'], [7, 18, 'o'], [4, 22, 'Z'], [3, 22, 'K'], [2, 22, 'A'], [16, 22, 'L']], t: { '2,22': 'T' }, s: { '4,22': 2 }, b: { '3,22': 25 } },
  // cambia: nel buio di sotto il riccio sta in fondo al corridoio. Il pugno apre le pietre, non lui
  { suolo: [[14, 23, 14]], metti: [[5, 20, '**'], [11, 22, 'I']], d: { '6,20': 'H' } },
  // chiede: il lago. Due ripiani, e un pipistrello che dorme sopra il secondo: lo si sveglia dalla riva e si aspetta che passi
  { suolo: [[10, null, 13]], metti: [[2, 21, '=='], [7, 20, '=='], [8, 13, 'V'], [2, 19, 'oo']] },
  // scelta: dal ripiano alto si sale alla tavoletta; chi tira dritto se la vede sopra la testa
  { suolo: [[15, 23, 13]], metti: [[2, 20, '==='], [6, 17, '==='], [7, 16, 'A'], [11, 22, 'U']], t: { '7,16': 'R' } },
  // riposo: la pietra del gigante, da leggere prima del mare, e un lume
  { suolo: [[10, 23, 14]], metti: [[3, 22, 'Z'], [7, 22, 'L']], s: { '3,22': 1 } },
  // si risale: un ripiano a destra e uno a sinistra, verso la luce. I pipistrelli dormono dalla parte opposta a quella dove si salta
  { suolo: [[7, 23, 2], [11, 10, 3]], metti: [[3, 20, '=='], [0, 17, '=='], [4, 14, '=='], [2, 11, '=='], [0, 15, 'o'], [4, 12, 'o'], [2, 9, 'o'], [10, 3, 'V'], [16, 9, 'D']] });
// Idea della stanza: il guscio che spazza. Quello che sulla costa era una sorpresa qui si usa apposta; in fondo aspetta la barca.
const spiaggia = () => fila({ tipo: 'spiaggia', sfondo: 'fmare', musica: 'costa', inizio: [2, 10] },
  // chiede: una conca con quattro granchi e un paguro. Un pugno solo li manda via tutti; a uno a uno è più lunga
  { suolo: [[5, 10], [21, 11], [5, 9]], arredi: [['sassi', 2], ['relitto', 28]], metti: [[10, 10, 'N'], [14, 10, 'G'], [17, 10, 'G'], [20, 10, 'G'], [23, 10, 'G']] },
  // combina: due salti sull'acqua col pesce, e il riccio ad aspettare dove verrebbe da correre
  { suolo: [[4, null], [5, 10], [5, null], [11, 10]], metti: [[2, 11, 'P'], [1, 6, 'oo'], [11, 11, 'P'], [10, 6, 'oo'], [19, 9, 'I']] },
  // l'ultimo: il gabbiano scende dove c'è il secondo riccio. Si corre sotto il primo e si salta l'altro
  { suolo: [[13, 10]], arredi: [['reti', 3]], metti: [[7, 9, 'I'], [12, 2, 'B']] },
  // riposo: la barca. Qui non c'è più niente da battere
  { suolo: [[12, 10]], arredi: [['casa', 4]], metti: [[9, 9, 'F']] });
// Idea della stanza: le botti che rotolano. Vengono sempre da destra: si saltano, si rompono, o si passa sopra.
const paese = () => fila({ tipo: 'molo', sfondo: 'ftramonto', musica: 'paese', inizio: [2, 10] },
  // riposo: l'arrivo. Case, reti, gocce; il rumore delle botti si sente già
  { suolo: [[13, 10]], arredi: [['casa', 4], ['reti', 10.5]], metti: [[7, 7, 'oo']] },
  // insegna: una botte alla volta, in piano. Finisce in acqua alle spalle di chi la salta
  { suolo: [[3, null], [16, 10], [6, 8]], arredi: [['casa', 9]], metti: [[1, 6, 'o'], [20, 7, 'R']] },
  // riposo: la bottega, al riparo del gradino
  { suolo: [[13, 10]], arredi: [['bottega', 5]], metti: [[5, 9, 'C'], [10, 6, '***']], d: { '11,6': 'H' } },
  // scelta: sotto passano le botti, sopra ci sono le tende. Chi sale trova la tavoletta e il baule, ma lassù c'è il gabbiano
  { suolo: [[22, 10], [7, 9]], arredi: [['casa', 8], ['casa', 15]], metti: [[2, 7, '==='], [7, 4, '===='], [13, 4, '====='], [15, 3, 'A'], [17, 3, 'K'], [18, 1, 'B'], [24, 8, 'R']], t: { '15,3': 'C' }, b: { '17,3': 15 } },
  // presenta: i pontili stretti, senza botti. Il pesce salta fra l'uno e l'altro
  { suolo: [[8, null]], metti: [[2, 8, '=='], [4, 11, 'P'], [6, 8, '=']] },
  // riposo: la pietra che dice quando il gigante resta senza palo, e il lume
  { suolo: [[13, 10]], arredi: [['reti', 9]], metti: [[2, 9, 'L'], [6, 9, 'Z']], s: { '6,9': 3 } },
  // combina: le botti passano anche dov'è il riccio, e atterrare su di lui fa male. Si aspetta la botte prima, poi si salta lui
  { suolo: [[17, 10], [7, 8]], arredi: [['casa', 13]], metti: [[7, 9, 'I'], [11, 6, '=='], [14, 4, '==='], [15, 3, 'A'], [21, 7, 'R']], t: { '15,3': 'P' } },
  // chiede tutto: pontile, pesce, e il gabbiano che scende sulla riva di là
  { suolo: [[8, null], [14, 10]], arredi: [['reti', 14.5]], metti: [[3, 8, '=='], [6, 11, 'P'], [3, 6, 'oo'], [15, 2, 'B'], [19, 9, 'D']] });
// Idea della stanza: il fungo che lancia.
const margine = () => fila({ tipo: 'bosco', sfondo: 'fbosco', musica: 'bosco', inizio: [2, 10] },
  // insegna: il fungo è sulla strada, davanti a una parete che non si salta. Niente pericoli, le gocce disegnano il volo
  { suolo: [[13, 10], [7, 4]], arredi: [['quercia', 4]], metti: [[10, 9, 'b'], [10, 5, 'o'], [11, 2, 'o'], [13, 1, 'o']] },
  // presenta: il cinghiale, da solo e in piano. Si vede dall'alto prima di scendere; se carica e lo si salta, batte nel gradino e resta stordito
  { suolo: [[17, 10]], arredi: [['felce', 5], ['abete', 12]], metti: [[11, 9, 'c']] },
  // chiede: lo stesso fungo, ma per scelta. Sul ramo c'è una tavoletta: tenendo solo avanti si vola oltre, bisogna guidare il volo
  { suolo: [[13, 8]], arredi: [['quercia', 8]], metti: [[2, 7, 'L'], [5, 7, 'b'], [7, 1, '===='], [9, 0, 'A']], t: { '9,0': 'I' } },
  // presenta: il ragno sale e scende proprio sull'unico appoggio. Dalla riva lo si guarda quanto si vuole, poi si sceglie il momento
  { suolo: [[8, null]], metti: [[3, 8, '=='], [3, 5, 'a']] },
  // riposo: la radura col pozzo. Nessuno in giro, e qualcuno che si allontana. In alto si vede un ramo che da qui non si raggiunge
  { suolo: [[19, 10]], arredi: [['ceppo', 5], ['quercia', 13]], metti: [[9, 9, 'y'], [15, 3, '===='], [16, 2, 'A']], t: { '16,2': 'D' }, mago: 21 },
  // combina: fungo e fuoco fatuo. Il fuoco gira dove passa il volo: si aspetta che si scosti. Dalla cima, tornando indietro, si arriva al ramo visto prima
  { suolo: [[6, 10], [10, 4]], arredi: [['abete', 11]], metti: [[3, 9, 'b'], [4, 4, 'f'], [13, 3, 'L']] },
  // chiede: due cinghiali in fila; chi colpisce il primo e aspetta che il secondo batta contro la parete passa pulito. In fondo la bottega, prima dell'arco
  { suolo: [[18, 10], [18, 8]], arredi: [['abete', 6], ['felce', 14], ['bottega', 24], ['quercia', 31]], metti: [[8, 9, 'c'], [13, 9, 'c'], [24, 7, 'C'], [33, 7, 'D']] });
// Idea della stanza: salire. Ogni terrazza si raggiunge in un modo diverso, e da ognuna si vede la seguente.
const fitto = () => fila({ h: 26, tipo: 'bosco', sfondo: 'fbosco', musica: 'bosco', inizio: [2, 23] },
  // premia: chi sale sull'albero di ramo in ramo trova il baule. Il gufo dorme sopra il terzo ramo: si sveglia quando gli si passa sotto
  { suolo: [[24, 23]], arredi: [['quercia', 4], ['quercia', 17]], metti: [[13, 20, '==='], [18, 17, '==='], [19, 13, 'V'], [13, 14, '==='], [7, 11, '====='], [8, 10, 'A'], [10, 10, 'K'], [14, 18, 'o'], [19, 15, 'o'], [14, 12, 'o']], t: { '8,10': 'G' }, b: { '10,10': 20 } },
  // chiede: il ragno di prima, con un appoggio più stretto
  { suolo: [[7, null]], metti: [[3, 21, '='], [3, 18, 'a']] },
  // combina: il fungo è l'uscita, il cinghiale sta in mezzo. Il lume è al sicuro, per guardare e riprovare
  { suolo: [[17, 23]], arredi: [['abete', 6], ['felce', 11]], metti: [[2, 22, 'L'], [9, 22, 'c'], [15, 22, 'b'], [15, 18, 'o']] },
  // riposo: la pietra che dice come cade il guardiano, sotto l'idolo. Il fungo qui è tranquillo
  { suolo: [[11, 17]], arredi: [['idolo', 6]], metti: [[3, 16, 'Z'], [9, 16, 'b']], s: { '3,16': 4 } },
  // combina: rovi e fuoco. Il gradino serve a saltare in due tempi, il fuoco decide quando
  { suolo: [[12, 11]], arredi: [['ceppo', 2]], metti: [[6, 10, 'Q'], [9, 9, '=='], [10, 5, 'f']] },
  // riposo e scelta: la cima. Il fungo porta alla tavoletta più alta del bosco, con un gufo che la sorveglia; l'arco è lì accanto per chi tira dritto
  { suolo: [[24, 7]], arredi: [['quercia', 16]], metti: [[3, 6, 'L'], [7, 6, 'b'], [9, 1, '===='], [11, 0, 'A'], [21, 6, 'D']], t: { '11,0': 'U' }, mago: 14 });
// Idea della stanza: il ritmo del galoppo. Il buio insegue; ogni frase riprende la precedente e aggiunge un colpo. Il cervo salta dieci caselle.
const corsa = () => fila({ tipo: 'bosco', sfondo: 'fbosco', musica: 'corsa', monta: true, buio: true, inizio: [6, 10] },
  // insegna: un rovo solo, in piano, visto da lontano
  { suolo: [[27, 10]], arredi: [['quercia', 5], ['abete', 22]], metti: [[18, 9, 'Q']] },
  // insegna: lo stesso salto, ma sul vuoto. Le gocce disegnano la curva
  { suolo: [[6, null], [16, 10]], arredi: [['felce', 12]], metti: [[1, 7, 'o'], [3, 5, 'o'], [5, 7, 'o']] },
  // insegna: due casse in mezzo alla strada. Il pugno in corsa le apre senza rallentare
  { suolo: [[18, 10]], arredi: [['abete', 13]], metti: [[7, 8, '#'], [7, 9, '*']] },
  // combina: rovo, poi casse. Salto, colpo
  { suolo: [[27, 10]], arredi: [['ceppo', 14]], metti: [[6, 9, 'Q'], [19, 8, '#'], [19, 9, '*']] },
  // chiede: due vuoti con un'isola in mezzo. Salto, un respiro, salto. Poi il lume
  { suolo: [[7, null], [10, 9], [7, null], [17, 10]], arredi: [['abete', 38]], metti: [[2, 6, 'o'], [4, 6, 'o'], [19, 6, 'o'], [21, 6, 'o'], [28, 9, 'L']] },
  // scelta: la tavoletta sta alta sopra il vuoto, dove il salto è più alto. Chi parte presto la prende, chi parte tardi passa sotto
  { suolo: [[8, null], [16, 9]], arredi: [['quercia', 17]], metti: [[3, 3, 'A']], t: { '3,3': 'V' } },
  // combina: casse sull'orlo. Colpo, salto; l'ordine di prima si rovescia
  { suolo: [[17, 9], [7, null], [15, 10]], arredi: [['felce', 4]], metti: [[9, 7, '#'], [9, 8, '*'], [19, 6, 'o'], [21, 6, 'o']] },
  // respiro: il cervo corre e basta, davanti all'idolo che guarda indietro
  { suolo: [[20, 10]], arredi: [['idolo', 8], ['abete', 15]], metti: [[3, 9, 'L'], [11, 7, 'ooo']] },
  // chiede tutto: rovo, colpo, vuoto, rovo. La frase intera, una volta
  { suolo: [[30, 10], [7, null], [21, 9]], arredi: [['ceppo', 12], ['abete', 52]], metti: [[6, 9, 'Q'], [19, 8, '#'], [19, 9, '*'], [32, 6, 'o'], [34, 6, 'o'], [48, 8, 'Q']] },
  // riposo: la luce fra gli alberi
  { suolo: [[22, 10]], arredi: [['quercia', 10]], metti: [[18, 9, 'D']] });
const tempio = () => stanza({
  tipo: 'rovina', sfondo: 'fbosco', musica: 'gigante', capo: true, inizio: [3, 10], suolo: [[34, 10]], lastre: [[9, 3], [16, 3], [23, 3]], arredi: [['arco', 2.5], ['idolo', 13.5], ['idolo', 20.5], ['arco', 31]],
  cambi: [9, 16, 23].flatMap(x => [[x, 10, 'zzz'], [x, 11, '...'], [x, 12, '...']]),
});
// Il vulcano ha una legge sola: il vapore spinge. g = [colonna, riga, verso (u su, d a destra, s a sinistra), lunghezza, ritardo]. q = crosta che cede.
// Idea della stanza: il vapore solleva. Le terme abbandonate, ai piedi del monte.
const terme = () => fila({ tipo: 'terme', sfondo: 'fvulcano', musica: 'terme', inizio: [2, 10] },
  // insegna: la grata è sulla strada, contro un muro che non si salta. Si aspetta, soffia, si sale. Nient'altro attorno
  { suolo: [[13, 10], [8, 4]], arredi: [['statua', 4], ['colonna', 8], ['colonna2', 18]], metti: [[12, 7, 'o'], [12, 5, 'o'], [12, 3, 'o']], g: [[12, 10, 'u', 8, 0]] },
  // presenta: la salamandra, sola e in piano. Dall'alto si vede gonfiare le guance; la fiamma corre bassa e si salta, poi tocca a chi gioca
  { suolo: [[17, 10]], arredi: [['colonna', 3], ['colonna2', 14]], metti: [[11, 9, 'h']] },
  // chiede: la stessa grata, ma in mezzo alla vasca. Bisogna starci sopra al momento giusto, con l'acqua bollente attorno
  { suolo: [[3, 10], [9, null], [9, 4]], arredi: [['statua', 18]], metti: [[6, 9, '='], [10, 9, '=='], [11, 6, 'o'], [11, 3, 'o'], [14, 3, 'L']], g: [[11, 9, 'u', 7, 0]] },
  // riposo: la terrazza. La pietra dice che cosa cercare più avanti; qualcuno passa in fondo e non aspetta
  { suolo: [[13, 4]], arredi: [['vasca', 9]], metti: [[3, 3, 'Z']], s: { '3,3': 6 }, mago: 12 },
  // combina: il pipistrello dorme proprio dove si aspetta il vapore. Lo si sveglia da lontano e lo si batte, o si parte con lui addosso
  { suolo: [[14, 10], [9, 3]], arredi: [['colonna', 4]], metti: [[9, 4, 'V'], [13, 6, 'o'], [13, 3, 'o'], [19, 2, 'L']], g: [[13, 10, 'u', 9, .8]] },
  // scelta: si vede una tavoletta su un capitello troppo alto. La grata è più indietro della strada giusta: chi si ferma a guardare ci arriva
  { suolo: [[15, 9]], arredi: [['colonna2', 12]], metti: [[8, 2, '==='], [9, 1, 'A']], t: { '9,1': 'H' }, g: [[6, 9, 'u', 8, 0]] },
  // chiede tutto: due grate nella vasca grande, una soffia quando l'altra smette. Dalla cima della prima si passa alla seconda in volo
  { suolo: [[2, 9], [13, null], [16, 3]], arredi: [['bottega', 21]], metti: [[4, 9, '=='], [5, 5, 'o'], [7, 3, 'o'], [9, 9, '=='], [10, 5, 'o'], [14, 9, '='], [21, 2, 'C'], [29, 2, 'D']], g: [[5, 9, 'u', 7, 0], [10, 9, 'u', 8, 1.9]] });
// Idea della stanza: lo stesso vapore, di traverso. Prima ostacola, poi porta.
const gola = () => fila({ tipo: 'vulcano', fuoco: true, sfondo: 'fcratere', musica: 'vulcano', inizio: [2, 10] },
  // insegna: un leone soffia lungo il corridoio e respinge. Nessun pericolo: si capisce che bisogna andare quando tace
  { suolo: [[17, 10]], arredi: [['braciere', 3]], metti: [[15, 9, '3'], [8, 8, 'o'], [11, 8, 'o']], g: [[14, 10, 's', 9, 0]] },
  // insegna: la crosta trema e cade. Chi corre passa, chi si ferma no; le gocce dicono di correre
  { suolo: [[4, 10], [6, null], [5, 10]], metti: [[4, 10, 'qqqqqq'], [5, 9, 'o'], [7, 9, 'o'], [9, 9, 'o']] },
  // combina: il leone soffia sopra le croste. Ci si ferma sulla riva a contare, poi si va
  { suolo: [[4, 10], [8, null], [7, 10]], metti: [[4, 10, 'qqqqqqqq'], [14, 9, '3']], g: [[13, 10, 's', 11, 0]] },
  // riposo: una porta con la serratura a forma di sole, e la pietra di chi è passato prima. La chiave, chi l'ha, l'ha trovata altrove
  { suolo: [[16, 10]], arredi: [['braciere', 2], ['braciere', 14]], metti: [[4, 9, 'L'], [8, 9, 'X'], [12, 9, 'Z']], s: { '12,9': 7 } },
  // ribalta: adesso il leone è alle spalle e la lava è troppo larga. Quello che respingeva porta di là: si salta insieme al soffio
  { suolo: [[7, 10], [8, null], [5, 10]], metti: [[2, 9, '3'], [9, 6, 'o'], [11, 6, 'o'], [13, 7, 'o']], g: [[3, 10, 'd', 6, 0]] },
  // presenta e chiede: due salamandre sul ripiano, una guarda da una parte e una dall'altra
  { suolo: [[17, 10]], arredi: [['rocce', 15]], metti: [[2, 9, 'L'], [8, 9, 'h'], [13, 9, 'h']] },
  // combina: il volo di prima, con un lapillo che salta in mezzo. Prima lo si guarda, poi si sceglie il soffio
  { suolo: [[7, 10], [8, null], [4, 10]], metti: [[2, 9, '3'], [11, 11, 'P']], g: [[3, 10, 'd', 6, 0]] },
  // scelta e uscita: la grata delle terme porta alla tavoletta, sotto la volta; la strada tira dritto
  { suolo: [[19, 10]], arredi: [['braciere', 12]], metti: [[2, 9, 'L'], [8, 3, '==='], [9, 2, 'A'], [16, 9, 'D']], t: { '9,2': 'F' }, g: [[6, 10, 'u', 8, 0]] });
// Idea della stanza: tutto insieme, in salita, con la lava che viene su. Si legge dal basso.
const camino = () => fila({ h: 46, tipo: 'vulcano', fuoco: true, sale: 15, sfondo: 'fcratere', musica: 'camino', inizio: [6, 42] },
  { suolo: [[3, 0], [24, 42], [3, 0]],
    metti: [
      // la grata di sempre: si sale mentre sotto arriva la lava
      [21, 38, 'o'], [21, 35, 'o'], [3, 34, '33333333333333333'],
      // croste a gradini: non ci si ferma a pensare
      [6, 32, 'qq'], [9, 29, 'qq'], [12, 26, '33333333333'], [7, 31, 'o'], [10, 28, 'o'],
      // la tentazione: la tavoletta sta più in basso, verso la lava. Costa due salti e qualche secondo
      [24, 29, '333'], [25, 28, 'A'],
      // respiro: il lume, poi la grata
      [15, 25, 'L'], [21, 21, 'o'], [3, 18, '33333333333333333'],
      // il leone respinge verso la grata da cui si viene; si passa quando tace, saltandogli sopra
      [9, 17, '3'], [4, 13, 'o'],
      // croste in fila sul vuoto, e l'ultima grata
      [6, 10, '333333'], [12, 10, 'qqqqqq'], [18, 10, '333333333'], [14, 9, 'o'], [16, 9, 'o'], [22, 7, 'o'], [3, 4, '333333333333333333'], [12, 3, 'D']],
    t: { '25,28': 'B' }, via: [[21, 42], [17, 34], [7, 32], [10, 29], [21, 26], [17, 18], [4, 18], [8, 10], [22, 10], [18, 4]], g: [[21, 42, 'u', 9.5, 0], [21, 26, 'u', 9.5, 0], [10, 18, 'd', 9, .8], [4, 18, 'u', 9.5, 0], [22, 10, 'u', 7.5, 0]] });
// l'orlo del cratere, col sole basso: ogni cosa vera fa un'ombra lunga
const cratere = () => stanza({ tipo: 'vulcano', sfondo: 'ftramonto', musica: 'gigante', capo: 'strega', inizio: [3, 10], suolo: [[30, 10]], arredi: [['rocce', 1], ['bruciato', 27.5]] });
// dietro la porta col sole: si entra al buio, le lanterne si accendono al passaggio
const OFFICINA = () => stanza({ tipo: 'vulcano', buia: true, sfondo: 'fcratere', musica: null, inizio: [4, 9], suolo: [[3, 0], [24, 9], [3, 0]], tavolette: { '24,8': 'M' }, arredi: [['lanterna', 8], ['lanterna', 12], ['lanterna', 16], ['lanterna', 20]], metti: [[4, 8, 'y'], [21, 8, 'X'], [24, 8, 'A']] });
// in fondo al pozzo: si cammina sull'acqua, e nessuno spiega perché
const POZZO = () => stanza({
  tipo: 'strana', sfondo: 'fstrana', musica: null, inizio: [8, 7], suolo: [[5, 0], [25, 7], [5, 0]], stele: { '25,6': 5 }, arredi: [], metti: [[8, 6, 'y'], [21, 6, 'J'], [25, 6, 'Z'], [12, 6, 'Y']],
});
export const SOTTI = { bosco: POZZO, vulcano: OFFICINA };
export const TAPPE = [
  { id: 'costa', n: 'La costa del faro', s: 'Il sole scende un’ora prima. Si parte a piedi.', stanze: [costa, grotta, spiaggia], posto: [38, 205] },
  { id: 'baia', n: 'La baia del gigante', s: 'Di là dall’acqua si passa solo in barca.', stanze: [paese], mare: true, posto: [140, 165] },
  { id: 'bosco', n: 'Il bosco delle lastre', s: 'Il sentiero c’è. Chi l’ha fatto, no.', stanze: [margine, fitto, corsa, tempio], posto: [275, 172] },
  { id: 'vulcano', n: 'Il vulcano', s: 'Il monte respira. Chi impara il ritmo, sale.', stanze: [terme, gola, camino, cratere], posto: [180, 104] },
];
export const QUANTE = 15; // quante ne avrà il viaggio finito
