import { Prese, bt, it, sem, val, nome } from '../../js/prese.js';
import { SEMI } from '../../js/carte.js';
const F = [0, 10, 1, 9, 2, 3, 4, 5, 6, 7, 8], V = [0, 11, 0, 10, 0, 0, 0, 0, 2, 3, 4];
export default class extends Prese {
  static musica = 'bossa:solare:96:1';
  constructor(api) { super(api); this.quanti = +api.opt.giocatori || 2; this.inMano = 3; this.briscole = true; this.avvia(); this.score = this.s.vin[0] * 100; }
  forza(c) { return F[val(c)]; } valore(c) { return V[val(c)]; } get meta() { return +this.api.opt.meta || 2; }
  nuova() { return this.dai({ n: this.quanti, nomi: this.nomi(this.quanti), vin: [0, 0], maz: this.r.int(0, this.quanti - 1), mano: 0 }); }
  conta() { const s = this.s; s.fase = 'conti'; if (s.pu[0] !== s.pu[1]) s.vin[s.pu[0] > s.pu[1] ? 0 : 1]++; this.score = s.vin[0] * 100 + s.pu[0]; }
  a_poi() { const s = this.s; if (Math.max(...s.vin) >= this.meta) { this.punteggio = s.vin[0] * 200 + s.pu[0]; return this.chiudi(s.vin[0], s.vin[1], this.meta, [['Ultima mano', `${s.pu[0]} a ${s.pu[1]}`]]); } this.dai(s); }
  html() {
    const s = this.s, cop = s.n === 4, noi = cop ? 'Voi due' : 'Tu', loro = cop ? 'Loro' : s.nomi[1], T = `<div class="testa"><b>${noi} ${s.vin[0]}</b><b style="color:var(--dim)">${loro} ${s.vin[1]}</b><span class="dim">vince chi arriva a ${this.meta}</span></div>`;
    if (s.fase === 'conti') return T + `<h2 style="margin-top:20vh">${s.pu[0] > 60 ? 'Mano vinta' : s.pu[0] === 60 ? 'Pari, 60 a 60' : 'Mano persa'}</h2><p style="font:800 84px/1 Display,sans-serif">${s.pu[0]} a ${s.pu[1]}</p><p class="dim">Servono almeno 61 punti su 120.</p><div class="giu">${bt(Math.max(...s.vin) >= this.meta ? 'Risultato' : 'Prossima mano', 'poi', '', { c: 'c y' })}</div>`;
    const post = s.nomi.slice(1).map((n, i) => ({ n, t: s.tu === i + 1 && s.fase === 'gioca', d: `${s.mani[i + 1].length} carte${cop && i === 1 ? ', con te' : ''}` }));
    return T + this.posti(post) + `<div class="tavola">${this.banco()}</div><div class="riga" style="align-items:center;flex-wrap:nowrap"><span style="width:52px;flex:none">${it(s.br, { c: s.d.length ? '' : 'no' })}</span><p style="flex:1;font-size:15px">Briscola: <b>${SEMI[s.sb]}</b>.<br>${s.d.length ? `Nel mazzo ${s.d.length} carte.` : 'Mazzo finito.'}${s.ulti ? `<br><span class="dim">Ultima presa: ${s.nomi[s.ulti.w]}, ${this.val_(s.ulti.c)} punti.</span>` : ''}</p></div>` + this.manoHtml();
  }
}
