// Le figurine della tabella. fig('c:casa:#d2452f', 32) → svg. I volti vengono dai ritratti comuni.
import { cosa } from '../../js/cose.js'; import { fig as sagoma } from '../../js/figure.js'; import { viso } from '../../js/illustra.js';
const mis = (c, k) => { const v = parseInt(c.slice(1), 16), f = x => Math.round(k > 0 ? x + (255 - x) * k : x * (1 + k)); return `rgb(${f(v >> 16)},${f(v >> 8 & 255)},${f(v & 255)})`; }, B = '#231b16';
const p = (d, f, w = 2, x = '') => `<path d="${d}" fill="${f}" stroke="${B}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`, l = (d, c = B, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, t = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`, o = (x, y, r, f, w = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${w ? `stroke="${B}" stroke-width="${w}"` : ''}/>`, n = (s, x, y, g, c = B) => `<text x="${x}" y="${y}" font-family="Display,sans-serif" font-weight="800" font-size="${g}" text-anchor="middle" fill="${c}">${s}</text>`;
// disegni 48×48
const D = {
  casa: c => p('M8 22V43H40V22', c) + t('M31 22H40V43H31Z', '#000', .16) + p('M4 24L24 6L44 24L40 27L24 13L8 27Z', '#6b4334') + p('M20 43V31H28V43Z', '#5a3a28') + p('M11 27H17V33H11ZM31 27H37V33H31Z', '#ffe9a8', 1.6) + p('M33 12V6H38V17', '#8a6a5a', 1.6),
  porta: c => p('M9 44V8Q9 4 13 4H35Q39 4 39 8V44Z', '#b9a58a') + p('M13 44V11Q13 8 16 8H32Q35 8 35 11V44Z', c) + l('M18 13H30V22H18ZM18 27H30V39H18Z', mis(c, -.35), 2) + o(31, 26, 2, '#f0c23c', 1),
  sciarpa: c => p('M29 20L37 42L28 45L20 22Z', mis(c, -.18)) + p('M20 20L16 44L7 42L12 20Z', c) + p('M8 12Q24 4 40 12Q43 18 38 23Q24 30 10 23Q5 18 8 12Z', c) + l('M12 15Q24 21 36 15', mis(c, -.35)) + l('M8 38l9 2M28 39l8-3', mis(c, -.4)),
  maglia: c => p('M16 6L4 14L8 24L13 21V43H35V21L40 24L44 14L32 6Q24 13 16 6Z', c) + t('M28 10L32 6L44 14L40 24L35 21V43H28Z', '#000', .13),
  grembiule: c => l('M17 8Q24 -1 31 8', B, 2.4) + p('M16 8H32L34 20H40V42Q24 47 8 42V20H14Z', c) + p('M16 26H32V34Q24 38 16 34Z', mis(c, .25), 1.6) + l('M40 21L46 25M8 21L2 25'),
  cappello: c => p('M3 34Q24 24 45 34Q42 41 24 41T3 34Z', mis(c, -.12)) + p('M12 33Q11 12 19 11Q24 14 29 11Q37 12 36 33Q24 38 12 33Z', c) + p('M12 28Q24 33 36 28V33Q24 38 12 33Z', mis(c, -.5), 1.4),
  chiave: c => o(15, 24, 10, c) + o(13, 24, 3.6, '#f6ecd6') + p('M25 21H45V27H42V33H37V27H34V31H30V27H25Z', c),
  tenda: c => p('M24 7L45 41H3Z', c) + t('M24 7L45 41H30Z', '#000', .16) + p('M24 14L32 41H16Z', '#3a2c2a') + l('M24 7L20 2M24 7L28 2'),
  borsa: c => l('M15 20Q15 6 24 6T33 20', B, 5) + l('M15 20Q15 6 24 6T33 20', mis(c, -.3), 2.4) + p('M8 19H40L44 43H4Z', c) + p('M20 25H28V32H20Z', '#f0c23c', 1.6),
  barca: c => l('M24 5V32', B, 3) + p('M26 6Q40 16 41 29H26Z', '#fbf6ea') + p('M21 11Q11 20 9 29H21Z', '#e9e0cc') + p('M4 32H44Q41 43 32 43H15Q7 43 4 32Z', c),
  stella: c => p('M24 4L30 18L45 19L33 29L37 44L24 35L11 44L15 29L3 19L18 18Z', c),
  chitarra: c => p('M29 19L41 7L38 4L26 16Z', '#5a3a28') + p('M36 3L44 11L46 7L40 1Z', '#3a2a20', 1.5) + p('M27 17Q33 21 28 28Q28 40 17 43Q5 44 5 33Q6 23 17 21Q21 13 27 17Z', c) + o(19, 30, 4.4, '#3a2418', 1.4) + l('M12 37L35 11', '#f4e6c4', 1),
  piani: (c, k) => p('M9 45V3H39V45Z', c) + [1, 2, 3, 4, 5].map(i => { const y = 45 - i * 8.1, q = +k === i; return p(`M9 ${y}H39V${y + 8.1}H9Z`, q ? '#ffc233' : mis(c, i % 2 ? .1 : .25), 1.2) + (q ? t(`M14 ${y + 2}h5v4h-5zM29 ${y + 2}h5v4h-5z`, '#fff8dc') : t(`M14 ${y + 2}h5v4h-5zM29 ${y + 2}h5v4h-5z`, '#5a4636')); }).join(''),
  medaglia: (c, k) => p('M14 3H22L27 20H19Z', '#d2452f') + p('M34 3H26L21 20H29Z', '#3f6fb0') + o(24, 31, 14, c) + o(24, 31, 10, mis(c, .3), 1) + n(k, 24, 38, 19),
  auto: c => p('M3 32V25L10 23L15 13H33L39 23L45 26V34H3Z', c) + p('M14 23L18 16H24V23ZM27 16H32L36 23H27Z', '#cfe8f2', 1.5) + o(13, 35, 6, '#2a2422') + o(35, 35, 6, '#2a2422') + o(13, 35, 2.4, '#c3ccd2', 0) + o(35, 35, 2.4, '#c3ccd2', 0),
  tram: c => l('M24 9V2M16 2H32', B, 2.4) + p('M8 14Q8 9 13 9H35Q40 9 40 14V38H8Z', c) + p('M12 15H36V25H12Z', '#cfe8f2', 1.6) + l('M20 15V25M28 15V25', B, 1.6) + o(14, 32, 2.6, '#ffe9a8', 1.4) + o(34, 32, 2.6, '#ffe9a8', 1.4) + l('M13 38L10 44M35 38L38 44M8 44H40', B, 2.4),
  moto: c => o(11, 35, 7.5, '#2a2422') + o(38, 35, 7.5, '#2a2422') + o(11, 35, 3, '#c3ccd2', 0) + o(38, 35, 3, '#c3ccd2', 0) + p('M5 28Q8 20 18 21L20 32H30L33 14L37 13L40 27Q34 27 32 37H18Q16 27 5 28Z', c) + p('M6 20Q14 16 21 19V23H7Z', '#3a2a20', 1.6) + l('M34 14L28 11', B, 3),
  piano: c => p('M4 14Q4 7 12 7H36Q44 7 44 14V24H4Z', c) + p('M3 23H45V31H3Z', '#fbf6ea') + [9, 14, 24, 29, 34].map(x => t(`M${x} 23h3v5h-3z`, '#1c1712')).join('') + l('M8 31V44M40 31V44', B, 4) + l('M24 31V41M20 42H28', B, 2),
  fisa: c => p('M4 10H14V38H4Z', c) + p('M34 10H44V38H34Z', c) + p('M14 12L18 9L21 13L24 9L27 13L30 9L34 12V36L30 39L27 35L24 39L21 35L18 39L14 36Z', '#efe6d2') + l('M18 9V39M21 13V35M24 9V39M27 13V35M30 9V39', '#a58f70', 1.4) + [15, 21, 27, 33].map(y => o(7.5, y, 1.7, '#fff', 0) + o(40.500, y, 1.7, '#fff', 0)).join(''),
  latte: c => p('M12 8H36L33 44H15Z', '#dfeef2') + t('M13.500 17H34.500L32 42H16Z', c) + l('M13 17H35', '#c9bfa8', 1.6) + l('M12 8H36L33 44H15Z'),
  succo: c => p('M12 12H34L31 44H15Z', '#e6eef0') + t('M13 20H33L30.500 42H15.500Z', c) + l('M12 12H34L31 44H15Z') + l('M26 30L33 4L39 3', '#d2452f', 3) + o(35, 14, 7, '#f0a030') + l('M35 14V7M35 14L41 17M35 14L29 17', '#fff1c4', 1.4),
  occhiali: c => o(13, 26, 9, '#dff1f8', 3.6) + o(35, 26, 9, '#dff1f8', 3.6) + l('M22 25Q24 22 26 25M4 24L2 17M44 24L46 17', c, 3.4) + l('M9 24l5-4M31 24l5-4', '#fff', 2),
  lumaca: c => p('M3 41Q5 33 12 33H34Q38 33 38 24Q38 18 43 18T46 26Q46 41 35 42H4Z', '#d8c29a') + l('M42 18L40 10M45 18L47 11') + o(20, 24, 14, c) + l('M20 24q-5-2-3-7q5-5 10 0q5 8-2 14q-10 4-15-4', mis(c, -.45), 2.4),
  seppia: c => p('M24 2Q36 12 34 27H14Q12 12 24 2Z', c) + p('M14 26Q24 31 34 26L36 35L41 44L33 39L31 46L27 38L24 46L21 38L17 46L15 39L7 44L12 35Z', mis(c, .15)) + o(19, 23, 2.6, '#fff', 1.4) + o(29, 23, 2.6, '#fff', 1.4),
  vongola: c => p('M24 42Q3 36 4 22Q10 8 24 8T44 22Q45 36 24 42Z', c) + l('M24 40L12 14M24 40L19 9M24 40L29 9M24 40L36 14M24 40L6 23M24 40L42 23', mis(c, -.35), 1.6),
  pisa: c => `<g transform="rotate(7 24 44)">${p('M14 45V10H34V45Z', c)}${p('M17 10V4H31V10Z', c)}${[14, 21, 28, 35].map(y => l(`M12 ${y}H36`, B, 2) + t(`M16 ${y + 2}h3v4h-3zM22.500 ${y + 2}h3v4h-3zM29 ${y + 2}h3v4h-3z`, '#6b5a40')).join('')}</g>`,
  farmacia: c => p('M4 9H44V39H4Z', '#f6f1e3') + p('M19 13H29V19H35V29H29V35H19V29H13V19H19Z', c),
  farfalla: c => p('M23 20Q14 2 5 9Q1 18 10 25Q22 27 23 24Z', c) + p('M25 20Q34 2 43 9Q47 18 38 25Q26 27 25 24Z', c) + p('M23 25Q10 25 10 35Q16 45 23 31Z', mis(c, .3)) + p('M25 25Q38 25 38 35Q32 45 25 31Z', mis(c, .3)) + o(12, 14, 2.6, '#3a2418', 0) + o(36, 14, 2.6, '#3a2418', 0) + p('M22 16H26V37L24 41L22 37Z', '#3a2418', 1) + l('M23 16L17 7M25 16L31 7', B, 1.6),
  ora: h => { const a = h % 12 * 30 * Math.PI / 180; return o(24, 24, 20, '#fbf6ea', 3) + [0, 90, 180, 270].map(g => `<path d="M24 7V11" stroke="${B}" stroke-width="2.4" transform="rotate(${g} 24 24)"/>`).join('') + l(`M24 24L${24 + 11 * Math.sin(a)} ${24 - 11 * Math.cos(a)}`, '#b8402a', 4.4) + l('M24 24V10', B, 2.8) + o(24, 24, 2.4, B, 0); },
  giorno: g => p('M6 9H42V44H6Z', '#fbf6ea') + p('M6 9H42V19H6Z', '#b8402a') + l('M15 5V12M33 5V12', B, 3) + n(g.toUpperCase(), 24, 38, 19),
  numero: k => p('M5 9Q5 5 9 5H39Q43 5 43 9V39Q43 43 39 43H9Q5 43 5 39Z', '#2f6263') + n(k, 24, 34, k.length > 1 ? 27 : 31, '#fff6dc'),
};
const G = (s, px) => `<svg viewBox="0 0 48 48" width="${px}" height="${px}" aria-hidden="true">${s}</svg>`;
export function fig(k, px = 32) { const [q, ...r] = k.split(':'), a = r.join(':');
  if (q === 'e') return cosa(a, px + 'px'); if (q === 't') { const i = a.lastIndexOf(':'); return sagoma(a.slice(0, i), px, a.slice(i + 1)); } if (q === 'v') return viso(a, px); if (q === 'n') return G(D.numero(a), px); if (q === 'g') return G(D.giorno(a), px); if (q === 'o') return G(D.ora(+a), px);
  return G(D[r[0]](r[1], r[2]), px); }
// figura che rappresenta una categoria intera, per la mappa delle tabelle
export const segnoCat = (c, px) => c.id === 'chi' ? G(o(24, 15, 10, '#e9ae82') + p('M5 45Q7 27 24 27T43 45Z', '#3f6fb0'), px) : fig(c.voci[0][2], px);
