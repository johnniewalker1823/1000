// Nomi, verbi sui tasti, appunti dell'agenda. Tutto ciò che si legge e non è una battuta.
export const LUOGHI = { studio: 'Lo studio', sala: 'Il salone', cucina: 'La cucina', cripta: 'La cripta', bosco: 'Il bosco', ponte: 'Il ponte', mulino: 'Il mulino', mulino_dentro: 'Casa Orn', piazza: 'La piazza', farmacia: 'La farmacia', ambulatorio: 'L’ambulatorio', giornale: 'Il giornale', locanda: 'Al cervo stanco', chiesa: 'La soglia della chiesa', cantiere: 'Il cantiere', galleria: 'La galleria', stazione: 'La stazione' };
export const PERSONE = { milo: 'Il conte', ludmila: 'Ludmila', toll: 'Toll', breza: 'Il sindaco Breza', vera: 'La dottoressa Lindt', sax: 'Emil Sax', hollar: 'Il sergente Hollar', rehm: 'L’ingegner Rehm', leopoldine: 'Leopoldine', matej: 'Padre Matej', jakob: 'Jakob Orn', klara: 'Klara Orn', sternau: 'La vedova Sternau', florian: 'Florian Hask', florian_c: 'Florian Hask', berta: 'Berta', macellaio: 'Bruno il macellaio', rosalia: 'Rosalia', krone: 'Il banchiere Krone', weiss: 'Il consigliere Weiss', viandante: 'Lo stagnino', pavel: 'Un operaio', marko: 'Marko' };
export const COLORI = { milo: '#f3dcc0', ludmila: '#d9cfe6', toll: '#e8c25a', breza: '#9fd0a8', vera: '#8fd8e8', sax: '#ffa86a', hollar: '#8fb0f0', rehm: '#ffe07a', leopoldine: '#f0a0b8', matej: '#d8c8a0', jakob: '#efe6d2', klara: '#a8c4ff', sternau: '#dcd4ee', florian: '#ff9a8a', florian_c: '#ff9a8a', berta: '#e8b088', macellaio: '#f08a7a', rosalia: '#d89a6a', krone: '#c8d078', weiss: '#b8c8c8', viandante: '#a8d890', pavel: '#c8bca8', marko: '#c0a890' };
export const OGGETTI = {
  orologio: 'Orologio da tasca', lettera: 'Lettera del ministero', supplica: 'Supplica di Pavel Dorn', puntata: '«Il conte K.», a puntate', pergamena: 'Atto del 1684', velo: 'Velo da lutto', anello: 'Anello di Stefan', carte: 'Carte di Leopoldine', lampada: 'Lampada da minatore', certificato: 'Certificato medico', fotografia: 'Fotografia al sole', mantello: 'Il mantello buono', telegramma: 'Telegramma della Direzione', fattura: 'Fattura cancellata', perizia: 'Perizia della dottoressa', testamento: 'Testamento', bottiglia: 'Bottiglia di vitello', sorella: 'Lettera di Marta Ilic', alfiere: 'Alfiere bianco', ricevute: 'Ricevute del mulino', cambiale: 'Cambiale',
  v_bara: 'Dorme in una bara', v_orn: 'La figlia del mugnaio', v_eterno: 'È sempre lo stesso conte', v_lupi: 'Comanda i lupi', v_specchi: 'Ha tolto gli specchi', v_culla: 'Ha pignorato una culla', v_tesoro: 'C’è l’oro nella cripta', v_ponte: 'Chi tocca il ponte muore', v_aglio: 'Teme l’aglio', v_spose: 'Ha sepolto tre mogli', v_giorno: 'Visto a mezzogiorno', v_sogno: 'Un signore nei sogni', v_sangue: 'Compra sangue', v_galleria: 'Il mostro della galleria', v_vedova: 'Sposa una vedova', v_aria: 'In galleria uccide l’aria', v_spento: 'Il conte è morto',
};
// le voci: chi la dice, che cos'è davvero, quanto è creduta quando arriva (0-3)
export const VOCI = {
  v_bara: ['i bambini, e un falegname', 'inventata', 3], v_orn: ['nessuno, ad alta voce', 'vera', 1], v_eterno: ['i vecchi', 'vera', 1], v_lupi: ['chi non ha mai visto un lupo', 'inventata', 2], v_specchi: ['Berta', 'esagerata', 1], v_culla: ['chi paga le tasse', 'esagerata', 2], v_tesoro: ['tutti, dal 1720', 'inventata', 2], v_ponte: ['le nonne', 'inventata', 1], v_aglio: ['il lattaio', 'vera', 2], v_spose: ['le zie', 'esagerata', 2], v_giorno: ['sette testimoni sobri', 'inventata', 2], v_sogno: ['chi dorme alla locanda', 'vera', 2], v_sangue: ['la lavagnetta di Bruno', 'vera', 2], v_galleria: ['tutti', 'inventata', 2], v_vedova: ['chi legge i telegrammi', 'inventata', 1], v_aria: ['Marko, piano', 'vera', 0], v_spento: ['il giornale', 'esagerata', 3],
};
// cosa: [nome, tipo, verbo della mano]
export const COSE = {
  studio: { scrivania: ['Scrivania', 'mobile', 'Scrivi'], archivio: ['Armadio delle carte', 'carta', 'Cerca'], finestra: ['Finestra', 'fragile'], letto: ['Letto', 'stoffa', 'Dormi'], cornice: ['Cornice', 'fragile'], pendola: ['Pendola', 'mobile'] },
  sala: { ritratti: ['I quattro Kasimir', 'muro'], tavola: ['Tavola', 'mobile'], scalone: ['Scalone', 'mobile'], camino: ['Camino', 'terra'], cassapanca: ['Cassapanca dei lutti', 'mobile', 'Apri'], portone: ['Portone', 'porta', 'Mantello'] },
  cucina: { fornello: ['Stufa', 'cibo'], dispensa: ['Dispensa', 'cibo'], campanelli: ['Campanelli', 'metallo'], tavolo: ['Tavolo', 'mobile'], scatola: ['Scatola di latta', 'metallo'], scala: ['Scala', 'mobile'] },
  cripta: { tombe: ['Tre tombe', 'sacro'], nicchia: ['Muro', 'muro'], picchetti: ['Picchetti', 'metallo', 'Togli'], cassa: ['Bara', 'sacro'], lapide: ['Lapide nuova', 'sacro'], grata: ['Grata', 'metallo'] },
  bosco: { casa: ['Casa di Rosalia', 'porta'], catasta: ['Catasta', 'verde'], quercia: ['Quercia', 'verde'], lupi: ['Lupi', 'bestia', 'Chiama'], sentiero: ['Sentiero', 'terra'], croce: ['Croce', 'sacro'] },
  ponte: { ponte: ['Il ponte', 'terra'], fiume: ['Il fiume', 'acqua'], statua: ['Santo', 'sacro'], cartello: ['Cartello', 'carta'], parapetto: ['Parapetto', 'terra', 'Siediti'] },
  mulino: { ruota: ['Ruota', 'acqua'], porta: ['Porta', 'porta'], finestra: ['Finestra', 'fragile'], sacchi: ['Sacchi', 'cibo'], panca: ['Panca', 'sacro'], gelso: ['Gelso', 'verde'] },
  mulino_dentro: { tavola: ['Tavola', 'sacro'], stipite: ['Stipite', 'sacro'], cassetto: ['Cassetto', 'carta'], stufa: ['Stufa', 'cibo'], sedia: ['Sedia', 'sacro'] },
  piazza: { avviso: ['Avviso', 'carta', 'Leggi'], fontana: ['Fontana', 'acqua'], macelleria: ['Macelleria', 'cibo'], panca: ['Panca d’attesa', 'mobile', 'Siediti'], aglio: ['Aglio', 'cibo'], manifesto: ['Manifesto', 'carta'], campanello: ['Campanello', 'metallo', 'Suona'] },
  farmacia: { vasi: ['Vasi', 'fragile'], bilancia: ['Bilancia', 'metallo'], registro: ['Registro', 'carta'], tavolo: ['Tavolo del consiglio', 'mobile'], fascia: ['Fascia', 'stoffa'] },
  ambulatorio: { carta: ['Carta della valle', 'carta'], lettino: ['Lettino', 'stoffa'], microscopio: ['Microscopio', 'fragile'], specchietto: ['Specchietto', 'fragile'], schedario: ['Schedario', 'carta'], stetoscopio: ['Stetoscopio', 'metallo'] },
  giornale: { torchio: ['Torchio', 'metallo'], bozze: ['Bozze', 'carta'], cassa: ['Caratteri', 'metallo'], annate: ['Annate', 'carta'], cestino: ['Cestino', 'carta'] },
  locanda: { specchio: ['Specchio', 'fragile'], banco: ['Banco', 'mobile'], scale: ['Scale', 'mobile', 'Sali'], ospiti: ['Libro degli ospiti', 'carta'], stufa: ['Stufa', 'mobile'], baule: ['Baule', 'stoffa', 'Fruga'] },
  chiesa: { scacchiera: ['Scacchiera', 'mobile'], soglia: ['Soglia', 'sacro'], banco: ['Banco dei Morvany', 'mobile'], corda: ['Corda', 'stoffa'], lapidi: ['Cimitero', 'sacro'], lapide: ['Lapide', 'sacro'] },
  cantiere: { lampade: ['Lampade', 'fragile'], plastico: ['Modellino', 'fragile'], cassa: ['Cassa', 'mobile', 'Apri'], croci: ['Croci', 'sacro'], vagone: ['Vagone di Rehm', 'porta', 'Fruga'], baracche: ['Baracche', 'porta'] },
  galleria: { puntelli: ['Puntelli', 'verde'], lampada: ['Ultima lampada', 'fragile'], giacche: ['Giacche', 'stoffa'], carrello: ['Carrello', 'terra'], fondo: ['Il fondo', 'terra'], mantice: ['Mantice', 'stoffa'] },
  stazione: { telegrafo: ['Telegrafo', 'metallo'], orario: ['Orario', 'carta'], orologio: ['Orologio', 'metallo'], binario: ['Binario', 'metallo'], nastro: ['Nastro', 'stoffa'], palco: ['Palco', 'mobile', 'Sali'], vagone: ['Vagone nero', 'porta', 'Bussa'] },
};
export const MANI = {};
export const ATTI = ['', 'Notte prima · Affari', 'Notte seconda · Il baule', 'Notte terza · I picchetti', 'Notte quarta · Una botte', 'Notte quinta · Condimenti', 'Notte sesta · Il diciannove', 'Notte settima · Una parente', 'Notte ottava · Mezzogiorno', 'Notte nona · Il cucchiaio', 'Notte decima · Lutto', 'Notte undicesima · E famiglia', 'Notte dodicesima · Prima neve'];
export const APPUNTI = {
  regole: 'Senza invito non entro. Di giorno non ci sono. L’acqua che corre la passo solo sul ponte. Specchi e fotografie non mi trovano. L’aglio mi fa lacrimare.',
  successione: 'Il ministero vuole il quarto Kasimir il ventuno, a mezzogiorno, con un certificato medico e una fotografia al sole.',
  ponte_sai: 'Il Comune vuole demolire il ponte. Si vota la sera del diciannove.',
  breza_scrisse: 'La lettera del ministero l’ha chiesta il sindaco. Voleva sapere se sono vivo.',
  sternau_sai: 'La vedova Sternau verrà a trovarmi. A Olm non c’è più il mercato.',
  cugina_sai: 'Leopoldine discende da Stefan, mio fratello, conte fino al 1661.',
  prove_sai: 'Le carte di Leopoldine stanno nel baule, sotto la biancheria.',
  picchetti: 'I geometri hanno piantato una fila di picchetti nella mia cripta.',
  traccia_sai: 'La ferrovia vuole passare sotto il castello, attraverso la cripta.',
  nord_sai: 'Per passare più a nord a Rehm servono ventimila corone o un giudice.',
  krone_prezzo: 'Krone presta ventimila corone. In garanzia vuole il mulino e il bosco.',
  stessa_mano: 'L’atto del 1684 vale. Ma la mano è uguale a quella delle mie ricevute.',
  batte: 'Un orologio avvolto nella stoffa, da fuori, sembra un cuore.',
  goloso: 'Il consigliere Weiss non prende buste. Prende due volte l’oca.',
  sax_punto: 'Sax non sopporta le critiche al suo romanzo. Ne ha un gran bisogno.',
  specchio_guaio: 'Lo specchio di Berta sta proprio dietro a Krone. Così non posso sedermi.',
  nonne: 'Due consiglieri credono alla maledizione del ponte. Dipende da quanto se ne parla.',
  florian_mantello: 'Florian poserà al posto mio, ma vuole il mio mantello.',
  hollar_vuole: 'Hollar tornerà al mare se la valle è tranquilla, o se arresta qualcuno.',
  pavel_morto: 'Pavel Dorn, ventisei anni, è morto nella galleria.',
  facce: 'I morti della galleria avevano le guance rosa. I nostri, di solito, no.',
  fiamma_vista: 'In fondo alla galleria la lampada brucia bassa e azzurra.',
  cassa_vuota: 'La cassa del ventilatore è piena di paglia.',
  ventilatore_sai: 'Il ventilatore non è mai arrivato. Rehm ha scritto tre volte alla Direzione.',
  gas_sai: 'In fondo alla galleria la fiamma si spegne. A me non succede niente.',
  sax_carta: 'Sax stamperebbe la verità sulla galleria, con una carta in mano.',
  telegramma_sai: 'La Direzione ha risposto a Rehm per telegrafo. Klara Orn lo ha trasmesso.',
  marko_vuole: 'Marko porterà gli uomini se c’è una carta, e se dico dov’ero quella notte.',
  aglio: 'Aglio a tutte le porte. In paese ci metto un’ora in più.',
  carta_vera: 'La dottoressa segna le anemie su una carta. Il disegno ha un centro.',
  accordo: 'La dottoressa offre duecento grammi ogni quattro giorni. In cambio, domande.',
  matej_malato: 'A padre Matej la dottoressa ha detto novembre.',
  ponte_giu: 'Il ponte non c’è più. Mi spingono di là in un vagoncino, un’ora per volta.',
  offerta: 'La Direzione paga bene perché il mostro resti io.',
  patto_sai: 'La vedova Sternau propone di spartire la valle. Aspetta la risposta alla stazione.',
};
export const UI = { taccuino: 'Agenda', mappa: 'Carta della valle', guarda: 'Guarda', parla: 'Parla', usa: 'Usa', dare: 'Scegli a chi o a che cosa serve.', portare: 'Tocca la persona a cui portarla.', capito: 'Quello che so', aperto: 'A margine, di mano di Ludmila', chiedi: 'Leggi la nota', altro: 'Continua a leggere', chiudi: 'Chiudi', musica: 'Musica', si: 'Accesa', no: 'Spenta', niente: 'Per ora, niente.', dove: 'La valle di Drasna', aiuto: 'Tieni premuto sulla scena per vedere che cosa si può toccare.', voci: 'Dicono di me', tasche: 'Tasche', dice: 'Chi la dice', vera: 'Vera', esagerata: 'Esagerata', inventata: 'Inventata', creduta0: 'Non ci crede nessuno', creduta1: 'Ci crede qualcuno', creduta2: 'Ci credono in tanti', creduta3: 'Ci credono tutti', porta: 'Portala a qualcuno', corri: 'Lascia correre', smentisci: 'Smentisci', copri: 'Copri con un’altra', conQuale: 'Con quale la copri?', unaPerNotte: 'Per stanotte ne hai già messa in giro una. Se ne riparla domani.', spiega: 'Ogni notte puoi decidere che cosa fare di una diceria. L’effetto si vede la sera dopo. A volte una smentita fa l’opposto.', ore: 'Ore prima dell’alba', sete: 'Sete' };
Object.assign(UI, { qui: 'Qui:', unora: 'Costa un’ora', oreSpiega: 'Le ore che restano prima dell’alba. Bere, trattare e andare in cerca costano un’ora; dove costa, c’è una luna. Chiacchierare e guardare non costa niente. Finite le ore, si torna a letto.', sete0: 'Niente sete.', sete1: 'Un po’ di sete.', sete2: 'Molta sete: questa notte bisogna bere.', seteSpiega: 'Si può bere una volta per notte. Se si salta troppo, la sete decide da sola, e sceglie male.' });
export const CORTI = { studio: 'Studio', sala: 'Salone', cucina: 'Cucina', cripta: 'Cripta', bosco: 'Bosco', ponte: 'Ponte', mulino: 'Mulino', mulino_dentro: 'Casa Orn', piazza: 'Piazza', farmacia: 'Farmacia', ambulatorio: 'Dottoressa', giornale: 'Giornale', locanda: 'Locanda', chiesa: 'Chiesa', cantiere: 'Cantiere', galleria: 'Galleria', stazione: 'Stazione' };
