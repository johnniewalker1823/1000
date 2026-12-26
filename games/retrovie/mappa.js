// Il terreno di Retrovie: esagoni in 19 file (12 le pari, 11 le dispari), uguale per le due parti se si gira il foglio.
import { rng } from '../../js/util.js';
export const LX = 12, LY = 19, N = LX * LY, NEVE = 0, BOSCO = 1, COLLE = 2, ROCCIA = 3, FIUME = 4;
export const NOMI = { fiume: 'Fiume e ponti', boschi: 'Boschi', gole: 'Valichi di roccia', colline: 'Colline' };
export const ix = (x, y) => y * LX + x, dentro = (x, y) => y >= 0 && y < LY && x >= 0 && x < LX - (y & 1), valida = i => dentro(i % LX, Math.floor(i / LX));
export const LARGO = LX, ALTO = (LY - 1) * .866 + 1.155;
// centro di una casella, in larghezze di esagono
export const PX = [], PY = []; for (let i = 0; i < N; i++) { const x = i % LX, y = Math.floor(i / LX); PX.push(x + .5 + (y & 1) * .5); PY.push(y * .866 + .5775); }
export const specchio = i => { const x = i % LX, y = Math.floor(i / LX); return ix(LX - 1 - (y & 1) - x, LY - 1 - y); };
export const VIC = Array.from({ length: N }, (_, i) => { if (!valida(i)) return []; const x = i % LX, y = Math.floor(i / LX), o = y & 1; return [[x + 1, y], [x - 1, y], [x + o, y - 1], [x - 1 + o, y - 1], [x + o, y + 1], [x - 1 + o, y + 1]].filter(p => dentro(...p)).map(p => ix(...p)); });
const cubo = i => { const y = Math.floor(i / LX), q = i % LX - (y - (y & 1)) / 2; return [q, y]; };
const DIS = new Uint8Array(N * N); for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const [q, r] = cubo(a), [Q, R] = cubo(b), u = q - Q, v = r - R; DIS[a * N + b] = (Math.abs(u) + Math.abs(v) + Math.abs(u + v)) / 2; }
export const dist = (a, b) => DIS[a * N + b];
export const ENTRO = Array.from({ length: 6 }, (_, r) => Array.from({ length: N }, (_, a) => { const L = []; if (valida(a)) for (let b = 0; b < N; b++) if (valida(b) && DIS[a * N + b] <= r) L.push(b); return L; }));
// la casella sotto un punto
export function casella(X, Y) { let b = -1, d = 9; const y0 = Math.round((Y - .5775) / .866); for (let y = y0 - 1; y <= y0 + 1; y++) for (let x = Math.floor(X) - 1; x <= Math.floor(X) + 1; x++) if (dentro(x, y)) { const i = ix(x, y), q = Math.hypot(PX[i] - X, PY[i] - Y); if (q < d) { d = q; b = i; } } return b; }
export function mappa(seme, tipo) {
  for (let g = 0; g < 400; g++) { const m = prova(seme + g * 7919, tipo); if (m) return { ...m, seme }; } throw Error('mappa');
}
function prova(seme, tipo) {
  const r = rng(seme); tipo ||= r.pick(['fiume', 'boschi', 'gole', 'colline']); const T = Array(N).fill(NEVE), metti = (i, t) => { T[i] = t; T[specchio(i)] = t; };
  for (let i = 0; i < N; i++) if (!valida(i)) T[i] = ROCCIA;
  const macchia = (t, n, su) => { let c; for (let k = 0; k < 40; k++) { c = r.int(0, N - 1); if (valida(c) && T[c] === NEVE && (!su || su(c))) break; } const L = [c]; metti(c, t); while (--n > 0) { const v = VIC[r.pick(L)].filter(j => T[j] === NEVE); if (v.length) { const j = r.pick(v); metti(j, t); L.push(j); } } };
  // una barriera che attraversa il foglio, dal centro verso i due lati
  const ponti = []; if (tipo === 'fiume' || tipo === 'gole') {
    const t = tipo === 'fiume' ? FIUME : ROCCIA, P = [ix(5, 9)]; let dy = r.pick([-1, 1]); for (let k = 0; k < 30; k++) { const i = P.at(-1), x = i % LX, y = Math.floor(i / LX); if (x >= LX - 1 - (y & 1)) break; const o = y & 1, S = [[x + 1, y], [x + o, y - 1], [x + o, y + 1]]; if (r() < .3) dy = -dy; let j = r() < .4 ? S[0] : S[dy < 0 ? 1 : 2]; if (j[1] < 6 || j[1] > 12) { dy = -dy; j = S[0]; } if (!dentro(...j)) j = S[0]; P.push(ix(...j)); }
    P.forEach(i => metti(i, t)); const A = r.pick([[0, 4], [2, 5], [3], [0, 3], [1, 4]]).filter(k => k < P.length - 1);
    if (t === FIUME) A.forEach(k => { ponti.push(P[k]); if (k) ponti.push(specchio(P[k])); }); else { [...A, ...(A.length < 2 ? [5] : [])].forEach(k => { for (const d of [0, 1]) if (P[k + d] !== undefined && (d === 0 || r() < .5)) metti(P[k + d], NEVE); }); for (const i of P) if (T[i] === ROCCIA && r() < .3) { const v = VIC[i].filter(j => T[j] === NEVE); if (v.length > 2) metti(r.pick(v), ROCCIA); } }
  }
  const nb = tipo === 'boschi' ? 6 : 3; for (let k = 0; k < nb; k++) macchia(BOSCO, r.int(3, tipo === 'boschi' ? 8 : 5)); for (let k = 0; k < (tipo === 'colline' ? 5 : 2); k++) macchia(COLLE, r.int(3, 6)); for (let k = 0; k < (tipo === 'colline' ? 2 : 3); k++) macchia(ROCCIA, r.int(1, 2));
  // stazione di sotto (0) e di sopra (1), primo deposito
  const sx = r.int(3, 7), st = ix(sx, 18), S = [st, specchio(st)]; const lib = (c, n) => { for (let i = 0; i < N; i++) if (dist(i, c) <= n && valida(i)) metti(i, NEVE); }; lib(st, 1);
  const pr = [st]; for (let k = 0; k < 3; k++) { const i = pr.at(-1), y = Math.floor(i / LX), v = VIC[i].filter(j => Math.floor(j / LX) === y - 1); pr.push(r.pick(v)); } pr.forEach(i => metti(i, NEVE)); lib(pr[3], 1);
  // mulino vicino a casa, segheria su un fianco, rimessa verso il mezzo
  const V = [], cerca = (k, a, b, ya, yb) => { const C = []; for (let i = 0; i < N; i++) { const y = Math.floor(i / LX), d = dist(i, st); if (valida(i) && T[i] !== FIUME && !ponti.includes(i) && y >= ya && y <= yb && d >= a && d <= b && !pr.includes(i) && dist(i, pr[3]) > 2 && V.every(v => dist(v.i, i) > 3)) C.push(i); } if (!C.length) return false; const c = r.pick(C); if (V.some(v => v.i === c)) return false; metti(c, NEVE); VIC[c].forEach(j => { if (T[j] === ROCCIA && valida(j)) metti(j, NEVE); }); V.push({ i: c, k }, { i: specchio(c), k }); return true; };
  if (!cerca('mulino', 4, 8, 12, 17) || !cerca('segheria', 5, 9, 11, 16) || !cerca('rimessa', 7, 12, 8, 11)) return null;
  for (const v of V) if (dist(v.i, specchio(v.i)) < 4) return null;
  // chi è a piedi deve poter arrivare dappertutto: niente sacche chiuse
  const ok = i => T[i] < ROCCIA || ponti.includes(i), F = new Set([st]), Q = [st]; for (const i of Q) for (const j of VIC[i]) if (ok(j) && !F.has(j)) { F.add(j); Q.push(j); } if (!F.has(S[1]) || V.some(v => !F.has(v.i))) return null; for (let i = 0; i < N; i++) if (valida(i) && T[i] < ROCCIA && !F.has(i)) T[i] = ROCCIA;
  return { tipo, T, V, S, ponti, pr: [pr, pr.map(specchio)] };
}
