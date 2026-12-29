// Che cosa vogliono dire i singoli dettagli dei maggiori, secondo tre autori che li spiegano uno per uno. Letto nei libri e riassunto.
// w Waite, The Pictorial Key to the Tarot, 1910-11 · c Paul Christian, Histoire de la magie, 1870 · k Paul Foster Case, An Introduction to Tarot.
// Christian descriveva un altro mazzo, egizio: qui ci sono solo i dettagli che si ritrovano anche in questa carta.
// Una riga: nome | x | y (in centesimi della carta) | autore: significato | …
export const AUT = { w: ['Waite', 'waite'], c: ['Christian', 'christian'], k: ['Case', 'case'] };
const T = `
M0
il fagotto|78|20|w: I ricordi nascosti che l’anima si porta dietro|c: Gli errori e le colpe accumulate
il sole|86|8|w: Sa da dove viene, dove va e per quale altra strada tornerà
il precipizio|45|84|w: Un abisso che non fa paura, come se ci fossero angeli a sostenere chi salta
M1
l’otto coricato|45|20|w: Il segno della vita, dello Spirito Santo
la bacchetta|16|10|c: Il comando, e lo slancio verso il sapere|k: Rivolgere al problema tutta l’attenzione, come un dito puntato
la mano che indica|78|55|w: La grazia presa dall’alto e portata in basso|c: Il compito di governare il mondo materiale
la cintura|46|50|w: L’eternità, raggiunta nello spirito|c: L’eternità
la coppa|20|50|c: Le passioni, che danno felicità a chi le comanda e disgrazia a chi le serve|k: L’immaginazione, che dà la forma come fa un recipiente
la spada|40|60|c: Il lavoro, la fatica che supera gli ostacoli
la moneta|10|56|c: Le aspirazioni realizzate, le opere compiute|k: Il prodotto finito, che ha un valore
le rose|50|5|w: L’aspirazione coltivata, come un fiore di campo portato in giardino|k: I desideri umani, uno per ciascuno dei cinque sensi
i gigli|60|80|w: L’aspirazione coltivata, come un fiore di campo portato in giardino|k: La verità, nei quattro rami del sapere
M2
il rotolo|50|56|w: La Legge segreta, il secondo senso della parola|c: I misteri che si rivelano solo a chi sa stare in solitudine|k: Il ricordo: niente di ciò che passa resta senza essere scritto
il mantello sul rotolo|44|60|w: Certe cose si dicono, altre si lasciano intendere
le due colonne|10|45|w: Le porte del Tempio mistico|c: La purezza dello spirito e la notte del caos|k: Somiglianza e contrasto, le due leggi con cui si legano i ricordi
la croce sul petto|50|44|c: Lo spirito che feconda la materia; il sapere che viene da Dio
M3
lo scettro|26|15|w: Porta in cima il globo di questo mondo|c: Il suo lavoro senza fine su ciò che nasce e ciò che nascerà
la corona di stelle|45|18|c: Le dodici case che il sole attraversa in un anno
M4
lo scettro|14|40|w: Ha la forma della croce con il manico degli Egizi
le teste d’ariete|82|54|k: Il segno dell’Ariete, il primo dello zodiaco
la barba|46|30|k: L’esperienza
il trono|78|13|c: La materia vinta, il lavoro umano compiuto
la corona|46|17|c: La forza che conquista il potere
M5
la mano alzata|24|26|w: Distingue la parte di dottrina che si mostra da quella nascosta
le chiavi|50|83|w: Il potere della dottrina ufficiale
le due colonne|85|45|c: La legge divina da una parte, la libertà di obbedire o no dall’altra
la triplice croce|73|23|c: Dio che attraversa i tre mondi
i due inginocchiati|17|78|c: La luce e le tenebre, che ubbidiscono allo stesso maestro|k: Il sapere acquistato e i desideri educati
M6
l’angelo|45|25|k: La coscienza più alta, che versa il suo influsso su tutti e due|w: Una grande figura che riversa influssi sui due
la donna|25|50|w: L’attrazione verso la vita dei sensi, senza la quale l’uomo non si completa|k: Il subconscio
l’uomo|76|50|k: La mente cosciente
l’albero dietro la donna|10|41|w: La conoscenza del bene e del male|k: I cinque sensi, con i loro frutti che tentano
l’albero dietro l’uomo|90|41|w: La vita
M7
la sfinge bianca|76|68|c: Il bene, al servizio di chi ha vinto
la sfinge nera|18|68|c: Il male, sconfitto e messo al servizio
le due sfingi insieme|47|83|w: L’enigma della Natura, a cui il guerriero ha saputo rispondere|k: Opposti che tirano lo stesso carro
il baldacchino|47|9|c: Con le sue colonne, i quattro elementi conquistati
la corona|46|15|c: La luce della mente, che chiarisce i misteri del caso
lo scudo con le ali|48|62|c: Lo slancio senza limiti della forza umana nello spazio e nel tempo
le mezzelune sulle spalle|32|30|w: L’Urim e il Tummim, gli oggetti con cui i sacerdoti interrogavano Dio|k: La Luna, che governa il segno del Cancro
M8
la spada|13|30|c: Protezione per i giusti e avvertimento per i colpevoli|k: Il terrore di chi fa il male
la bilancia|86|57|c: Pesa le azioni degli uomini|k: Il segno zodiacale della Bilancia, governato da Venere
le due colonne|10|75|w: Si aprono su un altro mondo rispetto a quelle della Papessa: la legge morale
M9
la lanterna|12|22|w: «Dove sono io, puoi arrivare anche tu»|c: L’intelligenza, che illumina passato, presente e futuro|k: I raggi che legano ogni persona all’unico Sé
il mantello|55|70|c: La discrezione
il bastone|37|60|c: Il sostegno che la prudenza dà a chi non svela i suoi progetti
la cima innevata|25|84|w: L’altezza raggiunta: è una carta di traguardo|k: La superiorità di chi è arrivato in alto
la barba|45|25|k: L’esperienza
M10
la sfinge|47|14|w: L’equilibrio, ciò che resta fermo nel movimento|c: Il destino, pronto a colpire a destra e a sinistra
il serpente che scende|10|48|c: Lo spirito del male, buttato giù|w: Tifone, il nemico degli dei egizi
la figura che sale|86|47|c: Lo spirito di Dio, che cerca di arrivare in cima
le lettere sulla ruota|48|50|w: La Provvidenza, presente in ogni cosa|k: «La ruota del Tarocco dice la legge»
i quattro animali agli angoli|82|82|w: L’intenzione divina, vista dal di fuori|k: I quattro elementi
M11
il leone|45|58|w: Le passioni|k: Una forza pericolosa, che si può trasformare in alleata
la catena di fiori|62|49|w: Il giogo dolce della Legge divina, quando la si porta nel cuore|k: I desideri, intrecciati insieme
la donna|32|30|w: La natura più alta, liberata|c: La forza che viene dalla fiducia e da una vita innocente
M12
il legno|25|7|w: Il sacrificio è legno vivo, con le foglie|k: L’ultima lettera ebraica, Tav
il volto|47|69|w: Un rapimento profondo, non la sofferenza
la figura intera|47|50|w: La vita sospesa, ma vita e non morte
la corda|52|13|k: Il mezzo che ferma l’agire personale; bianca come la luce universale
il triangolo di braccia e testa|60|62|c: La catastrofe
la giacca azzurra|47|58|k: L’acqua
M13
la rosa sulla bandiera|62|14|w: La vita
il sole fra le torri|88|38|w: L’immortalità|k: L’inizio di un ciclo nuovo
il cavaliere|18|25|w: Il cambiamento, il passaggio dal più basso al più alto|k: Le ossa, il fondamento di ogni crescita
M14
i due piedi|52|80|w: Le due nature di ciò che versa: terra e acqua
l’acqua fra le coppe|50|34|w: Le essenze della vita|c: Le combinazioni che la Natura produce senza sosta
la luce in fondo al sentiero|17|54|w: Una parte del segreto della vita eterna
il segno sul petto|48|29|w: Il quadrato e il triangolo del settenario
M15
la catena|46|76|w: Il peso e la fatalità della vita materiale
le code dei due|16|77|w: La natura animale
i volti dei due|22|49|w: L’intelligenza umana, che fa sperare in una liberazione
la mano alzata|13|18|w: La benedizione del Papa al contrario|k: «Non c’è niente di nascosto, quel che vedi è tutto»: la prima bugia
le ali|90|15|k: Il buio, perché chi le ha vola di notte
la stella rovesciata|48|7|k: La magia malvagia
il blocco a cui sono legati|48|68|k: La conoscenza a metà del mondo fisico
M16
la torre|50|50|w: Una Casa della falsità|k: L’uso sbagliato delle parole
il fulmine|80|12|k: Un lampo di percezione vera
la corona che cade|28|10|k: L’idea falsa di essere separati da tutto il resto
i due che cadono|82|58|w: La lettera svuotata di senso e la sua interpretazione falsa|c: Grandi e piccoli, schiacciati allo stesso modo
M17
la donna|58|48|w: La Verità senza veli; più in fondo, la Grande Madre|c: La Speranza, che resta quando si è perso tutto
l’acqua che versa|28|70|w: L’acqua della vita|c: La rugiada della speranza sui giorni tristi
la stella grande|52|18|c: La rivelazione dei destini|k: L’energia che arriva dai soli dell’universo
le stelle piccole|14|25|c: I sette pianeti|k: I sette metalli degli alchimisti, i centri interiori
l’albero|88|42|k: Il corpo umano, e soprattutto il cervello e i nervi
i due vasi|22|58|k: La parte cosciente e quella inconscia della persona
M18
il cane|38|60|w: Le paure della mente davanti all’ignoto|k: L’arte: ciò che l’uomo ha adattato|c: Lo spirito servile, che nasconde il tradimento sotto la lusinga
il lupo|72|60|w: Le paure della mente davanti all’ignoto|k: La natura com’è, prima che l’uomo la cambi
il gambero|48|81|w: Una tendenza senza nome, più bassa della bestia|c: Gli spiriti pigri, che passano senza curarsi del disastro
il sentiero|55|70|w: L’uscita verso l’ignoto|k: I piani di coscienza che si possono raggiungere, salendo sempre
le due torri|8|45|c: La falsa sicurezza, che non prevede i pericoli
lo stagno|24|85|w: L’abisso|k: Il subconscio universale
la luna|52|20|w: La luce della mente, che è solo riflessa
M19
il bambino|45|55|w: La semplicità e l’innocenza nella saggezza|c: L’innocenza
il cavallo|55|78|w: La natura animale, che ubbidisce in perfetto accordo
il sole|49|18|w: La coscienza nello spirito, luce diretta e non riflessa|c: La felicità di chi vive con semplicità e misura|k: L’energia cosciente che muove ogni cosa sulla terra
il muro|15|65|w: Il giardino chiuso della vita dei sensi, da cui si esce
M20
la tromba|55|40|w: Una chiamata dall’alto, a cui si risponde da dentro|k: Il soffio della vita, diventato suono
la croce sulla bandiera|38|47|k: L’azione, perché è rossa come Marte
i tre in primo piano|48|74|w: Insieme, meraviglia, adorazione ed estasi|c: La trinità umana
le bare|62|86|k: Il piano fisico
il grigio dei corpi|84|68|k: Gli opposti superati
M21
la donna|47|25|w: Il rapimento dell’universo quando comprende sé stesso
le due bacchette|25|45|k: La forza a spirale che entra in ogni attività
la fascia|56|45|k: Nasconde che chi danza è maschio e femmina insieme
la ghirlanda|15|45|c: La corona di chi è arrivato al grado più alto|k: Uno zero`;
export const SENSI = {}; let k = null; for (const r of T.trim().split('\n')) { if (!r.includes('|')) SENSI[k = r] = []; else { const [n, x, y, ...V] = r.split('|'); SENSI[k].push({ n, x: +x, y: +y, v: Object.fromEntries(V.map(s => [s[0], s.slice(3)])) }); } }
