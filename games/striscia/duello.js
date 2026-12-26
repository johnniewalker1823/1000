// L’assalto: due persone, due spade, un campo lungo dieci passi. Regole, tempi e contatti; niente disegno, così si prova a migliaia con node.
import { POSE, copia, tra, dolce, cl, ossa, tocca, incrocio, lontano } from './posa.js';
export const CAMPO = 5, ARRIVO = 2.32, PARTE = 1.55; // mezzo campo, misura dell’affondo, da dove si comincia
// durate in secondi
export const T = { carica: .10, va: .36, risposta: .24, resta: .10, rientro: .42, entra: .075, para: .40, giu: .17, aVuoto: .30, deviato: .60, legato: .62, presa: .24, vuoto: .42, quarta: .12, quartaT: .38, quartaV: .55, sotto: .14, sottoT: .44, sottoV: .62, colpito: .5, linea: .17, invito: .16, finta: .15, incontro: .085 };
const LIBERI = { guardia: 1, invito: 1, linea: 1 };
const nuovo = (i) => ({ i, x: i ? PARTE : -PARTE, d: i ? -1 : 1, v: 0, st: 'guardia', t: 0, l: 'A', p: copia(POSE.guardia), p0: copia(POSE.guardia), pa: 0, dor: null, n: 0, o: null, lu: 0 });
export class Assalto {
  // o: { meta, avv: scheda di chi sta di fronte (ritmi), sa: colpi imparati, r: caso }
  constructor(o) { this.o = o; this.meta = o.meta || 5; this.pt = [0, 0]; this.inc = 0; this.r = o.r || Math.random; this.segni = [[], []]; this.oss = {}; this.conta = { punte: 0, date: 0, prese: 0, parate: 0, cavazioni: 0, presaOk: 0, quartaOk: 0, sottoOk: 0, invitoOk: 0 }; this.rimetti(); }
  rimetti() { this.f = [nuovo(0), nuovo(1)]; this.f[1].lu = this.o.avv?.lu || 0; this.lock = null; this.via = true; this.esito = null; this.ev = []; this.tt = 0; for (const f of this.f) this.osso(f); }
  osso(f) { f.o = ossa(f.p, f.x, f.d, f.lu); }
  misura() { return Math.abs(this.f[1].x - this.f[0].x); }
  vai(f, st, l = f.l) { f.st = st; f.t = 0; f.l = l; f.p0 = copia(f.p); f.n++; f.gi = 0; }
  // piede davanti in aria mentre si avanza: in quell’istante la parata arriva tardi. È il «tempo»
  inPasso(f) { return f.v > .35 && (f.pa % 1) < .55; }
  chiede(i, az) {
    const f = this.f[i], z = this.f[1 - i], s = f.st, sa = i ? null : this.o.sa; if (!az) return; if (sa && ({ presa: 1, quarta: 1, sotto: 1 }[az] || az.startsWith('invito')) && !sa[az.replace(/[AB]$/, '')]) return;
    const nome = az.replace(/[AB]$/, ''), l = /[AB]$/.test(az) ? az.at(-1) : f.l, lib = LIBERI[s] || (s === 'parata' && (f.ok || f.t > .22 && f.t < this.para(f))) || (s === 'giu' && f.t > .08);
    if (nome === 'punta') {
      if (s === 'va' || s === 'carica' || s === 'finta') { if (l !== f.l && (i || sa?.cavazione) && !f.cav && !(s === 'va' && f.t > f.T * .8)) { f.l1 = l; f.tc = 0; f.cav = 1; f.piu = 1; if (!i) this.conta.cavazioni++; this.ev.push(['cavazione', i]); if (s !== 'va') { f.l = l; } } return; }
      if (!lib) { if (!i && ['rientro', 'deviato', 'parata', 'giu', 'vuoto', 'legato'].includes(s)) f.poi = [az, .16]; return; } const risp = s === 'parata' && f.ok || s === 'invito' && 0; f.cav = 0; if (!i) this.conta.punte++; this.vai(f, 'carica', l); f.T = risp ? .02 : i ? this.tell() * (f.lesto ? .4 : 1) : T.carica; f.lesto = 0; f.via_ = this.tt; f.risp = risp; f.hit = 0; return;
    }
    if (nome === 'parata') { const ok = lib && s !== 'parata' || s === 'carica' && f.t < f.T * .7 || s === 'rientro' && f.t > .20 || s === 'deviato' && f.t > .30 || s === 'parata' && !f.ok && f.t > .20 && l !== f.l && !f.cam2; if (!ok) { if (!i) f.poi = [az, .14]; return; } const inv = s === 'invito' || f.inv > 0; f.tardi = (this.inPasso(f) ? .13 : 0) + Math.min(.32, .15 * Math.max(0, (f.vp || 0) - .75)); f.vp = (f.vp || 0) + 1; /* parare a raffica, senza niente da parare, stanca il braccio */ f.cam2 = s === 'parata' && !f.ok; this.vai(f, 'parata', l); f.ok = 0; f.inv2 = inv; return; }
    if (nome === 'finta') { if (!lib) return; this.vai(f, 'finta', l); f.cav = 0; f.hit = 0; return; }
    if (nome === 'linea') { if (s === 'linea' && l === f.l || !lib) return; this.vai(f, 'linea', l); f.hit = 0; return; }
    if (nome === 'invito') { if (!lib || s === 'invito' && l === f.l) return; this.vai(f, 'invito', l); return; }
    if (nome === 'lascia') { if (s === 'linea' || s === 'invito') { if (s === 'invito') f.inv = .3; this.vai(f, 'giu'); } return; }
    if (nome === 'presa' || nome === 'quarta' || nome === 'sotto') { if (!lib) { if (!i) f.poi = [az, .12]; return; } this.vai(f, nome); f.hit = 0; f.preso = 0; f.sch = 0; }
  }
  tell() { return (this.o.avv?.tell || .3) * (this.o.k || 1); }
  para(f) { return T.para * (f.i ? 1 : this.o.pk || 1); }
  posa(f) {
    const s = f.st, t = f.t, A = f.l; let q, k = 1; const base = POSE.guardia;
    if (s === 'guardia') { q = this.passi(f); k = dolce(t / .2); } else if (s === 'giu') { q = base; k = dolce(t / T.giu); }
    else if (s === 'carica') { q = POSE['carica' + A]; k = dolce(t / Math.min(f.T, .22)); if (f.T < .1) k *= .45; }
    else if (s === 'va' || s === 'resta') { // prima il braccio, poi il corpo
      const u = s === 'resta' ? 1 : cl(t / f.T, 0, 1), P0 = f.p0, br = dolce(u / .55), co = dolce((u - .12) / .88), m = f.lm ?? (f.l === 'A' ? 0 : 1), z = tra(POSE.puntaA, POSE.puntaB, m); q = P0.map((v, j) => { const c = j === 3 || j === 4 || j === 5 ? br : co; let w = v + (z[j] - v) * c; if (j === 3) w = v + (z[3] - z[0] - (v - P0[0])) * br + (z[0] - P0[0]) * co; if (j === 4) w += (z[4] - z[4]) * co; if (j === 7) w = Math.sin(Math.PI * co) * .09; return w; }); if (f.tc !== undefined) q[5] -= Math.sin(Math.PI * cl(f.tc / .13, 0, 1)) * (f.l1 === 'A' ? 4 : 10); return q; }
    else if (s === 'rientro') { q = base; k = dolce(t / T.rientro); }
    else if (s === 'parata') { q = POSE['parata' + A]; k = dolce((t - f.tardi) / T.entra); if (t < f.tardi) k = 0; if (t > this.para(f) + f.tardi) { const u = dolce((t - this.para(f) - f.tardi) / T.aVuoto); return tra(q, base, u); } }
    else if (s === 'deviato') { if (t < .34) { q = POSE.deviato; k = dolce(t / .10); } else { q = tra(POSE.deviato, base, dolce((t - .34) / (T.deviato - .34))); return q; } }
    else if (s === 'legato') { if (t < .4) { q = POSE.legato; k = dolce(t / .12); } else return tra(POSE.legato, base, dolce((t - .4) / (T.legato - .4))); }
    else if (s === 'colpito') { q = POSE.colpito; k = dolce(t / .16); }
    else if (s === 'linea') { q = POSE['linea' + A]; k = dolce(t / T.linea); } else if (s === 'finta') { q = POSE['linea' + A]; k = dolce(t / T.finta); }
    else if (s === 'invito') { q = POSE['invito' + A]; k = dolce(t / T.invito); }
    else if (s === 'presa') { q = POSE.presa; k = dolce(t / T.presa); } else if (s === 'vuoto') { q = base; k = dolce(t / T.vuoto); }
    else if (s === 'quarta' || s === 'sotto') { const E = T[s], F = T[s + 'T']; q = POSE[s]; if (t > F) return tra(q, base, dolce((t - F) / T[s + 'V'])); k = dolce(t / E); }
    return k >= 1 ? copia(q) : tra(f.p0, q, k);
  }
  // in guardia si cammina senza incrociare i piedi: il passo dipende dalla strada fatta
  passi(f) { const q = copia(POSE.guardia), u = ((f.pa % 1) + 1) % 1, a = cl(Math.abs(f.v) / .5, 0, 1), s = Math.sign(f.v) || 1, S = .17 * a, pie = (w) => w < .5 ? [S * (-1 + 2 * dolce(w * 2)), Math.sin(Math.PI * w * 2) * .06 * a] : [S * (1 - 2 * (w - .5) * 2), 0], A = pie(s > 0 ? u : (1 - u + .5) % 1), B = pie(s > 0 ? (u + .5) % 1 : (1 - u) % 1); q[6] += A[0] * .8; q[7] = A[1]; q[8] += B[0] * .8; q[9] = B[1]; const r = Math.sin(this.tt * 2.3 + f.i * 2) * .5 + .5; q[1] += -.015 * a + r * .012; q[4] += r * .014; q[5] += Math.sin(this.tt * 1.7 + f.i * 3) * 2.5; return q; }
  // un istante. c: [{ mv, az }, { mv, az }]
  passo(dt, c) {
    this.ev = []; this.tt += dt; if (!this.via) return this.ferma(dt); if (this.lock) dt *= .45; const [a, b] = this.f;
    for (const f of this.f) { const i = f.i, q = c[i] || {}, z = this.f[1 - i]; f.t += dt; if (f.poi && (f.poi[1] -= dt) <= 0) f.poi = null; if (f.inv > 0) f.inv -= dt; if (f.vp) f.vp *= Math.exp(-dt * .6); if (q.az) this.chiede(i, q.az); else if (f.poi) { const [az] = f.poi, n = f.n; this.chiede(i, az); if (f.n !== n) f.poi = null; } this.muovi(f, z, q, dt); this.stato(f, z, dt); f.p = this.posa(f); }
    this.osso(a); this.osso(b); this.contatti(); if (this.lock && (this.lock.t -= dt) <= 0) this.giudica();
    if (this.via && !this.lock) for (const f of this.f) if (Math.abs(f.x) > CAMPO && Math.sign(f.x) === -f.d) { this.chiudi([1 - f.i], 'corda'); break; }
  }
  ferma(dt) { for (const f of this.f) { f.t += dt; f.v *= Math.exp(-dt * 9); f.x += f.v * f.d * dt; if (f.st !== 'colpito' && f.st !== 'guardia' && f.t > .35) this.vai(f, 'guardia'); f.p = this.posa(f); this.osso(f); } }
  muovi(f, z, q, dt) {
    const s = f.st, piu = this.o.avv?.passo && f.i ? this.o.avv.passo : 1; let v = 0, acc = 13; if (LIBERI[s] || s === 'parata' || s === 'giu') v = (q.mv || 0) * (q.mv > 0 ? 1.45 : 1.55) * piu * (s === 'parata' ? .55 : s === 'linea' ? .7 : 1); else if (s === 'sotto' && f.t < .3) v = 1.0; else if (s === 'quarta' && f.t < .2) v = .3; else if (s === 'presa') v = 1.1; else if (s === 'deviato' && f.t < .2) v = -.2; else if (s === 'colpito') v = -.5; else if (s === 'rientro') v = 0;
    const D = this.misura(); if (v > 0 && LIBERI[s]) v *= dolce((D - 1.72) / .3); f.v += (v - f.v) * (1 - Math.exp(-dt * acc)); if (Math.abs(f.v) < .01 && !v) f.v = 0; const x0 = f.x; f.x += f.v * f.d * dt; const m = .95; if (this.misura() < m || (z.x - f.x) * f.d < m) f.x = z.x - f.d * m; f.pa += (f.x - x0) * f.d / .62; if (!f.v && Math.abs(f.pa % .5) > .02) f.pa += (Math.round(f.pa * 2) / 2 - f.pa) * Math.min(1, dt * 8);
    // chi è uscito in affondo e resta fermo col piede: il rientro riporta indietro, l’affondo non sposta il bacino di partenza
  }
  stato(f, z, dt) {
    const s = f.st, t = f.t; if (f.tc !== undefined && s === 'va') { f.tc += dt; const a = f.l1 === 'A' ? 0 : 1, k = dolce(f.tc / .13); f.lm = (1 - a) + (a - (1 - a)) * k; if (k > .5) f.l = f.l1; if (f.tc > .13) { f.tc = undefined; f.lm = a; } }
    if (s === 'va' && f.piu) { const u = t / f.T; f.T += .09; f.t = u * f.T; f.piu = 0; }
    if (s === 'carica' && t >= f.T) { this.vai(f, 'va'); f.T = f.risp ? T.risposta : T.va; f.lm = f.l === 'A' ? 0 : 1; f.tc = undefined; this.ev.push(['va', f.i]); }
    else if (s === 'finta' && t >= T.finta + (f.att || .1)) { this.vai(f, 'va'); f.T = T.va; f.lm = f.l === 'A' ? 0 : 1; f.tc = undefined; this.ev.push(['va', f.i]); if (f.cambia) { f.l1 = f.l === 'A' ? 'B' : 'A'; f.tc = 0; f.cambia = 0; } }
    else if (s === 'va' && t >= f.T) { this.vai(f, 'resta'); } else if (s === 'resta' && t >= T.resta) { this.vai(f, 'rientro'); f.lm = undefined; }
    else if (s === 'rientro' && t >= T.rientro || s === 'giu' && t >= T.giu || s === 'deviato' && t >= T.deviato || s === 'legato' && t >= T.legato || s === 'vuoto' && t >= T.vuoto || s === 'colpito' && t >= T.colpito) this.vai(f, 'guardia');
    else if (s === 'parata' && t >= this.para(f) + f.tardi + T.aVuoto) this.vai(f, 'guardia'); else if ((s === 'quarta' || s === 'sotto') && t >= T[s + 'T'] + T[s + 'V']) this.vai(f, 'guardia');
    else if (s === 'presa' && t >= T.presa) { // c’è un ferro da prendere? deve essere lì davanti, disteso, e vicino al mio
      const D = this.misura(), c = (z.st === 'linea' && z.t > .1 || z.st === 'finta' || z.st === 'va' && z.t < z.T * .8 || z.st === 'invito' && 0) && D < 2.5 + z.lu; if (c && !(z.tc !== undefined)) { this.vai(z, 'legato'); this.vai(f, 'va', 'A'); f.T = .27; f.lm = 0; f.tc = undefined; f.hit = 0; f.preso = 1; f.risp = 1; if (!f.i) this.conta.presaOk++; this.ev.push(['presa', f.i, (f.o.mano[0] + z.o.mano[0]) / 2, 1.25]); } else { this.vai(f, 'vuoto'); this.ev.push(['vuoto', f.i]); } }
  }
  contatti() {
    for (const f of this.f) {
      const z = this.f[1 - f.i], s = f.st, viva = s === 'va' && f.t > f.T * .3 || s === 'resta' || s === 'linea' && f.t > T.linea || s === 'quarta' && f.t > .1 && f.t < T.quartaT || s === 'sotto' && f.t > .1 && f.t < T.sottoT; if (!viva || f.hit) continue;
      if (s !== 'quarta' && s !== 'sotto' && z.st === 'parata' && z.t > z.tardi + .03 && z.t < this.para(z) + z.tardi && !z.ok) { const c = incrocio(f.o, z.o); if (c && (s === 'va' || s === 'resta')) { this.vai(f, 'deviato'); f.hit = 1; f.dev = z.inv2; z.ok = 1; z.vp = 0; z.okT = z.t; if (z.inv2) { f.t = -.12; if (!z.i) this.conta.invitoOk++; } if (!z.i) this.conta.parate++; this.ev.push(['parata', z.i, c.x, c.y]); continue; } }
      if (z.st === 'quarta' && z.t > .06 && z.t < T.quartaT + .05 && s !== 'quarta') { if (!z.sch && s === 'va' && f.t > f.T * .6 && this.misura() < 2.5) { z.sch = 1; this.ev.push(['schiva', z.i]); if (!z.i) this.conta.quartaOk++; } continue; }
      const h = tocca(f.o, z.o); if (z.st === 'sotto' && !z.sch && !h && s === 'va' && f.t > f.T * .7 && this.misura() < 2.6) { z.sch = 1; this.ev.push(['schiva', z.i]); if (!z.i) this.conta.sottoOk++; } if (!h) continue;
      if (this.lock && this.lock.chi.includes(f.i)) continue; f.hit = 1; if (!this.lock) this.lock = { t: T.incontro, chi: [] }; this.lock.chi.push(f.i); this.lock.come ||= s; z.segno = { k: h.dove, x: h.x, y: h.y }; const [ax, ay] = z.o.anca; this.segni[z.i].push([(h.x - ax) * z.d, h.y - ay, h.dove]); this.ev.push(['tocco', f.i, h.x, h.y, h.dove]);
    }
  }
  giudica() { const c = this.lock.chi, w = this.f[c[0]], z = this.f[1 - c[0]]; this.lock = null; if (c.length === 2) { this.segni.forEach(s => s.pop()); return this.chiudi([], 'incontro'); } const m = w.st; this.chiudi(c, m === 'quarta' ? 'quarta' : m === 'sotto' ? 'sotto' : m === 'linea' ? 'linea' : w.preso ? 'presa' : w.risp ? 'risposta' : w.cav ? 'cavazione' : z.st === 'rientro' || z.st === 'resta' ? 'rientro' : this.inPasso(z) ? 'tempo' : 'affondo'); }
  chiudi(chi, come) {
    this.via = false; let n = chi.slice(); if (come === 'incontro' && ++this.inc % 3 === 0) { n = [(this.f[0].via_ || 0) <= (this.f[1].via_ || 0) ? 0 : 1]; come = 'terzo'; } for (const i of n) this.pt[i]++; if (n.includes(0)) this.conta.date++; if (n.includes(1)) this.conta.prese++;
    for (const f of this.f) { f.v = 0; f.poi = null; if (chi.length === 1 && f.i !== chi[0] && come !== 'corda') this.vai(f, 'colpito'); } this.esito = { chi: n, come, tocco: chi }; this.ev.push(['fine', chi]);
  }
  get finita() { return Math.max(...this.pt) >= this.meta ; }
}
