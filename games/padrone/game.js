// Dou Dizhu: scuola, partite e finali a carte scoperte. Regole in regole.js, chi gioca contro in mente.js, finali in solutore.js, calcoli in lavoro.js, lezioni in lezioni.js.
import { segue, quanto, posto } from '../../js/tavolo.js';
import { Carte, bt, dorso } from '../../js/carte.js';
import { faccia } from '../../js/seduti.js';
import { vola } from '../../js/moti.js';
import * as R from './regole.js';
import { piano, istinto, offri, quota, candidate, pesa } from './mente.js';
import { daProva } from './solutore.js';
import { chiedi, smetti, esegui } from './lavoro.js';
import { LEZ, REGOLE, dire, breve, tipo, dalTesto } from './lezioni.js';
import { FIN, ASTE } from './banca.js';
import { COL, STILE, carta, fila, testo, PAD, CON, JO } from './disegni.js';
const { rk } = R, nodo = (l, a, v = '', o = {}) => bt(l, a, v, o).replace('<button', '<button data-no'), segnoN = n => n > 0 ? '+' + n : n < 0 ? '−' + -n : '0';
const FIGURE = ['A', '8 8', '9 9 9 4', '5 6 7 8 9', '7 7 8 8 9 9', '6 6 6 6', 'Q', '9 9 J J', '2 5', 'n r', '3 3', '2 2 2 2', 'r', 'K K K 3'];
export default class extends Carte {
  constructor(api) { super(api); this.el.classList.add('pad'); const d = document.createElement('div'); d.innerHTML = STILE; document.head.append(this.stile = d.firstElementChild); this.modo = api.opt.modo || 'scuola'; this.dito(); this.avvia(); this.score = this.s.punti || 0; }
  close() { smetti(); this.stile?.remove(); super.close?.(); }
  nuova() {
    const [a, b] = this.nomi(4).filter(n => n !== 'Tu' && (this.modo !== 'scuola' || n !== 'Rosa')), s = { nomi: ['Tu', a, b], pz: 0, sel: [], bol: ['', '', ''], punti: 0 };
    if (this.modo === 'scuola') return { ...s, pagina: 'scuola' }; if (this.modo === 'finali') { s.tipo = 'fin'; s.i = 0; s.N = 6; s.E = []; s.d = this.api.load('finali')?.d || 3; s.pagina = 'entra'; return s; }
    s.tipo = 'par'; s.i = 0; s.pt = [0, 0, 0]; s.lung = this.api.opt.lung || '6'; s.st = []; this.mano(s, R.dai(this.r)); return s;
  }
  // --- si comincia una mano, un finale o un esercizio
  mano(s, m) { Object.assign(s, { m, pagina: 'tavolo', pz: s.pz + 1, sel: [], bol: ['', '', ''], cons: null, msg: '', slot: m.H[0].slice(), fatta: 0, err: '' }); this.dato = 1; this.att = this.ct_ = null; if (m.fase === 'asta') s.msg = 'Chi vuole fare il padrone? Chi offre di più prende le tre carte e gioca contro gli altri due.'; }
  t(x) { return testo(x).replace(/\{(\d)\}/g, (_, g) => this.ch(+g)); }
  ch(g) { return g ? `<b style="color:${COL[g]}">${this.s.nomi[g]}</b>` : '<b>tu</b>'; }
  finale(P) { const s = this.s; this.mano(s, daProva(P)); s.P = P; s.mostra = 0; s.sbagli ??= 0; s.msg = this.obiettivo(); }
  obiettivo() { const s = this.s, m = s.m, am = 3 - m.pad; return m.pad === 0 ? 'Fai tu il padrone: finisci per primo le carte.' : `Il padrone è ${this.ch(m.pad)}. Tu e ${this.ch(am)} vincete insieme: basta che finisca uno dei due.`; }
  // --- turni degli altri
  get aperto() { return this.s.tipo === 'fin' || !!this.s.P; }
  chiave_() { const m = this.s.m; return `${this.s.pz}.${m.asta.length}.${m.log.length}`; }
  ritardo() {
    const s = this.s, m = s.m; if (s.pagina !== 'tavolo' || !m || s.fatta) return null; if (m.fase === 'monte') return 1.3; if (m.fase === 'padrone') return s.presenta ? 1.3 : .5; if (m.fase === 'fine') return 1.5; if (!m.tu && !s.mostra) return null; if (m.fase === 'asta') return .85;
    if (this.att?.k !== this.chiave_()) this.pensa(); return this.att.d ? m.ult ? .85 : 1 : null;
  }
  domanda() { const s = this.s, m = s.m, lv = s.tipo === 'lez' ? 0 : this.lv; return this.aperto ? { k: 'difendi', s: { ...m, log: [] } } : { k: 'decidi', v: R.vista(m, m.tu), lv, o: { ms: 650 } }; }
  pensa() { const a = this.att = { k: this.chiave_(), d: null }, m = this.s.m; chiedi(this.domanda()).then(d => { a.d = this.buona(d, m); }); }
  buona(d, m) { if (d && (d.m ? R.leggi(R.carte(m.H[m.tu], d.m)) : m.ult)) return d; const v = R.vista(m, m.tu); return { m: istinto({ c: { [v.g]: v.mie }, q: v.q, tu: v.g, ult: v.ult, passi: v.passi, pad: v.pad, bombe: 0, gio: v.gio }) }; }
  avanza() {
    const s = this.s, m = s.m; if (m.fase === 'monte') { this.mano(s, R.dai(this.r)); s.msg = 'Hanno passato tutti: si ridanno le carte.'; return; }
    if (m.fase === 'padrone') { if (!s.presenta) { s.presenta = 1; s.bol = ['', '', '']; s.msg = `${m.pad ? this.ch(m.pad) + ' fa' : '<b>Fai tu</b>'} il padrone per ${m.base}${m.base > 1 ? ' punti' : ' punto'} e prende le tre carte.`; this.suono('oro'); return; } s.presenta = 0; R.prendi(m); if (!m.pad) { s.slot = m.H[0].slice(); this.suono('carta'); } s.msg = m.pad ? `Tu e ${this.ch(3 - m.pad)} giocate insieme contro ${this.ch(m.pad)}. Apre il padrone.` : 'Apri tu: gioca quello che vuoi.'; return; }
    if (m.fase === 'fine') return this.conclude(); if (m.fase === 'asta') { this.dice(offri(R.conta(m.H[m.tu]), m.base, this.lv, this.r)); return; }
    const d = this.att?.d; if (!d) return; this.att = null; this.muovi(d.m ? R.carte(m.H[m.tu], d.m) : null);
  }
  passo() { const s = this.s, m = s.m; if (!this.over && s.pagina === 'tavolo' && m?.fase === 'gioco' && (m.tu || s.mostra) && !s.fatta) { const k = this.chiave_(); if (this.att?.k !== k || !this.att.d) this.att = { k, d: this.buona(esegui({ ...this.domanda(), o: { n: 8, ms: 40 } }), m) }; } super.passo(); }
  dice(b) { const s = this.s, m = s.m, g = m.tu; s.bol[g] = b ? `${b}!` : 'Passo'; R.dichiara(m, b); s.msg = `${g ? this.ch(g) + (b ? ` offre ${b}.` : ' passa.') : b ? `Offri ${b}.` : 'Passi.'}`; this.suono(b ? 'si' : 'no'); }
  // una giocata, di chiunque
  muovi(L) {
    const s = this.s, m = s.m, g = m.tu, prima = m.ult, N = this.ch(g); s.sel = []; s.cons = null; s.err = ''; const c = R.gioca(m, L); this.ultimo = g; this.colpo = c && R.forte(c) ? c.t : null;
    if (!c) { s.bol[g] = 'Passo'; this.suono('no'); s.msg = g ? `${N} passa.` : 'Passi.'; if (!m.ult) { s.bol = ['', '', '']; s.msg = `Passano in due: ${m.tu ? 'riapre ' + this.ch(m.tu) : '<b>riapri tu</b>, con quello che vuoi'}.`; } return; }
    s.bol[g] = m.H[g].length === 1 ? 'Ultima!' : ''; if (!prima) s.bol = s.bol.map((b, i) => i === g ? b : ''); s.msg = `${g ? N + ' gioca' : 'Giochi'}: ${dire(c).toLowerCase()}.${R.forte(c) ? ` I punti raddoppiano: ora ${this.posta()}.` : ''}`; this.suono(R.forte(c) ? 'forte' : 'carta'); if (R.forte(c)) this.api.buzz(60);
    if (m.fase === 'fine') { const v = (m.vince === m.pad) === (m.pad === 0); s.msg = `${g ? N + ' ha' : 'Hai'} finito le carte: ${m.vince === m.pad ? g ? 'vince il padrone' : 'vince il padrone, cioè tu' : 'vincono i contadini'}.`; this.suono(v ? 'vinci' : 'no'); }
  }
  posta() { const m = this.s.m; return m.base * 2 ** m.bombe; }
  vinta() { const m = this.s.m; return m.fase === 'fine' && (m.vince === m.pad) === (m.pad === 0); }
  conclude() {
    const s = this.s, m = s.m; if (this.aperto) { const ok = this.vinta() && !s.mostra; s.fatta = ok ? 1 : 2; if (!ok && !s.mostra) s.sbagli++; if (s.mostra) s.fatta = 3; if (s.tipo === 'fin' && !s.segnato && (ok || s.mostra)) this.votoFin(ok); return; }
    if (s.tipo === 'lez') { s.fatta = this.vinta() ? 1 : 2; return; }
    const P = R.punti(m); s.st.push([m.pad === 0, this.vinta() ? 1 : 0, P.p[0]]); s.pt = s.pt.map((x, g) => x + P.p[g]); s.i++; s.punti = Math.max(0, s.pt[0]) * 10; this.score = s.punti; s.pagina = 'conti';
  }
  finita() { const s = this.s; return s.lung === 'p' ? Math.max(...s.pt) >= 20 : s.i >= +s.lung; }
  // --- quello che si tocca
  tocca() { const s = this.s; return s.pagina === 'tavolo' && s.m.fase === 'gioco' && !s.m.tu && !s.fatta && !s.mostra; }
  // strisciando si sceglie tutto quello che sta fra la prima e l'ultima carta toccata, come una riga di testo
  dito() {
    const box = () => this.el.querySelector('.pad-man'), sotto = e => { const b = box(); if (!b) return -1; const R0 = b.getBoundingClientRect(); const c = [...b.children], w = R0.width / 7, col = Math.max(0, Math.min(6, Math.floor((e.clientX - R0.left) / w))), h = (c[0]?.getBoundingClientRect().height || 50) + 4, r = Math.floor((e.clientY - R0.top) / h); return r < 0 ? 0 : Math.min(c.length - 1, r * 7 + col); }; let D = null;
    const mostra = () => { const b = box(); if (!b || !D) return; const [x, y] = [Math.min(D.a, D.b), Math.max(D.a, D.b)]; [...b.children].forEach((c, i) => c.dataset.v !== undefined && c.classList.toggle('on', i >= x && i <= y ? D.on : D.s0.has(+c.dataset.v))); };
    this.el.addEventListener('pointerdown', e => { this.salta = 0; if (!e.target.closest('.pad-man') || !this.tocca()) return; const a = sotto(e), s0 = new Set(this.s.sel); D = { a, b: a, s0, on: !s0.has(this.s.slot[a]), id: e.pointerId, x: e.clientX, y: e.clientY }; });
    this.el.addEventListener('pointermove', e => { if (!D || e.pointerId !== D.id) return; if (!D.via && Math.hypot(e.clientX - D.x, e.clientY - D.y) < 12) return; const b = sotto(e); if (b !== D.a) D.via = 1; if (D.via && b !== D.b) { D.b = b; mostra(); } });
    const su = e => { if (!D || e.pointerId !== D.id) return; const d = D; D = null; if (!d.via || this.over || !this.tocca()) return; this.salta = 1; setTimeout(() => { this.salta = 0; }, 80); if (e.type === 'pointercancel') { this.disegna(); return; } this.api.buzz(8); this.fai('striscia', [d.a, d.b, d.on ? 1 : 0].join()); };
    this.el.addEventListener('pointerup', su); this.el.addEventListener('pointercancel', su); this.el.addEventListener('click', e => { if (this.salta) { e.stopImmediatePropagation(); e.preventDefault(); this.salta = 0; } }, true);
  }
  a_striscia(v) { const s = this.s, [a, b, on] = v.split(',').map(Number), L = s.slot.slice(Math.min(a, b), Math.max(a, b) + 1).filter(c => s.m.H[0].includes(c)); if (!this.tocca()) return; s.err = ''; s.sel = on ? this.affina([...new Set([...s.sel, ...L])]) : s.sel.filter(c => !L.includes(c)); }
  // toglie i doppioni quando così viene fuori una scala, semplice o di coppie
  affina(L) { const u = this.s.m.ult?.m, ok = x => { const m = R.leggi(x); return m && (!u || R.batte(m, u)); }; if (ok(L)) return L; const per = {}; R.ordina(L).forEach(c => (per[rk(c)] ??= []).push(c)); const P = Object.values(per), F = [P.map(x => x[0]), ...(P.every(x => x.length > 1) ? [P.flatMap(x => x.slice(0, 2))] : [])]; if (u?.t === 'sp') F.reverse(); if (u?.t === 'sc' && F[0].length > u.n) { const f = F[0]; for (let i = f.length - u.n; i >= 0; i--) F.push(f.slice(i, i + u.n)); } const b = F.find(ok); if (b) return b; const q = R.leggi(L) ? L : F.find(x => ['sc', 'sp'].includes(R.leggi(x)?.t)); return q || L; }
  a_c(v) {
    const s = this.s, m = s.m, c = +v; if (!this.tocca() || !m.H[0].includes(c)) return; s.err = ''; if (s.sel.includes(c)) { s.sel = s.sel.filter(x => x !== c); return; }
    // rispondendo a una coppia, a un tris o a una bomba si alzano da sole le carte uguali che servono
    const u = m.ult?.m, n = u && u.n === 1 ? { c: 2, t: 3, t1: 3, t2: 3, b: 4 }[u.t] : 0, L = m.H[0].filter(x => rk(x) === rk(c)); if (n && rk(c) > u.k && L.length >= n && L.length < 4 && !s.sel.some(x => L.includes(x)) && !(s.sel.length >= n)) { s.sel.push(...L.sort((a, b) => (b === c) - (a === c)).slice(0, n)); return; } s.sel.push(c);
  }
  a_via() { this.s.sel = []; this.s.err = ''; }
  a_gioca() {
    const s = this.s, m = s.m; if (!this.tocca() || !s.sel.length) return; const c = R.leggi(s.sel); if (!c || !R.batte(c, m.ult?.m)) return;
    if (s.es && s.es.k === 'gioca') { const k = x => R.chiave(R.conta(x)), q = k(s.sel), e = s.es; if (e.ok.some(o => k(dalTesto(o)) === q)) { const L = [...s.sel]; this.muovi(L); s.bol = ['', '', '']; s.fatta = 1; s.msg = this.t(e.si); this.suono('vinci'); } else { s.err = e.no ? this.t(e.no) : 'Batte, ma qui c’è di meglio.'; s.sbagli++; s.sel = []; this.suono('no'); } return; }
    this.muovi([...s.sel]);
  }
  a_passa() { const s = this.s; if (!this.tocca() || !s.m.ult) return; if (s.es?.k === 'gioca') { s.err = 'Si può passare, ma qui conviene rispondere: la mossa giusta c’è.'; this.suono('no'); return; } this.muovi(null); }
  a_offri(v) { const m = this.s.m; if (m.fase === 'asta' && !m.tu && R.offerte(m).includes(+v)) this.dice(+v); }
  // --- suggerimento: la prima volta la mossa migliore con il perché, poi le altre una per una
  a_cons() {
    const s = this.s, m = s.m; if (!this.tocca()) return; if (s.es?.k === 'gioca') { s.sel = R.carte(m.H[0], R.leggi(dalTesto(s.es.ok[0]))); s.sbagli++; s.err = ''; s.msg = 'La giocata cercata è questa: guarda perché batte, poi giocala.'; return; } const k = this.chiave_(); if (s.cons?.k === k) { if (s.cons.L.length) this.mostraCons((s.cons.i + 1) % s.cons.L.length); return; }
    s.cons = { k, L: [], i: 0 }; s.err = ''; const v = R.vista(m, 0); chiedi({ k: 'consiglio', v, o: this.fretta ? { n: 10 } : {} }).then(d => { if (this.over || this.s.cons?.k !== k || this.chiave_() !== k) return; const T = d?.T?.length ? d.T : [{ m: d?.m ?? null, n: 0 }], gia = new Set(T.map(x => x.m ? R.chiave(R.usa(x.m)) : 'p')); const L = T.map(x => ({ m: x.m, p: x.n > 7 ? Math.round(x.v / x.n * 100) : null, n: x.n })); for (const x of candidate(v, 40)) { const q = x ? R.chiave(R.usa(x)) : 'p'; if (!gia.has(q)) { gia.add(q); L.push({ m: x, p: null }); } } this.s.cons = { k, L, i: 0 }; this.mostraCons(0); this.salva(); this.disegna(); });
  }
  mostraCons(i) { const s = this.s, x = s.cons.L[i]; s.cons.i = i; s.sel = x.m ? R.carte(s.m.H[0], x.m) : []; s.err = ''; }
  perche(m, corto) {
    const s = this.s, g = s.m, c = R.conta(g.H[0]), u = g.ult, am = u && !R.nemici(g, 0, u.g); if (!m) return am ? `${this.ch(u.g)} sta con te: lascia correre.` : 'Battere costerebbe troppo.'; const r = R.togli(c, m); if (!R.tot(r)) return 'Con questa finisci.'; const a = piano(r), b = piano(c), n = a.g.length;
    if (R.forte(m)) return n <= 2 ? 'Riprende la mano, e poi manca pochissimo.' : 'Costa tanto, ma ferma tutto e riapri tu.'; const resto = n === 1 ? 'Dopo resta una giocata sola.' : `Dopo restano ${n} giocate.`; if (corto) return resto; if (!u) return `${pesa(m.t, m.k, m.n) < .2 ? 'Difficile da battere: di solito poi riapri tu.' : R.peso(m) > 3 ? 'Toglie molte carte in una volta.' : 'Toglie carte deboli.'} ${resto}`; return a.c <= b.c - .3 ? `Batte senza rompere altri gruppi. ${resto}` : `Costa qualcosa, ma non lascia la mano a ${this.ch(u.g)}. ${resto}`;
  }
  // --- pagine
  a_pag(v) { this.s.pagina = v; } a_regole() { this.s.torna = this.s.pagina; this.s.pagina = 'regole'; } a_torna() { this.s.pagina = this.s.torna || 'tavolo'; } a_giro() { this.s.torna = this.s.pagina; this.s.pagina = 'giro'; }
  a_poi() { const s = this.s; if (!this.finita()) { this.mano(s, R.dai(this.r)); return; } const p = s.pt, o = [...p].sort((a, b) => b - a), st = p[0] === o[0] && p[0] > 0 ? 3 : p[0] > 0 ? 2 : p[0] === 0 || p[0] > o[2] ? 1 : 0; this.score = Math.max(0, p[0]) * 10; this.fine(st, [['Punti', segnoN(p[0])], [s.nomi[1], segnoN(p[1])], [s.nomi[2], segnoN(p[2])], ['Mani vinte', `${s.st.filter(x => x[1]).length} su ${s.i}`], ['Da padrone', s.st.filter(x => x[0]).length ? `${s.st.filter(x => x[0] && x[1]).length} su ${s.st.filter(x => x[0]).length}` : 'mai']], p[0] > 0 ? p[0] === o[0] ? 'Punteggio più alto del tavolo' : 'In attivo' : p[0] === 0 ? 'Alla pari' : 'In perdita'); }
  a_ancora() { const s = this.s, m = s.m, H = [0, 1, 2].map(g => { const u = m.log.filter(x => x[0] === g && x[1]).flatMap(x => x[1]); return [...m.H[g], ...u].filter(c => g !== m.pad || !m.sotto.includes(c)); }); if (s.st.length) { s.st.pop(); const P = R.punti(m).p; s.pt = s.pt.map((x, g) => x - P[g]); s.i--; } this.mano(s, R.nuova(H, m.sotto, m.primo)); }
  // --- finali
  a_via_() { this.prossimo(); }
  a_prossimo() { this.prossimo(); }
  prossimo() {
    const s = this.s; if (s.i >= s.N) { const v = s.E.filter(x => x > 0).length; this.score = v * 100 + s.d * 10; this.fine(v >= 5 ? 3 : v >= 4 ? 2 : v >= 2 ? 1 : 0, [['Risolti senza aiuto', `${v} su ${s.N}`], ['Livello', `${s.d} su 60`]], v >= 4 ? 'Occhio lungo' : 'Finali conclusi'); return; }
    s.segnato = 0; s.sbagli = 0; s.i++; const visti = this.api.load('visti') || [], B = FIN.map((P, i) => [P, i]).filter(([P, i]) => !visti.includes(i) && Math.abs(P.d - s.d) <= 2); if (B.length) { const [P, i] = this.r.pick(B); this.api.save('visti', [...visti, i]); this.finale(P); return; }
    s.pagina = 'prepara'; const k = ++s.pz; chiedi({ k: 'crea', d: s.d, seme: this.r.int(1, 1e9), ms: 3500 }).then(P => { if (this.over || this.s.pz !== k) return; this.finale(P || this.r.pick(FIN.filter(x => Math.abs(x.d - s.d) <= 6))); this.salva(); this.disegna(); });
  }
  votoFin(ok) { const s = this.s; s.segnato = 1; const p = ok ? s.sbagli === 0 ? 1 : s.sbagli === 1 ? .5 : 0 : 0; s.E.push(p === 1 ? 1 : ok ? .5 : 0); const giu = this.api.load('finali')?.giu, q = p === 1 ? giu ? 2 : 4 : ok ? 0 : -3; s.d = Math.max(1, Math.min(60, s.d + q)); s.punti += p * 100; this.score = s.punti; this.api.save('finali', { d: s.d, giu: giu || p < 1, max: Math.max(this.api.load('finali')?.max || 0, ok ? s.P.d : 0) }); }
  a_dacapo() { const s = this.s; if (s.m.log.length && !s.fatta) s.sbagli++; const P = s.P; this.finale(P); this.dato = 0; if (s.es) s.msg = this.t(s.es.x); }
  a_mostra() { this.a_dacapo(); this.s.mostra = 1; this.s.msg = 'Guarda come si vince.'; }
  // --- scuola
  fatte() { return this.api.load('lezioni') || {}; }
  a_lez(v) { const s = this.s; s.lez = +v; s.pp = 0; s.pagina = 'spiega'; s.tipo = 'lez'; s.es = s.P = null; }
  a_scuola() { const s = this.s; s.pagina = 'scuola'; s.es = s.P = null; s.pz++; }
  a_avanti() {
    const s = this.s, L = LEZ[s.lez]; if (s.pagina === 'spiega' && s.pp + 1 < L.sp.length) { s.pp++; return; } if (s.pagina === 'spiega') { s.e = -1; s.G = []; } s.e++;
    if (s.e >= L.es.length) { const f = this.fatte(); f[s.lez] = Math.max(f[s.lez] || 0, 1); this.api.save('lezioni', f); this.score = s.punti = Object.keys(f).length * 100; s.pagina = 'brava'; s.es = s.P = null; this.suono('vinci'); return; } this.esercizio();
  }
  a_indietro() { const s = this.s; if (s.pp) s.pp--; else this.a_scuola(); }
  esercizio() {
    const s = this.s, q = LEZ[s.lez].es[s.e]; let e = q.gen ? q.gen(this.r) : q; s.ris = null; s.sbagli = 0; s.P = null; if (q.asta !== undefined) { const B = ASTE.filter(a => a[1] < 42 ? q.asta === 0 : a[1] > 62 ? q.asta === 1 : q.asta === 2), a = this.r.pick(B.length ? B : ASTE); e = { k: 'asta', H: a[0], p: a[1] }; } s.es = e.gen ? e : JSON.parse(JSON.stringify(e)); e = s.es; if (e.k === 'scelta' || e.k === 'asta') { s.pagina = 'prova'; s.i = ++s.pz; return; }
    if (e.k === 'finale') { const P = e.P, t = x => dalTesto(x).map(c => c.toString(36).padStart(2, '0')).join(''); this.finale({ H: [P.a, P.b, P.c].map(t), pad: P.pad, ult: P.u ? [+P.u[0], t(P.u.slice(2))] : null }); s.msg = this.t(e.x); return; }
    if (e.k === 'mano') { let m, i = 0; do m = R.dai(this.r); while (quota(R.conta(m.H[0])) < .72 && i++ < 400); m.pad = 0; m.base = 1; m.fase = 'padrone'; this.mano(s, m); return; }
    const H = dalTesto(e.H), u = e.u && dalTesto(e.u), re = this.r.shuffle(Array.from({ length: 54 }, (_, i) => i).filter(c => !H.includes(c) && !u?.includes(c))), m = R.nuova([H, re.slice(0, 9), re.slice(9, 18)], [], 0); m.fase = 'gioco'; m.base = 1; m.pad = e.g || 1; if (u) { m.ult = { m: R.leggi(u), g: e.g, L: R.ordina(u) }; m.passi = e.g === 1 ? 1 : 0; } this.mano(s, m); s.msg = this.t(e.x);
  }
  a_scegli(v) { const s = this.s, e = s.es; if (s.ris !== null) return; s.ris = +v; const ok = e.k === 'asta' ? this.astaOk(+v) : +v === e.g; this.suono(ok ? 'si' : 'no'); }
  astaOk(b) { const p = this.s.es.p; return p < 42 ? b === 0 : p < 50 ? b < 2 : p < 58 ? b > 0 : b > 1; }
  a_riprova() { const s = this.s; if (s.P) this.a_dacapo(); else this.esercizio(); }
  // --- disegno del tavolo
  umore(g) {
    const s = this.s, m = s.m, u = m.ult, n = m.H[g].length, noi = !m.pad ? false : g !== m.pad; if (m.pad < 0 || m.fase === 'asta') return m.tu === g ? 'pensa' : s.bol[g] === '3!' ? 'sicuro' : s.bol[g] === 'Passo' ? 'incerto' : 'neutro'; if (m.fase === 'fine') return (m.vince === m.pad) === (g === m.pad) ? 'ride' : 'male'; if (m.fase === 'padrone') return m.pad === g ? 'ghigno' : 'dubita';
    if (u && R.forte(u.m)) return u.g === g ? 'ghigno' : R.nemici(m, g, u.g) ? 'stupore' : 'crede'; if (m.tu === g) return n <= 3 ? 'sicuro' : 'pensa'; if (u?.g === g) return n <= 2 ? 'ghigno' : pesa(u.m.t, u.m.k, u.m.n) < .15 ? 'sicuro' : 'neutro'; if (s.bol[g] === 'Passo') return u && !R.nemici(m, g, u.g) ? 'crede' : 'dubita'; const mn = Math.min(...[0, 1, 2].filter(x => x !== g && R.nemici(m, g, x)).map(x => m.H[x].length)); return mn <= 2 ? 'male' : noi && n < 4 ? 'crede' : 'neutro';
  }
  ruolo(g, w = 18) { const m = this.s.m; return m.pad < 0 ? '' : g === m.pad ? PAD(w) : CON(w); }
  posto(g) { const s = this.s, m = s.m, n = m.H[g].length, u = this.umore(g); return { n: s.nomi[g], u, f: faccia(s.nomi[g], u), t: m.tu === g && (m.fase === 'gioco' || m.fase === 'asta') && !s.fatta, d: s.es?.k === 'gioca' ? this.ruolo(g) + (g === m.pad ? ' padrone' : '') : `${this.ruolo(g)} <b class="${n < 3 && m.fase === 'gioco' ? 'po' : ''}">${n}</b> cart${n === 1 ? 'a' : 'e'}`, sotto: s.bol[g] ? `<span class="pad-bol">${s.bol[g]}</span>` : '' }; }
  centro() {
    const s = this.s, m = s.m, stretto = (innerHeight - (self.BASSO || 0)) < 700; if (m.fase === 'asta' || m.fase === 'monte' || m.fase === 'padrone') { const su = s.presenta || m.fase === 'padrone' && s.presenta; return `<span class="pad-tre">${m.sotto.map(c => su ? carta(c, { k: 1, da: '.cen' }) : dorso()).join('')}</span><br><span class="pad-did">${m.pad >= 0 ? `Offerta più alta: ${m.base}, ${m.pad ? this.ch(m.pad) : 'tua'}` : 'Tre carte per il padrone'}</span>`; }
    const u = m.ult; if (!u) return `<span class="pad-did">${m.tu ? `Apre ${this.ch(m.tu)}` : 'Apri tu, con quello che vuoi'}</span>`; const n = u.L.length, w = Math.min(this.el.clientWidth || 360, 560) * (innerWidth > (innerHeight - (self.BASSO || 0)) ? .42 : .8), l = stretto ? 37 : 46, riga = n > 10 ? Math.ceil(n / 2) : n, st = riga > 1 ? Math.min(l * .86, (w - l) / (riga - 1)) : l, sv = l - st, L = this.disponi(u); const spezza = n > 10 ? `max-width:${Math.ceil(l + st * (riga - 1)) + 2}px;padding-right:0` : '';
    return `<span class="pad-ult" style="--l:${l}px;--s:${Math.round(sv * 10) / 10}px;${spezza}">${L.map(c => carta(c, { k: 1, da: u.g, va: '.pad-str,.pad-ap' })).join('')}</span>${n > 10 && stretto && (innerHeight - (self.BASSO || 0)) > innerWidth ? '' : `<br><span class="pad-did"><b style="color:${COL[u.g]}">${u.g ? s.nomi[u.g] : 'Tu'}</b> · ${breve(u.m)}</span>`}`;
  }
  // prima il corpo della combinazione, poi le carte attaccate
  disponi(u) { const c = u.m, b = u.L.filter(x => rk(x) >= c.k && rk(x) < c.k + c.n || c.t === 'r'); return [...b.sort((a, z) => rk(a) - rk(z) || a - z), ...u.L.filter(x => !b.includes(x)).sort((a, z) => rk(a) - rk(z))]; }
  tavoloHtml() { const m = this.s.m, n = m.H[0].length; return this.tavolone([this.posto(1), this.posto(2)], this.centro(), { anti: 1, h: 'auto', cy: 66, kx: .6, mio: `<span class="pad-io ${m.tu === 0 && !this.s.fatta && m.fase !== 'fine' && m.fase !== 'padrone' ? 'on' : ''}">${this.ruolo(0)} ${m.fase === 'asta' || m.fase === 'monte' ? m.tu ? 'Tu' : 'Tocca a te' : m.tu === 0 && m.fase === 'gioco' ? 'Tocca a te' : m.pad === 0 ? 'Tu, padrone' : 'Tu'} · ${n}</span>` }); }
  striscia() {
    const s = this.s, m = s.m; if (s.es?.k === 'gioca') return ''; if (this.aperto) return `<div class="pad-ap">${[2, 1].map(g => `<div><b style="color:${COL[g]}">${s.nomi[g]}</b>${fila(m.H[g])}</div>`).join('')}</div>`; if (this.api.opt.conta === 'no' && s.tipo !== 'lez') return ''; const v = R.vista(m, 0).nas;
    return `<button class="pad-str" data-a="giro" data-no aria-label="Carte ancora in giro">${v.map((n, i) => `<span class="${!n ? 'z' : n === 4 || (i > 12 && v[13] && v[14]) ? 'q' : ''}">${i < 13 ? R.RN[i] : JO(i)}<i>${n}</i></span>`).reverse().join('')}</button>`;
  }
  // che cosa si è scelto, e se batte
  riconosci() {
    const s = this.s, u = s.m.ult?.m, L = s.sel; if (!L.length) return ['', this.tocca() ? u ? 'Tocca le carte, o strisciaci sopra' : 'Tocca le carte per aprire' : '']; const c = R.leggi(L); if (!c) { const v = L.length, b = R.conta(L), jj = b[13] && b[14]; return ['no', v === 4 && jj ? 'I due jolly insieme vanno da soli' : v > 2 && v < 5 && b.every(x => x < 2) ? 'Una scala ha almeno cinque carte' : b[12] && b.filter(x => x === 1).length > 4 ? 'Il 2 e i jolly non entrano nelle scale' : 'Così non è una combinazione', 0]; }
    if (!u) return ['si', breve(c), 1]; if (R.batte(c, u)) return ['si', `${breve(c)}: batte`, 1]; return ['no', u.t === 'r' ? 'Il razzo non si batte' : c.t === u.t && c.n === u.n ? `${breve(c)}: non basta` : `Non batte: serve ${tipo(u)}`, 0];
  }
  testata() {
    const s = this.s, m = s.m, tasto = nodo('<span aria-label="Regole">?</span>', 'regole', '', { c: 'c', s: 'padding:0;width:44px;min-height:42px;font-size:22px;margin-left:auto;flex:none' }); if (s.tipo === 'lez') return `<div class="testa"><b style="font-size:20px">${LEZ[s.lez].t}</b><span class="dim" style="margin-left:auto">${s.e + 1}/${LEZ[s.lez].es.length}</span></div>`; if (s.tipo === 'fin') return `<div class="testa"><span class="pad-po">Finale ${s.i}<i>di ${s.N}</i></span><span class="pad-po">Livello ${s.P.d}</span>${tasto}</div>`;
    const pt = this.posta(), sot = m.fase === 'gioco' || m.fase === 'fine' ? `<span class="pad-tre" aria-label="Le tre carte del padrone">${fila(m.sotto)}</span>` : ''; return `<div class="testa"><span class="pad-po"><span>${m.base ? pt : '–'}</span><i>${m.base ? pt === 1 ? 'punto' : 'punti' : 'posta'}<br>in gioco</i></span>${sot}<span class="dim" style="white-space:nowrap;font-size:14px;line-height:1.15">mano ${s.i + 1}${s.lung === 'p' ? '' : `<br>di ${s.lung}`}</span>${tasto}</div>`;
  }
  tasti() {
    const s = this.s, m = s.m, io = this.tocca(); if (s.fatta) { const av = s.tipo === 'fin' ? ['Avanti', 'prossimo'] : ['Avanti', 'avanti']; return s.fatta === 2 ? `<div class="pad-ta">${bt('Guarda come', 'mostra', '', { off: !this.aperto })}${bt('Riprova', 'riprova', '', { c: 'y' })}${bt('Salta', s.tipo === 'fin' ? 'saltaF' : 'avanti')}</div>` : `<div class="pad-ta" style="grid-template-columns:1fr">${segue(av[1], 4)}</div>`; }
    if (m.fase === 'asta' || m.fase === 'monte' || (m.fase === 'padrone' && s.tipo === 'par')) { const o = m.fase === 'asta' && !m.tu ? R.offerte(m) : []; return `<div class="pad-ta q">${[0, 1, 2, 3].map(b => bt(b ? `Offri ${b}` : 'Passo', 'offri', b, { c: b ? 'y' : 'p', off: !o.includes(b) })).join('')}</div>`; }
    const g = this.riconosci(), puo = io && m.ult && !R.corpi(R.conta(m.H[0]), m.ult.m).some(x => !R.alato(x) || R.mosse(R.conta(m.H[0]), m.ult.m).length); return `<div class="pad-ta">${bt('Passo', 'passa', '', { c: puo ? 'y' : 'p', off: !io || !m.ult })}${s.P ? bt('Da capo', 'dacapo', '', { off: !m.log.length || !!s.mostra }) : bt('Suggerimento', 'cons', '', { off: !io })}${bt('Gioca', 'gioca', '', { c: 'y', off: !io || !g[2] })}</div>`;
  }
  messaggio() { const s = this.s, c = s.cons; if (s.err) return `<span style="color:var(--yel)">${s.err}</span>`; if (s.fatta && s.es?.k !== 'gioca') { const e = s.es; return s.fatta === 1 ? `<span style="color:var(--mint)">${e?.si ? this.t(e.si) : (e ? 'Mano vinta.' : s.sbagli ? 'Risolto.' : 'Risolto al primo tentativo.')}</span>` : s.fatta === 3 ? '<span>Questa era una delle strade giuste.</span>' : `<span style="color:var(--yel)">${e?.no ? this.t(e.no) : 'Non è andata. La strada per vincere c’è: riprova, o guarda come si fa.'}</span>`; } if (c && !c.L.length) return '<span>Ci penso un momento…</span>'; if (c?.L.length) { const x = c.L[c.i]; return `<span style="color:var(--mint)"><b>${x.m ? breve(x.m) : 'Passa'}.</b> ${this.perche(x.m, (innerHeight - (self.BASSO || 0)) < 700)}${x.p !== null && c.i < 3 ? ` Nelle prove vince ${x.p} volte su 100.` : ''}</span>`; } if (s.fatta) return `<span style="color:var(--mint)">${s.msg}</span>`; return `<span>${s.msg}</span>`; }
  pagTavolo() {
    const s = this.s, m = s.m, io = this.tocca(), ha = new Set(m.H[0]), sel = new Set(s.sel), g = this.riconosci(), vuoti = s.tipo === 'par' ? 20 : s.slot.length; const man = s.slot.map(c => ha.has(c) ? carta(c, { a: 'c', k: 1, c: sel.has(c) ? 'on' : '', off: !io }) : '<span class="bu"></span>').join('') + '<span class="bu" style="visibility:hidden"></span>'.repeat(Math.max(0, vuoti - s.slot.length));
    const alto = (innerHeight - (self.BASSO || 0)) > 700 || s.tipo === 'lez' ? 'min-height:63px' : ''; return `<div class="pad-g"><div class="pad-a">${this.testata()}${this.tavoloHtml()}${this.striscia()}</div><div class="pad-b fondo"><p class="pad-msg" data-f="msg" style="${alto}">${this.messaggio()}</p><button class="pad-ric ${g[0]}" data-a="via" data-no ${s.sel.length ? '' : 'disabled'}>${g[1] || '&nbsp;'}${s.sel.length ? '<span aria-label="togli tutto" style="font-size:19px;line-height:1">×</span>' : ''}</button><div class="pad-man">${man}</div>${this.tasti()}</div></div>`;
  }
  a_saltaF() { const s = this.s; if (!s.segnato) this.votoFin(false); this.prossimo(); }
  html() {
    const s = this.s, m = s.m, giu = h => `<div class="fondo giu">${h}</div>`; switch (s.pagina) {
      case 'tavolo': return this.pagTavolo();
      case 'regole': return `<div class="testa"><b>Regole</b></div><div class="pad-reg">${REGOLE.map(([a, b]) => `<p><b>${a}</b>${testo(b)}</p>`).join('')}</div>${giu(bt('Torna', 'torna', '', { c: 'y c' }))}`;
      case 'giro': { const v = R.vista(m, 0); return `<div class="testa"><b>Carte ancora in giro</b></div><p>Quante ne restano nelle mani degli altri: non sono tue e non sono ancora uscite. In giallo i valori di cui può esserci una bomba, e i jolly quando può esserci il razzo.</p><div class="pad-str" style="gap:3px">${v.nas.map((n, i) => `<span class="${n ? '' : 'z'}">${i < 13 ? R.RN[i] : JO(i)}<i>${n}</i></span>`).reverse().join('')}</div>${m.fase === 'gioco' ? `<p>Le tre carte del padrone: ${fila(m.sotto)}${m.pad && v.note.some(x => x) ? '<br>Ancora in mano a ' + this.ch(m.pad) + ': ' + fila(m.sotto.filter(c => !m.fuori.includes(c))) : ''}</p>` : ''}<p class="dim">Chi gioca contro di te conta le stesse carte e non vede le tue.</p>${giu(bt('Torna al tavolo', 'torna', '', { c: 'y c' }))}`; }
      case 'conti': return this.pagConti(giu); case 'scuola': return this.pagScuola();
      case 'spiega': { const L = LEZ[s.lez]; return `<div class="testa"><b>${s.lez + 1}. ${L.t}</b></div><div class="pad-ma"><span class="fa">${faccia('Rosa', s.pp + 1 < L.sp.length ? 'neutro' : 'crede')}</span><span class="dim">Spiegazione ${s.pp + 1} di ${L.sp.length}</span></div><p class="pad-te gr" data-f="sp">${testo(L.sp[s.pp])}</p>${!s.lez && !s.pp ? this.esempio() : ''}${giu(`<div class="pad-ta" style="grid-template-columns:1fr 1.6fr">${bt(s.pp ? 'Indietro' : 'Lezioni', 'indietro')}${bt(s.pp + 1 < L.sp.length ? 'Avanti' : L.es[0].k === 'mano' ? 'Si gioca' : 'Agli esercizi', 'avanti', '', { c: 'y', seg: 0 })}</div>`)}`; }
      case 'prova': return this.pagProva(giu);
      case 'brava': { const u = s.lez + 1 >= LEZ.length; return `<div class="testa"><b>Lezione finita</b></div><div class="pad-ma"><span class="fa g">${faccia('Rosa', 'ride')}</span><span class="pad-te gr">${fila(FIGURE[s.lez])}</span></div><p class="pad-te">«${LEZ[s.lez].t}» è a posto.${u ? ' Con «Partita» si gioca una serie intera, con «Finali da risolvere» ci si allena sulle ultime carte.' : ` La prossima è «${LEZ[s.lez + 1].t}».`}</p>${giu(`<div class="pad-ta" style="grid-template-columns:1fr 1.6fr">${bt('Lezioni', 'scuola')}${u ? bt('Ho imparato', 'diploma', '', { c: 'y' }) : bt('Prossima lezione', 'lez', s.lez + 1, { c: 'y' })}</div>`)}`; }
      case 'entra': { const f = this.api.load('finali'); return `<div class="testa"><b>Finali da risolvere</b></div><p class="pad-te">Siamo alle ultime carte e si vede la mano di tutti. Chi sta contro di te gioca al meglio, ma una strada per vincere c’è sempre: è stata cercata fino in fondo.</p><p class="pad-te">Esempio: hai ${fila('2 6 6')}, gli altri ${fila('10 5')} e ${fila('J J')}. Prima il ${fila('2')}, che qui nessuno batte, poi ${fila('6 6')} e hai finito. Al contrario ${fila('J J')} batte la tua coppia e vince.</p><p>Sei finali. Se li risolvi al primo tentativo diventano più difficili, se no più facili. Si può riprovare quanto si vuole.${f ? ` Il più alto risolto finora: livello ${f.max} su 60.` : ''}</p>${giu(bt('Comincia', 'prossimo', '', { c: 'y c' }))}`; }
      case 'prepara': return `<div class="testa"><b>Finale ${s.i} di ${s.N}</b></div><div class="pad-ma"><span class="fa g">${faccia('Rosa', 'pensa')}</span></div><p class="pad-te">Preparo una mano nuova e controllo che si possa vincere: qualche secondo.</p>`;
    } return ''; }
  esempio() { const c = t => `<span class="pad-bol">${t}</span>`; return this.tavolone([{ n: 'Bruno', u: 'crede', d: CON(18) + ' contadino' }, { n: 'Elsa', u: 'ghigno', d: PAD(18) + ' padrone' }], `<span class="pad-did">Tu e Bruno contro Elsa</span>`, { anti: 1, h: '230px', mio: `<span class="pad-io">${CON(18)} Tu, fra i contadini</span>` }); }
  a_diploma() { this.score = LEZ.length * 100; this.fine(3, [['Lezioni finite', `${Object.keys(this.fatte()).length} su ${LEZ.length}`]], 'Ora sai giocare'); }
  pagScuola() { const f = this.fatte(), pr = LEZ.findIndex((_, i) => !f[i]); return `<div class="testa"><b>Scuola</b></div><p style="margin-block:0">Quattordici lezioni brevi: spiegazione, esempio, esercizi. Si può cominciare da dove si vuole.</p><div class="pad-le">${LEZ.map((L, i) => `<button data-a="lez" data-v="${i}" style="${i === pr ? 'outline:3px solid var(--yel);outline-offset:-3px' : ''}"><span class="nn">${i + 1}</span><span class="tt">${L.t}</span><span class="fg">${fila(FIGURE[i])}</span>${f[i] ? '<svg class="fa_" viewBox="0 0 24 24" width="24" height="24" aria-label="fatta"><path d="M4 13l5 5L20 6" fill="none" stroke="#5fe0b0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '<span class="fa_"></span>'}</button>`).join('')}</div><div class="fondo giu">${nodo('Leggi tutte le regole', 'regole', '', { c: 'c' })}</div>`; }
  pagProva(giu) {
    const s = this.s, e = s.es, n = LEZ[s.lez].es.length, r = s.ris, t = `<div class="testa"><b style="font-size:20px">${LEZ[s.lez].t}</b><span class="dim" style="margin-left:auto">${s.e + 1}/${n}</span></div>`, av = giu(r === null ? posto : segue('avanti', e.k === 'asta' ? quanto(this.astaOk(r), 'in centosessanta partite di prova con le stesse carte ha vinto quasi sempre perché aveva due jolly, un 2, una bomba, e poche giocate') : quanto(r === e.g, e.si)));
    if (e.k === 'asta') { const ok = r !== null && this.astaOk(r); return `${t}<p class="pad-te">Hai queste diciassette carte, e nell’asta cominci tu. Che cosa dici?</p><div class="pad-man fe">${e.H.map(c => carta(c)).join('')}</div><div class="pad-ta q">${[0, 1, 2, 3].map(b => `<button class="tb ${r === b ? ok ? 'm' : 'r' : b ? 'y' : 'p'}" data-a="scegli" data-v="${b}"${r !== null ? ' disabled' : ''}>${b ? `Offri ${b}` : 'Passo'}</button>`).join('')}</div><p class="pad-te" data-f="es" style="min-height:150px">${r === null ? '' : `<b style="color:var(--${ok ? 'mint' : 'yel'})">${ok ? 'Buona scelta.' : r ? 'Troppo coraggio.' : 'Peccato: qui si offre.'}</b> In 160 partite di prova, con le stesse carte, chi faceva il padrone ha vinto ${e.p} volte su 100. ${this.valuta(e.H)}`}</p>${av}`; }
    return `${t}<p class="pad-te" data-f="do" style="min-height:92px">${testo(e.x)}</p><div class="pad-op" ${e.o.length === 4 ? '' : ''}>${e.o.map((o, i) => `<button class="tb ${r === null ? '' : i === e.g ? 'giu_' : i === r ? 'ma_' : ''}" data-a="scegli" data-v="${i}"${r !== null ? ' disabled' : ''}>${testo(o)}</button>`).join('')}</div><p class="pad-te" data-f="es" style="min-height:96px">${r === null ? '' : `<b style="color:var(--${r === e.g ? 'mint' : 'yel'})">${r === e.g ? 'Giusto.' : 'Non è così.'}</b> ${testo(e.si)}`}</p>${av}`;
  }
  valuta(H) { const c = R.conta(H), p = piano(c), b = p.g.filter(R.forte).length, L = []; if (c[14] && c[13]) L.push('hai tutti e due i jolly'); else if (c[14]) L.push('hai il jolly rosso'); else if (c[13]) L.push('hai solo il jolly nero'); else L.push('non hai jolly'); L.push(c[12] === 0 ? 'nessun 2' : c[12] === 1 ? 'un 2' : `${['', '', 'due', 'tre', 'quattro'][c[12]]} 2`); return `Perché: ${L.join(', ')}${b && !(c[14] && c[13] && b === 1) ? ', una bomba' : ''}, e la mano si divide in ${p.g.length} giocate: ${p.g.map(m => fila(R.carte(H, m))).join(' ')}`; }
  pagConti(giu) {
    const s = this.s, m = s.m, P = R.punti(m), v = this.vinta(), f = [`asta ${m.base}`, ...(m.bombe ? [`raddoppiata ${['', 'una volta', 'due volte', 'tre volte', 'quattro volte'][m.bombe] || m.bombe + ' volte'} per ${m.bombe === 1 ? 'una bomba o razzo' : 'bombe e razzo'}`] : []), ...(P.pr ? ['raddoppiata per la primavera'] : [])], fin = this.finita();
    return `<div class="testa"><b>Mano ${s.i}${s.lung === 'p' ? '' : ` di ${s.lung}`}</b></div><h2 style="margin-block:0">${v ? 'Vinta' : 'Persa'}: ${m.vince === m.pad ? m.pad ? `ha finito ${s.nomi[m.pad]}, il padrone` : 'hai finito prima tu' : m.vince ? `ha finito ${s.nomi[m.vince]}` : 'hai finito tu'}</h2><p style="margin-block:0">Posta: ${f.join(', ')}${f.length > 1 ? ' = ' + P.v : ''}${m.pad === 0 ? ', con ognuno dei due' : ''}.${P.pr ? ` Primavera: ${m.vince === m.pad ? 'i contadini non hanno giocato nemmeno una carta' : 'il padrone ha giocato una volta sola'}.` : ''}</p><div class="pad-ri">${[0, 1, 2].map(g => `<span class="fa">${g ? faccia(s.nomi[g], (m.vince === m.pad) === (g === m.pad) ? 'ride' : 'male') : this.ruolo(0, 34)}</span><span>${g ? this.ch(g) : '<b>Tu</b>'} ${this.ruolo(g)}</span><span class="nu" style="color:var(--${P.p[g] > 0 ? 'mint' : 'red'})">${segnoN(P.p[g])}</span><span class="nu" style="min-width:52px">${segnoN(s.pt[g])}</span><span class="re">${m.H[g].length ? fila(m.H[g]) : '<span class="dim">senza carte</span>'}</span>`).join('')}</div><p class="dim" style="margin-block:0">Prima i punti della mano, poi il totale. ${s.lung === 'p' ? 'Si gioca finché qualcuno arriva a 20.' : ''}</p>${giu(`<div class="pad-ta" style="grid-template-columns:${s.lung === '1' ? '1fr 1fr' : '1fr'}">${s.lung === '1' ? nodo('Rigioca queste carte', 'ancora') : ''}${segue('poi', 7)}</div>`)}`;
  }
  dopo() {
    if (this.s.pagina === 'prova' && this.s.ris !== null) this.el.scrollTop = this.el.scrollHeight;
    if (this.dato) { this.dato = 0; const da = this.el.querySelector('.cen'); if (this.s.m && this.s.m.fase === 'asta') for (const g of [1, 2]) { const a = this.el.querySelector(`[data-sd="${g}"] .fa`); if (da && a) for (let i = 0; i < 3; i++) vola(this.el, da, a, dorso(), { w: 26, ritardo: 110 * i }); } }
    if (this.colpo) { const e = this.el.querySelector('.tondo .piano'); this.colpo = null; if (e && !matchMedia('(prefers-reduced-motion:reduce)').matches) e.animate([{ filter: 'none' }, { filter: 'brightness(2.1) saturate(1.5)', offset: .25 }, { filter: 'none' }], { duration: 700, delay: 350 }); }
  }
  // --- chi gioca da solo, per le prove. auto(): si aspetta la mossa di qualcun altro
  auto() { const s = this.s; return s.pagina === 'prepara' || (s.pagina === 'tavolo' && !s.fatta && !this.tocca() && !(s.m.fase === 'asta' && !s.m.tu)); }
  mossa() {
    const s = this.s, m = s.m; if (s.pagina === 'regole' || s.pagina === 'giro') return ['torna']; if (s.pagina === 'scuola') return ['lez', Math.max(0, LEZ.findIndex((_, i) => !this.fatte()[i]))]; if (s.pagina === 'spiega') return ['avanti']; if (s.pagina === 'prova') return s.ris !== null ? ['avanti'] : ['scegli', s.es.k === 'asta' ? [0, 1, 2, 3].find(b => this.astaOk(b)) : s.es.g]; if (s.pagina === 'brava') return s.lez + 1 < LEZ.length ? ['lez', s.lez + 1] : ['diploma']; if (s.pagina === 'entra') return ['prossimo']; if (s.pagina === 'conti') return ['poi']; if (s.pagina === 'prepara') return null;
    if (s.fatta) return s.fatta === 2 ? ['riprova'] : [s.tipo === 'fin' ? 'prossimo' : 'avanti']; if (m.fase === 'asta' && !m.tu) return ['offri', offri(R.conta(m.H[0]), m.base, 1, this.r)]; if (!this.tocca()) return null; const k = this.chiave_();
    if (this.ct_?.k !== k) { let L; if (s.es?.k === 'gioca') L = R.carte(m.H[0], R.leggi(dalTesto(s.es.ok[0]))); else { const d = this.buona(s.P ? esegui({ k: 'difendi', s: m }) : null, m); L = d.m ? R.carte(m.H[0], d.m) : []; } this.ct_ = { k, L }; } const L = this.ct_.L; if (!L.length) return ['passa']; const via = s.sel.find(c => !L.includes(c)), f = L.find(c => !s.sel.includes(c)); return via !== undefined ? ['c', via] : f !== undefined ? ['c', f] : ['gioca'];
  }
}
