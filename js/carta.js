// Carte illustrate, nemici e pannello di lettura, uguali in tutti i mazzi da costruire.
import { pezzo, sfondo, segno, fig, mis } from './figure.js';
import { esc } from './tavolo.js';
export { pezzo, sfondo, segno, fig, mis };
const cache = new Map(), memo = (k, f) => { let v = cache.get(k); if (v === undefined) { v = f(); if (cache.size > 500) cache.clear(); cache.set(k, v); } return v; };
// illustrazione: figura su un luogo. o: luogo, a, b (cielo), c (colore della figura), l (grandezza), w×h
export const quadro = (f, o = {}) => memo('q' + f + JSON.stringify(o), () => { const w = o.w || 200, h = o.h || 150; return `<svg viewBox="0 ${(150 - h) / 2} ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sfondo(o.luogo || 'colli', o.a, o.b, w)}${f ? pezzo(f, w / 2, 75, o.l || 118, o.c || '#e0c48a') : ''}</svg>`; });
// effetto: [figura, numero o testo breve, colore]
export const eff = (L, l = 17) => L.map(([f, n, c]) => `<span style="color:${c ? mis(c, -.35) : 'inherit'}">${segno(f, l)}${n === '' || n == null ? '' : `<i>${n}</i>`}</span>`).join('');
// una carta. o: a, v (azione), nome, f, ar (illustrazione), t (colore del tipo), costo, ef, k/da/va (movimento), on, off, pie, scritta, segnale
export function carta(o) {
  const T = o.a ? 'button' : 'div'; return `<${T} class="ct ${o.on ? 'on' : ''} ${o.c || ''}" ${o.a ? `data-a="${o.a}" data-v="${o.v}"` : ''}${o.no ? ' data-no' : ''}${o.k ? ` data-k="${o.k}"` : ''}${o.da !== undefined ? ` data-da="${o.da}"` : ''}${o.va !== undefined ? ` data-va="${o.va}"` : ''} ${o.off ? 'aria-disabled="true"' : ''} style="--t:${o.t || '#6b7a80'};${o.s || ''}">${o.costo === undefined ? '' : `<span class="cg"${o.gem ? ` style="background:${o.gem}"` : ''}>${o.costo}</span>`}${o.segnale ? `<span class="sg">${o.segnale}</span>` : ''}<span class="ar">${o.arte || quadro(o.f, o.ar)}</span><b class="nm">${esc(o.nome)}</b><span class="ef">${o.ef ? eff(o.ef, o.gr ? 24 : 17) : ''}</span>${o.scritta ? `<span class="sc">${o.scritta}</span>` : ''}${o.pie ? `<span class="pi">${o.pie}</span>` : ''}</${T}>`;
}
// zona fissa in cui si legge quello che si è toccato
export const pannello = (h, o = {}) => `<div class="legg" id="legg" style="${o.h ? `height:${o.h}px` : ''}">${h}</div>`;
export const letta = (f, titolo, testo, ar = {}, voci = []) => `<span class="lar">${quadro(f, ar)}</span><span class="lte"><b>${titolo}</b><span>${testo}</span>${voci.length ? `<small>${voci.join(' ')}</small>` : ''}</span>`;
export const vita = (v, m, bl = 0, c = '#d8402c') => `<span class="vit"><i style="width:${Math.max(0, Math.min(100, v / m * 100))}%;background:${bl ? '#3f8fc0' : c}"></i><b>${Math.max(0, v)}/${m}</b>${bl ? `<em>${segno('d_s', 26, '#5fb4e8')}<b>${bl}</b></em>` : ''}</span>`;
export const stato = L => `<span class="sta">${L.filter(x => x[1]).map(([f, n, c]) => `<span style="color:${c}">${segno(f, 17)}${n}</span>`).join('')}</span>`;
// movimenti brevi: chi colpisce si sporge, chi è colpito trema
export function sporge(e, dx = -26, dy = 0) { e?.animate([{ transform: 'none' }, { transform: `translate(${-dx * .3}px,${-dy * .3}px)`, offset: .3 }, { transform: `translate(${dx}px,${dy}px) scale(1.08)`, offset: .55 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' }); }
export function trema(e) { e?.animate([0, -7, 7, -5, 4, 0].map(x => ({ transform: `translateX(${x}px)`, filter: x ? 'brightness(1.7)' : 'none' })), { duration: 380 }); }
