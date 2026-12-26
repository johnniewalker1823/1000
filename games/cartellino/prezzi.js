// Prezzi veri in euro, letti sulle voci di Wikipedia indicate (italiana, o inglese dove c'è «en»). L'anno è quello a cui il prezzo si riferisce; 0 = la voce non dice un anno (letta a dicembre 2026).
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
const num = x => +x.replace(',', '.');
const riga = r => { const [n, d, a, p, mat, v, fig, o] = r.split('|'), en = v.startsWith('en:'); return { n, d, a: +a, p: num(p), m: mat, v: en ? v.slice(3) : v, en, fig, o: Object.fromEntries((o || '').split(';').map(x => { const [k, ...y] = x.split(':'), z = y.join(':'); return [k, /^\d+$/.test(z) && k !== 't' ? +z : z]; })) }; };
export const OGGETTI = T.trim().split('\n').map(riga);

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
