// Fisica dell'automobilina elettrica, senza disegno. Misure in metri, secondi, chili veri (scala 1:32).
// Il perno davanti sta nella fessura e segue la corsia; il retro è libero di scivolare. Forze: motore a corrente continua (coppia che cala con i giri,
// e che frena quando si alza il gas), gomme dietro con aderenza che cresce, arriva al massimo e poi cala, magnete sotto la coda che perde la presa
// se la coda si allontana dai binari, peso, gobbe, inclinazione della sede. Le stesse formule valgono per chi gioca e per gli avversari.
const { PI, sin, cos, sqrt, abs, min, max, atan, atan2, hypot, sign, round, floor } = Math, G = 9.81, TAU = PI * 2, st = (x, a, b) => x < a ? a : x > b ? b : x;
export const DT = 1 / 600, PERNO = .008;
// massa kg, a: dal perno al baricentro, L: dal perno all'asse dietro, mu aderenza, mag: tiro del magnete in volte la gravità, stacco: angolo a cui il magnete molla,
// spinta m/s² da fermo, vmax m/s, lungo/largo/alto in metri, muso: quanto sporge davanti al perno
export const AUTO = {
  falco: { nome: 'Falco GT', che: 'Equilibrata: avvisa prima di uscire e perdona.', m: .085, a: .066, L: .096, mu: .368, mag: .55, stacco: .62, spinta: 6.6, vmax: 3.05, lungo: .142, largo: .062, alto: .036, muso: .018, forma: 'gt' },
  grifo: { nome: 'Grifo V8', che: 'Pesante, magnete debole: scivola presto ma piano. Si guida di coda.', m: .108, a: .07, L: .1, mu: .436, mag: .3, stacco: .8, spinta: 7.2, vmax: 3.05, lungo: .15, largo: .064, alto: .04, muso: .02, forma: 'muscolo' },
  saetta: { nome: 'Saetta P', che: 'Magnete forte, bassa e leggera: tiene molto, poi molla di colpo.', m: .068, a: .066, L: .096, mu: .328, mag: .87, stacco: .4, spinta: 5.9, vmax: 2.92, lungo: .146, largo: .064, alto: .028, muso: .018, forma: 'proto' },
  lince: { nome: 'Lince rally', che: 'Passo corto e scatto: svelta nel misto, nervosa sulle curve larghe.', m: .078, a: .058, L: .084, mu: .378, mag: .54, stacco: .56, spinta: 7.9, vmax: 2.78, lungo: .126, largo: .06, alto: .042, muso: .016, forma: 'rally' },
  libellula: { nome: 'Libellula F', che: 'Punta alta e passo lungo: vola sui rettilinei, vuole frenate precise.', m: .066, a: .07, L: .102, mu: .356, mag: .58, stacco: .5, spinta: 6.1, vmax: 3.35, lungo: .15, largo: .06, alto: .03, muso: .026, forma: 'mono' },
  corriere: { nome: 'Corriere 61', che: 'Furgoncino alto: lento a prendere velocità, regolare e difficile da spostare.', m: .125, a: .068, L: .1, mu: .424, mag: .36, stacco: .7, spinta: 6.6, vmax: 2.9, lungo: .14, largo: .062, alto: .052, muso: .018, forma: 'furgone' } };
// regolazioni: ognuna dà e toglie. valori -1, 0, 1
export const REGOLE = { magnete: ['Magnete', 'lontano', 'a metà', 'vicino'], rapporto: ['Rapporto', 'corto', 'medio', 'lungo'], zavorra: ['Zavorra', 'davanti', 'al centro', 'dietro'] };
export function monta(tipo, r = {}) { const A = AUTO[tipo] || AUTO.falco, q = { ...A, tipo }, m = r.magnete || 0, k = r.rapporto || 0, z = r.zavorra || 0; q.mag *= 1 + .2 * m; q.stacco *= 1 - .18 * m; q.vmax *= (1 - .085 * m) * (1 + .1 * k); q.spinta *= 1 - .13 * k; if (z) { q.m *= 1.09; q.mag /= 1.09; q.spinta /= 1.09; q.a += z * .004; } q.I = q.m * (q.lungo ** 2 + q.largo ** 2) / 12 * 1.25; q.Ip = q.I + q.m * q.a * q.a; return q; }
const B_ = 6.2, C_ = 1.36; export const gomma = (uy, ux) => sin(C_ * atan(B_ * atan2(uy, abs(ux) + .1)));
// quanto accelera un'auto diritta con un certo gas (serve anche a chi deve prevedere una frenata)
export function motore(q, v, gas) { const c = q.vmax * gas, f = q.spinta * (gas - v / q.vmax); return gas < .02 ? -q.spinta * .92 * v / q.vmax - .1 : f > 0 ? f : f * .92; }
export const resiste = (q, v) => .12 + .055 * q.mag * v + .035 * v * v;
// ---------- una corsa: quante auto si vuole, sulla stessa pista
export class Corsa {
  constructor(pista, auto, o = {}) {
    this.p = pista.pronta(); this.t = 0; this.giri = o.giri || 0; this.note = []; this.r = o.r || Math.random; this.muri = o.muri || []; this.oggetti = o.oggetti || []; this.attrito = o.attrito ?? .5; this.via = !!o.via; this.arrivi = []; this.scontri = o.scontri ?? true;
    this.A = auto.map((x, i) => { const [k, s] = pista.avanti(x.corsia ?? i, -(x.dietro ?? .12)); const f = pista.F[k]; return { i, q: x.q || monta(x.tipo, x.reg), k, s, v: 0, fi: 0, om: 0, salto: 0, vs: 0, lat: 0, vl: 0, giro: -1, stato: 'corsia', gas: 0, usc: 0, t0: 0, migliore: 0, tempi: [], urti: 0, pz: f.pz[floor(s / f.ds) % f.n], strada: 0, F: 0, fx: 0, slitta: 0, pos: i + 1, rot: 0 }; }); this.A.forEach(a => this.dove(a));
  }
  salva() { const { note, p, A, r, muri, oggetti, ...x } = this; return { ...x, arrivi: this.arrivi, A: A.map(({ q, ...a }) => a) }; }
  riprendi(d) { const { A, ...x } = d; Object.assign(this, x); A.forEach((a, i) => Object.assign(this.A[i], a)); this.note = []; }
  avanza(dt, gas) { this.resto = (this.resto || 0) + dt; while (this.resto >= DT) { this.resto -= DT; this.passo(gas); } }
  passo(gas) {
    if (this.via) this.t += DT; for (const a of this.A) { a.gas = a.fine ? 0 : st(gas[a.i] || 0, 0, 1); if (!this.via && a.stato === 'corsia') continue; if (a.stato === 'corsia') this.guida(a); else if (a.stato === 'fuori') this.libera(a); else this.mano(a); }
    if (this.scontri && this.via) for (let i = 0; i < this.A.length; i++) for (let j = i + 1; j < this.A.length; j++) this.urto(this.A[i], this.A[j]);
    if (!((this.nn = (this.nn || 0) + 1) % 30)) this.classifica();
  }
  progresso(a) { return a.fine ? 1e6 - a.fine : a.giro + a.s / this.p.F[a.k].L; }
  classifica() { [...this.A].sort((a, b) => this.progresso(b) - this.progresso(a)).forEach((a, i) => { a.pos = i + 1; }); }
  dove(a) { const f = this.p.F[a.k], x = a.s / f.ds; let i = floor(x) % f.n; if (i < 0) i += f.n; const u = x - floor(x), j = i + 1 < f.n ? i + 1 : i, l = (A) => A[i] + (A[j] - A[i]) * u; a.i0 = i; const T = a.T = [l(f.tx), l(f.ty), l(f.tz)], B = a.B = [l(f.bx), l(f.by), l(f.bz)], N = a.N = [l(f.nx), l(f.ny), l(f.nz)]; let e = 0; if (j === i) e = u * f.ds; a.P = [l(f.x) + T[0] * e + B[0] * a.lat + N[0] * a.salto, l(f.y) + T[1] * e + B[1] * a.lat + N[1] * a.salto, l(f.z) + T[2] * e + B[2] * a.lat + N[2] * a.salto]; a.kg = l(f.kg); a.kn = l(f.kn); const c = cos(a.fi), s = sin(a.fi); a.H = [T[0] * c + B[0] * s, T[1] * c + B[1] * s, T[2] * c + B[2] * s]; a.R = [B[0] * c - T[0] * s, B[1] * c - T[1] * s, B[2] * c - T[2] * s]; }
  guida(a) {
    const q = a.q, f = this.p.F[a.k], i = min(f.n - 1, floor(a.s / f.ds)), kg = f.kg[i], kn = f.kn[i], gT = -G * f.tz[i], gB = -G * f.bz[i], gN = G * f.nz[i], c = cos(a.fi), s = sin(a.fi), v = a.v;
    // carico: peso, gobbe e avvallamenti, magnete (che molla se la coda esce dai binari o se l'auto si alza)
    const alza = a.salto / .004, mg = q.mag * G * max(.4, 1 - (a.fi / q.stacco) ** 2) / (1 + alza * alza), peso = v * v * kn + gN, tot = peso + mg; let ap = 0;
    if (tot < 0 || a.salto > 0) { a.vs -= tot * DT; a.salto += a.vs * DT; if (a.salto <= 0) { a.salto = 0; if (a.vs < -.12) { this.note.push({ k: 'tonfo', i: a.i, v: -a.vs }); a.om += (this.r() - .5) * a.vs * 5; } a.vs = a.vs < -.25 ? -a.vs * .22 : 0; } ap = 1; } const vola = a.salto > .0012;
    const Nr = vola ? 0 : max(0, peso * q.a / q.L + mg), D = q.mu * Nr; // per chilo
    let fx = motore(q, v, a.gas), Fx = vola ? 0 : st(fx, -D * (.95 - .6 * min(1, abs(a.al || 0) / .45)), D * .97); a.fx = fx; a.slitta = abs(fx) > D * .97 && !vola ? 1 : 0; a.rot = v + (a.slitta && fx > 0 ? (a.gas * q.vmax - v) * .5 : 0);
    const ux = v * c, uy = -v * s - q.L * (a.om + kg * v), Dy = sqrt(max(0, D * D - Fx * Fx * .85)), al = atan2(uy, abs(ux) + .1), Fy = -Dy * sin(C_ * atan(B_ * al)); a.al = al; a.D = D; a.Fy = Fy;
    const acc = Fx * c - Fy * s + gT - (v > .01 ? (vola ? .03 * v * v : resiste(q, v)) : 0); let nv = v + acc * DT; if (nv < 0) nv = gT < -2 ? nv : 0; a.v = nv;
    // rotazione attorno al perno: inerzia del baricentro contro la tenuta delle gomme dietro
    const Ab = nv * nv * kg - gB, At = acc - gT, An = -At * s + Ab * c, W = a.om + kg * v; let dW = (q.m * q.a * An - q.L * Fy * q.m) / q.Ip - 9 * a.om; a.om = W + dW * DT - kg * nv; if (nv < .15 && !vola && abs(gB) < D * .9) a.om *= .9; a.fi += a.om * DT; a.forza = abs(q.a / q.L * An) / (D || 1e-3);
    // perno fuori dalla fessura durante un salto: se intanto la pista gira, si atterra accanto
    if (a.salto > PERNO) { a.vl += (gB - nv * nv * kg) * DT; a.lat += a.vl * DT; } else if (a.lat) { if (abs(a.lat) > .007 || abs(a.fi) > .35) return this.esce(a, 'salto'); a.lat = a.vl = 0; }
    if (a.salto > .06 || (a.salto > .02 && gN < 0)) return this.esce(a, 'salto'); if (abs(a.fi) > .95) return this.esce(a, 'curva'); if (nv < 0) return this.esce(a, 'salto');
    a.s += nv * DT; a.strada += nv * DT; if (a.s >= f.L) { [a.k, a.s] = this.p.avanti(a.k, a.s); this.traguardo(a); } const pz = f.pz[min(f.n - 1, floor(a.s / f.ds))]; if (pz !== a.pz) { a.pz = pz; this.note.push({ k: 'giunto', i: a.i, v: nv }); } this.dove(a);
  }
  traguardo(a) { a.giro++; if (a.giro > 0) { const g = this.t - a.t0; a.tempi.push(g); const m = !a.migliore || g < a.migliore; if (m) a.migliore = g; this.note.push({ k: 'giro', i: a.i, t: g, meglio: m && a.giro > 1 }); } a.t0 = this.t; if (this.giri && a.giro >= this.giri && !a.fine) { a.fine = this.t; this.arrivi.push(a.i); this.note.push({ k: 'arrivo', i: a.i, pos: this.arrivi.length }); } }
  esce(a, perche) {
    const v = a.v, f = this.p.F[a.k]; a.stato = 'fuori'; a.tu = 0; a.usc++; a.perche = perche; a.spinta = this.t - (a.tocco ?? -9) < .7; a.V = [a.T[0] * v + a.B[0] * a.vl, a.T[1] * v + a.B[1] * a.vl, a.T[2] * v + a.B[2] * a.vl + max(0, a.vs)]; a.yaw = atan2(a.H[1], a.H[0]); a.vy = a.om + a.kg * v; const vl = a.V[0] * -sin(a.yaw) + a.V[1] * cos(a.yaw); a.ro = a.N[2] < 0 ? PI : 0; a.vro = abs(vl) > .75 ? sign(vl) * -(abs(vl) - .4) * 13 * (.6 + this.r() * .8) * (a.q.alto / .036) : 0; a.V[2] += abs(a.vro) > 3 ? .35 + this.r() * .35 : .1; a.C = [a.P[0] - a.H[0] * a.q.L * .5, a.P[1] - a.H[1] * a.q.L * .5, a.P[2] + a.q.alto / 2]; a.v = 0; this.note.push({ k: 'fuori', i: a.i, v, perche });
  }
  // fuori dalla fessura: corpo libero che scivola, rotola, rimbalza su guardrail e oggetti
  libera(a) {
    const q = a.q, V = a.V, C = a.C; a.tu += DT; const h = abs(cos(a.ro)) * q.alto / 2 + abs(sin(a.ro)) * q.largo / 2, suolo = this.suolo(C) + h; V[2] -= G * DT; C[0] += V[0] * DT; C[1] += V[1] * DT; C[2] += V[2] * DT; a.yaw += a.vy * DT; a.ro += a.vro * DT;
    if (C[2] <= suolo) { const cade = -V[2]; C[2] = suolo; if (cade > .25) { this.note.push({ k: 'botta', i: a.i, v: cade }); V[2] = cade * .38; const w = hypot(V[0], V[1]); a.vy += (this.r() - .5) * cade * 9; a.vro *= .72; if (w > .9 && abs(a.vro) < 4) a.vro += (this.r() - .5) * w * 5; } else V[2] = 0; const w = hypot(V[0], V[1]), fr = this.attrito * G * DT * (abs(a.vro) > 2 ? .55 : 1); if (w > fr) { V[0] -= V[0] / w * fr; V[1] -= V[1] / w * fr; } else V[0] = V[1] = 0; a.vy *= 1 - 3.2 * DT; if (abs(a.vro) < 5.5) { const m = round(a.ro / (PI / 2)) * PI / 2; a.vro += (m - a.ro) * 420 * DT; a.vro *= 1 - 16 * DT; } else a.vro *= 1 - 2.6 * DT; }
    const R = q.largo * .62; for (const m of this.muri) { if (C[2] > m[4]) continue; const dx = m[2] - m[0], dy = m[3] - m[1], l2 = dx * dx + dy * dy, u = st(((C[0] - m[0]) * dx + (C[1] - m[1]) * dy) / l2, 0, 1), x = C[0] - m[0] - dx * u, y = C[1] - m[1] - dy * u, d = hypot(x, y); if (d < R && d > 1e-6) this.rimbalza(a, x / d, y / d, R - d, .42); }
    for (const o of this.oggetti) { if (C[2] > o.h) continue; if (o.r) { const x = C[0] - o.x, y = C[1] - o.y, d = hypot(x, y); if (d < o.r + R && d > 1e-6) this.rimbalza(a, x / d, y / d, o.r + R - d, .35); } else { const c = cos(o.a || 0), s = sin(o.a || 0), x = (C[0] - o.x) * c + (C[1] - o.y) * s, y = -(C[0] - o.x) * s + (C[1] - o.y) * c, px = abs(x) - o.w / 2 - R, py = abs(y) - o.d / 2 - R; if (px < 0 && py < 0) { if (px > py) this.rimbalza(a, sign(x) * c, sign(x) * s, -px, .35); else this.rimbalza(a, -sign(y) * s, sign(y) * c, -py, .35); } } }
    const fermo = hypot(V[0], V[1]) < .05 && abs(a.vro) < 1.2 && a.tu > .5; if (fermo || a.tu > 1.8) { a.stato = 'mano'; a.tm = 0; a.da = [...C]; a.daYaw = a.yaw; a.daRo = a.ro; const [k, s] = this.posto(a); a.k = k; a.s = s; }
  }
  rimbalza(a, x, y, p, e) { a.C[0] += x * p; a.C[1] += y * p; const v = a.V[0] * x + a.V[1] * y; if (v < 0) { a.V[0] -= x * v * (1 + e); a.V[1] -= y * v * (1 + e); a.V[0] *= .86; a.V[1] *= .86; a.vy += (this.r() - .5) * v * 14; if (v < -.3) this.note.push({ k: 'botta', i: a.i, v: -v }); } }
  suolo(C) { let z = 0; if (C[2] > .06) for (const f of [this.p.F[1], this.p.F[2]]) for (let i = 0; i < f.n; i += 6) if (f.z[i] > .05 && f.nz[i] > .6 && f.z[i] < C[2] && abs(f.x[i] - C[0]) < .13 && abs(f.y[i] - C[1]) < .13) z = max(z, f.z[i]); return z; }
  // dove la mano la rimette: lì vicino, ma su un tratto piano e fuori da incroci, scambi e giri della morte
  posto(a) { let [k, s] = [a.k, a.s]; { const f = this.p.F[k]; let i = min(f.n - 1, floor(s / f.ds)); if (f.zona[i] === 4) { while (i < f.n - 1 && f.zona[i] === 4) i++; return [k, i * f.ds + .06]; } } // chi cade nel giro della morte riparte subito dopo
     for (let j = 0; j < 400; j++) { const f = this.p.F[k], i = min(f.n - 1, floor(s / f.ds)); if (!f.zona[i] && abs(f.tz[i]) < .1 && abs(f.kn[i]) < .8 && !this.A.some(b => b !== a && b.stato === 'corsia' && b.v < .3 && b.k === k && abs(b.s - s) < .2)) return [k, s]; const n = s - .01; [k, s] = this.p.avanti(k, n); if (n < 0) a.giro--; } return [a.k, a.s]; }
  mano(a) { a.tm += DT; if (a.tm >= 1.7) { a.stato = 'corsia'; a.v = a.fi = a.salto = a.vs = a.lat = a.vl = 0; const f = this.p.F[a.k], i = min(f.n - 1, floor(a.s / f.ds)); a.om = 0; a.fi = -q0(a.q.L * f.kg[i]); a.pz = f.pz[i]; this.dove(a); this.note.push({ k: 'posa', i: a.i }); } }
  // ---------- urti fra le sagome: rettangoli orientati, spinta divisa secondo quanto ognuna può cedere
  sagoma(a) { if (a.stato === 'corsia') { const q = a.q, m = q.muso - q.lungo / 2; return { x: a.P[0] + a.H[0] * m, y: a.P[1] + a.H[1] * m, z: a.P[2], hx: a.H[0], hy: a.H[1], l: q.lungo / 2, w: q.largo / 2 }; } return { x: a.C[0], y: a.C[1], z: a.C[2] - a.q.alto / 2, hx: cos(a.yaw), hy: sin(a.yaw), l: a.q.lungo / 2, w: a.q.largo / 2 }; }
  urto(a, b) {
    if (a.stato === 'mano' || b.stato === 'mano') return; const pa = a.stato === 'corsia' ? a.P : a.C, pb = b.stato === 'corsia' ? b.P : b.C; if (abs(pa[0] - pb[0]) > .2 || abs(pa[1] - pb[1]) > .2 || abs(pa[2] - pb[2]) > .05) return; if ((a.N?.[2] ?? 1) < .4 || (b.N?.[2] ?? 1) < .4) return;
    const A = this.sagoma(a), B = this.sagoma(b), dx = B.x - A.x, dy = B.y - A.y, ca = abs(A.hx * B.hx + A.hy * B.hy), sa = abs(A.hx * B.hy - A.hy * B.hx), S = []; for (const [Q, R, v] of [[A, B, 1], [B, A, -1]]) for (const [x, y, e, f] of [[Q.hx, Q.hy, Q.l, R.l * ca + R.w * sa], [-Q.hy, Q.hx, Q.w, R.l * sa + R.w * ca]]) { const d = dx * x + dy * y, p = e + f - abs(d); if (p <= 0) return; S.push([p, x * (sign(d) || 1), y * (sign(d) || 1)]); }
    S.sort((x, y) => x[0] - y[0]); let [p, nx, ny] = S[0]; const due = a.stato === 'corsia' && b.stato === 'corsia';
    // sulle corsie strette il perno non può cedere di lato: ci si tocca muso contro coda
    if (due && ca > .8) { const d = dx * a.T[0] + dy * a.T[1], lat = abs(-dx * a.T[1] + dy * a.T[0]); if (lat < .05 && abs(d) > .03) { const v = sign(d); nx = a.T[0] * v; ny = a.T[1] * v; p = min(p, .004); } }
    // punto di contatto: a metà fra i centri, dentro le due sagome
    const cx = (A.x + B.x) / 2 + (nx * (A.l * abs(A.hx * nx + A.hy * ny) - B.l * abs(B.hx * nx + B.hy * ny))) / 2, cy = (A.y + B.y) / 2 + (ny * (A.l * abs(A.hx * nx + A.hy * ny) - B.l * abs(B.hx * nx + B.hy * ny))) / 2, M = (c, x, y) => { if (c.stato === 'corsia') { const rx = cx - c.P[0], ry = cy - c.P[1], t = x * c.T[0] + y * c.T[1], g = rx * y - ry * x; return { v: (c.v * c.T[0] - c.w * ry) * x + (c.v * c.T[1] + c.w * rx) * y, k: t * t / c.q.m + g * g / c.q.Ip, t, g }; } const rx = cx - c.C[0], ry = cy - c.C[1], g = rx * y - ry * x; return { v: (c.V[0] - c.vy * ry) * x + (c.V[1] + c.vy * rx) * y, k: 1 / c.q.m + g * g / c.q.I, g }; };
    for (const c of [a, b]) c.w = c.stato === 'corsia' ? c.om + c.kg * c.v : 0; const m1 = M(a, nx, ny), m2 = M(b, nx, ny), rel = m2.v - m1.v, K = m1.k + m2.k; if (K < 1e-6) return; const J = (rel < 0 ? -rel * 1.28 : 0) / K + p * .9 / K, metti = (c, m, j) => { if (c.stato === 'corsia') { c.v = max(0, c.v + j * m.t / c.q.m); c.om += j * m.g / c.q.Ip; } else { c.V[0] += nx * j / c.q.m; c.V[1] += ny * j / c.q.m; c.vy += j * m.g / c.q.I; } }; metti(a, m1, -J); metti(b, m2, J); if (!due) { for (const [c, v] of [[a, -1], [b, 1]]) if (c.stato !== 'corsia') { c.C[0] += nx * p * v; c.C[1] += ny * p * v; } }
    if (rel < -.12 && this.t - (this.ultU || -1) > .08) { this.ultU = this.t; a.urti++; b.urti++; a.tocco = b.tocco = this.t; this.note.push({ k: 'urto', i: a.i, j: b.i, v: -rel, x: cx, y: cy, z: A.z }); }
  }
}
const q0 = x => st(x, -.3, .3);
