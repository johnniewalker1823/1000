// La classifica sempre in vista, su tela. Riusabile: riceve righe già in ordine e fa scorrere chi sale e chi scende.
//  righe: [{ id, nome, c: colore, q: testo a destra, io, giu: è fuori in questo momento, volti: [disegna(g, x, y, r)] }]
import { font } from '../../js/util.js';
export class Classifica {
  constructor() { this.pos = new Map(); this.box = [0, 0, 0, 0]; }
  // si vedono le prime n; se chi gioca è più giù prende l'ultima riga, con il suo posto vero
  disegna(g, righe, x, y, w, dt, n = 4) {
    const h = 25, io = righe.findIndex(r => r.io), L = righe.slice(0, n).map((r, i) => [r, i]); if (io >= n) L[n - 1] = [righe[io], io]; this.box = [x, y, w, L.length * h + 8]; g.fillStyle = 'rgba(24,34,48,.74)'; g.beginPath(); g.roundRect(x, y, w, L.length * h + 8, 11); g.fill();
    const visti = new Set(); L.forEach(([r, posto], j) => {
      const Y1 = y + 4 + j * h, da = this.pos.get(r.id) ?? Y1, Y = Math.abs(da - Y1) < .5 ? Y1 : da + (Y1 - da) * (1 - Math.exp(-dt * 9)); this.pos.set(r.id, Y); visti.add(r.id); const m = Y + h / 2; if (r.io) { g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(x + 3, Y + .5, w - 6, h - 1, 8); g.fill(); }
      g.globalAlpha = r.giu ? .5 : 1; g.textBaseline = 'middle'; g.textAlign = 'center'; g.font = font(14, 700); g.fillStyle = '#cfd8e2'; g.fillText(posto + 1, x + 12, m + 1); r.volti.forEach((v, k) => v(g, x + 31 + k * 15, m, 10.5)); const nx = x + 46 + (r.volti.length - 1) * 15; g.textAlign = 'right'; g.fillStyle = '#fff'; g.font = font(14, 700); g.fillText(r.q, x + w - 8, m + 1); g.textAlign = 'left'; g.fillStyle = r.c; g.font = font(14, 700); g.fillText(r.nome, nx, m + 1); g.globalAlpha = 1;
    }); for (const k of this.pos.keys()) if (!visti.has(k)) this.pos.delete(k);
  }
}
