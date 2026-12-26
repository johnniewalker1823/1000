// I finali: una parola e cinque indizi. Ogni indizio porta il legame scritto per esteso, che si legge alla fine.
const T = `
acqua|Santa=acqua santa|Buco=fare un buco nell’acqua|Mulino=portare acqua al proprio mulino|Alta=l’acqua alta a Venezia|Bicchiere=perdersi in un bicchier d’acqua
fuoco|Mano=mettere la mano sul fuoco|Paglia=un fuoco di paglia|Vigili=i vigili del fuoco|Arma=un’arma da fuoco|Carne=mettere troppa carne al fuoco
mano|Vernice=una mano di vernice|Bomba=una bomba a mano|Lava=una mano lava l’altra|Carte=una mano di carte|Freno=il freno a mano
testa|Croce=testa o croce|Mal=mal di testa|Serie=testa di serie|Rapa=testa di rapa|Muro=battere la testa contro il muro
occhio|Bue=uovo all’occhio di bue|Pesce=l’occhio di pesce del fotografo|Ciclone=nell’occhio del ciclone|Dente=occhio per occhio, dente per dente|Croce=a occhio e croce
cuore|Amico=l’amico del cuore|Carciofo=il cuore di carciofo|De Amicis=«Cuore» di Edmondo De Amicis|Pace=mettersi il cuore in pace|Aperto=un intervento a cuore aperto
naso|Palmo=restare con un palmo di naso|Pinocchio=il naso di Pinocchio|Soffiare=soffiarsi il naso|Mosca=far saltare la mosca al naso|Aria=camminare con il naso all’aria
bocca|Leone=la bocca di leone, un fiore|Acquolina=l’acquolina in bocca|Lupo=in bocca al lupo|Verità=la Bocca della Verità a Roma|De André=«Bocca di Rosa»
lingua|Madre=la lingua madre|Salmistrata=la lingua salmistrata|Terra=una lingua di terra|Punta=averlo sulla punta della lingua|Morta=il latino, una lingua morta
orecchio|Pulce=mettere la pulce nell’orecchio|Assoluto=l’orecchio assoluto|Elefante=la cotoletta a orecchio d’elefante|Suonare=suonare a orecchio|Van Gogh=Van Gogh si tagliò un orecchio
dente|Leone=il dente di leone, cioè il tarassaco|Lingua=la lingua batte dove il dente duole|Latte=il dente da latte|Giudizio=il dente del giudizio|Pasta=la pasta al dente
piede|Libero=a piede libero|Guerra=essere sul piede di guerra|Porco=il piede di porco dello scassinatore|Atleta=il piede d’atleta|Misura=il piede, unità di misura inglese
gamba|Tavolo=la gamba del tavolo|Passo=fare il passo più lungo della gamba|Persona=una persona in gamba|Legno=la gamba di legno del pirata|Gesso=la gamba ingessata
braccio|Ferro=il braccio di ferro|Mare=un braccio di mare|Destro=essere il braccio destro di qualcuno|Gru=il braccio della gru|Morte=il braccio della morte
dito|Luna=guardare il dito e non la luna|Moglie=tra moglie e marito non mettere il dito|Piaga=mettere il dito nella piaga|Anello=l’anello al dito|Medio=il dito medio
spalla|Comico=la spalla del comico|Cotta=la spalla cotta, un salume|Piangere=piangere sulla spalla di qualcuno|Ponte=la spalla del ponte|Violino=il violino di spalla
schiena|Pugnalata=una pugnalata alla schiena|Asino=il ponte a schiena d’asino|Brivido=un brivido lungo la schiena|Mal=mal di schiena|Dritta=tenere la schiena dritta
pelle|Oca=la pelle d’oca|Orso=vendere la pelle dell’orso prima di averlo preso|Giacca=la giacca di pelle|Amici=amici per la pelle|Secca=la pelle secca
sangue|Freddo=a sangue freddo|Donatore=il donatore di sangue|Blu=avere il sangue blu|Mente=buon sangue non mente|Rapa=cavare sangue da una rapa
osso|Duro=un osso duro|Sacro=l’osso sacro|Ridotto=ridotto all’osso|Mollare=mollare l’osso|Prosciutto=il prosciutto con l’osso
pane|Vino=dire pane al pane e vino al vino|Denti=pane per i suoi denti|Volpe=mangiare pane e volpe|Grattugiato=il pane grattugiato|Azzimo=il pane azzimo
vino|Botte=nella botte piccola c’è il vino buono|Rosso=il vino rosso|Verità=in vino veritas|Cana=l’acqua mutata in vino alle nozze di Cana|Oste=chiedere all’oste se il vino è buono
sale|Zucca=avere sale in zucca|Pepe=sale e pepe|Grosso=il sale grosso|Miniera=la miniera di sale|Rovesciare=rovesciare il sale porta sfortuna
latte|Cocco=il latte di cocco|Versato=piangere sul latte versato|Ginocchia=far venire il latte alle ginocchia|Dente=il dente da latte|Miele=latte e miele
uovo|Colombo=l’uovo di Colombo|Pelo=cercare il pelo nell’uovo|Gallina=meglio un uovo oggi che una gallina domani|Pasqua=l’uovo di Pasqua|Sodo=l’uovo sodo
olio|Ricino=l’olio di ricino|Santo=l’olio santo|Tela=un olio su tela|Macchia=allargarsi a macchia d’olio|Liscio=liscio come l’olio
aceto|Balsamico=l’aceto balsamico|Mele=l’aceto di mele|Insalata=l’insalata con olio e aceto|Madre=la madre dell’aceto|Vino=l’aceto di vino
pepe|Rosa=il pepe rosa|Cacio=la pasta cacio e pepe|Sale=sale e pepe|Tutto=essere tutto pepe|Macinare=il pepe macinato al momento
zucchero|Filato=lo zucchero filato|Velo=lo zucchero a velo|Canna=lo zucchero di canna|Carta=color carta da zucchero|Zolletta=la zolletta di zucchero
caffè|Corretto=il caffè corretto|Chicco=il chicco di caffè|Orzo=il caffè d’orzo|Sospeso=il caffè sospeso di Napoli|Fondi=leggere i fondi di caffè
torta|Ciliegina=la ciliegina sulla torta|Fetta=una fetta di torta|Nonna=la torta della nonna|Candeline=le candeline sulla torta|Faccia=la torta in faccia
minestra|Finestra=o mangi questa minestra o salti dalla finestra|Riscaldata=una minestra riscaldata|Solita=è sempre la solita minestra|Cucchiaio=la minestra si mangia con il cucchiaio|Verdure=la minestra di verdure
formaggio|Topo=il topo e il formaggio|Buchi=il formaggio con i buchi|Fuso=il formaggio fuso|Contadino=non far sapere al contadino quant’è buono il formaggio con le pere|Grattugia=grattugiare il formaggio
pasta|Frolla=la pasta frolla|Dente=la pasta al dente|Mandorle=la pasta di mandorle|Mani=avere le mani in pasta|Sale=la pasta di sale
pizza|Margherita=la pizza margherita|Legna=la pizza cotta nel forno a legna|Stagioni=la pizza quattro stagioni|Cartone=il cartone della pizza|Noia=che pizza!
riso|Venere=il riso Venere|Stolti=il riso abbonda sulla bocca degli stolti|Sposi=il riso lanciato agli sposi|Amaro=«Riso amaro», il film|Mondine=le mondine nelle risaie
patata|Bollente=una patata bollente|Dolce=la patata dolce|Spirito=una battuta con lo spirito di patata|Fritta=la patata fritta|Novella=la patata novella
cipolla|Taschino=la cipolla, l’orologio da taschino|Piangere=la cipolla fa piangere|Tropea=la cipolla rossa di Tropea|Vestirsi=vestirsi a cipolla|Zuppa=la zuppa di cipolla
pomodoro|San Marzano=il pomodoro San Marzano|Concentrato=il concentrato di pomodoro|Arrossire=diventare rosso come un pomodoro|Pelati=i pelati, pomodori senza buccia|Pachino=il pomodoro di Pachino
carota|Bastone=il bastone e la carota|Coniglio=il coniglio e la carota|Pelo=«Pel di Carota»|Neve=la carota, naso del pupazzo di neve|Soffritto=sedano, carota e cipolla nel soffritto
mela|Adamo=la mela di Adamo ed Eva|Newton=la mela di Newton|Medico=una mela al giorno toglie il medico di torno|Marcia=la mela marcia|Biancaneve=la mela avvelenata di Biancaneve
banana|Buccia=scivolare su una buccia di banana|Split=la banana split|Warhol=la banana di Andy Warhol|Scimmia=la scimmia e la banana|Casco=una banana del casco
limone|Spremuto=spremuto come un limone|Tè=il tè al limone|Scorza=la scorza di limone|Sorbetto=il sorbetto al limone|Amalfi=il limone di Amalfi
uva|Volpe=la volpe e l’uva|Passa=l’uva passa|Vendemmia=l’uva della vendemmia|Grappolo=il grappolo d’uva|Capodanno=dodici chicchi d’uva a Capodanno
noce|Moscata=la noce moscata|Cocco=la noce di cocco|Vitello=la noce di vitello|Burro=una noce di burro|Gheriglio=il gheriglio della noce
castagne|Fuoco=togliere le castagne dal fuoco|Riccio=il riccio delle castagne|Farina=la farina di castagne|San Martino=castagne e vino a San Martino|Caldarroste=castagne arrostite sul fuoco
fungo|Atomico=il fungo atomico|Cappello=il cappello del fungo|Porcino=il fungo porcino|Velenoso=il fungo velenoso|Unghia=il fungo dell’unghia
sole|Colpo=un colpo di sole|Occhiali=gli occhiali da sole|Ore=«Il Sole 24 Ore»|Eclissi=l’eclissi di sole|Re=il Re Sole
luna|Miele=la luna di miele|Park=il luna park|Pozzo=vedere la luna nel pozzo|Storta=avere la luna storta|Armstrong=Armstrong sulla Luna
stella|Cometa=la stella cometa|Alpina=la stella alpina|Marina=la stella marina|Cinema=una stella del cinema|Sceriffo=la stella dello sceriffo
cielo|Settimo=essere al settimo cielo|Pecorelle=cielo a pecorelle, acqua a catinelle|Dito=toccare il cielo con un dito|Stanza=«Il cielo in una stanza»|Stellato=il cielo stellato
terra|Promessa=la terra promessa|Siena=la terra di Siena, un colore|Piedi=con i piedi per terra|Mezzo=la Terra di Mezzo di Tolkien|Fuoco=la Terra del Fuoco
mare|Goccia=una goccia nel mare|Mal=mal di mare|Frutti=i frutti di mare|Dire=tra il dire e il fare c’è di mezzo il mare|Tranquillità=il Mare della Tranquillità, sulla Luna
montagna|Topolino=la montagna ha partorito un topolino|Maometto=se la montagna non va da Maometto|Incantata=«La montagna incantata»|Mal=mal di montagna|Guida=la guida di montagna
isola|Tesoro=«L’isola del tesoro»|Famosi=«L’isola dei famosi»|Felice=un’isola felice|Pedonale=l’isola pedonale|Deserta=l’isola deserta
fiume|Letto=il letto del fiume|Piena=il fiume in piena|Parole=un fiume di parole|Croazia=Fiume, città della Croazia|Romanzo=un romanzo fiume
lago|Cigni=«Il lago dei cigni»|Sangue=un lago di sangue|Garda=il lago di Garda|Mostro=il mostro del lago di Loch Ness|Salato=il Grande Lago Salato
ponte|Levatoio=il ponte levatoio|Sospiri=il Ponte dei Sospiri|Dentista=il ponte messo dal dentista|Vacanza=fare il ponte tra due feste|Nave=il ponte della nave
strada|Maestra=la strada maestra|Vecchia=chi lascia la strada vecchia per la nuova|Artista=l’artista di strada|Codice=il codice della strada|Fellini=«La strada» di Federico Fellini
porta|Blindata=la porta blindata|Santa=la Porta Santa|Accanto=chi abita alla porta accanto|Girevole=la porta girevole dell’albergo|Sbattere=sbattere la porta in faccia
finestra|Minestra=o mangi questa minestra o salti dalla finestra|Cortile=«La finestra sul cortile»|Davanzale=il davanzale della finestra|Soldi=buttare i soldi dalla finestra|Persiana=la persiana della finestra
casa|Dolce=casa dolce casa|Chiesa=tutto casa e chiesa|Cura=la casa di cura|Bianca=la Casa Bianca|Popolare=la casa popolare
tetto|Gatta=«La gatta sul tetto che scotta»|Tegola=la tegola del tetto|Mondo=il tetto del mondo|Spesa=il tetto di spesa|Violinista=«Il violinista sul tetto»
muro|Pianto=il Muro del Pianto|Berlino=il muro di Berlino|Suono=il muro del suono|Orologio=l’orologio a muro|Gomma=un muro di gomma
scala|Milano=la Scala di Milano|Mobile=la scala mobile|Richter=la scala Richter|Reale=la scala reale a poker|Quaranta=scala quaranta
letto|Fiume=il letto del fiume|Castello=il letto a castello|Rose=un letto di rose|Testiera=la testiera del letto|Procuste=il letto di Procuste
tavolo|Verde=il tavolo verde|Trattative=il tavolo delle trattative|Tennis=il tennis da tavolo|Gamba=la gamba del tavolo|Prenotare=prenotare un tavolo al ristorante
sedia|Elettrica=la sedia elettrica|Rotelle=la sedia a rotelle|Dondolo=la sedia a dondolo|Impagliata=la sedia impagliata|Regista=la sedia del regista
specchio|Brame=specchio, servo delle mie brame|Alice=«Attraverso lo specchio», con Alice|Anima=gli occhi sono lo specchio dell’anima|Rotto=lo specchio rotto porta sette anni di guai|Acqua=uno specchio d’acqua
chiave|Violino=la chiave di violino|Volta=la chiave di volta|Toppa=la chiave nella toppa|Inglese=la chiave inglese|Parola=la parola chiave
orologio|Cucù=l’orologio a cucù|Biologico=l’orologio biologico|Svizzero=preciso come un orologio svizzero|Lancette=le lancette dell’orologio|Polso=l’orologio da polso
coperta|Linus=la coperta di Linus|Corta=è una coperta corta|Nave=scendere sotto coperta|Lana=la coperta di lana|Letto=la coperta sul letto
cuscino|Federa=la federa del cuscino|Aria=il cuscino d’aria|Fiori=il cuscino di fiori|Divano=il cuscino del divano|Cervicale=il cuscino per la cervicale
bottiglia|Messaggio=il messaggio nella bottiglia|Collo=il collo della bottiglia|Tappo=il tappo della bottiglia|Gioco=il gioco della bottiglia|Verde=il color verde bottiglia
bicchiere|Mezzo=vedere il bicchiere mezzo pieno|Perdersi=perdersi in un bicchier d’acqua|Staffa=il bicchiere della staffa|Carta=il bicchiere di carta|Brindisi=alzare il bicchiere per un brindisi
piatto|Fondo=il piatto fondo|Piange=il piatto piange|Forte=il piatto forte|Argento=servire su un piatto d’argento|Giradischi=il piatto del giradischi
coltello|Manico=avere il coltello dalla parte del manico|Piaga=girare il coltello nella piaga|Affilato=il coltello affilato|Forchetta=forchetta e coltello|Tensione=una tensione da tagliare con il coltello
cucchiaio|Legno=il cucchiaio di legno|Rigore=il rigore tirato con il cucchiaio|Argento=«Il cucchiaio d’argento», il ricettario|Sciroppo=un cucchiaio di sciroppo|Zuppa=il cucchiaio per la zuppa
pentola|Pressione=la pentola a pressione|Bolle=qualcosa bolle in pentola|Coperchio=il coperchio della pentola|Arcobaleno=la pentola d’oro in fondo all’arcobaleno|Minestrone=la pentola del minestrone
padella|Brace=cadere dalla padella nella brace|Antiaderente=la padella antiaderente|Saltare=saltare le verdure in padella|Ospedale=la padella dell’ospedale|Castagne=la padella per le castagne
forchetta|Buona=essere una buona forchetta|Rebbi=i rebbi della forchetta|Scacchi=la forchetta, mossa degli scacchi|Spaghetti=arrotolare gli spaghetti con la forchetta|Sinistra=la forchetta va a sinistra del piatto
ago|Pagliaio=cercare un ago in un pagliaio|Filo=ago e filo|Bilancia=essere l’ago della bilancia|Siringa=l’ago della siringa|Bussola=l’ago della bussola
filo|Arianna=il filo di Arianna|Spinato=il filo spinato|Torcere=dare del filo da torcere|Discorso=perdere il filo del discorso|Dentista=il filo interdentale
bottone|Attaccare=attaccare bottone|Asola=il bottone e l’asola|Automatico=il bottone automatico|Camicia=il bottone della camicia|Madreperla=il bottone di madreperla
scarpe|Piede=tenere il piede in due scarpe|Tennis=le scarpe da tennis|Fare=fare le scarpe a qualcuno|Lacci=i lacci delle scarpe|Tacco=le scarpe con il tacco
cappello|Prete=il cappello del prete, taglio di carne|Paglia=il cappello di paglia|Coniglio=il coniglio dal cappello del mago|Tanto=tanto di cappello|Penna=la penna sul cappello degli alpini
camicia|Nera=la camicia nera|Nato=nato con la camicia|Forza=la camicia di forza|Uovo=l’uovo in camicia|Notte=la camicia da notte
calza|Befana=la calza della Befana|Ferri=i ferri da calza|Seta=la calza di seta|Smagliata=la calza smagliata|Elastica=la calza elastica
guanto|Gettare=gettare il guanto di sfida|Velluto=pugno di ferro in guanto di velluto|Calzare=calzare come un guanto|Boxe=il guanto da boxe|Forno=il guanto da forno
cintura|Nera=la cintura nera di karate|Sicurezza=la cintura di sicurezza|Orione=la cintura di Orione|Castità=la cintura di castità|Fibbia=la fibbia della cintura
borsa|Valori=la Borsa valori|Studio=la borsa di studio|Acqua=la borsa dell’acqua calda|Spesa=la borsa della spesa|Nera=comprare alla borsa nera
ombrello|Casa=aprire l’ombrello in casa porta sfortuna|Mary Poppins=l’ombrello di Mary Poppins|Nucleare=l’ombrello nucleare|Pioggia=l’ombrello per la pioggia|Stecche=le stecche dell’ombrello
anello|Fidanzamento=l’anello di fidanzamento|Debole=l’anello debole|Mancante=l’anello mancante|Nibelungo=«L’anello del Nibelungo» di Wagner|Catena=l’anello della catena
corona|Spine=la corona di spine|Alloro=la corona d’alloro|Rosario=la corona del rosario|Danimarca=la corona danese, moneta|Tappo=il tappo a corona
spada|Damocle=la spada di Damocle|Roccia=«La spada nella roccia»|Pesce=il pesce spada|Tratta=difendere a spada tratta|Fodero=la spada nel fodero
arco|Frecce=arco e frecce|Trionfo=l’arco di trionfo|Ulisse=l’arco di Ulisse|Circonferenza=l’arco di circonferenza|Cupido=l’arco di Cupido
freccia|Sorpasso=mettere la freccia per il sorpasso|Nera=«La freccia nera»|Cupido=la freccia di Cupido|Arco=l’arco e la freccia|Faretra=la freccia nella faretra
bomba|Mano=la bomba a mano|Acqua=la bomba d’acqua|Orologeria=la bomba a orologeria|Crema=la bomba alla crema|Notizia=una notizia bomba
palla|Neve=la palla di neve|Vetro=leggere il futuro nella palla di vetro|Piede=la palla al piede|Balzo=prendere la palla al balzo|Cannone=la palla di cannone
carta|Credito=la carta di credito|Canta=carta canta|Bollata=la carta bollata|Velina=la carta velina|Bianca=dare carta bianca
penna|Oca=la penna d’oca|Sfera=la penna a sfera|Alpino=la penna dell’alpino|Spada=ne uccide più la penna che la spada|Stilografica=la penna stilografica
libro|Nero=il libro nero|Aperto=essere un libro aperto|Mastro=il libro mastro|Cassa=il libro cassa|Giungla=«Il libro della giungla»
pagina|Voltare=voltare pagina|Prima=la notizia in prima pagina|Web=la pagina web|Bianca=la paura della pagina bianca|Segnalibro=il segnalibro tiene la pagina
lettera|Scarlatta=«La lettera scarlatta»|Morta=restare lettera morta|Raccomandata=la lettera raccomandata|Maiuscola=la lettera maiuscola|Dimissioni=la lettera di dimissioni
parola|Onore=parola d’onore|Ultima=avere l’ultima parola|Magica=la parola magica|Ordine=la parola d’ordine|Libera=la libertà di parola
punto|Interrogativo=il punto interrogativo|Croce=il punto croce|Nero=il punto nero|Vista=il punto di vista|Riferimento=il punto di riferimento
virgola|Punto=punto e virgola|Decimale=la virgola decimale|Cambiare=non cambiare una virgola|Mobile=il calcolo in virgola mobile|Apostrofo=l’apostrofo, una virgola messa in alto
numero|Primo=il numero primo|Verde=il numero verde|Civico=il numero civico|Legale=manca il numero legale|Perfetto=il tre è il numero perfetto
zero|Assoluto=lo zero assoluto|Tolleranza=tolleranza zero|Chilometro=prodotti a chilometro zero|Gravità=a gravità zero|Spaccare=spaccare lo zero
sette|Nani=i sette nani|Meraviglie=le sette meraviglie del mondo|Vizi=i sette vizi capitali|Samurai=«I sette samurai»|Colli=i sette colli di Roma
quattro|Stagioni=le quattro stagioni|Gatti=eravamo in quattro gatti|Fantastici=i Fantastici Quattro|Evangelisti=i quattro evangelisti|Cardinali=i quattro punti cardinali
dodici|Apostoli=i dodici apostoli|Mesi=i dodici mesi dell’anno|Ercole=le dodici fatiche di Ercole|Zodiaco=i dodici segni dello zodiaco|Tavole=le leggi delle Dodici Tavole
cento|Passi=«I cento passi»|Pecora=meglio un giorno da leone che cento da pecora|Commedia=i cento canti della Divina Commedia|Pensa=una ne fa e cento ne pensa|Secolo=cento anni fanno un secolo
oro|Medaglia=la medaglia d’oro|Luccica=non è tutto oro quel che luccica|Silenzio=il silenzio è d’oro|Mattino=il mattino ha l’oro in bocca|Nero=l’oro nero, il petrolio
argento|Vivo=avere l’argento vivo addosso|Nozze=le nozze d’argento|Parola=la parola è d’argento|Secondo=l’argento a chi arriva secondo|Posate=le posate d’argento
ferro|Cavallo=il ferro di cavallo|Battere=batti il ferro finché è caldo|Stiro=il ferro da stiro|Toccare=toccare ferro|Età=l’età del ferro
bronzo|Faccia=avere una faccia di bronzo|Terzo=il bronzo a chi arriva terzo|Età=l’età del bronzo|Stagno=rame e stagno fanno il bronzo|Riace=le statue di bronzo di Riace
piombo|Anni=gli anni di piombo|Soldatino=il soldatino di piombo|Benzina=la benzina senza piombo|Filo=il filo a piombo|Piedi=andarci con i piedi di piombo
legno|Testa=una testa di legno|Pinocchio=Pinocchio, il burattino di legno|Medaglia=la medaglia di legno del quarto posto|Cavallo=il cavallo di legno di Troia|Tarlo=il tarlo nel legno
pietra|Filosofale=la pietra filosofale|Scandalo=la pietra dello scandalo|Paragone=la pietra di paragone|Cuore=un cuore di pietra|Prima=posare la prima pietra
sabbia|Castello=il castello di sabbia|Struzzo=nascondere la testa sotto la sabbia|Clessidra=la sabbia nella clessidra|Deserto=la sabbia del deserto|Tempesta=la tempesta di sabbia
vetro|Murano=il vetro di Murano|Fibra=la fibra di vetro|Campana=tenere sotto una campana di vetro|Soffitto=il soffitto di vetro|Lana=la lana di vetro
lana|Vergine=la pura lana vergine|Vetro=la lana di vetro|Caprina=una questione di lana caprina|Gomitolo=il gomitolo di lana|Merino=la lana merino
seta|Bachi=i bachi da seta|Via=la Via della Seta|Baricco=«Seta» di Alessandro Baricco|Foulard=il foulard di seta|Como=la seta di Como
cotone|Batuffolo=il batuffolo di cotone|Piantagione=la piantagione di cotone|Idrofilo=il cotone idrofilo|Lenzuola=le lenzuola di cotone|Fiocco=il fiocco di cotone
albero|Natale=l’albero di Natale|Genealogico=l’albero genealogico|Cuccagna=l’albero della cuccagna|Nave=l’albero della nave|Motore=l’albero motore
foglia|Fico=la foglia di fico|Mangiare=mangiare la foglia|Autunno=la foglia che cade in autunno|Tremare=tremare come una foglia|Oro=la foglia d’oro
rosa|Venti=la rosa dei venti|Spine=non c’è rosa senza spine|Nome=«Il nome della rosa»|Pantera=la Pantera Rosa|Giro=la maglia rosa del Giro d’Italia
viola|Mammola=la viola mammola|Pensiero=la viola del pensiero|Fiorentina=la Fiorentina, la squadra viola|Quartetto=la viola nel quartetto d’archi|Teatro=il viola porta sfortuna a teatro
margherita|Petali=m’ama, non m’ama con i petali della margherita|Pizza=la pizza margherita|Maestro=«Il maestro e Margherita»|Hack=l’astrofisica Margherita Hack|Regina=la regina Margherita di Savoia
giglio|Firenze=il giglio di Firenze|Isola=l’isola del Giglio|Candido=candido come un giglio|Francia=il giglio dei re di Francia|Concordia=il naufragio della Costa Concordia al Giglio
cane|Guardia=il cane da guardia|Slitta=il cane da slitta|Gatto=come cane e gatto|Solo=solo come un cane|Tartufo=il cane da tartufo
gatto|Stivali=«Il gatto con gli stivali»|Topo=giocare al gatto e al topo|Nero=il gatto nero che attraversa la strada|Volpe=il Gatto e la Volpe|Nevi=il gatto delle nevi
cavallo|Troia=il cavallo di Troia|Battaglia=il cavallo di battaglia|Dondolo=il cavallo a dondolo|Vapore=il cavallo vapore|Febbre=una febbre da cavallo
asino|Buridano=l’asino di Buridano|Casca=qui casca l’asino|Raglio=il raglio dell’asino|Lucignolo=Lucignolo diventa un asino|Volare=credere che un asino voli
mucca|Pazza=il morbo della mucca pazza|Latte=il latte di mucca|Viola=la mucca viola del cioccolato|Mungere=mungere la mucca|Carolina=la mucca Carolina
bue|Occhio=l’uovo all’occhio di bue|Presepe=il bue e l’asinello del presepe|Muschiato=il bue muschiato|Cornuto=il bue che dà del cornuto all’asino|Carrù=la fiera del bue grasso di Carrù
pecora|Nera=la pecora nera della famiglia|Dolly=la pecora Dolly|Leone=meglio un giorno da leone che cento da pecora|Lupo=chi pecora si fa, il lupo se la mangia|Lana=la lana della pecora
capra|Cavoli=salvare capra e cavoli|Panca=sopra la panca la capra campa|Formaggio=il formaggio di capra|Barba=la barba della capra|Heidi=la capra di Heidi
gallo|Canto=svegliarsi al canto del gallo|Cedrone=il gallo cedrone|Peso=il peso gallo|Chianti=il Gallo Nero del Chianti|Campanile=il gallo di ferro sul campanile
gallina|Vecchia=gallina vecchia fa buon brodo|Uova=la gallina dalle uova d’oro|Zampe=le zampe di gallina intorno agli occhi|Cervello=avere un cervello di gallina|Domani=meglio un uovo oggi che una gallina domani
oca|Pelle=la pelle d’oca|Gioco=il gioco dell’oca|Piumino=il piumino d’oca|Passo=il passo dell’oca|Fegato=il fegato d’oca
pollo|Diavola=il pollo alla diavola|Spennare=spennare qualcuno come un pollo|Trilussa=la statistica del pollo di Trilussa|Spiedo=il pollo allo spiedo|Curry=il pollo al curry
coniglio|Cappello=il coniglio dal cappello del mago|Cuore=avere un cuore di coniglio|Cacciatora=il coniglio alla cacciatora|Tana=la tana del coniglio|Ligure=il coniglio alla ligure
lupo|Bocca=in bocca al lupo|Cappuccetto=Cappuccetto Rosso e il lupo|Mannaro=il lupo mannaro|Mare=un vecchio lupo di mare|Vizio=il lupo perde il pelo ma non il vizio
volpe|Uva=la volpe e l’uva|Deserto=la volpe del deserto|Gatto=il Gatto e la Volpe|Furbo=furbo come una volpe|Principe=la volpe del Piccolo Principe
orso|Polare=l’orso polare|Yoghi=l’orso Yoghi|Baloo=l’orso Baloo|Pelle=vendere la pelle dell’orso|Berlino=l’Orso d’oro di Berlino
leone|Venezia=il Leone d’oro di Venezia|Zodiaco=il segno zodiacale del Leone|Criniera=la criniera del leone|Pecora=meglio un giorno da leone che cento da pecora|Re=«Il re leone»
elefante|Cristalleria=un elefante in una cristalleria|Proboscide=la proboscide dell’elefante|Memoria=avere una memoria da elefante|Dumbo=l’elefante Dumbo|Zampa=i pantaloni a zampa d’elefante
tigre|Cavalcare=cavalcare la tigre|Siberiana=la tigre siberiana|Carta=una tigre di carta|Malesia=Sandokan, la Tigre della Malesia|Strisce=le strisce della tigre
scimmia|Urlatrice=la scimmia urlatrice|Spalla=avere una scimmia sulla spalla|Banana=la scimmia e la banana|Gibilterra=la bertuccia, la scimmia di Gibilterra|Tarzan=Cita, la scimmia di Tarzan
topo|Biblioteca=un topo di biblioteca|Formaggio=il topo e il formaggio|Gatto=giocare al gatto e al topo|Campagna=il topo di città e il topo di campagna|Trappola=la trappola per il topo
serpente|Sonagli=il serpente a sonagli|Eva=Eva e il serpente|Corallo=il serpente corallo|Muta=la muta del serpente|Piumato=il Serpente Piumato degli aztechi
coccodrillo|Lacrime=versare lacrime di coccodrillo|Nilo=il coccodrillo del Nilo|Uncino=Capitan Uncino e il coccodrillo|Borsa=la borsa di coccodrillo|Come=«Il coccodrillo come fa?»
tartaruga|Achille=Achille e la tartaruga|Addominali=gli addominali a tartaruga|Guscio=il guscio della tartaruga|Marina=la tartaruga marina|Caretta=la tartaruga Caretta caretta
rana|Nuoto=nuotare a rana|Principe=la rana che diventa principe|Bue=la rana e il bue|Pescatrice=la rana pescatrice|Gracidare=il gracidare della rana
pesce|Aprile=il pesce d’aprile|Acqua=un pesce fuor d’acqua|Muto=muto come un pesce|Palla=il pesce palla|Martello=il pesce martello
balena|Giona=Giona e la balena|Moby Dick=Moby Dick, la balena bianca|Fanoni=i fanoni della balena|Azzurra=la balena azzurra|Spiaggiata=la balena spiaggiata
farfalla|Cravattino=il cravattino a farfalla|Nuoto=nuotare a farfalla|Retino=il retino e la farfalla|Bruco=il bruco diventa farfalla|Effetto=l’effetto farfalla
ape|Piaggio=l’Ape della Piaggio|Regina=l’ape regina|Maia=l’ape Maia|Operaia=l’ape operaia|Pungiglione=il pungiglione dell’ape
formica|Cicala=la cicala e la formica|Rossa=la formica rossa|Regina=la formica regina|Briciola=la formica porta via la briciola|Atomica=la Formica Atomica dei cartoni
mosca|Naso=far saltare la mosca al naso|Russia=Mosca, capitale della Russia|Cieca=giocare a mosca cieca|Bianca=essere una mosca bianca|Tse tse=la mosca tse tse
ragno|Tela=la tela del ragno|Uomo=l’Uomo Ragno|Buco=non cavare un ragno dal buco|Otto=le otto zampe del ragno|Guadagno=ragno porta guadagno
pulci|Mercato=il mercato delle pulci|Circo=il circo delle pulci|Tosse=anche le pulci hanno la tosse|Fare=fare le pulci a qualcuno|Cane=il cane con le pulci
lumaca|Passo=andare a passo di lumaca|Guscio=il guscio della lumaca|Bava=la bava della lumaca|Corna=le corna della lumaca|Insalata=la lumaca nell’insalata
treno|Perdere=perdere il treno|Merci=il treno merci|Binario=il treno sul binario|Gomme=un treno di gomme, quattro nuove per l’auto|Vapore=il treno a vapore
nave|Scuola=la nave scuola|Varo=il varo della nave|Ammiraglia=la nave ammiraglia|Fellini=«E la nave va» di Fellini|Crociera=la nave da crociera
barca|Vela=la barca a vela|Remi=tirare i remi in barca|Stessa=essere tutti sulla stessa barca|Soldi=una barca di soldi|Pesca=la barca da pesca
ruota|Scorta=la ruota di scorta|Pavone=il pavone fa la ruota|Carro=l’ultima ruota del carro|Panoramica=la ruota panoramica|Napoli=la ruota di Napoli al Lotto
bicicletta|Pedala=hai voluto la bicicletta? E adesso pedala|Sella=la sella della bicicletta|Canna=andare in due sulla canna della bicicletta|Bartali=la bicicletta di Gino Bartali|Catena=la catena della bicicletta
macchina|Scrivere=la macchina da scrivere|Tempo=la macchina del tempo|Verità=la macchina della verità|Cucire=la macchina da cucire|Fango=la macchina del fango
motore|Ricerca=il motore di ricerca|Scoppio=il motore a scoppio|Ciak=motore, ciak, azione!|Fuoribordo=il motore fuoribordo|Giri=i giri del motore
freno|Mano=il freno a mano|Lingua=mettere un freno alla lingua|Pedale=il pedale del freno|Emergenza=il freno di emergenza|Disco=il freno a disco
benzina|Fuoco=gettare benzina sul fuoco|Verde=la benzina verde|Distributore=il distributore di benzina|Litro=un litro di benzina|Serbatoio=il serbatoio della benzina
telefono|Azzurro=il Telefono Azzurro|Cornetta=la cornetta del telefono|Meucci=Meucci e l’invenzione del telefono|Elenco=l’elenco del telefono|Casa=E.T. telefono casa
radio|Pirata=la radio pirata|Marconi=Marconi e la radio|Londra=Radio Londra|Curie=il radio scoperto dai Curie|Ulna=l’ulna e il radio, ossa del braccio
campo|Magnetico=il campo magnetico|Minato=il campo minato|Base=il campo base|Fiori=Campo de’ Fiori a Roma|Calcio=il campo di calcio
campana|Altra=sentire anche l’altra campana|Vetro=la campana di vetro|Rintocco=il rintocco della campana|Sordo=sordo come una campana|Batacchio=il batacchio della campana
croce|Rossa=la Croce Rossa|Delizia=croce e delizia|Testa=testa o croce|Punto=il punto croce|Benedetto=il filosofo Benedetto Croce
santo|Subito=santo subito!|Patrono=il santo patrono|Spirito=lo Spirito Santo|Graal=il Santo Graal|Sepolcro=il Santo Sepolcro
angelo|Custode=l’angelo custode|Caduto=l’angelo caduto|Azzurro=«L’angelo azzurro» con Marlene Dietrich|Capelli=i capelli d’angelo|Castel=Castel Sant’Angelo
diavolo|Santa=il diavolo e l’acqua santa|Pentole=il diavolo fa le pentole ma non i coperchi|Avvocato=l’avvocato del diavolo|Quattro=fare il diavolo a quattro|Prada=«Il diavolo veste Prada»
re|Artù=re Artù|Scacco=scacco al re|Nudo=il re è nudo|Leone=«Il re leone»|Mida=re Mida
regina|Cuori=la regina di cuori|Ape=l’ape regina|Scacchi=la regina degli scacchi|Elisabetta=la regina Elisabetta|Nevi=«La regina delle nevi»
principe|Azzurro=il principe azzurro|Machiavelli=«Il Principe» di Machiavelli|Galles=il principe di Galles|Ranocchio=il principe ranocchio|Piccolo=«Il piccolo principe»
cavaliere|Tavola=il cavaliere della Tavola Rotonda|Errante=il cavaliere errante|Inesistente=«Il cavaliere inesistente» di Calvino|Lavoro=il cavaliere del lavoro|Armatura=l’armatura del cavaliere
castello|Sabbia=il castello di sabbia|Letto=il letto a castello|Carte=un castello di carte|Kafka=«Il castello» di Kafka|Levatoio=il ponte levatoio del castello
torre|Pisa=la torre di Pisa|Eiffel=la torre Eiffel|Avorio=chiudersi in una torre d’avorio|Controllo=la torre di controllo|Babele=la torre di Babele
piazza|Affari=Piazza Affari a Milano|Pulita=fare piazza pulita|Letto=il letto a una piazza|Navona=piazza Navona|Mercato=la piazza del mercato
chiesa|Casa=tutto casa e chiesa|Navata=la navata della chiesa|Ortodossa=la Chiesa ortodossa|Stato=i rapporti fra Stato e Chiesa|Campanile=il campanile della chiesa
scuola|Guida=la scuola guida|Vecchia=un signore di vecchia scuola|Atene=«La scuola di Atene»|Obbligo=la scuola dell’obbligo|Calcio=la scuola calcio
banco|Nebbia=il banco di nebbia|Prova=il banco di prova|Pesci=il banco di pesci|Pegni=il banco dei pegni|Scuola=il banco di scuola
medico|Famiglia=il medico di famiglia|Legale=il medico legale|Condotto=il medico condotto|Mela=una mela al giorno toglie il medico di torno|Pietoso=il medico pietoso fa la piaga puzzolente
avvocato|Diavolo=l’avvocato del diavolo|Agnelli=Gianni Agnelli, l’Avvocato|Ufficio=l’avvocato d’ufficio|Toga=la toga dell’avvocato|Parcella=la parcella dell’avvocato
giudice|Pace=il giudice di pace|Linea=il giudice di linea nel tennis|Popolare=il giudice popolare|Sentenza=la sentenza del giudice|Istruttore=il giudice istruttore
ladro|Occasione=l’occasione fa l’uomo ladro|Gentiluomo=Arsenio Lupin, ladro gentiluomo|Galline=un ladro di galline|Bagdad=«Il ladro di Bagdad»|Cuori=un ladro di cuori
guerra|Pace=«Guerra e pace»|Fredda=la guerra fredda|Lampo=la guerra lampo|Nervi=la guerra di nervi|Troia=la guerra di Troia
pace|Nobel=il Nobel per la pace|Calumet=il calumet della pace|Colomba=la colomba della pace|Guerra=«Guerra e pace»|Trattato=il trattato di pace
amore|Psiche=Amore e Psiche|Platonico=l’amore platonico|Cieco=l’amore è cieco|Lettera=la lettera d’amore|Colera=«L’amore ai tempi del colera»
vita|Dolce=«La dolce vita»|Bella=«La vita è bella»|Assicurazione=l’assicurazione sulla vita|Punto=il punto vita|Eterna=la vita eterna
morte|Nera=la Morte Nera di «Guerre stellari»|Venezia=«Morte a Venezia»|Falce=la morte con la falce|Pena=la pena di morte|Salto=il salto della morte
sogno|Estate=«Sogno di una notte di mezza estate»|Cassetto=il sogno nel cassetto|Americano=il sogno americano|Freud=Freud e l’interpretazione dei sogni|Proibito=il sogno proibito
notte|Bianca=la notte bianca|Consiglio=la notte porta consiglio|Prima=la prima notte di nozze|San Lorenzo=la notte di San Lorenzo|Guardiano=il guardiano di notte
giorno|Festivo=il giorno festivo|Paga=il giorno di paga|Civetta=«Il giorno della civetta»|Leone=meglio un giorno da leone|Giudizio=il giorno del giudizio
tempo|Denaro=il tempo è denaro|Macchina=la macchina del tempo|Galantuomo=il tempo è galantuomo|Libero=il tempo libero|Reale=in tempo reale
anno|Luce=l’anno luce|Bisestile=l’anno bisestile|Sabbatico=l’anno sabbatico|Santo=l’anno santo|Scolastico=l’anno scolastico
primavera|Rondine=una rondine non fa primavera|Botticelli=la «Primavera» di Botticelli|Vivaldi=la «Primavera» di Vivaldi|Praga=la primavera di Praga|Araba=la primavera araba
estate|San Martino=l’estate di San Martino|Sogno=«Sogno di una notte di mezza estate»|Vivaldi=l’«Estate» di Vivaldi|Solstizio=il solstizio d’estate|Ombrellone=l’ombrellone d’estate
autunno|Caldo=l’autunno caldo del 1969|Foglie=in autunno cadono le foglie|Vivaldi=l’«Autunno» di Vivaldi|Equinozio=l’equinozio d’autunno|Vendemmia=la vendemmia in autunno
inverno|Generale=il Generale Inverno|Nucleare=l’inverno nucleare|Vivaldi=l’«Inverno» di Vivaldi|Solstizio=il solstizio d’inverno|Letargo=il letargo in inverno
neve|Palla=la palla di neve|Fiocco=il fiocco di neve|Pupazzo=il pupazzo di neve|Albumi=gli albumi montati a neve|Catene=le catene da neve
vento|Via=«Via col vento»|Tempesta=chi semina vento raccoglie tempesta|Poppa=andare con il vento in poppa|Mulino=il mulino a vento|Eolo=Eolo, dio dei venti
pioggia|Acida=la pioggia acida|Arcobaleno=l’arcobaleno dopo la pioggia|Pineto=«La pioggia nel pineto»|Danza=la danza della pioggia|Cantando=«Cantando sotto la pioggia»
nebbia|Padana=la nebbia in Val Padana|Banco=il banco di nebbia|Londra=la nebbia di Londra|Colli=«La nebbia a gl’irti colli»|Fari=i fari antinebbia
fumo|Arrosto=tanto fumo e poco arrosto|Occhi=gettare fumo negli occhi|Segnali=i segnali di fumo|Passivo=il fumo passivo|Londra=il color fumo di Londra
aria|Condizionata=l’aria condizionata|Castelli=fare castelli in aria|Fritta=è aria fritta|Bach=l’«Aria sulla quarta corda» di Bach|Compressa=l’aria compressa
luce|Anno=l’anno luce|Bolletta=la bolletta della luce|Verde=dare luce verde|Velocità=la velocità della luce|Partorire=dare alla luce
ombra|Cono=il cono d’ombra|Peter Pan=Peter Pan perde la sua ombra|Paura=aver paura della propria ombra|Dubbio=senza ombra di dubbio|Governo=il governo ombra
musica|Leggera=la musica leggera|Camera=la musica da camera|Spartito=lo spartito della musica|Orecchie=musica per le mie orecchie|Cecilia=santa Cecilia, patrona della musica
nota|Dolente=arrivare alla nota dolente|Bene=nota bene|Registro=una nota sul registro|Spese=la nota spese|Do=il do, la prima nota
chitarra|Elettrica=la chitarra elettrica|Spaghetti=gli spaghetti alla chitarra|Battente=la chitarra battente|Hendrix=la chitarra di Jimi Hendrix|Plettro=il plettro della chitarra
piano|Regolatore=il piano regolatore|Terra=il piano terra|Sano=chi va piano va sano e va lontano|Inclinato=il piano inclinato|Bar=il piano bar
opera|Lirica=l’opera lirica|Arte=l’opera d’arte|Pia=l’opera pia|Soldi=«L’opera da tre soldi»|Fantasma=«Il fantasma dell’Opera»
ballo|Maschera=il ballo in maschera|Debuttanti=il ballo delle debuttanti|San Vito=il ballo di San Vito|Scuola=la scuola di ballo|Corpo=il corpo di ballo
circo|Massimo=il Circo Massimo|Pagliaccio=il pagliaccio del circo|Tendone=il tendone del circo|Bianco=il circo bianco, le gare di sci|Domatore=il domatore del circo
teatro|Burattini=il teatro dei burattini|Sipario=il sipario del teatro|Posa=il teatro di posa|Operazioni=il teatro delle operazioni|Assurdo=il teatro dell’assurdo
maschera|Carnevale=la maschera di Carnevale|Ossigeno=la maschera dell’ossigeno|Ferro=l’uomo dalla maschera di ferro|Bellezza=la maschera di bellezza|Cinema=la maschera che accompagna al posto al cinema
gioco|Parole=il gioco di parole|Azzardo=il gioco d’azzardo|Squadra=il gioco di squadra|Villano=gioco di mano, gioco di villano|Candela=il gioco non vale la candela
calcio|Rigore=il calcio di rigore|Ossa=il calcio fa bene alle ossa|Pistola=il calcio della pistola|Angolo=il calcio d’angolo|Storico=il calcio storico fiorentino
squadra|Mobile=la Squadra mobile della polizia|Riga=riga e squadra per disegnare|Gioco=il gioco di squadra|Spirito=lo spirito di squadra|Allenatore=l’allenatore della squadra
rete|Pescatore=la rete del pescatore|Materasso=la rete sotto il materasso|Gol=palla in rete, gol|Internet=la rete, cioè Internet|Idrica=la rete idrica
corsa|Oro=la corsa all’oro|Ostacoli=la corsa a ostacoli|Semplice=il biglietto di corsa semplice|Cavallo=il cavallo da corsa|Armamenti=la corsa agli armamenti
salto|Qualità=fare un salto di qualità|Buio=un salto nel buio|Asta=il salto con l’asta|Mortale=il salto mortale|Corda=il salto della corda
medaglia|Oro=la medaglia d’oro|Rovescio=il rovescio della medaglia|Valore=la medaglia al valore|Olimpiadi=vincere una medaglia alle Olimpiadi|Podio=la medaglia sul podio
cassa|Toracica=la cassa toracica|Integrazione=la cassa integrazione|Risparmio=la cassa di risparmio|Armonica=la cassa armonica della chitarra|Supermercato=la cassa del supermercato
banca|Dati=la banca dati|Sangue=la banca del sangue|Rapina=la rapina in banca|Italia=la Banca d’Italia|Conto=il conto in banca
moneta|Falsa=la moneta falsa|Unica=l’euro, la moneta unica|Ripagare=ripagare con la stessa moneta|Fontana=la moneta gettata nella Fontana di Trevi|Zecca=la moneta coniata dalla Zecca
conto|Corrente=il conto corrente|Rovescia=il conto alla rovescia|Salato=un conto salato|Cameriere=cameriere, il conto!|Svizzera=il conto in Svizzera
candela|Gioco=il gioco non vale la candela|Motore=la candela del motore|Cera=la cera della candela|Reggere=reggere la candela|Compleanno=la candela sulla torta di compleanno
lampadina|Edison=Edison e la lampadina|Idea=l’idea, una lampadina che si accende|Fulminata=la lampadina fulminata|Watt=una lampadina da 60 watt|Lampadario=la lampadina del lampadario
martello|Falce=falce e martello|Incudine=tra l’incudine e il martello|Pneumatico=il martello pneumatico|Lancio=il lancio del martello|Thor=il martello di Thor
chiodo|Fisso=avere un chiodo fisso|Scaccia=chiodo scaccia chiodo|Magro=magro come un chiodo|Giubbotto=il chiodo, il giubbotto di pelle|Arrampicata=il chiodo da roccia per l’arrampicata
vite|Giro=un giro di vite|Dado=la vite e il dado|Uva=la vite dà l’uva|Americana=la vite americana|Fine=la vite senza fine
pila|Volta=la pila di Volta|Piatti=una pila di piatti|Stilo=la pila stilo|Scarica=la pila scarica|Atomica=la pila atomica di Fermi
colla|Vinilica=la colla vinilica|Pesce=la colla di pesce|Stick=la colla stick|Manifesti=la colla per i manifesti|Francobollo=la colla del francobollo
sapone|Marsiglia=il sapone di Marsiglia|Bolla=la bolla di sapone|Barba=il sapone da barba|Piatti=il sapone per i piatti|Mani=lavarsi le mani con il sapone
spugna|Gettare=gettare la spugna|Bere=bere come una spugna|Bob=SpongeBob, la spugna dei cartoni|Colpo=dare un colpo di spugna|Bagno=la spugna da bagno
scopa|Strega=la scopa della strega|Settebello=il settebello a scopa|Nuova=scopa nuova spazza bene|Paletta=scopa e paletta|Saggina=la scopa di saggina
bastone|Carota=il bastone e la carota|Vecchiaia=il bastone della vecchiaia|Passeggio=il bastone da passeggio|Pastore=il bastone del pastore|Comando=il bastone del comando
bandiera|Bianca=alzare bandiera bianca|Blu=la spiaggia con la Bandiera Blu|Ammainare=ammainare la bandiera|Asta=l’asta della bandiera|Tricolore=la bandiera tricolore
miele|Luna=la luna di miele|Ape=l’ape e il miele|Orso=l’orso goloso di miele|Acacia=il miele di acacia|Mosche=si prendono più mosche con il miele che con l’aceto
cioccolato|Fondente=il cioccolato fondente|Uovo=l’uovo di cioccolato|Fabbrica=«La fabbrica di cioccolato»|Modica=il cioccolato di Modica|Tavoletta=la tavoletta di cioccolato
birra|Tutta=andare a tutta birra|Spina=la birra alla spina|Malto=il malto della birra|Monaco=la festa della birra a Monaco|Boccale=il boccale di birra
spina|Dorsale=la spina dorsale|Fianco=una spina nel fianco|Presa=la spina e la presa|Birra=la birra alla spina|Pesce=la spina del pesce
presa|Corrente=la presa della corrente|Giro=una presa in giro|Coscienza=la presa di coscienza|Bastiglia=la presa della Bastiglia|Sale=una presa di sale
corrente|Alternata=la corrente alternata|Conto=il conto corrente|Contro=andare contro corrente|Golfo=la corrente del Golfo|Spina=la spina attaccata alla corrente
onda|Cresta=sulla cresta dell’onda|Anomala=l’onda anomala|Andare=il programma va in onda|Radio=l’onda radio|Surf=il surf e l’onda perfetta
scoglio|Spaghetti=gli spaghetti allo scoglio|Cozza=attaccato come una cozza allo scoglio|Arginare=come può uno scoglio arginare il mare|Superare=superare lo scoglio più difficile|Naufragio=il naufragio sullo scoglio
ancora|Salvezza=l’ancora di salvezza|Levare=levare l’ancora|Nave=l’ancora della nave|Bis=ancóra! Cioè il bis|Tatuaggio=l’ancora tatuata di Braccio di Ferro
cerchio|Botte=dare un colpo al cerchio e uno alla botte|Testa=un cerchio alla testa|Quadratura=la quadratura del cerchio|Raggio=il raggio del cerchio|Magico=il cerchio magico
triangolo|Bermuda=il triangolo delle Bermude|Isoscele=il triangolo isoscele|Zero=«Triangolo» di Renato Zero|Auto=il triangolo di emergenza dell’auto|Orchestra=il triangolo, strumento dell’orchestra
quadrato|Radice=la radice quadrata, l’inverso del quadrato|Pugilato=il quadrato del pugilato|Magico=il quadrato magico|Metro=il metro quadrato|Lati=i quattro lati del quadrato
linea|Gotica=la linea gotica|Ombra=«La linea d’ombra» di Conrad|Dieta=la dieta per mantenere la linea|Aerea=la linea aerea|Retta=la linea retta
angolo|Retto=l’angolo retto|Calcio=il calcio d’angolo|Cottura=l’angolo cottura|Giro=l’angolo giro|Pugile=il pugile all’angolo
verde|Bottiglia=il verde bottiglia|Speranza=il verde, colore della speranza|Pollice=avere il pollice verde|Semaforo=il verde del semaforo|Bile=verde di bile
rosso|Toro=il toro e il drappo rosso|Semaforo=il rosso del semaforo|Conto=il conto in rosso|Mar=il mar Rosso|Cappuccetto=Cappuccetto Rosso
bianco|Nero=mettere nero su bianco|Notte=passare la notte in bianco|Assegno=l’assegno in bianco|Monte=il Monte Bianco|Riso=il riso in bianco
nero|Umore=essere di umore nero|Lavoro=il lavoro nero|Buco=il buco nero|Gatto=il gatto nero|Mar=il mar Nero
azzurro|Principe=il principe azzurro|Telefono=il Telefono Azzurro|Celentano=«Azzurro» di Adriano Celentano|Nazionale=l’azzurro della Nazionale|Pesce=il pesce azzurro
giallo|Canarino=il giallo canarino|Assassino=il giallo e il suo assassino|Sottomarino=il «Sottomarino giallo» dei Beatles|Semaforo=il giallo del semaforo|Mondadori=«Il Giallo Mondadori»
buco|Nero=il buco nero|Ozono=il buco dell’ozono|Serratura=il buco della serratura|Acqua=fare un buco nell’acqua|Bilancio=un buco nel bilancio
nodo|Gordiano=il nodo gordiano|Cravatta=il nodo della cravatta|Gola=un nodo in gola|Marinaio=il nodo del marinaio|Fazzoletto=il nodo al fazzoletto
catena|Montaggio=la catena di montaggio|Bicicletta=la catena della bicicletta|Sant’Antonio=la catena di Sant’Antonio|Alimentare=la catena alimentare|Reazione=la reazione a catena
corda|Impiccato=parlare di corda in casa dell’impiccato|Dare=dare corda a qualcuno|Tirare=tirare troppo la corda|Equilibrista=l’equilibrista sulla corda|Violino=la corda del violino
sacco|Pelo=il sacco a pelo|Vuotare=vuotare il sacco|Vanzetti=Sacco e Vanzetti|Farina=non è farina del suo sacco|Pugile=il sacco del pugile
farina|Sacco=non è farina del suo sacco|Mulino=la farina del mulino|Diavolo=la farina del diavolo va tutta in crusca|Zero=la farina doppio zero|Setaccio=la farina passata al setaccio
botte|Vino=nella botte piccola c’è il vino buono|Ubriaca=la botte piena e la moglie ubriaca|Cerchio=un colpo al cerchio e uno alla botte|Ferro=in una botte di ferro|Diogene=la botte di Diogene
moglie|Buoi=moglie e buoi dei paesi tuoi|Ubriaca=la botte piena e la moglie ubriaca|Marito=tra moglie e marito non mettere il dito|Cesare=la moglie di Cesare|Lot=la moglie di Lot
padre|Nostro=il Padre Nostro|Padrone=«Padre padrone»|Eterno=il Padre Eterno|Pio=Padre Pio|Figlio=tale padre, tale figlio
madre|Superiora=la madre superiora|Natura=Madre Natura|Scheda=la scheda madre|Teresa=Madre Teresa di Calcutta|Coraggio=«Madre Coraggio» di Brecht
figlio|Unico=il figlio unico|Prodigo=il figliol prodigo|Arte=un figlio d’arte|Papà=un figlio di papà|Padre=tale padre, tale figlio
nonna|Papera=Nonna Papera|Cappuccetto=la nonna di Cappuccetto Rosso|Torta=la torta della nonna|Rimedio=il rimedio della nonna|Nipote=la nonna e il nipote
zio|America=lo zio d’America|Paperone=zio Paperone|Sam=lo zio Sam|Tom=«La capanna dello zio Tom»|Vanja=«Zio Vanja» di Čechov
fratello|Sole=«Fratello sole, sorella luna»|Grande=il Grande Fratello|Gemello=il fratello gemello|Caino=Caino uccide suo fratello Abele|Minore=il fratello minore
bambino|Gesù=Gesù Bambino|Prodigio=il bambino prodigio|Acqua=gettare il bambino con l’acqua sporca|Asilo=il bambino all’asilo|Fallaci=«Lettera a un bambino mai nato» di Oriana Fallaci
uomo|Vitruviano=l’Uomo vitruviano di Leonardo|Ragno=l’Uomo Ragno|Parola=un uomo di parola|Sandwich=l’uomo sandwich|Avvisato=uomo avvisato, mezzo salvato
donna|Cannone=la donna cannone|Mobile=«La donna è mobile»|Festa=la festa della donna|Picche=la donna di picche|Barbuta=la donna barbuta del circo
amico|Cuore=l’amico del cuore|Tesoro=chi trova un amico trova un tesoro|Immaginario=l’amico immaginario|Fragile=«Amico fragile» di De André|Penna=l’amico di penna
tesoro|Isola=«L’isola del tesoro»|Caccia=la caccia al tesoro|Ministero=il ministero del Tesoro|Mappa=la mappa del tesoro|Amico=chi trova un amico trova un tesoro
segreto|Pulcinella=il segreto di Pulcinella|Stato=il segreto di Stato|Confessione=il segreto della confessione|Agente=l’agente segreto|Giardino=«Il giardino segreto»
giardino|Zoologico=il giardino zoologico|Eden=il giardino dell’Eden|Infanzia=il giardino d’infanzia|Nano=il nano da giardino|Finzi Contini=«Il giardino dei Finzi-Contini»
bosco|Frutti=i frutti di bosco|Cappuccetto=Cappuccetto Rosso nel bosco|Taglialegna=il taglialegna nel bosco|Uccello=essere uccel di bosco|Verticale=il Bosco Verticale di Milano
deserto|Tartari=«Il deserto dei Tartari»|Cammello=il cammello nel deserto|Predicare=predicare nel deserto|Sahara=il deserto del Sahara|Oasi=l’oasi nel deserto
vaso|Pandora=il vaso di Pandora|Sanguigno=il vaso sanguigno|Goccia=la goccia che fa traboccare il vaso|Fiori=il vaso di fiori|Coccio=un vaso di coccio tra vasi di ferro
goccia|Vaso=la goccia che fa traboccare il vaso|Oceano=una goccia nell’oceano|Scava=la goccia scava la pietra|Rubinetto=la goccia del rubinetto|Chopin=il preludio «La goccia» di Chopin
scatola|Nera=la scatola nera dell’aereo|Cranica=la scatola cranica|Sorpresa=la scatola a sorpresa|Tonno=il tonno in scatola|Cioccolatini=la scatola di cioccolatini
febbre|Cavallo=una febbre da cavallo|Gialla=la febbre gialla|Oro=la febbre dell’oro|Sabato=«La febbre del sabato sera»|Termometro=il termometro misura la febbre
colpo|Stato=il colpo di Stato|Scena=il colpo di scena|Fulmine=il colpo di fulmine|Grazia=il colpo di grazia|Tosse=il colpo di tosse
prova|Fuoco=la prova del fuoco|Nove=la prova del nove|Cuoco=«La prova del cuoco»|Generale=la prova generale|Orale=la prova orale
bilancia|Zodiaco=il segno zodiacale della Bilancia|Giustizia=la bilancia della giustizia|Ago=l’ago della bilancia|Commerciale=la bilancia commerciale|Dieta=la bilancia di chi è a dieta
toro|Corna=prendere il toro per le corna|Scatenato=scatenato come un toro|Torino=il Toro, la squadra di Torino|Zodiaco=il segno zodiacale del Toro|Corrida=il toro nella corrida
capelli|Mani=mettersi le mani nei capelli|Angelo=i capelli d’angelo|Sansone=la forza di Sansone nei capelli|Tirato=tirato per i capelli|Spaccare=spaccare il capello in quattro
barba|Schiuma=la schiuma da barba|Natale=la barba di Babbo Natale|Noia=che barba, che noia!|Incolta=la barba incolta|Capelli=servizio di barba e capelli
collo|Bottiglia=il collo della bottiglia|Giraffa=il collo della giraffa|Rotta=correre a rotta di collo|Piede=il collo del piede|Alto=il maglione a collo alto
fegato|Veneziana=il fegato alla veneziana|Coraggio=avere fegato, cioè coraggio|Oca=il fegato d’oca|Merluzzo=l’olio di fegato di merluzzo|Prometeo=l’aquila che mangia il fegato a Prometeo
cervello|Elettronico=il cervello elettronico|Lavaggio=il lavaggio del cervello|Gallina=un cervello di gallina|Lambiccarsi=lambiccarsi il cervello|Fuga=la fuga di cervelli
stomaco|Pugno=un pugno nello stomaco|Farfalle=le farfalle nello stomaco|Vuoto=a stomaco vuoto|Pelo=avere il pelo sullo stomaco|Bruciore=il bruciore di stomaco
pelo|Uovo=cercare il pelo nell’uovo|Lupo=il lupo perde il pelo ma non il vizio|Sacco=il sacco a pelo|Acqua=a pelo d’acqua|Stomaco=avere il pelo sullo stomaco
ala|Pollo=l’ala di pollo|Aereo=l’ala dell’aereo|Destra=l’ala destra, ruolo del calcio|Palazzo=l’ala del palazzo|Colpo=un colpo d’ala
nido|Cuculo=«Qualcuno volò sul nido del cuculo»|Asilo=l’asilo nido|Vespe=un nido di vespe|Ape=il tessuto a nido d’ape|Rondine=il nido della rondine
coda|Paglia=avere la coda di paglia|Autostrada=la coda in autostrada|Cavallo=i capelli a coda di cavallo|Occhio=guardare con la coda dell’occhio|Vaccinara=la coda alla vaccinara
drago|San Giorgio=san Giorgio e il drago|Komodo=il drago di Komodo|Fiamme=il drago sputa fiamme|Capodanno=il drago del Capodanno cinese|Principessa=la principessa prigioniera del drago
erba|Voglio=l’erba voglio non cresce nel giardino del re|Vicino=l’erba del vicino è sempre più verde|Cipollina=l’erba cipollina|Fascio=fare di tutta l’erba un fascio|Wimbledon=il tennis sull’erba di Wimbledon
fiori|Male=«I fiori del male» di Baudelaire|Arancio=i fiori d’arancio delle nozze|Bach=i fiori di Bach|Opere=non fiori ma opere di bene|Zucca=i fiori di zucca
paglia|Fuoco=un fuoco di paglia|Uomo=l’uomo di paglia|Cappello=il cappello di paglia|Coda=avere la coda di paglia|Porcellino=la casa di paglia del porcellino
zucca|Sale=avere sale in zucca|Halloween=la zucca di Halloween|Carrozza=la zucca che diventa carrozza|Tortelli=i tortelli di zucca|Vuota=avere la zucca vuota
rondine|Primavera=una rondine non fa primavera|Coda=l’incastro a coda di rondine|Nido=il nido della rondine|San Benedetto=san Benedetto, la rondine sotto il tetto|Pascoli=la rondine uccisa in «X agosto»
civetta|Giorno=«Il giorno della civetta»|Auto=l’auto civetta della polizia|Atena=la civetta, sacra ad Atena|Notturna=la civetta, rapace notturno|Fare=fare la civetta
aquila|Reale=l’aquila reale|Abruzzo=L’Aquila, in Abruzzo|Occhio=avere un occhio d’aquila|Legione=l’aquila delle legioni romane|Artigli=gli artigli dell’aquila
corvo|Poe=«Il corvo» di Edgar Allan Poe|Formaggio=il corvo, la volpe e il formaggio|Nero=nero come un corvo|Anonimo=il corvo delle lettere anonime|Noè=il corvo mandato da Noè
piuma|Peso=il peso piuma|Forrest=la piuma all’inizio di «Forrest Gump»|Leggero=leggero come una piuma|Dumbo=la piuma magica di Dumbo|Cuscino=il cuscino di piuma
peso|Specifico=il peso specifico|Sollevare=il sollevamento pesi|Morto=un peso morto|Lordo=il peso lordo|Piuma=il peso piuma
palma|Olio=l’olio di palma|Datteri=la palma da datteri|Maiorca=Palma di Maiorca|Cannes=la Palma d’oro di Cannes|Domenica=la palma benedetta della domenica
gola|Nodo=un nodo in gola|Vizio=la gola, uno dei sette vizi capitali|Acqua=con l’acqua alla gola|Mal=mal di gola|Montagna=la gola tra due montagne
ghiaccio|Rompere=rompere il ghiaccio|Secco=il ghiaccio secco|Cubetto=il cubetto di ghiaccio|Pattini=i pattini da ghiaccio|Fuoco=«Cronache del ghiaccio e del fuoco»
carro|Buoi=mettere il carro davanti ai buoi|Vincitore=salire sul carro del vincitore|Armato=il carro armato|Attrezzi=il carro attrezzi|Orsa=il Grande Carro, nell’Orsa Maggiore
gomma|Masticare=la gomma da masticare|Bucare=bucare una gomma|Muro=un muro di gomma|Matita=la gomma cancella la matita|Pane=la gomma pane di chi disegna
`;
export const FINALI = T.trim().split('\n').map(r => { const [p, ...I] = r.split('|'); return { p, i: I.map(x => { const k = x.indexOf('='); return [x.slice(0, k), x.slice(k + 1)]; }) }; });
