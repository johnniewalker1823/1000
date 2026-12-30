// La lotta, a sessanta passi al secondo: niente disegno e niente orologio, così si prova a migliaia di partite con node.
// Un corpo è alto circa 100. Si colpisce con la forma disegnata: braccia, gambe e armi dello scheletro.
import { gesto, posaStato, scheletro, BASE } from './corpo.js';
import { ARENE } from './arene.js';
const { abs, min, max, sign, hypot, cos, sin, atan2, PI, round } = Math, clamp = (x, a, b) => x < a ? a : x > b ? b : x, G2R = PI / 180;
export const FUORI = { x: 560, su: 520, giu: -330 }, U = 3.6;
const FRENO = .051 * U, SCUDO = 50;
export const semi = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// quanto spinge un colpo: cresce con i danni presi, cala con il peso
export const spinta = (pct, d, peso, kb, kg) => ((pct / 10 + pct * d / 20) * (200 / (peso + 100)) * 1.4 + 18) * kg + kb;
// distanza fra due segmenti
function segseg(a, b, c, d) { const ps = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy, t = q ? clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q, 0, 1) : 0; return hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); }, o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); if (o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0) return 0; return min(ps(a, c, d), ps(b, c, d), ps(c, a, b), ps(d, a, b)); }
// le parti che colpiscono: coppie di punti dello scheletro
export function parti(J, m, E) {
  const k = J.k, r = (m.rr || 11) * k; switch (m.con) {
    case 'ma': return [[J.ga, J.ma, r]]; case 'mani': return [[J.ga, J.ma, r], [J.gb, J.mb, r]]; case 'arma': return J.ar ? [[J.ma, J.ar, r], [J.ga, J.ma, r * .8]] : [[J.ga, J.ma, r]]; case 'pa': return [[J.ka, J.pa, r]]; case 'pb': return [[J.kb, J.pb, r]];
    case 'gambe': case 'piedi': return [[J.ka, J.pa, r], [J.kb, J.pb, r]]; case 'testa': return [[J.sp, J.te, r]]; case 'corpo': return [[J.an, J.te, r]]; case 'coda': return J.co ? [[J.an, J.co, r]] : [[J.kb, J.pb, r]];
    case 'sfera': return [[J.an, J.sp, r]]; case 'fiato': return [[[J.te[0] + 22 * k, J.te[1] - 6 * k], [J.te[0] + 104 * k, J.te[1] - 20 * k], r]]; default: return [];
  }
}
export class Lotta {
  constructor({ chi, arena = 'piazza', seme = 1, oggetti = 0, pericoli = 1, tempo = 0 }) {
    this.r = semi(seme); this.t = 0; this.ev = []; this.pr = []; this.og = []; this.gelo = 0; this.A = ARENE[arena]; this.arena = arena; this.pp = this.A.p.map((p, i) => ({ ...p, i, bx: p.x0, by: p.y, w: p.x1 - p.x0, dx: 0, dy: 0, c: 1 })); this.pericoli = pericoli; this.oggetti = oggetti; this.st_ = {}; this.fine = null; this.lim = tempo * 60; this.F = [];
    const n = chi.length; chi.forEach((c, i) => this.F.push(this.nasce(c, i, n))); this.proxO = 420;
  }
  nasce(c, i, n) { const xs = this.A.via, x = n === 2 ? xs[i ? 3 : 0] : xs[i % 4]; const E = c.E, y = this.sotto(x, 400); return { E, i, sq: c.sq ?? i, li: c.li, vite: c.vite ?? 3, vita: c.vita || 0, vitaM: c.vita || 0, pct: c.pct || 0, x, y, vx: 0, vy: 0, kx: 0, ky: 0, dir: x > 0 ? -1 : 1, st: 'terra', t: 0, eta: i * 17, strada: 0, pt: this.pp.find(p => p.y === y && x >= p.x0 && x <= p.x1) || null, salti: E.salti, risal: 1, scudo: SCUDO, inv: 0, gel: 0, hs: 0, cmd: { x: 0, y: 0, sc: 0, at: 0, sa: 0 }, buf: [], colpiti: new Map(), ogg: null, tolti: 0, persi: 0, dati: 0, presi: 0, colpi: 0, fuori: false, storia: [] }; }
  sotto(x, da) { let y = -999; for (const p of this.pp) if (p.c && x >= p.x0 - 2 && x <= p.x1 + 2 && p.y <= da && p.y > y) y = p.y; return y; }
  dice(k, o) { this.ev.push({ k, ...o }); }
  // ---- comandi: a tocco, S scatto (dx,dy), x speciale, j salto, g presa, r schivata (dx)
  premi(f, a, dx = 0, dy = 0) { if (!f || f.fuori) return; f.buf.push({ a, dx, dy, t: 9 }); if (f.buf.length > 2) f.buf.shift(); }
  prende(f, ...k) { const i = f.buf.findIndex(b => k.includes(b.a)); return i < 0 ? null : f.buf.splice(i, 1)[0]; }
  va(f, s) { f.st = s; f.t = 0; if (s !== 'att') f.mv = null; if (s === 'terra' || s === 'atterra') { f.salti = f.E.salti; f.risal = 1; f.schA = 1; } }
  posa(f) { const E = f.E, B = { ...BASE, ...E.posa }; if (f.st === 'att' && f.mv) { const m = f.mv, p = gesto(m.g, f.t, m.a, m.b, m.c, B, m.giri || 0); if (m.al) { const u = f.t < m.a * .62 ? 1 : f.t < m.a + 2 ? 1 + (m.al - 1) * min(1, (f.t - m.a * .62) / (m.a * .38 + 1)) : f.t < m.a + m.b ? m.al : 1 + (m.al - 1) * max(0, 1 - (f.t - m.a - m.b) / 9); p.al = u; } if (m.wl) p.wl = f.t < m.a * .7 ? 1 : f.t < m.a + m.b ? 1 + (m.wl - 1) * min(1, (f.t - m.a * .7) / (m.a * .3 + 1)) : 1 + (m.wl - 1) * max(0, 1 - (f.t - m.a - m.b) / 10); if (f.car) p.x += sin(f.eta * 1.7) * .012; return p; } return posaStato(f); }
  ossa(f) { if (f.ju === this.t && f.jt === f.t) return f.J; f.ju = this.t; f.jt = f.t; const J = scheletro(f.E, this.posa(f)), d = f.mv?.inv ? -f.dir : f.dir; for (const n in J) if (J[n].length) J[n] = [f.x + J[n][0] * d, f.y + J[n][1]]; return f.J = J; }
  corpo(f) { const J = this.ossa(f), s = f.E.s; return [[J.an, J.te, (f.E.sp + 7) * s], [J.an, [(J.pa[0] + J.pb[0]) / 2, (J.pa[1] + J.pb[1]) / 2], (f.E.sp + 3) * s]]; }
  // ---- un passo
  passo() {
    this.ev.length = 0; if (this.fine) this.fine.t++; if (this.gelo > 0) { this.gelo--; return; } this.t++;
    for (const p of this.pp) if (p.m) { const x = p.bx + sin(this.t * p.m[2] / 60) * p.m[0], y = p.by + sin(this.t * p.m[2] / 60 + (p.m[3] || 0)) * p.m[1]; p.dx = x - p.x0; p.dy = y - p.y; p.x0 = x; p.x1 = x + p.w; p.y = y; }
    if (this.A.passo) this.A.passo(this);
    for (const f of this.F) if (!f.fuori) { for (const b of f.buf) b.t--; f.buf = f.buf.filter(b => b.t > 0); if (f.gel > 0) { f.gel--; continue; } this.uno(f); }
    this.scosta(); this.colpi(); this.proiettili(); if (this.oggetti) this.nuovoOggetto(); this.cose(); for (const f of this.F) if (!f.fuori && !['attesa'].includes(f.st)) { if (abs(f.x) > FUORI.x || f.y < FUORI.giu || f.y > FUORI.su && f.ky > 3) this.cade(f); }
    for (const f of this.F) { f.storia.push([f.x, f.y, f.st, f.t, f.mv, f.vx + f.kx, f.vy + f.ky]); if (f.storia.length > 34) f.storia.shift(); }
    if (this.lim && this.t >= this.lim && !this.fine) this.tempoScaduto(); if (this.t % 6 === 0) for (const f of this.F) if (f.st !== 'scudo' && f.scudo < SCUDO) f.scudo = min(SCUDO, f.scudo + .75);
  }
  tempoScaduto() { const T = {}; for (const f of this.F) T[f.sq] = (T[f.sq] || 0) + f.vite * 1000 - f.pct; this.fine = { sq: +Object.entries(T).sort((a, b) => b[1] - a[1])[0][0], t: 0, tempo: 1 }; }
  cade(f) {
    f.vite--; f.persi++; const da = f.dato && this.t - f.datoT < 480 ? f.dato : null; if (da && da.sq !== f.sq) da.tolti++; this.dice('fuori', { f, x: clamp(f.x, -FUORI.x, FUORI.x), y: clamp(f.y, FUORI.giu, FUORI.su), da }); this.molla(f); if (f.ogg) f.ogg = null;
    f.pct = 0; f.kx = f.ky = f.vx = f.vy = 0; f.hs = 0; f.dato = null; f.gela = 0; if (f.vita) f.vita = 0; if (f.vite > 0) { f.x = [0, -90, 90, 0][f.i % 4]; f.y = 330; f.pt = null; this.va(f, 'attesa'); f.inv = 260; f.scudo = SCUDO; } else { f.fuori = true; f.st = 'fuori'; } this.vinto();
  }
  vinto() { if (this.fine || this.libero) return; const S = [...new Set(this.F.filter(f => !f.fuori).map(f => f.sq))]; if (S.length < 2) { this.fine = { sq: S[0] ?? -1, t: 0 }; for (const f of this.F) if (!f.fuori) f.buf = []; } }
  molla(f) { if (f.tiene) { const v = f.tiene; f.tiene = null; if (v.st === 'preso') this.va(v, 'aria'); } if (f.daChi) { const a = f.daChi; f.daChi = null; if (a.tiene === f) { a.tiene = null; this.va(a, a.pt ? 'terra' : 'aria'); } } }
  salta(f, v, doppio) { f.vy = v; f.pt = null; f.vx = clamp(f.vx + f.cmd.x * 1.2, -f.E.aria, f.E.aria); if (doppio) { f.vx = f.cmd.x * f.E.aria * .85; f.capr = 22; f.salti--; } this.va(f, 'aria'); f.pieno = 1; this.dice(doppio ? 'salto2' : 'salto', { f }); }
  parte(f, m) { if (!m) return; f.st = 'att'; f.t = 0; f.mv = m; f.car = 0; f.cari = 0; f.colpiti.clear(); f.fatto = 0; f.tx = 0; if (m.con !== '') f.colpi++; if (m.id === 'su') f.risal = 0; if (m.annuncia) this.dice('annuncia', { f }); if (m.dietro && f.pt) f.dir = -f.dir; }
  // che colpo esce da una richiesta
  scelta(f, b) {
    const E = f.E, c = f.cmd, chiaro = b.dx || b.dy, dx = chiaro ? b.dx : abs(c.x) > .35 ? c.x : 0, dy = chiaro ? b.dy : abs(c.y) > .45 ? c.y : 0, oriz = abs(dx) >= abs(dy);
    if (b.a === 'x') { if (dy > .4 && dy >= abs(dx) * .7) return f.risal ? (abs(c.x) > .3 && (f.dir = sign(c.x)), E.su) : null; if (dy < -.5 && !oriz) return E.sd; if (dx) { f.dir = sign(dx); return E.sf; } return E.sn; }
    if (f.pt) { if (b.a === 'S') { if (oriz) { f.dir = sign(dx) || f.dir; return E.Sf; } return dy > 0 ? E.Su : E.Sd; } if (dx && oriz) { f.dir = sign(dx); return E.f; } return dy > .5 ? E.u : dy < -.5 ? E.dn : E.n1; }
    if (dx && oriz) return sign(dx) === f.dir ? E.af : E.ab; return dy > .5 ? E.au : dy < -.5 ? E.ad : E.an;
  }
  attacca(f) {
    let b; if (f.st !== 'att' && (b = this.prende(f, 'g'))) { if (f.pt) { this.parte(f, PRESA); return true; } b.a = 'a'; } b ||= this.prende(f, 'a', 'S', 'x'); if (!b) return false;
    if (f.ogg && b.a !== 'x') { this.lancia(f, b); return true; } if (b.a === 'a' && f.pt && !f.ogg) { const o = this.og.find(o => !o.via && !o.volo && abs(o.x - f.x) < 46 && abs(o.y - f.y) < 50); if (o) { this.raccoglie(f, o); return true; } }
    const m = this.scelta(f, b); if (!m) return false; if (m.id === 'su') f.vy = 0; this.parte(f, m); return true;
  }
  uno(f) {
    const E = f.E, c = f.cmd, acqua = this.st_.acqua !== undefined && f.y + 40 < this.st_.acqua; f.t++; f.eta++; if (f.inv > 0) f.inv--; if (f.capr > 0) f.capr--; const y0 = f.y, x0 = f.x; f.acqua = acqua; const lento = acqua ? .72 : 1;
    switch (f.st) {
      case 'terra': case 'giu': {
        if (c.sc && f.scudo > 6) { this.va(f, 'scudo'); break; } if (this.prende(f, 'j')) { this.salta(f, E.v1 * (acqua ? .85 : 1)); break; } if (this.attacca(f)) break; const r = this.prende(f, 'r'); if (r) { f.versoS = sign(r.dx) || -f.dir; this.va(f, r.dx ? 'schiva' : 'scarto'); break; }
        if (c.y < -.6 && abs(c.x) < .5) { if (f.pt?.s && f.t > 3 && c.y < -.8 && f.st === 'terra') { f.pt = null; f.y -= 6; f.cala = 14; this.va(f, 'aria'); break; } if (f.st !== 'giu') f.st = 'giu', f.t = 0; f.vx *= .75; break; } if (f.st === 'giu') { f.st = 'terra'; f.t = 0; }
        const v = abs(c.x) < .16 ? 0 : c.x * E.vel * lento; if (v) { if (sign(v) !== f.dir) { if (abs(f.vx) > 3) this.dice('polvere', { x: f.x, y: f.y, d: f.dir }); f.dir = sign(v); } f.vx += clamp(v - f.vx, -E.acc * 1.4, E.acc * 1.4); if (abs(f.vx) < 1.2) f.vx = sign(v) * 1.2; } else f.vx = abs(f.vx) < .4 ? 0 : f.vx * .78; break;
      }
      case 'atterra': f.vx *= .82; if (f.t >= (f.dura || 4)) this.va(f, 'terra'); break;
      case 'aria': case 'sfinito': {
        this.vola(f, 1, acqua); if (f.st === 'sfinito') break; if (f.pieno && !c.sa && f.t > 1 && f.t < 9 && f.vy > 4) { f.vy *= .55; f.pieno = 0; }
        if (this.salti(f, acqua)) break; const r = this.prende(f, 'r') || (c.sc && !f.scP ? { dx: c.x, dy: c.y } : null); if (r && f.schA && f.t > 2) { f.schA = 0; const q = hypot(r.dx, r.dy || c.y) || 1; f.vx = abs(r.dx) > .2 ? r.dx / q * 7.4 : 0; f.vy = (r.dy || c.y) > .3 ? 6.4 : (r.dy || c.y) < -.3 ? -6 : max(f.vy, 1.2); f.y0a = 1; this.va(f, 'schiva'); break; } this.attacca(f); break;
      }
      case 'schiva': f.inv = f.t > 2 && f.t < 19 ? 2 : f.inv; if (f.y0a) { f.vx *= .93; f.vy = f.t < 14 ? f.vy * .9 : f.vy - E.gr * .7; if (f.t > 27) { f.y0a = 0; this.va(f, 'aria'); } } else { f.vx = f.t < 22 ? f.versoS * 7.2 : f.vx * .6; if (f.t > 27) { f.vx = 0; this.va(f, 'terra'); } } break;
      case 'scarto': f.vx = 0; f.inv = f.t > 2 && f.t < 17 ? 2 : f.inv; if (f.t > 22) this.va(f, 'terra'); break;
      case 'scudo': {
        f.vx *= .84; f.scudo -= .16; if (f.stun > 0) { f.stun--; break; } if (f.scudo <= 0) { this.rompe(f); break; } const r = this.prende(f, 'r'); if (r) { f.versoS = sign(r.dx) || -f.dir; this.va(f, r.dx ? 'schiva' : 'scarto'); break; } if (this.prende(f, 'j')) { this.salta(f, E.v1); break; }
        const b = this.prende(f, 'a', 'g', 'S'); if (b) { this.parte(f, PRESA); break; } if (!c.sc && f.t > 6) this.va(f, 'terra'); break;
      }
      case 'stordito': f.vx *= .85; if (f.t > (f.dura || 130)) { f.scudo = 30; this.va(f, 'terra'); } if (f.buf.length) { f.buf = []; f.t += 3; } break;
      case 'att': this.colpo(f, acqua); break;
      case 'male': {
        if (!f.pt) { f.vy = max(-E.cad, f.vy - E.gr * .82); f.vx *= .98; f.vx += c.x * .06; } else f.vx *= .8; f.giraV = (f.giraV || 0) + (f.forte ? hypot(f.kx, f.ky) * .022 * -sign(f.kx || 1) * f.dir : 0); if (f.t >= f.hs) { if (f.pt) this.va(f, 'terra'); else { f.giraV = 0; this.va(f, 'aria'); f.t = 3; } } break;
      }
      case 'gelato': f.giraV = 0; f.vx *= .96; if (!f.pt) f.vy = max(-E.cad * .8, f.vy - E.gr); if (f.buf.length) { f.t += 5; f.buf = []; this.dice('crepa', { f }); } if (f.t > f.dura) { f.inv = 24; this.dice('rompeghiaccio', { f }); this.va(f, f.pt ? 'terra' : 'aria'); } break;
      case 'steso': f.vx *= .85; if (f.t > 6 && (c.x || c.y || f.buf.length || c.sc) || f.t > 50) { if (abs(c.x) > .4) { f.versoS = sign(c.x); this.va(f, 'schiva'); } else { f.inv = 16; f.dura = 10; this.va(f, 'atterra'); } } break;
      case 'bordo': {
        const L = f.bordo, p = L.p; f.x = L.l < 0 ? p.x0 - 14 : p.x1 + 14; f.y = p.y - f.E.alto * .86; f.vx = f.vy = f.kx = f.ky = 0; if (!p.c || f.t > 260) { this.lascia(f); break; } if (f.t < 9) break;
        if (this.prende(f, 'j') || c.y > .6) { f.y = p.y - 30; f.x += L.l * -2; f.bordo = null; f.nog = 24; this.salta(f, E.v1); f.inv = 14; f.salti = E.salti; f.risal = 1; } else if (this.prende(f, 'a', 'S', 'x', 'g')) { this.sali(f); f.attS = 1; } else if (c.x * -L.l > .4 || c.sc) this.sali(f); else if (c.y < -.6 || c.x * -L.l < -.6 && f.t > 14) this.lascia(f); break;
      }
      case 'sale': { const L = f.bordo; if (!L) { this.va(f, 'aria'); break; } const u = f.t / 22, p = L.p; f.x = (L.l < 0 ? p.x0 : p.x1) + L.l * 14 * (1 - u) - L.l * 26 * u; f.y = p.y - f.E.alto * .86 * max(0, 1 - u * 1.5); f.inv = 3; if (f.t >= 22) { f.y = p.y; f.pt = p; f.bordo = null; this.va(f, 'terra'); if (f.attS) { f.attS = 0; this.parte(f, E.f); } } break; }
      case 'tiene': {
        const v = f.tiene; f.vx *= .7; if (!v || v.st !== 'preso') { f.tiene = null; this.va(f, 'terra'); break; } v.x = f.x + f.dir * (f.E.sp + v.E.sp + 16) * f.E.s; v.y = f.y + 4; v.dir = -f.dir; if (this.prende(f, 'a', 'g')) { if (!(f.pug > 0)) { this.danno(v, 1.5, f); f.pug = 9; this.dice('colpo', { x: v.x, y: v.y + 60, f, v, d: 1, c: 'pugno' }); } } if (f.pug > 0) f.pug--;
        const b = this.prende(f, 'S'), dx = b?.dx || c.x, dy = b?.dy || c.y; if (f.t > 7 && (abs(dx) > .55 || abs(dy) > .6 || b) || f.t > 58 + v.pct * .35) this.scaglia(f, v, dx, dy); break;
      }
      case 'preso': f.vx = f.vy = f.kx = f.ky = 0; if (!f.daChi || f.daChi.tiene !== f) this.va(f, 'aria'); break;
      case 'attesa': f.y = max(235, 330 - f.t * 1.4); f.inv = 90; f.pt = null; if (f.t > 40 && (abs(c.x) > .4 || c.y < -.4 || f.buf.length) || f.t > 230) { f.inv = 110; f.vy = 0; this.va(f, 'aria'); f.t = 9; f.salti = E.salti; f.risal = 1; } return;
    }
    f.scP = c.sc; if (['bordo', 'sale', 'preso', 'attesa'].includes(f.st)) return; if (acqua && !f.pt) { f.vy += E.gr * 1.05; f.vy = clamp(f.vy, -2.6, 9); if (f.st !== 'male') f.risal = 1; f.salti = max(f.salti, 1); if (f.st === 'sfinito') this.va(f, 'aria'); }
    // la spinta si consuma da sola
    const K = hypot(f.kx, f.ky); if (K) { const q = max(0, K - FRENO * (f.pt ? 2.4 : 1)) / K; f.kx *= q; f.ky *= q; } f.x += f.vx + f.kx + (this.st_.vento || 0) * (f.pt ? .35 : 1); if (!f.pt) f.y += f.vy + f.ky; f.strada += (f.vx) * f.dir; if (E.grande) { const p = this.pp[0]; f.x = clamp(f.x, p.x0 + 40, p.x1 - 40); } this.terreno(f, x0, y0);
  }
  vola(f, k, acqua) { const E = f.E, c = f.cmd; if (c.y < -.6 && f.vy < 1 && !acqua) f.vy = max(-E.cad * 1.45, f.vy - E.gr * 1.6); else f.vy = max(-E.cad * (f.st === 'sfinito' ? .9 : 1), f.vy - E.gr); if (abs(c.x) > .16) f.vx = clamp(f.vx + c.x * E.ac * k, -max(E.aria, abs(f.vx) - .1), max(E.aria, abs(f.vx) - .1)); else f.vx *= .985; if (abs(f.vx) > E.aria) f.vx *= .97; if (f.cala > 0) f.cala--; if (f.nog > 0) f.nog--; }
  salti(f, acqua) { if (!f.buf.some(b => b.a === 'j')) return false; if (f.salti > 0) { this.prende(f, 'j'); if (abs(f.cmd.x) > .3) f.dir = sign(f.cmd.x); this.salta(f, f.E.v2 * (acqua ? .85 : 1), 1); return true; } return false; }
  lascia(f) { f.bordo = null; f.nog = 30; f.vy = -1; this.va(f, 'aria'); f.t = 9; }
  sali(f) { this.va(f, 'sale'); }
  rompe(f) { f.scudo = 0; f.dura = 130; f.vy = 7; f.pt = null; f.stun = 0; this.dice('rotto', { f }); this.va(f, 'stordito'); }
  colpo(f, acqua) {
    const m = f.mv, E = f.E, c = f.cmd, T = m.a + m.b + m.c, si = f.t > m.a && f.t <= m.a + m.b, forte = m.id?.[0] === 'S', aria = !f.pt;
    // tenuto premuto si carica
    if ((forte || m.carica) && c.at && f.t === Math.ceil(m.a * .6) && f.car < 60 && !m.annuncia) { f.car++; f.t--; if (f.car === 1) this.dice('carica', { f }); if (f.car === 60) this.dice('pieno', { f }); }
    if (m.contro && f.t >= m.a && f.t < m.a + m.b) f.attende = 1; else f.attende = 0;
    if (aria && !m.salta) { if (m.getto && si) { if (!c.at && !c.sa && f.t > m.a + 14 && f.li === undefined && f.tx++ > 3) f.t = m.a + m.b; f.vy = min(m.getto[1], f.vy + m.getto[0] + E.gr * .4); f.vx = clamp(f.vx + c.x * .4, -5.2, 5.2); } else if (m.tuffo && si) { f.vx = m.tuffo[0] * f.dir; f.vy = m.tuffo[1]; if (f.t === m.a + m.b) f.t--, f.tx++ > 70 && (f.t = T); } else if (m.su && f.t > m.a) this.vola(f, .5, acqua); else if (m.id === 'su') { f.vy *= .8; f.vx *= .85; } else this.vola(f, .75, acqua); } else if (!aria) { if (m.corre && si) f.vx = m.mv[0] * f.dir; else f.vx *= si && m.mv ? .97 : .84; }
    if (f.t === 1 && m.hop && !aria) { f.pt = null; f.vy = m.hop; }
    if (f.t === m.a + 1) {
      if (m.su) { f.pt = null; f.vy = m.su[1]; f.vx = f.dir * m.su[0] * (abs(c.x) > .2 ? 1 : .35); this.dice('su', { f }); } if (m.getto) { f.pt = null; f.vy = max(f.vy, 3); } if (m.mv) { f.vx = m.mv[0] * f.dir; if (aria && !m.corre) f.vy = max(f.vy, 1.2); } if (m.salta) this.sparisce(f, m); if (m.pro) this.tira(f, m.pro, 1); if (m.posa) this.tira(f, m.posa); if (m.lascia) this.tira(f, m.lascia); this.dice(m.con || m.pro ? 'fendente' : 'gesto', { f, m }); if (m.onda && !m.tuffo) this.onda(f, m);
    }
    if (m.salta) { f.vx = f.vy = 0; if (f.t < m.a) f.inv = max(f.inv, f.t > 5 ? 2 : 0); }
    if (m.dopoSu && f.t === m.a + 3 && f.pt) { f.pt = null; f.vy = m.dopoSu; f.vx = f.dir * 2.4; } if (m.gir && f.t === m.a + m.b) f.dir = f.colpiti.size ? -f.dir : f.dir;
    if (m.presa && f.t > m.a && f.t <= m.a + m.b && !f.tiene) this.afferra(f, m); if (m.rifl && si) for (const p of this.pr) if (p.da !== f && p.da.sq !== f.sq && hypot(p.x - f.x, p.y - f.y - 50) < 92) { p.da = f; p.vx *= -1.3; p.d *= 1.3; p.t = 0; p.visti?.clear?.(); this.dice('riflette', { x: p.x, y: p.y }); }
    if (f.t >= T) { f.car = 0; if (f.pt) this.va(f, 'terra'); else { const s = m.id === 'su' && !m.libero; this.va(f, s ? 'sfinito' : 'aria'); f.t = 9; } } else if (f.t > m.a + m.b + m.c * .72 && f.colpiti.size && f.pt && !forte && m.id !== 'sf') { if (f.buf.some(b => 'aSxjg'.includes(b.a))) { this.va(f, 'terra'); } }
  }
  sparisce(f, m) { let dx = f.cmd.x, dy = f.cmd.y; const q = hypot(dx, dy); if (q < .3) { dx = 0; dy = 1; } else { dx /= q; dy /= q; } this.dice('fumo', { x: f.x, y: f.y + 45 }); f.pt = null; const y0 = f.y; f.x += dx * m.salta; f.y += dy * m.salta; for (const p of this.pp) if (p.c && !p.s && f.x > p.x0 && f.x < p.x1 && f.y < p.y && f.y > p.y - (p.h || 80)) { if (y0 >= p.y - 5) f.y = p.y; else f.x = f.x < (p.x0 + p.x1) / 2 ? p.x0 - 14 : p.x1 + 14; } this.dice('fumo', { x: f.x, y: f.y + 45 }); }
  onda(f, m) { for (const d of [1, -1]) { const p = this.tira(f, m.onda); p.vx = m.onda.v[0] * d; p.x = f.x + d * 24 * f.E.s; p.y = f.y + p.r * .8; } this.dice('botta', { x: f.x, y: f.y, f }); }
  tira(f, P, mano) { const J = this.ossa(f), q = f.car ? 1 + f.car / 60 * 1.5 : 1, p = { ...P, da: f, x: f.x + f.dir * (mano ? 34 : P.trappola ? 30 : 0) * f.E.s, y: mano ? J.ma[1] : f.y + (P.trappola ? 20 : P.r), vx: P.v[0] * f.dir * (f.car ? 1 + f.car / 180 : 1), vy: P.v[1], g: P.g, d: P.d * q, r: P.r * (1 + (q - 1) * .55), kb: P.kb * (1 + (q - 1) * .4), t: 0, dir: f.dir, visti: new Map() }; if (P.trappola) for (const o of this.pr) if (o.k === P.k && o.da === f) o.vita = 0; this.pr.push(p); return p; }
  // ---- terra, bordi, piattaforme
  terreno(f, x0, y0) {
    const vy = f.vy + f.ky; if (f.pt) { const p = f.pt; f.x += p.dx; f.y = p.y; if (!p.c || f.x < p.x0 - 3 || f.x > p.x1 + 3) { const L = f.st; if (p.c && ['scudo', 'scarto', 'tiene', 'atterra', 'schiva'].includes(L) || p.c && L === 'att' && !f.mv.corre && !f.mv.mv && abs(f.kx) < 1) { f.x = clamp(f.x, p.x0 - 2, p.x1 + 2); f.vx = 0; return; } f.pt = null; f.vy = 0; if (['terra', 'giu', 'schiva', 'scarto'].includes(L)) { this.va(f, 'aria'); f.t = 9; f.pieno = 0; f.vx = clamp(f.vx, -f.E.aria, f.E.aria); } else if (L === 'att' && f.mv.con && (f.mv.corre || f.mv.id?.[0] !== 's')) { this.va(f, 'aria'); f.t = 9; f.vx = clamp(f.vx, -f.E.aria, f.E.aria); } else if (L === 'steso') this.va(f, 'aria'); } return; }
    for (const p of this.pp) if (p.c) {
      const h = p.h || 80; if (f.x > p.x0 - 5 && f.x < p.x1 + 5 && y0 >= p.y - 2 - max(0, p.dy) && f.y <= p.y && vy <= p.dy + .01) { if (p.s && (f.cala > 0 || f.cmd.y < -.7 && ['aria', 'sfinito'].includes(f.st))) continue; this.tocca(f, p); return; }
      if (!p.s && f.y < p.y - 3 && f.y + f.E.alto * .8 > p.y - h) { const w = f.E.sp * f.E.s; if (f.x > p.x0 - w && f.x < p.x1 + w) { if (x0 <= p.x0 - w + 1) f.x = p.x0 - w, f.kx = -f.kx * .5; else if (x0 >= p.x1 + w - 1) f.x = p.x1 + w, f.kx = -f.kx * .5; else if (vy > 0 && y0 + f.E.alto * .8 <= p.y - h + 8) { f.y = p.y - h - f.E.alto * .8; f.vy = min(0, f.vy); f.ky = 0; } else f.x += f.x < (p.x0 + p.x1) / 2 ? -4 : 4; } }
      // ci si aggrappa al bordo cadendo, o mentre si risale
      if (!p.s && !f.E.grande && !(f.nog > 0) && ['aria', 'sfinito', 'att'].includes(f.st) && (f.st !== 'att' || f.mv.id === 'su' && f.t > f.mv.a + 3) && f.cmd.y > -.6 && (vy < 1.5 || f.st === 'att')) for (const l of [-1, 1]) { const X = l < 0 ? p.x0 : p.x1, dx = (f.x - X) * l, dy = p.y - (f.y + f.E.alto * .86); if (dx > -4 && dx < 50 && dy > -28 && dy < 44) { const o = this.F.find(g => g.st === 'bordo' && g.bordo?.p === p && g.bordo.l === l); if (o) { if (o.t < 20) continue; this.lascia(o); } f.bordo = { p, l }; f.dir = -l; f.inv = f.bordi_ === undefined || this.t - f.bordi_ > 150 ? 32 : 0; f.bordi_ = this.t; f.salti = f.E.salti; f.risal = 1; f.schA = 1; f.pt = null; this.dice('bordo', { f }); this.va(f, 'bordo'); return; } }
    }
  }
  tocca(f, p) {
    f.y = p.y; f.pt = p; const v = f.vy + f.ky; if (p.crolla && !p.cr) p.cr = 1; if (f.st === 'male' && f.forte && hypot(f.kx, f.ky) > 6.5 && f.ky < -2) { f.ky = -f.ky * .7; f.vy = 0; f.pt = null; f.y += 2; this.dice('botta', { x: f.x, y: f.y, f }); return; }
    f.vy = 0; f.ky = 0; f.cala = 0; if (f.st === 'male') { if (f.forte) { this.va(f, 'steso'); this.dice('botta', { x: f.x, y: f.y, f }); } return; } if (f.st === 'gelato' || f.st === 'stordito') return;
    if (f.st === 'att') { const m = f.mv; if (m.tuffo) { this.dice('botta', { x: f.x, y: f.y, f }); if (m.onda) this.onda(f, m); f.t = max(f.t, m.a + m.b + 1); f.vx = 0; return; } if (m.su || m.getto) { if (f.t > m.a + 8) { f.dura = 10; this.va(f, 'atterra'); } return; } if (m.id?.[0] === 'a') { const L = f.t > m.a * .5 && f.t < m.a + m.b + m.c * .7; f.dura = L ? round(5 + m.d * .5) : 4; this.va(f, 'atterra'); } return; }
    if (f.st === 'schiva') { f.y0a = 0; f.dura = 9; this.va(f, 'atterra'); f.vx *= .8; return; } f.dura = f.st === 'sfinito' ? 16 : v < -9 ? 5 : 3; this.va(f, 'atterra'); this.dice('atterra', { f, v });
  }
  // ---- colpi, parate, prese
  danno(v, d, da) { v.presi += d; if (da) { da.dati += d; if (da.sq !== v.sq) { v.dato = da; v.datoT = this.t; } } if (v.vita > 0) { v.vita = max(0, v.vita - d); if (!v.vita && !this.fine) { v.vite = 0; v.fuori = true; this.molla(v); this.dice('crolla', { f: v }); this.vinto(); } } else v.pct = min(999, v.pct + d); }
  // i corpi hanno un ingombro: chi sta a terra uno dentro l'altro viene scostato piano, senza spingere nessuno giù dal bordo
  scosta() {
    const T = ['terra', 'atterra', 'scudo', 'att']; for (let i = 0; i < this.F.length; i++) for (let j = i + 1; j < this.F.length; j++) { const a = this.F[i], b = this.F[j]; if (a.fuori || b.fuori || !a.pt || a.pt !== b.pt || !T.includes(a.st) || !T.includes(b.st) || a.mv?.mv?.[0] || b.mv?.mv?.[0] || a.gel > 0 || b.gel > 0) continue; const D = (a.E.sp * a.E.s + b.E.sp * b.E.s) * 1.5, d = b.x - a.x; if (abs(d) >= D) continue; const q = (d || 1) > 0 ? 1 : -1, u = min(1.5, (D - abs(d)) * .16 + .2); for (const [f, v] of [[a, -q], [b, q]]) { if (f.E.grande) continue; const x = f.x + v * u; if (x > f.pt.x0 + 6 && x < f.pt.x1 - 6) f.x = x; } }
  }
  colpi() {
    for (const a of this.F) { const m = a.mv; if (a.fuori || a.st !== 'att' || !m || !m.con || m.presa || a.gel > 0 || a.t <= m.a || a.t > m.a + m.b) continue; const P = parti(this.ossa(a), m, a.E); if (!P.length) continue;
      const giro = m.multi ? Math.floor((a.t - m.a - 1) / m.multi) : 0, ult = m.multi && m.ult && a.t + m.multi > m.a + m.b;
      for (const v of this.F) { if (v === a || v.fuori || v.sq === a.sq || a.colpiti.get(v) === giro || v.st === 'preso' && a.tiene !== v && v.daChi?.sq !== a.sq || v.st === 'attesa') continue; const C = this.corpo(v); let h = null; for (const [p, q, r] of P) for (const [x, y, s] of C) if (!h && segseg(p, q, x, y) < r + s) h = [(q[0] + (x[0] + y[0]) / 2) / 2, (q[1] + (x[1] + y[1]) / 2) / 2]; if (!h) continue; a.colpiti.set(v, giro); if (v.inv > 0) { this.dice('schivato', { f: v }); continue; }
        const q = 1 + (a.car || 0) / 60 * (m.carica ? 1 : .42), M = ult ? { ...m, ...m.ult } : m, usura = this.usura(a, m); this.ferisce(a, v, { ...M, d: M.d * q * usura }, h, m.spinge && sign(v.x - a.x)); if (v.st === 'fuori') return; }
      if (m.con !== 'fiato') for (const o of this.og) if (o.k === 'barile' && !o.via) { for (const [p, q, r] of P) if (segseg(p, q, [o.x, o.y + 10], [o.x, o.y + 40]) < r + 18) { this.scoppia(o, a); break; } } this.bersagli?.(a, P);
    }
  }
  // ripetere sempre lo stesso colpo lo indebolisce
  usura(a, m) { const L = a.ultimi ||= [], n = L.filter(x => x === m.id).length; if (a.usT !== this.t && a.colpiti.size === 1) { a.usT = this.t; L.push(m.id); if (L.length > 7) L.shift(); } return max(.45, 1.05 - n * .1); }
  ferisce(a, v, m, h, verso, pro) {
    const dir = verso || (pro ? sign(pro.vx) || (v.x > pro.x ? 1 : -1) : m.multi || m.con === 'sfera' || m.giri ? sign(v.x - a.x) || a.dir : m.dietro ? a.dir : a.dir);
    if (v.attende && !pro) { this.dice('risponde', { f: v, x: h[0], y: h[1] }); v.dir = sign(a.x - v.x) || v.dir; v.inv = 20; const d = clamp(m.d * 1.35, 8, 26); a.gel = 16; this.gelo = 9; this.parte(v, { ...v.E.f, d, kb: 34, kg: .85, an: 42, id: 'rs', a: 3, b: 6, c: 14 }); return; }
    if (v.st === 'scudo' || v.st === 'stordito' && 0) { v.scudo -= m.d * 1.15; v.stun = round(m.d * .7 + 4); v.vx = dir * min(7, 1.5 + m.d * .28); if (!pro) a.vx -= dir * 1.2; a.gel = pro ? 0 : 4; v.gel = 4; this.dice('parata', { x: h[0], y: h[1], f: v }); if (v.scudo <= 0) this.rompe(v); return; }
    if (m.gela && !(v.gelT > this.t)) { this.danno(v, m.d, a); if (v.fuori) return; this.molla(v); v.gelT = this.t + 260; v.dura = m.gela + v.pct * .28; v.vx = dir * 1.5; v.vy = v.pt ? 0 : 2; v.kx = v.ky = 0; this.va(v, 'gelato'); this.dice('colpo', { x: h[0], y: h[1], f: a, v, d: 5, c: 'gelo' }); return; }
    if (v.st === 'gelato') this.dice('rompeghiaccio', { f: v }); this.danno(v, m.d, a); if (v.fuori) { this.dice('colpo', { x: h[0], y: h[1], f: a, v, d: m.d, c: m.ef || m.con, forte: 1 }); return; }
    const lag = min(m.multi ? 3 : 13, round(m.d * .42 + 3)); if (!pro) a.gel = lag; v.gel = lag; let kb = spinta(v.pct, m.d, v.E.peso, m.kb, m.kg); const duro = v.st === 'att' && v.mv.armi && v.t > v.mv.a * .35 && v.t < v.mv.a + v.mv.b && kb < 120 || v.E.grande && kb < 1e9;
    this.dice('colpo', { x: h[0], y: h[1], f: a, v, d: m.d, c: m.ef || m.con, forte: kb > 85, kb }); if (duro) return; this.molla(v); if (v.st === 'bordo' || v.st === 'sale') v.bordo = null; if (v.ogg && m.d > 8) this.perde(v);
    // chi vola può piegare la traiettoria con la leva
    let an = m.an < 0 && v.pt ? (kb > 80 ? 80 : 60) : m.an, A = an * G2R, vx = cos(A) * dir, vy = sin(A); const px = -vy, py = vx, D = v.cmd.x * px + v.cmd.y * py; A = atan2(vy, vx) + clamp(D, -1, 1) * 18 * G2R; const s = kb * .03 * U; v.vx = 0; v.vy = 0; v.kx = cos(A) * s; v.ky = sin(A) * s; if (v.pt && v.ky > 1.2) v.pt = null; else if (v.pt) v.ky = 0;
    v.dir = -dir; v.forte = kb > 72 ? 1 : 0; v.giraV = 0; v.hs = round(kb * (m.multi && !v.forte ? .3 : .4)); this.va(v, 'male'); v.y0a = 0; if (kb > 135) this.gelo = 5;
    // il colpo che chiude la partita: si vede arrivare
    if (kb > 105 && v.vite === 1 && !this.libero && this.F.filter(f => !f.fuori && f.sq !== a.sq).length === 1) { const tx = (FUORI.x - abs(v.x)) * 2 * FRENO, ty = (FUORI.su - v.y) * 2 * FRENO; if (v.kx * v.kx > tx * .95 && sign(v.kx) === sign(v.x + v.kx * 9) || v.ky > 0 && v.ky * v.ky > ty * 1.5) { this.gelo = 26; this.dice('finale', { x: h[0], y: h[1], v }); } }
  }
  afferra(f, m) { const J = this.ossa(f), k = f.E.presa || 1, x = f.x + f.dir * 40 * f.E.s * k; for (const v of this.F) { if (v === f || v.fuori || v.sq === f.sq || v.inv > 0 || v.E.grande || ['preso', 'attesa', 'bordo', 'sale', 'steso', 'male', 'gelato'].includes(v.st) || !v.pt) continue; if ((v.x - f.x) * f.dir > -8 && abs(v.x - x) < 28 * k + v.E.sp && abs(v.y - f.y) < 34) { this.molla(v); f.tiene = v; v.daChi = f; v.pt = null; this.va(v, 'preso'); v.kx = v.ky = v.vx = v.vy = 0; this.va(f, 'tiene'); f.gel = v.gel = 4; this.dice('presa', { f, v, x: v.x, y: v.y + 60 }); return; } } }
  scaglia(f, v, dx, dy) { f.tiene = null; v.daChi = null; const s = abs(dx) >= abs(dy) ? sign(dx || f.dir) : 0, k = f.E.presa ? 1.35 : 1, m = s ? { d: 9 * k, kb: 46, kg: .62 * k, an: s === f.dir ? 40 : 46 } : dy > 0 ? { d: 7 * k, kb: 50, kg: .56 * k, an: 86 } : { d: 6 * k, kb: 44, kg: .34, an: 72 }; if (s) f.dir = s; v.x = f.x + f.dir * 28; v.y = f.y + 12; v.pt = null; v.inv = 0; this.parte(f, { ...TIRO, g: s ? 'scaglia' : dy > 0 ? 'montante' : 'pesante' }); this.va(v, 'aria'); this.ferisce(f, v, { ...m, con: 'ma', ef: 'pugno' }, [v.x, v.y + 50], f.dir); f.gel = 0; this.dice('lancio', { f, v }); }
  // ---- proiettili e oggetti
  proiettili() {
    for (const p of this.pr) { p.t++; p.vita--; p.vy -= p.g || 0; const y0 = p.y; p.x += p.vx + (this.st_.vento || 0) * .6; p.y += p.vy; if (p.terra) { const s = this.pp.find(q => q.c && p.x >= q.x0 && p.x <= q.x1 && abs(p.y - p.r * .8 - q.y) < 12); if (!s) { p.vita = 0; continue; } p.y = s.y + p.r * .8; }
      else for (const q of this.pp) if (q.c && p.x > q.x0 - 4 && p.x < q.x1 + 4) { if (y0 - p.r >= q.y - 6 && p.y - p.r < q.y && p.vy < 0) { p.y = q.y + p.r; if (p.trappola) { p.vy = 0; p.g = 0; p.posato = 1; } else if (p.rimb) { p.vy = p.rimb; this.dice('rimbalzo', p); } else { p.vita = 0; this.dice('infranto', { x: p.x, y: p.y, p }); } } else if (!q.s && p.y < q.y && p.y > q.y - (q.h || 80) && p.x > q.x0 && p.x < q.x1 && !p.trappola) { p.vita = 0; this.dice('infranto', { x: p.x, y: p.y, p }); } }
      if (p.vita <= 0 || p.trappola && p.t < 26) continue; for (const v of this.F) { if (v === p.da || v.sq === p.da.sq || v.fuori || p.visti.has(v) || ['attesa', 'preso'].includes(v.st)) continue; if (this.corpo(v).some(([a, b, r]) => segseg([p.x, p.y], [p.x - p.vx, p.y - p.vy], a, b) < r + p.r)) { p.visti.set(v, 1); if (v.inv > 0) continue; this.ferisce(p.da, v, p, [p.x, p.y], 0, p); if (!['scintille', 'polvere', 'colonna'].includes(p.k)) { p.vita = 0; this.dice('infranto', { x: p.x, y: p.y, p }); } } }
      this.bersP?.(p); }
    this.pr = this.pr.filter(p => p.vita > 0 && abs(p.x) < 700 && p.y > -420);
  }
  nuovoOggetto() { if (--this.proxO > 0 || this.fine) return; this.proxO = 620 + this.r() * 700; if (this.og.length > 2) return; const s = this.pp.filter(p => p.c && !p.m), p = s[Math.floor(this.r() * s.length)], K = ['bomba', 'mela', 'barile', 'boomerang', 'mazza', 'molla']; this.og.push({ k: K[Math.floor(this.r() * K.length)], x: p.x0 + 24 + this.r() * (p.x1 - p.x0 - 48), y: 420, vx: 0, vy: 0, t: 0, usi: 0, giro: 0 }); this.dice('oggetto', this.og.at(-1)); }
  raccoglie(f, o) { if (o.k === 'molla') return; if (o.k === 'mela') { o.via = 1; f.pct = max(0, f.pct - 30); if (f.vita) f.vita = min(f.vitaM, f.vita + 30); this.dice('mangia', { f }); return; } o.mano = f; f.ogg = o; o.volo = null; this.dice('prende', { f, o }); }
  perde(f) { const o = f.ogg; if (!o) return; f.ogg = null; o.mano = null; o.x = f.x; o.y = f.y + 60; o.vx = -f.dir * 2; o.vy = 5; }
  lancia(f, b) { const o = f.ogg; if (o.k === 'mazza' && b.a === 'a') { o.usi++; this.parte(f, { ...MAZZA }); if (o.usi > 5) { f.ogg = null; o.via = 1; } return; } const dx = b.dx || (abs(f.cmd.x) > .35 ? f.cmd.x : 0), dy = b.dy || (abs(f.cmd.y) > .5 ? f.cmd.y : 0), su = abs(dy) > abs(dx), k = b.a === 'S' ? 1.35 : 1; if (dx && !su) f.dir = sign(dx); f.ogg = null; o.mano = null; o.x = f.x + f.dir * 24; o.y = f.y + 66; o.vx = su ? 0 : f.dir * 11 * k; o.vy = su ? dy > 0 ? 13 * k : -9 : 2.6; o.volo = f; o.t = 0; o.visti = new Set(); this.parte(f, { ...TIRO, g: 'scaglia', c: 12 }); this.dice('lancio', { f }); }
  scoppia(o, da) { if (o.via) return; o.via = 1; this.dice('scoppio', { x: o.x, y: o.y + 20 }); for (const v of this.F) if (!v.fuori && v.inv <= 0 && v.st !== 'attesa' && hypot(v.x - o.x, v.y + 45 - o.y - 15) < 105) { const s = v.sq, a = da && da !== v ? da : v; const q = { d: 19, kb: 42, kg: .82, an: 58, ef: 'fuoco' }, sq = a.sq; this.ferisce(a, v, q, [v.x, v.y + 45], sign(v.x - o.x) || 1, { vx: sign(v.x - o.x) || 1, x: o.x }); } for (const x of this.og) if (x !== o && !x.via && (x.k === 'bomba' || x.k === 'barile') && hypot(x.x - o.x, x.y - o.y) < 110) this.scoppia(x, da); }
  cose() {
    for (const o of this.og) { o.t++; if (o.via) continue; if (o.mano) { const f = o.mano, J = this.ossa(f); o.x = J.ma[0]; o.y = J.ma[1] - 12; if (o.k === 'bomba' && o.t > 420) { f.ogg = null; this.scoppia(o, o.volo || null); } if (f.fuori) o.via = 1; continue; }
      if (o.k === 'boomerang' && o.volo) { o.vx -= sign(o.vx0 ??= o.vx) * .42; o.vy *= .9; o.giro += .5; } else o.vy -= .42; const y0 = o.y; o.x += o.vx; o.y += o.vy; o.giro += o.vx * .02; let giu = 0; for (const p of this.pp) if (p.c && o.x > p.x0 - 3 && o.x < p.x1 + 3 && y0 >= p.y - 2 && o.y <= p.y && o.vy <= 0) { o.y = p.y; o.vy = 0; giu = 1; o.vx *= o.k === 'barile' && o.volo ? .995 : .8; if (o.volo && o.k !== 'barile' && !(o.k === 'boomerang')) { if (o.k === 'bomba') this.scoppia(o, o.volo); o.volo = null; } if (o.k === 'boomerang' && o.t > 40) { o.volo = null; o.vx0 = undefined; } }
      if (o.via) continue; if (o.volo) for (const v of this.F) { if (v.fuori || v.st === 'attesa' || v === o.volo && !(o.k === 'boomerang' && o.t > 26) || o.visti.has(v) || v.sq === o.volo.sq && v !== o.volo) continue; if (this.corpo(v).some(([a, b, r]) => segseg([o.x, o.y + 14], [o.x - o.vx, o.y + 14 - o.vy], a, b) < r + 15)) { if (v === o.volo) { this.raccoglie(v, o); break; } o.visti.add(v); if (v.inv > 0) continue; if (o.k === 'bomba' || o.k === 'barile') { this.scoppia(o, o.volo); break; } this.ferisce(o.volo, v, { d: o.k === 'mazza' ? 12 : 9, kb: 34, kg: .62, an: 45, ef: 'pugno' }, [o.x, o.y + 14], 0, o); if (o.k !== 'boomerang') { o.vx *= -.3; o.vy = 4; o.volo = null; }  if (!o.volo) break;  } }
      else if (o.k === 'molla' && giu) for (const f of this.F) if (!f.fuori && abs(f.x - o.x) < 24 && f.y - o.y < 8 && f.y >= o.y - 2 && ['terra', 'atterra', 'aria'].includes(f.st) && f.vy <= 0) { f.pt = null; f.vy = 15.5; f.salti = f.E.salti; f.risal = 1; this.va(f, 'aria'); f.pieno = 0; if (++o.usi > 7) o.via = 1; this.dice('molla', { x: o.x, y: o.y }); }
      if (o.t > 1500 && !o.volo || o.y < -360 || abs(o.x) > 640) o.via = 1; }
    this.og = this.og.filter(o => !o.via);
  }
}
const PRESA = { g: 'presa', a: 6, b: 4, c: 22, d: 0, con: 'presa', presa: 1, id: 'pr', kb: 0, kg: 0, an: 0 }, TIRO = { g: 'scaglia', a: 4, b: 3, c: 18, d: 0, con: '', id: 'ti', kb: 0, kg: 0, an: 0 }, MAZZA = { g: 'taglio', a: 12, b: 4, c: 20, d: 15, con: 'ma', rr: 34, id: 'mz', kb: 34, kg: .95, an: 40 };
