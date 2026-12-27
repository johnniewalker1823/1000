// Una sera: sei storie autonome. Qui la copertina, l'apertura di una storia, la pagina della fine. Le storie girano in pagina.js.
import { Base } from '../../js/base.js';
import { STORIE, gioco, allestisci } from './storie.js';
import { Racconto, STILI, esc } from './pagina.js';
import { locandina, CSSC, fondo } from './copertina.js';
import { guida } from './strade.js';
import { BRANI, AMB, tesi } from './musica.js';
const di = id => STORIE.find(S => S.A.id === id);
export default class extends Base {
  constructor(api) {
    super(api); this.finali = api.load('finali') || {}; this.cs = { fase: 'locandine', pagina: 'locandine' }; const p = api.nuova ? null : api.load('partita'), u = api.load('ultima'); if (api.nuova && u) this.salva(u, null);
    if (p?.fine && di(p.fine.id)) { this.copri(); this.finita(p.fine.id, p.fine.v); } else if (p?.aperta && di(p.aperta) && this.stato(p.aperta)) this.apri(p.aperta); else this.copri();
  }
  stato(id) { return this.api.load('storia:' + id); } salva(id, v) { this.api.save('storia:' + id, v); }
  segna(x) { this.api.save('partita', x || (STORIE.some(S => this.stato(S.A.id)) ? { aperta: this.api.load('ultima') } : null)); }
  get el() { return this.dentro?.el || this.cop; } get s() { return this.dentro?.s || this.cs; }
  get st() { return this.dentro?.st; }
  // ---- la copertina
  copri() {
    this.dentro?.stop(); this.dentro = null; this.cop?.remove(); const e = this.cop = document.createElement('div'); e.className = 'foglio usc'; this.cs = { fase: 'locandine', pagina: 'locandine' }; e.addEventListener('click', x => { const b = x.target.closest('[data-a]'); if (b && !b.disabled) this.fai(b.dataset.a, b.dataset.v); });
    e.innerHTML = `<style>${CSSC}${STORIE.map(S => { const T = STILI[S.A.id]; return `.usl.u-${S.A.id} b{background:linear-gradient(#0000,${T.bg}e0 32%,${T.bg});color:${T.chiaro ? T.p : T.on};font-family:${T.font}}.usl.u-${S.A.id} span{color:${T.chiaro ? T.p : T.on}}.usf.u-${S.A.id} h2{font-family:${T.font}}.usf.u-${S.A.id} small{color:${T.soft}}.usf.u-${S.A.id} button{background:${T.tasto};border:2px solid ${T.cL};color:${T.txt};border-radius:${T.r}px}.usf.u-${S.A.id} button.us1{background:${T.acc};color:${T.accT}}.usf.u-${S.A.id} .usq{box-shadow:0 0 0 3px ${T.cL}}`; }).join('')}</style><h1>Una sera</h1><p class="us0">Sei storie da mezz’ora. Quale stasera?</p><div class="usg">${STORIE.map(S => { const id = S.A.id, U = gioco(S).nomi.UI, V = this.finali[id] || {}; return `<button class="usl u-${id}" data-a="s" data-v="${id}" aria-label="${esc(U.genere + ': ' + U.titolo)}"><canvas></canvas>${this.stato(id) ? '<em>A metà</em>' : ''}<b>${esc(U.titolo)}</b><span aria-label="finali visti">${S.A.finali.map(f => `<i class="${V[f] ? 'v' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div>`;
    document.querySelector('#pause').before(e); this.dipingi();
  }
  dipingi() { const e = this.cop; if (!e) return; e.classList.toggle('oriz', this.W > this.H); this.tele = STORIE.map(S => [e.querySelector(`.u-${S.A.id} canvas`), S]); const f = e.querySelector('.usf canvas'); if (f) this.tele.unshift([f, di(this.cs.id)]); }
  // il foglio di una storia
  scheda(id) {
    const S = di(id), U = gioco(S).nomi.UI, V = this.finali[id] || {}, m = this.stato(id), G = gioco(S), T = STILI[id], o = document.createElement('div'); this.cop.querySelector('.usf')?.remove(); this.cs = { fase: 'scheda', pagina: 'scheda', id, giro: (this.cs.giro || 0) + 1 }; o.className = 'usf u-' + id; o.style = fondo(id);
    o.innerHTML = `<div class="usq"><canvas></canvas></div><div class="ust"><small>${esc(U.genere)} · ${esc(U.epoca)}</small><h2>${esc(U.titolo)}</h2><p>${esc(U.invito)}</p><small>Finali</small><ul>${S.A.finali.map(f => `<li class="${V[f] ? 'v' : ''}">${V[f] ? esc(G.finali[f].titolo) : 'Ancora da scoprire'}</li>`).join('')}</ul><div class="usb">${m ? '<button class="us1" data-a="g" data-v="si">Continua</button><button data-a="g" data-v="capo">Da capo</button>' : '<button class="us1 tutto" data-a="g" data-v="capo">Comincia</button>'}<button class="tutto" data-a="ind">Le altre storie</button></div></div>`; void T; this.cop.append(o); this.cop.scrollTop = 0; this.dipingi();
  }
  // ---- dentro una storia
  apri(id, capo) {
    const S = di(id), A = S.A, G = gioco(S), io = this, api = Object.create(this.api); if (capo) { this.salva(id, null); this.api.save('bivio:' + id, null); } this.api.save('ultima', id); allestisci(S);
    const k = x => x === 'partita' ? 'storia:' + id : x === 'bivio' ? 'bivio:' + id : x; Object.defineProperties(api, { nuova: { value: false }, load: { value: x => io.api.load(k(x)) }, save: { value: (x, v) => { io.api.save(k(x), v); if (x === 'partita' && v && !io.segnata) { io.segnata = true; io.segna({ aperta: id }); } } }, finish: { value: () => { } } });
    this.segnata = false; this.dentro?.stop(); this.cop?.remove(); this.cop = null; const V = this.finali[id] || {}, fin = A.finali.find(f => !V[f]) || A.finali[0], stanza = { dopo: s => s.s.f.fine_vicina }, M = BRANI[id];
    this.dentro = new Racconto(api, A, G, { musica: M, colonna: (l, st) => stanza.dopo(st || { s: { f: {} } }) ? 'dopo' : tesi[id].includes(l) ? 'teso' : 'giorno', ambiente: l => AMB[id][l] || {}, guidata: guida(A, G, fin), primi: A.primi || {}, alla: v => this.fine(id, v) });
    this.dentro.indice = () => { this.dentro.tieni(); this.copri(); this.segna(); };
  }
  fine(id, v) { const c = this.api.load('cadute') || {}; for (const [k, P] of Object.entries(this.dentro?.s.prove || {})) if (P.n) c[k] = Math.max(c[k] || 0, 0) + 1; this.api.save('cadute', c); (this.finali[id] ||= {})[v] = 1; this.api.save('finali', this.finali); this.salva(id, null); this.segna({ aperta: id, fine: { id, v } }); this.copri(); this.finita(id, v); }
  finita(id, v) {
    const S = di(id), G = gioco(S), F = G.finali[v], V = this.finali[id] || {}, o = document.createElement('div'), biv = this.api.load('bivio:' + id); this.cs = { fase: 'fine', pagina: 'fine', id, v }; o.className = 'usf u-' + id; o.style = fondo(id);
    o.innerHTML = `<div class="usq"><canvas></canvas></div><div class="ust"><small>${esc(G.nomi.UI.titolo)} · Fine</small><h2>${esc(F.titolo)}</h2><p>${esc(F.testo)}</p><ul>${S.A.finali.map(f => `<li class="${V[f] ? 'v' : ''}">${V[f] ? esc(G.finali[f].titolo) : 'Ancora da scoprire'}</li>`).join('')}</ul><div class="usb">${biv && S.A.finali.some(f => !V[f]) ? '<button data-a="biv">Dall’ultimo bivio</button>' : ''}<button ${biv && S.A.finali.some(f => !V[f]) ? '' : 'class="tutto"'} data-a="ind">Le altre storie</button><button class="us1 tutto" data-a="basta">Basta per stasera</button></div></div>`; this.cop.append(o); this.cop.scrollTop = 0; this.dipingi();
  }
  fai(a, v) {
    if (this.over) return; if (this.dentro) return this.dentro.fai(a, v); this.api.buzz(8);
    if (a === 's') return this.scheda(v); if (a === 'ind') { this.segna(); return this.copri(); } if (a === 'g') return this.apri(this.cs.id, v === 'capo');
    if (a === 'biv') { const { id } = this.cs, b = this.api.load('bivio:' + id), c = this.api.load('cadute') || {}, k = b.ora?.[0] === 'prova' && b.ora[1]; if (k) b.prove[k] = { ...b.prove[k], n: Math.max(b.prove[k]?.n || 0, c[k] || 0), st: null }; this.salva(id, { ...b, finito: undefined }); return this.apri(id); }
    if (a === 'basta') { const { id, v: f } = this.cs, F = gioco(di(id)).finali[f], n = Object.values(this.finali).reduce((x, V) => x + Object.keys(V).length, 0), N = STORIE.reduce((x, S) => x + S.A.finali.length, 0); this.segna(); this.over = true; this.api.finish({ score: 100, stars: 3, title: F.titolo, stats: [['Finali di questa storia', `${Object.keys(this.finali[id]).length} su ${di(id).A.finali.length}`], ['Finali in tutto', `${n} su ${N}`]] }); }
  }
  mossa() { if (this.over) return null; if (this.dentro) return this.dentro.mossa(); const c = this.cs; if (c.fase === 'locandine') return ['s', (STORIE.find(S => !Object.keys(this.finali[S.A.id] || {}).length) || STORIE[0]).A.id]; if (c.fase === 'scheda') return ['g', this.stato(c.id) ? 'si' : 'capo']; return ['basta']; }
  passo() { if (this.dentro) return this.dentro.passo(); const m = this.mossa(); if (m) this.fai(...m); }
  auto() { return this.dentro ? this.dentro.auto() : false; } demo(n) { if (this.dentro) return this.dentro.demo(n); if (this.ready(n, 1.2)) this.passo(); }
  frame(n) { if (this.over) return; if (this.dentro) return this.dentro.frame(n); this.begin(n, '#14110f'); const x = this.tele?.shift(); if (x?.[0]?.isConnected) locandina(...x); }
  resize() { if (this.dentro) this.dentro.resize(); else this.dipingi(); }
  down(p) { this.dentro?.down?.(p); } up(p) { this.dentro?.up?.(p); } cancel() { this.dentro?.cancel?.(); }
  stop() { this.dentro?.stop(); this.cop?.remove(); this.cop = null; this.dentro = null; super.stop(); this.over = true; }
}
