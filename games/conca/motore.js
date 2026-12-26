// Il gioco vero, senza disegno: chi gioca, i colpi, gli avversari, le stanze, il salvataggio. Misure in caselle e secondi.
import * as L from './logica.js';
import { stanza, vicinaDi, INIZIO } from './atlante.js';
import { crea, muovi, colpito } from './nemici.js';
const { W, H, N, at, DIR } = L, { abs, hypot, max, min, exp, sign, floor, atan2, PI, cos, sin } = Math;
export const VITA = [9, 7, 5], LATO = { N: 0, E: 1, S: 2, O: 3 };
export const nuovo = () => ({ st: INIZIO.st, x: INIZIO.x, y: INIZIO.y, d: 2, da: null, ogg: [], arma: false, sel: null, vita: null, sorsi: 2, perm: {}, chiavi: [], pesi: [], tav: [], viste: [], alta: {}, fatti: {}, riposo: INIZIO, cadute: 0, tempo: 0 });
const dif = (a, b) => { let d = (a - b) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; }, ANG = [-PI / 2, 0, PI / 2, PI];
export class Motore {
  constructor({ lv = 1, stato, ev = () => { }, caso = Math.random }) {
    this.lv = lv; this.S = stato || nuovo(); this.ev = ev; this.caso = caso; this.S.vita ??= VITA[lv]; this.vmax = VITA[lv]; this.S.vita = min(this.S.vita, this.vmax); this.t = 0; this.vuote = new Set(); this.lento = [1.3, 1, .82][lv];
    this.pl = { x: this.S.x, y: this.S.y, d: this.S.d, vx: 0, vy: 0, inv: 0, fiato: 3, frf: 0, scudo: 0, tenuta: 3, trt: 0, att: null, uso: null, ston: 0, sci: -1, vola: null, spinge: 0, affanno: 0, vel: 0 };
    this.S.da ??= null; this.entra(this.S.st, null, true); this.pl.entra = this.S.da === null ? 0 : .32;
  }
  // ---------- stanze ----------
  entra(id, lato, fermo) {
    const S = this.S, R = stanza(id); this.R = R; S.st = id; this.id = id; const s = L.leggi(R.righe), P = S.perm[id]; s.alta = !!S.alta[R.zona]; s.porteG = R.porteG; this.s = s;
    if (P?.k) for (const i in P.k) { s.t[i] = P.k[i]; if (P.k[i] === '.') s.orig[i] = '.'; } if (P?.v) L.apri(s);
    s.soloNemici = R.nem_ && !R.condiz; const pl = this.pl; pl.vx = pl.vy = 0; pl.sci = -1; pl.vola = pl.att = pl.uso = null; pl.scudo = 0; pl.kx = pl.ky = 0;
    if (lato !== null && lato !== undefined) { const op = (lato + 2) % 4; pl.d = lato; if (op === 0) pl.y = -.3; if (op === 2) pl.y = H + .3; if (op === 1) pl.x = W + .3; if (op === 3) pl.x = -.3; S.da = lato; pl.entra = .32; }
    else if (!fermo) { pl.x = R.arrivo[0]; pl.y = R.arrivo[1]; pl.d = R.arrivo[2] ?? 0; S.da = null; pl.entra = 0; }
    this.ing = { x: pl.x, y: pl.y, d: pl.d, da: S.da }; this.nem = []; this.col = []; this.cose = []; this.boss = null; this.anim = new Map(); this.chiuse = false;
    if (R.capo && !S.fatti[R.capo]) { this.boss = crea(this, R.capo, R.posCapo[0], R.posCapo[1]); this.nem.push(this.boss); this.chiuse = true; }
    else if (!this.vuote.has(id) && !(R.nem_ && P?.v) && !(R.capo)) for (const [t, x, y] of R.nem || []) this.nem.push(crea(this, t, x, y));
    if (R.nem_ && !P?.v && this.nem.length) s.nemici = true; if (!S.viste.includes(id)) { S.viste.push(id); this.ev('nuova', id); }
    this.metti(); this.campo = null; this.ev('stanza', id, lato);
  }
  metti() { const S = this.S, p = this.ing; S.x = p.x; S.y = p.y; S.d = p.d; S.da = p.da; this.ev('salva'); } // si salva l’ingresso: riaprendo, i pezzi e chi gioca tornano insieme al principio
  perm(id = this.id) { const p = this.S.perm[id] ||= {}; p.k ||= {}; return p; }
  fissa(i, c) { this.s.t[i] = c; this.s.orig[i] = c; this.perm().k[i] = c; const [x, y] = L.xy(i), l = y === 0 ? 0 : x === W - 1 ? 1 : y === H - 1 ? 2 : x === 0 ? 3 : -1; if (l >= 0 && c === '.') { const v = vicinaDi(this.id, l); if (v) { const [a, b] = [l === 1 ? 0 : l === 3 ? W - 1 : x, l === 0 ? H - 1 : l === 2 ? 0 : y]; this.perm(v).k[at(a, b)] = '.'; } } }
  rifai() { const g = this.ing; this.S.da = g.da; this.vuote.add(this.id); const n = this.nem.filter(e => !e.capo); if (n.length) this.vuote.delete(this.id); this.pl.x = g.x; this.pl.y = g.y; this.pl.d = g.d; this.entra(this.id, null, true); this.pl.entra = g.da === null ? 0 : .32; this.pl.inv = 1.2; this.ev('rifatta'); }
  torna(luogo) { const r = luogo || this.S.riposo; this.vuote.clear(); this.pl.x = r.x; this.pl.y = r.y; this.pl.d = 2; this.entra(r.st, null, true); this.pl.entra = 0; }
  cade() { this.morto = false; this.S.cadute++; this.S.vita = this.vmax; this.S.sorsi = max(this.S.sorsi, 2); const z = this.R.zona !== 'm' && !this.S.fatti['fine']; this.vuote.clear(); if (z) { const id = stanza(this.id).ingresso; this.entra(id, null); this.pl.inv = 1.5; } else { this.torna(); this.pl.inv = 1.5; } }
  // ---------- terreno ----------
  casella(x = this.pl.x, y = this.pl.y) { return at(max(0, min(W - 1, floor(x))), max(0, min(H - 1, floor(y)))); }
  libero(i) { return L.libera(this.s, i); }
  // urta contro le caselle piene: scatola larga 2·w, alta 2·h, attorno ai piedi
  sposta(e, dx, dy, w = .27, h = .2, vola = false, dentro = true) {
    const urta = (x, y) => { for (let j = floor(y - h); j <= floor(y + h); j++) for (let i = floor(x - w); i <= floor(x + w); i++) { if (i < 0 || j < 0 || i >= W || j >= H) { if (dentro) return true; continue; } const k = at(i, j); if (dentro && (i === 0 || j === 0 || i === W - 1 || j === H - 1)) return true; if (vola ? '#hCGjk'.includes(this.s.t[k]) : !this.libero(k)) return true; } return false; }; let ux = 0, uy = 0;
    const gia = urta(e.x, e.y); if (dx) { if (!urta(e.x + dx, e.y) || gia && !urta(e.x + dx, e.y)) e.x += dx; else ux = sign(dx); } if (dy) { if (!urta(e.x, e.y + dy)) e.y += dy; else uy = sign(dy); }
    if (gia && urta(e.x, e.y)) { let b = null, q = 9; for (let j = floor(e.y) - 1; j <= floor(e.y) + 1; j++) for (let i = floor(e.x) - 1; i <= floor(e.x) + 1; i++) if (i >= 0 && j >= 0 && i < W && j < H && this.libero(at(i, j))) { const d = hypot(i + .5 - e.x, j + .5 - e.y); if (d < q) { q = d; b = [i + .5, j + .5]; } } if (b) { const k = min(1, .12 / max(.01, q)); e.x += (b[0] - e.x) * k; e.y += (b[1] - e.y) * k; } }
    return [ux, uy];
  }
  // distanza a piedi da chi gioca, casella per casella: chi insegue scende lungo questa
  flusso() { const p = this.casella(); if (this.campo?.p === p && this.campo.t > this.t - .4) return this.campo.D; const D = new Int16Array(N).fill(999), q = [p]; D[p] = 0; for (let k = 0; k < q.length; k++) for (let d = 0; d < 4; d++) { const n = L.vicino(q[k], d); if (n < 0 || D[n] < 999) continue; const [x, y] = L.xy(n); if (!x || !y || x === W - 1 || y === H - 1 || !this.libero(n)) continue; D[n] = D[q[k]] + 1; q.push(n); } this.campo = { p, D, t: this.t }; return D; }
  vede(x, y, X = this.pl.x, Y = this.pl.y) { const n = Math.ceil(hypot(X - x, Y - y) * 4); for (let i = 1; i < n; i++) { const k = this.casella(x + (X - x) * i / n, y + (Y - y) * i / n), c = this.s.t[k]; if ('#hCGjkPFqRKNMI/\\TtLV'.includes(c) || this.s.o[k] !== ' ') return false; } return true; }
  // ---------- un passo ----------
  passo(dt, k) {
    const p = this.pl, S = this.S; this.t += dt; S.tempo += dt; const s = this.s; if (this.fermo > 0) { this.fermo -= dt; return; }
    for (const q of ['inv', 'ston', 'affanno', 'trt', 'spinge']) p[q] = max(0, p[q] - dt); if (p.sc_ > 0) p.sc_ -= dt;
    for (const [i, a] of this.anim) { a.t += dt; if (a.t >= a.d) this.anim.delete(i); }
    if (p.entra > 0) { p.entra -= dt; p.x += DIR[p.d][0] * 2.6 * dt; p.y += DIR[p.d][1] * 2.6 * dt; p.vel = 2.6; } else if (p.vola) this.volo(dt); else this.piedi(dt, k);
    if (p.frf > 0) p.frf -= dt; else if (p.fiato < 3) p.fiato = min(3, p.fiato + dt * 1.9); if (p.trt <= 0 && !p.scudo) p.tenuta = min(3, p.tenuta + dt * .9);
    if (p.att) this.colpo(dt); if (p.uso) { p.uso.t += dt; if (!p.uso.f && p.uso.t > p.uso.a) { p.uso.f = 1; this.usa(p.uso.k, p.uso.d); } if (p.uso.t > p.uso.fine) p.uso = null; }
    for (const e of this.nem) if (!e.via) muovi(this, e, dt); this.colpi(dt); const conta = () => this.nem.reduce((n, e) => n + (e.t !== 'occhio'), 0), vivi = conta(); this.nem = this.nem.filter(e => !e.via); if (vivi && !conta()) this.pulita();
    for (const c of this.cose) { c.t += dt; if (hypot(c.x - p.x, c.y - p.y) < .6 && c.t > .3) { c.via = 1; if (S.vita < this.vmax) S.vita++; this.ev('bacca', c); } else if (c.t > 14) c.via = 1; } this.cose = this.cose.filter(c => !c.via);
    if (S.vita <= 0 && !this.morto) { this.morto = true; this.ev('caduta'); }
    this.uscite();
  }
  pulita() { for (const e of this.nem) e.spento = 1; this.vuote.add(this.id); if (this.s.nemici) { this.s.nemici = false; if (L.risolta(this.s)) this.aperta(); } this.ev('pulita'); }
  aperta() { L.apri(this.s); const P = this.perm(); P.v = 1; for (let i = 0; i < N; i++) if (this.R.righe[i / W | 0][i % W] === 'G') this.fissa(i, '.'); this.ev('aperta'); this.metti(); }
  piedi(dt, k) {
    const p = this.pl, s = this.s, qui = this.casella(); let vx = k.x || 0, vy = k.y || 0; const m = hypot(vx, vy); if (m > 1) { vx /= m; vy /= m; } const m1 = min(1, m); if (m < .22) vx = vy = 0;
    const su = !!k.scudo && !p.att && !p.uso && p.ston <= 0; if (su && !p.scudo) { p.scudo = 1; p.alzato = this.t; } if (!su) p.scudo = 0;
    if ((vx || vy) && !p.att && !p.uso && p.ston <= 0 && p.sci < 0) { const a = abs(vx), b = abs(vy), oriz = p.d % 2 === 1; if (a > b * (oriz ? .8 : 1.25)) p.d = vx > 0 ? 1 : 3; else if (b > a * (oriz ? 1.25 : .8)) p.d = vy > 0 ? 2 : 0; }
    if (k.spada && !p.att && !p.uso && p.ston <= 0) this.spada(); if (k.ogg && !p.att && !p.uso && p.ston <= 0 && p.sci < 0) this.avviaOgg();
    // ghiaccio: si scivola casella per casella
    if (p.sci >= 0) { const [dx, dy] = DIR[p.sci]; p.vel = 0; const cx = floor(p.x) + .5, cy = floor(p.y) + .5, prima = dx ? (p.x - cx) * dx : (p.y - cy) * dy, v = 5.6 * dt; p.x += dx * v; p.y += dy * v; if (dx) p.y += (cy - p.y) * min(1, dt * 14); else p.x += (cx - p.x) * min(1, dt * 14); const poi = dx ? (p.x - cx) * dx : (p.y - cy) * dy; if (prima <= 0 && poi >= 0) { const n = L.vicino(qui, p.sci); if (!L.liscio(s.t[qui]) || !this.libero(n)) { p.x = cx; p.y = cy; p.sci = -1; p.vx = p.vy = 0; p.attesa = .1; } } return; }
    if (L.liscio(s.t[qui]) && s.o[qui] === ' ') { // fermi sul ghiaccio: si riparte premendo
      const cx = floor(p.x) + .5, cy = floor(p.y) + .5, dentro = p.velx || p.vely; p.attesa = max(0, (p.attesa || 0) - dt); if (dentro && !p.fermoG) { const d = abs(p.velx) > abs(p.vely) ? p.velx > 0 ? 1 : 3 : p.vely > 0 ? 2 : 0; p.fermoG = 1; p.d = d; p.sci = d; p.premi = 0; return; }
      p.x += (cx - p.x) * min(1, dt * 16); p.y += (cy - p.y) * min(1, dt * 16); p.vel = 0; p.velx = p.vely = 0; p.fermoG = 1; if ((vx || vy) && !p.scudo) { p.premi = (p.premi || 0) + dt; if (p.premi > .13 && p.attesa <= 0) { p.premi = 0; if (this.libero(L.vicino(qui, p.d))) p.sci = p.d; else this.spingi(dt, 1, qui); } } else p.premi = 0; if (vx || vy) this.spingi(dt, m1, qui); return;
    }
    const D = L.vicino(qui, p.d); if ((vx || vy) && D >= 0 && s.t[D] === 'D') { p.varca = (p.varca || 0) + dt; if (p.varca > .16) { p.varca = -1; if (this.varca(D)) return; } } else p.varca = 0;
    p.fermoG = 0; p.premi = 0; let v = p.ston > 0 ? 0 : p.affanno > 0 ? 1.5 : p.scudo ? 1.9 : 3.9; if (p.att) v *= .3; if (p.uso) v = 0; if (p.spinge > 0) v = min(v, 2.9);
    const a = 1 - exp(-dt * 13); p.vx += (vx * v - p.vx) * a; p.vy += (vy * v - p.vy) * a; if (p.kx || p.ky) { const q = exp(-dt * 9); p.kx *= q; p.ky *= q; if (hypot(p.kx, p.ky) < .3) p.kx = p.ky = 0; }
    const x0 = p.x, y0 = p.y, ux = p.vx + (p.kx || 0), uy = p.vy + (p.ky || 0), [bx, by] = this.sposta(p, ux * dt, uy * dt, .27, .2, false, false);
    // spigolo: se la corsia è libera si scivola di lato per infilarla
    if (bx && !vy || by && !vx || (bx && abs(vx) > abs(vy) * 2) || (by && abs(vy) > abs(vx) * 2)) { const d = bx ? bx > 0 ? 1 : 3 : by > 0 ? 2 : 0; if (this.libero(L.vicino(qui, d))) { const cx = floor(p.x) + .5, cy = floor(p.y) + .5, z = 2.6 * dt; if (bx) this.sposta(p, 0, max(-z, min(z, cy - p.y)), .27, .2, false, false); else this.sposta(p, max(-z, min(z, cx - p.x)), 0, .27, .2, false, false); } }
    p.vel = hypot(p.x - x0, p.y - y0) / dt; p.velx = (p.x - x0) / dt; p.vely = (p.y - y0) / dt; if (bx) p.vx = 0; if (by) p.vy = 0;
    if (vx || vy) this.spingi(dt, m1, qui); else p.pr = 0; if (p.scudo && this.S.ogg.includes('scudo') && s.t.includes('K')) this.specchia(qui); else this.raggio = null;
  }
  spingi(dt, m, qui) {
    const p = this.pl, s = this.s, y = L.vicino(qui, p.d); if (y < 0 || !'BXZ'.includes(s.o[y]) || s.o[y] === ' ' || m < .5 || p.scudo) { p.pr = 0; return; }
    const [dx, dy] = DIR[p.d], cx = floor(p.x) + .5, cy = floor(p.y) + .5, storto = dx ? abs(p.y - cy) : abs(p.x - cx); if (storto > .1) { if (dx) this.sposta(p, 0, (cy - p.y) * min(1, dt * 8), .27, .2, false, false); else this.sposta(p, (cx - p.x) * min(1, dt * 8), 0, .27, .2, false, false); } if (storto > .3) return;
    p.pr = (p.pr || 0) + dt; if (p.pr < .24) return; const z = L.vicino(y, p.d); if (this.nem.some(e => this.casella(e.x, e.y) === z)) return; p.pr = 0; if (this.fai(qui, p.d, 'spingi')) p.spinge = .34; else this.ev('fermo', y);
  }
  specchia(qui) { const p = this.pl, l = L.luce(this.s, [qui, p.d]); this.raggio = l; if (l.scudo && !this.s.vinta && !this.s.nemici && L.risolta(this.s, l.K)) this.fai(qui, p.d, 'scudo'); for (const e of this.nem) if (e.luce && l.scudo) e.luce(this, e, l); }
  // un gesto con le regole dei rompicapi; segna ciò che resta per sempre
  fai(i, d, a) {
    const s = this.s, prima = s.t.slice(), vinta = s.vinta, r = L.gesto(s, i, d, a); if (!r) return null; if (s.vinta && !vinta) { s.vinta = true; }
    for (let j = 0; j < N; j++) if (prima[j] !== s.t[j]) { const c = prima[j]; if (c === 'C' || c === 'R') this.fissa(j, '.'); }
    for (const e of r.ev) { if (e[0] === 'muove' || e[0] === 'tira') this.scorre(e[0] === 'tira' ? e[2] : e[1], a === 'spingi' ? 3.4 : 7); if (e[0] === 'statue') e[1].forEach(m => this.scorre(m, 2.6)); if (e[0] === 'livello') { this.S.alta[this.R.zona] = s.alta; } this.ev(e[0], e, i, d); }
    if (s.vinta && !vinta) this.aperta(); this.campo = null; return r;
  }
  scorre(m, v) { const f = m.via.at(-1), a = m.via[0]; this.anim.set(f, { k: m.k, da: a, t: 0, d: (m.via.length - 1) / v, giu: m.giu }); if (v > 5) for (const e of this.nem) if (m.via.slice(1).includes(this.casella(e.x, e.y))) colpito(this, e, { n: 2, tipo: 'masso', x: a % W + .5, y: (a / W | 0) + .5 }); }
  varca(i) { const g = this.R.ingressi?.[i]; if (!g) return false; if (g.pesi && this.S.pesi.length < g.pesi) { this.ev('sbarrata', g); return false; } this.S.riposo = { st: this.id, x: this.pl.x, y: this.pl.y }; this.S.sorsi = max(this.S.sorsi, 2); this.entra(g.a, null); this.pl.entra = 0; this.ev('varcata', g); this.metti(); return true; }
  // ---------- mano, spada ----------
  davanti() { return L.vicino(this.casella(), this.pl.d); }
  daToccare() { const i = this.davanti(); if (i < 0) return null; const c = this.s.t[i]; if (c === 'T') return ['apri', i]; if (c === 'L' || c === 'V') return ['leva', i]; if (c === 'n') return ['parla', i]; if (c === 'k') return ['porta', i]; return null; }
  spada() {
    const p = this.pl, m = this.daToccare(), vic = this.nem.some(e => hypot(e.x - p.x, e.y - p.y) < 1.7 && !e.sotto); if (m && !vic) return this.tocca(m); if (!this.S.arma) return; if (p.affanno > 0 || p.fiato < 1) { this.ev('affanno'); return; }
    p.fiato -= 1; p.frf = .45; if (p.fiato < 1) { p.fiato = 0; p.affanno = 1; p.frf = .9; this.ev('affanno'); } p.att = { t: 0, d: p.d, visti: new Set(), v: (p.verso = -(p.verso || -1)) }; p.scudo = 0; this.ev('spada');
  }
  tocca([k, i]) {
    const c = this.casella(), p = this.pl; if (k === 'leva') { if (!this.fai(c, p.d, 'mano')) this.ev('fermo', i); } else if (k === 'apri') { const r = this.R.cont; this.fai(c, p.d, 'mano'); this.fissa(i, 't'); this.prende(r); } else if (k === 'parla') this.ev('parla', this.R.gente?.[i] || this.R.gente?.[L.xy(i).join()], i);
    else if (k === 'porta') { const ch = this.R.serr[i]; if (this.S.chiavi.includes(ch)) { this.fissa(i, '.'); this.campo = null; this.ev('serratura', i); this.metti(); } else this.ev('serrata', ch, i); }
  }
  prende(r) { if (!r) return; const S = this.S, [k, v] = r; if (k === 'ogg') { S.ogg.push(v); if (v !== 'scudo') S.sel = v; } if (k === 'chiave') S.chiavi.push(v); if (k === 'tav') S.tav.push(v); if (k === 'arma') S.arma = true; this.ev('preso', k, v); this.metti(); }
  colpo(dt) {
    const p = this.pl, a = p.att; a.t += dt; if (a.t > .07 && a.t < .22) for (const e of this.nem) if (!a.visti.has(e) && !e.sotto && !e.via) { const dx = e.x - p.x, dy = e.y - (e.alto || 0) * 0 - p.y, d = hypot(dx, dy); if (d < 1.12 + e.r && abs(dif(atan2(dy, dx), ANG[a.d])) < (d < .7 ? 1.75 : 1.05)) { a.visti.add(e); const r = colpito(this, e, { n: 1, tipo: 'spada', x: p.x, y: p.y, d: a.d }); if (r === 'duro') { p.ston = .32; p.kx = -DIR[a.d][0] * 5; p.ky = -DIR[a.d][1] * 5; this.ev('ferro', e); } } }
    if (a.t > .07 && !a.er) { a.er = 1; for (const c of this.col) if (hypot(c.x - p.x, c.y - p.y) < 1.1 && c.taglia) c.via = 1; } if (a.t > .3) p.att = null;
  }
  // chi colpisce chi gioca. o.duro: lo scudo non basta. Torna 'parata', 'scudo', 'preso' o null
  ferisci(da, n, o = {}) {
    const p = this.pl; if (p.inv > 0 || p.vola || p.entra > 0 || this.morto) return null; const an = atan2(da.y - p.y, da.x - p.x), q = o.spinta ?? 6;
    if (p.scudo && abs(dif(an, ANG[p.d])) < 1.15 && !o.duro) { const g = this.t - p.alzato < .2; if (g) { this.ev('parata', da); p.tenuta = min(3, p.tenuta + 1); return 'parata'; } p.tenuta -= o.pesa || 1; p.trt = 1.1; p.kx = -cos(an) * q * .8; p.ky = -sin(an) * q * .8; if (p.tenuta <= 0) { p.tenuta = 1.5; p.ston = .8; p.scudo = 0; this.ev('rotta'); } else this.ev('scudo', da); return 'scudo'; }
    this.S.vita -= n; p.inv = [1.5, 1.15, .95][this.lv]; p.ston = .22; p.kx = -cos(an) * q; p.ky = -sin(an) * q; p.att = p.uso = null; p.pr = 0; this.ev('preso_', n); return 'preso';
  }
  sorso() { const S = this.S; if (S.sorsi > 0 && S.vita < this.vmax && !this.pl.uso && !this.pl.att) { S.sorsi--; S.vita = min(this.vmax, S.vita + 4); this.pl.uso = { k: 'sorso', d: this.pl.d, t: 0, a: .3, fine: .7 }; this.ev('sorso'); return true; } return false; }
  // ---------- oggetti ----------
  avviaOgg() { const p = this.pl, k = this.S.sel; if (!k) return; const T = { mazzuolo: [.2, .5], rampino: [.08, .4], fiamma: [.1, .4], sale: [.12, .4], corno: [.15, .7] }[k]; p.uso = { k, d: p.d, t: 0, a: T[0], fine: T[1] }; this.ev('usa', k); }
  usa(k, d) {
    if (k === 'sorso') return; const p = this.pl, c = this.casella(), [dx, dy] = DIR[d], ax = p.x + dx, ay = p.y + dy; const vic = (r, f, L0 = 99) => { let b = null, q = 99; for (const e of this.nem) { if (e.via) continue; const X = e.x - p.x, Y = e.y - p.y, a = X * dx + Y * dy, l = abs(X * dy) + abs(Y * dx); if (a > -.2 && a < r && l < f + e.r && a < q && a < L0) { q = a; b = e; } } return b; };
    if (k === 'rampino') { // prima si guarda se la fune incontra qualcuno
      let fine = 7.2; for (let i = c, n = 0; n < 8; n++) { i = L.vicino(i, d); if (i < 0 || !L.libera(this.s, i) && !'~owyi'.includes(this.s.t[i])) { fine = n + .6; break; } } const e = vic(min(7, fine), .15); if (e && !e.sotto) { this.ev('fune', e.x, e.y, 0); colpito(this, e, { n: 0, tipo: 'rampino', x: p.x, y: p.y, d }); return; }
      const cx = floor(p.x) + .5, cy = floor(p.y) + .5, r = this.fai(c, d, k); if (dx) p.y = cy; else p.x = cx; if (!r) { this.ev('fune', p.x + dx * fine, p.y + dy * fine, 1); return; } const e0 = r.ev[0]; if (e0[0] === 'vola') { const [x, y] = L.xy(e0[2]), [X, Y] = L.xy(e0[1]); p.vola = { x: x + .5, y: y + .5, X: X + .5, Y: Y + .5 }; this.ev('fune', X + .5, Y + .5, 2); } else { const [X, Y] = L.xy(e0[1]); this.ev('fune', X + .5, Y + .5, 0); } return;
    }
    const r = this.fai(c, d, k); const e = vic(k === 'corno' ? 6 : k === 'sale' ? 3 : 1.5, k === 'corno' ? 9 : .5); if (k === 'corno') { this.ev('onda', p.x, p.y); for (const e of this.nem) colpito(this, e, { n: 0, tipo: 'corno', x: p.x, y: p.y, d }); return; }
    if (k === 'mazzuolo') { this.ev('botta', ax, ay, r); for (const e of this.nem) if (hypot(e.x - ax, e.y - ay) < .85 + e.r) colpito(this, e, { n: 1, tipo: 'mazzuolo', x: p.x, y: p.y, d }); return; }
    if (k === 'fiamma') { this.ev('fuoco', ax, ay); const y = L.vicino(c, d); if (this.s.t[y] === 'm') { const q = [y], V = new Set(q); for (let j = 0; j < q.length; j++) for (let e = 0; e < 4; e++) { const z = L.vicino(q[j], e); if (z >= 0 && !V.has(z) && this.s.t[z] === 'm') { V.add(z); q.push(z); } } if (!r) this.ev('corre', ['corre', q]); for (const e of this.nem) if (V.has(this.casella(e.x, e.y))) colpito(this, e, { n: 2, tipo: 'olio', x: e.x, y: e.y - .1 }); } } if (k === 'sale') this.ev('getto', ax, ay, d); if (e) colpito(this, e, { n: 1, tipo: k, x: p.x, y: p.y, d }); else if (!r) this.ev('niente', k);
  }
  volo(dt) { const p = this.pl, v = p.vola, d = hypot(v.x - p.x, v.y - p.y), s = 9 * dt; if (d <= s) { p.x = v.x; p.y = v.y; p.vola = null; p.velx = p.vely = 0; p.inv = max(p.inv, .15); this.ev('atterra'); } else { p.x += (v.x - p.x) / d * s; p.y += (v.y - p.y) / d * s; } }
  // ---------- cose lanciate ----------
  tira(o) { this.col.push({ r: .16, n: 1, t: 0, vita: 4, ...o }); }
  colpi(dt) {
    const p = this.pl; for (const c of this.col) { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; if (c.t > c.vita || c.x < .4 || c.y < .4 || c.x > W - .4 || c.y > H - .4) { c.via = 1; continue; } if (!c.alto) { const i = this.casella(c.x, c.y), t = this.s.t[i]; if (this.s.o[i] !== ' ' || '#hCGjkPqRKNMIFfTtLVe/\\'.includes(t)) { c.via = 1; this.ev('schianto', c); continue; } }
      if (c.mia) { for (const e of this.nem) if (!e.sotto && hypot(e.x - c.x, e.y - c.y) < e.r + c.r + .1) { colpito(this, e, { n: c.n + 1, tipo: 'rimando', x: c.x - c.vx, y: c.y - c.vy }); c.via = 1; break; } continue; }
      if (hypot(p.x - c.x, p.y - c.y) < .34 + c.r) { const r = this.ferisci({ x: c.x - c.vx * .1, y: c.y - c.vy * .1 }, c.n, { duro: c.duro, spinta: 3, pesa: c.pesa }); if (r === 'parata' && c.da && !c.fermo) { const a = atan2(c.da.y - c.y, c.da.x - c.x), v = hypot(c.vx, c.vy) * 1.4; c.vx = cos(a) * v; c.vy = sin(a) * v; c.mia = 1; c.t = 0; } else if (r && !c.resta) c.via = 1; } }
    this.col = this.col.filter(c => !c.via);
  }
  // ---------- porte ----------
  uscite() {
    const p = this.pl; if (p.entra > 0 || this.morto) return; const l = p.y < .28 ? 0 : p.x > W - .28 ? 1 : p.y > H - .22 ? 2 : p.x < .28 ? 3 : -1; if (l >= 0) { const u = this.R.uscita; if (u && u.lato === l && !this.chiuse) { p.x = u.x; p.y = u.y; p.d = 2; this.entra(u.st, null, true); this.S.riposo = { st: u.st, x: u.x, y: u.y }; this.metti(); return; } const v = vicinaDi(this.id, l); if (this.chiuse || !v) { if (l === 0) p.y = .3; if (l === 2) p.y = H - .25; if (l === 1) p.x = W - .3; if (l === 3) p.x = .3; if (this.chiuse) this.ev('chiuso'); return; } const R = stanza(v); if (R.righe) { if (l % 2) p.x = l === 1 ? 0 : W; else p.y = l === 2 ? 0 : H; const ix = max(1, min(W - 2, floor(p.x))), iy = max(1, min(H - 2, floor(p.y))); if (l % 2) p.y = max(iy + .25, min(iy + .75, p.y)); else p.x = max(ix + .3, min(ix + .7, p.x)); } this.entra(v, l); return; }
  }
}
