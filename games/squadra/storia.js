// Serra e Molina. Sei puntate, una per file. L'italiano sta in testi/p1-p6.js (formato di js/romanzo.js); i nomi e i testi degli indizi in testi/indizi.js.
// Le altre lingue: testi/<lingua>1-6.js con le stesse scene, una riga per ogni riga che si legge, nello stesso ordine (come games/ripicca), da passare a unisci.
import p1 from './testi/p1.js'; import p2 from './testi/p2.js'; import p3 from './testi/p3.js'; import p4 from './testi/p4.js'; import p5 from './testi/p5.js'; import p6 from './testi/p6.js';
const scene = t => { const S = {}; let v; for (const r of t.split('\n')) if (r[0] === '#') v = S[r.slice(1).trim()] = []; else if (r.trim() && !r.startsWith('//')) v.push(r.trim()); return S; };
const siLegge = r => { r = r.replace(/^\[[^\]]+\]\s*/, ''); return /^[?!]/.test(r) || /^([\wàèéìòù]*)(\/\w*)?\s*:/.test(r); };
export function unisci(it, L) { const S = Object.fromEntries(Object.entries(L).map(([l, t]) => [l, scene(t)])), O = []; let id, k = 0;
  for (const r of it.split('\n')) { O.push(r); if (r[0] === '#') { id = r.slice(1).trim().split(/\s+/)[0]; k = 0; } else if (r.trim() && !r.startsWith('//') && siLegge(r)) { for (const l in S) if (S[l][id]?.[k]) O.push(`  ${l} ${S[l][id][k]}`); k++; } }
  return O.join('\n'); }
export const italiano = p1 + p2 + p3 + p4 + p5 + p6;
export const LINGUE = {}; // quando ci sono: { en, de, ru, zh }
export const voci = {};
export default unisci(italiano, LINGUE);
