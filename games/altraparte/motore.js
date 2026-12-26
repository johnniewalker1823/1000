// La casa, chi ci cammina e il modello di chi cresce. Nessun disegno e nessun testo: si prova a migliaia di partite con node.
// Un bisogno sta sotto, un modo di farsi vedere sta sopra. I modi che ottengono qualcosa si rafforzano, quelli che costano si spengono o si nascondono.
import { andatura, passi, volta } from '../../js/passo.js';
const { min, max, abs, hypot, exp } = Math; export const cl = (v, a = 0, b = 1) => max(a, min(b, v));
// ---- la casa in sezione: 380 x 400, due piani e una scala a due rampe
export const CASA = { W: 380, H: 400, P: [372, 196], SX: 30, A: 186, B: 254, DX: 358, sc: [192, 248, 284] };
export const POSTI = { ingresso: [52, 0], divano: [92, 0], tappeto: [138, 0], scale: [202, 0], tavolo: [286, 0], fornello: [336, 0], letto: [66, 1], gioco: [112, 1], scrivania: [152, 1], porta: [172, 1], specchio: [318, 1], vasca: [284, 1] };
export const stanza = a => a.x > CASA.A && a.x < CASA.B ? 'scala' : (a.y < 284 ? ['camera', 'bagno'] : ['soggiorno', 'cucina'])[a.x < 220 ? 0 : 1];
const stanzaDi = (x, f) => stanza({ x, y: CASA.P[f] });
// strada da dove si è fino a (x, piano), scale comprese, anche se si è a metà rampa
export function strada(a, x, f) {
  const [xs, xp, yp] = CASA.sc, P = CASA.P, su = abs(a.y - P[1]) < 1, giu = abs(a.y - P[0]) < 1; if (f ? su : giu) return [[x, P[f]]];
  const V = su || giu ? [[xs, a.y]] : []; if (f ? a.y > yp + 1 : a.y < yp - 1) V.push([xp, yp]); V.push([xs, P[f]], [x, P[f]]); return V;
}
export function manda(a, x, f, v) { a.via = strada(a, x, f); a.go = [x, f]; if (v) a.v = v; }
export const arrivato = a => !a.via?.length;
// cammina lungo la strada: parte e si ferma con gradualità, rallenta sulle scale
export function cammina(a, dt) {
  const s = a.h / 100, V = a.via; while (V?.length && hypot(V[0][0] - a.x, V[0][1] - a.y) < .05) V.shift(); if (!V?.length) { a.vp = (a.vp || 0) * exp(-dt * 9); if (abs(a.vp) < 1.5) a.vp = 0; passi(a, abs(a.vp), dt, s); if (a.guarda !== undefined) a.d = a.guarda > a.x ? 1 : -1; a.dd = volta(a, a.d || 1, dt); return; }
  let resta = 0, x = a.x, y = a.y; for (const p of V) { resta += hypot(p[0] - x, p[1] - y); [x, y] = p; }
  const v = min(a.v * (V.length > 1 && abs(a.y - V[0][1]) > 1 ? .82 : 1), resta * 3 + 5), q = { x: 0, vp: a.vp || 0 }; andatura(q, v, dt, s, 7); a.vp = q.vp; let d = min(resta, a.vp * dt);
  while (d > 0 && V.length) { const [px, py] = V[0], l = hypot(px - a.x, py - a.y); if (l > .3 && abs(px - a.x) > .5) a.d = px > a.x ? 1 : -1; if (d >= l - .02) { a.x = px; a.y = py; d -= l; V.shift(); } else { a.x += (px - a.x) / l * d; a.y += (py - a.y) / l * d; d = 0; } }
  passi(a, abs(a.vp), dt, s); a.dd = volta(a, a.d || 1, dt);
}
export const alto = e => [46, 48, 50, 53, 57, 61, 65, 69, 72, 75, 78, 81, 84, 88, 91, 94, 96, 97, 98][e] ?? 98;
// ---- i caratteri: quanto pesa una voce dura, quanto si agisce d'impulso, quanto si vuole spazio, quanto si cerca vicinanza, quanto fa paura sbagliare
export const CAR = { brace: { sens: .45, imp: .95, aut: .45, cont: .7, perf: .1, base: 0 }, riccio: { sens: .95, imp: .15, aut: .6, cont: .4, perf: .3, base: 0.2 }, vento: { sens: .25, imp: .6, aut: .95, cont: .25, perf: 0, base: 0.07 }, edera: { sens: .7, imp: .35, aut: .1, cont: 1, perf: .3, base: -0.05 }, orologio: { sens: .65, imp: .2, aut: .5, cont: .45, perf: 1, base: 0.17 } };
export const BISOGNI = ['vicino', 'stanco', 'paura', 'dasolo', 'vergogna', 'geloso', 'provoca', 'nonriesce'], MODI = ['chiede', 'rumore', 'chiude', 'nasconde', 'fa'];
export const GESTI = ['vicino', 'chiedi', 'insieme', 'loda', 'limite', 'lascia'], TONI = ['piano', 'scherzo', 'deciso'], ATTIVITA = ['disegna', 'costruisce', 'cucina', 'palla', 'legge', 'suona'];
// di che cosa ha bisogno: calore, spinta, limite, gioco, spazio, valore, aiuto
const REQ = {
  vicino: { cal: .85, gio: .5, spa: -.45, val: .25, spi: -.1, lim: -.25, aiu: .25 }, stanco: { cal: .5, lim: .5, gio: -.35, spi: -.35, aiu: .2, spa: .2, val: -.1 }, paura: { cal: .7, aiu: .4, val: .4, spi: -.6, spa: -.2, gio: .25, lim: -.4 },
  dasolo: { spa: .85, val: .65, aiu: -.6, spi: -.5, cal: .12, gio: .15, lim: -.1 }, vergogna: { cal: .65, spa: .3, spi: -.6, lim: .15, val: .15, gio: .15, aiu: .3 }, geloso: { cal: .7, val: .55, gio: .3, lim: .25, spa: -.3, spi: -.3 },
  provoca: { lim: .85, gio: .35, spa: -.45, cal: .22, val: -.2, aiu: .1 }, nonriesce: { aiu: .55, val: .4, cal: .35, spa: .15, spi: -.55, lim: -.3, gio: .15 }, mostra: { val: .7, cal: .35, gio: .4, aiu: .2, spa: .3, spi: -.5, lim: -.4 },
};
const VEC = { vicino: { cal: .8, spi: .05, spa: .35 }, chiedi: { cal: .45, spi: .45, par: 1 }, insieme: { cal: .5, spi: .25, gio: .3, aiu: .9 }, loda: { cal: .45, spi: .1, val: .95 }, limite: { cal: .05, spi: .4, lim: .9 }, lascia: { spa: .9 } };
const COSTO = { vicino: 6, chiedi: 4, insieme: 10, loda: 3, limite: 8, lascia: 0 };
// l'effetto di un gesto: { sat quanto arriva al bisogno, fer quanto ferisce }. c: { ar agitazione, visto, sa (il bisogno si è visto), porta, lontano, F fiducia, en energie, rip quante volte lo stesso gesto di recente }
export function effetto(car, b, gesto, tono, c) {
  const K = CAR[car], v = { cal: 0, spi: 0, lim: 0, gio: 0, spa: 0, val: 0, aiu: 0, par: 0, ...VEC[gesto] }, q = REQ[b]; let ans = 0;
  if (gesto !== 'lascia') {
    if (tono === 'piano') { v.cal += .2; v.spi *= .5; } if (tono === 'scherzo') { v.gio += .55; v.spi *= .8; v.lim *= .72; if (c.ar > .65) { v.gio *= -.4; v.spi += .2; } } if (tono === 'deciso') { v.spi += .3; v.cal -= .15; if (v.lim) v.lim += .15; }
    const st = max(0, 26 - c.en) / 60; v.cal -= st * .7; v.spi += st; if (c.lontano) { v.cal *= .4; v.spi += .25; v.aiu = 0; } if (c.porta) { v.cal *= .85; v.spa += .25; }
    if (v.val && c.visto < 4) { v.val *= .3; v.spi += .1; } if (v.val && K.perf > .6 && tono !== 'scherzo') { ans = .4; v.val *= .45; v.spi += .15; }
  }
  let sat = -.2 + K.base; for (const k in q) sat += q[k] * v[k]; const pe = max(0, K.sens - .5), g_ = max(0, v.gio);
  sat += v.cal * (K.cont - .55) * 1.05 - v.aiu * ((K.aut - .4) * .95 + K.perf * .3) + v.spa * ((K.aut - .5) * .7 - (K.cont - .5) * .5) - v.spi * K.aut * .3 + g_ * ((K.imp - .45) * .75 - pe * .9) + v.lim * (tono === 'deciso' ? (.5 - K.sens) * .7 : tono === 'scherzo' ? (K.imp - .5) * .3 : .05 - K.aut * .12);
  if (v.par) sat += (c.F - 52) / 65 + (c.sa ? .16 : -.1) + (K.sens > .8 ? -.3 : K.perf > .6 ? .2 : 0); const storto = max(0, -sat - .05);
  if (sat > 0) { if (gesto !== 'limite' && gesto !== 'lascia') sat *= 1 - max(0, c.ar - .4) * (.7 + K.imp * .8); if (!c.sa && gesto !== 'lascia') sat *= .62; sat *= .72 + c.F / 250; } sat /= 1 + .3 * max(0, c.rip - 1);
  let fer = v.spi * (.35 + .95 * K.sens) * ({ vergogna: 1.25, paura: 1.2, stanco: 1.05, nonriesce: 1.15, dasolo: 1, provoca: .55 }[b] || .85) + (v.lim > .3 && !['provoca', 'stanco', 'geloso'].includes(b) ? .16 + .2 * K.sens : 0) - max(0, v.cal) * .34 - (c.F - 50) / 900 + storto * (gesto === 'lascia' ? .2 : .6) + (c.sa ? -.05 : .04);
  if (g_ > .4 && ['vergogna', 'paura', 'nonriesce'].includes(b)) fer += .15 + .4 * pe; return { sat: cl(sat, -.4, 1), fer: cl(fer * .85), ans };
}
// ---- una vita
export const ETA = [3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17];
export const GIORNI = [['sole', 6], ['ferie', 14], ['riposo', 10], ['pioggia', -6], ['capo', -22], ['notte', -18], ['dani', -12], ['auto', -14], ['nonna', 8]];
export const LAVORI = { pentola: 'fornello', portatile: 'divano', bucato: 'vasca' };
export function vita(r, { f = true, car, lv = 0, ep }) { const c = CAR[car], H = { chiede: .24, rumore: .14 + .12 * c.imp, chiude: .1 + .12 * c.sens, nasconde: .14, fa: .14 + .1 * c.aut }; return { v: 1, f, car, lv, m: 0, F: 50, K: 42, R: 38, L: 45, H: norma(H), I: Object.fromEntries(ATTIVITA.map(a => [a, 1 + r() * .8])), rip: {}, mem: [], conta: { chiede: 0, bugie: 0, porte: 0, limiti: 0, ceduti: 0, risate: 0, lodi: 0 }, arretrato: 0, agenda: ETA.map(e => scegli2(r, ep, e)) }; }
const scegli2 = (r, ep, e) => { const L = ep.filter(x => x.e === e).sort((a, b) => (a.gia || 0) - (b.gia || 0) || r() - .5).slice(0, 2).map(x => x.id); return r() < .5 ? L : L.reverse(); };
const norma = H => { let t = 0; for (const k in H) t += H[k] = max(.03, H[k]); for (const k in H) H[k] /= t; return H; };
const pesa = (r, O) => { let t = 0; for (const k in O) t += max(0, O[k]); t *= r(); for (const k in O) if ((t -= max(0, O[k])) <= 0) return k; return Object.keys(O)[0]; };
// ---- un momento: qualche minuto di vita in casa
export function momento(s, r, EP) {
  const e = ETA[s.m], g = GIORNI[r.int(0, GIORNI.length - 1)], lav = r.pick(Object.keys(LAVORI)), base = [70, 58, 50][s.lv], n = s.agenda[s.m], coda = s.m % 2 ? [{ n: n[0] }, { q: 1 }, { q: 1 }, { n: n[1] }, { q: 1 }] : [{ q: 1 }, { n: n[0] }, { q: 1 }, { n: n[1] }, { q: 1 }];
  s.en = cl(base + g[1] + (s.arretrato ? -12 : 6) + (s.F - 50) * .12, 18, 100); const [lx, lf] = POSTI[LAVORI[lav]];
  const c = { x: 112, y: 196, h: alto(e), v: 40 + e * 2.2, d: 1, vp: 0 }, io = { x: lx, y: CASA.P[lf], h: 100, v: 80, d: 1, vp: 0 }, te = { x: 80, y: 196, h: alto(max(0, e - 3)), v: 34 + e * 2, d: 1, vp: 0 };
  s.o = { t: 0, e: null, coda, giorno: g[0], lav: { k: lav, p: 0 }, c, io, te, porta: 0, fai: null, mem: [], tt: 4 }; return s.o;
}
export const eta = s => ETA[s.m] ?? 18;
const F_ = p => POSTI[p];
function apri(s, r, EP) {
  const o = s.o, x = o.coda.shift(), E = eta(s); if (!x) { o.fine = 1; return; }
  if (x.q) { const a = pesa(r, { ...s.I, ...(o.eraq ? { [o.eraq]: .1 } : {}) }),  p = { disegna: E < 7 ? 'gioco' : 'scrivania', costruisce: 'gioco', cucina: 'tavolo', palla: 'tappeto', legge: 'divano', suona: 'letto' }[a]; o.eraq = a; o.e = { q: 1, id: a, b: 'mostra', modo: 'fa', posto: p, t: 0, ar: .15, visto: 0, rel: 0, fer: 0, n: 0, g: [], fase: 'va', dur: 27 }; }
  else {
    const p = EP[x.n], K = CAR[s.car], W = {}; const T = { rumore: (.35 + 1.4 * K.imp) * (E < 7 ? 1.4 : .85), chiude: (.45 + 1.1 * K.sens) * (E > 10 ? 1.3 : .8), nasconde: (['vergogna', 'provoca'].includes(p.b) ? 1.9 : .7) * (1.55 - s.F / 100), chiede: .25 + K.cont * .75 + s.F / 85, fa: (.3 + K.aut + s.K / 120) * (p.b === 'dasolo' ? 2.4 : p.b === 'vicino' ? .25 : .8) }; for (const m of MODI) W[m] = s.H[m] * T[m];
    const m = pesa(r, W); o.e = { id: x.n, b: p.b, modo: m, posto: p.p, t: 0, ar: m === 'rumore' ? .45 : .3, visto: 0, rel: 0, fer: 0, n: 0, g: [], fase: 'va', dur: 46 }; if (m === 'chiede') s.conta.chiede++; if (m === 'nasconde') s.conta.bugie++; if (p.b === 'geloso' && E > 3) { const [tx, tf] = F_(p.p); manda(o.te, tx < 84 ? tx + 42 : tx - 42, tf); o.tt = 30; }
  }
  const [px, pf] = F_(o.e.modo === 'chiude' ? 'letto' : o.e.posto); if (o.e.modo === 'chiede') o.e.segue = 1; else manda(o.c, px, pf, 52 + E * 2); if (o.e.modo === 'chiude' && E > 8) o.e.chiudi = 1; else if (stanzaDi(px, pf) === 'camera') o.portaA = 0; o.c.guarda = undefined;
}
const vicini = (a, b) => abs(a.y - b.y) < 6 && abs(a.x - b.x) < 58;
export const lontano = o => stanza(o.io) !== stanza(o.c) && !vicini(o.io, o.c) && !dietroPorta(o);
export const dietroPorta = o => o.porta > .5 && stanza(o.c) === 'camera' && abs(o.io.y - 196) < 4 && o.io.x > 186 && o.io.x < 214;
export const soglia = s => (s.o.e.q ? 3 : [8, 10, 12.5][s.lv] / (.7 + s.F / 160)); export const saputo = s => !!s.o?.e && !s.o.e.q && s.o.e.visto >= soglia(s);
const versoFiglio = (o, r) => { const c = o.c, f = abs(c.y - 196) < 2 ? 1 : 0, sg = c.x > (f ? 100 : 80) && c.x < 330 && c.x - o.io.x > 0 ? -1 : 1; if (o.porta > .5 && stanza(c) === 'camera' && !(stanza(o.io) === 'camera' && abs(o.io.y - 196) < 2)) return manda(o.io, 199, 1); let x = c.x + sg * 34; if (x < 40) x = c.x + 34; if (x > 352) x = c.x - 34; manda(o.io, x, f); };
// quello che chi gioca può fare: un gesto con un tono, oppure andare in un punto della casa, oppure prendere fiato
export function gesto(s, g, t) { const o = s.o, e = o.e; if (!e || o.fai || e.fase === 'esito' || e.fase === 'va' && !e.segue && e.t < .5) return false; if (g === 'lascia') { esegui(s, g, t); return true; } o.fiato = 0; if (g === 'limite' && e.prova || t === 'deciso' && g !== 'insieme' && g !== 'vicino') { esegui(s, g, t); return true; } o.fai = { g, t, dt: 0 }; versoFiglio(o); return true; }
export function vai(s, x, f) { const o = s.o; if (o.fai) return; o.fiato = 0; if (o.porta > .5 && f && x < 186 && !(stanza(o.io) === 'camera' && o.io.y < 200)) x = 199; manda(o.io, cl(x, 42, 350), f); o.libero = 1; }
export function fiato(s) { const o = s.o; if (o.fai || o.fiato > 0) return false; o.fiato = 5; o.io.via = []; return true; }
function esegui(s, g, t) {
  const o = s.o, e = o.e, C = CAR[s.car], lon = lontano(o), por = dietroPorta(o); o.fai = null;
  if (g === 'lascia') { e.lascia = 1; if (e.prova) cedi(s); if (e.q) e.t = max(e.t, e.dur - 5); const [x, f] = F_(LAVORI[o.lav.k]); manda(o.io, x, f); o.libero = 0; o.detto = { g, t }; return; }
  const x = effetto(s.car, e.b, g, t, { ar: e.ar, visto: e.visto, sa: saputo(s), porta: por, lontano: lon, F: s.F, en: s.en, rip: s.rip[g] || 0 }), a = .24; for (const k in s.rip) s.rip[k] *= .8; s.rip[g] = (s.rip[g] || 0) + 1; s.en = max(0, s.en - COSTO[g] * (lon ? 1.2 : 1)); e.lascia = 0;
  if (e.prova && (g === 'limite' || g === 'vicino')) { e.prova = 0; e.tenuto = 1; s.conta.limiti++; s.R = cl(s.R + 6, 0, 100); x.sat = max(x.sat, .45); x.fer *= .6; }
  else if (g === 'limite') { e.lim = { t: 4 + 3 * (1 - C.imp) }; }
  if (g === 'loda') { s.conta.lodi++; if (x.ans) s.K = cl(s.K - 2.5, 0, 100); } if (t === 'scherzo' && x.sat > .3) s.conta.risate++;
  const M = e.modo; if (!e.q) { if (x.sat > .1) { if (M === 'rumore' && e.ar > .6 && g !== 'limite') s.H.rumore += a * x.sat * 1.15; else if (M === 'rumore') { s.H.chiede += a * x.sat * .7; } else if (M === 'nasconde' || M === 'chiude') { s.H.chiede += a * x.sat * .75; s.H[M] -= a * x.sat * .25; } else s.H[M] += a * x.sat; } if (g === 'limite' && M === 'rumore' && x.fer < .35) s.H.rumore -= a * .3; if (x.fer > .15) { s.H.nasconde += a * x.fer * .9; s.H.chiude += a * x.fer * C.sens; s.H.chiede -= a * x.fer * (M === 'chiede' ? 1.3 : .5); if (C.imp > .7) s.H.rumore += a * x.fer * .5; } norma(s.H); }
  e.rel = cl(e.rel + (x.sat > 0 ? x.sat * .8 : x.sat * .4)); e.fer = cl(e.fer + x.fer * .8); e.n++; e.g.push({ g, t, sat: +x.sat.toFixed(2), fer: +x.fer.toFixed(2), ar: +e.ar.toFixed(2), sa: saputo(s) ? 1 : 0, lon: lon ? 1 : 0 });
  if (x.sat > .15) { e.ar *= .55; if (por) o.portaA = 0; } else e.ar = min(1, e.ar + x.fer * .5); if (g === 'chiedi' && x.sat > .3) e.visto = max(e.visto, 99); if (t === 'deciso' && por && g === 'limite') o.portaA = 0;
  o.detto = { g, t, sat: x.sat, fer: x.fer, lon, por }; e.pausa = 4.6; e.scappa = x.fer > .3 && x.sat < .2 && e.fer < .6 ? 1 : 0; o.libero = 1;
}
const cedi = s => { const e = s.o.e; e.prova = 0; e.lim = null; e.ceduto = 1; s.conta.ceduti++; s.R = cl(s.R - 6, 0, 100); s.H.rumore += .05; norma(s.H); };
function chiudi(s) {
  const o = s.o, e = o.e, C = CAR[s.car], b = e.b; e.fase = 'esito'; e.tf = e.n && !e.lascia ? 2.2 : .8;
  if (!e.n) { const x = effetto(s.car, b, 'lascia', 'piano', { ar: .3, visto: e.visto, F: s.F, en: 50, rip: 0 }); e.rel = max(e.rel, cl(x.sat)); e.fer = max(e.fer, x.fer); }
  e.esito = e.fer >= .46 ? 'male' : e.rel >= .48 ? 'bene' : e.n ? 'cosi' : 'solo'; const G = k => e.g.some(x => x.g === k), A = (k, v) => { s[k] = cl(s[k] + v * (v > 0 ? 1.25 - s[k] / 85 : .25 + s[k] / 100), 0, 100); };
  if (e.q) { s.I[e.id] += e.n ? e.rel * .9 - e.fer * 1.2 : e.visto > 6 ? .25 : 0; s.I[e.id] = max(.15, s.I[e.id]); A('F', e.n ? 5 * e.rel - 8 * e.fer : 0); A('K', e.n ? 4 * e.rel - 4 * e.fer : .5); if (e.n) o.mem.push(ricordo(s, e)); return; }
  A('F', 7 * e.rel - 12 * e.fer + (e.esito === 'solo' ? (b === 'dasolo' ? 2 : -6) : 0));
  if (['paura', 'nonriesce', 'dasolo', 'vergogna'].includes(b)) A('K', (e.esito === 'solo' ? (b === 'dasolo' ? 7 : C.aut > .6 ? 0 : -6) : 9 * e.rel - 7 * e.fer - (G('insieme') && b !== 'paura' ? 3 : 0)));
  if (b === 'provoca' || b === 'stanco') { if (e.lim && !e.ceduto && !e.tenuto) A('R', 6 - 4 * e.fer); if (e.esito === 'solo') A('R', -6); else if (!G('limite')) A('R', b === 'provoca' ? -2 : 1); } else if (G('limite') && e.fer < .3) A('R', 1.5); if (G('limite') && !e.ceduto) A('R', 2.5);
  if (b === 'geloso') A('L', e.esito === 'solo' ? -6 : 10 * e.rel - 9 * e.fer); else A('L', (s.F - 50) * .02);
  if (e.esito === 'solo') { if (e.modo === 'chiede') { s.H.chiede -= .09; s.H[C.imp > .5 ? 'rumore' : 'chiude'] += .07; } if (e.modo === 'fa' && b === 'dasolo') s.H.fa += .1; if (e.modo === 'nasconde') s.H.nasconde += .06; if (e.modo === 'rumore') s.H.rumore -= .05; norma(s.H); }
  if (e.esito === 'bene' && e.modo === 'fa') { s.H.fa += .05; norma(s.H); } if ((e.esito === 'male' && eta(s) > 6 && C.imp > .3 || e.modo === 'chiude' && eta(s) > 8) && stanza(o.c) !== 'bagno') { s.conta.porte++; e.sbatte = e.esito === 'male' ? 1 : 0; }
  o.mem.push(ricordo(s, e));
}
const ricordo = (s, e) => ({ m: s.m, id: e.id, q: e.q || 0, b: e.b, modo: e.modo, es: e.esito, g: e.g.at(-1)?.g || 'lascia', t: e.g.at(-1)?.t || 'piano', rel: +e.rel.toFixed(2), fer: +e.fer.toFixed(2), n: e.n, w: +(abs(e.rel - .3) + e.fer * 1.2 + (e.q ? -.4 : .2) + (e.g.some(x => x.lon) ? .2 : 0) + s.m * .01).toFixed(2) });
// il tempo passa. Restituisce ciò che è appena successo, perché il gioco lo mostri: 'inizia' | 'vivo' | 'gesto' | 'pensiero' | 'prova' | 'esito' | 'sbatte' | 'arriva' | 'fine'
export function passo(s, dt, r, EP) {
  const o = s.o, out = [], C = CAR[s.car]; if (o.fine) return out; o.t += dt; const e = o.e, c = o.c, io = o.io;
  if (!e) { o.nt = (o.nt ?? .8) - dt; if (o.nt <= 0) { o.nt = 1; apri(s, r, EP); out.push(o.fine ? 'fine' : 'inizia'); } }
  else {
    e.t += dt; const lon = lontano(o); if (e.pausa > 0) e.pausa -= dt;
    if (e.segue && e.fase !== 'esito') { if (o.fai) c.via = []; else if (!vicini(io, c) || abs(io.x - c.x) < 22) { const f = abs(io.y - 196) < 2 ? 1 : 0; if (abs(io.y - 196) < 2 || abs(io.y - 372) < 2) { const x = cl(io.x + (c.x < io.x && io.x > 80 ? -32 : 32), 42, 350); if (!c.go || abs(c.go[0] - x) > 8 || c.go[1] !== f || arrivato(c)) manda(c, x, f); } } else if (arrivato(c)) c.guarda = io.x; }
    if (e.fase === 'va') { if (arrivato(c) && (!e.segue || vicini(io, c)) || e.t > (e.chiudi ? 14 : 4)) { e.fase = 'vivo'; e.t = 0; if (e.chiudi) o.portaA = 1; if (!e.segue) c.guarda = c.x > 200 ? 380 : e.modo === 'chiude' ? 0 : c.x + 30; out.push('vivo'); } }
    if (e.fase === 'vivo') {
      const era = saputo(s) || e.q && e.visto >= 3; e.visto += dt * (lon ? (stanza(io) === 'scala' ? .5 : .22) : dietroPorta(o) ? .55 : 1) * (e.modo === 'nasconde' && !lon ? .8 : 1) * (e.segue ? 1.2 : 1); if (!era && (saputo(s) || e.q && e.visto >= 3)) out.push('pensiero');
      if (e.modo === 'rumore') { const p = 5 + 3 * C.imp; e.ar = e.n ? max(.15, e.ar - dt * .025) : e.t < p ? min(1, .45 + e.t / p * .6) : max(.22, 1 - (e.t - p) / 7); } else if (e.modo === 'chiede') e.ar = min(.6, e.ar + dt * .008); else if (e.modo === 'fa' && !e.q) e.ar = e.b === 'dasolo' ? .3 : min(.75, .3 + e.t / 50); else e.ar = max(.18, e.ar - dt * .006);
      if (e.modo === 'nasconde' && !e.via1 && !lon && !e.segue && abs(io.x - c.x) < 44 && !o.fai) { e.via1 = 1; const f = c.y < 200 ? 1 : 0, L = f ? c.x < 186 ? [44, 172] : [266, 348] : c.x < 186 ? [44, 176] : [266, 348], x = cl(c.x + (c.x > io.x ? 46 : -46), ...L); manda(c, x, f); }
      if (o.fai) { o.fai.dt += dt; if (arrivato(io) || o.fai.dt > 12) { io.guarda = c.x; const f = o.fai; if (vicini(io, c) || dietroPorta(o) || o.fai.dt > 12) esegui(s, f.g, f.t); else versoFiglio(o); } }
      if (e.lim && !e.prova && !e.tenuto && !e.ceduto && !o.fai) { e.lim.t -= dt; if (e.lim.t <= 0) { if (!e.lim.f && r() < .3 + .45 * C.imp - s.R * .003 + (s.conta.ceduti - s.conta.limiti) * .04) { e.prova = 9; out.push('prova'); } else e.tenuto = .5; e.lim.f = 1; } } else if (e.prova && !o.fai) { e.prova -= dt; if (e.prova <= 0) cedi(s); }
      const dopo = e.pausa === undefined || e.pausa <= 0, attesa = e.prova > 0 || e.lim && !e.tenuto && !e.ceduto; if (!o.fai && dopo && !attesa && (e.rel >= .62 || e.fer >= .55 || e.n >= 3 || e.q && e.n && e.t > e.g.length * 6 + 4 && e.rel > .3 || e.t > e.dur + e.n * 9 || e.lascia && e.t > 14)) { if (e.lascia && !e.q && !e.n && e.t < 12) { /* ancora un poco */ } else { chiudi(s); out.push('esito'); if (e.sbatte) { manda(c, 80, 1, 75); o.sb = 1; } } }
    } else if (e.fase === 'esito') { e.tf -= dt; if (e.tf <= 0) { o.ult = { es: e.esito, b: e.b }; o.e = null; o.nt = .8; c.guarda = undefined; if (o.portaA && !o.sb) o.portaA = 0; } }
    if (o.detto) out.push('gesto');
  }
  if (o.sb && stanza(c) === 'camera' && c.x < 150) { o.sb = 0; o.portaA = 1; out.push('sbatte'); }
  if (o.portaA && stanza(io) === 'camera' && io.y < 200 && o.porta < .1 || !e && !o.sb) o.portaA = 0; o.porta += (cl(o.portaA || 0) - o.porta) * min(1, dt * (o.portaA ? 13 : 5));
  // chi è grande fa le sue cose quando non c'è altro: il lavoro va avanti, il fiato torna
  const [lx, lf] = F_(LAVORI[o.lav.k]), al = abs(io.x - lx) < 6 && abs(io.y - CASA.P[lf]) < 2; if (o.fiato > 0) { o.fiato -= dt; s.en = min(100, s.en + dt * 4); } else if (al && arrivato(io) && !o.fai) { o.lav.p = min(1, o.lav.p + dt / 26); if (o.lav.p < 1 && !o.libero) io.guarda = o.lav.k === 'portatile' ? 30 : 380; s.en = min(100, s.en + dt * .25); }
  if (!o.libero && !o.fai && !(o.fiato > 0) && !al && arrivato(io) && !(e?.segue)) manda(io, lx, lf);
  // il fratello più piccolo gira per casa per conto suo
  if (eta(s) > 3 && (o.tt -= dt) <= 0) { o.tt = 9 + r() * 9; if (r() < .7) { const p = POSTI[r.pick(['divano', 'tappeto', 'gioco', 'tavolo', 'scale'])]; if (!(o.porta > .5 && p[1]) && !(abs(p[0] - 16 - o.c.x) < 46 && (o.c.y < 284 ? 1 : 0) === p[1])) manda(o.te, p[0] - 16, p[1]); } }
  for (const a of [c, io, te_(o, s)]) if (a) { const x = a.x, y = a.y; cammina(a, dt); const vuole = !arrivato(a); if (vuole) { a.voglio = (a.voglio || 0) + dt; if (hypot(a.x - x, a.y - y) < dt * 4) a.fermo = (a.fermo || 0) + dt; } } return out;
}
const te_ = (o, s) => eta(s) > 3 ? o.te : null;
export function finito(s) { const o = s.o; s.arretrato = o.lav.p < .75 ? 1 : 0; const M = o.mem.filter(x => !x.q).sort((a, b) => b.w - a.w)[0] || o.mem[0]; s.mem.push(...o.mem); s.foto = M ? s.mem.indexOf(M) : -1; for (const [k, v] of [['F', 50], ['K', 45], ['R', 42], ['L', 48]]) s[k] += (v - s[k]) * .07; }
const CONF = { vicino: ['provoca', 'geloso', 'stanco'], stanco: ['provoca', 'vicino', 'nonriesce'], paura: ['provoca', 'stanco', 'dasolo'], dasolo: ['provoca', 'vergogna', 'paura'], vergogna: ['dasolo', 'stanco', 'provoca'], geloso: ['provoca', 'vicino', 'stanco'], provoca: ['stanco', 'dasolo', 'vicino'], nonriesce: ['stanco', 'vergogna', 'provoca'] };
export const ipotesi = (r, b) => r.shuffle([b, ...r.shuffle([...CONF[b]]).slice(0, 2)]);
export const scrivi = (s, b) => { const m = s.mem[s.foto]; if (m) m.io = b; s.m++; s.o = null; };
// ---- a diciott'anni
export function chi(s) { const B = s.H, a = Object.entries(s.I).sort((x, y) => y[1] - x[1])[0][0], T = s.F * .32 + s.K * .25 + s.R * .19 + s.L * .12 + (B.chiede + B.fa) * 12, foto = s.mem.filter(x => x.io), ok = foto.filter(x => x.io === x.b).length; return { a, tot: T, stelle: T >= 70 ? 3 : T >= 56 ? 2 : T >= 42 ? 1 : 0, ok, foto: foto.length }; }
// i ricordi di cui parla: i più forti, con almeno uno in cui le due versioni non coincidono e uno buono e uno no, se ci sono
export function ricordi(s, n = 6) { const L = s.mem.map((x, i) => ({ ...x, i })).filter(x => x.io).sort((a, b) => b.w - a.w), P = []; const p = f => { const x = L.find(y => !P.includes(y) && f(y)); if (x && P.length < n) P.push(x); }; p(x => x.es === 'bene'); p(x => x.es === 'male' || x.es === 'solo'); p(x => x.io !== x.b); p(x => x.io === x.b); while (P.length < min(n, L.length)) p(() => 1); return P.sort((a, b) => a.i - b.i).map(x => x.i); }
