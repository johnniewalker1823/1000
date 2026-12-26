// La Sala sul ponte: si cammina, si parla, si leggono le lame, si tira di spada. Qui si tiene il filo; i luoghi sono in scene.js e vista.js, la storia in storia.js, l’assalto in duello.js, menti.js e gara.js.
import { text, clamp } from '../../js/util.js';
import { LUOGHI } from './scene.js';
import { Mondo, mini } from './vista.js';
import { Pagine } from './pagine.js';
import { Gara } from './gara.js';
import { LEZIONI } from './lezioni.js';
import { CAPITOLI, TAPPE, leggi, vale } from './storia.js';
import * as M from './trama.js';
import { chi, NOTE, LAME } from './gente.js';
import { rumore } from '../../js/rumori.js';
const LIV = ['facile', 'medio', 'difficile'], BUONI = ['orsola', 'ercole', 'nino', 'berto', 'baldo', 'anselmo', 'tommaso', 'lucrezia', 'corrado'];
export default class {
  constructor(api) {
    this.api = api; this.ui = []; this.now = 0; this.m = new Mondo(api); this.p = new Pagine(api, (a, v) => this.tocca(a, v)); this.li = Math.max(0, LIV.indexOf(api.opt.livello)); const S = api.load('storia'), ok = S && typeof S.t === 'number' && S.letta;
    this.S = ok ? S : M.nuovo(); this.mondo(); if (ok && api.nuova && (S.t > 0 || S.detto)) this.p.riprende(this.S, CAPITOLI[M.cap(this.S)]); else ok ? this.entra() : this.titolo(); this.salva_();
  }
  // --- salvataggio ---
  salva_() { if (this.m.id === this.S.luogo) this.S.x = +this.m.o.x.toFixed(2); this.api.save('storia', this.S); for (const l of LIV) this.api.save('partita:' + l, 1); this.tS = 4; }
  suona(n, d = .2, v = .35, q = 0) { try { this.api.audio.play('pluck', n, q, d, v, this.bus ||= this.api.audio.bus(1)); } catch { /* senza suono */ } }
  // --- il mondo ---
  mondo() { const S = this.S, T = M.tappa(S), m = this.m, f = !!T?.festa && S.luogo === 'piazza'; if (m.id !== S.luogo || m.ora !== S.ora || m.festa !== f) m.carica(S.luogo, S.x, S.ora, f); m.popola(M.gente(S, S.luogo)); if (!S.viste.includes(S.luogo)) S.viste.push(S.luogo); }
  aperto(id) { const c = M.cap(this.S); return !(c < 1 && ['palazzo', 'costanti', 'porto', 'chiostro'].includes(id)) && !(c < 2 && id === 'teatro'); }
  porte() { const S = this.S, T = M.tappa(S), v = T && T.in !== S.luogo ? M.verso(S.luogo, T.in) : null; return LUOGHI[S.luogo].porte.filter(p => this.aperto(p.a)).map(p => ({ ...p, nome: { sala: 'Sala', ponte: S.luogo === 'sala' ? 'Esci' : 'Ponte', piazza: LUOGHI[S.luogo].int ? 'Esci' : 'Piazza', palazzo: 'Palazzo Altieri', costanti: 'I Costanti', porto: LUOGHI[S.luogo].int ? 'Esci' : 'Porto', teatro: 'I comici', chiostro: 'Ospedale' }[p.a], qui: p.a === v })); }
  passa(p) { const S = this.S; rumore(p.lato ? 'passo' : 'porta', .7); S.luogo = p.a; S.x = p.px; this.m.id = null; this.mondo(); this.salva_(); this.entra(); }
  entra() { const S = this.S, T = M.tappa(S); if (S.capV !== M.cap(S)) this.titolo(); else if (T && T.in === S.luogo && !T.chi && T.p === undefined) this.parti(T); else if (S.gara?.pt && T && S.gara.t === T.id) this.parti(T); }
  titolo() { const S = this.S, c = M.cap(S); S.capV = c; this.p.capitolo(CAPITOLI[c][0], CAPITOLI[c][1], mini(M.tappa(S)?.in || 'ponte', S.ora, 620)); [57, 64, 69].forEach((n, i) => this.suona(n, .7, .35, i * .18)); }
  meta() { const S = this.S, T = M.tappa(S); if (!T) return null; if (T.in !== S.luogo) { const v = M.verso(S.luogo, T.in), p = LUOGHI[S.luogo].porte.find(p => p.a === v); return p && { x: p.x + p.w / 2, porta: p.lato ? 0 : 1, p }; } if (T.chi) { const q = this.m.gente.find(z => z.id === T.chi); return q && { x: q.x, chi: T.chi, q }; } return { x: T.p }; }
  // --- una tappa: dialogo, lama, lezione o assalto, dialogo dopo ---
  parti(T) {
    const S = this.S; if (!T || this.G) return; const via = () => { S.detto = T.id; this.salva_(); if (T.lama && !S.letta[T.lama]) return this.leggiLama(T.lama, () => { this.salva_(); via(); }); if (T.prova) return this.carta({ lez: T.prova, T }); if (T.gara) return this.carta({ avv: T.gara.avv, meta: T.gara.meta, T }); T.ok ? this.dialogo(T.ok, () => this.chiusa(T, true)) : this.chiusa(T, true); }; S.detto === T.id ? via() : this.dialogo(T.d, via);
  }
  chiusa(T, v) { const S = this.S, sa = T.fa?.sa, c = M.cap(S); M.avanza(S, v); if (sa || T.fa?.firma) [69, 76].forEach((n, i) => this.suona(n, .5, .4, i * .14)); this.mondo(); this.salva_(); if (T.id === 'epilogo') return this.p.finale(S); if (M.cap(S) !== c) this.titolo(); else this.entra(); }
  leggiLama(id, poi) { const n = LAME[id].o.length, ord = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; } this.Lm = { id, poi, ord, sba: new Set(), visti: new Set(), ok: 0 }; this.p.leggi(id, this.Lm); }
  // --- assalti ---
  carta(o) { const S = this.S; this.o_ = o; this.m.o.via = null; if (o.lez) this.p.lezione(o.lez, S.sa[o.lez]); else this.p.prima(S, o.avv, o.meta, S.gara?.k === this.chiave_(o) && S.gara.pt ? S.gara : null, mini(o.T?.in || this.dove(o.avv), S.ora, 420)); }
  chiave_(o) { return (o.T?.id || '') + ':' + o.avv; }
  dove(id) { return { nino: 'sala', berto: 'piazza', corrado: 'palazzo', rocco: 'porto', matthias: 'chiostro', ippolito: 'teatro', elena: 'costanti', gaspare: 'costanti' }[id.replace('2', '')] || 'sala'; }
  gioca(stato) {
    const S = this.S, o = this.o_, T = o.T, id = o.lez ? LEZIONI[o.lez].chi : o.avv, luogo = T?.in || (o.lez ? LEZIONI[o.lez].luogo : this.dove(id)), k = o.lez ? 'lez' : this.chiave_(o); this.p.chiudi(); this.m.dito = null; if (!o.lez) S.gara = { ...(stato || {}), t: T?.id || '', k }; const nuove = [], extra = {}; if (id === 'berto' && S.seg.bertoStanco) Object.assign(extra, { tell: .4, vede: .3, punisce: .3 }); else if (id === 'berto2' && S.seg.bertoStanco) extra.frena = .2;
    const spett = Object.entries(T?.qui || {}).filter(([q]) => q !== id && q !== 'giudice').map(([q, x]) => ({ id: q, x, pro: BUONI.includes(q) }));
    this.G = new Gara(this.api, { lez: o.lez, avv: id, meta: o.meta || 4, lv: this.li, sa: S.sa, extra, luogo, ora: S.ora, festa: !!T?.festa, spett, errore: !!T?.gara?.errore, stato, seg: q => { S.seg[q] = 1; this.salva_(); }, nota: q => { const si = M.annota(S, id, q); if (si) nuove.push(NOTE[id].find(n => n[0] === q)[1]); return si; }, salva: q => { if (Math.max(...q.pt) >= (o.meta || 4)) return; S.gara = { ...q, t: T?.id || '', k }; this.salva_(); }, fine: (v, G) => { this.dopoG = () => { this.G = null; o.lez ? this.finitaLez(o, v) : this.finita(o, v, G.A, nuove); }; } });
  }
  finitaLez(o, v) { this.p.dopoLez(o.lez, v); if (v) this.suona(76, .5); this.poi = () => o.T ? this.dialogo(v ? o.T.ok : o.T.ko, () => v ? this.chiusa(o.T, true) : 0) : 0; }
  finita(o, v, A, nuove) {
    const S = this.S, T = o.T, id = o.avv; S.gara = null; S[v ? 'vinti' : 'persi']++; const C = v ? S.vinte : S.perse; C[id] = (C[id] || 0) + 1; let aiuto = ''; if (!v) { const n = (NOTE[id] || []).find(q => !(S.note[id] || []).includes(q[0])); if (n) { M.annota(S, id, n[0]); nuove.push(n[1]); aiuto = 'Ripensando all’assalto con calma, si vede meglio.'; } else aiuto = 'Quello che serve è già nel registro: rileggilo e insisti su quello.'; }
    this.salva_(); this.p.dopo(id, v, A, nuove, aiuto, !v && T?.gara?.ultima); this.poi = () => !T ? 0 : v ? this.dialogo(T.ok, () => this.chiusa(T, true)) : this.dialogo(T.ko, () => 0);
  }
  // --- dialogo ---
  dialogo(t, poi, scelte) { const D = this.D = { L: leggi(t), i: -1, poi, scelte }; if (!D.L.length) { this.D = null; return poi?.(); } this.m.o.via = null; this.p.scena(); this.avanti(); }
  avanti() {
    const D = this.D, S = this.S; if (!D || D.att) return; for (D.i++; D.i < D.L.length && !vale(D.L[D.i].c, S.seg); D.i++); const l = D.L[D.i]; if (!l) { if (D.scelte && !D.fatte) { D.fatte = 1; D.att = 1; return this.p.scegli(D.scelte.map(x => x[0]), 'fare'); } this.D = null; this.p.chiudi(); return D.poi?.(); } if (l.k === 'scelta') { D.att = l; return this.p.scegli(l.o.map(x => x[0])); } this.p.riga(); this.p.dice(l); const q = l.chi === 'fiore' ? this.m.o : this.m.gente.find(z => z.id === l.chi); if (q) q.es = l.es; this.suona(l.chi ? 50 + (l.chi.charCodeAt(0) + l.chi.length * 3) % 14 : 45, .06, .15); this.tD = this.now;
  }
  parlaCon(q) { const S = this.S, T = M.tappa(S); if (T && T.in === S.luogo && T.chi === q.id) return this.parti(T); const t = M.parole(S, q.id) || `${q.id}/calmo: Ci vediamo in sala.`, O = [], id = [q.id + '2', q.id].find(k => S.vinte[k] || S.perse[k]); if (id) O.push(['Un assalto, adesso', () => this.carta({ avv: id, meta: 4 })]); for (const k in LEZIONI) if (LEZIONI[k].chi === q.id && S.sa[k]) O.push([`Ripassa: ${LEZIONI[k].nome}`, () => this.carta({ lez: k })]); if (O.length) O.push(['A dopo', () => 0]); this.dialogo(t, () => 0, O.length ? O : null); }
  // --- tocchi sulle pagine ---
  tocca(a, v) {
    const S = this.S, p = this.p; if (a === 'gl') return p.gloss(v); if (this.D) { const D = this.D; if (D.att) { if (a === 'scelta') { S.seg[D.att.o[+v][1]] = 1; D.att = null; this.salva_(); return this.avanti(); } if (a === 'fare') { const f = D.scelte[+v][1]; this.D = null; p.chiudi(); return f(); } return; } if (this.now - (this.tD || 0) > .12) this.avanti(); return; }
    const L = this.Lm; if (L) { const q = LAME[L.id]; if (a === 'cerchio') { L.visti.add(+v); L.testo = q.punti[+v][0]; this.suona(60 + v * 4, .15); return p.leggi(L.id, L); } if (a === 'ipotesi' && !L.ok) { const x = q.o[+v]; if (x[1]) { L.ok = 1; L.dice = L.id === 'morta' ? 'Tutto torna.' : 'Scritto nel registro.'; S.letta[L.id] = 1; [67, 74].forEach((n, i) => this.suona(n, .4, .35, i * .1)); } else { L.sba.add(+v); L.dice = x[2] || 'Le tacche dicono altro. Guarda dove sono, e da che parte.'; this.suona(48, .2); } return p.leggi(L.id, L); } if (a === 'letta') { this.Lm = null; p.chiudi(); return L.poi(); } return; }
    if (a === 'cap') { p.chiudi(); this.salva_(); return this.entra(); } if (a === 'chiudi') { this.poi = null; return p.chiudi(); } if (a === 'campo') return this.gioca(); if (a === 'riprendi') { const { t, k, ...s } = S.gara; return this.gioca(s); } if (a === 'avanti') { const f = this.poi; this.poi = null; p.chiudi(); return f?.(); } if (a === 'accetta') { const T = this.o_.T; p.chiudi(); S.seg.persa = 1; return this.dialogo(T.ko, () => this.chiusa(T, false)); }
    if (a === 'tab') return p.registro(S, this.tab = v); if (a === 'vai') return this.viaggia(v); if (a === 'sfida') return this.carta({ avv: v, meta: 4 }); if (a === 'allena') return this.carta({ lez: v }); if (a === 'continua') { p.chiudi(); return this.entra(); } if (a === 'dacapo') return p.conferma(); if (a === 'dacapo2') { this.S = M.nuovo(); this.m.id = null; this.mondo(); p.chiudi(); this.salva_(); return this.titolo(); }
    if (a === 'fine') { p.chiudi(); this.salva_(); this.api.finish({ title: M.FINALI[M.esitoFinale(S)][0], score: S.vinti * 100 + (S.seg.vinta ? 500 : 0), stars: S.seg.vinta ? S.seg.silenzio ? 2 : 3 : S.seg.silenzio ? 1 : 2, stats: [['Assalti vinti', S.vinti], ['Colpi imparati', Object.keys(S.sa).length + ' su 6']] }); }
  }
  apriMappa() { const S = this.S, T = M.tappa(S); this.m.o.via = null; this.p.mappa(Object.keys(LUOGHI).filter(id => this.aperto(id)).map(id => ({ id, nome: LUOGHI[id].nome, img: mini(id, S.ora), qui: id === S.luogo, meta: T?.in === id && id !== S.luogo, chi: M.gente(S, id).slice(0, 3).map(q => chi(q.id).nome).join(', ') }))); }
  viaggia(id) { const S = this.S; this.p.chiudi(); if (id === S.luogo) return; let p; for (const k in LUOGHI) for (const q of LUOGHI[k].porte) if (q.a === id && (!p || k === 'piazza' || k === 'ponte')) p = q; this.passa(p); }
  versoMeta() { const me = this.meta(), m = this.m; if (!me) return this.p.registro(this.S, this.tab ||= 'persone'); if (me.q) return m.vicino(me.q, () => this.parlaCon(me.q)); m.va(me.x, me.p ? () => this.passa(me.p) : null); }
  // --- dito ---
  down(q) {
    if (this.G) return this.G.down(q); if (this.p.on) return; const b = this.ui.find(b => q.x >= b.x && q.x <= b.x + b.w && q.y >= b.y && q.y <= b.y + b.h); if (b) { this.suona(60, .08, .25); return b.fn(); } const m = this.m; if (!m.z) return; const z = m.chiSta(q.x, q.y); if (z) return m.vicino(z, () => this.parlaCon(z)); const x = m.aX(q.x), p = this.porte().find(p => x > p.x - .2 && x < p.x + p.w + .2 && (p.lato || q.y > m.Yg - 3.1 * m.z && q.y < m.Yg + .1 * m.z)); if (p) return m.va(p.x + p.w / 2, () => this.passa(p)); m.va(x); this.att = { id: q.id, x: q.x, y: q.y, t: this.now };
  }
  move(q) { if (this.G) return this.G.move(q); const a = this.att, m = this.m; if (!a || a.id !== q.id || this.p.on) return; if (m.dito) m.dito.x = q.x; else if (Math.abs(q.x - a.x) > 14 || this.now - a.t > .25) m.dito = { id: q.id, x: q.x }; }
  up(q) { if (this.G) return this.G.up(q); if (this.m.dito) { this.m.dito = null; const o = this.m.o; if (o.via != null) o.via = o.x + Math.sign(o.via - o.x) * Math.min(.5, Math.abs(o.via - o.x)); } this.att = null; }
  cancel() { this.m.dito = this.att = null; this.G?.cancel(); } resize() { this.G?.resize(); this.m.cam = null; }
  // --- ogni istante ---
  frame(now) {
    const dt = clamp(now - this.now, 0, .05); this.now = now; if (this.p.tipo !== 'p') this.S.min += dt; if (this.G) { this.G.frame(now); this.ui = this.G.ui; if (this.dopoG) { const f = this.dopoG; this.dopoG = null; f(); } return; }
    this.ui = []; if (this.p.tipo === 'p') return; if (this.p.tipo === 'c') { this.tC = (this.tC || 0) + dt; if (this.tC > 3.4) { this.tC = 0; this.tocca('cap'); } return; } this.tC = 0; if (this.att && !this.m.dito && now - this.att.t > .3) this.m.dito = { id: this.att.id, x: this.att.x };
    const S = this.S, m = this.m, fermi = !!this.p.on, T = M.tappa(S), id = m.id; if (!fermi) m.o.es = 'calmo'; m.passa(dt, fermi); if (!fermi && this.p.on || m.id !== id || this.G) return; const P = this.porte(); m.disegna(fermi ? null : this.meta(), P, fermi); this.barre(T); if ((this.tS = (this.tS ?? 4) - dt) < 0) this.salva_();
    if (fermi) return; const o = m.o; if (T && T.in === S.luogo && T.p !== undefined && Math.abs(T.p - o.x) < .5) { o.via = null; return this.parti(T); } const l = P.find(p => p.lato && (p.x < 1 ? o.x < .3 && o.d < 0 : o.x > m.L.w - .3 && o.d > 0) && o.via != null); if (l) this.passa(l);
  }
  barre(T) {
    const g = this.api.g, { W, H } = this.api, S = this.S, w = W - 66, t = T ? T.ob : 'La storia è finita. Assalti e lezioni restano aperti'; g.fillStyle = '#231a16ee'; g.beginPath(); g.roundRect(6, 5, w, 48, 11); g.fill(); g.fillStyle = '#ffc84a'; g.beginPath(); g.moveTo(17, 18); g.lineTo(31, 29); g.lineTo(17, 40); g.fill(); g.font = '700 16px Body, sans-serif'; const L = []; let r = ''; for (const p of t.split(' ')) { if (g.measureText(r + p).width > w - 52) { L.push(r.trim()); r = ''; } r += p + ' '; } L.push(r.trim()); L.slice(0, 2).forEach((s, i) => text(g, s, 42, 29 + (L.length > 1 ? i * 19 - 9 : 0), L.length > 1 ? 15.500 : 17, '#f1e4c8', 'left', 700)); this.ui.push({ x: 6, y: 5, w, h: 48, fn: () => this.versoMeta() });
    const bw = Math.min(190, (W - 30) / 2), y = H - 62; [['Mappa', () => this.apriMappa()], ['Registro', () => { this.m.o.via = null; this.p.registro(S, this.tab ||= 'persone'); }]].forEach(([n, fn], i) => { const x = W / 2 + (i ? 5 : -5 - bw); g.fillStyle = '#231a16ee'; g.beginPath(); g.roundRect(x, y, bw, 52, 12); g.fill(); g.strokeStyle = '#6a4c38'; g.lineWidth = 2; g.stroke(); g.strokeStyle = '#ffc84a'; g.lineWidth = 2.500; g.lineJoin = 'round'; g.beginPath(); if (i) { g.roundRect(x + 18, y + 14, 19, 24, 3); g.moveTo(x + 23, y + 14); g.lineTo(x + 23, y + 38); g.moveTo(x + 27, y + 21); g.lineTo(x + 33, y + 21); g.moveTo(x + 27, y + 27); g.lineTo(x + 33, y + 27); } else { g.moveTo(x + 15, y + 17); g.lineTo(x + 24, y + 14); g.lineTo(x + 33, y + 18); g.lineTo(x + 42, y + 15); g.lineTo(x + 42, y + 35); g.lineTo(x + 33, y + 38); g.lineTo(x + 24, y + 34); g.lineTo(x + 15, y + 37); g.closePath(); g.moveTo(x + 24, y + 14); g.lineTo(x + 24, y + 34); g.moveTo(x + 33, y + 18); g.lineTo(x + 33, y + 38); } g.stroke(); text(g, n, x + bw / 2 + 18, y + 27, 21, '#f1e4c8'); this.ui.push({ x, y, w: bw, h: 52, fn }); });
  }
  // salta a una tappa (solo per le prove)
  _vai(id, seg = {}, x) { const S = this.S = M.nuovo(); Object.assign(S.seg, seg); for (let i = 0; i < 60 && M.tappa(S) && M.tappa(S).id !== id; i++) { const T = M.tappa(S); if (T.lama) S.letta[T.lama] = 1; if (T.gara) S.vinte[T.gara.avv] = 1; M.avanza(S); } S.capV = M.cap(S); S.luogo = M.tappa(S)?.in || S.luogo; S.x = x ?? 3; this.D = this.Lm = this.G = null; this.p.chiudi(); this.m.id = null; this.mondo(); }
  // gioca da solo (prove automatiche)
  demo() { if (this.G) { this.G.auto = 1; return; } if (this.now - (this.tB || 0) < .25) return; this.tB = this.now; const p = this.p; if (this.D) return this.D.att ? this.tocca(this.D.att === 1 ? 'fare' : 'scelta', this.D.att === 1 ? this.D.scelte.length - 1 : Math.min(this.quale ?? 0, this.D.att.o.length - 1)) : this.tocca('avanti'); if (p.tipo === 'c') return this.tocca('cap'); const L = this.Lm; if (L) return L.ok ? this.tocca('letta') : L.id === 'morta' && L.visti.size < 3 ? this.tocca('cerchio', L.visti.size) : this.tocca('ipotesi', LAME[L.id].o.findIndex(x => x[1])); if (p.on) { const b = p.el.querySelector('.stx-gi [data-a]'); return this.tocca(b?.dataset.a, b?.dataset.v); } if (this.m.o.via == null && this.m.z) this.versoMeta(); }
  stop() { this.salva_(); this.p.via(); this.bus?.disconnect?.(); }
}
