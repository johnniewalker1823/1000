// Il foglio diviso in quadretti: di chi è ogni quadretto, che cosa si chiude quando una scia torna a casa, e il contorno morbido da disegnare.
// Nessun disegno e nessuna regola di partita: si prova a migliaia con node. Proprietari: 0 = nessuno, 1..n = squadre.
export class Terra {
  // muri: Uint8Array n×n, 0 foglio, 1 fuori, 2 ostacolo. Il bordo della griglia deve essere fuori.
  constructor(n, muri) {
    this.n = n; this.muri = muri; this.chi = new Uint8Array(n * n); this.area = new Int32Array(64); this.tot = 0; for (let i = 0; i < n * n; i++) if (!muri[i]) this.tot++;
    this.segno = new Uint8Array(n * n); this.pila = new Int32Array(n * n); this.dw = distanze(n, muri);
  }
  i(x, y) { return (y | 0) * this.n + (x | 0); }
  dentro(x, y) { return x >= 1 && y >= 1 && x < this.n - 1 && y < this.n - 1; }
  di(x, y) { return this.dentro(x, y) ? this.chi[(y | 0) * this.n + (x | 0)] : 0; }
  muro(x, y) { return this.dentro(x, y) ? this.muri[(y | 0) * this.n + (x | 0)] : 1; }
  // distanza dal muro più vicino, sfumata fra i quattro centri attorno
  aria(x, y) { const n = this.n; if (!this.dentro(x, y)) return 0; const a = x - .5, b = y - .5, X = a | 0, Y = b | 0, u = a - X, v = b - Y, d = this.dw, i = Y * n + X; return (d[i] * (1 - u) + d[i + 1] * u) * (1 - v) + (d[i + n] * (1 - u) + d[i + n + 1] * u) * v; }
  dai(i, t) { const v = this.chi[i]; if (v === t || this.muri[i]) return false; if (v) this.area[v]--; if (t) this.area[t]++; this.chi[i] = t; return true; }
  disco(cx, cy, r, t) { const L = []; for (let y = Math.max(1, cy - r | 0); y <= cy + r; y++) for (let x = Math.max(1, cx - r | 0); x <= cx + r; x++) if (x < this.n - 1 && y < this.n - 1 && (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r * r && this.dai(y * this.n + x, t)) L.push(y * this.n + x); return L; }
  togli(t) { const c = this.chi, L = []; for (let i = 0; i < c.length; i++) if (c[i] === t) { c[i] = 0; L.push(i); } this.area[t] = 0; return L; }
  // La scia (X, Y) di larghezza r si chiude sul territorio t: diventa sua, con tutto quello che resta tagliato fuori dal bordo del foglio.
  // Vicino a un muro la scia si allarga fino a toccarlo, così non restano striscioline impossibili da prendere.
  // Restituisce { n: quanti quadretti nuovi, da: {proprietario: quanti}, celle, box }
  chiudi(X, Y, t, r = 1.15) {
    const n = this.n, S = this.segno, P = this.pila, C = this.chi, W = this.muri; S.fill(0); // 1 = suo (territorio o scia), 2 = raggiungibile da fuori
    let bx0 = n, by0 = n, bx1 = 0, by1 = 0; for (let y = 1, i = n; y < n - 1; y++) for (let x = 0; x < n; x++, i++) if (C[i] === t) { S[i] = 1; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
    for (let k = 0; k < X.length; k++) { bx0 = Math.min(bx0, X[k]); bx1 = Math.max(bx1, X[k]); by0 = Math.min(by0, Y[k]); by1 = Math.max(by1, Y[k]); } bx0 = Math.max(0, Math.floor(bx0) - 6); by0 = Math.max(0, Math.floor(by0) - 6); bx1 = Math.min(n - 1, Math.ceil(bx1) + 6); by1 = Math.min(n - 1, Math.ceil(by1) + 6); // solo il riquadro che serve
    const bolla = (cx, cy) => { const a = this.aria(cx, cy), R = a < 3.6 ? Math.max(r, a + .9) : r, R2 = R * R; for (let y = Math.max(1, Math.floor(cy - R)); y <= Math.min(n - 2, cy + R); y++) for (let x = Math.max(1, Math.floor(cx - R)); x <= Math.min(n - 2, cx + R); x++) if ((x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= R2 && !W[y * n + x]) S[y * n + x] = 1; };
    for (let k = 0; k < X.length; k++) { bolla(X[k], Y[k]); if (k + 1 < X.length) { const dx = X[k + 1] - X[k], dy = Y[k + 1] - Y[k], m = Math.ceil(Math.hypot(dx, dy) / .5); for (let j = 1; j < m; j++) bolla(X[k] + dx * j / m, Y[k] + dy * j / m); } }
    // l'acqua entra dal bordo del riquadro e passa dappertutto, muri compresi, tranne che nel suo
    const versa = () => { z = 0; P[z++] = by0 * n + bx0; S[P[0]] = 2; while (z) { const i = P[--z], x = i % n, y = (i - x) / n; let j; if (x > bx0 && !S[j = i - 1]) { S[j] = 2; P[z++] = j; } if (x < bx1 && !S[j = i + 1]) { S[j] = 2; P[z++] = j; } if (y > by0 && !S[j = i - n]) { S[j] = 2; P[z++] = j; } if (y < by1 && !S[j = i + n]) { S[j] = 2; P[z++] = j; } } }; let z = 0; versa();
    const da = {}, celle = []; let x0 = n, y0 = n, x1 = 0, y1 = 0; const prendi = i => { const v = C[i]; if (v === t || W[i]) return; da[v] = (da[v] || 0) + 1; this.dai(i, t); celle.push(i); const x = i % n, y = i / n | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; };
    for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) if (S[y * n + x] !== 2) prendi(y * n + x);
    // le briciole libere rimaste fra il suo e un muro (meno di 70 quadretti, senza altri padroni accanto) vanno con il resto.
    // 3 = visto in questa ricerca, 4 = visto in una ricerca andata a vuoto: è un pezzo di qualcosa di grande, e chi lo tocca è grande anche lui
    let isola = false; const m = celle.length; for (let k = 0; k < m; k++) for (const d of [1, -1, n, -n]) { const j = celle[k] + d; if (C[j] || W[j] || S[j] === 4) continue; z = 0; P[z++] = j; S[j] = 3; let q = 0, ok = true, tocca = false; while (q < z && ok) { const i = P[q++]; for (const e of [1, -1, n, -n]) { const h = i + e; if (W[h] === 2) tocca = true; if (W[h] || S[h] === 3 || C[h] === t) continue; if (C[h] || S[h] === 4 || z >= 70) { ok = false; break; } S[h] = 3; P[z++] = h; } } if (ok) { isola ||= tocca; for (let q = 0; q < z; q++) prendi(P[q]); } else for (let q = 0; q < z; q++) S[P[q]] = 4; }
    // una briciola presa accanto a un ostacolo può aver chiuso altro: si riguarda
    if (isola) { by0 = Math.min(by0, y0 - 1); by1 = Math.max(by1, y1 + 1); bx0 = Math.min(bx0, x0 - 1); bx1 = Math.max(bx1, x1 + 1); for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) S[y * n + x] = C[y * n + x] === t ? 1 : 0; versa(); for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) if (!S[y * n + x]) prendi(y * n + x); }
    return { n: celle.length, da, celle, box: [x0, y0, x1, y1] };
  }
  // dal foglio a un testo corto e ritorno, per salvare la partita
  scrivi(C = this.chi) { let s = '', v = C[0], k = 0; for (const c of C) if (c === v) k++; else { s += String.fromCharCode(97 + v) + k.toString(36) + ' '; v = c; k = 1; } return s + String.fromCharCode(97 + v) + k.toString(36); }
  leggi(s, C = this.chi) { let i = 0; const conta = C === this.chi; if (conta) this.area.fill(0); for (const p of s.split(' ')) { const v = p.charCodeAt(0) - 97, k = parseInt(p.slice(1), 36); if (!(v >= 0 && v < 64) || !(k > 0) || i + k > C.length) return false; C.fill(v, i, i += k); if (v && conta) this.area[v] += k; } return i === C.length; }
}
// distanza di ogni quadretto dal muro, in due passate
export function distanze(n, W) {
  const D = new Float32Array(n * n), R = Math.SQRT2; for (let i = 0; i < D.length; i++) D[i] = W[i] ? 0 : 1e4; const m = (i, j, k) => { if (D[j] + k < D[i]) D[i] = D[j] + k; };
  for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; if (D[i]) { m(i, i - 1, 1); m(i, i - n, 1); m(i, i - n - 1, R); m(i, i - n + 1, R); } } for (let y = n - 2; y; y--) for (let x = n - 2; x; x--) { const i = y * n + x; if (D[i]) { m(i, i + 1, 1); m(i, i + n, 1); m(i, i + n + 1, R); m(i, i + n - 1, R); } } for (let i = 0; i < D.length; i++) if (D[i]) D[i] -= .5; return D;
}
// Contorno morbido di una macchia di quadretti dentro il riquadro (x0, y0, w, h): anelli chiusi che passano a metà della macchia sfumata.
// val(i) dice se il quadretto i è della macchia. Fuori dal riquadro è vuoto: chi disegna ritaglia un quadretto più dentro.
let F = new Float32Array(1), G = new Float32Array(1), NX = new Int32Array(1);
export function contorno(n, val, x0, y0, w, h) {
  const a = w + 4, b = h + 4, N = a * b; if (F.length < N) { F = new Float32Array(N); G = new Float32Array(N); } if (NX.length < N * 2) NX = new Int32Array(N * 2); F.fill(0, 0, N); G.fill(0, 0, N); let pieno = 0;
  for (let y = 0; y < h; y++) { const Y = y0 + y; if (Y < 0 || Y >= n) continue; for (let x = 0; x < w; x++) { const X = x0 + x; if (X >= 0 && X < n && val(Y * n + X)) { F[(y + 2) * a + x + 2] = 1; pieno++; } } } if (!pieno) return [];
  for (let y = 1; y < b - 1; y++) for (let x = 1; x < a - 1; x++) { const i = y * a + x; G[i] = (F[i] * 4 + (F[i - 1] + F[i + 1] + F[i - a] + F[i + a]) * 2 + F[i - a - 1] + F[i - a + 1] + F[i + a - 1] + F[i + a + 1]) / 16; }
  // lati: orizzontale (x,y)-(x+1,y) = 2i, verticale (x,y)-(x,y+1) = 2i+1. Per ogni quadrato si collega il lato d'ingresso a quello d'uscita, con la macchia a sinistra
  NX.fill(-1, 0, N * 2); const T = .5, avvii = []; const lega = (p, q) => { NX[p] = q; avvii.push(p); };
  for (let y = 0; y < b - 1; y++) for (let x = 0; x < a - 1; x++) { const i = y * a + x, k = (G[i] > T ? 1 : 0) | (G[i + 1] > T ? 2 : 0) | (G[i + a + 1] > T ? 4 : 0) | (G[i + a] > T ? 8 : 0); if (!k || k === 15) continue; const s = 2 * i, d = 2 * (i + 1) + 1, g = 2 * (i + a), l = 2 * i + 1;
    switch (k) { case 1: lega(s, l); break; case 2: lega(d, s); break; case 3: lega(d, l); break; case 4: lega(g, d); break; case 5: lega(s, l); lega(g, d); break; case 6: lega(g, s); break; case 7: lega(g, l); break; case 8: lega(l, g); break; case 9: lega(s, g); break; case 10: lega(d, s); lega(l, g); break; case 11: lega(d, g); break; case 12: lega(l, d); break; case 13: lega(s, d); break; case 14: lega(l, s); } }
  const anelli = []; for (const p of avvii) { if (NX[p] < 0) continue; const L = []; let q = p; while (NX[q] >= 0) { const i = q >> 1, v = q & 1, x = i % a, y = i / a | 0, g0 = G[i], g1 = G[v ? i + a : i + 1], k = (T - g0) / (g1 - g0); L.push(x0 + x - 1.5 + (v ? 0 : k), y0 + y - 1.5 + (v ? k : 0)); const z = NX[q]; NX[q] = -1; q = z; } if (L.length > 4) anelli.push(liscia(L)); } return anelli;
}
// toglie la scalettatura dei quadretti: ogni punto si avvicina un po' ai suoi due vicini, quattro volte
function liscia(L) { const n = L.length; for (let g = 0; g < 4; g++) { let ax = L[n - 2], ay = L[n - 1]; const x0 = L[0], y0 = L[1]; for (let i = 0; i < n; i += 2) { const x = L[i], y = L[i + 1], bx = i + 2 < n ? L[i + 2] : x0, by = i + 2 < n ? L[i + 3] : y0; L[i] = (ax + x * 2 + bx) / 4; L[i + 1] = (ay + y * 2 + by) / 4; ax = x; ay = y; } } return L; }
