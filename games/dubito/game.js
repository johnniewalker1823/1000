// Dubito: dadi nascosti sotto il bicchiere. Perudo (cinque dadi a testa) e Tokyo (due dadi, si dichiara sempre di più).
import { segue, quanto } from '../../js/tavolo.js';
import { dado, FAC } from './dado.js';
import { Scena } from './scena.js';
import { SCALA, SU, DICE, DUBITA, sorteggia, dichiara, dubbio, ricorda, capito } from './caratteri.js';
import { passoLento } from '../../js/moti.js';
import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { coloreDi } from '../../js/seduti.js';
const { max, min, ceil, floor } = Math, cap = t => t[0].toUpperCase() + t.slice(1);
// [nome, quanto mente, quanto dubita, com'è]
const GENTE = [['Ines', .15, .5, 'dice quasi sempre il vero'], ['Tommaso', .45, .35, 'bluffa volentieri'], ['Irma', .25, .72, 'non crede a nessuno'], ['Fausto', .35, .22, 'lascia correre'], ['Nadia', .3, .5, 'fa bene i conti'], ['Corrado', .55, .55, 'imprevedibile']];
const bin = (n, p, k) => { if (k <= 0) return 1; if (k > n) return 0; let t = 0; for (let i = k; i <= n; i++) { let c = 1; for (let j = 0; j < i; j++) c = c * (n - j) / (j + 1); t += c * p ** i * (1 - p) ** (n - i); } return t; };
const VAL = ([a, b]) => SCALA.indexOf(max(a, b) * 10 + min(a, b)), dT = i => `${floor(SCALA[i] / 10)}-${SCALA[i] % 10}`;
const FR = { crede: ['Ci credo.', 'Va bene, ci credo.', 'Mi fido.', 'Può essere.'], dubita: ['Dubito!', 'No. Dubito!', 'Non ci casco. Dubito!'], mah: ['Mmh…', 'Sicuro?', 'Fammi pensare…', 'Un’altra volta?', 'Addirittura…'], preso: ['Beccato.', 'Ci ho provato.', 'E va bene.'], vero: ['Te l’avevo detto.', 'Era vero.', 'Visto?'] };
const DADINO = '<i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#f8f1df;margin:0 1px;box-shadow:0 1px 1px #000"></i>';
export default class extends Tavolo {
  constructor(api) { super(api); this.tk = api.opt.modo === 'tokyo'; this.pun = null; this.fila = []; this.att = 0; this.avvia(); this.apre(); }
  nuova() { const r = this.r, n = +this.api.opt.altri || 3, G = r.shuffle(GENTE.map((_, i) => i)).slice(0, n), N = n + 1, s = { G, v: Array(N).fill(this.tk ? 5 : 5), d: [], tu: 0, f: 'dico', b: null, chi: null, log: [], bug: [1, 3], giri: 0, presi: 0 }; s.tu = r.int(0, N - 1); this.s = s; this.tira(); return s; }
  get N() { return this.s.v.length; }
  nome(i) { return i ? GENTE[this.s.G[i - 1]][0] : 'Tu'; }
  vivo(i) { return this.s.v[i] > 0; }
  dopo_(i) { do i = (i + 1) % this.N; while (!this.vivo(i)); return i; }
  dice(t) { this.s.log.unshift(t); this.s.log.length = min(5, this.s.log.length); }
  tira() { const s = this.s, D = () => this.r.int(1, 6); if (this.tk) { s.d = s.v.map((v, k) => k === s.tu && k ? [D(), D()] : []); s.f = s.tu ? 'dico' : 'scuoti'; } else { s.d = s.v.map(v => Array.from({ length: v }, D).sort((a, b) => a - b)); s.pal = s.palF ? 1 : 0; s.palF = 0; s.f = 'dico'; } s.b = null; s.chi = null; s.sc = null; s.per = undefined; this.pun = null; }
  // ---------- il tavolo in movimento: una fila di momenti, ognuno con la sua durata
  get ritmo() { return passoLento() * .8; }
  narra(t) { if (this.nar !== t) { this.nar = t; this.disegna(); } }
  poi(d, f) { this.fila.push([d, f]); this.quieto = false; }
  apre() {
    const s = this.s; s.car ??= [null, ...sorteggia(this.r, this.N - 1)]; s.tac ??= {}; s.rea ??= {}; s.ing ??= {}; s.occhi ??= {}; this.C = new Scena(s.G.map(g => GENTE[g][0]), this.tk); this.C.el.addEventListener('click', () => { if (this.fila.length) this.att = 0; }); this.vis = [...s.v]; this.disegna(); const C = this.C; C.dove = s.tu; C.metti(); this.mostraVite(); this.piatto();
    if (s.f === 'erano') this.quieto = true; else if (s.f === 'scopri') { const h = s.hol ?? s.tu; if (this.tk) { C.dove = h; C.metti(); C.alza(h, s.d[s.chi], 0); } else this.scopreTutti(0); this.quieto = true; } else if (this.tk) { if (s.f === 'dico') this.rotola(s.tu); else { this.quieto = true; if (s.f === 'credi') { C.fuoco(s.chi); this.faccia(s.chi); this.pareri(s.tu); } } } else if (this.ripresa) this.quieto = true; else this.giroNuovo(); this.disegna();
  }
  mostraVite() { this.C.vite(this.vis, v => v ? (this.tk ? '●' : DADINO).repeat(v) : 'fuori'); }
  piatto(t) { const s = this.s; this.C.pi.innerHTML = t ?? (!s.b ? '' : this.tk ? `<span>Da battere</span><div style="display:flex;gap:5px;justify-content:center;margin-top:3px">${this.due(s.b[0], 34)}</div>` : `<span>${s.chi ? this.nome(s.chi) + ' dichiara' : 'Hai dichiarato'}</span><div style="display:flex;gap:7px;justify-content:center;align-items:center"><b style="font:800 46px/1 Display,sans-serif">${s.b[0]}</b><span style="font:800 22px/1 Display,sans-serif">×</span>${dado(s.b[1], 42)}</div>`); }
  due(i, w) { return String(SCALA[i]).split('').map(x => dado(+x, w)).join(''); }
  rumore(n, d) { for (let i = 0; i < n; i++) this.play('hat', 0, (this.ct || 0) + i * d / n, .04, .35 + (i % 3) * .12); }
  frase(k) { return this.r.pick(FR[k]); }
  // chi ha il bicchiere tira i due dadi del Tokyo e li guarda di nascosto
  rotola(i) { const C = this.C; if (C.dove !== i) this.poi(.75, () => { C.copri(C.dove); C.sposta(i, 650); }); this.poi(.45, () => { C.zitto(); C.fuoco(i); C.tutti(i); C.guarda(i, null); C.F.forEach((_, k) => C.umore(k, 'neutro')); }); this.poi(1.15, () => { this.narra(i ? `${this.nome(i)} scuote il bicchiere.` : ''); C.scuoti(i, 1100 * this.ritmo); this.rumore(9, 1.05 * this.ritmo); }); this.poi(.45, () => { this.suono('forte'); this.api.buzz(20); }); if (i) { this.poi(1.4, () => { this.narra(`${this.nome(i)} guarda i suoi dadi di nascosto.`); C.umore(i, 'sotto'); C.sbircia(i, 1300 * this.ritmo); }); this.poi(.3, () => C.umore(i, 'neutro')); } else this.poi(.4, () => C.alza(0, this.s.d[0])); }
  giroNuovo() { const C = this.C, V = this.s.v.map((v, i) => v ? i : -1).filter(i => i >= 0); this.visti = false; this.poi(.5, () => { C.zitto(); C.fuoco(); C.pi.innerHTML = ''; V.forEach(i => { C.umore(i, 'neutro'); C.guarda(i, null); C.copri(i); }); }); this.poi(1.2, () => { this.narra('Tutti scuotono.'); V.forEach(i => C.scuoti(i, 1150 * this.ritmo)); this.rumore(12, 1.1 * this.ritmo); }); this.poi(.4, () => { this.suono('forte'); this.api.buzz(20); }); this.poi(1.5, () => { this.visti = true; V.forEach(i => { if (i) { C.umore(i, 'sotto'); C.sbircia(i, 1300 * this.ritmo); } }); this.disegna(); }); this.poi(.5, () => { V.forEach(i => C.umore(i, 'neutro')); this.piatto(this.s.tu ? `Comincia ${this.nome(this.s.tu)}` : 'Cominci tu'); }); }
  // chi dichiara ha sempre la stessa faccia: che cosa pensa si capisce da come gioca
  faccia(i) { if (i) this.C.umore(i, 'neutro'); }
  // che cosa ne pensano gli altri, a modo loro
  pareri(tranne) { const s = this.s; for (let k = 1; k < this.N; k++) if (k !== s.chi && k !== tranne && this.vivo(k)) this.umoreDi(k, this.sospetto(k) - .5 + (this.r() - .5) * .3); }
  umoreDi(k, m) { this.C.umore(k, m > .1 ? 'dubita' : m < -.1 ? 'crede' : 'incerto'); this.C.guarda(k, this.s.chi); }
  // chi deve decidere guarda chi ha dichiarato e lascia vedere che cosa pensa; m sopra zero = non ci crede
  soppesa(i, m) { const C = this.C, s = this.s; this.poi(1, () => { this.narra(`${this.nome(i)} decide se crederci.`); C.zitto(s.chi); C.fuoco(i, s.chi); C.umore(i, 'neutro'); C.guarda(i, s.chi); }); if (Math.abs(m) < .16) this.poi(1.3, () => { C.umore(i, 'incerto'); C.dice(i, this.frase('mah')); }); this.poi(1.1, () => { C.zitto(i); this.umoreDi(i, Math.abs(m) < .1 ? .2 * Math.sign(m) : m); }); }
  scopreTutti(ms = 420) { const s = this.s; s.d.forEach((d, k) => d.length && this.C.alza(k, d, ms, this.spento)); }
  get spento() { const s = this.s; return x => !(x === s.b[1] || x === 1 && !s.pal); }
  // ---------- Perudo
  get tot() { return this.s.v.reduce((a, b) => a + b, 0); }
  conta(f, ds = this.s.d.flat()) { return ds.filter(x => x === f || !this.s.pal && x === 1 && f !== 1).length; }
  // dichiarazioni permesse: minimo di dadi per ogni faccia
  minimo(f) { const s = this.s, b = s.b; if (!b) return f === 1 && !s.pal ? 99 : 1; const [q, g] = b; if (s.pal) return f === g ? q + 1 : s.v[s.tu] === 1 ? f > g ? q : q + 1 : 99; if (g === 1) return f === 1 ? q + 1 : q * 2 + 1; if (f === 1) return ceil(q / 2); return f > g ? q : q + 1; }
  a_q(d) { if (!this.io) return; this.scelta(); const m = this.minimo(this.pun[1]); this.pun[0] = max(m, min(this.tot, this.pun[0] + +d)); }
  a_f(f) { if (!this.io) return; this.scelta(); f = +f; const m = this.minimo(f); if (m > this.tot) return; this.pun = [m, f]; }
  scelta() { const s = this.s; if (this.pun && this.pun[0] >= this.minimo(this.pun[1])) return this.pun; let best = null; for (const f of [2, 3, 4, 5, 6, 1]) { const m = this.minimo(f); if (m <= this.tot && (!best || m < best[0] || m === best[0] && this.conta(f, s.d[0]) > this.conta(best[1], s.d[0]))) best = [m, f]; } return this.pun = best; }
  a_dichiara() { const s = this.s; if (!this.io || s.f !== 'dico') return; const q = this.scelta(); if (q) this.offre(q); }
  offre(q) { const s = this.s; const i = s.tu, C = this.C; s.da = s.b ? s.b[0] : -1; s.b = q.slice(0, 2); s.chi = i; this.pun = null; const n = s.tu = this.dopo_(i); if (this.tk) s.f = 'credi';
    this.poi(1.9, () => { this.narra(i ? `${this.nome(i)} dichiara ${this.tk ? dT(q[0]) : `${q[0]} × ${FAC[q[1]]}`}.` : ''); C.zitto(); if (i) C.fuoco(i); C.tutti(i, i); this.faccia(i); C.guarda(i, n); if (this.tk && !i) C.copri(0); C.dice(i, this.tk ? `<i>${this.due(q[0], 34)}</i>` : `<i><span style="font:800 28px/1 Display,sans-serif">${q[0]} ×</span>${dado(q[1], 32)}</i>`); this.suono('carta'); this.piatto(); });
    if (this.tk) this.poi(.9, () => { C.sposta(n, 750 * this.ritmo); this.rumore(3, .4); C.zitto(); C.fuoco(i, n); C.guarda(n, i); this.pareri(n); }); else if (!n) this.poi(.4, () => { C.fuoco(i); this.pareri(0); }); }
  a_dubito() { const s = this.s; if (!this.io || !s.b || this.tk && s.f !== 'credi') return; this.dubita(0); }
  a_esatto() { const s = this.s; if (!this.io || !s.b || this.tk) return; this.dubita(0, 1); }
  dubita(i, es) {
    const s = this.s; s.f = 'scopri'; s.hol = i; let perde, t; const c = s.chi;
    if (this.tk) { const v = VAL(s.d[c]), vero = v >= s.b[0]; this.occhio(s.v.map((_, k) => k), c, v); if (c) this.segna('tac', c, [s.b[0], v]); if (i) this.segna('rea', i, [s.b[0], 1]); perde = vero ? i : c; const n = s.b[0] === 20 || v === 20 && vero ? 2 : 1; s.v[perde] = max(0, s.v[perde] - n); t = `${this.nome(c)} aveva ${dT(v)}, ${vero ? 'era vero' : 'era un bluff'}. ${perde ? this.nome(perde) + ' perde' : 'Perdi'} ${n === 2 ? 'due vite' : 'una vita'}.`; if (!c) s.bug[1]++, s.bug[0] += vero ? 0 : 1; s.sc = { t, n: v }; }
    else { const n = this.conta(s.b[1]); if (es) { const ok = n === s.b[0]; if (ok) { s.v[i] = min(5, s.v[i] + 1); s.presi++; } else s.v[i]--; perde = ok ? -1 : i; t = `Ce ne sono ${n}. ${i ? this.nome(i) + (ok ? ' indovina e riprende' : ' sbaglia e perde') : ok ? 'Esatto: riprendi' : 'Sbagliato: perdi'} un dado.`; } else { const vero = n >= s.b[0]; perde = vero ? i : c; s.v[perde]--; t = `${n === 1 ? 'Ce n’è uno' : n ? `Ce ne sono ${n}` : 'Non ce n’è nessuno'}, ${vero ? 'bastavano' : 'non bastano'}. ${perde ? this.nome(perde) + ' perde' : 'Perdi'} un dado.`; if (!c) s.bug[1]++, s.bug[0] += vero ? 0 : 1; } s.sc = { t, n }; if (perde >= 0 && s.v[perde] === 1) s.palF = 1; }
    if (perde > 0 && (i === 0 || s.chi === 0)) this.score += 30; s.pr = perde < 0 ? i : s.v[perde] > 0 ? perde : this.dopo_(perde); s.per = perde;
    const C = this.C, V = [...this.vis.keys()].filter(k => k && this.vis[k] && k !== i && k !== c); this.poi(1.4, () => { this.narra(i ? `${this.nome(i)} non ci crede.` : ''); C.zitto(); C.fuoco(i, c); C.umore(i, 'dubita'); C.dice(i, es ? 'Esatto!' : i ? this.frase('dubita') : 'Dubito!'); C.colpo(i); this.suono('colpo'); this.api.buzz(30); C.tutti(i); C.guarda(i, c); });
    this.poi(1, () => { this.narra(this.tk ? 'Si alza il bicchiere…' : 'Si alzano i bicchieri…'); C.zitto(); V.forEach(k => C.umore(k, 'stupore')); C.umore(c, 'neutro'); });
    if (this.tk) this.poi(1.4, () => { C.alza(i, s.d[c]); this.suono('forte'); }); else { let n = 0; for (let k = 0; k < this.N; k++) { const g = (i + k) % this.N; if (s.d[g].length) this.poi(.7, () => { C.alza(g, s.d[g], 420, this.spento); n += this.conta(s.b[1], s.d[g]); this.suono('carta'); this.piatto(`<span>Trovati, su ${s.b[0]} dichiarati</span><br><b style="font:800 48px/1 Display,sans-serif;color:var(--yel)">${n}</b>`); }); } }
    this.poi(1.5, () => { const w = perde === i ? c : i; C.zitto(); if (perde >= 0) { C.umore(perde, 'male'); C.umore(w, perde === i ? 'ghigno' : 'ride'); if (c && !es) C.dice(c, this.frase(perde === c ? 'preso' : 'vero')); } else C.umore(i, 'ride'); V.forEach(k => C.umore(k, perde === c ? 'ride' : 'incerto')); });
    this.poi(.7, () => { this.vis = [...s.v]; this.mostraVite(); if (perde >= 0) C.colpo(perde); this.suono(perde === 0 ? 'no' : !i || !c ? 'oro' : 'forte'); });
  }
  a_avanti() { const s = this.s; if (s.f !== 'scopri' || !this.quieto) return; s.giri++; const vivi = s.v.filter(Boolean).length; if (!this.vivo(0) || vivi === 1) { if (!this.tk) return this.chiudi(); s.f = 'erano'; s.tu = 0; this.fila = []; return this.disegna(); } s.tu = s.pr; const C = this.C; if (this.tk) C.copri(s.hol); this.tira(); C.zitto(); this.piatto(); if (!this.tk) this.giroNuovo(); else if (s.tu) this.rotola(s.tu); else this.poi(.8, () => { C.sposta(0, 650); C.fuoco(); C.F.forEach((_, k) => C.umore(k, 'neutro')); }); }
  a_erano() { if (this.s.f === 'erano') this.chiudi(); }
  chiudi() { const s = this.s, resto = s.v.filter(Boolean).length, w = this.vivo(0); this.score = (w ? 500 + s.v[0] * 60 : 0) + (this.N - resto) * 80; this.fine(w ? s.v[0] > 1 ? 3 : 2 : resto < 3 ? 1 : 0, [['Avversari usciti', w ? this.N - 1 : this.N - 1 - resto], ['Giri', s.giri], [this.tk ? 'Vite' : 'Dadi', s.v[0]]], w ? 'Hai vinto' : `${this.nome(s.v.indexOf(max(...s.v)))} resta in gioco`); }
  // ---------- Tokyo
  get io() { return !this.s.tu && this.quieto && this.s.f !== 'scopri' && this.s.f !== 'erano'; }
  a_credo() { const s = this.s; if (!this.io || s.f !== 'credi') return; this.crede(); }
  crede() { const s = this.s, C = this.C, i = s.tu; s.f = i ? 'dico' : 'scuoti'; const c = s.chi, v = VAL(s.d[c]), sotto = s.d[c]; s.ing[i + '.' + c] = v < s.b[0] ? 1 : 0; this.occhio([i], c, v); if (i) this.segna('rea', i, [s.b[0], 0]); else { this.segna('tac', c, [s.b[0], v]); s.vi = v; } const D = () => this.r.int(1, 6); s.d = s.v.map((_, k) => k === i && k ? [D(), D()] : []); if (i) { this.poi(1.3, () => { C.umore(i, 'crede'); C.dice(i, this.frase('crede')); this.suono('si'); }); this.rotola(i); } else { this.poi(1.2, () => { C.zitto(); C.fuoco(); C.alza(0, sotto); this.suono('carta'); }); } }
  // il taccuino: che cosa ha detto ognuno e che cosa aveva (tac), a che cosa ha creduto (rea)
  segna(q, k, x) { const L = this.s[q][k] ||= []; L.unshift(x); L.length = min(12, L.length); }
  // chi crede guarda sotto il bicchiere prima di tirare: è così che si impara a conoscere chi ha dichiarato
  tacc(q, k, alto) { const L = (this.s[q][k] || []).slice(0, alto ? 8 : 4), t = q === 'tac' ? ([d, v]) => `<i style="background:${v >= d ? '#1f6b45' : '#8c2f28'}">${dT(d)}${v >= d ? ' vero' : `, era ${dT(v)}`}</i>` : ([d, n]) => `<i style="background:${n ? '#8c2f28' : '#1f6b45'}">${dT(d)} ${n ? 'no' : 'sì'}</i>`; return `<div class="dub-t${alto ? ' al' : ''}"><b>${q === 'tac' ? this.nome(k) : `${this.nome(k)} ci crede?`}</b>${L.length ? L.map(t).join('') : '<span class="dim">ancora niente da ricordare</span>'}</div>`; }
  a_scuoti() { const s = this.s; if (!this.io || s.f !== 'scuoti') return; s.f = 'dico'; s.vi = null; this.C.copri(0); s.d[0] = [this.r.int(1, 6), this.r.int(1, 6)]; this.rotola(0); }
  a_dt(i) { const s = this.s; if (!this.io || s.f !== 'dico' || s.b && +i <= s.b[0]) return; this.offre([+i]); }
  // quanto k sospetta dell'ultima dichiarazione, da 0 a 1, con quello che può sapere
  sospetto(k) { const s = this.s; if (!s.b) return 0; if (!this.tk) { const m = s.d[k]; return 1 - bin(this.tot - m.length, s.pal || s.b[1] === 1 ? 1 / 6 : 1 / 3, s.b[0] - this.conta(s.b[1], m)); } return dubbio(s.car[k][1], s.b[0], s.da ?? -1, s.ing[k + '.' + s.chi], this.lv, s.occhi[k + '.' + s.chi]); }
  // chi ha guardato sotto il bicchiere si ricorda com’era
  occhio(L, c, v) { const s = this.s; for (const k of L) if (k && k !== c) ricorda(s.occhi[k + '.' + c] ||= {}, s.b[0], s.da ?? -1, v); }
  // ---------- avversari
  ia() {
    const s = this.s, i = s.tu, r = this.r, [, men, dub] = GENTE[s.G[i - 1]], L = this.lv, mio = s.d[i], io0 = s.chi === 0 ? s.bug[0] / s.bug[1] : null;
    if (this.tk) {
      if (s.f === 'credi') { const p = this.sospetto(i), dub = r() < p; this.soppesa(i, dub ? max(.12, p - .5) : min(-.12, p - .5)); return this.poi(.1, () => dub ? this.dubita(i) : this.crede()); }
      const d = dichiara(s.car[i][0], VAL(mio), s.b ? s.b[0] : -1, L, r); this.pensa(i); return this.poi(.1, () => this.offre([d]));
    }
    const tot = this.tot, ig = tot - mio.length, P = f => s.pal || f === 1 ? 1 / 6 : 1 / 3, fid = f => { let e = 0; if (s.b && s.b[1] === f && L) e = .5 * (1 - (io0 ?? .35)); return e; };
    const pr = (q, f) => bin(ig, P(f), q - this.conta(f, mio) - (fid(f) > .3 ? 1 : 0));
    if (s.b) { const p = pr(s.b[0], s.b[1]) + (r() - .5) * [.3, .14, .06][L], so = .2 + dub * .32; const op = this.opz(pr, men, tot); this.pensa(i); this.soppesa(i, so - p + (op ? 0 : .3)); if (!op || p < so && p < op.p + .08) return this.poi(.1, () => this.dubita(i)); if (L === 2 && s.v[i] < 4) { const e = pr(s.b[0], s.b[1]) - pr(s.b[0] + 1, s.b[1]); if (e > .42 && op.p < .4) return this.poi(.1, () => this.dubita(i, 1)); } return this.poi(.1, () => this.offre([...op.q, op.p < .4])); }
    const o = this.opz(pr, men, tot); this.pensa(i); return this.poi(.1, () => this.offre([...o.q, o.p < .4]));
  }
  pensa(i) { const C = this.C; this.poi(1 + this.r() * .8, () => { if (this.s.b === null || !this.tk) C.fuoco(i); C.tutti(i, i); C.umore(i, 'pensa'); this.narra(`${this.nome(i)} sceglie che cosa dire.`); }); }
  opz(pr, men, tot) { const s = this.s, r = this.r, l = []; for (let f = 1; f < 7; f++) { const m = this.minimo(f); for (let q = m; q <= min(tot, m + 3); q++) l.push({ q: [q, f], p: pr(q, f), v: 0 }); } if (!l.length) return null; const caso = [.3, .18, .1][this.lv]; for (const o of l) o.v = o.p + (o.p > .55 ? o.q[0] / tot * .7 : 0) + (r() - .5) * caso + (r() < men * .3 ? .25 : 0); return l.sort((a, b) => b.v - a.v)[0]; }
  svelto() { if (this.fila.length) this.att = 0; }
  tempo(now) {
    this.C.vivi(now); if (this.over || now < this.att) return; const s = this.s;
    if (this.fila.length) { const [d, f] = this.fila.shift(); f(); this.att = now + d * this.ritmo; if (this.tardi !== s.f + s.tu) { this.tardi = s.f + s.tu; this.disegna(); } return; }
    if (!this.quieto) { this.quieto = true; this.salva(); this.disegna(); } if (s.tu && s.f !== 'scopri') { this.quieto = false; this.ia(); }
  }
  passo() { if (this.over) return; const s = this.s; if (this.fila.length) { this.fila.shift()[1](); this.att = 0; if (!this.fila.length && (!s.tu || s.f === 'scopri')) { this.quieto = true; this.disegna(); } return; } if (s.tu && s.f !== 'scopri') return this.ia(); this.quieto = true; super.passo(); }
  // la scena resta sempre la stessa: si ridisegnano solo la riga in alto e i comandi
  disegna() { if (!this.C || this.over) return; if (!this.C.el.isConnected) { this.el.innerHTML = '<div class="testa" id="d-su" style="flex-wrap:nowrap;white-space:nowrap"></div><div id="d-giu" class="col" style="gap:9px"></div>'; this.el.querySelector('#d-su').after(this.C.el); } const [a, b] = this.parti(); for (const [q, h] of [['#d-su', a], ['#d-giu', b]]) { const e = this.el.querySelector(q); if (e._h !== h) { e._h = h; e.innerHTML = h; } } }
  parti() {
    const s = this.s, io = this.io, sco = s.f === 'scopri' && this.quieto, N0 = this.vis.reduce((a, b) => a + b, 0), testa = `<b>${this.tk ? 'Tokyo' : `${N0} dadi in gioco`}</b>${s.pal && !this.tk ? '<span style="color:var(--yel)">Giro secco: uno non jolly</span>' : ''}`, riga = (t, x = '') => `<p style="height:46px;margin:0;font-size:17px;line-height:1.3;display:flex;align-items:center;${x}"><span>${t}</span></p>`;
    this.C.el.style.display = s.f === 'erano' ? 'none' : ''; if (s.f === 'erano') return ['<b>Com’erano fatti</b>', `<div class="col" style="gap:10px">${s.car.slice(1).map(([a, b], k) => { const n = this.nome(k + 1); return `<div style="font-size:16px;line-height:1.3"><b style="font-size:19px;color:${coloreDi(n)}">${n}</b><br>${cap(DICE[a].t)}.<br>${cap(DUBITA[b].t)}.<br><span class="dim">${capito(s.occhi[k + 1 + '.0'])}.</span></div>`; }).join('')}</div>` + bt('Avanti', 'erano', '', { c: 'y c' })];
    if (sco) return [testa, `<p style="font-size:19px;line-height:1.35;min-height:${this.tk ? 96 : 110}px;margin:0">${s.sc.t}</p>${segue('avanti', quanto(0, s.sc.t) + 1)}`];
    if (this.tk) {
      if (s.f === 'scuoti' && io) return [testa, riga(s.b ? `${s.vi != null ? s.vi >= s.b[0] ? `Era vero: ${dT(s.vi)}.` : `C’era ${dT(s.vi)}: non era vero.` : 'Ci credi.'} Ora tira, e dichiara più di ${dT(s.b[0])}.` : 'Cominci tu.') + bt('Scuoti il bicchiere', 'scuoti', '', { c: 'y c', s: 'min-height:64px;font:800 30px/1 Display,sans-serif;text-transform:uppercase' }) + (s.chi ? this.tacc('tac', s.chi, 1) : '')];
      if (s.f === 'dico' && !s.tu && s.d[0].length && this.quieto) { const da = s.b ? s.b[0] : -1, v = VAL(s.d[0]); return [testa, riga(`Hai <b>${dT(v)}</b>. ${v > da ? 'Puoi dire la verità, o di più.' : 'Non basta: devi bluffare.'}`) + this.tacc('rea', this.dopo_(0)) + `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px">${SCALA.map((_, i) => `<button class="tb c" data-a="dt" data-v="${i}" style="min-height:44px;padding:0;${i === v ? 'background:var(--mint);color:var(--bg)' : i === 20 ? 'color:var(--yel)' : ''}"${i <= da ? ' disabled' : ''}>${dT(i)}</button>`).join('')}</div>`]; }
      return [testa, riga(io ? `${this.nome(s.chi)} dichiara <b>${dT(s.b[0])}</b>${s.da >= 0 ? `, dopo ${dT(s.da)}` : ''}.` : this.nar || '', io ? '' : 'color:var(--dim)') + `<div class="g2">${bt('Dubito', 'dubito', '', { c: 'r c', off: !io || s.f !== 'credi', s: 'min-height:64px' })}${bt('Ci credo', 'credo', '', { c: 'm c', off: !io || s.f !== 'credi', s: 'min-height:64px' })}</div>` + (s.chi ? this.tacc('tac', s.chi, 1) : '')];
    }
    const q = io ? this.scelta() : null, miei = s.d[0]?.length && this.visti !== false ? s.d[0].map(x => dado(x, 46)).join('') : '';
    return [testa, `<p style="margin:0;height:22px;font-size:16px;line-height:22px;white-space:nowrap;overflow:hidden;${io ? '' : 'color:var(--dim)'}">${io ? s.b ? `${this.nome(s.chi)} dichiara. Alzi o dubiti?` : 'Cominci tu.' : this.nar || ''}</p><div style="display:flex;gap:6px;height:48px;align-items:center;justify-content:center">${miei}</div><div style="display:flex;gap:6px;align-items:center"><button class="tb c" data-a="q" data-v="-1" data-no style="width:54px;font-size:24px"${io && q && q[0] > this.minimo(q[1]) ? '' : ' disabled'}>−</button><b style="flex:0 0 46px;text-align:center;font:800 34px/1 Display,sans-serif">${q ? q[0] : '·'}</b><button class="tb c" data-a="q" data-v="1" data-no style="width:54px;font-size:24px"${io && q && q[0] < this.tot ? '' : ' disabled'}>+</button><div style="flex:1;display:grid;grid-template-columns:repeat(6,1fr);gap:3px">${[1, 2, 3, 4, 5, 6].map(f => `<button data-a="f" data-v="${f}" data-no aria-label="${FAC[f]}" style="padding:6px 0;display:grid;place-items:center;border-radius:8px;${q?.[1] === f ? 'background:var(--yel)' : ''};opacity:${io && this.minimo(f) <= this.tot ? 1 : .3}">${dado(f, 27)}</button>`).join('')}</div></div>${bt(q ? `Dichiara ${q[0]} × ${FAC[q[1]]}` : 'Dichiara', 'dichiara', '', { c: 'y c', off: !q })}<div class="g2">${bt('Dubito', 'dubito', '', { c: 'r c', off: !io || !s.b })}${bt('Esatto', 'esatto', '', { c: 'c', off: !io || !s.b })}</div>`];
  }
  get turnoVivo() { return true; }
  chiTocca() { const s = this.s; if (!s || s.f === 'scopri' || s.f === 'erano') return ''; return s.tu ? { n: this.nome(s.tu), c: coloreDi(this.nome(s.tu)) } : this.io ? 'tu' : ''; }
  html() { return ''; }
  mossa() { const s = this.s; if (s.f === 'scopri') return ['avanti']; if (s.f === 'erano') return ['erano']; if (s.tu) return ['nulla']; if (this.tk) { if (s.f === 'scuoti') return ['scuoti']; if (s.f === 'credi') return s.b[0] > 13 ? ['dubito'] : ['credo']; const v = VAL(s.d[0]), da = s.b ? s.b[0] : -1; return ['dt', v > da ? v : min(20, da + 1)]; } if (s.b) { const ig = this.tot - s.v[0], p = bin(ig, s.b[1] === 1 || s.pal ? 1 / 6 : 1 / 3, s.b[0] - this.conta(s.b[1], s.d[0])); if (p < .35 || !this.scelta()) return ['dubito']; } this.scelta(); return ['dichiara']; }
}
