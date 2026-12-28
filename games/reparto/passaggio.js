// Il luogo fra un sogno e l'altro: una distesa vuota con porte in piedi da sole. A ogni ritorno qualcosa è cambiato.
import { Tela, tavolozza, ret, vert, palla, vela, luce, ombra, grana, LW, LH } from './tela.js';
import { nuova, muovi, disegna } from './nora.js';
import { Sogno, SOGNI } from './sogno.js';
import { oggetto, sagoma, NOMI } from './oggetti.js';
const { sin, cos, min, max, abs, floor, round, PI } = Math;
export const GIRI = [['corsia'], ['cappotti', 'biblioteca', 'giostra', 'tavola'], ['cassettone', 'telefono', 'mezzogiorno', 'tetti'], ['stiro', 'giardino', 'sartoria', 'attesa'], ['galleria', 'salotto', 'natura', 'orologio'], ['neve', 'spiaggia'], ['persiane']];
export const quale = id => SOGNI.findIndex(S => S.id === id), giro = f => { const g = GIRI.findIndex(G => G.some(i => !f.includes(i))); return g < 0 ? GIRI.length - 1 : g; };
// cielo dall'alto all'orizzonte, terra dall'orizzonte in giù
const ORE = [[['#012', '#124', '#246', '#588', '#9b9'], ['#8a9', '#576', '#243']], [['#013', '#135', '#368', '#8aa', '#ed9'], ['#dc8', '#a96', '#643']], [['#102', '#315', '#637', '#b67', '#fa7'], ['#b89', '#747', '#324']], [['#257', '#49a', '#8cc', '#cee', '#ffe'], ['#ffd', '#dc9', '#a86']], [['#201', '#512', '#a33', '#e74', '#fc7'], ['#e95', '#a43', '#412']], [['#223', '#446', '#88a', '#bbc', '#eef'], ['#fff', '#cce', '#88b']], [['#46a', '#8ac', '#fcb', '#fdb', '#ffe'], ['#ffe', '#edc', '#ba9']]];
const OR = 104, PY = 158, NY = 168, LP = 32, HP = 64, tav = new Map(), mini = new Map(), Z = new Tela();
const palo = g => { let P = tav.get(g); if (!P) tav.set(g, P = tavolozza({ c: ORE[g][0], g: [...ORE[g][1]].reverse(), l: ['#632', '#a64', '#db8'], f: ['#223', '#667', '#aab', '#eef'], v: ['#063', '#6b6'], b: ['#136', '#5ad'] })); return P; };
// il sogno visto dalla soglia: la scena vera, rimpicciolita e portata nei colori di qui
function vista(id, g, P) {
  const k = id + g; let V = mini.get(k); if (V) return V; const S = new Sogno(quale(id), 1, 5); S.n.x = -90; S.n.y = 150; const Q = S.disegna(Z), D = new Uint8Array(64), rgb = v => [v & 255, v >> 8 & 255, v >> 16 & 255]; for (let i = 0; i < Q.quanti; i++) { const a = rgb(Q.col[i]); let b = 1e9; for (let j = 0; j < P.quanti; j++) { const e = rgb(P.col[j]), d = (a[0] - e[0]) ** 2 * 2 + (a[1] - e[1]) ** 2 * 3 + (a[2] - e[2]) ** 2 * 2; if (d < b) { b = d; D[i] = j; } } }
  V = new Uint8Array((LP - 4) * (HP - 3)); const x0 = { giostra: 110, corsia: 110, mezzogiorno: 84, natura: 90, neve: 104, persiane: 60, stiro: 180, spiaggia: 104, giardino: 60, telefono: 220 }[id] ?? 130; for (let y = 0; y < HP - 3; y++) for (let x = 0; x < LP - 4; x++) V[y * (LP - 4) + x] = D[Z.p[min(199, 12 + y * 3) * LW + min(319, x0 + x * 3)]]; if (mini.size > 12) mini.clear(); mini.set(k, V); return V;
}
export class Passaggio {
  constructor(P, da) {
    this.P = P; this.g = giro(P.f); this.c = { ev: [] }; this.s = { et: '', t: 0 }; this.usa = 'Entra'; const G = GIRI[this.g], n = G.length; this.D = G.map((id, i) => ({ id, x: n === 1 ? 196 : 160 + (i - (n - 1) / 2) * (n === 2 ? 110 : 72), fatto: P.f.includes(id), ap: 0, cad: P.f.includes(id) && id !== da ? 1 : 0, su: da && G.includes(da) ? 1 : 0 })); const d = this.D.find(d => d.id === da); this.n = nuova(d ? d.x : 14, NY, 1); if (d) this.n.sus = .5; this.nuovo = !d; this.scelto = null;
  }
  get ev() { return this.c.ev; }
  manca(d) { const v = SOGNI[quale(d.id)].vuole; return v && !this.P.ap.includes(v) ? v : null; }
  passo(dt, i) {
    const { s, n, D, P } = this; s.t += dt; if (this.scelto) { this.esce += dt; if (this.esce > .45) this.via = this.scelto.id; return; } n.sus = max(0, (n.sus || 0) - dt); muovi(n, i, dt, [[-20, NY, 360]]); n.x = max(10, min(310, n.x));
    D.forEach((d, k) => { const t = s.t - .25 - k * .22; if (d.su < 1 && t > 0) { if (!d.su) this.ev.push(['scricchio', 1]); d.su = min(1, d.su + dt * 1.8); } if (d.fatto) d.cad = min(1, s.t > .7 ? d.cad + dt * 1.6 : d.cad); else if (d.su >= 1 && !this.manca(d) && (!d.dona || s.t > d.dona)) { if (!d.ap) this.ev.push(['apre', 1]); d.ap = min(1, d.ap + dt * 2.2); } });
    const d = D.find(d => !d.fatto && d.su >= 1 && abs(d.x - n.x) < 19), m = d && this.manca(d); this.serve = m && !P.ogg.includes(m) ? m : null; s.et = !d ? '' : m ? P.ogg.includes(m) ? 'Metti' : '' : d.ap > .6 ? 'Entra' : ''; if (s.et && i.up) { if (m) { P.ap.push(m); this.vola = { k: m, t: 0, d }; d.dona = s.t + .55; this.ev.push(['prende', 1]); } else { this.scelto = d; this.esce = 0; n.faccia = 'dietro'; this.ev.push(['varco', 1]); } } if (this.vola && (this.vola.t += dt) > .6) this.vola = null;
  }
  paura() { return 0; }
  robot() { const d = this.D.find(d => !d.fatto && (!this.manca(d) || this.P.ogg.includes(this.manca(d)))); if (!d) return {}; const e = d.x - this.n.x; return abs(e) > 9 ? { x: Math.sign(e) } : { up: !!this.s.et && this.s.t % .3 < .02 }; }
  // tutto quello che cambia dipende da quanti sogni sono passati (k) e da che ora è laggiù (g)
  disegna(T) {
    const { P: p, g, s, n, D } = this, P = palo(g), k = p.f.length, { c, f, l, b } = P, G = P.g, sx = k % 2 ? 1 : -1, sole = 160 - sx * (60 + (k * 37) % 70); T.ox = 0; T.rect(0, 0, 320, OR, vert(c, -6, OR + 4)); const R = g === 4 ? 40 : 9 + (k * 5) % 9, sy = g === 4 ? OR - 16 : 22 + (k * 13) % 34; T.area(sole - R, sy - R, sole + R, OR, (x, y) => (x - sole) ** 2 + (y - sy) ** 2 < R * R, g === 0 || g === 2 ? f[3] : 12); T.rect(0, OR, 320, 96, vert([...G].reverse(), OR - 30, 214));
    if (g === 1 || g === 6 || g === 0) for (let i = -14; i < 15; i++) T.linea(160 + i * 9, OR, 160 + i * 52, 200, ombra(P, 1)); if (g < 2) for (const y of [107, 112, 120, 133, 153, 183]) T.rect(0, y, 320, 1, ombra(P, 1)); if (g === 2) for (let i = 0; i < 34; i++) { const y = OR + 2 + (i * i) % 92, w = 5 + (y - OR) * .5; T.rect((grana(i, 1) * 360 + s.t * 5 * (i % 3 - 1)) % 340 - 10, y, w, 1, i % 3 ? c[4] : c[2]); }
    const lz = 6 + k * 1.15 + (g === 6 ? 22 : 0), lx = g === 6 ? 74 : 160 + sin(k * 2.4) * 110, ly = OR + 1 + lz * .55; this.letto(T, P, lx, ly, lz, sx);
    if (g === 3) for (let i = 0; i < k - 7; i++) { const q = .35 + i * .09, x = 40 + i * 30, y = OR + 6 + i * 2.6; this.sedia(T, x, y, 22 * q); T.poli([[x, y], [x + 8 * q, y], [x + sx * 40 * q, y + 14 * q], [x + sx * 32 * q, y + 14 * q]], G[1]); }
    if (g === 4) for (const [x, h] of [[30, 92], [286, 84]]) { T.rect(x - 26, 160 - h, 52, 2, 1); for (const e of [-26, 25]) T.rect(x + e, 160 - h, 1, h - 14, 1); T.poli([[x - 24, 162 - h], [x + 24, 162 - h], [x + 24 + sin(s.t * 1.3) * 9, 146], [x - 20 + sin(s.t * 1.3 + .6) * 12, 146]], (x, y) => ret(f.slice(1), .75 + sin(x * .45 + sin(s.t) * 2) * .3, x, y)); }
    if (g === 5) for (let i = 0; i < 40; i++) T.metti(grana(i, 1) * 320 + sin(s.t + i) * 5, 200 - (grana(i, 2) * 200 + s.t * (8 + grana(i, 3) * 14)) % 200, i % 3 ? 12 : c[1]); // la neve sale
    for (const d of D) this.porta(T, P, d, sx);
    const ox = sx * 46; if (!this.scelto) T.poli([[n.x - 4, NY + 1], [n.x + 4, NY + 1], [n.x + ox * .8 + 5, 199], [n.x + ox * .8 - 5, 199]], ombra(P, 1)); let m = null; if (this.scelto) { const q = min(1, this.esce / .45), y = n.y; n.y = y - q * 9; if (q < .8) disegna(T, P, n, q > .45 ? { solo: vela(0, 1.2 - q) } : {}); n.y = y; } else m = disegna(T, P, n);
    p.ogg.filter(o => !p.ap.includes(o)).forEach((o, i) => { if (m) oggetto(T, P, o, m.mano0[0] - n.d * (2 + i * 4), m.mano0[1] + 1, 1); }); if (this.vola) { const v = this.vola, u = min(1, v.t / .5); oggetto(T, P, v.k, n.x + (v.d.x - n.x) * u, n.y - 34 + (PY - 34 - n.y + 34) * u - sin(u * PI) * 14, 1); }
    if (this.scelto && this.esce > .2) T.area(0, 0, 320, 200, null, vela(0, (this.esce - .2) * 4)); return P;
  }
  porta(T, P, d, sx) {
    if (!d.su) return; const { l, f } = P, G = P.g, h = round(HP * d.su), x = round(d.x - LP / 2), y = PY - h; if (d.cad >= 1) { T.poli([[x - 3, PY + 2], [x + LP - 3, PY + 2], [x + LP + 5, PY - 4], [x + 5, PY - 4]], 1); T.poli([[x - 1, PY + 1], [x + LP - 4, PY + 1], [x + LP + 2, PY - 3], [x + 5, PY - 3]], l[1]); return; }
    const w = LP, om = sx * 58; T.poli([[x, PY], [x + w, PY], [x + w + om * 1.15, 200], [x + om, 200]], ombra(P, 1)); if (d.cad > 0) { const q = d.cad * d.cad, a = HP * cos(q * PI / 2), b = 9 * sin(q * PI / 2); T.poli([[x, PY], [x + w, PY], [x + w + b, PY - a], [x + b, PY - a]], 1); T.poli([[x + 2, PY - 1], [x + w - 2, PY - 1], [x + w + b - 2, PY - a + 2], [x + b + 2, PY - a + 2]], l[1]); return; }
    T.rect(x - 2, y - 2, w + 4, h + 2, 1); T.rect(x - 1, y - 1, w + 2, h + 1, l[2]); T.rect(x + 1, y + 1, w - 2, h - 1, 0); const ap = d.fatto ? 0 : d.ap; if (ap > 0) { const V = vista(d.id, this.g, P); for (let v = 0; v < HP - 3; v++) for (let u = 0; u < LP - 4; u++) T.metti(x + 2 + u, y + 2 + v, V[v * (LP - 4) + u]); T.poli([[x + 2, PY], [x + w - 2, PY], [x + w - 4, PY + 7], [x + 8, PY + 7]], luce(P, .7)); }
    const e = max(4, round((w - 4) * (1 - ap * .86))), X = ap > 0 ? x - (e < 10 ? 5 : 0) : x; T.rect(x + 2, y + 2, e, h - 2, 1); T.rect(x + 2, y + 2, e - 1, h - 2, (u, v) => ret(l, .62 - (u - x) / w * .3 - (v - y) / 400, u, v)); if (ap < .2) { const m = !d.fatto && this.manca(d); for (const [a, b] of [[8, 22], [36, 20]]) if (!m && a + b < h - 2) { T.rect(x + 7, y + a, w - 14, b, l[0]); T.rect(x + 8, y + a + 1, w - 15, b - 1, l[1]); } if (h > 38) T.oval(x + w - 6, y + 34, 1.6, 1.6, f[3]); if (m && h > 50) { T.oval(d.x, y + 24, 11, 14, 1); T.oval(d.x, y + 24, 10, 13, 12); sagoma(T, P, m, d.x, y + 24); } }
  }
  letto(T, P, x, y, z, sx) { const { f } = P, g = P.g; T.poli([[x - z, y], [x + z, y], [x + z + sx * z * 1.6, y + z * .8], [x - z + sx * z * 1.6, y + z * .8]], g[1]); for (const a of [-1, .92]) T.rect(x + a * z, y - z * (a < 0 ? .95 : .7), max(1, z * .08), z * (a < 0 ? .95 : .7), 1); T.rect(x - z, y - z * .5, z * 2, max(1, z * .3), z > 12 ? 1 : f[2]); if (z > 12) { T.rect(x - z + 1, y - z * .5 + 1, z * 2 - 2, z * .3 - 2, f[3]); T.oval(x - z * .66, y - z * .56, z * .24, z * .13, f[2]); T.poli([[x - z * .3, y - z * .52], [x - z * .1, y - z * .68], [x + z * .9, y - z * .6], [x + z * .94, y - z * .25], [x - z * .3, y - z * .25]], (u, v) => ret(f.slice(1), .75 + sin(u * .5) * .2, u, v)); } }
  sedia(T, x, y, h) { T.rect(x, y - h, 1, h, 1); T.rect(x, y - h, max(1, h * .1), h * .4, 1); T.rect(x, y - h * .45, h * .5, max(1, h * .08), 1); T.rect(x + h * .45, y - h * .45, 1, h * .45, 1); }
  testo(R) { if (this.serve) return ['Qui serve ' + NOMI[this.serve] + '. Si trova in un altro sogno.', 1]; if (this.vola) return ['', 0]; return [R, 0]; }
}
