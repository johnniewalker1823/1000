// Sfide di precisione: un posto fisso, un'arma, vento fermo, pochi colpi. Abbattere tutti i fantocci di paglia senza toccare i compagni. Trovate e risolte da un risolutore che usa la stessa fisica del gioco: sol = i tiri che bastano.
import { Partita } from './regole.js'; import { genera, W } from './luoghi.js'; import { ARMI, ELENCO } from './armi.js'; import { PRONTE } from './pronte.js';
export const SFIDE = PRONTE;
export class Sfida extends Partita {
  // d: { z, s, arma, v, io: [x, y], b: [[x, y]…], am: [[x, y]…], pol: [[x, y]…], colpi, sol }
  constructor(d, squadre, base) {
    const w = base || genera(d.s, d.z, 4, 0, 1); w.O = []; w.P = []; w.vento = d.v; const uomo = (id, sq, i, [x, y], o = {}) => { w.P.push({ id, sq, i, n: '', x, y, vx: 0, vy: 0, hp: 100, d: 1, st: 'fermo', e: .6, f: .6, ...o }); }; uomo(0, 0, 0, d.io, { n: squadre[0].uomini[0], d: d.io[0] < W / 2 ? 1 : -1 }); (d.am || []).forEach((q, i) => uomo(1 + i, 0, 1 + i, q, { n: squadre[0].uomini[1 + i], amico: 1, d: q[0] < d.io[0] ? 1 : -1 })); d.b.forEach((q, i) => uomo(10 + i, 1, i, q, { hp: 8, paglia: 1, d: q[0] < d.io[0] ? 1 : -1 })); for (const [x, y] of d.pol || []) w.metti('polvere', x, y - 5.6);
    super({ seme: d.s, zona: d.z, mondo: w, squadre, sfida: 1, fisso: 1, ventoFisso: 1, casse: 0, scorte: [Object.fromEntries(ELENCO.map(k => [k, k === d.arma ? d.colpi : 0])), {}], fermo: 1 }); this.def = d; this.usati = 0; this.toc = 0; this.nuovoTurno();
  }
  nuovoTurno() { if (this.def === undefined) return; if (this.controlla()) return; this.n++; this.toc = 0; this.att = this.w.P[0]; this.arma[0] = this.def.arma; this.fase = 'inizio'; this.t = 0; this.tiri = 0; this.resto = 0; this.dir = 0; this.su = 0; this.fatto = false; this.di('turno', { id: 0 }); this.prima = new Map(this.w.P.map(p => [p.id, p.hp])); }
  chiudi(k, r) { this.usati++; return super.chiudi(k, r); }
  controlla() { const P = this.w.P, b = P.filter(p => p.paglia && !p.via && p.hp > 0).length, male = P.find(p => !p.paglia && (p.hp < 100 || p.via)); if (!male && b && this.usati < this.def.colpi) return false; this.fase = 'fine'; this.vince = !male && !b ? 0 : 1; this.male = male; this.di('fine', { vince: this.vince }); return true; }
}
// un tiro intero, fino a quando tutto è fermo: serve al risolutore e alle prove
export function tira(S, t) { let n = 0; while (S.fase === 'inizio' && n++ < 200) S.passo(); if (S.fase !== 'mossa') return; S.fuoco(t.e, t.f ?? 1, { d: t.d, miccia: t.mi, x: t.x }); if (S.fase === 'mossa') { for (let i = 0; i < 40; i++) S.passo(); S.fuoco(t.e2 ?? t.e, 1, { d: t.d }); } n = 0; while (S.fase !== 'mossa' && S.fase !== 'fine' && n++ < 4000) S.passo(); }
export const stelle = (S) => S.vince !== 0 ? 0 : S.usati <= S.def.sol.length ? 3 : S.usati <= S.def.sol.length + 1 ? 2 : 1;
export const comeTiro = s => ({ e: s.g * Math.PI / 180, f: s.f / 100, d: s.d, mi: s.mi || 3, x: s.x });
