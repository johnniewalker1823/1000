// Per ripicca, primo pezzo: dall'ufficio al pub. Solo italiano; le altre lingue stanno nei file accanto, riga per riga.
export default `
# ufficio Una sedia sola
~ ruff giorno
+ nina cx calmo
: Londra, ultimo lunedì di novembre. Sono le nove e ho già risposto a quaranta mail.
: Mi chiamo Nina Clarke e organizzo matrimoni. In otto anni non ho mai perso un anello, una torta o uno sposo.
: Uno zio sì, una volta. Ma è tornato da solo.
nina/pensa: Nel frigo c’è ancora il biglietto: «Panino di Nina, non toccare». Il panino invece no.
- nina
+ nina sx duro
+ priya dx sorride
nina/duro: Priya. Dov’è Bell?
priya/sorride: Sono le nove. Theo Bell alle nove è solo una teoria.
nina: Vivian ha detto alle nove in punto.
priya/pensa: E lui ha detto di non aspettarlo con il caffè. Per il caffè alle dieci va benissimo.
: Priya sta all’ingresso, risponde al telefono e sa tutto di tutti. È la mia migliore amica, purtroppo anche la sua.
- priya
+ theo dx sorride
: Alle nove e ventisette si apre la porta. Prima entra una sciarpa verde, di un verde che non esiste in natura. Dietro c’è Theo Bell.
theo/sorride: Buongiorno a tutti. Clarke, che sguardo! È nuovo, o è sempre quello del lunedì?
nina/duro: È quello delle nove e ventisette.
theo: Allora sono in tempo per vederlo.
: Ha briciole sulla sciarpa. Briciole di pane ai semi. Il mio pane ai semi.
theo/ride: Prima che tu dica qualcosa: era buonissimo. Un po’ triste, il tacchino, ma con carattere.
? Era il mio pranzo. E il tacchino era allegro, prima di conoscerti. > u1a = att
? Non importa. Tanto non avevo fame. > u1p = par
? Quel panino era l’unica cosa bella della mia giornata. > u1v = ver

# u1a
+= luci
[scin<11]+= scin
theo/ride: Povera bestia. Non ha avuto nemmeno il tempo di affezionarsi.
nina: Mi devi un pranzo, Bell.
theo/sorride: Segnalo. Insieme a quello di giovedì.
nina/stupore: Giovedì sei stato tu? Ho accusato il corriere!
theo: Lo so. È stato molto dignitoso.
> u2

# u1p
theo/pensa: Alle nove del mattino? Tu? Tu a quest’ora mangeresti la scrivania.
nina/duro: Buona giornata, Bell.
: Vado a sedermi con molta dignità. Il mio stomaco fa un rumore che si sente fino a Trafalgar Square.
> u2

# u1v
theo/stupore: L’unica? È lunedì, Clarke. Sono le nove. Dalle una possibilità.
nina/imbarazzo: Era per dire.
: Priya da lontano scuote la testa. Certe cose, a chi ride con la bocca piena del tuo pane, non si dicono.
> u2

# u2
theo/duro: Però una cosa te la dico io. Venerdì hai chiamato i miei clienti alle mie spalle.
nina: Aspettavano una risposta da tre giorni.
theo/duro: Aspettavano la risposta giusta. Io la stavo cercando.
: Adesso non ride più. Ha le braccia conserte e la mascella ferma.
? La prossima volta cercala entro le sei. Alle sei la gente cena. > u2a = att
? Va bene. Venerdì è passato, e la sposa è contenta. > u2p = par
? Volevo solo fare bella figura io. > u2v = ver

# u2a
theo/rabbia: Ecco, vedi? Tu non organizzi matrimoni. Tu dirigi il traffico!
nina/rabbia: E tu sei l’ingorgo!
: Dall’ingresso arriva la voce di Priya: «Il corriere chiede se torna più tardi».
> vivian

# u2p
+= luci
[scin<11]+= scin
theo/pensa: ...È contenta?
nina: Ha pianto dieci minuti. Pianto buono.
theo/calmo: Bene. Allora venerdì è passato.
: Sembra quasi deluso. Si era preparato una bella litigata e gli ho tolto la sedia da sotto.
> vivian

# u2v
theo/stupore: Come, scusa?
nina/imbarazzo: Niente. Ho detto che c’è Vivian.
theo/duro: No, no. Hai detto un’altra cosa. Me la segno.
: E se la segna davvero, a penna, sul dorso della mano.
> vivian

# vivian
-
+ nina sx calmo
+ theo dx calmo
+ vivian cx calmo
vivian: Buongiorno. Vado in pensione.
: Vivian Pemberton non alza mai la voce. A Londra ci sono duchesse che si alzano in piedi quando le telefona.
nina/stupore: In pensione? Quando?
vivian: Il trentuno dicembre. Il primo gennaio qualcuno si siede dietro quel vetro al posto mio. La sedia è una.
: Io guardo la sedia. Theo guarda la sedia. Poi ci guardiamo noi due, ed è un errore.
theo/sorride: Vivian, non so che cosa dire. Accetto.
nina/duro: Bell!
vivian: C’è il matrimonio Ashdown. Ventuno dicembre, hotel Marlowe, trecento invitati. La nonna della sposa ha licenziato quattro organizzatori in un mese.
nina: Perché?
vivian: L’ultimo l’ha chiamata «cara».
theo/ride: È ancora vivo?
vivian: Lavora in Galles. Il matrimonio lo fate voi due. Insieme. Chi lavora meglio avrà la sedia.
nina/stupore: Insieme?
theo/stupore: Insieme?
vivian/sorride: Vedo che siete già d’accordo su qualcosa. Alle quattro la signora Augusta vi aspetta per il tè. Non portate fiori: li giudica.
- vivian
theo/calmo: Quattro settimane, Clarke. Io e te.
nina: Si può sopravvivere a quattro settimane. Le tartarughe ci riescono senza mangiare.
theo/ride: Allora metto da parte i tuoi panini.
> lista

# lista L’elenco
~ ruff sera
-
+ nina sx calmo
+ priya dx sorride
: Mezz’ora di pausa prima del tè dalla signora Augusta. Priya ha portato una bottiglia e due tazze, perché i bicchieri sono in riunione.
priya: Vedila così. Magari in fondo è una brava persona.
nina/duro: Quanto in fondo? Che attrezzatura serve?
priya/ride: Scrivi. Tu quando sei arrabbiata fai un elenco. Fallo, e poi ti passa.
: Prendo un foglio con il nome dell’agenzia in alto. «Dieci motivi per cui Theo Bell non deve avere la sedia». Sottolineato due volte.
: 1. Arriva sempre in ritardo.
: 2. Mi ruba il pranzo dal frigo.
: 3. Prende appunti sulla mano, come a scuola.
: 4. Improvvisa tutto.
: 5. Fischietta. Sempre. Anche in ascensore.
: 6. Fa ridere i clienti e si prende il merito.
: 7. Non risponde alle mail.
: 8. Porta quella sciarpa.
: 9. Mi chiama Clarke.
priya/pensa: E dieci? Hai scritto «dieci motivi».
nina/pensa: Sorride. Sorride in quel modo.
priya/sorride: Quale modo?
nina/imbarazzo: Quello! Quello che fa quando sa di avere torto!
: 10. Quel sorriso.
= lis
priya/ride: Interessante. Sai che in ufficio abbiamo aperto le scommesse su voi due?
nina/duro: Su chi avrà la sedia?
priya/calmo: ...Sì. Certo. Sulla sedia.
: Infilo l’elenco nella cartellina gialla del matrimonio Ashdown, in fondo, sotto la lista degli invitati. Lì non lo cercherà mai nessuno.
> augusta

# augusta Tè con la nonna
~ rsal sera
-
+ nina sx calmo
+ theo dx calmo
+ augusta cx calmo
: Kensington, casa Ashdown. Un camino, un tavolo da gioco e una signora di ottantun anni che ci guarda come due tende da cambiare.
augusta: Sedetevi. Non lì. Nemmeno lì.
: Restiamo in piedi.
augusta: Mia nipote Clementine è dolce, buona, e in una settimana ha cambiato idea su undici torte. Lo sposo dice sempre che per lui va bene.
theo/sorride: Un uomo saggio.
augusta/duro: Un uomo stanco. Ho avuto quattro organizzatori. Uno piangeva. Voi piangete?
nina: Solo dopo la festa, signora.
augusta/pensa: Mm. Ora la domanda vera. Siete sposati?
theo/stupore: Noi due?
augusta: Uno dei due. Chiunque. Io non compro le scarpe da chi va scalzo.
: Silenzio. La sento, la frase che ci manda a casa. La signora sta già cercando il campanello.
nina/paura: Signora, le assicuro che la nostra esperienza professionale...
theo/sorride: Ci sposiamo in primavera.
nina/stupore: ...
augusta/stupore: Voi due?
: Theo mi prende la mano. La sua è calda. La mia vorrebbe strozzarlo.
theo: Non lo diciamo in giro, sul lavoro. Nina ci tiene molto. Vero, tesoro?
? Verissimo, amore. Avevamo detto che lo raccontavo io. > a1_a
? È... molto recente. > a1_p
? Gli pesto un piede e sorrido. > a1_c

# a1_a
theo/stupore: Ah. Sì. Lo racconti tu.
: Per la prima volta da otto anni, Theo Bell non sa che cosa sto per dire. È una sensazione splendida.
> proposta

# a1_p
augusta: Quanto recente?
theo: Da ieri.
nina: Da maggio.
theo/sorride: A me sembra ieri.
: Non male. Odio ammetterlo, ma non male.
> proposta

# a1_c
theo/stupore: Ah!
augusta: Che cos’ha?
nina/sorride: Si commuove. Gli succede ogni volta che ne parliamo.
theo/sorride: È una gioia... acuta. Al piede sinistro.
> proposta

# proposta
augusta/sorride: Adoro le proposte di matrimonio. Ne ho avute sette e ne ho accettate tre. Com’è andata la vostra?
: La nonna si siede. Si mette comoda. Prende perfino un biscotto.
? Sul ponte di Waterloo, sotto la pioggia. Lui tremava. > p_pon
? In ufficio. Mi ha lasciato un biglietto nel frigo. > p_fri
? Raccontalo tu, tesoro. Lo fai così bene. > p_lui

# p_pon
theo/imbarazzo: Faceva freddo.
nina/sorride: Si è messo in ginocchio in una pozzanghera, e l’anello gli è scappato di mano. È finito nel Tamigi.
augusta/stupore: Nel Tamigi!
theo/calmo: Volevo buttarmi. Lei mi ha detto: «Lascia stare, Bell, si è già fatto un’idea di noi».
: Mi scappa da ridere. A me. Con lui. Faccio finta che sia tosse.
augusta: Ecco perché non porta l’anello.
theo: Esatto. Ne stiamo... facendo fare un altro.
> assunti

# p_fri
theo/pensa: Accanto al suo panino.
nina: C’era scritto: «Clarke, sposami. P.S. Il panino l’ho mangiato io».
augusta/stupore: E lei ha detto di sì?
theo/sorride: Ha corretto la punteggiatura. Poi ha detto di sì.
: Questa è buona. È anche esattamente quello che avrei fatto, e mi dà fastidio che lo sappia.
augusta: E l’anello?
theo: È... in riparazione. Sapeva di tacchino.
> assunti

# p_lui
theo/calmo: Era tardi. Lavoravamo tutti e due, ognuno dalla sua parte della stanza. Aveva una matita nei capelli e se n’era dimenticata.
theo/pensa: La cercava dappertutto. E io ho pensato: ecco. Vorrei essere quello che glielo dice ogni volta.
: Nessuno parla. Il camino scoppietta. Io mi tocco i capelli: c’è una matita.
augusta/sorride: E l’anello, giovanotto?
theo/imbarazzo: L’anello è... dal gioielliere. Era largo.
> assunti

# assunti
augusta/calmo: Bene. Siete assunti. Clementine vi aspetta mercoledì per la torta. La dodicesima.
nina/sorride: Grazie, signora.
augusta/duro: Sabato vi voglio con l’anello. Una fidanzata senza anello è come una tazza senza manico: prima o poi qualcuno si scotta.
> pioggia

# pioggia Un ombrello in due
~ rstr sera pioggia
-
+ nina sx rabbia
+ theo dx calmo
: Fuori piove. Piove come sa piovere solo a Kensington, con educazione e senza smettere mai.
nina/rabbia: Fidanzati! Le hai detto che siamo FIDANZATI!
theo/calmo: Stava prendendo il campanello.
nina/rabbia: Potevi dire che eri sposato tu!
theo: E con chi? Quella controlla. Tu almeno eri lì.
: L’ombrello è uno. È il mio, ovviamente. Lui ci sta sotto a metà, con mezza sciarpa che si beve la pioggia.
theo/sorride: Dai. Quattro settimane di fidanzamento. C’è gente che dura meno.
? Io con te non durerei neanche fino al semaforo. > r1a = att
? Spostati. Ti stai bagnando. > r1p = par
? Ho paura che ci scopra e che finisca tutto. > r1v = ver

# r1a
+= luci
[scin<11]+= scin
theo/ride: Il semaforo è lì. Vediamo.
: Camminiamo. Al semaforo c’è il rosso. Aspettiamo in silenzio, molto concentrati.
theo: Verde. Congratulazioni, Clarke. È già la mia storia più lunga dell’anno.
nina/ride: Zitto e cammina.
> r2

# r1p
theo/stupore: Era una premura, quella?
nina/duro: È lana. La lana bagnata puzza.
theo/sorride: Premura con motivazione tecnica. Accettata.
> r2

# r1v
theo/calmo: Non ci scopre.
nina: Come fai a saperlo?
theo/sorride: Perché nessuno litiga così bene per finta.
: Lo dice ridendo. Non è una risposta, ma è una risposta alla Bell.
> r2

# r2
: Alla fermata si ferma. Per un momento smette di fare il simpatico, e guarda le scarpe bagnate.
theo/imbarazzo: Senti. La sedia. Tu la vuoi davvero così tanto?
? Più di quanto tu voglia il mio pranzo. > r2a = att
? Prendiamo l’autobus, che è meglio. > r2p = par
? Sì. È l’unica cosa che ho chiesto in otto anni. > r2v = ver

# r2a
theo/sorride: Allora tantissimo.
: Il sorriso torna al suo posto, un po’ in fretta. Mi viene il dubbio che la domanda fosse vera.
> r3

# r2p
theo/calmo: Giusto. L’autobus.
: Arriva il numero nove, rosso e pieno di luce, e per un po’ nessuno dei due deve dire niente.
> r3

# r2v
+= luci
[scin<11]+= scin
theo/pensa: Otto anni. Io sono qui da sei, e tu mi avevi già spiegato tutto il secondo giorno.
nina/pensa: Avevi messo gli sposi al tavolo dei bambini.
theo/sorride: Si erano divertiti molto.
: È vero. Si erano divertiti molto. Non gliel’avevo mai detto.
> r3

# r3
theo/sorride: Ci serve un anello per sabato. In magazzino c’è la scatola del teatro. «Romeo e Giulietta», secondo scaffale.
nina: Quella roba lascia il dito verde.
theo/ride: È per tradizione. Anche Giulietta aveva il dito verde, ma nessuno guardava la mano.
? Se divento verde ti cito in tribunale. > r3a = att
? Va bene. Ma l’anello me lo metto da sola. > r3p = par
? Nessuno mi ha mai dato un anello. Neanche finto. > r3v = ver

# r3a
+= luci
[scin<11]+= scin
theo/ride: Mi difendo da solo. Improvviso.
nina/ride: Ti danno l’ergastolo.
theo: Con te? Lo sto già scontando.
: Salgo sull’autobus prima di lui, così non vede che sto ridendo.
> mercato

# r3p
theo/sorride: Peccato. Avevo già in mente una pozzanghera.
nina/duro: Buonanotte, Bell.
theo: Buonanotte, tesoro.
nina/rabbia: BELL!
> mercato

# r3v
theo/imbarazzo: Ah. Be’. Allora questo... cercherò di sceglierlo bene.
: Volevo dirla come una battuta. È uscita diversa. Per fortuna arriva l’autobus.
> mercato

# mercato I fiori alle cinque
~ rmer alba
-
+ nina cx calmo
: Martedì, ore cinque. Il mercato dei fiori apre quando il resto di Londra dorme, ed è l’unico posto dove mi sento in anticipo sul mondo.
: Cerco rose bianche per trecento persone. In dicembre. Con una nonna che giudica i fiori.
: Poi, in fondo alla fila dei tulipani, vedo una sciarpa verde.
nina/stupore: Bell? Alle cinque? Sveglio?
? Mi nascondo dietro le orchidee e guardo. > m_nas = vedo
? Lo chiamo subito, ad alta voce. > m_chi = vedo
? Compro le rose migliori prima che le veda lui. > m_ros = vedo

# m_nas
- nina
+ theo sx sorride
+ kowalski cx sorride
+ otto dx calmo
: Tiene al guinzaglio un cane enorme. Accanto a lui, su uno sgabello, un vecchio signore dà ordini a tutti e due.
kowalski: Più piano con Otto! Ha dodici anni. Tu ne hai trentatré e tiri come un bambino.
theo/ride: È lui che tira me, signor Kowalski.
otto: Bu.
kowalski/sorride: Tutte le mattine, con qualsiasi tempo. Da quando la mia anca ha deciso di andare in pensione. E poi mi compra il pane, e poi arriva tardi.
theo/calmo: Non arrivo tardi. Arrivo dopo.
: Resto dietro un’orchidea a trattenere uno starnuto. Tutte le mattine. Sei anni di «scusate il ritardo», e mai una parola sul perché.
: 1, corretto. Arriva in ritardo perché prima porta fuori il cane del vicino, che ha male all’anca. Il vicino, non il cane.
+= cor
= c1
nina: Etciù!
otto: Bu!
> m_otto

# m_chi
+ theo dx stupore
theo/stupore: Clarke! Che ci fai qui?
nina/duro: Lavoro. E tu?
theo/imbarazzo: Io... passavo.
: Alle cinque del mattino, dall’altra parte del fiume. Dietro di lui un guinzaglio si tende, e qualcosa di molto grosso si alza in piedi.
> m_otto

# m_ros
: Compro le rose. Tutte. Tratto sul prezzo per dieci minuti e ne esco vincitrice.
nina/sorride: Ho battuto Bell alle cinque del mattino.
: È una soddisfazione strana, perché lui non sa di aver gareggiato. Quando mi giro, dietro di me c’è un cane grande come un divano.
> m_otto

# m_otto
-
+ nina sx stupore
+ theo dx sorride
+ otto cx calmo
theo/ride: Clarke, ti presento Otto. Otto, lei è quella di cui ti parlavo.
nina/pensa: E che cosa gli hai detto?
theo: Che morde.
: Otto mi annusa la borsa, ci pensa, e poi si siede sul mio piede con tutto quello che ha.
nina/sorride: Non sento più le dita.
theo/sorride: Gli piaci. Con me ci ha messo un anno.
: Dalla mia borsa spuntano ago, filo, nastro adesivo, spille, cerotti. E un passaporto.
theo/stupore: Quella è la famosa borsa dei disastri? Perché il passaporto?
nina: Perché non si sa mai.
theo/ride: «Non si sa mai»? Quella è la mia frase!
nina/duro: Tu la dici per non fare niente. Io la dico per fare tutto.
theo/pensa: ...Vuoi un caffè?
? Solo se non lo hai rubato a qualcuno. > m_caf
? No, ho da fare. Le rose non si contano da sole. > m_no

# m_caf
theo/sorride: Nero, senza zucchero. Giusto?
nina/stupore: Come lo sai?
theo: Sei anni, Clarke. Una volta ci hai trovato lo zucchero dentro e hai mandato una mail a tutto il palazzo.
: Beviamo il caffè in piedi, fra i tulipani, con un cane sul mio piede. Per dieci minuti non litighiamo. Nessuno dei due lo fa notare.
> torta

# m_no
theo/calmo: Va bene. Otto, alzati. La signora ha da contare.
: Otto si alza con dispiacere. Dieci minuti dopo, sul mio secchio di rose, trovo un caffè. Nero, senza zucchero. Lui non c’è più.
> torta

# torta La dodicesima torta
~ rpas giorno
-
+ clem cx sorride
+ nina sx calmo
+ theo dx calmo
: Mercoledì. Pasticceria di Marylebone, quattordici assaggi su un tavolo rosa, e Clementine Ashdown che ha già gli occhi lucidi.
clem/triste: Quella al limone è perfetta. Però al cioccolato mi sento in colpa. E la vaniglia? Nessuno pensa mai alla vaniglia!
nina/calmo: Clementine, respira. Che cosa vorresti ricordarti fra vent’anni?
clem/pensa: Che ero felice. E che non avevo macchie.
theo/sorride: Allora niente ciliegie. Vedi? Ne abbiamo già tolte tre.
: Funziona. Lui toglie, io ordino. Per un’ora sembriamo due mani della stessa persona, e mi dà sui nervi.
sam: Per me va bene.
- theo
+ sam dx sorride
: Quello è Sam, lo sposo. È seduto in fondo da un’ora. Ha mangiato tutti gli assaggi con la stessa calma.
clem/sorride: Sam, tesoro, limone o cioccolato?
sam/sorride: Per me va bene.
clem/triste: Vedi? Vedi com’è?
- sam
+ theo dx calmo
: Theo va a parlare con il pasticcere. Io resto sola con la sposa, l’ultima fetta al limone, e un minuto libero.
? Le chiedo com’è lavorare con Theo. > t_clem = vedo
? Mi mangio la fetta al limone. > t_fetta = vedo
? Controllo le mail. > t_mail = vedo

# t_clem
- theo
clem/sorride: Theo? È carinissimo. Però parla sempre di te.
nina/stupore: Di me?
clem: «L’idea del coro è di Nina.» «I tavoli li ha pensati Nina, io portavo le sedie.» Quando vai in bagno, poi, è un comizio.
nina/imbarazzo: Un comizio.
clem/ride: Siete così innamorati. Si vede dal fatto che quando ci sei non te lo dice.
: Guardo Theo, di là dal vetro, che fa ridere il pasticcere. Non mi ha mai detto una parola. Nemmeno una.
: 6, corretto. Fa ridere i clienti. Il merito lo dà a me, ma solo quando non ci sono.
+= cor
= c6
> t_fine

# t_fetta
: È la cosa più buona che io abbia mangiato quest’anno. Tengo gli occhi chiusi. Quando li riapro, Theo è davanti a me con una forchetta in mano.
theo/duro: Quella era la MIA fetta.
nina/sorride: Era triste. Ma con carattere.
theo/stupore: ...Questa l’ho meritata.
> t_fine

# t_mail
: Quaranta mail in un’ora. Rispondo a trentanove. Quando alzo la testa la fetta non c’è più, Clementine nemmeno, e Theo ha un baffo di limone.
theo/sorride: Hai perso una grande fetta e un piccolo pianto.
> t_fine

# t_fine
-
+ nina sx calmo
+ theo dx sorride
+ clem cx ride
clem/ride: Limone! Ho deciso! Limone!
sam: Per me va bene.
clem: E la nonna vi vuole sabato sulla pista di pattinaggio. Con l’anello! Dice che le coppie si giudicano sul ghiaccio.
nina/stupore: Sul ghiaccio?
: Accanto a me, Theo Bell comincia a fischiettare. Piano piano.
> pub

# pub Le regole del fidanzamento
~ rpub sera
-
+ nina sx calmo
+ theo dx calmo
: Giovedì sera, un pub dietro Covent Garden. Ho portato un quaderno. Lui ha portato due birre e un anello.
theo: Dita, prego.
: È grosso, è d’ottone, ha una pietra rossa che viene da una bottiglia. Mi sta perfetto. Questo mi infastidisce.
nina/calmo: Regole. Uno: niente nomignoli.
theo/sorride: Va bene, zuccherino.
nina/duro: Due: ci si tiene per mano solo davanti a testimoni.
theo: Quanti testimoni?
nina: Tre: niente storie inventate senza avvisare. Quattro: non mi fai ridere quando sto facendo la seria.
theo/ride: Questa è impossibile, tu fai la seria anche quando dormi.
nina: Cinque. Il ventuno dicembre, a mezzanotte, il fidanzamento finisce.
theo/calmo: Come le zucche.
nina: Come i contratti.
: Lui alza il bicchiere. Beviamo alla regola cinque. La birra è più amara di come me la ricordavo.
theo/pensa: Adesso ci serve una storia. La nonna farà domande. Io so che prendi il caffè nero, che hai una sorella a Leeds e che odi il coriandolo.
nina/stupore: Io di te so che arrivi tardi.
theo/imbarazzo: È un inizio.
: Per la prima volta mi accorgo che in sei anni non gli ho mai chiesto niente. Lo guardo meglio.
? La mano. Che cosa c’è scritto sulla mano? > pb_mano = vedo
? La sciarpa. Perché proprio quella? > pb_sci = vedo
? La birra. È già a metà. > pb_bir = vedo

# pb_mano
nina: Fammi vedere.
theo/imbarazzo: Non è niente.
: Gli giro la mano verso la luce. «Rosa, pasticceria, figlio a Oxford». «Ahmed, sedie». «Signora Lyle, sorda dall’orecchio destro».
nina/stupore: Sono persone.
theo/imbarazzo: Ho una memoria pessima. E la gente ci resta male, se non ti ricordi. Allora me li scrivo finché non li so.
: 3, corretto. Sulla mano si scrive i nomi delle persone. Così non ne sbaglia uno.
+= cor
= c3
> b1

# pb_sci
theo/sorride: Non ti piace?
nina: Mi fa male agli occhi, Bell. Fisicamente.
theo/calmo: L’ha fatta il signor Kowalski. Ha imparato a maglia dopo l’operazione. Lui era sicuro che fosse blu.
nina/stupore: E tu non gliel’hai detto?
theo: Mi chiede ogni mattina se è calda. È caldissima.
: 8, corretto. Porta quella sciarpa perché l’ha fatta un signore che non vede più i colori, e che ogni mattina controlla se ce l’ha.
+= cor
= c8
> b1

# pb_bir
nina: Bevi in fretta.
theo/sorride: Sono nervoso. Non capita spesso che mi facciano firmare un fidanzamento.
: In fondo al quaderno, in effetti, ho messo due righe per le firme.
> b1

# b1
theo/sorride: Tocca a me. Domanda d’obbligo per fidanzati: qual è la cosa più brutta che pensi di me?
? Vuoi l’elenco alfabetico o in ordine di gravità? > b1a = att
? Che paghi sempre tu. Tranne stasera. > b1p = par
? Che non prendi niente sul serio. Nemmeno me. > b1v = ver

# b1a
+= luci
[scin<11]+= scin
theo/ride: Alfabetico. Voglio sentire se c’è la zeta.
nina/ride: «Zelo, mancanza di».
theo: Ci hai messo mezzo secondo. Tu ce l’hai già scritto, l’elenco.
: Bevo un lungo sorso di birra, e non rispondo.
> b2

# b1p
theo: Stasera ho pagato io.
nina: Vedi? Ti conosco appena.
: È una risposta comoda. Lui la lascia passare, ma si vede che ne aspettava un’altra.
> b2

# b1v
theo/calmo: Ti prendo molto sul serio, Clarke. È il motivo per cui rido.
: Poi ride, appunto, e io non so più quale delle due frasi fosse quella vera.
> b2

# b2
nina: E la mia? La cosa più brutta che pensi di me.
theo/duro: Che non chiedi mai aiuto. Preferiresti portare un pianoforte da sola, su per le scale, piuttosto che dire «mi dai una mano?».
: L’ha detto senza sorridere. Fa male come fanno male le cose che ti ha già detto tua sorella.
? Se chiedo aiuto a te, il pianoforte finisce nel Tamigi. > b2a = att
? Hai ragione sul pianoforte. Andiamo avanti. > b2p = par
? È che quando chiedo aiuto, poi me lo fanno pesare. > b2v = ver

# b2a
theo/duro: Ecco. È esattamente quello che intendevo.
: Finisce la birra. Io ho vinto lo scambio, credo. Non mi sento molto premiata.
> b3

# b2p
+= luci
[scin<11]+= scin
theo/sorride: Segnatelo: ore ventuno e dieci, Clarke mi ha dato ragione.
nina: Sul pianoforte.
theo/ride: Lo faccio incorniciare lo stesso.
: Ride lui e rido un po’ anch’io. Certi colpi conviene lasciarli passare, per vedere dove vanno.
> b3

# b2v
+= luci
[scin<11]+= scin
theo/calmo: ...Chi?
nina/imbarazzo: Tutti. Non è una tragedia. È solo più veloce fare da sola.
theo/pensa: Io le cose le faccio pesare solo se c’è da ridere.
: Non lo dice per far ridere, però. Si gira il bicchiere fra le dita.
> b3

# b3
theo/pensa: Ultima. Se non facessi questo lavoro, che cosa faresti?
nina: Prima tu.
theo/imbarazzo: Io... la verità? Un posto piccolo. Matrimoni piccoli. Per quelli che non hanno i soldi della signora Augusta.
: Guarda dentro il bicchiere, come se la frase gli fosse caduta lì.
? Con te alla cassa? Fallireste in una settimana. > b3a = att
? Si è fatto tardi, Bell. > b3p = par
? È una bella idea. Io ti farei i conti. > b3v = ver

# b3a
theo/sorride: Cinque giorni. Il venerdì chiuderei per il ponte.
: Se l’è cavata con una battuta. Io però l’ho visto bene, il momento in cui l’ha rimessa in tasca, quell’idea.
> pista

# b3p
theo/calmo: Sì. È tardi.
: Fuori ci salutiamo con un cenno. Due soci, due colleghi. A metà strada mi accorgo che ho ancora l’anello al dito.
> pista

# b3v
+= luci
[scin<11]+= scin
theo/stupore: Tu mi faresti i conti?
nina/sorride: Qualcuno dovrebbe. E le mail. E gli orari. E ti toglierei i pennarelli.
theo/sorride: Clarke. Attenta. Mi stai organizzando il futuro.
nina/imbarazzo: Deformazione professionale.
: Fuori ci salutiamo tre volte, perché la metropolitana è dalla stessa parte.
> pista
`;
