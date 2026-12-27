// 2126: Nives, e il condominio Pietralta la sera dell'assemblea.
export default `
## torre_f.entra
radf(contento): Buonasera, custode. La stavo aspettando. Si pulisca pure i piedi.
nives(sospetto): Li pulisco dove è pulito.
radf(orgoglioso): Stasera scade il mio contratto col vetro. E scendo. Un po' di potere, un po' di ordine. Tutti contenti.
nives: Contenti di che cosa?
radf: Ho chiesto a ognuno che cosa gli manca. Dalla cappa della cucina, con garbo. Nessuno glielo aveva mai chiesto. Nemmeno lei.
nives(pensoso): No. Io chiedo se hanno chiuso il gas.
radf(contento): In cambio, una parola sola. «Signore». Punto sette, verso le nove.
[!rad_f]
## radf.ciao
radf: Custode. La luce delle scale trema. Quando sarò signore, non tremerà che la gente.
--
radf(orgoglioso): Guardi pure. Si guarda, non si tocca. Ancora per poco.
--
radf: Un'altra visita. Comincio a essere di casa.
## radf.promesse
> Che cosa ha promesso agli altri?
radf(contento): Alla signora Ersilia un coniglio. Alla cuoca una torta. Al professore una testimonianza. Al musicista un liuto. E a quello del camminamento, che la sua vicina avrà torto.
nives: E gliele darà, queste cose?
radf(sorpreso): Le ho PROMESSE. Che c'entra darle?
[!promesse_f]
## radf.signora
> Perché la signora Ghini non vota per lei?
radf(arrabbiato): Perché il suo vicino vota sì! Le ho offerto la LUNA! Ha chiesto se il Bardi era d'accordo.
## radf.solo
> E quando avrà il castello, con chi ci parlerà?
radf(sospetto): Con… chiunque. Saranno obbligati a rispondere.
nives: Non è la stessa cosa.
radf(imbarazzato): Lo so. Lo so benissimo. Vada.
## radf.via
> Vado. Ho l'assemblea.
radf(contento): Anch'io.
--
> Chiudo la porta, che c'è corrente.
radf: Grazie. No! Niente «grazie». Non l'ho detto.
## radf.torta
nives: Torta di Pietralta. L'ho passata sotto il vetro col piatto. Il piatto lo rivoglio.
radf(sospetto): È avvelenata?
nives: È avanzata.
radf(sorpreso): C'è il pepe. C'è… erano le mie prime sere, lì dentro, e dalla cucina saliva questo odore. Non me ne ha portata nessuno.
nives: Eh. Adesso sì.
radf(imbarazzato): Il piatto glielo lavo.
[-torta !gent_f]
## mura_f.chiusa
nives: La serratura è più vecchia del condominio. La chiave non è mai stata in portineria. È segnato: «mancante».
--
nives: Ho provato con il cacciavite nel novantotto. Ha vinto lei.
## mura_f.apre
nives: Ha ottocento anni e sembra di ieri. Una goccia d'olio e via.
[suono:serratura]
nives(contento): Aperta. Cancello «mancante» dal registro.
[!torre_f]
## sforza.ciao
sforza: Custode, siamo in ritardo di quattro minuti sull'anticipo.
--
sforza: Dica. Ma per punti.
## sforza.ordine
> Che cosa c'è all'ordine del giorno?
sforza(orgoglioso): Uno: caldaia. Due: caldaia, replica. Tre: biciclette. Quattro, cinque e sei: la capra. Sette: riapertura della torre e nomina di un signore. Otto: varie.
nives(sospetto): Il sette non le pare strano?
sforza: Mi pare breve.
## sforza.torre
> Di chi è la torre?
sforza(triste): Di nessuno. Centoquaranta millesimi: «proprietario ignoto». Non paga il tetto, non paga le scale. Il mio bisnonno Walter ne parlò fino all'ultimo.
nives: Quindi, se avesse un padrone…
sforza(felice): Se avesse un padrone pagherebbe! Dal primo giorno! Con gli INTERESSI!
[!senza_padrone]
## sforza.modulo
> Come si fa a dare un padrone alla torre?
sforza: Con il modulo di proprietà. Eccolo. Va ricopiato in bella nel secolo giusto… cioè, volevo dire, nello spazio giusto. E firmato dal beneficiario, di sua volontà.
nives: Il secolo giusto va benissimo.
[+modulo !modulo_sai]
## sforza.votivia
> Come siamo messi con i voti?
[suono:penna]
nives(pensoso): (Faccio il conto anch'io, sul dorso della mano.)
## sforza.conta0
sforza: Contro il punto sette, fin qui, centosessanta millesimi. Ne servono cinquecentouno.
## sforza.conta1
sforza: I contrari aumentano, ma non sono ancora cinquecentouno. Io non posso dire chi manca. Posso guardare in una direzione, se crede.
nives: Quale?
sforza: Verso chi si lamenta.
## sforza.conta2
sforza: I contrari hanno superato i cinquecentouno. Matematicamente è una bellissima serata.
## sforza.comincia
> Ragioniere, cominciamo.
sforza: Si suona la campanella? Si suona.
[suono:campanella]
## sforza.mancano
nives(pensoso): No. Un momento. Contro non siamo ancora in cinquecentouno. Se si vota adesso, si perde.
sforza: Allora attendo. Attendere è il mio punto forte.
[!voti_pochi]
## sforza.via
> La lascio ai suoi punti.
sforza: Quattro virgola cinque: la custode se ne va.
--
> A dopo.
sforza: Alle ventuno e zero zero. E zero.
## sforza.quaderno
sforza(sorpreso): Che cosa… «Torre. Deve». Milletrecentoventisei. E poi, e poi, e poi… senza un buco. SENZA UN BUCO!
nives: Mi fa la somma?
sforza(felice): Se le faccio la SOMMA? Custode, è il mio compleanno?
[suono:penna]
sforza(orgoglioso): Ecco il conto. Con le marche. L'atto è cucito a pagina uno. Questo Radamante deve al condominio più di quanto vale il condominio.
nives: Bene. Quando è pronto, cominciamo l'assemblea.
[-quaderno +conto !conto_fatto]
## ersilia.ciao
ersilia: Entri, Nives. Pulisca i piedi. No, meglio.
--
ersilia: Eccola. Si sieda, ma non sulla poltrona di Astolfo.
--
ersilia: Dica. Ma corta. Ho centosette anni e un programma alle otto.
## ersilia.voto
> Lei stasera come vota?
ersilia(triste): Per quel signore della cappa. Mi ridà Astolfo. Il coniglio. Mi è caduto nel pozzo a sette anni, e tutti a dirmi che ne compravano un altro. Lui no. Lui ha detto «quello».
nives: È passato un secolo.
ersilia(arrabbiato): Per lei, forse.
[!ersilia_vuole]
## ersilia.voto2
> Lei stasera come vota?
ersilia(contento): Contro. Che cosa vuole che mi prometta, uno così? Io il nonno di Astolfo ce l'ho. Era tutto quello che volevo, a sette anni. Dopo, è stata tutta discesa.
## ersilia.medaglie
> Com'era fatto, Astolfo?
ersilia: Orecchie lunghe, panciotto, tre medaglie di latta. Se ne tiri su uno, lo riconosci subito: è quello che brilla.
[!medaglie_sai]
## ersilia.quaderni
> Signora, sono la signora con le chiavi.
ersilia(sorpreso): Finalmente. Sa da quanto la aspetto? Avevo sette anni. Un signore con la giacca blu mi ha detto: «Finché non viene una signora con le chiavi». Ne sono passate undici, di custodi. Nessuna che lo chiedesse.
nives: L'ha tenuto davvero?
ersilia(orgoglioso): Tutti gli anni. In stampatello. Mia madre diceva che ero fissata. Poi il museo si è salvato, e ha smesso di dirlo. Tenga: il libro, e l'ultimo quaderno. Gli altri novantanove sono sulla mensola.
[+quaderno]
## ersilia.storia
> Che cosa si ricorda del museo?
ersilia: Una guida che raccontava bugie bellissime. Una volta me ne disse una vera. È l'unica che ricordo.
## ersilia.via
> La lascio riposare.
ersilia: Riposo da quando sono andata in pensione. Adesso sono stanca.
--
> Buonasera, signora.
ersilia: Chiuda piano. Non per me: per il coniglio.
## ersilia.via0
> La lascio riposare.
ersilia: Riposare? Alla mia età si perde tempo solo dormendo.
--
> Buonasera, signora.
ersilia: Chiuda piano.
## rota.ciao
rota: Un attimo. Sto confutando un collega. È morto, ma insiste.
--
rota: Venga, venga. Sposti pure il Quattrocento da quella sedia.
## rota.voto
> Lei stasera come vota?
rota(imbarazzato): Per il mago. Vede, io da trent'anni sostengo che la torre fu difesa da una scudiera. Una donna. Ma la cronaca dice solo «una persona coraggiosa». I colleghi ridono. Lui c'era. Ha promesso di testimoniare.
[!rota_vuole]
## rota.voto2
> Lei stasera come vota?
rota(orgoglioso): Contro! Che cosa può raccontarmi, lui, che non dica già la cronaca? «Bice di Pietralta, scudiera». Con figura! Il naso è discutibile, ma è un naso di grande importanza.
## rota.cronaca
> Perché la cronaca non fa il nome?
rota(pensoso): Ho una teoria. In quattrocento pagine di frate Anselmo non c'è una sola B maiuscola. Neanche una. Come se ne avesse paura. E se il nome cominciasse per B?
[!lettera_b]
## rota.servi
> Che cosa sa della mia famiglia?
rota: I Servi? Stavano qui già nel Trecento. Il cognome viene da «servizio». Di chi, non è scritto.
## rota.scudieri
> Che cosa sa della mia famiglia?
rota(contento): Gli Scudieri? Ma lo sa anche lei! Discendono da Bice. Si dice che giurassero spesso.
nives(pensoso): (Ieri mi chiamavo Servi. Scudieri mi piace di più.)
## rota.via
> La lascio al suo collega.
rota: Mi raccomando, non gli dia ragione.
--
> Buona ricerca.
rota: Ricerca, sì. Trovare è un'altra cosa.
## dalia.ciao
dalia: Attenta che scotta. Tutto. Anche io.
--
dalia: Nives! Assaggia. Che cosa manca?
nives: Niente.
dalia(triste): Lo so. È quello il problema.
## dalia.voto
> Lei stasera come vota?
dalia(imbarazzato): Per lui. Mi ridà la torta di Pietralta. Nella mia famiglia se ne parla da sempre. Ho la ricetta, ho tutto. Ma ci vogliono le cotogne del cortile, e nel cortile ci sono le biciclette.
[!torta_sai]
## dalia.voto2
> Lei stasera come vota?
dalia(felice): Contro! Io la torta ce l'ho, l'ho fatta con le mie mani. E uno che promette dolci dalla cappa del camino, scusami, non è un signore. È un vicino.
## dalia.fiamma
> Posso accendere un fuoco nel vecchio camino?
dalia: Per me sì. Ma è fiamma libera: regolamento, articolo undici. Ci vogliono due firme di condomini. Ecco il foglio. Una non può essere la mia: abito troppo vicino all'incendio.
[+permesso !permesso_sai]
## dalia.via
> Vado.
dalia: Prendi un biscotto. Prendine due, sono piccoli.
--
> Ti lascio cucinare.
dalia: Se senti odore di bruciato, non è niente.
## dalia.cotogne
dalia(sorpreso): Queste sono del cotogno del cortile. Come sono gialle. Non le coglie mai nessuno, perché l'assemblea non ha ancora deciso di chi sono.
nives: Decido io. Impasta.
dalia(felice): Burro. Farina. Il pepe di famiglia, macinato adesso. E adesso ALZATI IN PIEDI, che è pronta.
nives: Sono in piedi.
dalia(orgoglioso): Vedi che funziona?
[-cotogne +torta !torta_data]
## leone.ciao
leone: Senti questa. No, aspetta. Sentine un'altra.
--
leone(orgoglioso): Benvenuta nel mio studio. È una cantina, ma con le idee.
## leone.voto
> Lei stasera come vota?
leone(triste): Per il mago. Quel liuto là, nella teca, è del mio antenato Folco. L'ha lasciato sull'orlo del pozzo, ha preso umido, e adesso è un pane con le corde. Il mago dice che lo fa suonare.
[!liuto_sai]
## leone.voto2
> Lei stasera come vota?
leone(felice): Contro. Ho il liuto di Folco, ho la voce, ho stasera libera. A che cosa mi serve un signore? Mi serve un batterista.
## leone.cassa
> Quella cassa funziona?
leone: Ha funzionato una volta, a Capodanno. Adesso è solo pesante. Se ti serve un pezzo, smonta pure. Dentro ha una calamita che tira giù i quadri.
[!cassa_ok]
## leone.custodia
> Quella custodia ti serve?
leone: È di quando avevo la chitarra. L'ho venduta per comprare la cassa. Lascia stare. Prendila: è morbida, si arrotola, e dentro non è mai entrata una goccia.
[+custodia]
## leone.zio
> È vero che in famiglia ci fu una guida del museo?
leone: Lo zio Tommaso! Mio trisnonno era suo fratello. Raccontava di avere parlato con un mago. In famiglia si dice «grande come una bugia di Tommaso».
nives(contento): Glielo riferirò.
## leone.via
> Ti lascio provare.
leone: Provo da vent'anni. Stasera forse riesco.
--
> Non troppo forte, eh.
leone: Forte? Io? Mai dopo le dieci. Quasi mai.
## guelfo.ciao
guelfo: Altolà! Chi va là? Ah, è lei. È una cosa di famiglia, non ci faccia caso.
--
guelfo: Sottovoce. Di là dal muro ascolta.
## guelfo.voto
> Lei stasera come vota?
guelfo(arrabbiato): Sì al mago! Perché la Ghini vota no. Se vota no lei, una ragione per il sì ci sarà.
nives: E se lei votasse sì?
guelfo: Allora sarebbe una trappola.
[!guelfo_vuole]
## guelfo.muro
> Da quanto c'è questo muro?
guelfo: Prima un nastro, poi una siepe, poi il muro. Tutto per un berretto. La storia la sanno tutti: il falco dei Ghini lo rubò al mio antenato. Se solo gli avessero reso il berretto quella settimana…
[!lite_sai]
## guelfo.via
> Buona serata.
guelfo: Buona di qua, sì.
--
> La lascio al suo muro.
guelfo: Metà. L'altra metà è sua.
## guelfo.dopo
guelfo(felice): Venga, venga, c'è posto! Mia moglie ha fatto i ravioli. Stasera votiamo contro. Quel tale voleva farci litigare: ci siamo messi a ridere.
--
guelfo(contento): Il berretto lo porto a tavola. È una tradizione. Dritto, sempre dritto.
## ines.ciao
ines: Parli piano, che quello di là si impiccia.
--
ines: Dica. È venuta da me prima che da lui, vero?
## ines.voto
> Lei stasera come vota?
ines(orgoglioso): Contro il mago. Sempre. Il Bardi vota sì.
nives: Per una volta avete la stessa cosa in mente, girata.
ines(sospetto): Non lo dica nemmeno per scherzo.
## ines.berretto
> Che cosa successe davvero, con quel berretto?
ines: Una gazza. In casa nostra lo si è sempre detto: fu una gazza. Ma ai Bardi nessuno lo poté mai provare, perché il berretto saltò fuori sei secoli dopo.
[!gazza_sai]
## ines.via
> Arrivederla.
ines: Passi di qua, che è più corto. E non da lui.
--
> Buona serata.
ines: Dipende dal vento e dal Bardi.
## ines.dopo
ines(contento): Mangia con noi? No? Allora le metto via un piatto. Il falco non conta, mangia per conto suo.
--
ines(felice): Contro, contro, tutti e due contro. È bellissimo votare uguale. Lo facciamo da ottocento anni.
## firma.leone
leone: Una firma? Un autografo! A chi lo dedico?
nives: Al regolamento.
[!firma_leone]
## firma.ersilia
ersilia: Un fuoco vero? Firmo. Alla mia età si firma tutto quello che scalda.
[!firma_ersilia]
## firma.rota
rota: «Fiamma libera». Che bella espressione. Trecentesca. Firmo, con una nota a piè di pagina.
[!firma_rota]
## firma.sforza
sforza: Articolo undici, comma due. Tutto regolare. Firmo due volte, ma vale una.
[!firma_sforza]
## firma.guelfo
guelfo: Firmo!
ines(arrabbiato): Se firma lui, io lo cancello!
nives: Lasciamo stare. Chiedo a qualcun altro.
## firma.ines
ines: Ha già firmato il Bardi?
nives: No.
ines: Lo dice per farmi firmare. Non firmo.
## firma.guelfo2
guelfo(contento): Firmiamo in due con una penna sola! No, vale una. Bene, la metto io.
[!firma_guelfo]
## firma.dalia
dalia: La mia non vale, abito troppo vicino. Prova con Leone, o con la signora Ersilia. O con chi trovi sveglio.
## firma.gia
nives: Ha già firmato.
## fiamma.no
nives: Il vecchio camino, dietro il fornello. Ci vuole fuoco vero. E per il fuoco vero ci vuole il permesso.
## fiamma.poche
nives: Servono due firme, e non sono ancora due. Io le regole le faccio rispettare anche a me.
## fiamma.accende
nives: Due firme. Un fiammifero.
[suono:fuoco]
dalia(sorpreso): Che bel fuoco. Perché brontola?
nives: È fatta così.
[-permesso !fiamma]
## cassa.no
nives: Non smonto la roba degli altri senza chiedere. Smonto tutto il resto.
## cassa.mani
nives: Quattro viti. Con le unghie no.
## cassa.smonta
nives: Quattro viti. Una, due, tre, e questa che gira a vuoto, come sempre.
[suono:vite]
nives(contento): Una calamita grossa come un pane. Si è già presa le mie chiavi.
[+calamita]
## cassa.vuota
nives: Senza calamita. Adesso è una scatola con una retina.
## portaombrelli.prendi
nives: Portaombrelli. Ferro battuto, alto, tutto buchi. Nessuno ci lascia un ombrello dal duemilaottantotto, e infatti non è di nessuno. È segnato.
[+gabbia]
## pozzo_f.vuole
nives: In fondo qualcosa luccica. È secco, ma sono dodici metri. Ci vuole una corda, e in fondo alla corda qualcosa che prenda.
[!luccica]
## pozzo_f.corda
nives: La corda arriva. Ma non ha mani.
[!luccica]
## pozzo_f.calamita
nives: Se la butto, resta giù anche lei. Prima la lego.
## pozzo_f.pesca
nives: Giù. Ancora. Ancora…
[suono:campanella]
nives(sorpreso): Preso qualcosa. È un coniglio di pezza. Ha cent'anni di polvere e tre medaglie di latta. E ha un'aria offesa.
[-gancio +coniglio]
## pozzo_f.fatto
nives: Adesso in fondo non luccica più niente.
## unisci.gancio
nives: Un nodo da custode. Non si scioglie, si taglia.
[-corda -calamita +gancio]
## cotogno.cogli
nives: Il cotogno del cortile. Ne colgo quattro. Se qualcuno dice qualcosa, è manutenzione.
[+cotogne]
## cotogno.basta
nives: Quattro bastano. Le altre sono per bellezza.
## sforza.gelo
nives: Fermo, con la penna a mezz'aria. Non l'ho mai visto così rilassato.
## radf.obi
radf(orgoglioso): Tre obiezioni, custode. Non è mia, non mi hanno invitato, non mi hanno sollecitato. Prove, o silenzio.
--
radf(contento): Ancora niente? Il minuto è lungo. L'ho rubato bene.
`;
