// Regole senza disegno, si provano con node (prova.mjs). Fonte del meccanismo: voce «Family Feud» di Wikipedia in inglese:
//  · faccia a faccia: chi prenota risponde; con la risposta più data prende subito il tabellone, altrimenti l'altra squadra può darne una più alta; chi vince sceglie se giocare o passare la mano
//  · tre errori e l'altra squadra ha una risposta sola per prendersi i punti; manche doppie e triple; si vince a 300, poi una prova finale in due
// Nostri: le parole fra cui scegliere, la composizione delle squadre, i tempi e la soglia della finale.
export const META = 300, ERRORI = 3, VALE = [1, 1, 2, 3], CASELLE = 12;
export const LIVELLI = [{ gara: [5, 8], fuori: 4.6, finale: 130, sec: 60 }, { gara: [3.6, 6], fuori: 3.2, finale: 140, sec: 50 }, { gara: [2.6, 4.4], fuori: 2, finale: 150, sec: 40 }];
export const vale = m => VALE[Math.min(m, VALE.length - 1)];
// le parole da toccare: tutte quelle del tabellone e, fino a dodici, altre che non sono fra le più date
export function griglia(d, r, n = CASELLE) { const g = d.r.map((_, i) => i), f = r.shuffle(d.no.map((_, i) => -1 - i)).slice(0, Math.max(0, n - g.length)); return r.shuffle([...g, ...f]); }
export const parola = (d, k) => k >= 0 ? d.r[k][0] : d.no[-1 - k];
export const voti = (d, k) => k >= 0 ? d.r[k][1] : 0;
// come risponde chi non sei tu: pensa come la gente, e qualche volta dice una parola che in pochi hanno detto
export function risponde(d, g, dette, fuori, r) { const P = g.filter(k => !dette.includes(k)).map(k => [k, k >= 0 ? d.r[k][1] : fuori]), t = P.reduce((a, x) => a + x[1], 0); let q = r() * t; for (const [k, w] of P) if ((q -= w) <= 0) return k; return P[P.length - 1][0]; }
export const somma = (d, trovate) => trovate.reduce((a, k) => a + voti(d, k), 0);
export const finito = (d, trovate) => trovate.length >= d.r.length;
// chi vince il faccia a faccia dopo due risposte: la più alta; a pari voti chi ha risposto per primo; nessuna sul tabellone: si continua
export const testa = (d, L) => { const v = L.map(x => voti(d, x.k)); if (v[0] === d.r[0][1]) return 0; if (L.length < 2) return null; if (!v[0] && !v[1]) return null; return v[1] > v[0] ? 1 : 0; };
