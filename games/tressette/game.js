import { segue } from '../../js/tavolo.js';
import { Prese, bt, it, sem, val, nome } from '../../js/prese.js';
import { SEMI } from '../../js/carte.js';
// I punti si contano in terzi: asso 3, due, tre e figure 1; l'ultima presa vale 3.
const F = [0, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7], V = [0, 3, 1, 1, 0, 0, 0, 0, 1, 1, 1], T3 = n => `${Math.floor(n / 3)}${n % 3 ? ` e ${n % 3}/3` : ''}`;
export default class extends Prese {
  static musica = 'bossa:sognante:92:1';
  constructor(api) { super(api); this.quanti = +api.opt.giocatori || 4; this.inMano = 10; this.obbligo = true; this.ultimaPresa = 3; this.avvia(); this.score = this.s.pt[0] * 100; }
  forza(c) { return F[val(c)]; } valore(c) { return V[val(c)]; } get meta() { return +this.api.opt.meta || 11; }
  nuova() { return this.dai({ n: this.quanti, nomi: this.nomi(this.quanti), pt: [0, 0], maz: this.r.int(0, this.quanti - 1), mano: 0 }); }
  // accuse: napoletana (asso, due e tre dello stesso seme), tre o quattro assi, due o tre
  inizio(s) { s.acc = []; s.pacc = [0, 0]; s.mani.forEach((m, g) => { const d = (t, p) => { s.acc.push([g, t, p]); s.pacc[g % 2] += p; }; for (let q = 0; q < 4; q++) if ([1, 2, 3].every(v => m.includes(q * 10 + v))) d(`napoletana a ${SEMI[q]}`, 3); [[1, 'assi'], [2, 'due'], [3, 'tre']].forEach(([v, n]) => { const k = m.filter(c => val(c) === v); if (k.length > 2) d(k.length === 4 ? `quattro ${n}` : `tre ${n}, manca ${SEMI[[0, 1, 2, 3].find(q => !k.some(c => sem(c) === q))]}`, k.length); }); }); s.acv = s.acc.length > 0; s.chi = ''; }
  // busso: chi esce chiede al compagno la carta più alta di quel seme
  segnale(g) { const s = this.s; if (s.n < 4) return null; if (s.det === 'busso' && s.ban.length === 2 && g === (s.primo + 2) % 4) { const l = s.mani[g].filter(c => sem(c) === sem(s.ban[0])); if (l.length) return l.reduce((a, c) => F[val(c)] > F[val(a)] ? c : a); } return null; }
  butta(g, c) { const s = this.s; if (s.n === 4 && !s.ban.length) { const l = s.mani[g].filter(x => sem(x) === sem(c)); if (g) { s.det = l.length === 1 ? 'volo' : l.length > 2 && F[val(c)] < 8 && l.some(x => F[val(x)] > 7) ? 'busso' : null; } else s.det = s.dico || (l.length === 1 ? 'volo' : null); s.chi = g; s.dico = null; } super.butta(g, c); }
  a_busso() { const s = this.s; s.dico = s.dico ? null : 'busso'; }
  conta() { const s = this.s; s.fase = 'conti'; s.ris = s.pu.map(p => Math.floor(p / 3)); [0, 1].forEach(q => s.pt[q] += s.ris[q] + s.pacc[q]); this.score = s.pt[0] * 100; }
  a_poi() { const s = this.s, [a, b] = s.pt; if (Math.max(a, b) >= this.meta && a !== b) return this.chiudi(a, b, this.meta, [['Mani giocate', s.mano]]); this.dai(s); }
  a_ok() { this.s.acv = false; }
  ritardo() { return this.s.acv ? null : super.ritardo(); }
  html() {
    const s = this.s, cop = s.n === 4, noi = cop ? 'Voi due' : 'Tu', loro = cop ? 'Loro' : s.nomi[1], T = `<div class="testa"><b>${noi} ${s.pt[0]}</b><b style="color:var(--dim)">${loro} ${s.pt[1]}</b><span class="dim">a ${this.meta}</span></div>`;
    if (s.fase === 'conti') return T + `<h2>Conti della mano</h2><table class="conti"><tr><th></th><th>${noi}</th><th>${loro}</th></tr><tr><td>Punti nelle prese</td><td>${T3(s.pu[0])}</td><td>${T3(s.pu[1])}</td></tr><tr><td>Valgono</td><td>${s.ris[0]}</td><td>${s.ris[1]}</td></tr><tr><td>Accuse</td><td>${s.pacc[0]}</td><td>${s.pacc[1]}</td></tr></table><p class="dim">L’ultima presa vale un punto ed è già compresa. I terzi che avanzano si perdono.</p><div class="giu">${segue('poi', 7)}</div>`;
    const post = s.nomi.slice(1).map((n, i) => ({ n, t: s.tu === i + 1 && s.fase === 'gioca' && !s.acv, d: `${s.mani[i + 1].length} carte${cop && i === 1 ? ', con te' : ''}` })), D = { busso: '«Busso»: gioca la tua più alta', volo: '«Volo»: era l’ultima di questo seme' };
    return T + (s.acv ? this.tavolone(post, `<h3 style="text-align:center">Accuse</h3>${s.acc.map(([g, t, p]) => `<p><b>${s.nomi[g]}</b>: ${t} <b style="color:var(--yel)">+${p}</b></p>`).join('')}${bt('Si gioca', 'ok', '', { c: 'c y', s: 'min-width:150px;margin-top:8px' })}`, { anti: 1, h: 'clamp(330px,calc(var(--pieno,100dvh)*.5),430px)' }) : this.cerchio(post, cop && !s.tu && !s.ban.length && s.fase === 'gioca' && !s.acv ? bt(`Busso<small>${s.dico ? 'Adesso scegli la carta' : 'Chiedi al compagno la sua carta più alta'}</small>`, 'busso', '', { c: s.dico ? 'c y' : 'c', s: 'max-width:200px' }) : '')) + `${cop && !s.acv ? `<p style="min-height:22px;font-size:15px;text-align:center;margin:0">${s.det ? `${s.nomi[s.chi]}: ${D[s.det]}` : ''}</p>` : ''}${!cop && s.pes ? `<p class="dim" style="font-size:15px">Pescate: ${s.pes.map(([g, c]) => `${s.nomi[g]} ${nome(c).toLowerCase()}`).join(', ')}. Nel mazzo ${s.d.length}.</p>` : ''}${s.ulti ? `<p class="dim" style="font-size:15px">Ultima presa: ${s.nomi[s.ulti.w]}. Punti finora ${T3(s.pu[0])} a ${T3(s.pu[1])}.</p>` : ''}` + this.manoHtml();
  }
  mossa() { return this.s.acv ? ['ok'] : super.mossa(); }
}
