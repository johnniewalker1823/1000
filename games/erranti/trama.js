// Lo stato dell’avventura e le sue regole. File puro.
import { TAPPE, LOTTE, DOVE, PAROLE, CIAO, VERSI, G } from './storia.js';
import { MAPPE, passaggio } from './mappe.js';
import { SPECIE } from './specie.js';
export const ORE = { alba: 'Alba', giorno: 'Giorno', sera: 'Sera', notte: 'Notte' };
export const nuovo = () => ({ t: 0, seg: {}, fatto: {}, versi: [], amiche: {}, squadra: [], viste_: {}, note: {}, cibo: {}, ora: 'giorno', mappa: 'riva', x: 15, y: 18.6, viste: ['riva'], vinte: {}, perse: {}, detto: '', min: 0, lotta: null, doni: {}, spavento: {} });
const I = Object.fromEntries(TAPPE.map((t, i) => [t.id, i]));
export const tappa = S => TAPPE[S.t] || null, finita = S => S.t >= TAPPE.length, cap = S => (tappa(S) || TAPPE.at(-1)).cap, quante = S => Object.keys(S.amiche).length;
export const aperta = (S, p) => !p.serve || !!S.fatto[p.serve];
export function gente(S, mappa) { const O = []; for (const id in DOVE) for (const [m, posto, da, a] of DOVE[id]) if (m === mappa && S.t >= I[da] && (!a || S.t <= I[a])) { const p = typeof posto === 'string' ? MAPPE[m].posti[posto] : posto; if (id === 'osanna' && m === 'altroprato' && S.t > I.cima) continue; O.push({ id, x: p[0], y: p[1] }); break; } return O; }
// la mandria: [centro x, y, quante, capofila]
export function mandria(S, m) { const t = S.t; if (m === 'lago' && t <= I.registro) return [...MAPPE.lago.posti.mandria, 11, 1]; if (m === 'cava' && t <= I.gelo) return [...MAPPE.cava.posti.malate, 4, 0]; if (m === 'ghiaccio' && t >= I.gelo && t <= I.capofila) return [...MAPPE.ghiaccio.posti.mandria, 9, 1]; if (m === 'viavecchia' && t >= I.bivio1 && t <= I.cima) return [8, 24.6, 5, 0]; if (m === 'altroprato' && t >= I.cima) return [...MAPPE.altroprato.posti.mandria, 12, t < I.autunno ? 1 : 0]; if (m === 'riva' && t >= I.autunno) return [22, 19.6, 5, 0]; return null; }
export function meta(S) {
  const T = tappa(S); if (!T) return null; const verso = (m, x, y, o) => { if (m === S.mappa) return { x, y, ...o }; const p = passaggio(S.mappa, m, q => aperta(S, q)); return p ? { x: p.x + p.w / 2, y: p.y + p.h / 2, porta: p } : null; };
  if (T.ora && S.ora !== T.ora && S.mappa === T.in) return { x: MAPPE[T.in].posti.fuoco[0], y: MAPPE[T.in].posti.fuoco[1], fuoco: 1 };
  if (T.p) return verso(T.in, T.p[0], T.p[1], { punto: 1 }); const g = gente(S, T.in).find(q => q.id === T.chi); return g ? verso(T.in, g.x, g.y, { chi: g.id }) : null;
}
export function parole(S, id) { let t = null; for (const [da, x] of PAROLE[id] || []) if (I[da] <= S.t) t = x; return t || CIAO[id] || `${id}/calmo: Buona strada, Noa.`; }
export const dono = (S, id) => S.doni[id] ? `${id}/calmo: ${LOTTE[id].dono}` : null;
export const manca = S => { const T = tappa(S); return T?.n && quante(S) < T.n ? T.n - quante(S) : 0; };
export const fa = (S, f) => { if (!f) return; if (f.amica) amica(S, f.amica); if (f.cibo) S.cibo[f.cibo] = (S.cibo[f.cibo] || 0) + 2; if (f.ora) S.ora = f.ora; if (f.quaderno) S.quaderno = 1; if (f.cresce && S.amiche.errina) cresci(S, 'errina'); };
export function amica(S, id) { S.amiche[id] = S.mappa; S.viste_[id] = 2; if (S.squadra.length < 5) S.squadra.push(id); }
export const vista = (S, id) => { S.viste_[id] ||= 1; };
// chi può crescere adesso, in questo luogo
export const pronte = S => S.squadra.filter(id => SPECIE[id].cresce?.[1] === S.mappa && !S.amiche[SPECIE[id].cresce[0]] && !S.note['no' + id]);
export function cresci(S, id) { const a = SPECIE[id].cresce?.[0] || 'errante'; delete S.amiche[id]; S.amiche[a] = S.mappa; S.viste_[a] = 2; const i = S.squadra.indexOf(id); if (i >= 0) S.squadra[i] = a; return a; }
SPECIE.errina.cresce = ['errante', '', 'Camminando con la sua mandria'];
export function avanza(S) {
  const T = tappa(S); if (!T) return; if (T.apre) S.fatto[T.apre] = 1; if (VERSI[T.apre] && !S.versi.includes(T.apre)) S.versi.push(T.apre); fa(S, T.fa); fa(S, T.fa2); S.t++; S.detto = '';
  if (T.id === 'cima' && S.seg.lascia) { delete S.amiche.errante; S.squadra = S.squadra.filter(k => k !== 'errante'); } if (T.id === 'autunno' && !S.amiche.errante) { S.amiche.errante = 'riva'; S.viste_.errante = 2; if (S.squadra.length < 5) S.squadra.push('errante'); }
}
// la squadra che scende in campo: le prime n scelte
export const inCampo = (S, n) => S.squadra.filter(k => S.amiche[k]).slice(0, n);
export const quanteServono = (S, k) => k === 'livia1' ? 2 : LOTTE[k].prova ? 2 : LOTTE[k].reg === 'schiera' ? 5 : LOTTE[k].reg === 'capofila' ? 4 : LOTTE[k].sq ? Math.min(4, LOTTE[k].sq.length) : 4;
export const LIV = ['facile', 'medio', 'difficile'];
export { G, LOTTE, TAPPE, I };
