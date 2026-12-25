// Problemi di Go sempre nuovi, verificati: una sola prima mossa giusta, nessuna dipendenza dal ko. Lo usano tools/go/problemi.mjs e il telefono (come lavoro in disparte).
// Un problema: [posizione 9×9 (81 lettere . X O), chi muove 1|2, tipo, pietra in gioco, prima mossa, mosse, difficoltà]
// tipi: cattura (prendi), salva (metti in salvo), uccidi e vivi (due occhi)
import { esegui } from './gopensa.js'; import { Go } from './go.js';
const N = 9, vic = i => { const x = i % 9, L = []; if (x) L.push(i - 1); if (x < 8) L.push(i + 1); if (i > 8) L.push(i - 9); if (i < 72) L.push(i + 9); return L; };
const catt = (b, p, c, pf, lim = 60000) => esegui({ k: 'cattura', n: N, b, p, c, pf, lim }), vita = (b, p, c, z, lim = 120000) => esegui({ k: 'vita', n: N, b, p, c, z, lim });
export const metti = (b, i, c) => { const g = new Go(N); g.b = b.slice(); g.st = [g.fir()]; const pr = g.fa(i, c); return pr && { b: g.b, pr }; };
// la mossa giusta è una sola?
export async function unica(b, c, giusta, vale, prova) { for (const i of prova) { if (i === giusta) continue; const x = metti(b, i, c); if (!x) continue; const r = await vale(x.b); if (r !== false) return false; } return true; }
const intorno = (G, P, k) => { let S = new Set(P); for (let j = 0; j < k; j++) for (const i of [...S]) for (const q of vic(i)) S.add(q); return [...S].filter(i => !G.b[i]); };
// la stessa figura girata o specchiata è lo stesso problema
const GIRI = Array.from({ length: 8 }, (_, k) => Array.from({ length: 81 }, (_, i) => { let x = i % 9, y = Math.floor(i / 9); if (k & 1) x = 8 - x; if (k & 2) y = 8 - y; if (k & 4) [x, y] = [y, x]; return y * 9 + x; }));
export function gira(q, k, inv) { const G = GIRI[k], T = []; for (let i = 0; i < 81; i++) { const c = q[0][i]; T[G[i]] = inv && c !== '.' ? c === 'X' ? 'O' : 'X' : c; } const x = [T.join(''), inv ? 3 - q[1] : q[1], q[2], G[q[3]], G[q[4]], q[5], q[6]]; if (q[7]) x.push(q[7].map(i => G[i])); return x; }
export const firma = q => { let b = null; for (let k = 0; k < 8; k++) { const x = gira(q, k, q[1] === 2), zz = x[7] && new Set(x[7]); if (zz) for (const i of x[7]) vic(i).forEach(j => zz.add(j)); const s = x[2] + x[4] + (zz ? [...x[0]].map((c, i) => zz.has(i) ? c : '').join('') + [...zz].sort((a, b) => a - b).join() : x[0]); if (!b || s < b) b = s; } return b; };
// quanto è difficile: conta le mosse, se la prima è già un «atari», e quante partite provate servono al motore per accorgersene
async function voto(b, c, giusta, mosse) { let q = 0; for (const [k, sim] of [60, 300, 1500].entries()) { const r = await esegui({ k: 'stima', n: N, b, c, sim, ms: 9e9, komi: 0 }); if (r.L[0]?.i !== giusta) q = k + 1; } return Math.round(500 + mosse * 170 + q * 230 + (Math.random() - .5) * 60); }
// ---- da una partita: chi può prendere che cosa?
export async function daPartita(r = Math.random) {
  const g = new Go(N), L = [], fine = 14 + Math.floor(r() * 34); while (g.H.length < fine) { const c = g.H.length % 2 + 1, x = await esegui({ k: 'scegli', n: N, H: g.H, c, sim: 60 + Math.floor(r() * 200), caso: .9, svista: .12, ms: 9e9, nopassa: 1 }); if (x.i < 0 || !g.fa(x.i, c)) break;
    if (g.H.length < 10) continue; const vis = new Set(); for (let p = 0; p < 81; p++) { if (!g.b[p] || vis.has(p)) continue; const G = g.gruppo(p); G.P.forEach(i => vis.add(i)); if (G.R.length < 2 || G.R.length > 4 || r() < .4) continue; const d = g.b[p], a = 3 - d, b = g.b.slice();
      const A = await catt(b, p, a, 5); if (A.r !== 1) continue; const D = await catt(b, p, d, 5); let pf = 5; while (pf > 1 && (await catt(b, p, a, pf - 1)).r === 1) pf--; const Z = intorno(g, G.P, 2);
      const gia = k => L.some(q => q[2] === k); if (pf >= 2 && A.m >= 0 && !gia('cattura') && await unica(b, a, A.m, async x => x[p] !== d ? true : (await catt(x, p, d, 7)).r !== 0, Z)) L.push([g.testo(), a, 'cattura', p, A.m, pf, 0]);
      if (D.r === 0 && D.m >= 0 && !gia('salva') && G.P.length > 1 && !(G.R.length === 1) && await unica(b, d, D.m, async x => (await catt(x, p, a, 5)).r !== 1, Z)) { const x = metti(b, D.m, d); if (x && (await catt(x.b, p, a, 7)).r === 0) L.push([g.testo(), d, 'salva', p, D.m, Math.max(2, pf), 0]); }
      if (L.length > 1) { for (const q of L) q[6] = await voto(new Go(N, q[0]).b, q[1], q[4], q[5]); return L; } } }
  for (const q of L) q[6] = await voto(new Go(N, q[0]).b, q[1], q[4], q[5]); return L;
}
// ---- vita e morte: un gruppo chiuso in un angolo o su un lato, il resto della tavola è di chi attacca
export async function vitaMorte(r = Math.random) {
  const ang = r() < .6, x0 = ang ? 0 : 1 + Math.floor(r() * 3), dent = new Set(), W = 3 + Math.floor(r() * 3), H = 1 + Math.floor(r() * 2.4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (y === 0 || r() < .75) dent.add(y * 9 + x0 + x); const zona = new Set(dent), muro = new Set(); for (const i of dent) for (const q of vic(i)) if (!dent.has(q)) muro.add(q); for (const i of [...dent]) { const x = i % 9; for (const [dx, dy] of [[1, 1], [-1, 1]]) { const X = x + dx, Y = Math.floor(i / 9) + dy; if (X >= 0 && X < 9 && Y < 9) { const q = Y * 9 + X; if (!dent.has(q) && r() < .5) muro.add(q); } } }
  const d = r() < .5 ? 1 : 2, a = 3 - d, b = new Uint8Array(81), fuori = new Set(); for (const i of muro) b[i] = d; for (const i of [...muro, ...zona]) for (const q of vic(i)) if (!muro.has(q) && !zona.has(q)) fuori.add(q); for (const i of fuori) b[i] = a;
  // attorno, chi attacca è al sicuro: una seconda fila con due occhi
  const oltre = new Set(); for (const i of fuori) for (const q of vic(i)) if (!b[q] && !zona.has(q)) oltre.add(q); for (const i of oltre) if (r() < .42) b[i] = a;
  // qualche pietra già dentro, e qualche buco nel muro
  for (const i of zona) { const t = r(); if (t < .13) b[i] = a; else if (t < .24) b[i] = d; } const M = [...muro].filter(i => vic(i).some(q => zona.has(q))); if (r() < .55 && M.length) { const i = M[Math.floor(r() * M.length)]; b[i] = 0; zona.add(i); }
  const g = new Go(N); g.b = b; const V = new Set(); for (let i = 0; i < 81; i++) if (b[i] && !V.has(i)) { const G = g.gruppo(i); G.P.forEach(q => V.add(q)); if (!G.R.length) return []; if (b[i] === a && !zona.has(i) && G.R.length < 4) return []; }
  const m = [...muro].filter(i => b[i]), gr = m.map(i => g.gruppo(i).P).sort((x, y) => y.length - x.length)[0]; if (!gr || gr.length < 4) return []; const p = gr[0], Z = [...zona].filter(i => !b[i]).concat([...zona].filter(i => b[i])); for (const q of g.gruppo(p).R) if (!Z.includes(q)) Z.push(q); if (Z.length < 3 || Z.length > 11) return [];
  const A = await vita(b, p, a, Z), D = await vita(b, p, d, Z); if (A.r !== 1 || D.r !== 0) return []; const L = [], vuoti = Z.filter(i => !b[i]);
  if (!A.nessuna && A.m >= 0 && await unica(b, a, A.m, async x => { const q = (await vita(x, p, d, Z)); return q.r !== 0; }, vuoti)) L.push([g.testo(), a, 'uccidi', p, A.m, 0, 0, Z]);
  if (!D.nessuna && D.m >= 0 && await unica(b, d, D.m, async x => { const q = (await vita(x, p, a, Z)); return q.r !== 1; }, vuoti)) L.push([g.testo(), d, 'vivi', p, D.m, 0, 0, Z]);
  if (!L.length) return []; const q = L[Math.floor(r() * L.length)], ps = q[2] === 'uccidi' ? A.passi : D.passi; q[5] = Math.max(1, Math.min(6, Math.round(Math.log2(ps + 1) / 1.7))); q[6] = await voto(b, q[1], q[4], q[5]); return [q];
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = async e => { const t0 = performance.now(), L = []; while (performance.now() - t0 < e.data.ms && L.length < 6) L.push(...(await (Math.random() < .3 ? daPartita() : vitaMorte())).map(q => gira(q, Math.floor(Math.random() * 8)))); postMessage(L); };
