// Posizioni della lotta a terra viste di lato. Chi domina è `su`, l'altro `gi`: X base, d verso, p posa (coordinate del mondo locale al corpo), sopra: arti di `gi` disegnati davanti.
import { posa } from './lotta.js';
const P = (o) => posa({ g: 1, r: 0, ga: 0, gb: 0, c: 0, x: 0, ...o });
const SUP = o => P({ h: 9, t: -1.5, hr: -1.35, f: [30, 0], k: [22, 0], a: [-14, 28], b: [-20, 26], ...o }); // supino, testa a sinistra
export const POS = {
  piedi: { su: { X: -30, d: 1, p: P({ h: 41, t: .42, hr: .1, f: [20, 0], k: [-20, 0], a: [38, 70], b: [34, 58] }) }, gi: { X: 30, d: -1, p: P({ h: 41, t: .42, hr: .1, f: [20, 0], k: [-20, 0], a: [38, 74], b: [34, 60] }) } },
  guardia: { su: { X: 34, d: -1, p: P({ h: 25, t: .16, hr: .2, f: [-24, 2], k: [-30, 2], a: [38, 30], b: [34, 26] }) }, gi: { X: 0, d: 1, p: SUP({ f: [48, 38], k: [46, 30], a: [2, 40], b: [-2, 36] }) }, sopra: 'gamba' },
  mezza: { su: { X: 24, d: -1, p: P({ h: 21, t: 1.02, hr: .5, f: [-34, 2], k: [-20, 2], a: [40, 16], b: [56, 12] }) }, gi: { X: 2, d: 1, p: SUP({ f: [44, 10], k: [30, 0], a: [6, 34], b: [-8, 34] }) }, sopra: 'gamba' },
  laterale: { su: { X: 4, d: -1, p: P({ h: 24, t: 1.36, hr: .6, f: [-44, 2], k: [-30, 2], a: [52, 8], b: [34, 4] }) }, gi: { X: 0, d: 1, p: SUP({ f: [38, 0], k: [28, 0], a: [-6, 32], b: [-30, 32] }) }, dietro: 1 },
  ginocchio: { su: { X: 2, d: -1, p: P({ h: 46, t: .2, hr: .25, f: [32, 0], k: [-12, 20], a: [38, 40], b: [26, 30] }) }, gi: { X: 0, d: 1, p: SUP({ f: [38, 0], k: [26, 0], a: [0, 36], b: [-12, 34] }) }, dietro: 1 },
  montada: { su: { X: -8, d: -1, p: P({ h: 32, t: .22, hr: .3, f: [-14, 2], k: [-20, 2], a: [32, 34], b: [24, 30] }) }, gi: { X: 0, d: 1, p: SUP({ f: [34, 0], k: [26, 0], a: [-22, 40], b: [-30, 34] }) } },
  schiena: { su: { X: -22, d: 1, p: P({ h: 12, t: -.42, hr: -.1, f: [40, 12], k: [36, 6], a: [22, 44], b: [18, 36] }) }, gi: { X: 4, d: 1, p: P({ h: 12, t: -.5, hr: -.35, f: [42, 0], k: [34, 0], a: [4, 46], b: [0, 42] }) }, prima: 1, sopraSu: 1 },
  tartaruga: { su: { X: 20, d: -1, p: P({ h: 38, t: 1.14, hr: .5, f: [-22, 0], k: [-30, 0], a: [34, 14], b: [44, 20] }) }, gi: { X: 6, d: -1, p: P({ h: 26, t: 1.5, hr: 1.4, f: [-20, 2], k: [-26, 2], a: [30, 0], b: [24, 0] }) } },
  // finali
  braccio: { su: { X: 24, d: -1, p: P({ h: 9, t: -1.3, hr: -1, f: [46, 22], k: [44, 26], a: [-10, 40], b: [-14, 36] }) }, gi: { X: -46, d: -1, p: SUP({ f: [30, 0], k: [22, 0], a: [-70, 36], b: [-20, 26] }) }, sopraSu: 1 },
  triangolo: { su: { X: 0, d: 1, p: SUP({ f: [24, 48], k: [40, 40], a: [14, 40], b: [8, 40], h: 14 }) }, gi: { X: 40, d: -1, p: P({ h: 26, t: .95, hr: .9, f: [-24, 2], k: [-30, 2], a: [52, 32], b: [30, 8] }) }, prima: 1, sopraSu: 1 },
  collo: { su: { X: -22, d: 1, p: P({ h: 10, t: -.75, hr: -.4, f: [42, 14], k: [38, 8], a: [18, 40], b: [6, 48], ga: 0, gb: 1 }) }, gi: { X: 4, d: 1, p: P({ h: 10, t: -.86, hr: -.9, f: [44, 6], k: [34, 0], a: [-4, 42], b: [-8, 38] }) }, prima: 1, sopraSu: 1 },
  chiave: { su: { X: 4, d: -1, p: P({ h: 25, t: 1.25, hr: .6, f: [-44, 2], k: [-30, 2], a: [44, 26], b: [50, 14], ga: 1 }) }, gi: { X: 0, d: 1, p: SUP({ f: [36, 0], k: [26, 6], a: [-44, 26], b: [-30, 30], ga: 1 }) }, dietro: 1 },
  ghigliottina: { su: { X: 0, d: 1, p: P({ h: 10, t: -.7, hr: -.5, f: [46, 34], k: [44, 26], a: [6, 34], b: [2, 30] }) }, gi: { X: 38, d: -1, p: P({ h: 26, t: 1.12, hr: 1.1, f: [-24, 2], k: [-30, 2], a: [36, 14], b: [28, 8] }) }, prima: 1, sopraSu: 1 },
};

