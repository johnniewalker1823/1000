// Quanti incantesimi per volta: senza limite in facile; in medio e difficile quelli della strada più corta più qualcuno per provare
import SOL from './soluzioni.js';
export const minimo = st => Math.min(...(SOL[st.id] || [[1, 2, 3]]).map(L => L.length));
export const limite = (st, liv, n = minimo(st)) => liv === 0 ? 99 : n + (liv === 1 ? 4 : 2);
// quanti modi diversi chiede un esame
export const MODI_ESAME = [1, 2, 3];
