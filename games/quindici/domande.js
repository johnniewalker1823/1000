// La banca delle domande. Metodo dei gradi (1-15): quanti adulti su cento, in Italia, saprebbero rispondere senza aiuto.
//  1 = quasi chiunque (97) · 2 = 94 · 3 = 90 · 4 = 85 · 5 = 78 · 6 = 70 · 7 = 62 · 8 = 55 · 9 = 48 · 10 = 42 · 11 = 36 · 12 = 31 · 13 = 27 · 14 = 25 · 15 = quasi solo chi conosce la materia.
//  Si guarda: quanto è noto il soggetto, quanto è minuto il particolare chiesto, se le quattro risposte si possono scartare ragionando, se il fatto si incontra a scuola o nella vita di ogni giorno.
//  Poi ogni grado è stato riletto da capo tutto insieme, e le domande fuori posto spostate.
import * as a from './d1.js'; import * as b from './d2.js'; import * as c from './d3.js'; import * as d from './d4.js'; import * as e from './d5.js';
export const DOMANDE = Object.entries({ ...a, ...b, ...c, ...d, ...e }).flatMap(([m, t]) => t.trim().split('\n').map(x => { const [g, q, x0, x1, x2, x3, s, f] = x.split('|'); return { m, g: +g, q, op: [x0, x1, x2, x3], s, f }; }));
