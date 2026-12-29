// L'arena, a sessanta passi al secondo come la macchina di allora: niente disegno, niente orologio. Misure in punti dello schermo 320 × 200, fonti in ELENCO.md.
import { TIPI } from './regole.js'; import { ARE } from './figure.js';
const { abs, min, max, floor, sign, round } = Math;
export const PASSO = 1 / 60, VX = 1.6875, VY = .84375, X0 = 24, X1 = 299, Y0 = 32, Y1 = 183, FORI = [0, 1, 2, 4, 5, 7];
const semi = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// ostacoli: tre forme (0 tondo, 1 botte, 2 strozzato), sei per forma, su una griglia di otto per sei; ogni forma sale e scende di tono per conto suo
export const RIGA = [[3, 4, 5, 5, 5, 5, 5, 5, 5, 4, 3], [3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3], [4, 4, 4, 3, 3, 2, 3, 3, 4, 4, 4]], CAMBIO = 256;
const mm = [[4, 1], [5, -1], [0, 1]];
export const tono = (D, f) => D.L[f][0]; // 0 sparito, 1 appena visibile (attraversabile, rallenta), 2-7 solido
export function apri(A, seme) {
  const R = semi(seme), posti = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) if (!(c === 0 && r === 2) && !(c === 7 && (r === 3 || r === 2)) && !(c === 0 && r === 3)) posti.push([48 + 32 * c, 24 + 32 * r]); for (let i = posti.length - 1; i > 0; i--) { const j = floor(R() * (i + 1)); [posti[i], posti[j]] = [posti[j], posti[i]]; }
  return { t: 0, L: mm.map(x => [...x]), O: posti.slice(0, 18).map(([x, y], i) => ({ x, y, f: i % 3 })), C: [], fine: false, coda: 0, ev: [], A: A.map((a, i) => { const k = a.copia || a.k; return { k, forma: a.k, v: a.v + a.b, base: a.v, x: i ? 298 : 26, y: i ? 113 : 98, dx: i ? -1 : 1, dy: 0, r: 0, pa: 0, vista: 's', gesto: 0, urlo: 0, fuma: 0, lento: false, fermo: false }; }) };
}
// il corpo: una croce larga quanto la figura disegnata, così gli spigoli vuoti non urtano
const CORPO = [[7, 4], [4, 7]];
const sopra = (o, x0, y0, x1, y1) => { const T = RIGA[o.f], a = max(0, floor(y0 - o.y + 5.5)), b = min(10, floor(y1 - o.y + 5.5)); for (let j = a; j <= b; j++) if (x1 > o.x - T[j] && x0 < o.x + T[j]) return true; return false; };
export function urta(D, x, y, solo = 2) { for (const o of D.O) { const t = D.L[o.f][0]; if (t < solo || abs(o.x - x) > 13 || abs(o.y - y) > 14) continue; for (const [w, h] of CORPO) if (sopra(o, x - w, y - h, x + w, y + h)) return o; } return null; }
const punto = (D, x, y, w, h) => { let l = 0; for (const o of D.O) { const t = D.L[o.f][0]; if (!t || abs(o.x - x) > 6 + w || abs(o.y - y) > 7 + h) continue; if (sopra(o, x - w, y - h, x + w, y + h)) { if (t > 1) return 2; l = 1; } } return l; };
// maschera vera della figura: serve per sapere se un colpo la tocca
export const disegno = f => { const F = ARE[f.forma === 'mutaforma' ? f.k : f.forma]; const q = f.gesto > 0 ? F[f.atto || 'a'] : F[f.vista]; return q[f.gesto > 0 ? 0 : floor(f.pa / 7) % q.length]; };
export function tocca(f, x, y, w, h) { const M = disegno(f), H = M.length, y0 = floor(f.y - H / 2); for (let j = 0; j < H; j++) { const Y = y0 + j; if (Y < y - h || Y > y + h) continue; for (let i = 0; i < 8; i++) if (M[j][f.dx < 0 ? 7 - i : i] === '#') { const X = f.x - 8 + i * 2; if (X + 1 >= x - w && X <= x + w) return true; } } return false; }
export const intoccabile = f => f.fuma > 0;
const MISURA = { freccia: [6, 1], lancia: [7, 1], sasso: [6, 4], raggio: [8, 1], tromba: [4, 3], palla: [4, 3], aculei: [5, 3], sguardo: [5, 2], fiamma: [6, 4], fulmine: [6, 2], onda: [4, 3], soffio: [4, 3] };
export const misura = c => { const [w, h] = MISURA[c.k]; return c.dy && !c.dx && w > h * 2 ? [h, w * .6] : c.dx && c.dy && w > h * 2 ? [w * .7, w * .35] : [w, h]; };
function ferisce(D, i, d, x, y) { const f = D.A[i]; if (f.v <= 0 || intoccabile(f)) return; f.v = max(0, f.v - d); D.ev.push(['preso', i, d, x, y]); }
// un passo di un sessantesimo; I = [{ dx, dy, a }, { dx, dy, a }]
export function passo(D, I) {
  if (D.fine) { D.coda++; return; } D.t++;
  if (D.t % CAMBIO === 0) for (const l of D.L) { l[0] += l[1]; if (l[0] >= 7) { l[0] = 7; l[1] = -1; } if (l[0] <= 0) { l[0] = 0; l[1] = 1; } }
  D.A.forEach((f, i) => {
    if (f.v <= 0) return; const T = TIPI[f.k], c = I[i], e = D.A[1 - i]; f.fermo = !!c.a; if (f.gesto > 0) f.gesto--;
    if (c.dx || c.dy) { f.vx_ = 0; if (c.dx) f.dx = c.dx; f.my = c.dy; f.mx = c.dx; f.vista = c.dx ? 's' : c.dy < 0 ? 'u' : 'd'; }
    if (f.r > 0 && --f.r <= 0) { f.r = 0; if (!(c.a && (c.dx || c.dy || T.arma === 'urlo' || T.arma === 'scoppio'))) D.ev.push(['pronto', i]); }
    const zona = T.arma === 'urlo' || T.arma === 'scoppio';
    if (c.a && !f.r && (c.dx || c.dy || zona)) {
      f.r = T.ric; D.ev.push(['arma', i, T.arma]); f.gesto = 14; f.atto = c.dx ? c.dy < 0 ? 'aa' : c.dy > 0 ? 'ab' : 'a' : c.dy < 0 ? 'au' : 'ad'; f.colpito = false;
      if (T.arma === 'urlo') f.urlo = 48; else if (T.arma === 'scoppio') { f.fuma = 60; f.segno = -1; f.gesto = 0; } else if (T.arma === 'spada' || T.arma === 'clava') f.lama = 9;
      else { const n = c.dx && c.dy; D.C.push({ k: T.arma, i, d: T.dan, x: f.x + c.dx * 7, y: f.y - 1 + c.dy * 7, dx: c.dx, dy: c.dy, vx: c.dx * VX * T.vp, vy: c.dy * VY * T.vp, t: 0 }); }
      f.qx = c.dx; f.qy = c.dy;
    }
    // area della banshee: segue chi urla; un punto ogni sei passi a chi ci sta dentro
    if (f.urlo > 0) { f.urlo--; if (f.urlo % 6 === 0 && ellisse(e, f, 24, 21)) ferisce(D, 1 - i, T.dan, e.x, e.y); }
    // esplosione della fenice: cinque ondate, piccola, media, grande, media, piccola; intanto è intoccabile e ferma
    if (f.fuma > 0) { const s = floor((60 - f.fuma) / 12), R = [[10, 9], [15, 14], [24, 21], [15, 14], [10, 9]][s]; if (s !== f.segno && ellisse(e, f, ...R)) { f.segno = s; ferisce(D, 1 - i, T.dan, e.x, e.y); } f.fuma--; }
    if (f.lama > 0) { f.lama--; if (!f.colpito && e.v > 0 && tocca(e, f.x + f.qx * 12, f.y + f.qy * 10, f.qx ? 5 : 5, f.qy ? 4 : 5)) { f.colpito = true; ferisce(D, 1 - i, T.dan, e.x, e.y); } }
    // chi preme il tasto non si muove; chi esplode nemmeno
    f.muove = false; let o = urta(D, f.x, f.y); if (o) fuori(D, f, o);
    if (!c.a && !f.fuma && (c.dx || c.dy)) { f.lento = !!urta(D, f.x, f.y, 1); const k = T.pas * (f.lento ? .5 : 1), nx = min(X1, max(X0, f.x + c.dx * VX * k)), ny = min(Y1, max(Y0, f.y + c.dy * VY * k)); let x = f.x, y = f.y; if (!urta(D, nx, ny)) { x = nx; y = ny; } else if (!urta(D, nx, f.y)) x = nx; else if (!urta(D, f.x, ny)) y = ny; if (x !== f.x || y !== f.y) { f.muove = true; f.pa += k; } f.x = x; f.y = y; }
  });
  for (const c of D.C) {
    c.t++; const [w, h] = misura(c), e = D.A[1 - c.i], n = 3; for (let s = 0; s < n && !c.via; s++) { const l = punto(D, c.x, c.y, min(w, 4), min(h, 3)); if (l === 2) { c.via = 1; D.ev.push(['muro', c.i, 0, c.x, c.y]); break; } const k = (l ? .5 : 1) / n; c.x += c.vx * k; c.y += c.vy * k; if (e.v > 0 && !intoccabile(e) && tocca(e, c.x, c.y, w, h)) { c.via = 1; ferisce(D, 1 - c.i, c.d, c.x, c.y); } if (c.x < 10 || c.x > 310 || c.y < 18 || c.y > 190) c.via = 1; }
  }
  if (D.C.some(c => c.via)) { D.C = D.C.filter(c => !c.via); D.ev.push(['spento']); }
  if (D.A.some(f => f.v <= 0) && (!D.C.length || (D.dopo = (D.dopo || 0) + 1) > 70)) { D.fine = true; D.ev.push(['fine']); }
}
const ellisse = (e, f, rx, ry) => { if (e.v <= 0) return false; const x = max(abs(e.x - f.x) - 5, 0) / rx, y = max(abs(e.y - f.y) - 5, 0) / ry; return x * x + y * y <= 1; };
// un ostacolo che torna solido sotto i piedi butta fuori dalla parte più vicina
function fuori(D, f) { for (let r = 1; r < 24; r++) for (const [x, y] of [[r, 0], [-r, 0], [0, r], [0, -r], [r, r], [-r, r], [r, -r], [-r, -r]]) { const X = f.x + x, Y = f.y + y; if (X >= X0 && X <= X1 && Y >= Y0 && Y <= Y1 && !urta(D, X, Y)) { f.x = X; f.y = Y; return; } } }

// ---------- chi combatte da solo: stesse regole, stessi comandi (otto direzioni e un tasto); i livelli cambiano prontezza, mira e attenzione
const D8 = [[0, 0], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
// rit: con quanti passi di ritardo vede l'avversario e i colpi, come chiunque abbia degli occhi (15 passi = un quarto di secondo)
const LIV = [{ rit: 26, og: 17, vede: .4, mira: 8, spara: .42, gira: .5, fuga: [20, 24], scosta: 40 }, { rit: 15, og: 9, vede: .8, mira: 3.5, spara: .85, gira: .85, fuga: [30, 38], scosta: 52 }, { rit: 12, og: 6, vede: 1, mira: .5, spara: 1, gira: 1, fuga: [36, 46], scosta: 76 }];
// agio: quanto si è addolcito dopo gli scontri vinti di fila contro una persona (0-4)
export function mano(liv, seme, agio = 0) {
  const R = semi(seme), P = { ...LIV[liv] }, visto = []; P.rit += agio * 4; P.og += agio * 2; P.spara *= 1 - agio * .08; P.mira += agio;  let cd = 0, cmd = { dx: 0, dy: 0, a: false }, rotta = null, rt = 0, giro = R() < .5 ? 1 : -1, gt = 0, premo = 0, paz = 0;
  // direzione in cui un colpo prende l'altro, tenendo conto di dove sta andando
  const mira = (D, f, e, err) => {
    const T = TIPI[f.k], ex = e.x + err[0], ey = e.y + err[1], mx = e.muove ? (e.mx || 0) * VX * TIPI[e.k].pas : 0, my = e.muove ? (e.my || 0) * VY * TIPI[e.k].pas : 0; let best = null;
    for (let n = 1; n < 9; n++) { const [dx, dy] = D8[n], ux = dx * VX * T.vp, uy = dy * VY * T.vp; let x = f.x + dx * 7, y = f.y - 1 + dy * 7; for (let t = 1; t < 70; t += 1) { x += ux; y += uy; if (x < 12 || x > 308 || y < 18 || y > 190) break; if (T.arma !== 'raggio' && t % 2 && punto(D, x, y, 4, 3) === 2) break; if (t % 2 && punto(D, x, y, 4, 2) === 2) break; const px = min(X1, max(X0, ex + mx * t * .8)), py = min(Y1, max(Y0, ey + my * t * .8)); if (abs(px - x) < 8 && abs(py - y) < 6) { if (!best || t < best[1]) best = [n, t]; break; } } } return best;
  };
  const pericolo = (D, i, x, y, dx, dy) => { let r = 0; for (const c of D.C) { if (c.i === i) continue; const [w, h] = misura(c); for (let t = 2; t < 34; t += 2) { const X = c.x + c.vx * t, Y = c.y + c.vy * t, q = min(t, 16), T = TIPI[D.A[i].k].pas; if (abs(X - (x + dx * VX * T * q)) < w + 8 && abs(Y - (y + dy * VY * T * q)) < h + 8) { r += 60 - t; break; } } } return r; };
  // strada a nodi di otto punti, attorno a quello che è solido
  const strada = (D, f, gx, gy) => { const N = 35, M = 20, id = (x, y) => min(N - 1, max(0, round((x - X0) / 8))) + N * min(M - 1, max(0, round((y - Y0) / 8))), a = id(f.x, f.y), b = id(gx, gy), da = new Int16Array(N * M).fill(-1), Q = [b]; da[b] = b; const ch = new Int8Array(N * M); for (let h = 0; h < Q.length; h++) { const q = Q[h]; if (q === a) break; const x = q % N, y = q / N | 0; for (let n = 1; n < 9; n++) { const X = x + D8[n][0], Y = y + D8[n][1]; if (X < 0 || Y < 0 || X >= N || Y >= M) continue; const z = X + N * Y; if (da[z] >= 0) continue; if (!ch[z]) ch[z] = urta(D, X0 + X * 8, Y0 + Y * 8) ? 2 : 1; if (ch[z] === 2 && z !== a) continue; if (z !== a && q !== b && urta(D, X0 + (X + x) * 4, Y0 + (Y + y) * 4)) continue; da[z] = q; Q.push(z); } } if (da[a] < 0 || a === b) return null; const G = []; for (let z = a, n = 0; n < 40; n++) { G.push([X0 + (z % N) * 8, min(Y1, Y0 + (z / N | 0) * 8)]); if (z === b) break; z = da[z]; } if (G.length > 1 && !urta(D, (f.x + G[1][0]) / 2, (f.y + G[1][1]) / 2)) G.shift(); return G; };
  // segue la strada un passo alla volta: nei varchi fra gli ostacoli conta il singolo punto
  const segui = f => { while (rotta?.length) { const [x, y] = rotta[0], a = x - f.x, b = y - f.y; if (abs(a) > .9 || abs(b) > .5) return { dx: abs(a) > .9 ? sign(a) : 0, dy: abs(b) > .5 ? sign(b) : 0, a: false }; rotta.shift(); } rotta = null; return cmd; };
  return (V, i) => {
    if (V.A[i].v > 0 && V.A[1 - i].v > 0 && !V.fine) { visto.push([{ ...V.A[1 - i] }, V.C.map(c => ({ ...c }))]); if (visto.length > P.rit + 1) visto.shift(); }
    const O = visto[0], io = V.A[i], D = !O || V.A[1 - i].v <= 0 ? V : { ...V, C: O[1], A: i ? [O[0], io] : [io, O[0]] };
    const f = D.A[i], e = D.A[1 - i], T = TIPI[f.k], E = TIPI[e.k]; if (f.v <= 0 || D.fine) return { dx: 0, dy: 0, a: false }; if (e.v <= 0) { const m = D8.map(([dx, dy]) => pericolo(D, i, f.x, f.y, dx, dy)); const n = m.indexOf(min(...m)); return { dx: D8[n][0], dy: D8[n][1], a: false }; }
    if (premo > 0) { premo--; return cmd; } if (cd-- > 0) return rotta ? cmd = segui(f) : cmd; cd = floor(P.og * (.6 + R() * .8)); if (--gt < 0) { giro = R() < .5 ? 1 : -1; gt = 6 + floor(R() * 10); }
    const dx = e.x - f.x, dy = e.y - f.y, ax = abs(dx), ay = abs(dy), zona = T.arma === 'urlo' || T.arma === 'scoppio', corpo = T.arma === 'spada' || T.arma === 'clava', pronto = f.r <= P.og * .5, err = [(R() * 2 - 1) * P.mira * 2, (R() * 2 - 1) * P.mira];
    // colpire
    if (!f.r && R() < P.spara) {
      if (zona) { const R2 = T.arma === 'urlo' ? .7 : .5, m = e.muove && T.arma === 'scoppio' ? 14 : 0, vx = dx + (e.mx || 0) * VX * E.pas * m, vy = dy + (e.my || 0) * VY * E.pas * m, x = max(ax, abs(vx)) < 5 ? 0 : (max(ax, abs(vx)) - 5) / 24, y = max(ay, abs(vy)) < 5 ? 0 : (max(ay, abs(vy)) - 5) / 21, minaccia = T.arma === 'scoppio' && pericolo(D, i, f.x, f.y, 0, 0) > 40 && R() < P.vede && (ax < 52 && ay < 40 || D8.every(([a, b]) => pericolo(D, i, f.x, f.y, a, b) > 0)); if (x * x + y * y < R2 * R2 && !(e.fuma > 0) || minaccia) { premo = 1; return cmd = { dx: sign(dx), dy: 0, a: true }; } }
      else if (e.fuma > 0) { /* intoccabile: si aspetta */ } else if (corpo) { for (let n = 1; n < 9; n++) { const [a, b] = D8[n]; if (tocca(e, f.x + a * 12 + err[0] * .5, f.y + b * 10 + err[1] * .5, 4, 4)) { premo = 2; return cmd = { dx: a, dy: b, a: true }; } } }
      else { const m = mira(D, f, e, err); if (m && (m[1] < 16 + 26 * T.vp / 4 || R() < .12)) { premo = 2; return cmd = { dx: D8[m[0]][0], dy: D8[m[0]][1], a: true }; } }
    }
    // muoversi: ogni direzione si pesa per il pericolo, la distanza voluta e l'allineamento
    const vede = R() < P.vede, passi = E.pas, svelto = E.vp >= 6, minaccioso = e.r < 22 && !(E.arma === 'urlo' || E.arma === 'scoppio'), vic = corpo || zona; let voglio; const libero = e.r > 20 || D.t > 1800 || E.arma === 'spada' || E.arma === 'clava' || paz > 12; if (vic) { if (pronto && !libero) paz += P.vede; else if (paz > 12 && (paz += 1) > 40) paz = 0; } if (vic) voglio = f.urlo || pronto && libero ? 0 : corpo && (max(ax, ay * 1.5) < 46 || e.r > 20) ? 15 : svelto ? 40 : e.r > 30 ? 40 : 92; else voglio = pronto ? (T.vp < 4 ? 44 : T.vp >= 6 ? 90 : 62) : P.scosta; if (P.scosta > 70 && (E.arma === 'spada' || E.arma === 'clava' || E.arma === 'urlo' || E.arma === 'scoppio') && !vic) voglio = max(voglio, pronto ? 52 : 78); if (D.t > 2700) voglio = min(voglio, 60); if (e.fuma > 0 && e.fuma < P.fuga[1] || e.urlo > 0 && e.urlo < P.fuga[0]) voglio = max(voglio, 90);
    const dist = (x, y) => max(abs(x), abs(y) * 1.5) + min(abs(x), abs(y) * 1.5) * .4; rotta = null; if (dist(dx, dy) > voglio + 14 && !(vede && pericolo(D, i, f.x, f.y, 0, 0))) { rotta = strada(D, f, e.x, e.y); if (rotta && !(vede && pericolo(D, i, f.x, f.y, segui(f).dx, segui(f).dy))) return cmd = segui(f); rotta = null; }
    let best = 0, bv = 1e9; for (let n = 0; n < 9; n++) {
      const [a, b] = D8[n], q = 12, k = T.pas; let x = f.x, y = f.y, bl = 0; for (let s = 0; s < 3; s++) { const X = min(X1, max(X0, x + a * VX * k * q / 3)), Y = min(Y1, max(Y0, y + b * VY * k * q / 3)); if (!urta(D, X, Y)) { x = X; y = Y; } else if (!urta(D, X, y)) { x = X; bl += .5; } else if (!urta(D, x, Y)) { y = Y; bl += .5; } else bl++; } const ma = abs(x - f.x) + abs(y - f.y); let v = 0; if (vede) v += pericolo(D, i, f.x, f.y, a, b) * 2.2 * (n && ma < 2 ? 1.6 : 1);
      const X = e.x - x, Y = e.y - y, d = dist(X, Y); v += abs(d - voglio) * (vic && voglio === 0 ? .55 : .3);
      const al = min(abs(X), abs(Y) * 2, abs(abs(X) - 2 * abs(Y))); if (!vic) { if (pronto) v += min(al, 30) * .7; else if (minaccioso && vede && dist(X, Y) < 190) v += max(0, 16 - al) * 1.1 * P.gira; } else if (minaccioso && vede) v += max(0, 14 - al) * (d > 26 ? .9 : .45) * P.gira; if ((e.urlo > 0 && e.urlo < P.fuga[0] || e.fuma > 0 && e.fuma < P.fuga[1]) && vede) v += max(0, 74 - d) * 1.2; if ((E.arma === 'spada' || E.arma === 'clava') && !vic) v += max(0, 24 - d) * .8;
      if (n) { const c = a * dy - b * dx; v -= sign(c) === giro ? 3 * P.gira : 0; } if (!n) v += 5; else if (ma < 3) v += 22; if (a && b) v -= 1; if (x <= X0 + 6 || x >= X1 - 6) v += 4; if (y <= Y0 + 6 || y >= Y1 - 6) v += 5; v += bl * 5 + (urta(D, x, y, 1) ? 5 : 0) + R() * (3 + P.mira * 1.6); if (n && D8[n][0] === cmd.dx && D8[n][1] === cmd.dy) v -= 2; if (v < bv) { bv = v; best = n; }
    }
    return cmd = { dx: D8[best][0], dy: D8[best][1], a: false };
  };
}
// uno scontro intero fra due che combattono da soli: serve alle misure. Torna [vita Luce, vita Buio, passi]
export function simula(A, la, lb, seme, limite = 60 * 180, st) { const D = apri(A, seme), M = [la === null ? null : mano(la, seme * 7 + 1), lb === null ? null : mano(lb, seme * 7 + 2)], o = { dx: 0, dy: 0, a: false }; while (!D.fine && D.t < limite) { const I = M.map((m, i) => m ? m(D, i) : o); if (st) I.forEach((c, i) => { if ((c.dx || c.dy) && !c.a && !D.A[i].fuma) { st.vuole++; } }); passo(D, I); if (st) D.A.forEach((f, i) => { const c = I[i]; if ((c.dx || c.dy) && !c.a && !f.fuma && !f.muove) st.fermo++; }); D.ev.length = 0; } return [D.A[0].v, D.A[1].v, D.t]; }
