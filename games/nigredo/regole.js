// Le regole e l'avversario, senza disegno: si provano a migliaia con node.
// Sette tavole di nove caselle, una sopra l'altra: casella = tavola * 9 + riga * 3 + colonna. Tavola 0 in basso, 3 è il Sole.
// Pezzo = 0 niente, altrimenti forma (1 corpo, 2 spirito, 3 anima) per chi gioca in basso, negativo per l'altro.
export const TAVOLE = ['Luna', 'Mercurio', 'Venere', 'Sole', 'Marte', 'Giove', 'Saturno'], SOLE = 3, LIMITE = 160;
export const FORME = [null, { n: 'Corpo', d: 'cammina: una casella in ogni direzione, sulla sua tavola' }, { n: 'Spirito', d: 'sale o scende di una tavola: stessa casella o una accanto' }, { n: 'Anima', d: 'salta due tavole più su o più giù: stessa casella o una accanto' }];
export const poi = f => f % 3 + 1; // corpo → spirito → anima → corpo
const VIC = [], CRO = []; for (let i = 0; i < 9; i++) { const r = i / 3 | 0, c = i % 3; VIC[i] = []; CRO[i] = [i]; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { if (!x && !y || r + y < 0 || r + y > 2 || c + x < 0 || c + x > 2) continue; const j = (r + y) * 3 + c + x; VIC[i].push(j); if (!x || !y) CRO[i].push(j); } }
export const METE = [null, [], [], []]; for (let k = 0; k < 63; k++) { const t = k / 9 | 0, i = k % 9; METE[1][k] = VIC[i].map(j => t * 9 + j); for (const f of [2, 3]) METE[f][k] = [t + f - 1, t - f + 1].filter(u => u >= 0 && u < 7).flatMap(u => CRO[i].map(j => u * 9 + j)); }
// come si comincia: nove pezzi, tre per forma. Sei sulla prima tavola e tre sulla seconda; l'altro è allo specchio
export const SCHIERE = { classica: [2, 3, 2, 1, 1, 1, 3, 2, 3], bassa: [1, 3, 1, 2, 1, 2, 3, 2, 3], alta: [3, 2, 3, 2, 1, 2, 1, 3, 1] };
export function inizio(q = 'classica', rnd = Math.random) {
  const A = new Array(63).fill(0); let P = SCHIERE[q]; if (!P) { P = [1, 1, 1, 2, 2, 2, 3, 3, 3]; for (let i = 8; i; i--) { const j = Math.floor(rnd() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; } }
  P.slice(0, 6).forEach((f, i) => { A[i] = f; A[62 - i] = -f; }); P.slice(6).forEach((f, i) => { A[9 + 3 + i] = f; A[62 - 9 - 3 - i] = -f; }); return A;
}
export function mosse(A, chi) { const R = []; for (let k = 0; k < 63; k++) { const p = A[k] * chi; if (p > 0) for (const m of METE[p][k]) if (A[m] * chi <= 0) R.push(k * 64 + m); } return R; }
export const da = m => m >> 6, a = m => m & 63;
export function applica(A, m) { const B = A.slice(), k = m >> 6, j = m & 63, p = B[k]; B[k] = 0; B[j] = p > 0 ? poi(p) : -poi(-p); return B; }
export const conta = (A, chi) => { let n = 0; for (const p of A) if (p * chi > 0) n++; return n; };
// l'opera: corpo, spirito e anima insieme sul Sole
export const forme = (A, chi) => { let s = 0; for (let i = 27; i < 36; i++) if (A[i] * chi > 0) s |= 1 << A[i] * chi - 1; return s; };
// chi ha vinto quando sta per muovere «chi»: 1, -1 o 0. L'opera vale se è ancora lì quando torna il proprio turno.
export function vince(A, chi, n = 0) { if (forme(A, chi) === 7) return { v: chi, come: 'opera' }; for (const c of [1, -1]) if (conta(A, c) < 3) return { v: -c, come: 'presi' }; if (!mosse(A, chi).length) return { v: -chi, come: 'fermo' }; if (n >= LIMITE) { const d = conta(A, 1) - conta(A, -1) || popola(A, 1) - popola(A, -1); return { v: Math.sign(d), come: 'tempo' }; } return null; }
const popola = (A, c) => { let n = 0; for (let i = 27; i < 36; i++) if (A[i] * c > 0) n++; return n; };
// ---------- l'avversario: guarda avanti qualche mossa e poi pesa pezzi, vicinanza al Sole e pezzi in presa
const BIT = [0, 1, 1, 2, 1, 2, 2, 3], DIST = [3, 2, 1, 0, 1, 2, 3];
export function valuta(A, chi) {
  let v = 0, n1 = 0, n2 = 0, s1 = 0, s2 = 0; for (let k = 0; k < 63; k++) { const p = A[k]; if (!p) continue; const t = k / 9 | 0, w = 100 - DIST[t] * 5 + (k % 9 === 4 ? 3 : 0); if (p > 0) { v += w; n1++; if (t === 3) s1 |= 1 << p - 1; } else { v -= w; n2++; if (t === 3) s2 |= 1 << -p - 1; } }
  v += [0, 8, 26, 70][BIT[s1]] - [0, 8, 26, 70][BIT[s2]]; if (n1 < 5) v -= (5 - n1) * 60; if (n2 < 5) v += (5 - n2) * 60; return v * chi;
}
const VINTA = 1e5;
function cerca(A, chi, d, al, be, st) {
  if (forme(A, chi) === 7) return VINTA + d; let n = 0, q = 0; for (let k = 0; k < 63; k++) { const p = A[k]; if (p * chi > 0) n++; else if (p) q++; } if (n < 3) return -VINTA - d; if (q < 3) return VINTA + d;
  st.n++; if (d <= 0) { if (st.esatto) return 0; const v = valuta(A, chi); if (d < -3 || v >= be) return v; al = Math.max(al, v); let best = v; for (const m of mosse(A, chi)) { if (!A[m & 63]) continue; const x = -cerca(applica(A, m), -chi, d - 1, -be, -al, st); if (x > best) best = x; if (x > al) al = x; if (al >= be) break; } return best; }
  const L = mosse(A, chi); if (!L.length) return -VINTA; L.sort((x, y) => peso(A, y) - peso(A, x)); let b = -1e9; for (const m of L) { const x = -cerca(applica(A, m), -chi, d - 1, -be, -al, st); if (x > b) b = x; if (x > al) al = x; if (al >= be) break; } return b;
}
const peso = (A, m) => (A[m & 63] ? 50 : 0) + (((m & 63) / 9 | 0) === 3 ? 10 : 0) - DIST[(m & 63) / 9 | 0];
// i voti di tutte le mosse; «passo» viene chiamato ogni tanto perché il telefono possa ridisegnare
export async function voti(A, chi, prof, passo) { const L = mosse(A, chi).sort((x, y) => peso(A, y) - peso(A, x)), R = [], st = { n: 0 }; let al = -1e9; for (const m of L) { const x = -cerca(applica(A, m), -chi, prof - 1, -1e9, -(al - 40), st); R.push([m, x]); if (x > al) al = x; if (passo) await passo(); } return R.sort((x, y) => y[1] - x[1]); }
export const LIVELLI = { neofita: [1, 60, .3], adepto: [2, 14, .06], maestro: [3, 5, 0], magister: [4, 0, 0] }; // profondità, quanto è larga la scelta, quanto spesso si distrae
export async function pensa(A, chi, liv, passo, viste = [], rnd = Math.random) {
  const [d, largo, dis] = LIVELLI[liv]; const V = await voti(A, chi, d, passo); if (rnd() < dis) return V[Math.floor(rnd() * Math.min(V.length, 12))][0];
  for (const x of V) { const k = applica(A, x[0]).join(), n = viste.filter(q => q === k).length; if (n && Math.abs(x[1]) < VINTA) x[1] -= 30 * n; } V.sort((x, y) => y[1] - x[1]); const B = V.filter(x => x[1] >= V[0][1] - largo); return B[Math.floor(rnd() * B.length)][0];
}
// le mosse che vincono per forza entro n mosse proprie, qualunque cosa risponda l'altro
export function vincenti(A, chi, n = 1) { const st = { n: 0, esatto: 1 }; return mosse(A, chi).filter(m => -cerca(applica(A, m), -chi, n * 2 - 1, -1e9, 1e9, st) > VINTA / 2); }
export const inPresa = (A, k) => { const c = Math.sign(A[k]); return !!c && mosse(A, -c).some(m => (m & 63) === k); };
