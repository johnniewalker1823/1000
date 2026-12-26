// Una partita dell’accademia: il motore è js/rete.js, qui ci sono avversari con abitudini vere, il compagno di doppio, i colpi imparati e il campo disegnato.
import { Quindici, C, text, clamp } from '../../js/rete.js';
import { chi, stile, radice, note, MOTIVI } from './gente.js';
import { figura, tondo, ciglia } from './atleta.js';
import { fondale } from './fondali.js';
const hyp = Math.hypot;
export const FONDI = { terra: { fuori: '#9a5230', campo: '#c8683c', e: .76, att: .78, kick: 2.4 }, erba: { fuori: '#2f6a3c', campo: '#4c9450', e: .68, att: .88, kick: 1.3 }, cemento: { fuori: '#2b5a55', campo: '#3d6f9c', e: .74, att: .83, kick: 1.9 } };
export const misure = (o = {}) => ({ L: 11.89, A: 4.115, h: .95, eff: 5, vel: 4.2, rag: 1.5, v: [15, 30], vs: [24, 50], serv: 6.4, fin: .3, alt: 1.5, bas: .25, min: .8, fondo: 12.6, lob: 2, er: [.17, .11, .07], ritmo: 1, rp: .13, cp: '#e8f04a', suono: 'kick', avanza: true, cam: { cb: 17, vic: .79, hor: -.03 }, ...FONDI[o.suolo || 'terra'], ...o });
// nome del colpo: le stesse soglie del motore
export const nomeColpo = (g, vol, z, alt) => { const p = clamp(g.v / 1500, 0, 1), su = g.dy <= 0; return g.tap ? 'Dritto' : vol && z > alt * 1.15 && su ? 'Schiacciata' : su && p < .2 ? 'Pallonetto' : !su && p < .32 ? 'Smorzata' : !su ? 'Taglio' : 'Dritto'; };
export class Gara extends Quindici {
  // o: { avv: [id, id?], alleato: id, fondo, luogo, sa: { taglio, smorzata, pallonetto, rete, seconda }, note: quante note conosciute, stato, ora }
  constructor(api, o) {
    const cop = !!o.alleato || o.avv.length > 1, K = misure({ suolo: o.fondo, coppie: cop, A: cop ? 5.485 : 4.115, avanza: !!o.sa?.rete, op: o, fin: [.34, .3, .26][Math.max(0, ['facile', 'medio', 'difficile'].indexOf(api.opt.livello))] }); super(api, K); this.o = o; this.oss = {}; this.max = this.st.max;
    if (o.stato) { const s = o.stato; this.pt = [...s.pt]; this.gm = [...s.gm]; this.sets = [...s.sets]; this.serve = s.serve; this.tb_ = s.tb; this.turnoB = s.turnoB; this.st = { ...s.st }; this.score = s.score; this.oss = { ...s.oss }; this.fatti = s.fatti || 0; } else { this.serve = -1; this.fatti = 0; } this.falli = 0; this.nuovo();
  }
  stato() { return { pt: [...this.pt], gm: [...this.gm], sets: [...this.sets], serve: this.serve, tb: this.tb_, turnoB: this.turnoB, st: { ...this.st }, score: this.score, oss: { ...this.oss }, fatti: this.fatti }; }
  get sa() { return this.K.op.sa || {}; }
  resize() { const K = this.K, c = K.cam; this.fo = (this.W * .5 - 8) / (K.A * 1.1) * c.cb; this.hc = (this.H * c.vic - this.H * c.hor) * c.cb / this.fo; }
  get io() { return this.gio[0]; }
  avvRete(s) { return s < 0 ? this.gio.some(g => g.s > 0 && g.y < this.K.L * .5) : this.io.y > -this.K.L * .5; }
  // --- preparazione del punto ---
  nuovo() {
    const o = this.K.op; if (!this.gio[0].L) this.gio.forEach(g => { const id = g.s < 0 ? (g.k ? o.alleato : 'ale') : o.avv[g.k] || o.avv[0]; g.id = id; g.L = chi(id).A; g.nome = chi(id).nome; g.colN = chi(id).col; g.p = g.id === 'ale' ? null : { ...stile(id), ...(g.k && g.s > 0 && o.S2) }; g.es = 'calmo'; });
    this.pos = null; this.piano = null; this.ult = null; this.mot = null; this.motivo = ''; super.nuovo(); const K = this.K, lv = this.lv; this.rete = false; this.reteA = false;
    this.gio.forEach(g => { g.sw = 9; g.posa = null; if (!g.p) return; g.v0 = g.v = (g.p.vel + g.p.forza * .4) * [.94, 1, 1.03][lv]; g.rit = g.p.rit * Math.exp(-.5 * g.p.forza) * [1.3, 1, .8][lv]; g.fila = g.fila || 0; }); const ri = this.gio.find(g => g.s !== this.serve && Math.abs(g.y) > K.L * .9 && (!K.coppie || Math.sign(g.x) === Math.sign(-this.bat.x)));
    if (K.coppie) this.gio.forEach(g => { if (g !== this.bat && g !== ri) { const [x, y] = this.casa(g, 1); g.x = g.dx = (this.compagno(g).x > 0 ? -1 : 1) * Math.abs(x); g.y = g.dy = y; } }); else if (ri && ri.p?.pos === 'fondo') { ri.y = ri.dy = ri.s * (K.fondo + 1.2); }
    this.dirS = this.r() * 2 - 1; this.pro = this.bat; this.tb = this.now + (this.serve > 0 ? 1.4 : .3); this.gio.forEach(g => { g.es = this.importante() && g.p?.nervi > .2 ? 'paura' : g.id === 'ale' ? 'calmo' : 'duro'; });
  }
  compagno(g) { return this.gio.find(q => q.s === g.s && q !== g); }
  importante() { const [a, b] = this.pt; return this.tb_ ? a + b > 7 : (a >= 3 || b >= 3); }
  casa(g, fermo) {
    const K = this.K; if (g.s < 0 && !g.k) { if (this.pos) return this.pos; if (K.coppie) { const c = this.compagno(g); return [(c?.dx > 0 ? -1 : 1) * K.A * .5, this.rete ? -K.L * .27 : -K.fondo]; } return [0, this.rete ? -K.L * .27 : -K.fondo]; }
    if (K.coppie) { const c = this.compagno(g), av = fermo || (g.s < 0 ? this.st_rete?.[0] ?? 1 : this.st_rete?.[1] ?? 1), lob = this.ult?.n === 'Pallonetto' && this.chi === -g.s; let x; if (g.s < 0) { x = (this.io.dx > 0 ? -1 : 1) * K.A * .48; if (Math.abs(this.io.dx) < .8) x = (g.x > 0 ? 1 : -1) * K.A * .48; } else x = (g.k ? 1 : -1) * K.A * .5 * (g.inv || 1); return [x, g.s * (av && !lob && (g !== this.ultimoCheTira || g.p?.scende > this.r()) ? K.L * .28 : K.fondo)]; }
    const p = g.p || {}, y = this.reteA ? K.L * .27 : p.pos === 'fondo' ? K.fondo + 1.9 : p.pos === 'rete' ? K.L + .1 : K.fondo - .2; let x = 0; const d = this.dirs || [], u = d.at(-1); if (u && !fermo) { if (p.anticipa) x = -u * K.A * .36; if (p.impara && d.length >= 4 && d.slice(-4).every(q => q === u)) x = u * K.A * .42 * p.impara; } g.ombra = Math.sign(x); return [x, y];
  }
  // --- servizio ---
  batti(dx, pot, er) {
    const K = this.K, g = this.bat, A0 = K.A, s2 = this.falli; let kk = 0; if (g.p) { dx = this.dirS; pot = s2 ? .22 + g.p.serv * .15 : clamp(g.p.serv * [.8, 1, 1.1][this.lv] * (.85 + this.r() * .2), 0, 1); const n = this.importante() ? g.p.nervi : 0; er = K.A * (s2 ? .08 + g.p.df * .8 + n * .5 : .17 + g.p.serv * .08 + n * .3); } else if (s2 && this.sa.seconda) { kk = 1; pot = clamp(pot * 1.15, 0, .6); er *= .8; }
    K.A = 4.115; this.ult = { n: s2 ? (kk ? 'Carica' : 'Seconda') : 'Servizio', pot, s: this.serve }; this.kk = kk; this.pulS = kk ? .62 : s2 ? .3 : .12; super.batti(dx, pot, er); this.pulS = 0; K.A = A0; this.boxS = { x: this.boxS.x, y: K.serv }; this.colpoSuono(pot);
  }
  tiro(da, tx, ty, v, sp, er, pul) { return super.tiro(da, tx, ty, v, sp, er, this.pulS || (this.pulU ? Math.max(pul, this.pulU) : pul)); }
  colpoSuono(p) { this.play('legno', 70, 0, .05, .25 + p * .3); }
  passo(b, dt) { const v = b.vz, e = super.passo(b, dt); if (e === 'terra' && b.kk) { b.vz *= 1.28; b.kk = 0; } return e; }
  // --- ogni volta che la palla parte ---
  lancio(b, s) {
    if (this.kk) { b.kk = 1; this.kk = 0; } const g = s < 0 ? null : this.inc?.g; this.ultimoCheTira = this.serv ? this.bat : (this.tira || this.inc?.g); this.tira = null;
    if (s < 0) { this.pos = null; const n = this.ult?.n; this.gio.forEach(q => { if (q.s > 0 && q.p) q.v = q.v0 * (n === 'Smorzata' ? q.p.avanti : n === 'Pallonetto' ? q.p.indietro : 1); }); }
    this.gio.forEach(q => { q.posa = null; q.tira = 0; }); super.lancio(b, s); const i = this.inc; if (this.ultimoCheTira) this.ultimoCheTira.tira = this.now;
    if (!i && s > 0) { const q = this.gio.filter(x => x.s < 0).sort((a, c) => hyp(a.x - b.x, a.y) - hyp(c.x - b.x, c.y))[0]; if (q) { q.dx = clamp(b.x + b.vx * .9, -K_(this) * 1.2, K_(this) * 1.2); } }
    if (i && i.g.p) { i.da = this.colpi; this.piano = this.decidi(i.g, i); } this.tCorr = this.now;
  }
  // --- che cosa farà chi non è guidato: si sa dal momento in cui parte verso la palla, e si vede dalla posa ---
  decidi(g, i) {
    const K = this.K, r = this.r, p = g.p, s = g.s, av = this.gio.filter(q => q.s !== s), reteU = av.some(q => Math.abs(q.y) < K.L * .5 || Math.abs(q.dy) < K.L * .5), mx = K.coppie ? (r() < .4 ? 0 : r.pick([-1, 1])) : av[0].x; let dir = K.coppie ? (mx === 0 ? 0 : mx) : r() < p.apre * [.75, 1, 1.1][this.lv] ? (mx > 0 ? -1 : mx < 0 ? 1 : r.pick([-1, 1])) : r.pick([-1, 1]), t = 'piatto';
    if (i.vol && i.z > K.alt * 1.15) t = 'schiaccia'; else if (p.schema) { t = p.schema[g.fila++ % p.schema.length]; if (reteU && t === 'smorzata') t = 'lob'; } else if (reteU && r() < p.lob * [.6, 1, 1.1][this.lv]) t = 'lob'; else if (!reteU && r() < p.smorz && Math.abs(i.y) < K.L * 1.1) t = 'smorzata'; else if (r() < p.tagl) t = 'taglio'; else if (r() < p.pot) t = 'forte';
    const rov = this.rovescio(g, i); if (p.rovTaglio && rov && t !== 'schiaccia' && t !== 'lob') t = 'taglio';
    return { t, dir, x: K.A * (.5 + r() * .36 + clamp(p.forza, -1, 2) * .045), y: K.L * (t === 'smorzata' ? .3 : t === 'lob' ? .8 : p.prof - .1 + r() * .16), rov, scende: K.coppie ? 0 : r() < p.scende };
  }
  rovescio(g, i) { return (i.x > (g.x0 ?? g.x) ? 1 : -1) * -g.s * (g.p?.manc ? -1 : 1) < 0; }
  rispondi(i) { this.tocca(i, i.g); }
  tocca(i, g) {
    const K = this.K, r = this.r, b = this.b, p = g.p, s = g.s, P = this.piano || this.decidi(g, i), u = this.ult || {}, pot = Math.min(1, p.pot + (s > 0 ? Math.max(0, this.colpi - 7) * .05 : 0)), imp = this.importante(), ris = this.serv; const f = p.forza, fe = Math.exp(-.7 * f); let e = p.prec * fe * [1.22, 1, .86][this.lv], w = null; const agg = (k, v) => { if (v > 0) { v *= [.78, .64, .56][this.lv]; e += v; if (!w || v > w[1]) w = [k, v]; } else e += v; };
    const str = clamp(i.sf - .72, 0, .5), alta = u.n === 'Pallonetto' || i.z > 1.35, schi = P.t === 'schiaccia', vin = clamp(hyp(b.vx, b.vy) / K.v[1] - .55, 0, .6);
    if (s > 0) { if (u.n === 'Taglio' && !ris) agg('basso', p.basso * (.7 + (u.q || 0) * .5)); if (alta && !schi) agg('alto', p.alto); if (P.rov) agg('rov', p.rov); if (u.n === 'Smorzata') agg('corto', p.corto); if (imp) agg('nervi', p.nervi); agg('lungo', Math.max(0, this.colpi - 4) * p.lungo + Math.max(0, this.colpi - 11) * .022); if (p.veloce > 0 && u.n === 'Dritto' && u.pot > .6) agg('veloce', p.veloce); if (p.veloce < 0) e += u.pot > .6 && u.n === 'Dritto' ? p.veloce * .1 : 0; if (p.piano && (u.n === 'Pallonetto' || u.pot < .32 && !ris)) agg('piano', p.piano); if (u.n === 'Carica') agg('alto', .08); if (K.coppie && p.centro && Math.abs(b.x) < 1.5 && !ris) agg('centro', p.centro); if (g.ombra && u.dir && g.ombra !== u.dir) agg('contro', .12); } else e *= .8;
    agg('corsa', str * .8 * fe); e += vin * .16 * fe; if (ris) e *= .75;
    const V0 = 15, V1 = 28 + pot * 12 + f * 5; let v = V0 + (V1 - V0) * clamp((P.t === 'forte' ? .72 : P.t === 'taglio' ? .08 : .1 + pot * .42) + r() * .16, 0, 1) * (1 - str * 1.1) * [.88, 1, 1.03][this.lv], sp = .4 + r() * .35, pul = P.t === 'forte' ? .3 : .45, ty = P.y, tx = P.dir * P.x; if (P.t !== 'forte' && P.t !== 'taglio' && P.rov) v *= 1 - p.rov * .3; if (u.n === 'Taglio' && s > 0) v *= 1 - p.basso * .35; if (u.n === 'Seconda' && ris) { v *= 1.18; } if (p.veloce < 0 && u.n === 'Dritto') v *= 1 + u.pot * .22;
    if (!K.coppie && s > 0) { const mx = this.io.x; if (Math.abs(mx) > K.A * .3 && r() < p.apre * .6) tx = -Math.sign(mx) * P.x; } else if (K.coppie && P.dir === 0) tx = (r() - .5) * 1.6;
    if (str > .3 || g.gomma) { sp = -.3; v = Math.min(v, K.v[0] * 1.05); ty = K.L * .6; } if (P.t === 'taglio') { sp = -.7; } if (P.t === 'lob') { v = hyp(tx - b.x, ty + Math.abs(b.y)) / K.lob; pul = .7; sp = .1; } if (P.t === 'smorzata') { v = K.v[0] * .6; sp = -.55; pul = .34; } if (schi) { v = K.v[1] * 1.05; pul = .05; ty = K.L * .6; sp = .2; } else if (i.vol) { v *= .92; ty = K.L * (.5 + r() * .22); }
    g.sw = 0; g.dir = b.x > g.x ? 1 : -1; const era = this.serv; this.serv = false; this.toccata = true; this.mot = w; if (s > 0) this.reteA = !K.coppie && (P.scende || Math.abs(b.y) < K.L * .5 && p.pos !== 'fondo'); this.tira = g; const pa = { n: P.t, s, pot: clamp((v - K.v[0]) / (K.v[1] - K.v[0]), 0, 1), dir: Math.sign(tx), sf: i.sf };
    const pal = this.tiro({ x: b.x, y: b.y, z: Math.max(.05, b.z) }, tx, -s * ty, v, sp, K.A * e, pul); this.colpoSuono(pa.pot); const vecchio = this.ult; this.ult = pa; this.prec_ = vecchio; this.piano = null; this.lancio(pal, s); if (era) this.risposta = 1;
  }
  // --- il colpo di chi gioca: solo i gesti imparati ---
  gioca(g, ts) {
    const K = this.K, sa = this.sa, i = this.inc, b = this.b; let n = nomeColpo(g, i.vol, b.z, K.alt); if (n === 'Taglio' && !sa.taglio || n === 'Smorzata' && !sa.smorzata) g = { ...g, dy: -Math.abs(g.dy) - 1, v: Math.max(g.v, 560) }; else if (n === 'Pallonetto' && !sa.pallonetto) g = { ...g, v: 420 }; n = nomeColpo(g, i.vol, b.z, K.alt);
    const q = clamp(1 - Math.max(0, Math.abs(ts - i.at) - K.fin * .22) / K.fin, .05, 1); this.ult = { n, pot: clamp(g.v / 1500, 0, 1), q, s: -1, dir: Math.abs(g.dx) > this.W * .05 ? Math.sign(g.dx) : 0, vol: i.vol }; if (this.ult.dir) (this.dirs = [...(this.dirs || []).slice(-6), this.ult.dir]); this.mot = null; this.tira = i.g; const r0 = this.rete; this.lettoSchema = i.g.y > -K.L * .55 && this.prec_n === 'smorzata'; this.pulU = n === 'Taglio' ? .34 : n === 'Smorzata' ? .4 : .2; super.gioca(g, ts); this.pulU = 0; this.colpoSuono(this.ult.pot); if (!sa.rete) this.rete = false; else if (r0 && n !== 'Pallonetto') this.rete = true; if (n !== 'Dritto' && q > .5) this.st[n] = (this.st[n] || 0) + 1;
  }
  // --- fine del punto: si guarda perché ---
  perde(s, m) {
    if (this.fase === 'fine') return; const u = this.ult || {}, g = this.gio.find(q => q.s > 0); let k = null; if (s > 0) { if (this.chi > 0) k = this.mot?.[1] > .05 ? this.mot[0] : null; else if (m === 'Vincente' || m === 'Ace') { k = u.n === 'Smorzata' ? 'corto' : u.n === 'Pallonetto' && (this.reteA || this.K.coppie) ? 'scavalca' : g?.ombra && u.dir && g.ombra !== u.dir ? 'contro' : this.K.coppie && Math.abs(this.b.x) < 1.6 ? 'centro' : u.vol ? 'volo' : null; } } if (k === 'alto' && this.reteA) k = 'scavalca';
    const f0 = this.falli; super.perde(s, m); if (this.scr === 'Seconda palla') return; this.fatti++; this.motivo = k ? MOTIVI[k] : ''; if (k && this.o) this.oss[k] = (this.oss[k] || 0) + 1; this.gio.forEach(q => { const v = q.s === -s; q.es = v ? (q.s < 0 ? 'ride' : 'sorride') : m === 'Doppio fallo' || q.p?.nervi > .2 ? 'rabbia' : 'triste'; }); if (this.o) this.K.op.dopo?.(this);
  }
  evento(e) { const K = this.K; if (e === 'terra' && this.serv && !this.valida && K.coppie && Math.abs(this.b.x) > 4.18 && Math.sign(this.b.y) !== this.chi) { this.segno = { x: this.b.x, y: this.b.y, t: 1 }; return this.perde(this.chi, 'Fuori'); } super.evento(e); }
  // --- dita: la striscia colpisce, il tocco sceglie dove aspettare ---
  comando(g) { if (this.fase === 'gioco' && (this.inc?.g.k && this.inc.g.s < 0)) return; if (this.bat?.p && this.fase === 'batti') return; super.comando(g); }
  lift(p) { const d = this.d; if (d?.id === p.id && this.fase === 'gioco' && (this.chi < 0 || this.inc?.g.p && this.inc.g.s < 0) && hyp(p.x - d.x, p.y - d.y) < 20) { this.d = null; return this.aspetta(p.x, p.y); } super.lift(p); }
  aspetta(px, py) { const K = this.K, s = py / this.H; let y = -K.fondo; for (let k = -K.L * 1.12; k < -1.500; k += .3) if (this.P(0, k)[1] > py) y = k; if (s > .76) y = -K.fondo; const q = this.P(0, y)[2], x = clamp((px - this.W / 2) / q, -K.A * 1.05, K.A * 1.05); if (!this.sa.rete) y = Math.min(y, -K.L * .72); this.rete = y > -K.L * .5; this.pos = [x, clamp(y, -K.fondo - .6, -K.L * .2)]; this.segnoP = { x, y: this.pos[1], t: 1 }; const g = this.io; if (this.inc?.g !== g) { g.dx = x; g.dy = this.pos[1]; } this.tPos = this.now; }
  logica(dt) {
    const i = this.inc, K = this.K; this.gio.forEach(g => { g.xp = g.x; g.yp = g.y; });
    if (this.fase === 'gioco' && i && this.chi > 0 && i.g.p && this.now >= i.at) { if (i.ok && hyp(i.g.x - this.b.x, i.g.y - this.b.y) < K.rag * 1.3) this.tocca(i, i.g); else this.inc = null; }
    if (this.fase === 'batti' && this.serve < 0 && this.bat.p) { if (this.now > this.tb + .7) this.lanci ??= this.now; if (this.lanci && this.now - this.lanci > .62) this.batti(0, 0, 0); }
    // chi si muove troppo presto si fa leggere: chi è attento tira dall’altra parte
    if (this.piano && this.pos && this.chi < 0 && i && !this.piano.visto && i.at - this.now > .5 && this.tPos && this.now - this.tPos > .15) { this.piano.visto = 1; const d = Math.sign(this.pos[0]); if (Math.abs(this.pos[0]) > 1 && this.r() < i.g.p.apre) this.piano.dir = -d; }
    super.logica(dt); if (this.piano && i?.g.p) { const m = i.at - this.now; if (m < .75) i.g.posa = this.piano; } this.gio.forEach(g => { const vx = (g.x - g.xp) / Math.max(.001, dt), vy = (g.y - g.yp) / Math.max(.001, dt); g.vis = passoCampo(g, vx, vy, dt); });
  }
  // --- gioca da solo (prove automatiche): tipo 'caso', 'solido', 'legge' ---
  cervello(tipo = 'solido', mano = .5) {
    const K = this.K, r = this.r, i = this.inc; if (this.fase === 'batti' && this.serve < 0 && !this.bat.p) { if (!this.lanci) { if (this.now > this.tb + .3) this.comando({ tap: true, dx: 0, dy: 0, v: 0 }); } else if (this.now - this.lanci > .6 + (tipo === 'caso' ? (r() - .5) * .5 : (r() - .5) * .1)) this.comando({ dx: (r() - .5) * 200, dy: -90, v: tipo === 'caso' ? 300 + r() * 1400 : 900 }); return; }
    if (this.fase !== 'gioco') return; const op = this.gio.find(g => g.s > 0), p = op.p;
    if (this.chi < 0 && tipo === 'legge' && this.piano && i && !this.letto) { const m = i.at - this.now; if (m < .3) { this.letto = 1; if (r() < .75) { const P = this.piano, f = P.t === 'smorzata' ? -K.L * .75 : -K.fondo; this.pos = [P.dir * K.A * .3, f]; if (K.coppie) this.pos = null; else { this.io.dx = this.pos[0]; this.io.dy = f; } } } }
    if (this.chi > 0 && i && !i.g.p && !this.gesto && this.now - i.at > -.03) {
      this.letto = 0; const L = this.W * .3, aim = d => d * L * (.35 + r() * .45); let q; if (tipo === 'caso') q = { dx: (r() - .5) * 240, dy: (r() - .5) * 200, v: 100 + r() * 1600 }; else {
        const lato = op.x > .4 ? -1 : op.x < -.4 ? 1 : r.pick([-1, 1]); q = { dx: aim(lato), dy: -70, v: 700 + r() * 500 };
        if (tipo === 'legge') { const imp = this.importante(), sa = this.sa, vicino = i.y > -K.L * .7; const reteA = this.avvRete(-1); if (K.coppie) { q = r() < .35 && sa.pallonetto ? { dx: aim(r.pick([-1, 1])), dy: -60, v: 220 } : { dx: (r() - .5) * 30, dy: -70, v: 850 }; } else if (reteA && sa.pallonetto && r() < .65) q = { dx: aim(lato), dy: -60, v: 220 }; else if (reteA && sa.taglio && p.basso > .15 && r() < .5) q = { dx: aim(lato), dy: 60, v: 760 }; else if (p.corto >= .2 && sa.smorzata && op.y > K.L * .95 && i.y > -K.L * 1.02 && r() < .6) q = { dx: aim(lato), dy: 50, v: 360 }; else if (p.basso >= .2 && sa.taglio && r() < .75) q = { dx: aim(lato), dy: 60, v: 800 }; else if (p.piano && sa.pallonetto && r() < .5) q = { dx: aim(lato), dy: -60, v: 240 }; else if (p.nervi > .2 && imp || p.lungo > .013) q = { dx: aim(lato), dy: -70, v: 620 }; else if (p.anticipa && this.dirs?.length && r() < .7) q = { dx: aim(this.dirs.at(-1)), dy: -70, v: 900 }; else if (p.rov > .2 && !p.manc) q = { dx: aim(1), dy: -70, v: 850 }; else if (p.alto > .2 && sa.pallonetto && r() < .4) q = { dx: aim(1), dy: -60, v: 240 }; }
      } this.gesto = { ...q, t: i.at + (tipo === 'caso' ? (r() - .5) * 1.1 : (r() + r() - 1) * K.fin * (1.5 - mano)) };
    }
  }
  demo() { this.auto = 'legge'; }
  // --- disegno ---
  campo() { fondale(this, this.K.op); const K = this.K, L = K.L, A = 4.115, D = 5.485; this.quad(-D, -L, D, L, K.campo); this.trama(); this.linea([[-A, -L, -A, L], [A, -L, A, L], [-D, -L, -D, L], [D, -L, D, L], [-D, -L, D, -L], [-D, L, D, L], [-A, -6.4, A, -6.4], [-A, 6.4, A, 6.4], [0, -6.4, 0, 6.4], [0, -L, 0, -L + .3], [0, L - .3, 0, L]], .05, this.K.op.ora === 'notte' ? '#c8d4e0' : '#fffaf0'); }
  trama() { const g = this.g, K = this.K, f = K.op.fondo || 'terra'; if (f === 'erba') for (let i = 0; i < 8; i++) this.quad(-5.485 + i * 1.371, -K.L, -5.485 + (i + .5) * 1.371, K.L, '#ffffff10'); else if (f === 'terra') { this.quad(-3, -K.L - 1.4, 3, -K.L + .2, '#7a381c22'); this.quad(-3, K.L - .2, 3, K.L + 1.4, '#7a381c22'); if (!this.tr_) { const r = this.r; this.tr_ = Array.from({ length: 60 }, () => [(r() - .5) * 10.9, (r() - .5) * 23.6, .1 + r() * .5]); } for (const [x, y, w] of this.tr_) this.quad(x, y, x + w, y + .05, '#ffd0a01c'); } }
  omino(q) {
    const c = this.g, [x, y, s0] = this.P(q.x, q.y), s = s0 * 1.86 / 100 * (q.s > 0 ? 1.55 * (this.zoom || 1) : 1.14), v = q.vis || {}, fr = q.s > 0 ? 1 : -1, bt = this.fase === 'batti' && this.bat === q, alza = bt && this.lanci, d = q.dir || 1, sw = clamp(q.sw / .3, 0, 1), P = q.posa; let br, incl = 0, giu = 0, largo = 4;
    const lat = Math.abs(v.vx || 0) > 1.6 ? clamp((v.vx || 0) / 4, -1, 1) : 0; let fx = lat * .85, fy = fr;
    if (alza) { const t = clamp((this.now - this.lanci) / .6, 0, 1); br = { s: [[-d * 14, -90], [-d * 10, -84 - 24 * Math.sin(t * 1.6)]], d: [[d * 17, -76], [d * 20, -92 - t * 4], d > 0 ? -1.1 - t * .9 : -2 + t * .9] }; fx = d * .35; }
    else if (q.sw < .42) { const k = Math.sin(sw * Math.PI / 2), serv = q.batte, a = serv ? -2.2 + k * 2.6 : -.5 + (1 - k) * 1.8, mx = d * (22 - k * 26), my = serv ? -104 + k * 46 : -58 - k * 22; br = { d: [[d * 16, -68 - (serv ? 16 * (1 - k) : 0)], [mx, my], d > 0 ? a - k * 1.6 : Math.PI - a + k * 1.6], s: [[-d * 15, -64], [-d * 12, -52]] }; incl = -d * k * 3; giu = 2; fx = d * (.5 - k); }
    else if (P && (P.t || P.k)) { const t = P.t, lean = P.dir || 0; incl = lean * 4.5; const F = { forte: [[d * 20, -80], [d * 24, -92], d > 0 ? -.9 : Math.PI + .9], piatto: [[d * 18, -66], [d * 27, -62], d > 0 ? -.15 : Math.PI + .15], taglio: [[d * 17, -76], [d * 20, -90], d > 0 ? -2 : -1.1], smorzata: [[d * 14, -62], [d * 20, -50], d > 0 ? .5 : Math.PI - .5], lob: [[d * 16, -58], [d * 19, -40], d > 0 ? 1.1 : Math.PI - 1.1], schiaccia: [[d * 15, -88], [d * 13, -106], d > 0 ? -1.4 : -1.7] }[t] || [[d * 18, -66], [d * 27, -62], 0]; br = { d: F, s: t === 'schiaccia' ? [[-d * 12, -92], [-d * 9, -108]] : [[-d * 14, -66], [-d * 6, -56]] }; giu = t === 'lob' || t === 'smorzata' ? 5 : 2; fx = lean * .3 + d * .2; }
    else if (q.s < 0 && this.inc?.g === q && this.chi > 0 && !q.p) { br = { d: [[d * 18, -66], [d * 26, -66], d > 0 ? -.5 : Math.PI + .5], s: [[-d * 14, -64], [-d * 8, -54]] }; fx = fx || d * .4; }
    else { br = { d: [[13, -62], [8, -52], -1.05], s: [[-13, -62], [-3, -50]] }; giu = 1.500; }
    const tr = this.importante() && q.p?.nervi > .2 && this.fase !== 'fine' ? Math.sin(this.now * 38) * .7 : 0; c.save(); c.translate(x + tr * s, y); c.scale(s, s); figura(c, q.L, { e: v.e, fx, fy: Math.abs(fx) > .75 ? fy * .5 : fy, es: q.es, br, incl, giu, largo: (v.e?.am || 0) < .3 ? largo : 0, sport: 1, bat: ciglia(this.now, q.k + q.s) }); c.restore();
  }
  mirino() { const i = this.inc, g = this.g, K = this.K; if (this.segnoP && (this.segnoP.t -= this.dt * 1.4) > 0) { const [x, y, s] = this.P(this.segnoP.x, this.segnoP.y); g.strokeStyle = '#ffc233'; g.globalAlpha = this.segnoP.t; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, s * .8, s * .3, 0, 0, 7); g.stroke(); g.globalAlpha = 1; } }
  dietro() { this.mirino(); const i = this.inc; if (i && i.g.p) i.fatto = 1; }
  tabella() {
    const g = this.g, W = this.W, N = ['0', '15', '30', '40'], [a, b] = this.pt, s = i => { const x = this.pt[i], y = this.pt[1 - i]; return this.tb_ ? x : x < 4 && !(x >= 3 && y >= 3) ? N[x] : x > y ? 'V' : '40'; }, sq = [this.gio.filter(q => q.s < 0), this.gio.filter(q => q.s > 0)], cop = this.K.coppie; g.fillStyle = '#0d2526'; g.fillRect(0, 0, W, 86); g.fillStyle = '#163a3b'; g.fillRect(0, 84, W, 2); const m = (W - 58) / 2 + 2;
    sq.forEach((l, i) => { const y = 23 + i * 40; l.forEach((q, k) => tondo(g, q.L, 24 + k * 26, y, 17, q.es, q.colN, this.now)); const x = cop ? 78 : 50; text(g, l.map(q => q.nome).join(' e '), x, y - 1, cop ? 17 : 21, l[0].colN, 'left', W - 58 - 92 - x, 800); if ((this.serve < 0) === !i) { g.fillStyle = C.yel; g.beginPath(); g.arc(W - 58 - 88, y, 5, 0, 7); g.fill(); } if (this.setM > 1) text(g, this.sets[i], W - 58 - 72, y, 20, C.dim); text(g, this.gm[i], W - 58 - 50, y, 25, C.ink); text(g, s(i), W - 58 - 16, y, 25, C.yel); });
  }
  frame(now) {
    this.begin(now, this.K.fuori); if (this.auto) this.cervello(this.auto, .6); this.logica(this.dt); if (this.fase === 'batti') this.gio.forEach(q => { q.batte = this.bat === q; }); this.campo(); this.scena(); this.tabella(); const H = this.H, W = this.W, g = this.g; const targa = (t, y, px, c, sf = '#0d2526d0') => { g.font = `800 ${px}px Display, sans-serif`; const w = Math.min(W - 20, g.measureText(t).width + 30); g.fillStyle = sf; g.beginPath(); g.roundRect(W / 2 - w / 2, y - px * .75, w, px * 1.5, 10); g.fill(); text(g, t, W / 2, y + 1, px, c, 'center', W - 40, 800); };
    if (this.fase === 'fine') { targa(this.scr, 116, 30, this.vin < 0 ? C.yel : C.ink); if (this.motivo) targa(this.motivo, 156, 18, C.mint); } else if (this.fase === 'batti' && this.serve < 0 && !this.bat.p) targa(this.lanci ? 'Striscia quando la palla è in alto' : this.falli ? 'Seconda palla: tocca per lanciarla' : 'Tocca per lanciare la palla', H * .86, 18, C.ink); else if (this.fatti < 4 && this.fase === 'gioco' && !this.inc?.g.p) { if (this.chi > 0) targa('Striscia quando il cerchio si chiude', H * .86, 18, C.ink); } else if (this.fatti < 5 && this.fase === 'gioco' && this.chi < 0) targa('Tocca il campo per scegliere dove aspettare', H * .86, 17, C.dim);
    if (this.d) { g.strokeStyle = C.yel + '90'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); this.d.q.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
    if (this.sa.rete && !this.over) this.btn(this.rete ? 'A fondo' : 'A rete', W - 106, H - 62, 96, 50, () => { this.rete = !this.rete; this.pos = null; const g = this.io; if (this.fase === 'gioco' && g !== this.inc?.g) [g.dx, g.dy] = this.casa(g); }, { bg: C.up, fg: C.ink, px: 20 }); this.fx.draw(g, now);
  }
}
const K_ = g => g.K.A;
import { passi, volta } from '../../js/passo.js';
export function passoCampo(g, vx, vy, dt) { const e = g.ec ||= {}; passi(e, Math.hypot(vx, vy) * 53, dt, 1); g.vxs = (g.vxs || 0) + (vx - (g.vxs || 0)) * (1 - Math.exp(-dt * 10)); return { e, vx: g.vxs }; }
