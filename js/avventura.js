// Motore delle avventure «punta e tocca». Due parti:
// Storia: la logica, senza disegno (si prova con node). Avventura: la pagina, il palco disegnato, la musica.
// Un gioco è { testi:[…], alias, nomi:{LUOGHI,PERSONE,COLORI,OGGETTI,COSE,ATTI,APPUNTI,UI}, inizio, scene, menu, usa, parla, guarda, con, atti, aiuti }.
// Testi (vedi games/ladri/testi/atto1.js): ## nome · > frase scelta · >* scelta non detta · chi(espr): battuta · [regia] · -- variante della volta dopo
import { Base } from './base.js';
import { store } from './store.js';
import { passi, volta } from './passo.js';
import { continuo, rumore } from './rumori.js';

export function leggi(testi, alias = {}) {
  const B = new Map(); let b, p;
  for (const t of testi) for (const r of t.split('\n')) {
    const s = r.trim(); if (!s) continue;
    if (s.startsWith('## ')) { const id = s.slice(3).trim(); if (B.has(id)) throw new Error('brano doppio: ' + id); b = { id, parti: [p = { l: [] }] }; B.set(id, b); continue; }
    if (s === '--') { b.parti.push(p = { l: [] }); continue; }
    if (s[0] === '>') { p.muta = s[1] === '*'; p.voce = s.slice(p.muta ? 2 : 1).trim(); if (!p.muta) p.l.push(['l', 'milo', p.voce]); continue; }
    if (s[0] === '[') { for (const m of s.matchAll(/\[([^\]]+)\]/g)) p.l.push(...gesto(m[1])); continue; }
    const m = /^([a-z0-9_]+)(?:\(([a-z]+)\))?:\s*(.*)$/.exec(s); if (m) { if (m[3]) p.l.push(['l', alias[m[1]] || m[1], m[3], m[2]].filter(x => x !== undefined)); } else p.l.push(['l', 'milo', s]);
  }
  return B;
}
export function gesto(f) { return f.trim().split(/\s+/).map(x => { const [a, v] = x.split(':'); return v !== undefined ? [a, /^\d+$/.test(v) ? +v : v] : x === 'pausa' ? ['pausa'] : [x[0], x.slice(1)]; }); }
// reazioni: ## persona, poi «oggetto|oggetto(espr): risposta / replica di Milo»
export function leggiReazioni(t) {
  const R = {}; let c; for (const r of t.split('\n')) { const s = r.trim(); if (!s) continue; if (s.startsWith('## ')) { c = R[s.slice(3)] = {}; continue; } const m = /^([a-z0-9_|]+)(?:\(([a-z]+)\))?:\s*(.*)$/.exec(s); if (!m) throw new Error('reazione: ' + s); for (const o of m[1].split('|')) c[o] = m[3].split(' / ').map((x, i) => [i % 2 ? 'milo' : null, x.trim(), i ? undefined : m[2]]); } return R;
}
const base = id => id.replace(/_(\d|g)$/, '');
export class Storia {
  constructor(G, s) {
    this.G = G; G.B ??= leggi(G.testi, G.alias); this.s = s || { scena: G.inizio.scena, da: '', atto: 1, f: {}, inv: [...G.inizio.inv], v: {}, visti: {}, menu: null, coda: [], n: 0, h: {} };
    if (!s) { this.s.visti[this.s.scena] = 1; this.metti(G.inizio.b); }
  }
  h(k) { return !!this.s.f[k]; } ha(o) { return this.s.inv.includes(o); } volte(b) { return this.s.v[b] || 0; }
  val(x) { return typeof x === 'function' ? x(this) : x; }
  // ---- chi e che cosa c'è
  get luogo() { return this.G.scene[this.s.scena]; }
  chi() { return this.val(this.luogo.chi) || []; }
  cose() { return this.val(this.luogo.cose) || Object.keys(this.G.nomi.COSE[this.s.scena] || {}); }
  uscite() { return this.val(this.luogo.uscite) || {}; }
  // [{ id, tipo, nome, p }]: tutto quello che si può toccare adesso
  punti() {
    const N = this.G.nomi, L = this.chi().map(id => ({ id, tipo: 'persona', p: base(id), nome: N.PERSONE[base(id)] })); if (this.G.segue?.(this)) L.push({ id: 'compagna', tipo: 'persona', p: this.G.compagna, nome: N.PERSONE[this.G.compagna] });
    for (const id of this.cose()) L.push({ id, tipo: 'cosa', nome: N.COSE[this.s.scena][id][0] });
    for (const [id, v] of Object.entries(this.uscite())) L.push({ id, tipo: 'uscita', nome: N.LUOGHI[v] || N.LUOGHI[id.slice(2)], a: v }); return L;
  }
  azioni(q) { return q.tipo === 'uscita' ? ['vai'] : q.tipo === 'persona' ? this.G.usa[q.p] ? ['guarda', 'parla', 'usa'] : ['guarda', 'parla'] : ['guarda', 'usa']; }
  verbo(q) { return this.G.nomi.COSE[this.s.scena]?.[q.id]?.[2] || this.G.nomi.MANI?.[q.p] || 'Tocca'; }
  // ---- mettere in coda
  metti(b, coda = this.s.coda) {
    if (!b) return; if (Array.isArray(b)) return b.forEach(x => this.metti(x, coda)); coda.push(['b', b]);
  }
  // esito: 'brano' | ['a','b'] | { b, fa, menu, vai }
  esito(r) { r = this.val(r); if (!r) return false; if (typeof r === 'string' || Array.isArray(r)) r = { b: r }; this.metti(this.val(r.b)); if (r.fa) this.s.coda.push(...gesto(r.fa)); if (r.vai) this.s.coda.push(['vai', r.vai]); if (r.menu !== undefined) this.s.coda.push(['menu', r.menu]); return true; }
  varia(k, pool) { const n = this.s.v['~' + pool] = (this.s.v['~' + pool] ?? this.s.n) + 1, P = this.G.B.get(pool).parti; this.s.n++; this.s.coda.push(...P[n % P.length].l.map(x => [...x])); }
  // ---- le mosse di chi gioca
  fai(verbo, id, ogg) {
    const G = this.G, sc = this.s.scena, q = id && this.punti().find(x => x.id === id), k = sc + '.' + id; if (this.s.coda.length || this.s.menu) return false;
    if (verbo === 'inv') { const f = G.guardaOgg?.[ogg]; if (!this.esito(f || 'i.' + ogg)) this.metti('i.' + ogg); return true; }
    if (verbo === 'unisci') { const [a, b] = [id, ogg]; if (a === b) this.metti('x.stesso'); else if (!this.esito(G.unisci[a + '>' + b]) && !this.esito(G.unisci[b + '>' + a])) this.varia(0, 'x.oggetti'); return true; }
    if (verbo === 'mappa') { this.s.coda.push(['vai', id]); return true; }
    if (!q) return false;
    if (verbo === 'vai') { if (!this.esito(G.passa?.[k])) this.s.coda.push(['vai', q.a]); return true; }
    if (verbo === 'guarda') { if (q.p) this.esito(G.guarda[q.p] || 'g.' + q.p); else this.esito(G.guarda[k]) || this.metti('g.' + k); return true; }
    if (verbo === 'parla') { if (!this.esito(G.parla[q.p])) throw new Error('muto: ' + q.p + ' in ' + sc); return true; }
    if (verbo === 'usa') { if (q.p) return this.esito(G.usa[q.p]); if (!this.esito(G.usa[k])) this.varia(0, 'u.' + G.nomi.COSE[sc][id][1]); return true; }
    if (verbo === 'con') {
      if (!this.ha(ogg)) return false; if (q.p) { if (this.esito(G.con[ogg + '>' + q.p])) return true; const R = G.reazioni[q.p]?.[ogg]; if (!R) { this.s.coda.push(['manca', ogg + '>' + q.p]); return true; } this.s.coda.push(...R.map(([c, t, e]) => ['l', c || (q.p === G.compagna ? 'milo' : q.p), t, ...(e ? [e] : [])])); return true; }
      if (!this.esito(G.con[ogg + '>' + k])) this.varia(0, 'c.' + (q.tipo === 'uscita' ? 'porta' : G.nomi.COSE[sc][id][1])); return true;
    }
    return false;
  }
  // un passo della coda: restituisce ciò che va mostrato, o null quando la coda è finita
  passo() {
    const s = this.s; while (s.coda.length) {
      const x = s.coda.shift(), [a, v] = x; if (a === 'l' || a === 'suono' || a === 'pausa') return x; if (a === 'manca') { (this.mancano ??= new Set()).add(v); continue; }
      if (a === 'b') { s.bb = v; const B = this.G.B.get(v); if (!B) throw new Error('manca il brano ' + v); const n = s.v[v] = (s.v[v] || 0) + 1, P = B.parti[Math.min(n, B.parti.length) - 1]; s.coda.unshift(...P.l.map(y => [...y])); }
      else if (a === '+') { if (this.G.nomi.OGGETTI[v]) { if (!this.ha(v)) s.inv.push(v); return ['preso', v]; } s.f[v] = 1; }
      else if (a === '-') { if (this.G.nomi.OGGETTI[v]) s.inv = s.inv.filter(o => o !== v); else delete s.f[v]; }
      else if (a === '!') { const nuovo = !s.f[v]; s.f[v] = 1; if (nuovo && this.G.nomi.APPUNTI[v]) return ['appunto', v]; }
      else if (a === 'vai') { this.arriva(v); return ['vai', v]; }
      else if (a === 'atto') { s.atto = v; this.G.atti?.[v]?.(this); return ['atto', v]; }
      else if (a === 'menu') { s.menu = v; }
      else if (a === 'poi') { const o = this.G.menu[v].voci.find(y => (y.n || y.b) === x[2]); const r = this.val(o.poi); if (r !== undefined) this.esito(typeof r === 'object' && r !== null ? { menu: null, ...r } : { menu: r }); else s.coda.push(['menu', v]); }
      else if (a === 'fine') { s.finito = v; return ['fine', v]; }
      else throw new Error('regia: ' + a);
    } return null;
  }
  arriva(v) { const s = this.s; s.da = s.scena; s.scena = v; s.visti[v] = 1; if (s.coda.some(x => x[0] !== 'menu' && x[0] !== 'poi')) return; /* scena di passaggio */ for (const [b, se] of this.G.scene[v].entra || []) if (!s.v[b] && (!se || se(this))) { s.coda.push(['b', b]); const m = this.G.dopo?.[b]; if (m) this.esito(m); break; } }
  // ---- dialoghi
  menu() { return this.s.menu && this.G.menu[this.s.menu]; }
  testoVoce(b) { const B = this.G.B.get(b); if (!B) throw new Error('manca il brano ' + b); const P = B.parti[Math.min(this.volte(b), B.parti.length - 1)]; return P.voce || B.parti[0].voce; }
  voci() {
    const M = this.menu(); if (!M) return []; return M.voci.filter(o => { const n = this.volte([o.b].flat()[0]); if (o.se && !o.se(this)) return false; return o.resta || n < (o.volte || 1); }).map(o => ({ b: o.n || o.b, t: this.testoVoce([o.b].flat()[0]), gia: this.volte([o.b].flat()[0]) > 0, br: [o.b].flat()[0] }));
  }
  scegli(b) {
    const s = this.s, m = s.menu, o = m && this.G.menu[m].voci.find(x => (x.n || x.b) === b); if (!o || s.coda.length) return false; s.menu = null; this.metti(o.b); if (o.fa) this.val(typeof o.fa === 'function' ? () => o.fa(this) : 0); if (typeof o.fa === 'string') s.coda.push(...gesto(o.fa)); s.coda.push(o.fine ? ['menu', null] : ['poi', m, b]); return true;
  }
  // ---- aiuti e appunti
  aiuti() { return this.G.aiuti.filter(a => a.se(this) && !a.fatto(this)); }
  appunti() { return Object.keys(this.G.nomi.APPUNTI).filter(k => this.h(k)); }
  tutto() { const R = []; let x; while ((x = this.passo())) R.push(x); return R; }
}

// ================= LA PAGINA =================
const { min, max, abs, hypot, round, floor, ceil, PI, sin } = Math, strette = (v, a, b) => max(a, min(b, v)), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// ---- camminare: griglia fitta sul suolo meno gli ostacoli, poi si tirano dritte le linee
const dentro = (P, x, y) => { let k = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) k = !k; return k; };
export class Terreno {
  constructor(S) {
    this.P = S.suolo; this.O = S.ostacoli || []; const X = this.P.map(p => p[0]), Y = this.P.map(p => p[1]); this.c = 9; this.x0 = min(...X); this.y0 = min(...Y); this.n = ceil((max(...X) - this.x0) / this.c) + 1; this.m = ceil((max(...Y) - this.y0) / this.c) + 1;
    this.L = Array.from({ length: this.n * this.m }, (_, i) => this.libero(...this.pos(i)));
    // conta solo il pezzo di terra più grande: un angolino staccato non deve attirare nessuno
    const v = new Array(this.L.length).fill(0); let k = 0, best = 0, bn = 0; this.L.forEach((ok, i) => { if (!ok || v[i]) return; const q = [i]; v[i] = ++k; let n = 0; while (q.length) { const a = q.pop(); n++; for (const b of this.vicini(a)) if (this.L[b] && !v[b]) { v[b] = k; q.push(b); } } if (n > bn) { bn = n; best = k; } }); this.L = v.map(x => x > 0 && x === best);
  }
  pos(i) { return [this.x0 + i % this.n * this.c, this.y0 + floor(i / this.n) * this.c]; }
  libero(x, y) { return dentro(this.P, x, y) && !this.O.some(([a, b, w, h]) => x > a && x < a + w && y > b && y < b + h); }
  vicini(i) { const x = i % this.n, y = floor(i / this.n), R = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && x + a >= 0 && x + a < this.n && y + b >= 0 && y + b < this.m) R.push(i + a + b * this.n); return R; }
  vicino(x, y) { let k = -1, d = 1e9; this.L.forEach((ok, i) => { if (!ok) return; const [a, b] = this.pos(i), q = hypot(a - x, (b - y) * 1.6); if (q < d) { d = q; k = i; } }); return k; }
  posto(x, y) { return this.libero(x, y) ? [x, y] : this.pos(this.vicino(x, y)); }
  dritto(a, b) { const d = hypot(b[0] - a[0], b[1] - a[1]), n = ceil(d / 4); for (let i = 1; i < n; i++) if (!this.libero(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; }
  strada(a, b) {
    b = this.posto(...b); if (this.dritto(a, b)) return [b]; const s = this.vicino(...a), e = this.vicino(...b), G = new Map([[s, 0]]), da = new Map(), ap = [s], [ex, ey] = this.pos(e), h = i => { const [x, y] = this.pos(i); return hypot(x - ex, y - ey); };
    while (ap.length) { let k = 0; for (let i = 1; i < ap.length; i++) if (G.get(ap[i]) + h(ap[i]) < G.get(ap[k]) + h(ap[k])) k = i; const q = ap.splice(k, 1)[0]; if (q === e) break; const [x, y] = this.pos(q); for (const v of this.vicini(q)) if (this.L[v]) { const [u, w] = this.pos(v), g = G.get(q) + hypot(u - x, w - y); if (g < (G.get(v) ?? 1e9)) { if (!G.has(v)) ap.push(v); else if (!ap.includes(v)) ap.push(v); G.set(v, g); da.set(v, q); } } }
    const R = [b]; let q = e; while (q !== s && q !== undefined) { R.unshift(this.pos(q)); q = da.get(q); } const F = []; let p = a, i = 0; while (i < R.length) { let k = i; for (let j = R.length - 1; j > i; j--) if (this.dritto(p, R[j])) { k = j; break; } F.push(p = R[k]); i = k + 1; } return F;
  }
}
// ---- musica: ogni luogo ha il suo brano; si passa dall'uno all'altro sfumando
const NO = { do: 0, re: 2, mi: 4, fa: 5, sol: 7, la: 9, si: 11 };
export const spartito = t => t.trim().split(/\s+/).filter(x => x !== '|').map(x => { const [n, d = 1] = x.split(':'), m = /^([a-z]+?)([#b]?)(\d)$/.exec(n); return [m ? NO[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1) : 0, +d]; });
class Musica {
  constructor(A, brani, amb) { this.A = A; this.B = brani; this.amb = amb; this.v = []; this.k = null; this.on = true; }
  vai(k) { if (k === this.k) return; this.k = k; const t = this.A.ora; for (const v of this.v) if (!v.via) { v.via = t + 1.6; v.bus.gain?.setTargetAtTime?.(0, this.A.ctx?.currentTime ?? 0, .45); } if (!k || !this.on || !this.B[k]) return; const bus = this.A.bus(0); bus.gain?.setTargetAtTime?.(this.B[k].vol ?? .5, (this.A.ctx?.currentTime ?? 0) + .3, .6); this.v.push({ b: this.B[k], bus, tr: this.B[k].voci.map(() => ({ i: 0, t: t + .5 })) }); }
  passo() {
    const t = this.A.ora; this.v = this.v.filter(v => { if (v.via && t > v.via) { v.bus.disconnect(); return false; } return true; });
    for (const v of this.v) if (!v.via) v.b.voci.forEach((p, j) => { const r = v.tr[j]; if (r.t < t - .5) r.t = t + .05; let n = 0; while (r.t < t + .35 && n++ < 24) { const [m, d] = p.note[r.i % p.note.length], s = d * 60 / v.b.bpm; for (const q of [m].flat()) if (q) this.A.play(p.inst, q + (p.su || 0), r.t, s * (p.corto || .92), p.v ?? .5, v.bus); r.t += s; r.i++; } });
  }
  spegni() { this.v.forEach(v => v.bus.disconnect()); this.v = []; this.k = null; }
}
// ---- figure dei tasti
const S = (d, k = 26) => `<svg viewBox="0 0 24 24" width="${k}" height="${k}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = { guarda: S('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/>'), parla: S('<path d="M4 4.5h16v11H11l-5 4.5v-4.5H4z"/><path d="M8 8.7h8M8 11.6h5"/>'), usa: S('<path d="M8 12.5V5.6a1.6 1.6 0 0 1 3.200 0V11m0-.6V4.300a1.600 1.600 0 0 1 3.200 0V11m0-4.900a1.500 1.500 0 0 1 3 0v8.200c0 4-2.300 6.700-5.700 6.700-3 0-4.400-1.400-5.700-3.700l-2.500-4.200c-.9-1.600 1.200-2.900 2.400-1.500L8 14.500"/>'), mappa: S('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'), note: S('<path d="M6 3h12v18H6zM6 7H4M6 12H4M6 17H4M9.500 8h5.500M9.500 12h5.500M9.500 16h3"/>'), via: S('<path d="M5 5l14 14M19 5L5 19"/>'), vai: S('<path d="M4 12h15M13 6l6 6-6 6"/>') };
const CASE = { // edifici della mappa
  casa: '<path d="M14 50V30l16-13 16 13v20z" fill="#d8b888"/><path d="M10 32l20-17 20 17" fill="none" stroke-width="4" stroke="#9a4a34"/><path d="M25 50V38h10v12z" fill="#6a4030"/>', torre: '<path d="M22 52V20h16v32z" fill="#b8a898"/><path d="M19 20l11-13 11 13z" fill="#5a4a6a"/><path d="M25 34v-6a5 5 0 0 1 10 0v6z" fill="#2a2038"/><path d="M27 33a3 3 0 0 1 6 0z" fill="#e8c05a"/>', barca: '<path d="M8 42h44l-7 10H15z" fill="#8a4a34"/><path d="M29 40V10l17 26z" fill="#f2e6cc"/><path d="M26 40V16L13 36z" fill="#e0c9a0"/>', faro: '<path d="M22 52l4-32h8l4 32z" fill="#f2e6d8"/><path d="M24 38l12 0 1 7H23zM25.500 25h9l.6 6h-10z" fill="#c0503c"/><path d="M24 20v-7h12v7z" fill="#ffd75e"/><path d="M22 13l8-7 8 7z" fill="#5a4a6a"/>', insegna: '<path d="M10 52V24l20-12 20 12v28z" fill="#c89868"/><path d="M8 26l22-14 22 14" fill="none" stroke-width="4" stroke="#6a4a5a"/><path d="M26 52V40h8v12z" fill="#4a3028"/><path d="M15 31h30" stroke-width="2"/><path d="M27 31h8v7a4 4 0 0 1-8 0z" fill="#e8b84a"/>', arco: '<path d="M10 52V16h40v36z" fill="#a89aa8"/><path d="M20 52V34a10 10 0 0 1 20 0v18z" fill="#3a2c44"/><path d="M8 16h44M10 24h40" stroke-width="2"/>', guardia: '<path d="M12 52V22h36v30z" fill="#a8a8b8"/><path d="M12 22v-8h7v5h7v-5h8v5h7v-5h7v8z" fill="#8a8a9e"/><path d="M25 52V40h10v12z" fill="#4a3a48"/><path d="M30 14V4l10 3-10 3" fill="#5a80c8"/>', verde: '<path d="M8 52h44" stroke-width="3"/><path d="M30 50V32" stroke-width="4" stroke="#6a4a34"/><circle cx="30" cy="24" r="15" fill="#7a9a5a"/><path d="M12 52V40m8 12V40m20 12V40m8 12V40M9 43h42" stroke-width="2.400"/>', mercato: '<path d="M12 52V30h36v22z" fill="#d8b888"/><path d="M8 30l5-14h34l5 14z" fill="#f2e6cc"/><path d="M8 30l5-14h7l-3 14zM26 30l1-14h7l1 14zM43 30l-3-14h7l5 14z" fill="#c0503c"/><path d="M12 40h36" stroke-width="2"/>', gilda: '<path d="M12 52V26h36v26z" fill="#7a5a78"/><path d="M8 28l22-14 22 14" fill="none" stroke-width="4" stroke="#3a2c4a"/><path d="M24 52V38h12v14z" fill="#2e2038"/><circle cx="33" cy="45" r="1.500" fill="#e8c05a"/><path d="M27 32a3 3 0 1 1 6 0 3 3 0 0 1-6 0z" fill="#e8c05a"/>' };
const CSS = `.foglio.avv{padding:0;gap:0;overflow:hidden;background:#1a1220;color:#f6ecd6;touch-action:none;user-select:none;-webkit-user-select:none;display:block;--p:#241a2e;--l:#4a3658}
.foglio.avv>*{max-width:none;margin:0!important}.avv button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.av-s{position:absolute;left:0;top:0;overflow:hidden;background:#0c0812;touch-action:none}.av-s canvas{position:absolute;inset:0;width:100%;height:100%}
.av-c{position:absolute;touch-action:none;outline-offset:-2px}.av-l{position:absolute;top:50%;margin-top:-26px;width:46px;height:52px;display:grid;place-items:center;z-index:3;opacity:.85}.av-l i{display:grid;place-items:center;width:34px;height:44px;border-radius:10px;background:#1a1220b8;border:1px solid #f6ecd640}.av-l.sx{left:2px}.av-l.dx{right:2px}.av-l.sx svg{transform:scaleX(-1)}.av-l[hidden]{display:none}
.av-p{position:absolute;background:linear-gradient(#2c2038,#20162a);border-top:2px solid #6a4e3c;overflow:hidden}
.av-i{position:absolute;background:#16101e;border-top:1px solid #3c2c48;display:flex}
.av-g{flex:1;min-width:0;display:grid;gap:4px;padding:5px;overflow:auto;scrollbar-width:none}.av-g::-webkit-scrollbar{display:none}
.av-g button,.av-t button{border-radius:11px;background:#2c2038;border:1.500px solid #4a3658;display:grid;place-items:center;position:relative}.av-g button canvas{width:44px;height:44px;pointer-events:none}.av-g button.on{border-color:#ffc857;background:#4a3650;box-shadow:0 0 0 2px #ffc85755}.av-g i{border-radius:11px;border:1.500px dashed #34283f}
.av-t{display:grid;gap:4px;padding:5px;flex:none}.av-t button{background:#3a2a30;border-color:#8a6a48;color:#f0d8a8}.av-t button.nu::after{content:"";position:absolute;right:4px;top:4px;width:9px;height:9px;border-radius:9px;background:#ffc857}
.av-d{position:absolute;inset:0;width:100%;height:100%;display:grid;grid-template-columns:auto 1fr;gap:12px;padding:12px 14px!important;text-align:left;align-content:start;overflow:hidden}.av-d canvas{width:76px;height:76px;border-radius:14px;background:#3a2a48}.av-d b{display:block;font-size:15px;line-height:1.2;margin-bottom:5px}.av-d p{margin:0;font-size:18px;line-height:1.36;color:#fff6e2}.av-d.sola{grid-template-columns:1fr;text-align:center;align-content:center;padding:14px 26px!important}.av-d.sola p{font-style:italic;color:#e8d6b0}.av-d u{position:absolute;right:12px;bottom:8px;width:20px;height:20px;color:#ffc857;text-decoration:none;animation:avg 1.1s infinite alternate ease-in-out}@keyframes avg{to{transform:translateX(4px)}}
.av-v{position:absolute;inset:0;overflow-y:auto;padding:7px 10px 12px;display:flex;flex-direction:column;gap:5px;touch-action:pan-y;overscroll-behavior:contain}.av-v button{flex:none;min-height:44px;text-align:left;padding:7px 12px;border-radius:11px;background:#3a2b48;border:1px solid #5c4668;font-size:16px;line-height:1.25;touch-action:pan-y}.av-v.due{display:grid;grid-template-columns:1fr 1fr;align-content:start}.av-v button.av-y{color:#c0b0c4;background:#2b2036}
.av-a{position:absolute;inset:0;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.av-a h3{font:800 19px/1.15 Display,sans-serif;margin:0;text-transform:none;display:flex;align-items:center;gap:10px;min-height:48px;padding-right:50px}.av-a h3 canvas{width:46px;height:46px}.av-a p{margin:0;font-size:16px;color:#d8c8d0;line-height:1.35}.av-b{display:flex;gap:8px}.av-b button{flex:1;min-height:62px;border-radius:13px;background:#4a3658;border:1.500px solid #7a5c88;display:grid;place-items:center;align-content:center;gap:2px;font-size:15px;font-weight:700}.av-b button:first-child{background:#3a2c4a}.av-x{position:absolute!important;right:8px;top:10px;width:46px;height:46px;display:grid!important;place-items:center;color:#c8b8d0!important}
.largo .av-d:not(.sola){grid-template-columns:auto 1fr;gap:7px 12px;padding:8px 14px!important}.largo .av-d:not(.sola)>div{display:contents}.largo .av-d canvas{width:58px;height:58px}.largo .av-d:not(.sola) b{align-self:center;margin:0;padding-right:54px}.largo .av-d:not(.sola) p{grid-column:1/3}.largo .av-v{top:58px}.largo .av-a h3{padding-right:56px}.largo .av-x{top:62px}.largo .av-a h3+.av-x+.av-b{margin-right:52px}
.largo .av-k button{min-height:62px}.largo .av-k button svg{width:40px;height:40px}
.av-o{position:absolute;inset:0;z-index:6;background:#1a1220;display:flex;flex-direction:column}.av-o h2{font:800 26px/1.1 Display,sans-serif;margin:0;padding:16px 70px 10px 16px}.av-o .av-z{flex:1;min-height:0;overflow-y:auto;padding:4px 16px 16px;touch-action:pan-y;overscroll-behavior:contain}.av-o .av-z h3{font:800 17px/1.2 Display,sans-serif;color:#ffc857;margin:16px 0 8px;text-transform:none}.av-o .av-z li{list-style:none;padding:9px 0;border-bottom:1px solid #3a2c46;font-size:16px;line-height:1.38}.av-o ul{margin:0;padding:0}.av-o .pie{display:flex;gap:8px;padding:8px 16px 16px}.av-o .pie button{flex:1;min-height:50px;border-radius:13px;background:#4a3658;font-size:17px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px}
.av-m{background:#2b2036;border:1px solid #4c3a58;border-radius:13px;padding:11px 13px;margin-bottom:8px;font-size:16px;line-height:1.38}.av-m p{margin:0 0 8px;color:#f0dfc0}.av-m b{display:block;margin-bottom:6px}.av-m button{min-height:44px;padding:0 14px;border-radius:10px;background:#5a4030;color:#ffe0a8;font-size:15px;font-weight:700}
.av-k{position:relative;flex:1;min-height:0;margin:0 8px;border-radius:14px;overflow:hidden;background:#d9c294}.av-k>svg{position:absolute;inset:0;width:100%;height:100%}.av-k button{position:absolute;transform:translate(-50%,-50%);width:31%;max-width:150px;min-height:78px;color:#3a2430;font-size:14px;font-weight:700;line-height:1.1;display:grid;place-items:center;align-content:center;border-radius:12px}.av-k button svg{width:52px;height:52px;stroke:#3a2430;stroke-width:1.400;stroke-linejoin:round;filter:drop-shadow(0 2px 1px #3a243055)}.av-k button.qui{background:#fff4d2a8;outline:2px solid #9a4a34}.av-k button span{background:#f2e2bccc;border-radius:6px;padding:1px 6px}
.av-n{position:absolute;left:10px;top:12px;z-index:4;background:#1a1220d8;border:1px solid #8a6a48;color:#f0d8a8;border-radius:11px;padding:6px 11px 6px 8px;font-size:14px;display:flex;gap:7px;align-items:center;pointer-events:none;opacity:0;transition:opacity .3s}.av-n.on{opacity:1}
.av-f{position:absolute;z-index:9;width:64px;height:64px;margin:-52px 0 0 -32px;pointer-events:none}
.av-q{position:absolute!important;inset:0;z-index:7;width:100%;height:100%;background:#0c0812b0!important;display:grid!important;place-items:center;align-content:center;gap:14px;text-align:center;padding:24px!important}.av-q b{font:800 34px/1.12 Display,sans-serif;color:#ffd98a}.av-q span{font-size:17px;color:#c8b0a0}`;

// solo nelle altre lingue: parole toccabili, scelte con la freccia, il tasto che mostra la frase italiana
const CSSL = `.avv .pa{cursor:pointer;border-radius:4px}.avv .pa.on{background:#ffc857;color:#241a2e}.avv [lang=zh]{line-height:1.5}.avv button [lang=zh],.avv h3 [lang=zh]{line-height:1.3}.av-d p [lang=zh]{line-height:1.42}
.av-r{flex:none;display:flex;align-items:center;gap:8px;min-height:50px;padding:3px 3px 3px 12px;border-radius:11px;background:#3a2b48;border:1px solid #5c4668;font-size:17px;line-height:1.3;touch-action:pan-y}.av-r>div{flex:1;min-width:0;padding:4px 0}.av-r:has([lang=zh]){font-size:18px}.av-v .av-r button{width:52px;min-height:44px;padding:0;display:grid;place-items:center;background:#5e4570;border:0;color:#ffd98a}.av-r.av-y{color:#c0b0c4;background:#2b2036}
.avv .av-it{display:grid;place-items:center;width:52px;height:44px;flex:none;cursor:pointer;font-size:15px;font-weight:700;color:#f0d8a8}.avv .av-it i{font-style:normal;border:1.500px solid #8a6a48;border-radius:8px;padding:3px 9px;background:#2c2038}.avv .av-it[aria-pressed=true] i{background:#ffc857;color:#241a2e}
.av-d .av-it{position:absolute;left:26px;bottom:2px}.av-d.sola .av-it{left:6px}.av-d u{pointer-events:none}.av-v .av-it{align-self:flex-start}.av-o .pie .av-it{height:50px}
.largo .av-d:not(.sola),.av-d.sola{padding-bottom:44px!important}.largo .av-d .av-it{left:6px}.av-d.fitto{padding-bottom:36px!important;row-gap:3px!important}.av-d.fitto p{line-height:1.24}`;

const DPR = () => min(devicePixelRatio || 1, 2);
export class Avventura extends Base {
  // G: la logica. V: { SCENE, persona, volto, oggetto, musica, ambiente, suoni, primi, carta, strade, guidata, lingua }   lingua: un Traduci di js/avvlingue.js, o niente per l'italiano
  constructor(api, G, V) {
    super(api); this.G = G; this.V = V; const c = api.nuova ? null : api.load('partita'); this.st = new Storia(G, c?.v === undefined ? null : c); this.N = G.nomi; this.st.s.fase = ''; this.muta = api.load('muta') === 1; this.sel = null; this.fondi = new Map(); this.terre = {}; this.cam = 0; this.camV = 0; this.aut = true; this.tt = 0; this.per = {}; this.velo = 0; this.veloA = 0; this.coda = null; this.att = null; this.attesa = 0; this.ovr = ''; this.lampo = false;
    const el = this.el = document.createElement('div'); el.className = 'foglio avv'; el.innerHTML = `<style>${CSS}${V.lingua ? CSSL : ''}</style><div class="av-s"><canvas></canvas><div class="av-h"></div><button class="av-l sx" data-a="v" data-v="sx" aria-label="${esc(this.t('Guarda a sinistra'))}" hidden><i>${ICO.vai}</i></button><button class="av-l dx" data-a="v" data-v="dx" aria-label="${esc(this.t('Guarda a destra'))}" hidden><i>${ICO.vai}</i></button><div class="av-n"></div></div><div class="av-p"></div><div class="av-i"><div class="av-g"></div><div class="av-t"></div></div>`; document.querySelector('#pause').before(el);
    const q = k => el.querySelector(k); this.eS = q('.av-s'); this.cv = q('canvas'); this.eH = q('.av-h'); this.eP = q('.av-p'); this.eI = q('.av-i'); this.eG = q('.av-g'); this.eT = q('.av-t'); this.eN = q('.av-n'); this.cg = this.cv.getContext('2d');
    this.mu = new Musica(this.A, V.musica || {}); this.mu.on = !this.muta; this.rum = {}; this.gesti(); this.misure(); this.entra(this.s.scena, true); if (this.s.ora) this.mostra(this.s.ora); else this.avanza();
  }
  get s() { return this.st.s; } set s(v) { }
  // ciò che si scrive: in italiano com'è, altrimenti tradotto (b: il brano da cui viene). ht: con le parole toccabili
  get lin() { return this.V.lingua; } t(x, b) { return this.lin ? this.lin.liscio(x, b) : x; } ht(x, b) { return this.lin ? this.lin.html(x, b) : esc(x); }
  tieni() { if (!this.s.finito && !this.over) this.api.save('partita', this.s); }
  // ---- misure e riquadri
  resize() { if (this.el) { this.misure(); this.fondi.clear(); this.segui(true); if (this.ik !== undefined) { this.ik = null; this.inventario(); } this.pannello(); } }
  misure() {
    const W = this.W, H = this.H, o = this.oriz = W > H && H < 560, st = (e, l, t, w, h) => Object.assign(e.style, { left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px' }); let sw, sh;
    if (o) { const pw = max(264, min(330, round(W * .34))); sw = W - pw; sh = H; const ih = 116; st(this.eS, 0, 0, sw, sh); st(this.eP, sw, 0, pw, H - ih); st(this.eI, sw, H - ih, pw, ih); this.eG.style.cssText = 'grid-template-columns:repeat(auto-fill,50px);grid-auto-rows:50px;touch-action:pan-y;align-content:start'; }
    else { sw = W; const ih = 116; sh = round(max(H * .44, min(H - ih - 222, W * 1.25, 620))); st(this.eS, 0, 0, sw, sh); st(this.eP, 0, sh, W, H - sh - ih); st(this.eI, 0, H - ih, W, ih); this.eG.style.cssText = 'grid-template-rows:repeat(2,50px);grid-auto-columns:50px;grid-auto-flow:column;touch-action:pan-x;justify-content:start'; }
    this.el.classList.toggle('largo', o); this.eT.style.gridTemplateRows = 'repeat(2,50px)'; this.eT.style.gridTemplateColumns = '50px'; this.sw = sw; this.sh = sh; this.z = sh / 400; this.lv = sw / this.z; const d = DPR(); this.cv.width = round(sw * d); this.cv.height = round(sh * d);
  }
  get S() { return this.V.SCENE[this.vi]; }
  stato() { return { giorno: !!this.G.giorno?.(this.st), ...(this.st.luogo.vista?.(this.st) || {}) }; }
  // ---- la scena
  entra(id, primo) {
    this.vi = id; const s = this.s, S = this.S, C = S.cose; this.ter = this.terre[id] ||= new Terreno(S); let q = C['a_' + s.da]; if (!q) q = Object.entries(C).find(([k]) => k.startsWith('a_') && this.st.uscite()[k])?.[1]; const X = this.ter.P.map(p => p[0]); let [x, y] = primo && this.s.mx !== undefined && this.s.ms === id ? this.ter.posto(this.s.mx, this.s.my) : q ? this.ter.posto(q.px, q.py) : this.ter.posto((min(...X) + max(...X)) / 2, 372);
    if (!(primo && this.s.ms === id)) [x, y] = this.sgombro(x, y); const verso = x > S.w / 2 ? -1 : 1; this.mi = { x, y, d: verso, d0: verso, ps: 0, am: 0, via: [], tr: [] }; const [ox, oy] = this.ter.posto(...this.dietro(x, y, verso)); this.oc = { x: ox, y: oy, d: verso, ps: 0, am: 0, via: [] }; this.per = {}; this.sel = null; this.aut = true; this.occhio = undefined; this.segui(true); this.mu.vai(this.V.colonna?.(id, this.st) || id); this.suoni_(id);
  }
  // entrando non si compare addosso a qualcuno: il punto libero più vicino alla porta
  sgombro(x, y) { const L = this.gente_(), giu = (a, b) => L.some(p => abs(p.x - a) < 54 && abs(p.y - b) < 30); if (!giu(x, y)) return [x, y]; let m, dm = 1e9; for (let i = -9; i < 10; i++) for (let j = -2; j < 3; j++) { const [a, b] = this.ter.posto(x + i * 18, y + j * 16), d = hypot(a - x, (b - y) * 1.6); if (d < dm && !giu(a, b)) { m = [a, b]; dm = d; } } return m || [x, y]; }
  dietro(x, y, d) { let k = x - d * 57; if (k < 44 || k > this.S.w - 44) k = x + d * 57; return [k, y + 8]; }
  segui(subito) { const w = this.S.w, m = max(0, w - this.lv), o = this.occhio, X = o === undefined ? this.mi.x : abs(o - this.mi.x) < this.lv * .7 ? (o + this.mi.x) / 2 : o, t = strette(X - this.lv / 2, 0, m); if (w < this.lv) this.camT = (w - this.lv) / 2; else this.camT = this.aut ? t : strette(this.camT ?? t, 0, m); if (subito) this.cam = this.camT; }
  fondo() {
    const o = this.stato(), k = this.vi + JSON.stringify(o); let c = this.fondi.get(k); if (!c) { const d = DPR(), S = this.S; c = document.createElement('canvas'); c.width = ceil(S.w * this.z * d); c.height = ceil(400 * this.z * d); const g = c.getContext('2d'); g.scale(this.z * d, this.z * d); S.fondo(g, o); this.fondi.set(k, c); if (this.fondi.size > 4) this.fondi.delete(this.fondi.keys().next().value); } this.of = o; return c;
  }
  gente_() { const C = this.S.cose, L = []; if (this.vi === this.s.scena) for (const id of this.st.chi()) { const q = C[id]; if (q) L.push({ id, p: base(id), x: q.x + q.w / 2, y: q.y + q.h, d0: q.dir || 1, gesto: q.gesto }); } return L; }
  // dove sta una cosa toccabile, in unità di scena
  posto(q) { if (q.id === 'compagna') return { x: this.oc.x - 30, y: this.oc.y - 62, w: 60, h: 64, px: this.oc.x + (this.oc.x > this.mi.x ? -52 : 52), py: this.oc.y }; const c = this.S.cose[q.id]; return c; }
  toccabili() { if (this.vi !== this.s.scena) return []; return this.st.punti().map(q => ({ ...q, r: this.posto(q) })).filter(q => q.r && !(q.id === 'compagna' && this.S.cose.clotilde && this.st.chi().includes('clotilde'))); }
  colpito(x, y) { const T = this.toccabili(), a = q => q.r.w * q.r.h * (q.tipo === 'persona' ? .5 : q.tipo === 'uscita' ? 1.3 : 1), d = (q, m) => x > q.r.x - m && x < q.r.x + q.r.w + m && y > q.r.y - m && y < q.r.y + q.r.h + m; for (const m of [0, 16]) { const L = T.filter(q => d(q, m)).sort((p, q) => a(p) - a(q)); if (L[0]) return L[0]; } }
  punti_() { // i tasti trasparenti sopra la scena: ci sono solo quando tutto è fermo
    const fermi = this.fermo && this.s.fase === 'libero' || this.fermo && this.s.fase.startsWith('su:'), k = fermi ? [this.vi, round(this.cam), this.sw, this.sh, round(this.oc.x), this.s.inv.length, Object.keys(this.s.f).length, this.s.atto].join() : ''; this.s.id = k; if (k === this.pk) return; this.pk = k; if (!fermi) { this.eH.innerHTML = ''; return; }
    const z = this.z; this.eH.innerHTML = this.toccabili().sort((p, q) => q.r.w * q.r.h - p.r.w * p.r.h).map(q => { let w = max(46, q.r.w * z), h = max(46, q.r.h * z), x = (q.r.x + q.r.w / 2 - this.cam) * z - w / 2, y = (q.r.y + q.r.h / 2) * z - h / 2; const x1 = min(this.sw, x + w), y1 = min(this.sh, y + h); x = max(0, x); y = max(0, y); w = x1 - x; h = y1 - y; if (w > 18 && w < 44) { if (x > 0) x = x1 - 44; w = 44; } return w < 40 || h < 30 ? '' : `<button class="av-c" data-a="c" data-v="${q.id}" aria-label="${esc(this.t(q.nome))}" style="left:${round(x)}px;top:${round(y)}px;width:${round(w)}px;height:${round(h)}px"></button>`; }).join('');
    }
  frecce() { const m = this.S.w - this.lv, f = this.s.fase, k = (f === 'libero' || f.startsWith('su:')) && m > 8 ? (this.cam > 8 ? 's' : '') + (this.cam < m - 8 ? 'd' : '') : ''; if (k === this.fk) return; this.fk = k; this.el.querySelector('.av-l.sx').hidden = !k.includes('s'); this.el.querySelector('.av-l.dx').hidden = !k.includes('d'); }
  // ---- camminare
  cammina(x, y, poi) { this.att = poi || null; const p = [this.mi.x, this.mi.y]; if (this.lampo) { const [a, b] = this.ter.posto(x, y); Object.assign(this.mi, { x: a, y: b, via: [] }); this.aut = true; this.segui(true); this.arrivato(); return; } this.mi.via = this.ter.strada(p, [x, y]); this.fretta = 205 + strette((abs(x - p[0]) - 260) * .22, 0, 110); this.aut = true; if (hypot(this.mi.via.at(-1)[0] - p[0], this.mi.via.at(-1)[1] - p[1]) < 6) { this.mi.via = []; this.arrivato(); } }
  arrivato() { const f = this.att; this.att = null; this.s.mx = round(this.mi.x); this.s.my = round(this.mi.y); this.s.ms = this.vi; f?.(); }
  muovi(e, vel, dt) {
    const v = e.via[0], sc = this.S.davanti(e.y); let u = 0; if (v) { const dx = v[0] - e.x, dy = v[1] - e.y, d = hypot(dx, dy), resta = e.via.reduce((a, q, i) => a + (i ? hypot(q[0] - e.via[i - 1][0], q[1] - e.via[i - 1][1]) : d), 0); e.vp = (e.vp || 0) + (min(vel, 40 + resta * 3.2) - (e.vp || 0)) * (1 - Math.exp(-dt * 7)); const s = e.vp * (.55 + .45 * abs(dx) / (d || 1)) * dt; if (abs(dx) > 2) e.d0 = dx > 0 ? 1 : -1; if (s >= d) { e.x = v[0]; e.y = v[1]; e.via.shift(); } else { e.x += dx / d * s; e.y += dy / d * s; } u = s / dt; } else e.vp = 0;
    passi(e, u, dt, sc); volta(e, e.d0, dt); return !!v;
  }
  // ---- un passo della storia
  avanza() {
    if (this.over) return; this.ora = this.s.ora = null; for (; ;) {
      const x = this.st.passo(); if (!x) break; const [a, v] = x; if (a === 'suono') { this.suona(v); if (this.s.coda.length && !this.lampo) { this.attesa = .45; this.fase('attende'); this.tieni(); return; } continue; }
      if (a === 'pausa') { if (this.lampo) continue; this.attesa = .8; this.fase('attende'); this.tieni(); return; } if (a === 'appunto') { this.nota(); continue; }
      if (a === 'vai') { if (this.lampo) { this.entra(v); continue; } this.fase('attende'); this.suona('passo'); this.tieni(); this.buio(() => { this.entra(v); this.avanza(); }); return; }
      if (a === 'fine') { /* riaprendo proprio sul finale la pagina si sta ancora costruendo: aspetta un attimo */ setTimeout(() => !this.over && this.finale_(v)); return; } if (a === 'preso') { this.inventario(); if (this.lampo) continue; } this.s.ora = x; this.tieni(); this.mostra(x); return;
    }
    this.lampo = false; this.libero();
  }
  buio(fn) { this.veloA = 1; this.dopoVelo = fn; }
  mostra(x) {
    this.ora = x; this.da0 = this.tt; this.itx = false; if (x[0] === 'l') { const p = this.gente_().find(q => q.p === x[1]); if (p) { this.occhio = p.x; this.aut = true; } if (p) this.mi.d0 = p.x > this.mi.x ? 1 : -1; this.quanto = min(4, .5 + x[2].length * .045); this.fase('dice'); } else if (x[0] === 'preso') { this.suona('preso'); this.fase('preso'); } else if (x[0] === 'atto') { this.fase('atto'); }
  }
  libero() { this.ora = this.s.ora = null; this.sel = null; this.itx = false; if (!this.s.menu) this.occhio = undefined; this.fase(this.s.menu ? 'scelta:' + this.s.menu + ':' + (this.nv = (this.nv || 0) + 1) : 'libero'); this.inventario(); this.tieni(); }
  fase(f) { this.s.fase = f; this.pannello(); }
  nota() { this.nuova_ = true; this.eN.innerHTML = ICO.note.replace(/26/g, '20') + esc(this.t(this.N.UI.taccuino)); this.eN.classList.add('on'); this.spegniN = this.tt + 2.6; this.strumenti(); }
  finale_(v) { this.s.ora = null; const n = Object.keys(this.G.nomi.APPUNTI).filter(k => this.st.h(k)).length; this.api.save('partita', null); const F = this.G.finali?.[v] || {}; this.over = true; this.api.finish({ score: F.punti ?? 100, stars: 3, title: this.t(F.titolo || ''), stats: (this.G.conti?.(this.st) || [['Appunti nel taccuino', n]]).map(([a, b]) => [this.t(a), typeof b === 'string' ? this.t(b) : b]) }); }
  // ---- il pannello
  tela_(k, w) { const c = document.createElement('canvas'), d = DPR(); c.width = c.height = w * d; const g = c.getContext('2d'); g.scale(d, d); g.translate(w * .04, w * .04); try { this.V.oggetto(g, k, w * .92); } catch (e) { console.error(e); } return c; }
  pannello() {
    const P = this.eP, f = this.s.fase, U = this.N.UI, x = this.ora, t = v => esc(this.t(v)); this.vo = null; this.el.querySelector('.av-q')?.remove(); if (this.lin) this.lin.togli(this.el);
    if (f === 'dice') { const sola = x[1] === '_' || x[1] === 'voce'; P.innerHTML = `<button class="av-d${sola ? ' sola' : ''}" data-a="av">${sola ? '' : '<canvas width="152" height="152"></canvas>'}<div>${sola ? '' : `<b style="color:${this.N.COLORI[x[1]] || '#fff'}">${t(this.N.PERSONE[x[1]] || '')}</b>`}<p>${this.ht(x[2], this.s.bb)}</p></div>${this.lin ? this.tastoIt() : ''}<u>${ICO.vai.replace(/26/g, '20')}</u></button>`; const c = P.querySelector('canvas'); if (c) this.vo = { g: c.getContext('2d'), id: x[1], e: x[3] || 'normale' }; this.stringi(); }
    else if (f === 'preso') { P.innerHTML = `<button class="av-d sola" data-a="av"><div><b></b><p style="font-style:normal">${this.ht(this.N.OGGETTI[x[1]])}</p></div></button>`; const c = this.tela_(x[1], 76); c.style.background = 'none'; P.querySelector('b').append(c); }
    else if (f === 'atto') { P.innerHTML = ''; const b = document.createElement('button'), [a, c = ''] = this.t(this.N.ATTI[x[1]]).split(this.lin ? /\s*·\s*/ : ' · '); b.className = 'av-q'; b.dataset.a = 'av'; b.innerHTML = `<span>${esc(c ? a : '')}</span><b>${esc(c || a)}</b>`; this.el.append(b); }
    else if (f.startsWith('scelta') && this.lin && !this.st.voci().every(v => this.t(v.t, v.br).length < (this.lin.l === 'zh' ? 8 : 15))) P.innerHTML = `<div class="av-v">${this.st.voci().map(v => `<div class="av-r${v.gia ? ' av-y' : ''}"><div>${this.itx ? esc(v.t) : this.ht(v.t, v.br)}</div><button data-a="voce" data-v="${v.b}" aria-label="${esc(this.lin.scegli)}">${ICO.vai}</button></div>`).join('')}${this.tastoIt()}</div>`;
    else if (f.startsWith('scelta')) P.innerHTML = `<div class="av-v${this.st.voci().every(v => this.t(v.t, v.br).length < 15) ? ' due' : ''}">${this.st.voci().map(v => `<button data-a="voce" data-v="${v.b}" class="${v.gia ? 'av-y' : ''}">${esc(this.t(v.t, v.br))}</button>`).join('')}</div>`;
    else if (f.startsWith('su:')) {
      const q = this.sel; if (q.o) { P.innerHTML = `<div class="av-a"><h3>${this.ht(this.N.OGGETTI[q.o])}</h3><button class="av-x" data-a="z" data-v="via" aria-label="${t(U.chiudi)}">${ICO.via}</button><div class="av-b"><button data-a="z" data-v="inv">${ICO.guarda}${t(U.guarda)}</button></div><p>${this.ht(U.dare)}</p></div>`; P.querySelector('h3').prepend(this.tela_(q.o, 46)); }
      else P.innerHTML = `<div class="av-a"><h3 style="color:${q.p ? this.N.COLORI[q.p] : '#ffe6b8'}">${this.ht(q.nome)}</h3><button class="av-x" data-a="z" data-v="via" aria-label="${t(U.chiudi)}">${ICO.via}</button><div class="av-b">${this.st.azioni(q).map(a => `<button data-a="z" data-v="${a}">${ICO[a]}${t(a === 'usa' ? this.st.verbo(q) : U[a])}</button>`).join('')}</div></div>`;
    } else if (f === 'libero') P.innerHTML = `<div class="av-a"><h3 style="color:#ffd98a">${this.ht(this.N.LUOGHI[this.vi])}</h3><p>${this.ht(U.aiuto)}</p></div>`; else P.innerHTML = '';
    this.strumenti();
  }
  // il carattere scende finché la battuta sta nel riquadro
  stringi() { const p = this.eP.querySelector('p'), d = this.eP.firstChild; if (this.lin) d.classList.remove('fitto'); let k = this.lin && !this.itx ? this.lin.corpo : 18; if (k !== 18 || p.style.fontSize) p.style.fontSize = k + 'px'; while (d.scrollHeight > d.clientHeight + 1 && k > 14) p.style.fontSize = --k + 'px'; if (this.lin) d.classList.toggle('fitto', d.scrollHeight > d.clientHeight + 1); }
  tastoIt() { return `<span role="button" class="av-it" data-a="it" aria-pressed="${!!this.itx}" aria-label="${esc(this.lin.ita)}"><i>IT</i></span>`; }
  inventario() {
    const I = this.s.inv, k = I.join() + '|' + (this.sel?.o || ''); if (k === this.ik && this.eG.childElementCount) return; const n0 = this.in0 || 0; this.ik = k; this.eG.innerHTML = ''; const m = this.oriz ? 10 : 12; for (const o of I) { const b = document.createElement('button'); b.dataset.a = 'o'; b.dataset.v = o; b.setAttribute('aria-label', this.t(this.N.OGGETTI[o])); if (this.sel?.o === o) b.className = 'on'; const c = (this.ico ||= {})[o] ||= this.tela_(o, 44); b.append(c); this.eG.append(b); } for (let i = I.length; i < m; i++) this.eG.append(document.createElement('i')); if (I.length > n0 && n0) this.eG.lastElementChild && this.eG.querySelector(`[data-v="${I.at(-1)}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (I.length < n0) this.eG.scrollLeft = this.eG.scrollTop = 0; this.in0 = I.length;
  }
  strumenti() { const U = this.N.UI, m = !!this.G.mappa?.(this.st) && Object.keys(this.s.visti).length > 1, k = m + '|' + !!this.nuova_; if (k === this.tk) return; this.tk = k; this.eT.innerHTML = `<button data-a="t" data-v="mappa" aria-label="${esc(this.t(U.mappa))}" ${m ? '' : 'disabled style="opacity:.3"'}>${ICO.mappa}</button><button data-a="t" data-v="note" class="${this.nuova_ ? 'nu' : ''}" aria-label="${esc(this.t(U.taccuino))}">${ICO.note}</button>`; }
  // ---- fogli sopra: mappa e taccuino
  apri(k) {
    this.chiudi(); if (this.s.fase !== 'libero' && !this.s.fase.startsWith('su:')) return; this.sel = null; const U = this.N.UI, t = v => esc(this.t(v)), o = this.ov = document.createElement('div'); o.className = 'av-o'; this.fase(k); this.ovr = k; this.el.append(o); if (k === 'mappa') {
      const C = this.V.carta, L = this.oriz, P = ([c, r]) => L ? [(r + .5) / 4 * 100, (c + .5) / 3 * 100] : [(c + .5) / 3 * 100, (r + .5) / 4 * 100], V = Object.keys(C).filter(x => this.s.visti[x]);
      o.innerHTML = `<h2>${t(U.dove)}</h2><div class="av-k"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${L ? 'M0 0H25C30 14 21 30 27 46 33 62 22 80 28 100H0z' : 'M0 0H100V20C84 27 70 17 52 24 34 31 18 19 0 26z'}" fill="#7fa9b0"/><path d="${L ? 'M27 0C32 14 23 30 29 46 35 62 24 80 30 100' : 'M100 22C84 29 70 19 52 26 34 33 18 21 0 28'}" fill="none" stroke="#f2e2bc" stroke-width="1.200"/>${this.V.strade.filter(([a, b]) => V.includes(a) && V.includes(b)).map(([a, b]) => { const [x, y] = P(C[a]), [u, v] = P(C[b]); return `<path d="M${x} ${y}Q${(x + u) / 2 + (v - y) * .08} ${(y + v) / 2 + (u - x) * .08} ${u} ${v}" fill="none" stroke="#a88458" stroke-width="3" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>`; }).join('')}</svg>${V.map(x => { const [a, b] = P(C[x]); return `<button data-a="m" data-v="${x}" class="${x === this.s.scena ? 'qui' : ''}" style="left:${a}%;top:${b}%"><svg viewBox="0 0 60 60" fill="none">${CASE[C[x][2]]}</svg><span>${t(this.N.LUOGHI[x])}</span></button>`; }).join('')}</div><div class="pie"><button data-a="x">${t(U.chiudi)}</button></div>`;
    } else { this.nuova_ = false; this.taccuino(); }
  }
  taccuino() {
    const U = this.N.UI, t = v => esc(this.t(v)), A = this.st.appunti().reverse(), H = this.st.aiuti(), su = this.ov.querySelector('.av-z')?.scrollTop || 0; if (this.lin) this.lin.togli(this.el);
    this.ov.innerHTML = `<h2>${t(U.taccuino)}</h2><div class="av-z">${H.length ? `<h3>${t(U.aperto)}</h3>` + H.map(a => { const l = this.G.B.get('h.' + a.id).parti[0].l.filter(x => x[0] === 'l'), n = this.s.h[a.id] || 0; return `<div class="av-m"><b>${this.nt_(l[0][2], 'h.' + a.id)}</b>${l.slice(1, 1 + n).map(x => `<p>${this.nt_(x[2], 'h.' + a.id)}</p>`).join('')}${n < 3 ? `<button data-a="h" data-v="${a.id}">${t(n ? U.altro : U.chiedi || 'Un consiglio')}</button>` : ''}</div>`; }).join('') : ''}<h3>${t(U.capito)}</h3><ul>${A.map(k => `<li>${this.nt_(this.N.APPUNTI[k])}</li>`).join('') || `<li>${t(U.niente)}</li>`}</ul></div><div class="pie">${this.lin ? this.tastoIt() : ''}<button data-a="u">${t(U.musica)}: ${t(this.muta ? U.no : U.si).toLowerCase()}</button><button data-a="x">${t(U.chiudi)}</button></div>`; this.ov.querySelector('.av-z').scrollTop = su;
  }
  nt_(x, b) { return this.itx ? esc(x) : this.ht(x, b); }
  chiudi() { if (!this.ov) return; if (this.lin) this.lin.togli(this.el); this.ov.remove(); this.ov = null; this.ovr = ''; this.libero(); }
  // ---- che cosa si tocca
  fai(a, v) {
    const f = this.s.fase; if (this.over) return; if (a === 'parola' || a === 'it') return this.parola(a, f);
    if (a === 'av') { if (f === 'dice' || f === 'preso' || f === 'atto') { if (!this.lampo && this.tt - this.da0 < .16) return; this.avanza(); } return; }
    if (a === 'voce') { if (this.st.scegli(v)) this.avanza(); return; } if (a === 'x') return this.chiudi(); if (a === 'u') { this.muta = !this.muta; this.api.save('muta', this.muta ? 1 : 0); this.mu.on = !this.muta; this.mu.k = null; this.mu.vai(this.muta ? null : this.V.colonna?.(this.vi, this.st) || this.vi); return this.taccuino(); }
    if (a === 'h') { this.s.h[v] = min(3, (this.s.h[v] || 0) + 1); this.tieni(); return this.taccuino(); } if (a === 'm') { this.chiudi(); if (v !== this.s.scena && this.st.fai('mappa', v)) this.avanza(); return; }
    if (f !== 'libero' && !f.startsWith('su:')) return; if (a === 't') return this.apri(v); if (a === 'v') { this.aut = false; this.camT = strette(this.cam + (v === 'dx' ? 1 : -1) * this.lv * .6, 0, max(0, this.S.w - this.lv)); if (this.lampo) this.cam = this.camT; return; }
    if (a === 'o') { const o = this.sel?.o; if (o && o !== v) return this.compi('unisci', o, v); this.sel = o === v ? null : { o: v }; this.api.buzz(6); this.inventario(); return this.fase(this.sel ? 'su:' + v : 'libero'); }
    if (a === 'c') { const q = this.toccabili().find(x => x.id === v); if (!q) return; if (this.sel?.o) return this.verso(q, 'con', this.sel.o); this.api.buzz(6); if (q.tipo === 'uscita') return this.verso(q, 'vai'); this.sel = q; if (!this.lampo) this.cammina(...this.accanto(q, q.r), () => this.guardaVerso(q)); return this.fase('su:' + v); }
    if (a === 'z') { const q = this.sel; if (!q) return; if (v === 'via') { this.sel = null; this.inventario(); return this.fase('libero'); } if (v === 'inv') return this.compi('inv', null, q.o); return this.verso(q, v); }
  }
  // toccare una parola ne mostra il senso; toccarla di nuovo, mentre qualcuno parla, manda avanti come il resto del riquadro
  parola(a, f) {
    if (!this.lin) return; if (a === 'parola') { if (!this.lin.tocca(this.toccato, this.el) && (f === 'dice' || f === 'preso')) this.fai('av'); return; }
    this.itx = !this.itx; if (this.ovr) return this.taccuino(); if (f !== 'dice') { const y = this.eP.firstChild.scrollTop; this.pannello(); this.eP.firstChild.scrollTop = y; return; }
    this.lin.togli(this.el); const x = this.ora, p = this.eP.querySelector('p'); p.innerHTML = this.itx ? esc(x[2]) : this.ht(x[2], this.s.bb); this.stringi(); this.eP.querySelector('.av-it').setAttribute('aria-pressed', !!this.itx);
  }
  guardaVerso(q) { const r = q.r || this.posto(q), x = r.x + r.w / 2; if (abs(x - this.mi.x) > 8) this.mi.d0 = x > this.mi.x ? 1 : -1; }
  verso(q, verbo, ogg) { const stesso = this.mira === q.id + verbo && this.mi.via.length, r = this.posto(q) || q.r; this.mira = q.id + verbo; if (stesso) { const p = this.mi.via.at(-1); this.mi.x = p[0]; this.mi.y = p[1]; this.mi.via = []; return this.arrivato(); } this.cammina(...this.accanto(q, r), () => { this.guardaVerso(q); this.compi(verbo, q.id, ogg); }); }
  // il posto dove fermarsi; se lì davanti c'è qualcun altro ci si mette un passo più avanti, così Milo si vede sempre
  accanto(q, r) { let y = r.py; if (q.tipo !== 'uscita') for (const p of this.gente_()) if (p.id !== q.id && abs(p.x - r.px) < 44 && p.y > y - 6) y = max(y, p.y + 12); return [r.px, min(y, 388)]; }
  compi(verbo, id, ogg) { this.sel = null; this.inventario(); this.mira = null; if (this.st.fai(verbo, id, ogg)) this.avanza(); else this.libero(); }
  // ---- dita
  gesti() {
    const el = this.el; let g = null; const pos = e => { const r = this.eS.getBoundingClientRect(); return [(e.clientX - r.left) / this.z + this.cam, (e.clientY - r.top) / this.z, e.clientX - r.left, e.clientY - r.top]; };
    const fine = () => { clearTimeout(g?.tm); g?.f?.remove(); g = null; };
    el.addEventListener('pointerdown', e => {
      if (g) return; const b = e.target.closest?.('[data-a]'), sc = this.eS.contains(e.target); if (b?.dataset.a === 'o' && (this.s.fase === 'libero' || this.s.fase.startsWith('su:'))) { g = { id: e.pointerId, o: b.dataset.v, x: e.clientX, y: e.clientY }; return; }
      if (sc && !(b && b.dataset.a === 'v')) { const p = pos(e); g = { id: e.pointerId, s: 1, x: e.clientX, y: e.clientY, p, c: this.cam }; g.tm = setTimeout(() => { if (g?.s && !g.m) { g.l = 1; this.mostraTutti = 1e9; this.api.buzz(12); } }, 420); }
    });
    el.addEventListener('pointermove', e => {
      if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (g.s) { if (!g.m && hypot(dx, dy) > 10 && !g.l) { g.m = 1; clearTimeout(g.tm); } if (g.m && this.S.w > this.lv) { this.aut = false; this.cam = this.camT = strette(g.c - dx / this.z, 0, this.S.w - this.lv); } return; }
      if (!g.f && (this.oriz ? hypot(dx, dy) > 12 : hypot(dx, dy) > 12)) { g.f = document.createElement('div'); g.f.className = 'av-f'; g.f.append(this.tela_(g.o, 64)); this.el.append(g.f); try { el.setPointerCapture(g.id); } catch { /* */ } } if (g.f) { const r = el.getBoundingClientRect(); g.f.style.left = e.clientX - r.left + 'px'; g.f.style.top = e.clientY - r.top + 'px'; const p = pos(e); this.sopra = p[2] > 0 && p[2] < this.sw && p[3] > 0 && p[3] < this.sh ? this.colpito(p[0], p[1])?.id : null; }
    });
    const su = e => {
      if (!g || e.pointerId !== g.id) return; const q = g; fine(); this.sopra = null; if (q.o) { if (!q.f) return; this.saltaClic = performance.now(); const p = pos(e), h = p[2] > 0 && p[2] < this.sw && p[3] > 0 && p[3] < this.sh; if (h) { const c = this.colpito(p[0], p[1]); if (c) this.verso(c, 'con', q.o); } else { const c = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-a="o"]'); if (c && c.dataset.v !== q.o) this.compi('unisci', q.o, c.dataset.v); } return; }
      this.saltaClic = performance.now(); if (q.l) { this.mostraTutti = this.tt + 1.2; return; } if (q.m) return; const f = this.s.fase; if (f === 'dice' || f === 'preso') return this.fai('av'); if (f !== 'libero' && !f.startsWith('su:')) return; const c = this.colpito(q.p[0], q.p[1]); if (c) return this.fai('c', c.id); if (this.sel) { this.sel = null; this.inventario(); this.fase('libero'); } this.cammina(q.p[0], q.p[1]);
    };
    el.addEventListener('pointerup', su); el.addEventListener('pointercancel', () => { this.sopra = null; if (g?.l) this.mostraTutti = this.tt + 1; fine(); }); el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; if (this.eS.contains(b) && b.dataset.a !== 'v') { if (performance.now() - (this.saltaClic || -999) < 500) return; } else if (b.dataset.a === 'o' && performance.now() - (this.saltaClic || -999) < 80) return; this.toccato = b; this.fai(b.dataset.a, b.dataset.v); });
    if (this.lin) { el.addEventListener('click', e => { if (!e.target.closest('[data-a]')) this.lin.togli(el); }); el.addEventListener('scroll', () => this.lin.togli(el), true); }
  }
  // ---- suoni
  suona(k) { const f = this.V.suoni?.[k]; if (f) f((i, m, at = 0, d = .3, v = .7) => this.play(i, m, this.A.ora + at, d, v), rumore); else rumore(k, .5); }
  suoni_(id) { for (const r of Object.values(this.rum)) r.via?.(); this.rum = {}; const A = this.V.ambiente?.(id, this.st) || {}; for (const [k, [vol, filtro]] of Object.entries(A.continui || {})) { this.rum[k] = continuo('rumore', 80, filtro); this.rum[k].vol = vol; } this.ogni = (A.ogni || []).map(([k, a, b]) => ({ k, a, b, t: this.tt + a * Math.random() })); }
  // ---- ogni fotogramma
  frame(now) {
    const dt = strette(now - this.now, 0, .05); this.now = now; this.tt += dt; if (this.over) return; const g = this.cg, d = DPR(), t = this.tt; if (this.attesa > 0) { this.attesa -= dt; if (this.attesa <= 0) this.avanza(); }
    if (this.spegniN && t > this.spegniN) { this.spegniN = 0; this.eN.classList.remove('on'); } if (this.velo !== this.veloA) { this.velo = this.velo < this.veloA ? min(this.veloA, this.velo + dt * 4.5) : max(this.veloA, this.velo - dt * 3.2); if (this.velo === 1 && this.veloA === 1) { const f = this.dopoVelo; this.dopoVelo = null; this.veloA = 0; f?.(); if (this.over) return; } }
    const m = this.mi, era = m.via.length; const mosso = this.muovi(m, this.fretta || 205, dt); if (era && !m.via.length) this.arrivato(); if (this.over) return; let og = false; if (this.G.segue?.(this.st)) { const o = this.oc, D = hypot(m.x - o.x, m.y - o.y); if (!o.via.length && D > 84) { const l = -m.d0; o.via = this.ter.strada([o.x, o.y], this.dietro(m.x, m.y, -l)); } else if (o.via.length && mosso && D > 90 && (o.nt || 0) < t) { o.nt = t + .3; o.via = this.ter.strada([o.x, o.y], this.dietro(m.x, m.y, m.d0)); } og = this.muovi(o, mosso ? this.fretta || 205 : 150, dt); }
    this.segui(); const dc = this.camT - this.cam; this.cam = abs(dc) < .6 ? this.camT : this.cam + dc * (1 - Math.exp(-dt * (this.aut ? 4 : 8))); this.fermo = !mosso && !og && !this.velo && !this.veloA && this.cam === this.camT; this.punti_(); this.frecce(); this.mu.passo(); for (const r of Object.values(this.rum)) r.set?.(this.api.muto ? 0 : r.vol * (.75 + .25 * sin(t * .5)), 1); for (const o of this.ogni || []) if (t > o.t) { o.t = t + o.a + Math.random() * (o.b - o.a); this.suona(o.k); }
    // disegno
    const S = this.S, z = this.z, F = this.fondo(), o = this.of; g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = '#0c0812'; g.fillRect(0, 0, this.sw, this.sh); const cx = this.cam; g.drawImage(F, -cx * z, 0, S.w * z, 400 * z); g.save(); g.scale(z, z); g.translate(-cx, 0); g.beginPath(); g.rect(0, 0, S.w, 400); g.clip(); S.vivo(g, o, t);
    const x = this.ora, parla = x?.[0] === 'l' ? x[1] : null, L = this.gente_().map(p => { const q = this.per[p.id] ||= { d: p.d0 }; const vicino = parla && (parla === 'milo' || parla === p.p) && !p.gesto?.match(/dorme|seduto/) && abs(m.x - p.x) < 260; volta(q, vicino ? (m.x > p.x ? 1 : -1) : p.d0, dt); return { ...p, d: q.d, e: parla === p.p ? x[3] || 'normale' : 'normale', v: parla === p.p && t - this.da0 < this.quanto }; });
    L.push({ p: 'milo', x: m.x, y: m.y, d: m.d, ps: m.ps, am: m.am, e: parla === 'milo' ? x[3] || 'normale' : 'normale', v: parla === 'milo' && t - this.da0 < this.quanto }); if (this.G.segue?.(this.st)) L.push({ p: this.G.compagna, x: this.oc.x, y: this.oc.y, d: this.oc.d, ps: this.oc.ps, am: this.oc.am, e: parla === this.G.compagna ? x[3] || 'normale' : 'normale', v: parla === this.G.compagna && t - this.da0 < this.quanto });
    for (const p of L.sort((a, b) => a.y - b.y)) this.V.persona(g, p.p, p.x, p.y, S.davanti(p.y), { dir: p.d, passo: p.ps || 0, am: p.am || 0, parla: !!p.v, espr: p.e, gesto: p.gesto || null, t }); S.avanti(g, o, t);
    const scritte = []; if (this.mostraTutti > t || this.sopra || this.sel?.id) for (const q of this.toccabili()) { const uno = !(this.mostraTutti > t); if (uno && q.id !== this.sopra && q.id !== this.sel?.id) continue; const X = q.r.x + q.r.w / 2; if (X < cx + 6 || X > cx + this.lv - 6) continue; const Y = q.r.y + q.r.h / 2, R = strette(min(q.r.w, q.r.h) / 2, 16, 34); g.strokeStyle = q.tipo === 'uscita' ? '#8fe0ff' : q.tipo === 'persona' ? '#ffc857' : '#fff3d0'; g.lineWidth = 2.6; g.globalAlpha = .75 + .25 * sin(t * 5); g.beginPath(); g.ellipse(X, Y, R, R, 0, 0, 7); g.stroke(); g.globalAlpha = 1; if (!uno) { g.font = `700 ${14 / z}px system-ui,sans-serif`; g.textAlign = 'center'; const n = this.t(q.nome), w = g.measureText(n).width + 10, tx = strette(X, cx + w / 2 + 2, cx + this.lv - w / 2 - 2), H = 20 / z; let ty = min(Y + R + 14, 392), n0 = 0; while (n0++ < 12) { const s = scritte.find(s => abs(s[0] - tx) < (s[2] + w) / 2 && abs(s[1] - ty) < H); if (!s) break; ty = s[1] + H > 394 ? s[1] - H * (n0 + 1) : s[1] + H; } scritte.push([tx, ty, w]); g.fillStyle = '#1a1220d8'; g.beginPath(); g.roundRect(tx - w / 2, ty - 13 / z, w, 19 / z, 5); g.fill(); g.fillStyle = '#fff3d0'; g.fillText(n, tx, ty + 1); } }
    g.restore(); const pr = this.s.menu && !this.ora && this.V.primi?.[this.s.menu]; if (pr) { g.fillStyle = '#0c0812c0'; g.fillRect(0, 0, this.sw, this.sh); pr(g, this.sw, this.sh, this.st, t, this.V.oggetto); } if (this.velo) { g.fillStyle = `rgba(12,8,18,${this.velo})`; g.fillRect(0, 0, this.sw, this.sh); }
    if (this.vo) { const c = this.vo.g; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 152, 152); this.V.volto(c, this.vo.id, 152, this.vo.e, { t, parla: t - this.da0 < this.quanto }); }
  }
  // ---- giocare da solo (prove)
  auto() { return !this.fermo || this.attesa > 0 || !!this.velo || !!this.veloA || this.s.fase === 'attende'; }
  mossa() {
    const f = this.s.fase; if (this.over) return null; if (f === 'dice' || f === 'preso' || f === 'atto') return ['av']; if (this.ovr) return ['x']; if (this.auto() && !this.lampo) return null; const m = this.V.guidata(this.st); if (!m) return null; if (m[0] === 'voce') return m; const [vb, id, og] = m, S = this.sel;
    if (vb === 'unisci') return ['o', S?.o === id ? og : id]; if (vb === 'con' && S?.o !== og) return ['o', og]; if (vb !== 'con' && S?.o) return ['z', 'via']; if (vb !== 'vai' && vb !== 'con' && S?.id === id) return ['z', vb]; const q = this.toccabili().find(x => x.id === id); if (!q) return null; const x = (q.r.x + q.r.w / 2 - this.cam) * this.z; const m_ = this.S.w - this.lv; if (x < 24 && this.cam > 8) return ['v', 'sx']; if (x > this.sw - 24 && this.cam < m_ - 8) return ['v', 'dx']; return ['c', id];
  }
  passo() { if (this.over) return; this.lampo = true; this.attesa = 0; if (this.dopoVelo) { const f = this.dopoVelo; this.dopoVelo = null; f(); } this.velo = this.veloA = 0; if (this.mi.via.length) { const p = this.mi.via.at(-1); this.mi.x = p[0]; this.mi.y = p[1]; this.mi.via = []; this.arrivato(); } this.lampo = true; const m = this.mossa(); if (m) this.fai(...m); this.lampo = false; this.segui(true); }
  demo(now) { if (this.ready(now ?? 0, .05)) this.passo(); }
  down() { } up() { } move() { }
  stop() { this.tieni(); this.over = true; this.mu.spegni(); for (const r of Object.values(this.rum)) r.via?.(); this.rum = {}; this.ogni = []; this.el.remove(); super.stop(); }
}
