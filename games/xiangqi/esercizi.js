// Esercizi sempre nuovi sui movimenti: dove può andare un pezzo, e il giro più corto per prendere tutto.
export function genera(R, q, r) { const t0 = Date.now(); for (let i = 0; i < 9000; i++) { if (i === 1500) q = { ...q, piu: (q.piu ?? 2) + 3 }; if (q.q > 2 && (i & 7) === 7 && Date.now() - t0 > 350) q = { ...q, q: 2, piu: 6, attento: q.attento }; // se tarda, uno più facile
    const e = q.tipo === 'va' ? va(R, q, r) : raccogli(R, q, r); if (e) return e; } throw new Error('esercizio non trovato'); }
const pick = (r, L) => L[Math.floor(r() * L.length)];
function va(R, q, r) {
  const M = new R.Motore(R.VUOTA), P = M.posti(q.p), s = pick(r, P), T = M.posti(q.libero || 99); M.rimetti(q.p, s); const V = T.filter(t => t !== s && Math.max(Math.abs((t & 15) - (s & 15)), Math.abs((t >> 4) - (s >> 4))) <= (q.raggio || 2)), n = 3 + Math.floor(r() * 4), altri = R.comuni; for (let i = 0; i < n; i++) { const t = r() < .75 && V.length ? pick(r, V) : pick(r, T); if (!M.b[t]) M.rimetti(pick(r, altri) * (r() < .5 ? 1 : -1), t); }
  let c = 0, presa = 0; const libero = new R.Motore(R.VUOTA); libero.rimetti(q.p, s); let c0 = 0; libero.dove(s, () => c0++); M.dove(s, (t, x) => { c++; if (x) presa++; }); if (c < 2 || c > 15 || c === c0 && !presa || q.p === R.salta && !presa) return null; return { k: 'va', f: M.fen(), s: M.nomeP(s), t: `Tocca tutti i posti dove può andare ${R.ART[q.p]} cerchiat${R.femm?.includes(q.p) ? 'a' : 'o'} di blu.` };
}
// giro più corto: si guardano tutte le strade, una mossa alla volta
export function giro(Mt, f, attento, k) {
  const M = new Mt(f), T = [], b0 = M.b.slice(); let s0 = 0; for (const s of M.pezzi()) if (M.b[s] === k) s0 = s; else if (M.b[s] < 0) T.push(s); const p = M.b[s0], tutti = (1 << T.length) - 1, visti = new Set([s0 * 1024]), Q = [[s0, 0, null, 0]]; for (let i = 0; i < Q.length && Q.length < 9000; i++) {
    const n = Q[i], [s, m] = n; if (m === tutti) { const L = []; for (let z = n; z[2]; z = z[2]) L.unshift(M.nomeP(z[2][0]) + M.nomeP(z[0])); return L; } M.b.set(b0); M.b[s0] = 0; T.forEach((t, j) => { M.b[t] = m >> j & 1 ? 0 : b0[t]; }); M.b[s] = p; const D = []; M.dove(s, t => D.push(t)); for (const t of D) { const j = T.indexOf(t), m2 = j >= 0 && !(m >> j & 1) ? m | 1 << j : m, k = t * 1024 + m2; if (visti.has(k)) continue; if (attento) { const x = M.b[t]; M.b[s] = 0; M.b[t] = p; let preso = false; T.forEach((u, h) => { if (!(m2 >> h & 1)) M.dove(u, z => { if (z === t) preso = true; }); }); M.b[t] = x; M.b[s] = p; if (preso) continue; } visti.add(k); Q.push([t, m2, n]); } } return null;
}
function raccogli(R, q, r) {
  const M = new R.Motore(R.VUOTA), P = M.posti(q.p), s = pick(r, P), C = [...new Set(P)].filter(t => t !== s); M.rimetti(q.p, s); for (let i = 0; i < q.q; i++) { const t = pick(r, C); if (M.b[t]) return null; M.rimetti(-pick(r, q.nem || R.comuni), t); } for (let i = 0; i < (q.amici || 0); i++) { const t = pick(r, C); if (!M.b[t]) M.rimetti(R.amico || 1, t); } const f = M.fen(), L = giro(R.Motore, f, q.attento, q.p); if (!L || L.length > q.q + (q.piu ?? 2) || L.length < q.q) return null;
  return { k: 'raccogli', p: q.p, f, n: L.length, sol: L.join(' '), attento: q.attento, t: `Prendi tutti i pezzi con ${R.ART[q.p]} in ${L.length} mosse: gli altri stanno fermi.${q.attento ? ' Non fermarti dove possono prenderti.' : ''}` };
}
