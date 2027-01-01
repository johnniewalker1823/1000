// Il mondo a piedi: corsa, salto, pugno, casse, bestie. Niente disegno: si prova con node.
export const T = 16; const { min, max, abs, floor, sign, sin, hypot } = Math; export const GIRO = 3.2, CALMA = 1.3, SBUFFO = .5;
export const PIENI = new Set('etTsSgmpM*#xkjlrz_1234q'), ROMPE = new Set('*#x');
const MIS = { G: [11, 14], N: [11, 17], B: [11, 12], P: [9, 16], V: [10, 11], U: [11, 13], I: [9, 14], bo: [8, 14], c: [14, 18], a: [8, 16], f: [6, 13], Q: [12, 13], h: [14, 14] }, DURI = new Set('IQf'), POSA = { B: -62, G: -26, N: -16, U: -11, c: -22, h: -20 }; // mezza larghezza, altezza
const VIVI = 'GNBPVU';
export class Mondo {
  constructor(st, { sev = 'cuori', eq = {}, presi, lume, cuori = 3 } = {}) {
    Object.assign(this, { st, w: st.w, h: st.h, sev, eq, cuori, presi: new Set(presi || []), G: st.G.map(r => [...r]), t: 0, ev: [], stato: 'va', punti: 0 });
    for (const k of this.presi) if (k[0] === 'r') { const [x, y] = k.slice(1).split(',').map(Number); if (ROMPE.has(this.G[y]?.[x])) this.G[y][x] = '.'; }
    this.lume = lume || null; this.popola(); const L = lume && st.E.find(e => e.id === lume), [x, y] = L ? [L.x, L.y] : [st.inizio[0] * T + 8, st.inizio[1] * T]; this.h_ = { x, y, vx: 0, vy: 0, d: 1, terra: true, coy: 0, buf: 0, pu: 0, inv: 0, male: 0, passo: 0, plana: 0 }; this.sicuro = [x, y];
  }
  get e() { return this.h_; }
  popola() { this.buio = this.st.buio ? -1e9 : null; this.B = []; this.C = []; this.O = []; this.onde = []; this.fi = []; this.cr = {}; for (const k in this.rotte || {}) { const [x, y] = k.split(',').map(Number); this.G[y] = this.G[y].with(x, 'q'); } this.rotte = {}; this.lava = this.st.sale ? 1e9 : null; for (const e of this.st.E) { if (e.k in MIS) this.B.push({ ...e, x0: e.x, y0: e.y, vx: POSA[e.k] || 0, vy: 0, t: (e.x * 7 % 26) / 10, d: -1 }); else if (e.k === 'R') this.O.push({ ...e, t: 2.4 }); else if (!this.presi.has(e.id)) this.C.push({ ...e, t: 0 }); } }
  dico(n, x, y, z) { this.ev.push([n, x, y, z]); }
  cella(x, y) { const a = floor(x / T), b = floor(y / T); return a < 0 || a >= this.w ? 'p' : b < 0 || b >= this.h ? '.' : this.G[b][a]; }
  pieno(x, y) { return PIENI.has(this.cella(x, y)); }
  urta(x, y, l, h) { for (let j = 1; ; j += T - 1) { const q = min(j, h); for (const i of [-l, 0, l - .01]) if (this.pieno(x + i, y - q)) return true; if (q >= h) return false; } }
  // sposta un corpo (piedi in x,y): rende [muro, terra, testa]
  sposta(o, dx, dy, l, h, salta = true) {
    let muro = false, terra = false, testa = false; for (let n = Math.ceil(abs(dx) / 6), i = 0; i < n; i++) { const p = dx / n; if (this.urta(o.x + p, o.y, l, h)) { muro = true; break; } o.x += p; }
    for (let n = Math.ceil(abs(dy) / 6), i = 0; i < n; i++) { const p = dy / n, y1 = o.y + p; if (p > 0 && salta) { const r = floor((y1 - .01) / T), cima = r * T; if (o.y <= cima + .01 && y1 > cima) for (const i of [-l + 2, l - 2]) if (this.cella(o.x + i, cima + 1) === '=') { o.y = cima; return [muro, true, testa]; } } if (this.urta(o.x, y1, l, h)) { if (p > 0) { o.y = floor((y1 - .01) / T) * T; terra = true; } else testa = true; break; } o.y = y1; }
    // appoggiato resta appoggiato: senza questo la gravità lo affonda di un pixel e lo riporta su, e chi cammina trema
    if (!terra && !testa && dy >= 0 && dy < 1.5 && this.suolo(o, l) && this.pieno(o.x, o.y + 1) + this.pieno(o.x - l + 1, o.y + 1) + this.pieno(o.x + l - 1, o.y + 1)) { o.y = floor((o.y + 1) / T) * T; terra = true; }
    return [muro, terra, testa];
  }
  suolo(o, l) { for (const i of [-l + 1, l - 1]) { if (this.pieno(o.x + i, o.y + 1)) return true; if (this.cella(o.x + i, o.y + 1) === '=' && abs(o.y % T) < .02) return true; } return false; }
  passo_(dt, c) {
    this.t += dt; const h = this.h_; if (this.stato === 'caduto') { h.vy += 700 * dt; h.y += h.vy * dt; h.tm += dt; return; } if (this.stato !== 'va') return; for (const k of ['inv', 'male', 'pu', 'ric']) if (h[k] > 0) h[k] -= dt;
    const mo = this.st.monta, v = h.male > 0 ? 0 : max(-1, min(1, c.x || 0)), L = mo ? 9 : 6, H = mo ? 40 : 28; if (h.mo > 0) h.mo -= dt; if (c.su) h.buf = .13; else h.buf -= dt; h.coy = h.terra ? .09 : h.coy - dt;
    if (h.male <= 0) { const m = v * (mo ? 172 : 100), a = v ? sign(v) !== sign(h.vx) && h.vx ? 900 : h.terra ? 520 : 430 : h.terra ? 640 : 220; h.vx += max(-a * dt, min(a * dt, m - h.vx)); if (v && h.pu <= .12) h.d = sign(v); }
    if (h.buf > 0 && h.coy > 0 && h.male <= 0) { h.vy = mo ? -300 : -274; h.buf = 0; h.coy = 0; h.terra = false; h.sale = true; this.dico('salto', h.x, h.y); } if (!c.salto && !(h.mo > 0)) h.sale = false;
    h.plana = this.eq.anello && c.salto && h.vy > 40 && !h.terra ? 1 : 0; h.vy = min(h.plana ? 70 : 270, h.vy + (h.vy < 0 ? h.sale ? 560 : 1250 : 900) * dt);
    this.vapore(dt); const px = h.x, vy0 = h.vy, [mu, te, su] = this.sposta(h, (h.vx + (h.sp || 0)) * dt, h.vy * dt, L, H); if (mu) h.vx = 0; if (su && h.vy < 0) { h.vy = 0; h.sale = false; } if (te) { if (!h.terra && vy0 > 120) this.dico(this.cella(h.x, h.y + 2) === 'z' ? 'canta' : 'atterra', h.x, h.y); h.vy = 0; } h.terra = te || h.vy >= 0 && this.suolo(h, L); if (h.terra && h.vy > 0) h.vy = 0; h.passo += abs(h.x - px);
    if (h.terra) { h.tt = (h.tt || 0) + dt; if (h.tt > .12 && !this.B.some(b => DURI.has(b.k) && abs(b.x - h.x) < 40) && [-14, 14].every(q => this.pieno(h.x + q, h.y + 2) && this.cella(h.x + q, h.y + 2) !== 'q') && !this.getti.some(g => abs(g.x - h.x) < 20 && abs(g.y - h.y) < 4)) this.sicuro = [h.x, h.y]; } else h.tt = 0;
    if ('wW'.includes(this.cella(h.x, h.y - 9)) || h.y > this.h * T + 20) { this.dico('tuffo', h.x, h.y); if (this.sev === 'uno' || --this.cuori <= 0) return this.cade(); [h.x, h.y] = this.sicuro; h.vx = h.vy = h.sp = 0; h.inv = 1.8; h.terra = true; this.dico('ahi', h.x, h.y); }
    if (c.pugno && !(h.ric > 0) && h.male <= 0) { h.d = c.pugno; h.pu = .24; h.ric = .3; h.col = false; this.dico('pugno', h.x, h.y); if (this.eq.guanto) this.onde.push({ x: h.x + h.d * 14, y: h.y - 15, d: h.d, t: 0 }); }
    if (h.pu > .06) { const x = h.x + h.d * (mo ? 26 : 15); if (!h.col) for (const y of [h.y - 20, h.y - 6]) if (this.rompi(x, y) || this.rompi(x - h.d * 5, y)) { h.col = true; break; } this.colpisci(x, h.y - 15, 11, 12, h.d); }
    for (const o of this.onde) { o.t += dt; o.x += o.d * 230 * dt; if (o.t > .4 || this.rompi(o.x, o.y) || this.pieno(o.x, o.y) || this.colpisci(o.x, o.y, 7, 7, o.d)) o.via = 1; } if (this.onde.some(o => o.via)) this.onde = this.onde.filter(o => !o.via);
    this.croste(dt); this.fiamme(dt); this.bestie(dt); this.cose(dt); if (this.lava !== null && this.stato === 'va') { const z = this.st.inizio[1] * T; if (this.lava > 9e8) this.lava = min(h.y + 150, z + 150); this.lava = min(this.lava - (this.t < 1.5 ? 0 : this.st.sale) * dt, h.y + 190); if (h.y - 5 > this.lava) { this.dico('scotta', h.x, h.y); this.cade(); } } if (this.buio !== null && this.stato === 'va') { this.buio = max(this.buio === -1e9 ? h.x - 330 : this.buio + (this.t < 2 ? 40 : 128) * dt, h.x - 330); if (this.buio > h.x - 6) { this.dico('buio', h.x, h.y); this.cade(); } }
  }
  // il vapore: riposa, sbuffa per avvertire, poi soffia. Dal basso solleva, di lato spinge; da solo non fa mai male
  get getti() { return this.gt_ ||= (this.st.getti || []).map(([c, r, d, n, f = 0]) => ({ x: c * T + 8, y: r * T, d, n: n * T, f })); }
  soffio(g, t = this.t) { const q = (t + g.f) % GIRO; return q < CALMA ? 0 : q < CALMA + SBUFFO ? 1 : 2; }
  vapore(dt) {
    const h = this.h_; let lato = 0; for (const g of this.getti) {
      const s = this.soffio(g); if (s !== this.soffio(g, this.t - dt) && s && abs(g.x - h.x) < 260 && abs(g.y - h.y) < 180) this.dico(s === 1 ? 'sbuffo' : 'soffia', g.x, g.y); if (s !== 2) continue;
      if (g.d === 'u') { const cima = g.y - g.n; if (abs(h.x - g.x) < 13 && h.y <= g.y + 2 && h.y > cima - 14) { const v = max(-210, min(60, (cima - h.y) * 6)); h.vy = h.vy > v ? max(v, h.vy - 2600 * dt) : h.vy + min(v - h.vy, 700 * dt); h.terra = false; h.coy = 0; h.sale = true; h.mo = .1; } }
      else { const q = (h.x - g.x) * (g.d === 'd' ? 1 : -1); if (q > 4 && q < g.n && h.y > g.y - 22 && h.y - 26 < g.y) lato = g.d === 'd' ? 1 : -1; }
    }
    if (lato) h.sp = (h.sp || 0) + max(-520 * dt, min(520 * dt, lato * 88 - (h.sp || 0))); else if (h.sp) { const k = (h.terra ? 520 : 50) * dt; h.sp = abs(h.sp) <= k ? 0 : h.sp - sign(h.sp) * k; }
  }
  // le croste reggono mezzo secondo, poi cadono; dopo un po' si riformano
  croste(dt) {
    const h = this.h_; if (h.terra) for (const i of [-5, 0, 5]) { const a = floor((h.x + i) / T), b = floor((h.y + 1) / T); if (this.G[b]?.[a] === 'q') { const k = a + ',' + b; if (this.cr[k] === undefined) { this.cr[k] = 0; this.dico('trema', a * T + 8, b * T); } } }
    for (const k in this.cr) if ((this.cr[k] += dt) > .5) { const [a, b] = k.split(',').map(Number); delete this.cr[k]; this.G[b] = this.G[b].with(a, '.'); this.rotte[k] = 0; this.dico('sgretola', a * T + 8, b * T + 6); }
    for (const k in this.rotte) if ((this.rotte[k] += dt) > 2.6) { const [a, b] = k.split(',').map(Number); if (abs(h.x - a * T - 8) < 16 && h.y > b * T - 2 && h.y - 28 < b * T + T) continue; delete this.rotte[k]; this.G[b] = this.G[b].with(a, 'q'); }
  }
  // fiamme che corrono per terra
  fiamme(dt) { const h = this.h_; for (const f of this.fi) { f.t += dt; f.x += f.d * f.v * dt; if (f.t > f.l || this.pieno(f.x + f.d * 5, f.y - 5) || !this.pieno(f.x, f.y + 3) && this.cella(f.x, f.y + 3) !== '=') f.via = 1; else if (abs(f.x - h.x) < 10 && h.y > f.y - 11 && h.y - 26 < f.y) { f.via = 1; this.ferisci(f.d); } } if (this.fi.some(f => f.via)) this.fi = this.fi.filter(f => !f.via); }
  passo(dt, c) { while (dt > 1e-6) { const q = min(dt, 1 / 60); this.passo_(q, c); c = { ...c, su: false, pugno: 0 }; dt -= q; } }
  rompi(x, y) {
    const a = floor(x / T), b = floor(y / T), c = this.cella(x, y); if (!ROMPE.has(c) || a < 0 || a >= this.w) return false; this.G[b] = this.G[b].with(a, "."); this.presi.add("r" + a + ',' + b); this.punti += 10; this.dico('rompe', a * T + 8, b * T + 8, c); const k = this.st.dentro?.[a + ',' + b] || (c === '*' ? 'o' : '');
    if (k) for (let i = 0; i < (k === 'o' ? 2 : 1); i++) this.C.push({ k, x: a * T + 8, y: b * T + 14, id: 'd' + a + ',' + b + i, t: 0, vx: (i ? 1 : -1) * 26, vy: -130, lib: 1 }); return true;
  }
  duro(b) { return DURI.has(b.k) || b.k === 'P' && !!this.st.fuoco; } // nella lava non saltano pesci ma lapilli
  colpisci(x, y, l, a, d) { for (const b of this.B) { if (b.via || b.app) continue; const [q, z] = MIS[b.k]; if (abs(b.x - x) < q + l && y + a > b.y - z && y - a < b.y) { if (b.k === 'c' && b.f === 2) { this.dico('para', b.x, b.y); continue; } if (this.duro(b)) { if (b.k === 'f' || b.k === 'P') continue; this.dico('para', b.x, b.y); continue; } if (b.k === 'N' && !b.guscio) { b.guscio = 1; b.vx = d * 200; b.rim = 0; b.tg = 0; b.y -= 2; this.dico('guscio', b.x, b.y); return true; } if (b.guscio) { if (b.tg < .2) continue; b.vx = d * 200; b.tg = 0; return true; } this.batti(b); return true; } } return false; }
  batti(b) { b.via = 1; this.punti += 50; this.dico('batte', b.x, b.y - 8, b.k); if (b.k !== 'bo' || this.t * 10 % 3 < 1) this.C.push({ k: 'o', x: b.x, y: b.y - 4, id: 'b' + b.id + this.t, t: 0, vx: 0, vy: -120, lib: 1 }); }
  bestie(dt) {
    const h = this.h_, [L, H] = this.st.monta ? [9, 38] : [6, 26]; for (const o of this.O) { if (abs(o.x - h.x) > 330 || o.x < h.x) continue; o.t += dt; if (o.t > 3.1) { o.t = 0; this.B.push({ k: 'bo', id: 'R' + this.t, x: o.x, y: o.y, vx: -80, vy: 0, t: 0, d: -1 }); } }
    for (const b of this.B) {
      if (b.via || abs(b.x - h.x) > 300 && b.k !== 'bo') continue; const [l, a] = MIS[b.k]; b.t += dt;
      if (b.guscio) { b.tg += dt; b.vy += 700 * dt; const [m, te] = this.sposta(b, b.vx * dt, b.vy * dt, l - 2, a - 3); if (te) b.vy = 0; if (m) { b.vx *= -1; if (++b.rim > 2) { this.batti(b); continue; } this.dico('guscio', b.x, b.y); } for (const o of this.B) if (o !== b && !o.via && !DURI.has(o.k) && abs(o.x - b.x) < l + MIS[o.k][0] && abs(o.y - b.y) < 16) this.batti(o); }
      else if ('GNU'.includes(b.k)) { const p = b.x; b.x += b.vx * dt; const o = sign(b.vx) * (l - 2); if (this.pieno(b.x + o, b.y - 6) || !this.pieno(b.x + o, b.y + 2)) { b.x = p; b.vx *= -1; } b.d = sign(b.vx); }
      else if (b.k === 'bo') { b.vy += 700 * dt; const [m, te] = this.sposta(b, b.vx * dt, b.vy * dt, l - 1, a - 2); if (te) b.vy = 0; if (m || b.y > this.h * T || 'wW'.includes(this.cella(b.x, b.y - 4)) || b.x < 10) { b.via = 1; this.dico('scheggia', b.x, b.y - 6); } }
      else if (b.k === 'P') { const q = b.t % 2.7, u = q - 1.2; b.dentro = q < 1.2; b.y = b.dentro ? b.y0 + 14 : b.y0 + 14 - (340 * u - 330 * u * u); b.su = u < .5; if (b.y > b.y0 + 14) b.y = b.y0 + 14; if (q >= 1.2 && q - dt < 1.2) this.dico('spruzzo', b.x, b.y0); }
      else if (b.k === 'B') { if (!b.sv) { if (b.x - h.x < 210) b.sv = 1; else continue; } if (b.pic) { b.pic += dt; b.x += b.dx * dt; b.y += b.pic < .75 ? 105 * dt : -80 * dt; if (b.pic > 1.9) { b.pic = 0; b.fat = 1; b.y0 = b.y; b.t = 0; } } else { b.x += b.vx * dt; b.y = b.y0 + sin(b.t * 3) * 8; if (!b.fat && abs(b.x - h.x) < 78 && h.y > b.y) { b.pic = .01; b.dx = sign(h.x - b.x) * 70; b.d = sign(b.dx); this.dico('stride', b.x, b.y); } } if (b.x < h.x - 290) b.via = 1; }
      else if (b.k === 'V') { if (!b.sv) { b.y = b.y0 - 2; if (abs(b.x - h.x) < 80 && h.y > b.y) { b.sv = .01; b.d = sign(h.x - b.x) || 1; this.dico('ali', b.x, b.y); } } else { b.sv += dt; b.x += b.d * 62 * dt; b.y = b.y0 + (1 - Math.cos(min(b.sv, 2.4) * 2.62)) * 34; if (b.sv > 2.4) { b.y -= (b.sv - 2.4) * 60; if (b.sv > 4) b.via = 1; } } }
      else if (b.k === 'a') { b.y = b.y0 + 6 + sin(b.t * 1.700) * 42; }
      else if (b.k === 'f') { b.x = b.x0 + Math.cos(b.t * 1.300) * 34; b.y = b.y0 + sin(b.t * 1.300) * 26; }
      else if (b.k === 'c') { const va = v => { const p = b.x; b.x += v * dt; const o = sign(v) * (l - 2); if (this.pieno(b.x + o, b.y - 6) || !this.pieno(b.x + o, b.y + 2)) { b.x = p; return false; } return true; }; b.f = b.f || 0; b.tf = (b.tf || 0) + dt; if (b.f === 0) { if (!va(b.vx)) b.vx *= -1; b.d = sign(b.vx); if (abs(h.y - b.y) < 20 && abs(h.x - b.x) < 130 && b.tf > .8) { b.f = 1; b.tf = 0; b.d = sign(h.x - b.x) || 1; this.dico('sbuffa', b.x, b.y - 10); } } else if (b.f === 1) { if (b.tf > .5) { b.f = 2; b.tf = 0; } } else if (b.f === 2) { if (!va(b.d * 150) || b.tf > 1.400) { b.f = 3; b.tf = 0; } } else if (b.tf > 1.200) { b.f = 0; b.tf = 0; b.vx = b.d * 22; } }
      // la salamandra: cammina, gonfia le guance (e allora scotta), poi sputa una fiamma che corre per terra
      else if (b.k === 'h') { b.f = b.f || 0; b.tf = (b.tf || 0) + dt; if (b.f === 0) { const p = b.x; b.x += b.vx * dt; const o = sign(b.vx) * (l - 2); if (this.pieno(b.x + o, b.y - 6) || !this.pieno(b.x + o, b.y + 2)) { b.x = p; b.vx *= -1; } b.d = sign(b.vx); if (abs(h.y - b.y) < 30 && abs(h.x - b.x) < 104 && b.tf > .7) { b.f = 1; b.tf = 0; b.d = sign(h.x - b.x) || 1; this.dico('gonfia', b.x, b.y - 8); } } else if (b.f === 1) { if (b.tf > .6) { b.f = 2; b.tf = 0; this.fi.push({ x: b.x + b.d * 18, y: b.y, d: b.d, t: 0, v: 118, l: .62 }); this.dico('sputa', b.x + b.d * 16, b.y - 6); } } else if (b.f === 2) { if (b.tf > .25) { b.f = 3; b.tf = 0; } } else if (b.tf > 1.1) { b.f = 0; b.tf = 0; b.vx = b.d * 20; } }
      if (this.stato !== 'va' || b.via || b.dentro) continue;
      if (abs(b.x - h.x) < l + L - 2 && h.y > b.y - a + 2 && h.y - H < b.y - 2) { if (!this.duro(b) && !(b.k === 'h' && (b.f === 1 || b.f === 2)) && h.vy > 0 && h.y < b.y - a + 11) { h.vy = -232; h.sale = true; h.terra = false; this.dico('rimbalzo', h.x, h.y); } else if (b.guscio && b.tg < .5) continue; else this.ferisci(sign(h.x - b.x) || 1); }
    }
    if (this.B.some(b => b.via)) this.B = this.B.filter(b => !b.via);
  }
  ferisci(d) { const h = this.h_; if (h.inv > 0 || this.stato !== 'va') return; if (this.eq.mantello) { this.eq.mantello = 0; h.inv = 1.8; this.dico('manto', h.x, h.y); } else { if (this.sev === 'uno' || --this.cuori <= 0) return this.cade(); h.inv = 1.8; this.dico('ahi', h.x, h.y); } h.male = .3; h.vx = d * 90; h.vy = -150; h.terra = false; h.sale = false; }
  cade() { const h = this.h_; this.cuori = 0; this.stato = 'caduto'; h.vy = -260; h.vx = 0; h.tm = 0; this.eq.mantello = this.eq.guanto = this.eq.anello = 0; this.dico('cade', h.x, h.y); }
  rinasci() { this.popola(); this.stato = 'va'; this.cuori = 3; const L = this.lume && this.st.E.find(e => e.id === this.lume); const h = this.h_; [h.x, h.y] = L ? [L.x, L.y] : [this.st.inizio[0] * T + 8, this.st.inizio[1] * T]; h.vx = h.vy = h.pu = h.male = h.sp = 0; h.inv = 1.5; h.mo = 0; h.terra = true; h.d = 1; this.sicuro = [h.x, h.y]; this.onde = []; }
  cose(dt) {
    const h = this.h_; this.vicino = null; for (const c of this.C) {
      c.t += dt; if (c.lib) { c.vy = min(200, c.vy + 420 * dt); const [m, te] = this.sposta(c, c.vx * dt, c.vy * dt, 3, 8); if (m) c.vx *= -1; if (te) { c.vy = 0; c.vx = 0; } if (c.t > 9 || 'wW'.includes(this.cella(c.x, c.y - 4))) { c.via = 1; continue; } if (c.t < .25) continue; }
      const dx = abs(c.x - h.x), dy = c.y - h.y; if (dx > 24 || abs(dy + 0) > 40) continue;
      if (c.k === 'b') { if (c.sch > 0) c.sch -= dt; if (h.y <= c.y + 1 && h.y > c.y - 18 && (h.terra ? dx < 9 && !(c.sch > 0) : dx < 17 && h.vy > 0)) { h.vy = -412; h.sale = true; h.mo = .75; h.terra = false; c.sch = .25; this.dico('molla', c.x, c.y - 14); } }
      else if ('oOHAJ'.includes(c.k)) { if (dx < 14 && c.y > h.y - 34 && c.y - 14 < h.y) { c.via = 1; if (!c.lib) this.presi.add(c.id); this.punti += { o: 10, O: 80, H: 50, A: 200, J: 200 }[c.k]; if (c.k === 'H') this.cuori = min(3, this.cuori + 1); this.dico('presa', c.x, c.y - 8, c.k === 'A' ? 'A' + (this.st.tavolette?.[c.id] || '') : c.k); } }
      else if (c.k === 'K') { if (dx < 16 && abs(dy) < 20) { c.via = 1; this.presi.add(c.id); this.dico('baule', c.x, c.y - 8, this.st.bauli?.[c.id] || 10); } }
      else if (c.k === 'L') { if (dx < 14 && abs(dy) < 34 && this.lume !== c.id) { this.lume = c.id; this.dico('lume', c.x, c.y - 24); } }
      else if ('ZCyX'.includes(c.k)) { if (dx < 20 && abs(dy) < 20 && h.terra) this.vicino = c; }
      else if ('DF'.includes(c.k) && dx < 9 && abs(dy) < 20 && h.terra) { this.stato = c.k === 'D' ? 'esce' : 'fatta'; this.dico(this.stato, c.x, c.y); }
    } if (this.C.some(c => c.via)) this.C = this.C.filter(c => !c.via);
  }
}
void hypot; void VIVI;
