// Ritratti della corte ed Elisenda che cresce, fatti con le figure comuni di js/attori.js.
import { attore } from '../../js/attori.js';
import { GENTE } from './corte.js';
const taglia = (svg, vb) => svg.replace('viewBox="0 0 400 760"', `viewBox="${vb}"`).replace('class="att"', 'class="att" preserveAspectRatio="xMidYMin slice"'), mem = new Map(), memo = (k, f) => { if (!mem.has(k)) { if (mem.size > 260) mem.clear(); mem.set(k, f()); } return mem.get(k); };
// busto di una persona della corte; Leandro e Tessa crescono insieme a lei
export function busto(k, es = 'calmo', anni = 18) { const g = GENTE[k]; if (!g) return ''; return memo([k, es, ['leandro', 'tessa', 'aleric'].includes(k) ? anni : 0].join(), () => ['leandro', 'tessa', 'aleric'].includes(k) ? ragazzo({ ...g }, es, anni, '90 14 220 286') : taglia(attore(g, es), '96 42 208 264')); }
// proporzioni della crescita: testa più grande e spalle strette da piccoli
function ragazzo(g, es, anni, vb) { const q = Math.max(0, Math.min(1, (anni - 8) / 10)), testa = 1.34 - .34 * q; return taglia(attore({ ...g, eta: 20, sp: (.58 + .42 * q) * (g.sp || 1) }, es, { pos: '' }).replace('class="tst"', `class="tst" transform="translate(200 226) scale(${testa.toFixed(3)}) translate(-200 -226)"`).replace(/<path d="[^"]*" fill="[^"]*"\/>\n<g>/, m => `<g transform="translate(200 226) scale(${testa.toFixed(3)}) translate(-200 -226)">${m.replace('\n<g>', '')}</g>\n<g>`), vb); }
const ABITI = [[8, { t: 'treccia', a: 'vestito', c: '#c0605a', c2: '#f0e0b8' }], [11, { t: 'coda', a: 'tunica', c: '#b04f50', c2: '#f0e4c8' }], [14, { t: 'raccolti', a: 'vestito', c: '#a03a48', c2: '#d9b45a' }], [16, { t: 'lunghi', a: 'tunica', c: '#8f2f44', c2: '#f0e4c8', cr: '#d9b45a' }]];
const lei = (anni, corona) => ({ f: true, h: '#8a3f22', oc: '#3f7a5a', p: '#f2cbb0', ...ABITI.filter(a => a[0] <= anni).at(-1)[1], ...(corona ? { cap: 'corona', a: 'pelliccia', cr: '#efe6d6', c: '#8f2f44', c2: '#d9b45a' } : {}) });
export const elisenda = (anni, es = 'calmo', o = {}) => memo(['lei', anni, es, o.intera, o.corona].join(), () => ragazzo(lei(anni, o.corona), es, anni, o.intera ? '60 20 280 740' : '88 6 224 292'));
export const statura = anni => .64 + .36 * Math.pow(Math.max(0, Math.min(1, (anni - 8) / 10)), .8);
