// Figure illustrate: una sagoma con luce, ombra e spessore, sopra uno sfondo dipinto. Usate da mazzi e tavoli.
import { TR, DI } from './tracciati.js';
let n = 0;
const mis = (c, k) => { const v = parseInt(c.slice(1), 16), f = x => Math.max(0, Math.min(255, Math.round(k > 0 ? x + (255 - x) * k : x * (1 + k)))); return `rgb(${f(v >> 16)},${f(v >> 8 & 255)},${f(v & 255)})`; };
export { mis };
export const c_e = id => !!TR[DI[id] || id];
// figura dentro un SVG più grande: x,y centro, l lato, c colore base
export function pezzo(id, x, y, l, c = '#d9c08a', o = {}) {
  const d = TR[DI[id] || id]; if (!d) return ''; const k = 'fg' + n++, s = l / 512;
  return `<defs><linearGradient id="${k}" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${mis(c, .55)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${mis(c, -.45)}"/></linearGradient></defs><g transform="translate(${x - l / 2} ${y - l / 2}) scale(${s})${o.gira ? ` rotate(${o.gira} 256 256)` : ''}${o.specchia ? ' translate(512 0) scale(-1 1)' : ''}"><path d="${d}" fill="#0b0f12" opacity=".55" transform="translate(${o.piatta ? 6 : 16} ${o.piatta ? 10 : 22})"/><path d="${d}" fill="${mis(c, -.62)}" stroke="${mis(c, -.72)}" stroke-width="${o.bordo ?? 16}" stroke-linejoin="round"/><path d="${d}" fill="url(#${k})"/></g>`;
}
// figura da sola
export const fig = (id, l = 40, c, o) => `<svg viewBox="-20 -20 560 560" width="${l}" height="${l}" aria-hidden="true" style="flex:none;display:inline-block;vertical-align:middle">${pezzo(id, 256, 256, 512, c, o)}</svg>`;
// simbolo piatto, a un colore, per icone piccole accanto a un numero
export const segno = (id, l = 18, c = 'currentColor') => `<svg viewBox="0 0 512 512" width="${l}" height="${l}" aria-hidden="true" style="flex:none;display:inline-block;vertical-align:-3px"><path fill="${c}" d="${TR[DI[id] || id] || ''}"/></svg>`;
// sfondi dipinti, 200×150. t: tipo di luogo, a/b: colori del cielo
const onda = (y, h, c, f, w = 200) => { let d = `M0 ${y}`; for (let x = 0; x < w + 20; x += 20) d += `L${x} ${(y + Math.sin(x * .031 * f + f) * h + Math.sin(x * .083 * f) * h * .4).toFixed(1)}`; return `<path d="${d}V150H0z" fill="${c}"/>`; };
const albero = (x, y, h, c) => `<path d="M${x} ${y - h}l${h * .3} ${h * .45}h-${h * .12}l${h * .22} ${h * .5}h-${h * .8}l${h * .22} -${h * .5}h-${h * .12}z" fill="${c}"/>`;
export function sfondo(t, a = '#31475a', b = '#c98f5a', w = 200) {
  const k = 'sf' + n++, sc = mis(a, -.35), sc2 = mis(a, -.6), R = [...Array(9)].map((_, i) => i * w / 8);
  const T = {
    colli: () => `<circle cx="${w * .72}" cy="42" r="20" fill="${mis(b, .5)}" opacity=".8"/>${onda(82, 12, mis(a, -.12), 1, w)}${onda(102, 9, sc, 1.7, w)}${onda(124, 5, sc2, 2.3, w)}`,
    bosco: () => `<circle cx="${w * .3}" cy="38" r="15" fill="${mis(b, .6)}" opacity=".7"/>${R.map((x, i) => albero(x, 112, 62 + i * 37 % 26, mis(a, -.15))).join('')}${R.map((x, i) => albero(x + 14, 132, 58 + i * 53 % 30, sc)).join('')}${onda(126, 4, sc2, 2, w)}`,
    sala: () => `<path d="M0 0h${w}v112H0z" fill="${mis(a, -.2)}"/>${[.14, .5, .86].map(x => `<path d="M${w * x - 17} 96V44a17 19 0 0 1 34 0v52z" fill="${b}" opacity=".55"/><path d="M${w * x} 26v70M${w * x - 17} 62h34" stroke="${sc2}" stroke-width="3"/>`).join('')}${[.32, .68].map(x => `<path d="M${w * x - 8} 0h16v112h-16z" fill="${sc}"/><path d="M${w * x - 12} 104h24v8h-24z" fill="${sc2}"/>`).join('')}<path d="M0 110h${w}v40H0z" fill="${sc2}"/><path d="M0 122h${w}M0 136h${w}" stroke="${mis(a, -.4)}" stroke-width="1.500"/>`,
    grotta: () => `<path d="M0 0h${w}v150H0z" fill="${sc2}"/><ellipse cx="${w / 2}" cy="78" rx="${w * .42}" ry="60" fill="${mis(a, -.2)}"/><ellipse cx="${w / 2}" cy="74" rx="${w * .26}" ry="38" fill="${b}" opacity=".35"/>${R.map((x, i) => `<path d="M${x - 11} 0l11 ${22 + i * 29 % 30}l11 -${22 + i * 29 % 30}z" fill="${mis(a, -.75)}"/>`).join('')}${onda(122, 5, mis(a, -.72), 2, w)}`,
    raggi: () => `${[...Array(12)].map((_, i) => { const q = i * Math.PI / 6; return `<path d="M${w / 2} 75L${w / 2 + Math.cos(q) * 190} ${75 + Math.sin(q) * 190}L${w / 2 + Math.cos(q + .22) * 190} ${75 + Math.sin(q + .22) * 190}z" fill="${mis(b, .3)}" opacity=".22"/>`; }).join('')}<circle cx="${w / 2}" cy="75" r="46" fill="${b}" opacity=".35"/>`,
    acqua: () => `<circle cx="${w * .7}" cy="46" r="17" fill="${mis(b, .6)}"/>${onda(86, 3, mis(a, -.1), 2, w)}${onda(102, 4, sc, 2.6, w)}${onda(122, 4, sc2, 3.1, w)}<path d="M${w * .6} 92h${w * .2}M${w * .64} 98h${w * .13}" stroke="${mis(b, .6)}" stroke-width="2" opacity=".6"/>`,
    citta: () => `<circle cx="${w * .2}" cy="40" r="14" fill="${mis(b, .6)}" opacity=".8"/>${R.map((x, i) => `<path d="M${x - 14} 150V${62 + i * 41 % 34}h26V150z" fill="${mis(a, -.2)}"/><path d="M${x - 8} ${74 + i * 41 % 34}h4v6h-4zM${x + 2} ${74 + i * 41 % 34}h4v6h-4z" fill="${mis(b, .4)}" opacity=".8"/>`).join('')}<path d="M0 124h${w}v26H0z" fill="${sc2}"/>`,
    stanza: () => `<path d="M0 0h${w}v114H0z" fill="${mis(a, -.1)}"/><path d="M0 74h${w}v40H0z" fill="${sc}"/><path d="M0 74h${w}" stroke="${mis(b, -.2)}" stroke-width="3"/><path d="M${w * .62} 14h46v44h-46z" fill="${b}" opacity=".7"/><path d="M${w * .62 + 23} 14v44M${w * .62} 36h46" stroke="${sc2}" stroke-width="3"/><path d="M0 114h${w}v36H0z" fill="${sc2}"/>`,
  };
  return `<defs><linearGradient id="${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M0 0h${w}v150H0z" fill="url(#${k})"/>${(T[t] || T.colli)()}`;
}
