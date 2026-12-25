// Giochi di combinazioni con le carte francesi: scala 40, machiavelli, burraco.
import { Carte, bt, esc, kc, svgFr, SFN, griglia } from './carte.js';
export { bt, esc, griglia };
export const J = c => c % 54 > 51, sm = c => Math.floor(c % 54 / 13), vl = c => J(c) ? 0 : c % 54 % 13 + 1;
const NV = ['Jolly', 'Asso', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Fante', 'Donna', 'Re'];
export const nomeF = c => J(c) ? 'Jolly' : `${NV[vl(c)]} di ${SFN[sm(c)]}`, F = (c, o) => kc(svgFr(J(c) ? 0 : sm(c), vl(c)), nomeF(c), { k: 'f' + c, ...o });
export const mazzi = jolly => Array.from({ length: 108 }, (_, i) => i).filter(c => jolly || !J(c));
// combinazione valida? pin = i 2 fanno da matta, doppi = nei tris si può ripetere il seme. Al massimo una matta.
export function comb(ids, { pin, doppi } = {}) {
  if (ids.length < 3) return null; const jo = ids.filter(J); if (jo.length > 1) return null; const du = pin && !jo.length ? ids.filter(c => vl(c) === 2) : [], prove = jo.length ? [jo[0]] : [null, ...du];
  for (const w of prove) {
    const n = ids.filter(c => c !== w), v0 = vl(n[0]); if (n.length < 2) continue;
    if (n.every(c => vl(c) === v0) && !(pin && v0 === 2) && (doppi || (ids.length < 5 && new Set(n.map(sm)).size === n.length))) return { t: 'T', c: w === null ? n : [...n, w], v: v0, w, wv: v0 };
    if (!n.every(c => sm(c) === sm(n[0]))) continue; if (pin && n.filter(c => vl(c) === 1).length > 1) continue; const vs = n.map(vl); let due = [0]; if (vs.includes(1)) due = [0, 1];
    for (const alto of due) { const m = new Map(); let ok = true, giaA = false; for (const c of n) { let v = vl(c); if (v === 1) { v = alto && !giaA ? 14 : alto ? 1 : 1; giaA = true; } if (m.has(v)) { ok = false; break; } m.set(v, c); } if (!ok) continue; const k = [...m.keys()].sort((a, b) => a - b), lo = k[0], hi = k.at(-1), buchi = hi - lo + 1 - k.length; if (buchi > (w === null ? 0 : 1)) continue; let l = lo, h = hi, wv = 0; if (w !== null) { if (buchi) for (let x = lo; x <= hi; x++) { if (!m.has(x)) wv = x; } else if (hi < 14) h = wv = hi + 1; else if (lo > 1) l = wv = lo - 1; else continue; m.set(wv, w); } if (h - l + 1 < 3) continue; const c = []; for (let x = l; x <= h; x++) c.push(m.get(x)); return { t: 'S', c, lo: l, hi: h, s: sm(n[0]), w, wv }; }
  } return null;
}
// tutte le combinazioni possibili che contengono la prima carta della mano
export function con(c0, mano, O) {
  const out = [], matte = mano.filter(c => J(c) || (O.pin && vl(c) === 2)), agg = ids => { const r = comb(ids, O); if (r) out.push(ids); }, w = matte.find(m => m !== c0);
  if (J(c0)) return out; const v = vl(c0), st = mano.filter(c => c !== c0 && !J(c) && vl(c) === v), se = []; if (O.doppi) se.push(...st); else st.forEach(c => { if (sm(c) !== sm(c0) && !se.some(x => sm(x) === sm(c))) se.push(c); });
  if (!(O.pin && v === 2)) { if (se.length > 1) { agg([c0, ...se]); if (!O.doppi && se.length === 3) for (let i = 0; i < 3; i++) agg([c0, ...se.filter((_, j) => j !== i)]); } if (se.length && w !== undefined) { se.forEach(x => agg([c0, x, w])); if (se.length === 2) agg([c0, ...se, w]); } }
  const m = new Map(); mano.forEach(c => { if (!J(c) && sm(c) === sm(c0) && !m.has(vl(c))) m.set(vl(c), c); }); m.set(v, c0); if (m.has(1)) m.set(14, m.get(1));
  for (const p of v === 1 ? [1, 14] : [v]) for (let a = Math.max(1, p - 12); a <= p; a++) { let b = 0, ids = []; for (let x = a; x <= 14; x++) { if (m.has(x)) ids.push(m.get(x)); else if (!b && w !== undefined && x > a) { b = 1; ids.push(w); } else break; if (x >= p && ids.length > 2 && x > a && new Set(ids).size === ids.length) agg([...ids]); } if (w !== undefined && !m.has(a) && a < p && m.has(a + 1)) { ids = [w]; for (let x = a + 1; x <= 14 && m.has(x); x++) { ids.push(m.get(x)); if (x >= p && ids.length > 2 && new Set(ids).size === ids.length) agg([...ids]); } } }
  return out;
}
// miglior insieme di combinazioni in mano: valore(lista, carte rimaste) da rendere massimo, tenendo almeno «tieni» carte
export function migliore(mano, O, valore, tieni = 1, giri = 5000) { let b = null; const ord = [...mano].sort((x, y) => (J(x) || (O.pin && vl(x) === 2)) - (J(y) || (O.pin && vl(y) === 2))); const f = (l, fuori, comb_) => { if (giri-- < 0) return; if (!l.length) { if (fuori.length < tieni) return; const v = valore(comb_, fuori); if (!b || v > b[0]) b = [v, comb_]; return; } const [c, ...r] = l; for (const k of con(c, l, O)) f(r.filter(x => !k.includes(x)), fuori, [...comb_, k]); f(r, [...fuori, c], comb_); }; f(ord, [], []); return b; }
export class Rami extends Carte {
  static vol = .2;
  // primitive usate sia da chi gioca sia dagli avversari; rec le registra per il giocatore automatico
  toglie(g, ids) { const m = this.s.mani[g]; ids.forEach(c => m.splice(m.indexOf(c), 1)); }
  puoi(i, ids, g) { const t = this.tv(g)[i]; return t && comb([...t, ...ids], this.O); }
  cala(g, ids) { this.rec?.push(['cala', ids]); const k = comb(ids, this.O); this.toglie(g, ids); this.tv(g).push(k.c); this.s.nuove.push(...ids); return k; }
  attacca(g, i, ids) { const k = this.puoi(i, ids, g); if (!k) return false; this.rec?.push(['attacca', i, ids]); this.toglie(g, ids); this.tv(g)[i] = k.c; this.s.nuove.push(...ids); return true; }
  ordina(m) { const a = this.s.perVal; return [...m].sort((x, y) => J(x) - J(y) || (a ? vl(x) - vl(y) || sm(x) - sm(y) : sm(x) - sm(y) || vl(x) - vl(y))); }
  a_ordina() { this.s.perVal = !this.s.perVal; }
  a_c(v) { const s = this.s, c = +v; s.err = ''; if (s.sel.includes(c)) s.sel = s.sel.filter(x => x !== c); else s.sel.push(c); }
  a_annulla() { const s = this.s; if (!s.foto) return; const f = JSON.parse(s.foto); Object.assign(s, f, { foto: s.foto, sel: [], err: '' }); }
  no(t) { this.s.err = t; this.suono('no'); }
  gruppo(ids, i, o = {}) { return `<${o.a ? 'button' : 'div'} class="gruppo ${o.c || ''}"${o.a ? ` data-a="${o.a}" data-v="${i}"` : ''} id="gr${o.k ?? ''}${i}">${ids.map(c => F(c, { c: this.s.nuove.includes(c) ? 'pr' : '' })).join('')}${o.t ? `<i>${o.t}</i>` : ''}</${o.a ? 'button' : 'div'}>`; }
  manoF(m, ok, max = 8) { const n = Math.min(max, Math.max(7, Math.ceil(m.length / (m.length > 24 ? 4 : m.length > 16 ? 3 : 2)))); return griglia(Math.min(n, 9), 52, this.ordina(m).map(c => F(c, { a: 'c', v: c, c: this.s.sel.includes(c) ? 'on' : '', off: !ok })).join('')); }
  // per le prove: prepara la mossa come farebbe un avversario e la traduce in tocchi
  mossa() { const s = this.s; if (s.fase === 'conti') return ['poi']; if (!this.coda?.length) { const b = JSON.stringify(s), v = this.vola; this.rec = []; this.sordo = true; this.bot(0); const r = this.rec; this.rec = null; this.sordo = false; this.s = JSON.parse(b); this.vola = []; this.coda = [...this.s.sel.map(c => ['c', c]), ...r.flatMap(([k, x, y]) => k === 'cala' ? [...x.map(c => ['c', c]), ['cala']] : k === 'attacca' ? [...y.map(c => ['c', c]), ['gruppo', x]] : k === 'scarta' ? [['c', x], ['scarta']] : [[k]])]; } return this.coda.shift() || ['ordina']; }
  suono(n) { if (!this.sordo) super.suono(n); }
}
// quanto una carta è utile al resto della mano
export const legami = (c, m, O = {}) => J(c) || (O.pin && vl(c) === 2) ? 50 : m.reduce((a, x) => { if (x === c || J(x)) return a; const d = Math.min(Math.abs(vl(x) - vl(c)), vl(c) === 1 ? Math.abs(14 - vl(x)) : 99, vl(x) === 1 ? Math.abs(14 - vl(c)) : 99); return a + (vl(x) === vl(c) && (O.doppi || sm(x) !== sm(c)) ? 1.3 : 0) + (sm(x) === sm(c) ? (d === 1 ? 1.5 : d === 2 ? .8 : 0) : 0); }, 0);
