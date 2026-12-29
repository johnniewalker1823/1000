// Le regole della scuola, senza disegno: l'edificio, l'orario, i conti e la giornata con la gente che cammina davvero.
// Misure: x in colonne (0–7), f piano (0 = terra), tempo in secondi di gioco. Ogni campanella dura P secondi, di cui CAMBIO per spostarsi.
import { rng } from '../../js/util.js';
const { min, max, abs, floor, round, sign } = Math, cl = (v, a, b) => max(a, min(b, v));
export const COL = 7, PIANI = 5, P = 14, CAMBIO = 5, INT = 17, ENTRA = 9, N = 10, MAXCL = 10;
export const MAT = ['lettere', 'mate', 'lingue', 'scienze', 'sport', 'arti'];
// l = larghezza, c = costo in migliaia, m = materia, ru = fa rumore
export const STANZE = { lettere: { c: 30, m: 'lettere' }, mate: { c: 30, m: 'mate' }, lingue: { c: 30, m: 'lingue' }, scienze: { c: 40, m: 'scienze' }, sport: { c: 60, l: 2, m: 'sport', ru: 1 }, arte: { c: 30, m: 'arti' }, musica: { c: 35, m: 'arti', ru: 1 }, bagno: { c: 20 }, biblio: { c: 40 }, profes: { c: 25 }, ascolto: { c: 25 }, scala: { c: 50 } };
export const COSTO = { piano: 70, larga: 35, lift: 45, muro: 12, sposta: 8 }, CRIT = ['puntuale', 'scale', 'bagni', 'rumore', 'conti', 'preparati'];
export const TRATTI = ['puntuale', 'lungo', 'amato', 'severo', 'nessuno'];
const largo = r => STANZE[r.t].l || 1;
export const centro = r => r.c + largo(r) / 2;
export const NOMI = ['Bianchi', 'Serra', 'Moretti', 'Galli', 'Conti', 'Ferri', 'Leone', 'Rinaldi', 'Marini', 'Greco', 'Fontana', 'Riva', 'Costa', 'Villa', 'Sala', 'Monti', 'Barbieri', 'Testa', 'Grassi', 'Pagani', 'Orlandi', 'Vitale', 'Neri', 'Ricci'];
export function prof(r, q = r.pick([1, 1, 2, 2, 3]), usati = []) { const L = NOMI.filter(n => !usati.includes(n)); return { n: r.pick(L.length ? L : NOMI), v: r.int(0, 1e6), q, t: r.pick(TRATTI), p: [0, 20, 27, 36][q] + r.int(-2, 2) }; }
export function nuova(seme) {
  const r = rng(seme), u = [], pr = q => { const p = prof(r, q, u); u.push(p.n); return p; };
  const s = { seme, anno: 1, soldi: 130, rep: 42, clima: 55, piani: 2, st: [{ c: 3 }], turni: 0, R: [], cl: [], id: 1, storie: {}, storico: [], giorno: 0 };
  // la scuola come la si trova: aule sparse, un bagno solo
  for (const [t, f, c, q] of [['scienze', 0, 0, 1], ['sport', 0, 1, 2], ['mate', 0, 5, 1], ['lettere', 1, 0, 2], ['bagno', 1, 1], ['lingue', 1, 4, 1], ['arte', 1, 6, 1]]) s.R.push({ id: s.id++, t, f, c, ...(q ? { p: pr(q) } : {}) });
  for (const [g, l] of [[1, 'A'], [3, 'A'], [5, 'A']]) nuovaClasse(s, g, l); auto(s); return s;
}
export function nuovaClasse(s, g, l) { if (!l) l = 'ABCDEF'.split('').find(x => !s.cl.some(c => c.g === g && c.l === x)); const c = { g, l, id: s.id++, or: [...MAT], prep: 50 }; s.cl.push(c); s.cl.sort((a, b) => a.g - b.g || (a.l < b.l ? -1 : 1)); return c; }
export const nome = c => c.g + 'ª ' + c.l;
// ---- costruire
export const cosaC = (s, f, c) => s.st.some(x => x.c === c) ? { t: 'scala' } : s.R.find(r => r.f === f && c >= r.c && c < r.c + largo(r));
export const libera = (s, f, c, l = 1, no) => { for (let i = c; i < c + l; i++) { if (i >= COL || i < 0 || f >= s.piani) return false; const q = cosaC(s, f, i); if (q && q !== no) return false; } return true; };
export function costruisci(s, t, f, c, p) { const d = STANZE[t]; if (s.soldi < d.c) return 0; if (t === 'scala') { for (let i = 0; i < s.piani; i++) if (!libera(s, i, c)) return 0; s.st.push({ c }); s.soldi -= d.c; return 1; } const l = d.l || 1, c0 = libera(s, f, c, l) ? c : l > 1 && libera(s, f, c - 1, l) ? c - 1 : -1; if (c0 < 0) return 0; s.soldi -= d.c; const r = { id: s.id++, t, f, c: c0 }; if (p) r.p = p; s.R.push(r); return r; }
// scambia di posto due stanze, o porta una stanza in un posto libero
export function sposta(s, r, f, c) { if (s.soldi < COSTO.sposta) return 0; const q = cosaC(s, f, c); if (q?.t === 'scala' || q === r || f >= s.piani) return 0; const via = { f: r.f, c: r.c }; if (!q) { const l = largo(r), c0 = libera(s, f, c, l, r) ? c : l > 1 && libera(s, f, c - 1, l, r) ? c - 1 : -1; if (c0 < 0) return 0; r.f = f; r.c = c0; } else { if (largo(q) !== largo(r)) return 0; r.f = q.f; r.c = q.c; q.f = via.f; q.c = via.c; } s.soldi -= COSTO.sposta; return 1; }
export const aule = (s, m) => s.R.filter(r => STANZE[r.t].m === m);
export const posti = s => min(MAXCL, 6 * min(...MAT.map(m => aule(s, m).length)));
export const entrate = s => 70 + 54 * s.cl.length, stipendi = s => s.R.reduce((a, r) => a + (r.p?.p || 0), 0), spese = s => stipendi(s) + 12 * s.piani;
// ---- orario: c.or[h] = materia dell'ora h
export function auto(s) { s.cl.forEach((c, i) => { c.or = MAT.map((_, h) => MAT[(i + h) % 6]); }); }
// aule assegnate: per ogni ora, classe → aula; chi viene prima nell'elenco sceglie la più vicina a dove si trova
export function assegna(s) {
  const A = s.cl.map(() => []), via = (a, b) => a ? abs(centro(a) - centro(b)) + abs(a.f - b.f) * 4 : 0;
  for (let h = 0; h < 6; h++) { const presi = new Set(); s.cl.forEach((c, i) => { const q = aule(s, c.or[h]).filter(r => !presi.has(r)).sort((a, b) => via(A[i][h - 1], a) - via(A[i][h - 1], b) || a.id - b.id)[0]; if (q) presi.add(q); A[i][h] = q || null; }); } return A;
}
export const scontri = s => { const o = []; for (let h = 0; h < 6; h++) for (const m of MAT) { const L = s.cl.filter(c => c.or[h] === m); if (L.length > aule(s, m).length) o.push({ h, m, L }); } return o; };
// quante classi cambiano piano a ogni campanella
export const saliscendi = s => { const A = assegna(s); return [0, 1, 2, 3, 4, 5].map(h => A.reduce((n, a) => n + ((h && h !== 3 ? a[h - 1]?.f ?? 0 : 0) !== (a[h]?.f ?? 0) ? 1 : 0), 0)); };
// vicini rumorosi: stanze che disturbano r
export const vicini = (s, r) => s.R.filter(q => q !== r && STANZE[q.t].ru && !q.muro && (q.f === r.f && (q.c + largo(q) === r.c || r.c + largo(r) === q.c) || abs(q.f - r.f) === 1 && q.c < r.c + largo(r) && r.c < q.c + largo(q)));
// ---- la giornata
const V = 1.25, inizio = h => ENTRA + h * P + (h > 2 ? INT : 0);
export const FINE = inizio(6), ORA = t => t < ENTRA ? -1 : t >= FINE ? 6 : t < inizio(3) && t >= ENTRA + 3 * P ? 'i' : [5, 4, 3, 2, 1, 0].find(h => t >= inizio(h));
export class Giornata {
  constructor(s, seme, { casi = [], ispettore = 0 } = {}) {
    this.s = s; this.r = rng(seme); this.t = 0; this.A = assegna(s); this.W = []; this.q = s.st.map(() => Array.from({ length: PIANI }, () => ({ Q: [], n: 0 }))); this.casi = casi; this.isp = ispettore ? { f: 0, x: -.5, tappe: [], i: 0, sosta: 0 } : null;
    this.pre = { f: 0, x: 3.5, path: [], io: 1 }; this.dato = { tardi: s.cl.map(() => Array(6).fill(0)), impara: s.cl.map(() => Array(6).fill(0)), coda: 0, codaA: null, caldo: {}, bagSi: 0, bagNo: 0, rumore: 0, senza: 0, risolti: 0, persi: 0 }; this.ora = -2;
    s.cl.forEach((c, ci) => { for (let i = 0; i < N; i++) { const ruote = !!(c.ruote && i === 0); this.W.push({ ci, i, ruote, f: 0, x: -.6 - i * .22 - this.r() * 1.2 - ci * .5, v: V * (.86 + this.r() * .28) * (ruote ? .9 : 1), st: 'via', vuole: this.r() < .5, y: this.r(), k: this.r.int(0, 9999), arr: 0 }); } });
    this.manda(0);
  }
  // la scala che costa meno da f a f2, contando la coda di adesso
  scegli(w, f2) { let b = -1, m = 1e9; this.s.st.forEach((c, i) => { if (w.ruote && !c.lift) return; const d = abs(w.x - c.c - .5) + (this.q[i][min(w.f, f2)].Q.length) * .12 / (c.larga ? 2 : 1) + abs((w.mx ?? 3.5) - c.c - .5); if (d < m) { m = d; b = i; } }); return b; }
  verso(w, f, x, dopo) { w.mf = f; w.mx = x; w.dopo = dopo; w.st = 'via'; w.da = this.t; w.sc = null; w.bloc = 0; }
  manda(h) { this.W.forEach(w => { if (w.st === 'scala') { w.poi = h; return; } this.instrada(w, h); }); }
  instrada(w, h) {
    this.esce(w); const a = this.A[w.ci]; w.h = h;
    if (h === 'i') { const resta = this.s.turni && w.ci % 2 === 1; if (w.vuole) { const B = this.s.R.filter(r => r.t === 'bagno' && !r.ko).sort((p, q) => abs(p.f - w.f) * 4 + abs(centro(p) - w.x) + (p.co || 0) * .3 - (abs(q.f - w.f) * 4 + abs(centro(q) - w.x) + (q.co || 0) * .3))[0]; if (B) { B.co = (B.co || 0) + 1; return this.verso(w, B.f, centro(B), B); } this.dato.bagNo++; w.vuole = false; } if (resta) { w.st = 'dentro'; return; } return this.verso(w, 0, -.2 - w.y * .85, 'cortile'); }
    if (h === 6) return this.verso(w, 0, -2.4, 'via'); const r = a[h]; if (!r) { this.verso(w, w.f, cl(w.x, .5, 6.5), 'attesa'); return; } this.verso(w, r.f, centro(r) + (w.i % 5 - 2) * .1 * largo(r), r); w.arr = null;
  }
  esce(w) { if (w.nel) { w.nel.dentro--; w.nel = null; } if (w.code) { const i = w.code.Q.indexOf(w); if (i >= 0) w.code.Q.splice(i, 1); w.code = null; } }
  arriva(w) {
    const d = w.dopo; if (d === 'cortile') { w.st = 'fuori'; return; } if (d === 'via') { w.st = 'andato'; return; } if (d === 'attesa') { w.st = 'fermo'; return; }
    if (d.t === 'bagno') { w.st = 'coda'; w.bg = d; (d.Q ??= []).push(w); return; } w.st = 'dentro'; w.arr = this.t; const h = w.h, tr = max(0, this.t - inizio(h) - CAMBIO); this.dato.tardi[w.ci][h] += tr / N; w.pers = min(1, tr / (P - CAMBIO)); }
  // da chiamare a ogni passo; ferma tutto finché this.parla
  passo(dt) {
    if (this.finita || this.parla) return; this.t += dt; const t = this.t, s = this.s, o = ORA(t), D = this.dato;
    if (o !== this.ora) { if (typeof this.ora === 'number' && this.ora >= 0 && this.ora < 6) this.chiudi(this.ora); this.ora = o; this.suona = 1; if (o === 'i') for (const w of this.W) w.vuole0 = w.vuole; if (o === 3) for (const w of this.W) if (w.vuole) { D.bagNo++; w.vuole = false; const Q = w.bg?.Q, i = Q ? Q.indexOf(w) : -1; if (i >= 0) Q.splice(i, 1); } if (o !== -1) { if (o !== 0) { for (const r of s.R) if (r.t === 'bagno') { r.co = 0; r.Q = []; r.us = []; } this.lento = o; const lun = o !== 6 && o !== 'i' && o !== 3 ? new Set(this.W.filter(w => this.A[w.ci][o - 1]?.p?.t === 'lungo').map(w => w.ci)) : new Set(); this.W.forEach(w => { if (w.st === 'scala') { w.poi = o; return; } if (lun.has(w.ci) && w.st === 'dentro') w.via = [t + 2.5, o]; else this.instrada(w, o); }); } } }
    const den = Array.from({ length: PIANI }, () => [new Float32Array(16), new Float32Array(16)]), bi = x => cl(floor((x + .5) * 2), 0, 15);
    for (const w of this.W) if (w.st === 'via' || w.st === 'coda') den[w.f][(w.mx0 ?? w.x) >= w.x ? 1 : 0][bi(w.x)]++;
    for (const k of this.casi) if (k.on && k.t === 'lite') { den[k.f][0][bi(k.x)] += 9; den[k.f][1][bi(k.x)] += 9; }
    const vig = (f, x) => this.pre.f === f && !this.pre.sale && abs(this.pre.x - x) < 1.1;
    for (const w of this.W) {
      if (w.via && t >= w.via[0]) { const h = w.via[1]; w.via = null; this.instrada(w, h); }
      if (w.st === 'scala') { const c = s.st[w.sc]; w.p += dt / (w.ruote ? 2.6 : 1.5); if (w.p >= 1) { w.f = w.vf; w.fl.n--; w.st = 'via'; w.x = c.c + .5 + (w.y - .5) * .5; w.p = 0; if (w.poi !== undefined) { const h = w.poi; w.poi = undefined; this.instrada(w, h); } } w.vel = 0; continue; }
      if (w.st !== 'via') { w.vel = 0; continue; } let m = w.mx; if (w.f !== w.mf) { if (w.sc === null) { w.sc = this.scegli(w, w.mf); } if (w.sc < 0) { w.vel = 0; w.bloc = 1; continue; } m = s.st[w.sc].c + .5 + (w.y - .5) * .5; } w.mx0 = m; const d = m - w.x;
      if (abs(d) < .06) { w.vel = 0; if (w.f === w.mf) { this.arriva(w); continue; } if (!w.code) { const f = w.f < w.mf ? w.f : w.f - 1; w.code = this.q[w.sc][f]; w.vf = w.f + sign(w.mf - w.f); w.code.Q.push(w); } continue; }
      const g = d > 0 ? 1 : 0, b = bi(w.x + sign(d) * .3), n = den[w.f][g][b] + 1.5 * den[w.f][1 - g][b], cp = vig(w.f, w.x) ? 24 : 14, v = w.v * max(.3, 1 / (1 + (n / cp) ** 2)), pas = min(abs(d), v * dt); w.x += sign(d) * pas; w.vel = pas / dt; w.dir = sign(d); if (n > 9) D.caldo[w.f + ',' + b] = (D.caldo[w.f + ',' + b] || 0) + dt;
    }
    // scale: passa chi è arrivato prima, finché c'è posto
    s.st.forEach((c, i) => this.q[i].forEach((q, f) => { const cap = (c.larga ? 12 : 6) + (vig(f, c.c + .5) || vig(f + 1, c.c + .5) ? 4 : 0); while (q.Q.length && q.n < cap) { const w = q.Q.shift(); w.code = null; w.fl = q; q.n++; w.st = 'scala'; w.p = 0; w.da0 = w.f; } if (q.Q.length > D.coda) { D.coda = q.Q.length; D.codaA = [f, c.c]; } }));
    for (const r of s.R) if (r.t === 'bagno') { r.us = (r.us || []).filter(([w, x]) => { if (t < x) return true; w.vuole = false; D.bagSi++; if (this.ora === 'i') this.verso(w, 0, -.2 - w.y * .85, 'cortile'); return false; }); while (!r.ko && r.Q?.length && r.us.length < 5) { const w = r.Q.shift(); w.st = 'bagno'; r.us.push([w, t + 1.7]); } }
    this.preside(dt); if (this.isp) this.ispeziona(dt); this.fatti();
    if (o === 6 && (t > FINE + 16 || this.W.every(w => w.st === 'andato'))) { this.finita = 1; for (const r of s.R) { delete r.Q; delete r.us; delete r.co; delete r.ko; } }
  }
  // fine di un'ora: quanto ha imparato ogni classe
  chiudi(h) { const s = this.s, D = this.dato, usa = r => r && this.A.some(a => a[h] === r); s.cl.forEach((c, ci) => { const r = this.A[ci][h]; if (!r) { D.senza++; return; } let pr = 0; for (const w of this.W) if (w.ci === ci) pr += w.h === h && w.st === 'dentro' ? 1 - (w.pers || 0) : 0; if (this.W.some(w => w.ci === ci && w.h === h && w.st !== 'dentro')) D.tardi[ci][h] += this.W.filter(w => w.ci === ci && w.h === h && w.st !== 'dentro').length * (P - CAMBIO) / N; let q = [0, .72, .86, 1][r.p.q]; if (this.solo?.[r.id] === h) q = this.sosti === h ? .8 : .15; if (r.p.t === 'severo') q += .04; if (r.p.t === 'puntuale') q += .03; const ore = this.A.reduce((n, a) => n + a.filter(x => x === r).length, 0); if (ore > 5 && !s.R.some(x => x.t === 'profes')) q -= .1; const ru = vicini(s, r).filter(usa).length; if (ru) { D.rumore++; q -= .16 * ru; } if (r.guasto) q -= .3; D.impara[ci][h] = cl(q, 0, 1) * pr / N; }); }
  // ---- chi dirige
  vai(f, x) { const p = this.pre; if (f >= this.s.piani) return; p.mf = f; p.mx = cl(x, -.3, COL + .1); p.sc = null; }
  preside(dt) { const p = this.pre; if (p.sale) { p.p += dt / .85; if (p.p >= 1) { p.f = p.vf; p.sale = 0; } p.vel = 0; return; } if (p.mf === undefined) { p.vel = 0; return; } let m = p.mx; if (p.f !== p.mf) { if (p.sc === null) p.sc = this.s.st.map((c, i) => [abs(p.x - c.c - .5) + abs(p.mx - c.c - .5), i]).sort((a, b) => a[0] - b[0])[0][1]; m = this.s.st[p.sc].c + .5; } const d = m - p.x; if (abs(d) < .05) { p.vel = 0; if (p.f !== p.mf) { p.sale = 1; p.p = 0; p.vf = p.f + sign(p.mf - p.f); } else { p.mf = undefined; } return; } const pas = min(abs(d), 2.1 * dt); p.x += sign(d) * pas; p.vel = pas / dt; p.dir = sign(d); }
  // fatti della giornata: { t: tipo, da: quando, f, x, dura, … }
  fatti() {
    const t = this.t, s = this.s, p = this.pre; for (const k of this.casi) {
      if (!k.on && !k.fatto && t >= k.da) { k.on = 1; k.fino = t + k.dura; if (k.t === 'guasto') { const r = s.R.find(x => x.id === k.r); if (r) { k.f = r.f; k.x = centro(r); if (r.t === 'bagno') { r.ko = 1; for (const w of [...(r.Q || [])]) { w.st = 'fuori'; w.bg = null; } r.Q = []; } else r.guasto = 1; } } if (k.t === 'solo') { const r = s.R.find(x => x.id === k.r), h = this.ora; if (r && typeof h === 'number' && h < 6 && this.A.some(a => a[h] === r)) { (this.solo ??= {})[r.id] = h; k.f = r.f; k.x = centro(r); k.h = h; k.fino = inizio(h) + P - .3; } else { k.on = 0; k.fatto = 2; continue; } } if (k.t === 'bighe') { k.W = this.W.filter(w => w.ci === k.ci && !w.ruote).slice(1, 4); } this.nuovo = k; }
      if (!k.on) continue; if (k.t === 'bighe') for (const w of k.W) if (w.st === 'via' && w.h !== 6) { w.mf = k.f; w.mx = k.x + (w.i - 2) * .16; w.dopo = 'attesa'; }
      if (p.f === k.f && !p.sale && abs(p.x - k.x) < .55) { if (k.t === 'solo') { this.sosti = k.h; k.preso = 1; if (this.ora !== k.h || t > k.fino) { k.on = 0; k.fatto = 1; this.dato.risolti++; } continue; } k.on = 0; k.fatto = 1; this.dato.risolti++; this.sistema(k); this.risolto = k; if (k.t === 'storia') { this.parla = k; p.mf = undefined; } }
      else if (k.t === 'solo') { if (this.sosti === k.h) this.sosti = -1; if (t > k.fino) { k.on = 0; k.fatto = k.preso ? 1 : 2; if (k.preso) this.dato.risolti++; else this.dato.persi++; } } else if (t > k.fino) { k.on = 0; k.fatto = 2; this.dato.persi++; this.sistema(k); this.perso = k; }
    }
  }
  sistema(k) { if (k.t === 'guasto') { const r = this.s.R.find(x => x.id === k.r); if (r) { delete r.ko; delete r.guasto; } } if (k.t === 'bighe') for (const w of k.W) if (typeof this.ora === 'number' && this.ora < 6 && w.st !== 'scala') { this.esce(w); this.instrada(w, this.ora); } }
  // chi viene a controllare gira piano dopo piano
  ispeziona(dt) { const p = this.isp; if (!p.tappe.length) for (let f = 0; f < this.s.piani; f++) p.tappe.push([f, 6.2], [f, .8]); const T = p.tappe[p.i]; if (!T || this.t < 4) return; if (p.sosta > 0) { p.sosta -= dt; p.vel = 0; return; } if (p.sale) { p.p += dt / 2.2; if (p.p >= 1) { p.f = p.vf; p.sale = 0; } return; } const m = p.f === T[0] ? T[1] : (p.sc ??= this.s.st.map(c => c.c + .5).sort((a, b) => abs(a - p.x) - abs(b - p.x))[0]), d = m - p.x; if (abs(d) < .05) { if (p.f !== T[0]) { p.sale = 1; p.p = 0; p.vf = p.f + sign(T[0] - p.f); p.sc = null; } else { p.i++; p.sosta = 3; } p.vel = 0; return; } const pas = min(abs(d), .55 * dt); p.x += sign(d) * pas; p.vel = pas / dt; p.dir = sign(d); }
  misure() { const D = this.dato, n = this.s.cl.length * 6 || 1, so = a => a.flat().reduce((x, y) => x + y, 0); return { tardi: so(D.tardi) / n, prep: so(D.impara) / n * 100, coda: D.coda, bagni: D.bagSi / (D.bagSi + D.bagNo || 1), rumore: D.rumore, senza: D.senza, risolti: D.risolti, persi: D.persi, perClasse: D.impara.map(a => so(a) / 6 * 100) }; }
}
export function giudizio(s, m) { return { puntuale: m.tardi <= 1.1, scale: m.coda <= 16, bagni: m.bagni >= .85, rumore: m.rumore === 0, conti: s.soldi >= 40, preparati: m.prep >= 74 }; }
// che cosa può capitare in una giornata
export function capita(s, r, { storie = [], n = 3 } = {}) {
  const K = [], T = r.shuffle(['guasto', 'lite', 'bighe', 'solo', 'bighe', 'lite']) || []; let L = ['guasto', 'lite', 'bighe', 'solo', 'lite']; L = L.map(x => [r(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, n);
  const Q = [ENTRA + 6, ENTRA + P + 3, inizio(2) + 2, inizio(3) + 2, inizio(4) + 2, inizio(5) + 1].map(x => [r(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  L.forEach((t, i) => { const da = Q[i], k = { t, da, dura: 16, f: r.int(0, s.piani - 1), x: r.pick([.6, 1.6, 5.4, 6.4]) }; if (t === 'guasto') { const q = r.pick(s.R.filter(x => x.p || x.t === 'bagno')); k.r = q.id; } if (t === 'solo') { k.r = r.pick(s.R.filter(x => x.p)).id; k.da = floor(k.da) + .5; } if (t === 'bighe') { k.ci = r.int(0, s.cl.length - 1); k.dura = 22; } K.push(k); });
  storie.forEach((id, i) => K.push({ t: 'storia', id, da: Q[n + i] ?? inizio(1), dura: 34, f: r.int(0, s.piani - 1), x: r.pick([.7, 2.2, 4.8, 6.3]) })); return K;
}
// ---- fine dell'anno
export function chiudiAnno(s, m, esito) { // m = media delle due giornate; esito = quante voci passate su tre
  const pun = cl(1 - m.tardi / 5, 0, 1) * 100, extra = (s.R.some(r => r.t === 'biblio') ? 4 : 0) + (s.R.some(r => r.t === 'musica') && s.R.some(r => r.t === 'arte') ? 3 : 0), v = cl((m.prep - 30) * 1.5, 0, 100) * .42 + pun * .24 + s.clima * .16 + esito / 3 * 100 * .18 + extra; const era = s.rep; s.rep = round(cl(s.rep * .35 + v * .65, 0, 100)); s.storico.push({ anno: s.anno, prep: round(m.prep), pun: round(pun), clima: round(s.clima), esito, rep: s.rep, cl: s.cl.length }); return { era, v }; }
export const domande = s => s.rep < 30 ? 1 : s.rep < 50 ? 2 : s.rep < 68 ? 3 : 4;
export function annoDopo(s, nuove) { s.anno++; s.giorno = 0; s.cl = s.cl.filter(c => c.g < 5); for (const c of s.cl) c.g++; s.soldi += entrate({ cl: { length: s.cl.length + nuove } }) - spese(s); const L = []; for (let i = 0; i < nuove; i++) L.push(nuovaClasse(s, 1)); auto(s); return L; }
