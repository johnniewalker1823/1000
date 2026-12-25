// Il tavolo di Dubito: facce che cambiano espressione, bicchieri che si scuotono, passano di mano e si alzano.
import { cartone } from '../../js/ritratti.js';
import { POSTI } from '../../js/seduti.js';
import { esc } from '../../js/tavolo.js';
import { dado } from './dado.js';
const T = (seme, f, eta, tr) => ({ seme, f, eta, tr: { ex: '', le: '', ba: '', ...tr } });
export const VISI = {
  Ines: T(31, true, 36, { v: 0, sk: 4, forma: 'tonda', cap: 'ricci', ca: '#1d1714', ab: '#c2473c', oc: 'tondi', bo: 'dritta', so: 'arco', na: 'piccolo', sf: '#f3d7a6' }),
  Tommaso: T(32, false, 44, { v: 0, sk: 1, forma: 'quadra', cap: 'riga', ca: '#6a4122', ba: 'pizzetto', ab: '#2f8f98', oc: 'tondi', bo: 'dritta', so: 'dritte', na: 'punta', sf: '#cfe6c2' }),
  Irma: T(33, true, 68, { v: 2, sk: 1, forma: 'lunga', cap: 'chignon', ca: '#e6e4df', ab: '#6b5aa8', oc: 'tondi', bo: 'dritta', so: 'dritte', na: 'gobba', le: 'mezzi', sf: '#d6cdee' }),
  Fausto: T(34, false, 60, { v: 1, sk: 3, forma: 'larga', cap: 'corona', ca: '#8f8a84', ba: 'baffi', ab: '#3f8f63', oc: 'grandi', bo: 'dritta', so: 'folte', na: 'patata', sf: '#bfe0e6' }),
  Nadia: T(35, true, 31, { v: 0, sk: 1, forma: 'punta', cap: 'caschetto', ca: '#b4481f', ab: '#3f6fb0', oc: 'grandi', bo: 'dritta', so: 'arco', na: 'piccolo', le: 'tondi', sf: '#f2c4bd' }),
  Corrado: T(36, false, 27, { v: 0, sk: 2, forma: 'punta', cap: 'ciuffo', ca: '#1d1714', ab: '#e0a53a', oc: 'tondi', bo: 'dritta', so: 'folte', na: 'lungo', sf: '#c9d2dc' }),
};
// umori: ciglia [alza, inclina] sinistro e destro, bocca, sguardo proprio
const UM = {
  neutro: {}, sicuro: { so: [[3, 0], [3, 0]], bo: 'sorriso' }, pensa: { so: [[1, .5], [5, 0]], bo: 'stretta', gx: .7, gy: -.8 }, sotto: { so: [[0, 0], [0, 0]], gy: 1 },
  crede: { so: [[5, -.3], [5, -.3]], bo: 'sorriso' }, incerto: { so: [[9, -.7], [2, .5]], bo: 'stretta' }, dubita: { so: [[-3, 1.1], [-3, 1.1]], bo: 'giu' }, male: { so: [[5, -1.1], [5, -1.1]], bo: 'giu', gy: .8 }, stupore: { so: [[13, 0], [13, 0]], bo: 'o' }, ride: { so: [[7, 0], [7, 0]], bo: 'ride' }, ghigno: { so: [[9, 0], [0, .6]], bo: 'ghigno' },
};
// come si tradisce chi bluffa: a ogni partita ognuno ne ha uno, da scoprire guardando
export const SPIE = {
  giu: ['abbassava gli occhi', { gy: 1, so: [[2, 0], [2, 0]], bo: 'stretta' }], riso: ['sorrideva troppo', { bo: 'ride', so: [[7, 0], [7, 0]] }], palpebre: ['sbatteva le palpebre', { sb: 1, bo: 'dritta' }],
  ciglio: ['alzava un sopracciglio', { so: [[12, 0], [0, 0]], bo: 'dritta' }], altrove: ['guardava altrove', { gx: 1, gy: -.7, via: 1, so: [[3, 0], [3, 0]], bo: 'dritta' }], bocca: ['stringeva la bocca', { bo: 'stretta', so: [[-2, .6], [-2, .6]] }],
};
const BIC = '<svg viewBox="0 0 60 66" style="display:block;width:100%"><path d="M13 7Q30 1 47 7L55 56Q30 67 5 56z" fill="#8a4527"/><path d="M13 7Q30 1 47 7L49 19Q30 13 11 19z" fill="#6b321a"/><path d="M8 38Q30 46 52 38L55 56Q30 67 5 56z" fill="#6b321a"/><path d="M9.500 36Q30 44 50.500 36" fill="none" stroke="#e0b070" stroke-width="1.600" stroke-dasharray="4 3"/><path d="M18 10L13 54" stroke="#c9794e" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M5 56Q30 67 55 56" fill="none" stroke="#3a1a0c" stroke-width="3"/></svg>';
export class Scena {
  // P: nomi degli avversari in ordine di turno; uno: un bicchiere solo che gira (Tokyo)
  constructor(P, uno) {
    this.P = P; this.uno = uno; const n = P.length, el = this.el = document.createElement('div'); el.className = 'tondo dub' + (uno ? ' solo' : '');
    this.pos = [[50, 90], ...POSTI[n].map(([x, y]) => [x, y])]; const cop = n > 3 ? uno ? 68 : 60 : uno ? 86 : 76;
    el.innerHTML = `<style>.dub{height:clamp(340px,55vh,470px);touch-action:manipulation}.dub.solo{height:clamp(360px,63vh,530px)}.dub .fu svg{filter:drop-shadow(0 0 1px #000a)}.dub .pp{position:absolute;width:${cop}px;margin-left:${-cop / 2}px;text-align:center;z-index:2;transition:transform .45s,filter .45s;transform-origin:50% 30%}.dub .pp.su{transform:scale(1.28);z-index:4}.dub .pp.via{filter:grayscale(1) brightness(.5)}.dub .pp .fa{border:3px solid #0a1c1d;border-radius:14px;overflow:hidden;background:#0a1c1d;transition:border-color .3s}.dub .pp.su .fa{border-color:var(--yel)}.dub .pp svg{display:block;width:100%}.dub .pp b{position:relative;display:inline-block;margin-top:-6px;font:800 15px/1 Display,sans-serif;background:#0a1c1d;padding:3px 7px;border-radius:7px}.dub .vi{display:block;height:13px;line-height:13px;font-size:12px;white-space:nowrap;color:#ff6a4c;text-shadow:0 1px 1px #000,0 0 2px #000}.dub .bi{position:absolute;left:0;top:0;width:60px;z-index:3;will-change:transform}.dub .bi.pic{width:36px}.dub .bi .cu{position:relative;z-index:2;transform-origin:50% 90%}.dub .bi .da{position:absolute;left:50%;bottom:2px;transform:translateX(-50%);display:grid;gap:3px;opacity:0;z-index:1;filter:drop-shadow(0 2px 1px #0007)}.dub .fu{position:absolute;z-index:6;max-width:168px;background:#f8f1df;color:#1d2622;font-weight:700;font-size:16px;line-height:1.2;border-radius:13px;padding:7px 11px;box-shadow:0 3px 0 #0005;opacity:0;transform:scale(.7);transition:opacity .18s,transform .18s;pointer-events:none}.dub .fu.on{opacity:1;transform:none}.dub .fu i{display:flex;gap:5px;font-style:normal;margin-top:4px;align-items:center}.dub .pi{position:absolute;left:50%;top:${uno ? 70 : 65}%;transform:translate(-50%,-50%);z-index:1;text-align:center;line-height:1.2;font-size:15px;text-shadow:0 1px 2px #000;width:60%;transition:opacity .3s}.dub .io{position:absolute;right:23%;bottom:18px;z-index:3;text-align:left;font-weight:700;font-size:15px;line-height:1.1}</style><div class="piano"></div><div class="pi"></div>${P.map((_, k) => `<div class="pp" style="left:${this.pos[k + 1][0]}%;top:${this.pos[k + 1][1]}%"><div class="fa"></div><b>${esc(P[k])}</b><span class="vi"></span></div>`).join('')}<div class="io">Tu<span class="vi"></span></div>${Array.from({ length: uno ? 1 : n + 1 }, (_, i) => `<div class="bi ${uno ? '' : 'pic'}"><div class="da"></div><div class="cu">${BIC}</div></div>`).join('')}${[0, ...P].map(() => '<div class="fu"></div>').join('')}`;
    this.pp = [null, ...el.querySelectorAll('.pp')]; this.fa = [null, ...el.querySelectorAll('.pp .fa')]; this.bi = [...el.querySelectorAll('.bi')]; this.fu = [...el.querySelectorAll('.fu')]; this.pi = el.querySelector('.pi'); this.dove = 0;
    this.F = [null, ...P.map(() => ({ u: UM.neutro, g: null, bl: Math.random() * 3 }))]; this.K = []; el.querySelectorAll('.pp').forEach((e, k) => { e.querySelector('.vi').dataset.i = k + 1; }); this.mie = el.querySelector('.io .vi');
  }
  get w() { return this.el.clientWidth || 365; } get h() { return this.el.clientHeight || 420; }
  // punto davanti a ognuno
  davanti(i) { const [x, y] = this.pos[i], w = this.w, h = this.h; if (!i) return [w * .5, h - 48]; return x === 50 ? [w / 2, this.uno ? 186 : h * .43] : [w * (x + (50 - x) * (this.uno && y < 40 ? .72 : .5)) / 100, h * y / 100 + (this.uno ? y < 5 ? 168 : 112 : y < 5 ? 128 : 84)]; }
  metti() { this.bi.forEach((b, k) => this.sposta(this.uno ? this.dove : k, 0, b)); }
  sposta(i, ms, b = this.bi[0]) { const [x, y] = this.davanti(i), lar = b.offsetWidth || 50, a = b._t, n = `translate(${x - lar / 2}px,${y - lar * .55}px)`; if (this.uno) this.dove = i; b.style.transform = n; b._t = n; if (ms && a && a !== n) b.animate([{ transform: a }, { transform: n }], { duration: ms, easing: 'cubic-bezier(.45,0,.25,1)' }); }
  bic(i) { return this.uno ? this.bi[0] : this.bi[i]; }
  scuoti(i, ms) { const c = this.bic(i).querySelector('.cu'), k = []; for (let j = 0; j <= 12; j++) { const e = j && j < 12; k.push({ transform: e ? `translate(${(j % 2 ? 1 : -1) * 9}px,${-16 - j % 3 * 5}px) rotate(${(j % 2 ? 1 : -1) * 15}deg)` : 'none', offset: Math.min(1, j / 12) }); } this.copri(i, 0); c.animate(k, { duration: ms, easing: 'ease-in-out' }); }
  // chi ha il bicchiere lo inclina verso di sé e sbircia
  sbircia(i, ms) { const c = this.bic(i).querySelector('.cu'), s = this.pos[i][0] < 50 ? 1 : -1; c.animate([{ transform: 'none' }, { transform: `translateY(-7px) rotate(${s * 24}deg)`, offset: .25 }, { transform: `translateY(-7px) rotate(${s * 24}deg)`, offset: .75 }, { transform: 'none' }], { duration: ms }); }
  alza(i, D, ms = 420, spenti = () => false) { const b = this.bic(i), c = b.querySelector('.cu'), d = b.querySelector('.da'), w = this.uno ? 40 : 21, n = D.length < 3 ? D.length : 3; d.style.gridTemplateColumns = `repeat(${n || 1},auto)`; d.innerHTML = D.map(x => dado(x, w, spenti(x) ? 'opacity:.38' : '')).join(''); d.style.opacity = 1; const giu = !i, t = giu ? 'translate(-52px,-6px) rotate(-58deg)' : `translateY(${this.uno ? -46 : -30}px) rotate(${this.pos[i][0] < 50 ? -24 : 24}deg)`; c.style.transform = t; c.style.opacity = giu || this.uno ? 1 : .45; if (ms) c.animate([{ transform: 'none' }, { transform: t }], { duration: ms, easing: 'cubic-bezier(.2,.9,.3,1)' }); }
  copri(i, ms = 260) { const b = this.bic(i), c = b.querySelector('.cu'), a = c.style.transform; c.style.transform = 'none'; c.style.opacity = 1; b.querySelector('.da').style.opacity = 0; if (ms && a && a !== 'none') c.animate([{ transform: a }, { transform: 'none' }], { duration: ms }); }
  umore(i, u) { if (this.F[i]) this.F[i].u = typeof u === 'string' ? UM[u] : u; }
  // tutti guardano qualcuno; null = davanti a sé
  guarda(i, chi) { if (this.F[i]) this.F[i].g = chi; } tutti(chi, tranne = -1) { this.F.forEach((f, i) => { if (f && i !== tranne) f.g = chi; }); }
  fuoco(...L) { this.pp.forEach((e, i) => e?.classList.toggle('su', L.includes(i))); }
  // il fumetto non copre mai la faccia di un altro né il piatto
  dice(i, t) { const f = this.fu[i], [x, y] = this.pos[i]; f.innerHTML = t; const w = this.w, h = this.h; f.style.cssText = !i ? `left:5%;bottom:${this.uno ? 64 : 54}px` : x === 50 ? `left:${w / 2 + 46}px;top:-6px` : x < 50 ? `left:${w * x / 100 + 42}px;top:${h * y / 100 + (y < 5 ? 66 : 4)}px` : `right:${w * (1 - x / 100) + 42}px;top:${h * y / 100 + (y < 5 ? 66 : 4)}px`; f.classList.add('on'); }
  zitto(i) { if (i === undefined) this.fu.forEach(f => f.classList.remove('on')); else this.fu[i].classList.remove('on'); }
  vite(V, fmt) { V.forEach((v, i) => { const e = i ? this.pp[i].querySelector('.vi') : this.mie; const h = fmt(v); if (e.innerHTML !== h) e.innerHTML = h; if (i) this.pp[i].classList.toggle('via', !v); }); }
  colpo(i) { const e = i ? this.pp[i] : this.mie; e.animate([{ translate: '0 0' }, { translate: '-7px 0' }, { translate: '6px 0' }, { translate: '-4px 0' }, { translate: '0 0' }], { duration: 380 }); }
  // ogni fotogramma: battito di ciglia e sguardi
  vivi(now) {
    this.F.forEach((f, i) => { if (!f) return; const u = f.u; f.nb ??= now + f.bl; if (now > f.nb + .13) f.nb = now + (u.sb ? .16 + Math.random() * .2 : 2 + Math.random() * 4); const ch = now > f.nb ? 1 : 0; let gx = u.gx || 0, gy = u.gy || 0; if (u.gx === undefined && u.gy === undefined && f.g !== null && f.g !== i) { const [a, b] = this.pos[i], [c, d] = this.pos[f.g] || [50, 70], l = Math.hypot(c - a, d - b) || 1; gx = (c - a) / l; gy = (d - b) / l; } else if (u.via) gx = this.pos[i][0] < 50 ? -1 : 1;
      const es = { gx: Math.round(gx * 3) / 3, gy: Math.round(gy * 3) / 3, ch, so: u.so, bo: u.bo }, k = JSON.stringify(es); if (this.K[i] !== k) { this.K[i] = k; this.fa[i].innerHTML = cartone({ ...VISI[this.P[i - 1]], es }); } });
  }
}
