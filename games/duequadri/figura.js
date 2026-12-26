// Il quadro: luogo dipinto e una, due o tre cose sopra. Si scrive «luogo cosa cosa»; @ride = una faccia, t=TESTO = una scritta.
import { pezzo, sfondo } from '../../js/figure.js'; import { cosa, COSE } from '../../js/cose.js'; import { attore } from '../../js/attori.js'; import { D, NOMI } from './pezzi.js';
const L = { stanza: ['stanza', '#8a7a66', '#e6cf9f'], sala: ['sala', '#8f5f58', '#edca8c'], notte: ['colli', '#22335a', '#5a6f9c'], sera: ['colli', '#6d4a6e', '#f0a872'], nevenotte: ['colli', '#4d6286', '#8b9fbf'], citta: ['citta', '#7f97a6', '#d6c7a4'], prato: ['colli', '#6fa061', '#f3dc92'], bosco: ['bosco', '#4c7a52', '#e6e2a0'], neve: ['colli', '#a9c3d0', '#f2f8fa'], acqua: ['acqua', '#5f9dbe', '#f3e6c0'], colli: ['colli', '#7f9a72', '#f0cf9a'], grotta: ['grotta', '#7a6a66', '#e0a060'], deserto: ['colli', '#d3a262', '#f9e2a6'], cielo: ['', '#8fc4e0', '#e9f4f4'], sipario: ['', '#8c2a2a', '#e6c080'], tendone: ['', '#b8402a', '#f3e2b8'] };
const EM = Object.fromEntries(Object.entries(COSE).map(([k, v]) => [v[0], k])); let n = 0;
const fondo = k => {
  if (k === 'cielo') return '<rect width="200" height="150" fill="#9fd0e8"/><g fill="#fff" opacity=".85"><path d="M10 40q6-14 20-8 12-12 22 2 14 0 12 10H8zM130 118q6-14 20-8 12-12 22 2 14 0 12 10h-56zM140 30q4-9 13-5 8-8 15 1 9 0 8 7h-38z"/></g>';
  if (k === 'sipario') return '<rect width="200" height="150" fill="#3a2230"/><ellipse cx="100" cy="132" rx="84" ry="20" fill="#d7a767" opacity=".55"/><path d="M0 0h200v18q-25 14-50 0-25 14-50 0-25 14-50 0-25 14-50 0z" fill="#a8322c"/><path d="M0 0h26q8 70-10 150H0zM200 0h-26q-8 70 10 150h16z" fill="#b8392f"/><path d="M9 0q4 80-3 150M19 0q6 74-6 150M191 0q-4 80 3 150M181 0q-6 74 6 150" stroke="#7d211e" stroke-width="3" fill="none"/><path d="M0 134h200v16H0z" fill="#8a5a30"/>';
  if (k === 'tendone') return `${Array.from({ length: 10 }, (_, i) => `<path d="M100 -30L${i * 40 - 100} 150h40z" fill="${i % 2 ? '#f6e6c4' : '#d9583f'}"/>`).join('')}<ellipse cx="100" cy="140" rx="110" ry="24" fill="#e0b46a"/>`;
  const q = L[k] || L.stanza, h = sfondo(q[0], q[1], q[2], 200); return h + (k === 'notte' || k === 'nevenotte' ? [[24, 20], [58, 34], [92, 14], [130, 26], [174, 18], [186, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" fill="#fff"/>`).join('') : '');
};
const CH = ['#3a261c', '#6b4226', '#c08a45', '#1f1a1c', '#8a4a2a', '#b9b2a8'], AB = ['#3f5f73', '#8a4b3c', '#4f7a55', '#7a5a86', '#b08a3a'];
export const faccia = (es, seme = 1, h = 150, ge = '') => attore({ f: ge ? ge === 'f' ? 1 : 0 : seme % 2, eta: 26 + seme * 7 % 34, h: CH[seme % 6], c: AB[seme % 5], p: ['#eec3a2', '#e2ae88', '#c98f68', '#f2cdb0'][seme % 4], seme }, { imb: 'imbarazzo' }[es] || es).replace(/^<svg[^>]*>/, `<svg viewBox="85 45 230 250" x="0" y="0" width="${h * .92}" height="${h}" overflow="hidden">`);
export const conosce = w => !!(D[w] || NOMI[w]);
function uno(w, x, y, l, seme) {
  if (w[0] === '@') return `<g transform="translate(${x - l * .6} ${y - l * .62})">${faccia(w.slice(1).split('-')[0], seme, l * 1.3, w.split('-')[1])}</g>`;
  if (w.startsWith('t=')) { const s = w.slice(2).replace(/_/g, ' '), g = Math.min(l * .62, l / Math.max(1, s.length * .62)); return `<g><rect x="${x - l * .56}" y="${y - l * .42}" width="${l * 1.12}" height="${l * .84}" rx="7" fill="#f8efd9" stroke="#1c1712" stroke-width="2.500"/><text x="${x}" y="${y + g * .35}" font-family="Georgia,serif" font-weight="700" font-size="${g}" text-anchor="middle" fill="#1c1712">${s}</text></g>`; }
  const ombra = `<ellipse cx="${x}" cy="${y + l * .5}" rx="${l * .36}" ry="${l * .06}" fill="#0b0f12" opacity=".28"/>`; if (D[w]) return `${ombra}<g transform="translate(${x - l / 2} ${y - l / 2}) scale(${l / 100})">${D[w]}</g>`;
  const q = NOMI[w]; if (!q) return uno('t=?', x, y, l); if (EM[q[0]] && !q[1]) return ombra + cosa(EM[q[0]]).replace(/^<svg class="og"([^>]*?)width="[^"]*" height="[^"]*"/, `<svg$1x="${x - l / 2}" y="${y - l / 2}" width="${l}" height="${l}"`);
  return ombra + (pezzo(q[0], x, y, l, q[1]) || (EM[q[0]] ? cosa(EM[q[0]]).replace(/^<svg class="og"([^>]*?)width="[^"]*" height="[^"]*"/, `<svg$1x="${x - l / 2}" y="${y - l / 2}" width="${l}" height="${l}"`).replaceAll(COSE[EM[q[0]]][1], q[1]) : ''));
}
const POSTI = { 1: [[100, 76, 112]], 2: [[56, 78, 84], [145, 78, 84]], 3: [[38, 82, 62], [100, 74, 66], [163, 82, 62]], 4: [[30, 80, 46], [77, 74, 46], [124, 80, 46], [170, 74, 46]] };
const memo = new Map();
export function quadro(s, nome = '') {
  const k = s + '|' + nome; if (memo.has(k)) return memo.get(k); const [lu, ...W] = s.split(' '), P = POSTI[Math.min(4, W.length)] || [], seme = [...s].reduce((a, c) => a * 31 + c.charCodeAt(0) & 65535, 7);
  const h = `<svg class="dq-q" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" ${nome ? `role="img" aria-label="${nome}"` : 'aria-hidden="true"'}>${fondo(lu)}${W.slice(0, 4).map((w, i) => uno(w, ...P[i], seme + i * 3)).join('')}</svg>`; if (memo.size > 60) memo.clear(); memo.set(k, h); return h;
}
export const luoghi = Object.keys(L);
