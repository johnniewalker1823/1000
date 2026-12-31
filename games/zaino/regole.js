// Le regole: chi passa, quanti punti, e come sceglie chi gioca per il telefono. Niente disegno, così si prova a migliaia di partite.
import { COSE, IDS } from './cose.js';
import { OST, TUTTI, VIAGGI } from './ostacoli.js';
export const TAPPE = 5, MANO = 7;
const ha = (x, S) => S.every(q => COSE[x].q.includes(q));
// gli oggetti scelti vanno bene per questo modo? l'ordine giusto, oppure null
export function adatti(v, X) { if (X.length !== v.s.length) return null; if (X.length === 1) return ha(X[0], v.s[0]) ? X : null; const [a, b] = X; return ha(a, v.s[0]) && ha(b, v.s[1]) ? [a, b] : ha(b, v.s[0]) && ha(a, v.s[1]) ? [b, a] : null; }
// che cosa manca, per dirlo a chi ha sbagliato: [oggetto, caratteristica]
export function manca(v, X) { if (X.length !== v.s.length) return null; let m = null; const O = X.length === 1 ? [X] : [X, [X[1], X[0]]]; for (const o of O) { const L = o.flatMap((x, i) => v.s[i].filter(q => !COSE[x].q.includes(q)).map(q => [x, q])); if (!m || L.length < m.length) m = L; } return m[0] || null; }
// una trovata: nessuno degli oggetti è fatto per quell'uso
export const trovata = (v, X) => X.every(x => !COSE[x].u.includes(v.k));
export const base = (v, X) => 1 + (trovata(v, X) ? 1 : 0) + (X.length > 1 ? 1 : 0);
export function modi(o, M) { const L = []; o.vie.forEach((v, i) => { if (v.s.length === 1) { for (const x of M) if (ha(x, v.s[0])) L.push({ v: i, x: [x] }); } else for (const x of M) if (ha(x, v.s[0])) for (const y of M) if (y !== x && ha(y, v.s[1])) L.push({ v: i, x: [x, y] }); }); return L.map(m => ({ ...m, b: base(o.vie[m.v], m.x) })); }
// il meglio che una mano può ancora fare su questi ostacoli
export function resto(O, M, T = OST, memo = new Map()) { if (!O.length) return 0; const k = O.length + M.join(); if (memo.has(k)) return memo.get(k); let m = resto(O.slice(1), M, T, memo); for (const q of modi(T[O[0]], M)) { const w = q.b + resto(O.slice(1), M.filter(x => !q.x.includes(x)), T, memo); if (w > m) m = w; } memo.set(k, m); return m; }
export const passabili = (O, M, T = OST) => { const f = (i, m) => { if (i === O.length) return true; return modi(T[O[i]], m).some(q => q.x.length === 1 && f(i + 1, m.filter(x => !q.x.includes(x)))); }; return f(0, M); };
const mischia = (z, L) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(z() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
export { mischia };
export function nuova({ z, nomi, viste = [], T = OST, ids = TUTTI, g }) {
  g ||= mischia(z, Object.keys(VIAGGI)).sort((a, b) => { const n = k => ids.filter(i => T[i].g === k && !viste.includes(i)).length; return n(b) - n(a); })[0];
  const D = mischia(z, ids.filter(i => T[i].g === g)), O = [...D.filter(i => !viste.includes(i)), ...D.filter(i => viste.includes(i))].slice(0, TAPPE), Q = mischia(z, O);
  let P; for (let t = 0; t < 400; t++) { const L = mischia(z, IDS); P = nomi.map((n, i) => ({ n, m: L.slice(i * MANO, i * MANO + MANO), pt: 0, us: [] })); if (P.every(p => passabili(Q, p.m, T))) break; }
  return { g, O: Q, i: 0, P, sc: [], st: [] };
}
const caso = (z, L) => L[Math.floor(z() * L.length)];
// probabilità che un altro passi nello stesso modo, a guardare che cosa ha in mano: si suppone che scelga fra i suoi modi migliori
const sola = (s, T, i, v) => s.P.reduce((a, p, j) => { if (j === i) return a; const L = modi(T[s.O[s.i]], p.m); if (!L.length) return a; const m = Math.max(...L.map(q => q.b)), B = L.filter(q => q.b === m); return a * (1 - B.filter(q => q.v === v).length / B.length); }, 1);
// come sceglie: facile un modo qualunque che funzioni; medio il più ingegnoso adesso; difficile tiene da parte ciò che serve dopo e guarda in mano agli altri
export function scegli(s, i, lv, z, T = OST) {
  const o = T[s.O[s.i]], M = s.P[i].m, L = modi(o, M); if (!L.length) return null; if (lv === 'facile') return caso(z, L);
  if (lv === 'medio') { const V = L.map(q => q.b - (q.x.length > 1 ? .8 : 0) + z() * .6); return L[V.indexOf(Math.max(...V))]; }
  const dopo = s.O.slice(s.i + 1), noti = dopo.slice(0, s.i < TAPPE - 2 ? -1 : undefined), coperto = dopo.length - noti.length, altri = coperto ? Object.values(T).filter(x => x.g === s.g && !s.O.slice(0, -1).includes(x.id)) : [], memo = new Map();
  const val = q => { const R = M.filter(x => !q.x.includes(x)); return q.b + sola(s, T, i, q.v) + resto(noti, R, T, memo) + (coperto ? .55 * altri.filter(x => modi(x, R).length).length / altri.length * Math.min(1, (R.length - noti.length) / 2) * 2.500 : 0) + z() * .05; };
  const V = L.map(val); return L[V.indexOf(Math.max(...V))];
}
// giudizio secondo le regole: sc[i] = { v, x } oppure null
export function giudica(s, T = OST) {
  const o = T[s.O[s.i]], R = s.sc.map(q => { if (!q) return { ok: 0, pt: 0 }; const v = o.vie[q.v], a = adatti(v, q.x); return a ? { ok: 1, x: a, tr: trovata(v, a) ? 1 : 0, du: a.length > 1 ? 1 : 0, un: 0 } : { ok: 0, pt: 0, no: manca(v, q.x) }; });
  R.forEach((r, i) => { if (r.ok) { r.un = R.some((t, j) => j !== i && t.ok && s.sc[j].v === s.sc[i].v) ? 0 : 1; r.pt = 1 + r.tr + r.du + r.un; } }); return R;
}
export function chiudi(s, R) { s.P.forEach((p, i) => { p.pt += R[i].pt; const q = s.sc[i]; if (q) { p.m = p.m.filter(x => !q.x.includes(x)); p.us.push({ o: s.O[s.i], v: q.v, x: q.x, pt: R[i].pt, t: q.t }); } }); s.i++; s.sc = []; }
