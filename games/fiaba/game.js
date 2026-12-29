// La montagna di vetro: la pagina. Il motore è js/avventura.js; qui ci sono in più il libro (pergamena), il tasto che passa da Rolando a Elena, le vignette dei passi falsi, i punti e la mappa del regno.
import { Avventura } from '../../js/avventura.js';
import { gioco } from './logica.js';
import { Fiaba } from './racconto.js';
import { guidata } from './soluzione.js';
import { SCENE, MORTI } from './scene.js';
import * as P from './gente.js';
import { musica, colonna, ambiente, suoni } from './musica.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), DPR = () => Math.min(devicePixelRatio || 1, 2);
const N = gioco.nomi, NOTE = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-2.500-2-6-2.500-9-2v14c3-.5 6.500 0 9 2 2.500-2 6-2.500 9-2V4c-3-.5-6.500 0-9 2zM12 6v14"/></svg>', MAPPA = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg>';
let ora = null; // la storia aperta: serve a chi disegna per sapere chi è «milo»
const chi = id => id === 'milo' ? ora?.eroe || 'rolando' : id;
const gesti = (id, o) => { if (o.gesto === 'dorme' || !ora) return o; if (id === 'nano' && ora.h('nano_dorme') || /^sirena/.test(id) && ora.h('chiave_conchiglia') && ora.s.atto === 1) return { ...o, gesto: 'dorme' }; if (id === 'volpe' && ora.h('volpe_fascia') && ora.s.atto === 1) return { ...o, gesto: o.gesto || 'fascia' }; return o; };
const persona = (g, id, x, y, k, o = {}) => P.persona(g, chi(id), x, y, k, gesti(id, o)), volto = (g, id, s, e, o) => P.volto(g, chi(id), s, e, o);
// ---- la carta del regno: colonna e riga su 3 × 5; in alto (o a destra) c'è la montagna
const CARTA = { riva: [0, 0], gigante: [2, 0], palude: [0, 1], fucina: [2, 1], lago: [0, 2], ponte: [1, 2], strega: [2, 2], mulino: [0, 3], villaggio: [1, 3], bosco: [2, 3], trono: [0, 4], cortile: [1, 4], torre: [2, 4] };
const STRADE = [['trono', 'cortile'], ['cortile', 'torre'], ['cortile', 'villaggio'], ['villaggio', 'mulino'], ['villaggio', 'bosco'], ['mulino', 'lago'], ['bosco', 'lago'], ['bosco', 'strega'], ['villaggio', 'ponte'], ['ponte', 'palude'], ['ponte', 'fucina'], ['palude', 'riva'], ['fucina', 'gigante']];
const TAGLIO = { trono: 430, cortile: 520, torre: 300, villaggio: 420, mulino: 330, bosco: 520, strega: 330, lago: 420, ponte: 380, palude: 480, riva: 460, fucina: 360, gigante: 470 };
const CSS = `.foglio.avv.fiaba{background:#3b2418;color:#3b2418;--p:#f0e0b8;--l:#b08a4a}
.fiaba .av-p{background:radial-gradient(120% 140% at 50% 40%,#fbf0d2,#efdcae 70%,#dcc088);border-top:3px double #8a5a2c}.oriz.fiaba .av-p{border-left:3px double #8a5a2c;border-top:0}
.fiaba .av-i{background:#4a2e1e;border-top:2px solid #8a5a2c}.fiaba .av-g button{background:#f0dfb4;border-color:#a87c40}.fiaba .av-g button.on{background:#fff6d8;border-color:#a8321c;box-shadow:0 0 0 2px #e8b84a}.fiaba .av-g i{border-color:#7a553899}
.fiaba .av-t button{background:#6a2c1c;border-color:#d8a850;color:#ffe6b0;overflow:hidden}.fiaba .av-t canvas{width:46px;height:46px}.fiaba .av-t button.fi-c{background:#f0dfb4}
.fiaba .av-d p{color:#3b2418;font-family:Georgia,"Noto Serif",serif;font-size:18px;line-height:1.42}.fiaba .av-d.sola{text-align:left;padding:14px 20px 26px!important}.fiaba .av-d.sola p{font-style:normal;color:#3b2418}.fiaba .av-d.sola:not(.fi-o) p::first-letter{color:#a8321c;font-weight:700;font-size:1.35em}.fiaba .av-d canvas{background:#e6cf98;box-shadow:0 0 0 2px #a87c40}.fiaba .av-d u{color:#a8321c}.fiaba .av-d.sola.fi-o{text-align:center}
.fiaba .av-v button{background:#fff6dc;border:1.500px solid #b88c4c;color:#3b2418;font-family:Georgia,"Noto Serif",serif}.fiaba .av-v button.av-y{color:#6e533c;background:#ecdab0}
.fiaba .av-a h3{color:#8a2a18}.fiaba .av-a h3[style*="ff"]{color:#8a2a18!important}.fiaba .av-a p{color:#5a4030}.fiaba .av-b button{background:#7a3420;border-color:#d8a850;color:#fff0cc}.fiaba .av-b button:first-child{background:#3f5c38}.fiaba .av-x{color:#6e4a30!important}
.fiaba .av-n{background:#fbf0d2;border-color:#a8321c;color:#7a2a18;font-weight:700}.fiaba .av-l i{background:#fbf0d2d8;border-color:#a87c40;color:#6a2c1c}
.fiaba .av-o{background:linear-gradient(#fbf0d2,#ecd8a8)}.fiaba .av-o h2{color:#8a2a18}.fiaba .av-o .av-z h3{color:#8a2a18}.fiaba .av-o .av-z li{border-color:#cdb078}.fiaba .av-m{background:#fff8e0;border-color:#c8a460}.fiaba .av-m p{color:#4a3020}.fiaba .av-m button,.fiaba .av-o .pie button{background:#7a3420;color:#fff0cc}
.fiaba .av-q{background:radial-gradient(circle,#fbf0d2,#e4c88c)!important}.fiaba .av-q b{color:#8a2a18}.fiaba .av-q span{color:#5a4030}
.fi-s{position:absolute;right:14px;top:14px;font:700 15px/1 Georgia,serif;color:#6e4a30}
.fi-m{position:absolute!important;inset:0;z-index:8;width:100%;height:100%;background:radial-gradient(circle at 50% 35%,#fbf0d2,#dcc088)!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px!important;text-align:left}.fi-m canvas{width:min(100%,calc(calc(var(--pieno,100dvh)*.62) * 4 / 3),520px);aspect-ratio:4/3;border-radius:6px;box-shadow:0 3px 14px #3b241855;flex:none}.fi-m p{margin:0;max-width:520px;font:18px/1.42 Georgia,"Noto Serif",serif;color:#3b2418}.fi-m i{font:700 17px/1 system-ui,sans-serif;background:#7a3420;color:#fff0cc;border-radius:13px;padding:15px 22px;flex:none}
.oriz .fi-m{display:grid!important;grid-template-columns:auto minmax(0,340px);grid-template-rows:1fr auto 1fr;column-gap:20px;justify-content:center}.oriz .fi-m canvas{grid-row:1/4;width:auto;height:calc(var(--utile,100dvh) - 36px);max-height:330px;align-self:center}.oriz .fi-m p{align-self:end;padding-top:36px;font-size:17px}.oriz .fi-m i{justify-self:start}
.fi-k{position:relative;flex:1;min-height:0;margin:0 8px;border-radius:12px;overflow:hidden}.fi-k>canvas{position:absolute;inset:0;width:100%;height:100%}@media(max-width:379px){.fi-k button canvas{width:46px!important;height:46px!important}}.fi-k button{position:absolute;transform:translate(-50%,-50%);width:30%;max-width:128px;display:grid;grid-template-columns:100%;place-items:center;gap:1px;font:700 14px/1.1 Georgia,serif;color:#3b2418}.fi-k button canvas{width:54px;height:54px;border-radius:50%;box-shadow:0 0 0 2.500px #8a5a2c,0 2px 5px #3b241866}.fi-k button.qui canvas{box-shadow:0 0 0 4px #a8321c,0 2px 5px #3b241866}.fi-k button span{justify-self:center;white-space:nowrap;width:max-content;margin:0 -30px;background:#fbf0d2dd;border-radius:6px;padding:1px 6px}.oriz .fi-k button{width:19%}.oriz .fi-s{top:auto;bottom:12px}.fiaba.oriz .av-d.sola{padding-top:52px!important}.oriz .av-o h2{padding:10px 70px 6px 16px;font-size:22px}.oriz .av-o .pie{padding:6px 16px 8px}.oriz .av-o .pie button{min-height:44px}
.fi-l .av-r{background:#fff6dc;border:1.500px solid #b88c4c;color:#3b2418;font-family:Georgia,"Noto Serif",serif}.fi-l .av-r.av-y{color:#6e533c;background:#ecdab0}.fiaba.fi-l .av-v .av-r button{background:#7a3420;color:#ffe6b0;border:0}.fi-l .pa.on{background:#f0b848!important;color:#3b2418}
.fiaba.fi-l .av-it i{background:#fff6dc;border-color:#a87c40;color:#6a2c1c}.fiaba.fi-l .av-it[aria-pressed=true] i{background:#a8321c;color:#fff0cc}.fiaba.fi-l .av-d.sola:not(.fi-o){padding-bottom:46px!important}.fiaba.fi-l .av-d.sola .av-it{left:12px}.fiaba.fi-l .av-d.fitto{padding-bottom:38px!important}.fiaba.fi-l .av-d.fitto p{line-height:1.25}.oriz.fiaba.fi-l .av-d.sola.fitto{padding-left:13px!important;padding-right:11px!important}.fi-r{display:flex;align-items:center;gap:12px}.fi-r .av-it i{padding:3px 9px;font-size:15px;line-height:1.3}.oriz .fi-r{justify-self:start}`;
const tele = {}; // i medaglioni della mappa: un ritaglio piccolo del luogo vero
const medaglia = id => tele[id] ||= (() => { const c = document.createElement('canvas'), d = 116, S = SCENE[id], k = d / 300; c.width = c.height = d; const g = c.getContext('2d'); g.scale(k, k); g.translate(-Math.max(0, Math.min(S.w - 300, (TAGLIO[id] || S.w / 2) - 150)), -60); try { S.fondo(g, ora.luogo.vista?.(ora) || {}); } catch (e) { console.error(e); } return c; })();
function regno(c, largo) { // la pergamena sotto la mappa: mare, fiume, boschi, e in fondo la montagna di vetro. I punti sono pensati in verticale (100 × 160); in orizzontale si girano i posti, non i disegni
  const r = c.getBoundingClientRect(), d = DPR(), g = c.getContext('2d'); c.width = r.width * d; c.height = r.height * d; const k = (largo ? c.width : c.height) / 160, kx = largo ? c.height / 100 : c.width / 100, Q = (x, y) => largo ? [(160 - y) * k, x * kx] : [x * kx, y * k], u = Math.min(k, kx);
  const L = (pts, f, s, w = .5) => { g.beginPath(); pts.forEach(([x, y, a, b], i) => i ? a === undefined ? g.lineTo(...Q(x, y)) : g.quadraticCurveTo(...Q(x, y), ...Q(a, b)) : g.moveTo(...Q(x, y))); if (f) { g.closePath(); g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = w * u; g.stroke(); } };
  const D = (x, y, e, pts, f, s, w = .5) => { const [X, Y] = Q(x, y), z = u * e; g.beginPath(); pts.forEach(([a, b, m, n], i) => i ? m === undefined ? g.lineTo(X + a * z, Y + b * z) : g.quadraticCurveTo(X + a * z, Y + b * z, X + m * z, Y + n * z) : g.moveTo(X + a * z, Y + b * z)); if (f) { g.closePath(); g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = w * u; g.stroke(); } };
  const [ax, ay] = Q(0, 0), [bx, by] = Q(0, 160), q = g.createLinearGradient(ax, ay, bx, by); q.addColorStop(0, '#ecdcae'); q.addColorStop(.45, '#d8d296'); q.addColorStop(1, '#c4c684'); g.fillStyle = q; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 40; i++) { const [x, y] = Q(i * 61 % 100, i * 37 % 160); g.fillStyle = i % 2 ? '#fff4cc22' : '#8a7a3a14'; g.beginPath(); g.ellipse(x, y, (5 + i % 7) * u, (3 + i % 4) * u, i, 0, 7); g.fill(); }
  L([[0, 0], [22, 0], [30, 14, 18, 26], [8, 36, 14, 48], [6, 54, 0, 58]], '#9cc0c0', '#5a7a7c', .7); for (let i = 0; i < 9; i++) D(4 + i % 3 * 4, 7 + i * 5, 1, [[-2, 0], [0, -1.500, 2, 0]], null, '#6f9696', .4);
  for (const [f, w] of [['#5a7a7c', 5], ['#a4c8c6', 3.800]]) L([[100, 66], [76, 60, 62, 72], [50, 82, 34, 68], [22, 58, 9, 50]], null, f, w);
  const [mx, my, me] = largo ? [51, 14, .95] : [51, 24, 1]; for (const [x, k] of [[-20, .8], [19, .95]]) D(mx, my, me * (largo ? .6 : 1), [[x - 9 * k, 0], [x, -11 * k], [x + 9 * k, 0]], '#cbb890', '#6a4a30', .5); const M = (p, ...a) => D(mx, my, me * (largo ? .8 : 1), p, ...a); M([[-17, 1], [-9, -12], [-4, -21], [0, -23], [4, -19], [11, -9], [17, 1]], '#d8ecee', '#4a6a7a', .7); M([[0, -23], [4, -19], [11, -9], [17, 1], [2, 1], [3, -8], [-2, -14]], '#a9cdd6'); M([[-4, -21], [-8, -9], [-7, 1], [-1, 1], [0, -8]], '#eef8f8'); M([[-9, -12], [-10, -4], [-13, 1]], null, '#8ab0ba', .4); { const [X, Y] = Q(mx, my); g.beginPath(); g.arc(X + .5 * u, Y - 18.500 * u * (largo ? .76 : 1), 1.100 * u, 0, 7); g.fillStyle = '#fff3b0'; g.fill(); }
  const A = Array.from({ length: 30 }, (_, i) => [68 + i * 37 % 30, 86 + i * 23 % 46, i]).sort((a, b) => largo ? a[0] - b[0] : a[1] - b[1]); for (const [x, y, i] of A) { D(x, y, 1, [[0, 0], [0, 1.800]], null, '#5a4030', .7); D(x, y, 1 + i % 3 * .2, [[-2.400, 0], [0, -5.200], [2.400, 0]], i % 2 ? '#6a8c50' : '#7c9c58', '#3f5030', .35); }
  for (let i = 0; i < 12; i++) D(5 + i % 4 * 7, 126 + (i / 4 | 0) * 4, 1, [[-1, 0], [0, -2, 1, 0]], null, '#8a9a50', .45); for (const [x, y] of [[46, 96], [57, 120], [30, 104], [62, 148], [36, 146]]) D(x, y, 1, [[-6, 0], [0, -5, 6, 0]], null, '#9aa25c', .5);
  g.strokeStyle = '#8a5a2c'; g.lineWidth = .9 * u; g.strokeRect(1.500 * u, 1.500 * u, c.width - 3 * u, c.height - 3 * u); g.lineWidth = .3 * u; g.strokeRect(3 * u, 3 * u, c.width - 6 * u, c.height - 6 * u);
}
// in un'altra lingua: i testi si caricano solo quando qualcuno la sceglie, prima che il gioco cominci
let lingua = null;
export default class extends Avventura {
  static async prepara(opt) { const l = opt?.testo; lingua = !l || l === 'it' ? null : await (await import('../../js/avvlingue.js')).traduci(l, x => import(`./lingue/${x}.js`), gioco); }
  static get testi() { return { senza: lingua?.senza || new Set() }; }
  constructor(api) { super(api, gioco, { SCENE, persona, volto, oggetto: P.oggetto, musica, colonna, ambiente, suoni, carta: {}, strade: [], guidata, lingua: api.opt?.testo && api.opt.testo !== 'it' ? lingua : null }); this.el.classList.add('fiaba'); this.el.classList.toggle('fi-l', !!this.lin); const st = document.createElement('style'); st.textContent = CSS; this.el.append(st); this.misure(); this.p0 = this.st.punti_(); this.strumenti(); this.pannello(); }
  // il motore crea una Storia comune: qui diventa una Fiaba, con due protagonisti e il passo indietro
  set st(v) { this.st_ = ora = v instanceof Fiaba ? v : new Fiaba(v.G, v.s); } get st() { return this.st_; }
  misure() { super.misure(); this.el.classList.toggle('oriz', this.oriz); }
  entra(id, primo) { tele[id] = null; super.entra(id, primo || this.s.ms === id); this.scosta(); }
  // chi accompagna si mette dove non copre nessuno, vicino abbastanza da non doversi spostare subito
  dietro(x, y, d) { const L = this.vi === this.s.scena ? this.gente_() : []; let m = null, mb = 1e9; for (const [a, b] of [[-57, 8], [57, 8], [-66, 36], [66, 36], [-72, -8], [72, -8]]) { const u = x + a * d, [px, py] = this.ter?.posto(u, y + b) || [u, y + b]; if (px < 44 || px > this.S.w - 44) continue; const v = L.reduce((n, q) => n + Math.max(0, 60 - Math.abs(q.x - px)), 0) * 3 + Math.hypot(px - u, py - y - b) * 2 + Math.abs(a) / 9; if (v < mb) { mb = v; m = [px, py]; } } return m || super.dietro(x, y, d); }
  // nessuno arriva addosso a qualcuno: chi entra (e chi accompagna) si ferma nel primo posto libero lì accanto
  scosta() {
    const due = !!gioco.segue?.(this.st);
    const via = (p, L) => { const sta = (x, y) => L.every(q => Math.abs(q.x - x) > 62 || Math.abs(q.y - y) > 95) && (!due || [-57, 57].some(k => x + k > 44 && x + k < this.S.w - 44 && L.every(q => Math.abs(q.x - x - k) > 44))); if (sta(p.x, p.y)) return; for (let d = 12; d < 240; d += 12) for (const k of [-d, d]) for (const j of [0, 24]) { const [x, y] = this.ter.posto(p.x + k, p.y + j); if (Math.abs(x - p.x - k) < 14 && x > 40 && x < this.S.w - 40 && sta(x, y)) { p.x = x; p.y = y; return; } } };
    const L = this.gente_().filter(q => q.id !== 'compagna' && q.p !== 'milo').map(q => ({ x: q.x, y: q.y })); via(this.mi, L); { const [x, y] = this.ter.posto(...this.dietro(this.mi.x, this.mi.y, this.mi.d)); this.oc.x = x; this.oc.y = y; } this.segui(true);
  }
  posto(q) { if (q.id !== 'compagna') return super.posto(q); const h = 100 * this.S.davanti(this.oc.y); return { x: this.oc.x - 28, y: this.oc.y - h, w: 56, h, px: this.oc.x + (this.oc.x > this.mi.x ? -62 : 62), py: this.oc.y }; }
  // ---- i passi falsi
  mostra(x) { if (x[0] !== 'morte') return super.mostra(x); this.ora = x; this.da0 = this.tt; this.suona('morte'); this.fase('morte'); }
  morale(id) { return gioco.B.get(id).parti[0].l.map(l => this.nt_(l[2], id)).join(this.lin?.l === 'zh' && !this.itx ? '' : ' '); }
  vignetta(id) { const b = document.createElement('button'); b.className = 'fi-m'; b.dataset.a = 'av'; b.innerHTML = `<canvas width="800" height="600"></canvas><p>${this.morale(id)}</p>${this.lin ? `<div class="fi-r">${this.tastoIt()}<i>${esc(this.t(N.UI.indietro))}</i></div>` : `<i>${esc(this.t(N.UI.indietro))}</i>`}`; this.el.append(b); this.vg = { b, g: b.querySelector('canvas').getContext('2d'), id }; }
  fai(a, v) {
    if (this.s.fase === 'morte' && this.lin && this.vg) { // le parole si toccano anche nella vignetta; la seconda volta si va avanti, come nel riquadro
      if (a === 'it') { this.itx = !this.itx; this.lin.togli(this.el); this.vg.b.querySelector('p').innerHTML = this.morale(this.vg.id); this.vg.b.querySelector('.av-it').setAttribute('aria-pressed', this.itx); return; }
      if (a === 'parola') { if (this.lin.tocca(this.toccato, this.el)) return; a = 'av'; }
    }
    if (this.s.fase === 'morte') { if (a !== 'av' || !this.lampo && this.tt - this.da0 < .5) return; this.lin?.togli(this.el); this.vg?.b.remove(); this.vg = null; this.itx = false; this.ora = this.s.ora = null; this.suona('volta'); if (this.vi !== this.s.scena || this.s.ms === this.vi) this.entra(this.s.scena, true); return this.avanza(); }
    return super.fai(a, v);
  }
  frame(now) { super.frame(now); if (this.vg && !this.over) { const g = this.vg.g; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 400, 300); MORTI[this.vg.id](g, this.tt); } }
  // ---- chi si guida, i punti
  pannello() {
    const e = this.st.eroe; N.PERSONE.milo = N.PERSONE[e]; N.COLORI.milo = N.COLORI[e]; super.pannello(); const f = this.s.fase; if (f !== 'morte' && this.vg) { this.vg.b.remove(); this.vg = null; } if (f === 'morte' && !this.vg) this.vignetta(this.ora[1]); if (f === 'preso') this.eP.firstChild.classList.add('fi-o');
    if (f === 'libero') this.eP.firstChild.insertAdjacentHTML('beforeend', `<span class="fi-s">${this.st.punti_()} / 200</span>`);
  }
  libero() { super.libero(); const p = this.st.punti_(); if (this.p0 !== undefined && p > this.p0 && !this.over) { this.eN.textContent = `+${p - this.p0} ${this.t(N.UI.punti)}`; this.eN.classList.add('on'); this.spegniN = this.tt + 2.4; this.suona('punti'); } this.p0 = p; }
  strumenti() {
    const U = N.UI, a3 = this.s.atto === 3 && !!this.s.altro, m = a3 || !!gioco.mappa(this.st) && Object.keys(this.s.visti).length > 1, k = [a3 && this.st.eroe, m, !!this.nuova_].join(); if (k === this.tk) return; this.tk = k; const w = this.st.eroe === 'elena' ? 'rolando' : 'elena', n = a3 ? `${this.t(U.cambia)} ${this.t(N.PERSONE[w])}` : this.t(U.mappa);
    this.eT.innerHTML = `<button data-a="t" data-v="${a3 ? 'cambia' : 'mappa'}" class="${a3 ? 'fi-c' : ''}" aria-label="${esc(n)}" ${m ? '' : 'disabled style="opacity:.3"'}>${a3 ? '<canvas width="92" height="92"></canvas>' : MAPPA}</button><button data-a="t" data-v="note" class="${this.nuova_ ? 'nu' : ''}" aria-label="${esc(this.t(U.taccuino))}">${NOTE}</button>`; const c = this.eT.querySelector('canvas'); if (c) P.volto(c.getContext('2d'), w, 92, 'normale', {});
  }
  apri(k) {
    if (k === 'cambia') { if (this.st.fai('cambia')) { this.sel = null; this.s.mx = Math.round(this.mi.x); this.s.my = Math.round(this.mi.y); this.s.ms = this.vi; this.avanza(); } return; }
    if (k !== 'mappa') return super.apri(k); this.chiudi(); if (this.s.fase !== 'libero' && !this.s.fase.startsWith('su:')) return; this.sel = null; const U = N.UI, t = v => esc(this.t(v)), o = this.ov = document.createElement('div'), L = this.oriz, V = Object.keys(CARTA).filter(x => this.s.visti[x]); o.className = 'av-o'; this.fase(k); this.ovr = k; this.el.append(o);
    const Q = ([c, r]) => L ? [80 - r * 17.500, 18 + c * 32] : [18 + c * 32, 24.500 + r * 16.600 - (r === 4 && c === 1 ? 3 : 0)];
    o.innerHTML = `<h2>${t(U.dove)}</h2><div class="fi-k"><canvas></canvas><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%">${STRADE.filter(([a, b]) => V.includes(a) && V.includes(b)).map(([a, b]) => { const [x, y] = Q(CARTA[a]), [u, v] = Q(CARTA[b]); return `<path d="M${x} ${y}Q${(x + u) / 2 + (v - y) * .08} ${(y + v) / 2 + (u - x) * .08} ${u} ${v}" fill="none" stroke="#7a4a28" stroke-width="3" stroke-dasharray="6 5" vector-effect="non-scaling-stroke"/>`; }).join('')}</svg>${V.map(x => { const [a, b] = Q(CARTA[x]); return `<button data-a="m" data-v="${x}" class="${x === this.s.scena ? 'qui' : ''}" style="left:${a}%;top:${b}%"><span>${t(N.LUOGHI[x])}</span></button>`; }).join('')}</div><div class="pie"><button data-a="x">${t(U.chiudi)}</button></div>`;
    regno(o.querySelector('.fi-k>canvas'), L); for (const b of o.querySelectorAll('.fi-k button')) b.prepend(medaglia(b.dataset.v));
  }
  taccuino() { super.taccuino(); const m = Object.keys(this.s.morti || {}).length; this.ov.querySelector('.av-z').insertAdjacentHTML('afterbegin', `<p style="margin:0;font:700 16px/1.4 Georgia,serif">${this.st.punti_()} / 200 ${esc(this.t(N.UI.punti))}${m ? ` · ${esc(this.t(N.UI.finali_visti))}: ${m} / ${Object.keys(MORTI).length}` : ''}</p>`); }
  // ---- giocare da solo (prove)
  mossa() {
    if (this.over) return null; const f = this.s.fase; if (f === 'morte') return ['av']; if ((f === 'libero' || f.startsWith('su:')) && !this.ovr && !(this.auto() && !this.lampo)) { const m = guidata(this.st); if (m?.[0] === 'cambia') return ['t', 'cambia']; if (m?.[0] === 'inv') return this.sel?.o === m[2] ? ['z', 'inv'] : ['o', m[2]]; } return super.mossa();
  }
}
