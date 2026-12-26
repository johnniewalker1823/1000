// Come tira ciascuno. Una mente vede le cose con un ritardo, come chiunque: una finta o una cavazione la ingannano davvero. File puro.
import { ARRIVO, CAMPO } from './duello.js';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// mis: distanza che cerca · agg: quanto attacca · alto: quanto spesso in alto · tell: quanto dura la preparazione · par: quanto para · vede: ritardo in secondi · doppia: capisce la cavazione
// fin: finte · lin: braccio lungo · passo: velocità dei piedi · corre: attacca appena si avanza · aspetta: non comincia mai · punisce: colpisce chi rientra · impara: conta le abitudini
export const MODI = {
  base: { mis: 2.55, agg: .6, alto: .5, tell: .32, par: .5, vede: .24, doppia: .2, fin: 0, lin: 0, passo: 1, corre: 0, aspetta: 0, punisce: .5, risp: .7, dopo: 1, fuga: .1 },
  nino: { agg: .75, alto: 1, tell: .44, par: .2, vede: .30, doppia: 0, punisce: .15, risp: .3, mis: 2.5 },
  berto: { agg: .45, alto: .12, tell: .33, par: .55, vede: .245, doppia: .15, corre: .95, punisce: .5, risp: .45, mis: 2.75, passo: 1.06, dopo: .55 },
  corrado: { agg: .05, alto: .5, tell: .36, par: .97, vede: .16, doppia: .06, punisce: .6, risp: .9, mis: 2.55, sistema: 1, dopo: 1.6, aspetta: .7 },
  rocco: { agg: .22, alto: .5, tell: .34, par: .55, vede: .23, doppia: .3, lin: 1, sfila: .3, lu: .1, punisce: .4, risp: .65, mis: 2.35, passo: .8, fuga: 0 },
  matthias: { agg: 0, alto: .5, tell: .32, par: .85, vede: .18, doppia: .45, aspetta: 1, punisce: 1, risp: .8, mis: 2.95, passo: 1.1, fuga: .8, segue: .96 },
  ippolito: { agg: .8, alto: .5, tell: .30, par: .35, vede: .24, doppia: .2, fin: .72, punisce: .5, risp: .55, mis: 2.6 },
  elena: { agg: .55, alto: .5, tell: .28, par: .8, vede: .185, doppia: .4, fin: .28, punisce: .85, risp: .85, mis: 2.62, impara: 1, lin: .12, segue: .5, passo: 1.05, usaQ: .12 },
  gaspare: { agg: .35, alto: .5, tell: .30, par: .5, vede: .19, doppia: .4, punisce: .8, risp: .8, mis: 2.6, usaS: .75 },
  berto2: { agg: .5, alto: .35, tell: .31, par: .45, vede: .24, doppia: .2, corre: .8, frena: .5, punisce: .6, risp: .7, mis: 2.7, passo: 1.1 },
  rocco2: { agg: .3, alto: .5, tell: .32, par: .6, vede: .17, doppia: .4, lin: .9, lu: .1, sfila: .8, punisce: .6, risp: .75, mis: 2.35, passo: .85 },
  matthias2: { agg: .12, alto: .5, tell: .30, par: .7, vede: .18, doppia: .45, aspetta: .7, punisce: 1, risp: .85, mis: 2.85, passo: 1.1, fuga: .7, segue: .6, fin: .3 },
  corrado2: { agg: .3, alto: .5, tell: .32, par: .95, vede: .17, doppia: .62, punisce: .75, risp: .9, mis: 2.55, sistema: .7, dopo: 1.2 },
  // i maestri a lezione: fanno una cosa sola, e la fanno vedere bene
  Lparata: { mis: 2.42, agg: 1.5, alto: .5, tell: .42, par: 0, doppia: 0, punisce: 0, risp: 0, fuga: 0, dopo: 1.1, sordo: 1, alterna: 1 },
  Lcavazione: { mis: 2.35, agg: 0, par: 1, vede: .15, doppia: 0, punisce: 0, risp: 0, fuga: 0, sordo: 1 },
  Lpresa: { mis: 2.4, agg: 0, par: .9, vede: .16, doppia: .9, lin: 1, punisce: 0, risp: .4, fuga: 0, passo: .7, sordo: 1 },
  Linvito: { mis: 2.45, agg: 0, par: .1, vede: .16, doppia: .8, aspetta: 1, segue: 1, punisce: .2, risp: .3, fuga: 0, tell: .4, sordo: 1 },
  Lquarta: { mis: 2.42, agg: 1.4, par: .9, vede: .16, doppia: .8, fin: .75, tell: .36, punisce: .3, risp: .2, fuga: 0, dopo: 1.2, sordo: 1 },
  Lsotto: { mis: 2.42, agg: 1.3, alto: .72, par: .9, vede: .16, doppia: .8, tell: .46, punisce: .3, risp: .2, fuga: 0, dopo: 1.2, sordo: 1 }
};
export const modo = id => ({ ...MODI.base, ...MODI[id] });
export const altra = l => l === 'A' ? 'B' : 'A';
export class Mente {
  constructor(id, r = Math.random, lv = 1, extra) { this.S = { ...modo(id), ...extra }; this.S.mis += .08; this.r = r; this.lv = lv; this.rit = this.S.vede * [1.12, 1, .88][lv]; this.reset(); this.st = { pA: 1, pB: 1, qA: 1, qB: 1, cav: 0, tot: 0 }; this.fre = 0; this.fc = 0; }
  reset() { this.iv = this.nd = this.co = this.pv = this.vl = this.zn = this.cvn = null; this.inA = this.sf = this.sc = 0; this.mem = []; this.vis = 0; this.cd = .5 + this.r() * .8; this.osc = this.r() * 6; this.piano = null; this.lin = .7 + this.r() * .9; this.um = 0; this.ap = 0; this.tS = 1 + this.r() * 2; this.az = null; this.en = 0; }
  // quello che si è visto di chi sta di fronte, colpo dopo colpo
  nota(z) { if (z.st === 'va' && z.tc !== undefined && this.cvn !== z.n) { this.cvn = z.n; this.fc++; } if (z.n === this.zn) return; this.zn = z.n; const s = this.st; if ({ presa: 1, quarta: 1, sotto: 1, invito: 1 }[z.st] || z.st === 'parata' && !this.inA0) this.fre += .75; if (z.st === 'va') { this.fre++; s['p' + z.l]++; s.tot++; this.cv = z.cav || 0; } if (z.st === 'parata') { s['q' + z.l]++; if (!this.inA0) this.fp = (this.fp || 0) + 1; } if (z.st === 'quarta' || z.st === 'sotto') this.fs = (this.fs || 0) + 1; if (z.st === 'resta' && z.cav) s.cav++; }
  pensa(A, i, dt) {
    const S = this.S, r = this.r, f = A.f[i], z = A.f[1 - i], D = A.misura(), lib = f.st === 'guardia' || f.st === 'invito' || f.st === 'linea', c = { mv: 0, az: null }, letto = clamp((this.fre - 1.7) / 1.5, 0, 1), lettoC = clamp((this.fc - 1) / 1.3, 0, 1), O = A.oss, segna = k => { O[k] = (O[k] || 0) + 1; }; this.nota(z); if (S.sordo) { this.fre = this.fc = 0; } this.fre *= Math.exp(-dt * .32); this.fc *= Math.exp(-dt * .32); this.fp = (this.fp || 0) * Math.exp(-dt * .25); this.inA0 = f.st === 'va' || f.st === 'carica' || f.st === 'finta'; // chi ripete sempre la stessa cosa viene letto
    this.mem.push([A.tt, z.st, z.l, z.t, z.v, z.n, z.l1, z.cav]); while (this.mem.length > 1 && this.mem[1][0] <= A.tt - this.rit * (1 - letto * .35)) this.mem.shift(); const q = this.mem[0], qs = q[1], fondo = CAMPO - Math.abs(f.x) * (Math.sign(f.x) === -f.d ? 1 : -1), port = ARRIVO + (f.lu || 0); this.cd = Math.max(0, this.cd - dt); this.osc += dt * 1.7; if (r() < dt * .7) this.um = (r() - .5) * .3;
    if (this.piano) { const p = this.piano; if ((p.t -= dt) <= 0) { this.piano = null; if (p.se && !p.se()) return c; if (p.az === 'finta') { f.att = .06 + r() * .06; f.cambia = p.cam; c.az = 'finta' + p.l; segna('finta'); } else c.az = p.az; if (p.poi) p.poi(); } else c.mv = p.mv || 0; if (c.az || p.fermo) return c; }
    const colpo = (l, t = 0, mv = 0) => { this.piano = { az: 'punta' + l, t, mv, fermo: 1 }; this.cd = S.dopo * (.7 + r() * .7); segna(l === 'A' ? 'alto' : 'basso'); }, linea = () => { if (S.alterna && r() < .75) return this.ult = altra(this.ult || 'B'); if (S.impara && this.st.qA + this.st.qB > 7 && r() < .65) return this.st.qA > this.st.qB ? 'B' : 'A'; return r() < S.alto ? 'A' : 'B'; };
    // 1. minaccia
    const mina = (qs === 'va' || qs === 'carica' && q[3] > .05 || qs === 'finta' && q[3] > .08) && D < 2.63 + z.lu; if (mina) {
      const id = q[2] + '|' + Math.floor(q[5] / 2); if (this.vis !== q[5] && this.vl !== id) {
        const nuova = !this.inA; this.inA = 1; this.vis = q[5]; this.vl = id; let l = q[2]; if (nuova && !q[7] && (S.impara && this.st.tot > 5 && this.st.cav / this.st.tot > .45 && r() < .55 || r() < lettoC * .8)) l = altra(l);
        if (nuova) { const u = r(), k = [.92, 1, 1][this.lv]; if (S.usaS && q[2] === 'A' && u < S.usaS * k) { segna('sotto'); c.az = 'sotto'; return c; } if (S.usaQ && u < S.usaQ) { c.az = 'quarta'; return c; } if (u < Math.max(S.par * k, letto * .93)) { this.piano = { az: 'parata' + l, t: 0 }; segna('para'); return c; } if (r() < S.fuga && fondo > 1.2) this.sc = .4; }
        else if (r() < Math.max(S.doppia * [.8, 1, 1.1][this.lv], lettoC * .85)) { this.piano = { az: 'parata' + l, t: .02 }; return c; }
      }
    } else if (qs !== 'va' && qs !== 'carica' && qs !== 'finta') { this.inA = 0; this.vl = null; }
    if (this.sc > 0) { this.sc -= dt; c.mv = -1; return c; }
    // 2. la risposta, dopo una parata riuscita
    if (f.st === 'parata' && f.ok && !f.ri) { f.ri = 1; if (r() < Math.max(S.risp, letto)) { this.piano = { az: 'punta' + linea(), t: [.15, .13, .09][this.lv], fermo: 1, poi: () => { f.ri = 0; } }; segna('risp'); } return c; } if (f.st !== 'parata') f.ri = 0;
    // se gli prendono il ferro: qualcuno sa sfilarlo
    if (f.st === 'linea' && S.sfila && qs === 'presa' && !this.sf) { this.sf = 1; if (r() < S.sfila * [.6, 1, 1][this.lv]) { segna('sfila'); c.az = 'lascia'; this.cd = .1; this.piano = { az: 'puntaB', t: .16, fermo: 1 }; return c; } } if (qs !== 'presa') this.sf = 0;
    if (!lib) { this.en = 0; return c; }
    // 3. chi è scoperto
    const nudo = (qs === 'rientro' && q[3] < .22 || qs === 'resta' || qs === 'deviato' && q[3] < .3 || qs === 'vuoto' || qs === 'giu' && 0 || qs === 'quarta' && q[3] > .14 || qs === 'sotto' && q[3] > .16) && D < port + .06; if (nudo && this.nd !== q[5]) { this.nd = q[5]; if (r() < Math.max(S.punisce * [.7, .85, 1][this.lv], letto * .9, qs === 'quarta' || qs === 'sotto' ? Math.min(.95, .3 + .25 * this.fs) : 0)) { segna('punisce'); this.piano = { az: 'punta' + (qs === 'sotto' ? 'B' : linea()), t: 0, fermo: 1 }; f.lesto = 1; return c; } }
    // l’invito: chi vede una linea aperta ci si butta, quanto più di solito aspetta
    if (qs === 'quarta' || qs === 'sotto') { this.en = 0; if (D < port + .1 && fondo > 1) c.mv = -1; return c; }
    // un affondo corto, tirato da lontano: si entra mentre rientra
    if ((qs === 'resta' || qs === 'rientro') && D >= port + .06 && D < port + .8 && this.co !== q[5]) { this.co = q[5]; if (letto < .35 && r() < S.punisce * .5) { this.en = .45; f.lesto = 1; } }
    // una parata a vuoto chiude una linea e apre l’altra
    if (qs === 'parata' && !this.inA0 && this.pv !== q[5] && D < port && this.cd < .6) { this.pv = q[5]; if (r() < clamp(S.punisce * .3 + (this.fp - 1.5) * .4, 0, .9)) { segna('punisce'); this.piano = { az: 'punta' + altra(q[2]), t: 0, fermo: 1 }; f.lesto = 1; return c; } }
    if (qs === 'invito' && this.iv !== q[5] && D < port + .25) { this.iv = q[5]; const k = this.ap = (this.ap || 0) + 1; if (r() < (S.segue ?? .55) * (S.impara && k > 4 ? .5 : 1)) { segna('invito'); colpo(q[2], .10 + r() * .22, D > port - .05 ? 1 : 0); return c; } }
    // 4. dove stare
    const stretto = clamp((2.2 - fondo) / 1.6, 0, 1); let mis = S.mis + Math.sin(this.osc) * .16 + this.um - stretto * .75; if (S.aspetta && z.v > .3) mis += .1; if (letto) mis += ((S.aspetta ? 2.42 : Math.max(mis, 2.5)) - mis) * letto + .1 * letto; c.mv = clamp((D - mis) * 2.6, -1, 1); if (Math.abs(c.mv) < .28) c.mv = 0; if (fondo < .55 && c.mv < 0) c.mv = 0; if (letto > .4 && c.mv > .2) c.mv = .2;
    if (S.sistema && letto < .5) { this.tS -= dt; if (this.tS < 0 && D < 3.1) { c.mv = 1; segna('sistema'); if (this.tS < -.36) { this.tS = 1.3 + r() * 1.6; } if (D < 2.0) { this.tS = 1.2; c.mv = 0; } return c; } }
    // 5. il braccio lungo
    if (S.lin && !(S.lin < .5 && letto > .3 && f.st !== 'linea')) { this.lin -= dt; if (f.st === 'linea') { if (this.lin <= 0) { c.az = 'lascia'; this.lin = (.65 + r() * .5) * (2 - S.lin); segna('riposa'); } c.mv *= .6; if (D > 2.3 && c.mv >= 0) c.mv = .5; return c; } if (this.lin <= 0 && D < 3.1 && (S.lin > .5 || r() < dt * S.lin * 3)) { c.az = 'linea' + (r() < .72 ? 'A' : 'B'); this.lin = 1.5 + r() * 1.5; segna('linea'); return c; } }
    // 6. attacco
    if (S.corre && letto < .6 && z.v > .3 && D < port + .42 && D > 1.7 && this.cd <= .35) { const p = S.corre * dt * 6 * (1 - letto * .9); if (r() < p) { segna('corre'); if (S.frena && r() < S.frena) { c.mv = -1; this.cd = .5; this.sc = .22; segna('frena'); return c; } colpo(linea(), 0, 1); return c; } }
    const chiuso = fondo < 1.1 && D < port + .1; if (this.cd <= 0 && D < port + .02 && (chiuso ? r() < dt * 4 : r() < dt * S.agg * 2.2 * (1 - letto * .8) * (1 - S.aspetta * .85) * [.85, 1, 1.2][this.lv])) { if (S.fin && r() < S.fin) { const l = linea(), cam = r() < .82; this.piano = { az: 'finta', l: cam ? altra(l) : l, cam, t: 0, fermo: 1 }; this.cd = S.dopo * (.8 + r() * .8); } else colpo(linea()); return c; }
    // entra in misura un passo alla volta, poi tira: quel passo è un tempo da cogliere
    if (this.en > 0) { this.en -= dt; c.mv = 1; if (D < port - .03) { this.en = 0; colpo(linea(), 0, .4); } return c; } if (this.cd <= 0 && D >= port + .02 && D < 3.2 && !this.inA && r() < dt * S.agg * 1.5 * (1 - letto * .8) * (1 - S.aspetta * .9) * [.85, 1, 1.15][this.lv]) this.en = .9;
    return c;
  }
}
