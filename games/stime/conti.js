// Il conto delle stime, senza disegno: numeri scritti in parole, scale logaritmiche, prodotto dei pezzi, errore diviso fra i pezzi, voto.
const { log10, abs, min, max, round, floor, sqrt, pow } = Math;
export const clamp = (v, a, b) => max(a, min(b, v));
export const PASSI = [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 9];
// il numero comodo più vicino, misurando in proporzione
export function tondo(x) { const e = floor(log10(x) + 1e-9), m = x / pow(10, e); let b = 10; for (const p of PASSI) if (abs(log10(p / m)) < abs(log10(b / m))) b = p; return +(b * pow(10, e)).toPrecision(3); }
// tutti i numeri comodi fra a e b
export function scala(a, b) { const L = []; for (let e = floor(log10(a)) - 1; e <= log10(b) + 1; e++) for (const p of PASSI) { const v = +(p * pow(10, e)).toPrecision(3); if (v >= a * .999 && v <= b * 1.001) L.push(v); } return L; }
const cifre = (v, n = 2) => { const d = v === 0 ? 0 : max(0, min(6, n - 1 - floor(log10(abs(v)) + 1e-9))); return (+v.toPrecision(max(n, 1))).toLocaleString('it-IT', { maximumFractionDigits: d }); };
// 40000 → «40 mila»; n = cifre che contano. Il secondo valore dice se poi ci vuole «di»
function pezzi(v, n) {
  const a = +v.toPrecision(n); if (a < 1e4) return [a < 1000 ? cifre(a, n) : a.toLocaleString('it-IT', { maximumFractionDigits: 0, useGrouping: true }), 0]; if (a < 1e6) return [cifre(a / 1e3, n) + ' mila', 0];
  const [d, uno, tanti] = a < 1e9 ? [1e6, 'milione', 'milioni'] : a < 1e12 ? [1e9, 'miliardo', 'miliardi'] : a < 1e15 ? [1e12, 'mila miliardi', 'mila miliardi'] : a < 1e18 ? [1e15, 'milione di miliardi', 'milioni di miliardi'] : a < 1e21 ? [1e18, 'miliardo di miliardi', 'miliardi di miliardi'] : [1e21, 'mila miliardi di miliardi', 'mila miliardi di miliardi'];
  const q = +(a / d).toPrecision(n); return [`${d === 1e12 || d === 1e21 ? q === 1 ? '' : cifre(q, n) + ' ' : cifre(q, n) + ' '}${q === 1 ? uno : tanti}`.replace(/^mila miliardi/, 'mille miliardi'), 1];
}
export const num = (v, n = 2) => pezzi(v, n)[0];
// con l'unità: «3 milioni di km», «40 mila km», «1 persona»
export function con(v, u, n = 2) { const [t, di] = pezzi(v, n), [tanti, uno] = Array.isArray(u) ? u : [u, u]; return `${t} ${di ? /^[aeiou]/i.test(tanti) ? 'di ' : 'di ' : ''}${+v.toPrecision(n) === 1 ? uno : tanti}`.trim(); }
// quante volte: «1,6 volte», «quasi uguale»
export const volte = r => { const x = r < 1 ? 1 / r : r; return x < 1.05 ? 'quasi giusto' : x < 10 ? `${cifre(x, 2)} volte` : `${num(x, 2)} volte`; };
// ---- pezzi e strade: ogni pezzo { v, o: '×' o '÷', def: 1 se è dato e non si stima }
export const segno = p => p.o === '÷' ? -1 : 1;
export const prodotto = (P, V = P.map(p => p.v)) => P.reduce((a, p, i) => segno(p) > 0 ? a * V[i] : a / V[i], 1);
// i margini si sommano «di traverso»: gli errori in parte si compensano
export const margine = M => pow(10, sqrt(M.reduce((a, m) => a + log10(m) ** 2, 0)));
export const errore = (s, v) => log10(s / v);
// di quanto ogni pezzo ha spinto il risultato, in su (+) o in giù (−), in potenze di dieci; l'ultimo è la strada stessa
export function spinte(P, V, vero) { const E = P.map((p, i) => p.def ? 0 : segno(p) * errore(V[i], p.v)); return { E, strada: errore(prodotto(P), vero), tot: errore(prodotto(P, V), vero) }; }
export const dentro = (s, m, v) => abs(errore(s, v)) <= log10(m) + 1e-9;
export const DUBBI = [[1.2, 'Lo so'], [1.5, 'Quasi'], [2, 'Più o meno'], [4, 'Poco'], [10, 'Al buio']];
// il livello decide quanto aiuto c'è e quanto si pretende
export const regole = l => ({ strade: l < 6 ? 2 : l < 16 ? 3 : 4, largo: 2 + (l - 1) / 59 * 2.4, aiuto: l < 20 ? 0 : 6, cassetto: l >= 34, intrusi: l < 44 ? 1 : l < 54 ? 2 : 3, doppia: l >= 48, rigore: 1.15 - (l - 1) / 59 * .75, dif: 1 + (l - 1) / 59 * 4 });
// voto su 100: 55 la stima, 25 il margine, 20 la strada. rigore = errore (in potenze di dieci) che azzera la stima
export function voto({ s, m, v, prove, aiuti = 0, costo = 0, rigore = 1 }) {
  const e = abs(errore(s, v)), lm = log10(m), st = 55 * clamp(1 - (e - .04) / rigore, 0, 1);
  const mg = e <= lm + 1e-9 ? 25 * clamp(1.08 - lm * .55, .25, 1) : 25 * clamp(.5 - (e - lm) * 2, 0, .5), sr = [20, 9, 3][prove] ?? 0;
  return { stima: round(st), margine: round(mg), strada: sr, aiuti: -aiuti * costo, tot: clamp(round(st) + round(mg) + sr - aiuti * costo, 0, 100), fuori: e > lm + 1e-9 };
}
// quante volte il vero è caduto nel margine, per ogni grado di dubbio. T = [[margine, 1/0], …]
export function taratura(T) { return DUBBI.map(([m, n]) => { const X = T.filter(t => t[0] === m); return { m, n, quanti: X.length, dentro: X.filter(t => t[1]).length }; }); }
