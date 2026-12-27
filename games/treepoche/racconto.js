// Quello che «Il mago di Pietralta» aggiunge a js/avventura.js, senza toccarlo: tre protagonisti in tre epoche, ognuno con luogo e tasche sue, e il camino che manda le cose dall'uno all'altro.
//   testi: chi parla ha sempre il suo nome; una riga senza nome la dice chi si sta guidando
//   regia: passa:eroe (la cosa messa nel camino finisce in tasca a eroe) · cambia:eroe
//   G in più: prima(s, verbo, q, ogg, id) → esito o undefined · fissa(s): chi non può muoversi da dov'è
import { Storia, gesto } from '../../js/avventura.js';

export const EROI = ['bice', 'tommaso', 'nives'], CODA = { bice: '_m', tommaso: '_o', nives: '_f' };
export function leggi(testi) {
  const B = new Map(); let b, p;
  for (const t of testi) for (const r of t.replaceAll("'", '’').split('\n')) {
    const s = r.trim(); if (!s) continue;
    if (s.startsWith('## ')) { const id = s.slice(3).trim(); if (B.has(id)) throw new Error('brano doppio: ' + id); b = { id, parti: [p = { l: [] }] }; B.set(id, b); continue; }
    if (s === '--') { b.parti.push(p = { l: [] }); continue; }
    if (s[0] === '>') { p.muta = s[1] === '*'; p.voce = s.slice(p.muta ? 2 : 1).trim(); if (!p.muta) p.l.push(['l', 'milo', p.voce]); continue; }
    if (s[0] === '[') { for (const m of s.matchAll(/\[([^\]]+)\]/g)) p.l.push(...gesto(m[1])); continue; }
    const m = /^([a-z0-9]+)(?:\(([a-z]+)\))?:\s*(.+)$/.exec(s); p.l.push(m ? ['l', m[1], m[3], ...(m[2] ? [m[2]] : [])] : ['l', 'milo', s]);
  } return B;
}
// «oggetto|oggetto(espr): risposta / replica / …»: si alternano la persona e chi si guida
export function leggiReazioni(t) {
  const R = {}; let c; for (const r of t.replaceAll("'", '’').split('\n')) { const s = r.trim(); if (!s) continue; if (s.startsWith('## ')) { c = R[s.slice(3)] = {}; continue; } const m = /^([a-z0-9_|]+)(?:\(([a-z]+)\))?:\s*(.*)$/.exec(s); if (!m) throw new Error('reazione: ' + s); for (const o of m[1].split('|')) c[o] = m[3].split(' / ').map((x, i) => [i % 2 ? 'milo' : null, x.trim(), ...(i || !m[2] ? [] : [m[2]])]); } return R;
}
const copia = x => JSON.parse(JSON.stringify(x));
export class Treepoche extends Storia {
  constructor(G, s) { super(G, s); const S = this.s; S.eroe ??= 'bice'; if (!S.altri) { S.altri = copia(G.inizio.altri); for (const a of Object.values(S.altri)) S.visti[a.scena] = 1; } }
  get eroe() { return this.s.eroe || 'bice'; }
  // ---- le tasche: di chi si guida stanno in s.inv, le altre in s.altri
  tasche(e) { return e === this.eroe ? this.s.inv : this.s.altri[e].inv; }
  chiHa(o) { return EROI.find(e => this.tasche(e).includes(o)); }
  dove(e) { return e === this.eroe ? this.s.scena : this.s.altri[e].scena; }
  scambia(chi) { const s = this.s; if (s.eroe === chi || !s.altri[chi]) return false; s.altri[s.eroe] = { scena: s.scena, da: s.da, inv: s.inv, mx: s.mx, my: s.my, ms: s.ms }; const a = s.altri[chi]; delete s.altri[chi]; delete s.mx; delete s.my; delete s.ms; Object.assign(s, copia(a)); s.eroe = chi; s.visti[s.scena] = 1; return true; }
  get puo() { return !this.s.menu && !this.s.coda.length && !this.s.finito; }
  varia(k, pool) { super.varia(k, this.G.B.has(pool + '.' + this.eroe) ? pool + '.' + this.eroe : pool); }
  fai(verbo, id, ogg) {
    if (this.s.coda.length || this.s.menu) return false; if (verbo === 'cambia') { if (!this.puo || id === this.eroe || !EROI.includes(id)) return false; this.s.coda.push(['cambia', id]); return true; }
    const G = this.G, q = id && verbo !== 'unisci' && verbo !== 'mappa' && this.punti().find(x => x.id === id), r = G.prima?.(this, verbo, q, ogg, id); if (r !== undefined && r !== false && this.esito(r)) return true;
    if (verbo === 'inv') { const k = `i.${ogg}.${this.eroe}`; this.metti(G.B.has(k) ? k : 'i.' + ogg); return true; }
    if (verbo === 'con' && q?.p && this.ha(ogg)) { if (this.esito(G.con[ogg + '>' + q.p])) return true; const T = G.reazioni[q.p] || {}; let R = T[ogg]; if (!R) { const n = this.s.v['~' + q.p] = (this.s.v['~' + q.p] || 0) + 1; R = T['resto' + ((n - 1) % 3 + 1)]; } if (!R) this.s.coda.push(['manca', ogg + '>' + q.p]); else this.s.coda.push(...R.map(([c, t, e]) => ['l', c || q.p, t, ...(e ? [e] : [])])); return true; }
    return super.fai(verbo, id, ogg);
  }
  // come il passo del motore; chi parla ed è chi si guida diventa «milo», il segnaposto del motore
  passo() {
    const s = this.s, O = this.G.nomi.OGGETTI; while (s.coda.length) {
      const x = s.coda[0], [a, v] = x, via = () => s.coda.shift();
      if (a === 'l') { via(); return x[1] === this.eroe ? ['l', 'milo', ...x.slice(2)] : x; }
      if (a === 'cambia') { via(); if (this.scambia(v)) return ['vai', s.scena]; continue; }
      if (a === 'passa') { via(); const o = s.dono; delete s.dono; if (o && this.ha(o)) { s.inv = s.inv.filter(y => y !== o); this.tasche(v).push(o); } continue; }
      if (a === '+' && O[v] && this.ha(v)) { via(); continue; }
      // una cosa che si consuma sparisce da qualunque tasca
      if (a === '-' && O[v]) { via(); const e = this.chiHa(v); if (e === this.eroe) s.inv = s.inv.filter(y => y !== v); else if (e) s.altri[e].inv = s.altri[e].inv.filter(y => y !== v); continue; }
      if (a === 'b') { via(); s.coda.unshift(...this.unBrano(v)); continue; }
      if (a === 'menu') { via(); s.menu = v; continue; }
      if (a === '-') { via(); delete s.f[v]; continue; }
      if (a === '+' && !O[v]) { via(); s.f[v] = 1; continue; }
      if (a === '!') { via(); const nuovo = !s.f[v]; s.f[v] = 1; if (nuovo && this.G.nomi.APPUNTI[v]) return ['appunto', v]; continue; }
      if (a === 'manca') { via(); (this.mancano ??= new Set()).add(v); continue; }
      if (a === 'poi') { via(); const o = this.G.menu[v].voci.find(y => (y.n || y.b) === x[2]), r = this.val(o.poi); if (r === undefined) s.coda.push(['menu', v]); else this.esito(typeof r === 'object' && r !== null ? { menu: null, ...r } : { menu: r }); continue; }
      return super.passo();
    } if (!s.menu && !s.finito) { const r = this.G.poi?.(this); if (r) { this.esito(r); return this.passo(); } } return null;
  }
  unBrano(v) { const s = this.s; s.bb = v; const B = this.G.B.get(v); if (!B) throw new Error('manca il brano ' + v); const n = s.v[v] = (s.v[v] || 0) + 1; return B.parti[Math.min(n, B.parti.length) - 1].l.map(y => [...y]); }
}
