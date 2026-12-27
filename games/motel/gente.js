// Le persone: figure di js/attori.js, con la luce del motel addosso.
import { attore } from '../../js/attori.js';
export const ASPETTO = {
  amedeo: { eta: 56, h: '#6a5a4c', t: 'riga', a: 'giacca', c: '#777f80', c2: '#e2ddd0', cr: '#5a3a44', g: '#3a3632', p: '#e6bd9c', oc: '#6a7a80', baffi: 1 },
  irma: { f: 1, eta: 74, h: '#cfcac4', t: 'raccolti', a: 'cappotto', c: '#5a4038', c2: '#a89a88', g: '#3a302c', p: '#ecc6a8', oc: '#4a5a50', occ: 1 },
  mei: { eta: 52, h: '#5a4a40', t: 'rasati', a: 'camicia', c: '#8a4a34', g: '#2f3b4c', p: '#d29a74', barba: 1, sp: 1.14 },
  nadia: { f: 1, eta: 38, h: '#2c1c18', t: 'coda', a: 'cappotto', c: '#33544f', c2: '#e6efe9', g: '#e6efe9', p: '#dcae8c', oc: '#4a3626' },
  dario: { eta: 18, h: '#241a1c', t: 'spettinati', a: 'maglietta', c: '#7a3358', c2: '#d8d2c0', g: '#35455e', p: '#f0c8a8', sp: .9 },
  ugo: { eta: 61, h: '#8a8278', t: 'stempiati', a: 'giacca', c: '#4c4a5e', c2: '#e4dccb', cr: '#5f7a4a', g: '#38364a', p: '#e8bfa0', occ: '#8a7040' },
  agnese: { f: 1, eta: 29, h: '#8a4a24', t: 'treccia', a: 'camicia', c: '#d08a1e', g: '#3c4a3c', p: '#f0c4a0', oc: '#4f6a48' },
  madre: { f: 1, eta: 34, h: '#4a3022', t: 'mossi', a: 'cappotto', c: '#4a5a78', c2: '#c8b8a8', g: '#2c3040', p: '#ecc0a0' },
  ragazza: { f: 1, eta: 21, h: '#3a2a22', t: 'spettinati', a: 'maglietta', c: '#4a8a7a', g: '#3a4a6a', p: '#ecc4a4' },
};
ASPETTO.ragazza.t = 'mossi';
const F = new Map(); const fig = (id, e) => { const k = id + e; if (!F.has(k)) F.set(k, attore(ASPETTO[id], e)); return F.get(k); };
let n = 0; const suoi = s => { const u = 'mp' + (n = (n + 1) % 1e5) + '_'; return s.replace(/id="([^"]+)"/g, `id="${u}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${u}$1)`); };
// figura intera nella scena: x è il centro, y la cima dello svg, h l'altezza
export const figura = (id, e, x, y, h, luce = '') => { const w = h * 400 / 760, extra = id === 'irma' && luce === 'scialle' ? '<g transform="translate(200 258)"><path d="M-98 26Q-70-22 0-16Q70-22 98 26L92 118Q40 96 0 132Q-40 96-92 118z" fill="#8d9391"/><path d="M-92 118Q-40 96 0 132Q40 96 92 118L90 132Q40 112 0 148Q-40 112-90 132z" fill="#a5512f"/><path d="M-80 40Q0 90 80 40M-86 70Q0 118 86 70" fill="none" stroke="#6d7371" stroke-width="3"/></g>' : ''; return `<g class="mt-p" data-p="${id}">${suoi(fig(id, e)).replace('<svg class="att"', `<svg class="att" x="${x - w / 2}" y="${y}" width="${w}" height="${h}"`).replace(/<\/svg>$/, extra + '</svg>')}</g>`; };
export const viso = (id, e = 'calmo') => suoi(fig(id, e)).replace('viewBox="0 0 400 760"', 'viewBox="110 44 180 199"').replace('<svg class="att"', '<svg class="mt-v"');
