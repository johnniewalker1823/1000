// Fuori servizio. L'albergo in albergo.js, le stanze in camere.js, i disegni in punti.js e quadri.js, la musica in banda.js, chi gioca da solo in robot.js, le misure in prova.mjs, le fonti in ELENCO.md.
import { Base, clamp } from '../../js/base.js';
import { rumore } from '../../js/rumori.js'; import { aggancia } from '../../js/passo.js';
import { nuovo, riprendi, STANZE, GIOCHI, VUOTE, PIENO } from './camere.js';
import { Albergo, PORTE, CENTRO, LUNGO } from './albergo.js';
import { mano, giro as corridoio } from './robot.js';
import { Banda } from './banda.js';
import { FONDI, VIVE, DURATA, chiaveFondo, albergo, mobile, banco, colori, cornice, ALTO, SUOLO, LS, AS, GX, GY } from './quadri.js';
import { C64, foglio, R, bordo, T, D, largo, righe, fig } from './punti.js';
const { min, max, abs, sin, cos, floor, ceil, round, hypot, random, sign, PI } = Math;
const num = n => round(n).toLocaleString('it-IT'), STELLE = [[1500, 5000, 12000], [1200, 4500, 11000], [1000, 3500, 9000]], TUTTE = [...GIOCHI, ...VUOTE];
const ATTIMO = { ossi: 480, wafer: 60, polvere: 130, dischi: 170, invasori: 40, forchette: 30, cuscino: 30, soccorso: 40, muretto: 260 }, FASCIA = { palloncini: 38, pollaio: 60, strada: 5, invasori: 8, soccorso: 36, cuscino: 12, colli: 50, forchette: 8, muretto: 30,  mattoni: 10, bancone: 42,  ossi: 30, dischi: 66 }; // che striscia della stanza si vede nel quadro delle chiavi
const SUONI = { sparo: ['spillo', .5], scoppio: ['botto', .4, 1.7], sbuffo: ['spruzzo', .5, 1.2], crac: ['carica', .8, .8], briciole2: ['vetro', .5, .7], briciole: ['vetro', .5, .5], sbarco: ['botto', .7, .7], botta: ['pugno', .8], caduto: ['guaio', .45, 1.3], sfugge: ['fischio', .12, .5], sporco: ['spruzzo', .5, .5], squillo: ['allarme', .6, 1.7], infilza: ['lama', .7, 1.2], toc: ['colpo', .8, 1.3], sponda: ['tic', .5, .6], mattone: ['ferro', .4, .8], posa: ['tic', .3, .35], bacio: ['potere', .5, 1.6], presa: ['moneta', .5], lascia: ['salto', .5, .7], freccia: ['lama', .4], salto: ['salto', .6], spinta: ['pugno', .5, 1.3], beve: ['moneta', .6, .8], versa: ['spruzzo', .3, 1.5], sventola: ['spillo', .35, .6], cestino: ['ferro', .4, .5], attendi: ['vuoto', .8], vuotob: ['vuoto', .8, .7], bravo: ['potere', .6, 1.3], nuovo: ['potere', .7, 1.2], morte: ['guaio', .9], tempo: ['allarme', .5, .8] };
const COL = { scoppio: 7, sbuffo: 15, crac: 8, briciole2: 8, briciole: 8, mattone: 1, infilza: 7, bacio: 2, beve: 7, sbarco: 2, botta: 1, morte: 2 };

export default class extends Base {
  constructor(api) {
    super(api); this.dita = new Map(); this.prA = this.prB = false; this.trasc = 0; this.t0 = 0; this.parti = []; this.rec = api.load('stanze') || Object.fromEntries(Object.keys(api.load('record') || {}).map(k => [k, { p: 0, n: 0 }])); this.ferma = 0; this.quando = 0;
    this.mu = new Banda(this.A, api.opt.vista !== 'no'); this.allena = api.opt.modo === 'allena'; this.chiaveP = 'partita:' + this.lv; if (api.nuova) api.save(this.chiaveP, null);
    if (this.allena) { this.vista = 'chiavi'; this.giroA = 1; this.mu.vai('chiavi'); this.mini = new Map(); return; }
    const d = api.load(this.chiaveP); try { if (d?.A) { this.alb = new Albergo(this.lv, 0, d.A); this.vista = 'albergo'; if (d.v !== 2) { d.M = null; this.alb.punti = round(this.alb.punti / 300) * 10; } if (d.M && this.alb.stanza >= 0) { this.M = riprendi(d.M); this.vista = 'gioca'; } else if (this.alb.stanza >= 0) { this.alb.stanza = -1; } this.sosta = true; } } catch { this.alb = null; }
    if (!this.alb) { this.alb = new Albergo(this.lv, floor(random() * 1e9)); this.vista = 'albergo'; this.aiuto = 7; this.M = null; } this.mu.vai(this.vista === 'gioca' ? this.M.id : 'albergo');
  }
  // ---------- salvataggio
  tieni() { if (this.allena || !this.alb || this.compiuta || this.alb.vite <= 0) return; const via = o => { if (!o) return null; const q = {}; for (const k in o) if (k[0] !== '_' && k !== 'ev') q[k] = o[k]; return q; }, gioca = this.M && ['gioca', 'pronti'].includes(this.vista), A = via(this.alb); if (this.vista === 'esito' && this.M) { const c = new Albergo(this.lv, 0, JSON.parse(JSON.stringify(A))); c.esci(this.M.punti); this.api.save(this.chiaveP, { v: 2, A: via(c), M: null }); return; } if (!gioca) A.stanza = -1; this.api.save(this.chiaveP, { v: 2, A, M: gioca ? via(this.M) : null }); }
  close() { this.tieni(); this.mu.via(); }
  cancel() { super.cancel(); this.dita.clear(); this.trasc = 0; this.tieni(); }
  resize() { this.dita?.clear(); this.mm = null; this.testi?.clear(); }
  // ---------- misure. Un punto del disegno vale sempre un numero intero di punti dello schermo (k), così i bordi restano netti
  get lar() { return this.W > this.H; }
  get mis() {
    if (this.mm?.W === this.W && this.mm?.H === this.H) return this.mm; const { W, H, lar } = this, r = this.g.canvas.width / W || 1, m = this.mm = { W, H, r }, inter = q => { const n = floor(q + .02); return n >= 1 && n / q > .72 ? n : max(1, floor(q * 4) / 4); }, su = (q, t) => ({ k: q / r, ...t });
    if (lar) { m.alto = 44; m.pan = 0; const ka = inter(min((H - 44 - 36) * r / ALTO, 3.5 * r)), lato = clamp((W - 520 * ka / r) / 2, 116, 176), vw = min(LUNGO, ceil((W - lato * 2) * r / ka)); m.A = su(ka, { x: round((W - vw * ka / r) / 2 * r) / r, y: 44, vw, lato, my: 44 + ALTO * ka / r + 4, mh: 32 }); const kb = inter(H * r / AS); m.S = su(kb, { x: round((W - LS * kb / r) / 2 * r) / r, y: round((H - AS * kb / r) / 2 * r) / r }); m.lato = (W - LS * kb / r) / 2; }
    else { m.alto = 52; const kb = inter(min(W * r / LS, (H - 52 - 150) * r / AS)), hb = AS * kb / r; m.pan = clamp(H - 52 - hb, 146, 214); m.S = su(kb, { x: round((W - LS * kb / r) / 2 * r) / r, y: round((52 + (H - 52 - m.pan - hb) / 2) * r) / r }); const ka = inter(min(W * r / 216, (H - 52 - m.pan - 52) * r / ALTO)), vw = min(LUNGO, ceil(W * r / ka)), ha = ALTO * ka / r, y = 52 + max(0, (H - m.pan - 52 - ha - 66) / 2); m.A = su(ka, { x: 0, y: round(y * r) / r, vw, lato: 0, my: y + ha + 8, mh: 52 }); m.lato = 0; }
    m.S.gx = m.S.x + GX * m.S.k; m.S.gy = m.S.y + GY * m.S.k; m.S.w = m.S.k / 2; return m;
  }
  // un foglio a punti che si riusa: si disegna piccolo e si ingrandisce senza sfumare
  lo(k, w, h) { this.fogli ||= {}; const t = this.fogli[k]; if (t?.width === w && t.height === h) return t; return this.fogli[k] = foglio(w, h); }
  posa(t, x, y, k) { const g = this.g; g.imageSmoothingEnabled = false; g.drawImage(t, x, y, t.width * k, t.height * k); }
  // una scritta a punti alta s volte sette
  tx(t, x, y, s, c, al = 'left', mx) { let w = largo(t); if (mx) while (w * s > mx && s > 1.5) s -= .25; const id = t + '|' + c; this.testi ||= new Map(); let f = this.testi.get(id); if (!f) { if (this.testi.size > 160) this.testi.clear(); this.testi.set(id, f = foglio(w, 7, q => T(q, t, 0, 0, c))); } const r = this.mis.r, X = al === 'center' ? x - w * s / 2 : al === 'right' ? x - w * s : x; this.posa(f, round(X * r) / r, round((y - 3.5 * s) * r) / r, s); return w * s; }
  box(x, y, w, h, c) { const g = this.g; g.fillStyle = C64[c]; g.fillRect(x, y, w, h); }
  // comandi: sempre negli stessi posti. A sinistra ci si muove, a destra si agisce
  posti(c, lato) {
    const { W, H, lar } = this, p = this.mis.pan, y0 = H - p, L = lar ? lato : 0, P = {}; const cx = lar ? clamp(L / 2, 62, 92) : W * .222, cy = lar ? H - 92 : y0 + p * .5, lw = lar ? min(58, L / 2 - 5) : min(80, W * .2), lh = lar ? 104 : p - 34;
    if (c === 'lati') P.pad = [[-1, 0, cx - lw / 2 - 3, cy, lw, lh], [1, 0, cx + lw / 2 + 3, cy, lw, lh]]; if (c === 'alti') { const h = lar ? 74 : (p - 26) / 2, w = lar ? min(108, L - 10) : W * .4; P.pad = [[0, -1, cx, cy - h / 2 - 3, w, h], [0, 1, cx, cy + h / 2 + 3, w, h]]; } if (c === 'croce') { const q = lar ? min(50, L / 3 - 4) : min(56, (p - 14) / 3, W * .15); P.pad = [[0, -1, cx, cy - q, q, q], [0, 1, cx, cy + q, q, q], [-1, 0, cx - q, cy, q, q], [1, 0, cx + q, cy, q, q]]; P.q = q; }
    P.cx = cx; P.cy = cy; if (lar) { const r = 40, x = W - clamp(L / 2, 56, 92); P.A = [x, H - 58, r]; P.B = [x, H - 158, r]; } else { const r = min(44, W * .112); P.A = [W - r - 12, cy + 8, r]; P.B = [W - r * 3 - 24, cy + 8, r]; } return P;
  }
  get tipo() { return this.vista === 'albergo' ? 'lati' : STANZE[this.M?.id]?.c || ''; }
  get latoC() { return this.vista === 'albergo' ? this.mis.A.lato : this.mis.lato; }
  // ---------- dita
  touch(p) {
    if (this.vista === 'chiavi') return; if (this.sosta) { this.sosta = false; rumore('tic', .5); return; } if (this.vista === 'esito' || this.vista === 'vuota') { if (this.quando > .45) this.salta = true; return; } if (this.vista !== 'albergo' && this.vista !== 'pronti' && this.vista !== 'gioca') return;
    const c = this.tipo, S = this.mis.S; if (this.vista === 'gioca' && p.x > S.x + 144 * S.k && p.x < S.x + 172 * S.k && p.y > S.y + 187 * S.k && p.y < min(S.y + 213 * S.k, this.lar ? 1e4 : this.H - this.mis.pan - 6)) { this.M.fine = true; rumore('porta', .6); return this.chiudi(); } // la porta con scritto ESCI: si esce con i punti fatti
    if (this.vista === 'pronti') { this.vista = 'gioca'; this.aiuto = 0; } if (c === 'striscia') { this.dita.set(p.id, { s: 1, x: p.x }); return; } const lar = this.lar; if (!lar && p.y < this.H - this.mis.pan - 20) return;
    if (p.x < this.W * (lar ? .5 : .5)) this.dita.set(p.id, { pad: 1, x: p.x, y: p.y }); else { const P = this.posti(c, this.latoC), due = this.due(), qB = due && (this.vista !== 'albergo' && !STANZE[this.M.id].a || hypot(p.x - P.B[0], p.y - P.B[1]) < hypot(p.x - P.A[0], p.y - P.A[1])); this.dita.set(p.id, { b: qB ? 'B' : 'A' }); if (qB) this.prB = true; else this.prA = true; this.api.buzz(6); }
  }
  due() { return this.vista === 'albergo' || !!STANZE[this.M?.id]?.b; }
  move(p) { const d = this.dita.get(p.id); if (!d) return; if (d.s) this.trasc += (p.x - d.x) / this.mis.S.w * 1.3; d.x = p.x; d.y = p.y; }
  lift(p) { this.dita.delete(p.id); }
  comandi() {
    const i = { x: 0, y: 0, a: false, ap: this.prA, bp: this.prB, dx: this.trasc }, c = this.tipo; this.prA = this.prB = false; this.trasc = 0;
    if (c) { const P = this.posti(c, this.latoC); for (const d of this.dita.values()) { if (d.b === 'A') i.a = true; if (!d.pad) continue; const X = d.x - P.cx, Y = d.y - P.cy; if (c === 'lati') i.x = X < 0 ? -1 : 1; else if (c === 'alti') i.y = Y < 0 ? -1 : 1; else if (c === 'croce') { const D = hypot(X, Y); if (D < P.q * .28) continue; const l = ['soccorso', 'cuscino'].includes(this.M?.id) ? .38 : .72; i.x = abs(X) > D * l ? sign(X) : 0; i.y = abs(Y) > D * l ? sign(Y) : 0; } } } this.ult = i; return i;
  }
  demo() { this.auto = true; }
  // ---------- fotogramma
  frame(now) {
    this.begin(now, C64[0]); let dt = this.dt; this.t0 += dt; this.quando += dt; this.mu.suona(); const v = this.vista;
    if (this.auto) this.guidaSola(now); if (this.sosta) dt = 0; if (!this.over && (this.salvaT = (this.salvaT || 0) + dt) > 4) { this.salvaT = 0; this.tieni(); }
    if (v === 'chiavi') this.chiavi(); else if (v === 'albergo' || v === 'entra' || v === 'esce') this.scenaAlbergo(dt); else this.scenaStanza(dt);
    if (this.sosta && !this.over) this.velo('Riprendi da qui', 'Tocca lo schermo');
    if (!this.allena) this.score = this.alb.punti + (['gioca', 'esito'].includes(this.vista) && this.M?.punti || 0);
  }
  // punti e parole che salgono, in punti del foglio dove si sta giocando
  dico(s, x, y, c = 1) { (this.scr ||= []).push({ s, x, y, c, l: 1 }); if (this.scr.length > 12) this.scr.shift(); }
  scritte(q, dt, w) { for (const o of this.scr || []) { o.l -= dt * 1.5; o.y -= 16 * dt; const l = largo(o.s), x = clamp(o.x, l / 2 + 2, w - l / 2 - 2), y = max(2, o.y); R(q, x - l / 2 - 1, y - 1, l + 2, 9, 0); T(q, o.s, x, y, o.c, 'center'); } if (this.scr) this.scr = this.scr.filter(o => o.l > 0); }
  velo(a, b) { const { W, H } = this, w = min(W - 24, 330); this.box((W - w) / 2, H * .4 - 40, w, 92, 14); this.box((W - w) / 2 + 4, H * .4 - 36, w - 8, 84, 6); this.tx(a, W / 2, H * .4 - 12, 3, 1, 'center', w - 24); this.tx(b, W / 2, H * .4 + 24, 2, 3, 'center', w - 24); }
  guidaSola(now) { this.sosta = false; if (this.vista === 'chiavi') { const L = this.trovate(); if (L.length && this.ready(now, 1.2)) this.entraA(L[floor(random() * L.length)]); } else if (this.vista === 'pronti' && this.quando > .5) this.vista = 'gioca'; }
  // ---------- l'albergo
  scenaAlbergo(dt) {
    const A = this.alb, m = this.mis.A, t = this.t0, v = this.vista, h = A.h, qt = this.dt; if (this.ferma > 0) { this.ferma -= dt; dt = 0; if (this.ferma <= 0 && A.vite <= 0) return this.finisci(); }
    if (v === 'albergo' && dt) { let i; if (this.auto) { this.bot ||= corridoio('bravo'); i = this.bot(A, dt); this.ult = i; } else { const c = this.comandi(), cab = h.dove === 'cabina'; i = { x: c.x, ap: c.ap && !cab, bp: c.bp && !cab, su: c.bp && cab, giu: c.ap && cab }; } const n = ceil(dt * 60 - .15) || 1; for (let k = 0; k < n; k++) { A.passo(dt / n, k ? { x: i.x } : i); if (A.stanza >= 0) break; } this.eventiA(); } else if (v !== 'albergo' && dt) for (const n of A.N) A.gira(n, dt);
    if (this.aiuto > 0) this.aiuto -= dt; const X = this.ferma > 0 && this.preso ? this.preso.x : h.x, meta = clamp(X - m.vw / 2, 0, LUNGO - m.vw); this.cx = this.cx === undefined || v === 'esce' && this.quando < .05 ? meta : this.cx + (meta - this.cx) * min(1, qt * 9); const cx = aggancia(this.agg ||= {}, X, this.cx, LUNGO - m.vw), f = this.lo('albergo', m.vw, ALTO), q = f.getContext('2d');
    albergo(q, m.vw, cx, A, { t, aperta: v === 'entra' || v === 'esce' && this.quando < .3 ? this.dietro : -1, via: v === 'entra' && this.quando > .22, preso: this.ferma > 0 && this.preso ? { ...this.preso, q: 1 - this.ferma / 1.2 } : null }); q.save(); q.translate(-cx, 0); this.scritte(q, qt, LUNGO); q.restore();
    // entrando, lo schermo scivola via a sinistra e la stanza compare di colpo
    const sci = v === 'entra' ? clamp((this.quando - .25) / .3, 0, 1) : 0, g = this.g, r = this.mis.r, ox = floor(sci * m.vw / 8) * 8 * m.k; g.save(); g.beginPath(); g.rect(m.x, m.y, m.vw * m.k, ALTO * m.k); g.clip(); this.posa(f, m.x - round(ox * r) / r, m.y, m.k); g.restore();
    this.mappa(m, cx); this.barraA(); this.pannelloA(m); if (this.aiuto > 0 && !this.sosta) this.riquadro(m, ['Porta piena: stanza da vedere', 'Chi gira non va toccato'], 7); if (this.cartello > 0) { this.cartello -= dt; this.riquadro(m, ['Tutte le stanze viste', `Giro ${A.giro}`, 'Ora si corre di più'], 3); }
    if (v === 'entra' && this.quando > .56) this.dentro(); if (v === 'esce' && this.quando > .35) this.vista = 'albergo';
  }
  riquadro(m, R_, c) { const W = m.vw * m.k, due = R_.length < 3, w = min(W - 16, 330), h = due ? 48 : 82, x = m.x + (W - w) / 2, y = !due ? m.y + 19 * m.k : this.lar ? m.y : min(m.my + m.mh + 6, this.H - this.mis.pan - h + 14); this.box(x, y, w, h, c); this.box(x + 2, y + 2, w - 4, h - 4, 0); R_.forEach((s, i) => this.tx(s, x + w / 2, y + (due ? 14 : 19) + i * (due ? 20 : 22), 2, i ? 1 : c, 'center', w - 16)); }
  // la pianta: tutto il corridoio in piccolo, con chi arriva anche quando è fuori dallo schermo
  mappa(m, cx) {
    const A = this.alb, W = m.vw * m.k, w = min(W - 20, 500), x = m.x + (W - w) / 2, a = m.mh / 3, u = w / LUNGO, X = v => round(x + v * u), fl = floor(this.t0 * 5) % 2; for (let p = 0; p < 3; p++) { const y = round(m.my + p * a), b = y + round(a) - 3; this.box(x, b, w, 1, 12); this.box(X(CENTRO) - 5, y, 10, b - y, p === round(A.cab) ? 14 : 6); PORTE.forEach((d, i) => { const s = p * 6 + i, vis = A.viste.includes(s); this.box(X(d) - 3, b - 7, 6, 7, vis ? 11 : [7, 2, 15][p]); if (vis) this.box(X(d) - 2, b - 6, 4, 6, 0); }); const n = A.N[p]; this.box(X(n.x) - 3, b - 8, 6, 8, n.chi === 'fantasma' ? 1 : n.chi === 'carrello' ? 5 : 14); if (n.chi === 'fantasma') this.box(X(n.x) - 1, b - 6, 2, 6, 0); if (p === A.h.p) { this.box(X(A.h.x) - 3, b - 9, 7, 9, fl ? 1 : 10); } }
    this.box(X(cx), m.my - 4, X(cx + m.vw) - X(cx), 1, 11); this.box(X(cx), m.my + m.mh, X(cx + m.vw) - X(cx), 1, 11);
  }
  eventiA() {
    const A = this.alb, h = A.h; for (const e of A.ev) { const [t, a, b, c] = e; if (t === 'salto') rumore('salto', .7); else if (t === 'atterra') rumore('passo', .8); else if (t === 'parte') rumore('porta', .35, 1.6); else if (t === 'arrivo') rumore('moneta', .35, .6); else if (t === 'cabina') rumore('ferro', .3, .6); else if (t === 'chiusa') { rumore('vuoto', 1, .6); this.dico('Già vista', h.x, SUOLO[h.p] - 32, 7); }
      else if (t === 'entra') { this.dietro = a; this.vista = 'entra'; this.quando = 0; this.dita.clear(); rumore('porta', .7); this.mu.vai(b); } else if (t === 'preso') { this.ferma = 1.2; this.preso = { chi: a, x: b, p: c }; rumore('guaio', 1); rumore('pugno', .8); this.api.buzz(120); this.dita.clear(); this.tieni(); } } A.ev.length = 0;
    const p = floor(h.x / 10); if (p !== this.pp && !h.y && abs(h.vx) > 30 && h.dove === 'corridoio') { this.pp = p; rumore('passo', .28, 1.2); }
  }
  // ---------- dentro una stanza
  dentro() { const A = this.alb, id = A.stanze[this.dietro]; this.apriStanza(id, A.giro, (A.seme ^ (this.dietro * 7919 + A.giro * 131)) >>> 0); }
  apriStanza(id, giroN, seme) { this.scr = []; this.parti = []; this.dita.clear(); this.prA = this.prB = false; this.botM = null; this.quando = 0; this.salta = false; this.trasc = 0; this.nuovoRec = false; this.mu.vai(id); const vuota = VUOTE.includes(id); this.M = vuota ? { id, t: 0, punti: 0 } : nuovo(id, this.lv, giroN, seme); this.vista = vuota ? 'vuota' : 'pronti'; if (!this.rec[id]) { this.rec[id] = { p: 0, n: 0 }; this.api.save('stanze', this.rec); } this.tieni(); }
  scenaStanza(dt) {
    const g = this.g, M = this.M, S = this.mis.S, v = this.vista, w = STANZE[M.id], qt = this.dt, vuota = v === 'vuota';
    if (vuota) { const p = M.t; M.t += dt; for (const [q, k] of { letto: [[1.6, 'fischio'], [2.6, 'tuono'], [5.2, 'salto']], scope: [[1.62, 'ferro'], [1.66, 'pugno']], bagno: [[.4, 'porta'], [2.2, 'spruzzo'], [2.5, 'spruzzo'], [2.8, 'spruzzo'], [3.3, 'porta']] }[M.id]) if (p < q && M.t >= q) rumore(k, .5, M.id === 'letto' ? .5 : .8); if (M.t > DURATA[M.id] || this.salta) return this.esci(); }
    if (v === 'pronti' && this.quando > 4.5 && dt) this.vista = 'gioca';
    if (v === 'gioca' && dt) { let i; if (this.auto) { this.botM ||= mano('bravo', M.id); i = this.botM(M, dt); this.ult = i; } else i = this.comandi(); const n = ceil(dt * 60 - .15) || 1; for (let k = 0; k < n && !M.fine; k++) M.passo(dt / n, { ...i, ap: !k && i.ap, bp: !k && i.bp, dx: (i.dx || 0) / n }); this.eventiM(); if (M.tempo < 2000 && floor(M.tempo / 333) !== this.tk && !M.fine) { this.tk = floor(M.tempo / 333); rumore('tic', .5); } if (M.fine) this.chiudi(); }
    // lo schermo del gioco: 160×150 punti, dentro il monitor
    const s = this.lo('schermo', 160, 150), q = s.getContext('2d'), key = chiaveFondo(M); if (this.fk !== key) { this.fk = key; this.fondo = foglio(160, 150, f => FONDI[M.id](f, M)); } q.drawImage(this.fondo, 0, 0); VIVE[M.id](q, M, this.t0); this.schegge(q, v === 'gioca' ? dt : 0);
    this.scritte(q, qt, 160); if (v === 'pronti') this.spiega(q, w); if (v === 'esito') this.esito(q, dt); if (this.rosso > 0) { this.rosso -= qt; bordo(q, 0, 0, 160, 150, floor(this.t0 * 16) % 2 ? 2 : 1, 2); }
    if (v !== this.vista && this.vista !== 'gioca' && this.vista !== 'esito') return;
    if (this.mk !== M.id) { this.mk = M.id; this.mob = foglio(LS, AS, f => mobile(f, M.id, vuota)); } const f = this.lo('stanza', LS, AS), z = f.getContext('2d'); z.drawImage(this.mob, 0, 0); if (vuota) z.drawImage(s, 0, 64); else z.drawImage(s, GX, GY); banco(z, this.t0, v === 'gioca' ? this.ult : null, vuota);
    if (!vuota) { const poco = M.tempo < 2000 && floor(this.t0 * 5) % 2; T(z, 'Punti', 17, 172, 7); T(z, String(M.punti).padStart(3, '0'), 88, 172, 15, 'right'); T(z, String(ceil(max(0, M.tempo))).padStart(4, '0'), 173, 172, poco || this.rosso > 0 ? 2 : 15, 'right'); T(z, 'Tempo', 98, 172, 7); }
    this.posa(f, S.x, S.y, S.k); const { W, H, lar } = this, c = colori(M.id); if (lar) righe(w.n, (this.mis.lato - 20) / 2.5).forEach((r, i) => this.tx(r, 14, 24 + i * 24, 2.5, c[i % 2], 'left', this.mis.lato - 22)); else this.tx(w.n, 12, 28, 2.5, c[0], 'left', W - 80);
    if (vuota) { const L = righe(w.t, (lar ? this.mis.lato - 20 : W - 30) / 2); L.forEach((r, i) => lar ? this.tx(r, W - this.mis.lato + 12, 90 + i * 22, 2, 15) : this.tx(r, W / 2, H - this.mis.pan * .6 + i * 22, 2, 15, 'center')); }
    if (w.c) this.pannello(w);
  }
  eventiM() {
    const M = this.M; for (const [t, x, y, q] of M.ev) { if (t === 'punti') { this.dico('+' + q, x / 2, y / 2 - 8, q > 99 ? 7 : 1); if (!COL[t]) rumore('preso', .3, .9 + min(12, M.serie || 0) * .05); continue; } const s = SUONI[t]; if (s) rumore(s[0], s[1] ?? .6, s[2] ?? 1, (x - 160) / 260);
      if (COL[t]) for (let i = 0; i < (t === 'morte' ? 22 : 9) && this.parti.length < 120; i++) { const a = random() * 6.3, v = 15 + random() * (t === 'morte' ? 75 : 45); this.parti.push({ x: x / 2, y: y / 2, vx: cos(a) * v, vy: sin(a) * v, r: 1 + (random() * 2 | 0), l: .4 + random() * .3, c: random() < .35 ? 1 : COL[t] }); }
      if (['botta', 'morte', 'sbarco', 'caduto', 'squillo'].includes(t)) { this.api.buzz(t === 'morte' ? 90 : 35); this.rosso = .5; } else if (t === 'bacio' || t === 'bravo') this.api.buzz(20); if (t === 'nuovo') { this.dico('Fatto!', 80, 70, 7); } } M.ev.length = 0;
  }
  schegge(g, dt) { for (const p of this.parti) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 65 * dt; if (p.l > 0) R(g, p.x, p.y, p.r, p.r, p.c); } this.parti = this.parti.filter(p => p.l > 0); }
  chiudi() { const M = this.M, r = this.rec[M.id]; r.n++; this.vista = 'esito'; this.quando = 0; this.salta = false; this.dita.clear(); this.nuovoRec = M.punti > r.p && M.punti > 0; if (this.nuovoRec) r.p = M.punti; this.api.save('stanze', this.rec); this.tieni(); }
  esito(q, dt) { const M = this.M; R(q, 14, 44, 132, 62, 14); R(q, 16, 46, 128, 58, 6); T(q, M.persa ? 'Partita finita' : 'Tempo scaduto', 80, 52, 1, 'center'); T(q, String(round(M.punti * min(1, this.quando / .6))), 80, 70, 7, 'center'); T(q, this.nuovoRec ? 'Nuovo record' : `Record ${this.rec[M.id].p}`, 80, 88, 3, 'center'); if (dt && this.quando > 2.1 || this.salta) this.esci(); }
  esci() { this.scr = []; this.dita.clear(); this.quando = 0; this.salta = false; if (this.allena) { this.vista = 'chiavi'; this.mu.vai('chiavi'); this.M = null; return; } const A = this.alb; A.stanza = this.dietro ?? A.stanza; A.esci(this.M.punti || 0); this.M = null; this.vista = 'esce'; this.mu.vai('albergo'); rumore('porta', .5, 1.2); for (const e of A.ev) if (e[0] === 'giro') { this.cartello = 3.4; this.dietro = -1; rumore('potere', .9); A.h.imm = 3.5; } A.ev.length = 0; this.tieni(); }
  finisci() { if (this.over) return; this.compiuta = true; const A = this.alb; this.score = A.punti; this.api.save(this.chiaveP, null); this.end(STELLE[this.lv].filter(x => A.punti >= x).length, [['Giro raggiunto', A.giro], ['Stanze giocate', A.giocate], ['Preso da', { direttore: 'il direttore', carrello: 'il carrello delle pulizie', fantasma: 'il vecchio direttore' }[this.preso?.chi] || '']], 'Di nuovo al lavoro'); }
  // ---------- spiegazione e tasti
  spiega(q, w) { const L = righe(w.t, 142), h = L.length * 11 + 11, y = 75 - (h >> 1); R(q, 4, y, 152, h, 14); R(q, 6, y + 2, 148, h - 4, 6); L.forEach((r, i) => T(q, r, 80, y + 7 + i * 11, 1, 'center')); }
  get pulsa() { return this.vista === 'pronti' && floor(this.t0 * 4) % 2; }
  tasto(x, y, w, h, on, c) { this.box(x, y, w, h, on ? 7 : c); if (!on) { this.box(x, y, w, 3, c === 11 ? 12 : 15); this.box(x, y, 3, h, c === 11 ? 12 : 15); this.box(x, y + h - 3, w, 3, 0); this.box(x + w - 3, y, 3, h, 0); } if (this.pulsa && !on) { this.box(x, y, w, 4, 7); this.box(x, y + h - 4, w, 4, 7); this.box(x, y, 4, h, 7); this.box(x + w - 4, y, 4, h, 7); } }
  freccia(x, y, dx, dy, u, c) { for (let i = 0; i < 6; i++) { const a = (i - 2.5) * u, l = (i * 2 + 1) * u; if (dx) this.box(round(x - dx * a - u / 2), round(y - l / 2), ceil(u), round(l), c); else this.box(round(x - l / 2), round(y - dy * a - u / 2), round(l), ceil(u), c); } }
  padd(P, c, x, y) { if (!P.pad) return; if (c === 'croce') this.box(P.cx - P.q / 2, P.cy - P.q / 2, P.q, P.q, 11); for (const [dx, dy, X, Y, w, h] of P.pad) { const on = dx && dx === x || dy && dy === y; this.tasto(round(X - w / 2 + 1), round(Y - h / 2), round(w - 2), round(h - 2), on, 11); this.freccia(X, Y, dx, dy, max(3, round(min(w, h) * .065)), on ? 0 : 1); } }
  tondo([x, y, r], icona, scr, on, spento, c = 2) { const g = this.g, k = 'b' + c + on + !!this.pulsa; this.tondi ||= {}; const t = this.tondi[k] ||= foglio(24, 24, q => { D(q, 11.5, 12, 11, this.pulsa ? 7 : 11); D(q, 11.5, on ? 12 : 11, 10, on ? 7 : c); if (!on) for (let i = 0; i < 6; i++) R(q, 5 + (i > 2 ? -1 : 0) + (i > 3 ? -1 : 0), 4 + i, 2, 1, 1); }); g.globalAlpha = spento ? .4 : 1; const s = r * 2 / 22; this.posa(t, x - 12 * s, y - 12 * s, s); const f = fig('i_' + icona, [on ? 0 : 1]), u = min(2.5, 30 / f.width, 26 / f.height); this.posa(f, x - f.width * u / 2, y - 10 - f.height * u / 2, u); this.tx(scr, x, y + r * .42, 1.75, on ? 0 : 1, 'center', r * 1.62); g.globalAlpha = 1; }
  pannello(w) {
    const c = w.c, P = this.posti(c, this.mis.lato), i = this.vista === 'gioca' ? this.ult || {} : {}, { W, H, lar } = this, giu = b => [...this.dita.values()].some(d => d.b === b);
    if (c === 'striscia') { const puls = this.vista === 'pronti' ? 12 * sin(this.t0 * 4) : 0, man = (x, y) => { this.tasto(round(x - 40), round(y - 28), 80, 56, this.dita.size > 0, 2); for (const s of [-1, 1]) this.freccia(x + s * 19, y, s, 0, 4, this.dita.size ? 0 : 1); }; if (!lar) { const y = P.cy - 6; this.box(20, y - 5, W - 40, 10, 11); man(60 + (W - 120) * clamp((this.M.h.x - 26) / 268, 0, 1) + puls, y); this.tx('Trascina', W / 2, y + 48, 2, 15, 'center'); } else for (const x of [this.mis.lato / 2, W - this.mis.lato / 2]) { man(x + puls * .5, H - 96); this.tx('Trascina', x, H - 48, 2, 15, 'center'); } return; }
    this.padd(P, c, i.x, i.y); if (w.a) this.tondo(P.A, w.a, w.a, giu('A')); if (w.b) this.tondo(P.B, w.b, w.b, giu('B'), false, 6);
  }
  // il tasto rosso dice sempre che cosa farà: porta, porta già vista, cabina (verde), giù. Spento quando non fa niente
  pannelloA(m) {
    const A = this.alb, h = A.h, cab = h.dove === 'cabina', P = this.posti('lati', m.lato), i = this.vista === 'albergo' ? this.ult || {} : {}, giu = b => [...this.dita.values()].some(d => d.b === b), s = A.porta(), alla = A.alla(); this.padd(P, 'lati', i.x, 0);
    const [ic, a, c, spento] = cab ? ['Giù', 'Giù', 2, h.p === 2] : alla ? ['Ascensore', 'Cabina', 5, false] : s >= 0 && A.chiusa(s) ? ['Entra', 'Vista', 11, true] : ['Entra', 'Entra', 2, s < 0]; this.tondo(P.A, ic, a, giu('A'), spento, c); this.tondo(P.B, cab ? 'Su' : 'Salta', cab ? 'Su' : 'Salta', giu('B'), cab && h.p === 0, 6);
  }
  // la riga dei punti, con gli stessi colori per le stesse cose: punti azzurri, vite rosse, il resto ciano
  barraA() {
    const { W, lar } = this, A = this.alb, z = (x, y, a, c, b, s = 2) => { const w = this.tx(a, x, y, s, c); this.tx(b, x + w + 7, y, s, 1); return w; }, p = String(A.punti).padStart(6, '0'); if (lar) { z(14, 22, 'Punti', 14, p); z(W * .3, 22, 'Vite', 2, String(A.vite)); z(W * .45, 22, 'Giro', 3, String(A.giro)); z(W * .6, 22, 'Da vedere', 7, String(A.restano)); } else { z(10, 15, 'Punti', 14, p); z(W - 146, 15, 'Vite', 2, String(A.vite)); z(10, 39, 'Giro', 3, String(A.giro)); z(W - 212, 39, 'Da vedere', 7, String(A.restano)); }
  }
  // ---------- il quadro delle chiavi: si rigioca una stanza già trovata
  trovate() { return TUTTE.filter(id => this.rec[id] && !VUOTE.includes(id)); }
  entraA(id) { rumore('porta', .6); this.apriStanza(id, this.giroA, floor(random() * 1e9)); }
  chiavi() {
    const g = this.g, { W, H, lar } = this, co = lar ? 6 : 3, ri = 18 / co, y0 = lar ? 60 : 64, pie = 58, gap = 8, cw = floor((W - 16 - gap * (co - 1)) / co), ch = floor((H - y0 - pie - gap * (ri - 1)) / ri); this.tx('Rigioca una stanza', 10, lar ? 22 : 18, 2.25, 7, 'left', W - 76); if (!lar) this.tx(this.trovate().length ? 'Tocca quella che vuoi' : 'Si trovano nell’albergo', 10, 46, 2, 14, 'left', W - 76); let fatta = false;
    TUTTE.forEach((id, n) => { const x = 8 + (n % co) * (cw + gap), y = y0 + floor(n / co) * (ch + gap), r = this.rec[id], vuota = VUOTE.includes(id); this.box(x, y, cw, ch, r ? cornice(id) : 11); this.box(x + 3, y + 3, cw - 6, ch - 6, 0); if (!r) { this.tx('?', x + cw / 2, y + ch / 2, 3, 12, 'center'); return; } if (!this.mini.has(id) && !fatta) { fatta = true; const M = vuota ? { id, t: id === 'letto' ? 3.2 : 1 } : nuovo(id, 1, 1, 11); if (!vuota) { const b = mano('bravo', id); for (let k = 0; k < (ATTIMO[id] || 200) && !M.fine; k++) M.passo(1 / 60, b(M, 1 / 60)); if (['dischi', 'polvere', 'wafer'].includes(id)) { const n = M.N[0] || { a: 0, c: 0, g: 0, p: 0, f: 0 }; M.N = [{ ...n, g: 0, p: 0, a: 0, x: 120, y: 194 }]; M.S = [{ x: 206, y: 210 }]; M.h.x = 206; } } this.mini.set(id, foglio(160, 150, q => { FONDI[id](q, M); VIVE[id](q, M, 1.3); })); }
      const im = this.mini.get(id), hh = ch - 28, sw = 160, sh = min(150, 160 * hh / (cw - 6)); if (im) { g.imageSmoothingEnabled = false; g.drawImage(im, 0, min(150 - sh, FASCIA[id] ?? 150), sw, sh, x + 3, y + 3, cw - 6, hh); } this.tx(vuota ? 'Vista' : r.p ? String(r.p) : 'Nuova', x + cw / 2, y + ch - 13, 2, vuota ? 12 : 1, 'center', cw - 8); if (!vuota) this.ui.push({ x, y, w: cw, h: ch, fn: () => this.entraA(id) }); });
    [1, 3, 6].forEach((v, i) => { const w = min(118, (W - 32) / 3), x = W / 2 + (i - 1) * (w + 8) - w / 2, y = H - pie + 8, on = this.giroA === v; this.tasto(x, y, w, 44, on, 11); this.tx('Giro ' + v, x + w / 2, y + 22, 2, on ? 0 : 1, 'center'); this.ui.push({ x, y, w, h: 44, fn: () => { this.giroA = v; rumore('tic', .5); } }); });
  }
}
