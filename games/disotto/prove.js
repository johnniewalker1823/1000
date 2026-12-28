// Le prove: che cosa si nasconde, che cosa si può scegliere, quando è giusto. File puro.
import { caso, frase, candidate, nella, metti, regge, dentro, uguali, stesso, insieme, scala, mod, U, TIPI, leggi, melodia, disponi, suoni } from './musica.js';
const { floor, abs, max, min, round } = Math;
// tipo di prova: da che livello a che livello compare nel percorso, e quanto è dura al primo e all'ultimo (0-1)
export const QUANDO = { basso: [1, 26, 0, .72], tipo: [2, 36, 0, .8], ruolo: [6, 46, 0, 1], quale: [10, 48, 0, .9], voce: [14, 60, 0, 1], riarmo: [18, 60, .05, 1], frase: [22, 60, 0, 1], tempo: [28, 60, 0, 1] };
export const MODI = { basso: ['basso'], accordo: ['tipo', 'ruolo'], cambi: ['quale', 'riarmo'], voce: ['voce'], frase: ['frase', 'tempo'] };
const fra = (d, a, b) => a + (b - a) * d, fino = (d, L) => { for (const [x, v] of L) if (d < x) return v; return L.at(-1)[1]; };
export function qualeProva(l, modo, ultimi = [], r) { let L = MODI[modo] || Object.keys(QUANDO).filter(t => l >= QUANDO[t][0] && l <= QUANDO[t][1]); const N = L.filter(t => !ultimi.slice(L.length > 3 ? -2 : -1).includes(t)); return r.pick(N.length ? N : L); }
export function durezza(l, tp, modo) { if (MODI[modo]) return (l - 1) / 59; const [a, b, x, y] = QUANDO[tp]; return max(0, min(1, x + (y - x) * (l - a) / (b - a))); }
export function crea(l, { str = 'chitarra', modo = 'misto', seme = 1, ultimi = [], tp } = {}) {
  for (let z = 0; ; z++) { const r = caso(seme * 31 + z * 977), t = tp || qualeProva(l, modo, ultimi, r), d = durezza(l, t, modo), p = FA[t](r, str, d, z); if (!p) { if (z > 80) return crea(l, { str, modo, seme: seme + 1, ultimi: [], tp: 'basso' }); continue; } return { k: 'p', tp: t, l, str, d: round(d * 100) / 100, seme, cur: p.cerca[0], S: {}, n: 0, cc: {}, aiu: {}, ...p }; }
}
const DIA = [[0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]], diat = k => DIA[k.min ? 1 : 0].map(x => mod(k.pc + x));
const alcuni = (r, L, n) => r.mischia(L).slice(0, n), ascolti = (d, base) => max(3, round(fra(d, base + 4, base)));
const FA = {
  // ---- solo il basso
  basso(r, str, d) {
    const liv = fino(d, [[.4, 0], [.6, 1], [.82, 2], [2, 3]]), P = frase(r, str, { liv, n: fino(d, [[.22, [3, 3]], [.6, [4, 4]], [.8, [4, 6]], [2, [5, 8]]]), semplice: d < .12, tens: d > .7 }), n = P.acc.length, T = P.acc.map((_, i) => i).slice(1), cerca = d < .12 ? alcuni(r, T, 1) : d < .22 ? T : d < .4 ? alcuni(r, T, 2).sort((a, b) => a - b) : T; if (cerca.length < 1) return null;
    const B = P.acc.map(a => a.bs ?? a.r), k = P.ton, tasti = d < .18 ? [...new Set([...B, ...alcuni(r, [k.pc, mod(k.pc + 5), mod(k.pc + 7), mod(k.pc + (k.min ? 8 : 9))], 4)])].slice(0, 4) : d < .6 ? [...new Set([...diat(k), ...B])] : null; void n;
    return { ...P, mo: 'basso', cerca, tasti, gi: ascolti(d, 5) };
  },
  // ---- che accordo c'è: stessa melodia, stesso basso
  tipo(r, str, d) {
    const L = fino(d, [[.18, [['', 'm']]], [.32, [['', 'm', '7'], ['', 'm', 'maj7'], ['m', '7', 'maj7']]], [.5, [['maj7', '7', 'm7'], ['', '7', 'm7', 'm'], ['sus4', '', 'm']]], [.72, [['maj7', '7', 'm7', 'm7b5'], ['m7', 'm6', 'm', 'mmaj7'], ['7', '6', 'maj7', 'm7'], ['sus4', '7sus4', '7', 'm7']]], [2, [['maj7', '7', 'm7', 'm7b5', 'dim7', 'm6'], ['7', '7b9', '7sus4', 'm7', 'maj7', '6'], ['m7', 'mmaj7', 'm6', 'm7b5', 'dim7', 'm'], ['aug', '', '6', 'maj7', '7', '7b9']]]]), Q = r.pick(L), mi = r() < .4 ? 1 : 0, q = r.pick(Q), i = r.pick(TIPI[q].concat(d > .5 ? [2, 5, 9] : [])); let O = Q.filter(x => regge({ r: 0, q: x }, i)); if (!O.includes(q) || O.length < min(2 + (d > .4), Q.length)) return null; O = O.map(x => ({ r: 0, q: x }));
    if (d > .6) { // stesso basso e stessa melodia, ma l'accordo può essere rivoltato: si prendono i più vicini all'orecchio
      const pcs = a => TIPI[a.q].map(x => mod(a.r + x)), G = pcs({ r: 0, q }), T = []; for (const x of Object.keys(TIPI)) if (!['dim', 'add9', '9', 'maj9', 'm9', 'sus2'].includes(x)) for (const v of [0, 1, 2]) { const a = { r: mod(-TIPI[x][v]), q: x }; if (v) a.bs = 0; if ((v && ['aug', 'dim7', 'sus4', '7sus4', '7b9', '6', 'm6'].includes(x)) || !regge(a, i) || x === q && !v) continue; const P = pcs(a), z = P.filter(y => !G.includes(y)).length + G.filter(y => !P.includes(y)).length; if (z) T.push([z + r() * .9, a]); }
      O = [{ r: 0, q }]; for (const [, a] of T.sort((x, y) => x[0] - y[0])) { if (O.length >= (d > .8 ? 8 : 6)) break; const h = pcs(a).sort((x, y) => x - y).join(); if (!O.some(o => pcs(o).sort((x, y) => x - y).join() === h)) O.push(a); } O.sort((x, y) => ORD.indexOf(x.q) - ORD.indexOf(y.q)); }
    return coppia(r, str, d, mi, i, O, O.findIndex(x => x.q === q && !x.r), 'tipo');
  },
  // ---- la nota in cima, che cos'è per l'accordo
  ruolo(r, str, d) {
    const q = r.pick(fino(d, [[.3, ['', 'm']], [.55, ['7', 'maj7', 'm7']], [2, ['7', 'maj7', 'm7', 'm7b5']]])), I = TIPI[q].slice(), T = { 7: [2, 9], maj7: [2, 9, 6], m7: [2, 5], m7b5: [5, 8] }[q] || []; let R = d < .12 ? alcuni(r, I, 2) : I; if (d > .5) R = R.concat(alcuni(r, T, d > .75 ? 3 : 1)); if (d > .85) R = R.slice(-7); const gi = r.pick(R.filter(x => d < .5 || r() < .6 || !I.includes(x))) ?? r.pick(R);
    return coppia(r, str, d, 'm' === q || q === 'm7' || q === 'm7b5' ? 1 : 0, null, R.sort((a, b) => a - b).map(i => ({ r: mod(-i), q, i })), R.indexOf(gi), 'ruolo');
  },
  // ---- quale dei quattro è cambiato, e in che cosa
  quale(r, str, d) {
    const P = frase(r, str, { liv: d < .4 ? 0 : d < .75 ? 1 : 2, n: d < .85 ? [4, 4] : [4, 6], semplice: d < .2, tens: 0 }), n = P.acc.length, na = d < .6 ? 3 : 4, opz = {}; if (n < 4) return null;
    for (let i = 1; i < n; i++) { const a = P.acc[i], X = sostituti(P, i, d).map(x => ({ x, v: nella(str, x, P.tops[i], P.acc[i - 1], P.acc[i - 1]) })).filter(q => q.v && !uguali(q.v.M, a.M) && insieme(q.v.M) !== insieme(a.M)); const D = X.map(q => ({ ...q, z: lontano(q.v.M, a.M) })).sort((p, q) => d < .45 ? q.z - p.z : p.z - q.z), S = []; for (const q of D.slice(0, 7)) if (!S.some(s => uguali(s.v.M, q.v.M)) && (d < .85 || S.length < 4)) S.push(q); if (S.length < 2) continue; opz[i] = alcuni(r, S, na).map(q => ({ ...q.x, ...q.v })); }
    const I = Object.keys(opz).map(Number); if (I.length < 2) return null; const i = r.pick(I), j = r.int(0, opz[i].length - 1), acc = P.acc.map((a, x) => x === i ? { b: a.b, ...opz[i][j] } : a);
    return { ...P, acc, base: P.acc, mo: 'quale', cerca: P.acc.map((_, x) => x).slice(1), giusto: [i, j], opz, gi: ascolti(d, 4) };
  },
  // ---- riarmonizzare: quale scambio è stato fatto
  riarmo(r, str, d) {
    const P = frase(r, str, { liv: d < .3 ? r.int(0, 1) : d < .75 ? 1 : r.int(1, 2), n: d < .7 ? [4, 5] : [5, 7], semplice: d < .15, tens: 0 }), no = d < .3 ? 3 : d < .65 ? 4 : 5, due = d > .6; let T = {};
    for (let i = 1; i < P.acc.length; i++) { const L = tecniche(P, i).map(x => ({ x, v: nella(str, x, P.tops[i], P.acc[i - 1], P.acc[i - 1]) })).filter(q => q.v), S = []; for (const q of r.mischia(L)) if (!uguali(q.v.M, P.acc[i].M) && !S.some(s => uguali(s.v.M, q.v.M))) S.push(q); if (S.length >= min(3, no)) T[i] = S.slice(0, no).map(q => ({ ...q.x, ...q.v })); }
    let I = r.mischia(Object.keys(T).map(Number)); if (!I.length || due && I.length < 2) return null; if (due) { const j = I.find(x => abs(x - I[0]) > 1); if (j == null) return null; I = [I[0], j]; } else I = [I[0]]; // mai due vicini: lo scambio guarda all'accordo dopo, che deve restare quello
    I.sort((a, b) => a - b); const opz = {}, giusto = {}, acc = P.acc.slice(); for (const i of I) { opz[i] = T[i]; giusto[i] = r.int(0, T[i].length - 1); acc[i] = { b: P.acc[i].b, ...T[i][giusto[i]] }; }
    return { ...P, acc, base: P.acc, mo: 'lista', cerca: I, giusto, opz, gi: ascolti(d, 4) };
  },
  // ---- una voce dentro si muove, il resto sta fermo
  voce(r, str, d) {
    const F = LINEE.filter(x => x.d <= d + .001 && x.d >= d - .55), f = r.pick(F), t = r.int(40, 50), bas = f.B ? f.B.map(x => t + x) : f.L.map(() => t), k = { pc: mod(f.B ? t : t + (f.casa || 0)), min: f.min || 0 }, bat = d < .5 ? 2 : r.pick([2, 1]) , cap = (s, i) => { const Q = f.A[i]; return { r: mod(t + Q[0]), q: Q[1], bs: mod(bas[i]) }; }, acc = [], mel = []; let g0 = null;
    for (let i = 0; i < f.L.length; i++) { const linea = t + f.L[i], al = f.alt.map(x => t + (Array.isArray(x) ? x[i] : x)), M = [bas[i], linea, ...al].sort((a, b) => a - b); if (M.at(-1) > 76 || M.at(-1) < 60 || bas[i] < 40 || bas[i] > 55 || new Set(M).size < M.length) return null; const x = { b: i * bat * U, ...cap(0, i), M, lin: linea }; if (x.bs === x.r) delete x.bs; if (str === 'chitarra') { const g = metti(M); if (!g || g0 && abs((g.barre?.[0] || max(...g.f)) - g0) > 6) return null; g0 = g.barre?.[0] || max(...g.f); x.g = { f: g.f, d: g.d, barre: g.barre }; } else x.k = { s: M.slice(0, 1), d: M.slice(1) }; if (str === 'tasti' && M.at(-1) - M[1] > 14) { x.k = { s: M.slice(0, 2), d: M.slice(2) }; if (M[1] - M[0] > 14) return null; } acc.push(x); mel.push({ b: x.b, d: bat * U, m: M.at(-1) }); if (M.at(-1) === linea) return null; }
    const L = acc.map(a => a.lin), lo = min(...L), hi = max(...L), tasti = d < .3 ? [...new Set([...L.map(mod), mod(hi + 1), mod(lo - 1), mod(lo - 2)])] : null; let fine = f.L.length * bat; if (fine % 4) { mel.at(-1).d += (4 - fine % 4) * U; fine += 4 - fine % 4; }
    return { ton: k, bar: 4, bpm: r.int(18, 23) * 4, mel, acc, tops: acc.map(a => a.M.at(-1)), fine, mo: 'voce', cerca: acc.map((_, i) => i).slice(d < .12 ? -1 : 1), tasti, gi: ascolti(d, 4) };
  },
  // ---- la frase intera
  frase(r, str, d) {
    const liv = fino(d, [[.3, 0], [.6, 1], [.8, 2], [2, 3]]), P = frase(r, str, { liv, n: fino(d, [[.12, [3, 3]], [.45, [4, 4]], [.62, [4, 5]], [.8, [5, 6]], [2, [6, 8]]]), semplice: d < .1, tens: d > .7 }), k = P.ton, T = P.acc.map((_, i) => i).slice(1), cerca = d < .12 ? alcuni(r, T, 2).sort((a, b) => a - b) : T, B = P.acc.map(a => a.bs ?? a.r), inv = cerca.some(i => P.acc[i].bs != null && P.acc[i].bs !== P.acc[i].r); if (inv && d < .55) return null;
    const nt = d < .22 ? 2 : d < .35 ? 3 : d < .7 ? 6 : 8, usati = [...new Set(P.acc.map(a => String(a.q)))]; if (usati.length > nt) return null; const tipi = usati.concat(['', 'm', '7', 'maj7', 'm7', 'm7b5', 'dim7', '7b9', '6', 'm6', 'sus4'].filter(x => !usati.includes(x))).slice(0, nt); tipi.sort((a, b) => ORD.indexOf(a) - ORD.indexOf(b));
    return { ...P, mo: 'pieno', cerca, tipi, inv: inv || d > .8 ? 1 : 0, tasti: d < .15 ? [...new Set([...B, k.pc, mod(k.pc + 5), mod(k.pc + 7)])] : d < .55 ? [...new Set([...diat(k), ...B])] : null, gi: ascolti(d, d < .12 ? 5 : 7) };
  },
  // ---- la frase intera, a tempo
  tempo(r, str, d) {
    const P = frase(r, str, { liv: fino(d, [[.35, 0], [.65, 1], [.85, 2], [2, 3]]), n: fino(d, [[.2, [3, 3]], [.55, [4, 4]], [.75, [4, 6]], [2, [5, 8]]]), semplice: d < .2, tens: d > .8 }), U1 = []; for (const a of P.acc) if (!U1.some(x => stesso(x, a))) U1.push(ch(a)); const n = d < .2 ? 3 : d < .5 ? 4 : 6; if (U1.length > n || U1.length < 2) return null; const X = r.mischia([...P.acc.flatMap((_, i) => sostituti(P, i, d)), ...['', 'm'].flatMap(q => diat(P.ton).map(x => ({ r: x, q })))]).filter(a => candidate(str, a, P.tops[0]).length + candidate(str, a, P.tops[1]).length); const pads = U1.slice(); for (const x of X) { if (pads.length >= n) break; if (!pads.some(q => q.r === x.r && (d < .6 || String(q.q) === String(x.q)))) pads.push(ch(x)); } if (pads.length < n) return null; pads.sort((a, b) => mod(a.r - P.ton.pc) - mod(b.r - P.ton.pc)); const bpm = round(fra(d, 66, 104) / 2) * 2;
    return { ...P, bpm, mo: 'tempo', cerca: P.acc.map((_, i) => i), pads, gi: ascolti(d, 4) };
  },
};
export const ORD = ['', 'm', '7', 'maj7', 'm7', 'm7b5', 'dim7', 'dim', '6', 'm6', 'mmaj7', 'aug', 'sus4', '7sus4', '7b9', 'm9', 'maj9', '9'];
export const ch = a => { const x = { r: a.r, q: a.q }; if (a.bs != null && a.bs !== a.r) x.bs = a.bs; if (a.t) x.t = a.t; if (a.i != null) x.i = a.i; return x; };
// linee interne vere: L = la voce che si muove (semitoni dalla nota di partenza), alt = le altre, A = gli accordi che ne vengono fuori
const S = (q, x = 0) => [x, q], LINEE = [
  { n: 'scende', d: 0, min: 1, L: [12, 11, 10], alt: [15, 19], A: [S('m'), S('mmaj7'), S('m7')] }, { n: 'scende', d: 0, L: [12, 11, 10], alt: [16, 19], A: [S(''), S('maj7'), S('7')] }, { n: 'torna', d: 0, L: [12, 11, 12], alt: [16, 19], A: [S(''), S('maj7'), S('')] }, { n: 'sale', d: 0, L: [7, 8, 9], alt: [16, 24], A: [S(''), S('aug'), S('6')] },
  { n: 'sospesa', d: .1, casa: 5, L: [17, 16, 17, 16], alt: [10, 19], A: [S('7sus4'), S('7'), S('7sus4'), S('7')] }, { n: 'scende', d: .15, min: 1, L: [12, 11, 10, 9], alt: [15, 19], A: [S('m'), S('mmaj7'), S('m7'), S('m6')] }, { n: 'scende', d: .15, L: [12, 11, 10, 9], alt: [16, 19], A: [S(''), S('maj7'), S('7'), S('6')] }, { n: 'sale', d: .15, L: [7, 8, 9, 10], alt: [16, 24], A: [S(''), S('aug'), S('6'), S('7')] }, { n: 'sale e torna', d: .2, min: 1, L: [7, 8, 9, 8], alt: [15, 24], A: [S('m'), S('', 8), S('m6'), S('', 8)] },
  { n: 'gira', d: .35, min: 1, L: [12, 10, 9, 10], alt: [15, 19], A: [S('m'), S('m7'), S('m6'), S('m7')] }, { n: 'gira', d: .35, L: [12, 11, 9, 10], alt: [16, 19], A: [S(''), S('maj7'), S('6'), S('7')] }, { n: 'gira', d: .4, L: [7, 9, 10, 9, 8], alt: [16, 24], A: [S(''), S('6'), S('7'), S('6'), S('aug')] }, { n: 'gira', d: .4, L: [12, 14, 12, 11, 9], alt: [16, 19], A: [S(''), S('add9'), S(''), S('maj7'), S('6')] }, { n: 'gira', d: .45, min: 1, L: [7, 8, 9, 10, 9], alt: [15, 24], A: [S('m'), S('', 8), S('m6'), S('m7'), S('m6')] },
  { n: 'due-cinque', d: .5, B: [2, 7, 0, 0], L: [12, 11, 11, 9], alt: [17, 21].map((x, j) => j ? 21 : [17, 17, 16, 16]), A: [[2, 'm7'], [7, '7'], [0, 'maj7'], [0, '6']] }, { n: 'due-cinque', d: .5, min: 1, B: [2, 7, 0, 0], L: [12, 11, 10, 9], alt: [[17, 17, 15, 15], [20, 19, 19, 19]], A: [[2, 'm7b5'], [7, '7'], [0, 'm7'], [0, 'm6']] }, { n: 'scende', d: .55, min: 1, L: [12, 11, 10, 9, 8, 7], alt: [15, 19], A: [S('m'), S('mmaj7'), S('m7'), S('m6'), S('maj7', 8), S('m')] },
  { n: 'gira', d: .65, min: 1, L: [12, 11, 10, 9, 10, 11], alt: [15, 19], A: [S('m'), S('mmaj7'), S('m7'), S('m6'), S('m7'), S('mmaj7')] }, { n: 'gira', d: .65, L: [12, 11, 9, 10, 9, 11], alt: [16, 19], A: [S(''), S('maj7'), S('6'), S('7'), S('6'), S('maj7')] }, { n: 'gira', d: .7, L: [7, 8, 10, 9, 8, 7], alt: [16, 24], A: [S(''), S('aug'), S('7'), S('6'), S('aug'), S('')] }, { n: 'gira', d: .7, min: 1, L: [7, 9, 8, 10, 9, 8], alt: [15, 24], A: [S('m'), S('m6'), S('', 8), S('m7'), S('m6'), S('', 8)] }, { n: 'gira', d: .7, L: [12, 9, 11, 10, 14, 12], alt: [16, 19], A: [S(''), S('6'), S('maj7'), S('7'), S('9'), S('')] }, { n: 'gira', d: .75, min: 1, L: [12, 10, 8, 9, 11, 10, 9], alt: [15, 19], A: [S('m'), S('m7'), S('maj7', 8), S('m6'), S('mmaj7'), S('m7'), S('m6')] }];
// due accordi: prima quello di casa, scritto, poi quello da rifare. O = scelte con la fondamentale contata dalla nota in cima (o dal basso)
function coppia(r, str, d, mi, i, O, gi, tp) {
  const D = mi ? [2, 4, 9, 0] : [5, 7, 0, 5], casa0 = r.pick(D); for (let z = 0; z < 8; z++) { let a, top; if (tp === 'tipo') { const x = r.int(0, 11); top = 63 + r.int(0, 12); a = O.map(o => { const y = { ...o, r: mod(top - i + o.r) }; if (o.bs != null) y.bs = mod(top - i); return y; }); void x; } else { top = 62 + r.int(0, 13); a = O.map(o => ({ ...o, r: mod(top + o.r) })); }
    const giusto = a[gi], pc = mod(giusto.r - casa0), minore = mi && casa0 === 0 ? 1 : 0, ton = { pc, min: minore }, C = { r: pc, q: minore ? 'm' : '' }; if (stesso(C, giusto) && d < .4) { continue; } const t0 = [top, top - 1, top - 2, top + 1, top + 2, top - 3, top + 3, top - 4, top + 4].find(m => dentro(C, m) && m >= 60 && m <= 77), p0 = t0 && disponi(str, [C, giusto], [t0, top]); if (!p0) continue; const V = a.map((x, j) => j === gi ? p0[1] : nella(str, x, top, p0[0], C)); if (V.some(v => !v)) continue; let ok = 1; for (let p = 0; p < V.length; p++) for (let q = 0; q < p; q++) if (uguali(V[p].M, V[q].M)) ok = 0; if (!ok) continue;
    const opz = a.map((x, j) => ({ ...x, ...V[j] })), acc = [{ b: 0, ...C, ...p0[0] }, { b: 4 * U, ...opz[gi] }]; return { ton, bar: 4, bpm: 88, mel: [{ b: 0, d: 4 * U, m: t0 }, { b: 4 * U, d: 4 * U, m: top }], acc, tops: [t0, top], fine: 8, mo: 'lista', cerca: [1], giusto: { 1: gi }, opz: { 1: opz }, gi: ascolti(d, 4) }; } return null;
}
// ---- scambi possibili: la melodia del tratto deve reggere
export const forti = (P, i) => { const a = P.acc[i].b, z = P.acc[i + 1]?.b ?? P.fine * U; return P.mel.filter(n => n.b >= a && n.b < z && (n.d >= U || n.b === a)).map(n => n.m); };
const tiene = (P, i, a) => forti(P, i).every((m, j) => j ? regge(a, m) : regge(a, m) && !(a.q === '' && mod(m - a.r) === 9));
export function tecniche(P, i) {
  const a = P.acc[i], q = String(a.q), n = P.acc[i + 1], L = [], sett = P.acc.some(x => TIPI[x.q].length > 3), k = P.ton, magg = ['', 'maj7', '6'].includes(q), mino = ['m', 'm7'].includes(q);
  if (magg && scala(k, a.r + 9)) L.push({ t: 'rel', r: mod(a.r + 9), q: sett ? 'm7' : 'm' }); if (mino) L.push({ t: 'rel', r: mod(a.r + 3), q: sett ? 'maj7' : '' });
  if (magg && mod(a.r - k.pc) !== 7) L.push({ t: 'terza', r: mod(a.r + 4), q: sett ? 'm7' : 'm' });
  if (n && !['m7b5', 'dim7'].includes(String(n.q)) && n.r !== a.r) { L.push({ t: n.r === mod(k.pc) ? 'dom' : 'sec', r: mod(n.r + 7), q: '7' }); if (n.bs == null || n.bs === n.r) L.push({ t: 'tri', r: mod(n.r + 1), q: '7' }); L.push({ t: 'dim', r: mod((n.bs ?? n.r) - 1), q: 'dim7' }); }
  if (magg && !k.min && mod(a.r - k.pc) === 5) L.push({ t: 'ombra', r: a.r, q: sett ? 'm6' : 'm' }); if (q === '7' || q === '' && mod(a.r - k.pc) === 7) L.push({ t: 'sosp', r: a.r, q: '7sus4' }); if ((magg || q === '7' || mino) && a.bs == null) L.push({ t: 'riv', r: a.r, q: a.q, bs: mod(a.r + (mino ? 3 : 4)) });
  return L.filter(x => !stesso(x, a) && tiene(P, i, x));
}
export function sostituti(P, i, d) { const s = TIPI[P.acc[i].q].length > 3, k = P.ton, D = diat(k).map((r, j) => ({ r, q: (k.min ? s ? ['m7', 'm7b5', 'maj7', 'm7', 'm7', 'maj7', '7'] : ['m', 'dim', '', 'm', 'm', '', ''] : s ? ['maj7', 'm7', 'm7', 'maj7', '7', 'm7', 'm7b5'] : ['', 'm', 'm', '', '', 'm', 'dim'])[j] })).filter(a => a.q !== 'dim'); const L = [...D, ...(d > .3 ? tecniche(P, i) : [])], a = P.acc[i]; if (d > .55) for (const q of s ? ['7', 'maj7', 'm7'] : ['', 'm']) L.push({ r: a.r, q }); const R = []; for (const x of L) if (tiene(P, i, x) && !R.some(y => stesso(x, y))) R.push(ch(x)); return R; }
// quanto sono lontani due accordi per l'orecchio: basso, note diverse
export function lontano(A, B) { const a = new Set(A.map(mod)), b = new Set(B.map(mod)), diverse = [...a].filter(x => !b.has(x)).length + [...b].filter(x => !a.has(x)).length; return (mod(A[0]) === mod(B[0]) ? 0 : 2) + diverse * .75; }
// ---- quello che ha messo chi gioca
// dove si risponde: le corde o i tasti che si vedono, e da che parte sta la nota giusta più vicina
const fuori = (C, V) => { const a = C[0], z = C[2] + 6; return V.reduce((s, v) => s + max(0, a - v) + max(0, v - z), 0) + abs((a + z) / 2 - (min(...V) + max(...V)) / 2) * .1; }, NERI = [1, 3, 6, 8, 10];
export const manico = p => { const Z = [[40, 45, 50], [45, 50, 55], [50, 55, 59]], V = p.mo === 'voce' ? p.acc.map(a => a.lin) : null; return V ? Z.reduce((a, b) => fuori(b, V) < fuori(a, V) ? b : a) : Z[0]; };
export const bianchi = p => { let da = 40; if (p.mo === 'voce') { da = min(...p.acc.map(a => a.lin)) - 1; while (NERI.includes(mod(da))) da--; } const B = []; for (let m = da; B.length < 8; m++) if (!NERI.includes(mod(m))) B.push(m); return B; };
export const campo = p => { if (p.str === 'chitarra') { const C = manico(p); return [C[0], C[2] + 6]; } const B = bianchi(p); return [B[0], B.at(-1)]; };
export const verso = (s, v, [lo, hi]) => { let d = 99; for (let m = lo; m <= hi; m++) if (mod(m - v) === 0 && abs(m - s) < abs(d)) d = m - s; return d === 99 ? v - s : d; };
const INV = [0, 1, 2, 3];
export function daPieno(s) { if (!s || s.m == null || s.q == null) return null; const T = TIPI[s.q], z = INV[s.inv || 0], d = T[z]; if (d === undefined) return null; const a = { r: mod(s.m - d), q: s.q }; if (d) a.bs = mod(s.m); return a; }
const comune = (a, top, m) => { const b = m ?? 40 + mod((a.bs ?? a.r) - 40), M = [b]; for (const i of TIPI[a.q]) { let x = top - mod(top - a.r - i); if (x >= top) x -= 12; if (x > b && !M.includes(x) && mod(x) !== mod(b)) M.push(x); } if (!M.includes(top)) M.push(top); return M.sort((x, y) => x - y); };
export function suonaMia(p, i) { // le note che si sentono nella propria versione
  const o = p.acc[i], s = p.S[i]; if (p.mo === 'quale') { const q = p.S.i === i ? p.opz[i]?.[p.S.j] : null; return (q || p.base[i]).M; } if (!p.cerca.includes(i)) return o.M; if (s == null) return p.mo === 'voce' ? o.M.filter(m => m !== o.lin) : [o.M.at(-1)];
  if (p.mo === 'basso') { let b = s; while (b >= o.M[1]) b -= 12; return [mod(s) === mod(o.M[0]) ? o.M[0] : b, ...o.M.slice(1)]; } if (p.mo === 'voce') { let v = s; while (v <= o.M[0]) v += 12; return [...new Set([...o.M.filter(m => m !== o.lin), mod(s) === mod(o.lin) ? o.lin : v])].sort((a, b) => a - b); } // le ottave non contano: il basso resta sotto a tutto, la voce resta in mezzo
  if (p.mo === 'lista') return p.opz[i][s].M;
  const a = p.mo === 'tempo' ? p.pads[s] : daPieno(s); if (!a) return s.m != null ? [s.m, o.M.at(-1)] : [o.M.at(-1)]; if (stesso(a, o)) return o.M; return nella(p.str, a, p.tops[i], p.acc[i - 1], p.acc[i - 1])?.M || comune(a, p.tops[i]);
}
export const pronta = p => p.mo === 'quale' ? p.S.i != null : p.cerca.every(i => p.mo === 'pieno' ? !!daPieno(p.S[i]) : p.S[i] != null);
export const accordoMio = (p, i) => { const s = p.S[i]; if (p.mo === 'quale') return p.S.i === i ? p.opz[i][p.S.j] : p.base[i]; if (!p.cerca.includes(i)) return p.acc[i]; if (s == null) return null; return p.mo === 'lista' ? p.opz[i][s] : p.mo === 'tempo' ? p.pads[s] : p.mo === 'pieno' ? daPieno(s) : null; };
// ---- giudizio: per ogni posto quanto è giusto (0-1)
export function giudica(p) {
  const R = {}; if (p.mo === 'quale') { const [i, j] = p.giusto; if (p.S.i !== i) R[p.S.i] = { v: 0 }; R[i] = { v: p.S.i !== i ? 0 : p.S.j === j ? 1 : .5 }; return { R, v: p.S.i === i ? R[i].v : 0, ok: p.S.i === i && p.S.j === j }; }
  for (const i of p.cerca) { const o = p.acc[i], s = p.S[i]; if (s == null) { R[i] = { v: 0 }; continue; } if (p.mo === 'basso') R[i] = { v: mod(s) === mod(o.M[0]) ? 1 : 0 }; else if (p.mo === 'voce') R[i] = { v: mod(s) === mod(o.lin) ? 1 : 0 }; else if (p.mo === 'lista') R[i] = { v: s === p.giusto[i] || uguali(p.opz[i][s].M, o.M) ? 1 : 0 };
    else if (p.mo === 'tempo') { const a = p.pads[s], g = stesso(a, o) || uguali(suonaMia(p, i), o.M), t = abs(p.sf?.[i] ?? 0); R[i] = { v: g ? t < .4 ? 1 : t < .8 ? .6 : .3 : 0, giusto: g, t: p.sf?.[i] ?? 0 }; }
    else { const a = daPieno(s), bs = mod(s.m) === mod(o.M[0]), g = a && (stesso(a, o) || uguali(suonaMia(p, i), o.M)); R[i] = { v: g ? 1 : (bs ? .5 : 0) + (a && famiglia(a.q) === famiglia(o.q) ? .25 : 0), bs, tipo: !!g || String(s.q) === String(o.q) }; } }
  const L = Object.values(R), v = L.reduce((a, x) => a + x.v, 0) / L.length; return { R, v, ok: p.mo === 'tempo' ? v > .8 && L.every(x => x.giusto) : L.every(x => x.v === 1) };
}
const famiglia = q => TIPI[q].includes(3) ? 'm' : 'M';
// ---- che cosa costa e che cosa vale la prova
export const COSTI = { ascolto: 10, basso: 15, voci: 10, a1: 10, a2: 20, a3: 30 };
export const vale = p => max(20, 100 - Object.entries(p.cc).reduce((a, [k, n]) => a + (COSTI[k.split(':')[0]] || 0) * n, 0));
export function nota(p) { const g = giudica(p), w = vale(p) / 100; return { ...g, v: g.ok ? w : min(.65, g.v * .65 * w), vale: w }; }
// la risposta giusta, per il terzo aiuto e per il giocatore automatico
export function giusta(p, i) { const o = p.acc[i]; if (p.mo === 'basso') return o.M[0]; if (p.mo === 'voce') return o.lin; if (p.mo === 'lista') return p.giusto[i]; if (p.mo === 'tempo') return p.pads.findIndex(a => stesso(a, o)); if (p.mo === 'pieno') { const b = o.M[0], d = mod(b - o.r); return { m: b, q: String(o.q), inv: max(0, TIPI[o.q].indexOf(d)) }; } }
export { suoni, melodia, leggi };
