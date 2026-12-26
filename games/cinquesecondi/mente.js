// Chi comanda l'altra squadra: immagina più piani possibili di chi ha di fronte, prova i propri contro tutti con le stesse regole, e tiene quello che regge meglio.
import { campo, filo, vede, riparo, nodo, nx, ny, stanza, dista, vicino, libero } from './mappa.js';
import { azione, TIPI, TURNO, fermo, arriva } from './regole.js';
const { hypot, min, max, atan2, floor } = Math;
export const LIV = {
  facile: { cand: 6, piani: 1, br: 0, giri: 1, cauto: 0, sbaglio: 20 },
  medio: { cand: 9, piani: 4, br: 0, giri: 1, cauto: .3, sbaglio: 5 },
  difficile: { cand: 18, piani: 7, br: 3, giri: 2, cauto: .35, sbaglio: 0 }
};
function guida(P) { const { m, S } = P, X = {}; for (const u of S) if (!u.fuori) X[u.id] = campo(m, [[u.x, u.y]]); if (m.uscite) X.usc = campo(m, m.uscite); if (m.mis === 'difendi') X.sala = campo(m, m.C.flatMap((c, k) => c === m.sala && !m.occ[k] ? [[k % 12 + .5, floor(k / 12) + .5]] : [])); return X; }
// dove comparirebbe e a chi sta in (x, y): si risale la strada più corta e si tiene l'ultimo punto ancora in vista
export function comparsa(m, c, x, y) { let k = vicino(m, x, y), z = null; for (let i = 0; k >= 0 && i < 90; i++, k = c.da[k]) { if (vede(m, x, y, nx(k), ny(k))) z = [nx(k), ny(k)]; else break; } return z; }
const vivi = (P, q) => P.S.filter(u => u.q === q && !u.fuori);
function mirino(P, X, u, x, y, r) { const N = vivi(P, 1 - u.q).filter(e => e.t !== 'ospite' || r() < .5); if (!N.length) return null; const L = N.map(e => [dista(P.m, X[e.id], x, y) + r() * 5, e]).sort((a, b) => a[0] - b[0]), e = L[0][1]; if (vede(P.m, x, y, e.x, e.y)) return { x: e.x, y: e.y }; const z = comparsa(P.m, X[e.id], x, y); return z && hypot(z[0] - x, z[1] - y) > .6 ? { x: z[0], y: z[1] } : { x: e.x, y: e.y }; }
const alRiparo = (m, x, y, s) => s && riparo(m, x, y, s.x, s.y);
function versoDove(P, X, u) { const m = P.m, l = m.lato; if (m.mis === 'scorta') { if (u.t === 'ospite') return X.usc; const o = P.S.find(q => q.t === 'ospite'); return u.q === l ? X.usc : X[o.id]; } if (m.mis === 'difendi') return X.sala; return null; }
// i nodi raggiungibili in un turno
function raggiungi(P, X, u) { const c = X[u.id], R = TIPI[u.t].v * TURNO * .96, L = []; for (let k = 0; k < c.D.length; k++) if (c.D[k] <= R) L.push(k); return L; }
export function candidati(P, X, u, r, n) {
  const m = P.m, L = [], c = X[u.id], N = vivi(P, 1 - u.q), o = u.t === 'ospite', fai = (k, { corre = false, att = 0, passo = null, mira = true } = {}) => { const s = filo(m, c, k, u.x, u.y), z = s.at(-1), g = mirino(P, X, u, z[0], z[1], r), p = s.map(([x, y]) => ({ x, y, att: 0 })); p[0].att = att; p[0].giu = false; p[0].sg = passo || { a: 1 }; const q = p.at(-1); if (g) q.sg = { ...g, mira }; if (alRiparo(m, z[0], z[1], g) || o) q.giu = true; return { corre, p }; };
  { const g = mirino(P, X, u, u.x, u.y, r); L.push({ corre: false, p: [{ x: u.x, y: u.y, att: 0, giu: alRiparo(m, u.x, u.y, g) || o, sg: g ? { ...g, mira: true } : undefined }] }); }
  const Q = raggiungi(P, X, u), dove = versoDove(P, X, u), D = k => dove ? dove.D[k] : N.length ? min(...N.map(e => X[e.id].D[k])) : 0, av = Q.length ? Q.reduce((a, k) => D(k) < D(a) ? k : a) : -1;
  if (av >= 0) { L.push(fai(av)); if (n > 8) { L.push(fai(av, { corre: true })); L.push(fai(av, { att: 1.5 })); } }
  // posti buoni: riparati, che guardano una strada, più vicini a dove serve; e altri a caso
  for (let f = 0; L.length < n && f < n * 3; f++) { let best = -1, bv = -1e9; for (let i = 0; i < 7; i++) { const k = r.pick(Q); if (k === undefined) break; const x = nx(k), y = ny(k); let v = r() * 5 - D(k) * .5; const e = N.length ? r.pick(N) : null; if (e && riparo(m, x, y, e.x, e.y)) v += 2; if (e && vede(m, x, y, e.x, e.y)) v += u.t === 'tiratore' ? 1 : 0; if (v > bv) { bv = v; best = k; } } if (best < 0) break; const g = r(); L.push(fai(best, { corre: g < .2, att: g > .7 ? r.pick([.6, 1.2, 2]) : 0, passo: g > .4 && g < .65 ? mirino(P, X, u, u.x, u.y, r) : null })); }
  return L;
}
// quanto è buona, per la squadra q, la fine di questi cinque secondi
export function valuta(P, X, R, q) {
  const { m, S } = P, l = m.lato, z = 1 - q; let v = 0; const V = [0, 0], N = [0, 0]; R.U.forEach((u, i) => { if (S[i].fuori) return; if (u.t !== 'ospite') { N[u.q]++; if (u.su) V[u.q]++; } if (!u.su) v += (u.q === q ? -1 : 1) * (u.tf <= TURNO ? 100 : 62) * (u.t === 'ospite' ? 3 : 1); });
  const urg = 1 + P.giro / P.max * 2.5, F = R.al5 || R.U.map(u => [u.x, u.y, u.su]), D = (c, i) => dista(m, c, F[i][0], F[i][1]), mie = [], sue = []; R.U.forEach((u, i) => { if (!S[i].fuori && F[i][2]) (u.q === q ? mie : sue).push(i); });
  const media = (L, f) => L.length ? L.reduce((a, i) => a + f(i), 0) / L.length : 0;
  if (m.mis === 'scorta') { const i = S.findIndex(u => u.t === 'ospite'), segno = q === l ? 1 : -1; if (F[i][2]) { if (arriva(m, F[i][0], F[i][1])) v += segno * 400; else v -= segno * D(X.usc, i) * 3.2 * urg; } if (q !== l) v -= media(mie, j => D(X[S[i].id], j)) * 1.6; else v -= media(mie, j => D(X.usc, j)) * .8; }
  else if (m.mis === 'difendi') { const dentro = L => L.filter(i => stanza(m, F[i][0], F[i][1]) === m.sala).length, a = q === l ? sue : mie, d = q === l ? mie : sue, segno = q === l ? -1 : 1, na = dentro(a), nd = dentro(d); if (na && !nd) v += segno * 300; if (nd) v -= segno * 14; v += segno * na * 5; if (q !== l) v -= media(mie, i => D(X.sala, i)) * 2.2 * urg; else { v -= media(mie, i => D(X.sala, i)) * 1.2; if (P.giro + 1 >= P.max && !(na && !nd)) v += 80; } }
  else { const va = V[q] - V[z]; if (va <= 0) v -= media(mie, i => min(...S.filter(e => e.q === z && !e.fuori).map(e => D(X[e.id], i)))) * 1.5 * urg; else v -= media(mie, i => min(...S.filter(e => e.q === z && !e.fuori).map(e => D(X[e.id], i)))) * .7; }
  for (let i = 0; i < mie.length; i++) for (let j = i + 1; j < mie.length; j++) { const d = hypot(F[mie[i]][0] - F[mie[j]][0], F[mie[i]][1] - F[mie[j]][1]); if (d < 1.1) v -= d < .72 ? 9 : 4; }
  if (!V[z]) v += 150; if (!V[q]) v -= 150; return v;
}
const T2 = { T: 6.6 };
// Generatore: ogni «yield» è un po' di lavoro fatto, così si può pensare un poco per volta
export function* pensa(P, q, liv, r) {
  const K = LIV[liv] || liv, X = guida(P), m = P.m, io = vivi(P, q), lui = vivi(P, 1 - q), prova = (a, b, chi = q) => valuta(P, X, azione(m, P.S, { ...a, ...b }, T2), chi); yield;
  const Cl = {}, Ci = {}; for (const u of lui) { Cl[u.id] = candidati(P, X, u, r, 10); yield; } for (const u of io) { Ci[u.id] = candidati(P, X, u, r, K.cand); yield; }
  const tutti = (L, C, f) => Object.fromEntries(L.map(u => [u.id, f(C[u.id])]));
  // piani immaginati per l'altra parte: stanno in mira, avanzano, uno misto, poi le risposte migliori al mio
  const I = [tutti(lui, Cl, c => c[0])]; if (K.piani > 1) I.push(tutti(lui, Cl, c => c[min(1, c.length - 1)])); while (I.length < K.piani) I.push(tutti(lui, Cl, c => r.pick(c)));
  // chi è impulsivo ne immagina uno solo, il più ovvio: negli scontri che nessuno si muova, nelle altre prove che si vada dritti alla meta
  if (K.piani === 1) for (const u of lui) I[0][u.id] = m.mis === 'elimina' ? fermo(u) : Cl[u.id][min(1, Cl[u.id].length - 1)];
  const voto = a => { let s = 0, w = 1e9; for (const b of I) { const v = prova(a, b); s += v; w = min(w, v); } s /= I.length; return s * (1 - K.cauto) + w * K.cauto; };
  let mio = tutti(io, Ci, c => c[r.int(0, min(1, c.length - 1))]), best = -1e9;
  for (let g = 0; g < K.giri; g++) {
    if (K.br && g === K.giri - 1) for (let b = 0; b < K.br; b++) { const s = { ...I[r.int(0, I.length - 1)] }; let sv = prova(mio, s, 1 - q); for (const u of r.shuffle([...lui])) for (const c of Cl[u.id].slice(0, 9)) { const t = { ...s, [u.id]: c }, v = prova(mio, t, 1 - q); if (v > sv) { sv = v; s[u.id] = c; } yield; } I.push(s); }
    best = voto(mio); yield; for (const u of r.shuffle([...io])) for (const c of Ci[u.id]) { if (c === mio[u.id]) continue; const v = voto({ ...mio, [u.id]: c }) + (r() - .5) * K.sbaglio * 2; if (v > best) { best = v; mio = { ...mio, [u.id]: c }; } yield; }
  }
  return { O: mio, v: best, I };
}
export const decidi = (P, q, liv, r) => { const g = pensa(P, q, liv, r); let x; while (!(x = g.next()).done); return x.value.O; };
// per le prove: chi muove a caso e chi corre addosso al più vicino senza pensare
export function acaso(P, q, r) { const X = guida(P), O = {}; for (const u of vivi(P, q)) { const k = r.pick(raggiungi(P, X, u)), s = k === undefined ? [[u.x, u.y]] : filo(P.m, X[u.id], k, u.x, u.y), p = s.map(([x, y]) => ({ x, y, att: 0 })); const a = r() * 6.28; if (r() < .5) p.at(-1).sg = { x: p.at(-1).x + Math.cos(a) * 3, y: p.at(-1).y + Math.sin(a) * 3, mira: r() < .5 }; O[u.id] = { corre: r() < .5, p }; } return O; }
export function ingordo(P, q) { const X = guida(P), O = {}; for (const u of vivi(P, q)) { const N = vivi(P, 1 - q), d = versoDove(P, X, u), Q = raggiungi(P, X, u); if (!Q.length) { O[u.id] = fermo(u); continue; } const f = k => d ? d.D[k] : min(...N.map(e => X[e.id].D[k])), k = Q.reduce((a, b) => f(b) < f(a) ? b : a); O[u.id] = { corre: false, p: filo(P.m, X[u.id], k, u.x, u.y).map(([x, y]) => ({ x, y, att: 0 })) }; } return O; }
