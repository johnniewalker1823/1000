// Sudoku e varianti, senza disegno. Caselle 0-80, numeri come bit (1 → 1, 2 → 2, 3 → 4 …).
export const TUTTI = 511, bit = d => 1 << d - 1, quanti = m => { let n = 0; for (; m; m &= m - 1) n++; return n; }, cifre = m => { const L = []; for (let d = 1; d < 10; d++) if (m & bit(d)) L.push(d); return L; }, prima = m => 32 - Math.clz32(m & -m);
export const QUADRI = Array.from({ length: 81 }, (_, i) => (i / 27 | 0) * 3 + (i % 9 / 3 | 0));
// schema = { v: 'c' classico | 'd' diagonali | 'g' gabbie | 'i' irregolare, zone: 81 numeri, gabbie: [{ p, s }], dati: 81 }
export function prepara(q) {
  const U = [], Z = q.zone || QUADRI; for (let a = 0; a < 9; a++) { U.push({ k: 'r', i: a, p: Array.from({ length: 9 }, (_, b) => a * 9 + b) }); U.push({ k: 'c', i: a, p: Array.from({ length: 9 }, (_, b) => b * 9 + a) }); U.push({ k: 'q', i: a, p: Array.from({ length: 81 }, (_, i) => i).filter(i => Z[i] === a) }); }
  if (q.v === 'd') { U.push({ k: 'd', i: 0, p: Array.from({ length: 9 }, (_, b) => b * 10) }); U.push({ k: 'd', i: 1, p: Array.from({ length: 9 }, (_, b) => b * 8 + 8) }); }
  const vede = Array.from({ length: 81 }, () => new Uint8Array(81)); for (const u of [...U, ...(q.gabbie || [])]) for (const a of u.p) for (const b of u.p) if (a !== b) vede[a][b] = 1;
  const amici = vede.map(r => [...r.keys()].filter(i => r[i])), di = Array.from({ length: 81 }, (_, i) => U.filter(u => u.p.includes(i))), gab = Array(81).fill(-1); (q.gabbie || []).forEach((g, k) => g.p.forEach(i => { gab[i] = k; })); return { ...q, zone: Z, U, vede, amici, di, gab, gabbie: q.gabbie || [] };
}
export function candidati(P, val) { const c = new Uint16Array(81); for (let i = 0; i < 81; i++) if (!val[i]) { let m = TUTTI; for (const j of P.amici[i]) if (val[j]) m &= ~bit(val[j]); c[i] = m; } return c; }
// combinazioni di n numeri diversi con somma s, prese da m
const memo = new Map(); export function somme(n, s) { const k = n * 100 + s; if (memo.has(k)) return memo.get(k); const L = []; for (let m = 1; m < 512; m++) if (quanti(m) === n && cifre(m).reduce((a, b) => a + b, 0) === s) L.push(m); memo.set(k, L); return L; }
// quante soluzioni, fino a max (ricerca completa, non usa il ragionamento)
export function soluzioni(P, dati, max = 2, limite = 4e6) {
  const val = Array(81).fill(0), c = new Uint16Array(81).fill(TUTTI), R = []; let nodi = 0;
  const G = P.gabbie.map(g => ({ p: g.p, s: g.s, n: g.p.length })), ok = k => { const g = G[k]; let u = 0, s = g.s, n = 0, U = 0; for (const i of g.p) if (val[i]) { u |= bit(val[i]); s -= val[i]; } else { n++; U |= c[i]; } if (!n) return s === 0; if (s < n * (n + 1) / 2 || s > n * (19 - n) / 2) return false; return somme(n, s).some(m => !(m & u) && (m & U) === m); };
  const metti = (i, d, T) => { val[i] = d; for (const j of P.amici[i]) if (!val[j] && c[j] & bit(d)) { T.push(j); c[j] &= ~bit(d); if (!c[j]) return false; } return P.gab[i] < 0 || ok(P.gab[i]); };
  for (let i = 0; i < 81; i++) if (dati[i]) { if (!(c[i] & bit(dati[i])) || !metti(i, dati[i], [])) return R; }
  // nelle gabbie bastano le combinazioni possibili per restringere la prima scelta
  const stretto = i => { let m = c[i]; const k = P.gab[i]; if (k < 0) return m; const g = G[k]; let s = g.s, n = 0, u = 0; for (const j of g.p) if (val[j]) { s -= val[j]; u |= bit(val[j]); } else n++; let t = 0; for (const x of somme(n, s)) if (!(x & u)) t |= x; return m & t; };
  const va = () => { if (++nodi > limite) { R.troppo = true; return; } let k = -1, q = 99, mk = 0; for (let i = 0; i < 81; i++) if (!val[i]) { const m = stretto(i), n = quanti(m); if (n < q) { q = n; k = i; mk = m; if (n < 2) break; } } if (k < 0) { R.push([...val]); return; } for (const d of cifre(mk)) { const T = []; const v = metti(k, d, T); if (v) va(); val[k] = 0; for (const j of T) c[j] |= bit(d); if (R.length >= max || R.troppo) return; } };
  va(); return R;
}
// ---- schema scritto in una riga: variante livello dati zone gabbie soluzione
const A = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'; const strizza = t => t.replace(/0+/g, m => A[Math.min(m.length, 52) - 1] + (m.length > 52 ? A[m.length - 53] : '')), allarga = t => t.replace(/[a-zA-Z]/g, c => '0'.repeat(A.indexOf(c) + 1));
export function scrivi(q) { return [q.v + q.l, strizza(q.dati.join('')), q.v === 'i' ? q.zone.join('') : '', q.v === 'g' ? q.gabbie.map(g => String.fromCharCode(...g.p.map(i => 40 + i)) + ' ' + g.s).join('~') : '', q.f ?? ''].join('\t'); }
export function leggi(r) { const [a, d, z, g, f] = r.split('\t'); return { v: a[0], l: +a[1], dati: [...allarga(d)].map(Number), zone: z ? [...z].map(Number) : QUADRI, gabbie: g ? g.split('~').map(x => { const k = x.lastIndexOf(' '); return { p: [...x.slice(0, k)].map(c => c.charCodeAt(0) - 40), s: +x.slice(k + 1) }; }) : [], f: +f }; }
// lo stesso schema girato, specchiato e con i numeri scambiati: la difficoltà non cambia
export function gira(q, r) {
  let M = Array.from({ length: 81 }, (_, i) => i); const T = [i => (i % 9) * 9 + (i / 9 | 0), i => (i / 9 | 0) * 9 + 8 - i % 9, i => (8 - (i / 9 | 0)) * 9 + i % 9]; for (const f of T) if (r() < .5) M = M.map(f);
  if (q.v === 'c') for (const asse of [0, 1]) { const b = r.shuffle([0, 1, 2]), l = b.flatMap(x => r.shuffle([0, 1, 2]).map(y => x * 3 + y)); M = M.map(i => asse ? (i / 9 | 0) * 9 + l[i % 9] : l[i / 9 | 0] * 9 + i % 9); }
  const D = q.v === 'g' ? r() < .5 ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] : [0, 9, 8, 7, 6, 5, 4, 3, 2, 1] : [0, ...r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])], dati = Array(81).fill(0), zone = Array(81), vero = q.v === 'g' && D[1] === 9; q.dati.forEach((d, i) => { dati[M[i]] = D[d]; }); (q.zone || QUADRI).forEach((z, i) => { zone[M[i]] = z; });
  return { ...q, dati, zone: q.v === 'i' ? zone : QUADRI, gabbie: q.gabbie.map(g => ({ p: g.p.map(i => M[i]).sort((a, b) => a - b), s: vero ? 10 * g.p.length - g.s : g.s })) };
}
