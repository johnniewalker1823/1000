// Secondo lavoratore: crea esercizi nuovi mentre si gioca, senza rallentare la scacchiera.
import { cerca } from './creatattica.js'; import { rng } from './util.js';
onmessage = e => { try { postMessage(cerca(rng(e.data.seme), Date.now() + e.data.ms, 1.3)); } catch { postMessage([]); } };
