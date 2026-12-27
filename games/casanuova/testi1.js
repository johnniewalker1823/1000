// Il testo, giorni 1-3. {a|b}: a se chi gioca è Marta (e l'altro genitore è Davide), b se è Davide. %A nome dell'altro, %I il proprio, %m come Bice chiama chi gioca, %p l'altro.
// ## brano · @stanza effetti · [cond] riga · chi(espr): battuta · > scelta {effetti} [cond] … --- · => brano [cond] · *comando
export default `
## g1.mattina
@ingresso luce:giorno chi:bice@ingresso chi:altro@ingresso chi:io@ingresso suono:porta
Sabato 3 ottobre. Il camion se n’è andato alle nove e un quarto. Le scatole sono dappertutto, tranne che nelle stanze scritte sopra.
altro(sorride): {Undici metri e ottanta di casa e nemmeno un ascensore. Mi sento in vacanza.|Undici metri e ottanta di casa. In quella vecchia ci stava il bagno e metà della vicina.}
bice(calmo): Posso scegliere la camera?
io: Le camere sono due, Bice. Una è nostra.
bice(pensa): Allora scelgo l’altra.
altro(calmo): Il notaio ci ha dato la pianta. È del 1988, ma i muri sono quelli.
@bice chi:bice@bice chi:altro@bice chi:io@bice
La camera di Bice sta in fondo al primo piano. Ha una finestra sola e una carta da parati con le foglie, che nessuno di voi avrebbe scelto.
altro(pensa): Letto, uno e novanta. Scrivania, uno e dieci. Armadio, uno e dodici. Fa quattro metri e dodici. Sulla pianta la stanza è quattro e venti.
io: Otto centimetri d’avanzo.
altro(calmo): Se la pianta dice il vero. Misura tu, prima che lo monti: se poi non ci sta, lo smonto io.
bice(calmo): Ci sta. Ha detto che ci sta.
io: Chi l’ha detto?
> Con chi parlavi, Bice? {fid+4}
  bice(sorride): Con Dilà.
  io: Con chi, di là? Di là non c’è nessuno.
  bice(calmo): Sì. Lui.
> L’ha detto papà. Papà ha detto «forse». {fid-2} [davide]
  bice(duro): Non papà. Lascia stare.
> L’ha detto papà? {fid-2} [marta]
  bice(duro): No. Lascia stare.
---
Il metro è nella tasca laterale dello zaino. La pianta del notaio è piegata in quattro nel quaderno, insieme allo scontrino del camion.
*giorno

## armadio
@bice chi:altro@bice chi:io@bice chi:bice@bice
altro(calmo): Quanto ti viene?
io: Quattro e venti giusti.
altro(sorride): {Un notaio onesto. Facciamogli un monumento.|Un notaio onesto. Lo dico in reparto, non ci crede nessuno.}
Ci mettete quaranta minuti. Alla fine l’armadio entra fra la scrivania e il muro, e davanti all’anta resta spazio per la mano.
altro(ride): Otto centimetri. Ci passa la scopa.
bice(calmo): La scopa dove la mettiamo?
+armadio

## b.g1
@bice chi:bice@bice chi:io@bice
Bice sta mettendo le conchiglie sulla mensola, in ordine di grandezza. Ogni tanto si ferma, come quando si aspetta che l’altro finisca di parlare.
> Le stai facendo vedere a qualcuno? {fid+5 detto:cosadice}
  bice(sorride): A Dilà. Lui il mare non l’ha visto.
  io: E lui che cosa dice?
  bice(pensa): «Attenzione che è fragile.» L’ha detto quello delle scatole, stamattina. Lui dice le cose che sente.
  io: E dove sta?
  bice(calmo): Di là.
  Indica il muro in fondo, quello dietro l’armadio. Oltre quel muro c’è l’aria, e tre metri più sotto il giardino.
> Di là c’è fuori, Bice. {fid-3 detto:muro}
  bice(calmo): Lo so.
  io: Quindi di là non c’è nessuno.
  bice(duro): Hai detto che c’è fuori. Non hai detto che non c’è nessuno.
---
bice(calmo): Se vado a letto senza storie, domani posso avere un gancio mio all’ingresso?
io: Sono quattro ganci, noi siamo in tre. Il quarto è tuo per le cose bagnate.
bice(pensa): Il quarto è per lui.

## a.g1
@cucina chi:altro@cucina chi:io@cucina
altro(calmo): {Ho controllato la scala. Diciotto gradini, tutti di diciassette centimetri. Chi l’ha fatta sapeva contare.|Diciotto gradini. Li ho contati con la spesa in mano, li sentirò anche nel sonno.}
> E Bice? Come ti sembra? {cop+3}
  altro(sorride): Ha chiesto dove si mettono i denti quando cadono, in questa casa. Direi che si sta sistemando.
  io: Parla con qualcuno.
  altro(calmo): Ha sette anni e nessun amico nel raggio di dodici chilometri. Ci parlerei anch’io.
> Sei content{o|a} di avere preso questa casa? {cop+5}
  altro(pensa): Lo chiedi perché ho firmato con la faccia di chi va dal dentista?
  altro(sorride): Sì. Chiedimelo ancora quando arriva la prima rata.
---

## g1.sera
@soggiorno luce:sera chi:bice@soggiorno chi:altro@soggiorno chi:io@soggiorno
Pizza sulle scatole. Il tavolo c’è, ma ha le gambe in un’altra stanza.
bice(ride): Possiamo mangiare sempre così?
altro(sorride): Fino a lunedì. Poi diventiamo persone.
bice(calmo): Sei, sette, otto… Mancano due pezzi. Li porto su io?
io: A chi?
> Portagliene uno. Uno solo. {fid+5 cop-2 +pizza}
  altro(imbarazzo): Se domani la casa puzza di acciughe, so chi ringraziare.
  bice(sorride): Le acciughe le tolgo.
> Il cibo in camera no, Bice. {fid-3 cop+2}
  bice(triste): Lo dicevo io, che dicevi di no.
---
Fuori c’è un silenzio da casa isolata, anche se a trenta metri passa la strada.

## g1.notte
@bice luce:sera chi:bice@bice chi:io@bice chi:altro@genitori
bice(calmo): Mi rimbocchi dalla parte del muro? Da lì entra freddo.
Ti fa largo. Il letto è quello di sempre, la stanza ancora no.
> Fammi un po’ di posto. Una pagina sola. {fid+4 detto:posto}
  Le pagine diventano quattro. Alla terza Bice dorme già, con una mano aperta contro la carta da parati.
> È tardi. Buonanotte, Bice. {detto:buonanotte}
  bice(calmo): Buonanotte. Non a te. Anche a te.
---
@genitori luce:notte chi:io@genitori suono:trascina
Le due e quaranta. Un rumore al piano, oltre le scale: qualcosa di pesante che viene spinto piano, un palmo alla volta, da qualcuno che non vuole svegliare nessuno.
> Alzarsi e andare a vedere. {sonno+8 vai:scala +alzato1}
  Il pianerottolo è vuoto. La porta di Bice è aperta come l’avevi lasciata.
  Lei parla nel sonno, a voce bassa e tranquilla.
  bice(chiusi): No. Tocca a te.
  Poi una pausa, lunga il tempo di una risposta.
  bice(chiusi): Va bene. Fin lì.
> {Svegliare Davide|Svegliare Marta}. {cop-1 +svegliato1}
  altro(chiusi): {È il legno. Lavora anche di notte. Beato lui che ha voglia.|Case vecchie. In reparto fa così il riscaldamento.}
  Quando tendi l’orecchio, il rumore è finito.
> Restare a letto. È una casa vecchia. {+restato1}
  Il rumore va avanti ancora un minuto. Alla fine c’è un tocco leggero, come di un mobile che arriva al muro.
---
*notte

## g2.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
Domenica. Il tavolo ha di nuovo le gambe.
altro(pensa): Eri tu in camera di Bice, stanotte? No, scusa. Sono io quell{o|a} che fa domande strane, prima del caffè.
io: Perché?
altro(calmo): L’anta dell’armadio non si apre. Tocca la scrivania.
io: Ieri ci passava la scopa.
altro(calmo): Ieri, sì.
bice(calmo): Ne ha fatte due. Una da me e una no.
altro(sorride): Di che cosa, topo?
bice(calmo): Di prove.
> Due che cosa, Bice? Fammi capire. {fid+5 detto:racconta}
  bice(pensa): Due cose spostate. Poco. Dice che si vede solo se guardi bene.
  bice(sorride): Io guardo bene.
> Hai spinto tu la scrivania? {fid-5 cop+2 detto:fantasia}
  bice(rabbia): È più grande di me!
  altro(calmo): Ha ragione, pesa quaranta chili.
---
altro(calmo): {Avrò montato male i piedini. Prova a rimisurare, se ti diverte.|Avrò sbagliato io a spingere. Rimisura, così mi tolgo il pensiero.}
Hai una casa da finire di conoscere, un telefono che fa fotografie e un gessetto trovato sul davanzale.
*giorno

## b.g2
@bice chi:bice@bice chi:io@bice
Bice disegna per terra, con la guancia quasi sul foglio.
bice(calmo): È lui. Non è venuto bene.
Ha disegnato un rettangolo alto, con le gambe e due mani grandi aperte. Dentro il rettangolo ha colorato tutto di giallo.
foglio:lui
> Perché è quadrato? {fid+5 detto:racconta}
  bice(calmo): Perché è fatto così.
  io: E la faccia?
  bice(pensa): Non ce l’ha. Non mi serve, so dov’è.
> Che bel robot. {fid-3}
  bice(duro): Non è un robot.
  Gira il foglio dall’altra parte e ricomincia a disegnare un gatto.
---
bice(calmo): Posso chiudere la finestra con la chiave? Dall’altra parte dice che ce n’era una anche sua.
io: Una che cosa?
bice(calmo): Finestra.

## a.g2
@studio chi:altro@studio chi:io@studio
[marta] altro(sorride): Da questo lucernario si vede la gru del cantiere. Se domani non trovo l’officina, vado da loro.
[davide] altro(sorride): Ho il turno di mattina fino a venerdì. Mi sono già persa due volte per trovare la statale.
> Quell’armadio, ieri, ci stava. {cop+1}
  altro(calmo): Ci stava. E oggi no. Abbiamo dormito quattro ore su un materasso per terra, io non testimonierei.
  io: Rimisuro.
  altro(sorride): Rimisura. Ma se ti viene un numero diverso, prima controlla il metro.
> Posso lasciarti Bice un’ora, stasera? {cop-3}
  altro(calmo): Certo. È anche mia, me l’hanno confermato.
---

## o.g2
@fuori chi:io@fuori chi:ottavio@fuori
Il vicino è già alla rete, con sei uova in un cestino da funghi. Ottant’anni, un cappotto buono, le scarpe da orto.
ottavio(calmo): Renzi, Ottavio. Trentasei anni di tram, la linea nove. Le uova sono di stamattina.
ottavio(pensa): Avete preso la camera in fondo per la bimba?
io: Sì. Perché?
ottavio(calmo): Niente. È la più bella. La sera, da qui, conto le luci di sopra. Una, due, tre.
Conta con il dito, a labbra strette, come si contano le fermate. Arrivato a tre, il dito fa un pezzetto di strada in più.
> Se ne aspettava un’altra? {+quattro app:quattro}
  ottavio(imbarazzo): Una sera ne ho contate quattro. Nel settantuno, in autunno. Tornavo dal turno di notte, avrò avuto sonno.
  io: Di sopra ci sono tre finestre.
  ottavio(pensa): Lo so. Le conto da allora.
> Da quanto abita qui?
  ottavio(sorride): Dal cinquantotto, avevo dodici anni. Ho visto entrare quattro famiglie. Con voi, cinque.
---
ottavio(calmo): Se vi serve qualcosa, io c’ero prima. Vuol dire solo che so dov’è il contatore.

## g2.sera
@cucina luce:sera chi:bice@cucina chi:altro@cucina chi:io@cucina
Le uova di Ottavio, il pane di ieri, una lampadina senza paralume.
bice(calmo): Domani a scuola devo dire il mio nome davanti a tutti?
altro(sorride): Di solito basta la prima volta.
bice(triste): E se mi viene un altro nome?
io: Per esempio?
bice(pensa): Non lo so. È quello il problema.
=> sera.scelta

## sera.scelta
La sera è corta: dove vuoi passarla?
> In camera di Bice, a leggere insieme. {fid+6 sera:bice}
  => sera.bice
> In cucina con %A, a parlare di voi. {cop+6 sera:cucina}
  => sera.cucina
> Tutti e tre in soggiorno. {fid+3 cop+3 sera:soggiorno}
  => sera.soggiorno
> In camera vostra con %A, porta chiusa. {cop+5 sera:genitori}
  => sera.genitori
> Sulle scale con Bice, a contare le auto dalla finestra. {fid+5 cop-1 sera:scala} [g>=3]
  => sera.scala
> Nello studio, con il quaderno delle misure. {cop-4 sera:studio +extra}
  => sera.studio
---

## sera.bice
@bice chi:bice@bice chi:io@bice chi:altro@cucina
[g=2] Il libro è quello della volpe che non sa nuotare. Bice conosce ogni pagina e controlla che tu non ne salti.
[g=3] La volpe, questa volta, è arrivata al fiume. Bice vuole sapere quanto è largo, e tu devi dire un numero.
[g=4] Leggete a turno: una riga tu, una riga lei. Ogni tanto Bice lascia una riga vuota, e aspetta.
[g=5] Bice chiede la volpe. Poi chiede di leggerla piano, perché qualcuno «è rimasto indietro».
[g=6] La volpe entra in acqua. Bice ride nel punto giusto, e per dieci minuti questa è una sera normale.
[g=7] La volpe è finita. Ne inventate un’altra, che sa nuotare ma non vuole che si sappia.
[g=8] Bice si addormenta sul ponte. Leggi lo stesso fino alla fine del capitolo.

## sera.cucina
@cucina chi:altro@cucina chi:io@cucina chi:bice@bice
[g=2 & marta] altro(calmo): Una volta un signore è rimasto chiuso con me in cabina due ore. Voleva sapere come funzionano le funi. Alla fine le funi le ha spiegate a me.
[g=2 & davide] altro(calmo): Oggi in reparto un signore ha chiesto a tutti che giorno è. Era domenica. Lo sapeva, voleva solo sentirselo dire.
[g=3] Dividete l’ultima birra e il conto dell’elettricista. È la prima mezz’ora in cui nessuno dei due ha una scatola in mano.
[g=4] altro(sorride): Ti ricordi il monolocale? Aprivi il forno e dovevi chiudere la porta di casa. Lì sì che le misure erano un problema.
[g=5] Parlate piano. Non perché Bice dorma: perché questa casa, la sera, sembra stare a sentire.
[g=6] {Davide|Marta} ti tiene una mano per tutto il tempo e non dice perché. Va bene così.
[g=7] Parlate di Marina, di voi, della rata. Poi solo della rata, e vi viene da ridere.
[g=8] Fate due conti veri, con la penna: che cosa costerebbe andarsene. Costerebbe tanto. Si potrebbe.

## sera.soggiorno
@soggiorno chi:altro@soggiorno chi:io@soggiorno chi:bice@soggiorno
[g=2] Un film a metà, visto da sotto una coperta sola. Bice vuole sapere se il cane muore. Il cane non muore.
[g=3] Bice insegna a {Davide|Marta} un gioco di carte che inventa mentre lo spiega. Vince sempre lei.
[g=4] Montate la libreria. Avanzano due viti e nessuno lo dice ad alta voce.
[g=5] Accendete il camino per la prima volta. Tira bene. Bice gli dà la buonanotte.
[g=6] Nessuno ha voglia di parlare, ma state tutti sullo stesso divano. Conta.
[g=7] Bice conta quanti siete. Lo fa due volte, e la seconda dice «quattro» senza accorgersene.
[g=8] Un gioco da tavolo con troppe regole. Bice le legge ad alta voce, tutte.

## sera.genitori
@genitori chi:altro@genitori chi:io@genitori chi:bice@bice
[g=2] Trovate le lenzuola buone nella scatola «garage». Vi raccontate com’era la stanza dei vostri vent’anni.
[g=3] altro(calmo): Lascia stare il quaderno un momento. Raccontami una cosa che non c’entra con la casa.
[g=4] Parlate al buio, di niente. Dei nomi che Bice poteva avere, e di chi li aveva proposti.
[g=5] Restate svegli a parlare. {Davide|Marta} disegna col dito sul soffitto dove metterebbe un lampadario.
[g=6] altro(triste): Quando litighiamo in questa casa, sembra che ci sia pubblico.
[g=7] Vi addormentate a metà di una frase. Non ricordi di chi fosse.
[g=8] La porta è chiusa, la luce accesa. Parlate finché vi sembra una sera qualsiasi.

## sera.scala
@scala chi:bice@scala chi:io@scala chi:altro@cucina
[g=3] Dalla finestra del mezzanino si vede un pezzo di strada. Bice assegna un punto alle rosse e tre ai camion.
[g=4] Cinque auto in mezz’ora. Bice ti presta metà del suo cuscino, il gradino è duro.
[g=5] Vi sedete sull’ottavo gradino. Bice dice che è il più caldo, e in effetti lo è.
[g=6] Passa un tram fuori servizio, tutto illuminato e vuoto. «Quello vale dieci», dice Bice.
[g>=7] Non passa nessuno. Vi raccontate chi potrebbe passare.

## sera.studio
@studio chi:io@studio chi:altro@cucina chi:bice@bice
Il quaderno, la pianta, la lampada. Sotto di te la casa chiacchiera senza di te: l’acqua nei tubi, un cassetto, la tua famiglia.
Hai quaranta minuti in più, per misurare o fare fotografie. Poi si dorme.
*giorno

## g2.notte
@bice luce:sera chi:bice@bice chi:io@bice chi:altro@genitori
=> foglio.domani [fid>=58]
bice(calmo): Lascia la porta aperta così.
Con le mani fa vedere quanto. Più o meno quaranta centimetri.
> Buonanotte. Sono di qua dal muro. {fid+2 detto:buonanotte}
  bice(calmo): E lui è di là.
> Dormi, che domani c’è scuola. {detto:noniente}
  bice(chiusi): Sto già dormendo.
---
@genitori luce:notte chi:io@genitori suono:colpi3
Tre colpi. Leggeri, con le nocche, dalla parte di Bice. Poi altri tre.
> Andare ad ascoltare il muro. {sonno+8 vai:bice chi:io@bice}
  Bice dorme a pancia in giù. I colpi non li fa lei.
  *ascolta colpi
  [udito] Il punto è in fondo, dietro l’armadio. Bussi due volte, con un dito solo.
  [udito] Passa un momento. Poi il muro risponde: tre colpi.
  [!udito] Non riesci a capire da dove venga. Quando appoggi la mano alla carta da parati, senti soltanto che è tiepida.
  [udito] Non è un’eco. Un’eco ne avrebbe fatti due. {app:eco crede+0}
> Bussare anche tu, dal letto. {+bussato}
  Tre colpi sul comodino. Dall’altra parte del piano, silenzio. Poi tre colpi. Più piano, come si risponde a qualcuno che dorme.
> Mettere la testa sotto il cuscino.
  Sotto il cuscino si sentono benissimo.
---
*notte

## foglio.domani
@bice
Prima di spegnere, Bice sfila un foglio da sotto il cuscino.
bice(sorride): È per te. È dove va stanotte. Però non glielo dire, che lo sai.
foglio:domani

## g3.mattina
@cucina luce:giorno chi:bice@cucina chi:altro@cucina chi:io@cucina
Lunedì. Lo zaino di Bice è più largo di lei.
bice(calmo): Oggi scendendo ne ho contati diciotto. Ieri sera, salendo, uno in più.
altro(sorride): {I gradini non sanno contare, topo. Diciotto, sempre stati.|Forse ieri ne hai contato uno due volte. Succede anche a me con le compresse.}
bice(duro): Io conto bene.
> Domani li contiamo insieme. {fid+5 detto:insieme}
  bice(sorride): Ad alta voce, però. Se no non sente.
> Bice, le scarpe. È tardi. {fid-3 detto:dopo}
  bice(triste): Dici sempre dopo.
  io: Non ho detto dopo.
  bice(calmo): No. Però lo stavi dicendo.
---
[marta] Hai il turno di mattina: cardiologia, dodici letti e un campanello che non funziona. Alle cinque sei a casa.
[davide] Tre ascensori, uno fermo fra il quarto e il quinto con dentro un signore molto educato. Alle cinque sei a casa.
@bice chi:bice@bice chi:altro@studio chi:io@bice
*giorno

## b.g3
@soggiorno chi:bice@soggiorno chi:io@soggiorno
io: Allora, il tuo nome?
bice(calmo): L’ho detto. Uno ha riso. Si chiama Tobia, quindi non può.
> E come va, qui in casa? {fid+4 detto:racconta}
  bice(pensa): Bene. Dilà fa le prove.
  io: Prove di che cosa?
  bice(calmo): Di spazio. Sposta le cose e guarda se gli viene. Le sedie no. Le sedie siete voi.
  Ci pensa ancora un po’, con la matita in bocca.
  bice(calmo): Lui le cose che si portano via non le tocca. Tocca quelle che restano quando uno se ne va. {+r3 app:r3}
> Bice, con gli altri bambini hai parlato? {fid-4 detto:grande}
  bice(imbarazzo): Con uno.
  io: Prova a parlare più con loro e meno con il muro. Sei grande per queste cose.
  bice(duro): Il muro non ha riso.
---

## a.g3
@studio chi:altro@studio chi:io@studio
altro(calmo): Dimmi una cosa. Quando le chiedi con chi parla, che cosa ti risponde?
> «Dilà.» Come se fosse un nome. {cop+2 crede+2}
  altro(pensa): Ma lo dice perché sta di là. No?
  io: Gliel’ho chiesto. Dice che si chiama così perché quando gli ha domandato dov’era, ha risposto quello.
  altro(sorride): Allora è uno pratico.
> Non glielo chiedo più. Le passerà. {cop+3 fid-2}
  altro(calmo): Sì. Anche secondo me.
  Lo dice guardando il pavimento, dalla parte sotto cui sta la camera di Bice.
---
[marta] altro(calmo): Oggi ho misurato la fossa di un montacarichi. Due metri giusti. Poi sono tornato qui e mi è venuta voglia di misurare la cucina. Vedi come sono ridotto.
[davide] altro(calmo): Oggi ho contato i passi fra il letto e la porta. Dodici anni che non lo facevo. Lo fanno i pazienti, per tenersi compagnia.

## n.g3
@cucina chi:io@cucina
nonna(calmo): Allora, è umida? Le case basse sono umide.
io: Non è bassa, ha tre piani.
nonna(calmo): Allora sarà fredda. Bice?
> Ha un amico immaginario. {+nonnasa fid+1}
  nonna(ride): E chi non l’ha avuto? {Tu avevi la signora Pina. Bisognava apparecchiarle.|Tu avevi un cavallo. Bisognava aprirgli la porta.}
  io: Per quanto è durato?
  nonna(pensa): Finché qualcuno ti è stato a sentire. Poi non ti è servito più. O forse il contrario, sai che non mi ricordo?
> Bene. Mangia, dorme, va a scuola.
  nonna(calmo): Quando dici tre cose in fila, vuol dire che la quarta non me la dici.
---

## g3.sera
@cucina luce:sera chi:bice@cucina chi:altro@cucina chi:io@cucina
altro(calmo): Chi ha messo quattro piatti?
bice(calmo): Io.
altro(pensa): E chi viene?
bice(calmo): Nessuno viene. C’è già.
> Va bene. Quattro piatti. {fid+6 cop-2 +piatti}
  altro(imbarazzo): Io però le polpette le ho fatte per tre.
  bice(sorride): Lui non mangia. Gli piace che c’è il posto.
> Bice, togli il piatto, per favore. {fid-5 cop+3 detto:basta}
  bice(triste): Sta qui da più tempo di noi.
  altro(calmo): Dai, topo. A lavare i piatti che avanzano poi tocca a me.
---
=> sera.scelta

## g3.notte
@scala luce:notte chi:io@cucina chi:bice@bice chi:altro@genitori
[fid>=58] Sul cuscino hai trovato un altro foglio, piegato in otto.
=> foglio.solo [fid>=58]
L’una e dieci. Hai sete, la luce delle scale non va, e in cucina la bottiglia è già finita. Risali.
Al buio, un gradino alla volta. Contali.
*gradini
[contato] Diciannove. Ti fermi sul pianerottolo con la mano sulla ringhiera. {app:gradini crede+2}
[contato] Scendendo erano diciotto. L’hai fatto senza pensarci, e i piedi lo sanno.
[!contato] Arrivi in cima e metti il piede su un gradino che non c’è. Per un attimo cadi, restando in piedi.
bice(calmo): Hai contato anche tu?
È sulla porta di camera sua, scalza.
> Sì. Torna a letto, ti accompagno. {fid+5 detto:quisono}
  bice(calmo): Quello in più lo leva domattina. Dice che di giorno inciampate.
> Che ci fai in piedi? A letto. {fid-3 detto:basta}
  bice(chiusi): Ero in piedi perché eri in piedi tu.
---
*notte

## foglio.solo
foglio:domani
`;
