// Il mago di Pietralta: luoghi, condizioni, enigmi, dialoghi. Niente disegno, niente battute (quelle stanno in testi/).
// _m = 1326 (Bice) · _o = oggi (Tommaso) · _f = 2126 (Nives). Ciò che cambia prima si vede dopo: ogni «vista» guarda gli stessi fatti.
import { trama, medioevo, oggi, futuro, sguardi, comuni, reazioni, nomi } from './testi.js';
import { leggi, leggiReazioni, EROI } from './racconto.js';

const v = (b, se, o = {}) => ({ b, ...(se ? { se } : {}), ...o }), R = { resta: 1 }, F = b => ({ b, resta: 1, fine: 1 }), m = (...voci) => ({ voci });
const h = k => s => s.h(k), no = k => s => !s.h(k), T = nomi.COSE, tutte = (sc, ...meno) => Object.keys(T[sc]).filter(k => !meno.includes(k));
const da = n => s => s.s.atto >= n, se = (c, k) => c ? [k] : [];
const pieno = s => s.volte('oretta.pepe') > 0;
export const voti = s => 160 + nomi.VOTI.reduce((n, [, k, f]) => n + (s.h(f) ? k : 0), 0);
export const gentilezze = s => ['gent_m', 'gent_o', 'gent_f'].filter(k => s.h(k)).length;
const spento = s => s.h('camino_spento'), fuochi = s => s.h('varco') && s.h('forno') && s.h('fiamma');
const firme = s => ['leone', 'ersilia', 'rota', 'sforza', 'guelfo'].filter(k => s.h('firma_' + k)).length;
const verde = s => s.h('albero') ? 'albero' : s.h('piantato') ? 'targa' : 'aiuola', meno_verde = s => ['albero', 'targa', 'aiuola'].filter(k => k !== verde(s));
const fermi = s => s.s.atto === 5; // nel 2126 è fermo tutto, tranne Nives e il mago
const comune = s => ({ albero: s.h('albero') ? 2 : s.h('piantato') ? 1 : 0, pace: s.h('pace'), nome: s.h('nome'), spento: spento(s) });
const cucinaE = s => s.s.atto >= 4 ? ['eufemia'] : [], salaE = s => spento(s) ? [] : ['eufemia'];
// ---- luoghi
const scene = {
  sala_m: { chi: salaE, cose: s => tutte('sala_m', ...se(!spento(s), 'camino')), uscite: { a_cortile_m: 'cortile_m', a_cucina_m: 'cucina_m', a_biblioteca_m: 'biblioteca_m', a_camera_m: 'camera_m' }, vista: s => ({ spento: spento(s) }) },
  sala_o: { chi: salaE, cose: s => tutte('sala_o', ...se(!spento(s), 'camino'), ...se(!s.h('nome'), 'ritratto')), uscite: { a_cortile_o: 'cortile_o', a_cucina_o: 'cucina_o', a_biblioteca_o: 'biblioteca_o', a_camera_o: 'camera_o' }, vista: s => ({ spento: spento(s), nome: s.h('nome'), pace: s.h('pace') }) },
  sala_f: { chi: s => [...salaE(s), 'sforza', ...se(fermi(s), 'radf')], cose: s => tutte('sala_f', ...se(!spento(s), 'camino'), ...se(!s.h('nome'), 'ritratto'), ...se(s.volte('portaombrelli.prendi') > 0, 'portaombrelli')), uscite: s => fermi(s) ? {} : { a_cortile_f: 'cortile_f', a_cucina_f: 'cucina_f', a_biblioteca_f: 'biblioteca_f', a_camera_f: 'camera_f' }, vista: s => ({ spento: spento(s), nome: s.h('nome'), ombrelli: !s.volte('portaombrelli.prendi'), gelo: fermi(s) && !s.h('risolto') }) },
  cortile_m: { chi: ['folco', 'capra'], uscite: { a_sala_m: 'sala_m', a_mura_m: 'mura_m', a_cripta_m: 'cripta_m' }, vista: s => ({ liuto: !s.h('liuto'), gabbia: s.h('gabbia'), albero: s.h('albero'), buca: s.h('piantato') && !s.h('gabbia') }) },
  cortile_o: { chi: ['gina', 'bimba', 'capra'], cose: s => tutte('cortile_o', ...meno_verde(s)), uscite: { a_sala_o: 'sala_o', a_mura_o: 'mura_o', a_cripta_o: 'cripta_o' }, vista: s => ({ ...comune(s), nonno: s.h('nonno'), libro: s.h('custodisce') }) },
  cortile_f: { chi: ['capra'], cose: s => tutte('cortile_f', ...meno_verde(s)), uscite: { a_sala_f: 'sala_f', a_mura_f: 'mura_f', a_cripta_f: 'cripta_f' }, vista: comune },
  cucina_m: { chi: s => ['oretta', ...cucinaE(s)], uscite: { a_sala_m: 'sala_m', a_cripta_m: 'cripta_m' }, vista: s => ({ maga: s.s.atto >= 4, varco: s.h('varco'), pepe: s.h('pepe') }) },
  cucina_o: { chi: s => ['oriana', ...cucinaE(s)], uscite: { a_sala_o: 'sala_o', a_cripta_o: 'cripta_o' }, vista: s => ({ maga: s.s.atto >= 4, pepe: s.h('pepe'), forno: s.h('forno'), varco: s.h('varco') }) },
  cucina_f: { chi: s => ['dalia', ...cucinaE(s)], cose: s => tutte('cucina_f', ...se(!s.h('pepe'), 'pepe')), uscite: { a_sala_f: 'sala_f', a_cripta_f: 'cripta_f' }, vista: s => ({ maga: s.s.atto >= 4, pepe: s.h('pepe'), fiamma: s.h('fiamma'), varco: s.h('varco'), torta: s.h('torta_data') }) },
  cripta_m: { chi: [], cose: s => s.h('cantina_luce') ? tutte('cripta_m', 'buio', ...se(s.volte('mazza.prendi') > 0, 'mazza')) : ['buio'], uscite: { a_cortile_m: 'cortile_m', a_cucina_m: 'cucina_m' }, vista: s => ({ luce: s.h('cantina_luce'), mazza: !s.volte('mazza.prendi') }) },
  cripta_o: { chi: [], uscite: { a_cortile_o: 'cortile_o', a_cucina_o: 'cucina_o' }, vista: s => ({ liuto: s.h('liuto') }) },
  cripta_f: { chi: ['leone'], uscite: { a_cortile_f: 'cortile_f', a_cucina_f: 'cucina_f' }, vista: s => ({ liuto: s.h('liuto'), smontata: s.volte('cassa.smonta') > 0 }) },
  biblioteca_m: { chi: ['anselmo'], uscite: { a_sala_m: 'sala_m' }, vista: s => ({ nome: s.h('nome') }) },
  biblioteca_o: { chi: ['carla'], uscite: { a_sala_o: 'sala_o' }, vista: s => ({ nome: s.h('nome'), catalogo: s.volte('libro.cambio') > 0 }) },
  biblioteca_f: { chi: ['rota'], uscite: { a_sala_f: 'sala_f' }, vista: s => ({ nome: s.h('nome') }) },
  camera_m: { chi: ['adelasia'], uscite: { a_sala_m: 'sala_m' } },
  camera_o: { chi: ['walter'], uscite: { a_sala_o: 'sala_o' } },
  camera_f: { chi: ['ersilia'], uscite: { a_sala_f: 'sala_f' }, vista: s => ({ nonno: s.h('nonno'), quaderni: s.h('custodisce') }) },
  mura_m: { chi: ['baldo', 'ghina'], uscite: { a_cortile_m: 'cortile_m', a_torre_m: 'torre_m' }, vista: s => ({ pace: s.h('pace') }) },
  mura_o: { chi: ['guido'], cose: s => tutte('mura_o', ...se(s.h('pace'), 'nastro')), uscite: { a_cortile_o: 'cortile_o', a_torre_o: 'torre_o' }, vista: s => ({ pace: s.h('pace'), aperta: s.h('torre_o'), firmato: s.h('firmato') }) },
  mura_f: { chi: ['guelfo', 'ines'], cose: s => tutte('mura_f', s.h('pace') ? 'muro' : 'tavola'), uscite: { a_cortile_f: 'cortile_f', a_torre_f: 'torre_f' }, vista: s => ({ pace: s.h('pace'), aperta: s.h('torre_f'), firmato: s.h('firmato') }) },
  torre_m: { chi: ['radm'], uscite: { a_mura_m: 'mura_m' }, vista: s => ({ candela: s.h('gent_m') }), entra: [['torre_m.entra']] },
  torre_o: { chi: ['rado'], uscite: { a_mura_o: 'mura_o' }, vista: s => ({ candela: s.h('gent_m'), rivista: s.h('gent_o') }), entra: [['torre_o.entra']] },
  torre_f: { chi: s => fermi(s) ? [] : ['radf'], cose: s => tutte('torre_f', ...se(!s.h('firmato'), 'targhetta'), ...se(!s.h('gent_o'), 'pila')), uscite: { a_mura_f: 'mura_f' }, vista: s => ({ candela: s.h('gent_m'), rivista: s.h('gent_o'), firmato: s.h('firmato') }), entra: [['torre_f.entra']] },
  cena: { chi: ['bice', 'tommaso', 'adelasia', 'baldo', 'ghina', 'anselmo', 'oretta', 'folco', 'carla', 'bimba', 'walter', 'sforza', 'ersilia', 'dalia', 'rota', 'leone', 'radf', 'eufemia'], uscite: {}, entra: [['cena.festa']] },
};
// ---- parlare. Dopo aver visto Radamante tutti e tre, comincia il secondo atto; con i tre fuochi accesi, il quarto
const dopo3 = s => s.h('rad_m') && s.h('rad_o') && s.h('rad_f') && s.s.atto === 1;
const parla = {
  eufemia: { b: 'eufemia.ciao', menu: 'eufemia' },
  radm: { b: 'radm.ciao', menu: 'radm' }, rado: { b: 'rado.ciao', menu: 'rado' }, radf: s => fermi(s) ? { b: 'radf.obi' } : { b: 'radf.ciao', menu: 'radf' },
  baldo: s => s.h('pace') ? { b: 'baldo.dopo', menu: da(2)(s) && !s.volte('baldo.corda') ? 'baldo' : null } : s.h('berretto_reso') ? { b: 'scuse.riprova', menu: 'scuse' } : { b: 'baldo.ciao', menu: 'baldo' }, ghina: s => s.h('pace') ? 'ghina.dopo' : { b: 'ghina.ciao', menu: 'ghina' },
  oretta: { b: 'oretta.ciao', menu: 'oretta' }, anselmo: { b: 'anselmo.ciao', menu: 'anselmo' }, adelasia: { b: 'adelasia.ciao', menu: 'adelasia' }, folco: s => ({ b: s.h('liuto') ? 'folco.dopo' : 'folco.ciao', menu: 'folco' }), capra: 'capra.ciao',
  carla: { b: 'carla.ciao', menu: 'carla' }, bimba: { b: 'bimba.ciao', menu: 'bimba' }, gina: { b: 'gina.ciao', menu: 'gina' }, oriana: { b: 'oriana.ciao', menu: 'oriana' }, guido: { b: 'guido.ciao', menu: 'guido' }, walter: s => s.h('pari') ? { b: 'walter.dopo', menu: s.volte('walter.rivista') ? null : 'walter' } : { b: 'walter.ciao', menu: 'walter' },
  sforza: s => fermi(s) ? 'sforza.gelo' : { b: 'sforza.ciao', menu: 'sforza' }, ersilia: { b: 'ersilia.ciao', menu: 'ersilia' }, rota: { b: 'rota.ciao', menu: 'rota' }, dalia: { b: 'dalia.ciao', menu: 'dalia' }, leone: { b: 'leone.ciao', menu: 'leone' },
  guelfo: s => s.h('pace') ? 'guelfo.dopo' : { b: 'guelfo.ciao', menu: 'guelfo' }, ines: s => s.h('pace') ? 'ines.dopo' : { b: 'ines.ciao', menu: 'ines' },
};
const passo_firma = (n, dopo) => [{ b: `firma${n}.bugia`, resta: 1 }, { b: `firma${n}.giusta`, resta: 1, poi: dopo }, { b: `firma${n}.brusca`, resta: 1 }, F('firma.lascia')];
const cura = s => s.s.atto === 5 && s.h('obiezioni'), finito = s => s.h('obi1') && s.h('obi2') && s.h('obi3');
const contaVoti = s => ({ b: voti(s) === 160 ? 'sforza.conta0' : voti(s) < 501 ? 'sforza.conta1' : 'sforza.conta2', menu: 'sforza' });
const epiloghi = s => ['ep.apre', s.h('liuto') ? 'ep.liuto.si' : 'ep.liuto.no', s.h('pace') ? 'ep.pace.si' : 'ep.pace.no', s.h('albero') ? 'ep.albero.si' : 'ep.albero.no', ...se(s.h('pepe'), 'ep.pepe'), 'ep.museo', 'ep.ersilia', 'ep.tommaso', 'ep.bice', 'ep.nives'];
const tutti = s => nomi.VOTI.every(x => s.h(x[2])) && gentilezze(s) === 3;
const menu = {
  eufemia: m(v('eufemia.regola'), v('eufemia.cambia'), v('eufemia.goccia'), v('eufemia.legge', da(2)), v('chiama.storia', s => s.h('storia_chiesta') && s.eroe === 'tommaso'), ...['bt', 'bn', 'tn'].map(k => v('chat.' + k, s => da(2)(s) && k.includes(s.eroe[0]), { volte: 3 })), v('eufemia.nome', da(4)), F('eufemia.via')),
  passa: m(...EROI.map(e => ({ b: 'passa.' + e, resta: 1, fine: 1, se: s => s.eroe !== e })), { ...F('passa.no'), fa: s => { delete s.s.dono; } }),
  radm: m(v('radm.vuoi'), v('radm.torre'), v('radm.buio'), F('radm.via')), rado: m(v('rado.tempo'), v('rado.voce'), v('rado.brutta'), F('rado.via')), radf: m(v('radf.promesse'), v('radf.signora', no('pace')), v('radf.solo'), F('radf.via')),
  firma1: m(...passo_firma(1, { menu: 'firma2' })), firma2: m(...passo_firma(2, { menu: 'firma3' })), firma3: m(...passo_firma(3, { b: 'atto3', menu: null })),
  baldo: m(v('baldo.torre'), v('baldo.berretto', no('pace')), v('baldo.corda', da(2)), v('baldo.mago'), F('baldo.via')), scuse: m(v('scuse.regola', null, R), v('scuse.falco', null, R), v('scuse.vero', null, { fine: 1 }), F('scuse.dopo')),
  ghina: m(v('ghina.falco', h('berretto_sai')), v('ghina.gazza'), v('ghina.baldo'), F('ghina.via')),
  oretta: m(v('oretta.cucina', no('pepe')), v('oretta.cotogne', no('pepe')), v('oretta.muro'), v('oretta.altra', s => s.h('pepe') && !s.h('albero') && !s.chiHa('cotogna') && !s.chiHa('semi'), R), F('oretta.via')),
  anselmo: m(v('anselmo.cronaca', no('nome')), v('anselmo.b', s => !s.h('nome') && s.h('senza_nome')), v('anselmo.candela'), v('anselmo.contessa'), F('anselmo.via')),
  adelasia: m(v('adelasia.invito', cura), v('adelasia.conti'), v('adelasia.mago'), v('adelasia.cavaliere', no('nome')), v('adelasia.nome', h('nome')), F('adelasia.via')),
  folco: m(v('folco.liuto', no('liuto')), v('folco.canzone', no('nome')), v('folco.nome', h('nome')), F('folco.via')), sacco: m(v('sacco.regalo'), v('sacco.asciutto', h('liuto_sai'), { ...R, fine: 1 }), v('sacco.ordine'), F('sacco.via')),
  carla: m(v('carla.sollecito', cura), v('carla.chiude'), v('carla.libro', s => !s.volte('libro.cambio')), v('carla.bimba', no('nonno')), v('carla.scudiera', h('nome')), F('carla.via')),
  bimba: m(v('bimba.coniglio', no('nonno')), v('bimba.lettere', s => !s.h('storia_detta')), v('bimba.mascherina', s => da(2)(s) && s.h('mascherina_vista')), v('bimba.storia', h('storia')), v('bimba.nonno2', h('nonno')), F('bimba.via')),
  gina: m(v('gina.aiuola', no('albero')), v('gina.torta', no('albero')), v('gina.albero', h('albero')), v('gina.guido', no('pace')), v('gina.marito', h('pace')), F('gina.via')),
  oriana: m(v('oriana.bar', no('pepe')), v('oriana.bar2', h('pepe')), v('oriana.pepe', s => !s.h('pepe_ok')), v('oriana.forno', s => s.s.atto === 3 && !s.h('varco')), v('oriana.forno2', s => s.s.atto === 3 && s.h('varco') && !s.h('forno')), F('oriana.via')),
  guido: m(v('guido.nastro', no('pace')), v('guido.moglie', h('pace')), v('guido.torre', s => !s.h('torre_o')), F('guido.via')), walter: m(v('walter.lavoro'), v('walter.torre', no('pari')), v('walter.rivista'), F('walter.via')),
  sforza: m(v('sforza.comincia', s => s.s.atto === 4 && s.ha('conto'), { ...R, poi: s => voti(s) < 501 ? { b: 'sforza.mancano', menu: null } : { b: 'atto5', menu: null } }), v('sforza.ordine'), v('sforza.torre'), v('sforza.modulo', s => s.h('legge') && s.h('senza_padrone')), v('sforza.votivia', da(2), { ...R, poi: contaVoti }), F('sforza.via')),
  ersilia: m(v('ersilia.quaderni', h('custodisce')), v('ersilia.voto', s => da(2)(s) && !s.h('nonno')), v('ersilia.voto2', s => da(2)(s) && s.h('nonno')), v('ersilia.medaglie', no('nonno')), v('ersilia.storia'), { ...F('ersilia.via'), se: h('nonno') }, { ...F('ersilia.via0'), se: no('nonno') }),
  rota: m(v('rota.voto', s => da(2)(s) && !s.h('nome')), v('rota.voto2', s => da(2)(s) && s.h('nome')), v('rota.cronaca', no('nome')), v('rota.servi', no('nome')), v('rota.scudieri', h('nome')), F('rota.via')),
  dalia: m(v('dalia.voto', s => da(2)(s) && !s.h('torta_data')), v('dalia.voto2', s => da(2)(s) && s.h('torta_data')), v('dalia.fiamma', s => s.s.atto === 3), F('dalia.via')),
  leone: m(v('leone.voto', s => da(2)(s) && !s.h('liuto')), v('leone.voto2', s => da(2)(s) && s.h('liuto')), v('leone.cassa'), v('leone.custodia', da(2)), v('leone.zio'), F('leone.via')),
  guelfo: m(v('guelfo.voto', da(2)), v('guelfo.muro'), F('guelfo.via')), ines: m(v('ines.voto', da(2)), v('ines.berretto'), F('ines.via')),
  finale: m({ b: 'fin.chiuso', n: 'fin.chiuso', poi: s => ({ b: [...epiloghi(s), 'fine.chiuso'], menu: null }) }, { b: 'fin.rate', se: s => gentilezze(s) >= 2, poi: s => tutti(s) ? { b: ['fin.torta', ...epiloghi(s), 'cena.entra'], menu: null } : { b: [...se(s.h('gent_f'), 'fin.torta'), ...epiloghi(s), 'fine.rate'], menu: null } }),
};
// ---- mettere le mani
const usa = {
  'mura_m.buche': s => s.volte('buche.guanti') ? 'buche.vuota' : s.h('buca_sai') ? 'buche.becca' : 'buche.tante',
  'cucina_m.muro': s => s.h('varco') ? 'muro.fatto' : s.s.atto >= 3 ? 'muro.mani' : 'muro.perche',
  'cortile_m.aiuola': s => s.h('albero') ? 'aiuola.fatto' : s.h('gabbia') ? 'aiuola.pronta' : 'aiuola.vuota',
  'cripta_m.buio': 'cripta.buio', 'cripta_m.mazza': 'mazza.prendi', 'biblioteca_m.candele': s => s.volte('candela.ok') ? null : s.h('candela_ok') ? 'candela.ok' : 'candela.prendi',
  'sala_o.cataloghi': s => s.volte('catalogo.prendi') ? null : 'catalogo.prendi', 'cucina_o.bustine': s => s.volte('bustine.prendi') ? null : s.h('pepe_ok') ? 'bustine.prendi' : 'bustine.prendi_no',
  'biblioteca_o.libro': 'libro.no', 'cripta_o.scatole': s => s.volte('scatole.prendi') ? null : s.h('conto_aperto') ? 'scatole.prendi' : 'scatole.no',
  'sala_f.portaombrelli': 'portaombrelli.prendi', 'cripta_f.cassa': s => s.volte('cassa.smonta') ? 'cassa.vuota' : s.h('cassa_ok') ? 'cassa.mani' : 'cassa.no', 'cortile_f.pozzo': s => s.volte('pozzo_f.pesca') ? 'pozzo_f.fatto' : 'pozzo_f.vuole',
  'cortile_f.albero': s => s.volte('cotogno.cogli') ? 'cotogno.basta' : 'cotogno.cogli', 'cucina_f.fornello': s => s.h('fiamma') ? null : 'fiamma.no',
};
// ---- provare un oggetto
const firma = k => s => s.h('firma_' + k) ? 'firma.gia' : 'firma.' + k;
const con = {
  'chiave>mura_o.a_torre_o': s => s.h('torre_o') ? null : 'mura_o.apre', 'chiave>mura_f.a_torre_f': s => s.h('torre_f') ? null : 'mura_f.apre',
  'candela>radm': 'radm.candela', 'rivista>rado': 'rado.rivista', 'torta>radf': 'radf.torta', 'atto>radm': s => s.s.atto === 2 ? { b: 'firma.apre', menu: 'firma1' } : null,
  'berretto>baldo': { b: 'baldo.rende', menu: 'scuse' }, 'guanti>mura_m.buche': s => s.volte('buche.guanti') ? 'buche.vuota' : s.h('buca_sai') ? 'buche.guanti' : 'buche.tante',
  'pepe>oretta': 'oretta.pepe', 'mazza>cucina_m.muro': s => s.h('varco') ? 'muro.fatto' : s.s.atto >= 3 ? 'muro.mazza' : 'muro.perche', 'mascherina>anselmo': 'anselmo.maschera', 'modulo>anselmo': s => s.h('nome') ? 'anselmo.modulo' : 'anselmo.modulo_no',
  'attofirmato>adelasia': 'adelasia.atto', 'custodia>folco': { b: 'folco.custodia', menu: 'sacco' }, 'gabbia>cortile_m.aiuola': 'aiuola.gabbia', 'semi>cortile_m.aiuola': s => s.h('gabbia') ? 'aiuola.albero' : 'aiuola.capra',
  'lume>cripta_m.buio': 'cripta.lume', 'coniglio>bimba': 'bimba.coniglio_reso', 'libro>bimba': s => !s.h('nonno') ? 'bimba.libro_no' : !s.h('pari') ? 'bimba.libro_buchi' : 'bimba.libro',
  'catalogo>biblioteca_o.libro': s => s.volte('libro.cambio') ? null : s.h('conto_aperto') ? 'libro.cambio' : 'libro.cambio_no', 'catalogo>biblioteca_o.schermo': s => s.volte('libro.cambio') ? null : s.h('conto_aperto') ? 'libro.cambio' : 'libro.cambio_no',
  'libro>walter': s => s.h('pari') ? 'walter.dopo' : s.ha('bollette') ? 'walter.pari' : 'walter.libro_solo', 'bollette>walter': s => s.ha('libro') ? 'walter.pari' : 'walter.bollette_sole',
  'cacciavite>cripta_f.cassa': s => s.volte('cassa.smonta') ? 'cassa.vuota' : s.h('cassa_ok') ? 'cassa.smonta' : 'cassa.no', 'corda>cortile_f.pozzo': 'pozzo_f.corda', 'calamita>cortile_f.pozzo': 'pozzo_f.calamita', 'gancio>cortile_f.pozzo': 'pozzo_f.pesca',
  'cotogne>dalia': 'dalia.cotogne', 'quaderno>sforza': 'sforza.quaderno', 'permesso>cucina_f.fornello': s => firme(s) >= 2 ? 'fiamma.accende' : 'fiamma.poche', 'permesso>dalia': 'firma.dalia',
  ...Object.fromEntries(['leone', 'ersilia', 'rota', 'sforza'].map(k => ['permesso>' + k, firma(k)])), 'permesso>guelfo': s => s.h('pace') ? s.h('firma_guelfo') ? 'firma.gia' : 'firma.guelfo2' : 'firma.guelfo', 'permesso>ines': s => s.h('pace') ? s.h('firma_guelfo') ? 'firma.gia' : 'firma.guelfo2' : 'firma.ines',
  'conto>radf': s => cura(s) ? 'obi.conto' : null, 'invito>radf': 'obi.invito', 'sollecito>radf': 'obi.sollecito',
};
const guarda = {
  capra: s => s.eroe === 'bice' ? 'g.capra' : s.eroe === 'tommaso' ? 'capra.g_o' : 'capra.g_f', eufemia: s => 'g.eufemia.' + s.eroe,
  'sala_o.vetrina': s => s.h('pace') ? 'vetrina.due' : 'g.sala_o.vetrina', 'sala_f.guardiola': s => s.h('nome') ? 'guardiola.scudieri' : 'g.sala_f.guardiola',
  'cortile_m.pozzo': s => s.h('liuto') ? 'pozzo_m.dopo' : 'g.cortile_m.pozzo', 'cortile_m.aiuola': s => s.h('albero') ? 'aiuola.g_albero' : s.h('gabbia') ? 'aiuola.g_gabbia' : 'g.cortile_m.aiuola', 'cortile_f.pozzo': s => s.volte('pozzo_f.pesca') ? 'pozzo_f.g_fatto' : 'g.cortile_f.pozzo',
  'cucina_m.forno': s => s.s.atto >= 4 ? 'forno_m.eufemia' : 'g.cucina_m.forno', 'cucina_m.muro': s => s.h('varco') ? 'muro.g_aperto' : 'g.cucina_m.muro', 'cucina_o.forno': s => s.s.atto >= 4 ? 'forno_o.eufemia' : 'g.cucina_o.forno', 'cucina_o.insegna': s => s.h('pepe') ? 'insegna.pepe' : 'g.cucina_o.insegna', 'cucina_f.fornello': s => s.s.atto >= 4 ? 'fornello.eufemia' : 'g.cucina_f.fornello',
  'cripta_o.liuto': s => s.h('liuto') ? 'liuto_o.sano' : 'g.cripta_o.liuto', 'cripta_f.liuto': s => s.h('liuto') ? 'liuto_f.sano' : 'g.cripta_f.liuto', 'biblioteca_m.cronaca': s => s.h('nome') ? 'cronaca.nome' : 'g.biblioteca_m.cronaca',
  'biblioteca_o.libro': s => s.volte('libro.cambio') ? 'schermo.catalogo' : s.h('conto_aperto') ? 'libro_o.colonna' : 'g.biblioteca_o.libro', 'biblioteca_o.schermo': s => s.volte('libro.cambio') ? 'schermo.catalogo' : 'g.biblioteca_o.schermo', 'biblioteca_o.manifesto': s => s.h('nome') ? 'manifesto.nome' : 'g.biblioteca_o.manifesto', 'biblioteca_f.cronaca': s => s.h('nome') ? 'cronaca_f.nome' : 'g.biblioteca_f.cronaca',
  'camera_f.poltrona': s => s.h('nonno') ? 'poltrona.nonno' : 'g.camera_f.poltrona', 'camera_f.mensola': s => s.h('custodisce') ? 'mensola.quaderni' : 'g.camera_f.mensola', 'mura_o.buche': s => s.h('pace') ? 'buche_o.dopo' : 'g.mura_o.buche', 'torre_o.davanzale': s => s.h('gent_m') ? 'davanzale.candela' : 'g.torre_o.davanzale',
};
const NON_PASSA = ['spada', 'lume', 'mazza', 'libro', 'conto', 'quaderno'];
export const gioco = {
  testi: [trama, medioevo, oggi, futuro, sguardi, comuni], nomi, reazioni: leggiReazioni(reazioni), scene, menu, parla, usa, con, guarda, voti, gentilezze,
  inizio: { scena: 'sala_m', inv: ['spada', 'lume', 'chiave'], b: 'inizio', altri: { tommaso: { scena: 'sala_o', da: '', inv: [] }, nives: { scena: 'sala_f', da: '', inv: ['cacciavite', 'guanti'] } } },
  unisci: { 'corda>calamita': 'unisci.gancio', 'spada>cotogna': 'unisci.semi' }, guardaOgg: {},
  passa: { 'mura_o.a_torre_o': s => s.h('torre_o') ? null : s.ha('chiave') ? { b: 'mura_o.apre', vai: 'torre_o' } : 'mura_o.chiusa', 'mura_f.a_torre_f': s => s.h('torre_f') ? null : s.ha('chiave') ? { b: 'mura_f.apre', vai: 'torre_f' } : 'mura_f.chiusa' },
  // il camino: ogni cosa data a Eufemia chiede a chi va
  prima: (s, verbo, q, ogg) => { if (verbo === 'con' && q?.p === 'eufemia' && s.ha(ogg)) { if (NON_PASSA.includes(ogg)) return 'np.' + ogg; return () => { s.s.dono = ogg; return { menu: 'passa' }; }; } if (verbo === 'con' && q?.p === 'sforza' && fermi(s)) return 'sforza.gelo'; return undefined; },
  // che cosa succede da sé quando la coda è vuota
  poi: s => dopo3(s) ? 'atto2' : s.s.atto === 3 && !s.h('cucine_sai') ? 'atto3.dopo' : s.s.atto === 3 && fuochi(s) ? 'atto4' : s.s.atto === 5 && finito(s) && !s.h('risolto') ? { b: 'obi.fine', fa: '!risolto', menu: 'finale' } : null,
  fermi, spento,
  mappa: s => !(s.s.finito || s.eroe === 'nives' && fermi(s)),
  atti: { 5: s => { const N = s.eroe === 'nives' ? s.s : s.s.altri.nives; N.scena = 'sala_f'; } },
  aiuti: [
    ['torre', s => s.s.atto === 1, s => s.h('rad_o') && s.h('rad_f')], ['voti', s => s.s.atto >= 2 && s.s.atto < 5, s => voti(s) >= 501], ['legge', s => s.s.atto === 2, h('modulo_sai')], ['atto', s => s.s.atto === 2 && s.h('modulo_sai'), s => s.volte('anselmo.modulo') > 0],
    ['mascherina', s => da(2)(s) && s.h('mascherina_vista'), h('storia_detta')], ['firma', s => s.s.atto === 2 && !!s.chiHa('atto'), h('firmato')], ['camino', s => s.s.atto === 3, s => s.s.atto > 3], ['conto', s => s.s.atto === 4, h('pari')], ['libro', s => s.s.atto === 4 && s.volte('libro.cambio') > 0, s => s.volte('ersilia.quaderni') > 0],
    ['assemblea', s => s.s.atto === 4 && s.h('custodisce'), s => s.s.atto > 4], ['obiezioni', s => s.s.atto === 5, h('risolto')], ['coniglio', s => da(2)(s) && s.s.atto < 5, h('nonno')], ['pace', s => da(2)(s) && s.s.atto < 5 && s.h('lite_sai') || s.h('berretto_sai'), s => s.h('pace') || s.s.atto > 4], ['liuto', s => da(2)(s) && s.s.atto < 5 && s.h('liuto_sai'), h('liuto')], ['torta', s => da(2)(s) && s.s.atto < 5 && s.h('torta_sai'), h('torta_data')],
  ].map(([id, se, fatto]) => ({ id, se, fatto })),
  finali: { chiuso: { titolo: 'Quella che è indietro con le rate', punti: 100 }, rate: { titolo: 'Il mago col mocio', punti: 100 }, cena: { titolo: 'La cena delle tre epoche', punti: 100 } },
  conti: s => [['Finale', { chiuso: '1 di 3', rate: '2 di 3', cena: '3 di 3' }[s.s.finito]], ['Contro il mago', voti(s) + ' millesimi'], ['Gentilezze al mago', gentilezze(s) + ' di 3'], ['Cambiamenti nell’arazzo', Object.keys(nomi.ARAZZO).filter(k => k !== 'piantato' && s.h(k)).length + ' di ' + (Object.keys(nomi.ARAZZO).length - 1)]],
};
gioco.B = leggi(gioco.testi);
