// Risposte per tipo di cosa, diverse per ognuno dei tre: u. = ci mette le mani · c. = ci prova con un oggetto · x. = gli oggetti fra loro · h. = i consigli (domanda e tre gradini)
const P = (k, ...r) => `## ${k}\n${r.join('\n--\n')}\n`;
const mani = {
  pietra: { bice: ['È pietra. Ho spinto. Ha vinto lei.', 'Solida. Mi fido delle cose solide.', 'Freddo. Mi piace, sveglia.'], tommaso: ['Pietra originale. Questa volta è vero.', 'La accarezzo come se la conoscessi. Fa scena.', 'Non si muove. In settecento anni è stata la sua forza.'], nives: ['Tiene. Lo segno.', 'Un po’ di muschio. Domani lo tolgo.', 'La pietra non chiama mai la portineria. Per questo mi piace.'] },
  legno: { bice: ['Legno buono. Regge anche una con la spada.', 'Scricchiola. Gli ho chiesto scusa.', 'Se giuro di non romperlo, di solito si rompe.'], tommaso: ['Noce del Trecento. O una cosa che gli assomiglia.', 'C’è scritto «non toccare». L’ho scritto io.', 'Un po’ di cera, un po’ di chiacchiere, e sembra nuovo.'], nives: ['Una vite lenta. Stretta.', 'Ballava. Adesso non balla più.', 'Ci passo il fazzoletto. Ecco.'] },
  metallo: { bice: ['Ferro. Parliamo la stessa lingua.', 'Suona bene. Non come una spada, ma bene.', 'Ci ho battuto le nocche. Meglio le nocche del nemico.'], tommaso: ['Fa «ding». Ai bambini piace il «ding».', 'Lascio un’impronta. Fra cent’anni la studieranno.', 'Freddo e autentico. Come il mio ufficio.'], nives: ['Un filo di ruggine. Olio e pazienza.', 'Ha bisogno di una ripassata. Come tutti.', 'Non è rotto. È stanco.'] },
  carta: { bice: ['So leggere. Piano, ma so leggere.', 'La carta mi mette in soggezione. Non si sa dove colpirla.', 'La rimetto dritta. Così sta in riga.'], tommaso: ['La sfoglio con aria competente.', 'Se manca una pagina, la racconto.', 'Profuma di vecchio e di colla. È il mio profumo preferito.'], nives: ['La rimetto in ordine. Per data.', 'Carta. Se non è firmata, è solo carta.', 'La leggo due volte. La seconda si capisce sempre perché l’hanno scritta.'] },
  stoffa: { bice: ['Morbido. Non mi serve, ma è morbido.', 'Ho paura di impigliarmi con gli speroni. Non ho gli speroni, ma la paura sì.', 'Un nodo. L’ho sciolto. Speriamo che non reggesse niente.'], tommaso: ['La stoffa si tocca con gli occhi. È la regola. È dura.', 'Sistemo una piega. Era una piega storica.', 'Polvere del Settecento. Etciù. Del Settecento.'], nives: ['Una sbattuta e torna come prima.', 'Si è scucito un angolo. Ho l’ago in guardiola.', 'Sessanta gradi. No, trenta.'] },
  fragile: { bice: ['Meglio di no. Ho la mano della spada.', 'L’ho sfiorato. È ancora intero. Sono contenta.', 'Giuro di non toccarlo. Ecco, così è più facile.'], tommaso: ['È assicurato, ma non per me.', 'Trattengo il fiato. Lo faccio fare anche ai gruppi.', 'Tintinna. Va bene. Va tutto bene.'], nives: ['Una ditata. La tolgo.', 'Se si rompe, l’ho visto intero alle otto. È agli atti.', 'Lo raddrizzo di un dito. Adesso respira.'] },
  cibo: { bice: ['Una scudiera chiede, prima di mangiare. Ho fame. Non chiedo.', 'Ha un buon odore. Sto pensando a Oretta che mi guarda le mani.', 'Più tardi. Dopo la vittoria.'], tommaso: ['Ho già pranzato con un cracker. Sono sazio di ricordi.', 'Se lo mangio, poi lo devo pagare. Lasciamo stare.', 'Sembra buono. Sembrava buono anche ieri.'], nives: ['Lascio lì. È di qualcuno, e so di chi.', 'Una mollica. Via.', 'Mangio alle otto. Sono le meno venti.'] },
  verde: { bice: ['Una foglia fresca. La metto nell’elmo. Non ho l’elmo. La lascio lì.', 'Profuma di mattina.', 'Se sto ferma, sembro di guardia a un fiore.'], tommaso: ['Pianta locale. Il nome lo invento dopo.', 'Una foglia è venuta via da sola. Quasi.', 'Verde. In tutte le mie visite, è il punto che piace di più.'], nives: ['Ha sete. Domattina acqua.', 'Tolgo una foglia secca. Una per giorno.', 'Cresce senza chiedere il permesso. Per questa volta.'] },
  acqua: { bice: ['Fredda e buona. Mi sono bagnata la manica.', 'C’è una faccia in fondo. È la mia. Sembra seria.', 'Ho gridato «oh». Ha risposto «oh». Ben educato.'], tommaso: ['Ci si buttano le monete. Ne ripesco abbastanza per il caffè.', 'Mi sporgo. No. Mi risporgo indietro.', 'Dico sempre che è senza fondo. Ha un fondo. Ci sono anche due ombrelli.'], nives: ['Niente acqua. Meglio, niente perdite.', 'Ci guardo dentro. Lui guarda me.', 'Asciutto. Lo segno ogni mese, da trent’anni.'] },
  bestia: { bice: ['Gli ho teso la mano. L’ha annusata. Siamo pari.', 'Non si spaventa. Lo rispetto.', 'Gli ho dato del tu. Forse era presto.'], tommaso: ['Ci guardiamo. Uno di noi due non è a suo agio.', 'Dico che è lì da secoli. Lui non smentisce.', 'Meglio di no: gli animali capiscono quando racconto.'], nives: ['Sta bene dove sta.', 'Non è a norma, ma non dà fastidio.', 'Gli faccio un cenno. Lui me ne fa un altro.'] },
  roba: { bice: ['L’ho sollevato, l’ho guardato sotto, l’ho rimesso. Niente nemici.', 'Non so a che cosa serve. Ma se attacca, sono pronta.', 'È dove deve stare. Anch’io.'], tommaso: ['Ne farei una tappa della visita. Breve.', 'Lo sposto di un centimetro. Ecco. Un’altra epoca.', 'Non fa niente. In compenso lo fa da molto.'], nives: ['Ha il suo posto. È questo.', 'Controllato. Domani lo ricontrollo.', 'Nessuno l’ha reclamato. Per ora.'] },
};
const prova = {
  pietra: { bice: ['Pietra contro questo. La pietra non se n’è accorta.', 'Non serve a niente, però ho provato con onore.', 'Non è così che si batte un muro.'], tommaso: ['Lo appoggio alla pietra. Sembra un’installazione.', 'No. Però che bel contrasto.', 'Se lo lascio qui, domani qualcuno lo fotografa.'], nives: ['No. Lascia il segno, e il segno poi lo pulisco io.', 'Non è l’attrezzo giusto.', 'Pietra e questo: due pratiche diverse.'] },
  legno: { bice: ['Non ci sta, non si apre, non si arrende. Lascio perdere.', 'Il legno ha scricchiolato. Vuol dire no.', 'Ho provato di dritto e di taglio. Niente.'], tommaso: ['Lo poso, faccio un passo indietro, lo riprendo.', 'Non c’entra. Ma se qualcuno chiede, è una tradizione.', 'Graffierebbe il noce. O quello che è.'], nives: ['Non serve qui. Servirà altrove.', 'Lo tolgo subito, che si confonde.', 'No. E poi va rimesso a posto due volte.'] },
  metallo: { bice: ['Ha fatto «clang». Bello. Inutile, ma bello.', 'Ferro contro questo: non è un duello, è un malinteso.', 'Non si piega nessuno dei due.'], tommaso: ['«Ding». Basta così.', 'Non succede niente, ma con un certo stile.', 'Ho paura che il ferro sia più vero di me.'], nives: ['Non è la misura.', 'Ferro e questo non si parlano.', 'Ho provato. È già stretto.'] },
  carta: { bice: ['Non si combatte la carta. Si perde tempo e si perde.', 'Rischio di strapparla. Una scudiera non strappa.', 'Non dice niente di questo, nemmeno in piccolo.'], tommaso: ['Come segnalibro è un po’ ingombrante.', 'Non è citato nel testo. Potrei citarlo io.', 'La carta è delicata, e io ho già una lettera di richiamo.'], nives: ['Non si allega.', 'Senza protocollo non vale.', 'Lascio la carta com’è. Così è agli atti.'] },
  stoffa: { bice: ['Avvolgerlo? No. Non è un neonato.', 'La stoffa cede. Non è una vittoria.', 'Si è impigliato. Un momento. Ecco.'], tommaso: ['Sta bene coi colori. Ma non serve.', 'Lo copro, lo scopro. Niente magia.', 'La stoffa è del Trecento, la macchia sarebbe di oggi. No.'], nives: ['Macchierebbe.', 'Non si pulisce così.', 'Lo tolgo prima che faccia la piega.'] },
  fragile: { bice: ['No. Si romperebbe, e poi dovrei giurare di non essere stata io.', 'Troppo sottile per me.', 'L’ho avvicinato. Ha tremato. Ho capito.'], tommaso: ['Vetro. Io. Questo. No.', 'Un passo ancora e vado in pensione prima.', 'Ho visto tutta la mia carriera in un riflesso.'], nives: ['Se si rompe devo compilare tre moduli.', 'No, e lo dico anche per lui.', 'Con le cose fragili ci vuole meno roba, non di più.'] },
  cibo: { bice: ['Non si gioca con la roba da mangiare. Lo diceva mia madre, e lo dice la mia pancia.', 'Non credo che lo migliori.', 'Dopo non lo mangerebbe nessuno. Tranne la capra.'], tommaso: ['Accostamento audace. No.', 'Neanche Oriana lo servirebbe.', 'Il cibo è un’altra visita.'], nives: ['Igiene.', 'Non lì sopra.', 'Se cade dentro, poi chi lo spiega?'] },
  verde: { bice: ['La pianta non ne ha bisogno.', 'Non mette radici.', 'L’ho posato fra le foglie. Una foglia mi ha guardata male.'], tommaso: ['Non cresce niente. Aspetto. Niente.', 'Sembra un frutto molto deluso.', 'La natura fa da sé. Io no, ma lei sì.'], nives: ['Quella pianta ha già i suoi pensieri.', 'Non è concime.', 'Lo tolgo dal vaso prima che lo vedano.'] },
  acqua: { bice: ['Se cade lì dentro, devo andarlo a prendere. E poi lo racconta Folco.', 'Non lo butto. Non mi ha fatto niente.', 'No. Il pozzo prende e non rende.'], tommaso: ['Ho già perso un ombrello così. Due.', 'Lì dentro? E poi con che faccia?', 'Splash. L’ho solo pensato.'], nives: ['Quello che cade nel pozzo diventa una pratica.', 'Con questo non si pesca niente.', 'Lì sotto ci arriva, ma non torna.'] },
  bestia: { bice: ['L’ha annusato. Ha detto di no, a modo suo.', 'Non gli interessa. Beato lui.', 'Lo offro con rispetto. Con rispetto rifiuta.'], tommaso: ['Mi guarda come un critico.', 'Non vuole. Neanche se glielo racconto bene.', 'Ha girato la testa. Conosco quel gesto.'], nives: ['Non lo vuole. Ha ragione.', 'Se lo mangia, sono guai per tutti e due.', 'Lo tengo io.'] },
  roba: { bice: ['Non c’entra. Ma ho provato senza esitare.', 'Niente. Avanti il prossimo.', 'Ho aspettato un segno. Non è arrivato.'], tommaso: ['Ci voleva un’idea. Questa era un’altra cosa.', 'No. Però per un attimo ci ho creduto.', 'Potrei dire che funziona. Ma non mi sta guardando nessuno.'], nives: ['Non è questo il caso.', 'Provato. Non serve. Rimesso in tasca.', 'Ogni cosa al suo posto. Non è questo.'] },
  porta: { bice: ['Di lì ci passo io. Quello no.', 'La porta è aperta. Non occorre convincerla.', 'Basta camminare. In quello sono brava.'], tommaso: ['È un passaggio. Si passa.', 'Lo mostro alla porta. La porta non fa commenti.', 'Prego, da questa parte. Lo dico anche a me.'], nives: ['Di lì si passa e basta. E si chiude.', 'Non tenga la porta aperta con la roba. È il punto nove.', 'La porta è a posto.'] },
};
const G = (k, T) => Object.entries(T).flatMap(([t, E]) => Object.entries(E).map(([e, L]) => P(`${k}.${t}.${e}`, ...L.map(x => `${e}: ${x}`)))).join('');
export default G('u', mani) + G('c', prova) + `
## x.oggetti.bice
bice: Li ho messi vicini. Non si conoscono.
--
bice: Uno più uno fa due. Qui fa uno e uno.
--
bice: Ho stretto forte. Non sono diventati una cosa sola.
--
bice: No. Ma avevo una faccia molto decisa.
## x.oggetti.tommaso
tommaso: Insieme fanno un bel titolo. E basta.
--
tommaso: Ho provato a incastrarli. Uno dei due si è offeso.
--
tommaso: In un'altra versione della storia funziona. In questa no.
--
tommaso: No. Peccato, avevo già la didascalia.
## x.oggetti.nives
nives: Non combaciano.
--
nives: Con abbastanza colla si unisce tutto. Ma poi va staccato.
--
nives: Questi due non lavorano insieme. Capita anche alle persone.
--
nives: No. Ognuno in una tasca.
## x.stesso
Con sé stesso non ha molto da dirsi.
## h.torre
Come si entra tutti e tre nella torre?
eufemia: Ognuno di voi ha la sua torre, in cima alle mura. Quella di Bice è già aperta.
eufemia: La chiave ce l'ha Bice, e le altre due serrature sono ancora le stesse di allora. Ma la chiave è una sola.
eufemia: Bice mi dà la chiave, e io la mando a Tommaso. Lui apre dalle mura, poi la ridà a me per Nives. Dentro, parlate con Radamante.
## h.legge
Che cosa può legare Radamante per sempre?
eufemia: Con la forza ci ho già provato io. Chiedimi che cosa dice la legge della magia.
eufemia: Un mago che deve dei soldi non può alzare un dito. Bisogna trovargli una spesa. Che cosa ha, lui, che costa?
eufemia: Nives, chiedi al ragionier Sforza di chi è la torre, e come si fa a darle un padrone. Il modulo che ti dà va mandato a Bice.
## h.atto
Come si fa a scrivere l'atto?
eufemia: Serve qualcuno che nel milletrecentoventisei sappia scrivere bene. In biblioteca ce n'è uno.
eufemia: Frate Anselmo ha paura di una lettera sola. Oggi, in cortile, una bambina ha qualcosa che la disegna dritta.
eufemia: Tommaso deve farsi dare la mascherina e mandarla a Bice, che la porta ad Anselmo. Poi il modulo.
## h.mascherina
Come si convince la bambina?
eufemia: Vuole una storia vera, con una femmina che combatte. Tommaso di vere non ne ha.
eufemia: Però ne conosce una che combatte per mestiere.
eufemia: Tommaso, vieni al camino e chiedi una storia a Bice. Poi torna dalla bambina.
## h.firma
Come si fa a far firmare Radamante?
eufemia: Bice non sa mentire, ed è una fortuna: lui le bugie le sente.
eufemia: Sceglie lei quale verità dire. Vera e con garbo. Lui si vergogna di non avere una casa sua.
eufemia: Che la torre è sua. Che è l'unico ad abitarla. Che avrà quello che spetta a ogni padrone.
## h.voti
Come si trovano i voti contro il mago?
eufemia: Nives, fai il giro e chiedi a ognuno come vota, e perché. A ognuno manca una cosa.
eufemia: Quelle cose si sono perse oggi, o nel milletrecentoventisei. Si restituiscono là, e nel duemilacentoventisei nessuno le rimpiange più.
eufemia: Per superare i cinquecentouno servono Ersilia, il professor Rota e almeno uno fra Dalia, Guelfo e Leone.
## h.coniglio
Come si restituisce il coniglio a Ersilia?
eufemia: È caduto nel pozzo quando lei aveva sette anni. Oggi c'è la grata, ma fra cent'anni il pozzo è secco.
eufemia: Ha tre medaglie di latta. Baldo ha una corda lunga. Leone, in cantina, ha una cassa rotta con dentro una calamita.
eufemia: Bice manda la corda a Nives. Nives smonta la cassa col cacciavite, lega la calamita alla corda e pesca. Il coniglio va a Tommaso, e lui lo dà alla bambina.
## h.pace
Come si fa a mettere pace fra i Bardi e i Ghini?
eufemia: Tutto nacque da un berretto, nel milletrecentoventisei. Se fosse saltato fuori quella settimana…
eufemia: La vetrina di oggi dice in quale buca lo trovarono. Ma dentro c'è una gazza che becca, e Nives ha dei buoni guanti.
eufemia: Nives manda i guanti a Bice, che li usa sulle buche nel muro. Poi il berretto a Baldo, che deve dire a Ghina la verità.
## h.liuto
Come si salva il liuto di Folco?
eufemia: L'ha rovinato l'umido del pozzo. Doveva stare all'asciutto.
eufemia: Leone ha una custodia che non usa più.
eufemia: Nives chiede la custodia a Leone e la manda a Bice. A Folco bisogna spiegare che cosa succede a un liuto bagnato.
## h.torta
Come si fa la torta di Pietralta?
eufemia: Dalia ha tutto, tranne le cotogne del cortile. L'albero andava piantato molto prima.
eufemia: Oretta dà una cotogna a chi le porta la cosa che pizzica: al bar di Oriana ce n'è un cestino. E la spada apre le cotogne. Ma attenti alla capra: ci vuole una gabbia di ferro.
eufemia: Tommaso manda il pepe a Bice, e lei lo porta a Oretta. Nives manda a Bice il portaombrelli dell'atrio. Bice lo mette nell'aiuola, e poi ci pianta i semi.
## h.camino
Come si riaccende il camino?
eufemia: Mi senti appena, lo so. Quello della sala è chiuso, ma lui gli altri camini li ha lasciati aperti.
eufemia: Le cucine. In quella di Bice c'è un muro sottile fra le due cappe. In quella di Oriana il forno non tira. In quella di Dalia ci vuole un permesso.
eufemia: Bice trova la mazza nella cantina buia, col mio lume, e apre il muro. Tommaso chiede a Oriana di accendere. Nives prende il foglio da Dalia, due firme, e accende il fuoco dietro il fornello.
## h.conto
Come si mettono in conto a Radamante ottocento anni di torre?
eufemia: Qualcuno deve cominciare a segnare le spese nel milletrecentoventisei. E la contessa ama i conti.
eufemia: Bice porta l'atto firmato alla contessa. Poi il libro arriva fino a Carla, che ci tiene sopra lo schermo: al suo posto vuole una cosa alta uguale.
eufemia: Tommaso prende un catalogo nella sala, lo scambia col libro, trova le bollette nelle vecchie prigioni e porta tutto al signor Walter.
## h.libro
Come arriva il libro fino a Nives?
eufemia: Dal camino no: salterebbe cent'anni. Ci vuole qualcuno che lo tenga, un giorno alla volta.
eufemia: Qualcuno di oggi che ci sarà ancora nel duemilacentoventisei. Molto preciso, e che ti debba un favore.
eufemia: Tommaso dà il libro in pari alla bambina, dopo averle riportato il coniglio. Poi Nives lo chiede alla signora Ersilia, e lo porta al ragioniere.
## h.assemblea
Che cosa manca per cominciare l'assemblea?
eufemia: Due cose: il conto della torre, e più di cinquecento millesimi contro.
eufemia: Il ragioniere fa la somma se gli porti l'ultimo quaderno di Ersilia. Per i voti, chiedi in giro chi vota ancora per il mago.
eufemia: Quando il conto è fatto e i contrari bastano, Nives dice al ragionier Sforza che si può cominciare.
## h.obiezioni
Come si risponde alle tre obiezioni?
eufemia: Il minuto l'ha fermato solo a casa di Nives. Bice e Tommaso si muovono ancora, e il camino della cucina è acceso.
eufemia: «Non è mia»: il conto ce l'ha già Nives. «Mai invitato»: chi invitava, nel milletrecentoventisei? «Mai un sollecito»: chi scrive le lettere, oggi?
eufemia: Bice chiede l'invito alla contessa. Tommaso chiede il sollecito a Carla. Tutti e due lo danno a me per Nives, e lei li mostra a Radamante.
`;
