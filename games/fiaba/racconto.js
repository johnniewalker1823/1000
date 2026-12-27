// Quello che «La montagna di vetro» aggiunge a js/avventura.js, senza toccarlo: un narratore, due protagonisti, i passi falsi, i punti.
//   testi: una riga senza nome la racconta il narratore («_»); «r:» e «e:» sono Rolando ed Elena, chiunque si stia guidando
//   regia: morte:m_nome (si vede la vignetta e si torna un passo prima) · cambia:elena|rolando
//   G in più: punti [[quanto, fatto(s)]…] · prima(s, verbo, q, ogg) → esito o undefined · arrivo[scena](s) → esito · altro(s) i dati del secondo protagonista
import { Storia, gesto } from '../../js/avventura.js';

export const ALIAS = { r: 'rolando', e: 'elena', e4: 'elena', marea: 'sirena1', risacca: 'sirena2', perla: 'sirena3' };
export function leggi(testi) {
  const B = new Map(); let b, p;
  for (const t of testi) for (const r of t.split('\n')) {
    const s = r.trim(); if (!s) continue;
    if (s.startsWith('## ')) { const id = s.slice(3).trim(); if (B.has(id)) throw new Error('brano doppio: ' + id); b = { id, parti: [p = { l: [] }] }; B.set(id, b); continue; }
    if (s === '--') { b.parti.push(p = { l: [] }); continue; }
    if (s[0] === '>') { p.muta = s[1] === '*'; p.voce = s.slice(p.muta ? 2 : 1).trim(); if (!p.muta) p.l.push(['l', 'milo', p.voce]); continue; }
    if (s[0] === '[') { for (const m of s.matchAll(/\[([^\]]+)\]/g)) p.l.push(...gesto(m[1])); continue; }
    const m = /^([a-z0-9]+)(?:\(([a-z]+)\))?:\s*(.+)$/.exec(s); p.l.push(m ? ['l', ALIAS[m[1]] || m[1], m[3], ...(m[2] ? [m[2]] : [])] : ['l', '_', s]);
  } return B;
}
// «oggetto|oggetto(espr): risposta / replica / …»: si alternano la persona e chi si guida; «_» davanti = racconta il narratore
export function leggiReazioni(t) {
  const R = {}; let c; for (const r of t.split('\n')) { const s = r.trim(); if (!s) continue; if (s.startsWith('## ')) { c = R[s.slice(3)] = {}; continue; } const m = /^([a-z0-9_|]+)(?:\(([a-z]+)\))?:\s*(.*)$/.exec(s); if (!m) throw new Error('reazione: ' + s); let turno = 1; for (const o of m[1].split('|')) { turno = 1; c[o] ??= m[3].split(' / ').map((x, i) => { x = x.trim(); if (x[0] === '_') { turno = 1; return ['_', x.slice(1)]; } const w = turno ? null : 'milo'; turno = !turno; return [w, x, ...(i || !m[2] ? [] : [m[2]])]; }); } } return R;
}
const copia = x => JSON.parse(JSON.stringify(x));
export class Fiaba extends Storia {
  constructor(G, s) { super(G, s); this.s.eroe ??= 'rolando'; this.s.morti ??= {}; }
  get eroe() { return this.s.eroe || 'rolando'; }
  // ---- un passo indietro: prima di ogni mossa si tiene una copia della pagina
  segna() { const { prima, ora, fase, id, morti, h, ...s } = this.s; this.s.prima = JSON.stringify(s); }
  muori(id) { const { morti, h, prima } = this.s, s = JSON.parse(prima); this.s = { ...s, morti: { ...morti, [id]: (morti[id] || 0) + 1 }, h, coda: [] }; return ['morte', id]; }
  // ---- due protagonisti: di ognuno restano luogo, tasche e posto; quello che si è capito è di tutti e due
  scambia(chi) { const s = this.s; if (s.eroe === chi) return false; const a = s.altro, io = { scena: s.scena, da: s.da, inv: s.inv, mx: s.mx, my: s.my, ms: s.ms }; s.altro = io; Object.assign(s, copia(a)); s.eroe = chi; s.visti[s.scena] = 1; return true; }
  get puo() { return this.s.atto === 3 && !!this.s.altro && !this.s.menu && !this.s.coda.length; }
  // ---- punti
  punti_() { let n = 0; for (const [k, f] of this.G.punti) if (typeof f === 'string' ? this.h(f) : f(this)) n += k; return n; }
  fai(verbo, id, ogg) {
    if (this.s.coda.length || this.s.menu) return false; if (verbo === 'cambia') { if (!this.puo) return false; this.s.coda.push(['cambia', this.eroe === 'elena' ? 'rolando' : 'elena']); return true; }
    this.segna(); const q = id && verbo !== 'unisci' && verbo !== 'mappa' && this.punti().find(x => x.id === id); const r = this.G.prima?.(this, verbo, q, ogg, id); if (r !== undefined && r !== false && this.esito(r)) return true;
    if (verbo === 'con' && q?.p && this.ha(ogg)) { if (this.esito(this.G.con[ogg + '>' + q.p])) return true; const R = this.G.reazioni[q.p]?.[ogg]; if (!R) this.s.coda.push(['manca', ogg + '>' + q.p]); else this.s.coda.push(...R.map(([c, t, e]) => ['l', c || q.p, t, ...(e ? [e] : [])])); return true; }
    return super.fai(verbo, id, ogg);
  }
  scegli(b) { if (this.s.menu && !this.s.coda.length) this.segna(); return super.scegli(b); }
  // come il passo del motore, con in più morte e cambia; chi parla ed è chi si guida diventa «milo», il segnaposto del motore
  passo() {
    const s = this.s, O = this.G.nomi.OGGETTI; while (s.coda.length) {
      const x = s.coda[0], [a, v] = x, via = () => s.coda.shift();
      if (a === 'b') { via(); s.bb = v; const B = this.G.B.get(v); if (!B) throw new Error('manca il brano ' + v); const n = s.v[v] = (s.v[v] || 0) + 1; s.coda.unshift(...B.parti[Math.min(n, B.parti.length) - 1].l.map(y => [...y])); }
      else if (a === 'l') { via(); return x[1] === this.eroe ? ['l', 'milo', ...x.slice(2)] : x; }
      else if (a === 'morte') return this.muori(v);
      else if (a === 'cambia') { via(); if (this.scambia(v)) return ['vai', s.scena]; }
      else if (a === '+' && O[v] && this.ha(v)) via();
      else if (a === '-' || a === '+' && !O[v]) { via(); if (a === '+') s.f[v] = 1; else if (O[v]) s.inv = s.inv.filter(o => o !== v); else delete s.f[v]; }
      else if (a === '!') { via(); const nuovo = !s.f[v]; s.f[v] = 1; if (nuovo && this.G.nomi.APPUNTI[v]) return ['appunto', v]; }
      else if (a === 'menu') { via(); s.menu = v; }
      else if (a === 'manca' || a === 'poi') { const resto = s.coda.splice(1); super.passo(); s.coda.push(...resto); }
      else return super.passo();
    } return null;
  }
  arriva(v) { const s = this.s, r = this.G.arrivo?.[v]; if (r && !s.coda.some(x => x[0] !== 'menu' && x[0] !== 'poi')) { s.da = s.scena; s.scena = v; s.visti[v] = 1; const e = r(this); if (e) { this.esito(e); return; } s.scena = s.da; } super.arriva(v); }
}
