// Le regole di Retrovie, senza disegno. Parte 0 in basso, parte 1 in alto: stesse regole per tutte e due.
import { N, VIC, ENTRO, dist, mappa, BOSCO, COLLE, ROCCIA, FIUME } from './mappa.js';
export const DT = .2, FINE = 600, RAG = 4, CAP = 2, CAPS = 2, CARICO = 6, ISOLA = 30, QUARTI = .67;
export const COSTO = { [0]: 3, [BOSCO]: 5, [COLLE]: 5, [FIUME]: 11 }, DEP = 18, DISTDEP = 3;
export const SCORTE = [{ p: 12, m: 12 }, { p: 9, m: 18 }, { p: 18, m: 7 }]; // pari, più munizioni, più pane
export const VEL = { squadra: .62, camion: 1.7, genio: 1.8 }, DANNO = 4.6;
const RIPARO = [1, .7, .72, 1, 1.15], { min, max } = Math;

export function nuova(seme, tipo) {
  const m = mappa(seme, tipo), s = { m, t: 0, O: Array(N).fill(-1), R: Array(N).fill(0), D: [], S: [], C: [], G: [], L: [[], []], M: [34, 34], iso: [0, 0], id: 1, esito: null, come: '', conto: [0, 1].map(() => ({ reparti: 0, persi: 0, casse: 0, camion: 0, strade: 0, depositi: 0, tagli: 0 })), storia: [], sv: seme % 2147483647 || 1 };
  prepara(s); m.ponti.forEach(i => { s.R[i] = 1; });
  for (const q of [0, 1]) {
    const st = m.S[q], pr = m.pr[q]; for (const i of [st, ...VIC[st]]) if (m.T[i] < ROCCIA) s.O[i] = q; s.D.push({ id: s.id++, q, i: st, p: 99, m: 99, st: 0, pr: 0, cap: 0, sp: 3, staz: 1 }); pr.forEach(i => { s.R[i] = 1; s.O[i] = q; }); deposito(s, q, pr[3]); s.D.at(-1).p = 10; s.D.at(-1).m = 10;
    for (let k = 0; k < 4; k++) camion(s, q, k * 1.4); s.G.push({ q, i: pr[3], da: pr[3], k: 1, via: [] });
  }
  s._.rev++; return s;
}
// ciò che non si salva: eventi, tabelle delle strade
export function prepara(s) { Object.defineProperty(s, '_', { value: { ev: [], rev: 1, fatto: 0, occ: null, reti: [null, null] }, enumerable: false, configurable: true, writable: true }); return s; }
export const clona = s => { const c = JSON.parse(JSON.stringify({ ...s, m: 0, storia: [] })); c.m = s.m; return prepara(c); };
const caso = s => { s.sv = s.sv * 48271 % 2147483647; return s.sv / 2147483647; };
const camion = (s, q, at = 0) => s.C.push({ id: s.id++, q, i: s.m.S[q], da: s.m.S[q], k: 1, via: [], car: null, job: null, t: at });
function deposito(s, q, i) { s.D.push({ id: s.id++, q, i, p: 0, m: 0, st: 0, pr: 0, cap: 0, sp: 2, nato: s.t }); s.R[i] = 1; for (const j of [i, ...VIC[i]]) if (s.m.T[j] < ROCCIA && s.O[j] < 0) s.O[j] = q; s._.rev++; }
export const dep = (s, id) => s.D.find(d => d.id === id), depIn = (s, i) => s.D.find(d => d.i === i), villa = (s, i) => s.m.V.find(v => v.i === i);
export const passa = (s, i) => s.m.T[i] < ROCCIA || (s.m.T[i] === FIUME && s.R[i]);
// ---------- strade ----------
export function reti(s) {
  const _ = s._; if (_.fatto === _.rev) return _.reti; _.fatto = _.rev; _.reti = [0, 1].map(q => {
    const D = new Map(), da = src => { let F = D.get(src); if (F) return F; F = new Int16Array(N).fill(-1); if (s.R[src] && s.O[src] === q) { F[src] = 0; const Q = [src]; for (const i of Q) for (const j of VIC[i]) if (F[j] < 0 && s.R[j] && s.O[j] === q) { F[j] = F[i] + 1; Q.push(j); } } D.set(src, F); return F; };
    return { da, casa: da(s.m.S[q]) };
  }); return _.reti;
}
export const unito = (s, q, i) => reti(s)[q].casa[i] >= 0;
export const ville = (s, q, k) => s.m.V.filter(v => v.k === k && s.O[v.i] === q && unito(s, q, v.i)).length;
export const entrata = (s, q) => .8 + .35 * ville(s, q, 'segheria'), parco = (s, q) => 4 + 2 * ville(s, q, 'rimessa');
export const costoCasella = (s, i) => s.R[i] ? 0 : COSTO[s.m.T[i]] ?? 99;
export const buona = (s, q, i) => (s.O[i] === q || s.O[i] < 0) && s.m.T[i] !== ROCCIA;
// la strada che passa per i punti dati, scegliendo da sé il terreno più comodo
export function traccia(s, q, P) {
  const G = [P[0]]; if (!buona(s, q, P[0])) return null; for (let k = 1; k < P.length; k++) { const a = G.at(-1), b = P[k]; if (a === b) continue; if (!buona(s, q, b)) return null; const v = tratto(s, q, a, b); if (!v) return null; G.push(...v.slice(1)); }
  const U = [], v = new Map(); for (const i of G) { if (v.has(i)) { const k = v.get(i); U.splice(k + 1).forEach(x => v.delete(x)); } else { v.set(i, U.length); U.push(i); } } return U;
}
export function tratto(s, q, a, b, extra) {
  const D = new Float32Array(N).fill(1e9), pr = new Int16Array(N).fill(-1), F = new Set([a]); D[a] = 0; while (F.size) { let i = -1; for (const x of F) if (i < 0 || D[x] < D[i]) i = x; F.delete(i); if (i === b) break; for (const j of VIC[i]) { if (!buona(s, q, j)) continue; const c = D[i] + .6 + costoCasella(s, j) + (extra ? extra[j] : 0); if (c < D[j] - 1e-6) { D[j] = c; pr[j] = i; F.add(j); } } } if (D[b] > 1e8) return null; const R = [b]; while (R[0] !== a) R.unshift(pr[R[0]]); return R;
}
export const costoVia = (s, via) => via.reduce((a, i) => a + costoCasella(s, i), 0);
export function noDeposito(s, q, i) { if (!buona(s, q, i)) return 'Qui non si può: il terreno è dell’altra parte.'; if (s.m.T[i] === FIUME) return 'Sul ponte non si monta un deposito.'; if (villa(s, i)) return 'Qui c’è già un edificio.'; if (s.D.some(d => d.q === q && dist(d.i, i) < DISTDEP) || s.L[q].some(l => l.k === 'dep' && dist(l.i, i) < DISTDEP)) return 'C’è già un deposito vicino.'; return ''; }
// ---------- ordini ----------
export function ordinaStrada(s, q, via, conDep) { if (!via || !s.R[via[0]] && !s.L[q].some(l => l.i === via[0])) return 0; let n = 0; for (const i of via) if (!s.R[i] && !s.L[q].some(l => l.i === i && l.k === 'via')) { s.L[q].push({ k: 'via', i }); n++; } const f = via.at(-1); if (conDep && !noDeposito(s, q, f)) { s.L[q].push({ k: 'dep', i: f }); n++; } return n; }
export function ordinaDeposito(s, q, i) { if (noDeposito(s, q, i)) return 0; s.L[q].push({ k: 'dep', i }); return 1; }
export const sospendi = (s, q) => { s.L[q] = []; };
export function smonta(s, q, id) { const d = dep(s, id); if (!d || d.q !== q || d.staz) return 0; s.D = s.D.filter(e => e !== d); s.M[q] += DEP / 2; s._.ev.push({ k: 'smonta', i: d.i, q }); return 1; }
export const imposta = (s, q, id, st) => { const d = dep(s, id); if (d && d.q === q) d.st = st; }, precedenza = (s, q, id) => { const d = dep(s, id); if (!d || d.q !== q) return; const v = d.pr ? 0 : 1; s.D.forEach(e => { if (e.q === q) e.pr = 0; }); d.pr = v; };
// ---------- un passo ----------
const avanza = (e, v) => { if (e.k < 1) e.k = min(1, e.k + v * DT); return e.k >= 1; };
export function passo(s) {
  if (s.esito !== null) return; const _ = s._, ev = _.ev = []; s.t += DT; const tk = Math.round(s.t / DT), occ = _.occ = Array(N).fill(null); for (const e of s.S) occ[e.i] = e; const dm = _.dm = new Uint8Array(N); for (const d of s.D) dm[d.i] = 1; const ord = tk & 1 ? [0, 1] : [1, 0];
  for (const q of ord) { s.M[q] = min(120, s.M[q] + entrata(s, q) * DT); genio(s, q, ev); } for (const q of ord) if (tk % 3 === 0) smista(s, q);
  for (const c of s.C) guida(s, c, ev); s.C = s.C.filter(c => !c.via_);
  for (const q of ord) { const n = s.C.filter(c => c.q === q).length; if (n < parco(s, q)) { s['r' + q] = (s['r' + q] || 0) + DT; if (s['r' + q] > 14) { s['r' + q] = 0; camion(s, q); ev.push({ k: 'camion', q }); } } }
  // reparti: escono dai depositi, si muovono, sparano, mangiano
  for (const d of s.D) { if ((d.sp -= DT) > 0) continue; const n = s.S.filter(e => e.casa === d.id).length; if (n >= (d.staz ? CAPS : CAP) || d.p < 5 || d.m < 2) { d.sp = .6; continue; } const c = [d.i, ...VIC[d.i]].find(i => !occ[i] && passa(s, i) && s.O[i] === d.q); if (c === undefined) { d.sp = 1; continue; } if (!d.staz) { d.p -= 5; d.m -= 2; } d.sp = d.staz ? 20 : 7; const e = { id: s.id++, q: d.q, i: c, da: d.i, k: c === d.i ? 1 : 0, h: 100, am: 3, ci: 3, casa: d.id, fer: 0, tf: 99, meta: c, b: 0 }; s.S.push(e); occ[c] = e; s.conto[d.q].reparti++; ev.push({ k: 'nuovo', i: d.i, q: d.q }); }
  const L = tk & 1 ? s.S : [...s.S].reverse(), colpi = []; for (const e of L) reparto(s, e, occ, tk, colpi, ev);
  for (const [e, d] of colpi) e.h -= d; for (const e of s.S) if (e.h <= 0) { occ[e.i] = null; s.conto[e.q].persi++; ev.push({ k: 'cade', i: e.i, q: e.q }); } s.S = s.S.filter(e => e.h > 0);
  terra(s, occ, ev, tk); if (tk % 50 === 1) s.storia.push([0, 1].map(q => forza(s, q)));
  // stazione isolata
  for (const q of ord) { const R = reti(s)[q].casa, ok = s.D.some(d => d.q === q && !d.staz && R[d.i] >= 0); s.iso[q] = ok ? max(0, s.iso[q] - 2 * DT) : s.iso[q] + DT; }
  const a = s.iso[0] >= ISOLA, b = s.iso[1] >= ISOLA; if (s.esito === null && (a || b)) { s.esito = a && b ? 2 : a ? 1 : 0; s.come = 'isolata'; }
  if (s.esito === null && tk % 5 === 0 && s.t > 60) { const x = terre(s, 0), y = terre(s, 1); if (max(x, y) >= campo(s) * QUARTI) { s.esito = x > y ? 0 : 1; s.come = 'ceduto'; } }
  if (s.esito === null && s.t >= FINE) { const x = punti(s, 0), y = punti(s, 1); s.esito = Math.abs(x - y) < 3 ? 2 : x > y ? 0 : 1; s.come = 'tregua'; }
}
export const forza = (s, q) => Math.round(s.S.reduce((a, e) => a + (e.q === q ? e.h : 0), 0)), terre = (s, q) => s.O.reduce((a, o) => a + (o === q), 0);
export const campo = s => s._.campo ??= s.m.T.reduce((a, v) => a + (v < ROCCIA), 0);
export const punti = (s, q) => { const R = reti(s)[q].casa; return terre(s, q) + 8 * s.D.filter(d => d.q === q && !d.staz && R[d.i] >= 0).length + 8 * s.m.V.filter(v => s.O[v.i] === q && R[v.i] >= 0).length; };
// il genio: apre le strade una casella alla volta e monta i depositi
function genio(s, q, ev) {
  const g = s.G[q], L = s.L[q]; if (!avanza(g, VEL.genio)) return; while (L.length && (L[0].k === 'via' && s.R[L[0].i] || !buona(s, q, L[0].i) || L[0].k === 'dep' && noDeposito({ ...s, L: [[], []] }, q, L[0].i))) { L.shift(); g.via = []; g.la = 0; }
  const l = L[0]; g.la = 0; if (!l) return; if (l.k === 'via' && !VIC[l.i].some(j => unito(s, q, j))) { L.shift(); return; }
  const vic = l.k === 'dep' ? g.i === l.i : dist(g.i, l.i) <= 1; if (!vic) { const F = passi(s, l.i, q, l.k === 'dep' ? 0 : 1); let b = -1; for (const j of VIC[g.i]) if (F[j] >= 0 && (F[j] < F[g.i] || F[g.i] < 0) && (b < 0 || F[j] < F[b])) b = j; if (b < 0) { if (F[g.i] < 0) { g.i = g.da = s.m.S[q]; g.k = 1; } else L.shift(); return; } g.da = g.i; g.i = b; g.k = 0; return; }
  const c = l.k === 'dep' ? DEP : costoCasella(s, l.i); g.la = 1; l.f = l.f || 0; const tt = l.k === 'dep' ? 5 : .5 + c * .22, p = min(DT / tt, 1 - l.f, s.M[q] / c); g.attesa = p < DT / tt * .9 && l.f < .95; s.M[q] -= p * c; l.f += p; if (l.f < .999) return;
  L.shift(); g.la = 0; if (l.k === 'via') { s.R[l.i] = 1; if (s.O[l.i] < 0) s.O[l.i] = q; s._.rev++; s.conto[q].strade++; ev.push({ k: 'strada', i: l.i, q }); } else { deposito(s, q, l.i); s.conto[q].depositi++; ev.push({ k: 'deposito', i: l.i, q }); }
}
// distanza a piedi (per il genio: su terreno non altrui)
function passi(s, a, q, ferma) { const F = new Int16Array(N).fill(-1); F[a] = 0; const Q = [a]; for (const i of Q) for (const j of VIC[i]) if (F[j] < 0 && passa(s, j) && s.O[j] !== 1 - q) { F[j] = F[i] + 1; Q.push(j); } return F; }
// i camion fermi scelgono il viaggio che serve di più
export const posto = (d, k) => max(0, SCORTE[d.st][k] - d[k]);
function smista(s, q) {
  const N_ = reti(s)[q], D = s.D.filter(d => d.q === q && !d.staz && N_.casa[d.i] >= 0), arr = {}; for (const c of s.C) if (c.q === q && c.job) { const k = c.job.d + c.job.k; arr[k] = (arr[k] || 0) + CARICO; }
  const F = [{ i: s.m.S[q], p: 1e9 }, ...s.m.V.filter(v => v.k === 'mulino' && s.O[v.i] === q && N_.casa[v.i] >= 0 && (v.p ??= 0, 1)).map(v => ({ i: v.i, p: s['g' + v.i] || 0, v }))]; for (const v of F) if (v.v) s['g' + v.i] = v.p = min(18, v.p + .26 * DT * 3);
  for (const c of s.C) {
    if (c.q !== q || c.job || c.k < 1 || c.t > 0) continue; const da = N_.da(c.i); if (da[s.m.S[q]] < 0) continue; let b = null, bs = 0; for (const d of D) for (const k of ['p', 'm']) { const cap = SCORTE[d.st][k], man = cap - d[k] - (arr[d.id + k] || 0); if (man < 3) continue; const urg = man / cap * (d.pr ? 2.4 : 1) * (d[k] < 3 ? 1.5 : 1); for (const f of F) { if (f.v && (k === 'm' || f.p < CARICO)) continue; const v = da[f.i] + N_.da(f.i)[d.i], p = urg / (v + 6); if (p > bs) { bs = p; b = { d: d.id, k, da: f.i, v: f.v }; } } }
    if (!b) { if (c.i !== s.m.S[q] && s.t % 4 < .7) strada(s, c, s.m.S[q]); continue; } if (b.v) { const f = F.find(f => f.i === b.da); f.p -= CARICO; s['g' + b.da] = f.p; delete b.v; } c.job = b; arr[b.d + b.k] = (arr[b.d + b.k] || 0) + CARICO; strada(s, c, b.da);
  }
}
function strada(s, c, a) { const F = reti(s)[c.q].da(a); if (F[c.i] < 0) return false; const v = []; let i = c.i; while (i !== a) { i = VIC[i].find(j => F[j] >= 0 && F[j] === F[i] - 1); v.push(i); } c.via = v; c.rv = s._.rev; return true; }
function guida(s, c, ev) {
  if (s.O[c.i] !== c.q && c.k > .4) { c.via_ = 1; s.conto[c.q].camion++; ev.push({ k: 'preso', i: c.i, q: c.q }); return; } if (c.t > 0) { c.t -= DT; if (c.t <= 0) { if (c.carica) { c.car = { k: c.job.k, n: CARICO }; c.carica = 0; } else if (c.scarica) { const d = c.job && dep(s, c.job.d); if (d) { d[c.car.k] = min(24, d[c.car.k] + c.car.n); s.conto[c.q].casse += c.car.n; ev.push({ k: 'scarico', i: d.i, q: c.q, c: c.car.k }); } c.car = null; c.job = null; c.scarica = 0; } } return; }
  if (!avanza(c, VEL.camion)) return; const j = c.job; if (j) { const d = dep(s, j.d); if (!d) { c.job = null; c.via = []; c.car = null; return; } const a = c.car ? d.i : j.da; if (c.i === a) { c.t = 1.4; if (c.car) c.scarica = 1; else c.carica = 1; c.via = []; return; } if (!c.via.length || c.via.at(-1) !== a || c.rv !== s._.rev) { if (!strada(s, c, a)) { c.via = []; c.fe = (c.fe || 0) + DT; if (c.fe > 8) { c.fe = 0; c.job = null; c.car = null; } return; } c.fe = 0; } }
  const n = c.via[0]; if (n === undefined) return; if (!s.R[n] || s.O[n] !== c.q) { c.via = []; return; } c.via.shift(); c.da = c.i; c.i = n; c.k = 0;
}
// ---------- i reparti decidono da soli ----------
export const rifornito = (s, e) => { const d = dep(s, e.casa); return d && dist(d.i, e.i) <= RAG + 1 ? d : null; };
function reparto(s, e, occ, tk, colpi, ev) {
  const T = s.m.T, d = rifornito(s, e), f = avanza(e, VEL.squadra * (T[e.i] === BOSCO || T[e.i] === COLLE ? .7 : 1)); e.tf = min(99, e.tf + DT);
  if (d) { for (const [a, b] of [['ci', 'p'], ['am', 'm']]) if (e[a] < 3 && d[b] > 0) { const n = min(.5 * DT, d[b]); if (!d.staz) d[b] -= n; e[a] += n; } }
  e.ci -= .05 * DT; if (e.ci <= 0) { e.ci = 0; e.h -= 1.1 * DT; if (e.h <= 0) colpi.push([e, 0]); } else if (e.h < 100) { const v = e.tf > 4 ? 2.2 : .5; e.h = min(100, e.h + v * DT); e.ci -= v * .012 * DT; }
  if (!f) { e.fer = 0; return; } e.fer += DT;
  // si spara a chi è accanto
  let b = null; for (const j of VIC[e.i]) { const o = occ[j]; if (o && o.q !== e.q && (!b || o.h < b.h - 8 || o.id === e.b && o.h < b.h + 8)) b = o; } if (b) { e.b = b.id; e.tf = 0; b.tf = 0; const a = e.am > .05; if (a) e.am -= .34 * DT; colpi.push([b, DANNO * DT * (a ? 1 : .22) * (.55 + .45 * e.h / 100) * RIPARO[T[b.i]] * (b.fer > 5 ? .78 : 1) * (.8 + .4 * caso(s))]); if (tk % 5 === e.id % 5) ev.push({ k: 'sparo', i: e.i, a: b.i, q: e.q, v: a }); } else e.b = 0;
  if (tk % 5 !== e.id % 5) return; if (e.rit && e.h > 78) e.rit = 0; if (!e.rit && e.h < 32) e.rit = 1; if (!d || e.casa !== d.id) casaNuova(s, e);
  const casa = dep(s, e.casa), meta = scegli(s, e, casa, occ, b); e.meta = meta; if (meta === e.i) return; const n = verso(s, e, meta, occ); if (n < 0) return; const o = occ[n]; if (o) { if (o.q !== e.q || o.k < 1 || o.sc > s.t || (o.b && e.h < o.h + 10)) return; o.da = o.i; o.i = e.i; o.k = 0; o.sc = s.t + 4; e.sc = s.t + 4; occ[e.i] = o; } else occ[e.i] = null; e.da = e.i; e.i = n; e.k = 0; e.fer = 0; occ[n] = e;
}
function casaNuova(s, e) { let b = null, bd = 99; for (const d of s.D) if (d.q === e.q && d.id !== e.casa) { const n = s.S.filter(o => o.casa === d.id).length, k = dist(d.i, e.i) + (n >= CAP ? 4 : 0); if (k < bd) { bd = k; b = d; } } const c = dep(s, e.casa); if (b && (!c || dist(c.i, e.i) > RAG + 3 && bd < dist(c.i, e.i))) e.casa = b.id; }
const VD = new Float32Array(N);
function verso(s, e, meta, occ) { // primo passo della strada più corta a piedi, evitando i compagni fermi
  if (dist(e.i, meta) === 1 && !occ[meta]) return meta; const D = VD.fill(1e9), Q = [[meta]]; D[meta] = 0; giro: for (let k = 0; k < 90 && k < Q.length; k++) for (const i of Q[k] || []) { if (D[i] < k - .5) continue; if (i === e.i) break giro; for (const j of VIC[i]) { if (!passa(s, j)) continue; const o = occ[j]; if (o && o.q !== e.q && j !== e.i) continue; const c = D[i] + (o && j !== e.i ? 3 : 1); if (c < D[j]) { D[j] = c; (Q[c] ||= []).push(j); } } }
  let b = -1, v = 1e8; for (const j of VIC[e.i]) if (D[j] < 1e8 && passa(s, j) && !(occ[j] && occ[j].q !== e.q)) { const c = D[j] + (occ[j] ? 3 : 0); if (c < v) { v = c; b = j; } } return b;
}
function scegli(s, e, casa, occ, nem) {
  if (!casa) return e.i; if (e.rit) return dist(e.i, casa.i) <= 1 ? e.i : casa.i; if (nem && (e.h > 45 || !VIC[e.i].some(j => occ[j]?.q === e.q))) return e.i; const st = casa.st, sc = e.am < .3 && casa.m < .5 && !casa.staz; let b = e.i, bs = -99; const q = e.q, R = casa.staz ? 3 : RAG;
  // i nemici vicini contano una volta sola
  const A = [], B = []; for (const o of s.S) if (dist(o.i, casa.i) <= R + 2) (o.q === q ? A : B).push(o);
  for (const i of ENTRO[R][casa.i]) {
    if (!passa(s, i)) continue; if (occ[i] && occ[i] !== e && occ[i].fer > 1) continue; const o = s.O[i], di = dist(i, e.i); let v = 0; const ed = s._.dm[i], vi = _vil(s, i);
    if (o === q) { v = .2; let min_ = 9; for (const n of B) min_ = min(min_, dist(n.i, i)); if (min_ <= 2) v += (s.R[i] ? 4 : 1.5) + (ed ? 3 : 0) + (st === 2 ? 1 : 0); } else if (o < 0) v = 2.4 + (vi ? 5 : 0); else { v = 2.6 + (s.R[i] ? 3.4 : 0) + (vi ? 4 : 0) + (ed ? 8 : 0); if (st === 2) v -= 2.2; if (st === 1) v += .8; }
    if (sc && o !== q) v -= 4; let per = 0, aiu = 0; if (B.length) for (const n of B) if (dist(n.i, i) <= 1) per += n.h / 100 * (n.am > .1 ? 1 : .3); if (per) { for (const n of A) if (n !== e && dist(n.i, i) <= 2) aiu += n.h / 100; v -= max(0, per - (.5 + e.h / 100 * .6 + aiu * .6)) * (st === 1 ? 1.4 : st === 2 ? 3.4 : 2.4); if (per && aiu + 1 > per) v += 1.2; }
    for (const n of A) { if (n === e) continue; const k = dist(n.meta, i); if (!k) v -= 3; else if (k === 1) v -= .5; } if (i === e.meta) v += .9; if (s.m.T[i] === BOSCO || s.m.T[i] === COLLE) v += .4; v -= di * .55; if (v > bs) { bs = v; b = i; }
  }
  // niente da fare qui: si passa a un deposito più avanti
  if (bs < .8 && !B.length) { e.oz = (e.oz || 0) + 1; if (e.oz > 5) { e.oz = 0; const op = s.m.S[1 - q], N_ = reti(s)[q]; let c = null, cd = dist(casa.i, op); for (const d of s.D) if (d.q === q && d !== casa && !d.staz && dist(d.i, casa.i) <= 8 && N_.casa[d.i] >= 0) { const n = s.S.filter(o => o.casa === d.id).length, x = dist(d.i, op) + n; if (n < CAP && x < cd + 2 && (!c || x < cd)) { c = d; cd = x; } } if (c && !casa.staz) e.casa = c.id; } } else e.oz = 0; return b;
}
const _vil = (s, i) => { for (const v of s.m.V) if (v.i === i) return true; return false; };
// il terreno passa a chi lo tiene; una strada persa taglia tutto ciò che sta oltre
function terra(s, occ, ev, tk) {
  const pr = (i, q) => { if (s.O[i] === q || depIn(s, i)) return; const v = s.O[i]; s.O[i] = q; if (s.R[i]) { s._.rev++; if (v === 1 - q) { s.conto[q].tagli++; ev.push({ k: 'taglio', i, q }); } } if (_vil(s, i)) ev.push({ k: 'villa', i, q }); };
  for (const e of s.S) { if (e.k < 1) continue; pr(e.i, e.q); if (e.fer > 1.6) for (const j of VIC[e.i]) { if (s.O[j] === e.q || s.m.T[j] === ROCCIA || occ[j]) continue; if (!VIC[j].some(k => occ[k] && occ[k].q !== e.q)) pr(j, e.q); } }
  for (const d of s.D) { const o = occ[d.i]; if (o && o.q !== d.q && o.k >= 1) { d.cap += DT / (d.staz ? 8 : 3.5); if (d.cap >= 1) { if (d.staz) { s.esito = o.q; s.come = 'presa'; } else { s.D = s.D.filter(e => e !== d); o.am = o.ci = 3; o.h = min(100, o.h + 20); s.O[d.i] = o.q; s._.rev++; ev.push({ k: 'depPreso', i: d.i, q: d.q }); } return; } } else d.cap = max(0, d.cap - DT); }
}
