// Dove si trova un numero nel libro, quanto è lontano da quello cercato, e gli aiuti che si restringono poco per volta.
import { TITOLI, PEZZI } from './indice.js';
export const MAX = 2865;
export const pezzo = n => { let a = PEZZI[0]; for (const p of PEZZI) { if (p[0] > n) break; a = p; } return a; };
const GR = [/ TEIL /, / ABSCHNITT /, / KAPITEL /, /^ARTIKEL /, /./];
export const strada = n => { const r = [null, null, null, null, null]; for (const i of pezzo(n).slice(2)) { const t = TITOLI[i], g = GR.findIndex(x => x.test(t)); if (g === 4) r[4] = (r[4] ? r[4] + ' · ' : '') + t; else { r[g] = t; for (let k = g + 1; k < 5; k++) r[k] = null; } } return r; };
export const pagina = n => `https://www.vatican.va/archive/DEU0035/__${pezzo(n)[1]}.HTM`;
// quanto è vicino n al più vicino dei numeri buoni: 5 a un passo, 4 stesso punto, 3 articolo, 2 capitolo, 1 parte, 0 altrove
export function vicino(n, ok, vic = []) {
  if (vic.includes(n)) return 5; const a = strada(n); let m = 0;
  for (const k of ok) { const b = strada(k), pari = g => a.slice(0, g + 1).every((x, i) => x === b[i]); let v = 0; if (a[0] === b[0]) v = 1; if (v && b[2] && pari(2)) v = 2; if (v === 2 && b[3] && pari(3)) v = 3; if (pezzo(n)[0] === pezzo(k)[0]) v = 4; m = Math.max(m, v); }
  return m;
}
export const DISTANZA = ['È in un’altra parte del libro.', 'La parte è quella, il capitolo no.', 'Il capitolo è quello, il punto è un altro.', 'L’articolo è quello giusto: cerca lì dentro.', 'Sei nel punto giusto: guarda i paragrafi attorno.', 'Quasi: parla della stessa cosa, ma quello cercato è a pochi passi.'];
export const AIUTI = ['In quale parte', 'In quale capitolo', 'Una parola tedesca', 'Una ventina di numeri', 'Il numero'];
const bello = t => t.replace(/^(\S+ (?:TEIL|ABSCHNITT|KAPITEL)|ARTIKEL \d+) /, '$1: ');
export function aiuto(p, l) {
  const n = p.ok[0], s = strada(n);
  if (l === 0) return bello(s[0] || 'PROLOG');
  if (l === 1) return [s[1], s[2], s[3]].filter(Boolean).slice(-2).map(bello).join(' › ');
  if (l === 2) return `Nel paragrafo c’è «${p.par}».`;
  if (l === 3) { const a = Math.max(1, n - 3 - (n * 7) % 14); return `Fra il ${a} e il ${Math.min(MAX, a + 19)}.`; }
  return p.ok.length > 1 ? `Il ${n}. Andava bene anche: ${p.ok.slice(1).join(', ')}.` : `Il ${n}.`;
}
// ordine sempre uguale per lo stesso caso
export function mischia(L, seme) { let a = 2166136261; for (const c of seme) a = Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0; const r = () => (a = Math.imul(a ^ a >>> 15, 2246822519) + 0x9e3779b9 >>> 0) / 4294967296; const O = L.map((_, i) => i); for (let i = O.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [O[i], O[j]] = [O[j], O[i]]; } return O; }
