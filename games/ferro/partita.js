// Che cosa succede fra un'ondata e l'altra: le offerte, le ondate senza fine, le stelle.
import { PALLE, ORDINE, NEMICI, ZONE } from './dati.js';
const { max } = Math;
const COSTO = { sgherro: 1, scudo: 1.7, arciere: 1.6, lancia: 1.7, cavallo: 2.4, corazza: 3 }, DA = { sgherro: 0, scudo: 1, arciere: 1, lancia: 3, cavallo: 5, corazza: 6 };
export const CAPI = ZONE.map(z => z.capo);
// ondata n (da 0): ogni quattro un comandante, e le altre crescono
// a facile attacca uno per volta: andando avanti osano in due, in tre, in quattro
export function infinita(n, r, lv) { const foga = lv ? 0 : n >= 15 ? 3 : n >= 11 ? 2 : n >= 7 ? 1 : 0, spesa = 3.2 + n * (lv ? .95 : 1.15) + lv * .6 + (lv ? 0 : max(0, n - 8) * .7), L = []; if (n % 4 === 3) { const c = CAPI[((n - 3) / 4) % 6]; let s = (n - 3) * (lv ? .35 : .55); while (s > 1) { const k = r.pick(['sgherro', 'scudo', 'arciere']); L.push(k); s -= COSTO[k]; } return { lista: L, capo: c, foga }; } let s = spesa; const K = Object.keys(DA).filter(k => DA[k] <= n), tema = r.pick(K); while (s > .8 && L.length < (lv ? 14 : 20)) { const k = r() < .4 ? tema : r.pick(K); if (COSTO[k] > s + .4) { L.push('sgherro'); s -= 1; continue; } L.push(k); s -= COSTO[k]; } return { lista: L, foga }; }
// tre cose fra cui scegliere: una palla diversa, un oggetto da portare, e qualcosa per la prossima ondata
export function offerta(M, r, palle) { const altre = palle.filter(k => k !== M.palla), porta = r.shuffle(['lunga', 'corta', 'chiodi', 'leggeri', 'maglia'].filter(k => M.ha(k) < (k === 'lunga' || k === 'corta' ? 2 : 1))), usa = M.p.vita < M.max ? 'pane' : r.pick(['pece', 'sfida']); return [altre.length ? r.pick(altre) : porta.pop(), porta.pop(), usa]; }
export const stelle = (M, vinta) => !vinta ? 0 : M.s.persi <= 2 ? 3 : M.p.vita >= M.max / 2 ? 2 : 1;
export const STELLE_INF = [[6, 12, 20], [5, 10, 16], [4, 8, 13]];
export { PALLE, ORDINE, NEMICI };
