// Le regole della forma semplice a sette tavole, senza disegno: si provano con node (prova.mjs). Confrontate su due copie a stampa e sulle loro figure.
// Casella = tavola * 18 + riga * 3 + colonna. Tavola 0 = Sirio in basso, 6 = Naos in alto. Riga 0 = lato del Nero, riga 5 = lato del Bianco. Scura se riga + colonna è pari.
// Pezzo = 0 niente, altrimenti 1-9 per il Bianco e negativo per il Nero: 1 Sale(Sale), 2 Sale(Mercurio), 3 Sale(Zolfo), 4 Mercurio(Sale) … 9 Zolfo(Zolfo). Il primo segno dice come muove.
//  · dopo ogni mossa il pezzo diventa il seguente; dopo il nono si ricomincia
//  · Sale: un passo in diagonale (casella vicina dello stesso colore), oppure una tavola su o giù su una casella libera dello stesso colore
//  · Mercurio: qualunque casella libera della sua tavola, o di quelle fino a due tavole su o giù · Zolfo: qualunque casella libera di qualunque tavola
//  · cattura solo Zolfo(Zolfo), e solo da Naos: prende qualunque pezzo dell'altro che non stia su Naos, ne occupa il posto e diventa Sale(Sale)
//  · su Mira un pezzo resta tre mosse, contando quella con cui arriva: poi deve muovere, sulla tavola o fuori
//  · vince chi mette tre pezzi di Sale nella figura stabilita su Mira
// Non è scritto chi comincia. Lettura nostra: «tre mosse» sono quelle di chi possiede il pezzo; una mossa su Mira fa ripartire il conto; se tutti e due restano con meno di tre pezzi la figura è impossibile ed è patta.
export const TAVOLE = ['Sirio', 'Arturo', 'Antares', 'Mira', 'Rigel', 'Deneb', 'Naos'], MIRA = 3, NAOS = 6, N = 126, RESTA = 3;
export const PRINCIPI = ['Sale', 'Mercurio', 'Zolfo'];
export const primo = p => (Math.abs(p) - 1) / 3 | 0, secondo = p => (Math.abs(p) - 1) % 3, poi = p => p > 0 ? p % 9 + 1 : -(-p % 9 + 1);
export const nome = p => `${PRINCIPI[primo(p)]} di ${PRINCIPI[secondo(p)]}`;
export const tav = k => k / 18 | 0, riga = k => (k % 18) / 3 | 0, col = k => k % 3, scura = k => (riga(k) + col(k)) % 2 === 0;
// le due disposizioni delle figure: [riga, colonna, secondo segno, lato]
const TRE = [[0, 0, 1, -1], [0, 2, 0, -1], [1, 1, 2, -1], [4, 1, 2, 1], [5, 0, 0, 1], [5, 2, 1, 1]], SEI = [...TRE, [2, 0, 1, -1], [2, 1, 2, 1], [2, 2, 0, -1], [3, 0, 0, 1], [3, 1, 2, -1], [3, 2, 1, 1]];
export function inizio(chi = 1) { const P = new Int8Array(N); [[0, SEI, 0], [1, TRE, 0], [2, SEI, 1], [4, TRE, 1], [5, SEI, 2], [6, TRE, 2]].forEach(([t, L, p]) => { for (const [r, c, s, l] of L) P[t * 18 + r * 3 + c] = l * (p * 3 + s + 1); }); return { P, E: new Int8Array(18), chi, n: 0 }; }
// la figura da comporre: per ognuno è il posto di partenza dell'altro, su Mira, con i tre pezzi di Sale
export const FIGURA = { 1: [[54, 2], [56, 1], [54 + 4, 3]], '-1': [[54 + 15, 1], [54 + 17, 2], [54 + 13, 3]] };
const VIC = [], COL = [[], []]; for (let i = 0; i < 18; i++) { const r = i / 3 | 0, c = i % 3; COL[(r + c) % 2].push(i); VIC[i] = []; for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) if (r + a >= 0 && r + a < 6 && c + b >= 0 && c + b < 3) VIC[i].push((r + a) * 3 + c + b); }
// dove può arrivare un pezzo sulle caselle libere, senza guardare chi c'è
const GIRO = [[], [], []]; for (let k = 0; k < N; k++) { const t = k / 18 | 0, i = k % 18, co = COL[((i / 3 | 0) + i % 3) % 2]; GIRO[0][k] = [...VIC[i].map(j => t * 18 + j), ...[t - 1, t + 1].filter(u => u >= 0 && u < 7).flatMap(u => co.map(j => u * 18 + j))]; GIRO[1][k] = []; GIRO[2][k] = []; for (let j = 0; j < N; j++) if (j !== k) { if (Math.abs((j / 18 | 0) - t) < 3) GIRO[1][k].push(j); GIRO[2][k].push(j); } }
export const obbligo = S => { for (let i = 0; i < 18; i++) if (S.P[54 + i] * S.chi > 0 && S.E[i] >= RESTA && mete(S, 54 + i).length) return 54 + i; return -1; };
export const cattura = (S, k, j) => Math.abs(S.P[k]) === 9 && k >= 108 && j < 108 && S.P[j] * S.P[k] < 0;
export const puo = (S, k, j) => { const p = S.P[k]; if (!p || k === j) return false; const q = S.P[j]; if (q) return cattura(S, k, j); const f = primo(p); if (f === 2) return true; const d = Math.abs((j / 18 | 0) - (k / 18 | 0)); if (f === 1) return d < 3; return d === 0 ? VIC[k % 18].includes(j % 18) : d === 1 && scura(j) === scura(k); };
export const mete = (S, k) => { const p = S.P[k]; if (!p) return []; const L = GIRO[primo(p)][k].filter(j => !S.P[j]); if (Math.abs(p) === 9 && k >= 108) for (let j = 0; j < 108; j++) if (S.P[j] * p < 0) L.push(j); return L; };
export const da = m => m >> 7, a = m => m & 127, fai = (k, j) => k * 128 + j;
export function mosse(S) { const o = obbligo(S), R = []; for (let k = o < 0 ? 0 : o; k < (o < 0 ? N : o + 1); k++) if (S.P[k] * S.chi > 0) for (const j of mete(S, k)) R.push(k * 128 + j); return R; }
export function applica(S, m) { const k = m >> 7, j = m & 127, P = S.P.slice(), E = S.E.slice(); P[j] = poi(P[k]); P[k] = 0; if (k >= 54 && k < 72) E[k - 54] = 0; if (j >= 54 && j < 72) E[j - 54] = 0; for (let i = 0; i < 18; i++) if (P[54 + i] * S.chi > 0) E[i]++; return { P, E, chi: -S.chi, n: S.n + 1 }; }
export const fatta = (P, c) => FIGURA[c].every(([k, f]) => P[k] === c * f);
export const messi = (P, c) => FIGURA[c].map(([k, f]) => P[k] === c * f);
export const conta = (P, c) => { let n = 0; for (const p of P) if (p * c > 0) n++; return n; };
export function finita(S) { for (const c of [1, -1]) if (fatta(S.P, c)) return { v: c, come: 'figura' }; if (conta(S.P, 1) < 3 && conta(S.P, -1) < 3) return { v: 0, come: 'pochi' }; return mosse(S).length ? null : { v: 0, come: 'fermo' }; }
// tutte le mosse che completano subito la figura di chi muove (non quelle di un pezzo che ne fa già parte: lascerebbe vuoto il suo posto)
export function subito(S) { const c = S.chi, M = messi(S.P, c), n = M.filter(Boolean).length; if (n < 2) return []; const [q, f] = FIGURA[c][M.indexOf(false)] || [], o = obbligo(S), R = []; if (q === undefined) return []; const era = c * (f === 1 ? 9 : f - 1); const gia = k => FIGURA[c].some(([z]) => z === k); if (o >= 0) return S.P[o] === era && !gia(o) && puo(S, o, q) ? [fai(o, q)] : []; for (let k = 0; k < N; k++) if (S.P[k] === era && !gia(k) && puo(S, k, q)) R.push(fai(k, q)); return R; }
// le mosse che vincono in due qualunque cosa risponda l'altro: prova davvero tutte le risposte
export function inDue(S, max = 99) { const R = [], c = S.chi; if (subito(S).length || messi(S.P, c).filter(Boolean).length < 1) return R; for (const m of mosse(S)) { const A = applica(S, m); if (messi(A.P, c).filter(Boolean).length < 2 || !subito({ ...A, chi: c }).length || subito(A).length) continue; if (mosse(A).every(r => subito(applica(A, r)).length)) { R.push(m); if (R.length >= max) break; } } return R; }
// ---------- l'avversario
// DI[lato][posto][pezzo][casella] = quante mosse servono a quel pezzo, a tavole vuote, per arrivare nel suo posto della figura col segno giusto
let DI; const prepara = () => { if (DI) return DI; DI = {}; for (const c of [1, -1]) DI[c] = FIGURA[c].map(([q, f]) => { const D = Array.from({ length: 10 }, () => new Uint8Array(N).fill(30)); D[f][q] = 0; let fronte = [[f, q]]; for (let d = 1; fronte.length; d++) { const nu = []; for (const [t, k] of fronte) { const u = t === 1 ? 9 : t - 1; for (const j of GIRO[(u - 1) / 3 | 0][k]) if (D[u][j] > d) { D[u][j] = d; nu.push([u, j]); } } fronte = nu; } return D; }); return DI; };
// quante mosse mancano alla figura, contando il tempo su Mira e i posti occupati. In un giro solo per i due lati e per il peso dei pezzi
const VAL = [0, 1, 1.2, 1.4, 1.2, 1.3, 1.5, 1.9, 2.4, 2.8], B = new Int16Array(36), MA = [0, 0], ME = [0, 0], AR = [0, 0], NU = [0, 0];
function misura(S) {
  const D = prepara(), D1 = D[1], D2 = D[-1], P = S.P; for (let i = 0; i < 36; i += 2) { B[i] = 60; B[i + 1] = -1; } MA[0] = MA[1] = AR[0] = AR[1] = NU[0] = NU[1] = 0;
  for (let k = 0; k < N; k++) { const p = P[k]; if (!p) continue; const w = p > 0 ? 0 : 1, q = p > 0 ? p : -p, X = w ? D2 : D1; NU[w]++; MA[w] += VAL[q]; if (k >= 108 && q === 9) AR[w]++; for (let s = 0; s < 3; s++) { const d = X[s][q][k], o = w * 18 + s * 6; if (d < B[o]) { B[o + 4] = B[o + 2]; B[o + 5] = B[o + 3]; B[o + 2] = B[o]; B[o + 3] = B[o + 1]; B[o] = d; B[o + 1] = k; } else if (d < B[o + 2]) { B[o + 4] = B[o + 2]; B[o + 5] = B[o + 3]; B[o + 2] = d; B[o + 3] = k; } else if (d < B[o + 4]) { B[o + 4] = d; B[o + 5] = k; } } }
  for (let w = 0; w < 2; w++) { const o = w * 18, F = FIGURA[w ? -1 : 1], c = w ? -1 : 1; let best = 60, inv = 0; for (let s = 0; s < 3; s++) { const p = P[F[s][0]]; if (p && p !== c * F[s][1]) inv += p * c > 0 ? .3 : .45; }
    for (let x = o; x < o + 6; x += 2) for (let y = o + 6; y < o + 12; y += 2) { if (B[y + 1] === B[x + 1]) continue; for (let z = o + 12; z < o + 18; z += 2) { if (B[z + 1] === B[x + 1] || B[z + 1] === B[y + 1]) continue; const tot = B[x] + B[y] + B[z]; let n = tot; if (n >= best) continue; if (!B[x] && tot > RESTA - S.E[B[x + 1] - 54]) n += 4; if (!B[y] && tot > RESTA - S.E[B[y + 1] - 54]) n += 4; if (!B[z] && tot > RESTA - S.E[B[z + 1] - 54]) n += 4; if (n < best) best = n; } } ME[w] = best + inv; }
}
export const manca = (S, c) => { misura(S); return ME[c > 0 ? 0 : 1]; };
const LUNG = [0, 1, 1.75, 2.3, 2.7, 3];
export function valuta(S, c, w = PESI) { misura(S); const i = c > 0 ? 0 : 1, j = 1 - i, io = ME[i], lui = ME[j]; return w.pezzo * (MA[i] - MA[j]) + w.arma * (LUNG[Math.min(5, AR[i])] - LUNG[Math.min(5, AR[j])]) + w.corsa * (lui - io) + (io < 3 ? (3 - io) * w.vicino : 0) - (lui < 3 ? (3 - lui) * w.vicino * 1.1 : 0) + (NU[i] < 3 ? -200 : 0) + (NU[j] < 3 ? 200 : 0) + (S.chi === c ? w.tratto : -w.tratto); }
export const PESI = { pezzo: 9, arma: 30, corsa: 40, vicino: 14, tratto: 16 };
const VINTA = 1e5;
// solo le mosse che hanno un motivo: catture, blocchi, avvicinarsi alla figura, armarsi su Naos, sottrarsi alla cattura
export function scelte(S, quante, w = PESI) {
  misura(S); const V = subito(S); if (V.length) return [[V[0], VINTA]]; const c = S.chi, o = obbligo(S), D = prepara()[c], X = new Set(), F = FIGURA[c], G = FIGURA[-c], armi = AR[c > 0 ? 1 : 0] > 0, visti = new Set();
  if (o >= 0) for (const j of mete(S, o)) X.add(fai(o, j)); else for (let k = 0; k < N; k++) {
    const p = S.P[k] * c; if (p <= 0) continue; if (p > 6) { const t = k < 54 ? 0 : k < 72 ? k : k < 108 ? 1 : 2, u = p * 1000 + t; if (visti.has(u)) continue; visti.add(u); } if (p === 9 && k >= 108) for (let j = 0; j < 108; j++) if (S.P[j] * c < 0) X.add(fai(k, j)); for (const [q] of G) if (!S.P[q] && puo(S, k, q)) X.add(fai(k, q));
    if (p === 8) for (let j = 108; j < N; j++) if (!S.P[j] && j !== k) { X.add(fai(k, j)); break; }
    for (let s = 0; s < 3; s++) { const d = D[s][p][k]; if (!d || d > 6) continue; const pp = p % 9 + 1; let n = 0; const L = GIRO[(p - 1) / 3 | 0][k], g = (S.n * 7 + k * 5) % L.length; for (let i = 0; i < L.length && n < 3; i++) { const j = L[(i + g) % L.length]; if (!S.P[j] && D[s][pp][j] < d) { X.add(fai(k, j)); n++; } } if (armi && p > 6) for (let j = 108; j < N; j++) if (!S.P[j] && D[s][pp][j] < d) { X.add(fai(k, j)); break; } }
  }
  if (!X.size) for (const m of mosse(S).slice(0, 60)) X.add(m); const R = []; for (const m of X) R.push([m, valuta(applica(S, m), c, w)]); R.sort((x, y) => y[1] - x[1]); return R.length > quante ? R.slice(0, quante) : R;
}
function cerca(S, d, al, be, largo, st) { st.n++; const L = scelte(S, d > 1 ? largo[Math.min(largo.length - 1, st.p - d)] : 1, st.w); if (!L.length) return 0; if (L[0][1] === VINTA) return VINTA + d; if (d <= 1) return L[0][1]; let b = -1e9; for (const [m] of L) { const A = applica(S, m), x = -cerca(A, d - 1, -be, -al, largo, st); if (x > b) b = x; if (x > al) al = x; if (al >= be) break; } return b; }
// profondità, larghezza a ogni passo, quanto è larga la scelta finale, quanto spesso si distrae, quanto spesso non vede la minaccia
export const LIVELLI = { neofita: [2, [14], 26, .22], adepto: [3, [16, 9], 9, .06], maestro: [4, [20, 12, 7], 3, 0], magister: [6, [22, 12, 8, 6, 5], 0, 0] };
export const impronta = S => S.P.join() + S.chi;
export async function pensa(S, liv, passo, viste = [], rnd = Math.random, w = PESI) {
  const [prof, largo, sparso, dis] = LIVELLI[liv], L = scelte(S, largo[0], w), c = S.chi; if (L[0][1] === VINTA) return L[0][0]; const st = { n: 0, p: prof, w }, R = [], t0 = performance.now(); let al = -1e9;
  for (const [m] of L) { if (passo && R.length > 5 && performance.now() - t0 > 6000) break; // su un telefono lento non si aspetta oltre
    const A = applica(S, m); let x = -cerca(A, prof - 1, -1e9, -(al - sparso - 1), largo, st); if (Math.abs(x) < VINTA) { const v = viste.filter(q => q === impronta(A)).length; x -= 25 * v; } R.push([m, x]); if (x > al) al = x; if (passo) await passo(); }
  R.sort((x, y) => y[1] - x[1]); if (rnd() < dis) return R[Math.floor(rnd() * Math.min(R.length, 8))][0]; const B = R.filter(x => x[1] >= R[0][1] - sparso); return B[Math.floor(rnd() * B.length)][0];
}
