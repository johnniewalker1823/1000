// node games/bolla/prova.mjs [partite] [capitolo] [livello]: chi arriva primo contro le persone del telefono
import * as R from './regole.js';
const { max, min, ceil } = Math, M = +process.argv[2] || 60;
export const dado = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const tutto = m => -min(max(0, m.az[0] - m.promessi[0]), R.maxVende(m, 0)), C = (m, d = 0) => R.maxCompra(m, 0, d), esce = (m, z, si) => { if (si) z.via = 1; return z.via ? tutto(m) : C(m); };
export const PILOTI = {
  fermo: () => 0,
  caso: (m, z, r) => { const k = r() * 3 | 0; return k === 0 ? 0 : k === 1 ? ceil(r() * R.maxCompra(m, 0)) : -ceil(r() * R.maxVende(m, 0)); },
  infondo: (m, z) => C(m),
  infondodebito: (m, z) => C(m, 1),
  turno5: (m, z) => esce(m, z, m.t >= 5), turno6: (m, z) => esce(m, z, m.t >= 6), turno7: (m, z) => esce(m, z, m.t >= 7), turno8: (m, z) => esce(m, z, m.t >= 8), turno9: (m, z) => esce(m, z, m.t >= 9), turno11: (m, z) => esce(m, z, m.t >= 11),
  meta: (m, z) => esce(m, z, R.ricco(m, 0) >= 150), raddoppia: (m, z) => esce(m, z, R.ricco(m, 0) >= 200), prezzo2: (m, z) => esce(m, z, m.P >= 20),
  primocalo: (m, z) => esce(m, z, m.st.length && m.st.at(-1).P2 < m.st.at(-1).P),
discreto: (m, z) => { const s = R.segnali(m, 0); return esce(m, z, m.st.length > 1 && s.porta && (s.pari || s.soglia) || m.nov === 'fuori0'); },
  bravo: (m, z) => { const d = R.pericolo(m, 0); if (d >= 1 || z.via && d > .35) { z.via = 1; return tutto(m); } z.via = 0; return C(m); },
  mago: (m, z, r) => R.immagina(m, 0, r, 16),
};
export function bolla(r, cap, modi, pil, lib) { const m = R.nuova(r, cap, 4, lib), z = {}; while (m.fase !== 'scoppio') { R.turno(m, r); let i; while ((i = R.tocca(m)) >= 0) R.agisci(m, i, i ? R.decide(m, i, modi[i - 1], r) : pil(m, z, r)); R.chiudi(m, r); if (m.t > 60) throw 'infinita'; } return m; }
if (import.meta.main ?? process.argv[1].endsWith('prova.mjs')) for (const cap of process.argv[3] ? [+process.argv[3]] : [0, 1, 2, 3, 4, 5]) for (const lv of process.argv[4] ? [process.argv[4]] : Object.keys(R.LIV)) {
  let o = [], T = [], X = []; for (const k in PILOTI) { let w = 0, s2 = 0, g = 0; for (let n = 0; n < M; n++) { const r = dado(n * 77 + 5), modi = R.sorteggia(r, lv, cap), S = [0, 0, 0, 0]; for (let b = 0; b < 2; b++) { const m = bolla(r, cap, modi, PILOTI[k]); m.fin.forEach((x, i) => S[i] += x); if (k === 'fermo') { T.push(m.t); X.push(m.cima); } } const meglio = S.filter((x, i) => i && x >= S[0]).length; w += !meglio; s2 += meglio < 2; g += S[0] / 2; } o.push(`${k} ${(w / M * 100).toFixed(0)}% (${(s2 / M * 100).toFixed(0)}%) ${(g / M).toFixed(0)}`); }
  const q = (A, p) => A.sort((a, b) => a - b)[A.length * p | 0]; console.log(`\n== ${R.CAP[cap].id} ${lv} · turni ${q(T, .05)}/${q(T, .5)}/${q(T, .95)} cima ${q(X, .05)}/${q(X, .5)}/${q(X, .95)}\n` + o.join(' · '));
}
