// La pagina di una storia: il motore è js/avventura.js; qui cornice e colori del genere, mappa con le vedute, segnatempo, momenti forti, seguito dopo la fine.
import { Terreno, Avventura } from '../../js/avventura.js';
import { Sera } from './motore.js';
import { MOMENTI } from './regole.js';
import { SCHERMI, CSSM } from './momenti.js';
import * as PN from './disegno/pennello.js';
import { persona, volto, PE } from './disegno/figure.js';
import { oggetto } from './cose.js';
import { suoni } from './musica.js';
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), DPR = () => Math.min(devicePixelRatio || 1, 2);
const SERIF = 'Georgia,"Noto Serif",serif';
// ---- i sei caratteri. chiaro: riquadro chiaro, i nomi colorati si scuriscono. orlo: il fregio in cima al riquadro
export const STILI = {
  rapina: { chiaro: 1, bg: '#17393c', p: '#f4ead0', p2: '#e8d8b0', txt: '#22302e', soft: '#5a5a48', acc: '#c8482c', accT: '#fff6e4', tasto: '#fffaea', tL: '#d8b878', inv: '#1f4a4c', cella: '#f4ead0', cL: '#e2a23a', on: '#c8482c', font: 'Display,sans-serif', r: 4, orlo: 'repeating-linear-gradient(90deg,#c8482c 0 18px,#f4ead0 18px 36px)', oh: 9 },
  delitto: { bg: '#170d10', p: '#3a1a20', p2: '#26101a', txt: '#f4e6cc', soft: '#d0b8a0', acc: '#8a2c30', accT: '#fbeecf', tasto: '#4c242a', tL: '#a8823c', inv: '#1c0e14', cella: '#432029', cL: '#a8823c', on: '#e8c878', font: SERIF, r: 2, orlo: 'linear-gradient(#a8823c 0 2px,#170d10 2px 4px,#a8823c 4px 5px)', oh: 5 },
  duello: { chiaro: 1, bg: '#3a2214', p: '#ecd2a0', p2: '#d8b478', txt: '#33200f', soft: '#66482c', acc: '#8a3a1c', accT: '#ffeccc', tasto: '#f8e6c0', tL: '#a87840', inv: '#4a2c1a', cella: '#e2c088', cL: '#7a4a28', on: '#8a3a1c', font: '"Rockwell","Roboto Slab",Georgia,serif', r: 3, orlo: 'repeating-linear-gradient(90deg,#6a3a1c 0 12px,#c89858 12px 16px,#6a3a1c 16px 20px)', oh: 6 },
  nave: { bg: '#060c16', p: '#0f1c2e', p2: '#0a1422', txt: '#dcecf6', soft: '#9cb8cc', acc: '#1f6a8c', accT: '#eafaff', tasto: '#16304a', tL: '#3a86a8', inv: '#081220', cella: '#122438', cL: '#2c5a78', on: '#ffb84a', font: 'ui-monospace,"Roboto Mono",monospace', r: 12, orlo: 'linear-gradient(90deg,#0f1c2e,#4ac8e8 30%,#4ac8e8 70%,#0f1c2e)', oh: 2 },
  torre: { chiaro: 1, bg: '#15121f', p: '#eadfc0', p2: '#d2c296', txt: '#241a22', soft: '#5c4c44', acc: '#8a2436', accT: '#fff0d4', tasto: '#f8f0d8', tL: '#1c1822', inv: '#262034', cella: '#e0d2ac', cL: '#1c1822', on: '#8a2436', font: SERIF, r: 0, orlo: 'repeating-linear-gradient(90deg,#4a4258 0 16px,#15121f 16px 26px)', oh: 10 },
  pirati: { bg: '#0a2430', p: '#14424e', p2: '#0c2c38', txt: '#fbefd2', soft: '#bcd4c8', acc: '#c8782c', accT: '#fff4d8', tasto: '#1c5866', tL: '#e0b45c', inv: '#0a2430', cella: '#1a505c', cL: '#c89a4c', on: '#ffd070', font: SERIF, r: 14, orlo: 'repeating-linear-gradient(115deg,#d8b070 0 7px,#8a6234 7px 10px)', oh: 7 },
};
const css = (id, T) => { const k = `.foglio.avv.us-${id}`, n = T.chiaro ? 'filter:brightness(.5) saturate(1.9)' : ''; return `${k}{background:${T.bg};color:${T.txt}}
${k} .av-p{background:linear-gradient(${T.p},${T.p2});border:0}${k} .av-p::before{content:"";position:absolute;left:0;right:0;top:0;height:${T.oh}px;background:${T.orlo};z-index:2;pointer-events:none}
${k} .av-i{background:${T.inv};border-top:2px solid ${T.cL}}${k} .av-g button{background:${T.cella};border-color:${T.cL};border-radius:${T.r}px}${k} .av-g button.on{background:${T.chiaro ? '#fff8e0' : T.tasto};border-color:${T.on};box-shadow:0 0 0 2px ${T.on}}${k} .av-g i{border-color:${T.cL}66;border-radius:${T.r}px}
${k} .av-t button{background:${T.acc};border-color:${T.cL};color:${T.accT};border-radius:${T.r}px}${k} .av-d{padding-top:${T.oh + 9}px!important}${k} .av-d p{color:${T.txt}}${k} .av-d.sola{text-align:left}${k} .av-d.sola p{font-family:${SERIF};color:${T.soft}}${k} .av-d canvas{border-radius:${T.r}px;background:${T.p2}}${k} .av-d b,${k} .av-a h3[style]{font-family:${T.font};${n}}${k} .av-a h3{font-family:${T.font}}${k} .av-d u{color:${T.chiaro ? T.acc : T.on}}
${k} .av-v{padding-top:${T.oh + 7}px}${k} .av-v button{background:${T.tasto};border:1.5px solid ${T.tL};color:${T.txt};border-radius:${T.r}px}${k} .av-v button.av-y{background:${T.p2};color:${T.soft}}
${k} .av-a{padding-top:${T.oh + 9}px}${k} .av-a p{color:${T.soft}}${k} .av-b button,${k} .av-b button:first-child{background:${T.acc};border-color:${T.cL};color:${T.accT};border-radius:${T.r}px}${k} .av-x{color:${T.soft}!important}
${k} .av-n{background:${T.p};border-color:${T.cL};color:${T.txt};border-radius:${T.r}px}${k} .av-l[hidden]{display:grid!important;visibility:hidden}${k} .av-l i{background:${T.p}d8;border-color:${T.cL};color:${T.txt};border-radius:${T.r}px}
${k} .av-o{background:linear-gradient(${T.p},${T.p2})}${k} .av-o h2{font-family:${T.font};color:${T.txt}}${k} .av-o .av-z h3{color:${T.chiaro ? T.acc : T.on};font-family:${T.font}}${k} .av-o .av-z li{border-color:${T.cL}55}${k} .av-m{background:${T.tasto};border-color:${T.tL};border-radius:${T.r}px}${k} .av-m p{color:${T.soft}}${k} .av-m button,${k} .av-o .pie button{background:${T.acc};color:${T.accT};border-radius:${T.r}px}
${k} .av-q{background:${T.bg}e0!important}${k} .av-q b{font-family:${T.font};color:${T.chiaro ? T.p : T.on}}${k} .av-q span{color:${T.chiaro ? T.p2 : T.soft}}
${k} .us-k{display:grid;grid-template-columns:1fr 1fr;gap:10px}.oriz${k} .us-k{grid-template-columns:repeat(4,1fr)}${k} .us-k button{border:2px solid ${T.cL};border-radius:${T.r}px;overflow:hidden;background:${T.tasto};color:${T.txt};font:700 15px/1.15 ${T.font};text-align:center;padding:0 0 7px;display:grid;gap:6px}${k} .us-k canvas{width:100%;aspect-ratio:3/2;display:block}${k} .us-k .qui{outline:3px solid ${T.on};outline-offset:1px}
.oriz${k} .av-o h2{padding:10px 70px 6px 16px;font-size:22px}.oriz${k} .av-o .pie{padding:6px 16px 8px}.oriz${k} .av-o .pie button{min-height:44px}
${k} .us-t{position:absolute;left:8px;top:8px;z-index:4;display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:${T.r}px;background:${T.p}e6;border:1px solid ${T.cL};font:700 14px/1.1 ${T.font};pointer-events:none}${k} .us-t i{display:block;width:74px;height:9px;border-radius:5px;background:#00000066;overflow:hidden}${k} .us-t i u{display:block;height:100%;border-radius:5px;background:#5ad8a0;transition:width .8s}${k} .us-t.poco i u{background:#ffb84a}${k} .us-t.allarme i u{background:#ff5a4a}${k} .us-t~.av-n{top:44px}
${k}>.us-m{max-width:none;width:auto;margin:0}
${CSSM(k, T)}`; };
let pagina = null;
export class Racconto extends Avventura {
  // una cosa che cambia posto con lo stato (la cavalla che si sposta) ha per riquadro una funzione dello stato
  get S() { const S = super.S; if (!S) return S; if (S.mobili === undefined) S.mobili = typeof S.suolo === 'function' || Object.values(S.cose).some(f => typeof f === 'function'); if (!S.mobili) return S; const o = this.st.G.scene[this.vi].vista?.(this.st) || {}, k = this.vi + JSON.stringify(o); if (this.Sk !== k) { this.Sk = k; this.Sv = Object.create(S, { cose: { value: Object.fromEntries(Object.entries(S.cose).map(([c, q]) => [c, typeof q === 'function' ? q(o) : q])) }, suolo: { value: typeof S.suolo === 'function' ? S.suolo(o) : S.suolo } }); if (typeof S.suolo === 'function' && this.terre) { this.terre[this.vi] = new Terreno(this.Sv); this.ter = this.terre[this.vi]; } } return this.Sv; }
  constructor(api, A, G, V) {
    super(api, G, { SCENE: PN.SCENE, persona, volto, oggetto: (g, k, s) => oggetto(g, k, s), suoni, carta: {}, strade: [], primi: {}, ...V }); this.A_ = A; pagina = this; this.el.classList.add('us', 'us-' + A.id); const st = document.createElement('style'); st.textContent = css(A.id, STILI[A.id]); this.el.append(st); this.misure(); this.scosta(); this.tempo(); this.pannello();
    if (this.s.ora?.[0] === 'prova') this.momento(this.s.ora[1]);
  }
  set st(v) { this.st_ = v instanceof Sera ? v : new Sera(v.G, v.s); } get st() { return this.st_; }
  misure() { super.misure(); this.el.classList.toggle('oriz', this.oriz); }
  resize() { super.resize(); if (this.mo) this.misuraM(); }
  // chi entra non copre nessuno
  scosta() { if (!this.S || !this.mi) return; const L = this.gente_(), m = this.mi, sta = (x, y) => L.every(q => Math.abs(q.x - x) > 56 || Math.abs(q.y - y) > 90); if (!sta(m.x, m.y)) cerca: for (let d = 12; d < 260; d += 12) for (const k of [-d, d]) for (const j of [0, 24]) { const [x, y] = this.ter.posto(m.x + k, m.y + j); if (Math.abs(x - m.x - k) < 14 && x > 36 && x < this.S.w - 36 && sta(x, y)) { m.x = x; m.y = y; break cerca; } } this.segui(true); }
  entra(id, primo) { super.entra(id, primo); this.scosta(); }
  // riprendendo proprio sull'ultima riga il finale arriva mentre la pagina si sta ancora costruendo: aspetta un attimo
  finale_(v) { if (this.chiusa) return; this.chiusa = true; this.s.ora = null; queueMicrotask(() => this.V.alla(v)); }
  pannello() { super.pannello(); this.tempo(); }
  // il segnatempo della storia, se ce n'è uno (l'aria della Calliope)
  tempo() { const T = this.A_?.tempo?.(this.st); if (!T) { this.eO?.remove(); this.eO = null; return; } if (!this.eO) { this.eO = document.createElement('div'); this.eO.innerHTML = '<span></span><i><u></u></i><b></b>'; this.eS.append(this.eO); this.eS.append(this.eN); } this.eO.className = 'us-t' + (T.v < .3 ? ' allarme' : T.v < .55 ? ' poco' : ''); this.eO.querySelector('span').textContent = this.N.UI[T.nome] || T.nome; this.eO.querySelector('u').style.width = Math.round(T.v * 100) + '%'; this.eO.querySelector('b').textContent = T.testo; }
  tieni() { if (this.s.finito || this.over) return; const m = this.s.menu; if ((m && !this.N.PERSONE[m] || this.s.ora?.[0] === 'prova') && this.s.bv !== (m || this.s.ora[1]) + this.s.scena) { this.s.bv = (m || this.s.ora[1]) + this.s.scena; this.api.save('bivio', this.s); } super.tieni(); }
  apri(k) {
    if (k !== 'mappa') return super.apri(k); this.chiudi(); if (this.s.fase !== 'libero' && !this.s.fase.startsWith('su:')) return; this.sel = null; const U = this.N.UI, o = this.ov = document.createElement('div'), V = this.G.mete(this.st).sort((a, b) => this.G.luoghi.indexOf(a) - this.G.luoghi.indexOf(b)); o.className = 'av-o'; this.fase(k); this.ovr = k; this.el.append(o);
    o.innerHTML = `<h2>${esc(U.dove)}</h2><div class="av-z"><div class="us-k">${V.map(x => `<button data-a="m" data-v="${x}" class="${x === this.s.scena ? 'qui' : ''}"><canvas width="240" height="160"></canvas><span>${esc(this.N.LUOGHI[x])}</span></button>`).join('')}</div></div><div class="pie"><button data-a="x">${esc(U.chiudi)}</button></div>`;
    for (const b of o.querySelectorAll('.us-k button')) veduta(b.querySelector('canvas'), b.dataset.v, this.G.scene[b.dataset.v].vista(this.st), this.A_.taglio?.[b.dataset.v]);
  }
  // dal taccuino si torna alle locandine: la storia resta dov'è
  taccuino() { super.taccuino(); const p = this.ov?.querySelector('.pie'); if (p) p.insertAdjacentHTML('beforeend', `<button data-a="indice">${esc(this.N.UI.indice || 'Le sei storie')}</button>`); }
  mostra(x) { super.mostra(x); if (x[0] === 'prova') { this.fase('prova'); if (this.A_) this.momento(x[1]); } }
  avanza() { if (this.s.ora?.[0] === 'prova' && this.mo) return; super.avanza(); }
  // ---- i momenti forti
  momento(id) {
    const M = MOMENTI[id], P = this.s.prove[id] ||= { n: 0 }; if (!P.st) { P.seme = (P.seme || Math.floor(Math.random() * 9e5) + 1) + (P.st === null ? 1 : 0); P.st = M.nuovo(P.seme, { celle: this.st.h('celle_usate') }); P.st.gradini = P.g || 0; } this.mo?.el.remove(); const el = document.createElement('div'); el.className = 'us-m us-m-' + id; this.el.append(el); this.mo = { id, M, D: SCHERMI[id], P, el, t0: this.tt, bt: this.tt }; this.scriviM(); this.tieni();
  }
  um(k) { return this.N.UI[`m.${this.mo.id}.${k}`] ?? ''; }
  scriviM() {
    const m = this.mo, { D, P, el, id } = m, s = P.st, U = this.N.UI, fine = m.M.esito(s), g = P.g || 0; m.fine = fine; const detto = fine ? this.um('esito.' + (s.come || fine)) || this.um('esito.' + fine) : D.detto?.(s, this) ?? '';
    const n0 = el.querySelector('.us-c')?.scrollTop || 0; el.classList.toggle('finita', !!fine);
    el.innerHTML = `<header><h2>${esc(this.um('titolo'))}</h2></header><div class="us-c"><canvas></canvas><div class="us-s">${fine ? '' : D.sopra?.(s, this) || ''}</div></div><p class="us-d">${esc(detto || this.um('come'))}</p><div class="us-b">${fine ? `<button data-a="p" data-v="!" class="us-si">${esc(U.avanti || 'Avanti')}</button>` : D.tasti(s, this)}</div><footer>${fine ? '' : `<button data-a="p" data-v="?">${esc(g ? U.altro : U.chiedi)}</button>${P.n >= 2 && this.G.prova[id].oltre ? `<button data-a="p" data-v=">">${esc(U.oltre || 'Passa oltre')}</button>` : ''}`}</footer>${m.aiuto ? `<div class="us-a"><div><b>${esc(U.chiedi)}</b>${Array.from({ length: g }, (_, i) => `<p>${esc(this.um('a' + (i + 1)))}</p>`).join('')}<button data-a="p" data-v="x">${esc(U.chiudi)}</button></div></div>` : ''}`;
    void n0; this.misuraM();
  }
  misuraM() { const m = this.mo, c = m.el.querySelector('canvas'), r = m.el.querySelector('.us-c').getBoundingClientRect(), d = DPR(); m.w = r.width; m.h = r.height; c.width = Math.max(1, r.width * d); c.height = Math.max(1, r.height * d); m.g = c.getContext('2d'); m.d = d; m.D.posti?.(m.el.querySelector('.us-s'), m.w, m.h, m.P.st, this); this.disegnaM(); if (m.D.trascina && !m.tr) { m.tr = 1; let q = null; m.el.addEventListener('pointerdown', e => { if (e.target.closest('.us-c') && !m.fine && !m.aiuto) { q = m.D.trascina; m.dito = e.pointerId; q.giu(this, e); } }); m.el.addEventListener('pointermove', e => { if (q && e.pointerId === m.dito && !m.fine) q.muovi(this, e); }); const su = () => { q = null; }; m.el.addEventListener('pointerup', su); m.el.addEventListener('pointercancel', su); } }
  disegnaM() { const m = this.mo; if (!m?.g) return; m.g.setTransform(m.d, 0, 0, m.d, 0, 0); m.g.clearRect(0, 0, m.w, m.h); PN.luce(null); m.D.disegna(m.g, m.w, m.h, this.tt, m.P.st, this); }
  toccaM(v) {
    const m = this.mo, P = m.P; if (!m) return; if (v === '?') { P.g = Math.min(3, (P.g || 0) + 1); P.st.gradini = P.g; m.aiuto = true; this.tieni(); return this.scriviM(); } if (v === 'x') { m.aiuto = false; m.bt = this.tt; return this.scriviM(); }
    if (v === '!' || v === '>') { const e = v === '>' ? 'oltre' : m.fine; if (!e) return; m.el.remove(); this.mo = null; this.ora = this.s.ora = null; const id = m.id; this.st.esitoProva(id, e); return this.avanza(); }
    if (m.fine || m.aiuto) return; const [k, a] = v.split(':'), arg = a === undefined ? undefined : /^-?\d+$/.test(a) ? +a : a; if (!m.D.fai?.(P.st, k, arg, this)) m.M.fai(P.st, [k, arg]); m.bt = this.tt; m.D.suono?.(this, k, arg, P.st); this.api.buzz(6); this.tieni(); this.scriviM();
  }
  fai(a, v) { if (this.mo) { if (a === 'p') this.toccaM(v); return; } if (a === 'indice') return this.indice?.(); super.fai(a, v); }
  frame(now) { super.frame(now); if (this.mo && !this.over) { const m = this.mo; m.D.passa?.(this, m.P.st, this.tt - m.bt); if (this.mo) this.disegnaM(); } }
  auto() { return this.mo ? false : super.auto(); }
  mossa() { if (this.over) return null; const m = this.mo; if (m) { if (m.aiuto) return ['p', 'x']; if (m.fine) return ['p', '!']; const x = m.M.testa(m.P.st), y = m.D.via ? m.D.via(x, m.P.st) : x; return ['p', y.length > 1 && y[1] !== undefined ? y[0] + ':' + y[1] : y[0]]; } return super.mossa(); }
  stop() { super.stop(); if (pagina === this) pagina = null; }
}
export function veduta(c, id, o, taglio) { const S = PN.SCENE[id], g = c.getContext('2d'), k = c.height / 300, w = c.width / k; g.save(); g.scale(k, k); g.translate(-Math.max(0, Math.min(S.w - w, (taglio ?? S.w / 2) - w / 2)), -46); try { S.fondo(g, o); S.vivo(g, o, 1.9); S.avanti(g, o, 1.9); } catch (e) { console.error(e); } g.restore(); }
export { PE };
