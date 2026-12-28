// I campi: una griglia di celle libere o murate, più la strada più breve fra una cella e l'altra. Riusabile: non sa niente di carri.
export const CELLA = 300;
const { floor, hypot, abs, max, min } = Math;
export class Mappa {
  // tipo: aperto | rovine | labirinto.  liberi: [[x, y, raggio]] zone da tenere sgombre.  Il campo è uguale girato di mezzo giro, così due squadre partono alla pari
  constructor(n, tipo, r, liberi = []) {
    this.n = n; this.S = n * CELLA; this.tipo = tipo; const M = this.M = new Uint8Array(n * n), metti = (x, y) => { if (x < 0 || y < 0 || x >= n || y >= n) return; const cx = (x + .5) * CELLA, cy = (y + .5) * CELLA; for (const [a, b, q] of liberi) if (hypot(cx - a, cy - b) < q || hypot(this.S - cx - a, this.S - cy - b) < q) return; M[y * n + x] = 1; M[(n - 1 - y) * n + n - 1 - x] = 1; };
    if (tipo === 'rovine') for (let i = 0; i < n * n / 42; i++) { let x = r.int(1, n - 2), y = r.int(1, n - 2); for (let k = r.int(1, 3); k--;) { metti(x, y); if (r() < .5) x += r() < .5 ? 1 : -1; else y += r() < .5 ? 1 : -1; } }
    if (tipo === 'labirinto') for (let y = 2; y < n - 1; y += 3) for (let x = 2; x < n - 1; x += 3) { if (r() < .1) continue; metti(x, y); const d = r.int(0, 3), k = r() < .5 ? 1 : 2; for (let i = 1; i <= k; i++) metti(x + [1, -1, 0, 0][d] * i, y + [0, 0, 1, -1][d] * i); }
    // niente stanze chiuse: ciò che non si raggiunge si mura
    let da = M.indexOf(0); if (liberi[0]) da = this.cella(liberi[0][0], liberi[0][1]); const D = this.distanze(da); for (let i = 0; i < M.length; i++) if (!M[i] && D[i] < 0) M[i] = 1; this.muri = M.some(x => x); this.vie = new Map();
  }
  cella(x, y) { const n = this.n; return max(0, min(n - 1, floor(y / CELLA))) * n + max(0, min(n - 1, floor(x / CELLA))); }
  pieno(x, y) { return x < 0 || y < 0 || x >= this.S || y >= this.S || this.M[floor(y / CELLA) * this.n + floor(x / CELLA)] === 1; }
  centro(i) { return [(i % this.n + .5) * CELLA, (floor(i / this.n) + .5) * CELLA]; }
  distanze(da) { const n = this.n, D = new Int16Array(n * n).fill(-1), Q = [da]; D[da] = 0; for (let k = 0; k < Q.length; k++) { const i = Q[k], x = i % n; for (const j of [x ? i - 1 : -1, x < n - 1 ? i + 1 : -1, i - n, i + n]) if (j >= 0 && j < n * n && !this.M[j] && D[j] < 0) { D[j] = D[i] + 1; Q.push(j); } } return D; }
  // si vede diritto da qui a lì? (margine: mezza larghezza di chi deve passare)
  libera(x, y, X, Y, m = 0) { if (!this.muri) return true; const d = hypot(X - x, Y - y), k = Math.ceil(d / 60) || 1, dx = (X - x) / k, dy = (Y - y) / k, ox = d ? -(Y - y) / d * m : 0, oy = d ? (X - x) / d * m : 0; for (let i = 1; i <= k; i++) { const a = x + dx * i, b = y + dy * i; if (this.pieno(a + ox, b + oy) || m && this.pieno(a - ox, b - oy)) return false; } return true; }
  // il prossimo punto verso cui andare per arrivare a (X, Y) girando attorno ai muri
  via(x, y, X, Y, r) {
    if (!this.muri || this.libera(x, y, X, Y, r)) return [X, Y]; let a = this.cella(X, Y); if (this.M[a]) { let b = -1, bd = 1e9; for (let i = 0; i < this.M.length; i++) if (!this.M[i]) { const [cx, cy] = this.centro(i), d = hypot(cx - X, cy - Y); if (d < bd) { bd = d; b = i; } } a = b; }
    let D = this.vie.get(a); if (!D) { if (this.vie.size > 160) this.vie.clear(); this.vie.set(a, D = this.distanze(a)); } let i = this.cella(x, y), u = this.centro(i); const n = this.n;
    for (let k = 0; k < 14; k++) { if (!D[i]) break; const q = i % n; let m = -1; for (const j of [q ? i - 1 : -1, q < n - 1 ? i + 1 : -1, i - n, i + n]) if (j >= 0 && j < n * n && D[j] >= 0 && (D[i] < 0 || D[j] < D[i]) && (m < 0 || D[j] < D[m])) m = j; if (m < 0) break; const c = this.centro(m); if (k && !this.libera(x, y, c[0], c[1], r)) break; u = c; i = m; } return u;
  }
  // spinge fuori dai muri e dal bordo un cerchio che ci è finito dentro
  fuori(o, r) {
    const S = this.S; let t = 0; if (o.x < r) { o.x = r; if (o.vx < 0) o.vx = 0; t = 1; } if (o.y < r) { o.y = r; if (o.vy < 0) o.vy = 0; t = 1; } if (o.x > S - r) { o.x = S - r; if (o.vx > 0) o.vx = 0; t = 1; } if (o.y > S - r) { o.y = S - r; if (o.vy > 0) o.vy = 0; t = 1; } if (!this.muri) return t;
    const n = this.n, a = max(0, floor((o.x - r) / CELLA)), b = min(n - 1, floor((o.x + r) / CELLA)), c = max(0, floor((o.y - r) / CELLA)), d = min(n - 1, floor((o.y + r) / CELLA)); for (let y = c; y <= d; y++) for (let x = a; x <= b; x++) {
      if (!this.M[y * n + x]) continue; const x0 = x * CELLA, y0 = y * CELLA, px = max(x0, min(o.x, x0 + CELLA)), py = max(y0, min(o.y, y0 + CELLA)); let dx = o.x - px, dy = o.y - py, l = hypot(dx, dy);
      if (l > 0) { if (l >= r) continue; dx /= l; dy /= l; o.x = px + dx * r; o.y = py + dy * r; } else { const e = [[o.x - x0, -1, 0], [x0 + CELLA - o.x, 1, 0], [o.y - y0, 0, -1], [y0 + CELLA - o.y, 0, 1]].sort((p, q) => p[0] - q[0])[0]; dx = e[1]; dy = e[2]; if (dx) o.x = dx < 0 ? x0 - r : x0 + CELLA + r; else o.y = dy < 0 ? y0 - r : y0 + CELLA + r; }
      const v = o.vx * dx + o.vy * dy; if (v < 0) { o.vx -= v * dx; o.vy -= v * dy; } t = 1;
    } return t;
  }
}
