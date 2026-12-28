// Le stanze con un gioco: solo regole, niente disegno. Ogni stanza è uno schermo di 320×300, con y verso il basso.
// Lo stato di un gioco è fatto solo di numeri, elenchi e oggetti semplici, così la partita a metà si salva e si riprende.
// Comandi di un passo: { x: -1…1, y: -1…1, a: azione tenuta, ap: azione appena premuta, bp: salto appena premuto, dx: spostamento del dito (solo dove si trascina) }
const { abs, min, max, hypot, floor, sin, cos, sign, sqrt, PI } = Math;
const lim = (v, a, b) => max(a, min(b, v)), verso = (v, t, d) => v < t ? min(t, v + d) : max(t, v - d);
export const LARGO = 320, ALTO = 300, PIENO = 9999;
// quanto corre una stanza: livello e giro dell'albergo. Non c'è un tetto vero, solo una salita sempre più lenta
export const corsa = (lv, giro) => [.8, 1, 1.2][lv] * (1 + .22 * (giro - 1) ** .9);

class Gioco {
  constructor(lv, giro, seme) { this.lv = lv; this.giro = giro; this.seme = seme >>> 0; this.k = corsa(lv, giro); this.durata = 38; this.tempo = PIENO; this.t = 0; this.punti = 0; this.serie = 0; this.serieMax = 0; this.buone = 0; this.fine = false; this.persa = false; this.ev = []; this.inizio(); }
  r() { let a = this.seme = (this.seme + 0x6D2B79F5) >>> 0, t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  tra(a, b) { return a + (b - a) * this.r(); }
  segna(t, x, y, v) { this.ev.push([t, x, y, v]); }
  prendi(p, x, y) { this.punti += p; this.serie++; this.serieMax = max(this.serieMax, this.serie); this.buone++; this.segna('punti', x, y, p); }
  dona(p, x, y) { this.punti += p; this.buone++; this.segna('punti', x, y, p); } // senza serie
  male(q, x, y, perche) { this.tempo -= q; this.serie = 0; this.segna(perche || 'guaio', x, y, q); } // un errore; solo in due stanze fa anche correre l'orologio (q)
  muori(x, y) { if (this.fine) return; this.fine = this.persa = true; this.segna('morte', x, y); }
  passo(dt, i) { if (this.fine) return; this.t += dt; if (!this.senza) this.tempo -= PIENO / this.durata * dt; this.vivi(dt, i); if (this.tempo <= 0 && !this.fine) { this.tempo = 0; this.fine = true; this.segna('tempo', 160, 150); } }
}

// ---------- 1. Due palloncini: con due si sale, con uno si scende, con nessuno si cade
class Palloncini extends Gioco {
  inizio() { this.h = { x: 112, y: 282, vx: 0, vy: 0, n: 0, dir: 1, stor: 0, ric: 0, terra: true }; this.meta = 0; this.P = []; this.F = []; this.prox = 0; this.arco = { y: 165, t: 2.4, tira: 0 }; this.baci = 0; this.bacio = 0; for (const [x, y] of [[120, 150], [225, 230], [170, 60]]) this.P.push({ x, y, c: floor(this.r() * 3), f: this.r() * 6 }); }
  tenuti() { const h = this.h; return h.n === 2 ? [[h.x - 10, h.y - 70], [h.x + 11, h.y - 73]] : h.n ? [[h.x + 2, h.y - 72]] : []; }
  vivi(dt, i) {
    const h = this.h, k = this.k, q = sqrt(k); this.bacio = max(0, this.bacio - dt); h.stor = max(0, h.stor - dt); h.ric = max(0, h.ric - dt);
    if ((this.prox -= dt) < 0) { this.prox = this.tra(.75, 1.15) / q; this.P.push({ x: this.tra(92, 268), y: 322, c: floor(this.r() * 3), f: this.r() * 6 }); }
    for (const p of this.P) { p.y -= 44 * q * dt; p.f += dt; } this.P = this.P.filter(p => p.y > -50);
    const ix = h.stor || this.bacio ? 0 : i.x || 0; h.vx = verso(h.vx, ix * (h.terra ? 84 : 66), 420 * dt); if (ix) h.dir = sign(ix); h.x = lim(h.x + h.vx * dt, 10, 300);
    if (i.ap && h.n && !h.stor) { const [bx, by] = this.tenuti().pop(); h.n--; h.ric = .45; this.P.push({ x: bx, y: by, c: 0, f: 0 }); this.segna('lascia', bx, by); }
    if (!h.stor && h.n < 2 && !h.ric) for (const p of this.P) if (abs(p.x - h.x) < 12 && p.y + 13 < h.y - 26 && p.y + 48 > h.y - 48) { p.y = -99; h.n++; h.ric = .12; this.segna('presa', h.x, h.y - 60); break; }
    const v = h.n === 2 ? -62 * q : h.n ? 46 * q : 250; h.vy = h.n ? verso(h.vy, v, 260 * dt) : min(v, h.vy + 420 * dt); const y0 = h.y; let ny = h.y + h.vy * dt; h.terra = false;
    if (ny < 60) { ny = 60; h.vy = 0; } const suolo = h.x < 78 && y0 <= 96.01 ? 96 : 282; if (ny >= suolo) { if (h.vy > 175 && !h.n) { h.stor = 1.1; this.male(0, h.x, suolo - 20, 'botta'); } ny = suolo; h.vy = 0; h.terra = true; } h.y = ny;
    const a = this.arco, mira = h.y < 262 ? h.y - 70 : 150 + 60 * sin(this.t * .7); a.y = verso(a.y, lim(mira, 40, 235), 34 * k * dt); a.tira = max(0, a.tira - dt); if ((a.t -= dt) < 0) { a.t = this.tra(1.9, 2.8) / k; a.tira = .3; this.F.push({ x: 292, y: a.y }); this.segna('freccia', 292, a.y); }
    for (const f of this.F) { f.x -= 135 * k * dt; for (const [bx, by] of this.tenuti()) if (hypot((f.x - 12 - bx) / 11, (f.y - by) / 14) < 1) { h.n--; f.x = -99; h.ric = .3; this.serie = 0; this.segna('scoppio', bx, by); break; } for (const p of this.P) if (f.x > 0 && hypot((f.x - 12 - p.x) / 11, (f.y - p.y) / 14) < 1) { p.y = -99; f.x = -99; this.segna('scoppio', p.x, f.y); } } this.F = this.F.filter(f => f.x > -30);
    const [mx, my] = this.meta ? [292, 282] : [22, 96]; if (abs(h.x - mx) < 20 && h.y > my - (this.meta ? 14 : 40) && h.y < my + 12) { this.baci++; this.bacio = .55; this.dona(10, mx, my - 56); this.segna('bacio', (h.x + mx) / 2, my - 48); this.meta ^= 1; }
  }
}

// ---------- 2. Il pollaio: scale, piani, uova; chi tocca una gallina ha finito
export const PIANI = [282, 212, 142, 72], POLLAI = [
  { sc: [[58, 0], [252, 0], [150, 1], [292, 1], [40, 2], [226, 2]], bu: [[], [[186, 212]], [[88, 114]], []] },
  { sc: [[122, 0], [300, 0], [30, 1], [202, 1], [110, 2], [268, 2]], bu: [[], [[242, 268]], [[150, 176]], [[182, 208]]] },
  { sc: [[186, 0], [292, 0], [250, 1], [100, 1], [58, 2], [204, 2]], bu: [[], [[140, 166]], [[136, 162]], [[120, 146]]] }];
class Pollaio extends Gioco {
  inizio() { this.quadro = 0; this.monta(); }
  monta() {
    this.m = (this.quadro + (this.seme >>> 5)) % 3; const M = POLLAI[this.m]; this.h = { x: 18, y: 282, p: 0, vx: 0, vy: 0, dir: 1, aria: false, scala: -1 }; this.U = []; const st = [];
    for (let p = 0; p < 4; p++) for (let x = 36; x < 308; x += 24) if (!(p === 0 && x < 90) && !M.bu[p].some(([a, b]) => x > a - 12 && x < b + 12) && !M.sc.some(s => (s[1] === p || s[1] === p - 1) && abs(s[0] - x) < 13)) st.push([x, p]);
    for (let n = 0; n < 9 && st.length; n++) { const q = st.filter(s => s[1] === n % 4), l = q.length ? q : st, e = l[floor(this.r() * l.length)]; st.splice(st.indexOf(e), 1); this.U.push({ x: e[0], p: e[1] }); }
    this.G = []; const n = min(4, 2 + floor(this.quadro / 1) + (this.k > 1.3 ? 1 : 0)); for (let j = 0; j < n; j++) this.G.push({ x: this.tra(150, 300), p: [1, 2, 3, 0][j], y: PIANI[[1, 2, 3, 0][j]], d: j % 2 ? 1 : -1, s: -1, su: 0, ult: -1, f: 0 });
    for (const q of this.G) for (const [a, b] of M.bu[q.p]) if (q.x > a - 14 && q.x < b + 14) q.x = b + 20; this.attesa = .7;
  }
  suolo(p, x) { return x > 4 && x < 316 && !POLLAI[this.m].bu[p].some(([a, b]) => x > a && x < b); }
  vivi(dt, i) {
    const h = this.h, M = POLLAI[this.m], k = this.k; if (this.attesa > 0) { this.attesa -= dt; return; }
    if (h.scala >= 0) { const [sx, sp] = M.sc[h.scala], a = PIANI[sp], b = PIANI[sp + 1]; h.x = verso(h.x, sx, 90 * dt); h.vx = 0; h.y = lim(h.y + (i.y || 0) * 70 * dt, b, a); const su = h.y - b < 2.5, giu = a - h.y < 2.5; if ((su || giu) && i.x || (h.y === a && i.y > 0) || (h.y === b && i.y < 0)) { h.p = su ? sp + 1 : sp; h.y = PIANI[h.p]; h.scala = -1; } }
    else {
      if (!h.aria) { const s = i.y ? M.sc.findIndex(s => abs(s[0] - h.x) < 11 && s[1] === (i.y < 0 ? h.p : h.p - 1)) : -1; if (s >= 0) { h.scala = s; h.y += i.y * .1; } else if (i.bp) { h.vy = -178; h.aria = true; this.segna('salto', h.x, h.y); } else if (!this.suolo(h.p, h.x)) h.aria = true; }
      if (h.scala < 0) { h.vx = verso(h.vx, (i.x || 0) * 84, (h.aria ? 260 : 700) * dt); if (i.x) h.dir = sign(i.x); h.x = lim(h.x + h.vx * dt, 8, 312);
        if (h.aria) { const y0 = h.y; h.vy = min(260, h.vy + 580 * dt); h.y += h.vy * dt; if (h.vy > 0) for (let p = 0; p < 4; p++) if (y0 <= PIANI[p] + .01 && h.y >= PIANI[p] && this.suolo(p, h.x)) { h.y = PIANI[p]; h.p = p; h.vy = 0; h.aria = false; break; } } }
    }
    for (const u of this.U) if (!u.preso && abs(u.x - h.x) < 12 && h.y - PIANI[u.p] < 6 && h.y - PIANI[u.p] > -20) { u.preso = 1; this.dona(10, u.x, PIANI[u.p] - 16); } this.U = this.U.filter(u => !u.preso);
    for (const q of this.G) {
      const v = (30 + 5 * min(3, this.quadro)) * k; q.f += v * dt; if (q.s >= 0) { const [, sp] = M.sc[q.s], arrivo = PIANI[q.su ? sp + 1 : sp]; q.y = verso(q.y, arrivo, v * .8 * dt); if (q.y === arrivo) { q.p = q.su ? sp + 1 : sp; q.s = -1; q.d = this.r() < .5 ? -1 : 1; } }
      else { q.x += q.d * v * dt; if (!this.suolo(q.p, q.x + q.d * 11)) { q.d *= -1; q.x += q.d * v * dt * 2; } const s = M.sc.findIndex((s, n) => n !== q.ult && abs(s[0] - q.x) < 1.6 && (s[1] === q.p || s[1] === q.p - 1)); if (s >= 0) { q.ult = s; if (this.r() < .4) { q.s = s; q.su = M.sc[s][1] === q.p ? 1 : 0; q.x = M.sc[s][0]; } } if (q.ult >= 0 && abs(M.sc[q.ult][0] - q.x) > 16) q.ult = -1; }
      if (abs(q.x - h.x) < 12 && h.y > q.y - 17 && h.y - 30 < q.y - 1) this.muori(h.x, h.y - 16);
    }
    if (!this.U.length && !this.fine) { this.quadro++; this.monta(); this.segna('nuovo', 160, 150); }
  }
}

// ---------- 3. Attraversare: cinque corsie, un bacio di là, uno di qua
export const CORSIE = [82, 118, 154, 190, 226];
class Strada extends Gioco {
  inizio() { this.h = { x: 270, y: 270, dir: -1, vx: 0, vy: 0 }; this.meta = 0; this.baci = 0; this.bacio = 0; this.mx = [20, 300]; this.C = CORSIE.map((y, n) => ({ y, d: n % 2 ? 1 : -1, v: this.tra(36, 62) + (n === 2 ? 16 : 0), prox: 0, A: [] })); for (const c of this.C) { let x = this.tra(-30, 30); while (x < 340) { const l = this.auto(); c.A.push({ x, l: l[0], c: l[1] }); x += l[0] + this.tra(74, 130); } } }
  auto() { const r = this.r(); return [r < .3 ? 58 : 36, floor(this.r() * 8)]; }
  vivi(dt, i) {
    const h = this.h; this.bacio = max(0, this.bacio - dt); const fre = this.bacio ? 0 : 1, n = hypot(i.x || 0, i.y || 0) || 1; h.vx = verso(h.vx, (i.x || 0) / n * 82 * fre, 900 * dt); h.vy = verso(h.vy, (i.y || 0) / n * 82 * fre, 900 * dt); if (i.x) h.dir = sign(i.x); h.x = lim(h.x + h.vx * dt, 10, 310); h.y = lim(h.y + h.vy * dt, 46, 274);
    const v = this.k * (1 + .06 * min(10, this.baci));
    for (const c of this.C) { for (const a of c.A) a.x += c.d * c.v * v * dt; c.A = c.A.filter(a => c.d > 0 ? a.x < 350 : a.x + a.l > -30); const u = c.A.at(-1), bordo = c.d > 0 ? (u ? u.x : 999) : (u ? 320 - u.x - u.l : 999); if (bordo > (c.salto ||= this.tra(74, 130)) - 40) { const l = this.auto(); c.A.push({ x: c.d > 0 ? -40 - l[0] : 360, l: l[0], c: l[1] }); c.salto = 0; }
      for (const a of c.A) if (abs(h.y - 3 - c.y) < 15 && h.x + 5 > a.x + 2 && h.x - 5 < a.x + a.l - 2) this.muori(h.x, h.y - 10); }
    const my = this.meta ? 270 : 48, mx = this.mx[this.meta]; if (abs(h.x - mx) < 19 && abs(h.y - my) < 10 && !this.fine) { this.baci++; this.bacio = .5; this.dona(10, mx, my - 40 + (this.meta ? 0 : 20)); this.segna('bacio', (h.x + mx) / 2, my - 32); this.meta ^= 1; }
  }
}

// ---------- chi spara: un cursore in basso e pochi colpi per volta
class Tiro extends Gioco {
  arma(x, y) { this.h = { x, y, vx: 0, vy: 0, stor: 0, colpo: 0 }; this.S = []; }
  guida(dt, i, v, x0 = 14, x1 = 306) { const h = this.h; h.stor = max(0, h.stor - dt); h.colpo = max(0, h.colpo - dt); h.vx = verso(h.vx, h.stor ? 0 : (i.x || 0) * v, v * 7 * dt); h.x = lim(h.x + h.vx * dt, x0, x1); }
  spara(i, n, pausa, x, y) { const h = this.h; if (i.a && !h.stor && !h.colpo && this.S.length < n) { h.colpo = pausa; this.S.push({ x, y }); this.segna('sparo', x, y); } }
  sali(dt, v, alto = 6) { for (const s of this.S) { s.y -= v * dt; if (s.y < alto) { s.via = 1; this.serie = 0; this.segna('vuoto', s.x, alto + 4); } } }
  pulisci() { this.S = this.S.filter(s => !s.via); }
}
// ---------- 4. L'invasione: scendono in fila e non sparano
class Invasori extends Tiro {
  inizio() { this.arma(160, 276); this.onda = 0; this.schiera(); }
  schiera() { this.N = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) this.N.push({ c, r }); this.ox = 34; this.oy = 44 + min(4, this.onda) * 12; this.d = 1; this.f = 0; }
  dove(n) { return [this.ox + n.c * 32 + (n.r % 2 ? 0 : 14), this.oy + n.r * 24]; }
  vivi(dt, i) {
    this.guida(dt, i, 155); this.spara(i, 1, .12, this.h.x, 262); const v = (16 + 74 * (1 - this.N.length / 28) ** 1.4) * this.k; this.ox += this.d * v * dt; this.f += v * dt / 9; let a = 999, b = -999, y = 0; for (const n of this.N) { const [x, yy] = this.dove(n); a = min(a, x); b = max(b, x); y = max(y, yy); }
    if (a < 16 && this.d < 0 || b > 304 && this.d > 0) { this.d *= -1; this.oy += 9; } if (y > 250) { this.male(0, 160, 250, 'sbarco'); this.schiera(); }
    for (const s of this.S) { s.y -= 400 * dt; for (const n of this.N) { const [x, yy] = this.dove(n); if (!s.via && abs(s.x - x) < 12 && abs(s.y - yy) < 11) { s.via = n.via = 1; this.prendi(10, x, yy); this.segna('scoppio', x, yy, n.r); } } if (s.y < 6 && !s.via) { s.via = 1; this.serie = 0; this.segna('vuoto', s.x, 10); } } this.pulisci(); this.N = this.N.filter(n => !n.via);
    if (!this.N.length) { this.onda++; this.schiera(); this.segna('nuovo', 160, 150); }
  }
}
// ---------- 5. Dischi sopra le colline: scendono dal cielo e vanno fermati prima che tocchino terra
class Dischi extends Tiro {
  inizio() { this.arma(160, 274); this.N = []; this.prox = .3; }
  vivi(dt, i) {
    const k = this.k; this.guida(dt, i, 165); this.spara(i, 2, .2, this.h.x, 256); if ((this.prox -= dt) < 0 && this.N.length < 6) { const p = this.r() < .3 ? 1 : 0; this.N.push({ p, x0: this.tra(46, 274), x: 0, y: -14, v: p ? this.tra(46, 58) : this.tra(26, 36), a: p ? this.tra(20, 40) : this.tra(8, 26), w: this.tra(1.4, 2.4), f: this.r() * 6 }); this.prox = this.tra(.6, 1.05) / k; }
    for (const n of this.N) { n.f += n.w * sqrt(k) * dt; n.y += n.v * k * dt; n.x = lim(n.x0 + n.a * sin(n.f), 16, 304); if (n.y > 238) { n.via = 1; this.segna('sfugge', n.x, 236); } }
    for (const s of this.S) { s.y -= 360 * dt; for (const n of this.N) if (!s.via && !n.via && hypot((s.x - n.x) / (n.p ? 13 : 19), (s.y - n.y) / (n.p ? 10 : 11)) < 1) { s.via = n.via = 1; this.prendi(10, n.x, n.y); this.segna('scoppio', n.x, n.y, n.p); } if (s.y < 4 && !s.via) { s.via = 1; this.serie = 0; this.segna('vuoto', s.x, 8); } }
    this.pulisci(); this.N = this.N.filter(n => !n.via);
  }
}
// ---------- 8. Asteroidi: due colpi affiancati; chi ne prende uno addosso perde tempo
export const RAGGI = [17, 12], CANNE = 14;
class Polvere extends Tiro {
  inizio() { this.arma(160, 276); this.N = []; this.prox = .2; }
  vivi(dt, i) {
    const k = this.k, h = this.h; this.guida(dt, i, 160, 24, 296); this.spara(i, 1, .2, h.x, 258); if ((this.prox -= dt) < 0 && this.N.length < 8) { const g = this.r() < .3 ? 1 : 0; this.N.push({ g, x: this.r() < .22 ? lim(h.x + this.tra(-50, 50), 24, 296) : this.tra(24, 296), y: -18, vx: this.tra(-22, 22), v: g ? this.tra(74, 96) : this.tra(46, 66), f: this.r() * 6 }); this.prox = this.tra(.55, .95) / k; }
    for (const n of this.N) { const r = RAGGI[n.g]; n.f += dt * 1.7; n.x += n.vx * dt; n.y += n.v * k * dt; if (n.x < r) { n.x = r; n.vx = abs(n.vx); } if (n.x > 320 - r) { n.x = 320 - r; n.vx = -abs(n.vx); } if (abs(n.x - h.x) < r + 16 && n.y > 276 - r && n.y < 300) { n.via = 1; h.stor = .8; this.male(700, n.x, n.y, 'botta'); } else if (n.y > 320) n.via = 1; }
    for (const s of this.S) { s.y -= 340 * dt; for (const n of this.N) if (!s.via && !n.via && [-CANNE, CANNE].some(d => hypot(s.x + d - n.x, s.y - n.y) < RAGGI[n.g] + 3)) { s.via = n.via = 1; this.prendi(10, n.x, n.y); this.segna('scoppio', n.x, n.y); } if (s.y < 4 && !s.via) { s.via = 1; this.serie = 0; this.segna('vuoto', s.x, 8); } }
    this.pulisci(); this.N = this.N.filter(n => !n.via);
  }
}
// ---------- 9. Sopra i colli: il paesaggio scorre, le navi arrivano da sinistra, si vola a destra
class Colli extends Tiro {
  inizio() { this.arma(286, 130); this.N = []; this.prox = .4; this.via = 0; }
  vivi(dt, i) {
    const h = this.h, k = this.k; h.stor = max(0, h.stor - dt); h.colpo = max(0, h.colpo - dt); h.vy = verso(h.vy, h.stor ? 0 : (i.y || 0) * 150, 1050 * dt); h.y = lim(h.y + h.vy * dt, 22, 206); this.via += 60 * k * dt; this.spara(i, 2, .2, h.x - 20, h.y);
    if ((this.prox -= dt) < 0 && this.N.length < 7) { const p = floor(this.r() * 3), y = this.tra(46, 180), n = p === 1 ? 3 : 1; for (let j = 0; j < n; j++) this.N.push({ p, x: -18 - j * 34, y0: y, y, v: [this.tra(62, 78), 70, 104][p], f: -j * .55 }); this.prox = (p === 1 ? 2 : .9) * this.tra(.85, 1.2) / k; }
    for (const n of this.N) { n.x += n.v * k * dt; n.f += dt * (n.p === 1 ? 2.6 : 3.4) * sqrt(k); n.y = lim(n.y0 + (n.p === 1 ? 26 * sin(n.f) : n.p === 2 ? 0 : 7 * sin(n.f)), 18, 206); if (abs(n.x - h.x) < 30 && abs(n.y - h.y) < 13) { n.via = 1; h.stor = .8; this.male(0, h.x, h.y, 'botta'); this.segna('scoppio', n.x, n.y); } else if (n.x > 338) { n.via = 1; this.segna('sfugge', 312, n.y); } }
    for (const s of this.S) { s.x -= 420 * dt; for (const n of this.N) if (!s.via && !n.via && abs(s.x - n.x) < 16 && abs(s.y - n.y) < 11) { s.via = n.via = 1; this.prendi(10, n.x, n.y); this.segna('scoppio', n.x, n.y); } if (s.x < 2 && !s.via) { s.via = 1; this.serie = 0; this.segna('vuoto', 8, s.y); } }
    this.pulisci(); this.N = this.N.filter(n => !n.via);
  }
}
// ---------- 13. Wafer: girano, colpiti rimbalzano in su, al quarto colpo o fuori in cima vanno in briciole
class Wafer extends Tiro {
  inizio() { this.arma(160, 276); this.N = []; this.prox = 0; }
  vivi(dt, i) {
    const k = this.k; this.guida(dt, i, 170); this.spara(i, 1, .14, this.h.x, 258); const q = this.t < 9 ? 2 : this.t < 22 ? 3 : 4; if (this.N.length < q && (this.prox -= dt) < 0) { this.N.push({ x: this.tra(44, 276), y: 14, vx: this.tra(-30, 30), vy: 0, a: 0, w: this.tra(3, 6), c: 0 }); this.prox = 1 / k; }
    for (const n of this.N) { n.vy = min(90 * k, n.vy + 62 * k * dt); n.x += n.vx * dt; n.y += n.vy * dt; n.a += n.w * dt; if (n.x < 18) { n.x = 18; n.vx = abs(n.vx); } if (n.x > 302) { n.x = 302; n.vx = -abs(n.vx); } if (abs(n.x - this.h.x) < 32 && n.y > 258 && n.y < 296) { n.via = 1; this.h.stor = .8; this.male(700, n.x, n.y, 'botta'); } else if (n.y > 312) n.via = 1; }
    for (const s of this.S) { s.y -= 380 * dt; for (const n of this.N) if (!s.via && !n.via && abs(s.x - n.x) < 19 && abs(s.y - n.y) < 13) { s.via = 1; n.c++; n.vy = -92 * sqrt(k); n.vx = lim(n.vx + (n.x - s.x) * 5, -95, 95); n.w = -n.w * 1.15; if (n.c > 3) { n.via = 1; this.prendi(10, n.x, n.y); this.segna('briciole2', n.x, n.y); } else { this.prendi(10, n.x, n.y); this.segna('crac', n.x, n.y, n.c); } } if (s.y < 4 && !s.via) { s.via = 1; this.serie = 0; this.segna('vuoto', s.x, 8); } }
    for (const n of this.N) if (!n.via && n.y < -10) { n.via = 1; this.segna('briciole2', n.x, 6); } this.pulisci(); this.N = this.N.filter(n => !n.via);
  }
}
// ---------- 11. Forchettate: un nastro porta gli arrosti verso il cestino, e un telefono si mette in mezzo
class Forchette extends Tiro {
  inizio() { this.arma(150, 276); this.N = [{ x: 90, y: 50, vy: 0 }, { x: -10, y: 50, vy: 0 }]; this.prox = 0; this.tel = { x: 90, y: 150, vx: 72, vy: 58, squilla: 0 }; }
  vivi(dt, i) {
    const k = this.k, T = this.tel; this.guida(dt, i, 160, 14, 254); this.spara(i, 1, .15, this.h.x, 246); T.squilla = max(0, T.squilla - dt); T.x += T.vx * k * dt; T.y += T.vy * k * dt; if (T.x < 20 || T.x > 300) { T.vx = abs(T.vx) * (T.x < 20 ? 1 : -1); T.x = lim(T.x, 20, 300); } if (T.y < 104 || T.y > 226) { T.vy = abs(T.vy) * (T.y < 104 ? 1 : -1); T.y = lim(T.y, 104, 226); }
    for (const n of this.N) { if (n.x < 270) n.x += 74 * k * dt; else { n.x = min(292, n.x + 44 * dt); n.vy += 460 * dt; n.y += n.vy * dt; if (n.y > 258) { n.via = 1; this.serie = 0; this.segna('cestino', n.x, n.y); } } } const m = min(...this.N.map(n => n.x), 340) + 22; if (m > (this.prox ||= this.tra(62, 120))) { this.N.push({ x: -22, y: 50, vy: 0 }); this.prox = 0; }
    for (const s of this.S) { s.y -= 300 * dt; if (hypot((s.x - T.x) / 19, (s.y - T.y) / 15) < 1) { s.via = 1; T.squilla = .7; this.male(0, T.x, T.y, 'squillo'); } for (const n of this.N) if (!s.via && !n.via && abs(s.x - n.x) < 15 && abs(s.y - n.y) < 12) { s.via = n.via = 1; this.prendi(10, n.x, n.y); this.segna('infilza', n.x, n.y); } if (s.y < 6 && !s.via) { s.via = 1; this.serie = 0; this.h.colpo = .9; this.segna('vuoto', s.x, 10); } } this.pulisci(); this.N = this.N.filter(n => !n.via);
  }
}

// ---------- 10. Tre ossi al volo: si tengono in aria con la paletta
class Ossi extends Gioco {
  inizio() { this.h = { x: 160, w: 46 }; this.O = [0, 5, 11].map((t, n) => ({ x: [60, 250, 90][n], y: -20, vx: [22, -18, 20][n], vy: 0, a: n, w: 4, da: t + .3 })); }
  vivi(dt, i) {
    const h = this.h, k = this.k, x0 = h.x; h.x = lim(h.x + (i.dx || 0), 26, 294); h.v = (h.x - x0) / max(dt, 1e-6); const g = 175 * k * k;
    for (const o of this.O) { if (o.da > 0) { o.da -= dt; continue; } const y0 = o.y; o.vy += g * dt; o.x += o.vx * k * dt; o.y += o.vy * dt; o.a += o.w * dt; if (o.x < 14) { o.x = 14; o.vx = abs(o.vx); } if (o.x > 306) { o.x = 306; o.vx = -abs(o.vx); }
      if (o.vy > 0 && y0 < 262 && o.y >= 262 && abs(o.x - h.x) < h.w / 2 + 9) { o.y = 262; const q = (o.x - h.x) / (h.w / 2 + 9); o.vy = -this.tra(258, 288) * k; o.vx = lim(o.vx * .55 + q * 72, -92, 92); if (abs(o.vx) < 14) o.vx = 14 * (sign(q) || 1); o.w = -o.w + q * 3; this.prendi(10, o.x, 246); this.segna('toc', o.x, 262); }
      else if (o.y > 312) { this.male(0, o.x, 280, 'caduto'); o.da = .8; o.x = this.tra(60, 260); o.y = -20; o.vy = 0; o.vx = this.tra(-45, 45); } }
  }
}
// ---------- 14. Il muro sta di lato. Non basta mettersi davanti alla palla: bisogna colpirla nel momento giusto
class Mattoni extends Gioco {
  inizio() { this.h = { x: 304, y: 150, vy: 0, colpo: 0, rit: 0 }; this.muro = 0; this.alza(); this.servi(); }
  alza() { this.B = []; for (let r = 0; r < 18; r++) for (let c = 0; c < 12; c++) this.B.push({ c, r }); }
  dove(b) { return [b.c * 16, 6 + b.r * 16, 16, 16]; }
  servi() { this.p = { x: 214, y: this.tra(70, 230), vx: 0, vy: 0, f: .7, v: 185 * this.k }; }
  vivi(dt, i) {
    const h = this.h, p = this.p; h.vy = verso(h.vy, (i.y || 0) * 215, 1900 * dt); h.y = lim(h.y + h.vy * dt, 14, 286); h.colpo = max(0, h.colpo - dt); h.rit = max(0, h.rit - dt); if (i.ap && !h.rit) { h.colpo = .2; h.rit = .36; this.segna('sventola', h.x, h.y); }
    if (p.f > 0) { if ((p.f -= dt) <= 0) { const a = this.tra(-.4, .4); p.vx = cos(a) * p.v; p.vy = sin(a) * p.v; } return; }
    for (let n = 0; n < 2; n++) { const d = dt / 2; p.x += p.vx * d; if (p.x < 7) { p.x = 7; p.vx = abs(p.vx); this.segna('sponda', p.x, p.y); } this.urta(0); p.y += p.vy * d; if (p.y < 8 || p.y > 292) { p.y = lim(p.y, 8, 292); p.vy = -p.vy; this.segna('sponda', p.x, p.y); } this.urta(1);
      if (p.vx > 0 && h.colpo && p.x > 288 && p.x < 304 && abs(p.y - h.y) < 24) { const a = lim((p.y - h.y) / 24, -1, 1) * .85 + this.tra(-.12, .12); p.v = min(380, p.v + 4); p.vx = -cos(a) * p.v; p.vy = sin(a) * p.v; h.colpo = 0; this.segna('toc', p.x, p.y); } }
    if (p.x > 330) { this.male(0, 310, p.y, 'caduto'); this.servi(); } if (!this.B.length) { this.muro++; this.alza(); this.servi(); this.segna('nuovo', 160, 150); }
  }
  urta(vert) { const p = this.p; if (p.x > 200) return; for (const b of this.B) { const [x, y, w, a] = this.dove(b); if (p.x > x - 6 && p.x < x + w + 6 && p.y > y - 6 && p.y < y + a + 6) { b.via = 1; if (vert) { p.y = p.vy > 0 ? y - 6 : y + a + 6; p.vy = -p.vy; } else { p.x = p.vx > 0 ? x - 6 : x + w + 6; p.vx = -p.vx; } const n = hypot(p.vx, p.vy); if (abs(p.vx) < n * .4) p.vx = (sign(p.vx) || 1) * n * .4; this.dona(10, x + 8, y); this.segna('mattone', x + 8, y + 8, b.c); break; } } this.B = this.B.filter(b => !b.via); }
}
// ---------- 12. Il muretto del giardino: cresce sempre, e non deve toccare niente
export const COL = 20, RIG = 18, CASA = 16;
class Muretto extends Gioco {
  get senza() { return true; } // qui l'orologio resta fermo: si finisce solo sbattendo
  inizio() { this.M = [[11, 5], [11, 6]]; this.d = [0, 1]; this.coda = []; this.passoT = 0; this.V = []; while (this.V.length < 8) { const c = [floor(this.r() * COL), floor(this.r() * RIG)]; if (abs(c[0] - 11) < 2 && c[1] > 3 || this.V.some(v => abs(v[0] - c[0]) < 3 && abs(v[1] - c[1]) < 3)) continue; this.V.push(c); } this.griglia(); }
  griglia() { this.O = Array(COL * RIG).fill(0); for (const [x, y] of this.M) this.O[y * COL + x] = 1; for (const [x, y] of this.V) this.O[y * COL + x] = 2; }
  pieno(x, y) { return x < 0 || y < 0 || x >= COL || y >= RIG || this.O[y * COL + x] > 0; }
  get ogni() { return .2 / this.k ** .8 * max(.55, 1 - this.M.length / 500); }
  vivi(dt, i) {
    const u = i.x || i.y ? (abs(i.x || 0) >= abs(i.y || 0) ? [sign(i.x), 0] : [0, sign(i.y)]) : null; if (u) { const z = this.coda.at(-1) || this.d; if (u[0] !== z[0] && u[0] !== -z[0]) { if (this.coda.length < 2) this.coda.push(u); } }
    if ((this.passoT += dt) < this.ogni) return; this.passoT -= this.ogni; if (this.coda.length) this.d = this.coda.shift(); const [x, y] = this.M.at(-1), n = [x + this.d[0], y + this.d[1]], P = c => [c[0] * CASA + 8, c[1] * CASA + 14]; if (this.pieno(...n)) return this.muori(...P(n[0] < 0 || n[1] < 0 || n[0] >= COL || n[1] >= RIG ? [x, y] : n));
    this.M.push(n); this.O[n[1] * COL + n[0]] = 1; this.punti += 4; this.buone++; this.segna('posa', ...P(n));
  }
}

// ---------- grotte: la roccia è fatta di macchie allungate col bordo frastagliato, le stesse che si disegnano. S: [x0, y0, x1, y1, raggio]
const orlo = (x, y) => 2 * sin(x * .21 + y * .13) + 2 * sin(x * .13 - y * .31) + 3 * sin(x * .6 + y * .23);
export const libero = (S, x, y) => { if (x <= 0 || x >= 320 || y <= 0 || y >= 300) return false; for (const [a, b, c, d, r] of S) { const vx = c - a, vy = d - b, q = lim(((x - a) * vx + (y - b) * vy) / (vx * vx + vy * vy || 1), 0, 1), e = hypot(x - a - vx * q, y - b - vy * q); if (e < r + 7 && e < r + orlo(x, y)) return false; } return true; };
const GIRO8 = Array.from({ length: 12 }, (_, n) => [cos(n * PI / 6), sin(n * PI / 6)]);
export const sfiora = (S, x, y, a, b) => GIRO8.some(([c, s]) => !libero(S, x + c * a, y + s * b));
const specchio = (S, si) => si ? S.map(([a, b, c, d, r]) => [320 - a, b, 320 - c, d, r]) : S;
// ---------- 6. Il soccorso: cinque persone fra le rocce, e guai a toccarle con lo zaino a razzo
export const CORPO = [7, 12], MEZZO = [14, 8];
class Soccorso extends Gioco {
  inizio() { this.grotta = 0; this.salvi = 0; this.scava(); }
  scava() {
    const g = 1 + .07 * min(4, this.grotta) + (this.k - 1) * .12, j = () => this.tra(-7, 7), si = this.grotta % 2 === 1, a = j(), b = j(), c = j(), X = x => si ? 320 - x : x;
    this.S = specchio([[84 + a, 120 + b, 84 + a, 150 + b, 20], [192, 108 + c, 318, 108 + c, 14], [236 + a, 120, 236 + a, 142 + b, 8], [320, 0, 320, 150, 10], [62, 0, 140, 0, 9], [146, 4, 150, 26, 6], [0, 0, 12, 14, 12], [0, 196 + b, 0, 236, 11], [92, 302, 168, 302, 15], [142 + a, 284, 160, 290, 11], [276, 300, 318, 300, 14], [320, 224, 320, 300, 9]].map(([x, y, u, v, r]) => [x, y, u, v, r * g]), si);
    this.Q = [[84 + a, 50], [206, 50], [272, 50], [36, 236], [288, 236]].map(([x, y], n) => { x = X(x); while (y < 296 && libero(this.S, x, y + 2)) y++; return { x, y, n, st: 0 }; }); this.h = { x: X(218), y: 287, vx: 0, vy: 0, dir: si ? -1 : 1, gas: 0, posa: true };
  }
  vivi(dt, i) {
    const h = this.h, k = sqrt(this.k); h.gas = i.y < 0 ? 1 : 0; h.vx += ((i.x || 0) * 175 * k - h.vx * 1.9) * dt; h.vy += (98 * k - h.gas * 215 * k + max(0, i.y || 0) * 60 - h.vy * 1.3) * dt; if (i.x) h.dir = sign(i.x); h.x = lim(h.x + h.vx * dt, 9, 311); h.y = max(15, h.y + h.vy * dt); if (h.y === 15) h.vy = max(0, h.vy); h.posa = false; if (h.y >= 287) { h.y = 287; h.vy = min(0, h.vy); h.posa = true; h.vx -= h.vx * min(1, 5 * dt); }
    if (sfiora(this.S, h.x, h.y, ...CORPO)) return this.muori(h.x, h.y); for (const q of this.Q) if (!q.st && abs(q.x - h.x) < 17 && abs(q.y - 15 - h.y) < 24) { q.st = 2; this.salvi++; this.dona(10, q.x, q.y - 30); this.segna('presa', q.x, q.y - 14); }
    if (this.Q.every(q => q.st)) { this.grotta++; this.scava(); this.segna('nuovo', 160, 150); }
  }
}
// ---------- 7. Il cuscino d'aria: ci si posa su tutte le piattaforme; chi tocca la roccia torna alla partenza
class Cuscino extends Gioco {
  inizio() { this.tunnel = 0; this.scava(); }
  scava() {
    const g = 1 + .035 * min(5, this.tunnel) + max(0, this.k - 1) * .06, j = () => this.tra(-7, 7), si = this.tunnel % 2 === 1, X = x => si ? 320 - x : x, a = j(), b = j(), c = j();
    this.S = specchio([[78, 0, 78, 104 + a, 11], [84, 118 + a, 134, 118 + a, 11], [102, 126 + a, 106, 136 + a, 8], [66, 0, 104, 0, 9], [178, 2, 196, 2, 9], [320, 0, 320, 296, 11], [256, 126 + b, 320, 126 + b, 11], [232, 122 + b, 234, 112 + b, 9], [168, 214 + c, 228, 214 + c, 10], [154, 212 + c, 153, 200 + c, 7], [0, 156, 0, 170, 5], [92, 300, 94, 256, 13], [112, 300, 110, 276, 10], [184, 300, 206, 300, 9], [282, 300, 320, 294, 14]].map(([x, y, u, v, r]) => [x, y, u, v, r * g]), si);
    this.B = [[114, 94 + a, 13], [274, 102 + b, 2], [186, 188 + c, 13], [24, 286, 14]].map(([x, y, col], n) => ({ x: X(x), y, w: 20, col, n, preso: 0 })); this.via = [X(30), 40]; this.h = { x: this.via[0], y: this.via[1], vx: 0, vy: 0, dir: si ? -1 : 1, stor: .2, ix: 0, iy: 0, posa: -1, att: true };
  }
  vivi(dt, i) {
    const h = this.h, k = sqrt(this.k); if (h.stor > 0) { h.stor -= dt; return; } h.ix = i.x || 0; h.iy = i.y || 0; if (h.att) { if (!h.ix && !h.iy) return; h.att = false; } if (i.x) h.dir = sign(i.x);
    if (h.posa >= 0) { if (h.iy >= 0) return; h.posa = -1; h.vy = -34; } h.vx += (h.ix * 165 * k - h.vx * 1.25) * dt; h.vy += ((h.iy * 165 + 66) * k - h.vy * 1.25) * dt; const y0 = h.y + MEZZO[1]; h.x = lim(h.x + h.vx * dt, MEZZO[0] + 1, 319 - MEZZO[0]); h.y = max(MEZZO[1] + 1, h.y + h.vy * dt);
    for (const b of this.B) if (h.vy > 0 && abs(b.x - h.x) < b.w + 5 && y0 <= b.y + 1.5 && h.y + MEZZO[1] >= b.y) { h.y = b.y - MEZZO[1]; h.vx = h.vy = 0; h.posa = b.n; this.segna('toc', h.x, b.y); if (!b.preso) { b.preso = 1; this.dona(10, b.x, b.y - 24); if (this.B.every(b => b.preso)) { this.tunnel++; this.scava(); this.segna('nuovo', 160, 150); } } return; }
    if (sfiora(this.S, h.x, h.y, ...MEZZO)) { this.male(0, h.x, h.y, 'botta'); h.x = this.via[0]; h.y = this.via[1]; h.vx = h.vy = 0; h.stor = .55; h.att = true; }
  }
}
// ---------- 15. Il bancone: un bicchiere pieno, il barista davanti, e un cliente malfermo in mezzo
class Bancone extends Gioco {
  inizio() { this.h = { x: 60, y: 0, vy: 0, vx: 0, dir: 1, beve: 0 }; this.o = { x: 210, d: 1, v: 58, gira: 0 }; this.u = { x: 250, d: -1, gira: 3 }; this.V = [48, 104, 160, 216, 272].map((x, n) => ({ x, pieno: n % 2 ? 0 : 1, t: 0 })); }
  vivi(dt, i) {
    const h = this.h, o = this.o, u = this.u, k = this.k; o.x += o.d * 58 * k * dt; if (o.x < 34 || o.x > 286) { o.d = o.x < 34 ? 1 : -1; o.x = lim(o.x, 34, 286); } if ((o.gira -= dt) < 0) { o.gira = this.tra(2.4, 5); if (this.r() < .35) o.d *= -1; }
    const du = (28 + 12 * sin(this.t * 1.7)) * k; u.x += u.d * du * dt; if (u.x < 24 || u.x > 296) { u.d = u.x < 24 ? 1 : -1; u.x = lim(u.x, 24, 296); } if ((u.gira -= dt) < 0) { u.gira = this.tra(3, 6); if (this.r() < .4) u.d *= -1; }
    for (const v of this.V) if (!v.pieno && (v.t -= dt) < 0 && abs(o.x - v.x) < 5) { v.pieno = 1; this.segna('versa', v.x, 150); } h.beve = max(0, h.beve - dt); h.vx = verso(h.vx, h.beve ? 0 : (i.x || 0) * 100, 800 * dt); if (i.x) h.dir = sign(i.x); const pr = h.x; h.x = lim(h.x + h.vx * dt, 14, 306);
    if (i.bp && !h.y && !h.beve) { h.vy = 300; this.segna('salto', h.x, 276); } if (h.vy || h.y) { h.vy -= 640 * dt; h.y += h.vy * dt; if (h.y <= 0) { h.y = 0; h.vy = 0; } }
    if (h.y < 44 && abs(h.x - u.x) < 23) { const l = sign(pr - u.x) || -1; { h.x = lim(u.x + l * 23, 14, 306); if (abs(h.x - u.x) < 22) { u.d = -l; u.x = h.x - l * 23; } if (l * h.vx < 0 && !h.sp) { h.sp = 1; this.segna('spinta', h.x, 240); } } } else h.sp = 0;
    if (i.ap && !h.beve && h.y < 4) { const v = this.V.find(v => abs(v.x - h.x) < 17), bar = abs(o.x - h.x) < 26; if (v?.pieno && bar) { v.pieno = 0; v.t = 2.2; h.beve = .4; h.nulla = 0; this.prendi(10, v.x, 140); this.segna('beve', v.x, 150); } else { h.beve = .35; h.nulla = 1; this.male(0, h.x, 150, v?.pieno ? 'attendi' : 'vuotob'); } }
  }
}
export const TIPI = { palloncini: Palloncini, pollaio: Pollaio, strada: Strada, invasori: Invasori, dischi: Dischi, soccorso: Soccorso, cuscino: Cuscino, polvere: Polvere, colli: Colli, ossi: Ossi, forchette: Forchette, muretto: Muretto, wafer: Wafer, mattoni: Mattoni, bancone: Bancone };
export const nuovo = (id, lv, giro, seme) => { const g = new TIPI[id](lv, giro, seme); g.id = id; return g; };
export const riprendi = o => Object.assign(Object.create(TIPI[o.id].prototype), o, { ev: [] });
// c: quale coppia di comandi (lati, croce, su e giù, striscia), a e b: i due tasti di destra. t: una riga sola, il resto lo mostra il disegno
export const STANZE = {
  palloncini: { n: 'Due palloncini', c: 'lati', a: 'Lascia', t: 'Con due palloncini sali, con uno scendi. Un bacio lassù, uno quaggiù.' },
  pollaio: { n: 'Il pollaio', c: 'croce', b: 'Salta', t: 'Prendi tutte le uova. Le galline non si toccano.' },
  strada: { n: 'Ora di punta', c: 'croce', t: 'Attraversa: un bacio di là, uno di qua.' },
  invasori: { n: 'Pattuglia lunare', c: 'lati', a: 'Spara', t: 'Non sparano, ma scendono: abbattili tutti.' },
  dischi: { n: 'Notte sulle colline', c: 'lati', a: 'Spara', t: 'Abbatti i dischi prima che spariscano dietro le colline.' },
  soccorso: { n: 'Cinque da salvare', c: 'croce', t: 'Raggiungi tutti e cinque, senza toccare la roccia.' },
  cuscino: { n: 'Cuscino d’aria', c: 'croce', t: 'Posati su ogni piattaforma. Se tocchi la roccia, da capo.' },
  polvere: { n: 'Pioggia di sassi', c: 'lati', a: 'Spara', t: 'Spara agli asteroidi. Quelli che prendi addosso ti tolgono tempo.' },
  colli: { n: 'Volo sui colli', c: 'alti', a: 'Spara', t: 'Arrivano da sinistra: abbattili prima che passino.' },
  ossi: { n: 'Tre ossi al volo', c: 'striscia', t: 'Trascina il telo e tieni in aria i tre ossi.' },
  forchette: { n: 'Pranzo al volo', c: 'lati', a: 'Lancia', t: 'Infilza gli arrosti prima che cadano nel cestino.' },
  muretto: { n: 'Il muretto', c: 'croce', t: 'Il muro cresce da solo, e il tempo è fermo. Non farlo sbattere.' },
  wafer: { n: 'Wafer volanti', c: 'lati', a: 'Spara', t: 'Ogni colpo li fa rimbalzare. Se ti cadono addosso perdi tempo.' },
  mattoni: { n: 'Palla al muro', c: 'alti', a: 'Colpo', t: 'Mettiti davanti alla palla e colpiscila al momento giusto.' },
  bancone: { n: 'Il bancone', c: 'lati', a: 'Prendi', b: 'Salta', t: 'Prendi un bicchiere pieno quando il barista ti sta davanti.' },
  letto: { n: 'Un brutto sogno', c: '', t: 'Solo cinque minuti…' }, scope: { n: 'Il ripostiglio', c: '', t: 'Un aspirapolvere e due scope. Niente giochi.' }, bagno: { n: 'Il bagno', c: '', t: 'Niente giochi, ma nessuno ti cerca qui.' },
};
export const GIOCHI = Object.keys(TIPI), VUOTE = ['letto', 'scope', 'bagno'];
