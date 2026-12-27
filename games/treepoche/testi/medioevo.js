// 1326: Bice, e chi abita il castello quando le pietre sono ancora nuove.
export default `
## torre_m.entra
radm(contento): Una visita! Avvicinati. Più vicino. Rompi questo vetro, e ti farò cavaliere.
bice(pensoso): Cavaliere?
radm: Con un cavallo. Due cavalli!
bice: Ho giurato di no a voce alta. Lo giuro anche adesso, così è chiaro.
radm(arrabbiato): Leggi, almeno! Sul sigillo c'è la mia vittoria, e l'ha scritta quella pasticciona di suo pugno!
bice: «Di qui uscirai fra ottocento anni. Potere avrai, se chi abita il castello ti chiamerà signore».
radm(orgoglioso): Ottocento anni. Io so aspettare. Loro, vedrai, sapranno chiamare.
[!rad_m]
## radm.ciao
radm: Ancora tu. Hai portato un martello?
bice: No.
radm(triste): Peccato.
--
radm: Parla. Ho ottocento anni, ma non per tutti.
--
radm(sospetto): Sento odore di cavallo e di buone intenzioni. Sei tu.
## radm.vuoi
> Che cosa vuoi fare di questo castello?
radm: Tutto quello che avete lo perdete in sciocchezze. Mezz'ora per una minestra. Una mattina per un liuto. Io il vostro tempo lo userei BENE.
bice: Per fare che cosa?
radm(sospetto): Per averlo.
## radm.torre
> La torre com'è?
radm(arrabbiato): Umida! Stretta! E non è nemmeno mia! Io, che ho sempre avuto camere d'angolo, vivo in casa d'altri come un INQUILINO!
bice(pensoso): Vi pesa.
radm: Un mago senza un tetto suo è un uomo con un cappello.
[!vanita]
## radm.buio
> Stai bene, lì dentro?
radm: Che domanda. Sto MAGNIFICAMENTE. È buio, ecco. Dopo il tramonto. Molto.
bice: Hai paura del buio?
radm(imbarazzato): Io sono la paura del buio. Vattene.
[!buio_sai]
## radm.via
> Me ne vado.
radm: Sono io che ti congedo!
--
> Torno di guardia.
radm(orgoglioso): Va' pure. Io resto. È una scelta.
## radm.candela
bice: Tenete. C'è una feritoia sotto il vetro: ci passa.
radm(sorpreso): Una candela? Che cosa vuoi in cambio?
bice: Niente. È una candela.
radm(sospetto): È un trucco finissimo.
bice: Ditemi se fa fumo.
radm(imbarazzato): No. Non fa fumo.
[-candela !gent_m]
## firma.apre
bice: Ho un atto da farvi firmare.
radm(sospetto): Un atto. Che cosa dice?
bice(pensoso): (Non so mentire. Posso però scegliere quale verità.)
## firma1.bugia
> Dice che siete il più grande di tutti.
bice(imbarazzato): Dice che siete il più g… il più gr…
radm: Il più che cosa?
bice(triste): Non mi viene. Quando non è vero, mi si chiude la gola.
## firma1.brusca
> Dice che da oggi le spese sono vostre.
radm(arrabbiato): SPESE? Io non ho spese! Ho CONQUISTE! Porta via!
bice(pensoso): (Era vero. Ma l'ho detto male.)
## firma1.giusta
> Dice che la torre è vostra. Tutta.
radm(sorpreso): Mia?
bice: Da questa pietra a quella tegola. Così è scritto.
radm(sospetto): E perché mai me la dareste?
## firma2.bugia
> Perché vi vogliamo tutti bene.
bice(imbarazzato): Perché vi vogliamo tutti b… vi vogliamo tutti be…
radm: Stai belando?
bice: Quasi.
## firma2.brusca
> Perché non la vuole nessun altro.
radm(arrabbiato): Gli avanzi! Mi si danno gli AVANZI! Fuori!
bice(pensoso): (Vero anche questo. Riproviamo con più garbo.)
## firma2.giusta
> Perché siete l'unico che la abita.
radm(pensoso): Giusto. È giusto. In fondo, chi altro ne sarebbe degno?
radm: C'è una riga piccola. «Il padrone riceverà quel che gli spetta». E che cosa mi spetta?
## firma3.bugia
> Onori, feste e fuochi.
bice(imbarazzato): Onori, fe… feste e fu…
radm: Salute.
bice: Non ho starnutito. Non riesco a dirlo.
## firma3.brusca
> Il conto del tetto.
radm(arrabbiato): Il TETTO? Un mago non sa nemmeno di averlo, un tetto! Riprendi quella penna!
bice(pensoso): (Più che vero. Troppo.)
## firma3.giusta
> Quello che spetta a ogni padrone di un castello.
radm(orgoglioso): Ah! Come ai re! Dammi la penna. Guarda bene, perché una firma così la vedi una volta sola.
bice: Avete fatto tre riccioli.
radm: Quattro. Uno è interiore.
[-atto +attofirmato !firmato suono:firma]
## firma.lascia
> Torno più tardi.
radm: E lascia qui la penna! No? Come vuoi.
## baldo.ciao
baldo: Altolà! Chi va là? Ah, sei tu. Ti avevo vista, ma il regolamento dice di gridare.
--
baldo(sospetto): Tutto tranquillo. Troppo. Quel falco mi guarda.
## baldo.torre
> Perché tieni aperta la porta della torre?
baldo: È a scatto. Se la lascio, si chiude, e la chiave ce l'hai tu. Finisco il turno e poi la mollo.
## baldo.corda
> Mi presti la corda?
baldo: Quella della campana? Prendila. Tanto la campana non c'è ancora. La portano fra due anni.
bice: E la corda c'è già?
baldo(orgoglioso): Io sono uno che si prepara.
[+corda]
## baldo.berretto
> Dov'è il tuo berretto?
baldo(arrabbiato): Rubato! Il berretto di gala, con la piuma! Me lo aveva dato il conte in persona, il giorno prima di cadere nel fossato.
baldo: È stato il falco di Ghina. Ero lì che le dicevo buongiorno, e mi giro, e non c'è più. Da allora non le parlo.
bice: E prima le parlavi?
baldo(imbarazzato): Le dicevo buongiorno.
[!berretto_sai]
## baldo.mago
> Che cosa dici del mago?
baldo: Stanotte ha bussato. Tre colpi, una pausa, tre colpi. Gli ho risposto. Non è bello lasciare uno senza risposta.
## baldo.via
> Buona guardia.
baldo: Buona sempre!
--
> Torno più tardi.
baldo: Grida chi sei, quando arrivi.
## baldo.dopo
baldo(contento): Ghina dice che il berretto mi sta dritto. Nessuno mi aveva mai detto «dritto».
--
baldo(contento): Oggi ho detto buongiorno al falco. Mi ha risposto. A modo suo, ma ha risposto.
## baldo.rende
bice: Il tuo berretto.
baldo(felice): La piuma! C'è ancora la piuma! Dov'era? Nel nido del falco?
bice: Nella terza buca, a sinistra della garitta. L'aveva preso una gazza.
baldo(sorpreso): Allora il falco…
ghina(arrabbiato): Il falco si chiama Lampo. E sono tre mesi che aspetta delle scuse.
baldo(spaventato): Bice, che cosa le dico? Tu dici sempre la verità. Insegnami.
[-berretto !berretto_reso]
## scuse.regola
> Dille che il regolamento era chiaro.
baldo: Ghina, il regolamento, al punto quattro, parla di volatili sospetti…
ghina(arrabbiato): Buonasera, Baldo.
baldo(triste): Non ha funzionato.
bice: No.
## scuse.falco
> Dille che il falco ha una faccia colpevole.
baldo: Ghina, il falco però ha una faccia…
ghina(arrabbiato): Finisci la frase. Dai.
baldo(spaventato): …bellissima?
ghina(sospetto): Troppo tardi.
## scuse.vero
> Dille perché ti sei arrabbiato davvero.
baldo(imbarazzato): Ghina. Quel giorno ero salito a chiederti se venivi alla fiera. Con il berretto di gala. Poi il berretto non c'era più, e non avevo più il coraggio.
ghina(sorpreso): Per tre mesi mi hai dato della ladra perché ti mancava il CORAGGIO?
baldo(triste): Sì.
ghina(pensoso): Lampo, che dici?
ghina(contento): Dice che la fiera è sabato. E che il berretto ti sta dritto.
baldo(felice): Dritto!
[!pace]
## scuse.dopo
> Pensaci ancora un momento.
baldo: Ci penso. Sto pensando. Non andare lontano.
## scuse.riprova
baldo(spaventato): Allora? Che cosa le dico?
## ghina.ciao
ghina: Piano. Lampo sta decidendo se gli piaci.
--
ghina: Lampo dice che sei passabile.
## ghina.falco
> È stato il falco a prendere il berretto?
ghina(arrabbiato): Lampo prende lepri. Che cosa se ne fa di un berretto? Ha la testa piccola.
## ghina.gazza
> Hai visto qualcuno rubare qualcosa, quassù?
ghina(pensoso): C'è una gazza che gira. Si porta via tutto quello che luccica o che ha una piuma. Il nido ce l'ha in una buca del muro, ma le buche sono quaranta, e lei becca.
[!gazza_sai]
## ghina.baldo
> Che cosa pensi di Baldo?
ghina(sospetto): Ha urlato «ladra» a un uccello maschio. Ecco che cosa penso.
ghina(imbarazzato): Peccato. Diceva buongiorno in un modo tutto suo.
## ghina.via
> Saluta Lampo.
ghina: Lo ha già fatto lui.
--
> Vado.
ghina: Senza movimenti bruschi.
## ghina.dopo
ghina(contento): Sabato fiera. Baldo ha chiesto a Lampo se può venire. A LAMPO. Mi piace.
--
ghina(felice): Gli sto insegnando a fischiare. È negato. Continuiamo.
## buche.tante
bice: Buche nel muro, per le travi. Ce ne sono quaranta, e una becca. Non le provo tutte.
--
bice: Dovrei sapere quale. Ho dieci dita e ci tengo.
## buche.becca
bice: Terza buca a sinistra della garitta. Infilo la mano, e…
[suono:gazza]
bice(spaventato): AHI. C'è una gazza. È in casa e non riceve.
[!gazza_becca]
## buche.guanti
bice: Con questi guanti arancioni, mi becchi pure.
[suono:gazza]
bice(orgoglioso): Preso! Un berretto, con la piuma. Ti lascio il bottone, gazza. Hai combattuto bene.
[+berretto]
## buche.vuota
bice: Qui abita una gazza. Le ho già tolto il berretto: il resto se lo tenga.
## oretta.ciao
oretta: Non toccare niente. Se tocchi, mescoli. Se mescoli, sei assunta.
--
oretta: Entra, ma con le mani in tasca.
## oretta.cucina
> Che cosa cucini?
oretta(triste): Minestra. Di che cosa sa? Di minestra. È buona, è calda, e non succede niente.
bice: A me piace.
oretta: Vedi? «Piace». Io voglio che qualcuno si ALZI IN PIEDI. Mi manca una cosa, e non so che cos'è. Pizzica. L'ho sognata.
[!pizzica]
## oretta.cotogne
> Che cosa sono quei frutti gialli?
oretta: Cotogne. Crude sono pietre, cotte sono un regalo. Ma sono contate: servono per la torta della contessa. Una la do solo a chi mi cambia la vita.
[!cotogne_sai]
## oretta.muro
> Che cosa c'è dietro quel muro?
oretta: La cappa della sala. La mia e quella salgono insieme, spalla a spalla, con quattro mattoni in mezzo. Quando di là c'è festa, di qua sento le canzoni.
[!muro_sai]
## oretta.altra
> Mi dai un'altra cotogna?
oretta: Che ne hai fatto di quella di prima?
bice: L'ha mangiata la capra.
oretta(contento): Allora è di quelle buone. Tieni.
[+cotogna]
## oretta.via
> Ti lascio lavorare.
oretta: Brava. Mani in tasca fino alla porta.
--
> Vado.
oretta: Chiudi, che si fredda.
## oretta.pepe
oretta(sospetto): Che cos'è questa carta piccola? Si strappa? C'è della polvere.
[suono:starnuto]
oretta(sorpreso): PIZZICA!
bice(spaventato): Oretta? Sei viva?
oretta(felice): È LEI! È quella del sogno! Tutta la vita ho cucinato con le finestre chiuse, e tu mi porti… quante ne hai?
bice: Diciannove bustine.
oretta(felice): Allora ho diciannove idee. Prendi una cotogna. Prendi la più bella. Prendi anche il mestolo! No, il mestolo no.
[-pepe +cotogna !pepe]
## muro.perche
bice: Quattro mattoni fra due cappe. Non ho motivo di fare del male a un muro.
## muro.mani
bice: Di qua dal muro c'è la cappa della sala. Da lì passerebbe Eufemia. Con le mani però mi faccio male io e non lui.
## muro.mazza
bice: Oretta, copri la minestra.
oretta(spaventato): Perché?
[suono:crollo]
oretta(arrabbiato): PERCHÉ!
bice: Ho unito le due cappe. Adesso tira.
oretta(pensoso): Tira davvero. Il fumo se ne va! Ventidue anni che piango sulle cipolle, e non erano le cipolle.
[!varco]
## muro.fatto
bice: Dal buco si sente un'aria che brontola. Direi che è Eufemia.
## anselmo.ciao
anselmo: Piano, per carità. Sto facendo una A.
--
anselmo: Chi è? Ah. Fammi finire la riga. Ecco. Quasi. Dimmi.
## anselmo.cronaca
> Che cosa scrivi nella cronaca?
anselmo(orgoglioso): Tutto quello che accade a Pietralta. Per esempio, la cattura del mago: «E una persona coraggiosa aprì la porta della torre, e sfidò il mago, e poi richiuse».
bice(sorpreso): Una persona? Ero io! Ci sono i nomi di tutti gli altri!
anselmo(imbarazzato): Il tuo comincia per B.
[!senza_nome]
## anselmo.b
> Che cosa hanno le B che non va?
anselmo(triste): Le B grandi mi vengono male. Due pance: una mi esce grassa e l'altra si offende. In quarant'anni non ne ho scritta una.
bice: E Baldo?
anselmo: «La guardia».
bice: E Bologna?
anselmo(imbarazzato): «Quella città con i portici».
[!lettera_b]
## anselmo.candela
> Posso prendere una candela?
anselmo: Prendila dal mazzo. Sono candele lente: durano, come me.
[!candela_ok]
## anselmo.contessa
> La contessa legge la cronaca?
anselmo: Legge i numeri delle pagine. Dice che almeno quelli tornano.
## anselmo.via
> Vi lascio alla vostra A.
anselmo(contento): È una bella A, vero?
--
> Vado.
anselmo: Non sbattere la porta, che ho l'inchiostro fresco.
## anselmo.maschera
bice: Frate Anselmo, si appoggia qui sopra e si segue il bordo.
anselmo(sorpreso): Che materia è? Non è legno, non è osso. E dentro c'è…
anselmo(felice): Una B! Due pance uguali! Guarda! B! B! BICE!
anselmo: «Bice di Pietralta, scudiera, aprì la porta della torre e sfidò il mago». Ti metto anche in figura. Come ce l'hai, il naso?
bice: Normale.
anselmo(pensoso): Non ne sono capace. Te ne faccio uno interessante.
[-mascherina !nome]
## anselmo.modulo_no
bice: Mi copiate questo in bella? È un atto di proprietà.
anselmo(pensoso): Che carta liscia. E che brutte lettere, tutte uguali. Lo ricopio volentieri: «Beneficiario…»
anselmo(spaventato): Comincia con una B. Grande. No. Mi dispiace. No.
[!modulo_b]
## anselmo.modulo
anselmo: Un atto di proprietà! «Beneficiario»… guarda che B. «Radamante, mago, riceve la torre, e quel che gli spetta». Chi te lo ha dettato, uno del mestiere?
bice: Uno che fa le assemblee.
anselmo: Non so che cosa sia, ma scrive chiaro. Ecco: in bella, con una riga grande e una piccola. Le cose importanti stanno sempre nella piccola.
[-modulo +atto]
## adelasia.ciao
adelasia: Se sono buone notizie, siediti. Se sono spese, resta in piedi.
--
adelasia: Parla, scudiera. Sto sommando, ma ascolto.
## adelasia.conti
> Che cosa scrivete, contessa?
adelasia: Il libro dei conti. Mio marito diceva che è una lettura noiosa. È caduto nel fossato perché non aveva letto la riga «parapetto, da rifare».
bice(imbarazzato): Mi dispiace.
adelasia: Anche a me. Era una riga chiarissima.
[!libro_conti]
## adelasia.mago
> Che cosa farete del mago?
adelasia: Niente. Mangia poco e non chiede la mancia. Ma la torre perde dal tetto, e il tetto è mio, e chi ci vive dentro è lui. Questo mi disturba più della magia.
## adelasia.cavaliere
> Quando sarò cavaliere?
adelasia: Quando avrai un nome nella cronaca. Non ho voglia di armare «una persona coraggiosa».
[!cavaliere_sai]
## adelasia.nome
> C'è il mio nome nella cronaca!
adelasia(contento): L'ho visto. E ho visto il naso. Alla prossima festa ti faccio cavaliere. Il naso resta tuo, l'altro resta ad Anselmo.
## adelasia.invito
> Radamante dice che nessuno l'ha mai invitato a pagare.
adelasia(sospetto): Ah, dice così?
adelasia: «La contessa Adelasia invita il signor Radamante a saldare, senza fretta, ma prima di sera». Baldo! Portaglielo e riportamelo.
baldo: Fatto, contessa. Ha detto: «DOPO».
adelasia: Scrivilo sul retro, Baldo. Le parole dette ai creditori non si buttano mai.
[+invito]
## adelasia.via
> Vi lascio ai conti.
adelasia: Cammina piano, che consumi il tappeto.
--
> Con permesso, contessa.
adelasia: Concesso. È gratis.
## adelasia.atto
bice: Contessa, la torre non è più vostra. È di Radamante. Ha firmato.
adelasia(sorpreso): Il tetto?
bice: Suo.
adelasia: Le finestre? L'umido? Le scale?
bice: Tutto suo.
adelasia(felice): Scudiera, in vent'anni nessuno mi ha fatto un regalo così. Apro subito una colonna: «Torre. Deve». Tetto, tegole quaranta. Lume delle scale. Paglia. E chi verrà dopo di me continuerà la colonna, lo scrivo in cima, in grande.
adelasia: L'atto lo cucio qui, a pagina uno. Le cose cucite non si perdono.
[-attofirmato !conto_aperto]
## folco.ciao
folco(orgoglioso): Silenzio! Sto per avere un'idea.
folco(triste): È passata.
--
folco: Bice! Ascolta: «O luna, o luna, o…» Mi manca una parola.
bice: Luna?
folco: Ce l'ho già messa due volte.
## folco.liuto
> Perché lasci il liuto sul pozzo?
folco: Per l'eco! Ci guadagna in malinconia.
bice: È bagnato.
folco(orgoglioso): È commosso.
[!liuto_pozzo]
## folco.canzone
> Canti qualcosa su di me?
folco: Volentieri. «C'era una persona coraggiosa…»
bice(arrabbiato): Anche tu?
folco: È quello che dice la cronaca. Io mi documento.
## folco.nome
> Adesso il mio nome nella cronaca c'è.
folco(felice): Bice! Fa rima con felice, radice, pernice! Ho lavoro per un anno!
## folco.via
> Buona ispirazione.
folco: Aspetta! Era quasi… no. Va' pure.
--
> Vado.
folco: Se trovi una rima con «pozzo», gridala.
## folco.custodia
bice: È per il tuo liuto.
folco(spaventato): Un sacco nero. A forma di liuto. È un SUDARIO!
bice: È una custodia. Lo tiene asciutto.
folco(triste): Lo so come vanno queste cose. Prima il sacco, poi la buca. Povero vecchio mio!
## sacco.asciutto
> Se resta sul pozzo, fra poco è un pane.
folco(sorpreso): Un pane?
bice: Gonfio. Con le corde. Non suona più.
folco(pensoso): Come lo sai?
bice: Me l'ha detto uno che l'ha visto. In un mobile di vetro.
folco(spaventato): Lo mettono sotto VETRO? Allora meglio il sacco. Vieni, vecchio mio. Al buio, all'asciutto, a riposare. Questa la scrivo.
[-custodia !liuto]
## sacco.regalo
> È un regalo. Si prende e basta.
folco: I regali neri portano male.
bice(pensoso): (Devo dirgli che cosa succede al liuto.)
## sacco.ordine
> È un ordine.
folco(orgoglioso): Gli artisti non prendono ordini. Prendono freddo.
## sacco.via
> Lasciamo stare, per ora.
folco: Grazie. Lui e io abbiamo bisogno di stare soli.
## folco.dopo
folco(contento): Dorme nel suo sacco. Si apre con dei dentini di metallo che fanno «zzzip». È la nota più bella che ho.
--
folco: «Bice, Bice, sulla pendice…» Che cos'è una pendice?
bice: Una salita.
folco: Allora è perfetto. Ne hai fatte.
## capra.ciao
capra: Beee.
--
capra: Beee.
--
capra(sospetto): Beee?
## aiuola.capra
bice: Un buco, i semi, la terra. Cresci, cotogno.
capra(contento): Beee.
bice(sorpreso): No. NO!
[suono:mastica]
bice(triste): Ha scavato e ha mangiato tutto. Anselmo ha già preso la penna.
bice(pensoso): Mi serve qualcosa di alto, di ferro, che lasci passare il sole e non le capre.
[-semi !piantato]
## aiuola.gabbia
bice: Un cesto di ferro, aperto sopra e chiuso ai lati. Lo pianto bene nella terra.
capra(sospetto): Beee.
bice(orgoglioso): Adesso ne parliamo.
[-gabbia !gabbia]
## aiuola.albero
bice: Un buco dentro la gabbia. I semi. La terra. Ti giuro che nessuno ti mangerà.
capra(arrabbiato): Beee!
[suono:campanella]
bice(felice): Ha provato di qua, ha provato di là, e si è seduta. Come al ponte. Questa volta passo io.
[-semi !albero]
## aiuola.vuota
bice: Bella terra. Ci starebbe bene un albero.
--
bice: La capra la tiene d'occhio. Tutto quello che cresce qui è suo.
## aiuola.pronta
bice: La gabbia c'è. Mancano i semi.
## aiuola.fatto
bice: Dentro la gabbia c'è un germoglio. Gli faccio la guardia anche da lontano.
## unisci.semi
bice: Un colpo solo. In due.
bice(orgoglioso): Dentro ci sono i semi. La polpa la prende la capra, così sta buona.
[-cotogna +semi !semi_presi]
## cripta.buio
bice: Buio. Non un buio qualunque: buio da cantina, con dentro delle cose.
--
bice: Mi servirebbe un lume. Ah. Ce l'ho.
## cripta.lume
bice: Lume di Eufemia, fatti vedere.
bice: Botti. Una mazza da muratore. E un topo che mi guarda come se avessi aperto la porta del bagno.
[!cantina_luce]
## mazza.prendi
bice: L'hanno lasciata i muratori. Pesa quanto me. Andremo d'accordo.
[+mazza]
## candela.prendi
bice: Ne prendo una. Frate Anselmo non se ne accorge: conta solo le A.
bice(imbarazzato): No. Glielo chiedo prima.
## candela.ok
bice: Una candela lenta. Grazie, frate Anselmo.
[+candela]
`;
