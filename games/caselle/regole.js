// Regole senza disegno, si provano con node (prova.mjs). Fonte del meccanismo: voce «Jeopardy!» di Wikipedia in inglese e guide al regolamento del programma:
//  · sei argomenti per cinque valori; si legge la risposta e chi prenota dice la domanda; giusto somma il valore, sbagliato lo toglie e gli altri possono provarci; sceglie la casella chi ha risposto bene per ultimo
//  · caselle con la puntata: una nel primo tabellone, due nel secondo (valori doppi); risponde solo chi l'ha scelta, e può puntare fino a tutto quello che ha (o fino al valore più alto del tabellone, se ha meno)
//  · puntata finale: si vede l'argomento, si punta di nascosto, poi l'indizio; partecipa solo chi ha più di zero
// Nostri: le quattro scelte dopo la prenotazione, gli indizi, i valori in euro, i tempi.
import { bravura } from '../../js/studio.js';
export const VAL = [200, 400, 600, 800, 1000], RIGHE = 6;
export const LIVELLI = [{ prima: [2.4, 5.4], k: 0 }, { prima: [1.4, 4], k: 1 }, { prima: [.8, 2.8], k: 2 }];
// sei argomenti di materie il più possibile diverse, prima quelli mai visti
export function tabellone(C, viste, usate, r, n = 1) { const P = r.shuffle(C.map((_, i) => i).filter(i => !usate.includes(i))), O = [...P.filter(i => !viste.includes(C[i].n)), ...P.filter(i => viste.includes(C[i].n))], L = []; for (const giro of [1, 2, 9]) for (const i of O) if (L.length < RIGHE && !L.includes(i) && L.filter(j => C[j].m === C[i].m).length < giro) L.push(i); const c = r.shuffle(L), X = []; while (X.length < n) { const k = `${Math.floor(r() * RIGHE)},${2 + Math.floor(r() * 3)}`; if (!X.includes(k)) X.push(k); } return { c, x: X, via: [] }; }
// quanto è probabile che un concorrente sappia: la sua bravura nella materia, meno per gli indizi più in basso
export const sa = (id, m, riga, lv) => Math.max(.08, Math.min(.97, bravura(id, m, lv) + (1.4 - riga) * .1));
// che cosa farà un concorrente davanti a un indizio: quando prenota (secondi dopo il via, o null) e se dirà la cosa giusta
export function piano(id, rischio, m, riga, lv, r) { const p = sa(id, m, riga, lv), so = r() < p, osa = !so && r() < .08 + rischio * .22, [a, b] = LIVELLI[lv].prima; return { t: so || osa ? a + r() * (b - a) + (osa ? 1 : 0) : null, ok: so || r() < .25 }; }
export const tetto = (pt, giro) => Math.max(pt, VAL[4] * giro);
export const tondo = n => Math.max(0, Math.round(n / 100) * 100);
export const puntaCasella = (pt, giro, rischio, p) => Math.max(100, tondo(Math.min(tetto(pt, giro), pt > 0 ? pt * (.2 + rischio * .7) * (.5 + p) : 500 * giro)));
// puntata finale: chi è davanti copre il doppio di chi insegue, chi insegue rischia per sorpassare
export function puntaFinale(id, P, rischio, p) { const io = P[id], al = Object.entries(P).filter(([k]) => k !== id).map(x => x[1]), m = Math.max(...al, 0); return io > m ? Math.min(io, tondo(Math.max(0, m * 2 - io + 100))) : Math.min(io, tondo(p > .5 || rischio > .5 ? io : io * .4)); }
export const casella = (T, r) => { const L = []; for (let i = 0; i < RIGHE; i++) for (let k = 0; k < 5; k++) if (!T.via.includes(`${i},${k}`)) L.push([i, k]); return L; };
