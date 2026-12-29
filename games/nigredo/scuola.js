// La scuola: ogni passo mette dei pezzi sulle tavole, chiede una cosa sola e si risolve muovendo.
// p: pezzi [casella, forma, …] con forma negativa per l'altro · va: caselle d'arrivo da accendere · ok(prima, mossa, dopo) · n: quante mosse si hanno
import { forme, inPresa, mosse, applica, vincenti, inizio, pensa, vince } from './regole.js';
const c = (tav, i) => tav * 9 + i, arriva = k => (A, m, B, u) => u && B[k] > 0, preso = (A, m) => !!A[m & 63];
export const LEZIONI = [
  { t: 'Il Corpo', d: 'Come cammina', passi: [
    { s: 'Questo è un Corpo. Cammina di una casella in ogni direzione e resta sulla sua tavola. Portalo sulla casella accesa.', p: [c(1, 7), 1], va: [c(1, 4)], ok: arriva(c(1, 4)), si: 'Guarda il pezzo: dopo la mossa è diventato Spirito. Ogni pezzo cambia forma ogni volta che muove.' },
    { s: 'Anche in diagonale. Portalo nell’angolo acceso.', p: [c(2, 4), 1], va: [c(2, 2)], ok: arriva(c(2, 2)), si: 'Il Corpo è il pezzo più lento, ma arriva dappertutto sulla sua tavola.' }] },
  { t: 'Lo Spirito', d: 'Come sale e scende', passi: [
    { s: 'Lo Spirito cambia tavola: sale o scende di una. Fallo salire da Venere al Sole, sulla casella accesa.', p: [c(2, 4), 2], va: [c(3, 4)], ok: arriva(c(3, 4)), si: 'È salito e adesso è diventato Anima.' },
    { s: 'Può arrivare sulla stessa casella o su una accanto, mai in diagonale. Fallo scendere sulla casella accesa.', p: [c(4, 4), 2], va: [c(3, 5)], ok: arriva(c(3, 5)), si: 'Stessa casella o una accanto: cinque arrivi per ogni tavola.' }] },
  { t: 'L’Anima', d: 'Come salta', passi: [
    { s: 'L’Anima salta due tavole, in su o in giù. Quella in mezzo la scavalca, anche se è piena. Falla saltare da Mercurio al Sole.', p: [c(1, 4), 3, c(2, 4), -1, c(2, 1), -2], va: [c(3, 4)], ok: arriva(c(3, 4)), si: 'Dopo il salto torna Corpo, e il giro ricomincia.' },
    { s: 'Anche l’Anima arriva sulla stessa casella o su una accanto. Falla scendere sulla Luna.', p: [c(2, 3), 3], va: [c(0, 0)], ok: arriva(c(0, 0)), si: 'Con un salto solo si va dall’attacco alla difesa.' }] },
  { t: 'La ruota', d: 'Corpo, Spirito, Anima e da capo', passi: [
    { s: 'Corpo, poi Spirito, poi Anima, poi di nuovo Corpo. Hai tre mosse: porta il pezzo sulla casella accesa del Sole.', p: [c(0, 6), 1], va: [c(3, 4)], n: 3, ok: arriva(c(3, 4)), no: 'Conta così: prima un passo sulla tavola, poi una tavola in su, poi un salto di due.', si: 'Prima cammina, poi sale, poi salta. Chi sa che forma avrà il pezzo sa dove potrà andare.' },
    { s: 'Due mosse: questa Anima deve arrivare sulla casella accesa.', p: [c(1, 1), 3], va: [c(3, 8)], n: 2, ok: arriva(c(3, 8)), no: 'Prima salta di due, poi è un Corpo e cammina: atterra accanto alla casella accesa, anche in diagonale.', si: 'Pensare due mosse avanti qui vuol dire pensare a due forme.' }] },
  { t: 'Prendere', d: 'Ogni forma prende ogni forma', passi: [
    { s: 'Si prende arrivando sulla casella dell’altro. Non conta la forma: chiunque prende chiunque. Prendi il pezzo nero.', p: [c(2, 4), 2, c(3, 1), -3], ok: preso, no: 'Lo Spirito sale di una tavola, sulla stessa casella o una accanto.', si: 'Preso. Chi resta con meno di tre pezzi perde.' },
    { s: 'Uno solo dei tuoi pezzi può prendere. Trovalo.', p: [c(1, 0), 3, c(2, 8), 1, c(4, 2), 2, c(3, 3), -1], ok: preso, no: 'Guarda la distanza: una tavola la fa lo Spirito, due le fa l’Anima.', si: 'L’Anima da due tavole più giù. I salti sono le prese che si vedono meno.' },
    { s: 'Due pezzi neri si possono prendere, ma uno è difeso: chi lo prende viene ripreso. Prendi quello giusto.', p: [c(2, 4), 2, c(3, 4), -1, c(1, 4), -2, c(5, 4), -3], ok: (A, m, B) => preso(A, m) && !inPresa(B, m & 63), no: 'Lì arriva un altro pezzo nero, e il tuo è perso. Prima di prendere guarda chi può arrivare dopo.', si: 'Prima di prendere si guarda sempre chi può riprendere.' }] },
  { t: 'Mettersi al sicuro', d: 'Vedere le minacce', passi: [
    { s: 'Il tuo pezzo è minacciato. Spostalo dove nessuno può prenderlo.', p: [c(2, 4), 1, c(3, 4), -2, c(4, 0), -3], ok: (A, m, B) => !inPresa(B, m & 63), no: 'Lì può essere preso. Tocca i pezzi neri: si accendono le caselle dove possono arrivare.', si: 'Toccando un pezzo dell’altro si vede sempre dove può andare, anche quando non tocca a te.' },
    { s: 'Due tuoi pezzi sono minacciati e hai una mossa sola. Trova quella che li salva tutti e due.', p: [c(1, 4), 2, c(1, 0), 3, c(2, 1), -2], ok: (A, m, B) => !B.some((p, k) => p > 0 && inPresa(B, k)), no: 'Uno dei due resta in pericolo. A volte la difesa migliore è prendere.', si: 'Chi minaccia due pezzi insieme spesso si può prendere.' }] },
  { t: 'L’Opera', d: 'Il modo di vincere', passi: [
    { s: 'L’Opera è avere sul Sole un Corpo, uno Spirito e un’Anima insieme. Conta la forma che il pezzo ha dopo la mossa. Sul Sole hai Corpo e Spirito: manca un’Anima. Chi la diventa arrivando?', p: [c(3, 0), 1, c(3, 2), 2, c(2, 7), 2, c(1, 7), 3, c(2, 3), 1], ok: (A, m, B) => forme(B, 1) === 7, no: 'Serve un pezzo che arrivi sul Sole e lì diventi Anima: prima della mossa è uno Spirito.', si: 'Lo Spirito sale e diventa Anima. L’Opera c’è.' },
    { s: 'Adesso manca il Corpo. Completa l’Opera.', p: [c(3, 0), 2, c(3, 8), 3, c(5, 4), 3, c(2, 4), 2, c(4, 1), 1], ok: (A, m, B) => forme(B, 1) === 7, no: 'Diventa Corpo chi muove da Anima, e l’Anima salta di due tavole.', si: 'L’Anima salta da Giove e diventa Corpo.' },
    { s: 'Si può completare anche muovendo un pezzo che è già sul Sole. Trova come.', p: [c(3, 0), 1, c(3, 4), 1, c(3, 8), 3, c(0, 4), 2], ok: (A, m, B) => forme(B, 1) === 7, no: 'Manca lo Spirito: lo diventa un Corpo che cammina restando sul Sole.', si: 'Il Corpo cammina, resta sul Sole e diventa Spirito.' }] },
  { t: 'Tenere l’Opera', d: 'Deve durare una mossa', passi: [
    { s: 'L’Opera vale solo se è ancora intera dopo la risposta dell’altro. Completala in modo che nessuno possa romperla.', p: [c(3, 0), 1, c(3, 2), 2, c(2, 7), 2, c(1, 4), 2, c(2, 5), 2, c(5, 8), -3, c(6, 0), -1, c(6, 1), -1], ok: (A, m, B) => forme(B, 1) === 7 && vincenti(A, 1).includes(m), no: 'Così il pezzo nero ne prende uno e l’Opera si rompe. Guarda dove può arrivare e scegli un’altra casella.', si: 'Nessuno può toccarla: al tuo turno hai vinto.' }] },
  { t: 'Rompere l’Opera', d: 'L’ultima difesa', passi: [
    { s: 'L’Opera dell’altro è completa. Se la lasci lì hai perso. Rompila subito.', p: [c(3, 1), -1, c(3, 4), -2, c(3, 6), -3, c(1, 0), 3, c(2, 2), 2, c(0, 5), 1], ok: (A, m, B) => forme(B, -1) !== 7, no: 'L’Opera è ancora intera. Prendi uno dei tre pezzi sul Sole.', si: 'Basta togliere un pezzo. Tieni sempre qualcuno che possa arrivare sul Sole.' }] },
  { t: 'Preparare il colpo', d: 'Due mosse avanti', passi: [
    { s: 'Vinci in due mosse, qualunque cosa risponda l’altro.', forza: 2, p: [8, 3, 24, 1, 29, 1, 30, 2, 36, -3, 50, -2, 54, -3, 59, -3], no: 'Così l’altro ha tempo di rispondere. Prepara un pezzo che alla mossa dopo arrivi sul Sole e diventi Anima.', si: 'Prima si prepara, poi si completa. Da qui in poi sono partite vere.' }] }
];
export const campo = L => { const A = new Array(63).fill(0); for (let i = 0; i < L.length; i += 2) A[L[i]] = L[i + 1]; return A; };
// un esercizio vero: una posizione di partita in cui poche mosse (una o due) vincono per forza in n mosse
export async function esercizio(n, passo, rnd = Math.random, giri = 400) {
  for (let g = 0; g < giri; g++) {
    let A = inizio('sorte', rnd), chi = 1; for (let k = 0; k < 70; k++) { if (vince(A, chi)) break; if (chi === 1 && k > 8) { const V = vincenti(A, 1, 1); if (n === 1 ? V.length && V.length < 3 : !V.length) { if (n === 1) return A; if (k % 4 === 0 || forme(A, 1)) { if (passo) await passo(); const W = vincenti(A, 1, 2); if (W.length && W.length < 3) return A; } } } A = applica(A, await pensa(A, chi, chi > 0 ? 'adepto' : 'neofita', null, [], rnd)); chi = -chi; if (passo) await passo(); }
  } return null;
}
