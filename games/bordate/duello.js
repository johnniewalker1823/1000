// Il duello dell’abbordaggio, senza disegno. Chi attacca mostra da dove arriva il colpo; si para scorrendo il dito da quella parte;
// una parata giusta scopre la guardia, e allora si tocca per colpire. Nessun dado: chi vince ha parato e colpito.
import { rng } from '../../js/util.js';
export const COLPI = ['su', 'giu', 'dietro'];
export class Duello {
  // o: { forza 0..1 (ciurma rimasta), capo, lv, seme, miei }
  constructor(o) {
    const r = this.r = rng(o.seme || 1), lv = o.lv; this.miei = o.miei || 3; this.suoi = o.capo ? 3 : o.forza > .5 ? 3 : 2; this.maxM = this.miei; this.maxS = this.suoi; this.capo = !!o.capo; this.finte = o.capo ? [.16, .28, .4][lv] : [0, .06, .16][lv];
    this.avviso = [1.15, .86, .66][lv] * (o.capo ? .92 : 1); this.varco = [1.05, .8, .62][lv]; this.st = 'guardia'; this.t = .85; this.tot = .85; this.n = 0; this.ev = []; this.chiuso = 0; this.fine = null; this.tempo = 0; this.colpo = null; this.fuori = 0;
  }
  e(t, o) { this.ev.push({ t, o }); }
  va(st, t) { this.st = st; this.t = this.tot = t; }
  passo(dt, i = {}) {
    if (this.fine) return; this.tempo += dt; this.t -= dt; this.chiuso = Math.max(0, this.chiuso - dt); const S = this.st, r = this.r;
    if (i.para && !this.chiuso) { this.chiuso = .42; if (S === 'avviso') { if (i.para === this.colpo) { this.e('parata', i.para); this.n++; this.chiuso = .1; this.va('scoperto', this.varco); return; } this.sbaglio('parata'); return; } this.e('aVuoto', i.para); }
    if (i.tocco && !this.chiuso) { if (S === 'scoperto') { this.suoi--; this.e('mio'); this.chiuso = .3; if (this.suoi <= 0) return this.chiudi(true); this.va('guardia', .55 + r() * .3); return; } this.chiuso = .55; if (S === 'avviso') { this.sbaglio('fretta'); return; } this.e('bloccato'); this.fuori++; if (S === 'guardia') { this.t = Math.min(this.t, .12); this.lampo = .82; } }
    if (this.t > 0) { if (S === 'avviso' && this.finta && this.t < this.tot * .52) { this.finta = false; this.colpo = r.pick(COLPI.filter(k => k !== this.colpo)); this.t = this.tot * .78; this.e('finta', this.colpo); } return; }
    if (S === 'guardia' || S === 'preso') { this.colpo = r.pick(COLPI); this.finta = r() < this.finte; this.va('avviso', this.avviso * Math.max(.72, 1 - this.n * .045) * (this.lampo || 1)); this.lampo = 0; this.e('avviso', this.colpo); }
    else if (S === 'avviso') this.sbaglio('tardi'); else if (S === 'scoperto') { this.e('richiuso'); this.va('guardia', .4); }
  }
  sbaglio(come) { this.miei--; this.e('suo', come); this.chiuso = .3; if (this.miei <= 0) return this.chiudi(false); this.va('preso', .8); }
  chiudi(v) { this.fine = v ? 'vinto' : 'perso'; this.e(this.fine); }
}
