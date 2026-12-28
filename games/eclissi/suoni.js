// I suoni: programmi per il piccolo chip di sid.js, scritti da noi e regolati a orecchio e a numeri sul carattere di quelli di allora (rumore grave per i passi, triangolo per la campanella, dente di sega per l'urlo). La melodia del titolo è nostra.
import { TRI, SEGA, IMP, RUM, nota } from './sid.js';
const cl = h => h / 16; // il rumore avanza sedici volte per ogni giro dell'oscillatore
// un colpo di rumore breve: passo di piede, zoccolo, zampa. h altezza, d durata in sessantesimi
const passo = (h, d) => (n, V) => { if (!n) V[0].set({ w: RUM, f: cl(h), adsr: [2, 2, 10, 3], gate: true, vol: 1.1 }); if (n === d) V[0].set({ gate: false }); };
const campana = f => (n, V) => { if (!n) { V[0].set({ w: TRI, f, adsr: [0, 9, 0, 9], gate: true, vol: .8 }); V[1].set({ w: TRI, f: f * 2.01, adsr: [0, 5, 0, 5], gate: true, vol: .14 }); } };
const lancio = (da, a, q) => (n, V) => { if (!n) V[0].set({ w: RUM, adsr: [4, 9, 9, 9], gate: true, vol: .75 }); V[0].set({ f: cl(da * (a / da) ** Math.min(1, n / q)) }); if (n === q) V[0].set({ gate: false }); };
const colpo = (f, d) => (n, V) => { if (!n) { V[0].set({ w: IMP, pw: .5, f, adsr: [0, 6, 0, 6], gate: true, vol: 1 }); V[1].set({ w: RUM, f: cl(3000), adsr: [0, 3, 0, 3], gate: true, vol: .3 }); } if (n < d) V[0].set({ f: f * (1 - n * .012) }); };
export const SUONI = {
  turno0: [.62, campana(622), .8], turno1: [.62, campana(330), .9],
  piede1: [.09, passo(780, 1), .7], piede2: [.09, passo(520, 1), .7], grosso1: [.13, passo(700, 3), .9], grosso2: [.13, passo(310, 3), 1], zoccolo1: [.08, passo(930, 1), .7], zoccolo2: [.08, passo(480, 1), .7], zampa1: [.07, passo(720, 1), .6], zampa2: [.07, passo(370, 1), .7],
  ala1: [.1, passo(2000, 4), .4], ala2: [.1, passo(2550, 4), .4],
  battito: [.2, (n, V) => { if (!n) V[0].set({ w: RUM, f: cl(1400), adsr: [7, 2, 13, 3], gate: true, vol: .7 }); if (n === 7) V[0].set({ gate: false }); }, .8],
  striscia: [.13, (n, V) => { if (!n) V[0].set({ w: SEGA, f: 71, adsr: [7, 1, 12, 2], gate: true, vol: .9 }); if (n === 5) V[0].set({ gate: false }); }, .8], sibila: [.12, (n, V) => { if (!n) V[0].set({ w: SEGA, f: 119, adsr: [6, 1, 12, 2], gate: true, vol: .8 }); if (n === 4) V[0].set({ gate: false }); }, .7],
  lancio: [.75, lancio(5400, 2700, 42), .7], lampo: [.4, lancio(6400, 3400, 22), .7],
  lama: [.15, (n, V) => { if (!n) V[0].set({ w: RUM, f: cl(9000), adsr: [7, 1, 13, 2], gate: true, vol: .9 }); if (n === 7) V[0].set({ gate: false }); }, .8],
  urlo: [.8, (n, V) => { if (!n) V[0].set({ w: SEGA, adsr: [9, 4, 11, 3], gate: true, vol: .55 }); V[0].set({ f: 1580 + Math.sin(n * 1.1) * 35 }); if (n === 45) V[0].set({ gate: false }); }, .7],
  scoppio: [1.05, (n, V) => { if (!n) { V[0].set({ w: RUM, adsr: [9, 8, 11, 9], gate: true, vol: 1 }); V[1].set({ w: RUM, adsr: [9, 8, 9, 9], gate: true, vol: .5 }); } V[0].set({ f: cl(11000 - n * 60) }); V[1].set({ f: cl(2400 - n * 12) }); if (n === 40) { V[0].set({ gate: false }); V[1].set({ gate: false }); } }, .9],
  preso0: [.24, colpo(118, 9), 1], preso1: [.26, colpo(910, 9), .75], cade0: [.5, (n, V) => { colpo(118, 9)(n, V); if (n === 9) V[2].set({ w: IMP, pw: .5, f: 78, adsr: [0, 8, 0, 8], gate: true, vol: .8 }); }, 1], cade1: [.5, (n, V) => { colpo(910, 9)(n, V); if (n === 9) V[2].set({ w: IMP, pw: .5, f: 610, adsr: [0, 8, 0, 8], gate: true, vol: .8 }); }, .8],
  // il teletrasporto: una scala di impulsi che sale a gradini uguali
  tele: [1.4, (n, V) => { const k = n / 5 | 0; if (k > 15) return V[0].set({ gate: false }); if (n % 5 === 0) V[0].set({ w: TRI, f: 520 + k * 32, adsr: [0, 3, 0, 3], gate: true, vol: .9 }); else if (n % 5 === 3) V[0].set({ gate: false }); }, .8],
  scelgo: [.06, (n, V) => { if (!n) V[0].set({ w: TRI, f: 880, adsr: [0, 2, 0, 2], gate: true, vol: .5 }); }, .5], no: [.14, (n, V) => { if (!n) V[0].set({ w: IMP, pw: .5, f: 92, adsr: [0, 4, 0, 4], gate: true, vol: .7 }); }, .6],
  vince: [3.4, (n, V) => { const A = [48, 55, 60, 64, 67, 72], k = n / 7 | 0; if (n % 7 === 0 && k < 6) V[k % 3].set({ w: SEGA + 0, f: 440 * 2 ** ((A[k] - 69) / 12), adsr: [2, 10, 11, 11], gate: true, vol: .55 }); if (n > 45 && n < 150) V.forEach((v, i) => v.set({ vol: .42 + .12 * Math.sin(n * .5 + i) })); if (n === 150) V.forEach(v => v.set({ gate: false })); }, .8],
  perde: [2.4, (n, V) => { const A = [60, 56, 53, 48], k = n / 14 | 0; if (n % 14 === 0 && k < 4) V[k % 3].set({ w: IMP, pw: .3, f: 440 * 2 ** ((A[k] - 69) / 12), adsr: [2, 10, 8, 10], gate: true, vol: .5 }); if (n === 90) V.forEach(v => v.set({ gate: false })); }, .8],
};
// chi fa quale passo, e ogni quanti sessantesimi di cammino
export const PASSI = { cavaliere: ['piede', 10], arciera: ['piede', 10], golem: ['grosso', 11], unicorno: ['zoccolo', 6], mago: ['piede', 11], valchiria: ['ala', 5], genio: ['ala', 5], fenice: ['battito', 19], goblin: ['piede', 9], manticora: ['zampa', 6], banshee: ['ala', 5], troll: ['grosso', 11], basilisco: ['sibila', 19], mutaforma: ['ala', 5], drago: ['striscia', 19], strega: ['piede', 11], terra: ['grosso', 11], acqua: ['striscia', 19], aria: ['ala', 5], fuoco: ['battito', 19] };
export const ARMI = { spada: 'lama', clava: 'lama', urlo: 'urlo', scoppio: 'scoppio', raggio: 'lampo', sguardo: 'lampo', fulmine: 'lampo' };
// ---------- la melodia del titolo, nostra: modo frigio, basso che cammina, voce che risponde. Trentadue battute da mezzo secondo e poco più
const BASSO = [40, 40, 47, 40, 41, 41, 48, 41, 38, 38, 45, 38, 40, 47, 52, 47], CANTO = [[0, 64, 3], [3, 65, 1], [4, 67, 2], [6, 65, 2], [8, 62, 3], [11, 64, 1], [12, 59, 4], [16, 64, 2], [18, 67, 2], [20, 69, 3], [23, 67, 1], [24, 65, 2], [26, 62, 2], [28, 64, 4], [32, 71, 3], [35, 69, 1], [36, 67, 2], [38, 69, 2], [40, 65, 3], [43, 64, 1], [44, 62, 4], [48, 64, 2], [50, 65, 1], [51, 67, 1], [52, 65, 2], [54, 62, 2], [56, 64, 8]];
const Q = 16; export const TEMA = [64 * Q / 60 + 1.2, (n, V) => {
  const b = n / Q | 0, r = n % Q; if (b >= 64) { if (!r) V.forEach(v => v.set({ gate: false })); return; }
  if (!r) V[0].set({ w: IMP, pw: .22, f: nota(BASSO[b % 16]), adsr: [0, 8, 4, 5], gate: true, vol: .75 }); if (r === Q - 3) V[0].set({ gate: false });
  for (const [s, m, d] of CANTO) { if (b === s && !r) V[1].set({ w: SEGA, f: nota(m), adsr: [3, 9, 9, 8], gate: true, vol: .5 }); if (b === s + d - 1 && r === Q - 2) V[1].set({ gate: false }); if (b >= s && b < s + d && d > 1) V[1].set({ f: nota(m + Math.sin((n - s * Q) * .55) * Math.min(.18, (n - s * Q) * .004)) }); }
  if (b % 2 === 1 && !r) V[2].set({ w: RUM, f: cl(b % 4 === 3 ? 7800 : 3800), adsr: [0, 4, 0, 4], gate: true, vol: .35 }); if (b % 2 === 0 && !r) V[2].set({ w: TRI, f: nota(BASSO[b % 16] + 12), adsr: [0, 7, 0, 6], gate: true, vol: .5 }); if (r === 6) V[2].set({ gate: false });
}];
