// Persone sedute attorno a un tavolo. Chi gioca sta in basso; gli altri sul bordo, nell'ordine in cui tocca a loro.
import { cartone } from './ritratti.js';
import { esc } from './tavolo.js';
const T = (seme, f, eta, tr) => ({ seme, f, eta, tr: { ex: '', ...tr } });
const GENTE = {
  Rosa: T(11, true, 61, { v: 2, sk: 1, forma: 'tonda', cap: 'chignon', ca: '#c3c0ba', le: 'mezzi', bo: 'sorriso', ex: 'orecchini', ab: '#c2473c', sf: '#f3d7a6' }),
  Bruno: T(12, false, 54, { v: 1, sk: 2, forma: 'quadra', cap: 'calvo', ba: 'piena', ca: '#3b2619', le: '', bo: 'dritta', ab: '#3f8f63', sf: '#cfe6c2' }),
  Elsa: T(13, true, 34, { v: 0, sk: 0, forma: 'lunga', cap: 'lunghi', ca: '#b4481f', le: '', bo: 'piena', ab: '#2f8f98', sf: '#bfe0e6' }),
  Dino: T(14, false, 70, { v: 2, sk: 2, forma: 'punta', cap: 'corona', ca: '#e6e4df', ba: 'baffi', le: 'tondi', bo: 'storta', ab: '#4a4f5c', sf: '#d6cdee' }),
  Carla: T(15, true, 45, { v: 0, sk: 3, forma: 'larga', cap: 'caschetto', ca: '#1d1714', le: 'quadri', bo: 'sorriso', ab: '#e0a53a', sf: '#f2c4bd' }),
  Nando: T(16, false, 41, { v: 0, sk: 3, forma: 'tonda', cap: 'ricci', ca: '#1d1714', ba: 'pizzetto', le: '', bo: 'denti', ab: '#6b5aa8', sf: '#c9d2dc' }),
  Ines: T(17, true, 28, { v: 0, sk: 4, forma: 'punta', cap: 'coda', ca: '#1d1714', le: '', bo: 'denti', ex: 'orecchini', ab: '#3f6fb0', sf: '#f3d7a6' }),
  Tullio: T(18, false, 66, { v: 2, sk: 1, forma: 'larga', cap: 'riga', ca: '#c3c0ba', ba: '', le: 'quadri', bo: 'dritta', ab: '#8a4a2c', sf: '#bfe0e6' }),
  Marta: T(19, true, 52, { v: 1, sk: 1, forma: 'quadra', cap: 'corti', ca: '#e0b45c', le: '', bo: 'storta', ab: '#3f8f63', sf: '#d6cdee' }),
  Gino: T(20, false, 30, { v: 0, sk: 2, forma: 'lunga', cap: 'ciuffo', ca: '#6a4122', ba: '', le: '', bo: 'sorriso', ab: '#c2473c', sf: '#cfe6c2' }),
};
const cart = p => cartone(p);
// umori: ciglia [alza, inclina] sinistro e destro, bocca, sguardo proprio
export const UM = {
  neutro: {}, sicuro: { so: [[3, 0], [3, 0]], bo: 'sorriso' }, pensa: { so: [[1, .5], [5, 0]], bo: 'stretta', gx: .7, gy: -.8 }, sotto: { so: [[0, 0], [0, 0]], gy: 1 },
  crede: { so: [[5, -.3], [5, -.3]], bo: 'sorriso' }, incerto: { so: [[9, -.7], [2, .5]], bo: 'stretta' }, dubita: { so: [[-3, 1.1], [-3, 1.1]], bo: 'giu' }, male: { so: [[5, -1.1], [5, -1.1]], bo: 'giu', gy: .8 }, stupore: { so: [[13, 0], [13, 0]], bo: 'o' }, ride: { so: [[7, 0], [7, 0]], bo: 'ride' }, ghigno: { so: [[9, 0], [0, .6]], bo: 'ghigno' },
};
// u: umore, uno di quelli sopra
export const faccia = (n, u) => cart({ es: UM[u], ...(GENTE[n] || { seme: [...n].reduce((a, c) => a * 31 + c.charCodeAt(0) & 65535, 7), f: /a$/.test(n), eta: 45 }) });
// colore proprio di ognuno, schiarito quanto basta per scriverci il nome su fondo scuro
const COLP = { Rosa: '#ff9a8c', Bruno: '#7fd6a3', Elsa: '#6fd3dd', Dino: '#c3b6f2', Carla: '#ffc766', Nando: '#b6a3ff', Ines: '#8dbcff', Tullio: '#e8a37f', Marta: '#a5e07a', Gino: '#ff9fc4' }, ALTRI = Object.values(COLP);
// un gioco con persone sue dà a ognuna un colore: tinge({ Nome: '#…' })
export const tinge = o => Object.assign(COLP, o);
export const coloreDi = n => COLP[n] || ALTRI[[...String(n)].reduce((a, c) => a + c.charCodeAt(0), 0) % ALTRI.length];
// punti sul bordo, in percentuale, dal primo alla sinistra di chi gioca e poi in senso orario
export const POSTI = { 1: [[50, 0]], 2: [[17, 10], [83, 10]], 3: [[11, 31], [50, 0], [89, 31]], 4: [[11, 41], [28, 3], [72, 3], [89, 41]], 5: [[11, 50], [17, 14], [50, 0], [83, 14], [89, 50]] };
// P: [{ n nome, d riga sotto, t tocca a lui, via spento, sotto html davanti a lui, id, f ritratto }]
// o: h altezza css, anti = si gira in senso antiorario (il prossimo sta a destra), mio = html davanti a chi gioca, bordo = colore del bordo, alto = le persone stanno sul lato alto e il resto scorre sotto
const sedia = ([p, [x, y], i]) => `<div data-sd="${p.sd ?? i + 1}" class="sd ${p.t ? 'tocca' : ''} ${p.via ? 'via' : ''}" ${p.id ? `id="${p.id}"` : ''} style="--pc:${coloreDi(p.n)};left:${x}%;top:${y}%"><span class="fa">${p.f || faccia(p.n, p.u)}</span><b>${esc(p.n)}</b><span class="de">${p.d || ''}</span></div>`;
const ALTO = { 0: [], 4: [[13, 4], [38, 0], [62, 0], [87, 4]], 1: [[50, 0]], 2: [[22, 0], [78, 0]], 3: [[16, 0], [50, 0], [84, 0]] };
export const inAlto = P => P.map((p, i) => sedia([p, ALTO[P.length][i], i])).join('');
export function tondo(P, centro, o = {}) {
  const n = P.length, pos = o.alto ? ALTO[n] : POSTI[n], L = P.map((p, i) => [p, pos[o.anti ? n - 1 - i : i], i]);
  if (o.alto) return `<div class="tondo lungo" style="${o.bordo ? `--bo:${o.bordo};` : ''}">${L.map(sedia).join('')}<div class="piano">${centro}</div></div>`;
  // davanti a ognuno: un punto tra il posto e il centro
  const dav = ([p, [x, y]]) => p.sotto ? `<div class="dav" style="left:${x + (50 - x) * (o.kx ?? (y < 5 ? .64 : .42))}%;top:${n === 1 ? 33 : y + (54 - y) * (y < 5 ? .62 : .3) + 6}%">${p.sotto}</div>` : '';
  return `<div class="tondo" style="height:${o.h || 'clamp(300px,calc(var(--pieno,100dvh)*.47),400px)'};${o.bordo ? `--bo:${o.bordo};` : ''}"><div class="piano"></div>${L.map(dav).join('')}<div class="cen" style="top:${o.cy ?? 58}%">${centro}</div>${o.mio ? `<div class="dav" style="left:50%;top:86%">${o.mio}</div>` : ''}${L.map(sedia).join('')}</div>`;
}
