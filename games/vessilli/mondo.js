// Le regole di Vessilli, senza disegno: caselle, truppe, adunate, marce, conquiste, vista. Gira anche in node.
import { crea } from './mappe.js';
export const PRATO = 0, MONTE = 1, ACQUA = 2, PALUDE = 3, BORGO = 4, ROCCA = 5, TORRE = 6;
export const ADUNATA = 50, OCCHIO = 4; // passi fra un'adunata e l'altra · quanto lontano si vede da una torre
const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export class Mondo {
  // o: { modo, lv, mappa, seme, chi: [indici dei personaggi, -1 = chi gioca], sq: [squadra di ognuno] } oppure o.carta = mappa già pronta
  constructor(o) {
    this.o = { modo: o.modo, lv: o.lv, mappa: o.mappa, seme: o.seme }; this.modo = o.modo; this.lv = o.lv; const C = o.carta || crea(o.mappa, o.seme, o.chi.length); this.w = C.w; this.h = C.h; this.n = C.w * C.h; this.ter = Uint8Array.from(C.ter); this.tr = Int32Array.from(C.tr); this.chi = new Int8Array(this.n).fill(-1); this.t = 0; this.ev = []; this.fine = null;
    this.P = o.chi.map((k, id) => ({ id, k, sq: o.sq[id], rocca: C.rocche[id], vivo: true, coda: [], presi: 1, rocche: 0, via: 0 })); for (const p of this.P) { this.ter[p.rocca] = ROCCA; this.chi[p.rocca] = p.id; if (!this.tr[p.rocca]) this.tr[p.rocca] = 1; }
    for (const [i, id] of C.dati || []) this.chi[i] = id; this.vicini(); this.guarda(); this.vista.forEach((v, s) => this.nota(s, v));
  }
  vicini() { const { w, h } = this; this.vic = Array.from({ length: this.n }, (_, i) => DIR.filter(([a, b]) => { const x = i % w + a, y = (i / w | 0) + b; return x >= 0 && y >= 0 && x < w && y < h; }).map(([a, b]) => i + a + b * w)); this.conosce ||= [0, 1, 2, 3].map(() => new Uint8Array(this.n)); }
  passa(i) { return this.ter[i] !== MONTE && this.ter[i] !== ACQUA; }
  accanto(a, b) { return this.vic[a].includes(b); }
  amici(a, b) { return a === b || a >= 0 && b >= 0 && this.P[a].sq === this.P[b].sq; }
  get io() { return this.P[0]; }
  // chi vede che cosa: ogni squadra la sua. conosce = visto almeno una volta
  guarda() {
    const { w, h, n } = this; this.vista ||= [0, 1, 2, 3].map(() => new Uint8Array(n)); this.vista.forEach(v => v.fill(0));
    for (let i = 0; i < n; i++) { const c = this.chi[i]; if (c < 0) continue; const v = this.vista[this.P[c].sq], r = this.ter[i] === TORRE ? OCCHIO : 1, x = i % w, y = i / w | 0; for (let b = Math.max(0, y - r); b <= Math.min(h - 1, y + r); b++) for (let a = Math.max(0, x - r); a <= Math.min(w - 1, x + r); a++) v[a + b * w] = 1; }
  }
  nota(s, v) { const c = this.conosce[s]; for (let i = 0; i < this.n; i++) if (v[i]) c[i] = 1; }
  conta(id) { let terra = 0, truppe = 0, borghi = 0; for (let i = 0; i < this.n; i++) if (this.chi[i] === id) { terra++; truppe += this.tr[i]; if (this.ter[i] === BORGO) borghi++; } return { terra, truppe, borghi }; }
  valida(p, m) { return this.chi[m.da] === p.id && this.tr[m.da] > 1 && this.passa(m.a); }
  // la prossima marcia in coda che si può fare; se una colonna è stata fermata, il resto del suo percorso cade con lei
  prossima(p) { while (p.coda.length) { const m = p.coda.shift(); if (this.valida(p, m)) return m; const g = m.g; while (p.coda.length && p.coda[0].g === g) p.coda.shift(); } return null; }
  passo() {
    if (this.fine) return; this.t++; const M = []; for (const p of this.P) if (p.vivo) { const m = this.prossima(p); if (m) M.push([p, m]); }
    // tutti insieme: prima chi si sposta in casa, poi chi attacca, per ultimo chi entra in una rocca; a parità ci si alterna
    const peso = ([p, m]) => (this.ter[m.a] === ROCCA && !this.amici(this.chi[m.a], p.id) ? 2 : this.chi[m.a] === p.id ? 0 : 1) * 10 + (this.t % 2 ? p.id : 9 - p.id); M.sort((a, b) => peso(a) - peso(b)); for (const [p, m] of M) if (p.vivo && this.valida(p, m)) this.marcia(p, m);
    if (this.t % 2 === 0) for (let i = 0; i < this.n; i++) { const c = this.chi[i]; if (c < 0 || this.P[c].fermo) continue; if (this.ter[i] === ROCCA || this.ter[i] === BORGO) this.tr[i]++; else if (this.ter[i] === PALUDE && --this.tr[i] <= 0) { this.tr[i] = 0; this.chi[i] = -1; this.ev.push({ t: 'affonda', i, p: c }); } }
    if (this.t % ADUNATA === 0) { for (let i = 0; i < this.n; i++) if (this.chi[i] >= 0 && !this.P[this.chi[i]].fermo) this.tr[i]++; this.ev.push({ t: 'adunata' }); }
    this.guarda(); this.vista.forEach((v, s) => this.nota(s, v)); this.giudica();
  }
  marcia(p, m) {
    const { chi, tr, ter } = this, q = m.meta ? tr[m.da] >> 1 : tr[m.da] - 1, d = chi[m.a]; tr[m.da] -= q; p.via = this.t; const e = { t: 'marcia', p: p.id, da: m.da, a: m.a, n: q, era: d, c: tr[m.a] }; this.ev.push(e);
    if (this.amici(d, p.id)) { tr[m.a] += q; if (d !== p.id && ter[m.a] !== ROCCA) chi[m.a] = p.id; e.ok = 1; return; }
    if (q <= tr[m.a]) { tr[m.a] -= q; return; } // chi difende tiene la casella anche a parità
    tr[m.a] = q - tr[m.a]; chi[m.a] = p.id; p.presi++; e.ok = 1; e.preso = 1; if (ter[m.a] === ROCCA && d >= 0) this.cade(this.P[d], p, m.a);
  }
  // la rocca cade: tutto il regno passa a chi l'ha presa, con metà delle truppe; la rocca diventa un borgo
  cade(v, p, i) { v.vivo = false; v.coda = []; v.fuori = this.t; v.da = p.id; p.rocche++; this.ter[i] = BORGO; const L = []; for (let j = 0; j < this.n; j++) if (this.chi[j] === v.id) { this.chi[j] = p.id; this.tr[j] = Math.ceil(this.tr[j] / 2); L.push(j); } this.ev.push({ t: 'cade', v: v.id, p: p.id, i, L }); }
  giudica() { const S = new Set(this.P.filter(p => p.vivo).map(p => p.sq)); if (!this.io.vivo) this.fine = { vinta: false, posto: S.size + (S.has(this.io.sq) ? 0 : 1) }; else if (S.size < 2 && this.P.length > 1) this.fine = { vinta: true, posto: 1 }; }
  // la strada più corta per chi muove, con quello che la sua squadra conosce. Prima si passa dai prati, un borgo chiuso solo se è la meta
  strada(sq, da, a, max = 60) {
    if (da === a) return []; const K = this.conosce[sq], ost = i => K[i] ? !this.passa(i) || (this.ter[i] === BORGO || this.ter[i] === TORRE) && this.chi[i] < 0 : this.sagoma(i), D = new Map([[da, -1]]); let Q = [da]; for (let l = 0; Q.length && l < max; l++) { const N = []; for (const i of Q) for (const j of this.vic[i]) { if (D.has(j) || j !== a && ost(j) || j === a && K[j] && !this.passa(j)) continue; D.set(j, i); if (j === a) { const R = [a]; let k = i; while (k !== da) { R.push(k); k = D.get(k); } return R.reverse(); } N.push(j); } Q = N; } return null;
  }
  // nella nebbia si intravede solo che lì c'è qualcosa: monte, acqua, borgo e torre hanno la stessa sagoma
  sagoma(i) { const t = this.ter[i]; return t === MONTE || t === ACQUA || t === BORGO || t === TORRE; }
  salva() { const { o, w, h, t } = this, L = x => Array.from(x); return { o, w, h, t, ter: L(this.ter), tr: L(this.tr), chi: L(this.chi), con: this.conosce.map(c => L(c).join('')), P: this.P.map(p => ({ ...p })) }; }
  static riprendi(s) { const M = Object.create(Mondo.prototype); Object.assign(M, { o: s.o, modo: s.o.modo, lv: s.o.lv, w: s.w, h: s.h, n: s.w * s.h, t: s.t, ter: Uint8Array.from(s.ter), tr: Int32Array.from(s.tr), chi: Int8Array.from(s.chi), P: s.P.map(p => ({ ...p, coda: p.coda || [] })), conosce: s.con.map(c => Uint8Array.from(c, Number)), ev: [], fine: null }); if (M.ter.length !== M.n) throw 0; M.vicini(); M.guarda(); return M; }
}
