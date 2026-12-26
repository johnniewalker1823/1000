// Chi gioca contro: guarda avanti nel tempo. Per ogni casella si sa quando brucerà (previsione), e si cerca la strada fra gli intervalli sicuri:
// una mossa si fa solo se dopo resta un posto dove stare. Le stesse regole valgono per tutti; i livelli cambiano solo che cosa si nota, quando, e con quale precisione.
import { LW, LH, N, DX, DY, MICCIA, COMANDO, TELE, NASTRO, SCIVOLO, VUOTO, PILASTRO, CASSA, BARILE, MASSO, BUCO, GHIACCIO, PA, PB, CREPA, BASSO, MAREA, cx, cy, qui, accanto, vel, alta, cella, scade, bombaIn, chiusa, altro, previsione, resa, puoMettere, metti, comanda, puo, brucia, PASSO, CORSA, OGGETTI, TETTO } from './logica.js';
const { abs, max, min, round, hypot, exp, random } = Math, INF = Infinity, K = 7;
export const LIVELLI = {
  facile: { ogni: .34, vede: [.4, .9], sig: .3, mu: .05, cieco: .4, trappola: 0, corto: .1, incanto: .5, cand: 3, rum: 1.1, mira: .22, calcio: 0, insieme: 2 },
  medio: { ogni: .22, vede: [.2, .5], sig: .15, mu: .09, cieco: .12, trappola: .25, corto: .02, incanto: .18, cand: 4, rum: .55, mira: .55, calcio: .4, insieme: 4 },
  difficile: { ogni: .09, vede: [.02, .1], sig: .02, mu: .1, cieco: 0, trappola: 1, corto: 0, incanto: 0, cand: 8, rum: .05, mira: 1, calcio: 1, insieme: 9 },
};
// indole: quanto contano casse, oggetti e caccia; chi si prende di mira
export const INDOLI = { equilibrio: { cas: 1, ogg: 1, cac: 1, chi: 'vicino' }, caccia: { cas: .8, ogg: .85, cac: 1.5, chi: 'vicino' }, raccolta: { cas: 1.2, ogg: 1.35, cac: .7, chi: 'vicino' }, primato: { cas: 1, ogg: 1, cac: 1.15, chi: 'forte' } };
export const nuovaMente = (i, liv = 'medio', ind = 'equilibrio') => ({ i, L: typeof liv === 'string' ? LIVELLI[liv] : liv, I: INDOLI[ind], visto: {}, err: {}, corto: {}, ciechi: new Set(), noti: new Set(), piano: null, k: 0, pross: 0, incanto: 0, st: { pensa: 0, bombe: 0, fuga: 0 }, mira: {} });
const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += random(); return (s - 3) / .707; };
// ---------- la strada nel tempo
const spazi = (D, c) => { let a = max(0, D.apre[c]); const f = D.chiude[c], P = D.per[c], L = []; if (a === INF) return L; if (P) for (const [x, y] of P) { if (x > a) L.push([a, min(x, f)]); a = max(a, y); if (a >= f) return L; } if (a < f) L.push([a, f]); if (L.length > K) L.splice(K - 1, L.length - K); return L; };
const HT = new Float64Array(9000), HV = new Int32Array(9000);
const VASCHE = [0, 1].map(() => ({ arr: new Float64Array(N * K).fill(INF), pre: new Int32Array(N * K), dir: new Int8Array(N * K), par: new Float64Array(N * K), usate: [] })); // due vasche riusate: 0 il piano in corso, 1 le prove
export function cammini(m, D, p, { mu = .1, t0 = 0, da = -1, lim = 7, v0 = 1 } = {}) {
  const { arr, pre, dir, par, usate } = VASCHE[v0]; for (const i of usate) arr[i] = INF; usate.length = 0; const SP = new Array(N), V = vel(p); let n = 0, c1 = -1, d1 = -1;
  const su = (t, s) => { let i = n++; while (i) { const q = (i - 1) >> 1; if (HT[q] <= t) break; HT[i] = HT[q]; HV[i] = HV[q]; i = q; } HT[i] = t; HV[i] = s; }, giu = () => { const v = HV[0], t = HT[0]; n--; if (n) { const a = HT[n], b = HV[n]; let i = 0; for (;;) { let j = 2 * i + 1; if (j >= n) break; if (j + 1 < n && HT[j + 1] < HT[j]) j++; if (HT[j] >= a) break; HT[i] = HT[j]; HV[i] = HV[j]; i = j; } HT[i] = a; HV[i] = b; } return [t, v]; };
  const sp = c => SP[c] ||= spazi(D, c), entra = (c, t, forza, tx = t) => { // la casella di partenza vale anche se c'è sopra una bomba
    if (forza) { let f = D.chiude[c]; for (const [x, y, z] of D.per[c] || []) if (y > t) { if (z && x <= t) { f = min(f, t + .8 / V + mu); continue; } f = min(f, max(x, t + .001)); break; } SP[c] = [[0, f]]; arr[c * K] = t; pre[c * K] = -1; usate.push(c * K); su(t, c * K); return; } const L = sp(c); for (let k = 0; k < L.length; k++) if (tx >= L[k][0] + (L[k][0] > 0 ? mu : -.02) && t + mu * .5 < L[k][1]) { if (t < arr[c * K + k]) { arr[c * K + k] = t; pre[c * K + k] = -1; usate.push(c * K + k); su(t, c * K + k); } return; } };
  const c0 = da >= 0 ? da : qui(p); if (da >= 0) entra(da, t0, true); else { const ox = p.x - cx(c0), oy = p.y - cy(c0), o = abs(ox) + abs(oy), te = p.te ? p.te.t : 0, ini = p.te && !p.te.f ? p.te.a : c0; entra(ini, te + o / V, true); if (o > .04 && !p.te) { const d = abs(ox) > abs(oy) ? (ox > 0 ? 0 : 2) : oy > 0 ? 1 : 3, b = accanto(c0, d); if (b >= 0 && !chiusa(m, b)) { c1 = b; d1 = d; if ((m.s[b] === PA || m.s[b] === PB) && p.pc !== b) { c1 = altro(m, b); entra(c1, (1 - o) / V + TELE); } else { const bo = bombaIn(m, b); if (!bo || bo.sopra?.includes(p.i)) { const f = bo ? true : false; if (f) entra(b, (1 - o) / V, true); else entra(b, (1 - o) / V, false, max(0, .4 - o) / V); } } } } }
  while (n) {
    const [t, s] = giu(); if (t > arr[s] + 1e-9 || t > lim + t0) continue; const c = s / K | 0, e = SP[c][s % K][1], tr = m.s[c], q = tr === BASSO && alta(m, m.t + t) ? .55 : 1;
    for (let d = 0; d < 4; d++) {
      let nx = accanto(c, d); if (nx < 0 || D.apre[nx] === INF) continue; let v = V * q; if (tr >= 1 && tr <= 4) v += tr - 1 === d ? NASTRO : (tr + 1) % 4 === d ? -NASTRO : 0; let ta = 1 / v; const L = sp(nx);
      for (let k = 0; k < L.length; k++) {
        const [a, b] = L[k], td = max(t, a > 0 ? a - ta * .4 + mu : 0); if (e < INF && td + ta * .6 + mu > e) break; let x = td + ta; if (x + mu * .5 > b) continue; let fin = nx, kf = k;
        if (m.s[nx] === GHIACCIO) { let g = nx, ok = true; const vs = max(V, SCIVOLO); for (;;) { const h = accanto(g, d); if (h < 0 || D.apre[h] > x || m.s[h] && m.s[h] !== GHIACCIO && false) break; const y = x + 1 / vs, H = sp(h), j = H.findIndex(z => y >= z[0] + mu * .5 && y + mu * .5 < z[1]); if (j < 0) { ok = false; break; } g = h; x = y; kf = j; if (m.s[h] !== GHIACCIO) break; } if (!ok) continue; if (g !== nx) fin = g; }
        else if (m.s[nx] === PA || m.s[nx] === PB) { fin = altro(m, nx); x += TELE; const H = sp(fin), j = H.findIndex(z => x - TELE / 2 >= z[0] + mu * .5 && x + mu < z[1]); if (j < 0) continue; kf = j; }
        const z = fin * K + kf; if (x < arr[z] - 1e-6) { if (arr[z] === INF) usate.push(z); arr[z] = x; pre[z] = s; dir[z] = d; par[z] = td; su(x, z); }
        if (td === t && L[k][1] === INF) break;
      }
    }
  }
  return { arr, pre, dir, par, SP, c0, c1, d1, usate };
}
const buono = (R, s) => R.arr[s] < INF && R.SP[s / K | 0][s % K][1] === INF;
export function sicure(R) { let n = 0; for (const s of R.usate) if (R.SP[s / K | 0][s % K][1] === INF) n++; return n; }
const via = (R, s) => { const P = []; for (let g = 0; g < 200 && R.pre[s] >= 0; g++) { P.push({ d: R.dir[s], da: R.pre[s] / K | 0, a: s / K | 0, t: R.par[s] }); s = R.pre[s]; } const r = s / K | 0; if (r !== R.c0 && r === R.c1) P.push({ d: R.d1, da: R.c0, a: r, t: 0 }); return P.reverse(); };
// ---------- che cosa si è notato
function creduto(m, M) {
  const t = m.t, L = M.L, B = []; for (const b of m.bo) {
    if (b.i === M.i) { M.visto[b.id] ??= 0; M.err[b.id] ??= gauss() * L.sig * .35; } if (M.visto[b.id] === undefined) { M.visto[b.id] = b.n + L.vede[0] + random() * (L.vede[1] - L.vede[0]); M.err[b.id] = gauss() * L.sig; if (b.i !== M.i && random() < L.cieco) M.ciechi.add(b.id); if (b.i !== M.i && random() < L.corto && b.rag > 1) M.corto[b.id] = 1; }
    if (t >= M.visto[b.id]) B.push({ ...b, t: max(.02, b.t + M.err[b.id] * min(1, b.t / 1.2)), rag: b.rag - (M.corto[b.id] || 0) }); } return B;
}
function guarda(m, M, B) { const D = previsione(m, { bombe: B, chi: M.i, ciechi: M.ciechi }); if (m.mo.length) belve(m, D); return D; }
// i nemici del percorso: dove possono arrivare nel prossimo secondo e mezzo
function orme(m, q, T) { // le caselle dove può arrivare in T passi: il granchio solo sulla sua fila
  const F = [[q.c, 0]], S = new Map([[q.c, 0]]); if (q.to !== q.c) { F.push([q.to, 0]); S.set(q.to, 0); } while (F.length) { const [c, k] = F.shift(); if (k < T) for (let d = 0; d < 4; d++) { if (q.k === 'granchio' && (d - q.d) % 2) continue; const n = accanto(c, d); if (n >= 0 && !S.has(n) && !(chiusa(m, n) && !(q.k === 'pipistrello' && m.b[n] === CASSA)) && !(bombaIn(m, n) && q.k !== 'pipistrello')) { S.set(n, k + 1); F.push([n, k + 1]); } } } return S; }
function belve(m, D, lieve) { for (const q of m.mo) if (q.vivo) { const v = q.k === 'lupo' ? CORSA : PASSO[q.k], vic = q.k === 'lupo' ? 3 : q.k === 'granchio' ? 1 : q.k === 'corazza' ? 3 : 2; for (const [c, k] of orme(m, q, lieve ? 3 - lieve : q.k === 'lupo' ? 6 : 4)) { const a = max(0, (k - 1.35) / v); (D.per[c] ||= []).push([a, k <= vic && !lieve ? INF : (k + (lieve > 1 ? .8 : 1.3)) / v, 1]); D.per[c].sort((x, y) => x[0] - y[0]); } } }
const bisogno = (p, k) => p[k] >= TETTO[k] ? .15 : { rag: 1.7 / (1 + max(0, p.rag - 2) * .22), num: 2 / (1 + (p.num - 1) * .3), vel: 1.5 - p.vel * .15, cal: 1.2, com: 1.1 }[k];
// ---------- decidere
export function pensa(m, M) {
  const p = m.om[M.i], L = M.L, I = M.I, B = creduto(m, M), mu = L.mu; M.st.pensa++; let D = guarda(m, M, B), Rr = cammini(m, D, p, { mu, v0: 0 }), salvo = false; const S = []; const raccogli = () => { S.length = 0; for (const s of Rr.usate) if (buono(Rr, s)) S.push(s); };
  raccogli(); for (let g = 0; !S.length && g < (m.mo.length ? 2 : 1); g++) { D = previsione(m, { bombe: B, chi: M.i, ciechi: M.ciechi, senzaCom: 1 }); if (m.mo.length) belve(m, D, 1 + g); Rr = cammini(m, D, p, { mu: .02, v0: 0 }); raccogli(); salvo = true; }
  if (!S.length) { // senza via d'uscita: un calcio alla bomba, o il posto che brucia più tardi
    M.st.fuga++; const k = p.cal ? calci(m, M, B, p, true) : null; if (k) return M.piano = k; let b = -1, v = -INF; for (const s of Rr.usate) { const e = Rr.SP[s / K | 0][s % K][1] - Rr.arr[s] * .1; if (e > v) { v = e; b = s; } } return M.piano = b >= 0 ? { tipo: 'fuga', c: b / K | 0, P: via(Rr, b), val: 0, t: m.t } : null; }
  const foi = m.om.filter(q => q.vivo && q.i !== p.i), fretta = m.t > m.tempo - 7, forte = q => q.rag * .6 + q.num + q.vel * .5, capo = foi.length ? foi.reduce((a, b) => forte(b) > forte(a) ? b : a) : null, tutti = m.solo ? m.mo.filter(q => q.vivo) : foi, piste = m.solo ? tutti.map(q => [...orme(m, q, q.k === 'granchio' ? 5 : 3).keys()]) : null, casseV = m.b.reduce((a, k) => a + (k === CASSA), 0), C = [];
  const D0 = foi.length ? previsione(m) : null, lontani = foi.map(q => { const A = new Float64Array(N).fill(INF); if (abs(q.x - p.x) + abs(q.y - p.y) > 9) return { q, A, n0: 0 }; const R2 = cammini(m, D0, q, { mu: .02, lim: 3.5 }); for (const s of R2.usate) { const c = s / K | 0; if (R2.arr[s] < A[c]) A[c] = R2.arr[s]; } return { q, A, n0: sicure(R2) }; });
  const peso = q => I.chi === 'forte' ? (q === capo ? 1.25 : .85) : 1, caccia = I.cac * L.mira * (casseV < 14 ? 1.5 : casseV < 34 ? 1.15 : .9), adesso = qui(p), uso = m.bo.filter(b => b.i === p.i).length;
  // stare o andare
  for (const s of S) { const c = s / K | 0, t = Rr.arr[s]; let v = -.05 * t + (c === adesso ? .08 : 0), usc = 0; for (let d = 0; d < 4; d++) { const n = accanto(c, d); if (n >= 0 && !chiusa(m, n) && !bombaIn(m, n)) usc++; } v += min(usc, 3) * .05; if (m.s[c] === CREPA) v -= .1; if (m.s[c] >= 1 && m.s[c] <= 4) v -= .12;
    const o = m.ogg.find(o => o.c === c); if (o) { let w = bisogno(p, o.k) * I.ogg * 1.5; for (const z of lontani) if (z.A[c] < t - .15) w *= .45; else if (z.A[c] < t + 1.5) w *= 1.15; v += w / (1 + t * .28); }
    for (const z of lontani) { const h = abs(cx(c) - z.q.x) + abs(cy(c) - z.q.y); if (h < 3 && usc < 2) v -= .35; if (casseV < 30 || fretta) v -= h * .012 * caccia * peso(z.q); } if (fretta) { const k = m.spi.indexOf(c); v += (k - m.cad) / m.spi.length * 1.2; } if (m.solo && m.aperta && c === m.usc) v += 9; if (m.solo) v -= usc < 2 ? .25 : 0; if (m.solo) for (const q of tutti) { const h = abs(cx(c) - q.x) + abs(cy(c) - q.y); v -= max(0, 4.5 - h) * .12 + h * .012; }
    C.push({ tipo: 'vai', c, s, t, val: v + random() * L.rum * .15 }); }
  // mettere una bomba
  if (uso < min(p.num, L.insieme)) for (let c = 0; c < N; c++) { let s = -1, t = INF; for (let k = 0; k < K; k++) if (Rr.arr[c * K + k] < t) { t = Rr.arr[c * K + k]; s = c * K + k; } if (s < 0 || t > 6 || bombaIn(m, c) || m.b[c] || m.s[c] === CREPA || m.s[c] === PA || m.s[c] === PB || m.s[c] >= 1 && m.s[c] <= 4 && t > .3 || m.solo && c === m.usc && m.aperta) continue; if (m.s[c] === BASSO) { const w = (m.t + t) % MAREA.giro; if (w > MAREA.su - MICCIA - .2) continue; }
    const { casse, L: Z } = resa(m, c, p.rag, D); let v = [0, 1, 1.6, 2, 2.3][min(4, casse | 0)] * I.cas * (fretta ? .3 : 1) + (casse % 1 ? .3 : 0); if (casse && casseV && lontani.length) { let h = 99; for (const z of lontani) h = min(h, abs(cx(c) - z.q.x) + abs(cy(c) - z.q.y)); v += max(0, .35 - h * .025); } if (m.solo && casse) v *= tutti.length ? .8 : 1.3;
    for (const o of m.ogg) if (Z.includes(o.c)) v -= bisogno(p, o.k) * .8; let vic = 0; if (m.solo) for (const O of piste) { let n = 0; for (const x of O) if (Z.includes(x)) n++; vic += caccia * 2.4 * min(1, n / O.length * 1.5) * exp(-t * .4); } else for (const q of tutti) { const qc = qui(q); if (Z.includes(qc)) vic = max(vic, caccia * 1.05 * peso(q) * exp(-t * .55)); else { const h = abs(cx(c) - q.x) + abs(cy(c) - q.y); if (h < 3.2) vic = max(vic, caccia * .5 * peso(q) * exp(-t * .55)); } } v += vic; if (!casse && !vic) continue; C.push({ tipo: 'bomba', c, s, t, val: v / (1 + t * .24) + random() * L.rum * .5, vic, r: p.rag }); }
  if (p.cal && L.calcio && random() < L.calcio) { const k = calci(m, M, B, p, false, lontani, caccia); if (k) C.push(k); }
  const pr = M.piano; for (const x of C) if (pr && x.tipo === pr.tipo && x.c === pr.c) x.val = x.val * 1.15 + .15; C.sort((a, b) => b.val - a.val);
  let best = null, prove = 0; for (const x of C) {
    if (best && x.val + (x.vic && L.trappola ? 5 : 0) <= best.val) { if (!L.trappola) break; continue; } if (x.tipo === 'calcio') { best = x; continue; } if (x.tipo === 'vai') { if (!best || x.val > best.val) best = x; continue; }
    if (prove >= L.cand) continue; prove++; const f = prova(m, M, B, p, x.c, x.t); if (!f) continue; let v = x.val - (f.n < 3 ? .3 : 0); if (L.trappola && random() < L.trappola && !m.solo) for (const z of lontani) { const h = abs(cx(x.c) - z.q.x) + abs(cy(x.c) - z.q.y); if (h > 5 || !z.n0) continue; const n = sicure(cammini(m, f.D, z.q, { mu: .02, lim: 3.5 })); v += (n === 0 ? 5 : n < z.n0 * .3 ? .9 : 0) * exp(-x.t * .9) * peso(z.q); } if (!best || v > best.val) best = { ...x, val: v };
  }
  if (!best) best = C.find(x => x.tipo === 'vai'); if (best.tipo === 'calcio') return M.piano = best; return M.piano = { tipo: best.tipo, c: best.c, val: best.val, P: via(Rr, best.s), t: m.t };
}
// una bomba messa in c fra t secondi: resta una via d'uscita?
function prova(m, M, B, p, c, t) { const b = { id: -1, i: p.i, c, to: c, f: 0, d: -1, t: t + (p.com ? COMANDO : MICCIA), com: p.com, rag: p.rag, sopra: [p.i], nasce: t }, D = guarda(m, M, [...B, b]), R = cammini(m, D, p, { mu: max(M.L.mu, .06), t0: t, da: c }), n = sicure(R); if (!n) return null; if (p.com) { let ok = false; for (const s of R.usate) if (buono(R, s) && !copre(m, b, s / K | 0)) { ok = true; break; } if (!ok) return null; } return { D, n, b }; }
const copre = (m, b, q) => resa(m, cella(b), b.rag).L.includes(q);
function calci(m, M, B, p, disperato, lontani, caccia) {
  const c = qui(p); if (abs(p.x - cx(c)) + abs(p.y - cy(c)) > .03 || p.te) return null; let best = null; for (let d = 0; d < 4; d++) { const n = accanto(c, d), b = n >= 0 && B.find(x => x.c === n && x.f === 0 && x.d < 0); if (!b) continue; const o = accanto(n, d); if (o < 0 || chiusa(m, o) || bombaIn(m, o) || m.om.some(q => q.vivo && qui(q) === o) || m.s[o] === PA || m.s[o] === PB) continue;
    const B2 = B.map(x => x === b ? { ...x, d } : x), D = guarda(m, M, B2), R = cammini(m, D, p, { mu: disperato ? .02 : M.L.mu }); if (!sicure(R)) continue; if (disperato) return { tipo: 'calcio', d, c, val: 5, P: [], t: m.t }; let v = 0; for (const z of lontani) { const n = sicure(cammini(m, D, z.q, { mu: .02, lim: 3.5 })); if (z.n0 && !n) v += 5; else if (n < z.n0 * .4) v += 1; } if (v && (!best || v * caccia > best.val)) best = { tipo: 'calcio', d, c, val: v * caccia, P: [], t: m.t }; } return best;
}
// ---------- il corpo: segue il piano, casella per casella
const ultimo = { t: -1, m: null }; // uno alla volta: due non pensano nello stesso istante
export function agisci(m, M) {
  const p = m.om[M.i]; if (!p.vivo || m.fine) { p.vd = -1; return; } if (p.te || p.sc >= 0) { M.pross = 0; return; } const t = m.t; if (t < M.incanto && !brucera(m, M, qui(p), .8)) { p.vd = -1; return; }
  const segno = m.nb * 1000 + m.bo.length * 20 + m.ogg.length; if (t >= M.pross + (segno === M.segno && M.piano?.tipo === 'vai' ? M.L.ogni * .8 : 0) && (ultimo.t !== t || ultimo.m !== m || t > M.pross + .1) || !M.piano) { ultimo.t = t; ultimo.m = m; M.segno = segno; const era = M.piano?.c; pensa(m, M); M.k = 0; M.pross = t + M.L.ogni * (.8 + random() * .4); if (M.L.incanto && M.piano?.c !== era && M.piano?.tipo !== 'fuga' && random() < M.L.incanto * .35) M.incanto = t + .15 + random() * .5; if (p.com && detona(m, M)) { M.piano = null; M.pross = 0; p.vd = -1; return; } }
  const P = M.piano; p.vd2 = -1; if (!P) { p.vd = -1; return; } if (P.tipo === 'calcio') { p.vd = P.d; if (t - P.t > .1) M.pross = 0; return; }
  let q = P.P[M.k]; while (q && qui(p) === q.a && (p.x - cx(q.a)) * DX[q.d] + (p.y - cy(q.a)) * DY[q.d] >= -.045) { M.k++; q = P.P[M.k]; }
  if (!q) { centro(p, P.c); if (P.tipo === 'bomba' && qui(p) === P.c && abs(p.x - cx(P.c)) + abs(p.y - cy(P.c)) < .3) { if (puoMettere(m, p) && prova(m, M, creduto(m, M), p, P.c, 0)) { metti(m, p.i); M.st.bombe++; } M.pross = 0; M.piano = null; } return; }
  if (t < P.t + q.t - .02 && qui(p) === q.da) { centro(p, q.da); return; } p.vd = q.d;
}
const centro = (p, c) => { const x = p.x - cx(c), y = p.y - cy(c); p.vd = abs(x) > .06 ? (x > 0 ? 2 : 0) : abs(y) > .06 ? (y > 0 ? 3 : 1) : -1; };
const brucera = (m, M, c, t) => { const D = previsione(m, { bombe: creduto(m, M), chi: M.i }); return !!D.per[c]?.some(x => x[0] < t); };
// il detonatore: quando prende qualcuno, o quando apre casse, e chi lo preme è al riparo
function detona(m, M) {
  const p = m.om[M.i], mie = m.bo.filter(b => b.i === M.i && b.com && m.t - b.n > .35); if (!mie.length) return false; const B = creduto(m, M).map(b => b.i === M.i && b.com ? { ...b, t: 0 } : b), D = previsione(m, { bombe: B, chi: M.i }), R = cammini(m, D, p, { mu: .05 }); if (D.per[qui(p)]?.some(x => x[0] < .15) || !sicure(R)) return false; for (const b of mie) { const { casse, L } = resa(m, cella(b), b.rag); if (casse || m.om.some(q => q.vivo && q.i !== p.i && L.includes(qui(q))) || m.mo.some(q => q.vivo && L.includes(q.c)) || m.t - b.n > 3) { comanda(m, M.i); return true; } } return false;
}
// ---------- per le prove: uno a caso e uno ingordo, che va alla cassa o alla persona più vicina, bombarda e si sposta di lato
export function aCaso(m, M) { const p = m.om[M.i]; if (!p.vivo) return; if (m.t > M.pross) { M.pross = m.t + .2 + random() * .5; p.vd = Math.floor(random() * 5) - 1; if (random() < .12) metti(m, M.i); } }
export function ingordo(m, M) {
  const p = m.om[M.i]; if (!p.vivo || p.te || p.sc >= 0) return; const c = qui(p), cen = abs(p.x - cx(c)) + abs(p.y - cy(c)) < .08; if (!cen && m.t < M.pross) return; M.pross = m.t + .4; const inLinea = new Set(); for (const b of m.bo) for (const q of resa(m, cella(b), b.rag).L) inLinea.add(q); for (let q = 0; q < N; q++) if (m.fi[q] > m.t) inLinea.add(q); const mal = inLinea.has(c);
  const F = [c], pr = new Int8Array(N).fill(-2); pr[c] = -1; let meta = -1; while (F.length) { const q = F.shift(); if (mal ? !inLinea.has(q) : q !== c && !inLinea.has(q) && m.ogg.some(o => o.c === q) || !inLinea.has(q) && ([0, 1, 2, 3].some(d => { const n = accanto(q, d); return n >= 0 && m.b[n] === CASSA; }) || m.om.some(z => z.vivo && z !== p && abs(cx(q) - z.x) + abs(cy(q) - z.y) < 1.6))) { meta = q; break; } for (let d = 0; d < 4; d++) { const n = accanto(q, d); if (n >= 0 && pr[n] === -2 && !chiusa(m, n) && !bombaIn(m, n) && !(m.fi[n] > m.t) && (mal || !inLinea.has(n))) { pr[n] = d; F.push(n); } } }
  if (meta === c && !mal) { p.vd = -1; metti(m, M.i); return; } if (meta < 0) { p.vd = -1; return; } let q = meta, d = -1; while (q !== c) { d = pr[q]; q = accanto(q, (d + 2) % 4); } p.vd = d;
}
