// Che cosa dice ogni carta secondo ogni maestro. Tutto letto nei libri indicati in FONTI e riassunto in italiano.
// Davanti a ogni lettura un segno: + la carta è una buona notizia per quel maestro, - è cattiva, = non lo dice o dipende.
import { mag, num, SEMI } from './carte.js';
export const FONTI = {
  mellet: 'Conte de Mellet, «Recherches sur les Tarots», in Court de Gébelin, Monde primitif, vol. VIII, Parigi 1781',
  etteilla: 'Dictionnaire synonimique du Livre de Thot, scuola di Etteilla, Parigi 1791',
  levi: 'Éliphas Lévi, The Magical Ritual of the Sanctum Regnum, a cura di W. W. Westcott, Londra 1896',
  christian: 'Paul Christian, Histoire de la magie, Parigi 1870',
  papus: 'Papus, Le Tarot des Bohémiens, Parigi 1889 (ed. inglese 1896)',
  mathers: 'Golden Dawn, «Book T», Londra 1888',
  waite: 'A. E. Waite, The Pictorial Key to the Tarot, Londra 1910-11',
  uspenskij: 'P. D. Uspenskij, The Symbolism of the Tarot, San Pietroburgo 1913',
  case: 'Paul Foster Case, An Introduction to Tarot, Stati Uniti, dagli anni Venti in poi',
};
const righe = t => t.trim().split('\n').map(x => x.trim());
const magg = t => Object.fromEntries(righe(t).map((r, i) => ['M' + i, r]));
const semi = (s, t) => Object.fromEntries(righe(t).map((r, i) => [s + (i + 1), r]));
// ---- Etteilla: una parola se la carta è dritta, un'altra se è rovesciata  (segno parola | segno parola)
const ETT = {
  ...magg(`- Follia, stravaganza | - Stupidità, distrazione
  - Malattia | - Malessere, malinconia
  = Riposo, vita ritirata | = Imitazione, fermento
  = Notte, mistero, cosa nascosta | + Giorno, chiarezza
  + Appoggio, sostegno | + Protezione, soccorso
  = Chi domanda: il suo pensiero | = Il filosofo, il saggio
  + Matrimonio, legame | + Unione, accordo
  - Dissenso, sommossa, orgoglio | - Lite, chiasso
  + Giustizia, rettitudine | = L’uomo di legge
  - Traditore, impostore | - Ipocrita che si nasconde
  + Fortuna, felicità | + Aumento, abbondanza
  + Forza d’animo, coraggio | = Il sovrano, chi comanda
  + Prudenza, previsione | = Il popolo, la nazione
  - Mortalità, fine | - Nulla, sonno, inerzia
  + Temperanza, moderazione | = Il prete, la religione
  = Forza maggiore | - Debolezza, forza minore
  - Miseria, bisogno | - Prigione, oppressione
  - Spoliazione, furto | = Aria, parole al vento
  = Discorsi, chiacchiere | = Acqua, segreto, silenzio
  + Chiarimento, luce | = Fuoco, passione
  = Giudizio, buon senso | = Sentenza, decisione
  = Viaggio, cammino | = Terra, stabilità`),
  ...semi('b', `- Caduta, rovina | + Nascita, origine
  - Dispiacere, tristezza | = Sorpresa, spavento
  + Imprese, audacia | + Fine delle pene
  + Società, compagnia | + Prosperità
  + Oro, ricchezza | - Processo, lite
  = Domestico, messaggero | = Attesa, speranza
  = Trattativa, conversazione | - Indecisione
  + Campagna, svago | - Liti in casa, rimorsi
  - Ritardo, rinvio | - Traversie, ostacoli
  - Inganno, perfidia | - Ostacolo, sbarramento
  = Forestiero, cosa insolita | = Notizia, avviso
  = Partenza, distacco | - Disunione, rottura
  + Donna di campagna, onesta | + Buona donna, servizievole
  + Uomo di campagna, onesto | = Uomo buono ma severo`),
  ...semi('c', `+ Tavola, banchetto, abbondanza | = Cambiamento
  + Amore, inclinazione | = Desiderio, voglia
  + Riuscita, guarigione | + Compimento, spedizione
  - Noia, disgusto | = Nuova conoscenza
  = Eredità, lascito | = Parenti, famiglia
  = Il passato | = L’avvenire
  = Pensiero, idea | = Progetto, proposito
  + Ragazza bionda, modesta | + Soddisfazione, festa
  + Vittoria, successo | + Sincerità, franchezza
  = La città, la patria | - Collera, sdegno
  = Ragazzo biondo, studioso | = Inclinazione, attrazione
  + Arrivo, avvicinamento | - Truffa, furbizia
  + Donna bionda, virtuosa | - Donna di rango, di dubbia onestà
  + Uomo biondo, onesto | - Uomo di rango, corrotto`),
  ...semi('s', `= Estremo, eccesso | + Gravidanza, crescita
  + Amicizia, tenerezza | - Falsità, menzogna
  - Allontanamento, distacco | - Smarrimento, errore
  - Solitudine, esilio | + Economia, buona condotta
  - Perdita, sconfitta | - Lutto, funerale
  = Strada, cammino | = Dichiarazione, annuncio
  + Speranza, attesa | + Saggi consigli
  - Momento critico, crisi | - Incidente, imprevisto
  = Ecclesiastico, convento | - Sospetto fondato
  - Lacrime, pianto | + Vantaggio, guadagno
  - Spia, osservatore | = Imprevisto
  = Militare, combattimento | - Ignoranza, sciocchezza
  - Vedovanza, privazione | - Donna malvagia
  = Uomo di legge, giudice | - Uomo malvagio`),
  ...semi('d', `+ Contentezza perfetta | + Borsa piena di denaro
  - Imbarazzo, confusione | = Lettera, scritto
  + Nobiltà, rinomanza | = Infanzia, cose piccole
  + Un regalo | - Chiusura, limite
  + Amante, sposo o sposa | - Disordine, spreco
  = Il presente, adesso | - Ambizione, gelosia
  + Denaro, somma | - Inquietudine
  + Ragazza bruna, cortese | = Di più, aumento, avidità
  = Effetto, conclusione | - Raggiro, tranello
  = Casa, famiglia | = Lotteria, azzardo
  = Ragazzo bruno, allievo | - Prodigalità, sperpero
  + Utilità, profitto | = Inazione, ozio
  + Donna bruna, ricca | - Incertezza, paura
  = Uomo bruno, mercante | - Uomo vizioso`),
};
// ---- Waite: dritta | rovesciata
const WAI = {
  ...magg(`- Follia, ebbrezza, delirio | - Negligenza, apatia, vanità
  = Abilità, diplomazia, sottigliezza; anche malattia e perdita | - Il medico, il mago, un’inquietudine
  = Segreti, il futuro ancora coperto; silenzio e sapienza | = Passione, presunzione, sapere di superficie
  + Fecondità, iniziativa, vita lunga | + Luce, verità, nodi che si sciolgono
  + Stabilità, potere, protezione, un grande personaggio | = Benevolenza; ma anche intralcio e immaturità
  = Matrimonio, alleanza, servitù; l’uomo a cui ci si rivolge | = Buona compagnia, troppa gentilezza, debolezza
  + Attrazione, amore, bellezza, prove superate | - Fallimento, progetti sciocchi
  = Soccorso, provvidenza; ma anche guerra e trionfo | - Tumulto, lite, sconfitta
  + Equità; in tribunale vince chi lo merita | - Cavilli di legge, severità eccessiva
  = Prudenza; ma soprattutto tradimento e dissimulazione | - Nascondersi, travestirsi, cautela senza ragione
  + Destino, fortuna, elevazione, felicità | + Aumento, abbondanza, superfluo
  + Potere, energia, coraggio, successo pieno | - Dispotismo, abuso di potere, debolezza
  = Saggezza, prove, sacrificio, intuizione, profezia | - Egoismo, la folla
  - Fine, distruzione, corruzione; matrimoni che sfumano | - Inerzia, letargo, speranza distrutta
  + Economia, moderazione, buona gestione | = Chiese, sette, sacerdoti; interessi in contrasto
  - Devastazione, violenza, fatalità: predestinato, ma non per forza malvagio | - Fatalità malvagia, meschinità, cecità
  - Miseria, disgrazia, inganno: la catastrofe imprevista | - Lo stesso in misura minore; prigionia
  = Perdita e abbandono; altri leggono speranza e buone prospettive | - Arroganza, impotenza
  - Nemici nascosti, calunnia, buio, terrore, forze occulte | = Instabilità, silenzio, inganni più piccoli
  + Felicità materiale, matrimonio fortunato | + Lo stesso, in misura minore
  = Cambio di posizione, rinnovamento, esito | = Debolezza, ma anche delibera e sentenza
  + Successo sicuro, ricompensa, viaggio | - Inerzia, ristagno, immobilità`),
  ...semi('b', `+ Creazione, invenzione, l’origine da cui parte un’impresa | - Caduta, decadenza, una gioia velata
  = Ricchezza da una parte, tristezza dall’altra: la malinconia di chi domina il mondo | = Sorpresa, meraviglia, paura
  + Forza stabilita, commercio: le sue navi sono in mare | + Fine delle pene
  + Casa in campagna, riposo, festa del raccolto | + Il significato non cambia: prosperità
  = Finta battaglia, gara accanita per la ricchezza | - Liti giudiziarie, inganni
  + Un vincitore con la corona d’alloro: grandi notizie | - Paura del nemico alle porte, slealtà
  + Valore: uno solo contro sei, ma sta più in alto | - Perplessità, imbarazzo, ansia
  + Rapidità, un messaggero; le frecce dell’amore | - Frecce di gelosia, litigi in casa
  = Forza nell’opposizione: aspetta l’assalto e tiene duro | - Ostacoli, avversità
  - Oppressione: la fortuna stessa diventa un peso | - Contrarietà, intrighi
  + Giovane fedele, un messaggero, un postino | - Pettegolezzi, cattive notizie
  = Partenza, trasloco, un viaggio precipitoso | - Rottura, interruzione
  + Donna di campagna, amorevole, onorata | = Buona e parsimoniosa; vicino a carte cattive, gelosa
  + Uomo di campagna, onesto, sposato | = Buono ma severo`),
  ...semi('c', `+ La casa del cuore vero: gioia, nutrimento, abbondanza | - La casa del cuore falso, instabilità
  + Amore, passione, concordia fra i due sessi | = (non ne dà una)
  + Conclusione felice: tre fanciulle brindano, si guarisce | = Compimento; ma anche eccesso nei piaceri
  - Stanchezza e fastidio: gli si offre una coppa e non la guarda | = Novità, nuovi rapporti
  - Perdita, ma qualcosa resta: tre coppe a terra, due in piedi | = Notizie, parentele, un ritorno
  = I ricordi, l’infanzia: una felicità che viene dal passato | = Il futuro, ciò che sta per accadere
  = Doni di fate, immagini della fantasia: niente di solido | = Desiderio, volontà, progetto
  - Il declino di una faccenda: le volta le spalle e se ne va | + Grande gioia, festa
  + Contentezza, benessere, la soddisfazione di chi domanda | + Verità, lealtà, libertà
  + Riposo del cuore, l’amore umano al suo meglio | - Sdegno, violenza
  = Giovane studioso che offre un servizio; un messaggio | = Inclinazione, seduzione
  = Arrivo, una proposta, un invito | - Imbroglio, doppiezza
  + Buona donna, devota, con il dono della visione | - Donna di cui non fidarsi
  + Uomo d’affari o di legge, responsabile, intelligenza creativa | - Uomo doppio, disonesto`),
  ...semi('s', `= Trionfo della forza, l’eccesso in tutto: in amore come in odio | - Lo stesso, con esiti disastrosi
  = Equilibrio, amicizia in stato d’armi: bendata, tiene due lame | - Impostura, doppiezza
  - Rottura, assenza, dispersione: un cuore trafitto | - Smarrimento, confusione
  = Vigilanza, ritiro, il riposo dell’eremita, una tomba | + Buona amministrazione, cautela
  - Degradazione, infamia, perdita | - Lo stesso; sepoltura e lutto
  = Viaggio per acqua, un messo, un espediente | = Confessione, dichiarazione
  = Un tentativo, un piano che può fallire | = Buoni consigli; ma anche ciarle
  - Cattive notizie, crisi, potere incatenato: una donna legata e bendata | - Difficoltà, tradimento, l’imprevisto
  - Morte, fallimento, disperazione: una donna sveglia che piange nel letto | - Prigionia, dubbio, vergogna
  - Dolore, lacrime, desolazione; ma non soprattutto morte violenta | = Vantaggio, ma non dura
  = Vigilanza, servizio segreto, spionaggio | - L’imprevisto, trovarsi impreparati
  = Coraggio, difesa, guerra, distruzione | - Imprudenza, incapacità
  - Vedovanza, tristezza, separazione | - Malizia, inganno
  = Giudizio, autorità, legge, comando | - Crudeltà, perfidia`),
  ...semi('d', `+ Contentezza perfetta, estasi, oro | - Il lato cattivo della ricchezza
  = Allegria: un giovane danza con due monete; ma anche notizie e agitazione | - Allegria forzata
  + Mestiere, lavoro abile; per altri nobiltà e gloria | - Mediocrità, meschinità
  = Attaccarsi a ciò che si possiede; un dono, un’eredità | - Ritardo, opposizione
  - Difficoltà materiali: due mendicanti nella neve | - Disordine, rovina
  + Doni, gratificazione, prosperità presente | - Invidia, gelosia, illusione
  = Denaro, affari, baratto: letture molto contrarie fra loro | - Ansia per un prestito
  + Lavoro, mestiere, forse ancora da apprendista | - Ambizione vuota, usura
  + Prudenza, sicurezza, compimento | - Truffa, progetto annullato
  + Guadagno, affari di famiglia, la dimora | - Caso, azzardo, perdita
  = Studio, applicazione; un messaggio | - Dissipazione, notizie sfavorevoli
  + Utilità, responsabilità, rettitudine | - Ozio, scoraggiamento
  + Opulenza, generosità, sicurezza | - Sospetto, paura
  + Valore negli affari, dono per i numeri | - Vizio, debolezza`),
};
// ---- Golden Dawn: titolo | pianeta e segno | che cosa porta
const GD = {
  ...magg(`= | Aria | Nelle cose dello spirito è idea, ciò che vuole superare la terra; nelle cose materiali è follia
  = | Mercurio | Abilità, saggezza, adattamento, astuzia
  = | Luna | Cambiamento, alternanza, crescere e calare
  + | Venere | Bellezza, felicità, piacere, successo
  = | Ariete | Guerra, conquista, vittoria, ambizione
  + | Toro | Sapienza divina, spiegazione, insegnamento
  = | Gemelli | Ispirazione ricevuta, spinta, azione
  + | Cancro | Trionfo, vittoria, salute (a volte instabile)
  = | Bilancia | Giustizia eterna: la forza trattenuta nell’atto di giudicare
  + | Vergine | Sapienza dall’alto, ispirazione attiva, una corrente inattesa
  + | Giove | Buona fortuna, felicità entro certi limiti
  + | Leone | Coraggio, forza che passa all’azione
  - | Acqua | Sacrificio imposto, punizione, perdita
  = | Scorpione | Tempo, trasformazione non voluta; morte solo con carte precise accanto
  = | Sagittario | Unione di forze, realizzazione
  - | Capricorno | Materia, tentazione materiale, ossessione
  - | Marte | Ambizione, lotta, guerra, caduta
  + | Acquario | Speranza, fede, aiuto inatteso
  - | Pesci | Insoddisfazione, cambiamento voluto, errore e inganno
  + | Sole | Gloria, guadagno, ricchezza
  = | Fuoco | Decisione finale, sentenza senza appello
  = | Saturno | La faccenda stessa di cui si domanda: dipende dalle carte vicine`),
  ...semi('b', `+ Radice del Fuoco | Fuoco | Forza naturale, slancio, vigore
  + Signore del Dominio | Marte in Ariete | Influenza sugli altri, autorità, audacia
  + Signore della Forza stabilita | Sole in Ariete | Speranza realizzata, successo dopo la lotta
  + Signore dell’Opera compiuta | Venere in Ariete | Un lavoro portato a termine con fatica e sistemato
  - Signore della Contesa | Saturno in Leone | Liti, violenza, temerarietà
  + Signore della Vittoria | Giove in Leone | Vittoria dopo la contesa, piacere guadagnato col lavoro
  = Signore del Valore | Marte in Leone | Vittoria possibile: dipende dal coraggio che si mette
  = Signore della Rapidità | Mercurio in Sagittario | Troppa forza troppo in fretta: passa subito
  + Signore della Grande Forza | Luna in Sagittario | Forza salda che nulla scuote, salute che torna
  - Signore dell’Oppressione | Saturno in Sagittario | Forza crudele usata per fini egoisti
  = Principessa di Bastoni | Terra del Fuoco | Brillante, coraggiosa, improvvisa nell’ira e nell’amore
  = Principe di Bastoni | Aria del Fuoco | Veloce, forte, precipitoso, ma nobile e giusto
  = Regina di Bastoni | Acqua del Fuoco | Forza costante, capacità di comando, eppure benvoluta
  = Re di Bastoni | Fuoco del Fuoco | Attivo, generoso, fiero, impetuoso`),
  ...semi('c', `+ Radice dell’Acqua | Acqua | Fertilità, bellezza, piacere
  + Signore dell’Amore | Venere in Cancro | Armonia del maschile e del femminile
  + Signore dell’Abbondanza | Mercurio in Cancro | Pienezza, ospitalità, allegria, buona fortuna
  = Signore del Piacere mescolato | Luna in Cancro | Un piacere ricevuto, ma con qualche disagio
  - Signore della Perdita nel piacere | Marte in Scorpione | Delusione proprio in ciò da cui si aspettava gioia
  + Signore del Piacere | Sole in Scorpione | Il principio, solo il principio, di una crescita
  - Signore del Successo illusorio | Venere in Scorpione | Inganno nel momento della vittoria, promesse mancate
  - Signore del Successo abbandonato | Saturno in Pesci | Si getta la cosa appena ottenuta: l’interesse cala
  + Signore della Felicità materiale | Giove in Pesci | Desideri esauditi, piacere completo
  + Signore del Successo perfetto | Marte in Pesci | Felicità duratura, perché ispirata dall’alto
  = Principessa di Coppe | Terra dell’Acqua | Dolcezza, poesia, fantasia, a volte pigrizia
  - Principe di Coppe | Aria dell’Acqua | Sottile, violento, artista: calmo fuori, feroce dentro
  = Regina di Coppe | Acqua dell’Acqua | Sognante, gentile, ma non si scomoda per nessuno
  = Re di Coppe | Fuoco dell’Acqua | Grazioso, poetico, indolente, entusiasta se lo si scuote`),
  ...semi('s', `= Radice dell’Aria | Aria | Forza invocata, immensa nel bene e nel male
  = Signore della Pace ristabilita | Luna in Bilancia | Lite ricomposta, ma con una tensione che resta
  - Signore del Dolore | Saturno in Bilancia | Separazione, discordia, lacrime
  + Signore del Riposo dalla lotta | Giove in Bilancia | Convalescenza, pace dopo la guerra
  - Signore della Sconfitta | Venere in Acquario | Perdita, malignità, maldicenza
  + Signore del Successo meritato | Mercurio in Acquario | Successo dopo ansia e fatica
  - Signore dello Sforzo instabile | Luna in Acquario | Cedere quando la vittoria è a portata di mano
  - Signore della Forza accorciata | Giove in Gemelli | Troppa forza sulle piccole cose: ristrettezza, prigione
  - Signore della Disperazione e Crudeltà | Marte in Gemelli | Sofferenza, malattia, crudeltà
  - Signore della Rovina | Sole in Gemelli | Rovina di ogni progetto: quasi peggio del Nove
  + Principessa di Spade | Terra dell’Aria | Saggezza, acutezza, destrezza
  = Principe di Spade | Aria dell’Aria | Pieno di idee, diffidente: distrugge in fretta quanto crea
  = Regina di Spade | Acqua dell’Aria | Osservatrice acuta, sottile, sicura
  = Re di Spade | Fuoco dell’Aria | Attivo, abile, coraggioso, portato a comandare`),
  ...semi('d', `= Radice della Terra | Terra | La materia nel bene e nel male: guadagno, lavoro, potere
  = Signore del Mutamento armonioso | Giove in Capricorno | Guadagno e perdita si alternano; un cambiamento gradito
  + Signore delle Opere materiali | Marte in Capricorno | Costruire, commerciare: cose che si affermeranno più tardi
  + Signore del Potere terreno | Sole in Capricorno | Guadagno assicurato, che però non porta oltre
  - Signore dell’Affanno materiale | Mercurio in Toro | Perdita del lavoro o del denaro
  + Signore del Successo materiale | Luna in Toro | Prosperità negli affari, influenza, rango
  - Signore del Successo incompiuto | Saturno in Toro | Speranze deluse: molto lavoro e poco frutto
  = Signore della Prudenza | Sole in Vergine | Troppa cura per le piccole cose a scapito delle grandi
  + Signore del Guadagno materiale | Venere in Vergine | Beni che crescono, eredità
  + Signore della Ricchezza | Mercurio in Vergine | Il culmine della fortuna, e niente oltre
  + Principessa di Denari | Terra della Terra | Generosa, diligente, benevola, perseverante
  = Principe di Denari | Aria della Terra | Costante, affidabile, pratico; lento all’ira
  = Regina di Denari | Acqua della Terra | Impulsiva ma timida, di gran cuore, dai molti umori
  = Re di Denari | Fuoco della Terra | Laborioso, paziente, un po’ pesante`),
};
// ---- Papus: i minori si ricavano (vedi regole.js), qui le righe del suo libro
const PAP = {
  ...magg(`- Azioni sconsiderate, pazzia
  = L’uomo che domanda
  = La donna che domanda
  + Azione, iniziativa
  + Volontà
  + Ispirazione
  + Amore
  + Trionfo, protezione della Provvidenza
  + Giustizia
  + Prudenza
  + Fortuna, destino
  + Forza, fermezza
  - Prove, sacrificio
  - Morte
  + Temperanza, economia
  - Forza immensa, malattia
  - Rovina, delusione
  + Speranza
  - Nemici nascosti, pericolo
  + Felicità materiale, matrimonio fortunato
  = Cambio di posizione
  + Successo assicurato`),
  ...semi('b', `+ L’impresa comincia
  - Un ostacolo improvviso ferma l’impresa appena nata
  + Le basi dell’impresa sono poste: avanti senza paura
  - Ecco gli ostacoli all’impresa: bisogna prepararsi
  + Gli ostacoli sono superati: vittoria
  - Gli ostacoli hanno la meglio: l’impresa fallisce a metà
  + Successo certo dell’impresa
  = L’impresa riesce solo in parte
  + Il successo dell’impresa continua
  = L’impresa è incerta: lo dirà la carta che segue
  + Un ragazzo bruno, amico; un messaggio da un parente
  + Un giovane bruno, amico
  + Una donna bruna, seria, buona consigliera
  + Un uomo bruno, amico, padre di famiglia`),
  ...semi('c', `+ Un amore comincia
  - Piccoli ostacoli posti da uno dei due innamorati
  + L’amore è ricambiato
  - Ostacoli seri all’amore: vengono da altri
  + Gli ostacoli all’amore sono vinti dopo una lotta
  - Gli ostacoli trionfano: amore distrutto, vedovanza
  + Riuscita assicurata agli innamorati
  = L’amore riesce solo in parte
  + Maternità: l’amore dura
  = L’amore è incerto: lo dirà la carta che segue
  + Un ragazzo biondo, un messaggero, una nascita
  + Un giovane biondo: l’innamorato
  + Una donna bionda: la donna amata
  + Un uomo biondo, celibe, un giudice o un avvocato`),
  ...semi('s', `- Un’inimicizia comincia
  + L’inimicizia non dura
  - L’odio si stabilisce
  + Successo contro il nemico
  - Il nemico trionfa proprio quando si credeva di aver vinto
  + Il nemico è finalmente ridotto all’impotenza
  - Successo assicurato al nemico
  = Il nemico vince solo in parte
  - L’odio dura
  = L’inimicizia è incerta: lo dirà la carta che segue
  - Un ragazzo nemico, cattive notizie, un ritardo
  - Un giovane bruno, nemico, una spia
  - Una donna bruna malvagia, calunnie
  - Un uomo bruno malvagio, un nemico potente`),
  ...semi('d', `+ La fortuna comincia: un’eredità, un dono
  - È difficile porre le prime basi della fortuna
  + Una piccola somma
  - Perdita di denaro
  + Un successo che compensa la perdita
  - Rovina
  + Una grande fortuna
  = Riesce solo in parte: grossa perdita proprio sul più bello
  + Una fortuna che dura
  = La fortuna è incerta: lo dirà la carta che segue
  = Un ragazzo biondo, un messaggero, una lettera
  = Un giovane biondo, un forestiero, un arrivo
  - Una donna bionda, indifferente o ostile
  - Un uomo biondo, indifferente o ostile`),
};
// ---- Lévi, Christian, Uspenskij, Case: solo i maggiori
const LEV = magg(`= Il sensibile, la carne, la vita eterna
  + Dio, lo spirito, l’unità; l’uomo suo riflesso
  = La casa di Dio e dell’uomo, il santuario, la Cabala
  + La Parola, il numero tre, la pienezza della natura
  + L’iniziazione, il potere, la pietra cubica
  = La religione, la filosofia, la dimostrazione
  = L’intreccio, l’antagonismo, il conflitto di due triadi
  + L’arma, la regalità, il sacro numero sette
  = L’equilibrio fra attrazione e repulsione
  + La bontà, la morale; la lampada del mago
  + La paternità, la forza virile, il principio
  + L’energia indomabile: chi vuole a lungo, ottiene
  = L’adepto legato ai suoi giuramenti; Prometeo punito
  = Dominio, rinascita: la morte è un fantasma dell’ignoranza
  = Il cielo del Sole, le stagioni, le temperature
  - Una forza cieca: aiutala e ti serve, seguila e sei perso
  - Il cielo della Luna, le sovversioni, la debolezza
  + L’influsso dell’idea sulla forma, l’immortalità
  = Gli elementi, il mondo visibile, la luce riflessa
  + Il principe del cielo, la vetta, la testa
  + La forza generatrice della terra, la vita vegetale
  + Il microcosmo, il riassunto di tutto in tutto`);
const CHR = magg(`- Espiazione. Il cieco va verso l’obelisco spezzato, e il coccodrillo lo aspetta
  + Volontà. Volere il male è meno fatale che non volere niente
  = Scienza occulta. Cerca la verità con gli occhi della volontà e taci i tuoi progetti
  + Azione. Affermare il vero e volere il giusto è già crearli a metà
  + Realizzazione. Le tue speranze dipendono da qualcuno più potente: cercalo
  = Ispirazione. Il genio del Bene è alla tua destra, quello del Male a sinistra: ascolta
  - Prova. La tua volontà oscilla: l’indecisione è peggio di una scelta sbagliata
  + Vittoria. Rovesciando gli ostacoli rovescerai i nemici
  = Equilibrio. Ogni azione ha la sua reazione: prevedila
  = Prudenza. Un sassolino può rovesciare il carro del padrone del mondo
  = Fortuna. Per osare bisogna saper tacere fino al momento giusto
  + Forza. Gli ostacoli sono fantasmi: procedi con fede
  - Morte violenta. Un accidente funesto ti aspetta sulla strada; dona, e non aspettarti che ingratitudine
  = Trasformazione. La morte è una nascita in un’altra vita
  + Iniziativa. L’acqua, goccia a goccia, consuma la pietra
  - Fatalità. Il fulmine colpisce la quercia dopo averla risparmiata per un secolo
  - Rovina. La punizione dell’orgoglio; ma ogni prova accettata è un gradino
  + Speranza. È sorella della Fede: anche spogliato di tutto, l’uomo la conserva
  - Delusioni. Gli spiriti ostili tendono agguati, quelli servili nascondono i tradimenti nelle lusinghe
  + Felicità terrena. La luce dei misteri illumina chi sa usarla e fulmina gli altri
  = Rinnovamento. La ruota girerà quando non te l’aspetti: non addormentarti
  + Ricompensa. L’impero del mondo è l’impero della Luce`);
const USP = magg(`- L’uomo comune, che porta nel sacco i simboli magici e ha dimenticato a che servono
  + L’uomo intero, il superuomo: guardandolo vedi te stesso
  = Il mistero, la sala della Sapienza: impara a distinguere il vero dal falso
  + La natura che si rinnova: ciò che i sensi vedono fiorire
  + La Legge del Quattro: i quattro elementi in un solo nome
  = Il lato nascosto di tutte le religioni
  = L’uomo perfetto che cerca sé stesso attraverso l’amore
  - L’immaginazione, l’illudersi da soli, i mezzi artificiali per arrivare
  + La verità, la conoscenza reale
  + Chi cerca la verità per la strada giusta, con la luce dentro
  = La vita che cambia sempre e resta sempre la stessa
  + La forza dell’unione e dell’infinito
  - Il dolore di una coscienza più alta, legata dal corpo e dalla mente
  = L’altra faccia della vita: andarsene e tornare nello stesso momento
  + Il Tempo, la quarta dimensione, l’eterno Adesso
  - La debolezza, la menzogna, la caduta nella separazione
  - La torre di Babele, le sette, la confusione delle lingue
  + Ciò che si vede nell’estasi, la fantasia della natura
  - Il mondo astrale visto coi mezzi artificiali della magia: le paure della notte
  + La forza creatrice, il fuoco della vita
  + La vittoria continua della vita sulla morte
  + Il mondo com’è davvero, non come appare`);
const CAS = magg(`+ La supercoscienza: la forza senza limiti da cui viene tutto. Guardala quando sei giù
  + L’attenzione, la mente cosciente: concentrarsi è facile come puntare un dito
  = La memoria, il subcosciente: conserva ogni cosa vissuta
  + L’immaginazione creatrice: attenzione e memoria insieme danno frutto
  + La ragione che mette ordine nelle immagini della mente
  + L’intuizione, l’insegnamento che viene da dentro: si sente solo nella calma
  + Il discernimento: mente cosciente e subcosciente sono diverse ma pari
  + La conciliazione degli opposti; credere di volere tutto da soli è un’illusione
  + L’educazione e l’equilibrio: l’azione che pesa e corregge
  + La risposta: nessun gesto nasce solo da noi
  = La comprensione dei cicli: i fatti ritornano con regolarità
  + La suggestione: il subcosciente si lascia guidare con dolcezza dalla mente cosciente
  = Il rovesciamento: pensare, parlare e agire al contrario di come fanno tutti
  = La dissoluzione delle forme inutili: la stessa forza che ama e che scioglie
  + La verifica: provare su di sé, mescolando gli opposti nella giusta misura
  = L’apparenza: come sembrano le cose, non come sono
  = Il risveglio: crolla un’idea sbagliata, e con lei le superstizioni
  + La meditazione, la rivelazione: qualcosa si compie attraverso di noi
  = Il sonno, in cui le immagini scelte da svegli entrano nel corpo
  + La rigenerazione: coscienza e subcosciente come due bambini che ricominciano
  + La realizzazione: accorgersi che la vita umana non è solo nel tempo
  + La coscienza cosmica: sentire l’universo come un corpo solo`);
// ---- de Mellet: i maggiori sono una storia che si legge dal 21 al Matto; i minori sono quelli delle carte francesi (7 8 9 10, fante, regina, re e asso)
const MEL = {
  ...magg(`- Porta i suoi difetti in un sacco sulle spalle, mentre una tigre, il rimorso, gli morde le gambe
  - Con la verga dei maghi inganna la credulità dei popoli
  - L’orgoglio dei potenti e l’idolatria: Giunone coi pavoni
  = Una regina con la mazza in mano: è l’età del ferro
  - Un re insaziabile: l’elmo dietro ha i denti di una sega
  - Giove col fulmine: minaccia la terra e le dà dei re nella sua collera
  = L’uomo ondeggia fra il vizio e la virtù, e non lo guida più la ragione
  - Un re in armatura: i delitti e le battaglie dell’età del ferro
  + La Giustizia chiude il secolo d’argento
  = Il saggio che con la lanterna cerca la giustizia sulla terra
  - Le ingiustizie della dea incostante: in cima sta una scimmia incoronata
  + La Forza viene in aiuto della Prudenza e abbatte il leone
  = Gli accidenti della vita: per evitarli si cammina con prudenza, un piede sospeso
  - Falcia teste coronate e teste qualunque
  + Un angelo insegna a mettere acqua nel vino e misura nelle passioni
  - Tifone viene a turbare l’innocenza: finisce l’età dell’oro
  - L’uomo e la donna sono cacciati dal paradiso terrestre
  = La creazione delle stelle e dei pesci
  - La creazione della luna: cane e lupo ululano, la strada è difficile
  + La creazione del sole, che illumina l’unione dell’uomo e della donna
  + La creazione dell’uomo: non i morti che risorgono, ma i figli della terra
  + L’Universo: Iside fra le quattro stagioni. È la prima carta, non l’ultima`),
  b1: '= Una notizia, una lettera, di fortuna', c1: '= Una notizia, una lettera, felice', s1: '= Una notizia, una lettera, di pena', d1: '= Una notizia, una lettera, dalla campagna',
  b7: '= Una ragazza; il seme porta successo', b8: '= Una ragazza; il seme porta successo', c7: '= Una ragazza; il seme porta felicità', c8: '= Una ragazza; il seme porta felicità', s7: '= Una ragazza; il seme porta affanni', s8: '= Una ragazza; il seme porta affanni', d7: '= Una ragazza; il seme porta indifferenza', d8: '= Una ragazza; il seme porta indifferenza',
  c9: '+ La carta del Sole: cose brillanti, successi', b9: '+ Meraviglioso presagio, specie accanto al Nove di Coppe', d9: '- Un ritardo, nel bene o nel male', s9: '- La carta peggiore: rovine, malattie, morte',
  c10: '= La città', d10: '= La campagna', b10: '+ Fortuna, denaro', s10: '- Pene e dispiaceri',
  ...Object.fromEntries([...'bcsd'].flatMap(s => [[s + 11, '= Un giovane: guerriero, innamorato o rivale'], [s + 13, '= Una dama: accorta, fedele o leggera, secondo le vicine'], [s + 14, '= Un sovrano, un genitore, un magistrato, un vecchio']])),
};
const TAV = { etteilla: ETT, waite: WAI, mathers: GD, papus: PAP, levi: LEV, christian: CHR, uspenskij: USP, case: CAS, mellet: MEL };
// lettura(maestro, carta, rovesciata) → { v: 1 | -1 | 0, t: testo, ti?: titolo, as?: pianeta e segno } oppure null se quel maestro non ne parla
export function lettura(m, c, r = false) {
  const x = TAV[m]?.[c]; if (!x) return null; const V = { '+': 1, '-': -1, '=': 0 }, P = x.split('|').map(q => q.trim()), v = V[P[0][0]], a = P[0].slice(1).trim();
  if (m === 'mathers') return { v, ti: a, as: P[1], t: P[2] };
  if (m === 'etteilla' || m === 'waite') { if (!r) return { v, t: a }; if (P[1].includes('(')) return null; return { v: V[P[1][0]], t: P[1].slice(1).trim(), r: 1 }; }
  return { v, t: a };
}
// chi distingue la carta dritta da quella rovesciata
export const ROVESCI = ['etteilla', 'waite'];
export const parla = (m, c) => !!lettura(m, c);
export { mag, num, SEMI };
