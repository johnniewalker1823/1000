// La stesa a ritroso: dalle parole di chi si è fatto leggere le carte si risale alla sua stesa. I casi nascono in caso.js, uno per volta, con una soluzione sola.
import { Tavolo, bt, esc, segue, quanto } from '../../js/tavolo.js';
import { trascina } from '../../js/trascina.js';
import { cartone } from '../../js/ritratti.js';
import { UM } from '../../js/seduti.js';
import { cartaT, stile, nome, MAZZI } from '../../js/taro/carte.js';
import { lettura } from '../../js/taro/letture.js';
import { CLIENTI } from '../cartomante/clienti.js';
import { DETTI, DI } from './detti.js';
import { caso, vale, testo, POS } from './caso.js';
const GENTE = CLIENTI.filter(c => !c.med), QUANTI = 5, CIMA = 60, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const CSS = `<style>.ri-t{display:flex;align-items:center;gap:12px;min-height:44px;padding-right:58px;flex:none;font:800 18px/1 Display,sans-serif}.ri-t .pu{flex:1;display:flex;gap:6px}.ri-t .pu i{width:12px;height:12px;border-radius:50%;background:#23484a}
.ri-n{margin:0;font-size:15px;line-height:1.25;min-height:19px;text-align:center}.ri-n b{color:#ffc766}
.ri-g{display:grid;gap:8px;justify-content:center;flex:none}.ri-c{display:flex;align-items:center;gap:5px;background:#17504a;border-radius:12px;padding:5px;box-shadow:inset 0 0 0 1px #ffffff18}.ri-c.si{box-shadow:inset 0 0 0 3px var(--mint)}.ri-c.no{box-shadow:inset 0 0 0 3px var(--red)}
.ri-k{background:none;border:0;padding:0;display:block}.ri-q{align-self:stretch;border:2px dashed #7fb3a8;border-radius:10px;background:#0f2f2e;color:#bfe0d8;padding:0;overflow:hidden;font:800 24px/1 Display,sans-serif;display:flex;align-items:center;justify-content:center}.ri-q.pi{border-style:solid;border-color:#ffc766}.ri-q svg{width:100%}.ri-c.so{flex-wrap:wrap;justify-content:center}.ri-c.so .ri-q svg{width:43px!important}
.ri-p{display:flex;justify-content:center;gap:6px;flex:none}.ri-v{background:none;border:0;padding:0;color:inherit;font:700 14px/1.1 Body,sans-serif;text-align:center;border-radius:10px}.ri-v span{display:block;border-radius:10px;overflow:hidden;margin:0 auto 3px;box-shadow:0 0 0 2px #0000}.ri-v.se span{box-shadow:0 0 0 3px #ffc233}.ri-v.se{color:#ffc766}.ri-v.me span{opacity:.45}
.ri-d{background:#f6ecd2;color:#2a1a14;border-radius:14px;padding:9px 13px;font-size:16px;line-height:1.28;flex:none;overflow:hidden}.ri-d p{margin:0 0 5px}.ri-d p:last-child{margin:0}.ri-d .ma{color:#a3281c;font-weight:700}
.ri-z{position:fixed;left:0;right:0;top:0;height:var(--pieno,100dvh);background:#0a1416f2;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;box-sizing:border-box}.ri-z h2{margin:0;text-align:center}.ri-z p{margin:0;font-size:18px;line-height:1.35;text-align:center;max-width:420px}
.ri-s{display:flex;justify-content:center;gap:8px}.ri-s .ri-k.se{box-shadow:0 0 0 4px #ffc233;border-radius:6px}.foglio>.segue{position:sticky;bottom:0;background:#0f2526;z-index:3}</style>`;
export default class Ritroso extends Tavolo {
  constructor(api) { super(api); stile(); trascina(this, { prendi: 'chi', mete: { '.ri-c': (v, b) => ['qui', b.dataset.s] }, quando: () => this.s.f === 'cerca', scelto: v => String(this.s.c.sel) === String(v) }); this.avvia(); }
  get sc() { return this.api.opt.scuola || 'waite'; }
  get mz() { const m = { waite: 'waite', etteilla: 'etteilla' }[this.sc] || 'marsiglia'; return MAZZI[m] ? m : 'tavole'; }
  nuova() { const o = +(this.api.opt.livello || 0), q = this.api.load('livello'), l = o || clamp(q?.l || 1, 1, CIMA), s = { pagina: 'cerca', l, l0: l, au: !o, tar: !!q?.tar, G: [], max: 0 }; this.apre(s); return s; }
  apre(s) { let c = null, l = s.l; const g = this.r.shuffle(GENTE.map(x => x.id)); while (!(c = caso(this.r, this.api.opt.scuola || 'waite', l, g))) l = Math.max(1, l - 1); Object.assign(c, { m: {}, sel: 0, let: {}, tent: 2, nota: '' }); s.c = c; s.f = s.pagina = 'cerca'; s.fase = s.G.length; s.zo = null; s.car = null; }
  chiTocca() { return this.s.f === 'cerca' || this.s.f === 'coperta' ? 'tu' : ''; }
  p(i) { return GENTE.find(x => x.id === this.s.c.chi[i]); }
  faccia(i, u) { const K = this.p(i); return cartone({ seme: K.id.charCodeAt(0) + K.eta, f: K.f, eta: K.eta, tr: K.tr, es: UM[u || 'neutro'] }); }
  suo(i) { return this.s.c.giusto.indexOf(i); } // la fila vera della persona i
  // ---- disegno
  html() {
    const s = this.s, c = s.c, H = self.UTILE || 640, W = Math.min(this.el?.clientWidth || self.innerWidth, 560) - 28, n = c.n, fin = s.f !== 'cerca'; const hp = this.alte(W), alt = H - 306 - hp; let l = 0, co = 1, so = 0;
    // si prova a mettere le file in una o due colonne, con il posto della persona di lato o sotto, e si tiene la forma con le carte più grandi
    for (const C of [1, 2]) for (const S of [0, 1]) { const ri = Math.ceil(n / C), w = (W - 8 * (C - 1)) / C - 10, h = (alt - 8 * (ri - 1)) / ri - 10 - (S ? 57 : 0), q = Math.floor(Math.min(h / 1.72, S ? (w - 10) / 3 : Math.max((w - 59) / 3, w > 190 ? (w - 15) / 3.92 : 0), 86)); if (q > l) { l = q; co = C; so = S; } }
    const una = s.f === 'coperta', lu = una ? Math.min(74, l * 1.6) : l, pw = Math.min(58, Math.floor((W - 6 * (n - 1)) / n));
    return CSS + (s.zo ? this.grande() : '') + `<div class="ri-t"><span>Livello ${s.l}</span><span class="pu">${[...Array(QUANTI)].map((_, i) => `<i style="background:${s.G[i] === undefined ? i === s.G.length && !s.fatto ? '#ffc766' : '#23484a' : s.G[i] ? 'var(--mint)' : 'var(--red)'}"></i>`).join('')}</span><span>${c.libro > 90 ? '' : `Libro: ${c.libro}`}</span></div>
<p class="ri-n">${s.f === 'esito' ? `<b style="font:800 19px/19px Display,sans-serif;color:var(--${c.es.ok ? 'mint' : 'red'})">${c.es.t}</b>` : c.nota || (c.bug ? '<b>Attenzione:</b> una persona ricorda male una cosa.' : 'Ogni fila: passato, presente, avvenire.')}</p>
<div class="ri-g" style="grid-template-columns:repeat(${una ? 1 : co},auto)">${c.S.map((st, i) => { if (una && c.giusto[i] !== c.scelte.i) return ''; const k = Object.keys(c.m).find(x => c.m[x] === i), v = fin ? c.giusto[i] : k; return `<div class="ri-c ${so ? 'so' : ''} ${fin ? k !== undefined && +k === c.giusto[i] ? 'si' : 'no' : ''}" data-s="${i}">${st.map((x, j) => `<button class="ri-k" data-a="zoom" data-v="${i},${j}" aria-label="${x.cop && !s.sco ? 'carta coperta' : esc(nome(x.c))}">${cartaT(x.c, this.mz, { l: lu, r: x.r, cop: x.cop && !s.sco })}</button>`).join('')}<button class="ri-q ${v !== undefined ? 'pi' : ''}" data-a="qui" data-v="${i}" ${fin ? 'disabled' : ''} style="${so ? 'width:100%;height:52px' : `width:${Math.max(44, Math.round(lu * .92))}px`}" aria-label="Di chi è questa fila">${v !== undefined ? this.faccia(+v, fin ? 'crede' : 'neutro') : '?'}</button></div>`; }).join('')}</div>
<div style="flex:1"></div>` + this['f_' + s.f](pw);
  }
  persone(pw, sp) { const c = this.s.c; return `<div class="ri-p">${c.chi.map((_, i) => `<button class="ri-v ${c.sel === i ? 'se' : ''} ${c.m[i] !== undefined && !sp ? 'me' : ''}" data-a="chi" data-v="${i}" style="width:${pw}px"><span style="width:${Math.min(pw, 48)}px;height:${Math.round(Math.min(pw, 48) * 1.17)}px">${this.faccia(i)}</span>${this.p(i).n}</button>`).join('')}</div>`; }
  // il riquadro delle parole è alto quanto serve a chi parla di più: così niente si sposta
  alte(W) { const c = this.s.c, r = Math.floor((W - 26) / 7.6); return 20 + Math.max(...c.F.map((L, i) => L.reduce((a, d, j) => a + 5 + Math.ceil((testo(d).length + 2 + (c.bug?.[0] === i && c.bug[1] === j ? 16 : 0)) / r) * 20.5, -5))); }
  parole(sp) { const c = this.s.c, i = c.sel, st = c.S[this.suo(i)]; return `<div class="ri-d" style="height:${this.alte(Math.min(this.el?.clientWidth || self.innerWidth, 560) - 28)}px;box-sizing:border-box">${c.F[i].map(d => { const no = sp && vale(this.sc, st.map(x => ({ c: x.c, r: x.r })), d) === 0; return `<p class="${no ? 'ma' : ''}">«${esc(testo(d))}»${no ? ' Ricordava male.' : ''}</p>`; }).join('')}</div>`; }
  f_cerca(pw) { const c = this.s.c, t = Object.keys(c.m).length === c.n; return this.persone(pw) + this.parole() + `<div class="riga">${bt(t ? 'È così' : `Mancano ${c.n - Object.keys(c.m).length}`, 'ok', '', { off: !t, c: t ? 'c y' : 'c' })}</div>`; }
  f_coperta() { const s = this.s, c = s.c, q = c.scelte, l = Math.min(74, ((self.UTILE || 640) - 440) / 1.72); return `<div class="ri-d"><p><b>${this.p(q.i).n}</b> ricorda anche la carta coperta: «${esc(DETTI[q.t][q.p])}»</p></div><p class="ri-n" style="font-size:17px"><b>Quale carta era?</b> ${s.car === null ? 'Toccane una.' : esc(nome(q.L[s.car].c))}</p><div class="ri-s">${q.L.map((x, i) => `<button class="ri-k ${s.car === i ? 'se' : ''}" data-a="car" data-v="${i}" aria-label="${esc(nome(x.c))}">${cartaT(x.c, this.mz, { l, r: x.r })}</button>`).join('')}</div><div class="riga">${bt(`Libro (${c.libro > 90 ? 'libero' : c.libro})`, 'zoom', 'c' + s.car, { off: s.car === null, c: 'c' })}${bt('Era questa', 'era', '', { off: s.car === null, c: 'c y' })}</div>`; }
  f_esito(pw) { const c = this.s.c, e = c.es; return this.persone(pw, 1) + this.parole(1) + segue('poi', e.ok && !c.bug ? quanto(true, 'x '.repeat(14)) : 0); }
  // la carta in grande, con il libro
  grande() {
    const s = this.s, c = s.c, z = s.zo, x = z[0] === 'c' ? c.scelte.L[+z.slice(1)] : c.S[z.split(',')[0]][z.split(',')[1]], cop = x.cop && !s.sco && z[0] !== 'c', k = x.c + (x.r ? 'r' : ''), let_ = c.let[k] || s.f === 'esito', L = lettura(this.sc, x.c, !!x.r), l = Math.min(230, ((self.UTILE || 640) - 340) / 1.72);
    return `<div class="ri-z">${cartaT(x.c, this.mz, { l, r: x.r, cop })}${z[0] === 'c' ? '' : `<p class="dim">${POS[z.split(',')[1]]}</p>`}<h2>${cop ? 'Carta coperta' : esc(nome(x.c)) + (x.r ? ' (rovesciata)' : '')}</h2><p style="min-height:74px">${cop ? 'Per ora non si sa quale sia.' : let_ ? `${L.ti ? esc(L.ti) + '. ' : ''}${esc(L.t)}.<br><b>${{ 1: 'Carta buona', 0: 'Né buona né cattiva', '-1': 'Carta cattiva' }[L.v]}.</b>` : ''}</p><div class="riga" style="width:100%;max-width:420px">${cop || let_ ? '' : bt(c.libro > 90 ? 'Cerca nel libro' : `Cerca nel libro (${c.libro})`, 'libro', k, { off: !c.libro, c: 'c y' })}${bt('Torna al tavolo', 'zoom', '', { c: 'c' })}</div></div>`;
  }
  // ---- mosse
  a_zoom(v) { this.s.zo = v || null; if (v) this.suono('carta'); }
  a_libro(k) { const c = this.s.c; if (!c.libro || c.let[k]) return; if (c.libro < 90) c.libro--; c.let[k] = 1; this.suono('carta'); }
  a_chi(i) { this.s.c.sel = +i; }
  a_qui(p) { const s = this.s, c = s.c; if (s.f !== 'cerca') return; p = +p; const q = Object.keys(c.m).find(x => c.m[x] === p), i = c.sel; c.nota = ''; if (q !== undefined && +q === i) { delete c.m[i]; return; } const mia = c.m[i]; if (q !== undefined) { if (mia !== undefined) c.m[q] = mia; else delete c.m[q]; } c.m[i] = p; this.suono('posa'); const f = c.chi.findIndex((_, j) => c.m[j] === undefined); if (f >= 0) c.sel = f; }
  a_ok() {
    const s = this.s, c = s.c; if (Object.keys(c.m).length < c.n) return; const g = Object.keys(c.m).filter(i => c.giusto[c.m[i]] === +i).length;
    if (g === c.n) { this.suono('si'); if (c.scelte) { s.f = s.pagina = 'coperta'; s.car = null; c.nota = 'Le persone sono tutte al loro posto.'; return; } return this.esito(true, c.tent === 2 ? 'Tutto giusto al primo colpo' : 'Tutto giusto'); }
    this.suono('no'); c.tent--; if (c.tent) { c.nota = `<b>Al posto giusto: ${g} su ${c.n}.</b> Resta un tentativo.`; return; } this.esito(false, 'Queste erano le file giuste');
  }
  a_car(i) { this.s.car = +i; this.suono('carta'); }
  a_era() { const s = this.s, c = s.c, q = c.scelte, x = q.L[s.car], ok = x.c === c.S[this.suo(q.i)][q.p].c; this.suono(ok ? 'si' : 'no'); this.esito(ok, ok ? `Giusto: ${nome(x.c)}` : `Era ${nome(c.S[this.suo(q.i)][q.p].c)}`); }
  esito(ok, t) { const s = this.s, c = s.c, primo = ok && c.tent === 2; s.sco = 1; c.nota = ''; c.es = { ok, t }; s.G.push(ok ? 1 : 0); if (ok) s.max = Math.max(s.max, s.l); s.f = s.pagina = 'esito'; if (c.bug) c.sel = c.bug[0]; if (s.au) { s.nl = clamp(s.l + (primo ? s.tar ? 1 : 3 : ok ? 0 : -2), 1, CIMA); if (!primo) s.tar = true; this.api.save('livello', { l: s.nl, tar: s.tar }); } if (s.G.length >= QUANTI) s.fatto = 1; }
  a_poi() { const s = this.s; s.sco = 0; if (s.nl) s.l = s.nl; if (s.G.length >= QUANTI) { const g = s.G.filter(Boolean).length; this.score = s.max * 100 + g * 20; return this.fine(g === QUANTI ? 3 : g >= 4 ? 2 : g >= 2 ? 1 : 0, [['Casi risolti', `${g} su ${QUANTI}`], ['Livello più alto risolto', s.max || '—'], ...(s.au ? [['La prossima volta riparti da', s.l]] : [])], s.l > s.l0 ? `Sei salito al livello ${s.l}`.replace('Sei salito al', 'Ora sei al') : 'Le stese sono tornate a posto'); } this.apre(s); }
  mossa() { const s = this.s, c = s.c; if (s.zo) return ['zoom', '']; if (s.f === 'esito') return ['poi']; if (s.f === 'coperta') { const i = c.scelte.L.findIndex(x => x.c === c.S[this.suo(c.scelte.i)][c.scelte.p].c); return s.car === i ? ['era'] : ['car', i]; } const i = c.chi.findIndex((_, j) => c.m[j] === undefined); if (i < 0) return ['ok']; return c.sel === i ? ['qui', this.suo(i)] : ['chi', i]; }
}
export { DI };
