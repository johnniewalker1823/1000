// La montagna di vetro: luoghi, condizioni, enigmi, dialoghi. Niente disegno, niente battute (quelle stanno in testi/).
// Leggi delle fiabe, sempre le stesse: la gentilezza torna indietro · chi mangia alla tavola di un altro gli deve qualcosa · il nome vero comanda · la terza volta è diversa · le promesse si mantengono.
import { castello, regno, oltreponte, strada, montagna, ritorno, morti, sguardi, comuni, reazioni, nomi } from './testi.js';
import { leggi, leggiReazioni } from './racconto.js';

const v = (b, se, o = {}) => ({ b, ...(se ? { se } : {}), ...o }), R = { resta: 1 }, F = b => ({ b, resta: 1, fine: 1 }), m = (...voci) => ({ voci });
const h = k => s => s.h(k), no = k => s => !s.h(k), T = nomi.COSE, tutte = (sc, ...meno) => Object.keys(T[sc]).filter(k => !meno.includes(k)), at = n => s => s.s.atto === n, sera = at(4);
const chiavi = s => ['scudo', 'scarpe', 'chiave'].filter(k => s.ha(k)).length, elena = s => s.eroe === 'elena', qui = (s, a) => s.s.scena === a;
const amico = s => s.h('brom_amico') || s.h('scudo_formaggio'), ferri = s => s.h('ferri_asino') || s.h('ferri_stalla'), fuoco = s => s.h('strega_pane') || s.h('brace_rubata');
const altroIn = (s, a) => s.s.altro?.scena === a;
// ---- luoghi
const scene = {
  trono: {
    chi: s => sera(s) ? ['re', s.h('strega_arriva') ? 'strega' : 'morgana_3', ...(s.h('ottone_ok') ? ['ottone'] : [])] : ['re', ['morgana', 'morgana_2', 'morgana_3', 'morgana_3'][chiavi(s)], ...(s.s.visti.cortile ? [] : ['ottone'])],
    uscite: { a_cortile: 'cortile' }, vista: s => ({ sera: sera(s), festa: sera(s) }), entra: [['trono4.entra', sera]],
  },
  cortile: { chi: s => sera(s) ? [] : chiavi(s) > 1 ? ['guardia'] : ['guardia', 'ottone'], cose: s => tutte('cortile', ...(s.h('ferri_stalla') ? ['ferri'] : []), ...(sera(s) || chiavi(s) > 1 ? ['carro'] : [])), uscite: { a_trono: 'trono', a_torre: 'torre', a_villaggio: 'villaggio' }, vista: s => ({ sera: sera(s), ferri: !s.h('ferri_stalla') }), entra: [['cortile4.entra', sera]] },
  torre: { chi: [], cose: s => tutte('torre', ...(s.h('scaglia2') ? ['scaglia'] : [])), uscite: { a_cortile: 'cortile' }, vista: s => ({ sera: sera(s), scaglia: !s.h('scaglia2') }) },
  villaggio: {
    chi: s => sera(s) ? ['fornaia', 'bimbo', 'mugnaia', ...(s.h('dentro') ? [] : ['guardia']), ...(amico(s) ? ['gigante'] : [])] : ['fornaia', 'bimbo'], cose: s => tutte('villaggio', ...(sera(s) && !s.h('dentro_pane') ? [] : ['carro'])),
    uscite: s => sera(s) ? { a_cortile: 'cortile' } : { a_cortile: 'cortile', a_mulino: 'mulino', a_bosco: 'bosco', a_ponte: 'ponte' }, vista: s => ({ sera: sera(s), forno: s.h('forno') || sera(s) ? 'acceso' : 'spento', carro: sera(s) && !s.h('dentro_pane') }), entra: [['villaggio.entra', at(1)]],
  },
  mulino: { chi: ['mugnaia', 'asino'], uscite: { a_villaggio: 'villaggio', a_lago: 'lago' }, vista: s => ({ ruota: s.h('fonte') ? 'gira' : 'ferma' }), entra: [['mulino.entra', no('fonte')], ['mulino.entra2', h('fonte')]] },
  bosco: { chi: ['volpe'], uscite: s => ({ a_villaggio: 'villaggio', a_lago: 'lago', ...(s.h('sentiero') ? { a_strega: 'strega' } : {}) }), vista: s => ({ trappola: s.h('volpe_libera') ? 'aperta' : 'chiusa', sentiero: s.h('sentiero') }), entra: [['bosco.entra']] },
  strega: { chi: ['strega'], uscite: { a_bosco: 'bosco' } },
  lago: { chi: s => [...(s.h('fonte') ? ['fata'] : []), ...(s.h('promessa') ? ['rana'] : [])], uscite: { a_bosco: 'bosco', a_mulino: 'mulino' }, vista: s => ({ fonte: s.h('fonte') ? 'limpida' : 'bolle' }), entra: [['lago.entra', no('fonte')], ['lago.entra2', h('fonte')]] },
  ponte: { chi: s => s.h('ponte_nome') || s.h('ponte_spada') ? ['vecchio_2'] : ['vecchio'], uscite: { a_villaggio: 'villaggio', a_palude: 'palude', a_fucina: 'fucina' }, entra: [['ponte.entra']] },
  palude: { chi: s => s.h('promesso') ? [] : ['rana'], uscite: { a_ponte: 'ponte', a_riva: 'riva' }, entra: [['palude.entra']] },
  riva: { chi: s => s.h('chiave_forza') ? [] : ['sirena1', 'sirena2', 'sirena3'], cose: s => tutte('riva', ...(s.h('conchiglia') ? ['conchiglia'] : [])), uscite: { a_palude: 'palude' }, vista: s => ({ conchiglia: !s.h('conchiglia') }) },
  fucina: { chi: ['nano'], cose: s => tutte('fucina', ...(s.ha('tenaglie') ? ['tenaglie'] : []), ...(s.h('scarpe_vino') ? ['scarpe_ottone'] : [])), uscite: { a_ponte: 'ponte', a_gigante: 'gigante' }, vista: s => ({ fuoco: s.h('brace_data') ? 'acceso' : 'spento', scarpe: !s.h('scarpe_vino') }), entra: [['fucina.entra']] },
  gigante: { chi: s => s.h('gigante_dorme') ? ['gigante_2'] : ['gigante'], cose: s => tutte('gigante', ...(s.ha('scudo') ? ['scudo'] : [])), uscite: { a_fucina: 'fucina', a_passo: 'passo' }, vista: s => ({ scudo: !s.ha('scudo'), arpa: s.h('arpa') ? 'intera' : 'rotta' }) },
  passo: { chi: s => ['tobia', ...(s.h('volpe_libera') ? ['volpe'] : []), ...(s.h('pino') ? [] : ['aquila'])], cose: s => tutte('passo', ...(s.h('aquilotto') || s.h('pino') ? ['aquilotto'] : []), ...(s.h('scaglia3') ? ['scaglia'] : []), ...(s.h('pino') ? ['nido'] : [])), uscite: { a_mare: 'mare' }, vista: s => ({ pino: s.h('pino') ? 'caduto' : 'ritto', aquilotto: !s.h('aquilotto') && !s.h('pino'), scaglia: !s.h('scaglia3') }) },
  mare: { chi: s => s.h('chiave_pettine') ? ['sirena3'] : [], cose: s => tutte('mare', ...(s.h('vela') ? ['vela'] : [])), uscite: { a_vetro: 'vetro' }, vista: s => ({ barca: s.h('barca') ? 'sana' : 'rotta', vela: !s.h('vela') }), entra: [['mare.entra']] },
  vetro: { chi: s => s.h('ottone_ok') ? ['ottone_2'] : ['ottone'], entra: [['vetro.entra']] },
  cengia: { chi: [], cose: s => tutte('cengia', ...(s.h('gradini') ? [] : ['gradini'])), uscite: s => s.h('gradini') ? { a_camino: 'camino' } : {}, vista: s => ({ prisma: s.s.k?.length && s.s.menu === 'prisma' ? s.s.k.at(-1) : s.h('porta_vetro') ? 'azzurro' : 'spento', gradini: s.h('gradini') }) },
  camera: { chi: [], cose: s => tutte('camera', ...(s.h('porta_vetro') ? ['porta'] : [])), uscite: s => s.h('porta_vetro') ? { a_tesoro: 'tesoro' } : {}, vista: s => ({ porta: s.h('porta_vetro') ? 'aperta' : 'chiusa' }) },
  tesoro: { chi: [], uscite: { a_camera: 'camera', a_cuore: 'cuore' }, vista: s => ({ bilancia: s.h('gradini') ? 'giu' : 'su' }), entra: [['tesoro.entra']] },
  cuore: { chi: s => [...(s.h('sconfitto') ? [] : [s.h('testa') || !elena(s) ? 'drago_2' : 'drago']), ...(altroIn(s, 'cuore') ? [elena(s) ? 'rolando' : 'elena'] : [])], uscite: s => elena(s) ? { a_tesoro: 'tesoro' } : {}, vista: s => ({ colonna: s.h('sconfitto') ? 'caduta' : 'intera', drago: s.h('sconfitto') ? 'via' : 'presente' }), entra: [['cuore.entra', elena]] },
  camino: { chi: [], uscite: { a_cengia: 'cengia', a_cuore: 'cuore' }, vista: s => ({ catena: s.h('libero') ? 'spezzata' : 'tesa' }), entra: [['camino.entra'], ['camino.entra2']] },
};
// quello che succede arrivando, ogni volta
const arrivo = {
  riva: s => s.h('sirene_zitte') || s.h('chiave_forza') ? null : s.ha('cera') ? { b: s.volte('riva.entra') ? 'sirene.cera' : ['riva.entra', 'sirene.cera'] } : { b: s.volte('riva.entra') ? 'canto.ancora' : 'riva.entra', menu: 'canto' },
  gigante: s => s.h('ospite') || s.h('gigante_dorme') ? null : { b: [...(s.volte('gigante.entra') ? [] : ['gigante.entra']), 'odore.menu'], menu: 'odore' },
};
// ---- parlare
const parla = {
  re: s => sera(s) ? s.h('strega_arriva') ? 're5.ciao' : s.h('riconosciuta') ? corte2 : s.h('re_sveglio') ? { b: 'corte.apre', menu: 'corte1' } : 're4.ciao' : { b: 're.ciao', menu: 're' },
  morgana: s => sera(s) ? s.h('riconosciuta') ? corte2 : 'morgana4.ciao' : { b: 'morgana.ciao', menu: 'morgana' },
  ottone: s => sera(s) ? 'ottone4.ciao' : s.s.atto === 2 ? s.h('ottone_ok') ? 'ottone3.ciao' : { b: 'ottone2.ciao', menu: 'ottone2' } : { b: 'ottone.ciao', menu: 'ottone' },
  guardia: s => sera(s) ? { b: 'guardia4.ciao', menu: 'guardia4' } : { b: 'guardia.ciao', menu: 'guardia' },
  fornaia: s => sera(s) ? { b: 'fornaia4.ciao', menu: 'fornaia4' } : { b: s.h('forno') ? 'fornaia2.ciao' : 'fornaia.ciao', menu: 'fornaia' },
  bimbo: s => sera(s) ? 'bimbo4.ciao' : { b: 'bimbo.ciao', menu: 'bimbo' }, mugnaia: s => sera(s) ? s.h('ponte_nome') ? 'mugnaia4.ciao' : 'mugnaia4b.ciao' : { b: 'mugnaia.ciao', menu: 'mugnaia' },
  asino: s => s.h('mela_data') ? 'asino.amico' : 'asino.ciao', volpe: s => s.s.atto === 2 ? { b: s.h('volpe_fascia') && !s.h('nastro_reso') ? ['volpe3.ciao', 'volpe3.nastro'] : 'volpe3.ciao', menu: 'volpe3' } : s.h('volpe_libera') ? { b: 'volpe2.ciao', menu: 'volpe2' } : 'volpe.ciao',
  strega: s => sera(s) ? 're5.ciao' : { b: s.h('strega_pane') ? 'strega2.ciao' : s.h('brace_rubata') ? 'strega3.ciao' : 'strega.ciao', menu: 'strega' },
  vecchio: s => s.h('ponte_nome') ? 'vecchio2.ciao' : s.h('ponte_spada') ? 'vecchio3.ciao' : s.h('ponte_ok') ? { b: 'vecchio4.ciao', menu: 'vecchio4' } : { b: 'vecchio.ciao', menu: 'vecchio' },
  rana: s => qui(s, 'lago') ? 'rana2.ciao' : { b: 'rana.ciao', menu: 'rana' }, fata: { b: 'fata.ciao', menu: 'fata' },
  nano: s => s.h('nano_dorme') ? 'nano.dorme' : { b: s.h('brace_data') ? 'nano2.ciao' : 'nano.ciao', menu: 'nano' },
  gigante: s => sera(s) ? { b: 'gigante5.ciao', menu: 'gigante5' } : s.h('gigante_dorme') ? 'gigante.dorme' : { b: s.h('arpa') ? 'gigante2.ciao' : s.h('scudo_formaggio') ? 'gigante3.ciao' : s.h('scudo_spada') ? 'gigante4.ciao' : 'gigante.ciao', menu: 'gigante' },
  ...Object.fromEntries(['sirena1', 'sirena2', 'sirena3'].map(k => [k, s => sirene(s, k)])),
  tobia: s => ({ b: s.h('tobia_ok') ? 'tobia2.ciao' : 'tobia.ciao', menu: 'tobia' }), aquila: s => s.h('aquila') ? 'aquila2.ciao' : 'aquila.ciao',
  drago: s => s.h('nome') ? 'drago2.ciao' : { b: 'drago.ciao', menu: 'drago' }, elena: s => ({ b: 'elena4.ciao', menu: 'elena4' }), rolando: 'fessura.menu_e',
};
const corte2 = { b: 'corte2.ciao', menu: 'corte2' };
const sirene = (s, k) => s.s.atto === 2 ? { b: 'perla.ciao', menu: 'perla' } : s.h('chiave_conchiglia') ? 'sirene.dormono' : !s.h('sirene_zitte') ? s.ha('cera') ? { b: 'sirene.cera', menu: 'sirene' } : { b: 'canto.ancora', menu: 'canto' } : s.h('chiave_pettine') ? { b: 'sirene.dopo', menu: 'sirene' } : { b: 'sirene.ciao', menu: 'sirene' };
const conta = (n, lista, giusto, bene, male) => ({ poi: s => { const k = s.s.k; if (k.length < n) return lista(k.length); const ok = k.join() === giusto; s.s.k = []; return ok ? bene : male; } });
const segna = x => ({ fa: s => { (s.s.k ??= []).push(x); } });
const colore = x => ({ b: 'prisma.' + x, resta: 1, ...segna(x), ...conta(3, () => 'prisma', 'rosso,oro,azzurro', { b: 'prisma.apre', menu: null }, { b: 'prisma.sbaglia', menu: null }) });
const nome = (i, x) => ({ b: `nome${i}.${x}`, resta: 1, ...segna(x), ...conta(3, n => 'nome' + (n + 1), 've,spe,ro', { b: 'nome.giusto', menu: null }, { b: 'nome.sbaglio', menu: null }) }), nomeVia = { b: 'nome.lascia', resta: 1, fa: s => { s.s.k = []; }, poi: null };
const chiude = s => ({ b: ['fine.fischio', s.h('libero') ? 'fine.fischio_libero' : 'fine.fischio_solo', 'fine.regno', s.punti_() >= 200 ? 'fine.pieno' : s.h('libero') ? 'fine.liberato' : 'fine.sconfitto'], menu: null });
const c3 = s => ({ b: s.h('libero') ? 'corte3.libero' : 'corte3.sconfitto', menu: 'corte3' });
const menu = {
  vino: m(F('vino.bevi'), F('vino.via')),
  re: m(v('re.notte'), v('re.regno'), v('re.regina'), v('re.buio'), v('re.sonno'), F('re.via')), morgana: m(v('morgana.vino'), v('morgana.manica'), v('morgana.monte'), v('morgana.trono'), F('morgana.via')),
  ottone: m(v('ottone.piano'), v('ottone.drago'), v('ottone.elena'), v('ottone.vasca', s => qui(s, 'cortile')), F('ottone.via')), guardia: m(v('guardia.notte'), v('guardia.ferri', s => !ferri(s) && (s.h('patto_nano') || s.volte('g.cortile.ferri') || s.volte('ferri.chiedi') || s.volte('ferri.mani'))), v('guardia.vecchio'), F('guardia.via')),
  fornaia: m(v('fornaia.pane', no('forno')), v('fornaia.strega'), v('fornaia.elena'), v('fornaia.altro', s => s.h('forno') && !s.ha('pane'), R), F('fornaia.via')), bimbo: m(v('bimbo.indovinello'), v('bimbo.lumi'), v('bimbo.strega'), F('bimbo.via')),
  mugnaia: m(v('mugnaia.farina', s => s.h('fonte') && !s.h('farina')), v('mugnaia.ruota', no('fonte')), v('mugnaia.api'), v('mugnaia.asino'), v('mugnaia.ponte'), v('mugnaia.fame'), v('mugnaia.lana', no('sentiero')), F('mugnaia.via')),
  arnie: m(v('arnie.notizie', h('api_sai'), { fine: 1 }), v('arnie.mano', null, R), F('arnie.lascia')), volpe2: m(v('volpe.strada', no('sentiero')), v('volpe.strega'), v('volpe.aiuto'), F('volpe.via')),
  bussa: m(v('bussa.una', null, R), v('bussa.due', null, R), F('bussa.tre'), v('bussa.calcio', null, R), F('bussa.lascia')),
  strega: m(v('strega.fuoco', s => !fuoco(s)), v('strega.regola'), v('strega.dama', h('conti')), v('strega.drago'), v('strega.gigante', no('ospite')), F('strega.via')), forno: m(v('forno.mano', null, R), v('forno.sporgi', null, R), F('forno.lascia')),
  fata: m(v('fata.drago'), v('fata.regina'), v('fata.rana', no('promessa')), F('fata.via')),
  vecchio: m({ b: 'vecchio.gioco', resta: 1, poi: 'ind1' }, v('vecchio.chi'), v('vecchio.nome', h('anselmo'), { fine: 1 }), F('vecchio.via')), vecchio4: m(v('vecchio4.nome', h('anselmo'), { fine: 1 }), F('vecchio4.via')),
  ind1: m({ b: 'ind1.strada', resta: 1 }, { b: 'ind1.fiume', resta: 1, poi: 'ind2' }, { b: 'ind1.vento', resta: 1 }, F('ind.lascia')), ind2: m({ b: 'ind2.fame', resta: 1 }, { b: 'ind2.debito', resta: 1 }, { b: 'ind2.buca', resta: 1, poi: 'ind3' }, F('ind.lascia')), ind3: m({ b: 'ind3.uomo', resta: 1 }, v('ind3.nome', h('indovinello'), { fine: 1 }), { b: 'ind3.uovo', resta: 1 }, F('ind.lascia')),
  rana: m({ b: 'rana.pettine', resta: 1, poi: 'patto' }, v('rana.lago'), F('rana.via')), patto: m(F('patto.si'), F('patto.vediamo'), v('patto.regina'), F('patto.no')), lumi: m(v('lumi.balla', null, R), v('lumi.chiama', null, R), F('lumi.fermo'), F('lumi.lascia')),
  canto: m(v('canto.ascolta', null, R), F('canto.orecchie')),
  sirene: m(v('sirene.chiave', s => !s.ha('chiave')), v('sirene.perla', no('chiave_pettine')), v('sirene.voi'), { b: 'sirene.canta', se: s => s.ha('conchiglia') && !s.h('conchiglia_piena') && s.h('specchio_sai') && !s.ha('chiave'), fine: 1 }, v('sirene.capello', s => s.h('chiave_pettine') && s.h('arpa_sai') && !s.h('capello') && !s.h('arpa')), { b: 'sirene.prendi', se: s => !s.ha('chiave') && s.h('chiave_prezzo'), volte: 2, poi: s => s.h('chiave_forza') ? null : 'sirene' }, F('sirene.via')),
  nano: m(v('nano.scarpe', s => !s.ha('scarpe')), v('nano.ferro', s => s.h('patto_nano') && !s.h('ferri_dati')), v('nano.fuoco', s => s.h('patto_nano') && !s.h('brace_data')), v('nano.ottone', s => !s.h('scarpe_vino')), v('nano.tenaglie', s => !s.ha('tenaglie')), v('nano.drago'), F('nano.via')),
  odore: m(F('odore.ospite'), v('odore.nascondi', null, R), v('odore.spada', null, R), F('odore.fuggi')), gigante: m(v('gigante.scudo', s => !s.ha('scudo')), v('gigante.arpa', no('arpa')), { b: 'gigante.sfida', se: s => !s.ha('scudo'), poi: 'sfida' }, v('gigante.solo'), v('gigante.drago'), F('gigante.via')), sfida: m(v('sfida.sasso', null, R), v('sfida.formaggio', s => s.ha('formaggio'), { fine: 1 }), F('sfida.lascia')),
  tobia: m(v('tobia.principe'), v('tobia.mantello', no('tobia_ok')), v('tobia.onda'), { b: 'tobia.siedo', volte: 2 }, F('tobia.via')), volpe3: m(v('volpe3.neve'), F('volpe3.via')), perla: m(F('perla.barca'), v('perla.onde'), F('perla.via')),
  onda1: m({ b: 'onda1.fianco', resta: 1 }, { b: 'onda1.taglia', resta: 1, poi: 'onda2' }, F('onda.lascia')), onda2: m({ b: 'onda2.taglia', resta: 1, poi: 'onda3' }, { b: 'onda2.scappa', resta: 1 }), onda3: m({ b: 'onda3.taglia', resta: 1 }, F('onda3.giu'), { b: 'onda3.scappa', resta: 1 }),
  ottone2: m(v('ottone2.ponte'), v('ottone2.terza'), { b: 'ottone2.aiuta', fine: 1 }, F('ottone2.via')),
  salita1: m({ b: 'salita1.sinistra', resta: 1 }, { b: 'salita1.destra', resta: 1, poi: 'salita2' }, { b: 'salita1.sotto', resta: 1 }, F('salita.lascia')), salita2: m({ b: 'salita2.sinistra', resta: 1, poi: 'salita3' }, { b: 'salita2.destra', resta: 1 }, { b: 'salita2.scarpe', resta: 1 }, F('salita.lascia')), salita3: m({ b: 'salita3.sinistra', resta: 1 }, { b: 'salita3.destra', resta: 1 }, { b: 'salita3.sotto', resta: 1, poi: { b: 'atto3.apre', menu: null } }, F('salita.lascia')),
  fe: m(v('fe.porta', no('porta_vetro')), v('fe.ordine', s => s.h('porta_letta') && s.h('prisma_detto') && !s.h('porta_vetro')), v('fe.fuori', no('gradini')), v('fe.bilancia', s => s.h('bilancia_letta') && !s.h('gradini')), { b: 'fe.nome', volte: 2, se: no('nome') }, v('fe.catena', h('giuramento')), F('fe.via')),
  fr: m(v('fr.come'), v('fr.prisma', no('porta_vetro')), v('fr.ordine', s => s.h('porta_letta') && s.h('prisma_detto') && !s.h('porta_vetro')), v('fr.strada', no('gradini')), v('fr.nastro', s => s.ha('nastro')), v('fr.scaglie', s => ['scaglia1', 'scaglia2', 'scaglia3'].some(k => s.ha(k))), F('fr.via')),
  prisma: m(colore('azzurro'), colore('rosso'), colore('oro'), { b: 'prisma.lascia', resta: 1, fa: s => { s.s.k = []; }, poi: null }),
  drago: m(v('drago.perche'), v('drago.chi', h('drago_perche')), v('drago.mamma'), v('drago.canta', s => s.h('ninna') || s.volte('drago.mamma')), { b: 'drago.nome', resta: 1, se: s => s.h('nome_legge') || s.h('giuramento') || s.h('nome_sai') || s.h('testa'), fa: s => { s.s.k = []; }, poi: 'nome1' }, F('drago.via')),
  nome1: m(nome(1, 'ful'), nome(1, 've'), nome(1, 'au'), nomeVia), nome2: m(nome(2, 'go'), nome(2, 're'), nome(2, 'spe'), nomeVia), nome3: m(nome(3, 'ro'), nome(3, 'r'), nome(3, 'lio'), nomeVia),
  scendi: m({ b: 'scendi.combatti', resta: 1, fa: s => { s.s.altro.scena = 'cuore'; }, poi: 'lotta1' }, F('scendi.no')),
  lotta1: m({ b: 'lotta1.spada', resta: 1 }, { b: 'lotta1.scudo', resta: 1, poi: 'lotta2' }, { b: 'lotta1.parla', resta: 1 }), lotta2: m({ b: 'lotta2.scudo', resta: 1 }, { b: 'lotta2.spada', resta: 1 }, { b: 'lotta2.salta', resta: 1, poi: 'lotta3' }), lotta3: m({ b: 'lotta3.scudo', resta: 1 }, { b: 'lotta3.colonna', resta: 1, poi: { b: ['atto4.sconfitto', 'atto4.apre'], menu: null } }, { b: 'lotta3.spada', resta: 1 }),
  elena4: m(v('elena4.porta', no('dentro')), v('elena4.prove', no('pagina')), v('elena4.re', no('re_sveglio')), { b: 'elena4.canta', se: s => qui(s, 'trono') && !s.h('re_sveglio'), poi: { b: 'corte.apre', menu: 'corte1' } }, v('elena4.dopo'), F('elena4.via')),
  fornaia4: m({ b: 'fornaia4.carro', se: no('dentro'), fine: 1 }, v('fornaia4.re'), F('fornaia4.via')), guardia4: m(v('guardia4.ordine'), v('guardia4.festa'), F('guardia4.via')), gigante5: m({ b: 'gigante5.porta', se: s => !s.h('dentro'), fine: 1 }, { b: ['gigante5.via'], se: h('brom_amico'), resta: 1, fine: 1 }, { b: ['gigante5b.via'], se: no('brom_amico'), resta: 1, fine: 1 }),
  corte1: m({ b: 'corte1.stelle', resta: 1 }, { b: 'corte1.fuoco', resta: 1 }, { b: 'corte1.cielo', poi: corte2 }, { b: 'corte1.pensa', resta: 1, fine: 1 }),
  corte2: m({ b: 'corte2.pagina', se: s => s.ha('pagina'), poi: c3 }, { b: 'corte2.sigillo', se: h('sigillo'), poi: c3 }, v('corte2.manica', h('manica')), { b: 'corte2.lascia', resta: 1, fine: 1 }),
  corte3: m({ b: 'corte3.spada', resta: 1 }, { b: 'corte3.scudo', poi: chiude }, { b: 'corte3.debito', se: h('debito'), poi: chiude }, { b: 'corte3.parla', resta: 1 }),
};
// ---- mettere le mani sulle cose
const scaglia = n => s => elena(s) ? s.h('s_' + n) ? s.h('nome_sai') ? 's_nome' : 's_gia' : { b: ['ve', 'spe', 'ro'].every(k => k === n || s.h('s_' + k)) ? ['s_' + n, 's_tutte'] : 's_' + n } : null;
const fessura = s => !s.h('contatto') ? elena(s) ? 'fessura.primo_e' : 'fessura.primo_r' : elena(s) ? { b: 'fessura.menu_e', menu: 'fe' } : { b: 'fessura.menu_r', menu: 'fr' };
const usa = {
  asino: s => s.h('mela_data') ? 'asino.amico' : 'asino.usa', 'trono.corvo': s => sera(s) ? 'corvo4.usa' : 'corvo.usa', 'cortile.pozzo': 'pozzo.usa', 'cortile.ferri': s => ferri(s) ? 'ferri.basta' : s.h('ferri_permesso') ? 'ferri.mani' : 'ferri.chiedi',
  'torre.scaglia': 'scaglia2.prendi', 'torre.diario': 'diario.usa', 'torre.carillon': s => sera(s) ? 'carillon4.usa' : 'carillon.usa', 'torre.letto': 'letto.usa', 'villaggio.portone': s => sera(s) && !s.h('dentro') ? 'portone4.bussa' : null,
  'mulino.melo': s => s.ha('mela') ? 'melo.basta' : 'melo.prendi', 'mulino.macina': 'macina.usa', 'mulino.ruota': s => s.h('fonte') ? 'ruota.usa' : null, 'mulino.arnie': s => s.h('cera_notizie') || s.h('cera_fumo') ? 'arnie.basta' : { b: 'arnie.menu', menu: 'arnie' },
  'bosco.trappola': s => s.h('volpe_libera') ? null : 'volpe.mani', 'bosco.bivio': s => s.h('sentiero') ? 'bivio.basta' : 'bivio.usa', 'bosco.quercia': 'quercia.usa', 'bosco.alberi': 'alberi.usa',
  'strega.forno': s => fuoco(s) ? 'forno.basta' : { b: 'forno.menu', menu: 'forno' }, 'strega.tavola': 'zuppa.usa', 'strega.conti': 'conti.usa', 'lago.fonte': s => s.h('fonte') ? 'fonte.bevi' : 'fonte.usa',
  'ponte.fiume': 'fiume.usa', 'palude.fango': 'fango.usa', 'palude.fuochi': s => s.h('palude_ok') ? 'fuochi.usa' : { b: 'lumi.menu', menu: 'lumi' }, 'riva.conchiglia': 'conchiglia.prendi', 'riva.scogli': s => s.h('chiave_forza') ? 'sirene.sparite' : 'scogli.usa',
  'fucina.scarpe_ottone': s => s.h('nano_dorme') ? 'scarpe_ottone.prendi' : 'scarpe_ottone.usa', 'fucina.tenaglie': s => s.h('nano_dorme') ? 'pegno.dorme1' : s.h('pegno_sai') ? 'pegno.no' : 'tenaglie.prendi', 'fucina.maglio': s => s.h('nano_dorme') ? null : 'maglio.usa', 'fucina.focolare': s => s.h('brace_data') ? 'focolare.usa2' : 'focolare.usa',
  'gigante.scudo': s => s.h('gigante_dorme') ? 'scudo.dorme' : 'scudo.usa', 'gigante.pentola': 'pentola.usa', 'gigante.arpa': s => s.h('arpa') ? 'arpa.usa2' : 'arpa.usa', 'gigante.pietre': s => s.h('gigante_dorme') ? 'pietre.dorme' : s.h('sfida_sai') && !s.ha('scudo') ? { b: 'pietre.usa', menu: 'sfida' } : 'pietre.usa',
  'passo.neve': 'neve.usa', 'passo.ponte_rotto': 'ponte_rotto.usa', 'passo.aquilotto': 'aquilotto.usa', 'passo.scaglia': 'scaglia3.prendi', 'passo.pino': s => s.h('pino') ? oltre(s) : s.ha('aquilotto') ? 'aquila.rende' : s.h('aquila') ? oltre(s) : 'pino.usa', 'passo.nido': s => s.ha('aquilotto') ? 'aquila.rende' : s.h('aquila') ? oltre(s) : 'pino.usa',
  'mare.vela': 'vela.prendi', 'mare.barca': s => salpa(s), 'vetro.parete': { b: 'parete.usa', menu: 'salita1' }, 'vetro.porta': { b: 'parete.usa', menu: 'salita1' },
  'cengia.prisma': s => s.h('porta_vetro') ? 'prisma.fatto' : { b: 'prisma.menu', menu: 'prisma' }, 'cengia.fessura': fessura, 'camera.fessura': fessura, 'cengia.abisso': 'abisso.usa', 'camera.porta': 'porta_vetro.usa', 'camera.finestra': 'finestra_e.usa', 'camera.libri': 'libri_e.usa', 'camera.specchio': 'specchio_e.usa', 'camera.letto': 'letto_e.usa',
  'tesoro.bilancia': s => s.h('gradini') ? 'bilancia.fatta' : 'bilancia.usa', 'tesoro.coppe': s => s.volte('coppe.prendi') ? 'coppe.basta' : 'coppe.prendi', 'tesoro.monete': 'monete.usa', 'tesoro.corone': 'corone.usa', 'cuore.collare': s => s.h('nome') ? null : s.h('testa') ? 'collare.legge' : 'collare.testa', 'cuore.catena': 'catena_e.usa', 'cuore.colonna': 'colonna.usa',
  'camino.catena': s => s.h('nome') ? 'catena.adesso' : 'catena.mani', 'camino.anello': 'anello.usa', 'camino.scala': s => scende(s), 'camino.vuoto': 'vuoto.usa',
};
const scende = s => s.h('nome') ? 'scendi.nome' : { b: 'scendi.menu', menu: 'scendi' }, salpa = s => s.h('barca') ? { b: 'barca.parte', menu: 'onda1' } : 'barca.usa';
const reso = s => s.h('volpe_fascia') && !s.h('nastro_reso') ? ['volpe3.saluto', 'volpe3.nastro'] : [], oltre = s => s.h('pino') ? [...reso(s), 'pino.passa'] : s.h('aquila') ? [...reso(s), 'aquila2.ciao', 'aquila.vola'] : 'passo.fermo';
// ---- passare
const TIENE = ['spada', 'nastro', 'vino', 'scaglia1', 'scaglia2', 'scaglia3', 'pane', 'cera', 'fiala', 'scudo', 'scarpe', 'chiave', 'tenaglie'];
const passa = {
  'villaggio.a_cortile': s => sera(s) && !s.h('dentro') ? 'portone4.bussa' : null, 'bosco.a_strega': s => s.h('casa') ? null : { b: 'bussa.menu', menu: 'bussa' }, 'ponte.a_palude': s => s.h('ponte_ok') ? null : 'ponte.fermo', 'ponte.a_fucina': s => s.h('ponte_ok') ? null : 'ponte.fermo', 'palude.a_riva': s => s.h('palude_ok') ? null : { b: 'lumi.menu', menu: 'lumi' },
  'gigante.a_passo': s => {
    const P = s.volte('salita.pietre') ? [] : ['salita.pietre'], x = !s.ha('scudo') ? 'salita.scudo' : !s.ha('scarpe') ? 'salita.scarpe' : !s.ha('chiave') ? 'salita.chiave' : s.ha('rana') ? 'salita.rana' : null; if (x) return P.length ? P : x;
    const via = s.s.inv.filter(o => !TIENE.includes(o)); return { b: [...P, ...(s.ha('tenaglie') ? ['atto2.tenaglie'] : []), ...(via.length ? ['atto2.sacco'] : []), 'atto2.apre'], fa: via.map(o => '-' + o).join(' ') };
  },
  'passo.a_mare': oltre, 'mare.a_vetro': salpa, 'camino.a_cuore': scende,
};
// ---- oggetto su cosa o persona
const nanoPrende = b => s => s.h('nano_dorme') ? 'nano.dorme' : { b: s.h(b === 'ferri.nano' ? 'brace_data' : 'ferri_dati') && !s.ha('scarpe') ? [b, 'scarpe.giuste'] : b, fa: '!patto_nano' }, ferriN = nanoPrende('ferri.nano'), braceN = s => nanoPrende(s.h('strega_pane') ? 'brace.nano' : 'brace.nano2')(s);
const pegno = s => s.ha('tenaglie') ? null : s.h('nano_dorme') ? 'pegno.dorme0' : s.h('pegno_sai') ? 'pegno.dai' : null, torna = s => s.h('nano_dorme') ? 'pegno.dorme' : 'pegno.torna', arpa = s => s.h('gigante_dorme') || s.h('arpa') ? null : s.ha('scudo') ? 'arpa.ripara2' : 'arpa.ripara';
const formaggio = s => s.h('sfida_sai') && !s.ha('scudo') && !s.h('gigante_dorme') ? 'sfida.formaggio' : null, scudoSpada = s => s.ha('scudo') || s.h('gigante_dorme') ? null : s.volte('scudo.spada0') ? 'scudo.spada' : 'scudo.spada0', filo = s => s.h('sentiero') ? null : 'bivio.filo';
const fonte = b => s => s.h('fonte') ? 'fonte.basta' : b, casa = s => s.h('fonte') ? 'rana.casa' : 'rana.brodo', pane = b => s => s.h('strega_pane') || s.h('brace_rubata') ? null : b, corno = s => s.h('dentro') ? null : 'corno4';
const pettine = s => s.h('chiave_pettine') ? null : 'pettine.perla', aquilotto = s => 'aquila.rende', taglia = s => s.h('pino') ? null : s.h('aquila') ? 'pino.nido' : s.ha('aquilotto') ? 'pino.no' : 'pino.taglia', parete = { b: 'parete.usa', menu: 'salita1' };
const conca = s => s.ha('conchiglia') && s.h('conchiglia_piena') ? 'conchiglia.canto' : null;
const con = {
  'spada>cortile.ferri': s => ferri(s) ? 'ferri.basta' : s.h('ferri_permesso') ? 'ferri.leva' : 'ferri.chiedi', 'mela>asino': s => ferri(s) ? null : 'asino.mela', 'farina>fornaia': 'pane.fatto', 'farina>villaggio.forno': 'pane.fatto', 'brace>mulino.arnie': s => s.h('cera_notizie') || s.h('cera_fumo') ? 'arnie.basta' : 'arnie.fumo',
  'spada>volpe': s => s.h('volpe_libera') || s.s.atto > 1 ? null : 'volpe.libera', 'spada>bosco.trappola': s => s.h('volpe_libera') ? null : 'volpe.libera', 'nastro>volpe': s => s.h('volpe_libera') && !s.h('volpe_fascia') ? 'volpe.fascia' : null, 'gomitolo>bosco.bivio': filo, 'gomitolo>bosco.alberi': filo,
  'pane>strega': pane('pane.strega'), 'pane>strega.tavola': pane(['pane.tavola', 'pane.strega']), 'tenaglie>strega.forno': s => fuoco(s) ? 'forno.basta' : 'forno.ruba',
  'tenaglie>lago.fonte': fonte('fonte.tenaglie'), 'scudo>lago.fonte': fonte('fonte.scudo'), 'rana>lago.lago': casa, 'rana>lago.fonte': casa, 'rana>lago.canne': casa, 'rana>fata': casa,
  'pane>vecchio': s => s.volte('vecchio.dono') || s.h('ponte_spada') ? null : 'vecchio.dono', 'spada>vecchio': s => s.h('ponte_ok') ? null : 'vecchio.spada', 'pettine>sirena3': pettine, 'pettine>sirena1': 'pettine.altra', 'pettine>sirena2': 'pettine.altra', ...Object.fromEntries([1, 2, 3].map(i => ['conchiglia>sirena' + i, conca])),
  'conchiglia>riva.scogli': conca, 'spada>nano': pegno, 'spada>fucina.tenaglie': pegno, 'tenaglie>nano': torna, 'ferri>nano': ferriN, 'ferri>fucina.focolare': ferriN, 'ferri>fucina.incudine': ferriN, 'brace>nano': braceN, 'brace>fucina.focolare': braceN, 'vino>nano': 'vino.nano',
  'capello>gigante.arpa': arpa, 'capello>gigante': arpa, 'formaggio>gigante': formaggio, 'formaggio>gigante.pietre': formaggio, 'vino>gigante': 'vino.gigante', 'spada>gigante.scudo': scudoSpada, 'spada>gigante.pentola': scudoSpada, 'spada>gigante': s => s.ha('scudo') ? null : 'gigante.spada',
  'pane>tobia': s => s.h('tobia_ok') ? null : 'tobia.pane', 'aquilotto>aquila': aquilotto, 'aquilotto>passo.nido': aquilotto, 'aquilotto>passo.pino': aquilotto, 'spada>passo.pino': taglia, 'vela>mare.barca': 'barca.vela', 'cera>mare.barca': s => s.h('barca') ? null : s.h('toppa_vela') ? 'barca.cera' : 'barca.cera0', 'scudo>vetro.parete': parete, 'scarpe>vetro.parete': parete,
  'coppa>tesoro.bilancia': 'bilancia.coppa', 'nastro>tesoro.bilancia': s => s.h('gradini') ? 'bilancia.fatta' : 'bilancia.nastro', 'collana>tesoro.bilancia': s => s.h('gradini') ? 'bilancia.fatta' : 'bilancia.collana', 'spada>camino.catena': s => s.h('nome') ? ['catena.taglia', 'atto4.libero', 'atto4.apre'] : 'catena.no', 'spada>camino.anello': s => s.h('nome') ? ['catena.taglia', 'atto4.libero', 'atto4.apre'] : 'catena.no',
  'corno>guardia': s => sera(s) ? corno(s) : null, 'corno>villaggio.portone': corno, 'corno>villaggio.a_cortile': corno, 'spada>guardia': s => sera(s) ? 'guardia4.spada' : null, 'spada>villaggio.portone': s => sera(s) && !s.h('dentro') ? 'guardia4.spada' : null, 'spada>morgana': s => sera(s) ? 'morgana4.spada' : null,
};
for (const o of Object.keys(nomi.OGGETTI)) if (!['coppa', 'nastro', 'collana'].includes(o)) con[o + '>tesoro.bilancia'] = s => s.h('gradini') ? 'bilancia.fatta' : 'bilancia.altro';
// ---- prima di tutto il resto: chi dorme, le cose che passano nella crepa, il re che non c'è del tutto
const PICCOLI = ['nastro', 'scaglia1', 'scaglia2', 'scaglia3', 'collana', 'coppa', 'capello', 'pagina', 'fiala'];
function prima(s, verbo, q, o) {
  if (verbo !== 'con' || !q || !s.ha(o)) return; const k = s.s.scena + '.' + q.id;
  if (q.id === 'fessura') { if (!s.h('contatto')) return 'fessura.presto'; if (!PICCOLI.includes(o) || o === 'coppa') return 'fessura.grande'; s.s.inv = s.s.inv.filter(x => x !== o); s.s.altro.inv.push(o); return 'fessura.passa'; }
  if (q.p === 'nano' && s.h('nano_dorme') && !['spada', 'tenaglie'].includes(o)) return 'nano.dorme'; if (q.p === 'nano' && s.h('nano_dorme') && o === 'spada' && s.ha('tenaglie')) return 'nano.dorme';
  if (q.p === 'gigante' && s.h('gigante_dorme') && !sera(s)) return 'gigante.dorme'; if (/^sirena/.test(q.p || '') && qui(s, 'riva')) { if (s.h('chiave_conchiglia')) return 'sirene.dormono'; if (!s.h('sirene_zitte')) return sirene(s); if (o === 'conchiglia' && !s.h('conchiglia_piena')) return 'conchiglia.vuota'; }
  if (q.p === 're' && sera(s) && !s.h('re_sveglio')) return o === 'fiala' ? { b: ['re4.fiala', 'corte.apre'], menu: 'corte1' } : o === 'vino' ? 're4.vino' : 're4.assente'; if (q.p === 're' && s.h('riconosciuta') && o === 'pagina') return corte2;
}
// ---- guardare
const g = (k, ...L) => s => { for (const [f, b] of L) if (f(s)) return b; return k; }, dopo4 = s => sera(s) && !s.h('dentro');
const guarda = {
  re: g('g.re', [s => sera(s) && !s.h('re_sveglio'), 'g.re4'], [sera, 'g.re5']), morgana: g('g.morgana', [sera, 'g.morgana4']), ottone: g('g.ottone', [s => s.h('ottone_ok'), 'g.ottone3'], [at(2), 'g.ottone2']), guardia: g('g.guardia', [sera, 'g.guardia4']), volpe: g('g.volpe', [at(2), 'g.volpe3'], [h('volpe_libera'), 'g.volpe2']), vecchio: g('g.vecchio', [s => s.h('ponte_nome') || s.h('ponte_spada'), 'g.vecchio2']), rana: g('g.rana', [h('promessa'), 'g.rana2']), nano: g('g.nano', [h('nano_dorme'), 'g.nano2']),
  gigante: g('g.gigante', [sera, 'g.gigante5'], [h('gigante_dorme'), 'g.gigante2']), sirena3: g('g.sirena3', [h('chiave_pettine'), 'g.sirena3b']), tobia: g('g.tobia', [h('tobia_ok'), 'g.tobia2']), drago: g('g.drago', [h('testa'), 'g.drago2']),
  'trono.trono_regina': g('g.trono.trono_regina', [sera, 'g.trono.trono4']), 'villaggio.forno': g('g.villaggio.forno', [s => s.h('forno') || sera(s), 'g.villaggio.forno2']), 'villaggio.bando': g('g.villaggio.bando', [sera, 'g.villaggio.bando4']), 'villaggio.portone': g('g.villaggio.portone', [dopo4, 'g.villaggio.portone4']), 'mulino.ruota': g('g.mulino.ruota', [h('fonte'), 'g.mulino.ruota2']), 'mulino.canale': g('g.mulino.canale', [h('fonte'), 'g.mulino.canale2']),
  'bosco.trappola': g('g.bosco.trappola', [h('volpe_libera'), 'g.bosco.trappola2']), 'bosco.bivio': g('g.bosco.bivio', [h('sentiero'), 'g.bosco.bivio2']), 'lago.fonte': g('g.lago.fonte', [h('fonte'), 'g.lago.fonte2']), 'lago.lago': g('g.lago.lago', [h('fonte'), 'g.lago.lago2']), 'fucina.focolare': g('g.fucina.focolare', [h('brace_data'), 'g.fucina.focolare2']), 'gigante.arpa': g('g.gigante.arpa', [h('arpa'), 'g.gigante.arpa2']),
  'passo.pino': g('g.passo.pino', [h('pino'), 'g.passo.pino2']), 'mare.barca': g('g.mare.barca', [h('barca'), 'g.mare.barca2']), 'camera.porta': 'porta_vetro.legge', 'tesoro.bilancia': s => s.volte('g.tesoro.bilancia') ? 'bilancia.legge' : ['g.tesoro.bilancia', 'bilancia.legge'], 'cuore.collare': g('g.cuore.collare', [h('nome'), 'g.cuore.collare3'], [h('testa'), 'g.cuore.collare2']),
};
const guardaOgg = { vino: { b: 'i.vino', menu: 'vino' }, conchiglia: s => s.h('conchiglia_piena') ? 'i.conchiglia2' : 'i.conchiglia', scaglia1: scaglia('ve'), scaglia2: scaglia('spe'), scaglia3: scaglia('ro') };
// ---- oggetti fra loro
const unisci = { 'pane>formaggio': 'x.pane_formaggio', 'mela>formaggio': 'x.mela_formaggio', 'brace>cera': 'x.brace_cera', 'brace>pane': 'x.brace_pane', 'brace>vino': 'x.brace_vino', 'vela>cera': 'x.vela_cera', 'pettine>capello': 'x.pettine_capello', 'nastro>spada': 'x.nastro_spada', 'tenaglie>ferri': 'x.tenaglie_ferri' };
const O = Object.keys(nomi.OGGETTI); for (const [a, na, b, nb] of [['scaglia1', 've', 'scaglia2', 'spe'], ['scaglia1', 've', 'scaglia3', 'ro'], ['scaglia2', 'spe', 'scaglia3', 'ro']]) unisci[a + '>' + b] = s => elena(s) ? scaglia(s.h('s_' + na) ? nb : na)(s) : 'x.scaglie'; for (const o of O) { if (o !== 'rana') unisci['rana>' + o] ??= 'x.rana'; } for (const o of O) if (!['fiala', 'rana'].includes(o)) unisci['fiala>' + o] ??= 'x.fiala'; for (const o of O) if (!['fiala', 'rana', 'aquilotto'].includes(o)) unisci['aquilotto>' + o] ??= 'x.aquilotto';
// ---- i punti: per ogni cosa conta la via migliore che si è percorsa. In tutto 200
const PUNTI = [
  [['ponte_nome', 12], ['ponte_gioco', 9], ['ponte_spada', 4]], [['volpe_libera', 6]], [['volpe_fascia', 4]], [['sentiero_volpe', 5], ['sentiero_filo', 4]], [['casa', 2]], [['strega_pane', 10], ['brace_rubata', 4]], [['fonte', 8]], [['forno', 4]], [['promessa', 8]], [['cera_notizie', 5], ['cera_fumo', 3]], [['ferri_asino', 5], ['ferri_stalla', 3]],
  [['scarpe_giuste', 15], ['scarpe_vino', 6]], [['scudo_arpa', 15], ['scudo_formaggio', 11], ['scudo_vino', 7], ['scudo_spada', 4]], [['chiave_pettine', 15], ['chiave_conchiglia', 11], ['chiave_forza', 4]], [['palude_ok', 3]],
  [['tobia_ok', 5]], [['aquila', 8], ['pino', 4]], [['mare_perla', 8], ['mare_barca', 6]], [['ottone_ok', 6]], [['salita', 5]],
  [['contatto', 2]], [['porta_vetro', 5]], [['bil_nastro', 6], ['bil_collana', 4]], [['giuramento', 5]], [['libero', 16], ['sconfitto', 8]],
  [['dentro_brom', 5], ['dentro_corno', 4], ['dentro_pane', 4]], [['re_fiala', 4], ['re_canto', 3]], [['prova', 3]], [['morg_debito', 5], ['morg_scudo', 2]],
];
const punti = PUNTI.flatMap(P => P.map(([k, n], i) => [n, s => s.h(k) && !P.slice(0, i).some(([x]) => s.h(x))]));
// ---- i consigli di chi racconta: quando servono e quando non servono più
const uno = at(1), due = at(2), tre = at(3), A = (id, se, fatto) => ({ id, se, fatto });
const aiuti = [
  A('ponte', s => uno(s) && s.s.visti.ponte, h('ponte_ok')), A('volpe', s => uno(s) && s.s.visti.bosco, h('volpe_libera')), A('sentiero', s => uno(s) && s.s.visti.bosco, h('sentiero')), A('bussare', s => uno(s) && s.volte('bussa.menu'), h('casa')), A('mulino', s => uno(s) && (s.h('farina_sai') || s.h('fonte_sai')), h('forno')), A('fuoco', s => uno(s) && s.h('patto_nano') && !s.ha('scarpe'), fuoco), A('ferri', s => uno(s) && s.h('patto_nano') && !s.ha('scarpe'), ferri),
  A('scarpe', s => uno(s) && s.s.visti.fucina, s => s.ha('scarpe')), A('rana', s => uno(s) && s.s.visti.palude, h('promessa')), A('palude', s => uno(s) && s.s.visti.palude, h('palude_ok')), A('sirene', s => uno(s) && s.s.visti.riva, s => s.h('sirene_zitte') || s.h('chiave_forza')), A('chiave', s => uno(s) && s.h('sirene_zitte'), s => s.ha('chiave')), A('gigante', s => uno(s) && s.s.visti.gigante, s => s.h('ospite') || s.h('gigante_dorme')), A('scudo', s => uno(s) && s.h('ospite'), s => s.ha('scudo')), A('salita', s => uno(s) && s.h('pietre_lette'), () => false),
  A('passo', due, s => s.s.visti.mare), A('mare', s => due(s) && s.s.visti.mare, s => s.s.visti.vetro), A('vetro', s => due(s) && s.s.visti.vetro, h('salita')), A('porta_e', tre, h('porta_vetro')), A('bilancia', s => tre(s) && s.s.visti.tesoro, h('gradini')), A('drago', s => tre(s) && s.s.visti.cuore, h('nome')), A('lotta', s => tre(s) && s.volte('scendi.menu') > 0, h('nome')),
  A('entrare', sera, h('dentro')), A('re', s => sera(s) && s.volte('trono4.entra') > 0, h('re_sveglio')), A('corte', s => sera(s) && s.h('re_sveglio'), h('strega_arriva')),
];
export const gioco = {
  testi: [castello, regno, oltreponte, strada, montagna, ritorno, morti, sguardi, comuni], B: leggi([castello, regno, oltreponte, strada, montagna, ritorno, morti, sguardi, comuni]), alias: {}, nomi, inizio: { scena: 'trono', inv: [], b: 'intro' }, scene, arrivo, menu, parla, usa, guarda, guardaOgg, con, unisci, passa, prima, punti, aiuti, reazioni: leggiReazioni(reazioni), PUNTI,
  dopo: {}, compagna: 'elena', segue: s => s.s.atto === 4 && s.eroe === 'rolando', giorno: s => s.s.atto < 4, mappa: s => s.s.atto === 1,
  atti: {
    3: s => { s.s.altro = { scena: 'camera', da: '', inv: ['collana'] }; },
    4: s => { const a = s.s.altro; if (s.eroe !== 'rolando') s.scambia('rolando'); const b = s.s.altro; s.s.inv = [...s.s.inv, ...(b?.inv || []).filter(o => !s.ha(o))].filter(o => o !== 'coppa' || s.volte('coppe.prendi')); s.s.altro = null; s.s.k = []; },
  },
  finali: { pieno: { titolo: 'E vissero tutti felici e contenti', punti: 200 }, liberato: { titolo: 'La montagna di vetro' }, sconfitto: { titolo: 'Il drago della montagna' } },
};
gioco.conti = s => [['Punti', `${s.punti_()} su 200`], ['Finale', { pieno: 'quello in cui vennero tutti', liberato: 'il drago libero', sconfitto: 'il drago vinto' }[s.s.finito]], ['Passi falsi visti', `${Object.keys(s.s.morti || {}).length} su ${[...gioco.B.keys()].filter(k => k.startsWith('m_')).length}`], ['Consigli chiesti', Object.values(s.s.h).reduce((a, b) => a + b, 0)]];
