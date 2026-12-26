// Chi gioca contro: divide la mano in poche giocate, immagina come possono stare le carte che non vede e prova le mosse fino in fondo.
import { NR, ASSO, DUE, mk, tot, togli, corpi, alato, batte, forte, peso } from './regole.js';
// quanto «pesa» una giocata: 1 = un turno intero da trovare, 0 = quando esce riprende la mano da sola, sotto zero = toglie la mano agli altri
const S1 = [1, .99, .97, .95, .92, .89, .86, .82, .77, .7, .57, .36, .12, .04, 0], C2 = [1, .98, .95, .92, .88, .84, .79, .73, .65, .54, .38, .16, 0], T3 = [.96, .92, .87, .81, .74, .67, .6, .52, .43, .33, .21, .07, 0];
export function pesa(t, k, n) { switch (t) { case 's': return S1[k]; case 'c': return C2[k]; case 't': case 't1': case 't2': return T3[k]; case 'sc': return Math.max(0, .9 - (k + n - 5) * .115 - (n - 5) * .05); case 'sp': return Math.max(0, .75 - (k + n - 3) * .075 - (n - 3) * .06); case 'ae': case 'a1': case 'a2': return Math.max(0, .5 - (k + n - 2) * .05 - (n - 2) * .1); case 'b': return -.55 - k * .01; case 'r': return -.65; default: return .3; } }
const SEQ = []; for (const [t, b, min, max] of [['ae', 3, 2, 6], ['sp', 2, 3, 10], ['sc', 1, 5, 12]]) for (let n = max; n >= min; n--) for (let k = 0; k + n - 1 <= ASSO; k++) SEQ.push([t, b, k, n, pesa(t, k, n)]);
const DIM = 1 << 17, KM = new Float64Array(DIM).fill(-1), VM = new Array(DIM), giri = [0, 1, 2, 3].map(() => new Int8Array(13));
// il modo migliore di dividere la mano: { c: peso totale, g: giocate }
export function piano(c) {
  let key = 0; for (let i = 0; i < NR; i++) key = key * 5 + c[i]; const po = (Math.imul(key % 4294967291 | 0, 0x9E3779B1) ^ Math.imul(key / 65536 | 0, 0x85EBCA6B)) >>> 15; let v; if (KM[po] === key) return VM[po]; const r = c.slice();
  for (let i = ASSO; i >= 0; i--) for (let b = 1; b < 4; b++) giri[b][i] = r[i] >= b && r[i] < 4 ? giri[b][i + 1] + 1 : 0; const P = []; if (giri[1].some(x => x > 1)) for (const x of SEQ) if (giri[x[1]][x[2]] >= x[3]) P.push(x); const scelte = []; let best = { c: 1e9 };
  const foglia = pc => { let q = pc; const s = [], p = []; let T = 0; for (let i = 0; i < 13; i++) { const x = r[i]; if (x === 1) { s.push(i); q += S1[i]; } else if (x === 2) { p.push(i); q += C2[i]; } else if (x === 3) { T++; q += T3[i]; } else if (x === 4) q += -.55 - i * .01; }
    if (r[13] && r[14]) q += -.65; else if (r[13]) { s.push(13); q += .04; } else if (r[14]) s.push(14); let is = 0, ip = 0; const al = [];
    for (const x of scelte) if (x[0] === 'ae') { const n = x[3]; let a = 0, b = 0, na = 0, pp = 0; while (na < n && is + na < s.length && S1[s[is + na]] > .3) a += S1[s[is + na++]]; if ((n - na) % 2 === 0) { while (na + pp * 2 < n && ip + pp < p.length) a += C2[p[ip + pp++]]; } if (na + pp * 2 < n) a = 0; let nb = 0; while (nb < n && ip + nb < p.length && C2[p[ip + nb]] > .1) b += C2[p[ip + nb++]]; if (nb < n) b = 0; if (a && a >= b) { al.push([1, [...s.slice(is, is + na), ...p.slice(ip, ip + pp).flatMap(y => [y, y])]]); is += na; ip += pp; q -= a; } else if (b) { al.push([2, p.slice(ip, ip + n).flatMap(y => [y, y])]); ip += n; q -= b; } else al.push(null); }
    const at = []; for (let j = 0; j < T; j++) { const a = is < s.length ? S1[s[is]] : 0, b = ip < p.length ? C2[p[ip]] : 0; if (a >= b && a > .3) { at.push([s[is++]]); q -= a; } else if (b > .3) { at.push([p[ip], p[ip]]); ip++; q -= b; } else at.push(null); }
    if (q < best.c - 1e-9) best = { c: q, sc: scelte.slice(), al, at, s: s.slice(is), p: p.slice(ip), r: r.slice() }; };
  const va = (i, pc) => { foglia(pc); for (; i < P.length; i++) { const [, b, k, n, w] = P[i]; let ok = true; for (let j = k; j < k + n; j++) if (r[j] < b) { ok = false; break; } if (!ok) continue; for (let j = k; j < k + n; j++) r[j] -= b; scelte.push(P[i]); va(i, pc + w); scelte.pop(); for (let j = k; j < k + n; j++) r[j] += b; } }; va(0, 0);
  const g = []; let ia = 0; for (const [t, , k, n] of best.sc) { if (t !== 'ae') g.push(mk(t, k, n)); else { const a = best.al[ia++]; g.push(a ? mk('a' + a[0], k, n, a[1]) : mk('ae', k, n)); } }
  let j = 0; for (let i = 0; i < 13; i++) if (best.r[i] === 3) { const a = best.at[j++]; g.push(a ? mk('t' + a.length, i, 1, a) : mk('t', i)); } else if (best.r[i] === 4) g.push(mk('b', i)); if (best.r[13] && best.r[14]) g.push(mk('r', 13)); for (const x of best.s) g.push(mk('s', x)); for (const x of best.p) g.push(mk('c', x));
  v = { c: g.length ? best.c : 0, g }; KM[po] = key; VM[po] = v; return v;
}
// attacca al corpo le carte che costano di più a tenerle
export function vesti(c, m) {
  if (!alato(m)) return m; const n = m.t[0] === 'q' ? 2 : m.n, r = c.slice(), b = m.t[0] === 'q' ? 4 : 3; for (let i = 0; i < m.n; i++) r[m.k + i] -= b; const corpo = i => i >= m.k && i < m.k + m.n;
  if (m.t.endsWith('2')) { const G = piano(r).g, P = G.filter(x => x.t === 'c' && !corpo(x.k)).map(x => x.k); for (let i = 0; i <= DUE && P.length < n; i++) if (r[i] >= 2 && !corpo(i) && !P.includes(i)) P.push(i); return P.length < n ? null : mk(m.t, m.k, m.n, P.slice(0, n).flatMap(x => [x, x])); }
  const w = [], G = piano(r).g, mx = m.t === 'q1' ? 1 : 2; const S = G.filter(x => x.t === 's' && !corpo(x.k)).map(x => x.k).sort((a, z) => a - z); for (const x of S) if (w.length < n && !(x === 14 && w.includes(13))) w.push(x); for (let i = 0; i < NR && w.length < n; i++) { if (corpo(i) || (i === 14 && w.includes(13))) continue; const gia = w.filter(x => x === i).length; for (let j = gia; j < Math.min(mx, r[i]) && w.length < n; j++) w.push(i); } return w.length < n ? null : mk(m.t, m.k, m.n, w.sort((a, z) => a - z));
}
const vestite = (c, u) => { const L = []; for (const m of corpi(c, u)) { const x = vesti(c, m); if (x) L.push(x); } return L; };
// --- istinto: una regola svelta, usata anche per provare le partite fino in fondo
// st: { c: [conteggi], q: [quante], tu, ult: { m, g } | null, passi, pad, bombe, gio }
const nem = (st, a, b) => (a === st.pad) !== (b === st.pad);
function apre(st, g) {
  const c = st.c[g], P = piano(c), G = P.g; if (G.length === 1) return G[0]; const f = (g + 1) % 3, h = (g + 2) % 3, mn = Math.min(nem(st, g, f) ? st.q[f] : 99, nem(st, g, h) ? st.q[h] : 99), am = g === st.pad ? -1 : nem(st, g, f) ? h : f;
  const deb = G.filter(x => pesa(x.t, x.k, x.n) > .08), sic = G.filter(x => pesa(x.t, x.k, x.n) <= .08); if (deb.length <= 1 && sic.length) return sic.sort((a, b) => forte(a) - forte(b) || peso(b) - peso(a))[0];
  if (am >= 0 && st.q[am] === 1 && mn > 1) { let r = 0; while (!c[r]) r++; return mk('s', r); }
  if (am >= 0 && st.q[am] === 2 && mn > 2) { const p = G.find(x => x.t === 'c' && x.k < 8); if (p) return p; }
  let best, bv = 1e9; for (const x of G) { let v = x.k * 1 - peso(x) * .9 + (forte(x) ? 30 : 0); if (x.t === 's' || x.t === 'c') v += 2; const p = peso(x); if (p === mn && p <= 2) v += 25 - x.k * 2; else if (p === mn) v += 6; if (x.t !== 's' && x.t !== 'c' && x.k > 9) v += 4; if (v < bv) { bv = v; best = x; } }
  if (mn === 1 && best.t === 's') { let r = 14; while (!c[r]) r--; const d = G.find(x => x.t === 'c'); return d || mk('s', r); } return best;
}
function segue(st, g) {
  const c = st.c[g], u = st.ult, L = vestite(c, u.m); if (!L.length) return null; const n = st.q[g], base = piano(c).c, amico = !nem(st, g, u.g), dopo = (g + 1) % 3, neMin = g === st.pad ? Math.min(st.q[dopo], st.q[(g + 2) % 3]) : st.q[st.pad], qu = st.q[u.g];
  let best = null, bv = 1e9, bo = null, bb = 1e9; for (const m of L) { if (peso(m) === n) return m; const a = piano(togli(c, m)), v = a.c + (a.g.length === 1 ? -.35 : 0); if (forte(m)) { if (v < bb) { bb = v; bo = m; } } else if (v < bv - 1e-9) { bv = v; best = m; } }
  if (amico) { if (best && bv < .25) return best; if (qu <= 2) return null; if (best && dopo === st.pad && u.m.t === 's' && u.m.k < 7 && best.k < 12 && bv - base < -.2) return best; return best && best.k < 8 && bv - base < -.7 && peso(best) < 5 ? best : null; }
  if (best) { const d = bv - base, al = pesa(u.m.t, u.m.k, u.m.n), so = neMin <= 2 || qu <= 2 ? 1.6 : neMin <= 5 ? .35 : al < .5 ? .02 : -.1; if (d <= so || bv < .4) return best; }
  if (bo) { if (bb < 1.05 || neMin <= 3 || (qu <= 6 && bb < 2.2)) return bo; } if (best && neMin <= 3) return best; return null;
}
export const istinto = (st, g = st.tu) => st.ult ? segue(st, g) : apre(st, g);
export function fai(st, m) { const g = st.tu; if (!m) { if (++st.passi === 2) { st.tu = st.ult.g; st.ult = null; st.passi = 0; } else st.tu = (g + 1) % 3; return -1; } st.c[g] = togli(st.c[g], m); st.q[g] -= peso(m); st.gio[g]++; st.ult = { m, g }; st.passi = 0; if (forte(m)) st.bombe++; if (!st.q[g]) return g; st.tu = (g + 1) % 3; return -1; }
const copia = st => ({ ...st, c: st.c.slice(), q: st.q.slice(), gio: st.gio.slice() });
// partita finita da v: guadagno del padrone, con i raddoppi
function finoInFondo(st, v, r, rum) {
  let i = 0; while (v < 0 && i++ < 200) { let m = istinto(st); if (rum && st.ult && r() < rum) { if (m && !forte(m)) m = null; else if (!m) { const L = corpi(st.c[st.tu], st.ult.m).filter(x => !alato(x) && !forte(x)); if (L.length && nem(st, st.tu, st.ult.g)) m = L[0]; } } v = fai(st, m); }
  if (v < 0) return 0; const pr = v === st.pad ? st.gio.every((n, g) => g === st.pad || !n) : st.gio[st.pad] === 1; return (v === st.pad ? 1 : -1) * 2 ** Math.min(5, st.bombe + (pr ? 1 : 0));
}
// un modo possibile di stare delle carte nascoste, scelto fra più tentativi: chi ha passato su una giocata bassa probabilmente non poteva batterla
export function mondo(v, r, prove = 3) {
  const altri = [(v.g + 1) % 3, (v.g + 2) % 3], P = []; for (let i = 0; i < NR; i++) for (let j = v.note[i]; j < v.nas[i]; j++) P.push(i); let best, bv = 1e9;
  for (let t = 0; t < prove; t++) { for (let i = P.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; } const c = []; c[v.g] = v.mie; const nn = tot(v.note), a = altri[0], qa = v.q[a] - (a === v.pad ? nn : 0), M = new Array(NR).fill(0), N = new Array(NR).fill(0); P.forEach((x, i) => (i < qa ? M : N)[x]++); if (a === v.pad) v.note.forEach((x, i) => M[i] += x); else if (altri[1] === v.pad) v.note.forEach((x, i) => N[i] += x); c[a] = M; c[altri[1]] = N; const e = prove > 1 ? strano(v, c) : 0; if (e < bv) { bv = e; best = c; if (!e) break; } }
  return best;
}
function strano(v, c) { let e = 0; if (!v.dedotti) { const D = []; let u = null, chi = -1, p = 0; const dopo = [[], [], []]; for (const [g, L] of v.log) { if (L) { u = L; chi = g; p = 0; for (let i = 0; i < 3; i++) if (i === g) D.forEach(d => { if (d.g === g) L.forEach(x => d.poi[x]++); }); } else { if (u && (u.length === 1 || (u.length === 2 && u[0] === u[1])) && ((g === v.pad) !== (chi === v.pad)) && g !== v.g) D.push({ g, n: u.length, k: u[0], poi: new Array(NR).fill(0) }); if (++p === 2) u = null; } } v.dedotti = D.slice(-7); }
  for (const d of v.dedotti) { const h = c[d.g], n = d.n; for (let k = d.k + 1; k <= (n === 1 ? 11 : 10); k++) if (h[k] + d.poi[k] === n) { e += k < 9 ? 1 : .5; break; } } return e; }
export const LIV = [{ err: .22 }, { n: 14, cand: 5, prove: 1, rum: .15 }, { n: 200, cand: 9, prove: 4, rum: .06 }];
// le mosse da provare, dalla più promettente
export function candidate(v, max) {
  const c = v.mie, L = vestite(c, v.ult?.m), R = L.map(m => { const a = piano(togli(c, m)); return { m, w: a.c + (forte(m) ? .9 : 0) + (v.ult ? 0 : m.k * .012) }; }).sort((a, b) => a.w - b.w); const out = R.slice(0, max).map(x => x.m); if (!v.ult) for (const g of piano(c).g) if (out.length < max + 3 && !out.some(m => ugu(m, g))) out.push(g); const b = R.find(x => forte(x.m)); if (b && !out.includes(b.m)) out.push(b.m); return v.ult ? [null, ...out] : out;
}
export const ugu = (a, b) => a === b || (!!a && !!b && a.t === b.t && a.k === b.k && a.n === b.n && a.w.join() === b.w.join());
const daVista = (v, c) => ({ c: c.slice(), q: v.q.slice(), tu: v.g, ult: v.ult, passi: v.passi, pad: v.pad, bombe: v.bombe, gio: v.gio.slice() });
// ragiona: per ogni mossa la media delle partite provate. o: n mondi, ms tempo massimo
export function ragiona(v, r, o = {}) {
  const fine = v.mie; let C = candidate(v, o.cand || 8); const su = v.g === v.pad ? 1 : -1, tutto = C.find(m => m && peso(m) === tot(fine)); if (tutto) return { m: tutto, T: [{ m: tutto, s: 1, v: 1, n: 1 }] }; if (C.length === 1) return { m: C[0], T: [] };
  const T = C.map(m => ({ m, s: 0, v: 0, n: 0 })), t0 = performance.now(), N = o.n || 60; let viva = T;
  for (let i = 0; i < N; i++) { if (o.ms && i > 5 && performance.now() - t0 > o.ms) break; const c = mondo(v, r, o.prove || 3); for (const x of viva) { const st = daVista(v, c), e = finoInFondo(st, fai(st, x.m), r, o.rum) * su; x.s += e; x.v += e > 0; x.n++; } if (viva.length > 3 && (i === N >> 2 || i === N >> 1)) viva = [...viva].sort((a, b) => b.s / b.n - a.s / a.n).slice(0, Math.max(3, viva.length >> 1)); }
  const val = x => x.s / x.n + (x.m && !forte(x.m) ? .01 : 0); viva.sort((a, b) => val(b) - val(a)); return { m: viva[0].m, T: [...viva, ...T.filter(x => !viva.includes(x))] };
}
const stNascosto = v => ({ c: { [v.g]: v.mie }, q: v.q, tu: v.g, ult: v.ult, passi: v.passi, pad: v.pad, bombe: v.bombe, gio: v.gio });
// ingordo: sempre la giocata più bassa che batte; se apre, quella che toglie più carte
export function ingordo(v) { const L = vestite(v.mie, v.ult?.m); if (!L.length) return null; return v.ult ? L.sort((a, b) => forte(a) - forte(b) || a.k - b.k)[0] : L.sort((a, b) => forte(a) - forte(b) || peso(b) - peso(a) || a.k - b.k)[0]; }
export function aCaso(v, r) { const L = vestite(v.mie, v.ult?.m); if (v.ult) L.push(null); return L[Math.floor(r() * L.length)]; }
export function decidi(v, lv, r, o = {}) { const L = LIV[lv]; if (lv === 0) { if (r() < L.err) { const m = ingordo(v); return v.ult && r() < .5 ? null : m; } return istinto(stNascosto(v)); } return ragiona(v, r, { ...L, ...o }).m; }
// --- asta: probabilità di vincere da padrone, prima di vedere le tre carte. Pesi ricavati da 1979 mani simulate a livello medio
export const quota = c => { let b = 0; for (let i = 0; i < 13; i++) b += c[i] === 4; return 1 / (1 + Math.exp(.175 + .236 * piano(c).c - .895 * c[14] - .505 * c[13] - .368 * c[DUE] - .173 * c[ASSO] - .205 * b)); };
export function offri(c, base, lv, r) { const p = quota(c) + (lv === 0 ? (r() - .5) * .3 : lv === 1 ? (r() - .5) * .08 : 0), b = p > .59 ? 3 : p > .53 ? 2 : p > .48 ? 1 : 0; return b > base ? b : 0; }
