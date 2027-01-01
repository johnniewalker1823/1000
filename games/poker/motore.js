// Il poker senza il disegno: carte, puntate, piatti. Lo usano il gioco e le prove (prova.mjs).
import { sorteggia, ricordo, inizio, racconta, torna, bluffa, decidi } from './teste.js';
export const sm = c => Math.floor(c / 13), rk = c => c % 13 ? c % 13 + 1 : 14, vv = c => c % 13 + 1;
const B5 = 759375;
export const V_ = {
  holdem: { nome: 'Texas Hold’em', mano: [0, 0], strade: [[], ['c', 'c', 'c'], ['c'], ['c']], bui: 1 },
  omaha: { nome: 'Omaha', mano: [0, 0, 0, 0], strade: [[], ['c', 'c', 'c'], ['c'], ['c']], bui: 1 },
  italiano: { nome: 'All’italiana', mano: [0, 0, 0, 0, 0], strade: [[], ['cambio']], corto: 1 },
  teresina: { nome: 'Teresina', mano: [0, 1], strade: [[], [1], [1], [1]], corto: 1, viste: 1 },
  stud: { nome: 'Sette carte', mano: [0, 0, 1], strade: [[], [1], [1], [1], [0]], viste: 1 },
};
const V = V_;
const LIVELLI = [[10, 20], [15, 30], [25, 50], [50, 100], [75, 150], [100, 200], [150, 300], [250, 500], [400, 800], [700, 1400], [1200, 2400]];
const NP = { 14: 'assi', 13: 're', 12: 'donne', 11: 'fanti' }, pl = r => NP[r] || r, NS = { 14: 'asso', 13: 're', 12: 'donna', 11: 'fante' }, sg = r => NS[r] || r;
// cinque carte -> numero, più alto vince. min = carta più bassa del mazzo; mazzo corto: il colore batte il full
export function e5(h, min = 2) {
  const r = h.map(rk).sort((a, b) => b - a), n = new Map(); r.forEach(x => n.set(x, (n.get(x) || 0) + 1)); const g = [...n].sort((a, b) => b[1] - a[1] || b[0] - a[0]), col = h.every(c => sm(c) === sm(h[0])); let sc = 0; if (g.length === 5) { if (r[0] - r[4] === 4) sc = r[0]; else if (r[0] === 14 && r[4] === min && r[1] === min + 3) sc = min + 3; }
  const corto = min > 2; let k = col && sc ? 8 : g[0][1] === 4 ? 7 : g[0][1] === 3 && g[1][1] === 2 ? (corto ? 5 : 6) : col ? (corto ? 6 : 5) : sc ? 4 : g[0][1] === 3 ? 3 : g[0][1] === 2 && g[1][1] === 2 ? 2 : g[0][1] === 2 ? 1 : 0; let v = k; const l = sc ? [sc, 0, 0, 0, 0] : g.map(x => x[0]); for (let i = 0; i < 5; i++) v = v * 15 + (l[i] || 0); return v;
}
// lo stesso per cinque, sei o sette carte insieme, senza provare tutte le combinazioni
const CT = new Uint8Array(15), SQ = new Uint8Array(4), su5 = (M, m) => { for (let h = 14; h >= m + 4; h--) if ((M >> h - 4 & 31) === 31) return h; return M >> 14 & 1 && (M >> m & 15) === 15 ? m + 3 : 0; }, V5 = (k, a, b = 0, c = 0, d = 0, e = 0) => ((((k * 15 + a) * 15 + b) * 15 + c) * 15 + d) * 15 + e;
export function vale(h, m = 2) {
  CT.fill(0); SQ.fill(0); let M = 0, f = -1; for (const c of h) { const r = rk(c); CT[r]++; M |= 1 << r; if (++SQ[sm(c)] === 5) f = sm(c); } let F = 0; if (f >= 0) { for (const c of h) if (sm(c) === f) F |= 1 << rk(c); const q = su5(F, m); if (q) return V5(8, q); }
  let p4 = 0, t = 0, a = 0, b = 0; for (let r = 14; r > 1; r--) { const n = CT[r]; if (n === 4) p4 ||= r; else if (n === 3) { if (!t) t = r; else if (!a) a = r; } else if (n === 2) { if (!a) a = r; else if (!b) b = r; } } const k = (X, n, ...no) => { const o = []; for (let r = 14; r > 1 && o.length < n; r--) if (X >> r & 1 && !no.includes(r)) o.push(r); return o; };
  if (p4) return V5(7, p4, ...k(M, 1, p4)); const corto = m > 2, full = t && a ? V5(corto ? 5 : 6, t, t && b > a ? b : a) : 0, col = F ? V5(corto ? 6 : 5, ...k(F, 5)) : 0; if (full || col) return max(full, col); const s = su5(M, m); if (s) return V5(4, s); if (t) return V5(3, t, ...k(M, 2, t)); if (b) return V5(2, a, b, ...k(M, 1, a, b)); if (a) return V5(1, a, ...k(M, 3, a)); return V5(0, ...k(M, 5));
}
export const cat = v => Math.floor(v / B5);
export function nomeP(v, min = 2) { const k = cat(v), a = Math.floor(v % B5 / 50625), b = Math.floor(v % 50625 / 3375), corto = min > 2, col = `colore, ${sg(a)} alto`, full = `full di ${pl(a)}`; return [`carta alta, ${sg(a)}`, `coppia di ${pl(a)}`, `doppia coppia, ${pl(a)} e ${pl(b)}`, `tris di ${pl(a)}`, `scala, ${sg(a)} alto`, corto ? full : col, corto ? col : full, `poker di ${pl(a)}`, a === 14 ? 'scala reale massima' : `scala colore, ${sg(a)} alto`][k]; }
function comb(l, k) { const o = [], f = (i, p) => { if (p.length === k) { o.push(p); return; } for (let j = i; j <= l.length - (k - p.length); j++) f(j + 1, [...p, l[j]]); }; f(0, []); return o; }
const { max, min } = Math, I42 = comb([0, 1, 2, 3], 2);
// M(Base): le regole aggiunte a una classe che ha r (caso), api.opt, suono(), nomi(), lv
export const Motore = Base => class extends Base {
  get min() { return this.v.corto ? (this.s?.n > 4 ? 6 : 7) : 2; }
  mazzo(n) { const m = this.v.corto ? (n > 4 ? 6 : 7) : 2; return Array.from({ length: 52 }, (_, i) => i).filter(c => rk(c) >= m); }
  nuova() { const n = +this.api.opt.giocatori || 4, s = { n, nomi: this.nomi(n), fi: Array(n).fill(1000), via: Array(n).fill(false), maz: this.r.int(0, n - 1), mano: 0, vinte: 0, top: 1000, leg: false, te: sorteggia(this.r, n), mem: Array.from({ length: n }, ricordo), um: Array(n).fill(0) }; this.dai(s, 0); return s; }
  // --- mano ---
  dai(s, resto) {
    const vivi = [...Array(s.n).keys()].filter(i => !s.via[i]); if (!resto) do s.maz = (s.maz + 1) % s.n; while (s.via[s.maz]); s.mano++; const L = LIVELLI[Math.min(LIVELLI.length - 1, Math.floor((s.mano - 1) / (+this.api.opt.ritmo || 8)))]; s.bu = L; s.d = this.r.shuffle(this.mazzo(s.n)); s.scarti = []; s.com = []; s.car_ = null; s.rac = Array.from({ length: s.n }, inizio); s.um = s.um.map(x => x * .72 < .1 ? 0 : x * .72); if (!resto) vivi.forEach(i => s.mem[i].mani++);
    s.ca = s.nomi.map((_, i) => s.via[i] ? [] : this.v.mano.map(u => [s.d.pop(), u])); s.fuori = [...s.via]; s.tot = Array(s.n).fill(0); s.pu = Array(s.n).fill(0); s.st = Array(s.n).fill(''); s.piatto0 = resto || 0; s.alta = 0; s.passo = L[1]; s.ri = 0; s.str = 0; s.ap = -1; s.cambi = Array(s.n).fill(null); s.sel = []; s.ris = null; s.fase = 'gioca'; s.msg = '';
    if (this.v.bui) { const o = this.giro(s, s.maz), [p, g] = vivi.length === 2 ? [s.maz, o[0]] : [o[0], o[1]]; this.metti(s, p, L[0]); this.metti(s, g, L[1]); s.st[p] = `buio ${s.pu[p]}`; s.st[g] = `buio ${s.pu[g]}`; s.alta = L[1]; s.coda = this.giro(s, g).filter(i => s.fi[i] > 0); if (s.fi[g] > 0 && !s.coda.includes(g)) s.coda.push(g); }
    else { vivi.forEach(i => { const q = Math.min(s.fi[i], L[0]); s.fi[i] -= q; s.tot[i] += q; }); s.coda = this.ordine(s); }
    s.ril = 0; return s;
  }
  giro(s, da) { return Array.from({ length: s.n }, (_, k) => (da + 1 + k) % s.n).filter(i => !s.fuori[i]); }
  metti(s, g, q) { q = Math.min(q, s.fi[g]); s.fi[g] -= q; s.pu[g] += q; s.tot[g] += q; return q; }
  // chi parla per primo: a carte scoperte la mano più alta in vista, altrimenti dopo il mazziere
  ordine(s) { let o = this.giro(s, s.maz); if (this.v.viste) { const f = i => { const n = {}; s.ca[i].filter(c => c[1]).forEach(([c]) => n[rk(c)] = (n[rk(c)] || 0) + 1); return Object.entries(n).map(([r, k]) => k * 100 + +r).sort((a, b) => b - a).reduce((a, x, j) => a + x / Math.pow(1000, j), 0); }; const p = o.reduce((a, i) => f(i) > f(a) ? i : a); o = this.giro(s, p - 1); s.primo = p; } return o.filter(i => s.fi[i] > 0); }
  get piatto() { const s = this.s; return s.piatto0 + s.tot.reduce((a, b) => a + b, 0); }
  attivi() { const s = this.s; return [...Array(s.n).keys()].filter(i => !s.fuori[i]); }
  valore(mie, com) { const m = this.min; if (this.v === V.omaha) { let b = 0; const C3 = comb(com, 3); for (const [i, j] of I42) for (const t of C3) { const v = vale([mie[i], mie[j], t[0], t[1], t[2]], m); if (v > b) b = v; } return b; } return vale([...mie, ...com], m); }
  // forza di una mano ancora a metà: serve solo a confrontarla con altre uguali per numero di carte
  forza(mie, com) { if (this.v === V.omaha ? com.length > 2 : mie.length + com.length > 4) return 1000 + this.valore(mie, com); const due = (a, b) => { const h = max(rk(a), rk(b)), l = min(rk(a), rk(b)); return h === l ? 12 + h * 1.6 : h + l * .55 + (sm(a) === sm(b) ? 2.2 : 0) + max(0, 4 - h + l) * .7; }; if (mie.length === 2) return due(...mie); if (this.v === V.omaha) { const L = I42.map(([i, j]) => due(mie[i], mie[j])).sort((a, b) => b - a); return L[0] + L[1] * .5 + L[2] * .25; } const n = {}; mie.forEach(c => n[rk(c)] = (n[rk(c)] || 0) + 1); const g = Object.entries(n).map(([r, k]) => [k, +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]), alta = max(...mie.map(rk)), bassa = min(...mie.map(rk)); return g[0][0] === 4 ? 200 : g[0][0] === 3 ? 100 + g[0][1] : g[0][0] === 2 ? (g[1]?.[0] === 2 ? 60 : 30) + g[0][1] * 1.6 + alta * .2 : mie.reduce((a, c) => a + rk(c), 0) / mie.length + alta * .6 + (mie.every(c => sm(c) === sm(mie[0])) ? 8 : 0) + (alta - bassa < 5 ? 5 : 0); }
  // a che punto sta una forza fra tante mani a caso, con le stesse carte comuni
  scalaDi(g) { const s = this.s, k = s.ca[g].length, mie = s.ca[g].map(x => x[0]), base = this.mazzo(s.n).filter(c => !mie.includes(c) && !s.com.includes(c)), L = []; for (let t = 0; t < 140; t++) { const h = new Set(); while (h.size < k) h.add(base[this.r.int(0, base.length - 1)]); L.push(this.forza([...h], s.com)); } L.sort((a, b) => a - b); return v => { let a = 0, b = L.length; while (a < b) { const m = a + b >> 1; L[m] < v ? a = m + 1 : b = m; } let c = a; while (c < L.length && L[c] === v) c++; return (a + c) / 2 / L.length; }; }
  parziale(g) { const s = this.s, m = s.ca[g].map(x => x[0]); if (this.v === V.omaha ? s.com.length > 2 : m.length + s.com.length > 4) return nomeP(this.valore(m, s.com), this.min); const n = {}; [...m, ...(this.v === V.omaha ? [] : s.com)].forEach(c => n[rk(c)] = (n[rk(c)] || 0) + 1); const g2 = Object.entries(n).map(([r, k]) => [k, +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]); const [k, r] = g2[0]; return k === 4 ? `poker di ${pl(r)}` : k === 3 ? `tris di ${pl(r)}` : k === 2 ? (g2[1]?.[0] === 2 ? `doppia coppia, ${pl(r)} e ${pl(g2[1][1])}` : `coppia di ${pl(r)}`) : `carta alta, ${sg(r)}`; }
  // quali carte tenere nel poker con il cambio
  tieni(h) { const v = e5(h, this.min), k = cat(v), n = {}; h.forEach(c => n[rk(c)] = (n[rk(c)] || 0) + 1); if (k > 3 && k !== 7) return h; const g = h.filter(c => n[rk(c)] > 1); if (g.length > 2) return g; for (let q = 0; q < 4; q++) { const f = h.filter(c => sm(c) === q); if (f.length === 4) return f; } if (g.length) return g; const o = [...h].sort((a, b) => rk(b) - rk(a)); for (const l of [o.slice(0, 4), o.slice(1)]) if (rk(l[0]) - rk(l[3]) === 3 && rk(l[0]) < 14) return l; return o.slice(0, 1); }
  // probabilità di vincere, giocando a caso le carte che non si vedono; leg = [lettura, memoria]: le mani che tornano con le puntate fatte pesano di più
  stima(g, giri, leg, sc) {
    const s = this.s, av = this.attivi().filter(i => i !== g), mie = s.ca[g].map(x => x[0]), vis = new Set([...mie, ...s.com, ...(g === 0 || !this.v.corto ? [] : [])]); s.ca.forEach(l => l.forEach(([c, u]) => u && vis.add(c))); const base = this.mazzo(s.n).filter(c => !vis.has(c)), it = this.v === V.italiano, prima = it && s.str === 0, tot = this.v.mano.length + (this.v.viste ? this.v.strade.slice(1).length : 0), nc = this.v.bui ? 5 : 0, bl = leg && s.mem.map(m => bluffa(m, leg[1])), qui = leg && s.ca[g].length; let w = 0, W = 0;
    for (let t = 0; t < giri; t++) { let d = this.r.shuffle([...base]), com = [...s.com], x = [...mie]; const pr = () => d.pop() ?? base[this.r.int(0, base.length - 1)]; while (com.length < nc) com.push(pr()); while (x.length < tot) x.push(pr()); if (prima) { x = [...this.tieni(x)]; while (x.length < 5) x.push(pr()); } const a = this.valore(x, com); let pari = 1, perso = false, pe = 1;
      for (const i of av) { let h, b; for (let z = 0; z < 5; z++) { const q = d.length; h = s.ca[i].filter(c => c[1]).map(c => c[0]); while (h.length < tot) h.push(pr()); if (it && s.cambi[i] !== 0) { h = [...this.tieni(h)]; while (h.length < 5) h.push(pr()); } if (leg && !z) pe *= 1 - leg[0] + leg[0] * torna(s.rac[i], sc(this.forza(h.slice(0, qui), s.com)), bl[i]); b = this.valore(h, com); if (!(it && s.cambi[i] === 0 && cat(b) < 4)) break; if (d.length < 12) d = this.r.shuffle([...base]); } if (b > a) { perso = true; if (!leg) break; } if (b === a) pari++; } W += pe; if (!perso) w += pe / pari; }
    return w / (W || 1);
  }
  puoAprire(g) { const s = this.s; if (this.v !== V.italiano || s.str || s.ap >= 0) return true; const v = e5(s.ca[g].map(x => x[0]), this.min); return cat(v) > 1 || (cat(v) === 1 && Math.floor(v % B5 / 50625) > 10); }
  // decisione: ['passa'] ['vedi'] ['rilancia', totale]
  decide(g, o = {}) {
    const s = this.s, lv = g ? this.lv : 1, sc = this.scalaDi(g), av = this.attivi().filter(i => i !== g), da = min(s.fi[g], s.alta - s.pu[g]), giri = [80, 130, 200][lv] / (this.v === V.omaha ? 2.5 : 1); let e;
    return decidi({ lv, stile: s.te[g][0], um: s.um[g], n: av.length, da, P: this.piatto, fi: s.fi[g], pu: s.pu[g], alta: s.alta, passo: s.passo, picc: s.bu[0], bui: s.bu[1], ri: s.str || this.v.bui ? s.ri : max(0, s.ri - 1), str: s.str, ult: s.str === this.v.strade.length - 1, puo: s.pu[g] + s.fi[g] > s.alta && this.puoAprire(g) && av.some(i => s.fi[i] > 0), p: sc(this.forza(s.ca[g].map(x => x[0]), s.com)), zitti: !s.ri && !da && av.every(i => s.st[i] === 'parola'), eq: (...l) => e ??= this.stima(g, giri, l, sc), av: av.map(i => [s.mem[i], s.rac[i], s.fi[i]]), io: [s.mem[g], s.rac[g]] }, this.r, o);
  }
  // ciò che ognuno fa resta nel racconto della mano e nella memoria del tavolo
  nota(g, a, t) { const s = this.s, m = s.mem[g], da = s.alta - s.pu[g], P = this.piatto; if (s.str === 0 && da + (a === 'rilancia' ? 1 : 0) > 0 && a !== 'passa' && !s.rac[g].e) { s.rac[g].e = 1; m.entra++; } m.az++; if (a === 'rilancia') m.att++; if (da > 0 && (s.str || s.ri)) { m.fronte++; if (a === 'passa') m.cede++; } if (a !== 'passa') racconta(s.rac[g], a, a === 'rilancia' ? (t - s.alta) / (P + da || 1) : da / (P + da || 1), s.str === this.v.strade.length - 1); }
  // a carte scoperte si vede chi aveva puntato con poco
  impara(val, vin) { const s = this.s, att = this.attivi(); if (val) for (const i of att) { const m = s.mem[i]; if (!s.rac[i].b) continue; const q = this.scalaDi(i)(this.forza(s.ca[i].map(x => x[0]), s.com)), bf = q < .5 || q < .68 && s.rac[i].b > 1; m.sm++; if (bf) m.bf++; m.visti.unshift([nomeP(val[i], this.min), s.rac[i].b, bf ? 1 : 0]); m.visti.length = min(3, m.visti.length); } s.nomi.forEach((_, i) => { const perso = s.tot[i] - vin[i]; if (i && s.te[i][1] && s.fi[i] > 0 && perso > .28 * (s.fi[i] + perso)) s.um[i] = 1; }); }
  // chi riapre una partita salvata prima che ognuno avesse il suo stile
  ripara() { const s = this.s; if (!s || s.te) return; s.te = sorteggia(this.r, s.n); s.mem = Array.from({ length: s.n }, ricordo); s.um = Array(s.n).fill(0); s.rac = Array.from({ length: s.n }, inizio); }
  agisci(g, [a, t]) {
    const s = this.s; this.nota(g, a, t); s.coda.shift(); s.ril = 0; if (a === 'passa') { s.fuori[g] = true; s.st[g] = 'passa'; this.suono('carta'); }
    else if (a === 'vedi') { const q = this.metti(s, g, s.alta - s.pu[g]); s.st[g] = !q ? 'parola' : !s.fi[g] ? 'tutto dentro' : `vede ${q}`; this.suono(q ? 'oro' : 'carta'); }
    else { const pr = s.alta; this.metti(s, g, t - s.pu[g]); if (s.pu[g] > pr) { s.passo = Math.max(s.passo, s.pu[g] - pr); s.alta = s.pu[g]; s.ri++; if (s.ap < 0) s.ap = g; s.coda = this.giro(s, g).filter(i => i !== g && s.fi[i] > 0); } s.st[g] = !s.fi[g] ? `tutto, ${s.pu[g]}` : pr ? `rilancia a ${s.pu[g]}` : `punta ${s.pu[g]}`; this.suono('oro'); }
    if (this.attivi().length === 1) this.incassa();
  }
  strada() {
    const s = this.s; if (this.v === V.italiano && s.str === 0 && s.ap < 0 && this.attivi().filter(i => s.fi[i] > 0).length > 1) { const r = this.piatto; const m = 'Nessuno ha aperto: il piatto resta e si ridanno le carte'; s.mano--; this.dai(s, r); s.msg = m; return; }
    s.str++; if (s.str >= this.v.strade.length) return this.incassa(); s.pu.fill(0); s.alta = 0; s.passo = s.bu[1]; s.ri = 0; s.st = s.st.map((x, i) => s.fuori[i] ? (s.via[i] ? '' : 'passa') : s.fi[i] ? '' : 'tutto dentro'); s.msg = '';
    for (const k of this.v.strade[s.str]) { if (k === 'c') s.com.push(s.d.pop()); else if (k === 'cambio') { s.fase = 'cambio'; s.coda = this.giro(s, s.maz); s.sel = []; return; } else this.giro(s, s.maz).forEach(i => s.ca[i].push([s.d.pop(), k])); } this.suono('carta'); this.parla();
  }
  parla() { const s = this.s; s.coda = this.ordine(s); if (s.coda.length < 2) s.coda = []; }
  cambia(g, via) { const s = this.s; via.forEach(c => { const i = s.ca[g].findIndex(x => x[0] === c); if (!s.d.length) { s.d = this.r.shuffle(s.scarti); s.scarti = []; } s.ca[g][i] = [s.d.pop(), 0]; }); s.scarti.push(...via); s.cambi[g] = via.length; s.st[g] = via.length ? `cambia ${via.length}` : 'servito'; s.coda.shift(); s.sel = []; this.suono('carta'); if (!s.coda.length) { s.fase = 'gioca'; this.parla(); } }
  incassa() {
    const s = this.s, att = this.attivi(), solo = att.length === 1, val = {}; if (!solo) att.forEach(i => val[i] = this.valore(s.ca[i].map(x => x[0]), s.com)); const vin = Array(s.n).fill(0), liv = [...new Set(att.map(i => s.tot[i]))].sort((a, b) => a - b); let pr = 0, dato = 0; const P = this.piatto;
    liv.forEach((L, z) => { let q = s.tot.reduce((a, t) => a + Math.min(t, L) - Math.min(t, pr), 0) + (z ? 0 : s.piatto0); if (z === liv.length - 1) q = P - dato; dato += q; const c = att.filter(i => s.tot[i] >= L), b = solo ? c : c.filter(i => val[i] === Math.max(...c.map(j => val[j]))); b.forEach((i, k) => vin[i] += Math.floor(q / b.length) + (k < q % b.length ? 1 : 0)); pr = L; }); vin.forEach((x, i) => s.fi[i] += x); this.impara(solo ? null : val, vin);
    s.ris = { solo, vin, nomi: Object.fromEntries(Object.entries(val).map(([i, v]) => [i, nomeP(v, this.min)])), P }; const netto = vin[0] - s.tot[0]; if (vin[0] && netto > 0) { s.vinte++; this.suono('vinci'); } else if (s.tot[0] && netto < 0) this.suono('no'); s.top = Math.max(s.top, s.fi[0]); s.coda = []; s.fase = 'mano'; this.score = s.fi[0]; s.viaPrima = s.via.filter(v => !v).length; s.via = s.fi.map(f => f <= 0);
  }
  avanza() { const s = this.s; if (!s.coda.length) return this.strada(); const g = s.coda[0]; if (s.fase === 'cambio') { const h = s.ca[g].map(x => x[0]), t = g && this.lv === 0 && this.r() < .15 ? h.slice(0, 3) : this.tieni(h); return this.cambia(g, h.filter(c => !t.includes(c))); } this.agisci(g, this.decide(g)); }
  perc() { const s = this.s, k = `${s.mano}.${s.str}.${this.attivi().length}`; if (s.car_?.[0] !== k) s.car_ = [k, Math.round(this.stima(0, 250) * 100)]; return s.car_[1]; }
};
