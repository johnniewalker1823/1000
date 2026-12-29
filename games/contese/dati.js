// Terre contese: popoli, creature, eroi, abilità, incantesimi, oggetti ed edifici. Solo dati, nessun disegno.
// creatura: nome, plurale, popolo, grado, attacco, difesa, danno min, danno max, vita, passo, crescita a settimana, oro, qualità, colpi, cristalli
const c = (n, pl, f, g, a, d, d1, d2, v, p, cr, o, q = [], ti = 0, x = 0) => ({ n, pl, f, g, a, d, d1, d2, v, p, cr, o, q, ti, x });
export const CR = {
  lanciere: c('Lanciere', 'Lancieri', 'regno', 1, 5, 6, 1, 3, 10, 4, 14, 60, ['picca']),
  balestriere: c('Balestriere', 'Balestrieri', 'regno', 2, 6, 3, 2, 3, 9, 4, 9, 100, [], 12),
  grifone: c('Grifone', 'Grifoni', 'regno', 3, 9, 9, 3, 6, 25, 6, 7, 210, ['vola', 'pronto']),
  spadaccino: c('Spadaccino', 'Spadaccini', 'regno', 4, 11, 12, 6, 9, 32, 5, 4, 330),
  cavaliere: c('Cavaliere', 'Cavalieri', 'regno', 5, 15, 14, 15, 23, 86, 7, 2, 950, ['carica']),
  custode: c('Custode alato', 'Custodi alati', 'regno', 6, 20, 20, 45, 50, 180, 9, 1, 2800, ['vola'], 0, 1),
  nano: c('Nano', 'Nani', 'bosco', 1, 5, 6, 2, 3, 11, 3, 10, 85, ['duro']),
  elfo: c('Elfo arciere', 'Elfi arcieri', 'bosco', 2, 6, 4, 2, 3, 10, 5, 6, 175, ['doppiotiro'], 16),
  lupo: c('Lupo bianco', 'Lupi bianchi', 'bosco', 3, 8, 5, 2, 4, 17, 7, 6, 210, ['doppio']),
  albero: c('Albero vivente', 'Alberi viventi', 'bosco', 4, 9, 12, 8, 12, 47, 3, 4, 400, ['radici']),
  unicorno: c('Unicorno', 'Unicorni', 'bosco', 5, 15, 14, 16, 21, 77, 7, 2, 900, ['abbaglia', 'scudomagia']),
  dragoverde: c('Drago verde', 'Draghi verdi', 'bosco', 6, 18, 18, 40, 48, 159, 9, 1, 2600, ['vola', 'soffio', 'scudomagia'], 0, 1),
  scheletro: c('Scheletro', 'Scheletri', 'cripte', 1, 5, 4, 1, 3, 10, 4, 13, 60, ['morto']),
  zombi: c('Morto che cammina', 'Morti che camminano', 'cripte', 2, 5, 5, 2, 4, 23, 3, 9, 100, ['morto', 'contagio']),
  spettro: c('Spettro', 'Spettri', 'cripte', 3, 7, 7, 3, 5, 25, 6, 7, 215, ['morto', 'vola', 'rigenera']),
  vampiro: c('Vampiro', 'Vampiri', 'cripte', 4, 10, 10, 5, 8, 45, 6, 4, 430, ['morto', 'vola', 'silenzioso', 'sangue']),
  negromante: c('Negromante', 'Negromanti', 'cripte', 5, 14, 12, 17, 21, 87, 5, 2, 950, ['morto', 'nube'], 14),
  dragoossa: c('Drago d’ossa', 'Draghi d’ossa', 'cripte', 6, 18, 17, 34, 48, 215, 9, 1, 2500, ['morto', 'vola', 'paura'], 0, 1),
  goblin: c('Goblin', 'Goblin', 'orda', 1, 4, 3, 1, 3, 7, 5, 15, 50),
  cavalupi: c('Cavalca-lupi', 'Cavalca-lupi', 'orda', 2, 7, 5, 2, 4, 13, 7, 9, 110),
  orcobal: c('Orco balestriere', 'Orchi balestrieri', 'orda', 3, 8, 4, 2, 5, 17, 4, 7, 180, [], 10),
  ogre: c('Ogre', 'Ogre', 'orda', 4, 13, 7, 6, 12, 45, 4, 4, 340),
  troll: c('Troll', 'Troll', 'orda', 5, 14, 9, 14, 19, 88, 6, 2, 800, ['rigenera']),
  idra: c('Idra', 'Idre', 'orda', 6, 17, 15, 28, 44, 209, 6, 1, 2400, ['intorno', 'silenzioso'], 0, 1),
  ragno: c('Ragno gigante', 'Ragni giganti', '', 3, 7, 6, 3, 5, 20, 6, 6, 190, ['radici']),
  gargolla: c('Gargolla', 'Gargolle', '', 3, 7, 10, 3, 4, 20, 7, 6, 200, ['vola', 'cosa']),
  golem: c('Golem di ferro', 'Golem di ferro', '', 4, 10, 13, 6, 9, 48, 3, 4, 420, ['cosa', 'scudomagia']),
  gigafuoco: c('Gigante del fuoco', 'Giganti del fuoco', '', 5, 16, 12, 16, 24, 100, 5, 2, 950, ['ardore']),
};
export const QUAL = {
  vola: ['Vola', 'Passa sopra ostacoli, mura e altre squadre.', 'feathered-wing'],
  pronto: ['Sempre pronto', 'Risponde a ogni attacco, non solo al primo del giro.', 'sword-clash'],
  picca: ['Picca', 'Annulla la carica dei cavalieri.', 'spears'],
  carica: ['Carica', 'Ogni casella corsa prima del colpo aggiunge il 5 per cento di danno.', 'mounted-knight'],
  duro: ['Testa dura', 'Una magia nemica su tre non ha effetto.', 'barbute'],
  doppiotiro: ['Due frecce', 'Tira due volte.', 'bow-arrow'],
  doppio: ['Due morsi', 'Colpisce due volte.', 'claw-slashes'],
  radici: ['Trattiene', 'Chi viene colpito non può spostarsi al turno dopo.', 'tree-roots'],
  abbaglia: ['Abbaglia', 'Una volta su cinque chi è colpito salta il turno.', 'sunbeams'],
  scudomagia: ['Pelle magica', 'Le magie nemiche fanno metà danno e gli effetti durano un solo giro.', 'shield-reflect'],
  soffio: ['Soffio', 'Colpisce anche la squadra dietro al bersaglio.', 'dragon-head'],
  morto: ['Non morto', 'Non ha mai morale, né alto né basso. Benedizioni e maledizioni non lo toccano.', 'skull-crossed-bones'],
  contagio: ['Contagio', 'Chi viene colpito perde 3 di attacco per due giri.', 'poison-bottle'],
  rigenera: ['Si rimargina', 'A ogni turno chi è ferito torna sano.', 'healing'],
  silenzioso: ['Nessuna risposta', 'Chi viene attaccato non può rispondere.', 'cloak-dagger'],
  sangue: ['Beve sangue', 'Il danno fatto a creature vive lo cura e rimette in piedi i suoi caduti.', 'droplets'],
  nube: ['Nube di morte', 'Il colpo prende anche le squadre vive accanto al bersaglio, a metà danno.', 'skull-staff'],
  paura: ['Paura', 'Tutti i nemici hanno un punto di morale in meno.', 'horned-skull'],
  intorno: ['Morde intorno', 'Colpisce insieme tutti i nemici vicini.', 'hydra'],
  cosa: ['Senza vita', 'Non ha morale e non può essere avvelenato o bevuto.', 'stone-block'],
  ardore: ['Ardore', 'Chi lo colpisce da vicino si brucia.', 'flame'],
};
export const PO = {
  regno: { n: 'Il Regno', c: '#3f79c9', t: 'Solido e ordinato. Buona fanteria, grifoni che rispondono a tutti, cavalieri da lanciare di corsa.' },
  bosco: { n: 'Il Bosco', c: '#3f9a54', t: 'Pochi ma preziosi. I migliori arcieri, alberi che tengono fermo chi si avvicina, unicorni difficili da stregare.' },
  cripte: { n: 'Le Cripte', c: '#8a58b8', t: 'Lenti e numerosi. Una parte dei nemici caduti si rialza al tuo fianco, i vampiri non si consumano.' },
  orda: { n: 'L’Orda', c: '#cf5a35', t: 'Costa poco e colpisce forte. Veloce all’inizio, fragile se la partita si allunga.' },
};
export const FILA = k => Object.keys(CR).filter(x => CR[x].f === k);
// eroi: nome, popolo, tipo (g guerra, m magia), abilità di partenza, specialità, aspetto
const e = (n, f, t, ab, sp, fig) => ({ n, f, t, ab, sp, fig });
export const ER = {
  alda: e('Alda di Montescuro', 'regno', 'g', ['offesa', 'comando'], ['cavaliere', 'I suoi cavalieri hanno +3 attacco e un passo in più.'], { testa: 'umano', p: '#e8bd9a', h: '#7a3a20', t: 'coda', tu: '#8a97a4', maglia: 1, spall: '#aab4c0', arma: 'spada', scudo: 'scudo', sc: '#2f5a9a', sc2: '#f0c850', mant: '#2f5a9a', gonna: '#2f5a9a' }),
  berto: e('Berto Valchiusa', 'regno', 'g', ['tiro', 'finanza'], ['balestriere', 'I suoi balestrieri hanno +2 attacco e +2 difesa.'], { testa: 'elmo', p: '#d9a37f', ce: '#aab4c0', pen: '#c03a3a', tu: '#6a4a3a', barba: 1, piastre: '#8f9aa6', arma: 'balestra', mant: '#6a2a2a' }),
  orsina: e('Orsina del Faro', 'regno', 'm', ['saggezza', 'fortuna'], ['cura', 'La sua Cura vale il doppio.'], { testa: 'umano', p: '#f0c8a6', h: '#d8c8a0', t: 'raccolti', veste: 1, tu: '#e4d8bc', c2: '#b8862a', stola: 1, arma: 'bastone', ca: '#ffe08a' }),
  silvano: e('Silvano Fronda', 'bosco', 'g', ['tiro', 'logistica'], ['elfo', 'I suoi elfi hanno +2 attacco e tirano senza perdere forza da lontano.'], { testa: 'umano', or: 1, p: '#f0dcc6', h: '#d8b060', t: 'lunghi', tu: '#4a8a4a', mant: '#2f5a34', arma: 'arco', alt: 1.05, lar: .94 }),
  brunna: e('Brunna Pietraviva', 'bosco', 'g', ['corazza', 'comando'], ['nano', 'I suoi nani hanno +3 difesa e un passo in più.'], { testa: 'umano', p: '#e0a780', h: '#c05a24', t: 'raccolti', tu: '#7a5a44', piastre: '#a88a5a', spall: '#a88a5a', arma: 'bipenne', alt: .84, lar: 1.12, gonna: '#3a5a34', br: '#e0a780' }),
  elinor: e('Elinor delle Querce', 'bosco', 'm', ['saggezza', 'stregoneria'], ['fulmine', 'I suoi fulmini fanno un quarto di danno in più.'], { testa: 'driade', p: '#e8d0b0', h: '#7a9a4a', tu: '#3f7a4a', veste: 1, c2: '#d8c070', arma: 'bastone', ca: '#ffe88a' }),
  malvar: e('Malvar il Pallido', 'cripte', 'm', ['necromanzia', 'saggezza'], ['scheletro', 'Si rialza al suo fianco la metà in più di caduti.'], { testa: 'umano', p: '#d8d4cc', h: '#1c1822', t: 'lunghi', tu: '#2a1838', veste: 1, c2: '#a04ad0', stola: 1, arma: 'falce', mant: '#1a1024' }),
  ketra: e('Ketra dell’Ossario', 'cripte', 'g', ['necromanzia', 'offesa'], ['vampiro', 'I suoi vampiri hanno +2 attacco e +2 difesa.'], { testa: 'chiuso', ce: '#4a5058', oc: '#c88aff', tu: '#2a3034', piastre: '#4a545c', spall: '#5a646c', arma: 'spada', scudo: 'scudo', sc: '#2a1838', sc2: '#a04ad0', mant: '#3a1a4a', p: '#2a3034' }),
  ossian: e('Ossian Tredita', 'cripte', 'm', ['necromanzia', 'stregoneria'], ['gelo', 'Il suo Gelo fa un quarto di danno in più.'], { testa: 'cappuccio', buio: 1, oc: '#8ac8ff', cap: '#23303a', tu: '#23303a', p: '#8a9aa0', veste: 1, c2: '#7ab8e0', arma: 'bastone', ca: '#9ad8ff' }),
  grosk: e('Grosk Spaccaporte', 'orda', 'g', ['offesa', 'assedio'], ['ogre', 'I suoi ogre hanno +2 attacco e un passo in più.'], { testa: 'orco', p: '#6f8f4c', tu: '#4a3a34', piastre: '#54545c', spall: '#54545c', punte: 1, arma: 'bipenne', elmo: 1, alt: 1.08, lar: 1.18, gonna: '#5a1c18', mant: '#7a2a18' }),
  irka: e('Irka Zannalunga', 'orda', 'g', ['logistica', 'tiro'], ['cavalupi', 'I suoi cavalca-lupi hanno +2 attacco e +2 difesa.'], { testa: 'orco', p: '#8aa05a', t: 1, h: '#a03018', tu: '#6a4a34', pelo: '#a88a5a', arma: 'lancia', alt: 1.04, lar: 1.02, br: '#8aa05a', pit: '#e8e0c0' }),
  zuma: e('Zuma Voce di Tuono', 'orda', 'm', ['saggezza', 'offesa'], ['fretta', 'La sua Fretta vale per tutto l’esercito.'], { testa: 'orco', p: '#688a58', tu: '#6a2a34', veste: 1, c2: '#d8c8a0', arma: 'bastone', ca: '#ff6a4a', piume: 1 }),
};
export const ERDI = f => Object.keys(ER).filter(k => ER[k].f === f);
export const GRADO = ['', 'I', 'II', 'III'];
export const AB = {
  offesa: ['Assalto', 'Danno da vicino', [10, 20, 30], '%', 'sword-clash'],
  tiro: ['Tiro', 'Danno da lontano', [10, 25, 40], '%', 'bow-arrow'],
  corazza: ['Corazza', 'Danno subito', [6, 12, 18], '% in meno', 'templar-shield'],
  logistica: ['Marcia', 'Strada al giorno', [12, 24, 36], '%', 'walking-boot'],
  vista: ['Esplorazione', 'Caselle viste in più', [1, 2, 4], '', 'spyglass'],
  saggezza: ['Saggezza', 'Magie di livello 2 e poi 3, mana', [20, 40, 60], '%', 'bookshelf'],
  stregoneria: ['Stregoneria', 'Danno delle magie', [15, 30, 50], '%', 'wizard-staff'],
  comando: ['Comando', 'Morale dell’esercito', [1, 2, 3], '', 'rally-the-troops'],
  fortuna: ['Fortuna', 'Colpi fortunati', [1, 2, 3], '', 'sparkles'],
  finanza: ['Tesoreria', 'Oro al giorno', [150, 300, 500], '', 'two-coins'],
  assedio: ['Assedio', 'Forza della catapulta', [1, 2, 3], '', 'stone-tower'],
  necromanzia: ['Risveglio dei morti', 'Nemici caduti che si rialzano scheletri', [12, 18, 25], '%', 'raise-skeleton'],
};
// magie: nome, livello, mana, bersaglio (n nemico, a amico, z zona, m mappa), spiegazione
export const MA = {
  dardo: ['Dardo', 1, 5, 'n', 'Danno: 12 più 11 per ogni punto di potere.', 'sparkles', '#c88aff'],
  fretta: ['Fretta', 1, 6, 'a', 'Tre passi in più.', 'wingfoot', '#ffe08a'],
  lentezza: ['Lentezza', 1, 6, 'n', 'Dimezza i passi.', 'hourglass', '#b89468'],
  benedizione: ['Benedizione', 1, 5, 'a', 'Fa sempre il danno più alto.', 'prayer', '#fff0c0'],
  maledizione: ['Maledizione', 1, 6, 'n', 'Fa sempre il danno più basso.', 'burning-eye', '#b05ad0'],
  scudo: ['Scudo', 1, 5, 'a', 'Subisce un quarto di danno in meno.', 'bordered-shield', '#8ac8ff'],
  cura: ['Cura', 1, 6, 'a', 'Rimette in salute: 20 più 10 per potere. Toglie i malanni.', 'healing', '#8affa0'],
  fulmine: ['Fulmine', 2, 10, 'n', 'Danno: 15 più 22 per ogni punto di potere.', 'lightning-storm', '#ffe88a'],
  gelo: ['Gelo', 2, 9, 'n', 'Danno: 12 più 14 per potere, e dimezza i passi per un giro.', 'snowflake-1', '#a8e0ff'],
  pietra: ['Pelle di pietra', 2, 8, 'a', 'Sei punti di difesa.', 'stone-block', '#c8c0b0'],
  cecita: ['Cecità', 2, 12, 'n', 'Salta i turni finché dura o finché non viene colpito.', 'third-eye', '#d8d0ff'],
  furia: ['Furia', 2, 9, 'a', 'Sei punti di attacco.', 'enrage', '#ff8a5a'],
  fuoco: ['Palla di fuoco', 3, 15, 'z', 'Danno in una casella e in quelle attorno: 15 più 14 per potere.', 'fireball', '#ff9a4a'],
  rialza: ['Rialza', 3, 16, 'a', 'Cura e rimette in piedi i caduti: 40 più 28 per potere.', 'angel-wings', '#fff4c0'],
  catena: ['Catena di fulmini', 3, 18, 'n', 'Danno: 20 più 26 per potere, poi la metà a chi è vicino, tre volte.', 'chain-lightning', '#ffe88a'],
  portale: ['Portale', 2, 12, 'm', 'Porta chi guida nella sua città più vicina.', 'star-altar', '#8ad8ff'],
};
export const SLOT = { arma: 'Arma', scudo: 'Scudo', elmo: 'Elmo', corpo: 'Corazza', piedi: 'Stivali', dito: 'Anello' };
// oggetti: nome, dove, valore 1-3, effetti, figura, colore
export const AR = {
  lamaverde: ['Lama del guado', 'arma', 1, { a: 2 }, 'broadsword', '#b8d0c0'], ascianera: ['Ascia nera', 'arma', 2, { a: 4 }, 'battle-axe', '#8a90a0'], spadasole: ['Spada del mezzogiorno', 'arma', 3, { a: 6, mor: 1 }, 'winged-sword', '#ffd860'],
  bastonequercia: ['Bastone di quercia', 'arma', 1, { p: 1, s: 1 }, 'wizard-staff', '#b08a5a'], scettro: ['Scettro delle maree', 'arma', 3, { p: 3, s: 2 }, 'trident', '#7ac8e0'],
  tondo: ['Scudo di frassino', 'scudo', 1, { d: 2 }, 'round-shield', '#b08a5a'], scudoleone: ['Scudo del leone', 'scudo', 2, { d: 4 }, 'templar-shield', '#d8a040'], specchio: ['Scudo di specchio', 'scudo', 3, { d: 5, p: 2 }, 'shield-reflect', '#c8e0f0'],
  elmoferro: ['Elmo di ferro', 'elmo', 1, { d: 1, a: 1 }, 'visored-helm', '#a8b0b8'], diadema: ['Diadema d’ambra', 'elmo', 2, { p: 2, s: 2 }, 'queen-crown', '#ffb84a'], coronare: ['Corona dei re antichi', 'elmo', 3, { a: 2, d: 2, p: 2, s: 2 }, 'crown', '#ffd860'],
  cotta: ['Cotta di maglia', 'corpo', 1, { d: 2 }, 'breastplate', '#a8b0b8'], scaglie: ['Corazza di scaglie', 'corpo', 3, { a: 3, d: 5 }, 'spiked-armor', '#c85a4a'], manto: ['Manto stellato', 'corpo', 2, { s: 4 }, 'vampire-cape', '#6a7ae0'],
  stivali: ['Stivali da strada', 'piedi', 1, { mov: 2 }, 'boots', '#a87a4a'], stivaliali: ['Stivali del corriere', 'piedi', 2, { mov: 4 }, 'wingfoot', '#e0d8a0'],
  anellovelo: ['Anello del corridore', 'dito', 2, { pas: 1 }, 'ring', '#8ad8ff'], quadrifoglio: ['Quadrifoglio d’argento', 'dito', 1, { fo: 1 }, 'shamrock', '#8ad080'], stendardo: ['Insegna di bronzo', 'dito', 1, { mor: 1 }, 'knight-banner', '#d8a060'], borsa: ['Borsa senza fondo', 'dito', 2, { oro: 400 }, 'swap-bag', '#d8b050'], cannocchiale: ['Cannocchiale', 'dito', 1, { vis: 2 }, 'spyglass', '#c8a060'],
};
export const NEFF = { a: 'attacco', d: 'difesa', p: 'potere', s: 'sapere', mov: 'strada al giorno', pas: 'passo in battaglia', mor: 'morale', fo: 'fortuna', oro: 'oro al giorno', vis: 'caselle viste' };
export const RIS = { o: ['Oro', 'two-coins', '#ffc84a'], l: ['Legno', 'wood-pile', '#b98a52'], p: ['Pietra', 'stone-pile', '#b4b8bc'], c: ['Cristallo', 'crystal-shine', '#8fd8ff'] };
// edifici: nome, costo, serve, che cosa fa
export const ED = {
  casa1: ['', { o: 300 }, []], casa2: ['', { o: 700, l: 4 }, ['casa1']], casa3: ['', { o: 1000, p: 4 }, ['casa1']], casa4: ['', { o: 1500, l: 5, p: 5 }, ['casa3']], casa5: ['', { o: 2500, l: 6, p: 6, c: 2 }, ['casa4']], casa6: ['', { o: 4500, l: 8, p: 8, c: 6 }, ['casa5', 'mura']],
  piazza1: ['Municipio', { o: 0 }, [], '500 monete al giorno', 'house'], piazza2: ['Consiglio', { o: 2000 }, ['taverna'], '1.000 monete al giorno', 'bank'], piazza3: ['Tesoro', { o: 4000, l: 4, p: 4 }, ['piazza2', 'mercato'], '1.800 monete al giorno', 'gold-stack'],
  taverna: ['Taverna', { o: 400, l: 3 }, [], 'Si ingaggiano altri eroi', 'beer-stein'], mercato: ['Mercato', { o: 500, l: 4 }, ['taverna'], 'Si scambiano le risorse', 'shop'],
  mura: ['Mura', { o: 1500, p: 8 }, [], 'Chi assedia deve sfondarle. Due torri tirano sul nemico', 'guarded-tower'], magi1: ['Torre dei maghi', { o: 1200, l: 4, p: 3 }, [], 'Tre magie di livello 1', 'evil-tower'], magi2: ['Torre alta', { o: 1200, l: 4, p: 4, c: 3 }, ['magi1'], 'Tre magie di livello 2', 'white-tower'], magi3: ['Osservatorio', { o: 1500, l: 5, p: 5, c: 5 }, ['magi2'], 'Due magie di livello 3', 'star-altar'],
  granaio: ['Granaio', { o: 2000, l: 5, p: 3 }, ['casa2', 'casa3'], 'Un quarto di creature in più ogni settimana', 'barn'],
};
export const NOMICASE = { regno: ['Caserma', 'Poligono', 'Torre dei grifoni', 'Sala d’armi', 'Scuderia', 'Santuario'], bosco: ['Casa dei nani', 'Radura degli arcieri', 'Tana bianca', 'Bosco antico', 'Fonte lucente', 'Rupe verde'], cripte: ['Campo d’ossa', 'Fossa', 'Mausoleo', 'Palazzo rosso', 'Cerchio nero', 'Volta dei draghi'], orda: ['Accampamento', 'Recinto dei lupi', 'Torre storta', 'Capanne degli ogre', 'Ponte dei troll', 'Pantano dell’idra'] };
export const CITTA = { regno: ['Montescuro', 'Castelvento', 'Rocca Alta', 'Pontebianco', 'San Leardo'], bosco: ['Fogliafitta', 'Radice', 'Selvachiara', 'Trefonti', 'Ombralta'], cripte: ['Lunaspenta', 'Cenere', 'Tristavalle', 'Pietranera', 'Finisterra'], orda: ['Zannadura', 'Grotta Rossa', 'Fangoalto', 'Spaccasasso', 'Tamburo'] };
export const nomeEd = (f, k) => k.startsWith('casa') ? NOMICASE[f][k[4] - 1] : ED[k][0];
export const quanti = n => n < 5 ? 'pochi' : n < 10 ? 'alcuni' : n < 20 ? 'un gruppo' : n < 50 ? 'molti' : n < 100 ? 'un’orda' : 'una folla';
