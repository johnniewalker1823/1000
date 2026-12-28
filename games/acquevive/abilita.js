// Che cosa fa ogni abilità. puo: si può usare adesso? (se manca, sempre) · fa: comincia · passo: finché dura · fine: quando finisce
// Lo stato p.st: k quale, t quanto dura, para quanto danno ferma, riflette quanto ne rimanda, vel velocità, morso e ritmo, nasconde
import { clamp } from '../../js/util.js';
const { cos, sin, hypot, atan2, PI, min, max, abs } = Math;
const muso = p => p.dx || p.dy ? atan2(p.dy, p.dx) : p.a;
// la direzione: chi gioca con il pollice non mira al grado, quindi un nemico quasi davanti attira il colpo. Vale per tutti
function mira(M, p, lungo, largo = .6) { const a = muso(p); let b = largo, m = a; for (const o of M.nemici(p, p.x, p.y, lungo)) { if (!M.palese(p, o)) continue; const q = atan2(o.y - p.y, o.x - p.x), d = abs(((q - a) % 6.2832 + 9.4248) % 6.2832 - PI); if (d < b) { b = d; m = q; } } return m; }
const stato = (p, k, t, o = {}) => { p.st = { k, t, m: t, ...o }; };
const balzo = (M, p, lungo, o) => { const v = p.A.v * (o.k || 3.2); M.corsa(p, mira(M, p, lungo), { v, t: lungo / v * 1.25, mul: 1.3, gira: .8, ...o }); };
const tira = (M, p, x, y, R, f, cono) => { for (const i of [...M.attorno(x, y, R)]) { const a = M.cx[i] - x, b = M.cy[i] - y, d = hypot(a, b); if (d > R || d < 3 || cono && (a * cos(p.a) + b * sin(p.a)) / d < cono) continue; const X = M.cx[i] - a / d * f, Y = M.cy[i] - b / d * f; if (M.K.D(X, Y) > 3) M.sposta(i, X, Y); } for (const q of M.F) if (q.t <= 0) { const a = q.x - x, b = q.y - y, d = hypot(a, b); if (d > R || d < 3 || cono && (a * cos(p.a) + b * sin(p.a)) / d < cono) continue; q.x -= a / d * f * .9; q.y -= b / d * f * .9; } };
const lingua = (M, p, R, presa) => { const a = mira(M, p, R, .75), x = p.x, y = p.y; p.a = a; let m = null, b = R; for (const o of M.nemici(p, x, y, R)) { const d = M.dist(o, x, y), q = atan2(o.y - y, o.x - x), g = abs(((q - a) % 6.2832 + 9.4248) % 6.2832 - PI); if (d < b && g < .5 + o.r / max(20, d) * .5 && M.K.dritto(x, y, o.x, o.y, 2)) { b = d; m = o; } } stato(p, p.A.ab, .45, { a, m, R, vel: .4 }); return m; };
export const ABI = {
  anemone: { puo: (M, p) => M.K.anemoni.some(a => hypot(a.x - p.x, a.y - p.y) < 210), fa(M, p) { let b = 1e9, m; for (const a of M.K.anemoni) { const d = hypot(a.x - p.x, a.y - p.y); if (d < b) { b = d; m = a; } } M.corsa(p, atan2(m.y - 14 - p.y, m.x - p.x), { v: 300, t: b / 300 * 1.35, mul: 1, gira: 0 }); stato(p, 'anemone', 3, { para: .3 }); } },
  spine: { fa(M, p) { stato(p, 'spine', 4, { para: .55, riflette: 1.5, vel: .85 }); } },
  muta: { fa(M, p) { M.finti.push({ x: p.x, y: p.y, a: p.a, t: 4, p, g: p.g }); stato(p, 'muta', 2.6, { nasconde: 1 }); p.colpito = 9; M.corsa(p, p.a + PI, { v: 260, t: .35, mul: 1 }); } },
  chele: { fa(M, p) { balzo(M, p, 44, { k: 3, presa: { t: 1.7, dps: p.A.d * 1.15 }, mul: 1 }); } },
  tentacoli: { fa(M, p) { stato(p, 'tentacoli', 4, { r: 42 }); }, passo(M, p, s) { if (M.tic % 24 === 0) for (const o of M.nemici(p, p.x, p.y, s.r)) if (o.A.id !== 'tartaruga') { M.male(o, p.A.d * .62, p, 'puntura'); o.lento = max(o.lento, 1.2); } } },
  aggrappa: { puo: (M, p) => !!p.pianta, fa(M, p) { stato(p, 'aggrappa', 12, { nasconde: 1, vel: 0, x: p.x }); }, passo(M, p, s, dt) { p.hp = min(p.hpm, p.hp + p.hpm * .05 * dt); tira(M, p, p.x, p.y, 74, 46 * dt); if ((p.dx || p.dy) && s.t < s.m - .5) p.st = null; } },
  lingua: { fa(M, p) { const m = lingua(M, p, 84); if (m) { M.male(m, p.A.d * 1.9, p, 'lingua'); if (m.vivo) { const d = hypot(m.x - p.x, m.y - p.y) || 1, k = 210 * min(1.3, p.r / m.r); m.vx -= (m.x - p.x) / d * k; m.vy -= (m.y - p.y) / d * k; m.lento = max(m.lento, .8); } } }, passo(M, p, s, dt) { tira(M, p, p.x, p.y, 84, 260 * dt, .75); } },
  gonfia: { fa(M, p) { stato(p, 'gonfia', 3.6, { para: .5, riflette: 1.1, veleno: 3, vel: .16, gonfio: 1 }); }, passo(M, p) { if (M.tic % 40 === 0) for (const o of M.nemici(p, p.x, p.y, p.r * 1.8)) { M.male(o, p.A.d * .75, p, 'spine'); if (o.vivo) { o.veleno = max(o.veleno, 2.5); const d = hypot(o.x - p.x, o.y - p.y) || 1; o.vx += (o.x - p.x) / d * 130; o.vy += (o.y - p.y) / d * 130; } } } },
  inchiostro: { fa(M, p) { M.nubi.push({ x: p.x, y: p.y, r: 14, R: 66, t: 5, m: 5, da: p }); M.corsa(p, p.a + (p.dx || p.dy ? 0 : PI), { v: 330, t: .42, mul: 1.4 }); stato(p, 'inchiostro', 1.4, { nasconde: 1, morso: 1.3 }); for (const o of M.nemici(p, p.x, p.y, 60)) o.lento = max(o.lento, 1.4); } },
  picchiata: { puo: (M, p) => p.y < -14, fa(M, p) { const m = mira(M, p, 170, 1.1), a = clamp(sin(m) > .3 ? m : cos(p.a) >= 0 ? .95 : PI - .95, .35, PI - .35); M.corsa(p, a, { v: 360, t: .6, mul: 2.3, stordisce: .8, gira: .9, aria: 1 }); } },
  guscio: { fa(M, p) { stato(p, 'guscio', 3.6, { para: .82, vel: .2, chiuso: 1 }); }, passo(M, p, s, dt) { p.vy += 30 * dt; if (p.colpito > 1) p.hp = min(p.hpm, p.hp + p.hpm * .02 * dt); }, fine(M, p) { p.forte = 1.9; } },
  mascella: { fa(M, p, era) { const k = era || M.K.D(p.x, p.y) < 20; balzo(M, p, 78, { k: 3.6, mul: k ? 2 : 1.25, presa: { t: 1.1, dps: p.A.d * .9 } }); } },
  porta: { fa(M, p) { balzo(M, p, 78, { k: 2.9, mul: 1.15, aria: 1, presa: { t: 2.2, dps: p.A.d * .62 } }); } },
  sabbia: { puo: (M, p) => p.y > 0 && M.K.suolo(p.x, p.y) - p.y < 34, fa(M, p) { stato(p, 'sabbia', 14, { nasconde: 1, vel: 0, para: .3 }); p.vx = 0; }, passo(M, p, s, dt) { const y = M.K.suolo(p.x, p.y) - p.r * .75; p.y += clamp(y - p.y, -60 * dt, 60 * dt); p.vx = p.vy = 0; if (s.m - s.t > .5) { p.hp = min(p.hpm, p.hp + p.hpm * .03 * dt); for (const o of M.nemici(p, p.x, p.y, 27)) { M.male(o, p.A.d * 2.4, p, 'pungiglione'); if (o.vivo) { o.stordito = max(o.stordito, .9); o.veleno = max(o.veleno, 3); } p.st = null; p.forte = 1.3; break; } } if ((p.dx || p.dy) && s.m - s.t > .6) p.st = null; } },
  partenza: { fa(M, p, era) { balzo(M, p, 140, { k: 4.4, mul: era ? 2.7 : 1.7 }); } },
  esca: { fa(M, p) { stato(p, 'esca', 5, { r: 170, vel: .75 }); p.forte = 2.2; }, passo(M, p, s, dt) { const [x, y] = M.bocca(p); tira(M, p, x, y, 170, 62 * dt); } },
  raffica: { fa(M, p) { stato(p, 'raffica', 2.2, { ritmo: .36, morso: .82, vel: 1.12 }); p.mor = 0; } },
  corazza: { fa(M, p) { stato(p, 'corazza', 3.6, { para: .75, vel: .85 }); } },
  bolle: { fa(M, p) { stato(p, 'bolle', 4, { vel: 1.55, morso: 1.3, ritmo: .85 }); } },
  scossa: { fa(M, p) { stato(p, 'scossa', .5, { vel: .3 }); }, passo(M, p, s) { if (!s.fatta && s.m - s.t > .2) { s.fatta = 1; M.ev.push({ t: 'scarica', p, x: p.x, y: p.y, r: 84 }); for (const o of M.nemici(p, p.x, p.y, 84)) { M.male(o, p.A.d * 1.25, p, 'scossa'); if (o.vivo) o.stordito = max(o.stordito, 1); } } } },
  trappola: { fa(M, p) { balzo(M, p, 88, { k: 3.2, mul: 1, presa: { t: 1.8, dps: p.A.d * .95 } }); } },
  mimetismo: { fa(M, p) { stato(p, 'mimetismo', 7, { nasconde: 1, vel: .8 }); p.forte = 1.6; }, fine(M, p) { p.forte = 0; } },
  fiuto: { fa(M, p) { stato(p, 'fiuto', 7, { morso: 1.25, vel: 1.08 }); } },
  strattone: { fa(M, p) { balzo(M, p, 100, { k: 3, mul: 1, presa: { t: 1.2, dps: p.A.d * 1.15, lancio: 240, stordisce: .7 } }); } },
  stoccata: { fa(M, p) { balzo(M, p, 205, { k: 4.6, mul: 2, trapassa: 1, gira: .35 }); } },
  famiglia: { fa(M, p) { for (const o of [-1, 1]) M.aiuti.push({ p, o, x: p.x - cos(p.a) * 30, y: p.y + o * 12, vx: 0, vy: 0, t: 9, mor: .3 }); stato(p, 'famiglia', .6, {}); } },
  sotto: { fa(M, p) { balzo(M, p, 170, { k: 3.8, mul: 1.6, sale: 1 }); if (sin(p.sc.a) < -.5) { p.sc.mul = 2.3; p.sc.v *= 1.15; } } },
  lancio: { fa(M, p) { balzo(M, p, 140, { k: 3.3, mul: 1, presa: { t: .55, dps: p.A.d * .9, lancio: 430, su: 1, stordisce: 1.2, botta: p.A.d * .7 } }); } },
  clic: { fa(M, p) { stato(p, 'clic', .9, { vel: .35 }); }, passo(M, p, s) { if (!s.fatta && s.m - s.t > .3) { s.fatta = 1; M.ev.push({ t: 'schiocco', p, x: p.x, y: p.y, r: 210 }); for (const n of M.nubi) if (hypot(n.x - p.x, n.y - p.y) < 210) n.t = min(n.t, .3); for (const o of M.nemici(p, p.x, p.y, 200)) { M.male(o, p.A.d * .9, p, 'onda'); if (!o.vivo) continue; o.stordito = max(o.stordito, 1.1); if (o.st?.nasconde) o.st = null; const d = hypot(o.x - p.x, o.y - p.y) || 1, k = 190 * min(1.4, p.r / o.r); o.vx += (o.x - p.x) / d * k; o.vy += (o.y - p.y) / d * k; } } } },
  braccia: { fa(M, p) { const m = lingua(M, p, 180); if (m && !m.st?.gonfio) { M.male(m, p.A.d * .5, p, 'braccia'); if (m.vivo) M.prende(p, m, { t: 1.7, dps: p.A.d * .85 }); } } },
  aspira: { fa(M, p) { stato(p, 'aspira', 2.4, { vel: .7, morso: 1.5, ritmo: .8 }); }, passo(M, p, s, dt) { const [x, y] = M.bocca(p); tira(M, p, x, y, 190, 190 * dt, .55); for (const o of M.nemici(p, x, y, 185)) { const a = o.x - x, b = o.y - y, d = hypot(a, b) || 1; if ((a * cos(p.a) + b * sin(p.a)) / d < .5 && d > p.r) continue; const k = 520 * dt * min(1.5, p.r / o.r) * (o.g < 6 ? 1.2 : .7); o.vx -= a / d * k; o.vy -= b / d * k; if (o.g < 5 && d < p.r + 8) M.male(o, p.A.d * 1.1 * dt * 2, p, 'nube'); } } },
  giro: { fa(M, p) { balzo(M, p, 112, { k: 3.3, mul: 1, aria: 1, presa: { t: 1.7, dps: p.A.d * .82, gira: 1 } }); } },
};
// dove arriva adesso la lingua o il braccio, per il disegno: va e torna
export const punta = (p, s) => { const u = 1 - s.t / s.m, k = u < .4 ? u / .4 : 1 - (u - .4) / .6, d = (s.m && s.o ? 0 : s.R) * k; return [p.x + cos(s.a) * d, p.y + sin(s.a) * d]; };
