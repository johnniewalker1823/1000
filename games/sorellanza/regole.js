// Dodici madri: il motore, senza disegno. Stirpi, doti, case, sorelle, profezie, il passare delle generazioni.
// Lo stato è JSON; ogni caso esce da s.sd, così una partita ripresa continua uguale.
import { CASE, NOMI, NOMI_ORDINE, NOMI_MINORI, INDOLI } from './nomi.js';
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const TURNI = 12, ORDINE = 7, MINORI = 8, NC = 7;
// rec: servono due copie (una da ogni genitore); altrimenti ne basta una
export const DOTI = [{ id: 'presagio', rec: 1 }, { id: 'timbro', rec: 0 }, { id: 'memoria', rec: 1 }, { id: 'tempra', rec: 0 }, { id: 'quiete', rec: 0 }], ND = 5;
export const ARTI = ['osservare', 'timbro', 'veleno', 'memoria', 'diplomazia', 'spada'];
export const RUOLI = ['consigliera', 'veritiera', 'balia'];
export const GESTI = 4;
/* ---- il caso ---- */
export function caso(s) {
  const r = () => { s.sd = (s.sd + 0x6D2B79F5) | 0; let t = Math.imul(s.sd ^ (s.sd >>> 15), 1 | s.sd); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.int = (a, b) => a + Math.floor(r() * (b - a + 1)); r.pick = L => L[Math.floor(r() * L.length)]; r.mix = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = r.int(0, i); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  return r;
}
/* ---- il sangue ---- */
export const copie = (p, l) => p.G[l][0] + p.G[l][1];
export const esprime = (p, l) => DOTI[l].rec ? copie(p, l) === 2 : copie(p, l) > 0;
export const doti = p => DOTI.map((_, l) => l).filter(l => esprime(p, l));
// sei punti della salute: ogni capostipite porta copie solo sue; una su tre è guasta, ma fa danno solo se si ereditano due copie identiche
export const guasta = e => (Math.imul(e, 2654435761) >>> 8) % 100 < 35;
export const mali = p => p.H.filter(([a, b]) => a === b && guasta(a)).length;
// il volto: tratti misurabili, due copie ciascuno, che si sommano; occhi e capelli invece hanno copie che vincono sulle altre
export const TRATTI = ['fronte', 'arcata', 'radice', 'naso', 'gobba', 'punta', 'labbroS', 'labbroI', 'mento', 'mascella', 'occhio', 'ciglia', 'collo', 'pelle'], NT = TRATTI.length;
export const tratto = (p, i) => (p.T[i][0] + p.T[i][1]) / 2;
export const occhi = p => Math.max(...p.O), capelli = p => Math.max(...p.K); // 0 grigi 1 verdi 2 bruni · 0 biondi 1 rossi 2 castani 3 neri
export const SPIE = ['anello', 'gola', 'manica', 'labbra', 'pugno', 'respiro'];
export const spia = p => SPIE[Math.min(...p.S)]; // il segno che scappa a chi mente: si eredita, il primo dell’elenco vince
let _s; const nuovoId = s => s.P.length;
function fondatore(s, r, c, g, f, o = {}) {
  const F = o.freq || s.freq[c] || s.freq[MINORI], casa = CASE[c]?.volto || r.mix(CASE.slice(0, NC))[0].volto, mis = o.sparso ?? 3;
  const e = () => s.et = (s.et || 1) + 1;
  return { i: nuovoId(s), n: o.n || nome(s, r, c, f), f, g, c, p: null, G: DOTI.map((_, l) => [r() < F[l] ? 1 : 0, r() < F[l] ? 1 : 0]), H: Array.from({ length: 6 }, () => [e(), e()]), T: TRATTI.map((_, i) => [0, 1].map(() => clamp((casa.t[i] || 0) + r.int(-mis, mis), -9, 9))), O: [r.pick(casa.o), r.pick(casa.o)], K: [r.pick(casa.k), r.pick(casa.k)], S: [r.int(0, 5), r.int(0, 5)], m: r.int(0, 5), vo: r.int(0, 2), ab: r.int(0, 10), st: 0 };
}
function nome(s, r, c, f) {
  const L = c === ORDINE ? NOMI_ORDINE : c === MINORI ? NOMI_MINORI[f] : NOMI[c][f], k = c + '/' + f + '/', N = s.nomi, min = Math.min(...L.map(n => N[k + n] || 0)), n = r.pick(L.filter(n => (N[k + n] || 0) === min)); N[k + n] = min + 1;
  return min ? n + ' ' + ['', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][min] : n;
}
export function figlio(s, r, pa, ma, casa, g, vero = pa) {
  const da = (A, B) => [r.pick(A), r.pick(B)], f = r() < .5 ? 1 : 0, muta = v => r() < .12 ? clamp(v + r.int(-2, 2), -9, 9) : v;
  return { i: nuovoId(s), n: nome(s, r, casa, f), f, g, c: casa, p: [pa.i, ma.i], ...(vero !== pa ? { v: vero.i } : {}), G: DOTI.map((_, l) => da(vero.G[l], ma.G[l])), H: vero.H.map((_, i) => da(vero.H[i], ma.H[i])), T: TRATTI.map((_, i) => da(vero.T[i], ma.T[i]).map(muta)), O: da(vero.O, ma.O), K: da(vero.K, ma.K), S: da(vero.S, ma.S), m: r() < .35 ? r.pick([pa.m, ma.m]) : r.int(0, 5), vo: r.int(0, 2), ab: r.int(0, 10), st: 0 };
}
// parentela: probabilità che due copie prese a caso siano la stessa. vera: con i padri veri, altrimenti con quelli scritti nei registri
const MK = new WeakMap();
export function parentela(s, a, b, vera = false) { const n = vera ? -1 : s.P.reduce((t, p) => t + (p.vk ? 1 : 0), 0); let z = MK.get(s); if (!z) MK.set(s, z = {}); const k = vera ? 'v' : 'd'; if (!z[k] || z[k].n !== n) z[k] = { n, M: new Map() }; return pk(s.P, a, b, vera, z[k].M); }
function pk(P, a, b, vera, M) {
  const A = P[a], B = P[b]; if (a !== b && (A.p ? 0 : 1) + (B.p ? 0 : 1) === 2) return 0; if (a === b && !A.p) return .5;
  let x = A, y = B; if (x.g > y.g || (x.g === y.g && x.i > y.i)) [x, y] = [y, x]; if (a !== b && !y.p) { if (x.g < y.g || !x.p) return 0; [x, y] = [y, x]; }
  const k = x.i * 8192 + y.i, m = M.get(k); if (m !== undefined) return m; const v = a === b ? .5 + .5 * pk(P, padre(A, vera), A.p[1], vera, M) : .5 * (pk(P, x.i, padre(y, vera), vera, M) + pk(P, x.i, y.p[1], vera, M)); M.set(k, v); return v;
}
export const padre = (p, vera) => vera && p.v !== undefined ? p.v : p.vk && p.v !== undefined ? p.v : p.p[0];
export const rischio = F => 1 - Math.pow(1 - F * .35, 6);
/* ---- ciò che si sa del sangue: i registri fanno i conti con quel che si vede e con gli esami ---- */
const TR = (() => { const T = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const x = a / 2, y = b / 2; T.push([(1 - x) * (1 - y), x * (1 - y) + y * (1 - x), x * y].map(v => v * .994 + .002)); } return T; })();
const norm = v => { const t = v[0] + v[1] + v[2] || 1; return [v[0] / t, v[1] / t, v[2] / t]; };
const MEM = new WeakMap();
export function sangue(s) { let h = s.t * 7 + s.P.length * 131; for (const p of s.P) h = (Math.imul(h, 31) + (p.es ? 2 : 0) + (p.vk ? 1 : 0)) | 0; const m = MEM.get(s); if (m?.[0] === h) return m[1]; const o = calcola(s); MEM.set(s, [h, o]); return o; }
function calcola(s) {
  const P = s.P, n = P.length, FAM = P.filter(p => p.p).map(p => [padre(p), p.p[1], p.i]), dove = Array.from({ length: n }, () => []); FAM.forEach((f, k) => f.forEach((v, j) => dove[v].push([k, j]))); const out = P.map(() => []);
  for (let l = 0; l < ND; l++) {
    const base = P.map(p => { let v; if (p.es) { v = [0, 0, 0]; v[copie(p, l)] = 1; return v; } if (p.p) v = [1, 1, 1]; else { const q = (s.freq[p.c] || s.freq[MINORI])[l]; v = [(1 - q) ** 2, 2 * q * (1 - q), q * q]; } if (p.st !== 3 && p.g <= s.t) { const e = esprime(p, l); v = v.map((x, k) => (DOTI[l].rec ? k === 2 : k > 0) === e ? x : 0); } return v; });
    let M = FAM.map(() => [[1, 1, 1], [1, 1, 1], [1, 1, 1]]);
    const verso = (v, salta) => { const b = base[v].slice(); for (const [k, j] of dove[v]) if (k !== salta) for (let i = 0; i < 3; i++) b[i] *= M[k][j][i]; return norm(b); };
    for (let it = 0; it < 9; it++) M = FAM.map((f, k) => { const [a, b, c] = f.map(v => verso(v, k)), A = [0, 0, 0], B = [0, 0, 0], C_ = [0, 0, 0]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const t = TR[i * 3 + j]; for (let z = 0; z < 3; z++) { const w = t[z]; A[i] += w * b[j] * c[z]; B[j] += w * a[i] * c[z]; C_[z] += w * a[i] * b[j]; } } return [norm(A), norm(B), norm(C_)]; });
    for (let i = 0; i < n; i++) out[i][l] = verso(i, -1);
  }
  return out;
}
// probabilità delle copie nei figli, da ciò che si sa dei due
export const prole = (A, B) => DOTI.map((_, l) => { const v = [0, 0, 0]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = i / 2, y = j / 2, w = A[l][i] * B[l][j]; v[0] += w * (1 - x) * (1 - y); v[1] += w * (x * (1 - y) + y * (1 - x)); v[2] += w * x * y; } return v; });
export const avra = v => v.map((x, l) => DOTI[l].rec ? x[2] : x[1] + x[2]);
export const luce = v => v.reduce((a, x, l) => a + (DOTI[l].rec ? x[1] * .45 + x[2] : x[1] * .9 + x[2]), 0) / ND;
// i registri si contraddicono: con questi due genitori un figlio così non può nascere
export function stona(s, p) { if (!p.p || p.vk || p.st === 3 || p.g > s.t) return false; const a = s.P[p.p[0]], b = s.P[p.p[1]]; if (occhi(p) > Math.max(occhi(a), occhi(b)) || capelli(p) > Math.max(capelli(a), capelli(b))) return true; return DOTI.some((d, l) => d.rec ? (esprime(a, l) && esprime(b, l) && !esprime(p, l)) || (p.es && a.es && (copie(p, l) === 2 && copie(a, l) === 0)) : esprime(p, l) && !esprime(a, l) && !esprime(b, l)); }
/* ---- chi c’è ---- */
export const viva = p => p.st === 0; // 0 in vita 1 morta 2 perduta (fuga, esilio) 3 morta bambina
export const eta = (s, p) => p.et ?? p.fin ?? clamp(23 + (s.t - p.g) * 25 + p.i % 5, 20, 90);
export const generazione = (s, g = s.t) => s.P.filter(p => p.g === g && p.st !== 3);
export const sorella = (s, i) => s.sor.find(x => x.p === i);
export const liberi = s => generazione(s).filter(p => viva(p) && p.sp === undefined && !(s.madre === p.i));
export const erede = (s, c, g = s.t) => s.P.find(p => p.g === g && p.c === c && viva(p) && !p.or && !(p.sp !== undefined && p.casa !== c));
export function sovrano(s, c) { const L = s.P.filter(p => p.g === s.t - 1 && viva(p) && p.reg === c); return L[0] || s.P.find(p => p.g === s.t - 1 && viva(p) && p.c === c && !p.or) || erede(s, c); }
export const presenti = (s, c) => s.sor.filter(x => x.ru && x.ru.c === c && viva(s.P[x.p]));
export const ha = (s, c, r) => presenti(s, c).find(x => x.ru.r === r);
export const spose = (s, c) => s.P.filter(p => p.or && p.sp !== undefined && p.casa === c && viva(p) && p.g >= s.t - 1);
export const antenati = (s, i, vera = true) => { const M = new Map(), q = [[i, 0]]; while (q.length) { const [k, d] = q.shift(), p = s.P[k]; if (!p.p) continue; for (const z of [padre(p, vera), p.p[1]]) if (!M.has(z)) { M.set(z, d + 1); q.push([z, d + 1]); } } return M; };
export const discendenti = (s, i) => { const S = new Set([i]); for (const p of s.P) if (p.p && (S.has(padre(p, true)) || S.has(p.p[1]) || S.has(p.p[0]))) S.add(p.i); S.delete(i); return S; };
/* ---- inizio ---- */
export function nuova(seme, liv = 1) {
  const s = { v: 1, sd: seme | 0, liv, t: 1, P: [], C: [], rel: [], nomi: {}, sor: [], prof: [], ferite: [], cure: [], madri: [], cron: [], un: [], prom: [], usate: { ud: [], bi: [], cr: [] }, conti: { letti: 0, giusti: 0, unioni: 0, rifiuti: 0, segreti: 0 }, imp: 0, disc: 0, consigli: 1 }, r = caso(s);
  // ogni dote abita in una casa e mezza: quali, cambia a ogni partita
  const alto = [.76, .72, .66][liv], medio = [.38, .33, .28][liv], poco = [.03, .02, .015][liv]; s.freq = Array.from({ length: 9 }, () => DOTI.map(() => poco)); const O = r.mix([0, 1, 2, 3, 4, 5, 6]); DOTI.forEach((d, l) => { s.freq[O[l]][l] = alto; s.freq[O[(l + 3) % 7]][l] = medio; }); s.freq[ORDINE] = DOTI.map(() => [.18, .16, .13][liv]);
  for (let c = 0; c < NC; c++) { s.C.push({ fid: 5 + r.int(-1, 1), sos: r.int(1, 3), forza: 4 + r.int(0, 3) + (c === 0 ? 3 : 0), col: r() < .3 ? 1 : 0, seg: 0, cac: 0 }); }
  for (let a = 0; a < NC; a++) s.rel.push(Array(NC).fill(0)); for (let a = 0; a < NC; a++) for (let b = a + 1; b < NC; b++) s.rel[a][b] = s.rel[b][a] = r.pick([-2, -1, -1, 0, 0, 0, 1, 1, 2]);
  for (let c = 0; c < NC; c++) {
    const a = fondatore(s, r, c, 0, r() < .5 ? 1 : 0); a.reg = c; a.casa = c; s.P.push(a); const b = fondatore(s, r, c, 0, 1 - a.f); b.c = c; b.casa = c; b.ext = 1; s.P.push(b); a.sp = b.i; b.sp = a.i; const [pa, ma] = a.f ? [b, a] : [a, b]; for (let k = 0, n = 3 + (r() < .4 ? 1 : 0); k < n; k++) s.P.push(figlio(s, r, pa, ma, c, 1));
    if (!generazione(s, 1).some(p => p.c === c)) s.P.push(figlio(s, r, pa, ma, c, 1));
  }
  const m = fondatore(s, r, ORDINE, 0, 1, { n: 'Tecla' }); m.m = 0; m.or = 1; s.P.push(m); s.madre = m.i; s.madri.push({ p: m.i, t: 1 });
  prepara(s, r); s.cron = []; s.fase = 'prologo'; return s;
}
/* ---- la generazione che si apre: classe, affetti, promesse ---- */
function prepara(s, r) {
  s.gesti = GESTI + (s.liv ? 0 : 1) + (s.P[s.madre].m === 5 ? 1 : 0) - (s.esilio ? 1 : 0) + (s.dopo || 0); s.gesti = Math.max(2, s.gesti); s.dopo = 0; s.nega = []; s.un = []; s.consigli = 1; s.arte = null; s.provata = null; s.libera = s.P[s.madre].m === 4 ? 1 : 0;
  for (let c = 0; c < NC; c++) if (!erede(s, c)) { const p = fondatore(s, r, c, s.t, r() < .5 ? 1 : 0, { freq: s.freq[MINORI] }); p.ext = 1; p.ad = 1; s.P.push(p); }
  // figlie affidate alla scuola, poi trovatelle fino a tre
  let cl = 0; for (const c of r.mix([...Array(NC).keys()])) { if (cl >= 2) break; if (s.C[c].fid < 5 || s.C[c].cac) continue; const e = erede(s, c), L = generazione(s).filter(p => p.c === c && viva(p) && p.f && p !== e && !p.or); if (L.length && generazione(s).filter(p => p.c === c && viva(p) && !p.or).length > 2) { const p = r.pick(L); entra(s, r, p); cl++; } }
  while (cl < 3) { const p = fondatore(s, r, ORDINE, s.t, 1, { sparso: 4 }); s.P.push(p); entra(s, r, p); cl++; }
  // affetti
  const L = liberi(s); for (const a of L) { if (a.am !== undefined || r() > .3) continue; const q = L.filter(b => b !== a && b.am === undefined && (r() < .12 ? b.f === a.f : b.f !== a.f) && parentela(s, a.i, b.i) < .06); if (!q.length) continue; const b = r.pick(q); a.am = b.i; if (r() < .7) b.am = a.i; }
  sapere(s); promesse(s, r);
}
function entra(s, r, p) { p.or = 1; const sk = [0, 0, 0, 0, 0, 0]; sk[r.int(0, 5)]++; if (esprime(p, 1)) sk[1]++; if (esprime(p, 3)) sk[2]++; if (esprime(p, 2)) sk[3]++; s.sor.push({ p: p.i, sk, pr: 0, leg: 0 }); }
// una sorella a corte sente chi ama chi; una balia conosce il sangue di chi cresce
export function sapere(s) { for (const p of generazione(s)) { if (p.or && p.c === ORDINE) { p.es = 1; p.ak = 1; continue; } if (p.or) p.ak = 1; const c = p.c; if (c >= NC) continue; if (presenti(s, c).length || spose(s, c).length) p.ak = 1; if (ha(s, c, 'balia')) { p.es = 1; if (p.v !== undefined) p.vk = 1; } } }
export function gradimento(s, a, b) { const A = a.c < NC ? a.c : null, B = b.c < NC ? b.c : null; let v = A !== null && B !== null ? s.rel[A][B] : 0; if (a.am === b.i || b.am === a.i) v += 2; return v; }
function promesse(s, r) {
  const L = liberi(s).filter(p => !p.or), presi = new Set(); s.prom = [];
  for (const c of r.mix([...Array(NC).keys()])) { const a = erede(s, c); if (!a || presi.has(a.i) || a.sp !== undefined) continue; const E = new Set([...Array(NC).keys()].map(k => erede(s, k)?.i)), q = L.filter(b => b.f !== a.f && b.c !== c && !presi.has(b.i) && !E.has(b.i) && parentela(s, a.i, b.i) <= .07); if (!q.length || r() < .15) continue; const v = b => gradimento(s, a, b) + r() * 2.5 + (b.c < NC ? s.C[b.c].forza * .15 : 0), b = q.map(b => [v(b), b]).sort((x, y) => y[0] - x[0])[0]; if (b[0] < -.5) continue; s.prom.push([a.i, b[1].i]); presi.add(a.i); presi.add(b[1].i); }
}
export const promesso = (s, i) => { const x = s.prom.find(x => x.includes(i)); return x ? x[0] === i ? x[1] : x[0] : undefined; };
/* ---- unioni ---- */
export function possibile(s, a, b) { return a.f !== b.f && a.g === b.g && viva(a) && viva(b) && a.sp === undefined && b.sp === undefined && a.i !== s.madre && b.i !== s.madre && !(a.c === b.c && a.c < NC) && parentela(s, a.i, b.i) < .2 && ![a, b].some(p => p.c < NC && !p.or && s.C[p.c].cac); }
// la casa dei figli: quella di chi eredita; se ereditano entrambi, la più forte; una sorella entra nella casa dell’altro
export function dimora(s, a, b) { const A = a.c < NC && erede(s, a.c) === a, B = b.c < NC && erede(s, b.c) === b; if (A && B) return s.C[a.c].forza >= s.C[b.c].forza ? a.c : b.c; if (A) return a.c; if (B) return b.c; if (a.or && b.c < NC && !b.or) return b.c; if (b.or && a.c < NC && !a.or) return a.c; return a.c < NC ? a.c : b.c < NC ? b.c : ORDINE; }
// quanto è probabile il sì. Ogni voce ha un perché; con vero si contano anche i cuori che non conosciamo
export function consenso(s, a, b, vero = false) {
  const V = [[.6, 'inizio']], casa = p => { if (p.or) return; const C = s.C[p.c]; if (C.fid !== 5) V.push([(C.fid - 5) * .07, 'fid', p.c]); if (C.sos > 4) V.push([-(C.sos - 4) * .05, 'sos', p.c]); if (ha(s, p.c, 'consigliera')) V.push([.13, 'cons', p.c]); if (C.col > 1) V.push([-.1, 'col', p.c]); if (p.c === 4) V.push([.06, 'indole', p.c]); if (s.t >= 9 && s.lontani?.includes(p.c)) V.push([-.1, 'guado', p.c]); };
  casa(a); casa(b); if (a.c < NC && b.c < NC && !a.or && !b.or) { const q = s.rel[a.c][b.c]; if (q) V.push([q * .07, q > 0 ? 'amici' : 'nemici', a.c, b.c]); }
  for (const [x, y] of [[a, b], [b, a]]) { if (x.or) V.push([.14, 'sorella', x.i]); if (x.am !== undefined && (vero || x.ak)) { if (x.am === y.i) V.push([.16, 'ama', x.i]); else if (viva(s.P[x.am])) V.push([-.12 - .06 * x.vo, 'altrove', x.i]); } const q = promesso(s, x.i); if (q !== undefined && q !== y.i && !x.or) V.push([-.08, 'promessa', x.i, q]); if (x.vuole === y.i) V.push([.6, 'popolo', x.i]); }
  if (s.arte === 4) V.push([.08, 'arte']); if (s.P[s.madre].m === 1) V.push([.07, 'mite']); if (s.esilio) V.push([-.15, 'esilio']); return { p: clamp(V.reduce((t, x) => t + x[0], 0), .04, .97), V };
}
export function unisci(s, a, b, o = {}) {
  const c = dimora(s, a, b), q = [a, b]; q.forEach((p, k) => { p.sp = q[1 - k].i; p.casa = c; if (o.imposta && !p.or) p.imp = 1; if (o.nostra) p.no = 1; }); const e = [a, b].find(p => p.c === c && !p.or); if (e && (erede(s, c) === e || !s.P.some(p => p.reg === c && p.g === s.t))) e.reg = c; s.un.push([a.i, b.i, c, o.nostra ? 1 : 0]);
  for (const p of q) { const x = promesso(s, p.i), z = x !== undefined && s.P[x]; if (z && z !== q[1 - q.indexOf(p)]) { s.prom = s.prom.filter(y => !y.includes(p.i)); if (o.nostra && z.c < NC && !z.or) fid(s, z.c, -1); } }
  s.prom = s.prom.filter(x => !(x.includes(a.i) || x.includes(b.i))); const so = [a, b].find(p => p.or); if (so) { const x = sorella(s, so.i); if (x) x.ru = null; so.casa = c; }
  if (a.c < NC && b.c < NC && a.c !== b.c) rel(s, a.c, b.c, 1);
}
export const fid = (s, c, n) => { if (c < NC) s.C[c].fid = clamp(s.C[c].fid + n, 0, 10); }, sos = (s, c, n) => { if (c < NC) s.C[c].sos = clamp(s.C[c].sos + n, 0, 10); }, rel = (s, a, b, n) => { if (a < NC && b < NC && a !== b) s.rel[a][b] = s.rel[b][a] = clamp(s.rel[a][b] + n, -3, 3); };
// proporre: possono dire di no. imporre: si spende un segreto, il sì è sicuro, la ferita resta
export function proponi(s, ia, ib, imponi = false) {
  const r = caso(s), a = s.P[ia], b = s.P[ib]; if (s.gesti < 1 || !possibile(s, a, b)) return null; const V = [a, b].filter(p => !p.or && p.c < NC), leva = V.map(p => p.c).find(c => s.C[c].seg > 0); if (imponi && leva === undefined) return null; s.gesti--;
  const ok = imponi || r() < consenso(s, a, b, true).p, col = [a, b].find(p => p.am !== undefined && p.am !== (p === a ? b.i : a.i) && viva(s.P[p.am]) && !p.or);
  if (!ok) { s.conti.rifiuti++; const no = col || r.pick(V.length ? V : [a, b]); if (no.am !== undefined) no.ak = 1; if (no.c < NC) fid(s, no.c, -1); (s.nega ??= []).push([ia, ib]); return { ok: false, chi: no.i, cuore: no.am !== undefined && no.am !== a.i && no.am !== b.i ? no.am : undefined }; }
  s.conti.unioni++; if (imponi) { s.C[leva].seg--; for (const p of V) { ferita(s, p.i, col === p || p.am !== undefined ? 'separati' : 'imposta'); sos(s, p.c, 2); } } else for (const p of V) if (s.C[p.c].fid < 8) sos(s, p.c, 1);
  const love = a.am === b.i || b.am === a.i; if (love) cura(s, a.am === b.i ? a.i : b.i, 'amore'); unisci(s, a, b, { nostra: 1, imposta: imponi });
  // chi ha il cuore altrove e una volontà forte può sparire la notte prima
  if (imponi && col && col.vo === 2 && r() < .4) { const o = s.P[col.am]; annulla(s, a, b); col.st = 2; col.fu = s.t; if (o.am === col.i && viva(o) && o.sp === undefined && !o.or) { o.st = 2; o.fu = s.t; } return { ok: false, fuga: col.i, con: o.i, imposta: true }; }
  return { ok: true, casa: a.casa, imposta: imponi, amore: love };
}
function annulla(s, a, b) { for (const p of [a, b]) { delete p.sp; delete p.casa; delete p.reg; delete p.imp; delete p.no; } s.un = s.un.filter(u => u[0] !== a.i); }
export function ferita(s, i, k) { if (!s.ferite.some(f => f.p === i && f.k === k)) s.ferite.push({ p: i, k, t: s.t }); } export function cura(s, i, k) { if (!s.cure.some(f => f.p === i && f.k === k)) s.cure.push({ p: i, k, t: s.t }); }
/* ---- altri gesti ---- */
// un esame guarda una nidiata intera: chi si sceglie, e i suoi fratelli e sorelle adulti
export const nidiata = (s, i) => { const p = s.P[i]; return s.P.filter(q => q.g === p.g && q.st === 0 && (q === p || (p.p && q.p && q.p[0] === p.p[0] && q.p[1] === p.p[1]))); };
export function esamina(s, i) { const p = s.P[i], L = nidiata(s, i).filter(q => !q.es); if (!L.length || !viva(p) || p.g > s.t || p.g < s.t - 1 || (p.c < NC && s.C[p.c].cac)) return null; if (s.libera) s.libera--; else { if (s.gesti < 1) return null; s.gesti--; } const F = []; for (const q of L) { q.es = 1; if (q.v !== undefined) { q.vk = 1; F.push(q.i); } } if (p.c < NC && !presenti(s, p.c).length) sos(s, p.c, 1); return { chi: L.map(q => q.i), falsi: F }; }
export const postoLibero = (s, c, r) => !s.C[c].cac && presenti(s, c).length < 2 && !ha(s, c, r);
export const collocabili = s => s.sor.filter(x => { const p = s.P[x.p]; return viva(p) && !x.ru && p.sp === undefined && x.p !== s.madre && p.g >= s.t - 1 && !x.rotta; });
export function colloca(s, i, c, r, dono) { const x = sorella(s, i); if ((s.gesti < 1 && !dono) || !x || x.ru || !postoLibero(s, c, r) || s.P[i].sp !== undefined || i === s.madre || (r === 'veritiera' && !x.pr)) return null; if (!dono) s.gesti--; x.ru = { c, r, t: s.t }; x.leg = 0; if (r !== 'balia') fid(s, c, 1); sapere(s); return { ok: true }; }
export function favore(s, c) { if (s.gesti < 1 || s.C[c].cac) return null; s.gesti--; fid(s, c, 2); sos(s, c, -2); return { ok: true }; }
export const PROFEZIE = ['rifugio', 'popolo', 'eletto'], MATURA = 3, SELVA = 6;
export function pianta(s, c, k) { if (s.gesti < 1 || s.prof.some(p => p.c === c && !p.fine)) return null; s.gesti--; s.prof.push({ c, k, t: s.t, f: 0, w: 0 }); return { ok: true }; }
export function pota(s, c) { const p = s.prof.find(p => p.c === c && !p.fine); if (s.gesti < 1 || !p || !p.w) return null; s.gesti--; p.w = 0; return { ok: true }; }
export const matura = p => !p.fine && p.f >= MATURA, selvatica = p => !p.fine && p.w >= 3;
// raccogliere non costa un gesto: è costato aspettare. popolo: rovescia la casa; eletto: il popolo chiede quell’unione
export function raccogli(s, c, dati = {}) {
  const p = s.prof.find(p => p.c === c && matura(p)), r = caso(s); if (!p) return null; const w = selvatica(p);
  if (p.k === 'eletto') { const a = s.P[dati.a]; if (!a || a.c !== c) return null; p.fine = s.t; a.el = 1; s.gesti += 1; for (const b of liberi(s)) if (b.i === dati.b) { a.vuole = b.i; b.vuole = a.i; } if (w) { ferita(s, a.i, 'eletto'); rel(s, c, r.int(0, 6), -1); } return { ok: true, w }; }
  if (p.k === 'popolo') { p.fine = s.t; s.C[c].cac = 0; s.C[c].sos = clamp(s.C[c].sos - 5, 0, 10); s.C[c].fid = clamp(s.C[c].fid + 3, 0, 10); s.C[c].col = 0; s.C[c].forza = clamp(s.C[c].forza + (w ? -3 : 1), 1, 10); if (w) { for (let k = 0; k < NC; k++) if (k !== c) sos(s, k, 1); } return { ok: true, w }; }
  return null;
}
export function insegna(s, a) { s.arte = a; for (const x of s.sor) if (s.P[x.p].g === s.t) x.sk[a] = clamp(x.sk[a] + 2, 0, 3); s.dono = a; if (a === 3) s.consigli++; }
// la prova: la breve lascia andare chi non regge, l’intera no
export function esitoProva(s, i, intera) { const x = sorella(s, i), p = s.P[i]; return clamp((intera ? .42 : .74) + .08 * x.sk[2] + .04 * x.sk[0] + .04 * x.sk[3] + (esprime(p, 3) ? .15 : 0) + (esprime(p, 4) ? .1 : 0), .1, .97); }
export function prova(s, i, intera) {
  const r = caso(s), x = sorella(s, i), p = s.P[i], ok = r() < esitoProva(s, i, intera); s.provata = i; if (ok) { x.pr = intera ? 2 : 1; if (intera) x.sk = x.sk.map(v => clamp(v + 1, 0, 3)); return { ok }; }
  if (intera && r() < .6) { muori(s, p, 'pozzo'); ferita(s, i, 'pozzo'); if (p.c < NC) { fid(s, p.c, -2); sos(s, p.c, 1); } return { ok, morta: true }; }
  x.rotta = 1; if (p.c < NC) { p.or = 0; s.sor = s.sor.filter(z => z !== x); fid(s, p.c, -1); } else { p.st = 2; p.fu = s.t; } if (intera) ferita(s, i, 'pozzo'); return { ok, torna: p.c < NC };
}
export function muori(s, p, come) { if (!viva(p)) return; p.fin = eta(s, p); p.st = 1; p.mo = come; p.mt = s.t; const x = sorella(s, p.i); if (x) x.ru = null; s.prom = s.prom.filter(y => !y.includes(p.i)); }
export const candidate = s => { const L = s.sor.filter(x => x.pr && viva(s.P[x.p]) && s.P[x.p].sp === undefined && s.P[x.p].g === s.t).sort((a, b) => b.pr - a.pr), B = s.sor.filter(x => !x.pr && !x.rotta && viva(s.P[x.p]) && s.P[x.p].sp === undefined && s.P[x.p].g === s.t); let q = [...L, ...B]; if (q.length < 3) q = q.concat(s.sor.filter(x => viva(s.P[x.p]) && s.P[x.p].sp === undefined && s.P[x.p].g === s.t - 1 && x.p !== s.madre && !q.includes(x))); return q.slice(0, 3); };
// la scuola non resta mai senza nessuno: se tutte sono altrove, bussa una trovatella
export function garantisci(s) { if (candidate(s).length) return; const r = caso(s), p = fondatore(s, r, ORDINE, s.t, 1, { sparso: 4 }); s.P.push(p); entra(s, r, p); p.es = 1; }
/* ---- passa una generazione ---- */
export const kin = (s, a, b) => parentela(s, a, b);
export function passa(s, successora) {
  const r = caso(s), Cr = [], dice = (k, o = {}) => Cr.push({ k, ...o });
  if (!s.finita) {
    // unioni: prima le promesse, poi chi resta
    for (const [a, b] of s.prom.slice()) { const A = s.P[a], B = s.P[b]; if (possibile(s, A, B) || (viva(A) && viva(B) && A.sp === undefined && B.sp === undefined)) unisci(s, A, B); }
    for (const c of r.mix([...Array(NC).keys()])) { const a = erede(s, c); if (!a || a.sp !== undefined) continue; const q = liberi(s).filter(b => !b.or && b.f !== a.f && b.c !== c && !(b.c < NC && erede(s, b.c) === b) && parentela(s, a.i, b.i) <= .07); let b; if (q.length && r() > .2) b = q.map(b => [gradimento(s, a, b) + r() * 2, b]).sort((x, y) => y[0] - x[0])[0][1]; else { b = fondatore(s, r, MINORI, s.t, 1 - a.f, { sparso: 4 }); b.ext = 1; b.col = c; s.P.push(b); } unisci(s, a, b); }
    for (const a of r.mix(liberi(s).filter(p => !p.or && p.c < NC))) { if (a.sp !== undefined || r() < .45) continue; const q = liberi(s).filter(b => !b.or && b.c < NC && b.f !== a.f && b.c !== a.c && b.sp === undefined && parentela(s, a.i, b.i) <= .07); if (!q.length) continue; const b = a.am !== undefined && q.find(x => x.i === a.am) || r.pick(q); unisci(s, a, b); }
    // nascite
    const g = s.t + 1, per = Array(9).fill(0); for (const [ia, ib, c, no] of s.un.slice().sort((x, y) => y[3] - x[3])) {
      const a = s.P[ia], b = s.P[ib]; if (!viva(a) || !viva(b)) continue; const ma = a.f ? a : b, pa = a.f ? b : a, reg = a.reg === c || b.reg === c, love = a.am === ib || b.am === ia; let n = (no ? 5 : reg ? 3 : r.int(1, 2)) + (r() < .35 ? 1 : 0) - (a.imp || b.imp ? r.int(0, 1) : 0) - (mali(a) || mali(b) ? 1 : 0); n = clamp(n, reg ? 2 : 1, Math.max(0, (reg ? 6 : 5) - per[c]));
      for (let k = 0; k < n; k++) { let v = pa; if (!love && ma.am !== undefined && s.P[ma.am].f === 0 && s.P[ma.am].g === s.t && s.P[ma.am].st !== 2 && r() < (ma.imp ? .3 : .16)) v = s.P[ma.am]; const f = figlio(s, r, pa, ma, c === ORDINE ? ORDINE : c, g, v); if (mali(f) && r() < .5) f.st = 3; if (c === ORDINE) f.or = f.f ? 1 : 0; s.P.push(f); per[c]++; }
    }
  }
  // la Madre lascia il seggio
  const vm = s.P[s.madre]; muori(s, vm, 'eta'); s.t++; const t = s.t; s.madre = successora; const xm = sorella(s, successora); if (xm) xm.ru = null; s.madri.push({ p: successora, t });
  for (const p of s.P) if (viva(p) && p.g <= t - 3) muori(s, p, 'eta'); else if (viva(p) && p.g === t - 2 && r() < .5) muori(s, p, 'eta');
  s.sor = s.sor.filter(x => viva(s.P[x.p]) && s.P[x.p].g >= t - 1 && !(x.rotta && s.P[x.p].g < t));
  // le profezie crescono, e se nessuno le guarda inselvatichiscono
  for (const p of s.prof) if (!p.fine) { p.f++; const av = p.c === 5 || s.P[s.madre].m === 3; if (av && r() < .5) p.f++; if (p.f > SELVA - 1 && !presenti(s, p.c).length) p.w++; if (p.f === MATURA || (p.f === MATURA + 1 && !p.det)) { p.det = 1; dice('matura', { c: p.c, pk: p.k }); } if (p.w === 3) { sos(s, p.c, 2); dice('selva', { c: p.c, pk: p.k }); } else if (p.w > 3 && r() < .5) { const z = r.int(0, 6); rel(s, p.c, z, -1); sos(s, p.c, 1); } }
  politica(s, r, dice);
  // sorelle a corte
  for (const x of s.sor.slice()) { if (!x.ru) continue; const { c, r: ru } = x.ru, C = s.C[c], p = s.P[x.p]; x.leg = clamp(x.leg + (C.fid > 6 ? 1 : 0) + (r() < .4 ? 1 : 0), 0, 5); if (ru === 'consigliera') { fid(s, c, 1); C.col = Math.max(0, C.col - 1); } if (ru === 'veritiera' && r() < .45 + .15 * x.sk[0]) { C.seg = clamp(C.seg + 1, 0, 3); dice('segreto', { c, p: x.p }); } if (ru === 'balia' && r() < .24 - .06 * x.sk[2]) { sos(s, c, 3); x.ru = null; if (r() < .35 && !esprime(p, 3) && x.sk[5] < 2) { muori(s, p, 'veleno'); dice('balia_m', { c, p: x.p }); } else dice('balia', { c, p: x.p }); } }
  // l’ordine che si nasconde viene dimenticato
  for (let c = 0; c < NC; c++) { const C = s.C[c]; if (C.cac) { C.cac--; if (!C.cac) { C.sos = 4; C.fid = Math.max(C.fid, 3); dice('fine_caccia', { c }); } continue; } const nos = s.un.filter(u => u[3] && [u[0], u[1]].some(i => s.P[i].c === c && !s.P[i].or)).length, qui = presenti(s, c).length + spose(s, c).length; if (r() < .5 - nos * .12) sos(s, c, -1); if (vm.m === 0 && r() < .6) sos(s, c, -1); if (s.esilio) sos(s, c, -1); for (let k = 0; k < qui; k++) if (r() < .3 + (qui > 1 ? .15 : 0)) sos(s, c, 1); if (nos > 1) sos(s, c, 1); if (C.fid > 6 && r() < .35) fid(s, c, -1); if (C.sos >= (c === s.imp ? 9 : 10) || (C.sos >= 8 && r() < .35)) caccia(s, r, c, dice); }
  if (t >= 8) s.lontani = r.mix([0, 1, 2, 3, 4, 5, 6]).slice(0, Math.min(4, t - 7));
  prepara(s, r); const adoz = generazione(s).filter(p => p.ad); for (const p of adoz) dice('estinta', { c: p.c, p: p.i });
  const nati = generazione(s).filter(p => p.p), best = nati.filter(p => viva(p)).map(p => [doti(p).length, p]).sort((a, b) => b[0] - a[0])[0]; if (best && best[0] >= 2) dice('dotato', { p: best[1].i, n: best[0], c: best[1].c }); const pic = s.P.filter(p => p.g === t && p.st === 3); if (pic.length) dice('piccoli', { p: pic[0].i, n: pic.length, c: pic[0].c });
  const folle = nati.find(p => viva(p) && esprime(p, 0) && !esprime(p, 4) && !s.P[p.p[1]].or && r() < .3); if (folle) { folle.fo = 1; dice('presagio', { p: folle.i, c: folle.c }); }
  s.cron = Cr; if (s.C.filter(c => c.cac).length >= 3 || s.C[s.imp].cac) { if (!s.esilio && !s.bando) s.bando = 1; } s.compiuta = compimento(s)?.i; return s;
}
export function caccia(s, r, c, dice) { const C = s.C[c]; C.cac = 2; C.fid = Math.min(C.fid, 2); const L = presenti(s, c); let m = 0; for (const x of L) { if (r() < .4 - .12 * x.sk[5]) { muori(s, s.P[x.p], 'caccia'); ferita(s, x.p, 'abbandono'); m++; } x.ru = null; } for (let k = 0; k < NC; k++) if (k !== c && s.rel[c][k] > 1) sos(s, k, 1); dice?.('caccia', { c, n: m }); }
export const compimento = (s, g = s.t) => { const L = generazione(s, g).filter(p => viva(p) && doti(p).length === ND && !mali(p)); return L.sort((a, b) => rancore(s, a.i) - rancore(s, b.i))[0]; };
export const quasi = s => generazione(s).filter(p => viva(p) && doti(p).length === ND - 1 && !mali(p));
function politica(s, r, dice) {
  const C = s.C; for (let a = 0; a < NC; a++) for (let b = a + 1; b < NC; b++) if (r() < .22) rel(s, a, b, r.pick([-1, -1, 1]));
  // guerra fra chi si odia di più
  let w = []; for (let a = 0; a < NC; a++) for (let b = a + 1; b < NC; b++) if (s.rel[a][b] <= -2) w.push([a, b]); if (w.length && r() < .5) {
    const [a, b] = r.pick(w), fa = C[a].forza + r() * 5, fb = C[b].forza + r() * 5, [v, p] = fa > fb ? [a, b] : [b, a]; C[v].forza = clamp(C[v].forza + 1, 1, 10); C[p].forza = clamp(C[p].forza - 2, 1, 10); rel(s, a, b, 1); const L = s.P.filter(x => x.g === s.t && viva(x) && !x.or && (x.c === p || (x.c === v && r() < .3))), n = generazione(s).filter(x => x.c === p && viva(x)).length, morto = n > 1 && r() < .55 ? r.pick(L.filter(x => x.c !== v || generazione(s).filter(y => y.c === v && viva(y)).length > 1)) : null; if (morto) muori(s, morto, 'guerra'); dice('guerra', { c: v, d: p, p: morto?.i }); if (p === s.imp && C[p].forza < 5 && C[v].forza >= 7) { s.imp = v; dice('trono', { c: v, d: p }); }
  } else if (r() < .2) { const top = [...C.keys()].sort((x, y) => C[y].forza - C[x].forza)[0]; if (top !== s.imp && C[top].forza > C[s.imp].forza + 2) { const d = s.imp; s.imp = top; dice('trono2', { c: top, d }); } }
  // il Collegio entra dove non ci si fida di noi
  for (let c = 0; c < NC; c++) { if (r() < (C[c].fid <= 3 ? .4 : C[c].fid <= 5 ? .14 : .04)) { const era = C[c].col; C[c].col = clamp(era + 1, 0, 3); if (era === 1) dice('collegio', { c }); } if (C[c].col >= 2) sos(s, c, 1); if (r() < .25) C[c].forza = clamp(C[c].forza + r.pick([-1, 1]), 2, 10); }
}
/* ---- quanto pesa il passato su chi è nato dal disegno ---- */
export function rancore(s, i) { const A = antenati(s, i, true); A.set(i, 0); const peso = d => d <= 1 ? 3 : d <= 3 ? 2 : 1; let v = 0; for (const f of s.ferite) if (A.has(f.p) && !f.pace) v += peso(A.get(f.p)); for (const f of s.cure) if (A.has(f.p)) v -= peso(A.get(f.p)) * .5; return Math.round(v * 10) / 10; }
/* ---- bando dell’imperatore: come se ne esce ---- */
export function vieBando(s) { const V = [], rif = s.prof.find(p => p.k === 'rifugio' && matura(p) && !s.C[p.c].cac), pop = s.prof.find(p => p.k === 'popolo' && matura(p)), sp = s.sor.reduce((t, x) => t + x.sk[5], 0); if (rif) V.push({ k: 'rifugio', c: rif.c, p: 1 }); if (pop) V.push({ k: 'popolo', c: pop.c, p: selvatica(pop) ? .6 : .85 }); if (s.C[s.imp].seg) V.push({ k: 'segreto', c: s.imp, p: clamp(.45 + .2 * s.C[s.imp].seg, 0, .95) }); V.push({ k: 'disperse', p: clamp(.3 + .04 * sp, .3, .7) }); return V; }
export function affronta(s, k) { const r = caso(s), v = vieBando(s).find(x => x.k === k); if (!v) return null; const ok = r() < v.p; s.bando = 0; if (!ok) { s.finita = 'rogo'; return { ok }; } s.salvi = (s.salvi || 0) + 1; for (const C of s.C) { if (C.cac) { C.cac = 1; } C.sos = Math.min(C.sos, 5); } s.C[s.imp].cac = 0;
  if (k === 'rifugio' || k === 'popolo') { const p = s.prof.find(p => p.c === v.c && matura(p) && p.k === k); p.fine = s.t; if (k === 'rifugio') { s.esilio = s.t; s.asilo = v.c; s.C[v.c].fid = 9; s.C[v.c].sos = 0; } else { s.C[s.imp].forza = Math.max(2, s.C[s.imp].forza - 3); s.imp = v.c; s.C[v.c].fid = clamp(s.C[v.c].fid + 3, 0, 10); s.C[v.c].cac = 0; } } if (k === 'segreto') s.C[s.imp].seg = 0; if (k === 'disperse') { for (const x of s.sor) if (x.ru) { x.ru = null; if (r() < .35) { muori(s, s.P[x.p], 'caccia'); ferita(s, x.p, 'abbandono'); } } } s.sor = s.sor.filter(x => viva(s.P[x.p])); return { ok, ...v }; }
export const INDICE = INDOLI;
