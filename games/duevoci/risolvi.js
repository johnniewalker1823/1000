// Risolutore: cerca voci senza errori nota per nota, con le stesse regole di chi controlla (passo e chiusa), e tiene quelle che cantano meglio.
import { BAT, MODI, RITMI, posti, coda, contesto, passo, chiusa, usabili, analizza, grado, PESI, vuota, pulisci, interv } from './regole.js';
const { abs, min, max, floor } = Math, segno = x => x > 0 ? 1 : x < 0 ? -1 : 0;
export const caso = seme => { let a = seme >>> 0 || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
// scheletro: gli eventi (note legate insieme) di una griglia di battute, con la nota fissa se c'è
export function ossa(V) { const O = []; for (const [i, j, t, d] of posti(V)) { const p = V[i].n[j]; if (coda(V, i, j) && O.length) { O.at(-1).d += d; O.at(-1).pos.push([i, j]); } else O.push({ t, d, pos: [[i, j]], fissa: p ?? null }); } return O; }
const scrivi = (V, E) => { const W = V.map(b => ({ r: b.r, l: b.l, n: b.n.slice() })); for (const e of E) for (const [i, j] of e.pos) W[i].n[j] = e.p; return W; };
// ambito comodo della voce: vicino al canto, dalla parte giusta
export function ambito(cf, sopra) { const a = min(...cf), b = max(...cf), f = cf.at(-1); return sopra ? [max(a - 1, 48), min(max(b + 9, a + 17, f + 13), 82)] : [max(min(a - 9, b - 17, f - 13), 38), min(b + 1, 72)]; }
// cerca: V = battute con note fisse o vuote. o: { seme, largo, quanti, errori: quante ne sopporta (0) }
export function cerca(cf, V, modo, sopra, sp, o = {}) {
  const X = contesto(cf, modo, sopra, sp), O = ossa(V), r = caso(o.seme || 1), M = MODI[modo], [lo, hi] = o.amb || ambito(cf, sopra), note = [], largo = o.largo || 90, alt = new Set(M.x);
  for (let p = lo; p <= hi; p++) if (X.u.has(p % 12)) note.push(p); const N = O.length, fin = cf.at(-1), ultime = note.filter(p => p % 12 === fin % 12 && abs(p - fin) <= 19 && (sopra ? p >= fin : p <= fin));
  let S = [{ E: [], c: 0 }];
  for (let i = 0; i < N; i++) {
    const os = O[i], k = floor(os.t / BAT), G = [], resta = N - 1 - i, C = os.fissa !== null ? [os.fissa] : i === N - 1 ? ultime : note;
    for (const s of S) {
      const p = s.E[i - 1], pp = s.E[i - 2];
      for (const m of C) {
        if (p && abs(m - p.p) > 12) continue; const libera = os.fissa === null; if (libera && alt.has(m % 12) && !(m % 12 === M.sens ? k >= cf.length - 2 : m % 12 === 10 ? 1 : k >= cf.length - 3)) continue;
        if (libera && m % 12 === 10 && alt.has(10) && p && abs(m - p.p) > 2) continue; if (libera && k === cf.length - 2 && m % 12 === 10 && modo !== 'mi') continue;
        if (libera && resta && resta < 5 && min(...ultime.map(u => abs(u - m))) > resta * 5) continue;
        if (libera && (sopra ? m < cf[k] : m > cf[k])) continue;
        const E = s.E.slice(); if (p) E[i - 1] = { ...p }; const e = { t: os.t, d: os.d, p: m, pos: os.pos }; E.push(e); const out = []; passo(X, E, i, out); let c = s.c, no = 0; for (const [id] of out) { const q = PESI[id]; if (q[0] === 'E' && !o.errori) { no = 1; break; } c += q[1] * (q[0] === 'E' ? 3 : 1); } if (no) continue;
        // il gusto, un passo alla volta
        if (p) { const g = abs(grado(m, modo) - grado(p.p, modo)); c += g === 0 ? 1.5 : g === 1 ? 0 : g === 2 ? .7 : g === 3 ? 1.3 : g === 4 ? 1.8 : 2.6; if (sp > 2 && g > 1) c += .6; if (e.t % BAT === 0 && k) { const x = segno(cf[k] - cf[k - 1]) * segno(m - p.p); c += x > 0 ? 1.1 : x < 0 ? -.3 : 0; } if (pp && m === pp.p) c += .7; }
        const v = interv(cf[k], m, modo); if (e.t % BAT === 0 && v.perf && k && k < cf.length - 1) c += .9; c += max(0, abs(m - cf[k]) - 14) * .4; if (alt.has(m % 12) && k < cf.length - 2) c += 1.6; if (!i && !v.perf) c += 2.5; if (e.tipoS && /[73]–|2–3/.test(e.tipoS)) c -= .8; if (E[i - 1]?.sosp && i) c -= sp === 5 ? 1.2 : 1.6;
        c += r() * (o.varia ?? 1.2); G.push({ E, c, m });
      }
    }
    if (!G.length) return []; G.sort((a, b) => a.c - b.c); const per = {}, T = [], tetto = max(3, (o.allarga || resta < 6 ? largo / 30 : largo / 6)), L = o.allarga || resta < 6 ? largo * 3 : largo; for (const g of G) { const h = g.m + '/' + (g.E[i - 1]?.p ?? ''); if ((per[h] = (per[h] || 0) + 1) > tetto) continue; T.push(g); if (T.length >= L) break; } S = T;
  }
  const F = []; for (const s of S) { const out = []; chiusa(X, s.E, out); if (!o.errori && out.some(q => PESI[q[0]][0] === 'E')) continue; const W = scrivi(V, s.E), A = analizza(cf, W, modo, sopra, sp); if (!o.errori && A.errori) continue; F.push({ V: W, voto: A.voto, errori: A.errori, c: s.c }); if (F.length >= (o.finali || 40)) break; }
  return F.sort((a, b) => a.errori - b.errori || b.voto - a.voto || a.c - b.c).slice(0, o.quanti || 1);
}
// ritmi della quinta specie: battute diverse, legature preparate da una metà, crome rare
export function ritmo5(n, r) {
  const R = [['-m', 1]]; let cr = 0, ult = ''; for (let i = 1; i < n - 1; i++) {
    const dopo = R[i - 1][1], pen = i === n - 2; let P = pen ? dopo ? ['mm', 'mm', 'qccm'] : ['mm', 'qqm', 'qqqq'] : dopo ? ['mqq', 'qqqq', 'mm', 'qqm', cr < 2 ? 'qccm' : 'qqm', cr < 2 ? 'qccqq' : 'mqq'] : ['qqqq', 'qqqq', 'mqq', 'mm', cr < 2 ? 'qqqcc' : 'qqqq'];
    P = P.filter(x => x !== ult) ; const b = P[floor(r() * P.length)]; ult = b; if (/c/.test(b)) cr++; const l = !pen && (RITMI[b].at(-1) === 4) && (b !== 'mm' || r() < .75) ? 1 : 0; R.push([b, i === n - 3 && RITMI[b].at(-1) === 4 ? 1 : l]);
  } R.push(['s', 0]); return R;
}
// la migliore voce trovata per un canto: { V, voto } o null. Prova più strade e tiene quella che canta meglio
export function migliore(cf, modo, sopra, sp, o = {}) {
  const n = cf.length, r = caso(o.seme || 7), giri = o.giri || (sp === 5 ? 14 : sp === 4 ? 6 : 3); let best = null; const metti = F => { for (const f of F) if (!best || f.voto > best.voto) best = f; };
  if (sp === 4) {
    metti(cerca(cf, vuota(4, n), modo, sopra, 4, { ...o, seme: o.seme || 7 })); const rompi = K => { const V = vuota(4, n); for (const k of K) V[k].l = 0; metti(cerca(cf, V, modo, sopra, 4, { ...o, seme: (o.seme || 7) + K[0] })); };
    if (!best || best.voto < 80) for (let k = 1; k < n - 2; k++) rompi([k]); if (!best) for (let a = 1; a < n - 3 && !best; a++) for (let b = a + 1; b < n - 2; b++) rompi([a, b]); if (!best) for (let a = 1; a < n - 4 && !best; a++) for (let b = a + 1; b < n - 3 && !best; b++) for (let c = b + 1; c < n - 2; c++) rompi([a, b, c]); return best;
  }
  for (let g = 0; g < giri || !best && g < giri * 5; g++) { const V = vuota(sp, n, sp === 5 ? ritmo5(n, r) : null); metti(cerca(cf, V, modo, sopra, sp, { ...o, seme: floor(r() * 1e9), allarga: g >= giri, largo: o.largo || (sp === 5 ? 60 : 90) })); if (best && best.voto >= (o.basta || 97)) break; } return best;
}
// completa una voce già cominciata senza toccare ciò che è scritto
export const completa = (cf, V, modo, sopra, sp, o = {}) => cerca(cf, V, modo, sopra, sp, { largo: 120, varia: .3, ...o })[0] || null;
// correzione più vicina: cambia il meno possibile attorno a un problema. Restituisce { V, cambiate: [[i, j]…] } oppure null
export function ripara(cf, V, modo, sopra, sp, prob) {
  const A = analizza(cf, V, modo, sopra, sp), base = A.errori, E = A.E, X = usabili(modo), prova = (W) => { pulisci(W); return analizza(cf, W, modo, sopra, sp); }, copia = () => V.map(b => ({ r: b.r, l: b.l, n: b.n.slice() })), [lo, hi] = ambito(cf, sopra), chi = [...new Set(prob.ev.length ? prob.ev : [0])].filter(i => E[i]); let best = null; const stesso = B => B.P.some(q => q.id === prob.id && q.bat[0] <= prob.bat[1] && q.bat[1] >= prob.bat[0]);
  const tenta = (L) => { const W = copia(); for (const [i, p] of L) for (const [a, b] of E[i].pos) W[a].n[b] = p; const B = prova(W); if (B.buchi > A.buchi || stesso(B) || B.errori >= base && prob.grave || B.errori > base) return; const dist = L.reduce((a, [i, p]) => a + abs(p - E[i].p), 0), v = B.errori * 40 - B.voto + dist * .8 + L.length * 5; if (!best || v < best.v) best = { v, V: W, cambiate: L.flatMap(([i]) => E[i].pos), errori: B.errori, voto: B.voto }; };
  const intorno = [...new Set(chi.flatMap(i => [i - 1, i, i + 1]))].filter(i => E[i]), C = i => { const o = []; for (let p = max(lo, E[i].p - 9); p <= min(hi, E[i].p + 9); p++) if (p !== E[i].p && X.has(p % 12) && !(MODI[modo].x.includes(p % 12) && prob.id !== 'sensibile' && E[i].t < (cf.length - 2) * BAT)) o.push(p); return o; };
  for (const i of intorno) for (const p of C(i)) tenta([[i, p]]); if (best && best.errori < base && best.errori === 0) return best;
  if (!best || prob.grave && best.errori >= base) { for (const i of chi) for (const j of [i - 1, i + 1]) if (E[j]) for (const p of C(i)) for (const q of C(j)) if (abs(p - q) < 6) tenta([[i, p], [j, q]]); }
  if (best) return best;
  // niente di vicino: si riscrive il pezzo attorno, allargando finché riesce
  for (let g = 1; g <= cf.length; g++) { const W = copia(); W.forEach((b, k) => { if (k >= prob.bat[0] - g && k <= prob.bat[1] + g) b.n = b.n.map(() => null); }); for (let k = 1; k < W.length; k++) if (coda(W, k, 0) && (W[k].n[0] === null) !== (W[k - 1].n.at(-1) === null)) { W[k].n[0] = null; W[k - 1].n[W[k - 1].n.length - 1] = null; } const f = cerca(cf, W, modo, sopra, sp, { largo: 60, errori: 1, finali: 60 })[0]; if (f && f.errori < base) { const cam = []; f.V.forEach((b, i) => b.n.forEach((p, j) => { if (p !== V[i].n[j]) cam.push([i, j]); })); return { V: f.V, cambiate: cam, errori: f.errori, voto: f.voto }; } } return null;
}
// ---- canti dati: in uso nelle scuole, e com’erano quelli di Fux (grado congiunto alla fine, un solo punto più alto, salti piccoli e compensati)
export function giudicaCanto(cf, modo) {
  const g = p => grado(p, modo), n = cf.length, M = MODI[modo], o = [], D = cf.slice(1).map((p, i) => p - cf[i]), GD = cf.slice(1).map((p, i) => g(p) - g(cf[i])), hi = max(...cf), lo = min(...cf);
  if (cf[0] % 12 !== M.fin || cf.at(-1) % 12 !== M.fin) o.push('estremi'); if (GD.at(-1) !== -1 || abs(GD.at(-2)) > 2) o.push('finale'); if (cf.filter(x => x === hi).length > 1) o.push('climax'); if (hi - lo > 16) o.push('ambito'); if (hi - lo < 5) o.push('piatto');
  D.forEach((s, i) => { const a = abs(GD[i]); if (!s) o.push('ripete'); if (!([1, 2].includes(abs(s)) && a === 1 || [3, 4].includes(abs(s)) && a === 2 || abs(s) === 5 && a === 3 || abs(s) === 7 && a === 4 || s === 8 && a === 5 || abs(s) === 12)) o.push('salto'); if (a >= 3 && i < n - 2 && !(segno(D[i + 1]) === -segno(s) && abs(GD[i + 1]) <= (a > 3 ? 2 : 1))) o.push('compenso'); if (a > 1 && abs(GD[i + 1] || 0) > 1 && segno(D[i + 1]) === segno(s)) o.push('stessosenso'); if (a > 1 && abs(GD[i + 1] || 0) > 1 && abs(GD[i + 2] || 0) > 1) o.push('trisalti'); });
  let a = 0; for (let i = 1; i < n; i++) if (i === n - 1 || segno(D[i]) !== segno(D[i - 1])) { const s = abs(cf[i] - cf[a]), k = abs(g(cf[i]) - g(cf[a])); if (s === 6 || k === 6) o.push('estremi del moto'); if (i - a > 4) o.push('fila'); a = i; } for (let i = 3; i < n; i++) if (cf[i] === cf[i - 2] && cf[i - 1] === cf[i - 3]) o.push('giostra'); const salti = GD.filter(x => abs(x) > 1).length; if (salti < 2 || salti > n * .45) o.push('salti'); if (cf.slice(1, -1).filter(x => x % 12 === M.fin).length > 2) o.push('torna'); return o;
}
export function nuovoCanto(modo, n, seme, base) {
  const r = caso(seme), M = MODI[modo], S = []; for (let p = 45; p < 84; p++) if (M.d.includes(p % 12)) S.push(p); const fins = S.filter(p => p % 12 === M.fin && p >= (base || 55) - 5 && p < (base || 55) + 8); const f = fins[floor(r() * fins.length)] ?? 60, i0 = S.indexOf(f);
  for (let g = 0; g < 9000; g++) { const c = [i0]; for (let i = 1; i < n - 1; i++) { const q = r(), k = q < .62 ? 1 : q < .84 ? 2 : q < .95 ? 3 : 4, su = c[i - 1] - i0 > 5 ? .1 : c[i - 1] - i0 < -2 ? .9 : i < n * .55 ? .6 : .38; c.push(c[i - 1] + (r() < su ? k : -k)); } c[n - 2] = i0 + 1; c.push(i0); const cf = c.map(x => S[x]); if (cf.includes(undefined)) continue; if (!giudicaCanto(cf, modo).length) return cf; } return null;
}
