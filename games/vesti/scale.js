// Quattro giochi, una scala per ciascuno: 60 livelli divisi fra le sue idee. File puro.
// Ogni idea: [nome, quanti livelli, { misura: [al primo livello, all'ultimo] }]. In mezzo si sale a poco a poco, una misura per volta.
// n punti da riempire, K scelte sul tavolo, nb battute, rit ritmo della melodia, chi tonalità possibili, ant quanto spesso una melodia antica.
export const CIMA = 60;
export const GIOCHI = {
  vesti: [
    ['cima', 10, { n: [1, 4], K: [2, 4], chi: [2, 6] }],
    ['casa', 11, { n: [1, 4], nb: [3, 4], K: [2, 3], rit: [0, 2], chi: [2, 6], ant: [0, .4], tav: 3 }],
    ['ruoli', 10, { n: [1, 3], nb: [4, 4], K: [2, 5], rit: [1, 2], chi: [3, 6], ant: [.2, .5], tav: 6, ruoli: 1 }],
    ['basso', 10, { n: [1, 4], K: [2, 5], chi: [2, 6] }],
    ['settime', 13, { n: [1, 6], nb: [4, 8], K: [3, 7], rit: [1, 2], chi: [3, 6], ant: [.3, .5], tav: 7, ruoli: 1 }],
    ['intero', 6, {}],
  ],
  riarm: [
    ['parenti', 14, { n: [1, 3], nb: [3, 6], K: [2, 5], rit: [0, 2], chi: [2, 6] }],
    ['secondarie', 11, { n: [1, 3], nb: [4, 6], K: [2, 5], rit: [1, 2], chi: [4, 6] }],
    ['duecinque', 11, { n: [1, 3], nb: [4, 6], K: [2, 5], rit: [1, 2], chi: [4, 6] }],
    ['tritono', 12, { n: [1, 3], nb: [4, 6], K: [3, 5], rit: [2, 2], chi: [5, 6] }],
    ['ombre', 12, { n: [1, 3], nb: [4, 8], K: [3, 6], rit: [2, 2], chi: [6, 6] }],
  ],
  dita: [
    ['mano', 20, { nb: [3, 5], K: [2, 5], rit: [0, 1], chi: [3, 6], ant: [0, .2] }],
    ['mano4', 20, { nb: [3, 5], K: [3, 6], rit: [1, 2], chi: [3, 6], ant: [.2, .4] }],
    ['rompicapo', 20, { nb: [5, 8], K: [5, 8], rit: [2, 2], chi: [6, 6], ant: [.4, .4], ric: [0, 4] }],
  ],
  tempo: [
    ['tempo3', 28, { tet: [2, 4], bpm: [50, 92], chi: [3, 6] }],
    ['tempo4', 32, { tet: [3, 6], bpm: [60, 116], chi: [4, 6], ant: [.2, .5], ric: [0, 3] }],
  ],
};
export const TAPPE = Object.fromEntries(Object.entries(GIOCHI).map(([g, L]) => [g, L.map(x => x[0])]));
const limita = l => Math.max(1, Math.min(CIMA, Math.round(l) || 1));
export const primo = (g, t) => { let a = 1; for (const [n, q] of GIOCHI[g]) { if (n === t) return a; a += q; } return 1; };
export const ultimo = (g, t) => primo(g, t) + GIOCHI[g].find(x => x[0] === t)[1] - 1;
export const tappaDi = (g, l) => GIOCHI[g].findLast(([t]) => primo(g, t) <= limita(l))[0];
// le misure del livello l: { tap, j (posto dentro l'idea), q (quanti livelli ha), …misure }
export function misure(g, l) { l = limita(l); const tap = tappaDi(g, l), [, q, P] = GIOCHI[g].find(x => x[0] === tap), j = l - primo(g, tap), o = { tap, j, q }; for (const k in P) { const v = P[k]; o[k] = Array.isArray(v) ? v[0] + (v[1] - v[0]) * j / (q - 1) : v; if (k !== 'ant') o[k] = Math.round(o[k]); } return o; }
// ---- chi ha già giocato quando le idee stavano tutte in un gioco solo riparte dallo stesso punto
const DA = ['cima', 'casa', 'mano', 'tempo3', 'parenti', 'basso', 'settime', 'mano4', 'tempo4', 'secondarie', 'duecinque', 'tritono', 'ombre', 'rompicapo', 'intero'], R = (a, b) => Array.from({ length: b - a + 1 }, (_, n) => a + n);
const VEC = { vesti: [...R(1, 8), 17, 18, ...R(21, 28)], riarm: [19, 20, ...R(37, 52)], dita: [...R(9, 12), ...R(29, 32), ...R(53, 56)], tempo: [...R(13, 16), ...R(33, 36)] }, TUTTI = { ...VEC, vesti: [...VEC.vesti, ...R(57, 60)] };
export function daVecchio(g, v) { // v = { livello di 1–60 nel percorso misto } → livello in questo gioco
  const t0 = DA[Math.floor((v - 1) / 4)]; let j = (v - 1) % 4 / 4, t = t0; if (t0 === 'parenti') { j = j % .5 * 2; if (g === 'vesti') t = 'ruoli'; } return Math.min(ultimo(g, t), primo(g, t) + Math.round(j * GIOCHI[g].find(x => x[0] === t)[1]));
}
// V = i vecchi livelli { per, vesti, riarm, dita, tempo }, ciascuno { l, max }
export function eredita(g, V) {
  if (!V) return null; const L = [], X = [], p = V.per, m = V[g], giu = l => TUTTI[g].filter(x => x <= l).at(-1), at = l => VEC[g][Math.max(0, Math.min(VEC[g].length, Math.round(l)) - 1)]; if (p) { if (p.l > 1 && giu(p.l)) L.push(giu(p.l)); if (p.max && giu(p.max)) X.push(giu(p.max)); } if (m) { L.push(at(m.l)); if (m.max) X.push(at(m.max)); } if (!L.length) return null; const su = A => A.length ? Math.max(...A.map(x => daVecchio(g, x))) : 0; return { l: su(L), max: su(X), tar: 1, fila: 0 };
}
