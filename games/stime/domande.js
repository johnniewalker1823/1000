// Tutte le domande. dom() completa quello che manca, anche alle domande create sul telefono.
import { ITALIA } from './domande1.js';
import { ITALIA2 } from './domande1b.js';
import { MONDO } from './domande2.js';
export const D = [...ITALIA.map(q => ({ ...q, it: 1 })), ...ITALIA2.map(q => ({ ...q, it: 1 })), ...MONDO];
const COL = ['#6cc4ff', '#ffc84a', '#5fe0b0', '#ff8fb8', '#d9b8ff'];
export function dom(q) {
  if (q.pronta) return q; const f = q.fi || q.p?.f || q.S[0].P.find(p => !p.def).f;
  const veste = P => P.map((p, i) => ({ ...p, o: p.o || '×', f: p.f || 'magnifying-glass', c: p.c || COL[i % 5] }));
  return { ...q, pronta: 1, fi: f, p: { f, c: COL[0], ...q.p }, S: q.S.map(s => ({ ...s, P: veste(s.P) })), X: (q.X || []).map(s => ({ ...s, P: veste(s.P) })) };
}
