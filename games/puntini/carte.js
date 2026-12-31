// Le carte di casa. SAPORI: di che cosa fa ridere una carta. Ogni risposta sta sotto il suo sapore; dopo la barra i sapori in più, dopo ^ il genere quando l'articolo non lo dice (f, p, fp).
export const SAPORI = { m: 'le meschinità', f: 'i parenti', u: 'uffici e lavoro', g: 'le cose grandiose', b: 'le bestie', n: 'le disgrazie', c: 'i guai del corpo', t: 'la tavola', i: 'le figuracce', s: 'telefoni e macchine' };
const RISPOSTE = {
m: `il posto auto del vicino
lo scontrino tenuto per principio
una differenza di un euro e quaranta
una penna prestata e mai dimenticata
la busta di plastica da dieci centesimi|t
i punti del supermercato|t
una recensione da una stella, lasciata per vendetta|s
il saluto tolto nel 1994|f
i saponcini rubati in albergo
chi ti fa notare che hai preso due biscotti|t
la soddisfazione di avere ragione alle tre di notte
il cuscino buono, nascosto agli ospiti
la riunione di condominio|u
un regalo riciclato alla stessa persona che l’aveva fatto|i
una causa di nove anni per una siepe|u
il biglietto anonimo in ascensore
la lista di chi non ha fatto gli auguri|f
venti euro trovati nella giacca di un altro
la coperta tirata tutta da una parte
una querela per un vaso di gerani|u
il vicino che annaffia quando hai steso
chi divide il conto con la calcolatrice|t
un carrello lasciato di traverso, con cattiveria
l’ultimo posto a sedere sull’autobus
il gradino più alto del podio, ma del torneo di bocce|g
il permesso di dire «te l’avevo detto»
chi taglia la fila con la scusa «una domanda sola»|u
la statuetta orrenda che si tira fuori quando viene la zia|f
un’offesa del secolo scorso, lucidata ogni domenica
il parcheggio trovato da un altro
una moneta incastrata nel distributore|s
chi abbassa il finestrino solo per scuotere la testa
due sedie messe in strada per tenere il posto
la metà più grande della torta|t
un applauso lungo appena il necessario
il deposito cauzionale|u
la gioia segreta quando piove sulle ferie degli altri
l’interruttore della luce delle scale
una gara a chi finge di non vedere la polvere
quarant’anni di silenzio per un ombrello^p|f`,
f: `mia zia che filma tutto con il dito davanti|s
il cugino che «ha un’idea per un locale»|u
la suocera, senza preavviso
nonna che ti vede dimagrire da ottant’anni|t
il parente che nessuno sa di chi sia parente
il pranzo di Natale, secondo tempo|t
lo zio che spiega l’universo dopo il secondo bicchiere|g
una foto di classe in cui nessuno sorride
l’eredità della zia: undici orologi fermi|n
il gruppo di famiglia, 214 messaggi non letti|s
mio cognato in accappatoio|c
tre nipoti e un tamburo
la domanda «e il fidanzato?» davanti al salmone|i
l’albero genealogico, con le cancellature
il matrimonio di una cugina che non sapevo di avere
la voce di mia madre quando usa nome e cognome
papà che «lo aggiusta lui»|s
il cugino bravo
nonno, un trattore e nessuna patente|n
la zia che bacia sugli occhiali|i
un testamento scritto sul retro di una ricetta|t
la telefonata in cui parlano in quattro|s
il servizio buono, mai usato in quarant’anni
la cameretta diventata «studio»
la prozia che ha seppellito tutti e sta benissimo|n
le ciabatte dello zio, senza lo zio|n
i cugini del nord
i cugini del sud
il bambino che dice la verità a tavola|i
una riconciliazione durata fino al caffè|t
il battesimo di qualcuno, da qualche parte, adesso
mamma che ha «solo spostato» i documenti|u
un padrino di cui non conosco il cognome
sette fratelli e un bagno|c
il filmino delle vacanze, versione integrale|s
la nonna che bara a carte e lo nega|m
il nipote che «di computer se ne intende»|s
una torta con il nome sbagliato|t
la zia che piange già all’ingresso
il silenzio di papà al casello`,
u: `una riunione che poteva essere una riga|s
il modulo per chiedere il modulo
lo sportello 7, chiuso
il collega che scrive «gentile sollecito»|m
una marca da bollo del 1987
il direttore che «vuole solo ascoltare»
tre firme, di cui una di un defunto|n
la pausa caffè dentro la pausa pranzo|t
un corso di motivazione di otto ore
la stampante, che ha capito la mia fretta|s
il collega che microonda il pesce|t
la mail inviata a tutti per errore|i
una promozione senza aumento
il numero 84, mentre servono il 12
la parola «sinergia» detta sul serio
l’ufficio reclami, che si lamenta
un timbro troppo potente|g
lo stagista che manda avanti tutto
il capo su un monopattino|i
una presentazione di centoventi pagine|s
il consulente che ripete quello che hai detto tu
la sedia comoda, contesa da tre reparti|m
un permesso di mezz’ora scritto come un poema|g
la password scritta sotto la tastiera|s
una circolare sul corretto uso delle circolari
il sindacato delle cicogne|b
il badge dimenticato dentro
un ragioniere al tramonto|g
la festa di pensionamento di uno che nessuno conosceva|i
il fax, che non è mai morto|s
una firma digitale fatta con il dito|s
la clausola 14, comma terzo
due ore di «mi sentite?»|s
l’impiegata che sa tutto e non dice niente
un archivio pieno di fogli e un gatto|b
il tirocinio non retribuito
la cassa numero 4, che sta chiudendo
la rinuncia scritta a qualsiasi speranza|n
un cartello «torno subito» ingiallito dal sole
l’organigramma, disegnato da chi se n’è andato`,
g: `la caduta dell’Impero romano
un esercito di terracotta
il Big Bang, ma visto da vicino
quaranta giorni nel deserto
la settima piaga d’Egitto|n
una statua equestre di me|i
il destino, in ritardo
la musica delle sfere celesti
una profezia vaga e molto fastidiosa
il Medioevo
un vulcano che si sveglia di cattivo umore|n
tutto l’oro del Perù
l’ultimo dei Mohicani
la fine del mondo, rimandata per maltempo|n
una spada nella roccia sbagliata|i
la curvatura dello spazio e del tempo
mille elefanti e una sola montagna|b
il trono, con un cuscino per la schiena|c
la scoperta dell’America per errore|i
un discorso alla nazione senza nazione
una civiltà perduta e ancora offesa|m
il cavallo di Troia, con dentro i Troiani|i
il segreto dell’immortalità, scritto a matita
un’eclissi totale proprio durante la foto|s
la grandezza dell’uomo di fronte all’oceano
un arcangelo con la tromba nuova
la dinastia dei Borboni
il giudizio universale, prima udienza|u
una colonna dorica in salotto
due imperi in guerra per un’isola con un pozzo|m
la biblioteca di Alessandria, prima dell’incendio|n
un tuono al momento giusto
l’arca di Noè, posti in piedi|b
il punto da cui si vede tutto e non si capisce niente
un’armata che ha sbagliato valle|i
la quinta sinfonia suonata al citofono|s
il re, in incognito, riconosciuto da tutti|i
la notte dei tempi
un trattato di pace con una macchia di sugo|t
il monte Olimpo in bassa stagione`,
b: `un’oca con un piano
tre piccioni che si credono i padroni del balcone|m
il gatto che ti guarda mentre sbagli|i
una mucca in ascensore
il cane di un altro, felicissimo|i
una tartaruga in fuga da sei anni
un pavone in tangenziale
la zanzara delle tre e un quarto
un pesce rosso con molta esperienza
la capra che ha mangiato i documenti|u
un pappagallo che imita la suoneria|s
uno scoiattolo che sa dove abito
il topo che ha messo su famiglia dietro il frigo|f
un cavallo che non è d’accordo
otto gattini in una valigia
il ragno grande, quello che prima era lì e adesso no|n
un cinghiale in seconda fila|m
la medusa, in vacanza anche lei
un asino laureato|u
una gallina con lo sguardo di chi ha visto cose|n
il cane che ha capito la parola «veterinario»
un orso, ma educato
le anatre, organizzate
la mosca chiusa in macchina con te
un gabbiano e il mio panino|t
un lama che sputa solo ai dirigenti|u
la talpa del giardino, che ha vinto|m
il merlo che comincia alle quattro
un criceto in piena crisi
una foca su un materassino
tutte le formiche, contemporaneamente
la balena arenata nel parcheggio|n
il gatto della vicina, che cena da me|t
un pinguino con le vertigini
uno sciame, e un uomo che dice «state fermi»|n
una lumaca in sorpasso
il cucciolo che ha mangiato il divano
un fenicottero che ha perso l’altra gamba|n
il tasso, che nessuno ha invitato
due colombe bianche che si odiano^fp|m`,
n: `il funerale sbagliato|i
un incendio piccolo ma promettente
la valigia, partita per un altro continente
il dentista che fischietta|c
un chiodo arrugginito e molta fiducia|c
l’ascensore fermo tra il quarto e il quinto|s
la diagnosi trovata in rete|s
un piano di evacuazione disegnato da un bambino
il fulmine che cade due volte nello stesso posto
la bara in offerta, tre per due|m
un pozzo che «non è profondo»
il chirurgo che chiede «è la destra, vero?»|c
la tomba di famiglia con vista mare|f
il freno a mano, tolto|s
una maledizione ereditaria, ma lieve|f
il paracadute degli altri
l’ultima frase famosa: «reggimi la giacca»|i
un cuoco che assaggia i funghi per secondo|t
la botola
lo zaino lasciato in taxi con dentro tutto
una settimana di pioggia in tenda|c
il ponte di corde, versione economica
la cenere del nonno e una finestra aperta|f
l’allarme che suona solo a ladri usciti|s
un’unghia nella minestra^f|t
il pilota che chiede se c’è un pilota
un piano infallibile e quattro ingessati|c
il temporale sul campo da golf
la nave che «non può affondare»|g
un coltello svizzero aperto in tasca|c
i titoli di coda troppo presto
il gas acceso, forse
un notaio che sorride|u
la sfortuna, con nome e cognome
una caduta lentissima|c
il becchino che ti prende le misure a occhio|i
la polizza che copre tutto tranne questo|u
un cimitero con il parcheggio a pagamento|m
il silenzio dopo il botto
una candela vicino alle tende`,
c: `un colpo di tosse durante il minuto di silenzio|i
il mal di schiena da starnuto
l’alluce contro lo spigolo
una pancia che parla in chiesa|i
i peli delle orecchie
un crampo al polpaccio in piena notte
il sudore freddo davanti al menù|t
la prova costume, respinta in appello|u
un foruncolo il giorno della foto|i
la cervicale
un paio di mutande di riserva|i
il naso chiuso da una narice sola
la ginnastica, per nove minuti
una pettinatura che chiedeva spiegazioni|i
il fiatone al primo piano
un dente del giudizio senza giudizio
la gamba addormentata al momento degli applausi|i
un costume da bagno del 2003
il singhiozzo, quarta ora
le ginocchia che annunciano la pioggia
un’insalata tra gli incisivi|t
il massaggio di uno molto più forte del previsto
due calzini diversi e un buco solo
la dieta, da domani|t
un’abbronzatura a forma di canottiera
lo specchio dell’ascensore, con quella luce|i
il ginocchio che fa «crac» in biblioteca|i
un cerotto grande per un taglio inventato|m
la camminata di chi ha appena fatto palestra
il torcicollo del lunedì|u
una parrucca nel vento|i
la pressione alta, ereditata|f
un prurito nell’unico punto irraggiungibile
le occhiaie, ormai di famiglia|f
il piede sinistro, che ha idee sue
una lingua scottata con la prima forchettata|t
la canottiera della salute|f
il collirio, dappertutto tranne che nell’occhio
una sauna con dei colleghi|u
la digestione, in tre atti|t`,
t: `la panna nella carbonara|m
un arrosto che ha visto tempi migliori|n
la peperonata di mezzanotte|c
sei chili di lasagne «se per caso avete fame»|f
il cameriere che dice «si fida?»
un risotto spiegato per venti minuti
la bottiglia aperta con una scarpa
l’ananas sulla pizza
il prosecco delle undici di mattina|u
una zuppa che si muove|n
il tupperware che non tornerà mai|m
un panino nella borsa a teatro|i
la grigliata, sotto la grandine|n
il formaggio che si sente prima di arrivare|c
la ricetta segreta: il dado|m
un carciofo senza istruzioni|i
il vino della casa, in tutti i sensi
la fetta che nessuno osa prendere|m
quattro antipasti e una promessa
il ketchup, con le lacrime dello chef
un uovo sodo in treno|i
il digestivo fatto in casa dallo zio, 70 gradi|f
la maionese impazzita
la torta di compleanno a forma di torta|s
il menù con i prezzi solo sulla copia di lui|i
un cocomero trattato come un figlio|f
la spesa fatta con la fame
il purè, usato come colla|i
le melanzane, in agosto, con quaranta gradi|c
il cenone per sei, in quattordici|f
un sushi di montagna
la lasagna surgelata negata fino alla morte|i
il pane secco «che poi si usa»|m
una fondue finita male|n
il cuoco che esce dalla cucina con il cappello in mano|n
una cena senza carboidrati e senza amici
l’oliva scivolata sotto il tavolo del capo|u
un caffè fatto da chi non lo beve
la moka che esplode con discrezione|n
un limone, da solo, nel frigorifero`,
i: `quella volta che ho salutato uno che salutava un altro
la mano tesa e ignorata
un «ti amo» detto per abitudine al commercialista|u
la cerniera aperta, da stamattina|c
un ballo lento con il preside
uno che ride prima della fine della barzelletta
il complimento per una gravidanza che non c’era|c
la chitarra in spiaggia
una serenata sotto la finestra sbagliata|g
il nome dimenticato mentre lo stavo presentando
un karaoke, da sobri
la porta con scritto «tirare», spinta con forza
la spiegazione della battuta
uno che applaude tra un movimento e l’altro
il messaggio su di lei mandato a lei|s
un inchino non richiesto
la felpa uguale a quella di mio figlio|f
una frase in francese detta a un belga
il microfono, rimasto acceso|s
un abbraccio troppo lungo di quattro secondi
la dichiarazione scritta sulla torta di un altro|t
il coro che si ferma e una voce che continua
un «altrettanto» al cameriere che augurava buon appetito|t
uno che fa le virgolette con le dita
la foto del documento|u
una poesia su di te, letta da te
un travestimento a una cena che non era in maschera
il trenino a capodanno, da ultimo vagone
la bugia sull’inglese, davanti a un inglese|u
una sedia che si rompe durante il brindisi
la vetrata, pulitissima|c
un occhiolino preso per un tic|c
il selfie visto da tutta la fila dietro|s
un proverbio detto a metà
la standing ovation di uno solo
un colloquio in pantofole|u
il saluto con tre baci dove se ne danno due
una lacrima finta e una vera, nello stesso occhio|c
la pista da ballo vuota e un uomo convinto
il citofono sbagliato, e una bella chiacchierata|s`,
s: `il navigatore che dice «fate inversione» in galleria|n
un aggiornamento di quaranta minuti
la password dimenticata, con la maiuscola
un drone finito sul terrazzo del maresciallo|i
il robot aspirapolvere che ha chiesto asilo ai vicini
la batteria all’uno per cento
un messaggio vocale di undici minuti|f
il frigorifero intelligente che mi giudica|t
la videochiamata con il soffitto di mia madre|f
una spunta blu e due settimane di silenzio|n
il telecomando del vicino, che apre il mio garage|m
la voce che dice «tutti gli operatori sono occupati»|u
una sveglia che ha rinunciato
il computer del nonno, con quaranta barre in alto|f
la foto sfocata di un piatto|t
un televisore più grande della parete|g
il phon e il forno insieme
un satellite che cerca parcheggio|g
la cassa automatica: «oggetto non previsto»|t
un braccialetto che mi dice di respirare|c
la lavatrice in centrifuga, che cammina
il codice arrivato sul telefono che ho perso
un forno con ventisette funzioni, di cui una usata|t
la chat «solo cose importanti»|f
il correttore, che ha cambiato una parola sola|i
un autovelox con il senso dell’umorismo|n
il filmato di un filmato di un televisore
una playlist di canti gregoriani in palestra|c
le cuffie, collegate alla cassa degli altri|i
il video di quarant’anni fa in cui ballo|i
un tasto rosso senza etichetta|n
la connessione dell’albergo a quattro stelle
il navigatore di un carro funebre|n
una stampante 3D che stampa solo tappi
l’assistente vocale che ride da sola di notte|n
il cavo giusto, trovato dopo averlo ricomprato|m
un semaforo rosso da nove anni|g
la calcolatrice, per sette per otto|i
un allarme per ricordarsi dell’allarme
il telefono caduto a faccia in giù`,
};
// Le frasi. _ è il vuoto; {di}_ {a}_ {da}_ {in}_ {su}_ si uniscono all'articolo; {è|sono} segue il numero della risposta. In fondo il sapore della situazione. Quelle con due _ chiedono due carte, nell'ordine.
const FRASI = `Ho lasciato tutto per _.|g
In caso di incendio, salvate per prima cosa _.|n
Il medico è stato chiaro: devo rinunciare {a}_.|c
Sulla mia tomba scriveranno: «Se ne andò per colpa {di}_».|n
Il segreto di un matrimonio felice? _.|f
Il nuovo profumo per chi non chiede permesso: Essenza {di}_.|c
A Natale quest’anno niente regali: solo _.|f
La seduta è sospesa per _.|u
Dopo lunghe ricerche, gli scienziati hanno trovato la causa di tutto: _.|g
Da piccoli, sotto il letto c’{era|erano} _.|n
Il mio curriculum, alla voce «esperienze», dice soltanto: _.|u
Il museo più visitato d’Europa ha una sala intera dedicata {a}_.|g
Mia madre mi ha detto tre cose: mangia, copriti e attenzione {a}_.|f
Non sono io. {È|Sono} _.|i
Il vero motivo per cui i dinosauri si sono estinti: _.|b
La specialità dello chef, stasera: _ su letto di rucola.|t
Il volo è in ritardo per la presenza {di}_ sulla pista.|s
Che cos’è questo odore? _.|c
Signori della giuria, l’arma del delitto {era|erano} _.|n
Nel mio testamento lascio a mio fratello _.|f
Il corso serale più richiesto dell’anno: Convivere con _.|u
La guerra dei cent’anni cominciò per _.|g
Il film è vietato ai minori per una scena con _.|i
Ho acceso la luce del bagno e nello specchio c’{era|erano} _.|c
Il terapeuta mi ha chiesto di dare un nome alla mia rabbia. L’ho chiamata: _.|c
Il condominio vota all’unanimità contro _.|m
Per dormire non conto le pecore: conto _.|b
Finalmente in edicola, a fascicoli settimanali: Costruisci da te _.|s
Il papa si affaccia, prende fiato e benedice _.|g
Che cosa ho imparato in dieci anni di università? _.|u
Al mio segnale, scatenate _.|g
Cercasi coinquilino. Astenersi fumatori, animali e _.|m
Il primo messaggio degli alieni, tradotto: «Restituiteci _».|g
A tavola non si parla {di}_.|t
Il mio primo amore è finito per _.|i
L’oroscopo di oggi: Saturno contro, Venere stanca, in arrivo _.|n
Il freno a mano della civiltà è _.|g
La maestra mi ha chiesto di disegnare la famiglia. Io ho disegnato _.|f
Ultim’ora: autostrada chiusa in entrambi i sensi per _.|s
Il mio superpotere: evocare _ nel momento peggiore.|i
Non si può comprare la felicità, ma si può noleggiare _.|m
Il vicino di sopra, a giudicare dal rumore, tiene in casa _.|m
Per il compleanno del capo abbiamo fatto una colletta e comprato _.|u
La nonna non ha paura di niente, tranne che {di}_.|f
Nel nuovo reality, dieci sconosciuti convivono con _.|s
Il souvenir più venduto di questa città: _ in una palla di neve.|m
La prova finale del concorso pubblico: tre ore da soli con _.|u
Mi avevano promesso una vacanza da sogno. Ho trovato _.|n
Il veterinario ha scosso la testa e ha detto una parola sola: _.|b
Ho aperto il frigorifero e dentro c’{era|erano} _.|t
La statua in piazza raffigura il Coraggio che sconfigge _.|g
Il telegiornale chiude con una notizia leggera: _.|s
Il testimone si alza, batte il bicchiere e racconta {di}_.|i
Il quarto Re Magio arrivò tardi, portando _.|g
Non ho paura della morte. Ho paura {di}_.|n
Il consiglio della sarta: con quella scollatura ci vuole solo _.|c
La cosa più costosa che possiedo: _.|m
Il mio cane abbaia soltanto {a}_.|b
Che cosa c’è nella scatola in cima all’armadio? _.|f
Il ministro si è dimesso dopo lo scandalo {di}_.|u
Nella mia versione di Cappuccetto Rosso, dentro il letto c’{è|sono} _.|b
Il colpo di scena dell’ultima puntata: l’assassino {era|erano} _.|n
Gli esploratori piantarono la bandiera, si voltarono e videro _.|g
Il nuovo sport olimpico: lancio {di}_.|c
La mia autobiografia si intitola: «Io e _».|i
A mezzanotte la carrozza ridiventò _.|b
Ho cancellato la cronologia, ma {a}_ non si sfugge.|s
Il motivo del divorzio, secondo il giudice: _.|f
Il minibar dell’albergo contiene: due noccioline, un’acqua e _.|t
In questa casa si bussa. L’ultimo che non l’ha fatto ha trovato _.|i
Dietro ogni grande uomo c’{è|sono} _.|g
Il treno non si ferma in questa stazione dai tempi {di}_.|s
Lo psicologo dei gatti mi ha spiegato che il problema {è|sono} _.|b
La formula magica per far andare via gli ospiti: _.|m
Il vino ha sentori di mora, cuoio e _.|t
Ho sognato che dovevo dare l’esame di maturità {su}_.|i
L’abbonamento comprende la piscina, la sauna e _.|c
Il monumento al Contribuente Ignoto rappresenta _.|u
In fondo al mare hanno ritrovato il relitto e, intatto, _.|g
Il libro di cucina di famiglia ha una pagina strappata: quella {su}_.|t
La mia giornata tipo: sveglia, caffè, _, letto.|m
Il bambino ha scritto a Babbo Natale chiedendo _.|f
I pompieri non salgono più sugli alberi per i gatti. Solo per _.|b
Il farmacista ha abbassato la voce: «Contro questo c’è solo _».|c
Con tutto il rispetto, signor giudice: _.|u
Il dolce arriva in fiamme, accompagnato {da}_.|t
Il segnale stradale che manca: attenzione, _.|s
Il mio angelo custode si è licenziato dopo _.|n
La nuova bandiera del paese: tre strisce e, al centro, _.|g
Abbiamo trasformato la vecchia chiesa in un centro dedicato {a}_.|u
Cara posta del cuore, mi ha lasciato per _.|i
Che cosa rende davvero una casa una casa? _.|f
Il lupo soffiò, soffiò, e della casa {rimase|rimasero} solo _.|b
Il computer mi chiede di dimostrare che non sono un robot riconoscendo _.|s
Il momento più bello della mia vita, dopo _.|i
Il piatto del giorno era finito. Restava solo _.|t
Una mela al giorno toglie il medico di torno. Che cosa toglie la suocera? _.|f
Si prega di non dare da mangiare {a}_.|b
Il coro delle voci bianche canterà un inno {a}_.|g
Nella valigia per tre giorni ho messo: undici magliette e _.|m
La guida turistica si ferma e dice piano: «Alla vostra sinistra, _».|g
Il mio discorso di ringraziamento comincia così: «Lo devo {a}_».|i
La penale del contratto, scritta in piccolo: _.|u
Per far parte del club bisogna superare la prova {di}_.|i
Il personal trainer dice che ogni fallimento comincia con _.|c
Prima _. Poi _. Infine il silenzio.|n
Il nuovo duo comico: _ e _.|i
Mi avevano detto di scegliere tra _ e _. Non ho dormito.|n
Il primo giorno Dio creò _. Il secondo, per rimediare, _.|g
In guerra tutto è lecito: anche usare _ contro _.|g
Ricetta di famiglia: si prende _, si copre con _ e si lascia riposare fino a Pasqua.|t
Tra moglie e marito non mettere _. Al massimo _.|f
Il centro commerciale ha sostituito _ con _, e nessuno se n’è accorto.|s
Nel museo delle cere hanno messo vicini _ e _, e di notte succedono cose.|n
Il dirigente entrò in riunione con _ e ne uscì con _.|u
La morale della favola: chi semina _ raccoglie _.|b
Ho barattato _ con _ e penso ancora di averci guadagnato.|m
Il chirurgo ha tolto _ e, già che c’era, ha messo _.|c
Lui portava i fiori. Lei portava _. Il cane, _.|b`;
export const generi = s => { const m = s.match(/^(.*?)\^([mfps_]+)$/); if (m) return [m[1].trim(), /f/.test(m[2]) && !/_/.test(m[2]) ? 'f' : 'm', /p/.test(m[2]) ? 'p' : 's']; const w = s.toLowerCase(), p = w.split(/[\s’]/)[0];
  return [s, /^(la|le|una|mia|tua|sua|quella|mamma|nonna)$/.test(p) ? 'f' : 'm', /^(i|gli|le|due|tre|quattro|cinque|sei|sette|otto|mille|tutte|tutti|quaranta)$/.test(p) ? 'p' : 's']; };
// { t testo, s sapori, g genere, n numero, id }
export const R = Object.entries(RISPOSTE).flatMap(([k, T]) => T.split('\n').map((x, i) => { const [a, b = ''] = x.split('|'), [t, g, n] = generi(a); return { id: k + i, t, s: k + b, g, n }; }));
export const F = FRASI.split('\n').map((x, i) => { const p = x.split('|'), s = p.pop(), t = p.join('|'); return { id: 'F' + i, t, s, k: (t.match(/_/g) || []).length }; });
