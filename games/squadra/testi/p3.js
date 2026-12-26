// Puntata 3, Interno 7: una truffa. Colpevole Ottavio Rinaldi, il primo cliente.
export default `
# p3 Interno 7
= e 0
= x 0
= y 0
-
~ strada giorno
+ ines cx rabbia
: Corso Mare 21, lunedì mattina. Una signora di settantun anni picchia con l’ombrello contro una saracinesca abbassata.
ines/rabbia: Contarini! Lo so che non c’è! Busso lo stesso!
: Dietro di lei arriva una coppia con un mazzo di chiavi. Poi un tassista. Poi un farmacista. Hanno tutti la stessa cartellina azzurra.
: E tutti, sulla cartellina, lo stesso indirizzo. Residence Belvedere, terzo piano, interno 7.
-
~ capo giorno
+ galli cx rabbia
galli/rabbia: UNDICI! Undici famiglie hanno comprato lo stesso appartamento! Seicentosessantamila euro di anticipi!
- galli
+ galli dx rabbia
+ molina sx
molina/pensa: Almeno sono in tanti a dividere le spese di condominio.
galli/rabbia: Molina! Il condominio NON ESISTE! È un prato!
-
+ serra sx
+ galli dx duro
galli/duro: L’agenzia si chiama Casa Serena. Il direttore, un certo Alvise Contarini, è sparito venerdì. La segretaria dice che non ne sa niente.
[k2] galli: E già che ci siete: una degli undici è stata la maestra di mio figlio. Trattatela bene. Morde.
[!k2] galli: Il questore vorrebbe darlo a Renzi. Gli ho detto che Renzi ha l’influenza. Non fatemi passare per bugiardo.
> p3_a
# p3_a
-
~ agenzia giorno
+ ines dx duro
+ molina sx
ines/duro: Ines Covelli, quarantun anni di scuola elementare. Lei è in ritardo di dieci minuti.
molina/imbarazzo: C’era traffico, signora maestra.
ines: Il traffico c’è tutti i giorni. Si parte prima.
ines/triste: Volevo il mare dalla finestra. Ho aspettato la pensione per guardarlo seduta. Trovatelo, quel signore.
-
+ sami cx sorride
sami: L’agenzia è come l’hanno lasciata venerdì. Un cartello dice: «Il direttore riceve ogni giorno, dalle 9 alle 18».
> p3_ag
# p3_ag
? Il ritratto > p3_ag_a
? La segreteria telefonica > p3_ag_b
? Il plastico > p3_ag_c
? Lo scatolone > p3_ag_d
? La poltrona del direttore > p3_ag_e
? Lo schedario > p3_ag_f
? Abbiamo visto tutto > p3_che
# p3_ag_a
-
+ molina cx
molina: Eccolo, il dottor Contarini. Bell’uomo. Denti da pubblicità.
molina/stupore: Un momento. Dietro la foto c’è scritto: «Cornici Bellarte, modello 12». Questa faccia te la vendono con la cornice.
= i_p3foto
> p3_ag
# p3_ag_b
-
+ sami cx
sami: È rimasto un messaggio. Ascoltate. «Signorina, sono Contarini. Sono le sei precise. Mi dica chi ha firmato oggi.»
sami/pensa: Sotto la voce c’è un orologio, uno di quelli grandi. Batte sette colpi. E la macchina segna le 18:00.
= i_p3segr
> p3_ag
# p3_ag_c
-
+ serra cx
serra: Il Belvedere in scala uno a cento. Alberelli, balconi, una piscina di carta stagnola.
serra/pensa: Sulla base c’è una planimetria, firmata «geometra Piero Nava». Il bordo in basso è stato tagliato con le forbici.
= i_p3plast
> p3_ag
# p3_ag_d
-
+ serra cx
serra: Resti di un trasloco. «3 marzo, da via Roma 8 a corso Mare 21. Nuovo timbro con il nuovo indirizzo: 18 euro.»
serra: Prima di marzo l’agenzia stava da un’altra parte. Con un altro timbro.
= i_p3tras
> p3_ag
# p3_ag_e
-
+ molina cx
molina/pensa: Pelle vera, schienale alto. Bella. Sui braccioli c’è ancora la plastica del negozio.
= i_p3sedia
> p3_ag
# p3_ag_f
-
+ serra cx
serra: Undici contratti in ordine di numero. Tutti per l’interno 7. Il primo cliente si chiama Ottavio Rinaldi.
serra/pensa: Undici bonifici, svuotati lo stesso giorno. Il conto è a nome di una società di San Marino, chiusa venerdì.
= i_p3reg
> p3_ag
# p3_che
-
+ serra sx
+ molina dx
serra: «Il direttore riceve ogni giorno.» Lo dice il cartello.
molina/sorride: E noi ai cartelli crediamo sempre.
serra: Qui dentro c’è una cosa che dice il contrario. In quell’ufficio il direttore non ha mai lavorato, nemmeno un’ora.
> p3_dito
# p3_dito
? Il ritratto > p3_dito_a
? La segreteria telefonica > p3_dito_b
? Il plastico > p3_dito_c
? Lo scatolone > p3_dito_d
? La poltrona del direttore > p3_vuota
? Lo schedario > p3_dito_f
# p3_dito_a
+= e
[e>4] > p3_perso
-
+ molina cx
molina/pensa: La foto è finta. Ma dietro una foto finta può lavorare anche un uomo vero, magari brutto.
> p3_dito
# p3_dito_b
+= e
[e>4] > p3_perso
-
+ sami cx
sami: Il messaggio dice che venerdì telefonava. Uno può telefonare e poi venire. Cerchiamo di meglio.
> p3_dito
# p3_dito_c
+= e
[e>4] > p3_perso
-
+ serra cx
serra: Il plastico è per i clienti. Del direttore non racconta niente.
> p3_dito
# p3_dito_d
+= e
[e>4] > p3_perso
-
+ serra cx
serra: Lo scatolone dice quando si sono trasferiti. Tienilo a mente, ma per un’altra domanda.
> p3_dito
# p3_dito_f
+= e
[e>4] > p3_perso
-
+ serra cx
serra: I contratti li firmavano i clienti con la segretaria. Il direttore potrebbe essere stato nella stanza accanto.
> p3_dito
# p3_vuota
-
+ molina sx sorride
+ serra dx
molina/sorride: La plastica sui braccioli. In tre mesi nessuno ci ha appoggiato un gomito.
serra/pensa: Eppure la segretaria giura di averlo visto. Andiamo a chiederle com’era.
> p3_noea
# p3_noea
-
~ interrogatorio giorno
+ noemi dx paura
+ molina sx
: Noemi Villa, ventisei anni. Si è portata una cartellina con i documenti in ordine alfabetico.
noemi/paura: Voi pensate che sia stata io. Al bar mi hanno già tolto il saluto.
molina: Io penso che lei abbia fatto colazione troppo presto. Un biscotto? Mi racconti di Contarini.
= x 0
> p3_noe
# p3_noe
? «Mi ha assunta a gennaio, con un annuncio sul giornale.» > p3_noe1
? «I clienti firmavano davanti a me. Lui la sera voleva i nomi.» > p3_noe2
? «Non mi paga da due mesi. Diceva sempre: lunedì.» > p3_noe3
? «Lo vedevo tutti i giorni. Alto, elegante, come nella foto.» > p3_noe4
? La prova è quella giusta > p3_noe_ok
? La prova non c’entra > p3_noe_no
# p3_noe1
noemi: Il colloquio l’abbiamo fatto al telefono. Mi ha detto che avevo una bella voce. Era il mio primo lavoro vero.
> p3_noe
# p3_noe2
noemi/triste: Chiamava alle sei. Mai un minuto prima o dopo. Sembrava così serio.
> p3_noe
# p3_noe3
noemi/triste: Però era gentile. Chiedeva sempre di mia nonna.
molina/duro: I peggiori chiedono sempre della nonna.
> p3_noe
# p3_noe4
noemi/imbarazzo: Entrava, salutava, andava di là. Un direttore, insomma. Che cosa dovevo guardare?
> p3_noe
# p3_noe_no
+= e
+= x
[e>4] > p3_perso
noemi/paura: Io... non capisco. Ho sbagliato qualcosa?
[x=1] molina: No, sono io che ho preso il foglio sbagliato. Torniamo a lui. A com’era fatto.
[x>1] molina: Dice che lo vedeva tutti i giorni. Però la poltrona era nuova, e quella faccia l’ha fatta un corniciaio.
> p3_noe
# p3_noe_ok
molina: Quell’uomo non esiste, Noemi. La foto l’hanno venduta con la cornice. E sulla poltrona c’è ancora la plastica.
noemi/piange: Non l’ho mai visto. Mai! Solo la voce. Mi vergognavo a dirlo. Chi lavora tre mesi per uno che non ha mai visto?
molina: Una persona che aveva bisogno di lavorare. Succede. Come parlava?
noemi/pensa: Preciso. Un po’ antico. Diceva «signorina». E dietro, ogni sera, c’era quella pendola.
= i_p3noe
> p3_com
# p3_com
-
~ casaRin sera
+ rinaldi cx sorride
: Gli undici hanno già fondato un comitato. Il presidente è Ottavio Rinaldi, rappresentante di tessuti, e la riunione è a casa sua.
rinaldi/sorride: Accomodatevi! Abbiamo messo insieme le forze. Cinquecento euro a testa, e un avvocato riavrà i nostri soldi.
- rinaldi
+ rinaldi dx
+ brusa sx
brusa/sorride: Aldo Brusa, autista di autobus in pensione. Il presidente è stato bravissimo. Io avrei solo urlato.
rinaldi: Il primo a cadere nella trappola sono stato io. Mi sento responsabile.
-
+ serra cx pensa
: Mentre parlano tutti insieme, Serra e Molina si guardano attorno. In un salotto altrui si può, basta tenere in mano una tazzina.
> p3_rin
# p3_rin
? La pendola > p3_rin_a
? La cassetta del comitato > p3_rin_b
? I contratti sul tavolo > p3_rin_c
? La valigia > p3_rin_d
? Il contratto di Rinaldi > p3_rin_e
? Abbiamo visto tutto > p3_vit
# p3_rin_a
-
+ rinaldi dx
+ molina sx
: La pendola comincia a battere. Molina conta sottovoce e guarda il suo orologio. Sono le sette. I colpi sono otto.
rinaldi/sorride: Va avanti di un’ora. Era di mio padre, e non la lascio toccare a nessuno. Ormai ci faccio il conto.
= i_p3pend
> p3_rin
# p3_rin_b
-
+ brusa cx
brusa: Cinquemila e cinquecento euro, in contanti. Il presidente li porta lui stesso all’avvocato Prandi, domani mattina.
= i_p3cassa
> p3_rin
# p3_rin_c
-
+ ines dx
+ serra sx
ines: Il mio è del 20 febbraio, timbro di via Roma 8. Quello di Brusa è del 15 marzo, timbro di corso Mare 21. Li ho corretti in rosso.
serra/stupore: Corretti?
ines/duro: C’erano due congiuntivi sbagliati. Avrei dovuto capirlo da lì.
= i_p3ines
> p3_rin
# p3_rin_d
-
+ molina cx
molina/pensa: Una valigia dietro la tenda, già chiusa. Il cartellino dell’aeroporto è nuovo.
molina: Un rappresentante viaggia, per carità. Ma io le valigie le chiudo all’ultimo, e sedendomici sopra.
= i_p3val
> p3_rin
# p3_rin_e
-
+ serra cx
serra/pensa: Incorniciato, come un diploma. «Contratto numero 1, 12 gennaio.» In fondo, il timbro di Casa Serena, corso Mare 21.
= i_p3cont
> p3_rin
# p3_vit
-
~ casaRin sera
+ brusa dx
+ molina sx
: Molina resta in cucina con le vittime. Le vittime portano sempre biscotti.
molina/pensa: Signor Brusa, sotto casa ho visto un’auto nuova. Bella. È sua?
brusa/imbarazzo: Di mio genero. Me la presta per l’ospedale, il martedì. Il libretto è a suo nome, può guardare.
molina: E chi le aveva parlato di Casa Serena?
brusa: Il farmacista. E io l’ho detto alla maestra. Al circolo delle bocce non si parlava d’altro!
-
+ ines dx duro
+ molina sx
molina: E al farmacista chi l’aveva detto?
ines/pensa: Il signor Rinaldi. Aveva comprato per primo, no? Portava in giro il suo contratto come la foto di un nipote.
= i_p3cat
> p3_far
# p3_far
-
~ farmacia sera
+ corsi cx
: La farmacia Corsi chiude alle otto. Il dottor Corsi sta contando le caramelle per la tosse, che quest’anno vanno più della tosse.
corsi/triste: Sessantamila euro. Volevo smettere di stare in piedi. Si figuri, adesso ci starò fino a novant’anni.
- corsi
+ corsi dx triste
+ serra sx
serra: Chi le ha parlato di Casa Serena?
corsi/pensa: Ottavio Rinaldi, al circolo. Era il mio turno di tirare, lui guarda la boccia e mi dice: «Io la vecchiaia la passo in terrazza».
serra: E lei?
corsi/imbarazzo: Ho sbagliato il tiro. Poi gli ho chiesto dove.
serra: Quando è successo?
corsi: A metà febbraio. Mi ha detto che aveva firmato da un mese. Il foglio però me l’ha fatto vedere solo dopo, a marzo inoltrato.
corsi/pensa: Diceva che prima lo doveva incorniciare.
-
+ corsi dx
+ molina sx
molina: Mi scusi, dottore. Qualcuno ha mai visto il palazzo? O il cantiere, una ruspa, una buca?
corsi/imbarazzo: Ci sono andato una domenica con mia moglie. C’erano due pecore. Lei ha detto: che pace.
molina/triste: E le pecore non vi hanno insospettito.
corsi/triste: Il signor Rinaldi ha detto che le toglievano a primavera.
: Il dottor Corsi regala a Molina una scatola di caramelle. Molina ne prende una, poi la scatola.
> p3_nava
# p3_gin
-
~ chiosco sera
+ gina cx sorride
: Prima di tornare dal capo c’è una fermata obbligatoria. Gina ha il chiosco sul molo da trent’anni e sa tutto di tutti.
gina/sorride: Per l’ispettore, frittata e peperoni. Per l’ispettrice, l’aria di mare e un’oliva.
-
+ molina sx sorride
+ serra dx
serra: Due olive. È stata una giornata lunga.
molina: Undici persone, Paola. Gente sveglia. La maestra corregge i contratti in rosso e poi li firma.
serra/pensa: Perché li ha firmati anche il vicino. Nessuno si fida di un cartello. Tutti si fidano di uno che dice: io l’ho già fatto.
molina/pensa: Come con te. Se domani mi dici che a Roma si sta bene, io ci credo.
serra/stupore: Che cosa c’entra Roma?
molina/imbarazzo: Niente. Era un esempio.
-
+ gina cx pensa
gina/pensa: A Roma l’aria di mare non ce l’hanno. L’ho detto e non lo ripeto.
-
+ serra sx rabbia
+ molina dx imbarazzo
serra/duro: Lo sa anche Gina?
molina/imbarazzo: Avevo fame. Quando ho fame parlo.
serra: Non ho deciso niente. E finché non decido è un segreto.
molina: Certo. Lo sappiamo solo noi tre.
: Sul molo passa un pescatore con la canna in spalla. «Auguri per Roma, ispettrice!»
> p3_lav
# p3_nava
-
~ studioNava sera
+ nava dx
+ serra sx
: L’ultima visita è per il geometra della planimetria. Piero Nava, cinquant’anni, una matita dietro ogni orecchio.
nava/rabbia: Quella firma è mia, ma il foglio no! Sotto avevo scritto: «Terreno non edificabile». L’hanno tagliato via!
serra: Chi le aveva chiesto la perizia?
nava: Il padrone del terreno. Levante Sviluppo. Gliel’ho detto in faccia: lì sotto c’è l’acqua, non ci sta in piedi nemmeno una cuccia.
= i_p3nava
nava/pensa: Ispettrice, sto controllando altre perizie. Il porto, un cantiere, il molo. Se ho ragione io, vengo a trovarvi.
serra: Se ha ragione, venga subito.
nava/sorride: Quando sono sicuro. Un geometra misura due volte.
> p3_gin
# p3_lav
-
~ capo sera
+ galli dx duro
+ serra sx
galli/duro: Allora. La segretaria ha incassato le firme, ha mentito e conosce tutti i clienti. Datemi un motivo per non arrestarla.
serra: Gliene do quattro.
> p3_r1
# p3_r1
? Una voce al telefono e una foto di catalogo > p3_r2
? Un agente scappato all’estero > p3_r1b
? Il geometra Nava, con un altro nome > p3_r1c
? Un attore pagato da Noemi > p3_r1d
# p3_r1b
+= e
[e>4] > p3_perso
serra/pensa: No. In quell’ufficio non si è mai seduto nessuno, e la sua faccia sta in tutti i negozi di cornici.
> p3_r1
# p3_r1c
+= e
[e>4] > p3_perso
serra/pensa: No. Nava aveva scritto che lì non si costruisce. Hanno dovuto tagliare il foglio per usare la sua firma.
> p3_r1
# p3_r1d
+= e
[e>4] > p3_perso
serra/pensa: No. Un attore qualcuno l’avrebbe visto. Contarini non l’ha incontrato nessuno.
> p3_r1
# p3_r2
serra: Contarini è una cornice e una telefonata alle sei. Il truffatore ha lasciato davanti Noemi e si è tenuto dietro.
galli/pensa: E undici persone di buon senso ci cascano così?
> p3_r2q
# p3_r2q
? Qualcuno ha detto a tutti di aver già comprato > p3_r3
? Il prezzo era la metà del normale > p3_r2b
? Si fidavano della firma di un geometra > p3_r2c
? Avevano sentito la pubblicità alla radio > p3_r2d
# p3_r2b
+= e
[e>4] > p3_perso
serra/pensa: No. Sessantamila euro solo di anticipo. Nessuno ha parlato di prezzo basso.
> p3_r2q
# p3_r2c
+= e
[e>4] > p3_perso
serra/pensa: No. Se avessero letto le carte del geometra non avrebbero comprato. Si sono fidati di una persona.
> p3_r2q
# p3_r2d
+= e
[e>4] > p3_perso
serra/pensa: No. La maestra l’ha saputo da Brusa, Brusa dal farmacista. È passato di bocca in bocca.
> p3_r2q
# p3_r3
serra: Al circolo delle bocce uno raccontava di avere il contratto numero uno. Da lì è partito tutto.
galli/duro: E le telefonate delle sei? Da dove venivano?
> p3_r3q
# p3_r3q
? Da una casa con la pendola avanti di un’ora > p3_r4
? Dall’ufficio accanto a quello di Noemi > p3_r3b
? Dal circolo delle bocce > p3_r3c
? Dallo studio del geometra > p3_r3d
# p3_r3b
+= e
[e>4] > p3_perso
serra/pensa: No. In agenzia non c’è nessun orologio che batte le ore.
> p3_r3q
# p3_r3c
+= e
[e>4] > p3_perso
serra/pensa: No. Al circolo si sentirebbero le bocce, e venti persone che litigano.
> p3_r3q
# p3_r3d
+= e
[e>4] > p3_perso
serra/pensa: No. Nello studio di Nava ticchetta solo Nava. Ripensiamo al messaggio: le sei, e sette colpi.
> p3_r3q
# p3_r4
serra: Alle sei precise, sette colpi. Basta trovare chi vive un’ora avanti.
galli/duro: Un nome. Prima che il questore ne scelga uno lui.
> p3_chi
# p3_chi
? Noemi Villa, la segretaria > p3_chib
? Aldo Brusa, l’autista in pensione > p3_chic
? Ottavio Rinaldi, il presidente > p3_vero
? Piero Nava, il geometra > p3_chid
# p3_chib
+= e
+= e
+= y
[y>1] > p3_perso
[e>4] > p3_perso
galli/rabbia: La segretaria si telefona DA SOLA, ogni sera, con la voce da uomo? Mi avevi promesso quattro motivi!
> p3_chi
# p3_chic
+= e
+= e
+= y
[y>1] > p3_perso
[e>4] > p3_perso
galli/rabbia: Brusa l’ha saputo dal farmacista! Chi ha inventato la storia non può averla SENTITA da un altro!
> p3_chi
# p3_chid
+= e
+= e
+= y
[y>1] > p3_perso
[e>4] > p3_perso
galli/rabbia: Nava aveva scritto che lì non si costruisce! Uno che truffa non mette per iscritto che è una TRUFFA!
> p3_chi
# p3_vero
serra: Ottavio Rinaldi. Il primo cliente. E domani mattina porta via anche i soldi del comitato.
galli/stupore: Il presidente delle vittime. Deruba le stesse persone due volte. Andate a prenderlo, che la valigia è pronta.
-
~ casaRin notte
+ rinaldi dx
+ serra sx
: Le undici di sera. Rinaldi apre in giacca e scarpe lucide. Dietro di lui, la tenda si è spostata e la valigia non c’è più.
rinaldi/sorride: Ispettori! Novità su quel mascalzone?
serra: Qualcuna. Ci ripete com’è andata a lei?
= x 0
> p3_fin
# p3_fin
? «Ho versato sessantamila euro, come tutti.» > p3_fin1
? «Ho firmato per primo, il 12 gennaio. Il contratto è appeso lì.» > p3_fin2
? «Al circolo ne ho parlato al farmacista. Volevo fargli un favore.» > p3_fin3
? «Domani porto la cassetta all’avvocato. Ho preso l’impegno.» > p3_fin4
? La prova è quella giusta > p3_fin_ok
? La prova non c’entra > p3_fin_no
# p3_fin1
rinaldi: Dal conto di mia moglie. Le ricevute le tiene lei. Adesso è da sua sorella.
> p3_fin
# p3_fin2
rinaldi/sorride: Numero uno. C’era ancora la neve. Che ingenuo.
serra: E da allora non l’ha più toccato?
rinaldi: Mai. L’ho incorniciato la sera stessa.
> p3_fin
# p3_fin3
rinaldi: Una cosa buona si dice agli amici, no? E io di amici ne ho tanti. Ne avevo.
> p3_fin
# p3_fin4
rinaldi: L’avvocato Prandi è il migliore. Difende gente molto importante.
> p3_fin
# p3_fin_no
+= e
+= x
[e>4] > p3_perso
rinaldi/sorride: Interessante. E con questo che cosa vorrebbe dire?
[x=1] serra/pensa: Ci sto arrivando. Una delle sue frasi ha una data dentro.
[x>1] serra/pensa: Guardavo il suo contratto. Gennaio, dice. E in fondo c’è un timbro con un indirizzo.
> p3_fin
# p3_fin_ok
serra: Il timbro sul suo contratto dice corso Mare 21. A gennaio l’agenzia era in via Roma 8. Quel timbro è nato il 3 marzo.
rinaldi/stupore: Avrò... rifatto il foglio.
serra: Un contratto appeso al muro non cambia indirizzo da solo. Lei quello se l’è fatto da solo, in marzo, per avere il numero uno.
-
+ molina sx sorride
+ rinaldi dx paura
: In quel momento la pendola batte. Molina alza un dito e conta. Undici di sera, dodici colpi.
molina/sorride: «Signorina, sono Contarini. Sono le undici precise.» Le viene meglio a lei, lo so.
-
~ interrogatorio giorno
+ rinaldi cx duro
rinaldi/duro: Dieci anni nei tessuti. La gente compra quello che ha già comprato il vicino. Non l’ho inventata io, questa regola.
rinaldi: Il terreno me l’hanno prestato loro. Trenta per cento a Levante, ogni mese. È scritto nel quaderno.
= f3
: Il quaderno ha undici righe di entrate e tre di uscite. Accanto alle uscite, Rinaldi ha disegnato ogni volta un piccolo sole.
= k3 1
> p3_f
# p3_perso
= k3 0
-
~ capo notte
+ galli cx rabbia
galli/rabbia: Ho undici famiglie sulle scale e un questore al telefono! La segretaria ha mentito! La segretaria va DENTRO!
-
~ commissariato giorno
+ noemi cx piange
: Noemi Villa firma il verbale con una calligrafia ordinata. Chiede se qualcuno può avvertire la nonna.
-
+ ines dx duro
+ molina sx triste
ines/duro: Stamattina il presidente Rinaldi doveva portare i soldi all’avvocato. L’avvocato non l’ha visto. E nemmeno noi.
molina/triste: La cassetta?
ines/duro: Quella ragazza non ha rubato niente, ispettore. In quarantun anni ho imparato a riconoscere chi ha copiato.
: Dopo una settimana il giudice fa uscire Noemi. Il caso si può riaprire dall’elenco delle puntate.
> p3_f
# p3_f
[k3] -
[k3] ~ chiosco sera
[k3] + ines cx sorride
[k3] : Il chiosco di Gina, sul molo. Il comitato ha ripreso quasi tutto, e oggi offre la maestra.
[k3] ines/sorride: Ho preso in affitto due stanze qui sopra. Si vede il mare. Molina, tolga i gomiti dal banco.
[k3] - ines
[k3] + molina sx
[k3] + serra dx
[k3] molina/imbarazzo: Sissignora.
[k3] serra/pensa: Credito. Sviluppo. Cambia la seconda parola, il sole resta uguale.
[k3] molina/pensa: Il terreno del prato, il cantiere, il molo. Se li metti sulla carta sono tutti in fila, lo sai?
[k3] serra/duro: Lo so. In mezzo, sul mare, c’è un progetto. L’abbiamo visto a una festa.
[!k3] : Quella sera, sul tavolo di Serra c’è la carta della città, con tre puntini lungo il porto. Il quarto lo sta cercando.
? La prossima puntata > p4
`;
