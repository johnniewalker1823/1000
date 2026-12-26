// Chi siede al tavolo: ragiona solo su una vista() (regole.js), dove le carte coperte altrui non ci sono.
// Immagina tante distribuzioni compatibili con quello che si è visto, le risolve e sceglie in media.
import STIMA from './stima.js';
import { risolvi, valuta, maschera, quante } from './solutore.js';
import { sm, rg, liv, brc, dic, MIZ, valore, QUOTA, CONV, lecite, mescola } from './regole.js';
// tempo massimo per decisione, in millesimi: su un telefono lento si immaginano meno mani, mai si aspetta di più
const TETTO = 1300, orologio = (o, ms = TETTO) => { const t = performance.now(), m = o.ms || ms; return () => performance.now() - t > m; };
const TUTTE = [...Array(32).keys()];
export const stima = (m, t) => { let v = 0; for (let s = 0; s < 4; s++) v += STIMA[t < 0 ? 2 : s === t ? 1 : 0][m >>> s * 8 & 255]; return v / 100; };
// pericolo a mizer: quanto ogni carta sta sopra lo scalino 7, 9, J, K
export const pericolo = m => { let v = 0; for (let s = 0; s < 4; s++) { let q = m >>> s * 8 & 255, i = 0, e = 0; for (let r = 0; r < 8; r++) if (q >> r & 1) { e = Math.max(e, r - 2 * i); i++; } v += e * (i > 1 ? .8 : 1) + (e && i ? .3 : 0); } return v; };
export const pericoloSeme = q => { let i = 0, e = 0; for (let r = 0; r < 8; r++) if (q >> r & 1) { e = Math.max(e, r - 2 * i); i++; } return e; };
const coppie = l => { const R = []; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) R.push([l[i], l[j]]); return R; };
// i migliori scarti possibili da dodici carte, a occhio
export function scarti(l, t, k = 6) { const m = maschera(l); return coppie(l).map(p => ({ sn: p, t, v: stima(m & ~(1 << p[0] | 1 << p[1]), t) })).sort((a, b) => b.v - a.v).slice(0, k); }
export function scartiMiz(l, k = 8) { const m = maschera(l); return coppie(l).map(p => ({ sn: p, v: pericolo(m & ~(1 << p[0] | 1 << p[1])) })).sort((a, b) => a.v - b.v).slice(0, k); }
// distribuisce le carte non viste rispettando i semi finiti
function spargi(pool, posti, r) {
  for (let giro = 0; giro < 40; giro++) { const q = mescola([...pool], r), cap = posti.map(p => p.n), out = posti.map(() => []), am = q.map(c => posti.map((p, i) => i).filter(i => giro > 34 || !posti[i].vuoti.includes(sm(c)))), ord = q.map((_, i) => i).sort((a, b) => am[a].length - am[b].length); let ok = true;
    for (const i of ord) { const E = am[i].filter(j => cap[j] > 0); if (!E.length) { ok = false; break; } let tot = 0; for (const j of E) tot += cap[j]; let x = r() * tot, z = E[E.length - 1]; for (const j of E) { x -= cap[j]; if (x < 0) { z = j; break; } } cap[z]--; out[z].push(q[i]); } if (ok) return out; }
  return null;
}
// una distribuzione possibile: { H: [tre maschere nell'ordine di att], sn }
export function mondo(v, r, lv = 2) {
  const A = v.att, viste = new Set(); for (const x of A) for (const c of v.note[x] || []) viste.add(c); for (const p of v.sto) for (const [, c] of p.t) viste.add(c); for (const [, c] of v.ba) viste.add(c); for (const c of v.sn || []) viste.add(c); if (v.ras) for (const c of v.tal) viste.add(c); if (v.fase === 'tallone') for (const c of v.tal) viste.add(c);
  const non = TUTTE.filter(c => !viste.has(c)), nas = A.filter(x => !v.note[x]), H = A.map(x => v.note[x] ? maschera(v.note[x]) : 0);
  if (!nas.length) return { H, sn: null };
  const dn = v.dec !== null && nas.includes(v.dec) && v.fase !== 'tallone';
  if (!dn) { const L = nas.map(x => ({ n: v.quanti[x], vuoti: v.vuoti[x] })), av = non.length - L.reduce((a, p) => a + p.n, 0); if (av > 0) L.push({ n: av, vuoti: [] }); const o = spargi(non, L, r); if (!o) return null; nas.forEach((x, i) => { H[A.indexOf(x)] = maschera(o[i]); }); return { H, sn: null }; }
  // chi ha il contratto è nascosto: ha anche il tallone, meno quello che ha scartato
  const d = v.dec, co = nas.find(x => x !== d), t = v.con ? v.con.t : -1, giocate = []; for (const p of [...v.sto.map(p => p.t), v.ba]) for (const [x, c] of p) if (x === d) giocate.push(c); const gm = maschera(giocate);
  // la forza di chi ha dichiarato deve essere credibile: si tiene la prima mano plausibile, altrimenti la più vicina
  const GIRI = lv > 1 ? 70 : lv ? 5 : 1; let buona = null, vic = 99;
  for (let giro = 0; giro < GIRI; giro++) {
    let R = non, ho = 0; if (co !== undefined) { const libere = non.filter(c => !v.tal.includes(c)), o = spargi(libere, [{ n: v.quanti[co], vuoti: v.vuoti[co] }, { n: libere.length - v.quanti[co], vuoti: [] }], r); if (!o) continue; ho = maschera(o[0]); const s = new Set(o[0]); R = non.filter(c => !s.has(c)); }
    if (R.length - 2 !== v.quanti[d]) return null; const obb = R.filter(c => v.vuoti[d].includes(sm(c))); if (obb.length > 2 && giro < GIRI - 1) continue; const rm = maschera(R) | gm;
    let P = coppie(R); if (obb.length) P = P.filter(p => obb.slice(0, 2).every(c => p.includes(c))); const Q = P.map(p => { const m = rm & ~(1 << p[0] | 1 << p[1]); return { p, m, v: v.miz ? -pericolo(m) : stima(m, t) }; }).sort((a, b) => b.v - a.v);
    let k = 0; const u = r(), lar = lv > 1 ? .3 : .55; let acc = 1 - lar; while (u > acc && k < Q.length - 1) { k++; acc += (1 - acc) * (1 - lar); } const z = Q[k];
    const e = v.miz ? -z.v : z.v - v.con.l, sb = v.miz ? Math.max(0, e - 4) : e < -.3 ? -.3 - e : e > 1.3 && v.con.l < 10 ? e - 1.3 : 0; if (sb < vic) { vic = sb; buona = [ho, maschera(R.filter(c => !z.p.includes(c))), z.p]; } if (co === undefined && !sb || r() < Math.exp(-sb * 3.5)) { vic = -1; buona = [ho, maschera(R.filter(c => !z.p.includes(c))), z.p]; break; }
    if (co === undefined && giro > 5) break;
  }
  if (!buona) return null; if (co !== undefined) H[A.indexOf(co)] = buona[0]; H[A.indexOf(d)] = buona[1]; return { H, sn: buona[2] };
}
export function mondi(v, r, n, lv) { const L = []; for (let i = 0; i < n * 2 && L.length < n; i++) { const m = mondo(v, r, lv); if (m) L.push(m); } return L; }
// quanto rende, in vist, un contratto di livello l con T prese (conto alla pari con gli altri due)
export function resa(T, l, conv) { const C = CONV[conv], V = valore(l), g = C.g, k = l - T; return k <= 0 ? V * C.pulja * 2 / 3 - (10 - T) * V * g : -k * V * g * (20 / 3 + 2) - (10 - T) * V * g; }
const PESI = [[-2, .04], [-1, .24], [0, .44], [1, .24], [2, .04]], attesa = (m, l, conv) => { const b = Math.floor(m), f = m - b; let e = 0; for (const [d, p] of PESI) e += p * ((1 - f) * resa(Math.max(0, Math.min(10, b + d)), l, conv) + f * resa(Math.max(0, Math.min(10, b + 1 + d)), l, conv)); return e; };
const qm = (v, m, br, d, su, extra = {}) => ({ H: m.H, br, d: v.att.indexOf(d), su, capo: v.att.indexOf(v.capo ?? v.att[0]), tav: v.ba.map(([x, c]) => [v.att.indexOf(x), c]), ...extra });
// ---- asta
// la mano si pesa una volta sola: nei giri dopo cambia solo la dichiarazione minima
const PESATE = new Map();
function pesa(v, lv, r, o) {
  const mia = v.note[v.g], mm = maschera(mia), k = `${mm},${lv},${v.conv},${v.att.indexOf(v.g)},${o.leggero ? 1 : 0}`; if (PESATE.has(k)) return PESATE.get(k); if (PESATE.size > 40) PESATE.clear();
  const tardi = orologio(o, 1100), alt = TUTTE.filter(c => !mia.includes(c)), io = v.att.indexOf(v.g), Q = []; for (let i = 0; i < 24; i++) { const p = mescola([...alt], r); Q.push([p, [...mia, p[0], p[1]]]); }
  const medie = [-1, 0, 1, 2, 3].map(t => [t, Q.reduce((a, [, l]) => a + scarti(l, t, 1)[0].v, 0) / Q.length]).sort((a, b) => b[1] - a[1]), W = { medie, V: [], pt: {}, N: 0, per: 0 }, dai = (h, p) => { const H = [0, 0, 0]; H[io] = h; H[(io + 1) % 3] = maschera(p.slice(0, 10)); H[(io + 2) % 3] = maschera(p.slice(10)); return H; };
  if (medie[0][1] >= 4.1) { const nT = o.leggero ? 6 : [10, 6, 14][lv], K = o.leggero ? 1 : [0, 1, 3][lv]; let f = 0; for (let i = 0; i < nT && !(i > 3 && tardi()); i++, f++) { const [p, l] = Q[i]; for (const [t] of medie.slice(0, lv ? 2 : 1)) { const z = scarti(l, t, 1)[0], h = maschera(l) & ~(1 << z.sn[0] | 1 << z.sn[1]); let e = z.v; if (K) { let s = 0; const resto = p.slice(2); for (let k = 0; k < K; k++) { if (k) mescola(resto, r); const T = risolvi({ H: dai(h, resto), br: t, d: io, su: true, capo: 0 }); s += T; (W.pt[t] ??= []).push(T); } e = K > 1 ? .7 * s / K + .3 * z.v : .4 * s + .6 * z.v; } else e += (r() - .5) * 1.4; W.V.push([i, t, e]); } } W.nT = f; W.N = f * Math.max(1, K); }
  const c = Q.map(([p, l]) => [scartiMiz(l, 1)[0], p, l]); W.per = c.reduce((a, x) => a + x[0].v, 0) / c.length; if (W.per < (lv ? 4.2 : 3.2)) { let s = 0, z0 = 0, n = 0; const nn = o.leggero ? 6 : lv > 1 ? 16 : 6, lim = orologio({}, 900); for (let i = 0; i < nn && !(i > 3 && lim()); i++, n++) { const [z, p, l] = c[i], T = risolvi({ H: dai(maschera(l) & ~(1 << z.sn[0] | 1 << z.sn[1]), p.slice(2)), br: -1, d: io, su: false, capo: 0 }); s += T; if (!T) z0++; } W.P0 = z0 / n; W.Tm = s / n; }
  PESATE.set(k, W); return W;
}
export function asta(v, lv, r, o = {}) {
  const L = v.dich; if (!L.length) return { m: -1, inf: { chiuso: 1 } }; const W = pesa(v, lv, r, o), conv = v.conv, C = CONV[conv], soglia = -8 - (o.osa || 0), minB = L.find(b => b !== MIZ), inf = { ...W, V: undefined, minB, ev: -99, miz: -999, t: W.medie[0][0], att: W.medie[0][1] };
  if (W.nT && minB !== undefined) { const best = Array(W.nT).fill(-99); for (const [i, t, e] of W.V) for (let l = liv(minB); l <= 10; l++) if (dic(l, t) >= minB) best[i] = Math.max(best[i], attesa(e, l, conv)); inf.ev = best.reduce((a, x) => a + x, 0) / W.nT; }
  if (W.P0 !== undefined) { inf.miz = (W.P0 * 10 * C.pulja - W.Tm * 100 * C.g) * 2 / 3; if (L.includes(MIZ) && inf.miz > soglia + 10 && inf.miz > inf.ev) return { m: MIZ, inf }; }
  return { m: inf.ev > soglia ? minB : -1, inf };
}
// ---- scarto e contratto insieme
export function scarto(v, lv, r, o = {}) {
  const mia = v.note[v.g], io = v.att.indexOf(v.g), min = v.alta.b, n = o.leggero ? 6 : [4, 6, 20][lv], W = [], tardi = orologio(o); const alt = TUTTE.filter(c => !mia.includes(c)); for (let i = 0; i < n; i++) { const p = mescola([...alt], r); W.push([maschera(p.slice(0, 10)), maschera(p.slice(10))]); } const mm = maschera(mia), monta = (z, w) => { const H = [0, 0, 0]; H[io] = mm & ~(1 << z.sn[0] | 1 << z.sn[1]); H[(io + 1) % 3] = w[0]; H[(io + 2) % 3] = w[1]; return H; };
  if (min === MIZ) { const C = scartiMiz(mia, lv ? 7 : 2); for (const z of C) z.T = []; for (const [i, w] of W.entries()) { if (i > 3 && tardi()) break; for (const z of C) z.T.push(risolvi({ H: monta(z, w), br: -1, d: io, su: false, capo: 0 })); } for (const z of C) { const q = z.T.length; z.Tm = z.T.reduce((a, x) => a + x, 0) / q; z.p = z.T.filter(x => !x).length / q; z.e = z.p * 10 - z.Tm * 10; } C.sort((a, b) => b.e - a.e || a.v - b.v); return { m: { sn: C[0].sn, b: MIZ }, inf: { C, N: C[0].T.length } }; }
  let C = []; for (let t = -1; t < 4; t++) if (dic(10, t) >= min) C.push(...scarti(mia, t, lv ? 4 : 1)); C.sort((a, b) => b.v - a.v); C = C.slice(0, lv ? 9 : 1); for (const z of C) z.T = [];
  for (const [i, w] of W.entries()) { if (i > 3 && tardi()) break; if (i === 6 && lv > 1) { for (const z of C) z.q = z.T.reduce((a, x) => a + x, 0) / 6 * .8 + z.v * .2; C.sort((a, b) => b.q - a.q); C = C.slice(0, 4); } for (const z of C) z.T.push(risolvi({ H: monta(z, w), br: z.t, d: io, su: true, capo: 0 })); }
  for (const z of C) { const T = z.T, q = T.length, f = q < 8 ? .6 : .85; z.Tm = T.reduce((a, x) => a + x, 0) / q; z.e = -1e9; for (let l = 6; l <= 10; l++) if (dic(l, z.t) >= min) { const e = T.reduce((a, x) => a + resa(x, l, v.conv), 0) / q * f + attesa(z.Tm, l, v.conv) * (1 - f); if (e > z.e) { z.e = e; z.b = dic(l, z.t); z.p = T.filter(x => x >= l).length / q; } } }
  C.sort((a, b) => b.e - a.e || b.v - a.v); return { m: { sn: C[0].sn, b: C[0].b }, inf: { C, N: C[0].T.length } };
}
// contratto per le dieci carte già scelte
export function contrattoDi(v, lv, r, o = {}) { const mia = v.note[v.g], io = v.att.indexOf(v.g), min = v.alta.b, n = 16, tardi = orologio(o), via = new Set([...mia, ...(v.sn || [])]), alt = TUTTE.filter(c => !via.has(c)), mm = maschera(mia), C = [], S = {}; for (let i = 0; i < n; i++) { if (i > 3 && tardi()) break; const p = mescola([...alt], r), H = [0, 0, 0]; H[io] = mm; H[(io + 1) % 3] = maschera(p.slice(0, 10)); H[(io + 2) % 3] = maschera(p.slice(10)); for (let t = -1; t < 4; t++) if (dic(10, t) >= min) (S[t] ??= []).push(risolvi({ H, br: t, d: io, su: true, capo: 0 })); } for (const k in S) { const t = +k, T = S[k], q = T.length, Tm = T.reduce((a, x) => a + x, 0) / q; for (let l = 6; l <= 10; l++) if (dic(l, t) >= min) C.push({ t, l, b: dic(l, t), Tm, p: T.filter(x => x >= l).length / q, e: T.reduce((a, x) => a + resa(x, l, v.conv), 0) / q }); } C.sort((a, b) => b.e - a.e); return { m: C[0].b, inf: { C, N: S[Object.keys(S)[0]].length } }; }
// ---- vist o passo
export function vist(v, lv, r, o = {}) {
  const { l, t } = v.con, V = valore(l), C = CONV[v.conv], Q = QUOTA(l), io = v.vis.d.indexOf(v.g), altro = v.vis.d[1 - io], n = o.leggero ? 8 : [6, 8, 28][lv], tardi = orologio(o, 1100), W = mondi(v, r, n, lv), costa = V * C.resp * 10 * C.g * 2 / 3; let solo = 0, due = 0, d = 0, giu = 0;
  const mio = maschera(v.note[v.g]), forza = m => { let x = .3; for (let s = 0; s < 4; s++) { const q = m >>> s * 8 & 255; x += s === t ? quante(q) * .35 + (q >> 7 & 1) * .7 + (q >> 6 & 1) * .5 : (q >> 7 & 1) + (q >> 6 & 1) * .6 + (q >> 5 & 1) * .2; } return x; };
  let N = 0; for (const w of W) { if (N > 4 && tardi()) break; N++; const T = lv || r() < .6 ? risolvi(qm(v, w, t, v.dec, true, { capo: 0, tav: [] })) : Math.round(stima(w.H[v.att.indexOf(v.dec)], t)), p = 10 - T; d += p; const k = Math.max(0, l - T), f = forza(mio) / (forza(mio) + forza(w.H[v.att.indexOf(altro)])), q = p * f; if (k) giu++; const bene = k * V * C.g * (1 + 10 / 3);
    solo += (k && C.gent ? .5 : 1) * p * V * C.g - Math.max(0, Q - p) * costa + bene; due += q * V * C.g - (Q === 1 ? (io ? Math.max(0, 1 - p) : 0) : Math.min(Math.max(0, Q - p), Math.max(0, Q / 2 - q))) * costa + (k && C.gent ? 0 : 0); }
  N ||= 1; solo /= N; due /= N; d /= N; const osa = (o.vis || 0) + (lv ? 0 : (r() - .5) * V * 2), inf = { solo, due, d, giu: giu / N, Q, N, V }, primoV = v.vis.r[0] === 'V', mezzo = v.risp.includes('M') ? Q / 2 * V * C.g : -99;
  if (io === 1 && primoV) return { m: due + osa > 0 ? 'V' : 'P', inf }; if (solo + osa > Math.max(0, mezzo)) return { m: 'V', inf }; return { m: mezzo > 0 ? 'M' : 'P', inf };
}
// ---- la carta
// regola pratica di chi gioca a occhio
export function istinto(v, r) {
  const L = v.leg, g = v.tu, evita = v.ras || v.miz && g === v.dec, br = v.con.t, T = v.ras && v.conv !== 'rostov' && v.sto.length < 2 ? v.tal[v.sto.length] : -1, seme = T >= 0 ? sm(T) : v.ba.length ? sm(v.ba[0][1]) : -1; if (L.length === 1) return L[0];
  const alto = l => l.reduce((a, c) => rg(c) > rg(a) ? c : a), basso = l => l.reduce((a, c) => rg(c) < rg(a) ? c : a), non = l => { const x = l.filter(c => sm(c) !== br); return x.length ? x : l; };
  let top = -1, chi = -1; for (const [x, c] of v.ba) if (top < 0 ? sm(c) === seme : sm(c) === sm(top) ? c > top : sm(c) === br) { top = c; chi = x; } const vince = c => top < 0 ? seme < 0 || sm(c) === seme : sm(c) === sm(top) ? c > top : sm(c) === br;
  if (evita || v.miz) { if (seme < 0) return basso(L); if (sm(L[0]) !== seme) return v.miz && g !== v.dec ? alto(L) : alto(L); if (v.miz && g !== v.dec) return basso(L); const p = L.filter(c => !vince(c)); return p.length ? alto(p) : v.ba.length === 2 ? alto(L) : basso(L); }
  if (seme < 0) { const as = L.filter(c => rg(c) === 7); if (g === v.dec) { const b = L.filter(c => sm(c) === br); if (b.length > 2) return alto(b); if (as.length) return as[0]; return basso(L); } if (as.length) return non(as)[0]; return basso(non(L)); }
  const w = L.filter(vince), amico = chi >= 0 && chi !== v.dec && g !== v.dec; if (amico && rg(top) > 5) return basso(L); return w.length ? v.ba.length === 2 ? basso(w) : alto(w) : basso(non(L));
}
// carte che valgono uguale: basta provarne una
function gruppi(v, L) { const mie = new Set(v.note[v.tu]), via = new Set(); for (const p of v.sto) for (const [, c] of p.t) via.add(c); for (const c of v.sn || []) via.add(c); const G = []; for (const c of [...L].sort((a, b) => a - b)) { const u = G[G.length - 1]; if (u && sm(u[0]) === sm(c)) { let ok = true; for (let x = u[u.length - 1] + 1; x < c; x++) if (!via.has(x) && !mie.has(x)) ok = false; if (ok) { u.push(c); continue; } } G.push([c]); } return G; }
export function utile(v, p) { // valore finale per chi ha dichiarato, viste le prese p fatte da chi dichiara
  const l = v.con.l, V = valore(l), C = CONV[v.conv], Q = QUOTA(l), w = v.vis ? v.vis.r.filter(x => x === 'V').length : 0; let u = resa(p, l, v.conv); if (w && 10 - p < Q) u += (Q - 10 + p) * V * C.resp * 10 * C.g; return u;
}
export function carta(v, lv, r, o = {}) {
  const L = v.leg; if (L.length === 1) return { m: L[0], inf: { uno: 1 } }; if (lv === 0 && !o.per && r() < (v.miz ? .5 : .75)) return { m: r() < .1 ? L[Math.floor(r() * L.length)] : istinto(v, r), inf: {} };
  const g = v.tu, resto = v.quanti[g], G = gruppi(v, L); if (G.length === 1) return { m: G[0][0], inf: { pari: 1 } }; let n = o.leggero ? 6 : lv > 1 ? 22 : lv ? 5 : 2; if (v.ras && resto > 7) n = Math.ceil(n * .5); if (o.n) n = o.n; const t0 = performance.now(), ms = o.ms || TETTO;
  const d = v.ras ? g : v.dec, su = !v.ras && !v.miz, io = v.att.indexOf(g), S = G.map(() => ({ u: 0, p: 0, ok: 0 })), prese = v.pr[d]; let N = 0;
  for (let i = 0; i < n; i++) { if (N > 1 && performance.now() - t0 > ms) break; const w = mondo(v, r, lv); if (!w) continue; const V = valuta(qm(v, w, v.con.t, d, su, { tocca: io, ...(v.ras && v.conv !== 'rostov' && resto > 8 ? { tal: [v.tal[0], v.tal[1] ?? pescaT(w, v, r)], primo: 0, quattro: v.n === 4 } : {}) }), G.map(x => x[0])); N++; V.forEach(([, p], k) => { const T = prese + p; S[k].p += T; S[k].u += v.ras ? -T * 10 + (T ? 0 : 6) : v.miz ? T ? -T * 10 : 10 : utile(v, T); if (v.ras || v.miz ? T === 0 : T >= v.con.l) S[k].ok++; }); }
  if (!N) return { m: istinto(v, r), inf: {} }; const seg = g === d ? 1 : -1, ist = istinto(v, r), K = G.map((x, k) => ({ c: x[0], gr: x, u: seg * S[k].u / N, p: S[k].p / N, ok: S[k].ok / N })); K.sort((a, b) => b.u - a.u || (b.gr.includes(ist) ? 1 : 0) - (a.gr.includes(ist) ? 1 : 0) || rg(a.c) - rg(b.c));
  // a parità quasi piena vince la regola pratica
  const top = K.filter(k => K[0].u - k.u < (v.ras || v.miz ? .35 : valore(v.con.l) * .25)), z = top.find(k => k.gr.includes(ist)) || K[0]; return { m: z.gr.includes(ist) ? ist : z.c, inf: { K, N, scelta: z } };
}
const pescaT = (w, v, r) => { const m = w.H[0] | w.H[1] | w.H[2] | maschera(v.tal) | maschera(v.sto.flatMap(p => p.t.map(x => x[1]))) | maschera(v.ba.map(x => x[1])), L = TUTTE.filter(c => !(m >>> c & 1)); return L.length ? L[Math.floor(r() * L.length)] : v.tal[0]; };
// una decisione qualunque, dalla fase
export function decidi(v, lv, r, o = {}) { return v.fase === 'asta' ? asta(v, lv, r, o) : v.fase === 'scarto' ? scarto(v, lv, r, o) : v.fase === 'contratto' ? contrattoDi(v, lv, r, o) : v.fase === 'vist' ? vist(v, lv, r, o) : v.fase === 'modo' ? { m: 'A', inf: {} } : carta(v, lv, r, o); }
