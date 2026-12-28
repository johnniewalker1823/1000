// Riarmonizza: la melodia resta com'è, gli accordi sotto cambiano. Pagina, prove e livelli sono quelli comuni di ../vesti (scala «riarm»).
import { Tavolo } from '../../js/tavolo.js'; import { Comune } from '../vesti/comune.js'; import { Prova } from '../vesti/percorso.js';
export default class Riarmonizza extends Comune(Prova(Tavolo)) {
  static GIOCO = 'riarm'; static NOME = 'Riarmonizza'; static FRASE = 'La melodia resta uguale. Cambiale un accordo sotto, e cambia tutto.';
  static TINTA = { bg: '#14233a', pan: '#1c2f4b', car: '#263d5e', tas: '#33517a', ove: '#213550' };
  // la stessa collina con le stesse note: a sinistra di giorno, a destra al tramonto
  disegno(g, W, H) {
    const N = [.62, .4, .5, .22, .34], meta = lato => {
      const S = lato ? ['#3a2a6b', '#e2685a', '#ffc27a'] : ['#4aa3dc', '#a8dcf2', '#eaf7ee'], X = lato ? W / 2 : 0, c = g.createLinearGradient(0, 0, 0, H * .8); S.forEach((q, n) => c.addColorStop(n / 2, q)); g.fillStyle = c; g.fillRect(0, 0, W, H);
      const sx = X + W * .36, sy = lato ? H * .6 : H * .2, sr = Math.min(W, H) * .1, al = g.createRadialGradient(sx, sy, sr * .5, sx, sy, sr * 3); al.addColorStop(0, lato ? '#ffd98acc' : '#fff8d0cc'); al.addColorStop(1, '#ffffff00'); g.fillStyle = al; g.fillRect(0, 0, W, H); g.fillStyle = lato ? '#ffe2a0' : '#fff6c4'; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill();
      const colle = (y, a, f, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 6) g.lineTo(x, H * y + Math.sin(x / W * 6.283 * f + a) * H * .05); g.lineTo(W, H); g.fill(); }; const C = lato ? ['#7a3f78', '#4c2a63', '#2c1b45'] : ['#8fcf8a', '#57ab6c', '#2f8058']; colle(.7, 0, 1, C[0]); colle(.79, 2, 2, C[1]); colle(.89, 4, 1, C[2]);
      g.strokeStyle = lato ? '#1d1330' : '#28465c'; g.lineWidth = 1.5; for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(0, H * (.2 + n * .085)); g.lineTo(W, H * (.2 + n * .085)); g.stroke(); }
      const r = Math.min(H * .042, W * .026); N.forEach((p, n) => { const x = X + W / 2 * (.12 + n * .19), y = H * (.2 + p * .55), q = lato ? '#fff3dc' : '#c4341a'; g.fillStyle = g.strokeStyle = q; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x + r * 1.15, y); g.lineTo(x + r * 1.15, y - H * .15); g.stroke(); g.beginPath(); g.ellipse(x, y, r * 1.35, r, -.35, 0, 7); g.fill(); });
    }; g.save(); meta(0); g.beginPath(); g.moveTo(W * .5, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(W * .5, H); g.clip(); meta(1); g.restore(); g.fillStyle = '#fbf5e6'; g.fillRect(W / 2 - 1.5, 0, 3, H);
  }
}
