// Si può suonare? Tasti raggiungibili, una nota per corda, dita che tengono mentre altre si muovono. Dice che cosa no e perché; non impedisce mai di scriverlo. File puro.
import { CORDE, suoni, elenco } from './accordi.js'; import { U, LN, accA, corde, altreCorde } from './progetto.js';
const { max, min, abs } = Math, HZ = 650, dove = f => HZ * (1 - 2 ** (-f / 12)); // millimetri dal capotasto, chitarra comune
// quanto si aprono due dita della mano sinistra, in millimetri lungo il manico
const APRE = [[], [0, 0, 68, 88, 101], [0, 0, 0, 60, 72], [0, 0, 0, 0, 60]], ULTIMO = 17;
const MEM = new Map(), MET = new Map(); export const TROPPO = 17;
// tutti i modi di mettere le dita su quei tasti (f: tasto per corda, -1 non suona). Ogni modo: dito per corda, 0 = nessuno
export function modi(f) {
  const kk = f.join(); let R = MEM.get(kk); if (R) return R; R = []; const T = f.map((x, c) => [x, c]).filter(x => x[0] > 0).sort((a, b) => a[0] - b[0] || a[1] - b[1]), d = [0, 0, 0, 0, 0, 0], F = [0, 0, 0, 0, 0];
  const insieme = (q, x, c) => { // lo stesso dito su più corde: allo stesso tasto, vicine, senza corde a vuoto o più basse in mezzo
    let lo = c, hi = c; d.forEach((y, i) => { if (y === q) { lo = min(lo, i); hi = max(hi, i); } }); if (hi - lo > [0, 5, 1, 2, 2][q]) return false; for (let i = lo + 1; i < hi; i++) if (f[i] >= 0 && f[i] < x) return false; if (q === 1 && hi - lo > 1) for (let i = hi + 1; i < 6; i++) if (f[i] === 0) return false; return true; };
  const va = i => { if (R.length > 80) return; if (i === T.length) { R.push([...d]); return; } const [x, c] = T[i]; for (let q = 1; q < 5; q++) { if (F[q]) { if (F[q] === x && insieme(q, x, c)) { d[c] = q; va(i + 1); d[c] = 0; } continue; } let ok = true; for (let j = 1; j < 5 && ok; j++) if (F[j]) { const a = min(j, q), b = max(j, q), fa = j < q ? F[j] : x, fb = j < q ? x : F[j]; ok = fa <= fb && dove(fb) - dove(fa) <= APRE[a][b]; } if (!ok) continue; F[q] = x; d[c] = q; va(i + 1); d[c] = 0; F[q] = 0; } };
  va(0); if (MEM.size > 6000) MEM.clear(); MEM.set(kk, R); return R;
}
// tastiera: quali dita per quei tasti con quella mano, e quanto si aprono (semitoni)
const APRET = { 12: 10, 13: 12, 14: 14, 15: 16, 23: 6, 24: 9, 25: 11, 34: 5, 35: 7, 45: 5 };
export function modiT(M, h) {
  const kk = h + M.map(m => m - M[0]).join(); let R = MET.get(kk); if (R) return R; R = []; const n = M.length, P = h === 'd' ? M.map(m => m - M[0]) : M.map(m => M[n - 1] - m).reverse(), va = (i, da, o) => { if (i === n) { R.push(h === 'd' ? [...o] : [...o].reverse()); return; } for (let q = da; q < 6; q++) if (o.every((p, j) => P[i] - P[j] <= APRET['' + p + q])) va(i + 1, q + 1, [...o, q]); }; if (n <= 5) va(0, 1, []); MET.set(kk, R); return R;
}
// tutte le note che suonano fra a e z, con corda e tasto. Le note di un accordo a blocco sono «molli»: la mano le può lasciare quando serve
export function note(d, str, a, z, R) {
  const g = str === 'chitarra', [kp, kn, kl] = LN[str], O = []; if (g) R ||= corde(d, d[kn]); for (const n of d.mel) if (n.b < z && n.b + n.d > a) { const c = g ? R.get(n) ?? -1 : -1; O.push({ n, k: 'mel', b: n.b, e: n.b + n.d, m: n.m, c, f: c < 0 ? -1 : n.m - CORDE[c], h: n.h || 'd', l: n.l, r: 0 }); }
  for (const n of d[kn] || []) if (n.b < z && n.b + n.d > a) O.push({ n, k: n.v === 'b' ? 'bas' : 'int', b: n.b, e: n.b + n.d, m: n.m, c: n.c ?? -1, f: n.c == null ? -1 : n.m - CORDE[n.c], h: n.h || (n.v === 'b' ? 's' : 'd'), l: n.l, r: n.r || 0 });
  for (const x of d.acc) if (x.b >= a && x.b < z && x.r >= 0 && !x[kl] && x[kp]) { const p = x[kp], me = d.mel.find(q => q.b <= x.b && q.b + q.d > x.b)?.m; if (g) p.f.forEach((t, c) => { if (t >= 0 && CORDE[c] + t !== me) O.push({ n: x, k: 'acc', b: x.b, e: x.b + 1, m: CORDE[c] + t, c, f: t, r: 1, molle: 1 }); }); else for (const h of ['s', 'd']) for (const m of p[h]) if (m !== me) O.push({ n: x, k: 'acc', b: x.b, e: x.b + 1, m, c: -1, f: -1, h, r: 0, molle: 1 }); }
  return O.sort((x, y) => x.b - y.b || x.m - y.m);
}
// i problemi, uno per istante: { b, t: tipo, g: 2 non si può | 1 difficile, N: note, ... }
export function esamina(d, str, a, z, { sec = b => b / U * .6, R } = {}) {
  const L = note(d, str, a, z, R), g = str === 'chitarra', P = [], I = [...new Set(L.filter(n => n.b >= a).map(n => n.b))]; const no = (b, t, gr, N, o) => P.push({ b, t, g: gr, N, ...o }), pr = g ? { S: null, A: [], f: '' } : { s: { S: null, A: [] }, d: { S: null, A: [] } }; let i0 = 0, ul = null; const pizz = {};
  for (const t of I) {
    while (i0 < L.length && L[i0].e <= t && L[i0].b < t) i0++; const A = [], qui = []; for (let i = i0; i < L.length && L[i].b <= t; i++) if (L[i].e > t) { A.push(L[i]); if (L[i].b === t) qui.push(L[i]); }
    if (g) {
      const f = [-1, -1, -1, -1, -1, -1], chi = [], doppie = []; for (const n of A) { if (n.c < 0 || n.f < 0 || n.f > ULTIMO) { if (n.b === t) no(t, 'fuori', 2, [n]); continue; } if (chi[n.c]) { doppie.push([chi[n.c], n]); if (n.b < chi[n.c].b) continue; } chi[n.c] = n; f[n.c] = n.f; } for (const [x, y] of doppie) if (y.b === t || x.b === t) no(t, 'corda', 2, [x, y], { c: x.c });
      const M = modi(f), V = chi.filter(Boolean), kf = f.join(); let S = M.map(q => ({ q, da: null })); if (!M.length) { if (pr.f !== kf || qui.some(n => n.f > 0)) no(t, 'mano', 2, V.filter(n => n.f > 0)); pr.S = null; }
      else if (pr.S) { const T = V.filter(n => n.f > 0 && n.b < t && pr.A.includes(n)), buoni = M.filter(q => pr.S.some(p => T.every(n => p[n.c] === q[n.c]))); if (!buoni.length) { no(t, 'tiene', 2, [...T, ...V.filter(n => n.b === t && n.f > 0)], { tenute: T.length }); } else S = buoni.map(q => ({ q })); }
      if (M.length) { const post = q => { let p = 1e3; f.forEach((x, c) => { if (x > 0) p = min(p, x - q[c] + 1); }); return p; }, H = S.map(s => post(s.q)).filter(x => x < 1e3); if (H.length) { if (ul) { const dt = sec(t) - sec(ul.t); let s = 99; for (const x of H) for (const y of ul.H) s = min(s, abs(x - y)); if (s > 3 && dt < .07 + .018 * s) no(t, 'salto', 1, V.filter(n => n.f > 0), { s, dt }); } ul = { t, H }; } pr.S = S.map(s => s.q); } pr.A = V; pr.f = kf;
      // mano destra
      const su = qui.filter(n => !(n.l && lega(L, n))), pi = su.filter(n => !n.r), st = su.filter(n => n.r); if (pi.length > 4) no(t, 'pizzico', 1, pi); if (st.length > 1) { const lo = min(...st.map(n => n.c)), hi = max(...st.map(n => n.c)), x = A.filter(n => n.b < t && n.c > lo && n.c < hi && chi[n.c] === n); if (x.length) no(t, 'pennata', 1, x); } for (const n of su) { const p = pizz[n.c]; if (p != null && sec(t) - sec(p) < .085) no(t, 'svelta', 1, [n]); pizz[n.c] = t; }
      for (const n of qui) if (n.l) { const p = lega(L, n); if (!p || p.f === n.f || n.l === 's' && (p.f < 1 || n.f < 1) || n.l === 'l' && n.f > p.f + 4) no(t, 'segno', 2, [n], { l: n.l, prima: p || null }); }
    } else {
      const visti = {}; for (const n of A) { const p = visti[n.m]; if (p && p.b !== n.b && (p.b === t || n.b === t)) no(t, 'tasto', 2, [p, n]); else visti[n.m] = n; if (n.b === t && (n.m < 21 || n.m > 108)) no(t, 'fuori', 2, [n]); }
      for (const h of ['s', 'd']) { const V = Object.values(visti).filter(n => n.h === h).sort((x, y) => x.m - y.m), q = pr[h]; if (!V.length) { q.A = []; continue; } const Mo = modiT(V.map(n => n.m), h); let S = Mo; if (!Mo.length) { if (V.some(n => n.b === t)) no(t, 'manoT', 2, V, { h }); q.S = null; q.A = V; continue; } if (q.S) { const T = V.filter(n => n.b < t && q.A.includes(n)), buoni = Mo.filter(x => q.S.some(p => T.every(n => p[q.A.indexOf(n)] === x[V.indexOf(n)]))); if (!buoni.length) no(t, 'tieneT', 2, [...T, ...V.filter(n => n.b === t)], { h, tenute: T.length }); else S = buoni; if (!T.length && q.t != null && V.some(n => n.b === t)) { const s = min(abs(V[0].m - q.A.at(-1)?.m || 0), abs(V.at(-1).m - (q.A[0]?.m ?? V.at(-1).m))), dt = sec(t) - sec(q.t); if (s > 12 && dt < .1 + .008 * s) no(t, 'saltoT', 1, V, { h, s, dt }); } } q.S = S; q.A = V; if (V.some(n => n.b === t)) q.t = t; }
      const S = A.filter(n => n.h === 's'), D = A.filter(n => n.h === 'd'); if (S.length && D.length && qui.some(n => !n.molle)) { const x = S.reduce((p, n) => n.m > p.m ? n : p), y = D.reduce((p, n) => n.m < p.m ? n : p); if (x.m > y.m) no(t, 'incrocio', 1, [x, y]); }
    }
  } return P;
}
// la nota da cui parte un legato o una scivolata: stessa corda, finisce dove comincia questa
export const lega = (L, n) => { let u = null; for (const p of L) if (p !== n && p.c === n.c && p.b < n.b && (!u || p.b >= u.b)) u = p; return u && (u.e === n.b || u.molle) ? u : null; };
// in parole. nn = nome della nota
const CN = ['del mi grave', 'del la', 'del re', 'del sol', 'del si', 'del mi acuto'], mano = h => h === 's' ? 'sinistra' : 'destra';
export function dilloN(p, nn) {
  const no = L => elenco([...new Set(L.map(n => nn(n.m).toLowerCase()))]); switch (p.t) {
    case 'fuori': return `La nota ${no(p.N)} non c’è ${p.N[0].h ? 'sulla tastiera' : 'su quella corda, o è oltre il tasto ' + ULTIMO}.`;
    case 'corda': return p.N[0].b === p.N[1].b ? `Sulla corda ${CN[p.c]} ci sono due note insieme: ${no(p.N)}. Spostane una su un’altra corda.` : `La corda ${CN[p.c]} serve per il ${nn(p.N[1].m).toLowerCase()} mentre suona ancora il ${nn(p.N[0].m).toLowerCase()}: accorcia la prima nota o cambia corda.`;
    case 'mano': { const F = p.N.map(n => n.f), lo = min(...F), hi = max(...F); return hi - lo > 3 ? `La mano non arriva dal tasto ${lo} al tasto ${hi} insieme.` : `Le dita non bastano per ${no(p.N)} insieme, a questi tasti.`; }
    case 'tiene': return `Con ${no(p.N.slice(0, p.tenute))} tenuto, le dita non arrivano a ${no(p.N.slice(p.tenute))}. Accorcia la nota tenuta.`;
    case 'salto': return `La mano deve saltare di ${p.s} tasti in ${Math.round(p.dt * 100) / 100} secondi: difficile a questa velocità.`.replace('.', ',');
    case 'pizzico': return `${p.N.length === 5 ? 'Cinque' : 'Sei'} note insieme non si pizzicano: strappa l’accordo.`; case 'pennata': return `La pennata passa sulla corda dove si tiene ${no(p.N)}.`; case 'svelta': return `La corda ${CN[p.N[0].c]} si ripete troppo in fretta a questa velocità.`;
    case 'segno': return p.l === 's' ? 'La scivolata parte da una nota premuta sulla stessa corda, subito prima, e arriva a un altro tasto.' : 'Il legato parte da una nota sulla stessa corda, subito prima, a un tasto diverso e vicino.';
    case 'tasto': return `Il tasto ${no([p.N[0]])} serve a due voci: una lo tiene e l’altra lo ribatte.`; case 'manoT': return p.N.length > 5 ? `La mano ${mano(p.h)} ha ${p.N.length} tasti insieme: le dita sono cinque.` : `La mano ${mano(p.h)} non arriva dal ${nn(p.N[0].m).toLowerCase()} al ${nn(p.N.at(-1).m).toLowerCase()}${nn(p.N[0].m) === nn(p.N.at(-1).m) ? ' più in alto' : ''}${p.N.length < 3 ? '' : ' con le note in mezzo'}.`;
    case 'tieneT': return `La mano ${mano(p.h)} tiene ${no(p.N.slice(0, p.tenute))} e non arriva a ${no(p.N.slice(p.tenute))}. Accorcia la nota tenuta o cambia mano.`; case 'saltoT': return `La mano ${mano(p.h)} deve saltare troppo in fretta.`; case 'incrocio': return 'Le mani si incrociano: la sinistra suona sopra la destra.';
  } return '';
}
// la corda più comoda per una nota nuova, con ciò che già suona intorno
export function scegliCorda(d, n) {
  const A = note(d, 'chitarra', n.b, n.b + n.d).filter(x => x.n !== n && !x.molle), f = accA(d, n.b)?.g?.f, T = f ? f.filter(x => x > 0) : [], ma = T.length ? T.reduce((x, y) => x + y) / T.length : null; let b = null, bc = 1e9; for (const [c, t] of altreCorde(n.m)) { let q = f?.[c] === t ? -2 : 0; q += t === 0 ? .4 : ma != null ? abs(t - ma) * .7 : t * .4; q += n.v === 'b' ? c * .6 : 0; if (A.some(x => x.c === c)) q += 20; else { const F = [-1, -1, -1, -1, -1, -1]; F[c] = t; for (const x of A) if (x.c >= 0 && x.b <= n.b) F[x.c] = x.f; if (!modi(F).length) q += 10; } if (q < bc) { bc = q; b = c; } } return b;
}
// rende suonabile un tratto toccando il meno possibile: accorcia, cambia corda, per ultima cosa toglie. La melodia non si perde mai
export function aggiusta(d, str, a, z, { sec, tocca = () => true } = {}) {
  const kn = LN[str][1], g = str === 'chitarra', saltati = new Set(); let n = 0; const pezzo = (a, z) => ({ mel: d.mel.filter(x => x.b < z && x.b + x.d > a - 2 * U), acc: d.acc.filter(x => x.b < z), ng: g ? d.ng.filter(x => x.b < z && x.b + x.d > a) : [], nk: g ? [] : d.nk.filter(x => x.b < z && x.b + x.d > a) }), conta = (D, a, z) => esamina(D, str, a, z, { sec }).reduce((s, p) => s + (p.g > 1 && p.t !== 'fuori' ? 10 : p.t === 'pizzico' || p.t === 'pennata' ? 1 : 0), 0);
  const giro = (p, w0, w1) => { const D = pezzo(w0, w1), base = conta(D, w0, w1), t = p.b, L = D[kn], mio = x => L.includes(x) && tocca(x), ten = p.N.filter(x => x.b < t && mio(x.n)).map(x => x.n).sort((x, y) => (x.v === 'b') - (y.v === 'b')), nu = L.filter(x => x.b === t && tocca(x)), V = [], met = (x, y) => () => ({ ...D, [kn]: L.map(q => q === x ? y : q) }), via = (X, extra = []) => () => ({ ...D, [kn]: L.filter(q => !X.includes(q)).map(q => extra.includes(q) ? { ...q, d: t - q.b } : q) });
    if (p.t === 'segno') { const x = p.N[0].n; if (mio(x)) { const y = { ...x }; delete y.l; V.push([met(x, y), [[x, y]]]); } } if (p.t === 'pizzico') V.push([() => ({ ...D, [kn]: L.map(q => nu.includes(q) ? { ...q, r: 1 } : q) }), nu.map(q => [q, { ...q, r: 1 }])]); if (p.t === 'pennata') V.push([() => ({ ...D, [kn]: L.map(q => { if (!nu.includes(q)) return q; const y = { ...q }; delete y.r; return y; }) }), nu.map(q => { const y = { ...q }; delete y.r; return [q, y]; })]);
    if (p.t !== 'pennata' && p.t !== 'pizzico') { for (const x of ten) V.push([met(x, { ...x, d: t - x.b }), [[x, { ...x, d: t - x.b }]]]); if (g) for (const x of nu) for (const [c] of altreCorde(x.m)) if (c !== x.c) V.push([met(x, { ...x, c }), [[x, { ...x, c }]]]); if (!g) for (const x of nu) { const y = { ...x, h: x.h === 's' ? 'd' : 's' }; V.push([met(x, y), [[x, y]]]); } if (ten.length > 1) V.push([via([], ten), ten.map(x => [x, { ...x, d: t - x.b }])]); }
    const ord = [...nu].sort((x, y) => (x.v === 'b') - (y.v === 'b')); for (const x of ord) V.push([via([x]), [[x, null]]]); if (ten.length) for (const x of ord) V.push([via([x], ten), [[x, null], ...ten.map(q => [q, { ...q, d: t - q.b }])]]); if (ord.length > 1) V.push([via(ord, ten), [...ord.map(x => [x, null]), ...ten.map(q => [q, { ...q, d: t - q.b }])]]);
    for (const [f, cambi] of V) if (conta(f(), w0, w1) < base) { const M = new Map(cambi); d[kn] = d[kn].flatMap(x => M.has(x) ? M.get(x) ? [M.get(x)] : [] : [x]); n++; return true; } return false; };
  for (let volta = 0; volta < 3; volta++) { let q = a, fatti = 0, passi = 0; while (q < z && passi++ < 900) { const w1 = min(z, q + 4 * U), D = pezzo(q, w1), P = esamina(D, str, q, w1, { sec }).filter(p => (p.g > 1 && p.t !== 'fuori' || p.t === 'pizzico' || p.t === 'pennata') && !saltati.has(p.b + p.t)); if (!P.length) { q += 3 * U; continue; } const p = P[0]; if (giro(p, max(a, p.b - U), min(z, p.b + U + 1))) fatti++; else saltati.add(p.b + p.t); q = max(a, p.b - 2 * U); } if (!fatti) break; saltati.clear(); }
  return n;
}
export const nomeDito = ['', 'indice', 'medio', 'anulare', 'mignolo']; void suoni;
