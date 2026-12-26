// L'esame dei ladri: luoghi, condizioni, enigmi, dialoghi. Niente disegno, niente battute (quelle stanno in testi/).
import { atto1, atto2, atto3, atto4, sguardi, comuni, reazioni, nomi } from './testi.js';
import { leggiReazioni } from '../../js/avventura.js';

const at = n => s => s.s.atto === n, notte = at(1), dì = at(2);
const v = (b, se, o = {}) => ({ b, ...(se ? { se } : {}), ...o }), R = { resta: 1 }, F = b => ({ b, resta: 1, fine: 1 });
const tre = s => s.h('campana_tua') && s.h('denuncia') && s.h('oca');
const m = (...voci) => ({ voci });
// ---- luoghi
const T = nomi.COSE, tutte = (sc, ...meno) => Object.keys(T[sc]).filter(k => !meno.includes(k));
const scene = {
  gilda: {
    chi: s => s.s.atto === 1 ? (tre(s) ? ['ottoline', 'perpetua', 'maestro1', 'maestro2', 'maestro3', 'maestro4'] : s.h('partito') ? ['ottoline'] : ['ottoline', 'perpetua']) : s.s.atto === 5 ? ['ottoline', 'perpetua', 'maestro1', 'maestro2', 'maestro3', 'maestro4'] : ['ottoline', 'perpetua', 'maestro4'],
    uscite: { a_taverna: 'taverna' }, vista: s => ({ tesoro: s.h('tesoro_aperto') ? 'aperto' : 'chiuso' }), entra: [['chiusura', s => notte(s) && tre(s)]],
  },
  taverna: { chi: s => notte(s) ? ['marinaio', 'perpetua'] : ['marinaio', 'maestro1'], uscite: { a_gilda: 'gilda', a_molo: 'molo', a_vicolo: 'vicolo' }, vista: s => ({ lampada: s.h('lampada_nuova') ? 'paralume' : 'cappello' }), entra: [['taverna.entra', notte]] },
  molo: { chi: s => notte(s) ? ['pescatore', 'finch'] : ['pescatore', 'maestro3'], uscite: s => ({ a_taverna: 'taverna', a_torre: 'torre', a_lowe: 'lowe', ...(dì(s) ? { a_mercato: 'mercato' } : {}) }), vista: s => ({ barca: true, campana: !s.h('campana_tua') }), entra: [['molo.entra', notte]] },
  torre: { chi: ['quill'], cose: s => s.h('campana_tua') ? tutte('torre', 'calzino', 'catena') : tutte('torre'), uscite: { a_molo: 'molo' }, vista: s => ({ campana: s.h('campana_tua') ? 'tolta' : 'appesa' }), entra: [['torre.entra', notte], ['torre.entra2', dì]] },
  lowe: { chi: ['hesper'], uscite: { a_giardino: 'giardino', a_molo: 'molo' }, vista: s => ({ parete: s.h('appeso') && (!s.h('rubato') || !notte(s)) ? 'nuovo' : 'vuota', paralume: !s.h('paralume_preso') }), entra: [['lowe.entra', notte], ['lowe.entra2', dì]] },
  giardino: {
    chi: s => notte(s) ? ['crane', 'postino', ...(s.h('oca') ? [] : ['clotilde'])] : ['crane_g'], cose: s => s.h('penna_presa') || !notte(s) ? tutte('giardino', 'penna') : tutte('giardino'),
    uscite: { a_guardia: 'guardia', a_lowe: 'lowe' }, vista: s => ({ cancello: s.h('dentro') ? 'aperto' : 'chiuso', penna: !s.h('penna_presa') && notte(s), oca: !s.h('oca') }), entra: [['giardino.entra', notte], ['giardino.entra2', dì]],
  },
  vicolo: { chi: s => notte(s) ? s.h('in_posa') ? ['ismene', 'barnaby', 'grole'] : ['ismene', 'barnaby'] : ['ismene'], uscite: s => ({ a_taverna: 'taverna', a_bottega: 'bottega', a_guardia: 'guardia', ...(dì(s) ? { a_mercato: 'mercato' } : {}) }), vista: s => ({ quadro: s.h('q_tela') && notte(s) ? s.h('quadro_fatto') ? 'finito' : 'tela' : 'vuoto' }), entra: [['vicolo.entra', notte]] },
  guardia: { chi: s => s.h('hesper_guardia') ? ['grole', 'hesper'] : ['grole'], uscite: { a_vicolo: 'vicolo', a_giardino: 'giardino' }, vista: s => ({ celle: dì(s) ? 'aperte' : 'chiuse' }), entra: [['guardia.entra', notte], ['guardia.entra2', dì]] },
  bottega: { chi: ['tarr'], uscite: { a_vicolo: 'vicolo' }, entra: [['bottega.entra', notte], ['bottega.entra2', dì]] },
  tesoro: { chi: [], uscite: { a_gilda: 'gilda' }, vista: () => ({ sacchi: true }), entra: [['tesoro.entra2', dì]] },
  mercato: { chi: ['maestro2', 'barnaby', 'postino', 'finch'], uscite: { a_vicolo: 'vicolo', a_molo: 'molo', a_piazza: 'piazza' }, entra: [['mercato.entra', dì]] },
  faro: { chi: ['guardiano'], cose: s => s.h('bicchiere_preso') ? tutte('faro', 'bicchiere') : tutte('faro'), uscite: { a_molo: 'molo' }, vista: s => ({ lampada: s.h('faro_spento') ? 'spenta' : 'accesa', bicchiere: !s.h('bicchiere_preso') }), entra: [['faro.entra', dì]] },
  piazza: {
    chi: s => s.s.atto === 3 ? ['ottoline', 'perpetua'] : ['finch', 'hesper', 'grole', 'crane', 'ismene', 'barnaby', 'quill', 'tarr', 'ottoline', 'perpetua', 'postino'],
    cose: s => s.s.atto === 3 ? tutte('piazza', 'palco') : tutte('piazza', 'servizio', 'portone'), vista: s => ({ palco: s.s.atto > 3, festa: s.s.atto === 3 }),
  },
  finch_cucina: { chi: ['clotilde'], uscite: { a_finch_sala: 'finch_sala' }, entra: [['cucina.entra']] },
  finch_sala: {
    chi: s => [s.h('coppia_crane') ? 'finch_2' : 'finch', s.h('coppia_crane') ? 'crane_2' : 'crane', s.h('coppia_hesper') ? 'hesper_2' : 'hesper', s.h('coppia_hesper') ? 'grole_2' : 'grole', s.h('coppia_ismene') ? 'ismene_2' : 'ismene', 'barnaby'],
    uscite: { a_finch_cucina: 'finch_cucina', a_finch_galleria: 'finch_galleria' }, entra: [['sala.entra']],
  },
  finch_galleria: { chi: s => s.h('studio') ? [] : ['perpetua'], uscite: s => ({ a_finch_sala: 'finch_sala', ...(s.h('studio') ? { a_finch_studio: 'finch_studio' } : {}) }), vista: s => ({ studio: s.h('studio') ? 'aperto' : 'chiuso' }), entra: [['galleria.entra']] },
  finch_studio: { chi: s => s.h('finch_entra') ? ['perpetua', 'finch'] : ['perpetua'], uscite: { a_finch_galleria: 'finch_galleria' }, vista: s => ({ forziere: s.h('forziere') ? 'aperto' : 'chiuso' }), entra: [['studio.entra']] },
  cella: { chi: s => [s.h('alla_finestra') ? 'perpetua_2' : 'perpetua', 'grole'], vista: s => ({ cordino: !s.h('ripresa') }) },
};
const conv = (chi, f, ...altri) => s => s.h('c_' + chi) ? `conv.${chi}.dopo` : { b: `conv.${chi}`, menu: 'conv_' + chi };
// ---- parlare
const parla = {
  ottoline: s => s.s.atto === 1 ? { b: s.h('campana_tua') && !s.volte('ottoline.piatto1') ? 'ottoline.piatto1' : 'ottoline.ciao', menu: 'ottoline' } : s.s.atto === 2 ? { b: 'ottoline2.ciao', menu: 'ottoline2' } : s.s.atto === 3 ? 'ottoline3.ciao' : s.s.atto === 4 ? { b: 'ottoline4.ciao', menu: 'ottoline4' } : { b: 'finale.menu', menu: 'finale' },
  perpetua: s => s.s.atto === 1 ? { b: 'perpetua.ciao', menu: 'perpetua' } : s.s.atto === 2 ? { b: 'perpetua2.ciao', menu: 'perpetua2' } : s.s.atto === 4 ? { b: 'perpetua6.ciao', menu: 'perpetua6' } : s.s.atto === 5 ? { b: 'finale.menu', menu: 'finale' } : s.s.scena === 'cella' ? { b: 'perpetua5.ciao', menu: 'perpetua5' } : s.s.scena === 'piazza' ? { b: 'perpetua3.ciao', menu: 'perpetua3' } : s.s.scena === 'finch_studio' ? 'perpetua4.dopo' : { b: 'perpetua4.ciao', menu: 'perpetua4' },
  quill: s => s.s.atto === 1 ? s.h('campana_tua') ? 'quill.dorme' : { b: 'quill.ciao', menu: 'quill' } : s.s.atto === 2 ? { b: 'quill2.ciao', menu: 'quill2' } : { b: 'quill4.ciao', menu: 'quill4' },
  hesper: s => s.s.atto === 1 ? s.h('denuncia') ? 'hesper.strilli' : { b: 'hesper.ciao', menu: 'hesper' } : s.s.atto === 2 ? { b: 'hesper2.ciao', menu: 'hesper2' } : s.s.atto === 4 ? conv('hesper')(s) : s.h('coppia_hesper') ? 'hesper3.dopo' : { b: s.h('coppia_ismene') ? 'hesper3.libera' : 'hesper3.ciao', menu: 'hesper3' },
  crane: s => s.s.atto === 1 ? s.h('oca') ? 'crane.dopo' : { b: 'crane.ciao', menu: 'crane' } : s.s.atto === 2 ? { b: 'crane2.ciao', menu: 'crane2' } : s.s.atto === 4 ? conv('crane')(s) : s.h('coppia_crane') ? 'crane3.dopo' : { b: 'crane3.ciao', menu: 'crane3' },
  clotilde: s => s.h('oca_dorme') && s.s.atto === 3 ? 'oca.dorme' : s.h('oca') || s.h('dentro') ? 'oca.onk' : 'oca.onk0',
  grole: s => s.s.atto === 1 ? { b: 'grole.ciao', menu: 'grole' } : s.s.atto === 2 ? { b: 'grole2.ciao', menu: 'grole2' } : s.s.atto === 4 ? conv('grole')(s) : s.s.scena === 'cella' ? { b: ['grole5.ciao', 'grole5.ob1'], menu: 'cella1' } : s.h('coppia_hesper') ? 'hesper3.dopo' : { b: 'grole3.ciao', menu: 'grole3' },
  ismene: s => s.s.atto === 1 ? { b: 'ismene.ciao', menu: 'ismene' } : s.s.atto === 2 ? { b: 'ismene2.ciao', menu: 'ismene2' } : s.s.atto === 4 ? conv('ismene')(s) : s.h('coppia_ismene') ? 'ismene3.dopo' : { b: 'ismene3.ciao', menu: 'ismene3' },
  barnaby: s => s.s.atto === 1 ? { b: 'barnaby.ciao', menu: 'barnaby' } : s.s.atto === 2 ? { b: 'barnaby2.ciao', menu: 'barnaby2' } : s.s.atto === 4 ? conv('barnaby')(s) : s.h('coppia_ismene') ? 'barnaby3.dopo' : { b: 'barnaby3.ciao', menu: 'barnaby3' },
  tarr: s => s.s.atto === 1 ? { b: 'tarr.ciao', menu: 'tarr' } : s.s.atto === 2 ? { b: 'tarr2.ciao', menu: 'tarr2' } : { b: 'tarr4.ciao', menu: 'tarr4' },
  finch: s => s.s.atto === 1 ? { b: 'finch.ciao', menu: 'finch' } : s.s.atto === 2 ? { b: 'finch2.ciao', menu: 'finch2' } : s.s.atto === 4 ? { b: 'finch4.ciao', menu: 'finch4' } : s.h('coppia_crane') ? 'crane3.dopo' : 'finch3.ciao',
  pescatore: { b: 'pescatore.ciao', menu: 'pescatore' }, postino: s => s.s.atto === 1 ? { b: 'postino.ciao', menu: 'postino' } : s.s.atto === 2 ? { b: 'postino2.ciao', menu: 'postino2' } : 'postino4.ciao',
  guardiano: { b: 'guardiano.ciao', menu: 'guardiano' }, marinaio: { b: 'marinaio.ciao', menu: 'marinaio' },
  maestro1: { b: 'osric.ciao', menu: 'osric' }, maestro2: { b: 'cornelia.ciao', menu: 'cornelia' }, maestro3: { b: 'dunstan.ciao', menu: 'dunstan' }, maestro4: { b: 'agatha.ciao', menu: 'agatha' },
};
const manca = s => ['tela', 'cappello', 'azzurro'].filter(k => !s.h('q_' + k)).map(k => 'barnaby.m_' + k).concat(s.h('posa') ? [] : ['barnaby.m_posa']);
const quadro = s => ['q_tela', 'q_cappello', 'q_azzurro', 'posa'].every(k => s.h(k)) ? { b: 'quadro', menu: null } : { menu: null };
const portato = (s, k) => ['q_tela', 'q_cappello', 'q_azzurro'].every(x => x === 'q_' + k || s.h(x)) && s.h('posa') ? ['barnaby.' + k, 'quadro'] : 'barnaby.' + k;
const cinque = ['hesper', 'grole', 'crane', 'ismene', 'barnaby'], pronti = s => cinque.every(k => s.h('c_' + k));
const passoSerr = s => (s.s.k || '').length < 6 ? 'serratura' : s.s.k === 'llcccl' ? { b: 'serratura.apre', menu: null } : (s.s.k = '', { b: ['serratura.sbaglio'], menu: null });
const passoForz = s => { const k = s.s.k || []; return k.length < 3 ? 'forziere' : k.join() === 'campana,ritratto,oca' ? { b: 'forziere.apre', menu: null } : (s.s.k = [], { b: 'forziere.sbaglio', menu: null }); };
const serr = (n, l) => ({ b: 'serratura.' + n, resta: 1, fa: s => { s.s.k = (s.s.k || '') + l; }, poi: passoSerr }), forz = n => ({ b: 'forziere.' + n, resta: 1, fa: s => { s.s.k = [...(s.s.k || []), n]; }, poi: passoForz });
const prove = s => s.h('brindisi') && s.h('bicchiere_preso') && s.h('registro_rubato') && s.h('carta') && s.h('grole_ok');
const cucch = s => ['cu1', 'cu2', 'cu3', 'cu4'].filter(k => s.h(k)).length > 2 ? { b: ['incarico', 'atto2.apre'], menu: null } : undefined;
const dito = max => ({ b: 'ottoline.dito', volte: 5, se: s => s.volte('ottoline.dito') < max });
const menu = {
  ottoline: m(v('ottoline.regola', 0, R), v('ottoline.ordine'), v('ottoline.esame'), dito(2), F('ottoline.via')),
  cucchiaio: m(...['manica', 'distrai', 'oca', 'chiedi'].map(k => ({ b: 'cucchiaio.' + k, poi: cucch }))),
  marinaio: m(v('marinaio.canzone', 0, R), v('marinaio.lampada', s => !s.h('lampada_nuova')), v('marinaio.cartello'), v('marinaio.pupazzi', notte), v('marinaio2.ora', dì), v('marinaio.mare'), F('marinaio.via')),
  perpetua: m(v('perpetua.ritratto', s => s.h('parete_vista') && !s.h('tela_avuta')), v('perpetua.strillo', s => s.h('appeso') && !s.h('denuncia')), v('perpetua.prova'), v('perpetua.oca'), v('perpetua.mollica', s => s.h('convocare')), v('perpetua.chiave', s => s.h('notato')), v('perpetua.dopo', s => s.h('denuncia')), F('perpetua.via')),
  quill: m({ b: ['quill.copia', 'quill.ob1'], n: 'quill.copia', resta: 1, se: s => s.h('canzone') || s.h('suono') || s.h('registro'), poi: 'ob1' }, v('quill.sua'), v('quill.rubata'), v('quill.catena'), v('quill.calzino'), v('quill.sonno'), F('quill.via')),
  ob1: m({ b: ['quill.ob1.canzone', 'quill.ob2'], n: 'quill.ob1.canzone', resta: 1, se: s => s.h('canzone'), poi: 'ob2' }, v('quill.ob1.suono', s => s.h('suono'), R), v('quill.ob1.registro', s => s.h('registro'), R), v('quill.ob1.aria', 0, R), F('quill.lascia')),
  ob2: m(v('quill.ob2.canzone', 0, R), { b: ['quill.ob2.suono', 'quill.ob3'], n: 'quill.ob2.suono', resta: 1, se: s => s.h('suono'), poi: 'ob3' }, v('quill.ob2.registro', s => s.h('registro'), R), v('quill.ob2.fiducia', 0, R), F('quill.lascia')),
  ob3: m(v('quill.ob3.canzone', 0, R), v('quill.ob3.mare', 0, R), v('quill.ob3.suono', 0, R), { b: 'quill.ob3.registro', se: s => s.h('registro'), fine: 1 }, F('quill.lascia')),
  ismene: m(v('ismene.campana'), v('ismene.pegni'), v('ismene.mortaio', s => !s.h('cliente')), v('ismene.mortaio2', s => s.h('cliente') && s.ha('cozze')), v('ismene.barnaby'), v('ismene.finch'), F('ismene.via')),
  registro: m(v('registro.campana'), v('registro.manca', s => s.h('registro_letto') && !s.h('registro')), v('registro.tarr'), v('registro.finch'), F('registro.chiudi')),
  barnaby: m(v('barnaby.lowe', s => s.h('vuole')), { b: 'barnaby.lista', resta: 1, se: s => s.h('lista') && !s.h('quadro_fatto'), poi: s => ({ b: [...manca(s), 'barnaby.m_poi'], menu: 'barnaby' }) }, v('barnaby.insegne'), v('barnaby.ismene'), F('barnaby.via')),
  grole: m(v('grole.posa', s => s.h('lista') && s.h('chiodo') && !s.h('posa'), { resta: 1, poi: 'posa' }), v('grole.timbro', 0, R), v('grole.capitani'), v('grole.esame'), v('grole.lavoro'), v('grole.moduli'), v('grole.denuncia', s => s.h('denuncia')), F('grole.via')),
  posa: m(v('grole.posa.pittore', 0, R), v('grole.posa.signora', 0, R), { b: 'grole.posa.albo', poi: quadro }, F('grole.posa.lascia')),
  hesper: m(v('hesper.denuncia', s => !s.h('appeso')), v('hesper.parete', s => !s.h('appeso')), v('hesper.capitano', s => s.h('appeso')), v('hesper.paralume', s => !s.h('paralume_preso')), v('hesper.marito', 0, { volte: 2 }), F('hesper.via')),
  crane: m(v('crane.oca'), v('crane.dare'), v('crane.legge'), v('crane.uova'), v('crane.dorme'), v('crane.esame'), F('crane.via')),
  postino: m(v('postino.oca'), v('postino.lettere'), v('postino.mestiere'), F('postino.via')),
  cancello: m({ b: 'cancello.punta', resta: 1, poi: null }, { b: 'cancello.corsa', poi: null }, { b: 'cancello.saluto', se: s => s.h('salutare'), poi: null }, F('cancello.lascia')),
  pescatore: m(v('pescatore2.barca', s => dì(s) && s.h('sabbia_sai') && !s.h('barca'), { resta: 1 }), v('pescatore.barca', notte), v('pescatore.seppie', s => !s.h('seppie')), v('pescatore.cozze', notte), v('pescatore.finch'), v('pescatore2.ora', dì), F('pescatore.via')),
  finch: m(v('finch.nomina'), v('finch.campana', s => !s.h('campana_tua')), v('finch.esame'), v('finch.molo'), F('finch.via')),
  tarr: m(v('tarr.martelletto', s => !s.h('martello')), v('tarr.modo'), v('tarr.ninna', 0, R), v('tarr.esame'), v('tarr.copia', s => s.h('chiunque') || s.h('convocare')), v('tarr.forziere'), v('tarr.chiave', s => s.h('chiave_presa')), F('tarr.via')),
  // giorno
  ottoline2: m({ b: 'ottoline2.accusa', resta: 1, se: s => prove(s) && !s.h('colpevole'), poi: 'accusa' }, v('ottoline2.pronto', s => s.h('colpevole'), R), v('ottoline2.registro', s => s.h('registro_rubato')), v('ottoline2.tesoro', 0, R), v('ottoline2.maestri', 0, R), v('ottoline2.finch'), dito(4), F('ottoline2.via')),
  accusa: m(v('accusa.crane'), v('accusa.maestri'), v('accusa.perpetua'), { b: 'accusa.finch', fine: 1 }, F('ottoline2.via')),
  perpetua2: m(v('perpetua2.pavimento'), v('perpetua2.sospetti'), v('perpetua2.esame'), v('perpetua.chiave', s => s.h('notato')), F('perpetua2.via')),
  agatha: m(v('agatha.bottoni', s => s.h('dunstan')), v('agatha.accusa', s => !s.h('agatha')), v('agatha.candele', s => s.h('osric') && !s.h('dunstan')), v('agatha.vetro', s => s.h('cornelia') && !s.h('dunstan')), v('agatha.tetti'), v('agatha.dopo', s => s.h('agatha')), F('agatha.via')),
  osric: m(v('osric.polvere', s => s.h('polvere')), v('osric.accusa', s => !s.h('osric')), v('osric.chi', s => !s.h('osric')), v('osric.dopo', s => s.h('osric')), F('osric.via')),
  cornelia: m(v('cornelia.candelieri', s => s.h('osric')), v('cornelia.polvere', s => s.h('polvere') && !s.h('osric')), v('cornelia.accusa', s => !s.h('cornelia')), v('cornelia.mestiere'), v('cornelia.dopo', s => s.h('cornelia')), F('cornelia.via')),
  dunstan: m(v('dunstan.vetro', s => s.h('cornelia')), v('dunstan.candele', s => s.h('osric') && !s.h('cornelia')), v('dunstan.accusa', s => !s.h('dunstan')), v('dunstan.pesca'), v('dunstan.dopo', s => s.h('dunstan')), F('dunstan.via')),
  quill2: m(v('quill2.ore'), v('quill2.vera'), v('quill2.esame'), F('quill2.via')),
  hesper2: m(v('hesper2.soldi', s => !s.h('hesper_ok')), v('hesper2.ritratto'), v('hesper2.capitano'), v('hesper2.dopo', s => s.h('hesper_ok')), F('hesper2.via')),
  crane2: m(v('crane2.capra', s => !s.h('crane_ok'), R), v('crane2.forme', s => s.volte('crane2.capra') > 0), v('crane2.notte'), v('crane.uova', s => !s.h('sei_oca')), v('crane.dorme', s => !s.h('cesto')), v('crane2.dopo', s => s.h('crane_ok')), F('crane2.via')),
  grole2: m(v('grole2.perche', s => !s.h('grole_ok')), v('grole2.hesper'), v('grole2.dopo', s => s.h('grole_ok')), v('grole.moduli', s => !s.h('chiunque')), F('grole2.via')),
  ismene2: m(v('ismene2.barnaby', s => s.volte('barnaby2.ismene') > 0), v('ismene2.lettere'), v('ismene.pegni'), v('ismene.finch'), F('ismene.via')),
  barnaby2: m(v('barnaby2.ismene'), v('barnaby2.lettere'), F('barnaby2.via')),
  postino2: m(v('postino2.lettere', s => s.h('posta') || s.h('crane_ok')), v('postino2.oca'), v('postino.lettere'), F('postino2.via')),
  finch2: m(v('finch2.sapere'), v('finch2.sabbia', s => s.h('sabbia_sai')), v('finch2.governatore'), F('finch2.via')),
  tarr2: m(v('tarr2.studio', s => s.h('colpevole')), v('tarr2.pegno', s => s.volte('registro.tarr') > 0), v('tarr.ninna', 0, R), v('tarr.modo'), v('tarr.forziere'), v('tarr.chiave', s => s.h('chiave_presa')), F('tarr2.via')),
  guardiano: m(v('guardiano.visto', s => s.h('faro_spento')), v('guardiano.visto0', s => !s.h('faro_spento')), v('guardiano.regolamento', s => !s.h('faro_spento')), v('guardiano.nome', s => s.h('brindisi')), v('guardiano.barca', s => s.h('faro_spento')), v('guardiano.solo'), F('guardiano.via')),
  colpi: m({ b: 'colpi.uno', resta: 1, poi: null }, { b: ['colpi.sei_uovo'], n: 'colpi.sei', resta: 1, se: s => s.s.atto === 2 && s.s.scena !== 'faro' && !s.h('uovo_fatto'), poi: null }, { b: 'colpi.sei', n: 'colpi.sei_', resta: 1, se: s => s.s.scena !== 'faro' ? s.h('uovo_fatto') : s.h('faro_spento'), poi: null }, { b: 'colpi.sei_faro', resta: 1, se: s => s.s.scena === 'faro' && !s.h('faro_spento'), poi: null }, { b: 'colpi.dodici', resta: 1, poi: null }, F('colpi.niente')),
  colpi4: m(v('colpi.uno', 0, { resta: 1 }), { b: ['colpi.mezzogiorno'], n: 'colpi.mezzogiorno', poi: 'duello1' }, F('colpi.niente')),
  // casa Finch
  perpetua3: m(v('perpetua3.dentro'), v('perpetua3.oca', s => s.h('oca_zitta') && !s.h('oca_dorme')), F('perpetua3.via')),
  servizio: m({ b: 'servizio.oca', resta: 1, se: s => !s.h('oca_dorme'), poi: null }, { b: 'servizio.dorme', se: s => s.h('oca_dorme'), fine: 1 }, { b: 'servizio.invitato', poi: null }, { b: 'servizio.milo', poi: null }, F('servizio.lascia')),
  hesper3: m(v('hesper3.balla', s => s.h('coppia_ismene'), { fine: 1 }), v('hesper3.capitano', s => !s.h('coppia_ismene')), v('hesper3.crane', s => !s.h('coppia_crane')), v('hesper3.ismene', s => !s.h('coppia_ismene')), F('hesper3.via')),
  barnaby3: m(v('barnaby3.ismene', 0, R), v('barnaby3.grole', s => !s.h('coppia_hesper')), v('barnaby3.crane'), F('barnaby3.via')),
  ismene3: m(v('ismene3.crane'), { b: 'ismene3.barnaby', se: s => s.volte('barnaby3.ismene') > 0 || s.volte('barnaby2.ismene') > 0, fine: 1 }, v('ismene3.grole'), F('ismene3.via')),
  crane3: m(v('crane3.hesper', s => !s.h('coppia_hesper')), { b: 'crane3.decreto', se: s => s.h('decreto'), fine: 1 }, v('crane3.finch', 0, R), v('crane3.barnaby'), F('crane3.via')),
  grole3: m(v('grole3.balla'), F('grole3.via')),
  perpetua4: m(v('perpetua4.serratura', 0, R), F('perpetua4.via')),
  serratura: { segni: s => s.s.k || '', voci: [serr('lungo', 'l'), serr('corto', 'c'), { ...F('serratura.lascia'), fa: s => { s.s.k = ''; } }] },
  forziere: { rotelle: s => s.s.k || [], voci: [...['pesce', 'oca', 'nave', 'campana', 'chiave', 'ritratto'].map(forz), { ...F('forziere.lascia'), fa: s => { s.s.k = []; } }] },
  perpetua5: m(v('perpetua5.finestra', s => !s.h('alla_finestra')), v('perpetua5.sbarre'), v('perpetua5.campana'), v('perpetua5.esame'), F('perpetua5.via')),
  cella1: m(v('grole5.ob1.innocenti', 0, R), v('grole5.ob1.porta', 0, R), { b: ['grole5.ob1.chi', 'grole5.ob2'], n: 'grole5.ob1.chi', resta: 1, poi: 'cella2' }, F('grole5.via')),
  cella2: m(v('grole5.ob2.capira', 0, R), { b: ['grole5.ob2.minestra', 'grole5.ob3'], n: 'grole5.ob2.minestra', resta: 1, poi: 'cella3' }, v('grole5.ob2.segreto', 0, R), F('grole5.via')),
  cella3: m(v('grole5.ob3.ruba', 0, R), v('grole5.ob3.scappo', 0, R), { b: 'grole5.ob3.parlo', fine: 1 }, F('grole5.via')),
  // piazza
  ottoline4: m(v('ottoline4.chi', 0, R), v('ottoline4.trenta'), v('ottoline4.finch'), dito(5), F('ottoline4.via')),
  perpetua6: m(F('perpetua6.via')), quill4: m(v('quill4.vera'), F('quill4.via')), tarr4: m(v('tarr.ninna', 0, R), F('tarr4.via')), finch4: m(v('finch4.domanda'), F('finch4.via')),
  conv_hesper: m(v('conv.hesper.niente'), v('conv.hesper.tempo'), { b: 'conv.hesper.sotto', fine: 1 }, F('conv.via')),
  conv_grole: m(v('conv.grole.coraggio'), { b: 'conv.grole.accanto', se: s => s.h('c_hesper'), fine: 1 }, v('conv.grole.ricatto'), F('conv.via')),
  conv_crane: m({ b: 'conv.crane.grole', se: s => s.h('c_grole'), fine: 1 }, v('conv.crane.legge'), v('conv.crane.perdono'), F('conv.via')),
  conv_ismene: m(v('conv.ismene.bene'), v('conv.ismene.pago'), { b: 'conv.ismene.crane', se: s => s.h('c_crane'), fine: 1 }, F('conv.via')),
  conv_barnaby: m(v('conv.barnaby.arte'), { b: 'conv.barnaby.ismene', se: s => s.h('c_ismene'), fine: 1 }, v('conv.barnaby.bravo'), F('conv.via')),
  duello1: m(v('duello1.errore', 0, R), { b: ['duello1.studio', 'duello2'], n: 'duello1.studio', poi: 'duello2' }, v('duello1.falso', 0, R)),
  duello2: m(v('duello2.porta', 0, R), v('duello2.basta', 0, R), { b: ['duello2.lode', 'duello3'], n: 'duello2.lode', poi: 'duello3' }),
  duello3: m({ b: ['duello3.minestra', 'duello4'], n: 'duello3.minestra', poi: 'duello4' }, v('duello3.arresti', 0, R), v('duello3.divisa', 0, R)),
  duello4: m(v('duello4.onesto', 0, R), { b: ['duello4.scuse', 'duello5'], n: 'duello4.scuse', poi: 'duello5' }, v('duello4.legge', 0, R)),
  duello5: m(v('duello5.usura', 0, R), v('duello5.zitto', 0, R), { b: ['duello5.insieme', 'duello6'], n: 'duello5.insieme', poi: 'duello6' }),
  duello6: m(v('duello6.ladro', 0, R), { b: 'duello6.pagina', poi: 'duello7' }, v('duello6.governo', 0, R)),
  duello7: m(v('duello7.parla', 0, R), v('duello7.liscia', 0, R), { b: 'duello7.crepata', poi: 'finale' }),
  finale: m({ b: 'finale.resta', fine: 1 }, { b: 'finale.salpa', fine: 1 }, { b: 'finale.chiave', se: s => s.ha('chiave'), fine: 1 }),
};
// ---- mani
const tenta = (b, se) => s => notte(s) && !s.h('dentro') ? { b } : false;
const usa = {
  clotilde: s => s.h('oca_dorme') && s.s.atto === 3 ? 'oca.sveglia' : s.h('oca') || s.h('dentro') ? 'oca.carezza' : 'clotilde.lontano',
  'gilda.porta_tesoro': s => dì(s) && { vai: 'tesoro' }, 'gilda.cucchiaio': s => dì(s) && 'cucchiaio.fatto',
  'taverna.lampada': s => !s.h('lampada_nuova') && 'lampada.no', 'taverna.pane': s => s.h('pane_preso') && (s.ha('pane') || s.h('mollica_fatta') || !notte(s)) ? 'pane.basta' : 'pane.prendi',
  'molo.cozze': s => notte(s) && !s.h('cozze_prese') && 'cozze.prendi', 'molo.barca': s => s.h('barca') ? { b: 'barca.aperto', vai: 'faro' } : 'barca.no', 'molo.secchio': s => notte(s) && !s.volte('inchiostro') ? s.h('seppie') ? 'inchiostro' : 'seppie.no' : false,
  'torre.campana': s => s.h('campana_tua') ? false : 'campana.nocca', 'torre.calzino': 'calzino.no', 'torre.catena': 'catena.no',
  'lowe.paralume': s => s.h('paralume_preso') ? false : 'hesper.paralume', 'lowe.tamburo': 'fiore.no',
  'giardino.cancello': s => s.h('dentro') ? 'cancello.dentro' : { b: 'cancello.menu', menu: 'cancello' }, 'giardino.siepe': tenta('siepe.tenta'), 'giardino.muro': tenta('muro.tenta'), 'giardino.penna': 'penna.prendi',
  'vicolo.registro': s => s.h('cliente') ? { b: 'registro.apre', menu: 'registro' } : 'registro.no', 'vicolo.mortaio': s => s.h('cliente') ? 'mortaio.vuoto' : 'mortaio.no',
  'guardia.moduli': s => s.ha('modulo') || s.ha('citazione') ? 'modulo.basta' : (notte(s) ? !s.h('oca') : !s.h('crane_ok')) ? 'modulo.prendi' : false, 'guardia.timbro': 'timbro.ruba',
  'bottega.martelletti': s => s.h('martello') ? false : 'martelletti.chiedi',
  'tesoro.sacchi': s => s.h('sabbia_presa') ? 'sacchi.basta' : 'tesoro.sabbia', 'tesoro.pavimento': 'g.tesoro.pavimento',
  'faro.bicchiere': 'bicchiere.prendi', 'piazza.fontana': 'moneta.fontana', 'piazza.portone': 'portone.bussa', 'piazza.servizio': { b: 'servizio.menu', menu: 'servizio' },
  'finch_cucina.vassoi': s => !s.h('vassoio') && 'vassoio.prendi', 'finch_sala.decreto': 'decreto.leggi',
  'finch_galleria.studio': s => s.h('studio') ? { vai: 'finch_studio' } : (s.s.k = '', { b: 'serratura.menu', menu: 'serratura' }), 'finch_studio.forziere': s => s.h('forziere') ? false : (s.s.k = [], { b: 'forziere.menu', menu: 'forziere' }),
  'cella.giacca': s => s.h('ripresa') ? 'giacca.dopo' : !s.h('notato') ? 'giacca.no' : !s.h('alla_finestra') ? 'giacca.vista' : 'giacca.prendi',
};
// ---- guardare quando cambia con lo stato
const guarda = {
  'taverna.lampada': s => s.h('lampada_nuova') && 'g.taverna.lampada2', 'molo.barca': s => s.h('barca') && 'g.molo.barca2', 'torre.campana': s => s.h('campana_tua') && 'g.torre.vuoto',
  'lowe.parete': s => s.h('appeso') && 'g.lowe.parete2', 'lowe.paralume': s => s.h('paralume_preso') && 'g.lowe.senza', 'giardino.nido': s => s.h('oca') && 'g.giardino.nido2', 'giardino.finestra': s => !notte(s) && 'g.giardino.finestra2',
  'vicolo.cavalletto': s => s.h('q_tela') && !s.h('quadro_fatto') && 'g.vicolo.cavalletto2', 'guardia.celle': s => dì(s) && 'g.guardia.celle2', 'faro.lampada': s => s.h('faro_spento') && 'g.faro.lampada2', 'faro.barca_finch': 'barca_finch.guarda',
  'finch_galleria.tenda': s => s.h('studio') && 'g.finch_galleria.tenda2', 'finch_galleria.studio': s => s.h('studio') && 'g.finch_galleria.studio2', 'finch_studio.forziere': s => s.h('forziere') && 'g.finch_studio.forziere2', 'cella.giacca': s => s.h('ripresa') ? 'giacca.dopo' : 'giacca.guarda',
  clotilde: s => s.h('oca_dorme') && s.s.atto === 3 ? 'g.clotilde2' : s.h('oca') ? 'g.clotilde' : s.h('dentro') ? 'g.clotilde1' : 'g.clotilde0', quill: s => notte(s) ? 'g.quill' : 'g.quill2', crane: s => notte(s) ? 'g.crane' : 'g.crane2', postino: s => notte(s) ? 'g.postino' : 'g.postino2',
};
// ---- oggetti su cose e persone
const scrivi = s => s.h('m_nome') ? 'x.gia_nome' : !s.ha('inchiostro') ? 'x.penna_asciutta' : notte(s) ? !s.h('nome') ? 'x.penna_nome' : fatto(s, 'x.penna_scrive', 'm_timbro') : !s.h('forme') ? 'x.penna_chi' : fatto(s, 'x.penna_scrive2', 'm_timbro');
const fatto = (s, b, altro) => s.h(altro) ? { b: [b, 'x.citazione'], fa: '-m_nome -m_timbro' } : b;
const suona = s => s.s.atto === 1 ? 'colpi.notte' : s.s.atto === 2 ? { b: 'colpi.menu', menu: 'colpi' } : !pronti(s) ? 'colpi.mancano' : !s.h('crepata') ? 'colpi.crepata0' : !s.h('trenta') ? 'colpi.trenta0' : { b: 'colpi.menu', menu: 'colpi4' };
const lettere = s => s.h('carta') ? false : s.ha('lettera_lowe') && s.ha('lettera_crane') ? 'lettere.ismene' : 'lettere.ismene0';
const con = {
  'martelletto>torre.campana': s => s.h('campana_tua') ? false : 'campana.suona', 'grimaldelli>torre.campana': s => s.h('campana_tua') ? false : 'campana.grimaldelli', 'grimaldelli>torre.catena': 'catena.ferri',
  'grimaldelli>ismene': 'pegno', 'cozze>vicolo.mortaio': s => s.h('cliente') ? 'mortaio.cozze' : 'mortaio.no', 'paralume>taverna.lampada': 'scambio', 'paralume>marinaio': 'scambio',
  ...Object.fromEntries(['tela', 'cappello', 'azzurro'].flatMap(k => { const f = s => notte(s) && !s.h('quadro_fatto') ? s.h('lista') ? portato(s, k) : 'barnaby.presto' : false; return [[k + '>barnaby', f], [k + '>vicolo.cavalletto', f]]; })),
  'ritratto>hesper': s => !s.h('appeso') && 'appendi', 'ritratto>lowe.parete': s => !s.h('appeso') && 'appendi',
  'pane>guardia.timbro': s => s.h('mollica_fatta') ? 'timbro.fatto' : s.h('voltato') ? 'timbro.premi' : 'timbro.guarda_mani',
  'modulo>crane': s => notte(s) ? s.h('m_nome') ? 'crane.modulo1' : s.h('m_timbro') ? 'crane.modulo2' : 'crane.modulo0' : 'crane2.modulo', 'citazione>crane': s => notte(s) ? 'citazione' : 'citazione2',
  'sabbia>pescatore': s => !s.volte('sabbia.pescatore') && 'sabbia.pescatore', 'sabbia>ismene': s => !s.volte('sabbia.ismene') && 'sabbia.ismene', 'sabbia>barnaby': s => !s.volte('sabbia.barnaby') && 'sabbia.barnaby', 'uovo>pescatore': 'uovo.pescatore', 'uovo>molo.barca': 'uovo.pescatore',
  'lettera_crane>hesper': s => !s.h('hesper_ok') && 'lettera.hesper', 'lettera_crane>grole': s => !s.h('grole_ok') && 'lettera.grole0', 'lettera_lowe>grole': s => !s.h('grole_ok') && 'lettera.grole', 'lettera_crane>ismene': lettere, 'lettera_lowe>ismene': lettere,
  'cappello>clotilde': s => s.s.atto === 3 && 'oca.cappello',
};
const unisci = {
  'inchiostro>mollica': 'x.inchiostra', 'inchiostro>penna': 'x.inchiostro_penna', 'inchiostro>modulo': 'x.inchiostro_dita', 'mollica>modulo': 'x.mollica_asciutta', 'penna>modulo': scrivi, 'timbro>modulo': s => s.h('m_timbro') ? 'x.gia_timbro' : fatto(s, 'x.timbra', 'm_nome'),
  'martelletto>campana': suona, 'martelletto>campana_crepata': 'crepata.presto',
};
// ---- margini del taccuino: quando si apre e quando è risolto
const A = (id, se, fatto) => ({ id, se, fatto });
const aiuti = [
  A('oca', s => notte(s) && s.s.visti.giardino, s => s.h('dentro')), A('convoca', s => s.h('dentro'), s => s.h('oca') || !notte(s)), A('timbro', s => notte(s) && (s.h('chiunque') || s.h('convocare')), s => s.volte('x.inchiostra')),
  A('campana', s => notte(s) && s.s.visti.torre, s => s.h('campana_tua')), A('suono', s => notte(s) && s.s.visti.torre, s => s.h('suono')), A('registro', s => notte(s) && s.s.visti.vicolo, s => s.h('registro')),
  A('ritratto', s => notte(s) && s.h('parete_vista'), s => s.h('lista')), A('tela', s => s.h('lista'), s => s.h('tela_avuta')), A('cappello', s => s.h('lista'), s => s.h('lampada_nuova')), A('azzurro', s => s.h('lista'), s => s.h('q_azzurro') || s.ha('azzurro')), A('posa', s => s.h('lista'), s => s.h('posa')),
  A('appendi', s => s.h('quadro_fatto'), s => s.h('appeso')), A('strillo', s => s.h('appeso'), s => s.h('denuncia')), A('torna', s => notte(s) && s.h('partito'), s => !notte(s)),
  A('tesoro', s => dì(s), s => s.h('polvere') && s.h('sabbia_presa') && s.h('hesper_strana') && s.h('crane_strano') && s.h('grole_strano')), A('barca', s => dì(s) && s.h('sabbia_presa'), s => s.h('barca')), A('uovo', s => dì(s) && s.h('uovo_sai'), s => s.h('uovo_fatto')), A('faro', s => dì(s) && s.s.visti.faro, s => s.h('brindisi') && s.h('bicchiere_preso')),
  A('maestri', s => dì(s), s => s.h('registro_rubato')), A('crane', s => dì(s) && s.h('crane_strano'), s => s.h('crane_ok')), A('lettere', s => dì(s) && s.h('crane_ok'), s => s.h('grole_ok')), A('carta', s => dì(s) && s.h('hesper_ok'), s => s.h('carta')), A('accusa', s => dì(s) && s.h('carta'), s => s.h('colpevole')), A('padre', s => s.h('colpevole'), s => s.h('serratura_sai') && s.s.atto > 2),
  A('palazzo', s => s.s.atto === 3 && !s.h('in_cella'), s => s.h('dentro_palazzo')), A('sala', s => s.s.visti.finch_sala, s => s.s.visti.finch_galleria), A('serratura', s => s.s.visti.finch_galleria, s => s.h('studio')), A('forziere', s => s.h('studio'), s => s.h('forziere')), A('cella', s => s.h('in_cella'), s => s.h('libero')),
  A('cinque', s => s.s.atto === 4, pronti), A('prove', s => s.s.atto === 4, s => s.h('cerimonia')), A('duello', s => s.h('cerimonia'), s => s.h('finita')),
];
export const gioco = {
  testi: [atto1, atto2, atto3, atto4, sguardi, comuni], reazioni: leggiReazioni(reazioni), alias: { osric: 'maestro1', cornelia: 'maestro2', dunstan: 'maestro3', agatha: 'maestro4' }, nomi, scene, parla, menu, usa, guarda, con, unisci, aiuti,
  inizio: { scena: 'gilda', inv: ['chiave'], b: 'intro' }, compagna: 'clotilde', segue: s => s.h('oca') && !s.h('dentro_palazzo') || s.s.atto === 4 || s.s.atto === 5,
  dopo: { chiusura: { b: 'cucchiaio.menu', menu: 'cucchiaio' } }, giorno: s => s.s.atto === 2 || s.s.atto === 4,
  mappa: s => s.s.atto < 3,
  guardaOgg: { modulo: s => s.h('m_nome') ? 'i.modulo1' : s.h('m_timbro') ? 'i.modulo2' : 'i.modulo0' },
  passa: {
    'mercato.a_piazza': s => !s.h('colpevole') ? 'palazzo.presto' : !s.h('serratura_sai') ? 'palazzo.padre' : 'palazzo.arrivo', 'finch_cucina.a_finch_sala': s => !s.h('vassoio') && 'cucina.fuori',
    'finch_sala.a_finch_galleria': s => !s.h('coppia_hesper') ? 'sala.no_grole' : !s.h('coppia_crane') && 'sala.no_finch',
  },
  atti: {
    2: s => { s.s.inv = ['martelletto', 'campana', 'cappello', 'penna', 'inchiostro', 'timbro', ...(s.ha('chiave') ? ['chiave'] : [])]; delete s.s.f.m_nome; delete s.s.f.m_timbro; },
    3: s => { s.s.inv = s.s.inv.filter(o => ['martelletto', 'cappello', 'chiave'].includes(o)); },
  },
};
