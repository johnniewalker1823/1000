// Il terreno disegnato: ogni puntino della simulazione diventa 3×3 puntini con materiale, luce dal bordo, erba o neve in cima, bruciature attorno ai crateri e il fondo di grotte e stanze. Si ridipinge solo dove cambia. (Metodo preso da «Portali in salvo».)
export const K = 3; const LT = 128, TT = LT * K, { min, max, floor, abs, sqrt, sin, PI } = Math, lim = (v, a, b) => v < a ? a : v > b ? b : v;
export const ZONE = [
  { terra: [134, 98, 64], cappa: [112, 158, 60], pietra: [158, 152, 142], foglie: [84, 132, 52], tegole: [170, 78, 52], spess: 3, fili: 2.2, polvere: '#a88560', sassi: 9, acqua: ['#6fb3c9', '#2f7a9c', '#164c6e'] },
  { terra: [120, 98, 76], cappa: [118, 146, 66], pietra: [150, 146, 146], foglie: [92, 126, 56], tegole: [120, 82, 74], spess: 2.4, fili: 1.8, polvere: '#a39482', sassi: 8, acqua: ['#7aa9b4', '#3b7183', '#1d4658'] },
  { terra: [204, 182, 144], cappa: [130, 160, 78], pietra: [188, 178, 160], foglie: [66, 112, 66], tegole: [170, 90, 60], spess: 2.2, fili: 1.6, polvere: '#dcc8a0', sassi: 7, strati: 1, acqua: ['#63c6cf', '#1f8fae', '#0d5585'] },
  { terra: [112, 124, 146], cappa: [240, 247, 255], pietra: [142, 144, 154], foglie: [52, 92, 78], tegole: [120, 74, 62], spess: 4.4, fili: 0, neve: 1, polvere: '#e4eefb', sassi: 8, acqua: ['#8fc0dd', '#4a86b4', '#274f80'] },
  { terra: [190, 110, 72], cappa: [222, 152, 100], pietra: [176, 140, 110], foglie: [120, 130, 60], tegole: [170, 78, 52], spess: 1.6, fili: 0, polvere: '#d79468', sassi: 7, strati: 1, acqua: ['#7fc0b8', '#34868a', '#17545f'] },
  { terra: [130, 98, 70], cappa: [120, 158, 68], pietra: [214, 198, 168], foglie: [100, 140, 56], tegole: [186, 88, 56], spess: 2.6, fili: 2, intonaco: 1, polvere: '#b79a76', sassi: 9, acqua: ['#7db9c4', '#38809a', '#1b506c'] },
];
const tab = (() => { const t = new Float32Array(4096); let a = 12345; for (let i = 0; i < 4096; i++) { a = Math.imul(a ^ a >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; t[i] = (a >>> 0) / 4294967296; } return t; })();
const R2 = (x, y, k, p) => tab[((x % p + p) % p) * 57 + ((y % p + p) % p) * 131 + k * 311 & 4095], liscio = f => f * f * (3 - 2 * f);
const rum = (x, y, k, p) => { const i = floor(x), j = floor(y), u = liscio(x - i), v = liscio(y - j), a = R2(i, j, k, p), b = R2(i + 1, j, k, p), c = R2(i, j + 1, k, p), d = R2(i + 1, j + 1, k, p); return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v; };
const fbm = (x, y, k) => rum(x / 32, y / 32, k, 4) * .45 + rum(x / 12.8, y / 12.8, k + 1, 10) * .3 + rum(x / 4, y / 4, k + 2, 32) * .25;
const sassi = (x, y, p, k) => { const c = LT / p, X = x / c, Y = y / c, i = floor(X), j = floor(Y); let a = 9, b = 9, id = 0; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) { const px = i + u + .15 + .7 * R2(i + u, j + v, k, p), py = j + v + .15 + .7 * R2(i + u, j + v, k + 1, p), d = sqrt((X - px) ** 2 + (Y - py) ** 2); if (d < a) { b = a; a = d; id = R2(i + u, j + v, k + 2, p); } else if (d < b) b = d; } return [a, b - a, id]; };
const fatti = {};
// tessere: 0 terra, 1 pietra, 2 legno, 3 foglie, 4 tegole. A strisce, così il telefono non si ferma
function tessera(z, q, righe = TT) {
  if (fatti.z !== z) { for (const k in fatti) delete fatti[k]; fatti.z = z; } const F = fatti[q] ||= { t: new Uint8ClampedArray(TT * TT * 3), y: 0 }; if (F.y >= TT) return F.t; const Z = ZONE[z], t = F.t, fin = min(TT, F.y + righe);
  for (let Y = F.y; Y < fin; Y++) for (let X = 0; X < TT; X++) {
    const x = X / K, y = Y / K, i = (Y * TT + X) * 3, g = rum(X / 1.5, Y / 1.5, 3, 256); let l, a = 0, c = Z.terra; const n = q === 2 || q === 4 ? 0 : fbm(x, y, z * 7);
    if (q === 0) { const s = sassi(x + (n - .5) * 9, y + (n - .5) * 6, Z.sassi, 21), st = Z.strati ? sin((y + (n - .5) * 26) * PI / 8) * .09 + sin((y + n * 12) * PI / 3.2) * .03 : 0; l = .86 + (n - .5) * .62 + (g - .5) * .15 + st; if (s[0] < .26 && s[2] > .45) { const d = s[0] / .26, o = (y - floor(y)) * 0; l += .2 * (1 - d) + .07 + o; a = 10 * (1 - d); } else if (s[0] < .34 && s[2] > .45) l *= .8; if (Z.strati && s[1] < .05) l *= .84; if (z === 3 && s[1] < .06) l *= .8; }
    else if (q === 1) { c = Z.pietra; if (Z.intonaco) { l = .93 + (n - .5) * .3 + (g - .5) * .08; const rig = floor(y / 8), ox = x + (rig % 2) * 8, u = ox % 16, v = y % 8, b = min(u, 16 - u, v, 8 - v); if (n > .6) { l = .74 + R2(floor(ox / 16) % 8, rig, 5, 16) * .2; c = [186, 140, 104]; if (b < .6) l *= .7; } } else { const rig = floor(y / 8), w = 16, ox = x + (rig % 2) * 8 + 128, u = ox % w, v = y % 8, b = min(u, w - u, v, 8 - v); l = .78 + R2(floor(ox / w) % 8, rig, 5, 16) * .3 + (n - .5) * .36 + (g - .5) * .14; if (b < .5) l *= .52; else if (v < 1.2 || u < 1.1) l *= 1.16; else if (v > 6.9 || w - u < 1.1) l *= .82; const s = sassi(x, y, 9, 40); if (s[1] < .045) l *= .8; } }
    else if (q === 2) { c = [196, 144, 84]; const v = y % 4; l = .8 + rum(x / 8, y, 15, 16) * .34 + (g - .5) * .16 + (v < .4 ? -.3 : v < .9 ? .12 : 0); }
    else if (q === 3) { c = Z.foglie; const s = sassi(x + (n - .5) * 4, y + (n - .5) * 4, 32, 60); l = .72 + (1 - s[0]) * .5 + (s[2] - .5) * .34 + (n - .5) * .5; if (s[1] < .16) l *= .72; }
    else { c = Z.tegole; const rig = floor(y / 4), ox = x + (rig % 2) * 2, u = ox % 4 - 2, v = y % 4; l = .78 + R2(floor(ox / 4), rig, 8, 32) * .3 + (g - .5) * .12 + (v / 4) * .22; if (v < .6) l *= .55; l *= 1 - abs(u) * .1; }
    t[i] = c[0] * l + a; t[i + 1] = c[1] * l + a; t[i + 2] = c[2] * l + a;
  }
  F.y = fin; return fin >= TT ? t : null;
}
const B = 14;
export class Terra {
  constructor(w, orig, retro) { this.w = w; this.W = w.W; this.H = w.H; this.o = orig; this.iz = w.zona; this.z = ZONE[w.zona]; this.T = []; this.bru = new Uint8Array(w.W * w.H); const m = w.m; this.serve = [0, ...[2, 3, 4, 5].filter(v => orig.includes(v) || v === 3).map(v => v - 1)]; this.c = document.createElement('canvas'); this.c.width = this.W * K; this.c.height = this.H * K; this.g = this.c.getContext('2d'); this.fatto = 0; this.coda = []; this.sm = new Float32Array(this.W); for (let i = 0; i < this.W; i++) this.sm[i] = rum(i / 3, 1, 5, 64);
    { const p = document.createElement('canvas'); p.width = this.W; p.height = this.H; const h = p.getContext('2d'), I = h.createImageData(this.W, this.H), D = I.data, z = this.z, C = [0, z.terra, z.pietra, [196, 144, 84], z.foglie, z.tegole]; for (let i = 0; i < m.length; i++) { const c = C[m[i]]; if (c) { D[i * 4] = c[0] * .7; D[i * 4 + 1] = c[1] * .7; D[i * 4 + 2] = c[2] * .7; D[i * 4 + 3] = 255; } } h.putImageData(I, 0, 0); this.g.drawImage(p, 0, 0, this.W * K, this.H * K); } }
  avanza(col = 40, righe = 48) { if (this.fatto >= this.W) return true; const q = this.serve.find(q => !this.T[q]); if (q !== undefined) { const t = tessera(this.iz, q, righe); if (t) this.T[q] = t; return false; } const a = this.fatto, b = min(this.W, a + col); this.parte(a, 0, b, this.H); this.fatto = b; return b >= this.W; }
  get parteFatta() { const n = this.serve.length; return (this.serve.filter(q => this.T[q]).length + this.fatto / this.W * n) / (2 * n); }
  tutto() { while (!this.avanza(160, TT)); }
  brucia(x, y, r) { const { W, H, bru } = this, R = r * 1.25 + 5; for (let j = max(0, floor(y - R)); j <= min(H - 1, y + R); j++) for (let i = max(0, floor(x - R)); i <= min(W - 1, x + R); i++) { const l = sqrt((i - x) ** 2 + (j - y) ** 2); if (l < R) bru[j * W + i] = min(200, bru[j * W + i] + (l < r ? 190 : 190 * (1 - (l - r) / (R - r)))); } this.sporca([[x - R, y - R, x + R, y + R]]); }
  // si ridipinge a quadretti di 32, i più vecchi prima, finché c'è tempo in questo fotogramma
  sporca(S) { for (const [a, b, c, d] of S) for (let y = max(0, floor((b - 8) / 32)); y * 32 < min(this.H, d + 11); y++) for (let x = max(0, floor((a - 8) / 32)); x * 32 < min(this.W, c + 9); x++) { const q = y * 32 + x; if (!this.coda.includes(q)) this.coda.push(q); } }
  buca(x, y, r) { this.versione = (this.versione || 0) + 1; const g = this.g; g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(x * K, y * K, r * .7 * K, 0, PI * 2); g.fill(); g.restore(); }
  aggiorna(ms = 5) { const t0 = performance.now(); while (this.coda.length) { const q = this.coda.shift(), x = (q % 32) * 32, y = floor(q / 32) * 32; this.parte(x, y, min(this.W, x + 32), min(this.H, y + 32)); if (performance.now() - t0 > ms) return; } }
  parte(x0, y0, x1, y1) { this.versione = (this.versione || 0) + 1;
    const { W, H, o, z } = this, m = this.w.m, ret = this.w.retro, w = x1 - x0, h = y1 - y0, im = this.g.createImageData(w * K, h * K), D = im.data, bw = w + 2 * B, bh = h + 2 * B, I = new Int32Array((bw + 1) * (bh + 1)), S = new Uint8Array(bw * bh), O = new Uint8Array(bw * bh), Mb = new Uint8Array(bw * bh), Ob = new Uint8Array(bw * bh), Rb = new Uint8Array(bw * bh), RR = new Uint8Array(bw * bh), Bu = new Uint8Array(bw * bh);
    for (let j = 0; j < bh; j++) { let r = 0; const Y = lim(y0 - B + j, 0, H - 1) * W; for (let i = 0; i < bw; i++) { const q = Y + lim(x0 - B + i, 0, W - 1), v = m[q], b = j * bw + i; S[b] = v; O[b] = o[q] && o[q] !== 3 && o[q] !== 4 ? 1 : 0; RR[b] = ret[q]; Bu[b] = this.bru[q]; r += v && v !== 3 ? 1 : 0; I[(j + 1) * (bw + 1) + i + 1] = I[j * (bw + 1) + i + 1] + r; } }
    const den = (i, j, r) => { const a = max(0, i - r), b = min(bw, i + r + 1), c = max(0, j - r), d = min(bh, j + r + 1); return (I[d * (bw + 1) + b] - I[c * (bw + 1) + b] - I[d * (bw + 1) + a] + I[c * (bw + 1) + a]) / ((b - a) * (d - c)); };
    for (let j = 1; j < bh - 1; j++) for (let i = 1; i < bw - 1; i++) { const q = j * bw + i; let s = 0, t = 0, r = 0; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) { const p = (u ? 1 : 2) * (v ? 1 : 2), k = q + u * bw + v; if (S[k]) s += p; if (O[k]) t += p; if (RR[k] || S[k]) r += p; } Mb[q] = s * 15; Ob[q] = t * 15; Rb[q] = r * 15; }
    const dens = new Float32Array(bw * bh), om = new Float32Array(bw * bh); for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { dens[j * bw + i] = den(i, j, 6); om[j * bw + i] = den(i - 1, j - 3, 4); }
    const bil = (A, u, v) => { const i = floor(u), j = floor(v), f = u - i, g = v - j, q = j * bw + i; return (A[q] * (1 - f) + A[q + 1] * f) * (1 - g) + (A[q + bw] * (1 - f) + A[q + bw + 1] * f) * g; };
    const tex = q => this.T[q] ||= tessera(this.iz, q), cap = z.cappa, sm = this.sm, cl = new Uint8Array(bw * bh);
    for (let j = B; j < bh - B; j++) for (let i = B; i < bw - B; i++) { const q = j * bw + i; if (S[q] && !Bu[q]) { if (den(i, j, 7) > .9999 && Mb[q] === 240 && S[q] === S[q - 1] && S[q] === S[q + 1] && S[q] === S[q - bw] && S[q] === S[q + bw]) cl[q] = 1; } else if (!S[q] && !Rb[q] && !Rb[q - bw] && !Rb[q + bw] && !Rb[q - 1] && !Rb[q + 1] && !S[q + 2 * bw] && !S[q + 3 * bw]) cl[q] = 2; }
    for (let Y = 0; Y < h * K; Y++) for (let X = 0; X < w * K; X++) {
      const i = floor(X / K) + B, j = floor(Y / K) + B, q = j * bw + i; if (cl[q] === 2) continue; const gx = X + x0 * K, gy = Y + y0 * K, k = (Y * w * K + X) * 4, tq = ((gy % TT) * TT + gx % TT) * 3;
      if (cl[q] === 1) { const t = tex(S[q] - 1), l = .6 + .14 * sm[(gx / 7 + gy / 5 | 0) % 200 + 100]; D[k] = t[tq] * l; D[k + 1] = t[tq + 1] * l; D[k + 2] = t[tq + 2] * l; D[k + 3] = 255; continue; }
      const u = (X + .5) / K - .5 + B, v = (Y + .5) / K - .5 + B, s = bil(Mb, u, v); let mt = S[q]; if (mt !== 3) mt = s >= 118 ? mt || S[q - 1] || S[q + 1] || S[q - bw] || S[q + bw] || 1 : 0; const br = Bu[q] ? 1 - bil(Bu, u, v) / 340 : 1;
      if (mt) {
        const ver = mt === 3 && S[q - 3 * bw] === 3 && S[q + 3 * bw] === 3, t = tex(mt - 1), e = ver ? ((gx % TT) * TT + gy % TT) * 3 : tq, d = bil(dens, u, v); let l;
        if (mt === 3) l = ver ? (S[q - 1] !== 3 ? 1.12 : S[q + 1] !== 3 ? .66 : .92) : !S[q - bw] ? 1.18 : !S[q + bw] ? .6 : .94;
        else { const nx = bil(dens, u - 2, v) - bil(dens, u + 2, v), ny = bil(dens, u, v - 2) - bil(dens, u, v + 2), p = lim((d - .45) * 2, 0, 1); l = 1.12 - .45 * p + (-nx * .34 - ny * .72) * (mt === 4 ? 1.5 : 1.1); if (s < 150) l *= .72; }
        let r = t[e] * l, g = t[e + 1] * l, b = t[e + 2] * l;
        // cima: erba, sabbia o neve, solo sulla superficie che c'era all'inizio
        if ((mt === 1 || z.neve) && !RR[q - bw] && !RR[q - 2 * bw] && !RR[q - 4 * bw]) { const sp = z.spess * (mt === 1 ? 1 : .6) * (.55 + sm[(gx / 2 | 0) % 600] * .8), su = v - sp; if (su > 1 && bil(Mb, u, su) < 112 && bil(mt === 1 ? Ob : Mb, u, max(1, su)) < 118) { const f = .82 + sm[(gx * 2 + gy) % 640] * .34 - (bil(Mb, u, v - sp * .45) >= 118 ? .2 : 0); r = cap[0] * f; g = cap[1] * f; b = cap[2] * f; } }
        D[k] = r * br; D[k + 1] = g * br; D[k + 2] = b * br; D[k + 3] = 255;
      } else {
        // fili d'erba appena sopra
        if (z.fili && !RR[q]) { const f = z.fili * sm[(gx * 7) % 640] * (gx % 2 ? 1 : .55); if (f > .7 && bil(Mb, u, v + f) >= 118 && (S[q + bw] === 1 || S[q + 2 * bw] === 1) && bil(Ob, u, v + .2) < 125 && br > .8) { const e = .95 + sm[(gx * 3) % 640] * .3; D[k] = cap[0] * e; D[k + 1] = cap[1] * e; D[k + 2] = cap[2] * e * .9; D[k + 3] = 255; continue; } }
        const R = RR[q] || RR[q - 1] || RR[q + 1] || RR[q + bw] || RR[q - bw]; if (R && bil(Rb, u, v) >= 118) { const a = bil(om, u, v), l = (R === 2 ? .47 : .5) - .24 * a, t = R === 2 ? tex(0) : R === 1 && this.serve.includes(1) ? tex(1) : tex(2); D[k] = t[tq] * l * br + 4; D[k + 1] = t[tq + 1] * l * br + 4; D[k + 2] = t[tq + 2] * l * br + 8; D[k + 3] = 255; }
      }
    }
    this.g.putImageData(im, x0 * K, y0 * K);
  }
}
