// Le regole dei tre anni: giorni, parole studiate, amicizie, circolo, soldi, finale. Niente disegni.
import { AMICI, CENA, LUOGHI, MESI, dove, esame, wd, cl, metti, max, min, round } from './mondo.js'; import { PAROLE } from './parole.js';
export const APRE = [0, 3, 8, 14, 20], N = 30, SOCI = 2, PREZZI = { bici: 9000, dizionario: 5000, gru: 100 }, COSTA = { circolo: 60, ramen: 75, studio: 40, gru: 10, foto: 0 };
export const nuova = (liv = 1, look = 0, circolo = 'arco') => ({ liv, look, circolo, i: 0, t: 0, yen: 1500, am: Object.fromEntries(AMICI.map(k => [k, { c: 0, r: 0, ok: 0, cal: 0, ult: -1 }])), par: {}, voti: [], arte: 0, mostre: [], soci: null, visti: {}, bici: 0, diz: 0, peluche: 0, tardi: 0, storia: [], me: metti({ d: 1, h: 100 }, 'aula') });
export const mese = v => MESI[v.i % 10], anno = v => 1 + (v.i / 10 | 0), classe = v => `${anno(v)}-B`;
// ---- parole: ogni parola ha una forza da 0 a 4; cala un poco col tempo
export const lezione = v => { const k = lezioniFatte(v) * 3; return PAROLE.slice(k, k + 3); }, lezioniFatte = v => { let n = 0; for (let j = 0; j < v.i; j++) if (!esame(j)) n++; return n; };
export const impara = (v, k, ok) => { const p = v.par[k] ??= { f: 0, i: v.i }; p.f = cl(p.f + (ok ? 1 : -1), 0, 4); p.i = v.i; }, sa = (v, k) => (v.par[k]?.f || 0) > 0;
export const deboli = (v, n) => Object.entries(v.par).map(([k, p]) => [k, p.f * 2 - (v.i - p.i) * .35]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => PAROLE.find(p => p.k === x[0]));
export function domanda(p, r, l, tipo) { // tipo: 0 significato, 1 lettura, 2 dall’italiano all’ideogramma
  if (l === 'zh' && tipo !== 1) tipo = 1; const T = [p]; const altri = r.shuffle(PAROLE.slice()).sort((a, b) => (b.k.length === p.k.length) - (a.k.length === p.k.length)).filter(q => q !== p && q.y !== p.y && q.s[l] !== p.s[l]); while (T.length < 4) T.push(altri[T.length - 1]); const S = r.shuffle(T); return { k: p.k, tipo, S: S.map(q => tipo === 0 ? q.s[l] : tipo === 1 ? q.y + '|' + q.r : q.k), g: S.indexOf(p) };
}
// prova d’esame: otto parole viste, metà fra le più deboli
export function compito(v, r) { const V = Object.keys(v.par), D = deboli(v, 4).map(p => p.k), R = r.shuffle(V.filter(k => !D.includes(k))).slice(0, 8 - D.length); return r.shuffle([...D, ...R]).map(k => PAROLE.find(p => p.k === k)); }
// ---- amici
export const capitolo = (v, k) => { const a = v.am[k]; return a.c < 5 && v.i >= APRE[a.c] && a.ult !== v.i ? a.c : -1; };
export const posto = (v, k) => dove(k, wd(v.i), v.t), amico = (v, k) => v.am[k].cal >= 2, legame = (v, k) => { const a = v.am[k]; return a.c >= 5 && a.ok >= 4 ? 2 : a.c >= 3 ? 1 : 0; };
export function rispondi(v, k, bene) { const a = v.am[k]; if (bene) a.ok++; a.cal += bene ? 2 : 1; }
export function chiudi(v, k) { const a = v.am[k]; a.c++; a.r = 0; a.ult = v.i; }
export const soci = v => AMICI.filter(k => amico(v, k));
export const vaCircolo = v => !v.chiuso && v.t <= 95;
// ---- finale
export const media = L => L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0;
export function conto(v) { const L = AMICI.map(k => legame(v, k)), e = media(v.voti), m = v.mostre.length ? media(v.mostre) * (v.mostre.length / 3) : 0; return { pieni: L.filter(x => x === 2).length, meta: L.filter(x => x === 1).length, e, m, p: round(L.reduce((a, b) => a + b, 0) * 5 + e * 28 + m * 22) }; }
export const stelle = v => { const { p } = conto(v); return p >= 80 ? 3 : p >= 60 ? 2 : p >= 40 ? 1 : 0; };
export const strada_ = v => { const c = conto(v); return c.e >= .8 ? 'uni' : c.m >= .62 ? 'arte' : (v.turni || 0) >= 5 ? 'ramen' : c.pieni >= 2 ? 'resto' : 'cerco'; };
export { AMICI, CENA, LUOGHI };
