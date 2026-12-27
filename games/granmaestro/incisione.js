// Incisione su rame: qualunque disegno in grigi diventa tratteggio. Più è scuro, più i solchi si allargano e si incrociano.
// incidi(tela, {passo, ang, curva, ink}) → tela trasparente con il solo inchiostro
export function incidi(src, o = {}) {
  const w = src.width, h = src.height, D = src.getContext('2d').getImageData(0, 0, w, h).data, n = w * h, L = new Float32Array(n), A = new Float32Array(n);
  for (let i = 0; i < n; i++) { const a = D[i * 4 + 3] / 255; A[i] = a; L[i] = a ? (D[i * 4] * .3 + D[i * 4 + 1] * .59 + D[i * 4 + 2] * .11) / 255 * a + 1 - a : 1; }
  // il chiaroscuro sfumato piega i solchi attorno ai volumi
  const S = sfuma(sfuma(L, w, h, Math.round(w / 40) || 1), w, h, Math.round(w / 40) || 1), p = o.passo || 4, cu = (o.curva ?? 1) * w / 9, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), I = g.createImageData(w, h), O = I.data, [r0, g0, b0] = o.ink || [46, 34, 26];
  const a1 = o.ang ?? .5, c1 = Math.cos(a1), s1 = Math.sin(a1), c2 = Math.cos(a1 + 1.15), s2 = Math.sin(a1 + 1.15), c3 = Math.cos(a1 - .75), s3 = Math.sin(a1 - .75), q = 1.6 / p;
  const tr = (u, k) => { if (k <= 0) return 0; const f = Math.abs(u - Math.floor(u) - .5) * 2, x = (k - f) / q + .5; return x < 0 ? 0 : x > 1 ? 1 : x; };
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    if (A[i] < .02) continue; const l = L[i], z = S[i] * cu, d = 1 - l;
    const t1 = tr((x * s1 + y * c1 + z) / p, d * 1.12 - .1), t2 = l < .56 ? tr((x * s2 + y * c2 - z * .8) / p, (.56 - l) * 1.25) : 0, t3 = l < .28 ? tr((x * s3 + y * c3 + z * .5) / p, (.28 - l) * 2.2) : 0;
    // contorni: dove il grigio cambia di colpo il bulino scava un segno netto
    const gx = L[i + 1] - L[i - 1] || 0, gy = L[i + w] - L[i - w] || 0, b = Math.min(1, Math.max(0, Math.hypot(gx, gy) * 2.1 - .34)), t = Math.max(t1, t2, t3, b * .9) * A[i]; O[i * 4] = r0; O[i * 4 + 1] = g0; O[i * 4 + 2] = b0; O[i * 4 + 3] = t * 255;
  }
  g.putImageData(I, 0, 0); return c;
}
export function sfuma(L, w, h, r) { const T = new Float32Array(L.length), U = new Float32Array(L.length), k = 1 / (2 * r + 1); for (let y = 0; y < h; y++) { let s = 0; for (let x = -r; x <= r; x++) s += L[y * w + Math.min(w - 1, Math.max(0, x))]; for (let x = 0; x < w; x++) { T[y * w + x] = s * k; s += L[y * w + Math.min(w - 1, x + r + 1)] - L[y * w + Math.max(0, x - r)]; } } for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += T[Math.min(h - 1, Math.max(0, y)) * w + x]; for (let y = 0; y < h; y++) { U[y * w + x] = s * k; s += T[Math.min(h - 1, y + r + 1) * w + x] - T[Math.max(0, y - r) * w + x]; } } return U; }
