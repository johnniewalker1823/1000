// Il tavolo si comanda con le mani: si trascina una carta dove serve, oppure la si tocca e poi si tocca dove va. Tenuta premuta si legge.
import * as M from './motore.js'; import { riga } from './dire.js'; import { mana } from './arte.js'; import { esc } from '../../js/tavolo.js'; import { store } from '../../js/store.js';
const { car, carta } = M, { max, min, hypot } = Math;
export default {
  // le azioni di una carta: [posto nell'elenco, azione]
  sue(id) { return this.posso() ? this.azioni().map((a, i) => [i, a]).filter(x => x[1].id === id) : []; },
  puoAtt(id) { const g = this.s.g; return this.posso() && g.tu === 0 && g.passo === 'pr1' && !g.pila.length && M.attaccanti(g, 0).includes(id); },
  mia(id) { const o = this.s.g.o[id]; return !!o && (o.z !== 'campo' || car(this.s.g, id).ct === 0); },
  // chi può essere scelto se si fa quest'azione: si prova su una copia del tavolo. null = non chiede un bersaglio
  miraDi(i) {
    const g = this.s.g, m = this.mir?.v === g.ver ? this.mir.m : (this.mir = { v: g.ver, m: {} }).m; if (i in m) return m[i];
    const R = new Set(), prova = (c, n) => { const q = c.sc; if (!q || q.g !== 0 || n > 5) return; if (q.t === 'bersagli' && !q.abil) { for (const x of q.el) R.add(x); return; } const V = q.t === 'si' ? [false] : q.t === 'numero' ? [q.max] : q.t === 'modi' ? q.el.map(x => [x]) : []; for (const v of V) { const d = V.length > 1 ? M.copia(c) : c; try { M.rispondi(d, v); prova(d, n + 1); } catch { } } };
    const c = M.copia(g); try { M.rispondi(c, this.azioni()[i]); prova(c, 0); } catch { } return m[i] = R.size ? R : null;
  },
  mire(id) { const R = new Set(); for (const [i] of this.sue(id)) for (const x of this.miraDi(i) || []) R.add(x); return R; },
  // quello che sa fare una carta in campo, scritto per intero
  testoAb(c, h, i) { const a = h.ab[i], n = this.nomeC(c); if (!a) return 'Usa'; if (c.testo === undefined) return mana(esc((a.q || 'Usa').replaceAll('~', n))); const L = c.testo.split('\n').map(riga), l = a.c?.lealta !== undefined ? L.find(x => x.startsWith((a.c.lealta > 0 ? '+' : '') + a.c.lealta + ':')) : a.equip ? L.find(x => /^Equip/i.test(x)) : L.filter(x => /^(\{|sacrifica).*: /i.test(x))[c.ab.filter(x => x.k === 'act').indexOf(a)]; return l ? mana(esc(l.replaceAll('~', n))) : this.nomeAb(c, h, i); },
  // accanto alla carta presa, solo quando c'è davvero da scegliere fra più cose
  fumetto() {
    const id = this.presa, g = this.s.g; if (!id || !this.posso() || this.lente || this.zv !== undefined) return ''; const x = g.o[id], c = carta(x), campo = x.z === 'campo', h = campo ? car(g, id) : null, A = this.sue(id); if (!campo && A.length < 2) return '';
    return `<div class="gr-fu">${A.map(([i, a]) => `<button data-a="fallo" data-v="${i}">${a.a === 'attiva' ? this.testoAb(c, h || M.base(x), a.i) : a.a === 'terra' ? (a.come === 'retro' ? `Gioca ${esc(carta({ ...x, r: 1 }).nome || carta({ ...x, r: 1 }).n || '')}` : 'Gioca') : a.a === 'lancia' ? this.come(a, x) : 'Gira a faccia in su'}</button>`).join('')}${campo && this.puoAtt(id) ? `<button data-a="assale" data-v="${id}">${this.inAvanti(id) ? 'Torna indietro' : 'Attacca'}</button>` : ''}</div>`;
  },
  mettiFumetto() { const f = this.el.querySelector('.gr-fu'), e = f && this.el.querySelector(`.gr-t [data-id="${this.presa}"]`); if (!e) return; const O = this.el.getBoundingClientRect(), r = e.getBoundingClientRect(), w = f.offsetWidth, h = f.offsetHeight; f.style.left = max(6, min(O.width - w - 6, r.left + r.width / 2 - O.left - w / 2)) + 'px'; f.style.top = max(30, r.top - O.top - h - 8 > 30 ? r.top - O.top - h - 8 : min(O.height - h - 6, r.bottom - O.top + 8)) + 'px'; },
  fraseMano() { const id = this.presa, x = this.s.g.o[id], c = carta(x), A = this.sue(id); if (!A.length) return x.z === 'campo' ? '' : this.perche(x, c); if (this.mire(id).size) return 'Tocca il bersaglio, o trascinaci la carta'; return x.z === 'campo' ? 'Che cosa fai?' : A.length > 1 ? 'Come la giochi?' : 'Trascinala sul tavolo, o toccala ancora'; },
  /* ---------- toccare ---------- */
  toccaLibero(id) { // quando si può giocare quello che si vuole
    const g = this.s.g, p = this.presa, o = g.o[id]; if (p && p !== id && this.mire(p).has(id)) return this.gioca(p, id); if (id < 0) { this.presa = 0; return; }
    if (o.z === 'campo') { if (!this.mia(id)) { this.lente = { id }; return; } if (p === id) { this.presa = 0; return; } const A = this.sue(id); if (!A.length && (this.puoAtt(id) || this.inAvanti(id))) return this.assale(id); if (!A.length) { this.lente = { id }; return; } this.presa = id; return; }
    if (o.z === 'pila') { this.lente = { id }; return; } if (p === id) return this.gioca(id); this.presa = id;
  },
  // mentre gioca l'altro le carte si possono comunque prendere e leggere: cambia solo che non è ancora il momento di giocarle
  toccaFermo(id) { const o = this.s.g.o[id]; if (!o) return; if (o.z === 'mano' && o.pr === 0 && this.presa !== id) this.presa = id; else this.lente = { id }; },
  gioca(id, mira, i) {
    const A = this.sue(id); if (!A.length) { this.presa = id; return; }
    if (i === undefined) { const G = mira === undefined ? A : A.filter(([k]) => this.miraDi(k)?.has(mira)); if (!G.length || G.length > 1 && !(mira !== undefined && this.s.g.o[id].z !== 'campo')) { if (G.length || A.length > 1) { this.presa = id; return; } } i = (G[0] || A[0])[0]; }
    this.mira = mira; store.set('grimorio.gesti', store.get('grimorio.gesti', 0) + 1); this.a_fallo(i);
  },
  // le creature mandate avanti: finché non si preme «Attacca» si può ancora richiamarle, giocare carte e leggere tutto
  avanti() { const g = this.s.g; if (!this.vuole || g.tu !== 0 || g.passo !== 'pr1') return []; const A = M.attaccanti(g, 0); return Object.keys(this.vuole).map(Number).filter(i => A.includes(i)); },
  inAvanti(id) { return !!this.vuole && this.vuole[id] !== undefined && this.avanti().includes(id); },
  assale(id, chi) { const V = this.vuole ||= {}; if (V[id] !== undefined && chi === undefined) delete V[id]; else V[id] = chi ?? -2; this.presa = 0; },
  a_assale(v) { this.assale(+v); },
  a_tavolo() { const p = this.presa; if (!p) return; const x = this.s.g.o[p]; if (x.z !== 'campo' && this.sue(p).length && !this.mire(p).size) return this.gioca(p); this.presa = 0; },
  a_scr(v) { this.manda(v ? [this.s.g.sc.v[0]] : []); },
  // una carta lasciata da qualche parte: «id:dove», dove = un'altra carta, un giocatore (-1, -2) o il campo
  a_posa(v) {
    const [a, b] = v.split(':'), id = +a, su = b === 'campo' ? undefined : +b, g = this.s.g, q = g.sc;
    if (q.t === 'attacca') { (this.ass ||= {})[id] = q.dif.includes(su) ? su : -2; this.ult = id; return; } if (q.t === 'blocca') { if (su && M.puoBloccare(g, id, su)) { (this.bb ||= {})[id] = su; this.bl = 0; } return; }
    if (!this.posso()) return; if (su !== undefined && this.mire(id).has(su)) return this.gioca(id, su); if (g.o[id].z !== 'campo') return this.gioca(id);
    if (this.puoAtt(id) && (su === undefined || su === -2 || g.o[su] && !this.mia(su))) return this.assale(id, su > 0 && car(g, su).ty.includes('Planeswalker') ? su : -2); this.presa = id;
  },
  /* ---------- trascinare ---------- */
  // tenuta premuta, una carta si guarda da vicino: sempre, anche mentre gioca l'altro o a metà di una scelta. Lasciandola torna al suo posto
  guarda(id) { this.guardo = id; this.mostraGuardo(); },
  mostraGuardo() {
    this.el.querySelector('.gr-gu')?.remove(); const g = this.s.g, id = this.guardo, x = id && g?.o[id]; if (!x || this.s.pagina !== 'partita') return; const l = this.lente; this.lente = null; const d = document.createElement('div'); d.innerHTML = this.scheda({ id }); this.lente = l; const k = d.querySelector('.gr-k'), c = carta(x), h = x.z === 'campo' ? car(g, id) : null; k.classList.add('gr-gu'); for (const b of k.querySelectorAll('.gr-kb button,.gr-kb .gr-due')) b.remove();
    const V = this.voci(c, h); if (V.length) k.querySelector('.gr-kb').insertAdjacentHTML('afterbegin', `<div class="gr-gv">${V.map(v => `<span><b>${v[0]}.</b> ${v[1]}</span>`).join('')}</div>`); this.el.append(k);
  },
  nonGuardo() { if (!this.guardo) return; this.guardo = 0; this.el.querySelector('.gr-gu')?.remove(); },
  mani() {
    const via = () => { clearTimeout(this.tl); this.nonGuardo(); }; this.el.addEventListener('pointerdown', e => { const b = e.target.closest('[data-id]'); via(); this.lungo = 0; if (!b || this.s.pagina !== 'partita' || !(+b.dataset.id > 0)) return; this.tl = setTimeout(() => { this.lungo = 1; this.api.buzz(12); this.guarda(+b.dataset.id); }, 330); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, this.via_ = via);
    const E = this.el, giu = e => { this.tratto = 0; const b = e.target.closest('.gr-t [data-id]'); this.tr = null; if (!b || this.s.pagina !== 'partita' || this.lente || e.isPrimary === false) return; const id = +b.dataset.id, g = this.s.g, o = g?.o[id]; if (!o || g.fin) return; const mano = !!b.closest('.gr-ma'); if (!(mano || o.z === 'campo' && this.mia(id) && (!b.closest('.gr-te') || this.vale(id)))) return; this.tr = { b, id, mano, p: e.pointerId, x: e.clientX, y: e.clientY }; };
    const muovi = e => { const t = this.tr; if (!t || e.pointerId !== t.p) return; if (!t.via) { if (hypot(e.clientX - t.x, e.clientY - t.y) < 9) return; clearTimeout(this.tl); if (this.guardo) { if (hypot(e.clientX - t.x, e.clientY - t.y) < 26) return; this.nonGuardo(); } this.lungo = 0; this.solleva(t); try { E.setPointerCapture(t.p); } catch { } } this.porta(t, e.clientX, e.clientY); };
    const su = e => { const t = this.tr; if (!t || e.pointerId !== t.p) return; this.tr = null; if (!t.via) return; this.tratto = performance.now(); this.molla(t); if (e.type !== 'pointerup') return this.disegna(); if (t.dove && this.vale(t.id)) this.fai('posa', `${t.id}:${t.dove}`); else if (t.qui !== undefined) this.fai('ordina', `${t.id}:${t.qui}`); else this.disegna(); };
    E.addEventListener('pointerdown', giu); E.addEventListener('pointermove', muovi); E.addEventListener('pointerup', su); E.addEventListener('pointercancel', su); E.addEventListener('click', e => { if (this.tratto && performance.now() - this.tratto < 350) { this.tratto = 0; e.stopImmediatePropagation(); } }, true);
  },
  // se adesso la carta può fare una mossa. Sollevarla, spostarla e leggerla si può sempre
  vale(id) { const g = this.s.g, q = g.sc; if (!q || q.g !== 0 || this.occupato || !g.o[id]) return ''; return (q.t === 'priorita' ? g.o[id].z !== 'campo' || this.sue(id).length || this.puoAtt(id) : q.t === 'attacca' ? q.el.includes(id) : q.t === 'blocca' ? q.bl.includes(id) : 0) ? q.t : ''; },
  solleva(t) {
    const O = this.el.getBoundingClientRect(), r = t.b.getBoundingClientRect(); t.via = 1; t.O = O; t.w = r.width; t.h = r.height; if (this.presa) { this.presa = 0; this.el.querySelector('.gr-fu')?.remove(); t.b.classList.remove('su', 'presa'); }
    this.api.buzz(8); this.attorno(t);
  },
  // il tavolo intorno alla carta sollevata: bersagli, freccia, carta sotto il dito. Si rifà se intanto è successo qualcosa
  attorno(t) {
    const g = this.s.g, q = g.sc, O = t.O, r = t.b.getBoundingClientRect(); t.t = this.vale(t.id); t.att = 0; t.c?.remove(); t.sv?.remove(); t.c = t.sv = null; t.da = [r.left + r.width / 2 - O.left, r.top + r.height * .3 - O.top];
    t.L = !t.t ? new Set() : t.t === 'attacca' ? new Set(q.dif) : t.t === 'blocca' ? new Set(q.at.filter(a => M.puoBloccare(g, t.id, a))) : new Set(this.mire(t.id)); if (t.t === 'priorita' && !t.mano && this.puoAtt(t.id)) { t.att = 1; t.L.add(-2); for (const i of g.campo) if (!this.mia(i) && car(g, i).ty.includes('Planeswalker')) t.L.add(i); }
    t.freccia = !!t.t && (!t.mano || t.L.size > 0); t.T = []; this.el.classList.add('gr-tira'); for (const e of this.el.querySelectorAll('.gr-t .gr-ok')) if (!e.closest('.gr-ma')) e.classList.remove('gr-ok'); for (const e of this.el.querySelectorAll('.gr-t [data-chi],.gr-t [data-id]')) { const i = e.dataset.chi !== undefined ? -1 - e.dataset.chi : +e.dataset.id; if (!t.L.has(i) || e.closest('.gr-ma')) continue; t.T.push([i, e.getBoundingClientRect(), e]); e.classList.add('gr-ok'); }
    t.b.classList.add('gr-la'); if (t.mano || !t.freccia) { const c = t.c = t.b.cloneNode(true); c.removeAttribute('data-a'); c.removeAttribute('data-k'); c.classList.remove('gr-la', 'no', 'gr-ok', 'su', 'gr-atk', 'gr-pu'); c.classList.add('gr-gh'); c.style.width = t.w + 'px'; c.style.height = t.h + 'px'; this.el.append(c); } if (t.freccia) { this.el.insertAdjacentHTML('beforeend', '<svg class="gr-sv gr-fre"><path fill="none" stroke="#ffc233" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/><path fill="#ffc233"/></svg>'); t.sv = this.el.lastElementChild; }
    const m = this.el.querySelector('.gr-ma').getBoundingClientRect(), z = this.el.querySelector('.gr-m').getBoundingClientRect(); t.my = m.top; t.zy = z.bottom;
    t.F = [...this.el.querySelectorAll(t.mano ? '.gr-ma [data-id]' : '.gr-c1 [data-id]')].map(e => [+e.dataset.id, e.getBoundingClientRect(), e]);
  },
  riprendi() { const t = this.tr; if (!t?.via) return; const b = this.el.querySelector(`${t.mano ? '.gr-ma' : '.gr-t'} [data-id="${t.id}"]`); if (!b) { t.c?.remove(); t.sv?.remove(); this.el.classList.remove('gr-tira', 'gr-posa'); this.tr = null; return; } t.b = b; this.attorno(t); if (t.X !== undefined) this.porta(t, t.X, t.Y); },
  porta(t, X, Y) {
    t.X = X; t.Y = Y; const x = X - t.O.left, y = Y - t.O.top; let m = null, d = 27; for (const q of t.T) { const k = q[1], e = hypot(max(k.left - X, 0, X - k.right), max(k.top - Y, 0, Y - k.bottom)); if (e < d) { d = e; m = q; } } for (const q of t.T) q[2].classList.toggle('gr-mi', q === m);
    const campo = !t.t ? false : t.mano ? t.t === 'priorita' && Y < t.my - 8 : t.t === 'attacca' || t.att ? Y < t.zy : false; t.dove = m ? String(m[0]) : campo ? 'campo' : ''; t.qui = undefined; const R = t.F.filter(f => Y > f[1].top - 14 && Y < f[1].bottom + 14); for (const f of t.F) f[2].classList.remove('gr-qp', 'gr-qd');
    if (!t.dove && R.length && (t.mano || t.F.some(f => f[0] === t.id))) { const f = R.find((f, k) => X < (k + 1 < R.length && t.mano ? (f[1].left + R[k + 1][1].left) / 2 + 10 : f[1].left + f[1].width / 2)) || null, u = R.at(-1); t.qui = f ? f[0] : t.F[t.F.indexOf(u) + 1]?.[0] ?? 0; if (t.qui !== t.id) (f || u)[2].classList.add(f ? 'gr-qp' : 'gr-qd'); } if (t.c) { const k = t.mano && t.freccia && Y < t.my ? .62 : 1; t.c.style.transform = `translate(${x - t.c.offsetWidth / 2}px,${y - t.c.offsetHeight * (k < 1 ? .5 : .72) - (k < 1 ? 66 : 0)}px) scale(${k})`; t.c.classList.toggle('pronta', !!t.dove); }
    if (t.sv) t.sv.style.display = t.mano && Y >= t.my - 8 || !t.mano && t.qui !== undefined ? 'none' : ''; if (t.sv) { const [a, b] = t.da, fx = m ? m[1].left + m[1].width / 2 - t.O.left : x, fy = m ? m[1].top + m[1].height / 2 - t.O.top : y, qx = (a + fx) / 2, qy = min(b, fy) - 26, g = Math.atan2(fy - qy, fx - qx), P = t.sv.children, col = m ? '#5fe0b0' : '#ffc233', pu = (l, s) => `${fx + l * Math.cos(g + s)} ${fy + l * Math.sin(g + s)}`; P[0].setAttribute('d', `M${a} ${b}Q${qx} ${qy} ${fx - 14 * Math.cos(g)} ${fy - 14 * Math.sin(g)}`); P[1].setAttribute('d', `M${pu(8, 0)}L${pu(17, 2.5)}L${pu(17, -2.5)}Z`); P[0].setAttribute('stroke', col); P[1].setAttribute('fill', col); }
    this.el.classList.toggle('gr-posa', t.mano && !t.freccia && campo);
  },
  molla(t) { t.c?.remove(); t.sv?.remove(); t.b.classList.remove('gr-la'); this.el.classList.remove('gr-tira', 'gr-posa'); for (const q of t.T) q[2].classList.remove('gr-ok', 'gr-mi'); },
  // le proprie carte si tengono nell'ordine che si vuole: «id:prima di chi»
  a_ordina(v) { const [a, b] = v.split(':').map(Number), m = this.s.g.o[a]?.z === 'campo' ? 'ordc' : 'ordm', L = [...this.el.querySelectorAll(m === 'ordc' ? '.gr-c1 [data-id]' : '.gr-ma [data-id]')].map(e => +e.dataset.id); if (a === b || !L.includes(a)) return; const N = L.filter(i => i !== a), i = N.indexOf(b); N.splice(i < 0 ? N.length : i, 0, a); this.s[m] = N; },
};
