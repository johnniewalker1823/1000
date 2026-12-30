// Le persone dei casi e le sette scene da guardare: luoghi e figure comuni, oggetti disegnati qui.
import { attore } from '../../js/attori.js';
import { luogo } from '../../js/luoghi.js';
export const GENTE = {
  elena: ['Elena', { f: 1, eta: 36, h: '#5a3420', t: 'mossi', c: '#8a4a3a', a: 'cappotto', c2: '#d8c8a8' }],
  pietro: ['Pietro', { eta: 24, h: '#2c1f18', c: '#4c6a58', a: 'camicia' }],
  nora: ['Nora', { f: 1, eta: 29, h: '#1f1a1c', t: 'caschetto', c: '#6a4a78', occ: 1 }],
  sara: ['Sara', { f: 1, eta: 27, h: '#8a5a30', c: '#3f7480' }],
  dario: ['Dario', { eta: 41, h: '#3a2a20', barba: 1, c: '#5b4a3a', a: 'camicia', p: '#dba981' }],
  amina: ['Amina', { f: 1, eta: 33, h: '#17120f', t: 'mossi', p: '#9a6444', c: '#5c93a8', oc: '#2a1a10' }],
  marta: ['Marta', { f: 1, eta: 52, h: '#6a5040', t: 'caschetto', c: '#7a4450' }],
  ugo: ['Ugo', { eta: 58, h: '#9a948c', baffi: 1, c: '#46566e', a: 'giacca' }],
  lidia: ['Lidia', { f: 1, eta: 45, h: '#402a24', c: '#2f3c50', a: 'giacca', c2: '#e8e0d0' }],
  donluca: ['Don Luca', { eta: 49, h: '#4a3a30', c: '#23232b', a: 'camicia', occ: 1 }],
  tommaso: ['Tommaso d’Aquino', { eta: 46, sp: 1.2, h: '#4a3626', t: 'ordinati', c: '#2a2628', a: 'tunica', c2: '#efe8da', cr: '#d8cfbe' }],
  scoto: ['Duns Scoto', { eta: 38, h: '#7a4f2c', t: 'ordinati', c: '#6e6257', a: 'tunica', c2: '#7d7065', cr: '#5a4f46' }],
  agostino: ['Agostino', { eta: 66, h: '#cfc8bf', barba: 2, p: '#c99468', c: '#6a2f3a', a: 'tunica', c2: '#e9dcc0', cr: '#c79a45' }],
};
let N = 0;
Object.assign(GENTE, {
  copista: ['Un copista', { eta: 34, h: '#4a3220', t: 'ordinati', c: '#5d4a3a', a: 'tunica', c2: '#75604c', cr: '#4a3a2c' }],
  vescovo: ['Un vescovo', { eta: 62, h: '#b9b0a4', barba: 2, p: '#d3a27c', c: '#7a2a38', a: 'tunica', c2: '#efe3c8', cr: '#d8b050' }],
  cipriano: ['Cipriano', { eta: 48, h: '#241a14', barba: 1, p: '#a8734e', c: '#8a5a2c', a: 'tunica', c2: '#efe3c8', cr: '#d8b050' }],
  stefano: ['Papa Stefano', { eta: 60, h: '#c4bcb0', baffi: 1, p: '#e6b793', c: '#e6dcc8', a: 'tunica', c2: '#f7f2e6', cr: '#a83a3a' }],
  greco: ['Oriente', { eta: 57, h: '#3a302a', barba: 2, p: '#d9a47c', c: '#26242e', a: 'tunica', c2: '#3a3644', cr: '#c79a45' }],
  latino: ['Occidente', { eta: 54, h: '#8a7a68', t: 'ordinati', c: '#8a2f3c', a: 'tunica', c2: '#f2e8d2', cr: '#c79a45' }],
});
const busto = (p, es, x, y, w, o) => attore(p, es, o).replace('<svg class="att"', `<svg class="att" x="${x}" y="${y}" width="${w}" height="${w * 1.9}"`);
// la fascia in alto di ogni caso
export function quadro([dove, ora, ...chi]) {
  const n = chi.length, l = n > 2 ? 112 : 128;
  return `<svg class="csc-sc" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><svg x="0" y="-60" width="360" height="270" viewBox="0 0 360 270">${luogo(dove, { ora }).replace('<svg class="luo"', '<svg class="luo" width="360" height="270"')}</svg>${chi.map((c, i) => { const [k, es] = c.split(':'); return busto(GENTE[k][1], es || 'calmo', 180 + (i - (n - 1) / 2) * (n > 2 ? 104 : 138) - l / 2, 6, l); }).join('')}</svg>`;
}
// pagine lontane del libro, unite da un filo o da un ponte
export function pagine(L, nome) {
  const n = L.length, w = n > 2 ? 74 : 104, X = i => 180 + (i - (n - 1) / 2) * (n > 2 ? 87 : 210), y = n > 2 ? 62 : 58;
  const fg = L.map((t, i) => { const x = X(i), v = t === '?'; return `<g transform="rotate(${[-3, 2, -1.5, 3][i]} ${x} ${y + 40})">${R(x - w / 2, y, w, 82, v ? '#cdbf9f' : '#f4ecd9', 'rx="3"')}${n > 2 ? '' : [0, 1, 2].map(k => R(x - w / 2 + 12, y + 50 + k * 9, w - 24 - k * 13, 3, '#cbbd9e')).join('')}<text x="${x}" y="${y + (n > 2 ? 50 : 36)}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${n > 2 ? 25 : 30}" fill="${v ? '#8d7c62' : '#241a14'}">${t}</text></g>`; }).join('');
  const filo = n > 2 ? `<path d="${L.map((_, i) => i ? `Q${(X(i - 1) + X(i)) / 2} ${y + 6} ${X(i)} ${y - 4}` : `M${X(0)} ${y - 4}`).join('')}" fill="none" stroke="#e0584a" stroke-width="3.5"/>${L.map((_, i) => C(X(i), y - 4, 5.5, '#e0584a')).join('')}` : `<path d="M${X(0) + 34} ${y}Q180 ${y - 60} ${X(1) - 34} ${y}" fill="none" stroke="#d8b050" stroke-width="5"/>${[-2, -1, 0, 1, 2].map(k => R(178 + k * 26, y - 29 + k * k * 2.2, 3, 26 - k * k * 2, '#d8b050')).join('')}`;
  return `<svg class="csc-sc" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${L.join(', ')}">${R(0, 0, 360, 150, '#3a2a22')}${[24, 63, 101, 139].map(q => R(0, q, 360, 1.5, '#2c1f19')).join('')}${fg}${filo}${nome ? `<text x="180" y="${n > 2 ? 30 : 84}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="20" fill="#f4ecd9">${nome}</text>` : ''}</svg>`;
}
export const volto = (k, es = 'calmo') => attore(GENTE[k][1], es).replace('viewBox="0 0 400 760"', 'viewBox="118 48 164 182"');
const R = (x, y, w, h, c, k = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${k}/>`, T = (d, c, k = '') => `<path d="${d}" fill="${c}" ${k}/>`, C = (x, y, r, c, k = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${k}/>`;
const scrivi = (x, y, t, k = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="15" font-weight="700" ${k}>${t}</text>`;
const sotto = (x, y, L, w) => { const l = w || Math.max(...L.map(t => t.length)) * 7.7 + 14; return R(x - l / 2, y, l, 5 + L.length * 17, '#14161f', 'rx="7" opacity=".86"') + L.map((t, i) => scrivi(x, y + 16 + i * 17, t, 'fill="#f4ecd9"')).join(''); };
const fumetto = (x, y, L, px, py) => { const l = Math.max(...L.map(t => t.length)) * 7.9 + 18, h = 9 + L.length * 18; return T(`M${x - 8} ${y + h - 2}L${px} ${py}L${x + 12} ${y + h - 2}Z`, '#fffaf0') + R(x - l / 2, y, l, h, '#fffaf0', 'rx="10"') + L.map((t, i) => scrivi(x, y + 19 + i * 18, t, 'fill="#201a22"')).join(''); };
const PR = { eta: 49, h: '#4a3a30', occ: 1, c: '#e9e2d2', a: 'tunica', c2: '#f7f2e6', cr: '#c79a45' }, VE = { eta: 67, h: '#d5d1cb', c: '#8a2f3c', a: 'tunica', c2: '#efe3c8', cr: '#d8b050' };
const mitra = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${T('M-26 34Q-34 0 0-34Q34 0 26 34Q0 26-26 34Z', '#f3ead4', 'stroke="#c79a45" stroke-width="3"')}${T('M-4-26H4V30H-4ZM-27 20Q0 12 27 20V28Q0 20-27 28Z', '#c79a45')}</g>`;
// ogni cosa: [disegno, che cosa risponde, 1 se è quella sbagliata]
const SCENE = {
  battesimo: ['chiesa', [
    [busto(PR, 'calmo', 28, 62, 120) + fumetto(116, 8, ['«Ti battezzo nel nome', 'di Gesù e di noi tutti»'], 92, 82), '', 1],
    [busto(GENTE.sara[1], 'sorride', 238, 74, 112) + `<g transform="translate(286 176)">${T('M-34 0Q-30-20 0-18Q32-16 34 4Q20 22-10 20Q-34 16-34 0Z', '#f6f1e6')}${C(-20, -4, 11, '#efc6a6')}</g>` + sotto(294, 250, ['ha tre settimane']), 'I bambini piccoli si battezzano fin dai primi tempi.'],
    [T('M150 196H232L222 226H160Z', '#4f86b0') + `<ellipse cx="191" cy="196" rx="41" ry="9" fill="#a8d4ea"/>` + R(180, 226, 22, 22, '#6b4a32') + sotto(191, 250, ['bacinella']), 'Una bacinella è povera, ma dentro c’è acqua vera.'],
  ]],
  messa: ['chiesa', [
    [busto(PR, 'chiusi', 130, 20, 106), 'È un prete: può celebrare.'],
    [`<g transform="translate(70 196)">${[-24, 0, 24].map((x, i) => `<ellipse cx="${x}" cy="${i % 2 * -7}" rx="21" ry="8" fill="#f7f3e8" stroke="#cfc6ae" stroke-width="2"/>${[-9, -2, 6].map(d => C(x + d, i % 2 * -7 + d % 3, 1.8, '#d9cfb4')).join('')}`).join('')}</g>` + sotto(72, 212, ['gallette', 'di riso']), '', 1],
    [T('M166 160H204Q204 188 189 190V202H198V207H172V202H181V190Q166 188 166 160Z', '#8a5a34', 'stroke="#5b381d" stroke-width="2"') + `<ellipse cx="185" cy="161" rx="17" ry="4" fill="#5d1626"/>` + sotto(186, 212, ['calice di', 'legno']), 'Dentro c’è vino. Il legno del calice non tocca l’essenziale del segno.'],
    [T('M280 206V166Q280 156 287 152V138H297V152Q304 156 304 166V206Z', '#5d1a2c') + R(281, 172, 22, 17, '#efe2c0') + sotto(292, 212, ['vino', 'd’uva']), 'Frutto della vite: è quello che serve.'],
  ], R(8, 204, 344, 72, '#e9e0cc') + R(8, 204, 344, 7, '#cdbf9f')],
  confessione: ['camera', [
    [busto({ eta: 39, h: '#3a2a20', c: '#efe8da', a: 'tunica', c2: '#efe8da', cr: '#7a4a8a' }, 'calmo', 30, 62, 118) + fumetto(118, 8, ['«Io ti assolvo', 'dai tuoi peccati»'], 96, 82) + sotto(90, 236, ['don Giulio,', 'diacono']), '', 1],
    [R(170, 190, 180, 44, '#8fa8b8', 'rx="8"') + R(306, 160, 40, 42, '#f2efe6', 'rx="8"') + `<g transform="translate(236 104) scale(.62)"><g transform="rotate(12 80 80)">${volto('marta', 'triste').replace('<svg class="att"', '<svg class="att" x="60" y="14" width="126" height="140"')}</g></g>` + R(180, 184, 130, 40, '#c9d6dc', 'rx="10"') + sotto(256, 238, ['non si confessa', 'da trent’anni']), 'Trent’anni non sono un ostacolo.'],
    [R(300, 62, 38, 52, '#efe9dc', 'rx="4"') + `<path d="M306 96h8l5-16 7 26 4-10h6" fill="none" stroke="#2e8b6a" stroke-width="3"/>` + sotto(300, 118, ['ospedale']), 'Ci si può confessare anche in ospedale.'],
  ]],
  nozze: ['chiesa', [
    [busto({ eta: 27, h: '#2c1f18', c: '#2b3446', a: 'giacca', c2: '#f2ece0', cr: '#8a2f3c' }, 'paura', 124, 78, 100) + sotto(150, 258, ['lo sposo']), 'Guarda la sua faccia: ha paura. Ma la causa è un’altra.'],
    [busto({ f: 1, eta: 25, h: '#8a5a30', c: '#f5efe4', a: 'vestito', c2: '#e6dcc8' }, 'sorride', 196, 80, 98) + sotto(248, 258, ['la sposa']), 'Lei è venuta contenta, e non sa niente.'],
    [busto({ eta: 61, sp: 1.2, h: '#8f8880', baffi: 1, c: '#4a3a34', a: 'giacca' }, 'rabbia', 2, 66, 116) + fumetto(118, 6, ['«Di’ di sì, o domani', 'sei in mezzo alla strada»'], 72, 88) + sotto(52, 258, ['il padre']), '', 1],
    [`<g transform="translate(318 196)">${T('M-28 0Q0-16 28 0Q32 18 24 24Q0 32-24 24Q-32 18-28 0Z', '#f0e4ee')}<path d="M-9 8l18 10M9 8l-18 10" stroke="#b48aa8" stroke-width="3"/></g>` + sotto(314, 226, ['anelli', 'dimenticati']), 'Senza anelli ci si sposa lo stesso.'],
  ]],
  unzione: ['chiesa', [
    [busto({ f: 1, eta: 84, h: '#e2ddd6', t: 'caschetto', c: '#5a5f7a' }, 'calmo', -6, 74, 104) + sotto(46, 236, ['cuore', 'malato']), 'È malata e anziana: è il momento giusto.'],
    [busto({ eta: 55, h: '#6a5a4c', c: '#5d6e58' }, 'triste', 82, 70, 106) + sotto(135, 236, ['operato', 'domani']), 'Un’operazione rischiosa è fra i momenti indicati dal libro.'],
    [busto({ eta: 17, h: '#5a3420', c: '#c2603c', a: 'maglietta' }, 'paura', 172, 74, 104) + sotto(225, 236, ['esame di', 'matematica']), '', 1],
    [busto({ f: 1, eta: 47, h: '#3a2a24', c: '#7a6a90', p: '#d9a984' }, 'pensa', 262, 72, 104) + sotto(314, 236, ['il tumore', 'è tornato']), 'Una malattia grave che ritorna: può riceverla, anche di nuovo.'],
  ]],
  cresima: ['chiesa', [
    [busto(VE, 'calmo', 126, -4, 100) + mitra(176, 4, .56), 'È il vescovo: è lui che di solito la dà.'],
    [busto({ eta: 13, h: '#8a5a30', c: '#3f6a86', a: 'camicia' }, 'sorride', -4, 96, 92) + sotto(45, 236, ['battezzato', 'da neonato']), 'Battezzato e non ancora cresimato: va bene.'],
    [busto({ f: 1, eta: 16, h: '#2a1c18', c: '#a04a5a' }, 'calmo', 86, 104, 92) + sotto(133, 236, ['cresimata', 'due anni fa']), '', 1],
    [busto({ eta: 44, h: '#2f2420', barba: 2, c: '#4a5a48', a: 'giacca' }, 'calmo', 176, 100, 94) + sotto(223, 236, ['a 44 anni,', 'mai fatta']), 'Non c’è un’età massima.'],
    [busto({ f: 1, eta: 22, h: '#17120f', t: 'mossi', p: '#9a6444', c: '#d0a04a' }, 'sorride', 264, 104, 92) + sotto(312, 236, ['battezzata', 'a Pasqua']), 'Appena battezzata: può riceverla.'],
  ]],
  ordine: ['chiesa', [
    [busto(PR, 'chiusi', 20, 44, 118) + sotto(78, 236, ['don Luca,', 'parroco']) + `<path d="M122 150Q146 138 166 134" fill="none" stroke="#e9e2d2" stroke-width="17" stroke-linecap="round"/>${C(168, 134, 9, '#eec3a2')}`, '', 1],
    [busto({ eta: 28, h: '#3a261c', c: '#f2ede2', a: 'tunica', c2: '#f2ede2', cr: '#d9cfb8' }, 'chiusi', 134, 104, 92, { pos: 'giunte' }) + sotto(182, 258, ['Matteo']), 'È già diacono, e ha chiesto liberamente di essere ordinato.'],
    [R(252, 30, 92, 62, '#f6efdd', 'rx="4"') + scrivi(298, 52, 'Auguri!', 'fill="#5a3a2a"') + scrivi(298, 72, 'il vescovo', 'fill="#5a3a2a"') + sotto(298, 96, ['una lettera']), 'La lettera è gentile. Ma una lettera non fa niente.'],
    [busto({ f: 1, eta: 60, h: '#a49a90', t: 'caschetto', c: '#5f5470' }, 'sorride', 256, 116, 92) + sotto(303, 258, ['la madre']), 'È lì a festeggiare.'],
  ]],
};
export const errore = k => SCENE[k][1].findIndex(x => x[2]);
export const perche = (k, i) => SCENE[k][1][i]?.[1] || '';
export const quante = k => SCENE[k][1].length;
export function scena(k, o = {}) {
  const [bg, L, su = ''] = SCENE[k], ord = L.map((_, i) => i), z = k === 'cresima' ? ord : ord, u = 'cs' + ++N;
  return `<svg class="csc-dis" id="${u}" viewBox="0 0 360 280"><svg x="0" y="0" width="360" height="280">${luogo(bg, {}).replace('<svg class="luo"', '<svg class="luo" width="360" height="280"')}${R(0, 0, 360, 280, '#0c0e16', 'opacity=".28"')}</svg>${su ? '' : ''}${z.map(i => (k === 'messa' && i === 1 ? su : '') + `<g ${o.fermo ? '' : `data-a="tocca" data-v="${i}" role="button"`} class="${o.giusto === i ? 'si' : o.visti?.includes(i) ? 'gia' : ''}">${L[i][0]}</g>`).join('')}</svg>`;
}
