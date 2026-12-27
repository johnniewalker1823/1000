// Da una strada scritta a righe alla prossima mossa, da qualunque punto della partita. Serve alle prove e al consiglio finale.
import { cond } from './motore.js';
const leggi = t => { const L = [], voci = []; for (const r of t.split('\n')) { const s = r.trim(); if (!s) continue; if (s.startsWith('voce ')) { voci.push(...s.slice(5).split(' ')); continue; } const [l, m, f, se] = s.split('|').length > 3 || / \| /.test(s) ? s.split(' | ').map(x => x.trim()) : []; L.push({ l, m: m.split(' '), f: cond(f), se: cond(se) }); } return { L, voci }; };
// che cosa fare adesso: ['voce', b] | ['vai'|'usa'|'parla'|'guarda'|'con'|'unisci', …] | ['mappa', luogo] | null
export function guida(A, G, fin) {
  const P = leggi(A.comune + '\n' + A.strade[fin]);
  return st => {
    const s = st.s; if (s.menu) { const V = st.voci().map(v => v.b), v = P.voci.find(x => V.includes(x)); if (v) return ['voce', v]; const q = P.L.find(x => x.se(st) && !x.f(st)); if (q?.m[0] === 'parla' && V.includes(q.m[2])) return ['voce', q.m[2]]; return ['voce', V.find(x => /\.via$/.test(x) && x.startsWith(s.menu)) || V[0]]; }
    const q = P.L.find(x => x.se(st) && !x.f(st)); if (!q) return null; if (s.scena !== q.l) { const C = [[s.scena, null]], V = new Set([s.scena]), S0 = s.scena; for (const [l, m] of C) { s.scena = l; const U = st.uscite(); s.scena = S0; for (const [k, d] of Object.entries(U)) if (!V.has(d)) { V.add(d); if (d === q.l) return ['vai', m || k]; C.push([d, m || k]); } } return null; }
    const [v, a, b] = q.m; if (v === 'parla') return ['parla', a]; if (v === 'con') return ['con', b, a]; if (v === 'unisci') return ['unisci', a, b]; return [v, a];
  };
}
