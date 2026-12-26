// Per ripicca, secondo pezzo: dalla pista di ghiaccio al primo bacio.
export default `
# pista Le coppie si giudicano sul ghiaccio
~ rpis sera
-
+ augusta cx calmo
+ nina sx calmo
+ theo dx paura
: Sabato sera, Somerset House. Un palazzo intero intorno a una pista di ghiaccio, un albero alto come un condominio, e la signora Augusta su una poltrona portata apposta.
augusta: Avete l’anello?
nina/sorride: Eccolo, signora.
: La signora si mette gli occhiali. Guarda l’anello. Poi guarda il dito sotto l’anello, un po’ più a lungo.
augusta/pensa: Molto... vivace.
nina: È di famiglia.
augusta/sorride: Non lo dubito. Su, sul ghiaccio. Il mio secondo marito l’ho lasciato proprio qui. Alla terza curva.
- augusta
: Clementine e Sam sono già in mezzo alla pista e girano come due cucchiaini nella stessa tazza. Theo è attaccato al bordo con tutte e due le mani.
? Lo ascolto. Sta fischiettando più forte del solito. > g_fis = vedo
? Gli guardo i pattini. > g_pat = vedo
? Guardo che cosa combina la nonna. > g_non = vedo

# g_fis
nina: Che cos’è, questa canzone?
theo/paura: Quale canzone?
nina: Quella che fai sempre. Quella dell’ascensore. E delle riunioni con Vivian.
: Il fischio si ferma di colpo. Theo guarda il ghiaccio, poi me, poi ancora il ghiaccio.
theo/imbarazzo: Me l’ha insegnata mia madre per il dentista. Se fischi non puoi battere i denti.
: 5, corretto. Fischietta quando ha paura. In ascensore, quindi, ha sempre avuto paura. Con me accanto che sbuffavo.
+= cor
= c5
> g1

# g_pat
nina/stupore: Bell. Sono al contrario.
theo/paura: I pattini?
nina: I piedi.
theo: Ah. Mi sembrava infatti di voler tornare indietro.
: Glieli rimetto io, in ginocchio sul tappeto di gomma, davanti a tutti. Una signora si commuove e ci fotografa.
> g1

# g_non
- theo
+ augusta dx calmo
: La signora Augusta sta giocando a carte con il cameriere della cioccolata. Vince. Vince perché tiene due assi sotto la coperta.
nina/stupore: Signora, lei bara!
augusta/calmo: Cara mia, a ottantun anni si chiama esperienza.
- augusta
+ theo dx paura
: Quando torno, Theo è ancora attaccato al bordo. Si è spostato di dieci centimetri. Ne va molto fiero.
> g1

# g1
theo/imbarazzo: Va’ avanti tu. Io vi raggiungo. In primavera.
? Un uomo adulto battuto da una bambina con il pinguino di plastica. > g1a = att
? Restiamo qui al bordo, c’è una bella vista. > g1p = par
? Dammi le mani. Ho pattinato fino a sedici anni, non ti lascio cadere. > g1v = ver

# g1a
theo/duro: Quella bambina ha un pinguino. Io ho te.
: Fa due passi da solo, per orgoglio. L’orgoglio dura due passi.
theo/paura: CLARKE!
: Lo prendo per la sciarpa. Lana buona, devo ammettere.
> g2

# g1p
theo/calmo: Grazie. Sei gentile. È preoccupante.
: Restiamo a guardare gli altri che girano. Poi la voce di Augusta attraversa la pista: «I fidanzati PATTINANO!»
theo/paura: Oh no.
> g2

# g1v
+= luci
[scin<11]+= scin
theo/stupore: Fino a sedici anni?
nina/imbarazzo: Gare. Costume con i lustrini. Se lo dici a qualcuno, ti lascio in mezzo alla pista.
theo/sorride: Di che colore?
nina: Argento. Zitto. Piega le ginocchia e guarda me. Non i piedi: me.
: Mi guarda. È molto bravo a fare quello che gli si dice, quando ha paura.
> g2

# g2
: Pattiniamo. Io all’indietro, lui in avanti, le sue mani nelle mie. Regola due: solo davanti a testimoni. Qui ce ne sono almeno duecento.
theo/ride: Clarke! Sto pattinando! Guarda, sto... no no no no NO!
: Finiamo per terra tutti e due. Lui sotto, io sopra, la sciarpa su tutti e due. Sta ridendo così forte che non riesce ad alzarsi.
? Otto al tuo posto starebbe ancora in piedi. > g2a = att
? Alziamoci, ci guardano tutti. > g2p = par
? Era tanto che non ridevo così. > g2v = ver

# g2a
+= luci
[scin<11]+= scin
theo/ride: Otto ha quattro zampe! È un vantaggio sleale!
nina/ride: E ha dodici anni!
: Ridiamo sul ghiaccio come due scemi. Mi accorgo tardi che le mie mani sono ancora sulla sua giacca.
> g3

# g2p
theo/sorride: Siamo fidanzati. Possiamo cadere.
: Però mi alzo, mi tolgo il ghiaccio dal cappotto e guardo altrove. Lui smette di ridere un pochino alla volta.
> g3

# g2v
+= luci
[scin<11]+= scin
theo/sorride: Quanto, tanto?
nina/pensa: Non lo so. Non l’ho segnato.
theo/stupore: Tu non hai segnato qualcosa? Clarke, hai battuto la testa?
: Mi controlla la testa davvero. Ha un fiocco di neve sulle ciglia. Decido di non notarlo.
> g3

# g3
-
+ nina sx imbarazzo
+ augusta cx sorride
+ theo dx imbarazzo
augusta/sorride: Bravi. Cadete bene insieme. Il mio terzo marito cadeva sempre dalla parte opposta.
nina: Grazie, signora.
augusta/calmo: Venerdì prossimo... no, quello dopo. Il tredici. Vi ho prenotato una notte al Marlowe, nella suite degli sposi. Voglio sapere se va bene per Clementine. Il materasso, soprattutto.
theo/paura: Il materasso.
augusta: Tutti e due, naturalmente. Uno solo non basta, per giudicare.
: Theo ricomincia a fischiettare. Questa volta, sottovoce, lo accompagno anch’io.
> frigo

# frigo Il mistero del frigorifero
~ ruff alba
-
+ nina cx calmo
: Passano due settimane. Coro, sedie, menù, trecento segnaposti. Io e Theo litighiamo per telefono da un tavolo all’altro, così Priya si gode tutti e due i lati.
: Una mattina arrivo alle sette, prima di tutti. O quasi: in cucina c’è una luce accesa.
? Mi avvicino piano e guardo chi c’è al frigo. > f_fri = vedo
? Vado alla scrivania di Theo a controllare i suoi conti. > f_scr = vedo
? Accendo il computer. Ho da fare. > f_com = vedo

# f_fri
+ theo dx pensa
: Theo Bell, alle sette del mattino, davanti al frigo aperto. Prende il mio panino. Lo guarda. Lo annusa. Fa la faccia di uno che riconosce un vecchio nemico.
: Poi tira fuori dallo zaino un altro panino. Pane fresco, formaggio buono, la mostarda che piace a me. Ci sposta sopra il mio biglietto.
nina/pensa: Quello del giovedì. Quello che credevo di Priya. Tutti quelli buoni.
theo/calmo: Tacchino alle sette di sera davanti al computer. Ma si può?
: Sta parlando con il panino vecchio. Poi lo mangia lui, in piedi, con coraggio.
: 2, corretto. Mi ruba i panini tristi. Al loro posto ne mette uno buono, e lascia che ringrazi Priya.
+= cor
= c2
- theo
> f_fine

# f_scr
: I conti di Theo sono dentro una scatola da scarpe. Sopra c’è scritto «CONTI», e sotto, più piccolo, «Clarke, se stai leggendo, buongiorno».
nina/duro: Non è possibile.
: Rimetto il coperchio. Poi lo riapro e scrivo: «Buongiorno. Mancano tre ricevute».
> f_fine

# f_com
: Alle sette e un quarto ho già finito tutto. Nel frigo, stranamente, il mio panino è più buono di come l’avevo fatto. Sarà il freddo.
> f_fine

# f_fine
-
+ nina sx calmo
+ priya dx sorride
priya/sorride: Allora! Venerdì. La suite degli sposi.
nina/duro: È un controllo professionale.
priya: Del materasso.
nina/imbarazzo: Anche delle tende.
priya/ride: Aspetta che lo scrivo. Le quote sono appena cambiate.
> hall

# hall Hotel Marlowe
~ rhal sera
-
+ nina sx calmo
+ theo dx calmo
+ bernard cx calmo
: Venerdì tredici. Il Marlowe sta sul fiume, accanto a Blackfriars. Ha marmo, ottone, trecento chiavi e un portiere di notte che le conosce tutte per nome.
bernard: Buonasera. La suite degli sposi. Congratulazioni.
nina: Non siamo sposi.
theo/sorride: Non ancora.
bernard/calmo: Io non ho sentito né la prima né la seconda cosa.
nina: Ci sono due letti?
bernard/pensa: Signora. È la suite degli sposi.
theo: Un divano?
bernard: C’è una poltrona. È del Settecento. Morde.
: Theo si sistema lo zaino sulla spalla. È vecchio, è pieno, e la cerniera sta per cedere. Lo so perché le cerniere sono il mio mestiere.
bernard/sorride: Mi chiamo Bernard. Se di notte vi serve qualcosa, io non dormo e non faccio domande.
> suite

# suite Un letto solo
~ rsui sera
-
+ nina sx stupore
+ theo dx stupore
: Il letto è uno. È grande quanto il mio appartamento, è coperto di petali di rosa e sul cuscino ci sono due cigni fatti con gli asciugamani. Si baciano.
theo/pensa: Almeno loro hanno rotto il ghiaccio.
nina/duro: Io controllo le tende.
: Theo appoggia lo zaino. La cerniera cede. Sul tappeto finisce di tutto: una maglietta, un pigiama con le renne, e una pila di fogli scritti fitti.
? Leggo i fogli. Sembrano appunti. > s_fog = vedo
? Raccolgo il pigiama con le renne. > s_ren = vedo
? Guardo dall’altra parte, per educazione. > s_alt = vedo

# s_fog
nina/stupore: «Piano A. Piano B, se nevica. Piano C, se la nonna licenzia il coro.»
theo/imbarazzo: Ridammeli.
nina: «Piano D, se Clem vuole la torta numero quindici.» Bell, qui ci sono undici piani!
theo/imbarazzo: Dodici. Uno è sul retro.
nina/stupore: Ma tu improvvisi!
theo: Io improvviso DOPO. Se lo sapessero tutti, che ci penso tutta la notte, chi mi troverebbe simpatico?
: 4, corretto. Improvvisa, ma solo dopo aver scritto dodici piani. Se ne vergogna come di una multa.
+= cor
= c4
> s_letto

# s_ren
theo/imbarazzo: È un regalo.
nina/ride: Le renne hanno il naso rosso. Di feltro.
theo: Se le schiacci suonano.
: Ne schiaccio una. Suona. Per un minuto non riusciamo a parlare di lavoro, né di altro.
> s_letto

# s_alt
: Guardo le tende. Belle tende. Alle mie spalle sento fogli raccolti in gran fretta, e un pigiama che, non so perché, suona.
theo: Tutto a posto. Non hai visto niente.
nina: Niente. Sembro Bernard.
> s_letto

# s_letto
nina/duro: Allora. Il letto. Io dormo in poltrona.
theo/duro: No, io dormo in poltrona.
nina: L’ho detto prima io.
theo: L’hai detto più forte.
: Ci sediamo sulla poltrona tutti e due nello stesso momento. La poltrona del Settecento fa «crac». Ci rialziamo.
nina/pensa: Il letto è di due metri e venti. Mettiamo i cuscini in mezzo.
theo/sorride: Come il Vallo di Adriano.
nina: Esatto. Tu sei la Scozia.
theo/duro: Perché la Scozia?
nina: Perché sei sempre fuori controllo e hai la sciarpa.
> buio

# buio Il Vallo di Adriano
~ rsui notte
-
+ nina sx calmo
+ theo dx calmo
: Mezzanotte. Luce spenta. Dalla finestra entra il fiume, o almeno il suo riflesso sul soffitto. In mezzo a noi, sei cuscini.
theo: Clarke. Dormi?
nina/duro: Sì.
theo/sorride: Lo sapevo. Tu russi in stampatello.
? Io non russo. Io faccio osservazioni. > n1a = att
? Dormi, Bell. Domani alle otto c’è il fiorista. > n1p = par
? Non riesco a dormire. Il letto è troppo comodo. > n1v = ver

# n1a
+= luci
[scin<11]+= scin
theo/ride: E su che cosa?
nina/sorride: Sul rumore. Sulla compagnia.
: Un cuscino mi arriva in testa. Lo rimando indietro. Il Vallo di Adriano perde un pezzo, e nessuno dei due va a ripararlo.
> n2

# n1p
theo/sorride: Il fiorista viene alle nove. Alle otto ci arrivi tu, a guardarlo mentre dorme.
nina/duro: Buonanotte.
: Silenzio. Poi un piccolo suono di renna, nel buio. L’ha fatto apposta.
> n2

# n1v
+= luci
[scin<11]+= scin
theo/sorride: È il primo reclamo del genere nella storia del Marlowe.
nina/sorride: Nel mio c’è una molla. La conosco. Ci diamo del tu.
: Ride piano, per non svegliare nessuno. Non c’è nessuno da svegliare.
> n2

# n2
theo/pensa: Posso farti una domanda da fidanzato finto?
nina: Una.
theo: Perché i matrimoni? Tu non credi nemmeno ai petali.
: Non lo chiede per ridere. Al buio la voce di Theo è un’altra: più bassa, senza sciarpa.
? E tu perché? Per le torte gratis? > n2a = att
? È un lavoro come un altro. > n2p = par
? Mia sorella. Il giorno delle sue nozze ho visto mio padre ballare. > n2v = ver

# n2a
theo/calmo: Anche per le torte. Va bene, come non detto.
: Si gira dall’altra parte. Il letto è grande. Non pensavo che due metri e venti potessero diventare così tanti.
> n3

# n2p
theo/calmo: No. Non per te. Però va bene.
: Sento che aspetta ancora un momento. Poi non aspetta più.
> n3

# n2v
+= luci
[scin<11]+= scin
theo/calmo: Non ballava mai?
nina: Mai. Diceva che non era capace. Quella sera ha ballato con la mamma, con le zie, con il cuoco. E io avevo organizzato tutto. Avevo diciannove anni e un quaderno.
nina/pensa: Ho pensato: ecco, io voglio fare questo. Voglio mettere le sedie al posto giusto, e poi guardare.
theo/calmo: ...E lui era capace?
nina/ride: Per niente.
> n3

# n3
theo/sorride: Io invece ho cominciato per ripicca.
nina/stupore: Per ripicca?
theo/ride: La mia ex si sposava e il loro organizzatore ha rinunciato. Lei mi ha detto: «Tu non sapresti organizzare nemmeno un cassetto». Le ho fatto il matrimonio più bello di Brighton.
? Al cassetto però non ci sei ancora arrivato. > n3a = att
? Che storia. Buonanotte. > n3p = par
? Mi dispiace. Non dev’essere stato facile. > n3v = ver

# n3a
+= luci
[scin<11]+= scin
theo/ride: Ho i conti in una scatola da scarpe! È quasi un cassetto!
nina/ride: Lo so, Bell. Lo sa tutto l’ufficio.
: Il Vallo di Adriano ormai è un cuscino e mezzo. Nel riflesso del fiume lo vedo ridere, a pancia in su, con le mani dietro la testa.
> n4

# n3p
theo/sorride: Avevo anche le diapositive. Peccato.
: Scherza, ma si copre fino al mento. Fuori una barca passa sotto il ponte.
> n4

# n3v
theo/sorride: No, no, è stato divertentissimo! Lui è svenuto all’altare. Li ho visti a Natale: siamo amici.
: Gli ho offerto la mia compassione, e non sapeva dove metterla. Certe volte Bell ride perché una cosa fa ridere, e basta.
> n4

# n4
: Fuori passa un treno, basso e lento, sul ponte di Blackfriars.
theo/calmo: Da lì a St Pancras ci mette nove minuti. Lo so bene. È il treno che perdo ogni volta che devo andare a Parigi.
nina: Che cosa ci vai a fare, a Parigi?
theo/imbarazzo: Ci lavora Odile, un’amica di Vivian. Cerca un direttore, da gennaio. Me l’ha chiesto lunedì. Le ho detto di no.
nina/stupore: Hai detto di no a Parigi? Perché?
theo/imbarazzo: Perché... Lascia stare. È tardi.
? Perché non sai dire «ricevuta» in francese. > n4a = att
? Sì. È tardi. > n4p = par
? Sono contenta che tu abbia detto di no. > n4v = ver

# n4a
theo/calmo: Ecco. Sarà per quello.
: Lo dice con gentilezza. È quella gentilezza che si usa per chiudere una porta senza sbatterla.
> n5

# n4p
theo/calmo: Già.
: Conto i secondi. Arrivo a quaranta. Avrei potuto dire qualsiasi cosa, e ho detto l’ora.
> n5

# n4v
+= luci
[scin<11]+= scin
theo/calmo: Davvero?
nina/imbarazzo: Se te ne vai, chi mi ruba il pranzo?
theo/sorride: Giusto. Lo faccio per il pranzo.
: Nessuno dei due sta più parlando del pranzo, e tutti e due lo sappiamo, e nessuno accende la luce.
> n5

# n5
: Passa un altro treno. Passano dieci minuti, o forse venti.
theo/chiusi: Buonanotte, Nina.
nina/stupore: ...
nina/pensa: Nina. Ha detto Nina.
: Lui dorme già, credo. Io resto a guardare il fiume sul soffitto per un’ora buona.
: 9, corretto. Mi chiama Clarke. Quando mi chiama Nina, mi dimentico che cosa stavo per dire.
+= cor
= c9
> mattina

# mattina Colazione a letto
~ rsui giorno
-
+ nina sx stupore
+ theo dx chiusi
: Mi sveglio alle otto. Del Vallo di Adriano non c’è traccia. La Scozia mi dorme sulla spalla, e la mia mano è dentro la manica di una renna.
nina/pensa: Se non mi muovo, non è successo.
: Bussano. La porta si apre. Entra un carrello, seguito da Bernard con gli occhi rivolti al soffitto.
- theo
+ bernard dx calmo
bernard: Colazione. Io non ho visto niente. Desidera che non veda anche il fiorista?
nina/stupore: Il fiorista?!
bernard: È nella hall dalle otto. Con la signora Augusta.
nina/paura: BELL!
- bernard
+ theo dx stupore
theo/stupore: Sono sveglio! Stavo... La Scozia si è arresa.
nina/duro: Le scarpe. I capelli. La faccia!
theo/sorride: Che cos’ha la mia faccia?
nina/imbarazzo: Ha il segno della mia spalla!
: La signora Augusta fa una domanda sola: com’è il materasso. Rispondiamo tutti e due «ottimo», nello stesso istante, e guardiamo due piante diverse.
> tubo

# tubo Il guaio
~ rbal sera
-
+ nina sx calmo
+ theo dx calmo
+ bernard cx calmo
: Mercoledì diciotto dicembre. Mancano tre giorni. Nella sala da ballo del Marlowe tutto è pronto: i tavoli, le luci, quaranta metri di ghirlande.
nina/sorride: Non può più succedere niente.
theo/paura: Clarke! Non si dice! MAI!
: Dal soffitto cade una goccia. Sul naso di Theo. Poi un’altra. Poi una specie di Tamigi.
bernard/pensa: È il bagno del quarto piano. Volevo segnalare che questo l’ho visto.
nina/paura: Il parquet! Se il parquet si gonfia non c’è ballo! Se non c’è ballo...
theo/calmo: Ehi. Guarda me, non il pavimento.
: È quello che gli ho detto io sul ghiaccio. Respiro. Lo guardo.
theo: Che cosa serve?
? Quaranta asciugacapelli e tutti quelli che sanno tenerli in mano. > w_aiu
? Niente. Faccio io. Datemi uno straccio. > w_sola

# w_aiu
theo/stupore: Aiuto? Hai detto aiuto?
nina/duro: Non ho usato quella parola.
theo/ride: Bernard! Quanti asciugacapelli ha l’albergo?
bernard/sorride: Trecentododici. Li conosco.
> w_notte

# w_sola
: Mi inginocchio con uno straccio. Dopo dieci minuti ho asciugato mezzo metro. Il parquet ne ha quattrocento.
: Poi accanto a me si inginocchia Theo, con un altro straccio. Poi Bernard. Poi due signori del terzo piano in accappatoio.
nina/imbarazzo: Non ho chiesto a nessuno...
theo/calmo: Lo so. Se aspettavamo che chiedessi tu, qui ci venivano le rane.
> w_notte

# w_notte
-
+ nina sx sorride
+ theo dx sorride
: A mezzanotte nella sala ci sono sessanta persone in ginocchio con sessanta asciugacapelli. Un ambasciatore. Due cuoche. Una squadra di rugby di Cardiff, che canta.
: Verso le tre vado a prendere altre prolunghe. Passando, vedo Theo da solo nel corridoio, al telefono.
? Mi fermo ad ascoltare. > w_tel = vedo
? Tiro dritto: le prolunghe sono urgenti. > w_pro = vedo

# w_tel
: Alle tre di notte. Penso subito a una donna. Ha la voce di quando sorride.
theo/sorride: No, signora Lyle, non l’ho svegliata io, mi ha chiamato lei. Sì, le sue tende arrivano in tempo. Sì, gliel’ho promesso. E il ginocchio?
: Ascolto un ginocchio, due nipoti e una ricetta di zuppa. Lui non guarda mai l’orologio.
theo/imbarazzo: Clarke! La signora Lyle non dorme e non sa usare le mail. Un mese fa le ho detto di telefonare quando vuole. Lei vuole spesso.
: 7, corretto. Non risponde alle mail. Telefona. E poi resta al telefono finché l’altro non ha finito.
+= cor
= c7
> alba

# w_pro
: Trovo le prolunghe. Quando ripasso lui sta ancora parlando, e tiene il telefono con la spalla mentre annaffia per sbaglio una pianta finta.
> alba

# alba Quattro del mattino
~ rbal notte sereno x
-
+ nina sx calmo
+ theo dx calmo
: Alle quattro il parquet è asciutto. Sono andati tutti a dormire. Restano accese solo le ghirlande.
nina: Bisogna provarlo. Se balla sotto i piedi, balla anche domenica.
theo/sorride: Sabato.
nina/stupore: Ho detto domenica? Io?
theo: Sei stanca, Clarke. È quasi commovente.
: Mi tende la mano. Nella sala non ci sono testimoni. Nemmeno uno. Regola due.
theo/imbarazzo: Per il pavimento.
? Se mi pesti un piede, chiamo la squadra di rugby. > k1a = att
? Per il pavimento. Solo per il pavimento. > k1p = par
? Non so ballare. Ho preso da mio padre. > k1v = ver

# k1a
theo/sorride: Quelli dormono. Ti tocca difenderti da sola.
: Gli prendo la mano. Mi accorgo che trema un po’, e che la mia battuta è arrivata su qualcuno che non stava giocando.
> k2

# k1p
+= luci
[scin<11]+= scin
theo/calmo: Solo per quello.
: Lo ripetiamo tutti e due, come se il pavimento ci stesse ascoltando e volesse una garanzia.
> k2

# k1v
+= luci
[scin<11]+= scin
theo/sorride: Allora siamo a posto. Io ho preso dalla bambina con il pinguino.
: Contiamo i passi sottovoce. Uno due tre, uno due tre. Lui sbaglia al due, io al tre. Insieme viene quasi giusto.
> k2

# k2
: Giriamo piano, senza musica. A un certo punto lui comincia a fischiettare. È quella canzone. Quella del dentista.
nina/pensa: Hai paura del pavimento?
theo/imbarazzo: No. Del pavimento no.
? Allora sono io che ti faccio paura. Finalmente. > k2a = att
? Il parquet tiene bene, mi pare. > k2p = par
? Anch’io, sai? > k2v = ver

# k2a
theo/sorride: Dal secondo giorno, Clarke. Mi hai spiegato la disposizione dei tavoli con un righello.
nina/ride: Era un righello bellissimo.
: Però non smettiamo di girare, e lui non smette di guardarmi.
> k3

# k2p
theo/calmo: Sì. Tiene bene.
: Facciamo un altro giro. E un altro. Per essere un controllo, è molto scrupoloso.
> k3

# k2v
+= luci
[scin<11]+= scin
theo/calmo: Tu? Di che cosa?
nina/imbarazzo: Che venga sabato. Che poi la regola cinque...
: Non finisco la frase. Lui neanche. Però smettiamo di contare i passi.
> k3

# k3
: Ci fermiamo in mezzo alla sala. Le mani no, quelle restano dove sono.
theo/calmo: Nina.
: Eccolo di nuovo, il mio nome. Detto da sveglio.
theo/imbarazzo: Se adesso faccio una cosa stupida, la metti nell’elenco delle cose stupide?
? È lungo. Dovrai metterti in fila. > k3a = att
? Dipende da quanto è stupida. > k3p = par
? No. Quella no. > k3v = ver

# k3a
+= luci
[scin<11]+= scin
theo/sorride: Aspetto da sei anni. So fare la fila.
> bacio

# k3p
theo/pensa: Su dieci? Undici.
nina/sorride: Allora sbrigati, che fra due ore arrivano i fornitori.
> bacio

# k3v
+= luci
[scin<11]+= scin
: Lo dico così piano che non sono sicura di averlo detto. Lui però ha sentito.
> bacio

# bacio
nina/chiusi: ...
theo/chiusi: ...
: Lui sa di caffè e di polvere di asciugacapelli. Non ricordo chi dei due abbia cominciato. Su questo, più avanti, litigheremo per anni.
: Le ghirlande si spengono da sole alle cinque: hanno il timer, l’ho messo io. Restiamo al buio in mezzo alla pista, e nessuno cerca l’interruttore.
> riunione
`;
