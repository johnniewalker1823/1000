// Le parole del mondo: cronache, doti, arti, Madri, profezie, aiuti.
import { CASE } from './nomi.js';
export const DOTI_T = {
  presagio: { n: 'Presagio', col: '#8fc7e8', d: 'Vede poco prima ciò che sta per accadere. Senza la Quiete, può far perdere il sonno e il senno.' },
  timbro: { n: 'Timbro', col: '#f0a35e', d: 'Una voce che si obbedisce prima di averla capita. Chi ce l’ha mente meglio degli altri.' },
  memoria: { n: 'Memoria', col: '#c6a4ea', d: 'Ricorda ciò che i suoi avi hanno vissuto, come se fosse capitato ieri.' },
  tempra: { n: 'Tempra', col: '#e27b6c', d: 'Veleni e dolore passano senza fermarsi. Regge la prova del pozzo, e resiste al comando della voce.' },
  quiete: { n: 'Quiete', col: '#9fd6a4', d: 'La mente non trema. Senza Quiete, le altre doti consumano chi le porta.' },
};
export const ARTI_T = { osservare: ['Osservare', 'Le sorelle imparano a guardare le mani prima degli occhi. Nelle udienze una di loro vi indica un segno.', 'occhio'], timbro: ['Comandare con la voce', 'Usare la voce in udienza dà meno sospetto.', 'voce'], veleno: ['Reggere il veleno', 'La prova del pozzo è più sicura, e le balie corrono meno pericoli.', 'tazza'], memoria: ['Ricordare le antenate', 'Un consiglio in più dalle Madri di prima.', 'madre'], diplomazia: ['Trattare', 'Le famiglie dicono di sì più facilmente, per questa generazione.', 'mani'], spada: ['Difendersi', 'Se una casa ci dà la caccia, più sorelle tornano vive.', 'lama'] };
export const ARTI_FRASE = { osservare: 'Chi mente guarda voi, per vedere se gli credete. Sono le mani che scappano.', timbro: 'La voce si appoggia in fondo alla gola, e si usa una volta sola.', veleno: 'Si comincia con una goccia, in autunno. In primavera si beve la tazza.', memoria: 'Si accende una lampada, si dice il nome della nonna, si aspetta.', diplomazia: 'Il sì si prepara tre stagioni prima della domanda.', spada: 'Due passi indietro, uno di lato. La porta deve restare alle spalle.' };
export const RUOLI_T = { consigliera: ['Consigliera', 'Ogni generazione: fiducia +1. Il Collegio arretra, e la casa accetta meglio le nostre unioni.', 'mani'], veritiera: ['Veritiera', 'Siede accanto al trono e ascolta. Spesso porta un segreto della casa. Serve aver superato la prova.', 'occhio'], balia: ['Balia', 'Cresce i bambini della casa: conosceremo il sangue di tutti. Se la scoprono, il sospetto sale di molto.', 'culla'] };
export const PROF_T = {
  rifugio: ['La donna con la lampada', 'Verrà una donna in grigio con una lampada accesa. Chi le aprirà la porta avrà pane per sette inverni.', 'Se le case ci daranno la caccia, qui troveremo una porta aperta.', 'lampada'],
  popolo: ['L’anno dei molti', 'Quando il fiume girerà a sinistra, quelli in fondo alla fila saranno i primi.', 'Un giorno il popolo si alzerà: la casa perderà il sospetto verso di noi, o il trono perderà il bando.', 'folla'],
  eletto: ['Chi è atteso', 'Nascerà in una casa con la porta stretta, e la gente saprà con chi dovrà sedere a tavola.', 'Una persona di questa casa sarà creduta quella attesa: l’unione che indicheremo la chiederà la piazza.', 'stella'],
};
export const MADRI_T = [
  ['Severa', 'Durante il suo governo il sospetto cala più in fretta.'], ['Mite', 'Le famiglie dicono di sì più volentieri.'], ['Astuta', 'In udienza la mezza verità non costa mai niente.'], ['Devota', 'Le profezie crescono più in fretta.'], ['Curiosa', 'Un esame del sangue gratuito a ogni generazione.'], ['Ardita', 'Un gesto in più a ogni generazione.']];
const H = c => CASE[c]?.n, W = c => CASE[c]?.m, oa = p => p.f ? 'a' : 'o', eg = p => p.f ? 'Lei' : 'Lui';
// k: [titolo, figura, testo(evento, persona, stato)]
export const CRONACA = {
  guerra: ['Guerra', 'lama', (e, p) => `I ${H(e.c)} hanno battuto i ${H(e.d)} sopra una luna senza nome.${p ? ` ${p.n} dei ${H(p.c)} non è tornat${oa(p)}. Con ${p.f ? 'lei' : 'lui'} finisce un filo dell’albero.` : ' Sono tornati quasi tutti.'}`],
  trono: ['Il trono cambia casa', 'corona', e => `Dopo la sconfitta, i ${H(e.d)} hanno lasciato il palazzo di notte. Al mattino sul trono c’erano i ${H(e.c)}. Il sigillo è lo stesso, le mani no.`],
  trono2: ['Il trono cambia casa', 'corona', e => `Le case hanno votato, e i voti erano già contati. I ${H(e.c)} siedono sul trono, i ${H(e.d)} sorridono e fanno le valigie.`],
  collegio: ['Il Collegio avanza', 'misura', e => `Su ${W(e.c)} i Misuratori hanno aperto una seconda casa bianca. La gente ci porta i neonati, perché è gratis. Finché restano, i ${H(e.c)} sospetteranno di noi.`],
  matura: ['Una profezia è matura', 'germoglio', e => `Su ${W(e.c)} un bambino ha recitato le nostre parole senza sbagliare. Nessuno gliele ha insegnate: le ha sentite dalla nonna. Ora si possono raccogliere.`],
  selva: ['Una profezia inselvatichisce', 'rovo', e => `Su ${W(e.c)} la profezia ha una strofa nuova, e non l’abbiamo scritta noi. Parla di sangue. Si può ancora potare, con un gesto.`],
  segreto: ['Un segreto', 'chiave', (e, p) => `${p.n}, veritiera dei ${H(e.c)}, ha mandato una lettera cucita in un orlo. Adesso sappiamo una cosa che i ${H(e.c)} pagherebbero per tenere nascosta.`],
  balia: ['Una sorella scoperta', 'porta', (e, p) => `I ${H(e.c)} hanno capito chi era la balia. ${p.n} è tornata a piedi dal porto, con una scarpa sola. Il sospetto è salito di molto.`],
  balia_m: ['Una sorella perduta', 'porta', (e, p) => `I ${H(e.c)} hanno capito chi era la balia. A ${p.n} hanno offerto da bere, con molta cortesia. Non è tornata.`],
  caccia: ['I ' + '{c} ci danno la caccia', 'fiamma', e => `Su ${W(e.c)} le case del Lino sono chiuse con le assi. ${e.n ? (e.n > 1 ? `${e.n} sorelle sono morte.` : 'Una sorella è morta.') : 'Le sorelle sono riuscite a partire.'} Per due generazioni con i ${H(e.c)} non si potrà trattare.`],
  fine_caccia: ['Una porta si riapre', 'porta', e => `Chi ci cacciava da ${W(e.c)} è sepolto. I nipoti dei ${H(e.c)} hanno tolto le assi alle nostre finestre e hanno chiesto, un po’ impacciati, se facciamo ancora il pane.`],
  estinta: ['Una casa senza eredi', 'foglia', (e, p) => `I ${H(e.c)} non avevano più nessuno. Hanno preso in casa ${p.n}, di un ramo che nessuno ricordava. È sangue nuovo: non ne sappiamo niente.`],
  dotato: ['Una nascita', 'stella', (e, p) => `Vent’anni fa è nat${oa(p)} ${p.n}, dei ${H(p.c)}. Porta ${e.n === 2 ? 'due' : e.n === 3 ? 'tre' : e.n === 4 ? 'quattro' : 'cinque'} doti insieme. ${eg(p)} ancora non lo sa.`],
  piccoli: ['Culle vuote', 'culla', (e, p) => `${p.n} dei ${H(p.c)} non ha passato il primo inverno.${e.n > 1 ? ` In altre case è successo altre ${e.n - 1 === 1 ? 'una volta' : e.n - 1 + ' volte'}.` : ''} Quando i genitori hanno avi in comune, le copie guaste si incontrano.`],
  presagio: ['Chi non dorme', 'occhio', (e, p) => `${p.n} dei ${H(p.c)} ha il Presagio e non ha la Quiete. Da un mese cammina di notte per i corridoi, e dice alla servitù che cosa romperà domani.`],
};
export const cronaca = (e, p) => { const [t, f, x] = CRONACA[e.k]; return { t: t.replace('{c}', H(e.c)), f, x: x(e, p) }; };
/* le Madri di prima: sei indoli, sei modi di aiutare. d: dati preparati dal gioco */
export const CONSIGLI = [
  d => d.caldo ? `I ${H(d.caldo[0])} ci guardano. Il loro sospetto è ${d.caldo[1]} su dieci, e a dieci si chiudono le porte. Ai miei tempi avrei fatto un favore, subito, senza dire perché.` : 'Nessuna casa ci guarda con troppa attenzione. È il momento di fare le cose difficili, non quelle facili.',
  d => d.cuore ? `Avete notato ${d.cuore[0]} e ${d.cuore[1]}? No, vero. Si vogliono bene, e nessuno dei due l’ha detto in casa. Un’unione così non lascia ferite.` : d.ferita ? `Penso ancora a ${d.ferita}. Quello che abbiamo fatto non è finito con quella vita: tornerà da un nipote.` : 'In questa generazione non vedo cuori impegnati di nascosto. Potete chiedere senza rompere niente.',
  d => d.falso ? `${d.falso[0]} non è figli${d.falso[2]} di chi scrivono i registri. Il sangue viene da ${d.falso[1]}. Guardate il naso, se non mi credete.` : d.rivale ? `Il Collegio ha messo radici dai ${H(d.rivale)}. Una consigliera li sposta più di cento discorsi.` : 'Tutti i padri scritti nei registri sono quelli veri, in questa generazione. Capita di rado, godetevelo.',
  d => d.prof ? `Le parole lasciate su ${W(d.prof[0])} hanno ${d.prof[1]} generazion${d.prof[1] === 1 ? 'e' : 'i'}. ${d.prof[1] >= 3 ? 'Sono mature. Un frutto maturo non aspetta per sempre.' : 'Lasciatele crescere: ne servono tre.'}` : 'Non abbiamo parole in terra, da nessuna parte. Se domani ci cacciassero, dove busseremmo?',
  d => d.coppia ? `Ho rifatto i conti di notte. Fra tutte le unioni possibili, io proverei ${d.coppia[0]} con ${d.coppia[1]}. Il perché è nel sangue di tutti e due: guardate le doti nascoste.` : 'Con chi è libero oggi non vedo un’unione che valga la pena. Meglio un esame, e aspettare.',
  d => d.guerra ? `Fra i ${H(d.guerra[0])} e i ${H(d.guerra[1])} finirà a cannonate. Se avete qualcuno di prezioso in quelle case, datelo in sposo a chi abita lontano.` : 'Nessuna guerra alle porte. Allora perché andiamo così piano?',
];
export const PROLOGO = [
  { l: 'guado', t: 'Il Guado si chiude', x: ['Le navi vanno da un mondo all’altro passando per il Guado. Le guida la Gilda dei Timonieri, e a ogni generazione i timonieri vedono un po’ meno lontano.', 'Fra dodici generazioni il Guado sarà chiuso. Le case non lo sanno. L’Ordine del Lino sì.'] },
  { l: 'scuola', t: 'L’Ordine del Lino', x: ['Per tutti siamo le donne che tengono i registri delle famiglie, certificano le nascite e danno consigli.', 'In realtà cerchiamo una persona che non è ancora nata: con cinque doti insieme, potrebbe tenere aperto il Guado. La chiamiamo il Compimento.'] },
  { l: 'corte', t: 'Dodici Madri', x: ['Ogni generazione ha una Madre che decide. Pochi gesti: un’unione proposta, una sorella mandata a corte, una profezia lasciata a un popolo.', 'L’effetto si vedrà fra due o tre generazioni, quando a decidere sarà un’altra. Adesso tocca a voi, Madre.'] },
];
export const REGOLE = [
  ['Le doti', 'dna', 'Ogni persona ha due copie di ogni dote: una dal padre, una dalla madre. <b>Timbro, Tempra e Quiete</b>: ne basta una. <b>Presagio e Memoria</b>: ne servono due. Chi ne ha una sola non lo mostra, ma può passarla ai figli: è un portatore nascosto.'],
  ['I segni sull’albero', 'stella', 'Sotto ogni medaglia ci sono cinque punti, uno per dote, sempre nello stesso ordine. <b>Pieno</b>: ha la dote. <b>Mezzo</b>: la porta nascosta, di sicuro. <b>Contorno chiaro</b>: forse la porta. <b>Spento</b>: non ce l’ha. Più un filo è luminoso, più è vicino al disegno.'],
  ['Sangue vicino', 'foglia', 'Se due persone hanno avi in comune, i figli possono ricevere due copie della stessa parte guasta: alcuni muoiono piccoli, altri restano fragili e non possono essere il Compimento. Il rischio è scritto prima di ogni unione.'],
  ['I gesti', 'mani', 'Ne avete quattro per generazione, cinque al livello facile. Unione, sorella a corte, esame del sangue, profezia, favore: ognuno ne costa uno. Raccogliere una profezia matura non costa niente.'],
  ['Unioni', 'anelli', 'Si toccano due persone libere della stessa generazione, tutte adulte. Potete <b>proporre</b>, e possono rifiutare, o <b>imporre</b>, spendendo un segreto della casa: il sì è sicuro, la ferita resta. I fili tratteggiati sono le nozze che le case hanno già deciso da sole.'],
  ['Sospetto', 'occhio', 'Ogni unione voluta da noi e ogni sorella a corte si notano. A dieci la casa ci dà la caccia. Se le case sono tre, o se è quella del trono, arriva il bando. Un favore abbassa il sospetto di due.'],
  ['Udienze', 'voce', 'Chi parla può mentire. La prima risposta è innocua: serve a vedere <b>che gesto fa sempre</b>. Poi contano le mani, la gola e la bocca. Gli occhi e le sopracciglia dicono solo che è commosso. Il segno di chi mente si eredita: se una madre girava l’anello, forse lo farà anche il figlio.'],
  ['Ferite e cure', 'filo', 'Chi viene separato, ingannato o sacrificato lascia un filo rosso: tornerà nei discendenti, e il Compimento lo saprà. Chi ha potuto scegliere lascia un filo chiaro. Anche un’unione decisa da noi, senza amore, pesa un poco.'],
  ['Il padre vero', 'dna', 'A volte i registri sbagliano. Due genitori dagli occhi grigi non possono avere figli dagli occhi bruni, e una dote che si vede con una copia sola non compare se nessuno dei genitori ce l’ha. Quando i conti non tornano, la medaglia porta un punto di domanda. Un esame dice chi è il padre.'],
];
export const OCCHI_T = ['grigi', 'verdi', 'bruni'], CAPELLI_T = ['biondi', 'rossi', 'castani', 'neri'];
