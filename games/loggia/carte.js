// Le carte della Loggia: soltanto dati e testi, nessun disegno. v = [luogo, figura, colore] per l'illustrazione.
// g: scomparto (se, sapere, cose, gente, luoghi) · a: che cos'è · t: testo
export const CORR = ['sale', 'radice', 'specchio', 'cenere', 'campana', 'filo', 'pozzo'];
export const CORRENTI = {
  sale: { n: 'Sale', col: '#5d7f8c', senso: 'ciò che si conserva', L: [
    ['Un sapore', 'Da quando hai letto quella pagina l’acqua del rubinetto sa di mare. Marezzo è a due giorni di treno dal mare.'],
    ['La crosta', 'Dove posi la mano la sera, al mattino c’è un’orma bianca. Si stacca con l’unghia, intera, dita comprese.'],
    ['La dispensa', 'Ciò che il sale tocca smette di cambiare. La mela nel cassetto ha un mese ed è ancora fredda dell’albero.'],
    ['I conservati', 'Sotto certe case ci sono persone sedute al buio. Non sono morte. Aspettano che qualcuno finisca la frase.'],
    ['Il respiro lungo', 'Una volta all’anno la figura bianca respira. Chi le sta vicino con la candela vede la fiamma piegarsi, e impara a contare come lei.']] },
  radice: { n: 'Radice', col: '#55752f', senso: 'ciò che cresce al buio', L: [
    ['Occhi in dispensa', 'Le patate hanno messo germogli lunghi una spanna. Sono cresciuti tutti dalla parte del tuo letto.'],
    ['Fame di terra', 'Il vaso sul davanzale è rotto da sotto. La pianta non ha foglie nuove: è scesa.'],
    ['La casa beve', 'Fra i mattoni della cantina passa qualcosa di umido e sottile. Se lo tagli, al piano di sopra qualcuno grida.'],
    ['Il seme nel dente', 'Certe cose si piantano nei vivi, perché i vivi sono caldi. Non fa male. Fa appetito.'],
    ['Il bosco sotto', 'Rovescia la città e vedrai gli alberi veri: hanno le radici nelle nostre case, e le chiome dove noi scaviamo le fosse.']] },
  specchio: { n: 'Specchio', col: '#4b5f9e', senso: 'ciò che si ripete', L: [
    ['Un ritardo', 'Nella vetrina del barbiere il tuo riflesso ha alzato la mano dopo di te. Poco dopo. Abbastanza.'],
    ['La seconda stanza', 'Dietro lo specchio dell’ingresso c’è una stanza come la tua. Lì qualcuno ha già acceso il lume.'],
    ['Chi somiglia', 'Un uomo sul tram ha la faccia di tuo padre a trent’anni. Scende alla tua fermata. Conosce la strada.'],
    ['Il volto in prestito', 'Una faccia si può posare, come un cappello. Il difficile è ricordare su quale sedia.'],
    ['Quello che guarda per primo', 'Hai sempre creduto di essere davanti allo specchio. Leggi di nuovo, più piano.']] },
  cenere: { n: 'Cenere', col: '#8a5a4a', senso: 'ciò che resta a conto pagato', L: [
    ['Le dita grigie', 'Hai sfogliato una pagina bianca e i polpastrelli sono diventati grigi. Lavandoli, l’acqua resta pulita.'],
    ['Il prezzo', 'Qualunque cosa bruci lascia lo stesso peso, se si sa dove metterlo. Il libro spiega dove metterlo.'],
    ['Il camino freddo', 'Nel camino spento da anni la cenere è tiepida. Qualcuno, in un’altra casa, sta pagando per te.'],
    ['La rinuncia', 'Si può dare via una cosa così bene che non è mai stata tua. Hai provato con un nome. Non sai più quale.'],
    ['Dopo il fuoco', 'Quando tutto è dato, resta una polvere che non pesa e non si sporca. I re la cercavano. L’avevano sotto le unghie i mendicanti.']] },
  campana: { n: 'Campana', col: '#b0752a', senso: 'ciò che chiama', L: [
    ['Un rintocco in più', 'Il duomo ha battuto tredici volte. Per strada nessuno ha alzato la testa, tranne un cane.'],
    ['Il proprio nome', 'Nella folla qualcuno ha detto il tuo nome, a voce bassa. Lo ha detto come lo diceva tua madre.'],
    ['L’obbedienza', 'C’è un tono che non si discute. Lo hai usato con il gatto delle scale. È ancora seduto lì.'],
    ['Il bronzo muto', 'La campana che chiama i morti non ha battacchio. Suona perché loro ricordano il suono.'],
    ['La voce intera', 'Chi la usa una volta non ha più bisogno di parlare. Basta che apra la bocca, e le porte sentono.']] },
  filo: { n: 'Filo', col: '#a02f35', senso: 'ciò che lega', L: [
    ['Un nodo in tasca', 'In tasca hai trovato uno spago con tre nodi. Non è tuo. I nodi sono fatti come li fai tu.'],
    ['Il debito', 'Chi accetta un bicchiere d’acqua deve qualcosa. Il libro ne dà la misura, in giorni.'],
    ['La trama', 'Tiri un filo dalla manica e tre strade più in là un passante si ferma e si tocca il polso.'],
    ['La promessa', 'Una parola data nel modo giusto tiene più della corda. Non si scioglie con la morte: si tende.'],
    ['Il telaio', 'Tutti i fili vanno in un posto solo. Non c’è nessuno che tesse. È questo che fa paura.']] },
  pozzo: { n: 'Pozzo', col: '#35566b', senso: 'ciò che sta sotto', L: [
    ['Il gradino in più', 'Le scale di casa hanno ventidue gradini. Ieri sera, scendendo, ne hai contati ventitré.'],
    ['L’acqua ferma', 'Hai lasciato cadere una moneta nel pozzo del cortile. Il tonfo non è venuto. È venuta, più tardi, la moneta.'],
    ['Il fondo che sale', 'Non si scende. Si sta fermi, e il fondo si avvicina. Il libro consiglia di togliersi le scarpe.'],
    ['Il silenzio sotto', 'Sotto l’ultima cantina non c’è terra. C’è uno spazio, molto grande, dove qualcuno trattiene il fiato.'],
    ['La riva', 'In fondo a tutto c’è un’acqua senza sponda opposta. Chi la guarda capisce di averla sempre guardata.']] },
};
// Due correnti ne fanno nascere una terza, quella che sta in mezzo sulla ruota: (i+j)·4 mod 7
export const mezzo = (a, b) => CORR[(CORR.indexOf(a) + CORR.indexOf(b)) * 4 % 7];
export const coppia = (a, b) => [a, b].sort((x, y) => CORR.indexOf(x) - CORR.indexOf(y)).join('+');
export const CONFLUENZE = {
  'sale+radice': 'Semini una fava in un piatto di sale. Non cresce, ma dopo tre notti il piatto suona, appena, se lo sfiori.',
  'sale+specchio': 'Spargi il sale sullo specchio posato a terra. I granelli si muovono e disegnano qualcosa che ha fame e scende.',
  'sale+cenere': 'Il sale e la cenere, mescolati, non si separano più. Provi con le dita per un’ora. Ogni granello ne trascina un altro.',
  'sale+campana': 'Canti una nota sopra la ciotola di sale. I cristalli si dispongono in un volto. Il volto muove le labbra insieme a te.',
  'sale+filo': 'Leghi un cristallo a uno spago e lo cali nel lavandino. Lo spago finisce. Il cristallo continua a scendere.',
  'sale+pozzo': 'Getti il sale nel pozzo. Al mattino il secchio torna su pieno di polvere grigia, asciutta, ancora calda.',
  'radice+specchio': 'Metti lo specchio nella terra del vaso. Una settimana dopo la radice lo ha attraversato, e dall’altra parte è legata a qualcosa.',
  'radice+cenere': 'Concimi con la cenere. Nascono due steli uguali, foglia per foglia. Ne tagli uno, sanguinano entrambi.',
  'radice+campana': 'Suoni un campanello sopra il vaso. La pianta ascolta, poi si ritira. Al suo posto resta un foro largo come un pollice, senza fine.',
  'radice+filo': 'Leghi la radice con un filo rosso, stretta. Resiste fino a sera. Poi cede tutta insieme e diventa polvere.',
  'radice+pozzo': 'Cali una radice viva nell’acqua ferma. Quando la tiri su è bianca e dura, e non marcirà mai.',
  'specchio+cenere': 'Bruci un ritratto e ne guardi la cenere nello specchio. Al posto del volto c’è un buio che ha la profondità giusta per caderci.',
  'specchio+campana': 'Il riflesso della campana suona un attimo dopo. Fra i due rintocchi ogni fiamma della stanza si spegne, e resta il grigio.',
  'specchio+filo': 'Tendi un filo fra te e il tuo riflesso. Si copre di brina. No, non è brina: ha sapore.',
  'specchio+pozzo': 'Guardi il pozzo attraverso uno specchio. La superficie trema e dal fondo qualcuno ripete il tuo nome, corretto.',
  'cenere+campana': 'Suoni per una casa bruciata. Ciò che resta dei muri imbianca. Il pianto, asciugato, lascia sempre la stessa cosa.',
  'cenere+filo': 'Bruci un filo annodato: il nodo rimane, in piedi, fatto di cenere. Se ci parli sopra, risponde con la voce di chi lo ha stretto.',
  'cenere+pozzo': 'Versi la cenere nel pozzo del cortile. In primavera sale un germoglio bianco. Siamo in pieno inverno.',
  'campana+filo': 'Leghi la corda della campana al letto. Ogni notte tira un poco. Sotto il pavimento qualcosa si allunga verso il suono.',
  'campana+pozzo': 'Chiami nel pozzo e l’eco non torna. Torna una corda. L’altro capo lo tiene qualcuno.',
  'filo+pozzo': 'Cali un filo e il filo si tende. Sull’acqua vedi chi tira: tira anche dalla tua parte.',
};
export const OLTRE = {
  sale: 'Le due parole le sapevi già. Questa volta però ne nasce una terza che non sta sul foglio: un bianco più vecchio della carta.', radice: 'Credevi di essere al fondo della radice. Era solo il punto in cui comincia a dividersi.',
  specchio: 'Rileggi la stessa riga e il riflesso la legge al contrario. Dice un’altra cosa. Dice di più.', cenere: 'Bruci gli appunti. Quello che non brucia era ciò che cercavi.',
  campana: 'Il suono era sempre lo stesso. Sei tu che adesso senti dove comincia.', filo: 'Tiri ancora, dopo l’ultimo nodo. Viene.', pozzo: 'Il fondo era un coperchio.',
};
// scomparto «Sé»: posti fissi
export const SE = ['mani', 'testa', 'cuore', 'denaro', 'malanno', 'disp', 'fasc', 'sosp'];
const C = {
  mani: ['Mani', 'se', 'forza', 'Due mani sane. Portano pesi, cuciono, scavano. Tremano quando non dormi.', ['officina', 'mani', '#b98a5e']],
  testa: ['Testa', 'se', 'forza', 'Quello che sai fare con carta e lume. La sera pesa più delle gambe.', ['studio', 'testa', '#8f7a9e']],
  cuore: ['Cuore', 'se', 'forza', 'Il coraggio, la voglia, la voce che non trema. Senza, non si convince nessuno e non si sogna niente.', ['finestra', 'cuore', '#a8433f']],
  denaro: ['Denaro', 'se', 'soldi', 'Biglietti piegati in quattro. Ogni settimana uno se ne va per la stanza, la minestra, l’olio del lume.', ['tavolo', 'denaro', '#c09a3e']],
  malanno: ['Malanno', 'se', 'male', 'Febbre, tosse, una mano fasciata. Da solo non passa. Con tre addosso non ci si rialza.', ['corsia', 'malanno', '#6f8a5a']],
  disp: ['Disperazione', 'se', 'male', 'La sera la stanza è troppo piccola, e nessuna strada porta altrove. Col tempo passa. Tre insieme, no.', ['ponte', 'disp', '#4d6078']],
  fasc: ['Fascinazione', 'se', 'male', 'Una cosa bella vista con la coda dell’occhio. Non mangi, guardi. Col tempo si spegne, se glielo permetti.', ['raggi', 'fasc', '#b98a3a']],
  sosp: ['Sospetto', 'se', 'male', 'Una tenda che si muove, il portiere che non saluta. Col tempo dimenticano. Chi raccoglie prove non dimentica.', ['portici', 'sosp', '#7a5a4a']],
  // lingue
  latino: ['Il latino', 'cose', 'lingua', 'Verbi come porte ben oliate. Molti libri che contano si sono nascosti qui.', ['studio', 'latino', '#8a5a4a']],
  greco: ['Il greco', 'cose', 'lingua', 'Il professore lo pronuncia come se qualcuno potesse sentire. Forse per questo abbassa la voce.', ['studio', 'greco', '#4b5f9e']],
  copto: ['Il copto', 'cose', 'lingua', 'La lingua di chi andò a vivere nel deserto per non rispondere. Don Eusebio la insegna di notte.', ['cripta', 'copto', '#b0752a']],
  bassa: ['La lingua bassa', 'cose', 'lingua', 'Nessuno la parla da svegli. Ha una sola parola per dire «sotto», «prima» e «mia».', ['cisterna', 'bassa', '#35566b']],
  // strumenti
  lanterna: ['Lanterna cieca', 'cose', 'strumento', 'Fa luce solo dove vuoi. Contro il buio basta. Contro ciò che abita il buio, di solito.', ['cantina', 'lantern-flame', '#d29a3a'], { ab: 'nervi' }],
  corda: ['Corda da fune', 'cose', 'strumento', 'Quaranta braccia di canapa. Il cordaio non ha chiesto per che cosa.', ['cantina', 'corda', '#a07a48'], { ab: 'forza' }],
  grimaldelli: ['Grimaldelli', 'cose', 'strumento', 'Sette ferri in un panno unto. Chi li ha fatti conosceva la timidezza delle serrature.', ['cantina', 'key', '#7f8790'], { ab: 'mano' }],
  lasciapassare: ['Carte timbrate', 'cose', 'strumento', 'Un permesso della Regia Prefettura. Il timbro è vero, la firma quasi.', ['tavolo', 'carte', '#8a5a4a'], { ab: 'lingua' }],
  // cose da consumare
  cera: ['Cera nera', 'cose', 'ingr', 'Un pane di cera annerita col fumo. Tiene l’impronta di qualunque cosa, anche del fiato.', ['mercato', 'cera', '#3c3a38']],
  incenso: ['Incenso', 'cose', 'ingr', 'Grani presi da una sacrestia. Sanno di resina e di domenica.', ['chiesa', 'incenso', '#c09a3e']],
  vino: ['Vino di vecchia', 'cose', 'ingr', 'Scuro, col fondo. Si beve in piedi, in silenzio, dallo stesso bicchiere.', ['cantina', 'wine-bottle', '#7a2f3a']],
  erbe: ['Erbe amare', 'cose', 'ingr', 'Raccolte prima dell’alba, da chi sa quali non toccare. Curano, quasi tutte.', ['orto', 'herbs-bundle', '#55752f']],
  laudano: ['Laudano', 'cose', 'ingr', 'Una boccetta col contagocce. Dieci gocce e il pensiero si siede. Venti, e si sdraia.', ['corsia', 'poison-bottle', '#7a4a3a']],
  ossa: ['Ossa minute', 'cose', 'ingr', 'Falangi, forse. Asciutte e leggere. Nel sacchetto non fanno rumore, e dovrebbero.', ['cimitero', 'ossa', '#cfc4a4']],
  capelli: ['Una ciocca', 'cose', 'ingr', 'Capelli legati con un filo. Chi li ha persi non se n’è accorto. O sì, e non sa spiegarlo.', ['tavolo', 'capelli', '#6b4a30']],
  chiodi: ['Chiodi di bara', 'cose', 'ingr', 'Quattro, storti. Hanno tenuto chiuso qualcosa per ottant’anni.', ['cimitero', 'chiodi', '#6f6a66']],
  acqua: ['Acqua ferma', 'cose', 'ingr', 'Presa in sogno, in una boccetta che al risveglio era piena. Non bagna.', ['cisterna', 'acqua', '#35566b']],
  nerofumo: ['Nero di fumo', 'cose', 'ingr', 'Raschiato dalla stufa di sotto. Se ci scrivi, la scritta si legge il giorno prima.', ['stufa', 'nerofumo', '#3a3634']],
  // reliquie: servono alle opere
  salevivo: ['Il sale che si muove', 'cose', 'reliquia', 'Un blocco grosso come un pugno. Di notte cambia posto nella stanza, sempre più vicino a dove dormi.', ['salina', 'salevivo', '#8fb0ba']],
  batacchio: ['Il battacchio', 'cose', 'reliquia', 'La lingua di una campana rifusa. Pesa come un bambino. A tenerlo in braccio, si calma.', ['campanile', 'ringing-bell', '#b0752a']],
  secchio: ['Il secchio dei Frati', 'cose', 'reliquia', 'Legno nero, mai asciutto. Dentro, per quanto lo rovesci, resta sempre l’ultimo dito d’acqua.', ['pozzoluogo', 'secchio', '#35566b']],
  semenero: ['Il seme nero', 'cose', 'reliquia', 'Era nella mano chiusa di un’ospite dell’ospizio, da trent’anni. È tiepido.', ['orto', 'semenero', '#33402a']],
  maschera: ['La maschera del suggeritore', 'cose', 'reliquia', 'Senza buchi per gli occhi. Chi la indossa non sbaglia una battuta.', ['teatro', 'domino-mask', '#4b5f9e']],
  spola: ['La spola d’osso', 'cose', 'reliquia', 'Dalla filanda. Il filo che ci è rimasto non finisce: hai provato per un’ora.', ['filanda', 'spola', '#a02f35']],
  urna: ['L’urna sigillata', 'cose', 'reliquia', 'Porta un nome, una data di nascita e nessun’altra data. Il nome non è inciso: è in rilievo.', ['fornace', 'urna', '#8a5a4a']],
  // oggetti della storia
  lettera: ['La lettera del notaio', 'cose', 'carta', 'Bollo listato a lutto. «Studio Crespi, Marezzo. Successione Vanta.» Non conoscevi nessun Vanta. Va aperta con calma, a un tavolo.', ['tavolo', 'envelope', '#8a5a4a']],
  argenti: ['Gli argenti', 'cose', 'mobile', 'Dodici posate con lo stemma di famiglia. Undici: una non si trova dal funerale.', ['salone', 'argenti', '#9aa0a6']],
  quadro: ['Il ritratto del nonno', 'cose', 'mobile', 'Ha gli occhi rivolti verso la porta dello studio. Li aveva così anche prima?', ['salone', 'quadro', '#7a5a3a']],
  pianoforte: ['Il pianoforte', 'cose', 'mobile', 'Scordato, tranne un tasto. Quel tasto suona anche quando il coperchio è chiuso.', ['salone', 'pianoforte', '#3a2a20']],
  // voti e opere
  voto_r: ['Il voto: restare', 'cose', 'voto', 'Lo hai detto ad alta voce e il lume si è alzato: non vuoi finire. Servono il Sale fino al quarto grado, qualcosa che venga dalla salina e una persona iniziata che regga il bacile.', ['salina', 'sands-of-time', '#5d7f8c']],
  voto_c: ['Il voto: richiamare', 'cose', 'voto', 'Ersilia ha lasciato il libro a te, e un motivo c’è. Vuoi chiederglielo. Servono la Campana fino al quarto grado, la lingua di una campana e una persona iniziata che tenga la porta.', ['campanile', 'ringing-bell', '#b0752a']],
  voto_s: ['Il voto: sapere', 'cose', 'voto', 'Che cosa c’è in fondo? Lo hai promesso alla scala, e la scala ha risposto con un gradino. Servono il Pozzo fino al quarto grado, il secchio che non si asciuga e una persona iniziata che resti in cima.', ['pozzoluogo', 'stairs', '#35566b']],
  op_r: ['L’opera del Sale, a metà', 'cose', 'opera', 'Il corpo si è fermato di qualche passo. Il polso batte quattro volte al minuto. Puoi accontentarti, e chiudere con il Cuore. Oppure andare oltre: Sale al quinto grado, Radice al quarto, il seme nero.', ['salina', 'salevivo', '#5d7f8c']],
  op_c: ['L’opera della Campana, a metà', 'cose', 'opera', 'Dietro la porta c’è un respiro. Puoi accontentarti di parlarle attraverso il legno, e chiudere con il Cuore. Oppure aprirle: Campana al quinto grado, Filo al quarto, la spola d’osso.', ['campanile', 'wooden-door', '#b0752a']],
  op_s: ['L’opera del Pozzo, a metà', 'cose', 'opera', 'Hai visto l’ultimo gradino. Puoi accontentarti di ciò che hai letto sul muro, e chiudere con il Cuore. Oppure scendere: in sogno, dal portone di sotto, col Pozzo al quinto grado e lo Specchio al quarto.', ['pozzoluogo', 'stairs', '#35566b']],
  // riti
  r_lavacro: ['Rito del lavacro', 'cose', 'rito', 'Per togliersi di dosso ciò che ha attecchito. Vuole il Sale al secondo grado e acqua che non bagna.', ['lavatoio', 'bacile', '#5d7f8c']],
  r_innesto: ['Rito dell’innesto', 'cose', 'rito', 'Un taglio, un germoglio, una benda. Vuole la Radice al terzo grado ed erbe amare. Le mani ringraziano.', ['orto', 'plant-seed', '#55752f']],
  r_doppio: ['Rito del somigliante', 'cose', 'rito', 'Mandare un altro al posto proprio. Vuole lo Specchio al terzo grado e una ciocca di capelli.', ['specchi', 'mirror-mirror', '#4b5f9e']],
  r_rogo: ['Rito del rogo', 'cose', 'rito', 'Si dà al fuoco un libro già letto, e il fuoco si prende anche il resto. Vuole la Cenere al secondo grado.', ['stufa', 'campfire', '#8a5a4a']],
  r_richiamo: ['Rito del richiamo', 'cose', 'rito', 'Qualcuno verrà. Il nome lo sceglie la corrente che usi, almeno al terzo grado. L’incenso gli mostra la strada.', ['chiesa', 'soglia', '#b0752a']],
  r_nodo: ['Rito del nodo', 'cose', 'rito', 'Tre giri attorno al polso di chi ti segue. Vuole il Filo al terzo grado e una ciocca. Dopo, nessuno tradisce. Nessuno se ne va.', ['filanda', 'crossed-chains', '#a02f35']],
  r_scandaglio: ['Rito dello scandaglio', 'cose', 'rito', 'Si cola la cera nell’acqua e si legge la forma. Vuole il Pozzo al terzo grado. Mostra ciò che aspetta nei luoghi, prima di andarci.', ['cisterna', 'well', '#35566b']],
  r_bicchiere: ['Rito del bicchiere', 'cose', 'rito', 'Lo stesso bicchiere passa di mano in mano. Fa di chi ti segue una persona iniziata: vuole il vino e la sua corrente, al terzo grado.', ['cantina', 'jeweled-chalice', '#c09a3e']],
};
// libri: [nome, corrente, grado, lingua, testo, prima lettura, dono]
export const LIBRI = {
  nero: ['Il libro di Ersilia', null, 0, 'it', 'Senza titolo e senza autore. A margine, a matita, una mano minuta ha discusso con ogni pagina per quarant’anni.', '', null],
  l_sale2: ['Del conservare le carni', 'sale', 2, 'it', 'Manuale per salumieri, 1861. Dal capitolo nono in poi non parla più di maiali.', 'Le dosi sono precise. Alla voce «durata» l’autore ha scritto: finché lo si chiama per nome.', 'r_lavacro'],
  l_sale3: ['Processo alla salinara', 'sale', 3, 'la', 'Atti del 1612. L’accusata aveva cento e quattro anni e ne dimostrava trenta. Non negò.', 'La condannarono al rogo. Il verbale annota che la legna si spense undici volte.', null],
  l_sale4: ['Sul sale', 'sale', 4, 'gr', 'Un rotolo rigido, bianco sui bordi. Va letto alla svelta: le dita si asciugano.', 'La vita, scrive, è una cosa bagnata. Poi spiega come si toglie l’acqua e si tiene il resto.', null],
  l_radice2: ['Erbario di donna Placida', 'radice', 2, 'it', 'Tavole a colori di erbe comuni. Le ultime sei non crescono in nessun paese.', 'Fra le pagine c’è una foglia. È attaccata alla carta con un gambo, e il gambo entra nella rilegatura.', 'r_innesto'],
  l_radice3: ['Quaderno di una levatrice', 'radice', 3, 'it', 'Quarantun parti in un paese di collina. Le madri stanno bene. Dei bambini si dice solo il peso.', 'I pesi crescono di anno in anno. Dopo il trentesimo, la levatrice smette di scrivere «bambino».', null],
  l_radice4: ['Le Radicate', 'radice', 4, 'gr', 'Vite di nove donne che si fecero seppellire in piedi, sorridendo. Con istruzioni.', 'La nona racconta da sola la propria storia. Il quaderno è più recente di lei di duemila anni.', null],
  l_specchio2: ['Il gabinetto delle illusioni', 'specchio', 2, 'it', 'Catalogo di un baraccone di fiera. Ogni trucco è spiegato, tranne quello a pagina dodici.', 'A pagina dodici c’è una stanza disegnata. È la tua. Il disegnatore ha messo qualcuno seduto sul letto.', 'r_doppio'],
  l_specchio3: ['Specchi ustori', 'specchio', 3, 'la', 'Trattato di ottica. Le figure sono esatte. Le ombre, no: vanno tutte dalla stessa parte sbagliata.', 'Seguendo i calcoli, la luce arriva prima di partire. L’errore non si trova. Non c’è.', null],
  l_specchio4: ['Cento risvegli', 'specchio', 4, 'gr', 'Un uomo racconta cento mattine. È sempre la stessa, e ogni volta manca una persona.', 'Alla centesima manca lui. Il racconto continua, senza cambiare voce.', null],
  l_cenere2: ['Registro delle cremazioni', 'cenere', 2, 'it', 'Comune di Marezzo, 1884. Nomi, pesi, firme. Un nome torna ogni sette anni.', 'Il peso è sempre lo stesso, al grammo. Alla firma del ritiro c’è la stessa calligrafia.', 'r_rogo'],
  l_cenere3: ['Cenere di sette case', 'cenere', 3, 'la', 'Una famiglia brucia le proprie case, una per generazione, e ogni volta è più ricca.', 'L’ultima casa è descritta così bene che sapresti arrivarci. È in piedi. Ci abita qualcuno che conosci.', null],
  l_cenere4: ['L’ultimo camino', 'cenere', 4, 'co', 'Detti di un eremita che diede via tutto, compresa l’ombra. Il copista ne disegna una, accanto, vuota.', 'Il detto più breve: «Mi chiesero che cosa restava. Mostrai loro chi lo chiedeva».', null],
  l_campana2: ['Calendario dei suonatori', 'campana', 2, 'it', 'Quando suonare, per chi e quanto. Per alcuni defunti c’è scritto: non suonare mai.', 'I defunti da non suonare hanno tutti un numero di porta. Le porte sono sotto il livello della strada.', 'r_richiamo'],
  l_campana3: ['I nomi delle campane', 'campana', 3, 'la', 'Ogni campana ha un nome di battesimo e uno che il fonditore tace. Qui ci sono i secondi.', 'Ne leggi uno sottovoce. Al duomo, a quest’ora, non dovrebbe suonare niente.', null],
  l_campana4: ['Omelie per chi non risponde', 'campana', 4, 'co', 'Dodici prediche pronunciate in una chiesa senza vivi. Il predicatore annota gli applausi.', 'La tredicesima predica è bianca. In fondo al foglio: «Qui parlarono loro».', null],
  l_filo2: ['Il nodo del pescatore', 'filo', 2, 'it', 'Quarantotto nodi illustrati. Il quarantanovesimo va fatto senza corda.', 'Ci provi, a mani vuote, come dice la figura. Per tutto il giorno non riesci ad allontanarti da quella sedia.', 'r_nodo'],
  l_filo3: ['Atti del notaio Crespi', 'filo', 3, 'la', 'Contratti di compravendita. Le parti contraenti non hanno domicilio. L’oggetto è sempre «come convenuto».', 'Una delle firme è di Ersilia Vanta. La controparte ha firmato con un’impronta. Le dita sono sei.', null],
  l_filo4: ['Il libro dei debiti', 'filo', 4, 'ba', 'Un registro cucito con capelli. In ogni pagina un nome, una somma, una data che deve venire.', 'La somma accanto al tuo nome è piccola. Non è in denaro.', null],
  l_pozzo2: ['Mappa dei pozzi di Marezzo', 'pozzo', 2, 'it', 'Centododici pozzi, con le profondità. In sette casi il geometra ha scritto solo: basta.', 'Unendo i sette punti con la matita viene una scala, vista dall’alto.', 'r_scandaglio'],
  l_pozzo3: ['Lettere di un palombaro', 'pozzo', 3, 'it', 'Scritte alla moglie da un porto del nord. Le ultime sono asciutte, ma l’inchiostro è colato verso l’alto.', '«Oggi ho toccato il fondo e il fondo mi ha stretto la mano. Non preoccuparti. Era gentile.»', null],
  l_pozzo4: ['Discesa', 'pozzo', 4, 'ba', 'Una sola frase lunga trecento pagine. Non ha un inizio: chi la apre ci si trova dentro.', 'A metà smetti di girare le pagine. Continuano da sole, piano, per non svegliarti.', null],
};
export const LINGUE = { la: 'latino', gr: 'greco', co: 'copto', ba: 'bassa' };
const FIG = { sale: 'stone-block', radice: 'plant-seed', specchio: 'mirror-mirror', cenere: 'flame', campana: 'ringing-bell', filo: 'sewing-needle', pozzo: 'well' };
for (const [k, [n, c, q, l, t]] of Object.entries(LIBRI)) C[k] = [n, 'cose', 'libro', t, ['libro', FIG[c] || 'all-seeing-eye', c ? CORRENTI[c].col : '#2a2420'], { cor: c, q, lin: l }];
// luoghi delle spedizioni: ostacoli, che cosa si trova
// ostacolo: [genere, nome, testo se passa, testo se ferma]  genere: lingua mano forza nervi oppure una corrente con il grado
export const LUOGHI = {
  cimitero: { n: 'Il cimitero vecchio', cor: 'cenere', t: 'San Rocco, chiuso dal ’71. Il cancello ha il lucchetto dalla parte di dentro.', bg: 'cimitero', o: [['mano', 'Il lucchetto di dentro', 'Una mano fra le sbarre, tre giri, e il cancello si arrende.', 'Il lucchetto stride così forte che si accende una finestra.'], ['nervi', 'Le fosse aperte', 'Fra le fosse aperte si cammina guardando avanti, contando i passi.', 'Qualcuno ha visto una fossa con dentro un lume acceso. È corso via, e non ha più voluto parlarne.']], d: ['l_cenere3', 'ossa', 'chiodi'], fatto: 'Dietro la cappella dei Vanta c’è una nicchia senza nome. Dentro, avvolto nella tela cerata, un libro. Chi lo ha messo lì ha lasciato anche i guanti.' },
  cisterna: { n: 'La cisterna sotto il mercato', cor: 'pozzo', t: 'Una botola fra il banco del pesce e quello dei fiori. L’acqua là sotto non ha odore.', bg: 'cisterna', o: [['forza', 'La botola murata', 'La pietra si alza. L’aria che esce è più calda del previsto.', 'La pietra si muove di un dito e ricade. Su quel dito c’era una mano.'], ['nervi', 'Le colonne nel buio', 'Quaranta colonne. All’andata. Al ritorno sono quarantuno, e nessuno si volta.', 'La luce si abbassa da sola. Nessuno aspetta di sapere perché.']], d: ['l_pozzo3', 'acqua', 'denaro'], fatto: 'Su un gradino all’asciutto c’è una cassetta da palombaro, col lucchetto aperto. Le lettere sono ordinate per data. L’ultima è di domani.' },
  villa: { n: 'Villa Arnaldi', cor: 'specchio', t: 'Persiane chiuse, giardino in ordine. Nessuno ha mai visto il giardiniere.', bg: 'villa', o: [['lingua', 'Il custode', 'Il custode ascolta, annuisce, e tiene la porta con troppa cortesia.', 'Il custode chiede i nomi e li scrive. Poi chiede quelli veri.'], ['mano', 'Lo studio chiuso', 'La serratura è nuova, la porta vecchia. Cede la porta.', 'Il ferro si spezza nella toppa. Dall’altra parte qualcuno ringrazia.'], ['specchio:2', 'La galleria degli specchi', 'Nella galleria camminate in tanti. Ne escono quanti ne erano entrati: lo hai controllato.', 'Nella galleria qualcuno saluta il proprio riflesso, e il riflesso non saluta.']], d: ['l_specchio3', 'capelli', 'denaro'], fatto: 'Nel cassetto dello studio, sotto le fatture del vetraio, un trattato di ottica annotato da tre mani diverse. Le tre mani sono della stessa persona.' },
  salina: { n: 'La salina abbandonata', cor: 'sale', t: 'Vasche bianche in mezzo ai campi, lontane da qualsiasi mare. Nessuno sa chi portasse l’acqua.', bg: 'salina', o: [['forza', 'La paratia', 'La paratia cede e l’aria punge gli occhi.', 'La ruota non gira. Le mani, tolte dal ferro, sono spaccate.'], ['sale:3', 'Chi sta seduto nelle vasche', 'Passate accanto alle figure sedute. Dite piano la parola giusta. Una vi fa posto.', 'Una delle figure sedute apre gli occhi. Tanto basta.']], d: ['salevivo', 'l_sale3'], fatto: 'Nell’ultima vasca il sale si è raccolto in un blocco solo. Quando lo sollevi, sospira.' },
  campanile: { n: 'Il campanile di San Vito', cor: 'campana', t: 'La chiesa è crollata, il campanile no. Da trent’anni è senza campane, e il parroco non lo racconta volentieri.', bg: 'campanile', o: [['lingua', 'Il parroco', 'Il parroco cede le chiavi e si raccomanda: in cima, non contate.', 'Il parroco vi benedice, chiude la porta e manda un ragazzo in questura.'], ['forza', 'La scala marcia', 'Un gradino su tre manca. Gli altri reggono, a uno a uno.', 'La scala viene giù con un rumore di denti.'], ['campana:3', 'Il suono senza campana', 'In cima il suono c’è ancora. Gli rispondi con il suo nome e ti lascia passare.', 'Il suono arriva dal vuoto fra le travi, e chi lo sente scende i gradini tutti insieme.']], d: ['batacchio', 'l_campana3'], fatto: 'Appeso alla trave, avvolto negli stracci come un neonato, c’è il battacchio. Le campane le hanno fuse. Lui, no.' },
  pozzoluogo: { n: 'Il pozzo dei Frati', cor: 'pozzo', t: 'Un convento vuoto e un pozzo coperto da una lastra. Sulla lastra, dodici croci e un catenaccio.', bg: 'pozzoluogo', o: [['mano', 'Il catenaccio', 'Il catenaccio è freddo e docile.', 'Il catenaccio scatta all’indietro, da solo, e si porta via un’unghia.'], ['forza', 'La lastra', 'La lastra scivola. Sotto, il buio ha un orlo netto.', 'La lastra non si muove. Da sotto, qualcuno sta tirando.'], ['pozzo:3', 'La voce dal fondo', 'Dal fondo una voce chiede chi sei. Rispondi col silenzio giusto.', 'Dal fondo una voce dice un numero. Il giorno dopo il numero è più basso.']], d: ['secchio', 'erbe'], fatto: 'La corda è marcita da un secolo, ma il secchio è lì, sul bordo interno, come se qualcuno l’avesse appena posato.' },
  ospizio: { n: 'L’ospizio sul fiume', cor: 'radice', t: 'Quaranta letti, quaranta ricoverati, nessun decesso dal 1870. La direzione ne è fiera.', bg: 'corsia', o: [['lingua', 'La suora di guardia', 'La suora controlla le carte, e più ancora le scarpe. Poi vi fa entrare.', 'La suora suona la campanella. Arrivano in quattro, in ciabatte, senza fretta.'], ['radice:3', 'I letti in fondo', 'I ricoverati in fondo sono cresciuti dentro i materassi. Li saluti come si deve.', 'Un ricoverato afferra un polso. Le sue dita entrano come in terra morbida.']], d: ['semenero', 'erbe', 'laudano'], fatto: 'La donna del letto quaranta ti apre la mano, dito per dito. «Finalmente», dice, e finalmente muore. Nel palmo c’è un seme.' },
  seminario: { n: 'La biblioteca del seminario', cor: 'sale', t: 'Ventimila volumi e un armadio di ferro. Il catalogo tace sull’armadio.', bg: 'biblioteca', o: [['lingua', 'Il bibliotecario', 'Il bibliotecario legge la richiesta, impallidisce, e indica l’ala nord.', 'Il bibliotecario fa ripetere il titolo tre volte. Lo sta imparando a memoria.'], ['mano', 'L’armadio di ferro', 'Sette mandate. L’ultima gira al contrario.', 'L’armadio si apre su un secondo armadio. Dentro squilla un campanello.']], d: ['l_radice4', 'l_specchio4', 'l_sale4'], fatto: 'I libri dell’armadio sono incatenati fra loro, come galeotti. Ne prendi quanti ne puoi nascondere. Gli altri, giurano le catene, tacciono.' },
  fornace: { n: 'La fornace spenta', cor: 'cenere', t: 'Hanno chiuso l’inverno in cui i mattoni uscivano con dentro i denti. La ciminiera è ancora tiepida.', bg: 'fornace', o: [['nervi', 'Il ventre del forno', 'Dentro il forno si va carponi. Il buio sa di pane.', 'Qualcuno, nel forno, ha chiuso lo sportello. Da dentro.'], ['cenere:3', 'La polvere in piedi', 'La cenere sta in piedi, nella forma di chi era. Le offri qualcosa, e si siede.', 'La cenere in piedi fa un passo. Avete lasciato lì una giacca, e la voglia di parlarne.']], d: ['urna', 'nerofumo', 'l_filo3'], fatto: 'In fondo al forno, su uno scaffale pulito, una fila di urne. Una sola è sigillata con la ceralacca rossa dei Vanta.' },
  teatro: { n: 'Il teatro bruciato', cor: 'specchio', t: 'Bruciò durante l’ultimo atto. Gli attori finirono la scena.', bg: 'teatro', o: [['forza', 'La galleria crollata', 'Le travi si spostano. Sotto, le poltrone sono intatte e tutte abbassate.', 'La galleria fa cadere ancora qualcosa. Qualcuno, molto in basso, applaude.'], ['nervi', 'La platea', 'La platea è piena di posti vuoti che guardano. Si passa senza inchinarsi.', 'Un colpo di tosse dalla platea. Nessuno di voi ha tossito.']], d: ['maschera', 'cera', 'l_campana4'], fatto: 'Nella buca del suggeritore c’è una maschera senza occhi e un copione. L’ultima scena siete voi che entrate.' },
  filanda: { n: 'La filanda Brusati', cor: 'filo', t: 'Trecento telai fermi dal grande sciopero. Di notte, dicono, uno lavora.', bg: 'filanda', o: [['lingua', 'Il guardiano notturno', 'Il guardiano vuole soltanto parlare con qualcuno. Lo lasciate parlare.', 'Il guardiano ha un cane, un fischietto e molta solitudine.'], ['filo:3', 'Il telaio che lavora', 'Il telaio si ferma quando gli dite il nome della filatrice. Riparte appena siete passati.', 'Il telaio che lavora ha preso una manica. Non si è fermato alla manica.']], d: ['spola', 'capelli', 'l_filo4'], fatto: 'La tela sul telaio è lunga ottanta metri e raffigura una città. A guardarla da vicino si riconoscono le strade. Prendi la spola. La tela, da lì, resta bianca.' },
  lazzaretto: { n: 'L’isola del lazzaretto', cor: 'radice', t: 'In mezzo al Serano, dove il fiume si allarga. Ci portavano gli appestati. Qualcuno ci porta ancora del pane.', bg: 'isola', o: [['forza', 'La corrente', 'I remi tengono. L’acqua, attorno all’isola, va al contrario.', 'La barca gira su sé stessa e il fiume la restituisce, vuota a metà.'], ['nervi', 'I portici dei malati', 'Dai portici arriva odore di pane fresco. Nessuno chiede chi lo cuoce.', 'Qualcuno ha apparecchiato. I posti sono giusti. I bicchieri portano i vostri nomi.'], ['mano', 'La farmacia sbarrata', 'La farmacia si apre con una spallata gentile.', 'Lo stipite cede e gli scaffali cadono. Il vetro sa di mandorle.']], d: ['l_cenere4', 'l_pozzo4', 'laudano'], fatto: 'Nella farmacia i vasi sono pieni e le etichette recenti. Dietro l’ultimo c’è una cassetta di libri tenuti al sicuro dall’umido, da anni, da qualcuno che oggi non si è mostrato.' },
};
export const GENERI = { lingua: ['Sorveglianza', 'serve chi sa parlare, o carte in regola', 'conversation'], mano: ['Serratura', 'servono dita esperte, o grimaldelli', 'padlock'], forza: ['Peso e strapiombo', 'serve forza, o una corda', 'biceps'], nervi: ['Buio', 'serve sangue freddo, o una lanterna', 'candle-light'] };
for (const [k, l] of Object.entries(LUOGHI)) C[k] = [l.n, 'luoghi', 'luogo', l.t, [l.bg, null, CORRENTI[l.cor].col], { cor: l.cor }];
// stanze del sogno: la scala di casa, di notte, scende più del dovuto
// ch: corrente che apre (con il grado) · q: fino a che grado insegna · v: stanze vicine · d: dono la prima volta
export const STANZE = {
  s_pianerottolo: { n: 'Il pianerottolo', x: 1, y: 0, ch: null, t: 'È quello di casa tua, ma la porta di fronte è socchiusa e la scala continua a scendere.', v: ['s_lavatoio', 's_stufa', 's_orto'], bg: 'pianerottolo' },
  s_lavatoio: { n: 'Il lavatoio', x: 0, y: 1, ch: ['sale', 1], q: 2, d: 'acqua', t: 'Vasche di pietra, lenzuola stese. Dietro ogni lenzuolo c’è la forma di chi ci ha dormito.', v: ['s_cisterna', 's_fili'], bg: 'lavatoio', f: 'Strizzi un lenzuolo con qualcuno che sta dall’altra parte. L’acqua che cade è bianca. Quando avete finito, lui piega il suo e se ne va con la tua stanchezza.' },
  s_orto: { n: 'L’orto murato', x: 1, y: 1, ch: ['radice', 1], q: 2, d: 'erbe', t: 'Un orto senza cielo. Le piante crescono verso la terra, e i frutti sono dalla parte di sotto.', v: ['s_specchi', 's_appello'], bg: 'orto', f: 'Scavi con le mani e trovi un frutto. È caldo e batte. Lo ricopri. Sotto le unghie, al mattino, c’è terra scura.' },
  s_stufa: { n: 'La sala della stufa', x: 2, y: 1, ch: ['cenere', 1], q: 2, d: 'nerofumo', t: 'Una stufa di maiolica grande come una cappella. Ci buttano sedie, lettere, un pianoforte.', v: ['s_appello', 's_fili'], bg: 'stufa', f: 'Il fuochista ti chiede che cosa hai portato. Frughi in tasca e gli dai un ricordo d’estate. Brucia bene. Lui ti fa scaldare le mani.' },
  s_specchi: { n: 'Il corridoio degli specchi', x: 0, y: 2, ch: ['specchio', 1], q: 2, d: 'capelli', t: 'Un corridoio di armadi con lo specchio. Uno solo è aperto, e ci sono i tuoi vestiti di quando avevi sette anni.', v: ['s_archivio'], bg: 'specchi', f: 'Percorri il corridoio fino in fondo. Quello che ti viene incontro si scansa per primo. È più educato di te, e zoppica un poco.' },
  s_appello: { n: 'La sala dell’appello', x: 1, y: 2, ch: ['campana', 1], q: 2, d: 'incenso', t: 'Banchi di scuola, finestre murate. Una voce legge nomi da un registro. Qualcuno risponde sempre.', v: ['s_ersilia'], bg: 'appello', f: 'Quando arriva il tuo nome non rispondi. La voce aspetta. Tutti i banchi si voltano. Dici «presente», e la parola resta nell’aria come fiato.' },
  s_fili: { n: 'La stanza dei fili', x: 2, y: 2, ch: ['filo', 1], q: 2, d: 'cera', t: 'Fili rossi da una parete all’altra, ad altezza di collo. In mezzo c’è una sedia, con un cuscino.', v: ['s_archivio', 's_ersilia'], bg: 'fili', f: 'Passi sotto, sopra, di lato. L’ultimo filo lo sfiori. In una stanza lontanissima qualcuno smette di cucire e ascolta.' },
  s_cisterna: { n: 'La stanza allagata', x: 0, y: 3, ch: ['pozzo', 1], q: 2, d: 'acqua', t: 'Un salotto sommerso fino ai braccioli. Il lume è acceso sott’acqua e non si spegne.', v: ['s_portone'], bg: 'allagata', f: 'Ti siedi in poltrona, con l’acqua al petto. Di fronte c’è un’altra poltrona. Dopo un poco, l’acqua si sposta per far sedere qualcuno.' },
  s_archivio: { n: 'L’archivio', x: 1, y: 3, ch: ['filo', 3], q: 4, d: null, t: 'Cassetti fino al soffitto. Su ognuno un cognome e due date. La seconda, spesso, è scritta a matita.', v: ['s_portone'], bg: 'archivio', f: 'Apri il cassetto col tuo cognome. È pieno di biglietti del tram mai presi. L’archivista te ne fa scegliere uno. «Questo», dice, «le serve ancora».' },
  s_ersilia: { n: 'La camera di Ersilia', x: 2, y: 3, ch: ['campana', 3], q: 4, d: 'vino', t: 'Un letto rifatto, occhiali sul comodino, un bicchiere con il segno del rossetto. Il rossetto è fresco.', v: ['s_portone'], bg: 'camera', f: 'Sulla poltrona c’è uno scialle, e lo scialle si alza e si abbassa. «Leggi troppo in fretta», dice una voce di vecchia. «Ricomincia dal margine.»' },
  s_portone: { n: 'Il portone di sotto', x: 1, y: 4, ch: ['pozzo', 3], q: 4, d: null, t: 'Il portone di casa, ma in fondo alla scala invece che in cima. Da sotto la fessura entra una luce d’acqua.', v: ['s_riva'], bg: 'portone', f: 'Posi la mano sul legno. Dall’altra parte qualcuno posa la sua, alla stessa altezza. Restate così finché il lume finisce l’olio.' },
  s_riva: { n: 'La riva', x: 1, y: 5, ch: ['pozzo', 4], q: 4, d: 'acqua', t: 'Una riva di ghiaia nera. Non c’è altra sponda. La barca è già in acqua.', v: [], bg: 'riva', f: 'Raccogli un sasso e lo lanci. Lo senti cadere dietro di te. La riva, allora, non è una riva: è un bordo, e corre tutto intorno.' },
};
for (const [k, l] of Object.entries(STANZE)) C[k] = [l.n, 'luoghi', 'stanza', l.t, [l.bg, null, l.ch ? CORRENTI[l.ch[0]].col : '#c09a3e'], { cor: l.ch?.[0] }];
export const CARTE = {}; for (const [k, [n, g, a, t, v, x]] of Object.entries(C)) CARTE[k] = { id: k, n, g, a: a.split(' '), t, v, ...x };
for (const k of CORR) CARTE[k] = { id: k, n: CORRENTI[k].n, g: 'sapere', a: ['corrente'], cor: k, t: '', v: ['corrente', null, CORRENTI[k].col] };
// una curiosità, un consumo, un arrivo: quanto durano le pressioni, in secondi
export const DURA = { disp: 180, fasc: 180, sosp: 170 };
export const NOMI_VERBI = { lavorare: 'Lavorare', studiare: 'Studiare', sognare: 'Sognare', parlare: 'Parlare', esplorare: 'Esplorare', celebrare: 'Celebrare', comandare: 'Comandare' };
export const VERBI = Object.keys(NOMI_VERBI);
export const VOCE = {
  lavorare: 'Il calamaio e il registro. Qui si guadagna. Prova le mani, la testa, anche un cattivo pensiero.',
  studiare: 'Il leggio e la lente. Si leggono lettere e libri, si accostano due saperi e si guarda che cosa nasce.',
  sognare: 'Una candela corta e un cuscino. Si dorme per guarire, per dimenticare, e per scendere.',
  parlare: 'Il campanello dell’ingresso. Le persone, il denaro, una confidenza: qualcuno aprirà.',
  esplorare: 'La pianta della città. Il cuore trova persone, le mani luoghi, la testa libri, il denaro merci.',
  celebrare: 'Il bacile e il gesso. Un rito, la sua corrente, ciò che consuma. Chi sbaglia paga lo stesso.',
  comandare: 'Il sigillo della loggia. Chi ti segue va dove lo mandi: a guadagnare, a guardare, a rubare.',
};
