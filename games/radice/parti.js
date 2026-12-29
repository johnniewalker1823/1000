// La costruzione: quattro posti (davanti, tema, nome, fine), i capitoli, le parole, le risposte sbagliate credibili. Nessun disegno qui.
import { RADICI } from './parole.js';
import { aggiungi, PEZZI, suono, guna, vrddhi, nati, vocale } from './suoni.js';
const VERBO = new Set('mi si ti_ masi Ta anti e se te mahe ante am s_ t_ ma an ta_ anta 0 hi tu ta2 antu sva tAm Dvam It Ima'.split(' ')), MEDIO = new Set('e se te mahe ante'.split(' ')), COMANDO = new Set('0 hi tu ta2 antu sva tAm Dvam'.split(' ')), ALTRO = ['mAna', 'tvA', 'tum', 'tave', 'It', 'Ima'], TEMI = ['a', 'a°', 'ya', 'aya', 'nu', 'nA'];
export const PAROLE = Object.entries(RADICI).flatMap(([r, x]) => x.W.split('\n').map(l => { const [f, pz, g, n, dove, sf, verso] = l.split('|'), z = pz.split(' '); return { r, f, pz: z, g, n: +n, dove, sf, verso, id: r + '.' + pz.replace(/ /g, '.'), c: capitolo(z, x.s) }; }));
function capitolo(z, s) { const t = TEMI.includes(z[0]) ? z[0] : ''; if (z.some(k => ALTRO.includes(k))) return 12; if (z.some(k => VERBO.has(k))) { if (t === 'nu' || t === 'nA') return 10; if (!t) return 11; if (t === 'aya') return 9; if (z.includes('a+')) return 7; if (z.some(k => COMANDO.has(k))) return 6; if (z.some(k => MEDIO.has(k))) return 8; return t === 'a' && !['sTA', 'pA', 'sad'].includes(s) ? 0 : 1; } if (z.length > 2) return 5; return z[0] === 'ta' ? 2 : z[0] === 'tf' ? 3 : 4; }
export const CAPITOLI = [
  ['Il presente', 'Radice, poi una a, poi la persona. La a vuole la vocale piena, che si chiama guṇa.'],
  ['Presenti che cambiano faccia', 'Qualche radice resta com’è, qualche altra al presente prende un aspetto suo.'],
  ['Il già fatto', 'Con ta nasce «fatto, detto, visto». La radice si stringe e le consonanti si scontrano.'],
  ['Chi fa', 'Con tṛ nasce chi compie l’azione: chi guida, chi dona, chi protegge.'],
  ['Le cose e le azioni', 'I nomi: il pensiero, la mente, il canto, la via.'],
  ['Davanti alla radice', 'Pezzi che danno una direzione: avanti, giù, insieme, bene, male, non.'],
  ['Comandi e desideri', 'Fallo! Che lo faccia! Il Ṛgveda ne è pieno: si parla agli dèi.'],
  ['Il passato', 'Una a davanti porta tutto indietro nel tempo, e le persone si accorciano.'],
  ['Per sé', 'Un’altra serie di persone: chi agisce lo fa per sé, o la cosa succede a lui.'],
  ['Far fare', 'Con aya chi gira fa girare, chi cresce fa crescere.'],
  ['Temi forti e deboli', 'nu e nā cambiano forza secondo la persona.'],
  ['La radice nuda', 'La persona si attacca direttamente alla radice.'],
  ['Altre forme', 'Mentre lo fa, dopo averlo fatto, per farlo, che possa farlo.'],
  ['Tutto insieme', 'Anche la radice è da scegliere.'],
];
export const posto = k => { const t = PEZZI[k][0]; return t === 'p' ? 0 : t === 't' ? 1 : t === 'n' ? 2 : 3; };
// i pezzi scelti, nell'ordine in cui si fondono: prima dietro, poi davanti
export const fila = P => [P[1], P[2], P[3], P[0]].filter(Boolean);
export function metti(P, k) { const i = posto(k), Q = [...P]; if (Q[i] === k) { Q[i] = ''; if (i === 2 || i === 1 && Q[2] === 'mAna') Q[3] = Q[3] && !VERBO.has(Q[3]) ? '' : Q[3]; return Q; } Q[i] = k; if (i === 1 && Q[2] && Q[2] !== 'mAna') { Q[2] = ''; Q[3] = ''; } if (i === 2 && k !== 'mAna') Q[1] = ''; const nome = !!Q[2]; if (Q[3] && (nome ? !['s', 'm', '-'].includes(Q[3]) : Q[1] ? !VERBO.has(Q[3]) : ['s', 'm', '-'].includes(Q[3]))) Q[3] = ''; return Q; }
// un pezzo si può attaccare adesso? le fini dei nomi vogliono un nome, mAna vuole un tema
export function puo(P, k) { if (P[posto(k)] === k) return true; if (k === 'mAna') return !!P[1]; if (['s', 'm', '-'].includes(k)) return !!P[2]; if (['tvA', 'tum', 'tave'].includes(k)) return !P[1] && !P[2]; if (posto(k) === 3) return !P[2]; return true; }
export function fondi(r, P) { const x = RADICI[r]; let st = { s: x.s, k: 'r', ...x.x }; const L = []; for (const k of fila(P)) { const prima = st.s; st = aggiungi({ ...st, passi: undefined }, k); L.push({ k, prima, dopo: st.s, passi: st.passi }); } return { s: st.s, L, finita: !!P[3] }; }
export const trovata = (r, s) => PAROLE.filter(p => p.r === r && p.f === s);
// due risultati sbagliati ma sensati: senza regola, con la vocale sbagliata, con la consonante sbagliata
export function sbagli(q, R) { const v = suono(q.k), pre = posto(q.k) === 0, unisci = (a, b) => pre ? b + a : a + b, g = q.dopo, L = [unisci(q.prima, v), unisci(guna(q.prima), v), unisci(vrddhi(q.prima), v), unisci(q.prima.slice(0, -1) + ({ a: 'A', A: 'a', i: 'I', I: 'i', u: 'U', U: 'u' }[q.prima.at(-1)] || q.prima.at(-1)), v)];
  for (const [a, b] of [['e', 'i'], ['o', 'u'], ['ay', 'iy'], ['av', 'uv'], ['Av', 'av'], ['ar', 'f'], ['A', 'a'], ['I', 'i'], ['U', 'u'], ['R', 'n'], ['kt', 'ct'], ['kt', 'gt'], ['zw', 'kt'], ['zW', 'sT'], ['gD', 'kt'], ['dD', 'tt'], ['tt', 'dt'], ['H', ''], ['H', 's'], ['nt', 'mt'], ['saM', 'sam'], ['cC', 'c']]) if (g.includes(a)) L.push(g.replace(a, b)); if (g.endsWith('A') && q.k === 's') L.push(g.slice(0, -1) + 'fH', g.slice(0, -1) + 'aH');
  const brutto = s => /[aAiIuUfFeEoO]{2}/.test(s) || /[^aAiIuUfFeEoO]{5}/.test(s); const U = [...new Set(L)].filter(s => s !== g && s !== q.prima), A = U.filter(s => !brutto(s)), B = U.filter(brutto), S = R.shuffle([...A]).concat(B); return S.slice(0, 2); }
// il vassoio: i pezzi giusti e altri dello stesso posto, tutti già incontrati
const VISTI = i => [...new Set(PAROLE.filter(p => p.c <= i).flatMap(p => p.pz))];
export function vassoio(p, i, R) { const giusti = p.pz, L = new Set(giusti), miei = new Set(PAROLE.filter(q => q.r === p.r).flatMap(q => q.pz)), pool = [...new Set([...VISTI(Math.max(i, p.c)), ...giusti])], per = n => R.shuffle(pool.filter(k => posto(k) === n && !L.has(k)).sort()).sort((a, b) => miei.has(b) - miei.has(a)), nome = giusti.some(k => posto(k) === 2 && k !== 'mAna'); const vuoi = [giusti.some(k => posto(k) === 0) ? 2 : i > 5 ? 1 : 0, nome ? 0 : i > 0 ? 1 : 0, nome ? (i > 2 ? 3 : 1) : i > 4 && !giusti.includes('mAna') ? 1 : 0, nome ? 1 : 3]; vuoi.forEach((n, k) => per(k).filter(x => k !== 3 || nome === ['s', 'm', '-'].includes(x)).slice(0, n).forEach(x => L.add(x))); return [...L].sort((a, b) => posto(a) - posto(b) || (a < b ? -1 : 1)); }
