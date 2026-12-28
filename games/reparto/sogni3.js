// Sogni 11-15
import { ret, vert, oriz, raggio, palla, cil, cilo, ombra, ombra2, luce, luceT, vela, seme, grana } from './tela.js';
import { pav, om } from './sogni1.js';
const { sin, cos, abs, min, max, floor, ceil, round, PI, sign } = Math;

// ---------- 11. Il salotto: treni che attraversano la casa, su due binari
const MEN = 132, LT = 176;
const salotto = {
  id: 'salotto', nome: 'Il salotto', motto: 'Il prossimo treno passa di qui.', via: [120, 172, 1],
  pal: { w: ['#120', '#231', '#342', '#564', '#897'], b: ['#210', '#421', '#742', '#a74', '#da7'], f: ['#112', '#235', '#458', '#79b', '#bde'], l: ['#a30', '#f72', '#fc6', '#ffd'] },
  aiuti: ['Prima di ogni treno si accende un semaforo: ce n’è uno per ogni binario.', 'Semaforo basso: salta sulla mensola. Semaforo alto: scendi con Giù e resta giù sul pavimento. L’ultimo treno si ferma: è quello da prendere.'],
  morti: { basso: 'Il semaforo in basso annuncia un treno sul pavimento. Si sale sulla mensola.', alto: 'Il semaforo in alto annuncia un treno sulla mensola. Ci si abbassa sul pavimento.' },
  inizia(s, c) { s.tot = [5, 7, 9][c.lv]; s.n = 0; s.q = 1.2; s.f = 0; s.fila = 0; s.a = 0; },
  piani: (s, n) => n.scende > 0 ? [[-10, 172, 340]] : [[-10, 172, 340], [-10, MEN, 340]],
  passo(s, n, dt, i, c) {
    n.scende = max(0, (n.scende || 0) - dt); if (i.giu && n.terra && n.y < 140) { n.scende = .25; n.terra = false; n.vy = 30; n.giu = 0; } s.q -= dt;
    if (s.f === 0 && s.q <= 0) { let a = c.r() < .5 ? 1 : 0; if (s.fila > 1) a = 1 - s.a; if (s.n === s.tot) a = 0; s.fila = a === s.a ? s.fila + 1 : 1; s.a = a; s.v = c.r() < .5 ? 1 : -1; s.f = 1; s.q = [1.6, 1.3, 1.05][c.lv]; c.ev.push(['campanella', a ? 1.4 : .9]); if (s.n === s.tot) s.ult = 1; }
    else if (s.f === 1 && s.q <= 0) { s.f = 2; s.x = s.v > 0 ? -LT / 2 - 6 : 326 + LT / 2; c.ev.push(['treno', 1, -s.v * .8]); }
    else if (s.f === 2) { if (s.ult) { const m = 160, d = m - s.x; s.x += s.v * max(0, min(230, abs(d) * 1.9)) * dt; if (abs(d) < 3) { s.x = m; s.f = 3; c.ev.push(['sbuffa', 1]); } } else { s.x += s.v * [285, 310, 335][c.lv] * dt; if (s.x < -LT || s.x > 320 + LT) { s.f = 0; s.n++; s.q = [1, .8, .6][c.lv]; } } } else if (s.f === 3 && abs(n.x - 160) < 12 && n.y > 165 && n.terra) s.fatto = true;
  },
  forme: s => s.f === 2 && !(s.ult && abs(s.x - 160) < 60) ? [[['r', s.x - LT / 2, s.a ? MEN - 42 : 172 - 34, LT, s.a ? 42 : 34], s.a ? 'alto' : 'basso']] : [],
  fondo(T, P) {
    const { w, b, l, f } = P; T.rect(0, 0, 320, 172, vert([w[0], w[1], w[2], w[3]], 0, 172)); T.poli([[96, 0], [150, 0], [236, 131], [170, 131]], w[4]); 
    T.rect(0, 148, 320, 24, 1); T.rect(0, 149, 320, 23, vert([b[1], b[0]], 145, 175)); 
    for (const [y, h] of [[MEN, 46], [172, 38]]) for (const d of [0, 1]) { const x = d ? 320 : 0; T.oval(x, y - h + 18, 25, 21, 1); T.rect(x - 25, y - h + 18, 50, h - 18, 1); T.oval(x, y - h + 18, 23, 19, b[2]); T.rect(x - 23, y - h + 18, 46, h - 18, b[2]); for (let k = 0; k < 8; k++) { const a = PI + k * PI / 8; T.linea(x + cos(a) * 17, y - h + 18 + sin(a) * 14, x + cos(a) * 24, y - h + 18 + sin(a) * 20, b[0]); } T.oval(x, y - h + 18, 18, 15, 0); T.rect(x - 18, y - h + 18, 36, h - 18, 0); }
    T.rect(0, MEN, 320, 6, 1); T.rect(0, MEN, 320, 4, cilo(b.slice(1), MEN - 1, MEN + 5)); T.rect(0, MEN - 1, 320, 1, f[3]); for (let x = 40; x < 300; x += 60) { T.poli([[x, MEN + 5], [x + 5, MEN + 5], [x + 1, MEN + 16], [x, MEN + 16]], b[2]); }
    pav(T, P, b.slice(0, 4), 172); T.rect(0, 173, 320, 1, f[3]); for (let x = 0; x < 320; x += 11) T.rect(x, 175, 7, 2, b[0]); for (let y = 182; y < 200; y += 7) T.rect(0, y, 320, 1, b[0]);
  },
  dietro(T, P, s, n) {
    const { l, f, b, w } = P, fl = s.f === 1 && floor(s.t * 9) % 2, on = a => s.f && s.f < 3 && s.a === a; for (const [a, y] of [[1, 96], [0, 146]]) for (const x of [36, 284]) { T.rect(x - 1, y + 6, 3, (a ? MEN : 172) - y - 6, 1); T.rect(x - 5, y - 6, 11, 13, 1); T.rect(x - 4, y - 5, 9, 11, f[1]); const o = on(a) && (fl || s.f === 2); if (o) T.oval(x + .5, y + .5, 11, 11, vela(l[1], .4)); T.oval(x + .5, y + .5, 3.6, 3.6, o ? l[1] : b[0]); if (o) T.metti(x - 1, y - 1, l[3]); }
    if (s.f === 1) { const x = s.v > 0 ? 0 : 320, y = s.a ? MEN - 20 : 156, q = 1 - s.q / 1.6; T.oval(x, y, 8 + 14 * q, 5 + 10 * q, vela(l[2], .3 + .5 * q)); } const m = s.n / s.tot; for (let k = 0; k < s.tot; k++) { const x = 160 - s.tot * 5 + k * 10 + 5; T.rect(x - 3, 74, 7, 7, 1); T.rect(x - 2, 75, 5, 5, k < s.n ? l[2] : w[0]); } if (!(s.f > 1 && s.ult)) om(T, P, n, n.y <= MEN ? MEN : 172); if (s.f > 1 && s.ult) salotto.treno(T, P, s);
  },
  treno(T, P, s) {
    const { f, l, b } = P, y = s.a ? MEN : 172, h = s.a ? 42 : 34, x0 = s.x - LT / 2, v = s.v, X = a => v > 0 ? x0 + LT - a : x0 + a; const R = (a, w, yy, hh, c) => T.rect(v > 0 ? x0 + LT - a - w : x0 + a, yy, w, hh, c);
    R(0, 82, y - h, h - 3, 1); R(1, 80, y - h + 1, h - 5, cilo(P.rosso.concat(b[4]), y - h - 6, y - 2)); T.poli([[X(1), y - h + 4], [X(-7), y - 9], [X(-7), y - 3], [X(2), y - 3]], 1); R(0, 6, y - 8, 5, f[2]); R(60, 18, y - h + 5, 12, 1); R(61, 16, y - h + 6, 10, l[2]); R(8, 9, y - h - 6, 7, 1); R(28, 10, y - h - 3, 4, f[1]); T.oval(X(4), y - h + 12, 5, 5, 1); T.oval(X(4), y - h + 12, 4, 4, l[3]); R(0, 80, y - h + 20, 2, l[2]);
    for (const a of [86, 132]) { R(a, 44, y - h + 2, h - 5, 1); R(a + 1, 42, y - h + 3, h - 7, cilo(f.slice(1, 4), y - h, y)); R(a, 44, y - h + 1, 3, f[0]); for (let k = 0; k < 3; k++) { R(a + 4 + k * 13, 10, y - h + 9, 11, 1); R(a + 5 + k * 13, 8, y - h + 10, 9, l[k === 1 && a < 100 ? 2 : 3]); if (grana(a, k) > .4) { T.oval(X(a + 9 + k * 13), y - h + 16, 2.4, 3, f[0]); } } R(a + 1, 42, y - 9, 1, l[2]); } for (const a of [10, 26, 42, 66, 94, 122, 140, 168]) { T.oval(X(a), y - 4, 5, 4.5, 1); T.oval(X(a), y - 4, 3, 2.7, f[3]); const q = s.x * .2; T.metti(X(a) + cos(q) * 2, y - 4 + sin(q) * 2, 1); } if (s.f === 2) T.poli([[X(0), y - h + 10], [X(-90), y - h - 4], [X(-90), y - 2]], luce(P, .5));
    if (s.f === 3) { T.rect(150, y - 33, 20, 31, 1); T.rect(151, y - 32, 18, 30, vert([l[2], l[3]], y - 32, y)); }
  },
  davanti(T, P, s) { if (s.f === 2 && !s.ult) salotto.treno(T, P, s); if (s.f >= 2) for (let i = 0; i < 9; i++) { const u = (s.t * 1.1 + i / 9) % 1, x = s.x + s.v * (LT / 2 - 12) - s.v * u * 60; T.oval(x, (s.a ? MEN - 48 : 132) - u * 26 + sin(i * 3) * 4, 3 + u * 9, 2 + u * 6, vela(P.f[4], .6 * (1 - u))); } },
  robot(s, n) { if (s.ult && s.f === 3) return n.y < 160 ? { giu: true } : { x: abs(n.x - 160) < 5 ? 0 : sign(160 - n.x) }; if (!s.f) return {}; if (s.a === 0) { if (n.y > 160 && n.terra) return { sp: true, s: true }; return { s: true }; } if (n.y < 140 && n.terra && !n.scende) return { giu: true }; return n.terra ? { giu: n.y > 160 } : {}; },
};

// ---------- 12. La sartoria: un paio di forbici cammina sulla stoffa e la taglia alle spalle
const SU = 160, SEG = 96;
const sartoria = {
  id: 'sartoria', dona: { k: 'gomitolo', x: 1184, y: SU }, nome: 'La sartoria', motto: 'La stoffa finisce dove arrivano loro.', via: [70, SU, 1], largo: 1240, cam: (s, n) => max(n.x - 128, s.cx = max(s.cx || 0, 0)),
  pal: { b: ['#102', '#213', '#325', '#537'], t: ['#144', '#266', '#498', '#8cb', '#dfe'], r: ['#623', '#a45', '#e87', '#fca'], f: ['#223', '#556', '#99a', '#def'], o: ['#c92'] },
  aiuti: ['Le forbici non si fermano mai, ma vanno un po’ più piano di te.', 'Corri a destra. Salta strappi e bottoni; sotto gli aghi appesi tieni premuto Giù e continua a camminare.'],
  morti: { forbici: 'Le forbici ti hanno raggiunto. Ogni inciampo costa terreno.', strappo: 'Uno strappo nella stoffa. Si salta dal bordo.' },
  inizia(s, c) { s.x = -46; s.O = []; let u = -1; for (let k = 0; k < 10; k++) { let a = floor(c.r() * 3); if (a === u) a = (a + 1) % 3; if (k < 3) a = k; u = a; s.O.push([210 + k * SEG + floor(c.r() * 14), a]); } },
  piani(s) { const P = []; let x = s.x; for (const [o, a] of s.O) { if (a === 0) { P.push([x, SU, o - x]); x = o + 34; } if (a === 1) P.push([o, SU - 17, 26]); } P.push([x, SU, 1400]); return P.filter(p => p[2] > 0); }, muri: s => s.O.filter(o => o[1] === 1).map(([o]) => [o, SU - 17, 26, 17]),
  passo(s, n, dt, i, c) { const v = [45, 50, 54][c.lv]; s.x += v * dt * (n.x - s.x > 170 ? 1.25 : 1); if (floor(s.x / 24) !== s.k) { s.k = floor(s.x / 24); c.ev.push(['forbici', min(1, 40 / max(40, n.x - s.x) + .15), -.7]); } if (n.x < s.x + 34) s.morto = 'forbici'; if (n.y > 205) s.morto = 'strappo'; if (n.x > 1200) s.fatto = true; },
  forme: s => [],
  // i fili tesi non fanno male, ma in piedi non si passa
  opz(s, n) { for (const [o, a] of s.O) if (a === 2 && n.x > o - 9 && n.x < o + 16 && n.giu < .8) { if (n.x < o + 4) n.x = min(n.x, o - 7); n.vx = n.vp = min(0, n.vp); } return {}; },
  fondo(T, P) {
    const { b, t, r, f } = P, q = seme(4); T.rect(0, 0, 1240, 200, vert([b[0], b[1], b[2], b[3], r[1], r[2]], 0, 150)); T.rect(0, 134, 1240, 66, b[1]); T.rect(0, 134, 1240, 1, r[3]); for (let x = 0; x < 1240; x += 62) { const k = x / 62 % 6; if (k === 0) { T.poli([[x + 12, 66], [x + 48, 66], [x + 42, 96], [x + 52, 132], [x + 8, 132], [x + 18, 96]], 1); T.poli([[x + 13, 67], [x + 47, 67], [x + 41, 96], [x + 50, 131], [x + 10, 131], [x + 19, 96]], cil(r.slice(0, 3), x + 8, x + 54)); T.rect(x + 28, 132, 4, 28, f[0]); T.linea(x + 30, 67, x + 30, 130, r[0]); T.linea(x + 19, 96, x + 41, 96, r[0]); }
}  T.rect(0, 172, 1240, 28, 0);
  },
  dietro(T, P, s, n) {
    const { t, r, b, f } = P; let da = s.x + 20; const tel = (a, z) => { if (z <= a) return; T.rect(a, SU, z - a, 22, (x, y) => { const k = floor(x / 32), u = x % 32, w = y - SU, R = k % 2 ? t : r; if (w < 1) return R[R.length - 1]; if (u < 1) return R[0]; if ((u === 3 || u === 28) && y % 3) return R[R.length - 1]; const m = k % 4; if (m === 1 && (u >> 3) + (w >> 3) & 1) return ret(R, .4, x, y); if (m === 2 && (u + w) % 9 < 2) return R[R.length - 1]; if (m === 3 && u % 8 < 2) return R[1]; return ret(R, .72 - w / 40 + sin(x * .07) * .06, x, y); }); T.rect(a, SU + 22, z - a, 2, 1); for (const e of [a, z]) for (let i = 0; i < 6; i++) T.linea(e, SU + 2 + i * 3.4, e + (e === a ? -1 : 1) * (2 + grana(e | 0, i) * 5), SU + 5 + i * 3.8, t[3]); };
    for (const [o, a] of s.O) if (a === 0) { tel(da, min(o, 1240)); da = max(da, o + 34); } tel(da, 1240);
    for (const [o, a] of s.O) if (a === 1) { T.oval(o + 13, SU + 1, 17, 3, ombra2(P, .6)); for (const [d, R] of [[0, r], [8, t]]) { const y = SU - 5 - d; T.oval(o + 13, y + 2, 14, 5, 1); T.oval(o + 13, y - 1, 14, 5, 1); T.oval(o + 13, y + 1, 13, 4, R[1]); T.oval(o + 13, y - 1, 13, 4, palla(R, o + 13, y - 1, 13, 5, .65)); } for (const d of [-3, 3]) { T.oval(o + 13 + d, SU - 14, 1.5, .9, 1); } } else if (a === 2) { for (const y of [100, 107, 114, 121]) { T.linea(o - 26, y - 34, o + 4, y, f[2]); T.linea(o + 4, y, o + 34, y - 34, f[2]); } T.rect(o + 2, 62, 4, 64, 1); T.rect(o + 3, 62, 2, 64, r[2]); T.poli([[o + 1, 124], [o + 7, 124], [o + 4, 134]], f[3]); T.linea(o + 4, 0, o + 4, 62, f[2]); }
    T.rect(1204, 70, 36, 90, 1); T.rect(1207, 73, 33, 87, r[3]); if (n.y < SU + 3) om(T, P, n, SU);
  },
  davanti(T, P, s) {
    const { f, r } = P, x = s.x, k = x / 24 * PI, a = .2 + abs(sin(k)) * .3, px = x + 4, py = 84, pun = (g, l) => [px + sin(g) * l, py + cos(g) * l]; const lama = g => { const p = pun(g, 80 / cos(g) * .97), o = [cos(g), -sin(g)]; T.poli([[px - o[0] * 6, py - o[1] * 6], [px + o[0] * 6, py + o[1] * 6], p], 1); T.poli([[px - o[0] * 5, py - o[1] * 5], [px + o[0] * 4.6, py + o[1] * 4.6], [p[0], p[1] - 3]], (u, v) => ret(f, .35 + ((u - px) * o[0] + (v - py) * o[1]) / 9 + (sin(v * .11 + k) > .9 ? .5 : .1), u, v)); }, man = g => { const c = pun(g + PI, 44), m = pun(g + PI, 26); T.caps(px, py, 5, ...m, 5, 1); T.caps(px, py, 4, ...m, 4, f); T.anello(...c, 17, 21, 8, 1); T.anello(...c, 16, 20, 6, palla(P.rosso.concat(r[2]), ...c, 18, 22)); };
    man(-a); lama(-a); man(a); lama(a); T.oval(px, py, 5, 5, 1); T.oval(px, py, 4, 4, palla(f, px, py, 4)); T.linea(px - 2, py + 1, px + 2, py - 1, 1);
  },
  robot(s, n) { let i = { x: 1 }; if (!n.terra) return { x: 1, s: true }; for (const [o, a] of s.O) { const d = o - n.x; if (a === 0 && d < 7 && d > -4) i = { x: 1, sp: true, s: true }; if (a === 1 && d < 16 && d > 0 && n.y > SU - 5) i = { x: 1, sp: true, s: true }; if (a === 2 && d < 13 && d > -18) i = { x: 1, giu: true }; } return i; },
};

// ---------- 13. L'orologio: quattro pesi battono il tempo sempre nello stesso ordine
const PE = [66, 128, 190, 252], ORD = [[0, 2, 1, 3], [0, 2, 3, 1], [0, 3, 1, 2]];
const stesaO = (T, c, x) => T.poli([[x - 14, 174], [x + 14, 174], [x + 14 + (x - 160) * .4, 200], [x - 14 + (x - 160) * .4, 200]], c);
const orologio = {
  id: 'orologio', nome: 'L’orologio', motto: 'Batte sempre lo stesso colpo.', via: [20, 172, 1],
  pal: { o: ['#210', '#431', '#762', '#a94', '#db6', '#fe9'], n: ['#012', '#023', '#134', '#256'], a: ['#223', '#456', '#89a', '#cde'] },
  aiuti: ['I pesi cadono a tempo, sempre nello stesso ordine. Ascolta il battito prima di partire.', 'La catena di un peso trema prima della caduta. Fermati negli spazi fra un peso e l’altro, e passa mentre il peso risale.'],
  morti: { peso: 'Il peso cade un battito dopo che la sua catena trema.' },
  inizia(s, c) { s.b = [.64, .55, .48][c.lv]; s.o = ORD[floor(c.r() * 3)]; s.Y = [40, 40, 40, 40]; },
  piani: () => [[-10, 172, 340]], fase: (s, k) => (s.t / s.b - s.o[k] * 1.5 + 600) % 6, opz: (s, n, i, c) => ({ spinta: -[0, 5, 9][c.lv] }),
  // sei battiti: trema (0-1), cade e resta giù (1-2.6), risale (2.6-4), fermo in alto
  alt(q) { return q < 1 ? 74 : q < 1.22 ? 74 + 98 * ((q - 1) / .22) ** 2 : q < 2.4 ? 172 : q < 3.4 ? 172 - 98 * (q - 2.4) : 74; },
  passo(s, n, dt, i, c) { s.Y = PE.map((_, k) => orologio.alt(orologio.fase(s, k))); PE.forEach((x, k) => { const q = orologio.fase(s, k), p = (s.p ||= [])[k]; if (p !== undefined) { if (p > 5 && q < 1) c.ev.push(['tintinna', .6, x / 160 - 1]); if (p < 1.22 && q >= 1.22) { c.ev.push(['tonfo', 1 - k * .08, x / 160 - 1]); s.sc = .16; } } s.p[k] = q; }); s.sc = max(0, (s.sc || 0) - dt); if (n.x > 303) s.fatto = true; },
  forme: s => PE.map((x, k) => [['r', x - 17, s.Y[k] - 46, 34, 46], 'peso']),
  ruota(T, P, x, y, r, g, d, R) { T.area(x - r - 6, y - r - 6, x + r + 6, y + r + 6, (u, v) => { const a = u - x, b = v - y, q = Math.sqrt(a * a + b * b); if (q > r + 5) return false; if (q > r) return (Math.atan2(b, a) / PI / 2 * d + g + 9) % 1 < .55; if (q > r * .74 || q < r * .26) return q > 3; const w = (Math.atan2(b, a) / PI / 2 * 5 + g * 5 / d + 9) % 1; return w < .22; }, (u, v) => ret(R, .5 - (u - x) / r * .28 - (v - y) / r * .32, u, v)); },
  fondo(T, P) { const { o, n, a } = P; T.rect(0, 0, 320, 172, vert([n[0], n[0], n[1], n[2], n[3]], 0, 172)); T.oval(160, 96, 62, 62, a[0]); T.oval(160, 96, 60, 60, (x, y) => ret([a[1], a[2], a[3]], .95 - (x - 100) / 160 - (y - 40) / 300, x, y)); for (let i = 0; i < 12; i++) T.caps(160 + cos(i * PI / 6) * 50, 96 + sin(i * PI / 6) * 50, 1.4, 160 + cos(i * PI / 6) * 55, 96 + sin(i * PI / 6) * 55, 1.4, 1); T.rect(0, 0, 320, 12, 1); T.rect(0, 0, 320, 10, cilo(o.slice(0, 5), -4, 11)); for (const x of PE) { T.oval(x, 12, 12, 9, 1); T.oval(x, 12, 11, 8, palla(o, x, 12, 11, 8)); T.oval(x, 12, 3, 3, 1); } pav(T, P, o.slice(0, 5), 172, 28); for (const x of PE) stesaO(T, o[0], x); T.rect(306, 104, 14, 68, 1); T.rect(308, 106, 12, 66, o[5]); },
  dietro(T, P, s, n) { const { o, n: z, a } = P; const g = sin(s.t * PI / s.b / 2) * .3, px = 160 + sin(g) * 118, py = cos(g) * 118; T.caps(160, 0, 1.6, px, py, 1.6, o[2]); T.oval(px, py, 15, 15, 1); T.oval(px, py, 14, 14, palla(o.slice(0, 5), px, py, 14)); T.oval(px, py, 6, 6, z[1]); if (s.sc > 0) PE.forEach((x, k) => { if (s.Y[k] > 170) for (const d of [-1, 1]) for (let i = 0; i < 4; i++) T.oval(x + d * (19 + (.16 - s.sc) * 90 + i * 3), 170 - i * 2, 3 - i * .5, 2, vela(o[4], .5)); }); om(T, P, n, 172); },
  davanti(T, P, s) { const { o, a } = P; PE.forEach((x, k) => { const q = orologio.fase(s, k), j = q < 1 ? round(sin(s.t * 55) * 1.4) : 0, y = s.Y[k], X = x + j; T.oval(x, 175, 18 * min(1, .5 + (y - 74) / 200), 3, ombra2(P, .6)); for (let v = 14; v < y - 50; v += 5) { T.anello(X, v, 2.6, 3.4, 1.4, v % 10 ? o[3] : o[4]); } T.anello(X, y - 50, 5, 5, 2, o[4]); T.rect(X - 17, y - 46, 34, 46, 1); T.rect(X - 16, y - 45, 32, 44, cil(o, X - 18, X + 18)); for (const e of [y - 45, y - 38, y - 7]) T.rect(X - 16, e, 32, 1, o[0]); T.rect(X - 16, y - 2, 32, 1, o[5]); T.oval(X, y - 22, 9, 9, 1); T.oval(X, y - 22, 8, 8, palla(a, X, y - 22, 8)); T.linea(X, y - 22, X, y - 28, 1); T.linea(X, y - 22, X + sin(s.o[k] * 1.57) * 5, y - 22 - cos(s.o[k] * 1.57) * 5, P.rosso[1]); }); },
  robot(s, n, c) { const v = [62, 56, 52][c.lv], isole = [20, 97, 159, 221, 320], k = isole.findIndex(x => abs(x - n.x) < 9); if (k < 0) { const m = isole.filter(x => x > n.x - 9)[0]; return { x: sign(m - n.x) }; } if (k > 3) return { x: 1 }; let ok = true; const d = PE[k] - n.x, q0 = orologio.fase(s, k); for (let t = 0; t < 1.6; t += .05) { const x = n.x + max(0, t - .16) * v; if (abs(x - PE[k]) < 30 && orologio.alt((q0 + t / s.b) % 6) > 112) ok = false; } return ok ? { x: 1 } : n.x < isole[k] - 5 ? { x: 1 } : {}; },
};

// ---------- 14. La palla di vetro: qualcuno la scuote, e bisogna reggersi a qualcosa
const PA = [74, 140, 206, 266];
const palla14 = {
  id: 'neve', nome: 'La palla di vetro', motto: 'Fuori, qualcuno guarda.', via: [22, 170, 1], usa: 'Reggiti',
  pal: { n: ['#013', '#125', '#248', '#48b', '#9ce', '#eff'], v: ['#021', '#143', '#275'], b: ['#311', '#633', '#a65'], l: ['#c72', '#fc5', '#ffc'], o: ['#143', '#385', '#7c8'] },
  aiuti: ['L’occhio si allarga e la neve si alza da terra un attimo prima di ogni scossa.', 'Vai da un lampione all’altro. Quando la neve si alza, tieni premuto «Reggiti» accanto a un lampione finché tutto si ferma.'],
  morti: { scossa: 'Durante la scossa ci si regge a un lampione, tenendo premuto.' },
  inizia(s) { s.f = 0; s.q = 2; s.d = 1; s.k = 0; }, piani: () => [[-10, 170, 340]],
  opz: (s, n, i) => ({ vel: s.tien ? 0 : 1, nosalto: s.tien }),
  passo(s, n, dt, i, c) { s.q -= dt; const vic = PA.find(x => abs(x - n.x) < 13); s.et = vic ? 'Reggiti' : ''; s.tien = !!(vic && i.u && n.terra); n.posa = s.tien ? 'afferra' : ''; if (s.tien) { n.x += (vic - 7 * n.d - n.x) * min(1, dt * 10); } if (s.q <= 0) { s.f = (s.f + 1) % 3; s.q = [[2.5, 2.1, 1.8][c.lv] + c.r() * .4, [1.15, .95, .8][c.lv], 1.25][s.f]; if (s.f === 1) c.ev.push(['vetro', 1]); if (s.f === 2) { s.d = -s.d; c.ev.push(['scossa', 1]); } } if (s.f === 2 && s.q < 1.12 && !s.tien) { n.vx = 240 * s.d; n.vy = -150; s.morto = 'scossa'; } s.k += ((s.f === 2 ? sin((1.25 - s.q) * 14) * s.q : 0) - s.k) * min(1, dt * 20); if (n.x > 302) s.fatto = true; },
  forme: () => [],
  fondo(T, P) {
    const { n, v, b, l } = P, q = seme(6); T.rect(0, 0, 320, 200, vert([n[0], n[1], n[2], n[2]], 0, 200)); for (const i of [2, 5, 11]) { const x = i * 22 - 6 + q() * 8, h = 34 + q() * 34, y = 158; for (let k = 0; k < 4; k++) { const w = 15 - k * 3.2, Y = y - k * h / 4.6; T.poli([[x - w, Y], [x, Y - h / 2.6], [x + w, Y]], 1); T.poli([[x - w + 1, Y - 1], [x, Y - h / 2.6 + 1], [x + w - 1, Y - 1]], (a, c) => ret(v, .55 - (a - x) / w * .4, a, c)); T.linea(x - w + 2, Y - 2, x - 2, Y - h / 2.6 + 3, n[4]); } }
    T.area(0, 140, 320, 200, (x, y) => y > 158 + sin(x * .018 + 1) * 7, (x, y) => ret(n.slice(2), .5 + sin(x * .04) * .1, x, y)); T.area(0, 160, 320, 200, (x, y) => y > 169 + (x < 20 || x > 300 ? 0 : sin(x * .05) * .8), (x, y) => ret(n.slice(3), 1.05 - (y - 170) / 34 + sin(x * .05) * .08, x, y));
    T.rect(286, 116, 34, 54, 1); T.rect(287, 118, 33, 52, cil(b, 270, 330)); T.poli([[276, 120], [306, 90], [320, 98], [320, 120]], 1); T.poli([[279, 118], [306, 92], [320, 100], [320, 118]], (x, y) => ret(n.slice(3), .9 - (y - 92) / 60, x, y)); T.rect(300, 130, 16, 40, 1); T.rect(301, 131, 14, 39, l[1]); T.rect(290, 126, 8, 10, 1); T.rect(291, 127, 6, 8, l[2]);
  },
  dietro(T, P, s, n) {
    const { n: z, o, l, b, v } = P, ap = s.f === 1 ? min(1, .35 + (1 - s.q) * 1.1) : s.f === 2 ? 1 : .35 + sin(s.t * .7) * .04, bl = s.t % 4.3 < .16 && s.f === 0 ? .1 : 1, X = 160 + (n.x - 160) * .12, H = 42 * ap * bl; T.area(60, 60 - H, 260, 60 + H, (x, y) => { const u = (x - 160) / 96; return abs(u) < 1 && abs(y - 60) < H * (1 - u * u); }, (x, y, c) => { const a = x - X, e = y - 60, q = Math.sqrt(a * a + e * e); if (q < 13) return 0; if (q < 33) return ret([o[0], o[1], o[2], o[1]], (q - 13) / 20 + sin(Math.atan2(e, a) * 14) * .16, x, y); if (q < 35) return 1; return ret([z[2], z[3], z[4]], .95 - abs(x - 160) / 120, x, y); }); if (H > 6) { T.oval(X - 8, 52, 4, 3, z[5]); for (const d of [-1, 1]) for (let u = -94; u < 94; u += 2) T.metti(160 + u, 60 + d * H * (1 - (u / 96) ** 2), 1); } T.area(60, 10, 260, 110, null, (x, y, c) => (x + y * 2) % 5 ? c : P.giu[c]);
    PA.forEach((x, k) => { const vi = abs(x - n.x) < 13; T.oval(x, 171, 9, 2.5, ombra(P, .7)); T.rect(x - 2, 92, 5, 78, 1); T.rect(x - 1, 92, 3, 78, cil([v[0], v[1], v[2]], x - 1, x + 2)); T.poli([[x - 6, 170], [x - 3, 162], [x + 4, 162], [x + 7, 170]], 1); T.poli([[x - 7, 80], [x + 8, 80], [x + 5, 93], [x - 4, 93]], 1); T.poli([[x - 5, 81], [x + 6, 81], [x + 4, 92], [x - 3, 92]], l[1]); T.rect(x - 1, 83, 3, 7, l[2]); T.poli([[x - 9, 80], [x, 73], [x + 1, 73], [x + 10, 80]], 1); T.linea(x - 6, 78, x + 7, 78, z[5]); T.area(x - 34, 60, x + 34, 130, null, luceT(P, x, 88, 34, 1, .8)); }); om(T, P, n, 170);
  },
  davanti(T, P, s) {
    const { n: z } = P, su = s.f === 1 ? (1 - s.q) : 0; for (let i = 0; i < 120; i++) { const g = grana(i, 7), v = 14 + g * 22; let x = grana(i, 3) * 320 + sin(s.t * .8 + i) * 8, y = (grana(i, 5) * 200 + s.t * v) % 178; if (s.f === 1) y = 172 - (172 - y) * (.3 + .7 * min(1, abs(1 - su))) - g * su * 60; if (s.f === 2) { const a = s.t * (5 + g * 4) + i; x = 160 + cos(a) * (30 + g * 130); y = 92 + sin(a) * (20 + g * 78); } T.rect(x, y, g > .8 ? 2 : 1, g > .8 ? 2 : 1, z[g > .5 ? 5 : 4]); }
    for (let y = 0; y < 200; y++) { const w = max(0, (1 - Math.sqrt(max(0, 1 - ((y - 96) / 128) ** 2))) * 90 + 3); for (const d of [0, 1]) for (let k = 0; k < w; k++) { const x = d ? 319 - k : k; T.metti(x, y, k > w - 2 ? z[4] : k > w - 5 ? luce(P, .6) : (a, b, c) => P.giu[P.giu[c]]); } } T.caps(24, 40, 2, 15, 78, 1, vela(z[5], .6)); T.oval(29, 28, 2.5, 3, z[5]);
    if (abs(s.k) > .02) { const r = new Uint8Array(T.w); for (let y = 0; y < T.h; y++) { const d = round((y - 170) * s.k * .16), i = y * T.w; r.set(T.p.subarray(i, i + T.w)); for (let x = 0; x < T.w; x++) T.p[i + x] = r[max(0, min(T.w - 1, x + d))]; } }
  },
  robot(s, n, c) { const p = PA.find(x => abs(x - n.x) < 11), m = PA.find(x => x > n.x + (p ? 14 : 0)), X = m ?? 304, tempo = (X - n.x) / 60 + .35, rest = s.f === 0 ? s.q + [1.15, .95, .8][c.lv] : s.f === 1 ? s.q : -1; if (s.f === 2 || (p && rest < tempo)) return p ? { u: true } : { x: sign(X - n.x) }; if (n.x < 40 && rest < tempo + .1) return { x: 1 }; return { x: 1 }; },
};

// ---------- 15. Le persiane: il buio entra da sinistra, e si ferma solo aprendo le finestre
const FI = [92, 154, 216, 282];
const persiane = {
  id: 'persiane', nome: 'Le persiane', motto: 'Fuori sta già facendo giorno.', via: [60, 172, 1], usa: 'Alza',
  pal: { m: ['#012', '#123', '#245', '#467', '#79a', '#bcc'], c: ['#547', '#a56', '#e86', '#fc8', '#fec'], f: ['#223', '#667', '#aab', '#eef'], n: ['#102', '#214'] },
  aiuti: ['Il buio avanza sempre. Ogni finestra aperta lo ricaccia indietro.', 'Tieni premuto «Alza» sotto ogni finestra. Due occhi bassi nel buio annunciano un’onda: lascia e salta da dove sei. La persiana resta dov’era.'],
  morti: { buio: 'Il buio ti ha raggiunto. Solo le finestre aperte lo ricacciano.', onda: 'Le onde di buio corrono rasoterra. Si saltano.' },
  inizia(s, c) { s.D = -26; s.A = [0, 0, 0, 0]; s.O = []; s.q = 3; s.L = 0; }, piani: () => [[-10, 172, 340]],
  opz: (s, n, i) => ({ vel: s.alza ? 0 : 1 }),
  passo(s, n, dt, i, c) {
    const k = FI.findIndex((x, j) => abs(x - n.x) < 16 && s.A[j] < 1); s.et = k >= 0 ? 'Alza' : ''; s.alza = k >= 0 && i.u && n.terra; n.posa = s.alza ? 'tira' : ''; if (s.alza) { s.A[k] = min(1, s.A[k] + dt / [1.5, 1.75, 2][c.lv]); if (floor(s.A[k] * 9) !== s.g) { s.g = floor(s.A[k] * 9); c.ev.push(['catena', 1.3]); } if (s.A[k] >= 1) { s.D = max(-30, s.D - [80, 62, 50][c.lv]); s.L = 1; c.ev.push(['alba', 1 + s.A.filter(v => v >= 1).length * .12]); } }
    s.L = max(0, s.L - dt); s.D += [13, 16.5, 20][c.lv] * dt * (s.L ? 0 : 1); s.q -= dt; if (s.q <= 0) { s.q = [3.6, 3, 2.5][c.lv]; s.O.push({ x: s.D - 75 }); c.ev.push(['onda', 1]); } for (const o of s.O) o.x += [92, 104, 116][c.lv] * dt; s.O = s.O.filter(o => o.x < 340); if (n.x < s.D + 6) s.morto = 'buio'; if (s.A.every(v => v >= 1)) { s.fine = (s.fine || 0) + dt; s.O = []; s.D -= 90 * dt; if (s.fine > 1.3) s.fatto = true; }
  },
  forme: s => s.O.filter(o => o.x > s.D - 4).map(o => [['c', o.x, 167, 9], 'onda']),
  fondo(T, P) {
    const { m, f, c } = P; T.rect(0, 0, 320, 172, vert([m[1], m[2], m[2], m[1]], -10, 190)); T.rect(0, 122, 320, 50, vert([m[3], m[2], m[1]], 118, 176)); T.rect(0, 120, 320, 2, m[4]); T.rect(0, 0, 320, 8, m[0]); 
    for (const x of FI) { T.rect(x - 23, 22, 46, 84, 1); T.rect(x - 22, 23, 44, 82, m[4]); T.rect(x - 19, 26, 38, 76, vert([c[0], c[1], c[2], c[3], c[4]], 26, 104)); T.oval(x - 4 + (x % 7) * 2, 88, 8, 8, c[4]); for (let i = 0; i < 6; i++) { const h = 5 + (x * 7 + i * 31) % 13; T.rect(x - 19 + i * 6.4, 102 - h, 6, h, c[0]); } T.rect(x - 1, 26, 2, 76, m[4]); T.rect(x - 19, 62, 38, 2, m[4]); T.rect(x - 25, 104, 50, 5, 1); T.rect(x - 24, 104, 48, 3, m[5]); }
    pav(T, P, m.slice(0, 5), 172); for (let x = -160; x < 480; x += 28) T.linea(160 + (x - 160) * .8, 173, 160 + (x - 160) * 1.4, 200, m[1]); const bx = 268; T.rect(bx - 16, 122, 3, 50, 1); T.rect(bx + 48, 132, 4, 40, 1); T.rect(bx - 14, 146, 64, 14, 1); T.rect(bx - 13, 147, 62, 12, cilo(f, 146, 160)); T.rect(bx - 13, 158, 62, 2, f[1]); T.caps(bx - 5, 143, 6, bx + 3, 143, 6, 1); T.caps(bx - 5, 143, 5, bx + 3, 143, 5, f); T.poli([[bx + 6, 148], [bx + 10, 138], [bx + 30, 136], [bx + 46, 140], [bx + 50, 156], [bx + 6, 156]], 1); T.poli([[bx + 7, 148], [bx + 11, 139], [bx + 30, 137], [bx + 45, 141], [bx + 49, 155], [bx + 7, 155]], (x, y) => ret(f, .8 - (y - 136) / 30 + sin(x * .5) * .12, x, y)); T.oval(bx, 139, 5, 5, 1); T.oval(bx, 139, 4, 4, P.pelle[2]); T.oval(bx - 2, 137, 5, 4, P.cap[0]); T.rect(bx - 14, 161, 2, 11, 1); 
  },
  dietro(T, P, s, n) { const { m, f, c } = P; FI.forEach((x, k) => { const a = s.A[k], h = 76 * (1 - a); if (h > 1) { T.rect(x - 19, 26, 38, h, (u, v) => { const e = floor(v - 26 - h) % 5; return e === 0 || e === -5 ? 1 : ret(m.slice(1), .55 - (((v - 26 - h) % 5 + 5) % 5) * .11, u, v); }); T.rect(x - 19, 25 + h, 38, 2, m[5]); } T.linea(x + 21, 24, x + 21, 112 + (s.alza && abs(n.x - x) < 16 ? sin(s.t * 9) * 5 : 0), f[2]); if (a > .05) { T.poli([[x - 19, 26 + h], [x + 19, 26 + h], [x + 19 - 36, 172], [x - 19 - 36, 172]], luce(P, .12)); T.poli([[x - 52, 176], [x - 14, 176], [x - 28, 176 + 22 * a], [x - 70, 176 + 22 * a]], (u, v, q) => ret([m[3], c[2], c[3], c[4]], .5 + a * .3 - (v - 176) / 60, u, v)); } }); om(T, P, n, 172); },
  davanti(T, P, s) {
    const { n: z } = P; for (const o of s.O) { T.area(o.x - 26, 140, o.x + 12, 178, (x, y) => { const u = (x - o.x) / (x > o.x ? 10 : 24); return abs(u) < 1 && y > 172 - (1 - abs(u)) ** .7 * (15 + sin(s.t * 20 + x) * 1); }, (x, y) => ret([0, z[0], z[1]], (172 - y) / 18, x, y)); T.metti(o.x + 2, 163, P.c[3]); T.metti(o.x + 5, 164, P.c[3]); }
    const D = s.D; if (D > -28) { T.area(0, 0, D + 26, 200, null, (x, y, v) => { const e = D + sin(y * .07 + s.t * 1.7) * 6 + sin(y * .19 - s.t * 2.6) * 3 - 2; return x < e - 6 ? 0 : x < e ? ret([0, z[0], z[1]], (x - e + 6) / 6, x, y) : x < e + 8 ? vela(0, .55 - (x - e) / 18)(x, y, v) : x < e + 18 ? ombra(P, .4)(x, y, v) : v; }); for (let i = 0; i < 6; i++) { const y = 26 + i * 27 + sin(s.t + i) * 4, L = 10 + sin(s.t * 2.2 + i * 1.7) * 7; T.caps(D - 4, y, 4, D + L, y + sin(s.t * 3 + i) * 4, .8, 0); } }
    for (const o of s.O) if (o.x < D + 20) { const q = min(1, max(.3, (o.x - D + 80) / 60)); T.oval(o.x + 1, 164, 1.6 * q, 1.3 * q, P.c[3]); T.oval(o.x + 6, 164.5, 1.6 * q, 1.3 * q, P.c[3]); }
  },
  robot(s, n, c) { const o = s.O.find(o => o.x < n.x + 6 && n.x - o.x < 48 && n.x - o.x > 4), k = FI.findIndex((x, j) => s.A[j] < 1); if (!n.terra) return { s: true, x: s.O.some(o => abs(o.x - n.x) < 60) ? -1 : k >= 0 && FI[k] - n.x > 8 ? 1 : 0 }; if (o && n.x - o.x < [31, 33, 36][c.lv]) return { sp: true, s: true }; if (k < 0) return {}; const d = FI[k] - n.x; return abs(d) > 9 ? { x: sign(d) } : { u: true }; },
};
export const SOGNI3 = [salotto, sartoria, orologio, palla14, persiane];
