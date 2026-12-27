// Come si cerca la mossa: lettura in profondità con potatura alfa-beta, tabella delle posizioni già viste, prese fino in fondo.
// Vale per ogni gioco che dà: genera(solo), fa, disfa, scacco, valuta, peso(m), via(m), passa, ripassa, rip(), h1, h2, H.
export const MATTO = 30000;
const TT = 1 << 17, tk = new Int32Array(TT), tv = new Int16Array(TT), tm = new Int32Array(TT), td = new Int8Array(TT), tf = new Uint8Array(TT);
export const rnd32 = seme => { let x = seme | 0 || 123456789; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return x | 0; }; };
export const caso = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export class Ricerca {
  // da dove, dove, pezzo calato dalla mano, promozione
  da(m) { return m & 255; } a(m) { return m >> 8 & 255; } getta() { return 0; } prom() { return 0; } get soloScacchi() { return false; }
  // pezzi di w che l'altro può prendere subito: [punto, da dove, difeso?]
  pericoli(w) {
    const gira = this.t === w; if (gira) this.passa(); const R = new Map(); for (const m of this.genera(true)) { const q = this.a(m), x = this.b[q]; if (!x || x * w <= 0 || this.reale(x) || !this.fa(m)) continue; let d = false; for (const z of this.genera(true)) if (this.a(z) === q && this.fa(z)) { d = true; this.disfa(); break; } this.disfa(); const e = R.get(q); if (!e || e[2] && !d) R.set(q, [q, this.da(m), d]); } if (gira) this.ripassa(); return [...R.values()];
  }
  prepara(ms) { this.fine = Date.now() + ms; this.basta = false; this.nodi = 0; this.kil = []; (this.hi ||= new Int32Array(65536)).fill(0); }
  mosse() { const V = [], L = this.genera(false); for (const m of L) if (this.fa(m)) { V.push(m); this.disfa(); } return V; }
  haMosse() { for (const m of this.genera(false)) if (this.fa(m)) { this.disfa(); return true; } return false; }
  perft(d) { let n = 0; for (const m of this.genera(false)) if (this.fa(m)) { n += d < 2 ? 1 : this.perft(d - 1); this.disfa(); } return n; }
  ora() { if ((++this.nodi & 1023) === 0 && Date.now() > this.fine) this.basta = true; return this.basta; }
  ordina(M, tt, ply) { const V = new Int32Array(M.length), k = this.kil[ply]; for (let i = 0; i < M.length; i++) { const m = M[i], p = this.peso(m); V[i] = m === tt ? 2e9 : p ? 1e9 + p : k && (m === k[0] || m === k[1]) ? 9e8 : this.hi[this.via(m)]; } return V; }
  static prendi(M, V, i) { let j = i; for (let k = i + 1; k < M.length; k++) if (V[k] > V[j]) j = k; if (j !== i) { const m = M[i], v = V[i]; M[i] = M[j]; V[i] = V[j]; M[j] = m; V[j] = v; } return M[i]; }
  quiete(al, be, ply, q = 0) {
    if (this.ora()) return 0; const sc = q < (this.qs ?? 2) && this.scacco(); let best = -MATTO + ply; if (!sc) { best = this.valuta(); if (best >= be || q > 9) return best; if (best > al) al = best; }
    const M = this.genera(!sc), V = this.ordina(M, 0, 99); let n = 0;
    for (let i = 0; i < M.length; i++) { const m = Ricerca.prendi(M, V, i); if (!sc && best + this.guadagno(m) + 180 < al) continue; if (!this.fa(m)) continue; n++; const v = -this.quiete(-be, -al, ply + 1, q + 1); this.disfa(); if (this.basta) return 0; if (v > best) best = v; if (v > al) al = v; if (al >= be) break; }
    return best;
  }
  cerca(d, al, be, ply, nul = true) {
    if (this.basta) return 0; const sc = this.scacco(); if (this.H.length) this.H[this.H.length - 1].sc = sc;
    if (ply) { const r = this.rip(ply); if (r === 1) return 0; if (r === 2) return MATTO - 500; if (r === 3) return -MATTO + 500; if (al < -MATTO + ply) al = -MATTO + ply; if (be > MATTO - ply) be = MATTO - ply; if (al >= be) return al; }
    if (sc && ply < 40) d++; if (d <= 0) return this.quiete(al, be, ply); if (this.ora()) return 0; if (ply > 50) return this.valuta();
    const j = this.h1 & TT - 1, pv = be - al > 1; let tt = 0; if (tk[j] === this.h2) { tt = tm[j]; if (td[j] >= d && ply && !pv) { let v = tv[j]; if (v > MATTO - 200) v -= ply; else if (v < -MATTO + 200) v += ply; if (tf[j] === 0 || tf[j] === 1 && v >= be || tf[j] === 2 && v <= al) return v; } }
    if (!sc && !pv && Math.abs(be) < 20000) { const e = this.valuta(); if (d < 4 && e - 130 * d >= be) return e; if (nul && d > 2 && e >= be && this.puoPassare()) { this.passa(); const v = -this.cerca(d - 3 - (d > 6 ? 1 : 0), -be, -be + 1, ply + 1, false); this.ripassa(); if (this.basta) return 0; if (v >= be) return v > 20000 ? be : v; } }
    const M = this.genera(false), V = this.ordina(M, tt, ply), a0 = al; let best = -MATTO * 2, bm = 0, n = 0;
    for (let i = 0; i < M.length; i++) {
      const m = Ricerca.prendi(M, V, i), zitta = !this.peso(m); if (this.salta && !sc && this.salta(m, d, n, zitta)) continue; if (!this.fa(m)) continue; n++; let v;
      if (n === 1) v = -this.cerca(d - 1, -be, -al, ply + 1); else { let r = 0; if (d > 2 && n > 3 && zitta && !sc) r = 1 + (n > 10 ? 1 : 0) + (d > 6 ? 1 : 0); v = -this.cerca(d - 1 - r, -al - 1, -al, ply + 1); if (v > al && r) v = -this.cerca(d - 1, -al - 1, -al, ply + 1); if (v > al && v < be) v = -this.cerca(d - 1, -be, -al, ply + 1); }
      this.disfa(); if (this.basta) return 0; if (v > best) { best = v; bm = m; } if (v > al) al = v;
      if (al >= be) { if (zitta) { const k = this.kil[ply] ||= [0, 0]; if (k[0] !== m) { k[1] = k[0]; k[0] = m; } const h = this.via(m); if ((this.hi[h] += d * d) > 5e6) for (let z = 0; z < 65536; z++) this.hi[z] >>= 3; } break; }
    }
    if (!n) return this.senzaMosse(sc, ply); let v = best; if (Math.abs(v) < MATTO - 700 || Math.abs(v) > MATTO - 400) { if (v > MATTO - 200) v += ply; else if (v < -MATTO + 200) v -= ply; tk[j] = this.h2; tm[j] = bm; td[j] = d; tv[j] = v; tf[j] = best >= be ? 1 : best <= a0 ? 2 : 0; } return best;
  }
  senzaMosse(sc, ply) { return -MATTO + ply; }
  linea(n = 6) { const L = []; for (let i = 0; i < n; i++) { const j = this.h1 & TT - 1; if (tk[j] !== this.h2 || !tm[j]) break; const m = tm[j]; if (!this.mosse().includes(m) || !this.fa(m)) break; L.push(m); if (this.rip(9)) break; } for (const _ of L) this.disfa(); return L; }
  // dalla migliore: [{ m, v, L }]; v dal lato di chi muove. ms tempo, prof profondità, tante = quante mosse valutare per intero, solo = elenco di mosse
  analizza({ ms = 500, prof = 30, tante = 1, solo } = {}) {
    this.prepara(ms); let R = (solo || this.mosse()).map(m => ({ m, v: 0, L: [m] })); if (!R.length) return R; tk.fill(0); let ok = null; this.prof = 0;
    for (let d = 1; d <= prof; d++) {
      const N = []; for (const x of R) { const pieno = N.length < tante, f = pieno ? -MATTO * 2 : N[tante - 1].v; if (!this.fa(x.m)) continue; let v = -this.cerca(d - 1, pieno ? -MATTO * 2 : -f - 1, pieno ? MATTO * 2 : -f, 1); if (!pieno && v > f && !this.basta) v = -this.cerca(d - 1, -MATTO * 2, -f, 1); const L = v > f && !this.basta ? this.linea() : null; this.disfa(); if (this.basta) break; N.push({ m: x.m, v, L: L ? [x.m, ...L] : x.L }); N.sort((a, b) => b.v - a.v); }
      if (this.basta) { if (ok && N.length && tante === 1 && N[0].m !== ok[0].m && N[0].v > ok[0].v) ok = [N[0], ...ok.filter(x => x.m !== N[0].m)]; break; }
      R = ok = N; this.prof = d; if (Math.abs(R[0].v) > MATTO - 200 && MATTO - Math.abs(R[0].v) <= d || R.length < 2 && d > 3) break;
    } return ok || R;
  }
}
// ---- matti: ci si arriva per forza in n mosse? Tutte le risposte sono guardate, senza stime.
// soloScacchi: chi attacca dà sempre scacco (la regola degli tsume); altrimenti anche mosse tranquille
export class Matto {
  constructor(M, soloScacchi, limite = 4e6) { this.M = M; this.sc = soloScacchi; this.n = 0; this.max = limite; this.T = new Map(); }
  // chi muove dà matto in n?
  da(n) {
    const M = this.M; if (this.n > this.max) return false; const k = n + ',' + M.h1 + ',' + M.h2, t = this.T.get(k); if (t !== undefined) return t; let r = false; const L = M.genera(false), P = [], Q = [];
    for (const m of L) { if (!M.fa(m)) continue; this.n++; const s = M.scacco(); M.disfa(); if (s) P.push(m); else if (!this.sc && (n > 1 || M.stalloVince)) Q.push(m); }
    for (const m of [...P, ...Q]) { M.fa(m); const v = this.subisce(n - 1); M.disfa(); if (v) { r = true; break; } } if (this.n <= this.max) this.T.set(k, r); return r;
  }
  // chi muove perde comunque entro altre n mosse di chi attacca?
  subisce(n) {
    const M = this.M; let c = 0; const L = M.genera(false); L.sort((a, b) => M.peso(b) - M.peso(a));
    for (const m of L) { if (!M.fa(m)) continue; c++; this.n++; const v = n > 0 && this.da(n); M.disfa(); if (!v) return false; } return c > 0 || M.scacco() || M.stalloVince === true;
  }
  // mosse che danno matto in n (tutte)
  chiavi(n) { const M = this.M, V = []; for (const m of M.mosse()) { M.fa(m); const s = M.scacco(), v = (s || !this.sc) && this.subisce(n - 1); M.disfa(); if (v) V.push(m); } return V; }
  minimo(max) { for (let n = 1; n <= max; n++) if (this.da(n)) return n; return 0; }
  // la difesa che resiste di più
  difesa(n) { const M = this.M; let best = null; for (const m of M.mosse()) { M.fa(m); let k = 1; while (k <= n && !this.da(k)) k++; const inutile = M.peso_ ? 0 : 0; M.disfa(); if (!best || k > best.k) best = { m, k: k + inutile }; } return best; }
}
// ---- come sceglie una persona: guarda fin dove arriva (prof), si accontenta di mosse vicine alla migliore (err, in centesimi di soldato),
// e certe risposte non le vede proprio (cieco = quanto spesso): quelle lontane, all'indietro o con un pezzo che salta. Così sbaglia come si sbaglia da persone.
export function scegli(M, o = {}, r = Math.random) {
  const { ms = 300, prof = 30, err = 0, cieco = 0, fuori } = o; let solo = M.mosse(); if (!solo.length) return 0; if (solo.length < 2) return solo[0]; if (fuori) { const L = solo.filter(m => !fuori(m)); if (L.length) solo = L; }
  // ogni risposta si vede o non si vede per tutto il turno: chi non ha notato un cannone non lo nota per nessuna mossa
  const visti = new Map(), nonVede = x => { if (!M.nascosta?.(x)) return false; const k = M.via(x); let v = visti.get(k); if (v === undefined) visti.set(k, v = r() < cieco); return v; };
  if (!cieco && !err) return M.analizza({ ms, prof, solo })[0].m;
  // le risposte non viste si tolgono alla prima risposta dell'altro, e solo lì
  let R; if (cieco) { solo = M.analizza({ ms: ms / 5, prof: 2, solo }).map(x => x.m); M.prepara(ms); R = []; let top = -MATTO * 2; for (const m of solo) { const giu = Math.max(-MATTO * 2, top - err * 3 - 2); if (!M.fa(m)) continue; let v = MATTO * 2, n = 0; const L = M.genera(false).sort((a, b) => M.peso(b) - M.peso(a)); if (prof < 2) { if (M.haMosse()) { n = 1; v = -M.valuta(); for (const x of M.genera(true)) { if (nonVede(x) || !M.fa(x)) continue; const q = M.quiete(-MATTO * 2, MATTO * 2, 2, 9); M.disfa(); if (M.basta) break; if (q < v) v = q; } } } else for (const x of L) { if (nonVede(x)) continue; if (!M.fa(x)) continue; n++; const q = M.cerca(prof - 2, giu, v, 2); M.disfa(); if (M.basta) break; if (q < v) v = q; if (v <= giu) break; } M.disfa(); if (M.basta && v > MATTO) break; if (!n) v = MATTO; if (v > top) top = v; R.push({ m, v }); if (M.basta) break; } R.sort((a, b) => b.v - a.v); if (!R.length) R = [{ m: solo[0], v: 0 }]; } else R = M.analizza({ ms, prof, solo, tante: 6 }).slice(0, 6);
  if (!err) return R[0].m; const V = R.filter(x => R[0].v - x.v < err * 3), P = V.map(x => Math.exp(-(R[0].v - x.v) / err)); let z = r() * P.reduce((a, b) => a + b, 0); for (let i = 0; i < V.length; i++) if ((z -= P[i]) <= 0) return V[i].m; return V[0].m;
}
