// La corda di lenzuola. Formato: vedi motore.js
export default `
= titolo | La corda di lenzuola
= genere | L’evasione
= epoca | Torre di Montefosco, 1347
= invito | Un cavaliere, una torre, una forca pronta per l’alba. E un cucchiaio.
= atto1 | Dopo il vespro · La cella
= atto2 | Mezzanotte · Fuori dalla porta
= atto3 | Prima dell’alba · La via d’uscita
= fine.corda | La corda | Otto lenzuola, ventiquattro braccia, e in fondo una barca. Lapo Bardeschi toccò l’acqua mentre le campane suonavano l’allarme, e Isotta remava già. All’alba, sotto la forca, il boia aspettò un’ora e poi andò a fare colazione. Le lenzuola rimasero appese alla torre per tutto il giorno, bianche, a salutare. Nerina le rivolle indietro, stirate.
= fine.porta | La porta grande | Lapo Bardeschi uscì dalla porta grande, a passo lento, con l’elmo storto e la lancia sulla spalla. Il capitano Morgante in persona gli augurò la buonanotte. Quando la cella fu aperta, dentro c’era un fantoccio di paglia con un cucchiaio in mano. Morgante lo fece impiccare lo stesso, per non sprecare la mattina. Poi rise, ma solo quando fu da solo.
= fine.duca | Il duca ritorna | All’alba la piazza era piena per una forca, e trovò invece un duca. Alberico di Montefosco uscì sul ponte in camicia da prigioniero, al braccio di un cavaliere, e il primo a gridare il suo nome fu il capitano Morgante. Il reggente era già a tre miglia, senza un calzare. Lapo ebbe indietro la spada, un feudo piccolo e un cavallo che non aveva mai rubato. Zenobio volle tenere il nome vecchio, per le partite a scacchi.

* cella | La cella
chi: zenobio?!libero brusco?!via
esce: corridoio?fuori
* corridoio | Il corridoio della torre
chi: brusco zenobio?libero
esce: cella lavanderia guardia?travestito mura?parola
* lavanderia | La lavanderia
chi: nerina
esce: corridoio fossato
* guardia | Il corpo di guardia
chi: tozzo
esce: corridoio
* mura | Le mura
chi: morgante
esce: corridoio
* fossato | Il fossato
chi: isotta
esce: lavanderia

& milo | Lapo | #7ab0e0
& brusco | Brusco | #d89060
g: Brusco, il carceriere. Tre mazzi di chiavi, due menti e un cuore che tiene nascosto per non perdere il posto.
& tozzo | Tozzo | #a8b868
g: Tozzo, di guardia. Largo quanto alto. Gli hanno insegnato a dire «chi va là», e gli basta.
& nerina | Nerina | #f0c078
g: Nerina, la lavandaia. Sa tutto della torre, perché tutto, prima o poi, si lava.
& zenobio | Zenobio | #c8b8e8
g: Il vecchio Zenobio, il mio vicino di cella. Barba bianca, schiena dritta, un naso rotto da giovane. È qui da dieci anni.
& isotta | Madonna Isotta | #f08898
g: Madonna Isotta. Un mantello rosso su una barca nera. Passare inosservata non è mai stata la sua arte.
& morgante | Il capitano Morgante | #e06868
g: Il capitano Morgante. Una cicatrice, una spada, nessuna pazienza. Dicono che voglia bene solo al suo cavallo.

@ cella.letto | Il letto
g: Quattro assi e un pagliericcio. Chi c’era prima di me ha inciso i giorni sul legno. Si è fermato a trecento.
u: Mi siedo. Se questa è la mia ultima notte, il letto non si sforza.
@ cella.paglia | Il pagliericcio | Strappa ? !paglia+!fantoccio+!messo
g: Un sacco di tela, con dentro paglia e qualche inquilino.
u: Allargo lo strappo e tiro fuori un mucchio di paglia. Gli inquilini protestano.
[+paglia]
@ cella.coperta | La coperta | Prendi ? !coperta+!fantoccio+!messo
g: Una coperta di lana grigia. Ha visto più prigionieri del boia.
u: La arrotolo sotto il braccio.
[+coperta]
@ cella.scodella | La scodella | Prendi
g: L’ultima cena: una zuppa che ricorda le rape. Dentro c’è un cucchiaio di ferro.
u: Lascio la zuppa. Prendo il cucchiaio.
[+cucchiaio]
@ cella.pietra | La pietra ruvida
g: Una pietra del muro sporge più delle altre. È ruvida come una lingua di gatto.
u: Ci passo il pollice. Gratta. Con qualcosa di ferro in mano sarebbe una mola.
@ cella.porta | La porta della cella | Apri ? !fuori
g: Quercia e ferro. Tra la porta e il muro si vede il chiavistello: un dito di luce. In alto c’è lo spioncino.
[!chiavistello]
u: Spingo. Niente. Il chiavistello è dall’altra parte, ma la fessura è larga quanto una lama sottile.
[!chiavistello]
@ cella.finestra | La finestra
g: Una feritoia. Si vedono la luna, il fossato e, in piazza, una cosa di legno che stamattina non c’era.
u: Ci infilo il braccio. La spalla resta di qua. Anche il resto.
@ corridoio.fiasco | Il fiasco | Prendi ? !fiasco+!bevuto
g: Il fiasco di Brusco, accanto alla sua mano. È mezzo pieno. Anche Brusco.
u: Glielo sfilo piano. Le dita gli restano chiuse sull’aria.
[+fiasco]
@ corridoio.torcia | La torcia
g: Una torcia consumata. Fa più fumo che luce, e non è l’unica qui dentro.
u: La raddrizzo. Un’ombra enorme si sposta sul muro. È la mia. Riprendo a respirare.
@ corridoio.grata | La cella di Zenobio | Apri ? !libero
g: Una porta più vecchia della mia. La serratura però è nuova, e grande. Troppo, per un vecchio.
[!serratura]
u: Chiusa a chiave. Una chiave grossa, da come è fatto il buco.
[!serratura]
@ corridoio.arco | L’arco del corpo di guardia | Entra ? !travestito
g: Oltre l’arco si sente ridere, e qualcuno che perde ai dadi.
u: Vestito così faccio tre passi e una corsa. Prima devo sembrare uno di loro.
@ corridoio.scala | La scala delle mura | Sali ? !parola
g: Una scala stretta che sale verso l’aria fredda. In cima c’è un’ombra con la lancia.
u: «Parola d’ordine!» grida l’ombra. Scendo in silenzio. Non la so.
[!serve_parola]
@ lavanderia.tabarro | Il tabarro steso | Prendi ? !travestito
g: Un tabarro da guardia, appena lavato. Fuma ancora.
u: Allungo la mano. Nerina mi dà un colpo di cucchiaione sulle dita. Prima si chiede.
@ lavanderia.gualdrappa | La gualdrappa
g: La coperta da parata di un cavallo, rossa e d’oro, stesa ad asciugare. Sul bordo è ricamato un nome: «Tramonto».
[!tramonto]
u: La tocco. Seta. Il cavallo del capitano dorme meglio di me.
[!tramonto]
@ lavanderia.lenzuola | Le lenzuola | Conta
g: Lenzuola di lino, un muro intero. La torre ha poche finestre, ma dormono tutti nel bianco.
u: Forti, larghe, lunghe quattro braccia ciascuna. Annodate, farebbero una corda. Ma lunga quanto?
[!lenzuola]
@ lavanderia.tino | Il tino
g: Un tino grande come una stanza. Dentro bolle metà della guarnigione, senza la guarnigione.
u: Mescolo due volte. Nerina annuisce. È il primo complimento della giornata.
@ guardia.rastrelliera | La rastrelliera | Prendi ? !vestito
g: Lance, scudi e una fila di elmi. Uno solo non ha ammaccature. Forse è di qualcuno che scappa bene.
u: Tozzo tiene d’occhio la rastrelliera. Prima deve credere che sono dei suoi.
@ guardia.chiodo | Le chiavi al chiodo | Prendi
g: Un anello con una chiave sola, grande, lucida. Sul cartellino c’è scritto: «Il vecchio. Non toccare».
[!chiave_vista]
u: Mi avvicino. Tozzo alza gli occhi dai dadi. Mi allontano. Tozzo abbassa gli occhi sui dadi.
[!chiave_vista]
@ guardia.dadi | I dadi
g: Due dadi d’osso. Uno ha due sei. Tozzo non se n’è accorto, e perde da un mese contro sé stesso.
u: Li lancio. Sette. Tozzo dice che ho mano. Finora, più che altro, ho fortuna.
@ guardia.ordini | Gli ordini appesi | Leggi
g: Un foglio con il sigillo del reggente.
u: «Al prigioniero vecchio, pane bianco. Nessuno chieda perché. Al cavaliere, la forca. Nessuno chieda perché.» Il reggente non ama le domande.
[!pane]
@ mura.merlo | Il merlo di pietra | Lega
g: Un merlo largo e solido, sopra il punto più buio del fossato. Qui si potrebbe legare qualcosa.
[!merlo]
u: Mi sporgo. L’acqua, sotto, è lontana e nera. Senza una corda sarebbe un viaggio molto breve.
[!merlo]
@ mura.campana | La campana d’allarme
g: Una campana verde di pioggia. Se suona, il ponte si alza e la notte finisce.
u: Le giro attorno a passi larghi. Con le campane ho già avuto sfortuna.
@ mura.piazza | La piazza
g: Dalle mura si vede la forca, nuova, gialla di legno fresco. Il falegname ci ha messo perfino una decorazione.
u: La guardo ancora un momento. Aiuta a decidere.
@ mura.cavallo | Il cavallo del capitano
g: Un baio enorme, nel cortile, senza gualdrappa. Batte lo zoccolo e ha freddo.
u: Gli faccio un cenno. Mi riconosce: è lui che dicono che ho rubato. Mi seguiva, e basta.
[!cavallo]
@ fossato.sbarre | La grata sull’acqua
g: Una grata chiude il canale, dalla volta fino al fondo. Di là c’è la barca. Di qua ci sono io.
u: Tiro con tutte le forze. La grata è più vecchia di me, e molto più decisa.
@ fossato.mura_sotto | Le mura, da sotto
g: Le mura salgono dritte e bagnate. In alto si vede un merlo solo, contro la luna.
u: Provo a contare le file di pietre. Arrivo a quaranta e una nuvola mi ruba il resto. Chi sta in barca le vede meglio.
@ fossato.barca | La barca
g: Una barca nera, piccola, con due remi fasciati di stracci. Isotta ha pensato a tutto, tranne che al mantello.
u: Non ci arrivo. Un braccio di grata e tre d’acqua: stasera sono un’intera distanza.
@ fossato.rane | Le rane
g: Un concerto. Almeno loro, qui, ci vivono volentieri.
u: Faccio «cra». Silenzio. Poi una risponde. Credo di essermi fidanzato.

$ paglia | Un mucchio di paglia
i: Paglia vecchia. Da sola è paglia. Con addosso qualcosa, al buio, potrebbe essere un cavaliere stanco.
o: La paglia qui non serve a nessuno. // La spargo un po’ e la raccolgo di nuovo. Non era un gran piano.
$ coperta | La coperta di lana
i: Grigia, ruvida, della misura di un uomo sdraiato.
o: Non è freddo che ho. È fretta. // Con una coperta non si apre niente e non si convince nessuno.
$ fantoccio | Il fantoccio
i: Paglia arrotolata nella coperta. Ha le mie spalle e, spero per lui, un altro destino.
o: Il fantoccio deve dormire, non passeggiare. // Il suo posto è uno solo: il mio.
$ cucchiaio | Il cucchiaio
i: Ferro povero, manico piatto. È spuntato come un consiglio del reggente.
o: È ancora solo un cucchiaio. Troppo grosso, troppo tondo. // Ci vorrebbe un po’ di filo, e una pietra per darglielo.
$ lama | Il cucchiaio affilato
i: Il manico adesso è una lama sottile. La cavalleria non approverebbe. La necessità sì.
o: Non ho intenzione di ferire nessuno, e nemmeno quello. // La lama è sottile: cerca una fessura.
$ fiasco | Il fiasco di Brusco
i: Vino nero, forte. A Brusco basta l’odore, ormai.
o: Il vino lo tengo per chi ha sete di guardia. // Non lo verso. Un fiasco pieno è una chiave, in certi posti.
$ corda6 | La corda di sei lenzuola
i: Sei lenzuola di lino e nodi da marinaio. Un fagotto che si porta con un braccio.
o: Qui non c’è niente da cui calarsi. // Una corda bianca, di notte, si nota. Meglio usarla nel posto giusto.
$ corda8 | La corda di otto lenzuola
i: Otto lenzuola di lino e nodi da marinaio. Pesa come un bambino addormentato.
o: Qui non c’è niente da cui calarsi. // Una corda bianca, di notte, si nota. Meglio usarla nel posto giusto.
$ corda12 | La corda di dodici lenzuola
i: Dodici lenzuola di lino. Per portarle a spasso ci vorrebbe un mulo.
o: Qui non c’è niente da cui calarsi. // Una corda bianca, di notte, si nota. Meglio usarla nel posto giusto.
$ chiave | La chiave grande
i: Una chiave grossa, lucida, con un cartellino: «Il vecchio. Non toccare».
o: Non è la sua serratura. // Questa chiave apre una porta sola, e so di chi è.
$ moneta | Una moneta vecchia
i: Un ducato d’argento, dei tempi buoni. Il profilo del duca Alberico: barba corta, naso rotto, sguardo dritto.
o: Non voglio comprare niente. Voglio capire una cosa. // È un ritratto, prima che una moneta. Va messo vicino a una faccia.

% forca | All’alba mi impiccano per un cavallo che mi veniva dietro da solo.
% chiavistello | Tra la porta e il muro si vede il chiavistello. Una lama sottile potrebbe spostarlo.
% spioncino | Brusco guarda dallo spioncino a ogni campana. Vuole vedere qualcuno nel letto.
% messo | Nel mio letto dorme un fantoccio.
% fuori | Ho superato il giro delle guardie. Dal corridoio si va ovunque, con la faccia giusta.
% serratura | La cella di Zenobio ha una serratura nuova e grossa. Molta, per un vecchio qualunque.
% serve_parola | Per salire sulle mura serve la parola d’ordine.
% tramonto | Il cavallo del capitano Morgante si chiama Tramonto.
% cambia | Il capitano cambia la parola ogni sera, e sceglie sempre una cosa a cui vuole bene.
% parola | La parola d’ordine di stasera è «Tramonto».
% travestito | Ho addosso il tabarro di una guardia.
% vestito | Con l’elmo in testa non mi riconosce nessuno.
% lenzuola | Ogni lenzuolo è lungo quattro braccia.
% nodi | Ogni nodo si mangia un braccio: di un lenzuolo ne restano tre.
% altezza | Dal merlo all’acqua ci sono ventiquattro braccia.
% pane | Il reggente fa dare a Zenobio pane bianco, e non vuole che si chieda perché.
% noi | Zenobio, quando si distrae, dice «noi» invece di «io».
% duca | Zenobio è il duca Alberico, che tutti credono morto da dieci anni.
% libero | Il duca è fuori dalla cella.

? porta | inizio | fuori | Come si apre la porta? | Il chiavistello si vede dalla fessura. | Ci vuole una lama sottile. E qualcuno che dorma al posto tuo. | Affila il cucchiaio sulla pietra, metti nel letto un fantoccio di paglia e coperta, poi usa la lama sulla porta.
? abito | fuori | travestito | Come si gira per la torre? | Chi è vestito da guardia non viene guardato. | I tabarri si lavano, qualche volta. | Vai in lavanderia e chiedi il tabarro a Nerina.
? parola | travestito | parola | Qual è la parola d’ordine? | La sceglie il capitano, ogni sera. | Il capitano vuole bene a una cosa sola, e ha una coperta col nome. | Guarda la gualdrappa in lavanderia e di’ quel nome a Tozzo.
? corda | parola | corda_ok | Quante lenzuola servono? | Bisogna sapere quanto sono alte le mura, e quanto lino si perde nei nodi. | Isotta vede le mura da sotto. Nerina conosce i suoi nodi. | Ventiquattro braccia, tre per lenzuolo: ne servono otto.
? porta2 | parola | vestito | Si può uscire dalla porta grande? | Al buio, un elmo copre molto. | Il capitano fa domande: ricordati che cosa manca al suo cavallo. | Prendi l’elmo in guardia, mettilo, poi parla con Morgante sulle mura.
? vecchio | fuori | duca | Chi è davvero Zenobio? | Un vecchio qualunque non mangia pane bianco. | Quel naso rotto si è già visto, in piccolo e d’argento. | Fatti dare la moneta da Isotta e mostrala a Zenobio.
? chiave | duca | libero | Come si libera il duca? | La chiave è appesa in guardia. | Tozzo la sorveglia, finché ha sete. | Prendi il fiasco di Brusco, dallo a Tozzo, stacca la chiave e apri la cella.
? fine_duca | libero | fine_vicina | E adesso? | Un duca da solo non basta. Serve chi comanda gli uomini. | Morgante ha giurato fedeltà a quella faccia. | Mostra la moneta al capitano, sulle mura.

~ brusco
paglia(sospetto): Che fai con la paglia? / Ho freddo. / Ah. Hai ragione. Fa freddo.
cucchiaio: Tienilo. Tanto non lo conto. Le forchette, quelle le conto.
coperta: Copriti, copriti. Non voglio che ti prenda un malanno prima di… Copriti.
lama: … / Ronfa. Se sapesse che cosa ho in mano, ronferebbe peggio.
moneta: Nel sonno chiude la mano sulla moneta. Gliela sfilo di nuovo. Abitudine, la sua.
resto: Brusco russa in tre tonalità. Non è il momento di svegliarlo. // Gli passo l’oggetto davanti al naso. Sorride. Chissà che cosa sogna. // Lascialo dormire. È la cosa più gentile che può fare per me.
~ tozzo
corda6|corda8|corda12(dubbio): Lenzuola? / È il mio turno di bucato. / A me non lo dicono mai.
moneta(sorpreso): Un ducato vecchio! Con quella faccia lì si comprava un porco intero. Adesso, neanche le orecchie.
chiave(sospetto): Quella è del chiodo. Rimettila al chiodo. Più tardi, eh. Con comodo.
lama: Bel cucchiaio. Io alla mia zuppa voglio più bene.
coperta: Hai freddo? Balla.
resto: Io sto di guardia. Le cose le guardano gli altri. // Non è nei miei ordini. I miei ordini sono due. // Mettilo giù e tira i dadi.
~ nerina
paglia: Paglia? Qui dentro? Sul bucato pulito? Fuori!
coperta(offeso): Quella coperta non vede l’acqua dai tempi del duca. Dammela. No, non darmela.
cucchiaio|lama(sorride): Hai affilato un cucchiaio. Sei il prigioniero più bravo di quest’anno.
fiasco: Il vino rosso è il mio nemico. Portalo a Tozzo, che almeno se lo beve.
corda6|corda8|corda12(orgoglioso): Nodi piani, tirati bagnati. I miei. Non ti tradiscono.
chiave(sorpreso): Quella del vecchio! Trattalo bene. È l’unico, qui, che dice «per favore».
moneta(triste): Il duca Alberico. Mia madre gli lavava le camicie. Un giorno non ci fu più niente da lavare.
resto: Si lava o si butta. Decidi. // Se non è sporco, non mi riguarda. // Ho le mani bagnate. Fammelo vedere, ma da lontano.
~ zenobio
paglia: Una notte ne facemmo una corona. Eravamo molto annoiati.
coperta: È la tua. La nostra è peggio.
fantoccio(ride): Ti somiglia. È anche più calmo.
cucchiaio(furbo): Il ferro si affila sulla pietra, ragazzo. E la pietra, qui, non manca.
lama: Bene. Adesso cerca la fessura. C’è sempre una fessura.
fiasco: Dieci anni che non beviamo vino. Tienilo per chi ha le chiavi.
corda6|corda8|corda12(triste): Una bella corda. Ma noi abbiamo settant’anni, e due ginocchia che non si parlano.
chiave(sorpreso): Quella chiave. L’abbiamo sentita girare una volta sola.
resto: Non ci serve, grazie. Qui dentro impari a non volere molto. // Interessante. Ai nostri tempi si faceva diversamente. // Tienilo tu, ragazzo. Tu devi andare più lontano.
~ isotta
lama(sorride): Un cucchiaio? Mio nonno conquistò un castello con meno.
corda6|corda8|corda12(orgoglioso): Bianca e robusta! Se scendi, sono sotto di te. E non guardare giù: guarda me.
fiasco: Dopo, Lapo. Dopo.
chiave: Hai la chiave di qualcuno? E allora che ci fai ancora qui?
moneta(calmo): Tienila. Era di mio padre. Diceva che un duca con il naso rotto è un duca che è stato in prima fila.
resto: Non riesco a prenderlo, da qui. E mi si bagna il mantello. // Bello. Portalo fuori, insieme a te. // Lapo, l’alba non aspetta.
~ morgante
corda6|corda8|corda12(sospetto): Che cos’hai lì sotto? / Bucato, signore. / A quest’ora. Povero diavolo.
fiasco(offeso): Vino in servizio? Fallo sparire. Prima che lo veda. Non l’ho visto.
chiave(sospetto): Quella deve stare al suo chiodo. Ordine del reggente. Non mio. Del reggente.
lama: Un cucchiaio. Meno male che non siamo in guerra.
resto: Ti sembro un mercante? // Torna al tuo posto. // Parla, oppure cammina. Tutte e due le cose no.

## inizio
_: La torre di Montefosco ha cento gradini, sei guardie e una sola lavandaia. In cima alla torre c’è una cella, e nella cella c’è un cavaliere.
brusco(triste): Ti ho portato la zuppa. C’è anche una rapa intera. Di solito non la metto.
milo: Tanto riguardo? Brusco, che cosa succede?
brusco: Domattina. All’alba. Il falegname ha finito.
milo(sorpreso): Per un cavallo? Mi veniva dietro!
brusco: Lo so. L’hanno visto tutti. Ma il reggente dice che è furto. Io dico quello che dice il reggente. Mangia, che si fredda.
_: Il chiavistello scorre. I passi si allontanano. Dal muro, qualcuno bussa due volte.
[!forca] [!inizio]

## brusco.ciao ? !via
brusco: Sono ancora qui. Sto… controllando la porta. È una bella porta.
--
brusco: Dimmi, cavaliere. Finché posso.
## brusco.ciao@2 ? via # solo
_: Brusco dorme seduto, con la bocca aperta. A ogni respiro le chiavi suonano. Meglio non fare domande.
--
_: Dorme ancora. Sogna qualcosa che si mangia.
## brusco.forca ? !via
> Non puoi lasciare la porta aperta?
brusco(paura): E poi impiccano me. Ho tre figlie. E mi piace il collo così com’è.
brusco(triste): Mi dispiace, cavaliere. Sul serio. Ti ho messo la rapa.
## brusco.notte ? !via
> Resti di guardia tutta la notte?
brusco: Passo a ogni campana e guardo dallo spioncino. Se ti vedo nel letto, sto tranquillo e torno sulla mia panca. Tu dormi, così dormo anch’io.
[!spioncino]
## brusco.vecchio ? !via
> Chi è il vecchio qui accanto?
brusco(dubbio): Zenobio. Era già qui quando sono arrivato. Gli porto pane bianco tutti i giorni. Ordine. Io pane bianco lo mangio a Pasqua.
[!pane]
## brusco.sera ? !via+spioncino # fine
> Buonanotte, Brusco. Provo a dormire.
brusco(triste): Ecco, bravo. Buonanotte, cavaliere. È stato… Buonanotte.
_: Esce. Lo sento sedersi, stappare qualcosa, sospirare. Dopo un po’ il sospiro diventa un russare.
[!via]

## zenobio.ciao
zenobio(calmo): Buonasera, cavaliere. Abbiamo sentito del falegname. Ce ne dispiace.
--
zenobio: Siamo qui. Da dieci anni siamo qui.
## zenobio.ciao@2 ? duca+!libero
zenobio(calmo): Chiamaci ancora Zenobio. Ci siamo affezionati.
## zenobio.ciao@3 ? libero
zenobio(sorride): Il corridoio è lungo quarantadue passi. Ce lo eravamo sempre chiesto.
--
zenobio: Dal capitano, ragazzo. Con la moneta in mano.
## zenobio.fuga ? !fuori
> Si può uscire, da qui?
zenobio(furbo): In dieci anni abbiamo studiato la tua porta attraverso questa grata. Il chiavistello è vecchio. Con una lama sottile si sposta da dentro.
milo: E perché nessuno l’ha fatto?
zenobio: La mia serratura è nuova. E tutti gli altri mangiavano la zuppa col cucchiaio. Nessuno ha mai guardato il cucchiaio.
[!chiavistello]
## zenobio.guardie ? !fuori
> E le guardie?
zenobio: Fanno sempre lo stesso giro. Dieci anni, lo stesso giro. Ci sono delle nicchie, nel muro. Chi sta fermo in una nicchia, per loro è un muro.
zenobio: E Brusco guarda dallo spioncino a ogni campana. Un letto vuoto fa molto rumore.
[!spioncino]
## zenobio.noi
> Perché dici sempre «noi»?
zenobio(sorpreso): Diciamo… Dico «noi»? Un’abitudine. Dieci anni da soli: si finisce per fare compagnia a sé stessi.
[!noi]
## zenobio.naso
> Come ti sei rotto il naso?
zenobio(sorride): Un ponte, una battaglia e uno scudo che stava dalla parte sbagliata. Vincemmo. Da allora dormiamo solo su un fianco.
## zenobio.vieni ? fuori+!libero
> Vieni con me.
zenobio(triste): Giù da una corda? A settant’anni? Vai tu, ragazzo. Però, se trovassi una porta… per una porta saremmo ancora capaci di camminare.
## con.moneta.zenobio ? !duca
_: Metto la moneta controluce, accanto al suo profilo. La barba è cresciuta. Il naso no.
milo(sorpreso): Alberico di Montefosco. Ti hanno pianto per tre giorni. C’era una bara.
zenobio(triste): Piena di sassi, immaginiamo. Nostro fratello non aveva il coraggio di ucciderci. Però aveva una torre.
zenobio(calmo): Non lo dire a Brusco. Penserebbe a tutte le volte che ha dimenticato il sale.
[!duca] [!noi]
## con.moneta.zenobio@2 ? duca
zenobio(sorride): Ci hanno fatto le orecchie troppo grandi. Lo abbiamo sempre detto.

## con.cucchiaio.cella.pietra
_: Avanti e indietro, avanti e indietro. Il manico si assottiglia. Per coprire il rumore, Zenobio tossisce a tempo.
[-cucchiaio] [+lama]
## usa.cella.pietra@2 ? lama
Il cucchiaio taglia già abbastanza. Se insisto resta solo la pietra.
## usa.cella.scodella@2 ? cucchiaio|lama
La zuppa è rimasta. Neanche le rape vogliono finire così.
## guarda.cella.scodella@2 ? cucchiaio|lama
Una scodella di zuppa fredda, senza cucchiaio. Non se ne accorgerà nessuno.
## unisci.paglia.coperta
Arrotolo la paglia nella coperta. Spalle, schiena, ginocchia piegate. Somiglia a un cavaliere rassegnato.
[-paglia] [-coperta] [+fantoccio]
## con.fantoccio.cella.letto
_: Lo sistemo su un fianco, con la faccia al muro. Gli rimbocco la coperta. Non si sa mai.
[-fantoccio] [!messo]
## con.paglia.cella.letto
Un mucchio di paglia sul letto resta un mucchio di paglia. Deve avere addosso qualcosa.
## con.coperta.cella.letto
Una coperta vuota non inganna nessuno. Deve avere qualcosa dentro.
## usa.cella.letto@2 ? messo
Dorme così bene. Non me la sento di disturbarlo.
## guarda.cella.letto@2 ? messo
Un cavaliere di paglia, girato verso il muro. Dallo spioncino sembrerò molto sereno.
## con.lama.cella.porta ? !via
Brusco è ancora qui. Prima deve andare a sedersi sulla sua panca.
## con.lama.cella.porta@2 ? via+!messo
Potrei farcela. Ma alla prossima campana Brusco guarda dallo spioncino, e il letto è vuoto.
[!spioncino]
## con.lama.cella.porta@3 ? via+messo
_: La lama entra nella fessura e trova il ferro. Un dito. Due dita. Il chiavistello scivola via senza un lamento.
zenobio: Le nicchie, ragazzo. Ricorda le nicchie.
[!sbloccata] [prova:ronde]
## usa.cella.porta@2 ? sbloccata
La porta è accostata. Fuori ci sono la torre, tre torce che girano, e una scala in fondo.
[prova:ronde]
## prova.ronde.si
_: L’ultima torcia gira l’angolo. Sei passi in punta di piedi, e sono dall’altra parte.
[!fuori] [atto:2] [vai:corridoio]
## prova.ronde.no
_: Corro. Dietro di me, passi. Mi infilo nella cella e accosto la porta. Il cuore fa più rumore di tutta la torre.
zenobio(calmo): Quasi. La prossima volta conta i loro passi, non i tuoi.
## prova.ronde.oltre
zenobio(calmo): Ascolta. Dieci anni che li sentiamo passare. Adesso ti diciamo noi quando.
_: Attraverso il muro, la voce del vecchio conta piano. «Fermo. Fermo. Va’.» E vado.
[!fuori] [atto:2] [vai:corridoio]

## con.chiave.corridoio.grata ? !duca
La chiave gira. Poi mi fermo. Dove lo porto, un vecchio che non può correre? Prima devo capire perché lo tengono così stretto.
## con.chiave.corridoio.grata@2 ? duca
_: La serratura nuova ha un suono vecchio. La porta si apre. Zenobio resta un momento sulla soglia, come se ci fosse un gradino.
zenobio(sorpreso): È più larga di come la ricordavamo.
milo: Vostra grazia, da questa parte.
zenobio(calmo): Un cavaliere che parla piano. Bene. Adesso ci serve un uomo che parli forte. Il capitano giurò davanti a noi. Portagli quella moneta.
[-chiave] [!libero] [atto:3]
## con.fiasco.brusco
Glielo rimetterei in mano, ma serve a qualcuno che è sveglio.

## nerina.ciao
nerina(sorpreso): Un uomo senza calzini che esce dal muro. O sei un fantasma, o sei il cavaliere.
milo: Per ora il cavaliere.
nerina: Allora abbassa la voce e gira quella manovella.
--
nerina: Parla, ma lavora.
## nerina.ciao@2 ? travestito
nerina(sorride): Eccola, la mia guardia più pulita.
## nerina.tabarro ? !travestito
> Mi serve quel tabarro.
nerina(sospetto): Lo so, a che cosa ti serve. Dimmi una cosa sola: il cavallo l’hai rubato?
milo: Mi veniva dietro.
nerina(ride): L’ho visto dalla finestra. Trottava come un cagnolino. Tieni. Se ti prendono, l’hai preso da solo.
_: Il tabarro è caldo e sa di cenere. Mi copre fino alle ginocchia. Sotto resto io, ma non si vede.
[!travestito]
## nerina.parola ? travestito+!parola
> Sai la parola d’ordine?
nerina: Il capitano la cambia ogni sera. Ma ha poca fantasia: sceglie sempre una cosa a cui vuole bene. Una volta era «Mamma».
milo: E adesso a chi vuole bene?
nerina(furbo): Guarda che cosa mi fa lavare.
[!cambia]
## nerina.nodi ? lenzuola
> Quanto resta di un lenzuolo, dopo averlo annodato?
nerina: Quattro braccia sono lunghi, e un braccio se lo mangia il nodo. Ne restano tre. Non tirarla per le lunghe con i nodi piccoli: i nodi piccoli mentono.
[!nodi]
## nerina.corda ? lenzuola+parola+!corda6+!corda8+!corda12 # resta
> Mi prepari una corda di lenzuola?
nerina(deciso): Dimmi quante. Le annodo bagnate, così tengono. Ma se sbagli il conto, non è colpa del lino.
[menu:quante]
## quante.sei # resta fine
> Sei.
_: Nerina annoda e tira. Sei lenzuola, cinque nodi, un bel fagotto.
[+corda6]
## quante.otto # resta fine
> Otto.
_: Nerina annoda e tira. Otto lenzuola, un fagotto che si abbraccia appena.
nerina: Bel numero. Rotondo due volte.
[+corda8]
## quante.dodici # resta fine
> Dodici.
_: Nerina annoda e tira, e poi annoda ancora. Il fagotto alla fine è più grosso di me.
[+corda12]
## quante.dopo # resta fine
> Devo fare bene il conto.
nerina: Fallo. Le mura non si accorciano per gentilezza.
## nerina.rifai ? corda6|corda8|corda12 # resta
> Rifacciamo la corda. Ho sbagliato il conto.
nerina(calmo): Meglio sbagliarlo qui che là fuori. Dammi.
_: Disfa i nodi in un momento e rimette le lenzuola sul mucchio.
[-corda6] [-corda8] [-corda12]
## nerina.vecchio
> Che cosa sai del vecchio Zenobio?
nerina(pensoso): Che piega le camicie come un signore. Ma le prime che lavai, dieci anni fa, avevano una corona ricamata, scucita in fretta. Pensai che le avesse rubate.
[!noi]

## tozzo.ciao ? !parola
tozzo(sospetto): Alt! Chi va là! Parola d’ordine!
--
tozzo: Alt! Parola! … Ah, sei quello di prima. Parola lo stesso.
## tozzo.ciao@2 ? parola
tozzo(sorride): Ah, sei tu. Non so chi sei, ma sei tu.
--
tozzo: Siediti. Tira i dadi.
## tozzo.parola ? !parola # resta
> La parola d’ordine…
tozzo: Sentiamo.
[menu:parola]
## parola.vittoria # resta
> «Vittoria».
tozzo: No. Quella era a Natale. Riprova, che ti vedo stanco.
## parola.morgante # resta
> «Morgante».
tozzo(ride): Magari! No. Il capitano a sé stesso non ci pensa. Riprova.
## parola.tramonto ? tramonto # fine
> «Tramonto».
tozzo(sorride): Giusta! Che poi al tramonto era già giusta. Mah. Passa.
[!parola]
## parola.via # resta fine
> Ce l’ho sulla punta della lingua. Torno subito.
tozzo: Fai con comodo. Io non mi muovo. Non posso.
## tozzo.vecchio ? parola
> Perché la chiave del vecchio è appesa qui, da sola?
tozzo: Ordine del reggente. Chi la tocca passa un guaio. Io non la tocco. Non la guardo neanche. Cioè, la guardo, perché devo guardare che nessuno la tocchi.
[!chiave_vista]
## tozzo.mura ? parola
> Chi c’è sulle mura?
tozzo(paura): Il capitano in persona. È di cattivo umore: ha dovuto mandare a lavare la coperta del cavallo. Ti fa delle domande, eh. Tu rispondi corto.
## con.fiasco.tozzo ? parola
_: Gli mostro il fiasco. Tozzo guarda la porta, guarda il chiodo, guarda il fiasco.
tozzo(dubbio): In servizio non si beve.
milo: Infatti. Si assaggia.
_: Tozzo si gira verso il muro, così non si vede da solo. Il chiodo resta senza guardia.
[-fiasco] [!bevuto]
## con.fiasco.tozzo@2 ? !parola
tozzo: Prima la parola. Poi il vino. È già tanto che l’ordine è questo.
## usa.guardia.rastrelliera@2 ? parola
Prendo l’elmo buono e me lo calco in testa. Tozzo annuisce: finalmente uno che si mette in ordine.
[!vestito]
## usa.guardia.chiodo@2 ? bevuto+!chiave+!libero
_: Due passi, una mano. Tozzo sta bevendo alla salute del muro. La chiave pesa più di quanto pensassi.
[+chiave]
## usa.guardia.chiodo@3 ? chiave|libero
Resta il chiodo. Tozzo continuerà a sorvegliarlo con grande attenzione.
## guarda.guardia.chiodo@2 ? chiave|libero
Un chiodo, senza niente. Nessuno se n’è ancora accorto. Il cartellino però diceva il vero: era importante.

## isotta.ciao
isotta(sorpreso): Lapo! Sei fuori! Cioè, sei dentro, ma più vicino.
milo(sorride): Isotta. Avevi detto che non venivi.
isotta: Avevo detto che eri uno sciocco. Non è la stessa cosa.
--
isotta: Sono qui. L’acqua è fredda e le rane sono maleducate.
## isotta.altezza ? !altezza
> Da lì vedi le mura? Quanto sono alte?
isotta(pensoso): Aspetta. Un remo è tre braccia. Il remo ci sta… otto volte. Ventiquattro braccia, dal merlo all’acqua.
isotta(deciso): Se scendi, scendi da quel merlo. Io mi metto sotto.
[!altezza]
## isotta.moneta ? !moneta
> Hai del denaro con te?
isotta: Una moneta sola, era di mio padre. Un ducato vecchio, con il duca Alberico. Oggi non la accettano neanche i mendicanti.
_: La lancia attraverso la grata. La prendo al volo. Il duca ha la barba corta e il naso rotto.
[+moneta]
## isotta.duca
> Com’era il duca Alberico?
isotta(triste): Mi prese in braccio quando avevo sei anni, e io gli toccai il naso storto. Rise. Poi morì di febbre, dissero, in una notte sola. Suo fratello pianse tantissimo. Troppo.
## isotta.reggente
> Perché il reggente ce l’ha con me?
isotta: Perché al mercato gli hai chiesto, davanti a tutti, dove finissero le tasse. Il cavallo è arrivato dopo.
## isotta.zenobio ? duca
> Isotta. Il duca è vivo. È qui.
isotta(sorpreso): Il naso?
milo: Rotto.
isotta(deciso): Allora non basta scappare, Lapo. Oppure sì. Decidi tu. Io ho una barca, non un esercito. L’esercito ce l’ha Morgante.

## morgante.ciao
morgante(sospetto): Chi sei? Non ti conosco. Vieni alla luce. Anzi no, resta lì: la luce mi dà fastidio.
--
morgante: Ancora tu. Parla.
## morgante.cavallo
> Un bel cavallo, signore.
morgante(calmo): Tramonto. L’unico, qui dentro, che non mi abbia mai mentito.
morgante(triste): Il reggente dice che me l’hanno rubato. Io c’ero. Quel cavaliere aveva una mela in tasca, tutto qui. Ma il reggente dice, e io eseguo.
[!cavallo]
## morgante.duca
> Lei ha servito il duca Alberico, signore?
morgante(triste): Da ragazzo. Gli tenevo lo scudo, al ponte. Fu il mio scudo a rompergli il naso. Lui rise. Io no. Ho giurato davanti a lui. Un giuramento non finisce con una febbre.
## morgante.uscita ? vestito # resta
> Cambio della guardia al ponte, signore.
morgante(sospetto): Non è scritto. Tu, sotto quell’elmo. Se sei dei miei, sai rispondere. Che cosa manca, stanotte, al mio cavallo?
[menu:domanda]
## morgante.uscita2 ? !vestito
> Cambio della guardia al ponte, signore.
morgante(offeso): Senza elmo? Torna quando sei vestito da soldato, e non da panni stesi.
## domanda.mela # resta fine
> Una mela, signore.
morgante: Sempre. Ma non è la risposta. Torna al tuo posto.
## domanda.sella # resta fine
> La sella, signore.
morgante(offeso): Di notte? Tu non hai mai visto un cavallo. Torna al tuo posto, prima che ti chieda il nome.
## domanda.gualdrappa ? tramonto # resta fine
> La gualdrappa, signore. È a lavare. Ha freddo.
morgante(sorpreso): …Ha freddo. L’unico che se n’è accorto, in tutta la torre.
morgante(calmo): Vai al ponte, soldato. E quando smonti, passa a prendergli la coperta.
[!fine_vicina] [menu:ponte]
## domanda.niente # resta fine
> Non saprei, signore.
morgante: Almeno sei sincero. Fuori dai piedi.
## ponte.va # resta fine
> Agli ordini. (Esco dalla porta grande.)
_: Il corridoio, il cortile, il ponte. Le tavole suonano sotto i miei passi, e nessuno conta che sono passi in più.
[pausa] [fine:porta]
## ponte.resta # resta fine
> Prima finisco il giro delle mura, signore.
morgante: Zelante. Mi piaci. Quando hai finito, il ponte è là.
## con.moneta.morgante ? !libero
morgante(triste): Il duca. Dove l’hai presa? No, non me lo dire. Mettila via. Certe facce fanno male, di notte.
## con.moneta.morgante@2 ? libero
_: Gli metto la moneta in mano. Poi mi faccio da parte. Nell’ombra della scala c’è un vecchio con la schiena dritta.
zenobio(calmo): Morgante. Lo scudo, la prossima volta, un po’ più in basso.
_: Il capitano guarda la moneta. Guarda il vecchio. L’elmo gli cade e rotola giù per i gradini, uno per uno.
morgante(triste): Mio signore. Dieci anni. Avevo le chiavi a trenta passi.
zenobio: E noi avevamo un ottimo vicino. Alzati, capitano. Fa freddo, e c’è un falegname da pagare lo stesso.
[!fine_vicina] [pausa] [fine:duca]

## usa.mura.merlo@2 ? merlo
Il merlo è pronto. Adesso ci vuole la corda giusta.
## con.corda8.mura.merlo
_: Un giro attorno al merlo, un nodo doppio, un respiro. Il fagotto bianco si srotola nel buio. In fondo, uno sciacquio: ha toccato l’acqua appena appena.
[!corda_ok] [menu:cala]
## con.corda6.mura.merlo
_: Lego, controllo, scendo. Mano, mano, nodo. Poi i piedi non trovano più niente. Sotto ci sono ancora sei braccia di aria.
isotta(paura): Troppo corta! Torna su!
_: Risalire è peggio che scendere. Sul merlo resto sdraiato un bel po’, a rifare il conto.
## con.corda12.mura.merlo
_: La corda scende, scende, e il fondo si ammucchia nell’acqua con un tonfo. Una lanterna, sul ponte, si gira verso il rumore.
_: Tiro tutto su, grondante. La lanterna aspetta, poi si stanca. Troppa corda, stavolta. Devo rifare il conto.
## cala.si # resta fine
> Scendo.
_: Mano, mano, nodo. La pietra è fredda, il lino tiene. Sopra di me qualcuno grida, una campana comincia a suonare.
isotta(deciso): Guarda me, Lapo! Me!
_: L’ultimo nodo. La barca. Le sue braccia, e poi i remi.
[!fine_vicina] [pausa] [fine:corda]
## cala.no # resta fine
> Non ancora. Tiro su la corda.
Raccolgo tutto, in fretta. Il lino è bianco, e la luna non sta dalla mia parte.


## entra.fossato
_: In fondo alla lavanderia lo scarico diventa una scala, e la scala diventa acqua. Dietro una grata, una barca. Sulla barca, un mantello rosso.
## entra.mura
_: Aria. Tanta, fredda, tutta insieme. Per la prima volta da un mese vedo il cielo intero.
`;
