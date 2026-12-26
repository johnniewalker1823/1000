// Per ripicca. L'italiano sta in testi/it1-3.js (formato di js/romanzo.js); le altre lingue in testi/<lingua>1-3.js: stesse scene, una riga per ogni riga che si legge, nello stesso ordine.
import it1 from './testi/it1.js'; import it2 from './testi/it2.js'; import it3 from './testi/it3.js';
import en from './testi/en.js'; import de from './testi/de.js'; import ru from './testi/ru.js'; import zh from './testi/zh.js';
export { voci } from './testi/voci.js';
const scene = t => { const S = {}; let v; for (const r of t.split('\n')) if (r[0] === '#') v = S[r.slice(1).trim()] = []; else if (r.trim() && !r.startsWith('//')) v.push(r.trim()); return S; };
const siLegge = r => { r = r.replace(/^\[[^\]]+\]\s*/, ''); return /^[?!]/.test(r) || /^([\wàèéìòù]*)(\/\w*)?\s*:/.test(r); };
export function unisci(it, L) { const S = Object.fromEntries(Object.entries(L).map(([l, t]) => [l, scene(t)])), O = []; let id, k = 0;
  for (const r of it.split('\n')) { O.push(r); if (r[0] === '#') { id = r.slice(1).trim().split(/\s+/)[0]; k = 0; } else if (r.trim() && !r.startsWith('//') && siLegge(r)) { for (const l in S) if (S[l][id]?.[k]) O.push(`  ${l} ${S[l][id][k]}`); k++; } }
  return O.join('\n'); }
export const italiano = it1 + it2 + it3;
export default unisci(italiano, { en, de, ru, zh });
