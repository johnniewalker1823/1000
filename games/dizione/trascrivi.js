// Che cosa si è sentito, suono per suono. Le due letture di ogni punto si confrontano alla pari: qui non si guarda mai qual è quella giusta. Niente pagina: si prova con node.
import { fonemi, misure, confronto, dentro, pezzi, vocali, SR } from './orecchio.js';
import { ritaglia, ascoltaParola, giudice, giudice2, sembra, accento, soglie, suoniDi } from './esame.js';
import { GIU, NUOVI } from './pesi.js';
// famiglie: quali suoni bastano a dire che lì c'è una delle due letture
const FAM = { E: 'e', O: 'o', z: 's', D: 'T' }, VIC = { e: 'ea', o: 'ou', s: 'sST', z: 'Ts', c: 'CST', g: 'GSC', gl: 'Lli', sc: 'Ss', gn: 'Nni', sk: 'sS', sz: 'sT' };
const { max } = Math, V = 'aeEioOu', vo = f => f && V.includes(f.p[0]), SON = { p: 'b', t: 'd', k: 'g', C: 'G' }, SOR = { b: 'p', d: 't', g: 'k', G: 'C' };
// il segno di ogni suono. Le lettere semplici restano quelle di sempre
export const SEGNO = { a: 'a', e: 'e', E: 'e', i: 'i', o: 'o', O: 'o', u: 'u', s: 's', z: 'ṡ', T: 'z', D: 'ż', C: 'č', G: 'ǧ', S: 'š', Z: 'ž', N: 'ñ', L: 'ʎ' };
const sg = p => SEGNO[p] || p, DOPPI = 'ptkbdgmnlrsfvCG', tonica = { a: 'à', e: 'é', E: 'è', i: 'ì', o: 'ó', O: 'ò', u: 'ù' };
const dop = (s, g) => g ? s + s : s;
// parole che fanno raddoppiare la consonante dopo (elenchi di it.wikipedia «Raddoppiamento fonosintattico», come nelle prove del rafforzamento)
export const RADDOPPIA = new Set('a da tra fra su è fu ho ha va fa so sto può che chi tu e o ma né se più già giù qui là tre blu tè come dove qualche sopra'.split(' '));
export const provoca = w => RADDOPPIA.has(w) || /.[àèéìòóù]$/.test(w);
// i suoni attesi, con il raddoppio fra parole. w = parole scritte
export function attesi(m, w) { const F = fonemi(m), W = w.split(' '); let n = 0; F.forEach((f, k) => { if (!f.sp) return; n++; const d = F[k + 1]; if (vo(F[k - 1]) && provoca(W[n - 1]) && DOPPI.includes(f.p) && !(f.p === 's' && d && !vo(d))) { f.g = 1; f.raf = 1; } }); return F; }
// la riga «Corretto»: un segno per suono; due segni se i dizionari ammettono tutti e due i modi
export const corretto = F => F.map(f => f.p.split('|').map(p => dop(f.a ? tonica[p] : sg(p), f.g && DOPPI.includes(f.p[0]))));
// x = campioni a 16.000 al secondo → { stato, C: [{ k, sy, st: si | forse | no, due, t, p, a, b }], acc: { k, p }, coda } ; st no = non sentito, forse = si sa solo fra quali due
export function trascrivi(x, m, w) {
  const R = ritaglia(x); if (R.muto) return { stato: 'muto' }; if (R.dur > 4.5) return { stato: 'lunga' }; const A = ascoltaParola(R.y, m); if (!A || A.it < GIU.intesa) return { stato: 'parola', it: A?.it, snr: R.snr }; if (R.snr < 14) return { stato: 'rumore', snr: R.snr };
  const { q, P, S, al } = A, F = attesi(m, w).map((f, k) => ({ ...f, p: A.F[k].p, due: f.p.includes('|') })), I = pezzi(S, al, q.T), s0 = R.da / SR, N = F.length, C = F.map((f, k) => ({ k, a: I[k] ? s0 + I[k][0] * .01 + .008 : 0, b: I[k] ? s0 + I[k][1] * .01 + .016 : 0, T: [] })), F0 = A.F;
  const vecchio = (t, k) => { const r = misure(q, P, F0, k, t); if (!r) return null; const p = giudice(t, r, F0, k), [lo, hi] = soglie(t, F0, k); return fatto(k, t, p, lo, hi, r); }, nuovo = (t, k, n, A1, B1) => { const r = confronto(q, P, F0, k, n, A1, B1); if (!r) return null; return fatto(k, t, giudice2(t, r), NUOVI[t].lo, NUOVI[t].hi, r); };
  const fatto = (k, t, p, lo, hi, r) => { const o = { t, p, y: p >= hi ? 1 : p <= lo ? 0 : null, D: r.D * 10, vm: r.vm, bu: r.bu, tot: r.tot * 10 }; C[k]?.T.push(o); return o; };
  // una pausa fra le parole: lì il raddoppio non si può sentire
  const pausa = k => F[k].sp && I[k - 1] && I[k] && I[k][0] - I[k - 1][1] > 8;
  const L = vocali(q, P, F0, S, al, I), pa = L.length > 1 ? accento(L) : L.length ? [1] : [], ia = pa.indexOf(max(...pa)), frase = F.some(f => f.sp), acc = frase || !L.length ? null : { k: pa[ia] >= NUOVI.acc.hi ? L[ia].k : null, p: pa[ia], una: L.length === 1 };
  F.forEach((f, k) => { const c = C[k], a = F[k - 1], b = F[k + 1], d = F[k + 2], p = f.p, tra = vo(a) && !a.semi && vo(b), y = t => t && t.y; if (c.fisso) return;
    if (!I[k]) { c.st = 'no'; return; }
    // che suono sembra, da solo: se è quello si scrive, se no resta il punto di domanda
    const G = sembra(dentro(q, P, I[k][0], I[k][1])), top = Object.keys(G).reduce((x, y) => G[x] > G[y] ? x : y), fam = FAM[p] || p, pp = G[fam] || 0; c.pre = pp; c.top = top; c.pt = G[top]; const ce = top === fam && pp >= NUOVI.cls.t; c.sy = sg(p); c.st = ce ? 'si' : 'no'; c.t = 'pre'; c.p = pp;
    const mette = (t, zero, uno) => { if (!t || [...(VIC[t.t] || fam)].reduce((s, x) => s + (G[x] || 0), 0) + ('nas' === t.t ? (G[SON[p]] || 0) + (G[SOR[p]] || 0) : 0) < .25) { c.st = 'no'; return; } c.sy = t.y === null ? null : t.y ? uno : zero; c.due = [zero, uno]; c.st = t.y === null ? 'forse' : 'si'; c.t = t.t; c.p = max(t.p, 1 - t.p); };
    const doppia = () => { if (c.st === 'no' || !DOPPI.includes(p) || !vo(a) || !b) return; const s = c.sy; if (!tra || f.semi || b.semi || pausa(k)) { if (!f.semi && (tra || 'rl'.includes(b.p) && !'rl'.includes(p))) c.dop = null; return; } if (p === 'f') { c.dop = null; c.due2 = [s, s + s]; return; } const t = vecchio('d', k); if (!t) return; if (t.y === null) { c.dop = null; c.due2 = [s, s && s + s]; } else { c.dop = t.y; } c.pd = max(t.p, 1 - t.p); };
    if ('eEoO'.includes(p)) { const mia = acc ? acc.k === k : f.a; if (mia) mette(vecchio('eE'.includes(p) ? 'e' : 'o', k), 'eE'.includes(p) ? 'é' : 'ó', 'eE'.includes(p) ? 'è' : 'ò'); if (mia && c.st === 'si') { c.st = 'forse'; c.sy = null; } return; } // aperta o chiusa dentro una parola: l'orecchio sbaglia troppo, resta il dubbio
    if ('aiu'.includes(p)) { if (c.st === 'si' && acc?.k === k) c.sy = tonica[p]; return; }
    if (p === 'S' && tra) return mette(nuovo('sc', k, 1, ['s'], ['S']), 'š', 'ss'); if (p === 'N' && tra) return mette(nuovo('gn', k, 1, ['n', 'i'], ['N']), 'ñ', 'ni'); if (p === 'L' && tra) return mette(vecchio('gl', k), 'ʎ', 'li');
    if (p === 's' || p === 'z') { if (!f.g && a && 'nlr'.includes(a.p) && !a.g && vo(b)) { const t = nuovo('sz', k, 1, ['T'], ['s']); if (t?.y) return mette(t, 's', 'z'); } if (!f.g && b && 'ptkf'.includes(b.p)) { const t = nuovo('sk', k, 1, ['S'], ['s']); if (t && t.y !== 0) return mette(t, 's', 'š'); } if (b) mette(vecchio('s', k), 's', 'ṡ'); if (f.g && p === 's' && c.sy === 's') doppia(); return; }
    if (p === 'T' || p === 'D') return mette(vecchio('z', k), 'z', 'ż');
    if ((p === 'C' || p === 'G') && tra) { mette(vecchio(p === 'C' ? 'c' : 'g', k), sg(p), p === 'C' ? 'š' : 'ž'); if (c.sy === sg(p)) doppia(); return; }
    if (p === 'n' && !f.g && vo(a) && b?.p === 'd' && !b.sp && vo(d)) { const t = nuovo('nd', k, 2, ['n'], ['n', 'd']); if (t) { const e = C[k + 1]; c.sy = 'n'; c.st = 'si'; c.t = 'nd'; c.p = max(t.p, 1 - t.p); Object.assign(e, { fisso: 1, sy: t.y === null ? null : t.y ? 'n' : 'd', due: ['d', 'n'], st: t.y === null ? 'forse' : 'si', t: 'nd', p: c.p }); } return; }
    if (a && (a.p === 'n' || a.p === 'm') && !a.g && !f.g && !f.sp && (SON[p] || SOR[p]) && b && (vo(b) || b.p === 'r')) { const so = SOR[p] || p, sv = SON[p] || p; return mette(nuovo('nas', k, 1, [sv], [so]), sg(so), sg(sv)); }
    doppia(); });
  for (const c of C) if (c.dop === 1 && c.st === 'si') c.sy += c.sy;
  // l'ultima vocale: c'è o non c'è; dopo una consonante finale: se ne sente una in più
  let coda = null; { const Z = F[N - 1], Y = F[N - 2], piena = r => { let t = null; for (const v of 'aeio') { const z = confronto(q, P, F0.slice(0, r), r - 1, 1, [F0[r - 1].p, v], [F0[r - 1].p]); if (z && (!t || z.llr > t.llr)) t = z; } return t; }; if (vo(Z) && !Z.a && !Z.semi && Y && 'nlrmst'.includes(Y.p) && vo(F[N - 3])) { const r = piena(N - 1); if (r) { const p = giudice2('fin', r), c = C[N - 1]; c.fin = p; if (p <= NUOVI.fin.lo) Object.assign(c, { sy: '–', st: 'si', t: 'fin', p: 1 - p }); } } else if ('nlrmst'.includes(Z.p) && vo(Y)) { const r = piena(N); if (r) { const p = giudice2('fin', r); coda = { y: p >= NUOVI.fin.hi ? 1 : p <= NUOVI.fin.lo ? 0 : null, p }; } } }
  return { stato: 'ok', it: A.it, snr: R.snr, C, acc, coda, F, frase };
}
