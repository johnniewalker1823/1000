// Sette ponti: i sette campi di battaglia, e quelli a caso. Le cifre dicono dove si parte.
import { nuova, unita, nemico, mappaACaso, rng, I, X, Y, dist, chiave, costo, strade, vivi, N, ter } from './regole.js';
// nemici: [tipo, x, y, altro] · rinf: [turno, tipo, x, y]
export const PONTI = [
  { id: 'mulino', n: 'Ponte del Mulino', ora: 'giorno', ob: { k: 'tutti' }, posti: 5, via: [[3, 8], [4, 8], [5, 8], [4, 9], [3, 9]],
    m: ['..f.=..c', 'f...=.f.', '..h.=...', '....=f..', '~~~~p~g~', '~~~~p~g~', '....=...', '.f..=.f.', '...h=...', 'c...=..f'],
    ne: [['fante', 4, 2], ['fante', 5, 1], ['picchiere', 3, 1], ['ascia', 6, 2], ['arciere', 2, 0]], piu: [['fante', 3, 0], ['lancia', 6, 0]] },
  { id: 'carri', n: 'Ponte dei Carri', ora: 'sera', ob: { k: 'scorta', min: 2, t: 12, via: [[3, 9], [3, 8], [3, 7], [3, 6], [3, 5], [3, 4], [3, 3], [3, 2], [3, 1], [3, 0]] }, posti: 6, via: [[2, 7], [4, 7], [2, 6], [4, 6], [5, 7], [1, 7]], carri: [[3, 9], [3, 8], [3, 7]],
    m: ['f..=..ff', '...=...c', '.f.=.f..', '~~~p~~g~', '~~~p~~g~', '...=..f.', 'f..=....', 'c..=..f.', '...=...h', '.f.=....'],
    ne: [['fante', 3, 1], ['picchiere', 4, 1], ['ascia', 1, 1], ['arciere', 5, 1], ['lancia', 7, 2]], rinf: [[3, 'fante', 0, 5], [4, 'lancia', 7, 6]], piu: [['ferro', 2, 0]] },
  { id: 'rotto', n: 'Ponte Rotto', ora: 'alba', ob: { k: 'arriva', i: [1, 0], t: 11 }, posti: 6, via: [[5, 8], [4, 8], [6, 8], [5, 9], [4, 9], [6, 9]],
    m: ['.t...f.c', '....f=..', 'cf..r=f.', '~g~~~p~~', '~g~~~q~g', '~g~~~p~g', '..f..=..', 'f...f=.f', '...c.=..', 'f....=..'],
    ne: [['fante', 1, 1], ['picchiere', 2, 1, { fermo: 1 }], ['arciere', 0, 2], ['arciere', 5, 2, { fermo: 1 }], ['ascia', 6, 1], ['fante', 2, 6]], piu: [['ferro', 3, 1, { fermo: 1 }]] },
  { id: 'dogana', n: 'Ponte della Dogana', ora: 'giorno', ob: { k: 'capo' }, posti: 6, via: [[5, 8], [4, 8], [6, 8], [5, 9], [4, 9], [6, 9]],
    m: ['f..mm=mm', '...m..tm', '.f.m.=.m', 'c..mm=mm', '.....=..', '~~g~~p~~', '~~g~~p~~', 'f....=..', '..f..=.c', '.....=..'],
    ne: [['ferro', 6, 1, { capo: 1, fermo: 2, n: 'Osvin il doganiere', hp: 27, att: 11, dif: 6, rap: 3, ab: 'muro', volto: 'osvin' }], ['arciere', 4, 2, { fermo: 1 }], ['picchiere', 5, 2, { fermo: 1 }], ['fante', 5, 4], ['ascia', 3, 4], ['lancia', 1, 3], ['arciere', 2, 3], ['picchiere', 6, 5], ['fante', 3, 1]], piu: [['fante', 7, 4], ['picchiere', 4, 1, { fermo: 1 }]] },
  { id: 'abbazia', n: 'Ponte dell’Abbazia', ora: 'sera', ob: { k: 'tieni', i: [3, 9], t: 7 }, posti: 6, via: [[3, 7], [2, 7], [4, 7], [3, 8], [5, 7], [1, 7]],
    m: ['..=..f..', 'f.=....c', '..==.f..', '...=....', '~~~p~~~~', '~g~p~~g~', '.f.=..f.', 'c..=....', 'mmm=mmmm', 'mt.D..tm'],
    ne: [['fante', 3, 2], ['picchiere', 2, 1], ['ascia', 1, 2], ['arciere', 4, 1], ['fante', 5, 1], ['lancia', 7, 2]], rinf: [[2, 'fante', 3, 0], [2, 'lancia', 2, 0], [3, 'ferro', 2, 0], [4, 'arciere', 3, 0], [4, 'ascia', 6, 0]], piu: [['ascia', 6, 1], ['lancia', 0, 0]] },
  { id: 'nero', n: 'Ponte Nero', ora: 'notte', ob: { k: 'tutti' }, posti: 6, via: [[3, 6], [2, 6], [4, 6], [3, 3], [2, 3], [4, 3]],
    m: ['f.c=..f.', '...=....', '.f.=.f.c', '..f=....', '~~~p~~~~', '~~~p~~g~', '..f=....', '.f.=..f.', '...=.c..', 'f..=...f'],
    ne: [['lancia', 3, 0], ['fante', 1, 1], ['arciere', 5, 1], ['picchiere', 6, 0], ['ascia', 1, 9], ['fante', 4, 9], ['arciere', 6, 9], ['lancia', 2, 9]], piu: [['ferro', 4, 0], ['ascia', 5, 9]] },
  { id: 'grande', n: 'Ponte Grande', ora: 'alba', ob: { k: 'capo', fuoco: [[3, 6], [4, 6]] }, posti: 7, via: [[3, 7], [4, 7], [2, 7], [5, 7], [3, 8], [4, 8], [5, 8]],
    m: ['t..==..t', '.f.==.f.', 'c..==..c', '~~~pp~~~', '~g~pp~g~', '~g~pp~g~', '...==...', '.f.==.f.', 'c..==..f', '...==...'],
    ne: [['lancia', 4, 0, { capo: 1, n: 'Guido Falk', hp: 26, att: 11, dif: 5, rap: 7, volto: 'guido', fermo: 2 }], ['ferro', 3, 2], ['picchiere', 4, 2], ['arciere', 2, 1], ['arciere', 5, 1], ['fante', 1, 2], ['ascia', 6, 2], ['torcia', 3, 0], ['lancia', 0, 2], ['fante', 4, 1], ['picchiere', 3, 1]], rinf: [[4, 'torcia', 4, 0], [4, 'fante', 3, 0]], piu: [['lancia', 7, 1], ['ferro', 0, 1]] }
];
const ii = p => I(p[0], p[1]);
// genti: persone già pronte (unita). liv: 0 1 2. o.togli: tipi di avversari in meno; o.metti: in più
export function battaglia(k, genti, leg, liv, seme, o = {}) {
  const P = PONTI[k], r = rng(seme), ob = { ...P.ob }; if (ob.i) ob.i = ii(ob.i); if (ob.via) ob.via = ob.via.map(ii); if (ob.fuoco) ob.fuoco = ob.fuoco.map(ii); let L = P.ne.slice(), R = (P.rinf || []).slice(); if (liv === 2) L.push(...P.piu); if (liv === 0) L = L.filter((q, i) => !(i === 1 && k !== 6 || i === 4)); for (let q = 0; q < (o.togli || 0); q++) { const i = L.findLastIndex(z => !z[3]?.capo && !z[3]?.par && z[0] !== 'torcia'); if (i >= 0) L.splice(i, 1); } if (o.metti) L.push(...o.metti);
  const s = nuova({ tipo: 'ponte', k, n: P.n, ora: P.ora, m: P.m.join(''), ob, leg, liv, seme }); let n = 0; const mk = (q, x) => { const u = nemico(q, 'n' + n++, { volto: r.int(1, 1e6), ...x }); if (liv === 0 && !x?.capo) { u.hp = u.max = u.max - 2; u.att--; } if (liv === 2 && x?.capo) u.hp = u.max = u.max + 3; return u; };
  const scambio = r.int(0, L.length - 1); for (const [j, [q0, x, y, z]] of L.entries()) { const q = j === scambio && !z && q0 !== 'torcia' ? r.pick(['fante', 'picchiere', 'ascia', 'arciere', 'lancia']) : q0, u = mk(q, z), v = z ? [0, 0] : [r.int(-1, 1), r.int(-1, 1)], xx = Math.max(0, Math.min(7, x + v[0])), yy = Math.max(0, Math.min(9, y + v[1])), giu = Math.abs(yy - ii(P.via[0]) / 8 | 0) < 2 ? y : yy; u.i = libera(s, I(xx, k === 5 || k === 2 ? y : giu), u); s.U.push(u); } for (const [t, q, x, y] of R) { const u = mk(q); s.rinf.push({ t, i: I(x, y), u }); } for (const c of P.carri || []) s.U.push(unita('carro', { id: 'k' + n++, l: 2, n: 'Carro', i: ii(c) }));
  s.posti = P.via.map(ii); genti.forEach((g, i) => { s.U.push({ ...g, l: 0, i: s.posti[i], fatto: 0 }); }); return s;
}
const libera = (s, i, u) => { const Q = [i], V = new Set(Q); while (Q.length) { const j = Q.shift(); if (costo(s, u, j) < 9 && !s.U.some(q => q.i === j)) return j; for (const v of [j - 1, j + 1, j - 8, j + 8]) if (v >= 0 && v < N && !V.has(v) && dist(j, v) === 1) { V.add(v); Q.push(v); } } return i; };
// battaglia singola: campo nuovo, compito a sorte
export function aCaso(seme, genti, leg, liv) {
  const r = rng(seme), M = mappaACaso(r), k = r.pick(['tutti', 'capo', 'arriva', 'tieni', 'scorta']), m = M.m.split(''), ob = { k }; const s = nuova({ tipo: 'caso', n: 'Campo aperto', ora: r.pick(['giorno', 'sera', 'alba', 'notte']), leg, liv, seme }); s.m = m;
  if (k === 'arriva') { const L = [0, 1, 2, 5, 6, 7].map(x => I(x, 0)).filter(i => costo(s, { cav: 0 }, i) < 9); ob.i = r.pick(L); m[ob.i] = 't'; ob.t = 10; } if (k === 'tieni') { ob.i = I(M.b, 9); m[ob.i] = 'D'; ob.t = 7; } if (k === 'scorta') { ob.via = Array.from({ length: 10 }, (_, q) => I(M.b, 9 - q)); ob.min = 2; ob.t = 12; }
  s.ob = ob; let n = 0; const T = ['fante', 'picchiere', 'ascia', 'arciere', 'lancia', 'ferro'], q = 5 + liv + (liv ? 1 : 0) - (k === 'scorta' ? 1 : 0), fila = r.shuffle ? r.shuffle([...T, ...T, ...T]) : [...T, ...T, ...T].sort(() => r() - .5); const mk = t => { const u = nemico(t, 'n' + n++, { volto: r.int(1, 1e6) }); if (liv === 0) { u.hp = u.max = u.max - 2; u.att--; } return u; };
  for (let j = 0; j < q; j++) { const u = mk(fila[j]); u.i = libera(s, I(r.int(0, 7), r.int(0, max(1, M.y - 2))), u); if (k === 'arriva' && j < 2) u.fermo = 1; s.U.push(u); } if (k === 'capo') { const u = s.U.find(z => z.q !== 'arciere') || s.U[0]; Object.assign(u, { capo: 1, fermo: 1, hp: u.max + 6, max: u.max + 6, att: u.att + 2, dif: u.dif + 1, n: 'Chi comanda' }); }
  if (k === 'tieni' || k === 'scorta') for (const t of [2, 4]) { const u = mk(fila[q + t]); s.rinf.push({ t, i: libera(s, k === 'scorta' && t === 4 ? I(M.b > 3 ? 0 : 7, M.y + M.h) : I(M.b, 0), u), u }); }
  if (k === 'scorta') for (const y of [9, 8, 7]) s.U.push(unita('carro', { id: 'k' + n++, l: 2, n: 'Carro', i: I(M.b, y) }));
  s.posti = []; const p0 = I(M.b, 8), S = strade(s, { i: p0, l: 0, id: '-' }, 14, 1).L.filter(i => Y(i) >= M.y + M.h && !s.U.some(z => z.i === i) && i !== ob.i).sort((a, b) => dist(a, p0) - dist(b, p0)); genti.forEach((g, i) => { s.posti.push(S[i]); s.U.push({ ...g, l: 0, i: S[i], fatto: 0 }); }); s.m = m.join(''); return s;
}
const { max } = Math;
