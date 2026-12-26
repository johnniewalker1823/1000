// Cielo conteso: i pianeti costruiscono navi, il dito le manda. La logica sta in regole.js, i pianeti dipinti in pittura.js.
import { Base, text, clamp } from '../../js/base.js'; import { rumore } from '../../js/rumori.js'; import { cartone } from '../../js/ritratti.js'; import { UM } from '../../js/seduti.js';
import * as R from './regole.js'; import * as D from './pittura.js';
const TAU = Math.PI * 2, { COL, NEU, velo } = D, INK = '#f4f0e4', GRI = '#b9c6cf', VERDE = '#7be6a8', ROSSO = '#ff8a6e', FONDO = '#070d1a';
const GENTE = [{ n: 'Irsa', seme: 131, f: 1, eta: 44, tr: { sk: 1, cap: 'corti', ab: '#5a2a2a' } }, { n: 'Oren', seme: 246, f: 0, eta: 58, tr: { sk: 2, cap: 'riga', ab: '#3a3f52' } }, { n: 'Teva', seme: 377, f: 1, eta: 33, tr: { sk: 5, cap: 'coda', ab: '#2f4a4a' } }, { n: 'Kiro', seme: 402, f: 0, eta: 37, tr: { sk: 3, cap: 'spazzola', ab: '#4a3560' } }, { n: 'Sefa', seme: 519, f: 1, eta: 63, tr: { sk: 0, cap: 'chignon', ab: '#3b3b46' } }, { n: 'Dovan', seme: 640, f: 0, eta: 49, tr: { sk: 6, cap: 'calvo', ba: 'piena', ab: '#54422a' } }];
const NQ = ['¼', '½', 'Tutte'], FORMA = { specchio: 'Mappa a specchio', sole: 'Un sole in mezzo', corona: 'Pianeti in cerchio', fronte: 'Una fascia contesa', isole: 'Due arcipelaghi' };
const tempo = s => `${s / 60 | 0}:${String(Math.floor(s % 60)).padStart(2, '0')}`, LIVN = ['facile', 'medio', 'difficile'];
const AIUTI = { 0: [[0, 'Trascina il dito dal tuo pianeta azzurro a uno grigio.'], [9, 'In basso scegli quante navi mandare: un quarto, metà o tutte.'], [20, 'Tocca un pianeta per sapere che cosa sa fare.'], [32, 'A terra una nave ne ferma due: servono forze doppie.']], 1: [[2, 'Tocca più pianeti tuoi, poi il bersaglio: partono insieme.'], [16, 'Oppure disegna un cerchio col dito attorno a più pianeti.'], [30, 'Trascina una flotta in volo per cambiarle meta.']], 2: [[2, 'Pianeti rossi: le fucine. Producono molto e si difendono male.'], [16, 'Due flotte nemiche che si incrociano combattono: puoi tagliare la strada.']], 4: [[2, 'Pianeti d’acciaio: i bastioni. Sparano a chi passa nel loro cerchio.']], 6: [[2, 'Pianeti con gli anelli: i giganti. Da lì le navi partono velocissime.']] };

export default class Pianeti extends Base {
  static async prepara() { await D.prepara(); }
  constructor(api) {
    super(api); this.K = 'partita:' + Object.values(api.opt).join('/'); this.stelle = api.load('stelle') || {}; this.quota = 1; this.passoT = api.opt.ritmo === 'svelto' ? 1.5 : 1; this.libera = api.opt.modo === 'libera'; this.foto = new Map(); this.azzera();
    const v = !api.nuova && api.load(this.K); if (v?.m) { this.mis = v.mis; this.avviaCon(v.m, true); this.partito = true; } else if (this.libera) this.nuovaLibera(); else { this.fase = 'cieli'; this.pag = 0; const p = this.prossima(); this.scegliCielo(p); this.pag = p / 10 | 0; }
  }
  azzera() { this.sel = new Set(); this.selF = null; this.gesto = null; this.lampi = []; this.colpi = []; this.acc = 0; this.card = null; this.avvisi = new Map(); this.nav = null; this.onde = []; this.umori = []; this.prima = null; this.noto = new Set(); this.finale = null; this.tMin = 0; }
  prossima() { for (let i = 0; i < 40; i++) if (!this.stelle[i]) return i; return 39; }
  aperto(i) { return i <= Object.values(this.stelle).filter(Boolean).length + 1; }
  scegliCielo(i) { this.mis = i; const q = R.missione(i); this.vista = R.mappa(q.sd, q); this.palle = null; }
  nuovaLibera() { this.mis = null; this.avviaCon(R.mappa(1 + Math.floor(Math.random() * 1e6), { avv: +this.api.opt.avversari || 1 })); }
  avviaCon(m, ripresa) {
    this.azzera(); this.m = m; m.ev = []; m.chi ??= [0, 1, 2].map(i => ((this.mis ?? m.sd) + i * 2 + (i ? 1 : 0)) % 6).filter((x, i, a) => a.indexOf(x) === i); while (m.chi.length < 3) m.chi.push([0, 1, 2, 3, 4, 5].find(x => !m.chi.includes(x)));
    const L = this.mis != null ? R.livello(R.missione(this.mis).forza) : R.LIV[LIVN[this.lv]]; this.menti = Array.from({ length: m.N - 1 }, (_, i) => { const q = new R.Mente(i + 1, L, m.sd + i * 17 + (m.t | 0)); q.tp += 1; return q; });
    this.fase = 'gioco'; this.partito = ripresa || this.mis !== 0; this.palle = null; this.tSalva = 0; this.over2 = false; this.forze = R.forze(m); this.partita0 = m.t; geoPronta(m);
  }
  salvaOra() { if (this.fase !== 'gioco' || this.finale || !this.m) return; const { ev, ...m } = this.m; this.api.save(this.K, JSON.parse(JSON.stringify({ mis: this.mis, m }, (k, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : k === 'o1' ? undefined : v))); }
  close() { this.salvaOra(); }
  resize() { this.palle = null; this.sfondo = null; }

  // ---------- misure e disegni preparati ----------
  misura() {
    const { W, H } = this, o = this.oriz = W > H * 1.15, d = this.d = this.g.canvas.width / W || 1; if (this.palle) return; const m = this.fase === 'cieli' ? this.vista : this.m;
    if (this.fase === 'cieli') { const z = this.zonaCieli(); this.campo(z.mx, z.my, z.mw, z.mh, o); } else if (o) this.campo(156, 5, W - 156 - 88, H - 10, true); else this.campo(3, 70, W - 6, H - 70 - 68, false);
    const S = this.S, u = S * d; this.palle = m.P.map((p, i) => { const v = (i * 7 + (m.sd % 5)) % 2; return { s: new D.Sfera(p.k, v, p.r * u, i + m.sd), a: p.k === 'gigante' ? [D.anelli(p.r * u, v, false), D.anelli(p.r * u, v, true)] : null }; }); this.soleS = m.sole ? new D.Sfera('sole', 0, m.sole.r * u, m.sd) : null;
    this.aloni = [...COL, NEU].map((c, i) => D.alone(c, 32 * u, i > 3 ? .45 : 1)); this.aloneSole = D.alone('#ffb347', 40 * u, 1.3); this.navi = COL.map((_, i) => D.nave(i, u)); this.naviF = COL.map((_, i) => D.nave(i, u * .8, false)); this.scin = D.scintilla(20 * d); this.scinC = COL.map(c => D.scintilla(20 * d, c));
    if (!this.sfondo || this.sfondo.sd !== m.sd) { this.sfondo = D.cielo(W * d, H * d, m.sd); this.sfondo.sd = m.sd; }
  }
  campo(x, y, w, h, o) { const a = o ? R.LH : R.LW, b = o ? R.LW : R.LH; this.S = Math.min(w / a, h / b, 1.9); this.ox = x + (w - a * this.S) / 2; this.oy = y + (h - b * this.S) / 2; }
  X(x, y) { return this.ox + (this.oriz ? R.LH - y : x) * this.S; } Y(x, y) { return this.oy + (this.oriz ? x : y) * this.S; }
  volto(k, u) { const c = k + u; let q = this.foto.get(c); if (!q) { const G = GENTE[k], i = new Image(); q = { i, c: null }; i.onload = () => { const t = D.tela(120, 120), g = t.getContext('2d'); g.beginPath(); g.arc(60, 60, 60, 0, TAU); g.clip(); g.drawImage(i, 26, 44, 188, 188, 0, 0, 120, 120); q.c = t; }; i.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(cartone({ seme: G.seme, f: !!G.f, eta: G.eta, es: UM[u], tr: { ex: '', le: '', ...G.tr } }).replace(/<svg(?![^>]*xmlns=)/, '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="290"').replace('width:100%;', '')); this.foto.set(c, q); } return q.c || this.foto.get(k + 'neutro')?.c; }

  // ---------- un fotogramma ----------
  frame(now) {
    this.begin(now, FONDO); this.misura(); if (this.fase === 'cieli') return this.cieli(now); const { m } = this;
    if (this.partito) { this.acc += this.dt * this.passoT; let n = 0; while (this.acc >= R.PASSO && n++ < 6) { this.acc -= R.PASSO; if (!this.finale) for (const q of this.menti) q.vivi(m, R.PASSO); R.passa(m); this.eventi(); } if (n >= 6) this.acc = 0; }
    if (this.partito && !this.finale && (this.tSalva += this.dt) > 5) { this.tSalva = 0; this.salvaOra(); }
    if ((this.tMin -= this.dt) < 0) { this.tMin = .3; this.minacce(); this.forze = R.forze(m); }
    if (m.t > R.USURA[0] && !m.usura) { m.usura = true; this.avviso('Le difese a terra cominciano a logorarsi: fra tre minuti una nave ne fermerà una sola.', 7); }
    if (!this.finale && (m.vince !== null || m.fuori[0])) this.chiudi(m.vince === 0 && !m.fuori[0]);
    this.scena(now); this.gesti(now); this.barra(now); this.orologio(); this.quote(); this.scritte(now); if (this.finale) this.esito(now);
  }
  minacce() { const { m } = this; this.avvisi.clear(); m.P.forEach((p, i) => { if (p.o !== 0) return; const v = R.prevedi(m, i, 90); if (v.cade) this.avvisi.set(i, { t: m.t + v.cade[0], da: v.o }); }); }
  umore(k, u, s = 2.6) { this.umori[k] = { u, f: this.now + s }; }
  eventi() {
    const { m } = this, E = m.ev, lib = !this.finale; for (const e of E) {
      if (e[0] === 'colpo') { const [, n, z, va, o] = e; n.mi = Math.atan2(z.y - n.y, z.x - n.x); n.mt = this.now + .4; if (this.colpi.length < 90) this.colpi.push({ x1: n.x, y1: n.y, x2: z.x, y2: z.y, o, t: this.now }); if (va) rumore('spillo', .1, .8 + Math.random() * .5); }
      else if (e[0] === 'cannone') { const [, p, n] = e; this.colpi.push({ x1: p.x, y1: p.y, r: p.r + 7, x2: n.x, y2: n.y, o: p.o, t: this.now, g: 1 }); rumore('laser', .13, .7); }
      else if (e[0] === 'cade') this.lampo(e[1].x, e[1].y, 1);
      else if (e[0] === 'urto') { this.lampo(e[1].x, e[1].y, .8, e[3]); rumore('colpo', .16, .8 + Math.random() * .4); }
      else if (e[0] === 'preso') { const [, p, prima, o] = e; this.onde.push({ p, o, t: this.now }); if (o === 0) { rumore('potere', .4); this.api.buzz(20); if (prima > 0) this.umore(prima, 'male'); } else { this.umore(o, prima === 0 ? 'ghigno' : 'sicuro'); if (prima > 0) this.umore(prima, 'male'); if (prima === 0) { rumore('guaio', .4); this.api.buzz(50); } } const i = m.P.indexOf(p); if (o !== 0) this.sel.delete(i); }
      else if (e[0] === 'parte') { const f = e[1], b = m.P[f.a]; this.onde.push({ p: m.P[f.da], o: f.o, t: this.now, v: 1 }); if (f.o === 0) { rumore('salto', .22, .7); if (b.o > 0 && f.n.length > 12) this.umore(b.o, 'stupore', 1.8); } else if (b.o === 0 && f.n.length > 5) { rumore('allarme', .16, .7); this.umore(f.o, 'sicuro'); } }
      else if (e[0] === 'devia' && e[1].o === 0 && m.P[e[1].a].o !== 0) { for (let i = 1; i < m.N; i++) if (Math.random() < .5) this.umore(i, 'dubita', 1.6); }
      else if (e[0] === 'fuori' && e[1] > 0 && lib) { this.avviso(`${this.nome(e[1])} non ha più niente.`); }
    } E.length = 0;
  }
  nome(k) { return k ? GENTE[this.m.chi[k - 1]].n : 'Tu'; }
  avviso(s, t = 4) { this.nota = { s, f: this.now + t }; }
  lampo(x, y, k, o) { if (this.lampi.length < 160) this.lampi.push({ x, y, k: k * (.8 + Math.random() * .5), t: this.now, o }); }

  scena(now) {
    const { g, m, S, d } = this, P = m.P, k = this.partito ? this.acc / R.PASSO : 0, t = now; g.drawImage(this.sfondo, 0, 0, this.W, this.H);
    this.sfere(m, t);
    // cerchi di tiro dei bastioni
    for (const p of P) if (p.k === 'bastione') { g.strokeStyle = velo(p.o < 0 ? NEU : COL[p.o], p.o < 0 ? .16 : .34); g.lineWidth = 1.2; g.setLineDash([3, 6]); g.lineDashOffset = -t * 3; g.beginPath(); g.arc(this.X(p.x, p.y), this.Y(p.x, p.y), (p.r + R.TIPI.bastione.t) * S, 0, TAU); g.stroke(); g.setLineDash([]); if (p.o >= 0) { g.fillStyle = velo(COL[p.o], .035); g.fill(); } }
    if (m.sole) this.sole(m.sole, t);
    for (let i = 0; i < P.length; i++) this.dietro(P[i], this.palle[i], t);
    this.flotte(k, t); for (let i = 0; i < P.length; i++) this.davanti(P[i], this.palle[i], t, i);
    // colpi e lampi
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; this.colpi = this.colpi.filter(c => t - c.t < (c.g ? .22 : .13));
    for (const c of this.colpi) { let x = this.X(c.x1, c.y1), y = this.Y(c.x1, c.y1); const X = this.X(c.x2, c.y2), Y = this.Y(c.x2, c.y2), a = 1 - (t - c.t) / (c.g ? .22 : .13); if (c.g) { const q = Math.atan2(Y - y, X - x); x += Math.cos(q) * c.r * S; y += Math.sin(q) * c.r * S; } g.strokeStyle = velo(COL[c.o], .75 * a); g.lineWidth = c.g ? 2.6 : 1.3; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); }
    this.lampi = this.lampi.filter(l => t - l.t < .45); for (const l of this.lampi) { const u = (t - l.t) / .45, q = (5 + 9 * u) * l.k * S; g.globalAlpha = (1 - u) ** 1.5; g.drawImage(l.o === undefined ? this.scin : this.scinC[l.o], this.X(l.x, l.y) - q, this.Y(l.x, l.y) - q, q * 2, q * 2); }
    g.globalAlpha = 1; g.lineCap = 'butt'; g.globalCompositeOperation = 'source-over';
    this.onde = this.onde.filter(o => t - o.t < (o.v ? .5 : 1)); for (const o of this.onde) { const u = (t - o.t) / (o.v ? .5 : 1), a = (1 - u) ** 1.4; g.strokeStyle = velo(COL[o.o], a * (o.v ? .6 : .95)); g.lineWidth = o.v ? 2 : 4 * (1 - u) + 1; g.beginPath(); g.arc(this.X(o.p.x, o.p.y), this.Y(o.p.x, o.p.y), (o.p.r + 5 + u * (o.v ? 12 : 34)) * S, 0, TAU); g.stroke(); }
    this.targhe(t);
  }
  // si ridipingono due pianeti a fotogramma: girano piano, non serve di più
  sfere(m, t) { const n = this.palle.length; this.gs = ((this.gs || 0) + 1); this.palle[this.gs * 2 % n].s.fai(t); this.palle[(this.gs * 2 + 1) % n].s.fai(t); if (this.soleS && this.gs % 5 === 0) this.soleS.fai(t); }
  sole(s, t) { const { g, S } = this, x = this.X(s.x, s.y), y = this.Y(s.x, s.y), r = s.r * S; g.globalCompositeOperation = 'lighter'; for (const [k, a] of [[1.75, .9], [2.5, .4]]) { const q = r * k * (1 + .025 * Math.sin(t * .9 + k)); g.globalAlpha = a; g.drawImage(this.aloneSole, x - q, y - q, q * 2, q * 2); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(this.soleS.c, x - r - 1 / this.d, y - r - 1 / this.d, this.soleS.N / this.d, this.soleS.N / this.d); }
  dietro(p, q, t) { const { g, S, d } = this, x = this.X(p.x, p.y), y = this.Y(p.x, p.y), r = p.r * S * 1.75; g.drawImage(this.aloni[p.o < 0 ? 4 : p.o], x - r, y - r, r * 2, r * 2); if (q.a) { const w = q.a[0].width / d; g.drawImage(q.a[0], x - w / 2, y - w / 2, w, w); } }
  davanti(p, q, t, i) {
    const { g, S, d } = this, x = this.X(p.x, p.y), y = this.Y(p.x, p.y), r = p.r * S, w = q.s.N / d, c = p.o < 0 ? NEU : COL[p.o]; g.drawImage(q.s.c, x - w / 2, y - w / 2, w, w); if (q.a) { const w = q.a[1].width / d; g.drawImage(q.a[1], x - w / 2, y - w / 2, w, w); }
    // il cerchio dice di chi è e quanto è pieno
    const R1 = r + 4 * S; g.lineWidth = 2.6; g.strokeStyle = velo(c, p.o < 0 ? .3 : .28); g.beginPath(); g.arc(x, y, R1, 0, TAU); g.stroke(); if (p.o >= 0) { g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.arc(x, y, R1, -TAU / 4, -TAU / 4 + TAU * Math.min(1, p.n / p.cap)); g.stroke(); }
    if (p.k === 'bastione') for (let j = 0; j < 3; j++) { const a = t * .22 + j * TAU / 3 + i; g.save(); g.translate(x + Math.cos(a) * (r + 7 * S), y + Math.sin(a) * (r + 7 * S)); g.rotate(a); g.scale(S, S); g.fillStyle = '#141b2a'; g.fillRect(-3.4, -4.4, 5.2, 8.8); g.fillStyle = '#cfd8e6'; g.fillRect(-2.6, -3.6, 3.6, 7.2); g.fillStyle = c; g.fillRect(-2.6, -.9, 3.6, 1.8); g.fillStyle = '#e8eef8'; g.fillRect(1, -1.1, 6, 2.2); g.restore(); }
    // qualche nave di guardia che gira attorno
    if (p.o >= 0) { const n = Math.min(9, Math.ceil(p.n / 7)), s = this.naviF[p.o], O = r + (p.k === 'bastione' ? 13 : 9.5) * S, u = S * d * .8; for (let j = 0; j < n; j++) { const a = t * (.5 * 26 / (p.r + 9)) + j * TAU / n + i * 1.7; g.setTransform(-Math.sin(a), Math.cos(a), -Math.cos(a), -Math.sin(a), (x + Math.cos(a) * O) * d, (y + Math.sin(a) * O) * d); g.drawImage(s, -19 * u, -5.5 * u); } g.setTransform(d, 0, 0, d, 0, 0); }
    const px = clamp(r * .82, 16, 24), s = String(Math.floor(p.n)); g.font = `800 ${px}px Display, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 4.5; g.strokeStyle = 'rgba(4,8,18,.86)'; g.strokeText(s, x, y + 1); g.fillStyle = '#fff'; g.fillText(s, x, y + 1);
    const av = this.avvisi.get(i); if (av && !this.finale) { const u = .5 + .5 * Math.sin(t * 7), z = Math.max(0, av.t - this.m.t); g.strokeStyle = velo(COL[av.da] || ROSSO, .4 + .6 * u); g.lineWidth = 3; g.setLineDash([7, 5]); g.beginPath(); g.arc(x, y, R1 + 6 + u * 2, 0, TAU); g.stroke(); g.setLineDash([]); this.pillola(`Cade fra ${Math.ceil(z / this.passoT)} s`, x, y + (y + R1 + 40 > this.H - (this.oriz ? 6 : 70) ? -(R1 + 20) : R1 + 20), 14, '#fff', velo('#a3281a', .92)); }
  }
  pillola(s, x, y, px, c, f, bordo) { const { g } = this; g.font = `700 ${px}px Body, sans-serif`; const w = g.measureText(s).width + 16, h = px + 9, a = this.oriz ? 4 : 4; x = clamp(x, a + w / 2, this.W - a - w / 2); g.fillStyle = f; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); if (bordo) { g.strokeStyle = bordo; g.lineWidth = 1.5; g.stroke(); } g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 1); return [x, w, h]; }
  flotte(k, t) {
    const { g, m, S, d, oriz } = this, u = S * d, ax = 19 * u, ay = 5.5 * u, dt = this.dt; const q = {};
    // la scia lunga della flotta segue la rotta percorsa
    g.lineCap = 'round'; for (const f of m.F) { let s0 = -1e9, s1 = 1e9; for (const n of f.n) { if (n.s > s0) s0 = n.s; if (n.s < s1) s1 = n.s; } const a = Math.max(f.r0 > 0 ? f.r0 : 0, s1 - 46); if (s0 - a < 4) continue; const z = Math.min(s0 - 4, f.L); for (const [w, al] of [[9, .07], [3.5, .1]]) { g.strokeStyle = velo(COL[f.o], al); g.lineWidth = w * S; g.beginPath(); for (let s = a, i = 0; s < z; s += 7, i++) { R.punto(f, s, q); const X = this.X(q.x, q.y), Y = this.Y(q.x, q.y); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); } } g.lineCap = 'butt';
    for (const f of m.F) { const im = this.navi[f.o], B = m.P[f.a]; let cx = 0, cy = 0, c = 0; for (const n of f.n) {
      const x = n.px + (n.x - n.px) * k, y = n.py + (n.y - n.py) * k, vx = n.x - n.px, vy = n.y - n.py; cx += x; cy += y; c++; if (n.s < f.r0 - 4) continue; let h = n.mt > t ? n.mi : vx * vx + vy * vy > .002 ? Math.atan2(vy, vx) : n.h1 ?? 0; if (n.h1 === undefined || !(n.h1 === n.h1)) n.h1 = h; let e = h - n.h1; e -= TAU * Math.round(e / TAU); n.h1 += e * Math.min(1, dt * 9); const an = n.h1 + (oriz ? Math.PI / 2 : 0), C = Math.cos(an), Z = Math.sin(an), o = Math.sin(t * 2.6 + n.w * 3 + n.s * .05) * .5; g.setTransform(C, Z, -Z, C, (this.ox + (oriz ? R.LH - y : x) * S) * d, (this.oy + (oriz ? x : y) * S) * d); g.drawImage(im, -ax, -ay + o * u); }
      f.cx = cx / c; f.cy = cy / c; } g.setTransform(d, 0, 0, d, 0, 0);
  }
  targhe() { const { m, S } = this; for (const f of m.F) { if (f.n.length < 3 || f.cx === undefined) continue; const A = m.P[f.da]; if (f.r0 > 0 && Math.hypot(f.cx - A.x, f.cy - A.y) < A.r + 6) continue; const x = this.X(f.cx, f.cy), y = this.Y(f.cx, f.cy), si = this.selF === f.id; this.pillola(String(f.n.length), x, y - 17 * S - 4, 14, si ? FONDO : COL[f.o], si ? COL[0] : 'rgba(5,10,22,.72)'); } }

  // ---------- il dito ----------
  pianetaA(x, y, solo) { let b = -1, md = 1e9; this.m.P.forEach((p, i) => { if (solo !== undefined && p.o !== solo) return; const d = Math.hypot(this.X(p.x, p.y) - x, this.Y(p.x, p.y) - y), r = Math.max(p.r * this.S + 7, 25); if (d < r && d - p.r * this.S < md) { md = d - p.r * this.S; b = i; } }); return b; }
  flottaA(x, y) { let b = null, md = 27; for (const f of this.m.F) if (f.o === 0) for (const n of f.n) { if (n.s < f.r0) continue; const d = Math.hypot(this.X(n.x, n.y) - x, this.Y(n.x, n.y) - y); if (d < md) { md = d; b = f; } } return b; }
  touch(p) {
    if (this.fase !== 'gioco' || this.finale || this.gesto) return; const i = this.pianetaA(p.x, p.y), f = i < 0 ? this.flottaA(p.x, p.y) : null; this.gesto = { id: p.id, x0: p.x, y0: p.y, x: p.x, y: p.y, da: i, mio: i >= 0 && this.m.P[i].o === 0, fl: f?.id, via: false, pt: [[p.x, p.y]], S: new Set(), so: null, st: 0, sel0: this.sel.size > 0 }; this.card = null;
  }
  move(p) { const q = this.gesto; if (!q || q.id !== p.id) return; q.x = p.x; q.y = p.y; if (!q.via && Math.hypot(p.x - q.x0, p.y - q.y0) > 11) { q.via = true; if (q.mio) { if (!this.sel.has(q.da)) this.sel.clear(); this.sel.add(q.da); this.selF = null; } else if (q.fl) { this.sel.clear(); this.selF = q.fl; } } if (q.via && q.da < 0 && !q.fl) { const l = q.pt.at(-1); if (Math.hypot(l[0] - p.x, l[1] - p.y) > 7) q.pt.push([p.x, p.y]); } }
  lift(p) {
    const q = this.gesto; if (!q || q.id !== p.id) return; this.gesto = null; const m = this.m; if (this.finale) return;
    if (q.via) {
      if (q.mio || q.fl) { const b = this.pianetaA(q.x, q.y); if (b < 0) { if (!q.fl && !q.sel0) this.sel.clear(); this.selF = null; return; } if (q.fl) { this.devia(q.fl, b); return; } if (this.sel.size === 1 && this.sel.has(b)) { this.sel.clear(); return; } this.manda(b); return; }
      if (q.da >= 0) return; const L = q.pt; let n = 0; if (L.length > 5) { this.sel.clear(); this.selF = null; m.P.forEach((z, i) => { if (z.o === 0 && dentro(L, this.X(z.x, z.y), this.Y(z.x, z.y))) { this.sel.add(i); n++; } }); if (n) rumore('tic', .5); } return;
    }
    // tocco semplice
    if (q.da >= 0) { if (this.selF && m.F.some(f => f.id === this.selF)) { this.devia(this.selF, q.da); return; } this.selF = null; if (q.mio) { this.sel.has(q.da) ? this.sel.delete(q.da) : this.sel.add(q.da); rumore('tic', .5); this.scheda(q.da); } else if (this.sel.size) this.manda(q.da); else this.scheda(q.da); }
    else if (q.fl) { this.selF = this.selF === q.fl ? null : q.fl; this.sel.clear(); rumore('tic', .5); if (this.selF) this.avviso('Tocca o trascina verso la nuova meta.', 3); } else { this.sel.clear(); this.selF = null; }
  }
  cancel() { this.gesto = null; this.salvaOra(); }
  scheda(i) { this.card = { i, f: this.now + 5 }; }
  manda(b) { const { m } = this; let n = 0; for (const a of this.sel) if (a !== b && m.P[a].o === 0) { const f = R.manda(m, 0, a, b, R.QUOTE[this.quota]); if (f) n += f.n.length; } if (n) { this.partito = true; this.api.buzz(12); this.card = null; } else this.avviso('Troppe poche navi per partire.', 2); this.sel.clear(); this.ordini = (this.ordini || 0) + 1; }
  devia(id, b) { R.devia(this.m, 0, id, b); rumore('salto', .2, .9); this.selF = null; this.sel.clear(); }
  key(k) { if ('123'.includes(k)) this.quota = +k - 1; }
  // che cosa succederebbe mandando adesso
  stima(S, b, id) {
    const { m } = this, P = m.P, B = P[b], d = R.dif(m, B.k), A = R.arrivi(m, b, f => f.id !== id); const mie = []; let n = 0, T = 0, perse = 0;
    if (id) { const f = m.F.find(f => f.id === id); if (!f) return null; n = f.n.length; T = Math.max(0, (Math.hypot(f.cx - B.x, f.cy - B.y) - B.r)) / f.v; A.push([T, 0, n]); }
    else for (const a of S) { if (a === b) continue; const x = R.quante(P[a], R.QUOTE[this.quota]); if (!x) continue; const t = R.durata(m, a, b) + (x > 15 ? .6 : .2), z = R.pedaggio(m, 0, a, b, R.VEL * R.TIPI[P[a].k].v); n += x; perse = Math.max(perse, z); T = Math.max(T, t); const v = [t, 0, x]; mie.push(v); A.push(v); }
    if (n) { perse = Math.min(n, Math.round(perse)); for (const v of mie) v[2] -= perse * v[2] / n; }
    if (!n) return null; A.sort((x, y) => x[0] - y[0]); const v = R.prevedi(m, b, T + .8, A), s1 = `${n} navi · ${Math.max(1, Math.round(T / this.passoT))} s${perse ? ` · cannoni −${perse}` : ''}`;
    if (v.o === 0) return { s1, s2: B.o === 0 ? `Saranno ${Math.floor(v.n)}` : `Lo prendi, ne restano ${Math.max(0, Math.floor(v.n))}`, c: VERDE }; return { s1, s2: `Ne servono altre ${Math.ceil(v.n * d) + 1}`, c: ROSSO };
  }
  rotta(p, da, fino, c, t) { const { g } = this; g.strokeStyle = c; g.lineWidth = 3; g.setLineDash([8, 7]); g.lineDashOffset = -t * 34; g.beginPath(); let a = false; for (let i = 0; i < p.length; i += 2) { const s = i / 2 * R.CAMPO; if (s < da || s > fino) continue; const X = this.X(p[i], p[i + 1]), Y = this.Y(p[i], p[i + 1]); a ? g.lineTo(X, Y) : g.moveTo(X, Y); a = true; } g.stroke(); g.setLineDash([]); }
  gesti(t) {
    const { g, m, S } = this, P = m.P, q = this.gesto; for (const i of [...this.sel]) if (P[i].o !== 0) this.sel.delete(i); if (this.selF && !m.F.some(f => f.id === this.selF)) this.selF = null;
    for (const i of this.sel) { const p = P[i], x = this.X(p.x, p.y), y = this.Y(p.x, p.y), r = p.r * S + 11 + Math.sin(t * 5); g.strokeStyle = '#fff'; g.lineWidth = 2.6; for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(x, y, r, j * TAU / 4 + t * .5, j * TAU / 4 + t * .5 + .95); g.stroke(); } }
    if (this.selF) { const f = m.F.find(f => f.id === this.selF); if (f?.cx !== undefined) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.setLineDash([6, 5]); g.beginPath(); g.arc(this.X(f.cx, f.cy), this.Y(f.cx, f.cy), 24, 0, TAU); g.stroke(); g.setLineDash([]); } }
    if (!q?.via) return;
    if (!q.mio && !q.fl) { if (q.da < 0 && q.pt.length > 1) { g.strokeStyle = velo(COL[0], .9); g.fillStyle = velo(COL[0], .1); g.lineWidth = 2.5; g.beginPath(); q.pt.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.fill(); g.stroke(); for (const p of P) if (p.o === 0 && dentro(q.pt, this.X(p.x, p.y), this.Y(p.x, p.y))) { g.strokeStyle = '#fff'; g.beginPath(); g.arc(this.X(p.x, p.y), this.Y(p.x, p.y), p.r * S + 11, 0, TAU); g.stroke(); } } return; }
    const b = this.pianetaA(q.x, q.y);
    // fermarsi un attimo su un altro pianeta proprio lo aggiunge a chi parte
    if (q.mio && b >= 0 && P[b].o === 0 && !this.sel.has(b)) { if (q.so !== b) { q.so = b; q.st = 0; } q.st += this.dt; const u = Math.min(1, q.st / .4); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(this.X(P[b].x, P[b].y), this.Y(P[b].x, P[b].y), P[b].r * S + 11, -TAU / 4, -TAU / 4 + TAU * u); g.stroke(); } else { if (q.so != null && q.st >= .4 && b !== q.so && P[q.so].o === 0) { this.sel.add(q.so); rumore('tic', .5); } q.so = null; }
    const st = b >= 0 && !(q.mio && this.sel.size === 1 && this.sel.has(b)) ? this.stima(this.sel, b, q.fl) : null;
    if (q.fl) { const f = m.F.find(f => f.id === q.fl); if (!f || f.cx === undefined) return; const x = this.X(f.cx, f.cy), y = this.Y(f.cx, f.cy); this.freccia(x, y, b >= 0 ? this.X(P[b].x, P[b].y) : q.x, b >= 0 ? this.Y(P[b].x, P[b].y) : q.y, st?.c || '#fff', t); }
    else for (const a of this.sel) { if (a === b) continue; const A = P[a]; if (b >= 0) { const s = R.strada(m, a, b); this.rotta(s.p, A.r + 6, s.L - P[b].r - 6, st?.c || '#fff', t); } else this.freccia(this.X(A.x, A.y), this.Y(A.x, A.y), q.x, q.y, velo('#ffffff', .75), t, A.r * S + 6); }
    if (b >= 0 && st) { const p = P[b], x = this.X(p.x, p.y), y = this.Y(p.x, p.y), r = p.r * S; g.strokeStyle = st.c; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r + 11, 0, TAU); g.stroke(); this.fumetto(st, x, y, r); }
  }
  freccia(x, y, X, Y, c, t, r = 0) { const { g } = this, l = Math.hypot(X - x, Y - y); if (l < r + 4) return; const a = (X - x) / l, b = (Y - y) / l; g.strokeStyle = c; g.lineWidth = 3; g.setLineDash([8, 7]); g.lineDashOffset = -t * 34; g.beginPath(); g.moveTo(x + a * r, y + b * r); g.lineTo(X, Y); g.stroke(); g.setLineDash([]); }
  // il dito copre il bersaglio: la previsione sta sopra, o sotto se non c'è posto
  fumetto(st, x, y, r) { const { g } = this; g.font = '800 17px Display, sans-serif'; const w1 = g.measureText(st.s2).width; g.font = '700 14px Body, sans-serif'; const w = Math.max(w1, g.measureText(st.s1).width) + 24, h = 50, su = y - r - 34 - h > (this.oriz ? 4 : 66), Y = su ? y - r - 34 - h : y + r + 34, X = clamp(x - w / 2, this.oriz ? 158 : 6, this.W - w - (this.oriz ? 90 : 6)); g.fillStyle = 'rgba(6,12,26,.93)'; g.strokeStyle = st.c; g.lineWidth = 2; g.beginPath(); g.roundRect(X, Y, w, h, 10); g.fill(); g.stroke(); text(g, st.s2, X + w / 2, Y + 17, 17, st.c); text(g, st.s1, X + w / 2, Y + 37, 14, INK, 'center', 700); }

  // ---------- chi c'è attorno ----------
  barra(t) {
    const { g, m, W, oriz } = this, F = this.forze, tot = F.reduce((a, b) => a + b, 0) || 1, N = m.N; g.fillStyle = 'rgba(5,9,20,.72)'; if (oriz) g.fillRect(0, 0, 152, this.H); else g.fillRect(0, 0, W, 66);
    const viso = (k, x, y, r) => { const ou = this.umori[k], M = this.menti[k - 1], u = m.fuori[k] ? 'male' : ou && ou.f > t ? ou.u : F[k] > tot * .62 ? 'ride' : M?.umore === 'incerto' ? 'incerto' : M?.umore === 'pensa' ? 'pensa' : 'neutro', im = this.volto(m.chi[k - 1], u); this.volto(m.chi[k - 1], 'neutro'); g.globalAlpha = m.fuori[k] ? .35 : 1; g.fillStyle = '#1b2436'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); if (im) g.drawImage(im, x - r, y - r, r * 2, r * 2); g.strokeStyle = COL[k]; g.lineWidth = 2.5; g.stroke(); };
    const barra = (x, y, w, h) => { let a = x; g.save(); g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.clip(); for (let k = 0; k < N; k++) { const l = w * F[k] / tot; g.fillStyle = COL[k]; g.fillRect(a, y, l + .5, h); a += l; } g.restore(); };
    if (oriz) { let y = 12; barra(12, y, 128, 8); y = 42; text(g, 'Tu', 14, y, 16, COL[0], 'left'); text(g, String(Math.round(F[0])), 140, y, 18, INK, 'right'); y += 40; const p = Math.min(66, (this.H - y - 20) / 3); for (let k = 1; k < N; k++) { viso(k, 34, y + 8, 21); text(g, this.nome(k), 64, y, 15, COL[k], 'left', 700); text(g, m.fuori[k] ? 'fuori' : String(Math.round(F[k])), 64, y + 19, 16, m.fuori[k] ? GRI : INK, 'left'); g.globalAlpha = 1; y += p; } }
    else { const w = W - 66, z = 44, c = (w - z - 6) / (N - 1); text(g, 'Tu', 12, 17, 15, COL[0], 'left'); text(g, String(Math.round(F[0])), 12, 38, 18, INK, 'left'); for (let k = 1; k < N; k++) { const x = z + 10 + (k - 1) * c + (N === 2 ? c * .22 : 0); viso(k, x + 16, 27, 17); text(g, this.nome(k), x + 37, 18, 14, COL[k], 'left', 700); text(g, m.fuori[k] ? 'fuori' : String(Math.round(F[k])), x + 37, 37, 16, m.fuori[k] ? GRI : INK, 'left'); g.globalAlpha = 1; } barra(10, 53, W - 20, 7); }
  }
  orologio() { const { g, m, oriz, W } = this; text(g, tempo(m.t), oriz ? W - 44 : W - 10, oriz ? this.H - 14 : 79, 14, GRI, oriz ? 'center' : 'right', 700); }
  quote() {
    const { W, H, g, oriz } = this, bt = (i, x, y, w, h) => { const s = this.quota === i; this.btn('', x, y, w, h, () => { this.quota = i; rumore('tic', .4); }, { bg: s ? COL[0] : 'rgba(24,40,64,.94)' }); g.strokeStyle = s ? '#fff' : velo(COL[0], .5); g.lineWidth = 1.5; g.beginPath(); g.roundRect(x, y, w, h, 9); g.stroke();
      const n = [1, 2, 4][i], q = this.naviF[0], u = 1 / (this.S * this.d * .8), a = oriz ? y + h * .32 : y + h / 2, tx = oriz ? x + w / 2 : x + w * .7, b = oriz ? x + w / 2 : x + w * .3; for (let j = 0; j < 4; j++) { const X = b + (j - 1.5) * 11, l = 15; g.save(); g.globalAlpha = j < n ? 1 : .22; g.translate(X, a); g.rotate(-TAU / 4); if (s) { g.fillStyle = FONDO; g.beginPath(); g.moveTo(6, 0); g.lineTo(-5, -4.4); g.lineTo(-2.6, 0); g.lineTo(-5, 4.4); g.fill(); } else g.drawImage(q, -19 * 1.25, -5.5 * 1.25, q.width * u * 1.25, q.height * u * 1.25); g.restore(); } text(g, NQ[i], tx, oriz ? y + h * .7 : y + h / 2 + 1, i === 2 ? 17 : 24, s ? FONDO : INK); };
    if (oriz) { const h = Math.min(86, (H - 72 - 40) / 3); for (let i = 0; i < 3; i++) bt(i, W - 80, 66 + i * (h + 8), 72, h); } else { const w = (W - 32) / 3; for (let i = 0; i < 3; i++) bt(i, 8 + i * (w + 8), H - 60, w, 52); }
  }
  scritte(t) {
    const { g, m, W } = this, x0 = this.oriz ? 160 : 6, w = Math.min(420, (this.oriz ? W - 160 - 90 : W - 12)), x = this.oriz ? x0 + (W - 250 - w) / 2 : (W - w) / 2; let y0 = this.oriz ? 6 : 70; if (this.gesto?.via) return;
    if (this.card?.f > t) { const p = m.P[this.card.i], T = R.TIPI[p.k], c = p.o < 0 ? NEU : COL[p.o], di = p.o < 0 ? 'di nessuno' : p.o ? `di ${this.nome(p.o)}` : 'tuo'; g.fillStyle = 'rgba(6,12,26,.94)'; g.strokeStyle = c; g.lineWidth = 2; const L = righe(g, T.s, w - 24), h = 62 + L.length * 18; if (this.Y(p.x, p.y) < this.H * .5) y0 = this.H - (this.oriz ? 6 : 70) - h; g.beginPath(); g.roundRect(x, y0, w, h, 10); g.fill(); g.stroke(); text(g, T.n, x + 12, y0 + 18, 18, INK, 'left'); text(g, di, x + w - 12, y0 + 18, 15, c, 'right', 700); L.forEach((s, i) => text(g, s, x + 12, y0 + 40 + i * 18, 14.5, INK, 'left', 400)); text(g, `Una nave ogni ${(1 / p.rate / this.passoT).toFixed(1).replace('.', ',')} s · posto per ${p.cap} · a terra 1 ne ferma ${R.dif(m, p.k).toFixed(1).replace('.0', '').replace('.', ',')}`, x + 12, y0 + h - 13, 14, GRI, 'left', w - 24, 400); return; }
    let s = null; if (this.nota?.f > t) s = this.nota.s; else if (this.mis != null && this.partita0 < 1) { const L = AIUTI[this.mis]; if (L) for (const [a, z] of L) if (m.t >= a && m.t < a + 9) s = z; }
    if (s) { g.font = '700 15px Body, sans-serif'; const L = righe(g, s, w - 28, '700 15px Body, sans-serif'), h = 14 + L.length * 19; g.fillStyle = 'rgba(6,12,26,.86)'; g.beginPath(); g.roundRect(x, y0, w, h, 10); g.fill(); L.forEach((s, i) => text(g, s, x + w / 2, y0 + 17 + i * 19, 15, INK, 'center', 700)); }
    // la mano che mostra il primo gesto
    if (!this.partito && !this.gesto) { const A = m.P[0]; let b = -1, md = 1e9; m.P.forEach((p, i) => { if (p.o < 0) { const l = R.durata(m, 0, i); if (l < md) { md = l; b = i; } } }); const B = m.P[b], u = (t * .55) % 1.25, k = clamp(u / .8, 0, 1), e = k * k * (3 - 2 * k), X = this.X(A.x, A.y), Y = this.Y(A.x, A.y), px = X + (this.X(B.x, B.y) - X) * e, py = Y + (this.Y(B.x, B.y) - Y) * e; g.globalAlpha = u > 1.05 ? Math.max(0, 1 - (u - 1.05) * 6) : 1; this.freccia(X, Y, px, py, '#fff', t, A.r * this.S); mano(g, px, py); g.globalAlpha = 1; }
  }

  // ---------- fine ----------
  stelleDi(t) { const p = [0, 240, 270, 300][this.m.N - 1]; return t < p ? 3 : t < p * 1.8 ? 2 : 1; }
  chiudi(v) { const { m } = this; this.finale = { v, t: this.now, tempo: m.t }; this.gesto = null; this.sel.clear(); this.api.save(this.K, null); rumore(v ? 'potere' : 'guaio', .6); for (let k = 1; k < m.N; k++) this.umore(k, v ? 'male' : 'ride', 20); if (v) { this.lib = this.stelleDi(m.t); if (this.mis != null) { this.stelle[this.mis] = Math.max(this.stelle[this.mis] || 0, this.lib); this.api.save('stelle', this.stelle); } } }
  esito(t) {
    const { g, W, H, m } = this, q = this.finale, u = clamp((t - q.t) / .5, 0, 1), y = H * .42; g.globalAlpha = u; g.fillStyle = 'rgba(5,9,20,.82)'; g.fillRect(0, y - 52, W, 104); text(g, q.v ? 'Il cielo è tuo' : 'Il cielo è perso', W / 2, y - 12, 36, q.v ? COL[0] : COL[m.vince > 0 ? m.vince : 1], 'center', W - 30, 800); text(g, q.v ? m.resa ? 'Chi resta si arrende.' : 'Non resta nessuno a contenderlo.' : m.fuori[0] ? 'Non ti restano né pianeti né navi.' : `${this.nome(m.vince)} ha ormai troppe navi e troppi pianeti.`, W / 2, y + 26, 16, INK, 'center', W - 30, 700); g.globalAlpha = 1;
    if (t - q.t > 2.8 && !this.over) { const s = q.tempo, L = this.mis != null ? Math.round(R.missione(this.mis).forza * 10) / 10 : this.lv; this.score = q.v ? Math.round((1000 + Math.max(0, 900 - s) * 2 + (m.N - 2) * 400) * (1 + L * .5)) : m.presi[0] * 20 + Math.min(300, Math.round(s)); this.end(q.v ? this.lib : 0, [['Durata', tempo(s)], ['Pianeti presi', m.presi[0]], ['Navi perse', Math.round(m.persi[0])], ['Navi abbattute agli altri', Math.round(m.persi.slice(1).reduce((a, b) => a + b, 0))]], this.mis != null ? `${this.mis + 1}. ${R.CIELI[this.mis]}` : 'Partita libera'); }
  }

  // ---------- la scelta del cielo ----------
  zonaCieli() { const { W, H, oriz } = this; return oriz ? { x: 10, y: 74, w: W * .5 - 20, h: H - 84, mx: W * .5 + 4, my: 66, mw: W * .5 - 14, mh: H - 66 - 74 } : { x: 10, y: 74, w: W - 20, h: 172, mx: 10, my: 294, mw: W - 20, mh: H - 294 - 78 }; }
  cieli(t) {
    const { g, W, H, oriz } = this, z = this.zonaCieli(), m = this.vista, q = R.missione(this.mis); g.drawImage(this.sfondo, 0, 0, W, H); g.fillStyle = 'rgba(5,9,20,.35)'; g.fillRect(0, 0, W, H); const fatti = Object.values(this.stelle).filter(Boolean).length, st = Object.values(this.stelle).reduce((a, b) => a + b, 0);
    text(g, 'Quaranta cieli', 14, 26, 26, INK, 'left'); text(g, `${fatti} presi · ${st} stelle`, 14, 52, 15, GRI, 'left', 700);
    // dieci cieli per pagina, uniti come una costellazione
    const n0 = this.pag * 10, pos = i => { const c = i < 5 ? i : 9 - i, rw = z.w / 5; return [z.x + rw * (c + .5), z.y + (i < 5 ? .2 : .62) * z.h + (c % 2 ? 13 : -9)]; }; g.strokeStyle = 'rgba(200,220,255,.4)'; g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < 10; i++) { const p = pos(i); i ? g.lineTo(...p) : g.moveTo(...p); } g.stroke();
    for (let i = 0; i < 10; i++) { const k = n0 + i, [x, y] = pos(i), ap = this.aperto(k), s = this.stelle[k] || 0, on = k === this.mis, r = 21; g.globalAlpha = ap ? 1 : .38; const c = s ? '#5fc9a2' : ap ? '#5b8fd6' : '#5d6878', v = g.createRadialGradient(x - 7, y - 8, 2, x, y, r); v.addColorStop(0, '#fff'); v.addColorStop(.25, c); v.addColorStop(1, D.scura(c, .3)); g.fillStyle = v; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); if (on) { g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, r + 5, 0, TAU); g.stroke(); } g.lineWidth = 4; g.strokeStyle = 'rgba(4,8,18,.8)'; g.font = '800 18px Display, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(k + 1, x, y + 1); text(g, String(k + 1), x, y + 1, 18, '#fff'); if (ap) for (let j = 0; j < 3; j++) stella(g, x + (j - 1) * 13, y + r + 12, 5.5, j < s ? '#ffcb47' : 'rgba(255,255,255,.22)'); g.globalAlpha = 1; if (ap) this.ui.push({ x: x - 26, y: y - 26, w: 52, h: 60, fn: () => { if (k !== this.mis) { this.scegliCielo(k); this.sfondo = null; rumore('tic', .5); } } }); }
    const yf = oriz ? 10 : 10; if (oriz) { this.btn('‹', W * .5 - 62 - 60, yf, 50, 46, () => { this.pag = (this.pag + 3) % 4; }, { bg: 'rgba(40,62,96,.9)', fg: INK }); this.btn('›', W * .5 - 62, yf, 50, 46, () => { this.pag = (this.pag + 1) % 4; }, { bg: 'rgba(40,62,96,.9)', fg: INK }); } else { this.btn('‹', W - 58 - 112, yf, 50, 46, () => { this.pag = (this.pag + 3) % 4; }, { bg: 'rgba(40,62,96,.9)', fg: INK }); this.btn('›', W - 58 - 56, yf, 50, 46, () => { this.pag = (this.pag + 1) % 4; }, { bg: 'rgba(40,62,96,.9)', fg: INK }); }
    const tx = oriz ? z.mx : 14, ty = oriz ? 22 : 258; text(g, `${this.mis + 1}. ${q.nome}`, tx, ty, 21, INK, 'left', oriz ? z.mw - 60 : W - 28, 800); text(g, `${FORMA[m.forma]} · ${q.avv === 1 ? 'un avversario' : q.avv + ' avversari'} · ${['facile', 'medio', 'difficile'][Math.round(q.forza)]}`, tx, ty + 22, 14.5, GRI, 'left', oriz ? z.mw - 60 : W - 28, 700);
    // la mappa in piccolo, coi pianeti veri
    this.sfere(m, t); if (m.sole) this.sole(m.sole, t); m.P.forEach((p, i) => this.dietro(p, this.palle[i], t)); m.P.forEach((p, i) => { const w = this.palle[i].s.N / this.d, x = this.X(p.x, p.y), y = this.Y(p.x, p.y); g.drawImage(this.palle[i].s.c, x - w / 2, y - w / 2, w, w); const a = this.palle[i].a; if (a) { const w = a[1].width / this.d; g.drawImage(a[1], x - w / 2, y - w / 2, w, w); } if (p.o >= 0) { g.strokeStyle = COL[p.o]; g.lineWidth = 2; g.beginPath(); g.arc(x, y, p.r * this.S + 3, 0, TAU); g.stroke(); } });
    if (oriz) this.btn('Comincia', z.mx + 20, H - 62, z.mw - 40, 52, () => this.parti(), { bg: COL[0], fg: FONDO, px: 24 }); else this.btn('Comincia', 14, H - 66, W - 28, 54, () => this.parti(), { bg: COL[0], fg: FONDO, px: 25 });
  }
  parti() { this.vista.t = 0; rumore('potere', .3); const q = R.missione(this.mis); this.avviaCon(R.mappa(q.sd, q)); this.misura(); }

  demo() { if (this.fase === 'cieli') { this.parti(); return; } const { m } = this; if (this.finale) return; this.bot ??= new R.Mente(0, R.UMANO, 5); if (this.bm !== m) { this.bm = m; this.bt = m.t; this.partito = true; } const d = m.t - this.bt; if (d > 0) { this.bt = m.t; this.bot.vivi(m, d); } }
}
const geoPronta = m => { R.geo(m); };
const dentro = (L, x, y) => { let c = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i][1] > y !== L[j][1] > y && x < (L[j][0] - L[i][0]) * (y - L[i][1]) / (L[j][1] - L[i][1]) + L[i][0]) c = !c; return c; };
const righe = (g, s, w, f = '400 14.5px Body, sans-serif') => { g.font = f; const L = []; let r = ''; for (const p of s.split(' ')) { if (r && g.measureText(r + ' ' + p).width > w) { L.push(r); r = p; } else r = r ? r + ' ' + p : p; } L.push(r); return L; };
function stella(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -TAU / 4 + i * TAU / 10, q = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); }
function mano(g, x, y) { g.save(); g.translate(x - 5, y - 2); g.rotate(-.25); g.fillStyle = '#f6e2cc'; g.strokeStyle = '#241c18'; g.lineWidth = 2; g.lineJoin = 'round'; g.beginPath(); g.moveTo(2, 4); g.quadraticCurveTo(6, -3, 10, 4); g.lineTo(11, 18); g.quadraticCurveTo(16, 14, 19, 19); g.quadraticCurveTo(24, 16, 26, 21); g.quadraticCurveTo(31, 19, 32, 25); g.quadraticCurveTo(33, 38, 26, 46); g.lineTo(9, 46); g.quadraticCurveTo(4, 38, -4, 29); g.quadraticCurveTo(-3, 23, 3, 27); g.closePath(); g.fill(); g.stroke(); g.restore(); }
