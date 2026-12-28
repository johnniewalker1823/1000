// Sogni 6-10
import { ret, vert, oriz, raggio, palla, cil, cilo, ombra, ombra2, luce, luceT, vela, seme, grana } from './tela.js';
import { pav, om } from './sogni1.js';
import { volta } from '../../js/passo.js';
import { corpo, tocca } from './nora.js';
const { sin, cos, abs, min, max, floor, round, PI, sign, hypot } = Math;

const urto = (n, f) => tocca(corpo(n), [f[0], f[1], f[2], f[3] + (f[0] === 'c' ? 2 : 0), f[4], (f[5] || 0) + 2]);

// ---------- 6. I tetti: con l'ombrello si plana, ma non sotto il fulmine
const TETTI = [[-10, 100, 58], [112, 130, 34], [204, 114, 34], [286, 102, 50]];
export const ombrello = (T, P, R, x, y, ap) => { if (ap < .3) { T.caps(x, y - 14, 1, x + 1, y + 10, 1.4, 1); T.caps(x, y - 12, 3.4, x + 1, y + 6, 1.6, 1); T.caps(x, y - 12, 2.5, x + 1, y + 6, 1, R); return; } const w = 25 * ap, h = 15, Y = y - 17; T.linea(x, y + 3, x, Y - h, 1); T.linea(x + 1, y + 3, x + 1, Y - h, R[3]); T.area(x - w - 1, Y - h - 1, x + w + 1, Y + 3, (a, b) => { const u = (a - x) / (w + 1); return abs(u) < 1 && b > Y - h * Math.sqrt(1 - u * u) - 1 && b < Y + 1 - abs(sin(u * PI * 2.5)) * 3 + 1; }, 1); T.area(x - w, Y - h, x + w, Y + 2, (a, b) => { const u = (a - x) / w; return abs(u) < 1 && b > Y - h * Math.sqrt(1 - u * u) && b < Y + 1 - abs(sin(u * PI * 2.5)) * 3; }, (a, b) => ret(R, .55 - (a - x) / w * .3 - (b - Y + h) / 60 + (floor((a - x) / w * 2.5 + 2.5) & 1 ? .16 : -.06), a, b)); T.linea(x, Y - h - 3, x, Y - h, 1); };
const tetti = {
  id: 'tetti', dona: { k: 'ombrello', x: 297, y: 102 }, nome: 'I tetti', motto: 'Il temporale cerca qualcosa di aperto.', via: [18, 100, 1],
  pal: { c: ['#112', '#213', '#325', '#547', '#87a', '#cce'], t: ['#011', '#122', '#235', '#357'], l: ['#a51', '#fb5'], o: ['#411', '#922', '#d44', '#fa9'], g: ['#445', '#778'] },
  aiuti: ['Il cielo si schiarisce a sprazzi prima di ogni fulmine.', 'Tieni premuto Salta: l’ombrello si apre e si plana. Mai aperto sotto un fulmine: parti appena ne è caduto uno, e sopra il tetto lascia il tasto.'],
  morti: { fulmine: 'Il fulmine ha trovato l’ombrello aperto.', vuoto: 'Troppo corto. Tenendo premuto Salta l’ombrello resta aperto.' },
  inizia(s, c) { s.q = 1.5; s.lampo = 0; s.ap = 0; },
  piani: () => TETTI, muri: () => TETTI.map(([x, y, w]) => [x, y, w, 120]),
  opz: (s, n, i, c) => ({ planare: true, vel: n.terra ? 1 : 1.08, spinta: n.terra ? 0 : sin(s.t * .9) * [0, 7, 11][c.lv] }),
  passo(s, n, dt, i, c) {
    s.q -= dt; s.lampo = max(0, s.lampo - dt); const ap = !n.terra && i.s && n.vy > 0; s.ap += ((ap ? 1 : 0) - s.ap) * min(1, dt * 16); if (ap && !s.era) c.ev.push(['ombrello', 1]); s.era = ap; n.posa = ap ? 'ombrello' : '';
    if (s.q < .8 && !s.av) { s.av = 1; c.ev.push(['brontola', 1]); } if (s.q <= 0) { s.av = 0; s.q = [3.3, 2.75, 2.3][c.lv] + c.r() * .5; s.lampo = .3; s.fx = ap ? n.x : 70 + c.r() * 200; c.ev.push(['tuono', 1]); } if (s.lampo > .12 && ap) { s.fx = n.x; s.morto = 'fulmine'; } if (n.y > 214) s.morto = 'vuoto'; if (n.x > 304 && n.terra) s.fatto = true;
  },
  forme: () => [],
  fondo(T, P) {
    const { c, t, l } = P, r = seme(3); T.rect(0, 0, 320, 200, vert([c[0], c[1], c[2], c[3], c[2]], 0, 215)); for (let i = 0; i < 60; i++) { const x = r() * 340 - 10, y = r() * 62, a = 16 + r() * 34, b = 4 + r() * 8; T.oval(x, y, a, b, (u, v) => ret([c[0], c[1], c[2], c[3]], .72 - (v - y + b) / (2 * b) * .7 + (y / 62) * .15, u, v)); }
    for (let i = 0; i < 22; i++) { const x = i * 16 - 6 + r() * 6, h = 30 + r() * 46, w = 12 + r() * 10; T.rect(x, 200 - h, w, h, vert([t[1], c[1], c[2]], 130, 215)); if (r() < .5) T.poli([[x - 1, 200 - h], [x + w / 2, 192 - h], [x + w + 1, 200 - h]], t[1]); for (let k = 0; k < 3; k++) if (r() < .4) T.rect(x + 3 + r() * (w - 6), 206 - h + r() * h * .6, 2, 2, l[r() < .5 ? 0 : 1]); } T.rect(0, 176, 320, 24, (x, y, v) => ret([0, 1], (y - 176) / 24, x, y) ? ombra(P, .5)(x, y, c[2]) : v);
    TETTI.forEach(([x, y, w], k) => { T.rect(x + 3, y + 14, w - 6, 120, 1); T.rect(x + 4, y + 14, w - 8, 120, (a, b) => ret(t, .55 - (a - x) / w * .3 - (b - y) / 200 + (((b - y) % 7 < 1 || ((a + ((b - y) / 7 | 0) * 5) % 11 < 1)) ? -.3 : 0), a, b)); for (let j = 0; j < 2; j++) if (w > 40 || !j) { const X = x + (w > 40 ? 14 + j * 20 : w / 2 - 5) + (k ? 0 : 8), Y = y + 34; T.rect(X, Y, 10, 16, 1); T.rect(X + 1, Y + 1, 8, 14, j ^ k & 1 ? l[1] : t[0]); T.rect(X + 5, Y, 1, 16, 1); T.rect(X, Y + 8, 10, 1, 1); }
      T.rect(x - 1, y, w + 2, 15, 1); T.rect(x, y, w, 14, (a, b) => ret(t.concat(P.c[4]), .75 - (b - y) / 22 + sin((a - x) * 1.25 + ((b - y) / 5 | 0) * 1.6) * .16, a, b)); for (let j = 5; j < 14; j += 5) T.rect(x, y + j - 1, w, 1, t[0]); T.rect(x, y, w, 1, c[4]); });
    T.rect(-1, 68, 12, 32, 1); T.rect(0, 70, 9, 30, cil(P.g.concat(c[4]), -2, 12)); T.rect(-2, 66, 14, 4, 1); T.rect(304, 80, 14, 22, 1); T.rect(305, 80, 12, 22, l[1]); T.rect(311, 80, 1, 22, 1); T.poli([[300, 81], [311, 68], [322, 81]], 1); T.poli([[302, 80], [311, 70], [322, 80]], t[2]);
  },
  dietro(T, P, s, n) {
    const { c, o } = P, av = s.q < .8 && !s.lampo; if (av && floor(s.t * 14) % 3 === 0) T.area(0, 0, 320, 80, null, luceT(P, 60 + (s.q * 300 | 0), 10, 170, 1.4, 1)); if (s.lampo > 0) { T.area(0, 0, 320, 200, null, luce(P, min(1, s.lampo * 4))); let x = s.fx + 26, y = 0; const r = seme(floor(s.q * 13)), F = [[x, 0]], e = s.morto ? n.y - 62 : TETTI.reduce((a, q) => s.fx > q[0] && s.fx < q[0] + q[2] ? q[1] : a, 176); while (y < e) { y = min(e, y + 9 + r() * 10); x = s.fx + (1 - y / e) * 26 + (y < e ? r() * 14 - 7 : 0); F.push([x, y]); } T.filo(F, 2.4, c[4]); T.filo(F, 1.1, 12); }
    if (n.terra) { T.oval(n.x, n.y + 2, 10, 2, ombra2(P, .6)); } n.mano && 0;
  },
  davanti(T, P, s, n, c, mano) { if (mano && s.morto !== 'fulmine') ombrello(T, P, P.o, mano[0], mano[1] - (s.ap < .3 ? -4 : 0), s.ap); for (let i = 0; i < 70; i++) { const g = grana(i, 9), v = 190 + g * 120, y = (g * 900 + s.t * v) % 230 - 20, x = (grana(i, 4) * 420 - y * .22 + 40) % 340 - 5; T.linea(x, y, x - 2, y + 7, P.c[i % 3 ? 3 : 4]); } for (let i = 0; i < 9; i++) { const q = TETTI[i % 4], x = q[0] + grana(i, floor(s.t * 5 + i * .3)) * q[2]; T.metti(x - 1, q[1] - 2, P.c[5]); T.metti(x + 2, q[1] - 3, P.c[4]); } },
  robot(s, n, c) { const k = TETTI.findIndex(q => n.x > q[0] - 3 && n.x < q[0] + q[2] + 3), q = TETTI[k]; if (!n.terra) { const m = s.m || TETTI[1], X = m[0] + 15, d = X - n.x; return { x: abs(d) > 5 ? sign(d) : 0, s: abs(d) > 13 || n.vy < 0 }; } if (k === 3) return { x: 1 }; const bordo = q[0] + q[2] - 3; if (n.x < bordo - 13) return { x: 1 }; if (s.q > ([2.4, 2.2, 2][c.lv] - (k === 2 ? 0 : [.4, .4, .2][c.lv]))) { s.m = TETTI[k + 1]; return { x: 1, sp: true, s: true }; } return n.x > bordo - 7 ? { x: -1 } : {}; },
};

// ---------- 7. Il ferro da stiro: passa e ripassa sul telo; ci si salva raggomitolandosi nelle pieghe
const PG = [70, 144, 218], PL = 32, TL = 156;
const stiro = {
  id: 'stiro', nome: 'Il ferro', motto: 'Ogni piega verrà stirata.', via: [18, 156, 1],
  pal: { b: ['#010', '#121', '#132', '#254'], t: ['#235', '#457', '#79a', '#abd', '#eef'], f: ['#223', '#556', '#99a', '#dde'], r: ['#400', '#920', '#e61', '#fc6'] },
  aiuti: ['Il ferro sbuffa e la sua spia si accende dal lato da cui arriverà.', 'Scendi in una piega del telo e tieni premuto Giù finché il ferro è passato. Poi salta fuori e corri alla piega seguente.'],
  morti: { ferro: 'Il ferro stira tutto quello che sporge. Dentro la piega bisogna anche abbassarsi.' },
  inizia(s) { s.x = -60; s.v = 1; s.q = 2.2; s.on = 0; },
  piani: () => [[-10, TL, 80], [PG[0], 188, PL], [102, TL, 42], [PG[1], 188, PL], [176, TL, 42], [PG[2], 188, PL], [250, TL, 80]], muri: () => [[-30, TL, 100, 60], [102, TL, 42, 60], [176, TL, 42, 60], [250, TL, 90, 60]],
  passo(s, n, dt, i, c) { if (!s.on) { s.q -= dt; if (s.q < 1 && !s.av) { s.av = 1; c.ev.push(['sbuffa', 1, -s.v * .8]); } if (s.q <= 0) { s.on = 1; s.av = 0; c.ev.push(['scivola', 1]); } } else { s.x += s.v * [140, 162, 186][c.lv] * dt; if (s.x > 390 || s.x < -70) { s.x = s.v > 0 ? 390 : -70; s.v = -s.v; s.on = 0; s.q = [1.7, 1.35, 1.1][c.lv]; } } if (n.x > 302 && n.terra) s.fatto = true; },
  forme: s => s.on ? [[['r', s.x - 38, 104, 76, 51], 'ferro']] : [],
  fondo(T, P) {
    const { b, t, r } = P; T.rect(0, 0, 320, 200, vert([0, b[0], b[1], b[2], b[3]], 0, 165)); T.rect(0, 118, 320, 40, b[0]); T.rect(0, 118, 320, 1, t[2]);
    T.linea(0, 20, 320, 34, t[0]); { const x = 214, y = 30, w = 58, h = 74; T.poli([[x, y], [x + w, y + 1], [x + w - 3, y + h], [x + w * .5, y + h - 5], [x + 3, y + h]], (u, v) => ret(t.slice(1), .62 + sin((u - x) * .3 + (v - y) * .02) * .3 - (v - y) / 260, u, v)); for (const e of [6, w - 8]) T.rect(x + e, y - 4, 3, 8, r[2]); }
    const su = (x, y) => ret(t, .92 - (y - TL) / 48 + sin(x * .05) * .06, x, y); for (const [x, w] of [[-10, 80], [102, 42], [176, 42], [250, 80]]) { T.rect(x, TL, w, 60, su); T.rect(x, TL, w, 1, P.t[4]); }
    for (const x of PG) { T.rect(x, TL, PL, 60, vert([t[1], t[0], t[0]], TL, 196)); T.rect(x, 188, PL, 12, vert([t[3], t[1]], 187, 200)); for (const [a, d] of [[x, 1], [x + PL, -1]]) { T.poli([[a - d * 7, TL], [a + d * 2, TL + 5], [a + d * 4, 176], [a, 190], [a - d * 7, 190]], (u, v) => ret(t, .8 - abs(u - a + d * 3) / 14, u, v)); } }
    T.rect(308, 60, 12, 96, 1); T.rect(310, 62, 10, 94, r[3]); T.poli([[310, 156], [320, 156], [320, 170], [284, 170]], luce(P, .6));
  },
  dietro(T, P, s, n) { const { t } = P; if (!s.on && s.q < 1.05) { const L = s.v > 0 ? 4 : 316, q = (1.05 - s.q); T.oval(L, 128, 12 * q + 4, 14 * q + 4, vela(P.r[2], .5)); T.oval(L, 128, 4, 5, P.r[3]); for (let i = 0; i < 6; i++) { const u = (s.t * 1.2 + i / 6) % 1; T.oval(L + s.v * u * 34, 146 - u * 40 + sin(i * 3) * 6, 3 + u * 9, 2 + u * 6, vela(t[4], .6 * (1 - u))); } } T.oval(n.x, n.y + 2, 10, 2, ombra2(P, .6)); },
  davanti(T, P, s) {
    if (s.x < -60 || s.x > 380) return; const { f, r, t } = P, v = s.v, x = round(s.x), X = a => x + a * v, y = TL; T.rect(x - 40, y, 80, 3, ombra2(P, .7)); T.poli([[X(40), y], [X(34), y - 9], [X(8), y - 24], [X(-32), y - 25], [X(-39), y - 7], [X(-39), y]], 1); T.poli([[X(38), y - 5], [X(32), y - 10], [X(8), y - 23], [X(-31), y - 24], [X(-37), y - 7], [X(-37), y - 5]], (a, b) => ret(r, .85 - (b - y + 26) / 34 - (a - x) / 200, a, b)); T.poli([[X(39), y - 1], [X(37), y - 5], [X(-38), y - 5], [X(-38), y - 1]], cilo(f, y - 6, y)); T.rect(x - 38, y - 1, 76, 1, f[3]);
    T.poli([[X(4), y - 23], [X(12), y - 36], [X(6), y - 46], [X(-30), y - 47], [X(-34), y - 40], [X(-30), y - 24]], 1); T.poli([[X(2), y - 24], [X(10), y - 36], [X(5), y - 45], [X(-29), y - 46], [X(-32), y - 40], [X(-28), y - 24]], (a, b) => ret(f.slice(0, 3), .7 - (b - y + 46) / 40, a, b)); T.poli([[X(-4), y - 25], [X(2), y - 34], [X(-2), y - 38], [X(-24), y - 38], [X(-25), y - 25]], P.b[1]); T.oval(X(14), y - 17, 5, 5, 1); T.oval(X(14), y - 17, 4, 4, floor(s.t * 6) % 2 ? r[3] : r[2]); T.filo([[X(-32), y - 42], [X(-44), y - 52], [X(-50), y - 90], [X(-90), y - 160]], 1.6, 1); for (let i = 0; i < 7; i++) { const u = (s.t * 2 + i / 7) % 1; T.oval(X(-38 - u * 34), y - 6 - u * 26 + sin(i * 4) * 5, 3 + u * 8, 2 + u * 5, vela(t[4], .7 * (1 - u))); }
  },
  robot(s, n, c) { const v = [140, 162, 186][c.lv], k = PG.findIndex(x => n.x > x && n.x < x + PL), giu = n.y > 170, arr = s.on ? (s.v > 0 ? n.x - s.x : s.x - n.x) : 999, via = arr < -44 || !s.on; if (!n.terra) return { x: 1, s: n.vy < 0, giu: s.on && arr > 0 && arr < 240 && n.vy > 0 }; if (k >= 0 && giu) { if (abs(arr) < 100 || s.on && arr > 0 || !s.on && s.q < (s.v > 0 ? k === 2 ? 1.05 : 1.2 : [0.35, 2, 0][k])) return { giu: true, x: 0 }; return n.x < PG[k] + 27 ? { sp: true, s: true, x: 1 } : { x: -1 }; } return { x: 1 }; },
};

// ---------- 8. La biblioteca: le pagine volano come falene verso la lampada accesa per ultima
const LA = [50, 120, 190, 262];
const biblioteca = {
  id: 'biblioteca', dona: { k: 'lampadina', x: 282, y: 172 }, nome: 'La biblioteca', motto: 'Le pagine vanno verso la luce.', via: [16, 172, 1], usa: 'Accendi',
  pal: { w: ['#110', '#221', '#432', '#653', '#986'], b: ['#411', '#722', '#133', '#255', '#335'], l: ['#730', '#c72', '#fc5', '#ffb'], c: ['#765', '#ba8', '#edc'] },
  aiuti: ['Due lampade restano sempre accese, e lo sciame ci gira attorno. Le altre due le accendi tu.', 'Accendi una lampada spenta e allontanati: lo sciame ci vola, passando in alto. Attraversa dov’era lui, prima che la lampada si spenga.'],
  morti: { pagine: 'Lo sciame circonda la lampada accesa. Va attirato altrove.' },
  inizia(s) { s.T = [0, 0, 0, 0]; s.S = [{ x: 120, y: 118, c: 1 }, { x: 262, y: 118, c: 3 }]; },
  piani: () => [[-10, 172, 340]],
  passo(s, n, dt, i, c) {
    s.T = s.T.map(v => max(0, v - dt)); const k = [0, 2].find(q => abs(n.x - LA[q]) < 15); s.et = k !== undefined && !s.T[k] ? 'Accendi' : ''; if (s.et && i.up) { s.T[k] = [4.4, 3.6, 3.05][c.lv]; s.u = .3; c.ev.push(['lampada', 1.3]); } s.u = max(0, (s.u || 0) - dt); n.posa = s.u ? 'usa' : '';
    for (const p of s.S) { const m = [0, 2].filter(q => s.T[q] && abs(LA[q] - LA[p.c]) < 90).sort((a, b) => s.T[b] - s.T[a])[0], X = LA[m ?? p.c], d = X - p.x; if (abs(d) > 40 && !p.vo) { p.vo = 1; c.ev.push(['frullo', 1, p.x / 160 - 1]); } p.x += max(-1, min(1, d / 14)) * 96 * dt; if (abs(d) < 4) p.vo = 0; const y = 118 - min(62, max(0, abs(d) - 8) * 2.4); p.y += (y - p.y) * min(1, dt * 7); } if (n.x > 303) s.fatto = true;
  },
  forme: s => s.S.map(p => [['c', p.x, p.y + 8, 24], 'pagine']),
  fondo(T, P) {
    const { w, b, l } = P; T.rect(0, 0, 320, 172, vert([w[1], w[0], w[0]], 0, 172)); for (let y = 29; y < 150; y += 29) { T.rect(0, y, 320, 4, cilo([w[1], w[3], w[4]], y - 1, y + 5)); T.rect(0, y + 4, 320, 7, 0); } for (let x = 0; x < 330; x += 160) { T.rect(x - 4, 0, 8, 160, 1); T.rect(x - 3, 0, 6, 160, cil([w[1], w[3], w[4]], x - 4, x + 4)); }
    for (const [x, y, q, h, k] of [[34, 29, 7, 22, 1], [226, 87, 6, 20, 3], [233, 87, 8, 23, 1]]) { T.rect(x - 1, y - h - 1, q + 2, h + 1, 1); T.rect(x, y - h, q, h, b[k]); T.rect(x, y - h + 4, q, 1, w[4]); } T.rect(0, 148, 320, 24, vert([w[2], w[1]], 146, 172)); T.rect(0, 148, 320, 1, w[4]);
    pav(T, P, w.slice(0, 4), 172); T.rect(302, 92, 18, 80, 1); T.rect(304, 94, 16, 78, l[2]); T.rect(308, 98, 12, 74, l[3]); T.poli([[302, 173], [320, 173], [300, 200], [210, 200]], luce(P, .9));
  },
  dietro(T, P, s, n) {
    const { l, w, b } = P; LA.forEach((x, k) => { const on = k & 1 || s.T[k] > 0, fi = k & 1 ? 1 : s.T[k] < .7 ? .4 + .6 * (floor(s.t * 18) & 1) : 1; if (on) { T.area(x - 62, 70, x + 62, 190, null, luceT(P, x, 104, 74, .85, 1.5 * fi)); } T.oval(x, 171, 9, 2.6, 1); T.oval(x, 170, 8, 2, w[3]); T.rect(x - 1, 104, 3, 66, cil([w[2], w[4]], x - 2, x + 2)); T.poli([[x - 9, 88], [x + 9, 88], [x + 15, 106], [x - 15, 106]], 1); T.poli([[x - 8, 89], [x + 8, 89], [x + 14, 105], [x - 14, 105]], on ? cil([l[1], l[2], l[3]], x - 15, x + 16) : cil([w[1], w[2], w[3]], x - 15, x + 16)); T.linea(x + 6, 106, x + 6, 114, on ? l[2] : w[4]); T.metti(x + 6, 115, on ? l[3] : w[4]); }); om(T, P, n, 172);
  },
  davanti(T, P, s) { const { c } = P; s.S.forEach((p, k) => { for (let i = 0; i < 19; i++) { const a = s.t * (1.5 + grana(i, k) * 1.6) * (i & 1 ? 1 : -1) + i * 2.4, q = 8 + grana(i, k + 5) * 19, x = p.x + cos(a) * q, y = p.y + 8 + sin(a * 1.3 + i) * q * .95, f = sin(s.t * 17 + i * 2), h = 4.6 * f, d = cos(a) > 0 ? 1 : -1; for (const [X, z] of [[-6, c[1]], [6, c[2]]]) { T.poli([[x, y - 3], [x + X, y - 4 - h], [x + X, y + 3 - h], [x, y + 4]], 1); T.poli([[x, y - 2], [x + X * .85, y - 3 - h], [x + X * .85, y + 2 - h], [x, y + 3]], z); } T.linea(x + d * 2, y - h * .4, x + d * 4, y - h * .7, c[0]); } }); },
  robot(s, n) { const x = n.x; if (x < 47) return { x: 1 }; if (x < 66 && !s.T[0] && !s.p1) { s.p1 = 1; return { up: true }; } if (x < 66 && s.p1 && !s.T[0]) { if (x > 52) return { x: -1 }; return { up: true }; } if (x < 153) { if (x > 66 && x < 92 && s.S[0].x > 100) return {}; return { x: 1 }; } if (x < 187) return s.S[1].x > 250 || s.T[2] > 1 ? { x: 1 } : {}; if (x < 206) { if (!s.T[2]) return { up: true }; return { x: 1 }; } if (x < 230 && s.S[1].x > x + 10 && s.S[1].y > 80) return {}; return { x: 1 }; },
};

// ---------- 9. La sala d'attesa allagata: si nuota tra paralumi che pulsano, respirando sotto le campane d'aria
const AR = [94, 170, 246], ME = [[56, 0], [132, 2.2], [208, 4.1], [288, 1.2]];
const attesa = {
  id: 'attesa', nome: 'La sala d’attesa', motto: 'Il numero non viene mai chiamato.', via: [22, 150, 1],
  pal: { a: ['#013', '#025', '#138', '#26a', '#4ac', '#aee'], l: ['#733', '#c65', '#fa8', '#fdc'], s: ['#124', '#246', '#469', '#68b'], v: ['#142', '#284'] },
  aiuti: ['Ogni tocco su Salta è una bracciata verso l’alto. Giù ti fa scendere.', 'Passa sopra i paralumi quando sono in basso, sotto quando sono in alto. L’aria si riprende sotto le campane, al soffitto. L’uscita è in basso a destra.'],
  morti: { meduse: 'I paralumi pungono. Salgono e scendono sempre allo stesso ritmo.', aria: 'Aria finita. Si respira sotto le campane, al soffitto.' },
  mano(n) { n.posa = 'nuota'; n.terra = false; }, inizia(s) { s.a = 1; s.barra = { n: 'Aria', v: 1 }; },
  muovi(s, n, dt, i, c) { n.t += dt; const x = i.x || 0; if (x) n.d = x; volta(n, n.d, dt); n.vx += (x * 54 - n.vx) * min(1, dt * 3.4); n.colpo = max(0, (n.colpo || 0) - dt); if (i.sp) { n.vy = -76; n.colpo = .4; c.ev.push(['bracciata', 1]); } n.vy += ((i.giu ? 74 : 26) - n.vy) * min(1, dt * 2.3); n.x += n.vx * dt; n.y += n.vy * dt; if (n.y > 192) { n.y = 192; n.vy = 0; } if (n.y < 64) { n.y = 64; n.vy = max(0, n.vy); } },
  passo(s, n, dt, i, c) { const su = n.y < 76 && AR.some(x => abs(n.x + n.d * 8 - x) < 20), v = s.a; s.a = su ? min(1, s.a + dt * 1.6) : s.a - dt / [17, 14, 11.5][c.lv]; if (su && s.a - v > 0 && !s.re) c.ev.push(['respira', 1]); s.re = su; s.barra.v = max(0, s.a); if (s.a <= 0) s.morto = 'aria'; if (n.x > 298 && n.y > 150) s.fatto = true; },
  posto: (s, k, c) => { const [x, f] = ME[k]; return [x, 104 + sin(s.t * [1.15, 1.35, 1.6][c.lv] + f) * 44]; }, muri: () => [],
  forme(s, n, c) { return ME.flatMap((_, k) => { const [x, y] = attesa.posto(s, k, c); return [[['c', x, y, 13], 'meduse'], [['k', x, y + 8, x, y + 23, 6], 'meduse']]; }); },
  fondo(T, P) {
    const { a, s, v, l } = P; T.rect(0, 0, 320, 200, vert([a[3], a[2], a[1], a[0]], 0, 230)); for (let i = 0; i < 5; i++) T.poli([[30 + i * 66, 0], [58 + i * 66, 0], [20 + i * 66, 170], [-30 + i * 66, 170]], luce(P, .28)); T.rect(0, 176, 320, 24, vert([a[2], a[0]], 170, 205)); for (let x = -20; x < 340; x += 24) T.linea(x, 200, 160 + (x - 160) * .7, 176, a[0]); T.rect(0, 175, 320, 1, a[3]);
    const sedia = (x, y, r) => { const R = (u, w) => [x + u * cos(r) - w * sin(r), y + u * sin(r) + w * cos(r)], C = (p, q, w, k) => T.caps(...R(...p), w, ...R(...q), w, k); for (const [e, z] of [[1, 1], [0, 0]]) { for (const [p, q] of [[[-9, 0], [-10, 20]], [[9, 0], [10, 20]], [[-9, 0], [-12, -24]]]) C(p, q, 1.2 + e, z || s); C([-9, 0], [10, 0], 2.6 + e, z || s.slice(1)); C([-11, -10], [-12, -23], 2.4 + e, z || s.slice(1)); } }; for (const [x, y, r] of [[34, 158, 0], [62, 158, 0], [232, 92, .7]]) sedia(x, y, r);
    T.rect(112, 62, 40, 24, 1); T.rect(114, 64, 36, 20, a[0]); T.linea(118, 62, 122, 46, 1); T.linea(146, 62, 142, 46, 1);
    T.rect(0, 0, 320, 14, 1); T.rect(0, 0, 320, 12, a[0]); for (const x of AR) { T.poli([[x - 9, 8], [x + 9, 8], [x + 20, 36], [x - 20, 36]], 1); T.poli([[x - 8, 9], [x + 8, 9], [x + 18, 35], [x - 18, 35]], cil([a[2], a[4], a[5]], x - 20, x + 22)); T.oval(x, 35, 18, 4, a[5]); } T.rect(300, 128, 20, 48, 1); T.rect(302, 130, 18, 46, vert([l[2], l[3]], 120, 176)); T.poli([[302, 176], [320, 176], [320, 196], [272, 196]], luce(P, .6)); T.oval(306, 154, 1.5, 1.5, 1);
  },
  dietro(T, P, s, n) { const { a } = P; for (const x of AR) { T.oval(x, 36 + sin(s.t * 2 + x), 17, 3, a[4]); T.oval(x, 35.5 + sin(s.t * 2 + x), 13, 1.6, a[5]); T.area(x - 20, 36, x + 20, 72, null, (u, v, c) => abs(u - x) < 18 ? luce(P, .35 * (1 - (v - 36) / 40))(u, v, c) : c); } for (let i = 0; i < 12; i++) { const u = (s.t * (.1 + grana(i, 1) * .1) + grana(i, 2)) % 1; T.anello(grana(i, 3) * 320 + sin(s.t + i) * 4, 200 - u * 190, 2 + i % 2, 2 + i % 2, 1, a[4]); } },
  davanti(T, P, s, n, c) {
    const { a, l } = P; ME.forEach((_, k) => { const [x, y] = attesa.posto(s, k, c), q = sin(s.t * 3.4 + k), w = 15 + q * 1.2; for (let i = -2; i < 3; i++) { const F = []; for (let j = 0; j < 6; j++) F.push([x + i * 4.6 + sin(s.t * 3 + j * .8 + i + k) * j * .6, y + 6 + j * 5]); T.filo(F, 1.7, 1); T.filo(F, .9, l[i & 1 ? 1 : 2]); } T.poli([[x - 6, y - 13], [x + 6, y - 13], [x + w + 1, y + 8], [x - w - 1, y + 8]], 1); T.poli([[x - 5, y - 12], [x + 5, y - 12], [x + w, y + 7], [x - w, y + 7]], cil(l, x - w, x + w + 3)); for (let i = -3; i < 4; i++) T.linea(x + i * 1.6, y - 12, x + i * 4.4, y + 6, l[1]); T.oval(x, y + 7, w, 2.5, l[3]); T.oval(x, y, 24, 22, luce(P, .18 + q * .06)); });
    if (!s.morto) for (let i = 0; i < 3; i++) { const u = (s.t * .7 + i / 3) % 1; T.anello(n.x + n.d * 18 + sin(s.t * 4 + i) * 2, n.y - 34 - u * 26, 1.5 + u * 1.6, 1.5 + u * 1.6, 1, a[5]); }
  },
  // prova a mente alcune rotte per un secondo e mezzo e prende la migliore
  robot(s, n, c) {
    if (s.rt > 0 && s.ro) { s.rt--; return attesa.tiene(n, s.ro); } let best = -1e9; const fin = { ev: [], lv: c.lv, r: c.r }, aria = s.a < .55 || (s.ri && s.a < .95); s.ri = aria; const bx = AR.reduce((a, x) => abs(x - n.x - 20) < abs(a - n.x - 20) ? x : a);
    for (const x of [1, 0, -1]) for (const y of [66, 80, 96, 112, 128, 144, 160, 176, 190]) { const m = { ...n }, o = { x, y }, q = { t: s.t }; let pt = 0; for (let k = 0; k < 80; k++) { q.t += 1 / 40; attesa.muovi(q, m, 1 / 40, attesa.tiene(m, o), fin); if (attesa.forme(q, m, c).some(([f]) => urto(m, f))) { pt = -5000 + k * 50; break; } } fin.ev.length = 0; pt += aria ? -abs(m.x + m.d * 8 - bx) * 2 - m.y : min(m.x, 294) * 2 - (m.x > 240 ? abs(m.y - 172) * 2 : abs(m.y - 125) * .2); if (pt > best) { best = pt; s.ro = o; } }
    s.rt = 8; return attesa.tiene(n, s.ro);
  }, tiene: (n, o) => ({ x: o.x, sp: n.y > o.y + 3 && n.vy > -10, giu: n.y < o.y - 12 }),
};

// ---------- 10. La galleria: un quadro vuoto cammina solo quando gli si danno le spalle
const galleria = {
  id: 'galleria', nome: 'La galleria', motto: 'Un quadro manca dalla parete.', via: [150, 172, 1], usa: 'Tira',
  pal: { w: ['#102', '#213', '#325', '#537', '#849'], o: ['#420', '#852', '#c94', '#fd8'], s: ['#223', '#455', '#788', '#bbb', '#eee'], d: ['#143', '#276'] },
  aiuti: ['C’è uno scricchiolio solo quando guardi dall’altra parte.', 'Tieni premuto «Tira» al cordone per alzare la grata. Se il quadro è vicino voltati a sinistra: finché lo guardi, si ritira.'],
  morti: { quadro: 'Il quadro avanza quando gli dai le spalle. Ogni tanto va guardato.' },
  inizia(s) { s.x = 34; s.g = 0; s.vi = 0; }, piani: () => [[-10, 172, 340]], muri: s => s.g >= 1 ? [] : [[300, 0, 30, 200]],
  passo(s, n, dt, i, c) {
    const v = [30, 37, 44][c.lv], gu = n.d < 0 && n.x > s.x; s.vi = s.vi + ((gu ? 0 : 1) - s.vi) * min(1, dt * 9); s.x = max(34, min(n.x, s.x + (gu ? -[24, 20, 17][c.lv] : v) * dt)); s.pa = (s.pa || 0) + (gu ? -.5 : 1) * v * dt; if (!gu && floor(s.pa / 17) !== s.pp) { s.pp = floor(s.pa / 17); c.ev.push(['scricchio', min(1, .25 + 30 / max(30, n.x - s.x)), s.x / 160 - 1]); }
    const a = abs(n.x - 280) < 16 && s.g < 1; s.et = a ? 'Tira' : ''; if (a && i.u && n.terra && n.d > 0) { s.g = min(1, s.g + dt / [6, 6.8, 7.6][c.lv]); n.posa = 'tira'; if (floor(s.g * 22) !== s.gg) { s.gg = floor(s.g * 22); c.ev.push(['catena', 1]); } if (s.g >= 1) c.ev.push(['lampada', 1]); } else { n.posa = ''; if (s.g < 1) s.g = max(0, s.g - dt * .012); } if (n.x > 305) s.fatto = true;
  },
  opz: (s, n, i) => i.u && s.et ? { vel: i.x < 0 ? 1 : 0 } : {},
  forme: s => [[['r', s.x - 12, 100, 22, 72], 'quadro']],
  fondo(T, P) {
    const { w, o, s } = P; T.rect(0, 0, 320, 172, vert([w[0], w[1], w[2], w[3]], 0, 172)); T.rect(0, 150, 320, 22, w[0]); T.rect(0, 149, 320, 1, w[4]); T.poli([[60, 0], [150, 0], [236, 149], [120, 149]], luce(P, .85));
    const cor = (x, y, a, b, f) => { T.poli([[x + a + 6, y - 4], [x + a + 14, y + 4], [x + a + 14, y + b + 14], [x + 4, y + b + 14], [x - 4, y + b + 6], [x + a + 6, y + b + 6]], w[0]); T.rect(x - 7, y - 7, a + 14, b + 14, 1); T.rect(x - 6, y - 6, a + 12, b + 12, (u, v) => { const e = min(u - x + 6, x + a + 6 - u, v - y + 6, y + b + 6 - v); return ret(o, [.9, .5, .25, .6, .85, .3][max(0, min(5, floor(e)))] + sin((u + v) * .8) * .12, u, v); }); T.rect(x, y, a, b, 1); f(x, y, a, b); };
    cor(18, 40, 36, 96, (x, y, a, b) => { T.rect(x, y, a, b, 0); T.linea(x + 4, y + 8, x + 30, y + 88, w[2]); });
    cor(164, 34, 34, 48, (x, y, a, b) => { T.rect(x, y, a, b, raggio([w[0], w[1], w[3]], x + 17, y + 18, 40)); T.oval(x + 17, y + 20, 8, 11, palla([o[1], o[2], P.pelle[2]], x + 17, y + 20, 8, 11)); T.rect(x + 2, y + 34, 30, 14, s[0]); T.oval(x + 17, y + 34, 15, 6, s[0]); T.oval(x + 17, y + 11, 9, 5, s[0]); });
    pav(T, P, w.slice(0, 4), 172); for (let x = -160; x < 480; x += 32) { T.poli([[160 + (x - 160) * .8, 173], [160 + (x - 144) * .8, 173], [160 + (x - 144) * 1.3, 200], [160 + (x - 160) * 1.3, 200]], w[0]); } T.rect(292, 60, 28, 112, 1); T.rect(296, 64, 24, 108, vert([o[2], o[3]], 60, 172));
  },
  dietro(T, P, s, n) { const { o, w, s: g } = P; for (let k = 0; k < 4; k++) { const x = 297 + k * 7, b = 172 - s.g * 104; T.rect(x, 64, 3, b - 64, 1); T.rect(x, 64, 1, b - 64, g[2]); } for (let y = 76; y < 172 - s.g * 104; y += 18) T.rect(296, y, 24, 2, g[1]); const t = n.posa === 'tira' ? sin(s.t * 9) * 5 : 0; T.linea(284, 0, 284, 112 + t, o[1]); T.linea(285, 0, 285, 112 + t, o[3]); T.poli([[281, 112 + t], [289, 112 + t], [290, 124 + t], [280, 124 + t]], P.rosso[1]); T.oval(285, 111 + t, 3, 3, o[3]); om(T, P, n, 172); },
  davanti(T, P, s, n) {
    const { s: g, o, w } = P, x = s.x, k = s.pa * .18, q = s.vi, on = i => sin(k + i) * 2.4 * q, y0 = 100; T.oval(x, 174, 17, 3, ombra2(P, .7)); const L = [[x - 10, 118], [x + 9, 118], [x + 13, 140], [x + 15 + on(0), 172], [x + 6 + on(1), 170], [x + on(2), 173], [x - 8 + on(3), 170], [x - 16 + on(4), 172], [x - 13, 140]]; T.poli(L.map(([a, b]) => [x + (a - x) * 1.07, b + (b > 150 ? 1 : -1)]), 1); T.poli(L, (a, b) => ret(g, .6 + sin((a - x) * .62 + sin(b * .06) * 1.4) * .26 - (a - x) / 60 - (b - 118) / 200, a, b));
    const a = sin(k * .5) * .05 * q, R = (u, v) => [x + u * cos(a) - v * sin(a), 104 + u * sin(a) + v * cos(a)], F = (r, c) => T.poli([R(-r * .78, -r), R(r * .78, -r), R(r * .78, r), R(-r * .78, r)], c); F(22, 1); F(21, (u, v) => ret(o, .65 - (u - x) / 60 - (v - 104) / 60 + sin((u + v) * .9) * .14, u, v)); F(16, o[0]); F(15, w[0]); if (q > .5) { T.oval(x + 1, 104, 7, 9, vela(w[1], .7)); } for (const d of [-1, 1]) { const m = R(d * 15, 8); T.caps(x + d * 9, 122, 3.6, m[0], m[1], 3.4, 1); T.caps(x + d * 9, 122, 2.6, m[0], m[1], 2.4, g); } 
  },
  robot(s, n) { if (s.g >= 1) return { x: 1 }; const D = n.x - s.x; if (s.gu) { if (s.x < 60 || D > 205) s.gu = 0; else return n.d < 0 ? {} : { x: -1 }; } if (D < 62) { s.gu = 1; return { x: -1 }; } if (n.x < 276) return { x: 1 }; if (n.d < 0) return { x: 1 }; return { u: true }; },
};
export const SOGNI2 = [tetti, stiro, biblioteca, attesa, galleria];
