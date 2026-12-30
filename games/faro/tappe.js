// Le stanze delle tappe. Il suolo si descrive a tratti [colonne, riga del suolo] (null = acqua), le cose con [colonna, riga, scritta]: ogni lettera è una casella.
// Caselle: e erba, t terra, s sabbia, g grotta, m muschio, p pietra, M molo pieno, = molo che si attraversa da sotto, * cassa con la stella, # cassa, x pietra crepata, w acqua
// k bosco, j terra scura, l lastra, r rovina, z lastra sottile (cede sotto un gran peso), _ si cammina ma non si vede
// Nel bosco: c cinghiale, a ragno, f fuoco fatuo, Q rovo, b fungo che fa rimbalzare, y pozzo, J chiave; G, V e i rami hanno un altro aspetto
// Cose: o goccia, O boccetta, H cuore, A tavoletta, K baule, L lume, Z stele, C bottega, D uscita, F fine; G granchio, N paguro, B gabbiano, P pesce, V pipistrello, U lumaca, I riccio, R botti che rotolano
const PELLE = { prato: ['e', 't'], spiaggia: ['s', 'S'], grotta: ['m', 'g'], molo: ['M', '.'], bosco: ['k', 'j'], rovina: ['l', 'r'], strana: ['_', '_'] };
export function stanza({ h = 13, tipo = 'prato', suolo, metti = [], cambi = [], ...resto }) {
  const w = suolo.reduce((a, s) => a + s[0], 0), G = Array.from({ length: h }, () => Array(w).fill('.')), E = [], cima = suolo.flatMap(([n, su]) => Array(n).fill(su ?? h - 2)); let x = 0;
  for (const [n, su, giu, pelle] of suolo) { const [a, b] = PELLE[pelle || tipo]; for (let i = 0; i < n; i++, x++) { if (giu != null) for (let y = 0; y < giu; y++) G[y][x] = 'g'; if (su == null) { G[h - 2][x] = 'w'; G[h - 1][x] = 'W'; } else for (let y = su; y < h; y++) { const q = y === su ? a : b; G[y][x] = q === '.' ? y >= h - 2 ? y === h - 2 ? 'w' : 'W' : '.' : q; } } }
  for (const [cx, cy, s, n = 1] of [...cambi, ...metti]) for (let r = 0; r < n; r++) [...s].forEach((c, i) => { const X = cx + i, Y = cy + r; if (c === ' ') return; if ('.etTsSgmpM=*#xwkjlrz_'.includes(c)) G[Y][X] = c; else E.push({ k: c, x: X * 16 + 8, y: Y * 16 + 16, id: X + ',' + Y }); });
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
  tipo: 'molo', sfondo: 'ftramonto', musica: 'paese', inizio: [2, 10], tavolette: { '45,2': 'C', '69,4': 'P' }, stele: { '62,9': 3 }, dentro: { '32,5': 'H' }, bauli: { '46,2': 15 },
  suolo: [[18, 10], [4, null], [20, 10], [3, null], [12, 9], [4, null], [15, 10], [4, null], [16, 10]],
  arredi: [['casa', 4], ['reti', 12], ['casa', 25], ['bottega', 33], ['casa', 50.8], ['reti', 56], ['casa', 70.5], ['reti', 85.5]],
  metti: [[8, 7, 'oo'], [14, 9, 'G'], [19, 8, '=='], [19, 6, 'oo'], [24, 6, '**'], [27, 9, 'G'], [31, 5, '***'], [33, 9, 'C'], [38, 9, 'R'], [36, 2, 'B'], [40, 6, '=='], [43, 4, '===='], [45, 2, 'A'], [46, 2, 'K'],
    [43, 11, 'P'], [48, 8, 'L'], [54, 8, 'I'], [55, 5, 'ooo'], [58, 8, '='], [59, 11, 'P'], [62, 9, 'Z'], [66, 6, '==='], [69, 4, 'A'], [68, 5, '==='], [74, 9, 'I'], [70, 2, 'B'], [76, 7, '=='], [76, 5, 'oo'], [78, 11, 'P'], [82, 9, 'I'], [84, 6, '***'], [86, 9, 'N'], [89, 9, 'I'], [93, 9, 'D']],
});
const margine = () => stanza({
  tipo: 'bosco', sfondo: 'fbosco', musica: 'bosco', inizio: [2, 10], tavolette: { '32,2': 'I', '103,1': 'D' }, stele: {}, dentro: { '98,6': 'H' }, mago: [78, 9],
  suolo: [[16, 10], [4, null], [12, 10], [9, 8], [5, null], [14, 10], [6, null], [8, 9], [10, 10], [5, null], [26, 10]],
  arredi: [['quercia', 6], ['abete', 13], ['felce', 21.5], ['abete', 25], ['quercia', 36], ['ceppo', 55], ['abete', 58], ['idolo', 76], ['abete', 81], ['bottega', 91], ['quercia', 98], ['felce', 105]],
  metti: [[9, 9, 'G'], [12, 6, '***'], [17, 7, 'oo'], [23, 9, 'c'], [28, 9, 'b'], [30, 3, '===='], [32, 2, 'A'], [31, 5, 'oo'], [36, 7, 'Q'], [43, 6, 'a'], [42, 8, '=='], [50, 9, 'y'], [54, 9, 'G'], [57, 6, '**'], [62, 8, '=='], [62, 6, 'oo'], [64, 5, 'f'],
    [69, 8, 'L'], [78, 9, 'Q'], [79, 5, '==='], [80, 4, 'V'], [86, 7, '=='], [86, 4, 'f'], [91, 9, 'C'], [96, 9, 'c'], [97, 6, '*#*'], [101, 9, 'b'], [101, 2, '===='], [103, 1, 'A'], [102, 4, 'oo'], [107, 9, 'Q'], [112, 9, 'D']],
});
const fitto = () => stanza({
  h: 26, tipo: 'bosco', sfondo: 'fbosco', musica: 'bosco', inizio: [2, 23], tavolette: { '10,10': 'G', '67,1': 'U' }, stele: { '47,17': 4 }, bauli: { '12,10': 20 }, dentro: { '71,5': 'O' }, mago: [54, 6],
  suolo: [[26, 23], [5, null], [13, 23], [8, 18], [8, 13], [25, 9]],
  arredi: [['quercia', 5], ['abete', 11], ['quercia', 18], ['felce', 24], ['abete', 33], ['quercia', 39], ['idolo', 50], ['abete', 54], ['ceppo', 63], ['quercia', 73], ['felce', 79]],
  metti: [[8, 22, 'G'], [12, 22, 'Q'], [14, 20, '==='], [18, 17, '==='], [19, 16, 'V'], [14, 14, '==='], [9, 11, '====='], [10, 10, 'A'], [12, 10, 'K'], [15, 18, 'o'], [19, 14, 'o'], [15, 12, 'o'], [22, 22, 'c'], [28, 21, '='], [28, 17, 'a'],
    [34, 22, 'L'], [38, 22, 'c'], [41, 22, 'b'], [42, 16, 'oo'], [47, 17, 'Z'], [50, 17, 'b'], [51, 11, 'oo'], [54, 12, 'Q'], [57, 11, '=='], [57, 8, 'f'], [62, 8, 'L'], [64, 8, 'b'], [65, 2, '===='], [67, 1, 'A'], [70, 5, '***'], [69, 8, 'c'], [75, 8, 'Q'], [77, 4, 'f'], [81, 8, 'D']],
});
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
// in fondo al pozzo: si cammina sull'acqua, e nessuno spiega perché
export const SOTTO = () => stanza({
  tipo: 'strana', sfondo: 'fstrana', musica: null, inizio: [8, 7], suolo: [[5, 0], [25, 7], [5, 0]], stele: { '25,6': 5 }, arredi: [], metti: [[8, 6, 'y'], [21, 6, 'J'], [25, 6, 'Z'], [12, 6, 'Y']],
});
export const TAPPE = [
  { id: 'costa', n: 'La costa del faro', s: 'Il sole scende un’ora prima. Si parte a piedi.', stanze: [costa, grotta, spiaggia], posto: [38, 205] },
  { id: 'baia', n: 'La baia del gigante', s: 'Di là dall’acqua si passa solo in barca.', stanze: [paese], mare: true, posto: [140, 165] },
  { id: 'bosco', n: 'Il bosco delle lastre', s: 'Il sentiero c’è. Chi l’ha fatto, no.', stanze: [margine, fitto, corsa, tempio], posto: [275, 172] },
];
export const QUANTE = 15; // quante ne avrà il viaggio finito
