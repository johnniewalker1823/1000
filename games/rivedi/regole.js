// Le scelte e i voti della carta a memoria, senza disegno: si provano a migliaia con node (prova.mjs).
import { FIGURE } from '../specchio/figure.js';
import { TUTTE, mag, num, nome } from '../../js/taro/carte.js';
import { lettura } from '../../js/taro/letture.js';
import { DETT } from './dettagli.js';
import { AUT, SENSI } from './significati.js';
const mix = (a, r) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
// secondi per guardare: da 40 al primo livello a 6 all'ultimo
export const tempo = l => 40 * Math.pow(6 / 40, (l - 1) / 59);
export const quanti = l => ({ veri: Math.min(7, 3 + Math.floor(l / 9)), falsi: Math.min(6, 2 + Math.floor(l / 12)), dom: l < 8 ? 2 : l < 26 ? 3 : 4, insieme: l < 30 ? 1 : l < 48 ? 2 : 3 });
const parole = n => n.toLowerCase().split(/[^a-zà-ù]+/).filter(w => w.length > 3 && !['alla', 'dalla', 'della', 'delle', 'sulla', 'nella', 'mano', 'testa', 'terra'].includes(w)).map(w => w.slice(0, w.length - 1)), PP = {}, par = n => PP[n] ??= parole(n);
export const simili = (a, b) => { const B = par(b); return par(a).some(w => B.includes(w)); };
// i pezzi che si possono usare: senza il titolo scritto in fondo, senza il numero in cima, senza ritagli di solo sfondo. Il posto giusto è il centro del ritaglio.
const VUOTI = new Set(['il vuoto intorno', 'il buio', 'il cielo nero', 'l’orizzonte', 'il varco']), BB = {};
// dove il ritaglio si riconosce meglio che nel centro della figura: un volto, un'impugnatura, una testa
const MEGLIO = { M1: { 'le rose': [22, 12] }, M6: { 'la donna': [27, 49], 'l’uomo': [76, 48], 'il serpente': [12, 62] }, M9: { 'il vecchio': [47, 22], 'la neve': [36, 78.5] }, M10: { 'l’uomo che sale': [86, 50] }, M15: { 'la donna': [20, 54], 'l’uomo': [73, 53] }, M16: { 'la torre': [50, 66] }, M17: { 'la donna': [40, 40] }, M21: { 'la donna': [47, 30], 'la ghirlanda': [14, 60] }, c5: { 'la figura nera': [58, 32] }, c7: { 'l’uomo in ombra': [24, 56] }, s4: { 'le tre spade': [66, 18.5] }, s9: { 'le nove spade': [16, 28] }, s11: { 'le nuvole': [22, 22] } };
export const ritagli = c => { if (BB[c]) return BB[c]; const R = []; for (const p of FIGURE[c].P) { const m = MEGLIO[c]?.[p.n]; if (VUOTI.has(p.n) || !m && titolo(c) && p.y > 90) continue; const [px, py] = m || [p.x, p.y], q = { c, n: p.n, x: Math.max(12, Math.min(88, px)), y: Math.max(Math.abs(px - 50) < 24 ? 18.5 : 12, Math.min(titolo(c) ? 78.5 : 86, py)) }; if (!R.some(z => Math.hypot(z.x - q.x, (z.y - q.y) * 1.72) < 13)) R.push(q); } return BB[c] = R; };
const titolo = c => mag(c) || num(c) === 1 || num(c) > 10;
// i pezzi della carta e quelli presi da altre: dal livello 16 da carte dello stesso seme, e sempre da quelle guardate nello stesso giro. Mai un pezzo che si chiama come uno vero.
export function pezzi(c, l, giro, r) {
  const q = quanti(l), F = FIGURE[c].P, veri = mix(ritagli(c), r).slice(0, q.veri), n = Math.min(10 - veri.length, q.falsi, veri.length + 2), va = p => !F.some(v => simili(v.n, p.n)), da = C => mix(C.filter(k => k !== c).flatMap(k => ritagli(k)).filter(va), r);
  const A = [...da(giro).slice(0, 3), ...(l >= 16 ? da(TUTTE.filter(k => k[0] === c[0])) : []), ...da(TUTTE)], falsi = []; for (const p of A) { if (falsi.length >= n) break; if (!falsi.some(f => f.n === p.n || simili(f.n, p.n) || f.c === p.c && !giro.includes(p.c))) falsi.push(p); } return mix([...veri, ...falsi], r);
}
export const domande = (c, l, r) => mix(DETT[c], r).slice(0, quanti(l).dom).map(d => ({ q: d.q, g: d.O[0], O: mix(d.O, r), col: d.col }));
// quanto un pezzo è vicino al suo posto: 1 entro la tolleranza (dal 16 all'8 per cento della larghezza), poi scende
export const vicino = (p, u, l) => { const t = 16 - 8 * (l - 1) / 59, d = Math.hypot(p.x - u[0], (p.y - u[1]) * 1.72); return Math.max(0, Math.min(1, 1 - (d - t) / (t * 1.6))); };
export function votoPezzi(mia, P, U, l) { const N = P.filter(p => p.c === mia).length, D = {}; let ok = 0, no = 0, s = 0; P.forEach((p, i) => { if (!U[i]) return; if (p.c === mia) { ok++; s += D[i] = vicino(p, U[i], l); } else no++; }); return { p: Math.max(0, ok - no) / N, d: s / N, D }; }
export const voto = (z, d) => z.p * .4 + z.d * .3 + d * .3;
export const passo = (l, v) => Math.max(1, Math.min(60, l + (v > .93 ? 3 : v > .85 ? 2 : v > .74 ? 1 : v > .6 ? 0 : v > .4 ? -1 : -3)));
// una carta riuscita torna dopo 1, 3, 7, 16, 35, 80 giorni; una sbagliata dopo pochi minuti
const G = [0, 1, 3, 7, 16, 35, 80]; export const rimanda = (s, v, visto, ora) => { const b0 = s?.b || 0, b = v > .7 ? visto ? Math.max(1, b0) : Math.min(6, b0 + 1) : Math.max(0, b0 - 1); return { b, d: ora + (v > .7 ? G[b] * 864e5 - 36e5 : 6e5), n: (s?.n || 0) + 1, v: Math.max(s?.v || 0, Math.round(v * 100)) }; };
// che cosa si gioca adesso: prima le carte da rivedere, poi quelle nuove (prima i maggiori), poi le meno sicure. Chi torna dopo due volte buone si rifà senza guardarla.
export function scegli(S, l, n, ora, r) {
  const due = mix(TUTTE.filter(c => S[c]?.d <= ora), r).sort((a, b) => S[a].b - S[b].b), nu = [...mix(TUTTE.filter(c => mag(c) && !S[c]), r), ...mix(TUTTE.filter(c => !mag(c) && !S[c]), r)], alt = TUTTE.filter(c => S[c] && S[c].d > ora).sort((a, b) => S[a].d - S[b].d), k = nu.length ? Math.max(1, Math.round(n * .3)) : 0;
  const C = [...due.slice(0, n - k), ...nu, ...due.slice(n - k), ...alt].slice(0, n), memo = C.filter(c => S[c]?.b >= 2 && S[c].d <= ora), alr = C.filter(c => !memo.includes(c)), q = quanti(l).insieme, R = memo.map(c => ({ C: [c], memo: 1 })); for (let i = 0; i < alr.length; i += q) R.push({ C: alr.slice(i, i + q) }); return mix(R, r);
}
// ---- significati. Maggiori: un dettaglio secondo un autore. Minori: la carta intera, secondo chi ne ha scritto carta per carta.
export const INTERE = [['waite', 'Waite'], ['etteilla', 'Etteilla'], ['mathers', 'Mathers'], ['papus', 'Papus']];
const TT = {}, testo = (a, c) => TT[a + c] ??= lettura(a, c, 0).t.split(/[;:]/)[0].trim().replace(/\.$/, '');
export function sensi(c, l, aut, r) {
  if (!mag(c)) { const [a, n] = l < 12 ? INTERE[0] : INTERE[Math.floor(r() * INTERE.length)], g = testo(a, c), O = [g]; for (const k of mix(TUTTE.filter(k => k !== c && !mag(k)), r)) { const t = testo(a, k); if (O.length < 4 && !O.some(o => tocca(o, t))) O.push(t); } return [{ q: `Che cosa vuol dire questa carta per ${n}?`, g, O: mix(O, r) }]; }
  let E = SENSI[c].flatMap(e => Object.keys(e.v).filter(a => aut === 'tutti' || a === aut).map(a => ({ e, a }))); if (!E.length) E = SENSI[c].flatMap(e => Object.keys(e.v).map(a => ({ e, a }))); E = mix(E, r); const N = []; for (const x of E) if (N.length < (l < 12 ? 2 : 3) && !N.some(y => y.e === x.e)) N.push(x);
  return N.map(({ e, a }) => { const g = e.v[a], O = [g], tut = Object.entries(SENSI).flatMap(([k, L]) => L.map(z => [k, z])), qui = mix(tut.filter(([k, z]) => k === c && z !== e && z.v[a]), r), via = mix(tut.filter(([k, z]) => k !== c && z.v[a]), r); for (const [, z] of [...qui.slice(0, l < 20 ? 1 : 2), ...via]) if (O.length < 4 && !O.some(o => tocca(o, z.v[a]))) O.push(z.v[a]); return { e, a, q: `Per ${AUT[a][0]}, che cosa vuol dire ${e.n}?`, g, O: mix(O, r) }; });
}
sensi.testo = testo;
// due risposte che dicono la stessa cosa non stanno insieme
const VUOTE = new Set('della delle dello degli nella dalla sulla come cosa cose sono quando verso senza anche dopo prima molto'.split(' ')), RR = {}, rad = t => RR[t] ??= new Set(t.toLowerCase().split(/[^a-zà-ù]+/).filter(w => w.length > 3 && !VUOTE.has(w)).map(w => w.slice(0, 5))); export const tocca = (a, b) => { const A = rad(a), B = rad(b); for (const w of A) if (B.has(w)) return true; return false; };
export { nome, num };
