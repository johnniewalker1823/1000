// L'avversario pensa in un filo a parte, così il tavolo non si ferma.
import './carte.js'; import { pensa, TEMPO } from './ia.js'; import { leggi } from './lettore.js'; import { registra } from './motore.js';
onmessage = e => { if (e.data.defs) { for (const r of e.data.defs) registra(leggi(r)); return; } const { id, s, liv, ms } = e.data; TEMPO.ms = ms || 450; let r; try { r = pensa(s, liv); } catch (x) { r = null; } postMessage({ id, r }); };
