// Che cosa succede fra uno scontro e l’altro: gli scontri senza fine, i pezzi da rubare, le stelle.
import { MARI, NAVI, CAPI, PEZZI, BASE } from './dati.js';
const { min, max, floor } = Math;
export const SCONTRI = 3; // per mare: due e poi il comandante
export const prossimo = (mare, n) => n === 2 ? { lista: MARI[mare].scorta, capo: MARI[mare].capo } : { lista: MARI[mare].scontri[n] };
const DA = { cutter: 0, brigantino: 1, brulotto: 3, bombarda: 2, fluyt: 1, galea: 3, fregata: 5, galeone: 6 }, SPECIALI = Object.keys(PEZZI).filter(k => !Object.values(BASE).includes(k));
const ADATTI = { cutter: ['pece', 'catene', 'mitraglia', 'latine'], fluyt: ['mitraglia', 'pece', 'carpentieri', 'scopamari'], galea: ['remi', 'rostro'], bombarda: ['fucilieri', 'pece', 'lunghi'] };
export function pezzoPer(k, r) { return k === 'brulotto' ? null : r.pick(ADATTI[k] || SPECIALI.filter(p => p !== 'remi' && p !== 'rostro')); }
// senza fine: scontro n (da 0). Ogni tre si cambia mare e arriva un comandante
export function infinita(n, r, giro) {
  const mare = giro[floor(n / 3) % 6], capo = n % 3 === 2; let s = 1.4 + n * .5 - (capo ? 2.2 + n * .16 : 0); const L = [], K = Object.keys(DA).filter(k => DA[k] <= n); if (!capo || s > 1) while (s > .7 && L.length < 4) { const F = K.filter(k => NAVI[k].peso <= s + .5); if (!F.length) break; const k = r.pick(F.slice(-4)); L.push([k, r() < .75 ? pezzoPer(k, r) : null]); s -= NAVI[k].peso; }
  return { mare, lista: L, capo: capo ? MARI[mare].capo : undefined };
}
// pezzi che si possono staccare dalle navi prese: quelli diversi da ciò che si ha già montato
export function bottino(prese, monta) { const S = []; for (const e of prese) for (const slot in BASE) { const k = e.monta[slot]; if (k !== BASE[slot] && monta[slot] !== k && !S.includes(k)) S.push(k); } return S.slice(0, 3); }
export const stelle = (persi, presoCapo) => persi === 0 && presoCapo ? 3 : persi <= 1 ? 2 : 1;
export const STELLE_INF = [[4, 8, 14], [3, 6, 11], [2, 5, 9]];
