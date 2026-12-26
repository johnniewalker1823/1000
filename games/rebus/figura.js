// La scena: figura disegnata (o provvisoria), lettere sopra, luce su un oggetto alla volta, ingrandimento con le dita.
import '../../js/illustra.js'; import { TR } from '../../js/tracciati.js'; import { cosa } from '../../js/cose.js';
import { COSE } from './dati.js'; import { FIGURE } from './posti.js';
export const L = 400, H = 300, CARTA = '#f3ead6', INCH = '#1c1712';
export const voce = (r, w) => r.c?.[w] || COSE[w];
// riquadri [x, y, largo, alto] da 0 a 1: uno per chiave, e nei rebus di relazione anche quello della cosa
export function riquadri(r) {
  const p = r.p || FIGURE[r.id]?.p; if (p) return p; const n = r.k.length, w = n === 1 ? .5 : n === 2 ? .42 : .3;
  return r.k.map((k, i) => { const cx = (i + .5) / n, b = [cx - w / 2, n === 3 && i === 1 ? .16 : .22, w, .6]; return k[3] && k[2] ? { s: [.08, .2, .38, .66], o: [.55, .24, .38, .6] } : b; });
}
const chi = b => b.s || b;
// dove vanno le lettere: prima della cosa a sinistra, dopo la cosa a destra; chi fa qualcosa in più persone ha una lettera a testa
export function lettere(r) {
  const B = riquadri(r), G = FIGURE[r.id]?.g, fuori = [], lim = (x, n) => Math.min(L - 8 - n * 11, Math.max(8 + n * 11, x));
  r.k.forEach((k, i) => {
    const b = chi(B[i]), y = (b[1] + b[3] * .42) * H, cx = (b[0] + b[2] / 2) * L, w = b[2] * L, fx = (x, t, a, y2 = y) => fuori.push({ i, t, a, x: lim(x, t.length), y: Math.min(H - 14, Math.max(26, y2)) });
    if (k[3]) {
      if (/no$/.test(k[1]) && k[0].length > 1 && !k[2]) [...k[0]].forEach((c, j) => fx(b[0] * L + w * (j + .5) / k[0].length, c, 'p')); else fx(cx, k[0], 'p');
      if (k[2]) { const o = B[i].o || b; fx((o[0] + o[2] / 2) * L, k[2], 'd', (o[1] + o[3] * .45) * H); }
    } else if (!k[0] && !k[2]) fx(cx, '✱', 'a');
    else { const s = Math.max(w * .27, 24); if (k[0]) fx(cx - s, k[0], 'p'); if (k[2]) fx(cx + s, k[2], 'd'); }
  });
  if (G) G.forEach((g, j) => { if (g && fuori[j]) { fuori[j].x = g[0] * L; fuori[j].y = g[1] * H; } }); return fuori;
}
// disegni miei per ciò che non c'è fra i pezzi comuni
const PERA = 'M256 40c-14 0-22 20-18 48c-40 8-62 48-66 104c-4 44-72 78-72 156c0 76 66 124 156 124s156-48 156-124c0-78-68-112-72-156c-4-54-26-94-62-104c-2-20 2-34 10-42z', TIMONE = 'M242 20h28v62a176 176 0 0 1 95 40l44-44l20 20l-44 44a176 176 0 0 1 40 95h62v38h-62a176 176 0 0 1-40 95l44 44l-20 20l-44-44a176 176 0 0 1-95 40v62h-28v-62a176 176 0 0 1-95-40l-44 44l-20-20l44-44a176 176 0 0 1-40-95H25v-38h62a176 176 0 0 1 40-95l-44-44l20-20l44 44a176 176 0 0 1 95-40zm-10 100a138 138 0 0 0-62 26l62 62zm48 0v88l62-62a138 138 0 0 0-62-26zM146 170a138 138 0 0 0-26 62h88zm220 0l-62 62h88a138 138 0 0 0-26-62zM120 280a138 138 0 0 0 26 62l62-62zm184 0l62 62a138 138 0 0 0 26-62zM232 304l-62 62a138 138 0 0 0 62 26zm48 0v88a138 138 0 0 0 62-26z', LIRA = 'M120 40c30 0 52 24 52 60c0 60-60 90-60 170c0 90 60 150 144 150s144-60 144-150c0-80-60-110-60-170c0-36 22-60 52-60v-24c-60 0-88 40-88 90h-96c0-50-28-90-88-90zm92 104h88c10 54 56 80 56 130c0 60-40 106-100 106s-100-46-100-106c0-50 46-76 56-130zm16 30h12v180h-12zm28 0h12v180h-12zm28 0h12v180h-12z', OBOE = 'M400 28l24 24l-60 74l22 22l-16 16l-12-10l-196 216l34 34l-60 80l-76-76l80-60l34 34l198-214l-10-12l16-16l12 12zM250 236a12 12 0 1 0 .1 0zM214 276a12 12 0 1 0 .1 0zM290 196a12 12 0 1 0 .1 0z';
const MIEI = { pera: PERA, pere: PERA, timoni: TIMONE, lire: LIRA, oboe: OBOE }, OG = { cesta: '🧺', latte: '🍶', granchi: '🦀', lana: '🧶', rosa: '🌹', lama: '🗡', ascia: '🪓', isola: '🏝' };
let n = 0;
export function provvisoria(w, v) { // un oggetto solo, a inchiostro e tratteggio, in un quadrato di 512
  const d = MIEI[w] || TR[v?.[3]], id = 'rbt' + n++, t = `<defs><pattern id="${id}" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="13" height="13" fill="#cdbf9f"/><path d="M0 3h13" stroke="${INCH}" stroke-width="3.4"/></pattern></defs>`;
  if (!d && OG[w]) return `<svg x="0" y="0" width="512" height="512">${cosa(OG[w], '512')}</svg>`.replace('class="og"', 'class="og" style="filter:grayscale(1) sepia(.35)"');
  return `${t}<ellipse cx="256" cy="490" rx="210" ry="20" fill="${INCH}" opacity=".22"/><path d="${d || TR.uncertainty}" fill="url(#${id})" stroke="${INCH}" stroke-width="15" paint-order="stroke" stroke-linejoin="round"/>`;
}
const sfondo = () => `<rect width="${L}" height="${H}" fill="${CARTA}"/><path d="M0 214q90-16 190-6t210-8v100H0z" fill="#dccfb0"/><g stroke="#8d7a57" stroke-width="1" opacity=".7">${Array.from({ length: 34 }, (_, i) => `<path d="M${i * 37 % 400} ${226 + i * 29 % 66}h${12 + i * 7 % 26}"/>`).join('')}</g>`;
const persone = (k, b) => { const n = /no$/.test(k[1]) && !k[2] ? k[0].length : 1; return Array.from({ length: n }, (_, j) => [n > 1 ? [b[0] + b[2] * j / n - .04, b[1], b[2] / n + .08, b[3]] : b, 'person']); };
const finta = r => { const B = riquadri(r); return `<svg viewBox="0 0 ${L} ${H}" preserveAspectRatio="xMidYMid slice">${sfondo()}${r.k.map((k, i) => (k[3] ? [...persone(k, B[i].s || B[i]), ...(B[i].o ? [[B[i].o, k[3].fig || 'uncertainty']] : [])] : [[B[i], voce(r, k[1])?.[3]]]).map(([b, f]) => { const l = Math.min(b[2] * L, b[3] * H), x = (b[0] + b[2] / 2) * L - l / 2, y = (b[1] + b[3]) * H - l; return `<g transform="translate(${x} ${y}) scale(${l / 512})">${provvisoria(k[3] ? '' : k[1], [, , , f])}</g>`; }).join('')).join('')}</svg>`; };
export const src = r => r.fig ? r.fig : FIGURE[r.id] ? new URL(`./figure/${r.id}.webp`, import.meta.url).href : '';
export const disegno = (r, pigra) => { const u = src(r); return u ? `<img src="${u}" alt="" ${pigra ? 'loading="lazy"' : ''} draggable="false">` : finta(r); };
export const scritte = r => lettere(r).map(g => `<text x="${g.x.toFixed(1)}" y="${g.y.toFixed(1)}" data-i="${g.i}" class="rb-g ${g.a === 'a' ? 'rb-as' : ''}">${g.t}</text>`).join('');
// la scena viva: un elemento solo che resta mentre la pagina si ridisegna
export class Scena {
  constructor(r, tocca) {
    this.r = r; this.B = riquadri(r); this.z = 1; this.x = this.y = 0; this.p = new Map(); this.tocca = tocca;
    const e = this.el = document.createElement('div'); e.className = 'rb-sc'; e.innerHTML = `<div class="rb-w">${disegno(r)}<svg viewBox="0 0 ${L} ${H}" class="rb-ov"><path class="rb-buio"/><ellipse class="rb-an"/>${scritte(r)}</svg></div>`; this.w = e.firstChild; this.q('img')?.addEventListener('error', () => { const i = this.q('img'); if (i) i.outerHTML = finta(r); });
    e.onpointerdown = v => { e.setPointerCapture?.(v.pointerId); this.p.set(v.pointerId, [v.clientX, v.clientY]); this.w.style.transition = 'none'; this.g = this.p.size === 1 ? { x: v.clientX, y: v.clientY, t: performance.now(), m: 0 } : null; this.base(); };
    e.onpointermove = v => { if (!this.p.has(v.pointerId)) return; this.p.set(v.pointerId, [v.clientX, v.clientY]); const c = this.centro(); if (this.g) this.g.m = Math.max(this.g.m, Math.hypot(v.clientX - this.g.x, v.clientY - this.g.y)); const b = this.b0; if (this.p.size > 1 && b.d) { const z = Math.min(4, Math.max(1, b.z * c.d / b.d)), R = e.getBoundingClientRect(), mx = b.x - R.left, my = b.y - R.top; this.x = c.x - R.left - (mx - b.ox) * z / b.z; this.y = c.y - R.top - (my - b.oy) * z / b.z; this.z = z; this.metti(); } else if (this.z > 1) { this.x = b.ox + c.x - b.x; this.y = b.oy + c.y - b.y; this.metti(); } };
    const su = v => { if (!this.p.delete(v.pointerId)) return; const g = this.g; this.g = null; if (this.p.size) return this.base(); this.w.style.transition = ''; if (v.type === 'pointerup' && g && g.m < 10 && performance.now() - g.t < 450) { const t = performance.now(); if (t - (this.ult || 0) < 320) { this.ult = 0; this.doppio(v.clientX, v.clientY); } else { this.ult = t; this.tocca?.(this.vicina(v.clientX, v.clientY)); } } }; e.onpointerup = su; e.onpointercancel = su;
  }
  q(s) { return this.el.querySelector(s); }
  centro() { const P = [...this.p.values()], x = P.reduce((a, p) => a + p[0], 0) / P.length, y = P.reduce((a, p) => a + p[1], 0) / P.length; return { x, y, d: P.length > 1 ? Math.hypot(P[0][0] - P[1][0], P[0][1] - P[1][1]) : 0 }; }
  base() { this.b0 = { ...this.centro(), z: this.z, ox: this.x, oy: this.y }; }
  metti() { const W = this.el.clientWidth, h = this.el.clientHeight; this.x = Math.min(0, Math.max(W - W * this.z, this.x)); this.y = Math.min(0, Math.max(h - h * this.z, this.y)); this.w.style.transform = `translate(${this.x}px,${this.y}px) scale(${this.z})`; }
  doppio(cx, cy) { const R = this.el.getBoundingClientRect(); if (this.z > 1.05) { this.z = 1; this.x = this.y = 0; } else { this.z = 2.3; this.x = -(cx - R.left) * 1.3; this.y = -(cy - R.top) * 1.3; } this.metti(); }
  vicina(cx, cy) { const R = this.w.getBoundingClientRect(), x = (cx - R.left) / R.width, y = (cy - R.top) / R.height, d = b => Math.hypot(Math.max(b[0] - x, 0, x - b[0] - b[2]), Math.max(b[1] - y, 0, y - b[1] - b[3])); let m = 0, md = 9; this.B.forEach((b, i) => { const v = Math.min(...(b.s ? [b.s, b.o].filter(Boolean) : [b]).map(d)); if (v < md) { md = v; m = i; } }); return m; }
  // luce: indice della chiave da mettere in evidenza, o null. forte = scurisce il resto e si avvicina
  luce(i, forte) {
    const b = i == null ? null : this.unione(i), an = this.q('.rb-an'), bu = this.q('.rb-buio'); this.el.classList.toggle('acceso', !!b); this.el.classList.toggle('forte', !!b && !!forte); for (const t of this.el.querySelectorAll('.rb-g')) t.classList.toggle('via', !!b && !!forte && +t.dataset.i !== i);
    if (!b) { if (forte !== undefined) { this.z = 1; this.x = this.y = 0; this.metti(); } return; }
    const cx = (b[0] + b[2] / 2) * L, cy = (b[1] + b[3] / 2) * H, rx = b[2] / 2 * L * 1.18 + 6, ry = b[3] / 2 * H * 1.18 + 6; for (const [k, v] of Object.entries({ cx, cy, rx, ry })) an.setAttribute(k, v); bu.setAttribute('d', `M-9 -9H${L + 9}V${H + 9}H-9zM${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`);
    if (forte) { const W = this.el.clientWidth, h = this.el.clientHeight; this.z = Math.min(1.7, Math.max(1, .8 / Math.max(b[2], b[3]))); this.x = W / 2 - cx / L * W * this.z; this.y = h / 2 - cy / H * h * this.z; this.metti(); }
  }
  unione(i) { const b = this.B[i]; if (!b.s) return b; if (!b.o) return b.s; const x = Math.min(b.s[0], b.o[0]), y = Math.min(b.s[1], b.o[1]); return [x, y, Math.max(b.s[0] + b.s[2], b.o[0] + b.o[2]) - x, Math.max(b.s[1] + b.s[3], b.o[1] + b.o[3]) - y]; }
}
