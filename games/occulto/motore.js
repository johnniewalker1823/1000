// Le regole dell'indagine, senza disegno: tempo, gruppi, prove, bacheca, preparativi, notte finale, conseguenze. Lo stato è tutto in s (JSON).
import { COMPAGNI, TU, LEGAMI, MATERIE, coppia } from './gente.js';
export const GG = 1440, ora = t => { const h = Math.floor(t / 60) % 24, m = t % 60; return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); }, giorno = t => Math.floor(t / GG);
const L = x => x ? String(x).split(',').map(y => y.trim()).filter(Boolean) : [];
export const LIV = { normale: 0, largo: 14, stretto: -12 };
export class Indagine {
  // c = il caso (dati), s = lo stato
  constructor(c, s) { this.c = c; this.s = s; this.per = Object.fromEntries(c.az.map(a => [a.id, a])); }
  static nuova(c, { chi = [], materia = 'lingue', liv = 'normale', car = {}, seme = 1 } = {}) {
    const p = { tu: { s: 3, n: 6 - Math.min(2, (car.libri || []).length), sv: c.inizio - 240 } }; for (const id of chi) { const q = car.pers?.[id] || {}; p[id] = { s: 3 - (q.fer || 0), n: 5, sv: c.inizio - 240 }; } if (car.pers?.tu?.fer) p.tu.s -= car.pers.tu.fer;
    const s = { caso: c.id, liv, materia, seme, rs: seme * 7919 + 13, p, g: [{ chi: ['tu', ...chi], l: c.base || 'studio', t: c.inizio }], a: 0, f: {}, ind: [], fili: [], ip: {}, te: {}, all: 0, rito: c.rito, cr: [], aiuti: 0, via: {}, lib: car.libri || [], cf: car.fl || {}, pau: car.pau || {}, leg: car.leg || {}, ev: {} };
    return new Indagine(c, s);
  }
  // ---- condizioni: «a,b» tutte, «a|b» una, «!a» no. t: tesi sostenuta, p: nel gruppo, n: nella compagnia, og: portato, c: dai casi precedenti
  si(e) { return !e || L(e).every(x => x.split('|').some(y => { const no = y[0] === '!', k = no ? y.slice(1) : y; return this.vero(k) !== no; })); }
  vero(k) {
    const s = this.s; let m; if ((m = /^(k|all|t|crolli)(>=|<)(-?\d+)$/.exec(k))) { const v = m[1] === 'k' ? s.fin?.k || 0 : m[1] === 'all' ? s.all : m[1] === 'crolli' ? s.crolli || 0 : this.adesso; return m[2] === '<' ? v < +m[3] : v >= +m[3]; }
    const [q, z] = k.split(':'); if (z !== undefined) return q === 't' ? Object.values(s.te).includes(z) : q === 'p' ? (s.fin ? s.pi.chi : this.g.chi).includes(z) : q === 'n' ? !!s.p[z] && !s.via[z] : q === 'og' ? !!s.pi?.og.includes(z) : q === 'q' ? s.pi?.q === z : q === 'l' ? s.pi?.l === z : q === 'c' ? !!s.cf[z] : false; return !!s.f[k] || s.ind.includes(k);
  }
  get g() { return this.s.g[this.s.a]; } get adesso() { return Math.min(...this.s.g.map(g => g.t)); } get qui() { return this.g.l; }
  get vivi() { return Object.keys(this.s.p).filter(id => !this.s.via[id]); }
  dado() { const s = this.s; s.rs = Math.imul(s.rs ^ s.rs >>> 15, 2246822519) + 0x9e3779b9 >>> 0; let t = s.rs; t = Math.imul(t ^ t >>> 13, 3266489917) >>> 0; return ((t ^ t >>> 16) >>> 0) % 100; }
  // ---- luoghi, orari, strada
  aperto(l, t) { const x = this.c.luoghi[l]; if (!x.ore) return true; const h = t % GG / 60; return x.ore.some(([a, b]) => a <= b ? h >= a && h < b : h >= a || h < b); }
  luoghi() { return Object.keys(this.c.luoghi).filter(l => this.si(this.c.luoghi[l].se)); }
  strada(a, b, chi = this.g.chi) { if (a === b) return 0; const A = this.c.luoghi[a], B = this.c.luoghi[b]; let m = (A.lon && B.lon && A.zona === B.zona ? 0 : (A.lon || 0) + (B.lon || 0)) + 10 + Math.hypot(A.pos[0] - B.pos[0], A.pos[1] - B.pos[1]) * .05; if (chi.includes('iacopo')) m *= .67; return Math.max(10, Math.round(m / 10) * 10); }
  dove(id, t = this.g.t) { const p = this.c.gente[id]; if (!p || !this.si(p.se)) return null; const h = t % GG / 60; for (const [a, b, l] of p.dove) if (a <= b ? h >= a && h < b : h >= a || h < b) return l; return null; }
  presenti(l = this.qui, t = this.g.t) { return Object.keys(this.c.gente).filter(id => this.dove(id, t) === l); }
  dentro() { const g = this.g; return this.aperto(g.l, g.t) || g.in === g.l; }
  // ---- che cosa si può fare qui
  azioni() {
    const g = this.g, s = this.s, o = []; if (!this.dentro()) return [{ id: 'entra', n: 'Entrare di nascosto', ic: 'chiave', m: 10, pr: this.c.luoghi[g.l].forza || ['M', 2], x: 500, y: 640 }];
    const P = this.presenti(); for (const a of this.c.az) { if (s.f['fatto.' + a.id] && !a.rip || a.l && a.l !== g.l || a.p && !P.includes(a.p) || !a.l && !a.p || !this.si(a.se)) continue; if (a.h && !this.fra(a.h, g.t)) continue; o.push(a); }
    for (const q of this.c.prep) if (!s.f[q.id] && q.dove === g.l && this.si(q.se) && (!q.p || P.includes(q.p))) o.push({ ...q, prep: 1, x: q.x ?? 500, y: q.y ?? 800 }); return o;
  }
  fra([a, b], t) { const h = t % GG / 60; return a <= b ? h >= a && h < b : h >= a || h < b; }
  // ---- prove di abilità
  val(id, k) { const b = id === 'tu' ? TU.ab[k] + (MATERIE[this.s.materia][1] === k ? 1 : 0) + (k === 'S' ? Math.min(2, this.s.lib.length) : 0) : COMPAGNI[id].ab[k]; return b; }
  paure(id) { return [id === 'tu' ? null : COMPAGNI[id].pau, this.s.pau[id]].filter(Boolean); }
  chance(a, chi = this.g.chi) {
    const [k, d] = a.pr, s = this.s, ch = [...chi].sort((x, y) => this.val(y, k) - this.val(x, k))[0], V = [], t = s.fin ? s.rito : this.g.t, v = this.val(ch, k); V.push(['abilità', 50 + v * 11]); V.push(['difficoltà', -14 * d]);
    const ai = Math.min(2, chi.length - 1); if (ai) V.push(['gli altri aiutano', ai * 5]); let le = 0; for (let i = 0; i < chi.length; i++) for (let j = i + 1; j < chi.length; j++) le += this.legame(chi[i], chi[j]); if (le) V.push([le > 0 ? 'chi va d’accordo' : 'chi non si sopporta', Math.max(-8, Math.min(8, le * 4))]);
    if (s.p[ch].s < 3) V.push(['ferite', (s.p[ch].s - 3) * 8]); const st = (t - s.p[ch].sv) / 60 - 17; if (st > 0 && !s.fin) V.push(['sonno', -Math.min(24, Math.ceil(st / 3) * 6)]); if (a.pau && this.paure(ch).includes(a.pau)) V.push(['paura', -15]); if (chi.length === 1 && !s.fin && this.notte(t)) V.push(['in solitudine, di notte', -8]); if (LIV[s.liv]) V.push(['livello scelto', LIV[s.liv]]);
    return { p: Math.max(5, Math.min(95, V.reduce((x, y) => x + y[1], 0))), chi: ch, k, V };
  }
  notte(t) { const h = t % GG / 60; return h >= 21 || h < 6; }
  legame(a, b) { const k = coppia(a, b); return (LEGAMI[k]?.[0] || 0) + (this.s.leg[k] || 0); }
  // ---- effetti
  da(l) { const n = []; for (const i of L(l)) if (this.c.ind[i] && !this.s.ind.includes(i)) { this.s.ind.push(i); n.push(i); } return n; }
  bandiere(l) { for (const f of L(l)) if (f[0] === '-') delete this.s.f[f.slice(1)]; else this.s.f[f] = 1; }
  pena(p, chi, ch, E, pau) {
    const s = this.s; p = p || {}; if (p.t && !s.fin) this.g.t += p.t; if (p.all && !(chi.includes('costanza') && p.par) && !(chi.includes('milan') && p.man)) { s.all += p.all; E.all = (E.all || 0) + p.all; }
    if (p.ten || pau) for (const id of p.a === 'chi' ? [ch] : chi) { const d = (p.ten || 0) + (pau && this.paure(id).includes(pau) ? 1 : 0); if (d) this.togli(id, 'n', d, E); }
    if (p.fer) this.togli(chi.includes('bruno') && !s.via.bruno ? 'bruno' : ch, 's', p.fer, E);
  }
  togli(id, k, d, E) {
    const s = this.s, q = s.p[id]; if (!q || s.via[id]) return; q[k] = Math.max(0, q[k] - d); (E.danni ||= []).push([id, k, d]); if (q[k] > 0) return;
    if (id !== 'tu') { if (s.fin) { q[k] = 1; return; } s.via[id] = k === 's' ? 'ferite' : 'sonno'; for (const g of s.g) g.chi = g.chi.filter(x => x !== id); if (!s.g.every(g => g.chi.length)) { s.g = s.g.filter(g => g.chi.length); s.a = 0; } (E.via ||= []).push([id, s.via[id]]); return; }
    s.crolli = (s.crolli || 0) + 1; q[k] = 2; E.crollo = k; if (!s.fin) { const g = s.g.find(g => g.chi.includes('tu')); g.t += 540; g.l = this.c.base || 'studio'; q.sv = g.t; }
  }
  // ---- il tempo va avanti: agisce sempre il gruppo che è più indietro
  passa(E = {}) {
    const s = this.s; for (let i = 0; i < s.g.length; i++) for (let j = i + 1; j < s.g.length; j++) if (s.g[i].l === s.g[j].l && s.g[i].t === s.g[j].t) { s.g[i].chi = [...new Set([...s.g[i].chi, ...s.g[j].chi])]; s.g.splice(j, 1); s.a = 0; E.riuniti = 1; }
    const chi = this.g?.chi; s.a = s.g.reduce((m, g, i) => g.t < s.g[m].t ? i : m, 0); if (chi && this.g.chi !== chi) E.cambio = 1; const t = this.adesso;
    for (const e of this.c.eventi || []) if (!s.ev[e.id] && t >= e.t && this.si(e.se)) { s.ev[e.id] = 1; this.bandiere(e.f); const X = { t: e.te, da: this.da(e.da), sc: e.sc }; if (e.rito) s.rito += e.rito; if (e.pen) this.pena(e.pen, ['tu'], 'tu', X); (E.ev ||= []).push(X); this.nota(e.te, e.t); }
    if (s.all >= 3 && !s.f.allarmati && this.c.allarme) { s.f.allarmati = 1; s.rito -= this.c.allarme.prima || 0; (E.ev ||= []).push({ t: this.c.allarme.t, da: [] }); this.nota(this.c.allarme.t, t); }
    if (t >= s.rito) { E.scaduto = 1; s.scaduto = 1; } return E;
  }
  nota(t, q) { this.s.cr.push([q ?? this.g.t, t.length > 170 ? t.slice(0, 168).replace(/\s\S*$/, '') + '…' : t]); if (this.s.cr.length > 60) this.s.cr.shift(); }
  durata(a, chi = this.g.chi) { let m = a.m ?? 30; if (chi.includes('berta') && (a.carte || a.pr?.[0] === 'S')) m = Math.max(10, Math.round(m / 20) * 10); return m; }
  fai(id) {
    const a = this.azioni().find(x => x.id === id); if (!a) return null; const s = this.s, g = this.g, E = { id, t: a.t || '', da: [], es: a.es, p: a.p }; g.t += this.durata(a);
    if (id === 'entra') { const q = this.chance(a), d = this.dado(); E.prova = { ...q, d, ok: d < q.p }; g.in = g.l; if (E.prova.ok) E.t = 'La serratura cede senza storie. Dentro è buio e non c’è nessuno.'; else { E.t = 'La porta si apre, ma con un rumore che sveglia il cane del vicino. Qualcuno, da una finestra, vi ha visti entrare.'; this.pena({ all: 1, man: 1 }, g.chi, q.chi, E); } this.nota('Entrata di nascosto: ' + this.c.luoghi[g.l].n + '.'); return this.passa(E); }
    if (a.prep) s.f[a.id] = 1; else s.f['fatto.' + a.id] = 1; let ok = true; if (a.pr) { const q = this.chance(a), d = this.dado(); ok = d < q.p; E.prova = { ...q, d, ok }; }
    if (a.pr) { E.t = [a.t, ok ? a.ok : a.ko].filter(Boolean).join('\n'); E.da = this.da([a.da, ok ? a.dok : a.dko].filter(Boolean).join()); this.bandiere(ok ? a.fok : a.fko); this.pena(ok ? null : a.pen || { t: 30 }, g.chi, E.prova.chi, E, a.pau); if (!ok && a.eko) E.es = a.eko; } else { E.da = this.da(a.da); this.pena(a.pen, g.chi, 'tu', E, a.pau); }
    this.bandiere(a.f); if (a.libro && !s.f.libro) s.f.libro = 1; if (a.doc) { E.doc = a.doc; s.f['doc.' + a.doc] = 1; } for (const k in a.dice || {}) if (g.chi.includes(k)) (E.dice ||= []).push([k, a.dice[k]]); this.nota((a.p ? this.c.gente[a.p].n + '. ' : '') + a.n + (/[?!.]$/.test(a.n) ? ' ' : '. ') + E.t); return this.passa(E);
  }
  // particolari trovati guardando una fotografia o una pianta
  trovato(doc, i) { if (!this.s.f['doc.' + doc]) return []; const p = this.c.doc[doc].punti[i], k = 'pt.' + doc + '.' + i; if (this.s.f[k]) return []; this.s.f[k] = 1; return this.da(p.da); }
  vai(l, chi = this.g.chi) {
    const s = this.s, g = this.g, E = { viaggio: 1 }; chi = g.chi.filter(x => chi.includes(x)); if (!chi.length || l === g.l || !this.luoghi().includes(l)) return null; const m = this.strada(g.l, l, chi), resto = g.chi.filter(x => !chi.includes(x)); if (resto.length && s.g.length > 1) return null; let q = g; if (resto.length) { q = { chi, l: g.l, t: g.t }; g.chi = resto; s.g.push(q); s.a = s.g.length - 1; } const da = q.l; q.t += m; q.l = l; delete q.in;
    const al = s.g.find(x => x !== q && x.l === l); if (al) { const t = Math.max(al.t, q.t); al.t = q.t = t; } E.da = da; E.a = l; E.m = m; this.nota('In cammino: ' + this.c.luoghi[l].n + '.', q.t); return this.passa(E);
  }
  aspetta(m) { this.g.t = Math.min(this.s.rito, this.g.t + m); return this.passa({ attesa: m }); }
  dormi() { const g = this.g, E = { sonno: 1 }; if (g.l !== (this.c.base || 'studio')) return null; g.t += 420; for (const id of g.chi) { const p = this.s.p[id]; p.sv = g.t; if (!(id === 'tu' && this.s.f.libro)) p.n = Math.min(id === 'tu' ? 6 : 5, p.n + 1); } if (g.chi.includes('nives')) { const f = g.chi.find(x => this.s.p[x].s < 3); if (f) { this.s.p[f].s++; E.cura = f; } } E.incubi = !!this.s.f.libro && g.chi.includes('tu'); return this.passa(E); }
  // Ofelia ascolta un luogo: una frase vera, detta male
  ascolta() { const s = this.s, l = this.qui, t = this.c.luoghi[l].sente; if (!this.g.chi.includes('ofelia') || s.f.ascolto || !t) return null; s.f.ascolto = 1; this.g.t += 40; const E = { t, da: [], ofelia: 1 }; this.togli('ofelia', 'n', 2, E); this.nota('Ofelia ha ascoltato: ' + t); return this.passa(E); }
  // ---- la bacheca
  letture(a, b) { const k = [a, b].sort().join('+'); return Object.keys(this.c.ip).filter(i => this.c.ip[i].fili.some(f => [...f].sort().join('+') === k)); }
  lega(a, b, ip) { const s = this.s, k = [a, b].sort().join('+'); s.fili = s.fili.filter(f => f[0] !== k); s.fili.push([k, ip || '']); if (ip) { s.ip[ip] = 1; const q = this.c.ip[ip].q; if (!s.te[q]) s.te[q] = ip; } for (const i in s.ip) if (!s.fili.some(f => f[1] === i)) { delete s.ip[i]; for (const q in s.te) if (s.te[q] === i) delete s.te[q]; } }
  slega(k) { const s = this.s; s.fili = s.fili.filter(f => f[0] !== k); for (const i in s.ip) if (!s.fili.some(f => f[1] === i)) { delete s.ip[i]; for (const q in s.te) if (s.te[q] === i) delete s.te[q]; } }
  credi(ip) { const q = this.c.ip[ip].q, s = this.s; if (!s.ip[ip]) return; if (s.te[q] === ip) delete s.te[q]; else s.te[q] = ip; }
  // coppie che hanno ancora qualcosa da dire, fra gli indizi raccolti
  mute() { const s = this.s, o = []; for (const i in this.c.ip) for (const f of this.c.ip[i].fili) if (f.every(x => s.ind.includes(x)) && !s.fili.some(x => x[0] === [...f].sort().join('+'))) o.push(f); return o; }
  // aiuto graduale: 1 dove guardare, 2 che cosa non regge, 3 la risposta a una domanda
  aiuto(gr) {
    const s = this.s, c = this.c; s.aiuti += gr; const vera = q => Object.keys(c.ip).find(i => c.ip[i].q === q && c.ip[i].v);
    if (gr === 1) { const m = this.mute().find(f => this.letture(...f).some(i => c.ip[i].v)) || this.mute()[0]; if (m) return `Hanno ancora qualcosa da dirsi: «${c.ind[m[0]].n}» e «${c.ind[m[1]].n}».`; const a = c.az.find(a => !s.f['fatto.' + a.id] && this.si(a.se) && L(a.da).some(i => !s.ind.includes(i) && Object.values(c.ip).some(p => p.v && p.fili.some(f => f.includes(i))))); return a ? `C’è ancora da cercare: ${a.l ? c.luoghi[a.l].n : c.gente[a.p].n}.` : 'Quello che serve è già sulla bacheca. Rileggi le domande, una alla volta.'; }
    if (gr === 2) { for (const q in s.te) { const i = c.ip[s.te[q]]; if (!i.v) { const k = (i.contro || []).find(x => s.ind.includes(x)); return k ? `Rileggi «${c.ind[k].n}»: non va d’accordo con quello che credi su «${c.dom.find(d => d.id === q).t}»` : `Su «${c.dom.find(d => d.id === q).t}» c’è qualcosa che ancora non hai visto.`; } } const q = c.dom.find(d => !s.te[d.id]); return q ? `Quello che credi, finora, non si contraddice. Manca una risposta: «${q.t}»` : 'Quello che credi, finora, non si contraddice.'; }
    const q = c.dom.find(d => s.te[d.id] !== vera(d.id)); return q ? `«${q.t}» ${c.ip[vera(q.id)].t}` : 'Hai già tutte le risposte.';
  }
  // ---- la notte
  get prepFatti() { return this.c.prep.filter(p => this.s.f[p.id]); } get oggetti() { return this.prepFatti.filter(p => !p.fisso); }
  parti({ l, q, chi, og }) {
    const s = this.s, F = this.c.fin; s.pi = { l, q, chi: ['tu', ...chi.filter(x => x !== 'tu' && this.vivi.includes(x))].slice(0, 4), og: og.slice(0, F.max || 3) }; s.fin = { i: -1, k: 0, log: [] }; const E = { t: '' }; if (l !== F.l) { s.f.altrove = 1; s.fin.k -= 1; } if (q !== F.q) { s.f.tardi = 1; s.fin.k -= 1; } E.t = l !== F.l ? F.altrove : q !== F.q ? F.fuoriora || F.arrivo : F.arrivo; this.avanza(); return E;
  }
  get atto() { return this.c.fin.atti[this.s.fin.i]; }
  avanza() { const s = this.s, A = this.c.fin.atti; do s.fin.i++; while (A[s.fin.i] && !this.si(A[s.fin.i].se)); if (!A[s.fin.i]) { s.esito = this.c.fin.esiti.find(e => this.si(e.se)).id; } }
  scelte() { return this.atto.sc.map((x, i) => ({ ...x, i })).filter(x => this.si(x.se) && (!x.og || this.s.pi.og.includes(x.og))); }
  scegli(i) {
    const s = this.s, x = this.atto.sc[i], E = { t: '', atto: this.atto.id }; let ok = true, ch = 'tu'; if (x.pr) { const q = this.chance(x, s.pi.chi.filter(c => !s.via[c])), d = this.dado(); ok = d < q.p; ch = q.chi; E.prova = { ...q, d, ok }; } E.t = ok ? x.t : x.ko; s.fin.k += ok ? x.k || 0 : x.kk ?? (x.k || 0) - 1; this.bandiere(ok ? x.f : x.fk); this.pena(ok ? x.pen : x.penk || { ten: 1 }, s.pi.chi.filter(c => !s.via[c]), ch, E, x.pau); if (ok ? x.perde : x.perdek) { const v = s.pi.chi.filter(c => c !== 'tu' && !s.via[c]); if (v.length) { const c = v[this.dado() % v.length]; s.via[c] = 'perso'; E.perso = c; } else s.crolli = (s.crolli || 0) + 1; } s.fin.log.push([this.atto.id, i, ok ? 1 : 0]); this.avanza(); return E;
  }
  get esito() { return this.c.fin.esiti.find(e => e.id === this.s.esito); }
  // ---- che cosa resta dopo
  conseguenze(car = {}) {
    const s = this.s, e = this.esito, o = [], C = JSON.parse(JSON.stringify({ pers: {}, fl: {}, pau: {}, leg: {}, libri: [], persi: [], esiti: {}, assenti: {}, ...car })); C.esiti[this.c.id] = e.id; C.assenti = {};
    for (const k of L(e.fl)) if (k[0] === '-') delete C.fl[k.slice(1)]; else C.fl[k] = 1; for (const k of this.c.lungo || []) if (s.ind.includes(k)) C.fl[k] = 1;
    for (const id of Object.keys(s.p)) { const p = s.p[id], n = id === 'tu' ? 'Tu' : COMPAGNI[id].br; if (s.via[id] === 'perso') { C.persi.push(id); o.push([id, 'perso', 'non torna.']); continue; } C.pers[id] = { fer: p.s <= 1 ? 1 : 0 }; if (p.s <= 1) o.push([id, 'ferita', 'porta una ferita che si sentirà anche nel prossimo caso.']); if (s.via[id]) { C.assenti[id] = 1; o.push([id, 'assente', 'si prende del tempo: salta il prossimo caso.']); } if (p.n <= 1 && !C.pau[id] && this.c.paura && !(id !== 'tu' && COMPAGNI[id].pau === this.c.paura)) { C.pau[id] = this.c.paura; o.push([id, 'paura', 'ha una paura nuova: ']); } }
    if (s.f.libro && !C.libri.includes(this.c.libro)) { C.libri.push(this.c.libro); o.push(['tu', 'libro', `hai letto «${this.c.libro}»: Sapere +1, ma si dorme peggio.`]); }
    if (e.st >= 2) { const v = this.vivi.filter(x => x !== 'tu'); for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) { const k = coppia(v[i], v[j]); if ((LEGAMI[k]?.[0] || 0) + (C.leg[k] || 0) < 2) C.leg[k] = (C.leg[k] || 0) + 1; } if (v.length > 1) o.push([v[0], 'legame', 'e gli altri, dopo questa notte, si fidano di più.']); }
    return { car: C, note: o };
  }
}
