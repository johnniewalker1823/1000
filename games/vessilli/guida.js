// La partita guidata: una regola alla volta, ognuna si supera facendola. Ogni passo: t = che cosa si legge, ok(G) = fatto, da(G) = che cosa prepara, segno = casella da indicare, dito = percorso mostrato
import { Mondo } from './mondo.js'; import { daLettere } from './mappe.js';
export function valle() { const M = new Mondo({ modo: 'impara', lv: 0, mappa: 'guida', seme: 5, carta: daLettere(['m..E..m', '.......', 'mm.m.mm', '.m...m.', '.......', '..b....', '.......', '...R...', '.m...m.'], { borgo: 8, truppe: { E: 7, R: 9 } }), chi: [-1, 0], sq: [0, 1] }); M.P[1].fermo = true; return M; }
export const PASSI = [
  { t: 'Questa è la tua rocca. Trascina il dito dalla rocca lungo i prati.', dito: [52, 53, 54, 47, 40], ok: G => G.M.conta(0).terra >= 4 },
  { t: 'A ogni passo resta un soldato di guardia. Prendi ancora terra: servono 10 caselle.', ok: G => G.M.conta(0).terra >= 10 },
  { t: 'La barra in alto è l’adunata: quando è piena arriva un soldato in ogni tua casella. Guarda.', ok: G => G.visteAdunate > 0, corri: 1 },
  { t: 'Tocca Metà, poi trascina dalla rocca: parte solo metà dei soldati.', tasto: 'meta', ok: G => G.fatteMeta > 0 },
  { t: 'Nel borgo ci sono 8 soldati. Raduna i tuoi passando da più caselle, poi entra con almeno 9.', segno: 37, ok: G => G.M.chi[37] === 0 },
  { t: 'Per guardare altrove trascina sulla piantina, o usa due dita sulla valle.', tasto: 'pianta', ok: G => G.guardato > .5 },
  { t: 'Oltre i monti, nella nebbia, c’è la rocca di Ottilia. Prendila: tutto il suo regno sarà tuo.', ok: () => false },
];
