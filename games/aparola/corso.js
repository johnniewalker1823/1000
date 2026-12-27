// Il percorso: le figure del ritmo, i sessanta livelli, gli esercizi composti al momento. Nessuna pagina: si prova con node.
import { leggi, figureDi, TUTTE, prepara } from './metro.js';
const { min, max, round, floor } = Math, clamp = (v, a, b) => max(a, min(b, v));
// una figura = un modo di dividere il battito. celle: come si scrive un battito
export const FIGURE = {
  quarti: { n: 'Quarti', celle: ['ta'], es: '|ta |ta |ta |ta', bpm: 72, b: 'marcia', p: ['Il battito è il passo di chi cammina: sempre uguale.', 'Un quarto è una sillaba sola per ogni passo.'], fa: 'Una sillaba per battito.' },
  ottavi: { n: 'Ottavi', celle: ['ta ta'], es: '|ta ta |ta ta |ta ta |ta ta', bpm: 72, b: 'cortile', p: ['Il battito si taglia in due pezzi uguali.', 'Il primo pezzo cade sul passo, il secondo quando il piede è in aria.'], fa: 'Due sillabe per battito.' },
  pause: { n: 'Pause', celle: ['_'], es: '|ta ta |ta |_ |ta', bpm: 76, b: 'boom', p: ['Anche il silenzio ha una durata. Il passo continua, la voce aspetta.', 'Dentro la pausa si prende fiato, e si rientra puntuali.'], fa: 'Dove non c’è pallina, silenzio.' },
  controtempo: { n: 'Controtempo', celle: ['_ ta'], es: '|_ ta |_ ta |_ ta |_ ta', bpm: 74, b: 'levare', p: ['La voce va dove il passo non c’è: a metà fra un battito e l’altro.', 'Pensa «piede, voce, piede, voce».'], fa: 'La voce risponde al battito.' },
  terzine: { n: 'Terzine', celle: ['ta te ti'], es: '|ta te ti |ta te ti |ta te ti |ta', bpm: 66, b: 'terzine', p: ['Il battito si taglia in tre pezzi uguali. È il passo del valzer.', 'Le parole come «tavola» e «musica» sono già terzine.'], fa: 'Tre sillabe uguali per battito.' },
  sedicesimi: { n: 'Sedicesimi', celle: ['ta ca ta ca'], es: '|ta ca ta ca |ta ta |ta ca ta ca |ta', bpm: 66, b: 'boom', p: ['Quattro pezzi per battito: è la velocità del rap.', 'Bocca piccola, consonanti corte. La prima delle quattro si appoggia.'], fa: 'Quattro sillabe svelte per battito.' },
  anticipi: { n: 'Anticipi', celle: ['ta ta|_ ta'], es: '|ta ta |ta ta |_ ta |ta', bpm: 74, b: 'boom', p: ['Una sillaba forte arriva un attimo prima del battito, e lo scavalca.', 'Sul battito dopo la voce tace: si sente solo la base.'], fa: 'La pallina grande cade prima del battito.' },
  levare: { n: 'Partire in levare', celle: ['_ ta|'], es: '_ ta |ta ta |ta ta |ta ta |ta', bpm: 80, b: 'passeggio', p: ['Molte frasi cominciano prima del battito: «la LUna», «e anDIAmo».', 'La sillaba debole parte sull’ultimo mezzo passo del conto. Quella forte cade sull’uno.'], fa: 'Comincia prima dell’uno.' },
};
export const ORDINE = ['quarti', 'ottavi', 'pause', 'controtempo', 'terzine', 'sedicesimi', 'anticipi', 'levare'];
// da quale livello entra una figura
const ENTRA = { quarti: 1, ottavi: 5, pause: 9, controtempo: 13, terzine: 17, sedicesimi: 21, anticipi: 26, levare: 30 };
export const TAPPE = [[1, 'I quarti'], [5, 'Gli ottavi'], [9, 'Le pause'], [13, 'Il controtempo'], [17, 'Le terzine'], [21, 'I sedicesimi'], [26, 'Gli anticipi'], [30, 'In levare'], [34, 'Cambi di passo'], [38, 'Strofe intere'], [44, 'A memoria'], [49, 'La base tace'], [54, 'Velocità']];
export const tappa = l => TAPPE.filter(t => t[0] <= l).at(-1)[1];
export const nuovaFigura = l => ORDINE.filter(f => ENTRA[f] <= l).at(-1);
const conosciute = l => ORDINE.filter(f => ENTRA[f] <= l || f === 'pause'), tol = l => round((.115 - .055 * (l - 1) / 59) * 1000) / 1000, sog = l => .7 + .12 * (l - 1) / 59;
export const LETTERE = { 1: ['ta'], 2: ['ta', 'ta'], 3: ['ta', 'te', 'ti'], 4: ['ta', 'ca', 'ta', 'ca'] };
const cella = (n, m) => LETTERE[n].map((s, i) => m[i] ? s : '_').join(' ');
// esercizio di sole sillabe: quattro battute (due per chi comincia), la figura nuova e quelle già note
export function esercizioTa(r, l) {
  const f = nuovaFigura(l), dentro = l - ENTRA[f], misto = l >= 34, B = l < 3 ? 2 : l < 9 ? 3 : 4, C = { q: cella(1, [1]), o: cella(2, [1, 1]), p: '_', c: cella(2, [0, 1]), t: cella(3, [1, 1, 1]), s: cella(4, [1, 1, 1, 1]), s1: cella(4, [1, 0, 1, 1]), s2: cella(4, [1, 1, 1, 0]), s3: cella(4, [1, 0, 0, 1]), t1: cella(3, [1, 0, 1]) }, o = [];
  const S = { quarti: [['q', 'q', 'q', 'q'], ['q', 'q', 'q', 'p'], ['q', 'p', 'q', 'p'], ['q', 'q', 'p', 'q']], ottavi: [['o', 'o', 'q', 'q'], ['q', 'o', 'q', 'o'], ['o', 'q', 'o', 'q'], ['o', 'o', 'o', 'q'], ['q', 'q', 'o', 'q']], pause: [['o', 'q', 'p', 'q'], ['q', 'p', 'o', 'q'], ['o', 'p', 'o', 'p'], ['p', 'o', 'p', 'q'], ['o', 'o', 'p', 'q'], ['p', 'q', 'o', 'p']], controtempo: [['c', 'c', 'c', 'c'], ['q', 'c', 'q', 'c'], ['c', 'c', 'o', 'q'], ['o', 'c', 'c', 'q'], ['c', 'o', 'c', 'q'], ['q', 'c', 'c', 'c']], terzine: [['t', 'q', 't', 'q'], ['t', 't', 't', 'q'], ['q', 't', 'q', 't'], ['t', 't', 'q', 'p'], ['t1', 't1', 't', 'q'], ['t', 't1', 't', 'q']], sedicesimi: [['s', 'q', 's', 'q'], ['s', 'o', 's', 'o'], ['o', 's', 'o', 'q'], ['s1', 's1', 'o', 'q'], ['s2', 'q', 's2', 'q'], ['s', 's', 'o', 'q'], ['s3', 's3', 's', 'q'], ['s', 's1', 's2', 'q']], anticipi: [['o', 'o', 'c', 'q'], ['q', 'o', 'c', 'c'], ['o', 'c', 'o', 'p'], ['o', 'c', 'c', 'q'], ['s', 's3', 'c', 'q'], ['s3', 'c', 's', 'q']], levare: [['o', 'o', 'q', 'c'], ['q', 'o', 'o', 'c'], ['o', 'q', 'o', 'c'], ['s', 'o', 'q', 'c'], ['s1', 's1', 'q', 'c']] };
  let z = null; for (let b = 0; b < B; b++) { let k; do { const T = misto ? S[r.pick(['ottavi', 'terzine', 'sedicesimi', 'controtempo', 'pause'])] : b === 1 && l > 5 && dentro > 0 ? S[r.pick(ORDINE.slice(max(0, ORDINE.indexOf(f) - 2), ORDINE.indexOf(f) + 1).filter(x => x !== 'levare' || f === 'levare').filter(x => !(f === 'terzine' && x === 'sedicesimi')))] : S[f]; k = r.pick(T.slice(0, max(2, min(T.length, 2 + dentro * 2)))); } while (k === z && r() < .8); z = k; o.push(...k); }
  const lev = f === 'levare' && !misto; if (f !== 'levare' || misto) { if (o.at(-1) !== 'q') o[o.length - 1] = 'q'; } else o[o.length - 1] = 'q'; const v = (lev ? '_ ta ' : '') + '|' + o.map(c => C[c]).join(' |'), base = { quarti: 72, ottavi: 74, pause: 78, controtempo: 78, terzine: 68, sedicesimi: 66, anticipi: 78, levare: 84 }[f];
  return { k: 'dire', tipo: 'ta', fi: misto ? 'cambi' : f, v, bpm: misto ? 68 + (l - 34) * 3 : base + dentro * 4, b: misto ? 'boom' : FIGURE[f].b, l, tol: tol(l), sog: sog(l), seme: r.int(0, 23), tace: [], mem: 0 };
}
// le strofe giuste per un livello: solo figure già imparate, e difficoltà vicina
export function adatte(l, tutte = TUTTE) { const K = new Set(conosciute(l)), A = tutte.filter(o => [...figureDi(o.M)].every(f => K.has(f))); if (l < 34) { const n = nuovaFigura(l), con = A.filter(o => figureDi(o.M).has(n)); return con.length > 2 && l > 4 ? con : A; } const i = round((.32 + .55 * clamp((l - 34) / 26, 0, 1)) * (A.length - 1)); return A.slice(max(0, i - 11), min(A.length, i + 12)); }
export function daStrofa(o, l, r) {
  const n = o.M.n / 4; let bpm = o.bpm * (l < 38 ? .92 + .08 * min(1, l / 30) : 1), mem = 0, tace = []; if (l >= 44 && l < 49 || l >= 54 && l % 2 === 0) mem = l < 46 ? 1 : 2; if (l >= 49 && (l < 54 || l % 2)) tace = l < 50 ? [2] : l < 52 ? [1, 2] : l < 54 ? [2, 3] : [1, 2, 3]; if (l >= 54) bpm *= 1.06 + (l - 54) * .04;
  const passo = min(...o.M.S.slice(1).map((q, i) => q.t - o.M.S[i].t)); bpm = min(bpm, passo * 60 / .122, 150); return { k: 'dire', tipo: 'testo', id: o.id, v: o.v, bpm: round(bpm), b: o.b, l, tol: tol(l), sog: sog(l), seme: r.int(0, 23), tace: tace.filter(z => z < n), mem };
}
// la prova di un livello: figura e strofa si alternano; dal 38 in poi solo strofe
export function prova(r, l, giro, gia = [], tutte = TUTTE) { if (l < 38 && giro % 2 === 0) return esercizioTa(r, l); const A = adatte(l, tutte), n = A.filter(o => !gia.slice(-Math.min(12, A.length - 1)).includes(o.id)); return daStrofa(r.pick(n.length ? n : A), l, r); }
export const lezione = f => ({ k: 'dire', tipo: 'ta', sc: f, fi: f, v: FIGURE[f].es + ' ' + '|' + FIGURE[f].es.replace(/^[^|]*\|/, ''), bpm: FIGURE[f].bpm, b: FIGURE[f].b, l: 6, tol: .11, sog: .7, seme: 0, tace: [], mem: 0 });
export { leggi, prepara };
