import { segue } from '../../js/tavolo.js';
import { Tavolo, bt, esc, clamp } from '../../js/tavolo.js';
import { scorta } from '../../js/scorta.js';
import { icona, illustra, viso, donna } from '../../js/illustra.js';
import { carica } from '../../js/parole.js';
import { VERSI } from './versi.js';
import { DEFINIZIONI } from './definizioni.js';
import { TIPI, FAMIGLIE, SENSI } from './tipi.js';
import { lega, piana, diagramma, ALTRE3 } from './schemi.js';
import { Anima, segnaposto, mini, riga } from './anima.js';
const ID = 'doppiofondo', QUANTI = 6, UNA = new Set(['indovinello', 'bisenso', 'accento', 'palindromo']); let D;
const TUTTI = () => [...VERSI(), ...DEFINIZIONI(), ...scorta.pacchetti(ID)], trova = id => TUTTI().find(g => g.id === id);
// difficoltà 1-10; dal livello 8 in su, nelle definizioni, una sparisce
export const dura = g => clamp(g.k === 'def' ? Math.round(TIPI[g.t].d * 1.55 + (Math.max(...g.P.map(w => w.length)) > 7 ? 1 : 0)) : (g.d || 3) * 2 - (TIPI[g.t].d < 2 ? 1 : 0), 1, 10);
// la figura della pagina: il soggetto apparente dei versi (scena, o ritratto se è una persona); per le definizioni, il disegno dello schema
const NONGENTE = /^(DISCORS|DITTA|DAL |IL DUBBIO|LA BARACCA|IN |VIAGGIO|LA CASA|DOMENICA|GUAI|PREMIO|LO STRAPPO|MALE|SETTIMANA|FERRAGOSTO|RICORD|CINEMA|AVVENTURA|SERATA|LA GITA|DERBY|IL PRANZO|FINE|LA SFORTUNA|VENDEMMIA|GITA|NOTTE|VITA|ROMANZO|L’ULTIMO|QUESTIONE|ASSEMBLEA|DOPO|L’INAUG|LO SPOG|LEZIONE|ADDIO|VACANZ|I |IL COMPLE|CASA|BUONA|LA BANDA|FESTA|AMORE|PRIMAVERA|BATTESIMO|DISPENSA|M’AMA|AFFARI|L’ALBA|IL VILL|UNA STORIA|STORIA|SICILIA|PRIMI|IL GIARD|LA MATTINA|CENA|TEMPORALE|SCACCHI|CUCINA|IL CIRCO|ALITO|SOTTOS|LA PROPOSTA)/;
const gente = t => !NONGENTE.test(t) && /^(IL|LO|LA|L’|UN|UNA|TIP|AMIC|VECCHI|COLLEGA|NOBILE|SIGNORA|MODELLA|MUSICISTA|DONNA|PARENTE|NIPOTE|CAMIONISTA|CAMERIERE|COMPAGNO|PESCATORE|SPOSA|MALATO|RAGAZZA|IMPIEGATO|BAGNANTE|NUOTATORE)/.test(t);
const figura = g => g.k === 'def' ? `<div class="df-pic df-sch">${mini(g.t, TIPI[g.t].e)}</div>` : `<div class="df-pic">${gente(g.ti) ? viso(g.ti.toLowerCase(), 104, { ruolo: g.ti.toLowerCase() }) : illustra(g.ti, { h: 116 })}</div>`;
const FASCE = { facile: 2, medio: 5, difficile: 9 }, TASTI = ['qertuiop', 'asdfghl', 'zcvbnm'];
const STILE = `<style>
.foglio.df-el{padding:10px max(12px,calc(50% - 290px)) env(safe-area-inset-bottom)}.foglio.df-el>*{max-width:none}
.foglio.df-el>.df-g{flex:1 1 0;min-height:0;display:grid;grid-template:44px minmax(60px,1fr) auto 44px 48px auto/100%;gap:6px;padding-bottom:10px;margin:0}
.df-h{display:flex;align-items:center;gap:8px;padding-right:58px;min-width:0}.df-h>b{font:800 19px/1.05 Display,sans-serif;flex:1;min-width:0}.df-h .tb{min-height:44px;padding:4px 11px;font-size:15px}
.df-ca{position:relative;background:#f4e9cf radial-gradient(circle at 18% 12%,#fff8e6 0,transparent 55%);color:#2a2118;border-radius:4px;box-shadow:0 1px 0 #fff8 inset,0 3px 12px #0007;font-family:"Noto Serif",Georgia,"Times New Roman",serif;overflow-y:auto;overscroll-behavior:contain}
.df-ca::after{content:"";position:absolute;inset:5px;border:1.5px solid #2a21183a;border-radius:2px;pointer-events:none}
.df-in{min-height:100%;padding:15px 16px;display:flex;flex-direction:column;justify-content:center;gap:9px}
.df-in h2{font:700 21px/1.12 "Noto Serif",Georgia,serif;text-align:center;letter-spacing:.03em;text-transform:none}.df-num{text-align:center;font-size:16px;color:#6b5a40}
.df-ca{container-type:size}.df-pic{display:none;justify-content:center;pointer-events:none}.df-pic>div{width:min(100%,250px);border-radius:4px;border:2px solid #2a2118}.df-sch .df-mini{width:150px;height:103px}@container (min-height:292px){.df-pic{display:flex}}
.df-v{font-size:clamp(16px,4.35vw,20px);line-height:1.36;padding:2px 6px 2px 10px;border-left:3px solid transparent;margin:0 auto;width:fit-content;max-width:100%}.df-v.on{border-color:#b8402a;background:#b8402a12}.df-v.ok{color:#2b6a45}.df-vs{display:flex;flex-direction:column;gap:4px;width:fit-content;margin:0 auto;max-width:100%}.df-vs .df-v{margin:0;width:auto}
.df-v sup{font:700 14px Body,sans-serif;color:#b8402a;margin-right:6px;vertical-align:baseline}
.df-ce{display:grid;gap:5px}.df-r{display:grid;grid-template-columns:22px 1fr;align-items:center;min-height:40px;border-radius:7px;width:100%}.df-r>em{font:800 17px Display,sans-serif;color:var(--dim);text-align:center}.df-r.on{background:#ffffff14}.df-r.on>em{color:var(--yel)}
.df-cs{display:grid;grid-template-columns:repeat(var(--n),minmax(0,38px));gap:3px;justify-content:center;padding-right:22px}
.df-c{height:38px;min-width:0;padding:0;border-radius:4px;background:#f4e9cf;color:#2a2118;font:700 21px/38px "Noto Serif",Georgia,serif;text-align:center;text-transform:uppercase}.df-c.f{color:#2a211870;background:#e6d8b6}.df-c.q{box-shadow:0 0 0 3px var(--yel)}.df-c.ok{background:#a9dcb7;color:#123d24}.df-c.no{background:#f3b6a6}.df-c.dato{color:#9c5a00}
.df-m{display:flex;align-items:center;justify-content:center;text-align:center;font-size:16px;line-height:1.25;color:var(--ink);overflow:hidden}
.df-az{display:grid;grid-template-columns:1.7fr 1fr;gap:7px}.df-az .tb{min-height:46px;padding:4px 8px;text-align:center;font-size:16px}
.df-k{display:grid;gap:5px}.df-k>div{display:grid;grid-template-columns:repeat(16,1fr);gap:5px 0}.df-k button{grid-column:span 2;margin:0 2px;height:46px;border-radius:7px;background:var(--up);font:700 21px Body,sans-serif;text-transform:uppercase;touch-action:manipulation}.df-k button:active{background:var(--yel);color:var(--bg)}.df-k .c1{grid-column:2/span 2}.df-k .canc{grid-column:span 4;font-size:15px;text-transform:none;background:#5a2f2a}
.df-an{position:relative;width:100%}.df-t{position:absolute;left:0;top:0;border-radius:4px;border:1.5px solid #2a2118;background:#fffaf0;font:700 20px "Noto Serif",Georgia,serif;font-style:normal;text-align:center;color:#2a2118;will-change:transform}.df-t.c0{background:#f0c3b6}.df-t.c1{background:#b9dbe6}.df-t.c2{background:#d9c6ea}.df-t.nu{background:#a9dcb7}.df-t.via{background:#d2452f;color:#fff}.df-t.vo{z-index:2}.df-tv{border-style:dashed;border-color:#2a211855;background:none}
.df-cap{min-height:48px;text-align:center;font:400 17px/1.35 Body,sans-serif;display:flex;align-items:center;justify-content:center}
.df-pa{position:relative;height:44px;text-align:center}.df-pa b{position:absolute;inset:0;font-size:27px;line-height:44px;text-transform:uppercase;transition:opacity .5s}.df-pa .p1,.df-gira .df-pa .p0{opacity:0}.df-gira .df-pa .p1{opacity:1}
.df-due{display:grid;grid-template-columns:1fr 1fr;gap:10px}.df-se{border:1.5px solid #2a211855;border-radius:6px;padding:10px 8px;text-align:center;font:400 16px/1.25 Body,sans-serif;transition:opacity .5s,transform .5s;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:96px}.df-se.s1,.df-gira .df-se.s0{opacity:.28;transform:scale(.94)}.df-gira .df-se.s1{opacity:1;transform:none}
.df-riga{text-align:center;font-size:18px;letter-spacing:.04em;line-height:1.5}.df-riga s{color:#c2412c;opacity:.75}.df-w{white-space:nowrap}
.df-el .df-pg{background:#f4e9cf;color:#2a2118;border-radius:4px;padding:16px 14px;font-family:"Noto Serif",Georgia,serif;display:flex;flex-direction:column;gap:12px;box-shadow:0 3px 12px #0007}
.df-pg h2{font:700 25px/1.12 "Noto Serif",Georgia,serif;text-transform:none;text-align:center}.df-pg h3{font:700 19px/1.2 "Noto Serif",Georgia,serif;text-transform:none;border-bottom:1.5px solid #2a211844;padding-bottom:4px;margin-top:6px}.df-pg p{line-height:1.42}.df-fo{font:400 14px/1.35 Body,sans-serif;color:#6b5a40}
.df-sp{display:grid;grid-template-columns:44px 1fr;gap:2px 11px;padding-top:10px;border-top:1px solid #2a211830}.df-nu{grid-row:1/4;margin-top:3px;width:44px;height:44px;border-radius:50%;border:2px solid #6b5a40;color:#6b5a40;font:700 21px/40px "Noto Serif",Georgia,serif;text-align:center}.df-sp svg{grid-row:1/4;margin-top:3px}.df-sp i{font-size:16px;line-height:1.35}.df-sp b{font-size:20px;color:#2b6a45;text-transform:uppercase}.df-sp p{font:400 16px/1.38 Body,sans-serif}
.df-li{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.df-li button{display:grid;grid-template-columns:58px 1fr;align-items:center;gap:7px;text-align:left;background:#fffaf0;border:1.5px solid #2a211840;border-radius:7px;padding:7px 6px;min-height:62px;font:700 15px/1.15 Body,sans-serif;color:#2a2118}.df-li small{display:block;font:400 14px/1.2 Body,sans-serif;color:#6b5a40;margin-top:2px}.df-mini{width:58px;height:40px}
@media (max-width:374px){.df-li{grid-template-columns:minmax(0,1fr)}}
@media (max-height:680px) and (orientation:portrait){.foglio.df-el>.df-g{gap:4px;padding-bottom:4px;grid-template-rows:44px minmax(60px,1fr) auto 40px 44px auto}.df-c{height:34px;line-height:34px}.df-r{min-height:36px}.df-in{gap:5px;padding:10px 12px}.df-k button{height:43px}.df-m{font-size:15px}.df-in h2{font-size:19px}}
@media (orientation:landscape) and (max-height:560px){.foglio.df-el{padding:8px 12px 0}.foglio.df-el>.df-g{grid-template:44px auto 34px 44px 1fr/minmax(0,1fr) minmax(0,1.05fr);grid-template-areas:"h ce" "ca ce" "ca m" "ca az" "ca k";gap:4px 12px;padding-bottom:6px;grid-template-rows:44px auto 34px 44px 1fr}.df-g .df-h{grid-area:h;padding-right:0}.df-g .df-ca{grid-area:ca}.df-g .df-ce{grid-area:ce;padding-right:50px;align-content:start}.df-g .df-m{grid-area:m;font-size:15px}.df-g .df-az{grid-area:az}.df-g .df-k{grid-area:k;align-content:end}.df-k button{height:40px}.df-c{height:32px;line-height:32px}.df-r{min-height:34px}.df-az .tb{min-height:42px}.df-li{grid-template-columns:repeat(3,1fr)}.df-v{font-size:17px}.df-in{padding:12px}}
</style>`;
export default class extends Tavolo {
  static async prepara() { try { D = await carica('it'); } catch { D = null; } }
  constructor(api) { super(api); this.el.classList.add('df-el'); this.vive = []; this.t0 = {}; this.avvia(); this.score = this.s.pt || 0; }
  nuova() { return { pagina: 'indice', solo: '', i: 0, pt: 0, E: [], usate: [], id: '' }; }
  // ---- quale gioco viene dopo
  get stile() { return this.api.opt.stile || 'tutto'; }
  get liv() { const f = FASCE[this.api.opt.livello]; return f ?? this.api.load('liv') ?? 2; }
  serbatoio(t) { const st = this.stile; return TUTTI().filter(g => TIPI[g.t] && (!t || g.t === t) && (st === 'tutto' || (g.k === 'def') === (st === 'def'))); }
  scegli() {
    const s = this.s, v = new Set(scorta.viste(ID)), T = this.serbatoio(s.solo), P = (T.length ? T : TUTTI().filter(g => g.t === s.solo)).filter(g => !s.E.some(e => e.id === g.id)), n = P.filter(g => !v.has(g.id)), L = n.length ? n : P.length ? P : T, l = this.liv, ult = s.E.at(-1)?.t;
    // vicino al livello, un tipo diverso da quello di prima, e niente parole già uscite in questa pagina; versi e definizioni si alternano
    const voto = g => Math.abs(dura(g) - l) * 1.1 + (g.t === ult ? 3 : 0) + s.E.filter(e => e.t === g.t).length * 1.3 + (g.P.some(w => s.usate.includes(piana(w))) ? 6 : 0) + (this.stile === 'tutto' ? (g.k === 'def') === (s.E.length % 2 === 1) ? 0 : 1.6 : 0) + this.r() * 2;
    return L.map(g => [voto(g), g]).sort((a, b) => a[0] - b[0])[0][1];
  }
  apri(g) { const s = this.s, una = UNA.has(g.t) || g.P.length < 2, R = una ? [piana(g.P[0])] : g.P.map(piana); const forte = g.k === 'def' && (this.api.opt.livello === 'difficile' || !FASCE[this.api.opt.livello] && this.liv >= 8) && ALTRE3.has(g.t); Object.assign(s, { pagina: 'gioco', id: g.id, w: R.map(x => ' '.repeat(x.length)), r: 0, c: 0, ok: R.map(() => 0), h: R.map(() => 0), dati: [], leg: 0, costo: 0, msg: '', err: -1, forse: 0, muto: forte ? 1 + this.r.int(0, 1) : -1, sv: 0 }); s.usate.push(...R); }
  get g_() { return this.cur?.id === this.s.id ? this.cur : this.cur = trova(this.s.id) || VERSI()[0]; }
  get R() { const g = this.g_; return UNA.has(g.t) ? [piana(g.P[0])] : g.P.map(piana); }
  // lettere legate fra loro dallo schema: ogni casella con quelle che devono essere uguali
  classi() { const g = this.g_; if (this.cl?.id === g.id) return this.cl.m; const L = lega(g.t, g.P)?.[0], m = {}, u = (a, b) => { const A = m[a] ??= [a], B = m[b] ??= [b]; if (A !== B) { A.push(...B); for (const x of B) m[x] = A; } }; if (L && !['indovinello', 'bisenso', 'accento'].includes(g.t)) L.M.forEach((S, k) => S.forEach(([w, i]) => u(`${L.a}.${k}`, `${w}.${i}`))); this.cl = { id: g.id, m }; return m; }
  lett(r, c) { const s = this.s, x = s.w[r][c]; if (x !== ' ') return [x, 0]; if (s.leg) for (const k of this.classi()[`${r}.${c}`] || []) { const [a, b] = k.split('.'), y = s.w[a]?.[b]; if (y && y !== ' ') return [y, 1]; } return [' ', 0]; }
  parola(r) { return [...this.s.w[r]].map((_, c) => this.lett(r, c)[0]).join(''); }
  metti(r, c, x) { const s = this.s; s.w[r] = s.w[r].slice(0, c) + x + s.w[r].slice(c + 1); }
  libera(r, da = 0) { const n = this.s.w[r].length; for (let i = 0; i < n; i++) { const c = (da + i) % n; if (this.lett(r, c)[0] === ' ') return c; } return -1; }
  prossimaRiga() { const s = this.s; for (let k = 1; k <= s.ok.length; k++) { const r = (s.r + k) % s.ok.length; if (!s.ok[r]) { s.r = r; s.c = Math.max(0, this.libera(r)); return; } } }
  // ---- comandi
  a_gioca(t) { const s = this.s; s.solo = t; s.E = []; s.usate = []; s.i = 0; s.pt = 0; this.score = 0; this.apri(this.scegli()); this.suono('carta'); }
  a_ripiglia() { this.s.pagina = this.s.id && !this.s.sv ? 'gioco' : 'soluzione'; }
  a_indice() { this.s.pagina = 'indice'; this.suono('carta'); }
  a_spiega(t) { const s = this.s; s.tipo = t || this.g_.t; s.da = s.pagina === 'tipo' ? s.da : s.pagina; s.pagina = 'tipo'; this.t0 = {}; this.suono('carta'); }
  a_giratipo(d) { const L = FAMIGLIE.flatMap(f => f[1]), i = L.indexOf(this.s.tipo); this.s.tipo = L[(i + +d + L.length) % L.length]; this.t0 = {}; this.el.scrollTop = 0; }
  a_torna() { this.s.pagina = this.s.da || 'indice'; }
  a_casella(v) { const s = this.s, [r, c] = v.split('.').map(Number); s.r = r; s.c = c; s.err = -1; s.forse = 0; }
  a_l(x) {
    const s = this.s; if (s.ok[s.r]) this.prossimaRiga(); const r = s.r; if (s.ok[r]) return; s.err = -1; s.msg = ''; s.forse = 0; const n = s.w[r].length, dato = c => s.dati.includes(r + '.' + c); let c = s.c;
    // sopra una lettera data: se è la stessa si va avanti, altrimenti vale per la casella dopo
    if (dato(c) && s.w[r][c] !== x) for (let k = 0; dato(c) && k < n; k++) c = (c + 1) % n; if (!dato(c)) this.metti(r, c, x); if (c + 1 < n) s.c = c + 1; else { const l = this.libera(r); s.c = l < 0 ? c : l; } this.guarda(r);
  }
  a_canc() { const s = this.s, r = s.r; if (s.ok[r]) return; s.err = -1; s.forse = 0; s.msg = ''; let c = s.c; if (s.w[r][c] === ' ' || s.dati.includes(r + '.' + c)) for (let k = c - 1; k >= 0; k--) if (s.w[r][k] !== ' ' && !s.dati.includes(r + '.' + k)) { c = k; break; } if (!s.dati.includes(r + '.' + c)) this.metti(r, c, ' '); s.c = c; }
  guarda(r) {
    const s = this.s, R = this.R; for (let k = 0; k < R.length; k++) if (!s.ok[k] && this.parola(k) === R[k]) { s.w[k] = R[k]; s.ok[k] = 1; this.suono('si'); if (k === s.r) this.nuovaOk = k; }
    if (s.ok.every(Boolean)) return this.risolto(); if (s.ok[r]) return this.prossimaRiga(); if (this.libera(r) >= 0) return;
    const W = R.map((_, k) => this.parola(k)), piene = W.every(w => !w.includes(' ')), vale = W.every((w, k) => s.ok[k] || D?.ha(w)), altra = !UNA.has(this.g_.t) && piene && vale && lega(this.g_.t, W) && new Set(W).size === W.length;
    if (altra) { if (s.muto >= 0 && W.every((w, k) => k === s.muto || w === R[k])) { s.altre = W; return this.risolto(); } s.forse = 1; s.msg = 'Le lettere tornano, ma il gioco pensava ad altre parole. Anche i versi tornano?'.replace('i versi', this.g_.k === 'def' ? 'le definizioni' : 'i versi'); return; }
    s.err = r; this.suono('no'); this.api.buzz(30); s.msg = D && !D.ha(W[r]) ? `«${W[r].toUpperCase()}» non è nel vocabolario.` : 'Non è questa. Tocca una casella per cambiarla.';
  }
  a_buona() { this.s.altre = this.R.map((_, k) => this.parola(k)); this.risolto(); }
  a_ripensa() { this.s.forse = 0; this.s.msg = ''; }
  passi(r) { const g = this.g_, s = this.s; return [...(g.te && s.muto !== r ? ['tema'] : []), ...(!['indovinello', 'bisenso', 'accento'].includes(g.t) && !s.leg ? ['legami'] : []), 'lettera', 'lettera', 'parola']; }
  // il prossimo indizio per la parola attiva
  prossimo() { const s = this.s, r = s.r, g = this.g_, date = s.dati.filter(x => x.startsWith(r + '.')).length; if (g.te && !(s.h[r] & 1)) return 'tema'; if (!s.leg && !['indovinello', 'bisenso', 'accento'].includes(g.t)) return 'legami'; return date === 0 ? 'iniziale' : date < Math.min(3, Math.floor(this.R[r].length / 2)) ? 'lettera' : 'parola'; }
  a_indizio() {
    const s = this.s; if (s.ok[s.r]) this.prossimaRiga(); const r = s.r, R = this.R, q = this.prossimo(); s.err = -1; s.forse = 0; s.msg = '';
    if (q === 'tema') { s.h[r] |= 1; s.costo += 10; } else if (q === 'legami') { s.leg = 1; s.costo += 10; s.msg = 'Da ora le lettere che scrivi passano da sole alle altre parole.'; }
    else if (q === 'parola') { s.w[r] = R[r]; s.costo += 40; } else { const L = [...R[r]].map((_, c) => c).filter(c => !s.dati.includes(r + '.' + c)), c = q === 'iniziale' ? 0 : L[this.r.int(0, L.length - 1)]; this.metti(r, c, R[r][c]); s.dati.push(r + '.' + c); s.costo += 15; const l = this.libera(r); if (l >= 0) s.c = l; }
    this.suono('carta'); if (this.libera(r) < 0) this.guarda(r); else for (let k = 0; k < R.length; k++) if (!s.ok[k] && this.parola(k) === R[k]) { this.guarda(k); break; }
  }
  a_svela() { const s = this.s; if (!s.chiedi) { s.chiedi = 1; return; } s.chiedi = 0; s.sv = 1; s.w = this.R.slice(); this.chiudi(0); }
  a_nosvela() { this.s.chiedi = 0; }
  risolto() { const s = this.s; s.sv = 0; this.suono('vinci'); this.chiudi(1); }
  chiudi(ok) {
    const s = this.s, g = this.g_, p = ok ? Math.max(10, 60 + dura(g) * 8 + (s.muto >= 0 ? 30 : 0) - s.costo) : 0; s.E.push({ id: g.id, t: g.t, ok, p, costo: s.costo }); s.pt += p; this.score = s.pt; s.preso = p; scorta.segna(ID, g.id);
    if (!FASCE[this.api.opt.livello]) { const l = this.liv; this.api.save('liv', clamp(l + (ok ? s.costo <= 10 ? 1 : s.costo <= 45 ? .5 : 0 : -1), 1, 10)); }
    s.sv = 1; s.fatto = ok; s.pagina = 'soluzione'; s.chiedi = 0; this.t0 = {}; s.i++;
  }
  a_avanti() { const s = this.s; if (s.E.length >= QUANTI) { const b = s.E.filter(e => e.ok).length, pul = s.E.filter(e => e.ok && e.costo <= 10).length, q = scorta.conto(ID, VERSI().length + DEFINIZIONI().length); return this.fine(pul >= 5 ? 3 : b >= 5 ? 2 : b >= 3 ? 1 : 0, [['Risolti', `${b} su ${s.E.length}`], ['Con un indizio al massimo', pul], ['Livello', Math.round(this.liv)], ['Mai visti', `${q.nuove} su ${q.t}`]], b === s.E.length ? 'Pagina completa' : ''); } s.altre = null; this.apri(this.scegli()); this.suono('carta'); }
  // ---- pagine
  html() { return STILE + this['p_' + (this.s.pagina || 'indice')](); }
  p_indice() {
    const s = this.s, v = new Set(scorta.viste(ID)), T = this.serbatoio(), n = {}, q = {}; for (const g of T) { q[g.t] = (q[g.t] || 0) + 1; if (!v.has(g.id)) n[g.t] = (n[g.t] || 0) + 1; } const nu = Object.values(n).reduce((a, b) => a + b, 0), corso = s.id && s.E.length < QUANTI;
    return `<div class="df-h" style="min-height:44px"><b style="font-size:24px">Versi a doppio fondo</b></div>${bt(corso ? 'Riprendi la pagina' : `Una pagina mista<small>${QUANTI} giochi di tipo diverso</small>`, corso ? 'ripiglia' : 'gioca', '', { c: 'y c' })}${corso ? bt(`Ricomincia mista<small>${QUANTI} giochi di tipo diverso</small>`, 'gioca', '', { c: 'c' }) : ''}<div class="df-pg"><p style="text-align:center">Ogni gioco ha la sua regola. Toccane uno per vedere come funziona, o per fare solo quello.<br><span class="df-fo">${nu ? `Giochi mai visti: ${nu} su ${T.length}` : `Li hai visti tutti, ${T.length} su ${T.length}`}</span></p>${FAMIGLIE.map(([f, L]) => `<h3>${f}</h3><div class="df-li">${L.map(t => `<button data-a="spiega" data-v="${t}">${mini(t, TIPI[t].e)}<span>${TIPI[t].n}<small>${n[t] ? `${n[t]} da vedere` : q[t] ? 'visti tutti' : 'solo spiegazione'}</small></span></button>`).join('')}</div>`).join('')}<p class="df-fo">Nomi e regole: Wikipedia in italiano, voci Enigmistica, Schema enigmistico e quelle dei singoli giochi. Versi e definizioni sono scritti per questa raccolta.</p></div>`;
  }
  sensiE(t) { return t === 'indovinello' ? [['pare qualcuno con i denti in bocca', 'denti', 'chi?'], ['sono i denti del pettine', 'pettine', 'pettine']] : SENSI[t]; }
  p_tipo() {
    const s = this.s, T = TIPI[s.tipo], q = this.serbatoio(s.tipo).length, diag = diagramma(s.tipo, T.e), S = this.sensiE(s.tipo);
    return `<div class="df-h">${bt('Indietro', 'torna')}<b></b></div><div class="df-pg" data-f="tipo"><h2>${T.n}</h2><p style="font-size:18px;text-align:center" data-f="regola">${T.r}</p>${s.tipo === 'indovinello' ? '<p style="text-align:center;font-size:18px"><b style="font-size:16px">UN TIPO TUTTO DENTI</b><br><i>Ha tanti denti, e non ha mai mangiato.</i></p>' : ''}${segnaposto(s.tipo, T.e, S)}<p class="df-cap"></p>${riga(s.tipo, T.e)}<p class="df-num">${UNA.has(s.tipo) ? `Il numero dice quante lettere ha: ${diag}` : `I numeri dicono quante lettere ha ogni parola: <span class="df-w">${diag}</span>`}</p><p class="df-fo" style="text-align:center">Fonte: it.wikipedia.org, voce «${T.f}».</p></div><div class="fondo giu"><div style="display:grid;grid-template-columns:auto 1fr auto;gap:8px">${bt('Prima', 'giratipo', -1)}${s.da === 'indice' ? bt(q ? `Gioca solo questi (${q})` : 'Gioca una pagina mista', 'gioca', q ? s.tipo : '', { c: 'y c' }) : bt('Torna al gioco', 'torna', '', { c: 'y c' })}${bt('Dopo', 'giratipo', 1)}</div></div>`;
  }
  testa() { const s = this.s, g = this.g_; return `<div class="df-h"><b>${TIPI[g.t].n}</b>${bt('Come funziona', 'spiega', g.t)}</div>`; }
  p_gioco() {
    const s = this.s, g = this.g_, R = this.R, N = Math.max(...R.map(w => w.length)), una = R.length === 1, verso = g.k !== 'def', nomi = R.map((_, k) => una ? '' : k === R.length - 1 && ALTRE3.has(g.t) ? '=' : k + 1);
    const V = g.v.map((L, k) => { const r = una ? 0 : k; return `<p class="df-v${!una && r === s.r && !s.ok[r] ? ' on' : ''}${s.ok[r] ? ' ok' : ''}" data-a="casella" data-v="${r}.${Math.max(0, this.libera(r))}" data-no>${una ? '' : `<sup>${nomi[k]}</sup>`}${s.muto === k ? '<i>Nessuna definizione: la trovi con lo schema.</i>' : L.map(esc).join('<br>')}</p>`; });
    const tema = g.te && s.h[s.r] & 1 ? (una && g.te.length > 1 ? `Prima ${g.te[0]}, poi ${g.te[1]}.` : `Qui si parla di: ${g.te[s.r]}.`) : '', m = s.chiedi ? 'Vuoi vedere la soluzione? Questo gioco non darà punti.' : s.msg || tema || (s.muto >= 0 && s.r === s.muto ? 'Di questa non c’è definizione: guarda come si passa da una all’altra.' : `Gioco ${s.E.length + 1} di ${QUANTI}`);
    const NOMI = { tema: 'di che si parla', legami: 'lettere legate', iniziale: 'la prima lettera', lettera: 'una lettera', parola: 'la parola' };
    return `<div class="df-g">${this.testa()}<div class="df-ca"><div class="df-in">${figura(g)}${verso ? `<h2>${esc(g.ti)}</h2>` : ''}<p class="df-num">(${diagramma(g.t, g.P)})</p><div class="df-vs">${V.join('')}</div></div></div><div class="df-ce" style="--n:${N}">${R.map((w, r) => `<div class="df-r${r === s.r && !s.ok[r] ? ' on' : ''}"><em>${nomi[r]}</em><div class="df-cs">${[...w].map((_, c) => { const [x, f] = this.lett(r, c); return `<button class="df-c${s.ok[r] ? ' ok' : ''}${f ? ' f' : ''}${s.err === r ? ' no' : ''}${s.dati.includes(r + '.' + c) ? ' dato' : ''}${!s.ok[r] && r === s.r && c === s.c ? ' q' : ''}" data-a="casella" data-v="${r}.${c}" aria-label="Lettera ${c + 1}">${x === ' ' ? '' : x}</button>`; }).join('')}</div></div>`).join('')}</div><div class="df-m">${esc(m)}</div><div class="df-az">${s.forse ? bt('Sì, vale', 'buona', '', { c: 'm' }) + bt('Ci ripenso', 'ripensa') : s.chiedi ? bt('Sì, fammi vedere', 'svela', '', { c: 'r' }) + bt('No', 'nosvela') : bt('Indizio: ' + NOMI[this.prossimo()], 'indizio') + bt('Soluzione', 'svela')}</div><div class="df-k">${TASTI.map((t, i) => `<div>${[...t].map((x, k) => `<button data-a="l" data-v="${x}"${i === 1 && !k ? ' class="c1"' : ''}>${x}</button>`).join('')}${i === 2 ? '<button class="canc" data-a="canc">Cancella</button>' : ''}</div>`).join('')}</div></div>`;
  }
  p_soluzione() {
    const s = this.s, g = this.g_, T = TIPI[g.t], P = s.altre && !UNA.has(g.t) ? g.P.map((w, k) => s.altre[k] === piana(w) ? w : s.altre[k]) : g.P, verso = g.k !== 'def', una = g.P.length < 2, ult = s.E.length >= QUANTI;
    const S = g.t === 'indovinello' ? [[esc(g.ti.toLowerCase()), g.ti, 'pare…', gente(g.ti) ? 1 : 0], [esc(P[0]), P[0], 'invece è…']] : g.t === 'bisenso' || g.t === 'accento' ? g.v.map((v, k) => [esc(g.te ? g.te[k] : v[0]), v[0]]) : null;
    return `<div class="df-h"><b>${s.fatto ? `Risolto <span style="color:var(--mint)">+${s.preso}</span>` : 'La soluzione'}</b>${bt('Come funziona', 'spiega', g.t)}</div><div class="df-pg">${verso ? `<h2>${esc(g.ti)}</h2>` : ''}<p class="df-num">${T.n} (${diagramma(g.t, g.P)})</p>${segnaposto(g.t, P, S)}${riga(g.t, P)}${s.altre ? '<p class="df-fo">Le tue parole vanno bene lo stesso: lo schema regge. ' + (s.altre.some((w, k) => w !== piana(g.P[k])) ? `Il gioco pensava a: ${esc(g.P.join(', '))}.` : '') + '</p>' : ''}${g.P.map((w, k) => `<div class="df-sp">${icona(w + ' ' + (g.te?.[k] || ''), 44, '#6b5a40') || `<span class="df-nu">${una ? '?' : k === g.P.length - 1 && ALTRE3.has(g.t) ? '=' : k + 1}</span>`}<i>${g.v[k].map(esc).join('<br>')}</i><b>${esc(w)}</b><p>${esc(g.s?.[k] || '')}</p></div>`).join('')}<p class="df-fo">${T.r}</p></div><div class="fondo giu">${segue('avanti', 0, { t: ult ? 'Fine della pagina' : '' })}</div>`;
  }
  // la pagina del gioco ha già i suoi posti fissi
  ferme() { if (this.s.pagina !== 'gioco') super.ferme(); }
  dopo() { this.vive = [...this.el.querySelectorAll('.df-an')].map(e => new Anima(e, this.el.querySelector('.df-cap'), this.s.pagina === 'tipo' ? TIPI[this.s.tipo].p : null)); this.anima(this.now); }
  anima(now) { for (const a of this.vive || []) { const k = a.t + a.P; this.t0[k] ??= now; a.passo(Math.max(0, now - this.t0[k])); } }
  tempo(now) { if (this.larg !== this.el.clientWidth) { if (this.larg && this.vive?.length) this.disegna(); this.larg = this.el.clientWidth; } this.anima(now); }
  mossa() {
    const s = this.s, r = this.r(); if (s.pagina === 'indice') return s.id ? ['ripiglia'] : r < .3 ? ['spiega', 'zeppa'] : ['gioca', '']; if (s.pagina === 'tipo') return r < .5 ? ['giratipo', 1] : ['torna']; if (s.pagina === 'soluzione') return ['avanti'];
    if (r < .03) return ['spiega', this.g_.t]; if (s.forse) return ['ripensa']; if (s.chiedi) return ['nosvela']; if (r < .1) return ['indizio']; if (r < .16) return ['l', 'e']; if (s.err >= 0) return ['canc']; const R = this.R, i = s.ok[s.r] ? s.ok.indexOf(0) : s.r; for (let c = 0; c < R[i].length; c++) if (this.lett(i, c)[0] !== R[i][c]) { if (s.r !== i || s.c !== c) return ['casella', i + '.' + c]; return ['l', R[i][c]]; } return ['indizio'];
  }
  // ---- giochi nuovi con l'AI: le combinazioni le dà il gioco, già controllate; l'AI scrive solo i versi
  static async genera(ai) {
    const con = new Set([...VERSI(), ...scorta.pacchetti(ID)].map(g => g.t + g.P.map(piana).join())), L = DEFINIZIONI().filter(g => !con.has(g.t + g.P.map(piana).join()) && g.P.length > 1), C = []; while (C.length < 9) { const x = L[Math.floor(Math.random() * L.length)]; if (!C.includes(x) && !C.some(y => y.t === x.t)) C.push(x); }
    const st = { type: 'string' }, schema = { type: 'object', additionalProperties: false, required: ['giochi'], properties: { giochi: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['n', 'titolo', 'parti'], properties: { n: { type: 'integer' }, titolo: st, parti: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['verso', 'tema', 'spiegazione'], properties: { verso: st, tema: st, spiegazione: st } } } } } } } };
    const q = await ai.chiedi(`Sei un autore di enigmistica classica italiana. Per ogni combinazione qui sotto scrivi un gioco in versi originale, mai copiato da riviste. Il titolo è il soggetto apparente (breve, in maiuscolo). Per ogni parola, nell'ordine dato, un solo endecasillabo che nel senso apparente parla del soggetto del titolo e nel senso reale descrive lealmente la parola, giocando su espressioni a doppio senso. I versi, letti di seguito, devono stare insieme. Non usare mai nel titolo o nei versi le parole della soluzione né parole della stessa famiglia. Esempio, zeppa bocca / brocca, titolo LA CHIACCHIERONA: «È sempre aperta, quando si sbadiglia;» «è piena, e si rovescia sui bicchieri.» Tema: due o tre parole che dicono di che genere di cosa si tratta, senza svelarla. Spiegazione: una o due frasi semplici che dicono perché il verso indica quella parola. Non rivolgerti a chi gioca al maschile o al femminile. Se una combinazione non ti viene bene, saltala.\n\n${C.map((g, i) => `${i + 1}. ${TIPI[g.t].n}: ${g.P.join(' / ')} (${g.v.map(v => v[0]).join(' / ')})`).join('\n')}`, [], schema);
    return (q.giochi || []).map(x => { const c = C[x.n - 1]; return c && { t: c.t, d: 3, ti: String(x.titolo).toUpperCase().trim(), P: c.P, te: x.parti.map(p => p.tema), v: x.parti.map(p => [p.verso.trim()]), s: x.parti.map(p => p.spiegazione), k: 'versi' }; }).filter(g => g && buono(g)).slice(0, 6);
  }
}
// gli stessi controlli dei giochi scritti a mano: schema giusto, niente soluzione nei versi, righe che stanno nella pagina
export function buono(g) { const T = ' ' + [g.ti, ...g.v.flat(), ...g.te].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]+/g, ' ') + ' '; return !!lega(g.t, g.P) && g.v.length === g.P.length && g.s.length === g.P.length && g.te.every(Boolean) && g.s.every(Boolean) && g.ti.length > 2 && g.ti.length < 40 && g.v.flat().every(r => r.length > 14 && r.length < 64) && g.P.every(w => !T.includes(` ${piana(w)} `)); }
