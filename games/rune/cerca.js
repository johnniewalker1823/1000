// Cerca soluzioni di una stanza provando incantesimi e tenendo da parte le situazioni più avanti. Serve alle prove e alle stanze generate sul telefono.
import { Mondo, modo, rifai } from './mondo.js'; import { RUNE } from './rune.js';
export const caso = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const chiave = L => [...new Set(L.map(x => modo(x[0])))].sort().join(',');
// toglie gli incantesimi che non sono serviti
export function pulita(st, L) { for (let i = 0; i < L.length && L.length > 1; i++) { const Q = L.filter((_, k) => k !== i); if (rifai(st, Q).fatta) { L = Q; i--; } } return L; }
export function cerca(st, note, { passi = 3, ms = 3000, quante = 12, seme = 1, abbastanza = 99, tetto = 1e9 } = {}) {
  const r = caso(seme), pk = a => a[r() * a.length | 0], di = g => note.filter(n => RUNE[n].g === g), cose = di('cosa'), az = ['', '', ...di('azione')], fo = ['', '', '', ...di('forma').filter(x => x !== 'passaggio')], mi = ['', '', '', ...di('misura').filter(x => x === 'grande')], T = new Map(), t0 = Date.now(), W0 = new Mondo(st); let n = 0, pool = [{ w: W0, L: [], p: W0.avanti(), n: 0 }]; const p0 = pool[0];
  while (Date.now() - t0 < ms && n < tetto && T.size < abbastanza) {
    n++; const q = r() < .4 ? p0 : pool.reduce((a, b) => b.p - b.n * .02 + r() * 1.5 > a.p - a.n * .02 + r() * 1.5 ? b : a); q.n++; const w = q.w.copia(), P = []; for (const x of [...w.S, ...w.O]) { const [a, b] = [x.x + x.w / 2, x.y + x.h / 2]; P.push([a, b], [a, x.y - 2], [x.x - 1.5, b], [x.x + x.w + 1.5, b], [a, x.y - 6], [a, x.y + x.h + .5]); } for (let i = 0; i < 24; i++) P.push([2 + r() * 36, 2 + r() * 20]); const vis = P.filter(p => w.vede(...p)); if (!vis.length) continue;
    const R = [pk(az), pk(cose), pk(fo), pk(mi)].filter(Boolean), a = pk(vis).map(x => +x.toFixed(1)), b = r() < .62 ? pk(P).map(x => +x.toFixed(1)) : null; if (w.lancia(R, a, b, 1)) continue; w.corri(300); const L = [...q.L, [R, ...a, ...(b || [null, null]), 1]]; if (w.persa) continue;
    if (w.fatta) { const v = pulita(st, L); if (!rifai(st, v).fatta) continue; const k = chiave(v), x = T.get(k); if (!x || x.length > v.length) T.set(k, v); continue; }
    if (L.length < passi && w.fatti.size && !(w.fatti.size === 1 && w.fatti.has('poco'))) { pool.push({ w, L, p: w.avanti() - L.length * .15, n: 0 }); if (pool.length > quante * 3) pool = pool.sort((a, b) => b.p - a.p).slice(0, quante * 2); }
  } return { T, n };
}
