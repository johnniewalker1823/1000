// Quarto di questo nome: luoghi, notti, sete, dicerie, condizioni, finali. Niente disegno, niente battute (quelle stanno in testi/).
import { Storia, leggi } from '../../js/avventura.js';
import { testi, reazioni, nomi } from './testi.js';
const { VOCI, COSE } = nomi, ORE = 4;
export const eVoce = o => !!VOCI[o], VOCE = eVoce;
// una frase da scegliere costa un'ora?
export const costo = (s, b) => { const k = [s.menu()?.voci.find(o => (o.n || o.b) === b)?.b ?? b].flat()[0], P = s.G.B.get(k)?.parti; return !!P && P[Math.min(s.volte(k), P.length - 1)].l.some(x => x[0] === 'ora' && x[1] > 0) && N(s) < 12; };
const N = s => s.s.atto, festa = s => N(s) === 12, cr = (s, v) => s.s.cr[v] ?? VOCI[v][2], viva = s => !s.h('lud_morta');
const v = (b, se, o = {}) => ({ b, ...(se ? { se } : {}), ...o }), R = { resta: 1 }, F = (b, se) => ({ b, resta: 1, fine: 1, ...(se ? { se } : {}) }), m = (...voci) => ({ voci }), mm = (...voci) => ({ voci, muto: 1 });
const ferr = s => ['ferr_legge', 'ferr_denaro', 'ferr_tesoro', 'ferr_terrore'].some(k => s.h(k)), presa = s => ['cug_comprata', 'cug_spaventata', 'cug_sa', 'cug_prove'].some(k => s.h(k));
const digiuno = s => !s.s.pasti[N(s)] && !festa(s), DESTRA = new Set(['piazza', 'farmacia', 'ambulatorio', 'giornale', 'locanda', 'chiesa', 'cantiere', 'galleria', 'stazione']), PRIVATE = { farmacia: 'inv_farmacia', ambulatorio: 'inv_ambulatorio', giornale: 'inv_giornale', mulino_dentro: 'inv_mulino' };
const fuori = s => s.s.fuori === N(s), prove = s => ['telegramma', 'fattura', 'perizia'].filter(o => s.ha(o)).length;

// ================= LA NOTTE =================
export class Conte extends Storia {
  constructor(G, s) { super(G, s); this.prepara(); }
  prepara() { const s = this.s; s.ore ??= ORE; s.sete ??= 1; s.pasti ??= {}; s.cr ??= {}; s.nn ??= {}; s.apre ??= 1; return this; }
  creduta(o) { return cr(this, o); }
  voci_() { return this.s.inv.filter(eVoce); } cose_() { return this.s.inv.filter(o => !eVoce(o)); }
  sposta(o, d) { this.s.cr[o] = Math.max(0, Math.min(3, cr(this, o) + d)); }
  quante(modo) { return Object.values(this.s.pasti).filter(x => x === modo).length; }
  // dicerie: una mossa per notte, l'effetto la sera dopo
  diceria(come, a, b) {
    const s = this.s; if (s.coda.length || s.menu || festa(this) || !this.ha(a)) return false; if (s.gest?.n === s.atto) { this.metti('x.voci'); return true; }
    if (come === 'copre' && cr(this, a) > cr(this, b)) [a, b] = [b, a]; s.gest = { n: s.atto, come, a, b }; this.metti('x.mandato'); return true;
  }
  fai(verbo, id, ogg) {
    const s = this.s; if (s.coda.length || s.menu) return false;
    if (verbo === 'unisci' && id !== ogg && (eVoce(id) || eVoce(ogg))) { if (eVoce(id) && eVoce(ogg)) { if (festa(this)) { this.metti('x.voce_oggetto'); return true; } return this.diceria('copre', id, ogg); } this.metti('x.voce_oggetto'); return true; }
    if (verbo === 'vai' || verbo === 'mappa') { const a = verbo === 'mappa' ? id : this.punti().find(q => q.id === id)?.a; if (!a || (verbo === 'mappa' && !this.raggiungibili().includes(a))) return false; this.viaggio(a); return true; }
    if (verbo === 'con' && eVoce(ogg)) { const q = this.punti().find(x => x.id === id); if (q && !q.p) { if (!this.esito(this.G.con[ogg + '>' + s.scena + '.' + id])) this.varia(0, 'c.voce'); return true; } }
    return super.fai(verbo, id, ogg);
  }
  raggiungibili() { const L = festa(this) ? ['studio', 'sala', 'ponte', 'piazza', 'stazione'] : Object.keys(this.s.visti); return L.filter(k => this.s.visti[k] && (!PRIVATE[k] || this.h(PRIVATE[k]))); }
  viaggio(a) {
    const s = this.s; if (PRIVATE[a] && !this.h(PRIVATE[a])) return this.metti('porta.' + a.replace('_dentro', ''));
    if (DESTRA.has(a) && !DESTRA.has(s.scena) && this.h('ponte_giu') && !festa(this) && s.nn.ponte !== s.atto) { s.nn.ponte = s.atto; this.metti('x.ponte_giu'); }
    if (this.h('aglio') && PRIVATE[a] && a !== 'mulino_dentro' && s.nn.aglio !== s.atto) { s.nn.aglio = s.atto; this.metti('porta.aglio'); }
    if (a.startsWith('mulino') && s.atto === 6) s.nn.mulino6 = 1; s.coda.push(['vai', a]);
  }
  // un passo della coda: come nel motore comune, più le cose di questo gioco
  passo() {
    const s = this.s; for (; ;) {
      while (s.coda.length) {
        const x = s.coda.shift(), [a, v] = x; if (a === 'l' || a === 'suono' || a === 'pausa') return x;
        if (a === 'b') { const B = this.G.B.get(v); if (!B) throw new Error('manca il brano ' + v); const n = s.v[v] = (s.v[v] || 0) + 1; s.coda.unshift(...B.parti[Math.min(n, B.parti.length) - 1].l.map(y => [...y])); }
        else if (OPS[a]) { const r = OPS[a](this, v); if (r) return r; }
        else if (a === '+') { if (this.G.nomi.OGGETTI[v]) { if (!this.ha(v)) { s.inv.push(v); if (eVoce(v)) s.cr[v] ??= VOCI[v][2]; return ['preso', v]; } } else s.f[v] = 1; }
        else if (a === '-') { if (this.G.nomi.OGGETTI[v]) s.inv = s.inv.filter(o => o !== v); else delete s.f[v]; }
        else if (a === '!') { const nuovo = !s.f[v]; s.f[v] = 1; if (nuovo && this.G.nomi.APPUNTI[v]) return ['appunto', v]; }
        else if (a === 'vai') { this.arriva(v); return x; }
        else if (a === 'atto') { s.atto = v; return x; }
        else if (a === 'menu') s.menu = v;
        else if (a === 'poi') { const o = this.G.menu[v].voci.find(y => (y.n || y.b) === x[2]), r = this.val(o.poi); if (r !== undefined) this.esito(typeof r === 'object' && r !== null ? { menu: null, ...r } : { menu: r }); else s.coda.push(['menu', v]); }
        else throw new Error('regia: ' + a);
      }
      if (s.menu || s.finito || festa(this) || s.ore > 0) return null; this.metti('alba.tardi'); s.coda.push(['alba', 1]);
    }
  }
}
const OPS = {
  ora(st, n) { const s = st.s; if (festa(st)) return; s.ore = Math.max(0, s.ore - n); if (s.ore === 1 && st.volte('alba.unora') < 3 && s.nn.unora !== s.atto) { s.nn.unora = s.atto; s.coda.unshift(['b', 'alba.unora']); } },
  bevi(st, k) { const s = st.s; s.pasti[k === 'svista' ? s.atto - 1 : s.atto] = k; s.sete = 0; },
  su(st, o) { st.sposta(o, 1); }, giu(st, o) { st.sposta(o, -1); }, spillo(st, n) { st.s.spilli = (st.s.spilli || 0) + n; },
  apre(st, n) { st.s.apre = n; },
  alba(st) { dorme(st); }, chiudi(st, k) { st.s.finito = k; return ['fine', k]; },
  fine(st, k) { st.s.epi = k; const L = epilogo(st, k); for (const b of L) st.metti(b); st.metti(k === 'orario' && st.h('succ_ok') ? 'fin.orario_ok' : 'fin.' + k); st.s.coda.push(['chiudi', k]); },
};
// si chiude una notte e se ne apre un'altra
function dorme(st) {
  const s = st.s, n = s.atto, L = [], q = s.pasti[n], b = k => L.push(['b', k]), lu = k => viva(st) ? k : k + '.l', g = s.gest;
  if (n === 6 && !st.h('ponte_salvo') && !st.h('ponte_perso')) b(st.h('ponte_soldi') || cr(st, 'v_ponte') > 2 ? 'voto.assente_salvo' : 'voto.assente');
  if (n === 7 && !st.h('jost')) b('sternau.sola');
  if (!q) s.sete++; if (s.sete >= 3) { const k = s.svista = (s.svista || 0) + 1; b(!viva(st) ? k === 1 ? 'svista.1l' : 'svista.3' : 'svista.' + Math.min(3, k)); }
  if (g && g.n === n) { if (g.come === 'corre') { st.sposta(g.a, -1); b('voce.corre'); } else if (g.come === 'smentisce') { st.sposta(g.a, 1); b('smentita.' + g.a); } else { st.sposta(g.a, -2); st.sposta(g.b, 1); b('voce.copre'); } }
  if (st.h('aglio') && cr(st, 'v_aglio') === 0) b('aglio.via');
  if (q === 'ludmila') b('dopo.ludmila' + Math.min(4, st.quante('ludmila'))); if (q === 'krone') b(st.quante('krone') > 1 ? 'dopo.krone2' : 'dopo.krone'); if (q === 'macellaio' && st.quante('macellaio') < 4) b('dopo.macellaio' + st.quante('macellaio')); if (q === 'rosalia' && st.quante('rosalia') === 1) b('dopo.rosalia'); if (q === 'stagnino') b('dopo.stagnino'); if (q === 'vera' && st.quante('vera') === 1) b('dopo.vera');
  const morta = !viva(st) || q === 'ludmila' && st.quante('ludmila') > 3, l = k => morta ? k + '.l' : k; delete s.f.leop_va; s.atto = n + 1; s.ore = ORE; s.apre = 1; s.menu = null;
  const st_ = s.nn.stagnino; if (q === 'stagnino') s.nn.stagnino = n; if (st_ && n + 1 >= st_ + 3 && !st.h('sorella_arrivata')) { b('sorella'); s.f.sorella_arrivata = 1; }
  const E = { 2: ['notte.2'], 3: ['notte.3'], 4: [...(st.h('pavel_lunedi') ? ['notte.4.lunedi'] : [])], 5: [l('notte.5')], 6: [l('notte.6')], 7: [l('notte.7')], 11: [...(!st.h('succ_ok') ? [l('notte.11.weiss')] : []), l('notte.11')], 12: ['notte.12'] }[n + 1] || [];
  if (n + 1 === 4) E.unshift(st.h('pavel_visto') ? 'notte.4' : 'notte.4b');
  if (n + 1 === 8) E.push(l('notte.8.matej'), st.h('pranzo') && !morta ? 'notte.8.pranzo' : l('notte.8.niente'));
  if (n + 1 === 9) E.push(l(st.h('matej_giocata') ? 'notte.9.matej' : 'notte.9.matej0'), ...(st.h('ponte_perso') ? [l('notte.9.ponte')] : []), ...(!ferr(st) && !st.h('nicchia') ? [l('notte.9.cripta') + (st.h('cug_spaventata') ? '.s' : '')] : []), l('notte.9'));
  if (n + 1 === 10) { E.push(st.h('florian_posa') ? 'notte.10.florian' : 'notte.10.nessuno'); if (morta) E[0] += '.l'; if (st.h('florian_posa') && !st.volte('florian.foto')) E.push('foto.tasca'); if (st.h('ferr_tesoro') && !st.h('nicchia')) E.push(l('notte.10.krone') + (st.h('cug_spaventata') ? '.s' : '')); E.push(l('notte.10')); }
  if (s.sete === 2 && n + 1 < 12) E.push('x.sete');
  s.coda.push(['vai', 'studio'], ...(n + 1 === 12 ? [...L, ['vai', 'stazione'], ['atto', 12]] : [['atto', n + 1], ...L]), ...E.map(k => ['b', k]), ['apre', 0]);
}
function epilogo(st, k) {
  const h = x => st.h(x), L = [], b = x => L.push('ep.' + x), lud = st.quante('ludmila');
  const via = k === 'giustizia' || k === 'cugina' || k === 'alba'; b(!viva(st) ? 'lud_morta' : lud > 2 ? 'lud_stanca' : via ? 'lud_sana.a' : 'lud_sana');
  if (h('mutuo')) b('mutuo'); else if (k !== 'giustizia') b((h('anna_jakob') ? 'anna_jakob' : h('anna_klara') ? 'anna_klara' : 'anna_no') + (via || k === 'erede' ? '.a' : ''));
  if (k !== 'cugina') b(h('cug_spaventata') ? 'cug_spaventata' : h('cug_comprata') ? 'cug_comprata' : h('cug_prove') || h('rubate') ? 'cug_prove' : h('cug_sa') || h('leop_capito') ? 'cug_sa' : 'cug_niente');
  if (k !== 'leggenda') b(k === 'giustizia' ? 'gal_stampato' : h('capro') ? 'gal_capro' : 'gal_niente'); if (k !== 'leggenda') b(h('ponte_giu') ? 'ponte_giu' : 'ponte_salvo');
  b(h('vera_sa') ? 'vera_sa' : h('vera_acqua') ? 'vera_acqua' : h('vera_nemica') ? 'vera_nemica' : 'vera_niente');
  if (h('florian_morto')) b('florian'); else if (h('occhiali_morto')) b('occhiali'); if (h('sorella_arrivata') && !h('capro')) b(h('risposto') ? 'sorella' : 'sorella_no'); if (h('conto')) b('bruno'); return L;
}

// ================= I LUOGHI =================
const tutte = (sc, ...meno) => Object.keys(COSE[sc]).filter(k => !meno.includes(k)), aperto = s => ({ neve: festa(s) });
const scene = {
  studio: { chi: s => festa(s) ? [] : s.s.apre ? viva(s) ? ['ludmila'] : ['toll'] : ['toll'], uscite: { a_sala: 'sala' }, vista: () => ({ posta: true }) },
  sala: {
    chi: s => ({ 1: s.h('breza_uscito') ? [] : ['breza'], 2: [...(s.h('leop_locanda') ? [] : ['leopoldine']), ...(s.h('pavel_via') ? [] : ['pavel'])], 4: s.h('hollar_uscito') ? [] : ['hollar'], 7: s.h('sternau_qui') && !s.h('servita') ? ['sternau'] : [], 8: s.h('weiss_qui') ? ['weiss'] : [] }[N(s)] || []).concat(fuori(s) && !presa(s) && ![7, 8].includes(N(s)) ? ['leopoldine'] : []),
    uscite: { a_studio: 'studio', a_cucina: 'cucina', a_cripta: 'cripta', a_ponte: 'ponte' }, vista: s => ({ velo: !s.h('velo_preso'), cena: [7, 8].includes(N(s)) }), entra: [['leop1.entra', s => N(s) === 2 && !s.h('leop_locanda')]],
  },
  cucina: { chi: s => !viva(s) || festa(s) ? [] : [s.h('sedia') ? 'ludmila_2' : 'ludmila'], uscite: { a_sala: 'sala' }, vista: s => ({ sedia: s.h('sedia') || !viva(s) }) },
  cripta: { chi: s => s.h('leop_va') ? ['leopoldine'] : [], cose: s => s.h('picchetti') ? tutte('cripta') : tutte('cripta', 'picchetti'), uscite: { a_sala: 'sala' }, vista: s => ({ picchetti: s.h('picchetti'), nicchia: s.h('nicchia') ? 'aperta' : 'murata' }) },
  bosco: { chi: ['rosalia'], uscite: { a_ponte: 'ponte', a_mulino: 'mulino' }, vista: aperto },
  ponte: { chi: s => N(s) < 7 && !s.h('stagnino_morto') ? ['viandante'] : [], uscite: s => festa(s) ? { a_sala: 'sala', a_piazza: 'piazza' } : { a_sala: 'sala', a_bosco: 'bosco', a_mulino: 'mulino', a_piazza: 'piazza' }, vista: s => ({ ...aperto(s), ponte: s.h('ponte_giu') ? 'demolito' : 'intero', alba: s.volte('parapetto.menu') > 0 }) },
  mulino: { chi: ['jakob'], uscite: { a_ponte: 'ponte', a_bosco: 'bosco', a_mulino_dentro: 'mulino_dentro' }, vista: aperto },
  mulino_dentro: { chi: ['jakob'], uscite: { a_mulino: 'mulino' } },
  piazza: {
    chi: s => festa(s) ? [] : ['macellaio', ...(s.h('inv_giornale') ? [] : ['sax']), ...(N(s) > 4 || s.h('hollar_uscito') ? ['hollar'] : []), ...(s.h('florian_posa') && N(s) > s.s.posa && N(s) < 10 ? ['florian_c'] : [])], cose: s => tutte('piazza', ...(s.h('aglio') ? [] : ['aglio']), ...(N(s) > 2 ? [] : ['manifesto'])),
    uscite: s => festa(s) ? { a_ponte: 'ponte', a_stazione: 'stazione' } : { a_ponte: 'ponte', a_farmacia: 'farmacia', a_ambulatorio: 'ambulatorio', a_giornale: 'giornale', a_locanda: 'locanda', a_chiesa: 'chiesa', a_stazione: 'stazione' }, vista: s => ({ ...aperto(s), aglio: s.h('aglio'), manifesti: N(s) > 2, tacche: Math.min(4, s.quante('macellaio')) }),
  },
  farmacia: { chi: s => N(s) === 1 && !s.h('breza_uscito') ? [] : ['breza'], uscite: { a_piazza: 'piazza' }, vista: s => ({ verdetto: s.h('ponte_perso') || s.h('ponte_salvo') }) },
  ambulatorio: { chi: ['vera'], uscite: { a_piazza: 'piazza' }, vista: s => ({ spilli: Math.min(5, 1 + (s.s.spilli || 0)) }) },
  giornale: { chi: ['sax'], uscite: { a_piazza: 'piazza' }, vista: s => ({ necrologio: N(s) > 9 }) },
  locanda: {
    chi: s => ['berta', ...(N(s) > 1 && (N(s) > 2 || s.h('leop_locanda')) && !fuori(s) && !s.h('leop_va') && !s.h('cug_spaventata') ? ['leopoldine'] : []), ...(N(s) > 2 && N(s) < 10 && !s.h('florian_posa') ? ['florian'] : []), ...(N(s) > 1 ? ['krone'] : [])].concat(N(s) > 8 && (s.h('weiss_via') || s.h('weiss_qui')) && !s.h('succ_ok') ? ['weiss'] : []),
    cose: s => bauleC(s) ? tutte('locanda') : tutte('locanda', 'baule'), uscite: { a_piazza: 'piazza' }, vista: s => ({ specchio: s.h('specchio_velato') ? 'velato' : 'scoperto', baule: bauleC(s) }),
  },
  chiesa: { chi: s => s.h('matej_morto') ? [] : ['matej'], uscite: { a_piazza: 'piazza' }, vista: s => ({ candele: !s.h('matej_morto'), sedia: !s.h('matej_morto') }), entra: [['chiesa.vuota', s => s.h('matej_morto')]] },
  cantiere: { chi: ['rehm', 'marko'], uscite: { a_stazione: 'stazione', a_galleria: 'galleria' }, cose: () => tutte('cantiere'), vista: s => ({ ...aperto(s), croci: morti(s), gente: true }) },
  galleria: { chi: [], uscite: { a_cantiere: 'cantiere' }, vista: s => ({ lampada: s.h('gas_sai') ? 'spenta' : 'accesa' }) },
  stazione: {
    chi: s => !festa(s) ? ['klara'] : ['klara_2', 'rehm', 'breza', 'vera', 'sax', 'hollar_2', ...(s.h('cug_spaventata') ? [] : ['leopoldine']), 'jakob', 'macellaio', 'berta', 'krone', 'toll', 'rosalia', ...(viva(s) ? ['ludmila'] : []), 'marko', ...(s.h('sternau_via') ? [] : ['sternau'])],
    cose: s => festa(s) ? tutte('stazione', ...(s.h('sternau_via') ? ['vagone'] : [])) : tutte('stazione', 'nastro', 'palco', 'vagone'), uscite: s => festa(s) ? { a_piazza: 'piazza' } : { a_piazza: 'piazza', a_cantiere: 'cantiere' }, vista: s => ({ ...aperto(s), festa: festa(s), treno: festa(s) && !s.h('sternau_via') }),
  },
};
const bauleC = s => N(s) > 1 && (N(s) > 2 || s.h('leop_locanda')), morti = s => s.h('quattro_morti') ? 4 : s.h('due_morti') ? 2 : s.h('pavel_morto') ? 1 : 0;

// ================= PARLARE =================
const inSala = s => s.s.scena === 'sala', leop = s => s.h('cug_comprata') ? 'leop.comprata' : s.h('rubate') && !s.volte('leop.niente_carte') ? 'leop.niente_carte' : s.h('cug_sa') ? 'leop.sa' : 'leop.ciao';
const centro = s => !s.h('centro_fatto') && ((s.s.spilli || 0) > 2 || (s.s.spilli || 0) > 0 && s.h('no_polso') && N(s) > 4 || (s.s.spilli || 0) > 0 && N(s) > 7);
const foto = s => s.h('florian_posa') && !s.volte('florian.foto') && N(s) > s.s.posa;
const F12 = { rehm: s => s.h('rehm_sa') ? 'festa.rehm_sa' : 'festa.rehm', leopoldine: 'festa.leop', hollar: 'festa.hollar' };
const parlaNotte = {
  ludmila: s => ({ b: s.h('sedia') ? 'ludmila.stanca' : 'ludmila.ciao', menu: 'ludmila' }), toll: { b: 'toll.ciao', menu: 'toll' },
  breza: s => inSala(s) ? { b: 'breza1.ciao', menu: 'breza1' } : { b: 'breza2.ciao', menu: 'breza2' },
  leopoldine: s => s.s.scena === 'cripta' ? 'cripta.leop' : inSala(s) && N(s) === 2 ? { b: 'leop1.ciao', menu: 'leop1' } : { b: leop(s), menu: 'leop' },
  pavel: { b: 'pavel.ciao', menu: 'pavel' }, hollar: s => inSala(s) ? { b: 'hollar1.ciao', menu: 'hollar1' } : { b: 'hollar.ciao', menu: 'hollar' },
  weiss: s => inSala(s) ? { b: 'weiss.ciao', menu: 'weiss' } : { b: s.h('weiss_via') ? 'weiss2.ciao' : 'weiss2.ciao_b', menu: 'weiss2' }, sternau: { b: 'sternau.ciao', menu: 'sternau' },
  vera: s => centro(s) ? { b: 'vera.centro', menu: 'centro' } : s.h('cert_halm') && N(s) > 8 && !s.volte('vera.certfalso') ? { b: ['vera.ciao', 'vera.certfalso'], menu: 'vera' } : { b: 'vera.ciao', menu: 'vera' },
  sax: s => s.s.scena === 'piazza' ? { b: 'sax.fuori', menu: 'saxf' } : { b: 'sax.ciao', menu: 'sax' }, berta: { b: 'berta.ciao', menu: 'berta' },
  krone: s => s.h('specchio_velato') ? { b: 'krone.ciao', menu: 'krone' } : s.volte('krone.specchio') ? 'krone.specchio_ancora' : 'krone.specchio',
  florian: { b: 'florian.ciao', menu: 'florian' }, florian_c: s => foto(s) ? { b: 'florian.foto', menu: 'florian2' } : { b: 'florian.ciao', menu: 'florian2' },
  macellaio: { b: 'macellaio.ciao', menu: 'macellaio' }, viandante: { b: 'stagnino.ciao', menu: 'stagnino' }, rosalia: { b: 'rosalia.ciao', menu: 'rosalia' },
  jakob: s => s.s.scena === 'mulino_dentro' ? s.h('anna_jakob') ? s.volte('anna.no') || s.volte('anna.nonso') ? 'jakob.dopo' : { menu: 'anna2' } : { menu: 'anna' } : s.h('anna_jakob') ? 'jakob.dopo' : { b: 'jakob.ciao', menu: 'jakob' },
  klara: s => s.h('anna_klara') ? 'klara.dopo' : { b: 'klara.ciao', menu: 'klara' }, matej: s => N(s) === 8 ? s.h('matej_giocata') ? 'matej8.dopo' : { b: 'matej8.ciao', menu: 'matej8' } : { b: 'matej.ciao', menu: 'matej' },
  rehm: s => offre(s) ? { b: 'rehm.offerta', menu: 'rehm' } : { b: s.h('rehm_sa') ? 'rehm.ciao_sa' : 'rehm.ciao', menu: 'rehm' }, marko: { b: 'marko.ciao', menu: 'marko' },
};
const offre = s => N(s) > 9 && !s.h('offerta') && !s.h('marko_ok') && !s.h('stampato') && !s.h('capro');
const parla = Object.fromEntries(Object.entries(parlaNotte).map(([p, f]) => [p, s => festa(s) ? p === 'sternau' ? { b: 'vagone.ciao', menu: 'vagone' } : s.val(F12[p]) || 'festa.' + p : typeof f === 'function' ? f(s) : f]));
const sa = s => s.h('cug_sa') || s.h('leop_capito'), sorellaR = s => s.ha('sorella'), votoEsito = s => s.h('ponte_soldi') || cr(s, 'v_ponte') > 1, cena = (b, o = {}) => ({ b, resta: 1, se: s => digiuno(s) && (!o.se || o.se(s)), poi: o.poi });
const alibi = s => { const p = s.s.pasti[6]; return 'alibi.' + (p || (s.s.nn.mulino6 ? 'mulino' : 'casa')); };
const giust = s => ({ b: s.h('anna_klara') ? 'palco.gas_sapeva' : 'palco.gas', menu: 'giust' });
const menu = {
  ludmila: m(cena('ludmila.cena'), v('ludmila.pranzo', s => N(s) < 8 && s.h('successione') && !s.h('goloso'), { volte: 2 }), v('ludmila.pranzo2', s => N(s) < 8 && s.h('goloso') && s.quante('ludmila') < 3), v('ludmila.pranzo3', s => N(s) < 8 && s.h('goloso') && s.quante('ludmila') > 2 && !s.h('pranzo')), v('ludmila.halm', s => s.h('successione')), v('ludmila.mano', s => s.h('stessa_mano') && !ferr(s), { fa: s => { s.s.nn.mano = N(s); } }), v('ludmila.sternau', s => N(s) === 7), v('ludmila.stefan', s => N(s) > 1 + s.volte('ludmila.stefan') * 2, { volte: 4 }), v('ludmila.anna', s => N(s) > 5), v('ludmila.dopo_anna', s => s.h('anna_jakob')), v('ludmila.domani', s => N(s) === 11), F('ludmila.via')),
  toll: m(v('toll.lettera', s => N(s) < 8), v('toll.weiss', s => s.h('successione') && N(s) < 8), v('toll.certificato', s => s.h('successione') && !s.ha('certificato') && !s.h('succ_ok')), v('toll.ponte', s => s.h('ponte_sai') && N(s) < 7 && !s.h('ponte_soldi')), v('toll.ponte_si', s => s.volte('toll.ponte') && N(s) < 7 && !s.h('ponte_salvo') && !s.h('ponte_perso')), v('toll.aglio', s => s.h('aglio')), v('toll.rendita', s => s.h('cugina_sai') && !presa(s) && !s.h('fratello_trovato')), v('toll.culla'), v('toll.occhiali', s => N(s) > 4), v('toll.eredi', s => N(s) === 11), F('toll.via')),
  breza1: m(v('breza1.ponte'), v('breza1.maledizione', s => s.h('ponte_sai')), v('breza1.lettera'), v('breza1.salute'), F('breza1.via')),
  leop1: m(v('leop1.chi'), v('leop1.prove', s => s.h('cugina_sai')), v('leop1.vuole', s => s.h('cugina_sai')), v('leop1.ritratti'), F('leop1.via')),
  pavel: m(v('pavel.supplica'), v('pavel.buio', s => s.h('pavel_visto')), { ...F('pavel.via'), fa: '+pavel_via' }),
  hollar1: m(v('hollar1.morto'), v('hollar1.colpa'), v('hollar1.dove'), v('hollar1.trasferimento'), { ...F('hollar1.via'), fa: '+hollar_uscito' }),
  weiss: m(v('weiss.cosa', s => !s.h('succ_ok')), v('weiss.firma', s => !s.h('succ_ok') && (s.ha('certificato') || s.ha('fotografia'))), v('weiss.firma0', s => !s.h('succ_ok') && !s.ha('certificato') && !s.ha('fotografia'), R), v('weiss.ritratto'), F('weiss.via')),
  weiss2: m(v('weiss2.firma', s => s.ha('certificato') && s.ha('fotografia'), { fine: 1 }), v('weiss2.firma0', s => !(s.ha('certificato') && s.ha('fotografia')), R), F('weiss2.via')),
  sternau: m(v('sternau.viaggio'), v('sternau.galleria'), v('sternau.ferrovia'), v('sternau.valle'), { b: 'sternau.cena', poi: 'cena' }, F('sternau.via')),
  cena: mm(...['strada', 'cantina', 'no'].map(k => ({ b: 'sternau.cena.' + k, ...(k === 'cantina' ? { se: s => s.ha('bottiglia') } : {}), poi: s => ({ b: s.h('cug_spaventata') && s.s.spav <= 7 ? 'sternau.cocchiere_leop' : 'sternau.cocchiere', menu: null }) }))),
  breza2: m(v('breza2.vota', s => N(s) === 6 && !s.h('ponte_salvo') && !s.h('ponte_perso'), { resta: 1, poi: 'voto' }), v('breza2.ponte', s => N(s) < 7), v('breza2.colpa', s => N(s) > 4), v('breza2.registri'), F('breza2.via')),
  voto: m({ b: 'voto.legge', resta: 1, se: s => !s.volte('voto.legge') }, { b: 'voto.paura', poi: s => ({ b: votoEsito(s) ? 'voto.salvo' : 'voto.perso', menu: null }) }, { b: 'voto.riparo', poi: null }),
  vera: m(cena('vera.cena', { se: s => s.h('accordo') }), v('vera.accordo', s => s.h('vera_sa')), v('vera.visita', s => s.h('successione') && !s.ha('certificato') && !s.h('succ_ok'), { resta: 1, poi: 'visita' }), v('vera.morti', s => s.h('facce') && N(s) > 6), v('vera.carta'), v('vera.sola'), F('vera.via')),
  visita: mm({ b: 'visita.polso', poi: 'vera', resta: 1, se: s => !s.h('no_polso') }, { b: 'visita.orologio', se: s => s.h('batte') || s.h('no_polso'), poi: 'vera' }, { b: 'visita.via', resta: 1, poi: 'vera' }),
  centro: m({ b: 'centro.si', poi: 'vera' }, { b: 'centro.acqua', poi: 'vera' }, { b: 'centro.minaccia', poi: 'vera' }),
  saxf: m(v('sax.fuori.stile'), v('sax.fuori.giorno'), F('sax.fuori.via')), sax: m(v('sax.necrologio', s => N(s) > 9), v('sax.aria', s => (s.h('gas_sai') || s.h('ventilatore_sai') || s.h('vera_gas')) && !s.h('stampato')), v('sax.conte'), v('sax.fine'), v('sax.annate'), F('sax.via')),
  hollar: m(v('hollar.indagine', s => !s.h('capro')), v('hollar.nome', s => !s.h('capro')), v('hollar.stagnino', s => s.h('hollar_nome') && s.h('stagnino_morto') && !s.h('capro')), v('hollar.marko', s => s.h('hollar_nome') && !s.h('capro')), v('hollar.aria', s => s.h('gas_sai') || s.h('ventilatore_sai')), v('hollar.dopo', s => s.h('capro')), F('hollar.via')),
  berta: m(v('berta.gente', s => N(s) > 2 && N(s) < 7), v('berta.specchio', s => !s.h('specchio_velato')), v('berta.aglio', s => s.h('aglio')), v('berta.ludmila', s => viva(s) && s.quante('ludmila') > 0), v('berta.donna', s => s.h('svista')), F('berta.via')),
  krone: m(v('krone.ferrovia', s => !ferr(s) && !s.h('mutuo')), v('krone.mutuo', s => s.h('krone_prezzo') && !ferr(s) && !s.h('mutuo')), v('krone.salute', s => s.quante('krone') > 0), F('krone.via')),
  scale: mm(cena('krone.dorme', { se: s => N(s) > 1, poi: null }), { b: 'leop.spavento2', se: s => s.h('spav1') && s.s.spav1n < N(s) && !presa(s) && !fuori(s), fa: s => { s.s.spav = N(s); if (N(s) < 8) s.s.coda.push(['b', 'leop.corriera']); }, poi: null }, F('scale.via')),
  florian: m(v('florian.posa', s => s.h('successione') && !s.h('florian_mantello')), v('florian.compagnia'), F('florian.via')), florian2: m(v('florian.ridia'), v('florian.parti', s => N(s) > 6), F('florian.via')),
  leop: m(v('leop1.chi', s => !s.h('cugina_sai')), v('leop1.prove', s => s.h('cugina_sai') && !s.h('prove_sai')), v('leop1.vuole', s => s.h('cugina_sai')), v('leop.trovato', s => s.h('fratello_trovato') && !s.h('cug_sa')), v('leop.rendita', s => s.h('rendita') && !presa(s) && !s.h('rubate') && !s.h('fratello_trovato')), v('leop.cena', s => !inSala(s) && !(s.s.fuori >= N(s)) && s.h('prove_sai') && !presa(s) && !s.h('rubate') && N(s) < 11 && ![6, 7].includes(N(s)), { resta: 1, fa: s => { s.s.fuori = N(s) + 1; } }), v('leop.stefan', s => s.h('cugina_sai')), v('leop.verita', s => s.h('leop_stefan') && !presa(s) && !s.h('fratello_trovato'), { resta: 1, fine: 1 }), v('leop.spavento1', s => s.h('cugina_sai') && !presa(s) && !s.h('spav1') && !s.h('fratello_trovato'), { fa: s => { s.s.spav1n = N(s); } }), v('leop.piano', s => !inSala(s)), v('leop.orologio'), F('leop.via')),
  macellaio: m({ ...cena('macellaio.cena') }, v('macellaio.bottiglia', s => N(s) > 4 && N(s) < 8), v('macellaio.aglio', s => s.h('aglio')), v('macellaio.conto', s => s.quante('macellaio') > 0), v('macellaio.scala', s => N(s) > 8), F('macellaio.via')),
  stagnino: m({ ...cena('stagnino.cena', { se: s => s.h('stagnino_solo'), poi: null }) }, v('stagnino.strada'), v('stagnino.pentola'), F('stagnino.via')),
  jakob: m({ b: 'jakob.anna2', se: s => s.h('anna_detta'), poi: null }, { b: 'jakob.anna1', se: s => s.volte('jakob.affitto') + s.volte('jakob.farina') + s.volte('jakob.ferrovia') > 0, poi: null }, v('jakob.mutuo', s => s.h('mutuo')), v('jakob.affitto'), v('jakob.farina'), v('jakob.ferrovia'), F('jakob.via')),
  anna: mm({ b: 'anna.cosa', poi: 'anna2' }, F('anna.via')), anna2: m({ b: 'anna.no', poi: 'anna3' }, { b: 'anna.nonso', poi: 'anna3' }), anna3: m(v('anna.paga'), v('anna.scusa'), F('anna.via')),
  klara: m(v('klara.chiedi', s => s.h('telegramma_sai') && N(s) > 6, { resta: 1, poi: 'klara2' }), v('klara.ferrovia', s => N(s) > 3), v('klara.sternau'), v('klara.lavoro'), F('klara.via')),
  klara2: mm({ b: 'klara.vero', poi: s => ({ b: [alibi(s), s.h('anna_jakob') ? 'klara.sapeva' : 'klara.dodici'], menu: s.h('anna_jakob') ? null : 'klara3' }), resta: 1 }, { b: 'klara.bugia', resta: 1, fine: 1 }), klara3: mm({ b: 'klara.dodici_vero', fine: 1 }, { b: 'klara.dodici_bugia', resta: 1, fine: 1 }),
  rosalia: m({ ...cena('rosalia.cena1', { se: s => s.h('rosalia_sa') && s.quante('rosalia') === 0 }) }, cena('rosalia.cena2', { se: s => s.quante('rosalia') === 1 }), cena('rosalia.cena3', { se: s => s.quante('rosalia') === 2 }), cena('rosalia.cena4', { se: s => s.quante('rosalia') > 2 }), v('rosalia.sa'), v('rosalia.paese'), v('rosalia.mogli'), v('rosalia.matej', s => s.h('matej_morto')), F('rosalia.via')),
  matej: m({ b: 'matej.partita', volte: 5, se: s => s.s.nn.scacchi !== N(s), fa: s => { s.s.nn.scacchi = N(s); } }, v('matej.galleria', s => N(s) > 6), v('matej.malattia'), v('matej.potrei', s => s.h('matej_malato')), F('matej.via')),
  matej8: mm(...['vinci', 'perdi', 'ferma'].map(k => ({ b: 'matej8.' + k, fa: s => { s.s.f.matej_giocata = 1; }, poi: { b: 'matej8.entra', menu: 'matej9' } }))), matej9: mm(...['si', 'no'].map(k => ({ b: 'matej8.' + k, poi: { b: 'matej8.dopo', menu: null } }))),
  rehm: m(v('rehm.traccia', s => N(s) > 2 && !ferr(s)), v('rehm.sposta', s => s.h('traccia_sai') && !ferr(s)), v('rehm.ventilatore', s => s.h('cassa_sai') || s.h('cassa_vuota') || s.h('mantice_visto')), v('rehm.morti', s => N(s) > 8 && !s.h('rehm_sa')), F('rehm.via')),
  marko: m(v('marko.lampada'), v('marko.uomini'), v('marko.pavel', s => s.h('pavel_morto') && s.volte('pavel.supplica')), v('marko.testimone', s => (s.h('gas_sai') || s.h('vera_gas') || s.h('ventilatore_sai')) && N(s) > 6), F('marko.via')),
  letto: mm({ b: 'letto.si', resta: 1, poi: s => festa(s) ? { b: 'letto12' } : { b: viva(s) ? 'alba.letto' : 'alba.letto_l', fa: 'alba:1' } }, F('letto.no')),
  scrivania: mm({ b: 'testamento.scrivi', se: s => sa(s) && !s.ha('testamento') && !s.h('leop_testamento'), poi: null }, { b: 'sorella.rispondi', se: sorellaR, poi: null }, F('scrivania.via')),
  picchetti: mm({ b: 'picchetti.terrore', poi: null }, F('picchetti.sposta'), F('picchetti.via')),
  // l'ultima notte
  palco: mm({ b: 'palco.gas', n: 'palco.gas', se: s => !s.h('taciuto') && prove(s) > 1 && (s.h('marko_ok') || s.h('stampato')) && !s.h('anna_klara') && s.ha('fattura') && s.ha('perizia'), poi: 'giust' }, { b: 'palco.gas_sapeva', se: s => !s.h('taciuto') && s.ha('telegramma') && s.h('anna_klara') && (s.h('marko_ok') || s.h('stampato')), poi: 'giust' }, { b: 'palco.colpa', se: s => cr(s, 'v_galleria') > 1 || s.h('taciuto'), fine: 1 }, { b: 'palco.cugina', se: s => s.h('leop_testamento'), fine: 1 }, { b: 'palco.morire', se: s => s.h('succ_ok'), fine: 1 }, F('palco.scende')),
  giust: mm({ b: 'giust.vero', fine: 1 }, { b: 'giust.tace', poi: null }), vagone: m({ b: 'vagone.si', fine: 1 }, { b: 'vagone.no', fine: 1 }, F('vagone.lascia')), parapetto: mm({ b: 'alba.resta', fine: 1 }, F('alba.torna')),
};
// ================= LE MANI =================
const vagone = s => ({ b: 'vagone.ciao', menu: 'vagone' });
const usa = {
  'studio.letto': { b: 'letto.menu', menu: 'letto' }, 'studio.scrivania': s => (sa(s) && !s.ha('testamento') && !s.h('leop_testamento') && !festa(s) || sorellaR(s) && !festa(s)) && { b: 'scrivania.menu', menu: 'scrivania' },
  'studio.archivio': s => N(s) > 2 && !s.volte('pergamena.trova') && !festa(s) ? 'pergamena.trova' : !s.volte('ricevute.trova') && N(s) > 2 ? 'ricevute.trova' : 'archivio.basta',
  'sala.cassapanca': s => s.h('velo_preso') ? false : { b: 'velo.prendi', fa: '+velo_preso' }, 'sala.portone': s => s.h('florian_mantello') && !s.volte('mantello.prendi') && 'mantello.prendi', 'sala.camino': 'x.cenere',
  'cripta.nicchia': s => s.h('nicchia') ? 'nicchia.aperta' : 'nicchia.tocca', 'cripta.picchetti': s => !ferr(s) && { b: 'picchetti.menu', menu: 'picchetti' },
  'ponte.parapetto': s => festa(s) && { b: 'parapetto.menu', menu: 'parapetto' },
  'piazza.avviso': 'avviso.leggi', 'piazza.campanello': s => N(s) === 1 && !s.h('breza_uscito') ? false : 'campanello.suona', 'piazza.panca': s => festa(s) ? false : s.h('inv_ambulatorio') ? 'panca.basta' : 'panca.siedi',
  'locanda.scale': { b: 'scale.menu', menu: 'scale' }, 'locanda.baule': s => s.h('cug_spaventata') || s.h('rubate') || !s.h('prove_sai') ? false : fuori(s) ? 'leop.baule_ruba' : 'leop.baule_no',
  'cantiere.cassa': 'cassa.apri', 'cantiere.vagone': s => !s.h('inv_cantiere') ? 'ufficio.no' : s.ha('fattura') ? false : s.h('ventilatore_sai') || s.h('cassa_vuota') ? 'fattura.trova' : 'ufficio.perche', 'cantiere.lampade': s => !s.h('lampada_sai') && { b: 'marko.ciao', menu: 'marko' },
  'stazione.palco': { b: 'palco.sale', menu: 'palco' }, 'stazione.vagone': vagone, 'stazione.telegrafo': s => !festa(s) && parla.klara(s),
};
const guarda = {
  'ponte.ponte': s => s.h('ponte_giu') && 'g.ponte.ponte2', 'cripta.nicchia': s => s.h('nicchia') && 'nicchia.aperta', 'locanda.specchio': s => s.h('specchio_velato') && 'g.locanda.specchio2', 'cantiere.croci': s => !s.h('pavel_morto') && 'g.cantiere.croci0', 'galleria.giacche': s => !s.h('pavel_morto') && 'g.galleria.giacche0', florian_c: 'g.florian_c',
};
const carta = s => s.s.scena === 'giornale' && N(s) > 3 && (s.h('stampato') ? 'sax.stampa_dopo' : 'sax.stampa'), gas = s => s.h('gas_sai') ? 'gas.prova2' : 'gas.prova';
const con = {
  'puntata>sax': 'sax.puntata', 'telegramma>sax': carta, 'fattura>sax': carta, 'perizia>sax': carta, 'telegramma>marko': s => !s.h('marko_ok') && !festa(s) && 'marko.prova', 'fattura>marko': s => !s.h('marko_ok') && !festa(s) && 'marko.prova',
  'pergamena>breza': s => s.s.scena === 'farmacia' && !ferr(s) && (s.h('mano') ? s.s.nn.mano < N(s) ? 'breza2.pergamena1' : 'breza2.pergamena_presto' : s.h('autentica') ? 'breza2.pergamena2' : 'breza2.pergamena0'), 'pergamena>leopoldine': s => !s.h('autentica') && !festa(s) && s.s.scena !== 'cripta' && !s.h('rubate') && 'leop.perizia',
  'cambiale>rehm': s => !ferr(s) && 'rehm.cambiale', 'fattura>rehm': s => !s.h('rehm_sa') && !festa(s) && 'rehm.fattura', 'supplica>rehm': s => s.h('pavel_morto') ? 'rehm.supplica' : !s.h('pavel_lunedi') && 'rehm.supplica_presto',
  'v_tesoro>krone': s => s.h('specchio_velato') && !ferr(s) && s.h('traccia_sai') && !festa(s) && 'krone.tesoro', 'mantello>florian': s => s.h('florian_mantello') && (s.s.posa = N(s), 'florian.mantello'), 'velo>locanda.specchio': s => s.h('specchio_guaio') ? 'velo.specchio' : 'velo.specchio0',
  'carte>sala.camino': 'leop.brucia', 'anello>leopoldine': 'anello.leop', 'testamento>leopoldine': s => !s.h('leop_testamento') && !festa(s) && 'testamento.leop', 'lampada>galleria.fondo': gas, 'lampada>galleria.lampada': gas,
  'pergamena>krone': s => !s.h('specchio_velato') && 'krone.specchio_ancora', 'orologio>vera': s => s.h('visita_chiesta') && !s.ha('certificato') && !s.h('succ_ok') && !festa(s) && { menu: 'visita' }, 'bottiglia>sternau': s => !festa(s) && { b: 'sternau.cena', menu: 'cena' },
};
for (const p of Object.keys(nomi.PERSONE)) if (!['rehm', 'pavel', 'ludmila', 'milo', 'jakob'].includes(p)) con['supplica>' + p] = s => !s.h('pavel_morto') && 'supplica.presto';
const unisci = { 'pergamena>ricevute': 'x.pergamena_mano' };
// ================= I MARGINI DELL'AGENDA =================
const A = (id, se, fatto) => ({ id, se, fatto });
const aiuti = [
  A('sete', s => !festa(s), s => !digiuno(s) && s.s.sete === 0 && N(s) > 3), A('successione', s => s.h('successione') && !festa(s), s => s.h('succ_ok') || s.ha('certificato') && s.ha('fotografia')), A('pranzo', s => s.h('successione') && N(s) < 8, s => s.h('pranzo')), A('ponte', s => s.h('ponte_sai') && N(s) < 7, s => s.h('ponte_salvo') || s.h('ponte_perso') || s.h('ponte_soldi')),
  A('invito', s => s.s.visti.piazza && !festa(s), s => s.h('inv_farmacia') && s.h('inv_ambulatorio') && s.h('inv_giornale')), A('ferrovia', s => s.h('picchetti') && N(s) < 12, s => ferr(s)), A('cugina', s => s.h('cugina_sai') && N(s) < 12, s => presa(s) || s.h('rubate') || s.h('leop_capito')),
  A('galleria', s => s.h('pavel_morto') && !festa(s), s => s.h('gas_sai') && s.ha('fattura') && s.ha('perizia')), A('prove', s => N(s) > 6 && (s.h('gas_sai') || s.ha('fattura')) && !festa(s), s => s.h('marko_ok') && s.h('stampato') && s.ha('telegramma')), A('aglio', s => s.h('aglio') && !festa(s), s => !s.h('aglio')),
  A('matej', s => s.s.visti.chiesa && N(s) < 9, s => s.h('matej_giocata') || s.volte('matej.partita') > 3), A('sergente', s => s.h('hollar_vuole') && !festa(s), s => s.h('capro')), A('dottoressa', s => s.h('carta_vera') && s.s.visti.ambulatorio && !festa(s), s => s.h('centro_fatto')), A('stazione', festa, () => false),
];
// regia che dipende da come sono andate le cose
export const gioco = {
  testi, reazioni, alias: { c: 'milo' }, nomi, inizio: { scena: 'studio', b: 'notte.1', inv: ['orologio'] }, scene, menu, usa, parla, guarda, con, unisci, aiuti,
  mappa: s => Object.keys(s.s.visti).length > 1, finali: {}, giorno: () => false,
};
gioco.B = leggi(testi, gioco.alias);
// tre brani con lo stesso inizio ma senza Ludmila, e gli stacchi che non hanno una battuta loro
{ const B = gioco.B, copia = (da, a, f) => B.set(a, { id: a, parti: B.get(da).parti.map(p => ({ ...p, l: f(p.l.map(x => [...x])) })) }); for (const k of ['florian', 'nessuno']) copia('notte.10.' + k, `notte.10.${k}.l`, L => L.filter(x => x[1] !== 'ludmila')); }
export { cr, N, digiuno, viva, ferr, presa, prove, festa, morti, ORE };
