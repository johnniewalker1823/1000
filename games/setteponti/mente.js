// Sette ponti: chi ragiona. La stessa testa muove gli avversari (tre livelli) e, nelle prove, chi gioca.
import { N, X, Y, dist, VIC, strade, scontro, portata, vivi, su, uno, ter, nemici, gittata, danno, costo, bersagli, curabili, richiamabili, parlabili, muovi, attacca, cura, suona, parla, aspetta, arriva, CURA, CAMPO, strada } from './regole.js';
const { max, min, abs } = Math;
const VAL = { guardia: 10, lanciere: 10, scure: 11, corazza: 11, cavallo: 12, arco: 11, cerusico: 13, araldo: 13, torcia: 15, carro: 14 }, vale = u => VAL[u.k] + (u.id === 'capitana' ? 14 : 0) + (u.capo ? 12 : 0);
// passi che mancano da ogni casella ai punti G, senza contare chi c'è in mezzo
export function verso(s, u, G) { const D = new Array(N).fill(999), Q = [...G]; for (const i of G) D[i] = 0; while (Q.length) { let b = 0; for (let k = 1; k < Q.length; k++) if (D[Q[k]] < D[Q[b]]) b = k; const i = Q.splice(b, 1)[0], c = D[i] + min(costo(s, u, i), 99); if (c > 90) continue; for (const v of VIC[i]) if (c < D[v] && costo(s, u, v) < 9) { D[v] = c; Q.push(v); } } return D; }
// quanto male può arrivare su una casella nel prossimo turno di chi sta contro
function minacce(s, l) { return vivi(s, l ? 0 : 1).filter(q => q.arma !== 'nulla').map(q => [q, portata(s, q).T]); }
function esposto(s, u, i, M, senza) { const L = []; const z = u.i; u.i = i; for (const [q, T] of M) if (q !== senza && T.has(i)) L.push(danno(s, q, q.i, u, i, 0) * (q.rap >= u.rap + 4 ? 2 : 1)); u.i = z; L.sort((a, b) => b - a); return L.slice(0, 4).reduce((a, b, k) => a + b * (k < 2 ? 1 : .6), 0); }
// tutte le mosse sensate di u: [voto, casella, azione, bersaglio]
export function mosse(s, u, P, M) {
  const S = strade(s, u), D = P.D(u), out = [], h = u.hp; const solo = u.resto !== undefined; for (const i of S.L) {
    const n = S.n[i], tv = ter(s, i), base = -(D ? min(D[i], 40) : 0) * P.avanti + max(-2, tv.d) * P.terra + (tv.v && u.hp < u.max ? 2 : 0), es = P.paura ? esposto(s, u, i, M) : 0, pau = (e, hp) => P.paura * e * (hp < e ? 1 + vale(u) / 14 : .55) , vic = P.vicini ? VIC[i].reduce((a, v) => { const q = su(s, v); return a + (q && q !== u && q.l === u.l ? (s.leg?.[u.id < q.id ? u.id + '|' + q.id : q.id + '|' + u.id] ? 1.2 : .3) : 0); }, 0) * P.vicini : 0;
    out.push([base - pau(es, h) + vic, i, 'aspetta', null]); if (solo) continue;
    const z = u.i; u.i = i; const cz = u.corsa; u.corsa = n || cz; const B = bersagli(s, u, i), C = curabili(s, u, i), R = richiamabili(s, u, i), F = parlabili(s, u, i), G = B.map(q => [q, scontro(s, u, q, i, u.corsa)]); u.corsa = cz; u.i = z;
    for (const [q, r] of G) { const inf = q.hp - r.hd + (r.altro?.n || 0), sub = h - r.ha, uc = r.hd <= 0; let v = base * .5 + vic + inf * P.colpo + (uc ? P.uccide * vale(q) * .5 : inf / q.max * vale(q) * .35 * P.uccide) - sub * P.subito; if (r.ha <= 0) v -= vale(u) * 1.6 * P.subito + 4; else if (P.paura) v -= pau(uc ? esposto(s, u, i, M, q) : es, r.ha); if (q.capo) v += 3; if (P.ob?.(q)) v += P.ob(q); out.push([v, i, 'attacca', q.id]); }
    if (C.length) { if (u.ab === 'campo') { const t = C.reduce((a, q) => a + min(CAMPO, q.max - q.hp), 0); out.push([base * .5 + t * 1.1 - pau(es, h), i, 'cura', C[0].id]); } else for (const q of C) { const v = min(CURA, q.max - q.hp); out.push([base * .5 + v * 1.05 + (q.hp < 8 ? 3 : 0) - pau(es, h), i, 'cura', q.id]); } }
    for (const q of R) { const Bq = portata(s, q).T; let g = 0; for (const e of vivi(s, 1)) if (Bq.has(e.i)) g = max(g, min(e.hp, danno(s, q, q.i, e, e.i, 0)) + (danno(s, q, q.i, e, e.i, 0) >= e.hp ? 8 : 0)); out.push([base * .5 + g * .9 - pau(es, h), i, 'suona', q.id]); } for (const q of F) out.push([base + 22 - pau(es, h) * .3, i, 'parla', q.id]);
  } return out;
}
export function esegui(s, u, m) { const E = []; const S = strade(s, u), sp = S.C[m[1]]; E.push(...muovi(s, u, m[1], S)); u.speso = sp; const q = m[3] && uno(s, m[3]); E.push(...(m[2] === 'attacca' ? attacca(s, u, q) : m[2] === 'cura' ? cura(s, u, q) : m[2] === 'suona' ? suona(s, u, q) : m[2] === 'parla' ? parla(s, u, q) : aspetta(s, u))); return E; }
// ---------- gli avversari
const LIV = [{ colpo: 1, uccide: .5, subito: .1, paura: 0, terra: .2, avanti: .8, vicini: 0 }, { colpo: 1, uccide: 1, subito: .45, paura: 0, terra: .5, avanti: .8, vicini: 0 }, { colpo: 1, uccide: 1.2, subito: .55, paura: .1, terra: .7, avanti: .8, vicini: 0 }];
function metaLoro(s) { const o = s.ob, me = vivi(s, 0), ca = vivi(s, 2); const mem = {}; return u => { const k = u.k === 'torcia' && o.fuoco ? 't' : (u.cav ? 'c' : 'p') + (o.k === 'tieni' && u.id.charCodeAt(1) % 2 ? 'g' : ''); return mem[k] ??= verso(s, u, k === 't' ? o.fuoco : k.endsWith('g') ? [o.i] : o.k === 'scorta' && ca.length ? [...ca.map(q => q.i), ...me.map(q => q.i)] : me.map(q => q.i)); }; }
// restituisce [unità, mossa] oppure null quando hanno finito
export function loro(s) {
  const L = vivi(s, 1).filter(u => !u.fatto); if (!L.length || s.esito) return null; const P = { ...LIV[s.liv ?? 1], D: metaLoro(s) }, M = P.paura ? minacce(s, 1) : []; const C = s.liv === 2 ? L : [L[0]]; let top = null;
  for (const u of C) {
    if (u.fermo && !u.sveglio) { const T = portata(s, u).T; if (!vivi(s).some(q => q.l !== 1 && T.has(q.i))) { const m = [0, u.i, 'aspetta', null]; if (!top) top = [u, m, -50]; continue; } u.sveglio = 1; }
    let b = null; const pila = s.ob.fuoco; for (const m of mosse(s, u, P, M)) { let v = m[0]; if (u.k === 'torcia' && pila) { if (pila.includes(m[1])) v += 40; else if (m[2] === 'attacca') v -= 3; } if (s.ob.k === 'tieni' && m[1] === s.ob.i) v += 60; if (u.fermo === 2 && m[1] !== u.i) v -= 60; if (m[3] === 'capitana' && s.liv > 0) v += 2; if (s.liv === 2 && u.hp < u.max * .35 && m[2] === 'aspetta' && ter(s, m[1]).v) v += 6; if (!b || v > b[0] + 1e-9) b = [v, m[1], m[2], m[3]]; }
    // al livello difficile parte prima chi ha la mossa che conta di più, e chi deve solo camminare parte dopo
    const voto = b[2] === 'attacca' ? b[0] + 40 : b[0] - 40; if (!top || voto > top[2]) top = [u, b, voto];
  } return top && [top[0], top[1]];
}
// ---------- chi gioca, per le prove: a caso, ingordo, ragionato
function metaNostra(s) { const o = s.ob, ne = vivi(s, 1), G = o.k === 'arriva' ? [o.i] : o.k === 'capo' ? ne.filter(q => q.capo).map(q => q.i) : o.k === 'tieni' ? [o.i] : o.k === 'scorta' ? vivi(s, 2).map(q => o.via[min(o.via.length - 1, o.via.indexOf(q.i) + 3)]) : ne.map(q => q.i); const mem = {}; return u => mem[u.cav + (u.id === 'capitana' ? 'c' : '')] ??= verso(s, u, G.length ? G : s.rinf.map(r => r.i)); }
export function aCaso(s, r) { const L = vivi(s, 0).filter(u => !u.fatto); if (!L.length) return null; const u = L[Math.floor(r() * L.length)], P = { ...LIV[0], D: () => null }, M = mosse(s, u, P, []); const A = M.filter(m => m[2] !== 'aspetta'), Q = A.length && r() < .5 ? A : M; return [u, Q[Math.floor(r() * Q.length)]]; }
export function ingordo(s) { const L = vivi(s, 0).filter(u => !u.fatto); if (!L.length) return null; const P = { colpo: 1, uccide: .6, subito: 0, paura: 0, terra: 0, avanti: .9, vicini: 0, D: metaNostra(s) }; let t = null; for (const u of L) for (const m of mosse(s, u, P, [])) if (!t || m[0] > t[1][0]) t = [u, m]; return t; }
export function ragiona(s) {
  const L = vivi(s, 0).filter(u => !u.fatto); if (!L.length) return null; const o = s.ob, M = minacce(s, 0), sbr = o.k === 'arriva' ? max(0, 1 - (o.t - s.turno) / o.t) : 0, D = metaNostra(s), P = { colpo: 1, uccide: 1.5, subito: .7, paura: .75, terra: .4, vicini: .6, avanti: o.k === 'arriva' ? .5 + sbr * 2.5 : o.k === 'scorta' ? .5 : .28, D, ob: q => q.k === 'torcia' ? 9 : 0 }; let t = null;
  for (const u of L) for (const m of mosse(s, u, P, M)) {
    let v = m[0]; if (u.id === 'capitana') { if (o.k === 'arriva' && m[1] === o.i) v += 80; if (o.k !== 'arriva') v -= .6 * esposto(s, u, m[1], M); } if (o.k === 'scorta') { const P2 = o.via, k = P2.indexOf(m[1]); if (k >= 0 && vivi(s, 2).some(q => { const d = k - P2.indexOf(q.i); return d > 0 && d < 5; })) v -= 9 * (m[2] === 'attacca' ? .5 : 1); }
    if (o.fuoco?.includes(m[1])) v += 5; if (o.k === 'tieni' && m[1] === o.i) v += 4; if (m[2] === 'aspetta') v -= u.k === 'araldo' || u.k === 'cerusico' ? 6 : 3; if (!t || v > t[2]) t = [u, m, v];
  } return t && [t[0], t[1]];
}
// una battaglia intera da sola: serve alle prove
// i carri si fermano se davanti a loro arriva qualcuno che può colpirli
export function carri(s) { const o = s.ob; if (o.k !== 'scorta') return; const P = o.via, M = minacce(s, 0); let r = 0; for (const c of vivi(s, 2)) { const k = P.indexOf(c.i), f = P[min(P.length - 1, k + 2)]; r += M.filter(([, T]) => T.has(f)).length - M.filter(([, T]) => T.has(c.i)).length * .7; } o.alt = r > .9 && s.turno < o.t - 5 ? 1 : 0; }
export function gioca(s, chi, r, tetto = 30) { while (!s.esito && s.turno < tetto) { for (let k = 0; k < 40 && !s.esito; k++) { const m = chi(s, r); if (!m) break; esegui(s, m[0], m[1]); } if (s.esito) break; if (chi === ragiona) carri(s); passa_(s); } return s; }
import { passa, fineLoro } from './regole.js';
export function passa_(s) { passa(s); for (let k = 0; k < 60 && !s.esito; k++) { const m = loro(s); if (!m) break; esegui(s, m[0], m[1]); } fineLoro(s); }
