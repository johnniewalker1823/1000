// Che cosa vale come risposta giusta nella Scuola di Go: decide la regola, non un elenco scritto a mano.
import { Go, LETT } from './go.js';
export const punto = (s, n) => (n - +s.slice(1)) * n + LETT.indexOf(s[0].toUpperCase());
const con = (G, b) => { const g = new Go(G.n); g.b = b; g.st = [g.fir()]; return g; };
// G prima della mossa, i dove si gioca, c chi. Vero, falso, oppure una promessa quando bisogna leggere. leggi = pensaGo o esegui
export function buona(G, i, c, f, leggi) {
  const n = G.n, [k, ...A] = f.split(' '), P = x => punto(x, n), r = G.prova(i, c); if (!r) return false; const H = con(G, r.b), a = 3 - c;
  if (k === 'solo') return A[0].split('/').some(x => P(x) === i); if (k === 'presa') return r.pr.includes(P(A[0]));
  if (k === 'respiri') return H.b[P(A[0])] === c && H.gruppo(P(A[0])).R.length >= +A[1]; if (k === 'unisci') return H.gruppo(P(A[0])).P.includes(P(A[1]));
  if (k === 'doppio') { const z = new Set(H.vicini(i).filter(q => H.b[q] === a && H.gruppo(q).R.length === 1).map(q => Math.min(...H.gruppo(q).P))); return z.size > 1 && H.gruppo(i).R.length > 1; }
  if (k === 'dividi') { const x = P(A[0]), y = P(A[1]); if (H.gruppo(i).R.length < 2) return false; for (let j = 0; j < n * n; j++) { const q = H.prova(j, a); if (q && con(H, q.b).gruppo(x).P.includes(y)) return false; } return true; }
  if (k === 'cattura' || k === 'salva') { const p = P(A[0]), d = G.b[p]; if (H.b[p] !== d) return k === 'cattura'; return leggi({ k: 'cattura', n, b: H.b, p, c: a, pf: 7 }).then(q => q.r === (k === 'cattura' ? 1 : 0)); }
  if (k === 'vivi' || k === 'uccidi') { const p = P(A[0]), z = A.slice(1).map(P); if (H.b[p] !== G.b[p]) return k === 'uccidi'; return leggi({ k: 'vita', n, b: H.b, p, c: a, z }).then(q => q.r === (k === 'uccidi' ? 1 : 0)); }
  throw new Error(f);
}
