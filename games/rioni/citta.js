// Rioni: tre città inventate. zone: nome|vie. carte: testo|effetto (r100 incassi, p50 paghi, v0 vai alla casella, a-3 ti sposti, f commissariato, u lasciapassare, c25 per ogni piano, g20 da ognuno, d20 a ognuno)
const Q = (id, n, z, tr, se, c) => ({ id, n, zone: z.trim().split('\n').map(r => { const [a, b] = r.split('|'); return { n: a, v: b.split(',') }; }), tram: tr.split(','), serv: se.split(','), carte: c.trim().split('\n').map(r => { const [t, e] = r.split('|'); return { t, e }; }) });
export const CITTA = [
  Q('vela', 'Porto Vela', `
Darsena vecchia|Calata dei Cordai,Vicolo del Sale
Mercato|Via dei Barili,Piazza delle Reti,Via del Pepe
Officine|Via dell’Incudine,Via dei Tornitori,Piazzale del Maglio
Giardini|Viale dei Lecci,Via delle Serre,Largo della Fontana
Teatro|Via del Loggione,Via dei Sarti,Piazza dell’Opera
Università|Via degli Astronomi,Corso degli Studi
Collina|Salita del Belvedere,Via delle Ville
Faro|Lungomare del Faro,Terrazza sul Mare`, 'Linea 1 Porto,Linea 2 Mercato,Linea 3 Collina,Linea 4 Faro', 'Acquedotto,Centrale elettrica', `
Un traghetto ha urtato il tuo pontile. L’assicurazione paga.|r120
Il tetto di una casa perde. Chiami l’idraulico, poi il muratore.|p60
Il comune rimborsa una tassa pagata due volte.|r80
Scirocco: la mareggiata allaga gli androni. Pompe e segatura.|c20
Prendi l’ultimo tram fino al capolinea della partenza.|v0
Hai parcheggiato sulle rotaie. Ti accompagnano loro.|f
Un amico avvocato ti deve un favore: tienilo per quando servirà.|u
Festa del patrono: gli altri comprano i tuoi biglietti della lotteria.|g25
Offri il pranzo per l’inaugurazione. Mangiano tutti.|d25
Hai affittato la terrazza per un matrimonio.|r100
Hai dimenticato il portafoglio: torni indietro di tre passi.|a-3
Una scorciatoia fra i vicoli: avanti di quattro.|a4
Una nave da crociera si ferma due giorni in porto.|r150
Rinnovo delle licenze. Lo sportello prende solo contanti.|p100
Ti chiamano con urgenza in Lungomare del Faro.|v32
Vendi vecchie ancore a un arredatore.|r50`),
  Q('valle', 'Roccalta', `
Stazione|Via dello Scambio,Piazzale dei Treni
Concerie|Via dei Cuoi,Vicolo delle Vasche,Ponte delle Concerie
Mulini|Via della Macina,Riva dei Mulini,Via del Grano
San Biagio|Via del Campanile,Piazza San Biagio,Via delle Campane
Portici|Portico degli Orefici,Portico dei Librai,Piazza dei Portici
Terme|Viale delle Acque,Piazza delle Terme
Castello|Via della Guardia,Via delle Mura
Cresta|Via Panoramica,Piazza della Funivia`, 'Funivia Valle,Funivia Terme,Funivia Castello,Funivia Cresta', 'Sorgente,Segheria', `
La neve è arrivata presto, e con lei gli sciatori.|r150
Gelano i tubi in tutte le case. Tocca a te.|c25
Una valanga chiude la strada: tornare è più semplice.|a-3
Vinci la gara dei formaggi. Il premio è in denaro.|r100
Hai acceso i fuochi d’artificio dentro il bosco. Il commissario ti vuole parlare.|f
Il commissario è tuo cugino di secondo grado. Ricordatelo.|u
Raccolta per rifare il tetto del rifugio: ognuno mette la sua parte, a te.|g20
Il giro di vin brulé lo paghi tu.|d20
Riparazione della caldaia, di domenica.|p120
La funivia oggi è gratis: avanti di cinque.|a5
Torni in paese a ritirare la posta.|v0
Un regista vuole girare davanti a casa tua.|r90
Hai perso la causa per il confine del prato.|p80
Ti aspettano in Piazza della Funivia.|v35
La legna vale il doppio, quest’anno.|r60
Multa per un comignolo troppo alto.|p50`),
  Q('fiume', 'Tre Ponti', `
Barche|Via dei Traghetti,Alzaia Bassa
Risaie|Via delle Mondine,Via delle Rane,Corte del Riso
Cartiere|Via degli Stracci,Via della Filigrana,Piazza della Carta
Quartiere nuovo|Viale dei Tigli,Via del Velodromo,Piazza Nuova
Musei|Via dei Restauratori,Via delle Statue,Piazza dei Musei
Tribunale|Via dei Notai,Piazza della Bilancia
Isola|Riva di Levante,Riva di Ponente
Duomo|Via degli Archi,Piazza del Duomo`, 'Vaporetto 1,Vaporetto 2,Vaporetto 3,Vaporetto 4', 'Chiuse,Officina del gas', `
Il fiume è salito fino al primo gradino, e si è fermato.|r50
Il fiume è salito fino alle cantine.|c20
Una casa editrice compra tutta la tua carta.|r130
Nebbia: sbagli ponte e torni sui tuoi passi.|a-3
Hai pescato senza permesso, davanti al commissariato.|f
Aiuti un giudice a cambiare la gomma. Ti lascia un biglietto.|u
Regata: hai scommesso sulla barca giusta contro tutti.|g25
Regata: hai scommesso sulla barca sbagliata.|d25
Un turista rompe una statua in casa tua, e paga.|r100
Il vaporetto salta una fermata: avanti di quattro.|a4
Restauro della facciata, obbligatorio.|p110
Il notaio trova un errore, a tuo favore.|r90
Il notaio trova un altro errore.|p70
Appuntamento in Piazza del Duomo.|v35
Sbarchi alla partenza.|v0
Consegna delle vecchie chiavi del mulino a un museo.|r60`)];
