// La legge è un insieme di condizioni: vale quando ci sono tutte. Qui si cerca il controesempio, si controllano i giudizi già dati, si capisce quando nessuna legge può bastare.
export const vale = (caso, L) => !L.some(k => caso.no.includes(k));
// giudizi: { indice: 1 sì, 0 no, 2 al confine }; i casi al confine non obbligano a niente
export const urti = (T, L, G) => T.casi.filter(c => (G[c.i] === 0 || G[c.i] === 1) && vale(c, L) !== !!G[c.i]);
// le condizioni che nessun «sì» viola: solo queste possono stare nella legge
export const libere = (T, G) => T.C.map(c => c.k).filter(k => !T.casi.some(c => G[c.i] === 1 && c.no.includes(k)));
// due giudizi che nessuna legge tiene insieme: un «no» a cui non manca niente che i «sì» abbiano sempre
export const impossibile = (T, G) => { const F = libere(T, G); return T.casi.find(c => G[c.i] === 0 && !c.no.some(k => F.includes(k))) || null; };
// il «sì» che più di tutti impedisce di escludere quel «no»
export const colpevole = (T, G, no) => { const S = T.casi.filter(c => G[c.i] === 1 && c.no.some(k => no.no.includes(k))); return S.sort((a, b) => b.no.filter(k => no.no.includes(k)).length - a.no.filter(k => no.no.includes(k)).length || a.p - b.p)[0] || null; };
// il prossimo caso: quello in cui la legge e il modo comune di vedere litigano di più. Se la legge regge, si passa ai casi di confine
export function cerca(T, L, G, r) { const N = T.casi.filter(c => !(c.i in G)); if (!N.length) return null; const mancano = c => L.filter(k => c.no.includes(k)).length, S = N.map(c => { const v = vale(c, L) ? 1 : 0, m = mancano(c); return [Math.abs(v - c.p) + (1 - Math.abs(c.p - .5) * 2) * .5 + (m === 1 ? .18 : 0) + r() * .22, c]; }).sort((a, b) => b[0] - a[0]); return S[0][1]; }
// una condizione che finora non ha escluso niente da sola
export const inutili = (T, L, G) => L.filter(k => !T.casi.some(c => G[c.i] === 0 && c.no.includes(k) && !L.some(j => j !== k && c.no.includes(j))));
export const SERIE = 6;
