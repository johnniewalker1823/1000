// Le regole della carta: giornate, passi, città, eroi, risorse. Nessun disegno.
import { CR, PO, FILA, ER, ERDI, AB, MA, AR, ED, SLOT } from './dati.js';
import { genera, COSTO, D8 } from './mappa.js';
import * as L from './lotta.js';
const { max, min, round, floor, ceil, abs } = Math;
export const V6 = () => [null, null, null, null, null, null];
export const xyN = (S, i) => [i % S.N, i / S.N | 0], piu = (S, i, a, b) => { const x = i % S.N + a, y = (i / S.N | 0) + b; return x < 0 || y < 0 || x >= S.N || y >= S.N ? -1 : y * S.N + x; };
export const intorno = (S, i) => D8.map(([a, b]) => piu(S, i, a, b)).filter(j => j >= 0);
export const lunge = (S, a, b) => max(abs(a % S.N - b % S.N), abs((a / S.N | 0) - (b / S.N | 0)));
export const eroi = (S, p) => S.E.filter(h => h.p === p), citta = (S, p) => S.C.filter(c => c.p === p), eroeId = (S, id) => S.E.find(h => h.id === id);
export const oggetto = (S, i) => S.O.find(o => o.i === i), eroeIn = (S, i) => S.E.find(h => h.i === i), cittaIn = (S, i) => S.C.find(c => c.i === i);
export const settimana = S => ceil(S.giorno / 7), delGiorno = S => (S.giorno - 1) % 7 + 1;
// ---------- eroi ----------
export const manaMax = h => round(L.stat(h, 's') * 10 * (1 + L.abil(h, 'saggezza') / 100));
export const stradaMax = h => { const p = h.es.filter(Boolean).map(x => CR[x.k].p); return round((11 + min(7, ...(p.length ? p : [4]))) * (1 + L.abil(h, 'logistica') / 100) + L.effetto(h, 'mov')); };
export const vistaDi = h => 4 + L.abil(h, 'vista') + L.effetto(h, 'vis');
export const soglia = l => l <= 1 ? 0 : round(900 * (l - 1) * (1 + (l - 2) * .16));
export function eroeNuovo(S, p, k, i, r, es) { const e = ER[k], h = { id: 'e' + S.ido++, p, k, i, liv: 1, px: 0, st: e.t === 'g' ? [2, 2, 1, 1] : [1, 1, 2, 2], ab: Object.fromEntries(e.ab.map(a => [a, 1])), mag: [], art: {}, sac: [], es: es || V6(), sc: [] }; if (e.t === 'm') h.mag.push(MA[e.sp[0]] && MA[e.sp[0]][1] === 1 ? e.sp[0] : 'dardo'); if (e.t === 'm' && !h.mag.includes('dardo')) h.mag.push('dardo'); h.mov = stradaMax(h); h.mana = manaMax(h); S.E.push(h); scopri(S, p, i, vistaDi(h)); return h; }
const piccolo = (f, r) => { const F = FILA(f), o = V6(); o[0] = { k: F[0], n: r.int(CR[F[0]].cr, round(CR[F[0]].cr * 1.6)) }; o[1] = { k: F[1], n: r.int(ceil(CR[F[1]].cr * .5), CR[F[1]].cr) }; return o; };
export function scopri(S, p, i, d) { const V = S.P[p]?.vis; if (!V) return 0; const [x, y] = xyN(S, i); let n = 0; for (let b = -d; b <= d; b++) for (let a = -d; a <= d; a++) if (a * a + b * b <= d * d + d * .8) { const j = piu(S, i, a, b); if (j >= 0 && !V[j]) { V[j] = 1; n++; } } void x; void y; return n; }
// ---------- partenza ----------
export function nuova(r, taglia, G) {
  const S = genera(r, taglia, G); S.P.forEach((P, p) => { const c = citta(S, p)[0], k = P.er && ER[P.er]?.f === P.f ? P.er : r.pick(ERDI(P.f)), es = piccolo(P.f, r); es[2] = { k: FILA(P.f)[2], n: 2 }; const h = eroeNuovo(S, p, k, c.i, r, es); scopri(S, p, c.i, 6); P.usati = [k]; crescita(S, c, r); taverna(S, p, r); void h; }); for (const c of S.C) if (c.p < 0) crescita(S, c, r); for (const c of S.C) if (c.ed.magi1) impara(S, c, r); return S;
}
const libero = (S, k) => !S.E.some(h => h.k === k) && !S.P.some(P => P.ing.some(x => x.h.k === k));
export function taverna(S, p, r) { const P = S.P[p], Q = Object.keys(ER).filter(k => libero(S, k)); const mie = r.shuffle(Q.filter(k => ER[k].f === P.f)), a = r.shuffle(Q.filter(k => ER[k].f !== P.f)); P.tav = [mie[0] || a.pop(), a[0]].filter(Boolean); }
export function crescita(S, c, r) { void r; for (let g = 1; g <= 6; g++) if (c.ed['casa' + g]) { const k = FILA(c.f)[g - 1]; c.disp[k] = (c.disp[k] || 0) + perSett(c, k); } }
export const perSett = (c, k) => ceil(CR[k].cr * (c.ed.granaio ? 1.25 : 1));
// ---------- città ----------
export const reddito = (S, p) => { const R = { o: 0, l: 0, p: 0, c: 0 }; for (const c of citta(S, p)) R.o += c.ed.piazza3 ? 1800 : c.ed.piazza2 ? 1000 : 500; for (const o of S.O) if (o.k === 'mina' && o.p === p) R[o.r] += { o: 800, l: 2, p: 2, c: 1 }[o.r]; for (const h of eroi(S, p)) R.o += L.abil(h, 'finanza') + L.effetto(h, 'oro'); return R; };
export const basta = (P, co) => Object.entries(co).every(([k, v]) => P.ris[k] >= v), paga = (P, co, n = 1) => { for (const k in co) P.ris[k] -= co[k] * n; };
export function puoCostruire(S, c, k) { const P = S.P[c.p]; if (c.ed[k]) return 'fatto'; const m = ED[k][2].filter(x => !c.ed[x]); if (m.length) return 'serve'; if (c.costr === S.giorno) return 'oggi'; if (!basta(P, ED[k][1])) return 'costo'; return ''; }
export function costruisci(S, c, k, r) { if (puoCostruire(S, c, k)) return false; paga(S.P[c.p], ED[k][1]); c.ed[k] = 1; c.costr = S.giorno; if (k.startsWith('casa')) { const m = FILA(c.f)[k[4] - 1]; c.disp[m] = (c.disp[m] || 0) + perSett(c, m); } if (k.startsWith('magi')) { impara(S, c, r); const h = eroeIn(S, c.i); if (h) studia(S, h, c); } if (k === 'taverna') taverna(S, c.p, r); return true; }
function impara(S, c, r) { for (const l of [1, 2, 3]) if (c.ed['magi' + l] && !c.mag.some(m => MA[m][1] === l)) c.mag.push(...r.shuffle(Object.keys(MA).filter(m => MA[m][1] === l)).slice(0, l === 3 ? 2 : 3)); }
export const sa = (h, m) => MA[m][1] === 1 || (h.ab.saggezza || 0) >= MA[m][1] - 1;
export function studia(S, h, c) { const n = c.mag.filter(m => !h.mag.includes(m) && sa(h, m)); h.mag.push(...n); if (c.ed.magi1) h.mana = max(h.mana, manaMax(h)); return n; }
export const costoCr = k => CR[k].x ? { o: CR[k].o, c: CR[k].x } : { o: CR[k].o };
export const posto = (es, k) => { const a = es.findIndex(x => x?.k === k); return a >= 0 ? a : es.findIndex(x => !x); };
export function unisci(es, k, n) { const i = posto(es, k); if (i < 0 || n <= 0) return false; if (es[i]) es[i].n += n; else es[i] = { k, n }; return true; }
export const quantePuo = (P, k, disp) => { const co = costoCr(k); let n = disp; for (const q in co) n = min(n, floor(P.ris[q] / co[q])); return max(0, n); };
export function assolda(S, c, k, n, es) { const P = S.P[c.p]; n = min(n, quantePuo(P, k, c.disp[k] || 0)); if (n <= 0 || !unisci(es, k, n)) return 0; paga(P, costoCr(k), n); c.disp[k] -= n; return n; }
export const CAMBIO = { compra: { l: 250, p: 250, c: 500 }, vendi: { l: 70, p: 70, c: 160 } };
export const mercati = (S, p) => citta(S, p).filter(c => c.ed.mercato).length;
export const prezzo = (S, p, q, r) => { const m = mercati(S, p); return q === 'compra' ? round(CAMBIO.compra[r] * (m > 1 ? .8 : 1)) : round(CAMBIO.vendi[r] * (m > 1 ? 1.25 : 1)); };
export function scambia(S, p, q, r, n) { const P = S.P[p], c = prezzo(S, p, q, r); if (!mercati(S, p)) return false; if (q === 'compra') { if (P.ris.o < c * n) return false; P.ris.o -= c * n; P.ris[r] += n; } else { if (P.ris[r] < n) return false; P.ris[r] -= n; P.ris.o += c * n; } return true; }
export const maxEroi = S => S.N > 24 ? 4 : 3, INGAGGIO = 1500;
export function ingaggia(S, c, k, r) { const P = S.P[c.p]; if (P.ris.o < INGAGGIO || eroeIn(S, c.i) || eroi(S, c.p).length >= maxEroi(S) || !c.ed.taverna) return null; P.ris.o -= INGAGGIO; const v = P.ing.findIndex(x => x.h.k === k); let h; if (v >= 0) { h = P.ing.splice(v, 1)[0].h; h.i = c.i; h.p = c.p; h.es = piccolo(ER[k].f, r); h.mov = stradaMax(h); h.mana = manaMax(h); S.E.push(h); scopri(S, c.p, c.i, vistaDi(h)); } else h = eroeNuovo(S, c.p, k, c.i, r, piccolo(ER[k].f, r)); studia(S, h, c); taverna(S, c.p, r); return h; }
export const inTaverna = (S, p) => [...S.P[p].ing.filter(x => x.g <= S.giorno).map(x => x.h.k), ...(S.P[p].tav || [])].slice(0, 3);
// ---------- strade ----------
export const zonaMostro = (S, i) => S.O.find(o => o.k === 'mostro' && lunge(S, o.i, i) === 1);
export const chiusa = (S, i) => 'MFA#'.includes(S.T[i]);
// tutte le strade di h sulle caselle viste: Map casella → [costo, prima]. Le caselle con qualcosa o vicine a un mostro sono solo d'arrivo
export function cammini(S, h, lim = 1e9, da) {
  const N2 = S.N * S.N, V = S.P[h.p].vis, C = new Float64Array(N2).fill(1e9), P = new Int32Array(N2).fill(-1), st = new Uint8Array(N2), fer = new Uint8Array(N2), mo = new Uint8Array(N2); for (const o of S.O) { fer[o.i] = 1; if (o.k === 'mostro' && V[o.i]) mo[o.i] = 1; if (o.k === 'mostro' && V[o.i]) for (const j of intorno(S, o.i)) fer[j] ||= 2; } for (const c of S.C) fer[c.i] = 1; for (const e of S.E) if (e !== h) fer[e.i] = 1;
  const s = da ?? h.i, H = [[0, s]]; C[s] = 0; const su = x => { H.push(x); let i = H.length - 1; while (i) { const p = i - 1 >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, giu = () => { const t = H[0], u = H.pop(); if (H.length) { H[0] = u; let i = 0; for (;;) { let a = 2 * i + 1; if (a >= H.length) break; if (a + 1 < H.length && H[a + 1][0] < H[a][0]) a++; if (H[a][0] >= H[i][0]) break; [H[a], H[i]] = [H[i], H[a]]; i = a; } } return t; };
  while (H.length) { const [c, i] = giu(); if (st[i]) continue; st[i] = 1; const soloM = i !== s && fer[i] === 2; if (i !== s && fer[i] === 1) continue; const x = i % S.N, y = i / S.N | 0; for (let q = 0; q < 8; q++) { const a = x + D8[q][0], b = y + D8[q][1]; if (a < 0 || b < 0 || a >= S.N || b >= S.N) continue; const j = b * S.N + a; if (!V[j] || st[j] || soloM && !mo[j]) continue; const t = COSTO[S.T[j]]; if (!t) continue; const n = c + t * (q > 3 ? 1.41 : 1); if (n < C[j] && n <= lim) { C[j] = n; P[j] = i; su([n, j]); } } }
  return { C, P, via(j) { if (C[j] > 1e8) return null; const o = []; while (j !== s) { o.unshift(j); j = P[j]; } return o; } };
}
export const costoPasso = (S, a, b) => { const x = abs(a % S.N - b % S.N), y = abs((a / S.N | 0) - (b / S.N | 0)); return (COSTO[S.T[b]] || 99) * (x && y ? 1.41 : 1); };
// nella prima settimana non si entra nelle città degli altri
export const tregua = (S, c, p) => c.p >= 0 && c.p !== p && S.giorno <= 7;
// un passo. Risposta: { ko } · { passo } · { lotta } · { prendi } · { incontro } · { entra }
export function passo(S, h, j) {
  const c = costoPasso(S, h.i, j); if (c > 50) return { ko: 'chiusa' }; const pieno = h.mov >= stradaMax(h) - .01; if (h.mov < c && !pieno) return { ko: 'stanco' }; const e = eroeIn(S, j), t = cittaIn(S, j), o = oggetto(S, j); if (t && tregua(S, t, h.p)) return { ko: 'tregua' }; const spendi = () => { h.mov = max(0, h.mov - c); };
  if (e && e.p === h.p) return { incontro: e }; if (t && t.p !== h.p) { spendi(); if (e || t.es.some(Boolean)) return { lotta: { t: 'citta', c: t.id } }; muovi(S, h, j); return { passo: 1, entra: t, presa: conquista(S, t, h.p) }; } if (e) { spendi(); return { lotta: { t: 'eroe', e: e.id } }; }
  if (o) { spendi(); if (o.k === 'mostro') return { lotta: { t: 'mostro', o: o.id } }; return { prendi: o }; }
  spendi(); muovi(S, h, j); if (t) { const m = studia(S, h, t); return { passo: 1, entra: t, studia: m }; } const z = zonaMostro(S, j); return z ? { passo: 1, lotta: { t: 'mostro', o: z.id } } : { passo: 1 };
}
function muovi(S, h, j) { h.i = j; h.nuove = scopri(S, h.p, j, vistaDi(h)); }
export function conquista(S, c, p) { const da = c.p; c.p = p; c.costr = S.giorno; scopri(S, p, c.i, 6); if (!S.P[p].tav) S.P[p].tav = []; const h = eroeIn(S, c.i); if (h) studia(S, h, c); return { da }; }
// ---------- cose da prendere: rende { t: testo, … } o { scegli } ----------
export function prendi(S, h, o, r, scelta) {
  const P = S.P[h.p], via = () => { S.O.splice(S.O.indexOf(o), 1); };
  switch (o.k) {
    case 'mucchio': P.ris[o.r] += o.q; via(); return { ris: { [o.r]: o.q } };
    case 'forziere': { o.v ||= r.int(2, 4) * 500; if (scelta === undefined) return { scegli: [['oro', { ris: { o: o.v } }], ['es', { px: o.v }]] }; via(); if (scelta === 'oro') { P.ris.o += o.v; return { ris: { o: o.v } }; } return { px: esperienza(S, h, o.v, r) }; }
    case 'arte': via(); return { arte: dai(h, o.a) };
    case 'mina': if (o.p === h.p) return { gia: 1 }; { const da = o.p; o.p = h.p; scopri(S, h.p, o.i, 3); return { mina: o.r, da }; }
    case 'mulino': if (o.set === settimana(S)) return { vuoto: 1 }; o.set = settimana(S); { const k = r.pick(['l', 'p', 'c', 'o']), q = k === 'o' ? 700 : k === 'c' ? r.int(2, 3) : r.int(3, 6); P.ris[k] += q; return { ris: { [k]: q } }; }
    case 'fonte': if (o.u?.includes(h.id + settimana(S))) return { vuoto: 1 }; (o.u ||= []).push(h.id + settimana(S)); h.mana = manaMax(h); h.mov += 5; return { fonte: 1 };
    case 'sapere': if (o.u?.includes(h.id)) return { vuoto: 1 }; (o.u ||= []).push(h.id); return { px: esperienza(S, h, 1000, r) };
    case 'arena': if (o.u?.includes(h.id)) return { vuoto: 1 }; if (scelta === undefined) return { scegli: [['a', { st: 0 }], ['d', { st: 1 }]] }; (o.u ||= []).push(h.id); h.st[scelta === 'a' ? 0 : 1] += 2; return { st: scelta === 'a' ? 0 : 1 };
    case 'altare': if (h.mag.includes(o.m)) return { gia: 1, m: o.m }; if (!sa(h, o.m)) return { nonsa: o.m }; h.mag.push(o.m); return { magia: o.m };
    case 'torre': if (o.fatta === h.p || o.u?.includes(h.p)) return { vuoto: 1 }; (o.u ||= []).push(h.p); return { torre: scopri(S, h.p, o.i, 11) };
    case 'casa': { if (o.p !== h.p) { o.p = h.p; } if (scelta === undefined) return { assolda: o }; const n = min(+scelta, quantePuo(P, o.m, o.n)); if (n > 0 && unisci(h.es, o.m, n)) { paga(P, costoCr(o.m), n); o.n -= n; return { presi: [o.m, n] }; } return { niente: 1 }; }
    case 'rovine': if (o.vuota) return { vuoto: 1 }; if (scelta === undefined) return { scegli: [['si', { lotta: 1 }], ['no', {}]] }; return scelta === 'si' ? { lotta: { t: 'rovine', o: o.id } } : { niente: 1 };
  } return {};
}
export function dai(h, a) { const s = AR[a][1]; if (!h.art[s]) h.art[s] = a; else h.sac.push(a); return a; }
export function indossa(h, a) { const s = AR[a][1], i = h.sac.indexOf(a); if (i < 0) return; h.sac.splice(i, 1); if (h.art[s]) h.sac.push(h.art[s]); h.art[s] = a; }
// ---------- esperienza ----------
export function esperienza(S, h, n, r) { h.px += n; let l = 0; while (h.px >= soglia(h.liv + 1) && h.liv < 30) { h.liv++; l++; const g = ER[h.k].t === 'g', q = r(), i = g ? (q < .38 ? 0 : q < .7 ? 1 : q < .85 ? 2 : 3) : (q < .12 ? 0 : q < .27 ? 1 : q < .65 ? 2 : 3); h.st[i]++; h.sc.push({ st: i, ab: offri(h, r) }); } return { n, l }; }
function offri(h, r) { const A = Object.keys(h.ab).filter(k => h.ab[k] < 3), N = Object.keys(h.ab).length < 6 ? Object.keys(AB).filter(k => !h.ab[k] && (k !== 'necromanzia' || ER[h.k].f === 'cripte')) : [], a = r.shuffle(A), n = r.shuffle(N); return [a[0] || n.pop(), n[0] || a[1]].filter(Boolean); }
export function scegliAb(h, k) { const x = h.sc.shift(); if (x && k && x.ab.includes(k)) h.ab[k] = (h.ab[k] || 0) + 1; }
// ---------- battaglie ----------
const spezza = (m, n, r) => { const q = n < 4 ? 1 : min(5, r.int(2, 4) + (n > 60 ? 1 : 0)), o = V6(); for (let i = 0; i < q; i++) { const k = floor(n / q) + (i < n % q ? 1 : 0); if (k) o[i] = { k: m, n: k }; } return o; };
export const nemicoDi = (S, con) => con.t === 'mostro' ? (o => [{ k: o.m, n: o.n }])(S.O.find(o => o.id === con.o)) : con.t === 'rovine' ? (o => [{ k: o.g.m, n: o.g.n }])(S.O.find(o => o.id === con.o)) : con.t === 'eroe' ? eroeId(S, con.e).es : difesaCitta(S, S.C[con.c]).es;
function difesaCitta(S, c) { const h = eroeIn(S, c.i), es = V6(); if (h && h.p === c.p) { h.es.forEach((x, i) => es[i] = x && { ...x }); } for (const x of c.es) if (x) unisci(es, x.k, x.n); return { es, h: h?.p === c.p ? h : null }; }
export const torriDi = c => c.ed.mura ? 18 + 7 * [1, 2, 3, 4, 5, 6].filter(g => c.ed['casa' + g]).length : 0;
export function lotta(S, h, con, r) { let D; if (con.t === 'mostro' || con.t === 'rovine') { const [x] = nemicoDi(S, con); D = { es: spezza(x.k, x.n, r) }; } else if (con.t === 'eroe') { const e = eroeId(S, con.e); D = { es: e.es, eroe: e }; } else { const c = S.C[con.c], d = difesaCitta(S, c); D = { es: d.es, eroe: d.h }; con.w = 1; } return L.crea({ es: h.es, eroe: h }, D, { r, torri: con.t === 'citta' ? torriDi(S.C[con.c]) : 0 }); }
// applica l'esito: rende il racconto { v: 1 vince chi attacca, px, l, morti: scheletri, bottino, … }
export function esito(S, h, con, B, r) {
  const v = B.fine === 1, vint = v ? h : B.E[1], R = { v, cad: [L.caduti(B, 0), L.caduti(B, 1)], art: [] }, px = l => L.caduti(B, l).reduce((s, [k, n]) => s + CR[k].v * n, 0);
  h.es = L.resto(B, 0); const e = B.E[1], c = con.t === 'citta' ? S.C[con.c] : null; if (e || c) { const re = L.resto(B, 1).filter(Boolean); if (e) { e.es = V6(); if (c) c.es = V6(); for (const x of re) unisci(e.es, x.k, x.n) || c && unisci(c.es, x.k, x.n); } else if (c) { c.es = V6(); for (const x of re) unisci(c.es, x.k, x.n); } }
  if (v && B.fuga !== undefined && e) R.fuga = 1; const perde = (q, fuga) => { S.E.splice(S.E.indexOf(q), 1); if (!fuga && vint && vint !== q) { const A = [...Object.values(q.art).filter(Boolean), ...q.sac]; q.art = {}; q.sac = []; for (const a of A) { dai(vint, a); R.art.push(a); } } S.P[q.p].ing.push({ h: q, g: S.giorno + (fuga ? 1 : 7) }); };
  if (vint) { const n = px(v ? 1 : 0) + (con.t === 'citta' && v ? 500 : 0) + (v && e || !v && h ? 400 : 0); R.px = n; R.l = esperienza(S, vint, n, r).l; const ne = L.abil(vint, 'necromanzia') * (ER[vint.k].sp[0] === 'scheletro' ? 1.5 : 1); if (ne) { const m = floor(L.caduti(B, v ? 1 : 0).reduce((s, [k, n]) => s + (CR[k].q.includes('cosa') ? 0 : CR[k].v * n), 0) / CR.scheletro.v * ne / 100 * .8 + .5); if (m > 0 && unisci(vint.es, 'scheletro', m)) R.morti = m; } }
  if (v) { if (con.t === 'mostro') S.O = S.O.filter(o => o.id !== con.o); if (con.t === 'rovine') { const o = S.O.find(o => o.id === con.o); o.vuota = 1; R.bott = o.pr; S.P[h.p].ris.o += o.pr.o; dai(h, o.pr.a); R.art.push(o.pr.a); } if (e) perde(e, B.fuga); if (c) { const da = h.i; void da; muovi(S, h, c.i); R.presa = conquista(S, c, h.p); } else if (con.t === 'mostro') { /* si resta dove si era */ } }
  else { if (con.t === 'mostro') { const o = S.O.find(o => o.id === con.o); o.n = max(1, L.vivi(B, 1).reduce((s, u) => s + u.n, 0)); } if (con.t === 'rovine') { const o = S.O.find(o => o.id === con.o); o.g.n = max(1, L.vivi(B, 1).reduce((s, u) => s + u.n, 0)); } perde(h, B.fuga); }
  for (const P of S.P) vivo(S, S.P.indexOf(P)); return R;
}
export function vivo(S, p) { const P = S.P[p]; if (P.vivo && !citta(S, p).length && (!eroi(S, p).length || P.senza > 7)) { P.vivo = 0; for (const h of eroi(S, p)) S.E.splice(S.E.indexOf(h), 1); for (const o of S.O) if (o.p === p) o.p = -1; (S.fuori ||= []).push(p); } return P.vivo; }
export const vincitore = S => { const V = S.P.map((P, i) => P.vivo ? i : -1).filter(i => i >= 0); return V.length === 1 ? V[0] : -1; };
// ---------- giornate ----------
export function fineTurno(S, r) { // passa la mano. Rende { nuovo: giorno nuovo, sett }
  const P = S.P[S.chi]; if (P.vivo) { P.senza = citta(S, S.chi).length ? 0 : P.senza + 1; vivo(S, S.chi); } const R = {}; for (let g = 0; g < 8; g++) { S.chi++; if (S.chi >= S.P.length) { S.chi = 0; alba(S, r); R.nuovo = 1; if (delGiorno(S) === 1) R.sett = 1; } if (S.P[S.chi].vivo) break; } return R;
}
function alba(S, r) {
  S.giorno++; S.P.forEach((P, p) => { if (!P.vivo) return; const R = reddito(S, p); for (const k in R) P.ris[k] += R[k]; if (P.ia && P.liv === 0) P.ris.o -= round(R.o * .25); });
  for (const h of S.E) { h.mov = stradaMax(h); const c = cittaIn(S, h.i); h.mana = c?.ed.magi1 && c.p === h.p ? max(h.mana, manaMax(h)) : max(h.mana, min(manaMax(h), h.mana + 3 + round(L.stat(h, 's') * .7))); }
  if (delGiorno(S) === 1) { for (const c of S.C) { crescita(S, c, r); if (c.p < 0) { const F = FILA(c.f); unisci(c.es, F[0], ceil(CR[F[0]].cr * .5)); unisci(c.es, F[1], ceil(CR[F[1]].cr * .4)); } } for (const o of S.O) { if (o.k === 'mostro') o.n = max(o.n, round(o.n * 1.08)); if (o.k === 'casa') o.n = min(CR[o.m].cr * 3, o.n + CR[o.m].cr); } S.P.forEach((P, p) => P.vivo && taverna(S, p, r)); }
}
export { SLOT, PO };
