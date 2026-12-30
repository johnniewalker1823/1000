// Il taxi: fisica dell'auto (volante e pedali), urti con le case, e l'aggancio alla strada, cioè su quale via si è davvero anche guidando come si vuole. Senza disegno.
import { giro } from './mappa.js';
const { min, max, abs, hypot, atan, tan, cos, sin, exp, sign } = Math;
export const TAXI = { l: 2.25, h: .92, passo: 2.6, st: .8, dietro: 1.2 }; // mezza lunghezza, mezza larghezza, distanza fra gli assi, sterzata piena, dal centro all'asse posteriore
const PUNTI = [[2.2, -.62], [2.2, .62], [1.75, -.84], [1.75, .84], [0, -.86], [0, .86], [-1.75, -.84], [-1.75, .84], [-2.2, -.66], [-2.2, .66]], RUOTE = [[1.4, -.8], [1.4, .8], [-1.2, -.8], [-1.2, .8]];
export class Guida {
  constructor(C, T, z, s, o = {}) {
    Object.assign(this, { C, T, z, s, v: 0, st: 0, w: 0, slitta: 0, strada: [[z, s, 0]], km: 0, assist: !!o.assist, urto: 0, retro: false, freno: false, gas: 0, ax: 0, ay: 0, scie: [], cand: null }); const p = C.punto(z, min(s, C.len[z >> 1])), d = T.destra(z);
    if (o.libera) [this.x, this.y, this.a] = o.libera; else { this.x = p.x - sin(p.a) * d; this.y = p.y + cos(p.a) * d; this.a = p.a; } this.lat = d; this.th = 0; this.fatto = 0; this.sotto = !!(C.fl[z >> 1] & 1);
  }
  get e() { return this.z >> 1; }
  get kmh() { return abs(this.v) * 3.6; }
  punto(p, q) { const c = cos(this.a), s = sin(this.a); return [this.x + c * p - s * q, this.y + s * p + c * q]; }
  // m: { st da -1 a 1, gas 0-1, freno 0-1, retro }. Torna { botto: forza } se si è toccato un muro
  passo(dt, m) {
    let ev = null; dt = min(dt, .05); const v = this.v, av = abs(v);
    if (this.agile) { ev = this.passoAgile(dt, m); return ev; }
    // volante: più si va forte, meno girano le ruote; l'aiuto corregge solo quando il volante è quasi fermo e non sceglie mai una strada
    let u = max(-1, min(1, m.st || 0)); u = sign(u) * abs(u) ** 1.35; const pieno = min(TAXI.st, atan(TAXI.passo * 6.6 / max(4, v * v))); let mira = u * pieno; if (this.assist && !m.retro && v > 1.2 && abs(u) < .35) mira += this.aiuta() * (1 - abs(u) / .35);
    this.st += max(-3.8 * dt, min(3.8 * dt, mira - this.st));
    // pedali
    let a = 0; if (m.retro) a = v > .3 ? -7 : -2.4 * (1 + v / 3.2); else if (m.freno > 0) a = -sign(v) * 8.2 * m.freno; else if (m.gas > 0) a = v < -.2 ? 6 : 3.5 * (this.brio || 1) * m.gas * max(0, 1 - (v / 27) ** 2) * (v < 9 ? 1.12 : 1); if (!m.gas && !m.retro) a -= sign(v) * (.42 + av * .028); if (this.suolo > 1) a -= sign(v) * min(2.6, av); let nv = v + a * dt; if (!m.gas && !m.retro && (sign(nv) !== sign(v) || abs(nv) < .04)) nv = 0; if (m.retro) nv = max(-3.4, nv); this.ax += ((nv - v) / dt - this.ax) * (1 - exp(-dt * 9)); this.v = nv; this.gas = m.gas || 0; this.freno = m.freno > 0 && v > .1 || m.retro && v > .3; this.retro = !!m.retro && nv < 0;
    // l'auto gira attorno all'asse posteriore; troppo forte in curva scivola verso l'esterno
    const w = nv * tan(this.st) / TAXI.passo, lat = nv * w, lim = 5.6; let w2 = w; this.slitta = max(0, this.slitta - dt * 3); if (abs(lat) > lim) { w2 = w * lim / abs(lat); this.slitta = min(1, this.slitta + (abs(lat) - lim) * dt * 2.4); } if (m.freno > .9 && v > 9) this.slitta = min(1, this.slitta + dt * 2.2); this.ay += (nv * w2 - this.ay) * (1 - exp(-dt * 8)); this.w = w2;
    const rx = this.x - cos(this.a) * TAXI.dietro, ry = this.y - sin(this.a) * TAXI.dietro, am = this.a + w2 * dt / 2; this.a = giro(this.a + w2 * dt); this.x = rx + cos(am) * nv * dt + cos(this.a) * TAXI.dietro; this.y = ry + sin(am) * nv * dt + sin(this.a) * TAXI.dietro; this.km += abs(nv) * dt;
    if (this.slitta > .25 && av > 2) { const k = this.scie, d = k.length && k[k.length - 1]; if (!d || hypot(d[0] - this.x, d[1] - this.y) > .5) { k.push([this.x, this.y, this.a]); if (k.length > 160) k.splice(0, 30); } }
    return this.muri(dt);
  }
  // guida da gioco di corse: il muso gira subito dove va il dito, anche quasi da fermi, così ci si rigira in una via stretta; e si torna indietro svelti
  passoAgile(dt, m) {
    const v = this.v, av = abs(v), u0 = max(-1, min(1, m.st || 0)), u = sign(u0) * abs(u0) ** 1.25; let a = 0; this.st += (u * TAXI.st - this.st) * (1 - exp(-dt * 13));
    if (m.retro) a = v > .3 ? -11 : -6 * max(0, 1 + v / 5.2); else if (m.freno > 0) a = -sign(v) * 10 * m.freno; else if (m.gas > 0) a = v < -.2 ? 11 : 6.2 * m.gas * max(0, 1 - (v / 27) ** 2); else a = -sign(v) * (.5 + av * .05); if (this.suolo > 1 && av > 3) a -= sign(v) * 1.6; let nv = v + a * dt; if (!m.gas && !m.retro && (sign(nv) !== sign(v) || abs(nv) < .05)) nv = 0; this.ax += ((nv - v) / dt - this.ax) * (1 - exp(-dt * 9)); this.v = nv; this.gas = m.gas || 0; this.freno = m.freno > 0 && v > .1 || m.retro && v > .3; this.retro = !!m.retro && nv < 0;
    let w = this.st / TAXI.st * min(2.5, 8.5 / max(1, abs(nv))) * min(1, abs(nv) / 1.5) * (nv < 0 ? -1 : 1); if (!m.retro && nv > 1.2 && abs(u) < .3) { const k = this.aiuta(); w += max(-.5, min(.5, k * nv * .38)) * (1 - abs(u) / .3); }
    this.slitta = max(0, this.slitta - dt * 3); if (abs(u) > .8 && nv > 9 || m.freno > .9 && nv > 10) this.slitta = min(1, this.slitta + dt * 5.5); this.ay += (nv * w - this.ay) * (1 - exp(-dt * 8)); this.w = w;
    const rx = this.x - cos(this.a) * TAXI.dietro * .6, ry = this.y - sin(this.a) * TAXI.dietro * .6, am = this.a + w * dt / 2; this.a = giro(this.a + w * dt); this.x = rx + cos(am) * nv * dt + cos(this.a) * TAXI.dietro * .6; this.y = ry + sin(am) * nv * dt + sin(this.a) * TAXI.dietro * .6; this.km += abs(nv) * dt;
    if (this.slitta > .25 && av > 2) { const k = this.scie, d = k.length && k[k.length - 1]; if (!d || hypot(d[0] - this.x, d[1] - this.y) > .5) { k.push([this.x, this.y, this.a]); if (k.length > 160) k.splice(0, 30); } } return this.muri(dt);
  }
  // case: si viene respinti e si perde la velocità che andava contro il muro
  muri(dt) {
    const T = this.T, K = this.corpo || 1; let ev = null; this.urto = max(0, this.urto - dt); for (let g = 0; g < 3; g++) { let k = null; for (const [p0, q0] of PUNTI) { const p = p0 * K, q = q0 * K, [X, Y] = this.punto(p, q), r = T.muro(X, Y, this.sotto); if (r && (!k || r.x * r.x + r.y * r.y > k.x * k.x + k.y * k.y)) k = { ...r, p, q }; } if (!k) break; const d = hypot(k.x, k.y) || 1e-6; this.respingi(k.x / d, k.y / d, min(d + .02, .6), k.p, k.q); if (!g && !ev) ev = this.colpo_; }
    this.ruote = 0; let fuori = 0; for (const [p, q] of RUOTE) { const [X, Y] = this.punto(p, q); if (T.bordo(X, Y, this.sotto) > .32) fuori++; } this.fuori = fuori; this.suolo = fuori > 1 ? 2 : 0; this.aggancia(dt); return ev;
  }
  // spinta fuori da un ostacolo, lungo (nx, ny), nel punto p, q dell'auto
  respingi(nx, ny, d, p = 0, q = 0, vx = 0, vy = 0) { this.x += nx * d; this.y += ny * d; const c = cos(this.a), s = sin(this.a), vn = (this.v * c - vx) * nx + (this.v * s - vy) * ny, f = c * nx + s * ny; this.colpo_ = null; if (vn < 0) { const vecchia = this.v; this.v = abs(f) > .75 ? 0 : this.v * (1 - f * f * 1.2) * .985; this.a = giro(this.a + (p * (-s * nx + c * ny) - q * f) * min(.05, d) * .22); if (-vn > 1.1 && this.urto <= 0) { this.urto = .9; this.colpo_ = { botto: -vn, era: vecchia }; } } }
  // piccola correzione per restare in corsia: solo lungo la via in cui si è già, mai dentro gli incroci
  aiuta() {
    const { C, T, z, s } = this, e = z >> 1, L = C.len[e]; if (abs(this.th) > (this.presa ? 1.1 : .5) || abs(this.lat) > T.hw(e) + .5 || !C.puo(z)) return 0; const S = z & 1 ? L - s : s; if (T.inIncrocio(e, S, 1)) return 0; const av = 3 + this.v * .55, s2 = min(L, s + av), p = C.punto(z, s2), d = T.destra(z), fx = p.x - sin(p.a) * d, fy = p.y + cos(p.a) * d; if (L - s < 5) return 0; const b = giro(Math.atan2(fy - this.y, fx - this.x) - this.a), D = max(3, hypot(fx - this.x, fy - this.y)); const mx = this.presa || .2; return max(-mx, min(mx, atan(2 * TAXI.passo * sin(b) / D)));
  }
  // ---------- su quale via si è: si resta su quella di prima finché un'altra non va chiaramente meglio, e si preferiscono quelle attaccate
  aggancia(dt) {
    this.ag = (this.ag || 0) - dt; const C = this.C, T = this.T, x = this.x, y = this.y; if (this.ag > 0) { this.misura(this.z >> 1); return; } this.ag = .07; const e0 = this.z >> 1; let m = null, mio = 1e9; const { E } = T.attorno(x, y);
    const vicine = new Set(); for (const n of [C.a[e0], C.b[e0]]) if (hypot(C.X[n] - x, C.Y[n] - y) < 22) for (const o of C.archi(n)) { vicine.add(o >> 1); if (C.len[o >> 1] < 16) for (const q of C.archi(C.al(o))) if (!vicine.has(q >> 1)) vicine.add(-1 - (q >> 1)); }
    for (const e of E) { if (!C.ver[e]) continue; const q = this.proietta(e); if (!q || q.d > 14 && e !== e0) continue; const h = T.hw(e), th = abs(sin(this.a - q.a)); let c = max(0, q.d - max(.4, h - .9)) * .62 + q.d / h * .22 + th * 1.35 + q.oltre * .22; if (C.ver[e] !== 3 && !C.puo(2 * e + (cos(this.a - q.a) < 0 ? 1 : 0))) c += .42; if (e !== e0) c += vicine.has(e) ? .12 : vicine.has(-1 - e) ? .4 : 1.3; if (!!(C.fl[e] & 1) !== this.sotto && !vicine.has(e)) c += 2; if (e === e0) mio = c; else if (!m || c < m.c) m = { c, e, q }; }
    if (m && m.c + .22 < mio) this.passa(m.e); this.misura(this.z >> 1);
    // stessa via, verso opposto: ci si è girati
    if (cos(this.th) < -.34) { const L = C.len[this.z >> 1]; this.z ^= 1; this.s = L - this.s; this.segna(); this.misura(this.z >> 1); }
    const u = this.strada[this.strada.length - 1]; u[3] = max(u[3] || 0, this.km - u[2]);
  }
  proietta(e) { const p = this.C.P[e], x = this.x, y = this.y; let m = null, c = 0; for (let i = 2; i < p.length; i += 2) { const ax = p[i - 2], ay = p[i - 1], dx = p[i] - ax, dy = p[i + 1] - ay, l = hypot(dx, dy) || 1e-6, u = ((x - ax) * dx + (y - ay) * dy) / l, t = min(l, max(0, u)), qx = ax + dx / l * t, qy = ay + dy / l * t, d = hypot(x - qx, y - qy); if (!m || d < m.d) m = { d, s: c + t, a: Math.atan2(dy, dx), lat: (-(x - qx) * dy + (y - qy) * dx) / l, oltre: i === 2 && u < 0 ? -u : i === p.length - 2 && u > l ? u - l : 0 }; c += l; } return m; }
  misura(e) { const q = this.proietta(e), inv = this.z & 1, L = this.C.len[e]; this.s = inv ? L - q.s : q.s; this.lat = inv ? -q.lat : q.lat; this.th = giro(this.a - q.a - (inv ? Math.PI : 0)); this.oltre = q.oltre; this.sotto = !!(this.C.fl[e] & 1) && q.oltre < 2; }
  passa(e) { const q = this.proietta(e); this.z = 2 * e + (cos(this.a - q.a) < 0 ? 1 : 0); this.s = this.z & 1 ? this.C.len[e] - q.s : q.s; this.segna(); }
  // la strada fatta: [arco, metri dall'inizio, km, metri percorsi lì]. Le vie solo sfiorate si tolgono
  segna() { const S = this.strada, u = S[S.length - 1]; if (S.length > 1 && (u[3] || 0) < min(3.5, this.C.len[u[0] >> 1] * .5)) { S.pop(); const p = S[S.length - 1]; if (p[0] === this.z) { this.sfiorata = u[0]; return; } } S.push([this.z, this.s, this.km, 0]); }
  // da dove si è nel verso del capo a
  get luogo() { return { e: this.e, s: this.z & 1 ? this.C.len[this.e] - this.s : this.s }; }
}
// a un bivio si può pestare per qualche metro il ramo accanto: non è averlo preso
const pestata = (C, S, i) => { const o = S[i], n = S[i + 1]; return !!n && i > 0 && (o[3] ?? 99) < 15 && n[0] !== (o[0] ^ 1) && C.al(o[0]) !== C.da(n[0]); };
// lo stesso se ci si allarga nel ramo accanto e si torna subito fuori, come succede nelle svolte a gomito
const rientro = (S, i) => { const o = S[i], n = S[i + 1]; return i > 0 && !!n && !!S[i + 2] && n[0] === (o[0] ^ 1) && S[i + 2][0] !== o[0] && S[i - 1][0] !== n[0] && (o[3] ?? 99) < 15 && (n[3] ?? 99) < 18; };
const sfiorata = (C, S, i) => pestata(C, S, i) || rientro(S, i) || i > 0 && rientro(S, i - 1);
// il primo punto in cui ci si è allontanati dalla strada buona: { i, z, buono, preso }
// due rami che partono dallo stesso punto e corrono quasi attaccati: chi passa dall'uno all'altro senza tornare indietro non ha sbagliato. Lo stesso per i pochi centimetri oltre il bivio, all'arrivo
const affianco = (C, U, i) => { const o = U[i][0], p = U[i + 1]; return p ? p[1] > 8 && p[0] !== (o ^ 1) && C.da(p[0]) === C.da(o) : U[i][3] < 6; };
export function errore(C, strada, meta, D) {
  for (let i = 1; i < strada.length; i++) { const z = strada[i - 1][0], o = strada[i][0]; if (o === (z ^ 1) || C.al(z) !== C.da(o) || pestata(C, strada, i) || rientro(strada, i) || affianco(C, strada, i)) continue; const m = C.migliore(z, D); if (!m || m[0] === o || C.al(o) === C.al(m[0]) && C.len[o >> 1] < C.len[m[0] >> 1] + 40) continue; const suo = D.get(o) ?? 1e9; if (z >> 1 === meta.e) continue; if (suo - (D.get(m[0]) ?? 0) > 90 || suo > m[1] + 90) return { i, z, buono: m[0], preso: o }; } return null;
}
// le strade percorse, senza ripetizioni
export const percorse = (strada, C) => [...new Set(strada.filter((x, i) => !C || !sfiorata(C, strada, i)).map(x => x[0] >> 1))];
// spiegazione a parole di un percorso, come la darebbe una persona
const ORD = ['', 'prima', 'seconda', 'terza', 'quarta', 'quinta', 'sesta', 'settima', 'ottava'];
export function spiega(C, archi, meta, dest) {
  const P = [], nome = z => C.via(z >> 1), lato = c => c > 0 ? 'destra' : 'sinistra'; let k = 0; const via0 = nome(archi.find(z => nome(z)) ?? archi[0]); if (archi.length > 1 && archi[1] === (archi[0] ^ 1)) { P.push('Per prima cosa girati: devi andare dall’altra parte.'); archi = archi.slice(1); } if (via0) P.push(`Parti su ${via0}.`);
  let cont = { destra: 0, sinistra: 0 }, su = nome(archi[0]), tratto = 0;
  for (let i = 0; i < archi.length - 1; i++) {
    const z = archi[i], o = archi[i + 1], c = C.curva(z, o), U = C.uscite(z); tratto += C.len[z >> 1]; const altre = U.filter(u => u !== o), cambia = nome(o) && nome(o) !== su;
    if (abs(c) > .62 && (U.length > 1 || abs(c) > 1)) { const l = lato(c), stessi = U.filter(u => abs(C.curva(z, u)) > .62 && lato(C.curva(z, u)) === l).length; if (U.length > 1) { const n = cont[l] + 1, come = tratto < 25 ? `Subito a ${l}` : n < 9 ? `La ${ORD[n]} a ${l}` : `Vai avanti a lungo, poi a ${l}`; P.push(come + (nome(o) ? `: ${nome(o)}.` : '.')); cont = { destra: 0, sinistra: 0 }; su = nome(o) || su; tratto = 0; continue; } }
    else if (cambia && abs(c) <= .62) { let l = 0, j = i + 1, torna = false; for (; j < archi.length && l < 160; j++) { if (nome(archi[j]) === su) { torna = true; break; } if (j < archi.length - 1 && abs(C.curva(archi[j], archi[j + 1])) > .62) break; l += C.len[archi[j] >> 1]; } if (torna) continue;  P.push(tratto > 60 ? `Sempre dritto: la strada diventa ${nome(o)}.` : `Dritto, su ${nome(o)}.`); su = nome(o); cont = { destra: 0, sinistra: 0 }; tratto = 0; continue; }
    const visti = new Set(); for (const u of altre) { const d = C.curva(z, u); if (abs(d) > .62) visti.add(lato(d)); } for (const l of visti) cont[l]++;
  }
  P.push(`${dest} è su ${C.via(meta.e) || 'questa strada'}${meta.lato ? `, sulla ${meta.lato}` : ''}.`); return P;
}
