import { Base, clamp, text } from '../../js/base.js';
import { font, TAU } from '../../js/util.js';
import { rumore } from '../../js/rumori.js';
import { Mondo, RT, DURATA, PARTE, giro } from './mondo.js';
import { CARATTERI } from './personaggi.js';
import { PROVE } from './testa.js';
import { MAPPE } from './mappe.js';
import { contorno } from './terra.js';
import { Comando } from './comando.js';
import { Camera } from './camera.js';
import { Classifica } from './classifica.js';
import { volto, pronti, misto } from './volti.js';
import { Foglio, Q, Piantina, strada, scia, pedina, EMBLEMI, TAVOLO } from './disegni.js';
import { ASPETTI, COLORI, CONTI, vuoto, aperto, prossimo, nome, nuovi } from './aspetti.js';
const { sin, cos, min, max, abs, hypot, floor, round, random, ceil } = Math;
const pc = q => (q * 100).toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%', num = n => round(n).toLocaleString('it-IT'), BLU = '#182230';
const ROSSA = '#d9483b', AZZURRA = '#2f7fc1', STELLE = [[600, 1400, 2800], [550, 1300, 2600], [450, 1100, 2200]];
const chiave = o => 'partita:' + Object.entries(o).filter(x => x[0] !== 'vista').map(x => x[1]).join('/');
export default class extends Base {
  constructor(api) {
    super(api); const a = api.load('aspetti'), v = vuoto(); this.asp = a ? { su: { ...v.su, ...a.su }, conti: { ...v.conti, ...a.conti } } : v; this.K = chiave(api.opt); this.com = new Comando(api.opt.vista === 'indica' ? 'indica' : 'trascina'); this.cam = new Camera(); this.cla = new Classifica(); this.onde = []; this.sfumi = []; this.tagli_ = []; this.avvisi = []; this.voli = []; this.t0 = 0; this.fase = 'pronti'; this.salvo = 0; this.accumulo = 0; this.salti = new Map(); this.lampo = 0; this.fatti = 0; this.nuoviAsp = [];
    const s = api.load(this.K); try { this.M = s ? Mondo.riprendi(s) : null; } catch { this.M = null; } this.ripresa = !!this.M; if (!this.M) { const o = api.opt; this.M = new Mondo({ modo: o.modo, lv: this.lv, mappa: o.mappa === 'caso' ? Object.keys(MAPPE)[floor(random() * 5)] : o.mappa, seme: floor(random() * 1e9) }); }
    this.squadre = this.M.modo === 'squadre'; this.tinte(); this.foglio = new Foglio(this.M.T, this.col); this.pianta = new Piantina(this.M.T, this.col); pronti(this.M.P.filter(p => p.k >= 0).map(p => CARATTERI[p.k])); this.resize(); this.cam.salta(this.M.io.x, this.M.io.y); this.cam.k = this.zoom(); this.contati = { tagli: this.M.io.tagli, presi: this.M.io.presi };
  }
  // colori per proprietario: con le squadre due soli, altrimenti uno a testa
  tinte() { const io = { c: COLORI[this.asp.su.colore][0], m: ASPETTI.motivo.v[this.asp.su.motivo] }; this.mioC = io.c; if (this.squadre) this.col = [null, { ...io, c: io.c }, { c: AZZURRA, m: 'righe' }]; else { this.col = [null]; for (const p of this.M.P) this.col[p.t] = p.k < 0 ? io : { c: CARATTERI[p.k].c, m: CARATTERI[p.k].m }; } if (this.foglio) { this.foglio.tinte = this.col; this.foglio.tutto(); this.pianta = new Piantina(this.M.T, this.col); } }
  tinta(p) { return this.col[p.t].c; } // della sua squadra
  nomeDi(p) { return p.k < 0 ? 'Tu' : CARATTERI[p.k].nome; }
  suoC(p) { return p.k < 0 ? this.mioC : CARATTERI[p.k].c; }
  resize() { if (!this.cam) return; this.com.annulla(); this.cam.misura(this.W, this.H); this.dpr = min(globalThis.devicePixelRatio || 1, 2); this.foglio?.misura(clamp(round(this.cam.base * this.dpr), 7, 14)); }
  zoom() { return 1 - .22 * clamp(this.M.quota(this.M.io.t) / .4, 0, 1); }
  // ---------- salvare, uscire
  salva_() { if (this.fase === 'gioco' && !this.M.fine) this.api.save(this.K, this.M.salva()); }
  cancel() { this.com.annulla(); this.salva_(); if (this.fase === 'gioco' && !this.M.fine && !this.pilota) this.fase = 'pronti', this.ripresa = true; super.cancel(); }
  close() { this.com.annulla(); this.salva_(); if (!this.contata) this.conta(); this.foglio.r.clear(); this.foglio.libere.length = 0; }
  // i conti per gli aspetti: solo la differenza da quando si è aperta questa partita
  conta(fine) { if (this.contata || this.fatti < 5) return; this.contata = true; const C = this.asp.conti, p = this.M.io, prima = { ...C }; if (fine) C.partite++; C.tagli += p.tagli - this.contati.tagli; C.fogli = round((C.fogli + (p.presi - this.contati.presi) / this.M.T.tot) * 100) / 100; C.grande = max(C.grande, round((this.grande || 0) * 1000) / 10); if (fine && this.vinta) C.primi++; this.nuoviAsp = nuovi(prima, C); this.api.save('aspetti', this.asp); }
  // ---------- il dito
  touch(p) { if (this.over) return; if (this.fase === 'pronti') { this.fase = 'gioco'; this.ripresa = false; this.com.giu(p); rumore('passo', .6, 1.4); return; } const io = this.M.io; if (!io.vivo && !this.M.fine && this.t0 > (this.cadutoA || 0) + .7) io.rinasce = min(io.rinasce, this.M.t + .02); if (this.M.fine && this.t0 > (this.finitoA || 0) + .6) this.finitoA = -9; this.com.giu(p); }
  move(p) { this.com.muovi(p); } lift(p) { this.com.su(p); }
  demo() { if (this.fase === 'pronti') this.fase = 'gioco'; if (!this.pilota) { const p = this.M.io; this.pilota = PROVE.bravo(p, 7); this.pilota.nata(); p.testa = this.pilota; } }
  // ---------- fotogramma
  frame(now) {
    this.begin(now, TAVOLO); this.t0 += this.dt; const M = this.M, io = M.io, C = this.cam, g = this.g;
    if (this.fase === 'gioco' && !M.fine) { const d = this.com.direzione(C.X(io.x), C.Y(io.y)); if (d !== null && !this.pilota) io.mira = d; this.fatti += this.dt; this.accumulo += this.dt; while (this.accumulo > 1 / 120) { M.passo(1 / 60); this.accumulo -= 1 / 60; if (M.fine) break; } this.eventi(); if (this.t0 > this.salvo) { this.salvo = this.t0 + 4; this.salva_(); } this.orologio(); }
    this.punti(); this.segui(); this.scena(g); if (this.fase === 'pronti') { g.fillStyle = 'rgba(24,34,48,.24)'; g.fillRect(0, 0, this.W, this.H); } this.cruscotto(g); if (this.fase === 'pronti') this.avvio(g); if (M.fine) this.chiusura(); this.fx.draw(g, now);
  }
  punti() { const M = this.M, p = M.io; this.score = M.modo === 'sempre' ? round(p.presi / 12) + p.tagli * 60 + M.fogli * 1500 : round((M.modo === 'tutto' ? (M.fine?.pieno ? 1 : p.max) : M.quota(p.t)) * 1000); }
  segui() {
    const M = this.M, p = M.io, C = this.cam; let x = p.x, y = p.y, a = [cos(p.a) * 5, sin(p.a) * 5], l = 9; if (!p.vivo) { a = [0, 0]; const k = M.P[p.da]; if (this.t0 > (this.cadutoA || 0) + .9 && k && k !== p && k.vivo) { x = k.x; y = k.y; } l = 3.4; } else if (this.t0 < (this.natoA || 0) + .6) l = 6;
    // vicino al bordo la vista resta sul foglio: del tavolo attorno se ne vede poco
    const q = C.riquadro, mx = min(M.n / 2, (q[2] - q[0]) * .3), my = min(M.n / 2, (q[3] - q[1]) * .32); x = clamp(x + a[0], mx, M.n - mx) - a[0]; y = clamp(y + a[1], my, M.n - my) - a[1]; C.segui(x, y, this.dt, { avanti: a, k: this.zoom(), lesto: l });
  }
  // ultimi secondi e sorpassi
  orologio() { const M = this.M; if (M.modo === 'tempo' || M.modo === 'squadre') { const s = ceil(DURATA - M.t); if (s !== this.ultimoS) { this.ultimoS = s; if (s <= 10 && s > 0) rumore('tic', .8, s <= 3 ? 1.4 : 1); if (s === 30) this.avviso('Ultimi 30 secondi'); } } }
  avviso(s, c, v) { this.avvisi.push({ s, c, v, l: 2.6, m: 2.6 }); if (this.avvisi.length > 2) this.avvisi.shift(); }
  // che cosa è successo: suoni, onde di colore, facce, scritte
  eventi() {
    const M = this.M, C = this.cam, io = M.io; for (const e of M.ev) {
      const p = e.p, vis = e.x !== undefined && C.vede(e.x, e.y, 6), mio = p === io, d = e.x === undefined ? 99 : hypot(e.x - io.x, e.y - io.y), vol = clamp(1 - d / 55, 0, 1);
      if (e.t === 'esce') { if (mio) rumore('lama', .35, .7); }
      else if (e.t === 'chiude') {
        if (e.n) { if (vis || mio) this.onda(e.celle, this.col[p.t], e.x, e.y, e.box, .34 + min(.3, e.n / 6000)); else this.foglio.sporca(e.celle); }
        if (mio && e.n) { const q = e.n / M.T.tot; this.grande = max(this.grande || 0, q); this.salti.set(p.id, 1); const nota = clamp(q * 14, 0, 1); rumore('potere', .3 + nota * .4, .8 + nota * .9); this.after(.09, () => rumore('preso', .25 + nota * .3, .6 + nota * .8)); if (q > .02) this.after(.2, () => rumore('preso', .35, 1 + nota)); this.api.buzz(12 + round(nota * 40)); if (q > .05) C.colpo(.35); if (q >= .002) this.voli.push({ s: '+' + pc(q), x: e.x, y: e.y - 6, px: 20 + min(16, q * 260), l: 1.2 }); }
        else if (vis && e.n > 80) rumore('preso', .1 * vol, .5);
        if (!mio && !M.amici(p, io) && e.da[io.t] > 40) { const q = e.da[io.t] / M.T.tot; this.salti.set(p.id, .6); if (q > .004) { this.avviso(`${this.nomeDi(p)} ti prende il ${pc(q)}`, this.suoC(p), p); rumore('guaio', .35, 1.5); this.api.buzz(30); } }
      }
      else if (e.t === 'nasce') { if (vis || mio) this.onda(e.celle, this.col[p.t], e.x, e.y, null, .3); else this.foglio.sporca(e.celle); if (mio) { this.natoA = this.t0; rumore('potere', .4, .7); } }
      else if (e.t === 'cade') {
        this.foglio.sporca(e.celle); if (vis || mio) { this.sfuma(e); C.colpo(mio ? .9 : e.da === io ? .5 : .15); for (let i = 0; i < 1; i++) this.fx.burst(C.X(e.x), C.Y(e.y), this.suoC(p), 18, 260); }
        if (mio) { this.cadutoA = this.t0; this.colpevole = e; this.com.annulla(); rumore('lama', 1, .8); rumore('guaio', .9); this.api.buzz(140); this.lampo = 1; }
        else if (e.da === io) { this.salti.set(0, 1); rumore('lama', 1, 1.3); rumore('ferro', .6, 1.2); this.after(.12, () => rumore('moneta', .7)); this.api.buzz(50); this.avviso(e.modo === 'chiuso' ? `${this.nomeDi(p)} ${M.modo === 'tutto' ? 'non rientra più' : 'non ha più foglio'}` : M.modo === 'tutto' ? `${this.nomeDi(p)} non rientra più` : `Hai tagliato ${this.nomeDi(p)}`, this.suoC(p), p); } else if (vis) rumore('lama', .4 * vol, .9);
      }
      else if (e.t === 'foglio') { this.foglio.tutto(); this.onde.length = 0; this.avviso('Foglio intero! Se ne apre uno nuovo'); rumore('potere', .8, 1.4); }
    } M.ev.length = 0;
  }
  // il colore nuovo si allarga in cerchio da dove la scia si è chiusa; il foglio sotto resta com'era finché l'onda non è passata
  onda(celle, c, x, y, box, dura) {
    const M = this.M, n = M.n, V = this.cam.riquadro, S = new Set(); const a = max(0, floor(V[0] - 14)), b = max(0, floor(V[1] - 14)), w = min(n, ceil(V[2] + 14)) - a, h = min(n, ceil(V[3] + 14)) - b, m = this.masc ||= new Uint8Array(n * n); let r = 4; for (const i of celle) { m[i] = 1; const X = i % n, Y = i / n | 0; if (X >= a && X < a + w && Y >= b && Y < b + h) r = max(r, (X - x) ** 2 + (Y - y) ** 2); const k = floor(Y / Q) * this.foglio.K + floor(X / Q); S.add(k); } r = Math.sqrt(r) + 3; const p = strada(contorno(n, i => m[i], a, b, w, h)); for (const i of celle) m[i] = 0; this.onde.push({ p, c: c.c, x, y, r, l: 0, d: dura, celle, S });
  }
  sfuma(e) { const M = this.M, n = M.n, V = this.cam.riquadro, a = max(0, floor(V[0] - 10)), b = max(0, floor(V[1] - 10)), m = this.masc ||= new Uint8Array(n * n); for (const i of e.celle) m[i] = 1; const p = e.celle.length ? strada(contorno(n, i => m[i], a, b, min(n, ceil(V[2] + 10)) - a, min(n, ceil(V[3] + 10)) - b)) : null; for (const i of e.celle) m[i] = 0; this.sfumi.push({ p, c: this.tinta(e.p), l: 0, scia: { tx: e.tx, ty: e.ty, x: e.x, y: e.y, box: [0, 0, 999, 999] }, x: e.x, y: e.y, chi: e.p, taglio: e.modo === 'scia' }); }
  // l'espressione di chi è guidato dal telefono
  volto(p) { return volto(CARATTERI[p.k], p.vivo ? p.testa?.umore || 'calmo' : 'triste') || volto(CARATTERI[p.k]); }
  scena(g) {
    const M = this.M, C = this.cam, io = M.io, dt = this.dt; this.foglio.disegna(g, C, this.dpr, this.pianta, io.vivo ? io.a : undefined, dt > .024 ? 3 : 5); g.save(); C.mondo(g);
    for (const s of this.sfumi) { s.l += dt; const k = s.l / .7; if (s.p) { g.globalAlpha = max(0, 1 - k); g.fillStyle = s.c; g.fill(s.p); } g.globalAlpha = max(0, 1 - k); scia(g, s.scia, s.c, '', C); g.globalAlpha = 1; } this.sfumi = this.sfumi.filter(s => s.l < .7);
    for (const o of this.onde) {
      o.l += dt; const k = min(1, o.l / o.d), e = 1 - (1 - k) ** 2, R = o.r * e; if (k >= 1 && !o.via) { o.via = 1; this.foglio.sporca(o.celle); } g.save(); if (k < 1) { g.beginPath(); g.arc(o.x, o.y, R, 0, TAU); g.clip(); } const su = (1 - k) * 1.1; g.translate(0, .72); g.fillStyle = misto(o.c, -.3); g.fill(o.p); g.translate(0, -.72 - su); g.fillStyle = o.c; g.fill(o.p); if (k < 1) { g.globalAlpha = .55 * (1 - k); g.fillStyle = '#fff'; g.fill(o.p); g.globalAlpha = .9 * (1 - k); g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.beginPath(); g.arc(o.x, o.y, max(.1, R - .8), 0, TAU); g.save(); g.clip(o.p); g.stroke(); g.restore(); } g.globalAlpha = 1; g.restore();
    } this.onde = this.onde.filter(o => o.l < o.d || !this.foglio.pulito(o.S) && o.l < o.d + .5);
    const tipo = ASPETTI.scia.v[this.asp.su.scia]; for (const p of M.P) if (p.vivo && p !== io) scia(g, p, this.squadre ? this.tinta(p) : this.suoC(p), this.squadre && p.t === io.t ? 'cucitura' : '', C); if (io.vivo) scia(g, io, this.mioC, tipo, C);
    g.restore(); const z = C.z, r = 2.35 * z;
    for (const [k, v] of this.salti) { const q = v - dt * 3; if (q <= 0) this.salti.delete(k); else this.salti.set(k, q); }
    for (const p of M.P) { if (!p.vivo || p === io || !C.vede(p.x, p.y, 5)) continue; const x = C.X(p.x), y = C.Y(p.y), c = this.squadre ? this.tinta(p) : this.suoC(p); pedina(g, x, y, r * .98, { a: p.a, c, volto: this.volto(p), salto: sin((this.salti.get(p.id) || 0) * Math.PI) }); if (p.testa?.ira?.t > 0 && p.testa.ira.chi === 0) this.rabbia(x + r * .95, y - r * .95); this.etichetta(this.nomeDi(p), x, y + r * 1.55 + 5, misto(this.suoC(p), .55)); }
    if (io.vivo) pedina(g, C.X(io.x), C.Y(io.y), r * 1.04, { a: io.a, c: this.mioC, io: 1, emblema: ASPETTI.pedina.v[this.asp.su.pedina], salto: sin((this.salti.get(0) || 0) * Math.PI) });
    if (io.vivo && io.tx.length) this.pericolo(g); if (!io.vivo && this.colpevole && this.t0 < this.cadutoA + 1.1) { const e = this.colpevole, x = C.X(e.x), y = C.Y(e.y); g.strokeStyle = '#fff'; g.lineWidth = 7; g.lineCap = 'round'; const l = 15; for (const [w, c] of [[9, BLU], [5, '#fff']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x - l, y - l); g.lineTo(x + l, y + l); g.moveTo(x + l, y - l); g.lineTo(x - l, y + l); g.stroke(); } g.lineCap = 'butt'; }
    for (const v of this.voli) { v.l -= dt; v.y -= dt * 5; g.globalAlpha = clamp(v.l * 3, 0, 1); this.scritta(v.s, C.X(v.x), C.Y(v.y), v.px); } g.globalAlpha = 1; this.voli = this.voli.filter(v => v.l > 0);
    if (this.lampo > 0) { this.lampo -= dt * 2.2; g.fillStyle = `rgba(200,40,30,${max(0, this.lampo) * .3})`; g.fillRect(0, 0, this.W, this.H); }
  }
  etichetta(s, x, y, c) { const g = this.g; g.font = font(14, 700); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 3.5; g.lineJoin = 'round'; g.strokeStyle = BLU; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); }
  rabbia(x, y) { const g = this.g; g.fillStyle = '#e2382b'; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#fff'; g.fillRect(x - 1.2, y - 5, 2.4, 6); g.fillRect(x - 1.2, y + 2.6, 2.4, 2.4); }
  // chi sta arrivando sulla mia scia da fuori dello schermo si annuncia sul bordo, con la sua faccia
  pericolo(g) {
    const M = this.M, C = this.cam, io = M.io, W = this.W, H = this.H; for (const p of M.P) { if (p === io || !p.vivo || M.amici(p, io) || C.vede(p.x, p.y, -1)) continue; let d = 1e9; for (let i = 0; i < io.tx.length; i += 3) d = min(d, hypot(io.tx[i] - p.x, io.ty[i] - p.y)); if (d > 26) continue; const x = C.X(p.x), y = C.Y(p.y), X = clamp(x, 22, W - 22), Y = clamp(y, H > W ? 150 : 24, H - 24), a = Math.atan2(y - Y, x - X); g.save(); g.translate(X, Y); g.fillStyle = this.squadre ? this.tinta(p) : this.suoC(p); g.beginPath(); g.arc(0, 0, 16, 0, TAU); g.fill(); g.rotate(a); g.beginPath(); g.moveTo(12, -9); g.lineTo(23, 0); g.lineTo(12, 9); g.fill(); g.rotate(-a); const v = this.volto(p); if (v) g.drawImage(v, -14, -14, 28, 28); g.restore(); }
  }
  // ---------- quello che si legge
  cruscotto(g) {
    const M = this.M, W = this.W, H = this.H, io = M.io, or = W > H, contorna = (s, x, y, px, c, al = 'center') => { g.font = font(px); g.textAlign = al; g.textBaseline = 'middle'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = BLU; g.strokeText(s, x, y); text(g, s, x, y, px, c, al); };
    const faccia = p => (g, x, y, r) => { if (p.k < 0) pedina(g, x, y, r * .92, { c: this.mioC, io: 1, emblema: ASPETTI.pedina.v[this.asp.su.pedina] }); else { g.fillStyle = this.suoC(p); g.beginPath(); g.arc(x, y, r + .8, 0, TAU); g.fill(); const v = this.volto(p); if (v) g.drawImage(v, x - r, y - r, r * 2, r * 2); } };
    const righe = M.classifica().filter(c => M.modo !== 'tutto' || c.L.some(p => p.vivo || p.rinasce < 1e9)).map(c => ({ id: c.t, nome: this.squadre ? c.t === io.t ? 'Voi' : 'Loro' : this.nomeDi(c.L[0]), c: c.L[0].k < 0 && !this.squadre ? '#fff' : misto(this.col[c.t].c, .5), q: pc(c.q), io: c.t === io.t, giu: c.L.every(p => !p.vivo), volti: c.L.map(faccia) })); this.posto = righe.findIndex(r => r.io) + 1; const lw = this.squadre ? 178 : 152; this.cla.disegna(g, righe, 8, 8, lw, this.dt, or ? 5 : 4);
    
    if (this.fase === 'pronti' && !this.ripresa || this.fase === 'pronti' && or) return; const cx = or ? W / 2 : (8 + lw + W - 58) / 2; contorna(M.modo === 'sempre' ? num(this.score) : pc(M.quota(io.t)), cx, 27, M.modo === 'sempre' ? 27 : 28, '#fff');
    if (M.modo === 'tempo' || M.modo === 'squadre') { const s = max(0, ceil(DURATA - M.t)); contorna(`${floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, cx, 57, s <= 10 ? 24 : 20, s <= 10 && this.t0 % 1 < .5 ? '#ffb39c' : '#ffe08a'); } if (M.modo === 'sempre') contorna('punti', cx, 53, 15, '#ffe08a'); else if (M.vite) { const py = this.squadre ? 84 : 58; for (let i = 0; i < M.vite; i++) pedina(g, cx + (i - (M.vite - 1) / 2) * 23, py, 8.5, { c: this.mioC, io: 1, emblema: ASPETTI.pedina.v[this.asp.su.pedina] }); }
    if (this.fase !== 'pronti') { const l = or ? 78 : 82, x = W - l - 10, y = H - l - 10, sotto = M.P.some(p => p.vivo && this.cam.X(p.x) > x - 14 && this.cam.X(p.x) < W + 14 && this.cam.Y(p.y) > y - 14 && this.cam.Y(p.y) < H + 14); this.velo = (this.velo ?? 1) + ((sotto ? .35 : 1) - (this.velo ?? 1)) * min(1, this.dt * 8); g.globalAlpha = this.velo; g.fillStyle = 'rgba(24,34,48,.55)'; g.beginPath(); g.roundRect(x - 4, y - 4, l + 8, l + 8, 12); g.fill(); g.globalAlpha = .92 * this.velo; this.pianta.disegna(g, x, y, l, this.t0); g.globalAlpha = this.velo; for (const p of M.P) if (p.vivo) { const k = l / M.n, X = x + p.x * k, Y = y + p.y * k; g.fillStyle = BLU; g.beginPath(); g.arc(X, Y, p === io ? 5 : 3, 0, TAU); g.fill(); g.fillStyle = p === io ? '#fff' : misto(this.suoC(p), .25); g.beginPath(); g.arc(X, Y, p === io ? 3.6 : 2, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    const d = this.com.d; if (d && this.com.modo === 'trascina' && this.fase === 'gioco') { g.fillStyle = 'rgba(24,34,48,.16)'; g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(d.x0, d.y0, 30, 0, TAU); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(d.x, d.y, 15, 0, TAU); g.fill(); }
    const v = this.avvisi[0]; if (v && io.vivo && !M.fine) { v.l -= this.dt; if (v.l <= 0) this.avvisi.shift(); else this.nastro(v, or); } if (!io.vivo && !M.fine) this.caduto(g, or);
  }
  nastro(v, or) { const g = this.g, W = this.W; g.font = font(15, 700); const f = v.v ? 34 : 0, w = min(W - 24, g.measureText(v.s).width + 28 + f), x = (W - w) / 2, y = (or ? this.squadre ? 102 : 82 : this.squadre ? 138 : 128) - max(0, v.l - v.m + .16) * 90; g.globalAlpha = min(1, v.l * 4); g.fillStyle = 'rgba(24,34,48,.86)'; g.beginPath(); g.roundRect(x, y, w, 34, 17); g.fill(); if (v.v) { const t = this.volto(v.v); g.fillStyle = v.c; g.beginPath(); g.arc(x + 19, y + 17, 14, 0, TAU); g.fill(); if (t) g.drawImage(t, x + 6, y + 4, 26, 26); } text(g, v.s, x + f + (w - f) / 2 + (f ? 2 : 0), y + 18, 15, '#fff', 'center', w - f - 20, 700); g.globalAlpha = 1; }
  // chi mi ha tagliato, in grande, con la sua faccia
  caduto(g, or) {
    const M = this.M, io = M.io, e = this.colpevole, W = this.W, H = this.H; const k = clamp((this.t0 - (this.cadutoA || 0) - .45) * 5, 0, 1); if (k <= 0) return; const w = min(W - 32, 300), h = 96, x = (W - w) / 2, y = (or ? H - h - 14 : H * .68) + (1 - k) * 40; g.globalAlpha = k; g.fillStyle = 'rgba(24,34,48,.92)'; g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill();
    const [a, b] = e ? this.testi(e) : ['', 'Si rientra'], c = e?.da && e.da !== io ? this.suoC(e.da) : this.mioC; if (e?.da && e.da.k >= 0) { g.fillStyle = c; g.beginPath(); g.arc(x + 48, y + h / 2, 37, 0, TAU); g.fill(); const v = volto(CARATTERI[e.da.k], 'ride') || this.volto(e.da); if (v) g.drawImage(v, x + 14, y + h / 2 - 34, 68, 68); } else pedina(g, x + 48, y + h / 2 - 3, 28, { c: this.mioC, io: 1, emblema: ASPETTI.pedina.v[this.asp.su.pedina] });
    const giu = M.fine ? 10 : 0; text(g, a, x + 96, y + 25 + giu, 20, misto(c, .5), 'left', w - 106, 800); text(g, b, x + 96, y + 49 + giu, 15, '#fff', 'left', w - 106, 700); if (!M.fine) { const q = clamp((io.rinasce - M.t) / io.attesa, 0, 1); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(x + 96, y + 74, w - 116, 6, 3); g.fill(); g.fillStyle = '#ffe08a'; g.beginPath(); g.roundRect(x + 96, y + 74, max(6, (w - 116) * (1 - q)), 6, 3); g.fill(); } g.globalAlpha = 1;
  }
  testi(e) { if (e.modo === 'sé') return ['La tua scia', 'Attraversarla fa cadere']; const n = this.nomeDi(e.da); return [n, e.modo === 'scia' ? 'ha tagliato la tua scia' : e.modo === 'testa' ? 'e tu: scontro di testa' : 'ha preso tutto il tuo foglio']; }
  // la stessa cosa in poche parole, per i conti finali
  causa(e) { const n = e.da && this.nomeDi(e.da); return e.modo === 'sé' ? 'sulla tua scia' : e.modo === 'scia' ? 'taglio di ' + n : e.modo === 'testa' ? 'scontro con ' + n : 'foglio preso da ' + n; }
  // ---------- prima di partire: il foglio è già lì, fermo. Il primo tocco sul foglio parte; i quattro riquadri in basso cambiano solo l'aspetto
  avvio(g) {
    const W = this.W, H = this.H, or = W > H, M = this.M, O = this.asp, t = this.t0, io = M.io, C = this.cam;
    if (io.vivo) pedina(g, C.X(io.x), C.Y(io.y), 2.45 * C.z, { a: io.a, c: this.mioC, io: 1, emblema: ASPETTI.pedina.v[O.su.pedina], salto: .12 + .12 * sin(t * 3.4) });
    const cy = or ? H * .25 : H * .27, k = (t * .5) % 1, an = -.9 + sin(k * TAU) * 1.1, bx = W / 2, by = cy + (or ? 0 : 6); this.scritta(this.ripresa ? 'Trascina per riprendere' : this.com.modo === 'indica' ? 'Tocca dove vuoi andare' : 'Trascina il dito per partire', bx, by - 46, 21); if (this.com.modo === 'trascina') { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.5; g.fillStyle = 'rgba(24,34,48,.3)'; g.beginPath(); g.arc(bx, by, 24, 0, TAU); g.fill(); g.stroke(); } const X = bx + cos(an) * 20, Y = by + sin(an) * 20; g.fillStyle = '#fff'; g.beginPath(); g.arc(X, Y, 9, 0, TAU); g.fill(); g.strokeStyle = BLU; g.lineWidth = 2; g.stroke();
    const w = or ? 316 : min(W - 16, 420), x = or ? 8 : (W - w) / 2, hh = 126, y = H - hh - 10; g.fillStyle = 'rgba(24,34,48,.9)'; g.beginPath(); g.roundRect(x, y, w, hh, 16); g.fill(); const cw = (w - 20 - 18) / 4; ['colore', 'motivo', 'scia', 'pedina'].forEach((a, i) => { const bx = x + 10 + i * (cw + 6), by = y + 10; g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.roundRect(bx, by, cw, 74, 11); g.fill(); this.campione(g, a, bx + cw / 2, by + 29); text(g, ASPETTI[a].n, bx + cw / 2, by + 61, 14, '#fff', 'center', cw - 6, 700); const n = ASPETTI[a].v.filter((_, i) => aperto(O, a, i)).length; if (n < 2) this.lucchetto(bx + cw - 13, by + 14); this.ui.push({ x: bx, y: by, w: cw, h: 74, fn: () => this.cambia(a) }); });
    const q = prossimo(O), ty = y + hh - 23; if (q) { const v = q.v.toLocaleString('it-IT', { maximumFractionDigits: 1 }); text(g, `Prossimo: ${nome(q.k, q.i)}`, x + 14, ty - 5, 14, '#ffe08a', 'left', w - 28, 700); text(g, `${v} su ${q.n} ${CONTI[q.conto][q.n === 1 ? 1 : 0]}`, x + 14, ty + 12, 14, '#dfe6ee', 'left', w - 28, 600); } else text(g, 'Tutti gli aspetti sono aperti', x + w / 2, ty + 3, 15, '#ffe08a', 'center', w - 28, 700); this.ui.push({ x, y: y + 88, w, h: hh - 88, fn: () => { } });
  }
  scritta(s, x, y, px) { const g = this.g; g.font = font(px); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = BLU; g.strokeText(s, x, y); text(g, s, x, y, px, '#fff'); }
  cambia(a) { const O = this.asp, n = ASPETTI[a].v.length; let i = O.su[a]; do i = (i + 1) % n; while (!aperto(O, a, i)); if (i === O.su[a]) { rumore('vuoto', .7); return; } O.su[a] = i; this.api.save('aspetti', O); rumore('carica', .7, 1.3); this.tinte(); }
  campione(g, a, x, y) {
    const c = this.mioC, s = this.asp.su; if (a === 'pedina') return pedina(g, x, y - 1, 17, { c, io: 1, emblema: ASPETTI.pedina.v[s.pedina] }); if (a === 'scia') { g.save(); g.translate(x, y); g.scale(6, 6); const tx = [], ty = []; for (let i = 0; i < 11; i++) { tx.push(-4.4 + i * .8); ty.push(sin(i / 10 * TAU) * 1.3); } scia(g, { tx, ty, x: 4.4, y: 0, box: [-9, -9, 9, 9] }, c, ASPETTI.scia.v[s.scia], { riquadro: [-99, -99, 99, 99] }); g.restore(); return; }
    g.save(); g.translate(x, y); g.fillStyle = misto(c, -.35); g.beginPath(); g.roundRect(-22, -14, 44, 33, 9); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(-22, -18, 44, 33, 9); g.fill(); if (a === 'motivo') { g.clip(); g.scale(5.5, 5.5); const q = Foglio.motivo(g, ASPETTI.motivo.v[s.motivo], c); if (q) { g.fillStyle = q; g.fillRect(-5, -5, 10, 10); } } g.restore();
  }
  lucchetto(x, y) { const g = this.g; g.strokeStyle = '#ffe08a'; g.lineWidth = 1.8; g.beginPath(); g.arc(x, y - 2, 3.2, Math.PI, 0); g.stroke(); g.fillStyle = '#ffe08a'; g.beginPath(); g.roundRect(x - 5, y - 2, 10, 8, 2); g.fill(); }
  // ---------- la fine: si vede il foglio com'è rimasto, poi i conti. Un tocco anticipa
  chiusura() {
    const M = this.M, io = M.io, C = M.classifica(), posto = C.findIndex(c => c.t === io.t) + 1, F = M.fine; if (this.finitoA === undefined) { this.finitoA = this.t0; this.com.annulla(); this.api.save(this.K, null); this.vinta = M.vinta; if (F.soli) { const L = []; for (let i = 0; i < M.T.chi.length; i++) if (M.T.dai(i, io.t)) L.push(i); this.onda(L, this.col[io.t], io.x, io.y, null, 1.3); this.salti.set(0, 1); } rumore(this.vinta ? 'potere' : 'porta', .9, this.vinta ? 1.3 : 1); if (this.vinta) [.15, .3, .45].forEach((s, i) => this.after(s, () => rumore('preso', .5, .8 + i * .25))); this.titolo = F.pieno ? 'Il foglio è tutto tuo' : F.perso ? M.modo === 'sempre' ? 'Fine del foglio' : 'Finite le tue pedine' : this.squadre ? this.vinta ? 'Vince la tua squadra' : posto === 1 ? 'Troppo poco da te' : 'Vince l’altra squadra' : posto === 1 ? 'Primo posto' : `${posto}° posto su ${C.length}`; }
    if (F.perso && this.colpevole) this.caduto(this.g, this.W > this.H); else { const k = clamp((this.t0 - max(0, this.finitoA)) * 4, 0, 1); this.g.globalAlpha = k; this.scritta(this.titolo, this.W / 2, this.H * (this.W > this.H ? .29 : .33), min(34, this.W / 11)); this.g.globalAlpha = 1; } if (this.t0 < this.finitoA + (F.soli ? 2.6 : 2.2)) return;
    this.conta(true); const st = this.nuoviAsp.map(([k, i]) => ['Aspetto nuovo', nome(k, i)]); if (F.perso && this.colpevole) st.push(['Ultima caduta', this.causa(this.colpevole)]); if (M.modo !== 'sempre') st.push([this.squadre ? 'La tua squadra' : 'Il tuo foglio', pc(F.pieno ? 1 : M.modo === 'tutto' ? io.max : M.quota(io.t))]); else st.push(['Conquistato', pc(io.presi / M.T.tot)], ['Massimo insieme', pc(io.max)]); st.push(['Scie tagliate', io.tagli]); if (M.modo === 'tempo' || this.squadre) st.push(['Cadute', io.cadute]); st.push(['Chiusura più grande', pc(this.grande || 0)]); if (M.modo !== 'tempo' && !this.squadre) st.push(['Tempo', `${floor(M.t / 60)}:${String(floor(M.t % 60)).padStart(2, '0')}`]); if (this.squadre) st.push(['Preso da te', pc(io.presi / M.T.tot) + (posto === 1 && !this.vinta ? `, serve il ${PARTE * 100}%` : '')], ['L’altra squadra', pc(M.quota(2))]); else if (M.modo === 'tempo' && posto > 1) st.push(['Primo posto', `${this.nomeDi(C[0].L[0])}, ${pc(C[0].q)}`]);
    const q = M.quota(io.t), stelle = M.modo === 'tempo' ? posto === 1 ? 3 : posto === 2 ? 2 : posto === 3 ? 1 : 0 : this.squadre ? !this.vinta ? 0 : [.15, .25, .4].filter(x => io.presi / M.T.tot >= x).length : M.modo === 'tutto' ? F.pieno ? 3 : io.max >= .5 ? 2 : io.max >= .25 ? 1 : 0 : STELLE[this.lv].filter(x => this.score >= x).length; this.end(stelle, st, this.titolo);
  }
}
