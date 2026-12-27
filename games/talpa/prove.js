// Le dodici prove: soltanto le regole. Ogni gesto è un oggetto a = { c chi, ar abilità, d difficoltà 0-2, eu euro in palio, oc chi stava guardando, e 1 se è andato male, oi 1 se prima si è voltato, x che cosa si vede }
// atto(p, id, k) prepara il gesto; bene(a) e male(a, sab) dicono che cosa succede; scusa(a, falsa) una giustificazione che le immagini confermano o smentiscono.
export const FIGURE = ['ancora', 'chiave', 'pesce', 'gatto', 'campana', 'cavallo', 'limone', 'rosa'];
export const VERSI = ['sinistra', 'dritto', 'destra'];
export const SIMILI = { 1: 7, 7: 1, 3: 8, 8: 3, 6: 9, 9: 6, 2: 5, 5: 2, 4: 9, 0: 8 };
export const OGGETTI = ['tazza', 'candela', 'libri', 'chiave', 'fungo', 'orologio', 'campana', 'vaso', 'bussola', 'gallo', 'limone', 'violino'];
export const SPESA = ['pane', 'pesce', 'limoni', 'formaggio', 'uova', 'uva', 'miele', 'carote'];
const no = (caso, L, v) => { L = L.filter(x => x !== v); return L[caso() * L.length | 0]; }, it = (caso, a, b) => a + Math.floor(caso() * (b - a + 1)), mesc = (caso, L) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = caso() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; };
export const PROVE = {
  casse: {
    n: 'Le casse', ar: 'forza', sq: 1, val: 3000, arg: 'delle casse', reg: ['Le casse vanno portate dal molo al carro, una persona alla volta, su una passerella stretta.', 'Ogni cassa che arriva intera porta soldi in cassa. Quelle che cadono no.'], ese: 'Tocca il lato verso cui la cassa pende, prima che cada.', sab: 'La cassa può cadere in acqua o rompersi a terra.',
    dim: { merce: ['che cosa c’era nella cassa della talpa?', ['Stoffe', 'Vetri', 'Arance', 'Libri']] },
    atto(s, p, id, r) { const d = it(r, 0, 2); return { d, x: { kg: [it(r, 6, 12), it(r, 15, 19), it(r, 25, 36)][d], m: p.F[id].merce } }; },
    bene(a) { a.x.come = 'su'; }, male(a, sab, r) { a.x.come = r() < .62 ? 'acqua' : 'rotta'; a.x.q = .35 + r() * .4; },
    scusa: (a, f) => (f ? a.x.kg < 13 : a.x.kg > 20) ? 'quella cassa pesava più di venti chili.' : null, det: a => `cassa da ${a.x.kg} kg`,
  },
  voce: {
    n: 'Passaparola', ar: 'parola', val: 2800, coppia: 'co', arg: 'del passaparola', reg: ['In fila. Chi è davanti riceve quattro figure e le dice all’orecchio di chi segue. Solo una volta.', 'Ognuno disegna sulla lavagna quello che ha sentito. Ogni passaggio giusto porta soldi.'], ese: 'Guarda le quattro figure, poi toccale nello stesso ordine.', sab: 'Una figura può cambiare: chi ha parlato male, o chi ha sentito male?',
    dim: { posto: ['in che punto della fila era la talpa?', ['All’inizio', 'A metà', 'In fondo']], cuffie: ['di che colore erano le cuffie della talpa?', ['Rosse', 'Bianche', 'Blu']] },
    scusa: (a, f, p) => { if (a.x.sente) return null; const g = a.x.pri.join() === (a.x.ori || []).join(); return (f ? g : !g) ? 'le figure mi sono arrivate già sbagliate.' : null; }, det: a => `quattro figure da ripetere`,
  },
  bivio: {
    n: 'Il bivio', ar: 'strada', val: 3200, arg: 'del bivio', reg: ['Il gruppo cammina verso la meta. A ogni bivio decide una persona sola: ha un biglietto con la meta e tre cartelli davanti.', 'Strada giusta, soldi in cassa. Strada sbagliata, si torna indietro e si perde tempo.'], ese: 'Sulla pianta il nord è in alto. Guarda da che parte arrivi, poi scegli: sinistra, dritto o destra.', sab: 'Basta indicare la strada sbagliata, soprattutto dove i cartelli sono rovinati.',
    dim: { zaino: ['che cosa portava la talpa durante la camminata?', ['La lanterna', 'La bussola', 'La valigia', 'La torcia']] },
    atto(s, p, id, r) { const d = it(r, 0, 2), g = it(r, 0, 2), S = mesc(r, FIGURE); return { d, x: { meta: S[0], seg: [0, 1, 2].map(i => i === g ? S[0] : S[i + 1]), g, mappa: it(r, 0, 3) } }; },
    bene(a) { a.x.sc = a.x.g; }, male(a, sab, r) { a.x.sc = no(r, [0, 1, 2], a.x.g); },
    scusa: (a, f) => (f ? a.d === 0 : a.d === 2) ? 'i cartelli lì non si leggevano.' : null, det: a => ['cartelli chiari', 'cartelli sbiaditi', 'cartelli illeggibili'][a.d],
  },
  ponte: {
    n: 'Il ponte', ar: 'mani', sq: 1, val: 3400, arg: 'del ponte', reg: ['Il ponte ha dei vuoti. Ognuno mette un’asse e la lega con la corda.', 'Alla fine passa un carretto con i soldi: a ogni asse sbagliata cade un sacco.'], ese: 'Scegli a occhio l’asse lunga quanto il vuoto, poi ferma la corda quando è tesa.', sab: 'Un’asse corta si vede. Una corda lenta si vede solo guardando bene.',
    dim: { attrezzo: ['quale attrezzo aveva la talpa?', ['Il martello', 'La scala', 'Le forbici', 'Il filo']] },
    atto(s, p, id, r) { const d = it(r, 0, 2); return { d, x: { L: [2, 3, 4][d], i: p.M.length } }; },
    bene(a) { a.x.come = 'bene'; }, male(a, sab, r) { a.x.come = r() < (sab ? .3 : .55) ? 'corta' : 'lenta'; },
    scusa: (a, f) => (f ? a.d === 0 : a.d === 2) ? 'quello era il vuoto più largo di tutti.' : null, det: a => ['vuoto stretto', 'vuoto medio', 'vuoto largo'][a.d],
  },
  codice: {
    n: 'Il codice', ar: 'memoria', val: 3000, arg: 'del codice', reg: ['Ognuno legge una cifra sul muro in fondo, poi attraversa la sala e la mette sulla cassaforte.', 'Ogni cifra giusta apre un cassetto.'], ese: 'Guarda le tue cifre, poi rimettile nello stesso ordine.', sab: 'Tra leggere e scrivere c’è una sala da attraversare. Una cifra si dimentica facilmente.',
    dim: { porta: ['di che colore era la sciarpa della talpa?', ['Rossa', 'Verde', 'Gialla']] },
    atto(s, p, id, r) { const d = it(r, 0, 2); return { d, x: { v: it(r, 0, 9), porta: p.F[id].porta } }; },
    bene(a) { a.x.m = a.x.v; }, male(a, sab, r) { a.x.m = r() < (sab ? .4 : .8) ? SIMILI[a.x.v] : no(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], a.x.v); },
    scusa: (a, f) => (f ? a.d === 0 : a.d === 2) ? 'la mia cifra era piccolissima.' : null, det: a => ['cifra grande', 'cifra media', 'cifra piccolissima'][a.d] + `, era ${a.x.v}`,
  },
  mercato: {
    n: 'Il mercato', ar: 'conti', sq: 1, val: 2600, arg: 'del mercato', reg: ['Ognuno ha una lista e un banco. Si compra, si paga il prezzo del cartellino e si torna.', 'Cosa sbagliata, o pagata più del cartellino: niente soldi.'], ese: 'Tre banchi vendono le stesse cose. Trova quello dove la tua lista costa meno.', sab: 'Si può tornare con la cosa sbagliata, o pagarla troppo.',
    dim: { banco: ['a quale banco è andata la talpa?', ['Banco rosso', 'Banco verde', 'Banco azzurro']] },
    atto(s, p, id, r) { const d = it(r, 0, 2), L = mesc(r, SPESA); return { d, x: { lista: L.slice(0, d + 1), altre: L.slice(d + 1, d + 3), prezzo: it(r, 4, 9) * (d + 1), banco: p.F[id].banco } }; },
    bene(a) { a.x.preso = [...a.x.lista]; a.x.dato = a.x.prezzo; }, male(a, sab, r) { a.x.preso = [...a.x.lista]; a.x.dato = a.x.prezzo; if (r() < .6) a.x.preso[it(r, 0, a.x.lista.length - 1)] = a.x.altre[0]; else a.x.dato += it(r, 3, 6); },
    scusa: (a, f) => (f ? a.d === 0 : a.d === 2) ? 'dovevo ricordare tre cose.' : null, det: a => a.d ? `lista di ${a.d + 1} cose` : 'una cosa sola da comprare',
  },
  stanza: {
    n: 'Lo scaffale', ar: 'memoria', sq: 1, val: 3000, arg: 'dello scaffale', reg: ['Si guarda uno scaffale per pochi secondi, poi viene svuotato. A turno si rimette ogni oggetto al suo posto.', 'Alla fine si confronta con la fotografia.'], ese: 'Ricorda dove stava ogni cosa: anche quelle degli altri.', sab: 'Fino alla fotografia finale nessuno sa chi ha sbagliato.',
    dim: { tasca: ['di che colore erano i guanti della talpa?', ['Bianchi', 'Neri', 'Rossi']] },
    prepara(p, r, N) { p.set.og = mesc(r, OGGETTI).slice(0, 12); p.set.fila = mesc(r, [...Array(12).keys()]); },
    atto(s, p, id, r) { const q = p.sq && !p.sqTu.includes(id) ? 1 : 0, i = p.set['n' + q] = (p.set['n' + q] || 0) + 1, pos = p.set.fila[(i - 1 + q * 5) % 12], c = pos % 4, ri = pos / 4 | 0, d = (c === 0 || c === 3 ? 0 : 1) + (ri === 1 ? 1 : 0); return { d, x: { og: p.set.og[pos], pos } }; },
    bene(a) { a.x.messo = a.x.pos; }, male(a, sab, r) { const V = [-1, 1, -4, 4].map(q => a.x.pos + q).filter(q => q >= 0 && q < 12 && (Math.abs(q - a.x.pos) === 4 || (q / 4 | 0) === (a.x.pos / 4 | 0))); a.x.messo = r() < .7 ? V[r() * V.length | 0] : no(r, [...Array(12).keys()], a.x.pos); },
    scusa: (a, f) => (f ? a.d === 0 : a.d === 2) ? 'il mio era proprio in mezzo agli altri.' : null, det: a => ['posto d’angolo', 'posto di lato', 'posto in mezzo'][a.d],
  },
  buio: {
    n: 'Il buio', ar: 'buio', val: 3000, coppia: 'insieme', arg: 'del buio', reg: ['Una galleria buia. Si entra in due: ognuno prende una pietra dalla sua nicchia e la porta al carrello.', 'Le pietre che brillano valgono soldi. I sassi no.'], ese: 'La lampada segue il dito. Tocca solo le pietre che brillano.', sab: 'Al buio nessuno vede chi porta un sasso.',
    dim: { lato: ['da che parte della galleria stava la talpa?', ['A sinistra', 'A destra']], casco: ['di che colore era il casco della talpa?', ['Giallo', 'Bianco', 'Rosso']] },
    atto(s, p, id, r) { const d = it(r, 0, 2); return { d, x: { lato: p.F[id].lato === 'A sinistra' ? 0 : 1 } }; },
    bene(a) { a.x.pr = 'buona'; }, male(a) { a.x.pr = 'sasso'; },
    scusa: (a, f) => (f ? a.d === 0 : a.d === 2) ? 'la lampada del mio casco era spenta.' : null, det: a => ['lampada del casco accesa', 'lampada del casco debole', 'lampada del casco spenta'][a.d],
  },
  secchi: {
    n: 'I secchi', ar: 'acqua', val: 2600, arg: 'dei secchi', reg: ['In fila nel fiume, sui sassi. L’acqua passa da un secchio all’altro fino alla botte.', 'Un po’ se ne perde sempre. Se se ne perde tanta, quel passaggio non vale.'], ese: 'Tocca per versare e tocca ancora quando l’acqua arriva al segno.', sab: 'Basta versare un po’ fuori.',
    dim: { posto: ['in che punto della fila era la talpa?', ['Vicino al fiume', 'A metà', 'Vicino alla botte']], stivali: ['di che colore erano gli stivali della talpa?', ['Verdi', 'Neri', 'Gialli']] },
    atto(s, p, id, r, k) { const d = it(r, 0, 2), u = p.M.at(-1)?.A[0].x, n = p.fila.length, pri = !u || k % n === 0 ? 1 : u.dop; return { d, x: { pri: pri < .3 ? 1 : pri, i: k % n } }; },
    bene(a, r) { a.x.dop = a.x.pri - .03; }, male(a, sab, r) { a.x.dop = Math.max(.08, a.x.pri - .2 - r() * .16); },
    scusa: (a, f) => (f ? a.d === 0 : a.d === 2) ? 'ero sul sasso bagnato, si scivolava.' : null, det: a => ['sasso asciutto', 'sasso umido', 'sasso bagnato'][a.d],
  },
  buste: {
    n: 'Le due buste', ar: 'cuore', val: 3000, arg: 'delle buste', reg: ['Si entra una persona alla volta, da soli. Sul tavolo c’è una busta: dentro c’è un’esenzione.', 'Chi la prende stasera non può uscire, ma toglie soldi alla cassa. Alla fine si dice quante ne mancano, non chi le ha.'], ese: 'Lasciala, oppure prendila: decidi tu.', sab: 'Prenderla costa alla cassa. Attenzione a come si esce: qualcosa può spuntare dalla tasca.',
    dim: { ingresso: ['da quale tenda è entrata la talpa?', ['Tenda verde', 'Tenda viola']] },
    atto(s, p, id) { return { d: 1, x: { tenda: p.F[id].ingresso } }; },
    bene(a) { a.x.pre = 0; }, male(a) { a.x.pre = 1; },
    scusa: (a, f) => f ? 'io la busta l’ho lasciata sul tavolo.' : 'sì, l’ho presa io. Non volevo uscire.', det: () => 'busta sul tavolo',
  },
  stadera: {
    n: 'La stadera', ar: 'conti', sq: 1, val: 2800, arg: 'della stadera', reg: ['Una bilancia grande. A ogni turno bisogna arrivare esattamente alla tacca indicata, con un peso solo.', 'Se si sbaglia, il conduttore rimette la bilancia alla tacca e si va avanti senza soldi.'], ese: 'Quanto manca alla tacca? Scegli il peso giusto fra tre.', sab: 'Il peso sbagliato di poco sembra un errore di conto.',
    dim: { metallo: ['di che cosa erano i pesi della talpa?', ['Di ferro', 'Di ottone', 'Di pietra']] },
    atto(s, p, id, r) { const d = it(r, 0, 2), ha = it(r, 11, 58), g = [it(r, 2, 6), it(r, 7, 13), it(r, 14, 28)][d], sc = r() < .5 ? 1 : -1; return { d, x: { ha, ta: ha + g, g, pesi: mesc(r, [g, Math.max(1, g + sc * it(r, 1, 2)), g + it(r, 3, 6) * (g > 9 ? -sc : 1)]), m: p.F[id].metallo } }; },
    bene(a) { a.x.messo = a.x.g; }, male(a, sab, r) { a.x.messo = no(r, a.x.pesi, a.x.g); },
    scusa: (a, f) => (f ? a.x.g < 7 : a.x.g >= 14) ? 'mancavano più di quattordici chili, un conto difficile.' : null, det: a => `ne mancavano ${a.x.g}`,
  },
  cieca: {
    n: 'Alla cieca', ar: 'parola', val: 3000, coppia: 'duo', arg: 'del percorso alla cieca', reg: ['A coppie. Chi guida vede le buche e dice da che parte andare. L’altra persona è bendata e fa un passo.', 'Ogni passo senza cadere porta soldi. Se cade, guarda bene: ha sbagliato chi parlava o chi camminava?'], ese: 'Se guidi, manda la persona bendata lontano dalle buche. Se cammini, vai dove ti hanno detto.', sab: 'Chi guida può dire la parte sbagliata. Chi cammina può «capire male».',
    dim: { ruolo: ['che cosa faceva la talpa?', ['Guidava', 'Camminava con la benda']], corsia: ['di che colore era la benda della coppia della talpa?', ['Gialla', 'Azzurra', 'Rosa', 'Verde', 'Bianca']] },
    scusa: (a, f) => (f ? a.d === 0 : a.d === 2) ? 'c’erano buche da due lati.' : null, det: a => ['una buca sola', 'due buche', 'buche da due lati'][a.d === 2 ? 2 : 0],
  },
};
export const EM = { ancora: '⚓', chiave: '🔑', pesce: '🐟', gatto: '🐱', campana: '🔔', cavallo: '🐴', limone: '🍋', rosa: '🌹', tazza: '☕', candela: '🕯', libri: '📚', fungo: '🍄', orologio: '🕰', vaso: '🏺', bussola: '🧭', gallo: '🐔', violino: '🎻', pane: '🍞', limoni: '🍋', formaggio: '🧀', uova: '🥚', uva: '🍇', miele: '🍯', carote: '🥕', 'Il martello': '🔨', 'La scala': '🪜', 'Le forbici': '✂', 'Il filo': '🧵', 'La lanterna': '🪔', 'La bussola': '🧭', 'La valigia': '🧳', 'La torcia': '🔦' };
export const KP = Object.keys(PROVE);
export { it, mesc, no };
