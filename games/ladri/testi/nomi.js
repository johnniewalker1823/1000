// Nomi delle cose e dei luoghi, verbi sui tasti, traguardi del taccuino. Tutto ciò che si legge e non è una battuta.
export const LUOGHI = { gilda: 'Sala della gilda', taverna: 'Il gancio dritto', molo: 'Il molo', torre: 'La torre', lowe: 'Casa Lowe', giardino: 'Giardino del giudice', vicolo: 'Vicolo dei pegni', guardia: 'Posto di guardia', bottega: 'Bottega Tarr', tesoro: 'Camera del tesoro', mercato: 'Il mercato', faro: 'Isolotto del faro', piazza: 'La piazza', finch_cucina: 'Le cucine', finch_sala: 'Il ricevimento', finch_galleria: 'La galleria', finch_studio: 'Lo studio', cella: 'La cella' };
export const PERSONE = { milo: 'Milo', ottoline: 'Ottoline', perpetua: 'Perpetua', quill: 'Quill', hesper: 'Hesper Lowe', crane: 'Il giudice Crane', clotilde: 'Clotilde', grole: 'Il capitano Grole', ismene: 'Ismene', barnaby: 'Barnaby', tarr: 'Tarr', finch: 'Lord Finch', pescatore: 'Il pescatore', postino: 'Il postino', guardiano: 'Il guardiano', maestro1: 'Osric', maestro2: 'Cornelia', maestro3: 'Dunstan', maestro4: 'Agatha', marinaio: 'Il marinaio', voce: 'Una voce' };
export const COLORI = { milo: '#f6ecd6', ottoline: '#c9a8e8', perpetua: '#ff9d7a', quill: '#9fc4e8', hesper: '#ffd75e', crane: '#d8c7a4', clotilde: '#ffffff', grole: '#7fb2ff', ismene: '#8fe0c0', barnaby: '#ffa8c8', tarr: '#e0a070', finch: '#b8e07a', pescatore: '#8ad0d8', postino: '#f0b860', guardiano: '#ffe9a0', maestro1: '#c8b090', maestro2: '#f0a0d0', maestro3: '#a8c890', maestro4: '#b8b8e8', marinaio: '#7fd0b8', voce: '#c8c8c0' };
export const OGGETTI = { chiave: 'Chiave di casa', grimaldelli: 'Grimaldelli', martelletto: 'Martelletto', paralume: 'Paralume', cappello: 'Cappello da ammiraglio', cozze: 'Gusci di cozza', azzurro: 'Azzurro', tela: 'Vecchio ritratto', ritratto: 'Ritratto nuovo', pane: 'Pane fresco', mollica: 'Mollica con l’impronta', timbro: 'Timbro di mollica', modulo: 'Modulo dodici', citazione: 'Citazione', penna: 'Penna d’oca', inchiostro: 'Inchiostro di seppia', campana: 'Campana del porto', campana_crepata: 'Campana crepata', sabbia: 'Sabbia nera', uovo: 'Uovo d’oca', bicchiere: 'Bicchiere con la F', lettera_crane: 'Lettera al giudice', lettera_lowe: 'Lettera a Hesper' };
// cosa: [nome, tipo, verbo della mano]
export const COSE = {
  gilda: { tavolo: ['Tavolo', 'mobile'], cucchiaio: ['Cucchiaio', 'metallo', 'Prendi'], targhe: ['Targhette', 'metallo'], fondatrice: ['Fondatrice', 'muro'], porta_tesoro: ['Porta del tesoro', 'porta', 'Entra'], camino: ['Camino', 'mobile'] },
  taverna: { lampada: ['Lampada', 'fragile', 'Prendi'], pane: ['Pane', 'cibo', 'Prendi'], cartello: ['Cartello', 'carta'], botti: ['Botti', 'mobile', 'Apri'], gancio: ['Gancio', 'metallo'] },
  molo: { cozze: ['Cozze', 'acqua', 'Prendi'], barca: ['Barca', 'acqua', 'Sali'], secchio: ['Secchio di seppie', 'acqua', 'Spaventa'], reti: ['Reti', 'stoffa'], mare: ['Mare', 'acqua'], lanterna: ['Lanterna', 'fragile'] },
  torre: { campana: ['Campana', 'metallo', 'Suona'], calzino: ['Calzino', 'stoffa', 'Prendi'], catena: ['Catena', 'metallo', 'Tira'], branda: ['Branda', 'mobile'], finestra: ['Finestra', 'fragile'] },
  lowe: { parete: ['Parete', 'muro'], paralume: ['Paralume', 'stoffa', 'Prendi'], caminetto: ['Caminetto', 'mobile'], poltrona: ['Poltrona', 'mobile', 'Siediti'], bottiglia: ['Nave in bottiglia', 'fragile'], tamburo: ['Tamburo', 'mobile', 'Suona'] },
  giardino: { cancello: ['Cancello', 'porta', 'Entra'], muro: ['Muro', 'muro', 'Scavalca'], siepe: ['Siepe', 'verde', 'Striscia'], nido: ['Nido', 'verde'], finestra: ['Finestra', 'fragile'], cassetta: ['Cassetta delle lettere', 'porta', 'Apri'], penna: ['Penna', 'verde', 'Prendi'], stagno: ['Stagno', 'acqua'] },
  vicolo: { registro: ['Registro dei pegni', 'carta', 'Leggi'], mortaio: ['Mortaio', 'metallo', 'Usa'], vetrina: ['Vetrina', 'fragile'], insegna: ['Insegna', 'muro'], cavalletto: ['Cavalletto', 'mobile'] },
  guardia: { moduli: ['Moduli', 'carta', 'Prendi'], timbro: ['Timbro', 'metallo', 'Prendi'], capitani: ['Capitani illustri', 'muro'], celle: ['Celle', 'porta', 'Apri'], rastrelliera: ['Alabarde', 'metallo'], regolamento: ['Regolamento', 'carta'] },
  bottega: { serrature: ['Serrature', 'metallo'], incudine: ['Incudine', 'metallo'], forziere: ['Forziere', 'metallo', 'Apri'], culla: ['Culla', 'mobile', 'Dondola'], finestrella: ['Finestrella', 'porta'], martelletti: ['Martelletti', 'metallo', 'Prendi'] },
  tesoro: { pedana: ['Pedana', 'terra'], sacchi: ['Sacchi', 'terra', 'Prendi'], scaffali: ['Scaffali', 'mobile'], cuscino: ['Cuscino', 'stoffa'], pavimento: ['Pavimento', 'terra'] },
  mercato: { manifesto: ['Manifesto', 'carta'], pesce: ['Banco del pesce', 'cibo'], frutta: ['Banco della frutta', 'cibo'], quadri: ['Quadri', 'muro'], fontanella: ['Fontanella', 'acqua', 'Bevi'] },
  faro: { lampada: ['Lampada del faro', 'fragile'], sabbia: ['Sabbia', 'terra'], barca_finch: ['Barca elegante', 'acqua'], bicchiere: ['Bicchiere', 'fragile', 'Prendi'], scogli: ['Scogli', 'terra'], mare: ['Mare', 'acqua'] },
  piazza: { portone: ['Portone', 'porta', 'Bussa'], servizio: ['Porta di servizio', 'porta', 'Bussa'], palco: ['Palco', 'mobile'], fontana: ['Fontana', 'acqua', 'Moneta'], statua: ['Statua', 'muro'], bandiere: ['Bandiere', 'stoffa'] },
  finch_cucina: { pentole: ['Pentole', 'cibo'], forno: ['Forno', 'cibo'], cantina: ['Cantina', 'porta'], vassoi: ['Vassoi', 'cibo', 'Prendi'], dispensa: ['Dispensa', 'cibo'] },
  finch_sala: { decreto: ['Decreto', 'carta', 'Leggi'], buffet: ['Buffet', 'cibo'], specchio: ['Specchio', 'fragile'], lampadario: ['Lampadario', 'fragile'], pianoforte: ['Pianoforte', 'mobile'] },
  finch_galleria: { antenati: ['Antenati', 'muro'], busto: ['Busto', 'muro'], tenda: ['Tenda', 'stoffa'], ritratto_finch: ['Finch da ragazzo', 'muro'], studio: ['Porta dello studio', 'porta', 'Apri'] },
  finch_studio: { forziere: ['Forziere', 'metallo', 'Apri'], scrivania: ['Scrivania', 'mobile'], carta: ['Carta', 'carta'], fermacarte: ['Fermacarte', 'metallo'], libreria: ['Libreria', 'carta'] },
  cella: { sbarre: ['Sbarre', 'porta'], finestrella: ['Finestrella', 'porta'], panca: ['Panca', 'mobile'], giacca: ['Giacca di Perpetua', 'stoffa', 'Fruga'], scritte: ['Scritte', 'carta'] },
};
export const MANI = { clotilde: 'Accarezza' };
export const ATTI = ['', 'Atto primo · La notte dell’esame', 'Atto secondo · La città di giorno', 'Atto terzo · Casa Finch', 'Atto quarto · La piazza', 'La firma'];
// Appunti: quello che Milo ha capito, in ordine. chiave = fatto
export const APPUNTI = {
  canzone: 'La canzone: nella tempesta grande la campana si crepò, e da allora canta rauca.',
  suono: 'La campana di Quill suona pulita. Nemmeno un’ombra di rauco.',
  registro: 'Il registro: trent’anni fa Quill ricomprò una campana nuova. Quella vecchia non l’aveva riportata nessuno.',
  denuncia_sai: 'Il capitano non arresta nessuno perché nessuno denuncia mai niente.',
  vuole: 'Hesper Lowe metterebbe sulla parete un altro uomo in divisa.',
  scambio: 'Il marinaio cede il cappello se qualcos’altro gli fa ombra.',
  lista: 'A Barnaby servono: una tela grande, un cappello da ammiraglio, un azzurro, uno che posi.',
  azzurro_sai: 'L’azzurro si fa con i gusci di cozza, pestati in un mortaio serio.',
  chiodo: 'Il capitano ha un chiodo vuoto nella parete dei capitani illustri.',
  salutare: 'L’oca non attacca chi cammina normale. Il postino entra e saluta.',
  convocare: 'L’oca può uscire dal giardino solo se è convocata come testimone.',
  chiunque: 'Il modulo dodici vale per chiunque. Una volta il giudice ha dovuto rispondere a sé stesso.',
  mollica_sai: 'La mollica fresca prende la forma di tutto. Anche di un timbro.',
  nome: 'L’oca si chiama Clotilde Eusebia Crane.',
  sei_oca: 'Al primo rintocco delle sei l’oca fa l’uovo, e poi si indigna.',
  cesto: 'Se le si copre la testa, l’oca crede che sia notte e dorme.',
  modo: 'Mio padre lascia sempre un modo per rientrare. Sempre lo stesso.',
  ninna: 'La ninna nanna di mio padre: due lunghe, tre corte, una lunga.',
  figurine: 'Il gemello del forziere: tre rotelle con le figurine. Le scelse un cliente gentile.',
  polvere: 'Sugli scaffali del tesoro c’è polvere di quarant’anni.',
  sabbia_sai: 'La sabbia nera viene solo dall’isolotto del faro.',
  uovo_sai: 'Con un uovo d’oca a bordo, dice il pescatore, la barca torna sempre.',
  osric: 'Osric vendette i candelieri. L’anno dopo Cornelia gli disse che erano lucidissimi.',
  cornelia: 'Cornelia scambiò i gioielli con del vetro. Dunstan li lucidava ogni domenica.',
  dunstan: 'Dunstan mise bottoni al posto delle monete. Agatha li contava a ogni capodanno.',
  registro_rubato: 'Il tesoro è vuoto da quarant’anni. Quello che hanno rubato è il registro degli esami: chi ce l’ha può ricattare mezza città.',
  lampada_sai: 'Il guardiano spegne la lampada solo quando sente le sei: sei rintocchi della campana del porto.',
  brindisi: 'Un signore ha caricato sabbia di notte, da solo, e ha brindato. Sapeva come si chiama il guardiano.',
  barca_vista: 'La barca elegante, all’isolotto, ha una vela sullo stemma e sabbia nera fra le assi.',
  forme: 'Il giudice, se lo cita un’autorità, deve dire la verità.',
  posta: 'Hesper regala monete da quando le è arrivata una lettera. In compagnia ne parlerebbe.',
  a_mano: 'Le lettere non le ha portate il postino. Qualcuno le consegna a mano, di notte.',
  carta: 'Le lettere sono della stessa mano, su carta con una vela in filigrana.',
  finch_sa: 'Lord Finch sapeva del mio esame in sospeso. Non gliel’avevamo detto.',
  notato: 'Mi manca la chiave di casa, quella con il cordino rosso.',
  decreto: 'Il decreto è dato «al suono della campana». Quel giorno la campana non ha suonato.',
  quill_vera: 'Quill riconoscerebbe la campana vera anche da sordo.',
  trenta: 'Trent’anni fa un candidato solo. Rubò la campana e non volle restituirla.',
};
export const UI = { taccuino: 'Taccuino', mappa: 'Mappa', guarda: 'Guarda', parla: 'Parla', usa: 'Usa', dare: 'Scegli a chi o a che cosa serve.', capito: 'Quello che so', aperto: 'A margine', altro: 'Ancora un po’', chiudi: 'Chiudi', musica: 'Musica', si: 'Accesa', no: 'Spenta', niente: 'Per ora, niente.', dove: 'Dove andare', aiuto: 'Tieni premuto sulla scena per vedere che cosa si può toccare.' };
