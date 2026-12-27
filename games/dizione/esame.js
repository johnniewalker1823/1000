// L'esame di una parola detta: un suono solo, tre esiti. Niente pagina: si prova con node su registrazioni vere.
import { fonemi, fotogrammi, norma, apriRete, ascoltaRete, stati, letture, allinea, intesa, misure, tipoDi, SR } from './orecchio.js';
import { RETE, GIU, NUOVI, VOCALI } from './pesi.js';
const { exp, max, min, round, abs, log10, floor } = Math;
const NV = ['a', 'è', 'é', 'i', 'ò', 'ó', 'u'], molla = L => { const m = max(...L), e = L.map(v => exp(v - m)), s = e.reduce((a, b) => a + b, 0); return e.map(v => v / s); }, lin = (W, x) => W.map(r => r.reduce((s, w, i) => s + (i ? w * x[i - 1] : w), 0));
let St; const rete = () => St ||= apriRete(RETE);
const VO = 'aeEioOu', GR = ['ptkCT', 'bdgG', 'mn', 'l', 'r', 'sfv'], SO = { p: 'p', t: 'tkC', k: 'tkC', C: 'tkC', b: 'sonore', d: 'sonore', g: 'sonore', G: 'sonore', m: 'm', n: 'n', l: 'l', r: 'r', s: 'sv', v: 'sv' };
// i suoni che si possono controllare in una parola segnata: [{ t tipo, k indice, y atteso (1 = aperta, sonora, senza silenzio, «i», doppia; null = vanno bene tutti e due), i lettera, n lettere }]
export function suoniDi(m) {
  const F = fonemi(m), v = f => f && VO.includes(f.p[0]), O = []; F.forEach((f, k) => {
    const a = F[k - 1], b = F[k + 1], tra = v(a) && v(b), p = f.p, q = p[0], al = p.includes('|') ? null : undefined, via = (t, y) => O.push({ t, k, y, i: f.i, n: f.n, p });
    if ('eEoO'.includes(q) && f.a) via(/[eE]/.test(q) ? 'e' : 'o', al === null ? null : 'EO'.includes(p) ? 1 : 0);
    // s fra vocali data solo per sorda (causa, presidente): le voci vere la dicono spesso sonora, quindi non si giudica; all'inizio dopo l'articolo («la sera») sì
    if ((q === 's' || q === 'z') && b && !(p === 's' && tra && !f.g && m[f.i - 1] !== ' ')) via('s', al === null ? null : p === 'z' ? 1 : 0); if (q === 'T' || q === 'D') via('z', al === null ? null : p === 'D' ? 1 : 0);
    if (p === 'C' && tra) via('c', 0); if (p === 'G' && tra) via('g', 0); if (p === 'L' && tra) via('gl', 0);
    if (tra && !f.semi && !b.semi && p in SO && p !== 'G' && !(p === 's' && f.g === 0)) via('d', f.g);
  }); return O;
}
// per la mappa della bocca: quanto la vocale somiglia a ciascuna delle sette, con il giudizio fra chiusa e aperta al posto di quello grezzo
function dove(P, a, b, p, t) { const C = { a: 1, è: 3, é: 2, i: 4, ò: 6, ó: 5, u: 7 }, W = {}; let s = 0; for (const v in C) { let m = 0; for (let i = a; i < b; i++) m += max(-6, P[i * 28 + C[v]]); W[v] = exp(m / (b - a)); s += W[v]; } for (const v in W) W[v] /= s; const [x, y] = t === 'e' ? ['é', 'è'] : ['ó', 'ò'], q = max(.6, W[x] + W[y]), r = (1 - q) / max(1e-6, 1 - W[x] - W[y]); for (const v in W) W[v] *= min(1, r); W[x] = q * (1 - p); W[y] = q * p; return W; }
// si tiene solo il pezzo con la voce, con un po' di silenzio attorno
export function ritaglia(x) { let pk = 0; for (const v of x) pk = max(pk, abs(v)); if (pk < .004) return { muto: 1 }; const n = x.length / 160 | 0, E = new Float32Array(n); for (let j = 0; j < n; j++) { let s = 0; for (let i = j * 160; i < j * 160 + 160; i++) s += x[i] * x[i]; E[j] = 10 * log10(s / 160 + 1e-10); } const so = [...E].sort((a, b) => a - b), mx = so[floor(n * .97)], fo = so[floor(n * .1)], th = max(mx - 34, min(fo + 7, mx - 12)); let best = null, a = -1, z = -1; const G = []; for (let j = 0; j < n; j++) if (E[j] > th) { if (a >= 0 && j - z > 32) { G.push([a, z]); a = j; } if (a < 0) a = j; z = j; } if (a >= 0) G.push([a, z]); for (const g of G) { let s = 0; for (let j = g[0]; j <= g[1]; j++) s += 10 ** (E[j] / 10); if (!best || s > best[2]) best = [...g, s]; } if (!best || best[1] - best[0] < 12) return { muto: 1 }; const i0 = max(0, best[0] * 160 - 1600), i1 = min(x.length, best[1] * 160 + 1920), y = x.slice(i0, i1); let p2 = 0; for (const v of y) p2 = max(p2, abs(v)); for (let i = 0; i < y.length; i++) y[i] *= .7 / p2; return { y, da: i0, snr: mx - fo, dur: (best[1] - best[0]) / 100, pk }; }
export const ascoltaParola = (y, m) => { const q = fotogrammi(y), P = ascoltaRete(rete(), q.Z = norma(q), q.T, RETE.pr), F = fonemi(m); let B = null; for (const L of letture(F)) { const S = stati(L), r = allinea(P, q.T, S); if (r && (!B || r.sc > B.sc)) B = { F: L, S, ...r }; } return B && { q, P, S: B.S, al: B.al, F: B.F, it: intesa(P, q.T, B.S, B.al), sc: B.sc }; };
// due pareri insieme: una regola sui numeri misurati e una rete piccola che guarda il suono da dentro, senza i suoni vicini (così non può indovinare dalla parola)
const RI = { e: [2, 3, 4], o: [2, 3, 4], s: [2, 3, 4], z: [1, 2, 3, 4], c: [1, 2, 3, 4, 5], g: [1, 2, 3, 4, 5], gl: [1, 2, 3, 4, 5], d: [1, 2, 3, 4, 5] }, sciolti = {};
const tab = q => { const s = atob(q[2]), [n, m, , k] = q; return Array.from({ length: n }, (_, i) => Float32Array.from({ length: m }, (_, j) => (s.charCodeAt(i * m + j) << 24 >> 24) * k)); };
export function giudice(t, r, F, k) {
  const ini = t === 'd' && (k === 1 || F[k].sp), G = ini ? NUOVI.d1 : GIU[t], p = F[k].p, X = t === 'd' ? [...r.x, ...GR.map(c => c.includes(p) ? 1 : 0), F[k - 1]?.a ? 1 : 0, F[k + 1]?.a ? 1 : 0, k + 1 === F.length - 1 ? 1 : 0, ini ? 1 : 0, min(F.length, 12) / 12] : r.x, z = X.map((v, i) => max(-5, min(5, (v - G.m[i]) / G.s[i])));
  return pesa(ini ? 'd1' : t, G, z, r.v, RI[t]);
}
function pesa(t, G, z, V, righe) {
  let a = G.b, j = 0; for (const v of z) a += G.w[j++] * v; for (let i = 0; i < z.length; i++) for (let l = i; l < z.length; l++) a += G.w[j++] * z[i] * z[l]; if (!G.h) return 1 / (1 + exp(-a));
  const [A, B] = sciolti[t] ||= G.h.map(tab), u = [...z.map(v => v / 2)]; for (const i of righe) for (let l = i * 31; l < i * 31 + 31; l++) u.push(max(-2.54, min(2.54, V[l] / 2))); const h = lin(A, u).map(v => max(0, v)); return 1 / (1 + exp(-(.35 * max(-20, min(20, a)) + .65 * max(-20, min(20, lin(B, h)[0])))));
}
// i contrasti aggiunti dopo: stesso modo di decidere, ma le due letture si mettono a confronto alla pari
const zeta = (G, x) => x.map((v, i) => max(-5, min(5, (v - G.m[i]) / G.s[i])));
export const giudice2 = (t, r) => pesa('n_' + t, NUOVI[t], zeta(NUOVI[t], r.x), r.v, [1, 2, 3, 4, 5]);
// che suono sembra un pezzo, senza sapere quale dovrebbe essere → { a: probabilità, ... }
export function sembra(u) { const G = NUOVI.cls, [A, B] = sciolti.cls ||= G.h.map(tab), p = molla(lin(B, lin(A, [...u]).map(v => max(0, v)))); return Object.fromEntries(G.cl.map((c, i) => [c, p[i]])); }
// dove cade l'accento: una probabilità per vocale
export function accento(L) { const G = NUOVI.acc, [A, B] = sciolti.acc ||= G.h.map(tab); return molla(L.map(o => lin(B, lin(A, zeta(G, o.x)).map(v => max(0, v)))[0])); }
export const soglie = (t, F, k) => { const G = GIU[t], v = f => f && VO.includes(f.p[0]); return t === 'd' ? k === 1 || F[k].sp ? [NUOVI.d1.lo, NUOVI.d1.hi] : G.so[SO[F[k].p[0]]] : t === 's' ? G.so[v(F[k - 1]) && v(F[k + 1]) && !F[k].g ? 'vv' : 'altro'] : [G.lo, G.hi]; };
// x = campioni a 16.000 al secondo, m = parola segnata, u = uno di suoniDi(m). → { stato: muto | rumore | parola | incerto | giusto | sbagliato, ... }
export function esamina(x, m, u) {
  const R = ritaglia(x); if (R.muto) return { stato: 'muto' }; if (R.dur > 3.2) return { stato: 'lunga' }; const A = ascoltaParola(R.y, m); if (!A || A.it < GIU.intesa) return { stato: 'parola', it: A?.it }; const r = misure(A.q, A.P, A.F, u.k, u.t); if (!r) return { stato: 'parola' };
  const [lo, hi] = soglie(u.t, A.F, u.k), p = giudice(u.t, r, A.F, u.k), senti = p >= hi ? 1 : p <= lo ? 0 : null, s0 = R.da / SR, o = { p, senti, it: A.it, snr: R.snr, a: s0 + r.a * .01 + .008, b: s0 + r.b * .01 + .016, D: r.D * 10, dp: r.dp * 10, dn: r.dn * 10, tot: r.tot * 10, vm: r.vm, w: 'eo'.includes(u.t) ? dove(A.P, r.a, r.b, p, u.t) : null, bu: r.bu && { ...r.bu, da: s0 + r.bu.da / SR, a: s0 + r.bu.a / SR }, x: r.x, sicuro: senti === null ? 0 : max(p, 1 - p) };
  if (R.snr < (u.t === 'g' ? 22 : 14)) return { ...o, stato: 'rumore' }; return { ...o, stato: senti === null ? 'incerto' : u.y === null || senti === u.y ? 'giusto' : 'sbagliato' };
}
// ---- una vocale tenuta. Le bande medie dei fotogrammi con voce; con a, i, u della stessa persona si toglie ciò che è della sua bocca e del suo microfono
// probabilità delle sette vocali, conoscendo a, i, u di chi parla
function settebello(w, T) { const mu = w.map((_, i) => (T.a[i] + T.i[i] + T.u[i]) / 3), f = [...w.map((z, i) => (z - mu[i]) / 10), ...T.a.map((z, i) => (z - mu[i]) / 10), ...T.i.map((z, i) => (z - mu[i]) / 10)]; return molla(lin(VOCALI.w, lin(VOCALI.h, f).map(z => max(0, z)))); }
export function tenuta(x, T) {
  const R = ritaglia(x); if (R.muto) return { stato: 'muto' }; const q = fotogrammi(R.y), mx = max(...q.E), I = []; for (let t = 0; t < q.T; t++) if (q.E[t] > mx - 14 && q.V[t] > .55) I.push(t); if (I.length < 25) return { stato: q.E.filter(e => e > mx - 14).length > 60 ? 'rumore' : 'corta' }; const J = I.slice(floor(I.length * .2), Math.ceil(I.length * .8)), v = new Array(26).fill(0); for (const t of J) for (let b = 0; b < 26; b++) v[b] += q.M[t * 26 + b] / J.length; let d = 0; for (const t of J) { let s = 0, m = 0; for (let b = 2; b < 22; b++) m += (q.M[t * 26 + b] - v[b]) / 20; for (let b = 2; b < 22; b++) s += (q.M[t * 26 + b] - v[b] - m) ** 2; d += Math.sqrt(s / 20) / J.length; } const me = v.reduce((a, b) => a + b, 0) / 26, w = v.map(z => z - me); if (d > 7) return { stato: 'mossa', d }; if (!T) return { stato: 'ok', v: w.map(z => round(z * 10) / 10), d };
  const P = settebello(w, T), k = P.indexOf(max(...P)); return { stato: 'ok', senti: P[k] >= VOCALI.sg ? NV[k] : null, sicuro: P[k], w: Object.fromEntries(NV.map((n, i) => [n, P[i]])), d, a: R.da / SR + I[0] * .01, b: R.da / SR + I.at(-1) * .01 + .02 };
}
// le tre vocali di partenza devono somigliare a sé stesse, altrimenti si rifà → { a, i, u } o null
export const taraVoce = V => ['a', 'i', 'u'].every(v => { const P = settebello(V[v], V); return ({ a: 'aèò', i: 'ié', u: 'uó' })[v].split('').reduce((s, n) => s + P[NV.indexOf(n)], 0) > .5; }) ? V : null;
