// La scacchiera di tutti i giochi di scacchi: disegno, tocchi, trascinamento, mosse che si vedono, chi siede di fronte.
import { Tavolo, bt, esc, clamp, C } from './tavolo.js';
import { Motore, VUOTO, PED, CAV, ALF, TOR, DON, RE, BER, LEG, AMA, GUA, LAN, MURO, INIZIO, NOME, ARTI, casella, da, a, pr, tipo } from './motore.js';
import { esegui } from './pensa.js';
import { viso } from './illustra.js';
import { UM } from './seduti.js';
import { passoLento } from './moti.js';
import { disegna3d, sotto, vista, ALTA, pronta } from './scacchi3d.js';
export * from './motore.js'; export { Tavolo, bt, esc, clamp, C, viso, UM, passoLento };
export const cap = s => s[0].toUpperCase() + s.slice(1);
// ---- pezzi: corpo, righe interne
const BASE = 'M25 88v-6q0-6 7-7h36q7 1 7 7v6z', CAVALLO = 'M33 74C32 62 44 55 45 45C38 48 33 53 27 53C21 52 19 46 21 41L34 25L35 13L45 20C64 20 75 38 72 74z';
const PZ = {
  [PED]: ['M50 22a13.500 13.500 0 0 1 8.500 24h5.500v6h-6c.5 10 3 17 9 23H33c6-6 8.500-13 9-23h-6v-6h5.500A13.500 13.500 0 0 1 50 22z', 'M41 46h18M36 75h28'],
  [CAV]: [CAVALLO, 'M45 45Q52 44 55 36M58 27Q67 42 64 70M27 45l3-1', [38, 31]],
  [ALF]: ['M50 10a5.500 5.500 0 0 1 3.500 9.700C65 28 69 41 62 52h3v6h-6c0 7 2 12 7 17H34c5-5 7-10 7-17h-6v-6h3C31 41 35 28 46.500 19.700A5.500 5.500 0 0 1 50 10z', 'M50 28v15M43 35h14M40 52h20'],
  [TOR]: ['M27 18h11v8h6v-8h12v8h6v-8h11v17l-8 6v26l5 8H30l5-8V41l-8-6z', 'M35 41h30M35 67h30M28 34h44'],
  [DON]: ['M50 13a5 5 0 0 1 3 9l8 20 11-19a5 5 0 1 1 5 2L69 58q-2 8 1 17H30q3-9 1-17L23 25a5 5 0 1 1 5-2l11 19 8-20a5 5 0 0 1 3-9z', 'M32 60q18-6 36 0M31 68q19-5 38 0'],
  [RE]: ['M46 8h8v7h8v8h-8v9c18-10 34 4 26 21-3 7-9 11-10 22H30c-1-11-7-15-10-22-8-17 8-31 26-21v-9h-8v-8h8z', 'M50 34v24M31 62q19-6 38 0M30 69q20-5 40 0'],
  [GUA]: ['M50 14l27 9c2 26-6 43-27 54C29 66 21 49 23 23z', 'M50 24v42M32 38h36'],
  [LAN]: ['M47 77V44H37L50 8l13 36H53v33z', 'M50 18v22M40 50h20'],
};
const COMPOSTI = { [BER]: TOR, [LEG]: ALF, [AMA]: DON };
const tinta = (p, i) => (p > 0 ? ['#fffaf0', '#e2d2b0', '#3a2c1e', '#8a7250'] : ['#4a433f', '#1d1917', '#0c0a09', '#cdbb98'])[i];
function sagoma(g, p, l) { const k = Math.abs(p), q = PZ[COMPOSTI[k] || k], gr = g.createLinearGradient(20, 10, 80, 90); gr.addColorStop(0, tinta(p, 0)); gr.addColorStop(1, tinta(p, 1)); g.save(); g.scale(l / 100, l / 100); g.lineJoin = g.lineCap = 'round'; const c = new Path2D(q[0] + BASE); g.fillStyle = '#0003'; g.beginPath(); g.ellipse(50, 89, 27, 5, 0, 0, 7); g.fill(); if (p < 0) { g.strokeStyle = '#f0e4ca'; g.lineWidth = 5.5; g.stroke(c); } g.strokeStyle = tinta(p, 2); g.lineWidth = p < 0 ? 2.5 : 5; g.stroke(c); g.fillStyle = gr; g.fill(c); g.strokeStyle = tinta(p, 3); g.lineWidth = 2.6; g.stroke(new Path2D(q[1])); if (q[2]) { g.fillStyle = tinta(p, 3); g.beginPath(); g.arc(...q[2], 2.8, 0, 7); g.fill(); }
  if (COMPOSTI[k]) { g.fillStyle = '#ffc233'; g.strokeStyle = '#3a2c1e'; g.lineWidth = 3; g.beginPath(); g.arc(74, 70, 22, 0, 7); g.fill(); g.stroke(); g.translate(50, 47); g.scale(.46, .46); g.fillStyle = '#2a2018'; g.fill(new Path2D(CAVALLO)); } g.restore(); }
const cache = new Map();
export function pezzo(g, p, x, y, l) { const L = Math.max(8, Math.round(l * (globalThis.devicePixelRatio || 1))), k = p + ':' + L; let c = cache.get(k); if (!c) { if (cache.size > 300) cache.clear(); c = document.createElement('canvas'); c.width = c.height = L; sagoma(c.getContext('2d'), p, L); cache.set(k, c); } g.drawImage(c, x, y, l, l); }
let nsv = 0;
export function pezzoSvg(p, l = 28, st = '') { const k = Math.abs(p), q = PZ[COMPOSTI[k] || k], id = 'pz' + nsv++; return `<svg viewBox="6 4 88 88" width="${l}" height="${l}" aria-hidden="true" style="flex:none;${st}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${tinta(p, 0)}"/><stop offset="1" stop-color="${tinta(p, 1)}"/></linearGradient></defs><path d="${q[0]}${BASE}" fill="url(#${id})" stroke="${p > 0 ? tinta(p, 2) : '#f0e4ca'}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/><path d="${q[1]}" fill="none" stroke="${tinta(p, 3)}" stroke-width="2.6" stroke-linecap="round"/>${COMPOSTI[k] ? `<circle cx="74" cy="70" r="21" fill="#ffc233" stroke="#3a2c1e" stroke-width="3"/><path transform="translate(50 47) scale(.46)" d="${CAVALLO}" fill="#2a2018"/>` : ''}</svg>`; }
export const CHIARA = '#ebe0c6', SCURA = '#6d9384';
// disegna una scacchiera ferma o in movimento: o = { b, gira, ult, sel, mete, ev, fr, anim, now, via, cop, coord, y0, x0, r, c }
export function tavola(g, l, o) {
  const R = o.r || 8, K = o.c || 8, u = l / Math.max(R, K), X = s => (o.gira ? K - 1 - ((s & 7) - (o.x0 || 0)) : (s & 7) - (o.x0 || 0)) * u, Y = s => (o.gira ? R - 1 - ((s >> 4) - (o.y0 || 0)) : (s >> 4) - (o.y0 || 0)) * u, b = o.b, now = o.now || 0; g.clearRect(0, 0, l, l);
  const tutte = []; for (let y = 0; y < R; y++) for (let x = 0; x < K; x++) { const s = (y + (o.y0 || 0)) * 16 + x + (o.x0 || 0); if (b[s] !== MURO) tutte.push(s); }
  for (const s of tutte) { const x = X(s), y = Y(s); g.fillStyle = ((s >> 4) + (s & 7)) % 2 ? o.scura || SCURA : o.chiara || CHIARA; g.fillRect(x, y, u + .5, u + .5); if (o.ult?.includes(s)) { g.fillStyle = '#ffc23366'; g.fillRect(x, y, u + .5, u + .5); } const e = o.ev?.[s]; if (e) { g.fillStyle = e; g.fillRect(x, y, u + .5, u + .5); } if (s === o.sel) { g.fillStyle = '#ffc233aa'; g.fillRect(x, y, u + .5, u + .5); } }
  if (o.coord !== false && u > 26) { g.font = `700 ${Math.max(11, u * .24)}px Body,sans-serif`; for (const s of tutte) { const sc = ((s >> 4) + (s & 7)) % 2; g.fillStyle = sc ? '#ebe0c6cc' : '#3f6a5bcc'; if (X(s) < 1) { g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(8 - (s >> 4), X(s) + 2, Y(s) + 2); } if (Y(s) > (R - 1) * u - 1) { g.textAlign = 'right'; g.textBaseline = 'bottom'; g.fillText('abcdefgh'[s & 7], X(s) + u - 2, Y(s) + u - 1); } } }
  o.sotto?.(g, u, X, Y); const inMoto = new Set((o.anim || []).map(z => z.t)); for (const s of tutte) { const p = b[s]; if (!p || inMoto.has(s) || o.via?.has(s) || o.pz === false) continue; const t = o.tras && o.tras.s === s; if (t) continue; g.globalAlpha = o.pal?.[s] ?? 1; const d = o.dim?.[s] || 1; const tr = o.trem?.has(s) ? Math.sin(now * 34 + s) * u * .035 : 0; pezzo(g, p, X(s) + u * (1 - d) / 2 + tr, Y(s) + u * (1 - d) / 2, u * d); g.globalAlpha = 1; }
  o.sopra?.(g, u, X, Y); if (o.mete) for (const s of o.mete) { const x = X(s) + u / 2, y = Y(s) + u / 2; g.fillStyle = g.strokeStyle = '#14352fb8'; g.beginPath(); if (b[s] || s === o.varco) { g.lineWidth = u * .08; g.arc(x, y, u * .43, 0, 7); g.stroke(); } else { g.arc(x, y, u * .15, 0, 7); g.fill(); } }
  for (const z of o.anim || []) { const k = clamp((now - z.t0) / z.d, 0, 1), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; if (z.x && k < 1) { g.globalAlpha = k > .75 ? (1 - k) * 4 : 1; pezzo(g, z.x, X(z.xs), Y(z.xs), u); g.globalAlpha = 1; } const x0 = z.da ? z.da[0] * l : X(z.f), y0 = z.da ? z.da[1] * l : Y(z.f), al = z.salta ? Math.sin(e * Math.PI) * u * .45 : 0, g_ = 1 + Math.sin(e * Math.PI) * .12; pezzo(g, z.p, x0 + (X(z.t) - x0) * e - u * (g_ - 1) / 2, y0 + (Y(z.t) - y0) * e - al - u * (g_ - 1) / 2, u * g_); }
  for (const [f, t, col] of o.fr || []) { const x = X(f) + u / 2, y = Y(f) + u / 2, x2 = X(t) + u / 2, y2 = Y(t) + u / 2, A = Math.atan2(y2 - y, x2 - x), h = u * .36; g.strokeStyle = g.fillStyle = col || '#ff5a3ccc'; g.lineWidth = u * .13; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + Math.cos(A) * u * .2, y + Math.sin(A) * u * .2); g.lineTo(x2 - Math.cos(A) * h * .8, y2 - Math.sin(A) * h * .8); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - Math.cos(A - .5) * h, y2 - Math.sin(A - .5) * h); g.lineTo(x2 - Math.cos(A + .5) * h, y2 - Math.sin(A + .5) * h); g.fill(); }
  if (o.cop) for (const s of tutte) if (o.cop(s)) { const x = X(s), y = Y(s); g.fillStyle = ((s >> 4) + (s & 7)) % 2 ? '#24383a' : '#2c4345'; g.fillRect(x, y, u + .5, u + .5); }
  o.fine?.(g, u, X, Y); if (o.tras) { const q = u * 1.35; pezzo(g, b[o.tras.s], o.tras.x - q / 2, o.tras.y - q * .72, q); }
  if (o.prom) promossi(g, l, u, X, Y, o);
}
function promossi(g, l, u, X, Y, o) { const b = o.b, { s, L } = o.prom, x = clamp(X(s) - u * .2, 0, l - u * 1.4), gi = Y(s) < l / 2; g.fillStyle = '#0a1c1dcc'; g.fillRect(0, 0, l, l); L.forEach((m, i) => { const y = gi ? i * u * 1.4 : l - (i + 1) * u * 1.4; g.fillStyle = i % 2 ? '#fff4da' : CHIARA; g.fillRect(x, y, u * 1.4, u * 1.4); pezzo(g, pr(m) * (b[da(m)] > 0 ? 1 : -1), x + u * .1, y + u * .1, u * 1.2); }); }
// la stessa scacchiera in 3D: il piano è «tavola» senza pezzi, i pezzi li mette scacchi3d. Falso se il telefono non può
let piatta; const facile = k => k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
export function tavola3d(g, l, o) {
  const n = o.r || 8, x0 = o.x0 || 0, y0 = o.y0 || 0, now = o.now || 0, X = s => o.gira ? n - 1 - ((s & 7) - x0) : (s & 7) - x0, Y = s => o.gira ? n - 1 - ((s >> 4) - y0) : (s >> 4) - y0; if (!pronta()) return false; const D = 1024; if (!piatta) { piatta = document.createElement('canvas'); piatta.width = piatta.height = D; } const q = piatta.getContext('2d'), z = D / 400; q.setTransform(z, 0, 0, z, 0, 0); tavola(q, 400, { ...o, pz: false, anim: [], tras: null, prom: null });
  const Z = [], via = new Set((o.anim || []).map(z => z.t)); if (o.pz !== false) for (let i = 0; i < n * n; i++) { const s = (Math.floor(i / n) + y0) * 16 + i % n + x0, p = o.b[s]; if (!p || p === MURO || via.has(s) || o.via?.has(s) || o.cop?.(s) || o.tras?.s === s) continue; Z.push({ p, x: X(s), z: Y(s), a: o.pal?.[s], k: o.dim?.[s], y: s === o.sel ? .16 : 0 }); }
  for (const m of o.anim || []) { const k = clamp((now - m.t0) / m.d, 0, 1), e = facile(k), ax = m.da ? m.da[0] * n : X(m.f), az = m.da ? m.da[1] * n : Y(m.f), dx = X(m.t) - ax, dz = Y(m.t) - az; if (m.x && k < 1) Z.push({ p: m.x, x: X(m.xs), z: Y(m.xs), k: k > .6 ? (1 - k) / .4 : 1 }); if (!(o.cop?.(m.t) && o.cop?.(m.f))) Z.push({ p: m.p, x: ax + dx * e, z: az + dz * e, y: Math.sin(e * Math.PI) * (m.salta ? 1.05 : .16 + (m.x ? .35 : 0)) }); }
  if (o.tras) { const [c, r] = o.tras.w; Z.push({ p: o.b[o.tras.s], x: c, z: r, y: .45, k: 1.08 }); } if (!disegna3d(g, l, n, piatta, Z)) return false; if (o.prom) promossi(g, l, l / n, s => X(s) * l / n, s => Y(s) * l / n, o); return true;
}
// ---- pensiero fuori dalla pagina
let lav, nid = 0; const att = new Map();
export function pensa(q) { return new Promise(ok => { if (lav === undefined) { try { lav = new Worker(new URL('./pensa.js', import.meta.url), { type: 'module' }); lav.onmessage = e => { att.get(e.data.id)?.[0](e.data.r); att.delete(e.data.id); }; lav.onerror = e => { e.preventDefault?.(); lav = null; for (const [f, q] of att.values()) f(esegui(q)); att.clear(); }; } catch { lav = null; } } if (!lav) return setTimeout(() => ok(esegui({ ...q, o: { ...q.o, ms: Math.min(q.o?.ms || 300, 300) } })), 30); const id = ++nid; att.set(id, [ok, q]); lav.postMessage({ ...q, id }); }); }
export class Scacchiera extends Tavolo {
  constructor(api) {
    super(api); this.el.classList.add('scacchi'); this.tela = document.createElement('canvas'); this.tela.className = 'scx-t'; this.tv = { gira: false, ev: {}, fr: [], anim: [], ult: null, sel: -1, L: [] }; this.gn = 0;
    const P = e => { const r = this.tela.getBoundingClientRect(), z = r.width / this.lt; return [(e.clientX - r.left) / z, (e.clientY - r.top) / z]; }; this.tela.addEventListener('pointerdown', e => { e.preventDefault(); if (this.over || this.api.pausa) return; const [x, y] = P(e), s = this.dove(x, y); if (this.tv.prom) return this.sceltaProm(x, y); if (s < 0) return; if (this.tocco?.(s, e)) return; this.premi(s, x, y, e); });
    this.tela.addEventListener('pointermove', e => { const v = this.tv; if (!v.pr || e.pointerId !== v.pr.id) return; const [x, y] = P(e); if (v.tras || Math.hypot(x - v.pr.x, y - v.pr.y) > 9) { v.tras = { s: v.pr.s, x, y }; this.ridis(); } });
    const su = e => { const v = this.tv, q = v.pr; if (!q || e.pointerId !== q.id) return; v.pr = null; if (v.tras) { const [x, y] = P(e), s = this.dove(x, y); v.tras = null; if (s !== q.s && s >= 0) this.prova(q.s, s, true); this.ridis(); } else if (q.era) { v.sel = -1; this.ridis(); } }; this.tela.addEventListener('pointerup', su); this.tela.addEventListener('pointercancel', e => { this.tv.pr = this.tv.tras = null; this.ridis(); });
    this.gira_ = () => this.misura(); addEventListener('resize', this.gira_);
  }
  stop() { removeEventListener('resize', this.gira_); this.gn++; super.stop(); }
  ferme() { }
  // la pagina: sopra chi sta di fronte, in mezzo la scacchiera, sotto il resto; in orizzontale la scacchiera sta a sinistra
  campo(su, giu, o = {}) { return `<div class="scx${o.c ? ' ' + o.c : ''}"><div class="scx-a">${su}</div><div class="scx-b" ${o.b ? `style="${o.b}"` : ''}><div class="scx-q"></div></div><div class="scx-c">${giu}</div></div>`; }
  dopo() { const q = this.el.querySelector('.scx-q'); if (q) {  q.classList.toggle('tre', !!this.tre); q.append(this.tela); this.misura(); } }
  misura() { const l = this.tela.parentElement?.clientWidth; if (!l) return; const d = Math.min(3, devicePixelRatio || 1), h = Math.round(l * d * this.dim()[3] / Math.max(this.dim()[2], this.dim()[3])); this.lt = l; if (this.tela.width !== Math.round(l * d) || this.tela.height !== h) { this.tela.width = Math.round(l * d); this.tela.height = h; } this.ridis(); }
  ridis() { this.sporco = true; }
  // in 3D solo se scelto dalle opzioni, e solo quando si vede una scacchiera quadrata
  get tre() { const [, , K, R] = this.dim(); return this.api.opt.vista === '3d' && K === R && !this.senza3d; }
  dim() { return this.tv.dimt || [0, 0, 8, 8]; }
  dove(x, y) { if (this.tre) return this.dove3(x, y); const [x0, y0, K, R] = this.dim(), u = this.lt / Math.max(K, R); let c = Math.floor(x / u), r = Math.floor(y / u); if (c < 0 || r < 0 || c >= K || r >= R) return -1; if (this.tv.gira) { c = K - 1 - c; r = R - 1 - r; } return (r + y0) * 16 + c + x0; }
  // in 3D un pezzo alto copre la casella dietro: si guarda che cosa ha senso toccare
  dove3(x, y) { const v = this.tv, [x0, y0, n] = this.dim(), S = p => p ? ((v.gira ? n - 1 - p[1] : p[1]) + y0) * 16 + (v.gira ? n - 1 - p[0] : p[0]) + x0 : -1, [c, z] = sotto(x / this.lt, y / this.lt, n, (i, j) => { const s = S([i, j]), p = v.b?.[s]; return p && p !== MURO && !v.cop?.(s) ? ALTA[Math.abs(p)] || 1 : 0; }), a1 = S(c), a2 = S(z); if (a2 < 0 || a1 === a2) return a1; const M = this.mete(); if (v.tras || M?.length) { if (M?.includes(a1)) return a1; if (M?.includes(a2) || v.tras) return v.tras ? a1 : a2; } return a2; }
  // mosse che chi gioca può fare adesso: this.tv.L
  premi(s, x, y, e) { const v = this.tv, mie = v.L.filter(m => da(m) === s && tipo(m) !== 5); if (v.sel >= 0 && s !== v.sel && this.prova(v.sel, s)) return; if (mie.length) { const era = v.sel === s; v.sel = s; v.mano = 0; v.pr = { s, x, y, id: e.pointerId, era }; try { this.tela.setPointerCapture(e.pointerId); } catch { } } else { if (v.sel >= 0 || v.mano) { v.sel = -1; v.mano = 0; } else this.vuota?.(s); } this.ridis(); }
  prova(f, t, tr) { const v = this.tv, L = v.L.filter(m => da(m) === f && a(m) === t && tipo(m) !== 5); if (!L.length) return false; if (L.length > 1) { v.prom = { s: t, L, tr }; this.ridis(); return true; } v.sel = -1; this.scelta(L[0], tr); return true; }
  sceltaProm(x, y) { const v = this.tv, { s, L, tr } = v.prom, u = this.lt / Math.max(this.dim()[2], this.dim()[3]), [, y0, , R] = this.dim(), r = (s >> 4) - y0, gi = (v.gira ? R - 1 - r : r) < R / 2, i = Math.floor((gi ? y : this.lt - y) / (u * 1.4)); v.prom = null; v.sel = -1; this.ridis(); if (L[i]) this.scelta(L[i], tr); }
  mete() { const v = this.tv; if (v.mano) return v.L.filter(m => tipo(m) === 5 && da(m) === v.mano).map(a); return v.sel >= 0 ? v.L.filter(m => da(m) === v.sel && tipo(m) !== 5).map(a) : null; }
  // fa vedere la mossa sulla scacchiera e poi chiama fatto()
  anima(M, m, fatto, o = {}) {
    const v = this.tv, f = da(m), t = a(m), k = tipo(m), w = M.t, d = o.subito ? .001 : (o.d ?? .3) * (.62 + passoLento() * .38), A = []; const b0 = M.b.slice(), x = k === 2 ? b0[t + 16 * w] : b0[t]; if (k === 5) A.push({ p: f * w, da: o.da || [.45, v.gira === w > 0 ? 0 : .9], f: t, t, d, t0: this.now }); else A.push({ p: b0[f], f, t, x, xs: k === 2 ? t + 16 * w : t, d: d + Math.min(.22, Math.hypot((f & 7) - (t & 7), (f >> 4) - (t >> 4)) * .035) * (o.subito ? 0 : 1), t0: this.now, salta: Math.abs(b0[f]) === CAV });
    if (k === 3) A.push({ p: TOR * w, f: t + 1, t: t - 1, d: d + .1, t0: this.now }); if (k === 4) A.push({ p: TOR * w, f: t - 2, t: t + 1, d: d + .1, t0: this.now }); M.fa(m); v.b = M.b; v.ult = k === 5 ? [t] : [f, t]; v.sel = -1; v.mano = 0; v.fr = []; v.ev = {}; v.anim = [...v.anim, ...A]; this.ridis(); const g = this.gn; this.inMoto = true; this.after(A[0].d + .02, () => { this.inMoto = v.anim.some(z => !A.includes(z)); v.anim = v.anim.filter(z => !A.includes(z)); if (g !== this.gn || this.over) return; if (!o.muto) this.tocca_(x); this.ridis(); fatto?.(x); });
  }
  tocca_(x) { this.play('kick', 0, 0, .1, x ? .55 : .3); this.play('hat', 0, 0, .05, x ? .5 : .28); }
  tempo(now) { this.passo_?.(now); if (this.tv.anim.length || this.sporco || this.vivo) { this.sporco = false; if (!this.lt || !this.tela.isConnected) return; const g = this.tela.getContext('2d'), d = this.tela.width / this.lt; g.setTransform(d, 0, 0, d, 0, 0); const v = this.tv, [x0, y0, c, r] = this.dim(); if (v.b) { const o = { ...v, now, mete: this.mete(), x0, y0, c, r }; if (this.tre) { if (v.tras) { const p = vista(c).piano(v.tras.x / this.lt, (v.tras.y - this.lt * .035) / this.lt); o.tras = { ...v.tras, w: [clamp(p[0] + c / 2 - .5, -.6, c - .4), clamp(p[1] + c / 2 - .5, -.6, c - .4)] }; } if (tavola3d(g, this.lt, o)) return; this.senza3d = true; } tavola(g, this.lt, { ...o, tras: v.tras }); } } }
  // striscia di una persona: volto, nome, riga sotto, a destra orologio o altro
  striscia(n, o = {}) { return `<div class="scx-p ${o.t ? 'tocca' : ''}">${o.v || viso(n, o.l || 46, { es: UM[o.u] || {}, f: o.f, eta: o.eta })}<span class="scx-n"><b>${esc(n)}</b><span class="dim">${o.d || '&nbsp;'}</span></span>${o.x || ''}</div>`; }
  presi(b0, b, w) { const c = q => { const n = Array(12).fill(0); for (let s = 0; s < 128; s++) if (!(s & 0x88) && b[s] && b[s] !== MURO && q(b[s])) n[Math.abs(b[s])]++; return n; }, A = (() => { const M = b0, n = Array(12).fill(0); for (let s = 0; s < 128; s++) if (!(s & 0x88) && M[s] && M[s] !== MURO && Math.sign(M[s]) === -w) n[Math.abs(M[s])]++; return n; })(), B = c(p => Math.sign(p) === -w); let h = ''; for (const k of [DON, AMA, BER, LEG, TOR, ALF, CAV, GUA, LAN, PED]) for (let i = 0; i < A[k] - B[k]; i++) h += pezzoSvg(-w * k, 19, 'margin-right:-6px'); return `<span class="scx-m">${h}</span>`; }
  // il giocatore automatico: muove se può, altrimenti preme un tasto
  passo() { if (this.inMoto) return; if (this.tv.L.length) { const m = this.bot_?.(this.tv.L) ?? this.tv.L[Math.floor(Math.random() * this.tv.L.length)]; this.tv.prom = null; return this.scelta(m); } super.passo(); }
}
// Partita intera contro il telefono. Stato: { f0, H, lato, fin }
export class Partita extends Scacchiera {
  avvia() { const v = !this.api.nuova && this.api.load(this.chiave); if (v) { this.s = v; this.ripresa = true; } else this.s = this.nuova(); if (this.s.H) this.apri(); this.disegna(); }
  comincia(o = {}) { return { f0: INIZIO, H: [], lato: 1, fin: null, ...o }; }
  apri() { const s = this.s; if (!s?.H) return; this.gn++; this.inMoto = false; this.q = []; this.M = new Motore(s.f0, this.oMot?.() || {}); this.b0 = this.M.b.slice(); for (const m of s.H) this.M.fa(m); const v = this.tv; v.b = this.M.b; v.gira = s.lato < 0; const u = s.H.at(-1); v.ult = u ? tipo(u) === 5 ? [a(u)] : [da(u), a(u)] : null; v.anim = []; v.fr = []; v.ev = {}; v.sel = -1; this.turno(); }
  get mio() { return this.M.t === this.s.lato; }
  turno() {
    const s = this.s, v = this.tv; v.L = []; if (s.fin) return; const L = this.M.mosse(); this.LL = L; if (this.mio) { v.L = this.limita ? this.limita(L) : L; this.tuoTurno?.(); } else { const g = this.gn, t0 = this.now, H = [...s.H]; this.pensando = true; this.sceglie(H).then(m => this.after(0, () => { if (g !== this.gn || this.over || s.fin || !this.pensando) return; this.after(Math.max(0, this.attesa() - (this.now - t0)), () => { if (g !== this.gn || this.over || s.fin) return; this.pensando = false; if (!L.includes(m)) m = L[0]; this.gioca_(m); }); })); } this.ridis();
  }
  attesa() { return .35 + passoLento() * .4; }
  sceglie(H) { return pensa({ k: 'scegli', f: this.s.f0, H, o: this.forza(), st: this.stile?.() }); }
  scelta(m, tr) { this.tv.L = []; this.gioca_(m, { subito: tr }); }
  gioca_(m, o = {}) { const s = this.s, chi = this.M.t, sc = this.M.scrivi(m, this.LL); (s.N ||= []).push(sc); s.H.push(m); this.primaDi?.(m, chi); this.anima(this.M, m, x => { const e = this.esito_ ? this.esito_() : this.M.esito(), sotto = !this.M.libero && this.M.scacco(); if (sotto && !e) this.play('pluck', 79, 0, .15, .4); this.fatta?.(m, chi, x); if (e) this.chiudi(e === 'matto' || e === 're' ? chi : 0, e); else this.turno(); this.salva(); this.disegna(); }, o); this.salva(); this.disegna(); }
  // chi = 1, -1 (vince il bianco, il nero) oppure 0
  chiudi(chi, come) { const s = this.s; if (s.fin) return; s.fin = { v: chi === 0 ? 0 : chi === s.lato ? 1 : -1, come }; this.tv.L = []; this.suono(s.fin.v > 0 ? 'vinci' : s.fin.v < 0 ? 'no' : 'si'); this.finita?.(); }
  a_resa() { const s = this.s; if (s.resa) { this.gn++; this.pensando = false; this.chiudi(-s.lato, 'resa'); s.resa = 0; } else { s.resa = 1; } }
  a_nonresa() { this.s.resa = 0; }
  a_indietro() { const s = this.s; if (s.fin || this.inMoto || s.H.length < 2) return; const n = this.mio ? 2 : 1; s.H.splice(-n); s.N?.splice(-n); s.tolte = (s.tolte || 0) + 1; this.pensando = false; this.apri(); }
  // ultime mosse scritte
  mosseScritte(n = 6) { const N = this.s.N || [], i0 = Math.max(0, N.length - n); return `<div class="scx-s">${N.slice(i0).map((x, i) => { const j = i0 + i; return `<span${j === N.length - 1 ? ' class="u"' : ''}>${j % 2 ? '' : `<i>${j / 2 + 1}.</i> `}${x}</span>`; }).join(' ') || '<span class="dim">Le mosse compariranno qui.</span>'}</div>`; }
  comeFinita(tu = 'Hai vinto', lui = 'Hai perso') { const f = this.s.fin, c = { matto: 'Scacco matto', stallo: 'Stallo', patta: this.M.povera() ? 'Pezzi insufficienti' : this.M.r50 >= 100 ? 'Cinquanta mosse senza prese' : 'Posizione ripetuta tre volte', resa: f.v < 0 ? 'Partita abbandonata' : 'L’avversario abbandona', tempo: 'Tempo scaduto', re: 'Il re è preso' }[f.come] || f.come; return [f.v > 0 ? tu : f.v < 0 ? lui : 'Patta', c]; }
  tastiPartita(x = '') { const s = this.s; return `<div class="fondo giu">${s.resa ? `<div class="g2">${bt('Sì, abbandono', 'resa', '', { c: 'c r' })}${bt('Continuo', 'nonresa', '', { c: 'c' })}</div>` : `<div class="g2">${bt('Torna indietro', 'indietro', '', { c: 'c', off: s.H.length < 2 || s.noind })}${bt('Abbandona', 'resa', '', { c: 'c' }).replace('<button', '<button data-no')}</div>`}${x}</div>`; }
}

// quattro forze per i giochi con un solo avversario: opzione «livello»
export const FORZE = [{ prof: 1, err: 70, svista: .2, ms: 80 }, { prof: 3, err: 26, svista: .05, ms: 200 }, { prof: 6, err: 8, ms: 500 }, { prof: 30, err: 0, ms: 1500 }];
export const LIVELLI = ['facile', 'medio', 'difficile', 'maestro'];
