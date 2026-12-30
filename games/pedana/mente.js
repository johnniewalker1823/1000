// Chi è guidato dal telefono: vede com'era la scena un attimo fa, decide poche volte al secondo e usa gli stessi comandi di chi gioca (leva, colpo, scatto, speciale, salto, scudo).
import { scheletro, gesto, BASE } from './corpo.js';
import { parti, semi } from './fisica.js';
const { abs, min, max, sign, hypot, random } = Math, clamp = (x, a, b) => x < a ? a : x > b ? b : x;
// ritardo degli occhi (passi), ogni quanto decide, quanto para, quanto sceglie bene, quanto osa, quanto sa rientrare, quanto carica, quanto insegue fuori
const LIV = [{ occhi: 24, ogni: 28, para: .2, scelta: .25, osa: .4, torna: .72, carica: .12, fuori: 0, leva: .1 }, { occhi: 17, ogni: 17, para: .3, scelta: .5, osa: .58, torna: .92, carica: .22, fuori: .2, leva: .6 }, { occhi: 11, ogni: 8, para: .58, scelta: .92, osa: .86, torna: 1, carica: .3, fuori: .6, leva: 1 }];
export const livello = l => { const a = clamp(Math.floor(l), 0, 1), k = min(1.15, l - a), o = {}; for (const q in LIV[0]) o[q] = max(0, LIV[a][q] + (LIV[a + 1][q] - LIV[a][q]) * k); return o; };
// dove arriva ogni colpo, ricavato dalle pose vere: [x da, x a, y da, y a], guardando a destra
const TAV = new Map();
export function portata(E) {
  if (TAV.has(E)) return TAV.get(E); const O = {}, B = { ...BASE, ...E.posa }; for (const id of ['n1', 'f', 'u', 'dn', 'Sf', 'Su', 'Sd', 'an', 'af', 'ab', 'au', 'ad', 'sn', 'sf', 'su', 'sd']) {
    const m = E[id]; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; if (m.con) for (let t = m.a + 1; t <= min(m.a + m.b, m.a + 24); t += 2) { const p = gesto(m.g, t, m.a, m.b, m.c, B, m.giri || 0); if (m.al) p.al = m.al; if (m.wl) p.wl = m.wl; const J = scheletro(E, p), v = m.inv ? -1 : 1; for (const [q, w, r] of parti(J, m, E)) for (const z of [q, w]) { a = min(a, z[0] * v - r); b = max(b, z[0] * v + r); c = min(c, z[1] - r); d = max(d, z[1] + r); } if (m.mv) b = max(b, J.an[0] + m.mv[0] * (t - m.a) * (m.corre ? 1 : .8) + 20); }
    if (m.pro) { a = 60; b = m.pro.g ? 210 : min(480, abs(m.pro.v[0]) * m.pro.vita * .9); c = 0; d = 90 * E.s; } if (m.su) { b = max(b, 60); d += 90; } O[id] = { a, b, c, d, m };
  } TAV.set(E, O); return O;
}
export class Mente {
  constructor(f, lv, seme) { this.f = f; this.L = livello(lv); this.lv = lv; this.r = semi(seme); this.pr = 0; this.tieni = 0; this.modo = 'gira'; this.mt = 0; this.dir = 1; this.vista = 0; }
  bersaglio(L) { const f = this.f; let b = null, bd = 1e9; for (const o of L.F) if (!o.fuori && o.sq !== f.sq && o.st !== 'attesa') { const d = hypot(o.x - f.x, (o.y - f.y) * 1.3) - o.pct * .25; if (d < bd) { bd = d; b = o; } } return b; }
  pensa(L) {
    const f = this.f, c = f.cmd, I = this.L, r = this.r; if (f.fuori || L.fine) { c.x = c.y = c.sc = c.at = c.sa = 0; return; }
    if (this.tieni > 0) { this.tieni--; c.at = 1; } else c.at = 0; c.sa = f.vy > 0 && f.st === 'aria' ? 1 : 0;
    // chi è stato colpito piega la traiettoria: chi è bravo verso l'alto e verso il centro
    if (f.st === 'male') { c.sc = 0; if (f.t === 1) { const k = r() < I.leva; c.x = k ? -sign(f.x) * .9 : (r() - .5) * 2; c.y = k ? .5 : 0; } if (!this.sotto(L, f.x) && f.t > f.hs - 3) this.pr = 0; return; }
    if (f.st === 'stordito' || f.st === 'gelato') { if (r() < .05 + .16 * I.scelta) L.premi(f, 'a'); return; } if (f.st === 'preso') return; if (f.st === 'attesa') { if (f.t > 60) c.x = -sign(f.x) || 1; return; }
    if (f.st === 'steso') { if (f.t > 12 + (1 - I.scelta) * 20) c.x = r() < .5 ? 0 : -sign(f.x), c.y = 1; return; }
    if (f.st === 'bordo') { c.x = c.y = 0; c.sc = 0; if (f.t > 14 + (1 - I.scelta) * 40 && r() < .12) { const k = r(); if (k < .4) c.x = f.dir; else if (k < .75) L.premi(f, 'j'); else L.premi(f, 'a'); } return; }
    if (f.st === 'tiene') { const s = this.sotto(L, f.x) ? sign(f.x) || 1 : f.dir; if (f.t > 14 && f.t % 11 === 0 && f.t < 14 + f.tiene?.pct * .3) L.premi(f, 'a'); else if (f.t > 16 + (f.tiene?.pct || 0) * .3) { if (abs(f.x) > 130) c.x = s; else r() < .5 ? c.y = 1 : c.x = f.dir; } return; }
    if (!f.pt && this.pericolo(L)) return this.rientra(L); if (this.via(L)) return;
    if (--this.pr > 0) { this.segue(L); return; } this.pr = Math.round(I.ogni * (.7 + r() * .6)); this.decide(L); this.segue(L);
  }
  sotto(L, x, y = 1e9) { return L.pp.some(p => p.c && x > p.x0 && x < p.x1 && p.y < y); }
  pericolo(L) { const f = this.f; return !this.sotto(L, f.x + f.vx * 4, f.y + 30) || f.kx * sign(f.x) > 3 && !this.sotto(L, f.x + f.kx * 12, f.y + 30); }
  // fuori dalla pedana: prima il doppio salto, poi il colpo che risale
  rientra(L) {
    const f = this.f, c = f.cmd, E = f.E; c.sc = 0; let p = null, bd = 1e9; for (const q of L.pp) if (q.c) { const X = clamp(f.x, q.x0 + 12, q.x1 - 12), d = abs(X - f.x) + max(0, q.y - f.y) * .8 + (q.s ? 60 : 0) + (q.crolla ? 60 : 0); if (d < bd) { bd = d; p = q; } } if (!p) return; const X = clamp(f.x, p.x0 + 12, p.x1 - 12), dx = X - f.x, dy = p.y - f.y; c.x = abs(dx) < 6 ? 0 : sign(dx); c.y = 0; if (f.st === 'att' || f.st === 'sfinito') { c.at = 1; if (f.mv?.salta) { const q = hypot(dx, dy + 40) || 1; c.x = dx / q; c.y = (dy + 40) / q; } return; }
    const m = E.su, alto = m.salta ? m.salta * .75 : m.getto ? 170 : m.su ? m.su[1] ** 2 / 2 / E.gr * .85 : 100; if (this.sba === undefined || f.t < 2) this.sba = this.r() > this.L.torna ? 13 : 0; // chi è alle prime armi a volte si muove tardi
    if (f.vy < 1 && f.t > 8 + this.sba && (dy > -E.alto * .4 || abs(dx) > 90)) { if (f.salti > 0) L.premi(f, 'j', 0, 0); else if (f.risal && (dy > alto * .35 || dy > 20 && abs(dx) < 60 || f.y < -70 || abs(dx) > 120 && dy > -30)) { L.premi(f, 'x', 0, 1); c.at = 1; if (m.salta) { const q = hypot(dx, dy + 40) || 1; c.x = dx / q; c.y = (dy + 40) / q; } } }
  }
  // i pericoli dell'arena, visti con il solito ritardo
  via(L) {
    const f = this.f, S = L.st_, c = f.cmd; if (this.L.scelta < .3 && this.r() < .3) return false;
    if (S.tr !== undefined && (S.tr < 90 && L.pericoli || S.treno !== undefined) && f.y < 90) { const p = L.pp.filter(p => p.s).sort((a, b) => abs((a.x0 + a.x1) / 2 - f.x) - abs((b.x0 + b.x1) / 2 - f.x))[0], X = (p.x0 + p.x1) / 2; c.sc = 0; c.y = 0; c.x = abs(X - f.x) < 20 ? 0 : sign(X - f.x); if (f.pt && abs(X - f.x) < 62) L.premi(f, 'j'); else if (!f.pt && f.vy < 2 && f.y < p.y) L.premi(f, 'j'); return true; }
    const g = S.ge; if (g && g.t > 20 && g.t < 150 && abs(f.x - g.x) < 60) { c.sc = 0; c.x = sign(f.x - g.x) || 1; if (abs(f.x + c.x * 60) > 250) c.x = -c.x; c.y = 0; return true; }
    if (f.pt?.crolla && f.pt.cr > 40) { c.x = sign(f.x) || 1; c.sc = 0; if (f.pt.cr > 62) L.premi(f, 'j'); return true; } return false;
  }
  visto(o) { const S = o.storia, i = max(0, S.length - 1 - Math.round(this.L.occhi)); return S[i] || [o.x, o.y, o.st, 0, null, 0, 0]; }
  decide(L) {
    const f = this.f, c = f.cmd, I = this.L, r = this.r, b = this.b = this.bersaglio(L); c.sc = 0; if (!b) { this.modo = 'fermo'; return; } if (f.st === 'att') return;
    const [x, y, st, t, mv, vx, vy] = this.visto(b), o = I.occhi * .8, X = x + clamp(vx, -9, 9) * o, Y = max(y > -20 ? (b.pt ? b.pt.y : -400) : -400, y + vy * o * .5), dx = X - f.x, dy = Y - f.y, d = abs(dx), P = portata(f.E); this.X = X; this.Y = Y;
    // un oggetto a portata: si raccoglie, e poi si lancia
    if (f.ogg) { if (d < 300 && abs(dy) < 70 && r() < .5 + I.osa * .3) { L.premi(f, r() < .4 ? 'S' : 'a', sign(dx) || 1, 0); return; } }
    else if (L.og.length && f.pt && r() < .35 + I.scelta * .3) { const g = L.og.find(o => !o.mano && !o.volo && abs(o.x - f.x) < 150 && abs(o.y - f.y) < 25 && o.k !== 'molla'); if (g) { this.modo = 'oggetto'; this.og = g; if (abs(g.x - f.x) < 40) L.premi(f, 'a'); return; } }
    // arriva un colpo o qualcosa di lanciato: scudo, schivata o salto
    const lanci = L.pr.some(p => p.da.sq !== f.sq && !p.trappola && abs(p.x - f.x) < 130 && (f.x - p.x) * p.vx > 0 && abs(p.y - f.y - 45) < 60), minac = mv && mv.con && st === 'att' && t < mv.a + mv.b && d < (portata(b.E)[mv.id]?.b || 70) + 45 && abs(dy) < 110; const U = b.ultimi || [], uguali = (() => { let n = 0; for (let i = U.length - 1; i >= 0 && U[i] === U.at(-1); i--) n++; return n; })(), solito = uguali > 2 ? min(.65, uguali * .12) : 0; if (f.pt && (minac || lanci) && r() < I.para + solito) { const k = r(); if (k < .68) { c.sc = 1; this.modo = 'para'; this.mt = 14 + r() * 14; } else if (k < .88) L.premi(f, 'r', r() < .5 ? -1 : 1, 0); else L.premi(f, 'j'); return; }
    if (f.E.sd.contro && minac && r() < I.para * .5) { L.premi(f, 'x', 0, -1); return; }
    // chi è in scudo o sta fermo a parare si prende
    if (f.pt && st === 'scudo' && d < 52 * (f.E.presa || 1) && abs(dy) < 20 && r() < .3 + I.scelta * .5) { f.dir = sign(dx) || f.dir; L.premi(f, 'g'); return; } if (f.E.presa && f.pt && d < 60 && abs(dy) < 20 && r() < .22) { f.dir = sign(dx) || f.dir; L.premi(f, 'g'); return; }
    // si cerca il colpo che arriva
    const C = [], a = f.pt ? ['n1', 'f', 'u', 'dn', 'Sf', 'Su', 'Sd', 'sn', 'sf'] : ['an', 'af', 'ab', 'au', 'ad', 'sn'], larg = b.E.sp * b.E.s + 6, h = b.E.alto; for (const id of a) { const q = P[id], s = id === 'ab' ? -1 : 1, D = d * (f.pt ? 1 : s * sign(dx) * f.dir || 1), cop = f.pt ? 0 : (f.vx * sign(dx)) * q.m.a * .6; const dentro = f.pt || id !== 'an' ? (id === 'ab' ? -dx * f.dir : f.pt ? d : dx * f.dir) - cop : d; if (dentro > q.b + larg || dentro < q.a - larg || dy + h < q.c || dy > q.d) continue; const T = q.m.a + q.m.b + q.m.c, lento = q.m.a / 26, pr = !!q.m.pro; let v = (q.m.d || (pr ? q.m.pro.d * .55 : 5)) / (T * .055 + 1) + (b.pct > 75 && q.m.kg > .85 ? 5 + (b.pct - 75) * .05 : 0) - lento * (b.st === 'att' || b.st === 'male' || b.st === 'stordito' ? 0 : 2.6) * (b.pct > 90 ? .6 : 1); if (id[0] === 'S' && b.pct < 45) v -= 3; if (pr && d < 90) v -= 4; if (id === 'ad' && !this.sotto(L, f.x) && this.lv < 2) v -= 9; if (id === 'sf' && f.E.sf.mv && abs(f.x + sign(dx) * 170) > 250) v -= 6; for (const u of f.ultimi || []) if (u === id) v -= .9; if (q.m.mv) v -= 1.5; C.push([id, v + (r() - .5) * (9 - 7 * I.scelta)]); }
    C.sort((p, q) => q[1] - p[1]); if (C.length && r() < I.osa) { this.usa(L, C[0][0], dx); return; }
    // niente a portata: ci si avvicina, si gira attorno, si lancia da lontano
    if (f.pt && f.E.sn.pro && d > 140 && abs(dy) < 60 && r() < .34) { f.dir = sign(dx) || f.dir; this.usa(L, 'sn', dx); return; } if (f.E.sd.posa && f.pt && r() < .05) { L.premi(f, 'x', 0, -1); return; } this.modo = r() < .78 - (1 - I.osa) * .25 ? 'va' : r() < .5 ? 'gira' : 'fermo'; this.dir = r() < .5 ? -1 : 1; if (!this.sotto(L, x) && !b.pt) this.modo = r() < I.fuori ? 'va' : 'guardia';
  }
  usa(L, id, dx) {
    const f = this.f, s = sign(dx) || f.dir, k = this.r() < this.L.carica && f.E[id].carica || id[0] === 'S' && this.r() < this.L.carica; if (f.pt && f.st !== 'att') f.dir = s; f.cmd.x = f.cmd.y = 0; f.cmd.sc = 0; if (k) this.tieni = 20 + this.r() * 40; const T = { n1: ['a', 0, 0], f: ['a', s, 0], u: ['a', 0, 1], dn: ['a', 0, -1], Sf: ['S', s, 0], Su: ['S', 0, 1], Sd: ['S', 0, -1], an: ['a', 0, 0], af: ['a', f.dir, 0], ab: ['a', -f.dir, 0], au: ['a', 0, 1], ad: ['a', 0, -1], sn: ['x', 0, 0], sf: ['x', s, 0], sd: ['x', 0, -1] }[id]; L.premi(f, ...T); this.pr = max(this.pr, 6);
  }
  segue(L) {
    const f = this.f, c = f.cmd, b = this.b; if (!b || f.st === 'att') return; if (this.modo === 'para') { c.x = 0; c.sc = --this.mt > 0 ? 1 : 0; return; } c.sc = 0; let X = this.X, Y = this.Y; if (this.modo === 'oggetto') { X = this.og.x; Y = this.og.y; } if (this.modo === 'fermo') { c.x = 0; c.y = 0; return; } if (this.modo === 'guardia') X = clamp(b.x, -180, 180); if (this.modo === 'gira') X = f.x + this.dir * 80;
    const dx = X - f.x, dy = Y - f.y, d = abs(dx); c.x = d < 26 ? 0 : sign(dx) * (d < 60 ? .6 : 1); c.y = 0; // non si corre giù dal bordo
    if (f.pt && !this.sotto(L, f.x + sign(c.x) * (14 + abs(f.vx) * 5))) { const p = L.pp.find(q => q.c && q !== f.pt && (c.x > 0 ? q.x0 > f.x : q.x1 < f.x) && abs(q.x0 + q.x1 - 2 * f.x) < 700); if (p && this.modo === 'va') L.premi(f, 'j'); else c.x = 0; }
    if (f.pt && dy > 55 && d < 150 && this.r() < .09) L.premi(f, 'j'); if (!f.pt && f.vy < 0 && dy > 60 && f.salti && this.r() < .12) L.premi(f, 'j'); if (f.pt?.s && dy < -50 && d < 90 && this.r() < .2) c.y = -1; else if (!f.pt && f.vy < 0 && dy < -60 && this.r() < .2) c.y = -1; if (f.pt && abs(dy) < 40 && d < 170 && d > 70 && this.r() < .012 + .02 * this.L.osa) L.premi(f, 'j');
  }
}
// ---------- giocatori simulati per le prove
export const PROVE = {
  fermo: () => ({ pensa() { } }),
  // chi preme sempre e solo un tasto, andando verso l'altro
  martella: (f, s, k = 'a') => ({ pensa(L) { const b = L.F.find(o => o.sq !== f.sq && !o.fuori); f.cmd.x = b ? sign(b.x - f.x) : 0; if (L.t % 12 === 0) L.premi(f, k, f.cmd.x, 0); if (!f.pt && f.vy < -3 && L.t % 20 === 0) L.premi(f, 'j'); } }),
};
