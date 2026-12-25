// Rioni: disegni delle caselle e degli scorci. Otto stili di edificio, dal più povero al più ricco; ogni piano costruito si vede.
import { pezzo, sfondo, mis } from '../../js/figure.js';
import { COL } from './motore.js';
// muro, tetto, porta, tipo di tetto
const ST = [['#b98a63', '#7a4a33', 'falda'], ['#cfe0e2', '#3f7f9a', 'tenda'], ['#c98a9a', '#7a3550', 'sega'], ['#e8c79a', '#a8552c', 'falda'], ['#e0b0a4', '#8e2f28', 'cornice'], ['#efe0b0', '#9a7a22', 'cupola'], ['#dfe8d4', '#3d7d57', 'villa'], ['#dcdff2', '#4a58a8', 'torre']];
const fin = (x, y, w, h, on) => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${on ? '#ffe39a' : '#3d5563'}"/><path d="M${x - .6} ${y + h}h${w + 1.2}" stroke="#0004" stroke-width="1"/>`;
// un edificio largo l, base in (x,y), con 1 + piani livelli alti h
export function edificio(z, j, piani, x, y, l = 34, h = 9) {
  const [m0, t0, tipo] = ST[z], m = mis(m0, [0, .18, -.12][j % 3]), t = mis(t0, [0, .15, -.15][j % 3]), n = piani + 1, H = n * h + 3, top = y - H, a = x - l / 2, seme = z * 7 + j * 3;
  let g = `<path d="M${a} ${y}V${top}h${l}V${y}z" fill="${m}"/><path d="M${a + l * .72} ${y}V${top}h${l * .28}V${y}z" fill="#0002"/>`;
  for (let k = 0; k < n; k++) { const fy = y - (k + 1) * h - .5; for (let q = 0; q < 4; q++) { const fx = a + l * (.09 + q * .23); if (!k && q === 1) continue; g += fin(fx, fy + h * .1, l * .13, h * .56, (seme + k * 5 + q * 3) % 4 < 2); } if (k) g += `<path d="M${a} ${fy + h + .2}h${l}" stroke="#0003" stroke-width=".8"/>`; }
  g += `<path d="M${a + l * .3} ${y}v-${h * .78}h${l * .16}v${h * .78}z" fill="${mis(t, -.4)}"/>`;
  g += { falda: `<path d="M${a - 2} ${top}L${x} ${top - l * .3}L${a + l + 2} ${top}z" fill="${t}"/><path d="M${x} ${top - l * .3}L${a + l + 2} ${top}h-${l * .3}z" fill="#0003"/><path d="M${a + l * .68} ${top - l * .24}h4v7h-4z" fill="${mis(t, -.3)}"/>`,
    tenda: `<path d="M${a - 1} ${top - 3}h${l + 2}v4h-${l + 2}z" fill="${t}"/>${[0, 1, 2, 3, 4, 5].map(q => `<path d="M${a - 2 + q * (l + 4) / 6} ${y - h * 1.05}h${(l + 4) / 6}v3a${(l + 4) / 12} 2.500 0 0 1-${(l + 4) / 6} 0z" fill="${q % 2 ? '#f6ecd6' : '#d8503c'}"/>`).join('')}`,
    sega: `${[0, 1, 2].map(q => `<path d="M${a + q * l / 3} ${top}v-7l${l / 3} 7z" fill="${t}"/>`).join('')}<path d="M${a + l * .8} ${top}v-14h4.500v14z" fill="${mis(t, -.3)}"/><circle cx="${a + l * .9}" cy="${top - 18}" r="3" fill="#fff6"/><circle cx="${a + l * 1.02}" cy="${top - 22}" r="4" fill="#fff4"/>`,
    cornice: `<path d="M${a - 3} ${top}h${l + 6}l-3-4h-${l}z" fill="${t}"/><path d="M${x - 8} ${top - 4}a8 7 0 0 1 16 0z" fill="${mis(t, .15)}"/>${[.04, .5, .93].map(q => `<path d="M${a + l * q} ${top}h2v${H}h-2z" fill="#fff5"/>`).join('')}`,
    cupola: `<path d="M${a - 2} ${top}h${l + 4}v-3h-${l + 4}z" fill="${t}"/><path d="M${x - 9} ${top - 3}a9 10 0 0 1 18 0z" fill="${mis(t, .2)}"/><path d="M${x - .8} ${top - 19}h1.600v7h-1.600z" fill="${t}"/><circle cx="${x}" cy="${top - 7}" r="2.600" fill="#f6ecd6"/>`,
    villa: `<path d="M${a - 3} ${top}l5-8h${l - 4}l5 8z" fill="${t}"/><path d="M${x - 5} ${top - 1}v-7l5-5 5 5v7z" fill="${m}"/><path d="M${x - 7} ${top - 7}l7-7 7 7z" fill="${mis(t, -.2)}"/>${fin(x - 2, top - 7, 4, 4, 1)}`,
    torre: `<path d="M${a - 2} ${top}h${l + 4}v-3h-${l + 4}z" fill="${t}"/><path d="M${x - 5} ${top - 3}v-11h10v11z" fill="${m}"/><path d="M${x - 7} ${top - 14}l7-9 7 9z" fill="${t}"/>${fin(x - 1.8, top - 11, 3.6, 5, 1)}` }[tipo];
  if (piani === 4) g += `<path d="M${a + 3} ${top - 2}v-17" stroke="#f6ecd6" stroke-width="1.400"/><path d="M${a + 3} ${top - 19}l10 3-10 4z" fill="#ffc233"/>`;
  return g;
}
const verde = (x, y, r) => `<path d="M${x - 1} ${y}v-${r}h2v${r}z" fill="#5a4030"/><circle cx="${x}" cy="${y - r * 1.5}" r="${r * .8}" fill="#3f7f52"/><circle cx="${x - r * .3}" cy="${y - r * 1.7}" r="${r * .4}" fill="#5fa06a"/>`;
const tram = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 1h44" stroke="#c7ccc8" stroke-width="1.500"/><path d="M-19-17h38a3 3 0 0 1 3 3V-2h-44v-12a3 3 0 0 1 3-3z" fill="#d8503c"/><path d="M-22-7h44v2.500h-44z" fill="#f6ecd6"/>${[-18, -9, 0, 9].map(q => `<path d="M${q + 1}-15h7v7h-7z" fill="#bfe3ee"/>`).join('')}<circle cx="-12" cy="-1.500" r="3" fill="#1c2426"/><circle cx="12" cy="-1.500" r="3" fill="#1c2426"/><path d="M0-17l5-6-8-3" fill="none" stroke="#c7ccc8" stroke-width="1.300"/></g><path d="M0 ${y - 26 * s}h400" stroke="#f6ecd6" stroke-width=".7" opacity=".6"/>`;
const acquedotto = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 0L-8-16M11 0L8-16M-10-6h20M-9-16L9-1M9-16L-9-1" stroke="#7a5a45" stroke-width="1.800"/><path d="M-12-30h24v14h-24z" fill="#5f97b4"/><path d="M4-30h8v14h-8z" fill="#0002"/><path d="M-14-30L0-39 14-30z" fill="#3a5f74"/><path d="M0-27c4 5 4 8 0 8s-4-3 0-8z" fill="#dff2f8"/></g>`;
const centrale = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 0v-13h36V0z" fill="#8d9aa0"/><path d="M-13-13l2-17h7l2 17zM3-13l2-13h7l2 13z" fill="#b9c3c6"/><path d="M-12-26h9l.5 4h-10z" fill="#d8503c"/><circle cx="-6" cy="-34" r="4" fill="#fff6"/><circle cx="1" cy="-38" r="5" fill="#fff4"/><path d="M2-11l-6 7h5l-2 5 7-8H1z" fill="#ffc233"/></g>`;
const cielo = c => `<path d="M0 0h400v150H0z" fill="${c}"/>`;
// disegno di una casella, 56×46 (il cartellino del prezzo sta sotto)
export function casella(c, piani) {
  const y = 45, suolo = (q = '#4c5f56') => `<path d="M0 ${y - 3}h56v8H0z" fill="${q}"/>`, b = {
    via_: () => cielo(mis(COL[c.z], .42)) + `<path d="M0 34l12-7 10 5 14-9 20 11v14H0z" fill="${mis(COL[c.z], .12)}"/>` + suolo(mis(COL[c.z], -.45)) + (piani < 0 ? '' : edificio(c.z, c.j, piani, 28, y, 34, piani > 2 ? 5.2 : piani > 1 ? 6.6 : 8)),
    tram: () => cielo('#a9c3c9') + suolo('#5d6668') + tram(28, 42, 1.05), serv: () => cielo('#b7cdd6') + suolo('#5d6668') + (c.j ? centrale : acquedotto)(28, 44, 1),
    tassa: () => cielo('#c9b9d6') + suolo('#5a4c66') + pezzo('q_banca', 28, 25, 38, '#e9dcf3', { piatta: 1 }), carta: () => cielo('#f0b45a') + pezzo('q_carta', 28, 27, 38, '#fff3d6', { piatta: 1 }),
    via: () => cielo('#7fd6a8') + suolo('#2f6b4e') + `<path d="M8 44V14h5v30zM43 44V14h5v30z" fill="#f6ecd6"/><path d="M6 8h44v12H6z" fill="#d8503c"/><path d="M14 14h20M28 9.500l7 4.500-7 4.500" fill="none" stroke="#fff" stroke-width="3"/>`,
    fermo: () => cielo('#8fa6c0') + suolo('#44546a') + `<path d="M8 43V14h40v29z" fill="#5f7ba0"/><path d="M5 14h46l-5-6H10z" fill="#33475f"/><path d="M12 22h13v14H12z" fill="#1c2836"/><path d="M15 22v14M18.500 22v14M22 22v14" stroke="#cfd8e2" stroke-width="1.500"/><path d="M31 43V24h11v19z" fill="#2b3b4e"/><circle cx="28" cy="7" r="3" fill="#6cc4ff"/>`,
    piazza: () => cielo('#a8d8c8') + suolo('#a89a80') + verde(9, 42, 9) + verde(48, 42, 10) + `<path d="M17 43h22l-3-6H20z" fill="#d6ccb6"/><path d="M27 37V24h2v13z" fill="#d6ccb6"/><path d="M28 24c-9-6-11 4-10 11M28 24c9-6 11 4 10 11M28 24V15" fill="none" stroke="#5aa7d0" stroke-width="2"/>`,
    arresto: () => cielo('#e39a8c') + suolo('#6b3a34') + pezzo('q_ferma', 28, 24, 40, '#dfe6ea', { piatta: 1 }) }[c.k];
  return `<svg viewBox="0 0 56 46" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">${b()}</svg>`;
}
// scorcio largo per la carta di una casella, 280×118
export function scorcio(c, piani = 0) {
  const w = 280, y = 108, strada = `<path d="M0 ${y - 4}h${w}v20H0z" fill="#4a5250"/><path d="M0 ${y + 4}h${w}" stroke="#f6ecd6" stroke-width="1.500" stroke-dasharray="12 9" opacity=".6"/>`, col = c.k === 'via_' ? COL[c.z] : '#8aa9b5';
  const base = `<defs><linearGradient id="sc${c.i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mis(col, .15)}"/><stop offset="1" stop-color="${mis(col, .75)}"/></linearGradient></defs><path d="M0 0h${w}v118H0z" fill="url(#sc${c.i})"/><circle cx="232" cy="24" r="12" fill="#fff" opacity=".7"/><path d="M0 80l40-22 36 16 52-32 44 28 40-18 68 30v40H0z" fill="${mis(col, -.05)}" opacity=".55"/>`;
  let d; if (c.k === 'via_') d = base + `<g opacity=".82">${edificio(c.z, c.j + 1, 1, 42, y - 3, 56, 15)}${edificio(c.z, c.j + 2, 1, 238, y - 3, 60, 14)}</g>${verde(84, y - 2, 15)}${verde(196, y - 2, 13)}${strada}${edificio(c.z, c.j, piani, 140, y - 3, 74, piani > 2 ? 13 : piani > 1 ? 17 : 21)}`;
  else if (c.k === 'tram') d = base + `<g opacity=".7">${edificio(5, 1, 2, 48, y - 3, 60, 14)}${edificio(3, 0, 1, 224, y - 3, 64, 16)}</g>${strada}${tram(140, y + 3, 2.7)}`;
  else if (c.k === 'serv') d = base + strada + (c.j ? centrale : acquedotto)(140, y - 2, 2.4) + verde(60, y - 2, 15) + verde(218, y - 2, 17);
  else if (c.k === 'carta') d = sfondo('raggi', '#a85f24', '#f0b45a', w) + pezzo('q_carta', 140, 58, 92, '#fff3d6'); else if (c.k === 'tassa') d = sfondo('citta', '#4c3f63', '#b48bd0', w) + pezzo('q_banca', 140, 60, 96, '#e9dcf3'); else if (c.k === 'arresto') d = sfondo('stanza', '#5a3a34', '#c98f5a', w) + pezzo('q_ferma', 140, 56, 96, '#dfe6ea');
  else if (c.k === 'fermo') d = sfondo('stanza', '#3d5268', '#8fb0d0', w) + pezzo('ev_cella', 140, 60, 100, '#a9bccb'); else if (c.k === 'via') d = base + strada + `<path d="M70 ${y}V26h12v${y - 26}zM198 ${y}V26h12v${y - 26}z" fill="#f6ecd6"/><path d="M62 14h156v34H62z" fill="#d8503c"/><path d="M104 31h60M146 19l22 12-22 12" fill="none" stroke="#fff" stroke-width="8"/>`; else d = base + verde(50, y, 20) + verde(230, y, 22) + `<path d="M0 ${y - 4}h${w}v20H0z" fill="#a89a80"/><path d="M96 ${y + 2}h88l-12-20h-64z" fill="#d6ccb6"/><path d="M136 ${y - 18}V52h8v${y - 70}z" fill="#d6ccb6"/><path d="M140 52c-34-22-42 14-38 38M140 52c34-22 42 14 38 38M140 52V20" fill="none" stroke="#5aa7d0" stroke-width="5"/>`;
  return `<svg viewBox="0 0 280 118" preserveAspectRatio="xMidYMax slice" style="display:block;width:100%;height:100%">${d}</svg>`;
}
// un edificio piccolo per le tabelle: quanti piani
export const casina = (z, p, l = 34) => `<svg viewBox="0 0 44 58" width="${l}" height="${l * 1.3}">${edificio(z, 0, p, 22, 57, 32, 7)}</svg>`;
