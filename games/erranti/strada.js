// Trovare la strada: quella dell’accademia, con i muri divisi in caselle perché qui sono molti. File puro.
import { Strada as Base } from '../accademia/strada.js';
export class Strada extends Base {
  vuoto(x, y, r = .3) { if (!this.cas) { this.cas = new Map(); for (const m of this.muri) for (let i = Math.floor(m[0] - .5); i <= Math.floor(m[0] + m[2] + .5); i++) for (let j = Math.floor(m[1] - .5); j <= Math.floor(m[1] + m[3] + .5); j++) { const k = j * 200 + i, L = this.cas.get(k); L ? L.push(m) : this.cas.set(k, [m]); } } if (x < r || y < r || x > this.w - r || y > this.h - r) return false; const L = this.cas.get(Math.floor(y) * 200 + Math.floor(x)); if (L) for (const [a, b, c, d] of L) { const px = Math.max(a, Math.min(a + c, x)), py = Math.max(b, Math.min(b + d, y)); if ((px - x) ** 2 + (py - y) ** 2 < r * r) return false; } return true; }
}
