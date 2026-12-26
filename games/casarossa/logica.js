// Quesiti logici: generatore, risolutore che ragiona come una persona, e spiegazioni a parole. Nessun disegno: si prova con node.
// Un quesito: { n, C: [categorie], I: [indizi], S: soluzione }. La categoria 0 sono le persone. Ogni voce ha un numero: categoria * n + posto.
// S[i][c] = posto, nella categoria c, che spetta alla persona i.
import { TEMI, NOMI } from './temi.js';
const NUM = ['', '', 'due', 'tre', 'quattro', 'cinque'], Mai = s => s[0].toUpperCase() + s.slice(1);
export const pari = (a, b) => a < b ? [a, b] : [b, a];
// ---- parole
export const voce = (Q, x) => Q.C[x / Q.n | 0].voci[x % Q.n];
export const chi = (Q, x) => { const c = x / Q.n | 0; return c ? `chi ${Q.C[c].v} ${voce(Q, x)[0]}` : voce(Q, x)[0]; };
const fa = (Q, x, no) => { const c = x / Q.n | 0; return c ? `${no ? 'non ' : ''}${Q.C[c].v} ${voce(Q, x)[0]}` : `${no ? 'non ' : ''}è ${voce(Q, x)[0]}`; };
// «Marta abita nella casa rossa»; con le persone sempre come soggetto
export const frase = (Q, a, b, no) => { if (b < Q.n) [a, b] = [b, a]; return `${chi(Q, a)} ${fa(Q, b, no)}`; };
export const lustra = s => Mai(s.replace(/\b(d?)a (?=A)/g, (m, d) => d ? m : 'ad ').replace(/\s+/g, ' ').trim());
const ctx = (r, L) => L[r() * L.length | 0];
// ogni specie d'indizio ha più modi di dirsi
export function parla(Q, k, r = Math.random) {
  const n = Q.n, P = x => x < n, c = x => x / n | 0, inf = x => Q.C[c(x)].inf, ob = x => voce(Q, x)[0], [a, b, d, e] = k.v; let t;
  if (k.t === 'si') { const [x, y] = P(b) ? [b, a] : [a, b]; t = P(x) ? ctx(r, [`${ob(x)} ${fa(Q, y)}`, `${ob(x)} ${fa(Q, y)}`, `è ${ob(x)} ${inf(y)} ${ob(y)}`]) : ctx(r, [`${chi(Q, x)} ${fa(Q, y)}`, `la persona che ${fa(Q, x)} ${fa(Q, y)}`, `${chi(Q, y)} ${fa(Q, x)}`]); }
  if (k.t === 'no') { const [x, y] = P(b) ? [b, a] : [a, b]; t = P(x) ? ctx(r, [`${ob(x)} ${fa(Q, y, 1)}`, `${ob(x)} ${fa(Q, y, 1)}`, `non è ${ob(x)} ${inf(y)} ${ob(y)}`]) : ctx(r, [`${chi(Q, x)} ${fa(Q, y, 1)}`, `${chi(Q, x)} ${fa(Q, y, 1)}`, `${chi(Q, y)} e ${chi(Q, x)} sono due persone diverse`]); }
  if (k.t === 'nene') t = c(b) === c(d) && !P(b) ? `${chi(Q, a)} non ${Q.C[c(b)].v} né ${ob(b)} né ${ob(d)}` : `né ${chi(Q, b)} né ${chi(Q, d)} ${fa(Q, a)}`;
  if (k.t === 'uno') t = P(b) ? ctx(r, [`${inf(a)} ${ob(a)} è ${ob(b)} oppure ${ob(d)}`, `${chi(Q, a)} si chiama ${ob(b)} oppure ${ob(d)}`]) : `${chi(Q, a)} ${fa(Q, b)} oppure ${ob(d)}`;
  if (k.t === 'tre') t = `${chi(Q, a)}, ${chi(Q, b)} e ${chi(Q, d)} sono tre persone diverse`;
  if (k.t === 'coppia') t = `${chi(Q, a)} e ${chi(Q, b)}: una delle due persone ${fa(Q, d)}, l’altra ${fa(Q, e)}`;
  const O = Q.C[k.o]?.ord, m = s => s.replace('{b}', '');
  if (k.t === 'prima') t = r() < .5 ? `${chi(Q, a)} ${O.meno.replace('{b}', chi(Q, b))}` : `${chi(Q, b)} ${O.piu.replace('{b}', chi(Q, a))}`;
  if (k.t === 'passo') t = r() < .5 ? `${chi(Q, b)} ${O.passo(k.k).replace('{b}', chi(Q, a))}` : `${chi(Q, a)} ${O.passo_(k.k).replace('{b}', chi(Q, b))}`; // b viene k dopo a
  if (k.t === 'acc') t = `${chi(Q, a)} ${O.acc.replace('{b}', chi(Q, b))}`;
  return lustra(t) + '.';
}
// ---- ragionamento. M: Int8Array N×N, 1 sì, -1 no, 0 non si sa
export const vuota = Q => new Int8Array((Q.C.length * Q.n) ** 2);
const N_ = Q => Q.C.length * Q.n;
export const leggi = (Q, M, a, b) => M[a * N_(Q) + b];
export function segna(Q, M, a, b, v) { const N = N_(Q); if (M[a * N + b]) return M[a * N + b] === v ? 0 : -9; M[a * N + b] = M[b * N + a] = v; return 1; }
const lista = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' e ' + L.at(-1);
// Tutti i passi possibili da questo stato, dal più semplice. Ogni passo: { p peso, F: [[a, b, v]], i: indice dell'indizio, t: perché }
// solo = si ferma al primo passo trovato (per il suggerimento e per il risolutore)
export function passi(Q, M, max = 4, solo = 1, svelto = 0) {
  const n = Q.n, K = Q.C.length, N = n * K, g = (a, b) => M[a * N + b], out = [], c = x => x / n | 0, riga = (a, k) => Array.from({ length: n }, (_, j) => k * n + j);
  const nuovo = F => { const s = new Set(); return F.filter(([a, b, v]) => { const [x, y] = pari(a, b), q = x + ',' + y; if (c(a) === c(b) || g(a, b) === v || s.has(q)) return false; s.add(q); return true; }); };
  const metti = (p, F, i, t, tipo) => { if (svelto) { for (const [a, b, v] of F) if (c(a) !== c(b) && !M[a * N + b]) { M[a * N + b] = M[b * N + a] = v; out.q = (out.q || 0) + 1; } return 0; } F = nuovo(F); if (!F.length) return 0; out.push({ p, F, i, t: () => lustra(typeof t === 'function' ? t(F) : t), tipo }); return solo; };
  const dom = (a, o) => riga(a, o).filter(x => c(a) === o ? a === x : g(a, x) !== -1).map(x => x % n);
  // 1: ciò che un indizio dice da solo
  for (let i = 0; i < Q.I.length; i++) { const k = Q.I[i], [a, b, d, e] = k.v;
    if (k.t === 'si' && metti(1, [[a, b, 1]], i, 'lo dice l’indizio, senza giri di parole')) return out;
    if (k.t === 'no' && metti(1, [[a, b, -1]], i, 'lo dice l’indizio: questa casella è una croce')) return out;
    if (k.t === 'nene' && metti(1, [[a, b, -1], [a, d, -1]], i, 'l’indizio esclude due cose in una volta')) return out;
    if (k.t === 'tre' && metti(1, [[a, b, -1], [a, d, -1], [b, d, -1]], i, 'se sono tre persone diverse, nessuna delle tre cose va insieme a un’altra')) return out;
    if (k.t === 'uno' && metti(2, riga(a, c(b)).filter(x => x !== b && x !== d).map(x => [a, x, -1]), i, () => `restano solo due possibilità, quindi per ${chi(Q, a)} si possono escludere tutte le altre`)) return out;
    if ((k.t === 'prima' || k.t === 'passo' || k.t === 'acc') && metti(1, [[a, b, -1]], i, 'l’indizio confronta due persone, quindi non possono essere la stessa')) return out;
    if (k.t === 'coppia' && metti(2, [[a, b, -1], [d, e, -1]], i, 'l’indizio parla di due persone distinte: le due descrizioni non possono coincidere')) return out;
  }
  // 1: un segno chiude la sua riga e la sua colonna; una sola casella libera è un segno
  for (let a = 0; a < N; a++) for (let k = 0; k < K; k++) { if (k === c(a)) continue; const R = riga(a, k), y = R.find(x => g(a, x) === 1);
    if (y !== undefined) { if (metti(1, R.filter(x => x !== y).map(x => [a, x, -1]), -1, () => `${frase(Q, a, y)}: allora tutto il resto di quella fila è escluso`, 'fila')) return out; }
    else { const l = R.filter(x => g(a, x) === 0); if (l.length === 1 && metti(1, [[a, l[0], 1]], -1, () => a < n ? `per ${chi(Q, a)} tutte le altre caselle hanno già una croce: resta soltanto questa, quindi ${frase(Q, a, l[0])}` : `per ${chi(Q, a)} le altre caselle hanno già una croce: ne resta una sola`, 'ultima')) return out; }
  }
  if (max < 2) return out;
  // 2: due cose che vanno insieme hanno lo stesso destino
  for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) if (g(a, b) === 1) for (let x = 0; x < N; x++) { if (c(x) === c(a) || c(x) === c(b)) continue; const u = g(a, x), v = g(b, x); if (u === v) continue; const [p, q, w] = u ? [a, b, u] : [b, a, v];
    if (metti(2, [[q, x, w]], -1, () => `${frase(Q, a, b)}: sono la stessa persona. E ${frase(Q, p, x, w < 0)}. Quindi ${frase(Q, q, x, w < 0)}`, 'insieme')) return out; }
  for (let i = 0; i < Q.I.length; i++) { const k = Q.I[i], [a, b, d, e] = k.v; if (k.t !== 'coppia') continue;
    for (const [x, y, z, w] of [[a, b, d, e], [b, a, d, e], [a, b, e, d], [b, a, e, d]]) { if (c(x) !== c(z) && g(x, z) === -1 && metti(2, [[x, w, 1], [y, z, 1]].filter(([p, q]) => c(p) !== c(q)), i, () => `sappiamo che ${frase(Q, x, z, 1)}. Delle due possibilità dell’indizio, allora, resta l’altra`)) return out; if (c(x) !== c(z) && g(x, z) === 1 && metti(2, [[y, w, 1]].filter(([p, q]) => c(p) !== c(q)), i, () => `sappiamo che ${frase(Q, x, z)}. L’altra metà dell’indizio, allora, riguarda l’altra persona`)) return out; }
    if (c(a) === c(b) && metti(2, riga(d, c(a)).filter(x => x !== a && x !== b).flatMap(x => [[x, d, -1], [x, e, -1]]), i, () => `le due cose se le dividono queste due persone: per tutte le altre sono escluse`)) return out;
    if (c(d) === c(e) && metti(2, riga(a, c(d)).filter(x => x !== d && x !== e).flatMap(x => [[a, x, -1], [b, x, -1]]), i, () => `queste due persone hanno solo queste due possibilità: le altre sono escluse`)) return out; }
  if (max < 3) return out;
  // 3: chi viene prima e chi dopo
  for (let i = 0; i < Q.I.length; i++) { const k = Q.I[i], [a, b] = k.v, o = k.o; if (o === undefined) continue; const A = dom(a, o), B = dom(b, o), nome = r => Q.C[o].voci[r][0], ok = k.t === 'prima' ? (x, y) => x < y : k.t === 'passo' ? (x, y) => y === x + k.k : (x, y) => Math.abs(x - y) === 1;
    const viaA = A.filter(x => !B.some(y => ok(x, y))), viaB = B.filter(y => !A.some(x => ok(x, y))), v = Q.C[o].v;
    const dico = (chi1, via, chi2, D) => () => `per ${chi1} ${D.length === 1 ? `c’è una sola possibilità: ${nome(D[0])}` : D.length < n ? `restano ${lista(D.map(nome))}` : 'le possibilità sono ancora tutte aperte'}. Con ${via.length > 1 ? 'uno di questi casi' : nome(via[0])} per ${chi2} (${lista(via.map(nome))}), l’indizio non potrebbe essere vero`;
    if (viaA.length && metti(3, viaA.map(x => [a, o * n + x, -1]), i, dico(chi(Q, b), viaA, chi(Q, a), B))) return out;
    if (viaB.length && metti(3, viaB.map(x => [b, o * n + x, -1]), i, dico(chi(Q, a), viaB, chi(Q, b), A))) return out; }
  if (max < 4) return out;
  // 4: due cose senza niente in comune in un'altra categoria non possono essere la stessa persona
  for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) if (c(a) !== c(b) && !g(a, b)) for (let k = 0; k < K; k++) { if (k === c(a) || k === c(b)) continue; const A = dom(a, k), B = dom(b, k); if (A.some(x => B.includes(x))) continue; const nm = x => voce(Q, k * n + x)[0]; if (metti(4, [[a, b, -1]], -1, () => `guarda la categoria «${Q.C[k].n}». A ${chi(Q, a)} ${A.length > 1 ? 'restano' : 'resta'} ${lista(A.map(nm))}; a ${chi(Q, b)} ${B.length > 1 ? 'restano' : 'resta'} ${lista(B.map(nm))}. Niente in comune: non possono essere la stessa persona`, 'niente')) return out; }
  return out;
}
export function risolvi(Q, max = 4, M = vuota(Q)) { const D = [0, 0, 0, 0, 0]; for (;;) { const [p] = passi(Q, M, max); if (!p) break; D[p.p]++; for (const [a, b, v] of p.F) if (segna(Q, M, a, b, v) === -9) return { ko: 1, M, D }; } let l = 0; const N = N_(Q); for (let a = 0; a < Q.n; a++) for (let b = Q.n; b < N; b++) if (M[a * N + b] === 1) l++; return { fatto: l === Q.n * (Q.C.length - 1), M, D }; }
// lo stesso ragionamento senza spiegazioni, per il generatore
function svelto(Q, max, M = vuota(Q)) { for (let m = Math.min(2, max); ;) { if (passi(Q, M, m, 0, 1).q) { m = Math.min(2, max); continue; } if (m < max) { m++; continue; } break; } let l = 0; const N = N_(Q); for (let a = 0; a < Q.n; a++) for (let b = Q.n; b < N; b++) if (M[a * N + b] === 1) l++; return { fatto: l === Q.n * (Q.C.length - 1), M }; }
// ---- controllo indipendente: conta le soluzioni provando tutte le disposizioni, senza usare i ragionamenti qui sopra
const perm = n => n < 2 ? [[0]] : perm(n - 1).flatMap(p => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
export function vale(Q, k, S) { // S[c][posto] = persona
  const n = Q.n, w = x => S[x / n | 0][x % n], [a, b, d, e] = k.v, rk = x => S[k.o].indexOf(w(x));
  switch (k.t) { case 'si': return w(a) === w(b); case 'no': return w(a) !== w(b); case 'nene': return w(a) !== w(b) && w(a) !== w(d); case 'uno': return w(a) === w(b) || w(a) === w(d); case 'tre': return w(a) !== w(b) && w(a) !== w(d) && w(b) !== w(d); case 'coppia': return w(a) !== w(b) && (w(a) === w(d) && w(b) === w(e) || w(a) === w(e) && w(b) === w(d)); case 'prima': return rk(a) < rk(b); case 'passo': return rk(b) === rk(a) + k.k; case 'acc': return Math.abs(rk(a) - rk(b)) === 1; } }
export function soluzioni(Q, fino = 2) {
  const n = Q.n, K = Q.C.length, PP = perm(n), S = [Array.from({ length: n }, (_, i) => i)], tocca = Q.I.map(k => Math.max(...k.v.map(x => x / n | 0), k.o || 0)); let q = 0;
  const giu = c => { if (c === K) { q++; return; } for (const p of PP) { S[c] = p; if (Q.I.every((k, i) => tocca[i] !== c || vale(Q, k, S))) giu(c + 1); if (q >= fino) return; } S.length = c; }; giu(1); return q;
}
// lo stesso conto fatto più in fretta, per il generatore: ragiona, e dove il ragionamento si ferma prova ogni possibilità
function conta(Q, fino = 2, M = vuota(Q)) {
  const n = Q.n, K = Q.C.length, N = n * K; svelto(Q, 4, M); let me = null; for (let a = 0; a < n; a++) for (let k = 1; k < K; k++) { const L = []; let y = -1; for (let j = 0; j < n; j++) { const v = M[a * N + k * n + j]; if (v !== -1) L.push(k * n + j); if (v === 1) { if (y >= 0) return 0; y = j; } } if (!L.length) return 0; if (y < 0 && L.length === 1) return 0; if (y < 0 && (!me || L.length < me[1].length)) me = [a, L]; }
  if (!me) { const S = [Array.from({ length: n }, (_, i) => i)]; for (let k = 1; k < K; k++) { S[k] = []; for (let j = 0; j < n; j++) { let q = -1; for (let a = 0; a < n; a++) if (M[a * N + k * n + j] === 1) { if (q >= 0) return 0; q = a; } if (q < 0) return 0; S[k][j] = q; } } return Q.I.every(k => vale(Q, k, S)) ? 1 : 0; }
  let q = 0; for (const x of me[1]) { const M2 = new Int8Array(M); M2[me[0] * N + x] = M2[x * N + me[0]] = 1; q += conta(Q, fino - q, M2); if (q >= fino) break; } return q;
}
// ---- generatore
const pesi = { si: 10, no: 8, nene: 0, uno: 0, tre: 0, coppia: 0, prima: 0, passo: 0, acc: 0 };
// livello: [categorie, voci, pesi degli indizi, ragionamento più difficile ammesso, segni diretti al massimo, categorie in ordine obbligatorie]
export const LIVELLI = [
  [3, 3, { si: 10, no: 10 }, 1, 9, 0], [3, 3, { si: 5, no: 10, nene: 8 }, 2, 2, 0], [3, 4, { si: 8, no: 10, nene: 6 }, 2, 9, 0], [3, 4, { si: 5, no: 7, nene: 6, uno: 5, prima: 9, passo: 7 }, 3, 3, 1], [4, 4, { si: 10, no: 8, nene: 6, uno: 5 }, 2, 9, 0],
  [4, 4, { si: 6, no: 6, nene: 5, uno: 4, prima: 9, passo: 9, acc: 3 }, 3, 4, 1], [4, 5, { si: 8, no: 6, nene: 6, uno: 4, prima: 7, passo: 9, acc: 3 }, 3, 6, 1], [4, 5, { si: 4, no: 6, nene: 6, uno: 5, coppia: 6, tre: 4, prima: 8, passo: 8, acc: 6 }, 4, 3, 1],
  [5, 5, { si: 9, no: 6, nene: 6, uno: 5, coppia: 5, prima: 7, passo: 9, acc: 4 }, 3, 7, 1], [5, 5, { si: 5, no: 6, nene: 6, uno: 5, coppia: 8, tre: 5, prima: 8, passo: 9, acc: 7 }, 4, 4, 1]];
// volte = quanti tentativi prima di arrendersi (1 = un pezzetto di lavoro per volta)
export function crea(liv, r, evita = [], volte = 400) { for (let g = 0; g < volte; g++) { const Q = prova(liv, r, evita); if (Q) return Q; } }
function prova(liv, r, evita) {
  const [K, n, W, max, maxSi, conOrd] = LIVELLI[liv - 1], mis = L => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; };
  const T0 = TEMI.filter(t => !evita.includes(t.id)), T = ctx(r, T0.length ? T0 : TEMI); let cat = mis(T.cat), sm = T.cat.filter(c => c.sempre); cat = [...sm, ...cat.filter(c => !sm.includes(c))].slice(0, K - 1); if (conOrd && !cat.some(c => c.ord)) cat[cat.length - 1] = ctx(r, T.cat.filter(c => c.ord));
  cat.sort((a, b) => T.cat.indexOf(a) - T.cat.indexOf(b));
  // figure tutte diverse dentro lo stesso quesito, e nomi con iniziali diverse
  const nomi = []; for (const x of mis(NOMI)) if (nomi.length < n && !nomi.some(y => y[0] === x[0])) nomi.push(x); const usate = new Set();
  const C = [{ id: 'chi', n: 'Persona', voci: nomi.sort().map(x => [x, x, 'v:' + x]) }, ...cat.map(c => { let v; if (c.ord) { const d = c.dalPrimo ? 0 : r() * (c.voci.length - n + 1) | 0; v = c.voci.slice(d, d + n); } else v = mis(c.voci.filter(x => !usate.has(x[2]))).slice(0, n); v.forEach(x => usate.add(x[2])); return { ...c, voci: v }; })]; if (C.some(c => c.voci.length < n)) return null;
  const Q = { n, C, I: [], tema: T.id, liv }, S = [Array.from({ length: n }, (_, i) => i), ...cat.map(() => mis(Array.from({ length: n }, (_, i) => i)))], N = K * n, w = x => S[x / n | 0][x % n], c = x => x / n | 0, O = C.map((x, i) => x.ord ? i : 0).filter(Boolean), tutti = Array.from({ length: N }, (_, i) => i), pic = () => r() * N | 0;
  const tipi = Object.entries(W).flatMap(([k, v]) => Array(v).fill(k)), gia = new Set(), nuovo = () => {
    const t = ctx(r, tipi), a = pic(), altre = (x, ...no) => tutti.filter(y => c(y) !== c(x) && !no.includes(y)); let k;
    if (t === 'si') { const b = altre(a).filter(y => w(y) === w(a)); k = { t, v: pari(a, ctx(r, b)) }; }
    if (t === 'no') k = { t, v: pari(a, ctx(r, altre(a).filter(y => w(y) !== w(a)))) };
    if (t === 'nene') { const q = altre(a).filter(y => w(y) !== w(a)), b = ctx(r, q), d = ctx(r, q.filter(y => y !== b && c(y) === c(b))); if (d === undefined) return; k = { t, v: [a, ...pari(b, d)] }; }
    if (t === 'uno') { const b = ctx(r, altre(a).filter(y => w(y) === w(a))), d = ctx(r, tutti.filter(y => c(y) === c(b) && y !== b)); k = { t, v: [a, ...pari(b, d)] }; }
    if (t === 'tre') { const b = ctx(r, altre(a).filter(y => w(y) !== w(a))), d = ctx(r, tutti.filter(y => c(y) !== c(a) && c(y) !== c(b) && w(y) !== w(a) && w(y) !== w(b))); if (d === undefined) return; k = { t, v: [a, b, d].sort((x, y) => x - y) }; }
    if (t === 'coppia') { const b = ctx(r, tutti.filter(y => w(y) !== w(a) && y !== a)), d = ctx(r, altre(a).filter(y => w(y) === w(a) && c(y) !== c(b))), e = d === undefined ? d : ctx(r, tutti.filter(y => w(y) === w(b) && c(y) !== c(b) && c(y) !== c(a) && c(y) === c(d))); if (e === undefined) return; k = { t, v: [...pari(a, b), ...pari(d, e)] }; }
    if (t === 'prima' || t === 'passo' || t === 'acc') { const o = ctx(r, O); if (!o || c(a) === o) return; const rk = x => S[o].indexOf(w(x)), b = ctx(r, tutti.filter(y => c(y) !== o && w(y) !== w(a) && (t !== 'acc' || Math.abs(rk(y) - rk(a)) === 1))); if (b === undefined) return; let [x, y] = rk(a) < rk(b) ? [a, b] : [b, a]; const q = rk(y) - rk(x); if (t === 'passo' && q > 3) return; k = { t, v: [x, y], o, ...(t === 'passo' ? { k: q } : {}) }; }
    const id = k.t + k.v + (k.o || ''); if (gia.has(id)) return; gia.add(id); return k; };
  let si = 0, fermo = 0, R = svelto(Q, max); const quanto = M => { let q = 0; for (const x of M) if (x) q++; return q; }; let q0 = 0;
  while (!R.fatto && fermo < 260) { const k = nuovo(); if (!k || k.t === 'si' && si >= maxSi) { fermo++; continue; } Q.I.push(k); const M = new Int8Array(R.M), R2 = svelto(Q, max, M), q = quanto(M); if (q <= q0 && r() < .9) { Q.I.pop(); fermo++; continue; } if (k.t === 'si') si++; q0 = q; R = R2; fermo = 0; }
  if (!R.fatto) return null;
  // via tutto ciò che non serve: prima gli indizi più espliciti, poi le metà inutili
  for (const k of mis(Q.I).sort((a, b) => (liv > 3 ? (b.t === 'si') - (a.t === 'si') : 0))) { const I = Q.I; Q.I = I.filter(x => x !== k); if (!svelto(Q, max).fatto) Q.I = I; }
  for (let i = 0; i < Q.I.length; i++) { const k = Q.I[i], [a, b, d] = k.v, P = k.t === 'nene' ? [[a, b], [a, d]] : k.t === 'tre' ? [[a, b], [a, d], [b, d]] : k.t === 'uno' ? [] : []; for (const v of P) { Q.I[i] = { t: 'no', v: pari(...v) }; if (svelto(Q, max).fatto) break; Q.I[i] = k; } }
  if ((liv === 8 || liv === 10) && svelto(Q, 3).fatto) return null;
  // la prova: una sola soluzione, e senza un indizio qualunque ce ne sarebbe più di una
  if (conta(Q) !== 1) return null; for (let i = 0; i < Q.I.length; i++) if (conta({ ...Q, I: Q.I.filter((_, j) => j !== i) }) < 2) return null;
  const F = risolvi(Q, max), T1 = new Set(Q.I.map(k => k.t)); if (liv > 1 && !F.D[2]) return null; if (liv === 2 && Q.I.some(k => k.t === 'si') && Q.I.length < 3) return null; if (conOrd && !F.D[3]) return null; if (liv === 8 || liv === 10) if (!F.D[4]) return null; if (liv > 1 && T1.size < Math.min(3, Object.keys(W).length)) return null;
  // ordine degli indizi mescolato, storia, domanda
  Q.I = mis(Q.I).map(k => ({ ...k, s: parla(Q, k, r) })); Q.D = F.D; Q.nome = T.nome; Q.apri = ctx(r, T.apri).replace(/\{([Nn])\}/g, (_, x) => x === 'N' ? Mai(NUM[n]) : NUM[n]);
  Q.S = Array.from({ length: n }, (_, i) => S.map(p => p.indexOf(i))); const dc = 1 + (r() * (K - 1) | 0), dv = ctx(r, C[dc].voci); Q.dom = `Chi ${C[dc].v} ${dv[0]}?`; if (T.id === 'via') Q.dom = `Chi ${C[1].v} ${ctx(r, C[1].voci)[0]}?`;
  return Q;
}
// il quesito salvato è JSON: le funzioni delle frasi d'ordine servono solo mentre si genera
export const magro = Q => ({ ...Q, C: Q.C.map(({ id, n, v, voci, ord }) => ({ id, n, v, voci, ...(ord ? { ord: 1 } : {}) })) });
