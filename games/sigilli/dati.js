// Dati del gioco: arti, armi, oggetti, incantesimi, dei, creature, luoghi, eroi. Nessuna regola qui: le regole stanno in motore.js.

// ---------- arti: si allenano con l'esperienza, che è finita ----------
export const ARTI = {
  lame: { n: 'Lame', i: 'broadsword', c: '#d5dde2', d: 'Spade e pugnali: colpi più sicuri, più forti e più rapidi. Chi non ti ha visto subisce molto di più.' },
  asce: { n: 'Asce e mazze', i: 'sharp-axe', c: '#c9b08a', d: 'Le asce colpiscono tutti quelli attorno. Le mazze ignorano metà dell’armatura.' },
  aste: { n: 'Aste', i: 'pikeman', c: '#d8a860', d: 'Lance e alabarde: colpiscono a due caselle di distanza, prima che il nemico arrivi.' },
  tiro: { n: 'Tiro', i: 'bow-arrow', c: '#a8d080', d: 'Archi, balestre, fionde e armi da lancio: mira, danni e rapidità.' },
  vigore: { n: 'Vigore', i: 'hearts', c: '#ff7a66', d: 'Più vita e colpi un po’ più forti con qualsiasi arma.' },
  corazze: { n: 'Corazze', i: 'breastplate', c: '#aab4ba', d: 'Armatura più efficace, e meno impaccio da corazze e scudi pesanti.' },
  schivata: { n: 'Schivata', i: 'dodging', c: '#8ad0ff', d: 'I colpi mancano più spesso. Una corazza pesante la rovina.' },
  passo: { n: 'Passo leggero', i: 'footsteps', c: '#b0a0d8', d: 'Chi dorme non si sveglia, chi è di guardia ti nota più tardi, i colpi di sorpresa fanno più male.' },
  fuoco: { n: 'Fuoco', i: 'flame', c: '#ff8a3c', d: 'Incantesimi di fuoco: molto danno, molto rumore.' },
  gelo: { n: 'Gelo', i: 'snowflake-1', c: '#8ad8ff', d: 'Incantesimi di gelo: rallentano, bloccano, proteggono.' },
  evoca: { n: 'Evocazione', i: 'magic-swirl', c: '#c59aff', d: 'Chiama alleati che combattono al posto tuo, e sposta chi lancia.' },
  ombra: { n: 'Ombra', i: 'moon', c: '#a88ad8', d: 'Sonno, paura, vita rubata, morti che si rialzano. Alcuni dei la detestano.' },
  fede: { n: 'Fede', i: 'sun', c: '#ffd860', d: 'I poteri del tuo dio riescono meglio. Senza un dio non serve.' }
};
export const MAGIE = ['fuoco', 'gelo', 'evoca', 'ombra'], ARMI = ['lame', 'asce', 'aste', 'tiro'];

// ---------- armi: d danno, a mira, v tempo di un colpo (10 = un turno), due = a due mani, r gittata, l livello del luogo dove si trova ----------
export const ARMA = {
  pugnale: { n: 'Pugnale', arte: 'lame', d: [2, 5], a: 2, v: 7, corta: 2, l: 1, p: 20 },
  spadacorta: { n: 'Spada corta', arte: 'lame', d: [3, 7], a: 1, v: 9, corta: 1, l: 1, p: 40 },
  stocco: { n: 'Stocco', arte: 'lame', d: [3, 9], a: 4, v: 9, corta: 1, l: 2, p: 90 },
  spada: { n: 'Spada lunga', arte: 'lame', d: [4, 11], a: 0, v: 11, l: 2, p: 90 },
  spadone: { n: 'Spadone', arte: 'lame', d: [8, 17], a: -1, v: 15, due: 1, l: 3, p: 160 },
  accetta: { n: 'Accetta', arte: 'asce', d: [3, 8], a: 0, v: 11, giro: 1, l: 1, p: 40 },
  ascia: { n: 'Ascia da guerra', arte: 'asce', d: [5, 12], a: -1, v: 13, giro: 1, l: 2, p: 100 },
  bipenne: { n: 'Ascia bipenne', arte: 'asce', d: [9, 19], a: -2, v: 17, due: 1, giro: 1, l: 3, p: 180 },
  mazza: { n: 'Mazza ferrata', arte: 'asce', d: [4, 9], a: 1, v: 12, sfonda: 1, l: 1, p: 50 },
  martello: { n: 'Martello da guerra', arte: 'asce', d: [9, 18], a: -1, v: 17, due: 1, sfonda: 1, l: 3, p: 170 },
  lancia: { n: 'Lancia', arte: 'aste', d: [3, 8], a: 1, v: 11, lungo: 1, l: 1, p: 45 },
  tridente: { n: 'Tridente', arte: 'aste', d: [5, 11], a: 1, v: 13, lungo: 1, l: 2, p: 100 },
  alabarda: { n: 'Alabarda', arte: 'aste', d: [8, 16], a: -1, v: 16, due: 1, lungo: 1, giro: 1, l: 3, p: 180 },
  bastone: { n: 'Bastone da mago', arte: 'asce', d: [2, 6], a: 2, v: 11, due: 1, mag: 15, l: 1, p: 60 },
  fionda: { n: 'Fionda', arte: 'tiro', d: [2, 6], a: 1, v: 10, r: 6, l: 1, p: 30 },
  arcocorto: { n: 'Arco corto', arte: 'tiro', d: [3, 7], a: 1, v: 10, r: 7, due: 1, l: 1, p: 60 },
  arcolungo: { n: 'Arco lungo', arte: 'tiro', d: [5, 11], a: 1, v: 13, r: 8, due: 1, l: 3, p: 170 },
  balestra: { n: 'Balestra', arte: 'tiro', d: [8, 16], a: 2, v: 19, r: 8, due: 1, sfonda: 1, l: 3, p: 170 }
};
// tempre: ogni tempra aiuta contro qualcuno e serve a poco contro altri
export const TEMPRE = {
  fiamma: { n: 'di fiamma', d: 'brucia: +1–7 di fuoco', el: 'fuoco', x: [1, 7], c: '#ff8a3c' },
  brina: { n: 'di brina', d: 'gela: +1–5 di gelo, e a volte rallenta', el: 'gelo', x: [1, 5], c: '#8ad8ff' },
  sacra: { n: 'consacrata', d: 'contro non morti e demoni: +3–10 sacri', el: 'sacro', x: [3, 10], c: '#ffe08a' },
  velenosa: { n: 'avvelenata', d: 'avvelena chi ha sangue', el: 'veleno', c: '#8ad06a' },
  sete: { n: 'della sete', d: 'ti restituisce un quarto del danno, ma non ti fa più riposare bene', c: '#d04a5a' },
  svelta: { n: 'svelta', d: 'colpisce più in fretta', c: '#ffe95a' },
  tonante: { n: 'del tuono', d: 'una volta su tre un fulmine: +6–16. Fa molto rumore', el: 'fulmine', x: [6, 16], c: '#b0c8ff' }
};
// ---------- protezioni: ca armatura, im impaccio (toglie schivata, silenzio, magia), bl quanto para ----------
export const VESTE = {
  tunica: { n: 'Tunica', s: 'corazza', ca: 1, im: 0, mp: 2, l: 1, p: 15 },
  vestemago: { n: 'Veste del mago', s: 'corazza', ca: 2, im: 0, mp: 6, l: 2, p: 110 },
  cuoio: { n: 'Corazza di cuoio', s: 'corazza', ca: 3, im: 1, l: 1, p: 30 },
  borchie: { n: 'Cuoio borchiato', s: 'corazza', ca: 5, im: 2, l: 2, p: 80 },
  maglia: { n: 'Cotta di maglia', s: 'corazza', ca: 7, im: 4, l: 2, p: 110 },
  squame: { n: 'Corazza a squame', s: 'corazza', ca: 9, im: 6, l: 3, p: 160 },
  piastre: { n: 'Armatura a piastre', s: 'corazza', ca: 12, im: 9, l: 4, p: 260 },
  elfica: { n: 'Maglia elfica', s: 'corazza', ca: 6, im: 1, l: 4, p: 320, raro: 1 },
  drago: { n: 'Scaglie di drago', s: 'corazza', ca: 10, im: 4, rf: 1, l: 5, p: 500, raro: 1 },
  brocchiere: { n: 'Brocchiere', s: 'scudo', bl: 10, im: 0, l: 1, p: 30 },
  scudo: { n: 'Scudo', s: 'scudo', bl: 18, im: 2, l: 2, p: 80 },
  torre: { n: 'Scudo a torre', s: 'scudo', bl: 28, im: 5, l: 3, p: 160 }
};
export const GIOIE = {
  avita: { n: 'Anello della vita', s: 'anello', hp: 16, l: 2, p: 120, d: '+16 di vita massima' },
  amente: { n: 'Anello della mente', s: 'anello', mp: 9, l: 2, p: 120, d: '+9 di mana massimo' },
  aforza: { n: 'Anello della forza', s: 'anello', dn: 3, elu: -2, l: 2, p: 120, d: '+3 al danno di ogni colpo, −2 di schivata' },
  aguardia: { n: 'Anello della guardia', s: 'anello', ca: 4, l: 3, p: 140, d: '+4 di armatura' },
  alesto: { n: 'Anello lesto', s: 'anello', elu: 4, l: 3, p: 140, d: '+4 di schivata' },
  afuoco: { n: 'Anello del fuoco', s: 'anello', rf: 1, pf: 15, rg: -1, l: 2, p: 110, d: 'Fuoco: subisci metà e lanci +15%. Il gelo ti fa più male' },
  agelo: { n: 'Anello del gelo', s: 'anello', rg: 1, pg: 15, rf: -1, l: 2, p: 110, d: 'Gelo: subisci metà e lanci +15%. Il fuoco ti fa più male' },
  aserpe: { n: 'Anello della serpe', s: 'anello', rv: 2, l: 2, p: 90, d: 'Nessun veleno ha effetto su di te' },
  asilenzio: { n: 'Anello del gatto', s: 'anello', pas: 4, l: 2, p: 110, d: 'Passo leggero +4' },
  amago: { n: 'Anello dell’arcano', s: 'anello', mag: 20, hp: -8, l: 3, p: 160, d: 'Incantesimi +20%, −8 di vita massima' },
  mcura: { n: 'Amuleto del troll', s: 'amuleto', rig: 2, l: 3, p: 180, d: 'La vita torna tre volte più in fretta, anche in battaglia' },
  mspirito: { n: 'Amuleto dello spirito', s: 'amuleto', spi: 1, l: 3, p: 160, d: 'Un terzo dei danni lo paga il mana' },
  mocchio: { n: 'Amuleto del guardiano', s: 'amuleto', sesto: 1, l: 2, p: 130, d: 'Senti le creature vicine anche dietro i muri' },
  mfede: { n: 'Amuleto del pellegrino', s: 'amuleto', fav: 1, l: 2, p: 130, d: 'Il favore del tuo dio cresce una volta e mezzo' },
  mvolonta: { n: 'Amuleto della volontà', s: 'amuleto', vol: 30, l: 3, p: 140, d: 'Sonno, paura, lentezza e sguardi ti prendono molto meno' },
  mspecchio: { n: 'Amuleto dello specchio', s: 'amuleto', spe: 1, l: 4, p: 200, d: 'Un dardo o una magia su tre torna indietro' }
};
// pezzi unici: forti, ma con un prezzo da pagare
export const UNICI = {
  alba: { n: 'Alba, spada del primo re', b: 'spada', piu: 4, tm: 'sacra', luce: 1, d: 'Brilla: fa danno sacro, ma nessuno ti prende più per un’ombra (Passo leggero −3)', pas: -3, l: 5 },
  mordinotte: { n: 'Mordinotte', b: 'pugnale', piu: 4, tm: 'sete', pas: 2, d: 'Pugnale della gilda: colpi di sorpresa ancora più forti', corta: 3, l: 4 },
  spaccarupe: { n: 'Spaccarupe', b: 'martello', piu: 3, tm: 'tonante', d: 'Martello dei nani: sfonda le rocce e sveglia chi dorme', l: 4 },
  lungaluna: { n: 'Lungaluna', b: 'arcolungo', piu: 4, tm: 'brina', d: 'Arco degli elfi: le frecce gelano', l: 4 },
  granchela: { n: 'Falce rossa', b: 'bipenne', piu: 3, tm: 'fiamma', ca: -3, d: 'L’ascia di Grumak: brucia, e lascia scoperti (−3 armatura)', l: 4 },
  bastozel: { n: 'Bastone di Zelmar', b: 'bastone', piu: 2, mag: 35, hp: -12, d: 'Incantesimi +35%, −12 di vita massima', l: 5 },
  punta: { n: 'Punta di lago', b: 'tridente', piu: 4, tm: 'velenosa', acqua: 1, d: 'Con lei in mano l’acqua non rallenta', l: 4 },
  nera: { n: 'Lama nera di Varkas', b: 'spadone', piu: 5, tm: 'sete', buio: 1, d: 'Fortissima. Tenerla in mano quando uccidi fa crescere il Marchio, ogni tanto', l: 5 }
};

// ---------- cose che si consumano ----------
export const USA = {
  pcura: { n: 'Pozione di cura', t: 'pozione', c: '#ff5a4a', d: 'Restituisce 12 di vita più un terzo del massimo, e ferma il veleno.', b: 'cura', p: 40, l: 1, q: 5 },
  pmana: { n: 'Pozione di mana', t: 'pozione', c: '#5a9aff', d: 'Restituisce 8 di mana più un terzo del massimo.', b: 'mana', p: 40, l: 1, q: 4 },
  pfretta: { n: 'Pozione della fretta', t: 'pozione', c: '#ffe95a', d: 'Per 14 turni fai due azioni mentre gli altri ne fanno una.', b: 'fretta', p: 70, l: 2, q: 4 },
  pforza: { n: 'Pozione della furia', t: 'pozione', c: '#ff9a3c', d: 'Per 16 turni i tuoi colpi fanno metà danno in più.', b: 'forza', p: 45, l: 1, q: 4 },
  ppietra: { n: 'Pozione di pietra', t: 'pozione', c: '#b8b0a0', d: 'Per 14 turni: armatura +8, ma cammini piano.', b: 'pietra', p: 45, l: 2, q: 3 },
  pvelo: { n: 'Pozione del velo', t: 'pozione', c: '#c0a8ff', d: 'Per 12 turni nessuno ti vede, finché non colpisci.', b: 'velo', p: 60, l: 2, q: 3 },
  rbalzo: { n: 'Rotolo del balzo', t: 'rotolo', c: '#8ad8ff', d: 'Scegli una casella in vista: sei lì. Il modo migliore per uscire dai guai.', b: 'balzo', mira: 'casella', r: 6, p: 70, l: 1, q: 5 },
  rtele: { n: 'Rotolo del lontano', t: 'rotolo', c: '#c59aff', d: 'Dopo 3 turni ti porta in un punto lontano del piano.', b: 'lontano', p: 45, l: 1, q: 5 },
  rpaura: { n: 'Rotolo della paura', t: 'rotolo', c: '#e87ab0', d: 'Chi ti vede ed è più debole di te fugge per una decina di turni.', b: 'paura', p: 50, l: 1, q: 4 },
  rnebbia: { n: 'Rotolo della nebbia', t: 'rotolo', c: '#c8d0d4', d: 'Fumo fitto tutto attorno: nessuno può tirarti o vederti attraverso.', b: 'nebbia', p: 35, l: 1, q: 4 },
  rmappa: { n: 'Rotolo della mappa', t: 'rotolo', c: '#e0c080', d: 'Mostra tutto il piano.', b: 'mappa', p: 35, l: 1, q: 3 },
  rsilenzio: { n: 'Rotolo del silenzio', t: 'rotolo', c: '#90a0b0', d: 'Per 15 turni attorno a te nessuno lancia magie o dà l’allarme. Nemmeno tu.', b: 'silenzio', p: 45, l: 2, q: 3 },
  rtempra: { n: 'Rotolo del fabbro', t: 'rotolo', c: '#ffb95a', d: 'Migliora di uno, per sempre, l’arma, la corazza o lo scudo che scegli.', b: 'tempra', p: 80, l: 1, q: 6 },
  vfiamma: { n: 'Verga delle fiamme', t: 'verga', c: '#ff7a3c', d: 'Un getto di fuoco in linea: 6–18 a tutti quelli che attraversa.', b: 'getto', mira: 'linea', r: 7, car: 4, p: 90, l: 2, q: 3 },
  vgelo: { n: 'Verga del ghiaccio', t: 'verga', c: '#8ad8ff', d: 'Blocca un nemico nel ghiaccio per qualche turno. I più grandi resistono.', b: 'blocca', mira: 'nemico', r: 7, car: 4, p: 90, l: 2, q: 3 },
  vscavo: { n: 'Verga del minatore', t: 'verga', c: '#c9a06a', d: 'Apre un passaggio nella roccia, dritto, fino a 6 caselle.', b: 'scava', mira: 'direzione', r: 6, car: 3, p: 60, l: 2, q: 2 },
  vcambio: { n: 'Verga dello scambio', t: 'verga', c: '#d88aff', d: 'Tu e il bersaglio vi scambiate di posto.', b: 'scambio', mira: 'nemico', r: 7, car: 4, p: 60, l: 2, q: 2 },
  giavellotto: { n: 'Giavellotto', t: 'lancio', c: '#d8c090', d: 'Si lancia: 4–12. Vale la tua arte del Tiro.', b: 'lancia', mira: 'nemico', r: 6, dd: [4, 12], p: 10, l: 1, q: 6, n3: 3 },
  rete: { n: 'Rete', t: 'lancio', c: '#b8a070', d: 'Chi ci finisce sotto resta fermo qualche turno e si schiva poco.', b: 'rete', mira: 'nemico', r: 5, p: 25, l: 1, q: 3 },
  ffuoco: { n: 'Fiala di fuoco', t: 'lancio', c: '#ff8a3c', d: 'Esplode in un fuoco che resta a bruciare qualche turno.', b: 'bomba', mira: 'casella', r: 6, area: 1, p: 40, l: 1, q: 5 },
  fsonno: { n: 'Fiala soporifera', t: 'lancio', c: '#b0a0e8', d: 'Una nube che addormenta chi respira. Anche te, se ci stai dentro.', b: 'nubesonno', mira: 'casella', r: 6, area: 1, p: 50, l: 2, q: 3 },
  asanta: { n: 'Acqua consacrata', t: 'lancio', c: '#fff0a8', d: 'Brucia non morti e demoni: 14–30 di danno sacro in una piccola area.', b: 'santa', mira: 'casella', r: 6, area: 1, p: 50, l: 2, q: 2 },
  corno: { n: 'Corno del richiamo', t: 'altro', c: '#d8c090', d: 'Chiama per 25 turni tre spiriti di guerrieri. Fa molto rumore. Una volta sola.', b: 'corno', p: 150, l: 3, q: 1 },
  cristallo: { n: 'Cristallo nero', t: 'altro', c: '#8a3ad0', d: 'Il potere di Karmoth: tutta la vita, tutto il mana, colpi raddoppiati per 12 turni. Il Marchio sale di 2.', b: 'buio', p: 0, l: 3, q: 1 },
  libro: { n: 'Libro', t: 'libro', c: '#a8743a', d: 'Contiene incantesimi: li impari appena lo raccogli.', b: 'libro', p: 110, l: 1, q: 4 }
};

// ---------- incantesimi: l livello, m mana, mira, x forza ----------
export const MAGIA = {
  scintilla: { n: 'Dardo di fuoco', arte: 'fuoco', l: 1, m: 2, mira: 'nemico', r: 7, el: 'fuoco', x: [3, 8], i: 'flame', d: 'Un dardo rapido contro un nemico.' },
  vampa: { n: 'Vampa', arte: 'fuoco', l: 2, m: 4, mira: 'cono', r: 3, el: 'fuoco', x: [5, 13], i: 'burning-embers', d: 'Una fiammata larga e corta davanti a te. Brucia anche cespugli e ragnatele.' },
  palla: { n: 'Palla di fuoco', arte: 'fuoco', l: 4, m: 7, mira: 'casella', r: 7, area: 1, el: 'fuoco', x: [9, 22], i: 'falling-boulder', d: 'Esplode dove vuoi: colpisce anche te e gli alleati, se siete vicini.' },
  brucia: { n: 'Muro di fiamme', arte: 'fuoco', l: 3, m: 5, mira: 'casella', r: 6, area: 1, el: 'fuoco', x: [3, 8], i: 'campfire', d: 'Accende un fuoco che dura 8 turni. Chi ha cervello non ci passa.' },
  inferno: { n: 'Tempesta di fuoco', arte: 'fuoco', l: 6, m: 12, mira: 'casella', r: 7, area: 2, el: 'fuoco', x: [16, 40], i: 'tornado', d: 'Fuoco su un’area larga, e fiamme che restano.' },
  scheggia: { n: 'Scheggia di gelo', arte: 'gelo', l: 1, m: 2, mira: 'nemico', r: 6, el: 'gelo', x: [2, 7], lento: 25, i: 'snowflake-1', d: 'Poco danno, ma una volta su quattro rallenta.' },
  brina: { n: 'Soffio di brina', arte: 'gelo', l: 3, m: 5, mira: 'cono', r: 4, el: 'gelo', x: [6, 14], lento: 60, i: 'windy-stripes', d: 'Aria gelata a ventaglio: rallenta quasi sempre.' },
  murogelo: { n: 'Muro di ghiaccio', arte: 'gelo', l: 2, m: 4, mira: 'casella', r: 5, i: 'cracked-glass', d: 'Tre blocchi di ghiaccio chiudono il passaggio per 12 turni.' },
  corazzagelo: { n: 'Corazza di ghiaccio', arte: 'gelo', l: 2, m: 4, mira: 'te', i: 'crystal-shine', d: 'Armatura +5 e gelo dimezzato per 25 turni. Il fuoco la scioglie.' },
  bufera: { n: 'Bufera', arte: 'gelo', l: 5, m: 10, mira: 'te', r: 3, el: 'gelo', x: [12, 28], lento: 70, i: 'whirlwind', d: 'Gelo tutto attorno, fino a tre caselle. Tu resti al riparo.' },
  lupo: { n: 'Chiama lupo', arte: 'evoca', l: 1, m: 3, mira: 'te', ev: 'alupo', dur: 25, max: 2, i: 'wolf-head', d: 'Un lupo combatte al tuo fianco. Al massimo due insieme.' },
  balzo: { n: 'Balzo breve', arte: 'evoca', l: 2, m: 4, mira: 'casella', r: 4, i: 'sprint', d: 'Appari in una casella in vista, entro quattro passi. Subito dopo serve qualche turno di pausa.' },
  spade: { n: 'Lame danzanti', arte: 'evoca', l: 3, m: 6, mira: 'te', ev: 'alama', num: 2, dur: 16, max: 4, i: 'sword-array', d: 'Due spade volanti: velocissime, durano poco.' },
  guardiano: { n: 'Guardiano di pietra', arte: 'evoca', l: 4, m: 8, mira: 'te', ev: 'agolem', dur: 40, max: 1, i: 'rock-golem', d: 'Lento e quasi indistruttibile: tappa un corridoio.' },
  elementale: { n: 'Signore dei venti', arte: 'evoca', l: 6, m: 12, mira: 'te', ev: 'avento', dur: 30, max: 1, i: 'tornado', d: 'Un elementale dell’aria: vola, colpisce due volte, lancia fulmini.' },
  dolore: { n: 'Tocco del dolore', arte: 'ombra', l: 1, m: 2, mira: 'nemico', r: 6, el: 'ombra', x: [3, 7], i: 'bleeding-heart', d: 'Ignora l’armatura. Non serve contro i non morti.' },
  sonno: { n: 'Sonno', arte: 'ombra', l: 2, m: 3, mira: 'nemico', r: 6, vol: 1, i: 'moon', d: 'Addormenta chi ha poca volontà. La probabilità si vede prima.' },
  rialza: { n: 'Rialza i morti', arte: 'ombra', l: 3, m: 6, mira: 'te', i: 'broken-bone', d: 'I corpi in vista si rialzano e combattono per te per 40 turni.' },
  vita: { n: 'Vita rubata', arte: 'ombra', l: 4, m: 6, mira: 'nemico', r: 5, el: 'ombra', x: [8, 18], ruba: 1, i: 'bleeding-wound', d: 'Metà del danno torna a te come vita.' },
  terrore: { n: 'Terrore', arte: 'ombra', l: 5, m: 8, mira: 'te', i: 'spectre', d: 'Chi ti vede e ha meno volontà di te fugge.' }
};
export const LIBRI = [
  { n: 'Libro delle braci', m: ['scintilla', 'vampa'], l: 1 }, { n: 'Libro dell’inverno', m: ['scheggia', 'murogelo', 'corazzagelo'], l: 1 }, { n: 'Libro dei richiami', m: ['lupo', 'balzo'], l: 1 }, { n: 'Libro della notte', m: ['dolore', 'sonno'], l: 1 },
  { n: 'Trattato del fuoco', m: ['brucia', 'palla'], l: 2 }, { n: 'Trattato del ghiaccio', m: ['brina', 'corazzagelo'], l: 2 }, { n: 'Trattato dei servitori', m: ['spade', 'guardiano'], l: 3 }, { n: 'Trattato delle ossa', m: ['rialza', 'vita'], l: 3 },
  { n: 'Codice della tempesta', m: ['inferno', 'bufera'], l: 4 }, { n: 'Codice dei quattro venti', m: ['elementale', 'terrore'], l: 4 }
];

// ---------- dei ----------
export const DEI = {
  eldara: { n: 'Eldara', t: 'la Luce', c: '#ffe08a', i: 'sun', ama: 'Uccidi non morti e demoni, e libera chi è prigioniero.', odia: 'Non colpire chi dorme o fugge. Non usare l’Ombra né il potere di Karmoth.', r: 'Resistere e curarsi, anche in mezzo alla mischia.', po: ['guarisci', 'scudoluce', 'folgore'], pas: 'Ogni non morto o demone ucciso ti restituisce un po’ di vita.' },
  borun: { n: 'Borun', t: 'il Martello', c: '#ff8a5a', i: 'anvil-impact', ama: 'Uccidi corpo a corpo, meglio se chi è più forte di te.', odia: 'Niente incantesimi.', r: 'Attaccare con furia e scegliere bene quando.', po: ['furia', 'grido', 'terremoto'], pas: 'Quando è contento tempra la tua arma, due volte.' },
  silvana: { n: 'Silvana', t: 'la Foresta', c: '#8ad06a', i: 'oak', ama: 'Uccidi orchi, non morti, demoni e cose costruite.', odia: 'Niente fuoco: né magie, né fiale, né verghe.', r: 'Combattere insieme a una bestia che cresce con te.', po: ['radici', 'corteccia', 'branco'], pas: 'Una bestia ti accompagna. Se cade, torna dopo un po’.' },
  nerissa: { n: 'Nerissa', t: 'la Notte', c: '#b79cf0', i: 'moon', ama: 'Uccidi chi non ti ha visto.', odia: 'Niente fracasso: esplosioni, tuoni, corni, porte sfondate.', r: 'Scegliere chi muore e sparire prima che arrivino gli altri.', po: ['passombra', 'velonotte', 'buiopesto'], pas: 'Passo leggero +2, e i colpi di sorpresa costano metà tempo.' },
  oreal: { n: 'Oreal', t: 'la Sapienza', c: '#8ac0ff', i: 'all-seeing-eye', ama: 'Uccidi con gli incantesimi e apri piani nuovi.', odia: 'Niente corazze e scudi pesanti (impaccio oltre 3).', r: 'Più mana, più libri, magie doppie.', po: ['fonte', 'eco', 'visione'], pas: 'Regala libri, tre volte.' },
  mertal: { n: 'Mertal', t: 'la Moneta', c: '#ffc850', i: 'two-coins', ama: 'Trova oro. Un quarto lo tiene lui.', odia: 'Non attaccare chi hai pagato, né la gente pacifica.', r: 'Pagare per non combattere, e comprare ovunque.', po: ['corrompi', 'bottega', 'fortuna'], pas: 'I prezzi per te scendono di un quinto.' }
};
export const POTERI = {
  guarisci: { n: 'Guarigione', f: 10, fa: 9, i: 'healing', mira: 'te', d: 'Recuperi vita: quanta dipende dalla Fede.' },
  scudoluce: { n: 'Scudo di luce', f: 30, fa: 9, i: 'surrounded-shield', mira: 'te', d: 'Per 12 turni subisci metà danno da non morti e demoni, e un terzo in meno dagli altri.' },
  folgore: { n: 'Luce che acceca', f: 60, fa: 16, i: 'sunrise', mira: 'te', d: 'Chi ti vede perde qualche turno. Non morti e demoni bruciano.' },
  furia: { n: 'Furia', f: 10, fa: 9, i: 'enrage', mira: 'te', d: 'Per 12 turni: danno +50% e vita in più. Poi sei lento per 8 turni: usala per finire, non per cominciare.' },
  grido: { n: 'Grido di guerra', f: 30, fa: 10, i: 'shouting', mira: 'te', d: 'I nemici vicini più deboli di te fuggono. Ti sentono in tutto il piano.' },
  terremoto: { n: 'Colpo del titano', f: 60, fa: 16, i: 'earth-crack', mira: 'te', d: 'Colpisci tutti quelli attorno e li getti a terra per qualche turno.' },
  radici: { n: 'Radici', f: 10, fa: 8, i: 'plant-seed', mira: 'casella', r: 7, area: 1, d: 'Le radici bloccano chi sta in quell’area.' },
  corteccia: { n: 'Pelle di corteccia', f: 30, fa: 9, i: 'spiked-armor', mira: 'te', d: 'Armatura +6 e vita che torna, per 15 turni.' },
  branco: { n: 'Branco', f: 60, fa: 16, i: 'direwolf', mira: 'te', d: 'Tre lupi combattono con te per 25 turni.' },
  passombra: { n: 'Passo d’ombra', f: 10, fa: 8, i: 'cloak-dagger', mira: 'casella', r: 7, d: 'Sparisci e riappari in una casella in vista. Chi ti aveva perso di vista torna a poter essere sorpreso.' },
  velonotte: { n: 'Velo', f: 30, fa: 10, i: 'cloak', mira: 'te', d: 'Nessuno ti vede per 10 turni, finché non colpisci.' },
  buiopesto: { n: 'Notte fonda', f: 60, fa: 16, i: 'night-sky', mira: 'te', d: 'Per 20 turni tutti vedono solo a due passi, tranne te.' },
  fonte: { n: 'Fonte', f: 10, fa: 9, i: 'fountain', mira: 'te', d: 'Recuperi mana.' },
  eco: { n: 'Eco', f: 30, fa: 10, i: 'crossed-slashes', mira: 'te', d: 'Il prossimo incantesimo parte due volte.' },
  visione: { n: 'Visione', f: 60, fa: 12, i: 'spyglass', mira: 'te', d: 'Mostra il piano, con creature e oggetti.' },
  corrompi: { n: 'Corrompi', f: 5, oro: 1, i: 'pay-money', mira: 'nemico', r: 7, d: 'Paghi un nemico che ragiona: se ne va. Il prezzo si vede prima.' },
  bottega: { n: 'Mercante di Mertal', f: 30, fa: 11, i: 'shop', mira: 'te', d: 'Arriva un mercante, ovunque tu sia, se non ci sono nemici in vista.' },
  fortuna: { n: 'Colpo di fortuna', f: 60, fa: 19, i: 'shamrock', mira: 'te', d: 'Il prossimo colpo che ti ucciderebbe manca. Dura 60 turni.' }
};

// ---------- il Marchio: il potere di Karmoth segna chi lo usa. Ogni segno dà e toglie ----------
export const SEGNI = {
  brace: { n: 'Occhi di brace', d: 'Vedi più lontano, anche al buio. La luce sacra ti ferisce il doppio.', vista: 1, i: 'all-seeing-eye' },
  scaglie: { n: 'Pelle di scaglie', d: 'Armatura +4. Le corazze ti impacciano di più (+2).', ca: 4, im: 2, i: 'spiked-armor' },
  artigli: { n: 'Mani d’artiglio', d: 'Danno +3 in ogni colpo. Gli incantesimi riescono meno (−10%).', dn: 3, mal: 10, i: 'biceps' },
  sangue: { n: 'Sangue nero', d: 'Il veleno non ti fa nulla. Le pozioni di cura rendono un terzo in meno.', rv: 2, i: 'poison' },
  corna: { n: 'Corna', d: 'Volontà +20. Nel borgo i prezzi salgono.', vol: 20, i: 'horned-skull' },
  ombra: { n: 'Ombra lunga', d: 'Incantesimi d’ombra +25%. Passo leggero −2: la tua ombra si muove da sola.', po: 25, pas: -2, i: 'moon' },
  sete: { n: 'Fame di battaglia', d: 'Uccidere restituisce 4 di vita. Riposare richiede il doppio del tempo.', succhia: 4, i: 'saber-tooth' }
};

// ---------- eroi ----------
export const EROI = {
  aldric: { n: 'Aldric Valforte', r: 'Cavaliere', p: 'umani', f: 0, d: 'Spada, scudo e cotta di maglia: regge la prima linea dove gli altri cadono.', come: 'Facile da capire. Cerca un corridoio e lascia che vengano uno alla volta.', hp: 26, hl: 5.4, mp: 0, ml: .3, elu: 6, vol: 22, ar: { lame: 3, corazze: 3, vigore: 2, schivata: 1 }, ap: { lame: 2, asce: 1, aste: 0, tiro: -2, vigore: 2, corazze: 3, schivata: -1, passo: -3, fuoco: -3, gelo: -2, evoca: -2, ombra: -4, fede: 1 }, eq: ['spadacorta', 'maglia', 'scudo'], za: ['pcura', 'pcura', 'pforza', 'rpaura'] },
  brunna: { n: 'Brunna Pugnodipietra', r: 'Guerriera nana', p: 'nani', f: 1, d: 'Un’ascia che colpisce tutti quelli attorno e una pelle dura contro la magia.', come: 'Rende di più quando ne ha due o tre addosso. Gli elfi la guardano storto.', hp: 29, hl: 5.8, mp: 0, ml: .2, elu: 5, vol: 34, ar: { asce: 3, corazze: 2, vigore: 3 }, ap: { lame: -1, asce: 3, aste: 0, tiro: 0, vigore: 3, corazze: 2, schivata: -2, passo: -2, fuoco: -2, gelo: -3, evoca: -3, ombra: -3, fede: 1 }, eq: ['accetta', 'borchie', 'brocchiere'], za: ['pcura', 'pcura', 'ppietra', 'ffuoco'] },
  faelin: { n: 'Faelin Ramochiaro', r: 'Arciere elfo', p: 'elfi', f: 0, d: 'Colpisce da lontano e vede più lontano di tutti. Da vicino è fragile.', come: 'Lo spazio è la tua armatura: indietreggia, chiudi porte, scegli chi abbattere per primo.', hp: 19, hl: 4.7, mp: 3, ml: .8, elu: 10, vol: 26, vista: 1, ar: { tiro: 3, schivata: 3, passo: 1, lame: 1 }, ap: { lame: 0, asce: -3, aste: 0, tiro: 3, vigore: -1, corazze: -2, schivata: 3, passo: 1, fuoco: -1, gelo: 1, evoca: 1, ombra: -2, fede: 0 }, eq: ['arcocorto', 'cuoio'], za: ['pugnale', 'pcura', 'pcura', 'rbalzo', 'rete'] },
  mirtilla: { n: 'Mirtilla Sottofoglia', r: 'Ladra mezzuomo', p: 'mezzuomini', f: 1, d: 'Nessuno la sente arrivare. Chi dorme o è di guardia muore con un colpo.', come: 'Se ti vedono in tre hai già sbagliato. Fiale, reti e nebbia ti tirano fuori.', hp: 18, hl: 5.1, mp: 2, ml: .6, elu: 12, vol: 24, ar: { passo: 4, lame: 2, schivata: 2, tiro: 1 }, ap: { lame: 1, asce: -3, aste: -2, tiro: 2, vigore: -2, corazze: -3, schivata: 3, passo: 4, fuoco: -2, gelo: -1, evoca: 0, ombra: 1, fede: 0 }, eq: ['pugnale', 'cuoio'], za: ['pcura', 'pcura', 'rnebbia', 'fsonno', 'rete', 'giavellotto', 'giavellotto', 'giavellotto', 'pvelo'] },
  ginevra: { n: 'Ginevra d’Ambra', r: 'Maga del fuoco', p: 'umani', f: 1, d: 'Brucia gruppi interi prima che arrivino. Finito il mana, è nei guai.', come: 'Conta il mana: devono cadere prima di toccarti. Impara anche il gelo: ai demoni il fuoco fa poco.', hp: 18, hl: 4.2, mp: 10, ml: 2.2, elu: 8, vol: 30, ar: { fuoco: 4, schivata: 1 }, ap: { lame: -2, asce: -3, aste: -2, tiro: -2, vigore: -2, corazze: -3, schivata: 0, passo: 0, fuoco: 4, gelo: 0, evoca: 1, ombra: 0, fede: 0 }, eq: ['bastone', 'tunica'], mg: ['scintilla', 'vampa'], za: ['pcura', 'pcura', 'pmana', 'rbalzo'] },
  osric: { n: 'Osric Cinerino', r: 'Evocatore', p: 'umani', f: 0, d: 'Non combatte: fa combattere gli altri. Lupi, lame, morti rialzati.', come: 'Tieni sempre qualcuno fra te e loro. I corpi per terra sono i tuoi soldati.', hp: 17, hl: 3.4, mp: 9, ml: 2, elu: 8, vol: 32, ar: { evoca: 3, ombra: 2, schivata: 1 }, ap: { lame: -1, asce: -2, aste: -1, tiro: -1, vigore: -1, corazze: -2, schivata: 0, passo: 0, fuoco: -1, gelo: 0, evoca: 4, ombra: 3, fede: -2 }, eq: ['bastone', 'tunica'], mg: ['lupo', 'dolore'], za: ['pcura', 'pcura', 'pmana', 'rpaura'] },
  teodora: { n: 'Teodora Lucente', r: 'Sacerdotessa', p: 'umani', f: 1, dio: 'eldara', d: 'Mazza, scudo e un dio che ascolta già. Non morti e demoni la temono.', come: 'La Guarigione ti salva se la chiami prima dell’ultimo momento. Eldara vuole battaglie leali.', hp: 23, hl: 5.1, mp: 3, ml: 1, elu: 7, vol: 34, ar: { asce: 2, corazze: 2, fede: 3, vigore: 1 }, ap: { lame: -1, asce: 2, aste: 0, tiro: -1, vigore: 1, corazze: 2, schivata: -1, passo: -2, fuoco: -1, gelo: 1, evoca: 0, ombra: -4, fede: 4 }, eq: ['mazza', 'borchie', 'brocchiere'], za: ['pcura', 'pcura', 'asanta', 'rpaura'] },
  krug: { n: 'Krug Zannastorta', r: 'Lanciere orco', p: 'orchi', f: 0, d: 'Colpisce a due passi con la lancia e lancia giavellotti. Ha lasciato le schiere di Karmoth.', come: 'Fai un passo indietro e colpisci chi avanza. Gli orchi lo odiano, i nani pure.', hp: 25, hl: 5, mp: 0, ml: .2, elu: 8, vol: 18, ar: { aste: 3, vigore: 2, schivata: 2, tiro: 2 }, ap: { lame: 0, asce: 1, aste: 3, tiro: 1, vigore: 2, corazze: 0, schivata: 1, passo: -1, fuoco: -2, gelo: -3, evoca: -2, ombra: 0, fede: 0 }, eq: ['lancia', 'cuoio'], za: ['pcura', 'pcura', 'giavellotto', 'giavellotto', 'giavellotto', 'giavellotto', 'giavellotto', 'pforza'] }
};

// ---------- creature ----------
// h vita, ca armatura, e schivata, a mira, d danno, v tempo di un passo, w tempo di un colpo, x esperienza, g grandezza (volontà), s specie, f disegno
// ab: che cosa sa fare. [tipo, {dati}] — cd turni fra una volta e l'altra
const D = (el, d, r, cd, n, o = {}) => ['dardo', { el, d, r, cd, n, ...o }], EV = (k, q, cd, n, o = {}) => ['evoca', { k, q, cd, n, ...o }];
export const MO = {
  // Vecchie Gallerie
  ratto: { n: 'Ratto gigante', h: 6, ca: 0, e: 6, a: 0, d: [1, 4], v: 7, w: 10, x: 4, l: 1, s: 'bestia', t: 'Veloce e debole. Scappare non serve.' },
  goblin: { n: 'Goblin', h: 9, ca: 1, e: 4, a: 0, d: [1, 6], v: 10, w: 10, x: 8, l: 1, s: 'goblin', t: 'Da solo è poca cosa. Non viene mai da solo.' },
  goblinarco: { n: 'Goblin arciere', h: 8, ca: 0, e: 5, a: 1, d: [1, 4], v: 10, w: 10, x: 11, l: 1, s: 'goblin', lon: 4, ab: [D('fis', [2, 6], 7, 0, 'Freccia', { arco: 1 })], t: 'Tira da lontano. Svolta un angolo e verrà lui da te.' },
  goblinsciamano: { n: 'Goblin sciamano', h: 9, ca: 0, e: 4, a: 1, d: [1, 4], v: 10, w: 10, x: 16, l: 2, s: 'goblin', lon: 4, ab: [D('fulmine', [3, 8], 6, 3, 'Scintilla'), ['cura', { q: 8, cd: 5, n: 'Cura un compagno' }]], t: 'Cura gli altri: va abbattuto per primo.' },
  pipistrello: { n: 'Pipistrello', h: 6, ca: 0, e: 12, a: 1, d: [1, 4], v: 5, w: 10, x: 5, l: 1, s: 'bestia', vola: 1, matto: 1, t: 'Svolazza a caso, difficile da colpire.' },
  scheletro: { n: 'Scheletro', h: 14, ca: 2, e: 3, a: 1, d: [2, 7], v: 11, w: 10, x: 14, l: 2, s: 'morto', t: 'Lame e frecce gli fanno poco; le mazze lo rompono.', duro: 1 },
  melma: { n: 'Melma verde', h: 20, ca: 0, e: 0, a: 1, d: [2, 6], v: 15, w: 10, x: 12, l: 2, s: 'cosa', ab: [['corrode', { n: 'Corrode l’armatura' }]], t: 'Lentissima: puoi andartene quando vuoi. Il suo tocco rovina l’armatura per un po’.' },
  ogre: { n: 'Ogre', h: 34, ca: 2, e: 2, a: 0, d: [6, 16], v: 10, w: 15, x: 42, l: 3, s: 'gigante', g: 2, t: 'Due colpi e sei a terra. Colpisce piano: tiro, fiale, trappole, oppure girargli alla larga.' },
  goblincapo: { n: 'Skrag, capo dei goblin', h: 38, ca: 3, e: 5, a: 3, d: [3, 9], v: 10, w: 10, x: 60, l: 3, s: 'goblin', capo: 1, g: 1, ab: [['urla', { cd: 12, n: 'Chiama i suoi' }], EV('goblin', 2, 14, 'Fa arrivare due goblin', { max: 2 })], t: 'Combatte circondato dai suoi. Costringilo in un corridoio.' },
  // Bosco Antico
  lupo: { n: 'Lupo', h: 15, ca: 1, e: 8, a: 2, d: [3, 7], v: 7, w: 10, x: 16, l: 3, s: 'bestia', branco: 1, t: 'Caccia in branco e ti gira attorno. Spalle al muro.' },
  ragno: { n: 'Ragno gigante', h: 18, ca: 2, e: 7, a: 3, d: [2, 7], v: 8, w: 10, x: 26, l: 4, s: 'bestia', ve: 5, ab: [['tela', { r: 5, cd: 7, n: 'Lancia ragnatele' }]], t: 'Il morso avvelena, la tela blocca. Il fuoco brucia le tele.' },
  cinghiale: { n: 'Cinghiale furioso', h: 26, ca: 3, e: 3, a: 2, d: [4, 10], v: 9, w: 11, x: 24, l: 3, s: 'bestia', ab: [['carica', { r: 5, cd: 5, n: 'Carica' }]], t: 'Se ha spazio davanti carica, e fa molto male. Stagli vicino o dietro un albero.' },
  elforin: { n: 'Elfo rinnegato', h: 20, ca: 3, e: 9, a: 4, d: [3, 8], v: 10, w: 10, x: 34, l: 4, s: 'gente', lon: 5, ab: [D('fis', [4, 10], 8, 0, 'Freccia', { arco: 1 })], t: 'Arciere preciso che mantiene la distanza. Usa alberi e cespugli.' },
  driade: { n: 'Driade corrotta', h: 22, ca: 2, e: 7, a: 2, d: [2, 6], v: 10, w: 10, x: 34, l: 4, s: 'bosco', lon: 3, ab: [['radici', { r: 6, cd: 7, n: 'Radici che bloccano' }], ['cura', { q: 12, cd: 6, n: 'Cura un compagno' }]], t: 'Ti inchioda sul posto mentre gli altri arrivano.' },
  albero: { n: 'Albero vivente', h: 58, ca: 7, e: 0, a: 1, d: [8, 18], v: 20, w: 15, x: 48, l: 4, s: 'bosco', g: 2, debole: 'fuoco', t: 'Lentissimo e pesante. Il fuoco gli fa il doppio.' },
  orso: { n: 'Orso', h: 44, ca: 3, e: 3, a: 2, d: [5, 13], v: 9, w: 12, x: 42, l: 4, s: 'bestia', g: 1, t: 'Forte, diretto, senza trucchi.' },
  regina: { n: 'La Regina dei ragni', h: 92, ca: 5, e: 6, a: 5, d: [5, 13], v: 10, w: 10, x: 190, l: 6, s: 'bestia', capo: 1, g: 2, ve: 8, ab: [['tela', { r: 6, cd: 6, n: 'Lancia ragnatele' }], EV('ragnetto', 3, 9, 'Schiude le uova', { max: 6 })], t: 'Più dura lo scontro, più uova si schiudono.' },
  ragnetto: { n: 'Ragnetto', h: 7, ca: 0, e: 8, a: 1, d: [1, 4], v: 8, w: 10, x: 2, l: 2, s: 'bestia', ve: 2, t: 'Piccolo e velenoso.' },
  // Miniere di Rocca Fonda
  orco: { n: 'Orco', h: 21, ca: 4, e: 4, a: 2, d: [3, 11], v: 10, w: 10, x: 24, l: 3, s: 'orco', t: 'Il soldato delle schiere di Karmoth.' },
  orcobal: { n: 'Orco balestriere', h: 19, ca: 3, e: 4, a: 4, d: [2, 7], v: 10, w: 10, x: 32, l: 4, s: 'orco', lon: 5, ab: [D('fis', [6, 14], 8, 2, 'Quadrello', { arco: 1 })], t: 'Tira un turno sì e due no: avanza mentre ricarica.' },
  orcoscia: { n: 'Orco sciamano', h: 20, ca: 2, e: 5, a: 2, d: [2, 6], v: 10, w: 10, x: 40, l: 4, s: 'orco', lon: 4, ab: [D('fuoco', [5, 12], 6, 3, 'Dardo di fuoco'), ['sprona', { cd: 9, n: 'Rende rapidi i compagni' }]], t: 'Da solo è debole; dietro una fila di orchi è un disastro.' },
  tamburo: { n: 'Tamburino', h: 16, ca: 2, e: 6, a: 1, d: [2, 6], v: 9, w: 10, x: 26, l: 3, s: 'orco', lon: 6, ab: [['urla', { cd: 6, n: 'Batte l’allarme', forte: 1 }]], t: 'Appena ti vede batte il tamburo e sveglia il piano. Uccidilo prima, o mettilo a tacere.' },
  coboldo: { n: 'Coboldo minatore', h: 14, ca: 2, e: 7, a: 2, d: [2, 6], v: 10, w: 10, x: 24, l: 3, s: 'coboldo', lon: 4, ab: [['bomba', { d: [5, 13], r: 5, cd: 5, n: 'Lancia polvere da mina' }]], t: 'Le sue cariche esplodono un turno dopo essere cadute: spostati.' },
  troll: { n: 'Troll di roccia', h: 60, ca: 4, e: 2, a: 2, d: [6, 16], v: 10, w: 12, x: 78, l: 5, s: 'gigante', g: 2, rig: 3, debole: 'fuoco', t: 'Le ferite si chiudono da sole. Solo il fuoco lo impedisce: abbattilo in fretta o lascialo stare.' },
  vermescavo: { n: 'Verme delle rocce', h: 40, ca: 6, e: 1, a: 1, d: [5, 12], v: 12, w: 12, x: 42, l: 4, s: 'bestia', scava: 1, t: 'Passa attraverso la roccia. Nessuna porta lo ferma.' },
  gorlak: { n: 'Gorlak Spaccapietre', h: 118, ca: 7, e: 3, a: 5, d: [9, 21], v: 10, w: 13, x: 220, l: 6, s: 'gigante', capo: 1, g: 3, rig: 2, debole: 'fuoco', ab: [['terremoto', { d: [6, 14], r: 2, cd: 6, n: 'Colpo a terra' }]], t: 'Quando alza la mazza sopra la testa, allontanati di tre passi.' },
  // Palude di Vetroscuro
  serpe: { n: 'Serpe d’acqua', h: 24, ca: 2, e: 9, a: 4, d: [3, 8], v: 8, w: 10, x: 34, l: 4, s: 'bestia', ve: 7, nuota: 1, t: 'Nuota dove non puoi seguirla. Combatti lontano dalla riva.' },
  rana: { n: 'Rana mostruosa', h: 32, ca: 2, e: 5, a: 3, d: [4, 10], v: 9, w: 11, x: 36, l: 4, s: 'bestia', nuota: 1, ab: [['tira', { r: 4, cd: 5, n: 'Lingua che ti trascina' }]], t: 'La lingua ti tira accanto a lei, magari in mezzo agli altri.' },
  lucertola: { n: 'Lucertoloide', h: 36, ca: 5, e: 6, a: 4, d: [5, 13], v: 10, w: 11, x: 48, l: 5, s: 'gente', nuota: 1, lungo: 1, t: 'La sua lancia arriva a due caselle.' },
  fuocofatuo: { n: 'Fuoco fatuo', h: 16, ca: 0, e: 16, a: 4, d: [3, 9], v: 6, w: 10, x: 44, l: 5, s: 'spirito', vola: 1, el: 'fulmine', matto: .3, t: 'Quasi impossibile da colpire con le armi. Le magie ad area lo prendono.' },
  strega: { n: 'Strega di palude', h: 34, ca: 2, e: 8, a: 3, d: [2, 7], v: 10, w: 10, x: 66, l: 5, s: 'gente', lon: 4, ab: [D('veleno', [5, 12], 7, 2, 'Getto velenoso'), ['malia', { ef: 'lento', r: 6, cd: 8, n: 'Maledizione della lentezza', po: 55 }], ['svanisce', { cd: 9, n: 'Si sposta quando è ferita' }]], t: 'Maledice, avvelena e sparisce. Romperle la visuale vale più che inseguirla.' },
  idra: { n: 'Idra', h: 70, ca: 4, e: 3, a: 4, d: [4, 9], v: 12, w: 11, x: 105, l: 6, s: 'bestia', g: 2, nuota: 1, colpi: 4, t: 'Morde quattro volte. Con le lame le teste ricrescono: meglio mazze, aste o fuoco.' , teste: 1 },
  morgha: { n: 'Morgha, madre dell’acqua nera', h: 125, ca: 5, e: 9, a: 6, d: [5, 13], v: 10, w: 10, x: 280, l: 7, s: 'gente', capo: 1, g: 2, lon: 4, nuota: 1, ab: [D('veleno', [9, 19], 7, 2, 'Getto velenoso'), ['malia', { ef: 'lento', r: 7, cd: 9, n: 'Maledizione della lentezza', po: 75 }], EV('serpe', 2, 11, 'Chiama le serpi', { max: 4 }), ['svanisce', { cd: 8, n: 'Si sposta quando è ferita' }]], t: 'Se la insegui nell’acqua perdi. Aspettala all’asciutto.' },
  // Cripte dei Re
  zombi: { n: 'Morto che cammina', h: 40, ca: 2, e: 0, a: 2, d: [4, 11], v: 15, w: 12, x: 30, l: 4, s: 'morto', t: 'Lento e tenace. Finché arde la lanterna nera, si rialza.' },
  schelguer: { n: 'Guardia delle tombe', h: 36, ca: 8, e: 4, a: 4, d: [5, 13], v: 10, w: 10, x: 48, l: 5, s: 'morto', duro: 1, t: 'Scudo e armatura antica. Le mazze contano il doppio.' },
  schelarco: { n: 'Arciere d’ossa', h: 26, ca: 3, e: 6, a: 5, d: [2, 7], v: 10, w: 10, x: 42, l: 5, s: 'morto', duro: 1, lon: 5, ab: [D('fis', [5, 13], 8, 0, 'Freccia', { arco: 1 })], t: 'Sta in fondo ai corridoi lunghi.' },
  ghoul: { n: 'Ghoul', h: 36, ca: 3, e: 7, a: 4, d: [4, 10], v: 9, w: 10, x: 52, l: 5, s: 'morto', ab: [['paralizza', { p: 22, n: 'Artigli che bloccano' }]], t: 'I suoi artigli possono paralizzarti per due turni. Non lasciarne arrivare due.' },
  spettro: { n: 'Spettro', h: 30, ca: 0, e: 11, a: 5, d: [4, 11], v: 9, w: 10, x: 60, l: 5, s: 'morto', vola: 1, muri: 1, el: 'ombra', eter: 1, t: 'Passa i muri e succhia mana. Le armi comuni gli fanno metà danno; luce, fuoco e magia no.' },
  negromante: { n: 'Negromante', h: 34, ca: 2, e: 7, a: 3, d: [2, 7], v: 10, w: 10, x: 74, l: 6, s: 'gente', lon: 5, ab: [D('ombra', [6, 14], 7, 2, 'Dardo d’ombra'), ['rialza', { cd: 6, n: 'Rialza i caduti' }]], t: 'Ogni morto che lasci a terra torna in piedi per lui.' },
  aldomir: { n: 'Re Aldomir', h: 135, ca: 10, e: 6, a: 7, d: [9, 21], v: 10, w: 11, x: 300, l: 7, s: 'morto', capo: 1, g: 3, ab: [['malia', { ef: 'paura', r: 6, cd: 10, n: 'Sguardo del re', po: 65 }], EV('schelguer', 2, 14, 'Chiama la sua guardia', { max: 4 })], t: 'Il suo giuramento lo tiene in piedi. Non serve per forza la spada.' },
  // Rocca Rossa
  orcoguer: { n: 'Guerriero orco', h: 42, ca: 8, e: 5, a: 5, d: [6, 16], v: 10, w: 11, x: 58, l: 5, s: 'orco', t: 'Corazza, scudo e disciplina.' },
  berserker: { n: 'Furioso', h: 46, ca: 3, e: 6, a: 5, d: [7, 18], v: 8, w: 9, x: 66, l: 6, s: 'orco', t: 'Rapido e senza difesa. Rallentalo o bloccalo prima che arrivi.' },
  cavalupi: { n: 'Cavalca-lupi', h: 44, ca: 5, e: 7, a: 5, d: [6, 14], v: 6, w: 10, x: 66, l: 6, s: 'orco', ab: [['carica', { r: 6, cd: 6, n: 'Carica' }]], t: 'Velocissimo. In un corridoio stretto la carica non serve.' },
  sacerdorco: { n: 'Sacerdote rosso', h: 38, ca: 4, e: 5, a: 4, d: [3, 9], v: 10, w: 10, x: 78, l: 6, s: 'orco', lon: 5, ab: [D('ombra', [8, 15], 7, 3, 'Castigo', { certo: 1 }), ['cura', { q: 22, cd: 5, n: 'Cura un compagno' }], ['sprona', { cd: 10, n: 'Rende rapidi i compagni' }]], t: 'Il suo castigo non si schiva. Va tolto di mezzo o tenuto fuori vista.' },
  trollguerra: { n: 'Troll da guerra', h: 92, ca: 8, e: 2, a: 5, d: [10, 24], v: 11, w: 13, x: 130, l: 7, s: 'gigante', g: 3, rig: 3, debole: 'fuoco', t: 'Un muro che cammina. Fuoco, ghiaccio, o un’altra strada.' },
  grumak: { n: 'Grumak il Rosso', h: 165, ca: 11, e: 6, a: 8, d: [12, 27], v: 9, w: 11, x: 340, l: 8, s: 'orco', capo: 1, g: 3, ab: [['urla', { cd: 10, n: 'Chiama la guarnigione', forte: 1 }], ['carica', { r: 5, cd: 6, n: 'Carica' }], ['infuria', { n: 'Sotto metà vita si infuria' }]], t: 'Quando è a metà vita diventa più rapido. Tieni in serbo qualcosa per quel momento.' },
  // Torre di Zelmar
  apprendista: { n: 'Apprendista', h: 34, ca: 2, e: 8, a: 4, d: [2, 7], v: 10, w: 10, x: 66, l: 6, s: 'gente', lon: 5, ab: [D('fuoco', [7, 16], 7, 2, 'Dardo di fuoco'), D('gelo', [6, 13], 7, 2, 'Scheggia di gelo', { lento: 40 }), ['svanisce', { cd: 8, n: 'Si sposta quando è ferito' }]], t: 'Fragile, ma tira da ogni angolo.' },
  gargolla: { n: 'Gargolla', h: 58, ca: 12, e: 5, a: 5, d: [7, 17], v: 9, w: 11, x: 90, l: 6, s: 'cosa', vola: 1, duro: 1, t: 'Di pietra: colpi piccoli non la scalfiscono.' },
  spadanim: { n: 'Spada animata', h: 28, ca: 9, e: 13, a: 7, d: [6, 15], v: 7, w: 8, x: 64, l: 6, s: 'cosa', vola: 1, t: 'Rapidissima. Affrontala in un punto dove arriva da sola.' },
  occhio: { n: 'Occhio fluttuante', h: 44, ca: 2, e: 4, a: 2, d: [1, 4], v: 14, w: 10, x: 74, l: 6, s: 'cosa', vola: 1, lon: 5, ab: [['sguardo', { r: 6, cd: 7, n: 'Sguardo che paralizza', po: 60 }]], t: 'Un turno prima di paralizzarti si illumina: esci dalla sua vista.' },
  elefuoco: { n: 'Elementale di fuoco', h: 54, ca: 4, e: 8, a: 6, d: [7, 16], v: 8, w: 10, x: 92, l: 7, s: 'cosa', el: 'fuoco', imm: ['fuoco'], debole: 'gelo', scia: 'fuoco', t: 'Lascia fiamme dove passa. Il gelo gli fa il doppio.' },
  golem: { n: 'Golem di ferro', h: 110, ca: 14, e: 1, a: 5, d: [10, 24], v: 14, w: 14, x: 130, l: 7, s: 'cosa', g: 3, duro: 1, imm: ['veleno', 'fulmine', 'ombra'], t: 'Lento. La magia dell’ombra e il veleno non gli fanno niente.' },
  zelmar: { n: 'Zelmar, il mago della Torre', h: 145, ca: 6, e: 11, a: 7, d: [4, 12], v: 10, w: 10, x: 380, l: 8, s: 'gente', capo: 1, g: 3, lon: 5, ab: [['palla', { el: 'fuoco', d: [12, 26], r: 7, cd: 4, n: 'Palla di fuoco' }], D('fulmine', [10, 22], 8, 2, 'Fulmine'), EV('spadanim', 2, 12, 'Anima le spade', { max: 4 }), ['svanisce', { cd: 7, n: 'Si sposta quando è ferito' }]], t: 'Le caselle rosse sono dove cadrà il fuoco. Il silenzio lo rende quasi innocuo.' },
  // Monte Cenere
  salamandra: { n: 'Salamandra', h: 50, ca: 6, e: 7, a: 6, d: [6, 15], v: 9, w: 10, x: 82, l: 6, s: 'bestia', imm: ['fuoco'], debole: 'gelo', ab: [['soffio', { el: 'fuoco', d: [7, 15], r: 3, cd: 5, n: 'Soffio di fuoco' }]], t: 'Vive nella lava e ci passa attraverso.', lava: 1 },
  coboldoced: { n: 'Coboldo del culto', h: 34, ca: 5, e: 9, a: 6, d: [5, 12], v: 10, w: 9, x: 54, l: 6, s: 'coboldo', branco: 1, t: 'Protegge il sonno del drago. Attacca in gruppo.' },
  coboldomago: { n: 'Custode del fuoco', h: 38, ca: 3, e: 8, a: 5, d: [3, 8], v: 10, w: 10, x: 86, l: 7, s: 'coboldo', lon: 5, imm: ['fuoco'], ab: [['palla', { el: 'fuoco', d: [9, 20], r: 7, cd: 5, n: 'Palla di fuoco' }], ['sprona', { cd: 10, n: 'Rende rapidi i compagni' }]], t: 'Le caselle rosse sono dove cadrà il fuoco: hai un turno per spostarti.' },
  dragonetto: { n: 'Dragonetto', h: 64, ca: 8, e: 8, a: 6, d: [7, 17], v: 8, w: 11, x: 110, l: 7, s: 'drago', vola: 1, g: 1, imm: ['fuoco'], ab: [['soffio', { el: 'fuoco', d: [9, 19], r: 4, cd: 6, n: 'Soffio di fuoco' }]], t: 'Vola e soffia. Un angolo di muro ferma il soffio.' },
  gigafuoco: { n: 'Gigante del fuoco', h: 120, ca: 9, e: 3, a: 6, d: [13, 28], v: 10, w: 14, x: 160, l: 8, s: 'gigante', g: 3, imm: ['fuoco'], debole: 'gelo', ab: [['masso', { d: [10, 22], r: 6, cd: 4, n: 'Lancia un masso ardente' }]], t: 'Colpi enormi e lenti. Lancia massi se resti lontano in vista.' },
  drago: { n: 'Ardhrax, il drago del Monte Cenere', h: 250, ca: 14, e: 6, a: 9, d: [14, 32], v: 9, w: 11, x: 600, l: 10, s: 'drago', capo: 1, g: 4, vola: 1, imm: ['fuoco'], debole: 'gelo', ab: [['soffio', { el: 'fuoco', d: [18, 38], r: 6, cd: 5, n: 'Grande soffio' }], ['carica', { r: 5, cd: 7, n: 'Si avventa' }]], t: 'Dorme leggero. Si può combattere, derubare o trattare.' },
  // Montagna
  diavoletto: { n: 'Diavoletto', h: 34, ca: 4, e: 14, a: 6, d: [5, 11], v: 6, w: 9, x: 60, l: 7, s: 'demone', vola: 1, res: ['fuoco'], matto: .2, ab: [['svanisce', { cd: 4, n: 'Appare e scompare' }]], t: 'Appare e scompare. Colpisce e fugge.' },
  segugio: { n: 'Segugio di brace', h: 52, ca: 6, e: 9, a: 7, d: [7, 16], v: 6, w: 10, x: 84, l: 8, s: 'demone', branco: 1, res: ['fuoco'], ab: [['soffio', { el: 'fuoco', d: [6, 14], r: 3, cd: 5, n: 'Soffio di fuoco' }]], t: 'Arriva in branco, correndo.' },
  demone: { n: 'Demone alato', h: 95, ca: 10, e: 9, a: 8, d: [11, 24], v: 8, w: 10, x: 170, l: 9, s: 'demone', vola: 1, g: 2, res: ['fuoco'], ab: [D('ombra', [11, 22], 7, 3, 'Saetta oscura')], t: 'Veloce, forte e vola. L’acqua consacrata lo ferisce molto.' },
  demoneferro: { n: 'Demone di ferro', h: 130, ca: 16, e: 3, a: 8, d: [14, 30], v: 11, w: 13, x: 190, l: 9, s: 'demone', g: 3, duro: 1, t: 'Corazza vivente. Magie e mazze passano meglio delle lame.' },
  cavmorte: { n: 'Cavaliere della morte', h: 98, ca: 13, e: 7, a: 9, d: [12, 26], v: 10, w: 10, x: 180, l: 9, s: 'morto', g: 2, ab: [['malia', { ef: 'paura', r: 6, cd: 10, n: 'Voce che spaventa', po: 75 }]], t: 'Un guerriero antico al servizio di Karmoth.' },
  oscuro: { n: 'Stregone oscuro', h: 60, ca: 4, e: 10, a: 6, d: [4, 11], v: 10, w: 10, x: 160, l: 9, s: 'gente', lon: 5, ab: [D('ombra', [12, 24], 8, 2, 'Saetta oscura'), ['malia', { ef: 'lento', r: 7, cd: 8, n: 'Maledizione della lentezza', po: 85 }], EV('diavoletto', 1, 10, 'Chiama un diavoletto', { max: 2 })], t: 'Tienilo fuori vista o abbattilo subito.' },
  ombra: { n: 'Ombra affamata', h: 58, ca: 0, e: 12, a: 8, d: [8, 18], v: 9, w: 10, x: 130, l: 8, s: 'morto', vola: 1, muri: 1, el: 'ombra', eter: 1, t: 'Passa i muri. Le armi comuni le fanno metà danno.' },
  varkas: { n: 'Varkas, il Cavaliere Nero', h: 60, ca: 9, e: 7, a: 6, d: [6, 15], v: 10, w: 11, x: 120, l: 5, s: 'gente', capo: 1, g: 3, ab: [['carica', { r: 4, cd: 7, n: 'Affondo' }]], t: 'Il campione di Karmoth. Quando si vede perso, si ritira: vi rivedrete.' },
  karmoth: { n: 'Karmoth, il Signore del Buio', h: 420, ca: 14, e: 8, a: 11, d: [16, 34], v: 10, w: 11, x: 0, l: 14, s: 'demone', capo: 1, g: 5, res: ['fuoco', 'ombra'], ab: [], t: 'Ogni sigillo in tuo possesso gli toglie un potere.' },
  bandito: { n: 'Bandito', h: 22, ca: 3, e: 7, a: 3, d: [3, 9], v: 10, w: 10, x: 26, l: 3, s: 'gente', t: 'Vuole la borsa più che la vita.' },
  banditoarco: { n: 'Bandito con l’arco', h: 18, ca: 2, e: 8, a: 3, d: [2, 6], v: 10, w: 10, x: 28, l: 3, s: 'gente', lon: 5, ab: [D('fis', [3, 9], 7, 0, 'Freccia', { arco: 1 })], t: 'Sta dietro gli altri e tira.' },
  // alleati ed evocati (niente esperienza)
  alupo: { n: 'Lupo evocato', h: 14, ca: 1, e: 8, a: 3, d: [2, 6], v: 8, w: 10, x: 0, l: 2, s: 'bestia', f: 'lupo', t: 'Combatte per te.' },
  alama: { n: 'Lama danzante', h: 12, ca: 6, e: 12, a: 6, d: [4, 10], v: 6, w: 8, x: 0, l: 4, s: 'cosa', f: 'spadanim', vola: 1, t: 'Combatte per te.' },
  agolem: { n: 'Guardiano di pietra', h: 80, ca: 10, e: 0, a: 4, d: [6, 15], v: 14, w: 13, x: 0, l: 5, s: 'cosa', f: 'golem', g: 3, t: 'Combatte per te.' },
  avento: { n: 'Signore dei venti', h: 70, ca: 5, e: 12, a: 8, d: [9, 20], v: 6, w: 9, x: 0, l: 7, s: 'cosa', f: 'vento', vola: 1, colpi: 2, ab: [D('fulmine', [8, 18], 6, 3, 'Fulmine')], t: 'Combatte per te.' },
  abestia: { n: 'Compagno di Silvana', h: 24, ca: 2, e: 7, a: 3, d: [3, 8], v: 9, w: 10, x: 0, l: 2, s: 'bestia', f: 'lupo', t: 'La bestia che Silvana ti ha affidato. Cresce con te.' },
  aspirito: { n: 'Spirito guerriero', h: 60, ca: 7, e: 8, a: 8, d: [9, 19], v: 9, w: 10, x: 0, l: 6, s: 'spirito', f: 'spiritog', t: 'Risponde al corno.' },
  aosso: { n: 'Morto rialzato', h: 26, ca: 3, e: 3, a: 4, d: [4, 10], v: 11, w: 10, x: 0, l: 4, s: 'morto', f: 'zombi', t: 'Combatte per te, finché dura.' },
  guardia: { n: 'Guardia del borgo', h: 34, ca: 7, e: 6, a: 4, d: [4, 11], v: 10, w: 10, x: 0, l: 4, s: 'gente', f: 'guardia', t: 'Difende Roccaferma.' },
  arcelfo: { n: 'Arciere del Bosco', h: 34, ca: 4, e: 11, a: 7, d: [4, 10], v: 9, w: 10, x: 0, l: 6, s: 'gente', f: 'elfo', lon: 5, ab: [D('fis', [6, 14], 8, 0, 'Freccia', { arco: 1 })], t: 'Mandato da Sirelin.' },
  nanoguer: { n: 'Scudiero di Rocca Fonda', h: 62, ca: 12, e: 4, a: 6, d: [7, 17], v: 11, w: 11, x: 0, l: 6, s: 'gente', f: 'nano', t: 'Mandato da re Dorrik.' },
  ushkag: { n: 'Ushka', h: 64, ca: 7, e: 8, a: 8, d: [8, 19], v: 9, w: 10, x: 0, l: 6, s: 'orco', f: 'ushka', t: 'Vuole la testa di Grumak e la pace con il borgo.' },
  merc: { n: 'Gaspar, spada a pagamento', h: 40, ca: 7, e: 8, a: 5, d: [4, 12], v: 10, w: 10, x: 0, l: 4, s: 'gente', f: 'merc', t: 'Pagato per un luogo. Combatte bene, ma se è ferito si ritira.' },
  lupobianco: { n: 'Lupo bianco', h: 60, ca: 4, e: 11, a: 8, d: [7, 16], v: 7, w: 9, x: 0, l: 6, s: 'bestia', f: 'lupobianco', t: 'Ti segue da quando gli hai lasciato la vita.' }
};
export const SPECIE = { bestia: 'Bestia', goblin: 'Goblin', morto: 'Non morto', cosa: 'Creatura costruita', gigante: 'Gigante', gente: 'Persona', orco: 'Orco', bosco: 'Creatura del bosco', coboldo: 'Coboldo', drago: 'Drago', demone: 'Demone', spirito: 'Spirito' };
export const SENZAVELENO = ['morto', 'cosa', 'spirito'], RAGIONA = ['gente', 'orco', 'goblin', 'coboldo', 'gigante', 'drago'], MALE = ['morto', 'demone'];

// ---------- luoghi: l livello, pi piani, gen come è fatto, chi ci vive (nemico, peso, quanti) ----------
export const LUOGHI = {
  borgo: { n: 'Roccaferma', t: 'Il borgo di frontiera. Qui nessuno ti attacca.', x: 47, y: 66, i: 'village', c: '#d8b070' },
  gallerie: { n: 'Vecchie Gallerie', l: 1, pi: 3, gen: 'stanze', x: 28, y: 75, i: 'cave-entrance', c: '#a89a84', t: 'Da qui sono usciti i goblin.', pr: 'Goblin in gruppo: chi li affronta allo scoperto finisce circondato.', chi: [['ratto', 5, 2], ['goblin', 6, 3], ['goblinarco', 3, 1], ['pipistrello', 2, 2], ['scheletro', 2, 1], ['melma', 1.5, 1], ['goblinsciamano', 2, 1]], capo: 'goblincapo' },
  bosco: { n: 'Bosco Antico', l: 3, pi: 3, gen: 'bosco', sig: 1, x: 20, y: 48, i: 'forest', c: '#6aa04a', t: 'La casa degli elfi, invasa dai ragni.', pr: 'Niente corridoi: branchi e arcieri arrivano da ogni lato. L’erba alta nasconde te e loro.', chi: [['lupo', 5, 3], ['ragno', 4, 1], ['cinghiale', 3, 1], ['elforin', 3, 1], ['driade', 2, 1], ['albero', 2, 1], ['orso', 2, 1]], capo: 'regina', nome: 'Sigillo di Foglia' },
  miniere: { n: 'Miniere di Rocca Fonda', l: 3, pi: 3, gen: 'miniera', sig: 1, x: 76, y: 74, i: 'mine-wagon', c: '#c98a4a', buio: 1, eco: 1.6, t: 'Le miniere dei nani, prese dagli orchi.', pr: 'Buio, ed eco: ogni rumore arriva lontano. La polvere da mina esplode con il fuoco.', chi: [['orco', 6, 3], ['orcobal', 3, 1], ['orcoscia', 2, 1], ['tamburo', 2, 1], ['coboldo', 3, 2], ['troll', 1.4, 1], ['vermescavo', 1.6, 1]], capo: 'gorlak', nome: 'Sigillo di Pietra' },
  palude: { n: 'Palude di Vetroscuro', l: 5, pi: 3, gen: 'palude', sig: 1, x: 17, y: 25, i: 'swamp', c: '#7a9a6a', t: 'Acqua nera, streghe e idre.', pr: 'L’acqua ti rallenta e loro ci nuotano. I vapori avvelenano.', chi: [['serpe', 5, 2], ['rana', 4, 1], ['lucertola', 4, 2], ['fuocofatuo', 2, 1], ['strega', 2.4, 1], ['idra', 1.6, 1]], capo: 'morgha', nome: 'Sigillo d’Acqua' },
  cripte: { n: 'Cripte dei Re', l: 5, pi: 3, gen: 'cripta', sig: 1, x: 84, y: 50, i: 'tombstone', c: '#b0a8c0', t: 'Qui riposavano i re della Marca.', pr: 'I morti si rialzano finché arde la lanterna nera del piano. Trovala e spegnila.', chi: [['zombi', 5, 2], ['schelguer', 4, 1], ['schelarco', 3, 1], ['ghoul', 3, 1], ['spettro', 2, 1], ['negromante', 1.6, 1]], capo: 'aldomir', nome: 'Sigillo d’Osso' },
  rocca: { n: 'Rocca Rossa', l: 6, pi: 3, gen: 'rocca', sig: 1, x: 80, y: 27, i: 'medieval-gate', c: '#d05a4a', t: 'La fortezza degli orchi di Grumak.', pr: 'Le sentinelle corrono alla campana. Se suona, arriva la guarnigione.', chi: [['orcoguer', 6, 2], ['berserker', 3, 1], ['orcobal', 3, 2], ['cavalupi', 2, 1], ['sacerdorco', 2, 1], ['tamburo', 1.5, 1], ['trollguerra', 1.3, 1]], capo: 'grumak', nome: 'Sigillo di Sangue' },
  torre: { n: 'Torre di Zelmar', l: 7, pi: 3, gen: 'torre', sig: 1, x: 33, y: 17, i: 'evil-tower', c: '#8a8aff', t: 'Un mago che ha scelto il nemico.', pr: 'Magia da ogni angolo, cerchi che spostano. Finché il cristallo del piano è intero, le statue si muovono.', chi: [['apprendista', 4, 2], ['spadanim', 4, 2], ['gargolla', 3, 1], ['occhio', 2.4, 1], ['elefuoco', 2.4, 1], ['golem', 1.6, 1]], capo: 'zelmar', nome: 'Sigillo di Stella' },
  cenere: { n: 'Monte Cenere', l: 7, pi: 2, gen: 'lava', sig: 1, x: 62, y: 14, i: 'mountains', c: '#ff7a3c', t: 'La tana di Ardhrax, il drago.', pr: 'Il drago dorme leggero: ogni fracasso lo avvicina al risveglio. La lava chiude le strade.', chi: [['coboldoced', 5, 3], ['salamandra', 4, 1], ['coboldomago', 2.4, 1], ['dragonetto', 2.4, 1], ['gigafuoco', 1.4, 1]], capo: 'drago', nome: 'Sigillo di Fuoco' },
  montagna: { n: 'Monte Tenebra', l: 9, pi: 4, gen: 'abisso', x: 50, y: 34, i: 'overlord-helm', c: '#b04ad0', t: 'Dove Karmoth si è risvegliato.', pr: 'Le porte nere fanno uscire demoni finché non le chiudi.', chi: [['segugio', 4, 3], ['diavoletto', 3, 2], ['demone', 3, 1], ['cavmorte', 3, 1], ['oscuro', 2.4, 1], ['ombra', 2.4, 1], ['demoneferro', 1.6, 1]], capo: 'karmoth' },
  campo: { n: 'Sulla strada', l: 3, pi: 1, gen: 'campo', i: 'camping-tent', c: '#8a9a5a', t: 'Uno scontro lungo la via.', pr: 'Si può sempre andarsene dal bordo.', chi: [] },
  assedio: { n: 'Le mura di Roccaferma', l: 5, pi: 1, gen: 'mura', i: 'siege-ram', c: '#d8b070', t: 'Le schiere sono davanti alla porta.', pr: 'Tieni la porta insieme alle guardie: se passano, il borgo brucia.', chi: [] }
};
export const SIGILLI = Object.keys(LUOGHI).filter(k => LUOGHI[k].sig), SERVONO = 3;
// Ogni sigillo toglie a Karmoth un potere, nell'ordine in cui lo si possiede
export const KPOTERI = {
  bosco: { n: 'Le radici nere', d: 'ti blocca sul posto', ab: ['radici', { r: 7, cd: 8, n: 'Radici nere' }] },
  miniere: { n: 'La pelle di roccia', d: 'armatura +8', ca: 8 },
  palude: { n: 'La maledizione', d: 'ti rallenta', ab: ['malia', { ef: 'lento', r: 8, cd: 9, n: 'Maledizione della lentezza', po: 95 }] },
  cripte: { n: 'I caduti', d: 'chiama cavalieri della morte', ab: ['evoca', { k: 'cavmorte', q: 1, cd: 14, max: 2, n: 'Chiama un cavaliere della morte' }] },
  rocca: { n: 'La furia', d: 'sotto metà vita diventa più rapido', ab: ['infuria', { n: 'Sotto metà vita si infuria' }] },
  torre: { n: 'La folgore', d: 'saette da lontano', ab: ['dardo', { el: 'ombra', d: [15, 30], r: 9, cd: 3, n: 'Folgore nera' }] },
  cenere: { n: 'Il fuoco nero', d: 'fa piovere fuoco', ab: ['palla', { el: 'fuoco', d: [16, 32], r: 8, cd: 5, n: 'Fuoco nero' }] }
};
// ---------- parole che si possono toccare ----------
export const VOCI = {
  vita: ['Vita', 'A zero la partita finisce. Riposando torna tutta; in battaglia tornano solo pozioni e poteri.'],
  mana: ['Mana', 'Serve per gli incantesimi. Torna col tempo e col riposo.'],
  armatura: ['Armatura', 'Toglie a ogni colpo un numero a caso fra zero e il suo valore. Ottima contro tanti colpi piccoli, meno contro uno enorme.'],
  schivata: ['Schivata', 'Quanto spesso i colpi ti mancano. La corazza pesante, l’acqua e le ragnatele la abbassano.'],
  parata: ['Parata', 'Probabilità di fermare un colpo con lo scudo. Cala a ogni colpo dello stesso turno: contro molti nemici rende meno.'],
  impaccio: ['Impaccio', 'Peso di corazza e scudo. Rovina schivata, passo leggero e incantesimi. L’arte Corazze lo riduce.'],
  volonta: ['Volontà', 'Resiste a sonno, paura, lentezza e sguardi che paralizzano.'],
  rumore: ['Rumore', 'Ogni colpo, porta o magia si sente fino a una certa distanza. Chi dorme si sveglia, chi è di guardia viene a vedere. Le porte chiuse lo smorzano.'],
  sorpresa: ['Sorpresa', 'Chi dorme, è bloccato o non ti ha visto subisce un colpo sicuro e molto più forte. Con lame corte e Passo leggero cresce ancora.'],
  tempo: ['Tempo', 'Un passo normale vale 10. Un pugnale colpisce in 7, un’ascia bipenne in 17: mentre alzi un’arma lenta, gli altri si muovono.'],
  favore: ['Favore', 'Quanto è contento il tuo dio, da 0 a 100. Apre i poteri e li paga.'],
  marchio: ['Marchio', 'Quanto Karmoth è entrato in te, da 0 a 10. Ogni due punti compare un segno, che dà e toglie. A 10 non sei più tu.'],
  esperienza: ['Esperienza', 'Viene solo da nemici e imprese, e i nemici non ritornano: quella che c’è è tutta qui. Decidi quali arti la ricevono.'],
  sigilli: ['Sigilli', 'Sette pezzi del patto che chiudeva Karmoth sotto la montagna. Tre aprono la porta. Ognuno in più gli toglie un potere.'],
  veleno: ['Veleno', 'Toglie vita a ogni turno finché non finisce. Una pozione di cura lo ferma.'],
  lento: ['Lentezza', 'Ogni tua azione dura una volta e mezzo.'], rapido: ['Rapidità', 'Ogni azione dura metà.'],
  bloccato: ['Bloccato', 'Non puoi spostarti: prova a muoverti per liberarti. Puoi colpire, lanciare e bere.'],
  paura: ['Paura', 'Non puoi colpire corpo a corpo. Tiro, pozioni e magie sì.'],
  paralisi: ['Paralisi', 'Per uno o due turni non fai niente e ogni colpo arriva.'],
  confuso: ['Confusione', 'I passi vanno dove vogliono loro.'], velo: ['Velo', 'Nessuno ti vede finché non colpisci.'],
  sonno: ['Sonno', 'Dorme finché non sente rumore o prende un colpo.'], silenzio: ['Silenzio', 'Attorno a te nessuna magia e nessun allarme.'],
  forza: ['Furia', 'I tuoi colpi fanno metà danno in più.'], pietra: ['Pietra', 'Armatura +8, passo lento.'], corroso: ['Corrosione', 'Armatura ridotta per un po’.'],
  scudoluce: ['Scudo di luce', 'Subisci metà danno da non morti e demoni, un terzo in meno dagli altri.'], corteccia: ['Pelle di corteccia', 'Armatura +6 e vita che torna.'], ghiaccio: ['Corazza di ghiaccio', 'Armatura +5, gelo dimezzato.'],
  buio: ['Potere del Buio', 'Colpi raddoppiati. Il Marchio è cresciuto.'], eco: ['Eco', 'Il prossimo incantesimo parte due volte.'], fortuna: ['Colpo di fortuna', 'Il prossimo colpo mortale manca.'], lontano: ['Verso il lontano', 'Fra pochi turni sarai altrove nel piano.'],
  notte: ['Notte fonda', 'Tutti vedono a due passi, tranne te.'], stanco: ['Stanchezza', 'Dopo la furia ogni azione dura una volta e mezzo.'], pausa: ['Fiato corto', 'Il Balzo breve torna fra qualche turno.'], fiamme: ['Fiamme', 'Brucia a ogni turno.'], fermo: ['Nel ghiaccio', 'Non può fare niente finché non si scioglie.'],
  sfondare: ['Sfondare', 'Metà dell’armatura del nemico non conta.'], fendente: ['Colpo attorno', 'Colpisce il bersaglio e, con due terzi della forza, tutti quelli vicini a te.'], lungo: ['Colpo lungo', 'Arriva a due caselle, anche oltre un alleato.']
};
