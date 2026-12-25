// Gruppi per lingua: «titolo: parole». Una parola può stare in più gruppi: è da lì che nascono i tranelli.
export const GRUPPI = { it: `
Frutta: pesca, pera, mela, arancia, fico, mora, prugna, lampone, melone, kiwi
Sport con la palla: calcio, basket, tennis, pallavolo, golf, rugby, pallanuoto
Elementi chimici: calcio, ferro, iodio, oro, zinco, elio, rame, mercurio, piombo
Pianeti: mercurio, venere, marte, giove, saturno, urano, nettuno
Dei romani: venere, marte, giove, bacco, diana, minerva, vulcano, cupido
Segni zodiacali: ariete, toro, gemelli, cancro, leone, bilancia, scorpione, acquario, pesci
Strumenti di misura: bilancia, metro, termometro, barometro, cronometro, righello, bussola
Unità di misura: metro, litro, grammo, secondo, volt, watt, nodo
Parti di un pasto: antipasto, primo, secondo, contorno, dolce, frutta
Numeri ordinali: primo, secondo, terzo, quarto, quinto, sesto
Monete, vecchie e nuove: lira, corona, fiorino, sterlina, franco, marco, rublo, peso, dollaro
Strumenti a corda: lira, arpa, violino, chitarra, mandolino, liuto, viola, contrabbasso
Fiori: viola, rosa, margherita, iris, giglio, tulipano, dalia, papavero, primula
Colori: viola, rosa, arancione, azzurro, marrone, grigio, verde, giallo, turchese
Pizze: margherita, marinara, capricciosa, diavola, napoletana, ortolana, bufala
Nomi di donna che sono altro: margherita, stella, gioia, vittoria, luce, allegra, bianca, celeste
Cose da re: corona, scettro, mantello, anello, trono, spada
Punti della chiesa: altare, navata, cripta, abside, sagrestia, pulpito, confessionale
Cose che hanno le corna: toro, capra, cervo, diavolo, alce, lumaca, bufalo, stambecco
Si rompono senza toccarle: silenzio, promessa, ghiaccio, scatole, fidanzamento, incantesimo
Cose che si accendono: candela, sigaretta, luce, televisione, fuoco, motore, lampada
Parti dell’automobile: motore, volante, cofano, freno, frizione, candela, marmitta, parabrezza
Parti della bicicletta: sella, manubrio, pedale, catena, raggio, freno, campanello, telaio
Per andare a cavallo: sella, morso, redini, briglia, staffa, sperone
Calzature: zoccolo, stivale, sandalo, mocassino, ciabatta, scarpone, pantofola
Tipi di pane: ciabatta, rosetta, focaccia, michetta, filone, baguette, grissino
Ossa del corpo: staffa, tibia, femore, martello, incudine, omero, ulna, rotula, radio
Attrezzi: martello, sega, pinza, trapano, cacciavite, lima, chiave, tenaglia
Città che sono anche altro: lima, bari, prato, fermo, cuneo, lecce, bra
Capitali: lima, oslo, praga, vienna, lisbona, atene, dublino, varsavia
Aprono qualcosa: chiave, cavatappi, apriscatole, piede di porco, telecomando, maniglia
Mezzi di informazione: radio, giornale, televisione, rivista, sito, telegiornale
Parti del cerchio: raggio, diametro, arco, corda, settore, centro, circonferenza
Armi antiche: arco, spada, lancia, ascia, balestra, mazza, pugnale, fionda
Carte da gioco: asso, re, fante, donna, cavallo, jolly, regina
Semi delle carte: spade, coppe, denari, bastoni, cuori, quadri, fiori, picche
Pezzi degli scacchi: re, regina, torre, alfiere, cavallo, pedone
Monumenti e costruzioni: torre, ponte, palazzo, castello, faro, acquedotto, anfiteatro
Parti della nave: albero, prua, poppa, ponte, chiglia, timone, ancora, stiva
Alberi: faggio, pioppo, quercia, betulla, olmo, cipresso, abete, acero, salice
Decorazioni di Natale: stella, ghirlanda, palla, fiocco, puntale, candela
Vestiti da uomo elegante: cravatta, gilet, giacca, camicia, papillon, gemelli, cappello
Nodi e chiusure: bottone, cerniera, fibbia, laccio, fiocco, velcro, gancio
Gruppi di animali: branco, stormo, mandria, gregge, sciame, muta, banco
Dove si siede: sedia, poltrona, divano, panca, sgabello, banco, trono, sella
Verdure: carota, zucchina, sedano, finocchio, spinaci, rapa, melanzana, cavolo
Formaggi: gorgonzola, taleggio, asiago, fontina, provolone, caciotta, grana, pecorino
Tipi di pasta: penne, farfalle, conchiglie, fusilli, ruote, orecchiette, stelline, ditali
Insetti: farfalle, formiche, zanzare, mosche, api, vespe, cavallette, grilli
Si trovano sulla spiaggia: conchiglie, ombrellone, sabbia, sdraio, secchiello, asciugamano, bagnino
Saluti: ciao, addio, buongiorno, arrivederci, salve, buonanotte
Scrivono: penna, matita, gessetto, pennarello, stampante, stilografica
Uccelli: aquila, gufo, passero, merlo, gazza, corvo, falco, civetta, pavone
Si dice di una persona sciocca: merlo, oca, asino, pollo, allocco, zuccone, tonto
Animali da cortile: gallina, oca, pollo, tacchino, coniglio, anatra, maiale
Pesci: tonno, sogliola, orata, trota, merluzzo, salmone, branzino, acciuga
Rettili: cobra, iguana, coccodrillo, lucertola, vipera, tartaruga, geco
Personaggi di Pinocchio: geppetto, lucignolo, mangiafuoco, grillo, gatto, volpe, balena
Mammiferi del mare: balena, delfino, orca, foca, tricheco, narvalo
Costellazioni: orsa, cigno, orione, lira, cassiopea, pegaso, aquila, delfino
Mestieri antichi: arrotino, maniscalco, lampionaio, spazzacamino, cocchiere, bottaio, scrivano
Cognomi da mestiere: ferrari, molinari, sartori, barbieri, fabbri, pastori, pellegrini
Registi italiani: fellini, visconti, pasolini, antonioni, rossellini, monicelli, bertolucci, leone
Titoli nobiliari: conte, marchese, duca, barone, visconte, principe, cavaliere
Cantautori: conte, dalla, battisti, guccini, vecchioni, venditti, gaber, tenco
Poeti: dante, petrarca, leopardi, foscolo, montale, ungaretti, saba, pascoli
Pittori: raffaello, tiziano, giotto, caravaggio, botticelli, modigliani, giorgione, canaletto
Esploratori: colombo, vespucci, magellano, polo, caboto, cook, amundsen
Uccelli bianchi o quasi: colombo, cigno, gabbiano, airone, cicogna, garzetta
Navigano: caravella, gondola, zattera, traghetto, veliero, canoa, chiatta
Parti della casa: cucina, bagno, salotto, soffitta, cantina, corridoio, balcone
Elettrodomestici: frigorifero, forno, lavatrice, aspirapolvere, frullatore, tostapane, ventilatore
Si trovano in cucina: pentola, mestolo, forno, tagliere, grattugia, colino, padella
Spezie ed erbe: pepe, cannella, zafferano, basilico, rosmarino, timo, origano, noce moscata
Dolci regionali: cannolo, panettone, pastiera, cantucci, tiramisù, strudel, babà, amaretti
Regioni: marche, molise, umbria, puglia, liguria, veneto, basilicata, calabria
Fiumi: po, tevere, arno, adige, piave, ticino, brenta, ofanto
Città sul mare: genova, rimini, palermo, taranto, ancona, livorno, trieste
Laghi: garda, como, iseo, trasimeno, bolsena, maggiore, bracciano
Gradi militari: maggiore, capitano, sergente, colonnello, tenente, caporale, generale
Che riguardano tutto: generale, universale, totale, globale, complessivo
Giorni e mesi: marzo, maggio, sabato, luglio, giovedì, aprile, lunedì
Mesi: marzo, aprile, giugno, ottobre, agosto, gennaio, novembre
Parti del giorno: alba, mattino, pomeriggio, tramonto, sera, notte, mezzogiorno
Fenomeni del tempo: grandine, nebbia, tuono, neve, brina, temporale, foschia, tramontana
Venti: scirocco, maestrale, bora, tramontana, libeccio, grecale, ponente
Danze: tango, valzer, mazurca, flamenco, polca, samba, tarantella, salsa
Condimenti: salsa, olio, aceto, senape, maionese, burro, pesto
Tecniche di pittura: olio, acquerello, tempera, affresco, pastello, carboncino
Oggetti di scuola: tempera, astuccio, quaderno, zaino, lavagna, gomma, compasso, diario
Si masticano o si mordono: gomma, liquirizia, unghia, tabacco, torrone
Stoffe: seta, lino, cotone, velluto, raso, lana, juta, flanella
Piante coltivate per usarle: lino, cotone, canapa, vite, tabacco, gelso
Materiali da ferramenta: vite, chiodo, bullone, rondella, dado, gancio, tassello
Forme geometriche solide: cubo, sfera, piramide, cono, cilindro, prisma, parallelepipedo
Cappelli: cilindro, bombetta, basco, berretto, colbacco, feluca, sombrero
Popoli: basco, sardo, etrusco, normanno, fenicio, longobardo, sannita
Gelato: cono, coppetta, ghiacciolo, stracciatella, pallina, cialda, granita
Zuppe: stracciatella, minestrone, ribollita, vellutata, passato, gazpacho
Tempi e modi del verbo: passato, futuro, congiuntivo, imperativo, condizionale, gerundio, infinito
Segni di punteggiatura: punto, virgola, trattino, parentesi, virgolette, apostrofo
Lavori a maglia e a mano: punto, uncinetto, ricamo, rammendo, orlo, cucitura
Ferite e rimedi: punto, cerotto, benda, garza, disinfettante, ghiaccio, stampella
Parti dell’occhio: iride, pupilla, cornea, cristallino, retina, palpebra
Parti del dente e della bocca: corona, gengiva, lingua, radice, palato, smalto, molare
Parti di una pianta: radice, foglia, tronco, ramo, stelo, corteccia, germoglio
Matematica: radice, potenza, frazione, somma, prodotto, integrale, logaritmo
Generi musicali: classica, rock, jazz, reggae, blues, lirica, folk
Voci della lirica: tenore, soprano, baritono, contralto, basso, mezzosoprano
Il contrario di alto o di lungo: basso, corto, piccolo, breve, minuto
Compagni di Biancaneve: brontolo, pisolo, dotto, mammolo, gongolo, eolo, cucciolo
Piccoli di animali: cucciolo, agnello, puledro, vitello, pulcino, girino, cerbiatto
Carni: vitello, agnello, manzo, maiale, tacchino, cinghiale, cavallo
Salumi: prosciutto, salame, coppa, speck, bresaola, mortadella, pancetta, lardo
Premi: coppa, medaglia, trofeo, targa, nobel, oscar, diploma
Carte e doveri dell’automobilista: targa, libretto, patente, assicurazione, bollo, revisione
Posta: bollo, busta, cartolina, raccomandata, mittente, telegramma, buca
Parti del campo da golf e da calcio: buca, bandierina, area, porta, dischetto, centrocampo
Aperture: porta, finestra, cancello, lucernario, oblò, portone, botola
Scale e salite: ascensore, scala, rampa, funivia, seggiovia, gradino, montacarichi
Teatri celebri: scala, fenice, regio, olimpico, petruzzelli, argentina
Paesi del Sudamerica: argentina, brasile, perù, cile, colombia, uruguay, bolivia
Metalli preziosi e gioielli: argento, oro, platino, perla, rubino, smeraldo, diamante
Si fanno con le uova: frittata, maionese, zabaione, crema, meringa, carbonara
Sughi: carbonara, ragù, amatriciana, pesto, arrabbiata, puttanesca, marinara
Stati d’animo: arrabbiata, triste, felice, ansiosa, serena, delusa, calma
Bevande calde: tè, caffè, camomilla, cioccolata, tisana, punch
Caffè al bar: macchiato, ristretto, lungo, corretto, decaffeinato, marocchino
Senza errori: corretto, esatto, giusto, preciso, impeccabile
Filosofi: platone, socrate, hegel, kant, cartesio, spinoza, seneca
Precedono «guerra»: prima, seconda, dopo, uomo di, grido di
Seguono «pesce»: spada, palla, gatto, sega, pagliaccio, persico, martello, luna
Seguono «capo»: stazione, giro, danno, lavoro, volto, famiglia, luogo, classe
Seguono «porta»: foglio, fortuna, cenere, chiavi, bagagli, ombrelli, gioie, voce
Seguono «mezza»: luna, età, stagione, notte, tacca, maratona
Seguono «sotto»: marino, passaggio, scala, titolo, bosco, aceto, voce, terra
Seguono «contro»: vento, piede, mano, ordine, corrente, luce, figura, senso
Stelle e astri: sole, luna, cometa, meteora, stella, satellite, asteroide
Si mandano nello spazio: satellite, sonda, razzo, navicella, astronauta, telescopio
Parti di un libro: copertina, indice, capitolo, prefazione, pagina, dorso, sommario
Dita: pollice, indice, medio, anulare, mignolo
Stili di nuoto: dorso, rana, farfalla, stile libero, delfino
Vita dello stagno: rana, rospo, tritone, salamandra, girino, ninfea
Parti di un insetto: antenna, torace, addome, zampa, testa, ala
Reparti dell’ospedale: pediatria, chirurgia, ortopedia, cardiologia, radiologia, maternità
Medici: dentista, pediatra, chirurgo, oculista, ortopedico, cardiologo, psichiatra
Giochi da tavolo: dama, scacchi, risiko, monopoli, domino, scarabeo, tombola
Giochi di carte: briscola, scopa, ramino, poker, tressette, burraco, canasta
Servono a pulire: scopa, straccio, spugna, detersivo, secchio, paletta, spazzolone
Macchine da cantiere: gru, ruspa, escavatore, betoniera, rullo, martello pneumatico
Felini: gattopardo, leone, tigre, ghepardo, lince, puma, giaguaro, pantera
Città d’arte del nord: verona, mantova, ferrara, bergamo, padova, venezia, ravenna
Cose che si tirano: dado, freccia, sasso, fune, rigore, somme, tenda, sciacquone
Cose che si perdono: treno, chiavi, pazienza, tempo, memoria, equilibrio, capelli
Mezzi di trasporto: treno, tram, autobus, metropolitana, taxi, aereo, funivia
Cose che si battono: ferro, mani, denti, moneta, record, ciglia, tappeto
Si stirano: camicia, muscoli, pantaloni, capelli, tovaglia, lenzuolo
Parole uguali lette al contrario: anna, osso, otto, ossesso, ingegni, radar, kayak, onorarono
Hanno un ago: siringa, bussola, bilancia, pino, porcospino, giradischi, vaccino
Hanno i denti ma non mordono: sega, pettine, forchetta, ingranaggio, rastrello, cerniera
Hanno un collo: bottiglia, giraffa, camicia, chitarra, utero, cigno
Hanno le ali: aereo, angelo, farfalla, mulino, castello, pipistrello, pegaso
Isole italiane: elba, capri, ischia, vulcano, stromboli, ustica, lampedusa
Passatempi: pesca, caccia, scacchi, giardinaggio, cucito, lettura, collezionismo
Motorini e furgoncini: vespa, lambretta, ciao, ape, guzzi
Pungono: vespa, ape, ortica, cactus, zanzara, spina, scorpione
Brevi pezzi di tempo: minuto, istante, secondo, attimo, momento
Artisti del circo: clown, giocoliere, acrobata, domatore, trapezista, mimo
Nascondono un numero: ottone, treno, settembre, duello, seicento, noventa, millefoglie
Nascondono un animale: canestro, orsacchiotto, topografia, apertura, lupini, gattonare, granata
Dal Marocco al Libano, di dove sei: marocchino, tunisino, egiziano, libanese, algerino, siriano
Direzioni: levante, ponente, nord, sud, oriente, meridione
Hanno una tastiera: pianoforte, computer, fisarmonica, organo, telefono, clavicembalo`,
en: `
Frutta: apple, pear, peach, plum, date, orange, fig, cherry, lemon
Appuntamenti: date, meeting, appointment, engagement, rendezvous, interview
Colori: orange, red, green, blue, yellow, brown, pink, purple, rose
Fiori: rose, lily, tulip, daisy, violet, iris, poppy, orchid
Parti dell’occhio: iris, pupil, lens, retina, cornea, lid
A scuola: pupil, teacher, desk, homework, ruler, blackboard, lesson
Chi governa: ruler, king, emperor, queen, president, sultan
Pezzi degli scacchi: king, queen, rook, bishop, knight, pawn
Uomini di chiesa: bishop, priest, monk, pope, vicar, deacon
Rive: bank, shore, coast, beach, riverside, edge
Dove tenere i soldi: bank, wallet, purse, safe, till, piggy bank
Senza pericolo: safe, secure, protected, sheltered, guarded
Animali: bat, seal, bear, crane, mole, fox, hare, goat
Sport e i loro attrezzi: bat, racket, club, ball, stick, net, puck
Rumore forte: racket, din, noise, roar, clamour, uproar
Sopportare: bear, stand, endure, tolerate, suffer, stomach
Parti del corpo: stomach, chest, back, palm, calf, arm, knee, elbow
Contenitori: chest, box, trunk, crate, basket, barrel, jar
Parti dell’elefante o dell’albero: trunk, tusk, ear, branch, root, leaf
Alberi: palm, oak, pine, ash, beech, birch, elm, maple
Resti del fuoco: ash, smoke, ember, soot, cinder, flame
Piccoli di animali: calf, cub, kitten, puppy, lamb, foal, chick
Attrezzi: saw, hammer, drill, file, wrench, pliers, screwdriver
Al computer: file, mouse, screen, folder, keyboard, window, cursor
Parti della casa: window, door, roof, floor, ceiling, wall, stairs
Stagioni: spring, summer, autumn, winter, fall
Cadere: fall, tumble, drop, trip, collapse, plunge
Viaggi: trip, journey, voyage, tour, cruise, flight, ride
Parti di una nave: deck, mast, sail, bow, stern, anchor, hull
Annodati o legati: bow, knot, tie, lace, ribbon, shoelace
Severo: stern, strict, harsh, severe, rigid, firm
Aziende: firm, company, business, corporation, enterprise, agency
Insetti: fly, ant, bee, wasp, beetle, moth, cricket, flea
Sport di squadra: cricket, football, rugby, hockey, baseball, volleyball
Si muovono nell’aria: fly, soar, glide, float, hover, flutter
Meteo: rain, snow, hail, fog, storm, wind, thunder, frost
Pasti: breakfast, lunch, dinner, supper, brunch, snack
Posate e cucina: fork, knife, spoon, pan, pot, bowl, plate
Mestieri: baker, tailor, plumber, nurse, carpenter, lawyer, butcher
Strumenti musicali: drum, organ, trumpet, flute, cello, harp, horn
Organi interni: liver, heart, lung, kidney, brain, spleen, organ
Metalli: iron, gold, silver, copper, tin, lead, zinc
Si usano in casa: iron, vacuum, broom, duster, mop, kettle, toaster
Guidare: lead, guide, conduct, direct, steer, head
Vestiti: coat, shirt, skirt, trousers, jacket, sweater, scarf
Vernici e strati: coat, layer, film, sheet, blanket, crust
Al cinema: film, screen, popcorn, trailer, ticket, seat
Carta da scrivere: sheet, page, notebook, envelope, pad, card
Seguono «book»: shelf, mark, worm, store, case, keeper
Seguono «sun»: flower, light, glasses, rise, day, screen, burn
Seguono «butter»: fly, milk, cup, scotch, nut
Seguono «fire»: man, place, work, wood, proof, fly
Precedono «ball»: foot, basket, snow, base, eye, meat, hand
Lettere mute all’inizio: knee, wrist, gnome, psalm, knock, write, knife
Suonano come un numero: won, too, for, ate, tents
Dimensioni piccole: tiny, minute, little, small, wee, slight, petite
Unità di tempo: minute, second, hour, day, week, decade
Dopo il primo: second, third, fourth, fifth, last
Bevande: tea, coffee, juice, milk, beer, wine, water
Mobili: table, chair, sofa, wardrobe, shelf, stool, cupboard
Sentimenti: anger, joy, fear, pride, grief, envy, hope
Gruppo di leoni e altri animali: pride, flock, herd, swarm, pack, school
Forme: circle, square, triangle, star, cross, rectangle, oval
Nel cielo: star, moon, comet, planet, cloud, sun
Di cattivo umore: cross, angry, furious, mad, annoyed, livid`,
de: `
Frutta: Apfel, Birne, Kirsche, Pflaume, Traube, Pfirsich, Orange
Fanno luce: Birne, Lampe, Kerze, Laterne, Fackel, Scheinwerfer
Colori: Orange, Rot, Blau, Gelb, Grün, Lila, Rosa, Braun
Per sedersi: Bank, Stuhl, Sessel, Hocker, Sofa, Sattel
Uffici e servizi: Bank, Post, Rathaus, Bahnhof, Polizei, Krankenhaus
Costruzioni: Schloss, Burg, Palast, Festung, Turm, Villa
Chiudono: Schloss, Riegel, Deckel, Korken, Knopf, Reißverschluss
Scacchi: Turm, König, Dame, Läufer, Springer, Bauer
Mestieri: Bauer, Bäcker, Schneider, Lehrer, Arzt, Metzger, Tischler
Parti del corpo: Nagel, Knie, Rücken, Hals, Schulter, Ellbogen, Bauch
Dalla ferramenta: Nagel, Schraube, Mutter, Bolzen, Haken, Dübel
Famiglia: Mutter, Vater, Tante, Bruder, Enkel, Schwester, Onkel
Animali: Hahn, Hund, Katze, Pferd, Kuh, Schwein, Ziege
In bagno: Hahn, Waschbecken, Dusche, Spiegel, Handtuch, Seife, Badewanne
Uccelli: Strauß, Eule, Adler, Rabe, Taube, Schwan, Spatz
Fiori: Strauß, Kranz, Rose, Tulpe, Nelke, Lilie
Tempo atmosferico: Regen, Schnee, Nebel, Gewitter, Hagel, Wind, Frost
Entrate: Tor, Tür, Fenster, Luke, Pforte, Eingang
Sul campo di calcio: Tor, Ball, Schiedsrichter, Elfmeter, Ecke, Rasen
Merce: Artikel, Ware, Produkt, Angebot, Erzeugnis
Parti del discorso: Artikel, Verb, Nomen, Adjektiv, Pronomen, Adverb
Alberi: Kiefer, Eiche, Buche, Tanne, Birke, Ahorn, Linde
Nella testa: Kiefer, Zahn, Zunge, Stirn, Schläfe, Schädel
Mare e laghi: See, Meer, Ozean, Teich, Bucht, Fluss
Verdure: Kohl, Möhre, Gurke, Zwiebel, Spinat, Kartoffel, Lauch
Cancellieri: Kohl, Brandt, Merkel, Schröder, Adenauer, Schmidt
Metalli: Eisen, Kupfer, Gold, Silber, Blei, Zinn
Vestiti: Hose, Hemd, Rock, Mantel, Jacke, Kleid, Pullover
Generi musicali: Rock, Jazz, Klassik, Schlager, Pop, Oper
Strumenti musicali: Flügel, Geige, Flöte, Trommel, Harfe, Trompete
Di un uccello: Flügel, Feder, Schnabel, Nest, Kralle, Schwanz
Per scrivere: Feder, Stift, Kugelschreiber, Kreide, Bleistift, Füller
Posate: Gabel, Messer, Löffel, Teller, Tasse, Glas
Bevande: Wasser, Bier, Wein, Milch, Saft, Kaffee, Tee
Mobili: Tisch, Schrank, Bett, Regal, Kommode, Sofa
Mezzi di trasporto: Zug, Bus, Fahrrad, Flugzeug, Schiff, Straßenbahn
Correnti d’aria: Zug, Brise, Böe, Sturm, Orkan
Mesi: März, Mai, Juni, August, Oktober, Dezember
Stagioni e feste: Frühling, Herbst, Ostern, Weihnachten, Silvester
Seguono «Hand»: Schuh, Tuch, Tasche, Werk, Ball, Schrift
Seguono «Kinder»: Garten, Wagen, Arzt, Zimmer, Buch
Precedono «Zeug»: Flug, Fahr, Werk, Spiel, Feuer
Sentimenti: Freude, Angst, Wut, Liebe, Trauer, Stolz, Hoffnung
Insetti: Biene, Fliege, Ameise, Mücke, Käfer, Wespe, Schmetterling
Si portano al collo: Fliege, Krawatte, Schal, Kette, Medaille
Dolci: Kuchen, Torte, Keks, Eis, Praline, Strudel
Freddo: Eis, Schnee, Gletscher, Kühlschrank, Winter, Frost`,
ru: `
Frutta: яблоко, груша, слива, апельсин, лимон, персик, банан
Colori: красный, синий, зелёный, жёлтый, белый, чёрный, серый
Alla porta: замок, ключ, дверь, щеколда, засов
Edifici: замок, дворец, башня, крепость, церковь, вокзал, театр
Acque: ключ, река, озеро, ручей, море, пруд
Del corpo: нос, глаз, рука, колено, спина, шея, плечо
Di una nave: нос, корма, мачта, палуба, якорь, парус
Capelli e attrezzi: коса, причёска, локон, чёлка, хвост
Nell’orto: коса, лопата, грабли, тяпка, лейка, ведро
Della volpe: хвост, лапа, шерсть, пасть, усы, нора
Verdure: лук, морковь, капуста, огурец, картофель, свёкла
Armi: лук, меч, копьё, ружьё, пистолет, кинжал
Pace: мир, согласие, дружба, перемирие, спокойствие
L’universo: мир, космос, планета, вселенная, звезда
Famiglia: мать, отец, брат, сестра, дядя, тётя, бабушка
Animali: собака, кошка, лошадь, корова, медведь, волк, лиса
Uccelli: журавль, ворона, орёл, сова, голубь, лебедь, воробей
Del cantiere: кран, кирпич, цемент, каска, экскаватор
In bagno: кран, зеркало, мыло, полотенце, ванна, душ
Tempo atmosferico: дождь, снег, туман, гроза, ветер, град, мороз
Cibi: хлеб, суп, каша, сыр, мясо, рыба, пирог
Bevande: чай, кофе, вода, молоко, сок, пиво, квас
Vestiti: рубашка, брюки, юбка, пальто, шапка, платье, шарф
Mobili: стол, стул, шкаф, кровать, диван, полка, кресло
Mestieri: врач, учитель, повар, строитель, водитель, портной
Trasporti: поезд, самолёт, автобус, корабль, велосипед, трамвай
Mesi: март, май, июнь, август, октябрь, декабрь
Momenti: весна, осень, утро, вечер, ночь, лето
Metalli: железо, золото, серебро, медь, олово, свинец
Strumenti musicali: скрипка, гитара, труба, барабан, флейта, баян
Tubi e canali: труба, шланг, водопровод, канал, слив
Scacchi: король, ферзь, ладья, слон, конь, пешка
Animali grandi: слон, жираф, бегемот, носорог, верблюд, кит
Barche: ладья, лодка, яхта, катер, байдарка, плот
Fiori: роза, ромашка, тюльпан, гвоздика, лилия, мак
Alberi: берёза, дуб, сосна, ель, клён, липа, тополь
Posate e piatti: вилка, ложка, нож, тарелка, чашка, стакан
Elettricità: вилка, розетка, провод, лампа, выключатель
Sentimenti: радость, страх, гнев, любовь, грусть, зависть
Corsi d’acqua russi: волга, лена, дон, обь, нева, енисей
Nomi di donna: лена, вера, надежда, любовь, анна, ольга
Virtù: вера, надежда, терпение, честность, доброта, смелость
Insetti: муха, пчела, муравей, комар, жук, бабочка
Scuola: урок, тетрадь, учебник, доска, мел, портфель`,
zh: `
Frutta: 苹果, 香蕉, 西瓜, 葡萄, 桃子, 草莓, 橘子
Colori: 红色, 白色, 黑色, 绿色, 蓝色, 黄色
Famiglia: 爸爸, 妈妈, 哥哥, 姐姐, 弟弟, 妹妹, 爷爷, 奶奶
Animali: 老虎, 熊猫, 大象, 猴子, 兔子, 狮子
Mezzi di trasporto: 飞机, 火车, 地铁, 汽车, 自行车, 公共汽车, 船
Hanno 机: 飞机, 手机, 司机, 机会, 机场, 洗衣机, 相机
In casa, elettrici: 电视, 冰箱, 空调, 电脑, 洗衣机, 灯
Hanno 电: 电视, 电脑, 电影, 电话, 电梯, 电池
Mestieri: 医生, 老师, 司机, 警察, 服务员, 律师, 记者
Hanno 生: 医生, 学生, 生日, 生气, 生活, 先生
Bevande: 牛奶, 咖啡, 果汁, 啤酒, 绿茶, 可乐
Vestiti: 衬衫, 裤子, 裙子, 帽子, 袜子, 鞋, 毛衣
Finiscono in 子 ma non sono abiti: 桌子, 椅子, 杯子, 筷子, 盘子, 瓶子
Edifici: 医院, 学校, 银行, 商店, 图书馆, 饭店, 机场
Tempo: 昨天, 今天, 明天, 现在, 上午, 晚上, 去年
Hanno 天: 今天, 天气, 聊天, 春天, 天空, 夏天
Stagioni: 春天, 夏天, 秋天, 冬天
Tempo atmosferico: 下雨, 下雪, 刮风, 晴天, 阴天, 多云
Verbi di movimento: 走路, 跑步, 爬山, 游泳, 跳舞, 散步
Sport: 足球, 篮球, 网球, 乒乓球, 游泳, 跑步, 滑冰
Sentimenti: 高兴, 难过, 生气, 害怕, 紧张, 着急, 满意
Carattere: 聪明, 努力, 热情, 认真, 马虎, 勇敢, 害羞
Del corpo: 眼睛, 耳朵, 鼻子, 头发, 肚子, 嘴巴
Cibi: 面条, 米饭, 包子, 饺子, 蛋糕, 鸡蛋, 面包
Hanno 水: 水果, 水平, 喝水, 香水, 洗澡水, 矿泉水
Paesi: 中国, 美国, 英国, 法国, 德国, 日本, 意大利
Città: 北京, 上海, 广州, 西安, 南京, 香港
Hanno 学: 学生, 大学, 数学, 学习, 留学, 科学
Materie: 数学, 历史, 汉语, 体育, 地理, 音乐
Misure e classificatori: 公斤, 公里, 分钟, 小时, 米, 厘米
Domande: 什么, 怎么, 哪里, 多少, 为什么, 谁
Congiunzioni: 因为, 所以, 虽然, 但是, 如果, 而且
Mobili: 桌子, 椅子, 沙发, 床, 书架, 柜子` };
