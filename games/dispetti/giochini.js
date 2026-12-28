// Affari e dispetti: le tre prove del luna park. Dodici secondi, un dito. Chi non fa niente prende zero.
import { icona, testo, ret, elli, fil, lin, poli } from './disegno.js';
const { sin, cos, PI, max, min, floor, hypot } = Math, TAU = PI * 2;
export const PROVE = [
  { n: 'Palloncini', t: 'Tocca i palloncini prima che volino via: ognuno vale il numero che porta. Quelli neri tolgono 10 punti.' },
  { n: 'Lo scavo', t: 'Per tre secondi vedi dove sono sepolte le pietre. Poi hai sei colpi di pala: ricordi dove?' },
  { n: 'Pioggia di monete', t: 'Tieni il dito sul cesto e spostalo: monete 3, pietre preziose 10. I sassi tolgono 8.' },
];
export class Giochino {
  constructor(k, r, suono) { Object.assign(this, { k, r, suono, p: 0, t: 0, T: 12, via: false, fatto: false, L: [], nasce: 0, su: [], toccato: false }); if (k === 1) { this.T = 16; const v = r.shuffle([25, 18, 18, 14, 14, 11, ...Array(14).fill(0)]); this.L = v.map((v, i) => ({ v, i, ap: 0 })); this.colpi = 6; } if (k === 2) this.x = null; }
  parti() { this.via = true; }
  get punti() { return max(0, min(100, Math.round(this.p))); }
  piu(n, x, y) { this.p = max(0, this.p + n); this.su.push({ x, y, t: 0, s: (n > 0 ? '+' : '') + n, c: n > 0 ? '#ffe08a' : '#ff8a72' }); this.suono(n > 0 ? 'oro' : 'no'); }
  frame(g, w, h, dt, now) {
    this.w = w; this.h = h; if (this.via && !this.fatto) { this.t += dt; if (this.t >= this.T) this.fatto = true; } const cielo = g.createLinearGradient(0, 0, 0, h); const [a, b] = [['#5aa9d6', '#d8eef2'], ['#8a6a48', '#5d432c'], ['#31456e', '#8d6fb0']][this.k]; cielo.addColorStop(0, a); cielo.addColorStop(1, b); ret(g, cielo, 0, 0, w, h); [this.pall, this.scavo, this.pioggia][this.k].call(this, g, w, h, this.via && !this.fatto ? dt : 0, now);
    ret(g, '#0a1c1dcc', 10, 10, w - 20, 34, 9); testo(g, `${this.punti} punti`, 24, 27, 20, '#ffd23f', 'left'); const q = 1 - this.t / this.T; ret(g, '#ffffff33', w * .45, 23, w * .55 - 30, 8, 4); ret(g, q > .3 ? '#5fe0b0' : '#ff5a3c', w * .45, 23, max(4, (w * .55 - 30) * q), 8, 4);
    for (const s of this.su) { s.t += dt; g.globalAlpha = max(0, 1 - s.t * 1.3); testo(g, s.s, s.x, s.y - s.t * 40, 24, s.c); } g.globalAlpha = 1; this.su = this.su.filter(s => s.t < .8);
  }
  pall(g, w, h, dt, now) {
    for (let i = 0; i < 4; i++) { g.globalAlpha = .8; elli(g, '#fff', (i * 137 + now * 9) % (w + 120) - 60, 90 + i * 60, 40, 13); elli(g, '#fff', (i * 137 + now * 9) % (w + 120) - 40, 80 + i * 60, 22, 14); } g.globalAlpha = 1; ret(g, '#6fae4e', 0, h - 26, w, 26);
    if (dt) { this.nasce -= dt; if (this.nasce <= 0) { this.nasce = .36; const z = this.r(), v = z < .16 ? -10 : z < .6 ? 4 : z < .88 ? 8 : 15; this.L.push({ x: 34 + this.r() * (w - 68), y: h + 40, v, f: this.r() * 9, s: ({ '-10': 105, 4: 95, 8: 135, 15: 190 })[v] * (.85 + this.t * .035), m: { '-10': 25, 4: 29, 8: 25, 15: 21 }[v] }); } }
    for (const b of this.L) { b.y -= b.s * dt; b.x0 = b.x + sin(now * 2 + b.f) * 9; const c = { '-10': '#2b2730', 4: '#6cc4ff', 8: '#ff79b0', 15: '#ffc233' }[b.v]; lin(g, '#ffffffaa', 1.4, () => { g.moveTo(b.x0, b.y + b.m); g.quadraticCurveTo(b.x0 + 5, b.y + b.m + 14, b.x0, b.y + b.m + 28); }); elli(g, c, b.x0, b.y, b.m, b.m * 1.15); poli(g, c, [b.x0 - 4, b.y + b.m * 1.3], [b.x0, b.y + b.m * 1.08], [b.x0 + 4, b.y + b.m * 1.3]); elli(g, '#ffffff66', b.x0 - b.m * .35, b.y - b.m * .45, b.m * .22, b.m * .32); testo(g, b.v, b.x0, b.y + 1, 17, b.v < 0 ? '#ff8a72' : '#17292b'); } this.L = this.L.filter(b => !b.via && b.y > -50);
  }
  cella(i) { const c = 5, m = 12, l = min((this.w - 2 * m) / c, (this.h - 100) / 4), x0 = (this.w - l * c) / 2, y0 = 60; return [x0 + (i % c) * l, y0 + floor(i / c) * l, l]; }
  scavo(g, w, h, dt, now) {
    const vede = this.t < 3; for (const b of this.L) { const [x, y, l] = this.cella(b.i); ret(g, '#00000033', x + 4, y + 6, l - 6, l - 6, 10); ret(g, b.ap || vede ? '#4a3422' : '#a37c50', x + 3, y + 3, l - 6, l - 6, 10); if (!b.ap && !vede) { elli(g, '#b98f60', x + l * .5, y + l * .42, l * .3, l * .2); elli(g, '#8f6a42', x + l * .3, y + l * .7, 3); elli(g, '#8f6a42', x + l * .7, y + l * .65, 4); } if ((b.ap || vede) && b.v) { icona(g, b.v > 20 ? 'cut-diamond' : b.v > 15 ? 'emerald' : 'rupee', x + l / 2, y + l * .42, l * .52, b.v > 20 ? '#dff6ff' : b.v > 15 ? '#6fe0a0' : '#ff8a72'); testo(g, b.v, x + l / 2, y + l * .8, 16, '#fff3d6'); } else if (b.ap) { lin(g, '#c99c6a', 4, () => { g.moveTo(x + l * .35, y + l * .35); g.lineTo(x + l * .65, y + l * .65); g.moveTo(x + l * .65, y + l * .35); g.lineTo(x + l * .35, y + l * .65); }); } }
    const [, y, l] = this.cella(15); testo(g, vede ? 'Guarda bene' : `Colpi di pala: ${this.colpi}`, w / 2, min(h - 18, y + l + 20), 19, '#fff3d6');
  }
  pioggia(g, w, h, dt, now) {
    for (let i = 0; i < 40; i++) elli(g, '#ffffff55', (i * 97.3) % w, (i * 53.7) % (h * .7), 1.2); if (dt) { this.nasce -= dt; if (this.nasce <= 0) { this.nasce = .27; const z = this.r(), k = z < .27 ? 's' : z < .86 ? 'm' : 'd'; this.L.push({ k, x: 24 + this.r() * (w - 48), y: -20, v: (k === 'd' ? 270 : 190) * (.9 + this.t * .035) }); } }
    const X = this.x ?? w / 2, Y = h - 44; for (const b of this.L) { const p = b.y; b.y += b.v * dt; if (b.k === 'm') { elli(g, '#b8862a', b.x, b.y, 12, 12); elli(g, '#ffd23f', b.x, b.y - 1, 10.5, 10.5); testo(g, '3', b.x, b.y, 14, '#8a5f12'); } else if (b.k === 'd') icona(g, 'cut-diamond', b.x, b.y, 28, '#bff0ff'); else { elli(g, '#6d675f', b.x, b.y, 13, 11); elli(g, '#8d877c', b.x - 3, b.y - 3, 6, 4); } if (this.x !== null && p < Y - 10 && b.y >= Y - 10 && Math.abs(b.x - X) < 36) { b.via = 1; this.piu({ m: 3, d: 10, s: -8 }[b.k], X, Y - 30); } } this.L = this.L.filter(b => !b.via && b.y < h + 20);
    g.globalAlpha = this.x === null ? .55 : 1; poli(g, '#a06a38', [X - 37, Y - 12], [X + 37, Y - 12], [X + 27, Y + 24], [X - 27, Y + 24]); for (let i = 0; i < 3; i++) lin(g, '#7d4f28', 2, () => { g.moveTo(X - 34 + i * 3, Y - 2 + i * 9); g.lineTo(X + 34 - i * 3, Y - 2 + i * 9); }); ret(g, '#c48a50', X - 40, Y - 16, 80, 8, 4); g.globalAlpha = 1; if (this.x === null) testo(g, 'Metti il dito sul cesto', w / 2, Y - 40, 18, '#fff3d6');
  }
  giu(x, y) {
    if (!this.via || this.fatto) return; if (this.k === 0) { let b = null, m = 1e9; for (const q of this.L) { const d = hypot(q.x0 - x, q.y - y); if (d < q.m + 13 && d < m) { m = d; b = q; } } if (b) { b.via = 1; this.piu(b.v, b.x0, b.y); } }
    else if (this.k === 1) { if (this.t < 3) return; for (const b of this.L) { const [a, c, l] = this.cella(b.i); if (!b.ap && x > a && x < a + l && y > c && y < c + l) { b.ap = 1; this.colpi--; if (b.v) this.piu(b.v, a + l / 2, c + l / 2); else this.suono('colpo'); if (!this.colpi) this.T = min(this.T, this.t + .8); } } } else this.x = max(38, min(this.w - 38, x));
  }
  muovi(x) { if (this.via && this.k === 2 && this.x !== null) this.x = max(38, min(this.w - 38, x)); }
}
