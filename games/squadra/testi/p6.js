// Puntata 6, Levante: la resa dei conti. La talpa è Bruno Tosi; l'avversario è Corrado Valenti.
export default `
# p6 Levante
= e 0
= x 0
= y 0
= v 0
= d1 0
= d2 0
= d3 0
= d4 0
= d5 0
= talpa 0
-
~ archivio notte
: Domenica, le undici di sera. Commissariato Porto, archivio dei reperti. Quattro numeri sulla tastiera, uno scatto.
: Una mano con il guanto passa sulle scatole, una per una, e si ferma su un’etichetta: LEVANTE.
-
~ capo giorno
+ galli cx rabbia
galli/rabbia: SPARITA! Una scatola di prove, sparita da un COMMISSARIATO! A Roma mi hanno chiesto se ci rubano anche le sedie!
- galli
+ galli dx rabbia
+ ferrante sx duro
: Accanto alla finestra c’è la pubblico ministero Giulia Ferrante. Ha un cappotto ancora abbottonato e poco tempo.
ferrante/duro: Domani sera Corrado Valenti presenta il progetto Nuova Levante. Se ottiene le firme, mercoledì cominciano a demolire il molo.
ferrante: Mi avevate promesso una scatola di prove. Dov’è?
-
+ serra sx
+ ferrante dx
serra: Rubata. Ma di ogni foglio ho fatto due copie autenticate, e stanno a casa mia, nel forno.
ferrante/stupore: Nel forno?
serra: Non cucino. L’idea di farne due l’ho imparata da un geometra.
ferrante/pensa: Le copie bastano a un giudice. Ma prima voglio sapere chi, qui dentro, lavora per Valenti. Avete fino a stasera.
> p6_arc
# p6_arc
? La tastiera > p6_arc_a
? Lo scaffale > p6_arc_b
? La telecamera del corridoio > p6_arc_c
? Il foglio dei turni > p6_arc_d
? Il centralino > p6_arc_e
? Abbiamo visto tutto > p6_rena
# p6_arc_a
-
+ molina cx
molina: Aperta con il codice, domenica alle 23:05. Il codice lo sappiamo in sei: noi due, Galli, Renzi, Sami e Tosi.
= i_p6cod
> p6_arc
# p6_arc_b
-
+ serra cx
serra: Centoquaranta scatole. Ne manca una sola. Chi è entrato non ha cercato: sapeva dov’era.
= i_p6scaf
> p6_arc
# p6_arc_c
-
+ sami cx duro
sami/duro: Spenta dalle 23:00 alle 23:15. Non è un guasto: c’è un tasto, al banco d’ingresso. Bisogna tenerlo premuto apposta.
= i_p6tele
> p6_arc
# p6_arc_d
-
+ molina cx
molina/pensa: Domenica sera. Tosi al banco. Renzi in ufficio, dalle venti a mezzanotte. Sami a casa, reperibile. Galli in arrivo col treno delle 22:40.
= i_p6turni
> p6_arc
# p6_arc_e
-
+ serra cx
serra: Il centralino suona al banco e registra tutto. Domenica, 23:06: una signora chiama per un cane smarrito. Quattordici squilli. Nessuna risposta.
= i_p6cent
> p6_arc
# p6_rena
-
~ interrogatorio giorno
+ renzi dx duro
+ serra sx
: Fulvio Renzi si siede prima che glielo dicano e allinea la penna al bordo del tavolo.
renzi/duro: Aspettavo questo momento. Sono antipatico, quindi sono io. È così che funziona, no?
serra: Mi parli di domenica.
= x 0
> p6_ren
# p6_ren
? «Il codice dell’archivio non l’ho mai detto a nessuno.» > p6_ren1
? «Domenica sera ero a casa mia. Stiravo.» > p6_ren2
? «I vostri metodi non mi piacciono. L’ho scritto in quattro verbali.» > p6_ren3
? «Al fascicolo Levante venerdì mancava una pagina. L’ho segnalato.» > p6_ren4
? La prova è quella giusta > p6_ren_ok
? La prova non c’entra > p6_ren_no
# p6_ren1
renzi: Nemmeno a mia madre. E mia madre me l’ha chiesto.
> p6_ren
# p6_ren2
renzi/imbarazzo: Camicie. Sette. Una al giorno.
> p6_ren
# p6_ren3
renzi/duro: Guida contromano. Biscotti agli indagati. Un forno pieno di atti giudiziari. Devo continuare?
> p6_ren
# p6_ren4
serra: A chi l’ha segnalato?
renzi: Al banco. A Tosi. Mi ha detto: ci penso io.
> p6_ren
# p6_ren_no
+= e
+= x
[e>4] > p6_poco
renzi/duro: Questo non riguarda le mie affermazioni. Lei salta le righe, ispettrice.
[x=1] serra/pensa: Ha ragione. Vado in ordine. Prima di tutto: dov’era.
[x>1] serra/pensa: Domenica a casa, a stirare. Eppure il foglio dei turni racconta un’altra domenica.
> p6_ren
# p6_ren_ok
serra: Domenica era in ufficio, dalle venti a mezzanotte. È scritto sul foglio dei turni. Con la sua firma.
renzi/imbarazzo: Un giorno mi tradirà il regolamento. Lo sapevo.
: Renzi apre la borsa e tira fuori una cartellina. Sopra ha scritto a macchina: FUGHE DI NOTIZIE.
renzi/duro: Da mesi qualcuno avvisa Valenti. Ho cominciato un elenco. Non potevo dirlo a nessuno, perché non sapevo a chi.
renzi: Tre volte. Tre cose che fuori non sapeva nessuno. E accanto a ognuna, chi di noi la sapeva. Voi due vi ho esclusi: siete troppo disordinati.
= i_p6A
= i_p6B
= i_p6C
serra/sorride: Renzi. Lei è una brava persona.
renzi/imbarazzo: Non lo metta a verbale.
> p6_gal
# p6_gal
-
~ capo sera
+ galli cx triste
: Galli è solo nel suo ufficio, con la luce spenta. Non urla da un’ora, e in corridoio c’è chi comincia a preoccuparsi.
galli/triste: Chiudete la porta. Renzi mi ha detto dell’elenco. Dice che ci sono anch’io.
- galli
+ galli dx triste
+ molina sx
molina: Ci sono tutti, capo. È un elenco.
galli/pensa: Trent’anni che faccio questo mestiere. Ho urlato a tutti, almeno due volte. E non mi sono accorto di niente.
galli/duro: Uno che ruba lo vedi. Uno che ti chiede come sta tua madre, no.
-
+ galli dx duro
+ serra sx
serra: Capo, chi conosce il codice dell’archivio conosce anche noi. Sa che cosa mangiamo, quando dormiamo, chi litiga con chi.
galli/duro: Allora fate il mio nome, se è il mio. Fate quello di Renzi, se è di Renzi. Ma non fatelo a naso.
galli: Leggete l’elenco riga per riga. Ci deve essere in tutte e tre. In TUTTE E TRE!
serra/sorride: Ecco. Così la riconosco.
galli/imbarazzo: E, Serra. Da Roma hanno chiamato anche me. Ho detto che lei è insopportabile, e che senza di lei qui chiudiamo.
galli/rabbia: E adesso FUORI! Tutti e due!
: In corridoio qualcuno tira un sospiro di sollievo.
> p6_talp
# p6_talp
-
~ chiosco sera
+ serra sx
+ molina dx triste
: Il chiosco di Gina, le sei di sera. Il panino di Molina è intero. Non era mai successo.
molina/triste: Quattro nomi. Quattro persone che ci fanno gli auguri di compleanno.
serra/pensa: L’elenco è semplice. Il magazzino, l’appuntamento di Nava, la telecamera sulla nave. Uno solo li sapeva tutti e tre.
molina: Dillo tu. Io non ci riesco.
> p6_chi
# p6_chi
? Ettore Galli > p6_chib
? Fulvio Renzi > p6_chic
? Bruno Tosi > p6_tosa
? Sami Haddad > p6_chid
# p6_chib
+= e
+= e
+= y
[y>1] > p6_errore
[e>4] > p6_poco
molina/pensa: Galli? Quando hanno messo la telecamera era a Roma, e non gliel’aveva detto nessuno. No, Paola. Rileggiamo.
> p6_chi
# p6_chic
+= e
+= e
+= y
[y>1] > p6_errore
[e>4] > p6_poco
molina/pensa: Renzi? La settimana di Nava era a casa con la schiena. Di quella telefonata non sapeva niente. Rileggiamo.
> p6_chi
# p6_chid
+= e
+= e
+= y
[y>1] > p6_errore
[e>4] > p6_poco
molina/pensa: Sami? Quando Nava ha telefonato era a Roma, a un corso. È tornato la notte del delitto. Rileggiamo.
> p6_chi
# p6_errore
-
~ capo sera
+ ferrante cx duro
: Il nome sbagliato arriva sul tavolo della Ferrante alle otto. Alle otto e mezza è già sul giornale.
ferrante/duro: Avete accusato un collega innocente. E quello vero vi ha sentiti fare la figura.
-
~ molo notte
+ molina sx triste
+ serra dx duro
: A mezzanotte una barca lascia il porticciolo senza luci. Al commissariato, qualcuno ha appena posato il telefono.
molina/triste: Villa vuota. Cassaforte vuota. Aveva persino innaffiato le piante.
serra/duro: Il posto a Roma l’ho rifiutato stamattina. Meglio così. Adesso ho un viaggio più lungo da organizzare.
> p6_fuga
# p6_fuga
! fuga La sedia vuota
: Alla presentazione di Nuova Levante c’è una sedia vuota in prima fila. Valenti scrive cartoline da un paese senza estradizione. Il molo per ora resta in piedi. E ogni mattina, al commissariato, qualcuno porta i caffè e sorride.
# p6_tosa
-
~ chiosco sera
+ serra sx
+ molina dx triste
serra: Bruno Tosi.
molina/triste: Mi mette tre zuccheri nel caffè. Da sei anni.
serra: Lo so. Andiamo, prima che finisca il turno.
-
~ interrogatorio sera
+ tosi dx
+ molina sx
: Tosi ha portato tre caffè. Uno anche per sé. Si siede dalla parte sbagliata del tavolo e non sembra accorgersene.
tosi/sorride: Di che parliamo, ragazzi? Del regalo per Galli?
= x 0
> p6_tos
# p6_tos
? «Il caffè lo porto a tutti. Anche a Renzi, che non ringrazia.» > p6_tos1
? «La telecamera del corridoio? Ogni tanto si spegne da sola.» > p6_tos2
? «Domenica notte non mi sono mosso dal banco. Nemmeno un minuto.» > p6_tos3
? «Mio figlio ha aperto un ristorante. Dovreste venirci.» > p6_tos4
? La prova è quella giusta > p6_tos_ok
? La prova non c’entra > p6_tos_no
# p6_tos1
tosi/sorride: Trentadue anni di caffè. Potrei fare io la statua, davanti al commissariato. Con il vassoio.
> p6_tos
# p6_tos2
tosi: È roba vecchia. Un colpetto e riparte.
> p6_tos
# p6_tos3
tosi/imbarazzo: Una notte tranquilla. Non ha chiamato nessuno.
> p6_tos
# p6_tos4
molina: Con i prezzi di oggi. Chi gliel’ha prestati, i soldi?
tosi/imbarazzo: Una finanziaria. Gente seria.
> p6_tos
# p6_tos_no
+= e
+= x
[e>4] > p6_poco
tosi/pensa: Sandro, sei stanco. Questo con me non c’entra.
[x=1] molina/triste: Forse sono stanco, sì. Mi ripeta com’è andata domenica notte.
[x>1] molina/triste: Sempre al banco, dice. Ma il telefono del banco domenica ha suonato. A lungo.
> p6_tos
# p6_tos_ok
molina/triste: Alle 23:06 una signora ha chiamato per il suo cane. Quattordici squilli, Bruno. E la telecamera si spegne solo tenendo premuto un tasto, al banco.
: Tosi gira il cucchiaino nel caffè. Lo gira a lungo, anche se non ci mette mai zucchero.
tosi/triste: L’ha poi trovato, il cane?
molina: Sì. Era sotto il letto.
tosi/piange: Mio figlio ha firmato con Levante. Poi hanno chiamato me. Una notizia ogni tanto, dicevano. Una sola. Poi un’altra.
tosi/piange: Per il geometra mi avevano giurato che volevano solo parlargli.
- molina
+ serra sx duro
serra/duro: Adesso ne dà una a noi. Dove tiene le carte, Valenti?
tosi/pensa: C’è un registro. Tutti i nomi, tutti i prestiti. È nella sua villa. Se sa che andate, lo sposta.
= talpa 1
serra: Allora faccia un’ultima telefonata.
> p6_aut
# p6_aut
-
~ commissariato notte
+ sami dx
+ serra sx
: Tosi telefona alle dieci meno un quarto. «Domattina perquisiscono la villa.» Posa la cornetta come se scottasse.
sami: L’auto di Valenti è uscita dalla villa alle 22:00 ed è rientrata alle 22:50. Non l’ho seguita: se mi vede, è finita.
sami/pensa: Però è rimasta ferma dieci minuti, con il motore caldo. Me l’ha detto il telefono dell’autista.
= i_p6auto
serra: Quindi andata, dieci minuti di sosta, ritorno. Stessa strada.
: Sami apre la carta. Dalla villa, di notte: Belvedere dieci minuti, albergo Miramare venti, porticciolo trenta, Molo Vecchio trentacinque.
= i_p6strade
-
+ tosi cx triste
tosi/triste: C’è una cosa che dice sempre. «Le cose importanti le tengo dove tutti guardano e nessuno vede.»
= i_p6frase
-
+ serra sx
+ sami dx
serra: Il registro non è più nella villa. Dov’è andata quell’auto?
-
~ mappa6 giorno
> p6_mappa
# p6_mappa
? Il prato del Belvedere > p6_map_b
? L’albergo Miramare > p6_gala
? Il porticciolo > p6_map_c
? Il Molo Vecchio > p6_map_d
# p6_map_b
+= e
[e>4] > p6_poco
-
+ sami dx
sami/pensa: Il Belvedere è a dieci minuti. Andata, sosta e ritorno fanno mezz’ora. Ne mancano venti.
> p6_mappa
# p6_map_c
+= e
[e>4] > p6_poco
-
+ sami dx
sami/pensa: Al porticciolo ci vuole mezz’ora solo ad andare. Alle 22:50 sarebbe stato ancora per strada.
> p6_mappa
# p6_map_d
+= e
[e>4] > p6_poco
-
+ sami dx
sami/pensa: Il Molo Vecchio è a trentacinque minuti. Con la sosta sarebbe rientrato alle 23:20.
> p6_mappa
# p6_gala
-
~ chiosco sera
+ molina sx
+ serra dx
: Martedì, le cinque del pomeriggio. Per entrare a una festa di Valenti ci vuole un invito. Loro hanno il chiosco di Gina e un’idea.
serra: Venti minuti, da soli, nella Sala degli Specchi. Non chiedo altro.
molina/sorride: Ho fatto due telefonate. Forse tre. Avevo fame.
-
+ mirella dx sorride
+ brandi sx
mirella/sorride: Stasera al Miramare canto io. La pausa la faccio quando dite voi. Questa volta la scrivo giusta.
[k1] brandi/sorride: E io sono l’elettricista. Quello con il lavoro fisso, adesso. Le luci dell’atrio funzionano, quelle della sala avranno un piccolo ritardo.
[!k1] brandi/duro: In commissariato mi avete già portato una volta, per niente. Stavolta almeno servo. Le luci della sala avranno un piccolo ritardo.
-
+ ines cx duro
ines/duro: Gli invitati nell’atrio li tengo io. Trecento persone in piedi che chiacchierano: ho fatto quarantun anni di ricreazioni.
[k2] - ines
[k2] + ines dx
[k2] + bianca sx sorride
[k2] bianca/sorride: Con me e il violoncello. Conosco una suite che dura diciannove minuti. Se la faccio lenta, ventuno.
[k5] -
[k5] + loi cx
[k5] loi: E io sto alla porta di servizio. Se qualcuno vuole uscire con una scatola, gli chiedo la ricevuta.
-
+ serra sx stupore
+ molina dx sorride
serra/stupore: Le hai chiamate tu, tutte queste persone?
molina/sorride: Io ho detto solo: serve una mano a Paola. Il resto l’hanno fatto loro.
: Serra apre la bocca, la chiude e si aggiusta il colletto. Da sei anni non le mancavano le parole.
> p6_galb
# p6_galb
-
~ gala sera
+ molina sx
+ serra dx
: Martedì sera. Grand Hotel Miramare, Sala degli Specchi. Gli invitati bevono nell’atrio. Fra venti minuti si aprono le porte.
molina: Siamo tornati dove tutto è cominciato. Almeno stavolta il dolce lo servono.
serra/pensa: Dieci minuti di sosta. Ha dovuto nasconderlo in fretta, in questa sala. «Dove tutti guardano e nessuno vede.»
> p6_dito
# p6_dito
? Il plastico di Nuova Levante > p6_reg
? Il pianoforte > p6_dito_b
? La vetrina > p6_dito_c
? Il leggio > p6_dito_d
? Le finestre > p6_dito_e
# p6_dito_b
+= e
[e>4] > p6_poco
molina/pensa: Il pianoforte stasera non lo suona nessuno. Lo guarderanno in tre, e solo per appoggiarci il bicchiere.
> p6_dito
# p6_dito_c
+= e
[e>4] > p6_poco
molina/pensa: Una vetrina è fatta di vetro, Paola. Lì la gente guarda e vede benissimo.
> p6_dito
# p6_dito_d
+= e
[e>4] > p6_poco
serra/pensa: Dietro il leggio ci andrà lui, fra poco, e ci metterà i suoi fogli. Troppo a portata di mano.
> p6_dito
# p6_dito_e
+= e
[e>4] > p6_poco
serra/pensa: Dietro una tenda è dove guarderei per primo. E lui lo sa.
> p6_dito
# p6_reg
-
+ molina sx stupore
+ serra dx
: Il plastico occupa mezza sala. Torri bianche, alberelli, un sole dorato che sorge dal mare. Molina prova a sollevare il sole.
molina/stupore: Viene via. Sotto c’è un cassetto.
: Un registro nero, alto due dita. Quarantasei nomi in ordine alfabetico, con le cifre accanto. Alcuni li conoscono già.
= i_p6reg
serra/pensa: Dirà che non è suo. Che qualcuno l’ha messo lì. Per lui parleranno sei avvocati.
molina: E allora facciamo parlare lui. Davanti a tutti.
-
+ sami cx
sami: Prima guardate qui. Ho passato le vostre copie sotto la lampada, una per una. Un legame con lui c’è sempre.
[k1] sami: Il contratto di Lanza. Dietro, a matita, c’è l’ora del furto. Lo zero con il taglio: è la scrittura di Valenti.
[k1] = i_p6f1
[k2] sami: L’offerta per il cantiere. Il numero in alto è quello del fax di villa Valenti.
[k2] = i_p6f2
[k3] sami: Il quaderno di Rinaldi. Il trenta per cento lo portava a mano, ogni mese, a un certo «C. V., in villa».
[k3] = i_p6f3
[k4] sami: La perizia di Nava. In prima pagina: «Consegnata di persona al signor Valenti, 2 maggio». Con la sua firma per ricevuta.
[k4] = i_p6f4
[k5] sami: E l’assegno a Nardi. Firmato per intero, senza vergogna.
[k5] = i_p6f5
[!k1&!k2&!k3&!k4&!k5] sami/triste: Anzi no. Di copie non ne avete. Ogni caso è finito senza un foglio in mano.
> p6_vala
# p6_vala
-
~ gala sera
+ valenti cx sorride
: Le porte si aprono. Corrado Valenti sale sul palco con un bicchiere d’acqua e trecento persone che lo applaudono.
valenti/sorride: Portanova guarda a est! E chi vedo in prima fila? I nostri ispettori. Venite, venite. Avete una domanda sul progetto?
- valenti
+ valenti dx sorride
+ serra sx
serra: Qualcuna sì. Risponde davanti ai suoi ospiti?
valenti/sorride: Non ho segreti, ispettrice.
: Servono tre bugie smontate, perché la Ferrante possa firmare. Ogni frase ha la sua prova, se quella prova l’avete.
= x 0
> p6_val
# p6_val
[v>2] > p6_vinto
? «Guido Lanza l’ho conosciuto la sera della festa. Ci siamo stretti la mano.» > p6_val1
? «Chi ha offerto quei soldi per il cantiere Morandi, proprio non lo so.» > p6_val2
? «Quel prato delle truffe? Non mi è mai entrato in tasca un euro.» > p6_val3
? «Se il molo avesse avuto un difetto, qualcuno me l’avrebbe detto.» > p6_val4
? «Gli assegni li firma il mio avvocato. Io firmo solo gli autografi.» > p6_val5
[k1&!d1] ? La prova su Lanza > p6_ok1
[k2&!d2] ? La prova sul cantiere > p6_ok2
[k3&!d3] ? La prova sul prato > p6_ok3
[k4&!d4] ? La prova sul molo > p6_ok4
[k5&!d5] ? La prova sugli assegni > p6_ok5
? La prova non c’entra > p6_val_no
? Non abbiamo altro da chiedere > p6_poco
# p6_val1
valenti/sorride: Un ottimo direttore. Peccato per il vizio del gioco. L’ho letto sul giornale.
> p6_val
# p6_val2
valenti/triste: Povera ragazza. Quella sera ho mandato dei fiori a suo padre.
> p6_val
# p6_val3
valenti: Undici famiglie, mi dicono. Ho offerto loro uno sconto sui nuovi appartamenti.
> p6_val
# p6_val4
valenti/pensa: I miei tecnici sono i migliori. E purtroppo uno dei migliori non è più con noi.
serra/duro: Non lo nomini.
> p6_val
# p6_val5
valenti/ride: Alla mia età la mano si stanca.
> p6_val
# p6_val_no
+= e
+= x
[e>4] > p6_poco
valenti/ride: Sentite? È un foglio che parla d’altro. Un applauso per l’impegno!
[x=1] serra/pensa: Un momento. Ogni frase riguarda una persona o un posto. Ci vuole il foglio di quella persona.
[x>1] serra/pensa: Con calma. Lanza, il cantiere, il prato, il molo, gli assegni. Uno alla volta.
> p6_val
# p6_ok1
= d1 1
+= v
serra: Sul retro del contratto di Lanza c’è l’ora del furto. L’ha scritta lei, con il suo zero tagliato. Prima della festa, e prima del furto.
valenti/stupore: Una calligrafia si imita.
> p6_val
# p6_ok2
= d2 1
+= v
serra: L’offerta per il cantiere è partita dal fax di casa sua. Alle 15:52. Bianca Morandi stava ancora suonando.
: Dalla terza fila si alza Renato Morandi. Non dice niente. Resta in piedi.
valenti/duro: In casa mia entra molta gente.
> p6_val
# p6_ok3
= d3 1
+= v
serra: Il trenta per cento di ogni truffa. Glielo portavano in villa, a mano, ogni mese. «C. V.» sarà un cugino.
: In fondo alla sala un ombrello batte due volte sul pavimento. È la maestra Covelli, e non chiede il permesso.
valenti/rabbia: Basta così. Musica!
> p6_val
# p6_ok4
= d4 1
+= v
serra: Il 2 maggio il geometra Nava le ha dato in mano la perizia. Il molo sta cedendo. Lei ha firmato la ricevuta.
: Nella sala passa un mormorio. Trecento persone guardano le torri bianche, poi il pavimento.
valenti/paura: Quel documento non esiste più.
serra/duro: Un geometra misura due volte.
> p6_val
# p6_ok5
= d5 1
+= v
serra: Allora questo è un autografo. Per il signor Nardi, che sabotava navi. Da parte di Corrado Valenti, con gli zeri al posto giusto.
valenti/rabbia: Prandi! Dov’è Prandi?
: L’avvocato Prandi sta cercando il cappotto, molto piano, dalla parte dell’uscita.
> p6_val
# p6_vinto
-
~ gala sera
+ valenti dx rabbia
+ ferrante sx duro
: In sala non applaude più nessuno. Giulia Ferrante si sbottona il cappotto. Sotto ha un foglio, e lo firma sul coperchio del pianoforte.
ferrante/duro: Corrado Valenti, lei è in arresto. Il registro lo legge lei ad alta voce, o faccio io?
valenti/duro: Domani sarò fuori. Voi non sapete con chi parlate.
- ferrante
+ galli sx rabbia
galli/rabbia: LO SAPPIAMO BENISSIMO! È UN’ORA CHE CE LO SPIEGA!
: Il vicequestore Galli non ha bisogno del microfono. Lo hanno sentito fino al faro.
-
+ molina sx sorride
+ serra dx sorride
molina/sorride: Il dolce, Paola. Lo stanno servendo.
serra/ride: Due fette. Una anche per me.
molina/imbarazzo: Paola. Ieri era lunedì. Roma.
serra: Ho risposto. Ho scritto che venivo, se potevo portare un collega.
molina/stupore: E loro?
serra/sorride: Mi hanno chiesto come guida. Ho detto la verità. Hanno ritirato l’offerta.
[k1&k2&k3&k4&k5] > p6_tutto
> p6_meta
# p6_tutto
-
~ molo alba
+ renzi cx sorride
: Una settimana dopo, all’alba, sul Molo Vecchio. C’è un cartello nuovo: «Lavori di consolidamento». Sotto, in piccolo, le misure di Piero Nava. Scritte due volte.
renzi/sorride: Ho chiesto io che fossero in ordine.
-
+ molina sx sorride
+ serra dx sorride
: Il telefono di Molina squilla. Lui lo tiene lontano dall’orecchio. Si sente lo stesso.
galli: MOLINA! SERRA! C’È UN CADAVERE IN UN FARO! E PARCHEGGIATE BENE!
molina/ride: Guido io?
serra: Guidi tu. Ma la rotonda si fa dalla parte giusta.
! chiuso Caso chiuso
: Sei casi, sei colpevoli veri. Valenti risponde di tutto, Levante è una cartellina in archivio, e il molo resta di chi ci va a mangiare un panino. L’auto riparte. Contromano solo per un pezzetto.
# p6_meta
-
~ chiosco sera
+ molina sx
+ serra dx pensa
: Una settimana dopo, al chiosco di Gina. Valenti è in cella. Il molo non si tocca.
[!k1] serra/pensa: La Stella del porto non è mai tornata. Orsi ha chiuso il negozio.
[!k2] serra/pensa: Metà del cantiere Morandi è ancora di una società di Valenti. Ci vorranno anni di tribunale.
[!k3] serra/pensa: Undici famiglie aspettano ancora i loro soldi. La maestra mi saluta, ma senza voto.
[!k4] serra/pensa: Chi ha ucciso Nava cammina per strada. Lo incontro al mercato, e non so che è lui.
[!k5] serra/pensa: La Costanza è ancora storta sullo scalo. La vedo dalla finestra dell’ufficio.
molina: Abbiamo preso quello grosso, Paola.
serra: Lo so. Ma i fascicoli aperti li tengo sulla scrivania.
! meta Quello grosso
: Corrado Valenti è in carcere e il molo è salvo. Qualcuno, però, l’ha fatta franca, perché un caso è finito con la persona sbagliata. Dall’elenco si può riaprire.
# p6_poco
-
~ gala sera
[!talpa] ~ capo sera
+ ferrante cx duro
[!talpa] ferrante/duro: Il tempo è scaduto, e avete ancora un colpevole diverso ogni ora. Così non posso firmare niente.
[talpa] ferrante/duro: Basta così. Con quello che avete, i suoi avvocati ci fanno colazione. Non posso firmare.
-
+ galli cx duro
galli/duro: Il questore vi vuole all’aperto, per un po’. Io ho provato a urlare. Stavolta non è bastato.
-
~ strada giorno
+ molina sx triste
+ serra dx duro
: Mercoledì mattina, incrocio fra corso Mare e via del porto. Molina ha il fischietto. Serra ha i guanti bianchi, e non perdona nessuno.
molina/triste: Quella era la macchina di Valenti. Ha salutato.
serra/duro: Aveva una freccia rotta. Settantotto euro.
molina: E Roma? L’ufficio con la porta?
serra/pensa: Gli ho scritto di no lunedì mattina. Non lascio una cosa a metà. E nemmeno te, in mezzo a un incrocio.
! traffico Incrocio corso Mare
: Valenti ha il suo progetto e due ispettori hanno un incrocio. Ma le copie sono ancora nel forno. Servono almeno tre casi chiusi bene, e tre bugie smontate davanti a tutti. Dall’elenco si può riprovare.
`;
