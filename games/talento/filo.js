// La partita si pensa in un filo a parte, mossa dopo mossa: la scacchiera che si guarda resta fluida.
import { gioca } from './mente.js';
self.onmessage = e => { const { H, bi, ne, o } = e.data; gioca(H, bi, ne, o, x => self.postMessage(x)); };
