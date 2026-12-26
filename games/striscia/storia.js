// La storia, tappa per tappa. File puro.
// id · cap · ob: che cosa fare · in: luogo · ora · chi: con chi si parla (o p: x da raggiungere; senza né chi né p parte appena si arriva) · qui: { id: x } chi c’è e dove · d: dialogo
// lama: spada da leggere · prova: lezione · gara: assalto { avv, meta } · ok / ko: dialogo dopo · fa: { sa: colpo, seg, firma } · se: solo se quel segno c’è («!x» se non c’è)
// dialoghi: «chi/espressione: testo», «: testo» racconto, «? testo > segno» scelte, «[segno] …» solo se è stato scelto, «[!segno] …» solo se no
export const CAPITOLI = [['Dieci giorni a San Martino', 'Le tacche'], ['Otto giorni a San Martino', 'Un cerchio piccolo'], ['Sei giorni a San Martino', 'Il braccio lungo'], ['Quattro giorni a San Martino', 'La porta aperta'], ['Tre giorni a San Martino', 'Un quarto di giro'], ['Due giorni a San Martino', 'Quello che Ercole sa'], ['San Martino', 'Il torneo']];
export const TAPPE = [
  // ------------------------------------------------ 1
  { id: 'banco', cap: 0, ora: 'mattina', ob: 'Porta la spada riparata al maestro Ercole', in: 'sala', chi: 'ercole', qui: { ercole: 6.2, nino: 9.6 }, d: `
: Valsera, novembre 1652. Dal ponte sale l’odore del fiume. Nella Sala del Ponte la mola gira da prima dell’alba.
ercole/calmo: Fiore. Hai finito la spada di Nino?
io/calmo: Finita. Dritta e lucida, con il bottone di cuoio nuovo sulla punta.
ercole/sorride: Undici anni che stai a quel banco. Dimmi che cosa ti ha raccontato.
io/pensa: Le lame non parlano, maestro. Però tengono i segni.
ercole/calmo: È la stessa cosa. Leggimela, come facciamo sempre.`, lama: 'nino', ok: `
ercole/sorride: Dalle tacche si vede come tira una persona. Vicino alla coccia para, verso la punta tiene il ferro lungo. Sopra o sotto, è la linea.
: Il maestro allunga la mano verso la brocca e la manca di due dita. Poi la trova, e fa finta di niente.
ercole/calmo: Orsola ti cerca. Non era di buon umore.` },
  { id: 'bando', cap: 0, ob: 'Ascolta che cosa ha da dire Orsola', in: 'sala', chi: 'orsola', qui: { ercole: 2.9, nino: 9.6, orsola: 8 }, d: `
orsola/duro: Leggi. L’hanno attaccato stanotte sulla nostra porta, come un avviso di sfratto.
: «Il Consiglio darà la sala sul ponte, per dieci anni, alla scuola che vincerà il torneo di San Martino.»
io/stupore: Ma la sala è vostra.
orsola/triste: Era in affitto dal Consiglio. Non paghiamo da quattro anni, e il conte Altieri lo sa benissimo.
orsola/calmo: Ci serve qualcuno che entri in quel torneo. Mio padre non può, a me non è permesso. Nino ha quattordici anni.
io/pensa: Resta Berto.
orsola/calmo: Resta Berto. E restano undici anni di lezioni ascoltate da un banco in fondo alla sala.
io/stupore: Io riparo le spade.
orsola/sorride: Prendine una. Ti insegno la prima cosa che ho imparato: a non farmi toccare.`, prova: 'parata', fa: { sa: 'parata' }, ok: `
orsola/sorride: Vedi? Chi attacca si scopre. Si ferma il ferro, e nello stesso respiro si risponde.
orsola/calmo: E ricordati la misura: è la distanza. Se la tua punta non arriva, non tirare. Se arriva la sua, non dormire.
io/calmo: E se tutti e due arriviamo insieme?
orsola/duro: Allora è un incontro, e non vale niente. Toccare senza farsi toccare. Il resto è rumore.`, ko: `
orsola/calmo: Guarda la mano mentre si prepara: se sale tira alto, se scende tira basso. Poi para da quella parte.` },
  { id: 'nino', cap: 0, ob: 'Fai un assalto con Nino', in: 'sala', chi: 'nino', qui: { ercole: 2.9, orsola: 11, nino: 8.4 }, d: `
nino/ride: Io e te? Davvero? Lo racconto a tutto il ponte!
nino/calmo: Punta annerita di fuliggine. Chi si ritrova la macchia ha perso una stoccata. Tre macchie e fine.
io/sorride: Lo so, Nino. Quelle macchie le lavo io.`, gara: { avv: 'nino', meta: 3 }, ok: `
nino/stupore: Ma come facevi a sapere che tiravo alto?
io/sorride: Me l’ha detto la tua spada.
orsola/pensa: Ancora tre persone così e comincio a crederci anch’io.`, ko: `
nino/ride: Tre a me! Oggi è festa!
orsola/calmo: Tira sempre nello stesso posto, Fiore. Aspettalo lì.` },
  { id: 'elena', cap: 0, ob: 'C’è una cliente sul ponte', in: 'ponte', chi: 'elena', qui: { elena: 6.8 }, d: `
elena/calmo: È qui che si raddrizzano le lame? L’armaiolo dei Costanti ci mette una settimana, e io non ce l’ho.
io/calmo: Una mattina, se non è incrinata. Fammi vedere.
elena/duro: Controlla la punta, per favore. Il bottone. Due volte.
io/pensa: È a posto.
elena/duro: Tre volte, allora. Non ridere.
io/calmo: Non rido. È una buona abitudine.`, lama: 'elena', ok: `
elena/stupore: Hai guardato una spada e hai descritto me. È maleducazione o è un mestiere?
io/sorride: Un mestiere. La maleducazione non si paga.
elena/sorride: Elena Morosi. Tiro per i Costanti, a San Martino. Mio padre dice che la vostra sala è chiusa da vent’anni e nessuno ve l’ha detto.
io/calmo: Fiore Landi. Digli di passare. Teniamo la porta aperta.` },
  { id: 'berto', cap: 0, ora: 'giorno', ob: 'Parla con Berto, al forno in piazza', in: 'piazza', chi: 'berto', qui: { berto: 4 }, d: `
berto/sorride: Attenzione, scotta. No, non il pane. Io. Sono in piedi da ieri sera.
io/calmo: Orsola dice che il nome da scrivere è uno solo. O il tuo o il mio.
berto/calmo: Lo so. E io quei trenta scudi li voglio, Fiore. Il forno perde da due parti e il muro è nero come la mia coscienza.
berto/pensa: Facciamola semplice. Quattro stoccate, qui davanti. Chi vince va a San Martino.
: Berto ha la farina fino ai gomiti e gli occhi rossi. Ha impastato tutta la notte.
? Domani mattina. Adesso vai a dormire. > bertoRiposo
? Adesso va bene. Prendi la spada. > bertoStanco
[bertoRiposo] berto/stupore: Domani? Guarda che dormendo divento più forte.
[bertoRiposo] io/sorride: Ci conto.
[bertoStanco] berto/ride: Adesso. Tanto poi non dormo lo stesso, con la testa che gira.`, lama: 'berto', gara: { avv: 'berto', meta: 4 }, ok: `
[bertoRiposo] berto/ride: Ho dormito otto ore per prenderle così. Vai tu, a San Martino. Te lo sei guadagnato.
[bertoRiposo] berto/calmo: E grazie per la notte. Non me la regalava nessuno da mesi.
[bertoStanco] berto/triste: Mi si chiudevano gli occhi. Vai tu, è giusto. Però domani avrei tirato meglio.
berto/calmo: Io mi iscrivo lo stesso, eh. Con le firme del mio quartiere. Magari ci si rivede.
orsola/calmo: C’è un’altra cosa. Chi non ha un titolo può entrare solo con la firma di tre maestri d’arme. Mio padre non conta: è la sua scuola.
io/pensa: Tre maestri. In questa città ce ne sono?
orsola/triste: Ce n’erano cinque. Hanno imparato tutti qui. E sono andati via tutti la stessa notte.`, ko: `
berto/calmo: Vengo avanti io, sempre. Lo sai, no? Fammi venire, e poi fatti trovare.` },
  // ------------------------------------------------ 2
  { id: 'tommaso', cap: 1, ora: 'giorno', ob: 'Cerca Tommaso Vela a Palazzo Altieri', in: 'palazzo', chi: 'tommaso', qui: { tommaso: 5.4, corrado: 8.2 }, d: `
tommaso/calmo: E uno, e due, e giro. Signorino Corrado, il piede sinistro non è un parente povero. Portiamo anche lui.
io/calmo: Maestro Vela? Vengo dalla Sala del Ponte.
tommaso/duro: Allora ha sbagliato porta. Qui si insegna a ballare.
io/calmo: Mi serve una firma per San Martino.
tommaso/duro: Per quella sala non firmo nemmeno la lista della spesa. Mio fratello Pietro è morto lì dentro.
: Nella stanza accanto qualcuno smette di suonare la spinetta.
tommaso/triste: Vent’anni fa, a San Martino. Una spada senza bottone. Aveva ventitré anni, e una voce che si sentiva da qui.
io/triste: Non lo sapevo. Al ponte nessuno ne parla.
tommaso/calmo: Certo che non ne parla nessuno. È la cosa che ci riesce meglio.` },
  { id: 'cavazione', cap: 1, ob: 'Convinci Tommaso', in: 'palazzo', chi: 'tommaso', qui: { tommaso: 6.6, corrado: 3.6 }, d: `
tommaso/pensa: È ancora qui.
io/calmo: Aspetto. Al banco ho imparato ad aspettare.
tommaso/calmo: Mostri il polso. No, non così: morbido. Come se tenesse un uccellino, e l’uccellino avesse un’opinione.
tommaso/calmo: Quando l’altro para, la sua lama va incontro alla nostra. E noi non ci facciamo trovare. La punta gira sotto il suo ferro, in un cerchio piccolo come una moneta, e arriva dall’altra parte.
io/pensa: La cavazione.
tommaso/sorride: Il più bel passo di danza che conosco. Pietro la faceva ridendo. Prego.`, prova: 'cavazione', fa: { sa: 'cavazione' }, ok: `
tommaso/sorride: Ecco. Non prima, perché lo capisce. Non dopo, perché l’ha già presa. Mentre para.
io/sorride: È ballare, davvero.
tommaso/calmo: È ascoltare. Chi balla da solo pesta i piedi a tutti.`, ko: `
tommaso/calmo: Troppo presto. Cominci da una parte, aspetti che la mia lama si muova, e solo allora cambi.` },
  { id: 'corrado', cap: 1, ob: 'Fai un assalto con Corrado Altieri', in: 'palazzo', chi: 'corrado', qui: { tommaso: 10, corrado: 8.4 }, d: `
corrado/calmo: Il maestro dice che posso fare un assalto con lei. Se non disturbo.
tommaso/calmo: Il signorino para tutto. Tre anni di lezioni e non l’ho mai visto sbagliare una parata.
corrado/imbarazzo: Mio padre dice che un Altieri si difende.
io/calmo: E attaccare?
corrado/triste: Di quello non ha detto niente.`, lama: 'corrado', gara: { avv: 'corrado', meta: 4 }, ok: `
corrado/ride: Quattro macchie! È bellissimo. Cioè, no. Però è la prima volta che capisco che cosa succede.
corrado/pensa: Posso dirle una cosa? A me della spada non importa niente. Io disegno piante. A Padova c’è uno Studio dove le insegnano.
corrado/triste: Mio padre siede nel Consiglio. A San Martino vuole vedere un Altieri sul campo.
? Diglielo. Meglio una brutta sera che dieci anni così. > corradoParla
? Aspetta la fine del torneo, poi gli parli con calma. > corradoResta
[corradoParla] corrado/paura: Stasera. A cena. Prima della minestra, sennò non lo faccio più.
[corradoResta] corrado/calmo: Sì. Dopo il torneo. Ha ragione. Un anno in più, uno in meno.
[corradoResta] : Corrado sorride, ma torna a guardare la finestra.`, ko: `
corrado/imbarazzo: Mi scusi. Mi viene da solo.
tommaso/calmo: Para dove vede partire la punta. Lei la faccia partire, e poi la porti altrove.` },
  { id: 'firma1', cap: 1, ob: 'Torna da Tommaso', in: 'palazzo', chi: 'tommaso', qui: { tommaso: 6, corrado: 3.2 }, d: `
tommaso/calmo: Dia qua quel foglio.
: Firma piano, con una bella grafia inclinata.
tommaso/pensa: Non lo faccio per la sala. Lo faccio perché ha aspettato.
io/calmo: Maestro, quella notte. Chi controllava le spade?
tommaso/duro: Ercole. Una per una, davanti a tutti. Passò anche quella di Gaspare Morosi, e disse: «A posto». Poi Gaspare toccò mio fratello, e non era a posto per niente.
io/pensa: E quindi il bottone è sparito dopo.
tommaso/triste: Quindi l’ha tolto qualcuno. Gaspare e Pietro volevano bene alla stessa donna. Faccia lei il conto. Io lo faccio da vent’anni.`, fa: { seg: 'indizio1', firma: 'Tommaso Vela' } },
  // ------------------------------------------------ 3
  { id: 'baldo', cap: 2, ora: 'giorno', ob: 'Baldo Ferrante sta alla dogana del porto', in: 'porto', chi: 'baldo', qui: { baldo: 4.8, rocco: 9.4 }, d: `
baldo/duro: Merce?
io/calmo: Nessuna. Cerco Baldo Ferrante, maestro d’arme.
baldo/pensa: Maestro. È da quando ero giovane che non mi ci chiamano. Adesso conto sacchi di sale.
baldo/calmo: Chi ti manda? No, fammi vedere le mani. Pasta per lucidare sotto le unghie. Il banco di Ercole.
io/sorride: Undici anni.
baldo/calmo: Vieni di qua, che c’è vento. E tieni alta quella spada, che sembra una canna da pesca.` },
  { id: 'presa', cap: 2, ob: 'Impara la presa di ferro da Baldo', in: 'porto', chi: 'baldo', qui: { baldo: 7.8, rocco: 11.6 }, d: `
baldo/calmo: In guerra c’era sempre uno con il braccio teso e la spada lunga. Gli altri si buttavano, e si infilavano da soli.
io/pensa: Contro una punta ferma non c’è niente da parare.
baldo/calmo: Giusto. Allora il ferro glielo prendi. Forte contro debole: la parte vicino alla tua mano contro la punta della sua. Non lo picchi. Lo accompagni.
baldo/sorride: Come si fa con un ubriaco sulla porta. Gentile, ma da quella parte.`, prova: 'presa', fa: { sa: 'presa' }, ok: `
baldo/ride: Così! Vedi che non serve essere un bue.
baldo/calmo: Però ricordati: se il ferro non c’è, prendi l’aria. E allora ci resti tu, scoperto come un tetto dopo la grandine.
io/sorride: Il tetto o io?
baldo/ride: Tutti e due.`, ko: `
baldo/calmo: Aspetta che io stenda il braccio. Poi un passo, e prendi. Se il braccio è giù non c’è niente da prendere.` },
  { id: 'rocco', cap: 2, ob: 'Fai un assalto con il capitano Rocco', in: 'porto', chi: 'rocco', qui: { baldo: 4.8, rocco: 10 }, d: `
rocco/calmo: Capitano Rocco Sanna. La compagnia eravamo in ottanta. Adesso la compagnia sono io.
baldo/calmo: Aspetta la paga da due inverni. Gli tengo in caldo la minestra.
rocco/duro: Undici famiglie, aspettano. Io mangio poco.
rocco/calmo: Ti avviso, per onestà: ho un ginocchio che non va indietro. Quindi io non vado indietro.`, lama: 'rocco', gara: { avv: 'rocco', meta: 4 }, ok: `
rocco/stupore: Preso il ferro. Quattro volte. Alla mia età.
rocco/sorride: Chi te l’ha insegnato, quel vecchio contrabbandiere?
baldo/duro: Doganiere.
rocco/ride: Prima, contrabbandiere.
rocco/calmo: Ci vediamo a San Martino. Quei trenta scudi divisi undici fanno poco, ma fanno.`, ko: `
rocco/calmo: Il braccio lo tieni lungo una volta, due. Poi pesa. Guarda quando pesa.` },
  { id: 'firma2', cap: 2, ora: 'sera', ob: 'Torna da Baldo per la firma', in: 'porto', chi: 'baldo', qui: { baldo: 4.8 }, d: `
baldo/calmo: Scrivo grosso, che si legga anche in Consiglio.
io/calmo: Baldo. La notte di San Martino c’eri anche tu.
baldo/pensa: Io ho tirato prima di Pietro. Contro Ercole, per fare scena. E ti dico una cosa che non ho mai detto: la sua spada raschiava.
io/stupore: Raschiava?
baldo/calmo: Sulla manica. Come un’unghia. Il cuoio non raschia. Glielo dissi, e lui rispose: «È il cuoio nuovo».
io/pensa: E poi quella spada a chi andò?
baldo/triste: Al primo della fila. Le spade erano sei, sul tavolo. Gaspare prese la più vicina.
: Baldo guarda l’acqua per un pezzo.
baldo/triste: Dopo mi sono detto che mi ero sbagliato. Me lo sono detto così forte che sono andato in guerra per non sentirmi.`, fa: { seg: 'indizio2', firma: 'Baldo Ferrante' } },
  // ------------------------------------------------ 4
  { id: 'anselmo', cap: 3, ora: 'mattina', ob: 'Fra Anselmo cura i malati all’ospedale dei Pellegrini', in: 'chiostro', chi: 'anselmo', qui: { anselmo: 7.4, matthias: 3 }, d: `
anselmo/calmo: Se è febbre, la panca di destra. Se è un taglio, quella di sinistra.
io/calmo: È una firma.
anselmo/sorride: Quella non l’ho mai curata.
anselmo/pensa: Sala del Ponte. Prima di questo saio avevo una giubba rossa e un gran bisogno di essere guardato. Poi una notte ho tenuto la mano a Pietro Vela, e non mi è più servita, la giubba.
io/triste: Mi dispiace.
anselmo/calmo: Dispiace anche a me. Ma dispiacersi seduti serve a poco. Vieni, stendiamo queste lenzuola e intanto ti insegno a non fare niente.` },
  { id: 'invito', cap: 3, ob: 'Impara l’invito da fra Anselmo', in: 'chiostro', chi: 'anselmo', qui: { anselmo: 7.8, matthias: 3 }, d: `
anselmo/calmo: C’è chi non attacca mai. Lo aspetti, ti aspetta, viene sera.
anselmo/calmo: Allora gli apri una porta. Abbassi la guardia da una parte, e quella parte resta scoperta. L’altro la vede, ed entra.
io/pensa: E io so già da dove arriva.
anselmo/sorride: Hai scelto tu la porta. È il contrario di una trappola: è tutto in vista. Per questo ci cascano.`, prova: 'invito', fa: { sa: 'invito' }, ok: `
anselmo/ride: Tre volte! E io lo sapevo pure.
anselmo/calmo: Attenzione, però. Una porta aperta è aperta davvero. Se ti distrai, entrano.`, ko: `
anselmo/calmo: Apri, aspetta di vedermi partire, e chiudi da quella parte. Non prima: se chiudi subito, che invito è?` },
  { id: 'matthias', cap: 3, ob: 'Fai un assalto con Matthias', in: 'chiostro', chi: 'matthias', qui: { anselmo: 11, matthias: 8 }, d: `
matthias/calmo: Buongiorno. Io sono Matthias Keller. Studio le leggi, e qui dormo per poco denaro.
anselmo/calmo: Dorme, legge, scrive a sua sorella e piega bende meglio di me.
matthias/sorride: Mia sorella chiede sempre: «Hai parlato con qualcuno?». Oggi posso scrivere sì.
io/sorride: E la spada?
matthias/calmo: Mio padre ha un detto. Chi comincia ha già detto tutto. Io quindi non comincio.`, lama: 'matthias', gara: { avv: 'matthias', meta: 4 }, ok: `
matthias/pensa: Interessante. La porta era aperta e io sono entrato. Ogni volta. Devo scriverlo.
matthias/calmo: Anch’io vado a San Martino. Con il premio torno a casa per l’inverno. La strada è lunga e la neve non aspetta.
io/calmo: Allora ci rivediamo in piazza.
matthias/sorride: Sì. Ma la prossima volta guardo meglio la porta.`, ko: `
matthias/calmo: Non è cattiveria. Lei viene, io aspetto. Così funziona.
anselmo/calmo: Non rincorrerlo, Fiore. Invitalo.` },
  { id: 'firma3', cap: 3, ora: 'sera', ob: 'Fra Anselmo ti aspetta al pozzo', in: 'chiostro', chi: 'anselmo', qui: { anselmo: 6.8 }, d: `
anselmo/calmo: Terza firma. Sei in regola con il Consiglio. Con il resto non so.
io/calmo: Tu quella notte eri lì vicino.
anselmo/triste: Ti dico quello che ho visto, senza spiegarlo. Dopo, quando tutti erano intorno a Pietro, Ercole prese la spada caduta. Passò il pollice sulla punta. Così, piano, come si legge al buio.
io/pensa: Come si legge al buio.
anselmo/calmo: Gli fasciai il pollice io. Un taglio piccolo. Mi disse: «Non dirlo a Orsola». Pensai che non volesse spaventarla.
: Un taglio sul pollice. Una spada che raschiava. Una brocca mancata di due dita.
io/triste: Dov’è adesso quella spada?
anselmo/pensa: La portò via Lucrezia, che allora ci cuciva i costumi. Sta allo stanzone dei comici, giù al porto. È un pezzo che non scendo.`, fa: { seg: 'indizio3', firma: 'Fra Anselmo' } },
  // ------------------------------------------------ 5
  { id: 'lucrezia', cap: 4, ora: 'giorno', ob: 'Cerca Lucrezia allo stanzone dei comici', in: 'teatro', chi: 'lucrezia', qui: { lucrezia: 5.4, ippolito: 8.6 }, d: `
ippolito/rabbia: «Tremate, giganti e giganteschi! Il capitan Spaccamonti ha perso la pazienza!»
lucrezia/calmo: Ha perso anche la battuta. Dopo «giganteschi» fai un passo indietro, sennò ti cade il fondale addosso.
ippolito/calmo: Il fondale è geloso.
lucrezia/sorride: E tu? Sei qui per una parte? Hai la faccia di chi ascolta. Ne cerco da anni.
io/calmo: Vengo dalla Sala del Ponte. Cerco una spada. Quella di vent’anni fa.
: Lucrezia smette di sorridere, ma solo con gli occhi.
lucrezia/pensa: Ah. Prima impari una cosa. Le spade, ai curiosi, non le do.` },
  { id: 'quarta', cap: 4, ob: 'Impara l’inquartata da Lucrezia', in: 'teatro', chi: 'lucrezia', qui: { lucrezia: 6.8, ippolito: 9.6 }, d: `
lucrezia/calmo: In scena, se due si vengono addosso ogni sera, uno dei due deve sapere come non esserci.
lucrezia/calmo: Il piede dietro passa di lato, il corpo fa un quarto di giro. La punta dell’altro trova solo aria. E la tua è già lì, ferma, ad aspettarlo.
io/pensa: Quindi non importa se tira alto o basso.
lucrezia/sorride: Non importa se finge, se cambia idea, se recita. Importa solo quando arriva davvero. Se ti giri per niente, dai le spalle al pubblico.`, prova: 'quarta', fa: { sa: 'quarta' }, ok: `
lucrezia/ride: Applausi! Adesso mi credi quando dico che l’attacco più bello è quello che non trova nessuno?
io/sorride: Al banco sarebbe una lama senza tacche.
lucrezia/pensa: Esatto. Le mie, infatti, non raccontano niente a nessuno.`, ko: `
lucrezia/calmo: Troppo presto è una giravolta. Troppo tardi è un funerale. Aspetta che la gamba parta.` },
  { id: 'ippolito', cap: 4, ob: 'Fai un assalto con Ippolito', in: 'teatro', chi: 'ippolito', qui: { lucrezia: 10.4, ippolito: 8.2 }, d: `
ippolito/ride: Io faccio il capitano da dodici anni. Ho vinto quattromila battaglie, tutte alle nove di sera.
ippolito/calmo: A San Martino però non recito. Voglio vedere se so farlo anche quando l’altro non conosce il copione.
lucrezia/calmo: È bravo. Il guaio è che non lo sa, e allora lo dice.`, lama: 'ippolito', gara: { avv: 'ippolito', meta: 4 }, ok: `
ippolito/stupore: Non hai guardato la spada! Hai guardato le gambe!
io/sorride: Le gambe non fingono.
ippolito/ride: Dodici anni di mestiere, e mi tradiscono i polpacci.`, ko: `
ippolito/ride: E il pubblico in piedi!
lucrezia/calmo: Il braccio recita, Fiore. Le ginocchia no. Guardagli le ginocchia.` },
  { id: 'morta', cap: 4, ora: 'sera', ob: 'Lucrezia ha qualcosa per te', in: 'teatro', chi: 'lucrezia', qui: { lucrezia: 6.2 }, d: `
: Lucrezia apre un baule. Sotto le corone di latta c’è un panno, e nel panno una spada.
lucrezia/triste: L’ho nascosta io. Se la trovava il giudice, impiccava Gaspare. Non sapevo se era giusto. Sapevo che bastava un morto.
io/calmo: Posso?
lucrezia/calmo: Sei qui per quello.`, lama: 'morta', ok: `
io/pensa: Il bottone non l’ha tolto nessuno. Guarda la punta: è spezzata, non tagliata. E dentro la crepa c’è ruggine vecchia, sotto quella nuova.
lucrezia/stupore: Cioè era già rotta prima.
io/triste: Da settimane. Il cuoio teneva insieme il pezzo. Una sera ha smesso. Chi l’avesse guardata bene l’avrebbe vista.
: Le spade le controllava Ercole. Una per una. Disse: «A posto».
lucrezia/triste: Vent’anni che ci guardiamo tutti di traverso. E nessuno ha tolto niente a nessuno.`, fa: { seg: 'indizio4' } },
  // ------------------------------------------------ 6
  { id: 'ercole', cap: 5, ora: 'notte', ob: 'Ercole è ancora in sala. Parlagli', in: 'sala', chi: 'ercole', qui: { ercole: 6.4 }, d: `
: Una candela sola. Ercole è seduto vicino alle spade e ne tiene una sulle ginocchia.
ercole/calmo: Cammini piano, stasera.
io/calmo: Ho visto la spada di Pietro Vela, maestro.
: Il vecchio non si muove per un bel po’.
ercole/triste: Vedevo già male. Le candele con l’alone, le facce senza occhi. Se lo dicevo, chiudevano la sala. Mi dissi: ancora un anno.
ercole/triste: Baldo mi disse che raschiava. Io le guardai tutte e sei, e non vidi niente. Non vidi niente perché non vedevo niente. E dissi: «A posto».
io/triste: E Gaspare?
ercole/piange: Il giorno dopo tutti guardavano Gaspare. Aspettai che qualcuno guardasse me. Non è successo. Poi è diventato tardi, e tardi, e tardi.
ercole/calmo: Adesso lo sai tu. Dimmi che cosa facciamo.
? In piazza, davanti a tutti. > pubblica
? Ai cinque che c’erano quella sera. > maestri
? Dopo il torneo. Adesso no. > silenzio
[pubblica] ercole/chiusi: In piazza. Sì. In piazza dissi che era a posto.
[maestri] ercole/triste: Baldo, Anselmo, Lucrezia, Tommaso. E Gaspare. Guardarli in faccia. Cioè, provarci.
[silenzio] ercole/calmo: Dopo. Anch’io dicevo così.
[silenzio] : Spegne la candela con due dita, senza sbagliare. Al buio non sbaglia mai.` },
  { id: 'detto', cap: 5, ora: 'giorno', se: 'pubblica', ob: 'Accompagna Ercole in piazza', in: 'piazza', p: 9.6, qui: { ercole: 10.4, orsola: 11.4, tommaso: 7.4, baldo: 6.4, gaspare: 14, elena: 15, altieri: 12.6 }, d: `
: Mezzogiorno. Il mercato fa rumore, poi un po’ meno, poi niente.
ercole/calmo: Vent’anni fa, in questa città, è morto Pietro Vela. La spada era rotta e la controllai io. Non vedevo più. Non l’ho detto. Gaspare Morosi non ha fatto niente.
gaspare/stupore: …
tommaso/piange: Vent’anni, Ercole. Vent’anni ho odiato la persona sbagliata.
orsola/triste: Papà.
altieri/duro: Il Consiglio prende nota. Una sala diretta da un cieco che lo nasconde. È una faccenda seria.
orsola/duro: Allora scriva anche questo. Da oggi la sala la dirigo io. Con il mio nome sulla porta.
: Il conte apre la bocca. Intorno, la piazza non sembra dalla sua parte. La richiude.` },
  { id: 'detto2', cap: 5, ora: 'sera', se: 'maestri', ob: 'I vecchi allievi arrivano alla sala', in: 'sala', p: 7, qui: { ercole: 6, tommaso: 8, baldo: 9, lucrezia: 10, anselmo: 11, gaspare: 3.8 }, d: `
: Arrivano uno alla volta, senza salutarsi. Nessuno di loro passava quella porta da vent’anni.
ercole/triste: La spada era rotta e io non la vidi. Non vedevo già più. Ho lasciato che pensaste altro.
baldo/triste: Te l’avevo detto che raschiava.
ercole/triste: Me l’avevi detto.
tommaso/rabbia: Io gli ho sputato davanti alla porta, a Gaspare. Ogni San Martino.
gaspare/calmo: Dal terzo anno mettevo il cappello vecchio.
: È una battuta. Ci mettono un momento a capirlo. Poi Lucrezia ride, e piange, tutto insieme.
anselmo/calmo: Io direi di sedersi. Quello che viene dopo è lungo, e in piedi si litiga peggio.` },
  { id: 'taciuto', cap: 5, ora: 'giorno', se: 'silenzio', ob: 'Vai all’Accademia dei Costanti a presentare le firme', in: 'costanti', chi: 'gaspare', qui: { gaspare: 7, elena: 9.6 }, d: `
gaspare/duro: Tre firme. Vela, Ferrante, Anselmo. Tutta gente che non mi saluta.
gaspare/pensa: Lei viene da quel banco e ha occhi buoni. Le hanno mai detto perché non mi salutano?
io/pensa: Io…
: Sarebbe il momento. Dalla finestra si vede il ponte.
io/triste: No. Non me l’hanno detto.
gaspare/calmo: Peccato. Lo chiedo a tutti quelli nuovi. Prima o poi qualcuno lo saprà.
elena/triste: Papà. Lascia stare.
gaspare/duro: C’è un colpo che non insegno più a nessuno. Era il più bello che avevo. Buona fortuna in piazza.` },
  { id: 'sotto', cap: 5, ora: 'giorno', se: '!silenzio', ob: 'Gaspare Morosi ti ha fatto chiamare', in: 'costanti', chi: 'gaspare', qui: { gaspare: 7.8, elena: 10.2 }, d: `
gaspare/calmo: Venga avanti. Mia figlia dice che legge le spade. Vent’anni fa mi sarebbe servito.
io/calmo: Vent’anni fa ero nella culla.
gaspare/sorride: È una scusa ragionevole.
gaspare/pensa: Quella sera feci una passata sotto. Pietro tirava alto, io scesi con la mano a terra e distesi il braccio. Era il mio colpo. Non l’ho più insegnato. Pensavo che la colpa stesse lì dentro.
gaspare/calmo: Invece era un colpo e basta. Glielo do. Così smette di essere solo di quella sera.`, prova: 'sotto', fa: { sa: 'sotto' }, ok: `
gaspare/sorride: Eccolo. Vent’anni, e si ricorda ancora come si fa.
gaspare/calmo: Solo contro un colpo alto. Contro uno basso gli si va incontro con la faccia.
elena/pensa: A me non l’avevi mai mostrato.
gaspare/triste: Lo so. Adesso l’hai visto. Così a San Martino siete pari.`, ko: `
gaspare/calmo: Quando la mia mano sale, scenda. Se la mano scende, stia su e pari.` },
  { id: 'gaspare', cap: 5, se: '!silenzio', ob: 'Gaspare vuole un assalto', in: 'costanti', chi: 'gaspare', qui: { gaspare: 8.4, elena: 10.6 }, d: `
gaspare/calmo: Mi faccia un favore. Quattro stoccate. Con i bottoni controllati da tutti e due.
elena/calmo: Da tutti e tre.
io/calmo: A posto.
gaspare/calmo: A posto.
elena/sorride: A posto.`, lama: 'gaspare', gara: { avv: 'gaspare', meta: 4 }, ok: `
gaspare/ride: Mi ha macchiato la giubba buona. Non mi succedeva da quando avevo i capelli neri.
elena/stupore: Papà. Stai ridendo.
gaspare/calmo: Capita. Domani in piazza non faccia sconti a mia figlia. Lei non ne farà.`, ko: `
gaspare/calmo: Ogni volta che tira alto, io scendo. È una domanda semplice: perché tira alto?` },
  // ------------------------------------------------ 7
  { id: 'campo', cap: 6, ora: 'mattina', festa: 1, ob: 'È San Martino. Presentati al giudice in piazza', in: 'piazza', chi: 'giudice', qui: { giudice: 10.2, altieri: 11.8, orsola: 7.2, ercole: 6.2 }, d: `
giudice/calmo: Settimio Arrighi, giudice di campo. Firme? Tre. Nome?
io/calmo: Fiore Landi. Sala del Ponte.
giudice/calmo: Le regole le dico una volta. Punte coperte e annerite. Cinque stoccate. Chi esce dalla corda ne perde una.
giudice/calmo: Se vi toccate insieme è un incontro, e non vale. Al terzo incontro la stoccata va contro chi si è buttato su un colpo già partito. Così imparate la pazienza.
giudice/calmo: Trenta scudi al primo. E la sala, come da bando.
orsola/calmo: Respira. Hai letto tutte le loro spade.
[pubblica] orsola/sorride: E guarda laggiù. Baldo ha portato mezzo porto.
[silenzio] orsola/pensa: Mio padre stanotte non ha dormito. Tu ne sai qualcosa?` },
  { id: 'berto2', cap: 6, festa: 1, ob: 'Primo assalto: Berto', in: 'piazza', chi: 'berto', qui: { giudice: 8, berto: 11.4, orsola: 5.6, ercole: 4.8 }, d: `
berto/ride: Te l’avevo detto che ci si rivedeva! Il quartiere mi ha firmato pure sul grembiule.
[bertoRiposo] berto/calmo: Ho dormito, stavolta. Per colpa tua. E ho imparato una cosa: a volte parto e poi non parto. Vedrai.
[bertoStanco] berto/calmo: Ho chiuso il forno un giorno, per dormire. Stavolta non ho scuse.`, gara: { avv: 'berto2', meta: 5 }, ok: `
berto/triste: E va bene. Il forno resta com’è.
[bertoRiposo] berto/sorride: Senti, una cosa sul capitano, che lo vedo tirare al mattino mentre scarico la farina. Se gli prendi il ferro adesso lo sfila. E poi tira sempre basso.
berto/ride: Vai avanti tu. Se vinci, il pane della festa lo compri da me.`, ko: `
berto/ride: Avanti io!
giudice/calmo: Il perdente può chiedere di ripetere, finché c’è luce. Usanza di qui.`, fa: { nota: ['bertoRiposo', 'rocco2', 'sfila'] } },
  { id: 'rocco2', cap: 6, ora: 'giorno', festa: 1, ob: 'Secondo assalto: il capitano Rocco', in: 'piazza', chi: 'rocco', qui: { giudice: 8, rocco: 11.6, baldo: 13.2, orsola: 5.6 }, d: `
rocco/calmo: Fammi una cortesia. Se cado per il ginocchio, non darmi la mano. Mi alzo da solo.
io/calmo: E se vinci?
rocco/calmo: Undici buste. Le ho già scritte. Mancano solo i soldi dentro.
: Le ha davvero, le buste. Spuntano dalla giubba, legate con lo spago.
? Se vinco io, metà premio va nelle tue buste. > promessa
? Ognuno combatte per i suoi, capitano. > niente
[promessa] rocco/duro: Non lo chiedevo.
[promessa] io/calmo: Lo so. Per questo te lo dico prima.
[niente] rocco/calmo: Giusto. È quello che avrei detto anch’io.`, gara: { avv: 'rocco2', meta: 5 }, ok: `
rocco/sorride: Bene. Se devo perdere, meglio così che contro un attore.
[promessa] rocco/calmo: Quella cosa di prima. Tieni la parola se vuoi. Io non la ripeto in giro.`, ko: `
rocco/calmo: Il ferro te lo offro ancora. Ma adesso so che cosa ci fai.` },
  { id: 'ponte2', cap: 6, ora: 'sera', festa: 1, ob: 'Prendi un po’ d’aria sul ponte', in: 'ponte', chi: 'elena', qui: { elena: 11.2 }, d: `
elena/calmo: Domani si finisce. Io ho battuto il tuo attore.
io/sorride: Quante volte ti ha ingannato?
elena/calmo: Due. Poi gli ho guardato le ginocchia.
[!silenzio] elena/pensa: Mio padre stasera canticchia. Non sapevo che sapesse una canzone.
[!silenzio] elena/triste: Da bambina contavo i bottoni delle spade invece delle pecore. Credevo che lui… Lo credevo anch’io, capisci?
[!silenzio] io/calmo: Adesso puoi contare le pecore.
[!silenzio] elena/ride: Domani no. Domani conto le tue stoccate.
[silenzio] elena/pensa: Tu sai qualcosa di quella sera. Ti si vede in faccia. Le facce si leggono come le spade.
[silenzio] io/triste: Dopo il torneo, Elena.
[silenzio] elena/triste: Tutti dicono dopo. È vent’anni che è dopo.
elena/calmo: Una cosa sola. Domani controllo il tuo bottone. E tu il mio.
io/calmo: Tre volte.` },
  { id: 'semiM', cap: 6, ora: 'giorno', festa: 1, se: 'corradoParla', ob: 'Semifinale: Matthias', in: 'piazza', chi: 'matthias', qui: { giudice: 8, matthias: 11.4, anselmo: 13, orsola: 5.6, corrado: 14.6 }, d: `
matthias/sorride: Ho scritto a mia sorella. «Domani tiro contro una persona che conosco». È una bella frase, no?
matthias/calmo: Ho pensato molto alla porta. Adesso guardo prima chi c’è dietro.
corrado/ride: Fiore! Mio padre ha urlato per due giorni. Poi ha chiesto quanto costa una stanza a Padova!`, gara: { avv: 'matthias2', meta: 5, errore: 1 }, ok: `
[sincero] matthias/calmo: Prima hai detto la verità. Non dovevi. Questo lo scrivo grande.
matthias/triste: Niente viaggio, allora. Fra Anselmo ha molte bende.
anselmo/calmo: E un letto. E una zuppa. La neve si scioglie, Matthias.`, ko: `
matthias/calmo: Paziente è chi aspetta la cosa giusta. Lei oggi aspetta la cosa sbagliata.` },
  { id: 'semiC', cap: 6, ora: 'giorno', festa: 1, se: 'corradoResta', ob: 'Semifinale: Corrado Altieri', in: 'piazza', chi: 'corrado', qui: { giudice: 8, corrado: 11.4, altieri: 13, tommaso: 14, orsola: 5.6 }, d: `
corrado/triste: Sono arrivato in semifinale. Mio padre è felicissimo. È terribile.
altieri/calmo: Un Altieri non chiacchiera con l’avversario.
corrado/calmo: Ho passato le notti a pensare alla sua cavazione. Adesso la rincorro. Una volta su due.`, gara: { avv: 'corrado2', meta: 5, errore: 1 }, ok: `
[sincero] corrado/stupore: Ha detto che la macchia era sua. Davanti a tutti. Si può fare, allora.
corrado/calmo: Papà. Ho perso, e devo dirti una cosa sulle piante.
altieri/stupore: Sulle che?
: Si allontanano verso la loggia. Il conte gesticola. Poi, piano piano, gesticola meno.`, ko: `
corrado/imbarazzo: Mi scusi. Ho vinto di nuovo.
tommaso/calmo: Le corre dietro alla seconda linea. A volte, basta che non ci sia una seconda linea.` },
  { id: 'finale', cap: 6, ora: 'giorno', festa: 1, ob: 'La finale: Elena Morosi', in: 'piazza', chi: 'elena', qui: { giudice: 8, elena: 11.4, gaspare: 13, orsola: 5.6, ercole: 4.6, altieri: 14.2 }, d: `
: La piazza è piena fino ai gradini. Qualcuno ha portato le sedie da casa.
elena/calmo: Il bottone.
io/calmo: A posto. Il tuo?
elena/calmo: A posto. Di nuovo.
io/sorride: A posto. Di nuovo.
elena/sorride: Bene. Adesso non ti conosco più.
giudice/calmo: Morosi per i Costanti. Landi per la Sala del Ponte. In guardia!`, gara: { avv: 'elena', meta: 5, ultima: 1 }, ok: `
giudice/calmo: Quinta stoccata. Vince Landi. Vince la Sala del Ponte!
elena/ride: Alla fine hai fatto due volte la stessa cosa. E io aspettavo la terza!
io/ride: Lo so. La terza l’aspettavo anch’io.`, ko: `
giudice/calmo: Quinta stoccata. Vince Morosi, per i Costanti.
elena/calmo: Sei la prima persona contro cui ho avuto paura. Lo dico adesso, che è finita.
io/sorride: Io ho avuto paura tutto il tempo.` },
  { id: 'epilogo', cap: 6, ora: 'sera', ob: 'Torna alla Sala del Ponte', in: 'sala', p: 7, qui: { ercole: 5.8, orsola: 8.6, nino: 10.8, elena: 3.8 }, d: `
[vinta] : La chiave della sala è piccola, per essere una chiave da dieci anni. Orsola la appoggia sul tuo banco.
[persa] : Il Consiglio ha dato la sala ai Costanti. Orsola stacca le spade dal muro, una alla volta, e tu le avvolgi nella tela.
[pubblica] [vinta] orsola/sorride: Sulla porta adesso c’è scritto Orsola Sandri. Il conte dice che è irregolare. Gli ho detto di venire a discuterne con la spada.
[pubblica] [persa] : Bussano. È Gaspare, con il cappello nuovo.
[pubblica] [persa] elena/sorride: Mio padre ha firmato un foglio. La sala è nostra per dieci anni. E noi ve la prestiamo. Per dieci anni.
[pubblica] [persa] orsola/stupore: Perché?
[pubblica] [persa] elena/calmo: Dice che un vecchio in piazza gli ha ridato il nome. Una sala gli sembra poco.
[maestri] [vinta] orsola/sorride: Tommaso vuole il martedì. Baldo il giovedì, e dice che le finestre fanno corrente. Lucrezia quando le pare.
[maestri] [persa] orsola/calmo: Baldo ha trovato un magazzino al porto. Tommaso insegnerà lì, e anche Lucrezia. Anselmo dice che il tetto perde, quindi è già una scuola.
[maestri] [persa] elena/calmo: Mio padre viene il giovedì. A lezione, dice. Io credo che venga per la compagnia.
[silenzio] [vinta] : Le finestre sono le stesse, le spade anche. I vecchi allievi non sono venuti alla festa. Nessuno ha chiesto perché.
[silenzio] [vinta] ercole/triste: Abbiamo salvato i muri. Domani vado da Tommaso. Domani davvero. Mi accompagni tu, che da solo mi fermo sul ponte?
[silenzio] [vinta] io/calmo: Domani. Alle otto. Vengo a prenderti io.
[silenzio] [persa] ercole/triste: Ho aspettato vent’anni per non perdere la sala. E l’abbiamo persa lo stesso.
[silenzio] [persa] io/calmo: Allora non c’è più niente da aspettare.
[silenzio] [persa] ercole/calmo: No. Prendimi il mantello. Tommaso abita ancora sopra la piazza?
[promessa] [vinta] : Undici buste partono la mattina dopo, con il carro del sale. Dentro c’è la metà di trenta scudi. Rocco le ha contate due volte, poi ha guardato fuori dalla finestra.
[promessa] [persa] : Rocco passa a salutare. Ha venduto la sciarpa rossa e riempito quattro buste su undici. «Le altre a primavera», dice. E gli credi.
[corradoParla] : Da Padova arriva una lettera di Corrado. Dentro, schiacciato fra due fogli, c’è un fiore che nessuno in sala sa nominare.
[corradoResta] : Corrado è ancora a Valsera. A cena disegna foglie sul bordo del tovagliolo. Il conte, ogni tanto, chiede che pianta è.
[sincero] nino/ride: Al mercato raccontano ancora di quando hai detto al giudice che la macchia era tua. Ogni volta la macchia è più grande.
nino/pensa: Fiore, e la tua spada? Che cosa racconta, la tua?
: La prendi dal muro. Tacche vicino alla coccia, qualcuna a metà. Un graffio lungo. La punta coperta, e il bottone a posto.
io/sorride: Che qualcuno l’ha guardata bene.` }
];
// chi sta dove quando la tappa non dice altro: [dal capitolo, luogo, x]
export const DOVE = {
  ercole: [[0, 'sala', 3.4]], orsola: [[0, 'sala', 9.2]], nino: [[0, 'sala', 10.4]], berto: [[0, 'piazza', 3.7]], tommaso: [[1, 'palazzo', 6]], corrado: [[1, 'palazzo', 9]], baldo: [[1, 'porto', 4.8]], rocco: [[2, 'porto', 9.6]], anselmo: [[1, 'chiostro', 7.2]], matthias: [[1, 'chiostro', 3]], lucrezia: [[2, 'teatro', 5.4]], ippolito: [[2, 'teatro', 8.8]], gaspare: [[1, 'costanti', 6.6]], elena: [[1, 'costanti', 9.2]]
};
// due parole quando la storia non passa di lì: [da quale tappa, testo]
export const PAROLE = {
  ercole: [['banco', 'ercole/calmo: Senti la mola? Se canta è dritta. Se si lamenta c’è una crepa.'], ['tommaso', 'ercole/pensa: Tommaso Vela. Come sta? No, lascia. Me lo dirà lui, un giorno.'], ['firma2', 'ercole/calmo: Baldo parla troppo. Ha sempre parlato troppo. Che cosa ti ha detto?'], ['campo', 'ercole/calmo: Tu tira. Io ascolto i piedi.']],
  orsola: [['banco', 'orsola/calmo: Guarda la mano, poi la gamba, poi la faccia. In quest’ordine.'], ['tommaso', 'orsola/sorride: Se vuoi provare qualcosa, sono qui. Tanto dormire non dormo.'], ['campo', 'orsola/calmo: Se perdi la misura, un passo indietro. Non è una vergogna, è un’idea.']],
  nino: [['banco', 'nino/sorride: Quando divento grande tiro anche basso.'], ['tommaso', 'nino/stupore: È vero che in piazza c’è un maestro che insegna a ballare con la spada?']],
  berto: [['banco', 'berto/calmo: Pane? Quello di ieri è scontato, quello di oggi è buono.'], ['tommaso', 'berto/sorride: Dormi, Fiore. Te lo dice uno che non lo fa.'], ['semiM', 'berto/ride: Ho venduto tutto prima delle nove. Viva San Martino.']],
  tommaso: [['tommaso', 'tommaso/calmo: Il polso, sempre il polso. Il braccio è un signore, il polso lavora.']],
  corrado: [['tommaso', 'corrado/calmo: Questa sulla finestra è una salvia. No, non si suona, si annaffia.']],
  baldo: [['tommaso', 'baldo/duro: Merce? Niente merce? Allora circolare.'], ['firma2', 'baldo/calmo: Sale, sale, ancora sale. E poi dicono che la vita non ha sapore.']],
  rocco: [['baldo', 'rocco/calmo: Il ginocchio dice che piove. Di solito ha ragione lui.']],
  anselmo: [['tommaso', 'anselmo/calmo: Se cammini, cammina verso il pozzo. L’acqua serve sempre.']],
  matthias: [['tommaso', 'matthias/pensa: «Pioggia» si dice pioggia. E «pioggia piccola»? Pioggerella! Che bella lingua inutile.']],
  lucrezia: [['baldo', 'lucrezia/sorride: Stasera si recita. Se non hai soldi, entra dal retro come tutti.']],
  ippolito: [['baldo', 'ippolito/calmo: Il segreto del capitano è la voce. Il resto è cartapesta.']],
  gaspare: [['tommaso', 'gaspare/duro: Le lezioni sono finite. Buona giornata.'], ['campo', 'gaspare/calmo: Bella mattina, per tirare. Poco vento.']],
  elena: [['tommaso', 'elena/calmo: La lama va benissimo. Fin troppo dritta. Adesso si vede quando sbaglio io.'], ['campo', 'elena/calmo: Dopo. Adesso guardo gli altri.']]
};
export const leggi = t => { const O = []; let sc = null; for (let r of (t || '').split('\n')) { r = r.trim(); if (!r) continue; const c = []; let q; while ((q = /^\[(!?\w+)\]\s*(.*)$/.exec(r))) { c.push(q[1]); r = q[2]; } if (r[0] === '?') { const [, x, s] = /^\?\s*(.*?)\s*>\s*(\w+)$/.exec(r); if (!sc) O.push(sc = { k: 'scelta', c, o: [] }); sc.o.push([x, s]); continue; } sc = null; const m = /^(\w*)(?:\/(\w+))?\s*:\s*(.*)$/.exec(r); if (!m) throw new Error('non capisco: ' + r); O.push({ k: 'dice', c, chi: m[1] === 'io' ? 'fiore' : m[1], es: m[2] || 'calmo', t: m[3] }); } return O; };
export const vale = (c, seg) => (c || []).every(k => k[0] === '!' ? !seg[k.slice(1)] : seg[k]);
