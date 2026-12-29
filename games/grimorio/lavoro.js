// L'avversario pensa in un filo a parte, così il tavolo non si ferma.
import './carte.js'; import { pensa, TEMPO } from './ia.js'; import { leggi } from './lettore.js'; import { registra } from './motore.js';
import { crea } from './rompicapi.js'; import { CARTE } from './carte.js';
const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
onmessage = e => { if (e.data.crea !== undefined) { const r = semi(e.data.crea); for (let i = 0; i < 1e5; i++) { let p = null; try { p = crea(r, CARTE, 1 + i % 3); } catch { p = null; } if (p) postMessage({ p }); } return; } if (e.data.defs) { for (const r of e.data.defs) registra(leggi(r)); return; } const { id, s, liv, ms } = e.data; TEMPO.ms = ms || 450; let r; try { r = pensa(s, liv); } catch (x) { r = null; } postMessage({ id, r }); };
