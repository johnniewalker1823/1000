// Il paese visto da lontano, le case, la gente e la nebbia che copre tutto finché non si sa chi si è.
import { cartone } from '../../js/ritratti.js';
import { UM } from '../../js/seduti.js';
const CI = { valle: ['#9fd0dc', '#f3e2b4', '#7fa85a', '#5f8c48'], porto: ['#8fc4dc', '#f0dcc0', '#8a9a6a', '#6f7f58'], miniera: ['#a9b4c2', '#e6d2bc', '#7d7468', '#5f584f'], altopiano: ['#a8c4dc', '#eef2f4', '#dfe8ea', '#b9c9cf'], fiume: ['#9ad0dc', '#f2e8c4', '#86ab5c', '#648c4c'], duetorri: ['#a4cce0', '#f6dcb8', '#96a662', '#748650'], telai: ['#a3afc0', '#e8cdb4', '#8c8a6c', '#6b6a55'], frontiera: ['#c0cddc', '#f3d6a8', '#a89a5e', '#85784a'], isole: ['#84c8e0', '#f6ecc8', '#a3b06a', '#7f8f55'], palude: ['#a2bcb8', '#e2dcb8', '#7c9468', '#5c7450'] };
const mare = (y, c = '#3f86a4') => `<path d="M0 ${y}h360v40H0z" fill="${c}"/><path d="M12 ${y + 9}h34M88 ${y + 15}h26M190 ${y + 8}h40M286 ${y + 16}h30" stroke="#d8f0f4" stroke-width="2" opacity=".5"/>`;
const PAR = {
  valle: '<g fill="#7a5636"><path d="M58 74h18l4 34H54z" fill="#e0cfa8"/><path d="M54 74l13-14l13 14z"/><path d="M67 72L40 50M67 72L94 50M67 72L42 96M67 72L92 96" stroke="#5a3e28" stroke-width="4"/></g>',
  porto: mare(72) + '<path d="M250 80h54l-8 14h-38z" fill="#7a4a2c"/><path d="M276 80V44l24 32z" fill="#f3ead4"/><path d="M272 80V50l-16 26z" fill="#e4d6b8"/>',
  miniera: '<path d="M20 100L96 26l64 74z" fill="#6c665e"/><path d="M96 26l20 23l-12 6l-14-4l-12 4z" fill="#8c857a"/><path d="M82 100V78q14-16 28 0v22z" fill="#241f1c"/><path d="M80 100V76h32v24" fill="none" stroke="#8a6238" stroke-width="5"/>',
  altopiano: '<path d="M0 90L60 34l44 40l50-52l70 66l46-38l90 42v20H0z" fill="#8fa6b8"/><path d="M60 34l14 13l-10 6l-16-7zM154 22l20 19l-14 9l-22-11zM270 50l14 8l-16 7l-10-5z" fill="#fbfdfd"/>',
  fiume: '<path d="M210 60q-60 14-20 30t-70 34h90q50-16 26-34t16-30z" fill="#4f9ab4"/><path d="M214 66q-40 10-14 22" stroke="#d8f0f4" stroke-width="2" fill="none" opacity=".6"/>',
  duetorri: '<g fill="#e6d3ae"><path d="M88 100V50h20v50z"/><path d="M244 100V44h20v56z"/></g><path d="M84 52l14-24l14 24z" fill="#a8452f"/><path d="M240 46q14-26 28 0z" fill="#3f7f86"/><path d="M95 62h6v10h-6zM251 58h6v10h-6z" fill="#5a4630"/>',
  telai: '<path d="M210 100V58l22-14v14l22-14v14l22-14v14l22-14v56z" fill="#9a5540"/><path d="M304 100V30h11v70z" fill="#7c4333"/><path d="M309 26q16-14 34-8" stroke="#d9d4cc" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/><path d="M220 72h12v10h-12zM246 72h12v10h-12zM272 72h12v10h-12z" fill="#ffd98a"/>',
  frontiera: '<path d="M0 96L70 60l60 26l80-34l70 34l80-22v40H0z" fill="#b48c5c"/><path d="M196 60h26v44h-26z" fill="#8f7f6a"/><path d="M192 60v-8h7v4h6v-4h8v4h6v-4h7v8z" fill="#a3927a"/><path d="M209 52V30l18 6l-18 6" fill="#c2473c" stroke="#4a3a2a" stroke-width="2"/>',
  isole: mare(66, '#3f97ac') + '<path d="M40 76q40-26 84 0zM210 72q30-18 70 0z" fill="#7f9a58"/><path d="M150 84h30l-5 8h-20z" fill="#7a4a2c"/><path d="M164 84V62l14 20z" fill="#f3ead4"/>',
  palude: '<path d="M0 84h360v20H0z" fill="#5f8a86"/><path d="M30 92h50M130 88h60M250 94h70" stroke="#cfe4dc" stroke-width="2" opacity=".5"/><g stroke="#5a6a38" stroke-width="3" fill="none"><path d="M100 100q-2-24-8-34M104 100q2-26 8-38M230 100q-2-20-8-30M234 100q2-20 6-30"/></g>',
};
export const paese = (k, h = 110) => { const [a, b, c, d] = CI[k]; return `<svg viewBox="0 0 360 ${h}" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><linearGradient id="vl${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="360" height="${h}" fill="url(#vl${k})"/><circle cx="318" cy="24" r="13" fill="#fff4cc" opacity=".9"/><path d="M0 84Q80 62 170 80T360 72V${h}H0z" fill="${c}" opacity=".6"/>${PAR[k]}<path d="M0 98Q100 88 200 98T360 96V${h}H0z" fill="${d}"/></svg>`; };
// quattro case, dalla baracca alla casa grande
const T = ['#6f5a48', '#a2543c', '#a8452f', '#7c3a4c'], M = ['#8d7660', '#d8c09a', '#efdfba', '#f4ead2'];
export const casa = (l, i = 0) => { const t = T[l], m = M[l], f = l ? '#ffd98a' : '#3a2e28', o = 'stroke="#2c211c" stroke-width="2" stroke-linejoin="round"';
  const C = [`<path d="M16 62V38l24-9l22 11v22z" fill="${m}" ${o}/><path d="M10 40l30-15l28 16l-3 5l-25-13l-27 12z" fill="${t}" ${o}/><path d="M46 62V46h10v16z" fill="#2c211c"/><path d="M20 44h14M20 52h12" stroke="#5f4d3e" stroke-width="2"/>`,
    `<path d="M14 62V34h48v28z" fill="${m}" ${o}/><path d="M8 36l30-19l30 19z" fill="${t}" ${o}/><path d="M44 62V44h11v18z" fill="#5a3a28" ${o}/><path d="M20 42h12v9H20z" fill="${f}" ${o}/>`,
    `<path d="M10 62V28h56v34z" fill="${m}" ${o}/><path d="M4 30l16-17h36l16 17z" fill="${t}" ${o}/><path d="M50 14V5h8v11z" fill="#8a5a44" ${o}/><path d="M46 62V43h12v19z" fill="#5a3a28" ${o}/><path d="M16 36h10v9H16zM30 36h10v9H30zM16 50h10v7H16z" fill="${f}" ${o}/>`,
    `<path d="M6 62V22h64v40z" fill="${m}" ${o}/><path d="M1 24l15-17h44l15 17z" fill="${t}" ${o}/><path d="M28 24l10-12l10 12z" fill="${m}" ${o}/><path d="M12 28h9v9h-9zM26 28h9v9h-9zM41 28h9v9h-9zM55 28h9v9h-9zM12 44h9v9h-9zM55 44h9v9h-9z" fill="${f}" ${o}/><path d="M32 62V46q6-7 12 0v16z" fill="#5a3a28" ${o}/><path d="M22 7V1h7v6z" fill="#8a5a44" ${o}/>`];
  return `<svg viewBox="0 0 76 64" aria-hidden="true"><ellipse cx="38" cy="62" rx="36" ry="3" fill="#0003"/>${C[l]}</svg>`; };
// la faccia segue come si sta: 0 non ce la fa, 1 tira avanti, 2 sta bene, 3 sta benissimo
const UMO = ['male', 'dubita', 'sicuro', 'ride'], memo = {};
export const volto = (p, st = 2, u) => { const k = p.seme + '/' + (u || st); if (memo[k]) return memo[k]; const b = p.ru === 'b', q = { seme: p.seme, f: p.f, eta: p.eta, es: UM[u || UMO[st]] }; if (b) q.tr = { forma: 'tonda', ba: '', le: '', ex: '', cap: p.f ? 'trecce' : 'ciuffo', ca: ['#3b2619', '#6a4122', '#a9713a'][p.seme % 3] }; else if (p.ru === 'v') q.tr = { ca: '#d8d5cd' }; return memo[k] = cartone(q); };
export const nebbia = '<span class="vl-ne"><i></i><i></i><i></i></span>';
// chi non si conosce ancora: una sagoma
export const sagoma = '<svg viewBox="0 0 60 64" aria-hidden="true"><path d="M10 64q0-24 20-24t20 24z" fill="#8fa3a6"/><circle cx="30" cy="25" r="14" fill="#a9babb"/></svg>';
