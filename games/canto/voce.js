// Altezza della voce, calcolata qui nel telefono. Somiglianza dell'onda con sé stessa spostata (funzione normalizzata alla McLeod),
// scelta dell'ottava con la memoria di poco prima, misura fine su più giri dell'onda. Nessuna pagina e nessun suono: si prova con node.
const { min, max, abs, floor, round, log2, sqrt, PI, sin, cos } = Math;
export const nota = f => 69 + 12 * log2(f / 440), freq = m => 440 * 2 ** ((m - 69) / 12);
export const mediana = L => { if (!L.length) return null; const S = [...L].sort((a, b) => a - b), n = S.length >> 1; return S.length % 2 ? S[n] : (S[n - 1] + S[n]) / 2; };
const BASSA = 58, ALTA = 1250, LUNGA = .062, PASSO = .01;
export class Orecchia {
  constructor(sr) {
    this.sr = sr; this.D = max(1, round(sr / 16000)); this.fs = sr / this.D; const n = 16 * this.D + 1, fc = 3000 / sr; this.h = new Float32Array(n); let s = 0; for (let i = 0; i < n; i++) { const k = i - (n - 1) / 2; s += this.h[i] = (k ? sin(2 * PI * fc * k) / (PI * k) : 2 * fc) * (.54 + .46 * cos(2 * PI * k / (n - 1))); } for (let i = 0; i < n; i++) this.h[i] /= s;
    this.L = round(this.fs * LUNGA); this.H = round(this.fs * PASSO); this.W = new Float32Array(this.L); this.T = floor(this.fs / BASSA) + 2; this.t = max(4, floor(this.fs / ALTA)); this.R = new Float32Array(this.T + 1); this.Q = new Float64Array(this.L + 1); this.coda = new Float32Array(n - 1); this.da = 0; this.pie = 0; this.n = 0; this.k = 0; this.hp = [0, 0]; this.zero();
  }
  zero() { this.pr = null; this.prT = -1; this.dub = 0; this.fila = 0; this.fondo = this.fondo || .002; }
  // x: campioni appena arrivati, t: istante del primo. Restituisce i fotogrammi nuovi { t, m, v, c }: m nota con decimali o null, v forza, c quanto è netta
  senti(x, t) {
    const o = [], h = this.h, n = h.length, Z = new Float32Array(n - 1 + x.length); Z.set(this.coda); Z.set(x, n - 1); this.coda = Z.slice(Z.length - n + 1); const { D, L, H } = this, a = 1 - 2 * PI * 48 / this.fs; let i = this.da;
    for (; i < x.length; i += D) { let s = 0; for (let j = 0; j < n; j++) s += h[j] * Z[i + j]; const y = s - this.hp[0] + a * this.hp[1]; this.hp[0] = s; this.hp[1] = y; this.W.copyWithin(0, 1); this.W[L - 1] = y; if (++this.k >= H && ++this.n) { this.k = 0; if (++this.pie * H >= L * .7) o.push(this.guarda(t + (i - n / 2) / this.sr - L / 2 / this.fs)); } }
    this.da = i - x.length; return o;
  }
  guarda(t) {
    const x = this.W, L = this.L, Q = this.Q, R = this.R, T = this.T; let e = 0; for (let i = 0; i < L; i++) { e += x[i] * x[i]; Q[i + 1] = e; } const v = sqrt(e / L);
    // il rumore di fondo si impara da solo: scende subito, risale piano
    this.fondo = v < this.fondo ? max(3e-5, this.fondo * .8 + v * .2) : min(.03, this.fondo * 1.002);
    const a5 = floor(L * .36), b5 = floor(L * .64), f = { t, m: null, v, c: 0, s: sqrt(max(0, Q[b5] - Q[a5]) / (b5 - a5)) }; if (v < max(.0009, this.fondo * 1.7)) return this.niente(f);
    for (let l = 0; l <= T; l++) { let s = 0; const n = L - l; for (let i = 0; i < n; i++) s += x[i] * x[i + l]; const p = Q[n] + e - Q[l]; R[l] = p > 1e-12 ? 2 * s / p : 0; }
    // cime fra uno zero e l'altro
    const C = []; let l = 1, mx = 0; while (l < T && R[l] > 0) l++; let b = 0; for (; l < T; l++) { if (R[l] > 0) { if (R[l] > R[l - 1] && R[l] >= R[l + 1] && (!b || R[l] > R[b])) b = l; } else if (b) { C.push(b); b = 0; } } if (b) C.push(b);
    const K = C.filter(q => q >= this.t); for (const q of K) mx = max(mx, R[q]); f.c = mx; if (mx < (this.pr === null ? .72 : .6)) return this.niente(f);
    let g = K.find(q => R[q] >= mx * .92); const m0 = nota(this.fs / this.fino(g)); let m = m0;
    // vicino a dove si era poco prima, se è quasi altrettanto netto: un salto d'ottava vero dura, uno sbaglio no
    if (this.pr !== null && abs(m0 - this.pr) > 3.5) { const z = K.filter(q => R[q] >= mx * .74).find(q => abs(nota(this.fs / this.fino(q)) - this.pr) < 2.2); if (z && ++this.dub < 9) { g = z; m = nota(this.fs / this.fino(z)); } else this.dub = 0; } else this.dub = max(0, this.dub - 1);
    f.m = nota(this.fs / this.multi(this.fino(g))); if (abs(f.m - m) > .6) f.m = m; this.pr = f.m; this.prT = t; this.fila++; return f;
  }
  niente(f) { if (this.pr !== null && f.t - this.prT > .12) { this.pr = null; this.dub = 0; this.fila = 0; } return f; }
  fino(l) { const R = this.R, a = R[l - 1], b = R[l], c = R[l + 1], d = a - 2 * b + c; return l + (d < 0 ? .5 * (a - c) / d : 0); }
  // più giri dell'onda insieme: la misura è più fine, soprattutto sulle note acute
  multi(p) { let u = p; const k0 = floor(this.fs * .013 / p); for (let k = 2; k <= k0; k++) { const c = round(u * k); if (c >= this.T - 1) break; let b = c; for (const j of [c - 1, c + 1]) if (this.R[j] > this.R[b]) b = j; if (this.R[b] < this.R[round(p)] * .8 || this.R[b] < this.R[b - 1] || this.R[b] < this.R[b + 1]) break; const w = this.fino(b) / k; if (abs(w - u) > .5 / k) break; u = w; } return u; }
}
// dopo il canto: via i fotogrammi isolati e gli sbalzi d'ottava brevi
export function pulisci(F, passo = PASSO) {
  const O = F.map(f => ({ ...f })), V = O.filter(f => f.m !== null); let i = 0; while (i < O.length) { if (O[i].m === null) { i++; continue; } let j = i; while (j + 1 < O.length && O[j + 1].m !== null && abs(O[j + 1].m - O[j].m) < 2.5) j++; const s = O.slice(i, j + 1); if (s.length * passo < .05) for (const f of s) f.m = null; else if (s.length * passo < .16) { const c = mediana(s.map(f => f.m)), near = V.filter(f => abs(f.t - O[i].t) < .5 && (f.t < O[i].t || f.t > O[j].t)).map(f => f.m), n = near.length > 12 ? mediana(near) : null; if (n !== null) for (const k of [12, -12, 19, -19]) if (abs(c - n - k) < 1.6) { for (const f of s) f.m -= k; break; } } i = j + 1; }
  return O.map((f, i) => { if (f.m === null) return f; const w = []; for (let j = max(0, i - 2); j <= min(O.length - 1, i + 2); j++) if (O[j].m !== null) w.push(O[j].m); return { ...f, m: mediana(w) }; });
}
