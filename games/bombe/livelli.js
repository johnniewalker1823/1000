// Il percorso in solitaria: 28 livelli, quattro per arena. Ogni livello ha un seme fisso: casse, nemici, oggetti e uscita stanno sempre negli stessi posti.
// tutti provati dal giocatore automatico (menti.js); oro = secondi per la terza stella
import { crea } from './logica.js';
const L = (ar, seme, densita, mostri, oggetti, kit, oro) => ({ ar, seme, densita, mostri, oggetti, kit, oro });
export const LIVELLI = [
  L('giardino', 11, 0.26, { topo: 2 }, ['rag', 'num'], {}, 130),
  L('giardino', 12, 0.32, { topo: 3 }, ['num', 'rag'], {}, 150),
  L('giardino', 13, 0.36, { topo: 2, pipistrello: 1 }, ['rag', 'vel', 'num'], {}, 100),
  L('giardino', 14, 0.4, { topo: 3, pipistrello: 2 }, ['num', 'rag', 'vel'], { num: 2 }, 150),
  L('porto', 21, 0.3, { granchio: 3 }, ['rag', 'num'], { num: 2 }, 90),
  L('porto', 22, 0.36, { granchio: 4 }, ['num', 'vel', 'rag'], { num: 2 }, 110),
  L('porto', 23, 0.4, { granchio: 3, topo: 2 }, ['rag', 'num', 'cal'], { num: 2 }, 120),
  L('porto', 24, 0.44, { granchio: 4, topo: 2, pipistrello: 1 }, ['num', 'rag', 'vel'], { num: 2 }, 110),
  L('fabbrica', 31, 0.28, { topo: 3 }, ['num', 'rag'], { num: 2 }, 100),
  L('fabbrica', 32, 0.34, { topo: 2, corazza: 1 }, ['rag', 'num', 'cal'], { num: 2 }, 130),
  L('fabbrica', 33, 0.38, { granchio: 3, pipistrello: 2 }, ['num', 'vel', 'rag'], { num: 2 }, 130),
  L('fabbrica', 134, 0.4, { topo: 2, corazza: 2 }, ['rag', 'num', 'com'], { num: 2, rag: 3 }, 80),
  L('castello', 41, 0.26, { corazza: 1, topo: 1 }, ['rag', 'num'], { num: 2 }, 60),
  L('castello', 42, 0.32, { corazza: 2 }, ['num', 'vel', 'rag'], { num: 2 }, 110),
  L('castello', 243, 0.34, { corazza: 2, pipistrello: 2 }, ['rag', 'cal', 'num'], { num: 2, rag: 3 }, 90),
  L('castello', 44, 0.36, { corazza: 3, topo: 1 }, ['num', 'com', 'rag', 'vel'], { num: 2, rag: 3, vel: 1 }, 100),
  L('lago', 51, 0.28, { lupo: 2 }, ['rag', 'num'], { num: 2 }, 90),
  L('lago', 52, 0.34, { lupo: 2, topo: 1 }, ['num', 'vel', 'rag'], { num: 2 }, 90),
  L('lago', 53, 0.38, { lupo: 3, granchio: 1 }, ['rag', 'num', 'vel'], { num: 2, vel: 1 }, 110),
  L('lago', 54, 0.4, { lupo: 3, pipistrello: 2 }, ['vel', 'num', 'rag', 'com'], { num: 2, rag: 3, vel: 1 }, 110),
  L('miniera', 61, 0.28, { pipistrello: 3 }, ['num', 'rag'], { num: 2 }, 90),
  L('miniera', 62, 0.32, { pipistrello: 3, topo: 2 }, ['rag', 'vel', 'num'], { num: 2, rag: 3 }, 120),
  L('miniera', 63, 0.36, { lupo: 2, pipistrello: 3 }, ['num', 'rag', 'com'], { num: 2, rag: 3, vel: 1 }, 140),
  L('miniera', 264, 0.38, { lupo: 2, corazza: 1, pipistrello: 2 }, ['vel', 'num', 'rag'], { num: 2, rag: 3, vel: 1 }, 100),
  L('polveriera', 71, 0.28, { corazza: 1, topo: 3 }, ['rag', 'num'], { num: 2, rag: 3 }, 70),
  L('polveriera', 72, 0.32, { corazza: 2, lupo: 1 }, ['vel', 'num', 'cal'], { num: 2, rag: 3, vel: 1 }, 60),
  L('polveriera', 73, 0.36, { corazza: 2, lupo: 2 }, ['num', 'com', 'rag'], { num: 3, rag: 3, vel: 1 }, 70),
  L('polveriera', 74, 0.38, { corazza: 2, lupo: 3, pipistrello: 1 }, ['vel', 'num', 'rag', 'com'], { num: 3, rag: 3, vel: 2 }, 80),
];
export const apri = i => { const l = LIVELLI[i]; return crea(l.ar, { seme: l.seme * 7919, densita: l.densita, solo: { mostri: l.mostri, oggetti: l.oggetti, kit: l.kit } }); };
