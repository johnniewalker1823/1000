// Il laboratorio, le dimostrazioni delle lezioni e i segni piccoli dell’interfaccia
export const DEMO = { id: 'demo', anno: 0, meta: ['Z'], mappa: `
####################
#.............r....#
#.............r....#
#.............C....#
#..................#
#..........N.......#
#..................#
#................bb#
#................bb#
#.@..C...B....V..bb#
###########~~~######
####################` };
const g = (r, x, y, a, b, n) => [r.split(' '), x + .5, y + .5, a == null ? null : a + .5, b == null ? null : b + .5, 1, n];
// ogni runa si vede all’opera mentre la si disegna
export const MOSTRA = {
  fuoco: [g('fuoco', 20, 16)], acqua: [g('acqua', 30, 13)], aria: [g('aria', 22, 9)], pietra: [g('pietra', 22, 13)], luce: [g('luce', 25, 7)], radice: [g('radice', 29, 17)], suono: [g('suono', 17, 9)],
  togli: [g('togli fuoco grande', 24, 20)], spingi: [g('spingi', 11, 17, 17, 17)], attira: [g('attira radice', 18, 9)], ferma: [g('pietra', 25, 5, null, null, 9), g('ferma pietra cerchio', 25, 9)], specchio: [g('specchio luce', 24, 13, 24, 5, 2), g('luce raggio', 24, 13)], rompi: [g('rompi pietra', 34, 16)],
  raggio: [g('fuoco raggio', 20, 16)], muro: [g('fuoco muro', 14, 13, 24, 13)], cerchio: [g('aria cerchio', 22, 13)], pioggia: [g('acqua pioggia', 29, 10)], passaggio: [g('acqua passaggio', 24, 20, 29, 9)], grande: [g('pietra grande', 22, 12)], lungo: [g('luce lungo', 25, 7)], dopo: [g('fuoco dopo', 20, 16)], due: [g('pietra due', 24, 6)],
};
export const LAB = [`
####################
#.......r.....r....#
#.......r.....r....#
#.@.....C.....M....#
####...............#
#......N....Q......#
#...........ww..iii#
#.........hhhh..~~~#
#...............~~~#
#.A..F.C..G...V.~~~#
#######__######~~~~#
####################`, `
####################
#..................#
#.......www........#
#.@....wwwwwww..N..#
####...............#
#..................#
#...R......B.......#
#.........####.....#
#..........xx......#
#.F..C..~~.xx.O..P.#
########~~##########
####################`, `
####################
#.....gggg.........#
#.@...g~~g.....L...#
####..g~~g....www..#
#.....gggg.........#
#...........iiii...#
#..Q........iGGi...#
#...........iiii...#
#...........b......#
#.C..F...tt.b.V....#
#######tttt##TT#####
####################`].map((mappa, i) => ({ id: 'lab' + i, anno: 0, meta: ['Z'], peso: 6, mappa }));
const S = (d, w = 26, k = '') => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${k}</svg>`;
export const ICO = {
  indietro: S('<path d="M15 5l-7 7l7 7"/>'), annulla: S('<path d="M9 7L4 12L9 17M4 12H15a5 5 0 0 1 0 10"/>'.replace('22', '20')), dacapo: S('<path d="M19 12a7 7 0 1 1-2.2-5.1M19 3V8H14"/>'), lampada: S('<path d="M9 18H15M10 21H14M8.5 15a6 6 0 1 1 7 0V17H8.5Z"/>'), libro: S('<path d="M12 6Q8 3 3 5V19Q8 17 12 20Q16 17 21 19V5Q16 3 12 6V20"/>'), va: S('<path d="M8 5L18 12L8 19Z" fill="currentColor"/>'), ferma: S('<path d="M8 5V19M16 5V19" stroke-width="4"/>'), amico: S('<circle cx="12" cy="8" r="4"/><path d="M4 21Q4 14 12 14T20 21"/>'), porta: S('<path d="M5 21V9Q5 3 12 3T19 9V21M3 21H21"/>'), fiala: S('<path d="M9 3H15M10 3V9L4 19Q4 21 6 21H18Q20 21 20 19L14 9V3M7 15H17"/>'), infinito: S('<path d="M12 12Q8 6 5 8T5 16T12 12T19 8T19 16T12 12"/>'), avanti: S('<path d="M5 12H19M13 6L19 12L13 18"/>'), ok: S('<path d="M5 13L10 18L19 7" stroke-width="3.4"/>', 16),
};
const M = d => `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">${d}</svg>`;
export const METE = {
  B: M('<path d="M16 2Q24 10 20 15Q18 18 16 18T12 15Q9 10 16 2Z" fill="#f2743a"/><path d="M5 18H27L23 25H9ZM15 25H17V30H15ZM10 29H22V31H10Z" fill="#a898b2"/>'), Q: M('<path d="M16 2L24 11L21 27H11L8 11Z" fill="#ffe07a"/><path d="M16 2L24 11L21 27H16Z" fill="#e0b040"/>'), N: M('<path d="M16 3Q24 5 24 15V20L27 25H5L8 20V15Q8 5 16 3Z" fill="#e2b84a"/><circle cx="16" cy="28" r="3" fill="#8a6a22"/>'),
  R: M('<g fill="none" stroke="#c98a4a" stroke-width="3"><circle cx="16" cy="16" r="11"/><path d="M16 2V30M2 16H30M6 6L26 26M26 6L6 26"/></g>'), V: M('<path d="M10 22H22L20 31H12Z" fill="#b0603c"/><path d="M16 22V12" stroke="#5f9f4a" stroke-width="2.6"/><g fill="#f07aa6"><circle cx="16" cy="4" r="4"/><circle cx="11" cy="9" r="4"/><circle cx="21" cy="9" r="4"/><circle cx="16" cy="13" r="4"/></g><circle cx="16" cy="8.500" r="3" fill="#ffe07a"/>'), _: M('<path d="M9 4H23L25 16H7Z" fill="#a69c8b"/><path d="M3 20H29V25H3Z" fill="#c9925a"/><path d="M1 25H31V29H1Z" fill="#4a4f60"/>'),
  U: M('<path d="M16 15L9 8L12 3H20L23 8Z" fill="#e8557c"/><path d="M4 14L8 29H24L28 14M6 21H26" fill="none" stroke="#c79a5a" stroke-width="3"/>'), X: M('<path d="M5 30V14Q5 3 16 3T27 14V30Z" fill="#ffe7a0"/><path d="M11 26Q9 18 12 14L10 8L15 12H18L22 8L21 15Q24 20 21 26Z" fill="#8f96a6"/><path d="M14 20h5l-2.500 3z" fill="#1d1a22"/>'), T: M('<path d="M3 8V28H29V8" fill="none" stroke="#8a90a4" stroke-width="3"/><path d="M5 14Q10 11 16 14T27 14V26H5Z" fill="#4f9fd8"/>'),
  S: M('<path d="M16 2Q26 12 21 21Q19 26 16 26T11 21Q6 12 16 2Z" fill="#8a8a98"/><path d="M5 5L27 28" stroke="#ff8a7a" stroke-width="4" stroke-linecap="round"/>'), Y: M('<path d="M2 16Q16 4 30 16Q16 28 2 16Z" fill="#dfe3ee"/><circle cx="16" cy="16" r="6" fill="#c8502a"/><circle cx="16" cy="16" r="2.600" fill="#1d1420"/>'), fine: M('<path d="M4 20Q8 6 18 8L20 3L23 9Q30 12 29 20Q22 18 18 22Q10 28 4 20Z" fill="#a9d9ee"/><circle cx="22" cy="13" r="1.800" fill="#17304a"/>'),
};
// i tre rilievi del banco: finestra, libro, candela e la volpe che dorme
export const tavolo = (anno, passo, tot, R) => { const inv = anno === 5 || anno === 7 || (anno === 6 && passo > 3), prim = passo / tot, c = inv ? ['#9fb4cc', '#dfe9f0'] : anno === 1 && prim > .9 ? ['#b9cbd8', '#eef3f5'] : prim > .6 ? ['#f0b070', '#f6dcae'] : ['#8fc4dc', '#e6efd8'], r = i => (i * 7919 % 97) / 97;
  return `<svg viewBox="0 0 360 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="ruC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><radialGradient id="ruL"><stop offset="0" stop-color="#ffd58a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient></defs><rect width="360" height="250" fill="#544c5c"/>${Array.from({ length: 22 }, (_, i) => `<rect x="${(i * 83) % 370 - 20}" y="${(i * 37) % 160}" width="${44 + r(i) * 22}" height="20" rx="4" fill="${i % 2 ? '#5d5566' : '#4b4453'}"/>`).join('')}<path d="M120 150V66Q180-6 240 66V150Z" fill="#3a3440"/><path d="M128 144V70Q180 8 232 70V144Z" fill="url(#ruC)"/><path d="M128 144V112L152 92L170 108L192 70L214 104L232 92V144Z" fill="${inv ? '#c9d8e4' : '#7d94a4'}"/><path d="M192 70L182 86L190 84L196 92L206 86Z" fill="#fff"/><path d="M128 144V128Q180 116 232 130V144Z" fill="${inv ? '#eef4f7' : '#7ea868'}"/>${inv ? Array.from({ length: 22 }, (_, i) => `<circle cx="${132 + r(i + 3) * 96}" cy="${40 + r(i * 3 + 1) * 100}" r="${1.2 + r(i) * 1.4}" fill="#fff"/>`).join('') : ''}<path d="M180 36V144M128 100H232" stroke="#3a3440" stroke-width="5"/><rect x="112" y="148" width="136" height="9" fill="#6d6474"/>
<rect x="0" y="176" width="360" height="74" fill="#7f5638"/><rect y="176" width="360" height="7" fill="#9a6c48"/><path d="M0 204H360M0 230H360" stroke="#6d4a30" stroke-width="2"/><g transform="translate(-34 0)"><circle cx="306" cy="120" r="92" fill="url(#ruL)"/><rect x="299" y="134" width="14" height="46" rx="2" fill="#efe6d0"/><path d="M292 178H320V184H292Z" fill="#c79a45"/><path d="M306 112Q315 124 306 132Q297 124 306 112Z" fill="#ffc65a"/></g>
<g transform="translate(62 4)"><path d="M24 172Q28 146 62 150Q92 152 90 176L30 180Z" fill="#8f96a6"/><path d="M30 178Q10 178 14 162Q20 172 40 170Z" fill="#a9b0be"/><path d="M12 162Q14 156 20 160Z" fill="#f0ede6"/><path d="M72 158L74 146L82 153L91 147L91 158Q102 164 100 168Q88 176 74 172Z" fill="#8f96a6"/><path d="M80 164q3 3 6 0" stroke="#2a2630" stroke-width="1.800" fill="none"/><circle cx="100" cy="167" r="2" fill="#1d1a22"/><path d="M64 150Q62 147 60 150" stroke="#8f96a6" fill="none"/></g>
<path d="M104 236L118 196Q152 186 180 200Q208 186 242 196L256 236Q212 224 180 238Q148 224 104 236Z" fill="#6a2f3a"/><path d="M110 230L122 192Q154 184 180 197V233Q148 220 110 230Z" fill="#f4ead2"/><path d="M250 230L238 192Q206 184 180 197V233Q212 220 250 230Z" fill="#ebdfc2"/>${R.slice(-2).map((x, i) => `<g transform="translate(${i ? 196 : 132} ${i ? 193 : 194}) scale(.33)">${x}</g>`).join('')}</svg>`; };
