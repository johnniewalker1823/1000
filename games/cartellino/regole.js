// Il cartellino: tutte le regole, senza disegno.
// Tre giri: asta sul prezzo (chi va più vicino senza superare) e poi un gioco sui prezzi, che tutti fanno in segreto e che per chi ha vinto l'asta vale doppio.
// Poi la ruota (il più vicino a 100 senza superare, uno o due lanci) e la vetrina in due.
import { bravura, GENTE_TV } from '../../js/studio.js';
import { SPESA } from './prezzi.js';
export const PASTA = 1000, PIENO = 500, PALCO = 3000, POSTO = 1500, CENTO = 1000, GRADINI = 25, MARGINE = .1, META = .5;
export const RUOTA = [100, 15, 80, 35, 60, 20, 40, 75, 55, 95, 50, 85, 30, 65, 10, 45, 70, 25, 90, 5];
export const GIOCHI = {
  catena: { n: 'Su o giù', d: 'Una fila di oggetti: il prossimo costa di più o di meno? Al primo errore ti fermi.' },
  abbina: { n: 'I cartellini', d: 'Metti a ogni oggetto il suo cartellino.' },
  cifre: { n: 'Cifra o cifra', d: 'Ogni cifra del prezzo è una di due. Due oggetti da indovinare.' },
  scogliera: { n: 'La scogliera', d: 'Tre prezzi da dire. Più sbagli e più passi fa l’alpinista: dopo venticinque cade.' },
  fascia: { n: 'Prezzo gemello', d: 'Due dei quattro oggetti costano quasi uguale. Trovali.' },
  allora: { n: 'Allora e poi', d: 'Lo stesso oggetto in anni diversi. Di che anno è questo prezzo?' },
  spesa: { n: 'Il sacchetto', d: 'Scegli gli oggetti in modo che la somma stia fra due cifre.' },
  fila: { n: 'In fila', d: 'Cinque prodotti. Toccali in ordine, dal meno caro al più caro.' },
  carrello: { n: 'Il carrello', d: 'Cinque prodotti, ognuno una volta sola ma quanti pezzi vuoi: la cassa deve fermarsi fra due cifre.' }
};
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.28318 * r());
// quanto un concorrente crede che costi: il prezzo vero con un errore, più piccolo se è bravo in quella materia
export const crede = (r, id, x, lv) => x.p * Math.exp(gauss(r) * .8 * (1 - bravura(id, x.m, lv)));
// sotto i venti euro contano i centesimi, sopra si arrotonda all'euro
export const cent = n => Math.round(n * 100) / 100;
export const tondo = n => { if (n < 5) return Math.max(.1, Math.round(n * 10) / 10); if (n < 20) return Math.round(n * 2) / 2; const k = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1); return Math.round(n / k) * k; };
export const intero = p => p >= 20 ? Math.round(p) : p;
// le cifre di un prezzo, una per colonna: sotto i venti euro ci sono anche i centesimi
export const cifre = p => p < 20 ? String(Math.round(p * 100)) : String(intero(p));
const dist = (a, b) => Math.max(a, b) / Math.min(a, b), quot = x => SPESA.includes(x.cat);
// prende dalla lista (i mai visti prima) gli oggetti che vanno bene, e li manda in fondo.
// Prima cerca reparti diversi fra loro e diversi dagli ultimi usciti, con almeno una cosa di tutti i giorni; poi si accontenta; per ultimo usa la seconda condizione, più larga
function prende(s, D, n, ok, largo) {
  const rec = s.rec ??= []; let L = [];
  for (const [f, mix] of [[ok, 2], [ok, 1], [ok, 0], [largo, 1], [largo, 0]]) {
    if (!f) continue; L = [];
    for (const i of s.ord) { if (L.length === n) break; const x = D.oggetti[i], Q = L.map(k => D.oggetti[k]); if (!f(x, Q)) continue; if (mix && (Q.some(y => y.cat === x.cat) || !quot(x) && rec.includes(x.cat))) continue; if (mix > 1 && n > 1 && L.length === n - 1 && !quot(x) && !Q.some(quot)) continue; L.push(i); }
    if (L.length === n) break;
  }
  manda(s, D, L); return L;
}
function manda(s, D, L) { for (const i of L) { s.ord.splice(s.ord.indexOf(i), 1); s.ord.push(i); const c = D.oggetti[i].cat; s.rec.push(c); } s.rec = s.rec.slice(-6); }
export function nuova(r, gente, ord, serie) { const chi = r.shuffle(['tu', ...gente]); return { fase: 'inizio', chi, soldi: Object.fromEntries(chi.map(x => [x, 0])), giro: 0, ord, serie, giochi: r.shuffle(Object.keys(GIOCHI)).slice(0, 3) }; }
// ---- asta
// un'asta per fascia di prezzo: la spesa, le cose di casa, le cose care, in ordine sorteggiato
const FASCE = [[.9, 20], [20, 200], [200, 60000]];
export function asta(s, r, D) { for (let i = 0; i < D.oggetti.length; i++) if (!s.ord.includes(i)) s.ord.push(i); s.piano ??= r.shuffle([0, 1, 2]); const [da, a] = FASCE[s.piano[s.giro % 3]]; s.x = prende(s, D, 1, x => x.p >= da && x.p < a, x => x.p >= .9 && x.p < 60000)[0]; s.dette = {}; s.ordine = s.chi.map((_, i) => s.chi[(i + s.giro) % s.chi.length]); s.n = 0; s.tetto = null; }
const passo = v => v < 20 ? .1 : 1, dico = v => v < 20 ? Math.max(.1, cent(v)) : Math.round(v);
export function offerta(s, r, D, id, lv) {
  const x = D.oggetti[s.x], ri = GENTE_TV[id].rischio, G = Object.values(s.dette); let c = crede(r, id, x, lv); if (s.tetto) c = Math.min(c, s.tetto * (.6 + .3 * r()));
  // chi parla per ultimo può stare appena sopra chi secondo lui è già vicino
  const max = Math.max(0, ...G.filter(y => y < c)); if (s.n === s.chi.length - 1 && max && r() < .35 + ri * .5) { const v = dico(max + passo(max)); if (!G.includes(v)) return v; }
  let v = dico(tondo(c * (1 - .16 * (1 - ri) - .03))), n = 0; while (G.includes(v) && n++ < 99) v = v > .1 ? dico(v - passo(v)) : dico(Math.max(...G) + .1); return v;
}
export function chiudeAsta(s, D) { const p = intero(D.oggetti[s.x].p), L = s.chi.filter(c => s.dette[c] <= p); if (!L.length) { s.tetto = Math.min(...Object.values(s.dette)); return null; } const v = L.reduce((a, b) => s.dette[b] > s.dette[a] ? b : a); s.vinto = v; s.soldi[v] += PASTA + (s.dette[v] === p ? PIENO : 0); return v; }
// ---- i giochi sui prezzi
export function gioco(s, r, D, k) {
  const g = { k, n: 0 }, tutti = x => x.p >= .5 && x.p < 60000, P = i => D.oggetti[i].p;
  if (k === 'catena') { g.L = prende(s, D, 6, (x, L) => tutti(x) && (!L.length || dist(x.p, L.at(-1).p) >= 1.12 && dist(x.p, L.at(-1).p) < 5) && L.filter(z => z.fig === x.fig).length < 2, (x, L) => tutti(x) && (!L.length || dist(x.p, L.at(-1).p) >= 1.12)); g.r = []; }
  if (k === 'abbina') { g.L = prende(s, D, 4, (x, L) => tutti(x) && L.every(y => dist(x.p, y.p) >= 1.25 && dist(x.p, y.p) < 9), (x, L) => tutti(x) && L.every(y => dist(x.p, y.p) >= 1.25)); g.car = r.shuffle(g.L.map((_, i) => i)); g.r = [null, null, null, null]; }
  // uno dei due può costare meno di venti euro: allora ci sono i centesimi, e l'ultima cifra è già scritta
  if (k === 'cifre') { const pic = x => x.p >= 1 && x.p < 20; g.L = prende(s, D, 2, (x, L) => (pic(x) || x.p >= 95 && x.p < 60000) && (!L.length || pic(x) !== pic(L[0])), x => x.p >= 95 && x.p < 60000); g.alt = g.L.map(i => [...cifre(P(i))].map((c, j, A) => { if (P(i) < 20 && j === A.length - 1) return [+c]; let a; do a = r.int(j ? 0 : 1, 9); while (Math.abs(a - c) < 2); return r() < .5 ? [+c, a] : [a, +c]; })); g.r = g.alt.map(a => a.map(x => x.length === 1 ? x[0] : null)); }
  if (k === 'scogliera') { const B = [[1, 20], [20, 200], [200, 1500]], q = x => B.findIndex(([a, b]) => x.p >= a && x.p < b); g.L = r.shuffle(prende(s, D, 3, (x, L) => q(x) >= 0 && L.every(y => q(y) !== q(x)), x => q(x) >= 0)); g.r = []; g.passi = []; }
  if (k === 'fascia') { let a, b; const O = s.ord.filter(i => tutti(D.oggetti[i])); fuori: for (const vari of [1, 0]) for (const i of O) for (const j of O) if (i !== j && dist(P(i), P(j)) <= 1.08 && P(i) !== P(j) && (!vari || D.oggetti[i].cat !== D.oggetti[j].cat)) { a = i; b = j; break fuori; } g.c = [a, b]; const C = prende(s, D, 2, (x, L) => tutti(x) && x !== D.oggetti[a] && x !== D.oggetti[b] && dist(x.p, P(a)) >= 1.25 && dist(x.p, P(a)) < 6 && L.every(y => dist(x.p, y.p) >= 1.3), (x, L) => tutti(x) && x !== D.oggetti[a] && x !== D.oggetti[b] && [P(a), P(b), ...L.map(y => y.p)].every(y => dist(x.p, y) >= 1.2)); g.L = r.shuffle([a, b, ...C]); manda(s, D, [a, b]); g.r = []; g.prove = 0; }
  if (k === 'allora') { g.L = []; for (let q = 0; q < 4; q++) { const i = s.serie.shift(); s.serie.push(i); const T = D.serie[i].t; let a, b, n = 0; do { a = r.pick(T); b = r.pick(T); } while ((a === b || dist(a.p, b.p) < 1.07) && n++ < 90); g.L.push({ i, p: a.p, a: a.a, op: [a.a, b.a].sort((x, y) => x - y) }); } g.r = []; }
  // due volte su tre è la spesa di tutti i giorni, con i centesimi
  if (k === 'spesa') { const pic = r() < .67; g.L = prende(s, D, 6, (x, L) => (pic ? x.p >= .8 && x.p < 20 && (quot(x) || x.p > 5) : x.p >= 20 && x.p < 950) && L.filter(y => y.cat === x.cat).length < (pic ? 4 : 2) && L.every(y => dist(x.p, y.p) >= 1.06), (x, L) => (pic ? x.p < 20 : x.p >= 20 && x.p < 950) && L.every(y => dist(x.p, y.p) >= 1.03)); const q = r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, r.int(2, 3)), S = q.reduce((a, i) => a + intero(P(g.L[i])), 0), u = S > 1000 ? 50 : S > 60 ? 10 : .5; g.da = Math.floor(S * (.9 + r() * .03) / u) * u; g.a = Math.ceil(S * (1.07 + r() * .03) / u) * u; g.r = []; }
  if (k === 'fila') { const pic = r() < .67; g.L = r.shuffle(prende(s, D, 5, (x, L) => (pic ? x.p >= .5 && x.p < 30 : x.p >= 5 && x.p < 3000) && L.every(y => dist(x.p, y.p) >= 1.25 && dist(x.p, y.p) < 40), (x, L) => tutti(x) && L.every(y => dist(x.p, y.p) >= 1.2))); g.r = []; }
  // cinque cose della spesa e una cifra da raggiungere; ogni prodotto si prende una volta sola, nella quantità che si vuole
  if (k === 'carrello') { const c = x => ['spesa', 'animali', 'pulizia', 'cura', 'carta'].includes(x.cat); g.L = prende(s, D, 5, (x, L) => c(x) && x.p >= .5 && x.p < 8 && L.filter(y => y.cat === x.cat).length < 3 && L.every(y => dist(x.p, y.p) >= 1.15), (x, L) => c(x) && x.p < 13 && L.every(y => dist(x.p, y.p) >= 1.05)); g.da = r.int(12, 28); g.a = g.da + Math.max(2, Math.round(g.da * .12)); g.r = []; g.q = 1; }
  s.g = g;
}
const CAT = [0, .1, .25, .45, .7, 1], FILA = [0, .1, .25, .5, .5, 1], ABB = [0, .1, .4, .4, 1], ALL = [0, 0, .25, .5, 1];
export const passi = (detto, vero) => Math.min(GRADINI + 1, Math.ceil(Math.abs(detto - vero) / vero * 100 / 4));
export const sommaS = (g, D, L) => cent(L.reduce((a, i) => a + intero(D.oggetti[g.L[i]].p), 0));
export const cassa = (g, D, R = g.r) => cent(R.reduce((a, [i, n]) => a + n * D.oggetti[g.L[i]].p, 0));
export const ordineG = (g, D) => g.L.map((_, i) => i).sort((x, y) => D.oggetti[g.L[x]].p - D.oggetti[g.L[y]].p);
// il risultato, da 0 a 1, dato quello che si è risposto
export function esito(g, D, R = g.r, prove = g.prove) {
  const P = i => D.oggetti[i].p;
  if (g.k === 'catena') { let n = 0; for (const x of R) { if (x === (P(g.L[n + 1]) > P(g.L[n]) ? 1 : 0)) n++; else break; } return { q: CAT[n], t: `${n} su 5` }; }
  if (g.k === 'abbina') { const n = R.filter((x, i) => x === i).length; return { q: ABB[n], t: `${n} su 4` }; }
  if (g.k === 'cifre') { let q = 0, n = 0; g.L.forEach((i, j) => { const v = [...cifre(P(i))].map(Number); if (v.every((c, z) => c === R[j][z])) { q += .5; n++; } else if (v[0] === R[j][0]) q += .1; }); return { q, t: n === 2 ? 'tutti e due' : n ? 'uno su due' : 'nessuno intero' }; }
  if (g.k === 'scogliera') { const n = g.L.reduce((a, i, j) => a + (R[j] === undefined ? 0 : passi(R[j], intero(P(i)))), 0); return n > GRADINI ? { q: 0, t: 'giù dalla scogliera' } : { q: 1, t: `${n} passi` }; }
  if (g.k === 'fascia') { const ok = R.length === 2 && g.c.every(i => R.includes(g.L.indexOf(i))); return ok ? { q: prove > 1 ? .4 : 1, t: prove > 1 ? 'al secondo colpo' : 'al primo colpo' } : { q: 0, t: 'non trovato' }; }
  if (g.k === 'allora') { const n = g.L.filter((x, i) => R[i] === x.a).length; return { q: ALL[n], t: `${n} su 4` }; }
  if (g.k === 'fila') { const v = ordineG(g, D), n = v.filter((x, i) => x === R[i]).length; return { q: FILA[n], t: `${n} su 5` }; }
  if (g.k === 'carrello') { const S = cassa(g, D, R); return S > g.a ? { q: 0, t: 'oltre' } : S >= g.da ? { q: 1, t: 'dentro' } : S >= g.da * .8 ? { q: .3, t: 'per poco' } : { q: 0, t: 'lontano' }; }
  const S = sommaS(g, D, R); return S >= g.da && S <= g.a ? { q: 1, t: 'dentro' } : S >= g.da * .8 && S <= g.a * 1.2 ? { q: .3, t: 'per poco' } : { q: 0, t: 'fuori' };
}
// un concorrente gioca lo stesso gioco con i prezzi che crede lui
export function giocaBot(s, r, D, id, lv) {
  const g = s.g; if (g.k === 'allora') { const b = bravura(id, 'storia', lv); return esito(g, D, g.L.map(x => r() < .35 + b * .65 ? x.a : x.op.find(y => y !== x.a))); }
  const C = g.L.map(i => crede(r, id, D.oggetti[i], lv));
  if (g.k === 'catena') return esito(g, D, C.slice(1).map((c, i) => c > D.oggetti[g.L[i]].p ? 1 : 0));
  if (g.k === 'abbina') { const o = g.L.map((_, i) => i), a = [...o].sort((x, y) => C[x] - C[y]), v = [...o].sort((x, y) => D.oggetti[g.L[x]].p - D.oggetti[g.L[y]].p), R = []; a.forEach((x, j) => R[x] = v[j]); return esito(g, D, R); }
  if (g.k === 'cifre') return esito(g, D, g.alt.map((A, j) => { let me = null; const va = (i, p) => { if (i === A.length) { const v = +p.join('') / (D.oggetti[g.L[j]].p < 20 ? 100 : 1), d = Math.abs(Math.log(v / C[j])); if (!me || d < me.d) me = { d, p: [...p] }; return; } for (const c of A[i]) va(i + 1, [...p, c]); }; va(0, []); return me.p; }));
  if (g.k === 'scogliera') return esito(g, D, C.map(tondo));
  if (g.k === 'fascia') { const Q = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) Q.push({ R: [i, j], d: dist(C[i], C[j]) }); Q.sort((a, b) => a.d - b.d); const e = esito(g, D, Q[0].R, 1); return e.q ? e : esito(g, D, Q[1].R, 2); }
  if (g.k === 'fila') return esito(g, D, g.L.map((_, i) => i).sort((x, y) => C[x] - C[y]));
  if (g.k === 'carrello') return esito(g, D, riempie(g, D, C));
  let me = null; for (let m = 1; m < 64; m++) { const L = [0, 1, 2, 3, 4, 5].filter(i => m >> i & 1), S = L.reduce((a, i) => a + C[i], 0), d = Math.abs(Math.log(S / ((g.da + g.a) / 2))); if (!me || d < me.d) me = { d, L }; } return esito(g, D, me.L);
}
// chi riempie il carrello prende ogni volta la cosa e la quantità che, secondo lui, portano più vicino; dopo aver visto il prezzo vero rifà i conti
export function riempie(g, D, C) { const R = [], mira = (g.da * 2 + g.a) / 3; for (let z = 0; z < 5; z++) { const t = cassa(g, D, R); if (t >= g.da) break; let me = null; for (let i = 0; i < 5; i++) if (!R.some(x => x[0] === i)) for (let n = 1; n < 10; n++) { const d = Math.abs(t + n * C[i] - mira) + (t + n * C[i] > g.a ? 9 : 0); if (!me || d < me.d) me = { i, n, d, v: t + n * C[i] }; } if (!me || me.v > g.a && t >= g.da * .8) break; R.push([me.i, me.n]); } return R; }
export const premio = (s, id, q) => Math.round((id === s.vinto ? PALCO : POSTO) * q / 50) * 50;
// ---- ruota
export function ruota(s) { s.ordR = [...s.chi].sort((a, b) => s.soldi[a] - s.soldi[b]); s.n = 0; s.punti = {}; s.lanci = []; s.pos = s.pos ?? 0; s.spar = null; }
export const valore = pos => RUOTA[((Math.round(pos) % 20) + 20) % 20];
export const lancio = (r, forza) => ({ giri: 14 + forza * 34 + r() * 20, dur: 2.6 + forza * 1.8 });
export const somma = L => L.reduce((a, b) => a + b, 0);
// tiene o rilancia: batte già chi c'è stato, e chi deve ancora lanciare ha poche probabilità di fare meglio
export function rilancia(s, id, r) { const v = somma(s.lanci), dopo = s.ordR.length - 1 - s.n, best = Math.max(0, ...Object.values(s.punti).filter(x => x <= 100)); if (v >= 100) return false; if (v < best) return true; if (v === best && v < 65) return true; return v < [35, 52, 62, 70][Math.min(3, dopo)] + (GENTE_TV[id].rischio - .5) * 16; }
export function finisceTurno(s) { const id = s.ordR[s.n], v = somma(s.lanci); s.punti[id] = v; if (v === 100 && !s.spar) s.soldi[id] += CENTO; s.lanci = []; s.n++; if (s.n < s.ordR.length) return null; const b = Object.values(s.punti).filter(x => x <= 100); if (!b.length) { s.n = 0; s.punti = {}; s.spar = [...s.ordR]; return null; } const m = Math.max(...b), W = s.ordR.filter(x => s.punti[x] === m); if (W.length === 1) return W[0]; s.spar = W; s.ordR = W; s.n = 0; s.punti = {}; return null; }
export function finalisti(s, w) { const o = s.chi.filter(x => x !== w).sort((a, b) => s.soldi[b] - s.soldi[a])[0]; s.fin = [w, o]; return s.fin; }
// ---- vetrina
const VETR = [[5, 20], [20, 60], [60, 200], [200, 500], [400, 1800]];
export function vetrina(s, r, D, lv) {
  // un oggetto per fascia, dalla spesa alle cose care, poi mescolati
  const fa = x => VETR.findIndex(([a, b]) => x.p >= a && x.p < b);
  s.v = { L: r.shuffle(prende(s, D, 5, (x, L) => fa(x) >= 0 && L.every(y => fa(y) !== fa(x) && y.fig !== x.fig), (x, L) => x.p >= 5 && x.p < 1800 && L.filter(y => y.fig === x.fig).length < 2)), r: [], n: 0 };
  const b = s.fin.find(x => x !== 'tu'); s.v.b = s.v.L.map(i => dico(tondo(crede(r, b, D.oggetti[i], lv) * (.93 - .06 * (1 - GENTE_TV[b].rischio))))); s.v.vero = cent(s.v.L.reduce((a, i) => a + intero(D.oggetti[i].p), 0));
}
// vince la somma più vicina senza superare; dire un euro a testa non basta: serve almeno metà del valore
export function fineVetrina(s) { const v = s.v, t = cent(somma(v.r)), b = cent(somma(v.b)), ot = t <= v.vero && t >= v.vero * META, ob = b <= v.vero && b >= v.vero * META; v.vince = ot && (!ob || t >= b) ? 'tu' : ob ? 'altro' : 'nessuno'; v.pieno = v.vince === 'tu' && t >= v.vero * (1 - MARGINE); return v.vince; }
