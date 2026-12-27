// Il percorso: capitoli, livelli e prove create al momento. Tutto senza disegno, si prova con node.
import { MODI, analizza, interv, usabili, vuota } from './regole.js';
import { caso, migliore, cerca, nuovoCanto, ambito, ossa } from './risolvi.js';
import { FUX, WIKI, leggi } from './dati.js';
const { abs, floor, min } = Math, uno = (L, r) => L[floor(r() * L.length)], mescola = (L, r) => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const copia = V => V.map(b => ({ r: b.r, l: b.l, n: b.n.slice() }));
export const ANT = ['re', 'mi', 'fa', 'sol', 'la', 'do'], NUO = ['DO', 'SOL', 'FA', 'RE', 'lam', 'rem', 'mim', 'solm'];
// i canti storici, senza doppioni
export const STORICI = (() => { const v = new Set(), o = []; for (const q of [...FUX, ...WIKI].map(leggi)) { const h = q.cf.join(); if (v.has(h)) continue; v.add(h); o.push({ cf: q.cf, modo: q.modo, fig: q.fig }); } return o; })();
export const storica = (cf, sp, sopra) => { const q = FUX.map(leggi).find(q => q.sp === sp && q.sopra === sopra && q.cf.join() === cf.join()); return q ? { V: q.V, fig: q.fig } : null; };

// ---- capitoli e livelli. L = [titolo, lezione, esempio, prove]; prova = [tipo, dati]
// dem: 0 = esempio giusto, 1 = suoni da ascoltare, 2 = errore fatto apposta
const es = (cf, v, sp = 1, su = 1, modo = 'do', dem = 0) => ({ cf, v, sp, su, modo, dem });
export const CAP = [
  { t: 'Due suoni', d: 'Il ponte e il ruscello', L: [
    ['Scegli la nota giusta', ['Due voci cantano insieme. Una è già scritta: si chiama canto dato. L’altra la componi tu.', 'Ascolta le tre note e scegli quella che sta bene con il canto. Fidati dell’orecchio.'], es('60 62 64 62 60', '67 65 67 71 72'), [['scegli', { n: 6, no: ['battere'] }, 4]]],
    ['Riposo o attrito', ['Certi suoni insieme riposano: si chiamano consonanze. Altri fanno attrito: sono dissonanze.', 'Nessuna delle due è brutta. Ma la dissonanza va usata con cura, e per questo bisogna riconoscerla subito.'], es('60 60', '64 62', 1, 1, 'do', 1), [['cons', { I: [3, 4, 7, 9, 12, 1, 2, 11] }, 6]]],
    ['Vuoto o pieno', ['L’ottava e la quinta suonano vuote e ferme, come una stanza di pietra: sono consonanze perfette.', 'La terza e la sesta suonano calde: sono consonanze imperfette.'], es('60 60 60 60', '72 67 64 69', 1, 1, 'do', 1), [['int', { I: [3, 5, 8] }, 6]]],
    ['Terza o sesta', ['Terza e sesta sono parenti: tutte e due calde. La terza è stretta, la sesta è larga.', 'Se fatichi, canta dentro di te la nota bassa, poi sali fino all’altra.'], es('60 60 60 60', '64 69 63 68', 1, 1, 'do', 1), [['int', { I: [3, 6, 8] }, 6]]],
    ['Quarta e tritono', ['La quarta sembra tranquilla, ma con due voci sole vuole muoversi: qui conta come dissonanza.', 'Il tritono sono tre toni: fa e si. È il suono più teso di tutti.'], es('60 65', '65 71', 1, 1, 'do', 1), [['cons', { I: [5, 6, 7, 3, 4, 8, 9, 10] }, 7]]],
    ['Riempi il buco', ['Ora scrivi tu. Metti il dito sulla colonna vuota e trascina in su o in giù: senti la nota mentre la muovi.', 'All’inizio di ogni battuta serve una consonanza: terza, quinta, sesta o ottava.'], es('60 62 64 62 60', '67 65 67 71 72'), [['completa', { n: 6, k: 1 }, 2], ['completa', { n: 6, k: 2 }, 2]]],
    ['Il ponte', ['Fine del primo tratto. Un po’ di tutto.'], null, [['cons', { I: [3, 4, 5, 7, 8, 9, 12, 2, 10, 6] }, 2], ['int', { I: [3, 5, 6, 8] }, 2], ['scegli', { n: 7, no: ['battere'] }, 1], ['completa', { n: 7, k: 2 }, 1]]]] },
  { t: 'Come si muovono', d: 'I campi e i cipressi', L: [
    ['Insieme o contro', ['Moto contrario: una voce sale e l’altra scende. È il più bello, perché le voci si distinguono.', 'Moto retto: vanno tutte e due dalla stessa parte.'], es('60 62 64', '72 71 67', 1, 1, 'do', 1), [['moto', { M: ['contrario', 'retto'] }, 6]]],
    ['Quattro modi di andare', ['Moto obliquo: una voce sta ferma e l’altra si muove.', 'Moto parallelo: vanno dalla stessa parte tenendo la stessa distanza.'], es('60 62 62 64', '67 67 69 71', 1, 1, 'do', 1), [['moto', { M: ['contrario', 'retto', 'obliquo', 'parallelo'] }, 6]]],
    ['Quinte parallele', ['Due quinte di fila nello stesso verso: le voci si incollano e sembrano una sola.', 'È l’errore più famoso della musica. Senti come il suono diventa di colpo vuoto.'], es('60 62 64', '67 69 71', 1, 1, 'do', 2), [['quale', { id: 'parallele', n: 6 }, 4]]],
    ['Quinte e ottave nascoste', ['Se le due voci vanno nello stesso verso e arrivano a una quinta o a un’ottava, l’orecchio indovina le parallele nascoste in mezzo.', 'Alla quinta e all’ottava si arriva per moto contrario.'], es('60 67', '64 74', 1, 1, 'do', 2), [['quale', { id: 'nascoste', n: 6 }, 2], ['scegli', { n: 7, no: ['nascoste', 'parallele'] }, 3]]],
    ['Trova il punto', ['Ascolta tutto e tocca la battuta dove c’è l’errore. Puoi riascoltare quante volte vuoi.'], null, [['dove', { ids: ['parallele', 'nascoste', 'battere'], n: 7 }, 4]]],
    ['Aggiusta', ['Qui una nota è sbagliata. Spostala finché tutto torna a posto.', 'Il tasto Controlla dice che cosa non va e perché.'], null, [['aggiusta', { ids: ['parallele', 'nascoste', 'battere'], n: 8 }, 4]]],
    ['I cipressi', ['Fine del secondo tratto.'], null, [['moto', { M: ['contrario', 'retto', 'obliquo', 'parallelo'] }, 2], ['dove', { ids: ['parallele', 'nascoste', 'battere'], n: 8 }, 1], ['completa', { n: 8, k: 3 }, 2]]]] },
  { t: 'La linea', d: 'Le terrazze degli ulivi', L: [
    ['Gradi e salti', ['Una melodia che cammina di nota in nota si canta facilmente. Ogni tanto un salto le dà vita.', 'Non si salta di settima né di tritono: una voce fatica a prenderli.'], es('60 62 64 65 64 62 60', '67 65 72 69 71 71 72'), [['scegli', { n: 7, no: ['salto'] }, 3], ['quale', { id: 'salto', n: 7 }, 2]]],
    ['Dopo un salto, si torna', ['Un salto grande è come una palla lanciata: poi torna indietro.', 'Dopo una quinta o più, fai un passo nel verso opposto.'], es('60 62 60 64 65 62 60', '67 65 72 71 69 71 72'), [['completa', { n: 8, k: 2, con: 1 }, 4]]],
    ['Una cima sola', ['Una bella melodia ha un solo punto più alto, come una collina.', 'Prova a sentire dove sale e dove riposa.'], es('62 65 64 62 65 64 62', '69 74 76 77 74 73 74', 1, 1, 're'), [['completa', { n: 8, k: 3, con: 1 }, 3]]],
    ['Cominciare e finire', ['Si comincia con unisono, quinta o ottava. Sotto il canto solo unisono o ottava.', 'Si finisce sempre con unisono o ottava.'], es('62 65 64 62', '62 69 73 74', 1, 1, 're'), [['aggiusta', { ids: ['inizio', 'fine'], n: 7 }, 2], ['completa', { n: 7, bordi: 1 }, 2]]],
    ['La porta di casa', ['Nelle ultime due note una voce scende di un grado e l’altra sale di un grado: è la cadenza.', 'La nota che sale deve stare a un semitono da casa: per questo spesso prende un diesis. Usa il tasto ♯♭.'], es('62 65 64 62', '69 69 73 74', 1, 1, 're'), [['aggiusta', { ids: ['sensibile', 'cadenza'], n: 7, modi: ['re', 'sol', 'la'] }, 4]]],
    ['Gli ulivi', ['Fine del terzo tratto.'], null, [['dove', { ids: ['parallele', 'nascoste', 'battere', 'salto', 'sensibile'], n: 8 }, 2], ['aggiusta', { ids: ['parallele', 'nascoste', 'salto', 'cadenza'], n: 8 }, 1], ['completa', { n: 8, k: 4 }, 1]]]] },
  { t: 'Prima specie', d: 'Il paese con il campanile', L: [
    ['Nota contro nota', ['Prima specie: a ogni nota del canto ne rispondi una sola. Sempre una consonanza.', 'Nel mezzo preferisci terze e seste: sono calde. Quinte e ottave tienile per i bordi.'], es('62 65 67 65 64 62', '74 69 71 74 73 74', 1, 1, 're'), [['completa', { n: 6, k: 4 }, 3]]],
    ['La tua prima voce', ['Una voce intera, su un canto corto.', 'Comincia dai bordi: la prima nota, le ultime due, la cima. Poi unisci.'], null, [['scrivi', { sp: 1, fig: 'w1' }, 1], ['scrivi', { sp: 1, n: 7 }, 1]]],
    ['Non più di tre', ['Terze o seste di fila sono dolci, ma dopo tre una voce copia l’altra.', 'I consigli pesano meno degli errori, però fanno la differenza fra giusto e bello.'], es('60 62 64 65 64 62 60', '67 65 67 69 72 71 72'), [['scrivi', { sp: 1, n: 8 }, 2]]],
    ['Scrivere sotto', ['Adesso il canto sta sopra e tu scrivi la voce bassa.', 'Attenzione: sotto non si comincia con la quinta.'], es('62 65 67 65 64 62', '62 62 60 57 61 62', 1, 0, 're'), [['completa', { n: 7, k: 3, su: 0 }, 1], ['scrivi', { sp: 1, n: 7, su: 0 }, 1]]],
    ['Il canto di Fux', ['Questo canto in re è quello con cui comincia il libro di Fux, del 1725. Ci hanno studiato generazioni di musicisti.', 'Alla fine puoi confrontare la tua voce con la sua.'], null, [['scrivi', { sp: 1, fig: '5' }, 1]]],
    ['Il modo di mi', ['Ogni modo ha il suo carattere. Quello di mi, il frigio, finisce senza diesis: il semitono è già nel canto.'], es('64 65 64', '71 74 76', 1, 1, 'mi'), [['scrivi', { sp: 1, n: 8, modi: ['mi'] }, 1], ['dove', { ids: ['parallele', 'nascoste', 'battere', 'salto', 'cadenza'], n: 8 }, 2]]],
    ['Il campanile', ['Fine della prima specie: due voci intere, una sopra e una sotto.'], null, [['scrivi', { sp: 1, n: 9, su: 1 }, 1], ['scrivi', { sp: 1, n: 9, su: 0 }, 1]]]] },
  { t: 'Seconda specie', d: 'Il bosco di pini', L: [
    ['Due contro una', ['Ora per ogni nota del canto ne scrivi due. La prima cade sul battere e deve essere consonante.', 'La seconda è libera: può essere una dissonanza, se ci passi sopra camminando. È la nota di passaggio.'], es('60 59 57 62 60', '0:4 67:4 71:4 74:4 72:4 71:4 69:4 71:4 72', 2), [['scegli', { sp: 2, n: 6, no: ['saltodiss', 'battere'] }, 4]]],
    ['Passarci sopra', ['La dissonanza si prende di grado e si lascia di grado, nello stesso verso.', 'Se la prendi o la lasci con un salto, resta appesa.'], es('60 64 62 65 64 62 60', '0:4 67:4 72:4 71:4 74:4 71:4 69:4 71:4 72:4 67:4 69:4 71:4 72', 2), [['quale', { id: 'saltodiss', sp: 2, n: 6 }, 2], ['aggiusta', { ids: ['saltodiss'], sp: 2, n: 7 }, 2]]],
    ['Una pausa per cominciare', ['Si può cominciare con mezza battuta di silenzio: così si sente subito che le voci sono due.'], es('62 65 64 62', '0:4 69:4 74:4 72:4 76:4 73:4 74', 2, 1, 're'), [['completa', { sp: 2, n: 7, k: 4 }, 3]]],
    ['Quinte coperte male', ['Una nota in mezzo copre solo in parte due quinte sui battere. Una volta passa, due no.'], es('60 62 64 62 60', '0:4 67:4 65:4 69:4 72:4 67:4 69:4 71:4 72', 2), [['dove', { ids: ['parallele', 'nascoste', 'battere', 'saltodiss'], sp: 2, n: 7 }, 2], ['completa', { sp: 2, n: 7, k: 5 }, 2]]],
    ['Che specie è?', ['Prima specie: una nota contro una. Seconda: due contro una. Ascolta il passo della voce che si muove.'], null, [['specie', { S: [1, 2], n: 6 }, 3], ['scrivi', { sp: 2, fig: 'w1' }, 1]]],
    ['Sotto, in due', ['La voce bassa con due note per battuta: è il passo di chi accompagna camminando.'], es('62 65 67 65 64 62', '0:4 62:4 57:4 62:4 64:4 52:4 53:4 55:4 57:4 61:4 62', 2, 0, 're'), [['completa', { sp: 2, n: 7, k: 6, su: 0 }, 1], ['scrivi', { sp: 2, n: 7, su: 0 }, 1]]],
    ['I pini', ['Fine della seconda specie.'], null, [['aggiusta', { ids: ['saltodiss', 'battere', 'parallele', 'nascoste'], sp: 2, n: 8 }, 1], ['scrivi', { sp: 2, n: 8 }, 1]]]] },
  { t: 'Terza specie', d: 'La sorgente e la cascata', L: [
    ['Quattro contro una', ['Quattro note per ogni nota del canto. La voce scorre come acqua.', 'La prima delle quattro è consonante. Le altre possono passare sulla dissonanza, sempre per grado.'], es('60 57 60 62 60', '60:2 62:2 64:2 65:2 69:2 67:2 71:2 69:2 67:2 69:2 71:2 72:2 71:2 74:2 72:2 71:2 72', 3), [['scegli', { sp: 3, n: 6, no: ['saltodiss', 'battere'] }, 4]]],
    ['Andare e tornare', ['Nota di volta: un passo fuori e subito indietro. Nella terza specie è permessa.'], es('60 62 60 62 60', '67:2 65:2 69:2 67:2 65:2 64:2 65:2 67:2 69:2 72:2 71:2 69:2 65:2 67:2 69:2 71:2 72', 3), [['completa', { sp: 3, n: 6, k: 3 }, 3]]],
    ['La cambiata', ['C’è una sola figura che lascia la dissonanza con un salto: la cambiata. Scende di un grado, salta giù di una terza, poi risale.', 'Sopra il canto suona 8–7–5–6. L’orecchio la accetta perché subito si torna indietro.'], es('60 57 60 62 60', '72:2 71:2 67:2 69:2 72:2 71:2 69:2 70:2 69:2 71:2 72:2 74:2 71:2 72:2 69:2 71:2 72', 3), [['cambiata', { giusta: 1 }, 3], ['quale', { id: 'saltodiss', sp: 3, n: 5 }, 1]]],
    ['Doppia nota di volta', ['Una nota, quella sopra, quella sotto, e di nuovo la prima: gira attorno alla nota principale.', 'Poi continua per grado.'], es('60 65 64 62 60', '67:2 69:2 65:2 67:2 69:2 71:2 72:2 74:2 76:2 72:2 71:2 69:2 71:2 67:2 69:2 71:2 72', 3), [['cambiata', { doppia: 1 }, 2], ['completa', { sp: 3, n: 6, k: 5 }, 2]]],
    ['Non incantarti', ['Tante note tentano di girare in tondo. Dà una meta alla linea: una salita, una cima, una discesa.'], null, [['dove', { ids: ['saltodiss', 'battere', 'parallele', 'nascoste', 'salto'], sp: 3, n: 6 }, 2], ['completa', { sp: 3, n: 7, k: 9 }, 1]]],
    ['Una cascata tua', ['Una voce intera di terza specie, su un canto corto.'], null, [['scrivi', { sp: 3, fig: 'w1' }, 1]]],
    ['La cascata', ['Fine della terza specie.'], null, [['specie', { S: [1, 2, 3], n: 6 }, 2], ['aggiusta', { ids: ['saltodiss', 'battere'], sp: 3, n: 7 }, 1], ['scrivi', { sp: 3, n: 7 }, 1]]]] },
  { t: 'Quarta specie', d: 'Il ponte sospeso', L: [
    ['Tenere la nota', ['La tua nota comincia a metà battuta e resta ferma mentre il canto si muove. Si chiama sospensione.', 'Quando il canto cambia, la nota tenuta diventa tesa. Poi scende di un grado e si riposa.'], es('62 64 62', '0:4 74:4~ 74:4 73:4 74', 4, 1, 're'), [['scegli', { sp: 4, n: 6, no: ['risolve', 'prepara'] }, 4]]],
    ['Preparare, tendere, scendere', ['Tre momenti: la nota nasce consonante, diventa dissonante, scende di un grado.', 'Se non scende, resta un braccio teso che nessuno abbassa.'], es('65 67 69 67 65', '0:4 72:4~ 72:4 70:4 72:4 77:4~ 77:4 76:4 77', 4, 1, 'FA'), [['quale', { id: 'risolve', sp: 4, n: 6 }, 3], ['completa', { sp: 4, n: 6, k: 2 }, 1]]],
    ['Sette sei, quattro tre', ['Sopra il canto le più belle sono 7–6 e 4–3: finiscono su sesta e terza, calde.', 'Il 9–8 finisce sull’ottava, vuota: usala poco.'], es('60 64 62 60 62 60', '0:4 67:4~ 67:4 72:4~ 72:4 70:4~ 70:4 69:4~ 69:4 71:4 72', 4), [['completa', { sp: 4, n: 7, k: 3 }, 3]]],
    ['Sotto: due tre', ['Quando scrivi sotto, la sospensione bella è 2–3: le voci si stringono e poi respirano.'], es('62 65 64 62', '0:4 62:4~ 62:4 62:4~ 62:4 61:4 62', 4, 0, 're'), [['completa', { sp: 4, n: 7, k: 3, su: 0 }, 2], ['quale', { id: 'risolve', sp: 4, n: 7, su: 0 }, 1]]],
    ['Slegare', ['A volte la catena non può continuare: allora si slega e si riparte. Il tasto Lega unisce o separa la nota dalla battuta dopo.'], null, [['aggiusta', { ids: ['risolve', 'prepara', 'nascoste', 'parallele'], sp: 4, n: 7 }, 3]]],
    ['La tua catena', ['Una voce intera di note legate. Prova a cercare quante più tensioni puoi.'], null, [['scrivi', { sp: 4, fig: 'w1' }, 1], ['specie', { S: [1, 2, 4], n: 6 }, 2]]],
    ['Il ponte sospeso', ['Fine della quarta specie: il canto di Fux in re, con le sospensioni.'], null, [['dove', { ids: ['risolve', 'prepara', 'parallele', 'nascoste', 'battere'], sp: 4, n: 7 }, 1], ['scrivi', { sp: 4, fig: '5' }, 1]]]] },
  { t: 'Quinta specie', d: 'Le rose e gli allori', L: [
    ['Tutto insieme', ['La quinta specie si chiama contrappunto fiorito: mescola tutte le altre.', 'Il ritmo cambia battuta per battuta, e la voce diventa una vera melodia.'], es('62 65 67 65 64 62', '0:4 69:4 74:4 72:4 71:2 72:2 74:2 76:2 77:2 76:2 74:4~ 74:2 73:1 71:1 73:4 74', 5, 1, 're'), [['completa', { sp: 5, n: 6, k: 4 }, 3]]],
    ['Le crome', ['Le crome vanno a due a due, su un tempo debole, camminando per grado. Sono un ornamento, non una corsa.'], es('60 62 60 57 62 60', '0:4 67:4 65:2 62:1 64:1 65:2 67:2 69:4 67:4~ 67:2 65:2 72:2 71:2 69:4 71:4 72', 5), [['scegli', { sp: 5, n: 6, no: ['crome', 'saltodiss', 'battere'] }, 3], ['completa', { sp: 5, n: 6, k: 6 }, 1]]],
    ['Sospensione ornata', ['La tensione può sciogliersi con un piccolo giro: tocca subito la nota buona, scende ancora e ci torna.'], es('62 64 62', '0:4 74:4~ 74:2 73:1 71:1 73:4 74', 5, 1, 're'), [['completa', { sp: 5, n: 7, k: 5 }, 2], ['quale', { id: 'risolve', sp: 5, n: 6 }, 1]]],
    ['Scegliere il ritmo', ['Adesso il ritmo lo decidi tu: tocca una battuta, poi il tasto Ritmo.', 'Non ripetere lo stesso ritmo per tre battute.'], null, [['scrivi', { sp: 5, fig: 'w1' }, 1]]],
    ['Che specie è? Tutte e cinque', ['Una contro una, due, quattro, legate, miste. Ascolta.'], null, [['specie', { S: [1, 2, 3, 4, 5], n: 6 }, 5]]],
    ['Fiorire sotto', ['Il canto sta sopra, la voce bassa fiorisce.'], null, [['completa', { sp: 5, n: 7, k: 8, su: 0 }, 1], ['scrivi', { sp: 5, n: 7, su: 0 }, 1]]],
    ['Gli allori', ['Una quinta specie intera sul canto di Fux in re. Poi confrontala con la sua.'], null, [['scrivi', { sp: 5, fig: '5' }, 1]]]] },
  { t: 'Maggiore e minore', d: 'Il tempio in cima', L: [
    ['Dai modi alle tonalità', ['Con il tempo i modi antichi sono diventati due: maggiore e minore. Le regole restano le stesse.', 'Qualche diesis o bemolle sta scritto all’inizio del rigo e vale sempre.'], es('67 69 71 69 67', '74 72 74 78 79', 1, 1, 'SOL'), [['scrivi', { sp: 1, n: 8, modi: ['SOL', 'FA', 'RE'] }, 1], ['completa', { sp: 2, n: 8, k: 5, modi: ['DO', 'FA', 'SOL'] }, 1]]],
    ['Il minore', ['In minore la settima nota si alza prima della fine: serve il diesis, come nel modo di re.', 'Se la voce sale per gradi, si alza anche la nota prima: così non c’è uno scalino troppo largo.'], es('69 72 71 69 72 71 69', '0:4 76:4~ 76:4 74:2 76:2 79:2 77:2 74:2 76:2 77:4 79:2 81:2~ 81:4 79:2 76:2 78:4 80:4 81', 5, 1, 'lam'), [['aggiusta', { ids: ['sensibile', 'salto'], sp: 1, n: 8, modi: ['lam', 'rem', 'mim', 'solm'] }, 2], ['scrivi', { sp: 1, n: 8, modi: ['lam', 'rem'] }, 1]]],
    ['Legature in minore', ['Nel minore le sospensioni sono ancora più intense.'], null, [['completa', { sp: 4, n: 8, k: 4, modi: ['rem', 'mim', 'lam', 'solm'] }, 1], ['scrivi', { sp: 4, n: 7, modi: ['rem', 'lam'] }, 1]]],
    ['Orecchio di chi compone', ['Trova l’errore in mezzo a tante note, e riconosci le specie.'], null, [['dove', { ids: ['parallele', 'nascoste', 'saltodiss', 'risolve', 'battere', 'salto'], sp: 5, n: 7 }, 3], ['specie', { S: [1, 2, 3, 4, 5], n: 7 }, 2]]],
    ['Un canto lungo', ['Una quinta specie in maggiore, su un canto più lungo.'], null, [['scrivi', { sp: 5, n: 10, modi: ['DO', 'SOL', 'FA', 'RE'] }, 1]]],
    ['La cima', ['L’ultima salita: una quinta specie intera, in minore, dodici battute. Da qui in poi la musica è tua: c’è la sala libera.'], null, [['scrivi', { sp: 5, n: 12, modi: ['lam', 'rem', 'mim', 'solm'] }, 1]]]] }
];
export const LIV = CAP.flatMap((c, i) => c.L.map(([t, x, e, p], j) => ({ t, x, e, p, cap: i, j }))); LIV.forEach((l, i) => { l.n = i + 1; });
export const prove = L => L.p.flatMap(([k, d, q]) => Array.from({ length: q }, () => [k, d]));
export const esempio = e => { const q = leggi(['', e.sp, e.modo, e.su, e.cf, e.v]); return q; };

// ---- creare una prova
// un canto dato con almeno una soluzione senza errori: la soluzione viaggia insieme al canto
export function base(d, r) {
  for (let g = 0; g < 40; g++) {
    const sp = d.sp || 1, sopra = d.su !== undefined ? !!d.su : r() < .62; let cf, modo, fig = '', su = sopra; if (d.fig) { const q = [...FUX, ...WIKI].map(leggi).find(q => q.fig === d.fig); cf = q.cf; modo = q.modo; su = q.sopra; fig = q.fig; } else { modo = uno(d.modi || ANT, r); cf = nuovoCanto(modo, d.n || 8, floor(r() * 1e9), su ? uno([55, 60, 62], r) : uno([62, 65], r)); } if (!cf) continue;
    const m = migliore(cf, modo, su, sp, { seme: floor(r() * 1e9), giri: sp === 5 ? 6 : 2 }); if (m) return { cf, modo, sopra: su, sp, V: m.V, voto: m.voto, fig };
  } throw new Error('nessun canto');
}
const an = (b, V) => analizza(b.cf, V, b.modo, b.sopra, b.sp);
const liberi = (b, solo) => ossa(b.V.map(x => ({ ...x, n: x.n.map(() => null) }))).map((o, i, A) => ({ i, pos: o.pos, t: o.t, bordo: !i || i >= A.length - (b.sp === 1 ? 2 : 3) })).filter(o => solo ? 1 : !o.bordo);
const metti = (V, pos, p) => { for (const [i, j] of pos) V[i].n[j] = p; return V; };
const note = (b) => { const [lo, hi] = ambito(b.cf, b.sopra), U = usabili(b.modo), o = []; for (let p = lo; p <= hi; p++) if (U.has(p % 12)) o.push(p); return o; };
// infila un errore preciso cambiando una nota sola: { V, prob, pos } o null
export function guasta(b, ids, r) {
  const L = [], O = liberi(b, 1), N = note(b), D = MODI[b.modo]; for (const o of O) { const p0 = b.V[o.pos[0][0]].n[o.pos[0][1]]; for (const p of N) { if (p === p0 || abs(p - p0) > 9 || D.x.includes(p % 12) && p % 12 !== D.sens) continue; const V = metti(copia(b.V), o.pos, p), A = an(b, V); if (!A.errori || A.errori > 2) continue; const G = A.P.filter(q => q.grave), q = G.find(q => ids.includes(q.id)); if (!q || G[0].id !== q.id && G.length > 1) continue; L.push({ V, prob: q, pos: o.pos, era: p0, e: A.errori, c: A.consigli, id: q.id }); } }
  if (!L.length) return null; const ch = uno([...new Set(L.map(x => x.id))], r), M = L.filter(x => x.id === ch), m1 = min(...M.map(x => x.e)); return uno(M.filter(x => x.e === m1), r);
}
const TIPI = ['Unisono', 'Seconda', 'Terza', 'Quarta', 'Quinta', 'Sesta', 'Settima', 'Ottava'];
export function crea(k, d, seme) {
  const r = caso(seme);
  if (k === 'cons' || k === 'int') { const LI = { 3: [3, 4], 5: [7], 6: [8, 9], 8: [12] }, basso = 55 + floor(r() * 10); if (k === 'cons') { const s = uno(d.I, r), si = [3, 4, 7, 8, 9, 12].includes(s); return { k, a: basso, b: basso + s, o: ['Consonanza', 'Dissonanza'], ok: si ? 0 : 1, sp: s }; } const g = uno(d.I, r), s = uno(LI[g], r); return { k, a: basso, b: basso + s, o: d.I.map(x => TIPI[x - 1]), ok: d.I.indexOf(g), sp: s }; }
  if (k === 'moto') { const m = uno(d.M, r); for (let g = 0; g < 400; g++) { const a = 55 + floor(r() * 9), s = uno([3, 4, 7, 8, 9, 12], r), x = uno([-5, -4, -3, -2, 2, 3, 4, 5], r); let y; if (m === 'obliquo') y = 0; else if (m === 'parallelo') y = x; else if (m === 'contrario') y = -uno([2, 3, 4, 5], r) * Math.sign(x); else { y = uno([2, 3, 4, 5, 7], r) * Math.sign(x); if (abs(y - x) < 2) continue; } const f = r() < .5 && m === 'obliquo', A = [a, a + (f ? 0 : x)], B = [a + s, a + s + (f ? x : y)], z = B[1] - A[1]; if (![3, 4, 7, 8, 9, 12, 15, 16].includes(z)) continue; return { k, A, B, o: d.M.map(x => x[0].toUpperCase() + x.slice(1)), ok: d.M.indexOf(m) }; } }
  if (k === 'specie') { const sp = uno(d.S, r), b = base({ ...d, sp }, r); return { k, ...b, o: d.S.map(s => ['', 'Prima', 'Seconda', 'Terza', 'Quarta', 'Quinta'][s]), ok: d.S.indexOf(sp) }; }
  if (k === 'cambiata') return cambiata(d, r);
  for (let giro = 0; giro < 60; giro++) {
    const b = base(d, r);
    if (k === 'scrivi') { const V = vuota(b.sp, b.cf.length); if (b.sp === 5) for (let i = 1; i < V.length - 1; i++) V[i].l = 0; return { k, ...b, S: b.V, V }; }
    if (k === 'completa') { const O = liberi(b, d.bordi); let T; if (d.bordi) T = O.filter(o => o.bordo); else { const n = min(d.k, O.length), da = floor(r() * (O.length - n + 1)); T = r() < .5 || b.sp > 2 ? O.slice(da, da + n) : mescola(O, r).slice(0, n); } const V = copia(b.V), L = []; for (const o of T) { metti(V, o.pos, null); L.push(...o.pos); } return { k, ...b, S: b.V, V, L }; }
    if (k === 'scegli') { const O = mescola(liberi(b, b.sp === 1 && b.cf.length < 5), r), N = note(b), D = MODI[b.modo]; for (const o of O) { const p0 = b.V[o.pos[0][0]].n[o.pos[0][1]], F = []; for (const p of N) { if (p === p0 || abs(p - p0) > (b.sp === 1 ? 9 : 7) || D.x.includes(p % 12)) continue; const A = an(b, metti(copia(b.V), o.pos, p)), q = A.P.filter(q => q.grave); if (q.length && d.no.includes(q[0].id)) F.push([p, q[0].id]); } if (F.length < 2) continue; const S = mescola(F, r), x = S[0], y = S.find(z => z[1] !== x[1] && z[0] !== x[0]) || S[1], C = mescola([[p0, ''], x, y], r).sort((a, b) => a[0] - b[0]); return { k, ...b, S: b.V, V: metti(copia(b.V), o.pos, null), pos: o.pos, C: C.map(z => z[0]), perche: C.map(z => z[1]), ok: C.findIndex(z => z[0] === p0) }; } continue; }
    const g = guasta(b, d.ids || [d.id], r); if (!g) continue;
    if (k === 'quale') { const pr = r() < .5; return { k, ...b, o: ['La prima', 'La seconda'], ok: pr ? 0 : 1, A: pr ? b.V : g.V, B: pr ? g.V : b.V, G: g.V, prob: g.prob }; }
    if (k === 'dove') return { k, ...b, S: b.V, V: g.V, G: g.V, prob: g.prob, pos: g.pos };
    if (k === 'aggiusta') return { k, ...b, S: b.V, V: g.V, G: g.V, prob: g.prob, L: null };
  } return crea('completa', { sp: d.sp, n: d.n, k: 3, su: d.su, modi: d.modi }, seme + 1);
}
// la cambiata e la doppia volta: si completa la figura
function cambiata(d, r) {
  for (let g = 0; g < 200; g++) { const b = base({ sp: 3, n: 5 + floor(r() * 2), su: 1 }, r), V0 = b.V, k = 1 + floor(r() * (b.cf.length - 3)), W = copia(V0); // si prova a costruire la figura nella battuta k e a ricucire il resto
    const c = b.cf[k], N = note(b), fig = d.doppia ? [0, r() < .5 ? 1 : -1] : null, D = MODI[b.modo].d; for (const p of mescola(N.filter(p => D.includes(p % 12)), r)) { const S = N.filter(x => D.includes(x % 12)), i = S.indexOf(p), F = fig ? [p, S[i + fig[1]], S[i - fig[1]], p] : [p, S[i - 1], S[i - 3], S[i - 2]]; if (F.includes(undefined)) continue; const I = F.map(x => interv(c, x, b.modo)); if (!I[0].cons || I[1].cons || (fig ? !I[3].cons : !I[2].cons)) continue; const X = W.map((q, j) => ({ ...q, n: j === k ? F.slice() : q.n.map(() => null) })), f = cerca(b.cf, X, b.modo, true, 3, { seme: floor(r() * 1e9), largo: 60 })[0]; if (!f) continue; const V = copia(f.V), L = [[k, 2], [k, 3]]; if (fig) L.unshift([k, 1]); for (const [a, q] of L) V[a].n[q] = null; return { k: 'completa', ...b, S: f.V, V, L, fig: fig ? 'doppia volta' : 'cambiata', voto: f.voto }; } }
  return crea('completa', { sp: 3, n: 6, k: 3 }, floor(r() * 1e9));
}
// note che in quel posto non portano errori nuovi (per l'aiuto)
export function buone(q, V, pos) { const N = note(q), o = [], U = copia(V), A0 = an(q, metti(copia(V), pos, null)).P.filter(p => p.grave).length; for (const p of N) { const A = an(q, metti(U, pos, p)); if (A.P.filter(x => x.grave).length <= A0 && !(A.P.some(x => x.grave && x.pos.some(([a, b]) => a === pos[0][0] && b === pos[0][1])))) o.push(p); } return o; }
// prove dell'orecchio a livello che sale e scende da solo (1–60)
export function aOrecchio(l, i, seme) { const r = caso(seme), L = [];
  if (l < 12) L.push(['cons', { I: l < 6 ? [3, 4, 7, 9, 12, 1, 2, 11] : [3, 4, 5, 6, 7, 8, 9, 10, 12] }], ['int', { I: l < 4 ? [3, 8] : l < 8 ? [3, 5, 8] : [3, 5, 6, 8] }], ['moto', { M: l < 6 ? ['contrario', 'retto'] : ['contrario', 'retto', 'obliquo', 'parallelo'] }]);
  if (l >= 6 && l < 30) L.push(['specie', { S: l < 14 ? [1, 2, 3] : [1, 2, 3, 4, 5], n: 5 + (l > 20) }]); if (l >= 9 && l < 24) L.push(['quale', { id: uno(['parallele', 'battere', 'salto'], r), n: 5 + (l > 16) }]);
  if (l >= 14 && l < 40) L.push(['dove', { ids: l < 26 ? ['battere'] : ['parallele', 'nascoste', 'battere'], n: l < 26 ? 5 : 7 }], ['quale', { id: uno(['nascoste', 'parallele', 'sensibile'], r), n: 6 + (l > 28) }]);
  if (l >= 28) { const sp = l < 36 ? 2 : l < 44 ? 1 + floor(r() * 4) : 3 + floor(r() * 3), id = sp === 4 ? 'risolve' : sp === 1 ? 'nascoste' : uno(['saltodiss', 'battere', 'nascoste'], r); L.push(['quale', { id, sp, n: 6 + (l > 50) }], ['dove', { ids: [id, 'nascoste', 'battere', 'saltodiss', 'risolve', 'salto'], sp, n: l < 50 ? 6 : 8 }]); }
  const [k, d] = uno(L, r); return crea(k, d, floor(r() * 1e9)); }
// un esempio sbagliato (e il suo giusto) per ogni regola del libro
const DOVE_R = { saltodiss: 2, volta2: 2, vicine: 2, risolve: 4, prepara: 4, tipososp: 4, slegata: 4, crome: 5, ripetuta: 2, ottavaquinta: 3 };
export function esempioRegola(id) {
  const sp = DOVE_R[id] || 1; if (id === 'povera' || id === 'ritmo') { const cf = [62, 65, 67, 65, 64, 62], b = { cf, modo: 're', sopra: true, sp: 5 }, W = leggi(WIKI[1]).V, V = copia(leggi(WIKI[1]).V); return { ...b, S: leggi(WIKI[4]).V, G: W, V, prob: an(b, W).P.find(p => p.id === id) || { id, bat: [0, 5], pos: [], ev: [] } }; }
  for (let g = 0; g < 60; g++) { const r = caso(900 + g * 7), b = base({ sp, n: sp > 2 ? 6 : 8, modi: id === 'sensibile' || id === 'alterata' ? ['re', 'la', 'sol'] : ANT, su: id === 'incrocio' ? 1 : undefined }, r), O = liberi(b, 1), N = note(b), L = [], x0 = an(b, b.V).P.map(p => p.id); if (x0.includes(id)) continue; const T = id === 'slegata' ? b.V.map((v, k) => v.l && k ? k : 0).filter(Boolean) : O;
    for (const o of T) for (const p of id === 'slegata' ? [0] : [...N, ...(id === 'fuori' ? [61, 63, 66, 68, 70] : id === 'incrocio' || id === 'lontane' ? [b.cf[0] - 3, b.cf[0] - 1, b.cf[0] + 19, b.cf[0] + 21] : [])]) { const V = copia(b.V); if (id === 'slegata') V[o].l = 0; else { if (p === V[o.pos[0][0]].n[o.pos[0][1]]) continue; metti(V, o.pos, p); } const A = an(b, V), q = A.P.find(q => q.id === id); if (!q) continue; const G = A.P.filter(q => q.grave).length; L.push([G * 10 + A.P.length, V, q]); }
    if (!L.length) continue; L.sort((a, c) => a[0] - c[0]); if (L[0][0] > 25 && g < 40) continue; return { ...b, S: b.V, V: L[0][1], G: L[0][1], prob: L[0][2] }; }
  return null;
}
export const COPPIE_FUX = FUX.map(leggi);
