// Schemi della recitazione, tessere fra cui scegliere, errori degli allievi. Senza disegno, così si prova con node.
import * as S from './sandhi.js';
import { VERSI } from './versi.js';
import { rng } from '../../js/util.js';
export { VERSI, S };
const ME = new Map();
export function verso(i) { if (!ME.has(i)) ME.set(i, VERSI[i].p.map(h => h.split(' ').map(S.leggi))); return ME.get(i); }
export const SCHEMI = { pada: ['Parole staccate', '1 · 2 · 3'], krama: ['Passo a passo', '1 2 · 2 3 · 3 4'], jata: ['La treccia', '1 2 2 1 1 2'], ghana: ['La campana', '1 2 2 1 1 2 3 3 2 1 1 2 3'] };
// le file di posizioni da recitare, su n parole
export function unita(sc, n) {
  const O = []; if (sc === 'tutta') return [Array.from({ length: n }, (_, i) => i)]; if (sc === 'pada') return [Array.from({ length: n }, (_, i) => i)];
  for (let i = 0; i + 1 < n; i++) { const a = i, b = i + 1, c = i + 2; if (sc === 'krama') O.push([a, b]); else if (sc === 'jata' || c >= n) O.push([a, b, b, a, a, b]); else O.push([a, b, b, a, a, b, c, c, b, a, a, b, c]); }
  return O;
}
// una frase recitata: suoni, toni e pezzi. Dove due vocali si fondono, le due parole fanno un pezzo solo
export function frase(W, sc, u) {
  if (sc === 'pada') { let P = [], C = []; for (const [k, i] of u.entries()) { const p = W[i].map(x => ({ ...x, w: k })), T = new Map(S.toni(p).map(x => [x.i, x.t])); C.push({ k: [k], w: [i], P: p, T, da: 0, a: p.length - 1 }); } return { sc, u, C, sola: 1 }; }
  const P = S.catena(u.map(i => W[i])), T = new Map(S.toni(P).map(x => [x.i, x.t])), C = [];
  for (let k = 0; k < u.length; k++) { const I = P.map((x, i) => x.w === k ? i : -1).filter(i => i >= 0), l = C[C.length - 1]; if (l && P[l.a].fus) { l.k.push(k); l.w.push(u[k]); if (I.length) l.a = I[I.length - 1]; } else C.push({ k: [k], w: [u[k]], P, T, da: I[0], a: I[I.length - 1] }); }
  return { sc, u, P, T, C };
}
const sotto = (T, da) => new Map([...T].map(([i, t]) => [i - da, t]));
const taglia = c => c.P.slice(c.da, c.a + 1);
export const dv = c => S.sillabe(taglia(c), sotto(c.T, c.da)).map(x => x.t).join('');
export const la = c => { const p = taglia(c).map(x => ({ ...x, w: 0 })); return S.latino(p); };
// quello che si è recitato fin qui: i primi n pezzi
export function finora(F, n) { if (!n) return ['', '']; if (F.sola) return [F.C.slice(0, n).map(dv).join(' | '), F.C.slice(0, n).map(la).join(' | ')]; const e = F.C[n - 1].a, p = F.P.slice(0, e + 1); return [S.sillabe(p, F.T).map(x => (x.sp ? ' ' : '') + x.t).join(''), S.latino(p)]; }
/* ---------- le tessere sbagliate ---------- */
const CAMB = [['a', 'ā'], ['i', 'ī'], ['u', 'ū'], ['t', 'th'], ['d', 'dh'], ['p', 'ph'], ['b', 'bh'], ['g', 'gh'], ['k', 'kh'], ['ś', 'ṣ'], ['ṣ', 's'], ['n', 'ṇ'], ['v', 'b'], ['c', 'ch'], ['ṭ', 't']];
// cambia un suono della parola: quello che succede quando si sente male
export function storpia(p, r) { const O = []; p.forEach((x, i) => { for (const [a, b] of CAMB) { if (x.s === a && (S.vocale(x) || i && S.vocale(p[i + 1]))) O.push([i, b]); if (x.s === b && (S.vocale(x) || S.vocale(p[i + 1]))) O.push([i, a]); } }); if (!O.length) return null; const [i, s] = r.pick(O); return { p: p.map((x, j) => j === i ? { ...x, s } : x), i, da: p[i].s, a: s }; }
// sposta l'accento sulla sillaba accanto
export function sposta(p, r) { const V = p.map((x, i) => S.vocale(x) ? i : -1).filter(i => i >= 0), k = V.findIndex(i => p[i].a); if (V.length < 2) return null; const n = k < 0 ? r.int(0, V.length - 1) : k === 0 ? 1 : k === V.length - 1 || r() < .5 ? k - 1 : k + 1; return p.map((x, j) => j === V[n] ? { ...x, a: 1 } : { ...x, a: 0 }); }
const conPezzo = (c, q) => { const P = [...c.P.slice(0, c.da), ...q.map(x => ({ ...x, w: 0 })), ...c.P.slice(c.a + 1)], T = new Map(S.toni(P).map(x => [x.i, x.t])); return { ...c, P, T, a: c.da + q.length - 1 }; };
const solo = p => ({ P: p, T: new Map(S.toni(p).map(x => [x.i, x.t])), da: 0, a: p.length - 1 });
const nota = p => S.latino(p.map(x => ({ ...x, w: 0 })));
// tre tessere per il pezzo n della frase: quella giusta, una parola fuori posto e una forma sbagliata. Ogni tessera sbagliata porta il suo perché
export function tessere(W, F, n, r) {
  const c = F.C[n], g = { ok: 1, dv: dv(c), la: la(c) }, O = [g], ha = q => !q || O.some(x => x.dv === q.dv), met = q => { if (!ha(q)) { O.push(q); return 1; } };
  const att = nota(W[c.w[0]]), prec = n ? F.C[n - 1] : null, per = c.k.map(k => F.u[k]);
  const vicine = r.shuffle([...new Set([...F.C.map((x, i) => i).filter(i => !F.C[i].w.some(w => per.includes(w)))])]).map(i => ({ dv: dv(F.C[i]), la: la(F.C[i]), t: 'parola', perche: `Qui viene «${nota(W[per[0]])}».` }));
  const altre = r.shuffle(W.map((_, i) => i).filter(i => !per.includes(i))).map(i => ({ dv: dv(solo(W[i])), la: nota(W[i]), t: 'parola', perche: `Qui viene «${nota(W[per[0]])}».` }));
  for (const q of [...vicine, ...altre]) if (met(q)) break;
  const giunti = () => { const q = solo(W[per[0]]), z = { dv: dv(q), la: la(q), t: 'giunto' }; const i = c.k[0], A = F.u[i - 1], B = F.u[c.k.at(-1) + 1], l = per.at(-1); const cop = c.w.length > 1 ? [per[0], per[1]] : B !== undefined && nota(S.unisci(W[l], W[B]).filter(x => x.w === 0)) !== nota(W[l]) ? [l, B] : A !== undefined ? [A, per[0]] : null; if (F.sola) return null; if (nota(taglia(c)) === nota(W[per[0]])) { if (F.sc === 'krama') return null; z.perche = `Stessi suoni, ma i toni dipendono da chi sta accanto: qui è «${g.dv}».`; return z; } if (!cop) return null; z.perche = `${nota(W[cop[0]])} + ${nota(W[cop[1]])} si dicono insieme: «${S.latino(S.unisci(W[cop[0]], W[cop[1]]))}».`; return z; };
  const tono = () => { const q = sposta(taglia(c), r); if (!q) return null; const z = conPezzo(c, q); return { dv: dv(z), la: la(z), t: 'tono', perche: `L’accento sta qui: «${la(c)}».` }; };
  const suono = () => { const q = storpia(taglia(c), r); if (!q) return null; const z = conPezzo(c, q.p); return { dv: dv(z), la: la(z), t: 'suono', perche: `Si dice «${q.da}», non «${q.a}»: «${la(c)}».` }; };
  const ord = F.sc === 'pada' ? [suono, tono] : F.sc === 'krama' ? [giunti, suono, tono] : r() < .55 ? [giunti, tono, suono] : [tono, giunti, suono]; for (const f of ord) { if (O.length >= 3) break; for (let k = 0; k < 4 && O.length < 3; k++) if (met(f())) break; }
  for (const q of altre) if (O.length < 3) met(q); return r.shuffle(O);
}
/* ---------- gli allievi ---------- */
// una recitazione con al più un errore: pezzi da mostrare, dove sta l'errore e perché
export function allievo(W, sc, u, r, sbaglia) {
  const F = frase(W, sc, u), suoni = c => taglia(c).map((x, i) => [x.s, c.T.get(c.da + i) || '']), L = F.C.map(c => ({ dv: dv(c), la: la(c), w: c.w, k: c.k, q: suoni(c) })); if (!sbaglia) return { L, no: -1 };
  for (let k = 0; k < 40; k++) { const n = r.int(0, F.C.length - 1), c = F.C[n], t = r.pick(sc === 'krama' ? ['suono', 'suono', 'tono'] : ['suono', 'tono', 'parola']); let z = null, perche = '';
    if (t === 'parola') { const q = r.pick(F.C.filter(x => !x.w.includes(c.w[0]) && x.w.length === 1)); if (!q || c.w.length > 1) continue; z = { dv: dv(q), la: la(q), q: suoni(q) }; perche = `Qui veniva «${la(c)}»: ha cambiato l’ordine.`; }
    else { const s = taglia(c), q = t === 'suono' ? storpia(s, r) : null, p = t === 'suono' ? q?.p : sposta(s, r); if (!p) continue; const x = conPezzo(c, p); z = { dv: dv(x), la: la(x), q: suoni(x) }; perche = t === 'suono' ? `Ha detto «${q.a}» al posto di «${q.da}». Giusto: «${la(c)}».` : `Ha messo l’accento nel posto sbagliato. Giusto: «${la(c)}».`; }
    if (!z || z.dv === L[n].dv) continue; L[n] = { ...L[n], ...z }; return { L, no: n, perche, w: c.w[0] }; }
  return { L, no: -1 };
}
// Le recitazioni sbagliate e le parole rovinate sono sempre le stesse per ogni strofa, così la voce le ha già registrate
export function sbagliate(v, sc) { const O = []; verso(v).forEach((W, h) => { const U = unita(sc, W.length), r = rng(v * 97 + h * 13 + (sc === 'jata' ? 7 : 1)), visti = new Set(); for (let k = 0; k < 40 && visti.size < 3; k++) { const u = r.pick(U), a = allievo(W, sc, u, r, 1), c = a.L.map(x => x.dv).join(); if (a.no < 0 || visti.has(c)) continue; visti.add(c); O.push({ ...a, h, u, e: O.length }); } }); return O; }
export const guasta = (v, h, k) => storpia(verso(v)[h][k], rng(v * 191 + h * 31 + k * 7 + 3));
/* ---------- il programma di una partita ---------- */
export const GRADI = [['pada', 'krama'], ['krama', 'jata'], ['ghana']];
export function programma(i, g, r) {
  const W = verso(i), F = [], taglio = (h, m) => { const n = W[h].length; if (n <= m) return [0, n]; const d = r.int(0, n - m); return [d, d + m]; };
  for (const sc of GRADI[g]) W.forEach((p, h) => { const M = { pada: 99, krama: 99, jata: 6, ghana: 5 }[sc], [a, b] = taglio(h, M); if (b - a > 1) F.push({ t: 'recita', sc, h, da: a, a: b }); });
  const sc = GRADI[g].at(-1); F.push({ t: 'toni' }, { t: 'allievi', sc: sc === 'ghana' ? 'jata' : sc }, { t: 'catena' }); return F;
}
