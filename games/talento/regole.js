// La stagione, senza disegno: settimane, lezioni, energia, tornei. prova.mjs la gioca migliaia di volte.
import { ALLIEVI, EVENTI, ALTRI, FATTI } from './dati.js';
import { vede } from './mente.js';
export const TEMI = ['difesa', 'attacco', 'aperture', 'finali'], SETT = 18, TORNEI = { 4: 1, 8: 2, 13: 3, 18: 4 }, TURNI = { 1: 3, 2: 4, 3: 4, 4: 5 }, FORZA = { 1: 31, 2: 40, 3: 49, 4: 57 }, SERVE = 2, DIFF = { facile: 26, media: 44, difficile: 62 };
const { max, min, round, exp } = Math, lim = (v, a = 0, b = 100) => max(a, min(b, v));
export const media = c => TEMI.reduce((a, k) => a + c[k], 0) / 4;
export function nuova(id, r, liv = 'medio') { const A = ALLIEVI.find(a => a.id === id); return { id, liv, w: 1, cap: Object.fromEntries(TEMI.map(k => [k, A.cap[k] + r.int(-3, 3)])), en: 80, vo: 70, sc: 65, fatti: [], es: {}, seg: Object.fromEntries(TEMI.map(k => [k, [0, 0]])), mir: {}, ev: [], tor: [], fila: 0 }; }
export const chi = v => ALLIEVI.find(a => a.id === v.id);
// quanto entra di una lezione: serve energia, voglia, e un esercizio né troppo facile né troppo difficile
export const resa = p => max(.2, 1 - ((p - .68) / .42) ** 2);
export function lezione(v, k, d, r) { const p = vede(v.cap[k] - max(0, 40 - v.en) * .3, DIFF[d]); let ok = 0; for (let i = 0; i < 10; i++) if (r() < p) ok++; const g = 6.2 * resa(p) * lim(v.en / 60, .35, 1) * lim(v.vo / 60, .35, 1) * lim((104 - v.cap[k]) / 68, .1, 1) * (v.mir[k] ? 1.5 : 1); v.mir[k] = 0; v.cap[k] = lim(v.cap[k] + g); const A = chi(v); v.en = lim(v.en - 11 * (A.stanca || 1)); v.vo = lim(v.vo - (ok <= 3 ? 9 : ok >= 10 ? 7 : 4)); (v.es[k] ||= []).push([d, ok]); return { ok, g }; }
export function compiti(v) { v.sc = lim(v.sc + 15); v.en = lim(v.en - 5); }
export function riposo(v) { v.en = lim(v.en + 20); v.vo = lim(v.vo + 9); }
export function amichevole(v) { v.en = lim(v.en - 9 * (chi(v).stanca || 1)); v.vo = lim(v.vo + 2); for (const k of TEMI) v.cap[k] = lim(v.cap[k] + .6); }
export const bloccati = v => v.sc < 30 ? 2 : v.sc < 45 ? 1 : 0; // pomeriggi che la famiglia toglie agli scacchi
export function settimana(v) { v.w++; v.en = lim(v.en + 12); v.sc = lim(v.sc - 8); v.vo = lim(v.vo + (v.vo < 50 ? 3 : -1)); v.fatti = []; }
export function evento(v, r) { if (TORNEI[v.w] || v.w < 2 || v.ev.length && v.w - v.ev.at(-1)[1] < 2) return null; const L = EVENTI.filter(e => (!e.chi || e.chi.includes(v.id)) && !v.ev.some(x => x[0] === e.k)); if (!L.length) return null; const e = r.pick(L); v.ev.push([e.k, v.w]); return e.k; }
export function applica(v, o) { for (const [k, n] of Object.entries(o)) if (TEMI.includes(k)) v.cap[k] = lim(v.cap[k] + n * 1.5); else v[k] = lim(v[k] + n); }
// chi si affronta: un punto debole, uno forte, due fatti che li raccontano
export function avversario(liv, turno, r, usati, forte = 0) { const deb = r.pick(TEMI), fo = r.pick(TEMI.filter(k => k !== deb)), b = FORZA[liv] + (turno - (TURNI[liv] + 1) / 2) * 3 + forte + r.int(-2, 2), cap = Object.fromEntries(TEMI.map(k => [k, lim(round(b + (k === deb ? -20 : k === fo ? 12 : 3)))])), L = ALTRI.filter(n => !usati.includes(n)); return { n: r.pick(L.length ? L : ALTRI), cap, deb, fo, fatti: r.shuffle([r.pick(FATTI.debole[deb]), r.pick(FATTI.forte[fo])]) }; }
// ansia: carattere, stanchezza, chi c'è di fronte, com'è andata l'ultima. ogni motivo si legge prima della partita
export function ansia(v, av, liv) { const A = chi(v), M = []; let n = 0; if (v.en < 45) { n += (45 - v.en) * .35; M.push('stanca'); } if (av.rivale || media(av.cap) - media(v.cap) > 6) { n += A.nervi; if (A.nervi > 6) M.push('forte'); } if (v.fila < 0) { n += 5 * A.umore; M.push('persa'); } if (liv === 4) { n += A.nervi * .5; M.push('teatro'); } if (v.vo < 35) { n += 6; M.push('voglia'); } return { n: round(n), M }; }
export function testa(v, av, liv, frase) { const c = { ...v.cap }, a = ansia(v, av, liv); let n = a.n; if (frase === 'guarda') { c.difesa += 7; c.attacco -= 4; } if (frase === 'cerca') { c.attacco += 7; c.difesa -= 4; } if (frase === 'calma') n *= .3; return { cap: c, nervi: round(n) }; }
export function dopoPartita(v, p) { const A = chi(v); v.en = lim(v.en - 9 * (A.stanca || 1)); v.vo = lim(v.vo + (p === 1 ? 7 : p ? 1 : -7 * A.umore)); v.fila = p === 1 ? 1 : p ? 0 : -1; }
// stima veloce del risultato, per le partite degli altri e per le prove
export const punteggio = (a, b) => 1 / (1 + exp(-(a - b) / 13));
export function stima(v, av, liv, piano, frase, r) { const t = testa(v, av, liv, frase), pesi = { aperta: [1.15, 1.25, .9, .7], chiusa: [1.1, .8, .9, 1.1], cambi: [.9, .8, .8, 1.5] }[piano]; let d = 0; TEMI.forEach((k, i) => { d += (t.cap[k] - t.nervi - av.cap[k]) * pesi[i] / 4; }); const p = punteggio(d, 0), x = r(); return x < p - .06 ? 1 : x < p + .06 ? .5 : 0; }
export const stelle = (v, posto) => v.tor.length < 4 ? (v.tor.length > 2 ? 1 : 0) : posto === 1 ? 5 : posto <= 3 ? 4 : posto <= 6 ? 3 : 2;
