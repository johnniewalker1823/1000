// La storia di «Sette anni di magia»: che cosa succede, in ordine. Le parole stanno in testi.js.
// SCENE[id] = { l: [luogo, opzioni], r: [[chiave, chi parla o '', espressione]…], s: scelte { a: { segno, amico } } } — le righe dopo una scelta sono chiave + a/b + numero
export const SCENE = {
  arrivo: { l: ['ru_ponte', { ora: 'giorno' }], r: [['arrivo.1'], ['arrivo.2'], ['arrivo.3', 'orsola', 'calmo'], ['arrivo.4', 'tilde', 'ride'], ['arrivo.5', 'corin', 'imbarazzo'], ['arrivo.6', 'selva', 'duro']], s: ['arrivo.a', 'arrivo.b'], d: [['arrivo.7', 'orsola', 'sorride']] },
  volpe: { l: ['ru_aula', { ora: 'giorno' }], r: [['volpe.1'], ['volpe.2', 'orsola', 'calmo'], ['volpe.3', 'orsola', 'sorride']] },
  parapetto: { l: ['ru_parapetto', { ora: 'notte' }], r: [['parapetto.1'], ['parapetto.2', 'corin', 'paura']], s: ['parapetto.a', 'parapetto.b'], amico: 'corin', ra: [['parapetto.a1', 'corin', 'sorride']], rb: [['parapetto.b1', 'corin', 'chiusi']] },
  neve: { l: ['ru_ponte', { ora: 'giorno', tempo: 'neve' }], r: [['neve.1'], ['neve.2', 'viola', 'stupore'], ['neve.3', 'orsola', 'calmo'], ['neve.4', '', '', 'orsola', 'pensa']] },
  secondo: { l: ['ru_aula', { ora: 'giorno' }], r: [['secondo.1', 'selva', 'sorride'], ['secondo.2', 'tilde', 'duro'], ['secondo.3', 'orsola', 'calmo']] },
  campane: { l: ['ru_sala', { ora: 'notte' }], r: [['campane.1'], ['campane.2', 'elio', 'pensa'], ['campane.3', 'selva', 'duro']], s: ['campane.a', 'campane.b'], amicoa: 'selva', la: ['ru_pietra', { ora: 'notte' }], ra: [['campane.a1'], ['campane.a2', 'selva', 'paura']], lb: ['ru_camera', { ora: 'notte' }], rb: [['campane.b1', 'orsola', 'duro'], ['campane.b2']] },
  storia: { l: ['ru_sala', { ora: 'sera' }], r: [['storia.1'], ['storia.2', 'orsola', 'duro'], ['storia.3', 'orsola', 'calmo'], ['storia.4', 'orsola', 'triste']] },
  via: { l: ['ru_aula', { ora: 'giorno' }], r: [['via.1', 'orsola', 'calmo']], s: ['via.a', 'via.b', 'via.c'], la: ['ru_sala', { ora: 'sera' }], ra: [['via.a1', 'falco', 'calmo']], lb: ['ru_serra', { ora: 'giorno' }], rb: [['via.b1', 'viola', 'sorride']], lc: ['ru_torre', { ora: 'notte' }], rc: [['via.c1', 'elio', 'chiusi']] },
  ospite: { l: ['ru_sala', { ora: 'sera' }], r: [['ospite.1'], ['ospite.2', 'lothar', 'sorride'], ['ospite.3', 'selva', 'imbarazzo'], ['ospite.4', 'lothar', 'ride']] },
  offerta: { l: ['ru_biblio', { ora: 'sera' }], r: [['offerta.1', 'lothar', 'calmo'], ['offerta.2', 'lothar', 'sorride']], s: ['offerta.a', 'offerta.b'], amicob: 'selva', ra: [['offerta.a1', '', '', 'lothar', 'sorride']], rb: [['offerta.b1', 'selva', 'pensa']] },
  quarta: { l: ['ru_pietra', { ora: 'notte', tempo: 'neve' }], r: [['quarta.1'], ['quarta.2', 'selva', 'triste']] },
  inverno: { l: ['ru_ponte', { ora: 'sera', tempo: 'neve' }], r: [['inverno.1'], ['inverno.2', 'orsola', 'duro']] },
  soccorso: { l: ['ru_serra', { ora: 'giorno', neve: 1 }], r: [['soccorso.1', 'orsola', 'stupore'], ['soccorso.2', 'viola', 'triste']], s: ['soccorso.a', 'soccorso.b'] },
  dopomulino: { l: ['ru_mulino', { ora: 'giorno' }], r: [['dopomulino.1'], ['dopomulino.2', 'tilde', 'ride']], amico: 'tilde' },
  doposerra: { l: ['ru_serra', { ora: 'giorno', neve: 1 }], r: [['doposerra.1', 'viola', 'piange'], ['doposerra.2', 'tilde', 'ride']], amico: 'corin' },
  partenza: { l: ['ru_parapetto', { ora: 'alba', tempo: 'neve' }], r: [['partenza.1', 'selva', 'duro'], ['partenza.2', 'tilde', 'sorride'], ['partenza.3', 'corin', 'imbarazzo']] },
  salita: { l: ['ru_cielo', { ora: 'alba', tempo: 'neve', senza: 1 }], r: [['salita.1'], ['salita.2', 'orsola', 'calmo']] },
  settima: { l: ['ru_grotta', { ora: 'notte' }], r: [['settima.1'], ['settima.2', 'lothar', 'paura'], ['settima.3', 'selva', 'piange']], s: ['settima.a', 'settima.b'], amicoa: 'selva', la: ['ru_grotta', { ora: 'notte', drago: 1 }], ra: [['settima.a1']], rb: [['settima.b1'], ['settima.b2', 'selva', 'triste']] },
  sveglia: { l: ['ru_cielo', { ora: 'giorno', tempo: 'neve' }], r: [['sveglia.1'], ['sveglia.2', 'orsola', 'triste'], ['sveglia.3', 'falco', 'duro']] },
  vigilia: { l: ['ru_parapetto', { ora: 'sera', tempo: 'neve' }], r: [['vigilia.1'], ['vigilia.2', 'tilde', 'pensa'], ['vigilia.3', 'selva', 'duro'], ['vigilia.4', 'corin', 'sorride'], ['vigilia.5', 'corin', 'pensa']] },
};
// le serate: tre persone, quattro momenti
const S = (chi, l, ...E) => E.map((r, i) => ({ l: l[i] || l[0], r: r.map((e, k) => [`${chi}.${i + 1}.${k + 1}`, ...(e[0] === '-' ? ['', '', chi, e.slice(1)] : [chi, e])]) }));
export const SERE = {
  tilde: S('tilde', [['ru_camera', { ora: 'sera' }], ['ru_biblio', { ora: 'sera' }], ['ru_camera', { ora: 'notte', neve: 1 }], ['ru_sala', { ora: 'notte' }]], ['-pensa', 'imbarazzo', 'calmo'], ['sorride', '-ride', 'pensa'], ['pensa', '-triste', 'duro'], ['calmo', 'sorride']),
  corin: S('corin', [['ru_biblio', { ora: 'notte' }], ['ru_torre', { ora: 'sera' }], ['ru_parapetto', { ora: 'giorno', tempo: 'neve' }], ['ru_camera', { ora: 'notte', neve: 1 }]], ['-pensa', 'calmo', 'sorride'], ['stupore', '-sorride', 'imbarazzo'], ['ride', '-imbarazzo', 'sorride'], ['triste', 'calmo']),
  selva: S('selva', [['ru_aula', { ora: 'notte' }], ['ru_aula', { ora: 'sera' }], ['ru_camera', { ora: 'sera', neve: 1 }], ['ru_torre', { ora: 'notte' }]], ['-duro', 'duro', 'calmo'], ['duro', '-pensa', 'imbarazzo'], ['triste', 'triste', '-sorride'], ['pensa', 'calmo', 'sorride']),
};
export const FINALI = {
  sonno: { l: ['ru_primavera', { ora: 'alba' }], n: 3 }, catena: { l: ['ru_grotta', { ora: 'notte', drago: 1 }], n: 3 }, cuore: { l: ['ru_ponte', { ora: 'sera' }], n: 3 }, volo: { l: ['ru_cielo', { ora: 'notte' }], n: 3 }, patto: { l: ['ru_primavera', { ora: 'giorno', drago: 1 }], n: 4 }, guardia: { l: ['ru_cielo', { ora: 'sera', tempo: 'neve', basso: 1 }], n: 3 },
};
// il cammino: scena, lezione (rune), stanza, sera
const PASSI = {
  1: 'scena arrivo;lezione fuoco;stanza braciere;scena volpe;lezione aria;lezione raggio;stanza buca;lezione acqua;lezione spingi;stanza campanile;stanza scaffale;scena parapetto;stanza ruota;scena neve',
  2: 'scena secondo;lezione pietra;stanza piastra;lezione togli;stanza stagno;lezione cerchio;lezione grande;stanza grata;sera 0;stanza gemma;stanza cisterna;scena campane;stanza cortile',
  3: 'scena storia;scena via;vie 0;sera 1',
  4: 'scena ospite;lezioni 1;stanza ponterotto;stanza cucine;scena offerta;stanza argano;stanza roveto;stanza orologio;scena quarta',
  5: 'scena inverno;lezioni 2;scena soccorso;aiuto;stanza guardiano;stanza granaio;sera 2;stanza tesoro;scena partenza',
  6: 'scena salita;lezione passaggio;stanza crepaccio;lezione dopo;lezione lungo;stanza cuorebianco;lezione due;stanza cancelli;stanza sigillo;stanza duello;scena settima',
  7: 'scena sveglia;stanza valanga;stanza casefuoco;stanza diploma;stanza altare;scena vigilia;sera 3;stanza nevara;fine',
};
import { ORDINE, VIE, STANZE } from './stanze.js';
// i passi di un anno, sciolti secondo le scelte fatte
export function passiDi(anno, s) {
  const via = s.via || 'fucina', O = []; for (const p of PASSI[anno].split(';')) { const [k, v] = p.split(' ');
    if (k === 'lezioni') for (const r of VIE[ORDINE[via][+v]]) O.push(['lezione', r]);
    else if (k === 'vie') { const R = VIE[via], Z = STANZE.filter(x => x.via === via); if (s.via) { O.push(['lezione', R[0]], ['stanza', Z[0].id], ['lezione', R[1]], ['stanza', Z[1].id], ['lezione', R[2]], ['stanza', Z[2].id]); } }
    else if (k === 'aiuto') { if (s.soccorso) { const m = s.soccorso === 'a'; O.push(['stanza', m ? 'mulino' : 'incendio'], ['scena', m ? 'dopomulino' : 'doposerra']); } }
    else O.push([k, v]); } return O;
}
