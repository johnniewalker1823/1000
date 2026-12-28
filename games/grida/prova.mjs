// node games/grida/prova.mjs [partite]: chi vince contro i commercianti del telefono
import * as R from './regole.js';
const M = +process.argv[2] || 300, SOLO = process.argv[3], dado = s => { const f = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = f() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }; return f; };
const norma = p => { const t = p.reduce((a, x) => a + x, 0); return p.map(x => x / t); };
const senza = (m, p) => { p[m.lett[0]] = 0; return norma(p); };
const PILOTI = {
  fermo: () => 0,
  caso: (m, r) => { const s = r() * 4 | 0; return r() < .5 ? R.compra(m, 0, s) : R.vende(m, 0, s); },
  vendetutto: m => { for (let s = 0; s < 4; s++) if (m.comp[s]?.p >= 5 && R.vende(m, 0, s)) return; },
  mano: (m, r) => R.agisce(m, 0, r, 'uomo', 'medio', senza(m, R.probabile(m.C0[0]))),
  conta: (m, r) => R.agisce(m, 0, r, 'uomo', 'medio', senza(m, R.probabile(R.viste(m, 0)))),
  // conta e guarda anche che cosa gli altri pagano di più
  legge: (m, r) => { const p = senza(m, R.probabile(R.viste(m, 0))); return R.agisce(m, 0, r, 'uomo', 'medio', norma(p.map((x, s) => x ** .75 * (m.prz[s] || 4) ** 1.7))); },
};
export function partita(chi, N, lv, seme, mani = 4) {
  const r = dado(seme), modi = [null, ...R.sorteggia(r, N - 1)]; let soldi = Array(N).fill(350), sc = 0; for (let h = 0; h < mani; h++) { const m = R.nuovaMano(r, N, soldi); let q = 3; while (m.t > 0) { R.passa(m, .25, r, modi, lv); q -= .25; if (q <= 0) { q = 2.2 + r() * 1.6; PILOTI[chi](m, r, modi); } } const c = R.conto(m); soldi = m.soldi.map((x, i) => x + c.inc[i]); sc += m.scambi; }
  return { soldi, modi, sc: sc / mani };
}
for (const N of process.argv[4] ? [+process.argv[4]] : [5, 4]) for (const lv of process.argv[5] ? [process.argv[5]] : Object.keys(R.LIV)) { const st = {}; let o = `${N} ${lv}`; for (const chi of Object.keys(PILOTI)) { if (SOLO && chi !== SOLO) continue; let w = 0, g = 0, sc = 0; for (let i = 0; i < M; i++) { const p = partita(chi, N, lv, i * 77 + 5); w += p.soldi[0] >= Math.max(...p.soldi); g += p.soldi[0] - 350; sc += p.sc; if (chi === 'fermo') p.modi.forEach((q, j) => q && ((st[q] ??= [0, 0])[0]++, st[q][1] += p.soldi[j] - 350)); } o += ` | ${chi} ${(w / M * 100).toFixed(0)}% ${(g / M).toFixed(0)} (${(sc / M).toFixed(0)})`; } console.log(o); console.log('   ', Object.entries(st).map(([k, v]) => k + ' ' + (v[1] / v[0]).toFixed(0)).join('  ')); }
