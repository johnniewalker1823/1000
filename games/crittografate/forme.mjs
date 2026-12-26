// Griglie vuote e riempimento (solo con node): poche parole di due lettere, incroci fitti, disegno simmetrico.
import { corse } from './regole.js';
function voto(c, n, maxL, lib) {
  const S = corse(c, n), dentro = {}; let v = 0, due = 0; for (const s of S) { const l = s.p.length; if (l === 2) { due++; v += 5; } else if (l === 3) v += 1.6; else if (l === 4) v += .3; if (l > maxL) v += (l - maxL) * 5; for (const i of s.p) dentro[i] = (dentro[i] || 0) + 1; }
  let nere = 0, sole = 0; c.forEach((x, i) => { if (x === null) { nere++; const a = i % n, y = i / n | 0; if (a < n - 1 && c[i + 1] === null) v += 1.2; if (y < n - 1 && c[i + n] === null) v += 1.2; if (a < n - 1 && y < n - 1 && c[i + 1] === null && c[i + n] === null && c[i + n + 1] === null) v += 20; } else if (!dentro[i]) v += 9; else if (dentro[i] === 1) sole++; });
  v += Math.max(0, sole / (n * n) - lib) * n * n * 1.4 + Math.max(0, nere / (n * n) - .27) * n * n * 2;
  const vis = new Set(), st = [c.findIndex(x => x !== null)]; while (st.length) { const i = st.pop(); if (vis.has(i) || c[i] === null) continue; vis.add(i); const x = i % n; if (x) st.push(i - 1); if (x < n - 1) st.push(i + 1); if (i >= n) st.push(i - n); if (i < n * n - n) st.push(i + n); }
  return [v + (n * n - nere - vis.size) * 6, due];
}
export function griglia(n, r, maxL, lib = .3) {
  const c = Array(n * n).fill(''); for (let k = 0; k < n * n * .12; k++) { const i = r.int(0, n * n - 1); c[i] = c[n * n - 1 - i] = null; }
  let v = voto(c, n, maxL, lib)[0]; for (let t = 0; t < 2600; t++) { const T = 3 * (1 - t / 2600) + .05, i = r.int(0, n * n - 1), j = n * n - 1 - i, a = c[i], b = a === null ? '' : null; let k = -1; c[i] = c[j] = b; if (r() < .5 && b === null) { const vic = [i - 1, i + 1, i - n, i + n].filter(z => z >= 0 && z < n * n && c[z] === null); if (vic.length) { k = r.pick(vic); c[k] = c[n * n - 1 - k] = ''; c[i] = c[j] = null; } } const w = voto(c, n, maxL, lib)[0]; if (w <= v || r() < Math.exp((v - w) / T)) v = w; else { if (k >= 0) c[k] = c[n * n - 1 - k] = null; c[i] = c[j] = a; } }
  return { c, due: voto(c, n, maxL, lib)[1] };
}
const conta = b => { let c = 0; for (let v of b) { v -= (v >>> 1) & 0x55555555; v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); c += Math.imul((v + (v >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24; } return c; };
// prova prima le parole che lasciano più scelta a quelle che le incrociano
export function riempi(I, c0, n, r, vieta, passiMax = 400) {
  const c = [...c0], S = corse(c, n), per = {}; if (S.some(s => !I[s.p.length])) return null; S.forEach((s, k) => s.p.forEach((i, q) => (per[i] ??= []).push([k, q]))); const usate = new Set(vieta), dom = S.map(s => I[s.p.length].tutti), fatto = S.map(() => 0); let passi = 0;
  const con = (z, q2, l) => { const Z = I[S[z].p.length], M = Z.m[q2][l]; if (!M) return null; const nd = new Uint32Array(Z.B), D = dom[z]; for (let b = 0; b < Z.B; b++) nd[b] = D[b] & M[b]; return nd; };
  const va = q => {
    if (q === S.length) return true; if (++passi > passiMax) return false; let k = -1, m = 1e9; for (let i = 0; i < S.length; i++) if (!fatto[i]) { const x = conta(dom[i]); if (!x) return false; const v = x / (1 + S[i].p.length * .3); if (v < m) { m = v; k = i; } }
    const J = I[S[k].p.length], C = []; for (let b = 0; b < J.B; b++) for (let v = dom[k][b]; v; v &= v - 1) C.push(b * 32 + 31 - Math.clz32(v & -v)); r.shuffle(C);
    // peso di ogni lettera in ogni casella: quante parole restano a chi incrocia
    const N = S[k].p, peso = N.map((i, p) => { if (c[i]) return null; const o = {}; for (const [z, q2] of per[i]) if (z !== k && !fatto[z]) for (const l in I[S[z].p.length].m[q2]) { const d = con(z, q2, l); o[l] = Math.log2((d ? conta(d) : 0) + .001); } return o; });
    const V = []; for (const w of C) { const W = J.L[w]; if (usate.has(W)) continue; let v = 0, no = 0; for (let p = 0; p < N.length; p++) if (peso[p] && Object.keys(peso[p]).length) { const x = peso[p][W[p]]; if (x === undefined || x < 0 && x < -5) { no = 1; break; } v += Math.min(x, 6); } if (!no) V.push([v + r() * 2.5, W]); if (V.length > 260) break; }
    V.sort((a, b) => b[0] - a[0]);
    for (const [, W] of V.slice(0, 7)) {
      const vecchi = [], cel = []; let ok = true; fatto[k] = 1; usate.add(W);
      for (let p = 0; p < W.length && ok; p++) { const i = N[p]; if (c[i]) continue; cel.push(i); c[i] = W[p]; for (const [z, q2] of per[i]) if (z !== k && !fatto[z]) { vecchi.push([z, dom[z]]); const nd = con(z, q2, W[p]); if (!nd || !conta(nd)) { ok = false; break; } dom[z] = nd; } }
      if (ok && va(q + 1)) return true; for (const [z, d] of vecchi.reverse()) dom[z] = d; for (const i of cel) c[i] = ''; fatto[k] = 0; usate.delete(W);
    }
    return false;
  };
  return va(0) ? c : null;
}
