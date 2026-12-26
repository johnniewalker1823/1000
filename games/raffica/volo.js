// Il volo e la battaglia, senza disegno: si prova a migliaia di partite con node.
// Il mare è a y = 0, l'aria sta sopra (y negativa). Il mondo è un anello largo L.
import { ARMI, CORPI, MOTORI } from './pezzi.js';
import { rng, clamp } from '../../js/util.js';
const { sin, cos, PI, hypot, min, max, atan2, abs, exp, sign, sqrt } = Math, TAU = PI * 2;
export const L = 4200, CIMA = -1250, GRAV = 250;
export const giro = a => { a = (a + PI) % TAU; return (a < 0 ? a + TAU : a) - PI; };
export const dx = (a, b) => { const d = (b - a) % L; return d > L / 2 ? d - L : d < -L / 2 ? d + L : d; };
export const NEMICI = {
  caccia: { n: 'Caccia', vita: 4, punti: 100, peso: 1, r: 15 }, cannoniera: { n: 'Cannoniera', vita: 24, punti: 300, peso: 2.5, nave: 1, lung: 120 }, sommergibile: { n: 'Sommergibile', vita: 30, punti: 500, peso: 3, nave: 1, lung: 170 },
  asso: { n: 'Asso', vita: 24, punti: 800, peso: 3.5, r: 16 }, corazzata: { n: 'Corazzata', vita: 125, punti: 1500, peso: 6, nave: 1, lung: 340 }, dirigibile: { n: 'Dirigibile', vita: 230, punti: 3000, peso: 8, lung: 420 },
};
// forme per gli urti, le stesse del disegno: rettangoli [x0, y0, x1, y1] visti con la prua a destra
export const FORME = {
  cannoniera: [[-58, -16, 58, 12], [-26, -34, 14, -16], [-6, -52, 2, -34]],
  sommergibile: [[-80, -10, 80, 12], [-16, -34, 18, -10]],
  corazzata: [[-168, -26, 168, 16], [-62, -58, 58, -26], [-18, -100, 22, -58], [-52, -84, -30, -58], [70, -44, 118, -26], [-124, -44, -76, -26]],
};
const TORRI = { cannoniera: [[34, -24]], sommergibile: [[34, -16]], corazzata: [[94, -40], [-100, -40], [2, -70]], dirigibile: [[-90, 62], [30, 66], [120, 46]] };
export const LIVELLI = [
  { base: 1.8, cresce: .036, caccia: 5, navi: 2, danno: .8, mira: .55, svelto: .86, tempi: 1.12, caricaColpi: 1.35 },
  { base: 2.4, cresce: .044, caccia: 6, navi: 3, danno: 1, mira: .8, svelto: 1, tempi: 1, caricaColpi: 1 },
  { base: 3, cresce: .058, caccia: 7, navi: 3, danno: 1.25, mira: 1, svelto: 1.1, tempi: .8, caricaColpi: .82 },
];

// Il corpo che vola: muso, spinta, peso, resistenza. La velocità segue il muso solo se l'aria scorre lungo l'ala
export function volaCorpo(p, m, mira, gas, dt) {
  const su = p.y < CIMA ? clamp(1 - (CIMA - p.y) / 220, .1, 1) : 1, acqua = p.y > 0;
  p.gas += ((gas ? 1 : 0) - p.gas) * (1 - exp(-dt * (gas ? 16 : 9)));
  const gm = m.gira * (gas ? m.giraOn : m.giraOff), vmax = 4.5 * gm; let d = mira == null ? 0 : giro(mira - p.a);
  const vuole = clamp(d * 9.5, -vmax, vmax); p.w += (vuole - p.w) * (1 - exp(-dt * 15 * gm)); p.a = giro(p.a + p.w * dt);
  const v = hypot(p.vx, p.vy), av = atan2(p.vy, p.vx), sc = giro(p.a - av);
  if (v > 20 && !acqua && abs(sc) < 1.45) { const k = m.ali * (gas ? 2.1 : 1.35) * clamp(v / 260, .15, 1.3), q = av + sin(sc) * k * dt * cos(sc) ** .5; p.vx = cos(q) * v; p.vy = sin(q) * v; }
  const T = m.spinta * p.gas * su * (acqua ? m.nuota ? 1.25 : .55 : 1); p.vx += cos(p.a) * T * dt; p.vy += sin(p.a) * T * dt;
  const plan = gas ? 1 : 1 - .42 * m.ali * clamp(v / 300, 0, 1) * max(0, cos(p.a)) * max(0, cos(sc)) - .42 * m.ali * clamp(v / 300, 0, 1) * max(0, -cos(p.a)) * max(0, cos(sc));
  if (!acqua) p.vy += GRAV * m.peso * m.grav * max(.12, plan) * dt; else p.vy -= (m.nuota ? 130 + p.y * 1.3 : 620 + p.y * 9) * dt;
  const r = acqua ? m.nuota ? 1.7 : 3 : (gas ? 1.55 : .5) * m.res * (1 + max(0, v - 520) / 260); const f = exp(-r * dt); p.vx *= f; p.vy *= f;
  p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < 0) p.x += L; else if (p.x >= L) p.x -= L;
}
const unisci = (c, m) => ({ spinta: m.spinta, gira: c.gira, giraOn: m.giraOn || 1, giraOff: m.giraOff || 1, peso: c.peso, grav: m.grav, res: c.res * m.res, ali: m.ali, nuota: m.nuota });
const ASSO = { spinta: 590, gira: .8, giraOn: 1, giraOff: 1, peso: 1, grav: 1, res: 1, ali: 1 };

export class Mondo {
  constructor(lv = 0, monta = { arma: 'mitraglia', corpo: 'airone', motore: 'stella' }, seme = 1) {
    this.lv = lv; this.c = LIVELLI[lv]; this.r = rng(seme); this.monta = monta; this.arma = ARMI[monta.arma]; this.corpo = CORPI[monta.corpo]; this.motore = MOTORI[monta.motore]; this.m = unisci(this.corpo, this.motore);
    this.p = { x: L / 2, y: -330, vx: 300, vy: -20, a: 0, w: 0, gas: 0, vita: this.corpo.vita, max: this.corpo.vita, quiete: 9, fuoco: 0, strappo: 0, bomba: 0, acqua: 0, male: false, colpo: 9 };
    this.E = []; this.tiri = []; this.colpi = []; this.rott = []; this.ev = []; this.t = 0; this.giu = false; this.punti = 0; this.serie = 0; this.sc = 0; this.prossimo = 2.4; this.primi = 0; this.dir = 0; this.id = 1; this.gasPrima = false;
    this.s = { t: 0, punti: 0, abbattuti: 0, caccia: 0, cannoniera: 0, sommergibile: 0, asso: 0, corazzata: 0, dirigibile: 0, navi: 0, vicino: 0, serieMax: 0, riprese: 0, urti: 0, spento: 0, tuffi: 0, planata: 0, doppi: 0, dietro: 0, conBombe: 0, illeso: 0, daSotto: 0 }; this.pl = 0; this.il = 0;
  }
  dice(t, x, y, o = 0) { this.ev.push({ t, x, y, o }); }
  // ---- un passo: comandi { mira: angolo o null, gas, fuoco }
  passo(dt, i) {
    this.t += dt; const p = this.p, s = this.s;
    if (!this.giu) { s.t = this.t; this.guida(dt, i); this.regia(dt); if (this.serie && (this.sc -= dt) <= 0) { if (this.serie > 2) this.dice('serieFine', p.x, p.y, this.serie); this.serie = 0; } }
    else { p.vy += GRAV * dt; p.vx *= exp(-dt); p.x += p.vx * dt; p.y = min(20, p.y + p.vy * dt); }
    for (const e of this.E) this.muovi(e, dt);
    this.spari(dt); this.scontri(dt); this.relitti(dt);
    if (this.E.some(e => e.via)) this.E = this.E.filter(e => !e.via);
  }
  guida(dt, i) {
    const p = this.p, m = this.motore, A = this.arma, prima = p.y > 0, s = this.s, gas = !!i.gas;
    p.strappo = max(0, p.strappo - dt); p.bomba = max(0, p.bomba - dt); p.colpo += dt;
    if (gas && !this.gasPrima) { this.dice('acceso', p.x, p.y); if (m.strappo && p.strappo <= 0) { p.vx += cos(p.a) * m.strappo; p.vy += sin(p.a) * m.strappo; p.strappo = m.ricarica; this.dice('strappo', p.x, p.y, p.a); } }
    if (!gas && this.gasPrima && this.corpo.bombe && p.bomba <= 0 && p.y < -10) { p.bomba = this.corpo.bombe; this.tiri.push({ bomba: 1, x: p.x, y: p.y + 12, vx: p.vx * .8, vy: p.vy * .6 + 40, l: 9, d: 20, r: 8, scoppio: 78, a: p.a }); this.dice('sgancia', p.x, p.y); }
    this.gasPrima = gas; volaCorpo(p, this.m, i.mira, gas, dt);
    // mare
    if (p.y > 0 && !prima) { const f = abs(p.vy); this.dice('tonfo', p.x, 0, f); if (!m.nuota) { this.ferisci((2 + f * .055) * (this.lv ? 1 : .8), 'mare'); p.vy *= .55; } p.acqua = 0; }
    if (p.y > 0) { p.acqua += dt; if (!m.nuota) this.ferisci(16 * dt, 'acqua'); else if (p.acqua > 5) this.ferisci(20 * dt, 'acqua'); } else if (prima) { this.dice('esce', p.x, 0, abs(p.vy)); p.uscito = true; p.acqua = 0; } if (p.uscito && p.y < -150) { p.uscito = false; s.tuffi++; }
    if (this.giu) return;
    // fuoco e riparazione
    p.quiete += dt; p.fuoco -= dt; if (i.fuoco) { p.quiete = 0; if (p.fuoco <= 0) { p.fuoco = 1 / A.cad; this.spara(A); } }
    if ((p.quiete > .55 || m.plana && !gas) && p.vita < p.max && p.colpo > .5) { p.vita = min(p.max, p.vita + this.corpo.rip * dt * (m.plana && !gas && p.quiete < .55 ? .6 : 1)); if (p.vita === p.max) { if (p.male) { p.male = false; s.riprese++; } this.dice('intero', p.x, p.y); } }
    if (p.vita < p.max * .4) p.male = true;
    if (gas || p.y > 0) this.pl = 0; else { this.pl += dt; s.planata = max(s.planata, this.pl); } this.il += dt; s.illeso = max(s.illeso, this.il);
  }
  spara(A) {
    const p = this.p, sotto = p.y > 0; for (const v of A.dietro ? [0, PI] : [0]) for (let k = 0; k < (A.grani || 1); k++) {
      const a = p.a + v + (this.r() - .5) * 2 * A.apre, q = A.vel * (A.grani ? .82 + this.r() * .36 : 1); this.tiri.push({ x: p.x + cos(p.a + v) * 24, y: p.y + sin(p.a + v) * 24, vx: cos(a) * q + p.vx * .45, vy: sin(a) * q + p.vy * .45, a, l: A.vita, d: A.danno, r: A.r, passa: A.passa ? new Set() : null, razzo: A.insegue, scoppio: A.scoppio, dietro: !!v, sotto, presi: 0 });
    }
    p.vx -= cos(p.a) * A.rinc; p.vy -= sin(p.a) * A.rinc; this.dice('spara', p.x, p.y, p.a);
  }
  ferisci(d, da) {
    const p = this.p; if (this.giu || d <= 0) return; if (da === 'colpo') d *= this.c.danno * (this.corpo.pelle || 1); else if (da === 'urto') d *= .6 + this.c.danno * .4; p.vita -= d; if (da !== 'acqua') { p.colpo = 0; this.il = 0; this.dice('ferito', p.x, p.y, d); }
    if (p.vita <= 0) { p.vita = 0; this.giu = true; this.causa = da; this.dice('perso', p.x, p.y); }
  }
  // ---- chi arriva
  conta(k) { let n = 0; for (const e of this.E) if (k === 'nave' ? NEMICI[e.k].nave : e.k === k) n++; return n; }
  regia(dt) {
    const c = this.c, t = this.t, S = [[20, 'cannoniera'], [42, 'sommergibile'], [60, 'asso'], [80, 'corazzata'], [108, 'dirigibile']];
    if (this.primi < S.length && t > S[this.primi][0] * c.tempi) { const k = S[this.primi++][1]; this.arriva(k); this.dice('annuncio', 0, 0, k); if (k === 'dirigibile') this.dir = t + 105; this.prossimo = 3; return; }
    if ((this.prossimo -= dt) > 0) return; let peso = 0; for (const e of this.E) peso += NEMICI[e.k].peso; const vuole = c.base + c.cresce * t * (1 + t / 170); this.prossimo = .7; if (peso >= vuole) return;
    if (this.dir && t > this.dir && !this.conta('dirigibile')) { this.dir = t + 105; this.arriva('dirigibile'); this.dice('annuncio', 0, 0, 'dirigibile'); this.prossimo = 3; return; }
    const B = [['caccia', 10]]; if (this.conta('nave') < c.navi + Math.floor(t / 110)) { if (this.primi > 0) B.push(['cannoniera', 3]); if (this.primi > 1 && this.conta('sommergibile') < 2) B.push(['sommergibile', 2]); if (this.primi > 3 && this.conta('corazzata') < 1 + (t > 200)) B.push(['corazzata', 1.2]); } if (this.primi > 2 && this.conta('asso') < 1 + (t > 150)) B.push(['asso', 1.7]);
    let q = this.r() * B.reduce((a, b) => a + b[1], 0), k = 'caccia'; for (const [n, w] of B) if ((q -= w) <= 0) { k = n; break; }
    if (k === 'caccia') { const n = min(c.caccia + Math.floor(t / 50) - this.conta('caccia'), 2 + (this.r() < min(.75, t / 160)) + (t > 140 && this.r() < .5)); if (n > 0) { this.arriva('caccia', n); this.prossimo = 2.2; } } else { this.arriva(k); this.prossimo = 3; }
  }
  arriva(k, n = 1) {
    const p = this.p, l = this.r() < .5 ? -1 : 1, N = NEMICI[k], x0 = p.x + l * (k === 'dirigibile' ? 1050 : 880), y0 = clamp(p.y + (this.r() - .5) * 500, CIMA + 120, -170);
    for (let i = 0; i < n; i++) { const e = { id: this.id++, k, x: ((x0 + l * i * 46) % L + L) % L, y: y0 - i * 34, vx: -l * 200, vy: 0, a: l > 0 ? PI : 0, w: 0, gas: 1, vita: N.vita, max: N.vita, t: this.r() * 2, f: 1 + this.r(), lato: -l, colpito: 9, sf: (this.r() - .5) * 2, via: false, sprint: .9 + this.r() * .2 };
      if (N.nave) { e.y = 0; e.vx = -l * 46; e.vy = 0; } if (k === 'sommergibile') { e.su = 0; e.fase = 'sotto'; e.t = 1.2; e.x = ((p.x + l * 420) % L + L) % L; } if (k === 'dirigibile') { e.y = -620; e.vx = -l * 34; e.lancia = 6; } if (TORRI[k]) e.torri = TORRI[k].map(([x, y], j) => ({ x, y, a: -PI / 2, f: 1.4 + j * .7 + this.r(), n: 0 })); this.E.push(e); }
  }
  // punto dove sparare: anticipo parziale secondo il livello
  anticipa(x, y, v, k = this.c.mira) { const p = this.p, X = dx(x, p.x), Y = p.y - y, t = min(1.2, hypot(X, Y) / v); return atan2(Y + p.vy * t * k, X + p.vx * t * k); }
  colpoDa(x, y, a, v, d, o) { this.colpi.push({ x, y, vx: cos(a) * v, vy: sin(a) * v, l: 3.2, d, r: 5, ...o }); }
  muovi(e, dt) {
    const p = this.p, c = this.c, X = dx(e.x, p.x), Y = p.y - e.y, D = hypot(X, Y); e.colpito += dt; e.t += dt;
    if (e.k === 'caccia') {
      if (e.fugge > 0) e.fugge -= dt; let m = atan2(Y + (this.giu ? -400 : 0), X + e.sf * 60); if (e.fugge > 0) m = e.dove; else if (D < 120) { e.fugge = .9 + this.r() * .8; e.dove = e.a + (this.r() < .5 ? -1 : 1) * (.7 + this.r() * .7); }
      for (const o of this.E) if (o !== e && (o.k === 'caccia' || o.k === 'asso')) { const ax = dx(o.x, e.x), ay = e.y - o.y, q = hypot(ax, ay); if (q < 60 && q > 0) { e.vx += ax / q * 160 * dt; e.vy += ay / q * 160 * dt; } }
      if (e.y > -90) m = atan2(-1, cos(m) * .9); if (e.y < CIMA) m = atan2(.7, cos(m)); const g = giro(m - e.a), wm = 2.15 * c.svelto; e.w += (clamp(g * 5, -wm, wm) - e.w) * (1 - exp(-dt * 7)); e.a = giro(e.a + e.w * dt); const q = (D > 1000 ? 420 : 245) * c.svelto * e.sprint * (1 + sin(e.a) * .22), k = 1 - exp(-dt * 2.6); e.vx += (cos(e.a) * q - e.vx) * k; e.vy += (sin(e.a) * q - e.vy) * k;
      e.f -= dt; if (e.raf > 0) { if ((e.rt -= dt) <= 0) { e.rt = .11; e.raf--; this.colpoDa(e.x + cos(e.a) * 20, e.y + sin(e.a) * 20, e.a + (this.r() - .5) * .1, 340, 9); this.dice('sparaLoro', e.x, e.y); } } else if (e.f <= 0 && !this.giu && D < 430 && p.y < 10) { const a = this.anticipa(e.x, e.y, 340); if (abs(giro(a - e.a)) < .28) { e.raf = 3; e.rt = 0; e.f = (1.7 + this.r() * 1.3) * c.caricaColpi; } }
      this.avanza(e, dt); return;
    }
    if (e.k === 'asso') {
      // vola con le stesse regole di chi gioca: spinta, peso, muso
      if (e.fugge > 0) e.fugge -= dt; const a = this.anticipa(e.x, e.y, 420, 1); let m = a, gas = D > 150 || e.y > -160; if (e.fugge > 0) { m = e.dove; gas = true; } else if (D < 110) { e.fugge = .8; e.dove = e.a + e.sf * 1.1; e.sf = -e.sf || 1; }
      if (e.colpito < .05 && e.fugge <= 0) { e.fugge = .7; e.dove = giro(e.a + (this.r() < .5 ? -1.3 : 1.3)); }
      if (e.y > -130 && e.vy > -20) { m = -PI / 2 + cos(e.a) * .5; gas = true; } if (e.y < CIMA + 40) m = .6 * PI; volaCorpo(e, ASSO, m, gas, dt); if (e.y > -5) { e.y = -5; e.vy = -120; }
      e.f -= dt; if (e.raf > 0) { if ((e.rt -= dt) <= 0) { e.rt = .085; e.raf--; this.colpoDa(e.x + cos(e.a) * 20, e.y + sin(e.a) * 20, e.a + (this.r() - .5) * .07, 420, 9); this.dice('sparaLoro', e.x, e.y); } } else if (e.f <= 0 && !this.giu && D < 480 && abs(giro(a - e.a)) < .2) { e.raf = 5; e.rt = 0; e.f = (1.6 + this.r()) * c.caricaColpi; } return;
    }
    if (e.k === 'dirigibile') {
      e.y = -620 + sin(this.t * .3) * 30; if (abs(X) > 900) e.vx += (sign(X) * 95 - e.vx) * dt; else if (abs(X) > 350) e.vx += (sign(X) * 42 - e.vx) * dt * .5; if (abs(e.vx) > 8) e.lato = sign(e.vx); e.x = (e.x + e.vx * dt + L) % L;
      if ((e.lancia -= dt) <= 0) { e.lancia = 9 * c.caricaColpi; if (this.conta('caccia') < c.caccia) for (const v of [-1, 1]) this.E.push({ id: this.id++, k: 'caccia', x: (e.x + v * 30 + L) % L, y: e.y + 90, vx: v * 120, vy: 120, a: PI / 2 - v * .6, w: 0, gas: 1, vita: 4, max: 4, t: 0, f: 1.2, lato: v, colpito: 9, sf: v, via: false, sprint: 1 }); this.dice('lancia', e.x, e.y + 80); }
    } else { // navi
      const lontano = abs(X) > 1150, meta = e.k === 'corazzata' ? 40 : 62; if (abs(X) > 420 || lontano) { const q = sign(X) * (lontano ? 210 : meta); e.vx += (q - e.vx) * dt * .8; } else e.vx += (e.lato * meta - e.vx) * dt * .8;
      for (const o of this.E) if (o !== e && NEMICI[o.k].nave) { const q = dx(o.x, e.x); if (abs(q) < 200) e.vx += (sign(q) || 1) * 70 * dt; }
      if (abs(e.vx) > 12) e.lato = sign(e.vx); e.x = (e.x + e.vx * dt + L) % L;
      if (e.k === 'sommergibile') { const pr = e.su; if (e.fase === 'sotto') { e.su = max(0, e.su - dt * .8); if (e.t > 3.4 && abs(X) < 620) { e.fase = 'sopra'; e.t = 0; for (const q of e.torri) q.f = 1.5; } } else { e.su = min(1, e.su + dt * .75); if (e.t > 9) { e.fase = 'sotto'; e.t = 0; } } if (pr < .5 && e.su >= .5) this.dice('emerge', e.x, 0); e.y = (1 - e.su) * 58; if (e.su < .9) return; }
    }
    if (this.giu) return; if (D > 800) return;
    for (const q of e.torri) {
      const tx = (e.x + q.x * e.lato + L) % L, ty = e.y + q.y; let a = this.anticipa(tx, ty, e.k === 'corazzata' ? 330 : 290); if (NEMICI[e.k].nave) { if (sin(a) > -.12) a = cos(a) > 0 ? -.12 : -PI + .12; } else if (sin(a) < .05) { q.f = max(q.f, .5); continue; }
      const g = giro(a - q.a); q.a = giro(q.a + clamp(g, -1.9 * dt, 1.9 * dt)); q.f -= dt; if (q.f > 0 || abs(g) > .25 || p.y > 5) continue; const bx = tx + cos(q.a) * 22, by = ty + sin(q.a) * 22, cc = c.caricaColpi;
      if (e.k === 'cannoniera') { this.colpoDa(bx, by, q.a + (this.r() - .5) * .08, 290, 9); this.dice('sparaLoro', bx, by); q.f = ++q.n % 4 ? .16 : 2 * cc; }
      else if (e.k === 'sommergibile') { for (let i = -2; i <= 2; i++) this.colpoDa(bx, by, q.a + i * .19, 250, 9); this.dice('cannoneLoro', bx, by); q.f = 1.9 * cc; }
      else if (e.k === 'corazzata' && q.x !== 2) { const t = clamp(hypot(dx(bx, p.x), p.y - by) / 330, .5, 2); this.colpi.push({ x: bx, y: by, vx: cos(q.a) * 330, vy: sin(q.a) * 330, l: t, d: 20, r: 8, granata: 62 }); this.dice('cannoneLoro', bx, by); q.f = 2.6 * cc; }
      else { this.colpoDa(bx, by, q.a + (this.r() - .5) * .16, 280, 9); this.dice('sparaLoro', bx, by); q.f = ++q.n % 5 ? .15 : (e.k === 'corazzata' ? 2.1 : 2.4) * cc; }
    }
  }
  avanza(e, dt) { e.x = (e.x + e.vx * dt + L) % L; e.y += e.vy * dt; if (e.y > -8) { e.y = -8; e.vy = -abs(e.vy) * .4; } }
  // ---- colpi: tocca(e, x, y, r) usa la forma disegnata
  tocca(e, x, y, r) {
    const X = dx(e.x, x), Y = y - e.y; if (e.k === 'dirigibile') { const nx = X / (205 + r), ny = Y / (52 + r); return nx * nx + ny * ny < 1 || abs(X + 0) < 74 + r && Y > 0 && Y < 72 + r; }
    const F = FORME[e.k]; if (F) { const q = X * e.lato; for (const [a, b, c, d] of F) if (q > a - r && q < c + r && Y > b - r && Y < d + r) return true; return false; } return X * X + Y * Y < (NEMICI[e.k].r + r) ** 2;
  }
  colpisci(e, d, da) {
    if (e.via) return; e.vita -= d; e.colpito = 0; if (this.serie && NEMICI[e.k].vita > 20) this.sc = max(this.sc, 1.6); if (e.vita > 0) return; e.via = true; const N = NEMICI[e.k], s = this.s, p = this.p;
    if (!this.giu) {
      this.serie++; this.sc = this.lv ? 4 : 4.6; const k = min(15, this.serie), v = N.punti * k; this.punti += v; s.punti = this.punti; s.abbattuti++; s[e.k]++; if (N.nave) s.navi++; s.serieMax = max(s.serieMax, this.serie); const D = hypot(dx(e.x, p.x), e.y - p.y); if (D < 150 + (N.lung || 0) * .4) s.vicino++; if (!this.gasPrima) s.spento++; if (da?.dietro) s.dietro++; if (da?.bomba && N.nave) s.conBombe++; if (da?.sotto || p.y > 0) s.daSotto++; if (da === 'urto') s.urti++; if (da?.presi !== undefined && ++da.presi === 2) s.doppi++; this.dice('punti', e.x, e.y, { v, k });
    }
    this.dice('abbattuto', e.x, e.y, e); this.rott.push({ k: e.k, x: e.x, y: e.y, vx: e.vx * .7, vy: (e.vy || 0) * .5 - 30, a: e.a, w: (this.r() - .5) * 5, lato: e.lato, t: 0, su: e.su, id: e.id });
  }
  scoppia(x, y, r, d, da) { this.dice('scoppio', x, y, r); for (const e of this.E) if (!e.via && !(e.k === 'sommergibile' && e.su < .3 && !da?.bomba) && this.tocca(e, x, y, r)) this.colpisci(e, d, da); }
  spari(dt) {
    for (const q of this.tiri) {
      q.l -= dt; if (q.bomba) { q.vy += 520 * dt; q.a = atan2(q.vy, q.vx); }
      if (q.razzo) { let b, bd = .9; const v = min(640, hypot(q.vx, q.vy) + 520 * dt); q.vv = v; for (const e of this.E) { if (e.via || e.k === 'sommergibile' && e.su < .5) continue; const X = dx(q.x, e.x), Y = e.y - q.y, D = hypot(X, Y); if (D > 700) continue; const g = abs(giro(atan2(Y, X) - q.a)) + D / 1400; if (g < bd) { bd = g; b = atan2(Y, X); } } if (b !== undefined) q.a += clamp(giro(b - q.a), -q.razzo * dt, q.razzo * dt); q.vx = cos(q.a) * v; q.vy = sin(q.a) * v; }
      q.x = (q.x + q.vx * dt + L) % L; q.y += q.vy * dt;
      if (q.y > (q.sotto || q.bomba ? 60 : 6)) { q.l = 0; if (q.bomba || q.razzo) this.scoppia(q.x, min(q.y, 10), q.scoppio, q.d, q); else this.dice('schizzo', q.x, 0); continue; }
      for (const e of this.E) { if (e.via || q.passa?.has(e.id) || e.k === 'sommergibile' && e.su < .3 && !q.bomba && !q.sotto) continue; if (!this.tocca(e, q.x, q.y, q.r)) continue; if (q.scoppio) { q.l = 0; this.scoppia(q.x, q.y, q.scoppio, q.d, q); } else { this.colpisci(e, q.d, q); this.dice('segno', q.x, q.y, e.k); if (q.passa) { q.passa.add(e.id); continue; } q.l = 0; } break; }
      if (q.l <= 0 && q.razzo && q.y < 0 && q.scoppio && !q.fatto) q.fatto = 1;
    }
    this.tiri = this.tiri.filter(q => q.l > 0); const p = this.p;
    for (const q of this.colpi) {
      q.l -= dt; q.x = (q.x + q.vx * dt + L) % L; q.y += q.vy * dt; const X = dx(q.x, p.x), Y = p.y - q.y, D = X * X + Y * Y;
      if (q.granata) { if (q.l <= 0 || D < 24 ** 2) { q.l = 0; this.dice('contraerea', q.x, q.y, q.granata); if (D < (q.granata + 8) ** 2) this.ferisci(q.d, 'colpo'); } }
      else if (D < (11 + q.r) ** 2 && !this.giu) { q.l = 0; this.ferisci(q.d, 'colpo'); } if (q.y > 0) { if (q.l > 0) this.dice('schizzo', q.x, 0); q.l = 0; }
    }
    this.colpi = this.colpi.filter(q => q.l > 0);
  }
  scontri() {
    const p = this.p; if (this.giu) return; for (const e of this.E) { if (e.via || e.tocco > this.t || e.k === 'sommergibile' && e.su < .3) continue; if (!this.tocca(e, p.x, p.y, 11)) continue; e.tocco = this.t + .55; const U = this.corpo.urto, gr = !!NEMICI[e.k].lung; this.colpisci(e, U || (gr ? 8 : 12), 'urto'); this.dice('urto', p.x, p.y); this.ferisci(U ? gr ? 12 : 2.5 : gr ? 30 : 22, 'urto'); if (gr && !e.via) { p.vy = e.k === 'dirigibile' ? (p.y < e.y ? -1 : 1) * 260 : -max(220, abs(p.vy) * .6); p.vx *= .7; } if (this.giu) return; }
  }
  // chi cade può finire addosso a una nave
  relitti(dt) {
    for (const o of this.rott) { o.t += dt; const nave = NEMICI[o.k].nave; if (nave) { o.y += (6 + o.t * 10) * dt; o.x = (o.x + o.vx * dt * exp(-o.t) + L) % L; if (o.t > 5) o.via = 1; continue; } if (o.k === 'dirigibile') { o.vy += 26 * dt; o.y += o.vy * dt; o.x = (o.x + o.vx * dt + L) % L; if (o.y > 130) o.via = 1; continue; } o.vy += GRAV * 1.3 * dt; o.a += o.w * dt; o.x = (o.x + o.vx * dt + L) % L; o.y += o.vy * dt; for (const e of this.E) if (!e.via && NEMICI[e.k].nave && !(e.k === 'sommergibile' && e.su < .5) && this.tocca(e, o.x, o.y, 8)) { o.via = 1; this.scoppia(o.x, o.y, 30, 8); break; } if (o.y > 0) { o.via = 1; this.dice('tonfo', o.x, 0, 260); } }
    this.rott = this.rott.filter(o => !o.via);
  }
}
