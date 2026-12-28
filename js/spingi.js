// Giochi di «Destra o sinistra»: una carta che si spinge col dito. Il gioco dà carta(html, sinistra, destra) e risponde con a_sx() e a_dx().
import { Tavolo, bt, esc, barra, clamp } from './tavolo.js';
import { illustra, trova } from './illustra.js';
export { bt, esc, barra, clamp, illustra };
export class Spingi extends Tavolo {
  constructor(api) {
    super(api); const el = this.el; let d = null; const ed = () => el.querySelector('.sp-c'), lato = v => { for (const [q, k] of [['.sp-sx', v < 0], ['.sp-dx', v > 0]]) { const b = el.querySelector(q); if (b) { b.classList.toggle('on', k); b.style.opacity = v && !k ? .45 : 1; } } };
    el.addEventListener('pointerdown', e => { const c = e.target.closest('.sp-c'); if (!c || this.over || e.target.closest('button') || d) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, v: 0 }; try { c.setPointerCapture(e.pointerId); } catch { } c.style.transition = 'none'; });
    el.addEventListener('pointermove', e => { if (d?.id !== e.pointerId) return; d.v = e.clientX - d.x; const c = ed(); if (!c) return; c.style.transform = `translate(${d.v}px,${Math.abs(d.v) * .06}px) rotate(${d.v * .045}deg)`; const k = Math.abs(d.v) > 64 ? Math.sign(d.v) : 0; if (k !== d.k) { d.k = k; lato(k); if (k) api.buzz(8); } });
    const via = e => { if (d?.id !== e.pointerId) return; const k = e.type === 'pointerup' ? d.k : 0, c = ed(); d = null; if (!c) return; c.style.transition = 'transform .18s ease-out, opacity .18s'; if (!k) { c.style.transform = ''; lato(0); return; } this.lancia(k); }; el.addEventListener('pointerup', via); el.addEventListener('pointercancel', via);
    el.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') this.lancia(-1); if (e.key === 'ArrowRight') this.lancia(1); });
  }
  lancia(k) { const c = this.el.querySelector('.sp-c'); if (!c || this.inVolo || this.over) return; this.inVolo = 1; c.style.transition = 'transform .2s ease-in, opacity .2s'; c.style.transform = `translate(${k * 480}px,30px) rotate(${k * 22}deg)`; c.style.opacity = 0; this.suono('carta'); setTimeout(() => { this.inVolo = 0; if (!this.over) this.fai(k > 0 ? 'dx' : 'sx'); }, 190); }
  // carta alta sempre uguale, le due scelte sempre nello stesso punto
  carta(h, sx, dx, o = {}) { return `<div class="sp-z"><article class="sp-c" ${o.s ? `style="${o.s}"` : ''} tabindex="0">${h}</article></div><div class="g2 sp-due"><button class="tb sp-sx" data-a="lsx">${sx}</button><button class="tb sp-dx" data-a="ldx">${dx}</button></div>`; }
  // ogni carta senza una figura ne riceve una che viene dal suo testo; ris = figura di riserva del gioco
  abbellisci() { const c = this.el.querySelector('.sp-c'); if (!c || c.querySelector('svg,img,.ill') || c.querySelector('button') && (innerHeight - (self.BASSO || 0)) < 700 || c.textContent.length > 460) return; const p = [...c.querySelectorAll('p')].filter(p => !p.classList.contains('dim')).map(p => p.textContent).join(' '), due = this.el.querySelector('.sp-due')?.textContent || ''; c.insertAdjacentHTML('afterbegin', illustra(trova(p) ? p : due && trova(due) ? due : c.textContent, { ris: this.ris })); }
  a_lsx() { this.lancia(-1); } a_ldx() { this.lancia(1); }
  fai(a, v = '', b) { if (a === 'lsx' || a === 'ldx') return this.lancia(a === 'ldx' ? 1 : -1); super.fai(a, v, b); }
}
