// L'orecchio del telefono: dal suono ai fotogrammi, una piccola rete che riconosce i suoni dell'italiano, allineamento alla parola attesa. Niente pagina: si prova con node.
const { exp, log, log10, cos, sin, PI, max, min, floor, round, sqrt, abs } = Math;
export const SR = 16000, PASSO = 160, N = 512, L = 400, BANDE = 26;
// trasformata veloce, reale su 512 punti
const RE = new Float64Array(N), IM = new Float64Array(N), REV = new Uint16Array(N), CW = new Float64Array(N / 2), SW = new Float64Array(N / 2), HA = new Float64Array(L);
for (let i = 0; i < N; i++) { let r = 0; for (let b = 0; b < 9; b++) if (i >> b & 1) r |= 256 >> b; REV[i] = r; } for (let i = 0; i < N / 2; i++) { CW[i] = cos(2 * PI * i / N); SW[i] = -sin(2 * PI * i / N); } for (let i = 0; i < L; i++) HA[i] = .5 - .5 * cos(2 * PI * i / (L - 1));
function fft() { for (let s = 2; s <= N; s <<= 1) { const h = s >> 1, q = N / s; for (let i = 0; i < N; i += s) for (let j = 0; j < h; j++) { const a = i + j, b = a + h, c = CW[j * q], d = SW[j * q], x = RE[b] * c - IM[b] * d, y = RE[b] * d + IM[b] * c; RE[b] = RE[a] - x; IM[b] = IM[a] - y; RE[a] += x; IM[a] += y; } } }
const mel = f => 2595 * log10(1 + f / 700), hz = m => 700 * (10 ** (m / 2595) - 1), FB = (() => { const a = mel(60), b = mel(7700), P = Array.from({ length: BANDE + 2 }, (_, i) => hz(a + (b - a) * i / (BANDE + 1)) * N / SR); return Array.from({ length: BANDE }, (_, k) => { const [l, c, r] = [P[k], P[k + 1], P[k + 2]], W = []; for (let i = max(1, floor(l)); i <= min(255, Math.ceil(r)); i++) { const w = i <= c ? (i - l) / (c - l) : (r - i) / (r - c); if (w > 0) W.push([i, w]); } return W; }); })();
// quanto è periodico un pezzo di suono, 0-1, con l'altezza della voce: autocorrelazione sotto 1000 Hz
export function voce(x, c, n = 560) { const a = max(0, c - (n >> 1)), b = min(x.length, a + n); if (b - a < 420) return [0, 0]; let e = 0; for (let i = a; i < b; i++) e += x[i] * x[i]; if (e < 1e-7) return [0, 0]; let mx = 0, lg = 0; for (let l = 40; l <= 228; l += 2) { let s = 0, p = 0, q = 0; for (let i = a; i + l < b; i += 2) { const u = x[i], v = x[i + l]; s += u * v; p += u * u; q += v * v; } const r = s / sqrt(p * q + 1e-12); if (r > mx) { mx = r; lg = l; } } return [mx, lg ? SR / lg : 0]; }
// passa basso leggero, per sentire la gola sotto il fruscio
export function basso(x, f = 700) { const k = exp(-2 * PI * f / SR), y = new Float32Array(x.length); let a = 0, b = 0, m = 0; for (let i = 0; i < x.length; i++) { m += .004 * (x[i] - m); a = (1 - k) * (x[i] - m) + k * a; b = (1 - k) * a + k * b; y[i] = b; } return y; }
// fotogrammi: M bande in dB (per riga), E energia in dB, V periodicità, lo = energia sotto 500 Hz, hi = sopra 3000 Hz
export function fotogrammi(x) {
  const T = max(0, floor((x.length - L) / PASSO) + 1), M = new Float32Array(T * BANDE), E = new Float32Array(T), V = new Float32Array(T), lo = new Float32Array(T), hi = new Float32Array(T), F = new Float32Array(T), y = basso(x);
  for (let t = 0; t < T; t++) { const o = t * PASSO; RE.fill(0); IM.fill(0); let e = 0; for (let i = 0; i < L; i++) { const v = x[o + i], p = i + o ? x[o + i - 1] : 0; e += v * v; RE[REV[i]] = (v - .95 * p) * HA[i]; } fft(); let a = 1e-9, b = 1e-9; for (let i = 1; i < 256; i++) { const p = RE[i] * RE[i] + IM[i] * IM[i]; RE[i] = p; if (i < 3) continue; if (i < 16) a += p; else if (i > 96) b += p; } lo[t] = 10 * log10(a); hi[t] = 10 * log10(b); for (let k = 0; k < BANDE; k++) { let s = 1e-7; for (const [i, w] of FB[k]) s += w * RE[i]; M[t * BANDE + k] = 10 * log10(s); } E[t] = 10 * log10(e / L + 1e-9); const q = voce(y, o + 200); V[t] = q[0]; F[t] = q[1]; }
  return { T, M, E, V, F, lo, hi, A: busta(x) };
}
// ---- dalla parola segnata ai suoni: [{ p, g (doppio), i lettera, n lettere }]. p: a e E i o O u (E O aperte), N gn, L gl, S sc, C c dolce, G g dolce, T z sorda, D z sonora; 'è?' 'ò?' due modi
const VO = { a: 'a', à: 'a', e: 'e', é: 'e', è: 'E', ê: 'e|E', i: 'i', ì: 'i', o: 'o', ó: 'o', ò: 'O', ô: 'o|O', u: 'u', ù: 'u' }, VOC = /[aàeéèêiìoóòôuù]/, MOL = /[eéèêiì]/;
export function fonemi(m) {
  const F = [], L = [...m], v = c => c && VOC.test(c); let i = 0; const via = (p, n, g = 0) => { const f = { p, g, i, n }; if ('àéèêìóòôù'.includes(L[i])) f.a = 1; if (F.length && ' ’\''.includes(L[i - 1])) f.sp = 1; F.push(f); i += n; };
  while (i < L.length) {
    const c = L[i], d = L[i + 1], e = L[i + 2], tra = F.length && v(L[i - 1]); if (c === ' ' || c === '’' || c === "'") { i++; continue; }
    if (VO[c]) { if ((c === 'i' || c === 'u') && v(d) && !(c === 'i' && d === 'ì')) F.push({ p: c, g: 0, i, n: 1, semi: 1 }), i++; else via(VO[c], 1); continue; }
    if (c === 'h') { i++; continue; }
    const muta = k => L[i + k] === 'i' && v(L[i + k + 1]) ? 1 : 0; // la i di ciao, giù, figlio non si sente
    if ((c === 'c' || c === 'g') && d === c) { const q = L[i + 2]; if (MOL.test(q || '')) via(c === 'c' ? 'C' : 'G', 2 + muta(2), 1); else via(c === 'c' ? 'k' : 'g', q === 'h' ? 3 : 2, 1); continue; }
    if (c === 's' && d === 'c' && MOL.test(e || '')) { via('S', 2 + muta(2), tra ? 1 : 0); continue; }
    if (c === 'g' && d === 'n') { via('N', 2 + (L[i + 2] === 'i' && v(L[i + 3]) ? 1 : 0), tra ? 1 : 0); continue; }
    if (c === 'g' && d === 'l' && (e === 'i' || e === 'ì')) { via('L', 2 + muta(2), tra ? 1 : 0); continue; }
    if (c === 'c' || c === 'g') { if (MOL.test(d || '')) via(c === 'c' ? 'C' : 'G', 1 + muta(1)); else via(c === 'c' ? 'k' : 'g', d === 'h' ? 2 : 1); continue; }
    if (c === 'q') { via('k', 1); continue; } if (c === 'c') { via('k', 1); continue; }
    if ('zżẑ'.includes(c)) { const g = d === c; via(c === 'ż' ? 'D' : c === 'ẑ' ? 'T|D' : 'T', g ? 2 : 1, g || tra && v(L[i + (g ? 2 : 1)]) ? 1 : 0); continue; }
    if ('sṡŝ'.includes(c)) { const g = d === 's'; via(c === 'ṡ' ? 'z' : c === 'ŝ' ? 's|z' : 's', g ? 2 : 1, g ? 1 : 0); continue; }
    if ('bdflmnprtv'.includes(c)) { const g = d === c || c === 'c' && d === 'q'; via(c, g ? 2 : 1, g ? 1 : 0); continue; } i++;
  }
  for (let j = 1; j < F.length; j++) if (F[j - 1].p === 'k' && F[j].p === 'k' && !F[j - 1].g) { F[j - 1] = { ...F[j - 1], g: 1, n: 2 }; F.splice(j, 1); } return F;
}
// ---- classi della rete: - silenzio, E O aperte, N gn, L gl, S sc, Z g dolce senza silenzio, t_ d_ silenzio prima dello scoppio (senza e con la voce)
export const CL = ['-', 'a', 'e', 'E', 'i', 'o', 'O', 'u', 'm', 'n', 'N', 'l', 'L', 'r', 's', 'z', 'S', 'Z', 'f', 'v', 't_', 'd_', 'p', 't', 'k', 'b', 'd', 'g'], IX = Object.fromEntries(CL.map((c, i) => [c, i]));
const ESP = { C: ['t_', 'S'], G: ['d_', 'Z'], T: ['t_', 's'], D: ['d_', 'z'], p: ['t_', 'p'], t: ['t_', 't'], k: ['t_', 'k'], b: ['d_', 'b'], d: ['d_', 'd'], g: ['d_', 'g'] };
// stati attesi: [classe, indice del suono, si può saltare]
// fra due parole ci può essere una pausa (sp)
export const stati = F => [['-', -1, 1], ...F.flatMap((f, k) => [...(f.sp && k ? [['-', -2, 1]] : []), ...(ESP[f.p] || [f.p]).map(c => [c, k, 'ptkbdg'.includes(c) ? 1 : 0])]), ['-', -1, 1]];
// tutte le letture di una parola con suoni a due modi
export const letture = F => F.reduce((A, f) => A.flatMap(a => f.p.split('|').map(p => [...a, { ...f, p }])), [[]]);
const DIM = 31;
export function norma(q) { const { T, M, E, V, lo, hi, A } = q, Z = new Float32Array(T * DIM), am = [...A].sort((a, b) => a - b)[floor(A.length * .95)], so = [...E].sort((a, b) => a - b), mx = so[floor(T * .95)], mu = new Float64Array(BANDE); let n = 0, pm = -1e9; for (const v of M) pm = max(pm, v); for (let t = 0; t < T; t++) if (E[t] > mx - 28) { n++; for (let k = 0; k < BANDE; k++) mu[k] += M[t * BANDE + k]; } for (let k = 0; k < BANDE; k++) mu[k] /= n || 1; for (let t = 0; t < T; t++) { for (let k = 0; k < BANDE; k++) Z[t * DIM + k] = (max(M[t * BANDE + k], pm - 65) - mu[k]) / 12; Z[t * DIM + 26] = (E[t] - mx) / 15; Z[t * DIM + 27] = V[t] * 2 - 1; Z[t * DIM + 28] = (hi[t] - lo[t]) / 20; for (let k = 0; k < 2; k++) Z[t * DIM + 29 + k] = max(-3.5, (A[min(A.length - 1, 2 * t + 1 + k)] - am) / 15); } return Z; }
// la rete: numeri a un byte, tre strati
export function apriRete(R) { const s = atob(R.b), b = new Int8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); let o = 0; return R.d.map(([n, m, k]) => { const W = new Float32Array(n * m); for (let i = 0; i < n * m; i++) W[i] = b[o++] * k; return { n, m, W }; }).reduce((A, w, i, L) => (i < 3 ? A.push([w, L[i + 3]]) : 0, A), []); }
// log-verosimiglianza di ogni classe per ogni fotogramma
export function ascoltaRete(St, Z, T, pr) { const P = new Float32Array(T * CL.length); let x = new Float32Array(DIM * 9); for (let t = 0; t < T; t++) { for (let c = -4; c <= 4; c++) x.set(Z.subarray(min(T - 1, max(0, t + c)) * DIM, min(T - 1, max(0, t + c)) * DIM + DIM), (c + 4) * DIM); let h = x; St.forEach(([w, bi], l) => { const y = new Float32Array(w.m); for (let j = 0; j < w.m; j++) y[j] = bi.W[j]; for (let i = 0; i < w.n; i++) { const v = h[i]; if (v) for (let j = 0, o = i * w.m; j < w.m; j++) y[j] += v * w.W[o + j]; } if (l < 2) for (let j = 0; j < w.m; j++) if (y[j] < 0) y[j] = 0; h = y; }); const m = max(...h); let s = 0; for (const v of h) s += exp(v - m); s = log(s) + m; for (let j = 0; j < CL.length; j++) P[t * CL.length + j] = h[j] - s - .6 * pr[j]; } return P; }
// allineamento: il percorso migliore fra gli stati attesi. → { al: stato per fotogramma, sc: punteggio per fotogramma }
export function allinea(P, T, S) {
  const E = []; S.forEach(([c, , sk], j) => { const r = c === '-' || sk ? 1 : 2; for (let q = 0; q < r; q++) E.push([IX[c], j, q === 0, q === r - 1]); }); const n = E.length, nC = CL.length; if (T < n) return null;
  const PR = E.map(([, , ini], a) => { const p = [a]; if (a) p.push(a - 1); if (ini) { let b = a - 1; while (b >= 0 && S[E[b][1]][2]) { const jb = E[b][1]; while (b >= 0 && E[b][1] === jb) b--; if (b >= 0) p.push(b); } } return p; });
  let D = new Float64Array(n).fill(-1e9); const B = new Int16Array(T * n); E.forEach((e, a) => { if (e[2] && S.slice(0, e[1]).every(s => s[2])) D[a] = P[e[0]]; });
  for (let t = 1; t < T; t++) { const X = new Float64Array(n); for (let a = 0; a < n; a++) { let m = -1e18, k = 0; for (const p of PR[a]) if (D[p] > m) { m = D[p]; k = p; } X[a] = m + P[t * nC + E[a][0]]; B[t * n + a] = k; } D = X; }
  let a = -1; E.forEach((e, i) => { if (e[3] && S.slice(e[1] + 1).every(s => s[2]) && (a < 0 || D[i] > D[a])) a = i; }); const sc = D[a] / T, al = new Int16Array(T); for (let t = T - 1; t >= 0; t--) { al[t] = E[a][1]; a = B[t * n + a]; } return { al, sc };
}
// l'onda sopra i 1200 Hz, un numero ogni 5 millesimi: lì si vede il silenzio fra la vocale e il soffio
export function busta(x) { const w = Math.tan(PI * 1200 / SR), d = 1 / (1 + 1.41421 * w + w * w), a1 = 2 * (w * w - 1) * d, a2 = (1 - 1.41421 * w + w * w) * d, n = max(1, floor((x.length - 160) / 80) + 1), S = new Float64Array(n + 2), A = new Float32Array(n); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < x.length; i++) { const v = x[i], y = d * (v - 2 * x1 + x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = y; const k = i / 80 | 0; if (k <= n) S[k] += y * y; } for (let j = 0; j < n; j++) A[j] = 10 * log10((S[j] + S[j + 1]) / 160 + 1e-9); return A; }
// il buco fra la vocale prima e il soffio: profondità (dB), larghezza (millesimi) a metà e a 10 dB, salita dopo, dove sta, livello dei bordi
export function buco(A, v0, a, b) { const n = A.length, J = t => max(0, min(n - 1, 2 * t + 1)), pk = (c, d) => { let k = c; for (let j = c; j <= d; j++) if (A[j] > A[k]) k = j; return k; }, jv = pk(J(v0), J(a)), jf = pk(min(n - 1, J(a) + 1), J(b)); let k = jv; for (let j = jv; j <= jf; j++) if (A[j] < A[k]) k = j; const lev = min(A[jv], A[jf]), g = lev - A[k]; let l = 0, l1 = 0, su = 0, i0 = k, i1 = k; while (i0 > jv && A[i0 - 1] < lev - g / 2) i0--; while (i1 < jf && A[i1 + 1] < lev - g / 2) i1++; l = g > 3 ? i1 - i0 + 1 : 0; for (let j = jv; j <= jf; j++) if (A[j] < lev - 10) l1++; for (let j = k; j + 2 <= min(n - 1, jf); j++) su = max(su, A[j + 2] - A[j]); return { g, l: l * 5, l1: l1 * 5, su, da: i0 * 80, a: i1 * 80 + 160, lev, k }; }
// quanto la voce somiglia alla parola attesa: media, sui fotogrammi di voce, della distanza dal suono che la rete sceglierebbe da sola. 0 = perfetto
// la parola si riconosce anche se un suono è detto nell'altro modo: qui si guarda solo se è quella parola, il giudizio viene dopo
const PARI = Object.fromEntries(Object.entries({ e: 'E', E: 'e', o: 'O', O: 'o', s: 'z S', z: 's', S: 'Z s', Z: 'S', t_: 'd_ S', d_: 't_ Z', L: 'l i' }).map(([c, v]) => [c, [c, ...v.split(' ')].map(x => IX[x])]));
export function intesa(P, T, S, al) { const nC = CL.length; let s = 0, n = 0; for (let t = 0; t < T; t++) { const c = S[al[t]][0]; let m = -1e9, k = 0; for (let j = 0; j < nC; j++) if (P[t * nC + j] > m) { m = P[t * nC + j]; k = j; } if (c === '-' && !k) continue; let q = P[t * nC + IX[c]]; for (const j of PARI[c] || []) q = Math.max(q, P[t * nC + j]); s += q - m; n++; } return n ? s / n : -99; }
// i due modi fra cui si decide, per tipo di suono
export const DUE = { e: ['E', 'e'], o: ['O', 'o'], s: ['z', 's'], z: ['D', 'T'], c: ['S', 'C'], g: ['Z', 'G'], gl: ['i', 'L'], d: null };
export const tipoDi = f => ({ e: 'e', E: 'e', o: 'o', O: 'o', s: 's', z: 's', T: 'z', D: 'z', C: 'c', G: 'g', L: 'gl' })[f.p];
const con = (F, k, p) => p === 'li' ? [...F.slice(0, k), { p: 'l' }, { p: 'i' }, ...F.slice(k + 1)] : F.map((f, i) => i === k ? { ...f, p } : f);
const med = (A, a, b) => { let s = 0; for (let t = a; t < b; t++) s += A[t]; return b > a ? s / (b - a) : 0; }, MIN = (A, a, b) => { let m = 1e9; for (let t = a; t < b; t++) if (A[t] < m) m = A[t]; return m; }, MAX = (A, a, b) => { let m = -1e9; for (let t = a; t < b; t++) if (A[t] > m) m = A[t]; return m; };
// le misure di un suono dentro la parola: tipo t, suono k di F. → { x: numeri per il giudice, a, b: fotogrammi del suono, ... } o null se non si trova
export function misure(q, P, F, k, t) {
  const { T, E, V, lo, hi } = q, nC = CL.length, giro = G => { const S = stati(G), r = allinea(P, T, S); return r && { ...r, S }; }; let R, llr = 0, extra = [], W = 1;
  if (t === 'd') R = giro(F); else { const [A, B] = DUE[t], a = giro(con(F, k, A)), b = giro(con(F, k, B)); if (!a || !b) return null; if (t === 'gl') { const l = giro(con(F, k, 'li')); extra = [l ? (l.sc - b.sc) * T : -9]; } llr = (a.sc - b.sc) * T; R = a.sc > b.sc ? a : b; } if (!R) return null;
  const S = R.S, I = []; for (let u = 0; u < T; u++) { const i = S[R.al[u]][1]; if (i >= 0) (I[i] ||= [u, u])[1] = u + 1; } const s = I[k]; if (!s) return null; const [a, b] = s, pr = I[k - 1], nx = I[k + 1], n = I.filter(Boolean).length, tot = (I.filter(Boolean).at(-1)[1] - I.find(Boolean)[0]) / n, tv = [pr, nx].filter(Boolean), dp = pr ? pr[1] - pr[0] : 0, dn = nx ? nx[1] - nx[0] : 0;
  const m = a + ((b - a) * .2 | 0), z = max(m + 1, b - ((b - a) * .2 | 0)), vl = tv.length ? max(...tv.map(([c, d]) => MAX(lo, c, d))) : MAX(lo, 0, T), vh = MAX(hi, a, b), D = b - a;
  const post = (A, B) => { let x = 0; for (let u = a; u < b; u++) x += max(-5, min(5, P[u * nC + IX[A]] - P[u * nC + IX[B]])); return x / D; };
  const bu = 'cgd'.includes(t) && t !== 'gl' ? buco(q.A, pr ? pr[0] : a, a, b) : null;
  const lg = x => log(max(1, x)); let x;
  if (t === 'e' || t === 'o') x = [max(-12, min(12, llr)), post(...DUE[t]), t === 'e' ? post('E', 'a') : post('O', 'a'), t === 'e' ? post('e', 'i') : post('o', 'u')];
  if (t === 's') { const vm = med(V, m, z), l = med(lo, m, z) - vl; x = [max(-15, min(15, llr)) / sqrt(D), post('z', 's'), vm, l, MIN(V, m, z), med(lo, m, z) - med(hi, m, z)]; }
  if (t === 'z') { const vm = med(V, m, z), l = med(lo, m, z) - vl; x = [max(-15, min(15, llr)), max(post('z', 's'), post('d_', 't_')), vm, l, med(V, a, (a + b) >> 1), med(lo, a, (a + b) >> 1) - vl, lg(D)]; }
  if (t === 'c' || t === 'g') x = [max(-15, min(15, llr)), bu.g, bu.l, bu.l1, bu.su, lg(D), t === 'c' ? post('t_', 'S') : post('d_', 'Z'), med(V, m, z)];
  if (t === 'gl') x = [max(-15, min(15, llr)), max(-15, min(15, extra[0])), post('L', 'i'), post('L', 'l'), lg(D), MIN(E, a, b) - (pr ? MAX(E, pr[0], pr[1]) : MAX(E, 0, T))];
  if (t === 'd') x = [lg(D), lg(dp), lg(dn), log(tot), bu.g, bu.l1 / 10, bu.l / 10, MIN(E, a, b) - MAX(E, 0, T)];
  // ritratto del suono: il fotogramma in mezzo al suono prima, cinque dentro, uno in mezzo a quello dopo
  const Z = q.Z, v = Z && new Float32Array(7 * DIM); if (v) [pr ? (pr[0] + pr[1]) >> 1 : max(0, a - 4), a, a + D / 4 | 0, a + D / 2 | 0, a + D * 3 / 4 | 0, b - 1, nx ? (nx[0] + nx[1]) >> 1 : min(T - 1, b + 3)].forEach((t, i) => v.set(Z.subarray(t * DIM, t * DIM + DIM), i * DIM));
  return { x, v, a, b, D, dp, dn, tot, bu, vm: med(V, m, z), llr, extra, al: R.al, S, I, sc: R.sc };
}
// ---- due modi di dire lo stesso punto: A e B sono i suoni che possono stare al posto degli n suoni dal k in poi. → { x, v, a, b, D } o null
const intorno = (F, k, n, L) => [...F.slice(0, k), ...L.map(p => ({ p })), ...F.slice(k + n)];
export function confronto(q, P, F, k, n, A, B) {
  const { T, E, V, lo, hi } = q, nC = CL.length, giro = L => { const G = intorno(F, k, n, L), S = stati(G), r = allinea(P, T, S); if (!r) return null; let a = -1, b = 0, pa = -1, pb = 0, na = -1, nb = 0, z0 = -1, z1 = 0; const m = k + L.length; for (let t = 0; t < T; t++) { const j = S[r.al[t]][1]; if (j >= k && j < m) { if (a < 0) a = t; b = t + 1; } else if (j === k - 1) { if (pa < 0) pa = t; pb = t + 1; } else if (j === m) { if (na < 0) na = t; nb = t + 1; } if (j >= 0) { if (z0 < 0) z0 = t; z1 = t + 1; } } return a < 0 ? null : { sc: r.sc * T, a, b, pa, pb, na, nb, tot: (z1 - z0) / G.length }; };
  const u = giro(A), w = giro(B); if (!u || !w) return null; const R = u.sc > w.sc ? u : w, llr = max(-25, min(25, u.sc - w.sc)), { a, b, pa, pb, na, nb, tot } = R, D = b - a, m = a + (D * .2 | 0), z = max(m + 1, b - (D * .2 | 0)), lg = x => log(max(1, x)), vl = max(pa >= 0 ? MAX(lo, pa, pb) : -1e9, na >= 0 ? MAX(lo, na, nb) : -1e9, -60), bu = buco(q.A, pa >= 0 ? pa : a, a, b);
  const x = [llr, llr / sqrt(D), lg(D), lg(D) - log(tot), med(V, m, z), MIN(V, m, z), med(lo, m, z) - vl, med(lo, m, z) - med(hi, m, z), bu.g, bu.l1 / 10, MIN(E, a, b) - MAX(E, 0, T), lg(pb - pa) - log(tot)];
  const Z = q.Z, v = new Float32Array(7 * DIM); [pa >= 0 ? (pa + pb) >> 1 : max(0, a - 4), a, a + D / 4 | 0, a + D / 2 | 0, a + D * 3 / 4 | 0, b - 1, na >= 0 ? (na + nb) >> 1 : min(T - 1, b + 3)].forEach((t, i) => v.set(Z.subarray(t * DIM, t * DIM + DIM), i * DIM)); return { x, v, a, b, D, llr, vm: x[4], bu };
}
// quanto un suono atteso è davvero lì: [distanza media e del pezzo migliore dal suono più forte, parte dei fotogrammi in cui vince, durata]. I = pezzi di allineamento
export const pezzi = (S, al, T) => { const I = []; for (let u = 0; u < T; u++) { const i = S[al[u]][1]; if (i >= 0) (I[i] ||= [u, u, []])[1] = u + 1; } return I; };
export function presenza(P, S, al, I, k) { const s = I[k]; if (!s) return null; const nC = CL.length, [a, b] = s, M = []; let vin = 0; for (let t = a; t < b; t++) { const c = S[al[t]][0], L = PARI[c] || [IX[c]]; let g = -1e9, h = -1e9; for (let j = 0; j < nC; j++) { const v = P[t * nC + j]; if (L.includes(j)) g = max(g, v); else h = max(h, v); } M.push(max(-9, min(9, g - h))); if (g > h) vin++; } const n = M.length, o = [...M].sort((x, y) => y - x); return [M.reduce((x, y) => x + y, 0) / n, o[floor(n * .25)], vin / n, log(n), o[0]]; }
// i numeri di ogni vocale piena, per trovare l'accento: [{ k, x }]
export function vocali(q, P, F, S, al, I) { const { T, E, lo, F: f0, V } = q, nC = CL.length, K = F.map((f, k) => k).filter(k => 'aeEioOu'.includes(F[k].p[0]) && !F[k].semi && I[k]); if (K.length < 2) return []; const D = K.map(k => log(I[k][1] - I[k][0])), e = K.map(k => MAX(E, I[k][0], I[k][1])), l = K.map(k => med(E, I[k][0], I[k][1])), h = K.map(k => { let s = 0, n = 0; for (let t = I[k][0]; t < I[k][1]; t++) if (V[t] > .6 && f0[t] > 0) { s += log(f0[t]); n++; } return n ? s / n : 0; }), m = A => A.reduce((a, b) => a + b, 0) / A.length, hm = m(h.filter(Boolean).length ? h.filter(Boolean) : [0]), op = k => { let s = 0; for (let t = I[k][0]; t < I[k][1]; t++) s += max(P[t * nC + IX.E], P[t * nC + IX.O]) - max(P[t * nC + IX.e], P[t * nC + IX.o]); return max(-5, min(5, s / (I[k][1] - I[k][0]))); };
  return K.map((k, i) => { const p = F[k].p[0], doppia = F[k + 1]?.g || F[k + 1] && F[k + 2] && !'aeEioOu'.includes(F[k + 1].p[0]) && !'aeEioOu'.includes(F[k + 2].p[0]) && !F[k + 2].semi ? 1 : 0; return { k, x: [D[i] - m(D), e[i] - max(...e), l[i] - max(...l), h[i] ? (h[i] - hm) * 5 : 0, 'eEoO'.includes(p) ? op(k) : 0, 'eEoO'.includes(p) ? 1 : 0, 'iu'.includes(p) ? 1 : 0, i === K.length - 1 ? 1 : 0, i === 0 ? 1 : 0, doppia, med(V, I[k][0], I[k][1]), I[k + 1] ? 0 : 1, D[i]] }; }); }
// tutto ciò che si vede dentro un pezzo, senza sapere che suono dovrebbe essere: quanto somiglia a ogni classe (prima metà, seconda metà), cinque ritratti e la durata
export function dentro(q, P, a, b) { const nC = CL.length, D = b - a, m = max(a + 1, (a + b) >> 1), u = new Float32Array(2 * nC + 5 * DIM + 1); for (const [c, d, o] of [[a, m, 0], [Math.min(m, b - 1), b, nC]]) for (let j = 0; j < nC; j++) { let s = 0; for (let t = c; t < d; t++) s += max(-10, P[t * nC + j]); u[o + j] = s / (d - c) / 4 + 1; } [a, a + D / 4 | 0, a + D / 2 | 0, a + D * 3 / 4 | 0, b - 1].forEach((t, i) => { for (let j = 0; j < DIM; j++) u[2 * nC + i * DIM + j] = q.Z[t * DIM + j] / 2; }); u[2 * nC + 5 * DIM] = log(D) - 2; return u.map(v => max(-2.5, min(2.5, v))); }
