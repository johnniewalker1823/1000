// Due sponde: tre strade fra due castelli. Ogni moneta va nelle mura o nell'assalto. Gli ordini sono segreti e partono insieme; dopo, niente caso.
export const VITA = 12, FINE = 12, LUNGA = 10;
export const TRUPPE = { picche: { n: 'Picchieri', c: 2, h: 6, v: .26, a: .5, colpo: 1, d: 'Fermano i cavalieri. Lenti: le torri li prendono di mira a lungo. Al castello fanno 1.' }, cav: { n: 'Cavalieri', c: 3, h: 6, v: .62, a: .7, colpo: 2, d: 'Veloci: passano sotto le torri quasi illesi e travolgono gli arieti. Al castello fanno 2.' }, ariete: { n: 'Ariete', c: 4, h: 12, v: .22, a: .22, colpo: 3, d: 'Regge le frecce e al castello o alle mura fa 3. Da solo contro i soldati si difende male.' } };
export const OPERE = { mura: { n: 'Mura', c: 2, d: 'Prendono i prossimi 3 colpi su questa strada, al posto del castello.' }, torre: { n: 'Torre', c: 3, d: 'Tira a chi si avvicina su questa strada, ogni volta. Resta finché non cade.' }, mulino: { n: 'Mulino', c: 3, d: 'Una moneta in più a ogni turno. Sta fuori dalle mura: chi arriva lo brucia per primo.' } };
export const COSTO = k => (TRUPPE[k] || OPERE[k]).c, MAXV = { mura: 9, torre: 2, mulino: 1 };
const FOR = { picche: { cav: 2.4, ariete: 1.15 }, cav: { ariete: 2.4, picche: .7 }, ariete: { picche: .8 } };
export const lato = () => ({ vita: VITA, mon: 7, s: [0, 1, 2].map(() => ({ mura: 3, torre: 0, mulino: 0 })) });
export const nuova = () => ({ t: 1, L: [lato(), lato()] });
export const entrata = l => 5 + l.s.reduce((a, s) => a + s.mulino, 0);
export const puo = (l, k, i, ord) => l.mon - ord.reduce((a, [q]) => a + COSTO(q), 0) >= COSTO(k) && (!OPERE[k] || (k === 'mura' ? l.s[i].mura + ord.filter(o => o[0] === k && o[1] === i).length * 3 <= MAXV.mura - 3 : l.s[i][k] + ord.filter(o => o[0] === k && o[1] === i).length < MAXV[k]));
// una strada: a = truppe di sotto (lato 0), b = truppe di sopra. Ritorna chi arriva; film riceve le posizioni a ogni passo
export function strada(A, B, tA, tB, film) {
  const U = []; let id = 0; const ord = { ariete: 0, picche: 1, cav: 2 }; for (const [T, s] of [[A, 0], [B, 1]]) [...T].sort((a, b) => ord[b] - ord[a]).forEach((k, i) => { U.push({ id: id++, k, s, h: TRUPPE[k].h, x: s ? LUNGA - 1.2 + i * .45 : 1.2 - i * .45, y: i % 2 ? .5 : -.5 }); });
  const arr = [[], []]; for (let p = 0; p < 160; p++) { const V = U.filter(u => u.h > 0 && !u.fuori); if (!V.length) break; const D = new Map(), da = (u, d) => D.set(u, (D.get(u) || 0) + d), ev = [];
    for (const u of V) { let m = null, bd = 1.05; for (const z of V) if (z.s !== u.s) { const d = Math.abs(z.x - u.x); if (d < bd) { bd = d; m = z; } } u.fa = m ? 1 : 0; if (m) da(m, TRUPPE[u.k].a * (FOR[u.k]?.[m.k] || 1)); }
    for (const s of [0, 1]) { const n = s ? tB : tA; if (!n) continue; let m = null, bd = 4.4; for (const z of V) if (z.s !== s) { const d = s ? LUNGA - z.x : z.x; if (d < bd) { bd = d; m = z; } } if (m) { da(m, .62 * n); if (p % 4 === 0) ev.push([s, m.id]); } }
    for (const [u, d] of D) u.h -= d; for (const u of V) if (u.h > 0 && !u.fa) { u.x += (u.s ? -1 : 1) * TRUPPE[u.k].v; if (u.s ? u.x <= .2 : u.x >= LUNGA - .2) { u.fuori = p + 1; arr[u.s].push(u.k); } } film?.push([U.map(u => [u.x, u.h, u.fa, u.fuori || 0]), ev]); }
  if (film) film.U = U.map(u => ({ id: u.id, k: u.k, s: u.s, y: u.y, m: TRUPPE[u.k].h })); return arr;
}
// chi arriva colpisce, in ordine: mulino, mura, torri (se mancano le mura), castello
export function botta(l, i, k, dice) { let c = TRUPPE[k].colpo; const s = l.s[i]; if (s.mulino) { s.mulino = 0; c--; dice?.('mulino', 1); } if (c > 0 && s.mura) { const d = Math.min(c, s.mura); s.mura -= d; c -= d; dice?.('mura', d); } if (c > 0 && s.torre) { s.torre--; c -= 2; dice?.('torre', 1); } if (c > 0) { const d = Math.min(c, l.vita); l.vita -= d; dice?.('vita', d); } }
const clona = S => ({ t: S.t, L: S.L.map(l => ({ vita: l.vita, mon: l.mon, s: l.s.map(x => ({ ...x })) })) });
const memo = new Map(), svelta = (A, B, a, b) => { const k = [...A].sort().join() + '|' + [...B].sort().join() + '|' + a + b; let r = memo.get(k); if (!r) { if (memo.size > 20000) memo.clear(); memo.set(k, r = strada(A, B, a, b)); } return r; };
export function turno(S0, O, film) {
  const S = clona(S0); O.forEach((o, s) => { for (const [k, i] of o) { S.L[s].mon -= COSTO(k); if (OPERE[k]) S.L[s].s[i][k] += k === 'mura' ? 3 : 1; } }); const dopo = film && clona(S);
  for (let i = 0; i < 3; i++) { const T = [0, 1].map(s => O[s].filter(o => TRUPPE[o[0]] && o[1] === i).map(o => o[0])); let f = null, A; if (film) { f = []; A = strada(T[0], T[1], S.L[0].s[i].torre, S.L[1].s[i].torre, f); f.arr = A; film.push(f); } else A = T[0].length + T[1].length ? svelta(T[0], T[1], S.L[0].s[i].torre, S.L[1].s[i].torre) : [[], []]; for (const s of [0, 1]) for (const k of A[s]) botta(S.L[1 - s], i, k); }
  S.t++; for (const l of S.L) l.mon += entrata(l); if (film) film.dopo = dopo; return S;
}
export const esito = S => { const [a, b] = S.L.map(l => l.vita); return a <= 0 && b <= 0 ? 'pari' : b <= 0 ? 'vinto' : a <= 0 ? 'perso' : S.t > FINE ? a > b ? 'vinto' : a < b ? 'perso' : 'pari' : null; };
// ---- l'avversario
export const PESI = { vita: 5, mura: .85, torre: 5.2, mul: .95, mon: .8 };
export function vale(S, s, P = PESI) { const e = esito(S); if (e === 'vinto' || e === 'perso') return (e === 'vinto') === (s === 0) ? 200 : -200; const r = Math.min(9, FINE - S.t + 1), f = l => l.vita * P.vita + (l.vita < 5 ? (l.vita - 5) * 2.5 : 0) + l.s.reduce((a, x) => a + Math.min(x.mura, 6) * P.mura + Math.max(0, x.mura - 6) * .3 + x.torre * P.torre * Math.min(1, r / 5) + x.mulino * P.mul * r, 0) + l.mon * P.mon * Math.min(1, r / 2); return f(S.L[s]) - f(S.L[1 - s]); }
const TUTTE = [...Object.keys(TRUPPE), ...Object.keys(OPERE)];
export function piano(l, r, stile = r()) { const o = [], bias = TUTTE.map(k => r() ** 2 * (TRUPPE[k] ? stile * 2 : (1 - stile) * 2) + .03), foc = r() < .55 ? Math.floor(r() * 3) : -1; for (let g = 0; g < 14; g++) { const C = []; TUTTE.forEach((k, j) => { for (let i = 0; i < 3; i++) if (puo(l, k, i, o)) C.push([k, i, bias[j] * (foc === i ? 5 : 1)]); }); if (!C.length || r() < .07) break; let t = r() * C.reduce((a, c) => a + c[2], 0); const c = C.find(c => (t -= c[2]) <= 0) || C[0]; o.push([c[0], c[1]]); } return o; }
// equilibrio approssimato fra piani scelti: tabella di quanto valgono l'uno contro l'altro, poi si aggiustano le probabilità finché nessuno ha più da ridire
export function equilibrio(S, r, N = 34, giri = 500) {
  let P = [0, 1].map(s => [[], ...Array.from({ length: N }, () => piano(S.L[s], r))]); const tab = () => P[0].map(a => P[1].map(b => vale(turno(S, [a, b]), 0))); const risolvi = M => { const n = M.length, m = M[0].length, R = [new Float64Array(n), new Float64Array(m)], Q = [new Float64Array(n), new Float64Array(m)], mix = q => { let t = 0; for (const x of q) t += Math.max(0, x); return Array.from(q, x => t ? Math.max(0, x) / t : 1 / q.length); }; for (let g = 0; g < giri; g++) { const a = mix(R[0]), b = mix(R[1]), ua = M.map(z => z.reduce((t, v, j) => t + v * b[j], 0)), ub = b.map((_, j) => -a.reduce((t, x, i) => t + x * M[i][j], 0)), va = ua.reduce((t, v, i) => t + v * a[i], 0), vb = ub.reduce((t, v, i) => t + v * b[i], 0); ua.forEach((v, i) => { R[0][i] = Math.max(0, R[0][i] + v - va); Q[0][i] += a[i] * g; }); ub.forEach((v, i) => { R[1][i] = Math.max(0, R[1][i] + v - vb); Q[1][i] += b[i] * g; }); } return Q.map(mix); };
  let q = risolvi(tab()); const S2 = [0, 1].map(s => { const T = P[s].map((p, i) => [p, q[s][i]]).sort((a, b) => b[1] - a[1]).slice(0, 9).map(x => x[0]); return [...T, ...T.flatMap(p => Array.from({ length: 3 }, () => muta(p, S.L[s], r)))]; }); P = S2; q = risolvi(tab()); return [P, q];
}
function muta(p, l, r) { const o = p.filter(() => r() > .3); for (let g = 0; g < 9; g++) { const C = []; for (const k of TUTTE) for (let i = 0; i < 3; i++) if (puo(l, k, i, o)) C.push([k, i]); if (!C.length || r() < .12) break; o.push(C[Math.floor(r() * C.length)]); } return o; }
const pesca = (P, q, r) => { let t = r(); for (let i = 0; i < P.length; i++) if ((t -= q[i]) <= 0) return P[i]; return P[0]; };
// grado 0: risponde a quello che ha visto il turno prima. 1: ragiona su poche possibilità. 2: equilibrio, e piega verso le tue abitudini
export function pensa(S, s, r, grado, stor = []) {
  if (grado === 0) { const u = stor.at(-1) || [], io = Array.from({ length: 14 }, () => piano(S.L[s], r)); const val = p => vale(turno(S, s ? [u.filter(o => TRUPPE[o[0]]), p] : [p, u.filter(o => TRUPPE[o[0]])]), s) + r() * 6; return io.map(p => [p, val(p)]).sort((a, b) => b[1] - a[1])[0][0]; }
  const [P, q] = equilibrio(S, r, grado === 1 ? 14 : 36, grado === 1 ? 160 : 500); if (grado === 2 && stor.length > 2) { const af = [0, 1, 2].map(i => stor.slice(-5).flat().filter(o => o[1] === i && TRUPPE[o[0]]).length + 1), tot = af.reduce((a, b) => a + b); const w = P[1 - s].map((p, i) => q[1 - s][i] * (.6 + 1.2 * p.filter(o => TRUPPE[o[0]]).reduce((a, o) => a + af[o[1]] / tot, 0) / Math.max(1, p.filter(o => TRUPPE[o[0]]).length))), W = w.reduce((a, b) => a + b); const u = P[s].map((p, i) => q[s][i] < .015 ? -1e9 : P[1 - s].reduce((t, z, j) => t + w[j] / W * vale(turno(S, s ? [z, p] : [p, z]), s), 0)), mx = Math.max(...u), e = u.map(v => Math.exp((v - mx) / 2.5)), Z = e.reduce((a, b) => a + b); return pesca(P[s], e.map(x => x / Z), r); }
  return pesca(P[s], q[s], r);
}
