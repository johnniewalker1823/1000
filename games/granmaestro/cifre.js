// I tre cifrari storici, senza disegno: sostituzione con segni, griglia che ruota, tabella di Vigenère con una parola d'ordine.
import { rng } from '../../js/util.js';
import { CHIARO, PAROLE4 } from './testi.js';
import { CITTA } from './regole.js';
export const chiaro = d => CHIARO[d.t](d.t === 'citta' ? CITTA[d.v].n : d.v).replace(/ a (?=Amsterdam|Amburgo)/, ' ad '), solo = t => t.normalize('NFD').replace(/[^a-zA-Z]/g, '').toUpperCase(), AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// 6 lettere nascoste da un segno; se ne propongono 8
export function sostituzione(c) { const r = rng(c.seme), t = chiaro(c.d).toUpperCase(), n = {}; for (const x of solo(t)) n[x] = (n[x] || 0) + 1; const L = Object.keys(n).sort((a, b) => n[b] - n[a]), K = r.shuffle(L.slice(1, 9)).slice(0, 6).sort(); return { t, K, prop: r.shuffle([...K, ...r.shuffle([...'AEIOLNRSTCDMPUVGHBFQZ'].filter(x => !K.includes(x) && !t.includes(x))).slice(0, 2)]).sort() }; }
// griglia di 6 per 6 con 9 finestre: ruotata quattro volte scopre tutte le caselle. Due griglie, una sola è quella giusta
const giraP = i => { const r = Math.floor(i / 6), c = i % 6; return c * 6 + 5 - r; };
function mascherina(r) { const M = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { let i = y * 6 + x; for (let k = r.int(0, 3); k > 0; k--) i = giraP(i); M.push(i); } return M.sort((a, b) => a - b); }
export const ruota = (M, k) => { for (let j = 0; j < k; j++) M = M.map(giraP); return [...M].sort((a, b) => a - b); };
export function griglia(c) { const r = rng(c.seme), t = (solo(chiaro(c.d)) + 'QXZKQXZKQXZK'.repeat(2)).slice(0, 36), A = mascherina(r); let B; do B = mascherina(r); while (B.filter(x => A.includes(x)).length > 5); const G = Array(36), ini = r.int(0, 3); for (let k = 0; k < 4; k++) ruota(A, (ini + k) % 4).forEach((i, j) => { G[i] = t[k * 9 + j]; }); const inv = r() < .5; return { G, M: inv ? [B, A] : [A, B], giusta: inv ? 1 : 0, ini }; }
// Vigenère: quattro rotelle; ogni rotella ha 5 lettere, una giusta. La parola d'ordine ha un indovinello
export function vigenere(c) { const r = rng(c.seme), t = chiaro(c.d).toUpperCase(), [w, q] = r.pick(PAROLE4), K = w.toUpperCase(); let j = 0; const x = [...t].map(ch => AZ.includes(ch) ? AZ[(AZ.indexOf(ch) + AZ.indexOf(K[j++ % 4])) % 26] : ch).join(''), R = [0, 1, 2, 3].map(i => r.shuffle([...new Set([K[i], ...r.shuffle([...PAROLE4.map(p => p[0].toUpperCase()[i]), ...'AEIRSTLN'].filter(z => z !== K[i])).filter((z, k, L) => L.indexOf(z) === k).slice(0, 4)])]).sort()); return { x, K, q, R, t }; }
export const leggiV = (x, K) => { let j = 0; return [...x].map(ch => AZ.includes(ch) ? AZ[(AZ.indexOf(ch) - AZ.indexOf(K[j++ % 4]) + 26) % 26] : ch).join(''); };
