// Bersaglio, senza disegno: legami fra parole e controllo che lo schema abbia un solo finale.
import { TIPI, CONTRARI, SINONIMI, OPERE, COPPIE, COMPOSTE, ANAGRAMMI, CAMBI, ALTRI } from './legami.js';
export const piana = w => w.toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''), ordinate = w => [...piana(w)].sort().join(''), chiave = (a, b) => [piana(a), piana(b)].sort().join('-');
export const G = w => w.toUpperCase();
export const cambio = (a, b) => { a = piana(a); b = piana(b); if (a.length !== b.length) return -1; let k = -1; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { if (k >= 0) return -1; k = i; } return k; };
export const inpiu = (a, b) => { a = piana(a); b = piana(b); if (a.length > b.length) [a, b] = [b, a]; if (b.length !== a.length + 1) return false; for (let i = 0; i < b.length; i++) if (b.slice(0, i) + b.slice(i + 1) === a) return true; return false; };
export const anagramma = (a, b) => piana(a) !== piana(b) && ordinate(a) === ordinate(b);
export const BASE = new Map(), PAROLE = new Set(), COPPIE_ = [];
const metti = (t, a, b, d) => { const k = chiave(a, b); PAROLE.add(a); PAROLE.add(b); COPPIE_.push([t, a, b, k]); (BASE.get(k) || BASE.set(k, []).get(k)).push({ t, a, b, d }); };
for (const [t, x] of [['c', CONTRARI], ['s', SINONIMI], ['a', ANAGRAMMI], ['l', CAMBI], ['p', COMPOSTE]]) for (const y of x.split(' ')) metti(t, ...y.split('-'));
for (const [t, x] of [['o', OPERE], ['f', COPPIE]]) for (const r of x.split('\n')) { const [y, d] = r.split('|'); metti(t, ...y.split('-'), d); }
for (const r of ALTRI.split('\n')) { const [t, y, d] = r.split('|'), [a, b] = y.split('-'); (BASE.get(chiave(a, b)) || BASE.set(chiave(a, b), []).get(chiave(a, b))).push({ t, a, b, d }); }
// tutti i legami fra due parole; extra = legami scritti nello schema (quelli dell'AI)
export function legami(a, b, extra) { const L = [...(BASE.get(chiave(a, b)) || []), ...(extra || []).filter(x => chiave(x.a, x.b) === chiave(a, b))]; if (anagramma(a, b) && !L.some(x => x.t === 'a')) L.push({ t: 'a', a, b }); if (cambio(a, b) >= 0 && !L.some(x => x.t === 'l')) L.push({ t: 'l', a, b }); return L; }
export function spiega(x, a = x.a, b = x.b) {
  if (x.d) return (x.t === 'f' ? `${G(a)} e ${G(b)}. ` : '') + x.d + (/[.!?»]$/.test(x.d) ? '' : '.'); if (x.t === 'c') return `${G(a)} e ${G(b)} sono contrari.`; if (x.t === 's') return `${G(a)} e ${G(b)} vogliono dire la stessa cosa.`; if (x.t === 'a') return `${G(a)} e ${G(b)} hanno le stesse lettere, in un altro ordine.`;
  if (x.t === 'l') { const i = cambio(a, b); return `Cambia una lettera: la ${G(piana(a)[i])} di ${G(a)} diventa ${G(piana(b)[i])}, e si legge ${G(b)}.`; } return `${G(x.a)} + ${G(x.b)} = ${G(piana(x.a) + piana(x.b))}.`;
}
// in quanti modi si possono appaiare tutte le parole tranne una (fino a max); restituisce [parola che resta, coppie]
export function finali(W, extra, max = 3) {
  const n = W.length, E = W.map(() => []); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (legami(W[i], W[j], extra).length) { E[i].push(j); E[j].push(i); } const R = [], via = Array(n).fill(false), C = []; let resta = -1;
  const va = q => { if (R.length >= max) return; if (q === n) { R.push([resta, C.map(x => [...x])]); return; } let k = -1, m = 99; for (let i = 0; i < n; i++) if (!via[i]) { const g = E[i].filter(j => !via[j]).length; if (g < m) { m = g; k = i; } } via[k] = true; for (const j of E[k]) if (!via[j]) { via[j] = true; C.push([k, j]); va(q + 2); C.pop(); via[j] = false; } if (resta < 0) { resta = k; va(q + 1); resta = -1; } via[k] = false; };
  va(0); return { R, E };
}
