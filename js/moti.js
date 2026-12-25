// Movimento visibile fra un disegno della pagina e il successivo. Gli elementi con data-k si riconoscono:
// se cambiano posto ci scivolano, se compaiono partono da data-da (numero di chi siede al tavolo, o selettore), se spariscono vanno verso data-va.
import { store } from './store.js';
export const passoLento = () => ({ calmo: 1.6, normale: 1.1, svelto: .6 })[store.get('ritmo', 'calmo')] || 1.6;
const calmo = matchMedia('(prefers-reduced-motion:reduce)');
const dove = (el, q) => { if (q === '' || q == null) return null; const e = /^\d+$/.test(q) ? el.querySelector(+q ? `[data-sd="${q}"] .fa` : '.fondo') : el.querySelector(q); return e?.getBoundingClientRect(); };
export function prima(el) { const m = new Map(); if (!calmo.matches) for (const e of el.querySelectorAll('[data-k]')) { const r = e.getBoundingClientRect(); if (r.width) m.set(e.dataset.k, [r, e, dove(el, e.dataset.va), !!e.closest('.fondo')]); } return m; }
// o: chi = chi ha appena mosso, verso = dove finiscono le carte che lasciano il tavolo
export function dopo(el, m, o = {}) {
  if (calmo.matches || !m.size && o.chi == null) return 0; const T = 330 + 120 * passoLento(), visti = new Set(); let n = 0;
  for (const e of el.querySelectorAll('[data-k]')) {
    const k = e.dataset.k, r = e.getBoundingClientRect(), v = m.get(k); visti.add(k); if (!r.width) continue; let a = v?.[0];
    if (!a) { if (!m.size) continue; a = dove(el, e.dataset.da ?? (e.closest('.fondo') ? '' : o.chi)); if (!a && e.closest('.fondo')) a = { left: r.left, top: r.top - 90, width: r.width }; if (!a) continue; }
    const z = Math.min(1.6, Math.max(.35, a.width / r.width)), dx = a.left + a.width / 2 - r.left - r.width / 2, dy = a.top + (a.height || r.height) / 2 - r.top - r.height / 2; if (Math.abs(dx) + Math.abs(dy) < 5) continue;
    e.style.position ||= 'relative'; e.animate([{ transform: `translate(${dx}px,${dy}px) scale(${z})`, zIndex: 9, ...(v ? {} : { opacity: .2 }) }, { opacity: 1, offset: .3 }, { transform: 'none', zIndex: 9 }], { duration: v ? Math.min(T, 260 + Math.hypot(dx, dy)) : T, easing: 'cubic-bezier(.3,.1,.2,1)' }); n++;
  }
  for (const [k, [r, e, va, mano]] of m) { if (visti.has(k) || mano) continue; const b = va || dove(el, o.verso); if (!b) continue; const g = e.cloneNode(true); g.removeAttribute('data-k'); g.removeAttribute('data-a'); g.style.cssText += `;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;margin:0;z-index:20;pointer-events:none`; el.append(g); g.animate([{ transform: 'none' }, { transform: `translate(${b.left + b.width / 2 - r.left - r.width / 2}px,${b.top + b.height / 2 - r.top - r.height / 2}px) scale(.4)`, opacity: .3 }], { duration: T, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' }).onfinish = () => g.remove(); n++; }
  return n;
}
// una cosa che vola da un punto all'altro: da e a sono rettangoli (o elementi), html quello che si vede. Con torna va a metà strada e torna indietro.
export function vola(el, da, a, html, o = {}) {
  const R = x => x?.getBoundingClientRect ? x.getBoundingClientRect() : x, p = R(da), q = R(a); if (calmo.matches || !p?.width || !q?.width) return; const w = o.w || 40, g = document.createElement('div'), T = (o.t || 460) + 130 * passoLento(); g.innerHTML = html; g.style.cssText = `position:fixed;z-index:30;pointer-events:none;width:${w}px;left:${p.left + p.width / 2 - w / 2}px;top:${p.top + p.height / 2 - w * .7}px;filter:drop-shadow(0 5px 5px #0008)`; el.append(g); const dx = q.left + q.width / 2 - p.left - p.width / 2, dy = q.top + q.height / 2 - p.top - p.height / 2, z = 'none';
  const F = o.torna ? [{ transform: z }, { transform: `translate(${dx * .6}px,${dy * .6}px)`, offset: .45 }, { transform: `translate(${dx * .6}px,${dy * .6}px)`, offset: .6 }, { transform: z }] : [{ transform: z }, { transform: `translate(${dx * .5}px,${dy * .5 - 14}px) scale(1.12) rotate(${dx > 0 ? 5 : -5}deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px)` }]; const n = g.animate(F, { duration: o.torna ? T * 1.7 : T, delay: o.ritardo || 0, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'both' }); n.onfinish = () => { g.remove(); o.poi?.(); }; n.oncancel = () => g.remove(); return n;
}
