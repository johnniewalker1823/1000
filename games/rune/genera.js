// Stanze sempre nuove: pezzi con un compito ciascuno messi insieme a caso, poi risolti davvero dal telefono prima di mostrarle.
// genera(seme, livello 1-60, rune note) → { stanza, L soluzione }. Se una prova non riesce se ne fa un’altra; in fondo resta sempre una stanza semplice già risolta.
import { rifai } from './mondo.js'; import { caso, pulita } from './cerca.js';
const ok = (note, R) => R.split(' ').every(x => note.includes(x));
// ogni pezzo sta in sei colonne (x0) e dice i modi per risolverlo, in caselle
const PEZZI = {
  braciere(g, x, r, lv) { const y = r() < .5 ? 9 : 6, cx = x + 1 + (r() * 2 | 0); g(cx, y, 'B'); if (y < 9) g(cx, y + 1, '##'); const gelo = lv > 18 && r() < .5; if (gelo) { g(cx, y - 1, 'ii'); g(cx - 1, y - 1, 'i'); } return { k: 'B', S: [[['fuoco', cx * 2 + 2, y * 2]], [['fuoco grande', cx * 2 + 2, y * 2 - 1]], [['fuoco', cx * 2 + 2, y * 2 - 2], ['fuoco', cx * 2 + 2, y * 2]]] }; },
  campana(g, x, r) { const cx = x + 1 + (r() * 3 | 0), y = 3 + (r() * 4 | 0); g(cx, y, 'N'); const a = cx * 2 + 2, b = y * 2; return { k: 'N', S: [[['suono', a, b]], [['aria', a, b]], [['aria grande', a, b]], [['pietra raggio', a - 4, b, a + 6, b]]] }; },
  cristallo(g, x, r) { const cx = x + 1 + (r() * 3 | 0), y = 3 + (r() * 4 | 0); g(cx, y, 'Q'); g(cx, y + 1, 'ww'); const a = cx * 2 + 2, b = y * 2; return { k: 'Q', S: [[['luce', a, b]], [['fuoco', a, b + 3]], [['fuoco grande', a, b + 3]]] }; },
  vaso(g, x, r, lv) { const cx = x + 1 + (r() * 3 | 0), y = r() < .5 ? 9 : 7; g(cx, y, 'V'); if (y < 9) g(cx - 1, y + 1, '####'); const gh = r() < .5; if (gh) { g(cx, y - 4, 'ii'); g(cx - 1, y - 3, 'h'); g(cx + 2, y - 3, 'h'); g(cx, y - 3, 'ii'); } const a = cx * 2 + 2, b = y * 2; return { k: 'V', S: [[['radice', a, b]], ...(gh ? [[['fuoco', a, b - 7]]] : []), [['acqua', a, b - 3]], [['acqua', a, b - 3], ['acqua', a, b - 3]], [['luce', a, b - 2]]] }; },
  ruota(g, x, r) { const cx = x + 1 + (r() * 2 | 0), y = 5 + (r() * 3 | 0); g(cx, y, 'R'); const a = cx * 2 + 3, b = y * 2 - 1; return { k: 'R', S: [[['aria', a, b]], [['aria grande', a, b], ['aria grande', a, b]], [['acqua', a, b - 5], ['acqua', a, b - 5], ['acqua', a, b - 5]]] }; },
  piastra(g, x, r) { const cx = x + 1 + (r() * 2 | 0); g(cx, 9, '__'); const m = r(); if (m < .4) { for (let y = 1; y < 3; y++) g(cx, y, 'r'); g(cx, 4, 'M'); g(cx, 3, 'r'); } else if (m < .75) { g(cx, 5, 'M'); g(cx, 6, 'ww'); } const a = cx * 2 + 2; return { k: '_', S: [...(m < .4 ? [[['fuoco', a - 1, 3]]] : m < .75 ? [[['fuoco', a, 13]], [['rompi radice', a, 13]]] : []), [['pietra', a, 14]], [['pietra', a, 16]]] }; },
  vasca(g, x, r) { const cx = x + 1; g(cx, 8, '#TT#'); g(cx, 9, '#TT#'); const gh = r() < .6; if (gh) { g(cx + 1, 4, 'ii'); g(cx, 4, 'h'); g(cx + 3, 4, 'h'); g(cx + 1, 3, 'ii'); } const a = cx * 2 + 4; return { k: 'T', S: [...(gh ? [[['fuoco', a, 8]], [['fuoco grande', a, 7]]] : []), [['acqua', a, 14]], [['acqua', a, 14], ['acqua', a, 14]]] }; },
  gemma(g, x, r) { const cx = x + 1, y = 3 + (r() * 3 | 0); g(cx, y, 'G'); g(cx, y + 1, 'ww'); g(cx, 9, 'UU'); const a = cx * 2 + 1, b = y * 2 + 1; return { k: 'U', S: [[['fuoco', a + 1, b + 2]], [['rompi radice', a + 1, b + 2]], [['spingi pietra', a, b, a + 6, b], ['attira pietra', a + 1, 17]], [['attira pietra', a + 5, b + 4], ['attira pietra', a, 18]]] }; },
};
// una strada per la volpe con uno o due ostacoli
const OST = {
  pozza(g, x, r) { const n = 3 + (r() * 2 | 0); for (let i = 0; i < n; i++) { g(x + i, 10, '~'); } const a = x * 2 + n, b = 20; return { n, S: [[['togli fuoco grande', a, b]], [['togli fuoco grande', a - 2, b], ['togli fuoco grande', a + 3, b]], [['pietra', a, 17]], [['radice raggio', x * 2 - 1, 19, x * 2 + n * 2 + 2, 19]]] }; },
  spine(g, x) { for (let y = 1; y < 10; y++) g(x, y, 'x'); return { n: 1, S: [[['fuoco', x * 2, 18]], [['fuoco', x * 2, 18], ['fuoco', x * 2 + 1, 15]], [['togli radice', x * 2, 18]], [['rompi radice', x * 2, 18]]] }; },
  mattoni(g, x) { for (let y = 1; y < 10; y++) g(x, y, 'b'); return { n: 1, S: [[['rompi pietra', x * 2, 18]], [['fuoco', x * 2, 18], ['togli fuoco', x * 2, 18]], [['fuoco', x * 2, 18], ['acqua', x * 2 - 2, 17]]] }; },
  ghiaccio(g, x) { for (let y = 1; y < 10; y++) g(x, y, 'i'); return { n: 1, S: [[['fuoco', x * 2, 18]], [['rompi acqua', x * 2, 18]], [['togli acqua', x * 2, 18]]] }; },
  legno(g, x) { for (let y = 1; y < 10; y++) g(x, y, y > 6 ? 'w' : '#'); return { n: 1, S: [[['fuoco', x * 2, 18]], [['rompi radice', x * 2, 18]]] }; },
};
const vuota = () => Array.from({ length: 12 }, (_, y) => Array.from({ length: 20 }, (_, x) => y < 1 || y > 9 || !x || x > 18 ? '#' : '.'));
const pk = (r, a) => a[r() * a.length | 0], mischia = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function bozza(seme, lv, note) {
  const r = caso(seme * 7919 + 13), M = vuota(), g = (x, y, s) => { for (const c of s) { if (x > 0 && x < 19 && y > 0) M[y][x] = c; x++; } }, st = { id: 'g' + seme, anno: 9, meta: [], peso: 6 }, P = [];
  if (r() < .42) { M[9][1] = '@'; M[9][2] = 'F'; const n = lv < 8 ? 1 : lv < 30 ? 2 : 3, X = n === 1 ? [8 + (r() * 3 | 0)] : n === 2 ? [6 + (r() * 2 | 0), 12 + (r() * 2 | 0)] : [5, 9, 13]; let ult = ''; for (const x of X) { let k; do k = pk(r, Object.keys(OST)); while (k === ult || (n === 3 && k === 'pozza') || (k === 'mattoni' && !note.includes('togli') && !note.includes('acqua'))); ult = k; P.push(OST[k]((...a) => g(...a), x, r).S); } M[9][17] = 'X'; st.meta = ['X']; }
  else { const n = lv < 10 ? 1 : lv < 34 ? 2 : 3, B = mischia(r, [1, 7, 13]), K = mischia(r, Object.keys(PEZZI)); for (let i = 0; i < n; i++) { const q = PEZZI[K[i]](g, B[i], r, lv); st.meta.push(q.k); P.push(q.S); } const lib = n === 3 ? B : B.slice(n); let mx = lib[0] + (n === 3 ? 0 : 2); while (mx < 18 && (M[9][mx] !== '.' || M[8][mx] === '#')) mx++; if (M[9][mx] !== '.') return null; M[9][mx] = '@'; }
  st.mappa = M.map(x => x.join('')).join('\n'); return { st, P: P.map(S => S.filter(L => L.every(q => ok(note, q[0])))) };
}
export function genera(seme, lv, note) {
  for (let k = 0; k < 14; k++) {
    const q = bozza(seme + k * 1009, Math.max(1, lv - (k > 8 ? 20 : 0)), note); if (!q || q.P.some(S => !S.length)) continue; const r = caso(seme + k); let sol = null; const modi = new Set();
    for (let t = 0; t < 9 && !(sol && modi.size > 1); t++) { const L = q.P.flatMap(S => S[t < S.length ? t : r() * S.length | 0]).map(([R, x, y, a = null, b = null]) => [R.split(' '), x + .5, y + .5, a === null ? null : a + .5, b === null ? null : b + .5, 1]); const w = rifai(q.st, L); if (!w.fatta) continue; const v = pulita(q.st, L); modi.add(v.map(x => x[0].join()).sort().join('|')); if (!sol || v.length < sol.length) sol = v; }
    if (sol) return { stanza: { ...q.st, seme, lv }, L: sol, giri: k + 1 };
  }
  const st = { id: 'g' + seme, anno: 9, meta: ['B'], peso: 6, seme, lv, mappa: vuota().map((x, y) => { x = [...x]; if (y === 9) { x[3] = '@'; x[13] = 'B'; } return x.join(''); }).join('\n') }; return { stanza: st, L: [[['fuoco'], 28.5, 17.5, null, null, 1]], giri: 15 };
}
