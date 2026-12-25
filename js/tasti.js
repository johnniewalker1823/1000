// Tastiera con tasti larghi per i giochi di pianoforte: mostra N tasti bianchi e si sposta fra un tratto e l'altro.
import { C, NOTE, text, clamp } from './base.js';
const NERI = [1, 3, 6, 8, 10], GR = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
export const nero = m => NERI.includes(m % 12), wi = m => Math.floor(m / 12) * 7 + GR[m % 12]; // posto fra i tasti bianchi (i neri: quello a sinistra)
export const quanti = (w, min = 7, max = 14) => clamp(Math.round(w / 52), min, max);
// divide le note in tratti che stanno in N tasti bianchi, cambiando posizione il meno possibile
export function tratti(note, N, lo, hi) {
  const G = []; let c = null; const acc = []; for (const n of note) { const z = acc.at(-1), a = wi(n.m), b = a + (nero(n.m) ? 1 : 0); if (z && Math.abs(z.t - n.t) < .01) { z.a = Math.min(z.a, a); z.b = Math.max(z.b, b); } else acc.push({ t: n.t, a, b }); }
  for (const n of acc) { const { a, b } = n; if (!c || Math.max(c.b, b) - Math.min(c.a, a) >= N) { c = { a, b, t0: n.t, prima: c?.fine }; G.push(c); } c.a = Math.min(c.a, a); c.b = Math.max(c.b, b); c.fine = n.t; }
  const A = wi(lo), B = wi(hi); let x = null; for (const s of G) { const min = Math.max(A, s.b - N + 1), max = Math.min(s.a, Math.max(A, B - N + 1)); x = x === null ? Math.round((min + max) / 2) : clamp(x, Math.min(min, max), Math.max(min, max)); s.x = x; } return G;
}
// due zone per le due mani: una sopra l'altra in verticale, affiancate in orizzontale. [alta/destra, bassa/sinistra]
export function zone(W, H) { return W > H * 1.1 ? [[W / 2 + 5, 44, W / 2 - 9, H - 50], [4, 44, W / 2 - 9, H - 50]] : [[4, 72, W - 8, (H - 82) / 2 - 4], [4, 72 + (H - 82) / 2 + 4, W - 8, (H - 82) / 2 - 4]]; }
export class Tasti {
  constructor(G, { lo, hi, N, note }) { while (nero(lo)) lo--; while (nero(hi)) hi++; Object.assign(this, { G, lo, hi, held: new Map(), k: 0 }); this.N = Math.min(N, wi(hi) - wi(lo) + 1); this.giri = note?.length ? tratti(note, this.N, lo, hi) : [{ x: wi(lo), t0: 0 }]; this.x = this.giri[0].x; }
  segui(t) {
    const G = this.giri; let k = 0; while (G[k + 1] && t > G[k + 1].prima + .12) k++; this.k = k; const s = G[k], pr = G[k - 1]; if (!pr) { this.x = s.x; return; }
    const du = Math.min(.45, Math.max(.08, (s.t0 - s.prima - .12) * .7)), u = clamp((t - s.prima - .12) / du, 0, 1); this.x = pr.x + (s.x - pr.x) * u * u * (3 - 2 * u);
  }
  rect(m, x = this.x) { const { kw, a } = this, X = a[0] + (wi(m) - x) * kw; return nero(m) ? [X + kw * .64, a[1], kw * .72, a[3] * .6] : [X, a[1], kw, a[3]]; }
  // colonna dove cade una nota: se appartiene a un tratto futuro usa la posizione che la tastiera avrà
  dove(n) { const j = Math.max(0, this.giri.findLastIndex(q => q.t0 <= n.t + 1e-6)); return j > this.k ? [this.rect(n.m, this.giri[j].x), true] : [this.rect(n.m), false]; }
  draw(x, y, w, h, { fill = () => null, nomi = 2, on }) {
    const { G } = this, g = G.g; this.a = [x, y, w, h]; this.kw = w / this.N; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = C.deep; g.fillRect(x, y, w, h); const giu = [...this.held.values()];
    for (const bl of [false, true]) for (let m = this.lo; m <= this.hi; m++) {
      if (nero(m) !== bl) continue; const [kx, ky, kw, kh] = this.rect(m), a = Math.max(x, kx), b = Math.min(x + w, kx + kw); if (b - a < 3) continue; const f = fill(m); g.fillStyle = f || (giu.includes(m) ? C.sky : bl ? '#0d2526' : C.ink); g.beginPath(); g.roundRect(kx + 1, ky, kw - 2, kh, [0, 0, 7, 7]); g.fill(); if (bl) { g.strokeStyle = C.mid; g.lineWidth = 1.5; g.stroke(); }
      if (nomi === 2 || nomi === 1 && m % 12 === 0) text(g, NOTE[m % 12], kx + kw / 2, ky + kh - 16, Math.min(19, kw * .4), bl && !f ? C.ink : C.bg); G.ui.push({ x: a, y: ky, w: b - a, h: kh, fn: p => { this.held.set(p.id, m); on(m, p); } });
    } g.restore();
  }
  // freccia che avvisa dello spostamento
  avviso(t) { const z = this.giri[this.k + 1]; if (!z || z.x === this.giri[this.k].x || z.t0 - t > 1.6) return; const g = this.G.g, d = Math.sign(z.x - this.giri[this.k].x), [ax, ay, aw] = this.a, x = d > 0 ? ax + aw - 24 : ax + 24, y = ay - 26; g.fillStyle = C.yel; g.beginPath(); g.moveTo(x + d * 14, y); g.lineTo(x - d * 8, y - 15); g.lineTo(x - d * 8, y + 15); g.fill(); }
  vicino(p, m) { const [x, , w] = this.rect(m), k = this.kw * .38; return p.x > x - k && p.x < x + w + k; } // dito appena fuori dal tasto giusto
  sotto(p) { const o = m => { const [x, y, w, h] = this.rect(m); return p.x >= x && p.x < x + w && p.y >= y && p.y < y + h; }; let b = null; for (let m = this.lo; m <= this.hi; m++) if (o(m)) { if (nero(m)) return m; b = m; } return b; }
  tocca(m, t, id = 'k' + m) { const [x, y, w, h] = this.rect(m); this.G.down({ id, x: x + w / 2, y: y + h - 4, t }); this.held.delete(id); }
}
