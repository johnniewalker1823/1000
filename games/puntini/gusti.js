// Le teste degli avversari. Ognuno ha due sapori che ama, uno che non sopporta, un modo di guardare la frase (a tono, fuori posto) e una mania sulla forma.
// Giudica con questi e con nient'altro; quando dice perché ha scelto, dice il motivo che ha pesato di più. Chi gioca con lui conosce i suoi gusti solo in parte (sa), e impara quelli di chi gioca da ciò che premia.
export const MODI = { tono: 'le risposte che c’entrano con la frase', fuori: 'le risposte che non c’entrano niente', pari: '' };
export const MANIE = { breve: 'chi la fa corta', lunga: 'chi la tira lunga', cambia: 'le cose sempre diverse', niente: '' };
export const LIVELLI = { facile: { sa: .12, rumore: .5 }, medio: { sa: .3, rumore: .45 }, difficile: { sa: .5, rumore: .4 } };
export const carattere = (r, S, usati = []) => { const c = k => usati.filter(u => u.ama[0] === k).length, K = r.shuffle([...S]).sort((a, b) => c(a) - c(b)); return { ama: [K[0], ...r.shuffle(K.slice(1)).slice(0, 1)], odia: r.pick(K.slice(1).filter(k => k !== K[1])), modo: r.pick(['tono', 'fuori', 'pari']), mania: r.pick(['breve', 'lunga', 'cambia', 'niente']) }; };
export function compagnia(r, nomi, S) { const o = {}; for (const n of nomi) { let c; do c = carattere(r, S, Object.values(o)); while (c.ama.includes(c.odia) || c.ama[0] === c.ama[1]); o[n] = c; } return o; }
const lung = L => L.reduce((a, c) => a + c.t.length, 0) / L.length;
// quanto piace una risposta (L = una o due carte) a chi giudica → [punteggio, motivo]. ult = sapori dell'ultima vincitrice
export function piace(c, f, L, ult = '') {
  const V = [], S = [...new Set(L.flatMap(x => [...x.s]))]; if (S.includes(c.ama[0])) V.push([1.7, 'ama:' + c.ama[0]]); if (S.includes(c.ama[1])) V.push([1.2, 'ama:' + c.ama[1]]); if (S.includes(c.odia)) V.push([-1.8, 'odia:' + c.odia]);
  const dentro = [...f.s].some(k => S.includes(k)); if (c.modo === 'tono' && dentro) V.push([1, 'tono']); if (c.modo === 'fuori' && !dentro) V.push([.7, 'fuori']);
  const l = lung(L); if (c.mania === 'breve') V.push([l < 24 ? .8 : l > 42 ? -.5 : 0, 'breve']); if (c.mania === 'lunga') V.push([l > 40 ? .8 : l < 22 ? -.5 : 0, 'lunga']); if (c.mania === 'cambia' && ult && [...ult].some(k => S.includes(k))) V.push([-.8, 'cambia']);
  const su = V.filter(v => v[0] > .1).sort((a, b) => b[0] - a[0])[0]; return [V.reduce((a, v) => a + v[0], 0), su ? su[1] : ''];
}
const gauss = r => (r() + r() + r() - 1.5) * 1.15;
// chi giudica: indice della vincitrice e motivo. T = [[carte], …]
export function giudica(r, c, f, T, ult, lv) { const P = T.map(L => { const [p, m] = piace(c, f, L, ult); return [p + gauss(r) * LIVELLI[lv].rumore, m]; }), i = P.reduce((b, x, j) => x[0] > P[b][0] ? j : b, 0); return { i, m: P[i][1], p: P.map(x => x[0]) }; }
// gusti di chi gioca, visti dagli altri: {sapore: [volte scelto, volte in tavola]}
export const stima = m => k => { const [v, t] = m[k] || [0, 0]; return (v + .5) / (t + 2) - .25; };
// un avversario sceglie dalla mano. giud = carattere di chi giudica, oppure null e m = quello che si è visto di chi gioca
export function scegli(r, mano, f, giud, m, lv, ult) {
  const L = LIVELLI[lv], C = f.k === 2 ? mano.flatMap(a => mano.filter(b => b !== a).map(b => [a, b])) : f.k === 1 ? mano.map(a => [a]) : Array.from({ length: 60 }, () => r.shuffle([...mano]).slice(0, f.k)), st = m && stima(m); let best = null, bp = -1e9;
  for (const c of C) { const p = (giud ? piace(giud, f, c, ult)[0] * L.sa : c.reduce((a, x) => a + [...x.s].reduce((q, k) => q + st(k), 0) / (x.s.length || 1), 0) * 3 * L.sa) + gauss(r) * 1.7 * (1.05 - L.sa); if (p > bp) { bp = p; best = c; } } return best;
}
export function impara(m, T, i) { T.forEach((L, j) => { for (const k of new Set(L.flatMap(x => [...x.s]))) { const v = m[k] ||= [0, 0]; v[1]++; if (j === i) v[0]++; } }); }
