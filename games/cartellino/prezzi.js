// Prezzi veri in euro. I primi vengono dalle voci di Wikipedia indicate (italiana, o inglese dove c'è «en»); quelli della seconda tabella da volantini, listini e siti letti a dicembre 2026.
// I posti nella lista sono salvati nelle partite: si aggiunge solo in fondo, non si toglie e non si sposta.
// Prima tabella, Wikipedia. L'anno è quello a cui il prezzo si riferisce; 0 = la voce non dice un anno (letta a dicembre 2026).
// nome | che cos'è | anno | prezzo | materia | voce | figura | aspetto
const T = `
Nintendo 3DS|console da tasca con due schermi, all’uscita|2011|250|tecnologia|Nintendo 3DS|conchiglia|c:#2aa7b8
Nintendo DS Lite|console da tasca che si apre a libro, all’uscita in Italia|2006|159|tecnologia|Nintendo DS Lite|conchiglia|c:#e9edf3
Nintendo Switch OLED|console che si usa in casa e fuori, modello con schermo migliore|2021|349,99|tecnologia|Nintendo Switch|portatile|c:#2a2f3d;c2:#f2f4f8;r:12
Nintendo Switch Lite|console solo da tasca, all’uscita|2019|219,98|tecnologia|Nintendo Switch Lite|portatile|c:#f0c93a
Game Boy Micro|minuscola console da tasca, prezzo in Europa|2005|99|tecnologia|Game Boy Micro|micro|c:#c8ccd6
PlayStation Vita|console da tasca con schermo da toccare, all’uscita|2012|249,99|tecnologia|PlayStation Vita|portatile|c:#1f2430;r:34
Nintendo Wii|console con il telecomando da muovere, all’uscita in Europa|2006|249|tecnologia|Wii|telecomando|c:#eef1f6
Wii Mini|versione ridotta e più economica della console, in Europa|2013|99|tecnologia|Wii Mini|telecomando|c:#c9302c
Wii U|console con un comando che ha lo schermo, all’uscita|2012|299,99|tecnologia|Wii U|console|c:#23262f;p:#2b3040;l:#5fc4f5
PlayStation 3|console da casa con lettore di dischi ad alta definizione, all’uscita|2007|599|tecnologia|PlayStation 3|console|c:#20232c;bomba:1;l:#ff5a4a
PlayStation 4|console da casa, all’uscita|2013|399|tecnologia|PlayStation 4|console|c:#272b36;l:#5fb0f5
PlayStation 5|console da casa bianca e nera, con lettore di dischi, all’uscita|2020|499|tecnologia|PlayStation 5|console|c:#f0f2f7;su:1;onda:1;p:#e9edf4
PlayStation 5 Pro|il modello più potente della console, all’uscita|2024|799,99|tecnologia|PlayStation 5|console|c:#dfe3ea;su:1;onda:1;p:#e9edf4
Xbox|la prima console di Microsoft, all’uscita|2002|479|tecnologia|Xbox|console|c:#1f2622;x:1;l:#7be03f
Xbox Series S|la console più piccola e senza dischi, prezzo in Europa all’uscita|2020|299|tecnologia|en:Xbox Series X and Series S|console|c:#eef1f5;su:1;p:#e8ecf2
Steam Deck|computer da gioco da tenere in mano, prezzo di partenza in Europa|2022|419|tecnologia|en:Steam Deck|portatile|c:#262b36;r:26
PlayStation VR|visore per la realtà virtuale, all’uscita|2016|399|tecnologia|PlayStation VR|visore|c:#e4e8ef;l:#4aa3ff
Oculus Rift|visore per la realtà virtuale da collegare al computer, in Italia|2016|699|tecnologia|Oculus Rift|visore|c:#2b303c
PlayStation Move|comando con la pallina luminosa, all’uscita|2010|39,99|tecnologia|PlayStation Move|bacchetta|c:#20242f;l:#f04fb0
Nokia N-Gage|telefono e console insieme, all’uscita|2003|339|tecnologia|N-Gage|tacos|c:#6d7c94
iPhone 3G da 8 GB|il primo iPhone venduto in Italia, senza abbonamento|2008|499|tecnologia|iPhone|telefono|c:#1d2029;tasto:1;r:16
iPhone 5c da 16 GB|l’iPhone colorato in plastica, all’uscita|2013|629|tecnologia|iPhone 5c|telefono|c:#6fcf5a;tasto:1;r:14
iPhone SE da 64 GB|seconda generazione, all’uscita|2020|499|tecnologia|iPhone SE (seconda generazione)|telefono|c:#c9302c;tasto:1;r:14
iPhone 16e|il più economico della famiglia, all’uscita in Italia|2025|729|tecnologia|iPhone 16|telefono|c:#f1f3f7;r:16
Motorola RAZR V3|telefono sottile che si chiude a conchiglia, all’uscita|2004|700|tecnologia|Motorola RAZR V3|conchigliaTel|c:#9aa3b3
Nokia 3310, nuova versione|telefono semplice con i tasti, il ritorno di un classico|2017|59|tecnologia|Nokia 3310 (2017)|tastiera|c:#f08a2c;s:#cfe8f7
Nokia 105|telefono semplicissimo, prezzo di lancio|2019|25|tecnologia|Nokia 105|tastiera|c:#2f6fb8;s:#cfe8f7
Nokia N8|telefono con fotocamera potente, all’uscita in Italia|2010|549|tecnologia|Nokia N8|telefono|c:#4aa04a;tasto:1;r:18
Samsung Galaxy Y|telefono da toccare, piccolo ed economico|2011|149|tecnologia|Samsung Galaxy Y|telefono|c:#c5cbd6;tasto:1;r:18
Samsung Galaxy S10|telefono di punta dell’anno, prezzo di lancio|2019|929|tecnologia|Samsung Galaxy S10|telefono|c:#3aa89a;r:12
Google Pixel 7a|telefono con la fotocamera di Google, prezzo di listino|2023|509|tecnologia|Google Pixel|telefono|c:#8fc3e8;r:15
Fairphone 2|telefono fatto per essere riparato, prezzo medio|2015|525|tecnologia|en:Fairphone 2|telefono|c:#3a78c0;r:9
iPod classic da 160 GB|lettore di musica con la ghiera, in Europa|2007|349|musica|iPod classic|lettore|c:#c3c9d4
iPad Air da 16 GB|tavoletta con schermo da toccare, all’uscita|2013|479|tecnologia|iPad Air (prima generazione)|tavoletta|c:#e6e9ef
Samsung Galaxy Tab|la prima tavoletta di Samsung, all’uscita|2010|699|tecnologia|Samsung Galaxy Tab|tavoletta|c:#252935
Mac mini|piccolo computer senza schermo, in Italia|2024|729|tecnologia|Mac mini|cubo|c:#c9ced8
iMac Pro|computer professionale tutto in uno, prezzo di partenza|2017|5599|tecnologia|iMac Pro|fisso|c:#6b7280
Apple Watch Ultra 2|orologio che fa da telefono e da navigatore, all’uscita in Italia|2023|909|tecnologia|Apple Watch Ultra|orologio|c:#cfc6b8;c2:#e8743a;l:#ff8f4a
Samsung Gear 2|orologio che si collega al telefono, all’inizio|2014|299|tecnologia|Samsung Gear 2|orologio|c:#b98a5a;c2:#6b4a30
Rolex Submariner|orologio da polso per chi va sott’acqua, prezzo di listino|2012|6150|casa|Rolex Submariner|orologio|c:#c8ccd4;c2:#aab1bd;oro:1
Chromecast|chiavetta che porta internet sulla tele, in Italia|2014|39|tecnologia|Chromecast|chiavetta|c:#20242e
Bimby|robot che trita, impasta e cuoce, al lancio nel suo Paese|0|1139|cucina|en:Thermomix|robot|c:#f2f4f7
Gibson Les Paul Classic|chitarra elettrica, prezzo in Italia nei primi anni Duemila|2000|1750|musica|Gibson Les Paul|chitarra|c:#b0301f
Dacia Spring|piccola auto elettrica, prezzo di partenza in Italia|2021|19900|motori|Dacia Spring|auto|c:#7fa6b8;f:piccola;presa:1
Dacia Duster|auto alta da campagna, prezzo di partenza in Europa|2010|11900|motori|en:Dacia Duster|auto|c:#8a6a48;f:fuori
Fiat Grande Punto|utilitaria di Torino, prezzo di lancio in Italia|2005|11111|motori|Fiat Grande Punto|auto|c:#d8432a;f:piccola
Peugeot iOn|piccola auto elettrica, una delle prime in vendita|2011|35960|motori|Peugeot iOn|auto|c:#e9edf3;f:piccola;presa:1
Lotus Elise|auto sportiva inglese, molto leggera|2012|39600|motori|Lotus Elise|auto|c:#d8c02a;f:sportiva
Bugatti Chiron|fra le auto più veloci del mondo, prezzo base|2016|2400000|motori|en:Bugatti Chiron|auto|c:#1f5fc0;f:sportiva
Mercedes SLR McLaren Roadster 722 S|auto sportiva senza tetto da 335 km/h|2009|525000|motori|Mercedes-Benz SLR McLaren|auto|c:#9aa3b0;f:scoperta
Ducati Monster 696|moto senza carena, versione base, prezzo di lancio|2008|7850|motori|Ducati Monster|moto|c:#d8291f
Honda VFR 800|moto da viaggio sportiva, versione senza ABS|2002|11700|motori|Honda VFR 800|moto|c:#c9302c;carena:1
Vespa Granturismo 125|scooter con lo scudo in acciaio, prezzo di lancio|2003|3555|motori|Piaggio Vespa|moto|c:#7fc3b0;f:scooter
Autobus elettrico BYD K9|autobus da città a batteria|2012|380000|motori|BYD K9|bus|c:#3f9a63
Metropolitana di Milano|un biglietto ordinario da 90 minuti|2023|2,20|geografia|Azienda Trasporti Milanesi|biglietto|c:#d8432a;d:metro;t:MM
Treno per l’aeroporto|Leonardo Express, da Roma Termini a Fiumicino|0|14|geografia|Leonardo Express|biglietto|c:#3a8a5a;d:treno;t:ROMA
Museo del Louvre|un ingresso per chi abita in Europa|2026|22|arte|en:Louvre|biglietto|c:#6a5acd;d:piramide;t:PARIS
Pantheon di Roma|un ingresso intero, il primo anno a pagamento|2023|5|arte|Pantheon (Roma)|biglietto|c:#b0793f;d:cupola;t:ROMA
Ponte di Øresund|passaggio in auto fra Danimarca e Svezia|2012|43|geografia|en:Øresund Bridge|biglietto|c:#2f7fc0;d:ponte;t:DK–S
Viadotto di Millau|passaggio in auto d’estate sul ponte più alto di Francia|2024|13,30|geografia|Viadotto di Millau|biglietto|c:#4a6fae;d:ponte;t:A75
Traforo del Gran San Bernardo|passaggio in auto, sola andata|0|27,80|geografia|en:Great St Bernard Tunnel|biglietto|c:#7a8a9c;d:tunnel;t:I–CH
Vignetta austriaca|il bollino per le autostrade, valido un anno|2025|103,80|motori|Contrassegno autostradale|biglietto|c:#c9302c;d:bollino;t:2025
Ingresso a Venezia|il contributo di chi visita la città in giornata|2024|5|geografia|en:Venice|biglietto|c:#8a3f5a;d:gondola;t:VE
Efteling|un giorno nel parco di fiabe e giostre, nei Paesi Bassi|2019|42|geografia|en:Efteling|biglietto|c:#2f8f6a;d:giostra;t:1 DAG
Deutschlandticket|un mese di treni locali e autobus in tutta la Germania|2023|49|geografia|en:Deutschlandticket|biglietto|c:#2f6fb8;d:treno;t:D
Carta d’identità elettronica|il documento in formato tessera, senza i diritti del Comune|0|16,79|casa|Carta d'identità elettronica italiana|documento|c:#d5e6f4
Passaporto|il costo di un passaporto ordinario per una persona adulta|2025|116,20|casa|Passaporto italiano|documento|c:#7a1f33;libro:1
Marca da bollo|quella per le domande agli uffici pubblici|2013|16|casa|Marca da bollo|bollo|c:#3f7f6a;t:BOLLO
Canone Rai|un anno di abbonamento alla tele pubblica|2025|90|casa|Canone televisivo in Italia|tele|c:#8a4a2a
Topolino|un numero del settimanale a fumetti|2023|3,50|casa|Topolino (libretto)|rivista|c:#2f6fd0;t:FUMETTI
Libro elettronico breve|un racconto della collana Zoom di Feltrinelli|2013|0,99|lingua|Zoom (Feltrinelli)|ebook|c:#d8562a
Lotteria Italia|un biglietto della lotteria dell’Epifania|2023|5|casa|Lotteria Italia|schedina|c:#2f8f5a;t:LOTTERIA
SuperEnalotto|una giocata minima di sei numeri|2016|1|casa|SuperEnalotto|schedina|c:#2f7fc0;t:6 NUMERI;n:3
Aceto balsamico tradizionale|una boccetta da 100 ml, il prezzo più basso credibile|0|35|cucina|Aceto Balsamico Tradizionale|ampolla|c:#3a1a12
Caviale bianco Almas|un chilo, in una scatola d’oro|0|24000|cucina|Caviale|caviale|c:#e0b03a;gr:#c9b98a
Tonno rosso|un chilo, all’asta di Tokyo da primato|2012|2100|cucina|Thunnus thynnus|pesce|c:#2f5f9a
`;
// Seconda tabella. Le fonti: sigla | come si legge | anno | indirizzo (per IKEA e Thomann si aggiunge la pagina scritta in fondo alla riga)
const FO = `
fs12|volantino Fresco Sì, dicembre 2026|2026|https://irp.cdn-website.com/939e6c52/files/uploaded/VOLANTINO+30.11+-+05.12.2026.pdf
fs07|volantino Fresco Sì, luglio 2026|2026|https://irp.cdn-website.com/939e6c52/files/uploaded/VOLANTINO+15.07+-+25.07.2026.pdf
crai|volantino Crai, ottobre 2026|2026|https://irp.cdn-website.com/cb784bc8/files/uploaded/Volantino+RIMINI+dal+15+al+25+Ottobre.pdf
conad|volantino Conad, gennaio 2026|2026|https://resources.volantinopiu.it/flyer/2/5/0/2/9/4c67cba91383ca3b7b67d66470b50196.pdf
coop07|volantino Ipercoop, luglio 2026|2026|https://resources.volantinopiu.it/flyer/2/7/6/8/9/28e0b5235d661d71651bc0ba66c03847.pdf
coop09|volantino Ipercoop, settembre 2026|2026|https://resources.volantinopiu.it/flyer/2/8/7/9/2/1602c436dbc5c26def78a0782bfff593.pdf
bennet|volantino Bennet, novembre 2025|2025|https://resources.volantinopiu.it/flyer/2/4/0/9/7/4a86a69ecd76791c7cc5cb7ac8633656.pdf
brico|volantino Brico io, maggio 2026|2026|https://resources.volantinopiu.it/flyer/2/6/8/1/3/de26755a3bffadaeb055627182e4fc97.pdf
maurer|volantino Maurer, ottobre 2026|2026|https://irp.cdn-website.com/d08c4030/files/uploaded/Gazzetta+Autunno+26_volantino.pdf
ikea|sito IKEA Italia, dicembre 2026|2026|https://www.ikea.com/it/it/cat/
thom|sito Thomann, dicembre 2026|2026|https://www.thomann.it/
poste|listino Poste Italiane, maggio 2026|2026|https://www.media.poste.it/93dc336c-6a17-4111-ac4c-81a8b074489e/web/prodotti-servizio-universale-listino
uffizi|sito Gallerie degli Uffizi, dicembre 2026|2026|https://www.uffizi.it/en/pages/tickets-fares
stresa|listino Lido di Stresa, maggio 2026|2026|https://irp.cdn-website.com/4ce09481/files/uploaded/Lido+di+Stresa+totem+85+x+200_2026-dfb964d0.pdf
vercelli|listino palestra San Andreas di Vercelli, aprile 2025|2025|https://irp.cdn-website.com/4f94baae/files/uploaded/LISTINO_PREZZI_SAN_ANDREAS_2025.pdf
civetta|listino skipass Civetta, inverno 2025-2026|2025|https://irp.cdn-website.com/b5e7c99c/files/uploaded/25.26_Civetta-6fcec7ba.pdf
bardolino|listino di una gelateria di Bardolino, aprile 2026|2026|https://irp.cdn-website.com/2c017734/files/uploaded/2026+Bardolino+GELATI+03OK+Web_260414_084814+(1).pdf
apima|listino A.P.I.M.A. Reggio Emilia, anno 2026|2026|https://irp.cdn-website.com/12375cbb/files/uploaded/Apima_listino_2026+UFFICIALE.pdf
`;
export const FONTI = Object.fromEntries(FO.trim().split('\n').map(r => { const [k, t, a, u] = r.split('|'); return [k, { t, a: +a, u }]; }));
// nome | che cos'è | prezzo | materia | reparto | fonte | figura | aspetto | 1 = prezzo in offerta (il volantino non dice quello pieno) | pagina
const T2 = `
Olio di semi di girasole|una bottiglia da un litro|1,69|cucina|spesa|fs12|bottiglia|c:#e8c23a;e:#f6d23c;k:olio;mo:sole|1
Salmone affumicato|una busta da 200 grammi|6,90|cucina|spesa|fs12|busta|c:#1f3f6a;mo:salmone|1
Passata di pomodoro|una bottiglia da 700 grammi|0,99|cucina|spesa|fs12|bottiglia|c:#c9281c;e:#f4efe2;k:passata;mo:pomo|1
Grana Padano riserva|un chilo, stagionato 16 mesi|12,90|cucina|spesa|fs12|formaggio|c:#e6bf62;k:grana|1
Spumante|una bottiglia da 75 centilitri|2,49|cucina|spesa|fs12|bottiglia|c:#2f5a3a;e:#f0e3b8;k:spumante|1
Pandoro|un dolce di Natale da 700 grammi|3,99|cucina|spesa|fs12|pandoro|c:#e6a93c|1
Prosciutto crudo nazionale|un chilo, al banco|25,90|cucina|spesa|fs12|prosciutto|c:#b8433a|1
Porchetta|un chilo, al banco|15,90|cucina|spesa|fs12|porchetta|c:#a85a2a|1
Caciocavallo silano|un chilo, al banco|15,90|cucina|spesa|fs12|formaggio|c:#e0b04a;k:pera|1
Gorgonzola e mascarpone|un chilo, al banco|12,90|cucina|spesa|fs12|formaggio|c:#f3ecd4;k:erba|1
Maasdammer|un chilo di formaggio con i buchi|6,90|cucina|spesa|fs12|formaggio|c:#f0cf62;k:buchi|1
Fusi di pollo|un chilo|4,59|cucina|spesa|fs12|pollo|c:#d98a3a|1
Salsiccia di suino|un chilo|7,90|cucina|spesa|fs12|salsiccia|c:#b5533f|1
Burro|un panetto da 250 grammi|1,59|cucina|spesa|fs12|burro|c:#f4dc7a|1
Besciamella|una confezione da mezzo litro|1,59|cucina|spesa|fs12|brik|c:#3f7fc0;mo:latte|1
Uova di galline all’aperto|sei uova|1,99|cucina|spesa|fs12|uova|c:#d8a070|1
Yogurt|quattro vasetti da 125 grammi|2,29|cucina|spesa|fs12|yogurt|c:#3aa06a|1
Minestrone surgelato|una busta da 600 grammi|1,29|cucina|spesa|fs12|sacchetto|c:#3f9a4a;mo:verdura|1
Filetti di merluzzo surgelati|una scatola da 340 grammi|4,39|cucina|spesa|fs12|scatola|c:#2f6fb8;mo:pesce|1
Pan carrè|24 fette, 430 grammi|0,89|cucina|spesa|fs12|pancarre|c:#d99a4a|1
Pasta di semola|una confezione da mezzo chilo|0,52|cucina|spesa|fs12|pasta|c:#2f5fa8|1
Zucchero|un chilo|0,89|cucina|spesa|fs12|pacco|c:#e9eef6;e:#3f7fd0;mo:zollette|1
Caffè macinato|tre confezioni da 250 grammi|10,99|cucina|spesa|fs12|pacco|c:#8a2a22;e:#f0dca8;mo:caffe;n:3|1
Cialde di caffè|cinquanta cialde|5,99|cucina|spesa|fs12|cialde|c:#5a3420|1
Mandorle sgusciate|un sacchetto da un chilo|9,90|cucina|spesa|fs12|sacchetto|c:#b8844a;mo:mandorla|1
Noci in guscio|una retina da mezzo chilo|2,59|cucina|spesa|fs12|frutta|k:noci|1
Patatine in busta|una busta da 300 grammi|1,49|cucina|spesa|fs12|sacchetto|c:#e0a51f;mo:chips|1
Cioccolato fondente|un blocco da 400 grammi|4,99|cucina|spesa|fs12|cioccolato|c:#4a2616|1
Prosecco di Valdobbiadene|una bottiglia da 75 centilitri|6,90|cucina|spesa|fs12|bottiglia|c:#5a7a3a;e:#f6f2df;k:spumante;mo:uva|1
Birra|una bottiglia da 66 centilitri|1,09|cucina|spesa|fs12|bottiglia|c:#7a3f16;e:#f0c23a;k:birra;mo:spiga|1
Bocconcini per gatto|una scatoletta da 400 grammi|0,59|natura|animali|fs12|latta|c:#7a4a9a;mo:gatto|1
Detersivo in polvere|per lavatrice, 105 misurini|6,98|casa|pulizia|fs12|fustino|c:#2f7fd0;mo:bolle|1
Carta igienica|quattro rotoloni|1,69|casa|pulizia|fs12|rotoli|c:#8fc4ea;n:4|1
Dentifricio|un tubetto da 75 millilitri|1,00|casa|cura|fs12|tubetto|c:#2f8fd0|1
Caffè macinato classico|quattro confezioni da 250 grammi|11,90|cucina|spesa|fs07|pacco|c:#b0302a;e:#f4e2b0;mo:caffe;n:4|1
Gelati a biscotto|sei gelati con due biscotti al cacao|3,79|cucina|spesa|fs07|gelato|k:biscotto;c:#5a3420|1
Tonno all’olio d’oliva|sei scatolette da 60 grammi|3,98|cucina|spesa|fs07|latta|c:#2f5fa8;mo:pesce;n:3|1
Olio extravergine di oliva|una bottiglia da un litro|4,99|cucina|spesa|fs07|bottiglia|c:#3f5a22;e:#e9e2b8;k:olio;mo:oliva|1
Pecorino romano|un chilo, al banco|14,90|cucina|spesa|fs07|formaggio|c:#efe3bd;k:forma|1
Hamburger|un chilo, di scottona e suino|11,90|cucina|spesa|fs07|hamburger|c:#a83a34|1
Mele Golden|un chilo|1,79|cucina|spesa|crai|frutta|k:mele;c:#dcc84a|1
Patate di montagna|un sacco da due chili e mezzo|2,47|cucina|spesa|crai|frutta|k:patate|1
Uva bianca|un cestino da mezzo chilo|1,79|cucina|spesa|crai|frutta|k:uva|1
Pomodori datterini|una vaschetta da 300 grammi|2,49|cucina|spesa|crai|frutta|k:pomodori|1
Mozzarella|tre mozzarelle da 125 grammi|2,69|cucina|spesa|crai|mozzarella|c:#f7f6f0|1
Succhi di frutta|sei brik da 200 millilitri|1,79|cucina|spesa|crai|brik|c:#f08a2a;mo:arancia;n:3|1
Filetti di tonno in vetro|un vasetto da 185 grammi|3,29|cucina|spesa|crai|barattolo|c:#e0a08a;mo:pesce|1
Capsule di caffè|sedici capsule|2,99|cucina|spesa|crai|capsule|c:#7a4a2a|1
Crostatine|sei merendine|1,39|cucina|spesa|crai|crostata|c:#d9973f|1
Crema di nocciole e cacao|un bicchiere da 220 grammi|2,36|cucina|spesa|crai|barattolo|c:#5a2f18;mo:nocciola|1
Croccantini per gatto|una busta da 440 grammi|2,39|natura|animali|crai|sacchetto|c:#3a8f8a;mo:gatto|1
Detersivo liquido|per lavatrice, 27 lavaggi|2,59|casa|pulizia|crai|flacone|c:#3f6fd0;mo:bolle;k:grande|1
Maxi quaderno A4|ottanta fogli|1,19|lingua|carta|conad|quaderno|c:#2f7fc0
Matite con gommino|quattro matite|2,09|arte|carta|conad|matite|n:4;c:#e0b02a
Penne a sfera|dieci penne|3,29|lingua|carta|conad|penne|n:6
Penna gel a scatto|punta da 0,7 millimetri|3,50|lingua|carta|conad|penne|n:1;c:#3fb0c8
Correttori a nastro|due correttori da dieci metri|6,69|lingua|carta|conad|correttore|c:#d8432a
Matite nere HB|sei matite|4,29|arte|carta|conad|matite|n:6;c:#2a2a30
Astuccio in silicone|a forma di animaletto|11,90|lingua|carta|conad|astuccio|c:#5fc47a
Risma di carta A4|500 fogli da 75 grammi|2,99|lingua|carta|coop07|risma|c:#3f9a6a|1
Pizza margherita surgelata|una pizza da 485 grammi|1,99|cucina|spesa|coop07|pizza|c:#d8a040|1
Prosciutto di Parma|un etto, stagionato 18 mesi|2,49|cucina|spesa|coop07|fette|c:#c8453f|1
Salame Felino|un etto, al banco|1,99|cucina|spesa|coop07|salame|c:#a8322c|1
Cocomero|un chilo, dalla buccia scura|1,18|cucina|spesa|coop07|frutta|k:cocomero|1
Cannoli siciliani mignon|un chilo|13,90|cucina|spesa|coop07|cannoli|c:#c98a3f|1
Gelato a cono|otto coni classici|3,99|cucina|spesa|coop07|gelato|k:cono;c:#f4ead0|1
Aperitivo rosso amaro|una bottiglia da 70 centilitri|11,90|cucina|spesa|coop07|bottiglia|c:#d21f26;e:#f4f0e6;k:liquore|1
Whisky scozzese|una bottiglia da 70 centilitri|8,99|cucina|spesa|coop07|bottiglia|c:#b8762a;e:#f2e8cf;k:liquore;mo:cervo|1
Bibita energetica|una lattina da 355 millilitri|1,49|cucina|spesa|coop07|lattina|c:#2a4a9a;mo:lampo|1
Accappatoio da adulto|in spugna|29,90|casa|tessili|coop07|accappatoio|c:#4f7ac8|1
Asciugamano e ospite|due pezzi in cotone, 55 per 100 e 40 per 60|7,50|casa|tessili|coop07|asciugamani|c:#1f6a7a|1
Due guanciali memory|quaranta per settanta centimetri|17,90|casa|tessili|coop07|cuscini|c:#eef1f6|1
Ventilatore a piantana|tre velocità, alto fino a 126 centimetri|15,90|casa|elettro|coop07|ventilatore|c:#e9edf3|1
Gasatore per l’acqua|fa l’acqua frizzante in casa|99,90|casa|elettro|coop07|gasatore|c:#f0f2f6
Insalatiera bassa|in plastica|1,00|casa|cucina|coop07|insalatiera|c:#a6c82f|1
Ciabatte infradito|un paio, da mare|5,90|sport|vestire|coop07|infradito|c:#24405f|1
Sandali da mare|un paio, in gomma leggera|3,90|sport|vestire|coop07|zoccoli|c:#4a4f6a|1
Calze da uomo|tre paia|4,90|casa|vestire|coop07|calze|c:#1f2f5a|1
Crocchette per cane|un sacco da dieci chili|14,90|natura|animali|coop07|sacco|c:#2f6fc0;mo:cane
Lettiera per gatti|un sacco da dieci litri|4,49|natura|animali|coop07|sacco|c:#6a4fa0;mo:gatto|1
Bastoncini per i denti del cane|una busta da 128 grammi|1,49|natura|animali|coop07|sacchetto|c:#e0b02a;mo:osso|1
Sacchetti igienici per cani|tre rotolini da venti|1,99|natura|animali|coop07|sacchettini|c:#3f8fd0|1
Shampoo|un flacone da 250 millilitri|2,99|casa|cura|coop07|flacone|c:#8a2fa0;mo:onda
Lacca per capelli|una bomboletta da 300 millilitri|4,83|casa|cura|coop07|bomboletta|c:#23262f;l:#5fc46a
Schiuma da barba|una bomboletta da 300 millilitri|2,29|casa|cura|coop07|bomboletta|c:#8a1f2a;l:#e8d8c0
Regolabarba|elettrico, con pettini|49,99|casa|cura|coop07|rasoio|c:#b8683a;k:barba
Rasoi usa e getta|tre rasoi|4,49|casa|cura|coop07|lamette|c:#f08aa8
Acqua profumata per il corpo|un flacone spray da 50 millilitri|4,99|casa|cura|coop07|profumo|c:#d82f8a
Colorazione per capelli|una scatola per una tinta|5,99|casa|cura|coop07|scatola|c:#23262f;mo:chioma|1
Barbie alla moda|una bambola nella sua scatola|10,90|arte|giochi|coop07|bambola|c:#e0408a;cap:#5a2f1a|1
Peluche tondo|venti centimetri|9,99|arte|giochi|coop07|peluche|k:tondo;c:#b8a0e8|1
Pianta grassa in ceramica|nel suo vaso|9,90|natura|giardino|coop07|cactus|c:#a8452f
Composizione di piante grasse|in una casetta di vetro|14,90|natura|giardino|coop07|terrario|c:#5f9a5a|1
Lampada da tavolo|ricaricabile, si accende al tocco|11,90|casa|luci|coop07|abatjour|c:#e8dcc0|1
Scala in alluminio|cinque gradini|37,90|casa|attrezzi|coop07|scala|c:#c3ccd8|1
Pellet per la stufa|un sacco da quindici chili|6,99|casa|casa|coop07|sacco|c:#c98a3f;mo:fuoco|1
Carbone di legna|un sacco da tre chili|5,90|casa|giardino|coop07|sacco|c:#2a2a30;mo:fuoco|1
Batteria per auto|60 ampere|79,00|motori|auto|coop07|batteriaauto|c:#e0c02a|1
Condizionatore portatile|su ruote, con il tubo|169,90|casa|elettro|coop07|condizionatore|c:#f0f3f7|1
Frullatore|con bicchiere graduato|29,90|cucina|elettro|coop07|frullatore|c:#e9edf3|1
Giubbotto ultraleggero|imbottito, con cappuccio|29,90|casa|vestire|coop09|giubbotto|c:#5a5f3a|1
Scarpe da ginnastica di marca|un paio di Saucony Jazz|74,00|sport|vestire|coop09|scarpa|c:#23262f;s:#f0f2f6|1
Camicia in jeans|da uomo|29,90|casa|vestire|coop09|camicia|c:#2f5a8a|1
Camicia di cotone|cento per cento cotone|39,90|casa|vestire|coop09|camicia|c:#f2f5fa
Felpa di Tommy Jeans|con cappuccio|89,00|casa|vestire|coop09|felpa|c:#23262f
Felpa con la zip|modelli e colori assortiti|24,90|casa|vestire|coop09|felpa|c:#6a3a7a;zip:1|1
Maglietta Levi’s|a maniche corte|19,90|casa|vestire|coop09|maglietta|c:#1f4a7a|1
Jeans da uomo|modello comodo|42,90|casa|vestire|coop09|pantaloni|c:#2f5a9a;jeans:1
Pantaloni con le tasche laterali|in gabardina|44,90|casa|vestire|coop09|pantaloni|c:#4a4f5f;cargo:1
Scarponcini Caterpillar|in pelle, un paio|145,00|sport|vestire|coop09|scarponcino|c:#e0a02a
Tuta sportiva|giacca e pantaloni|59,00|sport|vestire|coop09|tuta|c:#23262f
Stampante multifunzione|stampa, copia e legge fogli A4|59,90|tecnologia|tecno|coop09|stampante|c:#2f323c|1
Telefono a conchiglia per anziani|tasti grandi e fotocamera|49,90|tecnologia|tecno|coop09|conchigliaTel|c:#e9edf3|1
Idropulsore per i denti|spazzolino elettrico e getto d’acqua|69,90|casa|cura|coop09|idropulsore|c:#e9f1f8|1
Asciugacapelli|2100 watt|21,90|casa|cura|coop09|phon|c:#4a3a7a|1
Piastra per capelli|fino a 230 gradi|39,90|casa|cura|coop09|piastracap|c:#23262f|1
Ferro da stiro a vapore|2200 watt|24,90|casa|elettro|coop09|ferro|c:#1f7a5a|1
Scopa elettrica senza filo|quaranta minuti di batteria|69,90|casa|elettro|coop09|scopa|c:#2f5fc0|1
Robot aspirapolvere|aspira, lava e si guida dal telefono|89,90|tecnologia|elettro|coop09|robotasp|c:#23262f|1
Friggitrice ad aria|sei litri e mezzo|39,90|cucina|elettro|coop09|friggitrice|c:#2a2d36|1
Forno a microonde con grill|venti litri|79,90|cucina|elettro|coop09|microonde|c:#2a2d36|1
Asciugatrice|otto chili, a pompa di calore|369,90|casa|elettro|coop09|lavatrice|c:#f0f3f7;asc:1|1
Lavastoviglie|tredici coperti|249,90|casa|elettro|coop09|lavastoviglie|c:#dfe4ec|1
Lavatrice da undici chili|classe A, 1400 giri|599,00|casa|elettro|coop09|lavatrice|c:#f0f3f7
Frigorifero a quattro porte|307 litri più 156 di congelatore|869,00|casa|elettro|coop09|frigo|c:#c3ccd8;n:4
Congelatore a pozzetto|198 litri|199,90|casa|elettro|coop09|pozzetto|c:#f0f3f7|1
Rasoio elettrico|ricaricabile|79,90|casa|cura|coop09|rasoio|c:#23262f
Macchina per caffè espresso|per capsule, cialde e macinato|99,90|cucina|elettro|coop09|macchinacaffe|c:#3a3330
Libreria Billy|bianca, 80 per 202 centimetri|59,95|casa|mobili|ikea|libreria|c:#f2f3f5||librerie-10382
Divano a due posti|Ektorp, fodera bianca|299|casa|mobili|ikea|divano|c:#e9e6df;n:2||divani-fu003
Divano ad angolo morbido|Kivik a tre posti con chaise-longue|549|casa|mobili|ikea|divano|c:#8a6f5a;n:3;l:1||divani-fu003
Struttura letto in pino|Neiden, 160 per 200 centimetri|79|casa|mobili|ikea|letto|c:#d9a868||letti-bm003
Letto con contenitore|Malm, bianco, 160 per 200|499|casa|mobili|ikea|letto|c:#eef0f4;cass:1||letti-bm003
Lampada da lavoro Tertial|a braccio snodato|13|casa|luci|ikea|lampada|c:#e9edf3||lampade-da-scrivania-20502
Materasso a molle|Valevåg, 160 per 200, rigido|299|casa|mobili|ikea|materasso|c:#a8d0e8||materassi-bm002
Poltrona Poäng|in betulla, con cuscino beige|89|casa|mobili|ikea|poltrona|c:#d9b27a;k:arco||poltrone-fu006
Poltrona con lo schienale alto|Strandmon, grigio scuro|249|casa|mobili|ikea|poltrona|c:#4a4f5a;k:alta||poltrone-fu006
Servizio di posate|24 pezzi in acciaio, Förnuft|9,95|casa|cucina|ikea|posate|c:#c9d1de||posate-18865
Orologio da parete|Tromma, bianco, 25 centimetri|2,50|casa|casa|ikea|orologiomuro|c:#23262f||orologi-10759
Borsa blu grande|Frakta, porta fino a 71 litri|0,75|casa|casa|ikea|borsablu|c:#1f5fc0||borse-da-viaggio-e-zaini-16248
Letto a castello|Mydal, in pino|249|casa|mobili|ikea|castello|c:#d9a868||lettini-per-bambini-18723
Padella antiaderente|24 centimetri|4,95|cucina|cucina|ikea|padella|c:#2a2d36||pentole-padelle-e-teglie-da-forno-kt003
Pentola in ghisa smaltata|due litri e mezzo, con coperchio|45|cucina|cucina|ikea|pentola|c:#e8a0a8||pentole-padelle-e-teglie-da-forno-kt003
Candela profumata|alla vaniglia, dura 40 ore|2,50|casa|casa|ikea|candela|c:#f0e2c0||candele-e-lanterne-10760
Cavalletto da pittore|per bambini, in legno|29,95|arte|giochi|ikea|cavalletto|c:#d9b27a||giochi-e-giocattoli-18734
Cucina giocattolo|alta un metro|69,95|arte|giochi|ikea|cucinetta|c:#8a96a8||giochi-e-giocattoli-18734
Trenino con i binari|45 pezzi in legno|35|motori|giochi|ikea|trenino|c:#c9402f||giochi-e-giocattoli-18734
Orango di peluche|un pupazzo morbido|9,95|natura|giochi|ikea|peluche|k:orango;c:#b5602a||giochi-e-giocattoli-18734
Tappetino da ginnastica|pieghevole, 78 per 185|29,95|sport|sport|ikea|tappetino|c:#8a5fc0||giochi-e-giocattoli-18734
Polpette svedesi surgelate|un sacchetto da un chilo|9,95|cucina|spesa|ikea|sacchetto|c:#2f5fa8;mo:polpette||piatti-di-carne-polpette-salsicce-e-wurstel-25217
Hot dog vegetariano|al bar del negozio|1|cucina|bar|ikea|hotdog|c:#d99a4a||gastronomia-svedese-fb001
Pentole giocattolo|cinque pezzi in acciaio|9,95|arte|giochi|ikea|pentola|c:#c9d1de;mini:1||giochi-e-giocattoli-18734
Chitarra classica da studio|Yamaha C40, per chi comincia|129|musica|musica|thom|chitarrac|c:#d99a4a||chitarre_classiche.html
Chitarra classica per bambini|misura un quarto|38|musica|musica|thom|chitarrac|c:#c9702f;mini:1||chitarre_classiche.html
Armonica a bocca|in Do, Hohner Special 20|33|musica|musica|thom|armonica|c:#c9d1de||armoniche_a_bocca.html
Armonica per bambini|Hohner Speedy|6,60|musica|musica|thom|armonica|c:#e0503a||armoniche_a_bocca.html
Flauto dolce in legno|soprano, per la scuola|48|musica|musica|thom|flauto|c:#a8682f||flauti_dolci.html
Flauto dolce gigante|contrabbasso, alto quasi come una persona|3799|musica|curiosita|thom|flauto|c:#8a4a22;grande:1||flauti_dolci.html
Batteria per bambini|tamburi, piatti e sgabello|115|musica|musica|thom|tamburi|c:#2f8fd0||batterie_acustiche.html
Batteria completa|cinque tamburi, piatti e sgabello|269|musica|musica|thom|tamburi|c:#2a2d36||batterie_acustiche.html
Tromba da principianti|Yamaha, in Si bemolle|539|musica|musica|thom|tromba|c:#e0b03a||trombe.html
Tromba da professionisti|Schagerl, in Si bemolle|2690|musica|curiosita|thom|tromba|c:#d8c070||trombe.html
Fisarmonica|a tasti, 96 bassi|599|musica|musica|thom|fisarmonica|c:#23262f||fisarmoniche1.html
Fisarmonica digitale|suona anche con le cuffie|3790|musica|curiosita|thom|fisarmonica|c:#a8322c||fisarmoniche1.html
Allegro chirurgo|gioco in scatola|29,90|scienza|giochi|bennet|giocoscatola|c:#d8432a;mo:chirurgo
Indovina chi?|gioco in scatola per due|19,99|arte|giochi|bennet|giocoscatola|c:#2f6fc0;mo:facce
Forza 4|gioco di gettoni per due|15,99|scienza|giochi|bennet|giocoscatola|c:#2f5fc0;mo:quattro
Battaglia navale|gioco per due|9,99|geografia|giochi|bennet|giocoscatola|c:#2f7f9a;mo:navi
Tombola|con cartelle e numeri|19,90|storia|giochi|bennet|giocoscatola|c:#b5322c;mo:tombola
Gioco dell’oca|tabellone, dadi e pedine|8,99|natura|giochi|bennet|giocoscatola|c:#4a9a4a;mo:oca
Scarabeo|gioco di lettere e parole|22,99|lingua|giochi|bennet|giocoscatola|c:#2f7a4a;mo:lettere
Monopoly classico|gioco da tavolo|29,90|casa|giochi|bennet|giocoscatola|c:#c9202a;mo:case
Jenga|torre di mattoncini di legno|19,90|scienza|giochi|bennet|torre|c:#d9a868
Cluedo|gioco di indagini|27,99|storia|giochi|bennet|giocoscatola|c:#5a2f6a;mo:lente
Risiko|gioco di strategia|24,99|geografia|giochi|bennet|giocoscatola|c:#a82f2a;mo:mondo
Puzzle da mille pezzi|un paesaggio da comporre|12,99|arte|giochi|bennet|puzzle|c:#2f8f9a
Microscopio per ragazzi|con vetrini|19,99|scienza|giochi|bennet|microscopio|c:#3f5fc0
Mappamondo interattivo|parla e fa domande|79,90|geografia|giochi|bennet|mappamondo|c:#2f7fc0
Auto radiocomandata|in scala uno a ventiquattro|14,99|motori|giochi|bennet|autogioco|c:#d8322a;tele:1
Escavatore giocattolo|con il braccio che si muove|14,99|motori|giochi|bennet|escavatore|c:#f0b02a
Trottola da combattimento|con il lanciatore|10,99|sport|giochi|bennet|trottola|c:#3f6fd0
Karaoke con schermo|cassa, microfoni e video|299|musica|tecno|bennet|karaoke|c:#23262f
Albero di Natale|alto un metro e mezzo|49,99|casa|feste|bennet|alberon|c:#2f7a4a
Mille minilucciole|una catena di luci per l’albero|29,99|casa|feste|bennet|lucine|c:#f0c23a
Vestito da Babbo Natale|completo da adulto|19,90|arte|feste|bennet|babbo|c:#d8222a
Carte Pokémon|una collezione ultra premium|159|arte|curiosita|bennet|carte|c:#e0b02a
Pallone conta palleggi|segna da solo i tocchi|29,99|sport|sport|bennet|pallone|c:#f4f6fa
Piscina autoportante|da 17.203 litri, rettangolare|999|sport|giardino|brico|piscina|c:#2f8fd0
Barbecue a gas|tre fuochi, con coperchio|479|cucina|giardino|brico|bbqgas|c:#2a2d36
Pergola bioclimatica|quattro metri per tre, con lamelle|3590|casa|curiosita|brico|pergola|c:#cdb89a
Gazebo pieghevole|tre metri per due|79,90|casa|giardino|brico|gazebo|c:#2f8f5a
Panchina da giardino|in legno e metallo|69,90|casa|giardino|brico|panchina|c:#a8703a
Dondolo da giardino|con il tettuccio|249|casa|giardino|brico|dondolo|c:#8a94a4
Barbecue a carbone|a carbonella, con griglia cromata|99,90|cucina|giardino|brico|bbq|c:#c9302c
Rasaerba a scoppio|146 centimetri cubici|259|natura|giardino|brico|rasaerba|c:#8a94a4
Tagliabordi elettrico|per i bordi del prato|59,90|natura|giardino|brico|tagliabordi|c:#d8322a
Tubo per irrigare|si allunga fino a sette metri e mezzo|9,90|natura|giardino|brico|tubo|c:#3a9a5a
Terriccio|un sacco da 85 litri|12,99|natura|giardino|brico|sacco|c:#3a7a3a;mo:germoglio
Zerbino in cocco|sessanta per quaranta centimetri|8,75|casa|casa|brico|zerbino|c:#b8844a
Bidone a pedale|sessanta litri|39,90|casa|casa|brico|bidone|c:#2f6fb8
Scaffale in metallo|quattro ripiani|24,95|casa|attrezzi|brico|scaffale|c:#8a96a8
Pittura bianca per pareti|un secchio da dieci litri|24,90|arte|attrezzi|brico|secchio|c:#f0f3f7
Stendibiancheria|in acciaio, da casa e da balcone|29,90|casa|casa|brico|stendino|c:#c3ccd8
Scala telescopica|quattro gradini più quattro|149|casa|attrezzi|brico|scala|c:#c3ccd8;alta:1
Porta da interno|con telaio e maniglia|169|casa|casa|brico|porta|c:#e9e6df
Lampadine a led|tre pezzi|6,90|casa|luci|brico|lampadina|c:#f6e6a0;n:3
Plafoniera con ventilatore|luce e pale insieme|119,90|casa|luci|brico|palesoffitto|c:#a8703a
Scarpiera|quattro ante|79,90|casa|mobili|brico|scarpiera|c:#e9e6df
Cassettiera|sei cassetti|129,90|casa|mobili|brico|cassettiera|c:#d9b98a
Sedia pieghevole|da interno|18,90|casa|mobili|brico|sedia|c:#6aa8d8
Copriwater|sedile con coperchio|19,90|casa|casa|brico|sedile|c:#f4f6fa
Mobile da bagno|con lavabo e specchio illuminato|179|casa|mobili|brico|mobilebagno|c:#f4f6fa
Cuociriso|in acciaio e plastica|29,90|cucina|elettro|brico|cuociriso|c:#23262f
Forno elettrico da tavolo|32 litri|79,90|cucina|elettro|brico|fornetto|c:#3a3d46
Bilancia pesapersone|elettronica, fino a 150 chili|15,90|casa|cura|brico|bilancia|c:#2a2d36
Climatizzatore da parete|9000 BTU, con l’unità esterna|259|casa|elettro|brico|climatizzatore|c:#f0f3f7
Trapano avvitatore|18 volt, due batterie|139,90|casa|attrezzi|brico|trapano|c:#d8322a
Levigatrice palmare|per lisciare il legno|39,95|casa|attrezzi|brico|levigatrice|c:#f08a2a
Idropulitrice|2100 watt|240|casa|attrezzi|brico|idropulitrice|c:#f0c02a
Box da tetto per auto|400 litri|185|motori|auto|brico|boxauto|c:#23262f
Olio per il motore|un litro|8,90|motori|auto|brico|tanica|c:#3a8f4a;mo:goccia
Bicicletta da bambini|ruote da 20 pollici|139|sport|bici|brico|bici|c:#4a8f96;pic:1
Mountain bike|ruote da 29 pollici|229|sport|bici|brico|bici|c:#4a4f5a;mtb:1
Spaccalegna elettrico|spinge con cinque tonnellate|329|natura|attrezzi|maurer|spaccalegna|c:#d8432a|1
Mazza spaccalegna|manico da 90 centimetri|31,50|natura|attrezzi|maurer|mazza|c:#5a6478|1
Forbice per potatura|lunga venti centimetri|4,90|natura|giardino|maurer|cesoie|c:#3a9a4a|1
Cassetta per lettere|in alluminio, color antracite|29,00|casa|casa|maurer|cassettapost|c:#3a3f4a|1
Motogeneratore|a miscela, serbatoio da quattro litri|139,00|motori|attrezzi|maurer|generatore|c:#e0a02a|1
Paranco elettrico|solleva fino a diciotto metri|122,00|scienza|attrezzi|maurer|paranco|c:#e07a2a|1
Martello da carpentiere|testa in acciaio, 300 grammi|5,50|casa|attrezzi|maurer|martello|c:#d8432a|1
Otto cacciaviti|cinque a taglio e tre a croce|11,90|casa|attrezzi|maurer|cacciaviti|c:#f0b02a|1
Metro a nastro|otto metri|15,90|scienza|attrezzi|maurer|metro|c:#23262f|1
Calibro a corsoio|apertura 135 millimetri|16,50|scienza|attrezzi|maurer|calibro|c:#c3ccd8|1
Taglierino|con tre lame a spezzare|2,90|arte|attrezzi|maurer|cutter|c:#f0c02a|1
Carrello portautensili|sei cassetti e 184 utensili|520,00|motori|attrezzi|maurer|carrello|c:#c9202a|1
Colla istantanea|un tubetto da tre grammi|3,50|casa|attrezzi|maurer|colla|c:#e0b02a|1
Lubrificante spray|una bomboletta da 250 millilitri|6,50|motori|attrezzi|maurer|bomboletta|c:#2f5fc0;l:#f0d02a|1
Pistola per colla a caldo|80 watt|8,30|arte|attrezzi|maurer|pistolacolla|c:#2f8fd0|1
Occhiali da lettura|già pronti, varie gradazioni|10,90|lingua|cura|maurer|occhiali|c:#3f6fc0|1
Stivali di gomma|verdi, un paio|14,90|natura|vestire|maurer|stivali|c:#3a7a4a|1
Calze da neve per auto|al posto delle catene|25,90|motori|auto|maurer|calzeneve|c:#e9edf3|1
Trappola per topi|due tavolette adesive|3,20|natura|curiosita|maurer|topo|c:#d9b27a|1
Lettera in Italia|un francobollo, fino a 20 grammi|1,30|lingua|servizi|poste|bustaposta|c:#f4eedb
Lettera raccomandata|in Italia, fino a 20 grammi|6,00|lingua|servizi|poste|bustaposta|c:#f4eedb;racc:1
Pacco ordinario|in Italia, fino a tre chili|10,30|geografia|servizi|poste|paccoposta|c:#c9965a
Galleria degli Uffizi|un biglietto intero, comprato in giornata|25|arte|servizi|uffizi|biglietto|c:#a8322c;d:museo;t:FIRENZE
Giardino di Boboli|un biglietto intero|10|arte|servizi|uffizi|biglietto|c:#2f7a4a;d:giardino;t:FIRENZE
Tessera annuale degli Uffizi|per una persona, tutto l’anno|80|arte|servizi|uffizi|tessera|c:#8a2f3a;mo:museo
Piscina sul lago|ingresso giornaliero feriale, a Stresa|17|sport|servizi|stresa|biglietto|c:#2f8fd0;d:piscina;t:STRESA
Lettino in spiaggia|un giorno di luglio, sul lago a Stresa|10|sport|servizi|stresa|lettino|c:#f0c23a
Palestra|un mese di abbonamento unico, a Vercelli|70|sport|servizi|vercelli|tessera|c:#23262f;mo:peso
Personal training|una lezione in palestra, a Vercelli|35|sport|servizi|vercelli|manubrio|c:#d8432a
Skipass di un giorno|adulto, sulle piste del Civetta in alta stagione|70|sport|servizi|civetta|biglietto|c:#2f6fb8;d:sci;t:CIVETTA
Cappuccino in riva al lago|al tavolo, a Bardolino sul Garda|3,30|cucina|bar|bardolino|tazza|c:#c98a5a;k:cappuccino
Cornetto al bar|una brioche semplice, a Bardolino|2,00|cucina|bar|bardolino|cornetto|c:#d9973f
Toast al bar|semplice, a Bardolino sul Garda|4,50|cucina|bar|bardolino|toast|c:#d9a04a
Mojito|un cocktail in riva al lago, a Bardolino|10,00|cucina|bar|bardolino|calice|c:#a8d88a;k:mojito
Coppa con una pallina|al bar, a Bardolino sul Garda|3,50|cucina|bar|bardolino|gelato|k:pallina;c:#f08aa8
Champagne al bar|una bottiglia intera, a Bardolino|85,00|cucina|curiosita|bardolino|bottiglia|c:#2f4a2a;e:#f0c23a;k:spumante
Pasticcini da asporto|un chilo, a Bardolino|32,00|cucina|bar|bardolino|pasticcini|c:#f0b8c8
Un’ora di trattore|con chi lo guida, in campagna a Reggio Emilia|89,00|natura|curiosita|apima|trattore|c:#c9302a
Un’ora di motosega|con chi la usa, in campagna a Reggio Emilia|36,00|natura|curiosita|apima|motosega|c:#e07a2a
`;
const num = x => +x.replace(',', '.');
const riga = r => { const [n, d, a, p, mat, v, fig, o] = r.split('|'), en = v.startsWith('en:'); return { n, d, a: +a, p: num(p), m: mat, v: en ? v.slice(3) : v, en, fig, o: Object.fromEntries((o || '').split(';').map(x => { const [k, ...y] = x.split(':'), z = y.join(':'); return [k, /^\d+$/.test(z) && k !== 't' ? +z : z]; })) }; };
// il reparto degli oggetti di Wikipedia si ricava dalla materia; serve solo a mescolare
const REP = { tecnologia: 'tecno', motori: 'motori', geografia: 'viaggi', arte: 'servizi', casa: 'documenti', musica: 'tecno', cucina: 'curiosita', lingua: 'documenti' };
const riga2 = r => { const [n, d, p, mat, cat, f, fig, o, of, pg] = r.split('|'), x = riga([n, d, FONTI[f].a, p, mat, '', fig, o].join('|')); x.cat = cat; x.f = f; if (MIS[n]) x.q = MIS[n]; if (of) x.of = 1; if (pg) x.pg = pg; return x; };
// la quantità in breve, scritta accanto al nome dove la descrizione non ci sta: un chilo e un etto non costano uguale
const MIS = Object.fromEntries(`
Olio di semi di girasole=1 litro
Salmone affumicato=200 g
Passata di pomodoro=700 g
Grana Padano riserva=1 kg
Spumante=75 cl
Pandoro=700 g
Prosciutto crudo nazionale=1 kg
Porchetta=1 kg
Caciocavallo silano=1 kg
Gorgonzola e mascarpone=1 kg
Maasdammer=1 kg
Fusi di pollo=1 kg
Salsiccia di suino=1 kg
Burro=250 g
Besciamella=500 ml
Uova di galline all’aperto=6 uova
Yogurt=4 × 125 g
Minestrone surgelato=600 g
Filetti di merluzzo surgelati=340 g
Pan carrè=430 g
Pasta di semola=500 g
Zucchero=1 kg
Caffè macinato=3 × 250 g
Cialde di caffè=50 cialde
Mandorle sgusciate=1 kg
Noci in guscio=500 g
Patatine in busta=300 g
Cioccolato fondente=400 g
Prosecco di Valdobbiadene=75 cl
Birra=66 cl
Bocconcini per gatto=400 g
Detersivo in polvere=105 misurini
Carta igienica=4 rotoli
Dentifricio=75 ml
Caffè macinato classico=4 × 250 g
Gelati a biscotto=6 gelati
Tonno all’olio d’oliva=6 × 60 g
Olio extravergine di oliva=1 litro
Pecorino romano=1 kg
Hamburger=1 kg
Mele Golden=1 kg
Patate di montagna=2,5 kg
Uva bianca=500 g
Pomodori datterini=300 g
Mozzarella=3 × 125 g
Succhi di frutta=6 × 200 ml
Filetti di tonno in vetro=185 g
Capsule di caffè=16 capsule
Crostatine=6 pezzi
Crema di nocciole e cacao=220 g
Croccantini per gatto=440 g
Detersivo liquido=27 lavaggi
Maxi quaderno A4=80 fogli
Matite con gommino=4 matite
Penne a sfera=10 penne
Penna gel a scatto=1 penna
Correttori a nastro=2 pezzi
Matite nere HB=6 matite
Risma di carta A4=500 fogli
Pizza margherita surgelata=485 g
Prosciutto di Parma=1 etto
Salame Felino=1 etto
Cocomero=1 kg
Cannoli siciliani mignon=1 kg
Gelato a cono=8 coni
Aperitivo rosso amaro=70 cl
Whisky scozzese=70 cl
Bibita energetica=355 ml
Asciugamano e ospite=2 pezzi
Calze da uomo=3 paia
Crocchette per cane=10 kg
Lettiera per gatti=10 litri
Bastoncini per i denti del cane=128 g
Sacchetti igienici per cani=60 sacchetti
Shampoo=250 ml
Lacca per capelli=300 ml
Schiuma da barba=300 ml
Rasoi usa e getta=3 rasoi
Acqua profumata per il corpo=50 ml
Pellet per la stufa=15 kg
Carbone di legna=3 kg
Servizio di posate=24 pezzi
Polpette svedesi surgelate=1 kg
Trenino con i binari=45 pezzi
Terriccio=85 litri
Pittura bianca per pareti=10 litri
Lampadine a led=3 pezzi
Olio per il motore=1 litro
Colla istantanea=3 g
Lubrificante spray=250 ml
Pasticcini da asporto=1 kg
Champagne al bar=bottiglia
Trappola per topi=2 tavolette
Palestra=1 mese
Pacco ordinario=fino a 3 kg
`.trim().split('\n').map(r => r.split('=')));
export const OGGETTI = [...T.trim().split('\n').map(r => { const x = riga(r); x.cat = REP[x.m]; return x; }), ...T2.trim().split('\n').map(riga2)];
export const SPESA = ['spesa', 'animali', 'pulizia', 'cura', 'carta', 'bar'];

// Lo stesso oggetto in anni diversi. nome | che cosa | voce | figura | aspetto | anno=prezzo …
const S = `
Topolino|un numero del settimanale a fumetti|Topolino (libretto)|rivista|c:#2f6fd0;t:FUMETTI|2002=1,80|2006=2,10|2010=2,30|2014=2,50|2019=3,00|2023=3,50
Metropolitana di Milano|un biglietto ordinario|Azienda Trasporti Milanesi|biglietto|c:#d8432a;d:metro;t:MM|2018=1,50|2020=2,00|2023=2,20
Deutschlandticket|un mese di treni locali e autobus in Germania|en:Deutschlandticket|biglietto|c:#2f6fb8;d:treno;t:D|2023=49|2025=58|2026=63
Nintendo Switch|la console, modello normale|Nintendo Switch|portatile|c:#2a2f3d;c2:#e8402a;c3:#3aa8d8;r:14|2017=329,99|2022=299,99
Apple TV|la scatoletta che porta internet sulla tele|Apple TV|cubo|c:#23262f|2012=109|2014=99|2015=79
PlayStation 3|la console, modello in vendita quell’anno|PlayStation 3|console|c:#20232c;bomba:1;l:#ff5a4a|2007=599|2009=299
iPod shuffle|il lettore di musica più piccolo|iPod shuffle|lettore|c:#c3c9d4;mini:1|2009=75|2010=55
Efteling|un giorno nel parco di fiabe e giostre|en:Efteling|biglietto|c:#2f8f6a;d:giostra;t:1 DAG|2002=21|2019=42
Totocalcio|il costo di una colonna|Totocalcio|schedina|c:#2f8f5a;t:TREDICI|2020=0,50|2023=1,00
Canone Rai|un anno di abbonamento alla tele pubblica|Canone televisivo in Italia|tele|c:#8a4a2a|2015=113,50|2016=100|2024=70|2025=90
`;
export const SERIE = S.trim().split('\n').map(r => { const [n, d, v, fig, o, ...A] = r.split('|'), x = riga([n, d, 0, '0', 'storia', v, fig, o].join('|')); x.t = A.map(y => { const [a, p] = y.split('='); return { a: +a, p: num(p) }; }); return x; });
