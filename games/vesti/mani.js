// Le mani: tutte le posizioni suonabili di un accordo con la melodia in cima, quanta fatica costa passare dall'una all'altra, e il giro meno faticoso in assoluto. File puro.
import { CORDE, TIPI, dita, suoni, esame, vuoto } from '../incima/accordi.js';
const { max, min, abs, floor } = Math, NERI = [1, 3, 6, 8, 10];
export { CORDE, TIPI, dita, suoni };
// quante voci si usano: 3 = tre corde vicine (o tre tasti con la destra), 4 = con il basso, 5 = piena
export const STILI = { 3: { min: 3, max: 3, corde: [3, 4, 5], tetto: 15 }, 4: { min: 4, max: 4, corde: [0, 1, 2, 3, 4, 5], tetto: 15 }, 5: { min: 4, max: 5, corde: [0, 1, 2, 3, 4, 5], tetto: 15 }, 6: { min: 3, max: 6, corde: [0, 1, 2, 3, 4, 5], tetto: 15 } };
const dentro = (a, m) => TIPI[a.q].includes(((m - a.r) % 12 + 12) % 12);
// che cosa non va in una posizione. mel = nota della melodia, v = quante voci si vogliono
export function difetti(a, p, mel, v = 4) {
  const M = suoni(p), e = esame(a, M, mel), D = [], I = TIPI[a.q], te = I.find(i => i === 3 || i === 4), col = e.manca.filter(i => i && i !== 7 && i !== te), forti = col.filter(i => i > 2 || !te), ha = i => i == null || !e.manca.includes(i), d = (k, g, x) => D.push({ k, g, x });
  if (mel != null && !e.haMel) d('senza', 1); else if (!e.cima) d('coperta', 1); if (e.fuori.length) d('fuori', 1, e.fuori[0]);
  if (!ha(te)) d('vuota', 1, te); if (col.length) d('incolore', v > 3 && forti.length ? 1 : .5, col); /* settima, sesta, quarta del sospeso, quinta alterata: senza, è un altro accordo; la nona pesa meno */ if (v === 3 && a.q !== '' && a.q !== 'm' ? false : v === 3 && e.manca.includes(0)) d('fondamentale', .4);
  if (v > 3) { if (!e.basso) d('basso', (a.bs == null || a.bs === a.r) && (M[0] % 12 === (a.r + 7) % 12 || M[0] % 12 === (a.r + te) % 12) ? .4 : .7, ((M[0] - a.r) % 12 + 12) % 12); let f = 0; for (let i = 1; i < M.length; i++) { const w = M[i] - M[i - 1]; if (w < 5 && M[i] < 52 || w < 3 && M[i] < 58) f++; } if (f) d('fango', 1); const bu = vuoto(M); if (bu.w > (p.f ? 17 : 19)) d('buco', .5, bu.dove); if (M[0] > 55 && M.length > 3) d('leggera', .4); }
  return D;
}
export const buona = (a, p, mel, v) => difetti(a, p, mel, v).reduce((s, d) => max(s, d.g), 0);
// ---- chitarra: tutte le forme con quelle corde e quel numero di voci
function forme(a, mel, S) {
  const R = [], F = [-1, -1, -1, -1, -1, -1]; for (const s of [...S.corde].reverse()) { const x = mel - CORDE[s]; if (x < 0 || x > S.tetto) continue; F.fill(-1); F[s] = x; const giu = (i, n, lo, hi, su) => { if (n > S.max) return; if (i < 0 || !S.corde.includes(i)) { if (n < S.min) return; const d = dita(F); if (d) R.push({ f: [...F], d: d.d, barre: d.barre, lo: d.lo, hi: d.hi, c: d.costo }); return; } F[i] = -1; giu(i - 1, n, lo, hi, su); if (n < S.max) for (let t = 0; t <= S.tetto; t++) { const m = CORDE[i] + t; if (m >= su) break; if (!dentro(a, m)) continue; const l = t ? min(lo, t) : lo, h = t ? max(hi, t) : hi; if (h && h - l > (l >= 7 ? 4 : 3)) continue; F[i] = t; giu(i - 1, n + 1, l, h, m); F[i] = -1; } }; giu(s - 1, 1, x || 99, x, mel); } return R;
}
// ---- tastiera: d = destra (con la melodia in cima), s = sinistra
function formeT(a, mel, S) {
  const R = [], so = [], nd = S.max === 3 ? [3, 3] : [2, 4]; for (let m = mel - 1; m >= mel - (S.max === 3 ? 12 : 13); m--) if (dentro(a, m)) so.push(m); const D = [], giu = (i, L) => { if (L.length >= nd[0]) D.push([...L]); if (L.length === nd[1]) return; for (let j = i; j < so.length; j++) giu(j + 1, [so[j], ...L]); }; giu(0, [mel]);
  if (S.max === 3) return D.map(d => ({ s: [], d, c: 2 + max(0, mel - d[0] - 9) })); const Z = [], bs = a.bs ?? a.r, lim = min(...D.map(d => d[0])); for (let b = 36 + (bs - 36 % 12 + 12) % 12; b <= 57; b += 12) { if (b < 38) continue; Z.push([b]); for (const i of [3, 4, 6, 7, 9, 10, 11, 12, 15, 16]) if (dentro(a, b + i) && (i > 5 || b > 47)) { Z.push([b, b + i]); if (S.max > 4) for (const j of [9, 10, 11, 12, 15, 16]) if (j > i && dentro(a, b + j)) Z.push([b, b + i, b + j]); } } void lim;
  for (const d of D) for (const s of Z) { const n = d.length + s.length; if (n < S.min || n > S.max || s.at(-1) >= d[0]) continue; const sp = d.at(-1) - d[0], ss = s.at(-1) - s[0]; if (sp > 12 || ss > 16) continue; R.push({ s, d, c: n * .5 + max(0, sp - 8) * .5 + max(0, ss - 12) * .7 + (d[0] - s.at(-1) > 16 ? .8 : 0) }); } return R;
}
const CAS = new Map();
export function tutte(str, a, mel, v = 4) { const k = [str, a.r, a.q, a.bs ?? '', mel, v].join(); let R = CAS.get(k); if (!R) { if (CAS.size > 900) CAS.clear(); R = (str === 'chitarra' ? forme : formeT)(a, mel, STILI[v]); CAS.set(k, R); } return R; }
// le posizioni che suonano bene; se non ce n'è nessuna senza difetti si prendono quelle con il difetto più leggero
export function sane(str, a, mel, v = 4) { const L = tutte(str, a, mel, v).map(p => [p, difetti(a, p, mel, v).reduce((s, d) => max(s, d.g), 0)]); if (!L.length) return []; const m = min(...L.map(x => x[1])); return L.filter(x => x[1] <= max(m, .4)).map(x => x[0]); }
// ---- la fatica
export const bianco = m => floor(m / 12) * 7 + [0, .5, 1, 1.5, 2, 3, 3.5, 4, 4.5, 5, 5.5, 6][m % 12];
const presa = p => p.f ? (p.barre ? 1 : 0) + (p.hi - p.lo > 3 ? 1 : 0) : (p.d.at(-1) - p.d[0] > 10 ? 1 : 0) + (p.s.length && p.s.at(-1) - p.s[0] > 12 ? 1 : 0);
export const completa = p => { if (p.f && p.lo == null) { const d = dita(p.f) || {}; p.lo = d.lo || 0; p.hi = d.hi || 0; p.d ||= d.d; if (p.barre === undefined) p.barre = d.barre || null; } return p; };
// da p a q: { dita: dita che cambiano posto, mano: di quanto si sposta la mano, presa: 1 se è larga o con il barré, tot }
export function mossa(p, q) {
  completa(q); if (p) completa(p); let d = 0, h = 0; const pr = presa(q);
  if (q.f) { if (p) { const ba = q.barre, gia = ba && p.barre && p.barre[0] === ba[0] && p.barre[1] <= ba[1]; if (ba && !gia) d++; for (let i = 0; i < 6; i++) { const t = q.f[i]; if (t <= 0 || ba && t === ba[0] && i >= ba[1] && i <= ba[2]) continue; if (p.f[i] !== t) d++; } if (p.lo && q.lo) h = abs(q.lo - p.lo); } }
  else if (p) { for (const m of q.d) if (!p.d.includes(m)) d++; for (const m of q.s) if (!p.s.includes(m)) d++; h = Math.round(abs(bianco(q.d[0]) - bianco(p.d[0]))); if (q.s.length && p.s.length) h += Math.round(abs(bianco(q.s[0]) - bianco(p.s[0]))); }
  return { dita: d, mano: h, presa: pr, tot: d + h + pr };
}
export const fatica = L => L.reduce((s, p, i) => p ? s + mossa(L[i - 1] || null, p).tot : s, 0);
// il giro meno faticoso fra tutte le combinazioni: si guarda ogni passaggio, non si tira a indovinare. peso(p, i) = altro da contare
export function ottimo(C, peso) {
  let S = C[0].map((p, j) => [mossa(null, p).tot + (peso ? peso(p, 0) : 0), [j]]); for (let i = 1; i < C.length; i++) S = C[i].map((q, j) => { let b = Infinity, w = 0; for (let k = 0; k < S.length; k++) { if (S[k][0] >= b) continue; const c = S[k][0] + mossa(C[i - 1][k], q).tot; if (c < b) { b = c; w = k; } } return [b + (peso ? peso(q, i) : 0), [...S[w][1], j]]; }); const m = S.reduce((a, b) => b[0] < a[0] ? b : a); return { tot: m[0], L: m[1].map((j, i) => C[i][j]), I: m[1] };
}
// chi guarda solo il passo seguente: serve a capire se un rompicapo è vero
export function goloso(C) { let p = null, t = 0; const I = []; for (const L of C) { let b = 0, c = Infinity; L.forEach((q, j) => { const m = mossa(p, q).tot; if (m < c) { c = m; b = j; } }); t += c; p = L[b]; I.push(b); } return { tot: t, I }; }
// le note di passaggio della melodia si raggiungono senza staccare la mano?
export function raggiunge(p, m) { if (!p.f) return m >= p.d[0] && m - p.d[0] <= 14; completa(p); return CORDE.some((c, i) => { const t = m - c; return t === 0 && i > 1 || t > 0 && i >= 2 && (!p.lo || t >= p.lo - 1 && t <= max(p.hi, p.lo + 3) + 1); }); }
// una veste che suona bene e si muove poco, per tutta la frase. S: [{ a, mel, passa: [note] }]
export function vestiSola(str, S, v = 4) { const C = S.map(({ a, mel, passa = [] }) => { let L = sane(str, a, mel, v); if (!L.length) L = sane(str, a, mel, 6); const buo = L.filter(p => passa.every(m => raggiunge(p, m))); if (buo.length > 3) L = buo; return L.sort((x, y) => x.c - y.c).slice(0, 90); }); if (C.some(L => !L.length)) return null; return ottimo(C, (p, i) => difetti(S[i].a, p, S[i].mel, v).reduce((s, d) => s + d.g * 2, 0) + p.c * .5).L; }
export const uguali = (p, q) => !!p && !!q && (p.f ? p.f.join() === q.f?.join() : p.s.join() + '|' + p.d.join() === (q.s || []).join() + '|' + (q.d || []).join());
export const magra = p => p.f ? { f: p.f, d: p.d, barre: p.barre || null } : { s: p.s, d: p.d };
void NERI;
