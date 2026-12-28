// La squadra: cinque persone inventate. forte: materie in cui ha più spesso ragione (si scopre giocando) · fiuto: quanto ci azzecca fuori dalle sue materie · sicuro: quanto sembra sicuro di sé, che è un'altra cosa
// vuole: la pista che prende di solito (1 la più invitante, 3 la più lontana) · ascolta: quanto ragiona bene quando la sua pista cade
export const SQUADRA = {
  fabio: { n: 'Fabio', me: 'geologo', col: '#f2a35e', forte: ['luoghi', 'natura'], fiuto: .5, sicuro: .9, vuole: 1, ascolta: .15, di: 'Parla per primo e si innamora della prima idea.',
    a: { eta: 41, h: '#8a4a22', t: 'spettinati', a: 'camicia', c: '#b5652e', barba: 1 },
    v: { su: ['Ci sono!', 'Facile:', 'Subito, prima che scappi:'], ni: ['Un’idea al volo:', 'Io direi…'], giu: ['La butto lì:', 'Forse…'], no: ['E va bene, mi sono lanciato troppo.', 'Uffa. Mi piaceva tanto.'], tiene: ['Ma no, la mia regge ancora!', 'Questo non mi smentisce per niente.'], si: 'Che vi dicevo? La prima idea!', ko: 'Eppure ne ero sicuro.' } },
  samira: { n: 'Samira', me: 'medica', col: '#66d0d8', forte: ['scienza', 'natura'], fiuto: 1.1, sicuro: .35, ascolta: .45, di: 'Prudente: dubita anche quando ha ragione.',
    a: { f: 1, eta: 36, h: '#17120f', p: '#a06c48', t: 'raccolti', a: 'giacca', c: '#2b7f88', c2: '#f3efe4' },
    v: { su: ['Questa la so spiegare:', 'Ci metto la firma:'], ni: ['Un’ipotesi da controllare:', 'Con prudenza:'], giu: ['Non ne sono certa:', 'Potrebbe essere…'], no: ['Giusto, i sintomi non tornano.', 'Hai ragione, la ritiro.'], tiene: ['Ho controllato: con la mia è compatibile.', 'No, questo dato non la esclude.'], si: 'Dubitavo, e invece era quella.', ko: 'Diagnosi sbagliata, mi dispiace.' } },
  guido: { n: 'Guido', me: 'antiquario', col: '#c9a6f5', forte: ['arte', 'storia'], fiuto: .7, sicuro: .7, vuole: 3, ascolta: .25, di: 'Ama le storie complicate, anche quando non servono.',
    a: { eta: 53, h: '#b9b0a6', t: 'riga', a: 'giacca', c: '#5a3f7c', c2: '#efe4cf', cr: '#c9973e', baffi: 1 },
    v: { su: ['C’è una storia dietro:', 'Conosco il genere:'], ni: ['Sentite questa:', 'È più sottile di così:'], giu: ['Un pensiero contorto:', 'Forse esagero:'], no: ['Peccato, era una bella storia.', 'Mi arrendo all’evidenza.'], tiene: ['La storia sta in piedi lo stesso.', 'Guarda meglio: torna tutto.'], si: 'Le storie, ogni tanto, sono vere.', ko: 'Ho complicato una cosa semplice.' } },
  elio: { n: 'Elio', me: 'accordatore', col: '#8fd98a', forte: ['musica', 'cose'], fiuto: .9, sicuro: .45, ascolta: .4, di: 'Parla poco e ha l’orecchio fino. Conosce gli attrezzi.',
    a: { eta: 66, h: '#dcd6ce', t: 'stempiati', a: 'maglione', c: '#4c7a45', occ: 1 },
    v: { su: ['Suona giusta:', 'Con gli attrezzi in mano si vede:'], ni: ['Direi così:', 'A orecchio:'], giu: ['Mah.', 'Stona un poco, però…'], no: ['Stonava. La tolgo.', 'Sì, qui c’è una nota falsa.'], tiene: ['Non stona. Riprova.', 'Per me è ancora intonata.'], si: 'Suonava bene, infatti.', ko: 'Ho preso una stecca.' } },
  norma: { n: 'Norma', me: 'correttrice di bozze', col: '#ff9fb4', forte: ['parole', 'storia'], fiuto: 1.2, sicuro: .5, ascolta: .55, di: 'Rilegge il testo e trova la parola che pesa.',
    a: { f: 1, eta: 59, h: '#8f2f2a', t: 'caschetto', a: 'maglione', c: '#a83f5c', occ: '#5a2a3a' },
    v: { su: ['È scritto nel testo:', 'Ho riletto due volte:'], ni: ['Mi attengo alle parole:', 'Leggendo bene:'], giu: ['C’è qualcosa che non mi torna, ma:', 'Senza convinzione:'], no: ['Mi era sfuggita. Si cancella.', 'Errata corrige: hai ragione.'], tiene: ['Rileggi: quella parola non mi contraddice.', 'No, il testo lo permette.'], si: 'Bastava leggere tutto.', ko: 'Un refuso anche per me.' } },
};
export const ORDINE = ['fabio', 'guido', 'samira', 'elio', 'norma'];
// chi manda le domande: nomi e città qualunque
export const NOMI = ['Mirella', 'Saverio', 'Ivana', 'Donato', 'Lucia', 'Piero', 'Teresa', 'Michele', 'Agnese', 'Ruggero', 'Flavia', 'Osvaldo', 'Rachele', 'Tommaso', 'Bianca', 'Settimio', 'Loredana', 'Gaetano', 'Viola', 'Ernesto', 'Graziella', 'Matteo', 'Delia', 'Corrado'];
export const CITTA = ['Cuneo', 'Matera', 'Rovigo', 'Trapani', 'Pesaro', 'Belluno', 'Nuoro', 'Foggia', 'Savona', 'Terni', 'Udine', 'Crotone', 'Asti', 'Chieti', 'Livorno', 'Lecco', 'Benevento', 'Oristano', 'Ferrara', 'Aosta', 'Siena', 'Potenza', 'Varese', 'Ragusa'];
