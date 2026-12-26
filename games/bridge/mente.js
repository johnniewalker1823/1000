// Chi gioca le carte. Riceve solo una vista(): la sua mano, il morto, l'asta, le carte uscite. Le altre carte non ci sono: si immaginano.
// facile: buone abitudini, qualche distrazione · medio: abitudini, poi nel finale prova le mani possibili · difficile: prova le mani possibili dall'inizio
import { sm, rg, den, liv, pt, lung, vince, legali, punti, inZona, mescola, mazzo, morto } from './regole.js';
import { situazione, scegli as licita, pesa } from './licita.js';
import { ogni } from './solutore.js';
export { licita };
const comp = g => (g + 2) % 4;
// ---- che cosa si sa
export function sapere(v) {
  const d = v.con.d, m = (d + 2) % 4, noto = new Set(), usc = [[], [], [], []], vuoti = [0, 0, 0, 0].map(() => [false, false, false, false]); const passa = (c, capo) => c.forEach((x, i) => { const g = (capo + i) % 4; noto.add(x); usc[g].push(x); if (i && sm(x) !== sm(c[0])) vuoti[g][sm(c[0])] = true; }); for (const x of v.sto) passa(x.c, x.capo); passa(v.t, v.capo);
  v.H.forEach(l => l?.forEach(c => noto.add(c))); const fuori = mazzo().filter(c => !noto.has(c)), nas = [0, 1, 2, 3].filter(g => !v.H[g]), quante = nas.map(g => v.tot - usc[g].length); return { d, m, usc, vuoti, fuori, nas, quante };
}
// una distribuzione delle carte nascoste che rispetta i vuoti e, il più possibile, quello che l'asta ha promesso
function immagina(v, S, A, r) {
  const { fuori, nas, quante, vuoti, usc } = S, H = v.H.map(l => l ? l.slice() : []), rest = quante.slice(), libere = mescola(fuori.slice(), r);
  // prima le lunghezze promesse
  const bis = []; nas.forEach((g, i) => { for (let s = 0; s < 4; s++) { const n = A[g].l[s][0] - usc[g].filter(c => sm(c) === s).length; if (n > 0 && !vuoti[g][s]) bis.push([g, i, s, n]); } }); mescola(bis, r); for (const [g, i, s, n] of bis) for (let k = 0; k < n && rest[i] > 0; k++) { const j = libere.findIndex(c => sm(c) === s); if (j < 0) break; H[g].push(libere.splice(j, 1)[0]); rest[i]--; }
  // poi le altre, prima quelle che può avere uno solo
  const chi = c => { const o = []; for (let i = 0; i < nas.length; i++) if (!vuoti[nas[i]][sm(c)]) o.push(i); return o; }; const T = libere.map(c => [c, chi(c)]).sort((a, b) => a[1].length - b[1].length); for (const [c, o] of T) { let tot = 0; for (const i of o) tot += rest[i]; if (!tot) { let i = rest.findIndex(x => x > 0); if (i < 0) return null; H[nas[i]].push(c); rest[i]--; H.male = 1; continue; } let q = r() * tot; for (const i of o) { q -= rest[i]; if (q < 0) { H[nas[i]].push(c); rest[i]--; break; } } } return H;
}
function pena(v, S, A, H) { let p = H.male ? 6 : 0; for (const g of S.nas) { const M = H[g].concat(S.usc[g]), o = pt(M), l = lung(M), a = A[g]; if (o < a.p[0] - 2) p += (a.p[0] - 2 - o) * .7; if (o > a.p[1]) p += (o - a.p[1]) * .7; for (let s = 0; s < 4; s++) { if (l[s] < a.l[s][0]) p += (a.l[s][0] - l[s]) * 2.2; if (l[s] > a.l[s][1]) p += (l[s] - a.l[s][1]) * 1.8; } } return p; }
// le licite davvero fatte sarebbero state quelle, con queste carte?
function rilicita(v, S, H) { let p = 0; for (const g of S.nas) { const M = pesa(H[g].concat(S.usc[g])); for (let i = (g - v.maz + 4) % 4; i < v.a.length; i += 4) if (licita(v.a.slice(0, i), v.maz, v.z, M).c !== v.a[i]) p += v.a[i] >= 0 ? 1.6 : 1; } return p; }
export function campioni(v, n, r, cura = 1) { const S = sapere(v), I = situazione(v.a, v.maz, v.z), A = I.ann, L = [], M = S.fuori.length < 3 ? 1 : n * (cura ? 7 : 3); for (let i = 0; i < M; i++) { const H = immagina(v, S, A, r); if (H) L.push([H, pena(v, S, A, H) + r() * .9]); } L.sort((a, b) => a[1] - b[1]); let T = L.slice(0, cura ? n * 3 : n); if (cura) { for (const x of T) x[1] += rilicita(v, S, x[0]) + r() * .6; T.sort((a, b) => a[1] - b[1]); } return mescola(T.slice(0, n).map(x => x[0]), r); }
// ---- l'attacco, prima che il morto scenda
export function attacchi(v) {
  const m = v.H[v.g], at = v.con.at, l = lung(m), I = situazione(v.a, v.maz, v.z), Y = [0, 1, 2, 3].map(s => I.sensi.some(x => (x.g ^ v.g) & 1 && x.c >= 0 && x.l.some(y => y[0] === s && y[1] > 3))), P = [0, 1, 2, 3].map(s => I.sensi.some(x => x.g === comp(v.g) && x.c >= 0 && x.l.some(y => y[0] === s && y[1] > 3))), out = [];
  for (let s = 0; s < 4; s++) { const L = m.filter(c => sm(c) === s).map(rg).sort((a, b) => b - a); if (!L.length) continue; let c = L[L.length - 1], w = 0, t = 'la più bassa'; const n = L.length, h = L[0], seq = n > 1 && h - L[1] === 1 && h > 7, seq3 = seq && n > 2 && L[1] - L[2] <= 2;
    if (n === 1) { c = h; t = 'carta unica: la prossima volta si taglia'; } else if (seq && (at < 4 || seq3)) { c = h; t = 'la più alta di una sequenza'; w += h === 12 ? 9 : 5 + (seq3 ? 3 : 0); } else if (n > 3) { c = L[3]; t = 'la quarta dall’alto'; } else if (n === 2) { c = h; t = 'la più alta di due'; } else if (h < 8) { c = L[0]; t = 'una carta alta di un seme senza onori'; }
    if (at === 4) { w += n * 2.4 + L.filter(x => x > 7).length * .8; if (h === 12 && !seq) w -= .5; if (n < 3) w -= 3; } else if (s === at) { w += n < 3 && h > 9 ? -6 : 1.5; c = L[L.length - 1]; t = 'atout, per togliere tagli al morto'; } else { if (n === 1) w += h > 10 ? -2 : 7; if (n === 2) w += h > 9 && !seq ? -2 : 3; if (h === 12 && !seq) { w -= 8; c = 12; t = 'asso'; } else if (h === 11 && !seq) w -= 2.5; else if (n > 3) w += 1.5; } if (Y[s] && s !== at) w -= at === 4 ? 6 : 4; if (P[s]) { w += 7; if (t === 'la più bassa' || t === 'la quarta dall’alto') t = 'nel seme del compagno'; else t += ', nel seme del compagno'; } out.push({ c: s * 13 + c, w, t }); }
  return out.sort((a, b) => b.w - a.w);
}
// ---- le buone abitudini: una carta ragionevole senza calcoli
export function istinto(v, r, svista = 0) {
  const g = v.tu, m = v.H[g], L = legali(m, v.t); if (L.length === 1) return L[0]; if (svista && r() < svista) return L[Math.floor(r() * L.length)]; if (!v.sto.length && !v.t.length && !v.H.some((x, i) => x && i !== v.g)) return attacchi(v)[0].c;
  const S = sapere(v), at = v.con.at, dich = !((v.g ^ S.d) & 1), co = v.H[comp(g)], fu = S.fuori, usc = new Set(); v.sto.forEach(x => x.c.forEach(c => usc.add(c))); v.t.forEach(c => usc.add(c)); const altri = c => { for (let x = c + 1; sm(x) === sm(c) && x < 52; x++) if (!usc.has(x) && !m.includes(x)) return false; return true; }, sopra = (c, l) => l.filter(x => sm(x) === sm(c) && x > c).length, min = l => l.reduce((a, c) => rg(c) < rg(a) ? c : a), max = l => l.reduce((a, c) => rg(c) > rg(a) ? c : a), l = lung(m);
  const butta = q => { let b = q[0], bp = 1e9; for (const c of q) { const s = sm(c), p = rg(c) * 1.2 + (s === at ? 20 : 0) + (altri(c) ? 14 : 0) - l[s] * 1.3 + (l[s] === 2 && m.some(x => sm(x) === s && rg(x) === 11) ? 6 : 0); if (p < bp) { bp = p; b = c; } } return b; };
  if (v.t.length) {
    const w = vince(v.t, at), pos = v.t.length, vc = v.t[w], ls = sm(v.t[0]), mio = pos > 1 && w === pos - 2, batte = c => sm(c) === sm(vc) ? c > vc : sm(c) === at, V = L.filter(batte), segue = sm(L[0]) === ls, av = v.H[(g + 1) % 4], ult = pos === 3, seguente = c => ult || (av ? !av.some(x => sm(x) === ls ? sm(c) === ls && x > c : sm(x) === at && !av.some(y => sm(y) === ls) && !(sm(c) === at && c > x)) : !fu.some(x => sm(x) === sm(c) && x > c));
    if (mio && (ult || seguente(vc) || rg(vc) > 9 && !segue)) return segue ? min(L) : butta(L); if (!V.length) return segue ? min(L) : butta(L);
    if (!segue) { if (mio) return butta(L); return min(V); } if (ult) return min(V);
    if (pos === 1) { const cop = V.filter(seguente); if (rg(vc) > 7 && cop.length && rg(vc) >= 8) return min(cop); const asso = V.filter(c => altri(c)); if (dich && co && asso.length && !co.some(x => sm(x) === ls && x > vc)) return min(asso); return min(L); }
    const cop = V.filter(seguente); if (cop.length) return min(cop); const a = max(V); let c = a; for (const x of V.slice().sort((p, q) => q - p)) if (x < c && !fu.some(y => sm(y) === sm(x) && y > x && y < a) && !(av || []).some(y => sm(y) === sm(x) && y > x && y < a)) c = x; if (co && dich && rg(a) < 12 && sopra(a, fu) > 0 && w === 0 && v.t[0] > 0) return c; return c;
  }
  // si apre una presa
  if (dich) {
    const at_ = at < 4 ? fu.filter(c => sm(c) === at).length : 0, mie = at < 4 ? l[at] + co.filter(c => sm(c) === at).length : 0; if (at_ && mie) { const T = L.filter(c => sm(c) === at); if (T.length) { const t = T.filter(altri); if (t.length) return max(t); const tc = co.filter(c => sm(c) === at); if (tc.length && rg(max(tc)) > rg(max(T))) return min(T); if (mie > at_ + 2) return max(T); } }
    let b = L[0], bp = -1e9; for (const c of L) { const s = sm(c), cs = co.filter(x => sm(x) === s), tot = l[s] + cs.length, ff = fu.filter(x => sm(x) === s), cap = cs.length ? max(cs) : -1; let p = 0; if (altri(c) && (cap < 0 || !cs.some(x => x > c))) p = 10 - (l[s] - cs.length) * .4 + (l[s] <= cs.length ? 1.5 : 0) - (at_ ? 3 : 0); else if (cap >= 0 && !ff.some(x => x > cap)) p = 8 + (l[s] <= cs.length ? 1 : 0) - rg(c) * .2; else if (cap >= 0 && rg(cap) > 8 && ff.some(x => x > cap)) p = 5 + tot * .3 - rg(c) * .25; else p = tot * .6 - rg(c) * .15; if (s === at) p -= 4; p += Math.max(0, tot - ff.length) * .25; if (p > bp) { bp = p; b = c; } } return b;
  }
  const dop = (g + 1) % 4 === S.m, mor = v.H[S.m] || []; let b = L[0], bp = -1e9; const gi = [0, 0, 0, 0]; v.sto.forEach(x => { if (!((x.capo ^ g) & 1)) gi[sm(x.c[0])] += x.capo === comp(g) ? 2 : 1; });
  for (const c of L) { const s = sm(c), ms = mor.filter(x => sm(x) === s); let p = gi[s] * 2.2; if (altri(c)) p += at === 4 ? 6 : 5; else { const h = ms.length ? rg(max(ms)) : -1; p += dop ? (h > 8 && h < 12 ? 2 : h < 6 ? -1 : 0) : h < 8 ? 3 : -1; p -= rg(c) > 8 && !(m.includes(c - 1) && sm(c - 1) === s) ? 2.5 : 0; p += m.includes(c - 1) && sm(c - 1) === s && rg(c) > 8 && !m.includes(c + 1) ? 2.5 : 0; p -= rg(c) * .12; } if (s === at) p -= 2; if (at < 4 && !ms.length && mor.some(x => sm(x) === at) && s !== at) p -= 4; if (at === 4) p += l[s] * .5; if (p > bp) { bp = p; b = c; } } return b;
}
// ---- provare le mani possibili
const GR = (L, fuoriMie) => { const o = []; for (const c of L.slice().sort((a, b) => b - a)) { const p = o[o.length - 1]; if (p && sm(p[0]) === sm(c)) { let u = true; for (let x = c + 1; x < p[p.length - 1]; x++) if (fuoriMie.has(x)) { u = false; break; } if (u) { p.push(c); continue; } } o.push([c]); } return o; };
export function carta(v, lv, r, o = {}) {
  const g = v.tu, m = v.H[g], L = legali(m, v.t), n = m.length, abit = istinto(v, r, lv === 0 ? .08 : 0); if (L.length === 1) return { c: L[0], V: [] }; if (lv === 0 && !(n < 5 && r() < .5)) return { c: abit, V: [] }; if (lv === 1 && n > 8) return { c: abit, V: [] };
  const t0 = Date.now(), primo = !v.sto.length && !v.t.length && v.H.filter(Boolean).length === 1, ms = o.ms ?? (lv === 2 ? n > 10 ? 1500 : 900 : 450), K = o.n ?? (lv === 0 ? 4 : lv === 1 ? 10 : n > 11 ? 14 : n > 9 ? 22 : 40);
  const S = sapere(v), vive = new Set(S.fuori), par = v.H[comp(g)]; v.H.forEach((l, i) => { if (l && i !== g) l.forEach(c => vive.add(c)); }); v.t.forEach(c => vive.add(c)); void par; let G = GR(L, vive); if (G.length === 1) return { c: scelta(v, G[0], abit), V: [] };
  let prova; if (primo) { const A = attacchi(v); prova = A.slice(0, 5).map(x => x.c); G = prova.map(c => [c]); } const tot = new Map(G.map(q => [q[0], { u: 0, p: 0, n: 0, f: 0 }])), d = v.con.d, dic = !((v.g ^ d) & 1), segno = !((g ^ d) & 1), serve = 6 + liv(v.con.b), z = inZona(v.z, d), gia = v.pr[d & 1];
  const C = campioni(v, K, r, lv > 1 || o.cura ? 1 : 0); let fatte = 0, medio = null; for (const H of C) { if (fatte > (n > 10 ? 1 : 3) && Date.now() - t0 > ms) break; const R = ogni(H, v.con.at, g, v.t, v.capo, { solo: prova || G.map(q => q[0]), tetto: o.tetto ?? 900000, g0: medio === null ? -1 : medio }); if (!R) continue; fatte++; let mg = -1; for (const [c, q] of R) { const x = tot.get(c); if (!x) continue; mg = Math.max(mg, q); const pd = gia + (segno ? q : n - q + 0), fat = pd >= serve; x.u += (fat ? 1 : 0) * (segno ? 1 : -1) + (segno ? 1 : -1) * pd * (v.con.x ? .12 : .045); x.p += q; x.n++; x.f += fat ? 1 : 0; } medio = !(g & 1) ? mg : n - mg; void punti; void z; void dic; }
  if (!fatte) return { c: abit, V: [] }; const V = G.map(q => ({ q, ...tot.get(q[0]) })).filter(x => x.n).map(x => ({ q: x.q, u: x.u / x.n, p: x.p / x.n, f: x.f / x.n })); if (primo) { const A = attacchi(v); V.forEach(x => { x.u += (A.find(a => a.c === x.q[0]).w - A[0].w) * .012; }); } V.forEach(x => { if (x.q.includes(abit)) x.u += .03; }); V.sort((a, b) => b.u - a.u); return { c: scelta(v, V[0].q, abit), V, n: fatte, abit };
}
// fra carte uguali: dalla sequenza si apre con la più alta, si risponde con la più bassa
function scelta(v, q, abit) { if (q.includes(abit) && v.t.length) return abit; const dif = (v.g ^ v.con.d) & 1; if (!v.t.length && q.length > 1 && rg(q[0]) > 7) return q[0]; return q.length > 1 && !dif && v.t.length === 0 ? q[0] : q[q.length - 1]; }
// una decisione qualunque
export function decidi(v, lv, r, o) { if (v.fase === 'asta') { const q = licita(v.a, v.maz, v.z, v.H[v.g]); return { c: q.c, q: { t: q.t } }; } return carta(v, lv, r, o); }
void den; void morto;
