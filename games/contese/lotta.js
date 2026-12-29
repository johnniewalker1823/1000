// La battaglia: campo a esagoni 8×11, chi attacca in basso, chi difende in alto. Regole pure, senza disegno.
import { CR, AB, MA, AR, ER } from './dati.js';
const { max, min, floor, round, abs, ceil } = Math;
export const W = 8, R = 11, NN = W * R, MURO = 3, PORTA = MURO * W + 4;
export const xy = i => [i % W, i / W | 0], ii = (x, y) => x < 0 || y < 0 || x >= W || y >= R ? -1 : y * W + x;
const V = [...Array(NN)].map((_, i) => { const [x, y] = xy(i), d = y & 1; return [[x - 1, y], [x + 1, y], [x - 1 + d, y - 1], [x + d, y - 1], [x - 1 + d, y + 1], [x + d, y + 1]].map(([a, b]) => ii(a, b)).filter(j => j >= 0); });
export const vicini = i => V[i];
export const dist = (a, b) => { const [x1, y1] = xy(a), [x2, y2] = xy(b), q1 = x1 - (y1 - (y1 & 1)) / 2, q2 = x2 - (y2 - (y2 & 1)) / 2; return (abs(q1 - q2) + abs(y1 - y2) + abs(q1 + y1 - q2 - y2)) / 2; };
// ---------- eroi e valori ----------
export const effetto = (e, k) => e ? Object.values(e.art || {}).reduce((s, a) => s + (a && AR[a][3][k] || 0), 0) : 0;
export const abil = (e, k) => { const g = e?.ab?.[k] || 0; return g ? AB[k][2][g - 1] : 0; };
export const stat = (e, k) => e ? e.st['adps'.indexOf(k)] + effetto(e, k) : 0;
const val1 = {}; for (const k in CR) { const c = CR[k], q = c.q, dm = (c.d1 + c.d2) / 2 * (1 + .05 * c.a) * (q.includes('doppio') || q.includes('doppiotiro') ? 1.7 : 1) * (c.ti ? 1.35 : 1) * (q.includes('silenzioso') ? 1.2 : 1) * (q.includes('intorno') || q.includes('soffio') || q.includes('nube') ? 1.2 : 1) * (q.includes('carica') ? 1.1 : 1), vi = c.v * (1 + .05 * c.d) * (q.includes('sangue') ? 1.35 : 1) * (q.includes('rigenera') ? 1.2 : 1); val1[k] = Math.sqrt(dm * vi) * (1 + .05 * (c.p - 5)) * (q.includes('vola') ? 1.08 : 1); }
export const valore = k => val1[k];
export const forza = es => es.reduce((s, x) => s + (x ? x.n * val1[x.k] : 0), 0);
export const forzaE = e => e ? Math.sqrt((1 + .05 * stat(e, 'a')) * (1 + .05 * stat(e, 'd'))) * (1 + .012 * stat(e, 'p') * min(1, (e.mana || 0) / 20) * 2) : 1;
// ---------- inizio ----------
const POSTI = { 1: [4], 2: [2, 5], 3: [1, 4, 6], 4: [1, 3, 5, 7], 5: [0, 2, 4, 5, 7], 6: [0, 1, 3, 4, 6, 7] };
// A, D: { es: [{k,n}|null], eroe }, o: { mura: numero di torri 0/2, forzaT, r }
export function crea(A, D, o = {}) {
  const r = o.r, B = { U: [], ost: [], giro: 0, chi: null, E: [A.eroe || null, D.eroe || null], usata: [0, 0], fine: 0, mura: null, torri: o.torri || 0, ini: [0, 0], ido: 0 };
  [A, D].forEach((L, l) => { const es = L.es.map((x, s) => x && x.n > 0 ? { ...x, s } : null).filter(Boolean), P = POSTI[es.length] || []; es.forEach((x, j) => { const c = CR[x.k]; B.U.push({ id: B.ido++, l, k: x.k, n: x.n, n0: x.n, pv: c.v, i: ii(P[j], l ? 0 : R - 1), ti: c.ti, ef: {}, ris: 0, fatto: 0, att: 0, dif: 0, s: x.s }); B.ini[l] += x.n * val1[x.k]; }); });
  if (o.torri) { B.mura = {}; for (let x = 0; x < W; x++) B.mura[MURO * W + x] = 2; }
  const n = o.torri ? 2 : r.int(4, 8); for (let t = 0; t < 60 && B.ost.length < n; t++) { const i = ii(r.int(0, W - 1), o.torri ? r.int(5, 8) : r.int(2, 8)); if (B.ost.includes(i)) continue; B.ost.push(i); if (!collegato(B)) B.ost.pop(); }
  B.mor = [morale(B, 0), morale(B, 1)]; B.fo = B.E.map(e => (e ? abil(e, 'fortuna') + effetto(e, 'fo') : 0)); return B;
}
function collegato(B) { const O = new Set(B.ost), f = [ii(0, R - 1)], v = new Set(f); while (f.length) for (const j of V[f.pop()]) if (!O.has(j) && !v.has(j)) { v.add(j); f.push(j); } return v.size === NN - O.size; }
function morale(B, l) { const U = B.U.filter(u => u.l === l), P = new Set(U.map(u => CR[u.k].f || 'x')), e = B.E[l]; let m = P.size === 1 && !P.has('x') ? 1 : P.size > 2 ? 2 - P.size : 0; if (P.has('cripte') && P.size > 1) m--; m += abil(e, 'comando') + effetto(e, 'mor'); if (B.U.some(u => u.l !== l && CR[u.k].q.includes('paura'))) m--; return max(-3, min(3, m)); }
export const ha = (u, q) => CR[u.k].q.includes(q), sp = (B, u) => { const e = B.E[u.l]; return e && ER[e.k]?.sp[0] === u.k; };
export const passo = (B, u) => { let p = CR[u.k].p + (u.ef.fretta ? 3 : 0) + effetto(B.E[u.l], 'pas'); if (sp(B, u) && ['cavaliere', 'nano', 'ogre'].includes(u.k)) p++; if (u.ef.lentezza || u.ef.gelo) p = ceil(p / 2); return p; };
export const att = (B, u) => CR[u.k].a + stat(B.E[u.l], 'a') + (u.ef.furia ? 6 : 0) - (u.ef.contagio ? 3 : 0) + (sp(B, u) ? { cavaliere: 3, balestriere: 2, elfo: 2, vampiro: 2, ogre: 2, cavalupi: 2 }[u.k] || 0 : 0);
export const dife = (B, u) => CR[u.k].d + stat(B.E[u.l], 'd') + (u.ef.pietra ? 6 : 0) + (sp(B, u) ? { balestriere: 2, nano: 3, vampiro: 2, cavalupi: 2 }[u.k] || 0 : 0);
export const vivi = (B, l) => B.U.filter(u => u.n > 0 && (l === undefined || u.l === l));
export const su = (B, i) => B.U.find(u => u.n > 0 && u.i === i);
export const tot = u => (u.n - 1) * CR[u.k].v + u.pv;
export const dentro = i => (i / W | 0) < MURO;
const chiuso = (B, u, i) => B.ost.includes(i) || (B.mura?.[i] > 0 && !(u.l === 1 && i === PORTA));
// caselle dove si arriva: Map casella → [passi, da dove]
export function arrivi(B, u, lim) {
  const p = lim ?? passo(B, u), occ = new Set(vivi(B).map(x => x.i)), M = new Map([[u.i, [0, -1]]]); if (u.ef.radici && lim === undefined) return M;
  if (ha(u, 'vola')) { for (let i = 0; i < NN; i++) { const d = dist(u.i, i); if (d && d <= p && !occ.has(i) && !B.ost.includes(i) && !(B.mura?.[i] > 0)) M.set(i, [d, u.i]); } return M; }
  let f = [u.i]; for (let d = 1; d <= p && f.length; d++) { const g = []; for (const i of f) for (const j of V[i]) if (!M.has(j) && !occ.has(j) && !chiuso(B, u, j)) { M.set(j, [d, i]); g.push(j); } f = g; } return M;
}
export const strada = (M, i) => { const o = []; while (i >= 0 && M.has(i)) { o.unshift(i); i = M.get(i)[1]; } return o; };
export const bloccato = (B, u) => V[u.i].some(j => { const x = su(B, j); return x && x.l !== u.l; });
export const tiraPuo = (B, u) => u.ti > 0 && !bloccato(B, u);
const riparo = (B, u, t) => B.mura && u.l === 0 && t.l === 1 && dentro(t.i) && !dentro(u.i) && B.mura[MURO * W + min(W - 1, xy(t.i)[0])] > 0;
// moltiplicatore del danno di u su t
function molt(B, u, t, o) {
  const A = att(B, u), D = dife(B, t); let m = A >= D ? min(3, 1 + .05 * (A - D)) : max(.3, 1 - .025 * (D - A)); const e = B.E[u.l], f = B.E[t.l];
  if (o.tiro) { m *= 1 + abil(e, 'tiro') / 100; if (dist(u.i, t.i) > 6 && !(u.k === 'elfo' && sp(B, u))) m *= .5; if (riparo(B, u, t)) m *= .5; } else { m *= 1 + abil(e, 'offesa') / 100; if (CR[u.k].ti) m *= .5; if (o.corsa && ha(u, 'carica') && !ha(t, 'picca')) m *= 1 + .05 * o.corsa; }
  m *= 1 - abil(f, 'corazza') / 100; if (t.ef.scudo) m *= .75; if (t.dif) m *= .75; return m;
}
const lim = (u, m) => { const c = CR[u.k]; let a = c.d1, b = c.d2; if (u.ef.benedizione) a = b; if (u.ef.maledizione) b = a; return [a * m, b * m]; };
const morti = (t, d) => { const q = tot(t); if (d >= q) return t.n; return t.n - ceil((q - d) / CR[t.k].v); };
// previsione: danno e caduti, e la risposta che si riceve
export function stima(B, u, t, o = {}) {
  const [a, b] = lim(u, molt(B, u, t, o)), x = ha(u, o.tiro ? 'doppiotiro' : 'doppio') ? 2 : 1, d = [max(1, round(a * u.n)) * x, max(1, round(b * u.n)) * x], k = d.map(q => morti(t, q)), s = { d, k };
  if (!o.tiro && !ha(u, 'silenzioso') && (!t.ris || ha(t, 'pronto')) && !t.ef.cecita && k[1] < t.n) { const re = t.n - (k[0] + k[1]) / 2, [c, e] = lim(t, molt(B, t, u, {})); s.r = [max(1, round(c * re)), max(1, round(e * re))]; s.rk = s.r.map(q => morti(u, q)); } return s;
}
export const danniMagia = (B, l, s, t) => { const e = B.E[l], p = stat(e, 'p'), q = { dardo: 12 + 11 * p, fulmine: 15 + 22 * p, gelo: 12 + 14 * p, fuoco: 15 + 14 * p, catena: 20 + 26 * p }[s] || 0; return round(q * (1 + abil(e, 'stregoneria') / 100) * (ER[e.k]?.sp[0] === s ? 1.25 : 1) * (t && ha(t, 'scudomagia') ? .5 : 1)); };
export const quantaCura = (B, l, s) => { const e = B.E[l], p = stat(e, 'p'); return round((s === 'cura' ? 20 + 10 * p : 40 + 28 * p) * (ER[e.k]?.sp[0] === s ? 2 : 1)); };
const MENTE = ['benedizione', 'maledizione', 'cecita', 'furia'];
export function magiaPuo(B, l, s, t) { // t: squadra o casella
  const m = MA[s], e = B.E[l]; if (!e || !e.mag.includes(s) || B.usata[l] || e.mana < m[2] || m[3] === 'm') return false; if (t === undefined || m[3] === 'z') return true; if (!t) return false; if (m[3] === 'n' ? t.l === l : t.l !== l) return false; if (MENTE.includes(s) && (ha(t, 'morto') || ha(t, 'cosa'))) return false; if (s === 'cura' && (ha(t, 'morto') || t.pv === CR[t.k].v && !['lentezza', 'maledizione', 'cecita', 'gelo', 'contagio', 'radici'].some(x => t.ef[x]))) return false; if (s === 'rialza' && t.n === t.n0 && t.pv === CR[t.k].v) return false; return true;
}
// ---------- colpi ----------
function togli(B, t, d, ev) { const q = tot(t), m = morti(t, d); d = min(d, q); const v = CR[t.k].v, re = q - d; t.n = ceil(re / v); t.pv = re - (t.n - 1) * v; if (t.n <= 0) { t.n = 0; t.pv = 0; ev.push({ k: 'muore', u: t.id }); } delete t.ef.cecita; return [d, m]; }
function tira_(u, B, r) { const [a, b] = lim(u, 1); if (a === b) return a * u.n; const k = min(u.n, 10); let s = 0; for (let i = 0; i < k; i++) s += r.int(round(a), round(b)); return s * u.n / k; }
function colpo(B, u, t, o, r, ev) {
  let d = tira_(u, B, r) * molt(B, u, t, o), fo = 0; if (r() < .05 * B.fo[u.l]) { d *= 2; fo = 1; } d = max(1, round(d)); const altri = [];
  const V1 = x => !ha(x, 'morto') && !ha(x, 'cosa'); if (!o.risposta || ha(u, 'intorno')) { if (ha(u, 'soffio') && !o.tiro) { const [x1, y1] = xy(u.i), b = V[t.i].filter(j => dist(j, u.i) === 2).map(j => su(B, j)).find(Boolean); void x1; void y1; if (b && b !== u) altri.push([b, 1]); } if (ha(u, 'intorno') && !o.tiro) for (const j of V[u.i]) { const x = su(B, j); if (x && x.l !== u.l && x !== t) altri.push([x, 1]); } if (o.tiro && ha(u, 'nube')) for (const j of V[t.i]) { const x = su(B, j); if (x && V1(x)) altri.push([x, .5]); } }
  const [dd, m] = togli(B, t, d, ev), E = { k: o.tiro ? 'tiro' : 'colpo', u: u.id, t: t.id, d: dd, m, fo, ris: o.risposta, altri: [] }; for (const [x, q] of altri) { const [a, b] = togli(B, x, max(1, round(d * q * (molt(B, u, x, o) / molt(B, u, t, o)))), ev); E.altri.push([x.id, a, b]); }
  // le morti vanno raccontate dopo il colpo
  const mo = ev.filter(x => x.k === 'muore' && !x.v); for (const x of mo) ev.splice(ev.indexOf(x), 1); ev.push(E, ...mo.map(x => ({ ...x, v: 1 })));
  if (ha(u, 'sangue') && V1(t) && u.n > 0) { const c = CR[u.k], q = min(tot(u) + round(dd * .5), u.n0 * c.v), n = ceil(q / c.v), p = n - u.n; u.pv = q - (n - 1) * c.v; u.n = n; if (dd > 1) ev.push({ k: 'sangue', u: u.id, m: p }); }
  if (t.n > 0) { if (ha(u, 'radici') && !o.tiro) { t.ef.radici = 1; ev.push({ k: 'ef', u: t.id, e: 'radici' }); } if (ha(u, 'contagio')) { t.ef.contagio = 2; } if (ha(u, 'abbaglia') && !ha(t, 'morto') && !ha(t, 'cosa') && r() < .2) { t.ef.cecita = 1; ev.push({ k: 'ef', u: t.id, e: 'cecita' }); } }
  if (ha(t, 'ardore') && !o.tiro && u.n > 0 && t.n > 0) { const [a, b] = togli(B, u, t.n * 6, ev); ev.push({ k: 'brucia', u: u.id, d: a, m: b }); } return dd;
}
// ---------- giro ----------
export const ordine = B => { const L = vivi(B).filter(u => !u.fatto), v = u => passo(B, u) + (u.l === 0 ? .1 : 0) - u.id * .001; return [...L.filter(u => !u.att).sort((a, b) => v(b) - v(a)), ...L.filter(u => u.att).sort((a, b) => v(a) - v(b))]; };
export function finita(B) { const a = vivi(B, 0).length, d = vivi(B, 1).length; if (!a || !d) B.fine = a ? 1 : 2; return B.fine; }
function giro(B, r, ev) {
  B.giro++; B.usata = [0, 0]; for (const u of vivi(B)) { u.fatto = u.att = u.ris = 0; for (const k in u.ef) if (k !== 'radici' && k !== 'cecita' && --u.ef[k] <= 0) delete u.ef[k]; } ev.push({ k: 'giro', n: B.giro });
  if (B.giro > 60) { const f = l => vivi(B, l).reduce((s, u) => s + u.n * val1[u.k], 0); B.fine = f(0) > f(1) ? 1 : 2; return; }
  if (B.mura) { const ab = B.E[0]?.ab?.assedio || 0; for (let q = 0; q < max(1, ab); q++) { const S = Object.keys(B.mura).map(Number).filter(i => B.mura[i] > 0); if (!S.length) break; const i = B.mura[PORTA] > 0 ? PORTA : r.pick(S), ok = ab || r() < .75; if (ok) B.mura[i]--; ev.push({ k: 'mura', i, hp: B.mura[i], ok }); if (ok && !B.mura[i]) { const x = su(B, i); void x; } }
    for (let q = 0; q < 2; q++) { const T = vivi(B, 0); if (!T.length) break; const t = T.sort((a, b) => b.n * val1[b.k] - a.n * val1[a.k])[min(q, T.length - 1)], [d, m] = togli(B, t, B.torri, ev); ev.push({ k: 'torre', q, t: t.id, d, m }); } if (finita(B)) return; }
}
// passa alla squadra seguente; gli eventi finiscono in ev
export function avanti(B, r, ev = []) {
  for (let g = 0; g < 400; g++) {
    if (finita(B)) { B.chi = null; return ev; } let u = ordine(B)[0]; if (!u) { giro(B, r, ev); if (B.fine) { B.chi = null; return ev; } continue; }
    if (!u.att) { u.dif = 0; if (u.ef.cecita) { u.fatto = 1; if (--u.ef.cecita <= 0) delete u.ef.cecita; ev.push({ k: 'salta', u: u.id, p: 'cecita' }); continue; } if (ha(u, 'rigenera') && u.pv < CR[u.k].v) { u.pv = CR[u.k].v; ev.push({ k: 'cura', u: u.id, m: 0 }); } const m = ha(u, 'morto') || ha(u, 'cosa') ? 0 : B.mor[u.l]; if (m < 0 && !u.ex && r() < -m * .08) { u.fatto = 1; ev.push({ k: 'salta', u: u.id, p: 'morale' }); continue; } }
    B.chi = u.id; ev.push({ k: 'turno', u: u.id }); return ev;
  } return ev;
}
// az: { k: 'va', i } · { k: 'colpisci', t, i } · { k: 'tira', t } · { k: 'aspetta' } · { k: 'difendi' } · { k: 'magia', s, i } · { k: 'fuga' }
export function fa(B, az, r) {
  const ev = [], u = B.U.find(x => x.id === B.chi); if (!u || B.fine) return ev;
  if (az.k === 'fuga') { B.fine = u.l ? 1 : 2; B.fuga = 1; B.chi = null; return ev; }
  if (az.k === 'magia') { magia(B, u.l, az.s, az.i, r, ev); if (finita(B)) B.chi = null; else if (u.n <= 0) avanti(B, r, ev); return ev; }
  if (az.k === 'aspetta' && !u.att) { u.att = 1; ev.push({ k: 'aspetta', u: u.id }); return avanti(B, r, ev); }
  let corsa = 0; const muovi = i => { if (i === u.i || i === undefined) return true; const M = arrivi(B, u); if (!M.has(i)) return false; const via = ha(u, 'vola') ? [u.i, i] : strada(M, i); corsa = M.get(i)[0]; ev.push({ k: 'muovi', u: u.id, via, vola: ha(u, 'vola') }); u.i = i; return true; };
  if (az.k === 'va') muovi(az.i); else if (az.k === 'difendi' || az.k === 'aspetta') { u.dif = 1; ev.push({ k: 'difendi', u: u.id }); }
  else if (az.k === 'tira') { const t = B.U.find(x => x.id === az.t); if (t?.n > 0 && tiraPuo(B, u)) { for (let q = 0; q < (ha(u, 'doppiotiro') ? 2 : 1) && t.n > 0 && u.ti > 0; q++) { u.ti--; colpo(B, u, t, { tiro: 1 }, r, ev); } } }
  else if (az.k === 'colpisci') { const t = B.U.find(x => x.id === az.t); if (t?.n > 0 && muovi(az.i) && V[u.i].includes(t.i)) { colpo(B, u, t, { corsa }, r, ev); if (t.n > 0 && u.n > 0 && !ha(u, 'silenzioso') && (!t.ris || ha(t, 'pronto')) && !t.ef.cecita) { t.ris = 1; colpo(B, t, u, { risposta: 1 }, r, ev); } if (ha(u, 'doppio') && u.n > 0 && t.n > 0) colpo(B, u, t, { risposta: 1 }, r, ev); } }
  delete u.ef.radici; u.fatto = 1; const m = ha(u, 'morto') || ha(u, 'cosa') ? 0 : B.mor[u.l]; if (u.n > 0 && m > 0 && !u.ex && az.k !== 'difendi' && r() < .05 * m && !finita(B)) { u.fatto = 0; u.att = 0; u.ex = 1; ev.push({ k: 'coraggio', u: u.id }); ev.push({ k: 'turno', u: u.id }); return ev; } u.ex = 0; return avanti(B, r, ev);
}
function magia(B, l, s, i, r, ev) {
  const e = B.E[l], t = su(B, i), m = MA[s]; if (!magiaPuo(B, l, s, m[3] === 'z' ? undefined : t || null)) return; e.mana -= m[2]; B.usata[l] = 1; const E = { k: 'magia', l, s, i, col: [] }; ev.push(E); const mo = [];
  const du = x => ha(x, 'scudomagia') ? 1 : max(2, stat(e, 'p')), male = (x, q) => { const [d, k] = togli(B, x, q, mo); E.col.push([x.id, d, k]); }; if (t && t.l !== l && ha(t, 'duro') && r() < .33) { ev.push({ k: 'salta', u: t.id, p: 'duro' }); return; }
  if (s === 'dardo' || s === 'fulmine') male(t, danniMagia(B, l, s, t)); else if (s === 'gelo') { male(t, danniMagia(B, l, s, t)); if (t.n) t.ef.gelo = 2; } else if (s === 'fuoco') for (const j of [i, ...V[i]]) { const x = su(B, j); if (x) male(x, danniMagia(B, l, s, x)); }
  else if (s === 'catena') { let x = t, d = 1; const gia = new Set(); for (let q = 0; q < 4 && x; q++) { gia.add(x.id); male(x, round(danniMagia(B, l, s, x) * d)); d /= 2; const da = x.i; x = vivi(B, 1 - l).filter(y => !gia.has(y.id)).sort((a, b) => dist(a.i, da) - dist(b.i, da))[0]; } }
  else if (s === 'cura' || s === 'rialza') { const c = CR[t.k], q0 = t.n; if (s === 'cura') { t.pv = min(c.v, t.pv + quantaCura(B, l, s)); for (const k of ['lentezza', 'maledizione', 'cecita', 'gelo', 'contagio', 'radici']) delete t.ef[k]; } else { const q = min(t.n0 * c.v, tot(t) + quantaCura(B, l, s)); t.n = ceil(q / c.v); t.pv = q - (t.n - 1) * c.v; } E.col.push([t.id, 0, 0, t.n - q0]); }
  else { const T = s === 'fretta' && ER[e.k]?.sp[0] === 'fretta' ? vivi(B, l) : [t]; for (const x of T) { x.ef[s] = du(x); if (s === 'fretta') { delete x.ef.lentezza; } if (s === 'lentezza') delete x.ef.fretta; if (s === 'benedizione') delete x.ef.maledizione; if (s === 'maledizione') delete x.ef.benedizione; if (s === 'cecita') x.ef.cecita = min(3, du(x)); E.col.push([x.id, 0, 0]); } }
  ev.push(...mo);
}
// ---------- chi decide per il telefono: liv 0 facile, 1 medio, 2 difficile ----------
const pr = (B, t, d) => { const q = tot(t); d = min(d, q); return d / CR[t.k].v * val1[t.k] * (CR[t.k].ti && t.ti ? 1.3 : 1) * (d >= q ? 1.15 : 1) * (t.fatto ? 1 : 1.08); };
export function scelteMagia(B, l) {
  const e = B.E[l]; if (!e || B.usata[l]) return null; const N = vivi(B, 1 - l), A = vivi(B, l), O = []; const du = min(3, max(2, stat(e, 'p'))), fz = u => u.n * val1[u.k];
  for (const s of e.mag) { const m = MA[s]; if (m[3] === 'm' || e.mana < m[2]) continue; if (s === 'fuoco') { for (let i = 0; i < NN; i++) { let v = 0; for (const j of [i, ...V[i]]) { const x = su(B, j); if (x) v += (x.l === l ? -1.3 : 1) * pr(B, x, danniMagia(B, l, s, x)); } if (v > 0) O.push([v, s, i]); } continue; }
    for (const t of m[3] === 'n' ? N : A) { if (!magiaPuo(B, l, s, t)) continue; let v = 0; if (['dardo', 'fulmine', 'gelo', 'catena'].includes(s)) { v = pr(B, t, danniMagia(B, l, s, t)); if (s === 'gelo') v *= 1.1; if (s === 'catena') v *= 1 + .5 * min(1, N.length - 1) + .25 * (N.length > 2); }
      else if (s === 'cura') v = (CR[t.k].v - t.pv) / CR[t.k].v * val1[t.k] + (t.ef.cecita ? fz(t) * .5 : 0); else if (s === 'rialza') v = min(t.n0 * CR[t.k].v - tot(t), quantaCura(B, l, s)) / CR[t.k].v * val1[t.k]; else if (s === 'cecita') v = fz(t) * (N.length > 1 ? .3 : .1) * (t.fatto ? .7 : 1) * (t.ef.cecita ? 0 : 1); else if (t.ef[s]) v = 0; else v = fz(t) * { fretta: B.giro < 3 && !CR[t.k].ti ? .14 : .05, lentezza: CR[t.k].ti ? .03 : B.giro < 4 ? .15 : .07, benedizione: .17 * (CR[t.k].d2 - CR[t.k].d1) / CR[t.k].d2 * 1.6, maledizione: .17 * (CR[t.k].d2 - CR[t.k].d1) / CR[t.k].d2 * 1.6, scudo: .13, pietra: .15, furia: .17 }[s] * du / 2; O.push([v, s, t.i]); } }
  O.sort((a, b) => b[0] - a[0]); const o = O[0]; if (!o) return null; const N0 = N.reduce((s, u) => s + fz(u), 0); return o[0] > N0 * .02 || o[0] > val1.lanciere * 3 ? { k: 'magia', s: o[1], i: o[2], v: o[0] } : null;
}
// distanza a piedi (o in volo) fino a poter colpire t
function lontano(B, u, t) { if (ha(u, 'vola')) return dist(u.i, t.i) - 1; const M = arrivi(B, u, 40); let b = 99; for (const j of V[t.i]) if (M.has(j)) b = min(b, M.get(j)[0]); return b; }
const minacce = (B, u, i) => vivi(B, 1 - u.l).reduce((s, x) => { if (CR[x.k].ti && x.ti) return s; return dist(x.i, i) - 1 <= passo(B, x) ? s + pr(B, u, stima(B, x, u).d[0]) : s; }, 0);
const copia = B => ({ ...B, E: B.E.map(e => e && { ...e }), U: B.U.map(u => ({ ...u, ef: { ...u.ef } })), usata: [...B.usata], mura: B.mura && { ...B.mura } });
const stato = (B, l) => B.U.reduce((s, u) => s + (u.n > 0 ? (u.l === l ? 1 : -1) * tot(u) / CR[u.k].v * val1[u.k] : 0), 0) + (B.E[l]?.mana || 0) * .15 * val1.lanciere;
// chi è bravo prova le mosse migliori nella testa e guarda come va a finire il giro
export function menteBrava(B, r, quante = 5, prove = 2) {
  const u = B.U.find(x => x.id === B.chi), l = u.l, C = [mente(B, 1, r)], M = arrivi(B, u), N = vivi(B, 1 - l); if (C[0].k === 'magia') C.push(mente({ ...B, usata: [1, 1] }, 1, r));
  if (tiraPuo(B, u)) for (const t of N) C.push({ k: 'tira', t: t.id }); else { const O = []; for (const t of N) { const J = V[t.i].filter(j => M.has(j)).sort((a, b) => minacce(B, u, a) - minacce(B, u, b)); if (J.length) { const s = stima(B, u, t, { corsa: M.get(J[0])[0] }); O.push([pr(B, t, s.d[0]) - (s.r ? pr(B, u, s.r[0]) * .5 : 0), { k: 'colpisci', t: t.id, i: J[0] }]); } } O.sort((a, b) => b[0] - a[0]); C.push(...O.slice(0, 4).map(o => o[1])); }
  if (!u.att) C.push({ k: 'aspetta' }); C.push({ k: 'difendi' }); const gia = new Set(); let best = null;
  for (const a of C) { const q = JSON.stringify(a); if (gia.has(q) || gia.size > quante + 1) continue; gia.add(q); let s = 0; for (let p = 0; p < prove; p++) { const D = copia(B); fa(D, a, r); for (let g = 0; g < 14 && !D.fine; g++) { if (D.chi === null) break; fa(D, mente(D, 1, r), r); } s += stato(D, l); } if (a.v !== undefined) s *= 1; if (!best || s > best[0]) best = [s, a]; }
  return best[1];
}
export function mente(B, liv, r) {
  if (liv === 3) return menteBrava(B, r);
  const u = B.U.find(x => x.id === B.chi), N = vivi(B, 1 - u.l), A = vivi(B, u.l); if (liv > 0 || r() < .35) { const m = scelteMagia(B, u.l); if (m) return m; }
  const M = arrivi(B, u), O = []; if (tiraPuo(B, u)) { for (const t of N) { const s = stima(B, u, t, { tiro: 1 }), v = pr(B, t, (s.d[0] + s.d[1]) / 2); O.push([v, { k: 'tira', t: t.id }]); } }
  else for (const t of N) for (const j of V[t.i]) { if (!M.has(j)) continue; const corsa = M.get(j)[0], s = stima(B, u, t, { corsa }), g = pr(B, t, (s.d[0] + s.d[1]) / 2), p = s.r ? pr(B, u, (s.r[0] + s.r[1]) / 2) : 0; let v = g - p * (liv ? .75 : .2); if (liv) { const ac = V[j].filter(q => { const x = su(B, q); return x && x.l !== u.l && x !== t; }).length; v -= ac * g * .06; if (CR[t.k].ti && t.ti) v += g * .25; if (B.mura && u.l === 1 && dentro(u.i) && !dentro(j)) v -= g * .5; } if (!liv) v = g * (1.2 - corsa * .05) * (.6 + r() * .8); O.push([v, { k: 'colpisci', t: t.id, i: j }]); }
  O.sort((a, b) => b[0] - a[0]); if (O.length && (O[0][0] > 0 || !liv || bloccato(B, u))) return O[0][1];
  // nessun colpo buono: avanzare, aspettare o tenere la posizione
  const tiri = l => vivi(B, l).filter(x => CR[x.k].ti && x.ti).reduce((s, x) => s + x.n * val1[x.k], 0), noi = tiri(u.l), loro = tiri(1 - u.l) + (B.mura && u.l === 0 ? B.torri * 2 : 0), fermo = liv && (noi > loro * 1.1 || B.mura && u.l === 1 && loro <= noi * 1.3) && B.giro < 25;
  if (fermo) { if (!u.att) return { k: 'aspetta' }; return O.length && O[0][0] > 0 ? O[0][1] : { k: 'difendi' }; }
  const T = N.map(t => [lontano(B, u, t) - (CR[t.k].ti ? 1.5 : 0) + val1[t.k] * 0, t]).sort((a, b) => a[0] - b[0]), t = T[0]?.[1]; if (!t) return { k: 'difendi' }; if (T[0][0] > 90) { if (!u.att) return { k: 'aspetta' }; const D = [...M.keys()].filter(i => B.mura ? !dentro(i) : 1).sort((a, b) => dist(a, PORTA) - dist(b, PORTA))[0]; return D !== undefined && D !== u.i && dist(D, PORTA) < dist(u.i, PORTA) && dist(D, PORTA) > 1 ? { k: 'va', i: D } : { k: 'difendi' }; }
  if (liv === 2 && !u.att && T[0][0] > passo(B, u)) return { k: 'aspetta' };
  let best = null; for (const [i] of M) { const v = { ...u, i }, d = lontano(B, v, t), s = -d * 10 - (liv ? minacce(B, u, i) / (u.n * val1[u.k]) * (liv === 2 ? 30 : 15) : 0) + A.filter(x => x !== u && dist(x.i, i) === 1).length * (liv ? 1 : 0); if (!best || s > best[0]) best = [s, i]; }
  return best && best[1] !== u.i ? { k: 'va', i: best[1] } : { k: 'difendi' };
}
// gioca da sola fino in fondo
export function risolvi(B, r, liv = [1, 1], vedi) { if (B.chi === null && !B.fine) avanti(B, r); for (let g = 0; g < 3000 && !B.fine; g++) { const u = B.U.find(x => x.id === B.chi), ev = fa(B, mente(B, liv[u.l], r), r); vedi?.(ev, B); } return B; }
export const resto = (B, l) => { const o = [null, null, null, null, null, null]; for (const u of B.U) if (u.l === l && u.n > 0) o[u.s] = { k: u.k, n: min(u.n, u.n0) }; return o; };
export const caduti = (B, l) => B.U.filter(u => u.l === l).map(u => [u.k, u.n0 - min(u.n, u.n0)]).filter(x => x[1] > 0);
