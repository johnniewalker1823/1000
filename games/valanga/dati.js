// La valanga: cose, montagne, livelli. Le misure sono in metri. «n» è il diametro che la palla deve avere per prendere una cosa.
// h altezza, w larghezza, p mezzo spessore; min e max: di quanto se ne può cambiare la grandezza
export const COSE = {
  pigna: { nome: 'pigne', h: .2, w: .16, n: .3, p: .06, min: .8, max: 1.6 },
  sasso: { nome: 'sassi', h: .3, w: .44, n: .45, p: .16, min: .6, max: 3 },
  ciuffo: { nome: 'cespugli', h: .55, w: .8, n: .8, p: .3, min: .6, max: 1.7 },
  sci: { nome: 'sci', h: 1.5, w: .62, n: 1.15, p: .1, min: .85, max: 1.2 },
  slittino: { nome: 'slittini', h: .62, w: 1.25, n: 1.3, p: .3, min: .85, max: 1.25 },
  cartello: { nome: 'cartelli', h: 1.7, w: 1.1, n: 1.55, p: .08, min: .85, max: 1.3 },
  pupazzo: { nome: 'pupazzi di neve', h: 1.75, w: 1.25, n: 1.9, p: .45, min: .8, max: 1.4 },
  steccato: { nome: 'steccati', h: 1.15, w: 3.3, n: 2.3, p: .1, min: .85, max: 1.3 },
  abetino: { nome: 'abeti giovani', h: 2.6, w: 1.7, n: 2.6, p: .8, min: .5, max: 1.3 },
  masso: { nome: 'massi', h: 1.8, w: 2.6, n: 3.2, p: .9, min: .5, max: 14 },
  catasta: { nome: 'cataste di legna', h: 1.5, w: 2.9, n: 3.5, p: .5, min: .8, max: 1.4 },
  slitta: { nome: 'slitte', h: 1.6, w: 3.3, n: 3.9, p: .6, min: .85, max: 1.25 },
  carro: { nome: 'carri', h: 2.5, w: 4.2, n: 4.9, p: .8, min: .85, max: 1.25 },
  abete: { nome: 'abeti', h: 7, w: 4, n: 5.8, p: 1.7, min: .55, max: 1.45 },
  legnaia: { nome: 'legnaie', h: 3.9, w: 4.9, n: 7, p: 1.7, min: .85, max: 1.25 },
  gatto: { nome: 'gatti delle nevi', h: 3.1, w: 5.2, n: 8, p: 1.4, min: .9, max: 1.2 },
  abetone: { nome: 'abeti secolari', h: 15, w: 7.6, n: 11, p: 3.2, min: .75, max: 2.3 },
  baita: { nome: 'baite', h: 7.6, w: 10.5, n: 13, p: 3.6, min: .8, max: 1.25 },
  pilone: { nome: 'piloni', h: 17, w: 8, n: 14.5, p: 1.2, min: .8, max: 1.3 },
  cappella: { nome: 'cappelle', h: 14, w: 9, n: 16, p: 3.4, min: .8, max: 1.3 },
  mulino: { nome: 'mulini', h: 11.5, w: 14, n: 18, p: 4, min: .85, max: 1.25 },
  torre: { nome: 'torri', h: 23, w: 10, n: 21, p: 4, min: .8, max: 1.35 },
  albergo: { nome: 'alberghi', h: 18, w: 26, n: 26, p: 6, min: .85, max: 1.25 },
  bandiera: { nome: 'bandiere rosse', h: 1.6, w: .9, n: .01, p: .06, min: 0, max: 99, speciale: 1 },
};
export const VEICOLI = ['slitta', 'carro', 'gatto'];
export const GENTE = { adulto: { h: 1.75, v: 5 }, bimbo: { h: 1.2, v: 4.6 }, sciatore: { h: 1.75, v: 8 }, lepre: { h: .45, v: 11 }, cervo: { h: 1.9, v: 12 }, camoscio: { h: 1.25, v: 12 } };
// par: palla attesa in fondo, su cui è fatta la montagna; urto: quanta palla si perde; sole: quanto scioglie ciò che scioglie; serve: quanto si allarga la misura chiesta all’arrivo; duri: quante cose troppo grandi; ampio: larghezza della valle
export const LIVELLI = [
  { urto: .08, sole: .6, serve: .62, par: .88, duri: .7, ampio: 1.12, minimo: .2 },
  { urto: .13, sole: 1, serve: 1, par: 1.25, duri: 1, ampio: 1, minimo: .26 },
  { urto: .17, sole: 1.3, serve: 1.3, par: 1.5, duri: 1.25, ampio: .95, minimo: .3 },
];
const T = (...a) => Object.fromEntries(a.join(' ').split(' ').map(x => { const [k, v] = x.split(':'); return [k, +(v || 1)]; }));
export const MONTI = {
  paese: { n: 'Pratofreddo', d: 'Si scende fino alla piazza, dove manca il pupazzo di neve.', ora: 'mattino', stelle: 0, D0: .6, serve: 15, seme: [1, 10, 8], arrivo: 'piazza', dove: 'la piazza',
    tratti: 'via prato pista salto bosco bivio pista ruscello conca bosco bivio strada ripido borgo salto bivio borgo', cose: T('pigna:.7 sasso ciuffo sci slittino cartello pupazzo:2 steccato:1.4 abetino:1.5 masso:.7 catasta slitta carro abete:1.6 legnaia:1.4 abetone:1.2 baita:2 cappella'),
    compiti: [{ k: 'presi', c: 'pupazzo', q: 10, t: 'Travolgi 10 pupazzi di neve' }, { k: 'urti', q: [6, 4, 3], t: 'Sbatti al massimo @ volte' }] },
  funivia: { n: 'Corno Bianco', d: 'Sotto i cavi, fino alla vecchia stazione abbandonata.', ora: 'giorno', stelle: 1, D0: .7, serve: 16, seme: [4, 3, 2], arrivo: 'stazione', dove: 'la vecchia stazione',
    tratti: 'via salto prato pista bivio ripido salto cresta pista conca salto ruscello bivio ripido cresta salto pista', cose: T('pigna:.4 sasso:1.4 ciuffo:.7 sci:2 slittino cartello:1.4 steccato:1.3 abetino masso:1.6 catasta:.6 abete:1.2 legnaia gatto:1.6 abetone:1 pilone:1.8 baita:1.2 albergo:.6'),
    compiti: [{ k: 'salti', q: [4, 5, 5], t: 'Fai @ salti' }, { k: 'presi', c: 'bandiera', q: [6, 8, 8], t: 'Prendi @ bandiere rosse' }] },
  ponte: { n: 'Gola del Torrente', d: 'Il ponte è crollato. Una palla abbastanza grande può prenderne il posto.', ora: 'sole', stelle: 3, D0: .8, serve: 19, seme: [2, 5, 15], arrivo: 'gola', dove: 'la gola',
    tratti: 'via prato bosco ruscello bosco sole ruscello strada bivio salto bosco ruscello conca bivio sole ruscello borgo', cose: T('pigna sasso ciuffo:1.4 cartello steccato:1.6 abetino:1.4 masso catasta:1.7 slitta:1.4 carro:1.8 abete:1.6 legnaia:1.4 abetone:1.4 baita mulino:2 cappella:.6'),
    compiti: [{ k: 'bagni', q: [2, 1, 0], t: 'Tocca l’acqua al massimo @ volte', t0: 'Non toccare mai l’acqua' }, { k: 'slanci', q: [2, 3, 3], t: 'Prendi di slancio @ cose troppo grandi' }] },
  lago: { n: 'Lago delle Lanterne', d: 'Di notte, verso il ghiaccio più spesso della valle.', ora: 'notte', stelle: 5, D0: .8, serve: 22, seme: [3, 2, 19], arrivo: 'lago', dove: 'il lago',
    tratti: 'via pista bosco bivio conca prato strada salto pista bosco ripido bivio borgo conca bosco bivio borgo', cose: T('pigna sasso ciuffo sci slittino:1.6 pupazzo:1.4 cartello steccato abetino:1.8 masso catasta slitta:2 carro abete:2 legnaia abetone:2 baita:1.6 cappella mulino:.7 albergo:1.2'),
    compiti: [{ k: 'caduti', q: [5, 3, 2], t: 'Fai cadere al massimo @ persone' }, { k: 'arrivo', q: [20, 30, 36], t: 'Arriva con una palla di @ metri' }] },
  castello: { n: 'Rocca Spezzata', d: 'Al tramonto, contro le mura vuote di un castello in rovina.', ora: 'tramonto', stelle: 7, D0: .9, serve: 24, seme: [5, 1, 4], arrivo: 'castello', dove: 'il castello',
    tratti: 'via prato bosco bivio salto sole ripido bivio strada cresta conca bivio ruscello bosco cresta bivio borgo', cose: T('pigna:.6 sasso:1.5 ciuffo cartello steccato:1.4 abetino:1.2 masso:1.7 catasta carro:1.5 abete:1.4 legnaia abetone:1.3 baita:.8 cappella:1.4 torre:2 mulino:.8'),
    compiti: [{ k: 'strette', q: [2, 3, 4], t: 'Passa da @ strettoie' }, { k: 'fila', q: [40, 60, 80], t: 'Prendi @ cose di fila senza urti' }] },
};
export const ORDINE = Object.keys(MONTI);
export const quanto = (c, lv) => Array.isArray(c.q) ? c.q[lv] : c.q;
export const scritto = (c, lv) => { const q = quanto(c, lv); return !q && c.t0 ? c.t0 : q === 1 ? c.t.replace('@ volte', 'una volta').replace('@', q) : c.t.replace('@', q); };
export const metri = d => d < 10 ? (Math.floor(d * 10) / 10).toLocaleString('it-IT', { minimumFractionDigits: 1 }) : String(Math.floor(d));
