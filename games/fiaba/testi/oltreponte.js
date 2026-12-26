// Parte prima: di là dal ponte. Ponte, palude, riva delle sirene, fucina del nano, casa del gigante.
export default `
## ponte.entra
Il ponte era di pietra, ed era così vecchio che l'erba ci cresceva con rispetto. Nel mezzo, seduto per terra, un vecchio con la barba lunga fino alle ginocchia guardava passare l'acqua.
## vecchio.ciao
vecchio: Di qui si passa rispondendo. Tre domande. Chi sbaglia fa il bagno.
r: È profondo?
vecchio: Non so. Non è ancora tornato nessuno a dirmelo.
--
vecchio: Le domande sono sempre lì. Io pure.
--
vecchio: Ti sei asciugato in fretta. Ah, non sei quello.
## vecchio.gioco
> Va bene. Domandi.
vecchio(contento): Prima. «Ha un letto e non dorme, ha una bocca e non mangia, corre tutto il giorno e non ha piedi.»
--
> Riproviamo con le domande.
vecchio: Dall'inizio, allora. «Ha un letto e non dorme, ha una bocca e non mangia, corre tutto il giorno e non ha piedi.»
## vecchio.chi
> Da quanto tempo sta seduto qui?
vecchio(pensoso): Da quando ero ragazzo. Aspettavo qualcuno. Mi alzo quando mi chiamano, ho detto. Poi non mi ha chiamato nessuno.
r: Come si chiama?
vecchio(imbarazzato): Il vecchio del ponte.
r: E prima?
Il vecchio aprì la bocca per rispondere, e la lasciò aperta a lungo.
[!senza_nome]
## vecchio.nome
> Buongiorno, Anselmo.
[pausa]
Il fiume, sotto, abbassò la voce.
vecchio(sorpreso): Come hai detto?
r: Anselmo. Sua nipote, al mulino, glielo manda a dire. Dice che la aspettano.
Il vecchio si toccò la barba, poi le ginocchia, come chi ritrova la sua roba in un cassetto. E dopo settant'anni si alzò in piedi.
vecchio(contento): Anselmo! Ma certo. Ce l'avevo sulla punta della lingua. Passa, figlio mio, passa. Il ponte è un ponte, è fatto per quello.
[!ponte_ok] [!ponte_nome]
## vecchio.via
> Ripasso più tardi.
vecchio: L'acqua dice sempre così, e non ripassa mai.
--
> Ci penso.
vecchio: Bravo. Pensare è gratis, e asciutto.
## vecchio2.ciao
vecchio(contento): Ho camminato fino al parapetto e ritorno. Che ginocchia rumorose, mi sono venute.
--
vecchio: Di là c'è il nano, che è onesto. Più su c'è il gigante, che è grande. Dall'altra parte la palude, che non è né l'uno né l'altro.
--
vecchio: Buona strada, figlio mio.
## vecchio3.ciao
vecchio(triste): Passa, passa. Sei tu quello col ferro in mano. Il ponte però l'ho sentito tremare, e non era paura.
--
vecchio: Anche le spade hanno un nome, di solito. La tua oggi si vergogna.
## ind1.fiume
> Il fiume.
vecchio: Ce l'avevi sotto. Seconda. «Più ne togli, e più diventa grande.»
## ind1.strada
> La strada.
vecchio: La strada non ha bocca. Magari l'avesse.
[suono:tuffo] [morte:m_ponte]
## ind1.vento
> Il vento.
vecchio: E il letto dov'è?
[suono:tuffo] [morte:m_ponte]
## ind2.fame
> La fame.
vecchio: La fame non si toglie, si ferma. Peccato, eri partito bene.
[suono:tuffo] [morte:m_ponte]
## ind2.buca
> La buca.
vecchio(sorpreso): Sai scavare. Ma la terza volta è diversa. La terza domanda la fai tu: se so rispondere, il bagno lo fai lo stesso.
## ind2.debito
> Il debito.
vecchio: Quello, se ne togli, diventa più piccolo. Me l'hanno detto: io non ne ho mai avuti.
[suono:tuffo] [morte:m_ponte]
## ind3.nome
> «È tuo, e lo usano sempre gli altri.»
vecchio(pensoso): È mio... e lo usano gli altri. Il cappello? No. La sedia? Non ne ho. Aspetta.
Aspettarono. Passò una foglia, poi un'altra, poi un'anatra con tre anatroccoli.
vecchio(triste): Non lo so. Eppure mi sembra di averlo avuto.
r: Glielo dico al ritorno.
[!ponte_ok] [!ponte_gioco]
vecchio: Passa. È la prima volta che resto io con la domanda in mano.
## ind3.uomo
> «Quattro zampe al mattino, due a mezzogiorno, tre la sera.»
vecchio(contento): L'uomo! Ragazzo mio, questa era vecchia quando io ero giovane.
[suono:tuffo] [morte:m_ponte]
## ind3.uovo
> «Una stanza bianca, senza porte e senza finestre.»
vecchio: L'uovo. Ne mangio uno tutte le mattine.
[suono:tuffo] [morte:m_ponte]
## ind.lascia
> Mi ritiro.
vecchio: Saggio. Asciutto e saggio.
## vecchio.spada
Rolando mise la mano sulla spada. Il vecchio la guardò, e poi guardò lui. Aveva una faccia che Rolando avrebbe preferito non vedere.
vecchio: Ne sei sicuro? Con quella si passa, sì. Ma poi si è passati così.
--
Rolando tirò fuori la spada di suo padre davanti a un uomo di ottantacinque anni.
vecchio(triste): Passa.
Il vecchio si alzò tenendosi al parapetto. Il ponte tremò, un poco, sotto gli stivali del cavaliere.
[!ponte_ok] [!ponte_spada]
## vecchio.dono
[-pane]
r: Ha mangiato, oggi?
vecchio(sorpreso): Nessuno me lo chiedeva da... Metà. L'altra metà è per la tua strada.
Ruppe il pane e gliene rese metà. Le domande, però, erano domande, e quelle restavano tre.
vecchio: Quand'ero ragazzo ci portava il pane mia nipote. No: la nonna di mia nipote. Hanno ancora il mulino?
[+pane]
## ponte.fermo
Il vecchio stese il bastone attraverso il ponte. Non era un gran bastone. Ma era il suo ponte.
vecchio: Prima le domande.
## fiume.usa
Rolando scese fin dove l'argine lo permetteva e saggiò il fiume con un ramo lungo. Il fiume prese il ramo, lo spezzò in tre e ne rese uno.
--
Entrò in acqua lo stesso.
[suono:tuffo] [morte:m_fiume]

## palude.entra
Nella palude era sempre un'ora sbagliata. Il cielo stava basso, le canne parlavano fra loro, e in fondo si vedevano tre lumi, anche di giorno.
## rana.ciao
[suono:rana]
rana: Senta. Lei. Quello alto. Di chi è questo posto?
r: Di nessuno, credo.
rana(triste): Lo dicevo. Si sente dal fango. Io vengo da un lago, un lago serio, con le ninfee.
--
rana: Uno, due... No. Qui non si riesce a tenere il tempo.
--
rana: Ancora fango. Dica.
## rana.pettine
> Che cos'hai lì sotto?
rana(orgoglioso): Un pettine. Di corallo. L'ha portato su la marea, e la marea non l'ha più rivoluto. Sono seduta su una cosa di valore: mi dà un tono.
r: Me lo daresti?
rana(sospetto): Dipende. Lei è uno che promette o uno che dice «vediamo»?
## patto.si
> Ti riporto al lago. Lo prometto.
La rana lo guardò a lungo, con un occhio solo e poi con l'altro.
rana: Ci si metta la mano sul cuore. Più a sinistra. Ecco. Una promessa a una rana vale quanto le altre, sa?
[suono:rana] [+pettine] [+rana] [!promesso]
E gli saltò nella tasca del mantello, dove trovò che c'era posto.
## patto.vediamo
> Vediamo.
rana: Vediamo. Lo dicevo io.
E si rimise seduta sul pettine, più larga di prima.
## patto.no
> Lascia stare, tienilo.
rana: Lo tengo, sì. È l'unica cosa asciutta che ho.
## patto.regina
> E se lo volessi in nome del re?
rana: Il re qui non ci viene. Un re che non ha mai messo i piedi in un posto, in quel posto non è re.
## rana.lago
> Da che lago vieni?
rana: Dal lago sotto il bosco. Una notte è passato un drago e mi ha messa in aria. Io non sono fatta per l'aria. Sono atterrata qui, e qui sono rimasta, per dispetto.
## rana.via
> Ciao.
rana: Buongiorno. Se così si può chiamare.
--
> Vado avanti.
rana: Non segua chi balla.
## fango.usa
Rolando posò un piede nel fango per prova. Il fango lo accettò con piacere, e poi non volle ridarlo. Lo stivale tornò su con un rumore di bacio.
--
Entrò con tutti e due i piedi.
[suono:fango] [morte:m_fango]
## lumi.menu
Di là dalle canne c'era il mare: si sentiva. In mezzo c'era la palude, e sulla palude tre lumi.
Uno saltava di qua e di là. Uno diceva «Rolando, Rolando», con la voce di qualcuno che gli voleva bene. Uno stava fermo, basso, e non diceva niente.
--
I tre lumi erano al loro posto: quello che balla, quello che chiama, quello che sta fermo.
## lumi.balla
>* Segue il lume che balla
Era allegro, e Rolando gli andò dietro. Dopo un po' ballava anche lui.
[morte:m_fuochi]
## lumi.chiama
>* Segue il lume che chiama
«Rolando!» Andò da quella parte. «Rolando!» Era sempre un passo più in là.
[morte:m_fuochi]
## lumi.fermo
>* Va verso il lume che sta fermo
Era una vecchia lanterna appesa a un palo. Qualcuno, un giorno, l'aveva messa lì per chi veniva dopo. Sotto passava una fila di sassi asciutti, che arrivava al mare.
[!palude_ok] [vai:riva]
## lumi.lascia
>* Resta all'asciutto
Rolando rimase dov'era. Il lume che balla fece un inchino, un po' deluso.
## fuochi.usa
Rolando tese la mano a un lume. Era freddo. Con un fuoco così ci si legge, ma non ci si scalda.

## riva.entra
[suono:canto]
La spiaggia era bianca e il mare stava fermo ad ascoltare. Sugli scogli, tre sirene cantavano.
Rolando si accorse che i suoi piedi camminavano. Non glielo aveva chiesto lui.
## canto.ascolta
>* Ascolta ancora un poco
Ancora un poco, pensò. Fino alla fine della strofa. Ma le sirene non finiscono mai le strofe.
[morte:m_sirene]
## canto.orecchie
>* Si tappa le orecchie e torna indietro
Con le dita nelle orecchie, Rolando fece undici passi all'indietro e si sedette sui sassi. Il cuore gli batteva come dopo una corsa.
Le dita bastavano per scappare. Per parlare con loro ci voleva qualcosa che stesse nelle orecchie da solo.
[!canto_sai]
## canto.ancora
[suono:canto]
Si avvicinò. Il canto lo prese per il gomito, con dolcezza, e i piedi ripartirono da soli.
## sirene.cera
[!sirene_zitte]
Rolando ammorbidì la cera fra le dita, se la mise nelle orecchie e andò avanti. Le sirene cantarono. Lui annuì educatamente. Cantarono più forte. Lui si sedette su uno scoglio e si levò un sasso dallo stivale.
Allora smisero, una alla volta. Nessuna ha voglia di cantare per uno che non sente.
[pausa]
Rolando si tolse la cera e la mise in tasca.
marea(arrabbiato): In novecento anni, mai. Mai uno che si toglie un sasso.
risacca(sospetto): Che cosa vuoi, terra?
La terza sirena non aveva cantato. Aveva i capelli arruffati e guardava in acqua.
## sirene.ciao
marea: Parla. E tienila in tasca, quella cera. Offende.
--
marea: Sei di nuovo qui. Sei asciutto. Tutte e due le cose sono strane.
--
risacca: Ti ascoltiamo. Una volta per uno.
## sirene.chiave
> Avete una chiave d'argento.
marea(orgoglioso): Ce l'ho al collo. L'ha buttata in mare una signora vestita di nero, da una barca. Ha detto: «Così non si apre più».
r: Mi serve per la montagna.
marea: E a noi serve un cavaliere. Uno per la chiave. È un prezzo onesto: il cavaliere poi resta.
r: Un'altra moneta non c'è?
risacca: Chiedi a Perla. Lei una cosa la vorrebbe. Ma non parla da maggio.
[!chiave_prezzo]
## sirene.perla
> Perché Perla non canta?
risacca(triste): Una sirena canta mentre si pettina. Il suo pettine l'ha preso una marea, di notte, e portato chissà dove. Senza pettine le è venuto un nodo, e poi il nodo è sceso in gola.
marea: Era di corallo. Lo riconosceremmo fra mille.
[!pettine_sai]
## sirene.voi
> Vi siete mai sentite cantare?
marea(sorpreso): Noi? Cantiamo, non ascoltiamo. Nostra madre diceva: mai ascoltarsi. È pericoloso anche per noi.
risacca: Tre barche al giorno, e non sappiamo nemmeno se siamo brave.
r: Siete molto brave.
risacca(contento): Davvero?
[!specchio_sai]
## sirene.canta
> Cantate pure. Io rimetto la cera.
[suono:canto]
Rolando rimise la cera e alzò la conchiglia, tenendola con l'apertura verso gli scogli. Le sirene cantarono tutta la strofa, contente che qualcuno l'avesse chiesta.
La conchiglia, dentro, si illuminò di rosa. Rolando la chiuse con il palmo.
[!conchiglia_piena]
## sirene.prendi
>* Strappa la chiave dal collo di Marea
La mano di Rolando si fermò a un dito dalla chiave. Marea lo guardava, e per la prima volta si vide che aveva i denti sottili come aghi, e molti.
--
>* Strappa la chiave lo stesso, in fretta
[suono:tuffo]
Fu un momento di code, schizzi e unghie. Il filo si spezzò. Rolando si ritrovò sulla sabbia, con quattro graffi in faccia e la chiave nel pugno.
[+chiave] [!chiave_forza]
marea(arrabbiato): Il mare si ricorda, terra! Il mare si ricorda!
Le sirene sparirono sotto. Sugli scogli restò un po' di schiuma che non voleva andarsene.
## sirene.via
> Buon mare.
risacca: Che modo gentile di dire una cosa ovvia.
--
> Ripasso.
marea: Noi non ci muoviamo. Siamo noi quelle a cui si viene.
## pettine.perla
Rolando le tese il pettine senza dire niente. La sirena guardò il pettine, poi la mano, poi lui.
[-pettine] [suono:canto]
Lo passò una volta nei capelli, e il nodo si sciolse. Lo passò due volte, e le tornò il colore. La terza volta aprì la bocca, e cantò una nota sola.
Era una nota da niente. Una barca, lontano, che si era perduta da tre giorni, girò la prua verso casa.
perla(contento): Era di mia nonna. Marea, dagli la chiave.
marea: Ma un cavaliere...
perla: Marea.
[+chiave] [!chiave_pettine] [suono:metallo]
perla: Quando sarai in mare, chiamami. Il mare di là è mio.
## pettine.altra
risacca: Il pettine! Non a me. A lei, a lei.
--
marea(sorpreso): Dove l'hai... Dallo a Perla. Subito. Prima che cambi idea la marea.
## conchiglia.canto
[suono:canto]
Rolando si mise la cera, posò la conchiglia sullo scoglio e tolse il palmo.
Uscì il canto delle sirene, tutto intero. Marea aprì la bocca per protestare, e la lasciò aperta. Risacca appoggiò la testa sulla spalla della sorella.
risacca(sorpreso): Siamo... noi?
Un momento dopo dormivano tutte e tre, con la faccia di chi finalmente ha capito perché le barche venivano.
[+chiave] [!chiave_conchiglia] [suono:metallo]
Rolando sfilò la chiave piano piano. La conchiglia la lasciò lì. Era loro.
[-conchiglia]
## conchiglia.vuota
Rolando alzò la conchiglia. Dentro c'era solo la sua voce, che diceva: «Che bella conchiglia».
## conchiglia.prendi
r(sorpreso): Che bella conchiglia.
«Che bella conchiglia» rispose la conchiglia, con la sua voce, un momento dopo. Poi tacque e se la tenne.
[+conchiglia] [!conchiglia]
## sirene.dormono
Le sirene dormivano, cullate da loro stesse. Svegliarle sarebbe stato scortese, e anche un errore.
## sirene.dopo
perla(contento): Senti come sono tornati lisci? Vai, vai. Io ti ritrovo.
--
risacca: Perla canta da stamattina. È brava. Le barche, invece di fermarsi, tornano a casa: Marea è disperata.
## sirene.sparite
Sugli scogli non c'era nessuno. Però qualcuno, sott'acqua, contava lentamente, come chi aspetta.
## scogli.usa
Gli scogli erano a trenta bracciate. Rolando si levò uno stivale. Tre facce si voltarono insieme e smisero di sembrare belle.
Si rimise lo stivale.
--
Si buttò.
[suono:tuffo] [morte:m_scoglio]

## fucina.entra
La grotta era buia e fredda. In fondo qualcuno batteva sul ferro spento, solo per non perdere l'abitudine.
## nano.ciao
nano: È chiuso. Sono aperto, ma è chiuso. Barbarossa Tenaglia. Che cosa vuoi?
--
nano: Parla forte. Duecento anni di incudine.
--
nano: Sì. Che c'è.
## nano.scarpe
> Mi servono scarpe per salire sul vetro.
nano(pensoso): Scarpe di ferro. Con le punte. Due uomini me le hanno chieste, in duecento anni. Uno è tornato: le aveva fatte fare giuste.
r: Che cosa ci vuole?
nano: Ferro che abbia già camminato. Quello nuovo non sa la strada. E fuoco che non si spenga: il mio me l'ha soffiato via il drago, con un'ala sola. Mille anni di mestiere, e un'ala.
[!patto_nano]
nano: Tu porta il ferro e il fuoco. Il lavoro ce lo metto io, e non costa niente. Non le vendo, quelle. Non si vende una cosa da cui dipende un collo.
## nano.ferro
> Che ferro sarebbe, quello che ha già camminato?
nano: Pensaci. Chi è che cammina sul ferro?
r: Nessuno. Un cavallo.
nano(contento): Vedi che pensare non fa male.
## nano.fuoco
> E un fuoco che non si spegne, dov'è?
nano: Ne conosco uno. Dalla vecchia, nel bosco. Mio nonno glielo chiese per favore. Mio padre glielo chiese per favore. Io ho smesso di chiedere.
[!fuoco_sai]
## nano.ottone
> E quelle scarpe dorate?
nano(arrabbiato): Quelle! Il principe Ottone. Ferro dorato, tacco, fibbia. «Le porterò io», dice. Non mi ha dato una moneta.
nano: Sono fatte male, perché le ha volute così. Ma le punte tengono. Finché non sono pagate, stanno appese lì, e guai a chi le tocca.
[!scarpe_viste]
## nano.tenaglie
> Mi presterebbe le tenaglie?
nano: No.
r: C'è una fonte che bolle, con una scaglia dentro.
nano: Prestare, no. Lasciare in pegno, sì. Tu mi lasci una cosa che ti dispiace perdere, e io ti lascio le tenaglie. Quando torni, si torna.
r: Che cosa?
nano: Non lo so. Che cos'hai lì al fianco, che tieni sempre la mano sopra?
[!pegno_sai]
## nano.drago
> Lei il drago l'ha visto?
nano(pensoso): Una volta ci ho lavorato. Trent'anni fa, la regina mi portò a vedere un'unghia incarnita. Un signore. Mi disse «scusi il fumo».
nano: Quello dell'altra notte aveva un collare. Ferro nero, saldato a parole. Non l'ho fatto io, e nessun fabbro onesto l'avrebbe fatto.
[!collare_sai]
## nano.via
> La lascio lavorare.
nano: A che cosa? È spento.
--
> Arrivederci, Barbarossa.
nano: Chiudi la grotta. No, non si può. Lo dico sempre.
## nano2.ciao
nano(contento): Senti che fuoco! Chiede lavoro da solo. Ho già fatto quaranta chiodi e una culla.
--
nano: Come vanno? Se fanno male è perché imparano il piede.
--
nano: Dimmi. Ma non smetto.
## nano.dorme
nano: Rrr.
--
Il nano dormiva seduto, con il martello in braccio come un bambino.
## pegno.dai
[-spada] [+tenaglie] [!tenaglie] [suono:ferro]
nano(sorpreso): Una spada di Valverde. Questa era di tuo padre. Le ho rifatto io il filo, quando tu non arrivavi a quell'incudine.
nano: Sta al muro. Non la tocca nessuno. Tieni le tenaglie, e bada: sono vecchie, non amano l'acqua fredda.
## pegno.torna
[-tenaglie] [+spada] [suono:ferro]
nano: Si torna. Ecco la tua. Le ho dato una passata, stava ferma e non sapeva che fare.
## pegno.no
nano: Le tenaglie sono al muro, e il pegno lo sai qual è. Il mestiere si presta solo a chi ci rimette qualcosa.
## tenaglie.prendi
nano: Ehi. Quelle si chiedono.
## ferri.nano
[-ferri] [!ferri_dati]
nano(contento): Fammi vedere. Consumati da una parte sola: questo andava sempre verso casa. Buon ferro. Sa la strada.
## brace.nano
[-brace] [!brace_data] [suono:fuoco]
Il nano prese il pentolino con due mani e lo rovesciò nel focolare. La grotta diventò grande, rossa e calda. Dietro gli attrezzi, sul muro, si videro i ritratti di tutti i Tenaglia, e avevano tutti la stessa barba.
nano(sorpreso): Te l'ha dato lei. Mio nonno, mio padre... Che cosa le hai detto?
r: Le ho offerto del pane.
nano: ...Non ci abbiamo mai pensato.
## brace.nano2
[-brace] [!brace_data] [suono:fuoco]
Il nano rovesciò il pentolino nel focolare. La grotta diventò grande, rossa e calda.
nano(sospetto): Queste tenaglie odorano di forno altrui. Non ti chiedo niente. Ma il fuoco lo sa, e scalda un po' meno.
## scarpe.giuste
nano: Ferro, e fuoco. Siediti. Dammi un piede. L'altro.
[suono:incudine] [pausa] [suono:incudine]
Batté tutta la notte. Rolando si addormentò sul mantice e sognò di camminare sulla luna.
nano(orgoglioso): Ecco. Punte da montagna, tacco da casa. Non ti faranno scivolare, e ti riporteranno indietro.
[+scarpe] [!scarpe_giuste]
## vino.nano
nano(contento): Vino? Un nano non rifiuta da bere. È una regola, e questa la rispetto volentieri.
[-vino]
Bevve tutto d'un fiato. Fece in tempo a dire «more», e si addormentò seduto, con il martello in braccio.
[!nano_dorme]
## scarpe_ottone.usa
nano: Giù le mani. Le guardi, non le tocchi. Non sono pagate.
--
nano(arrabbiato): Ho detto giù. Dormo con un occhio solo, e quello è l'altro.
## scarpe_ottone.prendi
Il nano russava. Rolando staccò dal chiodo le scarpe dorate. Il cartellino diceva: «Da pagare». Se lo mise in tasca, e gli parve pesante.
[+scarpe] [!scarpe_vino] [suono:ferro]
Erano larghe, con la fibbia. A ogni passo facevano un piccolo rumore, come se si schiarissero la gola.
## maglio.usa
Il grande martello saliva piano e scendeva all'improvviso. Sotto c'era un secchio. Cioè, c'era stato un secchio: adesso era un vassoio.
nano: Lì sotto non si mette niente a cui si tiene.
--
Rolando ci infilò la testa, per vedere come era fatto.
[suono:maglio] [morte:m_maglio]
## focolare.usa
Cenere. Il nano la teneva pulita lo stesso, con uno scopino.
## focolare.usa2
Il fuoco della strega si era ambientato subito. Quando il nano voltava le spalle, giocava con i ferri.
## gigante.entra
[suono:passo_gigante]
La casa del gigante era una casa come le altre, solo che i topi erano grandi come cani e il soffitto aveva le sue nuvole.
Al tavolo sedeva Brom. Batteva con un cucchiaio sul coperchio della pentola: tum, tum, tum. Il coperchio era uno scudo rosso.
[pausa]
gigante(sospetto): Uh. Uh. Sento odore di cavaliere.
## odore.menu
gigante: Dove sei, odore?
--
gigante: Sento ancora odore di cavaliere. Più vicino.
## odore.ospite
>* Si fa avanti e s'inchina
r: Buonasera. Mi chiamo Rolando di Valverde e chiedo ospitalità.
Il gigante restò con il cucchiaio in aria. Si vide che cercava una frase, imparata molto tempo prima.
gigante(imbarazzato): «Chi chiede entra. Chi entra è ospite. L'ospite non si mangia.» La mamma. Me la faceva dire prima di cena.
[!ospite] [!gigante_legge]
gigante(contento): Siediti. Dove vuoi. Attento a dove mi siedo io.
## odore.nascondi
>* Si nasconde dietro una scarpa
Era una scarpa grande come una barca. Dopo un momento, qualcuno la sollevò.
gigante: Qui no... Qui neanche... Uh.
## odore.spada
>* Tira fuori la spada
Il gigante guardò in basso, per vedere che cosa luccicava. Per guardare meglio, fece un passo.
[suono:passo_gigante] [morte:m_piede]
## odore.fuggi
>* Esce in punta di piedi
Uscì in punta di piedi. Dietro di lui il gigante annusò ancora due volte e disse, un po' triste: «Peccato».
[vai:fucina]
## gigante.ciao
gigante: Ospite. Hai fame? Hai freddo? Sei sempre così piccolo?
--
gigante(contento): Sei tornato! Di solito non tornano. Cioè, non vanno via.
--
gigante: Dimmi, ospite.
## gigante.scudo
> Quel coperchio è uno scudo.
gigante: Era. L'ha lasciato qui uno. Il fuoco non gli fa niente: è un coperchio buonissimo. E poi ci suono.
Tum, tum, tum.
gigante(triste): Senza rumore non dormo. Prima c'era l'arpa, adesso c'è questo. È brutto. Ma è peggio il silenzio.
[!scudo_sai]
## gigante.arpa
> E l'arpa che cos'ha?
gigante(triste): Le manca una corda. Suonava da sola, piano, tutte le sere, e io dormivo. Una notte una corda si è rotta e lei si è vergognata. Non suona più.
r: Di che cosa sono fatte, le corde?
gigante: Capelli di sirena. D'oro. Cantano perché non sanno fare altro. Io a prenderne uno non ci vado: so nuotare, ma il mare poi trabocca.
[!arpa_sai]
## gigante.sfida
> Che cosa vuole, per lo scudo?
gigante(orgoglioso): Si vince. Nella mia famiglia le cose si vincono. Si prende un sasso bianco dal mucchio e si stringe.
Prese un sasso, lo strinse, e dalla mano gli uscì una farina sottile.
gigante: Io faccio polvere. Se tu fai acqua, lo scudo è tuo. Se non fai acqua, resti a cena.
r: Come ospite?
gigante(imbarazzato): La scommessa è un'altra cosa.
[!sfida_sai]
## gigante.solo
> Vive da solo?
gigante: C'erano mamma e papà. Mamma è diventata quella collina con i pini. Papà è più in là, con la neve. Noi, da vecchi, ci sediamo e basta.
gigante(contento): La domenica li saluto. In primavera lei mette i fiori.
## gigante.drago
> Ha visto passare il drago?
gigante: Da piccolo giocavamo. Io tiravo gli alberi e lui li riportava. Poi è diventato serio e faceva la guardia. Adesso passa e non saluta.
gigante(triste): Ha una cosa al collo che lo tira. Ho provato a chiamarlo, ma Fulgor non è il suo nome. L'altro non me lo ricordo: era una cosa della sera.
[!collare_sai] [!sera_sai]
## gigante.via
> Grazie dell'ospitalità.
gigante: Torna. Bussa forte. No, piano: la porta è vecchia.
--
> Vado.
gigante: Ciao, ospite.
## gigante2.ciao
gigante(contento): Senti? Suona. Mi viene sonno anche adesso, ed è mattina.
--
gigante: Se hai bisogno di un gigante, chiama. Ho il passo lungo.
## gigante3.ciao
gigante(pensoso): Ho strizzato sassi tutto il giorno. Acqua, niente. Tu devi avere delle mani tremende.
--
gigante: Non dirlo in giro, che mi hai battuto. O dillo. Ma di' che era un sasso grosso.
## gigante4.ciao
gigante(triste): L'ospite che versa la zuppa. Mamma questo non me l'aveva detto.
--
Il gigante guardava il suo piede. Non disse niente. A Rolando sarebbe piaciuto che gridasse.
## sfida.sasso
>* Prende un sasso dal mucchio
Il sasso era un sasso. Rolando strinse finché gli vennero le lacrime agli occhi. Il gigante guardò bene.
gigante: Quella non vale. Quella viene da te.
[suono:pentola] [morte:m_cena]
## sfida.formaggio
>* Prende dalla tasca il «sasso» della mugnaia
Rolando mostrò al gigante una cosa bianca, tonda e fresca. Poi strinse. Fra le dita gli corse un rivolo, e un altro, e un altro.
gigante(sorpreso): Piange! Hai fatto piangere un sasso!
[-formaggio]
gigante: Prendilo. Prendilo, lo scudo. Ma tieni la mano lontana dal tavolo, per favore. È di famiglia.
[+scudo] [!scudo_formaggio]
## sfida.lascia
>* Ci ripensa
r: Oggi ho le mani stanche.
gigante: Capita. Il mucchio non scappa.
## arpa.ripara
[-capello] [!arpa] [suono:arpa]
Rolando tese il capello d'oro fra la prima corda e la terza. L'arpa trattenne il respiro. Poi provò una nota, piano, come chi rimette piede in una stanza.
Un'altra. Un'altra. E la casa si riempì di una musica che nessuno suonava.
gigante(contento): È lei. È lei! Come stai? Sei guarita?
Si asciugò gli occhi con la tovaglia, e le stoviglie caddero tutte. Non importò a nessuno.
gigante: Il coperchio non mi serve più. Prendilo tu, ospite. Quando ti serve un gigante, chiama il mio nome: vengo.
[+scudo] [!scudo_arpa] [!brom_amico]
## vino.gigante
gigante(contento): Per me? È piccolo. È gentile. Tutto d'un fiato?
[-vino]
Tutto d'un fiato. Per un uomo sarebbe stato il sonno di cent'anni. Per un gigante era un pisolino fino a sera.
[!gigante_dorme] [suono:tonfo]
La testa cadde sul tavolo. A Valverde pensarono a un tuono.
## scudo.usa
Lo scudo era largo quanto lui, e ogni volta che si avvicinava ci cadeva sopra il cucchiaio: tum.
gigante: Ti piace? Anche a me.
## scudo.dorme
Rolando tirò giù lo scudo dalla pentola senza fare rumore. Il gigante, nel sonno, cercò il coperchio con la mano. Trovò il tavolo e batté su quello, piano: tum, tum.
[+scudo] [!scudo_vino]
## scudo.spada
[suono:lama] [suono:pentola]
La spada tagliò la corda. La pentola cadde, la zuppa fece un'onda, e l'onda prese il gigante sui piedi.
gigante(triste): AHI! Ma perché? Bastava...
Rolando era già sulla porta, con lo scudo sulla schiena. Non sentì che cosa bastava.
[+scudo] [!scudo_spada] [vai:fucina]
## scudo.spada0
Rolando guardò la corda che teneva la pentola. Sotto la pentola c'erano i piedi nudi del gigante. Con un colpo si poteva fare. Che si potesse fare, però, non era tutto.
## gigante.spada
Rolando mise la mano sulla spada. Il gigante, contento di vederlo, si sporse per capire che cosa avesse in mano. Il pavimento scricchiolò. Era una mole che poteva fare male senza volerlo.
--
Rolando tirò fuori la spada. Il gigante si alzò per guardare meglio.
[suono:passo_gigante] [morte:m_piede]
## pentola.usa
Rolando si arrampicò fino all'orlo. Dentro bolliva una zuppa di rape, larga come uno stagno. Il bordo era unto, e i suoi stivali pure.
--
Si sporse per assaggiare.
[suono:tuffo] [morte:m_pentola]
## pietre.usa
Sassi bianchi, tondi, lisci. Avrebbero potuto essere formaggi, se i formaggi pesassero tanto.
## arpa.usa
Rolando sfiorò l'arpa. Lei si voltò verso il muro.
## arpa.usa2
L'arpa gli suonò due battute tutte per lui, e poi tornò al gigante.
## salita.pietre
Dietro la casa del gigante cominciava la salita. All'inizio c'erano tre pietre ritte, e su ogni pietra una figura consumata: uno scudo, una scarpa, una chiave.
Sotto, in lettere antiche: «Tre cose. Con due, si torna al villaggio in un sacco».
[!pietre_lette]
## salita.scudo
Rolando salì. Dopo cento passi, una grande ombra gli passò sopra, tornò indietro e si fermò. Non aveva niente con cui ripararsi.
[suono:drago] [morte:m_drago]
## salita.scarpe
Rolando salì, con lo scudo sulla schiena. Il drago passò, soffiò, e lo scudo tenne. Poi cominciò il vetro. Fece un passo avanti, e tre indietro, e poi molti.
[morte:m_ghiaccio]
## salita.chiave
Lo scudo tenne, le scarpe tennero. In cima c'era una porta d'argento, bellissima, chiusa. Rolando bussò. Fece notte. Bussò ancora.
[morte:m_porta]
## salita.rana
rana(arrabbiato): Senta, lei! Si va in salita! Il lago è in discesa!
Una promessa, anche fatta a una rana, si mantiene. Rolando si fermò al primo passo e tornò indietro.
## vecchio4.ciao
vecchio(pensoso): «È tuo, e lo usano sempre gli altri.» Non dirmelo. Ci sono quasi.
--
vecchio(triste): Dimmelo. No, aspetta. No, dimmelo.
--
vecchio: L'acqua lo sa. Lo ripete tutto il giorno, ma così in fretta.
## vecchio4.nome
> È il nome. Il suo è Anselmo.
[pausa]
Il fiume, sotto, abbassò la voce.
vecchio(sorpreso): Anselmo.
Lo disse piano, come si prova una scarpa vecchia ritrovata nell'armadio. Entrava ancora.
r: Lo manda a dire sua nipote, dal mulino. Dice che la aspettano.
E dopo settant'anni il vecchio si alzò in piedi.
vecchio(contento): Anselmo! E pensare che la domanda era così facile.
[!ponte_nome]
## vecchio4.via
> Ci pensi con calma.
vecchio: Ho tempo. È la cosa che ho di più.
--
> Torno a chiederglielo.
vecchio: Fallo. Mi fa bene avere qualcuno che aspetta me.
## pegno.dorme
[-tenaglie] [+spada] [suono:ferro]
Rolando rimise le tenaglie al loro chiodo e si riprese la spada.
nano: Si torna... rrr.
## pegno.dorme0
[-spada] [+tenaglie] [!tenaglie] [suono:ferro]
Il nano russava. Rolando staccò le tenaglie dal chiodo, e al loro posto appese la spada di suo padre. Un patto è un patto, anche con chi dorme.
## pegno.dorme1
Le tenaglie erano lì, e il nano dormiva. Ma qualcosa al loro posto bisognava lasciare. Qualcosa che dispiacesse perdere.
## sirene.capello
> Perla, mi daresti un tuo capello?
Perla ci pensò, ne scelse uno lungo e se lo tolse con un piccolo «ahi» che era già una canzone.
perla(contento): È per l'arpa di Brom? Le mie nonne ci sono tutte, su quell'arpa. Salutamele.
[+capello] [!capello]
## arpa.ripara2
[-capello] [!arpa] [suono:arpa]
Rolando tese il capello d'oro fra la prima corda e la terza. L'arpa trattenne il respiro. Poi provò una nota, piano, come chi rimette piede in una stanza.
Un'altra. Un'altra. E la casa si riempì di una musica che nessuno suonava.
gigante(sorpreso): Lo scudo ce l'avevi già. Non ti serviva più niente, da me.
r: No.
Il gigante ci pensò a lungo. Era un pensiero grande, e ci mise un po' ad attraversare la stanza.
gigante(contento): Ospite. Quando ti serve un gigante, chiama il mio nome: vengo.
[!brom_amico]
## gigante.dorme
Il gigante russava. A ogni respiro le tende uscivano dalla finestra.
--
A un gigante che dorme non si parla e non si mostra niente. Si cammina in punta di piedi.
## pietre.dorme
Il mucchio di sassi bianchi non serviva più a nessuno. Il gigante sognava, e in sogno vinceva.
`;
