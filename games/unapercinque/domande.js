// Domande a quattro risposte: la prima è quella giusta. Materie del terzetto e dei cento secondi.
const M = {
storia: `
Chi fu il primo re d’Italia?|Vittorio Emanuele II|Umberto I|Carlo Alberto|Vittorio Emanuele III
Chi fu il primo imperatore romano?|Augusto|Giulio Cesare|Nerone|Traiano
Quale città fu sepolta dal Vesuvio nel 79 dopo Cristo?|Pompei|Paestum|Capua|Cuma
Chi fondò Roma secondo la leggenda?|Romolo|Enea|Remo|Numa Pompilio
Con che nave Colombo attraversò l’oceano, oltre alla Pinta e alla Niña?|Santa Maria|Victoria|Mayflower|Santa Lucia
Quale famiglia governò a lungo Firenze?|I Medici|Gli Sforza|I Gonzaga|Gli Estensi
Quale famiglia governò a lungo Mantova?|I Gonzaga|I Medici|I Visconti|I Savoia
Da quale paese veniva Marco Polo?|Venezia|Genova|Pisa|Amalfi
Quale regina di Francia finì sulla ghigliottina?|Maria Antonietta|Caterina de’ Medici|Giuseppina|Eleonora d’Aquitania
Chi era chiamato «l’eroe dei due mondi»?|Garibaldi|Mazzini|Cavour|Pisacane
Chi fu il primo presidente degli Stati Uniti?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams
In quale isola morì Napoleone?|Sant’Elena|Elba|Corsica|Capri
In quale isola nacque Napoleone?|Corsica|Elba|Sardegna|Sant’Elena
Quale popolo costruì Machu Picchu?|Gli Inca|I Maya|Gli Aztechi|Gli Olmechi
Quale popolo scriveva con i geroglifici?|Gli Egizi|I Fenici|I Romani|Gli Etruschi
Chi guidò gli schiavi ribelli contro Roma?|Spartaco|Annibale|Vercingetorige|Catilina
Quale antica città si oppose a Roma nelle guerre puniche?|Cartagine|Sparta|Troia|Atene
Quando votarono le donne italiane per la prima volta in un referendum nazionale?|1946|1922|1968|1861
Chi firmò con Hitler il «Patto d’acciaio» per l’Italia?|Galeazzo Ciano|Pietro Badoglio|Italo Balbo|Dino Grandi
Quale muro divideva una capitale europea?|Il muro di Berlino|Il Vallo di Adriano|La Grande Muraglia|Il muro di Troia
Chi guidò l’India verso l’indipendenza con la non violenza?|Gandhi|Nehru|Mandela|Martin Luther King
Quale nave affondò dopo aver urtato un iceberg?|Titanic|Lusitania|Andrea Doria|Bismarck
Quale ordine portava la croce rossa sul mantello bianco?|I Templari|I Francescani|I Samurai|I Moschettieri
Quale invenzione è legata a Gutenberg?|La stampa a caratteri mobili|Il telescopio|La bussola|Il telaio
Quale capitale d’Italia venne dopo Torino?|Firenze|Roma|Milano|Napoli
Chi era il re di Francia detto «Re Sole»?|Luigi XIV|Luigi XVI|Enrico IV|Francesco I
Quale regina egizia amò Giulio Cesare?|Cleopatra|Nefertiti|Didone|Hatshepsut
Come si chiamavano i mercati e le piazze pubbliche dei Romani?|Foro|Agorà|Terme|Arena`,
geografia: `
Qual è la capitale del Canada?|Ottawa|Toronto|Montréal|Vancouver
Qual è la capitale della Svizzera?|Berna|Zurigo|Ginevra|Basilea
Qual è la capitale del Brasile?|Brasilia|Rio de Janeiro|San Paolo|Salvador
Qual è la capitale del Marocco?|Rabat|Casablanca|Marrakech|Fès
Qual è la capitale della Norvegia?|Oslo|Stoccolma|Bergen|Copenaghen
Qual è la capitale dell’Ungheria?|Budapest|Bucarest|Praga|Belgrado
Qual è il capoluogo delle Marche?|Ancona|Pesaro|Macerata|Perugia
Qual è il capoluogo del Molise?|Campobasso|Isernia|Potenza|L’Aquila
Qual è il capoluogo della Basilicata?|Potenza|Matera|Cosenza|Foggia
Qual è il capoluogo della Calabria?|Catanzaro|Reggio Calabria|Cosenza|Crotone
Quale regione italiana non tocca il mare?|Umbria|Marche|Basilicata|Molise
Quale fiume attraversa Firenze?|Arno|Tevere|Po|Serchio
Quale fiume attraversa Parigi?|Senna|Loira|Reno|Rodano
Quale fiume attraversa Londra?|Tamigi|Severn|Senna|Danubio
Quale fiume bagna Vienna e Budapest?|Danubio|Reno|Elba|Volga
Qual è l’oceano più grande?|Pacifico|Atlantico|Indiano|Artico
Quale stretto separa la Sicilia dalla Calabria?|Messina|Otranto|Gibilterra|Bonifacio
Quale stretto separa la Sardegna dalla Corsica?|Bocche di Bonifacio|Messina|Dardanelli|Sicilia
In quale stato si trova il Taj Mahal?|India|Pakistan|Iran|Turchia
In quale stato si trova Petra?|Giordania|Egitto|Siria|Grecia
In quale stato si trova Machu Picchu?|Perù|Messico|Bolivia|Cile
Di quale stato fa parte la Groenlandia?|Danimarca|Norvegia|Canada|Islanda
Quale stato ha la forma di uno stivale?|Italia|Grecia|Norvegia|Croazia
Qual è la montagna più alta dell’Africa?|Kilimangiaro|Monte Kenya|Atlante|Etna
In quale regione si trovano le Cinque Terre?|Liguria|Toscana|Campania|Sardegna
In quale regione si trova Alberobello?|Puglia|Basilicata|Sicilia|Campania
In quale mare si trova l’isola di Creta?|Mediterraneo|Nero|Baltico|Rosso
Quale città è detta «la città eterna»?|Roma|Atene|Gerusalemme|Venezia
Quale canale unisce Atlantico e Pacifico?|Panama|Suez|Corinto|Kiel`,
scienza: `
Qual è il simbolo chimico dell’oro?|Au|Ag|Or|Fe
Qual è il simbolo chimico del ferro?|Fe|Fr|Fi|Au
Qual è il simbolo chimico dell’argento?|Ag|Ar|Au|Al
Quale gas respiriamo di più, perché è il più abbondante nell’aria?|Azoto|Ossigeno|Anidride carbonica|Elio
Quale gas fa volare i palloncini?|Elio|Ossigeno|Azoto|Metano
Quanti cromosomi ha di solito una cellula umana?|46|23|48|64
Quale organo pompa il sangue?|Cuore|Fegato|Milza|Rene
Quale organo produce l’insulina?|Pancreas|Fegato|Stomaco|Tiroide
Quale parte dell’occhio dà il colore?|Iride|Retina|Pupilla|Cornea
Quale vitamina produce la pelle con il sole?|D|C|A|B12
Con quale strumento si misura la temperatura?|Termometro|Barometro|Igrometro|Tachimetro
Con quale strumento si misura la pressione dell’aria?|Barometro|Termometro|Anemometro|Voltmetro
Con quale strumento si misurano i terremoti?|Sismografo|Barometro|Altimetro|Ecoscandaglio
Quale pianeta ha gli anelli più vistosi?|Saturno|Marte|Venere|Mercurio
Quale pianeta è detto «il pianeta rosso»?|Marte|Venere|Giove|Mercurio
Chi formulò la teoria della relatività?|Einstein|Newton|Fermi|Galileo
Chi studiò i piselli per capire l’ereditarietà?|Mendel|Darwin|Pasteur|Linneo
Quante facce ha un cubo?|6|8|4|12
Quanti gradi misurano insieme gli angoli di un triangolo?|180|360|90|270
Quanti lati ha un ettagono?|7|6|8|9
Quanto fa sette per otto?|56|54|63|48
Che cosa studia l’astronomia?|Gli astri|Il futuro|Le rocce|Il clima
Che cosa studia la botanica?|Le piante|Le ossa|Gli insetti|Le botti
Quale metallo è liquido a temperatura ambiente?|Mercurio|Piombo|Stagno|Zinco
In quale unità si misura la corrente elettrica?|Ampere|Volt|Watt|Joule
Quale stella è la più vicina alla Terra?|Il Sole|La Stella Polare|Sirio|Vega
Quanti minuti impiega circa la luce del Sole ad arrivare qui?|8|1|30|60
Quale scienziata vinse due premi Nobel?|Marie Curie|Rita Levi-Montalcini|Margherita Hack|Rosalind Franklin`,
natura: `
Quale animale terrestre è il più veloce nella corsa?|Ghepardo|Leone|Cavallo|Gazzella
Qual è l’animale più grande del mondo?|Balenottera azzurra|Elefante|Squalo balena|Giraffa
Quale mammifero sa volare davvero?|Pipistrello|Scoiattolo volante|Colugo|Lemure
Quante zampe ha un insetto?|6|8|4|10
Quale mammifero depone le uova?|Ornitorinco|Castoro|Canguro|Lontra
Come si chiama il piccolo della mucca?|Vitello|Agnello|Puledro|Capretto
Come si chiama il piccolo del cavallo?|Puledro|Vitello|Mulo|Pony
Come si chiama la femmina del cinghiale?|Scrofa|Cerva|Capra|Giumenta
Quale albero produce le castagne?|Castagno|Quercia|Noce|Faggio
Quale albero produce le olive?|Ulivo|Alloro|Leccio|Pino
Quale animale cambia colore per farsi capire e nascondersi?|Camaleonte|Geco|Iguana|Lucertola
Quale uccello è il simbolo della pace?|Colomba|Aquila|Rondine|Cicogna
Quale uccello depone le uova nei nidi degli altri?|Cuculo|Merlo|Passero|Cicogna
Quale animale va in letargo?|Ghiro|Lepre|Volpe|Lupo
Che cosa mangia soprattutto il koala?|Eucalipto|Bambù|Miele|Pesce
Che cosa mangia soprattutto il panda gigante?|Bambù|Eucalipto|Pesce|Banane
Da quale fiore si ricava lo zafferano?|Croco|Girasole|Tulipano|Rosa
Quanti bracci ha di solito una stella marina?|5|3|8|10
Quale animale ha tre cuori?|Polpo|Balena|Squalo|Elefante
Come si chiama il verso del cavallo?|Nitrito|Raglio|Muggito|Belato
Come si chiama il verso della pecora?|Belato|Grugnito|Nitrito|Muggito
Come si chiama la casa delle api?|Alveare|Formicaio|Tana|Nido d’aquila
Quale parte della pianta assorbe l’acqua dal terreno?|Radice|Foglia|Fiore|Frutto
Quale di questi è un anfibio?|Rana|Lucertola|Trota|Tartaruga
Quale di questi è un crostaceo?|Gambero|Cozza|Seppia|Orata
Quale animale costruisce dighe?|Castoro|Lontra|Tasso|Nutria
Quale uccello non vola ma corre velocissimo?|Struzzo|Pinguino|Gabbiano|Airone
Di che cosa è fatta una perla?|Madreperla|Vetro|Osso|Corallo`,
arte: `
Chi ha scolpito la Pietà che si vede a San Pietro?|Michelangelo|Donatello|Bernini|Canova
Chi ha dipinto «La nascita di Venere»?|Botticelli|Raffaello|Tiziano|Leonardo
Chi ha dipinto «L’urlo»?|Munch|Van Gogh|Klimt|Matisse
Chi ha dipinto «Il bacio» coperto d’oro?|Klimt|Hayez|Magritte|Renoir
Chi ha dipinto «Notte stellata»?|Van Gogh|Monet|Cézanne|Gauguin
Chi ha dipinto molte volte le ninfee?|Monet|Degas|Manet|Picasso
Chi ha dipinto «La ragazza con l’orecchino di perla»?|Vermeer|Rembrandt|Rubens|Goya
Chi ha dipinto «Il quarto stato»?|Pellizza da Volpedo|Fattori|Segantini|Boccioni
Chi affrescò la Cappella degli Scrovegni a Padova?|Giotto|Cimabue|Masaccio|Mantegna
In quale città si trova «L’ultima cena» di Leonardo?|Milano|Firenze|Roma|Venezia
In quale museo si trova la Gioconda?|Louvre|Uffizi|Prado|British Museum
In quale città si trovano gli Uffizi?|Firenze|Roma|Napoli|Torino
Chi progettò la cupola del duomo di Firenze?|Brunelleschi|Michelangelo|Alberti|Vasari
Chi progettò la Sagrada Família?|Gaudí|Le Corbusier|Calatrava|Piano
Chi ha scritto «Il gattopardo»?|Tomasi di Lampedusa|Verga|Pirandello|Sciascia
Chi ha scritto «I Malavoglia»?|Verga|Pirandello|Capuana|Svevo
Chi ha scritto «La coscienza di Zeno»?|Svevo|Pirandello|Moravia|Calvino
Chi ha scritto «Il barone rampante»?|Calvino|Rodari|Buzzati|Eco
Chi ha scritto «Se questo è un uomo»?|Primo Levi|Carlo Levi|Cesare Pavese|Elio Vittorini
Chi ha scritto «Il nome della rosa»?|Umberto Eco|Italo Calvino|Dino Buzzati|Alberto Moravia
Chi ha scritto «Pinocchio»?|Collodi|De Amicis|Salgari|Rodari
Chi ha scritto «Don Chisciotte»?|Cervantes|García Lorca|Dumas|Molière
Chi ha scritto «Guerra e pace»?|Tolstoj|Dostoevskij|Čechov|Gogol’
Chi ha scritto «I miserabili»?|Victor Hugo|Émile Zola|Alexandre Dumas|Gustave Flaubert
Chi ha scritto «Orgoglio e pregiudizio»?|Jane Austen|Emily Brontë|Agatha Christie|Virginia Woolf
Chi ha scritto «Frankenstein»?|Mary Shelley|Bram Stoker|Edgar Allan Poe|Oscar Wilde
Chi ha scritto «L’infinito»?|Leopardi|Foscolo|Pascoli|Carducci
Quanti versi ha un sonetto?|14|12|16|10
Chi è la donna amata da Petrarca?|Laura|Beatrice|Fiammetta|Silvia`,
cinema: `
Chi ha diretto «La dolce vita»?|Fellini|Visconti|De Sica|Rossellini
Chi ha diretto «Ladri di biciclette»?|De Sica|Fellini|Monicelli|Risi
Chi ha diretto «Per un pugno di dollari»?|Sergio Leone|Sergio Corbucci|Mario Bava|Dario Argento
Chi ha diretto «La vita è bella»?|Roberto Benigni|Giuseppe Tornatore|Gabriele Salvatores|Nanni Moretti
Chi ha diretto «Nuovo Cinema Paradiso»?|Giuseppe Tornatore|Ettore Scola|Roberto Benigni|Paolo Sorrentino
Chi ha diretto «La grande bellezza»?|Paolo Sorrentino|Matteo Garrone|Nanni Moretti|Ferzan Özpetek
Chi ha diretto «Psyco»?|Hitchcock|Kubrick|Welles|Wilder
Chi ha diretto «2001: Odissea nello spazio»?|Kubrick|Spielberg|Lucas|Scott
Chi ha diretto «Lo squalo»?|Spielberg|Lucas|Cameron|Carpenter
Chi ha diretto «Titanic» nel 1997?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
Chi ha composto la musica di «Il buono, il brutto, il cattivo»?|Ennio Morricone|Nino Rota|Nicola Piovani|Armando Trovajoli
Chi ha composto la musica del «Padrino»?|Nino Rota|Ennio Morricone|John Williams|Hans Zimmer
Quale coppia italiana faceva ridere con i pugni e i fagioli?|Bud Spencer e Terence Hill|Franco e Ciccio|Totò e Peppino|Gianni e Pinotto
Come si chiama la strega con cui combatte la Bella addormentata?|Malefica|Ursula|Crudelia|Grimilde
Come si chiama il leoncino protagonista di «Il re leone»?|Simba|Mufasa|Scar|Nala
Come si chiama il cowboy di «Toy Story»?|Woody|Buzz|Rex|Andy
In quale città si assegna la Palma d’oro?|Cannes|Venezia|Berlino|Locarno
In quale città si assegna il Leone d’oro?|Venezia|Cannes|Roma|Torino
Chi cantava «Azzurro»?|Adriano Celentano|Lucio Battisti|Gino Paoli|Domenico Modugno
Chi ha scritto e cantato «Caruso»?|Lucio Dalla|Francesco De Gregori|Pino Daniele|Claudio Baglioni
Chi ha cantato «La canzone di Marinella»?|Fabrizio De André|Luigi Tenco|Paolo Conte|Rino Gaetano
Chi ha cantato «Il cielo è sempre più blu»?|Rino Gaetano|Lucio Battisti|Ivan Graziani|Edoardo Bennato
Di quale gruppo faceva parte Freddie Mercury?|Queen|Pink Floyd|Genesis|The Who
Di quale gruppo faceva parte John Lennon?|Beatles|Rolling Stones|Beach Boys|Doors
Chi era chiamato «il re del rock and roll»?|Elvis Presley|Chuck Berry|Michael Jackson|Little Richard
Chi ha composto «Le quattro stagioni»?|Vivaldi|Verdi|Rossini|Puccini
Chi ha composto «Il barbiere di Siviglia» più famoso?|Rossini|Verdi|Mozart|Bizet
Chi ha composto «Il flauto magico»?|Mozart|Beethoven|Haydn|Wagner
Quante corde ha un violino?|4|5|6|3`,
sport: `
Quanti giocatori ha in campo una squadra di calcio?|11|10|9|12
Quanti giocatori ha in campo una squadra di rugby a quindici?|15|13|11|7
Quanti punti vale una meta nel rugby a quindici?|5|3|7|6
Quanti punti vale un tiro libero segnato nel basket?|1|2|3|4
Quanti set servono per vincere una partita di pallavolo?|3|2|4|5
Quanti metri è lunga una vasca olimpica?|50|25|100|33
Quale colore ha la maglia di chi è in testa al Giro d’Italia?|Rosa|Gialla|Verde|Bianca
Quale colore ha la maglia di chi è in testa al Tour de France?|Gialla|Rosa|Rossa|Blu
Quante volte l’Italia di calcio ha vinto i Mondiali fino al 2022?|4|3|5|2
Chi segnò sei gol ai Mondiali del 1982 per l’Italia?|Paolo Rossi|Bruno Conti|Marco Tardelli|Alessandro Altobelli
Chi era soprannominato «il Pirata» nel ciclismo?|Marco Pantani|Gino Bartali|Fausto Coppi|Felice Gimondi
Chi fu il grande rivale di Gino Bartali?|Fausto Coppi|Eddy Merckx|Felice Gimondi|Francesco Moser
Quale sciatore era soprannominato «la Bomba»?|Alberto Tomba|Gustav Thöni|Piero Gros|Giorgio Rocca
In quale sport ha vinto Federica Pellegrini?|Nuoto|Tuffi|Scherma|Sci
In quale sport ha vinto Valentina Vezzali?|Scherma|Judo|Nuoto|Tennis
In quale sport ha vinto Valentino Rossi?|Motociclismo|Formula 1|Rally|Ciclismo
In quale sport si usa il fioretto?|Scherma|Golf|Hockey|Tiro con l’arco
In quale sport si dice «scacco»?|Scacchi|Biliardo|Bridge|Golf
In quale sport si fa «strike» con i birilli?|Bowling|Bocce|Curling|Biliardo
In quale sport si usa lo stone, una pietra che scivola sul ghiaccio?|Curling|Hockey|Bob|Slittino
In quale città si gioca il torneo di Wimbledon?|Londra|Parigi|New York|Melbourne
In quale città si gioca il Roland Garros?|Parigi|Londra|Madrid|Roma
Quanti cerchi ha il simbolo delle Olimpiadi?|5|4|6|7
Di che colore è la carta che espelle nel calcio?|Rossa|Gialla|Verde|Nera
Chi è Usain Bolt?|Un velocista giamaicano|Un nuotatore americano|Un maratoneta keniano|Un pugile inglese
Quale pugile diceva di volare come una farfalla?|Muhammad Ali|Mike Tyson|Rocky Marciano|Primo Carnera
Dove si corre il Gran Premio d’Italia di Formula 1?|Monza|Imola|Mugello|Vallelunga
Ogni quanti anni ci sono le Olimpiadi estive?|4|2|3|5`,
lingua: `
Qual è il plurale di «uovo»?|Uova|Uovi|Uove|Ova
Qual è il contrario di «avaro»?|Generoso|Ricco|Furbo|Povero
Quale parola è un sinonimo di «allegro»?|Gaio|Mesto|Cupo|Quieto
Che cosa vuol dire «effimero»?|Che dura poco|Che pesa poco|Che costa poco|Che parla poco
Che cosa vuol dire «loquace»?|Che parla molto|Che ride molto|Che mangia molto|Che dorme molto
Che cosa vuol dire «canuto»?|Con i capelli bianchi|Senza denti|Molto alto|Con il naso lungo
Che cosa vuol dire «indigente»?|Povero|Pigro|Nativo|Goloso
Che cosa vuol dire «tergiversare»?|Prendere tempo|Pulire bene|Versare di nuovo|Tradurre
Quale parola è scritta bene?|Eccezione|Eccezzione|Ecezione|Eccesione
Quale parola è scritta bene?|Conoscenza|Conoscienza|Conosenza|Connoscenza
Quale parola è scritta bene?|Efficiente|Efficente|Eficiente|Efficcente
Quale forma è giusta?|Qual è|Qual’è|Quale’è|Qual e
Quale forma è giusta?|Un po’|Un pò|Un pó|Un’po
Quale forma è giusta?|Un amico|Un’amico|Uno amico|Un’ amico
Quale parola è un avverbio?|Lentamente|Lentezza|Lento|Rallentare
Quale parola è un aggettivo?|Felice|Felicità|Felicemente|Correre
Come si chiama chi studia le ossa di popoli antichi e i loro resti?|Archeologo|Ornitologo|Cardiologo|Geologo
Che cosa cura l’oculista?|Gli occhi|Le orecchie|I denti|La pelle
Che cosa cura il dermatologo?|La pelle|I denti|Il cuore|Le ossa
Come si chiama la paura dei luoghi chiusi?|Claustrofobia|Aracnofobia|Agorafobia|Acrofobia
Come si chiama la paura dei ragni?|Aracnofobia|Claustrofobia|Idrofobia|Xenofobia
Da quale lingua viene la parola «computer»?|Inglese|Tedesco|Latino|Francese
Da quale lingua viene la parola «kindergarten»?|Tedesco|Inglese|Olandese|Svedese
Che lingua si parla in Brasile?|Portoghese|Spagnolo|Brasiliano antico|Francese
Che cosa vuol dire «carpe diem»?|Cogli il giorno|Il dado è tratto|Pesca la carpa|Così va il mondo
Che cosa vuol dire «avere la coda di paglia»?|Sentirsi in colpa|Avere freddo|Essere molto veloci|Avere fortuna
Che cosa vuol dire «menare il can per l’aia»?|Tirarla per le lunghe|Fare una passeggiata|Arrabbiarsi|Cercare compagnia
Quante lettere ha l’alfabeto italiano tradizionale?|21|26|24|20
Quale parola è un accrescitivo?|Librone|Libretto|Libreria|Libraio`,
cucina: `
Quale formaggio va nella vera amatriciana?|Pecorino|Mozzarella|Gorgonzola|Ricotta
Quale salume va nella carbonara della tradizione?|Guanciale|Speck|Salame|Mortadella
Quale ingrediente rende verde il pesto genovese?|Basilico|Prezzemolo|Spinaci|Menta
Quale ingrediente rende giallo il risotto alla milanese?|Zafferano|Curry|Uovo|Zucca
Quale cereale serve per la polenta gialla?|Mais|Grano|Riso|Orzo
Con che cosa si fa l’hummus?|Ceci|Lenticchie|Fagioli|Piselli
Con che cosa si fa il guacamole?|Avocado|Cetriolo|Piselli|Zucchine
Con che cosa si fa il tofu?|Soia|Latte|Riso|Patate
Da quale città viene il panettone?|Milano|Verona|Torino|Genova
Da quale città viene il pandoro?|Verona|Milano|Padova|Siena
Da quale città viene il panforte?|Siena|Pisa|Bologna|Perugia
Da quale regione viene la focaccia di Recco?|Liguria|Puglia|Toscana|Veneto
Da quale regione vengono gli arrosticini?|Abruzzo|Sardegna|Piemonte|Umbria
Da quale regione viene la ’nduja?|Calabria|Campania|Molise|Lazio
Da quale regione viene il pane carasau?|Sardegna|Sicilia|Puglia|Friuli
Da quale regione viene la bagna càuda?|Piemonte|Liguria|Lombardia|Veneto
Da quale paese viene la paella?|Spagna|Portogallo|Messico|Grecia
Da quale paese viene il sushi?|Giappone|Cina|Thailandia|Vietnam
Da quale paese viene la feta?|Grecia|Turchia|Bulgaria|Cipro
Da quale paese viene il goulash?|Ungheria|Polonia|Russia|Romania
Che cosa vuol dire «al dente»?|Cotto ma ancora sodo|Molto cotto|Crudo|Tagliato sottile
Che cosa si monta «a neve»?|Gli albumi|I tuorli|Il burro|Il lievito
Quale pesce si usa per il vitello tonnato?|Tonno|Salmone|Merluzzo|Trota
Che cosa contiene la caponata?|Melanzane|Patate dolci|Carciofi crudi|Funghi secchi
Con quale liquido si sfuma spesso il risotto?|Vino bianco|Latte|Aceto|Caffè
Quale verdura si mette nella parmigiana più famosa?|Melanzane|Carote|Finocchi|Sedano
Quale crema va nel tiramisù?|Mascarpone|Besciamella|Maionese|Ricotta salata
Di quale frutto è fatto il limoncello?|Limone|Arancia|Cedro|Pompelmo`
};
export const NOMI_MATERIE = { storia: 'Storia', geografia: 'Geografia', scienza: 'Scienza', natura: 'Natura', arte: 'Arte e libri', cinema: 'Cinema e musica', sport: 'Sport', lingua: 'Lingua', cucina: 'Cucina' };
export const DOMANDE = Object.entries(M).flatMap(([m, t]) => t.trim().split('\n').map(r => { const [q, g, ...alt] = r.split('|'); return { m, q, g, alt }; }));
