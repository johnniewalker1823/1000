// Un caso: N persone, N stese mescolate, e ciò che ognuno ricorda. La soluzione è una sola e si controlla provando tutti gli abbinamenti.
import { lettura, ROVESCI } from '../../js/taro/letture.js';
import { TUTTE, mag, seme, SEMI } from '../../js/taro/carte.js';
import { temi } from '../cartomante/temi.js';
import { DETTI, DI, MAI } from './detti.js';
export const POS = ['Passato', 'Presente', 'Avvenire'];
// temi che si somigliano: una frase vale solo se, per ogni stesa, è chiaramente vera o chiaramente falsa
const GR = 'riuscita gioia denaro|perdita dolore|perdita ostacolo|lite dolore|lite inganno|dubbio ostacolo|dubbio inganno|aiuto amore|aiuto gioia|notizia cambio|progetto inizio|prudenza dubbio|prudenza aiuto|verita notizia|verita prudenza|forza riuscita|forza prudenza|progetto dubbio|progetto amore|gioia amore|radici amore|radici gioia|riuscita verita|forza lite'.split('|').map(x => x.split(' '));
const simile = (a, T) => GR.some(g => g.includes(a) && g.some(x => x !== a && T.includes(x)));
const T = (m, x) => x.T ||= temi(m, x.c, !!x.r), V = (m, x) => x.V ??= lettura(m, x.c, !!x.r).v;
// 1 vero, 0 falso, -1 non è chiaro
const suCarta = (m, x, k) => (x.K ||= {})[k] ??= T(m, x).includes(k) ? 1 : simile(k, T(m, x)) ? -1 : 0;
export function vale(m, st, d) {
  const cop = x => x.cop; // la carta coperta non smentisce niente
  if (d.k === 'pos') return cop(st[d.p]) ? 1 : suCarta(m, st[d.p], d.t);
  if (d.k === 'una' || d.k === 'mai') { const L = st.filter(x => !cop(x)).map(x => suCarta(m, x, d.t)), si = L.includes(1) ? 1 : L.includes(-1) ? -1 : 0, h = st.some(cop); return d.k === 'una' ? si || !h ? si : 1 : si === -1 ? -1 : 1 - si; }
  if (st.some(cop)) return -1; if (d.k === 'meglio') return V(m, st[2]) > V(m, st[0]) ? 1 : 0; if (d.k === 'peggio') return V(m, st[2]) < V(m, st[0]) ? 1 : 0;
  if (d.k === 'semi') return st.filter(x => !mag(x.c) && seme(x.c) === d.t).length === 2 ? 1 : 0; if (d.k === 'magg') return st.filter(x => mag(x.c)).length === d.n ? 1 : 0;
}
export const testo = d => d.k === 'pos' ? DETTI[d.t][d.p] : d.k === 'una' ? `A un certo punto ha parlato di ${DI[d.t]}. Quando, non lo ricordo.` : d.k === 'mai' ? `Di ${MAI[d.t]} non ha parlato mai.` : d.k === 'meglio' ? 'L’ultima carta era più buona della prima.' : d.k === 'peggio' ? 'L’ultima carta era più cattiva della prima.' : d.k === 'semi' ? `C’erano proprio due carte di ${SEMI[d.t] || d.t}.` : d.n ? `${['', 'C’era una sola carta', 'C’erano due carte', 'Erano tutte carte'][d.n]} grand${d.n === 1 ? 'e, un arcano maggiore' : 'i, arcani maggiori'}.` : 'Di arcani maggiori non ce n’era nemmeno uno.';
// abbinamenti possibili: W[persona][frase][stesa]; b = quante frasi sono sbagliate in tutto (0, oppure 1 se qualcuno ricorda male)
export function soluzioni(W, n, b = 0, max = 99) { // si ferma quando ne ha trovate abbastanza
  const out = [], p = [], f = (i, us, e) => { if (out.length >= max) return; if (i === n) { if (e === b) out.push([...p]); return; } for (let s = 0; s < n; s++) { if (us >> s & 1) continue; let q = e; for (const r of W[i]) if (!r[s]) q++; if (q > b) continue; p[i] = s; f(i + 1, us | 1 << s, q); } }; f(0, 0, 0); return out;
}
// quanto è diretto: giri di esclusione che servono; 9 se bisogna provare delle ipotesi
export function giri(W, n) { let C = W.map(R => [...Array(n).keys()].filter(s => R.every(r => r[s]))), g = 0; while (C.some(c => c.length > 1)) { const D = C.map(c => [...c]); C.forEach((c, i) => { if (c.length === 1) D.forEach((d, j) => { if (j !== i) D[j] = D[j].filter(s => s !== c[0]); }); }); for (let s = 0; s < n; s++) { const q = C.map((c, i) => c.includes(s) ? i : -1).filter(i => i >= 0); if (q.length === 1) D[q[0]] = [s]; } if (JSON.stringify(C) === JSON.stringify(D)) return 9; C = D; g++; } return g; }
export function regole(l) { return { n: l < 7 ? 3 : l < 26 ? 4 : l < 42 ? 5 : 6, dir: l < 4 ? 1 : l < 12 ? .75 : l < 24 ? .55 : l < 40 ? .4 : .28, g: l < 5 ? [0, 1] : l < 14 ? [1, 2] : l < 30 ? [2, 3] : [2, 9], cop: l >= 10 && l % 3 === 1, bugia: l >= 20 && l % 3 === 2, libro: l < 8 ? 99 : l < 20 ? 8 : l < 35 ? 6 : l < 50 ? 4 : 3 }; }
export function caso(r, m, l, gente) {
  const R = regole(l), n = R.n;
  for (let giro = 0; giro < 400; giro++) {
    const visti = new Set(), S = []; while (S.length < n) { const st = []; while (st.length < 3) { const c = r.pick(TUTTE); if (visti.has(c) || !lettura(m, c)) continue; const k = ROVESCI.includes(m) && l > 4 && r() < .3 && lettura(m, c, true) ? 1 : 0; if (!temi(m, c, !!k).length) continue; visti.add(c); st.push({ c, r: k }); } S.push(st); }
    const cop = R.cop ? [r.int(0, n - 1), r.int(0, 2)] : null; if (cop) S[cop[0]][cop[1]].cop = 1;
    // tutto ciò che la persona i (stesa i) potrebbe ricordare, se è chiaro per ogni stesa
    const poss = i => { const D = [], add = d => { const w = S.map(st => vale(m, st, d)); if (w[i] === 1 && !w.includes(-1)) D.push({ d, w, q: w.reduce((a, x) => a + x, 0) }); }; S[i].forEach((x, p) => { if (!x.cop) add({ k: 'pos', p, t: T(m, x)[0] }); for (const t of x.cop ? [] : T(m, x)) add({ k: 'una', t }); }); for (const t in DI) add({ k: 'mai', t }); add({ k: 'meglio' }); add({ k: 'peggio' }); for (const t of 'bcsd') add({ k: 'semi', t }); for (const q of [0, 1, 2, 3]) add({ k: 'magg', n: q }); return D.filter(x => x.q < n); };
    const P = S.map((_, i) => poss(i)), F = P.map(() => []), usa = (i, x) => { F[i].push(x); P[i] = P[i].filter(y => y.d.k !== x.d.k || (y.d.k === 'pos' || y.d.k === 'una' || y.d.k === 'mai') && y.d.t !== x.d.t && (y.d.k !== 'pos' || y.d.p !== x.d.p)).filter(y => y.d.t !== x.d.t || !y.d.t); };
    if (cop && !S[cop[0]].some(x => !x.cop && P[cop[0]].length)) continue; if (P.some(x => !x.length)) continue;
    const scegli = i => { const di = P[i].filter(x => x.d.k === 'pos'), in_ = P[i].filter(x => x.d.k !== 'pos'), vis = F.flat().some(x => 'semi magg'.includes(x.d.k)), k = in_.filter(x => !vis || !'semi magg'.includes(x.d.k)), t = r() < R.dir ? di : k, L = t.length ? t : di.length ? di : k; if (!L.length) return; const ti = [...new Set(L.map(x => x.d.k))], q = r.pick(ti); usa(i, r.pick(L.filter(x => x.d.k === q))); };
    for (let i = 0; i < n; i++) scegli(i); if (F.some(x => !x.length)) continue; const W = () => F.map(x => x.map(y => y.w)); let k = 0; const tetto = n + 4; while (soluzioni(W(), n, 0, 2).length > 1 && k++ < 12) { const c = r.shuffle([...Array(n).keys()]).sort((a, b) => F[a].length - F[b].length).find(i => F[i].length < 3 && P[i].length); if (c === undefined) break; scegli(c); }
    if (soluzioni(W(), n, 0, 2).length !== 1) continue;
    // via le frasi di troppo
    for (const [i, x] of r.shuffle(F.flatMap((L, i) => L.map(x => [i, x])))) if (F[i].length > 1 && !(R.bugia && F.flat().length <= n + 2)) { const L = F[i]; F[i] = L.filter(y => y !== x); if (soluzioni(W(), n, 0, 2).length !== 1) F[i] = L; }
    const g = giri(W(), n), q = F.flat().length; if (q > tetto || (g < R.g[0] || g > R.g[1]) && giro < 120) continue;
    let bug = null; if (R.bugia) { // una frase cambiata: con una sbagliata sola deve restare un abbinamento solo, e nessuno con zero
      if (F.flat().length < n + 2) for (const i of r.shuffle([...F.keys()])) if (F[i].length < 3 && P[i].length && F.flat().length < n + 2) scegli(i); const L = r.shuffle(F.flatMap((x, i) => x.map((y, j) => [i, j]))); let ok = 0; for (const [i, j] of L) { const v = F[i][j], alt = r.shuffle(S.flatMap((st, s) => s === i ? [] : st.flatMap((x, p) => x.cop ? [] : [{ k: 'pos', p, t: T(m, x)[0] }]))).map(d => ({ d, w: S.map(st => vale(m, st, d)) })).filter(a => a.w[i] === 0 && !a.w.includes(-1)); for (const a of alt.slice(0, 6)) { if (F[i].some((y, z) => z !== j && y.d.k === 'pos' && y.d.p === a.d.p)) continue; F[i][j] = a; const w = W(), u = soluzioni(w, n, 1, 2); if (!soluzioni(w, n, 0, 1).length && u.length === 1 && u[0].every((s, z) => s === z)) { ok = 1; bug = [i, j]; break; } F[i][j] = v; } if (ok) break; }
      if (!ok) continue;
    }
    let scelte = null; if (cop) { const [i, p] = cop, x = S[i][p], t = T(m, x)[0], al = r.shuffle(TUTTE.filter(c => !visti.has(c) && lettura(m, c))).map(c => ({ c, r: 0 })).filter(y => T(m, y).length && suCarta(m, y, t) === 0).slice(0, 3); if (al.length < 3) continue; if (F[i].some(y => y.d.k === 'mai' && suCarta(m, x, y.d.t) !== 0)) continue; scelte = { i, p, t, L: r.shuffle([{ c: x.c, r: x.r }, ...al]) }; }
    const ord = r.shuffle([...Array(n).keys()]); // ord[posto] = stesa vera
    return { l, n, g, S: ord.map(s => S[s].map(({ c, r, cop }) => ({ c, r, ...(cop ? { cop } : {}) }))), chi: gente.slice(0, n), F: F.map(L => L.map(x => x.d)), giusto: ord.map(s => s), bug, scelte, libro: R.libro };
  }
  return null;
}
