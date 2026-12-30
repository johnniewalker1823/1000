// Le stanze delle tappe. Il suolo si descrive a tratti [colonne, riga del suolo] (null = acqua), le cose con [colonna, riga, scritta]: ogni lettera è una casella.
// Caselle: e erba, t terra, s sabbia, g grotta, m muschio, p pietra, M molo pieno, = molo che si attraversa da sotto, * cassa con la stella, # cassa, x pietra crepata, w acqua
// Cose: o goccia, O boccetta, H cuore, A tavoletta, K baule, L lume, Z stele, C bottega, D uscita, F fine; G granchio, N paguro, B gabbiano, P pesce, V pipistrello, U lumaca, I riccio, R botti che rotolano
const PELLE = { prato: ['e', 't'], spiaggia: ['s', 'S'], grotta: ['m', 'g'], molo: ['M', '.'] };
export function stanza({ h = 13, tipo = 'prato', suolo, metti = [], cambi = [], ...resto }) {
  const w = suolo.reduce((a, s) => a + s[0], 0), G = Array.from({ length: h }, () => Array(w).fill('.')), E = [], cima = suolo.flatMap(([n, su]) => Array(n).fill(su ?? h - 2)); let x = 0;
  for (const [n, su, giu, pelle] of suolo) { const [a, b] = PELLE[pelle || tipo]; for (let i = 0; i < n; i++, x++) { if (giu != null) for (let y = 0; y < giu; y++) G[y][x] = 'g'; if (su == null) { G[h - 2][x] = 'w'; G[h - 1][x] = 'W'; } else for (let y = su; y < h; y++) { const q = y === su ? a : b; G[y][x] = q === '.' ? y >= h - 2 ? y === h - 2 ? 'w' : 'W' : '.' : q; } } }
  for (const [cx, cy, s, n = 1] of [...cambi, ...metti]) for (let r = 0; r < n; r++) [...s].forEach((c, i) => { const X = cx + i, Y = cy + r; if (c === ' ') return; if ('.etTsSgmpM=*#xw'.includes(c)) G[Y][X] = c; else E.push({ k: c, x: X * 16 + 8, y: Y * 16 + 16, id: X + ',' + Y }); });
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
  metti: [[8, 9, 'G'], [12, 6, 'ooo'], [16, 11, 'P'], [21, 6, '***'], [23, 9, 'N'], [26, 9, 'I'], [30, 9, 'I'], [31, 2, 'B'], [35, 7, 'o'], [35, 11, 'P'], [41, 9, 'I'], [44, 9, 'F']],
});
const paese = () => stanza({
  tipo: 'molo', sfondo: 'ftramonto', musica: 'paese', inizio: [2, 10], tavolette: { '45,2': 'C', '69,4': 'P' }, stele: { '62,9': 3 }, dentro: { '32,5': 'H' }, bauli: { '46,2': 15 },
  suolo: [[18, 10], [4, null], [20, 10], [3, null], [12, 9], [4, null], [15, 10], [4, null], [16, 10]],
  arredi: [['casa', 4], ['reti', 12], ['casa', 25], ['bottega', 33], ['casa', 50.8], ['reti', 56], ['casa', 70.5], ['reti', 85.5]],
  metti: [[8, 7, 'oo'], [14, 9, 'G'], [19, 8, '=='], [19, 6, 'oo'], [24, 6, '**'], [27, 9, 'G'], [31, 5, '***'], [33, 9, 'C'], [38, 9, 'R'], [36, 2, 'B'], [40, 6, '=='], [43, 4, '===='], [45, 2, 'A'], [46, 2, 'K'],
    [43, 11, 'P'], [48, 8, 'L'], [54, 8, 'I'], [55, 5, 'ooo'], [58, 8, '='], [59, 11, 'P'], [62, 9, 'Z'], [66, 6, '==='], [69, 4, 'A'], [68, 5, '==='], [74, 9, 'I'], [70, 2, 'B'], [76, 7, '=='], [76, 5, 'oo'], [78, 11, 'P'], [82, 9, 'I'], [84, 6, '***'], [86, 9, 'N'], [89, 9, 'I'], [93, 9, 'D']],
});
export const TAPPE = [
  { id: 'costa', n: 'La costa del faro', s: 'Il sole scende un’ora prima. Si parte a piedi.', stanze: [costa, grotta, spiaggia], posto: [38, 205] },
  { id: 'baia', n: 'La baia del gigante', s: 'Di là dall’acqua si passa solo in barca.', stanze: [paese], mare: true, posto: [140, 165] },
];
export const QUANTE = 15; // quante ne avrà il viaggio finito
