// Come ragiona chi è guidato dal telefono. Vede solo ciò che starebbe sul suo schermo (Mondo.vede: né chi è nascosto, né nel buio, né dentro l'inchiostro),
// com'era un attimo fa; decide poche volte al secondo, si distrae, sbaglia a occhio le forze. Usa gli stessi comandi di chi gioca: direzione, scatto, abilità, evoluzione.
import { rng, clamp } from '../../js/util.js';
import { ANIMALI, ABILITA } from './dati.js';
const { cos, sin, hypot, PI, min, max, abs, atan2, floor, sqrt, ceil } = Math, TAU = PI * 2;
// per livello (anche in mezzo): ritardo degli occhi, ogni quanto decide, distrazione, errore a occhio, voglia di attaccare, uso giusto di scatto e abilità, quanto teme, quanto sceglie bene il cibo, margine per tornare a respirare, attesa prima di evolvere
const LIV = [{ occhi: .47, ogni: .46, svago: .49, err: .3, caccia: .37, abile: .22, teme: .57, occhio: .42, fiato: .65, attesa: 4.6 }, { occhi: .37, ogni: .36, svago: .37, err: .24, caccia: .5, abile: .33, teme: .8, occhio: .6, fiato: 1, attesa: 2.6 }, { occhi: .2, ogni: .15, svago: .05, err: .08, caccia: 1.1, abile: .95, teme: 1.05, occhio: 1, fiato: 1.3, attesa: .8 }];
const mezzo = l => { const a = clamp(floor(l), 0, 1), k = min(1.5, l - a), o = {}; for (const q in LIV[0]) o[q] = max(.02, LIV[a][q] + (LIV[a + 1][q] - LIV[a][q]) * k); return o; };
export const potenza = p => sqrt(p.hp * p.A.d);
export class Testa {
  constructor(p, c, lv, seme) { this.p = p; this.c = c; this.r = rng(seme); this.livello(lv); this.umore = 'calmo'; this.um = 0; this.azzera(); }
  livello(l) { this.L = mezzo(l); }
  azzera() { this.prossima = .1; this.svago = 0; this.via = null; this.viaT = 0; this.meta = null; this.che = ''; this.cx = 0; this.cy = 0; this.ct = 0; this.sblocca = 0; this.giri = null; this.preda = null; this.stufo = 0; this.no = null; }
  nata() { this.azzera(); this.prossima = .2 + this.r() * .6; }
  cambiata() { this.azzera(); }
  faccia(u, s = 1.4) { this.umore = u; this.um = s; }
  festa() { this.faccia('ride', 1.8); }
  scegli(L) { const c = this.c, v = id => (ANIMALI[id].casa === c.casa ? 1.4 : 0) + this.r(); return L.slice().sort((a, b) => v(b) - v(a))[0]; }
  // ---------- ogni passo: tiene la rotta; ogni tanto ridecide
  pensa(M, dt) {
    const p = this.p, L = this.L; if (this.um > 0) this.um -= dt; this.svago -= dt; this.viaT += dt; this.stufo -= dt;
    if (p.scelte && p.scelteT > L.attesa * (.6 + (p.id % 5) * .2) && !p.tenuto && !p.presa) { const v = id => (M.disagio(ANIMALI[id], p.x, p.y) ? 0 : 1.2) + (ANIMALI[id].casa === this.c.casa ? 1.1 : 0) + this.r() * 1.3; M.evolvi(p, p.scelte.slice().sort((a, b) => v(b) - v(a))[0]); }
    if (p.tenuto && p.barre >= 1 && this.r() < dt * 2.4 * L.abile) M.scatta(p); if ((this.prossima -= dt) <= 0) { this.prossima = L.ogni * (.7 + this.r() * .6); if (this.svago < -1 && this.r() < L.svago * L.ogni * 1.1) this.svago = .6 + this.r() * 1.5; this.decidi(M); }
    this.timone(M, dt);
  }
  // va verso la meta seguendo la strada, scostandosi dalla roccia
  timone(M, dt) {
    const p = this.p, K = M.K; if (this.sblocca > 0) { this.sblocca -= dt; return; } if (this.fermati) { p.dx = p.dy = 0; return; } let q = this.meta; if (!q) { p.dx = p.dy = 0; return; }
    if (this.via) { const V = this.via, R = this.rr; if (V.length && hypot(V[0][0] - p.x, V[0][1] - p.y) < max(16, p.r)) V.shift(); if (M.tic % 9 === p.id % 9) while (V.length > 1 && K.dritto(p.x, p.y, V[1][0], V[1][1], R, this.tetto)) V.shift(); if (V.length) q = V[0]; else this.via = null; }
    let x = q[0] - p.x, y = q[1] - p.y, d = hypot(x, y); if (d < (this.vicino || 3) && !this.via) { p.dx = p.dy = 0; return; } x /= d || 1; y /= d || 1; const a = p.r + 16, D = K.D(p.x + x * a, p.y + y * a); if (D < p.r + 3 && !(p.A.moto === 'cammina' && y > -.3)) { const [gx, gy] = K.G(p.x + x * a, p.y + y * a), k = clamp((p.r + 3 - D) / (p.r + 8), 0, 1) * 1.3; x += gx * k; y += gy * k; const l = hypot(x, y) || 1; x /= l; y /= l; } p.dx = x; p.dy = y;
    if ((this.ct += dt) > .9) { const m = hypot(p.x - this.cx, p.y - this.cy); this.ct = 0; this.cx = p.x; this.cy = p.y; const fermo = m < 9 && !p.stordito && !p.tenuto && !p.presa && !p.st && d > 14; this.impiglia = fermo ? (this.impiglia || 0) + 1 : max(0, (this.impiglia || 0) - .5); if (fermo) { if (this.impiglia >= 3) { this.impiglia = 0; this.lascia = M.t + 7; this.stufo = 6; this.no = this.preda; this.meta = null; } // tre volte ferma nello stesso punto: si cambia idea
      const g = K.G(p.x, p.y), b = atan2(g[1], g[0]) + (this.r() - .5) * 2.6; p.dx = cos(b); p.dy = sin(b); this.sblocca = .45; this.via = null; this.viaT = 9; } }
  }
  vai(M, x, y, che, o = {}) { const p = this.p, K = M.K; this.fermati = false; this.che = che; this.vicino = o.vicino; this.rr = min(p.r * .8 + 1, 21); this.tetto = p.A.vola ? null : -1; const m = this.meta, lontano = !m || hypot(m[0] - x, m[1] - y) > 40; this.meta = [x, y]; if (K.dritto(p.x, p.y, x, y, this.rr, this.tetto)) { this.via = null; return true; } if (this.via?.length && !lontano && this.viaT < 2.5 || this.via?.length && this.viaT < .8) return true; this.viaT = 0; const A = p.A; this.via = K.strada(p.x, p.y, this.rr, A.vola, [x, y], null, (a, b) => 1 + M.disagio(A, a, b) * 1.6 + (A.res === 'aria' && b > 200 ? .15 : 0)); return !!this.via; }
  // ---------- decidere
  decidi(M) {
    const p = this.p, c = this.c, L = this.L, K = M.K, A = p.A, V = this.V = campoDi(p), r = this.r, distratto = this.svago > 0, io = potenza(p); this.fermati = false;
    // chi c'è attorno, con un attimo di ritardo
    const vis = []; for (const o of M.P) { if (!o.vivo || o === p || M.amici(o, p) || !M.vede(p, o)) continue; const s = o.storico, i = max(0, s.length - 6 * ceil(L.occhi * 20)); if (!s.length) continue; const x = s[i] + s[i + 2] * L.occhi * .6, y = s[i + 1] + s[i + 3] * L.occhi * .6, d = hypot(x - p.x, y - p.y); if (distratto && d > V * .45) continue; vis.push({ o, x, y, vx: s[i + 2], vy: s[i + 3], d, hp: s[i + 4], R: potenza(o) / io * (1 + (r() + r() - 1) * L.err) }); }
    for (const f of M.finti) if (f.p !== p && !M.amici(f.p, p) && abs(f.x - p.x) < V && abs(f.y - p.y) < V) vis.push({ o: f.p, x: f.x, y: f.y, vx: 0, vy: 0, d: hypot(f.x - p.x, f.y - p.y), hp: 1, R: potenza(f.p) / io, finto: 1 });
    this.vis = vis; const nec = this.bisogno(M), porto = M.portata(p); let minaccia = null, mu = 0, preda = null, pv = 0; const soloIo = p.hp / p.hpm;
    for (const v of vis) { const o = v.o, avvicina = -((v.x - p.x) * v.vx + (v.y - p.y) * v.vy) / (v.d || 1), corpo = v.d - o.l * .5 - p.l * .4; if (o.prot > 0 && v.R < 1) continue;
      const u = (v.R * (soloIo < .4 ? 1.25 : 1) - (1.12 + (1 - c.paura) * .35 + (M.perle ? .15 : 0))) * 2 * clamp(1.25 - corpo / (V * .85), 0, 1) * (avvicina > 15 ? 1.3 : .8) * L.teme * (o.presa || o.stordito ? .3 : 1) * (o.st?.chiuso ? .5 : 1); if (u > mu) { mu = u; minaccia = v; }
      if (v.R < 1.06 + c.caccia * .08 && !(this.no === o && this.stufo > 0)) { const facile = (o.stordito || o.tenuto ? 1.5 : 1) * (v.hp < .5 ? 1.35 : 1) * (K.zona(v.x, v.y).fondo && A.fo ? .6 : 1) * (v.y < 0 && !A.vola ? .2 : 1) * (o.st?.riflette ? .25 : 1) * (o.st?.para > .6 ? .4 : 1), x = c.caccia * L.caccia * facile * (1.5 - v.R) * (20 + o.xp * .5) / (22 + max(0, corpo)) * (o.g >= p.g - 2 ? 1 : .45) * (M.portata(o) ? 5 : 1); if (x > pv) { pv = x; preda = v; } } }
    if (this.um <= 0) this.umore = mu > .25 || p.soffre ? 'paura' : 'calmo'; if (this.reagisci(M, vis, minaccia, mu)) return;
    if (nec && (nec.forte > mu || !minaccia)) { if (this.salvo(M, nec)) return; }
    if (mu > .16 && !(porto && mu < .7)) return this.scappa(M, minaccia, mu);
    if (M.perle && this.squadra(M, preda, pv, porto)) return;
    if (nec) { if (this.salvo(M, nec)) return; }
    if (preda && pv > .55) { if (this.preda !== preda.o) { this.preda = preda.o; this.predaT = M.t; } else if (M.t - this.predaT > 7 + c.caccia * 3 && preda.o.hp / preda.o.hpm > .75) { this.no = preda.o; this.stufo = 8; } return this.caccia(M, preda); } this.preda = null;
    if (soloIo < .45 && c.nasco > .4 && p.colpito < 12 && this.riparo(M)) return; if (c.nasco > .85 && r() < .1 * c.nasco && this.riparo(M)) return; this.mangia(M);
  }
  // quanto è urgente cambiare posto
  bisogno(M) {
    const p = this.p, A = p.A, L = this.L, m = p.amb; if (A.res === 'aria' && p.y > 4) { const su = p.y / (A.v * .75) * (this.sotto ? 1.5 : 1.15); if (m.o * A.apn < su * .75 + 1 + 2.6 * L.fiato || this.che === 'aria' && m.o < .85) return { k: 'aria', forte: m.o * A.apn < su + 1.5 ? 1 : .3 }; } if (A.res === 'acqua' && p.y < -2 && (A.terra ? m.o < .4 : m.o < .98)) return { k: 'acqua', forte: .6 };
    if (M.t < (this.lascia || 0)) return null; for (const k of ['p', 't', 's']) if (m[k] < .3 + .25 * L.fiato || this.che === 'casa' && m[k] < .96) return { k: 'casa', forte: m[k] < .15 ? .9 : .25 }; return null;
  }
  salvo(M, n) { const p = this.p, A = p.A, K = M.K; if (n.k === 'aria') { if (this.che === 'aria' && this.via?.length && this.viaT < 2) return true; if (K.dritto(p.x, p.y, p.x, 2, min(p.r * .8, 20)) && !A.vola) { this.via = null; this.vicino = 2; this.meta = [p.x + cos(p.a) * 14, A.moto === 'cammina' ? -4 : 1]; this.che = 'aria'; this.fermati = false; return true; } if (A.vola && p.y < 60 && K.dritto(p.x, p.y, p.x, -20, 6)) { this.via = null; this.meta = [p.x + cos(p.a) * 30, -40]; this.che = 'aria'; return true; } }
    else if (this.che === n.k && this.via?.length && this.viaT < 2) return true; const b = n.k === 'aria' ? (x, y) => y < 12 && (A.vola || y > 0) : n.k === 'acqua' ? (x, y) => y > 0 : (x, y) => !M.disagio(A, x, y) && (y > 0 || A.vola), R = min(p.r * .8 + 1, 21), v = K.strada(p.x, p.y, R, A.vola || n.k === 'acqua', null, b, null, 9000); this.sotto = 1; if (!v?.length) return false; this.via = v; this.viaT = 0; this.rr = R; this.tetto = A.vola ? null : -1; const e = v.at(-1); this.meta = n.k === 'aria' ? [e[0], A.vola ? -20 : 1] : e; if (n.k === 'aria') v.push(this.meta); this.vicino = 4; this.che = n.k; this.fermati = false; return true; }
  // la mossa di difesa o quella che funziona adesso
  reagisci(M, vis, min_, mu) {
    const p = this.p, L = this.L, B = ABILITA[p.A.ab]; if (!M.puoUsare(p) || p.barre < 1) return false; const preso = p.colpito < .7 && p.ultimo?.vivo, sa = () => this.r() < L.abile; const vicini = (d) => vis.filter(v => v.d - v.o.l * .45 - p.r < d && !v.finto).length;
    if (B.t === 'difesa' && (preso || min_ && min_.d < 60 + min_.o.l * .5 && mu > .3) && sa()) return M.usa(p); if (B.t === 'zona' && vicini(B.p * .8) && (preso || mu > .2 || this.preda) && sa()) { if (p.A.ab === 'aspira') this.punta(this.preda || p.ultimo); return M.usa(p); }
    if (B.t === 'nascondi' && (mu > .35 || preso && p.hp < p.hpm * .6) && !['aggrappa', 'sabbia'].includes(p.A.ab) && sa()) { if (min_ && p.A.ab === 'inchiostro') { const a = atan2(p.y - min_.y, p.x - min_.x); p.dx = cos(a); p.dy = sin(a); } return M.usa(p); } if (p.A.ab === 'sabbia' && (mu > .3 || p.hp < p.hpm * .5 && !preso) && sa() && M.usa(p)) { this.fermo_(3 + this.r() * 3); return true; } if (p.A.ab === 'aggrappa' && (mu > .25 || p.hp < p.hpm * .6) && sa() && M.usa(p)) { this.fermo_(3 + this.r() * 4); return true; }
    if (p.A.ab === 'bolle' && mu > .4 && sa()) return M.usa(p) && false; return false;
  }
  punta(o) { if (!o) return; const p = this.p, a = atan2(o.y - p.y, o.x - p.x); p.dx = cos(a); p.dy = sin(a); }
  fermo_(s) { this.fermati = true; this.p.dx = this.p.dy = 0; this.prossima = s; this.che = 'fermo'; }
  scappa(M, v, mu) {
    const p = this.p, K = M.K, L = this.L, r = this.r, A = p.A; this.che = 'scappa'; this.preda = null; if (p.nasc && v.d > 60 && !p.sc) { this.fermo_(.5); return; } // nascosto: fermo e zitto
    let b = -1e9, bx = p.x, by = p.y; const passo = 110 + p.r * 2, R = min(p.r * .8, 20); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, c = cos(a), s = sin(a); let l = 0; while (l < passo) { const d = K.D(p.x + c * l, p.y + s * l); if (d < R || !A.vola && p.y + s * l < 2) break; l += max(8, d - R); } l = min(l, passo); const X = p.x + c * l, Y = p.y + s * l; let q = l * .35 - M.disagio(A, X, Y) * 14 - (A.res === 'aria' && p.amb.o < .5 ? max(0, s) * 40 : 0); for (const o of this.vis) if (o.R > 1) { q += min(170, hypot(X - o.x, Y - o.y)) * (o === v ? .9 : .4); const e = ((p.x - o.x) * c + (p.y - o.y) * s) / (o.d || 1); q += e * 24; } q += (cos(p.a) * c + sin(p.a) * s) * 9 + r() * 14 * L.err * 3; if (q > b) { b = q; bx = X; by = Y; } }
    if (L.teme > .6) for (const q of K.piante) { const d = hypot(q.x - p.x, q.y - 26 - p.y); if (d < 190 && p.r < q.w * .42 && d < hypot(q.x - v.x, q.y - v.y) && v.d > 70) { bx = q.x; by = q.y - q.h * .4; break; } } this.vai(M, bx, by, 'scappa'); if (v.d - v.o.l * .5 - p.l * .5 < 46 && mu > .4 && p.barre >= 1 && r() < L.abile * .55) M.scatta(p);
  }
  riparo(M) { const p = this.p, K = M.K; let b = 260, m = null; for (const q of K.piante) { const d = hypot(q.x - p.x, q.y - p.y); if (d < b && p.r < q.w * .42 && !M.disagio(p.A, q.x, q.y)) { b = d; m = q; } } if (!m) return false; if (p.nasc && abs(p.x - m.x) < m.w * .6) { if (p.A.ab === 'aggrappa') M.usa(p); this.fermo_(1.5 + this.r() * 2.5); return true; } this.vai(M, m.x, m.y - m.h * .35, 'riparo'); return true; }
  caccia(M, v) {
    const p = this.p, L = this.L, A = p.A, B = ABILITA[A.ab], o = v.o; if (this.um <= 0) this.umore = 'calmo'; const t = min(.6, v.d / (A.v * 2)); let x = v.x + v.vx * t, y = v.y + v.vy * t; if (!A.vola) y = max(y, 2); this.vai(M, x, y, 'caccia'); const corpo = v.d - o.l * .4 - p.l * .4, a = atan2(v.y - p.y, v.x - p.x), dritto = cos(a - p.a) > .8 && !this.via; if (!dritto) return;
    if (M.puoUsare(p) && this.r() < L.abile) { let si = false; if (B.t === 'colpo') si = corpo < B.p * .8 && corpo > -10; else if (B.t === 'zona') si = corpo < B.p * .6; else if (A.ab === 'bolle') si = corpo > 50 && corpo < 190; else if (A.ab === 'raffica') si = corpo < 22; else if (A.ab === 'fiuto' || A.ab === 'famiglia' || A.ab === 'mimetismo') si = corpo < 120; else if (A.ab === 'inchiostro' || A.ab === 'sabbia') si = false; else if (A.ab === 'esca') si = corpo < 110; else if (B.t === 'difesa') si = corpo < 20; if (si) { this.punta({ x, y }); M.usa(p); return; } }
    if (p.barre >= (L.abile > .6 ? 2 : 1) && corpo > 22 && corpo < 30 + A.v * .8 && this.r() < L.abile * .4) M.scatta(p, this.r() < .4 ? 1 : 0);
  }
  mangia(M) {
    const p = this.p, A = p.A, L = this.L, r = this.r, V = this.V, K = M.K, R = min(p.r * .8 + 1, 21); let b = 0, bx = 0, by = 0; const ok = (x, y) => K.D(x, y) > min(p.r * .55, 11) && M.disagio(A, x, y) === 0 && (A.res !== 'aria' || p.amb.o > .5 || y < 90);
    const S = new Map(); for (const i of M.attorno(p.x, p.y, V)) { const x = M.cx[i], y = M.cy[i]; if (abs(x - p.x) > V || abs(y - p.y) > V || !ok(x, y)) continue; const k = floor(x / 46) * 1000 + floor(y / 46); let s = S.get(k); if (!s) S.set(k, s = { n: 0, x, y, d: 1e9 }); s.n++; const d = hypot(x - p.x, y - p.y); if (d < s.d) { s.d = d; s.x = x; s.y = y; } }
    const vota = (n, x, y, d) => { const w = (n ** (.6 + L.occhio * .5)) * this.c.fame / (d + 26 + p.r) * (cos(atan2(y - p.y, x - p.x) - p.a) > 0 ? 1.15 : 1) * (1 + (r() - .5) * (1 - L.occhio)) * (this.che === 'mangia' && this.meta && hypot(this.meta[0] - x, this.meta[1] - y) < 30 ? 1.35 : 1); if (w > b) { b = w; bx = x; by = y; } }; for (const s of S.values()) vota(s.n, s.x, s.y, s.d);
    for (const c of M.carne) if (c.t > 0 && abs(c.x - p.x) < V && abs(c.y - p.y) < V && ok(c.x, c.y)) vota(c.v * 1.4, c.x, c.y, hypot(c.x - p.x, c.y - p.y)); for (const f of M.F) if (f.t <= 0 && abs(f.x - p.x) < V && abs(f.y - p.y) < V && ok(f.x, f.y)) vota(M.S[f.s].v * (A.v > 95 ? 1.2 : .8), f.x + f.vx * .3, f.y + f.vy * .3, hypot(f.x - p.x, f.y - p.y)); for (const o of M.P) if (o.vivo && o.st?.k === 'esca' && !M.amici(o, p) && o.g >= p.g && hypot(o.x - p.x, o.y - p.y) < 170 && r() > L.abile) { const [x, y] = M.bocca(o); vota(5, x, y, hypot(x - p.x, y - p.y)); }
    if ((A.ab === 'esca' || A.ab === 'aspira') && b && S.size > 5 && p.barre >= 2 && r() < L.abile * .12) M.usa(p); if (b > .012) { this.giri = null; if (this.vai(M, bx, by, 'mangia', { vicino: 2 })) return; }
    // niente in vista: si va a vedere altrove, di preferenza verso casa
    if (!this.giri || hypot(this.giri[0] - p.x, this.giri[1] - p.y) < 50 || M.t > this.giri[2]) { let q = null, qv = -1e9; for (let i = 0; i < 14; i++) { const z = r.pick(K.passi), x = z[0], y = max(A.vola ? -30 : 14, z[1] - 30 - r() * 80); if (K.D(x, y) < R + 3 || M.disagio(A, x, y) || y < 4 && !A.vola) continue; const d = hypot(x - p.x, y - p.y), w = (K.luogo(x, y) === (M.disagio(A, x, y) ? '' : this.c.casa || A.casa) ? 260 : 0) - abs(d - 330) * .5 + r() * 160; if (w > qv) { qv = w; q = [x, y, M.t + 14]; } } this.giri = q || [p.x + (r() - .5) * 200, max(20, p.y - 60), M.t + 3]; } if (!this.vai(M, this.giri[0], this.giri[1], 'giro', { vicino: 20 })) this.giri = null;
  }
  // ---------- le perle: chi attacca, chi difende
  squadra(M, preda, pv, porto) {
    const p = this.p, t = p.t, c = this.c, casa = M.conche.find(q => q.sq === t && !q.avanti), L = this.L; if (porto) { this.vai(M, casa.x, casa.y - 26, 'casa mia'); if (p.barre >= 1 && this.r() < L.abile * .15) M.scatta(p); return true; }
    for (const b of M.perla) { const d = hypot(b.x - p.x, b.y - p.y); if (b.sq === t && !b.casa && d < 420 + L.caccia * 300) { if (b.p && potenza(b.p) > potenza(p) * 1.5) continue; this.vai(M, b.x, b.y, 'riprende'); if (b.p) { const v = this.vis.find(v => v.o === b.p); if (v) this.caccia(M, v); } else if (d < 90 && p.barre >= 1 && this.r() < L.abile * .4) M.scatta(p); return true; } }
    const difende = (floor(p.id / 2) % 5) >= 3 || M.punti[3 - t] && floor(p.id / 2) % 5 === 2, mia = M.conche.find(q => q.sq === t && !q.presa && M.toccabile(q)); if (preda && pv > (difende && mia && hypot(preda.x - mia.x, preda.y - mia.y) < 260 ? .2 : .55)) { this.caccia(M, preda); return true; }
    if (difende) { if (mia && hypot(p.x - mia.x, p.y - mia.y) > 330 && !p.scelte) { this.vai(M, mia.x, mia.y - 50, 'guardia', { vicino: 80 }); return true; } return false; }
    const pronto = p.g >= 4 && p.hp > p.hpm * .55 && M.t > 70 - 25 * L.caccia; if (!pronto) return false; for (const b of M.perla) if (b.sq !== t && !b.p && hypot(b.x - p.x, b.y - p.y) < 900) { this.vai(M, b.x, b.y, 'perla'); return true; } const q = M.conche.find(q => q.sq !== t && !q.aperta && M.toccabile(q)); if (!q) return false; const ciclo = (M.t + p.id * 17) % 100 < 45 + 35 * L.caccia + p.g * 4; if (!ciclo) return false; this.vai(M, q.x, q.y - 16, 'conchiglia', { vicino: 1 }); return true;
  }
}
const campoDi = p => sqrt([0, 42, 54, 70, 92, 122, 162, 215][p.g] * 1000) / 2;
// ---------- giocatori simulati, per le prove: usano solo i comandi di chi gioca
const finto = f => class { constructor(p, seme) { this.p = p; this.r = rng(seme); this.n = 0; } nata() { } festa() { } livello() { } cambiata() { } pensa(M, dt) { this.n++; if (this.p.scelte && this.p.scelteT > 1.5 && !this.no) M.evolvi(this.p, this.p.scelte[0]); f.call(this, M, this.p, dt); } };
const testa = (c, l, o = {}) => class extends Testa { constructor(p, seme) { super(p, { fame: 1, caccia: .8, paura: 1, nasco: .2, casa: null, ...c }, 1, seme); this.L = { ...mezzo(l), ...c.L }; Object.assign(this, o); } livello() { } };
export const PROVE = {
  fermo: finto(() => { }), caso: finto(function (M, p) { if ((this.g = (this.g || 0) - 1) <= 0) { this.g = 30 + this.r() * 90; const a = this.r() * TAU; p.dx = cos(a); p.dy = sin(a); if (this.r() < .3) M.scatta(p); if (this.r() < .3) M.usa(p); } }),
  cibo: class extends testa({ caccia: 0, L: { abile: 0, occhio: .8 } }, 1) { decidi(M) { this.V = campoDi(this.p); this.vis = []; const n = this.bisogno(M); if (n && this.salvo(M, n)) return; this.mangia(M); } },
  tasti: class extends testa({ caccia: 0, L: { abile: 0, occhio: .8 } }, 1) { decidi(M) { this.V = campoDi(this.p); this.vis = []; const n = this.bisogno(M); if (!n || !this.salvo(M, n)) this.mangia(M); if (this.r() < .5) M.usa(this.p); else M.scatta(this.p); } },
  nascosto: class extends testa({ nasco: 1 }, 1) { decidi(M) { this.V = campoDi(this.p); this.vis = []; const n = this.bisogno(M); if (n && this.salvo(M, n)) return; if (!this.riparo(M)) this.mangia(M); } },
  aggressivo: testa({ caccia: 2.2, paura: .1, L: { caccia: 1.4, teme: .15 } }, 1),
  discreto: testa({ caccia: 1, L: { occhi: .32, ogni: .24, svago: .12, err: .15, caccia: .8, abile: .55, teme: .95, occhio: .8, fiato: 1.1, attesa: 2 } }, 1),
  bravo: testa({ fame: 1.2, caccia: .95, paura: 1.35, L: { occhi: .22, ogni: .14, abile: .95, caccia: .85, occhio: 1, attesa: .9, teme: 1.3, svago: .02 } }, 2),
};
