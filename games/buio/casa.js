// La casa al buio, senza suoni e senza disegni: pianta, passi, porte, chi cammina di notte e come sente. Si prova a migliaia con node.
// Un quadretto è un metro. Le direzioni sono in radianti: 0 = in alto sulla pianta, poi in senso orario.
import { rng, clamp } from '../../js/util.js';
const { hypot, floor, abs, sin, cos, PI, atan2, max, min, round, sqrt } = Math;
export const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], OTTAVO = PI / 4;
export const giro = a => { a = (a + PI) % (2 * PI); if (a < 0) a += 2 * PI; return a - PI; };
export const verso = (dx, dy) => atan2(dx, -dy);
// suoli: quanto si sentono i passi e quanto suono si mangia la stanza
export const SUOLI = { legno: { n: 'Legno', r: 1, a: .16 }, pietra: { n: 'Pietra', r: .95, a: .03 }, tappeto: { n: 'Tappeto', r: .5, a: .5 }, acqua: { n: 'Acqua', r: 1.6, a: .02 }, ghiaia: { n: 'Ghiaia', r: 1.4, a: .24 } };
// cose che suonano sempre nello stesso posto; solido = ci si va a sbattere
export const FISSI = { orologio: { n: 'Pendolo', solido: 1 }, sveglia: { n: 'La tua sveglia', solido: 1 }, vento: { n: 'Finestra' }, persiana: { n: 'Persiana che sbatte' }, goccia: { n: 'Goccia' }, topi: { n: 'Topi' }, camino: { n: 'Brace nel camino', solido: 1 }, fontana: { n: 'Rubinetto aperto', solido: 1 }, dondolo: { n: 'Sedia a dondolo', solido: 1 }, grammofono: { n: 'Grammofono', solido: 1 }, civetta: { n: 'Civetta' }, portone: { n: 'Portone, con la pioggia' }, campanella: { n: 'La campanella di Lucia', solido: 1 } };
export const OGGETTI = { chiave: 'Chiave', foglio: 'Foglio', lampada: 'Lampada', scatola: 'Scatola' };
// passi: metri al secondo, lunghezza del passo, a quanti metri si sentono sul legno
export const ANDATURE = [null, { v: .85, l: .6, r: 3 }, { v: 1.8, l: .85, r: 12 }];
export const RUMORI = { batti: 12, porta: 4.5, urto: 8, campana: 3.5, mano: 1.2, respiro: 1.5, affanno: 4, rantolo: 6 };
export const FIATO = 9, MENTRE = .6, CORSA = 4; // mentre cammina il suo bastone copre il resto: sente solo il 60% della distanza
export const LIVELLI = { facile: { giro: .55, cerca: .8, corre: 1.5, orecchio: .8, fiuto: .15, prese: 4 }, medio: { giro: .65, cerca: .95, corre: 1.9, orecchio: 1, fiuto: .3, prese: 3 }, difficile: { giro: .75, cerca: 1.1, corre: 2.15, orecchio: 1.2, fiuto: .45, prese: 3 } };
const RAGGIO = .28, CATTURA = .7, UDIBILE = 11;

// ---- pianta: righe di lettere, una lettera per stanza (. = muro pieno). Porte [stanza, stanza, tipo, dove 0-1, nome della chiave]
export function pianta(P) {
  const w = max(...P.righe.map(r => r.length)), h = P.righe.length, K = Object.keys(P.stanze), T = new Int8Array(w * h).fill(-1); P.righe.forEach((r, y) => [...r].forEach((c, x) => { const i = K.indexOf(c); if (i >= 0) T[y * w + x] = i; }));
  const R = K.map((k, i) => { const [n, mat, alto = 3.2] = P.stanze[k]; let x0 = 99, y0 = 99, x1 = -1, y1 = -1, A = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (T[y * w + x] === i) { A++; x0 = min(x0, x); y0 = min(y0, y); x1 = max(x1, x); y1 = max(y1, y); } return { k, n, mat, alto, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, A }; });
  const c = { sordo: P.sordo, w, h, T, R, P: [], S: [], O: [], M: new Set(), bordo: {} }, idx = k => typeof k === 'number' ? k : K.indexOf(k);
  for (const [a, b, t = 'arco', f = .5, chiave] of P.porte) { const A = idx(a), B = idx(b), E = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (const d of [0, 1]) { const X = x + (d ? 0 : 1), Y = y + (d ? 1 : 0); if (X >= w || Y >= h) continue; const p = T[y * w + x], q = T[Y * w + X]; if (p === A && q === B || p === B && q === A) E.push([x, y, d]); } if (!E.length) throw new Error(`${P.nome || ''}: ${a} e ${b} non si toccano`); const [x, y, d] = E[round(f * (E.length - 1))]; if (c.bordo[`${x},${y},${d}`] !== undefined) throw new Error('due porte nello stesso punto'); c.bordo[`${x},${y},${d}`] = c.P.push({ x, y, d, t, a: A, b: B, chiave, aperta: t === 'arco' || t === 'campana' }) - 1; }
  const posto = (k, fx, fy) => { const r = R[idx(k)], x = r.x + round(fx * (r.w - 1)), y = r.y + round(fy * (r.h - 1)); if (T[y * w + x] !== idx(k)) throw new Error(`${P.nome || ''}: ${k} ${fx} ${fy} fuori`); return [x, y]; };
  for (const [k, s, fx, fy, o = {}] of P.suoni || []) { const [x, y] = posto(s, fx, fy); c.S.push({ k, x: x + .5, y: y + .5, muto: 0, ...o }); if (FISSI[k].solido) c.M.add(y * w + x); }
  for (const [s, fx, fy, k] of P.mobili || []) { const [x, y] = posto(s, fx, fy); c.M.add(y * w + x); (c.Mo ??= []).push({ x, y, k }); } c.Mo ??= [];
  for (const [k, s, fx, fy, o = {}] of P.oggetti || []) { const [x, y] = posto(s, fx, fy); c.O.push({ k, x: x + .5, y: y + .5, ...o }); }
  const [is, ix, iy, ia = 0] = P.inizio, [sx, sy] = posto(is, ix, iy); c.inizio = { x: sx + .5, y: sy + .5, a: ia * OTTAVO }; if (P.lui) { const [a, b] = posto(...P.lui); c.lui = { x: a + .5, y: b + .5 }; }
  c.compiti = P.compiti || []; c.tempesta = P.tempesta || 0; c.tasca = P.tasca || []; return c;
}
export const stanzaA = (c, x, y) => { const X = floor(x), Y = floor(y); return X < 0 || Y < 0 || X >= c.w || Y >= c.h ? -1 : c.T[Y * c.w + X]; };
// che cosa c'è fra un quadretto e il vicino in direzione d: 0 niente, 1 muro, oppure la porta
export function fra(c, x, y, d) { const a = stanzaA(c, x, y), b = stanzaA(c, x + DX[d], y + DY[d]); if (a === b && a >= 0) return 0; const k = d === 1 ? `${x},${y},0` : d === 3 ? `${x - 1},${y},0` : d === 2 ? `${x},${y},1` : `${x},${y - 1},1`, i = c.bordo[k]; return i === undefined ? 1 : c.P[i]; }
// chi: 'io' chi gioca, 'lui' chi cammina di notte, 'suono' l'aria, 'pianta' (come se tutto fosse già aperto)
export function passa(c, x, y, d, chi) { const q = fra(c, x, y, d); if (q === 1) return false; if (chi !== 'suono' && c.M.has((y + DY[d]) * c.w + x + DX[d])) return false; if (!q) return true; if (chi === 'suono' || chi === 'pianta') return true; if (chi === 'lui') return q.t === 'campana' ? !!q.tolta : q.t !== 'chiusa' || q.aperta; if (chi === 'chiavi') return q.t !== 'chiusa' || q.aperta || c.ho?.has(q.chiave || 'chiave'); return q.aperta; }
// distanze da un quadretto a tutti gli altri (otto direzioni), con il quadretto da cui si arriva
export function campo(c, x, y, chi = 'lui') {
  const n = c.w * c.h, D = new Float64Array(n).fill(1e9), V = new Int16Array(n).fill(-1), s = floor(y) * c.w + floor(x), Q = [[], []]; D[s] = 0; let H = [[0, s]];
  while (H.length) { let m = 0; for (let i = 1; i < H.length; i++) if (H[i][0] < H[m][0]) m = i; const [d, i] = H[m]; H[m] = H[H.length - 1]; H.pop(); if (d > D[i]) continue; const X = i % c.w, Y = (i / c.w) | 0, ok = [0, 1, 2, 3].map(k => passa(c, X, Y, k, chi));
    for (let k = 0; k < 4; k++) if (ok[k]) { const j = (Y + DY[k]) * c.w + X + DX[k]; let e = d + 1; if (chi === 'suono') { const q = fra(c, X, Y, k); if (q && (q.t === 'chiusa' || q.t === 'porta') && !q.aperta) e += 1.5; } if (e < D[j] - 1e-4) { D[j] = e; V[j] = i; H.push([e, j]); } }
    for (let k = 0; k < 4; k++) { const u = (k + 1) % 4; if (!ok[k] || !ok[u] || fra(c, X, Y, k) || fra(c, X, Y, u)) continue; const ax = X + DX[k], ay = Y + DY[k], bx = X + DX[u], by = Y + DY[u]; if (fra(c, ax, ay, u) || fra(c, bx, by, k) || !passa(c, ax, ay, u, chi) || !passa(c, bx, by, k, chi)) continue; const j = (ay + DY[u]) * c.w + ax + DX[u], e = d + 1.4142; if (e < D[j] - 1e-4) { D[j] = e; V[j] = i; H.push([e, j]); } } }
  return { D, V, s };
}
export function strada(c, x, y, X, Y, chi = 'lui', F) { F ??= campo(c, x, y, chi); let i = floor(Y) * c.w + floor(X); if (F.D[i] > 1e8) return null; const L = []; while (i !== F.s && i >= 0) { L.push([i % c.w + .5, ((i / c.w) | 0) + .5]); i = F.V[i]; } return L.reverse(); }
// linea libera fra due punti: nessun muro né porta chiusa di mezzo
export function vista(c, x, y, X, Y) { const n = Math.ceil(hypot(X - x, Y - y) / .12); let a = floor(x), b = floor(y); for (let i = 1; i <= n; i++) { const p = floor(x + (X - x) * i / n), q = floor(y + (Y - y) * i / n); if (p === a && q === b) continue; const libero = (x0, y0, d) => { const m = fra(c, x0, y0, d); return m !== 1 && (!m || m.aperta); }; if (p !== a && q !== b) { const dx = p > a ? 1 : 3, dy = q > b ? 2 : 0; if (!(libero(a, b, dx) && libero(p, b, dy)) && !(libero(a, b, dy) && libero(a, q, dx))) return false; } else if (!libero(a, b, p !== a ? p > a ? 1 : 3 : q > b ? 2 : 0)) return false; a = p; b = q; } return true; }
// come arriva un suono a chi ascolta: strada fatta dall'aria, direzione da cui entra, porte chiuse in mezzo
export function arriva(c, F, x, y, X, Y) {
  const dd = hypot(X - x, Y - y); if (vista(c, x, y, X, Y)) return { d: dd, x: X, y: Y, porte: 0, dritto: 1 }; let i = floor(Y) * c.w + floor(X); if (F.D[i] > 1e8) return { d: 99, x: X, y: Y, porte: 3, dritto: 0 }; const L = []; let porte = 0; const d = max(dd, F.D[i]); while (i !== F.s && i >= 0) { const p = F.V[i]; if (p >= 0) { const ax = i % c.w, ay = (i / c.w) | 0, bx = p % c.w, by = (p / c.w) | 0, k = bx > ax ? 1 : bx < ax ? 3 : by > ay ? 2 : 0; if (ax === bx || ay === by) { const q = fra(c, ax, ay, k); if (q && q !== 1 && !q.aperta) porte++; } } L.push(i); i = p; }
  L.reverse(); let v = null; for (const j of L) { const a = j % c.w + .5, b = ((j / c.w) | 0) + .5; if (!vista(c, x, y, a, b)) break; v = [a, b]; } if (!v) { const j = L[0]; v = j === undefined ? [X, Y] : [j % c.w + .5, ((j / c.w) | 0) + .5]; } return { d, x: v[0], y: v[1], porte, dritto: 0 };
}
// quanto è forte, da 0 a 1, un suono di riferimento a d metri dopo n porte chiuse: la stessa legge usata dal suono vero (scena.js)
export const forza = (d, porte = 0, dritto = 1) => (1.5 / (1.5 + max(0, d - .4))) ** 1.25 * .5 ** porte * (dritto ? 1 : .85);
// eco della stanza: volume, superfici e materiali → secondi di coda (Sabine) e quanto è chiara
export function eco(r) { const V = r.A * r.alto, duro = r.mat === 'pietra' || r.mat === 'acqua', S = 2 * (r.w + r.h) * r.alto * (duro ? .05 : .09) + r.A * (SUOLI[r.mat].a + (duro ? .06 : .08)); return { rt: clamp(.161 * V / S * (V / 60) ** .35, .18, 3.6), v: V, largo: sqrt(r.A), chiaro: { legno: 3600, pietra: 6200, tappeto: 1500, acqua: 5200, ghiaia: 2600 }[r.mat], k: r.mat + round(V) + '/' + r.w + r.h }; } // le stanze piccole si spengono prima del vero, le grandi dopo: si distinguono meglio
// a quanti metri è il muro in una direzione (le porte aperte lasciano passare)
export function muro(c, x, y, a, tetto = 14) { const dx = sin(a), dy = -cos(a); let d = 0, X = floor(x), Y = floor(y); while (d < tetto) { d += .1; const p = floor(x + dx * d), q = floor(y + dy * d); if (p === X && q === Y) continue; if (!vista(c, X + .5, Y + .5, p + .5, q + .5)) return d; X = p; Y = q; } return tetto; }

// ---- la notte che va avanti
export class Mondo {
  constructor(c, liv = 'medio', seme = 1) {
    this.c = c; this.L = { ...(LIVELLI[liv]) }; if (c.sordo) this.L.orecchio *= c.sordo; this.liv = liv; this.r = rng(seme); this.t = 0; this.ev = []; this.io = { ...c.inizio, va: c.inizio.a, m: 0, fiato: FIATO, f: 0, aff: 0, corsa: 0, zitto: 0, piede: 0, resto: 0, urto: 0 }; this.cmd = { va: 0, fiato: 0 };
    c.ho = new Set(c.tasca); this.prese = 0; this.fatti = c.compiti.map(() => 0); this.tr = []; this.note = []; this.sta = 0; this.fine = 0; this.tt = 0; this.calmo = 0; this.passi = 0; this.svelti = 0; this.viste = new Set([stanzaA(c, c.inizio.x, c.inizio.y)]);
    this.lui = c.lui ? { ...c.lui, s: 'giro', cam: [], att: 2.5, meta: null, udito: null, m: 0, sordo: 0, v: 0, a: 0, fermo: 0, cerchi: 0 } : null; this.F = campo(c, this.io.x, this.io.y, 'suono'); this.Fi = this.F.s; this.sent = []; if (this.lui) this.ronda = this.giri();
  }
  // stanze che lui può raggiungere: da lì passa la ronda
  giri() { const c = this.c, F = campo(c, this.lui.x, this.lui.y, 'lui'), L = []; c.R.forEach((r, i) => { const Q = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) { const j = y * c.w + x; if (c.T[j] === i && !c.M.has(j) && F.D[j] < 1e8) Q.push([x + .5, y + .5]); } if (Q.length) { const mx = r.x + r.w / 2, my = r.y + r.h / 2; L.push(Q.sort((a, b) => hypot(a[0] - mx, a[1] - my) - hypot(b[0] - mx, b[1] - my))[0]); } }); return L; }
  e(t, o = {}) { this.ev.push({ t, ...o }); }
  get st() { return stanzaA(this.c, this.io.x, this.io.y); }
  suolo(x, y) { const i = stanzaA(this.c, x, y); return i < 0 ? 'legno' : this.c.R[i].mat; }
  dLui() { if (!this.lui) return 99; return arriva(this.c, this.F, this.io.x, this.io.y, this.lui.x, this.lui.y); }
  // un rumore fatto da chi gioca: r = a quanti metri si sente
  rumore(r, causa, forte) {
    const l = this.lui; if (!l || this.fine || this.calmo > 0) return; r *= this.L.orecchio * (causa === 'campanella' ? 1 : 1 - this.c.tempesta * .45) * (l.att > 0 || causa === 'batti' || causa === 'campanella' ? 1 : MENTRE); const a = this.dLui(); if (a.d + a.porte * 1.5 > r) return;
    const i = this.io; if ((l.sordo > 0 || l.s === 'ascolta') && this.chiuso(i.x, i.y)) return; const er = causa === 'respiro' || causa === 'campanella' ? 0 : a.d * .13, X = i.x + (this.r() - .5) * 2 * er, Y = i.y + (this.r() - .5) * 2 * er, k = this.vicino(X, Y);
    if (l.s === 'giro' || l.s === 'fruga') { this.note.push({ t: this.t, k: 'udito', causa, d: round(a.d * 10) / 10, x: i.x, y: i.y, s: this.st }); this.e('udito', { causa }); } l.udito = k; l.s = 'cerca'; l.att = 0; l.cerchi = 0; l.deciso = causa === 'respiro' || causa === 'rantolo' ? 1 : 0; l.cam = strada(this.c, l.x, l.y, k[0], k[1]) || []; l.corre = /svelto|urto|batti|rantolo/.test(causa) ? 5 : l.corre || 0;
  }
  chiuso(x, y) { const F = campo(this.c, this.lui.x, this.lui.y, 'lui'); return F.D[floor(y) * this.c.w + floor(x)] > 1e8; }
  // il punto più vicino a cui lui può arrivare
  vicino(X, Y) { const c = this.c, F = campo(c, this.lui.x, this.lui.y, 'lui'), G = campo(c, clamp(X, .1, c.w - .1), clamp(Y, .1, c.h - .1), 'suono'); let b = [this.lui.x, this.lui.y], m = 1e9; for (let i = 0; i < F.D.length; i++) if (F.D[i] < 1e8) { const x = i % c.w + .5, y = ((i / c.w) | 0) + .5, d = min(G.D[i], 200) + hypot(x - X, y - Y) * .1; if (d < m) { m = d; b = [x, y]; } } return b; }
  // ---- gesti
  gira(a) { this.io.va = a; }
  batti() { if (this.fine || this.cmd.fiato) return; this.e('batti'); this.rumore(RUMORI.batti, 'batti'); }
  davanti(q, tetto = 1.45, ang = 1.35) { const i = this.io, d = hypot(q.x - i.x, q.y - i.y); return d < tetto && (d < .6 || abs(giro(verso(q.x - i.x, q.y - i.y) - i.a)) < ang) && vista(this.c, i.x, i.y, q.x, q.y) ? d : 0; }
  compito(k, f) { return this.c.compiti.findIndex((q, i) => q.k === k && !this.fatti[i] && f(q)); }
  // l'ultimo compito si può fare solo quando gli altri sono finiti (salvo compiti facoltativi: x)
  pronti(i) { const q = this.c.compiti[i]; return !q.ultimo || this.c.compiti.every((z, j) => j === i || z.ultimo || this.fatti[j]); }
  fatto(i) { this.fatti[i] = 1; const q = this.c.compiti[i]; this.note.push({ t: this.t, k: 'fatto', i, x: this.io.x, y: this.io.y }); if (q.ultimo) { this.fine = q.esito || 'vinta'; this.e('vinta', { esito: this.fine }); } else this.e('fatto', { i }); }
  mano() {
    if (this.fine) return; const c = this.c, i = this.io; let best = null, bd = 9; const prova = (d, f) => { if (d && d < bd) { bd = d; best = f; } }; this.sta = 0;
    c.O.forEach((o, j) => { if (!o.preso) prova(this.davanti(o), () => { o.preso = 1; if (o.k === 'chiave') c.ho.add(o.nome || 'chiave'); this.e('preso', { o: o.k, x: o.x, y: o.y }); this.note.push({ t: this.t, k: 'oggetto', o: o.k, x: o.x, y: o.y }); const q = this.compito('prendi', z => z.o === (o.nome || o.k)); if (q >= 0) this.fatto(q); }); });
    c.S.forEach((s, j) => prova(this.davanti(s, 1.6), () => { const q = this.compito('tocca', z => z.s === s.k && (z.n ?? 0) === (s.n ?? 0)); if (q < 0) { this.e('tocca', { s: s.k, x: s.x, y: s.y }); return; } if (!this.pronti(q)) { this.e('manca', { s: s.k, x: s.x, y: s.y }); return; } const z = c.compiti[q]; if (z.fa === 'spegni') s.muto = 1; if (z.fa === 'accendi') s.muto = 0; if (z.sveglia) for (const o of c.S) if (o.k === 'sveglia') o.muto = 0; if (z.fa === 'suona') { this.e('campanella', { x: s.x, y: s.y }); this.note.push({ t: this.t, k: 'chiamata', x: s.x, y: s.y }); this.chiamato = 1; this.rumore(99, 'campanella'); if (this.lui) { this.lui.udito = this.vicino(s.x, s.y); this.lui.s = 'chiamato'; this.lui.cam = strada(c, this.lui.x, this.lui.y, ...this.lui.udito) || []; } return; } this.e('tocca', { s: s.k, x: s.x, y: s.y, fa: z.fa }); this.fatto(q); }));
    c.P.forEach((p, j) => { const x = p.x + (p.d ? .5 : 1), y = p.y + (p.d ? 1 : .5), d = hypot(x - i.x, y - i.y); if (p.aperta && !(p.t === 'campana' && !p.tolta && c.compiti.some(z => z.k === 'togli')) || d > 1.5 || d > .45 && abs(giro(verso(x - i.x, y - i.y) - i.a)) > 1.2) return; if (![p.a, p.b].includes(this.st)) return; prova(d + .05, () => this.apri(p, j, x, y)); });
    if (best) best(); else { const X = floor(i.x), Y = floor(i.y), d = ((round(i.a / (PI / 2)) % 4) + 4) % 4, q = fra(c, X, Y, d), off = d === 0 ? i.y - Y : d === 1 ? X + 1 - i.x : d === 2 ? Y + 1 - i.y : i.x - X, mo = !q && c.M.has((Y + DY[d]) * c.w + X + DX[d]); this.e('mano', { su: q === 1 && off < .8 ? 'muro' : q && off < .9 ? 'stipite' : mo ? 'mobile' : 'aria' }); } this.rumore(RUMORI.mano, 'mano');
  }
  apri(p, j, x, y) {
    if (p.t === 'campana') { p.tolta = 1; p.aperta = true; this.e('togli', { x, y }); const q = this.compito('togli', z => z.p === j || z.p === undefined); if (q >= 0) this.fatto(q); this.ronda = this.lui ? this.giri() : null; return; }
    if (p.t === 'chiusa' && !this.c.ho.has(p.chiave || 'chiave')) { this.e('chiusa', { x, y }); this.rumore(RUMORI.mano * 2, 'maniglia'); return; } if (p.t === 'chiusa') this.e('serratura', { x, y }); p.aperta = true; this.e('apri', { x, y, io: 1 }); this.F = campo(this.c, this.io.x, this.io.y, 'suono'); this.rumore(RUMORI.porta, 'porta'); if (this.lui) this.ronda = this.giri();
  }
  // ---- tempo
  passo(dt) {
    if (this.fine) return; this.t += dt; if (this.calmo > 0) this.calmo -= dt; const i = this.io, c = this.c, g = giro(i.va - i.a); i.a = abs(g) < .01 ? i.va : i.a + clamp(g, -dt * 7, dt * 7);
    this.fiata(dt); this.cammina(dt); const q = floor(i.y) * c.w + floor(i.x); if (!this.F || q !== this.F.s) this.F = campo(c, i.x, i.y, 'suono'); this.viste.add(this.st);
    if (this.lui && !(this.calmo > 0)) this.muovi(dt); this.ascolto(dt); this.tt -= dt; if (this.tt <= 0) { this.tt = .25; const l = this.lui; this.tr.push([round(i.x * 20), round(i.y * 20), l ? round(l.x * 20) : 0, l ? round(l.y * 20) : 0, l ? { giro: 0, ascolta: 1, cerca: 2, fruga: 3, chiamato: 4 }[l.s] : 0]); if (l) { const a = this.dLui(); this.sent.push(forza(a.d, a.porte, a.dritto)); } }
  }
  fiata(dt) {
    const i = this.io; if (this.cmd.fiato && !i.f && i.fiato > FIATO * .3 && !i.spento) { i.f = 1; this.e('trattieni'); } if (!this.cmd.fiato) { if (i.f) this.e('lascia'); i.f = 0; i.spento = 0; }
    if (i.f) { i.fiato -= dt * (this.cmd.va ? 2 : 1); if (i.fiato <= 0) { i.f = 0; i.spento = 1; i.aff = 3; this.e('rantolo'); this.rumore(RUMORI.rantolo, 'rantolo'); } } else i.fiato = min(FIATO, i.fiato + dt * 1.6);
    i.corsa = clamp(i.corsa + (this.cmd.va === 2 && !i.stanco && i.v > .5 ? dt : -dt * .8), 0, CORSA); if (i.corsa >= CORSA) { i.stanco = 1; this.e('affanno'); } if (i.stanco) { i.aff = 2.5; if (i.corsa < .4) i.stanco = 0; } if (this.cmd.va !== 2) i.aff = max(0, i.aff - dt); i.rt = (i.rt || 0) - dt; if (i.rt <= 0) { i.rt = .5; if (!i.f) this.rumore(i.aff > 0 ? RUMORI.affanno : RUMORI.respiro, 'respiro'); }
  }
  cammina(dt) {
    if (this.io.cade > 0) this.io.cade -= dt; const i = this.io, c = this.c, m = i.f || i.cade > 0 ? 0 : i.stanco ? min(1, this.cmd.va) : this.cmd.va, A = ANDATURE[m]; i.zitto = m ? 0 : i.zitto + dt; if (!A) { i.v = max(0, (i.v || 0) - dt * 8); if (!i.v) { i.urto = 0; return; } } else i.v = min(A.v, (i.v || 0) + dt * 6); this.sta = m ? 0 : this.sta;
    const x0 = i.x, y0 = i.y, dx = sin(i.a), dy = -cos(i.a); let n = Math.ceil(i.v * dt / .06); const p = i.v * dt / n; let bloc = 0, resto = 0; while (n--) { const x = i.x, y = i.y; i.x += dx * p; i.y += dy * p; // corsie: chi va dritto tende al centro del quadretto, così le porte si imboccano
      const q = abs(giro(i.a * 4)) < .4; if (q) { if (abs(dx) > .7) i.y += clamp(floor(i.y) + .5 - i.y, -p * .35, p * .35); else if (abs(dy) > .7) i.x += clamp(floor(i.x) + .5 - i.x, -p * .35, p * .35); } this.urta(floor(x), floor(y)); const s = (i.x - x) * dx + (i.y - y) * dy; if (s < p * .3) bloc++; }
    const s = hypot(i.x - x0, i.y - y0), av = (i.x - x0) * dx + (i.y - y0) * dy; if (m && bloc && av < i.v * dt * .3) { if (!i.urto) { const X = floor(i.x), Y = floor(i.y), d = ((round(i.a / (PI / 2)) % 4) + 4) % 4, q = fra(c, X, Y, d); this.e('urto', { su: q === 1 ? 'muro' : q ? 'porta' : 'mobile', forte: m }); this.note.push({ t: this.t, k: 'urto', x: i.x, y: i.y }); if (m === 2) { i.cade = 1.1; this.rumore(RUMORI.urto, 'urto'); } } i.urto += dt; if (i.urto > .7) this.scivola(dt); } else if (av > i.v * dt * .6) i.urto = 0;
    if (!m) return; i.m += s; if (i.m >= A.l) { i.m -= A.l; i.piede ^= 1; const mat = this.suolo(i.x, i.y); this.passi++; if (m === 2) this.svelti++; this.e('passo', { mat, forte: m, piede: i.piede }); this.rumore(A.r * SUOLI[mat].r, m === 2 ? 'svelto' : 'piano'); }
    const pr = this.uP; for (const q of c.P) { const X = q.x + (q.d ? .5 : 1), Y = q.y + (q.d ? 1 : .5); if (q.t === 'campana' && !q.tolta && hypot(X - i.x, Y - i.y) < .5 && pr !== q) { this.uP = q; this.e('campana', { x: X, y: Y }); this.rumore(RUMORI.campana, 'campana'); } } if (pr && hypot(pr.x + (pr.d ? .5 : 1) - i.x, pr.y + (pr.d ? 1 : .5) - i.y) > .9) this.uP = null;
  }
  // muri, mobili e spigoli: la forma è un cerchio
  urta(X, Y) {
    const i = this.io, c = this.c, R = RAGGIO; let x = floor(i.x), y = floor(i.y); if (x !== X || y !== Y) { const d = x > X ? 1 : x < X ? 3 : y > Y ? 2 : 0; if (x !== X && y !== Y ? !this.angolo(X, Y, x > X ? 1 : 3, y > Y ? 2 : 0) : !passa(c, X, Y, d, 'io')) { i.x = clamp(i.x, X + R, X + 1 - R); i.y = clamp(i.y, Y + R, Y + 1 - R); x = X; y = Y; } }
    const b = d => !passa(c, x, y, d, 'io'); if (b(1) && i.x > x + 1 - R) i.x = x + 1 - R; if (b(3) && i.x < x + R) i.x = x + R; if (b(2) && i.y > y + 1 - R) i.y = y + 1 - R; if (b(0) && i.y < y + R) i.y = y + R;
    for (const [a, o] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { const vx = x + (a === 1 || o === 1 ? 1 : 0), vy = y + (a === 2 || o === 2 ? 1 : 0), d = hypot(i.x - vx, i.y - vy); if (d < R && d > 0 && !b(a) && !b(o)) { const ax = x + DX[a], ay = y + DY[a], bx = x + DX[o], by = y + DY[o]; if (!passa(c, ax, ay, o, 'io') || !passa(c, bx, by, a, 'io')) { i.x = vx + (i.x - vx) / d * R; i.y = vy + (i.y - vy) / d * R; } } }
  }
  angolo(X, Y, a, b) { const c = this.c, L = (a, b) => passa(c, X, Y, a, 'io') && passa(c, X + DX[a], Y + DY[a], b, 'io'); return L(a, b) || L(b, a); }
  // contro un muro, se la porta è a un passo di lato, la mano la trova
  scivola(dt) { const i = this.io, c = this.c, X = floor(i.x), Y = floor(i.y), d = ((round(i.a / (PI / 2)) % 4) + 4) % 4; for (const l of [1, 3]) { const u = (d + l) % 4, x = X + DX[u], y = Y + DY[u]; if (!passa(c, X, Y, u, 'io')) continue; const q = fra(c, x, y, d); if (q && q !== 1 || !q && fra(c, X, Y, d) === 0 && passa(c, x, y, d, 'io')) { const g = (d % 2 ? floor(i.y) !== y || abs(i.y - y - .5) > .05 : floor(i.x) !== x || abs(i.x - x - .5) > .05); if (g) { i.x += DX[u] * dt * .9; i.y += DY[u] * dt * .9; this.urta(X, Y); i.striscia = (i.striscia || 0) - dt; if (i.striscia <= 0) { i.striscia = .5; this.e('mano', { su: 'muro' }); } } return; } } }
  // compiti che si fanno stando fermi: orecchio alla porta
  ascolto(dt) { const i = this.io, c = this.c, q = c.compiti.findIndex((z, j) => z.k === 'ascolta' && !this.fatti[j]); if (q < 0) return; const z = c.compiti[q], p = c.P[z.p], x = p.x + (p.d ? .5 : 1), y = p.y + (p.d ? 1 : .5); if (hypot(x - i.x, y - i.y) < 1.15 && !this.cmd.va) { if (!this.sta) this.e('orecchio', { x, y }); this.sta += dt; if (this.sta > z.sec) { this.sta = 0; this.fatto(q); } } else this.sta = 0; }
  // ---- chi cammina di notte
  muovi(dt) {
    const l = this.lui, i = this.io, c = this.c, L = this.L; if (l.sordo > 0) l.sordo -= dt; if (l.corre > 0) l.corre -= dt;
    const dist = hypot(l.x - i.x, l.y - i.y), tocca = i.f && i.zitto > .5 ? .5 : CATTURA; if (l.s !== 'chiamato' && dist < tocca && vista(c, l.x, l.y, i.x, i.y)) return this.presa();
    if (l.s === 'chiamato') { const q = this.compito('tocca', z => z.fa === 'suona'); if (this.st !== (this.stL ??= this.st) && dist > 1) { this.stL = undefined; l.s = 'cerca'; } else if (!l.cam.length || hypot(l.x - i.x, l.y - i.y) < 1.3) { if (q >= 0) this.fatto(q); return; } }
    if (l.att > 0) { l.att -= dt; l.v = max(0, l.v - dt * 4); l.fermo += dt; if (l.att > 0) return; if (l.s === 'ascolta') { l.s = 'fruga'; l.cam = strada(c, l.x, l.y, ...this.tentoni(l.udito)) || []; l.cerchi = 0; } }
    // a un passo, e ha appena sentito: allunga la mano verso il rumore
    if (l.s === 'cerca' && dist < 1.7 && (i.zitto < .9 || l.deciso) && !i.f && vista(c, l.x, l.y, i.x, i.y)) l.cam = [[i.x, i.y]];
    // si ferma se chi gioca si ferma: una volta per ogni rumore nuovo
    if (l.s === 'cerca' && i.zitto > .9 && dist > 1.3 && !l.deciso) { l.s = 'ascolta'; l.att = 3.6; this.e('fermo', { x: l.x, y: l.y }); return; }
    if (!l.cam.length) {
      if (l.s === 'cerca') { l.s = 'ascolta'; l.att = this.chiuso(i.x, i.y) ? 4.5 : 2.6; return; }
      if (l.s === 'fruga') { if (this.chiuso(i.x, i.y)) { l.sordo = 9; l.s = 'giro'; l.lontano = 1; } else if (l.cerchi++ < 2) { const s = stanzaA(c, l.x, l.y), F = campo(c, l.x, l.y, 'lui'), Q = []; for (let j = 0; j < F.D.length; j++) if (F.D[j] > 1 && F.D[j] < 4.5 && c.T[j] === s) Q.push(j); if (Q.length) { const j = this.r.pick(Q); l.cam = strada(c, l.x, l.y, j % c.w + .5, ((j / c.w) | 0) + .5, 'lui', F); l.att = .7; return; } } else { l.s = 'giro'; l.lontano = 1; } }
      if (l.s === 'giro') { const F = campo(c, l.x, l.y, 'lui'), R = this.ronda.filter(q => hypot(q[0] - l.x, q[1] - l.y) > 1.5); if (!R.length) { l.att = 2; return; } let m; if (l.lontano) { m = R.sort((a, b) => F.D[floor(b[1]) * c.w + floor(b[0])] - F.D[floor(a[1]) * c.w + floor(a[0])])[0]; l.lontano = 0; } else if (this.r() < L.fiuto) m = [...R].sort((a, b) => hypot(a[0] - i.x, a[1] - i.y) - hypot(b[0] - i.x, b[1] - i.y))[min(R.length - 1, this.r.int(0, 1))]; else m = this.r.pick(R); l.cam = strada(c, l.x, l.y, m[0], m[1], 'lui', F) || []; l.att = 1.2 + this.r() * 1.6; l.meta = m; return; }
      return;
    }
    const [X, Y] = l.cam[0], d = hypot(X - l.x, Y - l.y), v = l.s === 'cerca' ? l.corre > 0 ? L.corre : L.cerca : l.s === 'chiamato' ? .9 : l.s === 'fruga' ? L.giro * 1.1 : L.giro; l.v = min(v, l.v + dt * 1.6); l.fermo = 0; const p = l.v * dt;
    { const a = floor(l.x), b = floor(l.y), A = floor(X), B = floor(Y); if ((a !== A || b !== B) && (a === A || b === B)) { const q = fra(c, a, b, A > a ? 1 : A < a ? 3 : B > b ? 2 : 0); if (q === 1 || q && (q.t === 'chiusa' && !q.aperta || q.t === 'campana' && !q.tolta)) { l.cam = []; return; } if (q && q.t === 'porta' && !q.aperta) { q.aperta = true; this.F = campo(c, i.x, i.y, 'suono'); this.e('apri', { x: q.x + (q.d ? .5 : 1), y: q.y + (q.d ? 1 : .5) }); l.att = 1.6; l.v = 0; return; } } }
    if (d <= p) { l.x = X; l.y = Y; l.cam.shift(); } else { l.a = verso(X - l.x, Y - l.y); l.x += (X - l.x) / d * p; l.y += (Y - l.y) / d * p; } l.m += p; if (l.m >= .62) { l.m -= .62; this.e('bastone', { x: l.x, y: l.y, mat: this.suolo(l.x, l.y), cerca: l.s === 'cerca' }); }
  }
  // cerca a tentoni attorno al punto dove ha sentito, non sul punto esatto
  tentoni([X, Y]) { const c = this.c, F = campo(c, this.lui.x, this.lui.y, 'lui'), s = stanzaA(c, X, Y), Q = []; for (let j = 0; j < F.D.length; j++) if (F.D[j] < 1e8 && c.T[j] === s) { const x = j % c.w + .5, y = ((j / c.w) | 0) + .5, d = hypot(x - X, y - Y); if (d < 2.3) Q.push([x, y]); } return Q.length ? this.r.pick(Q) : [X, Y]; }
  presa() {
    const c = this.c, i = this.io, l = this.lui; this.prese++; const n = this.sent.length, prima = []; let k = n - 1; while (k >= 0 && this.sent[k] > forza(UDIBILE, 0, 0)) k--; this.avviso = (n - 1 - k) * .25; const u = this.note.filter(q => q.k === 'udito').at(-1); this.note.push({ t: this.t, k: 'preso', x: i.x, y: i.y, avviso: this.avviso, causa: u && this.t - u.t < 25 ? u.causa : '', s: this.st }); this.e('preda', { n: this.prese });
    if (this.prese >= this.L.prese) { this.fine = 'persa'; this.e('persa'); return; } Object.assign(i, { ...c.inizio, va: c.inizio.a, m: 0, v: 0, aff: 0, corsa: 0, stanco: 0, cade: 0, f: 0, fiato: FIATO }); this.cmd = { va: 0, fiato: 0 }; this.F = campo(c, i.x, i.y, 'suono'); const R = this.ronda.map(q => [q, this.F.D[floor(q[1]) * c.w + floor(q[0])]]).sort((a, b) => b[1] - a[1])[0][0]; Object.assign(l, { x: R[0], y: R[1], s: 'giro', cam: [], att: 3, udito: null, v: 0, sordo: 0, lontano: 0 }); this.calmo = 3.5; this.sent.length = 0; this.salto = this.tr.length;
    this.salti = [...this.salti || [], this.tr.length];
  }
  // ---- salvare e riprendere: la casa si rifà dalla pianta, qui resta solo ciò che è cambiato
  stato() { const c = this.c; return { liv: this.liv, t: this.t, io: this.io, lui: this.lui, prese: this.prese, fatti: this.fatti, tr: this.tr, note: this.note, salti: this.salti, ho: [...c.ho], O: c.O.map(o => o.preso ? 1 : 0), S: c.S.map(s => s.muto), P: c.P.map(p => [p.aperta ? 1 : 0, p.tolta ? 1 : 0]), viste: [...this.viste], passi: this.passi, svelti: this.svelti, seme: floor(this.r() * 1e9), calmo: 1 }; }
  static da(c, q) { const m = new Mondo(c, q.liv, q.seme); for (const k of ['t', 'io', 'lui', 'prese', 'fatti', 'tr', 'note', 'salti', 'passi', 'svelti', 'calmo']) if (q[k] !== undefined) m[k] = structuredClone(q[k]); c.ho = new Set(q.ho); q.O.forEach((v, i) => { c.O[i].preso = v; }); q.S.forEach((v, i) => { c.S[i].muto = v; }); q.P.forEach(([a, b], i) => { c.P[i].aperta = !!a; c.P[i].tolta = b; }); m.viste = new Set(q.viste); m.io.v = 0; m.F = campo(c, m.io.x, m.io.y, 'suono'); if (m.lui) { m.lui.cam = []; m.lui.s = 'giro'; m.lui.att = 2; m.ronda = m.giri(); } return m; }
}
// si può finire? Chi gioca raccoglie le chiavi raggiungibili finché tutti i compiti sono a portata; lui non deve restare chiuso in una stanza sola
export function risolvibile(c) {
  const ho = new Set(c.tasca), era = c.ho; c.ho = ho; let F; for (;;) { F = campo(c, c.inizio.x, c.inizio.y, 'chiavi'); let n = 0; for (const o of c.O) if (o.k === 'chiave' && !ho.has(o.nome || 'chiave') && F.D[floor(o.y) * c.w + floor(o.x)] < 1e8) { ho.add(o.nome || 'chiave'); n++; } if (!n) break; }
  const vicino = (x, y) => { const X = floor(x), Y = floor(y); if (F.D[Y * c.w + X] < 1e8) return true; return [0, 1, 2, 3].some(d => { const a = X + DX[d], b = Y + DY[d]; return a >= 0 && b >= 0 && a < c.w && b < c.h && !fra(c, X, Y, d) && F.D[b * c.w + a] < 1e8; }); };
  const no = []; for (const q of c.compiti) { const p = q.k === 'prendi' ? c.O.find(o => (o.nome || o.k) === q.o) : q.k === 'tocca' ? c.S.find(s => s.k === q.s && (s.n ?? 0) === (q.n ?? 0)) : null; if (q.k === 'prendi' || q.k === 'tocca') { if (!p || !vicino(p.x, p.y)) no.push(q); } else { const P = c.P[q.p]; if (!P || !vicino(P.x + .5, P.y + .5) && !vicino(P.x + (P.d ? .5 : 1.5), P.y + (P.d ? 1.5 : .5))) no.push(q); } } for (const o of c.O) if (!vicino(o.x, o.y)) no.push(o); c.ho = era; if (c.lui) { const G = campo(c, c.lui.x, c.lui.y, 'lui'), S = new Set(); G.D.forEach((d, i) => { if (d < 1e8) S.add(c.T[i]); }); if (S.size < 3) no.push('lui è chiuso'); } return no;
}
