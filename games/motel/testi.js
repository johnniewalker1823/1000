// I testi e i fatti. Formato: ## nome · > domanda da scegliere · persona(espressione): battuta · riga semplice = chi racconta · ! fatto imparato · * suono · # scena da mostrare · ? prima scelta | seconda scelta · -- la volta dopo
import luoghi from './testi/luoghi.js'; import notti from './testi/notti.js'; import persone from './testi/persone.js'; import ricordi from './testi/ricordi.js'; import finali from './testi/finali.js';
export const T = new Map();
for (const t of [luoghi, notti, persone, ricordi, finali]) { let B, P; for (const r of t.split('\n')) {
  const s = r.trim(); if (!s) continue; if (s.startsWith('## ')) { const id = s.slice(3); if (T.has(id)) throw new Error('brano doppio: ' + id); T.set(id, B = [P = { l: [] }]); continue; }
  if (s === '--') { B.push(P = { l: [] }); continue; } if (s[0] === '>') { P.v = s.slice(1).trim(); continue; } if (s[0] === '?') { P.o = s.slice(1).split('|').map(x => x.trim()); continue; }
  if ('!*#'.includes(s[0])) { P.l.push([s[0], s.slice(1).trim()]); continue; } const m = /^([a-z]+)(?:\(([a-z]+)\))?: (.*)$/.exec(s); P.l.push(m ? [m[1], m[3], m[2] || 'calmo'] : ['', s]);
} }
// fatti: p di chi si parla, t come sta scritto nel taccuino, d come lo si dice a voce per far riconoscere una cosa
export const FATTI = {
  irma_corriera: { p: 'irma', t: 'Irma aspetta la corriera delle 23:55. Non passa mai.', d: 'Lei aspetta la corriera delle ventitré e cinquantacinque.' },
  irma_neve: { p: 'irma', t: 'Per Irma la strada è chiusa per neve. Ha gli stivali con il pelo.', d: 'Lei è arrivata con la neve.' },
  irma_punto: { p: 'irma', t: 'Irma lascia un punto sbagliato in ogni lavoro, alla settima riga.', d: 'C’è un punto sbagliato, alla settima riga.' },
  irma_lettera: { p: 'irma', t: 'Nella stanza 1 c’è una lettera di Villa Serena, casa di riposo: aspettano Irma per il 15 novembre.' },
  mei_ponte: { p: 'mei', t: 'Mei dice che la strada è chiusa per il ponte: due campate giù.', d: 'Lei è fermo per il ponte.' },
  mei_nastro: { p: 'mei', t: 'Mei aggiusta tutto con lo stesso nastro rosso: due giri e mezzo, tagliati coi denti.', d: 'Il nastro rosso è girato due volte e mezzo, e tagliato coi denti.' },
  mei_freni: { p: 'mei', t: 'Mei dice che ha i freni rotti. I freni sono a posto.', d: 'Lei ha i freni rotti.' },
  nadia_autobotte: { p: 'nadia', t: 'Per Nadia la strada è chiusa da un’autobotte rovesciata.', d: 'Lei si è fermata per un’autobotte.' },
  nadia_tre: { p: 'nadia', t: 'Nadia tiene gli orologi avanti di tre minuti.', d: 'Va avanti di tre minuti. Esatti.' },
  nadia_lettera: { p: 'nadia', t: 'Nella stanza 3 c’è una lettera di dimissioni, firmata e mai spedita.' },
  dario_blocco: { p: 'dario', t: 'Dario faceva l’autostop. Uno sciopero dei camionisti ha bloccato la strada.', d: 'Tu facevi l’autostop.' },
  dario_gruccia: { p: 'dario', t: 'Dario ha tagliato una gruccia della lavanderia per farne un’antenna.', d: 'L’antenna è il gancio di una gruccia.' },
  dario_soldi: { p: 'dario', t: 'Nello zaino di Dario c’è una busta di soldi con scritto «gomme invernali».' },
  ugo_piena: { p: 'ugo', t: 'Per Ugo la strada è chiusa per la piena del torrente.', d: 'Lei è fermo per la piena.' },
  ugo_verde: { p: 'ugo', t: 'Ugo scrive alla moglie in inchiostro verde. A metà lettera continua a matita.', d: 'Scrive in verde. Come la prima metà delle sue lettere.' },
  ugo_lavoro: { p: 'ugo', t: 'Ugo è stato licenziato da tre mesi. A casa non lo sanno.' },
  agnese_frana: { p: 'agnese', t: 'Agnese misura la frana per la Provincia. È di questa notte, come te.', d: 'Tu lavori per la Provincia.' },
  agnese_14: { p: 'agnese', t: 'I paletti di Agnese vanno da 1 a 15. Manca il 14: ci aveva messo il suo ombrello.', d: 'Sul manico c’è scritto 14. Come il paletto che manca.' },
  agnese_perizia: { p: 'agnese', t: 'Nella stanza 7 c’è la perizia di ottobre: «versante stabile». La firma è di Agnese.' },
  siede: { p: 'amedeo', t: 'Nessuno ha mai visto Amedeo seduto. Dice che dormirà quando si libera una stanza.', d: 'Lei non si siede mai.' },
  bicchieri: { p: 'amedeo', t: 'Amedeo parla dei bicchieri come chi li ha venduti.', d: 'Lei di bicchieri se ne intende.' },
  muro: { p: 'amedeo', t: 'Dietro la porta «Direzione» c’è un muro. Amedeo non ha una stanza.', d: 'Dietro la porta della direzione c’è un muro.' },
  cartolina: { p: 'amedeo', t: 'In soffitta c’è la valigia di A. Lanza, campionario di cristalleria. Dentro, una cartolina mai spedita del 14 novembre 1974: «Mi hanno dato la nove. Arrivo domani».', d: 'Ha scritto una cartolina: «Mi hanno dato la nove. Arrivo domani».' },
  registro: { p: '', t: 'Il registro grande ha due colonne: OFFERTO e TRATTENUTO. La prima riga è del 14 novembre 1974: Lanza Amedeo, stanza nove.' },
  anni: { p: '', t: 'Il 14 novembre è lo stesso per tutti. L’anno no.' },
  sopra: { p: '', t: 'In soffitta ci sono sessanta centimetri d’aria e le impronte delle tue scarpe.' },
  specchio: { p: '', t: 'Nello specchio del bagno c’è la stanza com’era la notte prima.' },
  lettere: { p: '', t: 'PRIMAVERA ha nove lettere e il motel nove stanze. Quando rendi una cosa, la lettera di quella stanza si riaccende.' },
  famiglia: { p: '', t: 'Alle 4:10 arriva una famiglia con una bambina che dorme. Si può dirle di non fermarsi.' },
};
