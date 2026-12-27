// Il tempio dell'airone: la pagina. Il motore è js/avventura.js; qui ci sono in più la carta disegnata tappa per tappa, il quaderno con gli schizzi e Amina che ascolta, risponde e si vede in faccia.
import { Avventura } from '../../js/avventura.js';
import { gioco, mete } from './logica.js';
import { guidata } from './soluzione.js';
import { SCENE } from './scene.js';
import { persona, volto } from './gente.js';
import { oggetto } from './icone.js';
import { schizzo, SCHIZZI, primi } from './quaderno.js';
import { musica, colonna, ambiente, suoni } from './musica.js';
import * as A from './attrezzi.js';

const N = gioco.nomi, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), DPR = () => Math.min(devicePixelRatio || 1, 2);
const CSS = `.foglio.avv.tp{background:#2a1d14;color:#3b2a1c;--p:#f1e4c4;--l:#b08a4a}
.tp .av-p{background:radial-gradient(120% 140% at 50% 40%,#f9f0d8,#ecdcb4 70%,#d8c090);border-top:3px solid #7a4a28}.oriz.tp .av-p{border-left:3px solid #7a4a28;border-top:0}
.tp .av-i{background:#3a261a;border-top:2px solid #7a4a28}.tp .av-g button{background:#efdfb8;border-color:#a87c40}.tp .av-g button.on{background:#fff6d8;border-color:#1f7a78;box-shadow:0 0 0 2px #e8b84a}.tp .av-g i{border-color:#8a634899}
.tp .av-t button{background:#1f5a5c;border-color:#d8a850;color:#ffeec0}
.tp .av-d p{color:#33241a;font-family:Georgia,"Noto Serif",serif}.tp .av-d.sola{text-align:left;padding:14px 20px 26px!important}.tp .av-d.sola p{font-style:italic;color:#4a3424}.tp .av-d canvas{background:#dcc898;box-shadow:0 0 0 2px #a87c40}.tp .av-d u{color:#1f7a78}.tp .av-d b{filter:brightness(.42) saturate(1.7)}
.tp .av-v button{background:#fffaea;border:1.5px solid #b88c4c;color:#33241a}.tp .av-v button.av-y{color:#6a5440;background:#eadcb8}
.tp .av-a h3{filter:brightness(.42) saturate(1.7);font-family:Georgia,"Noto Serif",serif}.tp .av-a h3 canvas{filter:brightness(1.9)}.tp .av-a p{color:#4a3828}.tp .av-b button{background:#1f5a5c;border-color:#0f3c3e;color:#fff4d0}.tp .av-b button:first-child{background:#7a4a28;border-color:#5a3218}.tp .av-x{color:#5a4030!important}
.tp .av-n{background:#f9f0d8;border-color:#1f7a78;color:#14494a;font-weight:700}.tp .av-l[hidden]{display:grid!important;visibility:hidden}.tp .av-l i{background:#f9f0d8d8;border-color:#a87c40;color:#14494a}
.tp .av-o{background:linear-gradient(#f9f0d8,#e8d6a8)}.tp .av-o h2{color:#14494a;font-family:Georgia,"Noto Serif",serif}.tp .av-o .av-z h3{color:#14494a}.tp .av-m{background:#fffaea;border-color:#c8a460}.tp .av-m p{color:#4a3424}.tp .av-m button,.tp .av-o .pie button{background:#1f5a5c;color:#fff4d0}
.tp .av-q{background:radial-gradient(circle,#f9f0d8,#dcc490)!important}.tp .av-q b{color:#14494a;font-family:Georgia,"Noto Serif",serif}.tp .av-q span{color:#5a4030}
.tp-q{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:10px}.tp-q li{display:grid!important;grid-template-columns:132px 1fr;gap:12px;align-items:center;border:1.5px solid #c8a460!important;border-radius:6px;background:#f8ecd0;padding:6px!important;color:#33241a}.tp-q canvas{width:132px;height:88px}.tp-q li.nudo{display:block!important}
.tp-k{position:relative;flex:1;min-height:0;margin:0 10px;border-radius:8px;overflow:hidden;box-shadow:0 0 0 2px #7a4a28}.tp-k>canvas{position:absolute;inset:0;width:100%;height:100%}.tp-k button{position:absolute;transform:translate(-50%,-50%);width:44%;max-width:150px;display:grid;place-items:center;gap:3px;font:700 15px/1.15 Georgia,"Noto Serif",serif;color:#33241a}.tp-k button canvas{width:76px;height:76px;border-radius:50%;box-shadow:0 0 0 3px #7a4a28,0 3px 6px #3b241866}.tp-k button.qui canvas{box-shadow:0 0 0 5px #1f7a78,0 3px 6px #3b241866}.tp-k button span{background:#f9f0d8ee;border-radius:6px;padding:2px 8px}
.tp-k.fitta button canvas{width:64px;height:64px}.oriz .tp-k button{width:24%}.oriz .tp-k button canvas{width:66px;height:66px}.oriz .av-o h2{padding:10px 70px 6px 16px;font-size:22px}.oriz .av-o .pie{padding:6px 16px 8px}.oriz .av-o .pie button{min-height:44px}`;
// ---- la carta: dove si può andare adesso, su un foglio diverso per ogni tappa. Posti in centesimi: [in verticale], [in orizzontale]
const POSTI = {
  studio: [[28, 22], [18, 50]], sala: [[62, 48], [50, 44]], deposito: [[30, 78], [82, 56]],
  bazar: [[50, 50], [50, 60]], bottega: [[26, 24], [18, 34]], cortile: [[74, 24], [82, 34]], albergo: [[70, 78], [78, 78]], porta: [[26, 78], [20, 78]],
  villaggio: [[30, 80], [14, 62]], guado: [[68, 62], [38, 40]], campo: [[30, 40], [62, 62]], soglia: [[66, 17], [86, 36]],
};
const TEMPIO = { soglia: [[26, 87], [10, 66]], atrio: [[70, 70], [30, 36]], vasi: [[28, 51], [50, 66]], stelle: [[70, 32], [70, 36]], cuore: [[32, 13], [90, 66]] };
const TAGLIO = { studio: 520, sala: 460, deposito: 540, bazar: 560, bottega: 420, cortile: 520, albergo: 480, villaggio: 640, guado: 600, campo: 650, soglia: 600, atrio: 560, vasi: 300, stelle: 546, cuore: 560 };
const tondi = {};
const medaglia = (id, st) => { const v = JSON.stringify(gioco.scene[id].vista?.(st) || {}); if (tondi[id]?.v === v) return tondi[id].c; const c = document.createElement('canvas'), d = 168, S = SCENE[id], k = d / 280; c.width = c.height = d; const g = c.getContext('2d'); g.scale(k, k); g.translate(-Math.max(0, Math.min(S.w - 280, (TAGLIO[id] || S.w / 2) - 140)), -50); try { const o = JSON.parse(v); S.fondo(g, o); S.vivo(g, o, 1); } catch (e) { console.error(e); } tondi[id] = { v, c }; return c; };
function foglio(c, atto, P, qui) { // il disegno a penna sotto i medaglioni
  const r = c.getBoundingClientRect(), d = DPR(), g = c.getContext('2d'); c.width = r.width * d; c.height = r.height * d; g.scale(d, d); const W = r.width, H = r.height, v0 = A.usa(g), m = Math.min(W, H), rn = A.caso(atto * 7 + 3); g.fillStyle = '#ecdcb0'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) { g.fillStyle = i % 2 ? '#fff6d838' : '#a8804420'; g.beginPath(); g.ellipse(rn() * W, rn() * H, 20 + rn() * 60, 12 + rn() * 34, rn() * 3, 0, 7); g.fill(); }
  const pen = '#8a6238', L = (p, w = 1.6, col = pen) => A.linea(p.map(q => q.map((x, i) => x * (i % 2 ? H : W) / 100)), col, w);
  if (atto === 1) { L([[6, 6], [94, 6], [94, 94], [6, 94], [6, 6]], 4); L([[6, 36], [40, 36]], 3); L([[54, 36], [94, 36]], 3); L([[6, 64], [38, 64]], 3); L([[52, 64], [94, 64]], 3); for (let i = 0; i < 8; i++) L([[70 + i * 3, 70], [70 + i * 3, 90]], 1.4); }
  else if (atto === 3) { L([[8, 12], [50, 4, 92, 12], [97, 50, 92, 90], [50, 97, 8, 90], [3, 50, 8, 12]], 5); for (let i = 0; i < 34; i++) { const x = 12 + rn() * 74, y = 12 + rn() * 74; L([[x, y], [x + 7, y], [x + 7, y + 4], [x, y + 4], [x, y]], 1); } L([[84, 8], [60, 30, 56, 50], [50, 74, 40, 95]], 7, '#b89868'); A.palma(W * .1, H * .56, m * .12, { se: 3 }); A.palma(W * .91, H * .6, m * .13, { se: 5 }); }
  else if (atto === 5) { L([[104, 40], [70, 46, 50, 52], [30, 58, 40, 70], [54, 84, 50, 104]], m * .07, '#8ab8bc'); A.macchia(W * .84, H * .2, m * .3, m * .2, '#9cc8c8'); for (let i = 0; i < 26; i++) { const x = rn() * W, y = rn() * H, s = 7 + rn() * 5; A.linea([[x, y], [x, y + s * .7]], pen, 1.6); A.macchia(x, y - s * .3, s * .7, s * .7, i % 2 ? '#8aa468' : '#789458'); } }
  else { L([[50, 2], [97, 24], [97, 97], [3, 97], [3, 24], [50, 2]], 4); for (let i = 1; i < 5; i++) L([[3, 97 - i * 18.6], [97, 97 - i * 18.6]], 1); for (let i = 0; i < 9; i++) A.seg(['onda', 'foglia', 'sole', 'goccia'][i % 4], (8 + i * 10.5) * W / 100, H * .945, 8, '#b89868'); }
  const K = Object.keys(P); for (let i = 1; i < K.length; i++) { const da = atto === 3 ? 'bazar' : atto === 1 ? 'sala' : K[i - 1], [x, y] = P[da] || P[K[i - 1]], a = K[i] === da ? P[K[0]] : P[K[i]], [u, w] = a; g.setLineDash([7, 6]); A.linea([[x * W / 100, y * H / 100], [((x + u) / 2 + (w - y) * .1) * W / 100, ((y + w) / 2 + (u - x) * .1) * H / 100, u * W / 100, w * H / 100]], '#a8402c', 2.6); g.setLineDash([]); }
  const R = m * .075, X = atto === 3 ? R * 1.7 : W - R * 1.7, Y = atto === 6 ? R * 1.6 : H - R * 1.7; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 - Math.PI / 2; A.dip([[X + Math.cos(a) * R, Y + Math.sin(a) * R], [X + Math.cos(a + .8) * R * .3, Y + Math.sin(a + .8) * R * .3], [X, Y], [X + Math.cos(a - .8) * R * .3, Y + Math.sin(a - .8) * R * .3]], i ? '#c8a868' : '#a8402c', { i: .8, a: 0 }); } A.usa(v0);
}
// Amina cammina accanto a Ettore: il motore la disegna sempre seria e zitta. Qui prende espressione e bocca dalla battuta in corso
let pagina = null;
const persona_ = (g, id, x, y, k, o) => { const p = pagina, l = p?.ora; if (id === 'amina' && p && !p.over && l?.[0] === 'l' && l[1] === 'amina') o = { ...o, espr: l[3] || 'normale', parla: p.tt - p.da0 < p.quanto }; persona(g, id, x, y, k, o); };
// in un'altra lingua: i testi si caricano solo quando qualcuno la sceglie, prima che il gioco cominci
let lingua = null;
export default class extends Avventura {
  static async prepara(opt) { const l = opt?.testo; lingua = !l || l === 'it' ? null : await (await import('../../js/avvlingue.js')).traduci(l, x => import(`./lingue/${x}.js`), gioco); }
  static get testi() { return { senza: lingua?.senza || new Set() }; }
  constructor(api) { super(api, gioco, { SCENE, persona: persona_, volto, oggetto, musica, colonna, ambiente, suoni, carta: {}, strade: [], guidata, primi, lingua: api.opt?.testo && api.opt.testo !== 'it' ? lingua : null }); pagina = this; this.el.classList.add('tp'); const st = document.createElement('style'); st.textContent = CSS; this.el.append(st); this.misure(); this.scosta(); }
  misure() { super.misure(); this.el.classList.toggle('oriz', this.oriz); }
  entra(id, primo) { super.entra(id, primo); if (id === 'villaggio' && !primo && !this.S.cose['a_' + this.s.da]) Object.assign(this.mi, { x: 540, y: 350 }); this.scosta(); } // al villaggio si sbarca davanti alla pietra, non sul sentiero del guado
  // chi accompagna si mette dove non copre nessuno
  dietro(x, y, d) { const L = this.vi === this.s.scena ? this.gente_() : []; let m = null, mb = 1e9; for (const [a, b] of [[-57, 8], [57, 8], [-66, 30], [66, 30], [-72, -8], [72, -8]]) { const u = x + a * d, [px, py] = this.ter?.posto(u, y + b) || [u, y + b]; if (px < 40 || px > this.S.w - 40) continue; const v = L.reduce((n, q) => n + Math.max(0, 60 - Math.abs(q.x - px)), 0) * 3 + Math.hypot(px - u, py - y - b) * 2 + Math.abs(a) / 9; if (v < mb) { mb = v; m = [px, py]; } } return m || super.dietro(x, y, d); }
  // nessuno arriva addosso a qualcuno: chi entra (e chi accompagna) si ferma nel primo posto libero lì accanto
  scosta() {
    const due = !!gioco.segue?.(this.st), L = this.gente_(), m = this.mi, sta = (x, y) => L.every(q => Math.abs(q.x - x) > 58 || Math.abs(q.y - y) > 90) && (!due || [-57, 57].some(k => x + k > 40 && x + k < this.S.w - 40 && L.every(q => Math.abs(q.x - x - k) > 42)));
    if (!sta(m.x, m.y)) cerca: for (let d = 12; d < 240; d += 12) for (const k of [-d, d]) for (const j of [0, 24]) { const [x, y] = this.ter.posto(m.x + k, m.y + j); if (Math.abs(x - m.x - k) < 14 && x > 40 && x < this.S.w - 40 && sta(x, y)) { m.x = x; m.y = y; break cerca; } }
    const [x, y] = this.ter.posto(...this.dietro(m.x, m.y, m.d)); this.oc.x = x; this.oc.y = y; this.segui(true);
  }
  // arrivati, se Amina è rimasta coperta si sposta di un passo
  arrivato() { super.arrivato(); if (this.over || !gioco.segue?.(this.st) || this.vi !== this.s.scena) return; const o = this.oc, m = this.mi; if (Math.abs(o.x - m.x) > 38 && this.gente_().every(q => Math.abs(q.x - o.x) > 34 || Math.abs(q.y - o.y) > 90)) return; const v = this.dietro(m.x, m.y, m.d0); if (this.lampo) { [o.x, o.y] = this.ter.posto(...v); o.via = []; } else o.via = this.ter.strada([o.x, o.y], v); }
  posto(q) { if (q.id !== 'compagna') return super.posto(q); const h = 104 * this.S.davanti(this.oc.y); return { x: this.oc.x - 27, y: this.oc.y - h, w: 54, h, px: this.oc.x + (this.oc.x > this.mi.x ? -58 : 58), py: this.oc.y }; }
  apri(k) {
    if (k !== 'mappa') return super.apri(k); this.chiudi(); if (this.s.fase !== 'libero' && !this.s.fase.startsWith('su:')) return; this.sel = null; const t = v => esc(this.t(v)), U = N.UI, o = this.ov = document.createElement('div'), at = this.s.atto, D = at === 6 ? TEMPIO : POSTI, V = mete(this.st).filter(x => D[x]).sort((a, b) => Object.keys(D).indexOf(a) - Object.keys(D).indexOf(b)), i = this.oriz ? 1 : 0, P = Object.fromEntries(V.map(x => [x, D[x][i]])); o.className = 'av-o'; this.fase(k); this.ovr = k; this.el.append(o);
    o.innerHTML = `<h2>${t(U.dove)}</h2><div class="tp-k${V.length > 4 ? ' fitta' : ''}"><canvas></canvas>${V.map(x => `<button data-a="m" data-v="${x}" class="${x === this.s.scena ? 'qui' : ''}" style="left:${P[x][0]}%;top:${P[x][1]}%"><span>${t(N.LUOGHI[x])}</span></button>`).join('')}</div><div class="pie"><button data-a="x">${t(U.chiudi)}</button></div>`;
    foglio(o.querySelector('.tp-k>canvas'), at, P, this.s.scena); for (const b of o.querySelectorAll('.tp-k button')) b.prepend(medaglia(b.dataset.v, this.st));
  }
  taccuino() {
    super.taccuino(); const K = this.st.appunti().reverse(), u = this.ov.querySelector('.av-z ul'); u.className = 'tp-q'; [...u.children].forEach((li, i) => { const k = K[i]; if (!SCHIZZI[k]) return li.classList.add('nudo'); const p = document.createElement('div'); p.append(...li.childNodes); const c = document.createElement('canvas'), d = DPR(); c.width = 132 * d; c.height = 88 * d; const g = c.getContext('2d'); g.scale(d, d); schizzo(g, k, 132, 88); li.append(c, p); });
  }
  // ---- giocare da solo (prove)
  mossa() {
    if (this.over) return null; const f = this.s.fase; if ((f === 'libero' || f.startsWith('su:') || this.ovr) && !(this.auto() && !this.lampo)) { const m = this.V.guidata(this.st); if (m?.[0] === 'mappa') return this.ovr === 'mappa' ? ['m', m[1]] : this.ovr ? ['x'] : ['t', 'mappa']; if (m?.[0] === 'inv') return this.ovr ? ['x'] : this.sel?.o === m[2] ? ['z', 'inv'] : ['o', m[2]]; } return super.mossa();
  }
  stop() { super.stop(); if (pagina === this) pagina = null; }
}
