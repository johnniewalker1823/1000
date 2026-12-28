// Alle grida, regole pure. Quattro merci, due famiglie. Un mazzo da 40: una merce ha 12 carte, una 8, due 10; nessuno sa quale.
// A ognuno arriva in segreto una lettera: una merce che di sicuro non vale (regola nostra). Chi compra e chi svende fa capire la propria.
// Vale solo la compagna di quella da 12 (stessa famiglia). Ogni sua carta paga 10, il resto del piatto va a chi ne ha di più.
export const MERCI = ['seta', 'lana', 'pepe', 'zafferano'], NOME = ['Seta', 'Lana', 'Pepe', 'Zafferano'], socia = s => s ^ 1, PIATTO = 200;
const { max, min, floor, ceil, exp, round } = Math;
const IP = []; for (let d = 0; d < 4; d++) for (let e = 0; e < 4; e++) if (e !== d) IP.push([d, [0, 1, 2, 3].map(s => s === d ? 12 : s === e ? 8 : 10)]);
const comb = (n, k) => { if (k > n) return 0; let c = 1; for (let j = 0; j < k; j++) c = c * (n - j) / (j + 1); return c; };
// quanto è probabile che valga ogni merce, sapendo che in giro se ne sono viste almeno V[s]
export const probabile = V => { const p = [0, 0, 0, 0]; let t = 0; for (const [d, T] of IP) { const l = T.reduce((a, n, s) => a * comb(n, V[s]), 1); p[socia(d)] += l; t += l; } return t ? p.map(x => x / t) : [.25, .25, .25, .25]; };
// probabilità di averne più di tutti con n carte
const PIU = [0, .01, .08, .28, .56, .8, .94, .99, 1, 1, 1, 1, 1];
export const vale = (p, n) => p * (10 + 108 * (PIU[min(12, n)] - PIU[min(12, max(0, n - 1))]));
// Cinque modi di stare in piazza: ognuno si riconosce da ciò che compra, a quanto e quando
export const MODI = {
  conta: { t: 'Conta le carte e paga il giusto: se alza il prezzo di una merce, di solito ha un motivo.', cal: 1 },
  segue: { t: 'Va dietro ai prezzi: compra quello che gli altri stanno già pagando caro.', gregge: .75, cal: 1 },
  punta: { t: 'Sceglie subito dalla propria mano e insiste su una merce sola, anche a caro prezzo.', cal: 2.6, sm: .35 },
  banco: { t: 'Compra e vende un po’ di tutto per guadagnare sulla differenza: quello che compra dice poco.', cal: .55, giro: 1 },
  aspetta: { t: 'Sta a guardare per metà del tempo, poi compra in fretta ciò che è salito.', gregge: .5, cal: 1.5, tardi: .48 },
};
export const LIV = { facile: { ogni: 3.4, err: .3, vede: .35 }, medio: { ogni: 2.5, err: .17, vede: .75 }, difficile: { ogni: 1.8, err: .07, vede: 1 } };
export const sorteggia = (r, n) => r.shuffle(Object.keys(MODI)).slice(0, n);
export function nuovaMano(r, N, soldi, durata = 100) {
  const [d, T] = IP[floor(r() * 12)], mazzo = r.shuffle(T.flatMap((n, s) => Array(n).fill(s))), C = Array.from({ length: N }, () => [0, 0, 0, 0]); mazzo.forEach((s, i) => C[i % N][s]++);
  const no = [0, 1, 2, 3].filter(s => s !== socia(d)); return { N, T, lett: C.map(() => no[floor(r() * 3)]), buona: socia(d), C, C0: C.map(c => [...c]), soldi: soldi.map(x => x - PIATTO / N), t: durata, dur: durata, comp: [null, null, null, null], vend: [null, null, null, null], sa: C.map(() => [0, 0, 0, 0]), mi: C.map(() => [0, 0, 0, 0]), net: C.map(() => [0, 0, 0, 0]), prz: [0, 0, 0, 0], ult: [0, 0, 0, 0], pros: C.map(() => 1.5 + r() * 3), ev: [], id: 1, scambi: 0 };
}
const mostra = (m, i, s) => { if (!m.sa[i][s]) { m.sa[i][s] = 1; m.mi[i][s]++; } };
export const viste = (m, i, tutto = 1) => [0, 1, 2, 3].map(s => m.C0[i][s] + round(tutto * m.mi.reduce((a, x, j) => a + (j === i ? 0 : x[s]), 0)));
export const paga = (m, i) => m.soldi[i] - m.comp.reduce((a, o) => a + (o && o.i === i ? o.p : 0), 0);
// chiedere: i cerca la merce s a p (deve battere chi c'è già); offrire: i la vende a p
export function cerca(m, i, s, p) { const o = m.comp[s], v = m.vend[s]; if (p < 1 || (o && (o.i !== i && o.p >= p)) || paga(m, i) + (o?.i === i ? o.p : 0) < p) return 0; if (v && v.i !== i && v.p <= p) return compra(m, i, s); m.comp[s] = { i, p, id: m.id++, t: m.t }; m.ev.push({ k: 'cerca', i, s, p }); return 1; }
export function offre(m, i, s, p) { const o = m.vend[s], c = m.comp[s]; if (p < 1 || !m.C[i][s] || (o && o.i !== i && o.p <= p)) return 0; if (c && c.i !== i && c.p >= p) return vende(m, i, s); m.vend[s] = { i, p, id: m.id++, t: m.t }; mostra(m, i, s); m.ev.push({ k: 'offre', i, s, p }); return 1; }
function scambio(m, da, a, s, p, chi) { mostra(m, da, s); m.sa[da][s]--; m.sa[a][s]++; m.net[da][s]--; m.net[a][s]++; m.C[da][s]--; m.C[a][s]++; m.soldi[da] += p; m.soldi[a] -= p; m.prz[s] = m.prz[s] ? m.prz[s] * .55 + p * .45 : p; m.ult[s] = p; m.comp[s] = m.vend[s] = null; m.scambi++; m.ev.push({ k: 'scambio', da, a, s, p, chi }); return 1; }
export function compra(m, i, s) { const o = m.vend[s]; if (!o || o.i === i || paga(m, i) + (m.comp[s]?.i === i ? m.comp[s].p : 0) < o.p) return 0; return scambio(m, o.i, i, s, o.p, i); }
export function vende(m, i, s) { const o = m.comp[s]; if (!o || o.i === i || !m.C[i][s]) return 0; return scambio(m, i, o.i, s, o.p, i); }
export const ritira = (m, i, s, q) => { if (m[q][s]?.i === i) { m[q][s] = null; return 1; } return 0; };
const norma = p => { const t = p.reduce((a, x) => a + x, 0); return t ? p.map(x => x / t) : [.25, .25, .25, .25]; };
export function crede(m, i, modo, lv) {
  const M = MODI[modo] || {}, L = LIV[lv]; let p = probabile(viste(m, i, L.vede)); p[m.lett[i]] = 0; if (M.gregge && m.scambi > 2) { const z = norma(m.prz.map(x => (x || 3) ** 1.7)); p = p.map((x, s) => x * (1 - M.gregge) + z[s] * M.gregge); }
  p[m.lett[i]] = 0; return norma(p.map(x => x ** (M.cal || 1)));
}
// una mossa di i: prende un prezzo che conviene, altrimenti ne dichiara uno suo
export function agisce(m, i, r, modo, lv, P = null) {
  const M = MODI[modo] || {}, L = LIV[lv], q = m.t / m.dur; if (M.tardi && q > 1 - M.tardi + .04) return 0; P ??= crede(m, i, modo, lv);
  const sm = (M.sm ?? 1) * (.1 + .16 * q), e = () => 1 + (r() * 2 - 1) * L.err, B = [], S = []; let best = null;
  for (let s = 0; s < 4; s++) {
    const n = m.C[i][s], b = vale(P[s], n + 1) * e(), v = n ? vale(P[s], n) * e() * (M.giro ? .92 : 1) : 0; B[s] = b; S[s] = v; const ve = m.vend[s], co = m.comp[s];
    if (ve && ve.i !== i && ve.p <= b * (1 - sm) && paga(m, i) >= ve.p && (!best || b - ve.p > best[0])) best = [b - ve.p, () => compra(m, i, s)];
    if (co && co.i !== i && n && co.p >= v * (1 + sm) + .5 && (!best || co.p - v > best[0])) best = [co.p - v, () => vende(m, i, s)];
  }
  if (best && best[1]()) return 1;
  for (let s = 0; s < 4; s++) { const o = m.comp[s], v = m.vend[s]; if (o?.i === i && o.p > B[s] * 1.1) m.comp[s] = null; if (v?.i === i && v.p < S[s] * .9) m.vend[s] = null; }
  const T = []; for (let s = 0; s < 4; s++) { const pb = min(paga(m, i), floor(B[s] * (1 - sm - r() * .22))), pv = max(1, ceil(S[s] * (1 + sm + r() * .3) + .5)), o = m.comp[s], v = m.vend[s]; if (pb >= 1 && o?.i !== i && pb > (o?.p || 0)) T.push([B[s] - (o?.p || 0) + (M.giro ? 6 : 1), () => cerca(m, i, s, o ? min(pb, o.p + max(1, ceil((pb - o.p) * .6))) : pb)]); if (m.C[i][s] && v?.i !== i && (!v || pv < v.p)) T.push([M.giro ? 14 : 5, () => offre(m, i, s, pv)]); }
  if (!T.length) return 0; let x = r() * T.reduce((a, t) => a + t[0], 0); for (const [w, f] of T) if ((x -= w) <= 0) return f(); return 0;
}
// il tempo passa: chi gioca col telefono agisce uno alla volta
export function passa(m, dt, r, modi, lv, calma = 1) {
  if (m.t <= 0) return; m.t = max(0, m.t - dt); for (let s = 0; s < 4; s++) for (const q of ['comp', 'vend']) { const o = m[q][s]; if (o && o.i && o.t - m.t > 13) m[q][s] = null; }
  m.fer = max(0, (m.fer || 0) - dt); for (let i = 1; i < m.N; i++) { m.pros[i] -= dt; if (m.pros[i] <= 0 && !m.fer && m.t > 0) { m.pros[i] = LIV[lv].ogni * calma * (.6 + r() * .8); if (agisce(m, i, r, modi[i], lv)) m.fer = .45 * calma; } }
}
export function conto(m) { // fine della mano: chi incassa che cosa
  const n = m.C.map(c => c[m.buona]), t = max(...n), k = n.filter(x => x === t).length, resto = PIATTO - 10 * m.T[m.buona], inc = n.map(x => x * 10 + (x === t ? floor(resto / k) : 0)); return { n, inc, resto, t };
}
