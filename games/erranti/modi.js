// Come ci si fa amica ogni specie: le frasi del Quaderno. File puro.
import { SPECIE, CIBI } from './specie.js';
import { MAPPE } from './mappe.js';
export const MODI = {
  calma: ['Pazienza', 'Avvicinati mentre mangia. Quando alza la testa, fermati: lascia andare il dito.'],
  cibo: ['Un dono', 'Vuole qualcosa da mangiare. Cerca il cibo giusto nei dintorni e offriglielo.'],
  attesa: ['Restare immobili', 'Mettiti nei paraggi e non muoverti. Arriva da sola, se non la disturbi.'],
  orme: ['Seguirla', 'Corre avanti e si volta a guardare. Stalle dietro senza perderla di vista.'],
  nodi: ['Mani leggere', 'È rimasta impigliata. Tieni premuto per sciogliere, lascia quando trema.'],
  compagno: ['Una compagna in comune', 'Si avvicina solo se con te cammina qualcuno di cui si fida.'],
  prova: ['Dimostrare chi sei', 'Vuole vedere quanto resisti. Regge chi arriva in fondo a otto giri, o la stanca.'],
};
export const doveVive = id => { const s = SPECIE[id]; return s.dove ? MAPPE[s.dove].nome : ''; };
export const indizio = id => { const s = SPECIE[id], M = MODI[s.come]; if (s.da) return `È la ${SPECIE[s.da].nome} cresciuta. Succede ${dove2(SPECIE[s.da])}.`; if (!M) return 'Cammina con te dall’inizio.'; return M[1] + (s.come === 'cibo' ? ` Le piace: ${CIBI[s.mangia].toLowerCase()}.` : s.con ? ` Si fida di: ${s.con.map(k => SPECIE[k].nome).join(' o ')}.` : ''); };
export const dove2 = s => s.cresce ? (s.cresce[1] ? `${MAPPE[s.cresce[1]].nome}: ${s.cresce[2].toLowerCase()}` : s.cresce[2].toLowerCase()) : '';
