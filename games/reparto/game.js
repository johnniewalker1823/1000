// Reparto notte. I sogni in sogni1-4.js (motore in sogno.js), le stonature in stonature.js, il luogo con le porte in passaggio.js, il risveglio in sala.js, chi cammina in nora.js, la tela a punti in tela.js, la stanza in stanza.js, la musica in banda.js, le misure in prova.mjs.
import { Base, clamp, text } from '../../js/base.js';
import { font } from '../../js/util.js';
import { rumore } from '../../js/rumori.js';
import { Tela, LW, LH } from './tela.js';
import { Sogno, SOGNI } from './sogno.js';
import { stanza, RIGHE } from './stanza.js';
import { Banda } from './banda.js';
import { Passaggio, quale } from './passaggio.js';
import { sala, DURA, COLPI } from './sala.js';
const { min, max, abs, floor, ceil, round, random } = Math, TOT = SOGNI.length, D = 1 / 60;
const SFA = .55, K = { fondo: '#080b14', tasto: '#1a2338', bordo: '#3a4a6c', luce: '#eebb55', ink: '#f3ecd8', dim: '#a9b3c9', rosso: '#ff8a68' };
// evento → [[suono, volume, tono], …]
const SU = { salto: [['salto', .35, .7]], atterra: [['passo', .7]], morte: [['guaio', .35, .6], ['spruzzo', .5, .6]], rotola: [['raggio', .25, .5], ['ferro', .2, .6]], lampada: [['tic', .6, .8], ['moneta', .16, .5]], clic: [['tic', .5, .6]], ronzio: [['allarme', .16, .35]], accesa: [['tic', .8], ['raggio', .3, 1.6]], apre: [['porta', .22, 1.8]], chiude: [['pugno', .4, .8]], inclina: [['ferro', .18, .5]], versa: [['spruzzo', .8, .6], ['raggio', .2, .5]], tintinna: [['ferro', .3, 1.3]], squillo: [['allarme', .8, 1.6], ['ferro', .5, 1.2]], prende: [['tic', .7, .6]], riattacca: [['pugno', .5, 1.4], ['ferro', .4, .8]], ombrello: [['lama', .35, .5]], brontola: [['botto', .35, .5]], tuono: [['bottone', .9, 1.2]], sbuffa: [['spruzzo', .6, 1.6]], scivola: [['raggio', .35, .4]], frullo: [['lama', .3, .7]], bracciata: [['spruzzo', .4, .5]], respira: [['spruzzo', .35, 1.8]], scricchio: [['carica', 1, .4], ['passo', .7, .7]], catena: [['ferro', .28, .7]], campanella: [['ferro', .8, 1]], treno: [['bottone', .5, .9], ['fischio', .2, .5]], forbici: [['lama', .9, 1.1], ['ferro', .3, 1.1]], tonfo: [['botto', .7, .8], ['ferro', .4, .5]], vetro: [['vetro', .3, .7]], scossa: [['bottone', .6, .7], ['vetro', .4, 1.2]], alba: [['potere', .5, .8]], onda: [['raggio', .4, .35]], raccoglie: [['moneta', .22, .7], ['tic', .6]], polvere: [['raggio', .2, .3]], folata: [['spruzzo', .8, .4]], giostra: [['ferro', .12, 1]], siepe: [['carica', .8, .4], ['passo', .7, .5]], varco: [['raggio', .3, .6]], pennello: [['spruzzo', .3, .5]], conchiglia: [['ferro', .3, 1.4]] };

export default class extends Base {
  constructor(api) {
    super(api); this.T = new Tela(); this.dita = new Map(); this.pr = {}; this.t0 = 0; this.acc = 0; this.qui = 0; this.mu = new Banda(this.A, api.opt.vista !== 'no'); this.foglio = document.createElement('canvas'); this.foglio.width = LW; this.foglio.height = LH; this.fg = this.foglio.getContext('2d'); this.im = this.fg.createImageData(LW, LH); this.im32 = new Uint32Array(this.im.data.buffer); this.righeC = new Map();
    this.uno = api.opt.modo === 'uno'; this.trovati = api.load('trovati') || []; this.chiaveP = 'partita:' + this.lv; if (api.nuova && !this.uno) api.save(this.chiaveP, null); this.aiuti = {};
    if (this.uno) { this.vista = 'scelta'; this.mini = new Map(); this.mu.vai('stanza'); return; }
    const p = api.load(this.chiaveP); this.P = p && p.f && p.k < TOT ? p : { k: 0, sv: 0, sq: 0, punti: 0, sec: 0, f: [], ogg: [], ap: [], ora: 'corsia' }; if (p && p.f) { if (this.P.ora) this.apri(quale(this.P.ora)); else this.cammina(); } else { this.vista = 'inizio'; this.mu.vai('stanza'); this.tieni(); }
  }
  tieni() { if (this.uno || this.compiuta) return; this.api.save(this.chiaveP, this.P); }
  close() { this.tieni(); this.mu.via(); }
  cancel() { super.cancel(); this.dita.clear(); this.pr = {}; }
  resize() { this.dita?.clear(); this.mm = null; this.righeC?.clear(); }
  demo() { this.auto = true; }
  // ---------- da una scena all'altra
  cammina(da) { this.pas = new Passaggio(this.P, da); this.acc = 0; this.guarda = false; this.perche = ''; this.va('passo'); this.mu.vai('passaggio'); }
  get sc() { return this.vista === 'passo' ? this.pas : this.S; }
  va(v) { this.vista = v; this.qui = 0; this.dita.clear(); this.pr = {}; }
  apri(k, dopo) { this.k = k; this.S = new Sogno(k, this.lv, floor(random() * 1e9)); this.acc = 0; this.perche = dopo || ''; this.guarda = false; this.va('pronti'); this.mu.vai(SOGNI[k].id); if (!this.trovati.includes(k)) { this.trovati.push(k); this.api.save('trovati', this.trovati); } }
  perso() { if (this.guarda) return this.apri(this.k); if (!this.uno) { this.P.sv++; this.P.sq++; this.tieni(); } this.persi = (this.persi || 0) + 1; this.apri(this.k, SOGNI[this.k].morti[this.S.morto]); }
  passato() {
    if (this.guarda) { this.apri(this.k, 'Così si attraversa. Ora prova tu.'); return; } this.persi = 0; rumore('potere', .4, .7); if (this.uno) { this.va('scelta'); this.mu.vai('stanza'); return; } const P = this.P; P.punti += max(200, 1000 - P.sq * 60); const S = SOGNI[this.k]; P.sq = 0; P.k++; P.f.push(S.id); P.ora = null; if (S.dona) P.ogg.push(S.dona.k); this.score = P.punti; if (P.k < TOT) { this.tieni(); this.cammina(S.id); } else { this.mu.vai('stanza'); this.va('alba'); } }
  finisci() { if (this.over) return; this.compiuta = true; this.api.save(this.chiaveP, null); const P = this.P; this.score = P.punti; const L = [[18, 50], [24, 65], [32, 85]][this.lv]; this.end(P.sv <= L[0] ? 3 : P.sv <= L[1] ? 2 : 1, [['Sogni attraversati', `${TOT} su ${TOT}`], ['Risvegli', P.sv], ['Tempo nel sogno', `${floor(P.sec / 60)} min ${floor(P.sec % 60)} s`]], 'È giorno'); }
  // ---------- misure: in verticale immagine in alto e comandi sotto; in orizzontale comandi ai lati e testo sotto l'immagine
  get mis() {
    if (this.mm?.W === this.W && this.mm?.H === this.H) return this.mm; const { W, H } = this, lar = W > H, m = this.mm = { W, H, lar };
    if (lar) { m.ph = 74; m.h = min(H - m.ph, (W - 260) * LH / LW); m.w = m.h * LW / LH; m.x = (W - m.w) / 2; m.y = 0; m.tx = m.x; m.ty = m.h; m.tw = m.w; const L = m.x, b = min(68, L / 2 - 6), hh = min(120, H * .36), y = H - hh - 14; m.B = { sx: [L / 2 - b - 2, y, b, hh], dx: [L / 2 + 2, y, b, hh] }; const w = min(118, L - 16), x = W - L / 2 - w / 2, u = min(88, (H - 74) / 3 - 6); m.B.salta = [x, H - 12 - u, w, u]; m.B.giu = [x, H - 18 - u * 2, w, u]; m.B.usa = [x, H - 24 - u * 3, w, u]; }
    else { m.w = min(W, (H - 370) * LW / LH); m.h = m.w * LH / LW; m.x = (W - m.w) / 2; m.y = 48; m.tx = 0; m.ty = m.y + m.h; m.tw = W; m.ph = 124; const y0 = m.ty + m.ph, hc = min(H - y0 - 10, 270), y = H - 10 - hc, g = 8, w = (W - 24 - g * 3) / 2, b = (w - g) / 2 + 4, hp = min(hc, 170); m.B = { sx: [12, H - 10 - hp, b, hp], dx: [12 + b + g, H - 10 - hp, b, hp] }; const x = 12 + b * 2 + g * 3, r = W - 12 - x, hh = (hc - g) / 2; m.B.salta = [x, y + hh + g, r, hh]; m.B.usa = [x, y, (r - g) / 2, hh]; m.B.giu = [x + (r + g) / 2, y, (r - g) / 2, hh]; }
    m.aiuto = lar ? [m.tx + m.tw - 84, m.ty + 14, 84, 46] : [W - 92, m.ty + 10, 80, 48]; return m;
  }
  // l'immagine: 320×200 punti ingranditi a passi interi, poi appena adattati alla larghezza: i bordi restano netti
  mostra(P) {
    const { T, im32, m = this.mis } = this, c = P.col, p = T.p; for (let i = 0; i < 64000; i++) im32[i] = c[p[i]]; this.fg.putImageData(this.im, 0, 0); const g = this.g, r = g.canvas.width / this.W || 1, n = ceil(m.w * r / LW - .01), giusto = abs(m.w * r / LW - n) < .01; let s = this.foglio; if (!giusto) { const G = this.grande ||= document.createElement('canvas'); if (G.width !== LW * n) { G.width = LW * n; G.height = LH * n; this.gg = G.getContext('2d'); } this.gg.imageSmoothingEnabled = false; this.gg.drawImage(s, 0, 0, G.width, G.height); s = G; } g.imageSmoothingEnabled = !giusto; g.drawImage(s, m.x, m.y, m.w, m.h); g.imageSmoothingEnabled = true;
  }
  // ---------- dita: i comandi stanno sempre negli stessi posti; il dito può scivolare da una freccia all'altra
  quale(p, solo) { const B = this.mis.B; for (const k of solo || ['sx', 'dx', 'salta', 'giu', 'usa']) { const [x, y, w, h] = B[k], e = 4; if (p.x >= x - e && p.x < x + w + e && p.y >= y - e && p.y < y + h + e) return k; } return null; }
  touch(p) {
    if (this.vista === 'inizio' || this.vista === 'alba') { if (this.qui > .5) this.salta = true; return; } if (this.vista === 'scelta') return; if (this.guarda) { this.apri(this.k); return; } if (this.vista === 'morto') { if (this.qui > .25) this.salta = true; }
    const k = this.quale(p); if (!k) return; this.dita.set(p.id, k); this.pr[k] = true; this.api.buzz(5); if (this.vista === 'pronti') { this.vista = 'gioca'; this.qui = 0; } }
  move(p) { const k = this.dita.get(p.id); if (k === 'sx' || k === 'dx') { const n = this.quale(p, ['sx', 'dx']); if (n) this.dita.set(p.id, n); } }
  lift(p) { this.dita.delete(p.id); }
  comandi() { const G = new Set(this.dita.values()), p = this.pr; this.pr = {}; return { x: (G.has('dx') ? 1 : 0) - (G.has('sx') ? 1 : 0), s: G.has('salta'), sp: p.salta, giu: G.has('giu'), u: G.has('usa'), up: p.usa }; }
  // ---------- fotogramma
  frame(now) {
    this.begin(now, K.fondo); const dt = this.dt; this.t0 += dt; this.qui += dt; this.mu.suona(); const v = this.vista;
    if (v === 'scelta') return this.scelta(now); if (v === 'inizio' || v === 'alba') return this.reparto(v); if (v === 'passo') return this.distesa(dt); if (v === 'pronti') this.S.riposa(dt);
    if (this.auto && v === 'pronti' && this.qui > .3) this.vista = 'gioca';
    if (this.guarda && v === 'pronti' && this.qui > .5) this.vista = 'gioca';
    if (this.vista === 'gioca' || v === 'morto') { this.acc = min(.1, this.acc + dt); let i = null; while (this.acc >= D - .0015) { this.acc = max(0, this.acc - D); if (this.auto || this.guarda) i = this.S.robot(); else i = i ? { ...i, sp: false, up: false } : this.comandi(); this.S.passo(D, i); if (!this.uno) this.P.sec += D; } if (i) this.ult = i; this.suoni(); if (this.S.morto && this.vista === 'gioca') { this.va('morto'); this.api.buzz(60); } else if (this.S.fatto) { this.passato(); if (this.vista !== v) return this.frame(now); } }
    if (this.vista === 'morto' && (this.qui > SFA + DURA || this.salta)) { this.salta = false; this.perso(); }
    const P = this.vista === 'morto' && this.qui > SFA ? sala(this.T, this.qui - SFA, this.uno ? this.persi || 0 : this.P.sv) : this.S.disegna(this.T); this.mostra(P); this.stringe(); this.testa(); this.cuore(dt); this.pannello(); this.tasti();
  }
  // la distesa con le porte: si cammina come nei sogni, senza pericoli
  distesa(dt) {
    const Q = this.pas; this.acc = min(.1, this.acc + dt); let i = null; while (this.acc >= D - .0015) { this.acc = max(0, this.acc - D); i = this.auto ? Q.robot() : i ? { ...i, sp: false, up: false } : this.comandi(); Q.passo(D, i); this.P.sec += D; } if (i) this.ult = i; this.suoni(); if (Q.via) { this.P.ora = Q.via; this.tieni(); this.apri(quale(Q.via)); return this.frame(performance.now()); }
    this.mostra(Q.disegna(this.T)); this.cima('La distesa', `${this.P.k} di ${TOT}`); this.cuore(dt); const { m = this.mis } = this, [s, gi] = Q.testo(this.P.k === 1 ? 'Le porte si aprono da sole. Davanti a una aperta, «Entra».' : RIGHE[this.P.k - 1] || ''); if (s) this.scrivi(s, m.tx + (m.lar ? 2 : 12), m.ty + m.ph / 2, m.tw - (m.lar ? 4 : 24), m.lar ? 16 : 18, gi ? K.luce : K.ink, 'left', m.lar ? 3 : 4); this.tasti();
  }
  // con la paura l'immagine si chiude ai bordi, a ogni colpo del cuore
  stringe() { const q = this.vista === 'gioca' ? clamp(((this.bat || 58) - 92) / 44, 0, 1) : 0; if (q < .03) return; const { g, m = this.mis } = this; if (!m.bo) { const G = m.bo = g.createRadialGradient(m.x + m.w / 2, m.y + m.h / 2, m.h * .42, m.x + m.w / 2, m.y + m.h / 2, m.w * .62); G.addColorStop(0, 'rgba(60,0,10,0)'); G.addColorStop(1, 'rgba(30,0,8,.95)'); } g.globalAlpha = q * (.35 + .5 * max(0, 1 - (this.fase || 0) * 2.2)); g.fillStyle = m.bo; g.fillRect(m.x, m.y, m.w, m.h); g.globalAlpha = 1; }
  // il battito di Nora: calmo a 58, corre quando il pericolo è vicino, e si sente prima di vederlo
  cuore(dt) {
    const inc = this.vista === 'morto' && this.qui > SFA, base = 58 + (this.uno ? 0 : min(16, this.P.sq * 3)) + (this.vista === 'pronti' ? 8 : 0), meta = base + (136 - base) * (this.vista === 'gioca' ? this.S.paura() : this.vista === 'morto' ? 1 : 0), b = this.bat = (this.bat || 58) + (meta - (this.bat || 58)) * min(1, dt * (meta > (this.bat || 58) ? 2.6 : .8)); this.fase = (this.fase || 0) + dt * b / 60; if (inc) { const t = this.qui - SFA; COLPI.forEach((c, i) => { if (t >= c && t - dt < c) rumore('pugno', .5 + i * .1, .4); }); this.fase = .1; this.secondo = 0; } else if (this.fase >= 1) { this.fase %= 1; if (this.vista !== 'pronti') { const v = .12 + (b - 58) / 78 * .4; rumore('pugno', v, .45); this.secondo = v * .7; } } if (this.secondo && this.fase > .24) { rumore('pugno', this.secondo, .38); this.secondo = 0; }
    const { m = this.mis, g } = this, x = 12, w = m.lar ? m.x - 24 : m.B.dx[0] + m.B.dx[2] - 12, y = m.lar ? 158 : m.B.sx[1] - (this.sc.s.barra ? 40 : 24), c = b > 105 ? K.rosso : '#7fb8a6', n = floor((w - 40) / 3); g.fillStyle = c; for (let i = 0; i < n; i++) { const tt = inc ? this.qui - SFA - (1 - i / n) * 1.2 : 0, u = inc ? COLPI.reduce((a, c) => abs(tt - c) < .06 ? .5 + (tt - c) : a, 0) : ((i / n) * 2 - this.fase + 4) % 1, a = u > .46 && u < .5 ? -3 : u >= .5 && u < .54 ? 11 : u >= .54 && u < .58 ? -6 : 0; g.globalAlpha = .35 + .65 * i / n; g.fillRect(x + i * 3, round(y - max(0, a)), 3, max(2, abs(a))); } g.globalAlpha = 1; text(g, inc ? '—' : String(round(b)), x + w, y + 1, 16, c, 'right', 700);
  }
  suoni() { const sc = this.sc; for (const [k, v = 1, a = 0] of sc.ev) for (const [n, vol, to] of SU[k] || []) { const tono = ['rotola', 'lampada', 'apre', 'chiude', 'campanella', 'catena', 'alba'].includes(k); rumore(n, vol * (tono ? 1 : v), to * (tono ? v : 1), a); } sc.ev.length = 0; const n = sc.n, p = floor(n.x / 13); if (p !== this.pp && n.terra && abs(n.vx) > 20 && !sc.morto) { this.pp = p; rumore('passo', .22, 1.1); } }
  righe(s, w, px, peso = 700) { const id = s + '|' + round(w) + '|' + px; let R = this.righeC.get(id); if (R) return R; const g = this.g; g.font = font(px, peso); R = ['']; for (const p of s.split(' ')) { const q = R.at(-1) ? R.at(-1) + ' ' + p : p; if (g.measureText(q).width > w && R.at(-1)) R.push(p); else R[R.length - 1] = q; } if (this.righeC.size > 80) this.righeC.clear(); this.righeC.set(id, R); return R; }
  scrivi(s, x, y, w, px, c, al = 'left', maxR = 9) { let R = this.righe(s, w, px); while (R.length > maxR && px > 14.4) R = this.righe(s, w, px -= .5); const lh = px * 1.22; R.forEach((r, i) => text(this.g, r, x, y + (i - (R.length - 1) / 2) * lh, px, c, al, 700)); }
  cima(a, b) { const { m = this.mis, g } = this; if (m.lar) { const L = m.x - 14; this.righe(a, L, 18, 800).forEach((r, i) => text(g, r, 12, 22 + i * 21, 18, K.ink, 'left', 800)); text(g, b, 12, 26 + this.righe(a, L, 18, 800).length * 21, 15, K.dim, 'left', 700); } else { text(g, a, 12, 25, 21, K.ink, 'left', 800, this.W - 150); text(g, b, this.W - 66, 26, 15, K.dim, 'right', 700); } }
  testa() { this.cima(SOGNI[this.k].nome, this.uno ? '' : `${this.P.k + 1} di ${TOT}`); const b = this.S.s.barra; if (b) { const { m = this.mis, g } = this, x = 12, y = m.lar ? 100 : m.B.sx[1] - 16, q = b.v; text(g, b.n, x, m.lar ? y - 14 : y, 15, q < .3 ? K.rosso : K.dim, 'left', 700); const bx = m.lar ? x : x + 52, bw = m.lar ? m.x - 24 : m.B.dx[0] + m.B.dx[2] - x - 52; g.fillStyle = K.tasto; g.fillRect(bx, y - 4, bw, 9); g.fillStyle = q < .3 ? K.rosso : '#6cc8ee'; g.fillRect(bx, y - 4, bw * q, 9); } }
  pannello() {
    const { m = this.mis, g } = this, S = SOGNI[this.k], a = this.aiuti[this.k] || 0, w = m.tw - (m.lar ? 100 : 116), y = m.ty + m.ph / 2, x = m.tx + (m.lar ? 2 : 12); let s = S.motto, c = K.dim;
    if (this.guarda) { s = 'Guarda come si attraversa. Tocca per riprovare tu.'; c = K.luce; } else if (this.vista === 'morto') { s = S.morti[this.S.morto]; c = K.rosso; } else if (this.mostraA && a) { s = S.aiuti[min(a, 2) - 1]; c = K.luce; } else if (this.perche) { s = this.perche; c = K.rosso; } else if (this.vista === 'pronti' && this.k === 0 && !this.uno) { s = 'Si comincia al primo tasto. ' + S.motto; }
    this.scrivi(s, x, y, w, m.lar ? 16 : 17, c, 'left', m.lar ? 3 : 5); const [ax, ay, aw, ah] = m.aiuto, puls = (this.persi || 0) >= 3 && !a && floor(this.t0 * 2) % 2, et = this.guarda ? 'Ferma' : a >= 2 ? 'Guarda' : a ? 'Di più' : 'Aiuto'; this.riq(ax, ay, aw, ah, puls ? K.luce : K.tasto, K.bordo); text(g, et, ax + aw / 2, ay + ah / 2 + 1, 17, puls ? K.fondo : K.ink, 'center', 700); this.ui.push({ x: ax, y: ay, w: aw, h: ah, fn: () => this.chiede() });
  }
  // aiuto a gradi: che cosa guardare, che regola c'è, e infine si guarda come si fa
  chiede() { if (this.vista === 'morto') return; if (this.guarda) return this.apri(this.k); const a = this.aiuti[this.k] || 0; rumore('tic', .4); if (a < 2) { this.aiuti[this.k] = a + 1; this.mostraA = this.k + 1; if (this.vista === 'gioca') { this.apri(this.k); } } else { this.apri(this.k); this.guarda = true; this.mostraA = 0; } }
  riq(x, y, w, h, c, b) { const g = this.g; g.fillStyle = b; g.fillRect(x + 3, y, w - 6, h); g.fillRect(x, y + 3, w, h - 6); g.fillStyle = c; g.fillRect(x + 3, y + 2, w - 6, h - 4); g.fillRect(x + 2, y + 3, w - 4, h - 6); }
  freccia(x, y, dx, dy, u, c) { const g = this.g; g.fillStyle = c; for (let i = 0; i < 5; i++) { const a = (i - 2) * u, l = (i * 2 + 1) * u; if (dx) g.fillRect(round(x - dx * a - u / 2), round(y - l / 2), ceil(u), round(l)); else g.fillRect(round(x - l / 2), round(y - dy * a - u / 2), round(l), ceil(u)); } }
  tasti() {
    const { m = this.mis, g } = this, bot = this.auto || this.guarda, u = this.ult || {}, G = new Set(this.dita.values()), giu = { sx: bot ? u.x < 0 : G.has('sx'), dx: bot ? u.x > 0 : G.has('dx'), salta: bot ? u.s || u.sp : G.has('salta'), giu: bot ? u.giu : G.has('giu'), usa: bot ? u.u || u.up : G.has('usa') }, S = this.vista === 'passo' ? this.pas : SOGNI[this.k];
    for (const k in m.B) { const [x, y, w, h] = m.B[k], on = giu[k] && this.vista !== 'morto', et = this.sc.s.et, sp = k === 'usa' && !et; g.globalAlpha = sp ? S.usa ? .55 : .25 : 1; const pronto = k === 'usa' && et; this.riq(x, y, w, h, on ? K.luce : pronto ? '#5b2a22' : K.tasto, on ? K.ink : pronto ? K.luce : K.bordo); const c = on ? K.fondo : K.ink, X = x + w / 2, Y = y + h / 2, q = min(6, w / 12, h / 12);
      if (k === 'sx' || k === 'dx') this.freccia(X, Y, k === 'sx' ? -1 : 1, 0, max(4, q), c); else { if (k !== 'usa') this.freccia(X, Y - 13, 0, k === 'salta' ? -1 : 1, max(3, q * .8), c); else { g.fillStyle = c; for (const [a, b, ww, hh] of [[-6, -20, 3, 12], [-2, -23, 3, 14], [2, -21, 3, 13], [-10, -13, 3, 7], [-7, -10, 13, 9]]) g.fillRect(round(X + a), round(Y + b), ww, hh); } text(g, k === 'usa' ? et || S.usa || 'Usa' : k === 'salta' ? 'Salta' : 'Giù', X, Y + 17, w < 74 ? 15 : 18, c, 'center', 700, w - 6); } g.globalAlpha = 1; }
  }
  // ---------- la stanza fra un sogno e l'altro
  reparto(v) {
    const P = this.P, q = v === 'inizio' ? 0 : P.k / TOT, { m = this.mis } = this, al = v === 'alba', S = al ? this.qui < 1 ? 'dorme' : 'sveglia' : 'dorme'; this.mostra(stanza(this.T, al ? 1 : min(.92, q), this.t0, S)); this.cima(v === 'inizio' ? 'Reparto notte' : al ? 'È giorno' : 'Il reparto', '');
    const s = v === 'inizio' ? 'Un intervento da niente, domattina è già finito. Nora conta all’indietro da dieci. A sette, il letto comincia a muoversi.' : al ? 'Nora apre gli occhi. Dalla finestra entra il sole. Sulla sedia i calzini rossi gocciolano: sanno di mare, di vapore, di neve.' : '', w = min(m.tw - 28, 520); this.scrivi(s, m.tx + m.tw / 2, m.ty + (m.lar ? 36 : 78), w, m.lar ? 16 : 19, K.ink, 'center', m.lar ? 3 : 7); const att = v === 'inizio' ? 9 : 10, f = min(1, this.qui / att), g = this.g, bw = min(180, m.lar ? m.x - 24 : 180), bx = m.lar ? 12 : (this.W - bw) / 2, by = m.lar ? this.H - 24 : min(this.H - 40, m.ty + 200);
    text(g, 'Tocca per proseguire', bx + bw / 2, by - 14, m.lar ? 14 : 15, K.dim, 'center', 700, bw + 30); g.fillStyle = K.tasto; g.fillRect(bx, by, bw, 5); g.fillStyle = K.luce; g.fillRect(bx, by, bw * f, 5); if (this.salta || f >= 1 || this.auto && this.qui > .8) { this.salta = false; if (al) this.finisci(); else this.apri(quale(P.ora)); }
  }
  // ---------- si rivede un sogno già trovato
  scelta(now) {
    const { W, H, g } = this, lar = W > H, co = lar ? 5 : 3, ri = ceil(TOT / co), y0 = 56, gap = 8, cw = (W - 16 - gap * (co - 1)) / co, ch = min((H - y0 - 10 - gap * (ri - 1)) / ri, cw * .625 + 30); text(g, 'Rivedi un sogno', 12, 26, 21, K.ink, 'left', 800); let fatto = false;
    SOGNI.forEach((S, k) => { const x = 8 + (k % co) * (cw + gap), y = y0 + floor(k / co) * (ch + gap), ok = this.trovati.includes(k); this.riq(x, y, cw, ch, K.tasto, ok ? K.bordo : '#141b2c'); if (!ok) { text(g, String(k + 1), x + cw / 2, y + ch / 2, 22, '#7f8cab', 'center', 800); return; } let c = this.mini.get(k); if (!c && !fatto) { fatto = true; const s = new Sogno(k, 1, 7); for (let i = 0; i < 170 && !s.morto && !s.fatto; i++) s.passo(D, s.robot()); const P = s.disegna(this.T); this.mostraIn(P); c = document.createElement('canvas'); c.width = LW; c.height = LH; c.getContext('2d').drawImage(this.foglio, 0, 0); this.mini.set(k, c); }
      const hh = ch - 26, sh = min(LH, LW * hh / (cw - 6)); if (c) g.drawImage(c, 0, (LH - sh) * .8, LW, sh, x + 3, y + 3, cw - 6, hh); text(g, S.nome, x + cw / 2, y + ch - 12, 14, K.ink, 'center', 700, cw - 6); this.ui.push({ x, y, w: cw, h: ch, fn: () => { rumore('tic', .5); this.apri(k); } }); });
    if (!this.trovati.length) this.scrivi('Qui compaiono i sogni che incontri durante la notte.', W / 2, H / 2, W - 60, 19, K.luce, 'center'); else if (this.auto && this.ready(now, 1.5)) this.apri(this.trovati[floor(random() * this.trovati.length)]);
  }
  mostraIn(P) { for (let i = 0; i < 64000; i++) this.im32[i] = P.col[this.T.p[i]]; this.fg.putImageData(this.im, 0, 0); }
}
