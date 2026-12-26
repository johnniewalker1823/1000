// Chi si incontra al castello: Ludmila, Toll, il sindaco la prima sera, la cugina, Pavel, Weiss, la vedova Sternau.
export default `
## ludmila.ciao
ludmila: Signor conte.
Ludmila smette di lavorare quando entro e ricomincia quando esco. In mezzo sta in piedi, e ho l'impressione di costarle dei minuti.
--
ludmila: Signor conte. Attento al gradino.
--
ludmila: Signor conte.
--
ludmila: Dica pure. Le mani le ho libere.
## ludmila.stanca
ludmila: Mi scusi se resto seduta, signor conte. È solo per sentire la minestra.
--
ludmila: Mi alzo subito.
c: Non si alzi.
ludmila: Mi ero già alzata col pensiero. È il pezzo che stanca.
## ludmila.cena
>* Accettare la cena.
Ludmila sbottonò il polsino, posò il braccio sul tavolo, sopra un tovagliolo pulito, e girò la testa verso la finestra. Parlammo del prezzo delle prugne.
Ci vogliono quattro minuti. Li conta sulla pendola, credo per me: a sessantun anni ha paura che io mi vizi.
[bevi:ludmila]
ludmila: Domani faccio il brodo.
--
>* Accettare la cena.
Sbottonò il polsino. Il tovagliolo era quello di prima, lavato. Questa volta non parlammo delle prugne, perché avevano smesso di essere care.
[bevi:ludmila]
Quando si rimise in piedi tenne una mano sul tavolo, e fece finta di cercare una briciola.
--
>* Chiedere di nuovo a Ludmila.
ludmila: Certo, signor conte.
Lo disse subito, e questo avrebbe dovuto bastarmi. Aveva i polsi sottili come manici di tazza. Bevvi poco. Bevvi, comunque.
[bevi:ludmila]
Mi chiese se poteva restare seduta un momento. In quarantasette anni non me l'aveva mai chiesto.
--
>* Chiedere ancora a Ludmila. Mi hanno avvertito le scale, la sedia e la stufa.
ludmila: Certo, signor conte.
Ci mise molto a trovare il bottone. L'aiutai io: sono un uomo educato.
Era leggera. Dopo le sistemai la coperta sulle ginocchia, e lei disse: «Grazie, signor conte», e io dissi: «Si figuri».
[bevi:ludmila !lud_fine]
## ludmila.halm
> Il ministero vuole un certificato medico. Come faceva il dottor Halm?
ludmila: Le teneva il polso e guardava fuori dalla finestra, signor conte. Poi scriveva «ottimo». È morto a marzo.
ludmila: Questa nuova non guarda fuori dalla finestra. Conta. Mi ha contato le scale, l'altro giorno, mentre salivo.
c: E che cosa cerca, sul polso?
ludmila: Qualcosa che batta. Io una volta ho dato a un gatto malato la sveglia della cucina, avvolta in uno straccio. Si è calmato. Era convinto.
[!batte]
## ludmila.pranzo
> Fra qualche giorno viene un consigliere del ministero. A mezzogiorno.
ludmila: A mezzogiorno il signor conte ha altri impegni.
c: Mi piacerebbe che li avesse anche lui.
ludmila: Mangia?
--
> Riguardo a quel consigliere, a mezzogiorno.
ludmila: Se sapessi che cosa gli piace, signor conte. La gente si tiene per quello.
## ludmila.pranzo2
> Il consigliere Weiss mette in nota spese tre anatre in due giorni.
Ludmila si asciugò le mani, piano. Le vidi in faccia un'espressione che credevo sepolta con mio nipote il terzo.
ludmila: Zuppa. Trota. Un'oca. Poi si vede. Il sole va giù alle cinque: se comincio con il lardo ce la faccio.
c: Le serve qualcosa?
ludmila: Che il signor conte domattina non si lamenti dell'odore.
[!pranzo ora:1]
## ludmila.pranzo3
> Il pranzo per il consigliere. Lei come sta?
ludmila: Io sto seduta, signor conte. Ma Berta della locanda mi deve un favore del 1880. Viene lei. Io dico quando è cotto.
[!pranzo ora:1]
## ludmila.mano
> D'ora in poi le ricevute dell'affitto le scriva lei.
ludmila: La mia mano non è bella.
c: La mia è troppo riconoscibile. È sempre la stessa da un po'.
ludmila: Da un bel po'.
Prese la penna come si prende un mestolo. Scrisse «Ricevuto» e aspettò. Le scesero sul foglio due macchie, e furono le prime oneste della nostra contabilità.
[!mano]
## ludmila.stefan
> Ludmila, c'è qualcosa che vorrebbe chiedermi?
ludmila: Se il signor conte vuole l'uovo.
--
> Ludmila, sono quarantasette anni. Non mi chiede mai niente.
ludmila: Quando sono arrivata, avevo quattordici anni, la cuoca mi disse: se lo chiedi, poi lo sai.
ludmila: Era una donna intelligente. Se n'è andata la settimana dopo.
--
> E lei perché è rimasta?
ludmila: A casa eravamo in nove e qui avevo una finestra.
Aspettai il resto. Riprese a pelare la patata.
ludmila: E poi il signor conte la prima sera mi ha detto «per favore».
--
> Potrei fare in modo che lei non invecchi più.
Smise di pelare. Fu la sola volta che la vidi guardarmi come si guarda uno alla porta.
ludmila: E chi le porta la colazione, se dormo di giorno anch'io?
c: È un no?
ludmila: È che le scale mi piacciono quando finiscono, signor conte.
[!lud_no]
## ludmila.anna
>* Dirle: dodici anni fa, il diciannove.
c: Ludmila. Dodici anni fa, il diciannove.
ludmila: Ho lavato la camicia due volte.
Lo disse al secchiaio. Non aggiunse nient'altro e non aggiunsi nient'altro io, che avevo cominciato.
[!lud_camicia]
## ludmila.dopo_anna
> Sono stato al mulino.
ludmila: Lo so. Ha le scarpe bianche di farina.
Si chinò a pulirle. Io le dissi di lasciare, e lei disse che non andava via da sola.
## ludmila.sternau
> La signora Sternau resta a cena.
ludmila: Ho nascosto il ragazzo della legna in cantina, signor conte. Gli ho detto che c'erano i topi da contare.
## ludmila.domani
> Domani sera verrà alla stazione?
ludmila: Se c'è scritto «e famiglia», mi metto il cappotto.
## ludmila.via
> Non le faccio perdere altro tempo.
ludmila: Il tempo è del signor conte. Io lo spolvero.
--
> Grazie, Ludmila.
ludmila: Signor conte.
--
> Vado.
ludmila: Il mantello è vicino alla stufa.

## toll.ciao
Toll, il mio amministratore, ruba il nove per cento. Da ventidue anni, sempre il nove. Un ladro così regolare è quasi un parente.
toll: Signor conte! Stavo giusto mettendo in ordine una certa cosa.
--
toll: Signor conte. Mi trova, per così dire, sopra le carte.
--
toll: Ai suoi ordini. Entro il ragionevole.
--
toll: Sono qui, signor conte. Diciamo.
## toll.lettera
> Mi legga la lettera con i cinque timbri.
toll: Il Ministero desidera, ecco, vedere il quarto conte Kasimir. Risulta nato nel 1828. Settantatré anni. Vogliono assicurarsi che sia, per così dire, in uso.
c: E come se ne assicurano?
toll: Un certificato medico. Una fotografia all'aperto, in piena luce. E la visita di un consigliere, il giorno ventuno, a mezzogiorno.
Mezzogiorno. Piena luce. Se avessero chiesto anche un bagno nel fiume avrei pensato a un nemico personale.
toll: Altrimenti il titolo è dichiarato vacante. E con il titolo, diciamo, il castello, il mulino, il bosco. E io.
[!successione +lettera ora:1]
## toll.certificato
> Mi serve un certificato medico. Senza il medico.
toll: Il povero dottor Halm ne firmava qualcuno in bianco. Per ogni evenienza. Ne ho conservato uno, per affetto.
c: Halm è morto a marzo.
toll: L'ho datato febbraio. Aveva già un ottimo giudizio sulla sua salute d'ottobre.
c: E quanto costa, l'affetto?
toll: Undici. Invece di nove. Da qui in avanti, diciamo per sempre.
Per una persona come me «per sempre» è una parola con dentro dei numeri. Accettai.
[+certificato !cert_halm ora:1]
## toll.weiss
> Che uomo è, questo consigliere Weiss?
toll: Integerrimo. Ho scritto a un collega. Mai un regalo, mai una busta. Però ho visto la sua nota spese dell'ultimo viaggio.
toll: Due giorni. Tre anatre, uno storione, dodici voci sotto «dolci». Ha chiesto il rimborso di una digestione.
[!goloso]
## toll.ponte
> I consiglieri voteranno per il ponte. Qualcuno è in vendita?
toll: Signor conte, che parola. Due sono in difficoltà. E una difficoltà, da noi, costa quaranta corone.
c: E quanto fa, con il suo nove?
toll: Novanta.
--
> Mi ripeta quanto costano le difficoltà dei consiglieri.
toll: Quaranta e quaranta. E dieci di carrozza.
## toll.ponte_si
> Li faccia uscire dalle loro difficoltà.
Toll chiuse la cartella con la delicatezza di uno che rimbocca le coperte. Il giorno dopo due uomini, in paese, avevano stivali nuovi e un'opinione sul ponte.
[!ponte_soldi ora:1]
## toll.aglio
> Compri l'aglio. Tutto.
toll: Tutto quello delle porte, signor conte?
c: Delle porte, delle cantine e dei mercati. Paghi bene. Dica che è per l'esercito.
In due giorni non ne rimase una testa. A dicembre lo rivendemmo alle stesse famiglie, al triplo, e fu l'unico affare onesto che io abbia fatto con la mia fama.
[!aglio_toll -aglio giu:v_aglio ora:1]
## toll.rendita
> Quanto costerebbe mantenere una cugina?
toll: Dipende da quanto mangia. Di solito, per così dire, meno di un avvocato.
toll: Seicento l'anno, contro firma. Io ne calcolerei settecento, così la signora ne riceve seicento.
[!rendita]
## toll.occhiali
> Toll, lei quanto mi ruba?
toll: Signor conte!
c: Il nove. L'ho sempre trovato riguardoso.
Diventò rosso, poi si sedette, senza chiedere il permesso. Disse che non dormiva bene dal 1879. Da quella sera, credo, dorme meglio, e io ho un segreto in meno da tenergli.
## toll.culla
> È vero che abbiamo pignorato una culla?
toll: Nell'ottantasei. Un equivoco. Sull'elenco c'era scritto «cassetta, legno, a dondolo».
c: L'abbiamo restituita?
toll: Certamente. Il bambino, diciamo, nel frattempo camminava.
[+v_culla]
## toll.eredi
> Se domani non ci fossi più, che cosa farebbe?
toll: Quello che fece l'altra volta mio padre, signor conte. Aspetterei il nipote. E mi stupirei della somiglianza.
Ci guardammo per un istante con una stima che nessuno dei due avrebbe saputo mettere a bilancio.
## toll.via
> Continui pure a mettere in ordine.
toll: È già ordine, signor conte. È solo un po' largo.
--
> A più tardi, Toll.
toll: Quando crede. Le candele le ho segnate io.
--
> Basta così.
toll: Basta così, prendo nota.

## breza1.ciao
Il sindaco Anton Breza, eletto, farmacista, stava al centro del salone nel punto esatto in cui nessun mobile poteva essergli utile.
breza: Signor Morvany.
Mi toglie sempre il titolo, all'inizio, come si tolgono gli stivali a un altro.
Si informò della mia salute. Risposi che era ottima, cosa che lo addolorò.
--
breza: Sono ancora qui, signor Morvany. Non per piacere.
## breza1.ponte
> A che cosa devo l'onore?
breza: Al ponte. È del 1640 e perde pietre. Lunedì una è caduta accanto a una donna con un bambino. Il consiglio propone di demolirlo.
c: E poi?
breza: Ne facciamo uno di ferro, cinque chilometri a valle, vicino alla stazione. In primavera.
Cinque chilometri a valle non c'è la mia riva. E da qui a primavera ci sarebbe stato il fiume.
breza: So che il ponte è suo, sulla carta. Sotto, le sue pietre cadono su terreno del Comune. Si vota fra cinque sere.
[!ponte_sai ora:1]
## breza1.maledizione
> Lei sa che cosa si dice di chi tocca quel ponte?
breza: Che muore entro l'anno. Mio nonno lo ripeteva, e lo aveva sentito dal suo.
La voce l'avevo messa in giro io nel 1712, per via di un pedaggio. Fa sempre piacere incontrare un proprio lavoro giovanile.
breza: Io sono farmacista. Entro l'anno muore comunque un sacco di gente.
[+v_ponte]
## breza1.salute
> E la sua, di salute?
breza: Dormo poco. Ci sono sere in cui rileggo i registri dei decessi, dal 1850. Lei non ci troverebbe niente di strano, credo.
c: Le consiglio la valeriana.
breza: La vendo.
## breza1.lettera
> Forse sa già di una lettera dal ministero.
breza: Chi crede che abbia mandato la prima? Ho chiesto di verificare se il conte è vivo. Mi sembrava una domanda semplice.
Lo guardai con vero rispetto. In duecento anni mi avevano mandato preti, cani e una volta un ussaro. Una circolare, mai.
[!breza_scrisse]
## breza1.via
> Non la trattengo.
breza: No.
Uscì. Non sbatté il portone, ma si fermò un attimo, perché si capisse che ci aveva pensato.
[!breza_uscito]

## leop1.entra
Al centro del salone c'era un baule con quattro giri di corda, e accanto al baule una signora che guardava i miei ritratti con la testa inclinata.
leopoldine: Permesso? No, ormai sono dentro. Leopoldine Morvany-Thurn. Lei dev'essere il cugino.
c: Quale?
leopoldine: È quello che sono venuta a stabilire.
Aveva il mio naso. Su di me è un naso lungo; su di lei sembrava avere un'idea.
## leop1.ciao
leopoldine: Mi perdoni l'ora, cugino. Il treno arriva fin dove arriva, e poi c'è un uomo con un carro che racconta la sua vita.
--
leopoldine: Stavo contando i quadri. Se dobbiamo litigare per l'eredità, voglio sapere quanto dovrò spolverare.
## leop1.chi
> Di quale ramo sarebbe?
leopoldine: Di quello segato. Nel 1661 il conte era Stefan Morvany. Un mattino Stefan non c'era più, e il conte era suo fratello minore. Kasimir. Il primo.
leopoldine: Stefan aveva una moglie, che era in visita da sua madre, e che era incinta. Da lì discendono sette generazioni di gente senza soldi. Io sono l'ultima, e la più allegra.
Mi ricordavo della moglie. Aveva le mani fredde e barava a carte. Non mi ricordavo che fosse incinta, perché nessuno aveva pensato di dirmelo.
[!cugina_sai]
## leop1.prove
> Avrà dei documenti, immagino.
leopoldine: Un contratto di nozze, tre lettere, un battesimo. Li ho fatti vedere a due notai. Uno ha detto che sono autentici, l'altro mi ha invitata a cena.
c: Sono qui?
leopoldine: Nel baule, sotto la biancheria. Lo dico a tutti: così se spariscono sappiamo che è stato uno di educato.
[!prove_sai]
## leop1.vuole
> E che cosa vorrebbe, con precisione?
leopoldine: Con precisione, una stufa. Poi il resto. A Thurn do lezioni di piano a una bambina che morde.
Mi piacque subito. È una cosa che mi capita ogni sessant'anni, e quasi sempre finisce che devo mandare una corona.
## leop1.ritratti
> Che cosa guarda?
leopoldine: I quattro Kasimir. Il pittore cambia, il colletto cambia. Il neo sotto l'orecchio sinistro lo hanno tutti e quattro.
c: Un neo di famiglia.
leopoldine: Dev'essere un neo molto affezionato.
[+v_eterno]
## leop1.via
> Alla locanda troverà un letto migliore dei miei.
leopoldine: Mi sta mettendo alla porta con garbo. È vero che siamo parenti.
Se ne andò con il carro. Il baule, prima di uscire, urtò il mio terzo ritratto, e lei gli chiese scusa.
[!leop_locanda]

## pavel.ciao
Vicino alla porta c'era un giovane alto con un berretto in mano. Lo girava per la visiera, come se cercasse il punto in cui era cominciato.
pavel: Signor conte. Scusi. Io lavoro in galleria.
--
pavel: Signor conte. Sono sempre quello di prima.
## pavel.supplica
> Mi dica.
pavel: Volevo chiedere se lei può parlare con l'ingegnere. Per farmi mettere fuori, alle traverse. L'ho scritto, perché a dirlo mi viene male.
Presi il foglio. Diceva che in fondo alla galleria la lampada si abbassa da sola, che verso sera viene mal di testa, e che dopo è difficile la «respirazzione».
pavel: Mi prendono in giro. Dicono che ho paura del buio.
c: Parlerò con l'ingegnere domani.
pavel: Grazie. Mia moglie dice che lei è una brava persona. Cioè, lo dirà.
[+supplica !pavel_visto]
Mi misi in tasca il foglio, e per tutta la sera, quando infilavo la mano, lo trovavo e pensavo: domani.
## pavel.buio
> E ne ha, paura del buio?
pavel: Nossignore. Il buio mi va bene. È che la fiamma si piega, e non c'è vento.
## pavel.via
> Ora ho degli ospiti. Buonasera.
pavel: Certo. Non c'è fretta.

## hollar1.ciao
hollar: Signor conte. Sergente Hollar. Mi dispiace per l'ora.
c: Per me è mattina.
hollar: Si dice, sì.
Tirò fuori un taccuino e una matita corta. Teneva la pancia in dentro da quando era entrato, e si vedeva che ci sperava ancora.
--
hollar: Ho quasi finito. Cioè, ho quasi cominciato.
## hollar1.morto
> Povero ragazzo. Che cosa è successo?
hollar: Non si sa. Niente sangue, niente segni. Seduto contro il muro, con la lampada accanto. Sembrava che gli fosse venuto sonno.
hollar: Aveva una bella cera. Guance rosse. Meglio di me.
Di gente morta per causa mia, o dei miei pari, ne ho vista parecchia. Le guance rosse non le ha mai avute nessuno.
[!facce ora:1]
## hollar1.colpa
> E in paese che cosa dicono?
hollar: Che è stato lei. Glielo dico perché me l'hanno detto in undici, e uno era il parroco. No, il parroco ha detto che non era stato lei. Uno su undici.
## hollar1.dove
> Vuole sapere dov'ero?
hollar: Devo scriverlo.
c: In casa. Ho litigato per una botte.
hollar: Una botte. Quello me lo credono.
## hollar1.trasferimento
> Lei non è di qui.
hollar: Di Mereg. Al mare. Sono undici anni che chiedo il trasferimento. Lo danno se la zona è tranquilla, o se si arresta qualcuno.
hollar: A me andrebbe bene l'una o l'altra, signor conte. Io non ho preferenze.
[!hollar_vuole]
## hollar1.via
> Le farò sapere, se ricordo qualcosa.
hollar: Mi basta un nome. Non dev'essere per forza lungo.

## weiss.ciao
Il consigliere Weiss sedeva davanti alle rovine di un'oca con l'aria di chi ha visto la capitale di notte.
weiss: Signor conte! La sua... la signora... Quella salsa. È un atto amministrativo perfetto.
--
weiss: Mi scusi se non mi alzo. Ho provato poco fa.
--
weiss: Verbalizzerei volentieri anche il formaggio.
## weiss.cosa
> Che cosa le serve per la sua pratica?
weiss: L'articolo sette. Un certificato medico e una fotografia. Ne basterebbe uno, con il titolare presente di persona. E lei, mi sembra, è presente.
c: Moltissimo.
weiss: A mezzogiorno non l'ho vista.
c: A mezzogiorno lei guardava l'oca.
weiss: È agli atti.
[!weiss_sai]
## weiss.ritratto
> C'è un mio ritratto, proprio dietro di lei.
weiss: Vedo. Un'opera notevole. Ma porta la data 1779, signor conte, e lei tiene in mano lo stesso libro.
c: Leggo piano.
## weiss.firma0
> Potremmo firmare adesso.
weiss: Con che cosa, signor conte? Una carta me la deve pur dare. Anche una sola. Poi il resto lo digerisco.
## weiss.firma
> Potremmo firmare adesso.
Aprì la cartella, spostò un osso, e intinse la penna nell'inchiostro dopo averla intinta per errore nella salsa.
weiss: Il quarto conte Kasimir Morvany è vivo, sano, e presente sul posto. Con facoltà di successione al parente più prossimo. Mi dia il suo nome intero.
c: È quello che le ho dato l'altra volta.
weiss: Quale altra volta?
c: Un modo di dire.
[!succ_ok ora:1]
La firma fece una macchia d'unto a forma di anatra. È ancora lì, nel fascicolo, ed è la cosa più vera di tutta la pratica.
## weiss.via
> La lascio al suo formaggio.
weiss: Lei è un uomo di Stato.
--
> Con permesso.
weiss: Prego, prego. Io da qui, per ora, non mi muovo.
## weiss2.ciao
weiss: Conte Morvany. Lei era assente. L'ho sottolineato.
Il consigliere Weiss dopo tre giorni di locanda aveva la cera di un uomo tradito da una minestra.
--
weiss: Mi trova al mio posto. È la terza volta che lo dico, a lei e al cuoco.
## weiss2.ciao_b
weiss: Signor conte! Sono rimasto. Non per la pratica. Cioè, la pratica è rimasta con me.
Il consigliere Weiss, dopo tre giorni di locanda, parlava dell'oca di Ludmila come altri parlano della giovinezza.
--
weiss: Mi trova sempre qui, purtroppo.
## weiss2.firma
> Eccomi. Con le carte in ordine.
Le esaminò due volte. Contro la lampada, poi contro la minestra. Il certificato lo convinse; la fotografia, che mi mostrava in pieno sole, lo commosse quasi.
weiss: Lei fotografa bene. Dal vivo è un po' più pallido.
c: Oggi non ho pranzato.
weiss: Nemmeno io, signor conte. Nemmeno io.
[!succ_ok ora:1]
## weiss2.firma0
> Eccomi. Vogliamo firmare?
weiss: Adesso servono tutte e due: certificato e fotografia. L'altra volta sarei stato più elastico. L'altra volta c'erano dei motivi.
--
> Vogliamo firmare?
weiss: Certificato e fotografia. Posso aspettare. Qui il dolce non lo fanno.
## weiss2.via
> Si riguardi.
weiss: Se rientra al castello, dica alla sua governante che sono qui. Solo questo. Che sono qui.

## sternau.ciao
La signora Sternau era a tavola, in grigio perla, con i guanti posati accanto al piatto. Del piatto non aveva bisogno, ma le piacciono le cose fatte bene.
sternau: Mio carissimo! Sei magro. Tu mangi per dovere, l'ho sempre detto.
--
sternau: Siediti, caro. Mi stanca vederti in piedi, è come avere un orologio.
--
sternau: Dimmi, dimmi. Ho tutta la notte. Ho tutte le notti, ma questa è per te.
## sternau.viaggio
> Ha fatto buon viaggio?
sternau: Ottimo. Una strada piena di fattorie con la luce accesa. Tu tieni bene la valle, sembra una credenza.
c: È gente mia.
sternau: Ma certo, caro. E chi te la tocca, la roba con la tua etichetta?
## sternau.galleria
> È lei che si serve nella galleria?
sternau: Di operai? Con la polvere? Kasimir.
Era offesa sul serio, e più di me. Si toccò la veletta.
sternau: Ne ho visto uno passando, l'avevano messo su un carretto. Rosa come un prosciutto. Uno dei nostri li lascia bianchi, se è educato. Quello lì ha respirato qualcosa.
[!facce !non_lei]
## sternau.ferrovia
> Perché le piace tanto la ferrovia?
sternau: Perché la gente che viaggia non la conosce nessuno. Arriva una persona in meno, e il capotreno pensa che sia scesa prima.
sternau: Noi due abbiamo sempre dovuto fare con quello che c'era in casa. Adesso c'è un orario.
[!orario]
## sternau.cena
> E stasera, che cosa gradisce?
sternau: Quello che c'è. Tu che cosa mi consigli?
Era la domanda per cui avevo passato il pomeriggio a svegliarmi. Qualunque cosa avessi detto sarebbe stata una portata.
## sternau.cena.strada
>* Consigliare la strada del passo, che di notte è vuota.
c: Le consiglio la strada del passo. Aria buona.
sternau: Mi mandi a letto senza cena, e con che garbo.
Si infilò i guanti, un dito alla volta. Lei la strada del passo la conosceva meglio di me: alle undici ci passa la corriera.
[ora:1 !servita]
## sternau.cena.cantina
>* Offrire una bottiglia della cantina.
c: Ho una bottiglia di quello del macellaio. Dell'altro ieri.
sternau: Di bue. Caro.
Ne bevve un dito, per amicizia, con gli occhi chiusi, come si ascolta suonare il figlio degli altri. Poi disse che avrebbe preso un po' d'aria sulla strada.
[ora:1 !servita]
## sternau.cena.no
>* Dirle che qui non si mangia.
c: In questa valle, signora, non si serve nessuno.
sternau: Nemmeno tu?
Mi guardò senza cattiveria. Poi si alzò, mi raddrizzò il bavero e uscì a cercare la sua carrozza.
[ora:1 !servita]
## sternau.cocchiere
La corriera del passo la trovarono all'una, ferma in mezzo alla strada, con i cavalli tranquilli. Il cocchiere non era a cassetta. Si chiamava Jost, faceva quella strada da diciannove anni.
Me lo raccontò lei stessa, rientrando a prendere l'ombrello.
sternau: Un uomo così pulito. Teneva una mela in tasca per i cavalli. Gliel'ho data io, dopo.
[!jost ora:1]
## sternau.cocchiere_leop
La corriera del passo la trovarono all'una, ferma in mezzo alla strada, con i cavalli tranquilli. Il cocchiere non era a cassetta. Si chiamava Jost, faceva quella strada da diciannove anni.
Me lo raccontò lei stessa, rientrando a prendere l'ombrello.
sternau: Dentro c'era una signora che scappava, con il tuo naso. Per rispetto ho preso il cocchiere. Lei è rimasta lì seduta, tutta la notte, credo, senza voltarsi.
sternau: Le ho chiuso lo sportello, che c'era corrente.
[!jost !leop_corriera ora:1]
## sternau.sola
La signora Sternau aveva cenato senza di me. Me lo disse un biglietto, sul piatto pulito: «Non ti trovavo, caro. Mi sono arrangiata sulla strada del passo».
Era il cocchiere della corriera. Si chiamava Jost, faceva quella strada da diciannove anni, e teneva una mela in tasca per i cavalli. La mela era lì, accanto al biglietto, lucidata.
[!jost !servita]
## sternau.valle
> E quando avrà la ferrovia?
sternau: Verrò spesso. Ti porterò ordine, compagnia, un po' di musica. Potremmo spartire, caro: ci pensi? Come i fratelli.
Guardai il camino. Lei guardava me, con la testa un po' inclinata, e aspettava che finissi di guardare il camino.
## sternau.via
> Si consideri a casa sua.
sternau: Mio carissimo. L'ho già fatto.
--
> La lascio riposare.
sternau: Caro, io riposo dal Seicento. Vai, vai.
`;
