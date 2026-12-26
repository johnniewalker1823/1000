// Le Erranti: si cammina, ci si fa amiche le creature, si passano le Soglie. Qui si tiene il filo; il mondo è in mondo.js, l’incontro in lotta.js, la storia in storia.js.
import { text, clamp } from '../../js/util.js';
import { rumore } from '../../js/rumori.js';
import { Mondo } from './mondo.js';
import { Pagine } from './pagine.js';
import { Lotta } from './lotta.js';
import { Bivio } from './bivi.js';
import { Nodi, corsa } from './incontri.js';
import { CAPITOLI, LOTTE, G, TAPPE, leggi, vale } from './storia.js';
import * as M from './trama.js';
import { MAPPE } from './mappe.js';
import { SPECIE, CIBI } from './specie.js';
import { natura } from './segni.js';
import { disegna, ZOO } from './zoo.js';
const hyp = Math.hypot, SC = '#0d2526', INK = '#f6ecd6', GI = '#ffc233';
const CUSTODE = { marea: 'Nedo', pale: 'Iride', silenzio: 'Saverio', sete: 'Marzia', frana: 'Ottone', riflesso: 'Selene', schiera: 'Berta' };
export default class {
  constructor(api) {
    this.api = api; this.ui = []; this.now = 0; this.m = new Mondo(api); this.p = new Pagine(api, (a, v) => this.tocca(a, v)); this.liv = M.LIV.includes(api.opt.livello) ? api.opt.livello : 'medio'; this.di = (c, q) => this.succede(c, q); const S = api.load('storia');
    this.S = S && typeof S.t === 'number' && S.amiche ? S : M.nuovo(); this.mondo(); if (S && api.nuova && !(S.t === 0 && !S.detto)) this.p.riprende(this.S, CAPITOLI[M.cap(this.S)]); else if (S) this.entra(); else this.titolo(); this.salva_();
  }
  salva_() { const o = this.m.o; if (this.m.id === this.S.mappa) { this.S.x = +o.x.toFixed(2); this.S.y = +o.y.toFixed(2); } this.api.save('storia', this.S); for (const l of M.LIV) this.api.save('partita:' + l, 1); this.tS = 4; }
  suona(k, v = .5, a = 1) { rumore(k, v, a); }
  // --- il mondo ---
  bestie() { const S = this.S; return MAPPE[S.mappa].bestie.filter(([id]) => S.viste_[id] !== 2 && (!SPECIE[id].ora || SPECIE[id].ora === S.ora)).map(([id, x, y]) => ({ id, x, y, nota: S.viste_[id] >= 1 ? 1 : 0, vista: S.viste_[id] >= 1 })); }
  mondo() { const S = this.S, T = M.tappa(S), m = this.m, senza = !!S.fatto.muro; if (m.id !== S.mappa || m.ora !== S.ora || m.senza !== senza) m.carica(S.mappa, S.x, S.y, S.ora, senza); m.popola(M.gente(S, S.mappa).map(q => ({ ...q, fermo: q.id === T?.chi })), this.bestie(), M.mandria(S, S.mappa), S.squadra[0] || (S.t < 3 ? 'errina' : Object.keys(S.amiche)[0]), T?.in === S.mappa && T.p); if (!S.viste.includes(S.mappa)) S.viste.push(S.mappa); this.dentro = 1; }
  porte() { const S = this.S; return MAPPE[S.mappa].porte.filter(p => p.serve !== 'muro' || S.fatto.muro); }
  chiuse() { return this.porte().filter(p => !M.aperta(this.S, p)); }
  cibi() { const S = this.S, P = S.presi || {}; return MAPPE[S.mappa].cibi.map(([t, x, y], i) => ({ t, x, y, k: S.mappa + i })).filter(c => !P[c.k]); }
  passa(p) { const S = this.S; if (!M.aperta(S, p)) { this.dentro = 1; this.m.o.via = []; const c = CUSTODE[p.serve]; return this.dialogo(c ? `Le pietre della Soglia sono chiuse da una corda di stoffe. Si passa quando ${c} è d’accordo.` : 'Tre aperture uguali, e buio in tutte e tre. Prima bisogna capire quale.', () => { }); } this.suona('passo', .5); S.mappa = p.a; S.x = p.px; S.y = p.py; for (const k in S.note) if (k.startsWith('no')) delete S.note[k]; this.mondo(); this.salva_(); this.entra(); }
  entra() { const S = this.S; if (S.capV !== M.cap(S)) return this.titolo(); const T = M.tappa(S); if (S.lotta && (S.lotta.k === T?.lotta && S.detto === T.id || !T || S.lotta.k !== T.lotta)) { if (S.lotta.m === S.mappa) return this.carta(S.lotta.k, S.lotta.k === T?.lotta ? T : null); } const c = M.pronte(S)[0]; if (c) this.p.cresce(c); }
  titolo() { const S = this.S, c = M.cap(S); S.capV = c; this.p.capitolo(CAPITOLI[c][0], CAPITOLI[c][1], this.m.mini(M.tappa(S)?.in || S.mappa, 700)); this.suona('potere', .4, .8); }
  // --- una tappa della storia ---
  parti(T) {
    const S = this.S; if (!T || this.L) return; if (M.manca(S)) { const n = M.manca(S); return this.dialogo(T.aspetta || `${T.chi || 'noa'}/calmo: ${n === 1 ? 'Ti manca ancora una compagna' : `Ti mancano ancora ${n} compagne`}. Guarda bene qui intorno, e nei posti di prima.`, () => { }); }
    const via = () => { S.detto = T.id; this.salva_(); if (T.lotta) this.carta(T.lotta, T); else if (T.prova) this.bivio(T); else this.chiusa(T); }; if (S.detto === T.id && (T.lotta || T.prova)) return via(); this.dialogo(T.d, via);
  }
  chiusa(T) { const S = this.S, c = M.cap(S), v = S.versi.length; M.avanza(S); const N = M.tappa(S); if (N?.porta) { S.mappa = N.in; [S.x, S.y] = N.porta; this.m.id = null; } this.mondo(); this.salva_(); if (S.versi.length > v) this.suona('moneta', .6); if (T.id === 'autunno') return this.p.finale(S); this.dopoN = () => M.cap(S) !== c ? this.titolo() : this.entra(); if (T.fa2?.cresce) return this.p.nuova('errante', 'È cresciuta camminando accanto alla sua mandria. Adesso è più lenta e più solida, e copre le amiche.'); if (T.id === 'osanna1') return this.p.nuova('errina', 'Trema quando il mare è grosso, corre quando vede l’erba. Vai piano solo se va piano lei.'); this.dopoN(); }
  bivio(T) { this.p.chiudi(); this.m.dito = null; this.L = new Bivio(this.api, T.prova, () => { this.L = null; this.dialogo(T.ok, () => this.chiusa(T)); }); }
  // --- le sfide ---
  sfidanti(k) { return LOTTE[k].sq || M.inCampo(this.S, 4); }
  carta(k, T) { const S = this.S; this.k_ = k; this.T_ = T || null; this.p.prima(S, k, M.quanteServono(S, k), this.sfidanti(k), S.lotta?.k === k && S.lotta.st); }
  combatti(st) {
    const S = this.S, k = this.k_, T = this.T_, n = M.quanteServono(S, k), mie = st ? null : M.inCampo(S, n); this.p.chiudi(); this.m.dito = null; const L = this.L = new Lotta(this.api, { k, mie, sq: this.sfidanti(k), stato: st ? JSON.parse(JSON.stringify(st)) : null, liv: this.liv, bio: MAPPE[S.mappa].bio, ora: S.ora, scheda: id => this.p.schedina(id), regola: r => this.p.regola(r), dopo: q => { S.lotta = { k, st: q, m: S.mappa }; this.salva_(); }, fin: (v, q) => { S.lotta = null; const C = v ? S.vinte : S.perse; C[k] = (C[k] || 0) + 1; for (const c of [...q.S[1]]) if (SPECIE[c.id] && c.id !== 'capofila') M.vista(S, c.id); this.salva_(); this.dopoL = () => { this.L = null; this.p.dopo(k, v, q.giro, S); }; this.poi = () => { if (!T) { this.p.chiudi(); const P = LOTTE[k].prova; if (v && P) return this.amica(k); if (v && LOTTE[k].dono && !S.doni[k]) { S.doni[k] = 1; return this.dialogo(M.dono(S, k), () => this.mondo()); } return this.mondo(); } if (v) return this.dialogo(T.ok, () => this.chiusa(T)); this.dialogo(T.ko, () => this.p.chiudi()); }; } });
    if (this.autoL) L.auto = 1;
  }
  // --- le creature ---
  amica(id) { const S = this.S; M.amica(S, id); this.suona('moneta', .6); this.salva_(); this.m.o.via = []; this.m.dito = null; this.N = null; this.dopoN = () => { this.mondo(); this.entra(); }; this.p.nuova(id); }
  succede(che, q) { const m = this.m, n = SPECIE[q.id].nome; if (this.p.on) return; if (che === 'amica') return this.amica(q.id); if (che === 'sente') return this.suona('tic', .3, 1.3); const F = { scappa: ['Ti ha visto muovere', '#ff8a6a', 'passo'], disturbo: ['Si è allontanata', '#ff8a6a', 'passo'], corre: ['Di là!', '#ffe08a', 'preso'], offesa: ['L’hai persa di vista', '#ff8a6a', 'guaio'] }[che]; if (F) { m.dice_(q.x, q.y, F[0], F[1]); this.suona(F[2], .35); } }
  tocca_(q) { // vicino a una creatura
    const S = this.S, s = SPECIE[q.id], m = this.m; m.o.via = []; m.guarda(m.o, q); if (!q.nota) { S.viste_[q.id] = 1; this.inc = q; this.salva_(); return this.p.incontro(q.id); } this.prova(q);
  }
  prova(q) {
    const S = this.S, s = SPECIE[q.id], m = this.m; if (s.come === 'cibo') { this.cib = q; return this.p.cibo(S, q.id); } if (s.come === 'nodi') { this.N = { q, n: new Nodi(), giu: 0 }; return; } if (s.come === 'prova') return this.carta(q.id);
    if (s.come === 'compagno') { const c = s.con.find(k => S.squadra.includes(k)); return c ? this.dialogo(`${s.nome} guarda oltre le tue spalle. La tua ${SPECIE[c].nome} si fa avanti, e le due restano una accanto all’altra, senza fretta.`, () => this.amica(q.id)) : this.dialogo(`${s.nome} guarda dietro di te, come se cercasse qualcuno. Poi si volta. Nella tua squadra non c’è chi aspetta: ${s.con.map(k => SPECIE[k].nome).join(' o ')}.`, () => { }); }
    if (s.come === 'orme') { q.giri = corsa(m, q); q.k = 0; q.lim = 0; if (q.giri.length) { m.va(q, ...q.giri[0]); m.dice_(q.x, q.y, 'Seguila!', '#ffe08a'); this.suona('preso', .4); } return; }
    if (s.come === 'calma' && hyp(q.x - m.o.x, q.y - m.o.y) < 4.5) { let b = null, bd = 0; for (let i = 0; i < 40; i++) { const a = i * .157, r = 3.5 + (i % 3) * 1.2, x = m.o.x + Math.cos(a) * r * 1.2, y = m.o.y + Math.sin(a) * r; if (!m.str.vuoto(x, y, .4) || !m.str.vede(q.x, q.y, x, y)) continue; const d = hyp(x - m.o.x, y - m.o.y); if (d > bd) { bd = d; b = [x, y]; } } if (b) { m.va(q, ...b); q.x0 = b[0]; q.y0 = b[1]; q.st = 'scappa'; } return; }
    if (s.come === 'attesa') m.dice_(m.o.x, m.o.y, 'Resta qui, senza muoverti', '#ffe08a');
  }
  offri(k) { const S = this.S, q = this.cib, s = SPECIE[q.id]; this.p.chiudi(); if (s.mangia === k) { S.cibo[k]--; return this.amica(q.id); } this.m.dice_(q.x, q.y, 'Annusa, e si volta', '#ff8a6a'); this.suona('guaio', .3); }
  dormi(ora) { const S = this.S; S.ora = ora; S.presi = {}; this.p.chiudi(); this.mondo(); this.m.arr = .9; this.salva_(); this.suona('porta', .3, .6); }
  // --- dialogo ---
  dialogo(t, poi, scelte) { const D = this.D = { L: leggi(t), i: -1, poi, scelte }; if (!D.L.length) { this.D = null; return poi?.(); } this.m.o.via = []; this.m.dito = null; this.p.scena(); this.avanti(); }
  avanti() {
    const D = this.D, S = this.S; if (!D || D.att) return; for (D.i++; D.i < D.L.length && !vale(D.L[D.i].c, S.seg); D.i++); const l = D.L[D.i]; if (!l) { if (D.scelte && !D.fatte) { D.fatte = 1; D.att = 1; return this.p.scegli(D.scelte.map(x => x[0]), 'fare'); } this.D = null; this.p.chiudi(); return D.poi?.(); } if (l.k === 'scelta') { D.att = l; this.p.scegli(l.o.map(x => x[0])); return; } this.p.riga(); this.p.dice(l); const q = l.chi && this.m.gente.find(z => z.id === l.chi); if (l.chi === 'noa') this.m.o.es = l.es; else if (q) q.es = l.es; this.suona('tic', .15, l.chi ? .8 + (l.chi.charCodeAt(0) + l.chi.length * 3) % 9 * .07 : .6); this.tD = this.now;
  }
  parlaCon(q) { const S = this.S, T = M.tappa(S), m = this.m; m.guarda(m.o, q); m.guarda(q, m.o); if (T && T.in === S.mappa && T.chi === q.id && (!T.ora || T.ora === S.ora)) return this.parti(T); const O = [], k = q.id, v = LOTTE[k] ? k : Object.keys(LOTTE).filter(x => LOTTE[x].chi === k && S.vinte[x]).at(-1); if (v && (S.vinte[v] || LOTTE[k])) { const n = M.quanteServono(S, v); if (M.quante(S) >= n) O.push([S.vinte[v] ? 'Una rivincita' : 'Una sfida, adesso', () => this.carta(v)]); O.push(['Un’altra volta', () => { }]); } this.dialogo(M.dono(S, k) || M.parole(S, k), () => { }, O.length > 1 ? O : null); }
  // --- tocchi sulle pagine ---
  tocca(a, v) {
    const S = this.S, p = this.p; if (this.D) { const D = this.D; if (D.att) { if (a === 'scelta') { S.seg[D.att.o[+v][1]] = 1; D.att = null; p.riga(); return this.avanti(); } if (a === 'fare') { const f = D.scelte[+v][1]; this.D = null; p.chiudi(); return f(); } return; } if (this.now - (this.tD || 0) > .12) this.avanti(); return; }
    if (a === 'cap') { p.chiudi(); this.salva_(); return this.entra(); } if (a === 'chiudi') { p.chiudi(); if (this.squ) { this.squ = 0; this.mondo(); } this.dentro = 1; const q = this.inc; this.inc = null; if (q) { q.nota = 1; q.vista = true; this.prova(q); } this.carta_ = 0; return; }
    if (a === 'fatto') { p.chiudi(); const f = this.dopoN; this.dopoN = null; return f?.(); } if (a === 'avanti2') { const f = this.poi; this.poi = null; p.chiudi(); return f?.(); }
    if (a === 'inizia') return this.combatti(); if (a === 'riprendi') return this.combatti(S.lotta.st); if (a === 'offri') return this.offri(v); if (a === 'dormi') return this.dormi(v);
    if (a === 'metti') { const i = S.squadra.indexOf(v); if (i >= 0) S.squadra.splice(i, 1); else { if (S.squadra.length > 4) S.squadra.pop(); S.squadra.push(v); } this.suona('tic', .3); this.squ = 1; if (p.tt === 'Quaderno') return p.quaderno(S, 'squadra'); return this.carta(this.k_, this.T_); }
    if (a === 'cresci') { const n = M.cresci(S, v); this.suona('potere', .5); this.salva_(); this.dopoN = () => { this.mondo(); this.entra(); }; return p.nuova(n); } if (a === 'aspetta') { S.note['no' + v] = 1; p.chiudi(); return this.entra(); }
    if (a === 'tab') return p.quaderno(S, this.tab = v); if (a === 'scheda') return p.scheda(S, v); if (a === 'scheda1') return p.quaderno(S, this.tab); if (a === 'vai') return this.viaggia(v);
    if (a === 'continua') { p.chiudi(); return this.entra(); } if (a === 'dacapo') return p.conferma(); if (a === 'dacapo2') { this.S = M.nuovo(); this.m.id = null; this.m.seg = null; this.mondo(); p.chiudi(); this.salva_(); return this.titolo(); }
    if (a === 'fine') { p.chiudi(); this.salva_(); const n = Object.values(S.viste_).filter(x => x === 2).length, w = Object.keys(S.vinte).length; this.api.finish({ title: 'La conta è intera', score: n * 100 + w * 50, stars: n > 35 ? 3 : n > 18 ? 2 : 1, stats: [['Creature conosciute', `${n} su ${Object.keys(SPECIE).length}`], ['Sfide vinte', w], ['Minuti', Math.round(S.min / 60)]] }); }
  }
  apriMappa() { const S = this.S, T = M.tappa(S); this.m.o.via = []; this.p.mappa(S.viste.map(id => { const n = MAPPE[id].bestie.filter(b => S.viste_[b[0]] !== 2).length; return { id, nome: MAPPE[id].nome, img: this.m.mini(id, 260), qui: id === S.mappa, meta: T?.in === id && id !== S.mappa, sotto: n ? n === 1 ? 'Una creatura da conoscere' : `${n} creature da conoscere` : '&nbsp;' }; })); }
  viaggia(id) { const S = this.S; this.p.chiudi(); if (id === S.mappa) return; let p; for (const k in MAPPE) for (const q of MAPPE[k].porte) if (q.a === id && (!p || S.viste.includes(k))) p = q; this.passa({ a: id, px: p.px, py: p.py }); }
  // --- dito ---
  down(q) {
    if (this.L) { if (!this.p.on) this.L.down(q); return; } if (this.p.on) return; if (this.N) { if (q.y < 60 && q.x > this.api.W - 70) return; if (this.N.fuori && q.y < this.N.fuori) { this.N = null; return; } this.N.giu = 1; this.N.id = q.id; return; } const b = this.ui.find(b => q.x >= b.x && q.x <= b.x + b.w && q.y >= b.y && q.y <= b.y + b.h); if (b) { this.suona('tic', .35); return b.fn(); } if (this.m.sx === undefined) return; const m = this.m, z = m.chiSta(q.x, q.y); m.dito = { id: q.id, x: q.x, y: q.y, x0: q.x, y0: q.y, t: 0, da: this.now };
    if (z && !(z.b && z.nota && SPECIE[z.id].come === 'calma' && m.cauto())) { m.dito.su = z; return; } const [x, y] = m.aS(q.x, q.y), f = MAPPE[this.S.mappa].posti.fuoco; if (f && hyp(x - f[0] + .4, y - f[1] + 1.1) < 1.1) { m.dito.fuoco = 1; return; } m.va(m.o, ...this.versoPorta(x, y));
  }
  versoPorta(x, y) { for (const p of this.porte()) if (x > p.x - .3 && x < p.x + p.w + .3 && y < p.y + p.h + .4 && y > p.y - (p.y > 3 && p.w >= 1 ? 1.9 : .4)) return [p.x + p.w / 2, p.y + p.h / 2]; return [x, y]; }
  move(q) { if (this.L) return this.L.move(q); const d = this.m.dito; if (!d || d.id !== q.id) return; d.x = q.x; d.y = q.y; if (hyp(q.x - d.x0, q.y - d.y0) > 14) { d.tieni = 1; d.su = null; d.fuoco = 0; } }
  up(q) {
    if (this.L) return this.L.up(q); if (this.N) { this.N.giu = 0; return; } const m = this.m, d = m.dito; if (!d || d.id !== q.id) return; m.dito = null; if (this.p.on) return; if (m.cauto() && !d.su && !d.fuoco) { m.o.via = []; return; } if (d.tieni) { m.o.via = m.o.via?.slice(0, 1).map(p => { const k = Math.min(1, .5 / (hyp(p[0] - m.o.x, p[1] - m.o.y) || 1)); return [m.o.x + (p[0] - m.o.x) * k, m.o.y + (p[1] - m.o.y) * k]; }) || []; return; }
    if (d.fuoco) return this.alFuoco(); if (d.su) this.vaDa(d.su);
  }
  alFuoco() { const m = this.m, f = MAPPE[this.S.mappa].posti.fuoco; m.va(m.o, f[0], f[1], () => { if (!this.p.on && !this.L) this.p.fuoco(this.S); }); if (!m.o.via.length) this.p.fuoco(this.S); }
  vaDa(z) { const m = this.m; m.vicino(z, () => { m.o.via = []; if (this.p.on || this.L) return; if (!z.b) return this.parlaCon(z); if (hyp(z.x - m.o.x, z.y - m.o.y) < 2.6) this.tocca_(z); }); }
  cancel() { this.m.dito = null; if (this.N) this.N.giu = 0; this.L?.cancel?.(); } resize() { this.L?.resize?.(); this.m.cam = null; }
  // dove punta la freccia: la storia, oppure una creatura se mancano compagne
  meta_() { const S = this.S, T = M.tappa(S); if (T && M.manca(S)) { const L = this.m.gente.filter(q => q.b && !q.mandria && SPECIE[q.id].come !== 'compagno'); if (L.length) { const q = L.sort((a, b) => hyp(a.x - this.m.o.x, a.y - this.m.o.y) - hyp(b.x - this.m.o.x, b.y - this.m.o.y))[0]; return { x: q.x, y: q.y, bestia: q }; } } return M.meta(S); }
  versoMeta() { const me = this.meta_(), m = this.m; if (!me) return this.apri('creature'); if (me.bestia) { if (me.bestia.nota && SPECIE[me.bestia.id].come === 'calma') return m.dice_(m.o.x, m.o.y, 'Tieni il dito verso di lei', '#ffe08a'); return this.vaDa(me.bestia); } if (me.fuoco) return this.alFuoco(); if (me.chi) { const z = m.gente.find(q => q.id === me.chi); if (z) this.vaDa(z); } else m.va(m.o, me.x, me.y); }
  apri(t) { this.m.o.via = []; this.p.quaderno(this.S, this.tab = t || this.tab || 'creature'); }
  // --- ogni istante ---
  frame(now) {
    const dt = clamp(now - this.now, 0, .05); this.now = now; const S = this.S; if (this.p.tipo !== 'p') S.min += dt; if (this.L) { this.L.frame(now); this.ui = this.p.on ? [] : this.L?.ui || []; if (this.dopoL) { const f = this.dopoL; this.dopoL = null; f(); } return; }
    const m = this.m, fermi = !!this.p.on || !!this.N; this.ui = []; if (this.p.tipo === 'p') return; if (this.p.tipo === 'c') { this.tC = (this.tC || 0) + dt; if (this.tC > 3.2) { this.tC = 0; this.tocca('cap'); } return; } this.tC = 0;
    m.passa(dt, fermi, this.di); const P = this.porte(), me = this.meta_(), T = M.tappa(S), o = m.o; m.disegnaMondo(dt, fermi ? null : me, P, fermi, { cibi: this.cibi(), chiuse: this.chiuse() }); if (this.N) return this.nodi(dt); if (this.p.on) return; o.es = 'calmo'; this.barre(T);
    this.tS = (this.tS ?? 4) - dt; if (this.tS < 0) this.salva_(); for (const c of this.cibi()) if (hyp(c.x - o.x, c.y - o.y) < .85) { (S.presi ||= {})[c.k] = 1; S.cibo[c.t] = (S.cibo[c.t] || 0) + 1; this.suona('preso', .5); m.dice_(c.x, c.y, CIBI[c.t], '#c8f0b8'); }
    const p = P.find(p => o.x > p.x - .15 && o.x < p.x + p.w + .15 && o.y > p.y - .1 && o.y < p.y + p.h + .3); if (!p) this.dentro = 0; else if (!this.dentro) return this.passa(p); if (me?.punto && hyp(me.x - o.x, me.y - o.y) < .9) { o.via = []; m.dito = null; this.parti(T); }
  }
  nodi(dt) {
    const { g, W, H } = this.api, N = this.N, n = N.n, e = n.passa(dt, N.giu), y = this.N.fuori = H - 250, t = this.now, tre = n.tre > 0 && n.tre < 1.15, av = n.tre >= 1.15; if (e === 'trema') this.suona('tic', .4, .7); if (e === 'nodo') this.suona('preso', .5); if (e === 'male') { this.suona('guaio', .4); this.api.buzz(40); } if (e === 'libera') return this.amica(N.q.id);
    g.fillStyle = SC; g.beginPath(); g.roundRect(0, y, W, 270, [22, 22, 0, 0]); g.fill(); text(g, 'Tieni premuto per sciogliere. Quando trema, lascia.', W / 2, y + 24, 15.5, INK, 'center', 700); const cx = W / 2, cy = y + 118, sh = tre ? Math.sin(t * 60) * 5 : 0; g.save(); g.translate(cx + sh, cy); g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const X = (i - 1) * 108, sc = i < n.n ? 1 : i === n.n ? n.p : 0, r = 25 + sc * 16; for (const [c, w] of [['#5a4430', 13], ['#d8bc88', 9], ['#efdcb0', 3]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(X - 54, 0); g.bezierCurveTo(X - 20, 0, X + r, -r * (1.3 - sc) - 4, X, -r * (1.25 - sc * 1.25)); g.bezierCurveTo(X - r, -r * (.9 - sc * .9), X - r * .6, r * (1.1 - sc * 1.1), X + 4, r * (.7 - sc * .7)); g.bezierCurveTo(X + 22, r * .3 * (1 - sc), X + 30, 0, X + 54, 0); g.stroke(); } if (i === n.n) { g.strokeStyle = '#5fe0b0'; g.lineWidth = 5; g.beginPath(); g.arc(X, 0, 46, -1.571, -1.571 + n.p * 6.283); g.stroke(); } } g.restore();
    const col = tre ? '#ff6a4a' : av ? GI : N.giu ? '#5fe0b0' : '#2a5a5b'; g.fillStyle = col; g.beginPath(); g.roundRect(W / 2 - 120, H - 66, 240, 50, 14); g.fill(); text(g, tre ? 'Lascia!' : av ? 'Sta per tremare' : N.giu ? 'Così, piano' : 'Tieni premuto', W / 2, H - 40, 21, tre || av || N.giu ? SC : INK, 'center', 800); const q = N.q; q.dx_ = sh;
  }
  barre(T) {
    const g = this.api.g, { W, H } = this.api, S = this.S, w = W - 66, man = T ? M.manca(S) : 0, t = !T ? 'La storia è finita. Il mondo resta aperto' : man ? `${man === 1 ? 'Serve ancora una compagna' : `Servono ancora ${man} compagne`}: cerca le creature qui intorno` : T.ob; g.fillStyle = '#0d2526e8'; g.beginPath(); g.roundRect(6, 5, w, 47, 11); g.fill(); g.fillStyle = GI; g.beginPath(); g.moveTo(17, 18); g.lineTo(31, 28.5); g.lineTo(17, 39); g.fill(); g.font = '700 16px Body, sans-serif'; const L = []; let r = ''; for (const p of t.split(' ')) { if (g.measureText(r + p).width > w - 52) { L.push(r.trim()); r = ''; } r += p + ' '; } L.push(r.trim()); L.slice(0, 2).forEach((s, i) => text(g, s, 42, 29 + (L.length > 1 ? i * 19 - 9 : 0), L.length > 1 ? 15.5 : 17, INK, 'left', 700)); this.ui.push({ x: 6, y: 5, w, h: 47, fn: () => this.versoMeta() });
    // l’ora
    const x0 = 26, y0 = 76; g.fillStyle = '#0d2526c8'; g.beginPath(); g.arc(x0, y0, 17, 0, 7); g.fill(); if (S.ora === 'notte') { g.fillStyle = '#dfe6ff'; g.beginPath(); g.arc(x0, y0, 10, 0, 7); g.fill(); g.fillStyle = '#1a3030'; g.beginPath(); g.arc(x0 + 5, y0 - 3, 9, 0, 7); g.fill(); } else { g.save(); g.beginPath(); g.rect(x0 - 17, y0 - 17, 34, S.ora === 'giorno' ? 34 : 21); g.clip(); g.fillStyle = g.strokeStyle = S.ora === 'sera' ? '#ff9a5a' : S.ora === 'alba' ? '#ffb8c8' : GI; const yy = y0 + (S.ora === 'giorno' ? 0 : 4); g.beginPath(); g.arc(x0, yy, 6.5, 0, 7); g.fill(); g.lineWidth = 2.2; for (let i = 0; i < 8; i++) { const a = i * .785; g.beginPath(); g.moveTo(x0 + Math.cos(a) * 9.5, yy + Math.sin(a) * 9.5); g.lineTo(x0 + Math.cos(a) * 13, yy + Math.sin(a) * 13); g.stroke(); } g.restore(); if (S.ora !== 'giorno') { g.fillRect(x0 - 11, y0 + 5, 22, 2.2); } }
    if (this.m.cauto()) { g.font = '700 15px Body, sans-serif'; const s = 'Tieni il dito per avanzare, lascialo per fermarti', k = Math.min(W - 20, g.measureText(s).width + 22); g.fillStyle = '#0d2526e8'; g.beginPath(); g.roundRect(W / 2 - k / 2, H - 100, k, 28, 9); g.fill(); text(g, s, W / 2, H - 85.5, W < 380 ? 14 : 15, '#ffe08a', 'center', 700); }
    const bw = Math.min(190, (W - 30) / 2), y = H - 62; [['Mappa', () => this.apriMappa()], ['Quaderno', () => this.apri()]].forEach(([n, fn], i) => { const x = W / 2 + (i ? 5 : -5 - bw); g.fillStyle = '#0d2526e8'; g.beginPath(); g.roundRect(x, y, bw, 52, 12); g.fill(); g.strokeStyle = '#2a5a5b'; g.lineWidth = 2; g.stroke(); g.strokeStyle = GI; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath(); if (i) { g.roundRect(x + 18, y + 14, 19, 24, 3); g.moveTo(x + 23, y + 14); g.lineTo(x + 23, y + 38); g.moveTo(x + 27, y + 21); g.lineTo(x + 33, y + 21); g.moveTo(x + 27, y + 27); g.lineTo(x + 33, y + 27); } else { g.moveTo(x + 15, y + 17); g.lineTo(x + 24, y + 14); g.lineTo(x + 33, y + 18); g.lineTo(x + 42, y + 15); g.lineTo(x + 42, y + 35); g.lineTo(x + 33, y + 38); g.lineTo(x + 24, y + 34); g.lineTo(x + 15, y + 37); g.closePath(); g.moveTo(x + 24, y + 14); g.lineTo(x + 24, y + 34); g.moveTo(x + 33, y + 18); g.lineTo(x + 33, y + 38); } g.stroke(); text(g, n, x + bw / 2 + 18, y + 27, 22, INK); this.ui.push({ x, y, w: bw, h: 52, fn }); });
  }
  // salta a una tappa (solo per le prove)
  _vai(id, x, y, mappa, amiche = ['spumola', 'giunchina', 'lentana', 'corteccia', 'cunicola']) { const S = this.S = M.nuovo(); for (let i = 0; i < 40 && M.tappa(S) && M.tappa(S).id !== id; i++) { M.avanza(S); if (S.t === 3) for (const k of amiche) M.amica(S, k); } S.capV = M.cap(S); S.mappa = mappa || M.tappa(S)?.in || S.mappa; S.x = x ?? 5; S.y = y ?? 5; S.ora = 'giorno'; this.D = null; this.L = null; this.N = null; this.p.chiudi(); this.m.id = null; this.mondo(); }
  // gioca da solo (prove automatiche)
  demo() {
    if (this.L) { if (this.p.on) return this.tocca('chiudi'); if (this.L.auto_) this.L.auto_(); else { this.L.auto = 1; this.L.svelto = 1; } return; } if (this.now - (this.tB || 0) < .3) return; this.tB = this.now; const p = this.p; if (this.D) return this.D.att ? this.tocca(this.D.att === 1 ? 'fare' : 'scelta', this.D.att === 1 ? this.D.scelte.length - 1 : 0) : this.tocca('avanti'); if (p.tipo === 'c') return this.tocca('cap');
    if (p.on) { const b = p.el.querySelector('.giu_ [data-a]:not([disabled]),.fm [data-a=avanti2],.fm [data-a=fatto],.fm [data-a=dormi][data-v=notte],.fm [data-a=chiudi],.fm [data-a=continua],.fm [data-a=aspetta]'); return this.tocca(b?.dataset.a, b?.dataset.v); } if (this.N) return this.amica(this.N.q.id); const me = this.meta_(); if (me?.bestia?.nota) return this.amica(me.bestia.id); if (!this.m.o.via?.length && this.m.sx !== undefined) this.versoMeta();
  }
  stop() { this.salva_(); this.p.via(); }
}
