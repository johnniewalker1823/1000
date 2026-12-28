// Gli esempi delle idee: due versioni della stessa frase, da confrontare a orecchio. Nascono dalle stesse regole delle prove.
import * as Q from './prove.js'; import * as M from './mani.js'; import * as H from './armonia.js'; import { U } from './unita.js';
const F = (n, acc, v, ton = { pc: 0, min: 0 }) => ({ t: 'Esempio', da: 'Esempio', ton, bar: 4, bpm: 84, fine: n.length * 4, mel: n.flatMap((L, i) => { let b = i * 4; return L.map(([m, d]) => { const x = { b: b * U, d: d * U, m }; b += d; return x; }); }), acc: acc.map(([b, r, q, bs]) => ({ b: b * U, r, q, ...(bs != null ? { bs } : {}) })), v });
const MA = [[[67, 2], [72, 2]], [[69, 2], [72, 2]], [[74, 2], [71, 2]], [[72, 4]]], NB = [[[76, 2], [72, 2]], [[72, 2], [69, 2]], [[74, 2], [77, 2]], [[76, 4]]];
function peggio(P, str, v) { const C = Q.slot(P).map(s => M.sane(str, s.a, s.mel, v)); let p = null; const L = C.map(O => { let b = O[0], w = -1; for (const q of O) { const c = M.mossa(p, q).tot; if (c > w) { w = c; b = q; } } return p = b; }); return { ...P, acc: P.acc.map((a, i) => ({ ...a, [str === 'chitarra' ? 'g' : 'k']: M.magra(L[i]) })) }; }
const CAS = {};
export function finta(t, str) {
  const c = t + str; if (CAS[c]) return CAS[c]; const K = str === 'chitarra' ? 'g' : 'k', v = P => { const x = { ...P, acc: P.acc.map(a => ({ ...a })) }; Q.vesti(x, str, P.v); return x; }, A = (a, z) => [{ P: a }, { P: z }], T = [[0, 0, ''], [4, 5, ''], [8, 7, ''], [12, 0, '']], S = [[0, 0, 'maj7'], [4, 5, 'maj7'], [8, 7, '7'], [12, 0, 'maj7']]; let R;
  switch (t) {
    case 'cima': { const P = v(F(MA, T, 3)), N = { ...P, acc: P.acc.map((a, i) => { const mel = Q.melDi(P, i); let p = null; for (const d of [3, 4, 5, 7, 8, 9]) if (!p && H.TIPI[a.q].includes((mel + d - a.r + 120) % 12)) p = M.tutte(str, a, mel + d, 3).find(x => M.suoni(x).includes(mel)) || null; return p ? { ...a, [K]: M.magra(p) } : a; }) }; R = A(N, P); break; }
    case 'casa': R = A(v(F(MA, [[0, 0, ''], [4, 0, ''], [8, 0, ''], [12, 0, '']], 3)), v(F(MA, T, 3))); break; case 'mano': { const P = F(NB, T, 3); R = A(peggio(P, str, 3), v(P)); break; }
    case 'ruoli': R = A(v(F(MA, [[0, 0, ''], [4, 5, ''], [8, 7, ''], [12, 5, '']], 3)), v(F(MA, T, 3))); break;
    case 'tempo3': { const P = v(F(NB, T, 3)); R = [{ P }, { P, acc: 1 }]; break; } case 'tempo4': { const P = v(F(NB, S, 4)); R = [{ P }, { P, acc: 1 }]; break; }
    case 'parenti': R = A(v(F(NB, [[0, 0, ''], [4, 5, ''], [8, 7, ''], [12, 0, '']], 3)), v(F(NB, [[0, 9, 'm'], [4, 5, ''], [8, 2, 'm'], [12, 0, '']], 3))); break; case 'basso': R = A(v(F(NB, T, 3)), v(F(NB, T, 4))); break; case 'settime': R = A(v(F(NB, T, 4)), v(F(NB, S, 4))); break;
    case 'mano4': case 'rompicapo': { const P = F(NB, S, 4); if (t === 'mano4') R = A(peggio(P, str, 4), v(P)); else { const G = Q.giroMinimo(P, str, 4), g = M.goloso(G.C), m = L => ({ ...P, acc: P.acc.map((a, i) => ({ ...a, [K]: M.magra(L[i]) })) }); R = A(m(g.I.map((j, i) => G.C[i][j])), m(G.L)); } break; }
    case 'secondarie': R = A(v(F(NB, [[0, 0, ''], [4, 9, 'm'], [8, 2, 'm'], [12, 0, '']], 4)), v(F(NB, [[0, 0, ''], [2, 4, '7'], [4, 9, 'm7'], [6, 9, '7'], [8, 2, 'm7'], [10, 7, '7'], [12, 0, '']], 4))); break;
    case 'duecinque': R = A(v(F(NB, [[0, 0, ''], [4, 5, ''], [8, 7, ''], [12, 0, '']], 4)), v(F(NB, [[0, 0, 'maj7'], [4, 5, 'maj7'], [8, 2, 'm7'], [10, 7, '7'], [12, 0, 'maj7']], 4))); break;
    case 'tritono': { const L = [[[76, 4]], [[74, 2], [77, 2]], [[76, 4]]]; R = A(v(F(L, [[0, 0, 'maj7'], [4, 2, 'm7'], [6, 7, '7'], [8, 0, 'maj7']], 4)), v(F(L, [[0, 0, 'maj7'], [4, 2, 'm7'], [6, 1, '7'], [8, 0, 'maj7']], 4))); break; }
    case 'ombre': { const L = [[[76, 4]], [[72, 4]], [[72, 4]], [[72, 4]]]; R = A(v(F(L, [[0, 0, ''], [4, 5, ''], [8, 5, ''], [12, 0, '']], 4)), v(F(L, [[0, 0, ''], [4, 5, '', 0], [8, 5, 'm6', 0], [12, 0, '']], 4))); break; }
    default: { const P = F(NB, [[0, 0, 'maj7'], [4, 9, 'm7'], [6, 9, '7'], [8, 2, 'm7'], [10, 1, '7'], [12, 0, 'maj7']], 4); R = A({ ...P, acc: [{ b: 0, r: -1, q: '' }] }, v(P)); }
  } return CAS[c] = R;
}
