// Le carte: ogni lezione diventa una carta. [dote, fiato, forza, effetti, grado, figura, luogo] — i nomi stanno in testi.js
// Doti: v valore, a acume, g grazia, c cuore, t autorità.
import { CARTE_N, EFF_T } from './testi.js';
export const DOTI = {
  v: { n: 'Valore', f: 'broadsword', c: '#b23a2c', l: '#f0a890', d: 'Coraggio e decisione.' }, a: { n: 'Acume', f: 'all-seeing-eye', c: '#2f69a3', l: '#a5cdf0', d: 'Conti, prove, domande giuste.' },
  g: { n: 'Grazia', f: 'handheld-fan', c: '#8a4a9e', l: '#dcb2ea', d: 'Modi, parole, cerimonie.' }, c: { n: 'Cuore', f: 'hearts', c: '#2f8051', l: '#a4dcb6', d: 'Ascolto e cura.' }, t: { n: 'Autorità', f: 'crown', c: '#93690f', l: '#efcf7e', d: 'Legge, comando, parola data.' },
};
export const KD = Object.keys(DOTI);
const L = (m, o) => Object.fromEntries(Object.entries(o).map(([k, [s, c, v, e, r, f, l]]) => [k, { m, s, c, v, e, r, f, l, n: CARTE_N[k] }]));
export const CARTE = {
  ...L('base', { piedi: ['v', 1, 2, {}, 0, 'boots', 'colli'], perche: ['a', 1, 2, {}, 0, 'candle-light', 'stanza'], sorriso: ['g', 1, 2, {}, 0, 'daisy', 'colli'], abbraccio: ['c', 1, 2, {}, 0, 'hearts', 'stanza'], vocina: ['t', 1, 2, {}, 0, 'ringing-bell', 'sala'] }),
  ...L('falcaro', {
    guardia: ['v', 1, 3, { calma: 1 }, 1, 'sword-clash', 'sala'], avanti: ['v', 1, 3, { solo: 2 }, 1, 'wingfoot', 'colli'], sguardo: ['t', 1, 3, { teso: 2 }, 1, 'visored-helm', 'raggi'],
    affondo: ['v', 2, 8, {}, 2, 'piercing-sword', 'sala'], disciplina: ['t', 1, 3, { calma: 1 }, 2, 'surrounded-shield', 'sala'], raccolta: ['v', 1, 4, { pesca: 1 }, 2, 'rally-the-troops', 'colli'],
    parola: ['v', 1, 5, { ultima: 4 }, 3, 'barbute', 'raggi'], stendardo: ['v', 2, 6, { tutti: 1, una: 1 }, 3, 'flying-flag', 'colli'] }),
  ...L('oddone', {
    conto: ['a', 1, 2, { pesca: 1 }, 1, 'profit', 'stanza'], ragioni: ['a', 1, 3, { scopri: 1 }, 1, 'magnifying-glass', 'stanza'], razioni: ['c', 1, 3, { solo: 1 }, 1, 'sliced-bread', 'colli'],
    mosse: ['a', 1, 3, { prossima: 3 }, 2, 'chess-knight', 'stanza'], mappa: ['a', 1, 3, { doti: 2 }, 2, 'treasure-map', 'stanza'], granai: ['c', 1, 4, { tieni: 1 }, 2, 'barn', 'colli'],
    previsione: ['a', 2, 6, { tempo: 1, una: 1 }, 3, 'spyglass', 'raggi'], contofinale: ['a', 1, 5, { ultima: 2, pesca: 1 }, 3, 'scales', 'sala'] }),
  ...L('lavinia', {
    riverenza: ['g', 1, 3, { solo: 2 }, 1, 'ballerina-shoes', 'sala'], ventaglio: ['g', 0, 2, {}, 1, 'handheld-fan', 'raggi'], posto: ['t', 1, 3, { calma: 1 }, 1, 'stone-throne', 'sala'],
    danza: ['g', 1, 3, { umore: 1 }, 2, 'violin', 'sala'], etichetta: ['t', 1, 3, { dopo: ['g', 3] }, 2, 'scroll-quill', 'stanza'], guanto: ['g', 1, 4, { teso: 3 }, 2, 'gloves', 'raggi'],
    ballo: ['g', 2, 5, { tutti: 1, una: 1 }, 3, 'candle-holder', 'sala'], portamento: ['t', 1, 4, { sereno: 3 }, 3, 'queen-crown', 'raggi'] }),
  ...L('tobia', {
    ascolto: ['c', 1, 2, { scopri: 1, pesca: 1 }, 1, 'conversation', 'stanza'], mano: ['c', 1, 3, { teso: 2 }, 1, 'open-palm', 'stanza'], polso: ['a', 1, 3, { calma: 1 }, 1, 'heart-beats', 'stanza'],
    conforto: ['c', 1, 3, { calma: 3 }, 2, 'healing', 'stanza'], erbe: ['a', 1, 4, { dopo: ['c', 2] }, 2, 'herbs-bundle', 'bosco'], pazienza: ['c', 0, 2, { tieni: 1 }, 2, 'sands-of-time', 'stanza'],
    verita: ['c', 1, 5, { umore: 1 }, 3, 'sun', 'raggi'], ospedale: ['c', 2, 8, { calma: 3, una: 1 }, 3, 'medicines', 'sala'] }),
  ...L('aldara', {
    articolo: ['t', 1, 3, { dopo: ['a', 2] }, 1, 'rule-book', 'stanza'], prove: ['a', 1, 3, { teso: 2 }, 1, 'papers', 'sala'], silenzio: ['t', 1, 2, { zitto: 1 }, 1, 'silenced', 'sala'],
    precedente: ['a', 1, 3, { pesca: 1 }, 2, 'book-pile', 'stanza'], sigillo: ['t', 2, 7, {}, 2, 'ring', 'raggi'], misura: ['t', 1, 3, { doti: 2 }, 2, 'scales', 'sala'],
    sentenza: ['t', 2, 7, { ultima: 6 }, 3, 'gavel', 'raggi'], uguale: ['t', 1, 4, { jolly: 1 }, 3, 'secret-book', 'sala'] }),
  ...L('corrado', {
    saluto: ['g', 1, 3, { scopri: 1 }, 1, 'open-palm', 'acqua'], brindisi: ['g', 1, 2, { umore: 1 }, 1, 'jeweled-chalice', 'sala'], dono: ['c', 1, 3, { sereno: 2 }, 1, 'present', 'raggi'],
    lingua: ['g', 1, 4, { sereno: 2 }, 2, 'discussion', 'acqua'], concessione: ['c', 0, 4, { calma: -2 }, 2, 'scroll-unfurled', 'stanza'], missiva: ['g', 1, 3, { pesca: 1 }, 2, 'quill-ink', 'stanza'],
    patto: ['g', 2, 7, { sereno: 4 }, 3, 'shaking-hands', 'raggi'], ognuno: ['c', 1, 3, { tutti: 1 }, 3, 'three-friends', 'sala'] }),
  ...L('nerina', {
    orecchio: ['a', 0, 1, { scopri: 1 }, 1, 'key', 'stanza'], leggero: ['v', 1, 3, { pesca: 1, calma: -1 }, 1, 'footsteps', 'stanza'], bugia: ['a', 1, 3, { teso: 3 }, 1, 'domino-mask', 'raggi'],
    ombra: ['v', 1, 2, { zitto: 1 }, 2, 'hooded-assassin', 'sala'], segreto: ['a', 1, 7, { umore: -1 }, 2, 'envelope', 'stanza'], finta: ['v', 1, 3, { prossima: 3 }, 2, 'dodging', 'sala'],
    rete: ['a', 1, 3, { pesca: 2 }, 3, 'spider-alt', 'raggi'], nascosta: ['a', 1, 5, { tieni: 1, ultima: 2 }, 3, 'card-pick', 'stanza'] }),
  ...L('bosco', {
    sentiero: ['v', 1, 2, { pesca: 1 }, 1, 'pine-tree', 'bosco'], falo: ['c', 1, 3, { dopo: ['v', 2] }, 1, 'campfire', 'bosco'], mira: ['v', 1, 3, { prossima: 2 }, 1, 'bow-arrow', 'bosco'],
    pane: ['c', 1, 4, { calma: 1 }, 2, 'meal', 'colli'], aperto: ['v', 1, 4, { calma: 1 }, 2, 'night-sky', 'bosco'], nomi: ['c', 1, 3, { umore: 1 }, 2, 'talk', 'colli'],
    lupo: ['v', 1, 5, { teso: 4 }, 3, 'wolf-head', 'bosco'], terra: ['c', 2, 7, { doti: 2 }, 3, 'wheat', 'colli'] }),
  // esperienze: non le insegna nessun maestro
  ...L('vita', {
    x_contratta: ['a', 0, 2, {}, 2, 'two-coins', 'colli'], x_redini: ['v', 1, 4, { calma: 1 }, 2, 'horse-head', 'colli'], x_passaggi: ['a', 0, 2, { pesca: 1 }, 2, 'wooden-door', 'grotta'], x_tessa: ['c', 0, 2, { calma: 1 }, 2, 'cooking-pot', 'stanza'], x_leandro: ['v', 0, 2, { prossima: 1 }, 2, 'eagle-emblem', 'colli'],
    x_nonna: ['t', 1, 5, { calma: 1 }, 2, 'candle-light', 'sala'], x_duca: ['a', 1, 7, { umore: -1, pesca: 1 }, 2, 'chess-knight', 'raggi'], x_ysolde: ['g', 0, 2, { umore: 1 }, 2, 'ring', 'acqua'], x_ubaldo: ['t', 0, 2, { scopri: 1 }, 2, 'files', 'stanza'], x_fiamma: ['a', 0, 1, { fiato: 1 }, 2, 'open-treasure-chest', 'stanza'],
    x_anselmo: ['c', 1, 4, { jolly: 1 }, 2, 'church', 'raggi'], x_popolo: ['c', 1, 5, { ultima: 3 }, 2, 'shouting', 'colli'], x_mare: ['v', 1, 4, { pesca: 1 }, 2, 'sailboat', 'acqua'], x_ballo: ['g', 0, 2, {}, 2, 'drama-masks', 'sala'], x_seggio: ['t', 1, 4, { zitto: 1 }, 2, 'gavel', 'sala'] }),
  // pesi: carte che si vorrebbero non avere
  ...L('peso', { capriccio: ['', 1, 1, {}, 0, 'cracked-glass', 'raggi'], paura: ['', 1, 0, { teme: 2, una: 1 }, 0, 'spectre', 'grotta'], rancore: ['t', 1, 4, { umore: -2 }, 0, 'flame', 'grotta'] }),
};
export const BASE = ['piedi', 'piedi', 'perche', 'perche', 'sorriso', 'sorriso', 'abbraccio', 'abbraccio', 'vocina', 'vocina'];
// una carta perfezionata vale 2 in più (1 se non costa fiato)
export const forza = c => CARTE[c[0]].v + (c[1] ? CARTE[c[0]].c ? 2 : 1 : 0);
// ogni effetto: figura e numero breve; la frase sta in testi.js (con <n> al posto del numero)
const pm = n => (n > 0 ? '+' : '−') + Math.abs(n);
export const EFFETTI = {
  calma: n => ['meditation', pm(n)], pesca: n => ['card-draw', n], umore: n => [n > 0 ? 'heart-plus' : 'enrage', pm(n)], scopri: () => ['magnifying-glass', ''], dopo: ([s, n]) => [DOTI[s].f, '+' + n], tutti: () => ['three-friends', ''], fiato: n => ['steam', '+' + n], zitto: () => ['silenced', ''], doti: n => ['perspective-dice-six', '+' + n],
  sereno: n => ['heart-plus', '+' + n], teso: n => ['cracked-shield', '+' + n], tieni: () => ['hand', ''], una: () => ['card-burn', ''], tempo: n => ['sands-of-time', '+' + n], jolly: () => ['shamrock', ''], solo: n => ['wingfoot', '+' + n], ultima: n => ['sun', '+' + n], prossima: n => ['card-pick', '+' + n], teme: n => ['meditation', '−' + n],
};
export const frasi = c => Object.entries(CARTE[c[0]].e).map(([k, v]) => k === 'dopo' ? EFF_T.dopo[v[0]].replace('<n>', v[1]) : EFF_T[k === 'calma' && v < 0 ? 'calma_' : k === 'umore' && v < 0 ? 'umore_' : k === 'pesca' && v === 1 ? 'pesca1' : k].replace('<n>', Math.abs(v)));
