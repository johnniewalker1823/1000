// Il terreno disegnato: ogni puntino della simulazione diventa 3×3 puntini con materiale, luce dal bordo, ombra sul fondo e il fondo della terra già scavata. Si ridipinge solo dove si è scavato.
import { onda } from './motore.js';
export const K = 3; const LT = 128, TT = LT * K, { min, max, floor, abs, sqrt } = Math, lim = (v, a, b) => v < a ? a : v > b ? b : v;
export const ZONE = [
  { nome: 'La miniera', roccia: [150, 106, 68], cappa: [186, 140, 86], duro: [104, 116, 130], fondo: ['#453a3c', '#241e26'], luce: '255,190,110', buio: .42, mura: 0, spess: 1.6, polvere: '#b98a58' },
  { nome: 'Le rovine', roccia: [184, 156, 112], cappa: [112, 146, 70], duro: [92, 104, 120], fondo: ['#3e4e4c', '#1c2628'], luce: '255,214,140', buio: .36, mura: 1, spess: 2.2, polvere: '#cbb083' },
  { nome: 'La grotta di ghiaccio', roccia: [124, 168, 204], cappa: [232, 244, 252], duro: [44, 62, 104], fondo: ['#2b4a74', '#121f3c'], luce: '190,225,255', buio: .3, mura: 0, spess: 3, polvere: '#d6ecfa' },
  { nome: 'I forni', roccia: [112, 84, 80], cappa: [150, 122, 112], duro: [60, 62, 78], fondo: ['#4a2422', '#1c0f14'], luce: '255,150,70', buio: .4, mura: 0, spess: 1.5, polvere: '#a5705c' },
  { nome: 'La città sepolta', roccia: [152, 144, 158], cappa: [190, 178, 158], duro: [120, 92, 58], fondo: ['#443f66', '#1c1a30'], luce: '255,205,150', buio: .38, mura: 1, spess: 1.6, polvere: '#b5adbb' },
];
// rumore che si ripete ogni LT puntini
const tab = (() => { const t = new Float32Array(4096); let a = 12345; for (let i = 0; i < 4096; i++) { a = Math.imul(a ^ a >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; t[i] = (a >>> 0) / 4294967296; } return t; })();
const R2 = (x, y, k, p) => tab[((x % p + p) % p) * 57 + ((y % p + p) % p) * 131 + k * 311 & 4095], liscio = f => f * f * (3 - 2 * f);
const rum = (x, y, k, p) => { const i = floor(x), j = floor(y), u = liscio(x - i), v = liscio(y - j), a = R2(i, j, k, p), b = R2(i + 1, j, k, p), c = R2(i, j + 1, k, p), d = R2(i + 1, j + 1, k, p); return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v; };
const fbm = (x, y, k) => rum(x / 32, y / 32, k, 4) * .45 + rum(x / 12.8, y / 12.8, k + 1, 10) * .3 + rum(x / 4, y / 4, k + 2, 32) * .25;
const sassi = (x, y, p, k) => { const c = LT / p, X = x / c, Y = y / c, i = floor(X), j = floor(Y); let a = 9, b = 9, id = 0; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) { const px = i + u + .15 + .7 * R2(i + u, j + v, k, p), py = j + v + .15 + .7 * R2(i + u, j + v, k + 1, p), d = sqrt((X - px) ** 2 + (Y - py) ** 2); if (d < a) { b = a; a = d; id = R2(i + u, j + v, k + 2, p); } else if (d < b) b = d; } return [a, b - a, id]; };
const fatti = {};
// tessere di ogni zona: 0 roccia, 1 duro, 2 legno, 3 freccia a destra, 4 freccia a sinistra
// si fa a strisce di «righe» per volta, così sul telefono non ferma il disegno; null finché non è finita
function tessera(z, q0, righe = TT) {
  if (fatti.z !== z) { for (const k in fatti) delete fatti[k]; fatti.z = z; } const F = fatti[q0] ||= { t: new Uint8ClampedArray(TT * TT * 3), y: 0 }; if (F.y >= TT) return F.t; const Z = ZONE[z], T = []; T[q0] = F.t; const fin = min(TT, F.y + righe), put = (t, i, c, l, a = 0) => { t[i] = c[0] * l + a; t[i + 1] = c[1] * l + a; t[i + 2] = c[2] * l + a; };
  for (let Y = F.y; Y < fin; Y++) for (let X = 0; X < TT; X++) {
    const x = X / K, y = Y / K, i = (Y * TT + X) * 3, n = fbm(x, y, z * 7), g = rum(X / 1.5, Y / 1.5, 3, 256); let l, c = Z.roccia, br = 0; if (!q0) {
    if (Z.mura) { // conci squadrati, sfalsati, con lo spigolo in luce
      const rig = floor(y / 8), w = 16, ox = x + (rig % 2) * 8 + 128, col = floor(ox / w) % 8, u = ox % w, v = y % 8, t = R2(col, rig, 5, 16), bordo = min(u, w - u, v, 8 - v); l = .74 + t * .3 + (n - .5) * .35 + (g - .5) * .13; if (bordo < .5) l *= .5; else if (v < 1.2 || u < 1.1) l *= 1.17; else if (v > 6.9 || w - u < 1.1) l *= .8; const s = sassi(x, y, 9, 40); if (s[1] < .05 && t > .55) l *= .72;
    } else if (z === 2) { const s = sassi(x + n * 9, y * .7, 8, 21); l = .78 + s[2] * .22 + (n - .5) * .5; if (s[1] < .07) { l += .28; } br = max(0, rum((x + y) / 8, (x - y) / 64, 9, 16) - .72) * 160; l += (g - .5) * .05; }
    else { const s = sassi(x + (n - .5) * 7, y + (n - .5) * 5, z ? 10 : 9, 21), q = .5 + .5 * Math.sin((y + (n - .5) * 22) * Math.PI / 8); l = .7 + s[2] * .24 + (n - .5) * .6 + q * .08 + (g - .5) * .16; if (s[1] < .1) l *= .74; else if (s[1] < .2) l *= 1.06; if (z === 3 && s[1] < .055 && n > .5) { c = [255, 116, 40]; l = .55 + (n - .5) * 2.4; } }
    put(T[0], i, c, l, br); }
    // duro
    if (q0 === 1) { const D = Z.duro; let q; if (z === 0) { const u = x % 16, v = y % 16, b = min(u, 16 - u, v, 16 - v), rx = min(abs(u - 2.5), abs(u - 13.5)), ry = min(abs(v - 2.5), abs(v - 13.5)), rr = rx * rx + ry * ry; q = .82 + (n - .5) * .5 + (g - .5) * .12; if (b < .5) q = .4; else if (v < 1.2 || u < 1.2) q *= 1.25; if (rr < 1.2) q = 1.45 - rr * .4; else if (rr < 2.6) q *= .7; const ru = max(0, n - .56) * 3; put(T[1], i, [D[0] + ru * 90, D[1] + ru * 10, D[2] - ru * 60], q); }
      else if (z === 2) { const s = sassi(x, y, 7, 60); q = .7 + s[2] * .5 + (n - .5) * .5; if (s[1] < .06) q += .7; put(T[1], i, D, q, max(0, rum((x + y) / 8, (x - y) / 32, 12, 16) - .7) * 130); }
      else if (z === 3) { const u = x % 8, b = min(u, 8 - u); q = .8 + R2(floor(x / 8), floor((y + R2(floor(x / 8), 1, 2, 16) * 32) / 32), 8, 16) * .4 + (n - .5) * .35; if (b < .5) q *= .4; else if (u < 1.8) q *= 1.35; put(T[1], i, D, q); }
      else { const rig = floor(y / 16), ox = x + (rig % 2) * 16 + 128, u = ox % 32, v = y % 16, b = min(u, 32 - u, v, 16 - v); q = .85 + (n - .5) * .3 + (g - .5) * .3; if (b < .6) q *= .45; else if (b < 1.6) q *= v < 3 || u < 3 ? 1.35 : .8; if (z === 4) { const dx = abs(u - 16), dy = abs(v - 8); if (abs(dx + dy - 5) < .7) q *= 1.45; } put(T[1], i, D, q); } }
    if (q0 === 2) { const v = y % 2, q = .8 + rum(x / 8, y * 1, 15, 16) * .35 + (g - .5) * .16 + (v < .4 ? -.22 : v < .9 ? .16 : 0); put(T[2], i, [206, 152, 84], q); }
    // frecce incise nella pietra
    for (const d of [0, 1]) if (q0 === 3 + d) { const u0 = x % 16, u = d ? 16 - u0 : u0, v = abs(y % 16 - 8), dentro = u > 3 && u < 9 && v < 1.5 || u >= 8 && u < 13 && v < 13 - u, vv = abs((y - .8) % 16 - 8), ombra = u > 3 && u < 9 && vv < 1.5 || u >= 8 && u < 13 && vv < 13 - u, q = .72 + (n - .5) * .5 + (g - .5) * .1; const b = [Z.roccia[0] * .74 + 8, Z.roccia[1] * .7 + 4, Z.roccia[2] * .72 + 4]; if (dentro) put(T[3 + d], i, [255, 226, 150], .95 + (g - .5) * .1); else put(T[3 + d], i, b, ombra ? q * .5 : q); }
  }
  F.y = fin; return fin >= TT ? F.t : null;
}
export class Terra {
  constructor(l, m, orig) {
    this.l = l; this.m = m; this.o = orig; this.W = l.W; this.H = l.H; this.z = ZONE[l.zona]; this.T = [];  this.serve = [0, 2, ...[2, 4, 5].filter(v => m.includes(v)).map(v => v === 2 ? 1 : v - 1)]; this.c = document.createElement('canvas'); this.c.width = l.W * K; this.c.height = l.H * K; this.g = this.c.getContext('2d'); this.fatto = 0; this.coda = [];
    // subito la forma a tinte piatte, poi i particolari a colonne
    { const p = document.createElement('canvas'); p.width = l.W; p.height = l.H; const h = p.getContext('2d'), I = h.createImageData(l.W, l.H), D = I.data, z = this.z; for (let i = 0; i < m.length; i++) if (m[i]) { const c = m[i] === 2 ? z.duro : m[i] === 3 ? [206, 152, 84] : z.roccia; D[i * 4] = c[0] * .55; D[i * 4 + 1] = c[1] * .55; D[i * 4 + 2] = c[2] * .55; D[i * 4 + 3] = 255; } h.putImageData(I, 0, 0); this.g.drawImage(p, 0, 0, l.W * K, l.H * K); }
  }
  // dipinge a colonne: restituisce true quando è tutto pronto
  tess(q) { return this.T[q] ||= tessera(this.l.zona, q); }
  avanza(col = 40, righe = 48) { if (this.fatto >= this.W) return true; const q = this.serve.find(q => !this.T[q]); if (q !== undefined) { const t = tessera(this.l.zona, q, righe); if (t) this.T[q] = t; return false; } const a = this.fatto, b = min(this.W, a + col); this.parte(a, 0, b, this.H); this.fatto = b; return b >= this.W; }
  tutto() { while (!this.avanza(160, TT)); }
  sporca(S) { for (const [a, b, c, d] of S) this.coda.push([max(0, a - 9), max(0, b - 9), min(this.W, c + 10), min(this.H, d + 13)]); }
  aggiorna(n = 6) { // unisce i ritagli vicini e ne ridipinge pochi per volta
    if (!this.coda.length) return []; const U = []; for (const q of this.coda) { const u = U.find(u => q[0] < u[2] && q[2] > u[0] && q[1] < u[3] && q[3] > u[1] && (max(u[2], q[2]) - min(u[0], q[0])) * (max(u[3], q[3]) - min(u[1], q[1])) < 5000); if (u) { u[0] = min(u[0], q[0]); u[1] = min(u[1], q[1]); u[2] = max(u[2], q[2]); u[3] = max(u[3], q[3]); } else U.push(q); }
    this.coda = U.splice(n); for (const q of U) this.parte(...q); return U;
  }
  parte(x0, y0, x1, y1) {
    const { W, H, m, o, z } = this, w = x1 - x0, h = y1 - y0; if (w <= 0 || h <= 0) return; const im = this.g.createImageData(w * K, h * K), D = im.data, B = 14, bw = w + 2 * B, bh = h + 2 * B, I = new Int32Array((bw + 1) * (bh + 1)), S = new Uint8Array(bw * bh), O = new Uint8Array(bw * bh), Mb = new Uint8Array(bw * bh), Ob = new Uint8Array(bw * bh);
    for (let j = 0; j < bh; j++) { let r = 0; const Y = lim(y0 - B + j, 0, H - 1) * W; for (let i = 0; i < bw; i++) { const q = Y + lim(x0 - B + i, 0, W - 1), v = m[q]; S[j * bw + i] = v; O[j * bw + i] = o[q] ? 1 : 0; r += v && v !== 3 ? 1 : 0; I[(j + 1) * (bw + 1) + i + 1] = I[j * (bw + 1) + i + 1] + r; } }
    const den = (i, j, r) => { const a = max(0, i - r), b = min(bw, i + r + 1), c = max(0, j - r), d = min(bh, j + r + 1); return (I[d * (bw + 1) + b] - I[c * (bw + 1) + b] - I[d * (bw + 1) + a] + I[c * (bw + 1) + a]) / ((b - a) * (d - c)); };
    const pieno = v => v && v !== 3 && v !== 2 ? 1 : 0; for (let j = 1; j < bh - 1; j++) for (let i = 1; i < bw - 1; i++) { const q = j * bw + i; let s = 0, t = 0; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) { const p = (u ? 1 : 2) * (v ? 1 : 2); s += p * pieno(S[q + u * bw + v]); t += p * O[q + u * bw + v]; } Mb[q] = s * 15; Ob[q] = t * 15; }
    const dens = new Float32Array(bw * bh), om = new Float32Array(bw * bh); for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { dens[j * bw + i] = den(i, j, 5); om[j * bw + i] = den(i - 2, j - 4, 4); }
    const bil = (A, u, v) => { const i = floor(u), j = floor(v), f = u - i, g = v - j, q = j * bw + i; return (A[q] * (1 - f) + A[q + 1] * f) * (1 - g) + (A[q + bw] * (1 - f) + A[q + bw + 1] * f) * g; };
    const T0 = this.tess(0), cap = z.cappa, X4 = [0, T0, 0, 0, 0, 0], tex = mt => X4[mt] ||= this.tess(mt === 2 ? 1 : mt === 3 ? 2 : mt - 1);
    // celle tutte dentro la roccia o tutte nel vuoto lontano dai bordi: si dipingono senza conti
    const cl = new Uint8Array(bw * bh); for (let j = B; j < bh - B; j++) for (let i = B; i < bw - B; i++) { const q = j * bw + i; if (S[q] && S[q] !== 3) { if (den(i, j, 6) > .9999 && Mb[q] === 240 && Mb[q - 1] === 240 && Mb[q + 1] === 240 && Mb[q - bw] === 240 && Mb[q + bw] === 240) cl[q] = 1; } else if (!S[q] && !Ob[q] && !Ob[q - bw] && !Ob[q + bw] && !Ob[q - 1] && !Ob[q + 1] && den(i - 2, j - 4, 5) === 0 && den(i, j, 2) === 0) cl[q] = 2; }
    for (let Y = 0; Y < h * K; Y++) for (let X = 0; X < w * K; X++) {
      const i = floor(X / K) + B, j = floor(Y / K) + B, q = j * bw + i; if (cl[q] === 2) continue; const gx = X + x0 * K, gy = Y + y0 * K, k = (Y * w * K + X) * 4, tq = ((gy % TT) * TT + gx % TT) * 3; if (cl[q] === 1) { const t = tex(S[q]); D[k] = t[tq] * .5; D[k + 1] = t[tq + 1] * .5; D[k + 2] = t[tq + 2] * .5; D[k + 3] = 255; continue; } const u = (X + .5) / K - .5 + B, v = (Y + .5) / K - .5 + B; let mt = S[q]; const sm = bil(Mb, u, v);
      if (mt !== 2 && mt !== 3) mt = sm >= 120 ? mt || (S[q - 1] > 3 ? S[q - 1] : S[q + 1] > 3 ? S[q + 1] : S[q - bw] > 3 ? S[q - bw] : 1) : 0;
      if (mt) {
        const t = tex(mt), d = bil(dens, u, v); let l;
        if (mt === 3) { l = !S[q - bw] ? 1.3 : !S[q + bw] ? .62 : 1; }
        else { const nx = bil(dens, u - 2, v) - bil(dens, u + 2, v), ny = bil(dens, u, v - 2) - bil(dens, u, v + 2), prof = lim((d - .5) * 2.1, 0, 1); l = 1.12 - .62 * prof + (-nx * .3 - ny * .9) * 1.15; if (mt !== 2 && sm < 146) l *= .62; }
        let r = t[tq] * l, g = t[tq + 1] * l, b = t[tq + 2] * l;
        if (mt === 1) { const sp = z.spess * (.55 + onda(gx, 3, 7) * .9), su = v - sp; if (su > 1 && bil(Mb, u, su) < 120 && bil(Ob, u, max(1, v - sp)) < 120 && sm >= 128) { const e = .86 + onda(gx + gy * 3, 8, 3) * .3 - (bil(Mb, u, v - sp * .5) >= 120 ? .22 : 0); r = cap[0] * e; g = cap[1] * e; b = cap[2] * e; } }
        D[k] = r; D[k + 1] = g; D[k + 2] = b; D[k + 3] = 255;
      } else {
        const s = bil(om, u, v); if (bil(Ob, u, v) >= 120) { const l = .4 - .2 * s; D[k] = T0[tq] * l + 5; D[k + 1] = T0[tq + 1] * l + 3; D[k + 2] = T0[tq + 2] * l + 6; D[k + 3] = 255; } else { D[k + 3] = lim(s * 200, 0, 170); D[k] = 4; D[k + 1] = 4; D[k + 2] = 10; }
      }
    }
    this.g.putImageData(im, x0 * K, y0 * K);
  }
}
