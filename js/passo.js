// Come cammina la gente vista di lato: si parte e ci si ferma con gradualità, il piede a terra resta fermo a terra, il ginocchio si piega, chi si gira si gira.
// La misura di riferimento è una persona alta 100 con le anche a 45 da terra; s = grandezza.
const { sin, cos, abs, max, min, PI, exp, sqrt, floor, sign } = Math, dolce = t => t * t * (3 - 2 * t);
// muove e.x alla velocità voluta v (con il suo segno) e tiene il conto del passo. acc = prontezza
export function andatura(e, v, dt, s = 1, acc = 6) { const k = 1 - exp(-dt * acc); e.vp = (e.vp || 0) + (v - (e.vp || 0)) * k; if (!v && abs(e.vp) < 1.5 * s) e.vp = 0; e.x += e.vp * dt; passi(e, abs(e.vp), dt, s); return e.vp; }
// solo il passo, per chi si sposta già per conto suo: vel = velocità (senza segno)
export function passi(e, vel, dt, s = 1) { const u = vel / s, corsa = max(0, min(1, (u - 85) / 60)); e.co_ = (e.co_ || 0) + (corsa - (e.co_ || 0)) * (1 - exp(-dt * 6)); e.am = (e.am || 0) + (min(1, u / 16) - (e.am || 0)) * (1 - exp(-dt * 8)); if (e.am < .01 && !vel) e.am = 0; e.ps = ((e.ps || 0) + vel * dt / giro(e) / s) % 1; }
const lungo = e => 25 + 21 * (e.co_ || 0), posa_ = e => .6 - .22 * (e.co_ || 0), giro = e => lungo(e) / posa_(e);
// verso in cui si è girati, graduale: d voluto (1 o -1) → numero fra -1 e 1 da usare come scala orizzontale, mai proprio zero
export function volta(e, d, dt) { e.gi = e.gi === undefined ? d : e.gi + (d - e.gi) * (1 - exp(-dt * 11)); if (abs(e.gi - d) < .02) e.gi = d; return abs(e.gi) < .16 ? .16 * (sign(e.gi) || d) : e.gi; }
const ginocchio = (hx, hy, fx, fy, l) => { const dx = fx - hx, dy = fy - hy, d = max(1, min(2 * l - .05, sqrt(dx * dx + dy * dy))), h = sqrt(max(0, l * l - d * d / 4)); return [hx + dx / 2 + dy / d * h, hy + dy / 2 - dx / d * h]; };
// le due gambe: { giu: di quanto scendono le anche, G: [[ginocchio, piede, punta], …], br: oscillazione delle braccia da -1 a 1 }
export function gambe(e, { alt = 45, fermo = [5, -4] } = {}) {
  const a = e.am || 0, z = alt / 45, S = lungo(e), q = posa_(e), l = (alt - 2 * z) / 2 + .15, P = [0, .5].map((o, i) => { const t = ((e.ps || 0) + o) % 1; let x, y = 0, r = 0; if (t < q) { const u = t / q; x = S * (.5 - u); r = u > .75 ? (u - .75) * 2.4 : u < .15 ? -(.15 - u) * 2.5 : 0; } else { const u = (t - q) / (1 - q); x = S * (-.5 + dolce(u)); y = -sin(u * PI) * (6 + 14 * (e.co_ || 0)); r = .6 * (1 - u) - .35 * u; } return [(x * a + fermo[i] * (1 - a)) * z, (y * a - 2) * z, r * a, t < q]; });
  let giu = 0; for (const p of P) if (p[3]) giu = max(giu, alt - 2 * z - sqrt(max(0, (2 * l) ** 2 - p[0] ** 2))); giu = max(0, giu) + a * 1.4 * z; const y0 = -alt + giu; return { giu, br: -cos((e.ps || 0) * 2 * PI) * a, co: e.co_ || 0, G: P.map(([x, y, r]) => [ginocchio(0, y0, x, y, l), [x, y], [x + 6 * z * cos(r), y + 6 * z * sin(r)]]) };
}
// Telecamera di un disegno a pixel interi che segue qualcuno. Se si arrotondano la figura e la telecamera ognuna per conto suo, la figura trema di un pixel a ogni passo:
// qui si decide prima il pixel dello schermo dove sta la figura, con un po' di gioco, e la telecamera ne viene di conseguenza. m = memoria (un oggetto che resta), x = figura, cam = telecamera esatta, max = fine corsa
export function aggancia(m, x, cam, max = Infinity) { const X = Math.round(x); if (cam <= 0 || cam >= max) { const c = Math.round(cam <= 0 ? 0 : max); m.qui = X - c; return c; } if (m.qui === undefined || abs(x - cam - m.qui) > .8) m.qui = Math.round(x - cam); return max_(0, X - m.qui, max); }
const max_ = (a, v, b) => v < a ? a : v > b ? Math.round(b) : v;
