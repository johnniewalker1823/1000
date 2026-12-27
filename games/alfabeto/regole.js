// Regole di «Dalla A alla Z», senza disegno: si provano a migliaia con prova.mjs.
// Fonte: it.wikipedia «Passaparola (programma televisivo)» ed en.wikipedia «The Alphabet Game», lette il 27 dicembre 2026.
// Dal regolamento: 21 lettere, 60 secondi di base più quelli guadagnati nelle prove; chi passa può tornare sulla lettera se resta tempo; l'errore è definitivo;
// dopo ogni prova un premio di secondi a chi ha fatto meglio, a tutti e due se pari; il montepremi cresce puntata dopo puntata con una somma per ogni lettera lasciata dal campione; chi completa la ruota lo vince; 500 euro per ogni risposta oltre la dodicesima; a parità resta il campione.
// Scelte nostre: la mano passa all'altro dopo un «passo» o un errore; un punto nelle prove vale un secondo; chi non fa punti non prende premi.
import { DEFINIZIONI } from './definizioni.js';
import { GABBIE, IMPOSSIBILI, DOVERA, VERBI, COPPIE } from './giochi.js';
export { DEFINIZIONI }; const tra = (r, a, b) => a + (b - a) * r();
export const LETTERE = 'abcdefghilmnopqrstuvz', PREMIO = 5, OLTRE = 12, EXTRA = 500, GIORNO = 1000, POT = 10000, POTGIORNO = 2500, POTLETTERA = 500;
const righe = t => t.trim().split('\n').map(r => r.split('|'));
export const G = {
  gabbie: righe(GABBIE).map(([f, ...a]) => ({ f: f.toLowerCase(), v: a.map(x => { const i = x.indexOf(':'); return { i: x.slice(0, i), d: x.slice(i + 1) }; }) })),
  rare: righe(IMPOSSIBILI).map(([w, d]) => ({ w, d })), dove: righe(DOVERA).map(([w, d]) => ({ w, d })),
  verbi: righe(VERBI).map(([w, s, ...i]) => ({ w, s: s.split(','), i })), coppie: righe(COPPIE).map(([k, a, b]) => ({ u: k === 'U', a, b })),
};
// max: punti possibili (un punto, un secondo); t: tempo della prova per livello
export const PROVE = {
  gabbie: { n: 'Parole in gabbia', max: 12, t: [55, 45, 38] }, rare: { n: 'Parole impossibili', max: 8, t: [80, 65, 55] }, dove: { n: 'Dov’era?', max: 8, t: [60, 45, 36], vedi: [10, 8, 6], q: 8, err: 3 },
  verbo: { n: 'Il verbo misterioso', max: 12, passo: [6, 5, 4], ult: 9, q: 3 }, coppie: { n: 'Uguali o contrari', max: 12, t: [50, 38, 28], q: 12, err: 2 },
};
export const LIVELLI = [
  { base: 70, mix: [.72, .28, 0], sa: [.68, .4, .2], ve: 5.3, pr: .48, nome: 'facile' },
  { base: 52, mix: [.32, .45, .23], sa: [.86, .68, .42], ve: 4.5, pr: .6, nome: 'medio' },
  { base: 45, mix: [.12, .48, .4], sa: [.95, .82, .6], ve: 4.2, pr: .7, nome: 'difficile' },
];
export const SOLA = 35, LENTO = 2.2; // secondi in più quando si gioca solo la ruota; quanto più tempo c'è componendo con le lettere
// Come gioca ognuno. ve: lentezza; sa: quanto sa in più o in meno; osa: quanto spesso risponde senza essere sicuro; freddo: 0 nervi fragili, 1 di ghiaccio
export const INDOLE = {
  adele: { ve: 1.02, sa: .02, osa: .2, freddo: .6, d: 'Precisa. Se non è sicura, passa.' }, renzo: { ve: 1.15, sa: .07, osa: .08, freddo: .9, d: 'Lento, ma sbaglia pochissimo.' },
  sara: { ve: .9, sa: -.02, osa: .5, freddo: .8, d: 'Svelta, e davanti al tempo non trema.' }, luca: { ve: .86, sa: -.05, osa: .75, freddo: .5, d: 'Si butta sempre, come in montagna.' },
  pina: { ve: 1.12, sa: .09, osa: .12, freddo: .4, d: 'Sa tutto, ma il tempo la innervosisce.' }, omar: { ve: 1, sa: -.02, osa: .4, freddo: .7, d: 'Regolare, senza scosse.' },
  giada: { ve: .88, sa: -.02, osa: .7, freddo: .3, d: 'Parte forte, poi si agita.' }, yuri: { ve: .84, sa: 0, osa: .55, freddo: .5, d: 'Velocissimo. A volte troppo.' },
  irma: { ve: .97, sa: .08, osa: .25, freddo: .85, d: 'L’avversaria più dura: calma e preparata.' }, dario: { ve: 1.08, sa: .01, osa: .3, freddo: .75, d: 'Torna volentieri sulle lettere lasciate.' }, tea: { ve: .85, sa: -.06, osa: .85, freddo: .65, d: 'Risponde prima di pensare.' },
};
export const semplice = w => w.length > 2 && w.length < 10 && /^[a-z]+$/.test(w);
// una definizione per lettera. viste: insieme dei numeri già visti; vietate: numeri da non usare; note: preferire quelle già viste (per l'altro)
export function ruota(r, lv, viste = new Set(), vietate = new Set(), o = {}) {
  const M = LIVELLI[lv].mix, usate = new Set();
  return [...LETTERE].map(l => {
    let x = r(), g = 0; while (g < 2 && x >= M[g]) x -= M[g++]; const T = tavola(o.lettere)[l]; let L = [];
    for (const k of [g, g ? g - 1 : 1, 2 - g]) { L = T[k].filter(i => !vietate.has(i) && !usate.has(DEFINIZIONI[i].w)); const P = L.filter(i => viste.has(i) === !!o.note); if (P.length) { L = P; break; } if (L.length && !o.note && k === g && !T.flat().some(i => !viste.has(i))) break; }
    if (!L.length) L = T.flat(); const i = r.pick(L); usate.add(DEFINIZIONI[i].w); return i;
  });
}
const tav = {}; function tavola(lett) { const k = (lett ? 'l' : 'n') + DEFINIZIONI.length; if (tav[k]) return tav[k]; const T = {}; for (const l of LETTERE) T[l] = [[], [], []]; DEFINIZIONI.forEach((d, i) => { if (!lett || semplice(d.w)) T[d.l]?.[d.g - 1]?.push(i); }); return tav[k] = T; }
export const nuovaRuota = (q, oro) => ({ q, st: q.map(() => ''), p: 0, oro });
export const giuste = R => R.st.filter(x => x === 'si').length, errori = R => R.st.filter(x => x === 'no').length, bianche = R => 21 - giuste(R) - errori(R);
// la lettera seguente ancora da dire, a partire da p; -1 se la ruota è chiusa
export const prossima = (R, p = R.p) => { for (let k = 0; k < 21; k++) { const i = (p + k) % 21; if (R.st[i] !== 'si' && R.st[i] !== 'no') return i; } return -1; };
export const viva = R => R.oro > 0 && prossima(R) >= 0;
// segna l'esito sulla lettera p: 'si', 'no' o 'passo'. Restituisce vero se si tiene la mano
export function segna(R, st) { R.st[R.p] = st; const n = prossima(R, (R.p + 1) % 21); if (n >= 0) R.p = n; return st === 'si'; }
// una risposta di chi gioca contro: { st, t secondi usati, dice }
export function risponde(r, lv, id, R, giorno = 1) {
  const c = INDOLE[id], L = LIVELLI[lv], d = DEFINIZIONI[R.q[R.p]], dopo = R.st[R.p] === 'passo', ansia = R.oro < 12 ? (1 - c.freddo) * .22 : 0; let t = L.ve * c.ve * tra(r, .7, 1.35), st;
  const sa = Math.min(.985, L.sa[d.g - 1] + c.sa * (lv ? 1 : .6) + Math.min(.06, (giorno - 1) * .012)) - ansia;
  if (dopo) { t *= .75; st = r() < .3 + sa * .22 ? 'si' : r() < c.osa + (R.oro < 15 ? .3 : 0) ? r() < .3 ? 'si' : 'no' : 'passo'; } else st = r() < sa ? 'si' : r() < c.osa ? r() < .33 ? 'si' : 'no' : 'passo';
  if (t >= R.oro) return { st: 'tempo', t: R.oro };
  return { st, t, dice: st === 'si' ? d.w : st === 'no' ? r.pick(d.s) : 'Passo' };
}
// punti di chi gioca contro in una prova: elenco di segni, uno per risposta (sotto zero: errore)
export function provaLui(r, lv, id, k, giorno = 1) { const P = PROVE[k], c = INDOLE[id], m = LIVELLI[lv].pr + c.sa * .8 + (1 - c.ve) * .3 + Math.min(.06, (giorno - 1) * .012), S = [];
  if (k === 'verbo') { for (let i = 0; i < P.q; i++) S.push(Math.max(0, Math.min(4, Math.round(m * 4 + tra(r, -1.6, 1.2))))); return S; }
  if (k === 'coppie') { let e = 0; for (let i = 0; i < P.q && e < P.err; i++) { const si = r() < .62 + m * .4; S.push(si ? 1 : 0); if (!si) e++; } return S; }
  if (k === 'dove') { let e = 0; for (let i = 0; i < P.q && e < P.err; i++) { const si = r() < .35 + m * .6; S.push(si ? 1 : 0); if (!si) e++; } return S; }
  const n = Math.round(P.max * Math.max(.2, Math.min(1, m + tra(r, -.22, .2)))); for (let i = 0; i < n; i++) S.push(1); if (r() < .6) S.splice(r.int(0, Math.max(0, n - 1)), 0, 0); return S; }
// dopo una prova: secondi a ciascuno. Chi non ha fatto punti non prende niente, nemmeno a parità
export const secondi = (a, b) => ({ io: a + (a > 0 && a >= b ? PREMIO : 0), lui: b + (b > 0 && b >= a ? PREMIO : 0) });
// chi vince: più risposte giuste, poi meno errori, poi resta il campione. Con zero risposte non si vince mai
export function verdetto(io, lui, campione) { const a = giuste(io), b = giuste(lui); if (!a) return { vinto: false, come: 'zero' }; if (a !== b) return { vinto: a > b, come: 'giuste' }; const e = errori(io), f = errori(lui); if (e !== f) return { vinto: e < f, come: 'errori' }; return { vinto: campione, come: 'campione' }; }
export const vincita = (R, pot) => { const g = giuste(R); return { giorno: GIORNO, oltre: Math.max(0, g - OLTRE) * EXTRA, pot: g === 21 ? pot : 0 }; };
// il montepremi di domani: cresce, più una somma per ogni lettera lasciata in bianco dal campione; riparte se è stato vinto
export const domani = (pot, R) => giuste(R) === 21 ? POT : pot + POTGIORNO + bianche(R) * POTLETTERA;
// contenuti delle prove
export const fai = {
  gabbie: (r, lista = r.shuffle(G.gabbie.map((_, i) => i))) => lista.slice(0, 8).map(i => ({ i, o: r.shuffle([0, 1, 2, 3, 4, 5]), q: r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4) })),
  rare: r => { const q = r.shuffle(G.rare.map((_, i) => i)).slice(0, 8); return { v: q, q: r.shuffle([...q]) }; },
  dove: r => { const v = r.shuffle(G.dove.map((_, i) => i)).slice(0, 9); return { v, q: r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, PROVE.dove.q) }; },
  verbo: r => r.shuffle(G.verbi.map((_, i) => i)).slice(0, 3).map(i => ({ i, o: r.shuffle([G.verbi[i].w, ...G.verbi[i].s]) })),
  coppie: r => { const U = r.shuffle(G.coppie.map((_, i) => i).filter(i => G.coppie[i].u)), C = r.shuffle(G.coppie.map((_, i) => i).filter(i => !G.coppie[i].u)), n = r.int(5, 7); return r.shuffle([...U.slice(0, n), ...C.slice(0, 12 - n)]); },
};
