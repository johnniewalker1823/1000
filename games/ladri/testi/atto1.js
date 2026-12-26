// Atto primo: la notte dell'esame.
// ## nome del brano · > frase che si sceglie (la dice Milo) · >* si sceglie ma non si dice · chi(espressione): battuta · senza «chi» parla Milo · _: didascalia
// [ … ] regia: +oggetto −oggetto !fatto vai:scena suono:nome · -- la volta dopo si dice quest'altro
export default `
## intro
[atto:1]
_: Ormeza, una notte di marzo. Nel retro del «Gancio dritto».
ottoline: Milo Tarr. Diciannove anni, figlio di Tarr delle serrature. Perché vuole fare il ladro?
milo: Perché a fare il fabbro sono negato.
ottoline: E a rubare?
milo: Non ho mai provato.
ottoline(pensoso): Un candidato sincero. È la prima volta, e non so se mi piaccia.
perpetua: A me piace. L'orologio è indietro di dieci minuti, però.
milo(sorpreso): Quello è il mio orologio.
perpetua(contento): Tieni. Te l'ho rimesso a posto.
ottoline: La signorina Vane dà l'esame domani notte. Lei stanotte. È lo stesso da duecento anni: la campana del porto, il ritratto dell'ammiraglio, l'oca del giudice.
ottoline: In quest'ordine si dice. Si fa nell'ordine che si può. Le voglio su questo tavolo prima dell'alba.
milo: E l'alba a che ora è?
ottoline: Quando lei ha finito. Non siamo barbari.
milo: I proprietari lo sanno?
ottoline: Da duecento anni. Si lamentano del livello.
milo: C'è qualche regola?
ottoline: Una. Un furto di cui nessuno si lamenta non è un furto: è un trasloco. Voglio una denuncia, o almeno uno che ci resti male.
[suono:metallo]
ottoline: Questi sono i grimaldelli della gilda. Sa come si tengono?
milo: Dal manico.
ottoline: Quello non è il manico.
[+grimaldelli]
ottoline: E questo è il taccuino dei candidati. Ho scritto qualcosa a margine per chi si perde. Buona notte, signor Tarr.
[!partito]

## ottoline.ciao
ottoline: Il tavolo è ancora vuoto, signor Tarr.
--
ottoline: È già di ritorno. Speravo in un rumore di campana.
--
ottoline: Mi dica.
## ottoline.regola
> Mi ripete la regola?
ottoline: Un furto di cui nessuno si lamenta non è un furto. È un trasloco.
milo: E se il proprietario è contento?
ottoline: Allora lei gli ha fatto un favore. Per i favori c'è la parrocchia.
## ottoline.esame
> Quanti sono passati, prima di me?
ottoline: In duecento anni, quattrocentosei candidati. Promossi, novantuno.
milo: E gli altri?
ottoline: Gente rispettabile. Molto rispettabile. Uno non ha idea di quanto diventi rispettabile un ladro bocciato.
## ottoline.ordine
> La campana, il ritratto, l'oca. Da dove comincio?
ottoline: Da quella che le fa meno paura.
milo: La campana?
ottoline: Allora cominci dall'oca. Dopo, la campana le sembrerà una vacanza.
## ottoline.dito
>* Le guardo la mano sinistra.
ottoline: Mi guarda la mano. Fanno tutti così, poi guardano il soffitto.
milo(imbarazzato): Mi scusi.
ottoline: Fu una porta, a Cala Verna. Io avevo fretta e lei no.
--
ottoline: Il dito, di nuovo. Una scommessa. La vinsi.
milo: Aveva detto una porta.
ottoline: La scommessa era sulla porta?
milo: Non lo so.
ottoline: E allora.
--
ottoline: Un cane.
milo: Grosso?
ottoline: Piccolo. Dai cani grossi uno si guarda.
--
ottoline: L'ho prestato, e non me l'hanno reso.
milo(sospetto): Sta inventando.
ottoline: Lei crede?
--
ottoline: Un anello che non voleva venire via. Era un bell'anello.
## ottoline.via
> Torno al lavoro.
ottoline: Lo chiami esame. Per chiamarlo lavoro aspetti di riuscirci.
--
> Vado.
ottoline: Dalla porta, vedo. Un tradizionalista.
--
> Vado.
ottoline: Vada.
## ottoline.piatto1
ottoline: La campana del porto. Un graffio sul bordo, nessuno sul candidato. E Quill?
milo: Dorme.
ottoline(sorpreso): L'ha addormentato lei?
milo: In un certo senso.

## taverna.entra
marinaio: Siediti dove vuoi. Qui sotto no, qui sotto ci sono io.
## marinaio.ciao
marinaio: Siediti, siediti. Offre la casa. La casa è uscita un momento.
--
marinaio: Ancora in piedi? Il mare insegna a sedersi quando si può.
--
marinaio: Eccolo.
## marinaio.cartello
> Che cos'è quel cartello?
marinaio: «Vietato cantare La Campana». È per me. L'ho cantata qui tutte le sere, per sei anni. Poi hanno votato.
milo: E com'è finita?
marinaio: Trentuno a uno. L'uno era il cieco, che credeva di votare per il vino.
## marinaio.canzone
> Me la canta, la canzone della campana?
marinaio(triste): C'è il cartello.
milo: Allora me la dica.
marinaio(pensoso): Dirla. ...Sul dirla non hanno votato.
marinaio: «La notte grande di tempesta la campana si crepò, e da allora canta rauca a chi a casa ritornò.»
milo: Rauca?
marinaio: Come mio cognato a novembre. Gli altri porti avevano campane belle. La nostra la riconoscevi da tre miglia, nella nebbia, perché era brutta.
[!canzone]
milo: E la seconda strofa?
marinaio(contento): Ce ne sono quaranta.
milo: La prima era bellissima.
--
> Mi ripete la strofa della campana?
marinaio(contento): «La notte grande di tempesta la campana si crepò, e da allora canta rauca a chi a casa ritornò.» Ti ha preso, eh?
## marinaio.lampada
> Quella lampada ha una visiera.
marinaio: È un cappello. Dell'ammiraglio Lowe. Se lo giocò a questo tavolo con una coppia di sette e ci restò male.
milo: E lo tenete sulla lampada?
marinaio: Mi tiene la luce fuori dagli occhi. Con la luce negli occhi mi vengono in mente i creditori.
milo: Mi servirebbe quel cappello.
marinaio: Portami un'altra cosa che faccia ombra, e il cappello è tuo. Al buio no, al buio non trovo il bicchiere.
[!scambio]
## marinaio.pupazzi
> Che cosa sta facendo con quel pane?
marinaio: Pupazzetti. La mollica fresca prende la forma di qualunque cosa. Guarda: un cavallo.
milo: Sembra un pollice.
marinaio: È il mio pollice. La mollica è onesta: prende quello che trova.
[!mollica_sai]
## marinaio.mare
> Non è in mare, stanotte?
marinaio: Sono sceso a terra per una settimana.
milo: Quando?
marinaio: Avevo i capelli.
## marinaio.via
> La lascio al suo bicchiere.
marinaio: Lui non ha fretta.
--
> Buona serata.
marinaio: È quello che dico anch'io, tutte le sere.
## scambio
[suono:stoffa]
marinaio: Piano. Piano. La luce... Ecco. Questa che cos'è, una frangia?
milo: E una battaglia navale. Due, se si gira.
marinaio(contento): Allora ho anche da leggere. Prendilo, il cappello.
[-paralume] [+cappello] [!lampada_nuova]
milo: È caldo.
marinaio: Lo è stato anche con l'ammiraglio. Testa calda, carte fredde.

## perpetua.ciao
perpetua: Ecco il candidato. Com'è la notte?
milo: Appena cominciata.
perpetua: Questo fazzoletto è tuo. E anche il bottone.
milo(sorpreso): Il bottone era cucito.
perpetua(contento): Male.
[-chiave] [!chiave_presa]
perpetua: Non te la prendere, lo faccio con tutti. Se sto ferma mi si arrugginiscono le mani. Rendo sempre ogni cosa.
--
perpetua: Tieni, è il tuo taccuino.
milo: Grazie.
perpetua: Le note di Ottoline sono scritte più piccole dell'anno scorso. Invecchia anche lei.
--
perpetua: Il tuo laccio della scarpa.
milo(sorpreso): Come hai...
perpetua: Con calma.
--
perpetua: Stavolta niente. Hai le tasche tristi, Tarr.
## perpetua.prova
> Tu quando hai l'esame?
perpetua: Domani notte. Stasera ho solo guardato i posti, per non arrivare fredda.
milo: E com'erano?
perpetua: La torre, noiosa. Il giudice, meglio di no. Casa Lowe, un piacere.
## perpetua.ritratto
> Il ritratto dell'ammiraglio l'hai preso tu.
perpetua(orgoglioso): Dalla finestra. Due minuti, senza scarpe.
milo: Era il mio esame di stanotte.
perpetua: ...Ah.
milo: E la signora non ha denunciato niente. È contenta.
perpetua(sorpreso): Come, contenta?
milo: Ha aperto una bottiglia.
perpetua(arrabbiato): Le ho staccato dal muro un uomo di due metri e quella brinda? Neanche uno strillo? Un «chi va là»?
milo: Mi ha detto che facevo tardi.
perpetua(triste): Allora non è nemmeno un furto. Ho fatto un trasloco.
perpetua: Ti ho rotto l'esame, Tarr. Ti devo un ritratto. Intanto prenditi questo, che a guardarlo mi passa la fame.
[+tela] [!tela_avuta]
## perpetua.oca
> Un consiglio per l'oca?
perpetua: Restare a casa. Io mi muovo che non mi sente nemmeno il pavimento, e quella mi ha rincorsa fino alla pescheria.
milo: Ma se non ti sente nessuno.
perpetua(arrabbiato): È questo. Si volta solo quando non fai rumore.
## perpetua.mollica
> Se dovessi copiare un timbro, come faresti?
perpetua: Con la mollica. Fresca, si preme e si lascia seccare. Viene bene tutto: chiavi, sigilli, il dente d'oro di mio zio.
milo: Perché ti serviva un dente d'oro?
perpetua: A lui, serviva. Io volevo vedere se se ne accorgeva.
[!mollica_sai]
## perpetua.chiave
> Non trovo più la mia chiave di casa.
perpetua: Quale chiave?
milo: Con un cordino rosso.
perpetua(contento): Mai vista.
milo: Se per caso la vedi...
perpetua: Te la rendo. Rendo sempre tutto.
[!notato]
Lo ha detto guardandosi la tasca della giacca.
## perpetua.strillo
> In casa Lowe c'è un ritratto nuovo.
perpetua: E lei? Brinda?
milo: Gli dà la buonanotte.
perpetua(sorpreso): La buonanotte. Quindi, se quel ritratto sparisse...
milo: Credo che strillerebbe.
perpetua(contento): Tarr. Ti devo un ritratto, e quella donna mi deve uno strillo. Finisci di bere. Ci metto un quarto d'ora.
[vai:lowe]
_: Un quarto d'ora dopo, in casa Lowe.
hesper: Buonanotte, capitano. Domani le racconto il resto.
[!rubato] [suono:lama]
hesper: Capitano?
hesper(arrabbiato): AL LADRO!
[suono:strillo]
hesper(arrabbiato): AL LADRO! Tutti gli altri, sì! Questo NO!
[vai:guardia] [!hesper_guardia]
hesper: Mi hanno rubato un ritratto.
grole(sorpreso): Signora. Lei desidera... sporgere denuncia?
hesper: A voce alta.
grole: Un momento. Il modulo. La penna. Sono undici anni che... Ecco. Oggetto?
hesper: Un ritratto. Un uomo bellissimo.
grole: Connotati.
hesper: Fronte alta. Baffi curati. Lo sguardo di uno che non farebbe male a una mosca, e che alla mosca non lo direbbe.
grole: «...non lo direbbe». Cappello?
hesper: Da ammiraglio. Un po' bruciacchiato.
grole: Segni particolari?
hesper: Il secondo bottone. È allacciato storto.
grole(imbarazzato): Il secondo.
hesper: Capitano. Il suo secondo bottone...
grole(imbarazzato): È l'umidità, signora.
hesper(imbarazzato): Lo ritrovi, capitano. Ci tengo.
grole(orgoglioso): Signora, da questo momento sono sulle mie tracce.
[vai:taverna] [-hesper_guardia]
perpetua(contento): Hai sentito? Si sono accese sei finestre. SEI. Il fornaio è uscito con la pala.
milo: C'è anche la denuncia. Il capitano l'ha scritta due volte, la prima gli tremava la mano.
perpetua: Tieni. È il più bel lavoro che abbia mai fatto, e lo do a te.
milo: Perché?
perpetua: Perché l'esame stanotte è tuo, e te l'avevo rotto io. Adesso siamo pari. Non guardarmi così, prendi.
[+ritratto] [!denuncia]
## perpetua.dopo
> Senti ancora gli strilli?
perpetua(contento): Se chiudo gli occhi. Aveva un bel fiato, quella donna.
## perpetua.via
> Ci vediamo.
perpetua: Hai lasciato qui il cappello.
milo: Non ho un cappello.
perpetua: Allora di chi è questo?
--
> A dopo.
perpetua: Controlla le tasche. Per abitudine, dico.

## torre.entra
quill: No.
milo: Buonasera.
quill: Buonasera. No.
milo: Non ho ancora detto niente.
quill: È marzo, è notte, e hai la giacca di un altro. Vuoi la campana. Fammi dormire.
## quill.ciao
quill: Sei ancora qui, o sei di nuovo qui?
--
quill: Avevo quasi chiuso un occhio. Quello buono.
--
quill: Parla piano. Il piano non lo sento, ma apprezzo.
## quill.sua
> È sua, la campana?
quill: È del porto. Io la suono alle sei, a mezzogiorno e alle sei. In mezzo dormo, se mi lasciano.
milo: Alle sei del mattino la sente qualcuno?
quill: L'oca del giudice. Al primo rintocco si mette a urlare. È l'unica in città che mi ascolta.
[!sei_oca]
## quill.rubata
> Gliela rubano spesso?
quill: Ventisei volte in quarant'anni. La portano da Ismene, al banco dei pegni, e io la mattina scendo e la ricompro. Tre monete.
milo: Fanno settantotto monete.
quill(triste): Per una campana che avevo già.
## quill.catena
> E quella catena?
quill: L'ha fatta tuo padre. La chiave è sotto il cuscino, il cuscino è sotto la mia testa, e la mia testa stanotte non si muove.
## quill.calzino
> C'è un calzino sul battaglio.
quill: Così quando tira vento sta zitta. L'altro ce l'ho al piede.
milo: E l'altro piede?
quill: Un campanaro fa delle rinunce.
## quill.sonno
> Dorme male?
quill: Dormo sotto una campana.
milo: Da quanto?
quill: Non lo so, che anno è?
## quill.copia
> Questa campana è una copia.
quill: Una copia. L'anno scorso uno mi ha detto che era sua nonna. Tu almeno hai studiato.
milo: Glielo posso spiegare.
quill: Spiega. Magari mi viene sonno.
--
> Riparliamo della campana. È una copia.
quill: Ancora. E va bene, tanto sono sveglio.
## quill.ob1
quill: Questa la conosco da quarant'anni. È quella della tempesta grande. Ci hanno fatto una canzone, figurati.
## quill.ob1.canzone
> La canzone dice che nella tempesta si crepò.
quill: Certo che si crepò. Mio zio ci perse il cappello, dallo spavento.
milo: E la crepa dov'è?
quill: Dall'altra parte.
milo: Ci sono stato, dall'altra parte.
quill(pensoso): ...Sarà piccola.
## quill.ob1.suono
> L'ho sentita suonare. Suona pulita.
quill: E come dovrebbe suonare, sporca? È una campana. Io parlavo della tempesta.
## quill.ob1.registro
> Nel registro di Ismene c'è qualcosa che non torna.
quill: Nei registri di Ismene torna tutto. È per questo che nessuno la invita a cena. E comunque la tempesta che c'entra?
## quill.ob1.aria
> Ha proprio l'aria di una copia.
quill: E tu hai l'aria di un fabbro. Vedi quanto vale, l'aria.
## quill.ob2
quill: E se la crepa non si vede, vuol dire che si è chiusa. Il bronzo lavora. Ma rauca è rauca, sai? Sono io che sono mezzo sordo e non ci faccio più caso.
## quill.ob2.suono
> Allora ascolti adesso.
[suono:campana]
quill(sorpreso): ...Rifallo.
[suono:campana]
quill: Questa non è rauca.
milo: No.
quill(pensoso): Canta come una figlia di notaio.
## quill.ob2.canzone
> Nella canzone è rauca.
quill: Nella canzone ci sono anch'io, alla strofa diciannove, e sono alto. Le canzoni lasciale stare. Qui contano le orecchie.
## quill.ob2.registro
> Se guardassimo il registro di Ismene...
quill: Un registro non suona. Io ho detto rauca. Fammi sentire se è rauca.
## quill.ob2.fiducia
> Si fidi di me.
quill: Mi sono fidato di uno, una volta. Aveva la tua età. Ho dovuto ricomprare anche la scala.
## quill.ob3
quill: Ma allora quella vera dov'è? Io non l'ho mai persa. Ogni volta finisce da Ismene, e ogni volta la ricompro. Sempre, tutte le volte.
## quill.ob3.registro
> Trent'anni fa ne ha ricomprata una che nessuno aveva portato.
quill: Come, nessuno?
milo: Nel registro c'è l'uscita e non c'è l'entrata. «Campana di bronzo, nuova, fusa a Brenna. Venduta a N. Quill come vecchia.»
quill: Come vecchia.
milo: Con lo sconto.
quill(triste): Due monete e mezza. Mi era parso un affare.
quill: ...Trent'anni che dormo sotto una sconosciuta.
milo: Mi dispiace, signor Quill.
quill(arrabbiato): Portala via.
milo(sorpreso): Prego?
quill: Via, fuori da casa mia, stanotte. A quella ho dato i miei calzini! La chiave è sotto il cuscino. Aspetta che alzo la testa.
[suono:catena] [+campana] [!campana_tua]
quill: E chiudi piano.
milo: Non c'è la porta.
quill: Allora scendi piano.
Me l'ha data lui. Non sono sicuro che valga.
## quill.ob3.canzone
> Lo dice la canzone.
quill: La canzone dice che si crepò, mica che scappò di casa. Io parlo di soldi. Dove sta scritto, che l'ho persa?
## quill.ob3.suono
> Senta di nuovo com'è pulita.
[suono:campana]
quill: L'ho sentita. Bella. E l'altra, dov'è? Qualcuno l'avrà pur segnato.
## quill.ob3.mare
> Sarà finita in mare.
quill: Con tre monete di riscatto pagate? In mare le cose ci finiscono gratis.
## quill.lascia
> Ci penso e torno.
quill: Pensa lontano da qui.
## quill.dorme
quill: Chi è?
milo: Sono ancora io.
quill(contento): Senti che silenzio.
milo: È bello.
quill: E allora non parlarci sopra.
--
Dorme. Ha un calzino per piede: ha ritrovato l'altro.
## quill.via
> La lascio dormire.
quill: Lo dicono tutti, poi c'è il rumore dei gradini.
--
> Buonanotte.
quill: Magari.

## vicolo.entra
ismene: Giacca di panno, da uomo più largo. Due monete, se toglie quello che c'è dentro.
milo: Quello che c'è dentro sono io.
ismene: Infatti non alzo il prezzo.
## ismene.ciao
ismene: Mi dica.
--
ismene: Quarantuno.
milo: Che cosa?
ismene: I secondi che ha passato davanti alla vetrina senza comprare.
--
ismene: Di nuovo lei. A quest'ora la compagnia non la faccio pagare.
## ismene.pegni
> Come funziona, il banco?
ismene: Lei lascia una cosa, io le do meno di quello che vale. Quando la rivuole, le chiedo di più.
milo: E la gente torna?
ismene: La gente torna sempre. Di solito tardi, e con la faccia del cugino.
## ismene.campana
> La campana del porto passa di qui?
ismene: Bronzo, undici chili, tre monete. Entra di notte ed esce la mattina. Non ho un cliente più regolare.
milo: E lei segna tutto.
ismene: Entrate e uscite, da tre generazioni. Il registro è sul banco. Lo guardano i clienti.
milo: Come si diventa clienti?
ismene: Si lascia qualcosa. Preferibilmente qualcosa che non serve.
[!registro_sai]
## ismene.mortaio
> Quel mortaio lo presta?
ismene: Ai clienti. A chi guarda e basta presto la vista sul vicolo.
## ismene.mortaio2
> Posso usare il mortaio?
ismene: Lei è un cliente, adesso. Lo sciacqui.
## ismene.barnaby
> Che cosa pensa del pittore qui di fronte?
ismene: L'insegna del fornaio vale quattro monete. Gliene hanno date dodici.
milo: E a lui lo dice?
ismene: Tutte le mattine. Lui mi saluta lo stesso, e io non so dove segnarlo.
## ismene.finch
> Conosce Lord Finch?
ismene: Viene il primo del mese. Paga i pegni degli altri e chiede i nomi.
milo: È un uomo generoso.
ismene: Trenta monete al mese. Quando uno spende così, di solito porta a casa qualcosa.
## ismene.via
> Buonanotte.
ismene: Anche a lei. Quella è gratis.
--
> Ripasso.
ismene: Lo segno a matita.
## pegno
ismene: Grimaldelli della gilda. Mai usati.
milo: Si vede?
ismene: C'è ancora l'olio. Una moneta, e la ricevuta.
[-grimaldelli] [!cliente]
milo: Tanto li tenevo al contrario.
ismene: Adesso lei è un cliente. Il registro è lì, il mortaio è là. Mani pulite in tutti e due i casi.
## registro.no
ismene: Il registro lo guardano i clienti.
milo: Io sono quasi un cliente.
ismene: Le cose quasi le tengo in fondo, insieme agli ombrelli.
--
ismene: Prima si lascia qualcosa, poi si legge.
## registro.apre
Pagine e pagine. «Entra», «esce», una data, un prezzo. La storia di Ormeza, senza gli aggettivi.
--
Il registro. L'inchiostro è di tre mani diverse, la severità è la stessa.
## registro.campana
> La campana del porto.
«Entra: campana, portata da un giovane sudato. Esce: a N. Quill, tre monete.» E l'anno dopo di nuovo. Il giovane cambia, il sudore no.
[!registro_letto]
ismene: Fra un'entrata e un'uscita non passa mai più di un giorno. Ci tengo.
## registro.manca
> Un anno in cui i conti non tornano.
ismene(arrabbiato): I miei conti tornano.
milo: Qui. Trent'anni fa. Campana: c'è l'uscita, e l'entrata no.
ismene(sorpreso): Dia qua.
ismene: ...È la scrittura di mia madre. «Campana di bronzo, nuova, fusa a Brenna. Venduta a N. Quill come vecchia, due monete e mezza.»
milo: Nuova? E la vecchia?
ismene(pensoso): Si vede che quella volta la vecchia non l'aveva riportata nessuno. Mia madre non sopportava di perdere un cliente.
[!registro]
## registro.tarr
> Tarr, serrature.
«Tarr, orologio d'argento. Riscattato in primavera.» Tutti gli inverni, per nove anni.
milo: Non lo sapevo.
ismene: C'è la colonna del motivo. Mia madre ci teneva.
«Scuola del ragazzo.»
ismene: ...Gli ho sempre fatto un buon prezzo. Non glielo dica.
## registro.finch
> Finch.
Non ha mai impegnato niente. Però è dappertutto: «pagato da Lord Finch», «pagato da Lord Finch». E accanto, ogni volta, il nome di chi doveva pagare.
## registro.chiudi
>* Chiudo il registro.
ismene: Con due mani, grazie.
--
Lo chiudo. Con due mani.
## mortaio.no
ismene: Il mortaio è per i clienti.
--
ismene: No. E non lo guardi così, si offende il pestello.
## mortaio.vuoto
Un mortaio di pietra. Senza niente dentro posso solo pestare il mortaio.
## mortaio.cozze
[suono:mortaio]
ismene: Che cosa sta facendo al mio mortaio?
milo: Un azzurro.
ismene: Gusci di cozza, niente al chilo. Azzurro di conchiglia, sei monete l'oncia. Metà a me.
milo: D'accordo.
ismene(triste): Non ha neanche trattato.
milo: Dovevo?
ismene: Fa male da vedere.
[-cozze] [+azzurro]

## barnaby.ciao
barnaby: Fermo! La luce sul naso... No. Passata.
milo: Buonasera.
barnaby(orgoglioso): Barnaby Moss, ritrattista.
milo: Sull'insegna c'è un prosciutto.
barnaby: È un ritratto di prosciutto. Il salumiere si è commosso.
--
barnaby: Eccoti. Il naso è sempre lì, la luce no.
--
barnaby: Sì? Parla pure, la mano va da sola. È il guaio della mia mano.
## barnaby.insegne
> Perché dipinge insegne?
barnaby: Perché le insegne le pagano. Nei ritratti la gente pretende di riconoscersi.
## barnaby.ismene
> La signora di fronte la guarda dipingere.
barnaby(imbarazzato): Mi guarda sbagliare. Mi dice il prezzo di ogni quadro, ogni mattina. È sempre basso, ed è sempre giusto.
milo: E le dispiace?
barnaby: Mi dispiace quando non apre.
## barnaby.lowe
> Farebbe un ritratto per casa Lowe?
barnaby(sorpreso): Un ritratto? Con una faccia?
milo: E una divisa sotto.
barnaby: Undici anni di prosciutti, e stanotte... Aspetta. Fammi pensare da professionista.
barnaby: Mi serve una tela grande. Un cappello da ammiraglio vero, perché quelli inventati mi vengono da cuoco. Un azzurro decente. E uno che posi, con del portamento.
milo: Nient'altro?
barnaby: Un po' di coraggio. Ma quello lo metto io.
[!lista]
## barnaby.lista
> Che cosa le manca ancora?
barnaby: Vediamo.
## barnaby.m_tela
barnaby: Una tela. Grande, e che nessuno rivoglia indietro. Se c'è già dipinto sopra qualcuno, lo copro.
## barnaby.m_cappello
barnaby: Il cappello da ammiraglio. Vero, con la sua storia addosso.
## barnaby.m_azzurro
barnaby: L'azzurro. Quello che ho l'ho usato per l'insegna del pescivendolo, e adesso sembra andato a male anche il pesce dipinto.
milo: E uno buono dove si trova?
barnaby: Il mio maestro lo faceva con i gusci di cozza. Pestati fini, in un mortaio serio. La bottega puzzava fino a Pasqua, ma che azzurro.
[!azzurro_sai]
## barnaby.m_posa
barnaby: E qualcuno che posi. Uno che si guardi in ogni specchio e ci resti bene.
milo: Io?
barnaby: Tu hai la faccia di uno che chiede scusa al portiere. Il capitano della guardia, piuttosto. Che mento! Ma mi ha già detto di no: dice che non posa per i salumieri.
## barnaby.m_poi
barnaby: E poi si dipinge.
## barnaby.via
> La lascio lavorare.
barnaby: Al prosciutto manca solo la parola.
--
> A dopo.
barnaby: Se incontri una bella luce, mandala qui.
## barnaby.tela
barnaby: Ma qui c'è già uno.
milo: Non lo rivuole nessuno.
barnaby: Che faccia. Come se gli avessero appena portato il conto. Lo copro volentieri.
[-tela] [!q_tela]
## barnaby.cappello
barnaby: Un vero cappello da ammiraglio! ...Perché è caldo?
milo: Faceva la lampada.
barnaby: Non dirlo a nessuno. Nel quadro sembrerà la gloria.
[-cappello] [!q_cappello]
## barnaby.azzurro
barnaby(sorpreso): Oh. Oh, guarda che roba. Questo è azzurro.
milo: E quell'altro?
barnaby: Quell'altro, a confronto, era una scusa.
[-azzurro] [!q_azzurro]
## barnaby.presto
barnaby: Che cosa me ne faccio? Io dipingo insegne. Se un giorno mi chiedessero un ritratto vero, allora sì.
## quadro
[vai:vicolo] [!in_posa]
_: Poco dopo, nel vicolo.
grole: Il mento, così?
barnaby: Meno.
grole: Così?
barnaby: Quello è il mento di prima, con più fatica.
grole(sospetto): Perché un cappello da ammiraglio? Io sono capitano.
milo: È quello delle grandi occasioni.
grole: E mi sta?
ismene: Gli sta. Lo dico contro il mio interesse.
barnaby: Non respiri.
grole: Per quanto?
barnaby: Le dico io.
_: Un'ora più tardi.
barnaby: Può respirare.
[!quadro_fatto]
grole(sorpreso): Sono io?
barnaby: È lei.
grole(imbarazzato): È... proprio come mi vedo quando non mi vede nessuno.
barnaby: Signora Ismene! Quanto vale?
ismene(pensoso): ...
barnaby(triste): Ecco. Nemmeno un prezzo.
grole: Me lo appenderanno presto?
milo: Molto presto. Su una bella parete.
[-in_posa] [+ritratto] [+cappello]
barnaby: Porta via anche il cappello, che ci ha già messo gli occhi il gatto.

## guardia.entra
grole: Alt! Nome, cognome e reato.
milo: Milo Tarr. Nessun reato.
grole(triste): Ah. Buonasera.
## grole.ciao
grole: Ha commesso qualcosa, nel frattempo?
milo: Ancora no.
grole: Io sono qui.
--
grole: Avanti. Si pulisca le scarpe, è l'unica legge che riesco a far rispettare.
--
grole: Dica pure, giovanotto. Ho tempo.
## grole.lavoro
> C'è molto da fare, di notte?
grole: Sono undici anni che non arresto nessuno. Sa che cosa dicono in città?
milo: Che è una città tranquilla?
grole: Che dormo.
milo: E dorme?
grole: Come potrei.
## grole.esame
> Stanotte ho l'esame dei ladri. Non mi arresta?
grole(contento): Ha già rubato?
milo: No.
grole(triste): Ecco. E poi per arrestare ci vuole una denuncia, e qui non denuncia nessuno. Il campanaro paga, la vedova ride, il giudice ha l'oca.
grole: L'ultima denuncia l'ho raccolta per un ombrello. Era nell'altra stanza.
[!denuncia_sai]
## grole.capitani
> Chi sono quei signori alla parete?
grole(orgoglioso): I capitani illustri. Tutti appesi. L'ultimo chiodo è il mio: la targhetta l'ho fatta incidere io, per portarmi avanti.
milo: E il ritratto?
grole(triste): Deve ordinarlo il Consiglio. Il Consiglio non si riunisce da nove anni: non trovano la sala.
[!chiodo]
## grole.timbro
> Bello, quel timbro.
grole(orgoglioso): Ebano e ottone. Di mio nonno. Non esce da questa scrivania e non lo tocca nessuno.
milo: Suo nonno era capitano?
grole: Il terzo da sinistra. Guardi che fronte. E poi mio padre, il quinto. E poi...
Si è girato verso il chiodo vuoto. Quando guarda quel chiodo potrebbero portargli via la scrivania.
[!voltato]
--
> Mi racconta ancora del timbro?
grole: Il terzo da sinistra, guardi che fronte...
E si gira di nuovo verso il chiodo.
[!voltato]
## grole.moduli
> A che cosa servono quei moduli?
grole: Citazione di testimone, numero dodici. Chi la riceve si presenta. Chiunque sia: c'è scritto «chiunque».
milo: Proprio chiunque?
grole: Una volta il giudice Crane se n'è trovata una col proprio nome, per un errore di copiatura. Si è presentato, ha giurato e si è fatto una domanda.
milo: E ha risposto?
grole: Per forza. Era sotto giuramento.
[!chiunque]
grole: Ne prenda, se vuole. Ne ho undici anni di scorta. Senza nome e senza timbro sono buoni per accendere la stufa.
## grole.posa
> Capitano, ha mai pensato a un ritratto?
grole: Io? No. Mai. Perché?
## grole.posa.pittore
> C'è un pittore che la cerca.
grole: Quello del prosciutto? Un capitano della guardia non posa per i salumieri.
## grole.posa.signora
> È per una signora.
grole(imbarazzato): Una signora! In servizio! No, no. Un ritratto a una signora si presta a... Quale signora? No. Non me lo dica.
## grole.posa.albo
> È per la parete dei capitani illustri.
grole(sorpreso): Si è riunito il Consiglio?
milo: Il pittore è pronto.
grole: Non ha risposto alla domanda.
milo: No.
grole(pensoso): ...La divisa è in ordine?
milo: Splende.
grole(orgoglioso): Il profilo buono è il sinistro. Lo dica al pittore. Anzi no, glielo dico io. Quando ha tutto pronto, mi mandi a chiamare.
[!posa]
## grole.posa.lascia
> Niente, un'idea.
grole: Le idee, di notte, si lasciano fuori dal posto di guardia.
## grole.denuncia
> Come va l'indagine sul ritratto?
grole(orgoglioso): Procede. Ho un sospettato e ho una descrizione. Combaciano.
milo: E chi è?
grole(imbarazzato): Io. Ma ho un alibi.
## grole.via
> Buon servizio.
grole: Se vede un crimine, sa dove trovarmi.
--
> Vado.
grole: Vada, vada. Nessuno la trattiene. È il problema di questo ufficio.

## lowe.entra
hesper: Un altro! Dalla porta, che novità. Entra, entra.
milo: Buonasera, signora. Sarei qui per...
hesper(contento): Per il ritratto di Horace. Sei in ritardo, caro: l'hanno già preso.
milo(sorpreso): Preso? Chi?
hesper: Non ho guardato. Stavo aprendo una bottiglia.
[!parete_vista]
## hesper.ciao
hesper: Siediti. Non lì, lì si sedeva lui. ...Anzi, sì, siediti lì.
--
hesper: Eccolo, il ladro educato.
--
hesper: Bravo, fammi compagnia. Questa casa ha scoperto il silenzio e non sa che farsene.
## hesper.denuncia
> Non lo denuncia, il furto?
hesper(spaventato): E se me lo riportano?
## hesper.marito
> Com'era, l'ammiraglio?
hesper: Puntuale.
milo: E poi?
hesper: Trentun anni di matrimonio. Mi chiamava «l'equipaggio».
--
> Le manca, un po'?
hesper: Suonava il tamburo per la cena. Eravamo in due.
## hesper.parete
> Resterà vuota, quella parete?
hesper(pensoso): È la macchia che mi dà noia. Sembra una porta da cui non entra nessuno.
milo: Ci metterebbe qualcos'altro?
hesper: Un uomo in divisa ci starebbe. La divisa mi piaceva. Era il contenuto.
milo: Quindi, un altro.
hesper(contento): Uno a cui si possa dire buonanotte senza aspettare il rapporto.
[!vuole]
## hesper.paralume
> Bel paralume.
hesper: Era di sua madre. Quella è la battaglia di Capo Lume, quella è la frangia. Hanno fatto danni tutte e due.
milo: Se le desse fastidio...
hesper: Portalo via, caro. In cambio ti faccio un regalo: non ti chiedo perché.
[+paralume] [!paralume_preso]
## hesper.via
> Buonanotte, signora.
hesper: Torna quando vuoi. Prima delle nove busso io.
milo: A casa sua?
hesper: Per il gusto di non farmi aprire.
--
> Buonanotte.
hesper: Buonanotte, caro. Se rubi qualcosa, comincia dal tamburo.
## appendi
hesper: E questo chi è?
milo: Un uomo in divisa.
hesper: Lo vedo. ...Ha l'aria di uno a cui nessuno ha mai detto bravo.
milo: Dove lo metto?
hesper: Là, sulla macchia. Più in basso. Voglio che mi guardi mentre ceno.
[suono:colpo] [-ritratto] [!appeso]
hesper(contento): Buonasera, capitano.
milo: Come fa a sapere che è un capitano?
hesper: Un ammiraglio avrebbe già trovato da ridire sulla minestra.
## hesper.capitano
> Come si trova con il nuovo ritratto?
hesper(contento): Abbiamo parlato fino adesso. Lui ascolta. Non sapevo che si potesse, con la cornice intorno.
## hesper.strilli
hesper(triste): Lo hanno preso, caro. Il mio capitano. Ho strillato tanto che mi è tornata la voce di quando avevo vent'anni.
milo: E l'altro capitano? Quello della guardia?
hesper(imbarazzato): È stato molto... Ha un bottone storto. Il secondo.

## giardino.entra
crane: Sono le due e quaranta. Chi è?
milo: Milo Tarr, signor giudice. Non riesce a dormire?
crane: Non dormo dal processo Bellamy. Fu una sentenza giusta. Ci ripenso.
## crane.ciao
crane: Ancora sveglio, signor Tarr? Uno dei due dovrebbe avere una ragione.
--
crane: La ascolto. A quest'ora lo faccio senza parcella.
--
crane: Tre e un quarto. Prosegua.
## crane.oca
> L'oca attacca chiunque?
crane: Attacca chi cammina in punta di piedi. L'animale riconosce la cattiva coscienza dal passo.
milo: E chi cammina normalmente?
crane: Non saprei. Di notte, nel mio giardino, normalmente non cammina nessuno. Tranne il postino.
[!salutare]
## crane.dare
> Me la presterebbe, l'oca?
crane: No.
milo: Per una notte sola.
crane: L'oca lascia questo giardino in due casi: decesso o convocazione.
milo: Convocazione?
crane: Se un'autorità la cita a testimoniare, si presenta. È la legge. Non l'ho scritta io, ma l'avrei scritta uguale.
[!convocare]
## crane.legge
> Lei rispetta sempre la legge?
crane: Una volta mi cadde una buccia di pera in piazza. Mi feci una multa. Presentai ricorso.
milo: E com'è finita?
crane: Lo respinsi.
## crane.uova
> Le fa le uova, almeno?
crane: Uno al giorno. Alle sei del mattino, al primo rintocco della campana del porto. Poi si indigna.
milo: Sempre alla stessa ora?
crane: Se la campana ritarda, ritarda anche l'uovo. L'animale ha rispetto delle istituzioni.
[!sei_oca]
## crane.dorme
> Di notte l'oca dorme mai?
crane: Le metto un cesto rovesciato sulla testa. Se non vede, per lei è notte; e se è notte, tace. Con me non funziona.
[!cesto]
## crane.esame
> Lo sa perché sono qui.
crane: Fuori dal cancello lei è un cittadino con l'insonnia. Dentro, esamineremo il caso.
## crane.via
> La lascio ai suoi pensieri.
crane: Sono loro che non lasciano me.
--
> Buonanotte, signor giudice.
crane: È una formula di cortesia. La prendo come tale.
## crane.modulo0
crane: Un foglio. Senza nome e senza timbro. Questa non è una citazione, signor Tarr. È una speranza.
## crane.modulo1
crane: Il nome c'è, per intero. Il timbro no. Senza il timbro del capitano è una lettera privata, e l'oca non riceve posta.
## crane.modulo2
crane: Il timbro c'è. Il nome no. Così è citata tutta la città, e io non ho abbastanza sedie.
## citazione
crane: Una citazione.
[pausa]
crane: Rileggo.
milo: Prego.
crane: «Clotilde Eusebia Crane, chiamata a testimoniare.» Su che cosa?
milo: Un'intrusione. Stanotte, in questo giardino.
crane: E l'intruso chi sarebbe?
milo: Lo dirà la teste.
crane(sospetto): Il timbro mi sembra... morbido.
milo: È l'umidità.
crane: Il nome è esatto. Anche il secondo, che non lo scrive mai nessuno. E questa è scritta con una penna d'oca.
milo: Sì.
crane: Della teste?
milo: Le era caduta.
crane(triste): ...Il modulo è regolare. Lo trovo irritante, e lo trovo regolare. Clotilde: è attesa.
[suono:oca] [!oca] [-citazione]
clotilde: Onk.
crane: Allego il mio parere contrario. Lo conservi insieme all'originale.
milo: Grazie, signor giudice.
crane: Non mi ringrazi. Mi riaccompagni la teste.
Cammino normale. Lei mi cammina accanto. Sembra che siamo usciti a cena.
## crane.dopo
crane: La teste ha deposto?
milo: Non ancora.
crane: Non la metta sotto pressione.
--
crane: C'è molto silenzio, in questo giardino. Giuridicamente lo apprezzo.

## postino.ciao
postino: Posta di notte. Tanto il giudice è sveglio, e io di giorno dormo.
--
postino: Buonasera, buonasera. La dico sempre due volte: una entrando e una uscendo.
## postino.oca
> E l'oca? Non le fa paura?
postino: L'oca? Che cos'ha l'oca?
milo: Attacca.
postino(sorpreso): Me? Io apro, dico buonasera, poso la posta, dico buonasera ed esco. Due volte al giorno, da nove anni.
milo: E lei?
postino: Ricambia. Non ha molta conversazione.
[!salutare]
## postino.lettere
> Che cosa scrive la gente, a Ormeza?
postino: Le lettere non si leggono. Si pesano. C'è una signora che scrive al marito ogni settimana, due etti.
milo: È lontano?
postino: È di là in cucina.
## postino.mestiere
> È un bel mestiere?
postino: Mi aspettano tutti e non mi guarda nessuno. Un mio cugino ci ha fatto il ladro, su questo principio.
## postino.via
> Buon giro.
postino: Buonasera. Ecco, questa era l'uscita.
--
> Buonasera.
postino: Buonasera!

## cancello.menu
Il cancello è aperto. L'oca anche, nel senso degli occhi. Come entro?
--
Il cancello, di nuovo. L'oca, di nuovo. Come entro?
## cancello.punta
> In punta di piedi.
[suono:passo]
Un piede. L'altro piede. Nessun rumo...
[suono:oca]
clotilde(arrabbiato): ONK!
Buona. Buona! Io stavo soltanto...
[suono:corsa]
...Mi ha preso per la giacca. È l'unica parte di me che arriva sempre dopo.
crane: Uno.
milo: Uno che cosa?
crane: Tengo il conto. La notte è lunga.
[!tentato]
--
[suono:corsa]
Più piano di prima. E lei più in fretta di prima.
crane: L'animale non approva il suo metodo. Neanch'io, ma io non mordo.
## cancello.corsa
> Di corsa, prima che se ne accorga.
[suono:corsa]
Uno, due, tre passi, e... se n'è accorta.
[suono:oca]
clotilde(arrabbiato): ONK! ONK!
Sono uscito più in fretta di come sono entrato, ed ero entrato di corsa.
crane: Sul prato si va al passo. C'è un cartello.
milo: Dove?
crane: Lo ha appena calpestato.
[!tentato]
## cancello.saluto
> Entro, e saluto.
[suono:porta]
milo: Buonasera.
clotilde: Onk.
milo: Buonasera, signor giudice.
crane(sorpreso): Buonasera. ...Non è scappato.
milo: No.
crane(imbarazzato): Capisco. Non ho mai preparato niente, per questa eventualità.
[!dentro]
## cancello.lascia
> Ci penso ancora un po'.
Lei mi guarda pensare. Non è un bel modo di guardare.
## cancello.dentro
Entro, esco, saluto. Mi sento un postino.
## siepe.tenta
[suono:foglie]
Strisciare è facile. Una mano, un ginocchio, e in due minuti sono dall'altra parte. Il difficile viene quando qualcuno ti si siede sulla schiena.
[suono:oca]
clotilde: Onk.
milo: Signor giudice, potrebbe...
crane: L'animale è nel suo diritto. Aspetti che si annoi.
_: L'animale si annoia dopo venti minuti.
[!tentato]
--
No. Ho ancora le foglie di prima.
## muro.tenta
[suono:passo]
Da questa parte il muro è alto due metri. Dall'altra parte c'è...
[suono:tuffo]
...lo stagno.
clotilde(arrabbiato): ONK!
[suono:corsa]
Sono uscito dal cancello bagnato, inseguito e con una ninfea in testa.
crane: La ninfea la lasci.
[!tentato]
--
Dall'altra parte c'è lo stagno. Certe cose basta impararle una volta.
## penna.prendi
[+penna] [!penna_presa]
Una penna d'oca. Bella grossa, da notaio. L'oca mi guarda come se le avessi preso il posto a teatro.

## molo.entra
pescatore: Se è per la barca, no.
milo: Non è per la barca.
pescatore: Allora buonasera.
## pescatore.ciao
pescatore: La barca no.
milo: Volevo solo salutare.
pescatore: Hanno cominciato tutti così.
--
pescatore: Eccoti. Abbassa la voce, che le seppie si agitano.
--
pescatore: Mh.
## pescatore.barca
> Perché non presta la barca?
pescatore: Perché me la rubano. Sei volte da Natale. La ritrovo dall'altra parte del porto, lavata.
milo: Lavata?
pescatore(arrabbiato): Lavata! Per farmi capire com'era prima.
## pescatore.seppie
> Che cosa c'è nel secchio?
pescatore: Seppie. Nervose.
milo: Come si fa a sapere che sono nervose?
pescatore: Guardami i calzoni.
milo: Mi servirebbe un po' di quell'inchiostro.
pescatore: Mettigli davanti una boccetta e fagli paura. Io gli parlo delle tasse.
[!seppie]
## pescatore.cozze
> Di chi sono quelle cozze?
pescatore: Del palo. Ma i gusci ti macchiano di blu le mani, e poi non va più via. Mia moglie mi ha sposato credendo che fossi un tintore.
[!azzurro_sai]
## pescatore.finch
> Chi è quel signore elegante?
pescatore: Lord Finch. Passa tutte le sere, e mi chiede come sta la schiena. Il giorno che comanda lui, si starà bene.
milo: E come sta la schiena?
pescatore: Male. Ma chiesto da lui fa piacere.
## pescatore.via
> Buona pesca.
pescatore: Buona strada. A piedi.
--
> Arrivederci.
pescatore: Mh.
## inchiostro
milo: Le tasse. Le tasse sul pesce. L'imposta sul secchio.
[suono:spruzzo]
[+inchiostro]
Una boccetta piena. E una manica.
pescatore: L'imposta sul secchio! Quella non la sapevo neanch'io.
## seppie.no
Seppie. Mi guardano e cambiano colore. Per adesso non ho niente da chiedere a loro.
## cozze.prendi
[suono:vetro] [+cozze] [!cozze_prese]
Un pugno di gusci. Mi sono tagliato solo due volte, e ho le dita blu.

## finch.ciao
finch: Milo Tarr. Buonasera.
milo(sorpreso): Ci conosciamo?
finch: Suo padre ha messo le serrature in casa mia. Lei gli portava la cassetta dei ferri. La fece cadere due volte.
milo: Tre.
finch(contento): Allora una quando ero già uscito. Aldous Finch, piacere.
--
finch: Signor Tarr. Sempre in giro, vedo. Alla sua età camminavo molto anch'io.
## finch.nomina
> È vero che sarà governatore?
finch: Fra qualche giorno, se nessuno ha da ridire. Conosco quasi tutti per nome. Mi sembra il minimo: non si possono governare delle facce.
## finch.campana
> Guardava la torre?
finch: Ascoltavo, per la verità. È appena passata la mezzanotte. Ha un gran bel suono, non trova? Così pulito.
Lo ha detto come uno che ripete una battuta sua.
[!finch_campana]
## finch.esame
> Saprà dell'esame, allora.
finch: Lo sanno tutti. Le auguro di riuscire, signor Tarr. Di cuore. La bocciatura è una cosa piccola, e uno se la porta dietro tutta la vita.
milo: Lei parla come se...
finch(contento): Come uno che legge molto.
## finch.molo
> Che cosa fa al molo a quest'ora?
finch: Saluto. Di giorno la gente ha fretta, di notte ha soltanto freddo. È più facile diventare amici.
## finch.via
> Buonanotte, signore.
finch: Buonanotte, Milo. E mi saluti suo padre. Gli dica che la serratura dello studio è ancora la mia preferita.
--
> Buonanotte.
finch: Buonanotte. Attento al terzo gradino, è bagnato.

## bottega.entra
tarr: La porta! Tieni la porta, che si...
[suono:porta]
tarr: ...chiude.
milo: Papà. Sei entrato dalla finestrella un'altra volta?
tarr: La chiave è nella cassetta delle chiavi. La cassetta è chiusa. È la migliore che abbia mai fatto.
## tarr.ciao
tarr: Ancora in piedi? Io ho una scusa, sono chiuso dentro.
--
tarr: Passami la lima. No, quella è una pialla. ...Lascia, faccio io.
--
tarr: Dimmi, Milo.
## tarr.esame
> Stanotte ho l'esame.
tarr: Lo so. Trent'anni che metto serrature fra la gente e i ladri, e mio figlio cambia lato.
milo: Non sono nemmeno bravo.
tarr: È questo che mi fa stare in pena. Se devi rovinarmi il nome, rovinamelo bene.
## tarr.modo
> E quando resti chiuso fuori, come fai?
tarr: Le mie serrature non si scassinano.
milo: Ma tu rientri.
tarr(imbarazzato): ...Lascio sempre un modo. Un fabbro che resta due volte fuori dallo stesso forziere cambia mestiere.
milo: In tutte?
tarr: In tutte. Sempre lo stesso. Trent'anni che non lo dico a nessuno, e adesso l'ho detto a un ladro.
[!modo]
## tarr.ninna
> Che cosa fischi?
[suono:ninna]
tarr: La tua ninna nanna. Due lunghe, tre corte e una lunga. Tu alla terza corta eri ancora sveglio, e io intanto contavo le tacche.
milo: Quali tacche?
tarr: ...Dormivi così male, da piccolo.
[!ninna]
--
> Mi rifischi la ninna nanna?
[suono:ninna]
tarr: Due lunghe, tre corte, una lunga. Hai diciannove anni, Milo.
## tarr.martelletto
> A che cosa serve quel martelletto?
tarr: Ad ascoltare. Il metallo sano suona pulito. Se c'è una crepa, anche piccola, viene fuori rauco. Gli dai un colpetto e te lo dice lui.
milo: Me lo presti?
tarr(sospetto): Per rompere che cosa?
milo: Per ascoltare.
tarr(contento): Ecco. Questo, vedi, è un mestiere.
[+martelletto] [!martello]
## tarr.copia
> Un'impronta con che cosa si copia?
tarr: Un ladro vero la prende con la mollica di pane. Fresca, che poi secca e tiene.
milo: Grazie.
tarr(triste): Tu con la mollica ci facevi le palline. Ero così contento.
[!mollica_sai]
## tarr.forziere
> Per chi è quel forziere?
tarr: Per nessuno, è il gemello. L'originale l'ho consegnato anni fa: tre rotelle, con le figurine al posto dei numeri.
milo: Quali figurine?
tarr: Una campana, un ritratto, un'oca, una nave, un pesce, una chiave. Le scelse il cliente. Un uomo gentile, si ricordava anche il tuo nome.
[!figurine]
## tarr.chiave
> Sei chiuso fuori anche da casa?
tarr: Ho lasciato la mia sul tavolo della cucina. Ma tu hai la tua.
milo: Sempre in tasca.
Tasca destra. Tasca sinistra. Fodera.
milo: Di solito.
tarr: Il cordino rosso ce l'avevo messo io, perché non la perdessi.
[!notato]
## tarr.via
> Vado, papà.
tarr: Esci dalla finestrella. E copriti, che la notte rubano.
--
> A dopo.
tarr: Lascia aperta la finestrella. ...No, chiudila. No, lasciala.

## chiusura
_: Nel retro del «Gancio dritto» il cielo comincia a schiarire.
ottoline: La campana. Il ritratto. L'oca.
[suono:oca]
clotilde: Onk.
ottoline: Sul tavolo no, per cortesia.
osric: È passato? Quello lì?
cornelia: Ha persino la denuncia. In duplice copia.
dunstan: E non gli manca neanche un pezzo di pantaloni!
[suono:applauso]
ottoline: Come ha fatto con Quill?
milo: Me l'ha data lui.
ottoline: E il ritratto?
milo: Me l'ha dato Perpetua.
ottoline(sospetto): E il giudice.
milo: Con il suo parere contrario.
ottoline(pensoso): ...Ne riparleremo. Per adesso c'è una firma da mettere nel registro, e il registro sta nel tesoro. Venga.
[suono:serratura] [vai:tesoro] [!tesoro_aperto]
ottoline: Ecco la camera del tesoro della gilda di Ormeza. Duecento anni di...
[pausa]
milo: È molto ordinata.
ottoline: È vuota.
[vai:gilda]
osric(arrabbiato): Vuota! Chi è stato?
cornelia: Dov'eri tu, stanotte, Osric?
osric: Qui. A guardare te.
dunstan(spaventato): Qualcuno entra, svuota tutto, ed esce? Sotto il naso di quaranta ladri?
agatha: Infatti. È stato uno di noi.
perpetua: Potrei averlo fatto io. Dico che potrei.
ottoline: Potevamo tutti. È questo il guaio. Mi serve qualcuno che non c'entri di sicuro.
[pausa]
Si girano tutti. Mi guardano come si guarda una sedia quando si è stanchi.
ottoline: Signor Tarr. Rubi quel cucchiaio.
milo: Davanti a tutti?
ottoline: Faccia come se non ci fossimo.
[!prova_cucchiaio]
## cucchiaio.menu
Un cucchiaio d'argento, al centro del tavolo. Intorno, tre secoli di esperienza che mi guardano.
--
Il cucchiaio è sempre lì. Loro anche.
## cucchiaio.manica
> Lo faccio scivolare nella manica.
[suono:metallo]
È uscito dall'altra manica.
osric: Non sapevo nemmeno che si potesse.
[!cu1]
## cucchiaio.distrai
> Guardate là!
Si sono girati. Si sono girati davvero, tutti e quattro. E io guardavo là anch'io.
cornelia: Che cosa dovevamo vedere?
milo: Niente, mi scusi.
[!cu2]
## cucchiaio.oca
> Lascio che lo prenda l'oca.
[suono:oca]
clotilde: Onk.
Lo ha preso. Me lo ha riportato. Ha aspettato un grazie.
[!cu3]
## cucchiaio.chiedi
> Posso avere il cucchiaio?
agatha: Certo, caro.
ottoline: No, Agatha.
[!cu4]
## incarico
ottoline: Basta così. Il cucchiaio lo rimetta a posto. Ecco, no, dall'altra parte.
osric: Non è stato lui.
cornelia: Non è mai stato lui, in vita sua.
ottoline: Signor Tarr, lei è l'unica persona in questa stanza di cui mi fido, e me ne dispiace per tutti. Trovi chi ci ha svuotati. L'esame resta aperto.
milo: Quindi non sono promosso?
ottoline: È in sospeso. Ci sono abituate anche le campane.
_: Fuori, a Ormeza, si fa giorno. Nessuno suona le sei.
[atto:2]
`;
