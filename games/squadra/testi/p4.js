// Puntata 4, Due volte: un delitto. Colpevole Ugo Testa, il socio di Nava.
export default `
# p4 Due volte
= e 0
= x 0
= y 0
-
~ strada alba
+ irene cx paura
: Venerdì, le otto meno cinque. Irene Galdi, tirocinante, gira la chiave dello studio Nava e Testa. La porta non è chiusa a chiave.
irene/paura: Geometra? È già qui?
: Sulla scrivania la lampada è spenta. Lui è lì, con la testa sulle braccia, come chi ha lavorato tutta la notte.
-
~ commissariato giorno
+ serra cx
: Alle otto e venti Serra guarda la porta del commissariato per la quinta volta. Sul registro c’è scritto: «Venerdì, ore 9, geom. Nava».
+ tosi dx triste
- serra
+ serra sx
tosi/triste: Ispettrice. Hanno chiamato dalla via del porto. È il geometra Nava. Mi dispiace.
tosi/triste: Martedì, al telefono, scherzava. La chiamata l’avevo presa io.
serra/duro: Aveva detto che misurava due volte.
> p4_a
# p4_a
-
~ studioNava giorno
+ penna dx
+ molina sx triste
: Lo studio è pieno di rotoli e righelli. Il corpo l’hanno già portato via. Resta la dottoressa Olga Penna, che si toglie i guanti un dito alla volta.
penna: Un colpo solo, dietro la testa. Non se n’è accorto. Te lo dico perché so che me lo chiedi sempre, Molina.
molina/triste: Grazie, dottoressa.
penna/pensa: A occhio, fra le sette e mezzo e le dieci di ieri sera. Dopo pranzo ti dico di più. Io pranzo a mezzogiorno in punto.
-
+ sami cx
sami: Sono tornato ieri notte dal corso a Roma, e guardate che bentornato. La stanza è tutta vostra.
> p4_st
# p4_st
? La scrivania > p4_st_a
? Le fotografie > p4_st_b
? La pizza > p4_st_c
? Il computer > p4_st_d
? Le coppe > p4_st_e
? L’agenda > p4_st_f
? Il biglietto per terra > p4_st_g
? Abbiamo visto tutto > p4_che
# p4_st_a
-
+ sami cx
sami: Questo era sulla scrivania, sotto di lui. L’orologio. L’aveva al polso sinistro. Vetro rotto, lancette ferme alle 21:40.
sami/pensa: Nei film a questo punto il commissario dice: ecco l’ora del delitto.
= i_p4orol
> p4_st
# p4_st_b
-
+ molina cx
molina/triste: Torneo dei geometri, tre anni di fila. Qui alza la coppa, qui pesca, qui taglia una torta.
molina: Sorride sempre uguale. E porta sempre l’orologio sul polso destro.
= i_p4foto
> p4_st
# p4_st_c
-
+ serra cx
serra: Una margherita. Mancano due fette. Sullo scontrino c’è l’ora della consegna: 20:05, pagata alla porta.
= i_p4pizza
> p4_st
# p4_st_d
-
+ sami cx
sami/pensa: Qualcuno ha cancellato una cartella intera, ieri sera alle 20:32. Si chiamava «Molo Vecchio».
sami: Per entrare ci vuole la parola d’ordine. Non l’ha forzata nessuno: chi è entrato la sapeva.
= i_p4pc
> p4_st
# p4_st_e
-
+ serra cx
serra/pensa: Sette coppe da tennis, sei con un dito di polvere. La settima è lucida come uno specchio, base compresa.
serra: L’hanno pulita e rimessa al suo posto. Chi ha ucciso non si è portato niente da casa.
= i_p4coppa
> p4_st
# p4_st_f
-
+ molina cx
molina: Giovedì: «Ore 18, Carraro». E per oggi: «Ore 9, ispettrice Serra. Portare la copia.» Sottolineato due volte.
= i_p4agenda
> p4_st
# p4_st_g
-
+ serra cx
serra: L’hanno infilato sotto la porta. «Ore 21:50. Ho bussato, è tutto buio. Domani firmi o no? L.»
= i_p4bigl
> p4_st
# p4_che
-
+ serra sx
+ molina dx
serra/pensa: Dopo il delitto qualcuno è rimasto qui e ha messo in ordine. Con calma.
molina: Però non conosceva Piero abbastanza bene. O aveva fretta.
serra: Una cosa l’ha messa nel posto sbagliato. Quale?
> p4_dito
# p4_dito
? L’orologio > p4_polso
? Le fotografie > p4_dito_b
? La pizza > p4_dito_c
? Il computer > p4_dito_d
? Le coppe > p4_dito_e
? L’agenda > p4_dito_f
? Il biglietto per terra > p4_dito_g
# p4_dito_b
+= e
[e>4] > p4_perso
-
+ molina cx
molina/pensa: Le foto stanno lì da anni, c’è il segno sul muro. Però guardiamole bene: ci dicono com’era Piero.
> p4_dito
# p4_dito_c
+= e
[e>4] > p4_perso
-
+ serra cx
serra: La pizza è dove uno mangia lavorando. Due fette, il tovagliolo, tutto normale.
> p4_dito
# p4_dito_d
+= e
[e>4] > p4_perso
-
+ sami cx
sami: Dal computer hanno tolto qualcosa. Noi cerchiamo qualcosa che hanno messo.
> p4_dito
# p4_dito_e
+= e
[e>4] > p4_perso
-
+ serra cx
serra: La coppa l’hanno pulita, sì. Ma l’hanno rimessa al suo posto, nella fila giusta.
> p4_dito
# p4_dito_f
+= e
[e>4] > p4_perso
-
+ molina cx
molina: L’agenda è aperta sulla settimana giusta, con la sua scrittura. Nessuno l’ha toccata, purtroppo per loro.
> p4_dito
# p4_dito_g
+= e
[e>4] > p4_perso
-
+ serra cx
serra: Il biglietto è arrivato da fuori, a porta chiusa. Chi l’ha scritto non è entrato.
> p4_dito
# p4_polso
-
+ molina sx stupore
+ serra dx
molina/stupore: Il polso! In tutte le foto lo porta a destra. Ieri sera ce l’aveva a sinistra.
serra/duro: Gliel’ha messo qualcun altro. E uno che mette un orologio a un morto vuole che noi guardiamo l’ora.
> p4_ire
# p4_ire
-
~ studioNava giorno
+ irene dx triste
+ molina sx
: Irene ha ventiquattro anni e tiene in mano una tazza vuota da mezz’ora.
irene/triste: Mi insegnava a sbagliare. Diceva: sbaglia presto, così rimediamo prima di pranzo.
molina: Chi sapeva la parola d’ordine del computer?
irene: Solo il geometra Nava e il geometra Testa, il socio. Io dovevo sempre chiedere a uno dei due.
= i_p4parola
irene: Ieri me ne sono andata alle sei e mezzo. Ho preso la corriera delle 20:10 per tornare a casa. Dura un’ora e venti.
: Il biglietto della corriera è bucato alle 20:08. L’autista se la ricorda, perché ha dormito fino al capolinea.
= i_p4ali_i
> p4_piz
# p4_piz
-
~ strada giorno
+ teo cx triste
: Il ragazzo della pizza si chiama Teo e ha il casco sotto il braccio. Ha letto la notizia sul telefono, e non è più salito sul motorino.
teo/triste: Era il mio cliente del giovedì. Sempre margherita, sempre alle otto. Mi dava due euro di mancia e la previsione del tempo.
- teo
+ teo dx triste
+ molina sx
molina: Ieri sera com’era?
teo/pensa: Stanco. Contento, però. Mi ha detto: domani mi tolgo un peso.
molina: A che ora sei arrivato?
teo/calmo: Alle otto e cinque. Mi ha preso in giro per i cinque minuti. Ha fatto così, con la mano dei soldi, e mi ha mostrato l’orologio.
: Teo alza il braccio destro e si guarda il polso.
molina/pensa: Con quella mano lì?
teo: Sì, con questa. Perché?
-
+ molina sx
+ serra dx
molina/duro: Alle otto e cinque l’orologio era al suo posto. E andava.
serra: E dentro lo studio c’era qualcuno?
-
+ teo cx pensa
teo/pensa: Non ho visto. Però sull’attaccapanni c’era un cappotto chiaro. Il geometra portava sempre la giacca a vento.
: Teo guarda il casco, poi il motorino. Molina gli compra una margherita intera, e gliela fa mangiare seduto.
> p4_cara
# p4_gin
-
~ chiosco sera
+ gina cx triste
: Da Gina, alle sette di sera. Sul banco c’è un bicchiere in più, con un biglietto piegato: «Per il geometra».
gina/triste: Veniva a misurare il molo, la domenica. Con il metro, e un panino. Diceva che il mare scrive piano, ma scrive.
-
+ serra sx triste
+ molina dx
serra/triste: Gli avevo detto: se ha ragione venga subito. E lui: quando sono sicuro.
molina: Non è colpa tua, Paola.
serra: Lo so. Lo dicono sempre a chi lo sa già.
: Per un po’ guardano il molo. Da qui sembra solido come una montagna.
serra/pensa: Oggi hanno richiamato da Roma. Un ufficio, orari normali, nessuno che ti telefona alle otto e venti del mattino.
molina/pensa: E nessuno che muore perché è preciso.
serra/triste: Appunto.
molina/imbarazzo: Io lo capirei. Se ci vai, dico. Ti porterei le valigie. Dalla parte giusta della rotonda.
serra/sorride: Tu dalla parte giusta. Allora è grave.
: Serra finisce l’acqua, raccoglie la giacca e rimette in fila i tovaglioli.
serra/duro: Prima, però, trovo chi gli ha messo quell’orologio. Andiamo dal capo.
> p4_lav
# p4_cara
-
~ interrogatorio giorno
+ carraro dx duro
+ molina sx
: Michele Carraro, capocantiere. Ha un dito fasciato grosso come un cannolo e la giacca di Levante, con il sole sul taschino.
carraro/duro: Dieci minuti, poi ho un getto di cemento.
molina: Il cemento è paziente. Mi parli di Nava.
= x 0
> p4_car
# p4_car
? «Nava faceva perizie anche per noi. Era lento.» > p4_car1
? «Sono settimane che non lo vedo.» > p4_car2
? «Il dito? Me lo sono chiuso nella portiera, ieri sera.» > p4_car3
? «Io costruisco e basta. Le carte le guarda l’avvocato Prandi.» > p4_car4
? La prova è quella giusta > p4_car_ok
? La prova non c’entra > p4_car_no
# p4_car1
carraro: Per dire che un muro è dritto ci metteva tre giorni. E alla fine diceva che era storto.
> p4_car
# p4_car2
carraro/duro: Saranno due mesi. Sul lavoro ci si perde di vista.
> p4_car
# p4_car3
carraro: Sono stato al pronto soccorso dalle 19:40 alle dieci e mezza. Tre ore per due punti. Ho il foglio.
> p4_car
# p4_car4
molina: Le guarda, o le corregge?
carraro/duro: Chiedetelo a lui.
> p4_car
# p4_car_no
+= e
+= x
[e>4] > p4_perso
carraro/duro: E allora? Il tempo passa e il cemento indurisce.
[x=1] molina: Anche lei è un po’ duro. Riproviamo: quando vi siete visti l’ultima volta?
[x>1] molina: Non lo vede da settimane, dice. E invece Piero si scriveva tutto. Anche gli appuntamenti.
> p4_car
# p4_car_ok
molina: «Giovedì, ore 18, Carraro.» Ieri. La scrittura è di Nava, e lui non arrotondava.
carraro/imbarazzo: Va bene. Ci sono andato. Dovevo dargli una busta.
molina/duro: Con che cosa dentro?
carraro/imbarazzo: Diecimila euro e una perizia da firmare. Me li ha rimessi in tasca. Per la rabbia ho sbattuto la portiera, e c’era il dito.
: Il foglio del pronto soccorso è in regola: dentro alle 19:40, fuori alle 22:30, con due infermiere che si ricordano le parolacce.
= i_p4ali_c
> p4_lora
# p4_lora
-
~ interrogatorio giorno
+ loredana dx duro
+ serra sx
: Loredana, la moglie. Quasi ex moglie. Ha il trucco perfetto e un fazzoletto ridotto a un filo.
loredana: Ci stavamo separando da persone civili. Si litigava solo per il divano.
= x 0
> p4_lor
# p4_lor
? «Mancava una firma sola. Piero la rimandava da un mese.» > p4_lor1
? «Ieri sera avevo le prove del coro. Fino alle nove e un quarto.» > p4_lor2
? «Poi sono andata dritta a casa. Allo studio non ci vado mai.» > p4_lor3
? «Il suo socio lo conosco poco. Pensa solo ai soldi.» > p4_lor4
? La prova è quella giusta > p4_lor_ok
? La prova non c’entra > p4_lor_no
# p4_lor1
loredana/triste: Diceva che doveva rileggere. Lui rileggeva anche gli scontrini.
> p4_lor
# p4_lor2
loredana: Dalle sette e mezza, senza pause. Quaranta persone. Io sono la seconda da destra, quella che stona meno.
: Il maestro del coro conferma: dalle 19:30 alle 21:15 c’erano tutti.
> p4_lor
# p4_lor3
loredana/imbarazzo: Dritta. A piedi. Il coro è vicino al porto, cioè... vicino a casa.
> p4_lor
# p4_lor4
loredana/pensa: Ultimamente aveva un’auto nuova. Piero invece veniva ancora con il tram.
> p4_lor
# p4_lor_no
+= e
+= x
[e>4] > p4_perso
loredana/duro: Ispettrice, sto organizzando un funerale. Venga al punto.
[x=1] serra: Ha ragione. Vorrei capire soltanto che strada ha fatto, dopo il coro.
[x>1] serra: Dopo il coro, dritta a casa. Eppure qualcuno è passato dallo studio, e ha lasciato un foglietto sotto la porta.
> p4_lor
# p4_lor_ok
serra: «Domani firmi o no? L.» L come Loredana.
loredana/piange: Sono passata alle dieci meno dieci. Era tutto buio. Ho pensato: fa finta di non esserci. E me ne sono andata arrabbiata.
loredana/piange: L’ultima cosa che gli ho scritto è una frase cattiva su un tovagliolo.
serra: Non era cattiva. Era solo stanca.
: Le prove del coro sono confermate: dalle 19:30 alle 21:15, davanti a quaranta persone. Dopo, fino alle 21:50, Loredana era sola.
= i_p4ali_l
> p4_penn
# p4_penn
-
~ lab giorno
+ penna cx sorride
: Istituto di medicina legale. La dottoressa Penna finisce il cruciverba, poi il panino, poi alza gli occhi.
penna: Undici verticale: «Ci tradisce sempre». Sette lettere.
- penna
+ penna dx
+ molina sx
molina: «L’amante»?
penna/sorride: «Stomaco». E per il vostro geometra vale.
penna: Due fette di pizza, appena masticate. È morto entro un quarto d’ora da quando ha cominciato a mangiare. Mezz’ora, a essere larghi.
= i_p4penna
molina/pensa: E la pizza è arrivata alle otto e cinque. Le nove e quaranta sono lontane.
> p4_test
# p4_test
-
~ studioNava sera
+ testa dx triste
+ serra sx
: Ugo Testa, il socio, arriva allo studio nel pomeriggio. Cappotto di cammello, occhi rossi, telefono in mano.
testa/triste: Vent’anni insieme. Lui misurava, io vendevo. Non so come farò.
serra: Dov’era ieri sera?
testa: Alla cena dell’Ordine, al ristorante del faro. Dalle nove a mezzanotte. Eravamo in venti.
serra: E prima delle nove?
testa/imbarazzo: Sul lungomare. A camminare. Avevo bisogno d’aria.
= i_p4ali_t
testa: Alle nove e quaranta tagliavo il pesce, ispettrice. Lo dico perché so dell’orologio. Me l’ha detto l’agente alla porta.
serra/pensa: Certo.
> p4_gin
# p4_lav
-
~ capo sera
+ galli dx duro
+ serra sx
galli/duro: L’orologio dice le 21:40. Alle 21:50 la moglie era davanti alla porta, sola, con un divorzio in borsa. Io la vedo semplice.
serra: Appunto, capo. È troppo semplice.
> p4_r1
# p4_r1
? Fra le 20:05 e le 20:35 > p4_r2
? Alle 21:40 > p4_r1b
? Prima delle 19:30 > p4_r1c
? Dopo le 22 > p4_r1d
# p4_r1b
+= e
[e>4] > p4_perso
serra/pensa: Aspetti, no. La dottoressa dice al massimo mezz’ora dalla prima fetta. E la pizza è delle otto e cinque.
> p4_r1
# p4_r1c
+= e
[e>4] > p4_perso
serra/pensa: No. Alle otto e cinque ha pagato lui la pizza, alla porta.
> p4_r1
# p4_r1d
+= e
[e>4] > p4_perso
serra/pensa: No. La dottoressa si ferma alle dieci, e alle dieci meno dieci lo studio era già buio.
> p4_r1
# p4_r2
serra: Due fette, un quarto d’ora, mezz’ora al massimo. E alle 20:32 qualcuno era già seduto al suo computer.
galli/pensa: E l’orologio, allora?
> p4_r2q
# p4_r2q
? L’assassino l’ha regolato e gliel’ha messo > p4_r3
? Si è fermato quando è caduto > p4_r2b
? Era rotto già da giorni > p4_r2c
? Nava lo teneva avanti per non fare tardi > p4_r2d
# p4_r2b
+= e
[e>4] > p4_perso
serra/pensa: No. In quel caso sarebbe rimasto sul polso di sempre, il destro.
> p4_r2q
# p4_r2c
+= e
[e>4] > p4_perso
serra/pensa: No. Uno che annota tutto al minuto non gira con un orologio rotto. E non lo porta dalla parte sbagliata.
> p4_r2q
# p4_r2d
+= e
[e>4] > p4_perso
serra/pensa: No. Anche avanti di un’ora, l’avrebbe avuto al polso destro.
> p4_r2q
# p4_r3
serra: L’ha messo avanti di un’ora abbondante, l’ha rotto e l’ha allacciato al polso sbagliato. Gli serviva un delitto alle 21:40.
galli/duro: E lì dentro che cosa cercava?
> p4_r3q
# p4_r3q
? La perizia sul Molo Vecchio > p4_r4
? I diecimila euro della busta > p4_r3b
? Le carte del divorzio > p4_r3c
? Un ricordo del torneo di tennis > p4_r3d
# p4_r3b
+= e
[e>4] > p4_perso
serra/pensa: No. Quelli Nava li aveva ridati a Carraro. E dallo studio non mancano soldi.
> p4_r3q
# p4_r3c
+= e
[e>4] > p4_perso
serra/pensa: No. Dal computer è sparita una cartella sola, e non parlava di divani.
> p4_r3q
# p4_r3d
+= e
[e>4] > p4_perso
serra/pensa: No. La coppa l’ha usata, pulita e rimessa in fila. Cercava altro, dentro al computer.
> p4_r3q
# p4_r4
serra: Nava stamattina doveva portarci quella perizia. Chi l’ha fermato aveva la parola d’ordine, e gli serviva un’ora diversa da quella vera.
galli/duro: Quindi non cerco chi era solo alle 21:40. Cerco chi era solo alle otto e mezza. Chi?
> p4_chi
# p4_chi
? Loredana, la moglie > p4_chib
? Michele Carraro, il capocantiere > p4_chic
? Irene Galdi, la tirocinante > p4_chid
? Ugo Testa, il socio > p4_vero
# p4_chib
+= e
+= e
+= y
[y>1] > p4_perso
[e>4] > p4_perso
galli/rabbia: Alle otto e mezza cantava! Con quaranta testimoni INTONATI! Rileggete gli orari!
> p4_chi
# p4_chic
+= e
+= e
+= y
[y>1] > p4_perso
[e>4] > p4_perso
galli/rabbia: Alle otto e mezza era al pronto soccorso a dire parolacce! Rileggete gli orari!
> p4_chi
# p4_chid
+= e
+= e
+= y
[y>1] > p4_perso
[e>4] > p4_perso
galli/rabbia: La ragazza dormiva su una corriera! E non sapeva la parola d’ordine! Rileggete gli orari!
> p4_chi
# p4_vero
serra: Ugo Testa. Alle 21:40 ha venti testimoni. Alle otto e mezza ha il lungomare.
galli/duro: L’alibi perfetto per l’ora sbagliata. Fatelo parlare. Voglio sentirlo mentire.
-
~ interrogatorio notte
+ testa dx
+ serra sx
testa: Un’altra volta? Ho detto tutto. Ma se serve a Piero, sono qui.
= x 0
> p4_fin
# p4_fin
? «Vent’anni di studio insieme. Mai un litigio vero.» > p4_fin1
? «Alla cena mi hanno visto tutti. Ho fatto anche un brindisi.» > p4_fin2
? «La parola d’ordine la sapevamo in due, è vero.» > p4_fin3
? «Verso le nove l’ho chiamato. Aveva fame, non aveva ancora toccato cibo.» > p4_fin4
? La prova è quella giusta > p4_fin_ok
? La prova non c’entra > p4_fin_no
# p4_fin1
testa: Sulla perizia del molo si discuteva, certo. La rifaceva da capo per la terza volta. Con lui era sempre così.
> p4_fin
# p4_fin2
testa: Alla salute della categoria. Ho parlato anche di lui.
> p4_fin
# p4_fin3
testa/imbarazzo: Ma Piero la scriveva su un foglietto, a volte. Era distratto.
serra/pensa: Piero Nava. Distratto.
> p4_fin
# p4_fin4
testa: Prima di entrare al ristorante. Gli ho detto: ordina qualcosa. Volevo che si riguardasse.
serra: Alle nove, quindi, era vivo e a digiuno.
testa: Vivo e a digiuno. Sì.
> p4_fin
# p4_fin_no
+= e
+= x
[e>4] > p4_perso
testa/sorride: Sono stanco anch’io, ispettrice. Ma questo non dimostra niente.
[x=1] serra/pensa: No, questo no. Però una delle sue frasi sposta l’ora in avanti, come l’orologio.
[x>1] serra/pensa: Alle nove aveva ancora fame, dice. Curioso. Sulla sua scrivania c’era la cena.
> p4_fin
# p4_fin_ok
serra: Alle otto e cinque Nava aveva una pizza davanti. Ne aveva già mangiate due fette. Alle nove non aveva fame, signor Testa. Alle nove era morto.
testa/paura: Forse ricordo male l’ora...
serra/duro: L’ora la ricorda benissimo. L’ha scelta lei. Le è rimasto il dubbio sul polso.
: Testa si guarda le mani. Porta l’orologio a sinistra, come quasi tutti.
testa/piange: Il molo sta cedendo. Piero l’aveva scoperto. Io avevo già firmato che era sicuro, e avevo già speso i soldi.
testa/triste: Martedì sera mi hanno telefonato. «Il tuo socio venerdì va dalla polizia.» Io volevo solo parlargli.
-
+ serra sx duro
+ molina dx duro
molina/duro: Martedì. Nava aveva telefonato martedì, al commissariato. Non l’aveva detto a nessun altro.
serra: Renzi è a casa con la schiena da lunedì. Sami era a Roma. La chiamata l’ha presa Tosi, e Galli ha firmato il registro.
molina/triste: Paola. Sono Galli e Tosi.
serra/duro: Lo so chi sono.
= i_p4spia
-
~ studioNava giorno
+ irene cx
irene: Ispettori! Era nella posta in partenza. C’è il vostro nome.
: Una busta grande, chiusa, indirizzata all’ispettrice Serra. Dentro c’è la perizia vera sul Molo Vecchio. Ogni misura è scritta due volte.
= f4
= k4 1
> p4_f
# p4_perso
= k4 0
-
~ capo notte
+ galli cx duro
galli/duro: Un orologio rotto, una moglie davanti alla porta, un divorzio. A un giudice basta. A voi no, ma il tempo è scaduto.
-
~ commissariato notte
+ loredana cx triste
: Loredana entra senza protestare. Chiede solo chi penserà ai fiori.
-
+ serra sx duro
+ molina dx triste
molina/triste: Alle otto e mezza cantava, Paola. C’erano quaranta persone.
serra/duro: E chi doveva guardare quell’ora ha guardato quella sull’orologio. È quello che voleva lui.
: Dopo dieci giorni il giudice la rimanda a casa. Della perizia non c’è traccia. Il caso si può riaprire dall’elenco delle puntate.
> p4_f
# p4_f
[k4] -
[k4] ~ chiosco notte
[k4] + serra sx
[k4] + molina dx
[k4] : Il chiosco di Gina è chiuso, ma la luce sul molo è accesa. Serra ha la perizia sulle ginocchia.
[k4] serra: Se costruiscono lì sopra, in cinque anni viene giù tutto. Case, negozi, tutto.
[k4] molina/pensa: E chi ci guadagna è lo stesso che c’era alla festa della collana.
[k4] serra: Corrado Valenti. Non ho una prova. Ho solo dei fogli con un sole stampato sopra.
[k4] molina/duro: E qualcuno, da noi, che risponde al telefono per lui.
? La prossima puntata > p5
`;
