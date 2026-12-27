// Nomi, verbi sui tasti, appunti del quaderno. Tutto ciò che si legge e non è una battuta.
export const LUOGHI = { studio: 'Lo studio al museo', sala: 'La sala grande', deposito: 'Il deposito', ristorante: 'La carrozza ristorante', bagagliaio: 'Il bagagliaio', tetto: 'Il tetto del treno', bazar: 'Il bazar di Ashkera', bottega: 'La bottega di Samir', cortile: 'Il cortile dell’acqua', albergo: 'L’albergo Miramonte', porta: 'La porta della città', osservatorio: 'Il vecchio osservatorio', condotta: 'La galleria dell’acqua', cisterna: 'La cisterna grande', carovana: 'Il campo della carovana', oasi: 'L’oasi di Bir Tamsal', battello: 'Il battello sul Luma', aerodromo: 'Il campo d’aviazione', gola: 'La gola', relitto: 'L’aereo fra gli alberi', villaggio: 'Il villaggio dei Lumari', guado: 'Il guado', campo: 'Il campo di Rusk', soglia: 'La soglia del tempio', atrio: 'L’atrio', vasi: 'La sala dei vasi', stelle: 'La sala delle stelle', cuore: 'Il cuore del tempio', terrazza: 'La terrazza sul lago' };
export const PERSONE = { milo: 'Ettore Landi', amina: 'Amina Rezk', rusk: 'Maximilian Rusk', dorn: 'Hedda Dorn', mott: 'Il professor Mott', pock: 'Pock', lund: 'Lund', valeri: 'La direttrice Valeri', anselmo: 'Anselmo', brandt: 'Il capotreno Brandt', jonas: 'Jonas', oberlin: 'La signora Oberlin', nadir: 'Nadir', samir: 'Samir', zohra: 'Zohra', faruk: 'Faruk', strand: 'Il colonnello Strand', idris: 'Idris', bashir: 'Bashir', tamar: 'Tamar', berenice: 'La capitana Berenice', zeno: 'Zeno Kall', tala: 'Tala', kiro: 'Kiro', imbo: 'Imbo', nuri: 'Nuri' };
export const COLORI = { milo: '#ffe0a8', amina: '#7fe0d0', rusk: '#f0a090', dorn: '#b8c8e8', mott: '#d8c890', pock: '#f0b070', lund: '#b8d0b0', valeri: '#d8b0e0', anselmo: '#c8c0a8', brandt: '#90b8f0', jonas: '#f0e0c0', oberlin: '#a8e098', nadir: '#a0d870', samir: '#f0b858', zohra: '#80c8f0', faruk: '#f0a8c0', strand: '#c0c8a0', idris: '#b0b0f8', bashir: '#d8a880', tamar: '#ff9f78', berenice: '#78d0f0', zeno: '#ffd060', tala: '#a8f0c0', kiro: '#90e8a0', imbo: '#e8c090', nuri: '#ffb8d0' };
export const OGGETTI = {
  chiave: 'Chiave dell’automa', panino: 'Panino alla frittata', gesso: 'Copia di gesso', gancio: 'Asta con il gancio', velina: 'Carta velina', carboncino: 'Rametto carbonizzato', calco: 'Calco della tavoletta', copiativa: 'Carta copiativa', modulo: 'Modulo di missione', mandato: 'Mandato in tre copie',
  etichetta: 'Etichetta «Animali vivi»', mazzo: 'Mazzo di carte', olio: 'Olio da lampada', spranga: 'Spranga',
  inventario: 'Inventario di Samir', coppa: 'Coppa forata', assorbente: 'Carta assorbente', telegramma: 'Telegramma copiato', copia: 'Airone di Samir', copiona: 'Airone appesantito', piombi: 'Piombi di Amina',
  asta: 'Asta di bronzo', raschietto: 'Raschietto da zoccoli', magnete: 'Magnete del motore', corda: 'Corda del ponte', uncino: 'Uncino di ferro', rampino: 'Rampino',
  resina: 'Resina di pino', leva: 'Leva di Imbo', piastra: 'Piastra dell’onda',
};
// cosa: [nome, tipo, verbo della mano]
export const COSE = {
  studio: { tavolo: ['Tavolo da disegno', 'mobile', 'Fruga'], stufa: ['Stufa', 'metallo', 'Fruga'], macchina: ['Macchina da scrivere', 'macchina', 'Apri'], carta: ['Carta del Tamsal', 'carta'], scaffale: ['Quaderni di scavo', 'carta'], finestra: ['Finestra', 'fragile', 'Apri'] },
  sala: { automa: ['Automa musicante', 'macchina', 'Carica'], bilancia: ['Bilancia antica', 'metallo', 'Pesa'], vetrina: ['Vetrina del Luma', 'fragile'], lucernario: ['Lucernario', 'fragile', 'Raggiungi'], colosso: ['Testa di colosso', 'pietra'], libro: ['Libro dei visitatori', 'carta', 'Firma'] },
  deposito: { cassa: ['Cassa di Rusk', 'legno', 'Apri'], piroga: ['Piroga appesa', 'legno', 'Tira'], fune: ['Fune della piroga', 'stoffa', 'Tira'], scaffali: ['Copie di gesso', 'fragile', 'Prendi'], cartelli: ['Cartelli scartati', 'carta', 'Fruga'], finestrella: ['Finestrella', 'fragile'] },
  ristorante: { tavola: ['Tavolo di Rusk', 'mobile'], finestrino: ['Finestrino', 'fragile'], bancone: ['Bancone', 'mobile'], orario: ['Avvisi del treno', 'carta'], lampade: ['Lampade d’ottone', 'metallo'], tendina: ['Tendina', 'stoffa', 'Scosta'] },
  bagagliaio: { cassa: ['Cassa di Rusk', 'legno', 'Apri'], gabbia: ['Gabbia vuota', 'metallo', 'Fruga'], regole: ['Regolamento dei bagagli', 'carta'], freno: ['Volano del freno', 'metallo', 'Gira'], attrezzi: ['Attrezzi al muro', 'metallo', 'Prendi'], lanterna: ['Lanterna', 'metallo', 'Svita'], bauli: ['Bauli', 'legno', 'Fruga'] },
  tetto: { lucernario: ['Lucernario del bagagliaio', 'fragile', 'Raggiungi'], fumo: ['Fumo della locomotiva', 'cielo'], ponte: ['Viadotto', 'pietra'], camino: ['Camino della cucina', 'metallo'], luna: ['Luna', 'cielo'] },
  bazar: { spezie: ['Banco delle spezie', 'cibo', 'Annusa'], tappeti: ['Tappeti', 'stoffa'], canale: ['Canale asciutto', 'terra', 'Scendi'], manifesto: ['Manifesto di Rusk', 'carta'], fontana: ['Fontana', 'acqua', 'Bevi'], lampade: ['Lampade di vetro', 'fragile'] },
  bottega: { coppa: ['Coppa bucata', 'metallo', 'Prendi'], registro: ['Registro di Samir', 'carta', 'Sfoglia'], incudine: ['Incudine', 'metallo'], vassoi: ['Vassoi di rame', 'metallo'], aironi: ['Lampade a forma di airone', 'metallo'], fornace: ['Fornace', 'metallo'] },
  cortile: { vasca: ['Vasca dei turni', 'acqua', 'Tocca'], giara: ['Giara dei sassolini', 'fragile', 'Conta'], pietra: ['Pietra dei turni', 'pietra'], canaletti: ['Canaletti', 'acqua'], melograno: ['Melograno', 'verde'], stendardo: ['Stendardo del Consiglio', 'stoffa'] },
  albergo: { scrivania: ['Scrivania dei clienti', 'mobile', 'Fruga'], specchio: ['Specchio', 'fragile'], palma: ['Palma in vaso', 'verde'], quadro: ['Quadro della diga', 'carta'], chiavi: ['Chiavi delle camere', 'metallo'], ventilatore: ['Ventilatore', 'macchina'] },
  osservatorio: { muro: ['Muro dei tre fori', 'pietra', 'Prova'], asta: ['Asta di bronzo', 'metallo', 'Prendi'], lastre: ['Lastre del pavimento', 'pietra', 'Solleva'], campi: ['Campi sotto le mura', 'verde'], capra: ['Capra', 'bestia', 'Accarezza'], cannocchiale: ['Cannocchiale di Idris', 'metallo', 'Guarda dentro'] },
  condotta: { bivio: ['Bivio', 'pietra', 'Avanti'], parete: ['Colpi di piccone', 'pietra'], affresco: ['Affresco', 'sacro'], pozzo: ['Pozzo di luce', 'cielo'], cesta: ['Cesta di terra', 'stoffa', 'Fruga'], rivolo: ['Rivolo', 'acqua', 'Bevi'] },
  cisterna: { barca: ['Barca in secca', 'legno', 'Spingi'], paratoie: ['Tre paratoie', 'macchina', 'Manovra'], segno: ['Segno sul muro', 'pietra'], colonne: ['Colonne', 'pietra'], cancello: ['Cancello del canale', 'metallo', 'Apri'], eco: ['Buio in fondo', 'cielo', 'Chiama'] },
  carovana: { cammello: ['Cammello', 'bestia', 'Accarezza'], carichi: ['Quattro carichi', 'stoffa', 'Carica'], tenda: ['Tenda', 'stoffa'], dune: ['Dune', 'terra'], fuoco: ['Fuoco', 'fuoco'], otri: ['Otri', 'acqua', 'Bevi'] },
  oasi: { pietra: ['Pietra coperta di muschio', 'pietra', 'Pulisci'], pozza: ['Pozza', 'acqua', 'Bevi'], camion: ['Camion di Rusk', 'macchina', 'Fruga'], palme: ['Palme', 'verde', 'Scuoti'], cammelli: ['Cammelli', 'bestia', 'Accarezza'], muretto: ['Muretto', 'pietra'] },
  battello: { timone: ['Timone', 'legno', 'Prendi'], caldaia: ['Caldaia', 'metallo'], aironi: ['Aironi sulla riva', 'bestia', 'Saluta'], ruota: ['Ruota a pale', 'macchina'], casse: ['Casse di arance', 'cibo', 'Prendi'], acqua: ['Fiume Luma', 'acqua', 'Tocca'] },
  aerodromo: { aereo: ['Aereo di Zeno', 'macchina', 'Avvia'], cuneo: ['Cuneo sotto la ruota', 'legno', 'Togli'], cassetta: ['Cassetta di ferro', 'metallo', 'Apri'], manica: ['Manica a vento', 'stoffa'], hangar: ['Capannone', 'porta', 'Apri'], fusti: ['Fusti vuoti', 'metallo', 'Batti'] },
  gola: { fusto: ['Fusto di benzina', 'metallo', 'Raggiungi'], argano: ['Argano della teleferica', 'macchina', 'Sblocca'], ponte: ['Ponte di corda rotto', 'stoffa', 'Prendi'], rottami: ['Rottami', 'metallo', 'Fruga'], disegno: ['Disegno nel deserto', 'terra'], aereo: ['Aereo di Zeno', 'macchina'] },
  relitto: { muso: ['Muso dell’aereo', 'macchina', 'Avanza'], coda: ['Coda', 'macchina'], tanica: ['Tanica', 'metallo'], attrezzi: ['Cassa degli attrezzi', 'legno'], liane: ['Liane', 'verde', 'Tira'], fiume: ['Fiume là sotto', 'acqua'] },
  villaggio: { pietra: ['Pietra dell’airone', 'pietra', 'Leggi'], salti: ['Gioco dei salti', 'terra', 'Salta'], pini: ['Pini', 'verde', 'Tocca'], canali: ['Canali e chiuse', 'acqua', 'Tocca'], officina: ['Officina di Imbo', 'legno'], barche: ['Barche', 'legno'], segno: ['Tacca della piena', 'legno'] },
  guado: { pietre: ['Pietre del guado', 'pietra', 'Attraversa'], aironi: ['Aironi', 'bestia', 'Saluta'], corrente: ['Corrente', 'acqua', 'Tocca'], cartello: ['Cartello di Rusk', 'legno', 'Tira'], alberi: ['Alberi della riva', 'verde'] },
  campo: { radio: ['Radio', 'macchina', 'Accendi'], pianta: ['Pianta della diga', 'carta'], casse: ['Casse', 'legno', 'Apri'], bilancia: ['Bilancia di Rusk', 'metallo', 'Pesa'], marmitta: ['Marmitta', 'cibo', 'Assaggia'], tenda: ['Tenda grande', 'stoffa', 'Scosta'] },
  soglia: { porta: ['Porta di pietra', 'pietra', 'Spingi'], vasca: ['Vasca davanti alla porta', 'acqua', 'Riempi'], canaletta: ['Canaletta interrata', 'terra', 'Scava'], scritta: ['Fregio della porta', 'sacro'], secchi: ['Secchi di Mott', 'metallo', 'Prendi'], torrente: ['Torrente', 'acqua', 'Tocca'] },
  atrio: { pavimento: ['Pavimento a riquadri', 'pietra', 'Attraversa'], pilastri: ['Pilastri', 'pietra'], scivolo: ['Canale laterale', 'acqua'], rilievo: ['Rilievo dei portatori', 'sacro'], luce: ['Fessura nel soffitto', 'cielo'] },
  vasi: { sole: ['Vaso del sole', 'pietra', 'Regola'], foglia: ['Vaso della foglia', 'pietra', 'Regola'], onda: ['Vaso dell’onda', 'pietra', 'Regola'], piastra: ['Piastra nella vasca', 'metallo', 'Prendi'], tubi: ['Condotti di terracotta', 'fragile'], grata: ['Porta a grata', 'metallo', 'Apri'] },
  stelle: { anello: ['Anello dell’anno', 'metallo', 'Tocca'], sede: ['Sede vuota', 'metallo', 'Tocca'], soffitto: ['Soffitto di stelle', 'sacro'], airone: ['Airone di pietra', 'sacro'], nicchie: ['Nicchie dei custodi', 'sacro'], portale: ['Portale di bronzo', 'metallo', 'Spingi'] },
  cuore: { airone: ['Airone d’oro', 'sacro', 'Tocca'], pozzo: ['Pozzo', 'acqua', 'Tocca'], ingranaggio: ['Grande ingranaggio', 'macchina', 'Gira'], masso: ['Masso nell’ingranaggio', 'pietra', 'Sposta'], clausola: ['Parete scritta', 'sacro'], canale: ['Canale verso il deserto', 'terra'] },
  terrazza: { lago: ['Lago', 'acqua'], canale: ['Canale di Ashkera', 'acqua'], barca: ['Barca', 'legno'], parapetto: ['Parapetto', 'pietra', 'Siedi'], stormo: ['Aironi in volo', 'bestia', 'Saluta'] },
};
export const MANI = { amina: 'Chiedi' };
export const ATTI = { 1: 'Mercoledì notte · Il museo', 2: 'Giovedì notte · Il treno del deserto', 3: 'Venerdì mattina · Ashkera', 4: 'Verso la valle', 5: 'La valle del Luma', 6: 'Il tempio', 7: 'La terrazza sul lago' };
// nel quaderno ogni appunto ha il suo disegno (quaderno.js)
export const APPUNTI = {
  usanza: 'Usanza di Ashkera: chi tiene in mano l’airone d’oro è il padrone dell’acqua. Rusk vuole firmare fra nove giorni.',
  barra: 'Una barra pesa come tre gocce. Goccia: uno. Barra: tre.',
  riga: 'Prima riga della tavoletta: una barra e due gocce. Cinque giorni dalle mura alla valle.',
  bordo: 'Le righe del calco non finiscono: girano sul taglio della tavoletta. Va letto anche quello.',
  fischi: 'Fischi del treno. Uno lungo: galleria. Due brevi: curva. Tre brevi: via libera.',
  taglio: 'Sul taglio. Sole, la magra: tre. Foglia, la semina: quattro. Onda, la piena: sei. «Alla semina si vede la strada.»',
  turno: 'Turno di Nadir sulla pietra: due barre e una goccia.',
  strada_: 'La mappa sta nella coppa: con l’acqua fino alla foglia restano fuori il fiume, il lago e un’isola con l’airone.',
  contratto: 'Rusk ha già incassato il cotone di Strand, sa di non poterlo consegnare, e non pagherà Hedda Dorn.',
  pesa: 'Rusk pesa tutto quello che compra. Un airone d’oro, anche cavo, pesa più del doppio di uno d’ottone.',
  stagione: 'Nei campi si semina. Siamo nella stagione della foglia.',
  picconi: 'Chi scavava partiva dallo sbocco e andava incontro all’acqua. I colpi di piccone puntano verso l’acqua.',
  giro: 'Il giro dell’anno: foglia, poi onda, poi sole. Semina, piena, magra.',
  aironi: 'Dove un airone sta in piedi, l’acqua è bassa.',
  pietra_oasi: 'Pietra dell’oasi. Prima le bestie: due barre. Poi le persone: una barra. Per ultimo chi ha fretta.',
  china: 'Nella lingua dell’acqua l’airone a testa alta comanda. L’airone a testa china serve.',
  permesso: 'La pietra del villaggio: «L’airone serve. Alla piena, sei.» Tala ci lascia andare al tempio.',
  salti: 'Il gioco di Nuri: foglia, foglia, onda, sole. Chi sbaglia si bagna.',
  porta: 'La porta del tempio beve: quando la vasca è piena, il peso dell’acqua la apre. Ma la vasca perde, e la canaletta è interrata.',
  galleggia: 'L’airone è cavo. Galleggia nel pozzo, sale e scende, e così apre e chiude le paratoie del lago. Senza di lui la valle si allaga.',
  clausola: 'Sulla parete: «Chi tiene l’airone serve l’acqua per un giro dell’anno. Poi se ne va a mani vuote.»',
};
export const UI = { taccuino: 'Quaderno', mappa: 'Carta', guarda: 'Guarda', parla: 'Parla', usa: 'Usa', chiudi: 'Chiudi', dare: 'Tocca una persona o una cosa per provarci. Tocca un altro oggetto per unirli.', aiuto: 'Tocca una cosa o una persona. Tieni premuto sulla scena per vedere tutto.', dove: 'Dove andiamo?', aperto: 'Da risolvere', capito: 'Appunti e disegni', niente: 'Ancora niente.', altro: 'Ancora un consiglio', chiedi: 'Chiedi un consiglio', musica: 'Musica', si: 'Sì', no: 'No' };
