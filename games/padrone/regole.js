// Dou Dizhu (lotta al padrone): carte, combinazioni, asta, partita e punti. Nessun disegno: si prova con node.
// Regole da https://www.pagat.com/climbing/doudizhu.html (John McLeod).
// Carta 0..51 = rango * 4 + seme, 52 jolly nero, 53 jolly rosso. Rango: 0 = tre … 7 = dieci, 8 J, 9 Q, 10 K, 11 A, 12 = due, 13 e 14 jolly.
export const rk = c => c < 52 ? c >> 2 : c - 39, NR = 15, ASSO = 11, DUE = 12;
export const RN = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2', 'jolly nero', 'jolly rosso'];
export const conta = L => { const c = new Array(NR).fill(0); for (const x of L) c[rk(x)]++; return c; };
export const chiave = c => { let k = 0; for (let i = 0; i < NR; i++) k = k * 5 + c[i]; return k; };
export const tot = c => { let n = 0; for (let i = 0; i < NR; i++) n += c[i]; return n; };
// Combinazione: { t tipo, k rango che conta (il più basso, nelle sequenze), n lunghezza, w ranghi delle carte attaccate }
// s singola, c coppia, t tris, t1 t2 tris con una carta o una coppia, sc scala, sp scala di coppie, ae aereo, a1 a2 aereo con le ali, q1 q2 quattro con due carte o due coppie, b bomba, r razzo
const BASE = { s: 1, c: 2, t: 3, t1: 3, t2: 3, sc: 1, sp: 2, ae: 3, a1: 3, a2: 3, q1: 4, q2: 4, b: 4 }, ALA = { t1: 1, t2: 2, a1: 1, a2: 2 };
export const TIPI = ['s', 'c', 't', 't1', 't2', 'sc', 'sp', 'ae', 'a1', 'a2', 'q1', 'q2', 'b', 'r'];
export const mk = (t, k, n = 1, w = []) => ({ t, k, n, w });
export const forte = m => m.t === 'b' || m.t === 'r';
// quante carte usa, rango per rango
export function usa(m) { const u = new Array(NR).fill(0); if (m.t === 'r') { u[13] = u[14] = 1; return u; } for (let i = 0; i < m.n; i++) u[m.k + i] = BASE[m.t]; for (const r of m.w) u[r]++; return u; }
export const peso = m => m.t === 'r' ? 2 : BASE[m.t] * m.n + m.w.length;
export const togli = (c, m) => { const r = c.slice(); if (m.t === 'r') { r[13]--; r[14]--; return r; } for (let i = 0; i < m.n; i++) r[m.k + i] -= BASE[m.t]; for (const x of m.w) r[x]--; return r; };
export const batte = (m, u) => !u || (m.t === 'r' ? true : u.t === 'r' ? false : m.t === 'b' ? u.t !== 'b' || m.k > u.k : m.t === u.t && m.n === u.n && m.k > u.k);
// riconosce le carte scelte. Restituisce la combinazione o null
export function leggi(L) {
  const n = L.length; if (!n) return null; const c = conta(L), R = []; for (let i = 0; i < NR; i++) if (c[i]) R.push(i);
  const v = c[R[0]], fila = l => l.at(-1) <= ASSO && l.at(-1) - l[0] === l.length - 1;
  if (n === 2 && c[13] && c[14]) return mk('r', 13);
  if (R.length === 1) return mk(['', 's', 'c', 't', 'b'][n], R[0]);
  if (R.every(r => c[r] === v)) { if (v === 1 && n >= 5 && fila(R)) return mk('sc', R[0], n); if (v === 2 && R.length >= 3 && fila(R)) return mk('sp', R[0], R.length); if (v === 3 && fila(R)) return mk('ae', R[0], R.length); }
  const jj = c[13] && c[14], w = (f) => R.flatMap(r => f(r) ? [] : Array(c[r]).fill(r));
  // quattro con due carte diverse o due coppie diverse
  const q = R.filter(r => c[r] === 4); if (q.length === 1 && !jj) { const a = R.filter(r => r !== q[0]); if (n === 6 && a.length === 2) return mk('q1', q[0], 1, a); if (n === 8 && a.length === 2 && a.every(r => c[r] === 2)) return mk('q2', q[0], 1, w(r => r === q[0])); }
  if (jj) return null; const T = R.filter(r => c[r] === 3), a = n % 4 === 0 ? 1 : n % 5 === 0 ? 2 : 0;
  for (const ala of [1, 2]) { if (n % (3 + ala)) continue; const l = n / (3 + ala); if (T.length !== l || (l > 1 && !fila(T))) continue; const x = R.filter(r => c[r] !== 3); if (ala === 1 ? x.every(r => c[r] <= 2) : x.length === l && x.every(r => c[r] === 2)) return mk((l > 1 ? 'a' : 't') + ala, T[0], l, w(r => c[r] === 3)); }
  return null;
}
// tutte le scelte di n carte singole (al massimo due uguali, mai i due jolly insieme) o di n coppie diverse, fuori dai ranghi del corpo
function ali(c, m, f) {
  const n = m.t === 'q1' || m.t === 'q2' ? 2 : m.n, cop = m.t.endsWith('2'), mx = m.t === 'q1' || cop ? 1 : 2, w = [], fuori = r => r >= m.k && r < m.k + m.n;
  const va = (r, q) => { if (!q) { f(mk(m.t, m.k, m.n, w.slice())); return; } for (; r < NR; r++) { if (fuori(r)) continue; if (cop) { if (r <= DUE && c[r] >= 2) { w.push(r, r); va(r + 1, q - 1); w.length -= 2; } } else for (let j = Math.min(mx, c[r], q); j; j--) { if (r === 14 && w.includes(13)) continue; for (let i = 0; i < j; i++) w.push(r); va(r + 1, q - j); w.length -= j; } } }; va(0, n);
}
// corpi: tutte le combinazioni senza dire quali carte si attaccano (w vuoto). u = quella da battere
export function corpi(c, u) {
  const L = [], ha = (r, b, n) => { for (let i = 0; i < n; i++) if (c[r + i] < b) return false; return true; };
  if (u) {
    if (u.t === 'r') return L; if (u.t !== 'b') { const b = BASE[u.t], lim = u.n > 1 ? ASSO - u.n + 1 : u.t === 's' ? 14 : DUE; for (let k = u.k + 1; k <= lim; k++) if (ha(k, b, u.n)) L.push(mk(u.t, k, u.n)); }
  } else {
    for (let r = 0; r < NR; r++) { if (c[r]) L.push(mk('s', r)); if (c[r] > 1) L.push(mk('c', r)); if (c[r] > 2) L.push(mk('t', r), mk('t1', r), mk('t2', r)); if (c[r] > 3) L.push(mk('q1', r), mk('q2', r)); }
    for (const [t, b, min] of [['sc', 1, 5], ['sp', 2, 3], ['ae', 3, 2]]) for (let k = 0; k <= ASSO; k++) for (let n = 1; k + n - 1 <= ASSO && c[k + n - 1] >= b; n++) if (n >= min) { L.push(mk(t, k, n)); if (t === 'ae') L.push(mk('a1', k, n), mk('a2', k, n)); }
  }
  for (let r = u?.t === 'b' ? u.k + 1 : 0; r <= DUE; r++) if (c[r] === 4) L.push(mk('b', r)); if (c[13] && c[14]) L.push(mk('r', 13)); return L;
}
export const alato = m => ALA[m.t] || m.t === 'q1' || m.t === 'q2';
export function mosse(c, u) { const L = []; for (const m of corpi(c, u)) if (alato(m)) ali(c, m, x => L.push(x)); else L.push(m); return L; }
// carte vere per una combinazione, prese dalla mano
export function carte(H, m) { const u = usa(m), L = []; for (const x of H) if (u[rk(x)] > 0) { u[rk(x)]--; L.push(x); } return L; }
export const ordina = L => [...L].sort((a, b) => rk(b) - rk(a) || a - b);
// --- una mano intera. Chi gioca è 0; dopo g tocca a (g + 1) % 3, che siede alla sua destra (si gira in senso antiorario)
export function dai(r, primo) { const d = r.shuffle(Array.from({ length: 54 }, (_, i) => i)); return nuova([0, 1, 2].map(g => d.slice(g * 17, g * 17 + 17)), d.slice(51), primo ?? r.int(0, 2)); }
export const nuova = (H, sotto, primo) => ({ fase: 'asta', H: H.map(ordina), sotto: ordina(sotto), primo, tu: primo, asta: [], base: 0, pad: -1, ult: null, passi: 0, bombe: 0, gio: [0, 0, 0], log: [], fuori: [], vince: -1 });
export const offerte = s => [0, 1, 2, 3].filter(b => !b || b > s.base);
export function dichiara(s, b) {
  s.asta.push([s.tu, b]); if (b > s.base) { s.base = b; s.pad = s.tu; } const l = s.asta, n = l.length, passi = (l.at(-1)[1] === 0) + (n > 1 && l.at(-1)[1] === 0 && l.at(-2)[1] === 0);
  if (s.base === 3 || (s.base && passi === 2)) { s.fase = 'padrone'; s.tu = s.pad; } else if (!s.base && n === 3) s.fase = 'monte'; else s.tu = (s.tu + 1) % 3;
}
export function prendi(s) { s.H[s.pad] = ordina([...s.H[s.pad], ...s.sotto]); s.fase = 'gioco'; s.tu = s.pad; s.ult = null; }
export const nemici = (s, a, b) => (a === s.pad) !== (b === s.pad);
// m = combinazione letta, L = carte; null = passo
export function gioca(s, L) {
  const g = s.tu; if (!L?.length) { if (!s.ult) throw new Error('chi apre deve giocare'); s.log.push([g, null]); s.passi++; if (s.passi === 2) { s.tu = s.ult.g; s.ult = null; s.passi = 0; } else s.tu = (g + 1) % 3; return null; }
  const m = leggi(L); if (!m || !batte(m, s.ult?.m)) throw new Error('mossa non valida'); s.H[g] = s.H[g].filter(x => !L.includes(x)); s.log.push([g, [...L]]); s.fuori.push(...L); s.gio[g]++; if (forte(m)) s.bombe++; s.ult = { m, g, L: ordina(L) }; s.passi = 0;
  if (!s.H[g].length) { s.fase = 'fine'; s.vince = g; } else s.tu = (g + 1) % 3; return m;
}
// primavera: i contadini non hanno mai giocato; o il padrone ha giocato solo la prima volta
export const primavera = s => s.vince === s.pad ? s.gio.every((n, g) => g === s.pad || !n) : s.gio[s.pad] === 1;
export function punti(s) { const pr = primavera(s), v = s.base * 2 ** (s.bombe + (pr ? 1 : 0)), su = s.vince === s.pad ? 1 : -1; return { v, pr, p: [0, 1, 2].map(g => g === s.pad ? su * 2 * v : -su * v) }; }
// quello che una persona sa: le sue carte, quelle uscite, le tre del padrone, quante ne hanno gli altri, chi ha passato e su che cosa
export function vista(s, g) { const mie = conta(s.H[g]), usc = conta(s.fuori), n = new Array(NR).fill(4); n[13] = n[14] = 1; const nas = n.map((x, i) => x - mie[i] - usc[i]), note = new Array(NR).fill(0); if (s.pad >= 0 && s.pad !== g && s.fase !== 'asta') for (const c of s.sotto) if (!s.fuori.includes(c)) note[rk(c)]++;
  return { g, mie, nas, note, q: s.H.map(h => h.length), pad: s.pad, tu: s.tu, ult: s.ult && { m: s.ult.m, g: s.ult.g }, passi: s.passi, bombe: s.bombe, gio: s.gio.slice(), log: s.log.map(([a, L]) => [a, L && L.map(rk)]) }; }
