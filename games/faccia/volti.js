// Le regole della faccia, senza disegno: così si provano a migliaia con node.
// Una faccia è [sopracciglia, occhi, bocca], ogni pezzo ha quattro posizioni:
//   sopracciglia 0 strette · 1 ferme · 2 oblique (il dolore) · 3 alte      occhi 0 bassi · 1 fermi · 2 che ridono · 3 spalancati      bocca 0 in giù · 1 ferma · 2 appena un sorriso · 3 sorriso
// Ogni posizione può voler dire più cose. Chi guarda decide dalla parte che guarda, ma almeno un'altra parte deve dargli ragione: se nessuna lo fa, «qualcosa non torna».
export const DICE = [
  [['rabbia'], ['calma', 'gioia'], ['dolore', 'paura'], ['paura', 'gioia']],
  [['dolore'], ['calma', 'rabbia'], ['gioia'], ['paura', 'rabbia']],
  [['dolore', 'paura', 'rabbia'], ['calma', 'rabbia', 'dolore'], ['gioia', 'calma'], ['gioia']]
];
export const NIENTE = 'falso';
export function vede(parte, f) {
  const di = f.map((v, i) => DICE[i][v]); let m = 0, r = NIENTE;
  if (parte < 0) return di[0].find(e => di[1].includes(e) && di[2].includes(e)) || NIENTE; // chi guarda tutto vuole tutte e tre le parti d'accordo
  for (const e of di[parte]) { const n = di.filter((d, i) => i !== parte && d.includes(e)).length; if (n > m) { m = n; r = e; } }
  return r;
}
export const fatica = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0);
const ok = (...e) => x => e.includes(x), TRANQ = ok('calma', 'gioia'), MALE = ok('dolore', 'paura', 'rabbia'), PENA = ok('dolore', 'paura');
// sente: la faccia vera · fiato: quanto ci si può allontanare · chi: [persona, parte che guarda] · esiti: nell'ordine delle scelte; l'ultimo vale per tutto il resto
export const MOMENTI = {
  palestra: { sente: [1, 1, 1], fiato: 6, chi: [['noemi', -1]], esiti: [r => r[0] === 'gioia', (r, f) => f[2] > 1] },
  landi: { sente: [2, 3, 0], fiato: 4, chi: [['landi', 2]], esiti: [r => r[0] === 'gioia', r => r[0] === 'calma'] },
  foto: { sente: [2, 0, 0], fiato: 4, chi: [['landi', 2], ['samira', 1]], esiti: [r => TRANQ(r[0]) && PENA(r[1]), r => !TRANQ(r[0]) && PENA(r[1]), r => TRANQ(r[0])] },
  sauro: { sente: [2, 3, 0], fiato: 4, chi: [['sauro', 2]], esiti: [r => r[0] === 'dolore', r => r[0] === 'gioia'] },
  dino: { sente: [0, 1, 0], fiato: 3, chi: [['dino', 1]], esiti: [r => r[0] === 'gioia', r => r[0] === 'calma'] },
  cimitero: { sente: [2, 0, 0], fiato: 4, chi: [['samira', 1]], esiti: [r => r[0] === 'dolore', r => r[0] === 'gioia'] },
  cava: { sente: [0, 3, 0], fiato: 3, chi: [['landi', 2], ['dino', 1]], esiti: [r => TRANQ(r[0]) && MALE(r[1]), r => TRANQ(r[0])] },
  padre: { sente: [0, 0, 0], fiato: 3, chi: [['guido', 0]], esiti: [r => r[0] === 'dolore', r => r[0] === 'rabbia'] },
  l_parole: { sente: [2, 0, 0], fiato: 6, chi: [['landi', 2], ['maresc', 0], ['samira', 1]], esiti: [r => TRANQ(r[0]) && PENA(r[1]) && PENA(r[2]), r => !TRANQ(r[0])] },
  l_parla: { sente: [1, 1, 1], fiato: 5, chi: [['guido', 0]], esiti: [r => PENA(r[0]) || r[0] === 'gioia'] }
};
export const letture = (m, f) => MOMENTI[m].chi.map(([, p]) => vede(p, f));
export function esito(m, f) { const M = MOMENTI[m], r = letture(m, f), i = M.esiti.findIndex(e => e(r, f)); return i < 0 ? M.esiti.length : i; }
export const TUTTE = Array.from({ length: 64 }, (_, i) => [i >> 4, i >> 2 & 3, i & 3]);
export const possibili = m => TUTTE.filter(f => fatica(MOMENTI[m].sente, f) <= MOMENTI[m].fiato);
