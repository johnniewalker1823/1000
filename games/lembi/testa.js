// Come ragiona chi è guidato dal telefono. Vede solo un pezzo di foglio attorno a sé, con il ritardo di chi guarda uno schermo,
// decide poche volte al secondo, si distrae, sbaglia le distanze. Muove la stessa cosa che muove chi gioca: la direzione (p.mira).
import { rng, clamp } from '../../js/util.js';
const { cos, sin, hypot, PI, min, max, abs, atan2, floor, sqrt } = Math, TAU = PI * 2;
const giro = a => { a %= TAU; return a > PI ? a - TAU : a < -PI ? a + TAU : a; };
export const VISTA = 44; // quadretti: più o meno quanto si vede sullo schermo
const R = 24, COS = Array.from({ length: R }, (_, k) => cos(k / R * TAU)), SEN = Array.from({ length: R }, (_, k) => sin(k / R * TAU));
// per livello (0 facile, 1 medio, 2 difficile, anche in mezzo): ritardo degli occhi, ogni quanto decide, quanto si distrae, errore sulle distanze, voglia di caccia, distanza da cui caccia
const LIV = [{ occhi: .5, ogni: .32, svago: .5, err: .5, caccia: .14, lungo: 12, passo: .46, sosta: 3.4, certo: 1.3, astuto: 0 }, { occhi: .36, ogni: .22, svago: .2, err: .26, caccia: .62, lungo: 22, passo: .88, sosta: .9, certo: 1.15, astuto: .25 }, { occhi: .24, ogni: .15, svago: .03, err: .1, caccia: 1.2, lungo: 36, passo: 1.1, sosta: .12, certo: .9, astuto: .6 }];
const mezzo = l => { const a = clamp(floor(l), 0, 1), k = min(1.25, l - a), o = {}; for (const q in LIV[0]) o[q] = max(q === 'svago' ? .01 : 0, LIV[a][q] + (LIV[a + 1][q] - LIV[a][q]) * k); return o; };
export class Testa {
  constructor(p, c, lv, seme) { this.p = p; this.c = c; this.r = rng(seme); this.livello(lv); this.ira = { chi: -1, t: 0 }; this.umore = 'calmo'; this.um = 0; this.nata(null); }
  // più il livello è alto, meno i difetti del carattere costano: chi rischia troppo impara a tornare, chi ruba soltanto prende anche il foglio libero
  livello(l) { this.L = mezzo(l); const c = this.c, k = this.L.astuto; this.pru = c.prudenza + max(0, 1.1 - c.prudenza) * k * 1.2; this.lad = c.ladro - max(0, c.ladro - 1.1) * k; this.lar = c.passo - max(0, c.passo - 30) * k; }
  // gioca con meno fretta: giri più corti e più pausa fra uno e l'altro
  calma(k) { this.lar *= k; this.L.sosta += (1 - k) * 4; this.L.caccia *= k; }
  nata() { this.via = []; this.prossima = 0; this.svago = 0; this.fase = 'casa'; this.preda = null; this.attesa = 0; this.pazienza = 0; this.p.stato = 'casa'; }
  // le facce: un'espressione forte dura un po', poi torna quella del momento
  faccia(u, s = 1.4) { this.umore = u; this.um = s; }
  festa() { this.faccia('ride', 2.4); }
  offesa(da, quanto) { this.faccia('rabbia', 2.2); if (this.c.rancore) this.ira = { chi: da.id, t: min(70, this.ira.t * (this.ira.chi === da.id) + this.c.rancore * clamp(quanto, .4, 1)) }; }
  pensa(M, dt) {
    if (this.um > 0) this.um -= dt; if (this.ira.t > 0) this.ira.t -= dt; this.svago -= dt; if ((this.prossima -= dt) > 0) return; const L = this.L, r = this.r; this.prossima = L.ogni * (.7 + r() * .6);
    if (this.svago < -1 && r() < L.svago * L.ogni * 1.6) this.svago = .7 + r() * 1.6; // un momento in cui segue la sua idea senza guardarsi attorno
    this.M = M; this.guarda(); const p = this.p; if (p.fuori) this.fuori(); else this.dentro(); if (this.um <= 0) this.umore = this.fase === 'rientro' && this.paura ? 'paura' : this.fase === 'caccia' ? 'caccia' : this.ira.t > 0 ? 'rabbia' : p.fuori ? 'attento' : 'calmo'; p.stato = this.fase;
  }
  // che cosa vede: gli altri dov'erano un attimo fa, portati avanti a occhio nella direzione in cui andavano
  guarda() {
    const M = this.M, p = this.p, N = 64, h = (M.tic - max(1, Math.round(this.L.occhi * 60)) + N * 4) % N; this.V = []; for (const q of M.P) { if (q === p || !q.vivo || M.amici(p, q)) continue; if (M.t - q.nato < this.L.occhi) continue; const g = (h + N - 5) % N, vx = (q.hx[h] - q.hx[g]) * 12, vy = (q.hy[h] - q.hy[g]) * 12, k = hypot(vx, vy) < 40 ? this.L.occhi * (.6 + this.r() * .5) : 0, x = q.hx[h] + vx * k, y = q.hy[h] + vy * k, d = hypot(x - p.x, y - p.y); this.V.push({ q, x, y, vx: k ? vx : 0, vy: k ? vy : 0, d, si: d < VISTA, n: min(q.hl[h], q.tx.length) }); }
  }
  sbaglia(v) { return v * (1 + (this.r() + this.r() - 1) * this.L.err); }
  // raggi attorno: a che distanza è casa, dov'è il muro, dov'è la propria scia
  raggi(lungo = 70) {
    const M = this.M, T = M.T, p = this.p, X = p.tx, Y = p.ty, n = X.length, out = []; const vic = []; if (n > 12) for (let i = 0; i < n - 9; i += 2) vic.push(X[i] - p.x, Y[i] - p.y);
    for (let k = 0; k < R; k++) { const c = COS[k], s = SEN[k]; let casa = 0, muro = lungo; for (let d = 1; d <= lungo; d += 1.5) { const x = p.x + c * d, y = p.y + s * d; if (T.aria(x, y) < 1.7) { muro = d; break; } if (!casa && T.di(x, y) === p.t) { casa = d; break; } } let scia = 999; for (let i = 0; i < vic.length; i += 2) { const a = vic[i] * c + vic[i + 1] * s; if (a > 0 && a < scia && abs(vic[i] * s - vic[i + 1] * c) < 2.6) scia = a; } out.push({ k, casa, muro, scia }); } return out;
  }
  // la strada più corta verso casa che non passa sulla propria scia
  versoCasa() {
    const p = this.p; let b = null, bd = 1e9; const G = this.raggi(); for (const g of G) { if (!g.casa || g.scia < g.casa) continue; let d = g.casa + abs(giro(g.k / R * TAU - p.a)) * 2.2; if (this.svago <= 0) for (const e of this.V || []) { const X = e.x - p.x, Y = e.y - p.y, a = X * COS[g.k] + Y * SEN[g.k]; if (a > 0 && a < g.casa + 6 && abs(X * SEN[g.k] - Y * COS[g.k]) < 6) d += 16; } if (d < bd) { bd = d; b = g; } } if (b) return { a: b.k / R * TAU, d: bd };
    // nessuna strada diritta: si cerca il quadretto di casa più vicino e intanto si va dove c'è più spazio
    const c = this.casaVicina(); let ba = p.a, bv = -1e9; for (const g of G) { const l = min(g.muro, g.scia, 22), a = g.k / R * TAU, v = l * 1.1 - abs(giro(a - p.a)) * 2 + (c ? cos(a - c.a) * 9 : 0); if (v > bv) { bv = v; ba = a; } } return { a: ba, d: (c ? c.d : 40) * 1.5 };
  }
  casaVicina() { const M = this.M, T = M.T, p = this.p; for (let d = 3; d < 170; d += d < 40 ? 3 : 6) for (let k = 0, n = min(40, 12 + d); k < n; k++) { const a = k / n * TAU + d; if (T.di(p.x + cos(a) * d, p.y + sin(a) * d) === p.t) return { a: giro(a), d }; } return null; }
  // fra me e il punto q passa la mia scia?
  sbarrata(q) { const p = this.p, X = p.tx, Y = p.ty, dx = q[0] - p.x, dy = q[1] - p.y, l = hypot(dx, dy) || 1; for (let i = 0; i < X.length - 9; i += 2) { const a = ((X[i] - p.x) * dx + (Y[i] - p.y) * dy) / l; if (a > 0 && a < l && abs((X[i] - p.x) * dy - (Y[i] - p.y) * dx) / l < 2) return true; } return false; }
  // gira il muso verso a, scansando muri e la propria scia
  verso(a) {
    const p = this.p, T = this.M.T, X = p.tx, Y = p.ty, vic = []; for (let i = 0; i < X.length - 8; i++) if (abs(X[i] - p.x) < 13 && abs(Y[i] - p.y) < 13) vic.push(X[i], Y[i]); let b = a, bv = 1e9; const amici = this.M.modo === 'squadre' ? this.M.P.filter(q => q !== p && q.vivo && q.t === p.t && hypot(q.x - p.x, q.y - p.y) < 8) : [], teste = p.fuori && this.svago <= 0 ? this.V.filter(e => e.d < 24 && (e.q !== this.preda || this.fase !== 'caccia' || e.d < 9)) : [];
    for (let k = 0; k < 19; k++) { const o = (k & 1 ? 1 : -1) * ((k + 1) >> 1) * PI / 10, c = a + o; let v = abs(o) * 1.2 + (p.fuori && this.senso && o * this.senso < 0 ? .5 : 0), m = p.a, x = p.x, y = p.y; for (let j = 1; j <= 6; j++) { m = giro(m + clamp(giro(c - m), -.9, .9)); x += cos(m) * 1.8; y += sin(m) * 1.8; const w = 7 - j; if (T.aria(x, y) < 1.75) v += w * .5; let col = 0; for (let i = 0; i < vic.length; i += 2) if (abs(vic[i] - x) < 2.4 && abs(vic[i + 1] - y) < 2.4) { col = 1; break; } if (col) { v += 9 + w * 2; break; } if (p.fuori && T.di(x, y) === p.t) break; for (const e of teste) { const d = hypot(e.x + e.vx * j * .09 - x, e.y + e.vy * j * .09 - y); if (d < 6.5) v += (6.5 - d) * .5; } for (const q of amici) if (hypot(q.x - x, q.y - y) < 3.4) v += .5; } if (v < bv - .001) { bv = v; b = c; } if (!k && v < .05) break; }
    p.mira = giro(b + (this.r() + this.r() - 1) * .1 * (1 + this.L.err));
  }
  // ---------- fuori casa, con la scia scoperta
  fuori() {
    const p = this.p, M = this.M, c = this.c, H = this.versoCasa(); this.paura = false; const attento = this.svago <= 0;
    if (attento) {
      let vicino = 1e9, chi = null; for (const e of this.V) { if (!e.si) continue; let d = e.d; const X = p.tx, Y = p.ty; for (let i = 0; i < X.length; i += 4) d = min(d, hypot(X[i] - e.x, Y[i] - e.y)); d = this.sbaglia(d); if (d < vicino) { vicino = d; chi = e; } }
      // un pericolo: qualcuno arriva alla mia scia prima che io arrivi a casa
      const margine = H.d * this.pru + 3; if (vicino < margine && this.fase !== 'caccia') { this.fase = 'rientro'; this.paura = vicino < H.d + 9; if (this.paura && chi && this.um <= 0) this.faccia('paura', .7); }
      if (this.fase !== 'rientro' || vicino > H.d * .7) this.cercaPreda(vicino > H.d); }
    if (this.fase === 'caccia' && this.inseguiPreda(H)) return;
    if (this.fase === 'giro') { while (this.via.length && this.sbarrata(this.via[0])) this.via.shift(); const q = this.via[0]; if (!q) this.fase = 'rientro'; else { const d = hypot(q[0] - p.x, q[1] - p.y); if (d < 5.5 || M.T.di(q[0], q[1]) === p.t && this.via.length < 2 || (this.tv -= this.L.ogni) < 0) { this.via.shift(); this.tv = 5; } if (this.via.length) { const w = this.via[0]; return this.verso(atan2(w[1] - p.y, w[0] - p.x)); } this.fase = 'rientro'; } }
    if (this.fase === 'casa' || this.fase === 'agguato') this.fase = 'rientro'; this.verso(H.a);
  }
  // una scia scoperta abbastanza vicina da arrivarci prima che si chiuda
  cercaPreda(sicuro) {
    const p = this.p, c = this.c, L = this.L, M = this.M; if (this.fase === 'caccia' && this.preda?.vivo) return; let voglia = c.caccia * L.caccia; if (c.copia && M.P[0].tagli > (this.vt || 0)) { this.vt = M.P[0].tagli; this.calda = M.t + 25; } if (M.t < (this.calda || 0)) voglia = max(voglia, .8);
    let b = null, bv = 0; for (const e of this.V) { if (!e.si || e.n < 3) continue; const q = e.q, X = q.tx, Y = q.ty; let d = 1e9; for (let i = 0; i < e.n; i += 2) d = min(d, hypot(X[i] - p.x, Y[i] - p.y)); d = this.sbaglia(d) + 1; const mia = M.T.di(q.x, q.y) === p.t ? 1 : 0, ira = this.ira.t > 0 && this.ira.chi === q.id ? 1 : 0, dc = this.sbaglia(this.suaCasa(e)); if (d > L.lungo * (1 + ira * .5 + mia * .3) || d > dc * L.certo + 2) continue; const v = (voglia + ira * .9 + mia * .45) * (1.25 - d / (L.lungo * 1.5)) * (sicuro ? 1 : .5); if (v > bv) { bv = v; b = e; } }
    if (b && this.r() < bv * .55) { this.preda = b.q; this.fase = 'caccia'; this.tc = 2.2 + this.r() * 1.6; }
  }
  suaCasa(e) { const T = this.M.T, t = e.q.t; for (let d = 2; d < 60; d += 3) for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + d; if (T.di(e.x + cos(a) * d, e.y + sin(a) * d) === t) return d; } return 60; }
  inseguiPreda(H) {
    const p = this.p, q = this.preda, e = this.V.find(e => e.q === q); if (!e || !q.vivo || e.n < 2 || e.d > VISTA * 1.1 || (this.tc -= this.L.ogni) < 0) { this.fase = p.fuori ? 'rientro' : 'casa'; this.preda = null; return false; }
    // il punto della scia più comodo, spostato un po' verso chi scappa
    let b = 0, bd = 1e9; for (let i = 0; i < e.n; i++) { const d = hypot(q.tx[i] - p.x, q.ty[i] - p.y) + max(0, 7 - hypot(q.tx[i] - e.x, q.ty[i] - e.y)) * 2; if (d < bd) { bd = d; b = i; } }
    if (H && p.lung + bd > 26 * (1.6 - this.pru * .5) && bd > 8 && !(this.ira.t > 0)) { this.fase = 'rientro'; return false; } if (!(q.tx.length > 0) || bd > this.suaCasa(e) * 1.25 + 5 && this.r() < .6 && !(this.ira.t > 0)) { this.fase = p.fuori ? 'rientro' : 'casa'; this.preda = null; return false; } const j = b; this.verso(atan2(q.ty[j] - p.y, q.tx[j] - p.x)); return true;
  }
  nonMio() { const T = this.M.T, n = T.n, p = this.p, c = T.chi, W = T.muri; let b = null, bd = 1e9; for (let y = 2 + this.r.int(0, 1); y < n - 2; y += 2) for (let x = 2 + this.r.int(0, 1); x < n - 2; x += 2) { const i = y * n + x; if (W[i] || c[i] === p.t) continue; const d = (x - p.x) ** 2 + (y - p.y) ** 2; if (d < bd) { bd = d; b = [x + .5, y + .5]; } } return b; }
  // ---------- in casa, dove non si rischia
  dentro() {
    const p = this.p, M = this.M, c = this.c; if (this.fase === 'rientro' || this.fase === 'giro' && this.via.length < 3 && this.uscito) { this.fase = 'casa'; this.via = []; this.attesa = this.L.sosta * (.4 + this.r() * 1.2); } this.uscito = false;
    if (this.svago <= 0) this.cercaPreda(true); if (this.fase === 'caccia' && this.inseguiPreda(null)) return;
    if (this.fase === 'giro') { const q = this.via[0]; if (q) { const d = hypot(q[0] - p.x, q[1] - p.y); if (d < 4.5) this.via.shift(); this.tv -= this.L.ogni; if (this.via.length && this.tv > 0) { const w = this.via[0]; return this.verso(atan2(w[1] - p.y, w[0] - p.x)); } } this.fase = 'casa'; }
    if (this.fase === 'agguato') { if (this.aspetta()) return; this.fase = 'casa'; }
    if ((this.attesa -= this.L.ogni) > 0) return this.verso(p.a + .5);
    if (c.agguato && this.r() < c.agguato * .5 && this.apposta()) return; this.progetta();
  }
  // il punto del proprio confine più vicino a qualcuno che promette bene; lì gira in tondo, al coperto
  apposta() {
    const p = this.p, M = this.M, T = M.T; let b = null, bd = 60; for (const e of this.V) { if (e.d < bd && M.quota(e.q.t) > .004) { bd = e.d; b = e; } } if (!b) return false; const a = atan2(b.y - p.y, b.x - p.x); let u = 0; for (let d = 1; d < 60; d += 1.5) { if (T.di(p.x + cos(a) * d, p.y + sin(a) * d) !== p.t) break; u = d; } this.posto = [p.x + cos(a) * max(0, u - 4), p.y + sin(a) * max(0, u - 4)]; this.fase = 'agguato'; this.preda = b.q; this.pazienza = 2.5 + this.r() * 3.5 * this.c.agguato; return true;
  }
  aspetta() { const p = this.p; if ((this.pazienza -= this.L.ogni) < 0 || !this.posto) return false; const d = hypot(this.posto[0] - p.x, this.posto[1] - p.y), a = atan2(this.posto[1] - p.y, this.posto[0] - p.x); this.verso(d > 5 ? a : p.a + .9); return true; }
  // un giro nuovo: fra tanti spicchi possibili quello che rende di più per la strada che costa e il pericolo che c'è
  progetta() {
    const M = this.M, T = M.T, p = this.p, c = this.c, L = this.L, r = this.r, E = [], Q = []; for (let k = 0; k < R; k++) { let u = 0, m = 0; for (let d = 1; d < 130; d += 1.5) { const x = p.x + COS[k] * d, y = p.y + SEN[k] * d; if (T.aria(x, y) < 1.8) { m = d; break; } if (T.di(x, y) === p.t) { if (d - u > 9 && u) { m = d; break; } u = d; } else if (d - u > 62) { m = d; break; } } E.push(u); Q.push(m || 130); }
    let passo = this.lar * L.passo; if (c.copia) passo = clamp(M.P[0].ultimo / 3.4, 9, 46) * L.passo; const vic = [], zona = L.zona || .55; for (const e of this.V) vic[e.q.t] = min(vic[e.q.t] ?? 1, 1 - L.astuto * clamp(1 - (e.d - 14) / 45, 0, 1)); let b = null, bv = 0; const ira = this.ira.t > 0 ? M.P[this.ira.chi]?.t : -1;
    for (let j = 0; j < 9 + L.passo * 7; j++) {
      const k = r.int(0, R - 1), lar = r.int(2, passo > 30 ? 7 : 5), s = r() < .5 ? 1 : -1, D0 = passo * (.55 + r() * .8); let val = 0, D = D0; const kk = i => (k + s * i + R * 2) % R; for (let i = 0; i <= lar; i++) if (Q[kk(i)] - E[kk(i)] < 6 && (i === 0 || i === lar)) D = 0; if (D < 5) continue;
      for (let i = 0; i <= lar; i++) { const h = kk(i), f = min(D, Q[h] - E[h] - .5); for (let d = 2; d < f; d += 4) { const ρ = E[h] + d, v = T.di(p.x + COS[h] * ρ, p.y + SEN[h] * ρ); if (v !== p.t) val += ρ * .26 * 4 * (v ? v === ira ? this.lad * 3 : this.lad * (vic[v] ?? 1) : 1); } }
      const kf = kk(lar), a = E[k], z = E[kf], da = min(D, Q[k] - a - 3), dz = min(D, Q[kf] - z - 3), arco = (max(a, z) + D) * lar * TAU / R * .9, fuori = da + dz + arco, strada = a * .8 + fuori; let v = val / (strada + 14); const mx = p.x + COS[kk(lar >> 1)] * (a + D * .6), my = p.y + SEN[kk(lar >> 1)] * (a + D * .6);
      for (const e of this.V) if (e.si || e.d < 70) { const d = hypot(e.x - mx, e.y - my); if (d < fuori * zona) v *= 1 - min(.85, .62 * this.pru * (1 - d / (fuori * zona))); } v *= 1 + (r() - .5) * (.3 + L.err) * (1.4 - c.ordine); if (v > bv) { bv = v; const pt = (h, d) => [p.x + COS[h] * d, p.y + SEN[h] * d], via = []; if (a > 6) via.push(pt(k, a)); via.push(pt(k, a + da)); for (let i = 1; i < lar; i++) if (lar > 3 ? i % 2 === 0 || i === lar - 1 : 1) { const h = kk(i), q = Q[h] - 3; via.push(pt(h, min(q, a + da + (z + dz - a - da) * i / lar + D * .08))); } via.push(pt(kf, z + dz)); b = via; this.senso = s; } }
    if (!b) { // tutto attorno è già suo, o non c'è spazio: si va al pezzo non suo più vicino, e ci si passa sopra
      const v = this.nonMio(); this.senso = 0; if (v) { const a = atan2(v[1] - p.y, v[0] - p.x); this.via = [v, [v[0] + cos(a + .7) * 5, v[1] + sin(a + .7) * 5]]; this.fase = 'giro'; this.tv = 9; return this.verso(a); }
      let k = r.int(0, R - 1); for (let i = 0; i < R; i++) if (E[i] > E[k] && Q[i] - E[i] > 3) k = i; this.via = [[p.x + COS[k] * max(6, E[k]), p.y + SEN[k] * max(6, E[k])]]; this.fase = 'giro'; this.tv = 4; return this.verso(k / R * TAU); }
    this.via = b; this.fase = 'giro'; this.tv = 9; this.verso(atan2(b[0][1] - p.y, b[0][0] - p.x));
  }
}
// ---------- giocatori di prova: si mettono al posto di chi gioca. Restituiscono un oggetto con pensa(M, dt)
export const PR = { p: 1.5, c: .7, l: 1.25, s: 36, k: .7, a: .8, z: .8 };
export const PROVE = {
  fermo: () => ({ pensa() { } }),
  caso: (p, s) => { const r = rng(s); let t = 0; return { pensa(M, dt) { if ((t -= dt) < 0) { t = .25 + r() * .9; p.mira = r() * TAU - PI; } } }; },
  casa: (p, s) => ({ pensa(M) { const c = this.c ||= [p.x, p.y]; if (hypot(p.x - c[0], p.y - c[1]) > 40) this.c = [p.x, p.y]; const d = hypot(p.x - c[0], p.y - c[1]), a = atan2(p.y - c[1], p.x - c[0]); p.mira = giro(a + (d > 3.6 ? 2.3 : 1.4)); }, nata() { this.c = null; } }),
  avido: (p, s) => { const T = new Testa(p, { passo: 60, prudenza: 0, caccia: 0, agguato: 0, ladro: 1, ordine: 0, rancore: 0 }, 1, s); T.cercaPreda = () => { }; return T; },
  discreto: (p, s) => { const T = new Testa(p, { passo: 24, prudenza: 1.15, caccia: .5, agguato: 0, ladro: 1, ordine: .6, rancore: 0 }, 1, s); T.livello = () => { }; T.L = { ...T.L, occhi: .33, svago: .12, sosta: .4, certo: .9 }; return T; },
  bravo: (p, s) => { const T = new Testa(p, { passo: PR.s, prudenza: PR.p, caccia: PR.c, agguato: 0, ladro: PR.l, ordine: 1, rancore: 0 }, 2, s); T.livello = () => { }; T.L = { ...T.L, occhi: .22, svago: .01, ogni: .12, sosta: 0, certo: PR.k, astuto: PR.a, zona: PR.z }; return T; },
};
