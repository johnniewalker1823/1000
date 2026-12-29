// Le 78 carte dei tarocchi, uguali per tutti i giochi che le usano: nomi, semi, numeri, mazzi disegnati e la carta da mostrare.
// Un codice per carta: M0…M21 gli arcani maggiori (numeri dei mazzi di Marsiglia: 8 la Giustizia, 11 la Forza); b c s d + 1…14 i minori (11 fante, 12 cavaliere, 13 regina, 14 re).
export const MAG = ['Il Matto', 'Il Bagatto', 'La Papessa', 'L’Imperatrice', 'L’Imperatore', 'Il Papa', 'Gli Amanti', 'Il Carro', 'La Giustizia', 'L’Eremita', 'La Ruota', 'La Forza', 'L’Appeso', 'La Morte', 'La Temperanza', 'Il Diavolo', 'La Torre', 'La Stella', 'La Luna', 'Il Sole', 'Il Giudizio', 'Il Mondo'];
export const SEMI = { b: 'Bastoni', c: 'Coppe', s: 'Spade', d: 'Denari' }, ELE = { b: 'fuoco', c: 'acqua', s: 'aria', d: 'terra' }, COLS = { b: '#e8793a', c: '#4fa3d9', s: '#c9cfdb', d: '#d9b343', M: '#b98be0' };
export const NUM = ['', 'Asso', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei', 'Sette', 'Otto', 'Nove', 'Dieci', 'Fante', 'Cavaliere', 'Regina', 'Re'];
const ROM = ['0', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'VIIII', 'X', 'XI', 'XII', 'XIII', 'XIIII', 'XV', 'XVI', 'XVII', 'XVIII', 'XVIIII', 'XX', 'XXI'];
export const seme = c => c[0], num = c => +c.slice(1), mag = c => c[0] === 'M', figura = c => !mag(c) && num(c) > 10;
export const nome = c => mag(c) ? MAG[num(c)] : `${NUM[num(c)]} di ${SEMI[c[0]]}`;
export const MAGGIORI = MAG.map((_, i) => 'M' + i), MINORI = ['b', 'c', 's', 'd'].flatMap(s => Array.from({ length: 14 }, (_, i) => s + (i + 1))), TUTTE = [...MAGGIORI, ...MINORI];
// il numero stampato cambia da un mazzo all'altro: nel mazzo di Londra Forza e Giustizia si scambiano il posto
const LONDRA = ['waite', 'tavole'];
export const cifra = (c, mz) => !mag(c) ? '' : LONDRA.includes(mz) && c === 'M8' ? 'XI' : LONDRA.includes(mz) && c === 'M11' ? 'VIII' : ROM[num(c)];
// il posto di ogni carta nel mazzo di Etteilla, che ha un ordine tutto suo (1…78, il Matto è l'ultimo)
const EM = { 0: 78, 1: 15, 2: 8, 3: 6, 4: 7, 5: 1, 6: 13, 7: 21, 8: 9, 9: 18, 10: 20, 11: 11, 12: 12, 13: 17, 14: 10, 15: 14, 16: 19, 17: 4, 18: 3, 19: 2, 20: 16, 21: 5 };
export const etteilla = c => mag(c) ? EM[num(c)] : { b: 22, c: 36, s: 50, d: 64 }[c[0]] + (14 - num(c));
// i mazzi: immagini di pubblico dominio in tarocchi/<id>/<carta>.webp. rovescio = colore del dorso
export const MAZZI = {
  tavole: { n: 'Tavole di Londra', d: 'Le tavole a inchiostro di Pamela Colman Smith per il libro di Waite, 1911.', p: [58, 100], bg: '#f6ecd2' },
  waite: { n: 'Waite-Smith', d: 'Londra, 1909. Disegni di Pamela Colman Smith.', p: [58, 100], bg: '#e9e0d2' },
  soprafino: { n: 'Soprafino', d: 'Milano, 1835. Incisioni di Carlo Della Rocca.', p: [48, 100], bg: '#f3efe0' },
};
// disegnati ma non ancora completi: quando ci sono tutte le 78 carte passano in MAZZI
export const ATTESI = {
  marsiglia: { n: 'Marsiglia', d: 'Lione, primi del Settecento. Il mazzo di Jean Dodal.', p: [54, 100], bg: '#efe3c4' },
  etteilla: { n: 'Grande Etteilla', d: 'Parigi. Il primo mazzo pensato per leggere le carte.', p: [56, 100], bg: '#f1ead6' },
};
// il mazzo scelto nelle opzioni, altrimenti quello adatto alla scuola, altrimenti il più vicino fra quelli completi
export const mazzo = (scelto, adatto = 'waite') => [scelto, adatto, { marsiglia: 'soprafino' }[adatto], 'waite', 'tavole'].find(m => MAZZI[m]);
export const src = (c, mz) => new URL(`../../tarocchi/${mz}/${c}.webp`, import.meta.url).href;
// la carta disegnata; r rovesciata, l larghezza in px, cop coperta
export function cartaT(c, mz = 'tavole', o = {}) {
  if (!MAZZI[mz]) mz = 'tavole'; const M = MAZZI[mz], h = Math.round((o.l || 110) / .58), w = Math.round(h * M.p[0] / M.p[1]); // stessa altezza per ogni mazzo
  if (o.cop) return `<span class="ta-c ta-cop ${o.k || ''}" style="width:${w}px;height:${h}px"></span>`;
  return `<span class="ta-c ${o.r ? 'rov' : ''} ${o.k || ''}" style="width:${w}px;height:${h}px;background:${M.bg}"><img src="${src(c, mz)}" alt="${nome(c)}${o.r ? ', rovesciata' : ''}" draggable="false" loading="eager"></span>`;
}
export const CSS = `.ta-c{display:inline-block;position:relative;border-radius:7px;overflow:hidden;box-shadow:0 3px 10px #0009,0 0 0 1px #0007;flex:none;vertical-align:top}.ta-c img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}.ta-c.rov img{transform:rotate(180deg)}
.ta-cop{background:repeating-conic-gradient(from 45deg,#3b2a58 0 25%,#4b3670 0 50%) 0 0/16px 16px;box-shadow:inset 0 0 0 4px #2a1d42,inset 0 0 0 5px #d8b66a88,0 3px 10px #0009}`;
export const stile = () => { if (!document.querySelector('#taro-css')) { const s = document.createElement('style'); s.id = 'taro-css'; s.textContent = CSS; document.head.append(s); } };
