// Una sola cosa sbagliata per sogno. Compare in silenzio dopo qualche secondo: non serve a passare e non fa perdere.
import { ret, vela, vert, TELA_NUMERI as Z } from './tela.js';
const { sin, cos, min, max, floor, PI } = Math, sag = (T, x, y, h, c) => { T.oval(x, y - h * .87, h * .12, h * .13, c); T.poli([[x - h * .1, y - h * .74], [x + h * .1, y - h * .74], [x + h * .14, y - h * .35], [x + h * .1, y], [x + h * .02, y], [x, y - h * .32], [x - h * .03, y], [x - h * .11, y], [x - h * .14, y - h * .35]], c); };
export const STONATURE = {
  corsia: [5, (T, P, s, q) => sag(T, 78, 171, 74, vela(P.m[0], q * .8))],                                       // un'ombra sul muro, e nessuno che la faccia
  cappotti: [4, (T, P, s, q) => { if (q > .5) for (const d of [-4, 4]) { T.caps(284 + d, 164, 2, 284 + d, 171, 2, P.rosso); T.caps(284 + d, 171, 2, 287 + d, 171, 1.6, P.rosso); } }], // un cappotto ha i calzini di Nora
  cassettone: [3, (T, P, s, q) => { if (q > 0 && !(s.fin > 0)) { const h = floor(q * 50); T.area(265, 56 - h, 309, 56, null, (x, y, c) => c === P.l[1] ? c : ret([P.n[3], P.s[2], 12], (y - 10) / 40, x, y)); } }], // alla finestra è mezzogiorno
  tavola: [4, (T, P, s, q) => { if (q > .3) { T.oval(96, 124, 3, 3.5, 1); T.rect(94, 127, 5, 8, 1); T.rect(94, 133, 11, 2, 1); T.rect(103, 134, 2, 11, 1); } }], // qualcuno si è seduto laggiù
  telefono: [4, (T, P, s, q) => { sag(T, 148, 149, 88, vela(P.m[1], q)); T.caps(148, 88, 4, 160, 78, 3, vela(P.m[1], q)); T.caps(157, 70, 3, 158, 82, 3, vela(P.m[1], q)); }], // nella luce, qualcuno risponde
  tetti: [3, (T, P, s, q) => { if (q > .4 && !(s.lampo > 0)) { T.oval(311, 88, 3, 3.5, 0); T.rect(307, 91, 9, 11, 0); } }],
  stiro: [4, (T, P, s, q) => { for (const d of [0, 1]) { const x = d ? 270 : 216, k = d ? 1 : -1, a = 1.3 - q * 2.1 + sin(s.t * .9) * .06; T.caps(x, 42, 7, x + k * cos(a) * 30, 42 + sin(a) * 30, 5, 1); T.caps(x, 42, 6, x + k * cos(a) * 30, 42 + sin(a) * 30, 4, P.t.slice(1, 4)); } }], // il panno steso alza le maniche
  biblioteca: [3, (T, P, s, q) => { const x = 34 + q * 34; T.rect(32, 5, 12, 24, P.w[0]); T.rect(x - 1, 6, 9, 23, 1); T.rect(x, 7, 7, 22, P.b[1]); T.rect(x, 11, 7, 1, P.w[4]); }], // un libro si allontana
  attesa: [0, (T, P, s) => { const n = max(0, 10 - floor(s.t / 1.6)), c = { '#': P.l[2] }; T.punti(Z[floor(n / 10)], 125, 70, c); T.punti(Z[n % 10], 133, 70, c); }], // conta all'indietro da dieci
  galleria: [6, (T, P, s, q) => { if (q > 0) T.area(164, 34, 198, 82, null, (x, y, c) => vela(P.w[y > 60 ? 1 : 2], q)(x, y, c)); }], // il ritratto se n'è andato
  salotto: [4, (T, P, s, q) => { const w = 9 * q; T.rect(238, 118, 12, 14, 1); T.rect(239, 119, 10, 13, P.b[2]); T.rect(239, 119, w, 13, P.l[3]); if (q > .8) T.rect(242, 123, 2, 9, 1); }], // una porta alta un dito
  sartoria: [0, (T, P, s) => { const q = max(0, min(1, (s.t - 2) / 3)); for (let x = 0; x < 1240; x += 372) { const y = 52 - q * 16 - sin(s.t * .8 + x) * 2; T.oval(x + 30, y, 12, 13, 1); T.oval(x + 30, y, 11, 12, ret2(P.r, x + 30, y)); } }], // le teste non sono attaccate
  orologio: [0, (T, P, s) => { const a = -s.t * .5 - PI / 2, b = -s.t * .06; T.caps(160, 96, 1.6, 160 + cos(a) * 46, 96 + sin(a) * 46, 1, 1); T.caps(160, 96, 2.4, 160 + cos(b) * 28, 96 + sin(b) * 28, 1.6, 1); T.oval(160, 96, 4, 4, P.rosso[1]); }], // gira all'indietro
  neve: [2.5, (T, P, s) => { const n = floor((s.t - 2.5) * 1.6); for (let i = 0; i < min(18, n); i++) T.oval(300 - i * 15, 184 + (i % 2) * 5, 4, 1.6, P.n[2]); }], // orme di nessuno
  persiane: [4, (T, P, s, q) => { if (q > .5 && s.t % 5 > .2) { T.metti(264, 140, 1); T.metti(265, 140, 1); T.metti(264, 139, 12); } }], // chi dorme nel letto apre gli occhi
};
const ret2 = (R, x, y) => (u, v) => ret(R, .5 - (u - x) / 28 - (v - y) / 26, u, v);
export const stona = (T, P, id, s) => { const r = STONATURE[id]; if (r && s.t >= r[0]) r[1](T, P, s, min(1, (s.t - r[0]) / 2.5)); };
