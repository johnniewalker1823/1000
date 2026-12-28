// Quello che si sblocca giocando: colori, motivi del territorio, scie, pedine. Cambia solo come si vede, mai come si gioca.
export const COLORI = [['#f4533f', 'corallo'], ['#33415c', 'inchiostro'], ['#c2185b', 'ciliegia'], ['#b8860b', 'ottone'], ['#5b6ee1', 'fiordaliso']];
export const ASPETTI = {
  colore: { n: 'Colore', v: COLORI.map(c => c[1]) }, motivo: { n: 'Motivo', v: ['liscio', 'puntini', 'righe', 'onde', 'scaglie', 'stelle'] },
  scia: { n: 'Scia', v: ['liscia', 'cucitura', 'binario', 'perline', 'spina'] }, pedina: { n: 'Pedina', v: ['cerchio', 'barca', 'foglia', 'stella', 'gatto', 'corona'] },
};
export const CONTI = { partite: ['partite giocate', 'partita giocata'], tagli: ['scie tagliate', 'scia tagliata'], fogli: ['fogli interi conquistati, sommando tutto', 'foglio intero conquistato, sommando tutto'], primi: ['primi posti', 'primo posto'], grande: ['per cento preso con una sola chiusura', 'per cento preso con una sola chiusura'] };
// [quale aspetto, quale valore, quale conto, quanto]: in ordine di fatica
export const APRE = [['motivo', 1, 'partite', 1], ['scia', 1, 'tagli', 3], ['colore', 1, 'fogli', 1], ['pedina', 1, 'partite', 4], ['motivo', 2, 'tagli', 10], ['scia', 2, 'grande', 6], ['pedina', 2, 'primi', 1], ['colore', 2, 'tagli', 20], ['motivo', 3, 'fogli', 4], ['pedina', 3, 'grande', 9], ['scia', 3, 'primi', 3], ['colore', 3, 'fogli', 8], ['motivo', 4, 'tagli', 45], ['pedina', 4, 'partite', 25], ['scia', 4, 'grande', 13], ['colore', 4, 'primi', 8], ['motivo', 5, 'fogli', 16], ['pedina', 5, 'primi', 15]];
export const vuoto = () => ({ su: { colore: 0, motivo: 0, scia: 0, pedina: 0 }, conti: { partite: 0, tagli: 0, fogli: 0, primi: 0, grande: 0 } });
export const aperto = (o, k, i) => !i || APRE.some(a => a[0] === k && a[1] === i && o.conti[a[2]] >= a[3]);
export const prossimo = o => { let b = null, bv = -1; for (const a of APRE) { const v = o.conti[a[2]] / a[3]; if (v < 1 && v > bv) { bv = v; b = a; } } return b && { k: b[0], i: b[1], conto: b[2], v: o.conti[b[2]], n: b[3] }; };
export const nome = (k, i) => `${ASPETTI[k].n.toLowerCase()} ${ASPETTI[k].v[i]}`;
// quelli appena aperti passando da un conto all'altro
export const nuovi = (prima, dopo) => APRE.filter(a => prima[a[2]] < a[3] && dopo[a[2]] >= a[3]).map(a => [a[0], a[1]]);
