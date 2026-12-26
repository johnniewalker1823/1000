// Regole delle crociate crittografate, senza disegno: numero uguale lettera uguale, numeri diversi lettere diverse.
export const LETTERE = 'abcdefghilmnopqrstuvz', TUTTE = (1 << 21) - 1;
const POS = Object.fromEntries([...LETTERE].map((c, i) => [c, i])), bit = c => 1 << POS[c];
export const quanti = m => { let n = 0; for (; m; m &= m - 1) n++; return n; };
export const elenco = m => [...LETTERE].filter((_, i) => m >> i & 1);
// parole dello schema: { o: 1 orizzontale, p: caselle }
export function corse(c, n) { const S = []; for (const o of [1, 0]) for (let a = 0; a < n; a++) { let p = []; for (let b = 0; b <= n; b++) { const i = o ? a * n + b : b * n + a; if (b < n && c[i] !== null && c[i] !== '.') p.push(i); else { if (p.length > 1) S.push({ o, p }); p = []; } } } return S; }
// disegno di una parola: «casa» → 0121
export const forma = w => { const m = {}; let k = 0; return [...w].map(x => (m[x] ??= k++).toString(36)).join(''); };
export function perForma(L) { const m = new Map(); for (const w of L) { const f = forma(w); (m.get(f) || m.set(f, []).get(f)).push(w); } return m; }
// parole che possono stare in numeri N, sapendo le lettere già decise (sa: numero → lettera)
export function possibili(I, N, sa) {
  const f = forma(N.map(x => String.fromCharCode(97 + x))), L = I.get(f) || [], prese = new Set(Object.values(sa));
  return L.filter(w => { for (let i = 0; i < N.length; i++) { const l = sa[N[i]]; if (l ? l !== w[i] : prese.has(w[i])) return false; } return true; });
}
// tutte le conseguenze: per ogni numero le lettere ancora possibili, incrociando tutte le parole. Restituisce false se non torna.
function stringi(S, C, dom) {
  for (let cambia = true; cambia;) {
    cambia = false;
    for (let k = 0; k < S.length; k++) {
      const N = S[k], u = new Int32Array(N.length); let L = C[k], q = 0, fuori = 0;
      for (const w of L) { let ok = 1; for (let i = 0; i < N.length; i++) if (!(dom[N[i]] & bit(w[i]))) { ok = 0; break; } if (!ok) { fuori = 1; continue; } q++; for (let i = 0; i < N.length; i++) u[i] |= bit(w[i]); }
      if (!q) return false; if (fuori) C[k] = L.filter(w => { for (let i = 0; i < N.length; i++) if (!(dom[N[i]] & bit(w[i]))) return false; return true; });
      for (let i = 0; i < N.length; i++) { const d = dom[N[i]] & u[i]; if (d !== dom[N[i]]) { if (!d) return false; dom[N[i]] = d; cambia = true; } }
    }
    for (const a in dom) if (!(dom[a] & dom[a] - 1)) for (const b in dom) if (a !== b && dom[b] & dom[a]) { dom[b] &= ~dom[a]; if (!dom[b]) return false; cambia = true; }
  }
  return true;
}
// quante soluzioni (fino a max) ha uno schema con le parole dell'indice I. S = elenco di parole come numeri
export function soluzioni(I, S, sa, max = 2) {
  const dom = {}; let usate = 0; for (const l of Object.values(sa)) usate |= bit(l); for (const N of S) for (const x of N) dom[x] ??= sa[x] ? bit(sa[x]) : TUTTE & ~usate;
  const C = S.map(N => possibili(I, N, sa)), T = []; let nodi = 0;
  const va = (C, dom) => { if (++nodi > 4000) { T.troppo = true; return; } if (!stringi(S, C, dom)) return; let k = null, m = 99; for (const a in dom) { const q = quanti(dom[a]); if (q > 1 && q < m) { m = q; k = a; } } if (k === null) { T.push(Object.fromEntries(Object.entries(dom).map(([a, d]) => [a, elenco(d)[0]]))); return; } for (const l of elenco(dom[k])) { va([...C], { ...dom, [k]: bit(l) }); if (T.length >= max || T.troppo) return; } };
  va(C, dom); return T;
}
// ---- come ragiona una persona: una parola alla volta, oppure due che si incrociano
// passo = { k: parola, L: parole possibili, da: [[numero, lettera]…], due?: altra parola, costo }
export function passo(I, S, sa) {
  let b = null; const P = S.map(N => { const v = [...new Set(N)].filter(x => !sa[x]); return v.length ? { N, v, L: possibili(I, N, sa) } : null; });
  P.forEach((q, k) => { if (!q || !q.L.length) return; const da = q.v.map(x => { const i = q.N.indexOf(x), l = q.L[0][i]; return q.L.every(w => w[i] === l) ? [x, l] : null; }).filter(Boolean); if (!da.length) return; const nota = (q.N.length - q.N.filter(x => !sa[x]).length) / q.N.length, costo = Math.log2(q.L.length) * 1.1 + q.v.length * 1.1 + (1 - nota) * 3 - (q.N.length > 6 ? .5 : 0) - (q.v.length < q.N.filter(x => !sa[x]).length ? .5 : 0); if (!b || costo < b.costo) b = { k, L: q.L, da, costo }; });
  if (b && b.costo < 9) return b;
  // due parole con un numero in comune: la lettera deve andar bene a tutte e due
  P.forEach((q, k) => { if (!q || q.L.length > 400 || !q.L.length) return; for (let j = k + 1; j < P.length; j++) { const z = P[j]; if (!z || z.L.length > 400) continue; const com = q.v.filter(x => z.v.includes(x)); if (!com.length) continue; const chi = com.map(x => { const i = q.N.indexOf(x), h = z.N.indexOf(x), A = new Set(q.L.map(w => w[i])), B = new Set(z.L.map(w => w[h])), c = [...A].filter(l => B.has(l)); return c.length === 1 ? [x, c[0]] : null; }).filter(Boolean); if (!chi.length) continue; const costo = 6 + Math.log2(q.L.length * z.L.length) * .7; if (!b || costo < b.costo) b = { k, due: j, L: q.L, L2: z.L, da: chi, costo }; } });
  return b;
}
// risolve ragionando; restituisce i passi, oppure null se a un certo punto servirebbe tirare a indovinare
export function ragiona(I, S, dati, sol) { const sa = { ...dati }, P = [], T = new Set(S.flat()); while (Object.keys(sa).length < T.size) { const p = passo(I, S, sa); if (!p || sol && p.da.some(([x, l]) => sol[x] !== l)) return null; for (const [x, l] of p.da) sa[x] = l; P.push(p); } return P; }
// da 1 a 10: contano i passi più duri, soprattutto quelli da cui dipende tutto il resto
export const fatica = P => { const c = P.map(p => p.costo).sort((a, b) => b - a); return (c[0] * 2 + (c[1] || 0) + (c[2] || 0)) / 4; };
// ---- schema scritto: lato, lettere e numeri dati, in una riga
export const scrivi = ({ n, c, num, dati, d }) => `${n}|${c.map(x => x ?? '.').join('')}|${Object.entries(num).sort((a, b) => a[1] - b[1]).map(x => x[0]).join('')}|${dati.join('')}|${d}`;
export function leggi(r) { const [n, c, ord, dati, d] = r.split('|'), num = Object.fromEntries([...ord].map((l, i) => [l, i + 1])), C = [...c].map(x => x === '.' ? null : x), V = corse(C, +n).map(x => ({ ...x, w: x.p.map(i => C[i]).join(''), N: x.p.map(i => num[C[i]]) })); return { n: +n, c: C, num, sol: Object.fromEntries([...ord].map((l, i) => [i + 1, l])), dati: [...dati], d: +d, V, S: V.map(v => v.N) }; }
