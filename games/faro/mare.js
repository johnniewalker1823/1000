// Il mare: la barca, gli scogli e il pescatore gigante. Niente disegno: si prova con node.
const { min, max, abs, sign, sin, floor } = Math;
export const ACQUA = 158, FINE = 3300; // riga dell'acqua; dove comincia la baia del gigante
// scoglio, botte (si rompe), riccio che galleggia, boa (lume), onda (chi salta sulla cresta va più in alto), gabbiano, pesce, goccia
const VIAGGIO = [[330, 's'], [430, 'o', 62], [448, 'o', 68], [540, 'b'], [640, 's'], [760, 'n'], [800, 'o', 50], [900, 'w'], [964, 'S'], [966, 'o', 92], [1100, 'v'], [1190, 's'], [1290, 'p'], [1380, 'b'], [1404, 'b'], [1500, 'L'], [1610, 'n'], [1730, 's'], [1850, 'p'], [1960, 'w'], [2024, 'S'], [2026, 'O', 92], [2160, 'v'], [2170, 'b'], [2260, 'n'], [2370, 's'], [2480, 'p'], [2530, 'p'], [2650, 'n'], [2740, 's'], [2830, 'w'], [2894, 'S'], [2896, 'o', 92], [2990, 'b'], [3010, 'H', 40], [3100, 'L']];
const R = { s: [15, 15], S: [16, 50], n: [7, 11], b: [8, 13], v: [11, 12], p: [9, 14], o: [7, 12], O: [8, 14], H: [8, 12] };
const caso = n => { const v = sin(n * 127.1 + 31.7) * 43758.5453; return v - floor(v); };
export class Mare {
  constructor({ sev = 'cuori', eq = {}, cuori = 3, lume = null, presi, viste = 0 } = {}) { Object.assign(this, { sev, eq, cuori, lume, viste }); this.presi = new Set(presi || []); this.t = 0; this.ev = []; this.stato = 'va'; this.punti = 0; this.metti(); }
  metti() { const x = this.lume ? +this.lume : 60; this.C = VIAGGIO.filter(([X]) => !this.presi.has(X)).map(([X, k, y]) => ({ k, x: X, y: y ? ACQUA - y : ACQUA, id: X, t: caso(X) * 2 })); this.h_ = { x, y: ACQUA, vx: 40, vy: 0, d: 1, terra: true, inv: 1.5, pu: 0, ric: 0, coy: 0, buf: 0 }; this.b = null; this.S = []; this.fatte = 0; this.onde = []; }
  dico(n, x, y, z) { this.ev.push([n, x, y, z]); }
  // l'acqua sale e scende: onde grosse nel viaggio, piccole nella baia
  livello(x) { let y = ACQUA + sin(x * .03 + this.t * 2) * 1.6; for (const c of this.C) if (c.k === 'w') { const d = (x - c.x) / 34; if (abs(d) < 1) y -= 20 * (1 - d * d) ** 2; } return y; }
  passo(dt, c) { while (dt > 1e-6) { const q = min(dt, 1 / 60); this.passo_(q, c); c = { ...c, su: false, pugno: 0 }; dt -= q; } }
  passo_(dt, c) {
    this.t += dt; const h = this.h_; if (this.stato === 'caduto') { h.vy += 300 * dt; h.y += h.vy * dt; h.tm += dt; return; } if (this.stato === 'vinta') { h.vx += (0 - h.vx) * dt * 2; h.x += h.vx * dt; h.y = this.livello(h.x); this.tv += dt; if (this.b) this.b.t += dt; return; } if (this.stato !== 'va') return;
    for (const k of ['inv', 'pu', 'ric', 'urto']) if (h[k] > 0) h[k] -= dt; const v = max(-1, min(1, c.x || 0)), m = h.urto > 0 ? -50 : 84 + v * 50; h.vx += max(-190 * dt, min(190 * dt, m - h.vx)); h.x += h.vx * dt; h.v = v;
    if (c.su) h.buf = .13; else h.buf -= dt; h.coy = h.terra ? .08 : h.coy - dt; const L = this.livello(h.x), L1 = this.livello(h.x + 4);
    if (h.buf > 0 && h.coy > 0) { h.vy = -232 - max(0, ACQUA - 6 - L) * 5.500; h.terra = false; h.sale = true; h.buf = h.coy = 0; this.dico('salto', h.x, h.y); } if (!c.salto) h.sale = false;
    if (h.terra) { h.y = L; h.inc = L1 - L; h.vy = 0; } else { h.plana = this.eq.anello && c.salto && h.vy > 40; h.vy = min(h.plana ? 70 : 260, h.vy + (h.vy < 0 ? h.sale ? 420 : 1050 : 640) * dt); h.y += h.vy * dt; if (h.vy > 0 && h.y >= L) { h.y = L; h.terra = true; this.dico('spruzzo', h.x, L); } }
    if (c.pugno && !(h.ric > 0)) { h.d = c.pugno; h.pu = .24; h.ric = .3; this.dico('pugno', h.x, h.y); if (this.eq.guanto) this.onde.push({ x: h.x + h.d * 24, y: h.y - 26, d: h.d, t: 0 }); }
    for (const o of this.onde) { o.t += dt; o.x += o.d * 260 * dt; if (o.t > .4) o.via = 1; } const tocca = (o, x, y, l, a) => { const [q, z] = R[o.k]; return abs(o.x - x) < q + l && y + a > o.y - z && y - a < o.y; };
    for (const o of this.C) {
      o.t += dt; if (abs(o.x - h.x) > 360) continue; if ('sSwL'.includes(o.k)) { if (o.k === 'L' && abs(o.x - h.x) < 20 && +this.lume !== o.x) { this.lume = o.x; this.dico('lume', o.x, o.y - 26); } if ('wL'.includes(o.k)) continue; }
      if (o.k === 'v') { if (!o.sv) { if (o.x - h.x < 230) { o.sv = 1; o.y = 60; o.t = 0; } else { o.y = -30; continue; } } o.x += (o.t < 1 ? 20 : -96) * dt; o.y = o.t < 1 ? 60 + sin(o.t * 6) * 4 : 60 + sin(min(1, (o.t - 1) / 1.5) * Math.PI) * 78; if (o.t > 1 && o.t - dt <= 1) this.dico('stride', o.x, o.y); }
      if (o.k === 'p') { const q = o.t % 2.4; o.dentro = q < 1.1; const u = q - 1.1; o.y = o.dentro ? ACQUA + 16 : ACQUA + 16 - (330 * u - 270 * u * u); o.su = u < .6; if (o.y > ACQUA + 16) { o.y = ACQUA + 16; o.dentro = true; } }
      if ('nb'.includes(o.k)) o.y = this.livello(o.x) + 3;
      if (o.via || o.dentro) continue; if ('oOH'.includes(o.k)) { if (tocca(o, h.x, h.y - 22, 20, 22)) { o.via = 1; this.presi.add(o.id); this.punti += { o: 10, O: 80, H: 50 }[o.k]; if (o.k === 'H') this.cuori = min(3, this.cuori + 1); this.dico('presa', o.x, o.y - 6, o.k); } continue; }
      if ('bvp'.includes(o.k) && (h.pu > .06 && tocca(o, h.x + h.d * 27, h.y - 20, 13, 18) || this.onde.some(w => !w.via && tocca(o, w.x, w.y, 8, 12) && (w.via = 1)))) { o.via = 1; this.punti += 50; this.dico(o.k === 'b' ? 'scheggia' : 'batte', o.x, o.y - 8, o.k); this.dico('presa', o.x, o.y - 8, 'o'); continue; }
      if (tocca(o, h.x, h.y - 5, 13, 6) || 'vp'.includes(o.k) && tocca(o, h.x, h.y - 22, 6, 12)) { if (o.k === 's' || o.k === 'S') { if (h.vy > 0 && h.y < o.y - R[o.k][1] + 8) { h.vy = -170; continue; } this.ferisci(o.k + o.id); if (this.stato === 'va') { h.urto = .5; h.vx = -90; h.x = min(h.x, o.x - R[o.k][0] - 19); } } else { this.ferisci(o.k + o.id); if (o.k === 'b') o.via = 1; } }
    }
    this.onde = this.onde.filter(o => !o.via); this.C = this.C.filter(o => !o.via && o.x > h.x - 420); if (!this.b && h.x > FINE) this.gigante(); if (this.b) this.caccia(dt, h);
  }
  // ---- il gigante: a mani libere scavalca le secche col palo; se tira il rampone ha le mani occupate e ci finisce sopra
  gigante() { this.b = { x: this.h_.x - 250, v: 100, f: 'rema', t: 0, y: ACQUA, dorme: 2.2 }; this.pros = this.h_.x + 420; this.lume = FINE - 40; this.dico('gigante', this.b.x, ACQUA - 60); }
  semina() { const h = this.h_; while (this.pros < h.x + 620) { const i = this.ns = (this.ns || 0) + 1; this.S.push({ x: this.pros, l: 44, id: i }); const d = 400 + caso(i) * 130, o = this.pros + d * (.42 + caso(i + 9) * .16); this.C.push({ k: 'bsnb'[floor(caso(i + 40) * 4)], x: o, y: ACQUA, id: 'q' + i, t: 0 }); this.pros += d; } this.S = this.S.filter(s => s.x > h.x - 700); }
  caccia(dt, h) {
    const b = this.b; b.t += dt; this.semina(); const d = h.x - b.x, vai = (v, a = 160) => { b.v += max(-a * dt, min(a * dt, v - b.v)); b.x += b.v * dt; }, passa = f => { b.f = f; b.t = 0; }, sotto = this.S.find(s => abs(s.x - b.x) < s.l), pr = this.S.find(s => s.x > b.x && s.x - s.l - b.x < 34 && !s.rotta);
    if (b.dorme > 0) b.dorme -= dt; const veloce = 88 + this.fatte * 9;
    if (b.f === 'rema') { b.y = this.livello(b.x); vai(d > 270 ? max(veloce, h.vx + 30) : d < 150 ? veloce - 12 : veloce); if (pr) { passa('scavalca'); b.da = b.x; b.a = pr.x + pr.l + 26; b.s = pr; this.dico('palo', b.x, ACQUA - 40); } else if (d < 170 && d > 40 && !(b.dorme > 0)) { passa('alza'); this.dico('alza', b.x, ACQUA - 90); } }
    else if (b.f === 'scavalca') { const q = min(1, b.t / .95); b.x = b.da + (b.a - b.da) * q; b.y = ACQUA - sin(q * Math.PI) * 46; if (q >= 1) { passa('rema'); this.viste++; b.dorme = max(b.dorme, .5); this.dico('tonfo', b.x, ACQUA); } }
    else if (b.f === 'alza') { b.y = this.livello(b.x); vai(veloce); if (b.t > .75) { passa('tira'); b.r = { x: b.x + 40, y: ACQUA - 70, a: h.x + h.vx * .6, t: 0 }; this.dico('lancio', b.x, ACQUA - 70); } }
    else if (b.f === 'tira') { b.y = this.livello(b.x); vai(veloce * .9); const r = b.r; r.t += dt; if (r.t < .6) { const q = r.t / .6, x0 = b.x + 40; r.x = x0 + (r.a - x0) * q; r.y = ACQUA - 70 - 30 * sin(q * Math.PI) + 66 * q * q * q; if (q > .9 && abs(r.x - h.x) < 22 && h.y > ACQUA - 14 && this.ferisci('rampone')) h.vx = 20; } else { if (r.t - dt < .6) this.dico('spruzzo', r.x, ACQUA); const q = min(1, (r.t - .6) / 1.25); r.x = r.a + (b.x + 40 - r.a) * q; r.y = ACQUA - 4 - 40 * q * q; if (q >= 1) { passa('rema'); b.dorme = 1.5 - this.fatte * .25; b.r = null; } } }
    else if (b.f === 'incaglia') { b.y = ACQUA - 4; if (b.t > 2.6) { b.s.rotta = 1; passa('rema'); b.dorme = 2.5; b.v = 40; this.dico('riparte', b.x, ACQUA); } }
    if ((b.f === 'tira' || b.f === 'alza') && sotto && !sotto.rotta && b.x > sotto.x - sotto.l * .7) { passa('incaglia'); b.s = sotto; b.r = null; b.v = 0; this.fatte++; this.punti += 300; this.dico('incaglia', b.x, ACQUA - 20); if (this.fatte >= 3) { this.stato = 'vinta'; this.tv = 0; this.punti += 1000; this.dico('vinta', b.x, ACQUA - 40); return; } }
    if (b.f !== 'incaglia' && h.x - b.x < 62 && h.y > b.y - 60 && !(h.inv > 0)) { this.ferisci('preso'); if (this.stato === 'va') { h.vx = 170; b.v = 20; b.dorme = max(b.dorme, 1.200); } }
  }
  ferisci(chi) { this.chi = chi; const h = this.h_; if (h.inv > 0 || this.stato !== 'va') return false; if (this.eq.mantello) { this.eq.mantello = 0; h.inv = 1.8; this.dico('manto', h.x, h.y); return true; } if (this.sev === 'uno' || --this.cuori <= 0) { this.cuori = 0; this.stato = 'caduto'; h.vy = -150; h.tm = 0; this.eq.mantello = this.eq.guanto = this.eq.anello = 0; this.dico('cade', h.x, h.y); return true; } h.inv = 1.8; this.dico('ahi', h.x, h.y); return true; }
  rinasci() { this.stato = 'va'; this.cuori = 3; this.metti(); }
}
// Chi gioca simulato: vede con un ritardo, sbaglia un po'. testa 'furbo' = attira il gigante sulle secche, 'fugge' = scappa e basta, 'caso' = salta a caso
export function persona(testa = 'furbo', rit = .22, seme = 1) {
  let n = seme * 97, storia = [], terra = 0; const r = () => caso(++n);
  return m => {
    const h = m.h_, b = m.b; storia.push({ t: m.t, C: m.C.map(o => [o.k, o.x, o.y, o.dentro]), b: b && [b.x, b.f, b.t, b.r?.a, b.r?.t], S: m.S.filter(s => !s.rotta).map(s => s.x) }); while (storia[1]?.t <= m.t - rit) storia.shift(); const o = storia[0], c = { x: 0, salto: h.vy < 0 && !h.terra, su: false, pugno: 0 };
    if (testa === 'fermo') return c; if (testa === 'caso') { if (r() < .03) c.su = c.salto = true; if (r() < .03) c.pugno = 1; c.x = 1; return c; } terra = h.terra ? terra + 1 : 0;
    for (const [k, x, y, giu] of o.C) { const d = x - h.x; if (k === 'b' && d > 0 && d < 52) c.pugno = 1; if ('sn'.includes(k) && d > 14 && d < 30 + h.vx * (.18 + r() * .1) && terra > 1) c.su = c.salto = true; if (k === 'S') { const w = m.C.find(q => q.k === 'w' && abs(q.x - x) < 90); if (w && abs(h.x - w.x + 2) < 5) c.su = c.salto = true; if (w && d > 0 && d < 160) c.x = .3; } if (k === 'v' && abs(d) < 60 && y > 80) c.pugno = sign(d) || 1; if (k === 'p' && d > 20 && d < 90 && !giu) c.x = -1; }
    if (!o.b) return c; const [bx, f, ft, ra, rt] = o.b, d = h.x - bx; if (f === 'tira' && rt > .04 + r() * .1 && rt < .6 && abs(ra - h.x) < 60 && terra > 1) c.su = c.salto = true;
    if (testa === 'fugge') { c.x = 1; return c; } const s = o.S.filter(q => q > bx + 10)[0], man = s ? s - 34 - bx : 999, lun = man - 20; // quanta strada manca al gigante per la secca
    if (f === 'rema') { const vuoi = lun > 50 && lun < 205 + r() * 40 ? 130 : 210; c.x = max(-1, min(1, (vuoi - d) / 22 + (b ? (m.b.v - 84) / 50 : 0))); } else c.x = d < 125 ? 1 : f === 'tira' && rt < .6 && abs(ra - h.x) < 40 ? (seme % 2 ? 1 : .6) : .3; void ft; return c;
  };
}
