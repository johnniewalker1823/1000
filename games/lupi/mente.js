// Come ragiona ognuno. Si parte solo dai fatti che hanno visto tutti e da ciò che si sa per il proprio ruolo; ogni coppia possibile di lupi riceve un peso, e da lì escono i sospetti.
// Le persone cambiano in quanto guardano i voti o le parole, quanto ricordano, quanto si fidano, quanto seguono gli altri, e in come mentono.
import { caso, pesca, vivi, lupi, fatto, giurati, mischia } from './regole.js';
// quanto è più probabile un gesto se chi lo fa, o chi lo riceve, è un lupo: [umano su umano, umano su lupo, lupo su umano, lupo su lupo]. Numeri presi da migliaia di partite (prova.mjs misura)
export const LR = { acc: [1, 1.5, 1.05, .3], dif: [1, .9, 1, 1.9], nom: [1, 1.7, 1.05, .35], gir: [1, 1, 1.5, 1.2], zit: [1, 1, 1.3, 1.3] };
const BAL = { u: 1.4, l: 4 }; // nel ballottaggio fra un lupo e un umano: quanto più spesso il voto va al lupo se vota un umano, all'umano se vota un lupo
const coppie = n => { const L = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) L.push([a, b]); return L; }, CO = {};
export const PSI0 = { occhio: .7, memoria: .8, voti: 1, parole: 1, fede: .6, gregge: .3, coraggio: .5, lingua: .5, lupo: 'ombra' };
// peso che i dà al fatto f
export function peso(s, i, f) {
  if (i < 0) return .8; const p = s.psi[i] || PSI0, cit = s.spi[f.i]; if (f.a === i && f.t !== 'nom') return .1;
  const w = f.t === 'nom' || f.t === 'bal' || f.t === 'gir' ? p.voti : p.parole, d = Math.max(0, s.gi - f.g), base = w * p.memoria ** d; return cit ? Math.max(base, 1) : base;
}
function lr(f, A, B) { const T = LR[f.t]; return T ? T[(A ? 2 : 0) + (B ? 1 : 0)] : 1; }
// le dichiarazioni: { veggente: { chi: [visioni] }, medium: …, guardia: … }
export const dichiarati = s => { const D = { veggente: {}, medium: {}, guardia: {} }; for (const f of s.L) { if (f.t === 'dic' && D[f.r]) D[f.r][f.a] ||= []; if (f.t === 'vis' || f.t === 'med' || f.t === 'gua') { const r = { vis: 'veggente', med: 'medium', gua: 'guardia' }[f.t]; (D[r][f.a] ||= []).push(f); } } return D; };
const vale = (f, A) => f.t === 'gua' ? !(f.l && A[f.b]) : !!f.l === !!A[f.b];
// probabilità per ogni coppia di lupi, vista da i (-1 = uno qualunque che guarda da fuori)
const MEM = new WeakMap();
export function mondi(s, i, senza = -1) {
  let m = MEM.get(s); const k = s.L.length + '|' + (s.ver || 0) + '|' + s.gi; if (!m || m.k !== k) MEM.set(s, m = { k, U: {} }); const q = i + ',' + senza; return m.U[q] ||= calcola(s, i, senza);
}
function calcola(s, i, senza) {
  const C = CO[s.n] ||= coppie(s.n), D = dichiarati(s), io = i >= 0 ? s.r[i] : null, p = i >= 0 ? s.psi[i] || PSI0 : PSI0, inde = s.n >= 10 && io !== 'indemoniato', morti = s.n - vivi(s).length, U = [];
  const F = []; for (const f of s.L) { if (f.i === senza) continue; if (LR[f.t] || f.t === 'bal' || f.t === 'mor') { const w = peso(s, i, f); if (w > .03 || f.t === 'mor') F.push([f, w]); } }
  const conti = []; { let v = Array(s.n).fill(1); for (const f of s.L) if (f.t === 'mor' || f.t === 'con') { v = [...v]; v[f.a] = 0; conti.push(v); } }
  // a pelle: ognuno ce l'ha un po' con qualcuno e si fida di qualcun altro
  const an = i >= 0 ? { ...s.sim?.[i] } : null; if (an && s.psi[i]) for (const [k, v] of [['anti', .55], ['amico', -.55]]) { const x = s.nomi.indexOf(p[k]); if (x >= 0 && x !== i) an[x] = (an[x] || 0) + v; }
  for (const W of C) {
    const A = []; A[W[0]] = A[W[1]] = 1; let q = 0;
    if (io && (io === 'lupo') !== !!A[i]) { U.push(0); continue; }
    if (io === 'lupo' && !(W.every(x => s.r[x] === 'lupo'))) { U.push(0); continue; }
    if (conti.some(v => { const l = (v[W[0]] ? 1 : 0) + (v[W[1]] ? 1 : 0), u = v.reduce((a, x) => a + x, 0) - l; return !l || l >= u; })) { U.push(0); continue; } // la partita non è finita: almeno un lupo è vivo, e non sono pari
    if (i >= 0 && (s.sa[i] || []).some(f => !vale(f, A))) { U.push(0); continue; }
    let no = false;
    for (const [f, w] of F) {
      if (f.t === 'mor') { if (A[f.a]) { no = true; break; } for (const g of s.L) if ((g.t === 'acc' || g.t === 'nom') && g.a === f.a && g.g === f.g - 1 && A[g.b]) q += .2 * p.parole; }
      else if (f.t === 'bal') { const b = A[f.b], c = A[f.c]; if (b !== c) q += w * Math.log(A[f.a] ? (b ? 2 / (1 + BAL.l) : 2 * BAL.l / (1 + BAL.l)) : (b ? 2 * BAL.u / (1 + BAL.u) : 2 / (1 + BAL.u))); }
      else { let z = lr(f, A[f.a], A[f.b]); const st = s.st?.[f.a]; if (st && A[f.a] && A[f.b] && (f.t === 'nom' || f.t === 'acc')) z *= (st.co + 1.5) / (st.l + 1.5); q += w * Math.log(z); }
      if (f.r && s.scoperte) if ((f.r === 'lupo') !== !!A[f.a]) { no = true; break; }
    }
    if (!no && s.scoperte) for (const f of s.L) if (f.t === 'con' && (f.r === 'lupo') !== !!A[f.a]) { no = true; break; }
    if (no) { U.push(0); continue; }
    if (an) q += (an[W[0]] || 0) + (an[W[1]] || 0);
    let e = Math.exp(q);
    // chi si dichiara: o dice il vero, e allora tutto ciò che dice vale, o è un lupo o l'indemoniato
    for (const r of ['veggente', 'medium', 'guardia']) {
      const K = Object.keys(D[r]).map(Number); if (!K.length) continue;
      const falso = k => { const st = s.st?.[k]; let z = A[k] ? .3 * (st ? (st.bl + .6) / (st.l + 2) / .3 : 1) : inde ? .06 : .004; for (const f of D[r][k]) if (f.t !== 'gua') z *= f.l ? A[f.b] && A[k] ? .3 : 1 : A[f.b] && A[k] ? 1.2 : .8; return z; };
      const morto = s.L.find(f => (f.t === 'mor' || f.t === 'con') && f.r === r), veri = io === r ? [i] : morto ? [morto.a] : K, h = s.n - 2;
      let t = 0; for (const x of veri) { if (A[x]) continue; if (K.includes(x) && !D[r][x].every(f => vale(f, A))) continue; let z = (K.includes(x) ? .55 + p.fede * .4 : .3) / h; for (const k of K) if (k !== x) z *= falso(k); t += z; }
      if (io !== r && !morto) { let z = (.06 + (1 - p.fede) * .12 + morti / s.n * .5) * Math.max(0, h - K.length) / h; for (const k of K) z *= falso(k); t += z; }
      e *= t * h;
    }
    U.push(e);
  }
  const T = U.reduce((a, x) => a + x, 0); return T > 0 ? U.map(x => x / T) : (() => { const V = C.map(W => W.some(x => s.r[x] !== 'lupo' && x === i) ? 0 : 1), z = V.reduce((a, x) => a + x, 0); return V.map(x => x / z); })();
}
export function sospetti(s, i, U = mondi(s, i)) { const P = Array(s.n).fill(0); (CO[s.n] ||= coppie(s.n)).forEach((W, k) => { P[W[0]] += U[k]; P[W[1]] += U[k]; }); return P; }
// quanto ognuno è creduto quando dichiara un ruolo, visto da i: quota dei mondi in cui non è un lupo e le sue parole tornano
export const creduto = (s, i, k, U = mondi(s, i)) => { const D = dichiarati(s), F = [...(D.veggente[k] || []), ...(D.medium[k] || [])]; let q = 0; CO[s.n].forEach((W, j) => { if (!W.includes(k) && F.every(f => !!f.l === W.includes(f.b))) q += U[j]; }); return q; };
// i fatti che pesano contro b (segno 1) o a suo favore (-1), dal più forte
export function motivi(s, i, b, segno = 1, U = mondi(s, i)) {
  const C = CO[s.n], R = [], D = dichiarati(s);
  for (const f of s.L) {
    if (f.a !== b && f.b !== b && f.c !== b) continue; let v = 0;
    if (LR[f.t]) { if (f.t === 'acc' && f.b === b || f.t === 'nom' && f.b === b) continue; let x = 0, y = 0, px = 0, py = 0; C.forEach((W, k) => { const l = lr(f, W.includes(f.a), W.includes(f.b)); if (W.includes(b)) { x += U[k] / l; px += U[k]; } else { y += U[k] / l; py += U[k]; } }); if (px && py) v = Math.log((y / py) / (x / px)); }
    else if (f.t === 'bal' && f.a === b) { const pb = sospetti(s, i, U), d = pb[f.c] - pb[f.b]; v = d * .9; }
    else if ((f.t === 'vis' || f.t === 'med') && f.b === b && f.a !== i) v = (f.l ? 1 : -1) * 3 * creduto(s, i, f.a, U);
    else if (f.t === 'gua' && f.b === b && f.l) v = -1.2;
    else if (f.t === 'dic' && f.a === b) { const altri = Object.keys(D[f.r] || {}).length; v = altri > 1 ? 1.5 * (1 - 2 * creduto(s, i, b, U)) : -1 * creduto(s, i, b, U); }
    if (v * segno > .02) R.push([f, v * segno]);
  }
  for (const f of s.L) if (f.t === 'mor' && f.a !== b) { const g = s.L.find(g => (g.t === 'acc' || g.t === 'nom') && g.a === f.a && g.b === b && g.g === f.g - 1); if (g && segno > 0) R.push([{ ...f, i: f.i, b, t: 'mor', contro: 1 }, .3]); }
  return R.sort((x, y) => y[1] - x[1]);
}
const P = (s, i) => s.psi[i] || PSI0, rum = (s, i) => (caso(s) - .5) * .34 * (1 - P(s, i).occhio);
const max = (L, f) => { let b = null, v = -1e9; for (const x of L) { const q = f(x); if (q > v) { v = q; b = x; } } return b; };
export const nemico = (s, i) => s.r[i] === 'lupo' || s.r[i] === 'indemoniato';
// chi i vuole far fuori, e quanto
export function mira(s, i, tra) {
  const io = s.r[i], L = (tra || vivi(s)).filter(x => x !== i && s.vivi[x]);
  if (io === 'lupo') { const pu = sospetti(s, -1), D = dichiarati(s), st = P(s, i).lupo; return L.map(x => { let v = pu[x]; if (s.r[x] === 'lupo') v = st === 'cinico' && pu[x] > .34 ? pu[x] * .95 : st === 'fedele' ? -1 : pu[x] > .72 ? pu[x] * .55 : -.5; else { if (D.veggente[x]) v += .12; for (const f of s.L) if (f.g >= s.gi - 1 && (f.t === 'acc' || f.t === 'nom') && f.a === x && s.r[f.b] === 'lupo') v += .05; } return [x, v + rum(s, i)]; }).sort((a, b) => b[1] - a[1]); }
  const p = sospetti(s, i); return L.map(x => [x, (io === 'indemoniato' ? 1 - p[x] : p[x]) + rum(s, i)]).sort((a, b) => b[1] - a[1]);
}
// ---- la notte
export function scelteNotte(s) {
  const V = {}, L = vivi(s), W = lupi(s).filter(i => s.vivi[i]), di = r => { const i = s.r.indexOf(r); return i >= 0 && s.vivi[i] ? i : -1; };
  V.sbrana = preda(s, W[0]); const ve = di('veggente'), gu = di('guardia');
  if (ve >= 0) { const p = sospetti(s, ve), gia = (s.sa[ve] || []).map(f => f.b); V.guarda = max(L.filter(x => x !== ve && !gia.includes(x)), x => -Math.abs(p[x] - .55) + rum(s, ve)) ?? -1; }
  if (gu >= 0 && s.gi > 0) { const p = sospetti(s, gu), D = dichiarati(s); V.protegge = max(L.filter(x => x !== gu), x => (D.veggente[x] ? 1.2 : D.medium[x] ? .7 : 0) * creduto(s, gu, x) - p[x] + rum(s, gu)); }
  return V;
}
export function preda(s, i) { const pu = sospetti(s, -1), D = dichiarati(s), W = lupi(s); return max(vivi(s).filter(x => !W.includes(x) && (x || s.gi || s.auto)), x => { let v = -pu[x] * .9 + caso(s) * .25; if (D.veggente[x]) v += .9 * creduto(s, -1, x); if (D.medium[x]) v += .45 * creduto(s, -1, x); if (D.guardia[x]) v += .2; for (const f of s.L) if ((f.t === 'acc' || f.t === 'nom' || f.t === 'bal') && f.a === x && W.includes(f.b)) v += .13; return v; }); }
// ---- le parole. Un discorso è { a, t: 'accusa' | 'difende' | 'dichiara' | 'nega' | 'tace', b, f: fatto citato, r: ruolo, V: visioni }
const detto = (s, i, t, b) => s.L.some(f => f.g === s.gi && f.t === t && f.a === i && (b === undefined || f.b === b));
// se conviene, che cosa dichiara
export function uscita(s, i, forza = 0) {
  const p = P(s, i), io = s.r[i], D = dichiarati(s), sa = s.sa[i] || [], gia = r => i in D[r], nuove = r => sa.filter(f => !(D[r][i] || []).some(g => g.t === f.t && g.b === f.b)), pu = sospetti(s, -1);
  if (io === 'veggente') { const N = nuove('veggente'); if (gia('veggente')) return N.length ? { r: 'veggente', V: N } : null; const tr = N.find(f => f.l && s.vivi[f.b]), rivale = Object.keys(D.veggente).length; if (forza || tr && caso(s) < .3 + p.coraggio * .6 || rivale && caso(s) < .75 || s.gi >= 3 && caso(s) < .25 + p.coraggio * .4) return { r: 'veggente', V: N }; }
  if (io === 'medium') { const N = nuove('medium'); if (gia('medium')) return N.length ? { r: 'medium', V: N } : null; if (forza || N.length && (Object.keys(D.medium).length || Object.keys(D.veggente).length > 1 || caso(s) < .2 + p.coraggio * .5)) return { r: 'medium', V: N }; }
  if (io === 'guardia') { const N = sa.filter(f => f.l); if (!gia('guardia') && forza) return { r: 'guardia', V: N }; }
  if (io === 'lupo' || io === 'indemoniato') {
    const r = gia('veggente') ? 'veggente' : gia('medium') ? 'medium' : null, st = p.lupo;
    if (r) { const u = D[r][i], ul = Math.max(0, ...u.map(f => f.n || 0)); if (ul >= s.gi || r === 'medium' && !(s.ultimo >= 0)) return null; const f = falsa(s, i, r); return f ? { r, V: [f] } : null; }
    const rivale = Object.keys(D.veggente).some(k => D.veggente[k].some(f => f.b === i && f.l)), fa = io === 'indemoniato' ? .22 + p.coraggio * .35 : st === 'impostore' ? .3 + p.coraggio * .4 : 0;
    if ((forza && caso(s) < (st === 'impostore' ? .8 : .3)) || rivale && caso(s) < .5 || caso(s) < fa && !lupi(s).some(x => x !== i && x in D.veggente && io === 'lupo')) { if (Object.keys(D.veggente).length > 1) return null; const V = []; for (let g = Math.max(1, s.gi - 1); g <= s.gi; g++) { const f = falsa(s, i, 'veggente', V.map(v => v.b)); if (f) V.push({ ...f, n: g }); } return V.length ? { r: 'veggente', V } : null; }
  }
  return null;
}
// una visione inventata
function falsa(s, i, r, no = []) {
  const D = dichiarati(s), gia = [...(D[r][i] || []).map(f => f.b), ...no], pu = sospetti(s, -1), W = s.r[i] === 'lupo' ? lupi(s) : [];
  if (r === 'medium') return { t: 'med', b: s.ultimo, l: W.includes(s.ultimo) ? (pu[s.ultimo] > .6 ? 1 : 0) : pu[s.ultimo] > .5 ? 1 : 0, n: s.gi };
  const L = vivi(s).filter(x => x !== i && !gia.includes(x)); if (!L.length) return null; const acc = Object.keys(D.veggente).map(Number).find(k => k !== i && s.vivi[k] && !gia.includes(k) && (!W.includes(k)));
  if (acc !== undefined && caso(s) < .7) return { t: 'vis', b: acc, l: 1, n: s.gi };
  if (caso(s) < .5) { const b = max(L.filter(x => !W.includes(x)), x => pu[x] + caso(s) * .2); if (b !== null) return { t: 'vis', b, l: 1, n: s.gi }; }
  const m = L.find(x => W.includes(x)); return { t: 'vis', b: m !== undefined && caso(s) < .45 ? m : pesca(s, L), l: 0, n: s.gi };
}
// chi prende la parola adesso e che cosa dice; null se la discussione è finita
export function discorso(s, chi) {
  const L = vivi(s).filter(i => i > 0 || s.auto), par = i => (s.parl || {})[i] || 0; if (chi === undefined) {
    const D = s.L.filter(f => f.g === s.gi); chi = max(L, i => { const p = P(s, i), u = D.filter(f => f.b === i && (f.t === 'acc' || f.t === 'vis' && f.l)).length; return p.lingua * (s.r[i] === 'lupo' && p.lupo === 'ombra' ? .1 : .8) + caso(s) * .7 - par(i) * .95 + (u && !D.some(f => f.a === i && f.i > Math.max(...D.filter(f => f.b === i && f.t === 'acc').map(f => f.i))) ? .55 : 0) + (s.sa[i]?.some(f => f.l && f.t !== 'gua') ? .2 : 0) - (s.ulpar === i ? 9 : 0); }); if (chi === null) return null;
  }
  const i = chi, U = mondi(s, i), u = uscita(s, i); if (u) { const b = u.V.find(f => f.l && f.t === 'vis' && s.vivi[f.b]); return { a: i, t: 'dichiara', ...u, b: b ? b.b : -1 }; }
  const M = mira(s, i), D = s.L.filter(f => f.g === s.gi), contro = D.filter(f => f.t === 'acc' && f.b === i).at(-1);
  if (contro && !detto(s, i, 'neg') && caso(s) < .8) { const m = motivi(s, nemico(s, i) ? -1 : i, contro.a, 1).filter(x => x[0].t !== 'acc')[0]; return { a: i, t: 'nega', b: contro.a, f: m ? m[0] : null, su: contro.f ?? null }; }
  const pv = sospetti(s, nemico(s, i) ? -1 : i, nemico(s, i) ? undefined : U);
  // difende chi è sotto accusa e gli sembra pulito
  const sotto = [...new Set(D.filter(f => f.t === 'acc' && f.b !== i).map(f => f.b))].filter(x => s.vivi[x] && !detto(s, i, 'dif', x) && !detto(s, i, 'acc', x));
  const dv = max(sotto, x => (s.r[i] === 'lupo' ? (s.r[x] === 'lupo' ? (P(s, i).lupo === 'cinico' ? -1 : P(s, i).lupo === 'fedele' ? .5 : .1) : .16) : s.r[i] === 'indemoniato' ? pv[x] - .3 : 2 / s.n - pv[x])); if (dv !== null && caso(s) < (s.r[i] === 'lupo' ? (s.r[dv] === 'lupo' ? .45 : .22) : pv[dv] < 1.1 / s.n ? .5 : .12)) { const m = motivi(s, nemico(s, i) ? -1 : i, dv, -1)[0]; return { a: i, t: 'difende', b: dv, f: m ? m[0] : null }; }
  const [b, v] = M.find(x => !detto(s, i, 'acc', x[0])) || []; if (b === undefined || v < 0) return { a: i, t: 'tace' };
  const m = motivi(s, nemico(s, i) ? -1 : i, b, 1, nemico(s, i) ? undefined : U).filter(x => x[1] > (x[0].t === 'dic' ? .1 : .05) && !(x[0].t === 'acc' && x[0].b === i)); const scelto = m.length > 1 && caso(s) < .3 ? m[1] : m[0];
  if (!scelto && s.gi === 1 && caso(s) < .14 || par(i) && !scelto && caso(s) < .6) return { a: i, t: 'tace' };
  return { a: i, t: 'accusa', b, f: scelto ? scelto[0] : null };
}
// il discorso arriva agli altri: diventa un fatto, e il fatto citato torna in mente a tutti
export function ascolta(s, d) {
  s.ver = (s.ver || 0) + 1; s.parl ||= {}; s.parl[d.a] = (s.parl[d.a] || 0) + 1; s.ulpar = d.a; const c = d.f ? { f: d.f.i } : {}; let F = null;
  if (d.f) s.spi[d.f.i] = (s.spi[d.f.i] || 0) + 1;
  if (d.t === 'accusa' || d.t === 'dichiara' && d.b >= 0) F = fatto(s, 'acc', d.a, d.b, c); if (d.t === 'difende') F = fatto(s, 'dif', d.a, d.b, c); if (d.t === 'nega') F = fatto(s, 'neg', d.a, d.b, c);
  if (d.t === 'dichiara') { if (!s.L.some(f => f.t === 'dic' && f.a === d.a && f.r === d.r)) fatto(s, 'dic', d.a, -1, { r: d.r }); for (const v of d.V || []) fatto(s, v.t, d.a, v.b, { l: v.l, n: v.n ?? v.g }); }
  // chi segue la corrente si lascia tirare da chi stima
  const segno = d.t === 'accusa' || d.t === 'dichiara' && d.b >= 0 ? 1 : d.t === 'difende' ? -1 : 0; if (segno) { s.sim ||= {}; for (const l of vivi(s)) if (l !== d.a && l !== d.b && !(l === 0 && !s.auto)) { const p = P(s, l), q = sospetti(s, l)[d.a], S = s.sim[l] ||= {}; S[d.b] = Math.max(-1, Math.min(1, (S[d.b] || 0) + segno * p.gregge * .9 * Math.max(-.3, 1 - q * 2.2) * (d.forza ?? 1))); } }
  return F;
}
export const giornoFinito = s => (Object.values(s.parl || {}).reduce((a, x) => a + x, 0)) >= Math.round(vivi(s).length * 1.25);
// a fine discussione: chi non ha accusato nessuno resta un fatto
export function chiudi(s) { for (const i of vivi(s)) if (!s.L.some(f => f.g === s.gi && f.a === i && ['acc', 'dif', 'dic', 'vis', 'med', 'neg'].includes(f.t))) fatto(s, 'zit', i, -1); s.parl = {}; s.ulpar = -1; }
// ---- i voti
export function indica(s, i) {
  if (!s.vivi[i]) { const p = nemico(s, i) ? null : sospetti(s, i); return p ? max(vivi(s), x => p[x]) : mira(s, i)[0][0]; }
  const M = mira(s, i), C = Array(s.n).fill(0); for (const [, b] of s.voti) C[b]++; return max(M.map(x => x[0]), x => M.find(m => m[0] === x)[1] + C[x] * (s.r[i] === 'lupo' && s.r[x] !== 'lupo' ? .06 : .02) * (1 + P(s, i).gregge) + (detto(s, i, 'acc', x) ? .07 : 0));
}
export function giravolte(s) { for (const [a, b] of s.voti) if (s.vivi[a]) { const A = s.L.filter(f => f.g === s.gi && f.t === 'acc' && f.a === a).map(f => f.b); if (A.length && !A.includes(b)) fatto(s, 'gir', a, b, { d: A.at(-1) }); } }
export const ballotta = (s, i) => { const M = mira(s, i, s.ind); return M[0][0]; };
// l'arringa: chi rischia tira fuori quello che ha
export function arringa(s, i) { const u = uscita(s, i, 1); const k = s.ind.find(x => x !== i); if (u) { const b = u.V.find(f => f.l && f.t === 'vis' && s.vivi[f.b]); return { a: i, t: 'dichiara', ...u, b: b ? b.b : -1, ult: 1 }; } if (!nemico(s, i) && (sospetti(s, i)[k] < 1.2 / s.n || s.L.some(f => f.a === i && f.b === k && (f.t === 'dif' || f.t === 'vis' && !f.l)))) return { a: i, t: 'nega', b: -1, f: null, ult: 1 }; const m = motivi(s, nemico(s, i) ? -1 : i, k, 1)[0]; return { a: i, t: 'nega', b: k, f: m ? m[0] : null, ult: 1 }; }
