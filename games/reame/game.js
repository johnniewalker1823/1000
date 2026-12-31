// Il reame: un mazzo che si costruisce comprando carte dalle pile. Il motore in motore.js, che cosa fa ogni carta in carte.js, chi gioca col telefono in mente.js, nomi e testi originali scaricati in vere.js.
import { Tavolo, bt, esc, segue } from '../../js/tavolo.js';
import { passoLento, vola } from '../../js/moti.js';
import { trascina } from '../../js/trascina.js';
import { quadro, segno, eff } from '../../js/carta.js';
import { faccia, coloreDi } from '../../js/seduti.js';
import { C, SERIE } from './carte.js';
import { FISSE, nuovo, tip, Tavolata } from './motore.js';
import { BASE, decide, Ricerca } from './mente.js';
import * as V from './vere.js';
import { CSS } from './stile.js';
const NOMI = ['Rosa', 'Bruno', 'Elsa', 'Dino', 'Carla', 'Nando', 'Ines', 'Tullio', 'Marta', 'Gino'], n1 = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const COL = k => { const t = C[k].t; return t.includes('M') ? '#5b3a78' : t.includes('X') ? '#a3352a' : t.includes('R') ? '#2467a3' : t.includes('T') ? '#94690f' : t.includes('D') ? '#b0571a' : t.includes('V') ? '#2c7044' : '#54606b'; };
const LUO = { T: ['raggi', '#5a4320', '#e0b050', '#ffd36a'], V: ['colli', '#2c5a55', '#c9d78a', '#bfe09a'], M: ['grotta', '#2f2140', '#7a5a9a', '#d5b8f0'], X: ['grotta', '#4a2428', '#d8604c', '#f3b39d'], A: ['citta', '#2f4a6b', '#e0a878', '#f0dcae'] }, SF = ['citta', 'sala', 'stanza', 'bosco', 'acqua', 'colli'], MET = { rame: '#d98a55', argento: '#d5dde0', oro: '#ffcf4a' };
const seme = k => [...k].reduce((a, c) => a * 31 + c.charCodeAt(0) & 65535, 7);
const arte = k => { const t = C[k].t, g = t.includes('M') ? 'M' : t.includes('X') ? 'X' : t[0] === 'A' ? 'A' : t.includes('T') ? 'T' : 'V', [l, a, b, c] = LUO[g], n = seme(k); return quadro(C[k].fi, { luogo: g === 'A' ? SF[n % 6] : l, a, b, c: MET[k] || c, l: 116, w: 210 }); };
const RO = '#c0392b', GI = '#9a6500', BL = '#1f6a9c', VI = '#6b40b0', VE = '#23673f', cifre = k => { const d = C[k], e = d.e || [], o = []; if (d.m) o.push(['e_monete', d.m, GI]); if (e[0]) o.push(['e_pesca', '+' + e[0], VI]); if (e[1]) o.push(['e_azione', '+' + e[1], BL]); if (e[2]) o.push(['e_monete', '+' + e[2], GI]); if (e[3]) o.push(['e_borsa', '+' + e[3], RO]); if (typeof d.pv === 'number') o.push(['e_punti', d.pv, VE]); if (typeof d.pv === 'function') o.push(['e_punti', '★', VE]); return o; };
const TIPI = { A: 'azione', X: 'attacco', T: 'tesoro', V: 'vittoria', R: 'reazione', D: 'durata', M: 'maledizione' };
const cose = k => [...C[k].t].map(t => TIPI[t]).join(', ');
// che cosa si chiede: [istruzione, verbo del tasto, tasto per dire di no]
const PER = {
  scarta: ['Scegli che cosa scartare.', 'Scarta'], elimina: ['Scegli che cosa eliminare: esce per sempre dal tuo mazzo.', 'Elimina', 'Niente'], cresci: ['Scegli la carta da eliminare per averne una migliore.', 'Elimina', 'Niente'], cambia: ['Scegli le carte da scartare: ne peschi altrettante.', 'Scarta', 'Niente'], 'scarta?': ['Quali scarti? Le altre tornano in cima al mazzo.', 'Scarta', 'Niente'], scarta2: ['Puoi scartarne due, per 2 monete.', 'Scarta', 'Niente'], scartapersoldi: ['Scarta quante carte vuoi: 1 moneta l’una.', 'Scarta', 'Niente'],
  incima: ['Puoi rimettere in cima al mazzo una di queste carte.', 'In cima', 'Niente'], incima_: ['Scegli la carta da rimettere nel mazzo.', 'Rimetti'], doppia: ['Scegli l’azione da giocare due volte.', 'Gioca due volte', 'Niente'], reagisci: ['Un attacco: puoi mostrare una reazione.', 'Mostra', 'Subisci'], togliglielo: ['Scegli il tesoro da eliminare a', 'Elimina'], tieni: ['Quali tieni per te?', 'Tieni', 'Niente'], passa: ['Scegli la carta da passare a sinistra.', 'Passa'], mostratipi: ['Scegli la carta da mostrare: conta quanti tipi ha.', 'Mostra'],
  ottieni: ['Scegli la carta da ottenere.', 'Ottieni', 'Niente'], rifila: ['Scegli che cosa ottiene', 'Dai'], nomina: ['Nomina una carta: se è la prima del mazzo la prendi in mano.', 'Nomina'], eliminap: ['Scegli l’azione da eliminare dalle pile.', 'Elimina'], ordina: ['Toccale nell’ordine in cui vuoi ritrovarle: la prima sarà in cima.', 'Rimetti così'], dove: ['Dove la metti nel mazzo?', 'Metti qui'],
};
const SI = { gioca: ['Vuoi giocarla?', 'Gioca', 'No'], elimina: ['La elimini?', 'Elimina', 'No'], daparte: ['È un’azione: la metti da parte per scartarla?', 'Da parte', 'Tienila'], mazzo: ['Metti tutto il mazzo fra gli scarti?', 'Sì', 'No'], scartala: ['È in cima al mazzo di', 'Falla scartare', 'Lasciala'], scartatenuta: ['La scarti per 4 monete?', 'Scarta', 'No'], eliminaper2: ['La elimini subito per 2 monete?', 'Elimina', 'No'] };
const VOCI = { carte: n => ['e_pesca', '+' + n1(n, 'carta', 'carte')], azioni: n => ['e_azione', '+' + n1(n, 'azione', 'azioni')], monete: n => ['e_monete', '+' + n1(n, 'moneta', 'monete')], acquisti: n => ['e_borsa', '+' + n1(n, 'acquisto', 'acquisti')], elimina: t => ['e_brucia', 'Elimina ' + t], prendi: t => ['e_carta', 'Prendi ' + t], ottieni: t => ['e_carta', 'Ottieni ' + t], scarta: t => ['e_brucia', 'Scarta ' + t], cambia: t => ['e_carta', 'Cambia ' + t] };
const VER = { gioca: ['gioca', 'giochi'], compra: ['compra', 'compri'], ottiene: ['ottiene', 'ottieni'], elimina: ['elimina', 'elimini'], scarta: ['scarta', 'scarti'], mostra: ['mostra', 'mostri'], rivela: ['scopre', 'scopri'], incima: ['mette in cima', 'metti in cima'], nomina: ['nomina', 'nomini'], riceve: ['riceve', 'ricevi'], senza: ['non ha vittorie:', 'non hai vittorie:'] };
export default class extends Tavolo {
  constructor(api) {
    super(api); this.el.classList.add('rm'); this.sel = null; this.sc = []; this.fg = null; this.prx = 0; this.volate = []; this.orx = 0;
    trascina(this, { prendi: 'mano', scelto: v => this.sel === 'm' + v || this.sc.includes(+v), quando: () => this.mio() && ['azione', 'compra'].includes(this.T.d.t), libero: v => ['mano', v] });
    let tm = 0; const via = () => clearTimeout(tm); this.el.addEventListener('pointerdown', e => { via(); const b = e.target.closest('[data-c]'); if (b) tm = setTimeout(() => { if (this.over) return; this.fg = ['carta', b.dataset.c]; this.lungo = 1; this.api.buzz(12); this.disegna(); }, 430), this.p0 = [e.clientX, e.clientY]; }); this.el.addEventListener('pointermove', e => { if (this.p0 && Math.hypot(e.clientX - this.p0[0], e.clientY - this.p0[1]) > 9) via(); }); for (const n of ['pointerup', 'pointercancel']) this.el.addEventListener(n, () => { via(); if (this.lungo) setTimeout(() => { this.lungo = 0; }, 60); }); this.el.addEventListener('click', e => { if (this.lungo) { this.lungo = 0; e.stopImmediatePropagation(); } }, true);
    this.avvia(); if (this.s.f === 'gioco') { this.riprendi(); this.disegna(); }
  }
  // ---------- la scelta del reame
  get serie() { const L = this.api.load('serie'); return Array.isArray(L) && L.length ? L.filter(x => SERIE.some(y => y.id === x)) : ['b2']; }
  aperte() { return SERIE.filter(x => this.serie.includes(x.id) && (V.ci() || x.id[0] === 'b')); }
  nuova() { const np = +this.api.opt.quanti; return { f: 'scelta', pagina: 'scelta', np, K: this.dieci(), gioc: this.r.shuffle([...NOMI]).slice(0, np - 1) }; }
  // prima le carte viste meno volte
  dieci(tolte = []) { const P = [...new Set((this.aperte().length ? this.aperte() : [SERIE[0]]).flatMap(x => x.K))].filter(k => !tolte.includes(k)), vi = this.api.load('viste') || {}, r = this.r; return P.map(k => [-Math.log(1 - r() * .9999) * (1 + (vi[k] || 0)) ** 2, k]).sort((a, b) => a[0] - b[0]).slice(0, 10).map(x => x[1]).sort((a, b) => C[a].c - C[b].c); }
  a_serie(v) { const L = this.serie, i = L.indexOf(v); if (i >= 0) { if (this.aperte().length < 2) return; L.splice(i, 1); } else L.push(v); this.api.save('serie', L); this.s.K = this.dieci(); this.suono('carta'); }
  a_dieci() { this.s.K = this.dieci(); this.suono('carta'); }
  a_cambia(k) { const s = this.s, i = s.K.indexOf(k), n = this.dieci(s.K)[Math.floor(this.r() * 9)]; if (i < 0 || !n) return; s.K[i] = n; s.K.sort((a, b) => C[a].c - C[b].c); this.fg = null; this.suono('carta'); }
  a_via() { const s = this.s, vi = this.api.load('viste') || {}; for (const k of s.K) vi[k] = (vi[k] || 0) + 1; this.api.save('viste', vi); s.sv = { s: nuovo({ K: s.K, np: s.np, z: this.r.int(1, 2 ** 30) }), passi: [] }; s.sv.s.chi = this.r.int(0, s.np - 1); s.f = 'gioco'; s.pagina = 'gioco'; this.riprendi(); this.suono('carta'); }
  a_scarica() { if (this.lav) return; this.lav = 1; this.err = ''; V.scarica().then(() => { this.lav = 0; if (this.over) return; this.suono('oro'); this.disegna(); }, e => { this.lav = 0; this.err = e.message; if (!this.over) this.disegna(); }); }
  a_togli() { if (!this.sic) { this.sic = 1; return; } this.sic = 0; V.togli(); this.fg = null; if (this.s.f === 'scelta') this.s.K = this.dieci(); }
  // ---------- la partita
  riprendi() { const s = this.s; this.T = new Tavolata(s.sv); this.orx = this.st.dice.length; this.R = null; if (this.api.opt.livello !== 'facile') this.R = new Ricerca(s.K, this.r); this.cerca_ = { medio: 150, difficile: 5000 }[this.api.opt.livello] || 0; s.piani ??= []; }
  get st() { return this.T.g.s; }
  salva() { if (this.T && this.s?.f === 'gioco') this.s.sv = this.T.salva(); super.salva(); }
  mio() { return this.T && !this.T.fatta && this.T.d.p === 0 && this.T.d.t !== 'mostra'; }
  piano(p) { if (!this.R) { const K = this.s.K; return { L: [[K[(p * 3) % 10], 2], [K[(p * 3 + 4) % 10], 2], [K[(p * 3 + 7) % 10], 1], ['oro', 99], ['argento', 5]], d: 3, t: 3 }; } while (this.R.fatte < 120) this.R.passo(); return this.R.bei.at(-p) || this.R.top; }
  dai(r) { const T = this.T, p = T.d.p, d = T.d, v = T.g.visto, sn = T.snap; T.dai(r); this.torna = p === 0 && d.t !== 'mostra' && !T.fatta && T.d.p === 0 && T.d.t !== 'mostra' && T.g.visto === v && T.snap === sn; this.sel = null; this.sc = []; this.num_ = 0; this.novita_(); this.prx = (this.ora || 0) + this.attesa(); this.score = Math.max(0, T.g.punti(0) * 10); if (T.fatta) this.fineP(); }
  attesa() { const d = this.T.d, l = passoLento(); if (!d) return 0; return (d.t === 'mostra' ? .75 + .2 * d.da.length : d.t === 'azione' ? .8 : d.t === 'compra' ? .75 : .45) * l; }
  // ciò che è appena successo: suoni e carte che volano dalle pile
  novita_() { const D = this.st.dice, da = Math.min(this.orx, D.length); let s = 0; for (const [p, t, x] of D.slice(D.length < this.orx ? -3 : da)) { if (t === 'ottiene') { this.volate.push([p, x[0]]); s = 'oro'; } else if (t === 'turno') { this.turnoDa = p; } else s ||= t === 'elimina' ? 'no' : 'carta'; } this.orx = D.length; if (s) this.suono(s); }
  dopo() { for (const e of this.el.querySelectorAll('.nm>span')) { const w = e.parentElement.clientWidth - 2, x = e.scrollWidth; if (x > w && w > 0) e.style.transform = `scaleX(${Math.max(.6, w / x)})`; } for (const [p, k] of this.volate.splice(0)) { const da = this.el.querySelector(`[data-a="pila"][data-v="${k}"]`), a = this.el.querySelector(p ? '#a' + p : '#scarti'); if (da && a) vola(this.el, da, a, `<span class="rm-c" style="--t:${COL(k)};width:56px;--ha:34px"><span class="ar">${arte(k)}</span></span>`, { w: 56 }); } }
  tempo(now) {
    this.ora = now; if (this.over || !this.T || this.s.f !== 'gioco' || this.T.fatta) return; if (this.R && this.R.fatte < this.cerca_) { const t = performance.now(); do this.R.passo(); while (performance.now() - t < 5); }
    if (this.mio() || this.fg) return; if (this.prx - now > 6) this.prx = now + 1; if (now < this.prx) return; this.risponde(); this.salva(); this.disegna();
  }
  risponde() { const T = this.T, d = T.d; let r = null; if (d.t !== 'mostra') try { r = decide(T.g, d, this.piano(d.p)); } catch { r = null; } this.dai(r); }
  a_tic() { if (this.T && !this.T.fatta && !this.mio()) this.risponde(); }
  fineP() { const s = this.s, E = this.T.g.esito(); s.f = 'fine'; s.pagina = 'fine'; s.es = E.P.map(x => ({ ...x, q: this.conti(x.p) })).sort((a, b) => b.v - a.v || a.t - b.t); s.primi = E.primi; this.score = Math.max(0, E.P[0].v * 10); this.suono(E.primi.includes(0) ? 'vinci' : 'no'); }
  conti(p) { const n = {}; for (const u of this.T.g.tutte(p)) { const k = this.st.c[u]; if (tip(k, 'V') || tip(k, 'M')) n[k] = (n[k] || 0) + 1; } return Object.entries(n).sort((a, b) => C[b[0]].c - C[a[0]].c); }
  a_chiudi() { const s = this.s, io = s.es.find(x => !x.p), alt = Math.max(...s.es.filter(x => x.p).map(x => x.v)), v = s.primi.includes(0); this.fine(v ? this.api.opt.livello === 'difficile' || io.v > alt + 9 ? 3 : 2 : io.v >= alt - 6 ? 1 : 0, s.es.map(x => [x.p ? s.gioc[x.p - 1] : 'Tu', n1(x.v, 'punto', 'punti')]), v ? s.primi.length > 1 ? 'Pari merito' : 'Il reame è tuo' : 'Ha vinto ' + s.gioc[s.primi[0] - 1]); }
  // ---------- mosse di chi gioca
  a_mano(u) {
    u = +u; const d = this.T.d; if (this.mio() && ['carte', 'ordina'].includes(d.t) && d.da.includes(u)) { const i = this.sc.indexOf(u); if (i >= 0) this.sc.splice(i, 1); else { if (d.t === 'carte' && this.sc.length >= d.max) this.sc.shift(); this.sc.push(u); } this.sel = 'm' + u; return; }
    if (this.sel === 'm' + u && this.mio()) { if (d.t === 'azione' && d.da.includes(u)) return this.dai(u); if (d.t === 'compra' && d.tes.includes(u)) return this.dai({ u }); } this.sel = this.sel === 'm' + u ? null : 'm' + u;
  }
  a_pila(k) { if (this.sel === 'p' + k) { const t = this.tasto(); if (!t.off && t.k === k) return t.fa(); this.sel = null; return; } this.sel = 'p' + k; }
  a_ok() { const t = this.tasto(); if (!t.off) t.fa?.(); }
  a_no() { const t = this.nota_(); if (t) t.fa(); }
  a_voce(i) { i = +i; const d = this.T.d; if (!this.mio() || d.t !== 'modo') return; if (d.k === 1) return this.dai([i]); const j = this.sc.indexOf(i); if (j >= 0) this.sc.splice(j, 1); else { if (this.sc.length >= d.k) this.sc.shift(); this.sc.push(i); } }
  a_num(v) { const d = this.T.d; if (d.t === 'numero') this.num_ = Math.max(d.min, Math.min(d.max, v === 'su' ? d.min : v === 'giu' ? d.max : this.num_ + +v)); }
  a_torna() { if (!this.torna || !this.mio()) return; this.T.indietro(); this.torna = 0; this.orx = this.st.dice.length; this.sel = null; this.sc = []; }
  a_apri(v) { this.fg = v.split(':'); } a_giu() { this.fg = null; this.sic = 0; }
  soldi() { const T = this.T, d = T.d, s = this.st; return s.mon + (d?.t === 'compra' ? d.tes.reduce((a, u) => a + (C[s.c[u]].m || 0) + (s.c[u] === 'rame' ? s.piuRame : 0), 0) + (!s.argento_ && d.tes.some(u => s.c[u] === 'argento') ? s.mercanti : 0) : 0); }
  // il tasto grande: dice sempre che cosa succede a premerlo
  tasto() {
    const T = this.T, d = T.d, g = T.g, s = g.s, N = u => esc(V.nome(s.c[u])); if (!this.mio()) return d?.t === 'mostra' ? { t: 'Avanti', fa: () => this.risponde() } : { t: 'Aspetta', off: 1 };
    const kp = this.sel?.[0] === 'p' ? this.sel.slice(1) : null, um = this.sel?.[0] === 'm' ? +this.sel.slice(1) : null;
    switch (d.t) {
      case 'azione': return um !== null && d.da.includes(um) ? { t: 'Gioca ' + N(um), fa: () => this.dai(um) } : { t: 'Scegli un’azione', off: 1 };
      case 'compra': if (kp && g.resta(kp)) { const c = g.costo(g.cima_(kp)), m = this.soldi(); return { k: kp, t: `Compra ${esc(V.nome(kp))} per ${c}`, off: c > m, fa: () => { if (d.tes.length && s.mon < c) this.dai({ tutti: 1 }); if (T.d?.t === 'compra' && T.d.p === 0 && T.d.ids.includes(kp)) this.dai({ k: kp }); } }; } if (um !== null && d.tes.includes(um)) return { t: 'Gioca ' + N(um), fa: () => this.dai({ u: um }) }; return d.tes.length ? { t: `Gioca i tesori: ${this.soldi() - s.mon}`, fa: () => this.dai({ tutti: 1 }) } : { t: 'Scegli che cosa comprare', off: 1 };
      case 'carte': { const n = this.sc.length, P = PER[d.per], uno = d.max === 1; return n ? { t: P[1] + (uno ? ' ' + N(this.sc[0]) : ` ${n}${d.min === d.max ? ' di ' + d.max : ''}`), off: n < d.min, fa: () => this.dai([...this.sc]) } : { t: d.min ? `${P[1]} ${uno ? 'una carta' : d.min + ' carte'}` : P[1], off: 1 }; }
      case 'pila': return kp && d.ids.includes(kp) ? { k: kp, t: `${PER[d.per][1]} ${esc(V.nome(kp))}`, fa: () => this.dai(kp) } : { t: 'Scegli una carta', off: 1 };
      case 'modo': return { t: d.k > 1 ? `Scegline ${d.k}` : 'Scegli', off: d.k < 2 || this.sc.length !== d.k, fa: () => this.dai([...this.sc]) };
      case 'si': return { t: SI[d.per][1], fa: () => this.dai(true) };
      case 'ordina': return { t: PER.ordina[1], off: this.sc.length < d.da.length - 1, fa: () => this.dai([...this.sc, ...d.da.filter(u => !this.sc.includes(u))]) };
      case 'numero': return { t: PER.dove[1], fa: () => this.dai(this.num_ || 0) };
    } return { t: '…', off: 1 };
  }
  nota_() { if (!this.mio()) return null; const d = this.T.d; if (d.t === 'azione') return { t: 'Agli acquisti', fa: () => this.dai(null) }; if (d.t === 'compra') return { t: 'Fine turno', fa: () => this.dai(null) }; if (d.t === 'si') return { t: SI[d.per][2], fa: () => this.dai(false) }; if (d.t === 'carte' && !d.min) return { t: PER[d.per][2] || 'Niente', fa: () => this.dai([]) }; if (d.t === 'pila' && d.no) return { t: PER[d.per][2] || 'Niente', fa: () => this.dai(null) }; return null; }
  // ---------- disegno
  ferme() { if (this.s.f !== 'gioco') super.ferme(); } // al tavolo ogni cosa ha già il suo posto fisso
  disegna() { const x = this.el?.querySelector('.rm-m')?.scrollLeft; super.disegna(); if (x) { const m = this.el.querySelector('.rm-m'); if (m) m.scrollLeft = x; } }
  tess(k, o = {}) { const L = cifre(k); return `<${o.a ? 'button' : 'span'} class="rm-c ${o.c || ''}" ${o.a ? `data-a="${o.a}" data-v="${o.v}"` : ''} data-c="${k}"${o.no ? ' data-no' : ''}${o.k ? ` data-k="${o.k}"` : ''}${o.da !== undefined ? ` data-da="${o.da}"` : ''}${o.va !== undefined ? ` data-va="${o.va}"` : ''} style="--t:${COL(k)}">${o.co === undefined ? '' : `<span class="co">${o.co}</span>`}${o.q === undefined ? '' : `<span class="q">${o.q}</span>`}<span class="ar">${arte(k)}${L.length ? `<span class="ef">${eff(L, 13)}</span>` : ''}</span><b class="nm"><span>${esc(V.nome(k))}</span></b></${o.a ? 'button' : 'span'}>`; }
  pilaH(k) { const g = this.T.g, s = g.s, d = this.T.d, mio = this.mio(), n = g.resta(k), c = n ? g.costo(g.cima_(k)) : C[k].c, puo = mio && n && (d.t === 'compra' ? c <= this.soldi() : d.t === 'pila' && d.ids.includes(k)); return this.tess(k, { a: 'pila', v: k, co: c, q: n, c: (this.sel === 'p' + k ? 'on ' : puo ? 'si ' : '') + (n ? mio && !puo && ['compra', 'pila'].includes(d.t) ? 'no' : '' : 'fin') }); }
  frase([p, t, x]) { const v = VER[t]; if (t === 'turno') return ''; const chi = p ? `<span style="color:${coloreDi(this.s.gioc[p - 1])};font-weight:700">${this.s.gioc[p - 1]}</span>` : '<b>Tu</b>'; if (t === 'passate') return 'Ognuno passa una carta a sinistra.'; const n = {}; for (const k of x || []) n[k] = (n[k] || 0) + 1; return `${chi} ${v?.[p ? 0 : 1] || t} ${Object.entries(n).map(([k, q]) => (q > 1 ? q + ' ' : '') + esc(V.nome(k))).join(', ')}.`; }
  ultime(n) { const D = this.st.dice, i = D.map(x => x[1]).lastIndexOf('turno'); return D.slice(i + 1).slice(-n).map(x => this.frase(x)); }
  pannello() {
    const T = this.T, d = T.d, s = this.st, mio = this.mio(), kk = this.sel ? this.sel[0] === 'p' ? this.sel.slice(1) : s.c[+this.sel.slice(1)] : null, da = d.c ? esc(V.nome(d.c)) : '', altro = q => q ? this.s.gioc[q - 1] : 'te';
    if (d.t === 'mostra') return `<div class="rm-p"><div class="te"><b>${d.p ? esc(this.s.gioc[d.p - 1]) : 'Tu'} ${(VER[d.per] || VER.rivela)[d.p ? 0 : 1]}</b><div style="display:flex;gap:5px;overflow-x:auto;margin-top:4px">${d.da.map(u => `<span style="width:58px;flex:none;--ha:26px;--hn:18px;display:grid">${this.tess(s.c[u])}</span>`).join('')}</div></div></div>`;
    let ist = '', tit = ''; if (mio) { tit = da; if (d.t === 'azione') { tit = 'Azioni'; ist = `Puoi giocare ${n1(s.az, 'azione', 'azioni')}. Toccane una per leggerla, toccala ancora per giocarla.`; } else if (d.t === 'compra') { tit = 'Acquisti'; ist = `Hai ${n1(this.soldi(), 'moneta', 'monete')} e ${n1(s.acq, 'acquisto', 'acquisti')}. Tocca una carta per leggerla.`; } else if (d.t === 'modo') { return `<div class="rm-p" style="display:block"><div class="te"><b>${da}</b></div><div class="rm-v" style="margin-top:5px">${d.voci.map(([a, b], i) => { const [f, t] = VOCI[a](b); return `<button class="tb ${this.sc.includes(i) ? 'on' : ''}" data-a="voce" data-v="${i}">${segno(f, 18)} ${t}</button>`; }).join('')}</div></div>`; } else if (d.t === 'numero') { const n = this.num_ || 0; return `<div class="rm-p" style="display:block"><div class="te"><b>${da}</b>${PER.dove[0]} <b>${n === 0 ? 'In cima' : n === d.max ? 'In fondo' : `Sotto ${n1(n, 'carta', 'carte')}`}</b></div><div class="rm-v" style="grid-template-columns:repeat(4,1fr);margin-top:5px">${[['su', 'In cima'], ['-1', '−'], ['1', '+'], ['giu', 'In fondo']].map(([v, t]) => bt(t, 'num', v)).join('')}</div></div>`; } else if (d.t === 'si') { const k = d.u !== undefined ? s.c[d.u] : d.c, [q] = SI[d.per]; return this.leggi(k, `${esc(V.nome(k))}${d.per === 'scartala' ? '. ' + q + ' ' + altro(d.di) + '.' : '. ' + q}`, da); } else ist = PER[d.per][0] + (d.di !== undefined ? ` ${altro(d.di)}.` : ''); }
    if (kk) return this.leggi(kk, mio && !['azione', 'compra'].includes(d.t) ? ist : '');
    if (mio) return `<div class="rm-p"><div class="te"><b>${tit}</b>${ist}${!['azione', 'compra'].includes(d.t) || s.chi !== 0 ? '' : ''}</div></div>`;
    const U = this.ultime(4), n = this.s.gioc[d.p - 1]; return `<div class="rm-p"><div class="te"><b style="color:${coloreDi(n)}">${s.chi === d.p ? 'Gioca' : 'Risponde'} ${n}</b>${U.length ? U.join('<br>') : 'Guarda la sua mano…'}</div></div>`;
  }
  leggi(k, ist, tit) { return `<button class="rm-p" data-a="apri" data-v="carta:${k}" data-no><span class="te"><b>${tit && tit !== esc(V.nome(k)) ? tit : esc(V.nome(k))}</b>${ist ? `<i>${ist}</i>` : ''}${V.testo(k)}</span><span class="piu">?</span></button>`; }
  chiTocca() { if (this.s.f !== 'gioco' || !this.T || this.T.fatta) return null; const d = this.T.d, p = d.t === 'mostra' ? this.st.chi : d.p; return p ? { n: this.s.gioc[p - 1], c: coloreDi(this.s.gioc[p - 1]) } : 'tu'; }
  html() { const s = this.s, h = s.f === 'scelta' ? this.hScelta() : s.f === 'fine' ? this.hFine() : this.hGioco(); return `<style>${CSS}</style>${h}${this.fg ? this.foglio_() : ''}`; }
  hScelta() {
    const s = this.s, ci = V.ci(), L = this.serie, nuove = V.mancano(); return `<div class="rm-k"><h2>Le dieci carte di questa partita</h2>
    ${ci && !nuove ? '' : `<p>${ci ? `Ci sono ${nuove} carte arrivate dopo l’ultimo scarico.` : 'Qui ci sono le carte della scatola base con nomi nostri. Con un tocco arrivano sul telefono i nomi e i testi originali in inglese, e si aprono le espansioni.'}</p>${bt(this.lav ? 'Scarico…' : ci ? 'Scaricale' : 'Scarica le carte originali (200 KB)', 'scarica', '', { off: this.lav })}${this.err ? `<p style="color:#ffb39f">${esc(this.err)}</p>` : ''}`}
    <div class="se">${SERIE.filter(x => ci || x.id[0] === 'b').map(x => `<button class="tb ${L.includes(x.id) ? 'on' : ''}" data-a="serie" data-v="${x.id}" data-no><i>${L.includes(x.id) ? '✓' : ''}</i><span>${esc(V.nomeSerie(x))}<br><small>${x.K.length} carte</small></span></button>`).join('')}</div>
    <div class="rm-t r">${s.K.map(k => this.tess(k, { a: 'apri', v: 'cambia:' + k, co: C[k].c, no: 1 })).join('')}</div><p>Tocca una carta per leggerla o cambiarla.</p>
    <div class="fo giu">${bt('Altre dieci', 'dieci')}${bt('Comincia', 'via', '', { c: 'si' })}</div>${ci ? `<button class="tb vu" data-a="apri" data-v="vere" data-no>Le carte scaricate</button>` : ''}</div>`;
  }
  hGioco() {
    const T = this.T, g = T.g, s = g.s, d = T.d, S = this.s, mio = this.mio(), h = s.pl[0].h, sc = mio && ['carte', 'ordina'].includes(d.t) && d.da.some(u => !h.includes(u)), M = sc ? d.da : [...h].sort((a, b) => (a => tip(a, 'A') ? 0 : tip(a, 'T') ? 1 : 2)(s.c[a]) - (a => tip(a, 'A') ? 0 : tip(a, 'T') ? 1 : 2)(s.c[b]) || C[s.c[b]].c - C[s.c[a]].c || a - b);
    const puo = u => mio && (d.t === 'azione' || d.t === 'carte' || d.t === 'ordina' ? d.da.includes(u) : d.t === 'compra' && d.tes.includes(u)), ord = u => d.t === 'ordina' && this.sc.includes(u) ? this.sc.indexOf(u) + 1 : undefined, t = this.tasto(), n = this.nota_(), G = s.pl[s.chi].g, F = Object.keys(s.pile).filter(k => !S.K.includes(k)).sort((a, b) => 'TVM'.indexOf(C[a].t[0]) - 'TVM'.indexOf(C[b].t[0]) || C[a].c - C[b].c), N = M.length;
    const cif = (f, x, c, l) => `<span style="color:${c}" aria-label="${l}">${segno(f, 22)}${x}</span>`;
    return `<div class="rm-w ${d.t === 'mostra' || mio && ['modo', 'numero'].includes(d.t) ? 'lg' : ''}"><div class="rm-a ${S.np > 3 ? 'tre' : ''}">${S.gioc.map((x, i) => { const p = i + 1, y = s.pl[p]; return `<div id="a${p}" class="${s.chi === p ? 'ora' : ''}" style="--pc:${coloreDi(x)}"><span class="fa">${faccia(x, s.chi === p ? 'pensa' : 'neutro')}</span><span style="min-width:0"><b>${x}</b><small>${segno('e_carta', 14)}${y.h.length}<small class="mz">&nbsp;${segno('e_pesca', 14)}${y.m.length + y.s.length}</small></small></span></div>`; }).join('')}</div>
    <div class="rm-t f" style="--nf:${F.length}">${F.map(k => this.pilaH(k)).join('')}</div><div class="rm-t r">${S.K.map(k => this.pilaH(k)).join('')}</div>
    <div class="rm-g">${G.length ? G.map(u => this.tess(s.c[u], { k: 'u' + u, da: s.chi ? '#a' + s.chi : undefined, va: s.chi ? '#a' + s.chi : '#scarti' })).join('') : `<p>${s.chi ? 'Le carte che gioca compaiono qui' : 'Le carte che giochi compaiono qui'}</p>`}</div>
    ${this.pannello()}
    <div class="rm-z"><button id="mazzo" data-a="apri" data-v="mazzo" data-no>${segno('e_pesca', 16)}Mazzo ${s.pl[0].m.length}</button><button id="scarti" data-a="apri" data-v="mazzo" data-no>Scarti ${s.pl[0].s.length}</button>${N > 5 && !sc ? `<span>Mano ${N}</span>` : ''}<button data-a="apri" data-v="eli" data-no>Eliminate ${s.eli.length}</button><button data-a="apri" data-v="dice" data-no>Cronaca</button></div>
    <div class="rm-m">${N ? M.map(u => this.tess(s.c[u], { a: 'mano', v: u, k: 'u' + u, da: '#mazzo', va: '#scarti', q: ord(u), c: this.sc.includes(u) ? 'pr' : this.sel === 'm' + u ? 'on' : puo(u) ? 'si' : mio && ['carte', 'ordina'].includes(d.t) ? 'no' : '' })).join('') : '<p>Mano vuota</p>'}</div>
    <div class="rm-b"><span class="n">${cif('e_monete', s.chi === 0 && mio ? this.soldi() : s.mon, '#ffc233', 'Monete')}${cif('e_azione', s.az, '#7cc4ff', 'Azioni')}${cif('e_borsa', s.acq, '#ff9a84', 'Acquisti')}</span><button class="tb si" data-a="ok"${t.off ? ' disabled' : ''}>${t.t}</button><span class="du">${this.torna && mio ? `<button class="tb" data-a="torna" data-no aria-label="Ripensaci">↶</button>` : ''}${n ? `<button class="tb" data-a="no">${n.t}</button>` : ''}</span></div></div>`;
  }
  foglio_() {
    const [t, k] = this.fg, s = this.T?.g.s, ch = bt('Chiudi', 'giu', '', { c: 'ch' }); let h = '';
    if (t === 'carta' || t === 'cambia') { const fq = V.spiega(k); h = `<div class="gr">${this.tess(k, { co: C[k].c })}<div><h2>${esc(V.nome(k))}</h2><p style="margin:0 0 6px;color:#ffd257">${cose(k)}, costa ${C[k].c}${s?.pile[k] ? `. Ne restano ${s.pile[k].length}` : ''}</p>${V.testo(k)}</div></div>${fq ? `<div class="fq">${fq}</div>` : ''}${t === 'cambia' && this.s.f === 'scelta' ? bt('Cambia questa carta', 'cambia', k, { s: 'width:100%;margin-top:10px' }) : ''}`; }
    else if (t === 'mazzo') { const n = {}; for (const u of this.T.g.tutte(0)) n[s.c[u]] = (n[s.c[u]] || 0) + 1; h = `<h2>Le tue carte</h2><p style="margin:0 0 8px">In tutto ${Object.values(n).reduce((a, b) => a + b, 0)}. Adesso valgono ${n1(this.T.g.punti(0), 'punto', 'punti')}.</p><div class="L">${Object.entries(n).sort((a, b) => C[b[0]].c - C[a[0]].c).map(([k, q]) => this.tess(k, { q })).join('')}</div>`; }
    else if (t === 'eli') h = `<h2>Carte eliminate</h2>${s.eli.length ? `<div class="L">${s.eli.map(u => this.tess(s.c[u])).join('')}</div>` : '<p>Ancora nessuna.</p>'}`;
    else if (t === 'dice') { let o = '', D = s.dice.slice(-60); h = `<h2>Che cosa è successo</h2><ol>${D.map(x => x[1] === 'turno' ? `<li style="color:#ffd257;font-weight:700">Turno di ${x[0] ? this.s.gioc[x[0] - 1] : 'chi tiene il telefono'}</li>` : `<li>${this.frase(x)}</li>`).reverse().join('')}</ol>${o}`; }
    else if (t === 'vere') h = `<h2>Le carte scaricate</h2><p>Nomi e testi vengono dal progetto libero «dominiontabs», che li pubblica con il permesso dell’editore per uso non commerciale. Stanno solo su questo telefono.</p>${bt(this.sic ? 'Sì, toglile' : 'Toglile dal telefono', 'togli', '', { s: 'width:100%' })}`;
    return `<div class="rm-s"><div>${h}${ch}</div></div>`;
  }
  hFine() { const s = this.s; return `<div class="rm-k"><h2>${s.primi.includes(0) ? s.primi.length > 1 ? 'Pari merito' : 'Il reame è tuo' : 'Vince ' + s.gioc[s.primi[0] - 1]}</h2><div class="rm-e">${s.es.map(x => { const n = x.p ? s.gioc[x.p - 1] : 'Tu'; return `<div style="--pc:${x.p ? coloreDi(n) : '#fff'}"><span class="fa">${x.p ? faccia(n, s.primi.includes(x.p) ? 'ride' : 'male') : segno('e_punti', 40)}</span><span><strong>${n}</strong><small>${x.q.map(([k, q]) => q + ' ' + esc(V.nome(k))).join(', ')}. ${n1(x.t, 'turno', 'turni')}</small></span><b>${x.v}</b></div>`; }).join('')}</div><p>A parità di punti vince chi ha giocato meno turni.</p><div class="giu">${segue('chiudi', 0)}</div></div>`; }
  // giocatore automatico delle prove
  auto() { return this.s.f === 'gioco' && !this.mio(); }
  passo() { if (this.auto() && !this.fg) return this.fai('tic'); super.passo(); }
  mossa() {
    const s = this.s; if (this.fg) return ['giu']; if (s.f === 'scelta') return ['via']; if (s.f === 'fine') return ['chiudi']; const T = this.T, d = T.d; if (!this.mio()) return null; const r = decide(T.g, d, BASE);
    if (d.t === 'azione') return r === null ? ['no'] : ['mano', r]; if (d.t === 'compra') return r?.tutti ? ['ok'] : r?.k ? ['pila', r.k] : ['no']; if (d.t === 'pila') return r ? ['pila', r] : ['no']; if (d.t === 'si') return [r ? 'ok' : 'no'];
    if (d.t === 'carte') { const m = r.find(u => !this.sc.includes(u)); return r.length ? m === undefined ? ['ok'] : ['mano', m] : ['no']; } if (d.t === 'modo') { const m = r.find(i => !this.sc.includes(i)); return m === undefined ? ['ok'] : ['voce', m]; } if (d.t === 'ordina') { const m = d.da.find(u => !this.sc.includes(u)); return m === undefined ? ['ok'] : ['mano', m]; } return ['ok'];
  }
}
