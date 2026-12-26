// L’accademia: si cammina, si parla, ci si allena, si gioca. Qui si tiene il filo; i luoghi sono in vista.js, la storia in storia.js, il campo in gara.js.
import { text, clamp } from '../../js/util.js';
import { Mondo } from './vista.js';
import { Pagine } from './pagine.js';
import { Gara } from './gara.js';
import { fai, PROVE } from './prove.js';
import { CAPITOLI, leggi, vale } from './storia.js';
import * as M from './trama.js';
import { MAPPE } from './mappe.js';
import { note, radice, chi } from './gente.js';
export default class {
  constructor(api) {
    this.api = api; this.ui = []; this.now = 0; this.m = new Mondo(api); this.p = new Pagine(api, (a, v) => this.tocca(a, v)); this.li = Math.max(0, ['facile', 'medio', 'difficile'].indexOf(api.opt.livello)); const S = api.load('storia');
    this.S = S && typeof S.t === 'number' && S.cl ? S : M.nuovo(); if (S && api.nuova && !(S.t === 0 && !S.detto)) { this.mondo(); this.p.riprende(this.S, CAPITOLI[M.cap(this.S)]); } else { this.mondo(); S ? this.entra() : this.titolo(); } this.salva_();
  }
  // --- salvataggio ---
  salva_() { const o = this.m.o; if (this.m.id === this.S.mappa) { this.S.x = +o.x.toFixed(2); this.S.y = +o.y.toFixed(2); } this.api.save('storia', this.S); for (const l of ['facile', 'medio', 'difficile']) this.api.save('partita:' + l, 1); this.tS = 4; }
  suona(n, m, d = .2, v = .35, q = 0) { try { this.api.audio.play(n, m, q, d, v, this.bus ||= this.api.audio.bus(1)); } catch { /* senza suono */ } }
  // --- il mondo ---
  mondo() { const S = this.S, T = M.tappa(S), m = this.m, st = M.cap(S); if (m.id !== S.mappa || m.st !== st || m.ora !== S.ora) m.carica(S.mappa, S.x, S.y, st, S.ora); m.popola(M.gente(S, S.mappa).map(q => ({ ...q, fermo: q.q || q.id === T?.chi })), T?.festa && S.ora !== 'notte'); if (!S.viste.includes(S.mappa)) S.viste.push(S.mappa); this.dentro = 1; this.pt_ = null; }
  porte() { const S = this.S; return [...MAPPE[S.mappa].porte, ...(S.mappa === 'piazzale' ? M.extra(S) : [])]; }
  passa(p) { const S = this.S; this.suona('noise', 40, .15, .2); S.mappa = p.a; S.x = p.px; S.y = p.py; this.mondo(); this.salva_(); this.entra(); }
  // appena arrivati: riprende una partita a metà, o fa partire una tappa senza persone né punto
  entra() { const S = this.S, T = M.tappa(S); if (S.capV !== M.cap(S)) this.titolo(); else if (T?.in === S.mappa && !T.chi && !T.p) this.parti(T); else if (S.gara && S.gara.t === (T?.id || '')) this.parti(T); }
  titolo() { const S = this.S, c = M.cap(S); S.capV = c; this.p.capitolo(CAPITOLI[c][0], CAPITOLI[c][1], this.m.mini('piazzale', 700)); this.suona('pluck', 60, .5, .4); this.suona('pluck', 67, .6, .35, .18); this.suona('pluck', 72, .9, .35, .36); }
  // --- una tappa ---
  parti(T) { const S = this.S; if (!T || this.G) return; const via = () => T.prova ? this.carta({ prova: T.prova, soli: T.soli, storia: T }) : T.gara ? this.carta({ ...M.opzioni(S, T), storia: T }) : this.chiusa(T, true); if (S.detto === T.id && (T.prova || T.gara)) return via(); this.dialogo(T.d, () => { S.detto = T.id; this.salva_(); via(); }); }
  chiusa(T, v) { const S = this.S, sa = T.fa?.sa, c = M.cap(S); M.avanza(S, v); if (sa) { this.suona('pluck', 72, .3, .4); this.suona('pluck', 79, .5, .4, .14); } this.mondo(); this.salva_(); if (T.id === 'epilogo') return this.p.finale(S, M.socio(S)); if (M.cap(S) !== c) this.titolo(); else this.entra(); }
  carta(o) { const S = this.S; this.o_ = o; if (o.prova) this.p.primaProva(o.prova, this.liv(o.prova), o.storia); else this.p.prima(S, o, S.gara?.k === this.chiave_(o) && S.gara.stato, o.storia); }
  chiave_(o) { return (o.storia?.id || '') + ':' + o.avv.join(); }
  liv(id) { return this.S.prove[id] || [1, 3, 8][this.li]; }
  api_(giochi, fin) { return Object.create(this.api, { opt: { value: { ...this.api.opt, giochi: String(giochi || 3), set: '1' } }, finish: { value: fin } }); }
  gioca(stato) {
    const S = this.S, o = this.o_, T = o.storia; this.p.chiudi(); this.m.dito = null; if (o.prova) { this.G = fai(this.api_(3, r => { S.prove[o.prova] = r.liv; this.esci(() => this.p.dopoProva(o.prova, r)); this.poi = () => T ? r.ok ? this.dialogo(T.ok, () => this.chiusa(T, true)) : this.dialogo(T.ko, () => this.p.chiudi()) : this.p.chiudi(); this.salva_(); }), o.prova, { liv: this.liv(o.prova), soli: o.soli, ora: o.prova === 'muro' || o.prova === 'smorzata' && T ? 'notte' : 'giorno', luogo: ['elastico', 'pallonetto'].includes(o.prova) ? 'paese' : 'accademia', alleato: o.prova === 'elastico' ? M.socio(S) : undefined }); return; }
    const k = this.chiave_(o), G = this.G = new Gara(this.api_(o.giochi, r => { const v = r.title === 'Hai vinto', id = o.avv[0], N = M.osserva(S, o.avv, G.oss); S.gara = null; S[v ? 'vinti' : 'persi']++; const C = v ? S.vinte : S.perse; for (const a of o.avv) C[a] = (C[a] || 0) + 1; let aiuto = ''; if (!v) { for (const a of o.avv) { const n = note(a).find(q => !(S.note[radice(a)] || []).includes(q[0])); if (n) { M.annota(S, a, n[0]); N.push([a, n[0]]); aiuto = 'Riguardando la partita con calma si vede meglio.'; break; } } if (!N.length) aiuto = 'Le sue abitudini sono già nel taccuino: rileggile e insisti su quelle.'; } this.salva_(); this.esci(() => this.p.dopo(o, v, r, N, aiuto)); this.poi = () => !T ? this.p.chiudi() : v ? this.dialogo(T.ok, () => this.chiusa(T, true)) : this.dialogo(T.ko, () => T.gara.perdi ? this.chiusa(T, false) : this.p.chiudi()); }), { ...o, stato: stato || undefined, dopo: q => { S.gara = { t: T?.id || '', k, stato: q.stato() }; this.salva_(); } }); S.gara = { t: T?.id || '', k, stato: stato || null };
  }
  esci(f) { const G = this.G; this.dopoG = () => { G.stop?.(); this.G = null; f(); }; }
  // --- dialogo ---
  dialogo(t, poi, scelte) { const D = this.D = { L: leggi(t), i: -1, poi, scelte }; if (!D.L.length) { this.D = null; return poi?.(); } this.p.scena(); this.avanti(); }
  avanti() {
    const D = this.D, S = this.S; if (!D) return; if (D.att) return; for (D.i++; D.i < D.L.length && !vale(D.L[D.i].c, S.seg); D.i++); const l = D.L[D.i]; if (!l) { if (D.scelte && !D.fatte) { D.fatte = 1; D.att = 1; return this.p.scegli(D.scelte.map(x => x[0]), 'fare'); } this.D = null; this.p.chiudi(); return D.poi?.(); } if (l.k === 'scelta') { D.att = l; this.p.scegli(l.o.map(x => x[0])); return; } this.p.riga(); this.p.dice(l); const q = l.chi && this.m.gente.find(z => z.id === l.chi); if (l.chi === 'ale') this.m.o.es = l.es; else if (q) q.es = l.es; this.suona('pluck', l.chi ? 55 + (l.chi.charCodeAt(0) + l.chi.length * 3) % 14 : 48, .06, .16); this.tD = this.now;
  }
  parlaCon(q) { const S = this.S, T = M.tappa(S), m = this.m; m.guarda(m.o, q); m.guarda(q, m.o); if (T && T.in === S.mappa && T.chi === q.id) return this.parti(T); const t = M.parole(S, q.id) || `${q.id}/calmo: ${chi(q.id).A.eta > 40 ? 'Il campo è bagnato fino alle dieci, poi va.' : 'Ci vediamo in campo.'}`, O = []; for (const k of [q.id + '2', q.id]) if (S.vinte[k] || S.perse[k]) { O.push(['Una partita, adesso', () => this.carta(this.libera(k))]); break; } for (const id in PROVE) if (PROVE[id].chi === q.id && S.prove[id]) O.push([`Allenamento: ${PROVE[id].nome}`, () => this.carta({ prova: id })]); if (O.length) O.push(['A dopo', () => { }]); this.dialogo(t, () => { }, O.length ? O.slice(0, 2).concat(O.length > 2 ? [O.at(-1)] : []) : null); }
  // una partita fuori dalla storia: chi giocava in coppia si ritrova in coppia
  libera(id) { const S = this.S, cop = { noemi: ['noemi', 'dario'], dario: ['noemi', 'dario'], nando: ['nando', 'lina'], lina: ['nando', 'lina'], bea: ['vittorio', 'bea'] }[id]; return { avv: cop || [id], alleato: cop ? M.socio(S) : undefined, fondo: ['mirko', 'greta2'].includes(id) ? 'cemento' : 'terra', luogo: 'accademia', gente: 1, ora: S.ora === 'sera' ? 'sera' : 'giorno', sa: S.sa, giochi: 3 }; }
  // --- tocchi sulle pagine ---
  tocca(a, v) {
    const S = this.S, p = this.p; if (a === 'gl') return p.gloss(v); if (this.D) { const D = this.D; if (D.att) { if (a === 'scelta') { S.seg[D.att.o[+v][1]] = 1; D.att = null; this.p.riga(); return this.avanti(); } if (a === 'fare') { const f = D.scelte[+v][1]; this.D = null; p.chiudi(); return f(); } return; } if (this.now - (this.tD || 0) > .12) this.avanti(); return; }
    if (a === 'cap') { p.chiudi(); this.salva_(); return this.entra(); } if (a === 'chiudi') { p.chiudi(); this.dentro = 1; return; } if (a === 'campo') return this.gioca(); if (a === 'riprendi') return this.gioca(S.gara?.stato); if (a === 'inizia') return this.gioca(); if (a === 'avanti') { const f = this.poi; this.poi = null; p.chiudi(); return f?.(); }
    if (a === 'tab') return p.taccuino(S, this.tab = v, 1); if (a === 'vai') return this.viaggia(v); if (a === 'sfida') return this.carta(this.libera(v)); if (a === 'allena') return this.carta({ prova: v });
    if (a === 'continua') { p.chiudi(); return this.entra(); } if (a === 'dacapo') return p.conferma(); if (a === 'dacapo2') { this.S = M.nuovo(); this.m.id = null; this.mondo(); p.chiudi(); this.salva_(); return this.titolo(); }
    if (a === 'fine') { p.chiudi(); this.salva_(); const c = ['coppa', 'coppaD', 'trofeo', 'trofeoD'].filter(k => S.seg[k]).length; this.api.finish({ title: 'L’accademia', score: S.vinti * 100 + c * 500, stars: c > 2 ? 3 : c ? 2 : 1, stats: [['Partite vinte', S.vinti], ['Coppe', c + ' su 4']] }); }
  }
  luoghi() { const S = this.S, T = M.tappa(S), v = T?.viaggio, L = S.viste.filter(k => (k !== 'lago' && k !== 'riviera') || k === v); if (v && !L.includes(v)) L.push(v); return L; }
  apriMappa() { const S = this.S, T = M.tappa(S); this.m.o.via = []; this.p.mappa(this.luoghi().map(id => ({ id, nome: MAPPE[id].nome, img: this.m.mini(id, 260), qui: id === S.mappa, meta: T?.in === id && id !== S.mappa, chi: M.gente(S, id).slice(0, 3).map(q => chi(q.id).nome).join(', ') }))); }
  viaggia(id) { const S = this.S; this.p.chiudi(); if (id === S.mappa) return; let p; for (const k in MAPPE) for (const q of [...MAPPE[k].porte, ...(k === 'piazzale' ? M.extra(S) : [])]) if (q.a === id && (!p || k === 'piazzale')) p = q; this.passa({ a: id, px: p.px, py: p.py }); }
  // --- dito ---
  down(q) {
    if (this.G) return this.G.down(q); if (this.p.on) return; const b = this.ui.find(b => q.x >= b.x && q.x <= b.x + b.w && q.y >= b.y && q.y <= b.y + b.h); if (b) { this.suona('pluck', 64, .08, .25); return b.fn(); } if (this.m.sx === undefined) return; const m = this.m, z = m.chiSta(q.x, q.y); m.dito = { id: q.id, x: q.x, y: q.y, x0: q.x, y0: q.y, t: 0, da: this.now }; if (z) { m.dito.su = z; return; } const [x, y] = m.aS(q.x, q.y); m.va(m.o, ...this.versoPorta(x, y));
  }
  versoPorta(x, y) { for (const p of this.porte()) if (x > p.x - .3 && x < p.x + p.w + .3 && y < p.y + p.h + .4 && y > p.y - (p.y > 3 && p.w >= 1 ? 1.900 : .4)) return [p.x + p.w / 2, p.y + p.h / 2]; return [x, y]; }
  move(q) { if (this.G) return this.G.move(q); const d = this.m.dito; if (!d || d.id !== q.id) return; d.x = q.x; d.y = q.y; if (Math.hypot(q.x - d.x0, q.y - d.y0) > 14) { d.tieni = 1; d.su = null; } }
  up(q) { if (this.G) return this.G.up(q); const m = this.m, d = m.dito; if (!d || d.id !== q.id) return; m.dito = null; if (this.p.on) return; if (d.tieni) { m.o.via = m.o.via?.slice(0, 1).map(p => { const k = Math.min(1, .5 / (Math.hypot(p[0] - m.o.x, p[1] - m.o.y) || 1)); return [m.o.x + (p[0] - m.o.x) * k, m.o.y + (p[1] - m.o.y) * k]; }) || []; return; } if (d.su) { const z = d.su; m.vicino(z, () => { m.o.via = []; if (!this.p.on && !this.G) this.parlaCon(z); }); } }
  cancel() { this.m.dito = null; this.G?.cancel?.(); }
  resize() { this.G?.resize?.(); this.m.cam = null; }
  versoMeta() { const S = this.S, me = M.meta(S), m = this.m; if (!me) { this.tab = 'persone'; return this.p.taccuino(S, 'persone', 1); } if (me.chi) { const z = m.gente.find(q => q.id === me.chi); if (z) m.vicino(z, () => { m.o.via = []; if (!this.p.on && !this.G) this.parlaCon(z); }); } else m.va(m.o, me.x, me.y); }
  // --- ogni istante ---
  frame(now) {
    const dt = clamp(now - this.now, 0, .05); this.now = now; if (this.p.tipo !== 'p') this.S.min += dt; if (this.G) { this.G.frame(now); this.ui = this.G?.ui || []; if (this.dopoG) { const f = this.dopoG; this.dopoG = null; f(); } return; }
    const S = this.S, m = this.m, fermi = !!this.p.on; this.ui = []; if (this.p.tipo === 'p') return; if (this.p.tipo === 'c') { this.tC = (this.tC || 0) + dt; if (this.tC > 3.2) { this.tC = 0; this.tocca('cap'); } return; } this.tC = 0;
    m.passa(dt, fermi); const P = this.porte(), me = M.meta(S), T = M.tappa(S), o = m.o; m.disegnaMondo(dt, fermi ? null : me, P, fermi); if (fermi) return; o.es = 'calmo'; this.barre(T);
    this.tS = (this.tS ?? 4) - dt; if (this.tS < 0) this.salva_(); const p = P.find(p => o.x > p.x - .15 && o.x < p.x + p.w + .15 && o.y > p.y - .1 && o.y < p.y + p.h + .3); if (!p) this.dentro = 0; else if (!this.dentro) return this.passa(p); if (me?.punto && Math.hypot(me.x - o.x, me.y - o.y) < .9) { o.via = []; this.parti(T); }
  }
  barre(T) {
    const g = this.api.g, { W, H } = this.api, S = this.S, w = W - 66, t = T ? T.ob : 'La storia è finita. Sfide e allenamenti restano aperti'; g.fillStyle = '#0d2526e8'; g.beginPath(); g.roundRect(6, 5, w, 47, 11); g.fill(); g.fillStyle = '#ffc233'; g.beginPath(); g.moveTo(17, 18); g.lineTo(31, 28.500); g.lineTo(17, 39); g.fill(); g.font = '700 16px Body, sans-serif'; const L = []; let r = ''; for (const p of t.split(' ')) { if (g.measureText(r + p).width > w - 52) { L.push(r.trim()); r = ''; } r += p + ' '; } L.push(r.trim()); L.slice(0, 2).forEach((s, i) => text(g, s, 42, 29 + (L.length > 1 ? i * 19 - 9 : 0), L.length > 1 ? 15.500 : 17, '#f6ecd6', 'left', 700)); this.ui.push({ x: 6, y: 5, w, h: 47, fn: () => this.versoMeta() });
    const bw = Math.min(190, (W - 30) / 2), y = H - 62; [['Mappa', () => this.apriMappa()], ['Taccuino', () => { this.m.o.via = []; this.p.taccuino(S, this.tab ||= 'persone', 1); }]].forEach(([n, fn], i) => { const x = W / 2 + (i ? 5 : -5 - bw); g.fillStyle = '#0d2526e8'; g.beginPath(); g.roundRect(x, y, bw, 52, 12); g.fill(); g.strokeStyle = '#2a5a5b'; g.lineWidth = 2; g.stroke(); g.strokeStyle = '#ffc233'; g.lineWidth = 2.500; g.lineJoin = 'round'; g.beginPath(); if (i) { g.roundRect(x + 18, y + 14, 19, 24, 3); g.moveTo(x + 23, y + 14); g.lineTo(x + 23, y + 38); g.moveTo(x + 27, y + 21); g.lineTo(x + 33, y + 21); g.moveTo(x + 27, y + 27); g.lineTo(x + 33, y + 27); } else { g.moveTo(x + 15, y + 17); g.lineTo(x + 24, y + 14); g.lineTo(x + 33, y + 18); g.lineTo(x + 42, y + 15); g.lineTo(x + 42, y + 35); g.lineTo(x + 33, y + 38); g.lineTo(x + 24, y + 34); g.lineTo(x + 15, y + 37); g.closePath(); g.moveTo(x + 24, y + 14); g.lineTo(x + 24, y + 34); g.moveTo(x + 33, y + 18); g.lineTo(x + 33, y + 38); } g.stroke(); text(g, n, x + bw / 2 + 18, y + 27, 22, '#f6ecd6'); this.ui.push({ x, y, w: bw, h: 52, fn }); });
  }
  // salta a una tappa (solo per le prove)
  _vai(id, x, y, mappa) { const S = this.S = M.nuovo(); for (let i = 0; i < 90 && M.tappa(S) && M.tappa(S).id !== id; i++) { if (S.t === 24) S.seg.conTobia = 1; M.avanza(S); } S.capV = M.cap(S); S.mappa = mappa || M.tappa(S)?.in || S.mappa; S.x = x ?? 5; S.y = y ?? 5; this.D = null; this.p.chiudi(); this.m.id = null; this.mondo(); }
  // gioca da solo (prove automatiche)
  demo() { if (this.G) { this.G.auto ||= this.o_.prova ? 1 : 'legge'; return; } if (this.now - (this.tB || 0) < .3) return; this.tB = this.now; const p = this.p; if (this.D) return this.D.att ? this.tocca(this.D.att === 1 ? 'fare' : 'scelta', this.D.att === 1 ? this.D.scelte.length - 1 : 0) : this.tocca('avanti'); if (p.tipo === 'c') return this.tocca('cap'); if (p.on) { const b = p.el.querySelector('.giu_ [data-a]'); return this.tocca(b?.dataset.a); } if (!this.m.o.via?.length && this.m.sx !== undefined) this.versoMeta(); }
  stop() { this.G?.stop?.(); this.salva_(); this.p.via(); this.bus?.disconnect?.(); }
}
