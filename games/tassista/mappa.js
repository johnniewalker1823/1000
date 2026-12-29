// La città: strade vere (Overture Maps, da OpenStreetMap), percorsi e luoghi. Senza disegno, così si prova con node.
// Un «arco» è una strada presa in un verso: arco = strada * 2 + verso (0 = da a verso b).
const { min, max, abs, hypot, atan2, PI, floor, round } = Math;
export const giro = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
export const CELLA = 400;
// il riquadro di ogni città in gradi (ovest, sud, est, nord): lo stesso dato a tools/citta.py
export const GRADI = { roma: [12.36, 41.79, 12.62, 42] };
export const gradi = (id, x, y) => { const [o, s, , n] = GRADI[id]; return [n - y / 110574, o + x / (111320 * Math.cos((s + n) / 360 * Math.PI))]; };
class Leggi {
  constructor(b, i = 0) { this.b = b; this.i = i; }
  u() { let v = 0, s = 1, c; do { c = this.b[this.i++]; v += (c & 127) * s; s *= 128; } while (c > 127); return v; }
  z() { const v = this.u(); return v % 2 ? -(v + 1) / 2 : v / 2; }
  t() { const n = this.u(), s = this.b.subarray(this.i, this.i += n); return new TextDecoder().decode(s); }
}
class Mucchio { // coda con priorità
  constructor() { this.k = []; this.v = []; }
  metti(k, v) { const K = this.k, V = this.v; let i = K.length; K.push(k); V.push(v); while (i) { const p = (i - 1) >> 1; if (K[p] <= k) break; K[i] = K[p]; V[i] = V[p]; i = p; } K[i] = k; V[i] = v; }
  togli() { const K = this.k, V = this.v, r = [K[0], V[0]], k = K.pop(), v = V.pop(), n = K.length; if (n) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && K[c + 1] < K[c]) c++; if (K[c] >= k) break; K[i] = K[c]; V[i] = V[c]; i = c; } K[i] = k; V[i] = v; } return r; }
  get n() { return this.k.length; }
}
export const LARGHE = [13, 12, 11, 9.5, 8, 6.4, 5.4, 5];
export class Citta {
  constructor(J, S, D) {
    Object.assign(this, { J, nome: J.nome, nomi: J.nomi, D: new Uint8Array(D), tess: new Map() });
    const r = new Leggi(new Uint8Array(S)), q = J.q, nn = r.u(), X = this.X = new Float32Array(nn), Y = this.Y = new Float32Array(nn); let x = 0, y = 0;
    for (let i = 0; i < nn; i++) { x += r.z(); y += r.z(); X[i] = x / q; Y[i] = y / q; }
    const n = this.n = r.u(); this.a = new Uint32Array(n); this.b = new Uint32Array(n); this.nm = new Uint16Array(n); this.cl = new Uint8Array(n); this.fl = new Uint8Array(n); this.ver = new Uint8Array(n); this.len = new Float32Array(n); this.P = new Array(n); this.bb = new Float32Array(n * 4);
    let pre = 0; const gr = new Uint32Array(nn + 1);
    for (let e = 0; e < n; e++) {
      const a = this.a[e] = pre + r.z(), b = this.b[e] = a + r.z(); pre = a; this.nm[e] = r.u(); const f = r.b[r.i++]; this.cl[e] = f & 7; this.fl[e] = f >> 3 & 7; this.ver[e] = f >> 6;
      const k = r.u(), p = new Float32Array(2 * k + 4); p[0] = X[a]; p[1] = Y[a]; x = round(X[a] * q); y = round(Y[a] * q); for (let i = 1; i <= k; i++) { x += r.z(); y += r.z(); p[2 * i] = x / q; p[2 * i + 1] = y / q; } p[2 * k + 2] = X[b]; p[2 * k + 3] = Y[b]; this.P[e] = p;
      let l = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < p.length; i += 2) { if (i) l += hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); x0 = min(x0, p[i]); x1 = max(x1, p[i]); y0 = min(y0, p[i + 1]); y1 = max(y1, p[i + 1]); } this.len[e] = max(l, .5); this.bb.set([x0, y0, x1, y1], e * 4); gr[a]++; gr[b]++;
    }
    // archi che escono da ogni nodo, anche quelli dove un'auto non può andare (si vedono)
    this.ini = new Uint32Array(nn + 1); for (let i = 0; i < nn; i++) this.ini[i + 1] = this.ini[i] + gr[i]; const w = this.ini.slice(); this.esce = new Uint32Array(2 * n); for (let e = 0; e < n; e++) { this.esce[w[this.a[e]]++] = 2 * e; this.esce[w[this.b[e]]++] = 2 * e + 1; }
    this.no = new Set(); for (let k = r.u(); k--;) { const e = r.u(); r.u(); this.no.add(e * n + r.u()); }
    this.sciogli();
    this.GL = 200; this.gw = Math.ceil(J.largo / 200) + 1; this.gr = new Map(); for (let e = 0; e < n; e++) { const b = this.bb; for (let j = floor(b[e * 4 + 1] / 200); j <= floor(b[e * 4 + 3] / 200); j++) for (let i = floor(b[e * 4] / 200); i <= floor(b[e * 4 + 2] / 200); i++) { const k = j * this.gw + i; (this.gr.get(k) || this.gr.set(k, []).get(k)).push(e); } }
    this.w = new Float32Array(n); this.lim = new Uint8Array(n); this.ctl = new Map(); this.stri = new Map(); this.fasi = new Map();
    for (let e = 0; e < n; e++) this.w[e] = LARGHE[this.cl[e]] * (this.ver[e] === 3 || this.cl[e] > 6 ? 1 : .85);
  }
  // divieti che chiuderebbero un’auto senza uscita: sono errori dei dati, si tolgono
  sciogli() { const n = this.n; for (const k of [...this.no]) { const e = floor(k / n); for (const z of [2 * e, 2 * e + 1]) if (this.puo(z)) { const A = [...this.archi(this.al(z))].filter(o => o >> 1 !== e && this.puo(o)); if (A.length && A.every(o => this.no.has(e * n + (o >> 1)))) for (const o of A) this.no.delete(e * n + (o >> 1)); } } }
  // regole.bin: larghezza e limite di ogni via, semafori, stop, precedenze e strisce dove stanno davvero (tools/citta.py). Senza, si guida lo stesso con le larghezze di riserva
  regole(B) {
    const r = new Leggi(new Uint8Array(B)), q = this.J.q; if (r.u() !== 2 || r.u() !== this.n) return false; for (let e = 0; e < this.n; e++) { this.w[e] = r.b[r.i++] / 10; this.lim[e] = r.b[r.i++]; } this.vere = true;
    const metti = (z, o) => (this.ctl.get(z) || this.ctl.set(z, []).get(z)).push(o); let z = 0; for (let k = r.u(); k--;) { z += r.u(); const s = r.u() / q, f = r.u(), n = f >> 1; metti(z, { t: 0, s, n, f: f & 1 }); this.fasi.set(n, (this.fasi.get(n) || 0) | 1 << (f & 1)); }
    for (const t of [1, 2]) { z = 0; for (let k = r.u(); k--;) { z += r.u(); metti(z, { t, s: r.u() / q }); } }
    let e = 0; for (let k = r.u(); k--;) { e += r.u(); const f = r.u(); (this.stri.get(e) || this.stri.set(e, []).get(e)).push({ e, s: (f >> 1) / q, luce: f & 1 }); }
    e = 0; for (let k = r.u(); k--;) { e += r.u(); this.ver[e] = r.b[r.i++] ? 2 : 1; } this.sciogli(); return true;
  }
  limite(e) { return this.lim[e] || (this.cl[e] === 6 ? 30 : 50); }
  // ---------- archi
  puo(z) { return this.ver[z >> 1] >> (z & 1) & 1; }
  da(z) { return z & 1 ? this.b[z >> 1] : this.a[z >> 1]; }
  al(z) { return z & 1 ? this.a[z >> 1] : this.b[z >> 1]; }
  via(e) { return this.nomi[this.nm[e]]; }
  archi(n) { return this.esce.subarray(this.ini[n], this.ini[n + 1]); }
  // dove si può andare arrivando con l'arco z, esclusa l'inversione (che resta solo in fondo a un vicolo cieco)
  uscite(z) { const n = this.al(z), e = z >> 1, R = []; for (const o of this.archi(n)) if (o >> 1 !== e && this.puo(o) && !this.no.has(e * this.n + (o >> 1))) R.push(o); if (!R.length && this.puo(z ^ 1)) R.push(z ^ 1); return R; }
  punto(z, s) { // posizione e direzione a s metri dall'inizio dell'arco
    const p = this.P[z >> 1], inv = z & 1, m = p.length / 2; let k = max(0, s);
    for (let i = 0; i < m - 1; i++) { const A = inv ? m - 1 - i : i, B = inv ? A - 1 : A + 1, x = p[2 * A], y = p[2 * A + 1], dx = p[2 * B] - x, dy = p[2 * B + 1] - y, l = hypot(dx, dy) || 1e-6; if (k <= l || i === m - 2) { const f = min(1, k / l); return { x: x + dx * f, y: y + dy * f, a: atan2(dy, dx) }; } k -= l; }
  }
  verso(z, fine) { const l = this.len[z >> 1], d = min(14, l), A = fine ? this.punto(z, l - d) : this.punto(z, 0), B = fine ? this.punto(z, l) : this.punto(z, d); return atan2(B.y - A.y, B.x - A.x); }
  curva(z, o) { return giro(this.verso(o) - this.verso(z, 1)); } // positivo = a destra (y verso il basso)
  strade(x0, y0, x1, y1) { const S = new Set(), b = this.bb; for (let j = floor(y0 / 200); j <= floor(y1 / 200); j++) for (let i = floor(x0 / 200); i <= floor(x1 / 200); i++) for (const e of this.gr.get(j * this.gw + i) || []) if (b[e * 4] <= x1 && b[e * 4 + 2] >= x0 && b[e * 4 + 1] <= y1 && b[e * 4 + 3] >= y0) S.add(e); return S; }
  // il punto più vicino su una strada: { e, s (da a), d, x, y }
  accanto(x, y, r, ok = () => 1) {
    let m = null; for (const e of this.strade(x - r, y - r, x + r, y + r)) { if (!ok(e)) continue; const p = this.P[e]; let c = 0; for (let i = 2; i < p.length; i += 2) { const ax = p[i - 2], ay = p[i - 1], dx = p[i] - ax, dy = p[i + 1] - ay, l2 = dx * dx + dy * dy || 1e-9, t = min(1, max(0, ((x - ax) * dx + (y - ay) * dy) / l2)), qx = ax + dx * t, qy = ay + dy * t, d = hypot(x - qx, y - qy), l = Math.sqrt(l2); if (d <= r && (!m || d < m.d)) m = { e, s: c + l * t, d, x: qx, y: qy }; c += l; } } return m;
  }
  // dove i percorsi possono prevedere un'inversione: la strada più corta non chiede mai una manovra vietata (lo decide Terreno)
  gira(e, z, s) { return this.girabile ? this.girabile(e, z, s) : true; }
  // ---------- percorsi. Un luogo è { e, s } con s misurato dal capo a.
  // gli angoli quasi a forcina si evitano, come farebbe chiunque
  angolo(z, o) { const c = abs(this.curva(z, o)); return c > 2.35 ? 150 : c > .5 ? Citta.SVOLTA : 0; }
  costo(e) { return this.len[e] * [.8, .85, .85, .9, .95, 1, 1.15, 1][this.cl[e]]; }
  static SVOLTA = 14; static INVERTI = 70;
  // quanto manca alla meta dall'inizio di ogni arco, fino a un raggio massimo
  mancante(meta, raggio = 9000) {
    const D = new Map(), Q = new Mucchio(), { e, s } = meta, k = this.costo(e) / this.len[e], L = this.len[e], dai = (z, d) => { if (d < (D.get(z) ?? 1e9) && d < raggio) { D.set(z, d); Q.metti(d, z); } };
    if (this.puo(2 * e)) dai(2 * e, s * k); if (this.puo(2 * e + 1)) dai(2 * e + 1, (L - s) * k); const fatti = new Set();
    while (Q.n) { const [d, z] = Q.togli(); if (d > D.get(z) || fatti.has(z)) continue; fatti.add(z); const n = this.da(z); for (const o of this.archi(n)) { const p = o ^ 1; if (!this.puo(p) || p === z) continue; if (p >> 1 === z >> 1) { if (this.gira(p >> 1)) dai(p, d + this.costo(p >> 1) + Citta.INVERTI); continue; } if (this.no.has((p >> 1) * this.n + (z >> 1))) continue; dai(p, d + this.costo(p >> 1) + this.angolo(p, z)); } }
    return D;
  }
  // il percorso migliore da (arco z, a s metri) alla meta: { archi, lungo, costo }
  percorso(z, s, meta, D = this.mancante(meta)) {
    const suo = q => q >> 1 === meta.e, dove = q => q & 1 ? this.len[meta.e] - meta.s : meta.s, A = [z]; let lungo = -s, c = z;
    if (suo(z) && dove(z) >= s - 1) return { archi: A, lungo: max(0, dove(z) - s), costo: dove(z) - s };
    if (this.puo(z ^ 1) && this.gira(z >> 1, z, s)) { // conviene girarsi subito?
      const L = this.len[z >> 1], av = this.migliore(z, D), k = this.costo(z >> 1) / L, dritto = av ? (L - s) * k + av[1] : 1e9; let g = 1e9; if (suo(z)) g = (s - dove(z)) * k + Citta.INVERTI; else { const m = this.migliore(z ^ 1, D); if (m) g = s * k + m[1] + Citta.INVERTI; } if (g < dritto) { const r = this.percorso(z ^ 1, L - s, meta, D); return r && { archi: [z, ...r.archi], lungo: r.lungo, costo: g, girato: 1 }; }
    }
    for (let i = 0; i < 900; i++) { lungo += this.len[c >> 1]; const m = this.migliore(c, D); if (!m) return null; c = m[0]; A.push(c); if (suo(c)) { lungo += dove(c); return { archi: A, lungo, costo: 0 }; } }
    return null;
  }
  migliore(z, D) { let m = null; const U = this.uscite(z), prova = (o, extra) => { const d = D.get(o); if (d !== undefined && (!m || d + extra < m[1])) m = [o, d + extra]; }; for (const o of U) if (o !== (z ^ 1)) prova(o, this.angolo(z, o)); if (this.puo(z ^ 1) && this.gira(z >> 1)) prova(z ^ 1, Citta.INVERTI); return m; }
  manca(z, s, meta, D) { const p = this.percorso(z, s, meta, D); return p ? p.lungo : 1e9; }
  // ---------- dettagli di un riquadro: aree, palazzi, alberi, civici, insegne
  tessera(i, j) {
    const J = this.J; if (i < 0 || j < 0 || i >= J.tx || j >= J.ty) return null; const k = j * J.tx + i; if (this.tess.has(k)) return this.tess.get(k);
    const T = { aree: [], case: [], alberi: [], civici: [], insegne: [] }; if (J.ind[k] < J.ind[k + 1]) {
      const r = new Leggi(this.D, J.ind[k]), q = J.q, ox = i * J.lato * q, oy = j * J.lato * q; let x, y; const via = n => { const p = new Float32Array(2 * n); for (let h = 0; h < n; h++) { x += r.z(); y += r.z(); p[2 * h] = x / q; p[2 * h + 1] = y / q; } return p; };
      for (let n = r.u(); n--;) { const t = r.b[r.i++], m = r.u(); x = ox; y = oy; T.aree.push({ t, p: via(m) }); }
      x = ox; y = oy; for (let n = r.u(); n--;) { const f = r.b[r.i++], p = via(r.u()); let sx = 0, sy = 0; for (let h = 0; h < p.length; h += 2) { sx += p[h]; sy += p[h + 1]; } const c = 2 / p.length, X = sx * c, Y = sy * c; let R = 0; for (let h = 0; h < p.length; h += 2) R = max(R, hypot(p[h] - X, p[h + 1] - Y)); T.case.push({ h: (f & 31) * 3, chiesa: f >> 5 & 1, p, x: X, y: Y, r: R, c: abs(round(X * 7 + Y * 13)) % 97 }); }
      x = ox; y = oy; const pt = () => { x += r.z(); y += r.z(); return { x: x / q, y: y / q }; };
      for (let n = r.u(); n--;) T.alberi.push(pt());
      x = ox; y = oy; for (let n = r.u(); n--;) { const p = pt(); p.n = r.u(); const l = r.b[r.i++]; p.t = p.n + (l ? '/' + String.fromCharCode(64 + l) : ''); p.v = r.u(); T.civici.push(p); }
      x = ox; y = oy; for (let n = r.u(); n--;) { const p = pt(); p.k = J.cat[r.b[r.i++]]; p.t = r.t(); T.insegne.push(p); }
    }
    this.tess.set(k, T); if (this.tess.size > 60) this.tess.delete(this.tess.keys().next().value); return T;
  }
  tessere(x0, y0, x1, y1) { const L = this.J.lato, R = []; for (let j = floor(y0 / L); j <= floor(y1 / L); j++) for (let i = floor(x0 / L); i <= floor(x1 / L); i++) { const t = this.tessera(i, j); if (t) R.push(t); } return R; }
  // ---------- zone
  static cella(x, y) { return floor(x / CELLA) + ',' + floor(y / CELLA); }
  // le vie di un insieme di celle: nome → { n, e: [strade], len }
  vie(celle) {
    const S = new Set(celle), M = new Map(); for (const c of S) { const [i, j] = c.split(',').map(Number); for (const e of this.strade(i * CELLA, j * CELLA, (i + 1) * CELLA, (j + 1) * CELLA)) { if (!this.nm[e] || !this.ver[e] || this.fl[e] & 1) continue; const p = this.punto(2 * e, this.len[e] / 2); if (Citta.cella(p.x, p.y) !== c) continue; const v = M.get(this.nm[e]) || M.set(this.nm[e], { n: this.nm[e], e: [], len: 0 }).get(this.nm[e]); v.e.push(e); v.len += this.len[e]; } }
    for (const [k, v] of M) if (v.len < 45) M.delete(k); return M;
  }
  dentro(p, x, y) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }
  quartiere(x, y) { this.J.ord ||= this.J.quartieri = this.J.quartieri.map(q => [q, abs(q[1].reduce((a, p, i, L) => { const o = L[(i + 1) % L.length]; return a + p[0] * o[1] - o[0] * p[1]; }, 0))]).sort((a, b) => a[1] - b[1]).map(q => q[0]); return this.J.quartieri.find(q => this.dentro(q[1], x, y))?.[0] || ''; }
}
const VERSIONE = '2026-12-16b', posto = (id, f) => new URL(`../../citta/${id}/${f}?v=${VERSIONE}`, import.meta.url).href;
export async function carica(id, passi = () => {}) {
  const C = await globalThis.caches?.open('citta-1').catch(() => null), uno = async (f, k) => { const u = posto(id, f); let r = await C?.match(u); if (!r) { r = await fetch(u); if (!r.ok) throw new Error('rete'); const b = await r.arrayBuffer(); r = new Response(b); await C?.put(u, r.clone()).catch(() => {}); } passi(k); return f.endsWith('json') ? r.json() : r.arrayBuffer(); };
  const J = await uno('citta.json', .1), S = await uno('strade.bin', .3), D = await uno('dettagli.bin', .95), G = await uno('regole.bin', 1).catch(() => null); for (const r of await C?.keys().catch(() => []) || []) if (r.url.includes(`/citta/${id}/`) && !r.url.endsWith(VERSIONE)) await C.delete(r); const Q = new Citta(J, S, D); try { if (G) Q.regole(G); } catch { /* si guida con le larghezze di riserva */ } return Q;
}
export async function scaricata(id) { try { const C = await caches.open('citta-1'); return !!await C.match(posto(id, 'dettagli.bin')); } catch { return false; } }
