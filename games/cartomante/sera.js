// Le regole dello studio, senza disegno: giornate, tempo, stese, frasi fra cui scegliere, soldi. Si provano con node games/cartomante/prova.mjs.
import { lettura, ROVESCI } from '../../js/taro/letture.js';
import { TUTTE } from '../../js/taro/carte.js';
import { temi, TEMI, dire } from './temi.js';
import { CLIENTI } from './clienti.js';
export const STESE = { tre: { n: 'Tre carte', pos: ['Il passato', 'Il presente', 'L’avvenire'], min: 15, lire: 3 }, croce: { n: 'La croce', pos: ['L’inizio', 'Il punto più alto', 'Gli ostacoli', 'La fine'], min: 20, lire: 4 } };
export const LIV = { facile: { giorno: 62, libro: 4, spese: 9, frasi: 3, cassa: 10 }, medio: { giorno: 52, libro: 4, spese: 10, frasi: 3, cassa: 8 }, difficile: { giorno: 51, libro: 5, spese: 11, frasi: 4, cassa: 8 } };
export const GIORNI = 6, VISTE = 3;
export const cl = id => CLIENTI.find(c => c.id === id);
// chi viene, giorno per giorno: chi è già venuto torna due giorni dopo
export function calendario(r) {
  const N = r.shuffle(CLIENTI.filter(c => !c.med).map(c => c.id)), M = r.shuffle(CLIENTI.filter(c => c.med).map(c => c.id)), G = [[], [], [], [], [], []];
  const [a, b, c, d, e, f, g, h] = N; G[0] = [[a, 0], [b, 0], [c, 0]]; G[1] = [[d, 0], [M[0], 0], [e, 0]]; G[2] = [[a, 1], [f, 0], [b, 1]]; G[3] = [[c, 1], [d, 1], [g, 0]]; G[4] = [[M[1], 0], [e, 1], [h, 0]]; G[5] = [[f, 1], [g, 1], [h, 1]]; return G.map(x => r.shuffle(x));
}
export const segno = (m, x) => lettura(m, x.c, !!x.r).v;
// il consiglio finale: conta l'ultima carta; se non è né buona né cattiva, contano tutte insieme
export function consiglio(m, C) { const u = segno(m, C.at(-1)); if (u) return u; return Math.sign(C.reduce((n, x) => n + segno(m, x), 0)); }
export function pesca(r, m, n) { const L = []; while (L.length < n) { const c = r.pick(TUTTE), k = ROVESCI.includes(m) && r() < .35 && lettura(m, c, true) ? 1 : 0; if (!L.some(x => x.c === c) && temi(m, c, !!k).length) L.push({ c, r: k }); } return L; }
// le frasi: una giusta, una che parla della persona o della cosa sbagliata, le altre su temi che nella carta non ci sono
export function scelte(r, m, x, K, n = 3, usate = []) {
  const T = temi(m, x.c, !!x.r), k = T[0], i = r.int(0, 1), p = K.p, c = K.c, no = r.shuffle(Object.keys(TEMI).filter(q => !T.includes(q) && !vicini(q, T))), o = no.filter(q => !usate.includes(q)); const F = [{ k, i, e: 'si' }];
  for (const q of o.slice(0, n - 2)) F.push({ k: q, i: r.int(0, 1), e: 'carta' });
  // la persona sbagliata si accompagna a un tema qualunque fra quelli in gioco: due frasi sullo stesso tema non dicono qual è quello giusto
  const z = r.pick(F); for (const f of F) f.t = dire(f.k, K.g, f.i, p, c); F.push({ k: z.k, t: dire(z.k, K.g, 1 - z.i, K.px, K.cx), e: 'fatto' }); return r.shuffle(F);
}
// temi che si toccano: non si mettono mai uno accanto all'altro come giusto e sbagliato
const GR = [['riuscita', 'gioia', 'denaro'], ['perdita', 'dolore'], ['perdita', 'ostacolo'], ['lite', 'dolore'], ['dubbio', 'ostacolo'], ['aiuto', 'amore'], ['notizia', 'cambio'], ['progetto', 'inizio'], ['prudenza', 'dubbio'], ['verita', 'notizia'], ['forza', 'riuscita'], ['progetto', 'dubbio'], ['gioia', 'amore'], ['radici', 'amore']];
const vicini = (q, T) => GR.some(g => g.includes(q) && g.some(x => x !== q && T.includes(x)));
// paga: quanto è stato detto giusto, più la mancia se torna tutto
export function paga(st, ok, n) { const L = STESE[st].lire; return ok === n ? L + 2 : ok >= n * .66 ? L : ok >= n * .34 ? Math.floor(L / 2) : 0; }
