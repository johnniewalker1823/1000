// Serra e Molina. Sei puntate, una per file. L'italiano sta in testi/p1-p6.js (formato di js/romanzo.js); i nomi e i testi degli indizi in testi/indizi.js.
// Le altre lingue: testi/en.js, de.js, ru.js, zh.js con le stesse scene, una riga per ogni riga che si legge, nello stesso ordine (come games/ripicca); il senso delle parole in testi/voci.js.
// Taccuino, domande e scritte del gioco nelle altre lingue: testi/scritte.js.
import p1 from './testi/p1.js'; import p2 from './testi/p2.js'; import p3 from './testi/p3.js'; import p4 from './testi/p4.js'; import p5 from './testi/p5.js'; import p6 from './testi/p6.js';
import en from './testi/en.js'; import de from './testi/de.js'; import ru from './testi/ru.js'; import zh from './testi/zh.js';
export { voci } from './testi/voci.js';
const scene = t => { const S = {}; let v; for (const r of t.split('\n')) if (r[0] === '#') v = S[r.slice(1).trim()] = []; else if (r.trim() && !r.startsWith('//')) v.push(r.trim()); return S; };
const siLegge = r => { r = r.replace(/^\[[^\]]+\]\s*/, ''); return /^[?!]/.test(r) || /^([\wàèéìòù]*)(\/\w*)?\s*:/.test(r); };
export function unisci(it, L) { const S = Object.fromEntries(Object.entries(L).map(([l, t]) => [l, scene(t)])), O = []; let id, k = 0;
  for (const r of it.split('\n')) { O.push(r); if (r[0] === '#') { id = r.slice(1).trim().split(/\s+/)[0]; k = 0; } else if (r.trim() && !r.startsWith('//') && siLegge(r)) { for (const l in S) if (S[l][id]?.[k]) O.push(`  ${l} ${S[l][id][k]}`); k++; } }
  return O.join('\n'); }
export const italiano = p1 + p2 + p3 + p4 + p5 + p6;
export const LINGUE = { en, de, ru, zh };
export default unisci(italiano, LINGUE);
