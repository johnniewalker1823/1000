// Il disegno di Raffica: manifesto da aviatori, tinte piatte, bordo chiaro da figura ritagliata. Nessuna regola di gioco qui.
import { clamp, lerp, TAU } from '../../js/util.js';
import { L, dx } from './volo.js';
const { sin, cos, PI, abs, max, min, floor } = Math;
const P = s => new Path2D(s), CREMA = '#fff1d0';
const esa = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mesc = (a, b, k) => { const A = esa(a), B = esa(b), l = k * (1 - k) * .55; return `rgb(${A.map((v, i) => Math.round(lerp(lerp(v, B[i], k), [255, 226, 200][i], l))).join()})`; };

/* ---------- aereo di chi gioca ---------- */
const FUS = {
  airone: [P('M-27 -1 Q-26 -5 -14 -6 L4 -8 Q18 -8 20 0 Q18 8 4 8 L-10 6 Q-25 4 -27 -1Z'), P('M-26 1 Q0 3 20 1 Q18 8 4 8 L-10 6 Q-24 4 -26 1Z')],
  testuggine: [P('M-26 -2 L-20 -8 L-4 -11 L14 -10 L21 -3 L20 7 L8 11 L-12 9 L-25 4Z'), P('M-25 2 L21 2 L20 7 L8 11 L-12 9 L-25 4Z')],
  rostro: [P('M-26 -1 Q-22 -5 -10 -6 L10 -7 L20 -5 L20 6 L8 7 L-10 6 Q-24 4 -26 -1Z'), P('M-25 1 L20 1 L20 6 L8 7 L-10 6 Q-23 4 -25 1Z')],
  bombe: [P('M-26 -3 Q-22 -7 -10 -8 L6 -9 Q19 -8 20 0 Q18 13 2 14 L-6 13 Q-18 8 -26 -3Z'), P('M-22 2 Q0 5 20 2 Q17 13 2 14 L-6 13 Q-16 9 -22 2Z')],
  libellula: [P('M-30 -2 L-12 -3 Q-2 -8 12 -6 Q19 -4 19 0 Q17 6 6 6 L-10 3 L-30 0Z'), P('M-29 0 L18 1 Q16 6 6 6 L-10 3 L-30 0Z')],
};
const PINNA = P('M-28 -2 L-29 -17 Q-22 -18 -17 -12 L-11 -4Z'), PINNA2 = P('M-31 -1 L-34 -13 Q-28 -15 -24 -9 L-19 -2Z');
// o: { arma, corpo, motore, c: [tinta, ombra, fregio], roll, gas, t, contorno }
export function aereo(g, o) {
  const k = cos(o.roll || 0), q = sin(o.roll || 0), [c1, c2, c3] = o.c, bordo = o.contorno || CREMA, F = FUS[o.corpo], lunga = o.motore === 'aliante', ap = lunga ? 40 : o.corpo === 'libellula' ? 24 : 28, corda = lunga ? 10 : o.corpo === 'testuggine' ? 18 : 15, su = k < 0 ? -1 : 1, kk = su * max(.42, abs(k)), pin = o.corpo === 'libellula' ? PINNA2 : PINNA;
  const ala = (v, tinta) => { const s = ap * v; if (abs(s) < 1) return; g.beginPath(); g.moveTo(9, 0); g.lineTo(7 - (lunga ? 5 : 3), s); g.lineTo(7 - corda * .72, s); g.lineTo(8 - corda, 0); g.closePath(); g.lineWidth = 3.4; g.strokeStyle = bordo; g.stroke(); g.fillStyle = tinta; g.fill(); g.fillStyle = c3; g.beginPath(); const a = s * .72, b = s * .86; g.moveTo(5.5, a); g.lineTo(5, b); g.lineTo(8 - corda * .85, b); g.lineTo(8 - corda * .88, a); g.fill(); };
  g.lineJoin = 'round'; g.lineCap = 'round'; ala(-q, c2);
  g.save(); g.scale(1, kk); g.strokeStyle = bordo; g.lineWidth = 4.4; g.stroke(F[0]); g.stroke(pin);
  if (o.motore === 'barca') { g.fillStyle = bordo; g.beginPath(); g.moveTo(-19, 12); g.lineTo(20, 11); g.lineTo(15, 21); g.lineTo(-10, 21); g.closePath(); g.stroke(); g.fillStyle = '#c98a4b'; g.fill(); g.fillStyle = '#8f5a2c'; g.beginPath(); g.moveTo(-15, 16); g.lineTo(17.5, 16); g.lineTo(15, 21); g.lineTo(-10, 21); g.fill(); g.strokeStyle = '#5c4632'; g.lineWidth = 2; g.beginPath(); g.moveTo(-6, 6); g.lineTo(-8, 12); g.moveTo(8, 6); g.lineTo(9, 12); g.stroke(); }
  if (o.corpo === 'bombe') { g.fillStyle = '#24405a'; g.beginPath(); g.ellipse(-1, 14, 8, 3.6, 0, 0, TAU); g.fill(); g.fillRect(-11, 11.5, 4, 5); }
  g.fillStyle = c2; g.fill(pin); g.fillStyle = c3; g.fillRect(o.corpo === 'libellula' ? -31 : -26, -12, 7, 3.4); g.fillStyle = c1; g.fill(F[0]); g.fillStyle = c2; g.fill(F[1]);
  // fregio e abitacolo
  g.fillStyle = c3; if (o.corpo === 'testuggine') { for (const x of [-14, -5, 13]) { g.fillStyle = c2; g.fillRect(x, -9, 1.6, 17); } g.fillStyle = c3; g.fillRect(-22, -1.4, 41, 2.6); } else g.fillRect(-23, -1.3, 41, 2.6);
  if (o.corpo === 'libellula') { g.strokeStyle = c2; g.lineWidth = 1.2; g.beginPath(); for (let x = -28; x < -12; x += 5) { g.moveTo(x, -2); g.lineTo(x + 4, 1.5); } g.stroke(); }
  const yc = o.corpo === 'testuggine' ? -10 : -7; g.fillStyle = '#1d4e6b'; g.beginPath(); g.moveTo(-6, yc); g.quadraticCurveTo(-2, yc - 8, 5, yc - 1); g.closePath(); g.fill(); g.fillStyle = '#bfe9ee'; g.beginPath(); g.moveTo(-3, yc - .5); g.quadraticCurveTo(0, yc - 5.5, 3, yc - 1); g.closePath(); g.fill();
  // motore
  if (o.corpo === 'rostro') { g.fillStyle = '#dbe6ea'; g.beginPath(); g.moveTo(16, -8); g.lineTo(35, 1); g.lineTo(16, 9); g.closePath(); g.strokeStyle = bordo; g.lineWidth = 3; g.stroke(); g.fill(); g.fillStyle = '#8ea5b2'; g.beginPath(); g.moveTo(16, 1); g.lineTo(35, 1); g.lineTo(16, 9); g.fill(); }
  if (o.motore === 'compressore') { g.fillStyle = '#dbe6ea'; g.beginPath(); g.roundRect(-4, 5, 19, 5, 2.5); g.fill(); g.fillStyle = '#24405a'; g.beginPath(); g.ellipse(14.5, 7.5, 2, 2.6, 0, 0, TAU); g.fill(); for (let i = 0; i < 4; i++) g.fillRect(4 + i * 3.4, -6, 2, 3); }
  else if (o.motore === 'scoppio') { g.fillStyle = '#24405a'; for (let i = 0; i < 3; i++) { g.save(); g.translate(5 + i * 5, -7); g.rotate(-.75); g.fillRect(-7, -1.6, 9, 3.4); g.restore(); } }
  const cx = o.corpo === 'rostro' ? 12 : 15; g.fillStyle = o.motore === 'stella' ? '#ffc93c' : o.motore === 'aliante' ? c3 : '#38566e'; g.beginPath(); g.roundRect(cx, -8, 6, 16, 2.5); g.fill(); g.fillStyle = 'rgba(20,40,60,.25)'; g.fillRect(cx, 1, 6, 6.5);
  // armi
  const A = o.arma, nero = '#1c3348'; g.fillStyle = nero;
  if (A === 'mitraglia') { g.fillRect(6, 4, 17, 2.2); g.fillRect(6, -5.4, 17, 2.2); } else if (A === 'trombone') { g.beginPath(); g.moveTo(6, 3); g.lineTo(18, 2.4); g.lineTo(24, 0); g.lineTo(24, 9.5); g.lineTo(18, 7); g.lineTo(6, 6.6); g.fill(); g.fillStyle = '#ffc93c'; g.fillRect(16, 2, 2, 5.4); } else if (A === 'cannone') { g.fillRect(-2, 4.5, 31, 5); g.fillRect(27, 3.2, 5, 7.6); g.fillStyle = '#5e7b8d'; g.fillRect(-2, 4.5, 28, 1.6); } else if (A === 'razzi') { for (const y of [5.5, 10]) { g.fillStyle = '#dbe6ea'; g.fillRect(-8, y, 18, 3); g.fillStyle = '#e0452f'; g.beginPath(); g.moveTo(10, y - .4); g.lineTo(16, y + 1.5); g.lineTo(10, y + 3.4); g.fill(); } } else { g.fillRect(6, 3.6, 17, 2.4); g.beginPath(); g.arc(-10, -6.5, 4, 0, TAU); g.fill(); g.fillRect(-25, -8.4, 15, 2.6); }
  g.restore(); ala(q, c1); if (abs(q) < .25) { g.fillStyle = c2; g.beginPath(); g.ellipse(0, 1.5 * su, corda * .62, 2.6, 0, 0, TAU); g.fill(); }
  // elica
  const e = o.corpo === 'rostro' ? 17 : 23; g.fillStyle = o.gas > .3 ? 'rgba(255,255,255,.42)' : 'rgba(255,255,255,.14)'; g.beginPath(); g.ellipse(e, 0, 2.4, 17, 0, 0, TAU); g.fill(); g.strokeStyle = '#5c3d22'; g.lineWidth = 2.4; const z = sin((o.giri || 0)) * 16; g.beginPath(); g.moveTo(e, -z); g.lineTo(e, z); g.stroke(); g.fillStyle = c3; g.beginPath(); g.arc(e, 0, 2.6, 0, TAU); g.fill();
  if (o.motore === 'scoppio' && o.gas > .3) { g.fillStyle = '#ffd873'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-1 + i * 5, -14 * su, 2.4 + (o.fiato || 0) * 5, 0, TAU); g.fill(); } }
}

/* ---------- nemici: blu ardesia con strisce senape ---------- */
const N1 = '#2b3f5c', N2 = '#1a2942', N3 = '#e9b23c', NB = '#c9dbe2';
export function cacciaN(g, e, t) {
  const asso = e.k === 'asso', k = cos(e.ro || 0), q = sin(e.ro || 0), su = k < 0 ? -1 : 1, kk = su * max(.45, abs(k)), a1 = asso ? '#7b2f55' : N1, a2 = asso ? '#521c3a' : N2, B = asso ? '#ffd9a0' : NB, z = asso ? 1.12 : 1; g.save(); g.scale(z, z); g.lineJoin = 'round';
  const ala = (v, c) => { const s = 24 * v; if (abs(s) < 1) return; g.beginPath(); g.moveTo(7, 0); g.lineTo(asso ? -8 : 4, s); g.lineTo(asso ? -14 : -5, s); g.lineTo(-7, 0); g.closePath(); g.lineWidth = 2.6; g.strokeStyle = B; g.stroke(); g.fillStyle = c; g.fill(); g.fillStyle = N3; g.beginPath(); g.moveTo(asso ? -4 : 4.8, s * .7); g.lineTo(asso ? -6 : 4.5, s * .84); g.lineTo(asso ? -13 : -5, s * .84); g.lineTo(asso ? -12 : -5.6, s * .7); g.fill(); };
  ala(-q, a2); g.save(); g.scale(1, kk); g.beginPath(); g.moveTo(-22, -1); g.lineTo(-23, -12); g.lineTo(-17, -11); g.lineTo(-11, -4); g.lineTo(2, -6.5); g.quadraticCurveTo(17, -7, 20, 0); g.quadraticCurveTo(15, 7, 3, 7); g.lineTo(-12, 4); g.closePath(); g.lineWidth = 3.2; g.strokeStyle = B; g.stroke(); g.fillStyle = a1; g.fill(); g.fillStyle = a2; g.beginPath(); g.moveTo(-20, 1); g.lineTo(20, 1); g.quadraticCurveTo(15, 7, 3, 7); g.lineTo(-12, 4); g.fill(); g.fillStyle = N3; g.fillRect(-13, -4.4, 4, 8.4); if (asso) g.fillRect(-6, -5.4, 3, 11.4); g.fillStyle = '#9fd3dc'; g.beginPath(); g.moveTo(-3, -6); g.quadraticCurveTo(1, -11, 6, -6.4); g.fill(); g.fillStyle = '#0f1b2c'; g.beginPath(); g.roundRect(14, -6.5, 5, 13, 2); g.fill(); if (!asso) { g.strokeStyle = '#0f1b2c'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(3, 6); g.lineTo(5, 11); g.stroke(); g.beginPath(); g.arc(5, 12, 2.6, 0, TAU); g.fill(); } g.restore();
  ala(q, a1); if (abs(q) < .25) { g.fillStyle = a2; g.beginPath(); g.ellipse(0, 1, 8, 2.4, 0, 0, TAU); g.fill(); } g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(21, 0, 2, 13, 0, 0, TAU); g.fill(); g.restore();
}
const torre = (g, q, lato, r, lung, gr) => { g.save(); g.translate(q.x, q.y); g.rotate(lato < 0 ? PI - q.a : q.a); g.fillStyle = '#0f1b2c'; for (const y of gr > 1 ? [-3.6, 1.2] : [-1.6]) g.fillRect(0, y, lung, gr > 1 ? 3 : 3.4); g.restore(); g.fillStyle = N1; g.beginPath(); g.arc(q.x, q.y, r, PI, 0); g.lineTo(q.x + r, q.y + r * .7); g.lineTo(q.x - r, q.y + r * .7); g.fill(); g.fillStyle = '#4c6684'; g.beginPath(); g.arc(q.x - r * .2, q.y, r * .6, PI, -.6); g.fill(); };
const SCAFI = { cannoniera: P('M-58 -14 L-50 -12 L30 -13 L60 -18 L46 12 L-52 12Z'), corazzata: P('M-168 -24 L-60 -24 L-56 -28 L62 -28 L70 -24 L172 -30 L146 18 L-156 18Z'), sommergibile: P('M-82 -2 Q-60 -11 -20 -11 L60 -11 Q78 -9 84 0 Q70 13 40 13 L-50 13 Q-72 10 -82 -2Z') };
export function nave(g, e, t) {
  g.save(); g.scale(e.lato, 1); g.lineJoin = 'round'; const S = SCAFI[e.k]; g.strokeStyle = NB; g.lineWidth = 3.4; g.stroke(S);
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, luce = (x, y, n, p) => { g.fillStyle = '#ffd873'; for (let i = 0; i < n; i++) g.fillRect(x + i * p, y, 3.4, 3.4); };
  if (e.k === 'cannoniera') {
    g.strokeRect(-26, -34, 40, 20); R(-4, -56, 2.5, 24, N2); g.fillStyle = N3; g.beginPath(); g.moveTo(-1.5, -56); g.lineTo(-15, -52); g.lineTo(-1.5, -47); g.fill(); R(-26, -34, 40, 20, '#4c6684'); R(-26, -34, 40, 5, '#6d8aa6'); luce(-20, -25, 5, 7); R(-20, -44, 9, 11, N3); R(-20, -47, 9, 4, N2); torre(g, e.torri[0], e.lato, 7, 20, 1);
    g.fillStyle = N1; g.fill(S); g.save(); g.clip(S); R(-62, 1, 130, 14, '#a93f3a'); R(-62, -5, 130, 3, N3); g.restore();
  } else if (e.k === 'sommergibile') {
    g.strokeRect(-16, -33, 34, 23); R(4, -50, 2.6, 20, N2); R(4, -50, 8, 3, N2); R(-16, -33, 34, 24, '#3d6470'); R(-16, -33, 34, 5, '#5f8e98'); R(-9, -22, 14, 4, N3); torre(g, e.torri[0], e.lato, 5, 18, 1); g.fillStyle = '#2f5560'; g.fill(S); g.save(); g.clip(S); R(-90, 2, 180, 14, '#1c3a45'); R(-90, -4, 180, 2.4, N3); g.fillStyle = '#122a34'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-52 + i * 13, 6, 2, 0, TAU); g.fill(); } g.restore();
  } else {
    g.strokeRect(-62, -58, 120, 32); g.strokeRect(-18, -100, 40, 44); R(-1, -128, 3, 30, N2); R(-12, -118, 26, 2.4, N2); g.fillStyle = N3; g.beginPath(); g.moveTo(-1, -128); g.lineTo(-22, -122); g.lineTo(-1, -115); g.fill();
    R(-52, -84, 22, 28, N3); R(-52, -88, 22, 7, N2); R(-52, -72, 22, 4, N2); R(-62, -58, 120, 32, '#4c6684'); R(-62, -58, 120, 6, '#6d8aa6'); R(-18, -98, 40, 42, '#58759a'); R(-18, -98, 40, 6, '#7f9dbb'); R(-14, -86, 32, 6, '#ffd873'); luce(-54, -44, 14, 8); luce(-12, -70, 5, 7);
    for (const i of [0, 1]) torre(g, e.torri[i], e.lato, 19, 40, 2); torre(g, { ...e.torri[2], x: 34 - 32, y: -104 }, e.lato, 6, 16, 1); g.fillStyle = N1; g.fill(S); g.save(); g.clip(S); R(-180, 3, 360, 20, '#a93f3a'); R(-180, -12, 360, 4, N3); g.fillStyle = N2; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(-138 + i * 16, -3, 2.2, 0, TAU); g.fill(); } g.restore();
  }
  g.restore();
}
export function dirigibile(g, e, t) {
  g.save(); g.scale(e.lato, 1); g.lineJoin = 'round'; const E = new Path2D(); E.moveTo(206, 0); E.bezierCurveTo(196, -40, 110, -54, 20, -52); E.bezierCurveTo(-90, -50, -170, -26, -205, 0); E.bezierCurveTo(-170, 26, -90, 50, 20, 52); E.bezierCurveTo(110, 54, 196, 40, 206, 0);
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-138, 24 * s); g.lineTo(-206, 58 * s); g.lineTo(-214, 22 * s); g.lineTo(-196, 6 * s); g.closePath(); g.strokeStyle = NB; g.lineWidth = 4; g.stroke(); g.fillStyle = s < 0 ? N1 : N2; g.fill(); g.fillStyle = N3; g.beginPath(); g.moveTo(-176, 42 * s); g.lineTo(-190, 50 * s); g.lineTo(-196, 16 * s); g.lineTo(-184, 18 * s); g.fill(); }
  g.fillStyle = '#4c6684'; g.beginPath(); g.moveTo(-64, 46); g.lineTo(76, 46); g.lineTo(62, 72); g.lineTo(-52, 72); g.closePath(); g.strokeStyle = NB; g.lineWidth = 4; g.stroke(); g.fill(); g.fillStyle = '#ffd873'; for (let i = 0; i < 9; i++) g.fillRect(-44 + i * 11, 56, 6.5, 6); g.stroke(E); g.fillStyle = '#5a7391'; g.fill(E);
  g.save(); g.clip(E); g.fillStyle = '#7e99b4'; g.beginPath(); g.ellipse(30, -34, 190, 24, .02, 0, TAU); g.fill(); g.fillStyle = N1; g.beginPath(); g.ellipse(0, 56, 230, 42, 0, 0, TAU); g.fill(); g.fillStyle = N3; g.fillRect(96, -60, 16, 120); g.fillRect(-110, -60, 16, 120); g.strokeStyle = 'rgba(16,28,46,.42)'; g.lineWidth = 1.6; for (const y of [.35, .7]) { g.beginPath(); g.ellipse(0, 0, 206, 52 * y, 0, 0, TAU); g.stroke(); } for (let x = -160; x < 190; x += 32) { g.beginPath(); g.moveTo(x, -60); g.quadraticCurveTo(x + 10, 0, x, 60); g.stroke(); } g.restore();
  for (const q of e.torri) torre(g, q, e.lato, 7, 19, 1); for (const x of [-132, 150]) { g.fillStyle = N2; g.beginPath(); g.roundRect(x - 13, 36, 26, 11, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(x - 15, 41, 2, 13 * abs(sin(t * 30)) + 3, 0, 0, TAU); g.fill(); } g.restore();
}
export function nemico(g, e, t) { if (e.k === 'dirigibile') dirigibile(g, e, t); else if (e.k === 'caccia' || e.k === 'asso') { g.rotate(e.a); cacciaN(g, e, t); } else nave(g, e, t); }

/* ---------- cielo, isole, mare ---------- */
// alto, basso, sole, alone, isole lontane, isole vicine, luce delle isole, nuvola, ombra nuvola, mare chiaro, mare, fondo
const ORE = [
  ['#e9826a', '#ffdca0', '#fff6dc', '#ffc27a', '#c98a86', '#2f7a80', '#f7d9a6', '#fff0d6', '#f3b79a', '#3fb0ab', '#1c7f8c', '#0f5266'],
  ['#2f9fb8', '#d9f0dc', '#fffbe2', '#a9e0d4', '#7cbcc0', '#2b8a6b', '#fff0c4', '#ffffff', '#b9e0e0', '#43c0b4', '#1a8c9c', '#0d5a74'],
  ['#5b3a72', '#ff9a5c', '#ffe08a', '#ee5f55', '#a24d6c', '#4a2f5c', '#ffb46a', '#ffc79a', '#c9607a', '#e08066', '#8a4672', '#3a2550'],
  ['#1b2c5c', '#5a7fae', '#f6f2dc', '#46659c', '#3f5c8e', '#1c3159', '#ffd873', '#8fa9cf', '#5f7bab', '#4f82ad', '#2a4f82', '#152a52'],
];
const TEMPI = [0, 40, 85, 130, 200];
export function tavolozza(t) { t %= 230; let i = 0; while (i < 3 && t > TEMPI[i + 1]) i++; const da = ORE[i], a = ORE[(i + 1) % 4], fine = i === 3 ? 230 : TEMPI[i + 1], k = clamp((t - (fine - 14)) / 14, 0, 1), c = da.map((x, j) => k ? mesc(x, a[j], k) : x), n = i === 3 ? 1 - k : i === 2 ? k : 0; const alto = k ? mesc(da[0], a[0], k) : da[0], q = s => s[0] === '#' ? esa(s) : s.match(/\d+/g).map(Number), A = q(alto), B = q(c[1]); c.fasce = Array.from({ length: 8 }, (_, j) => `rgb(${A.map((v, h) => Math.round(lerp(v, B[h], j / 7))).join()})`); c.notte = n; return c; }
const ISO = [ // sagome lontane e vicine: percorso a base 0, poi particolari
  { x: 60, d: P('M-190 0 L-120 -46 L-86 -52 L-30 -128 L-8 -136 L10 -126 L62 -58 L110 -40 L200 0Z'), o: P('M10 -126 L62 -58 L110 -40 L200 0 L20 0 Q44 -60 -8 -136Z') }, { x: 520, d: P('M-120 0 L-104 -58 L-66 -66 L-58 -90 L-6 -96 L8 -70 L70 -62 L84 0Z'), o: P('M8 -70 L70 -62 L84 0 L14 0 L20 -40Z') }, { x: 830, d: P('M-150 0 Q-90 -40 -40 -44 Q10 -84 50 -46 Q110 -34 160 0Z'), o: P('M20 -66 Q34 -62 50 -46 Q110 -34 160 0 L40 0Z') },
];
const VIC = [
  { x: 240, d: P('M-230 0 L-214 -28 L-150 -40 L-120 -74 L-60 -86 L-20 -66 L60 -60 L96 -34 L190 -26 L226 0Z'), o: P('M-60 -86 L-20 -66 L60 -60 L96 -34 L190 -26 L226 0 L-20 0 L-34 -48Z'), casa: [[-44, -84, 18, 20], [-22, -72, 22, 24], [4, -68, 16, 20], [24, -70, 20, 24], [48, -62, 18, 20]], faro: [176, -26], cip: [-150, -132, -96, 78, 90] },
  { x: 960, d: P('M-90 0 L-84 -66 L-60 -112 L-30 -118 L-20 -70 L-4 -64 L0 0Z M20 0 L26 -44 L48 -52 L58 0Z'), o: P('M-30 -118 L-20 -70 L-4 -64 L0 0 L-34 0 L-40 -60Z M48 -52 L58 0 L38 0Z'), casa: [], cip: [] },
  { x: 1560, d: P('M-260 0 L-210 -22 L-110 -34 L-30 -78 L40 -96 L70 -92 L130 -50 L230 -20 L270 0Z'), o: P('M70 -92 L130 -50 L230 -20 L270 0 L60 0 L46 -50Z'), casa: [[-116, -44, 18, 16], [-94, -52, 20, 20], [-70, -60, 16, 18]], torre: [48, -94], cip: [-200, -186, 110, 124, 160] },
];
const NUB = Array.from({ length: 11 }, (_, i) => ({ x: i * 377 % 2520 + 40, y: -230 - (i * 283 % 960), k: .7 + (i * 37 % 10) / 14, f: i % 3 }));
const FN = [[[-60, 0, 120, 20], [-34, -15, 74, 20], [-88, 14, 130, 15]], [[-80, 0, 150, 18], [-20, -14, 70, 18], [-50, 13, 150, 14]], [[-44, 0, 96, 20], [-20, -16, 50, 20], [-10, 14, 100, 13]]];
// cam: { x, y } centro in unità del mondo, z ingrandimento, W, H in px
export function sfondo(g, c, cam, t) {
  const { W, H, z } = cam, X = x => W / 2 + x * z, Y = y => H / 2 + (y - cam.y) * z, m = Y(0), alto = clamp(-cam.y / 1250, 0, 1);
  // fasce del cielo: scorrono piano con la quota
  const h0 = -H * .5 + alto * H * .25, h = H * 1.35 / 8; for (let i = 0; i < 8; i++) { const y0 = i ? h0 + i * h : 0; g.fillStyle = c.fasce[i]; g.fillRect(0, y0, W, i === 7 ? H : h + 1); }
  // sole e raggi larghi
  const sx = W * .66 - (cam.x / L - .5) * W * .3, sy = m - (H * .3) * (1 - alto * .2) - 20 + alto * H * .1, R = min(W, H) * .17; g.fillStyle = c[3]; g.globalAlpha = .16; for (let i = 0; i < 11; i++) { const a = -PI + i * PI / 5.5 + .12, D = W + H; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + cos(a) * D, sy + sin(a) * D); g.lineTo(sx + cos(a + .27) * D, sy + sin(a + .27) * D); g.fill(); } g.globalAlpha = .5; g.beginPath(); g.arc(sx, sy, R * 1.45, 0, TAU); g.fill(); g.globalAlpha = 1; g.fillStyle = c[2]; g.beginPath(); g.arc(sx, sy, R, 0, TAU); g.fill();
  if (c.notte) { g.fillStyle = '#fff6dc'; for (let i = 0; i < 34; i++) { g.globalAlpha = c.notte * (.45 + .4 * sin(t * 1.4 + i * 2)); const r = i % 5 ? 1 : 1.8; g.fillRect((i * 97.3) % W, (i * 61.7) % (H * .7) , r, r); } g.globalAlpha = c.notte * .3; g.fillStyle = c[3]; for (const [a, b, r] of [[-.3, -.2, .2], [.3, .25, .13], [.2, -.4, .1]]) { g.beginPath(); g.arc(sx + a * R, sy + b * R, r * R, 0, TAU); g.fill(); } g.globalAlpha = 1; }
  // nuvole lontane a sbarre
  const nub = (f, al, zz, sp) => { const per = L * f; g.globalAlpha = al; for (const n of NUB) { if (n.f === 0 !== (f < .5)) continue; let x = ((n.x * per / 2520 + t * sp - cam.x * f) % per + per * 1.5) % per - per / 2; const y = Y(n.y * (f < .5 ? .85 : 1)), k = n.k * z * zz; if (y < -60 || y > m) continue; for (const xx of W / z > per * .9 ? [x, x + per, x - per] : [x]) { const q = X(xx); if (q < -170 * k || q > W + 170 * k) continue; for (const [i, [a, b, w, hh]] of FN[n.f].entries()) { g.fillStyle = i === 2 ? c[8] : c[7]; g.beginPath(); g.roundRect(q + a * k, y + b * k, w * k, hh * k, hh * k / 2); g.fill(); } } } g.globalAlpha = 1; };
  nub(.3, .55, .8, 3);
  if (m > -10) {
    const isole = (I, f, sc, vic) => { const per = L * f; for (const o of I) for (let j = -2; j <= 2; j++) { const x = ((o.x - cam.x * f) % per + per * 1.5) % per - per / 2 + j * per, q = X(x); if (q < -300 * z * sc || q > W + 300 * z * sc) continue; g.save(); g.translate(q, m + 1); g.scale(z * sc, z * sc); g.fillStyle = vic ? c[5] : c[4]; g.fill(o.d); g.fillStyle = 'rgba(20,20,60,.16)'; g.fill(o.o); if (vic) dettagli(g, o, c, t); g.restore(); } };
    isole(ISO, .25, 1.15, 0); isole(VIC, .5, 1.05, 1);
  }
  nub(.72, .92, 1, 7);
}
function dettagli(g, o, c, t) {
  for (const [x, y, w, h] of o.casa) { g.fillStyle = c[6]; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(40,20,70,.2)'; g.fillRect(x + w * .55, y, w * .45, h); g.fillStyle = '#d9583f'; g.beginPath(); g.moveTo(x - 2, y); g.lineTo(x + w / 2, y - 7); g.lineTo(x + w + 2, y); g.fill(); g.fillStyle = c.notte > .3 ? '#ffd873' : '#2b5a78'; g.fillRect(x + 4, y + 6, 4, 5); }
  g.fillStyle = c[5]; for (const x of o.cip) { g.beginPath(); g.ellipse(x, -48 - abs(x) * .03, 5, 24, 0, 0, TAU); g.fill(); }
  if (o.faro) { const [x, y] = o.faro; g.fillStyle = c[6]; g.beginPath(); g.moveTo(x - 8, y + 4); g.lineTo(x - 5, y - 52); g.lineTo(x + 5, y - 52); g.lineTo(x + 8, y + 4); g.fill(); g.fillStyle = '#d9583f'; g.fillRect(x - 6.4, y - 22, 13, 10); g.fillRect(x - 5.6, y - 44, 11, 9); g.fillStyle = '#24405a'; g.fillRect(x - 6, y - 64, 12, 3); g.fillStyle = '#ffe08a'; g.fillRect(x - 4, y - 61, 8, 9); if (c.notte > .1) { const a = t * .7; g.globalAlpha = c.notte * .28 * abs(cos(a)); g.beginPath(); const s = sin(a) > 0 ? 1 : -1; g.moveTo(x, y - 57); g.lineTo(x + s * 420, y - 110); g.lineTo(x + s * 420, y - 20); g.fill(); g.globalAlpha = 1; } }
  if (o.torre) { const [x, y] = o.torre; g.fillStyle = c[6]; g.fillRect(x - 11, y - 34, 22, 40); g.fillStyle = 'rgba(40,20,70,.22)'; g.fillRect(x + 1, y - 34, 10, 40); g.fillStyle = c[6]; for (const i of [-13, -4, 5]) g.fillRect(x + i, y - 41, 8, 8); }
}
export function mareDietro(g, c, cam) { const m = cam.H / 2 - cam.y * cam.z; if (m > cam.H) return; g.fillStyle = c[9]; g.fillRect(0, m, cam.W, cam.H - m + 1); }
export function mareDavanti(g, c, cam, t) {
  const { W, H, z } = cam, m = H / 2 - cam.y * z; if (m > H + 12) return; const onda = (dy, amp, lung, sp, col, al) => { g.globalAlpha = al; g.fillStyle = col; g.beginPath(); g.moveTo(0, H + 2); const o = ((cam.x * z + t * sp) % lung + lung) % lung; g.lineTo(-o, m + dy); for (let x = -o; x < W + lung; x += lung) g.quadraticCurveTo(x + lung / 2, m + dy + amp * 2, x + lung, m + dy); g.lineTo(W + lung, H + 2); g.fill(); };
  onda(-1, 4 * z, 46 * z, 9, c[10], .5); onda(20 * z, 6 * z, 76 * z, -7, c[10], .72); onda(58 * z, 8 * z, 118 * z, 6, c[11], .6); onda(110 * z, 9 * z, 150 * z, -5, c[11], .82); g.globalAlpha = .75; g.strokeStyle = '#fff6e4'; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const per = 150 * z, o = ((cam.x * z - t * 5) % per + per) % per; for (let x = -o; x < W + per; x += per) { g.moveTo(x, m + 2); g.lineTo(x + 34 * z, m + 2); g.moveTo(x + 70 * z, m + 11 * z); g.lineTo(x + 92 * z, m + 11 * z); } g.stroke(); g.globalAlpha = 1;
}

/* ---------- officina: ogni pezzo disegnato da solo, in un riquadro largo circa 60 ---------- */
export function pezzo(g, k, c, t = 0) {
  const nero = '#1c3348', met = '#dbe6ea', met2 = '#8ea5b2', R = (x, y, w, h, q) => { g.fillStyle = q; g.fillRect(x, y, w, h); };
  g.lineJoin = 'round'; g.lineCap = 'round';
  if (k === 'mitraglia') { for (const y of [-9, 5]) { R(-24, y - 2, 20, 9, '#5e7b8d'); R(-24, y - 2, 20, 3, met2); R(-4, y, 28, 4, nero); for (let i = 0; i < 4; i++) R(0 + i * 5, y - 1, 2, 6, met2); } }
  else if (k === 'trombone') { R(-26, -5, 14, 11, '#9a5f30'); R(-12, -7, 16, 7, '#5e7b8d'); R(-12, 1, 16, 7, nero); g.fillStyle = '#ffc93c'; for (const y of [-4, 4]) { g.beginPath(); g.moveTo(4, y - 3); g.lineTo(16, y - 3); g.lineTo(24, y - 8 + (y > 0 ? 3 : 0)); g.lineTo(24, y + 8 - (y < 0 ? 3 : 0)); g.lineTo(16, y + 3); g.lineTo(4, y + 3); g.fill(); } }
  else if (k === 'cannone') { R(-26, -9, 18, 18, '#5e7b8d'); R(-26, -9, 18, 5, met2); R(-8, -5, 30, 10, nero); R(-8, -5, 30, 3, '#5e7b8d'); R(20, -8, 7, 16, nero); }
  else if (k === 'razzi') { for (const [y, x] of [[-13, -4], [-3, 2], [7, -4]]) { R(x - 18, y, 28, 7, met); R(x - 18, y + 4, 28, 3, met2); g.fillStyle = '#e0452f'; g.beginPath(); g.moveTo(x + 10, y - .5); g.lineTo(x + 20, y + 3.5); g.lineTo(x + 10, y + 7.5); g.fill(); g.beginPath(); g.moveTo(x - 18, y); g.lineTo(x - 24, y - 3); g.lineTo(x - 24, y + 10); g.lineTo(x - 18, y + 7); g.fill(); } }
  else if (k === 'coda') { g.fillStyle = '#5e7b8d'; g.beginPath(); g.arc(0, 0, 11, 0, TAU); g.fill(); g.fillStyle = met2; g.beginPath(); g.arc(-2, -3, 6, 0, TAU); g.fill(); for (const y of [-4, 2]) { R(9, y, 18, 3, nero); R(-27, y, 18, 3, nero); } g.fillStyle = '#e0452f'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 29, -12); g.lineTo(s * 21, -16); g.lineTo(s * 21, -8); g.fill(); } }
  else if (FUS[k]) { g.save(); g.scale(1.02, 1.02); g.translate(3, 0); const F = FUS[k], pn = k === 'libellula' ? PINNA2 : PINNA; g.strokeStyle = CREMA; g.lineWidth = 4; g.stroke(F[0]); g.stroke(pn); g.fillStyle = c[1]; g.fill(pn); g.fillStyle = c[0]; g.fill(F[0]); g.fillStyle = c[1]; g.fill(F[1]); if (k === 'rostro') { g.fillStyle = met; g.beginPath(); g.moveTo(14, -9); g.lineTo(32, 1); g.lineTo(14, 10); g.fill(); g.fillStyle = met2; g.beginPath(); g.moveTo(14, 1); g.lineTo(32, 1); g.lineTo(14, 10); g.fill(); } if (k === 'bombe') { g.fillStyle = nero; for (const x of [-7, 6]) { g.beginPath(); g.ellipse(x, 17, 6, 3.4, 0, 0, TAU); g.fill(); g.fillRect(x - 8, 14.4, 3, 5); } } if (k === 'testuggine') for (const x of [-16, -6, 4, 14]) { R(x, -9, 1.6, 17, c[1]); g.fillStyle = met; g.beginPath(); g.arc(x + 5, -5, 1.2, 0, TAU); g.arc(x + 5, 5, 1.2, 0, TAU); g.fill(); } if (k === 'libellula') { g.strokeStyle = CREMA; g.lineWidth = 1.4; g.beginPath(); for (let x = -27; x < -10; x += 5) { g.moveTo(x, -2); g.lineTo(x + 4, 1.5); } g.stroke(); } const yc = k === 'testuggine' ? -10 : -7; g.fillStyle = '#1d4e6b'; g.beginPath(); g.moveTo(-6, yc); g.quadraticCurveTo(-2, yc - 8, 5, yc - 1); g.fill(); g.restore(); }
  else if (k === 'stella') { for (let i = 0; i < 9; i++) { g.save(); g.rotate(i / 9 * TAU + t * .4); R(-3.4, -20, 6.8, 13, '#5e7b8d'); R(-3.4, -18, 6.8, 1.6, met); R(-3.4, -14, 6.8, 1.6, met); g.restore(); } g.fillStyle = '#ffc93c'; g.beginPath(); g.arc(0, 0, 8.5, 0, TAU); g.fill(); g.fillStyle = '#d98e1f'; g.beginPath(); g.arc(0, 0, 4, 0, TAU); g.fill(); }
  else if (k === 'compressore') { g.fillStyle = '#5e7b8d'; g.beginPath(); g.roundRect(-14, -10, 36, 16, 4); g.fill(); R(-10, -13, 5, 5, nero); R(-1, -13, 5, 5, nero); R(8, -13, 5, 5, nero); g.fillStyle = met; g.beginPath(); g.arc(-15, 5, 11, 0, TAU); g.fill(); g.strokeStyle = nero; g.lineWidth = 2.4; g.beginPath(); for (let a = t * 3; a < t * 3 + TAU - .1; a += TAU / 6) { g.moveTo(-15 + cos(a) * 3, 5 + sin(a) * 3); g.lineTo(-15 + cos(a + .5) * 9, 5 + sin(a + .5) * 9); } g.stroke(); R(20, -4, 7, 4, '#ffc93c'); }
  else if (k === 'scoppio') { g.fillStyle = '#5e7b8d'; g.beginPath(); g.roundRect(-4, 0, 26, 13, 3); g.fill(); for (let i = 0; i < 3; i++) { g.strokeStyle = nero; g.lineWidth = 5; g.beginPath(); g.moveTo(1 + i * 8, 1); g.quadraticCurveTo(-1 + i * 8, -8, -10 + i * 8, -9); g.stroke(); const f = 4 + 2 * sin(t * 9 + i * 2); g.fillStyle = '#f0523d'; g.beginPath(); g.ellipse(-15 + i * 8, -11, f + 2, 4, .3, 0, TAU); g.fill(); g.fillStyle = '#ffd873'; g.beginPath(); g.ellipse(-13 + i * 8, -10.5, f * .6, 2.4, .3, 0, TAU); g.fill(); } }
  else if (k === 'barca') { g.fillStyle = '#c98a4b'; g.beginPath(); g.moveTo(-26, -4); g.lineTo(27, -6); g.quadraticCurveTo(20, 9, 8, 9); g.lineTo(-18, 9); g.fill(); g.fillStyle = '#8f5a2c'; g.beginPath(); g.moveTo(-23, 2); g.lineTo(24, 1); g.quadraticCurveTo(18, 9, 8, 9); g.lineTo(-18, 9); g.fill(); g.strokeStyle = met; g.lineWidth = 3; g.beginPath(); g.moveTo(-10, -5); g.lineTo(-6, -17); g.moveTo(10, -5); g.lineTo(6, -17); g.stroke(); g.strokeStyle = '#7fe0d8'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-28, 14); for (let x = -28; x < 28; x += 14) g.quadraticCurveTo(x + 7, 8 + 2 * sin(t * 2), x + 14, 14); g.stroke(); }
  else if (k === 'aliante') { g.fillStyle = c[1]; g.beginPath(); g.moveTo(-29, 6); g.quadraticCurveTo(0, -10, 29, 6); g.lineTo(29, 9); g.quadraticCurveTo(0, 0, -29, 9); g.fill(); g.fillStyle = c[0]; g.beginPath(); g.moveTo(-29, 6); g.quadraticCurveTo(0, -14, 29, 6); g.quadraticCurveTo(0, -5, -29, 6); g.fill(); g.fillStyle = CREMA; g.beginPath(); g.ellipse(0, 0, 5, 7, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,241,208,.6)'; g.lineWidth = 2; for (const x of [-20, 20]) { g.beginPath(); g.moveTo(x, 14); g.lineTo(x, 20); g.stroke(); } }
}
