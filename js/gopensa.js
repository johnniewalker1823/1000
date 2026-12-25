// Il motore di Go (tools/go/go.c) visto da JavaScript. Le richieste arrivano da js/go.js.
import testo from './gowasm.js';
let E, F, I; export const pronto = (async () => { const { instance } = await WebAssembly.instantiate(Uint8Array.from(atob(testo), c => c.charCodeAt(0)), {}); E = instance.exports; E.avvia(); E.seme(Math.random() * 1e9 | 0); F = new Float32Array(E.memory.buffer, E.uscita(), 2048); I = new Uint8Array(E.memory.buffer, E.ingresso(), 8192); return E; })();
const S = 21; export const P = (i, n) => i < 0 ? 0 : (Math.floor(i / n) + 1) * S + i % n + 1, Q = (p, n) => p <= 0 ? -1 : (Math.floor(p / S) - 1) * n + p % S - 1;
// posizione: b (pietre già ferme) e poi le mosse H [[i, colore]…]
export function monta(n, b, H = []) { E.nuova(n); if (b) for (let i = 0; i < n * n; i++) if (b[i] === 1 || b[i] === 2) E.gioca(P(i, n), b[i]); for (const [i, c] of H) E.gioca(P(i, n), c); }
function cerca(sim, ms) { const t = performance.now(); let s = 0; do s = E.cerca(Math.min(sim - s, 60)); while (s < sim && performance.now() - t < ms); return s; }
function mosse(n) { const k = E.esito(), L = []; for (let j = 0; j < k; j++) L.push({ i: Q(F[j * 3], n), v: F[j * 3 + 1], w: F[j * 3 + 2] }); return L.sort((a, b) => b.v - a.v); }
const campo = n => Array.from({ length: n * n }, (_, i) => Math.round(F[1200 + P(i, n)] * 100) / 100);
const zona = (Z, n) => { Z.forEach((i, k) => { const p = P(i, n); I[k * 2] = p & 255; I[k * 2 + 1] = p >> 8; }); return Z.length; };
export async function esegui(q) {
  await pronto; const { k, n, b, H, c, komi = 7.5, sim = 1000, ms = 1000 } = q;
  if (k === 'serie') { const V = []; for (let i = 0; i <= H.length; i++) { monta(n, b, H.slice(0, i)); const cc = i < H.length ? H[i][1] : 3 - H[i - 1][1]; E.prepara(komi, cc); cerca(sim, ms); const L = mosse(n); V.push({ nero: F[1191], punti: F[1190], best: L[0]?.i ?? -1, L: L.slice(0, 3) }); } return V; }
  monta(n, b, H);
  // sceglie una mossa: sim = quanto riflette, caso = quanto si distrae, svista = quante volte gioca vicino senza leggere
  if (k === 'scegli') { E.stile(...(q.st || [1, 1, 1])); E.prepara(komi, c); cerca(sim, ms); let L = mosse(n); const p0 = F[1190], w0 = F[1191], C = campo(n); E.stile(1, 1, 1); const quasi = H.length > n * n * .45, risp = { nero: w0, punti: p0, campo: C }; if (!L.length) return { i: -1, ...risp };
    // verso la fine: se passare non costa niente, passa
    const incerti = C.filter(v => Math.abs(v) < .5).length; if (quasi && !q.nopassa && (incerti <= n / 3 || H.length > n * n)) { const pr = v => { E.prepara(komi, v); cerca(Math.max(1200, Math.min(sim, 3000)), ms / 2); E.esito(); return F[1190]; }, a = pr(c); monta(n, b, [...H, [-1, c]]); const d = pr(3 - c), perde = c === 1 ? a - d : d - a; if (perde < .9 || L[0].i < 0) return { i: -1, ...risp }; }
    // abbandona solo chi è senza speranza
    const w = c === 1 ? w0 : 1 - w0; if (H.length > n * n * .4 && (w < .04 || (c === 1 ? -p0 : p0) > n * n * .45) && sim > 60 && !q.nopassa) return { i: -1, resa: true, ...risp };
    L = L.filter(x => x.i >= 0 || !quasi).filter(x => x.i >= 0); if (!L.length) return { i: -1, ...risp }; let x = L[0]; if (q.svista && Math.random() < q.svista) x = L[Math.min(L.length - 1, 1 + Math.floor(Math.random() * 6))]; else if (q.caso) { const V = L.map(z => z.v ** (1 / q.caso)), s = V.reduce((a, b) => a + b, 0); let u = Math.random() * s; for (let i = 0; i < V.length; i++) if ((u -= V[i]) <= 0) { x = L[i]; break; } } return { i: x.i, ...risp }; }
  if (k === 'mossa' || k === 'stima') { const s = q.st || [1, 1, 1]; E.stile(...s); E.prepara(komi, c); const fatte = cerca(sim, ms), L = mosse(n), C = campo(n); E.stile(1, 1, 1); return { L: L.slice(0, 30), nero: F[1191], punti: F[1190], campo: C, fatte }; }
  if (k === 'vita') { E.scorda(); const r = E.vita(zona(q.z, n), P(q.p, n), c, q.lim || 400000); return { r, m: Q(F[0], n), m2: Q(F[1], n), passa: F[0] === 0, nessuna: F[0] === -1, passi: F[2] }; }
  if (k === 'cattura') { E.scorda(); const r = E.cattura(P(q.p, n), c, q.pf || 5, q.lim || 200000); return { r, m: Q(F[0], n) }; }
  // problemi: l'altro risponde nel modo che minaccia di più. tipo cattura/uccidi: chi gioca vuole prendere p; salva/vivi: vuole tenerlo. i = -1: non c'è più niente da minacciare
  if (k === 'risposta') { const { tipo, p, z } = q, prende = tipo === 'cattura' || tipo === 'uccidi', vm = tipo === 'uccidi' || tipo === 'vivi', d = b[p], io = 3 - c, val = (g, chi) => { if (g.b[p] !== d) return [1, 0]; monta(n, g.b); if (vm) { E.scorda(); const r = E.vita(zona(z, n), P(p, n), chi, 60000); return [r % 10, F[2]]; } E.scorda(); for (let pf = 1; pf < 8; pf++) { const r = E.cattura(P(p, n), chi, pf, 30000); if (r === 1) return [1, pf]; } return [0, 9]; };
    const { Go } = await import('./go.js'), g0 = new Go(n); g0.b = Uint8Array.from(b); g0.st = [g0.fir()]; const S = new Set(vm ? z : []); if (!vm) { let G = new Set(g0.gruppo(p).P); for (let j = 0; j < 2; j++) for (const i of [...G]) for (const v of g0.vicini(i)) G.add(v); G.forEach(i => S.add(i)); } let best = { i: -1, v: -1 }; for (const m of S) { if (g0.b[m]) continue; const x = g0.prova(m, c); if (!x) continue; const g = { b: x.b }, giu = val(g, io); if (giu[0] !== (prende ? 1 : 0)) continue; const ancora = val(g, c); if (ancora[0] === (prende ? 1 : 0)) continue; const v = giu[1] + (x.pr.length ? 2 : 0); if (v > best.v) best = { i: m, v }; } return best; }
  if (k === 'scala') { const r = E.presa(P(q.p, n), q.att); return { r: r >= 1000, m: Q(r % 1000, n) }; }
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = async e => { let r = null; try { r = await esegui(e.data); } catch (x) { console.error(x); } postMessage({ id: e.data.id, r }); };
