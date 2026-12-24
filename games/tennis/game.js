import { Quindici, C } from '../../js/rete.js';
const F = { terra: { fuori: '#8a4a2c', campo: '#c8683c', e: .76, att: .78, kick: 2.4 }, erba: { fuori: '#2f7040', campo: '#4c9a50', e: .66, att: .9, kick: 1.2 }, cemento: { fuori: '#2a5a4c', campo: '#3a6ea8', e: .73, att: .84, kick: 1.9 } };
export default class extends Quindici {
  constructor(api) { const f = F[api.opt.fondo] || F.terra; super(api, { L: 11.89, A: 4.115, h: .95, eff: 5, vel: 5.1, rag: 1.5, v: [15, 31], vs: [24, 52], serv: 6.4, fin: .3, alt: 1.5, bas: .25, min: .8, fondo: 12.6, lob: 2, er: [.17, .11, .07], ritmo: 1, rp: .13, cp: '#e8f04a', suono: 'kick', avanza: true, cam: { cb: 15, vic: .74, hor: -.02 }, ...f }); }
  campo() { const K = this.K, A = K.A, L = K.L; this.quad(-9, -L - 7, 9, L + 7, K.fuori); this.quad(-A * 1.333, -L, A * 1.333, L, K.campo); this.linea([[-A, -L, -A, L], [A, -L, A, L], [-A * 1.333, -L, -A * 1.333, L], [A * 1.333, -L, A * 1.333, L], [-A * 1.333, -L, A * 1.333, -L], [-A * 1.333, L, A * 1.333, L], [-A, -6.4, A, -6.4], [-A, 6.4, A, 6.4], [0, -6.4, 0, 6.4]]); }
}
