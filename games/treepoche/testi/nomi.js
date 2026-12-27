// Nomi dei luoghi, delle persone, delle cose; verbi sui tasti; appunti; quello che cambia nell'arazzo.
export const LUOGHI = {
  sala_m: 'Sala del trono', cortile_m: 'Cortile', cucina_m: 'Cucina di Oretta', cripta_m: 'Cantina', biblioteca_m: 'Scrittoio', camera_m: 'Camera della contessa', mura_m: 'Le mura', torre_m: 'La torre',
  sala_o: 'Ingresso del museo', cortile_o: 'Cortile', cucina_o: 'Bar del museo', cripta_o: '«Le prigioni»', biblioteca_o: 'Ufficio di Carla', camera_o: 'Camera storica', mura_o: 'Le mura', torre_o: 'La torre',
  sala_f: 'Atrio', cortile_f: 'Cortile comune', cucina_f: 'Cucina di Dalia', cripta_f: 'Le cantine', biblioteca_f: 'Casa del professore', camera_f: 'Casa di Ersilia', mura_f: 'La terrazza', torre_f: 'La torre', cena: 'La sala, tutte le sere insieme',
};
export const PERSONE = { milo: 'Bice', bice: 'Bice', tommaso: 'Tommaso', nives: 'Nives', voce: 'Voce', eufemia: 'Mastra Eufemia', radm: 'Radamante', rado: 'Radamante', radf: 'Radamante', adelasia: 'Contessa Adelasia', baldo: 'Baldo, la guardia', ghina: 'Ghina, la falconiera', anselmo: 'Frate Anselmo', oretta: 'Oretta, la cuoca', folco: 'Folco, il menestrello', capra: 'La capra', carla: 'Carla, la direttrice', bimba: 'Ersilia, sette anni', oriana: 'Oriana, del bar', guido: 'Guido Bardi', gina: 'Gina Ghini', walter: 'Walter Sforza', sforza: 'Ragionier Sforza', ersilia: 'Ersilia, centosette anni', dalia: 'Dalia, la cuoca', rota: 'Professor Rota', leone: 'Leone Folchi', guelfo: 'Guelfo Bardi', ines: 'Ines Ghini' };
export const COLORI = { milo: '#ffb070', bice: '#ffb070', tommaso: '#8fc4ff', nives: '#a8e09a', voce: '#e8d6b0', eufemia: '#ffa858', radm: '#d8a0f0', rado: '#d8a0f0', radf: '#d8a0f0', adelasia: '#f0a0b4', baldo: '#a8bce0', ghina: '#e8c070', anselmo: '#d8b898', oretta: '#f0a888', folco: '#90d8b0', capra: '#e8e0d0', carla: '#f0a0b4', bimba: '#ffd070', oriana: '#f0a888', guido: '#a8bce0', gina: '#e8c070', walter: '#c8c8b0', sforza: '#c8c8b0', ersilia: '#ffd070', dalia: '#f0a888', rota: '#d8b898', leone: '#90d8b0', guelfo: '#a8bce0', ines: '#e8c070' };
export const OGGETTI = { spada: 'Spada di Bice', lume: 'Lume incantato', chiave: 'Chiave della torre', corda: 'Corda lunga', berretto: 'Berretto con la piuma', cotogna: 'Cotogna', semi: 'Semi di cotogno', atto: 'Atto da firmare', attofirmato: 'Atto firmato', mazza: 'Mazza da muratore', candela: 'Candela lenta', invito: 'Invito a saldare', pepe: 'Bustine di pepe', mascherina: 'Mascherina delle lettere', rivista: 'Parole incrociate', catalogo: 'Catalogo del museo', libro: 'Libro dei conti', bollette: 'Bollette della torre', sollecito: 'Sollecito di pagamento', cacciavite: 'Cacciavite', guanti: 'Guanti da lavoro', gabbia: 'Portaombrelli di ferro', custodia: 'Custodia morbida', modulo: 'Modulo di proprietà', calamita: 'Calamita', gancio: 'Corda con calamita', coniglio: 'Coniglio con le medaglie', cotogne: 'Quattro cotogne', torta: 'Torta di Pietralta', permesso: 'Foglio per il fuoco', quaderno: 'Libro e ultimo quaderno', conto: 'Conto della torre' };
// cosa: [nome, tipo, verbo della mano]
const T = 'Siediti';
export const COSE = {
  sala_m: { trono: ['Trono', 'legno', T], arazzo: ['Arazzo', 'stoffa'], armatura: ['Armatura', 'metallo', 'Bussa'], camino: ['Camino spento', 'pietra'] },
  sala_o: { trono: ['Trono', 'legno', 'Accarezza'], arazzo: ['Arazzo', 'stoffa'], vetrina: ['Vetrina', 'fragile'], cataloghi: ['Pila di cataloghi', 'carta', 'Prendi'], ritratto: ['Ritratto', 'fragile'], camino: ['Camino murato', 'pietra'] },
  sala_f: { cassette: ['Cassette della posta', 'metallo', 'Apri'], arazzo: ['Arazzo', 'fragile'], guardiola: ['Guardiola', 'legno', 'Riordina'], portaombrelli: ['Portaombrelli', 'metallo', 'Prendi'], ritratto: ['Ritratto', 'fragile'], camino: ['Camino spento', 'pietra'] },
  cortile_m: { pozzo: ['Pozzo', 'acqua', 'Sporgiti'], aiuola: ['Aiuola', 'verde'], carro: ['Carro', 'legno', 'Spingi'] },
  cortile_o: { pozzo: ['Pozzo', 'acqua', 'Sporgiti'], aiuola: ['Aiuola', 'verde'], targa: ['Targa', 'pietra'], albero: ['Cotogno', 'verde', 'Tocca'], panchina: ['Panchina', 'legno', T] },
  cortile_f: { pozzo: ['Pozzo secco', 'acqua', 'Sporgiti'], aiuola: ['Aiuola', 'verde'], targa: ['Targa', 'pietra'], albero: ['Cotogno', 'verde', 'Cogli'], biciclette: ['Biciclette', 'metallo', 'Raddrizza'] },
  cucina_m: { forno: ['Camino', 'pietra', 'Scaldati'], muro: ['Muro sottile', 'pietra', 'Bussa'], cotogne: ['Cesto di cotogne', 'cibo'], pentole: ['Pentole', 'metallo'] },
  cucina_o: { forno: ['Vecchio forno', 'pietra'], bustine: ['Cestino di bustine', 'cibo', 'Prendi'], insegna: ['Insegna', 'metallo'], vetrinetta: ['Vetrinetta', 'fragile', 'Apri'] },
  cucina_f: { fornello: ['Vecchio camino', 'pietra', 'Accendi'], tavola: ['Tavola', 'legno'], pepe: ['Macinapepe', 'metallo', 'Gira'], basilico: ['Basilico', 'verde'] },
  cripta_m: { buio: ['Buio', 'roba', 'A tentoni'], botti: ['Botti', 'legno', 'Bussa'], mazza: ['Mazza', 'metallo', 'Prendi'], topo: ['Topo', 'bestia', 'Saluta'] },
  cripta_o: { liuto: ['Liuto in vetrina', 'fragile'], scatole: ['Scatole', 'carta', 'Fruga'], manichino: ['Prigioniero di cera', 'roba', 'Stringi la mano'], cartello: ['Cartello', 'legno', 'Raddrizza'] },
  cripta_f: { cassa: ['Cassa rotta', 'metallo', 'Smonta'], liuto: ['Teca del liuto', 'fragile'], cantine: ['Cantine numerate', 'legno', 'Prova'] },
  biblioteca_m: { cronaca: ['Cronaca', 'carta', 'Sfoglia'], candele: ['Candele', 'roba', 'Prendi'], lettere: ['Fogli di prova', 'carta', 'Sfoglia'], finestra: ['Finestra', 'fragile', 'Affacciati'] },
  biblioteca_o: { libro: ['Librone', 'carta', 'Prendi'], schermo: ['Schermo', 'fragile'], manifesto: ['Manifesto', 'carta'] },
  biblioteca_f: { archivio: ['Archivio', 'carta', 'Fruga'], cronaca: ['Copia della cronaca', 'carta', 'Sfoglia'], tazze: ['Tazze di tè', 'fragile', 'Raccogli'] },
  camera_m: { letto: ['Letto', 'stoffa'], forziere: ['Forziere', 'legno', 'Chiudi'], specchio: ['Specchio', 'metallo'] },
  camera_o: { letto: ['Letto storico', 'stoffa'], specchio: ['Specchio', 'fragile'], cordone: ['Cordone', 'stoffa', 'Sistema'] },
  camera_f: { poltrona: ['Poltrona', 'stoffa'], mensola: ['Mensola', 'legno'], foto: ['Fotografia', 'fragile'] },
  mura_m: { buche: ['Buche nel muro', 'pietra', 'Infila la mano'], garitta: ['Garitta', 'legno', 'Entra'], falco: ['Lampo, il falco', 'bestia', 'Fischia'] },
  mura_o: { buche: ['Buche nel muro', 'pietra', 'Infila la mano'], nastro: ['Nastro', 'stoffa', 'Solleva'], cannocchiale: ['Cannocchiale', 'metallo', 'Gira'] },
  mura_f: { muro: ['Muro divisorio', 'pietra'], tavola: ['Tavola lunga', 'legno', T], vasi: ['Gerani', 'verde'], lampada: ['Lampada', 'metallo', 'Svita'] },
  torre_m: { sigillo: ['Sigillo', 'fragile'], finestra: ['Feritoia', 'pietra', 'Affacciati'], paglia: ['Paglia', 'stoffa'] },
  torre_o: { sigillo: ['Sigillo', 'fragile'], davanzale: ['Davanzale', 'pietra', 'Spolvera'], ragnatela: ['Ragnatela', 'bestia', 'Saluta'] },
  torre_f: { sigillo: ['Sigillo incrinato', 'fragile'], targhetta: ['Targhetta', 'metallo', 'Lucida'], pila: ['Pila di riviste', 'carta', 'Sfoglia'], scala: ['Scala', 'pietra', 'Conta'] },
  cena: { tavola: ['Tavola', 'cibo'] },
};
export const MANI = {};
export const ATTI = ['', 'Primo atto · Tre camini', 'Secondo atto · Quello che manca', 'Terzo atto · Il padrone della torre', 'Quarto atto · Ottocento anni di conti', 'Quinto atto · Punto sette'];
export const APPUNTI = {
  sigillo_sai: 'Radamante è chiuso nella torre da ottocento anni. Il sigillo di Eufemia scade stanotte.',
  regola_sai: 'Dal camino passa ciò che entra nella cappa, non è vivo e non è incantato. Arriva in tasca a chi lo si manda.',
  ricordi_sai: 'Quello che cambia prima, cambia anche dopo. Noi tre ricordiamo com’era; gli altri no.',
  rad_m: 'Sul sigillo: avrà potere solo se chi abita il castello lo chiamerà signore.',
  rad_o: 'Radamante ascolta tutti dalle cappe dei camini.',
  rad_f: 'Ha promesso a ognuno la cosa che gli manca. In cambio vuole un voto, stasera, al punto sette.',
  voti_sai: 'Contro il mago servono cinquecentouno millesimi. Si parte da centosessanta.',
  legge: 'Prima legge della magia: un mago che deve dei soldi non può alzare un dito.',
  vanita: 'Radamante si vergogna di non avere una casa sua: nella torre si sente un inquilino.',
  senza_padrone: 'La torre non è di nessuno, quindi nessuno paga le sue spese. Con un padrone, pagherebbe lui.',
  modulo_sai: 'Il modulo di proprietà va ricopiato in bella nel 1326, e firmato da Radamante.',
  senza_nome: 'La cronaca non dice che fu Bice: scrive «una persona coraggiosa».',
  lettera_b: 'Nella cronaca di frate Anselmo non c’è una sola B grande.',
  mascherina_vista: 'Ersilia, sette anni, ha una mascherina per disegnare le lettere dritte.',
  storia_chiesta: 'La cede per una storia vera, con una femmina che combatte.',
  coniglio_sai: 'A Ersilia bambina è caduto nel pozzo il coniglio di pezza, Astolfo.',
  medaglie_sai: 'Astolfo ha sul panciotto tre medaglie di latta.',
  luccica: 'In fondo al pozzo secco del 2126 qualcosa luccica.',
  cassa_ok: 'Dentro la cassa rotta di Leone c’è una grossa calamita. Si può smontare.',
  berretto_sai: 'Nel 1326 a Baldo sparisce il berretto di gala. Lui accusa il falco di Ghina.',
  lite_sai: 'Per quel berretto i Bardi e i Ghini non si parlano da ottocento anni.',
  buca_sai: 'Il berretto fu trovato secoli dopo nella terza buca a sinistra della garitta.',
  gazza_sai: 'Sulle mura gira una gazza, che ruba tutto quello che ha una piuma.',
  gazza_becca: 'La gazza sta nella terza buca, e becca. Ci vogliono dei buoni guanti.',
  liuto_sai: 'Il liuto di Folco si è rovinato con l’umido, sull’orlo del pozzo.',
  torta_sai: 'A Dalia mancano solo le cotogne del cortile, ma nel cortile non c’è nessun albero.',
  pizzica: 'Oretta cerca un sapore che pizzica. Per averlo darebbe una cotogna.',
  gabbia_sai: 'Nell’aiuola un cotogno cresce solo con una gabbia attorno, per via della capra.',
  cucine_sai: 'Eufemia vuole un fuoco in tutte e tre le cucine.',
  muro_sai: 'Fra la cappa della cucina e quella della sala c’è solo un muro sottile.',
  forno_no: 'Il forno di Oriana non tira: ci vorrebbe un’altra cappa che si unisse a questa.',
  permesso_sai: 'Per un fuoco nella cucina di Dalia servono due firme di condomini.',
  conto_sai: 'Una spesa non scritta è un’opinione. La torre deve entrare nel libro dei conti dal 1326.',
  libro_schermo: 'Il libro dei conti regge lo schermo di Carla. Lo cede per qualcosa di alto uguale.',
  bollette_sai: 'Nel libro mancano le bollette dal 1995 a oggi. Saranno in qualche scatola.',
  libro_sai: 'Il libro non può passare dal camino: resterebbero cent’anni di pagine bianche. Qualcuno deve tenerlo.',
  libro_bimba: 'Ersilia tiene il libro solo a chi le riporta la sua cosa dal pozzo.',
  obiezioni: 'Tre obiezioni: «non è mia», «mai invitato a saldare», «mai un sollecito».',
};
// ciò che si vede nell'arazzo: fatto → [figura, 1326, oggi, 2126]; '=' vuol dire che lì non è cambiato niente
export const ARAZZO = {
  pepe: ['pepe', 'Oretta scopre il pepe', 'Il bar si chiama «Al pepe d’oro»', 'Dalia ha il macinapepe di famiglia'],
  piantato: ['semi', 'La capra mangia i semi', 'Una targa ricorda la capra', 'La targa è quasi illeggibile'],
  albero: ['cotogne', 'Un germoglio dentro la gabbia', 'Un cotogno con un anello di ferro', 'L’albero è carico di frutti'],
  pace: ['berretto', 'Baldo e Ghina fanno pace', 'Guido e Gina sono sposati', 'Niente muro: una tavola sola'],
  nome: ['mascherina', 'Il nome di Bice nella cronaca', 'Il museo «della scudiera»', 'Nives si chiama Scudieri'],
  liuto: ['custodia', 'Il liuto sta all’asciutto', 'In vetrina è intero', 'Leone lo suona'],
  nonno: ['coniglio', '=', 'Ersilia ha il nonno di Astolfo', 'Il coniglio è in poltrona'],
  firmato: ['attofirmato', 'Radamante è padrone della torre', 'Il camino della sala è murato', 'Una targhetta sulla torre'],
  varco: ['mazza', 'Le due cappe sono unite', 'Il forno del bar tira', 'Il vecchio camino funziona'],
  conto_aperto: ['libro', 'La contessa segna le spese', 'Nel libro c’è la colonna «Torre»', '='],
  custodisce: ['quaderno', '=', 'Ersilia tiene il libro', 'Cento quaderni sulla mensola'],
  gent_m: ['candela', 'Il mago ha una candela', 'Il mozzicone sul davanzale', '='],
  gent_o: ['rivista', '=', 'Il mago ha un passatempo', 'Una pila di riviste finite'],
};
export const VOTI = [['ersilia', 170, 'nonno'], ['dalia', 160, 'torta_data'], ['rota', 150, 'nome'], ['guelfo', 130, 'pace'], ['leone', 90, 'liuto']];
export const UI = { avanti: 'Avanti', uguale: 'Tutto come prima', taccuino: 'L’arazzo', mappa: 'Mappa', guarda: 'Guarda', parla: 'Parla', usa: 'Usa', dare: 'Scegli a chi o a che cosa serve. Per mandarlo in un’altra epoca, dallo a Eufemia nel camino.', capito: 'Quello che si sa', aperto: 'Eufemia può aiutare', chiedi: 'Un consiglio', altro: 'Dimmi di più', chiudi: 'Chiudi', musica: 'Musica', si: 'Accesa', no: 'Spenta', niente: 'Ancora niente.', dove: 'Pietralta', aiuto: 'Tieni premuto sulla scena per vedere che cosa si può toccare.', cambia: 'Passa a', tessuto: 'Che cosa è cambiato', tessuto_no: 'Per ora il castello è com’era. Quello che cambia prima si vedrà dopo.', voti: 'Contro il mago', servono: 'su 501' };
export const EPOCHE = { bice: '1326', tommaso: 'Oggi', nives: '2126' };
