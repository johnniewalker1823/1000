// Il tempio dell'airone: luoghi, condizioni, enigmi, dialoghi. Niente disegno, niente battute (quelle stanno in testi/).
import { testi, reazioni, nomi } from './testi.js';

const v = (b, se, o = {}) => ({ b, ...(se ? { se } : {}), ...o }), R = { resta: 1 }, F = b => ({ b, resta: 1, fine: 1 }), m = (...voci) => ({ voci });
const at = (...n) => s => n.includes(s.s.atto), f = k => s => s.h(k), non = k => s => !s.h(k);
export const VIE = ['ing', 'com', 'azi'], TEMPI = { osservatorio: 'ing', condotta: 'ing', cisterna: 'ing', carovana: 'com', oasi: 'com', battello: 'com', aerodromo: 'azi', gola: 'azi', relitto: 'azi' };
// quante volte si è risolto con ciascun modo; a pari merito vale l'ultimo usato
export const modo = s => { const n = k => [1, 2, 3].filter(i => s.h(`m${i}_${k}`)).length, max = Math.max(...VIE.map(n)), L = VIE.filter(k => n(k) === max); return L.length === 1 ? L[0] : L.find(k => s.h('m3_' + k)) || L[0]; };
export const SOLUZIONI = { bivio: ['destra', 'sinistra', 'destra'], canali: ['centro', 'sinistra', 'destra'], guado: ['valle', 'monte', 'mezzo'], salti: ['foglia', 'foglia', 'onda', 'sole'], anno: ['foglia', 'onda', 'sole'], vasi: { sole: 3, foglia: 4, onda: 6 } };
export const PESI = { a: 7, b: 4, c: 2, d: 1 };
const S_ = SOLUZIONI;
// ---- luoghi
const T = nomi.COSE, tutte = (sc, ...meno) => Object.keys(T[sc]).filter(k => !meno.includes(k));
const scene = {
  studio: { chi: s => s.h('rusk_qui') ? ['rusk', 'dorn', 'pock', 'lund'] : [], uscite: { a_sala: 'sala' } },
  sala: { chi: s => ['valeri', 'anselmo', ...(s.h('libera') && s.h('m1_ing') ? ['pock_2', 'lund_2'] : s.h('pock_ok') && !s.h('calcato') ? ['pock_2'] : [])], uscite: { a_studio: 'studio', a_deposito: 'deposito' }, vista: s => ({ suona: s.h('libera') && s.h('m1_ing'), asta: !s.h('m1_azi') && !s.ha('gancio') }), entra: [['sala.entra']] },
  deposito: { chi: s => !s.h('libera') ? s.h('pock_ok') && !s.h('calcato') ? ['lund'] : ['lund', 'pock'] : s.h('m1_com') ? ['lund'] : [], uscite: { a_sala: 'sala' }, vista: s => ({ piroga: s.h('m1_azi') ? 'giu' : 'su', aperta: s.h('libera'), velina: s.h('velina_su') }), entra: [['deposito.entra']] },
  ristorante: { chi: ['rusk', 'dorn', 'brandt', 'jonas', 'oberlin'], uscite: { a_bagagliaio: 'bagagliaio' }, entra: [['treno.entra']] },
  bagagliaio: {
    chi: s => s.h('sganciata') ? [] : ['pock', 'lund', ...(s.h('controllo') ? ['brandt'] : []), ...(s.h('partita') ? ['oberlin'] : [])], uscite: s => s.h('sganciata') ? {} : { a_ristorante: 'ristorante', a_tetto: 'tetto' },
    vista: s => ({ cassa: !s.h('sganciata'), etichetta: !s.ha('etichetta') && !s.h('etichettata'), attaccata: s.h('etichettata'), corre: s.h('sganciata'), spranga: !s.ha('spranga') }), entra: [['bagagliaio.entra']],
  },
  tetto: { chi: [], uscite: { a_bagagliaio: 'bagagliaio' }, entra: [['tetto.entra']] },
  bazar: { chi: s => ['nadir', 'tamar', ...(s.h('coppa_presa') || s.h('corsa') ? [] : ['lund'])], uscite: { a_bottega: 'bottega', a_cortile: 'cortile', a_albergo: 'albergo', a_porta: 'porta' }, entra: [['bazar.entra']] },
  bottega: { chi: s => ['samir', ...(s.h('mott_via') || s.h('coppa_presa') ? [] : ['mott'])], uscite: { a_bazar: 'bazar' }, vista: s => ({ coppa: !s.h('coppa_presa') }), entra: [['bottega.entra']] },
  cortile: { chi: ['zohra', 'idris'], uscite: { a_bazar: 'bazar' }, entra: [['cortile.entra']] },
  albergo: { chi: ['faruk', 'strand', 'zeno'], uscite: { a_bazar: 'bazar' }, entra: [['albergo.entra']] },
  osservatorio: { chi: ['idris'], cose: s => s.h('lastra') || s.ha('asta') ? tutte('osservatorio', 'asta') : tutte('osservatorio'), uscite: s => s.h('lastra') ? { a_condotta: 'condotta' } : {}, vista: s => ({ asta: s.h('lastra') ? 'foro' : s.ha('asta') ? 'mano' : 'terra', aperta: s.h('lastra') }), entra: [['osservatorio.entra']] },
  condotta: { chi: ['bashir'], uscite: { a_osservatorio: 'osservatorio' }, entra: [['condotta.entra']] },
  cisterna: { chi: [], uscite: {}, entra: [['cisterna.entra']] },
  carovana: { chi: ['tamar', 'oberlin'], uscite: {}, entra: [['carovana.entra']] },
  oasi: { chi: ['tamar', 'lund'], uscite: {}, vista: s => ({ pulita: s.volte('pietra.raschia') > 0 }), entra: [['oasi.entra']] },
  battello: { chi: ['berenice', 'oberlin'], uscite: {}, entra: [['battello.entra']] },
  aerodromo: { chi: s => ['zeno', s.h('cuneo_via') ? 'pock_2' : 'pock'], cose: s => tutte('aerodromo'), uscite: {}, vista: s => ({ cuneo: !s.h('cuneo_via'), aperta: s.volte('cassetta.apri') > 0 }), entra: [['aerodromo.entra']] },
  gola: { chi: ['zeno'], uscite: {}, vista: s => ({ rampino: s.h('agganciato') }), entra: [['gola.entra']] },
  relitto: { chi: ['zeno'], uscite: {}, vista: s => ({ indietro: ['tanica', 'attrezzi'].filter(k => s.s.bil?.[k]).join() }), entra: [['relitto.entra']] },
  villaggio: { chi: ['tala', 'imbo', 'nuri'], uscite: { a_guado: 'guado' }, entra: [['villaggio.entra']] },
  guado: { chi: ['kiro'], uscite: s => ({ a_villaggio: 'villaggio', ...(s.h('guado_ok') ? { a_campo: 'campo' } : {}) }), entra: [['guado.entra']] },
  campo: { chi: ['dorn', 'mott', 'strand', 'pock', 'lund'], uscite: { a_guado: 'guado', a_soglia: 'soglia' }, entra: [['campo.entra']] },
  soglia: { chi: [], uscite: s => ({ a_campo: 'campo', ...(s.h('porta_aperta') ? { a_atrio: 'atrio' } : {}) }), vista: s => ({ porta: s.h('porta_aperta') ? 'su' : 'giu', acqua: s.h('canaletta_ok'), piena: s.h('porta_aperta'), tappata: s.h('vasca_ok') }), entra: [['soglia.entra']] },
  atrio: { chi: [], uscite: s => ({ a_soglia: 'soglia', ...(s.h('atrio_ok') ? { a_vasi: 'vasi' } : {}) }), vista: s => ({ aperta: s.h('atrio_ok') }), entra: [['atrio.entra']] },
  vasi: { chi: [], cose: s => s.volte('piastra.prendi') ? tutte('vasi', 'piastra') : tutte('vasi'), uscite: s => ({ a_atrio: 'atrio', ...(s.h('vasi_ok') ? { a_stelle: 'stelle' } : {}) }), vista: s => ({ aperta: s.h('vasi_ok'), piastra: !s.volte('piastra.prendi') }), entra: [['vasi.entra']] },
  stelle: { chi: [], cose: s => tutte('stelle'), uscite: s => ({ a_vasi: 'vasi', ...(s.h('anello_ok') ? { a_cuore: 'cuore' } : {}) }), vista: s => ({ piastra: s.h('piastra_ok'), aperta: s.h('anello_ok') }), entra: [['stelle.entra']] },
  cuore: { chi: s => s.h('arrivati') ? ['rusk', 'strand', 'mott', 'pock', 'lund', 'dorn', 'tala'] : [], uscite: s => s.h('arrivati') ? {} : { a_stelle: 'stelle' }, vista: s => ({ libero: s.h('masso_ok') }), entra: [['cuore.entra']] },
  terrazza: { chi: ['tala', 'dorn', 'kiro'], uscite: {}, entra: [['terrazza.entra']] },
};
// ---- dove si può andare con la carta: solo i luoghi già visti dello stesso atto
const TAPPE = { 1: ['studio', 'sala', 'deposito'], 3: ['bazar', 'bottega', 'cortile', 'albergo'], 5: ['villaggio', 'guado', 'campo', 'soglia'], 6: ['soglia', 'atrio', 'vasi', 'stelle', 'cuore'] };
export const mete = s => s.h('arrivati') ? [] : (TAPPE[s.s.atto] || []).filter(k => s.s.visti[k]);
// ---- parlare
const atto = L => s => { const x = L[s.s.atto]; return typeof x === 'function' ? x(s) : typeof x === 'string' ? menu[x] ? { b: x + '.ciao', menu: x } : x : x; };
const parla = {
  amina: atto({ 1: 'amina1', 2: s => s.h('sganciata') ? 'amina2.freno' : { b: 'amina2.ciao', menu: 'amina2' }, 3: 'amina3', 4: s => s.s.scena === 'cisterna' ? 'amina.cisterna' : { b: 'amina4.ciao', menu: 'amina4' }, 5: 'amina5', 6: 'amina6', 7: 'amina7' }),
  rusk: s => s.s.atto === 6 ? { b: 'resa.menu', menu: 'resa' } : s.s.atto === 1 ? 'x.stesso' : { b: 'rusk2.ciao', menu: 'rusk2' },
  dorn: atto({ 1: 'x.stesso', 2: 'dorn2', 5: s => s.h('dorn_via') ? 'dorn5.libera' : { b: 'dorn5.ciao', menu: 'dorn5' }, 6: 'dorn6.ciao', 7: 'dorn7.ciao' }),
  mott: atto({ 3: 'mott3', 5: 'mott5', 6: 'mott6.ciao' }), strand: atto({ 3: 'strand3', 5: 'strand5', 6: 'strand6.ciao' }),
  pock: atto({ 1: s => s.s.scena === 'sala' ? 'pock.sala' : { b: 'pock.ciao', menu: 'pock' }, 2: 'pock2', 4: s => s.h('cuneo_via') ? 'pock4.tiene' : { b: 'pock4.ciao', menu: 'pock4' }, 5: 'pock5', 6: 'pock6.ciao' }),
  lund: atto({ 1: s => s.s.scena === 'sala' ? 'lund.sala' : { b: 'lund.ciao', menu: 'lund' }, 2: 'lund2', 3: 'lund3', 4: 'lund4', 5: 'lund5', 6: 'lund6.ciao' }),
  valeri: { b: 'valeri.ciao', menu: 'valeri' }, anselmo: { b: 'anselmo.ciao', menu: 'anselmo' }, brandt: { b: 'brandt.ciao', menu: 'brandt' }, jonas: { b: 'jonas.ciao', menu: 'jonas' },
  oberlin: s => s.s.atto === 2 ? { b: 'oberlin.ciao', menu: 'oberlin' } : s.s.scena === 'battello' ? 'oberlin5.ciao' : { b: 'oberlin4.ciao', menu: 'oberlin4' },
  nadir: { b: 'nadir.ciao', menu: 'nadir' }, samir: { b: 'samir.ciao', menu: 'samir' }, zohra: { b: 'zohra.ciao', menu: 'zohra' }, faruk: { b: 'faruk.ciao', menu: 'faruk' },
  idris: s => s.s.atto === 3 ? { b: 'idris0.ciao', menu: 'idris0' } : { b: 'idris.ciao', menu: 'idris' }, bashir: { b: 'bashir.ciao', menu: 'bashir' },
  tamar: s => s.s.atto === 3 ? { b: 'tamar0.ciao', menu: 'tamar0' } : s.s.scena === 'oasi' ? { b: 'tamar2.ciao', menu: 'tamar2' } : { b: 'tamar.ciao', menu: 'tamar' }, berenice: { b: 'berenice.ciao', menu: 'berenice' },
  zeno: s => s.s.atto === 3 ? { b: 'zeno0.ciao', menu: 'zeno0' } : s.s.scena === 'aerodromo' ? { b: 'zeno.ciao', menu: 'zeno' } : s.s.scena === 'gola' ? { b: 'zeno2.ciao', menu: 'zeno2' } : { b: 'zeno3.ciao', menu: 'zeno3' },
  tala: atto({ 5: 'tala', 6: 'tala6.ciao', 7: 'tala7' }), kiro: s => s.s.atto === 7 ? 'kiro7.ciao' : { b: 'kiro.ciao', menu: 'kiro' }, imbo: { b: 'imbo.ciao', menu: 'imbo' }, nuri: { b: 'nuri.ciao', menu: 'nuri' },
};
// ---- prove a passi. Ogni passo sbagliato riporta all'inizio, senza danno
const passi = (nome, voci, dopo, fine, sbaglio, primo) => Object.fromEntries([1, 2, 3].map(i => [nome + i, m(...voci.map(k => ({ b: `${nome}.${k}`, resta: 1, poi: k === S_[nome][i - 1] ? i < 3 ? { b: `${nome}.${dopo[i - 1]}`, menu: nome + (i + 1) } : { b: fine } : { b: [sbaglio, primo], menu: nome + 1 } })), F(`${nome}.lascia`))]));
const fischi = (i, giusto, poi) => m(...['sdraia', 'aggrappa', 'corri'].map(k => k === giusto ? { b: ['tetto.' + k, `tetto.${k}_ok`], n: 'tetto.' + k, resta: 1, poi } : { b: 'tetto.' + k, resta: 1, poi: { b: ['tetto.sbaglio', 'tetto.uno'], menu: 'tetto1' } }), F('tetto.lascia'));
const daCapo = { b: 'corsa.menu', menu: 'corsa1' };
const metti = (s, k, d) => { const o = s.s[k] = { ...(s.s[k] || {}) }; o[d] = !o[d]; };
const acqua = s => { const p = s.s.par || {}, n = (p.g1 ? 1 : 0) + (p.g2 ? 2 : 0) + (p.g3 ? 3 : 0); if (n === 4) return { b: 'paratoie.giusta' }; s.s.par = {}; return { b: n === 0 ? 'paratoie.zero' : n < 4 ? 'paratoie.poca' : 'paratoie.troppa', menu: 'paratoie' }; };
const pesa = s => { const c = s.s.car || {}, d = Object.keys(PESI).reduce((a, k) => a + (c[k] ? PESI[k] : 0), 0); return d === 7 ? { b: 'carico.pari' } : { b: 'carico.pende', menu: 'carico' }; };
const saltaPoi = s => { const k = s.s.k || [], i = k.length - 1; if (k[i] !== S_.salti[i]) { s.s.k = []; return { b: ['salti.bagno', 'salti.menu'], menu: 'salti' }; } if (k.length === 4) { s.s.k = []; return { b: 'salti.fatto' }; } return { b: ['salti.due', 'salti.tre', 'salti.quattro'][i], menu: 'salti' }; };
const vasoPoi = s => { const V = s.s.vasi || {}, K = Object.keys(S_.vasi); if (K.some(k => !V[k])) return { b: 'vasi.manca' }; const n = K.filter(k => V[k] === S_.vasi[k]).length; return { b: n === 3 ? 'vasi.apre' : 'vasi.torna' + n }; };
const annoPoi = s => { const k = s.s.k || []; if (k.length < 3) return { b: 'anello.poi', menu: 'anello' }; s.s.k = []; return k.join() === S_.anno.join() ? { b: 'anello.apre' } : { b: ['anello.torna', 'anello.menu'], menu: 'anello' }; };
const agg = x => s => { s.s.k = [...(s.s.k || []), x]; }, azzera = s => { s.s.k = []; };
const piombi = n => v(`amina${n}.piombi`, s => s.ha('copia') && !s.ha('piombi'), R);
const menu = {
  // museo
  amina1: m(v('amina1.calco', non('calcato'), R), v('amina1.guardie', s => s.s.visti.deposito && !s.h('libera') && !s.h('calcato'), R), v('amina1.rusk'), v('amina1.luma'), F('amina1.via')),
  valeri: m({ b: 'valeri.riga', se: s => s.h('calcato') && !s.h('riga'), resta: 1, poi: 'riga' }, v('valeri.missione', non('serve_riga')), v('valeri.rusk'), v('valeri.mott'), F('valeri.via')),
  riga: m(v('riga.tre', 0, { resta: 1, poi: 'valeri' }), { b: 'riga.cinque', fine: 1 }, v('riga.dodici', 0, { resta: 1, poi: 'valeri' }), F('riga.lascia')),
  anselmo: m(v('anselmo.automa'), v('anselmo.cena'), v('anselmo.finestre'), v('anselmo.due'), F('anselmo.via')),
  pock: m(v('pock.fame', non('calcato')), v('pock.minuti', non('calcato')), v('pock.mestiere'), F('pock.via')), lund: m(v('lund.minuti', non('calcato')), v('lund.conta'), F('lund.via')),
  bilancia: m(v('bilancia.uno', 0, R), v('bilancia.due', 0, R), { b: 'bilancia.tre', resta: 1, fine: 1 }, v('bilancia.quattro', 0, R), F('bilancia.via')),
  // treno
  brandt: m({ b: ['brandt.animali', 'taglio.letto'], n: 'brandt.animali', se: s => s.h('etichettata') && !s.h('taglio'), fine: 1 }, v('brandt.biglietti', f('fermi')), v('brandt.regole', 0, R), v('brandt.fischi', 0, R), F('brandt.via')),
  amina2: m(v('amina2.calco', non('bordo')), v('amina2.cassa', f('bordo'), R), v('amina2.dorn'), v('amina2.perche'), F('amina2.via')),
  rusk2: m(v('rusk2.acqua'), v('rusk2.airone'), v('rusk2.pesa'), v('rusk2.paga'), F('rusk2.via')), dorn2: m(v('dorn2.lavoro'), v('dorn2.noi'), v('dorn2.mott'), F('dorn2.via')),
  jonas: m(v('jonas.carte'), v('jonas.pock'), v('jonas.treno'), F('jonas.via')), oberlin: m(v('oberlin.carte', s => s.h('sai_quattro') && !s.h('oberlin_gioca')), v('oberlin.aironi'), v('oberlin.gabbia', s => s.s.visti.bagagliaio), F('oberlin.via')),
  pock2: m(v('pock2.carte'), v('pock2.dorme'), F('pock2.via')), lund2: m(v('lund2.cassa'), v('lund2.biglietti'), F('lund2.via')),
  tetto1: fischi(1, 'sdraia', { b: 'tetto.due', menu: 'tetto2' }), tetto2: fischi(2, 'aggrappa', { b: 'tetto.tre', menu: 'tetto3' }), tetto3: fischi(3, 'corri', { b: 'taglio.letto' }),
  // città
  amina3: m(v('amina3.coppa', s => s.h('coppa_vista') && !s.h('coppa_presa'), R), v('amina3.buco', s => s.h('coppa_vista') && !s.h('strada_'), R), v('amina3.rusk', non('contratto'), R), piombi(3), F('amina3.via')),
  nadir: m(v('nadir.acqua'), v('nadir.samir'), v('nadir.airone'), v('nadir.grazie', f('turno_ok')), F('nadir.via')),
  lund3: m({ b: 'lund3.coppa', se: s => s.h('coppa_vista'), resta: 1, poi: daCapo }, v('lund3.treno'), F('lund3.via')),
  corsa1: m({ b: 'corsa.impronte', resta: 1, poi: { b: 'corsa.due', menu: 'corsa2' } }, { b: 'corsa.gatto', resta: 1, poi: daCapo }, { b: 'corsa.scale', resta: 1, poi: daCapo }),
  corsa2: m({ b: 'corsa.grande', resta: 1, poi: daCapo }, { b: 'corsa.dondola', resta: 1, poi: { b: 'corsa.tre', menu: 'corsa3' } }, { b: 'corsa.porta', resta: 1, poi: daCapo }),
  corsa3: m({ b: 'corsa.fango', resta: 1, poi: daCapo }, { b: 'corsa.ponticello', fine: 1 }),
  samir: m({ b: 'samir.nadir', se: s => s.h('turno_ok') && !s.h('coppa_presa'), fine: 1 }, v('samir.coppa', non('coppa_presa')), v('samir.registro', non('coppa_presa')), v('samir.airone', non('copia_fatta')), F('samir.via')),
  mott3: m(v('mott3.coppa'), v('mott3.rane'), v('mott3.rusk'), F('mott3.via')),
  zohra: m({ b: 'zohra.nadir', se: s => s.h('nadir_sai') && !s.h('turno_ok'), resta: 1, poi: 'turno' }, v('zohra.usanza'), v('zohra.misura'), v('zohra.mappa', non('strada_')), v('zohra.canale'), F('zohra.via')),
  turno: m({ b: 'nadir.cinque', resta: 1, poi: 'zohra' }, { b: 'nadir.sette', se: s => s.h('turno'), fine: 1 }, { b: 'nadir.tre', resta: 1, poi: 'zohra' }, F('nadir.aspetta')),
  idris0: m(v('idris0.sole'), F('idris0.via')), tamar0: m(v('tamar0.carovana'), F('tamar0.via')), zeno0: m(v('zeno0.aereo'), F('zeno0.via')),
  faruk: m(v('faruk.camera', non('ospite')), v('faruk.scrivania', non('ospite')), v('faruk.rusk'), v('faruk.zeno'), F('faruk.via')), strand3: m(v('strand3.cotone'), v('strand3.acqua'), F('strand3.via')),
  affonda: m({ b: 'affonda.sole', resta: 1 }, { b: 'affonda.foglia', fine: 1 }, { b: 'affonda.onda', resta: 1 }, F('affonda.via')),
  strade: m({ b: 'strada.ing', fine: 1 }, { b: 'strada.com', fine: 1 }, { b: 'strada.azi', fine: 1 }, F('strada.aspetta')),
  // le tre strade
  amina4: m(v('amina4.rusk'), v('amina4.valle'), v('amina4.adesso', 0, R), F('amina4.via')),
  idris: m(v('idris.fori', 0, R), v('idris.stagione', 0, R), v('idris.capra'), v('idris.strada'), F('idris.via')), fori: m({ b: 'fori.sole', resta: 1 }, { b: 'fori.foglia', fine: 1 }, { b: 'fori.onda', resta: 1 }, F('fori.via')),
  bashir: m(v('bashir.picconi', 0, R), v('bashir.affresco'), v('bashir.mestiere'), F('bashir.via')), ...passi('bivio', ['sinistra', 'destra'], ['due', 'tre'], 'bivio.arriva', 'bivio.giro', 'bivio.menu'),
  paratoie: m(...['g1', 'g2', 'g3'].map(k => ({ b: 'paratoie.' + k, resta: 1, fa: s => metti(s, 'par', k) })), { b: 'paratoie.apri', resta: 1, poi: acqua }, F('paratoie.via')),
  tamar: m(v('tamar.carico', 0, R), v('tamar.strada'), v('tamar.lumari'), v('tamar.rusk'), F('tamar.via')), oberlin4: m(v('oberlin4.carte'), v('oberlin4.aironi'), F('oberlin4.via')),
  carico: m(...Object.keys(PESI).map(k => ({ b: 'carico.' + k, resta: 1, fa: s => metti(s, 'car', k) })), { b: 'carico.parti', resta: 1, poi: pesa }, F('carico.via')),
  tamar2: m(v('tamar2.pietra', 0, R), v('tamar2.raschietto', s => s.h('sai_pietra') || s.volte('g.oasi.pietra')), F('tamar2.via')),
  lund4: m({ b: 'lund4.turno', resta: 1, poi: s => s.h('pietra_oasi') ? { menu: 'turno_oasi' } : { b: 'turno.muschio' } }, F('lund4.via')),
  turno_oasi: m({ b: 'turno.arriva', resta: 1 }, { b: 'turno.persone', resta: 1 }, { b: 'turno.bestie', fine: 1 }, F('turno.lascia')),
  berenice: m(v('berenice.canali', 0, R), v('berenice.canto'), v('berenice.battello'), v('berenice.rusk'), F('berenice.via')), ...passi('canali', ['sinistra', 'centro', 'destra'], ['due', 'tre'], 'canali.arriva', 'canali.secca', 'canali.menu'),
  zeno: m(v('zeno.magnete', 0, R), v('zeno.campo', 0, R), v('zeno.vento'), F('zeno.via')), pock4: m(v('pock4.alza'), F('pock4.via')), zeno2: m(v('zeno2.fusto', 0, R), v('zeno2.disegno'), F('zeno2.via')), zeno3: m(v('zeno3.peso', 0, R), F('zeno3.via')),
  bilico: m(...['tanica', 'attrezzi', 'amina'].map(k => ({ b: 'bilico.' + k, resta: 1, se: s => !s.s.bil?.[k], fa: s => metti(s, 'bil', k) })), { b: 'bilico.zeno', resta: 1, poi: s => Object.keys(s.s.bil || {}).length === 3 ? { b: 'bilico.salvo' } : (s.s.bil = {}, { b: ['bilico.cade', 'bilico.menu'], menu: 'bilico' }) }, F('bilico.via')),
  // valle
  amina5: m(v('amina5.porta', s => s.s.visti.soglia && !s.h('porta_aperta'), R), v('amina5.dorn', s => s.s.visti.campo && !s.h('dorn_via'), R), v('amina5.lumari'), piombi(5), F('amina5.via')),
  tala: m(v('tala.tempio', non('permesso'), R), v('tala.testa', 0, R), v('tala.airone'), v('tala.canale'), v('tala.rusk'), v('tala.dopo', f('permesso')), F('tala.via')),
  pietra: m({ b: 'pietra.comanda', resta: 1 }, { b: 'pietra.due', resta: 1 }, { b: 'pietra.sei', fine: 1 }, { b: 'pietra.magra', resta: 1 }, F('pietra.via')),
  imbo: m({ b: ['imbo.resina'], n: 'imbo.resina', se: s => s.h('permesso') && !s.ha('resina') && !s.h('vasca_ok') }, { b: 'imbo.leva', se: s => s.h('permesso') && !s.ha('leva') }, v('imbo.presto', non('permesso')), v('imbo.mestiere'), F('imbo.via')),
  nuri: m(v('nuri.gioco', 0, R), v('nuri.airone'), v('nuri.acqua'), F('nuri.via')), kiro: m(v('kiro.guado', 0, R), v('kiro.rusk'), v('kiro.tempio'), F('kiro.via')),
  ...passi('guado', ['monte', 'mezzo', 'valle'], ['due', 'tre'], 'guado.fatto', 'guado.bagno', 'guado.menu'),
  dorn5: m(v('dorn5.passare'), v('dorn5.treno'), v('dorn5.valle'), F('dorn5.via')), mott5: m(v('mott5.porta'), v('mott5.rane', s => s.volte('mott3.rane') > 0), F('mott5.via')), strand5: m(v('strand5.cotone'), F('strand5.via')), pock5: m(v('pock5.diga'), F('pock5.via')), lund5: m(v('lund5.tempio'), F('lund5.via')),
  // tempio
  amina6: m(v('amina6.airone', s => s.s.visti.cuore, R), v('amina6.masso', s => s.s.visti.cuore && !s.h('masso_ok'), R), v('amina6.pavimento', non('atrio_ok'), R), v('amina6.dove', non('masso_ok')), piombi(6), F('amina6.via')),
  salti: m(...['foglia', 'onda', 'sole'].map(k => ({ b: 'salti.' + k, resta: 1, fa: agg(k), poi: saltaPoi })), { ...F('salti.via'), fa: azzera }),
  vaso: m(...[['due', 2], ['tre', 3], ['quattro', 4], ['sei', 6]].map(([k, n]) => ({ b: 'vaso.' + k, resta: 1, fa: s => { s.s.vasi = { ...(s.s.vasi || {}), [s.s.q]: n }; }, poi: vasoPoi })), F('vaso.via')),
  anello: m(...['onda', 'foglia', 'sole'].map(k => ({ b: 'anello.' + k, resta: 1, se: s => !(s.s.k || []).includes(k), fa: agg(k), poi: annoPoi })), { ...F('anello.via'), fa: azzera }),
  resa: m({ b: 'resa.legge', resta: 1, poi: { b: 'prova.testa0', menu: 'prova1' } }, { b: ['resa.copia', 'resa.leggero'], n: 'resa.leggera', se: s => s.ha('copia') }, { b: ['resa.copia', 'copia.finale'], n: 'resa.pesante', resta: 1, se: s => s.ha('copiona'), fine: 1 }, { b: 'resa.prendilo', resta: 1, poi: 'prendilo' }, F('resa.via')),
  prendilo: m({ b: ['prendilo.si', 'acqua.finale'], n: 'prendilo.si', fine: 1 }, { b: 'prendilo.no', resta: 1, poi: 'resa' }),
  prova1: m({ b: 'prova.vecchia', resta: 1 }, { b: 'prova.testa', resta: 1, poi: { b: 'prova.strand0', menu: 'prova2' } }, { b: 'prova.rubato', resta: 1 }, F('prova.via')),
  prova2: m({ b: 'prova.diga', resta: 1 }, { b: 'prova.valle', resta: 1 }, { b: 'prova.telegramma', resta: 1, poi: { b: 'prova.mano0', menu: 'prova3' } }, F('prova.via')),
  prova3: m({ b: 'prova.ferma', resta: 1 }, { b: 'prova.prega', resta: 1 }, { b: 'prova.solleva', fine: 1 }, F('prova.via')),
  amina7: m(v('amina7.dopo'), v('amina7.museo'), F('amina7.via')), tala7: m({ b: 'tala7.resta', fine: 1 }, { b: 'tala7.prestito', se: s => s.ha('copia'), fine: 1 }, v('tala7.chi'), F('tala7.aspetta')),
};
// ---- mani
const automa = s => s.h('libera') ? s.h('m1_ing') && 'automa.dopo' : !s.h('calcato') && (s.ha('chiave') ? 'automa.parte' : 'automa.no');
const fune = s => s.h('m1_azi') ? false : s.h('libera') || s.h('calcato') ? false : s.ha('gancio') ? 'piroga.scende' : 'fune.alta';
const triplice = s => s.ha('modulo') && 'macchina.triplice', cassa1 = s => s.h('calcato') ? 'cassa.fatto' : s.h('libera') ? 'cassa.aperta' : 'cassa.no';
const lanterna = s => s.h('sganciata') ? 'lanterna.svita' : 'lanterna.presto', vaso = k => s => s.h('vasi_ok') ? 'vasi.fermi' : (s.s.q = k, { b: 'vaso.menu', menu: 'vaso' });
const fori = s => s.h('lastra') ? false : s.ha('asta') ? { b: 'fori.menu', menu: 'fori' } : 'fori.no', guado = s => s.h('guado_ok') ? 'guado.ormai' : s.h('permesso') ? { b: 'guado.menu', menu: 'guado1' } : 'guado.presto';
const porta = s => s.h('porta_aperta') ? false : s.h('canaletta_ok') ? 'porta.crepa' : s.h('vasca_ok') ? 'porta.secca' : 'porta.spingi', masso = s => s.h('masso_ok') ? 'masso.via' : !s.h('galleggia') ? 'masso.presto' : { b: ['masso.leva', 'resa.menu'], menu: 'resa' };
const sede = s => s.h('piastra_ok') ? 'sede.piena' : s.ha('piastra') ? 'sede.metti' : 'sede.vuota';
const usa = {
  amina: parla.amina,
  'studio.tavolo': 'tavolo.prendi', 'studio.stufa': 'stufa.prendi', 'studio.macchina': s => s.ha('modulo') && s.ha('copiativa') ? 'macchina.triplice' : 'macchina.prendi', 'studio.finestra': 'finestra.apri',
  'sala.automa': automa, 'sala.bilancia': { b: 'bilancia.menu', menu: 'bilancia' }, 'sala.lucernario': 'gancio.prendi', 'sala.libro': 'libro.firma',
  'deposito.cassa': cassa1, 'deposito.fune': fune, 'deposito.piroga': s => !s.h('m1_azi') && 'piroga.tira', 'deposito.scaffali': 'gesso.prendi', 'deposito.cartelli': 'cartelli.fruga', 'deposito.finestrella': 'finestrella.apri',
  'ristorante.tendina': 'tendina.scosta', 'ristorante.orario': 'vista.fischi', 'bagagliaio.cassa': s => s.h('sganciata') ? 'g.bagagliaio.cassa_via' : 'cassa2.no', 'bagagliaio.gabbia': s => s.h('sganciata') ? false : 'etichetta.prendi', 'bagagliaio.regole': 'vista.regole', 'bagagliaio.bauli': 'bauli.fruga',
  'bagagliaio.freno': s => s.h('sganciata') && (s.ha('spranga') ? s.h('unto') ? 'freno.fermo' : 'freno.secco' : 'freno.mani'), 'bagagliaio.lanterna': lanterna, 'bagagliaio.attrezzi': s => s.h('sganciata') ? 'attrezzi.prendi' : 'attrezzi.presto',
  'tetto.lucernario': { b: 'tetto.uno', menu: 'tetto1' },
  'bazar.fontana': 'fontana.bevi', 'bazar.canale': 'canale.scendi', 'bottega.coppa': s => s.h('coppa_presa') ? 'g.bottega.coppa_via' : 'coppa.no', 'bottega.registro': s => s.h('coppa_presa') ? false : s.h('sai_registro') ? 'registro.prendi' : 'registro.presto', 'cortile.giara': s => !s.h('turno_ok') && 'giara.conta', 'cortile.pietra': 'vista.turni',
  'cortile.vasca': s => s.ha('coppa') && !s.h('strada_') && { b: 'coppa.cisterna', menu: 'affonda' }, 'albergo.scrivania': s => s.h('ospite') ? 'assorbente.prendi' : 'scrivania.no', 'albergo.specchio': s => s.ha('assorbente') ? 'assorbente.specchio' : 'specchio.pettina',
  'osservatorio.muro': fori, 'osservatorio.asta': 'asta.prendi', 'osservatorio.lastre': s => s.h('lastra') ? 'lastre.aperta' : 'lastre.solleva', 'osservatorio.cannocchiale': 'cannocchiale.guarda', 'osservatorio.capra': 'capra.tocca',
  'condotta.bivio': { b: 'bivio.menu', menu: 'bivio1' }, 'condotta.cesta': 'cesta.fruga', 'condotta.rivolo': 'rivolo.bevi', 'cisterna.barca': 'barca.spingi', 'cisterna.paratoie': { b: 'paratoie.menu', menu: 'paratoie' }, 'cisterna.cancello': 'cancello.no', 'cisterna.eco': 'eco.chiama',
  'carovana.carichi': { b: 'carico.menu', menu: 'carico' }, 'carovana.cammello': s => s.volte('tamar.cammello') ? 'cammello.tocca' : 'tamar.cammello', 'carovana.fuoco': 'fuoco.tocca', 'carovana.otri': 'otri.bevi',
  'oasi.pietra': s => s.h('pietra_oasi') || s.volte('pietra.raschia') ? 'g.oasi.pietra2' : s.ha('raschietto') ? 'pietra.raschia' : 'pietra.pulisci', 'oasi.camion': 'camion.fruga', 'oasi.palme': 'palme.scuoti', 'oasi.pozza': 'pozza.bevi',
  'battello.timone': { b: 'canali.menu', menu: 'canali1' }, 'battello.casse': 'arance.prendi', 'battello.aironi': 'aironi.saluta',
  'aerodromo.aereo': s => !s.ha('magnete') ? 'aereo.presto' : 'aereo.parte', 'aerodromo.cuneo': s => !s.h('cuneo_via') && 'cuneo.togli', 'aerodromo.cassetta': s => s.h('cuneo_via') ? 'cassetta.apri' : 'cassetta.no', 'aerodromo.hangar': 'hangar.apri', 'aerodromo.fusti': 'fusti.batti',
  'gola.fusto': s => s.h('agganciato') ? false : 'fusto.lontano', 'gola.argano': s => s.h('agganciato') ? 'argano.viene' : 'argano.solo', 'gola.ponte': 'corda.prendi', 'gola.rottami': 'rottami.fruga', 'gola.aereo': 'gola.aereo',
  'relitto.muso': { b: 'bilico.menu', menu: 'bilico' }, 'relitto.tanica': { b: 'bilico.menu', menu: 'bilico' }, 'relitto.attrezzi': { b: 'bilico.menu', menu: 'bilico' }, 'relitto.coda': { b: 'bilico.menu', menu: 'bilico' }, 'relitto.liane': 'liane.tira',
  'villaggio.pietra': s => s.h('permesso') ? 'pietra.fatto' : { b: 'pietra.menu', menu: 'pietra' }, 'villaggio.salti': 'salti.gioca', 'villaggio.pini': 'pini.tocca', 'villaggio.canali': 'canali.tocca', 'villaggio.officina': 'officina.guarda',
  'guado.pietre': guado, 'guado.cartello': 'cartello.tira', 'guado.aironi': 'aironi.saluta', 'campo.radio': 'radio.accendi', 'campo.bilancia': 'bilancia5.pesa', 'campo.marmitta': 'marmitta.assaggia', 'campo.casse': 'casse5.apri', 'campo.tenda': 'tenda5.scosta',
  'soglia.porta': porta, 'soglia.vasca': s => s.h('vasca_ok') ? s.h('porta_aperta') ? false : 'vasca.fatta' : 'vasca.versa', 'soglia.canaletta': s => !s.h('canaletta_ok') && 'canaletta.mani', 'soglia.secchi': 'secchi.prendi',
  'atrio.pavimento': s => s.h('atrio_ok') ? 'salti.dopo' : (s.s.k = [], { b: 'salti.menu', menu: 'salti' }), 'vasi.sole': vaso('sole'), 'vasi.foglia': vaso('foglia'), 'vasi.onda': vaso('onda'), 'vasi.piastra': s => s.h('vasi_ok') ? 'piastra.prendi' : 'piastra.acqua', 'vasi.grata': s => s.h('vasi_ok') ? 'grata.aperta' : 'grata.chiusa',
  'stelle.anello': s => s.h('anello_ok') ? 'anello.fatto' : s.h('piastra_ok') ? (s.s.k = [], { b: 'anello.menu', menu: 'anello' }) : 'anello.manca', 'stelle.sede': sede, 'stelle.portale': s => s.h('anello_ok') ? 'portale.aperto' : 'portale.chiuso',
  'cuore.airone': 'airone.tocca', 'cuore.ingranaggio': s => !s.h('masso_ok') && 'ingranaggio.gira', 'cuore.masso': s => s.h('masso_ok') ? 'masso.via' : 'masso.mani',
};
function scava(s) { return s.h('vasca_ok') ? ['canaletta.scava', 'porta.apre'] : 'canaletta.scava'; }
const tappa = s => s.h('vasca_ok') ? false : s.h('canaletta_ok') ? ['vasca.tappa', 'porta.apre'] : 'vasca.tappa';
// ---- guardare quando cambia con lo stato
const guarda = {
  'ristorante.orario': 'vista.fischi', 'bagagliaio.regole': 'vista.regole', 'cortile.pietra': 'vista.turni', 'bagagliaio.cassa': s => s.h('sganciata') && 'g.bagagliaio.cassa_via', 'bottega.coppa': s => s.h('coppa_presa') && 'g.bottega.coppa_via',
  'osservatorio.lastre': s => s.h('lastra') && 'g.osservatorio.lastre2', 'oasi.pietra': s => s.volte('pietra.raschia') > 0 && 'g.oasi.pietra2', 'aerodromo.cuneo': s => s.h('cuneo_via') && 'g.aerodromo.cuneo2', 'aerodromo.cassetta': s => s.h('cuneo_via') && 'g.aerodromo.cassetta2',
  'soglia.porta': s => s.h('porta_aperta') && 'g.soglia.porta2', 'soglia.vasca': s => s.h('vasca_ok') && 'g.soglia.vasca2', 'soglia.canaletta': s => s.h('canaletta_ok') && 'g.soglia.canaletta2', 'vasi.piastra': s => s.h('vasi_ok') && 'g.vasi.piastra2',
  'cuore.ingranaggio': s => s.h('masso_ok') && 'g.cuore.ingranaggio2', 'cuore.masso': s => s.h('masso_ok') && 'g.cuore.masso2', 'cuore.canale': s => s.h('masso_ok') && 'g.cuore.canale2',
};
// ---- oggetti su cose e persone
const con = {
  'chiave>sala.automa': automa, 'gancio>deposito.fune': fune, 'gancio>deposito.piroga': fune, 'panino>pock': s => !s.h('calcato') && !s.h('libera') && 'pock.mangia',
  'gesso>deposito.cassa': s => s.h('libera') || s.h('calcato') ? false : s.h('pock_ok') ? 'gesso.scambia' : 'gesso.pock', 'gesso>lund': s => s.h('libera') || s.h('calcato') ? false : s.h('pock_ok') && s.s.scena === 'deposito' ? 'gesso.scambia' : false,
  'velina>deposito.cassa': s => s.h('libera') ? 'calco.velina' : cassa1(s), 'carboncino>deposito.cassa': s => s.h('libera') ? s.h('velina_su') ? 'calco.fatto' : 'calco.nudo' : cassa1(s),
  'calco>valeri': s => s.h('riga') ? false : { b: 'valeri.riga', menu: 'riga' }, 'modulo>studio.macchina': s => s.ha('copiativa') ? 'macchina.triplice' : 'macchina.prendi', 'copiativa>studio.macchina': s => s.ha('modulo') ? 'macchina.triplice' : 'x.macchina', 'mandato>valeri': 'valeri.copie',
  'mandato>brandt': s => s.h('fermi') && 'brandt.visto', 'etichetta>bagagliaio.cassa': s => !s.h('sganciata') && 'etichetta.attacca', 'mazzo>pock': s => s.s.atto === 2 && (s.h('oberlin_gioca') ? ['carte.gioca', 'taglio.letto'] : 'carte.due'), 'mazzo>bagagliaio.cassa': s => !s.h('sganciata') && (s.h('oberlin_gioca') ? ['carte.gioca', 'taglio.letto'] : 'carte.due'),
  'olio>bagagliaio.freno': 'freno.unge', 'spranga>bagagliaio.freno': s => s.h('unto') ? 'freno.fermo' : 'freno.secco',
  'inventario>mott': s => s.s.atto === 3 && 'mott3.inventario', 'coppa>cortile.vasca': s => s.h('strada_') ? 'i.coppa2' : { b: 'coppa.cisterna', menu: 'affonda' }, 'coppa>bazar.fontana': 'coppa.fontana', 'assorbente>albergo.specchio': 'assorbente.specchio', 'calco>samir': s => s.h('copia_fatta') ? 'samir.fatto' : 'samir.fa', 'calco>bottega.aironi': s => s.h('copia_fatta') ? 'samir.fatto' : 'samir.fa',
  'asta>osservatorio.muro': fori, 'raschietto>oasi.pietra': 'pietra.raschia', 'magnete>aerodromo.aereo': 'aereo.parte', 'magnete>zeno': 'aereo.parte', 'rampino>gola.fusto': 'fusto.aggancia', 'uncino>gola.fusto': 'fusto.uncino', 'corda>gola.fusto': 'fusto.corda',
  'telegramma>dorn': s => s.s.atto === 5 && !s.h('dorn_via') && 'dorn5.legge', 'telegramma>strand': s => s.s.atto === 5 && 'strand5.mostra', 'resina>soglia.vasca': tappa, 'leva>soglia.canaletta': s => !s.h('canaletta_ok') && scava(s),
  'piastra>stelle.sede': sede, 'piastra>stelle.anello': sede, 'leva>cuore.masso': masso, 'leva>cuore.ingranaggio': masso,
};
const pesante = s => s.h('copiona') ? 'x.piombi_via' : 'x.piombi';
const unisci = { 'velina>carboncino': 'x.sporca', 'modulo>copiativa': 'macchina.triplice', 'corda>uncino': 'rampino.fai', 'copia>piombi': pesante };
// ---- consigli: quando si aprono e quando sono risolti
const A = (id, se, fatto) => ({ id, se, fatto }), a4 = k => s => s.s.atto === 4 && s.h('via_' + k), mai = () => false;
const aiuti = [
  A('calco', at(1), f('calcato')), A('guardie', s => s.s.atto === 1 && s.s.visti.deposito, s => s.h('libera') || s.h('calcato')), A('riga', s => s.s.atto === 1 && s.h('calcato'), f('riga')), A('mandato', s => s.s.atto === 1 && s.h('riga'), mai),
  A('biglietti', f('fermi'), non('fermi')), A('taglio', s => s.s.atto === 2 && s.h('visto'), f('taglio')), A('freno', s => s.s.atto === 2 && s.h('sganciata'), mai),
  A('coppa', s => s.s.atto === 3 && s.h('coppa_vista'), f('coppa_presa')), A('beve', s => s.s.atto === 3 && s.h('coppa_presa'), f('strada_')), A('rusk', at(3), f('contratto')), A('copia', s => s.s.atto === 3 && s.h('sai_copia'), f('copia_fatta')), A('partire', s => s.s.atto === 3 && s.h('strada_') && s.h('contratto'), mai),
  A('fori', a4('ing'), f('lastra')), A('bivi', s => a4('ing')(s) && s.s.visti.condotta, s => s.s.visti.cisterna), A('cisterna', s => a4('ing')(s) && s.s.visti.cisterna, mai),
  A('carico', s => a4('com')(s), f('carico_ok')), A('oasi', s => a4('com')(s) && s.s.visti.oasi, f('turno_oasi')), A('canali', s => a4('com')(s) && s.s.visti.battello, mai),
  A('aereo', a4('azi'), s => s.s.visti.gola), A('fusto', s => a4('azi')(s) && s.s.visti.gola, s => s.s.visti.relitto), A('bilico', s => a4('azi')(s) && s.s.visti.relitto, mai),
  A('pietra', at(5), f('permesso')), A('guado', s => s.s.atto === 5 && s.h('permesso'), f('guado_ok')), A('dorn', s => s.s.atto === 5 && s.s.visti.campo, f('dorn_via')), A('porta', s => s.s.atto === 5 && s.s.visti.soglia, f('porta_aperta')),
  A('atrio', at(6), f('atrio_ok')), A('vasi', s => s.s.atto === 6 && s.s.visti.vasi, f('vasi_ok')), A('anello', s => s.s.atto === 6 && s.s.visti.stelle, f('anello_ok')), A('masso', s => s.s.atto === 6 && s.s.visti.cuore, f('masso_ok')), A('resa', f('arrivati'), s => s.s.atto > 6), A('casa', at(7), mai),
];
const tieni = (...L) => s => { s.s.inv = s.s.inv.filter(o => L.includes(o)); };
export const gioco = {
  testi, reazioni, alias: {}, nomi, scene, parla, menu, usa, guarda, con, unisci, aiuti, modo, mete,
  inizio: { scena: 'studio', inv: [], b: 'intro' }, compagna: 'amina', segue: s => s.s.scena !== 'tetto',
  dopo: {}, giorno: s => s.s.atto > 2, mappa: s => mete(s).length > 1,
  guardaOgg: { calco: s => s.s.atto === 2 ? 'i.calco2' : s.s.atto > 2 && 'i.calco3', coppa: s => s.h('strada_') && 'i.coppa2' },
  passa: {
    'ristorante.a_bagagliaio': s => s.h('fermi') && 'treno.fermi', 'campo.a_soglia': s => !s.h('dorn_via') && 'campo.fermi',
    'bazar.a_porta': s => s.h('strada_') && s.h('contratto') ? { b: ['strade.apre', 'strade.' + modo(s)], menu: 'strade' } : s.h('contratto') ? 'porta.mappa' : s.h('strada_') ? 'porta.telegramma' : 'porta.presto',
    'soglia.a_atrio': s => s.s.atto < 6 && { fa: 'atto:6 vai:atrio' },
  },
  atti: { 2: tieni('calco', 'mandato'), 3: tieni('calco', 'mandato'), 4: tieni('calco', 'coppa', 'telegramma', 'copia', 'copiona', 'piombi'), 5: tieni('calco', 'coppa', 'telegramma', 'copia', 'copiona', 'piombi'), 6: tieni('calco', 'coppa', 'telegramma', 'copia', 'copiona', 'piombi', 'leva'), 7: s => { s.s.inv = s.s.inv.map(o => o === 'copiona' ? 'copia' : o).filter(o => !['piombi', 'leva'].includes(o)); } },
  finali: { tutti: { titolo: 'L’acqua di tutti' }, prestito: { titolo: 'In prestito' }, copia: { titolo: 'Autentica copia' }, lago: { titolo: 'Sott’acqua' } },
};
gioco.conti = s => [['Finale', Object.keys(gioco.finali).indexOf(s.s.finito) + 1 + ' di 4'], ['Strada', { ing: 'La galleria', com: 'La carovana', azi: 'L’aereo' }[VIE.find(k => s.h('via_' + k))] || 'Nessuna'], ['Appunti nel quaderno', s.appunti().length + ' di ' + Object.keys(nomi.APPUNTI).length], ['Consigli chiesti', Object.values(s.s.h).reduce((a, b) => a + b, 0)]];
