// La licita: un sistema solo per tutti e quattro. Ogni situazione dà un elenco ordinato di regole pubbliche; chi dichiara usa la prima che va bene per la sua mano,
// chi ascolta legge le stesse regole al contrario. Così ogni licita si può spiegare, e nessuno sa più degli altri.
// Una regola: { c licita, t che cosa vuol dire, k come si contano i punti (o onori, l onori e lunghezza, s onori e sostegno), p [min, max], l [[seme, min, max]…], b bilanciata, fe [semi da fermare], f 1 = il compagno deve parlare, 2 = fino a manche, cv convenzione, x prova in più sulla mano, xt che cosa prova }
import { PASSO, CONTRO, SUR, sm, rg, liv, den, lic, pt, lung, asta, lecita, SEMI, SEGNI, inZona } from './regole.js';
const Q = 40, N = [3, 2], M = [1, 0], nob = s => s > 1;
// ---- la mano vista da chi conta
export function pesa(m) { const l = lung(m), o = pt(m), h = [0, 0, 0, 0]; for (const c of m) h[sm(c)] |= 1 << rg(c); const v = [...l].sort((a, b) => b - a); return { m, l, h, o, lu: o + l.reduce((a, x) => a + Math.max(0, x - 4), 0), b: v[3] >= 2 && v[0] <= 5 && v[1] <= 4 && !(v[3] === 2 && v[2] === 2), v, assi: h.reduce((a, x) => a + (x >> 12 & 1), 0), re: h.reduce((a, x) => a + (x >> 11 & 1), 0) }; }
export const sostegno = (H, s) => H.o + (H.l[s] < 3 ? 0 : H.l.reduce((a, x, i) => a + (i === s ? 0 : x === 0 ? H.l[s] > 3 ? 5 : 3 : x === 1 ? H.l[s] > 3 ? 3 : 2 : x === 2 ? 1 : 0), 0));
export const ferma = (H, s) => { const x = H.h[s], n = H.l[s]; return !!(x >> 12 & 1 || x >> 11 & 1 && n > 1 || x >> 10 & 1 && n > 2 || x >> 9 & 1 && n > 3); };
const bello = (H, s) => { const x = H.h[s], n3 = (x >> 12 & 1) + (x >> 11 & 1) + (x >> 10 & 1), n5 = n3 + (x >> 9 & 1) + (x >> 8 & 1); return n3 > 1 || n5 > 2; }, decente = (H, s) => { const x = H.h[s]; return (x >> 12 & 1) * 2 + (x >> 11 & 1) * 2 + (x >> 10 & 1) + (x >> 9 & 1) * .5 + (x >> 8 & 1) * .5 >= 2; };
export const conta = (H, k, s) => k === 'o' ? H.o : k === 's' ? sostegno(H, s) : H.lu;
export function vale(r, H) { const p = conta(H, r.k, r.s), q = r.q || r.p; if (p < q[0] || p > q[1]) return false; if (r.b && !H.b) return false; for (const [s, a, b] of r.l) if (H.l[s] < a || H.l[s] > b) return false; for (const s of r.fe) if (!ferma(H, s)) return false; return !r.x || r.x(H); }
const g = (c, t, o = {}) => { const r = { c, t, k: 'l', p: [0, Q], l: [], fe: [], ...o }; if (!r.p[0] && r.p[1] === Q && !r.l.length && !r.x && !r.b && !r.cv && !r.fe.length) r.ri = 1; return r; }, L = (s, a, b = 13) => [s, a, b];
// ---- apertura: nessuno ha ancora parlato
function aperture(I) {
  const R = [g(lic(2, 0), 'mano molto forte, qualunque forma: non parla dei fiori', { k: 'o', p: [22, Q], f: 1, cv: 'forte' }), g(lic(2, 4), 'apertura forte e bilanciata', { k: 'o', p: [20, 21], b: 1 }), g(lic(1, 4), 'apertura bilanciata', { k: 'o', p: [15, 17], b: 1 })];
  const l5 = (H, s) => H.l[s] >= Math.max(...H.l) || H.l[s] > 4 && H.l[s] >= Math.max(H.l[0], H.l[1]);
  R.push(g(lic(1, 3), 'apertura', { p: [12, 21], q: [12, Q], l: [L(3, 5)], x: H => H.o > 10 && H.o < 22 && H.l[3] >= H.l[2] && l5(H, 3), xt: 'almeno 11 punti in onori, e il seme più lungo' }), g(lic(1, 2), 'apertura', { p: [12, 21], q: [12, Q], l: [L(2, 5)], x: H => H.o > 10 && H.o < 22 && l5(H, 2), xt: 'almeno 11 punti in onori, e il seme più lungo' }));
  R.push(g(lic(1, 1), 'apertura; nessun nobile quinto, o quadri più lunghe', { p: [12, 21], q: [12, Q], l: [L(1, 3)], x: H => H.o > 10 && H.o < 22 && (H.l[1] > 3 && H.l[1] >= H.l[0] || H.l[1] === 3 && H.l[0] < 3), xt: 'almeno 11 punti in onori, e il minore più lungo' }), g(lic(1, 0), 'apertura; nessun nobile quinto, o fiori più lunghi', { p: [12, 21], q: [12, Q], l: [L(0, 3)], x: H => H.o > 10 && H.o < 22, xt: 'almeno 11 punti in onori' }));
  const v = inZona(I.z, I.g); for (const s of [3, 2, 1]) R.push(g(lic(2, s), 'debole, con sei carte buone: serve a dare fastidio', { k: 'o', p: [6, 10], l: [L(s, 6, 6), ...(s === 3 ? [L(2, 0, 3)] : s === 2 ? [L(3, 0, 3)] : [L(3, 0, 3), L(2, 0, 3)])], x: H => bello(H, s), xt: 'due onori alti, o tre fra i cinque' }));
  for (const s of [3, 2, 1, 0]) { if (s > 1) R.push(g(lic(4, s), 'sbarramento: seme lunghissimo, poco altro', { k: 'o', p: [5, 10], l: [L(s, 8)], x: H => decente(H, s) })); R.push(g(lic(3, s), 'sbarramento: sette carte, poco altro', { k: 'o', p: [v ? 6 : 4, 10], l: [L(s, 7)], x: H => decente(H, s), xt: 'onori nel seme lungo' })); }
  R.push(g(PASSO, 'meno di un’apertura', { p: [0, 12], q: [0, Q] })); return R;
}
// ---- risposte
const slamS = (P, s) => g(lic(4, 4), `Blackwood: quanti assi hai? Atout ${SEMI[s]}`, { k: 's', s, p: [32 - P.p[0], Q], f: 1, cv: 'assi', at: s, l: [L(s, Math.max(1, 8 - P.l[s][0]))] });
function risposte(I) {
  const P = I.ann[I.m], b = I.ap.b, l = liv(b), s = den(b), R = [], pass = (p, t) => R.push(g(PASSO, t, { p }));
  if (I.ap.cv === 'forte') { for (const x of [3, 2]) R.push(g(lic(2, x), 'positiva', { p: [8, Q], l: [L(x, 5)], f: 2 })); for (const x of [1, 0]) R.push(g(lic(3, x), 'positiva', { p: [8, Q], l: [L(x, 5)], f: 2 })); R.push(g(lic(2, 1), 'attesa: dimmi che mano hai. Non parla dei quadri', { f: 1, cv: 'attesa' })); return R; }
  if (s === 4 && l < 3) return suSenza(I, l, P);
  if (l === 1) {
    if (nob(s)) {
      R.push(slamS(P, s), g(lic(4, s), 'manche con appoggio', { k: 's', s, p: [13, 15], l: [L(s, 3)] }), g(lic(3, s), 'appoggio con invito a manche', { k: 's', s, p: [10, 12], l: [L(s, 3)] }), g(lic(2, s), 'appoggio, mano limitata', { k: 's', s, p: [6, 9], l: [L(s, 3)] }));
      if (s === 2) R.push(g(lic(1, 3), 'colore nuovo', { p: [6, Q], l: [L(3, 4)], f: 1 }));
      R.push(g(lic(3, 4), 'manche, senza appoggio', { k: 'o', p: [13, 15], b: 1, l: [L(s, 0, 2)] }), g(lic(2, 4), 'invito a manche, senza appoggio', { k: 'o', p: [11, 12], b: 1, l: [L(s, 0, 2)] }));
      for (const x of [2, 1, 0]) if (x < s) R.push(g(lic(2, x), 'colore nuovo, mano buona', { p: [11, Q], l: [L(x, x === 2 ? 5 : 4)], x: H => [0, 1].every(y => y >= s || y === x || H.l[y] < H.l[x] || H.l[y] === H.l[x] && x > y || x === 2 && H.l[y] === H.l[x]), xt: 'è il più lungo dei tuoi', f: 1 }));
      R.push(g(lic(4, s), 'manche con appoggio', { k: 's', s, p: [16, 18], l: [L(s, 3)] }), g(lic(3, 4), 'manche, senza appoggio', { k: 'o', p: [13, Q] }), g(lic(1, 4), 'mano limitata, senza appoggio', { k: 'o', p: [6, 10] }), g(lic(2, 4), 'invito a manche', { k: 'o', p: [11, 12] }));
    } else {
      R.push(g(lic(1, 3), 'colore nuovo', { p: [6, Q], l: [L(3, 4)], x: H => H.l[3] > H.l[2] || H.l[3] === H.l[2] && H.l[3] > 4, xt: 'con quattro e quattro si dice prima cuori', f: 1 }), g(lic(1, 2), 'colore nuovo', { p: [6, Q], l: [L(2, 4)], f: 1 }));
      R.push(g(lic(3, 4), 'manche, senza nobili quarti', { k: 'o', p: [13, 16], b: 1 }), g(lic(2, 4), 'invito a manche, senza nobili quarti', { k: 'o', p: [11, 12], b: 1 }), g(lic(1, 4), 'mano limitata, senza nobili quarti', { k: 'o', p: [6, 10], b: 1 }));
      if (s === 0) R.push(g(lic(1, 1), 'colore nuovo, senza nobili quarti', { p: [6, Q], l: [L(1, 4)], f: 1 })); else R.push(g(lic(2, 0), 'colore nuovo, mano buona', { p: [11, Q], l: [L(0, 4)], f: 1 }));
      const n = s ? 4 : 5; R.push(g(lic(3, s), 'appoggio con invito', { p: [11, 13], l: [L(s, n)] }), g(lic(2, s), 'appoggio, mano limitata', { p: [6, 10], l: [L(s, n)] }), g(lic(3, 4), 'manche', { p: [13, Q] }), g(lic(1, 4), 'mano limitata', { p: [6, 12] }));
    }
    pass([0, 5], 'meno di 6 punti'); return R;
  }
  // il compagno ha aperto debole
  const n = P.l[s][0], ma = Math.max(0, 14 + (l > 2 ? 1 : 0)); if (nob(s)) R.push(slamS(P, s), g(lic(4, s), 'per giocarla', { k: 's', s, p: [ma, Q], l: [L(s, Math.max(1, 8 - n))] }), g(lic(4, s), 'allunga lo sbarramento', { p: [0, ma], l: [L(s, Math.max(3, 10 - n))] }));
  R.push(g(lic(3, 4), 'per giocarla', { k: 'o', p: [16, 22], x: H => [0, 1, 2, 3].every(x => x === s || ferma(H, x)), xt: 'tutti gli altri semi fermati' })); for (const x of N) if (x !== s && !(l === 3 && x < s)) R.push(g(lic(l + (x < s ? 1 : 0), x), 'colore nuovo, mano forte', { p: [15, Q], l: [L(x, 5)], f: 1 }));
  if (l === 2) R.push(g(lic(3, s), 'allunga lo sbarramento: non è un invito', { k: 's', s, p: [5, 13], l: [L(s, 3)] })); if (!nob(s)) R.push(g(lic(5, s), 'per giocarla', { p: [17, Q], l: [L(s, Math.max(2, 9 - n))] })); R.push(g(PASSO, 'niente da aggiungere')); return R;
}
// il compagno ha detto 1SA (15-17) o 2SA
function suSenza(I, l, P) {
  const a = P.p[0], z = P.p[1], u = l + 1, man = 25 - a, inv = 25 - z, R = [];
  R.push(g(lic(6, 4), 'piccolo slam: insieme fanno almeno 33', { k: 'o', p: [33 - a, 36 - a], b: 1 }), g(lic(7, 4), 'grande slam: insieme fanno almeno 37', { k: 'o', p: [37 - a, Q], b: 1 }), g(lic(4, 4), 'invito a slam: con il massimo si va a sei', { k: 'o', p: [33 - z, 32 - a], b: 1, cv: 'quantita' }));
  for (const s of N) R.push(g(lic(4, s), 'per giocarla', { p: [man, 32 - a], l: [L(s, 6)] })); for (const s of N) R.push(g(lic(3, s), 'cinque carte e mano da manche: scegli fra il colore e 3SA', { k: 'o', p: [man, Q], l: [L(s, 5)], f: 2, x: H => H.l[5 - s] < 4, xt: 'l’altro nobile non è quarto' }));
  R.push(g(lic(u, 0), `Stayman: hai un nobile quarto? Non parla dei fiori`, { k: 'o', p: [l === 1 ? inv : man, Q], cv: 'stayman', f: 1, x: H => (H.l[2] > 3 || H.l[3] > 3) && H.v[0] + H.v[3] !== 7, xt: 'almeno un nobile quarto, e non 4-3-3-3' }));
  if (l === 1) for (const s of [3, 2, 1]) R.push(g(lic(2, s), 'debole, per giocarla', { k: 'o', p: [0, inv - 1], l: [L(s, 5)] }));
  R.push(g(lic(3, 4), 'manche', { k: 'o', p: [man, 32 - a] }), g(lic(6, 4), 'piccolo slam', { k: 'o', p: [33 - a, Q] })); if (l === 1) R.push(g(lic(2, 4), 'invito a manche', { k: 'o', p: [inv, man - 1] })); R.push(g(PASSO, 'non basta per la manche', { k: 'o', p: [0, Math.max(0, l === 1 ? inv - 1 : man - 1)] })); return R;
}
// ---- convenzioni in corso
function convenzioni(I) {
  const u = I.ul[I.m], P = I.ann[I.m], io = I.ul[I.g], R = []; if (!I.libero || !u) return null;
  if (u.cv === 'stayman') { const l = liv(u.c); return [g(lic(l, 2), 'quattro cuori (e forse anche quattro picche)', { l: [L(2, 4)], cv: 'nobile' }), g(lic(l, 3), 'quattro picche, non quattro cuori', { l: [L(3, 4), L(2, 0, 3)], cv: 'nobile' }), g(lic(l, 1), 'nessun nobile quarto. Non parla dei quadri', { l: [L(2, 0, 3), L(3, 0, 3)], cv: 'nobile' })]; }
  if (io?.cv === 'stayman' && u.cv === 'nobile') { const l = liv(u.c), s = den(u.c), a = P.p[0], z = P.p[1], man = 25 - a, inv = 25 - z;
    if (s > 1) { R.push(slamS({ ...P, l: P.l }, s)); R.push(g(lic(4, s), 'manche: il fit c’è', { k: 's', s, p: [man, 32 - a], l: [L(s, 4)] })); if (l === 2) R.push(g(lic(3, s), 'il fit c’è: invito a manche', { k: 's', s, p: [inv, man - 1], l: [L(s, 4)] })); if (s === 2 && l === 2) R.push(g(lic(2, 3), 'cinque picche, invito', { k: 'o', p: [inv, man - 1], l: [L(3, 5)] })); }
    else for (const x of N) { R.push(g(lic(3, x), 'cinque carte e mano da manche', { k: 'o', p: [man, Q], l: [L(x, 5)], f: 2 })); if (l === 2) R.push(g(lic(2, x), 'cinque carte, invito', { k: 'o', p: [inv, man - 1], l: [L(x, 5)] })); }
    R.push(g(lic(6, 4), 'piccolo slam', { k: 'o', p: [33 - a, Q] }), g(lic(4, 4), 'invito a slam', { k: 'o', p: [33 - z, 32 - a], cv: 'quantita' }), g(lic(3, 4), s > 1 ? `manche; quattro ${SEMI[5 - s]}, non ${SEMI[s]}` : 'manche', { k: 'o', p: [man, 32 - a], cv: 'altro' })); if (l === 2) R.push(g(lic(2, 4), s > 1 ? `invito; quattro ${SEMI[5 - s]}, non ${SEMI[s]}` : 'invito a manche', { k: 'o', p: [inv, man - 1], cv: 'altro' })); R.push(g(PASSO, 'basta così')); return R.filter(r => lecita(I.a, I.maz, r.c)); }
  if (io?.cv === 'nobile' && u.cv === 'altro' && den(io.c) === 2) { const inv = u.c === lic(2, 4); R.push(g(lic(4, 3), 'anche quattro picche: il fit c’è', { k: 'o', p: [inv ? 17 : 0, Q], l: [L(3, 4)] })); if (inv) R.push(g(lic(3, 3), 'anche quattro picche, mano minima', { k: 'o', p: [0, 16], l: [L(3, 4)] }), g(lic(3, 4), 'accetta l’invito', { k: 'o', p: [17, Q] })); R.push(g(PASSO, 'basta così')); return R; }
  if (u.cv === 'quantita') return [g(lic(6, 4), 'mano massima: accetta', { k: 'o', p: [I.ann[I.g].p[1], Q] }), g(PASSO, 'mano non massima', { k: 'o' })];
  if (u.cv === 'assi') return [0, 1, 2, 3].map(n => g(lic(5, n), n ? n === 1 ? 'un asso' : `${n} assi` : 'nessun asso, oppure quattro', { cv: 'rassi', x: H => n ? H.assi === n : H.assi % 4 === 0, xt: 'è il numero dei tuoi assi', at: u.at, n }));
  if (u.cv === 're') return [0, 1, 2, 3, 4].map(n => g(lic(6, n), n ? n === 1 ? 'un re' : `${n} re` : 'nessun re', { cv: 'rre', x: H => H.re === n, xt: 'è il numero dei tuoi re', at: u.at, n }));
  if (io?.cv === 'assi' && u.cv === 'rassi') { const at = io.at, n = u.n, T = H => H.assi + (n === 0 && H.assi === 0 ? 0 : n), P6 = lic(6, at), P5 = lic(5, at), t = `atout ${SEMI[at]}`; R.push(g(lic(5, 4), 'gli assi ci sono tutti: quanti re hai?', { k: 's', s: at, p: [36 - P.p[0], Q], x: H => T(H) === 4, xt: 'i quattro assi in due', f: 1, cv: 're', at }), g(P6, `piccolo slam, ${t}: manca al massimo un asso`, { x: H => T(H) >= 3, xt: 'almeno tre assi in due' })); if (u.c === P5) R.push(g(PASSO, 'mancano due assi: ci si ferma')); else if (u.c < P5) R.push(g(P5, 'mancano due assi: ci si ferma a cinque')); else R.push(g(P6, `${t}: cinque non si può più dire`)); return R; }
  if (io?.cv === 're' && u.cv === 'rre') { const at = io.at, n = u.n; R.push(g(lic(7, at), 'grande slam: assi e re ci sono tutti', { x: H => H.re + n === 4, xt: 'i quattro re in due' })); if (u.c === lic(6, at)) R.push(g(PASSO, 'manca un re: basta il piccolo slam')); else if (u.c < lic(6, at)) R.push(g(lic(6, at), 'manca un re: piccolo slam')); else R.push(g(lic(7, at), 'sei non si può più dire')); return R; }
  if (io?.cv === 'rassi' || io?.cv === 'rre') return [g(PASSO, 'decide chi ha chiesto gli assi')];
  if (io?.cv === 'forte' && u.c >= 0) { // apertura di 2♣, seconda parola
    const b = u.c; R.push(g(lic(2, 4), 'bilanciata', { k: 'o', p: [22, 24], b: 1 }), g(lic(3, 4), 'bilanciata', { k: 'o', p: [25, 27], b: 1 }), g(lic(6, 4), 'bilanciata, enorme', { k: 'o', p: [28, Q], b: 1 })); const s = den(b); if (u.cv !== 'attesa' && s > 1) R.push(g(lic(3, s), 'il fit c’è, si va almeno a manche', { l: [L(s, 3)], f: 2 }));
    for (const x of [3, 2, 1, 0]) R.push(g(lic(x > 1 && b < lic(2, x) ? 2 : 3, x), 'naturale, mano enorme', { p: [22, Q], l: [L(x, x > 1 ? 5 : 4)], f: 2, x: H => H.l[x] === Math.max(...H.l), xt: 'è il seme più lungo' })); R.push(g(lic(3, 4), 'per giocarla')); return R.filter(r => r.c > b); }
  if (io?.cv === 'attesa' && u.c === lic(2, 4)) return suSenza(I, 2, P);
  return null;
}
// ---- seconda parola di chi ha aperto di uno a colore
function seconda(I) {
  const x = den(I.ap.b), u = I.ul[I.m], y = den(u.c), l = liv(u.c), R = [], ch = s => { let c = lic(l, s); while (c <= I.b) c += 5; return c; }, salto = s => ch(s) + 5;
  if (l === 1 && y < 4) {
    if (y > 1) R.push(g(lic(4, y), 'manche: il fit c’è', { k: 's', s: y, p: [19, Q], l: [L(y, 4)] }), g(lic(3, y), 'il fit c’è, mano buona: invito', { k: 's', s: y, p: [16, 18], l: [L(y, 4)] }), g(lic(2, y), 'il fit c’è, mano minima', { k: 's', s: y, p: [12, 15], l: [L(y, 4)] }));
    if (x < 3 && y === 2) { R.push(g(lic(2, 3), 'secondo colore, mano da manche', { p: [19, Q], l: [L(3, 4)], f: 2 }), g(lic(1, 3), 'quattro picche', { p: [12, 18], l: [L(3, 4)] })); } if (y === 1) for (const s of [2, 3]) R.push(g(lic(2, s), 'secondo colore, mano da manche', { p: [19, Q], l: [L(s, 4)], f: 2 }), g(lic(1, s), 'colore quarto', { p: [12, 18], l: [L(s, 4)] }));
    R.push(g(lic(1, 4), 'bilanciata, minima', { k: 'o', p: [11, 14], b: 1 }), g(lic(2, 4), 'bilanciata, forte', { k: 'o', p: [18, 19], b: 1 }));
  } else if (l === 1) {
    R.push(g(lic(3, 4), 'manche', { k: 'o', p: [19, Q], b: 1 }), g(lic(2, 4), 'invito a manche', { k: 'o', p: [18, 18], b: 1 }), g(PASSO, 'bilanciata, minima', { k: 'o', p: [0, 14], b: 1 }));
  } else { // il compagno ha detto un colore nuovo al livello di due: almeno 11 punti
    if (y > 1) R.push(g(lic(4, y), 'il fit c’è', { k: 's', s: y, p: [15, Q], l: [L(y, 3)] }), g(lic(3, y), 'il fit c’è', { k: 's', s: y, p: [12, 14], l: [L(y, 3)] })); if (x > 1) R.push(g(lic(4, x), 'colore lungo, mano buona', { p: [16, Q], l: [L(x, 6)] }), g(lic(2, x), 'sei carte', { p: [12, 15], l: [L(x, 6)] }));
    R.push(g(lic(3, 4), 'bilanciata, forte', { k: 'o', p: [18, Q], b: 1 }), g(lic(2, 4), 'bilanciata, minima', { k: 'o', p: [11, 14], b: 1 })); for (const s of [3, 2, 1, 0]) if (s !== x && s !== y) R.push(g(ch(s), 'secondo colore', { p: [ch(s) >= 10 || s > x ? 15 : 12, Q], l: [L(s, 4)], f: 1 })); if (y < 2) R.push(g(lic(3, y), 'appoggio', { p: [12, 17], l: [L(y, 4)] })); R.push(g(ch(x), 'mano minima', { p: [12, Q] })); return R;
  }
  for (const s of [3, 2, 1, 0]) if (s !== x && s !== y) { if (s < x) R.push(g(salto(s), 'secondo colore, mano da manche', { p: [19, Q], l: [L(s, 4)], f: 2 })); else if (ch(s) > 4) R.push(g(ch(s), 'secondo colore più alto del primo: mano forte', { p: [17, Q], l: [L(s, 4)], f: 1 })); }
  R.push(g(salto(x), 'sei carte, invito', { p: [16, 18], l: [L(x, 6)] })); if (x > 1) R.push(g(lic(4, x), 'sei carte, mano da manche', { p: [19, Q], l: [L(x, 6)] })); R.push(g(ch(x), 'sei carte, mano minima', { p: [12, 15], l: [L(x, 6)] }));
  for (const s of [3, 2, 1, 0]) if (s < x && s !== y) R.push(g(ch(s), 'secondo colore', { p: [12, 18], l: [L(s, 4)] })); if (l === 1 && y < 2 && y !== x) R.push(g(lic(3, y), 'appoggio con invito', { p: [16, 18], l: [L(y, 4)] }), g(lic(2, y), 'appoggio', { p: [12, 15], l: [L(y, 4)] }));
  R.push(g(lic(3, 4), 'manche', { k: 'o', p: [19, Q] }), g(ch(x), 'mano minima', { p: [12, 18], l: [L(x, 5)] })); if (y === 4) R.push(g(PASSO, 'basta così')); R.push(g(l === 1 && y < 4 ? lic(1, 4) : ch(4), 'mano minima', {})); return R.filter(r => r.c === PASSO || r.c > I.b);
}
// ---- intervento: hanno aperto gli altri, il compagno non ha parlato
function interventi(I) {
  const R = [], b = I.b, l = liv(b), ult = I.passi === 2, d = ult ? 3 : 0, Y = I.loro, lib = [3, 2, 1, 0].filter(s => !Y.includes(s)), min = s => { let c = lic(1, s); while (c <= b) c += 5; return c; };
  if (den(b) === 4 && !Y.length) { if (I.x < 1) R.push(g(CONTRO, 'punitivo: ho una mano forte come l’apertura', { k: 'o', p: [l === 1 ? 16 : 19, Q] })); for (const s of lib) if (liv(min(s)) < 3) R.push(g(min(s), 'colore lungo', { p: [11 - (ult ? 1 : 0), 16], l: [L(s, s > 1 ? 5 : 6)], x: H => bello(H, s), xt: 'due onori alti, o tre fra i cinque' })); R.push(g(PASSO, 'niente da dire')); return R; }
  if (den(b) === 4) { R.push(g(PASSO, 'niente da dire')); return R; }
  const alto = l > 2 ? 2 : 0; if (l < 3) R.push(g(min(4), `bilanciata, con ${Y.length > 1 ? 'i loro semi fermati' : `${SEMI[Y[0]]} fermate`}`.replace('fiori fermate', 'fiori fermati').replace('quadri fermate', 'quadri fermati').replace('cuori fermate', 'cuori fermati'), { k: 'o', p: [ult && l === 1 ? 11 : 15, ult && l === 1 ? 15 : 18], b: 1, fe: Y })); else R.push(g(lic(3, 4), 'per giocarla', { k: 'o', p: [18, 24], fe: Y, b: 1 }));
  if (!I.x && b < lic(4, 3)) R.push(g(CONTRO, 'mano fortissima: per ora si dice contro, qualunque forma', { k: 'l', p: [18, Q], cv: 'informativo', f: 1 }));
  for (const s of lib) { const c = min(s), v = liv(c); if (v > 4) continue; R.push(g(c, 'intervento', { p: v === 1 ? [8 - (ult ? 1 : 0), 17] : v === 2 ? [11 - (ult ? 2 : 0), 17] : [13, 17], l: [L(s, v > 2 ? 6 : 5)], x: H => (v === 1 ? decente(H, s) : bello(H, s) || H.l[s] > 5 && decente(H, s)) && lib.every(o => H.l[o] <= H.l[s]), xt: 'buone carte nel colore, il tuo più lungo' })); }
  if (!I.x && b < lic(4, 3)) R.push(g(CONTRO, `informativo: dimmi il tuo colore. Corto nel loro, almeno tre carte negli altri`, { k: 'o', p: [12 - d + alto, Q], cv: 'informativo', f: 1, l: Y.map(s => L(s, 0, 2)).concat(lib.map(s => L(s, 3))) }));
  if (l === 1 && !ult) for (const s of lib) if (min(s) + 5 < lic(3, 0) || nob(s) && min(s) + 5 <= lic(3, 3)) R.push(g(min(s) + 5, 'salto debole: sei carte buone', { k: 'o', p: [6, 10], l: [L(s, 6)], x: H => bello(H, s), xt: 'due onori alti, o tre fra i cinque' }));
  R.push(g(PASSO, 'niente da dire', { p: [0, 17] })); return R;
}
// il compagno ha detto contro informativo
function suContro(I) {
  const R = [], b = I.b, Y = I.loro, lib = [3, 2, 1, 0].filter(s => !Y.includes(s)), min = s => { let c = lic(1, s); while (c <= b) c += 5; return c; }, forte = I.disturbo === 'licita', s0 = den(b), l = liv(b);
  if (!forte && s0 < 4) R.push(g(PASSO, 'trasforma il contro in punitivo: ho le loro atout', { p: [l > 1 ? 6 : 8, Q], l: [L(s0, 5)], x: H => bello(H, s0), xt: 'cinque atout forti' }));
  for (const s of N) if (lib.includes(s)) R.push(g(lic(4, s), 'manche', { p: [12 - (l > 2 ? 2 : 0), Q], l: [L(s, 4)], x: H => H.l[s] >= H.l[5 - s] || !lib.includes(5 - s), xt: 'è il nobile più lungo' }));
  R.push(g(lic(3, 4), 'manche', { k: 'o', p: [13, Q], fe: Y }));
  if (l < 3) for (const s of N) if (lib.includes(s) && min(s) + 5 < lic(4, 0)) R.push(g(min(s) + 5, 'salto: mano discreta, invito', { p: [9, 11], l: [L(s, 4)], x: H => H.l[s] >= H.l[5 - s] || !lib.includes(5 - s), xt: 'è il nobile più lungo' }));
  if (min(4) < lic(3, 4)) { const v = liv(min(4)); if (v === 1) R.push(g(lic(1, 4), 'con il loro colore fermato', { k: 'o', p: [8, 10], fe: Y, x: H => N.every(s => !lib.includes(s) || H.l[s] < 4), xt: 'senza nobili quarti' })); R.push(g(lic(2, 4), 'invito, con il loro colore fermato', { k: 'o', p: v === 1 ? [11, 12] : [9, 12], fe: Y })); }
  const meg = (H, s) => lib.every(o => o === s || H.l[o] < H.l[s] || H.l[o] === H.l[s] && (nob(s) > nob(o) || nob(s) === nob(o) && s > o) || nob(s) && H.l[s] > 3 && !nob(o)); const da = forte ? 6 : 0;
  for (const s of lib) if (liv(min(s)) < (forte ? 4 : 5)) R.push(g(min(s), forte ? 'risposta libera' : 'risposta obbligata: può essere anche vuota', { p: [da, forte ? 11 : 11], l: [L(s, forte ? 4 : 3)], x: H => meg(H, s), xt: 'è il più lungo, e fra pari vince il nobile' })); if (!forte) for (const s of lib) R.push(g(min(s), 'il colore migliore che ho', { x: H => meg(H, s) }));
  R.push(g(PASSO, forte ? 'meno di 6 punti, o niente da dire' : 'niente da dire', forte ? { p: [0, 11] } : {})); return R;
}
// il compagno è intervenuto a colore
function suIntervento(I) {
  const P = I.ann[I.m], s = den(I.ul[I.m].c), R = [], b = I.b, n = P.l[s][0], no = 8 - n, min = x => { let c = lic(1, x); while (c <= b) c += 5; return c; }, bas = P.p[1] < 12, dl = bas ? 5 : 0;
  if (nob(s)) R.push(g(lic(4, s), 'manche con appoggio', { k: 's', s, p: [14 + dl, Q], l: [L(s, no)] })); if (min(s) + 5 < lic(4, 0)) R.push(g(min(s) + 5, 'appoggio con invito', { k: 's', s, p: [11 + dl, 13 + dl], l: [L(s, no)] })); if (min(s) < lic(4, 0)) R.push(g(min(s), 'appoggio', { k: 's', s, p: [6, liv(min(s)) === 3 && min(s) + 5 >= lic(4, 0) ? 13 + dl : 10 + dl], l: [L(s, Math.max(no, liv(min(s)) + 6 - n))] }));
  const Y = I.loro; R.push(g(lic(3, 4), 'per giocarla', { k: 'o', p: [15 + dl, Q], fe: Y })); if (!bas) { if (min(4) < lic(3, 4)) R.push(g(lic(2, 4), 'invito', { k: 'o', p: [12, 14], fe: Y })); if (min(4) === lic(1, 4)) R.push(g(lic(1, 4), 'con il loro colore fermato', { k: 'o', p: [8, 11], fe: Y })); for (const x of [3, 2, 1, 0]) if (x !== s && !Y.includes(x) && liv(min(x)) < 3) R.push(g(min(x), 'colore proprio', { p: [liv(min(x)) === 1 ? 8 : 10, 17], l: [L(x, 5)], x: H => decente(H, x), xt: 'onori nel colore' })); }
  R.push(g(PASSO, 'niente da aggiungere')); return R;
}
// chi risponde, con gli altri che hanno disturbato
function disturbate(I) {
  const b = I.b, s = den(I.ap.b), P = I.ann[I.m], min = x => { let c = lic(1, x); while (c <= b) c += 5; return c; }, Y = I.loro, R = [];
  if (liv(I.ap.b) > 1 || I.ap.cv === 'forte') return null;
  if (I.disturbo === 'contro') { const o = risposte(I).filter(r => r.c !== lic(2, 4) || s === 4); if (s === 4) return o; return [g(SUR, 'almeno 10 punti, senza appoggio', { k: 'o', p: [10, Q], l: [L(s, 0, nob(s) ? 2 : 4)] }), ...o]; }
  if (s === 4) { for (const x of N) if (!Y.includes(x)) R.push(g(lic(4, x), 'per giocarla', { p: [10, 16], l: [L(x, 6)] })); R.push(g(lic(3, 4), 'manche, con il loro colore fermato', { k: 'o', p: [10, 17], fe: Y })); if (Y[0] !== undefined && !I.x) R.push(g(CONTRO, 'punitivo: ho carte nel loro colore', { k: 'o', p: [8, Q], l: [L(Y[0], 4)] })); for (const x of N) if (!Y.includes(x)) R.push(g(lic(3, x), 'cinque carte, mano da manche', { p: [10, Q], l: [L(x, 5)], f: 2 })); for (const x of [3, 2, 1, 0]) if (!Y.includes(x) && liv(min(x)) === 2) R.push(g(min(x), 'per giocarla', { p: [5, 10], l: [L(x, 5)] })); R.push(g(lic(2, 4), 'invito', { k: 'o', p: [8, 9], fe: Y }), g(PASSO, 'niente da dire', { p: [0, 9] })); return R; }
  const no = nob(s) ? 3 : s ? 4 : 5; if (nob(s)) R.push(slamS(P, s), g(lic(4, s), 'manche con appoggio', { k: 's', s, p: [13, 18], l: [L(s, 3)] })); if (lic(3, s) > b) R.push(g(lic(3, s), 'appoggio con invito', { k: nob(s) ? 's' : 'l', s, p: [10, 12], l: [L(s, no)] })); if (lic(2, s) > b) R.push(g(lic(2, s), 'appoggio, mano limitata', { k: nob(s) ? 's' : 'l', s, p: [6, 9], l: [L(s, no)] }));
  const lib = [3, 2, 1, 0].filter(x => x !== s && !Y.includes(x)), nl = lib.filter(nob); if (den(b) < 4) {
    for (const x of lib) { const v = liv(min(x)); if (v > 3) continue; R.push(g(min(x), 'colore nuovo', { p: [v === 1 ? 6 : v === 2 ? 10 : 12, Q], l: [L(x, v === 1 && !(x === 3 && b >= lic(1, 2)) ? 4 : 5)], x: H => lib.every(o => H.l[o] <= H.l[x]), xt: 'è il più lungo', f: 1 })); }
    if (b <= lic(2, 3) && nl.length) R.push(g(CONTRO, `negativo: ho ${nl.length > 1 ? 'quattro carte in un nobile' : 'quattro ' + SEMI[nl[0]]}, e punti per parlare`, { p: [liv(b) === 1 ? 6 : 8, Q], x: H => nl.some(x => H.l[x] > 3), xt: 'quattro carte nel nobile non detto', cv: 'negativo', f: 1, ...(nl.length === 1 ? { l: [L(nl[0], 4)] } : {}) }));
    R.push(g(lic(3, 4), 'manche, con il loro colore fermato', { k: 'o', p: [13, 17], fe: Y })); if (min(4) <= lic(2, 4)) R.push(g(lic(2, 4), 'invito, con il loro colore fermato', { k: 'o', p: [11, 12], fe: Y })); if (min(4) === lic(1, 4)) R.push(g(lic(1, 4), 'con il loro colore fermato', { k: 'o', p: [7, 10], fe: Y }));
  } else R.push(g(CONTRO, 'punitivo: insieme abbiamo più punti di loro', { k: 'o', p: [9, Q] }));
  R.push(g(PASSO, 'niente da dire', { p: [0, 12] })); return R;
}
function suNegativo(I) { const b = I.b, Y = I.loro, x = den(I.ap.b), R = [], min = s => { let c = lic(1, s); while (c <= b) c += 5; return c; }; for (const s of N) if (s !== x && !Y.includes(s)) { R.push(g(lic(4, s), 'il fit c’è: manche', { k: 's', s, p: [19, Q], l: [L(s, 4)] })); if (min(s) + 5 < lic(4, 0)) R.push(g(min(s) + 5, 'il fit c’è, mano buona: invito', { k: 's', s, p: [16, 18], l: [L(s, 4)] })); R.push(g(min(s), 'il fit c’è, mano minima', { k: 's', s, p: [12, 15], l: [L(s, 4)] })); }
  R.push(g(lic(3, 4), 'manche', { k: 'o', p: [18, Q], fe: Y })); if (min(4) < lic(3, 4)) R.push(g(min(4), 'con il loro colore fermato', { k: 'o', p: liv(min(4)) === 1 ? [11, 14] : [12, 17], fe: Y })); R.push(g(min(x) + 5, 'colore lungo, invito', { p: [16, 18], l: [L(x, 6)] })); for (const s of [3, 2, 1, 0]) if (s !== x && !Y.includes(s) && liv(min(s)) < 4) R.push(g(min(s), 'secondo colore', { p: [liv(min(s)) > 2 ? 15 : 12, 18], l: [L(s, 4)] })); R.push(g(min(x), 'mano minima', {})); return R.filter(r => r.c < 35); }
// ---- tutto il resto: si sommano i punti promessi dal compagno e si decide dove fermarsi
function resto(I) {
  const P = I.ann[I.m], A = I.ann[I.g], R = [], b = I.b, mia = I.chi >= 0 && !((I.chi ^ I.g) & 1), u = I.ul[I.m], a = P.p[0], z = P.p[1], mez = a + (Math.min(z, 37) - a) * .35, Y = I.loro, d = den(b), l = liv(b), man = mia && (b >= lic(3, 4) && d === 4 || b >= lic(4, 2) && d > 1 && d < 4 || l > 4);
  const ob = I.libero && u?.f > 0 || I.fm && mia && !man && I.libero, ac = [3, 2, 1, 0].filter(s => A.l[s][0] + P.l[s][0] >= 8 && !Y.includes(s)), min = s => { let c = lic(1, s); while (c <= b) c += 5; return c; };
  const inv = I.libero && u && u.c >= 0 && mia && !u.f && (u.c === lic(2, 4) || u.c >= lic(3, 0) && u.c < lic(3, 4) && /invito/.test(u.t)); const sg = s => 25 - (inv ? Math.round(mez) : a);
  const fit = s => ac.includes(s) ? [] : [L(s, Math.max(2, 8 - P.l[s][0]))], ps = s => P.l[s][0] >= 4 ? 's' : 'l';
  if (I.punito) { R.push(g(PASSO, 'lascia il contro punitivo')); return R; }
  for (const s of [...N, ...M]) { if (Y.includes(s) || 8 - P.l[s][0] > (ac.includes(s) ? 99 : 6) || !ac.includes(s) && P.l[s][0] < 3 && !nob(s)) continue; const k = ps(s), noto = ac.includes(s) || P.l[s][0] >= 3; if (!noto) continue;
    if (b < lic(4, 4) && I.libero && !I.chiesto && P.p[0] < 30) R.push(g(lic(4, 4), `Blackwood: quanti assi hai? Atout ${SEMI[s]}`, { k, s, p: [32 - a, Q], l: fit(s), f: 1, cv: 'assi', at: s }));
    if (nob(s) && !(mia && man)) { if (lic(4, s) > b) R.push(g(lic(4, s), 'manche', { k, s, p: [Math.max(0, sg(s)), Q], l: fit(s) })); if (!inv && lic(3, s) > b && 25 - z <= 24 - a) R.push(g(lic(3, s), I.fm ? 'il fit c’è, si va a manche' : 'il fit c’è: invito a manche', { k, s, p: [I.fm ? 0 : Math.max(0, Math.ceil(24 - mez)), I.fm ? Q : 24 - a], l: fit(s), f: I.fm ? 1 : 0 })); } }
  if (man && mia) { if (d === 4 && I.libero) for (const s of N) if (P.l[s][0] >= 5 && b < lic(4, s)) R.push(g(lic(4, s), 'preferisce il colore: il fit c’è', { l: [L(s, 8 - P.l[s][0])], x: H => !H.b || H.l[s] > 3, xt: 'mano non bilanciata' })); R.push(g(PASSO, l > 5 ? 'lo slam è detto' : 'la manche è detta')); return R; }
  const ferm = [...new Set([...Y])]; if (b < lic(6, 4) && !Y.length) R.push(g(lic(6, 4), 'piccolo slam: insieme almeno 33 punti', { k: 'o', p: [33 - a, Q], b: 1 }));
  if (b < lic(3, 4)) { const lunghi = N.filter(s => !Y.includes(s) && A.l[s][0] < 6); for (const s of lunghi) if (P.l[s][0] < 5) R.push(g(lic(4, s), 'colore lungo, manche', { p: [Math.max(0, sg(s)), 32 - a], l: [L(s, 7 - Math.min(1, P.l[s][0]))] })); 
    if (ob || I.fm) for (const s of N) { const c = min(s); if (!Y.includes(s) && A.l[s][0] < 5 && P.l[s][0] < 4 && P.l[s][1] > 2 && c < lic(3, 4)) R.push(g(c, 'cinque carte', { p: [Math.max(0, 25 - a), Q], l: [L(s, 5)], f: 1 })); }
    R.push(g(lic(3, 4), 'manche', { k: 'o', p: [Math.max(0, sg(4)), 32 - a], fe: ferm })); if (lic(2, 4) > b && !inv) R.push(g(lic(2, 4), 'invito a manche', { k: 'o', p: [Math.max(0, Math.ceil(24 - mez)), 24 - a], fe: ferm })); }
  for (const s of M) if (!Y.includes(s) && P.l[s][0] >= 3) { if (lic(5, s) > b) R.push(g(lic(5, s), 'manche nel minore', { k: ps(s), s, p: [Math.max(0, 29 - a), Q], l: fit(s) })); }
  // gli altri hanno l'ultima parola: si compete se il fit è lungo abbastanza, o si punisce
  if (!mia) { for (const s of [3, 2, 1, 0]) { const c = min(s), v = liv(c); if (Y.includes(s) || v > 4 || !(P.l[s][0] >= 3 || A.l[s][0] >= 6)) continue; R.push(g(c, 'si lotta: con tante atout in due conviene', { p: [Math.max(0, v > 3 ? 25 - mez - 2 : v > 2 ? 21 - mez : 17 - mez), Q], l: [L(s, Math.max(2, v + 6 - P.l[s][0]))] })); }
    if (!I.x) { if (l > 3 && a >= 10) R.push(g(CONTRO, 'punitivo: insieme abbiamo i punti per batterli', { k: 'o', p: [Math.max(8, 25 - a), Q] })); if (d < 4) R.push(g(CONTRO, 'punitivo: ho le loro atout', { k: 'o', p: [Math.max(6, 20 - a - l), Q], l: [L(d, l > 2 ? 4 : 5)], x: H => l > 2 && bello(H, d) && H.o + a >= 16 + (4 - l) * 2, xt: 'atout forti e punti' })); }
    if (d < 4 && l < 4) { const lib = [3, 2, 1, 0].filter(s => !Y.includes(s)), v = liv(min(4)); if (v < 3) R.push(g(min(4), 'bilanciata, forte, con il loro colore fermato', { k: 'o', p: [Math.max(18, 23 - a), Q], fe: Y }));
      for (const s of lib) { const c = min(s), w = liv(c); if (w < 4 && P.l[s][0] < 3) R.push(g(c, A.l[s][0] > 3 ? 'colore lungo, si lotta' : 'colore nuovo, mano buona', { p: [Math.max(A.l[s][0] > 3 ? 11 : 13, (w > 2 ? 23 : 20) - a), Q], l: [L(s, A.l[s][0] > 4 ? 6 : 5)], f: a > 9 && A.l[s][0] < 4 ? 1 : 0 })); }
      if (!I.x && l < 3 && lib.length > 1) R.push(g(CONTRO, 'informativo: ho una buona mano, corta nel loro colore', { k: 'o', p: [Math.max(14, 22 - a), Q], l: Y.map(s => L(s, 0, 2)), cv: 'informativo', f: 1 })); }
    R.push(g(PASSO, 'niente da aggiungere')); return R; }
  // la parola è nostra e non basta per la manche: il posto migliore
  const best = s => P.l[s][0]; if (!ob) { const buono = d < 4 ? 7 - best(d) : 0; R.push(g(PASSO, inv ? 'non accetta l’invito' : 'qui va bene', { p: [0, Q], l: d < 4 && buono > 0 && !ac.includes(d) ? [L(d, Math.min(buono, 3))] : [], ...(d === 4 && !inv ? { x: H => H.b || H.v[0] < 6 && H.v[3] > 0, xt: 'mano adatta ai senza' } : {}) })); if (inv) R.push(g(PASSO, 'non accetta l’invito')); }
  for (const s of [3, 2, 1, 0]) { const c = min(s); if (Y.includes(s) || liv(c) > 3) continue; if (P.l[s][0] >= 4 && s !== d) R.push(g(c, ob ? 'preferenza' : 'preferenza: torna al tuo colore', { l: [L(s, P.l[s][0] >= 5 ? 2 : 3)], x: H => d > 3 || H.l[s] + P.l[s][0] > H.l[d] + P.l[d][0], xt: 'ti piace più dell’altro' })); }
  for (const s of [3, 2, 1, 0]) { const c = min(s); if (Y.includes(s) || liv(c) > 3) continue; R.push(g(c, 'colore lungo', { l: [L(s, 6)] })); if (ob) { if (P.l[s][0] < 4) R.push(g(c, 'colore', { l: [L(s, A.l[s][0] >= 4 ? 5 : 4)], x: H => H.l[s] > A.l[s][0], xt: 'più lungo di quanto già detto', f: I.fm ? 1 : 0 })); } }
  if (ob) { for (const c of [lic(2, 4), lic(3, 4)]) if (c > b) R.push(g(c, 'niente di meglio da dire', { fe: ferm })); for (const s of [3, 2, 1, 0]) if (P.l[s][0] >= 3) R.push(g(min(s), 'preferenza', { l: [L(s, 2)] })); R.push(g(min(4) < 35 ? min(4) : PASSO, 'niente di meglio da dire')); } else R.push(g(PASSO, 'niente di meglio da dire')); return R;
}
// ---- la storia dell'asta: chi ha promesso che cosa
const vuota = () => ({ p: [0, Q], l: [0, 1, 2, 3].map(() => [0, 13]) }), memo = new Map();
export function situazione(a, maz, z = 0) {
  const k = maz + '/' + z + '/' + a.join(); if (memo.has(k)) return memo.get(k); let I;
  if (!a.length) I = { g: maz, ann: [0, 1, 2, 3].map(vuota), ul: [null, null, null, null], ap: null, fm: false, chiesto: false, sensi: [] };
  else { const J = situazione(a.slice(0, -1), maz, z), c = a[a.length - 1], q = J.g, r = senso(J, c), ann = J.ann.map(x => ({ p: [...x.p], l: x.l.map(y => [...y]), b: x.b })), A = ann[q]; unisci(A, r); const ul = [...J.ul]; ul[q] = { ...r, c }; I = { g: (q + 1) % 4, ann, ul, ap: J.ap || (c >= 0 ? { b: c, g: q, cv: r.cv } : null), fm: J.fm, chiesto: J.chiesto || r.cv === 'assi', sensi: [...J.sensi, { ...r, c, g: q }] }; if (r.f === 2) I.fm = q & 1 ? 'eo' : 'ns'; }
  const s = asta(a, maz), m = (I.g + 2) % 4; I = { ...I, a, maz, z, m, b: s.b, chi: s.chi, x: s.x, passi: s.passi, fine: s.fine }; const dopoM = a.slice(Math.max(0, a.length - 1)); I.libero = dopoM.length ? dopoM[0] === PASSO : true; I.disturbo = !dopoM.length || dopoM[0] === PASSO ? null : dopoM[0] === CONTRO ? 'contro' : dopoM[0] === SUR ? 'sur' : 'licita'; const fm = I.fm; I.nostraFm = fm === (I.g & 1 ? 'eo' : 'ns');
  I.loro = [...new Set(I.sensi.filter(x => (x.g ^ I.g) & 1 && x.c >= 0 && den(x.c) < 4 && !['forte', 'attesa', 'stayman', 'nobile', 'rassi', 'rre'].includes(x.cv)).map(x => den(x.c)))]; const u = I.ul[m]; I.punito = u?.c === CONTRO && /punitivo/.test(u.t) && I.libero;
  if (memo.size > 6000) memo.clear(); memo.set(k, I); return I;
}
function unisci(A, r) { const p = r.k === 's' ? [Math.max(0, r.p[0] - 1), r.p[1]] : r.p, q = [Math.max(A.p[0], p[0]), Math.min(A.p[1], p[1])]; A.p = q[0] <= q[1] ? q : p[1] < A.p[0] ? [A.p[0], A.p[0]] : [...p]; for (const [s, a, b] of r.l) { const x = [Math.max(A.l[s][0], a), Math.min(A.l[s][1], b)]; A.l[s] = x[0] <= x[1] ? x : [a, b]; } if (r.b) { A.b = 1; for (let s = 0; s < 4; s++) { const x = [Math.max(A.l[s][0], 2), Math.min(A.l[s][1], 5)]; if (x[0] <= x[1]) A.l[s] = x; } } }
export function regoleDi(I) {
  if (I.rr) return I.rr; let R; const io = I.ul[I.g], u = I.ul[I.m], K = { ...I, fm: I.nostraFm }, parlato = x => x && x.c !== PASSO, aperto = I.ap && !((I.ap.g ^ I.g) & 1);
  if (!I.ap) R = aperture(K); else R = convenzioni(K);
  if (!R && aperto) { if (I.ap.g === I.m && !parlato(io)) { R = I.libero && I.passi < 2 ? risposte(K) : !I.libero && !I.sensi.some(x => x.g !== I.m && x.g !== I.g && x.c !== PASSO && x !== I.sensi[I.sensi.length - 1]) ? disturbate(K) : null; } else if (I.ap.g === I.g && liv(I.ap.b) === 1 && den(I.ap.b) < 4 && parlato(u) && I.sensi.filter(x => x.g === I.g).length === 1 && I.libero) { if (u.cv === 'negativo') R = suNegativo(K); else if (u.f === 1 && u.c >= 0 && u.c < lic(3, 0) || u.c === lic(1, 4)) R = seconda(K); } }
  if (!R && I.ap && !aperto) { if (!parlato(u) && !parlato(io)) R = interventi(K); else if (parlato(u) && u.cv === 'informativo' && !parlato(io) && !I.sensi.slice(I.sensi.findIndex(x => x.g === I.m && x.c === CONTRO)).some((x, i) => i > 1 && x.c !== PASSO)) R = suContro(K); else if (parlato(u) && u.c >= 0 && !parlato(io) && I.sensi.filter(x => x.g === I.m && x.c !== PASSO).length === 1) R = den(u.c) === 4 ? liv(u.c) === 1 && I.libero ? suSenza(K, 1, I.ann[I.m]) : null : suIntervento(K); }
  R ??= resto(K); const vis = new Set(); R = R.filter(r => lecita(I.a, I.maz, r.c)); void vis; const forzato = I.libero && (u?.f || I.nostraFm && I.chi >= 0 && !((I.chi ^ I.g) & 1) && I.b < lic(3, 4)); if (!R.length) R = [g(PASSO, 'niente da dire')]; if (!forzato && !R.some(r => r.c === PASSO)) R.push(g(PASSO, 'niente da dire')); return I.rr = R;
}
// che cosa vuol dire una licita, per chiunque la senta
export function senso(I, c) {
  let R = regoleDi(I).filter(r => r.c === c); if (R.length > 1 && R.some(r => !r.ri)) R = R.filter(r => !r.ri); if (R.length === 1) return R[0]; if (R.length) { const a = R[0], l = [0, 1, 2, 3].map(s => { const x = R.map(r => r.l.find(y => y[0] === s)); return x.every(Boolean) ? [s, Math.min(...x.map(y => y[1])), Math.max(...x.map(y => y[2]))] : null; }).filter(Boolean); return { ...a, p: [Math.min(...R.map(r => r.p[0])), Math.max(...R.map(r => r.p[1]))], l, b: R.every(r => r.b) ? 1 : 0, f: Math.min(...R.map(r => r.f || 0)), piu: R.length }; }
  if (c === PASSO) return g(PASSO, 'niente da dire', { p: [0, Q], fuori: 1 }); if (c === CONTRO) return g(CONTRO, I.b >= lic(3, 4) || I.loro.length === 0 ? 'punitivo, fuori dagli accordi' : 'fuori dagli accordi', { fuori: 1, p: [8, Q], ...(I.b < lic(3, 0) && I.loro.length ? { cv: 'informativo', f: 1 } : {}) }); if (c === SUR) return g(SUR, 'fuori dagli accordi: mano forte', { fuori: 1, p: [8, Q] });
  const s = den(c), v = liv(c); return g(c, 'fuori dagli accordi: si prende per naturale', { fuori: 1, l: s < 4 ? [L(s, v > 2 ? 5 : 4)] : [], p: [Math.max(0, Math.min(18, v * 5 - Math.min(12, I.ann[I.m].p[0] / 2 | 0))), Q] });
}
export const scegli = (a, maz, z, m) => { const I = situazione(a, maz, z), H = m.l ? m : pesa(m), R = regoleDi(I); return R.find(r => vale(r, H)) || R.find(r => r.c === PASSO) || R[R.length - 1]; };
// ---- in parole
const pp = r => { const [a, b] = r.p, q = r.k === 's' ? ' punti, contando le corte' : r.k === 'l' ? ' punti' : ' punti in onori'; return a <= 0 && b >= 37 ? '' : a <= 0 ? `fino a ${b}${q}` : b >= 37 || b - a > 14 ? `almeno ${a}${q}` : a === b ? `${a}${q}` : `da ${a} a ${b}${q}`; };
const ll = ([s, a, b]) => a <= 0 && b >= 13 ? '' : a <= 0 ? `al massimo ${b} ${SEMI[s]}` : b >= 13 ? `almeno ${a} ${SEMI[s]}` : a === b ? `${a} ${SEMI[s]}` : `da ${a} a ${b} ${SEMI[s]}`;
export const descrivi = r => { const x = [...r.l.map(ll).filter(Boolean), pp(r)].filter(Boolean).join(', '); return `${r.t[0].toUpperCase()}${r.t.slice(1)}.${x ? ` ${x[0].toUpperCase()}${x.slice(1)}.` : ''}${r.f === 1 ? ' Il compagno deve rispondere.' : r.f === 2 ? ' Si va almeno a manche.' : ''}`; };
export const spiega = (a, maz, z, i) => descrivi(senso(situazione(a.slice(0, i), maz, z), a[i]));
// perché questa mano non è adatta a questa licita
export function manca(I, c, m) {
  const H = pesa(m), R = regoleDi(I).filter(r => r.c === c); if (!R.length) return ['non è negli accordi per questa situazione']; if (R.some(r => vale(r, H))) return []; let best = null; for (const r of R) { const x = [], p = conta(H, r.k, r.s), q = r.k === 's' ? 'punti contando le corte' : r.k === 'l' ? 'punti contando la lunghezza' : 'punti in onori'; for (const [s, a, b] of r.l) { if (H.l[s] < a) x.push(`promette almeno ${a} ${SEMI[s]} e ne hai ${H.l[s]}`); if (H.l[s] > b) x.push(`promette al massimo ${b} ${SEMI[s]} e ne hai ${H.l[s]}`); } if (p < r.p[0]) x.push(`chiede almeno ${r.p[0]} ${q} e ne hai ${p}`); if (p > r.p[1]) x.push(`si ferma a ${r.p[1]} ${q} e ne hai ${p}`); if (r.b && !H.b) x.push('promette una mano bilanciata'); for (const s of r.fe) if (!ferma(H, s)) x.push(`promette di fermare ${SEMI[s]}`); if (!x.length && r.x) x.push(`chiede: ${r.xt || 'una mano diversa'}`); if (!best || x.length < best.length) best = x; } return best;
}
void SEGNI;
