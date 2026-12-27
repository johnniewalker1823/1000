// Gli oggetti in tasca: ogni storia ha i suoi, in cose/<storia>.js, disegnati in un riquadro 100×100 con la mano del suo genere.
import * as PN from './disegno/pennello.js';
let O = {};
export const metti = o => { O = o; };
export const oggetto = (g, k, s) => { const v = PN.usa(g); g.save(); g.scale(s / 100, s / 100); g.lineCap = g.lineJoin = 'round'; try { PN.macchia(50, 90, 32, 5, '#00000030'); O[k](g); } finally { g.restore(); PN.usa(v); } };
