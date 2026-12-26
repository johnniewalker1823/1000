// Le arie: un valzer lento in la minore per il castello, una polca zoppa per il paese, un corale per la soglia della chiesa. Sono nostre; ogni luogo le veste a modo suo.
import { spartito as P } from '../../js/avventura.js';
const VAL = P('la4:2 si4 | do5:2 mi5 | re5:1.5 do5:.5 si4 | do5:2 la4 | fa4:2 la4 | sol#4:1.5 la4:.5 si4 | la4:3 | -:3 | do5:2 re5 | mi5:2 la5 | sol5:1.5 fa5:.5 mi5 | fa5:2 re5 | si4:2 re5 | do5:1.5 si4:.5 sol#4 | la4:3 | -:3');
const VALA = ['LAm', 'LAm', 'MI', 'LAm', 'REm', 'MI', 'LAm', 'LAm', 'DO', 'LAm', 'DO', 'REm', 'SIm', 'MI', 'LAm', 'LAm'];
const POL = P('re4:.5 mi4:.5 fa4 la4 | sol4:.5 fa4:.5 mi4 do4 | re4:.5 mi4:.5 fa4 re4 | mi4:1.5 do#4:.5 la3 | sib4:.5 la4:.5 sol4 sib4 | la4:.5 sol4:.5 fa4 la4 | sol4:.5 mi4:.5 do#4 mi4 | re4:2 -');
const POLA = ['REm', 'DO', 'REm', 'LA', 'SOLm', 'REm', 'LA', 'REm'];
const COR = P('mi4:2 re4:2 | do4:2 si3:2 | la3:2 si3:1 do4:1 | si3:4 | do4:2 re4:2 | mi4:2 fa4:1 mi4:1 | re4:2 si3:2 | la3:4');
const CORA = ['LAm', 'MI', 'LAm', 'MI', 'DO', 'REm', 'MI', 'LAm'];
const F = { LAm: [45, 57, 60, 64], MI: [40, 56, 59, 64], REm: [38, 57, 62, 65], DO: [36, 55, 60, 64], SIm: [47, 53, 59, 62], LA: [45, 57, 61, 64], SOLm: [43, 58, 62, 67] };
const v = (inst, note, o = {}) => ({ inst, note, ...o }), basso = (A, b) => A.map(k => [F[k][0], b]), zum = A => A.flatMap(k => [[0, 1], [F[k].slice(1), 1], [F[k].slice(1), 1]]), lunghi = (A, b) => A.map(k => [F[k].slice(1), b]), arpa = A => A.flatMap(k => [1, 2, 3, 2, 3, 2].map(i => [F[k][i], .5])), goccia = A => A.flatMap(k => [[F[k][3] + 12, 1], [0, 2]]), riposo = (m, b) => [...m, [0, b]];
export const musica = {
  studio: { bpm: 84, vol: .4, voci: [v('piano', VAL, { v: .4 }), v('piano', basso(VALA, 3), { v: .3 }), v('piano', zum(VALA), { v: .14 })] },
  sala: { bpm: 92, vol: .4, voci: [v('archi', VAL, { v: .36 }), v('archi', zum(VALA), { v: .13, corto: .4 }), v('basso', basso(VALA, 3), { v: .36, corto: .4 })] },
  cucina: { bpm: 100, vol: .38, voci: [v('melodica', riposo(VAL, 24), { v: .32 }), v('pluck', zum(VALA), { v: .18, corto: .3 }), v('basso', basso(VALA, 3), { v: .34, corto: .3 })] },
  cripta: { bpm: 60, vol: .36, voci: [v('campane', goccia(VALA), { v: .16 }), v('archi', lunghi(VALA, 3), { v: .22, su: -12 })] },
  bosco: { bpm: 72, vol: .36, voci: [v('flauto', riposo(VAL, 24), { v: .32 }), v('pluck', arpa(VALA), { v: .16 })] },
  ponte: { bpm: 76, vol: .36, voci: [v('pluck', arpa(VALA), { v: .24 }), v('basso', basso(VALA, 3), { v: .26, corto: .6 })] },
  mulino: { bpm: 72, vol: .36, voci: [v('pluck', riposo(VAL, 24), { v: .32, su: -12 }), v('legno', [[60, 1], [0, 1], [0, 1]], { v: .1 })] },
  piazza: { bpm: 126, vol: .36, voci: [v('pluck', riposo(POL, 24), { v: .36 }), v('basso', basso(POLA, 3), { v: .36, corto: .3 }), v('legno', [[0, 1], [60, 1], [60, 1]], { v: .1 })] },
  locanda: { bpm: 138, vol: .38, voci: [v('melodica', POL, { v: .38 }), v('melodica', zum(POLA), { v: .14, corto: .35 }), v('basso', basso(POLA, 3), { v: .44, corto: .3 })] },
  uffici: { bpm: 112, vol: .36, voci: [v('marimba', riposo(POL, 24), { v: .32 }), v('pluck', zum(POLA), { v: .14, corto: .3 }), v('basso', basso(POLA, 3), { v: .3, corto: .3 })] },
  chiesa: { bpm: 66, vol: .38, voci: [v('organ', COR, { v: .22 }), v('organ', lunghi(CORA, 4), { v: .1 }), v('basso', basso(CORA, 4), { v: .22 })] },
  cantiere: { bpm: 80, vol: .36, voci: [v('corno', riposo(COR, 32), { v: .28, su: -12 }), v('basso', basso(CORA, 4), { v: .32, corto: .3 }), v('legno', [[60, 1], [0, 1], [60, .5], [60, .5], [0, 1]], { v: .1 })] },
  festa: { bpm: 120, vol: .36, voci: [v('corno', POL, { v: .3 }), v('basso', basso(POLA, 3), { v: .4, corto: .3 }), v('tamburo', [[48, 1], [0, 1], [48, 1]], { v: .14 }), v('melodica', zum(POLA), { v: .12, corto: .35 })] },
};
const DOVE = { farmacia: 'uffici', ambulatorio: 'uffici', giornale: 'uffici', stazione: 'uffici', mulino_dentro: 'mulino', galleria: null };
export const colonna = (id, st) => id === 'stazione' && st.s.atto === 12 ? 'festa' : id === 'piazza' && st.s.atto === 12 ? 'ponte' : id in DOVE ? DOVE[id] : id;
const dentro = (...o) => ({ ogni: o });
export const ambiente = (id, st) => ({ studio: dentro(['pendola', 1, 1.02]), sala: { continui: { fuoco: [.03, 400] } }, cucina: { continui: { fuoco: [.05, 700] } }, cripta: dentro(['goccia', 3, 8]), bosco: { continui: { vento: [.05, 300] }, ogni: [['lupo', 14, 32]] }, ponte: { continui: { acqua: [.09, 520] } }, mulino: { continui: { acqua: [.07, 700] }, ogni: [['ruota', 2.4, 2.8]] }, mulino_dentro: dentro(['ruota', 3, 3.4]), piazza: { continui: { vento: [.03, 260] }, ogni: [['cane', 14, 34]] }, locanda: { continui: { folla: [.035, 520] }, ogni: [['bicchiere', 4, 11]] }, chiesa: { continui: { vento: [.03, 240] } }, cantiere: { continui: { vento: [.05, 320] }, ogni: [['ferro', 6, 15]] }, galleria: { continui: { vento: [.03, 160] }, ogni: [['goccia', 2, 6]] }, stazione: st.s.atto === 12 ? { continui: { folla: [.05, 600] } } : dentro(['tasto', 4, 10]) })[id] || {};
export const suoni = {
  preso: s => { s('pluck', 69, 0, .2, .45); s('pluck', 76, .1, .3, .45); }, passo: (s, r) => r('passo', .35), pendola: s => s('click', 74, 0, .02, .03), goccia: s => s('click', 84, 0, .03, .05), lupo: s => { s('flauto', 62, 0, .3, .03); s('flauto', 65, .28, .9, .035); }, ruota: s => s('legno', 43, 0, .1, .06), cane: s => { s('melodica', 46, 0, .06, .05); s('melodica', 46, .2, .06, .05); }, bicchiere: (s, r) => r('vetro', .03, .5), ferro: (s, r) => r('ferro', .06, .7), tasto: s => [0, .12, .2, .4, .46, .62].forEach(x => s('click', 90, x, .02, .05)), porta: (s, r) => r('porta', .4), campana: s => { s('campane', 57, 0, 1.6, .5); s('campane', 69, 0, .8, .15); }, treno: (s, r) => { r('spruzzo', .3, .5); s('organ', 74, 0, .7, .14); s('organ', 77, 0, .7, .12); }, ora: s => s('campane', 62, 0, 1.2, .22),
};
