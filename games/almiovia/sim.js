// La simulazione: 30 passi al secondo, nessun numero a caso. Lo stesso piano dà sempre lo stesso risultato; il dubbio sta in ciò che non si vede.
import { vede, raggio, riparo, sente, strada, stanza, porteFra, vicina, diritto, libera } from './mondo.js';
const { hypot, atan2, abs, min, max, cos, sin, PI, round, floor } = Math;
export const DT = 1 / 30, diff = (a, b) => { const d = (a - b) % (2 * PI); return d > PI ? d - 2 * PI : d < -PI ? d + 2 * PI : d; };
// ---- la squadra ----
export const RUOLI = {
  E: { n: 'Entrata', v: 2, armi: ['mitra', 'pompa'], z: 'acc', d: 'Apre la strada. Un’arma corta, svelta da puntare da vicino.' },
  S: { n: 'Scudo', v: 1.6, armi: ['pistola'], z: 'ele', d: 'Lo scudo ferma tutto ciò che arriva da davanti. Lento, e scoperto ai lati e alle spalle.' },
  L: { n: 'Tiro lungo', v: 1.9, armi: ['lungo', 'mitra'], z: 'acc', d: 'Vede lontano ma stretto. Ottimo in fondo a un corridoio, impacciato in una stanza piccola.' },
  T: { n: 'Serrature', v: 2.1, armi: ['silen', 'mitra'], z: 'car', d: 'Apre le porte chiuse a chiave in poco tempo, spia da sotto la porta, disinnesca in fretta.' },
  W: { n: 'Testimone', v: 1.8, armi: [], z: '', d: 'Senza armi e senza protezione. Va portato fino all’uscita.' }
};
export const ARMI = { mitra: { n: 'Arma corta', b: .42, k: .045, da: 2, half: .96, R: 13, rum: 24, d: 'Buona dappertutto fino a dieci metri.' }, pompa: { n: 'Fucile a pompa', b: .34, k: .16, da: 3, half: .96, R: 11, rum: 26, d: 'La più svelta entro tre metri. Oltre i sei è lenta.' }, lungo: { n: 'Fucile lungo', b: .75, k: .008, da: 4, half: .5, R: 25, rum: 26, vic: 1.35, d: 'Lontano non perde precisione. Vede stretto, e sotto i tre metri è lenta.' }, pistola: { n: 'Pistola', b: .5, k: .07, da: 2, half: .9, R: 12, rum: 22, d: 'Si usa con una mano sola: l’altra tiene lo scudo.' }, silen: { n: 'Pistola silenziata', b: .54, k: .08, da: 2, half: .96, R: 12, rum: 5, d: 'Un colpo si sente solo nella stanza. Lenta da lontano.' } };
export const ZAINI = { acc: { n: 'Due accecanti', d: 'Una luce e un botto: chi guarda resta stordito tre secondi. Anche i tuoi, se guardano.' }, car: { n: 'Due cariche', d: 'Buttano giù qualsiasi porta e stordiscono chi è dietro. Chi è attaccato alla porta si fa male.' }, gri: { n: 'Grimaldello e specchio', d: 'Apre senza chiave, piano. Lo specchio mostra la stanza da sotto la porta.' }, ele: { n: 'Pistola elettrica', d: 'Due colpi, fino a tre metri. Ferma senza ferire e senza rumore: vale come arresto.' } };
export const GIUBBOTTI = { std: { n: 'Piastra davanti', v: 1, d: 'Ferma un colpo, ma solo se arriva da davanti. Dai lati e da dietro non protegge.' }, pes: { n: 'Piastre tutt’intorno', v: .82, d: 'Ferma un colpo da ogni lato. Si cammina più piano, e fra due stanze si arriva dopo.' } };
export const PASSO = [.55, 1, 1.7], OSTE = { pistola: { b: .78, k: .07, da: 2, n: 'pistola' }, mitra: { b: .62, k: .06, da: 3, n: 'arma corta' }, pompa: { b: .55, k: .15, da: 3, n: 'fucile a pompa' } };
export const TEMPRE = ['', 'incerta', 'nervosa', 'decisa', 'dura', 'irriducibile'];
const SPUNTI = { 'fronte': 1.15 };
export const PERSONE = [['Berni', '#5cb8ff'], ['Alda', '#ffb547'], ['Sirio', '#63e2a4'], ['Noemi', '#ff8ab5'], ['Tullio', '#c9a2ff'], ['Fosca', '#f2f06a'], ['Igor', '#ff8463'], ['Livia', '#6be6e6']];

export class Sim {
  // M missione, m pianta, o: { v: variante, liv: 0-2, eq: [{ arma, giub, zaino }] }
  constructor(M, m, o = {}) {
    this.M = M; this.m = m; this.liv = o.liv ?? 1; this.v = o.v || 0; this.t = 0; this.log = []; this.coda = []; this.ev = []; this.fin = null; this.D = new Uint8Array(m.P.length); this.serr = m.P.map(p => p.t === 'c' || p.t === 'b' ? 1 : 0); this.cam = 1; this.lanci = []; this.spie = []; this.all = null; this.colpi = 0; this.feriti = 0; this.arr = 0; this.giuS = 0; this.visti = {}; this.visto = new Uint8Array(m.S.length);
    this.chiavi = !!M.chiavi; this.soglie = M.porte.map(p => p[2] ? [p[0] + .5, p[1]] : [p[0], p[1] + .5]); const rit = this.K = [1.35, 1, .78][this.liv];
    this.G = M.squadra.map((r, i) => { const [x, y, a = 0] = M.partenze[i], e = { ...(o.eq?.[i] || {}) }, R = RUOLI[r]; const z = e.zaino ?? (M.zaini?.[i] || R.z); return { id: i, q: 0, ruolo: r, arma: r === 'W' ? null : e.arma || R.armi[0], giub: e.giub || 'std', zaino: z, fl: z === 'acc' ? 2 : 0, car: z === 'car' ? 2 : 0, ele: z === 'ele' ? 2 : 0, gri: r === 'T' || z === 'gri', x, y, a, va: a, pia: r === 'W' ? 0 : 1, vel: 0, P: [{ x, y }], i: 0, st: 0, w: 0, fatto: true, pas: 1, g: null, ber: -1, pr: 0, v: {}, abb: 0, sto: 0, giu: 0, col: PERSONE[i][1], nome: r === 'W' ? M.testimone || 'Testimone' : PERSONE[i][0] }; });
    const sc = (e, i) => { if (!e.alt || !this.v) return [e.x, e.y, e.a || 0]; const L = [[e.x, e.y, e.a || 0], ...e.alt], n = L.length; return L[(this.v * (i % 2 ? 1 : 2) + floor(this.v / 2) * (i % 3) + (this.v > 1 ? i : 0)) % n]; };
    this.N = (M.nemici || []).map((e, i) => { const [x, y, a = 0] = sc(e, i); return { id: 100 + i, i, q: 1, x, y, a, a0: a, x0: x, y0: y, arma: e.arma || 'pistola', tem: e.tem || 2, cosa: e.cosa || 'guarda', veglia: !!e.veglia && !(this.v && e.alt && (x !== e.x || y !== e.y)), bersaglio: !!e.bersaglio, nome: e.nome || '', giubb: e.giubb ? 1 : 0, r: e.r && !(this.v && e.alt) ? [[x, y], ...e.r] : null, ri: 0, fe: 1 + i % 3 * .7, s: 'calmo', arm: 0, v: {}, ber: -1, pr: 0, dec: 0, abb: 0, all: 0, dove: null, P: null, pi: 0, vel: 0, cur: 0, lib: 0, sorp: 0, caduto: -9999, ver: 0 }; });
    this.C = (M.civili || []).map((e, i) => { const [x, y, a = 0] = sc(e, i + 1); return { id: 200 + i, i, q: 2, x, y, a, osta: !!e.osta, s: e.osta ? 'legato' : 'calmo', abb: 0, vel: 0, nome: e.nome || '', r: e.r ? [[x, y], ...e.r] : null, ri: 0, fe: 2, P: null, pi: 0 }; });
    this.O = (M.oggetti || []).map((o, i) => ({ id: 300 + i, i, ...o, s: 0, a: o.a || 0, a0: o.a || 0, acc: 0, r: o.k === 'ordigno' ? o.t * [1.25, 1, .9][this.liv] : 0 })); this.rit = rit; this.guardaTutti();
  }
  dimmi(k, o = {}) { this.ev.push({ t: this.t, k, ...o }); }
  // ---- ordini ---- ['p', chi, strada] oppure ['v', segnale]. Si scrivono nel registro: rifarli dà la stessa partita
  cmd(c) { this.log.push([this.t, c]); this.applica(c); }
  applica(c) {
    if (c[0] === 'v') { let n = 0; for (const a of this.G) { if (a.giu) continue; for (let k = a.i; k < a.P.length; k++) { const o = a.P[k].o; if (k === a.i && a.fatto) continue; if (o?.via === c[1] && !o.ok) { a.P[k] = { ...a.P[k], o: { ...o, ok: 1 } }; n++; break; } } } this.dimmi('via', { s: c[1], n }); return; }
    const a = this.G[c[1]], P = c[2]; if (!a || a.giu) return; const st = a.fatto ? null : JSON.stringify({ ...a.P[a.i].o, g: 0, ok: 0 }), no = P[0].o; a.storia = [...(a.storia || []), ...a.P.slice(0, a.i), ...(a.i || this.t ? [{ x: a.x, y: a.y, o: a.fatto ? a.P[a.i].o : undefined }] : [])]; a.P = P.map(p => ({ ...p })); a.i = 0; a.P[0].x = a.x; a.P[0].y = a.y; if (no) { const ug = st === JSON.stringify({ ...no, g: 0, ok: 0 }); a.fatto = false; if (!ug) { a.st = 0; a.w = 0; } } else { a.fatto = true; a.st = 0; a.w = 0; }
  }
  // ciò che resta da fare, da correggere sullo schermo
  resto(a) { return [{ x: a.x, y: a.y, ...(a.fatto ? {} : { o: a.P[a.i].o }) }, ...a.P.slice(a.i + 1)]; }
  attesi(k) { let pronti = [], altri = []; for (const a of this.G) { if (a.giu) continue; for (let j = a.i; j < a.P.length; j++) { if (j === a.i && a.fatto) continue; const o = a.P[j].o; if (o?.via === k && !o.ok) { (j === a.i && a.st === 2 ? pronti : altri).push(a.id); break; } } } return [pronti, altri]; }
  chi(id) { return id < 100 ? this.G[id] : id < 200 ? this.N[id - 100] : id < 300 ? this.C[id - 200] : this.O[id - 300]; }
  fermi() { return this.G.every(a => a.giu || a.fatto && a.i >= a.P.length - 1 || !a.fatto && a.st === 2); }

  passo() {
    if (this.fin) return; this.t++; for (const a of this.G) this.agente(a); for (const e of this.N) this.ostile(e); for (const c of this.C) this.civile(c); this.cose(); this.guardaTutti(); this.conta();
  }
  // ---- rumori ----
  rumore(x, y, R, k, chi) { const G = sente(this.m, this.D, x, y, R); for (const e of this.N) { if (e.s !== 'calmo' && e.s !== 'allerta') continue; const d = G[floor(e.y) * this.m.W + floor(e.x)]; if (d >= R) continue; if (k === 'passi') { if (e.s === 'calmo') { e.cur = 90; e.dove = [x, y]; e.sent = (e.sent || 0) + 1; if (e.sent > 5) this.allerta(e, x, y, 'passi'); } } else this.allerta(e, x, y, k); } for (const c of this.C) if (c.s === 'calmo' && k !== 'passi' && G[floor(c.y) * this.m.W + floor(c.x)] < R) { c.s = 'giu'; c.P = null; } }
  allerta(e, x, y, k) { const nuovo = e.s === 'calmo'; e.dove = [x, y]; if (!nuovo) { if (this.t - (e.ricalc || -999) > 45) this.posta(e); return; } e.s = 'allerta'; e.all = this.t; this.dimmi('allerta', { a: e.id, x: e.x, y: e.y, per: k }); this.posta(e); if (e.cosa === 'minaccia') { e.lib = this.t + 30 * [22, 18, 14][this.liv]; this.dimmi('minaccia', { a: e.id, x: e.x, y: e.y }); } }
  // dove si mette chi è in allarme: guarda la porta da cui arriverebbe il rumore, oppure va
  posta(e) {
    e.ricalc = this.t; e.dove ||= [e.x0, e.y0]; const s = strada(this.m, e.x, e.y, ...e.dove); let g = e.dove; if (s) { let d = 0, k = 1; for (; k < s.length; k++) { d += hypot(s[k][0] - s[k - 1][0], s[k][1] - s[k - 1][1]); if (d > 2.5 || !vede(this.m, this.D, e.x, e.y, s[k][0], s[k][1])) break; } g = s[min(k, s.length - 1)]; const pr = porteFra(this.m, e.x, e.y, g[0], g[1])[0]; if (pr) { const p = this.m.P[pr[0]]; g = [p.cx, p.cy]; } } e.g = g;
    if (e.cosa === 'fugge') this.manda(e, ...this.via(e), 2.6); else if (e.cosa === 'distrugge') { const o = this.O.find(o => o.k === 'prove' && !o.s); if (o) this.manda(e, o.x, o.y, 2.4); } else if (e.cosa === 'cerca' && s && s.length) { const z = s.at(-1); this.manda(e, z[0], z[1], 1.35); }
  }
  via(e) { let b = null, d = 1e9; for (const u of this.M.uscite || []) { const l = hypot(u[0] - e.x, u[1] - e.y) + (this.G.some(a => !a.giu && hypot(a.x - u[0], a.y - u[1]) < 4) ? 20 : 0); if (l < d) { d = l; b = u; } } return b || [e.x, e.y]; }
  manda(e, x, y, v) { const s = strada(this.m, e.x, e.y, x, y); e.P = s && s.length > 1 ? s : null; e.pi = 1; e.vv = v; }
  // ---- chi vede chi ----
  sguardo(a, b, half, R) { const d = hypot(b.x - a.x, b.y - a.y); if (d > R) return 0; if (d > .8 && abs(diff(atan2(b.y - a.y, b.x - a.x), a.a)) > half) return 0; return vede(this.m, this.D, a.x, a.y, b.x, b.y) ? d + .001 : 0; }
  // chi sta in mezzo fra due punti
  inMezzo(a, b, L) { const dx = b.x - a.x, dy = b.y - a.y, d = hypot(dx, dy); let z = null, m = 1e9; for (const c of L) { if (c === a || c === b) continue; const k = ((c.x - a.x) * dx + (c.y - a.y) * dy) / d; if (k < .35 || k > d - .15) continue; if (abs((c.x - a.x) * dy - (c.y - a.y) * dx) / d < .3 && k < m) { m = k; z = c; } } return z; }
  gira(a, v, vel) { const d = diff(v, a.a), k = vel * DT; a.a = abs(d) <= k ? v : a.a + (d > 0 ? k : -k); }
  // quanta pressione sente: chi lo tiene d'occhio, da quanti lati, se è stordito, se è stato colto di sorpresa
  pressione(e) {
    const L = this.G.filter(a => !a.giu && a.arma && !a.abb && !(a.pas === 2 && a.vel > 1) && hypot(a.x - e.x, a.y - e.y) < 10 && abs(diff(atan2(e.y - a.y, e.x - a.x), a.a)) < .8 && vede(this.m, this.D, a.x, a.y, e.x, e.y)); let lati = 0; for (const a of L) for (const b of L) if (abs(diff(atan2(a.y - e.y, a.x - e.x), atan2(b.y - e.y, b.x - e.x))) > 1.2) lati = 1;
    const V = []; if (L.length) V.push(L.length === 1 ? ['una persona le punta l’arma', 1] : ['due o più persone le puntano l’arma', 2]); if (lati) V.push(['da due lati', 1]); if (e.abb > 0) V.push(['è accecata', 2]); if (e.sorp) V.push(['colta di sorpresa', 1]); if (this.t - e.caduto < 180) V.push(['qualcuno le è appena caduto accanto', 1]); return { n: L.length ? V.reduce((s, x) => s + x[1], 0) : 0, V, L };
  }
  arrende(e, p, come) { e.s = 'arreso'; e.arm = 0; e.P = null; e.ber = -1; e.pr = 0; e.dec = 0; e.solo = 0; this.dimmi('resa', { a: e.id, x: e.x, y: e.y, V: p?.V || [], come }); }
  lega(e, a, come) { e.s = 'legato'; e.arm = 0; e.P = null; e.ber = -1; this.arr++; this.dimmi('arresto', { da: a.id, a: e.id, x: e.x, y: e.y, come }); }
  // ---- agenti ----
  agente(a) {
    if (a.giu) return; if (a.sto > 0) a.sto -= DT; if (a.abb > 0) { a.abb -= DT; a.ber = -1; a.pr = 0; a.vel = 0; return; }
    const W = ARMI[a.arma]; let b = null, bd = 1e9, peric = false;
    if (W) for (const e of this.N) { if (['arreso', 'legato', 'giu', 'uscito'].includes(e.s)) { a.v[e.id] = 0; continue; } const d = this.sguardo(a, e, W.half, W.R); if (!d) { a.v[e.id] = max(0, (a.v[e.id] || 0) - DT * 2); continue; } a.v[e.id] = min(3, (a.v[e.id] || 0) + DT); if (a.v[e.id] < (.28 + .01 * d) * (a.pas === 2 && a.vel > 1 ? 2 : 1)) { a.ric = e.id; continue; } const k = d - (e.arm ? 8 : 0) - (e.ber === a.id ? 3 : 0) - (a.ber === e.id ? 1.5 : 0); if (k < bd) { bd = k; b = e; } if (e.arm) peric = true; }
    a.per = peric; a.linea = null; const corre = a.pas === 2 && a.vel > .5;
    if (b) {
      if (a.ber !== b.id) { a.ber = b.id; a.pr = 0; } const d = hypot(b.x - a.x, b.y - a.y), sa = b.ber >= 0 || b.arm; this.visti[b.id] ||= {};
      const zitto = a.pas === 0 && !sa;
      if (!b.arm && !sa && d < 1.4 && abs(diff(b.a, atan2(a.y - b.y, a.x - b.x))) > 1.4) { this.lega(b, a, 'preso alle spalle'); a.ber = -1; return; }
      if (b.cosa !== 'fugge' || b.s !== 'fugge') { if (!zitto && !b.grid && !b.arm && b.s !== 'fugge') { b.grid = this.t; this.dimmi('grido', { da: a.id, a: b.id, x: a.x, y: a.y }); if (b.ber < 0) { b.sorp = b.s === 'calmo' && !b.veglia ? 1 : 0; b.ber = a.id; b.dec = this.reaz(b) + .1; } this.rumore(a.x, a.y, 11, 'voce', a); } }
      if (b.s === 'fugge' && d < 1.5) { this.arrende(b, null, 'raggiunto'); }
      const an = abs(diff(atan2(b.y - a.y, b.x - a.x), a.a)); let T = W.b + W.k * max(0, d - W.da); if (W.vic && d < 3) T *= W.vic; if (a.vel > .2) T *= corre ? 2.4 : 1.25; if (b.vel > .3) T *= 1.12; if (riparo(this.m, a.x, a.y, b.x, b.y)) T *= 1.5; if (b.arm && b.ber === a.id && b.pr > .45) T *= 1.2; a.T = T; if (an < .5 && a.sto <= 0) a.pr = min(1, a.pr + DT / T);
      if (a.ele > 0 && d < 3.2 && a.pr > .55 && an < .3) { a.ele--; a.pr = 0; b.abb = 0; this.dimmi('scossa', { da: a.id, a: b.id, x: a.x, y: a.y, bx: b.x, by: b.y }); this.arrende(b, null, 'pistola elettrica'); return; }
      if (a.pr >= 1 && b.arm && an < .25) { const o = this.inMezzo(a, b, [...this.G.filter(q => !q.giu), ...this.C.filter(c => c.s !== 'giu' && c.s !== 'libero')]); if (o) a.linea = o.id; else this.spara(a, b, d); }
    } else { a.ber = -1; a.pr = max(0, a.pr - DT * 2); }
    // ordini del punto in cui si trova
    let ferma = false; if (!a.fatto) { if (this.ordini(a)) { a.fatto = true; a.st = 0; a.w = 0; } else ferma = true; }
    let v = 0, dir = null; if (!ferma && a.i < a.P.length - 1 && a.sto <= 0) {
      const q = a.P[a.i + 1], dx = q.x - a.x, dy = q.y - a.y, d = hypot(dx, dy); let sp = RUOLI[a.ruolo].v * PASSO[a.pas] * GIUBBOTTI[a.giub].v; if (!a.soglia && a.pas !== 2) sp *= peric ? .6 : a.ber >= 0 ? .8 : 1; dir = d > .01 ? atan2(dy, dx) : a.va;
      for (const o of this.G) if (o !== a && !o.giu && o.vel > .1) { const ox = o.x - a.x, oy = o.y - a.y, l = hypot(ox, oy); if (l < .62 && l > .01 && (ox * dx + oy * dy) / l / (d || 1) > .6 && (o.vel <= a.vel + .3) && (o.i > a.i || o.id < a.id)) sp *= .3; }
      const av = max(sp * DT, .42), px = a.x + dx / (d || 1) * min(d, av), py = a.y + dy / (d || 1) * min(d, av), pf = porteFra(this.m, a.x, a.y, px, py).find(p => !this.D[p[0]]);
      if (pf) { const i = pf[0]; a.w2 = (a.w2 || 0) + DT; if (a.pas === 2 ? this.serr[i] !== 0 && this.m.P[i].t === 'b' : this.serr[i]) { if (a.bloc !== i) { a.bloc = i; this.dimmi('chiusa', { da: a.id, p: i, x: a.x, y: a.y }); } } else if (a.w2 > (a.pas === 2 ? this.serr[i] ? 1.1 : .35 : .9)) { this.apri(i, a.pas === 2 ? 'calcio' : 'piano', a); a.w2 = 0; } sp = 0; }
      else { a.w2 = 0; a.bloc = -1; }
      v = sp; const l = min(d, sp * DT); if (d > .001) { a.x += dx / d * l; a.y += dy / d * l; } if (sp && d - l < .005) { a.i++; if (a.P[a.i].o) { a.fatto = false; a.st = 0; a.w = 0; } }
    }
    a.soglia = this.soglie.some(p => hypot(p[0] - a.x, p[1] - a.y) < .75); a.vel += (v - a.vel) * .3; if (v) { a.va = dir; if (a.pas && (this.t + a.id * 5) % 15 === 0) this.rumore(a.x, a.y, a.pas === 2 ? 7 : 2.6, 'passi', a); }
    const gi = a.ruolo === 'S' ? 3.4 : 6; if (b) this.gira(a, atan2(b.y - a.y, b.x - a.x), gi * 1.3); else if (a.g) { if (hypot(a.g[0] - a.x, a.g[1] - a.y) > .3) this.gira(a, atan2(a.g[1] - a.y, a.g[0] - a.x), gi); } else if (v) this.gira(a, dir, gi);
    // vicino a chi si è arreso, senza altro da fare: le manette
    if (a.arma && !b && a.fatto && a.i >= a.P.length - 1) { const e = this.N.find(e => e.s === 'arreso' && hypot(e.x - a.x, e.y - a.y) < 1.4 && vede(this.m, this.D, a.x, a.y, e.x, e.y)); if (e) this.lavora(a, e, 1.5, () => this.lega(e, a, '')); else { const c = this.C.find(c => c.osta && c.s === 'legato' && hypot(c.x - a.x, c.y - a.y) < 1.4 && vede(this.m, this.D, a.x, a.y, c.x, c.y)); if (c) this.lavora(a, c, 1.5, () => this.scioglie(c, a)); else a.lav = 0; } } else if (!a.fatto || v) a.lav = a.st >= 6 ? a.lav : 0;
  }
  lavora(a, e, T, fn) { if (a.lch !== e.id) { a.lch = e.id; a.lav = 0; } a.lav = (a.lav || 0) + DT / T; this.gira(a, atan2(e.y - a.y, e.x - a.x), 6); if (a.lav >= 1) { a.lav = 0; a.lch = -1; fn(); return true; } return false; }
  scioglie(c, a) { c.s = 'libero'; this.dimmi('libero', { da: a.id, a: c.id, x: c.x, y: c.y }); }
  // le cose da fare su un punto, sempre nello stesso ordine: preparare la porta, aspettare il segnale, aspettare, aprire, lanciare, legare, toccare
  ordini(a) {
    const o = a.P[a.i].o, occupato = a.per;
    if (a.st === 0) { if (o.g !== undefined) a.g = o.g; if (o.ve !== undefined) a.pas = o.ve; a.st = 1; a.w = 0; a.sp = 0; }
    if (o.g !== undefined) a.g = o.g;
    if (a.st === 1) { const p = o.po, i = p?.i, chiusa = p && !this.D[i]; if (!chiusa) a.st = 2; else if (p.sp && !a.sp) { if (!a.gri) a.sp = 1; else { if (!occupato) a.w += DT / 2; if (a.w >= 1) { a.w = 0; a.sp = 1; this.spia(i, a); } return false; } } else if (p.m === 'grim' && this.serr[i]) { if (!a.gri) { this.dimmi('senza', { da: a.id, x: a.x, y: a.y, per: 'il grimaldello' }); a.P[a.i].o = { ...o, po: { ...p, m: 'piano' } }; a.st = 2; } else { if (!occupato) a.w += DT / (a.ruolo === 'T' ? 2.6 : 6) / (this.m.P[i].t === 'b' ? 1.8 : 1); if (a.w >= 1) { a.w = 0; this.serr[i] = 0; this.dimmi('sbloccata', { da: a.id, p: i, x: a.x, y: a.y }); a.st = 2; } } if (a.st === 1) return false; } else if (p.m === 'carica') { if (!a.car) { this.dimmi('senza', { da: a.id, x: a.x, y: a.y, per: 'una carica' }); a.st = 2; } else { if (!occupato) a.w += DT / 2; if (a.w < 1) return false; a.w = 0; a.st = 2; } } else a.st = 2; }
    if (a.st === 2) { if (o.via && !o.ok) return false; a.st = 3; a.w = 0; }
    if (a.st === 3) { if (o.att && a.w < o.att) { a.w += DT; return false; } a.st = 4; a.w = 0; }
    if (a.st === 4) {
      const p = o.po; if (p && !this.D[p.i]) { const i = p.i, b = this.m.P[i].t === 'b'; let T = .8; if (p.m === 'calcio') { if (b && this.serr[i]) { if (a.bloc !== i) { a.bloc = i; this.dimmi('chiusa', { da: a.id, p: i, x: a.x, y: a.y, per: 'blindata' }); } return false; } T = this.serr[i] ? 1.1 : .35; } else if (p.m === 'carica') { if (!a.car) { if (a.bloc !== i) { a.bloc = i; } return false; } T = .1; } else if (p.m === 'chiave') { if (!this.chiavi && this.serr[i]) { if (a.bloc !== i) { a.bloc = i; this.dimmi('senza', { da: a.id, x: a.x, y: a.y, per: 'la chiave' }); } return false; } T = 1; } else if (this.serr[i]) { if (a.bloc !== i) { a.bloc = i; this.dimmi('chiusa', { da: a.id, p: i, x: a.x, y: a.y }); } return false; }
        a.w += DT / T; if (a.w < 1) return false; if (p.m === 'carica') { a.car--; } this.apri(i, p.m === 'grim' || p.m === 'chiave' ? 'piano' : p.m, a); } a.st = 5; a.w = 0; }
    if (a.st === 5) { if (o.fl && a.fl > 0) { this.gira(a, atan2(o.fl[1] - a.y, o.fl[0] - a.x), 8); a.w += DT / .4; if (a.w < 1) return false; a.fl--; const d = hypot(o.fl[0] - a.x, o.fl[1] - a.y), dx = (o.fl[0] - a.x) / (d || 1), dy = (o.fl[1] - a.y) / (d || 1), l = max(.3, min(d, 12, raggio(this.m, this.D, a.x, a.y, dx, dy, 13) - .25)); this.lanci.push({ x: a.x, y: a.y, x1: a.x + dx * l, y1: a.y + dy * l, t: 0, T: .35 + l * .06, da: a.id }); this.dimmi('lancio', { da: a.id, x: a.x, y: a.y, x1: a.x + dx * l, y1: a.y + dy * l, T: .35 + l * .06 }); a.fla = this.t; } else if (o.fl) { this.dimmi('senza', { da: a.id, x: a.x, y: a.y, per: 'un accecante' }); } a.st = 6; a.w = 0; }
    if (a.st === 6) { if (o.fl && this.t - (a.fla ?? -999) < 30) return false; if (o.ma !== undefined) { const e = this.chi(o.ma); if (e && (e.s === 'arreso' || e.osta && e.s === 'legato') && hypot(e.x - a.x, e.y - a.y) < 1.6) { if (!occupato && this.lavora(a, e, 1.5, () => e.q === 2 ? this.scioglie(e, a) : this.lega(e, a, '')) || occupato) { /* continua */ } if (e.s === 'arreso' || e.q === 2 && e.s === 'legato') return false; } } a.st = 7; }
    if (a.st === 7) { if (o.ob !== undefined) { const q = this.chi(o.ob); if (q && !q.s && hypot(q.x - a.x, q.y - a.y) < 1.7) { if (!occupato) this.lavora(a, q, q.k === 'ordigno' ? a.ruolo === 'T' ? 4 : 9 : q.k === 'quadro' ? a.ruolo === 'T' ? 2 : 4 : 1.5, () => { q.s = 1; if (q.k === 'quadro') this.cam = 0; this.dimmi(q.k === 'ordigno' ? 'disinnescato' : q.k === 'quadro' ? 'spente' : 'prove', { da: a.id, x: q.x, y: q.y }); }); return !!q.s; } } }
    return true;
  }
  spia(i, a) { const p = this.m.P[i], s = p.o ? [p.cx, p.cy + (a.y < p.y ? .3 : -.3)] : [p.cx + (a.x < p.x ? .3 : -.3), p.cy]; this.spie.push({ x: s[0], y: s[1], a: p.o ? a.y < p.y ? PI / 2 : -PI / 2 : a.x < p.x ? 0 : PI, f: this.t + 120 }); this.dimmi('specchio', { da: a.id, x: a.x, y: a.y }); }
  apri(i, come, a) {
    if (this.D[i]) return; const p = this.m.P[i], q = a ? (p.o ? a.y < p.y ? 1 : -1 : a.x < p.x ? 1 : -1) : 1; this.D[i] = come === 'carica' ? 2 : 1; this.serr[i] = 0; (this.ver ||= {})[i] = q; this.dimmi('porta', { p: i, come, da: a?.id, x: p.cx, y: p.cy });
    if (come === 'calcio' || come === 'carica') { const R = come === 'carica' ? 4.2 : 1.7; for (const e of [...this.N, ...this.C]) { if (e.s === 'giu' && e.q === 1 || e.s === 'legato' && e.q === 1) continue; const s = p.o ? (e.y - p.y) * q : (e.x - p.x) * q, d = hypot(e.x - p.cx, e.y - p.cy); if (s < 0 || d > R || !vede(this.m, this.D, p.cx + (p.o ? 0 : q * .1), p.cy + (p.o ? q * .1 : 0), e.x, e.y)) continue; if (come === 'carica' && d < 1.25) { if (e.q === 2) { this.colpito(e, a, 'la carica'); } else this.giuE(e, a, [['era attaccato alla porta', 0]]); } else if (e.q === 1) this.acceca(e, come === 'carica' ? 2.6 : 1); } }
    this.rumore(p.cx, p.cy, come === 'carica' ? 26 : come === 'calcio' ? 15 : 1.6, come === 'piano' ? 'passi' : come);
  }
  acceca(e, T) { e.abb = max(e.abb, T); e.pr = 0; e.arm = 0; e.dec = .35; e.P = null; e.vel = 0; if (e.s === 'calmo') { e.s = 'allerta'; e.sorp = 1; } if (e.s === 'combatte') e.s = 'allerta'; }
  spara(a, b, d) {
    a.pr = 0; this.colpi++; const F = [], P = b.v[a.id]; if (b.abb > 0) F.push(['la persona era accecata', 0]); F.push([a.vel > .2 ? 'sparava camminando' : 'era ferma', 0]); const dt = b.ber >= 0 && b.pr > 0 ? round(b.pr * 100) : 0; F.push([dt ? `chi aveva davanti era al ${dt}% della mira` : 'chi aveva davanti non stava ancora mirando', 0]); this.dimmi('sparo', { da: a.id, a: b.id, x: a.x, y: a.y, bx: b.x, by: b.y, arma: a.arma }); this.rumore(a.x, a.y, ARMI[a.arma].rum, 'sparo');
    if (b.giubb > 0) { b.giubb--; b.pr = 0; b.sto = .45; this.dimmi('piastra', { da: a.id, a: b.id, x: b.x, y: b.y }); a.pr = .3; return; } this.giuE(b, a, F);
  }
  giuE(b, a, F) { b.s = 'giu'; b.arm = 0; b.P = null; b.ber = -1; this.giuS++; this.dimmi('giu', { da: a?.id, a: b.id, x: b.x, y: b.y, F }); for (const e of this.N) if (e !== b && hypot(e.x - b.x, e.y - b.y) < 6 && !['giu', 'legato'].includes(e.s) && vede(this.m, this.D, e.x, e.y, b.x, b.y)) e.caduto = this.t; if (b.bersaglio) this.finisci(false, `${b.nome || 'La persona cercata'} andava presa senza sparare.`); }
  colpito(c, da, per) { c.s = 'ferito'; this.dimmi('innocente', { a: c.id, x: c.x, y: c.y, per }); this.finisci(false, c.osta ? 'Una persona in ostaggio è stata ferita.' : 'È stata ferita una persona che non c’entrava.'); }
  // ---- chi sta dentro ----
  reaz(e) { return (e.s !== 'calmo' ? .3 : e.veglia ? .36 : .95) * this.K; }
  ostile(e) {
    if (['giu', 'legato', 'uscito'].includes(e.s)) { e.vel = 0; return; } if (e.sto > 0) e.sto -= DT; const G = this.G;
    if (e.s === 'arreso') { e.vel = 0; const w = G.some(a => !a.giu && a.arma && hypot(a.x - e.x, a.y - e.y) < 12 && vede(this.m, this.D, a.x, a.y, e.x, e.y)); e.solo = w ? 0 : e.solo + DT; if (e.solo > 7 && !e.rip) { e.rip = 1; e.s = 'allerta'; e.sorp = 0; e.tem = min(5, e.tem + 1); e.solo = 0; e.dove = [e.x0, e.y0]; e.g = null; e.grid = 0; this.dimmi('riprende', { a: e.id, x: e.x, y: e.y }); } return; }
    if (e.abb > 0) { e.abb -= DT; e.vel = 0; e.dec -= DT; if (e.dec <= 0) { const p = this.pressione(e); if (p.n >= e.tem) return this.arrende(e, p); e.dec = .3; } if (e.abb <= 0) { e.abb = 0; e.dec = .25; e.ber = -1; } return; }
    if (e.cosa === 'minaccia') this.copre(e);
    // sguardo
    const half = e.s === 'calmo' ? .9 : 1.12, R = e.s === 'calmo' ? 10 : 12; let b = null, bd = 1e9; for (const a of G) { if (a.giu) continue; const d = this.sguardo(e, a, half, R); if (!d) { e.v[a.id] = max(0, (e.v[a.id] || 0) - DT); continue; } e.v[a.id] = min(2, (e.v[a.id] || 0) + DT); if (e.v[a.id] < (e.s === 'calmo' ? .22 + .035 * d : .07)) continue; const k = d - (e.ber === a.id ? 2 : 0) + (a.ruolo === 'W' ? -3 : 0); if (k < bd) { bd = k; b = a; } }
    if (!b && e.ber >= 0 && e.grid && this.t - e.grid < 40) { const a = G[e.ber]; if (!a.giu && vede(this.m, this.D, e.x, e.y, a.x, a.y)) b = a; }
    if (b) {
      if (e.ber < 0) { e.sorp = e.s === 'calmo' && !e.cur && !e.veglia ? 1 : 0; e.dec = this.reaz(e); } if (e.ber !== b.id) { e.ber = b.id; e.pr = min(e.pr, .3); } e.uv = this.t; e.dove = [b.x, b.y]; e.P = e.s === 'fugge' ? e.P : null; if (e.dec > 0) { e.dec -= DT; }
      if (e.dec <= 0 && !e.arm) { const p = this.pressione(e); if (p.n >= e.tem) return this.arrende(e, p); if (e.cosa === 'fugge') { if (e.s !== 'fugge') { e.s = 'fugge'; e.arm = 0; this.dimmi('fuga', { a: e.id, x: e.x, y: e.y }); this.manda(e, ...this.via(e), 2.6); } e.dec = .4; } else { const eraC = e.s === 'calmo'; if (e.cosa === 'minaccia' && !e.lib) { e.lib = this.t + 30 * [22, 18, 14][this.liv]; this.dimmi('minaccia', { a: e.id, x: e.x, y: e.y }); } e.s = 'combatte'; e.arm = 1; e.dec = .5; this.dimmi('alza', { a: e.id, x: e.x, y: e.y, V: p.V, tem: e.tem }); if (eraC || !e.gri) { e.gri = 1; this.rumore(e.x, e.y, 11, 'voce'); } } }
      else if (e.arm && e.dec <= 0) { e.dec = .5; const p = this.pressione(e); if (p.n > e.tem) return this.arrende(e, p); }
      if (e.s !== 'fugge') {
        const an = abs(diff(atan2(b.y - e.y, b.x - e.x), e.a)), d = hypot(b.x - e.x, b.y - e.y); this.gira(e, atan2(b.y - e.y, b.x - e.x), 5); e.vel = 0;
        if (e.arm) { const W = OSTE[e.arma]; let T = (W.b + W.k * max(0, d - W.da)) * this.K; if (b.vel > .5) T *= b.pas === 2 ? 1.2 : 1.1; if (riparo(this.m, e.x, e.y, b.x, b.y)) T *= 1.5; if (b.soglia) T *= .65; if (G.some(a => !a.giu && a.ber === e.id && a.pr > .45)) T *= 1.25; e.T = T; if (an < .5 && !(e.sto > 0)) e.pr = min(1, e.pr + DT / T); if (e.pr >= 1 && an < .25 && !this.inMezzo(e, b, this.N.filter(q => !['giu', 'arreso', 'legato', 'uscito'].includes(q.s)))) this.sparaE(e, this.inMezzo(e, b, G.filter(a => !a.giu)) || b); }
        return;
      }
    } else if (e.ber >= 0 && this.t - (e.uv || 0) > 25) { e.ber = -1; e.pr = 0; e.arm = 0; e.dec = 0; if (e.s === 'combatte' || e.s === 'calmo') { e.s = 'allerta'; this.posta(e); } }
    else if (e.ber >= 0) { e.pr = max(0, e.pr - DT); return; }
    // senza nessuno davanti
    if (e.P) { e.arrivato = this.cammina(e, e.vv || .9); if (e.arrivato) { e.P = null; if (e.s === 'fugge' || e.cosa === 'fugge' && e.s === 'allerta') { const u = (this.M.uscite || []).find(u => hypot(u[0] - e.x, u[1] - e.y) < 1.2); if (u) { e.s = 'uscito'; this.dimmi('scappato', { a: e.id, x: e.x, y: e.y }); if (e.bersaglio) this.finisci(false, `${e.nome || 'La persona cercata'} è scappata.`); return; } } } }
    else { e.vel *= .7;
      if (e.s === 'fugge') { this.manda(e, ...this.via(e), 2.6); if (!e.P) e.s = 'allerta'; }
      else if (e.s === 'calmo') { if (e.cur > 0) { e.cur--; if (e.dove) this.gira(e, atan2(e.dove[1] - e.y, e.dove[0] - e.x), 2.5); if (!e.cur) e.sent = 0; } else if (e.r) { e.fe -= DT; this.gira(e, e.a0 + sin(this.t * .03 + e.i) * .9, 1.6); if (e.fe <= 0) { e.ri = (e.ri + 1) % e.r.length; e.fe = 2.2; this.manda(e, ...e.r[e.ri], 1.05); if (e.P) e.a0 = atan2(e.P.at(-1)[1] - e.P.at(-2)[1], e.P.at(-1)[0] - e.P.at(-2)[0]); } } else this.gira(e, e.a0 + sin(this.t * .018 + e.i * 2) * (e.veglia ? .12 : .55), 1.2); }
      else { if (e.g) this.gira(e, atan2(e.g[1] - e.y, e.g[0] - e.x) + sin(this.t * .05 + e.i) * .15, 4); if (e.cosa === 'distrugge') { const o = this.O.find(o => o.k === 'prove' && !o.s); if (o && hypot(o.x - e.x, o.y - e.y) < 1.5) { o.r = (o.r || 0) + DT / 7; if (o.r >= 1) { o.s = 2; this.dimmi('distrutte', { a: e.id, x: o.x, y: o.y }); this.finisci(false, 'Le prove sono state distrutte.'); } } else if (this.t - e.ricalc > 60) this.posta(e); } else if (e.cosa === 'fugge' && this.t - e.ricalc > 60) this.posta(e); else if (e.cosa === 'cerca' && this.t - e.ricalc > 200) { e.ricalc = this.t; e.g = [e.x + cos(this.t) * 3, e.y + sin(this.t) * 3]; } }
    }
    if (e.lib && e.s !== 'arreso') { if (this.t >= e.lib) { const c = this.C.find(c => c.osta && c.s === 'legato' && hypot(c.x - e.x, c.y - e.y) < 4); if (c) this.colpito(c, e, 'attesa'); else e.lib = 0; } }
  }
  // chi minaccia si tiene l'ostaggio davanti, dalla parte in cui guarda: di là non si spara, dall'altro lato sì
  copre(e) { const c = this.C.find(c => c.osta && c.s === 'legato' && hypot(c.x - e.x, c.y - e.y) < 1.9); if (!c || e.s === 'calmo' || e.abb > 0) return; const x = e.x + cos(e.a) * .62, y = e.y + sin(e.a) * .62, dx = x - c.x, dy = y - c.y, d = hypot(dx, dy); c.vel = 0; if (d < .04) return; const l = min(d, 1.5 * DT), nx = c.x + dx / d * l, ny = c.y + dy / d * l; if (libera(this.m, nx, ny) && stanza(this.m, nx, ny) === stanza(this.m, e.x, e.y)) { c.x = nx; c.y = ny; c.vel = 1.2; } }
  cammina(e, v) { const q = e.P[e.pi]; if (!q) return true; const dx = q[0] - e.x, dy = q[1] - e.y, d = hypot(dx, dy), pf = porteFra(this.m, e.x, e.y, e.x + dx / (d || 1) * min(d, .45), e.y + dy / (d || 1) * min(d, .45)).find(p => !this.D[p[0]]); if (pf) { e.w2 = (e.w2 || 0) + DT; e.vel = 0; if (e.w2 > .5) { e.w2 = 0; this.apri(pf[0], 'piano', null); } return false; } e.vel += (v - e.vel) * .2; const l = min(d, e.vel * DT); if (d > .001) { e.x += dx / d * l; e.y += dy / d * l; this.gira(e, atan2(dy, dx), 5); } if (d - l < .02) e.pi++; return e.pi >= e.P.length; }
  sparaE(e, b) {
    e.pr = .1; const da = atan2(e.y - b.y, e.x - b.x), l = abs(diff(da, b.a)), prima = b.ber === e.id ? round(b.pr * 100) : -1, F = []; this.dimmi('sparo', { da: e.id, a: b.id, x: e.x, y: e.y, bx: b.x, by: b.y, arma: e.arma }); this.rumore(e.x, e.y, 20, 'sparo');
    const lato = l < 1.15 ? 'da davanti' : l < 2.2 ? 'di fianco' : 'alle spalle'; if (b.ruolo === 'S' && l < 1) { this.dimmi('scudo', { da: e.id, a: b.id, x: b.x, y: b.y }); b.pr *= .6; return; }
    F.push([`colpo arrivato ${lato}`, 0]); if (prima < 0) F.push([b.abb > 0 ? 'aveva ancora la luce negli occhi' : l > 1.15 ? 'nessuno copriva quel lato' : 'non aveva ancora riconosciuto chi sparava', 0]); else { F.push([`era al ${prima}% della mira`, 0]); if (b.pas === 2 && b.vel > .5) F.push(['di corsa si mira in più del doppio del tempo', 0]); else if (b.vel > .2) F.push(['camminava: mirare è più lento', 0]); if (b.linea != null) F.push(['c’era qualcuno sulla linea di tiro', 0]); } if (b.soglia) F.push(['era nel vano della porta: lì ci si vede benissimo', 0]); if (!e.sorp) F.push(['chi ha sparato era già in allarme', 0]);
    if (b.pia > 0 && (l < 1.15 || b.giub === 'pes')) { b.pia--; b.sto = .5; b.pr *= .4; this.dimmi('piastra', { da: e.id, a: b.id, x: b.x, y: b.y, F }); return; }
    b.giu = 1; b.vel = 0; b.ber = -1; this.feriti++; if (!b.pia && b.ruolo !== 'W' && l < 1.15) F.unshift(['la piastra aveva già fermato un colpo', 0]); this.dimmi('ferito', { da: e.id, a: b.id, x: b.x, y: b.y, F }); e.ber = -1; e.pr = .2;
    if (b.ruolo === 'W') this.finisci(false, `Un colpo ha raggiunto ${b.nome}.`);
  }
  civile(c) { if (c.abb > 0) c.abb -= DT; c.vel *= .8; if (c.s !== 'calmo') return; if (this.G.some(a => !a.giu && a.arma && hypot(a.x - c.x, a.y - c.y) < 6 && vede(this.m, this.D, a.x, a.y, c.x, c.y))) { c.w = (c.w || 0) + DT; if (c.w > .7) { c.s = 'giu'; c.vel = 0; this.dimmi('ariparo', { a: c.id, x: c.x, y: c.y }); } } else if (c.r) { if (c.P) { if (this.cammina(c, .8)) { c.P = null; c.fe = 3; } } else { c.fe -= DT; if (c.fe <= 0) { c.ri = (c.ri + 1) % c.r.length; c.fe = 3; const s = strada(this.m, c.x, c.y, ...c.r[c.ri]); c.P = s; c.pi = 1; } } } else c.a += sin(this.t * .02 + c.i) * .004; }
  // ---- cose che vanno da sole ----
  cose() {
    for (const l of this.lanci) { l.t += DT; if (l.t >= l.T && !l.f) { l.f = 1; this.dimmi('lampo', { x: l.x1, y: l.y1, da: l.da }); for (const p of [...this.N, ...this.C, ...this.G]) { const d = hypot(p.x - l.x1, p.y - l.y1); if (d > 4.8 || p.giu || ['giu', 'legato', 'uscito'].includes(p.s) && p.q === 1 || !vede(this.m, this.D, l.x1, l.y1, p.x, p.y)) continue; if (p.q === 0) { if (p.id === l.da || p.ruolo !== 'W' && d > .5 && abs(diff(atan2(l.y1 - p.y, l.x1 - p.x), p.a)) > 1.5) continue; p.abb = max(p.abb, 1.5); this.dimmi('accecato', { a: p.id, x: p.x, y: p.y }); } else if (p.q === 1 && p.s !== 'arreso') this.acceca(p, 3.4); else p.abb = 3; } this.rumore(l.x1, l.y1, 20, 'lampo'); } } this.lanci = this.lanci.filter(l => l.t < l.T + .6); this.spie = this.spie.filter(s => s.f > this.t);
    for (const o of this.O) { if (o.k === 'telecamera' && this.cam) { o.a = o.a0 + sin(this.t * .02 + o.i * 1.7) * (o.amp ?? .7); let v = 0; for (const a of this.G) if (!a.giu && this.sguardo(o, a, .38, 8)) { v = 1; o.su = a.id; } o.acc = v ? o.acc + DT : max(0, o.acc - DT * .5); if (o.acc > .7 && !this.all) { this.all = this.t; const a = this.G[o.su]; this.dimmi('allarme', { x: o.x, y: o.y, a: a.id }); for (const e of this.N) this.allerta(e, a.x, a.y, 'telecamera'); } } if (o.k === 'ordigno' && !o.s) { o.r -= DT; if (o.r <= 0) { this.dimmi('scoppio', { x: o.x, y: o.y }); this.finisci(false, 'Il tempo dell’ordigno è finito.'); } } }
    for (const e of this.N) if (e.lib && ['calmo', 'allerta', 'combatte'].includes(e.s) && e.abb <= 0 && this.t >= e.lib && !this.fin) { const c = this.C.find(c => c.osta && c.s === 'legato' && hypot(c.x - e.x, c.y - e.y) < 4); if (c) this.colpito(c, e, 'attesa'); else e.lib = 0; }
  }
  // che cosa vede la squadra: serve alla nebbia, non cambia l'azione
  guardaTutti() { const vg = id => (this.visti[id] ||= {}); for (const p of [...this.N, ...this.C, ...this.O]) { let ok = false; for (const a of this.G) { if (a.giu || a.abb > 0) continue; const W = ARMI[a.arma] || { half: .9, R: 10 }; if (this.sguardo(a, p, W.half, W.R)) { ok = true; break; } } if (!ok) for (const s of this.spie) if (this.sguardo(s, p, 1.35, 9)) { ok = true; break; } const q = vg(p.id); q.ora = ok; if (ok) { q.n = (q.n || 0) + 1; q.t = this.t; q.x = p.x; q.y = p.y; q.a = p.a; q.s = p.s; } } if (this.t % 6 === 0) for (const a of this.G) if (!a.giu) this.visto[stanza(this.m, a.x, a.y)] = 1; }
  // ---- com'è finita ----
  compiti() {
    const N = this.N, fuori = e => ['legato', 'giu', 'uscito'].includes(e.s); return this.M.compiti.map(k => {
      if (k === 'sgombero') { const n = N.filter(fuori).length; return { k, n: 'Edificio sotto controllo', q: `${n}/${N.length}`, ok: n === N.length }; }
      if (k === 'ostaggi') { const O = this.C.filter(c => c.osta), n = O.filter(c => c.s === 'libero').length; return { k, n: 'Ostaggi liberati', q: `${n}/${O.length}`, ok: n === O.length }; }
      if (k === 'ordigno') { const O = this.O.filter(o => o.k === 'ordigno'), n = O.filter(o => o.s).length, r = Math.ceil(min(...O.filter(o => !o.s).map(o => o.r), 1e9)); return { k, n: 'Ordigno disinnescato', q: n === O.length ? 'Fatto' : `${floor(r / 60)}:${String(r % 60).padStart(2, '0')}`, ok: n === O.length, fretta: r < 20 && n < O.length }; }
      if (k === 'bersaglio') { const B = N.filter(e => e.bersaglio), n = B.filter(e => e.s === 'legato').length; return { k, n: `Arresto: ${B.map(e => e.nome).join(', ')}`, q: `${n}/${B.length}`, ok: n === B.length }; }
      if (k === 'prove') { const O = this.O.filter(o => o.k === 'prove'), n = O.filter(o => o.s === 1).length; return { k, n: 'Prove raccolte', q: `${n}/${O.length}`, ok: n === O.length }; }
      if (k === 'meta') { const z = this.M.meta, n = this.G.filter(a => a.x > z[0] && a.y > z[1] && a.x < z[0] + z[2] && a.y < z[1] + z[3] && a.i >= a.P.length - 1).length; return { k, n: 'Arriva nella zona verde', q: '', ok: n === this.G.length }; }
      if (k === 'scorta') { const w = this.G.find(a => a.ruolo === 'W'), z = this.M.arrivo, ok = w.x > z[0] && w.y > z[1] && w.x < z[0] + z[2] && w.y < z[1] + z[3]; return { k, n: `${w.nome} all’uscita`, q: ok ? 'Fatto' : 'In attesa', ok }; }
    });
  }
  stelle() { const s = this.M.stella, n = this.arr, t = this.t * DT, X = { arresti: [`Almeno ${s[1]} arresti`, n >= s[1], `${n}/${s[1]}`], silenzio: ['Nessuno sparo da parte vostra', !this.colpi, this.colpi ? `${this.colpi} colpi` : 'Finora sì'], tempo: [`Entro ${s[1]} secondi`, t <= s[1], `${floor(t)} s`], ombra: ['Nessun allarme generale', !this.all, this.all ? 'Scattato' : 'Finora sì'], tutti: ['Tutti arrestati, nessuno a terra', !this.giuS && n === this.N.length, `${n}/${this.N.length}`] }[s[0]]; return [['Missione riuscita', !!this.fin?.ok, ''], ['Nessuno dei vostri a terra', !this.feriti, this.feriti ? `${this.feriti} a terra` : 'Finora sì'], X]; }
  finisci(ok, per) { if (this.fin) return; this.fin = { ok, per, t: this.t }; const st = this.stelle(); this.fin.stelle = ok ? 1 + st[1][1] + st[2][1] : 0; this.dimmi(ok ? 'riuscita' : 'fallita', { per }); }
  conta() { if (this.fin) return; const vivi = this.G.filter(a => !a.giu && a.ruolo !== 'W').length; if (this.feriti >= 2) return this.finisci(false, 'Due persone della squadra sono a terra: l’operazione si interrompe.'); if (!vivi) return this.finisci(false, 'Non è rimasto nessuno in piedi.'); if (this.t % 3 === 0 && this.compiti().every(c => c.ok)) this.finisci(true, ''); if (this.t > 30 * 600) this.finisci(false, 'Dieci minuti senza chiudere: l’operazione passa ad altri.'); }
}
// rifà una partita dal suo registro
export function rifai(M, m, o, log, fino, ogni) { const S = new Sim(M, m, o); let k = 0; for (; ;) { while (k < log.length && log[k][0] <= S.t) { S.log.push(log[k]); S.applica(log[k][1]); k++; } if (S.fin || S.t >= fino || (k >= log.length && fino === undefined && S.t > (log.at(-1)?.[0] || 0) + 30 * 60)) break; S.passo(); ogni?.(S); } return S; }
