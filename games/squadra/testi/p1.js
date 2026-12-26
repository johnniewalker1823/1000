// Puntata 1, La Stella del porto: un furto. Colpevole Guido Lanza, direttore dell'albergo.
export default `
# p1 La Stella del porto
= e 0
= x 0
= y 0
-
~ specchi notte
: Grand Hotel Miramare, venerdì sera. Centosettanta invitati, un pianoforte, e una collana da un milione di euro chiusa in una vetrina.
: Alle dieci e dieci va via la luce. Qualcuno ride, qualcuno chiama un cameriere.
: Alle dieci e tredici la luce torna. La vetrina è aperta, e la collana non c’è più.
-
~ strada notte pioggia
+ serra sx
+ molina dx
: Venti minuti dopo, un’auto della polizia si ferma sul marciapiede dell’albergo. Quasi sul marciapiede.
serra/duro: Molina. Hai preso la rotonda contromano.
molina/sorride: L’ho presa corta. Siamo arrivati prima di tutti.
serra: Siamo arrivati prima delle nostre gomme.
: Ispettrice Paola Serra, ispettore Sandro Molina. Commissariato Porto, città di Portanova. Lavorano insieme da sei anni, e lei tiene ancora la mano sulla maniglia.
molina: Che cosa dice il messaggio?
serra/pensa: Furto. La Stella del porto, zaffiro e brillanti. Il gioielliere l’aveva prestata per la serata.
molina/pensa: E chi dà una festa con questa pioggia?
serra: Corrado Valenti. Il costruttore. Vuole rifare mezzo porto e stasera lo raccontava ai ricchi.
> p1_a
# p1_a
-
~ specchi notte
+ valenti cx sorride
: Sala degli Specchi. Gli invitati sono già nell’atrio, in fila davanti a due guardie. In mezzo alla sala resta un uomo coi capelli d’argento.
valenti/sorride: Ispettori. Corrado Valenti. Mi dispiace farvi lavorare con questo tempo.
+ serra sx
- valenti
+ valenti dx
serra: Siamo pagati anche quando piove. La collana era sua?
valenti: Del signor Orsi, il gioielliere. Io ci mettevo la festa, lui la luce. Poi la luce è andata via.
valenti/pensa: I miei ospiti sono persone conosciute. Vi chiedo un po’ di garbo.
serra: Il garbo lo mette Molina. Io metto le domande.
valenti/ride: Mi avevano detto che eravate bravi. Non che eravate simpatici.
-
+ sami cx sorride
: Sotto un tavolo spunta una testa di ricci. È Sami Haddad, della scientifica, con una torcia fra i denti.
sami: Buonasera! La sala è vostra. Io ho già guardato tre volte sotto ogni sedia, e dentro il pianoforte.
sami: La collana qui non c’è. E non è nemmeno addosso agli invitati: stanno passando tutti dal metal detector.
sami/pensa: Toccate pure. Quello che conta finisce nel taccuino.
> p1_sala
# p1_sala
? La vetrina > p1_sala_a
? Il pianoforte > p1_sala_b
? I tavoli > p1_sala_c
? Le finestre > p1_sala_d
? L’ascensore > p1_sala_e
? L’ingresso > p1_sala_f
? Abbiamo visto tutto > p1_che
# p1_sala_a
-
+ serra sx
+ sami dx
serra/pensa: Lo sportello è aperto, il vetro è intero. E sulla serratura non c’è un graffio.
sami: L’allarme va a batteria. Se la forzi suona, anche senza corrente. Stasera non ha suonato nessuno.
= i_p1serr
> p1_sala
# p1_sala_b
-
+ molina cx
molina: Coperchio abbassato, un bicchiere d’acqua a metà e la scaletta della cantante. Si chiama Mirella Fontana.
molina/pensa: «Ore 21, prima parte. Ore 22, pausa. Ore 22:15, seconda parte.» Una donna precisa. Ti piacerebbe, Serra.
= i_p1scal
> p1_sala
# p1_sala_c
-
+ molina sx
+ serra dx
molina/triste: Il dolce non l’hanno ancora servito. Una torta intera, di là, da sola.
serra/pensa: Dieci tavoli. In mezzo a ogni tovaglia c’è un cerchio bagnato, largo come un piatto.
molina: Lì ci stavano i vasi dei fiori. Li ho visti nella foto sul giornale di stamattina.
= i_p1vasi
> p1_sala
# p1_sala_d
-
+ serra cx
serra: Chiuse da dentro, col paletto. Fuori piove da ore e il davanzale è asciutto.
serra: Da qui non è entrato né uscito niente. Nemmeno l’aria.
= i_p1fin
> p1_sala
# p1_sala_e
-
+ orsi cx paura
orsi/paura: Io ero lì dentro! Fermo fra il primo e il secondo piano, con una signora e il suo cagnolino. Tre minuti eterni.
orsi: Amedeo Orsi. La Stella è mia. La mia chiave della vetrina la porto al collo, eccola, non me la tolgo nemmeno per dormire.
= i_p1asc
> p1_sala
# p1_sala_f
-
+ sami cx
sami: Due guardie alla porta, dalle otto. Nel buio non hanno fatto uscire nessuno.
sami: Da dopo il furto ogni invitato passa dal metal detector: centosettanta persone, e finora due forchette d’argento.
= i_p1perq
> p1_sala
# p1_che
-
+ serra sx
+ molina dx
serra: Allora. La collana non è in sala e non è sugli invitati. Quindi è uscita per un’altra strada.
molina/pensa: Qualcosa ha lasciato questa stanza dopo il furto, e nessuno ci ha guardato dentro.
serra: Guardiamo bene. Che cosa manca, qui?
> p1_dito
# p1_dito
? La vetrina > p1_dito_a
? Il pianoforte > p1_dito_b
? I tavoli > p1_fiori
? Le finestre > p1_dito_d
? L’ascensore > p1_dito_e
? L’ingresso > p1_dito_f
# p1_dito_a
+= e
[e>4] > p1_perso
-
+ serra cx
serra/pensa: Dalla vetrina manca la collana, e fin qui ci arriva anche Galli. Cerchiamo che cosa l’ha portata fuori.
> p1_dito
# p1_dito_b
+= e
[e>4] > p1_perso
-
+ sami cx
sami: Il pianoforte è pieno di pianoforte. Ci ho infilato un braccio fino alla spalla.
> p1_dito
# p1_dito_d
+= e
[e>4] > p1_perso
-
+ serra cx
serra: Paletto chiuso e davanzale asciutto. Se fosse uscita da lì, ci sarebbe una pozza sul pavimento.
> p1_dito
# p1_dito_e
+= e
[e>4] > p1_perso
-
+ molina cx
molina: L’ascensore era fermo fra due piani, con dentro Orsi, una signora e un cane. Un posto scomodo per rubare.
> p1_dito
# p1_dito_f
+= e
[e>4] > p1_perso
-
+ sami cx
sami/duro: Dalla porta sono passate solo persone, una per una. Le mie macchine trovano anche i ponti dei denti.
> p1_dito
# p1_fiori
-
+ molina sx stupore
+ serra dx
molina/stupore: I fiori! A mezzanotte i vasi stanno ancora sui tavoli. Qui si sono portati via i fiori prima del dolce.
serra/sorride: E dieci vasi pieni d’acqua non passano dal metal detector.
: Alla porta di servizio c’è un registro con la copertina unta. Molina lo sfoglia mentre il portiere finisce un panino.
molina: «Ore 22:25. Dieci vasi di fiori, ospedale San Luca, per ordine della direzione.» Le altre volte escono la mattina dopo, alle otto.
= i_p1reg
serra: Per ordine della direzione. Andiamo a conoscere la direzione.
> p1_cantina
# p1_cantina
-
~ quadro notte
+ sami sx
+ brandi dx duro
: Prima però Sami li chiama in cantina, davanti al quadro elettrico. Con lui c’è un uomo in tuta, a braccia conserte.
sami/stupore: Guardate che cosa c’era attaccato all’interruttore generale. Un timer da cucina elettrica. Regolato sulle 22:10.
sami: Lo compri per nove euro. Lo monti nel pomeriggio, e a quell’ora stacca tutto da solo. Impronte: ripulite.
= i_p1timer
brandi/duro: Ivan Brandi, elettricista. Lo dico subito, così facciamo prima: dieci anni fa ho fatto otto mesi per furto.
brandi/rabbia: E quel coso non l’ho messo io. Se voglio spegnere la luce, abbasso la leva. È il mio mestiere.
- sami
+ serra sx
serra: Dov’era alle dieci e dieci?
brandi/imbarazzo: In giro. A lavorare.
serra: Con chi?
brandi/duro: Con nessuno.
: A Molina squilla il telefono. Lo tiene lontano dall’orecchio prima ancora di rispondere.
galli: MOLINA! Mi dicono che c’è un elettricista con precedenti! Che cosa aspettate, che si faccia un regalo di Natale da solo?
: Vicequestore Ettore Galli, il capo. Quando telefona non gli servirebbe il telefono.
- brandi
+ molina dx
molina: Capo, stiamo verificando.
galli: VERIFICATE IN FRETTA! Ho il sindaco sull’altra linea, e il sindaco è un amico di Valenti!
serra: Brandi mente su dov’era. Ma il timer dice una cosa a suo favore.
molina/pensa: Che un elettricista non avrebbe bisogno di un timer. E allora chi voleva essere da un’altra parte, alle dieci e dieci?
> p1_dir
# p1_dir
-
~ direzione notte
+ lanza cx sorride
: L’ufficio del direttore profuma di sigari spenti. Guido Lanza ha i gemelli ai polsi e la fronte lucida.
lanza/sorride: Una serata perfetta, fino alle dieci e dieci. Trent’anni di carriera, e mi ricorderanno per tre minuti.
- lanza
+ lanza dx
+ serra sx
serra: La vetrina è stata aperta con una chiave. Quante ce ne sono?
lanza: Due. Una al collo del signor Orsi. L’altra è qui, nella mia cassaforte. La combinazione la so solo io.
: Lanza apre la cassaforte e posa sul tavolo una busta chiusa. Sul bordo c’è una firma in inchiostro blu, messa a cavallo della chiusura.
lanza: Ecco. L’ha chiusa e firmata il signor Orsi in persona, stamattina. Se qualcuno l’avesse aperta, la firma sarebbe rotta.
serra/pensa: Possiamo tenerla?
lanza/imbarazzo: Ma certo. Certo. Tutto quello che serve.
= i_p1busta
-
~ specchi notte
+ orsi dx
+ molina sx
: Orsi è seduto vicino al pianoforte, con un bicchierino di cognac offerto dalla casa. Il quarto.
molina: Signor Orsi, una firma per la denuncia e la lasciamo dormire.
orsi/triste: Dormire! Il nonno l’ha montata nel 1931, quella collana. Mi dia qua.
: Orsi tira fuori dal taschino una stilografica verde e firma. Anche l’inchiostro è verde.
molina/sorride: Bel colore.
orsi/sorride: Sempre lo stesso, da quarant’anni. Contratti, assegni, cartoline. In negozio la chiamano la firma del ramarro.
= i_p1verde
molina: E l’assicurazione? Una collana così sarà assicurata.
orsi/triste: Lo era. Fino a marzo. Costava più del negozio. Se non la trovate, sono finito.
= i_p1ass
> p1_miri
# p1_miri
-
~ specchi notte
+ mirella cx
: La cantante si è cambiata le scarpe e ha tenuto l’abito. Guarda l’orologio ogni volta che pensa che nessuno la guardi.
mirella: Mirella Fontana. Vi prego, facciamo presto. Ho un altro albergo domani.
- mirella
+ mirella dx
+ molina sx
molina: Racconti con calma. Poi le facciamo due domande.
: Toccando una frase si può chiedere di più. Se una frase è falsa e nel taccuino c’è la prova, la si smentisce.
= x 0
> p1_mir
# p1_mir
? «Ho cominciato alle nove precise. Sei canzoni e un bis.» > p1_mir1
? «Quando è andata via la luce stavo cantando. Ho finito la strofa al buio.» > p1_mir2
? «La collana l’ho vista da vicino verso le otto, prima degli invitati.» > p1_mir3
? «L’elettricista? Lo conosco di vista, credo.» > p1_mir4
? La prova è quella giusta > p1_mir_ok
? La prova non c’entra > p1_mir_no
# p1_mir1
mirella: La canzone del bis la chiedono sempre. È quella che cantava mia madre. Il pianista l’ha sbagliata in due punti.
> p1_mir
# p1_mir2
mirella/imbarazzo: Una professionista non si ferma per una lampadina. Il pubblico al buio ascolta meglio, sa?
molina/pensa: Brava. E nessuno ha applaudito?
mirella/imbarazzo: C’era confusione.
> p1_mir
# p1_mir3
mirella/sorride: Il signor Orsi la metteva nella vetrina con due mani, come un neonato. Poi ha chiuso a chiave e ha provato lo sportello.
> p1_mir
# p1_mir4
mirella/imbarazzo: Passa sempre con quella scala. È alto. Cioè, la scala è alta.
> p1_mir
# p1_mir_no
+= e
+= x
[e>4] > p1_perso
mirella/duro: E questo che cosa c’entra con me?
[x=1] molina: Mi scusi, mi ero confuso. Rileggiamo che cosa ha detto, e che cosa c’era sul pianoforte.
[x>1] molina: Stava cantando, dice. Però sul pianoforte abbiamo trovato i suoi orari, scritti a mano.
> p1_mir
# p1_mir_ok
mirella/stupore: La mia scaletta...
molina: Dalle dieci alle dieci e un quarto lei era in pausa. A quell’ora non cantava nessuno.
mirella/imbarazzo: Va bene. Va bene! Ero in cucina. Con Ivan. Con Brandi.
mirella: Il mio contratto vieta di frequentare il personale. E lui non vi ha detto niente per non farmi perdere il posto.
molina/sorride: E in cucina che cosa facevate?
mirella/sorride: Mangiavamo babà. È andata via la luce che ne aveva uno in mano. Lo hanno visto anche due cuochi e il lavapiatti.
= i_p1baba
molina/ride: Un alibi al rum. Questo lo scrivo io nel verbale.
> p1_cuc
# p1_cuc
-
~ cucina notte
+ berto cx duro
: La cucina del Miramare, mezzanotte passata. Lo chef Berto Salis guarda una torta a cinque piani che nessuno ha tagliato.
berto/duro: Quattro giorni. Quattro giorni di pan di Spagna, e loro mi rubano una collana.
- berto
+ berto dx duro
+ molina sx triste
molina/triste: È una tragedia. Dico la torta.
berto/pensa: Lei è una persona seria. Si prenda un piatto.
-
+ serra sx
+ berto dx
serra: Signor Salis, alle dieci e dieci chi c’era qui dentro?
berto: Io, il mio aiuto, il lavapiatti. E quei due laggiù, la cantante e l’elettricista, che credono di essere invisibili.
berto/sorride: Si tengono per mano sotto il tavolo da settembre. Lo sa tutto l’albergo, meno la direzione.
serra: L’elettricista si è mosso, durante il buio?
berto: Con un babà intero in bocca? Non respirava nemmeno.
serra/pensa: E in cantina, oggi pomeriggio, è sceso qualcuno?
berto/pensa: Da questa scala? I miei per il vino. E il direttore, verso le cinque. Ha detto che voleva scegliere una bottiglia.
serra: Che cosa ha scelto?
berto/stupore: Adesso che mi ci fa pensare, è tornato su a mani vuote.
-
+ molina cx sorride
: Molina ripone il piatto. È pulito come se l’avessero già lavato.
molina/sorride: Cinque piani e nessuno storto. Quell’uomo dice la verità.
> p1_lan
# p1_aut
-
~ abitacolo notte
+ molina sx
+ serra dx
: L’auto va verso il commissariato. Piove di traverso, e la mano di Serra è sulla maniglia.
molina: La combinazione la sa solo lui. La busta era finta. I fiori li ha mandati lui.
serra: E alle dieci e dieci era vicino alla vetrina, lo dice da solo. Manca l’ordine. Il capo vuole l’ordine.
molina/sorride: Il capo vuole dormire. L’ordine lo vuoi tu.
serra/duro: Molina, il semaforo.
molina: Era arancione.
serra/duro: Era arancione ieri.
: Alla curva si apre il cassetto del cruscotto. Escono una torcia, mezzo pacchetto di cracker e una busta bianca, con lo stemma del ministero.
molina/stupore: «Dottoressa Paola Serra. Riservata.» Da Roma?
serra/imbarazzo: Guarda la strada.
molina/pensa: È ancora chiusa.
serra: Lo so. L’ho chiusa io, dopo averla letta.
: Per tre incroci non parla nessuno dei due. Molina prende perfino la rotonda dalla parte giusta.
molina: È una cosa brutta?
serra/pensa: No. È una cosa bella. Per questo non so dove metterla.
: Serra rimette la busta nel cassetto, sotto i cracker. Molina decide che per stanotte ha già fatto abbastanza domande.
> p1_lav
# p1_lan
-
~ direzione notte
+ serra sx
+ lanza dx
: È quasi l’una. Lanza ha allentato la cravatta e ha smesso di sorridere con gli occhi.
lanza: Ispettrice, ancora qui? Dovrei chiudere la cassa.
serra: Un minuto. Mi ripeta la serata, dall’inizio.
= x 0
> p1_dirt
# p1_dirt
? «Alle dieci e dieci ero in sala. Ho detto a tutti di restare fermi e calmi.» > p1_dirt1
? «La combinazione della cassaforte la conosco solo io.» > p1_dirt2
? «La chiave non è mai uscita dalla busta che Orsi ha firmato stamattina.» > p1_dirt3
? «I fiori li mandiamo all’ospedale dopo ogni festa. Stasera ho anticipato un po’.» > p1_dirt4
? La prova è quella giusta > p1_dirt_ok
? La prova non c’entra > p1_dirt_no
# p1_dirt1
serra: Dov’era, di preciso?
lanza/imbarazzo: Vicino alla vetrina. Come tutti. Era al centro della sala.
> p1_dirt
# p1_dirt2
lanza/duro: Nemmeno mia moglie. Nemmeno il mio vice. In un albergo bisogna che qualcuno sia responsabile.
> p1_dirt
# p1_dirt3
lanza: Guardi la busta. Chiusa, firmata, perfetta. Orsi ha firmato davanti a me, con la sua penna.
> p1_dirt
# p1_dirt4
serra: Prima del dolce?
lanza/imbarazzo: Faceva caldo. I fiori soffrono.
> p1_dirt
# p1_dirt_no
+= e
+= x
[e>4] > p1_perso
lanza/sorride: Non capisco che cosa vuole dimostrare, ispettrice.
[x=1] serra/pensa: Nemmeno io, ancora. Una delle cose che ha detto si può controllare con gli occhi.
[x>1] serra/pensa: La busta. Dice che la firma è quella di Orsi. E Orsi, stasera, ha firmato davanti a Molina.
> p1_dirt
# p1_dirt_ok
serra: La firma sulla busta è blu. Orsi firma in verde da quarant’anni. Anche le cartoline.
lanza/paura: Avrà... avrà usato una penna dell’albergo.
serra: Ha appena detto che ha usato la sua.
: Lanza guarda la busta come se avesse parlato lei.
serra: Questa non è la busta di stamattina. Qualcuno ha aperto quella vera, ha preso la chiave e ne ha preparata un’altra.
lanza/duro: Qualcuno. Lo dice lei. Io con quella collana in tasca non mi ci sono mai trovato, e potete perquisirmi.
> p1_aut
# p1_lav
-
~ commissariato notte
+ tosi cx sorride
: Commissariato Porto, le due di notte. Al banco d’ingresso c’è Bruno Tosi, che è lì da sempre, con due caffè già pronti.
tosi/sorride: Nero per l’ispettrice. Con tre zuccheri per l’ispettore, che è già dolce di suo. Il capo vi aspetta. Ha preso due pastiglie.
-
~ capo notte
+ galli cx rabbia
galli/rabbia: DUNQUE! Il sindaco vuole un nome, Valenti vuole un nome, e io voglio dormire! Chi arresto?
- galli
+ galli dx rabbia
+ serra sx
serra: Le diciamo com’è andata, capo. Un pezzo alla volta.
galli/duro: E che ogni pezzo stia in piedi. Se mi fate arrestare la persona sbagliata, vi mando a contare i gabbiani.
> p1_r1
# p1_r1
? Con la chiave della cassaforte > p1_r2
? Con la chiave di Orsi > p1_r1b
? Con un grimaldello > p1_r1c
? Era rimasta aperta > p1_r1d
# p1_r1b
+= e
[e>4] > p1_perso
galli/rabbia: La chiave di Orsi era al collo di Orsi, e Orsi era chiuso in un ascensore con un cane! Ricominciate!
> p1_r1
# p1_r1c
+= e
[e>4] > p1_perso
serra/pensa: No. Un grimaldello lascia segni, e l’allarme a batteria avrebbe suonato.
> p1_r1
# p1_r1d
+= e
[e>4] > p1_perso
serra/pensa: No. La cantante ha visto Orsi chiudere a chiave e provare lo sportello.
> p1_r1
# p1_r2
serra: Qualcuno ha preso la chiave dalla cassaforte e ha rifatto la busta. Con l’inchiostro sbagliato.
galli/pensa: Avanti. La luce?
> p1_r2q
# p1_r2q
? Un timer, montato qualche ora prima > p1_r3
? Brandi, abbassando la leva > p1_r2b
? Il temporale > p1_r2c
? Un complice sceso in cantina > p1_r2d
# p1_r2b
+= e
[e>4] > p1_perso
serra/pensa: No, capo. A quell’ora Brandi aveva in mano un babà, davanti a quattro testimoni.
> p1_r2q
# p1_r2c
+= e
[e>4] > p1_perso
galli/rabbia: Un temporale che finisce dopo tre minuti giusti e se ne va con una collana? FUORI! No, restate. Ripensateci.
> p1_r2q
# p1_r2d
+= e
[e>4] > p1_perso
serra/pensa: Un complice non avrebbe avuto bisogno di quello che Sami ha staccato dal quadro.
> p1_r2q
# p1_r3
serra: Un timer da nove euro. Così chi l’ha montato poteva stare in sala, vicino alla vetrina, sotto gli occhi di tutti.
galli/duro: E la collana? Dov’è la mia collana?
> p1_r3q
# p1_r3q
? Nei fiori per l’ospedale > p1_r4
? Addosso a un invitato > p1_r3b
? Fuori dalla finestra > p1_r3c
? È ancora nella sala > p1_r3d
# p1_r3b
+= e
[e>4] > p1_perso
serra/pensa: No. Li hanno passati tutti al metal detector, uno per uno.
> p1_r3q
# p1_r3c
+= e
[e>4] > p1_perso
serra/pensa: No. Finestre chiuse col paletto e davanzale asciutto, con quella pioggia.
> p1_r3q
# p1_r3d
+= e
[e>4] > p1_perso
serra/pensa: No. Sami ha guardato tre volte, anche dentro il pianoforte.
> p1_r3q
# p1_r4
serra: Dentro un vaso, sott’acqua. È uscita dalla porta di servizio alle 22:25, con tanto di registro.
galli/stupore: In ospedale. La Stella del porto è in OSPEDALE?
galli/duro: Allora manca solo un nome. E pensateci bene, perché questo lo devo firmare io.
> p1_chi
# p1_chi
? Guido Lanza, il direttore > p1_vero
? Ivan Brandi, l’elettricista > p1_chib
? Amedeo Orsi, il gioielliere > p1_chic
? Mirella Fontana, la cantante > p1_chid
# p1_chib
+= e
+= e
+= y
[y>1] > p1_perso
[e>4] > p1_perso
galli/rabbia: Mi avete appena detto che era in cucina con un babà! E chi gliel’ha data, la chiave della cassaforte? IL CUOCO?
> p1_chi
# p1_chic
+= e
+= e
+= y
[y>1] > p1_perso
[e>4] > p1_perso
galli/rabbia: Orsi ruba la SUA collana, senza assicurazione, mentre è chiuso in un ascensore? Rileggete gli appunti!
> p1_chi
# p1_chid
+= e
+= e
+= y
[y>1] > p1_perso
[e>4] > p1_perso
galli/rabbia: La cantante dà ordini alla porta di servizio? «Per ordine della DIREZIONE», c’è scritto! Rileggete!
> p1_chi
# p1_vero
serra: Guido Lanza. Solo lui apre quella cassaforte, e solo lui poteva mandare via i fiori prima del dolce.
galli/pensa: E perché non è già scappato con la collana?
- serra
+ molina sx
molina/sorride: Perché non ce l’ha ancora. Domattina va a prenderla. Ci andiamo prima noi, capo?
-
~ corsia alba
+ molina sx
+ serra dx
: Ospedale San Luca, ore sette e mezzo. Dieci vasi in fila sul davanzale del corridoio. Molina ha le maniche arrotolate e un braccio dentro il settimo.
molina/pensa: Gigli. Sempre gigli. Fra un’ora puzzerò di matrimonio.
serra: Ne mancano tre.
molina/stupore: Un momento. O questo giglio ha le radici di zaffiro...
serra/sorride: Mettila giù. Sta arrivando.
-
+ lanza cx sorride
: Guido Lanza entra dal fondo del corridoio, con un mazzo di rose e il passo di chi fa del bene.
lanza/sorride: Vengo sempre a salutare i malati, dopo una festa. È una tradizione della...
lanza/stupore: ...casa.
- lanza
+ lanza dx stupore
+ molina sx
molina/sorride: Direttore. Quale vaso le interessa? No, aspetti, mi faccia indovinare.
-
~ interrogatorio giorno
+ lanza cx triste
: Al commissariato Lanza parla per un’ora, senza che nessuno gli chieda niente.
lanza/triste: Il casinò. Poi un prestito per coprire il casinò. Duecentomila euro, da una finanziaria che si chiama Levante Credito.
lanza/paura: Quando non ho più potuto pagare, mi hanno detto che la Stella sarebbe bastata. Mi hanno detto loro anche il giorno. La sera della festa.
- lanza
+ lanza dx paura
+ serra sx
serra/duro: Chi gliel’ha detto?
lanza/paura: Una voce. Non ho mai visto nessuno. Ho solo il contratto.
= f1
: Sul contratto c’è un timbro con un sole che sorge dal mare. Serra lo guarda a lungo, poi lo chiude in una cartellina vuota.
= k1 1
> p1_f
# p1_f
[k1] -
[k1] ~ capo giorno
[k1] + galli cx sorride
[k1] galli/sorride: Orsi ha pianto, il sindaco ha telefonato, Valenti ha mandato una cassa di vino. L’ho rimandata indietro. A MALINCUORE!
[k1] - galli
[k1] + galli dx
[k1] + serra sx
[k1] serra/pensa: Capo, questa Levante Credito. Vorrei guardarci dentro.
[k1] galli/duro: Una finanziaria con le carte in regola. Portami qualcosa di più di un timbro col sole, Serra.
[k1] -
[k1] ~ chiosco sera
[k1] + molina sx
[k1] + serra dx
[k1] : Il chiosco di Gina, sul molo. Molina ordina per due. Mangia per due.
[k1] molina: Una finanziaria che dice alla gente che cosa rubare. Bel servizio alla clientela.
[k1] serra/pensa: Il giorno, la festa, la cassaforte. Chi parlava con Lanza conosceva bene quella serata.
[k1] molina: E chi la conosceva bene?
[k1] serra: Chi l’ha organizzata.
? La prossima puntata > p2
# p1_perso
= k1 0
-
~ capo notte
+ galli cx rabbia
galli/rabbia: BASTA! Ho il sindaco alla porta e due ispettori che tirano a indovinare. Il caso lo chiudo io.
galli/duro: C’è un elettricista con precedenti, in un furto con la luce spenta. Brandi. Portatelo dentro.
-
~ commissariato giorno
+ brandi cx duro
: Ivan Brandi non dice una parola. Dalla porta a vetri lo guarda una donna con un abito da sera e gli occhi gonfi.
-
+ serra sx
+ molina dx
molina/triste: La collana non era a casa sua. Non è da nessuna parte.
serra/duro: Perché non l’ha presa lui. E chi l’ha presa, adesso, ha tutto il tempo che vuole.
: Tre giorni dopo un avvocato fa uscire Brandi. La Stella del porto è già lontana. Il caso si può riaprire dall’elenco delle puntate.
> p1_f
`;
