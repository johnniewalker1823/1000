// Puntata 5, Il varo: un sabotaggio. Colpevole Attilio Nardi, il perito dell'assicurazione.
export default `
# p5 Il varo
= e 0
= x 0
= y 0
-
~ scalo notte
+ pane cx
: Cantieri Morandi, lunedì notte. Il guardiano Sergio Pane fa il suo giro con la torcia e un cornetto.
pane/pensa: Buonanotte, Costanza.
: La Costanza è un traghetto di novanta metri, bianco e nuovo. Sabato alle undici scenderà in acqua per la prima volta.
: Alle sue spalle qualcosa fischia nel buio. Il cavo della gru si spezza e colpisce il piazzale, due metri dopo il cornetto.
-
~ commissariato giorno
+ renzi cx duro
: Venerdì mattina. Galli è a Roma da mercoledì, a farsi sgridare dal ministero. Al suo posto c’è il vicecommissario Renzi.
renzi/duro: Tre incidenti in quattro giorni al cantiere Morandi. Il varo è domani alle undici. Il ministro ha già prenotato la poltrona.
- renzi
+ renzi dx duro
+ molina sx
molina: Buongiorno anche a lei.
renzi: Il buongiorno è a pagina due del regolamento. Qui c’è il fascicolo, in ordine di data. Riportatelo in ordine di data.
> p5_a
# p5_a
-
~ scalo giorno
+ renato dx triste
+ serra sx
[k2] renato/sorride: Voi due! Bianca vi ha messo in prima fila al prossimo concerto. Non potete dire di no.
[k2] renato/triste: Dopo quella notte ho deciso: il cantiere non si vende. E da allora si rompe tutto.
[!k2] renato/triste: Metà del cantiere non è più mia. L’altra metà la perdo domani, se quella nave non scende in acqua.
renato: Lunedì notte il cavo della gru. Mercoledì, nella pausa pranzo, sabbia nel motore. Ieri sera qualcuno ha aperto una valvola, e la sala macchine si è allagata.
serra/pensa: E se domani la Costanza non parte?
renato/triste: La banca chiude tutto. Centoventi persone a casa, da lunedì.
> p5_b
# p5_b
-
~ macchine giorno
+ sami cx duro
: Sala macchine, sotto il ponte. Odore di gasolio e di vernice fresca. Sami ha gli stivali di gomma e l’umore basso.
sami/duro: Ieri alle cinque ho nascosto qui una telecamera. Alle sette e cinque qualcuno l’ha coperta con uno straccio. Da dietro. Senza farsi vedere.
sami: Sapeva dov’era. E questa la prendo sul personale.
> p5_mac
# p5_mac
? Il motore > p5_mac_a
? La valvola > p5_mac_b
? La staffa vuota > p5_mac_c
? La telecamera > p5_mac_d
? Il lettore dei tesserini > p5_mac_e
? Il disegno alla parete > p5_mac_f
? Abbiamo visto tutto > p5_che
# p5_mac_a
-
+ molina cx
molina: Bello, tutto verde. Mi sono appoggiato, e adesso sono verde anch’io.
: Sul foglio dei lavori c’è scritto: «Martedì, motore verniciato di verde. Prima era grigio.» Mercoledì ci hanno buttato dentro la sabbia.
= i_p5verde
> p5_mac
# p5_mac_b
-
+ sami cx
sami: La valvola è questa, sul lato destro della nave. Aperta tutta. In mezz’ora è entrato mezzo metro d’acqua.
= i_p5valv
> p5_mac
# p5_mac_c
-
+ serra cx
serra/pensa: Lato sinistro. Qui c’è solo una staffa vuota, con un tappo saldato. E sul tappo ci sono graffi freschi di chiave inglese.
serra: Ieri qualcuno ha provato ad aprire una cosa che non c’è più.
= i_p5graf
> p5_mac
# p5_mac_d
-
+ sami dx duro
+ serra sx
sami: L’ho messa io ieri alle cinque, da solo. Il permesso l’ha firmato Renzi. Il materiale me l’ha dato Tosi, dal magazzino.
serra: E Morandi?
sami: Non l’abbiamo detto nemmeno a lui. E Galli era a Roma. Eravamo in tre, più voi due.
= i_p5spia
> p5_mac
# p5_mac_e
-
+ molina cx
molina/pensa: Ogni porta segna chi passa. Lunedì alle 23:20, mercoledì alle 12:50, ieri alle 19:05. Sempre lo stesso nome: Gaspare Loi.
molina: Il capofficina. O è molto distratto, o qualcuno vuole che leggiamo proprio lui.
= i_p5badge
> p5_mac
# p5_mac_f
-
+ serra cx
serra: «Costanza, impianti. Disegno C, febbraio. Sostituisce il disegno B di gennaio.» Firmato: ingegner Teresa Vidal.
serra: Qui la valvola è disegnata a destra. Giusta.
= i_p5disc
> p5_mac
# p5_che
-
+ serra sx
+ molina dx
molina: Uno che entra quando vuole e trova una telecamera nascosta. Sembra uno di casa.
serra/pensa: Sembra. Però c’è una cosa che uno di casa non avrebbe mai fatto. Guarda.
> p5_dito
# p5_dito
? Il motore > p5_dito_a
? La valvola > p5_dito_b
? La staffa vuota > p5_staffa
? La telecamera > p5_dito_d
? Il lettore dei tesserini > p5_dito_e
? Il disegno alla parete > p5_dito_f
# p5_dito_a
+= e
[e>4] > p5_perso
-
+ molina cx
molina: La sabbia nel motore la sa mettere chiunque, purtroppo. Anche mio nipote, che ha quattro anni.
> p5_dito
# p5_dito_b
+= e
[e>4] > p5_perso
-
+ sami cx
sami: La valvola giusta l’ha trovata, alla fine. Mi interessa di più quello che ha fatto prima.
> p5_dito
# p5_dito_d
+= e
[e>4] > p5_perso
-
+ sami cx
sami/duro: La telecamera dice che era informato bene. Noi cerchiamo il punto in cui era informato male.
> p5_dito
# p5_dito_e
+= e
[e>4] > p5_perso
-
+ molina cx
molina: Il tesserino apre le porte a chi lo tiene in mano. Non dice se quella mano conosce la nave.
> p5_dito
# p5_dito_f
+= e
[e>4] > p5_perso
-
+ serra cx
serra: Il disegno appeso è giusto. L’errore è da un’altra parte, e ha lasciato dei segni.
> p5_dito
# p5_staffa
-
+ serra sx
+ molina dx
serra: Prima ha provato a sinistra, dove adesso c’è solo un tappo. Uno di casa sa che lì la valvola non c’è più.
molina/pensa: Quindi abbiamo un estraneo con il tesserino di uno di casa. Andiamo a parlare con il tesserino.
> p5_pan
# p5_pan
-
~ scalo giorno
+ pane dx
+ molina sx
: Nella guardiola di Sergio Pane ci sono un fornelletto, un calendario di gattini e il registro degli oggetti smarriti.
pane: L’ho già detto al vostro collega. Mercoledì ero in commissariato, dalle dodici alle due. Un signore gentile mi ha dato anche il caffè.
molina/sorride: Tosi. Quindi mercoledì a pranzo lei non era qui.
= i_p5pane
: Molina sfoglia il registro. «Sabato: smarrito tesserino di Loi. Lunedì mattina: ritrovato nella cassetta delle lettere.»
= i_p5smar
molina/pensa: Due giorni in giro. In due giorni si fanno anche le fotocopie.
> p5_loia
# p5_loia
-
~ scalo giorno
+ loi dx rabbia
+ molina sx
: Gaspare Loi ha sessant’anni e le mani come due morse. Alla parete dell’officina ha appeso le firme per uno sciopero.
loi/rabbia: Lo so già. Ho litigato con Morandi per gli straordinari, quindi sono stato io. Mettetemi le manette, così mi siedo.
molina: Prima mi racconti, che le manette le ho in macchina.
= x 0
> p5_loi
# p5_loi
? «Il tesserino ce l’ho sempre in tasca. Non l’ho mai perso di vista.» > p5_loi1
? «La valvola nuova l’ho montata io, a febbraio. A destra.» > p5_loi2
? «Con Morandi ho litigato, sì. Litighiamo da vent’anni.» > p5_loi3
? «Ieri sera ero alla recita della scuola. Mia nipote faceva la luna.» > p5_loi4
? La prova è quella giusta > p5_loi_ok
? La prova non c’entra > p5_loi_no
# p5_loi1
loi/imbarazzo: Sempre. Anche a casa. Perché, il lettore che cosa dice?
> p5_loi
# p5_loi2
loi: Con queste mani. Quella di sinistra l’ho tappata io. L’ingegnera ha rifatto il disegno, e i vecchi li ha voluti indietro tutti.
> p5_loi
# p5_loi3
loi: Suo padre mi ha insegnato a saldare. Se affonda questo cantiere affondo anch’io. Lo sciopero è per restare, non per andarsene.
> p5_loi
# p5_loi4
loi/sorride: Sono uscito alle sei e mezza. Alle sette in punto la luna era già in alto.
: Nella foto sul telefono c’è una luna di cartone. In prima fila, Loi applaude. Ieri, ore 19:04.
> p5_loi
# p5_loi_no
+= e
+= x
[e>4] > p5_perso
loi/duro: Io parlo di ferro e lei mi mostra la carta. Che cosa c’entra?
[x=1] molina: Ha ragione, riprovo. Il lettore ha visto il suo nome tre volte. Come se lo spiega?
[x>1] molina: Mai perso di vista, dice. Però Pane tiene un registro anche per le cose che si perdono.
> p5_loi
# p5_loi_ok
molina: Smarrito sabato, ritrovato lunedì mattina nella cassetta delle lettere. Il registro è di Pane, e Pane scrive tutto.
loi/imbarazzo: Non l’ho detto a nessuno. Per un tesserino perso c’è la multa. Cinquanta euro!
loi: E ieri alle sette ero alla recita di mia nipote. Faceva la luna.
: La foto è delle 19:04. Loi, in prima fila, applaude una luna di cartone.
= i_p5recita
molina/sorride: Per la multa parlo io con Morandi. Bella, la luna.
> p5_vid
# p5_vid
-
~ scalo giorno
+ vidal dx
+ serra sx
: L’ingegnera Teresa Vidal cammina sotto la chiglia con il casco in testa e quattro telefoni che squillano.
vidal: Lunedì notte ero sul treno da Roma. Ho il biglietto, il cuscino e il mal di collo. Chieda.
= i_p5vid
serra: Il disegno di febbraio. Che cosa è cambiato, da quello di gennaio?
vidal/pensa: Due cose. La valvola, da sinistra a destra. E lo scalo: ho aggiunto un sostegno davanti a tutti gli altri.
vidal: Prima il primo era S1, il secondo S2, e così via. Adesso il primo è quello nuovo. Tutti gli altri sono scalati di un numero.
= i_p5num
serra: E i disegni vecchi?
vidal: Ritirati. Quello dell’officina e il mio sono nel tritacarte. Manca la copia dell’assicurazione. Il signor Nardi promette sempre di riportarla.
= i_p5copie
-
+ nardi cx sorride
: Attilio Nardi, perito dell’assicurazione, passa con una valigetta e un casco senza un graffio. Saluta tutti per nome.
nardi/sorride: Ingegnera, coraggio! Domani è il gran giorno. Io tocco ferro.
> p5_men
# p5_men
-
~ scalo giorno
+ renato dx
+ molina sx sorride
: Pausa pranzo sul piazzale. Centoventi persone mangiano sedute su travi e bidoni, all’ombra della Costanza.
renato: Mio padre faceva così. Il giorno prima del varo si mangiava tutti insieme, e nessuno parlava della nave.
molina: E di che cosa si parlava?
renato/sorride: Della nave.
: Molina passa di gruppo in gruppo con un piatto in mano. È il suo modo di fare gli interrogatori, e nessuno se n’è mai accorto.
-
+ samira cx
samira: Samira Belli, saldatrice. Lei chiede di Nardi, vero? Lo chiedono tutti, dopo un po’.
molina: Perché, che cosa fa?
samira/pensa: È gentile. Troppo. Lo vedo sempre fuori, sul piazzale, con il casco pulito. Sulla nave dice che non sale mai.
samira: E poi tiene in mano i disegni. Chi lavora qui li guarda sul telefono. Lui ha un foglio di carta, piegato, vecchio.
- samira
+ samira dx pensa
+ molina sx
molina: Vecchio quanto?
samira: Io ho visto solo l’angolo. C’era una lettera grande. Una B, mi pare. Noi lavoriamo tutti con la C.
: Samira finisce il panino e si rimette i guanti. Ha una B tatuata sulla spalla, ma quella, dice, è la squadra di basket.
> p5_lav
# p5_not
-
~ abitacolo notte
+ molina sx
+ serra dx
: La notte prima del varo. L’auto è ferma davanti al cancello del cantiere. Hanno deciso di non dormire, e di non dirselo.
molina/pensa: Alle undici e venti. Ha guardato l’orologio mentre lo diceva. Come uno che ha già pagato il biglietto.
serra: Sami sta aprendo la valigetta. Se c’è qualcosa, chiama.
: Sul cruscotto c’è una busta con lo stemma del ministero. È aperta. Accanto c’è un modulo di due pagine, con una riga vuota in fondo.
molina: Entro quando?
serra: Lunedì.
molina/imbarazzo: Tieni. È quella buona. Quella che scrive.
: Le mette in mano una penna. È masticata da una parte sola.
serra/stupore: Vuoi che firmi?
molina/triste: No. Però non voglio che resti qui perché non avevi una penna.
: Serra gira la penna fra le dita. In fondo alla strada la Costanza ha una luce rossa sull’albero, che si accende e si spegne.
serra/pensa: Venti persone, Sandro. Tutte puntuali.
molina/sorride: Che noia tremenda.
serra/sorride: Dormi. Il primo turno lo faccio io.
: Molina dorme in quattro secondi. Serra guarda il modulo, poi la nave. Alle cinque e mezza suona il telefono.
> p5_dov
# p5_lav
-
~ capo sera
+ renzi dx duro
+ serra sx
: Venerdì, le sette di sera. Renzi siede sulla sedia di Galli senza appoggiarsi allo schienale.
renzi/duro: Il lettore dice Loi. Loi ha un movente e uno sciopero. Il regolamento dice: arrestare. Convincetemi che il regolamento sbaglia.
> p5_r1
# p5_r1
? Seguiva un disegno vecchio > p5_r2
? Era buio e ha sbagliato lato > p5_r1b
? Voleva far credere di essere un estraneo > p5_r1c
? Cercava un’altra uscita > p5_r1d
# p5_r1b
+= e
[e>4] > p5_perso
serra/pensa: No. Se si fosse confuso, non avrebbe trovato un tappo proprio nel punto dove a gennaio c’era la valvola.
> p5_r1
# p5_r1c
+= e
[e>4] > p5_perso
serra/pensa: No. Chi usa il tesserino di Loi vuole sembrare uno di casa, non il contrario.
> p5_r1
# p5_r1d
+= e
[e>4] > p5_perso
serra/pensa: No. Con una chiave inglese non si cerca un’uscita. Voleva aprire una valvola che lì, una volta, c’era.
> p5_r1
# p5_r2
serra: La valvola a sinistra esiste solo sul disegno B, quello di gennaio. Chi ce l’ha in mano non sa che è scaduto.
renzi/pensa: Un documento superato. Orribile. E come entrava?
> p5_r2q
# p5_r2q
? Con una copia del tesserino di Loi > p5_r3
? Loi gli apriva la porta > p5_r2b
? Dal mare, con una barca > p5_r2c
? Con le chiavi del guardiano > p5_r2d
# p5_r2b
+= e
[e>4] > p5_perso
serra/pensa: No. Alle 19:05 di ieri Loi batteva le mani alla luna. E il suo tesserino intanto apriva la porta.
> p5_r2q
# p5_r2c
+= e
[e>4] > p5_perso
serra/pensa: No. Il lettore ha segnato ogni passaggio. È entrato dalle porte, una per una.
> p5_r2q
# p5_r2d
+= e
[e>4] > p5_perso
serra/pensa: No. Sul lettore c’è un nome solo, e non è quello di Pane.
> p5_r2q
# p5_r3
serra: Il tesserino è stato in giro da sabato a lunedì. È tornato nella cassetta delle lettere, con una copia in meno da fare.
renzi: E a che cosa servono tre incidenti?
> p5_r3q
# p5_r3q
? A far saltare il varo, e il cantiere > p5_r4
? A ottenere gli straordinari > p5_r3b
? A rubare il rame della nave > p5_r3c
? A rovinare la festa al ministro > p5_r3d
# p5_r3b
+= e
[e>4] > p5_perso
serra/pensa: No. Se il cantiere chiude, gli straordinari non li paga più nessuno. Loi lo sa meglio di noi.
> p5_r3q
# p5_r3c
+= e
[e>4] > p5_perso
serra/pensa: No. Non manca nemmeno un bullone. Hanno solo rotto.
> p5_r3q
# p5_r3d
+= e
[e>4] > p5_perso
renzi/duro: Il ministro la festa se la rovina da solo, con il discorso. Pensate a chi ci guadagna.
> p5_r3q
# p5_r4
serra: Se domani la nave non parte, la banca chiude. E un terreno sul porto costa poco, quando chi lo vende è rovinato.
renzi/pensa: Lineare. Il nome?
> p5_chi
# p5_chi
? Gaspare Loi, il capofficina > p5_chib
? Attilio Nardi, il perito > p5_vero
? Teresa Vidal, l’ingegnera > p5_chic
? Sergio Pane, il guardiano > p5_chid
# p5_chib
+= e
+= e
+= y
[y>1] > p5_perso
[e>4] > p5_perso
renzi/duro: Quella valvola l’ha spostata lui. Non può averla cercata dalla parte sbagliata. Persino il regolamento ci arriva.
> p5_chi
# p5_chic
+= e
+= e
+= y
[y>1] > p5_perso
[e>4] > p5_perso
renzi/duro: Il disegno nuovo è suo. E lunedì notte era su un treno. Con il cuscino, c’è scritto qui.
> p5_chi
# p5_chid
+= e
+= e
+= y
[y>1] > p5_perso
[e>4] > p5_perso
renzi/duro: Mercoledì all’ora della sabbia era seduto in questo commissariato. Il verbale è a pagina nove.
> p5_chi
# p5_vero
serra: Attilio Nardi, il perito. L’unica copia del disegno vecchio ce l’ha ancora lui.
renzi/duro: È una deduzione. Mi serve qualcosa che possa mettere in una cartellina.
serra/sorride: Allora facciamolo parlare della nave.
-
~ interrogatorio sera
+ nardi dx sorride
+ molina sx
nardi/sorride: Volentieri. Collaborare è la prima regola delle assicurazioni.
molina: Mi spieghi il suo lavoro come se fossi un bambino. O un ispettore.
= x 0
> p5_fin
# p5_fin
? «A bordo ci sono salito una volta sola, a gennaio. Poi ho lavorato sulle carte.» > p5_fin1
? «Se c’è un altro incidente, la polizza salta. Non lo decido io.» > p5_fin2
? «La sala macchine è un gioiello. Ordinata, con quel motore verde.» > p5_fin3
? «Domattina sarò in tribuna. Firmo alla fine, se tutto va bene.» > p5_fin4
? La prova è quella giusta > p5_fin_ok
? La prova non c’entra > p5_fin_no
# p5_fin1
nardi: Il quindici gennaio. Faceva un freddo terribile. Da allora, mai più.
> p5_fin
# p5_fin2
nardi: Levante Assicurazioni è molto severa. Tre incidenti in una settimana sono già troppi.
[k1] molina/pensa: Levante. Ma guarda.
> p5_fin
# p5_fin3
molina: Le è rimasta impressa.
nardi/sorride: Ho buona memoria per i colori.
> p5_fin
# p5_fin4
molina: Lontano dalla nave?
nardi/imbarazzo: Soffro il mal di mare.
> p5_fin
# p5_fin_no
+= e
+= x
[e>4] > p5_perso
nardi/sorride: Un documento interessante. Ma non vedo che cosa c’entri con me.
[x=1] molina/pensa: Nemmeno io, in effetti. Mi piaceva di più quando descriveva la nave.
[x>1] molina/pensa: Una volta sola, a gennaio. Eppure quel motore se lo ricorda proprio com’è adesso.
> p5_fin
# p5_fin_ok
molina: Il motore a gennaio era grigio. L’hanno fatto verde martedì scorso. Guardi la mia manica.
nardi/stupore: Me l’avrà raccontato qualcuno...
molina/duro: Lei è sceso in sala macchine mercoledì, all’ora di pranzo, con la sabbia. E ieri, con una chiave inglese e il disegno sbagliato.
nardi/duro: Voglio il mio avvocato. Prandi. E comunque è tardi, ispettore. Alle undici e venti di domani non ci sarà più niente da indagare.
> p5_not
# p5_dov
-
~ scalo alba
+ serra sx duro
+ vidal dx
: Sabato, le sei del mattino. Nella valigetta di Nardi c’era il disegno B, piegato in quattro, con una croce rossa e una scritta a penna.
: «S4, ore 11:20.»
= i_p5nota
vidal/stupore: Alle undici e venti si tolgono i fermi e la nave scivola. S sono i sostegni dello scalo. Se ne cede uno in quel momento, si corica su un fianco.
serra/pensa: Quale guardiamo? Smontarli tutti non si può, la nave cadrebbe adesso.
vidal: Uno solo. Ne apriamo uno solo, quello giusto.
> p5_sost
# p5_sost
? Il sostegno 3 > p5_sos_a
? Il sostegno 4 > p5_sos_b
? Il sostegno 5 > p5_varo
? Il sostegno 6 > p5_sos_d
? La gru > p5_sos_e
# p5_sos_a
+= e
[e>4] > p5_perso
vidal/pensa: Il numero 3 è a posto. Bulloni miei, stretti da Loi. Contiamo meglio.
> p5_sost
# p5_sos_b
+= e
[e>4] > p5_perso
vidal/pensa: Il numero 4 è intatto. Però un momento: Nardi quel numero l’ha letto su un disegno di gennaio.
> p5_sost
# p5_sos_d
+= e
[e>4] > p5_perso
vidal/pensa: Il numero 6 non ha un graffio. Io ho aggiunto un sostegno solo, ricorda?
> p5_sost
# p5_sos_e
+= e
[e>4] > p5_perso
vidal/pensa: La gru sul disegno è una G. E lui ha scritto S.
> p5_sost
# p5_varo
-
+ vidal cx stupore
vidal/stupore: Il quattro di gennaio è il cinque di oggi. Eccolo! La testa del bullone è segata per tre quarti. Alla prima spinta partiva.
+ loi dx duro
- vidal
+ vidal sx
loi/duro: Datemi due ore e una saldatrice. E un caffè.
-
~ scalo giorno
+ renato dx sorride
+ bianca sx sorride
: Le undici e venti. Bianca Morandi rompe la bottiglia al primo colpo. La Costanza trema, ci pensa un attimo, e poi va.
bianca/ride: Va! Papà, va!
: Novanta metri di nave entrano nel mare come un cucchiaio nella minestra. Centoventi persone lanciano in aria il casco. Uno cade in testa al ministro.
-
~ interrogatorio giorno
+ nardi dx triste
+ serra sx
nardi/triste: Mi pagavano a incidente. Con un assegno. L’avvocato è sempre così prudente, ma quel giorno era in ferie.
: L’assegno è di Levante Holding. Sotto, al posto di Prandi, c’è una firma larga e sicura: Corrado Valenti.
= f5
serra/sorride: Finalmente il sole ha una faccia.
= k5 1
> p5_f
# p5_perso
= k5 0
-
~ capo sera
+ renzi cx duro
renzi/duro: Tempo scaduto. Il lettore dice Loi, e io firmo quello che dice il lettore. A verbale.
-
~ scalo giorno
+ renato cx paura
: Sabato, le undici e venti. La Costanza si muove, poi un sostegno cede con un colpo secco. La nave si piega su un fianco e si ferma, storta, a metà dello scivolo.
renato/paura: Fermi! Tutti indietro! C’è qualcuno là sotto?
: Non c’è nessuno. Loi, che conosceva ogni bullone, sarebbe stato l’unico ad accorgersene. Ma Loi è in una cella.
-
+ serra sx duro
+ molina dx triste
molina/triste: Quando è ceduto, Loi era dentro da quindici ore. Almeno adesso devono credergli.
serra/duro: Adesso sì. E stasera qualcuno comprerà un cantiere al prezzo di un garage.
: Il caso si può riaprire dall’elenco delle puntate.
> p5_f
# p5_f
[k5] -
[k5] ~ chiosco sera
[k5] + molina sx sorride
[k5] + serra dx
[k5] : Il chiosco di Gina. In mezzo al golfo la Costanza ha tutte le luci accese.
[k5] molina: Un assegno firmato. Lunedì lo portiamo alla procura e domenica festeggiamo.
[k5] serra/pensa: La telecamera, Sandro. Lo sapevano in tre.
[k5] molina/duro: Lo so. Ho provato a non pensarci fino al dolce.
[k5] serra/duro: Lunedì. Prima che ci pensi qualcun altro.
? L’ultima puntata > p6
`;
