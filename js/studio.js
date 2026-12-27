// Lo studio dei giochi tv: conduttore che parla, concorrenti al leggio con volto, nome e colore, pubblico, luci, applausi.
// Il gioco estende Studio e definisce:
//   nuova() → stato JSON · scena() → { cond: { es, dice }, gente: [{ id, es, dice, punti, attivo, via, spento, sotto }], tu: { punti, attivo, nota }, luci: 'norma' | 'festa' | 'buio' }
//   che: che cosa dicono i numeri sui leggii (quando cambia, il salto non si mostra come un guadagno)
//   html() → pagina sotto lo studio · auto() → null se tocca a chi gioca, altrimenti [secondi, funzione]: è così che gli altri giocano da soli, uno alla volta
//   static css: stili propri del gioco (con un prefisso suo) · facoltativi: scaduto() quando s.oro arriva a zero (scorre se corre() è vero), tasto(k) per la tastiera vera, sul(dt, now) a ogni fotogramma
import { Tavolo, bt, esc } from './tavolo.js';
import { attore } from './attori.js';
import { audio } from './audio.js';
import { rumore } from './rumori.js';
import { prima, dopo, vola, passoLento } from './moti.js';
export { bt, esc, vola, rumore };
// Chi gioca contro di noi. rischio 0-1: quanto osa; forte: materie in cui è più bravo; debole: dove sbaglia di più
export const GENTE_TV = {
  adele: { n: 'Adele', eta: 34, me: 'restauratrice', col: '#ff8a6b', rischio: .35, forte: ['arte', 'storia', 'casa'], debole: ['sport', 'motori'], f: 1, a: { f: 1, eta: 34, h: '#7a3a24', t: 'mossi', a: 'camicia', c: '#d8563f' } },
  renzo: { n: 'Renzo', eta: 61, me: 'ferroviere in pensione', col: '#8db8f2', rischio: .15, forte: ['storia', 'geografia', 'lingua'], debole: ['tecnologia', 'musica'], a: { eta: 61, h: '#cfc8c0', t: 'stempiati', a: 'maglione', c: '#4f7bb0', occ: 1 } },
  sara: { n: 'Sara', eta: 27, me: 'infermiera', col: '#c79bf2', rischio: .7, forte: ['scienza', 'musica', 'cinema'], debole: ['storia', 'cucina'], f: 1, a: { f: 1, eta: 27, h: '#17120f', p: '#8a5a3c', t: 'ricci', a: 'vestito', c: '#8f5bc0', go: 1 } },
  luca: { n: 'Luca', eta: 30, me: 'guida di montagna', col: '#74d39a', rischio: .85, forte: ['natura', 'sport', 'geografia'], debole: ['arte', 'lingua'], a: { eta: 30, h: '#5a3a22', t: 'spettinati', a: 'maglietta', c: '#3f9a63' } },
  pina: { n: 'Pina', eta: 66, me: 'ex maestra', col: '#f2b661', rischio: .25, forte: ['lingua', 'cucina', 'casa'], debole: ['tecnologia', 'motori'], f: 1, a: { f: 1, eta: 66, h: '#d8d0c8', t: 'corti', a: 'maglione', c: '#c9892e', occ: 1, go: 1 } },
  omar: { n: 'Omar', eta: 46, me: 'meccanico', col: '#5fd3dc', rischio: .55, forte: ['motori', 'tecnologia', 'sport'], debole: ['arte', 'cucina'], a: { eta: 46, h: '#2a211c', t: 'rasati', a: 'camicia', c: '#2f8f98', barba: 1 } },
  giada: { n: 'Giada', eta: 39, me: 'agente immobiliare', col: '#ff92c2', rischio: .75, forte: ['casa', 'cinema', 'motori'], debole: ['scienza', 'natura'], f: 1, a: { f: 1, eta: 39, h: '#d9b468', t: 'coda', a: 'giacca', c: '#c2477c', c2: '#f4ead8' } },
  yuri: { n: 'Yuri', eta: 24, me: 'studia fisica', col: '#f5d34e', rischio: .6, forte: ['scienza', 'tecnologia', 'cinema'], debole: ['cucina', 'casa'], a: { eta: 24, h: '#17120f', p: '#6d4630', t: 'corti', a: 'camicia', c: '#d7a52a' } },
  irma: { n: 'Irma', eta: 51, me: 'avvocata', col: '#a9cf86', rischio: .45, forte: ['lingua', 'storia', 'arte'], debole: ['sport', 'natura'], f: 1, a: { f: 1, eta: 51, h: '#1f1a20', t: 'raccolti', a: 'giacca', c: '#4a6a3a', c2: '#efe2c6' } },
  dario: { n: 'Dario', eta: 57, me: 'cuoco', col: '#dba67c', rischio: .3, forte: ['cucina', 'natura', 'musica'], debole: ['scienza', 'tecnologia'], a: { eta: 57, h: '#8a7a6a', t: 'riga', a: 'giacca', c: '#6a4632', c2: '#e8dcc4', baffi: 1 } },
  tea: { n: 'Tea', eta: 22, me: 'nuotatrice', col: '#85d3f5', rischio: .9, forte: ['sport', 'musica', 'natura'], debole: ['storia', 'casa'], f: 1, a: { f: 1, eta: 22, h: '#b4481f', t: 'treccia', a: 'maglione', c: '#4a9ac0' } },
};
export const CONDUTTORI = {
  ettore: { n: 'Ettore Vanni', a: { eta: 52, h: '#7d7671', t: 'ordinati', a: 'giacca', c: '#23356b', c2: '#f4eedd', cr: '#d9a02c', oc: '#4a6a78' } },
  livia: { n: 'Livia Corsi', a: { f: 1, eta: 44, h: '#3a1f18', t: 'caschetto', a: 'giacca', c: '#a32b4a', c2: '#f7ead2' } },
  nico: { n: 'Nico Ferrante', a: { eta: 39, h: '#1d1716', t: 'riga', p: '#c98f69', a: 'giacca', c: '#1f5d55', c2: '#f2ead8', cr: '#e8b23a', barba: 1 } },
};
// bravura misurata, 0-1: dipende da livello e materia. Le risposte dei concorrenti escono da qui e da niente altro
export const bravura = (id, materia, lv) => { const p = GENTE_TV[id], b = [.42, .58, .74][lv]; return Math.max(.1, Math.min(.96, b + (p.forte.includes(materia) ? .17 : 0) - (p.debole.includes(materia) ? .2 : 0))); };
export const mila = n => Math.round(n).toLocaleString('it-IT', { useGrouping: 'always' });
export const euro = n => mila(n) + ' €';
// applauso: tante mani, fatto al momento
let ap; const battiti = x => { if (ap) return ap; const S = x.sampleRate, L = 2.6 * S | 0, b = ap = x.createBuffer(2, L, S); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < 620; i++) { const t = Math.random() * 2.3, a = Math.min(1, t * 5) * Math.min(1, (2.5 - t) * .9) * (.3 + Math.random() * .7), da = t * S | 0, n = 260 + Math.random() * 420 | 0; let y = 0, k = .25 + Math.random() * .4; for (let j = 0; j < n && da + j < L; j++) { y += k * ((Math.random() * 2 - 1) - y); d[da + j] += y * a * Math.exp(-j / (n * .22)) * .55; } } } return b; };
export function applauso(v = 1) { const x = audio.ctx; if (!x?.createBufferSource || x.state !== 'running') return; try { const o = audio.bus(.55 * v), s = x.createBufferSource(); s.buffer = battiti(x); s.connect(o); s.start(); s.onended = () => o.disconnect(); } catch { } }
// tastiera nostra: sempre 26 lettere allo stesso posto. st(c) → { off, c classe, su: scritta piccola }
const RI = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
export const tastiera = (st, o = {}) => `<div class="stu-k">${RI.map((r, i) => `<div>${i === 2 && o.canc ? `<button class="tb c lar" data-a="canc" data-no aria-label="Cancella">⌫</button>` : ''}${[...r].map(c => { const q = st?.(c) || {}; return `<button class="tb c ${q.c || ''}" data-a="l" data-v="${c}"${q.off ? ' disabled' : ''}>${c.toUpperCase()}</button>`; }).join('')}${i === 2 && o.invio ? `<button class="tb c p lar" data-a="invio" data-no${o.fermo ? ' disabled' : ''}>${o.invio}</button>` : ''}</div>`).join('')}</div>`;
// sagome del pubblico, sempre le stesse
const TESTE = (() => { let s = 77; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const o = []; for (let f = 0; f < 3; f++) for (let i = 0; i < 17 - f; i++) { const x = i * 27 + (f % 2) * 13 - 12 + r() * 8, y = 118 + f * 21 + r() * 7, k = .8 + r() * .35, c = ['#2b3868', '#3b2f63', '#24456a', '#4a2f58', '#2a4f5c'][r() * 5 | 0], t = r(); o.push([f, `<g class="pu p${i % 4}"><path d="M${x - 15 * k} ${y + 34}q1-19 ${15 * k}-19t${15 * k} 19z" fill="${c}"/>${t < .35 ? `<path d="M${x - 9 * k} ${y + 9}q0-20 ${9 * k}-20t${9 * k} 20z" fill="#171a35"/>` : ''}<ellipse cx="${x}" cy="${y + 3}" rx="${7 * k}" ry="${8.6 * k}" fill="${['#8a6a62', '#6f5450', '#a07c6e', '#5a4344'][r() * 4 | 0]}"/><path d="M${x - 7.4 * k} ${y + 2}q0-${t < .6 ? 11 : 13} ${7.4 * k}-11t${7.4 * k} 11q-3-6-7-6t-8 6z" fill="${['#1a1a30', '#2f2230', '#4a3a3a', '#6a6470'][r() * 4 | 0]}"/></g>`]); } return [0, 1, 2].map(f => o.filter(x => x[0] === f).map(x => x[1]).join('')); })();
const sfondo = t => `<svg class="stu-sf" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="stA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.b}"/><stop offset="1" stop-color="${t.a}"/></linearGradient><radialGradient id="stB" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="${t.c}" stop-opacity=".75"/><stop offset="1" stop-color="${t.c}" stop-opacity="0"/></radialGradient><linearGradient id="stC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<path d="M-200-40h800v320h-800z" fill="url(#stA)"/><path d="M-200-40h800v320h-800z" fill="url(#stB)"/>${[...Array(15)].map((_, i) => `<path d="M${-190 + i * 56}-40v170" stroke="${t.l}" stroke-width="${i % 2 ? 2 : 5}" opacity="${i % 2 ? .22 : .13}"/>`).join('')}
${[128, 104].map((r, k) => `<g class="lam l${k}">${[...Array(25)].map((_, i) => { const q = Math.PI + i * Math.PI / 24; return `<circle cx="${(200 + Math.cos(q) * r * 1.5).toFixed(1)}" cy="${(136 + Math.sin(q) * r).toFixed(1)}" r="${3.1 - k * .6}" fill="${i % 2 ? t.l : '#fff4d0'}"/>`; }).join('')}</g>`).join('')}
<g>${TESTE[0]}</g><g opacity=".96">${TESTE[1]}</g><g>${TESTE[2]}</g><path d="M-200 186Q200 168 600 186V300H-200z" fill="${t.p}"/><path d="M-200 186Q200 168 600 186" fill="none" stroke="${t.l}" stroke-width="2.5" opacity=".8"/><ellipse cx="200" cy="232" rx="230" ry="30" fill="#fff" opacity=".09"/>
<g class="fas f1"><path d="M60-30L-40 210H70z" fill="url(#stC)"/></g><g class="fas f2"><path d="M200-30L150 215H262z" fill="url(#stC)"/></g><g class="fas f3"><path d="M340-30L320 210H440z" fill="url(#stC)"/></g></svg>`;
export const STILE = `<style>
.foglio.stu{padding:0;gap:0;overflow:hidden;display:grid;grid-template:auto auto minmax(0,1fr)/100%;background:#0b1024}.foglio.stu>*{max-width:none;margin:0!important;width:100%}
.stu-p{position:relative;height:clamp(188px,30vh,262px);overflow:hidden;isolation:isolate;touch-action:manipulation}.stu-sf{position:absolute;inset:0;width:100%;height:100%;transition:filter .8s;z-index:-2}
.stu-p.buio .stu-sf{filter:brightness(.42) saturate(.8)}.stu-p.festa .stu-sf{filter:brightness(1.25)}
.fas{opacity:.17;transform-box:fill-box;transform-origin:50% 0;animation:stf 9s ease-in-out infinite alternate}.f2{animation-duration:12s;animation-delay:-4s}.f3{animation-duration:10s;animation-delay:-7s}.festa .fas{opacity:.42;animation-duration:1.6s}.buio .f1,.buio .f3{opacity:0}.buio .f2{opacity:.5;animation:none}@keyframes stf{from{transform:rotate(-11deg)}to{transform:rotate(11deg)}}
.lam circle:nth-child(odd){animation:stl 1.6s steps(2,jump-none) infinite}.festa .lam circle{animation:stl .4s steps(2,jump-none) infinite}@keyframes stl{50%{opacity:.35}}
.pu{transition:transform .3s}.festa .pu{animation:stp .42s ease-in-out infinite alternate}.festa .p1{animation-delay:-.13s}.festa .p2{animation-delay:-.27s}.festa .p3{animation-delay:-.36s}@keyframes stp{to{transform:translateY(-7px)}}
.stu-co{position:absolute;left:-8px;bottom:-6px;width:124px;height:78%;pointer-events:none}.stu-co svg{position:absolute;left:50%;top:-24px;width:196px;height:372px;margin-left:-98px;max-width:none}
.stu-fu{position:absolute;left:104px;right:62px;top:7px;min-height:44px;background:#fff8e8;color:#1b1f33;border-radius:13px;padding:7px 11px;font:600 16px/1.24 Body,sans-serif;box-shadow:0 3px 9px #0007;display:flex;align-items:center;z-index:4}.stu-fu:before{content:'';position:absolute;left:-9px;top:20px;border:7px solid transparent;border-right-color:#fff8e8;border-left:0}.stu-fu:empty{display:none}
.stu-ge{position:absolute;left:108px;right:2px;bottom:0;height:calc(100% - 76px);display:flex;justify-content:space-evenly;align-items:flex-end}
.stu-g{position:relative;flex:1 1 0;max-width:118px;height:100%;min-width:0;transition:opacity .8s,filter .4s,transform .8s}.stu-g.spe{filter:brightness(.62)}.stu-g.via{opacity:0;transform:translateY(60%)}
.stu-g .pe{position:absolute;left:0;right:0;bottom:40px;top:0;overflow:hidden;clip-path:inset(-60px -30px 0 -30px);overflow:visible}.stu-g .pe svg{position:absolute;left:50%;bottom:calc(-1.02*var(--w));width:var(--w);height:calc(1.9*var(--w));margin-left:calc(var(--w)/-2);max-width:none;transition:transform .25s}.stu-g.att .pe svg{transform:translateY(-6px)}
.stu-ge{--w:142px}.stu-ge.n4,.stu-ge.n5{--w:122px}
.stu-le{position:absolute;left:3px;right:3px;bottom:0;height:46px;border-radius:9px 9px 0 0;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 34%,#10142b),#10142b);border-top:4px solid var(--c);text-align:center;box-shadow:0 -2px 8px #0006;padding-top:2px;z-index:2}.stu-g.att .stu-le{box-shadow:0 0 0 2px var(--c),0 0 18px var(--c)}
.stu-le b{display:block;font:700 15px/18px Body,sans-serif;color:var(--c);white-space:nowrap}.stu-le i{display:block;font:800 17px/19px Display,sans-serif;font-style:normal;color:#fff;font-variant-numeric:tabular-nums;white-space:nowrap}
.stu-me{position:absolute;left:50%;top:-4px;transform:translateX(-50%);background:#10142b;color:#fff;border:2px solid var(--c);border-radius:11px;padding:2px 9px;font:700 16px/21px Body,sans-serif;white-space:nowrap;z-index:5;max-width:210px;overflow:hidden;text-overflow:ellipsis;animation:stm .25s}.stu-g:last-child .stu-me.lu{left:auto;right:2px;transform:none}.stu-g:first-child .stu-me.lu{left:2px;transform:none}@keyframes stm{from{opacity:0;margin-top:9px}}
.stu-ns .stu-me{display:none}
.stu-tu{display:flex;align-items:center;gap:10px;height:42px;padding:0 14px;background:linear-gradient(180deg,#3a3012,#1c1a22);border-top:4px solid var(--yel);transition:box-shadow .3s}.stu-tu.att{box-shadow:inset 0 0 22px #ffc23388}.stu-tu b{font:800 21px/1 Display,sans-serif;color:var(--yel);text-transform:uppercase}.stu-tu i{font:800 21px/1 Display,sans-serif;font-style:normal;color:#fff;font-variant-numeric:tabular-nums}.stu-tu span{flex:1;text-align:right;font-size:15px;line-height:1.15;color:#dfe5f2}
.stu-c{position:relative;min-height:0;overflow-y:auto;overflow-x:hidden;padding:9px max(10px,calc(50% - 290px)) 10px;display:flex;flex-direction:column;gap:8px}.stu-c>*{flex:none}
.stu-k{display:grid;gap:5px}.stu-k>div{display:flex;gap:4px;justify-content:center}.stu-k .tb{flex:1 1 0;max-width:56px;min-width:0;min-height:46px;padding:0;font-size:20px}.stu-k .lar{flex:1.7;max-width:96px;font-size:16px}
.stu .giu{margin-top:auto!important}
.stu-or{position:relative;height:26px;border-radius:7px;background:#060a18;overflow:hidden}.stu-or i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#5fe0b0,#ffc233);transition:width .15s linear}.stu-or.cor i{background:#ff5a3c}.stu-or em{position:relative;display:block;text-align:center;font:800 18px/27px Display,sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 3px #000}
.stu-pi{position:absolute;z-index:9;font:800 24px/1 Display,sans-serif;pointer-events:none;text-shadow:0 2px 4px #000;animation:stsu 1.5s both}@keyframes stsu{0%{opacity:0;transform:translateY(8px)}20%{opacity:1}70%{opacity:1}100%{opacity:0;transform:translateY(-46px)}}
.stu-pi.mio{animation-name:stfe;left:14px!important;margin-top:-40px}@keyframes stfe{0%,100%{opacity:0}15%,75%{opacity:1}}
@media (max-height:700px) and (orientation:portrait){.stu-p{height:206px}.stu-ge{--w:114px!important}.stu-fu{font-size:15px;padding:5px 10px}.stu-k .tb{min-height:42px}.stu-c{padding-block:6px;gap:6px}}
@media (orientation:landscape) and (max-height:560px){.foglio.stu{grid-template:minmax(0,1fr) auto/42% 58%}.stu-p{height:auto;grid-area:1/1}.stu-tu{grid-area:2/1}.stu-c{grid-area:1/2/3/3;padding:8px 12px 8px}.stu-c>:first-child{margin-right:54px;width:auto}.stu-fu{right:8px}.stu-k .tb{min-height:40px}.stu-ge{height:calc(100% - 108px)}.stu-co{height:74%;width:150px;left:-14px}.stu-co svg{width:240px;height:456px;margin-left:-120px;top:-30px}.stu-ge{left:122px}.stu-ge.n4,.stu-ge.n5{left:98px;--w:112px}.n4 .stu-le,.n5 .stu-le{left:1px;right:1px}.n5 .stu-le b,.n6 .stu-le b{font-size:14px;letter-spacing:-.3px}.stu-ge.n6{left:88px;--w:104px}.n6 .stu-le{left:0;right:0}.n6 .stu-le b{letter-spacing:-.7px}.stu-ge.n2,.stu-ge.n3{--w:172px}}
@media (prefers-reduced-motion:reduce){.fas,.lam circle,.festa .pu{animation:none!important}}
</style>`;
export class Studio extends Tavolo {
  // tema: { a basso, b alto, c alone, l luci, p pavimento }
  constructor(api, tema, cond) {
    super(api); this.cond = CONDUTTORI[cond]; this.el.classList.add('stu'); this.visti = {}; this.prec = {};
    this.el.innerHTML = STILE + `<style>${this.constructor.css || ''}</style><div class="stu-p" role="img" aria-label="Lo studio">${sfondo(tema)}<div class="stu-co"></div><div class="stu-ge"></div><div class="stu-fu" aria-live="polite"></div></div><div class="stu-tu"></div><div class="stu-c"></div>`;
    [this.palco, this.mio, this.corpo] = ['.stu-p', '.stu-tu', '.stu-c'].map(q => this.el.querySelector(q)); this.palco.addEventListener('click', () => this.svelto());
  }
  // un tocco sullo studio fa passare subito quello che si sta aspettando
  svelto() { if (this.scad) this.scad.t = 0; }
  disegna() { if (this.over) return; this.scad = null; this.scena_(this.scena()); const h = this.html(); if (h !== this.uh) { const era = prima(this.corpo), top = this.corpo.scrollTop, uguale = this.pagina === this.s.fase; this.pagina_(h, uguale); this.uh = h; this.corpo.scrollTop = uguale ? top : 0; if (uguale) dopo(this.corpo, era, {}); this.pagina = this.s.fase; } this.orol(); this.dopo?.(); }
  // nella stessa fase si cambiano solo i pezzi diversi: la tastiera resta la stessa sotto le dita, e due lettere veloci non si perdono
  pagina_(h, uguale) { const t = document.createElement('template'); t.innerHTML = h; const N = [...t.content.children], X = N.map(e => e.outerHTML), V = [...this.corpo.children]; if (uguale && this.ux && V.length === N.length && this.ux.length === N.length) N.forEach((e, i) => { if (X[i] !== this.ux[i]) V[i].replaceWith(e); }); else this.corpo.replaceChildren(...N); this.ux = X; }
  scena_(S) {
    if (this.visti.che !== S.che) { this.visti.che = S.che; this.prec = {}; }
    const co = this.palco.querySelector('.stu-co'), kc = S.cond.es || 'sorride'; if (this.visti.co !== kc) { this.visti.co = kc; co.innerHTML = attore(this.cond.a, kc); }
    const fu = this.palco.querySelector('.stu-fu'); if (this.visti.fu !== S.cond.dice) { this.visti.fu = S.cond.dice; fu.innerHTML = S.cond.dice ? `<span>${S.cond.dice}</span>` : ''; if (S.cond.dice) fu.animate?.([{ transform: 'scale(.94)', opacity: .4 }, { transform: 'none', opacity: 1 }], 160); }
    const ge = this.palco.querySelector('.stu-ge'), ids = S.gente.map(g => g.id).join(); if (this.visti.ids !== ids) { this.visti.ids = ids; this.visti.g = {}; ge.className = 'stu-ge n' + S.gente.length; ge.innerHTML = S.gente.map(g => `<div class="stu-g" data-g="${g.id}" style="--c:${GENTE_TV[g.id].col}"><div class="pe"></div><div class="stu-le"><b>${GENTE_TV[g.id].n}</b><i></i></div></div>`).join(''); }
    for (const g of S.gente) { const e = ge.querySelector(`[data-g="${g.id}"]`), v = this.visti.g[g.id] ??= {}; e.className = `stu-g ${g.attivo ? 'att' : ''} ${g.via ? 'via' : ''} ${g.spento ? 'spe' : ''}`; if (v.es !== g.es) { v.es = g.es; e.querySelector('.pe').innerHTML = attore(GENTE_TV[g.id].a, g.es || 'calmo'); } if (v.d !== g.dice) { v.d = g.dice; e.querySelector('.stu-me')?.remove(); if (g.dice) e.insertAdjacentHTML('beforeend', `<div class="stu-me ${g.dice.length > 9 ? 'lu' : ''}">${esc(g.dice)}</div>`); } this.punti_(g.id, e.querySelector('.stu-le i'), g.punti); }
    this.mio.className = 'stu-tu' + (S.tu.attivo ? ' att' : ''); if (!this.mio.firstChild) this.mio.innerHTML = '<b>Tu</b><i></i><span></span>'; this.punti_('tu', this.mio.querySelector('i'), S.tu.punti); const n = this.mio.querySelector('span'); if (n.innerHTML !== (S.tu.nota || '')) n.innerHTML = S.tu.nota || '';
    this.palco.className = 'stu-p ' + (S.luci || 'norma');
  }
  // il numero sul leggio sale piano, e la differenza vola via
  punti_(id, e, v) { if (v === undefined || v === null) { e.textContent = ''; return; } if (typeof v === 'string') { this.prec[id] = undefined; delete e.dataset.sale; e.textContent = v; return; } const p = this.prec[id]; this.prec[id] = v; if (p === undefined || p === v) { if (!e.dataset.sale || p === undefined) e.textContent = mila(v); return; } const d = v - p, R = e.getBoundingClientRect(), Q = this.el.getBoundingClientRect(), z = document.createElement('div'); z.className = 'stu-pi' + (id === 'tu' ? ' mio' : ''); z.textContent = (d > 0 ? '+' : '−') + mila(Math.abs(d)); z.style.cssText = `left:${id === 'tu' ? R.left - Q.left + 96 : Math.max(4, Math.min(Q.width - 90, R.left - Q.left - 8))}px;top:${R.top - Q.top - (id === 'tu' ? 3 : 36)}px;color:${d > 0 ? '#8df0b8' : '#ff8a70'};width:auto`; this.el.append(z); setTimeout(() => z.remove(), 1500); e.dataset.sale = 1; const t0 = performance.now(), va = () => { if (!e.isConnected || this.over || this.prec[id] !== v) return; const k = Math.min(1, (performance.now() - t0) / 700); e.textContent = mila(p + d * k); if (k < 1) requestAnimationFrame(va); else delete e.dataset.sale; }; va(); }
  posto(id) { return id === 'tu' ? this.mio : this.palco.querySelector(`[data-g="${id}"] .pe`); }
  // qualcosa parte da un concorrente (o da chi gioca, 'tu') e arriva a un punto della pagina
  manda(id, q, html, o) { const a = this.posto(id), b = typeof q === 'string' ? this.corpo.querySelector(q) : q; if (a && b) vola(this.el, a, b, html, o); }
  corre() { return false; }
  orol() { const s = this.s; if (s.oro === undefined) return; for (const e of this.corpo.querySelectorAll('.stu-or')) { const m = +e.dataset.max, v = Math.max(0, s.oro); e.firstElementChild.style.width = v / m * 100 + '%'; e.lastElementChild.textContent = Math.ceil(v); e.classList.toggle('cor', v <= m * .25); } }
  tempo(now) {
    this.sul?.(this.dt, now); if (this.over) return; const s = this.s;
    if (this.corre()) { const p = Math.ceil(s.oro); s.oro -= this.dt; if (Math.ceil(s.oro) !== p && s.oro > 0) { rumore('tic', s.oro < 6 ? .9 : .4, s.oro < 6 ? 1.3 : 1); this.salva(); } this.orol(); if (s.oro <= 0) { s.oro = 0; this.scaduto(); if (this.over) return; this.salva(); this.disegna(); return; } }
    if (!this.scad) { const a = this.auto(); if (!a) return; this.scad = { t: now + a[0] * passoLento() / 1.35, f: a[1] }; }
    else if (now >= this.scad.t) { const f = this.scad.f; this.scad = null; f.call(this); if (this.over) return; this.salva(); this.disegna(); }
  }
  key(k) { if (this.over) return; k = k.toLowerCase(); const a = k === 'enter' ? 'invio' : k === 'backspace' ? 'canc' : /^[a-z]$/.test(k) ? 'l' : 0; if (a) { const b = this.corpo.querySelector(`[data-a="${a}"]${a === 'l' ? `[data-v="${k}"]` : ''}`); if (b && !b.disabled) this.fai(a, a === 'l' ? k : '', b); } }
  // per le prove automatiche: se si aspetta qualcuno, si passa oltre
  passo() { if (this.scad || this.auto()) { this.svelto(); return; } super.passo(); }
}
export const orologio = max => `<div class="stu-or" data-max="${max}"><i></i><em></em></div>`;
