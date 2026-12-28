// Sogni 1-5. Ogni sogno: tavolozza, regola, disegno e un robot che lo sa attraversare. Le misure delle forme pericolose sono le stesse del disegno.
import { ret, vert, oriz, raggio, palla, cil, cilo, ombra, ombra2, luce, luceT, vela, seme, grana } from './tela.js';
const { sin, cos, abs, min, max, floor, round, PI, sqrt } = Math;
export const pav = (T, P, R, y, h = 200 - y) => { T.rect(0, y, T.w, h, vert([...R].reverse(), y - h * .2, y + h)); T.rect(0, y, T.w, 1, P.su[R[R.length - 1]]); };
export const om = (T, P, n, y) => { const a = max(0, 1 - (y - n.y) / 90); T.oval(n.x, y + 2, 11 * a + 3, 2.6, ombra2(P, .6)); };

// ---------- 1. La corsia: letti che corrono da soli. Quello basso si salta, quello che vola si lascia passare chinandosi
const corsia = {
  id: 'corsia', nome: 'La corsia', motto: 'I letti non aspettano nessuno.', via: [40, 172, 1],
  pal: { m: ['#012', '#123', '#134', '#256', '#478', '#7a9'], l: ['#430', '#962', '#fb5', '#ffc'], f: ['#223', '#447', '#88a', '#ccd', '#fff'] },
  aiuti: ['Nel buio in fondo si accendono due fanali prima di ogni letto. Guarda a che altezza sono.', 'Fanali bassi: salta. Fanali alti: resta giù finché il letto è passato. Ogni letto accende una lampada; quando sono tutte accese si esce a destra.'],
  morti: { basso: 'Un letto basso, con le ruote. Si salta.', alto: 'Un letto che vola ad altezza di testa. Ci si abbassa.' },
  inizia(s, c) { s.tot = [6, 8, 10][c.lv]; s.n = 0; s.L = []; s.pr = 1.6; s.ann = null; s.ult = 0; s.fila = 0; },
  piani: () => [[-10, 172, 340]],
  passo(s, n, dt, i, c) {
    const v = [92, 108, 126][c.lv]; if (s.nati === undefined) s.nati = 0; if (s.nati < s.tot) { s.pr -= dt; if (s.pr < .75 && !s.ann) { let a = c.r() < .5 ? 1 : 0; if (s.fila >= 2) a = 1 - s.ult; if (!s.nati) a = 0; if (s.nati === 1) a = 1; s.fila = a === s.ult ? s.fila + 1 : 1; s.ult = a; s.ann = { a }; c.ev.push(['rotola', a ? 1.5 : .8]); } if (s.pr <= 0) { s.L.push({ x: 350, a: s.ann.a }); s.ann = null; s.nati++; s.pr = [2.15, 1.8, 1.5][c.lv] + c.r() * .35; } }
    for (const l of s.L) { l.x -= v * dt; if (!l.ok && l.x < n.x - 32) { l.ok = 1; s.n++; c.ev.push(['lampada', .8 + s.n * .06]); } } s.L = s.L.filter(l => l.x > -50); s.lum = (s.lum || 0) + ((s.n >= s.tot ? 1 : 0) - (s.lum || 0)) * min(1, dt * 3); if (s.n >= s.tot && n.x > 300) s.fatto = true;
  },
  forme: s => s.L.map(l => l.a ? [['r', l.x - 27, 113, 54, 22], 'alto'] : [['r', l.x - 16, 157, 32, 15], 'basso']),
  muri: s => s.n >= s.tot ? [] : [[292, 0, 40, 200]],
  fondo(T, P) {
    const { m } = P; T.rect(0, 0, 320, 172, vert([m[0], m[1], m[2], m[3]], 0, 172)); T.rect(0, 0, 320, 14, m[0]); T.rect(0, 13, 320, 1, m[3]); T.rect(0, 118, 320, 54, vert([m[4], m[3], m[2]], 110, 176)); T.rect(0, 117, 320, 1, m[5]);
    T.rect(140, 70, 26, 102, 0); T.rect(142, 72, 22, 100, vert([m[1], m[2]], 72, 172)); T.rect(159, 122, 2, 7, m[5]); T.poli([[140, 172], [166, 172], [120, 200], [70, 200]], m[1]);
    pav(T, P, m.slice(0, 5), 172); for (let i = -6; i < 14; i++) T.linea(160 + (i * 26 - 80) * .8, 173, 160 + (i * 26 - 80) * 1.7, 200, m[1]);
    T.area(262, 0, 320, 200, null, (x, y, v) => ret([m[1], 0], (x - 262) / 34, x, y) === 0 || x > 300 ? 0 : v);
  },
  dietro(T, P, s, n, c) {
    const { l, m, f } = P, N = s.tot, g = 250 / (N - 1); for (let k = 0; k < N; k++) { const x = 28 + k * g, on = k < s.n, o = sin(s.t * 1.7 + k) * 1.5; T.linea(x, 14, x + o, 24, m[4]); T.poli([[x + o - 3, 23], [x + o + 3, 23], [x + o + 9, 31], [x + o - 9, 31]], on ? l[1] : m[1]); T.rect(x + o - 8, 31, 16, 2, on ? l[3] : m[3]); if (on) { T.oval(x + o, 34, 9, 5, vela(l[2], .55)); T.poli([[x - 7, 34], [x + 7, 34], [x + 26, 172], [x - 26, 172]], (a, b, v) => luceT(P, x, 34, 150, .8, .62)(a, b, v)); T.oval(x, 176, 28, 6, luce(P, .5)); } }
    if (s.lum > .03) { T.rect(286, 58, 34, 114, vela(l[2], s.lum)); T.rect(292, 64, 28, 108, (x, y, v) => s.lum > .6 ? ret(l.slice(1), .3 + (x - 292) / 40, x, y) : v); T.poli([[292, 172], [320, 172], [320, 192], [250, 192]], luce(P, s.lum * .8)); }
    if (s.ann) { const q = 1 - s.pr / .75, y = s.ann.a ? 124 : 160, r = 1.5 + q * 3; T.oval(306, y, r * 3.4, r * 2.2, vela(l[1], .4 * q)); T.oval(301, y, r, r * .8, l[3]); T.oval(312, y, r, r * .8, l[3]); }
    om(T, P, n, 172);
  },
  davanti(T, P, s) {
    const { f, l, m } = P; for (const e of s.L) { const x = round(e.x), w = s.t * 9; if (e.a) { T.oval(x, 176, 24, 3, ombra2(P, .5)); const o = round(sin(s.t * 4) * 1.4), y = 118 + o; const B = []; for (let i = 0; i <= 14; i++) B.push([x - 26 + i * 4, y + 14 + sin(i * .9 + w) * 3 + (i > 9 ? 2 : 0)]); T.poli([[x - 27, y - 1], [x + 30, y - 1], ...B.slice().reverse()], 1); T.poli([[x - 26, y], [x + 29, y], ...B.map(q => [q[0], q[1] - 1]).reverse()], (a, b) => ret(f.slice(1), .78 - (b - y) / 30 + sin((a - x) * .55 + w) * .2, a, b)); T.rect(x - 27, y - 4, 56, 5, 1); T.rect(x - 26, y - 3, 54, 3, f[4]); T.caps(x - 19, y - 5, 5, x - 11, y - 5, 5, 1); T.caps(x - 19, y - 5, 4, x - 11, y - 5, 4, f.slice(2)); for (const k of [-28, 29]) { T.caps(x + k, y - 12, 1.6, x + k, y + 5, 1.6, f.slice(1)); } T.caps(x - 28, y - 11, 1.4, x - 28, y - 2, 1.4, f.slice(1)); T.rect(x - 31, y + 3, 4, 4, l[3]); }
      else { T.oval(x, 174, 20, 3, ombra2(P, .6)); T.rect(x - 17, 157, 34, 9, 1); T.rect(x - 16, 160, 32, 4, cilo(f.slice(0, 4), 159, 165)); T.rect(x - 16, 157, 32, 4, (a, b) => ret(f.slice(2), .8 - (b - 157) * .2, a, b)); T.caps(x - 11, 157, 2.6, x - 5, 157, 2.6, f.slice(2)); for (const k of [-11, 11]) { T.linea(x + k, 165, x + k, 168, f[1]); T.oval(x + k, 169, 3.2, 3.2, 1); T.oval(x + k, 169, 2, 2, f[2]); T.metti(x + k + cos(w) * 1.6, 169 - sin(w) * 1.6, 1); } T.rect(x - 19, 160, 3, 3, l[3]); } }
  },
  robot(s, n) { let i = {}; if (s.n >= s.tot) i.x = 1; else if (n.x > 120) i.x = -1; else if (n.x < 90 && !s.L.length) i.x = 1; for (const l of s.L) { const d = l.x - n.x; if (l.a && d < 62 && d > -40) i = { giu: true }; if (!l.a && d < [38, 42, 45][s.tot / 2 - 3] && d > 20 && n.terra) i = { sp: true, s: true }; else if (!l.a && d < 60 && d > -30 && !n.terra) i.s = true; } return i; },
};

// ---------- 2. Il guardaroba: quando la lampadina si accende i cappotti guardano, e ci si ferma
const vestito = (T, P, R, x, w, y0, y1, k) => { const O = [[x - 5, y0], [x + 5, y0], [x + w * .5, y0 + 9], [x + w * .47, y0 + 40], [x + w * .6, y1 - 4], [x + w * .2, y1], [x - w * .25, y1 - 2], [x - w * .6, y1 - 5], [x - w * .47, y0 + 40], [x - w * .5, y0 + 9]]; T.poli(O.map(([a, b]) => [x + (a - x) * 1.05, b + (b > y0 + 20 ? 1 : -1)]), 1); T.poli(O, (a, b) => ret(R, .5 + sin((a - x) * .42 + k) * .22 - (a - x) / w * .5 - (b - y0) / 420, a, b)); T.linea(x + 1, y0 + 14, x + 2, y1 - 1, 1); for (let i = 0; i < 4; i++) T.metti(x + 5, y0 + 24 + i * 14, R[R.length - 1]); T.poli([[x - 6, y0 + 1], [x, y0 + 16], [x - 11, y0 + 10]], R[R.length - 1]); T.poli([[x + 6, y0 + 1], [x + 1, y0 + 16], [x + 11, y0 + 10]], R[R.length - 2]); T.oval(x, y0 + 3, 5.5, 4, 0); };
const CAP = [22, 58, 94, 130, 166, 202, 238, 274, 304];
const cappotti = {
  id: 'cappotti', nome: 'Il guardaroba', motto: 'Quando c’è luce, loro guardano.', via: [16, 172, 1],
  pal: { l: ['#100', '#311', '#522', '#843', '#b75', '#da8'], v: ['#021', '#132', '#254', '#486'], p: ['#113', '#225', '#347', '#569'], g: ['#a62', '#fc6', '#ffd'] },
  aiuti: ['Prima di accendersi, la lampadina ronza e trema.', 'Con il buio cammina. Quando la lampadina trema fermati: con la luce accesa nemmeno un passo, e mai a metà di un salto.'],
  morti: { visto: 'La luce era accesa e qualcosa si è mosso.' },
  inizia(s, c) { s.f = 0; s.q = 1.6; s.luce = 0; },
  piani: () => [[-10, 172, 340], [103, 154, 34], [203, 154, 34]], muri: () => [[103, 154, 34, 18], [203, 154, 34, 18]],
  passo(s, n, dt, i, c) {
    s.q -= dt; if (s.q <= 0) { s.f = (s.f + 1) % 3; s.q = [[1.5, 1.35, 1.15][c.lv] + c.r() * [1.1, 1, .9][c.lv], [.65, .52, .42][c.lv], [1.2, 1.4, 1.6][c.lv]][s.f]; c.ev.push([['clic', 'ronzio', 'accesa'][s.f], 1]); s.da = 0; } s.da = (s.da || 0) + dt; s.luce += ((s.f === 2 ? 1 : 0) - s.luce) * min(1, dt * 14);
    if (s.f === 2 && s.da > .16 && (abs(n.vx) > 12 || !n.terra)) { s.preso = n.x; s.morto = 'visto'; } if (n.x > 306) s.fatto = true;
  },
  forme: () => [],
  fondo(T, P) {
    const { l, v, p } = P; T.rect(0, 0, 320, 172, vert([0, l[0], l[1], l[2]], 0, 200)); T.rect(0, 12, 320, 8, 1); T.caps(0, 17, 3, 320, 17, 3, l.slice(1));
    CAP.forEach((x, i) => { T.linea(x, 17, x, 28, l[4]); T.linea(x, 26, x - 12, 34, l[3]); T.linea(x, 26, x + 12, 34, l[3]); vestito(T, P, [v, p, l.slice(0, 4)][i * 2 % 3], x, 34, 30, 132 + (i * 37 % 16), i * 2); });
    T.rect(0, 172, 320, 28, vert([l[4], l[3], l[2]], 168, 206)); T.rect(0, 172, 320, 1, l[5]); CAP.forEach((x, i) => T.poli([[x - 13, 173], [x + 13, 173], [x + 13 + (x - 160) * .3, 200], [x - 13 + (x - 160) * .3, 200]], l[1]));
    for (const [x, R] of [[103, v], [203, p]]) { T.rect(x, 154, 34, 18, 1); T.rect(x + 1, 155, 32, 16, vert([...R].reverse(), 150, 180)); T.rect(x + 1, 155, 32, 1, l[5]); for (const a of [5, 26]) T.rect(x + a, 154, 3, 18, vert([l[4], l[2]], 154, 172)); T.rect(x + 13, 160, 8, 2, l[5]); }
  },
  dietro(T, P, s, n) {
    const { l, g, v, p } = P, a = s.f === 1 ? (floor(s.t * 22) % 3 ? .15 : .7) : s.luce, bx = 160 + sin(s.t * 1.1) * 2; T.linea(160, 0, bx, 38, 0); T.rect(bx - 2, 36, 5, 5, l[4]);
    if (a > .08) { T.area(0, 20, 320, 200, null, luceT(P, bx, 46, 210, 1, a * 1.15)); T.oval(bx, 46, 11, 11, vela(g[1], a * .5)); } T.oval(bx, 46, 5, 6, 1); T.oval(bx, 46, 4, 5, a > .4 ? g[2] : a > .1 ? g[1] : g[0]);
    if (s.f !== 0) CAP.forEach((x, i) => { const R = [v, p, l.slice(0, 4)][i * 2 % 3], q = s.f === 2 ? min(1, s.da * 5) : .15 * abs(sin(s.t * 30 + i)), dx = max(-1, min(1, (n.x - x) / 40)); if (q > .05) { if (s.f === 2) { T.metti(x - 2 + dx * 2, 33, g[2]); T.metti(x + 2 + dx * 2, 33, g[2]); } for (const d of [-1, 1]) { const S = [x + d * 13, 44], e = [x + d * 17 + dx * 14 * q, 66 - 4 * q], m = [x + d * 10 + dx * 34 * q, 88 - 14 * q + sin(s.t * 3 + i + d) * 2]; T.caps(...S, 6, ...e, 5.5, 1); T.caps(...e, 5.5, ...m, 5, 1); T.caps(...S, 5, ...e, 4.5, R); T.caps(...e, 4.5, ...m, 4, R); T.oval(m[0], m[1] + 3, 3, 2.4, 0); } } });
    om(T, P, n, 172);
  },
  davanti(T, P, s, n) { if (!s.preso) return; const q = min(1, (s.tm || 0) * 3); for (const [i, d] of [[0, -1], [1, 1], [2, -1], [3, 1]]) { const R = [P.v, P.p, P.l.slice(0, 4), P.v][i], S = [n.x + d * (60 + i * 8), -8], m = [n.x + d * (6 - i), n.y - 46 + i * 9], z = [S[0] + (m[0] - S[0]) * q, S[1] + (m[1] - S[1]) * q], e = [(S[0] + z[0]) / 2 + d * 14, (S[1] + z[1]) / 2]; T.caps(...S, 10, ...e, 9, 1); T.caps(...e, 9, ...z, 6, 1); T.caps(...S, 9, ...e, 8, R); T.caps(...e, 8, ...z, 5, R); } },
  robot(s, n, c) { if (s.f === 0) { const m = [103, 203].find(x => n.x < x && x - n.x < 14); if (m && n.terra && n.y > 170) return s.q > .5 ? { x: 1, sp: true, s: true } : {}; if (n.su?.[1] === 154 && n.x > n.su[0] + 33 && s.q < .25) return {}; return { x: 1, s: true }; } return n.terra ? {} : { x: 1, s: true }; },
};

// ---------- 3. Il cassettone: i cassetti si aprono e si chiudono, il buio sale dal pavimento
const CX = c => 36 + c * 63, RY = [150, 119, 88], CIMA = 58;
const cassettone = {
  id: 'cassettone', nome: 'Il cassettone', motto: 'Si sale, prima che si richiuda.', via: [24, 184, 1], usa: 'Alza',
  pal: { l: ['#102', '#312', '#512', '#823', '#b54', '#e96'], n: ['#013', '#026', '#249', '#58c'], o: ['#641', '#c93', '#fe9'], s: ['#445', '#99a', '#dde'] },
  aiuti: ['Un cassetto trema prima di richiudersi.', 'Sali sui cassetti aperti, una fila alla volta, e lascia quello che trema. Il buio sale dal basso. In cima, a destra, la finestra va alzata: tieni premuto «Alza».'],
  morti: { buio: 'Il buio è salito dal pavimento. Bisogna arrivare in cima prima.' },
  inizia(s, c) { s.per = [4.4, 4, 3.7][c.lv]; s.F = [...Array(12)].map((_, i) => ((i % 4) * .29 + floor(i / 4) * .55 + c.r() * .08) % 1); s.E = Array(12).fill(0); s.B = 218; s.fin = 0; s.et = ''; },
  passo(s, n, dt, i, c) { s.F.forEach((f, k) => { const t = (s.t / s.per + f) % 1, a = t < .5 ? 1 : 0, v = s.E[k]; s.E[k] = max(0, min(1, v + (a ? 1 : -1) * dt * 6)); if (a && !v) c.ev.push(['apre', .8 + (k % 4) * .1, (k % 4) / 2 - .7]); if (!a && v === 1) c.ev.push(['chiude', .8 + (k % 4) * .1, (k % 4) / 2 - .7]); }); s.B -= dt * [1.9, 2.1, 2.2][c.lv]; if (n.y - 14 > s.B) s.morto = 'buio'; const qui = n.y <= CIMA && n.terra && n.x > 266, su = qui && i.u && !i.x; s.et = qui ? 'Alza' : ''; n.posa = su ? 'tira' : ''; if (su && !s.fin) c.ev.push(['scricchio', 1]); s.fin = max(0, min(1, (s.fin || 0) + (su ? dt / 1.1 : -dt * 1.5))); if (s.fin >= 1) s.fatto = true; },
  resta(s, k) { return (.5 - (s.t / s.per + s.F[k]) % 1) * s.per; },
  piani(s) { const P = [[-10, 184, 340], [28, CIMA, 264]]; s.E.forEach((e, k) => { if (e > .55) P.push([CX(k % 4), RY[floor(k / 4)], 58, k]); }); return P; },
  forme: () => [],
  fondo(T, P) {
    const { l, n, o, s } = P, r = seme(5); T.rect(0, 0, 320, 184, vert([0, n[0], n[1], n[2]], 0, 190)); 
    T.rect(262, 4, 50, 54, l[0]); T.rect(265, 6, 44, 50, vert([n[1], n[2], n[3]], 0, 60)); T.oval(296, 20, 8, 8, palla(s, 296, 20, 8)); T.rect(286, 6, 2, 50, l[1]); T.rect(265, 30, 44, 2, l[1]); T.rect(258, 55, 58, 3, l[4]);
    T.rect(24, CIMA, 272, 130, 1); T.rect(26, CIMA + 6, 268, 122, oriz([l[2], l[3], l[2], l[1]], 0, 320)); T.rect(20, CIMA, 280, 7, 1); T.rect(21, CIMA, 278, 6, cilo(l.slice(1), CIMA, CIMA + 8)); T.rect(21, CIMA, 278, 1, l[5]); for (let i = 0; i < 260; i++) { const x = 27 + r() * 262, y = 66 + r() * 116; T.rect(x, y, 3 + r() * 12, 1, ombra(P, 1)); }
    pav(T, P, l.slice(0, 4), 184); T.rect(26, 182, 268, 3, 0);
    for (let k = 0; k < 12; k++) { const x = CX(k % 4), y = RY[floor(k / 4)]; T.rect(x - 1, y - 1, 60, 28, 1); T.rect(x, y, 58, 26, 0); }
  },
  dietro(T, P, s) {
    const { l, o, s: st } = P; if (s.fin) { const h = round(s.fin * 24); T.rect(265, 56 - h, 44, h, 12); T.rect(265, 55 - h, 44, 2, l[4]); } s.E.forEach((e, k) => { const re = cassettone.resta(s, k), sc = re > 0 && re < .62 && e === 1 ? round(sin(s.t * 60)) : 0, x = CX(k % 4) - e * 2 + sc, y = RY[floor(k / 4)], w = 58 + e * 4, d = round(e * 5); if (e > .05) { T.rect(x, y - d, w, d + 3, 1); T.rect(x + 2, y - d + 1, w - 4, d + 1, 0); for (let q = 0; q < 4; q++) T.oval(x + 10 + q * 13, y + 1, 7, 3 + (k + q) % 3, cil([[st[0], st[1], st[2]], [l[1], l[3], l[5]], [P.n[1], P.n[2], P.n[3]]][(k + q) % 3], x + 2 + q * 13, x + 18 + q * 13)); }
      T.rect(x - 1, y, w + 2, 26 + d, 1); T.rect(x, y + 1, w, 24 + d, (a, b) => ret(l.slice(1), .58 + e * .16 - (b - y) / 60 + sin((b + a * .07) * 1.3 + k) * .07 - abs(a - x - w * .4) / 170, a, b)); T.rect(x, y + 1, w, 1, l[5]); T.rect(x + 3, y + 4, w - 6, 1, l[1]); T.rect(x + 3, y + 21 + d, w - 6, 1, l[4]); for (const q of [w * .25, w * .75]) { T.oval(x + q, y + 13 + d * .5, 3.4, 3.4, 1); T.oval(x + q, y + 13 + d * .5, 2.5, 2.5, palla(o, x + q, y + 13, 2.5)); } });
  },
  davanti(T, P, s) { const y = s.B; T.area(0, y - 10, 320, 200, null, (a, b, v) => { const h = y + sin(a * .06 + s.t * 1.4) * 3 + sin(a * .15 - s.t * 2.1) * 2; return b > h + 5 ? 0 : b > h ? vela(0, .55)(a, b, v) : b > h - 5 ? ombra(P, .5)(a, b, v) : v; }); },
  robot(s, n) { if (n.y <= CIMA && n.terra) return n.x < 276 ? { x: 1 } : { u: true }; const R = n.y > 170 ? 0 : RY.findIndex(y => abs(y - n.y) < 3) + 1; if (!n.terra) { const m = s.meta; const d = m - n.x; return { x: abs(d) > 5 ? Math.sign(d) : 0, s: true }; } if (R > 2 || R === 3) { s.meta = n.x; return { sp: true, s: true }; } let b = null; for (let c = 0; c < 4; c++) { const k = R * 4 + c, x = CX(c) + 29, d = abs(x - n.x), re = cassettone.resta(s, k); if (s.E[k] === 1 && re > .62 + d / 90 && d < (R ? 75 : 400) && (!b || re - d / 40 > b[1])) b = [x, re - d / 40]; } if (!b) { if (R && n.su) { const re = cassettone.resta(s, n.su[3]); if (re < .3) return {}; } return { x: R ? 0 : abs(n.x - 160) > 10 ? Math.sign(160 - n.x) : 0 }; } s.meta = b[0]; const d = b[0] - n.x; if (abs(d) < 40) return { x: abs(d) > 5 ? Math.sign(d) : 0, sp: true, s: true }; if (R && n.su && (d > 0 ? n.x > n.su[0] + 52 : n.x < n.su[0] + 6)) return { x: Math.sign(d), sp: true, s: true }; return { x: Math.sign(d) }; },
};

// ---------- 4. La tavola: una teiera versa, e il tè corre sulla tovaglia. I piattini restano asciutti
const PIAT = [62, 122, 182], CAD = 236;
const tavola = {
  id: 'tavola', nome: 'La tavola', motto: 'Nessuno ha chiesto altro tè.', via: [14, 172, 1],
  pal: { t: ['#201', '#412', '#723', '#a44', '#d86'], c: ['#224', '#447', '#88b', '#bce', '#fff'], b: ['#310', '#720', '#b52', '#fa6'], n: ['#012', '#123', '#235'] },
  aiuti: ['La teiera si inclina piano prima di versare.', 'L’onda non si salta: aspettala su un piattino, poi corri al successivo. Passa sotto il becco appena la teiera torna dritta.'],
  morti: { onda: 'L’onda di tè passa su tutta la tovaglia. Sui piattini non arriva.', getto: 'Sotto il becco mentre versa.' },
  inizia(s) { s.f = 0; s.q = 1.3; s.a = 0; s.O = []; s.g = 0; },
  piani: () => [[-10, 172, 340], ...PIAT.map(x => [x - 22, 157, 44])], muri: () => PIAT.map(x => [x - 17, 157, 34, 15]),
  passo(s, n, dt, i, c) {
    const v = [92, 104, 118][c.lv]; s.q -= dt; if (s.q <= 0) { s.f = (s.f + 1) % 4; s.q = [[1.7, 1.35, 1.05][c.lv], [.95, .8, .65][c.lv], [1, 1.1, 1.2][c.lv], .5][s.f]; if (s.f === 1) c.ev.push(['inclina', 1]); if (s.f === 2) { c.ev.push(['versa', 1]); s.O.push({ a: CAD, b: CAD }); } }
    s.a += ((s.f === 1 || s.f === 2 ? 1 : 0) - s.a) * min(1, dt * 4.5); s.g = s.f === 2 ? min(1, s.g + dt * 7) : max(0, s.g - dt * 6); for (const o of s.O) { o.a -= v * dt; if (s.f === 2 && o === s.O.at(-1)) o.b = CAD; else o.b -= v * dt; } s.O = s.O.filter(o => o.b > -20); if (n.x > 300) s.fatto = true;
  },
  forme: s => [...s.O.filter(o => o.b - o.a > 6).map(o => [['r', o.a + 4, 162, o.b - o.a - 4, 10], 'onda']), ...(s.g > .5 ? [[['r', CAD - 5, 70, 10, 100], 'getto']] : [])],
  fondo(T, P) {
    const { t, c, n } = P; T.rect(0, 0, 320, 150, vert([n[0], n[0], n[1], n[2], t[3], t[4]], -10, 152)); T.rect(0, 150, 320, 22, vert([t[1], t[2]], 150, 174)); T.rect(0, 150, 320, 1, P.b[3]);
    T.rect(90, 118, 2, 33, 1); T.rect(104, 134, 2, 17, 1); T.rect(90, 133, 16, 2, 1); T.rect(90, 118, 3, 12, 1); T.poli([[90, 151], [106, 151], [62, 158], [40, 158]], t[0]);
    T.rect(281, 88, 20, 84, 1); T.rect(282, 88, 18, 84, cil(c, 280, 302)); T.oval(291, 170, 28, 7, 1); T.oval(291, 169, 27, 6, palla(c, 291, 169, 27, 8)); T.oval(291, 88, 42, 6, 1); T.oval(291, 87, 41, 5, palla(c, 291, 85, 41, 8));
    pav(T, P, t, 172); for (let i = -8; i < 26; i++) T.linea(160 + (i - 9) * 22, 173, 160 + (i - 9) * 40, 200, ombra(P, .5)); T.poli([[264, 174], [318, 174], [250, 200], [150, 200]], t[0]);
  },
  dietro(T, P, s, n) {
    const { c, b } = P, a = -s.a * .62, X = 291, Y = 54, R = (x, y) => [X + x * cos(a) - y * sin(a), Y + x * sin(a) + y * cos(a)], tr = s.f === 1 ? sin(s.t * 40) * .6 : 0, L = (p, q, r1, r2) => { const u = R(...p), v = R(...q); return [u[0] + tr, u[1], r1, v[0] + tr, v[1], r2]; };
    for (const [e, k] of [[1.2, 1], [0, 0]]) { for (const [p, q] of [[[26, -14], [44, -18]], [[44, -18], [48, 2]], [[48, 2], [28, 14]]]) T.caps(...L(p, q, 4 + e, 4 + e), k || c); T.caps(...L([-24, 10], [-44, -6], 9 + e, 5.5 + e), k || c); T.caps(...L([-44, -6], [-54, -20], 5.5 + e, 4 + e), k || c); }
    T.oval(X + tr, Y, 33, 31, 1); T.oval(X + tr, Y, 32, 30, palla(c, X, Y, 32, 30)); const lid = R(0, -29); T.oval(lid[0], lid[1], 16, 5, 1); T.oval(lid[0], lid[1] - 1, 15, 4, palla(c, lid[0], lid[1], 15, 5)); const po = R(0, -37); T.oval(...po, 5, 5, 1); T.oval(...po, 4, 4, palla(b, ...po, 4)); for (let i = 0; i < 9; i++) { const q = R(-26 + i * 6.5, 6 + sin(i * 2.1) * 5); T.oval(...q, 2.4, 2, i % 2 ? b[2] : c[1]); T.metti(q[0], q[1], b[3]); }
    if (s.g > 0) { const [mx, my] = R(-56, -22), e = 172 * s.g + my * (1 - s.g); T.poli([[mx - 2, my], [mx + 4, my - 2], [CAD + 5, e], [CAD - 5, e]], (x, y) => ret(b, .55 + sin(x * 1.4 + y * .16 - s.t * 26) * .4, x, y)); T.oval(CAD, 170, 11 * s.g, 4, b[3]); }
    PIAT.forEach(x => { T.oval(x, 173, 25, 4, ombra2(P, .7)); T.poli([[x - 10, 172], [x + 10, 172], [x + 23, 158], [x - 23, 158]], 1); T.poli([[x - 9, 171], [x + 9, 171], [x + 22, 158], [x - 22, 158]], cil(c.slice(0, 4), x - 24, x + 24)); T.oval(x, 158, 23.5, 3.6, 1); T.oval(x, 158, 22.5, 2.7, (u, v) => ret(c, .8 - (u - x) / 90, u, v)); T.oval(x, 158.4, 13, 1.3, c[2]); }); om(T, P, n, n.x > 0 && PIAT.some(x => abs(x - n.x) < 22) && n.y < 160 ? 156 : 172);
  },
  davanti(T, P, s) { const { b } = P; for (const o of s.O) { T.area(o.a - 2, 156, o.b + 6, 186, (x, y) => { const h = min(1, (x - o.a + 2) / 10, (o.b + 6 - x) / 18), t = 172 - h * (10 + sin(x * .3 + s.t * 12) * 1.6), u = 172 + h * (9 + sin(x * .12 + s.t * 5) * 2); return y > t && y < u && !PIAT.some(p => y < 172 && abs(x - p) < 10 + (172 - y)); }, (x, y) => ret(b, y < 165 ? .95 : .6 - (y - 164) / 40 + sin(x * .22 + s.t * 9 + y) * .2, x, y)); if (o.a > 0) for (let k = 0; k < 4; k++) T.oval(o.a + k * 3 - 1, 160 - abs(sin(s.t * 9 + k * 2)) * 5, 1.5, 1.5, b[3]); } },
  robot(s, n, c) {
    const v = [92, 104, 118][c.lv], T0 = [1.7, 1.35, 1.05][c.lv], T1 = [.95, .8, .65][c.lv], versa = s.f === 0 ? s.q + T1 : s.f === 1 ? s.q : s.f === 3 ? s.q + T0 + T1 : 0, su = n.y < 160 && n.terra, m = PIAT.find(x => x > n.x + (su ? 8 : -20)), via = m || CAD + 12, tempo = (via - n.x) / 60 + .15, libero = !s.O.some(o => o.b > n.x - 16) && versa + (m ? (CAD - m) / v : 0) > tempo;
    if (!n.terra) { const k = PIAT.find(x => abs(x - n.x) < 20), d = k !== undefined && n.vy > 0 ? k - n.x : 9; return { x: abs(d) > 4 ? Math.sign(d) : 0, s: true }; } if (su && !libero) return {}; if (!su && m && m - 17 - n.x < 14 && m > n.x) return { x: 1, sp: true, s: true }; return { x: 1 };
  },
};

// ---------- 5. Il telefono: a ogni squillo il filo dà una frustata lungo il pavimento
const telefono = {
  id: 'telefono', nome: 'Il telefono', motto: 'Qualcuno deve riattaccare.', via: [150, 172, -1], usa: 'Prendi',
  pal: { m: ['#113', '#224', '#336', '#549', '#87b'], r: ['#300', '#611', '#b22', '#e54', '#fa8'], l: ['#420', '#853', '#d95', '#fd9'], o: ['#235', '#79b', '#cef'] },
  aiuti: ['Il telefono trema, squilla, e il filo frusta il pavimento partendo da lui.', 'Prendi la cornetta a sinistra e riportala al telefono, saltando ogni onda del filo. Va fatto due volte: la prima non basta.'],
  morti: { filo: 'La frustata del filo corre rasoterra. Si salta.' },
  inizia(s) { s.q = 1.4; s.O = []; s.ha = false; s.sq = 0; s.giri = 0; s.vola = 0; },
  piani: () => [[-10, 172, 340]], muri: () => [[268, 100, 60, 72]],
  passo(s, n, dt, i, c) {
    s.vola = max(0, s.vola - dt * 1.3); s.q -= dt; s.sq = max(0, s.sq - dt); if (s.q < .5 && !s.av) { s.av = 1; c.ev.push(['tintinna', 1]); } if (s.q <= 0) { s.av = 0; s.sq = .7; c.ev.push(['squillo', 1]); s.O.push({ x: 266 }); if (c.lv && c.r() < [0, .4, .6][c.lv]) s.O.push({ x: 266 + [0, 128, 140][c.lv] }); s.q = [2.5, 2.35, 2.1][c.lv] + c.r() * .5; }
    for (const o of s.O) o.x -= [108, 122, 138][c.lv] * dt; s.O = s.O.filter(o => o.x > (s.ha ? n.x - 40 : 40)); if (!s.ha) { s.et = abs(n.x - 38) < 20 && !s.vola ? 'Prendi' : ''; if (i.up && s.et) { s.ha = true; n.posa = 'porta'; c.ev.push(['prende', 1]); } } else { s.et = n.x > 232 ? 'Riattacca' : ''; if (i.up && s.et) { n.posa = ''; c.ev.push(['riattacca', 1]); s.ha = false; if (++s.giri >= 2) s.fatto = true; else { s.vola = 1; s.et = ''; s.q = 1.6; } } }
  },
  forme: s => s.O.filter(o => o.x < 264).map(o => [['c', o.x, 166, 9], 'filo']),
  fondo(T, P) {
    const { m, l } = P; T.rect(0, 0, 320, 172, vert([m[0], m[1], m[2], m[3]], 0, 172)); T.poli([[70, 22], [170, 22], [206, 150], [106, 150]], m[4]); T.poli([[117, 22], [121, 22], [157, 150], [153, 150]], m[2]); T.poli([[86, 80], [186, 80], [187, 84], [87, 84]], m[2]); T.rect(0, 150, 320, 22, m[1]); T.rect(0, 150, 320, 1, m[4]);
    pav(T, P, m.slice(0, 4), 172); T.poli([[276, 173], [320, 173], [290, 200], [200, 200]], m[0]);
    T.rect(272, 128, 52, 5, cilo(l, 128, 134)); T.rect(272, 133, 52, 1, 1); T.rect(276, 133, 5, 39, cil(l, 275, 282)); T.rect(312, 133, 5, 39, cil(l, 311, 318)); T.rect(281, 146, 31, 3, l[0]);
  },
  dietro(T, P, s, n) {
    const { r, m, l, o } = P, tr = s.q < .5 || s.sq > 0 ? round(sin(s.t * 70) * (s.sq > 0 ? 1.6 : .8)) : 0, x = 296 + tr, y = 128; om(T, P, n, 172);
    T.poli([[x - 21, y], [x + 21, y], [x + 13, y - 24], [x - 13, y - 24]], 1); T.poli([[x - 20, y - 1], [x + 20, y - 1], [x + 12, y - 23], [x - 12, y - 23]], (a, b) => ret(r, .7 - (a - x) / 45 - (b - y + 12) / 40, a, b)); T.oval(x, y - 11, 10, 9, 1); T.oval(x, y - 11, 9, 8, l[3]); for (let i = 0; i < 9; i++) T.oval(x + cos(i * .6 + .4) * 6, y - 11 - sin(i * .6 + .4) * 5.3, 1.3, 1.3, m[0]); T.oval(x, y - 11, 2.5, 2.5, r[2]); for (const d of [-9, 9]) { T.rect(x + d - 2, y - 30, 4, 7, 1); T.rect(x + d - 1, y - 29, 2, 6, r[3]); } if (s.sq > 0) for (let i = 0; i < 3; i++) { const q = (.7 - s.sq) * 40 + i * 7; T.anello(x, y - 26, 16 + q, 11 + q * .7, 1.3, vela(l[3], .5 * s.sq + .1)); }
  },
  davanti(T, P, s, n, c, mano) {
    const { r } = P, vx = 38 + 250 * s.vola, vy = 166 - sin(s.vola * PI) * 70 - s.vola * 40, fx = s.ha ? n.x + 4 : min(262, vx + 10), fy = s.ha ? n.y - 34 : vy + 3, x0 = 278, N = max(8, floor((x0 - min(fx, x0 - 20)) / 3)), pt = k => { const u = k / N, x = x0 + (fx - x0) * u; let y = 169; if (u < .06) y = 169 - (1 - u / .06) * 44; if ((s.ha || s.vola) && u > .9) y = 169 + (fy - 169) * ((u - .9) / .1) ** 2; for (const o of s.O) { const d = (x - o.x) / 13; if (abs(d) < 1) y -= (cos(d * PI) + 1) * 6.5; } return [x, y + (k & 1 ? 1.2 : -1.2)]; };
    let a = pt(0); for (let k = 1; k <= N; k++) { const b = pt(k); T.caps(...a, 2.2, ...b, 2.2, 1); a = b; } a = pt(0); for (let k = 1; k <= N; k++) { const b = pt(k); T.caps(...a, 1.2, ...b, 1.2, k & 1 ? r[3] : r[1]); a = b; }
    const h = (x, y, v) => { for (const [e, k] of [[1, 1], [0, 0]]) { if (v) { T.caps(x, y - 8, 2.6 + e, x, y + 8, 2.6 + e, k || r); T.caps(x, y - 9, 4 + e, x + 3, y - 9, 4 + e, k || r); T.caps(x, y + 9, 4 + e, x + 3, y + 9, 4 + e, k || r); } else { T.caps(x - 10, y, 2.6 + e, x + 10, y, 2.6 + e, k || r); T.caps(x - 11, y, 4 + e, x - 11, y + 2, 4 + e, k || r); T.caps(x + 11, y, 4 + e, x + 11, y + 2, 4 + e, k || r); } } }; if (s.ha) h(...(mano || [n.x, n.y - 36]), 1); else { h(vx, vy, 0); if (floor(s.t * 3) % 2 && !s.vola) T.anello(38, 166, 20, 9, 1.2, vela(P.l[3], .5)); }
  },
  robot(s, n, c) { const v = [108, 122, 138][c.lv], V = [...s.O.map(o => o.x), 266 + v * max(0, s.q)].filter(x => x > n.x + 4).sort((a, b) => a - b), d = V[0] - n.x, i = s.ha ? n.x > 238 ? { up: true } : { x: 1 } : n.x < 44 ? s.vola ? {} : { up: true } : { x: -1 }; if (!n.terra) return { x: s.ha ? 1 : 0, s: true }; if (!s.ha && i.x && d < 84) i.x = 0; if (d / (v + (i.x || 0) * 64) < .42 && d > 9) return { x: i.x, sp: true, s: true }; return i; },
};
export const SOGNI1 = [corsia, cappotti, cassettone, tavola, telefono];
