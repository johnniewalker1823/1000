// L'avversario pensa in un filo a parte, così il tavolo non si ferma.
import './carte.js'; import { pensa, TEMPO } from './ia.js';
onmessage = e => { const { id, s, liv, ms } = e.data; TEMPO.ms = ms || 450; let r; try { r = pensa(s, liv); } catch (x) { r = null; } postMessage({ id, r }); };
