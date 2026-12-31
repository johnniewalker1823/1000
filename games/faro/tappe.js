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
const costa = () => stanza({
  sfondo: 'fmare', musica: 'costa', inizio: [6, 10], tavolette: { '40,2': 'A', '75,9': 'N' }, stele: { '15,9': 0 }, dentro: { '34,6': 'H', '100,6': 'O' },
  suolo: [[20, 10], [3, null], [14, 10], [8, 8], [4, null], [11, 9], [7, null], [17, 10], [3, null], [10, 7], [8, 10], [6, null], [19, 9]],
  arredi: [['faro', 2.5], ['cespuglio', 11], ['pino', 18], ['bottega', 30], ['cespuglio', 35.5], ['pino', 43], ['sassi', 50], ['pino', 56.5], ['relitto', 69], ['pino', 80], ['pino', 88], ['cespuglio', 94], ['sassi', 98], ['pino', 113], ['cespuglio', 117], ['sassi', 127]],
  metti: [[15, 9, 'Z'], [10, 9, 'o o'], [18, 6, 'oo'], [20, 5, 'o'], [24, 6, '***'], [25, 9, 'G'], [30, 9, 'C'], [34, 6, '*'], [36, 5, 'oo'],
    [38, 4, '===='], [40, 2, 'A'], [41, 7, 'G'], [44, 4, 'o o o'], [46, 11, 'P'], [51, 5, '**'], [54, 8, 'N'], [57, 2, 'B'],
    [61, 8, '=='], [61, 6, 'oo'], [65, 7, '=='], [65, 5, 'oo'], [63, 11, 'P'], [68, 9, 'L'], [71, 9, 'G'], [73, 7, '#   #'], [73, 8, '#   #'], [73, 9, '# A #'], [73, 6, '#####'], [79, 9, 'G'],
    [84, 8, '=='], [84, 6, 'oo'], [88, 6, 'G'], [90, 3, '***'], [90, 2, 'ooo'], [94, 1, 'B'], [98, 9, 'I'], [100, 6, '**'], [102, 9, 'N'],
    [105, 8, '=='], [108, 7, '='], [108, 5, 'O'], [106, 11, 'P'], [112, 8, 'G'], [115, 5, '***'], [119, 8, 'I'], [124, 8, 'D']],
});
const grotta = () => stanza({
  h: 26, tipo: 'grotta', sfondo: 'fgrotta', musica: 'grotta', inizio: [2, 10], tavolette: { '31,22': 'T', '71,16': 'R' }, stele: { '34,22': 2, '87,22': 1 }, bauli: { '32,22': 25 }, dentro: { '52,20': 'H' },
  suolo: [[14, 10, 3], [3, null, 3], [16, 10, 3], [6, 8, 2], [6, 23, 2], [16, 23, 14], [3, null, 14], [11, 21, 13], [6, null, 14], [13, 23, 14], [6, 23, 2], [10, 10, 3]],
  // la stanza segreta, a sinistra in fondo al pozzo
  cambi: [[30, 20, '........', 3], [38, 20, 'g'], [38, 21, 'x', 2], [30, 23, 'mmmmmmmm']],
  metti: [[8, 9, 'U'], [15, 7, 'o'], [19, 3, 'V'], [22, 9, 'I'], [24, 6, 'ooo'], [27, 3, 'V'], [30, 9, 'U'], [36, 5, 'o'],
    [40, 13, '=='], [40, 11, 'oo'], [43, 17, '=='], [43, 15, 'oo'], [34, 22, 'Z'], [32, 22, 'K'], [31, 22, 'A'], [41, 22, 'L'],
    [47, 14, 'V'], [49, 22, 'U'], [51, 20, '***'], [55, 22, 'I'], [57, 14, 'V'], [62, 19, 'o'], [65, 20, 'U'], [68, 18, '==='], [71, 16, 'A'], [70, 17, '=='], [72, 20, 'U'],
    [77, 20, '=='], [77, 18, 'oo'], [83, 14, 'V'], [87, 22, 'Z'], [90, 22, 'U'], [93, 22, 'L'],
    [97, 20, '=='], [94, 17, '=='], [97, 14, '=='], [94, 11, '=='], [94, 15, 'oo'], [97, 12, 'oo'], [94, 9, 'oo'], [101, 3, 'V'], [106, 9, 'D']],
});
const spiaggia = () => stanza({
  tipo: 'spiaggia', sfondo: 'fmare', musica: 'costa', inizio: [2, 10],
  suolo: [[16, 10], [3, null], [14, 10], [5, null], [10, 10]], arredi: [['sassi', 5], ['relitto', 11], ['reti', 27], ['casa', 41]],
  metti: [[8, 9, 'G'], [12, 6, 'ooo'], [16, 11, 'P'], [21, 6, '***'], [23, 9, 'N'], [26, 9, 'I'], [31, 9, 'I'], [31, 2, 'B'], [35, 7, 'o'], [35, 11, 'P'], [41, 9, 'I'], [44, 9, 'F']],
});
const paese = () => stanza({
  tipo: 'molo', sfondo: 'ftramonto', musica: 'paese', inizio: [2, 10], tavolette: { '45,2': 'C', '69,4': 'P' }, stele: { '62,9': 3 }, dentro: { '32,6': 'H' }, bauli: { '46,2': 15 },
  suolo: [[18, 10], [4, null], [20, 10], [3, null], [12, 9], [4, null], [15, 10], [4, null], [16, 10]],
  arredi: [['casa', 4], ['reti', 12], ['casa', 25], ['bottega', 33], ['casa', 50.8], ['reti', 56], ['casa', 70.5], ['reti', 85.5]],
  metti: [[8, 7, 'oo'], [14, 9, 'G'], [19, 8, '=='], [19, 6, 'oo'], [24, 6, '**'], [27, 9, 'G'], [31, 6, '***'], [33, 9, 'C'], [38, 9, 'R'], [36, 2, 'B'], [40, 6, '=='], [43, 4, '===='], [45, 2, 'A'], [46, 2, 'K'],
    [43, 11, 'P'], [48, 8, 'L'], [54, 8, 'I'], [55, 5, 'ooo'], [58, 8, '='], [59, 11, 'P'], [62, 9, 'Z'], [66, 7, '==='], [69, 4, 'A'], [69, 5, '==='], [74, 9, 'I'], [70, 2, 'B'], [76, 7, '=='], [76, 5, 'oo'], [78, 11, 'P'], [82, 9, 'I'], [84, 6, '***'], [86, 9, 'N'], [89, 9, 'I'], [93, 9, 'D']],
});
// Una stanza si disegna per scene, una dopo l'altra. Ogni scena ha un perché, scritto accanto: insegna, chiede, combina, premia o fa riposare. Ciò che non ha un perché non ci va.
// Le colonne partono da zero in ogni scena; t, s, d sono tavolette, stele e contenuto delle casse, con la colonna della scena.
const fila = (testa, ...S) => {
  let x = 0; const o = { ...testa, via: S[0].via, suolo: [], arredi: [], metti: [], tavolette: {}, stele: {}, bauli: {}, dentro: {}, getti: [] }, sposta = (a, b) => { for (const k in b || {}) { const [c, r] = k.split(',').map(Number); a[c + x + ',' + r] = b[k]; } };
  for (const c of S) { o.suolo.push(...c.suolo); for (const [n, q] of c.arredi || []) o.arredi.push([n, q + x]); for (const [q, ...r] of c.metti || []) o.metti.push([q + x, ...r]); for (const [q, ...r] of c.g || []) o.getti.push([q + x, ...r]); sposta(o.tavolette, c.t); sposta(o.stele, c.s); sposta(o.bauli, c.b); sposta(o.dentro, c.d); if (c.mago) o.mago = [c.mago + x, 9]; x += c.suolo.reduce((a, q) => a + q[0], 0); }
  return stanza(o);
};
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
const corsa = () => stanza({
  tipo: 'bosco', sfondo: 'fbosco', musica: 'corsa', monta: true, buio: true, inizio: [6, 10], tavolette: { '172,4': 'V' },
  suolo: [[22, 10], [6, null], [18, 10], [7, null], [14, 9], [7, null], [22, 10], [8, null], [16, 8], [7, null], [20, 10], [8, null], [14, 9], [7, null], [10, 10], [6, null], [10, 8], [8, null], [26, 10]],
  arredi: [['quercia', 5], ['abete', 18], ['felce', 31], ['abete', 42], ['quercia', 60], ['ceppo', 76], ['abete', 87], ['quercia', 112], ['abete', 130], ['idolo', 144], ['quercia', 162], ['felce', 183], ['abete', 196], ['quercia', 220], ['abete', 228]],
  metti: [[14, 9, 'Q'], [24, 6, 'ooo'], [34, 8, '#'], [34, 9, '#'], [40, 9, 'Q'], [48, 5, 'ooo'], [57, 8, 'Q'], [62, 7, '#'], [62, 8, '#'], [69, 5, 'ooo'], [79, 9, 'L'], [84, 9, 'Q'], [90, 8, '#'], [90, 9, '#'], [98, 4, 'oooo'], [109, 7, 'Q'], [115, 7, 'Q'], [122, 4, 'ooo'], [131, 9, 'L'], [136, 9, 'Q'], [141, 8, '#'], [141, 9, '#'], [149, 4, 'oooo'], [160, 8, 'Q'], [172, 4, 'A'], [180, 9, 'Q'], [188, 5, 'oo'], [197, 6, '#'], [197, 7, '#'], [204, 3, 'oooo'], [216, 9, 'Q'], [222, 9, 'Q'], [230, 9, 'D']],
});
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
