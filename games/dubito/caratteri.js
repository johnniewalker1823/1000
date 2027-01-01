// Tokyo: il carattere di ognuno è un modo di giocare, sorteggiato a ogni partita. Si capisce da ciò che dice e da ciò che c'era sotto, mai dalla faccia.
export const SCALA = [31, 32, 41, 42, 43, 51, 52, 53, 54, 61, 62, 63, 64, 65, 11, 22, 33, 44, 55, 66, 21];
export const PR = SCALA.map(v => (v % 11 ? 2 : 1) / 36), SU = i => PR.slice(i + 1).reduce((a, b) => a + b, 0);
const { min, max } = Math, CO = 14, fra = (a, b) => { const L = []; for (let i = a; i <= b; i++) L.push([i, 1 / (b - a + 1)]); return L; };
// come dichiara: v = quello che ha, da = quello da superare → [[che cosa dice, probabilità]]
export const DICE = {
  vera: { t: 'dice la verità finché può; se deve mentire sale di un gradino solo', f: (v, da) => [[v > da ? v : da + 1, 1]] },
  piatto: { t: 'sale sempre di un gradino solo, qualunque cosa abbia', f: (v, da) => [[da < 0 ? 6 : da + 1, 1]] },
  gonfia: { t: 'aggiunge sempre qualcosa: di solito ha un po’ meno di quello che dice', f: (v, da) => v > da ? [[v, .2], [v + 1, .25], [v + 2, .3], [v + 3, .25]] : [[da + 2, .5], [da + 3, .5]] },
  coppie: { t: 'dice la verità, ma quando mente salta alle coppie', f: (v, da) => v > da ? [[v, 1]] : da < 17 ? fra(max(da + 1, CO), 18) : [[da + 1, 1]] },
  sei: { t: 'dice la verità, ma quando mente dice sempre un sei: 6-3, 6-4 o 6-5', f: (v, da) => v > da ? [[v, 1]] : da < 13 ? fra(max(da + 1, 11), 13) : [[da + 1, 1]] },
  nasconde: { t: 'quando ha una coppia la nasconde dietro un numero più basso', f: (v, da) => v >= CO && da < 12 ? fra(max(da + 1, 6), 13) : [[v > da ? v : min(da + 2, 19), 1]] },
};
// quando dubita: d = la dichiarazione, da = quella prima, ing = chi ha dichiarato l'ha ingannato l'ultima volta
export const DUBITA = {
  coppie: { t: 'non crede mai alle coppie', f: d => d >= CO ? .9 : .08 },
  gradino: { t: 'non crede a chi sale di un gradino solo', f: (d, da) => da >= 0 && d === da + 1 ? .8 : .12 },
  salto: { t: 'non crede ai salti grandi', f: (d, da) => d - max(da, 5) >= 4 ? .85 : .1 },
  offesa: { t: 'crede a tutti, ma non perdona chi ha appena mentito', f: (d, da, ing) => ing ? .9 : d > 17 ? .5 : .1 },
  crede: { t: 'crede quasi a tutto, anche alle cose assurde', f: d => d > 18 ? .5 : .08 },
  sei: { t: 'crede alle coppie, ma non ai sei', f: d => d > 8 && d < CO ? .8 : .12 },
};
const KD = Object.keys(DICE), KU = Object.keys(DUBITA), giusto = (d, da, v) => d >= 20 ? v === 20 || da >= 19 ? 20 : max(19, da + 1) : max(d, da + 1);
// quanto ognuno esce dal suo carattere: più è difficile, più spesso
export const STRANO = [.04, .16, .3];
const COM = (v, da) => v > da ? [[v, .7], [v + 1, .15], [v + 2, .15]] : [[da + 1, .5], [da + 2, .25], [da + 3, .25]];
export function dist(k, v, da, lv) { const P = Array(21).fill(0), e = STRANO[lv]; for (const [d, p] of DICE[k].f(v, da)) P[giusto(d, da, v)] += p * (1 - e); for (const [d, p] of COM(v, da)) P[giusto(d, da, v)] += p * e; return P; }
// il ragionamento di chi fa solo i conti: quanto è probabile che sia vero, se gli altri mentono soltanto quando devono
const TAB = {}; export const pVero = (d, da) => TAB[da + ',' + d] ??= (() => { let a = 0, b = 0; for (let v = 0; v < 21; v++) for (const [q, p] of COM(v, da)) if (giusto(q, da, v) === d) { b += PR[v] * p; if (v >= d) a += PR[v] * p; } return b ? a / b : .2; })();
export const conviene = (d, da) => d === 20 || pVero(d, da) < (1 - SU(d)) * .45;
export const pDub = (k, d, da, ing, lv) => d === 20 ? 1 : DUBITA[k].f(d, da, ing) * (1 - STRANO[lv]) + (conviene(d, da) ? .9 : .1) * STRANO[lv];
export const sorteggia = (r, n) => { const A = r.shuffle([...KD]), B = r.shuffle([...KU]); return Array.from({ length: n }, (_, i) => [A[i], B[i]]); };
export function dichiara(k, v, da, lv, r) { let x = r(); const P = dist(k, v, da, lv); for (let d = 0; d < 21; d++) if ((x -= P[d]) < 0) return d; return max(v, da + 1); }
// ---------- anche gli altri studiano chi dichiara. Ognuno ricorda solo ciò che ha visto: le volte che ha creduto e ha guardato sotto, e i dubbi, che si scoprono davanti a tutti
// di che specie è una dichiarazione: 0 coppia o più, 1 un sei, 2 un gradino solo, 3 un salto, 4 la prima del giro
export const specie = (d, da) => d >= CO ? 0 : d > 8 ? 1 : da < 0 ? 4 : d === da + 1 ? 2 : 3;
// m: per ogni specie [bugie, volte]
export const ricorda = (m, d, da, v) => { const q = m[specie(d, da)] ||= [0, 0]; q[0] = q[0] * .93 + (v < d ? 1 : 0); q[1] = q[1] * .93 + 1; };
// quanto è probabile che menta adesso: parte dai conti e si corregge con ciò che si è visto di lui, in generale e per quella specie di dichiarazione
export function mente(m, d, da) { const base = 1 - pVero(d, da), T = Object.values(m || {}).reduce((a, q) => [a[0] + q[0], a[1] + q[1]], [0, 0]), g = (T[0] + .45 * 3) / (T[1] + 3) / .45, q = m?.[specie(d, da)] || [0, 0], p = min(.97, max(.03, base * g ** .7)); return (q[0] + p * 2) / (q[1] + 2); }
// quanto si fida di ciò che ha imparato, invece che del suo istinto
const IMPARA = [.3, .6, .85]; export const fido = (m, lv) => { const n = Object.values(m || {}).reduce((a, q) => a + q[1], 0); return IMPARA[lv] * n / (n + 2.5); };
export function dubbio(k, d, da, ing, lv, m) { const p = pDub(k, d, da, ing, lv); if (d === 20) return p; const w = fido(m, lv), x = mente(m, d, da) - (1 - (1 - SU(d)) * .45); return p * (1 - w) + w / (1 + Math.exp(-x * 14)); }
// che cosa ha capito: la specie di dichiarazione in cui ha visto mentire di più, o di meno
const DI = ['quando dichiari una coppia', 'quando dichiari un sei', 'quando sali di un gradino solo', 'quando salti in alto', 'quando apri il giro'];
export function capito(m) { const L = Object.entries(m || {}).filter(x => x[1][1] > 1.8).map(([k, [a, n]]) => [a / n, +k]).sort((a, b) => b[0] - a[0]); if (!L.length) return 'Di te ha visto troppo poco per farsi un’idea'; if (L[0][0] > .55) return `Aveva capito che menti spesso ${DI[L[0][1]]}`; const z = L.at(-1); return z[0] < .3 ? `Aveva capito che di solito dici il vero ${DI[z[1]]}` : 'Di te non aveva trovato un’abitudine chiara'; }
// ---------- chi legge i caratteri (per le prove): tiene conto solo di ciò che si vede davvero
export class Lettore {
  constructor(n, lv, impara) { this.lv = lv; this.im = impara; this.D = Array.from({ length: n }, () => KD.map(() => 1 / KD.length)); this.U = Array.from({ length: n }, () => KU.map(() => 1 / KU.length)); }
  agg(W, f) { let t = 0; W.forEach((w, i) => t += W[i] = w * f(i)); W.forEach((w, i) => W[i] = w / t); }
  visto(c, v, d, da) { if (this.im) this.agg(this.D[c], i => dist(KD[i], v, da, this.lv)[d] + 1e-4); }
  reagisce(c, d, da, ing, dub) { if (this.im && d < 20) this.agg(this.U[c], i => { const p = pDub(KU[i], d, da, ing, this.lv); return dub ? p : 1 - p; }); }
  vero(c, d, da) { let a = 0, b = 0; KD.forEach((k, i) => { for (let v = 0; v < 21; v++) { const p = PR[v] * dist(k, v, da, this.lv)[d] * this.D[c][i]; b += p; if (v >= d) a += p; } }); return b ? a / b : .5; }
  dubito(c, d, da) { return d === 20 || this.vero(c, d, da) < (1 - SU(d)) * .45; }
  dico(c, v, da, ing) { let b = null, m = 9; for (let d = da + 1; d < 21; d++) { if (d === 20 && v !== 20 && da < 19) continue; const p = KU.reduce((t, k, i) => t + this.U[c][i] * pDub(k, d, da, ing, this.lv), 0), x = (v >= d ? -p : p) * (d === 20 ? 2 : 1) - d * .004; if (x < m) { m = x; b = d; } } return b; }
}
