// Il cartellino: tutte le regole, senza disegno.
// Tre giri: asta sul prezzo (chi va più vicino senza superare) e poi un gioco sui prezzi, che tutti fanno in segreto e che per chi ha vinto l'asta vale doppio.
// Poi la ruota (il più vicino a 100 senza superare, uno o due lanci) e la vetrina in due.
import { bravura, GENTE_TV } from '../../js/studio.js';
export const PASTA = 1000, PIENO = 500, PALCO = 3000, POSTO = 1500, CENTO = 1000, GRADINI = 25, MARGINE = .1;
export const RUOTA = [100, 15, 80, 35, 60, 20, 40, 75, 55, 95, 50, 85, 30, 65, 10, 45, 70, 25, 90, 5];
export const GIOCHI = {
  catena: { n: 'Su o giù', d: 'Una fila di oggetti: il prossimo costa di più o di meno? Al primo errore ti fermi.' },
  abbina: { n: 'I cartellini', d: 'Quattro oggetti e quattro cartellini. Metti a ognuno il suo.' },
  cifre: { n: 'Cifra o cifra', d: 'Ogni cifra del prezzo è una di due. Due oggetti da indovinare.' },
  scogliera: { n: 'La scogliera', d: 'Tre prezzi da dire. Più sbagli e più passi fa l’alpinista: dopo venticinque cade.' },
  fascia: { n: 'Prezzo gemello', d: 'Due dei quattro oggetti costano quasi uguale. Trovali.' },
  allora: { n: 'Allora e poi', d: 'Lo stesso oggetto in anni diversi. Di che anno è questo prezzo?' },
  spesa: { n: 'Il sacchetto', d: 'Scegli gli oggetti in modo che la somma stia fra due cifre.' }
};
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.28318 * r());
// quanto un concorrente crede che costi: il prezzo vero con un errore, più piccolo se è bravo in quella materia
export const crede = (r, id, x, lv) => x.p * Math.exp(gauss(r) * .8 * (1 - bravura(id, x.m, lv)));
export const tondo = n => { if (n < 20) return Math.max(.5, Math.round(n * 2) / 2); const k = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1); return Math.round(n / k) * k; };
export const intero = p => p >= 20 ? Math.round(p) : p;
const dist = (a, b) => Math.max(a, b) / Math.min(a, b);
// prende dalla lista (i mai visti prima) gli oggetti che vanno bene, e li manda in fondo
// se non bastano, si riprova con la seconda condizione, più larga
function prende(s, D, n, ok, largo) { let L = []; for (const i of [...s.ord]) { if (L.length === n) break; if (ok(D.oggetti[i], L.map(k => D.oggetti[k]))) L.push(i); } if (L.length < n && largo) return prende(s, D, n, largo); for (const i of L) { s.ord.splice(s.ord.indexOf(i), 1); s.ord.push(i); } return L; }
export function nuova(r, gente, ord, serie) { const chi = r.shuffle(['tu', ...gente]); return { fase: 'inizio', chi, soldi: Object.fromEntries(chi.map(x => [x, 0])), giro: 0, ord, serie, giochi: r.shuffle(Object.keys(GIOCHI)).slice(0, 3) }; }
// ---- asta
export function asta(s, r, D) { s.x = prende(s, D, 1, x => x.p >= 24 && x.p < 60000)[0]; s.dette = {}; s.ordine = s.chi.map((_, i) => s.chi[(i + s.giro) % s.chi.length]); s.n = 0; s.tetto = null; }
export function offerta(s, r, D, id, lv) {
  const x = D.oggetti[s.x], ri = GENTE_TV[id].rischio, G = Object.values(s.dette); let c = crede(r, id, x, lv); if (s.tetto) c = Math.min(c, s.tetto * (.6 + .3 * r()));
  // chi parla per ultimo può stare un euro sopra chi secondo lui è già vicino
  const max = Math.max(0, ...G.filter(y => y < c)); if (s.n === s.chi.length - 1 && max && r() < .35 + ri * .5) return max + 1;
  let v = tondo(c * (1 - .16 * (1 - ri) - .03)); while (G.includes(v)) v = Math.max(1, v - 1); return Math.max(1, Math.round(v));
}
export function chiudeAsta(s, D) { const p = intero(D.oggetti[s.x].p), L = s.chi.filter(c => s.dette[c] <= p); if (!L.length) { s.tetto = Math.min(...Object.values(s.dette)); return null; } const v = L.reduce((a, b) => s.dette[b] > s.dette[a] ? b : a); s.vinto = v; s.soldi[v] += PASTA + (s.dette[v] === p ? PIENO : 0); return v; }
// ---- i giochi sui prezzi
export function gioco(s, r, D, k) {
  const g = { k, n: 0 }, tutti = x => x.p >= .5 && x.p < 60000, P = i => D.oggetti[i].p;
  if (k === 'catena') { g.L = prende(s, D, 6, (x, L) => tutti(x) && (!L.length || dist(x.p, L.at(-1).p) >= 1.12 && dist(x.p, L.at(-1).p) < 5) && L.filter(z => z.fig === x.fig).length < 2, (x, L) => tutti(x) && (!L.length || dist(x.p, L.at(-1).p) >= 1.12)); g.r = []; }
  if (k === 'abbina') { g.L = prende(s, D, 4, (x, L) => tutti(x) && L.every(y => dist(x.p, y.p) >= 1.25 && dist(x.p, y.p) < 9), (x, L) => tutti(x) && L.every(y => dist(x.p, y.p) >= 1.25)); g.car = r.shuffle(g.L.map((_, i) => i)); g.r = [null, null, null, null]; }
  if (k === 'cifre') { g.L = prende(s, D, 2, x => x.p >= 95 && x.p < 60000); g.alt = g.L.map(i => [...String(intero(P(i)))].map((c, j) => { let a; do a = r.int(j ? 0 : 1, 9); while (Math.abs(a - c) < 2); return r() < .5 ? [+c, a] : [a, +c]; })); g.r = g.alt.map(a => a.map(() => null)); }
  if (k === 'scogliera') { g.L = prende(s, D, 3, x => x.p >= 24 && x.p < 1500); g.r = []; g.passi = []; }
  if (k === 'fascia') { let a, b; const O = s.ord.filter(i => tutti(D.oggetti[i])); fuori: for (const i of O) for (const j of O) if (i !== j && dist(P(i), P(j)) <= 1.08 && P(i) !== P(j)) { a = i; b = j; break fuori; } g.c = [a, b]; const C = prende(s, D, 2, (x, L) => tutti(x) && x !== D.oggetti[a] && x !== D.oggetti[b] && dist(x.p, P(a)) >= 1.25 && dist(x.p, P(a)) < 6 && L.every(y => dist(x.p, y.p) >= 1.3), (x, L) => tutti(x) && x !== D.oggetti[a] && x !== D.oggetti[b] && [P(a), P(b), ...L.map(y => y.p)].every(y => dist(x.p, y) >= 1.2)); g.L = r.shuffle([a, b, ...C]); for (const i of [a, b]) { s.ord.splice(s.ord.indexOf(i), 1); s.ord.push(i); } g.r = []; g.prove = 0; }
  if (k === 'allora') { g.L = []; for (let q = 0; q < 4; q++) { const i = s.serie.shift(); s.serie.push(i); const T = D.serie[i].t; let a, b, n = 0; do { a = r.pick(T); b = r.pick(T); } while ((a === b || dist(a.p, b.p) < 1.07) && n++ < 90); g.L.push({ i, p: a.p, a: a.a, op: [a.a, b.a].sort((x, y) => x - y) }); } g.r = []; }
  if (k === 'spesa') { const base = prende(s, D, 6, (x, L) => x.p >= 20 && x.p < 950 && L.every(y => dist(x.p, y.p) >= 1.06)); g.L = base; const q = r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, r.int(2, 3)), S = q.reduce((a, i) => a + intero(P(base[i])), 0), u = S > 1000 ? 50 : 10; g.da = Math.floor(S * (.9 + r() * .03) / u) * u; g.a = Math.ceil(S * (1.07 + r() * .03) / u) * u; g.r = []; }
  s.g = g;
}
const CAT = [0, .1, .25, .45, .7, 1], ABB = [0, .1, .4, .4, 1], ALL = [0, 0, .25, .5, 1];
export const passi = (detto, vero) => Math.min(GRADINI + 1, Math.ceil(Math.abs(detto - vero) / vero * 100 / 4));
export const sommaS = (g, D, L) => L.reduce((a, i) => a + intero(D.oggetti[g.L[i]].p), 0);
// il risultato, da 0 a 1, dato quello che si è risposto
export function esito(g, D, R = g.r, prove = g.prove) {
  const P = i => D.oggetti[i].p;
  if (g.k === 'catena') { let n = 0; for (const x of R) { if (x === (P(g.L[n + 1]) > P(g.L[n]) ? 1 : 0)) n++; else break; } return { q: CAT[n], t: `${n} su 5` }; }
  if (g.k === 'abbina') { const n = R.filter((x, i) => x === i).length; return { q: ABB[n], t: `${n} su 4` }; }
  if (g.k === 'cifre') { let q = 0, n = 0; g.L.forEach((i, j) => { const v = [...String(intero(P(i)))].map(Number); if (v.every((c, z) => c === R[j][z])) { q += .5; n++; } else if (v[0] === R[j][0]) q += .1; }); return { q, t: n === 2 ? 'tutti e due' : n ? 'uno su due' : 'nessuno intero' }; }
  if (g.k === 'scogliera') { const n = g.L.reduce((a, i, j) => a + (R[j] === undefined ? 0 : passi(R[j], intero(P(i)))), 0); return n > GRADINI ? { q: 0, t: 'giù dalla scogliera' } : { q: 1, t: `${n} passi` }; }
  if (g.k === 'fascia') { const ok = R.length === 2 && g.c.every(i => R.includes(g.L.indexOf(i))); return ok ? { q: prove > 1 ? .4 : 1, t: prove > 1 ? 'al secondo colpo' : 'al primo colpo' } : { q: 0, t: 'non trovato' }; }
  if (g.k === 'allora') { const n = g.L.filter((x, i) => R[i] === x.a).length; return { q: ALL[n], t: `${n} su 4` }; }
  const S = sommaS(g, D, R); return S >= g.da && S <= g.a ? { q: 1, t: 'dentro' } : S >= g.da * .8 && S <= g.a * 1.2 ? { q: .3, t: 'per poco' } : { q: 0, t: 'fuori' };
}
// un concorrente gioca lo stesso gioco con i prezzi che crede lui
export function giocaBot(s, r, D, id, lv) {
  const g = s.g; if (g.k === 'allora') { const b = bravura(id, 'storia', lv); return esito(g, D, g.L.map(x => r() < .35 + b * .65 ? x.a : x.op.find(y => y !== x.a))); }
  const C = g.L.map(i => crede(r, id, D.oggetti[i], lv));
  if (g.k === 'catena') return esito(g, D, C.slice(1).map((c, i) => c > D.oggetti[g.L[i]].p ? 1 : 0));
  if (g.k === 'abbina') { const o = g.L.map((_, i) => i), a = [...o].sort((x, y) => C[x] - C[y]), v = [...o].sort((x, y) => D.oggetti[g.L[x]].p - D.oggetti[g.L[y]].p), R = []; a.forEach((x, j) => R[x] = v[j]); return esito(g, D, R); }
  if (g.k === 'cifre') return esito(g, D, g.alt.map((A, j) => { let me = null; const va = (i, p) => { if (i === A.length) { const v = +p.join(''), d = Math.abs(Math.log(v / C[j])); if (!me || d < me.d) me = { d, p: [...p] }; return; } for (const c of A[i]) va(i + 1, [...p, c]); }; va(0, []); return me.p; }));
  if (g.k === 'scogliera') return esito(g, D, C.map(tondo));
  if (g.k === 'fascia') { const Q = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) Q.push({ R: [i, j], d: dist(C[i], C[j]) }); Q.sort((a, b) => a.d - b.d); const e = esito(g, D, Q[0].R, 1); return e.q ? e : esito(g, D, Q[1].R, 2); }
  let me = null; for (let m = 1; m < 64; m++) { const L = [0, 1, 2, 3, 4, 5].filter(i => m >> i & 1), S = L.reduce((a, i) => a + C[i], 0), d = Math.abs(Math.log(S / ((g.da + g.a) / 2))); if (!me || d < me.d) me = { d, L }; } return esito(g, D, me.L);
}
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
export function vetrina(s, r, D, lv) { s.v = { L: prende(s, D, 5, (x, L) => x.p >= 24 && x.p < 1800 && L.filter(y => y.fig === x.fig).length < 2), r: [], n: 0 }; const b = s.fin.find(x => x !== 'tu'); s.v.b = s.v.L.map(i => Math.max(1, Math.round(tondo(crede(r, b, D.oggetti[i], lv) * (.97 - .06 * (1 - GENTE_TV[b].rischio)))))); s.v.vero = s.v.L.reduce((a, i) => a + intero(D.oggetti[i].p), 0); }
export function fineVetrina(s) { const v = s.v, t = somma(v.r), b = somma(v.b), ot = t <= v.vero, ob = b <= v.vero; v.vince = ot && (!ob || t >= b) ? 'tu' : ob ? 'altro' : 'nessuno'; v.pieno = v.vince === 'tu' && t >= v.vero * (1 - MARGINE); return v.vince; }
