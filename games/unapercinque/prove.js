// Il materiale delle prove che portano al duello.

// CORREGGI: la parola fra parentesi quadre è sbagliata; dopo la barra la giusta e due che non c'entrano.
const C = `
Il [Tevere] bagna la città di Torino|Po|Arno|Adige
Alessandro Manzoni ha scritto «I promessi [amici]»|sposi|fratelli|amanti
Cristoforo Colombo arrivò in America nel [1592]|1492|1429|1942
La capitale dell’Australia è [Sydney]|Canberra|Melbourne|Perth
Il fegato si trova sotto le costole, sul lato [sinistro]|destro|frontale|opposto
La Divina Commedia si divide in Inferno, [Limbo] e Paradiso|Purgatorio|Giudizio|Empireo
Il ragno ha [sei] zampe|otto|dieci|quattro
Giulio [Romano] fu ucciso alle Idi di marzo|Cesare|Verne|Andreotti
Le Idi di marzo cadono il [primo] del mese|quindici|venti|dieci
La Gioconda è un dipinto di [Raffaello]|Leonardo|Michelangelo|Tiziano
La Cappella Sistina fu affrescata da [Caravaggio]|Michelangelo|Canova|Bernini
L’acqua bolle a cento gradi al livello del [lago]|mare|fiume|suolo
Lo smeraldo è una pietra preziosa di colore [rosso]|verde|azzurro|giallo
La Mole Antonelliana è il simbolo di [Milano]|Torino|Genova|Bologna
Il pesto alla genovese si fa con il [prezzemolo]|basilico|rosmarino|timo
Nel tiramisù si usano i savoiardi, il caffè e il [burro]|mascarpone|gorgonzola|torrone
Garibaldi partì da [Marsala] con i Mille|Quarto|Teano|Caprera
La Repubblica italiana è nata nel [1861]|1946|1918|1970
Il Colosseo si trova a [Verona]|Roma|Pompei|Capua
Una partita di calcio dura [ottanta] minuti|novanta|cento|settanta
Una squadra di pallavolo ha in campo [cinque] persone|sei|sette|otto
Una squadra di basket ha in campo [sei] persone|cinque|sette|quattro
Il pianeta più grande del Sistema solare è [Saturno]|Giove|Nettuno|Urano
Gli anelli più famosi del Sistema solare sono quelli di [Marte]|Saturno|Venere|Mercurio
Il pianeta più vicino al Sole è [Venere]|Mercurio|Marte|la Terra
Giuseppe Verdi ha composto l’opera «[Tosca]»|Aida|Norma|Turandot
Antonio Vivaldi ha composto «Le quattro [nazioni]»|stagioni|marce|sinfonie
La torre di [Bologna] è famosa perché è pendente|Pisa|Siena|Lucca
Il lago più grande d’Italia è quello di [Como]|Garda|Bolsena|Trasimeno
Il [Tevere] è il fiume più lungo d’Italia|Po|Piave|Ticino
La capitale della Turchia è [Istanbul]|Ankara|Smirne|Adalia
Il fiore del [narciso] diventa un soffione|tarassaco|papavero|tulipano
La balena è un [pesce]|mammifero|rettile|anfibio
Il pinguino vive nell’emisfero [boreale]|australe|orientale|occidentale
Guglielmo [Volta] è legato all’invenzione della radio|Marconi|Galvani|Fermi
Alessandro [Marconi] inventò la pila|Volta|Manzoni|Galilei
La formula dell’acqua è H2O: due atomi di idrogeno e uno di [ozono]|ossigeno|azoto|carbonio
Il violino si suona con quattro [tasti]|corde|pedali|canne
Il pianoforte ha ottantotto [corde]|tasti|pedali|martelli
La bandiera [spagnola] è bianca con un cerchio rosso|giapponese|svizzera|danese
Il canguro porta i piccoli nel [becco]|marsupio|guscio|nido
Lo Stato più piccolo del mondo è [San Marino]|la Città del Vaticano|Monaco|Malta
La montagna più alta del mondo si chiama [Cervino]|Everest|Kilimangiaro|Aconcagua
Il deserto del Sahara è in [Asia]|Africa|Oceania|America
Pinocchio fu scolpito da [Mangiafuoco]|Geppetto|Lucignolo|Ciliegia
Ulisse tornò a [Troia] dopo vent’anni|Itaca|Atene|Sparta
Il cavallo di legno entrò nella città di [Sparta]|Troia|Tebe|Corinto
Dante è accompagnato all’Inferno da [Omero]|Virgilio|Orazio|Ovidio
L’Etna è un vulcano della [Sardegna]|Sicilia|Campania|Calabria
Il Vesuvio domina il golfo di [Taranto]|Napoli|Genova|Trieste
Le api producono il miele a partire dal [polline]|nettare|legno|sale
Le piante assorbono anidride carbonica e liberano [elio]|ossigeno|metano|ozono
Il palio di Siena si corre in piazza del [Duomo]|Campo|Popolo|Comune
La Fontana di Trevi si trova a [Firenze]|Roma|Napoli|Perugia
Charles [Dickens] scrisse «L’origine delle specie»|Darwin|Chaplin|Baudelaire
William Shakespeare ha scritto «Romeo e [Isotta]»|Giulietta|Beatrice|Francesca
La seconda guerra mondiale finì nel [1955]|1945|1939|1918
Il muro di Berlino cadde nel [1999]|1989|1961|1979
Il primo uomo sulla Luna fu Neil [Diamond]|Armstrong|Young|Gagarin
La spezia del risotto alla milanese si chiama [curcuma]|zafferano|paprica|cannella
L’aceto balsamico è un prodotto tipico di [Ferrara]|Modena|Rimini|Piacenza
Il Parlamento italiano è formato da Camera e [Governo]|Senato|Quirinale|Consulta
Il presidente della Repubblica italiana resta in carica [cinque] anni|sette|quattro|nove
Il numero romano C vale [cinquanta]|cento|mille|cinquecento
Un triangolo con tre lati uguali si dice [isoscele]|equilatero|scaleno|rettangolo
Il maratoneta corre per circa [trentadue] chilometri|quarantadue|ventidue|cinquantadue
Il [gambero] ha il corpo molle e otto braccia|polpo|granchio|riccio
La Costituzione italiana entrò in vigore nel [1968]|1948|1938|1958`;
export const CORREGGI = C.trim().split('\n').map(r => { const [f, g, a, b] = r.split('|'); const m = f.match(/^(.*)\[(.+)\](.*)$/); return { f: m[1] + m[2] + m[3], prima: m[1], sb: m[2], dopo: m[3], g, alt: [a, b] }; });

// TRE INDIZI: tre parole, una risposta (la prima) e tre sbagliate.
const I3 = `
Gondola, Leone, Laguna|Venezia|Trieste|Amalfi|Livorno
Tasti, Pedali, Coda|Pianoforte|Bicicletta|Aereo|Pavone
Lisa, Leonardo, Louvre|La Gioconda|La Venere|La Primavera|La Pietà
Mela, Gravità, Inghilterra|Isaac Newton|Steve Jobs|Albert Einstein|Charles Darwin
Baffi, Bombetta, Bastone|Charlie Chaplin|Salvador Dalí|Buster Keaton|Sherlock Holmes
Pipa, Lente, Baker Street|Sherlock Holmes|Hercule Poirot|Il commissario Maigret|Miss Marple
Baffi, Belgio, Delitti|Hercule Poirot|Il tenente Colombo|Il commissario Montalbano|Arsenio Lupin
Rete, Racchetta, Terra rossa|Tennis|Pallavolo|Badminton|Ping pong
Canguro, Koala, Sydney|Australia|Nuova Zelanda|Sudafrica|Canada
Tulipani, Mulini, Biciclette|Paesi Bassi|Belgio|Danimarca|Svizzera
Fado, Lisbona, Azulejos|Portogallo|Spagna|Brasile|Argentina
Tango, Pampa, Buenos Aires|Argentina|Cile|Messico|Cuba
Orologi, Cioccolato, Guglielmo Tell|Svizzera|Austria|Belgio|Germania
Sushi, Kimono, Fuji|Giappone|Cina|Corea|Thailandia
Piramidi, Nilo, Faraone|Egitto|Messico|Sudan|Marocco
Aquila, Zeus, Fulmine|Giove|Marte|Mercurio|Saturno
Ali, Messaggi, Dèi|Mercurio|Cupido|Icaro|Pegaso
Scoppio, Lava, Cratere|Vulcano|Meteorite|Bomba|Geyser
Ghiande, Sughero, Bosco|Quercia|Castagno|Pino|Faggio
Aghi, Pigne, Resina|Pino|Cactus|Istrice|Ulivo
Spine, Deserto, Acqua|Cactus|Rosa|Riccio|Cammello
Vasca, Cuffia, Stile libero|Nuoto|Danza|Equitazione|Sci
Scarpette, Tutù, Sbarra|Danza|Ginnastica|Pattinaggio|Teatro
Do, Re, Mi|Note|Pronomi|Regni|Vocali
Alfiere, Torre, Arrocco|Scacchi|Castello|Dama|Bandiera
Bastoni, Coppe, Denari|Carte|Trofei|Dadi|Monete
Quirinale, Colosseo, Trastevere|Roma|Napoli|Firenze|Torino
Navigli, Scala, Panettone|Milano|Torino|Bologna|Verona
Arena, Adige, Giulietta|Verona|Trento|Padova|Mantova
Vesuvio, Pizza, San Gennaro|Napoli|Catania|Salerno|Palermo
Tortellini, Portici, Due Torri|Bologna|Modena|Parma|Ferrara
Sassi, Basilicata, Rupe|Matera|Potenza|Lecce|Cosenza
Trulli, Taranta, Orecchiette|Puglia|Calabria|Molise|Sicilia
Mirto, Nuraghe, Pecorino|Sardegna|Sicilia|Toscana|Corsica
Cannoli, Etna, Pupi|Sicilia|Campania|Calabria|Sardegna
Balena, Burattino, Fata|Pinocchio|Peter Pan|Moby Dick|Cenerentola
Scarpetta, Zucca, Mezzanotte|Cenerentola|Biancaneve|La Bella addormentata|Raperonzolo
Mela, Nani, Specchio|Biancaneve|Cenerentola|Alice|Raperonzolo
Coniglio, Cappellaio, Regina|Alice|Dorothy|Biancaneve|Mary Poppins
Uncino, Fate, Ombra|Peter Pan|Robin Hood|Aladino|Pinocchio
Arco, Foresta, Sherwood|Robin Hood|Guglielmo Tell|Tarzan|Re Artù
Excalibur, Merlino, Ginevra|Re Artù|Robin Hood|Carlo Magno|Ivanhoe
Elba, Waterloo, Sant’Elena|Napoleone|Garibaldi|Nelson|Luigi XVI
Camicia rossa, Caprera, Mille|Giuseppe Garibaldi|Giuseppe Mazzini|Camillo Cavour|Nino Bixio
Elefanti, Alpi, Cartagine|Annibale|Scipione|Giulio Cesare|Alessandro Magno
Rubicone, Gallia, Bruto|Giulio Cesare|Nerone|Augusto|Annibale
Aspide, Nilo, Marco Antonio|Cleopatra|Nefertiti|Didone|Messalina
Orecchio, Girasoli, Arles|Vincent van Gogh|Paul Gauguin|Claude Monet|Pablo Picasso
Guernica, Cubismo, Malaga|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco Goya
Orologi molli, Baffi, Surrealismo|Salvador Dalí|René Magritte|Pablo Picasso|Joan Miró
Tesi, Lode, Alloro|Laurea|Pagella|Battesimo|Patente
Sordità, Nona, Bonn|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Giuseppe Verdi
Salisburgo, Requiem, Bambino prodigio|Wolfgang Amadeus Mozart|Franz Schubert|Ludwig van Beethoven|Antonio Salieri
Cigno, Schiaccianoci, Russia|Čajkovskij|Chopin|Stravinskij|Rachmaninov
Miele, Alveare, Pungiglione|Ape|Vespa|Formica|Calabrone
Diga, Coda piatta, Tronchi|Castoro|Lontra|Marmotta|Ornitorinco
Inchiostro, Tentacoli, Ventose|Polpo|Medusa|Stella marina|Granchio
Proboscide, Zanne, Savana|Elefante|Rinoceronte|Tricheco|Ippopotamo
Strisce, Savana, Zoccoli|Zebra|Tigre|Gazzella|Tasso
Bambù, Cina, Occhi neri|Panda|Koala|Lemure|Orso bruno
Scheletro, Falce, Settimo sigillo|La Morte|Il Tempo|Il contadino|Il cavaliere
Bussola, Stella, Orso polare|Nord|Sud|Mare|Cielo`;
export const INDIZI = I3.trim().split('\n').map(r => { const [q, g, ...alt] = r.split('|'); return { q: q.split(', '), g, alt }; });

// QUATTRO DATE: anno e fatto.
const D = `
476|cade l’Impero romano d’Occidente
800|Carlo Magno è incoronato imperatore
1066|si combatte la battaglia di Hastings
1215|in Inghilterra si firma la Magna Carta
1265|nasce Dante Alighieri
1321|muore Dante Alighieri
1347|la peste nera arriva in Sicilia
1452|nasce Leonardo da Vinci
1453|gli Ottomani prendono Costantinopoli
1492|Colombo arriva in America
1498|Vasco da Gama arriva in India
1504|il David di Michelangelo è mostrato a Firenze
1517|Lutero diffonde le sue 95 tesi
1519|muore Leonardo da Vinci
1564|nascono Galileo e Shakespeare
1571|si combatte la battaglia di Lepanto
1582|entra in uso il calendario gregoriano
1600|Giordano Bruno è messo al rogo
1610|Galileo annuncia le lune di Giove
1616|muore William Shakespeare
1666|Londra brucia nel grande incendio
1683|Vienna resiste all’assedio ottomano
1755|un terremoto distrugge Lisbona
1756|nasce Wolfgang Amadeus Mozart
1770|nasce Ludwig van Beethoven
1776|gli Stati Uniti si dichiarano indipendenti
1778|a Milano si inaugura il Teatro alla Scala
1783|una mongolfiera porta in volo i primi uomini
1789|a Parigi si assalta la Bastiglia
1797|nasce a Reggio Emilia il Tricolore
1800|Alessandro Volta annuncia la pila
1804|Napoleone diventa imperatore
1813|nasce Giuseppe Verdi
1815|Napoleone è sconfitto a Waterloo
1821|muore Napoleone
1839|apre la ferrovia Napoli–Portici
1848|a Milano si combattono le Cinque giornate
1859|Darwin pubblica «L’origine delle specie»
1860|Garibaldi parte con i Mille
1861|nasce il Regno d’Italia
1865|Abraham Lincoln è assassinato
1869|si inaugura il Canale di Suez
1870|i bersaglieri entrano a Roma da Porta Pia
1871|va in scena l’«Aida» al Cairo
1876|Bell brevetta il telefono
1883|esce in volume «Pinocchio»
1889|Parigi inaugura la torre Eiffel
1895|i fratelli Lumière mostrano il cinematografo
1896|Atene ospita le prime Olimpiadi moderne
1899|nasce la Fiat a Torino
1901|muore Giuseppe Verdi
1903|i fratelli Wright volano con un aeroplano
1908|un terremoto distrugge Messina e Reggio
1909|si corre il primo Giro d’Italia
1911|la Gioconda è rubata dal Louvre
1912|affonda il Titanic
1914|comincia la prima guerra mondiale
1915|l’Italia entra nella prima guerra mondiale
1917|in Russia scoppia la Rivoluzione d’ottobre
1918|finisce la prima guerra mondiale
1922|si trova la tomba di Tutankhamon
1928|Fleming scopre la penicillina
1929|crolla la Borsa di Wall Street
1930|si giocano i primi Mondiali di calcio
1934|l’Italia vince i suoi primi Mondiali di calcio
1937|Picasso dipinge «Guernica»
1939|comincia la seconda guerra mondiale
1940|l’Italia entra nella seconda guerra mondiale
1943|l’Italia firma l’armistizio di Cassibile
1944|gli Alleati sbarcano in Normandia
1945|finisce la seconda guerra mondiale
1946|gli italiani scelgono la Repubblica
1948|entra in vigore la Costituzione italiana
1949|un incidente aereo a Superga uccide il Grande Torino
1951|si tiene il primo Festival di Sanremo
1953|si conquista la vetta dell’Everest
1954|comincia la televisione in Italia
1957|a Roma si firma il trattato della CEE
1958|Modugno canta «Nel blu dipinto di blu» a Sanremo
1960|Roma ospita le Olimpiadi estive
1961|Gagarin vola nello spazio
1963|è ucciso John Fitzgerald Kennedy
1966|l’alluvione colpisce Firenze
1967|a Città del Capo si trapianta un cuore
1968|l’Italia di calcio vince i suoi primi Europei
1969|gli astronauti camminano sulla Luna
1970|si gioca Italia–Germania 4 a 3
1974|gli italiani votano sul divorzio
1976|un terremoto colpisce il Friuli
1978|è rapito Aldo Moro
1980|un terremoto colpisce l’Irpinia
1981|Carlo sposa Diana
1982|l’Italia vince i Mondiali in Spagna
1985|Gorbačëv arriva alla guida dell’URSS
1986|esplode il reattore di Chernobyl
1989|cade il muro di Berlino
1990|l’Italia ospita i Mondiali delle «notti magiche»
1991|si scioglie l’Unione Sovietica
1994|Nelson Mandela diventa presidente
1996|nasce la pecora Dolly
1997|Dario Fo vince il Nobel per la letteratura
1998|muore Lucio Battisti
2002|gli euro arrivano nei portafogli
2004|nasce Facebook
2005|muore Giovanni Paolo II
2006|Torino ospita le Olimpiadi invernali
2007|si presenta il primo iPhone
2009|un terremoto colpisce L’Aquila
2011|si festeggiano i 150 anni dell’Unità d’Italia
2012|naufraga la Costa Concordia
2013|Benedetto XVI lascia il pontificato
2015|Milano ospita l’Expo
2018|crolla il ponte Morandi a Genova
2019|brucia Notre-Dame a Parigi
2020|l’Italia si chiude in casa per la pandemia
2021|i Måneskin vincono l’Eurovision
2022|muore la regina Elisabetta II
2024|Parigi ospita di nuovo le Olimpiadi`;
export const DATE = D.trim().split('\n').map(r => { const [a, f] = r.split('|'); return { a: +a, f }; });

// LA SCINTILLA: otto giuste e una sbagliata (la prima).
const S9 = `
Regioni italiane|Salento|Umbria|Molise|Liguria|Marche|Lazio|Veneto|Calabria|Abruzzo
Capitali europee|Barcellona|Oslo|Praga|Vienna|Lisbona|Atene|Dublino|Varsavia|Helsinki
Pianeti del Sistema solare|Orione|Marte|Venere|Giove|Saturno|Urano|Nettuno|Terra|Mercurio
Segni dello zodiaco|Lupo|Ariete|Toro|Gemelli|Cancro|Leone|Vergine|Bilancia|Scorpione
I sette nani e Biancaneve|Pisellino|Brontolo|Eolo|Mammolo|Pisolo|Gongolo|Cucciolo|Dotto|Biancaneve
Città della Toscana|Perugia|Siena|Pisa|Lucca|Livorno|Arezzo|Grosseto|Pistoia|Prato
Città della Sicilia|Crotone|Catania|Trapani|Ragusa|Siracusa|Enna|Messina|Agrigento|Palermo
Opere di Giuseppe Verdi|Tosca|Aida|Nabucco|Rigoletto|Otello|Falstaff|Macbeth|Ernani|La traviata
Opere di Giacomo Puccini|Nabucco|Tosca|Turandot|La bohème|Madama Butterfly|Manon Lescaut|Il tabarro|Gianni Schicchi|Suor Angelica
Tragedie e commedie di Shakespeare|Tartufo|Amleto|Otello|Macbeth|Re Lear|La tempesta|Romeo e Giulietta|La bisbetica domata|Riccardo III
Strumenti a corda|Oboe|Violino|Viola|Arpa|Chitarra|Mandolino|Liuto|Violoncello|Contrabbasso
Strumenti a fiato|Timpano|Flauto|Tromba|Clarinetto|Oboe|Fagotto|Corno|Trombone|Sassofono
Strumenti a percussione|Fisarmonica|Tamburo|Piatti|Xilofono|Timpano|Triangolo|Grancassa|Tamburello|Marimba
Mammiferi|Pinguino|Delfino|Pipistrello|Balena|Riccio|Lontra|Foca|Canguro|Elefante
Uccelli|Pipistrello|Struzzo|Pinguino|Gufo|Picchio|Merlo|Fenicottero|Falco|Colibrì
Insetti|Ragno|Ape|Formica|Mosca|Grillo|Farfalla|Coccinella|Libellula|Zanzara
Rettili|Salamandra|Vipera|Iguana|Geco|Coccodrillo|Tartaruga|Camaleonte|Cobra|Lucertola
Alberi|Edera|Faggio|Abete|Quercia|Pioppo|Betulla|Tiglio|Acero|Larice
Fiori|Muschio|Tulipano|Iris|Orchidea|Papavero|Garofano|Narciso|Giglio|Peonia
Frutti|Scalogno|Mango|Kiwi|Papaya|Fico|Nespola|Albicocca|Melograno|Lampone
Formaggi|Speck|Asiago|Taleggio|Pecorino|Fontina|Gorgonzola|Provolone|Montasio|Castelmagno
Formati di pasta|Grissini|Penne|Rigatoni|Fusilli|Orecchiette|Trofie|Linguine|Paccheri|Farfalle
Vini italiani|Porto|Barolo|Chianti|Amarone|Barbera|Lambrusco|Vermentino|Primitivo|Prosecco
Pesci|Polpo|Branzino|Orata|Tonno|Sogliola|Trota|Merluzzo|Sardina|Cernia
Monete di oggi o di ieri|Pinta|Lira|Marco|Franco|Dollaro|Yen|Rublo|Peseta|Dracma
Imperatori romani|Cicerone|Nerone|Traiano|Adriano|Tiberio|Caligola|Augusto|Claudio|Costantino
Dèi e dee dell’Olimpo greco|Ulisse|Zeus|Era|Apollo|Atena|Ares|Afrodite|Ermes|Artemide
I vizi capitali: uno compare con due nomi|Bugia|Ira|Gola|Invidia|Accidia|Avarizia|Superbia|Lussuria|Pigrizia
Sport olimpici|Bocce|Nuoto|Scherma|Judo|Canottaggio|Tennis|Atletica|Pallavolo|Ciclismo
Stili e gare di nuoto|Carpiato|Rana|Dorso|Farfalla|Stile libero|Staffetta|Misti|Fondo|50 metri
Elementi chimici|Ruggine|Ferro|Oro|Elio|Carbonio|Ossigeno|Zinco|Rame|Iodio
Ossa del corpo|Bicipite|Femore|Tibia|Omero|Radio|Ulna|Rotula|Clavicola|Costola
Muscoli del corpo|Perone|Bicipite|Tricipite|Quadricipite|Deltoide|Trapezio|Diaframma|Gluteo|Pettorale
Isole italiane|Corsica|Elba|Capri|Ischia|Lipari|Ustica|Lampedusa|Procida|Ponza
Fiumi italiani|Garda|Po|Arno|Tevere|Adige|Ticino|Piave|Adda|Volturno
Laghi italiani|Piave|Garda|Como|Trasimeno|Bolsena|Bracciano|Iseo|Lugano|Orta
Stati dell’Africa|Nepal|Kenya|Egitto|Marocco|Senegal|Ghana|Etiopia|Nigeria|Tunisia
Stati dell’America del Sud|Cuba|Brasile|Perù|Cile|Bolivia|Uruguay|Ecuador|Colombia|Paraguay
Stati dell’Asia|Sudan|Vietnam|India|Mongolia|Giappone|Nepal|Laos|Iraq|Malesia
Personaggi di «Pinocchio»|Peter Pan|Geppetto|Mangiafuoco|Lucignolo|La Volpe|Il Gatto|Il Grillo|La Fata Turchina|Mastro Ciliegia
Personaggi dei «Promessi sposi»|Beatrice|Renzo|Lucia|Agnese|Don Abbondio|Perpetua|Fra Cristoforo|Don Rodrigo|L’Innominato
Film di Federico Fellini|Ladri di biciclette|La strada|Amarcord|Otto e mezzo|La dolce vita|I vitelloni|Le notti di Cabiria|Ginger e Fred|Il bidone
Figure e corpi della geometria|Angoliera|Rombo|Trapezio|Cerchio|Cubo|Cono|Sfera|Pentagono|Piramide
Ruoli e figure del teatro|Arbitro|Regista|Attore|Scenografo|Costumista|Suggeritore|Mimo|Comparsa|Macchinista
Parole che si leggono anche al contrario|Torta|Anna|Oro|Otto|Osso|Ossesso|Ingegni|Radar|Kayak
Verbi all’infinito|Altare|Andare|Bere|Dormire|Correre|Finire|Leggere|Volare|Tacere
Carte del mazzo italiano e di quello francese|Alfiere|Asso|Fante|Re|Donna|Cavallo|Sette|Jolly|Dieci
Mestieri della cucina e della tavola|Maniscalco|Cuoco|Cameriere|Pasticciere|Fornaio|Sommelier|Lavapiatti|Pizzaiolo|Gelataio`;
export const SCINTILLE = S9.trim().split('\n').map(r => { const [q, no, ...si] = r.split('|'); return { q, no, si }; });

// DUELLO: parola da scrivere e definizione.
const DU = `
ancora=Trattiene la nave|faro=Fa luce ai naviganti|remo=Spinge la barca|vela=Prende il vento|timone=Serve a tenere la rotta|porto=Accoglie le navi|isola=Terra circondata dal mare|marea=Sale e scende per colpa della Luna
pilota=Guida l’aereo|valigia=Si riempie prima di partire|passaporto=Si mostra alla frontiera|biglietto=Si compra per viaggiare|stazione=Ci si fermano i treni|binario=Ci corre sopra il treno|semaforo=Rosso, giallo e verde|casello=Ci si paga l’autostrada
chitarra=Ha sei corde e una cassa|tamburo=Si suona con le bacchette|violino=Si suona con l’archetto|flauto=Ci si soffia dentro per suonarlo|orchestra=La guida un direttore|spartito=Ci sono scritte le note|tenore=Canta con voce maschile acuta|soprano=Canta con voce femminile acuta
sipario=Si apre all’inizio dello spettacolo|platea=I posti in basso a teatro|regista=Dirige il film|copione=Ci sono scritte le battute|applauso=Lo fa il pubblico contento|comparsa=Appare nel film e non parla|trama=Il racconto di un film in poche parole|costume=Si indossa in scena o al mare
giraffa=Ha il collo più lungo di tutti|cammello=Ha due gobbe|zebra=È a strisce bianche e nere|pavone=Fa la ruota|gufo=Uccello che veglia la notte|castoro=Costruisce dighe|riccio=Si chiude a palla e punge|lepre=Corre più del coniglio
talpa=Scava gallerie nel prato|cicala=Canta tutta l’estate|bruco=Diventerà farfalla|vipera=Serpente velenoso dei nostri monti|delfino=Salta fra le onde ed è molto intelligente|squalo=Ha la pinna che fa paura|granchio=Cammina di lato|medusa=Trasparente, in mare punge
quercia=Fa le ghiande|cactus=Vive con pochissima acqua|edera=Si arrampica sui muri|girasole=Fiore che segue la luce|papavero=Fiore rosso dei campi|ortica=Se la tocchi brucia|trifoglio=Con quattro foglie porta fortuna|muschio=Morbido e verde, si usa nel presepe
basilico=Serve per il pesto|zafferano=Colora il risotto alla milanese|lievito=Fa crescere il pane|farina=Si ottiene macinando il grano|mortadella=Salume famoso di Bologna|lasagna=Pasta al forno a strati|panettone=Dolce milanese di Natale|cannolo=Dolce siciliano con la ricotta
gelato=Si mangia nel cono|frittata=Si fa sbattendo le uova|brodo=Ci nuotano i tortellini|insalata=Si condisce con olio e aceto|marmellata=Frutta e zucchero sul pane|origano=Profuma la pizza|tartufo=Si cerca con il cane|polenta=Gialla, si gira nel paiolo
martello=Batte sui chiodi|cacciavite=Gira e stringe|forbici=Tagliano la carta|scala=Serve per salire|chiave=Apre la porta|lampada=Fa luce in casa|tenda=Si chiude davanti alla finestra|tappeto=Si stende sul pavimento
cuscino=Ci si appoggia la testa|frigorifero=Tiene freddo il cibo|specchio=Riflette chi lo guarda|orologio=Segna le ore|ombrello=Si apre quando piove|cappotto=Si indossa in inverno|sciarpa=Tiene caldo il collo|stivale=Calzatura che sale lungo la gamba
bottone=Entra nell’asola|cravatta=Si annoda al collo della camicia|occhiali=Aiutano a vedere meglio|anello=Si porta al dito|collana=Si porta al collo|orecchino=Si porta al lobo|corona=Sta in testa al re|guanto=Copre la mano
femore=L’osso più lungo del corpo|polmone=Si riempie d’aria|cuore=Batte giorno e notte|gomito=Piega il braccio|ginocchio=Piega la gamba|caviglia=Sta fra gamba e piede|sopracciglio=Arco di peli sopra l’occhio|scheletro=L’insieme delle ossa
vulcano=Può eruttare lava|terremoto=Fa tremare il suolo|fulmine=Arriva prima del tuono|arcobaleno=Compare dopo la pioggia|nebbia=Non fa vedere la strada|valanga=Massa di neve che precipita|ghiacciaio=Fiume di ghiaccio in montagna|cascata=Acqua che precipita
deserto=Ci sono dune e poca acqua|oasi=Verde in mezzo alle dune|foresta=Un bosco molto grande|collina=Più bassa di una montagna|pianura=Terra tutta piatta|sorgente=Dove nasce il fiume|foce=Dove il fiume finisce|valle=Sta fra due monti
sindaco=Guida il comune|giudice=Emette la sentenza|chirurgo=Opera in ospedale|farmacista=Vende medicine|idraulico=Ripara i tubi|falegname=Lavora il legno|astronauta=Viaggia nello spazio|giornalista=Scrive le notizie
calzolaio=Ripara le scarpe|sarto=Cuce gli abiti|bagnino=Salva chi annega|vigile=Dirige il traffico|architetto=Progetta le case|archeologo=Scava per trovare il passato|fornaio=Lavora di notte per il pane|detective=Indaga sul delitto
arbitro=Fischia durante la partita|portiere=L’unico che usa le mani nel calcio|rigore=Si tira da undici metri|maratona=Corsa di oltre quarantadue chilometri|trampolino=Da lì ci si tuffa|racchetta=Serve per giocare a tennis|canestro=Ci si tira la palla nel basket|medaglia=Si vince sul podio
gladiatore=Combatteva nel Colosseo|faraone=Regnava sull’antico Egitto|piramide=Tomba degli antichi re d’Egitto|castello=Ha torri e ponte levatoio|armatura=Proteggeva il cavaliere|trono=Ci siede il re|tesoro=Lo nascondevano i pirati|mummia=Avvolta nelle bende
drago=Sputa fuoco nelle fiabe|strega=Vola sulla scopa|sirena=Metà donna e metà pesce|fantasma=Si aggira nel castello di notte|gigante=Altissimo personaggio delle fiabe|fata=Ha la bacchetta magica|vampiro=Teme l’aglio e la luce|pirata=Ha la bandiera con il teschio`;
export const DUELLI = DU.trim().split(/\n|\|/).map(x => { const k = x.indexOf('='); return { p: x.slice(0, k), d: x.slice(k + 1) }; });
