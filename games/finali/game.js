import { Partita, Motore, bt, da, a, pr, pensa, cap, MATTO, tavola, casella, passoLento, clamp } from '../../js/scacchiera.js';
// g = quello che si deve ottenere: matto, vince, patta. t = tipo creato sul momento; f = posizione fissa
const TEMI = [
  { id: 'donna', n: 'Re e donna', g: 'matto', t: 'D', d: 'Chiudi il re in un rettangolo sempre più piccolo, poi porta il tuo. Attenzione allo stallo.' },
  { id: 'torre', n: 'Re e torre', g: 'matto', t: 'T', d: 'La torre taglia una traversa, il re si mette di fronte al re avversario, e lo scacco lo spinge indietro.' },
  { id: 'alfieri', n: 'I due alfieri', g: 'matto', f: '8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1', d: 'Affiancati, gli alfieri fanno un muro. Con il re si spinge l’altro verso un angolo.' },
  { id: 'pedone', n: 'Un pedone da portare in fondo', g: 'vince', t: 'P', v: true, d: 'Il re va davanti al pedone. Chi ha i re di fronte e non deve muovere, comanda.' },
  { id: 'fermare', n: 'Un pedone da fermare', g: 'patta', t: 'P', v: false, d: 'Mettiti davanti al pedone, e quando devi arretrare vai dritto indietro.' },
  { id: 'reti', n: 'La corsa impossibile', g: 'patta', f: '7K/8/k1P5/7p/8/8/8/8 w - - 0 1', d: 'Studio di Réti, 1921. Il re sembra troppo lontano da tutto: camminando in diagonale fa due cose insieme.' },
  { id: 'sfonda', n: 'Lo sfondamento', g: 'vince', f: '7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1', d: 'Tre pedoni contro tre, e i re lontani. Uno deve passare, anche a costo degli altri.' },
  { id: 'regina', n: 'Donna contro pedone', g: 'vince', f: '8/8/8/8/3K4/8/1p6/1k5Q w - - 0 1', d: 'Il pedone sta per arrivare. Con gli scacchi si costringe il re a mettersi davanti, e intanto il tuo si avvicina.' },
  { id: 'ponte', n: 'Il ponte', g: 'vince', f: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1', d: 'Posizione detta di Lucena. Il re deve uscire, e la torre gli fa da riparo contro gli scacchi.' },
  { id: 'terza', n: 'La terza traversa', g: 'patta', f: '4k3/R7/8/3KP3/8/7r/8/8 b - - 0 1', d: 'Posizione di Philidor, 1777. La torre blocca il re; quando il pedone avanza, va a dare scacchi da dietro.' },
  { id: 'saavedra', n: 'La mossa di Saavedra', g: 'vince', f: '8/8/1KP5/3r4/8/8/8/k7 w - - 0 1', d: 'Studio del 1895. Per anni si credette patta, finché un frate non vide l’ultima mossa.' },
  { id: 'torri', n: 'Finali di torri', g: 'vince', t: 'torri', d: 'Posizioni sempre nuove, con un vantaggio piccolo ma vero. Torri attive e re al centro.' },
  { id: 'pedoni', n: 'Finali di pedoni', g: 'vince', t: 'pedoni', d: 'Posizioni sempre nuove. Un tempo solo decide: conta prima di muovere.' }];
const SCOPO = { matto: 'Dai matto', vince: 'Vinci', patta: 'Tieni la patta' };
export default class extends Partita {
  constructor(api) { super(api); this.avvia(); }
  get chiave() { return 'partita'; }
  nuova() { return { fase: 'elenco' }; }
  get T() { return TEMI.find(x => x.id === this.s.id); }
  fatti() { return this.api.load('fatti') || {}; }
  a_tema(id) { const T = TEMI.find(x => x.id === id); if (T.f) return this.parte(T, T.f, 0); this.s = { fase: 'attesa', id }; const g = ++this.gn; pensa({ k: 'finale', o: { tipo: T.t, vince: T.v, seme: Math.random() * 1e9 | 0 } }).then(x => this.after(0, () => { if (g !== this.gn || this.over || this.s.fase !== 'attesa') return; if (!x) return this.a_tema(id); this.parte(T, x.f, x.n); this.disegna(); this.salva(); })); }
  parte(T, f, n) { this.s = this.comincia({ fase: 'gioca', id: T.id, f0: f, noind: 1, n, err: 0, msg: '', lato: f.split(' ')[1] === 'w' ? 1 : -1 }); this.apri(); }
  a_elenco() { this.gn++; this.pensando = false; this.s = { fase: 'elenco' }; }
  a_altra() { this.a_tema(this.s.id); }
  a_dacapo() { const s = this.s; this.parte(this.T, s.f0, s.n); }
  tre() { return 'TDP'.includes(this.T.t) && this.T.t.length === 1 && [...this.M.fen().split(' ')[0]].filter(c => /[a-z]/i.test(c)).length === 3; }
  turno() { if (this.s.rotto) { this.tv.L = []; this.ridis(); return; } super.turno(); }
  tuoTurno() { this.pre = this.tre() ? null : pensa({ k: 'analizza', f: this.M.fen(), o: { ms: this.T.t ? 900 : 1700 } }); }
  // prima che la mossa sia fatta: che cosa cambia?
  primaDi(m, chi) { const s = this.s; if (chi !== s.lato) return; const f = this.M.fen(), M = new Motore(f); M.fa(m); const dopo = M.fen(), T = this.T; if (this.tre()) { this.giud = pensa({ k: 'tre', f }).then(x => { const y = x.L.find(z => z[0] === m)[1], att = x.col === s.lato, L = x.L.slice().sort((p, q) => att ? (p[1] || 999) - (q[1] || 999) : (p[1] ? 1 : -1) - (q[1] ? 1 : -1)); return { rotto: att ? x.v > 0 && !y : !x.v && y > 0, best: L[0][0], v: y, esatto: true }; }); return; }
const pre = this.pre || Promise.resolve(null); this.giud = Promise.all([pre, pensa({ k: 'molte', L: [{ f, o: { solo: [m], ms: 700 } }] })]).then(([A, R]) => { const b = A?.[0], y0 = R?.[0]?.[0]?.v ?? b?.v ?? 0, v = b?.v ?? y0, y = b && m === b.m ? Math.max(y0, v) : y0, pat = T.g === 'patta'; return { rotto: !!b && m !== b.m && (pat ? y < -550 && v > -420 : v > 150 && y < 70 && v - y > 120 || T.t !== 'torri' && v > 450 && y < 160), best: b?.m, v: y }; }); void dopo; }
  async sceglie(H) {
    const s = this.s, g = this.gn, T = this.T, mai = new Promise(() => { }), J = await this.giud; this.giud = null; if (g !== this.gn || this.over) return mai; const n = H.length;
    if (J?.rotto) { this.after(0, () => { if (g !== this.gn) return; s.err++; s.rotto = { best: J.best, i: n - 1 }; this.pensando = false; s.msg = T.g === 'patta' ? 'Così si perde.' : 'Così la vittoria scappa: adesso è patta.'; this.suono('no'); this.tv.fr = [[da(H[n - 1]), a(H[n - 1]), '#ff5a3cc8']]; this.ridis(); this.salva(); this.disegna(); }); return mai; }
    const mie = Math.ceil(n / 2), fatto = T.g === 'vince' ? pr(H[n - 1]) && !this.M.attaccata(a(H[n - 1]), -s.lato) && (J?.esatto ? J.v > 0 : J?.v > 500) || !J?.esatto && J?.v > 900 && n > 4 && T.t : T.g === 'patta' && mie >= (T.t === 'P' ? 14 : 16);
    if (fatto) { this.after(0, () => { if (g !== this.gn || s.fin) return; this.pensando = false; this.chiudi(T.g === 'patta' ? 0 : s.lato, T.g === 'patta' ? 'tenuta' : 'resa'); this.salva(); this.disegna(); }); return mai; }
    if (this.tre()) { const x = await pensa({ k: 'tre', f: this.M.fen() }); if (g !== this.gn) return mai; const att = x.col === this.M.t; if (!att) { const L = x.L, z = L.filter(q => !q[1]), mx = Math.max(...L.map(q => q[1])), C = z.length ? z : L.filter(q => q[1] >= mx); return this.r.pick(C)[0]; } /* attacca una posizione patta: sceglie dove è più facile sbagliare */ const val = m => { this.M.fa(m); let v = 1; const t = this.M.fen(); this.M.disfa(); return { m, t, v }; }; const C = x.L.map(q => val(q[0])); let best = null, bv = -1; for (const c of C) { const y = await pensa({ k: 'tre', f: c.t }); if (g !== this.gn) return mai; if (!y || !y.L.length) continue; if (!new Motore(c.t).conta(1) && 0) continue; const sb = y.L.filter(q => q[1] > 0).length / y.L.length + this.r() * .25; if (sb > bv) { bv = sb; best = c.m; } } return best ?? x.L[0][0]; }
    return pensa({ k: 'scegli', f: s.f0, H, o: { prof: 40, err: 0, ms: 900 } });
  }
  attesa() { return .2 + passoLento() * .25; }
  a_mostra() { const s = this.s; if (!s.rotto) return; s.H.length = s.rotto.i; s.N.length = s.rotto.i; const b = s.rotto.best; s.rotto = null; s.vista = 1; this.apri(); s.msg = `La mossa era ${this.M.scrivi(b)}.`; this.tv.fr = [[da(b), a(b), '#1f9d6cd8']]; this.ridis(); }
  a_riprova() { const s = this.s; if (!s.rotto) return; s.H.length = s.rotto.i; s.N.length = s.rotto.i; s.rotto = null; s.msg = 'C’era di meglio: riprova da qui.'; this.apri(); }
  fatta(m, chi) { if (chi === this.s.lato) this.s.msg = ''; }
  get riuscito() { const f = this.s.fin; return f && (this.T.g === 'patta' ? f.v >= 0 : f.v > 0); }
  finita() { const s = this.s, F = this.fatti(), T = this.T; if (this.riuscito) { const q = s.vista ? 1 : s.err ? 2 : 3; F[T.id] = [Math.max(F[T.id]?.[0] || 0, q), (F[T.id]?.[1] || 0) + 1]; this.api.save('fatti', F); s.stelle = q; } }
  a_esci() { const F = this.fatti(), n = Object.keys(F).length, st = Object.values(F).reduce((x, y) => x + y[0], 0); this.score = st * 10; this.api.save('partita', null); this.end(n > 9 ? 3 : n > 4 ? 2 : n ? 1 : 0, [['Finali riusciti', `${n} su ${TEMI.length}`], ['Stelle', `${st} su ${TEMI.length * 3}`]], 'Finali'); }
  dopo() { super.dopo(); for (const c of this.el.querySelectorAll('canvas[data-f]')) { const l = 78, k = devicePixelRatio || 1; c.width = c.height = l * k; const g = c.getContext('2d'); g.scale(k, k); const M = new Motore(c.dataset.f); tavola(g, l, { b: M.b, coord: false, gira: M.t < 0 }); } }
  chiTocca() { if (this.s.rotto) return ''; const t = super.chiTocca(); return t?.n ? { n: '', c: t.c, t: `Muove il ${this.s.lato > 0 ? 'nero' : 'bianco'}` } : t; }
  html() {
    const s = this.s; if (s.fase === 'elenco') { const F = this.fatti(), ES = { donna: '8/8/3k4/8/3K4/8/6Q1/8 w - - 0 1', torre: '8/8/3k4/8/3K4/8/6R1/8 w - - 0 1', pedone: '8/3k4/8/3K4/3P4/8/8/8 w - - 0 1', fermare: '8/3k4/8/3K4/3P4/8/8/8 b - - 0 1', torri: '5rk1/5ppp/8/P7/8/8/1R3PPP/6K1 w - - 0 1', pedoni: '8/5ppp/3k4/8/3K4/P7/5PPP/8 w - - 0 1' }; return `<h2>Finali</h2><p>Di fronte c’è chi si difende al meglio. Se una mossa butta via il risultato, lo sai subito.</p><div class="col">${TEMI.map(t => `<button class="tb c ses" data-a="tema" data-v="${t.id}" style="display:grid;grid-template-columns:78px 1fr;gap:12px;align-items:center;text-align:left;padding:8px"><canvas data-f="${t.f || ES[t.id]}" style="width:78px;height:78px;border-radius:4px"></canvas><span><b>${t.n}</b><br><span class="dim" style="font-size:15px">${SCOPO[t.g]}${t.t ? '. Sempre diverso' : ''}</span><br><span style="color:var(--yel);letter-spacing:2px">${'★'.repeat(F[t.id]?.[0] || 0)}<span style="opacity:.3">${'★'.repeat(3 - (F[t.id]?.[0] || 0))}</span></span></span></button>`).join('')}</div>${Object.keys(F).length ? bt('Basta per ora', 'esci', '', { c: 'c', s: 'width:100%;margin-top:10px' }) : ''}`; }
    if (s.fase === 'attesa') return '<h3>Cerco una posizione adatta…</h3>';
    const T = this.T, f = s.fin, su = `<div class="scx-p"><span class="scx-n"><b style="font:800 24px/1 Display,sans-serif">${T.n.toUpperCase()}</b><span class="dim">${SCOPO[T.g]} con il ${s.lato > 0 ? 'bianco' : 'nero'}${T.g === 'matto' && s.n ? `. Si può in ${Math.ceil((s.n - 1) / 2)} mosse` : ''}</span></span></div>`, mie = Math.ceil(s.H.length / 2);
    if (f) return this.campo(su, `<h3>${this.riuscito ? T.g === 'patta' ? 'Patta salvata' : T.g === 'matto' ? 'Scacco matto' : 'Vittoria' : T.g === 'patta' ? 'Perso' : 'Solo patta'}</h3><p>${this.riuscito ? f.come === 'resa' && T.g === 'vince' ? 'Il resto è facile: l’avversario abbandona.' : f.come === 'tenuta' ? 'La difesa regge: può andare avanti così per sempre.' : `In ${mie} mosse.` : this.comeFinita()[1] + '.'} ${s.stelle ? `<span style="color:var(--yel)">${'★'.repeat(s.stelle)}</span>` : ''}</p><p class="dim">${T.d}</p><div class="fondo giu"><div class="g2">${bt('Altri finali', 'elenco', '', { c: 'c' })}${bt(T.f ? 'Da capo' : 'Un’altra', T.f ? 'dacapo' : 'altra', '', { c: 'c y' })}</div></div>`);
    if (s.rotto) return this.campo(su, `<p style="min-height:52px"><b style="color:var(--red)">${s.msg}</b></p><div class="fondo giu"><div class="g2">${bt('Mostra la mossa', 'mostra', '', { c: 'c' })}${bt('Riprovo da qui', 'riprova', '', { c: 'c y' })}</div></div>`);
    return this.campo(su, `${this.mosseScritte()}<p style="min-height:72px">${s.msg ? `<b>${s.msg}</b>` : T.d}</p><p class="dim">Mosse tue: ${mie}${T.g === 'patta' ? ` di ${T.t === 'P' ? 14 : 16}` : ''}</p><div class="fondo giu"><div class="g2">${bt('Altri finali', 'elenco', '', { c: 'c' }).replace('<button', '<button data-no')}${bt('Da capo', 'dacapo', '', { c: 'c' }).replace('<button', '<button data-no')}</div></div>`);
  }
  mossa() { const s = this.s; return s.fase === 'elenco' ? ['tema', this.r.pick(TEMI).id] : s.rotto ? ['riprova'] : s.fin ? ['elenco'] : ['nulla']; }
}
