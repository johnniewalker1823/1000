// Atto quarto: le tre strade.
export default `
## osservatorio.entra
_: Fuori le mura, su una collina di sassi. Un muro alto con tre fori, e davanti al muro un pavimento di lastre tutte uguali.
idris: Siete venuti per la galleria. Sotto una di queste lastre c'è il pozzo per scendere. Mio nonno sapeva quale.
amina: E lei?
idris: Io so a che ora fa ombra.
## idris.ciao
idris: Chieda, chieda. La capra ha già sentito tutto.
--
idris: Il sole non aspetta, ma io sì.
## idris.fori
> A che cosa servono i tre fori?
idris: Uno per stagione. Sole, foglia, onda. In ogni foro andava un'asta di bronzo, e a mezzogiorno l'ombra dell'asta indicava qualcosa. Una lastra, credo. L'asta è lì per terra, ci lego la capra.
[!sai_fori]
## idris.stagione
> In che stagione siamo?
idris: Guardi i campi. Quelli piegati in due non cercano monete.
Seminano.
idris: Seminano. In ritardo, ma seminano.
[!stagione]
## idris.capra
> La capra ha un nome?
idris: Meridiana. Si sdraia sempre all'ombra, e io so l'ora.
## idris.strada
> Dove porta la galleria?
idris: Alla cisterna grande, e di lì al canale coperto. Prima del terremoto le barche ci andavano fino al Luma. Sotto troverete Bashir. Se sentite battere, è lui.
## idris.via
>* Grazie, Idris.
idris: Spostatevi, che mi fate mezzogiorno.
## asta.prendi
Un'asta di bronzo, lunga come me. La capra è sciolta e non ne approfitta.
[+asta]
## fori.no
Dai fori passano tre macchie di luce e basta. Ci andava infilato qualcosa che facesse ombra.
## fori.menu
È quasi mezzogiorno. In quale foro mettiamo l'asta?
--
L'asta è libera. Quale foro?
## fori.sole
> Nel foro del sole.
_: L'ombra dell'asta attraversa il pavimento e si ferma sul pranzo di Idris.
idris: È solo formaggio, ve lo assicuro.
## fori.foglia
> Nel foro della foglia.
_: L'ombra attraversa il pavimento, si accorcia, si ferma. La punta cade al centro di una lastra uguale a tutte le altre.
amina: Suona vuota!
_: In tre la solleviamo. Sotto ci sono gradini, aria fresca e, lontano, un piccone.
idris: Quella. Ci ho mangiato sopra per trent'anni.
[-asta !lastra]
## fori.onda
> Nel foro dell'onda.
_: L'ombra esce dal pavimento, scende la collina e indica un cespuglio.
amina: Se fosse la stagione della piena, scaveremmo un cespuglio. In che stagione siamo?
## fori.via
>* Ci penso ancora.
idris: Mezzogiorno torna anche domani.
## lastre.solleva
Ne sollevo una a caso. Sotto c'è un ragno che non aspettava visite. Ce ne sono altre duecento.
--
A caso no. Qualcosa deve indicare quella giusta.
## lastre.aperta
La scala è aperta. Scende per un bel pezzo.
## cannocchiale.guarda
[!stagione]
Contadini chini, sacchi di semi, uccelli che seguono i sacchi. Si semina.
--
Si semina ancora. Gli uccelli sono ingrassati.
## capra.tocca
La capra accetta la carezza e un bottone.
--
Ho finito i bottoni.

## condotta.entra
_: Sotto. Una galleria alta come una persona, un filo d'acqua sul fondo, e ogni cinquanta passi un pozzo da cui scende la luce.
bashir: Attenti alla testa! Troppo tardi. La battono tutti lì.
## bashir.ciao
bashir: Se parlo smetto di scavare, e se smetto mi raffreddo. Ma dite.
--
bashir: Dite, dite. Il fango non scappa.
## bashir.picconi
> Come fa a orientarsi, qua sotto?
bashir: Guardo i colpi. Chi scavava partiva dallo sbocco e andava incontro all'acqua. Il piccone lascia un solco che va avanti. I solchi puntano sempre verso l'acqua.
E noi vogliamo andare verso l'acqua.
bashir: Allora seguite i solchi. Se vi vengono incontro, state tornando a casa.
[!picconi]
## bashir.mestiere
> Chi le ha insegnato il mestiere?
bashir: Mio padre, che stava dove sto io. E suo padre, che stava dove state voi e batteva la testa.
## bashir.affresco
> Chi ha dipinto l'affresco?
bashir: Quelli che scavavano, nelle pause. Una donna che semina, poi una barca sui campi, poi un cane che dorme al sole. Il giro dell'anno. Chi lavora sotto terra vuole sapere che cosa si perde.
[!giro]
## bashir.via
>* La lasciamo al suo fango.
bashir: È buon fango. Ci fanno i vasi.
## bivio.menu
Primo bivio. Le pareti raccontano da che parte scavavano.
--
Si ricomincia dal primo bivio.
## bivio.due
Secondo bivio. Qui la galleria si allarga.
## bivio.tre
Terzo bivio. Si sente odore di acqua ferma.
## bivio.sinistra
> A sinistra.
## bivio.destra
> A destra.
## bivio.lascia
>* Torniamo da Bashir.
bashir: Già qui?
## bivio.giro
_: Dopo cento passi c'è una luce, un filo d'acqua e un uomo che scava.
bashir: Avete fatto il giro. Lo fanno tutti, una volta. Seguite i solchi che vanno avanti, non quelli che vi vengono incontro.
## bivio.arriva
_: Le pareti si aprono. Le nostre voci vanno via e tornano dopo un po'.
[vai:cisterna]
## cesta.fruga
Terra, sassi, un cucchiaio. Il cucchiaio è di Bashir, lo rimetto.
--
Terra e cucchiaio.
## rivolo.bevi
Sa di pietra e di freddo. Ottima.
--
Bevo ancora. Non so quando ricapita.
## cisterna.entra
_: Una sala grande come una cattedrale, retta da cento colonne. Sul fondo asciutto c'è una barca. Tre metri più su, un cancello e un canale buio.
amina: Oh. Oh, che meraviglia.
La barca è quaggiù e il canale è lassù.
amina: Infatti la barca non si porta su. Si porta su l'acqua.
## amina.cisterna
amina: Tre paratoie, e ognuna porta un numero. Bisogna fare la somma della stagione giusta. Troppo poca e non arriviamo, troppa e arriviamo contro il soffitto.
## paratoie.menu
Tre ruote di bronzo. Una goccia. Due gocce. Una barra. Si aprono quelle che servono, poi si dà acqua.
--
Tutte chiuse di nuovo. Quali apriamo?
## paratoie.g1
> La ruota con una goccia.
[suono:ruota]
## paratoie.g2
> La ruota con due gocce.
[suono:ruota]
## paratoie.g3
> La ruota con la barra.
[suono:ruota]
## paratoie.apri
> Acqua!
## paratoie.via
>* Un momento.
amina: Tutti quelli che servono. Aspetta da mille anni.
## paratoie.poca
[suono:acqua]
_: L'acqua entra, solleva la barca di un poco e si ferma. Il cancello resta lassù.
amina: Bassa. La scarico e riproviamo.
## paratoie.troppa
[suono:acqua]
_: L'acqua entra, la barca sale, continua a salire e ci presenta al soffitto.
amina: Troppa! Scarico! Testa!
## paratoie.zero
Con tutte le ruote chiuse esce solo un sospiro.
## paratoie.giusta
[suono:acqua]
_: L'acqua sale piano. La barca si stacca dal fondo, si raddrizza, si ferma alla foglia incisa sul muro. Il cancello è lì davanti, a portata di mano.
amina: Una barra e una goccia. Quattro. Senti come chiude? Neanche uno spruzzo.
Ti sei commossa per una guarnizione.
amina: E tu l'anno scorso per una ricevuta del grano.
_: Il canale coperto ci porta via, piano, al buio, per due giorni. Poi torna il verde.
[atto:5 vai:villaggio]
## barca.spingi
In due la spostiamo di un palmo. Il cancello è tre metri più in alto. Di questo passo no.
## cancello.no
È lassù. Ci arriverei con una scala, o con una barca che galleggia.
## eco.chiama
C'è nessuno?
_: «Uno», risponde la cisterna.
--
Buonasera!
_: «Sera.»

## carovana.entra
_: Terza sera di deserto. Diciotto cammelli, un fuoco, e la signora Oberlin con il taccuino in mano.
oberlin: Professore! Anche lei qui per il falco della sabbia?
tamar: Domani si arriva al pozzo. Se il cammello grigio cammina dritto. Oggi pende.
## tamar.ciao
tamar: Parlate, ma con una corda in mano.
--
tamar: Dite.
## tamar.carico
> Che cosa non va con il cammello grigio?
tamar: Quattro casse, tutte da una parte. Mio fratello. Ogni cassa ha il peso inciso, coi segni dei vecchi, e lui non li sa leggere. Pari a destra e a sinistra, e il cammello ringrazia.
[!sai_carico]
## tamar.strada
> Come trova la strada fra le dune?
tamar: Di notte guardo le stelle. Di giorno guardo i cammelli, che guardano le stelle meglio di me.
## tamar.lumari
> Conosce i Lumari?
tamar: Mia nonna era del Luma. Gente che ti offre da bere prima di chiederti il nome. Se lo fanno, bevi. Se non lo fanno, corri.
## tamar.rusk
> Avete visto le automobili di Rusk?
tamar: Una sull'asse, una nel fosso, due che andavano. Il deserto ha chiesto la sua parte.
## tamar.via
>* Al lavoro.
tamar: Ecco una bella parola.
## oberlin4.ciao
oberlin: Sieda, sieda. Oggi ho visto un corvo. Normale, ma simpatico.
--
oberlin: Ha un binocolo? No? Peccato, era bello.
## oberlin4.carte
> Pock le deve ancora dei soldi?
oberlin: Pock mi deve un orologio, due stivali e una scusa. Lo aspetto con calma.
## oberlin4.aironi
> Quanto manca agli aironi?
oberlin: Un giorno e mezzo. Li troverà in piedi nell'acqua bassa, tutti dalla stessa parte, come gente che aspetta il tram.
[!aironi]
## oberlin4.via
>* Buon lavoro.
oberlin: Non è un lavoro, è una fila molto lunga.
## carico.menu
Quattro casse. Due barre e una goccia. Una barra e una goccia. Due gocce. Una goccia. Da che parte vanno?
--
Il cammello aspetta. Spostiamo una cassa?
## carico.a
> La cassa con due barre e una goccia.
[suono:legno]
## carico.b
> La cassa con una barra e una goccia.
[suono:legno]
## carico.c
> La cassa con due gocce.
[suono:legno]
## carico.d
> La cassa con una goccia.
[suono:legno]
## carico.parti
> In piedi!
## carico.via
>* Ci penso un momento.
tamar: Il cammello anche.
## carico.pende
_: Il cammello si alza, pende, sospira e si risiede. Ha una pazienza offesa.
tamar: Non è pari. Leggete i pesi, una barra vale tre gocce. Mia nonna lo diceva sempre, e io credevo parlasse di pioggia.
[!barra]
## carico.pari
_: Il cammello si alza. Fa un passo, poi un altro, diritto come una riga. Si volta a guardare chi è stato.
tamar: Sette e sette. Mio fratello stasera lava le pentole.
_: Si riparte prima dell'alba. A mezzogiorno compare una macchia verde.
[!carico_ok vai:oasi]
## fuoco.tocca
Mi scaldo le mani. Di giorno le avrei tenute lontane dal sole.
--
Tè alla menta, tre bicchieri. Il terzo è sempre il migliore.
## otri.bevi
Un sorso. Tamar conta i sorsi, e non lo nasconde.
--
Basta così. Manca ancora un giorno.
## cammello.tocca
Il cammello abbassa la testa, mi annusa e decide per il no.
--
Ci riprovo. Stavolta starnutisce.
## tamar.cammello
tamar: Prima i carichi, poi le carezze.
## oasi.entra
_: Bir Tamsal, dieci palme e una pozza. E un camion fermo davanti alla pozza, con Lund seduto sul parafango.
lund: Prima il radiatore. Siamo arrivati alle undici e quattro. Voi alle undici e nove.
tamar: Qui l'ordine lo dà la pietra, non l'orologio.
lund: Quale pietra? Io vedo del muschio.
## tamar2.ciao
tamar: Le bestie sono in piedi da quattro giorni. Fate presto.
--
tamar: Dite.
## tamar2.pietra
> Che cosa dice la pietra?
tamar: Chi beve prima, e quanto. Da quando non la legge nessuno, si litiga. Sotto quel muschio ci sono i segni.
[!sai_pietra]
## tamar2.raschietto
> Ha qualcosa per togliere il muschio?
tamar: Il raschietto per gli zoccoli. Pulitelo, dopo. Anzi, pulitelo anche prima.
[+raschietto]
## tamar2.via
>* Subito.
tamar: Subito è una bella misura.
## lund4.ciao
lund: Undici e dodici. Il radiatore contiene nove litri. La pozza ne contiene pochi di più.
--
lund: La precedenza è un fatto aritmetico.
## lund4.turno
> Beve prima chi dice la pietra.
lund: E che cosa direbbe, la pietra?
## lund4.via
>* Ne riparliamo.
lund: Undici e quindici.
## turno.muschio
Per ora dice muschio.
## turno.arriva
> Prima chi arriva prima.
lund: Appunto. Undici e quattro.
tamar: No, no. Non l'ha detto la pietra, l'ha detto la sua bocca. Rileggete.
## turno.persone
> Prima le persone.
lund: Io sono una persona.
tamar: Anche le mie bestie hanno orecchie, e vi hanno sentito. Rileggete la pietra.
## turno.bestie
> Prima le bestie. Sei coppe.
lund: Sei? Dove è scritto?
Cammello, due barre. Persone, una barra. E in fondo un uomo che corre: chi ha fretta beve per ultimo.
_: Lund si china. Conta le barre. Le riconta. Una regola è una regola.
lund: È inciso. Non posso oppormi a un'incisione.
_: Bevono i cammelli, poi noi, poi la signora Oberlin, che offre da bere a un passero. Il radiatore aspetta.
tamar: Al fiume vi lascio a Berenice. È mia cugina, e guida un battello che dovrebbe essere affondato nel ventidue.
[!turno_oasi vai:battello]
## turno.lascia
>* Torno a guardarla.
lund: Undici e venti.
## pietra.pulisci
Con le unghie ne tolgo un dito quadrato. Il muschio ha più tempo di me.
## pietra.raschia
_: Il muschio viene via a strisce. Sotto ci sono un cammello, due persone, un ometto che corre. E dei segni.
Il cammello: due barre. Le persone: una barra. L'ometto che corre è in fondo, senza niente.
tamar: Il cammello è venuto bene.
[-raschietto !pietra_oasi]
## camion.fruga
lund: Il mezzo contiene dinamite. Non lo tocchi con quella disinvoltura.
amina: Dinamite. Non si fa una diga, con la dinamite. Si fa posto.
--
Dinamite. Ho già smesso di essere curioso.
## palme.scuoti
Cade un dattero. Uno solo, ma maturo.
--
Non ne cadono altri. Il primo era un omaggio.
## pozza.bevi
tamar: Prima la pietra! Anche voi.
## battello.entra
_: Il battello Testuggine. Ha una ruota, una caldaia, e molte toppe. Il fiume Luma si divide in dieci rami, e i rami in altri rami.
berenice: A bordo! Io guardo la caldaia, che se mi distraggo si offende. Il timone lo tenete voi.
Non ho mai guidato un battello.
berenice: Nemmeno lui ha mai portato un professore. Siete pari.
## berenice.ciao
berenice: Parli forte, che la caldaia è gelosa!
--
berenice: Dica!
## berenice.canali
> Come si sceglie il canale giusto?
berenice: Si guarda chi ci sta dentro. Dove un airone sta in piedi c'è mezzo metro, e io ne pesco uno. La carta mente, la zampa no.
[!aironi]
## berenice.canto
> Che cosa stava cantando?
berenice: La canzone del giro. Me l'ha insegnata mia nonna. «La foglia chiama l'onda, l'onda si stanca al sole, il sole dorme e sogna una foglia.» Si canta girando la minestra.
Semina, piena, magra.
berenice: Lei le rovina, le canzoni.
[!giro]
## berenice.battello
> È vero che è affondato nel ventidue?
berenice: Un pochino. L'ho tirato su, l'ho sgridato, e da allora si comporta bene.
## berenice.rusk
> Rusk è passato di qui?
berenice: Ha chiesto quanto costa il fiume. Gli ho detto: solo andata.
## berenice.via
>* Torno al timone.
berenice: Bravo. Se tocca, urli!
## oberlin5.ciao
oberlin: Centosessantadue, centosessantatré... Non mi parli.
Mi scusi.
oberlin: Centosessanta. Pazienza.
--
oberlin: Sssh. Quello zoppica, lo conosco.
## canali.menu
Il fiume si apre in tre. Sinistra, centro, destra.
--
Berenice ha tirato indietro il battello. Si riparte dal primo bivio.
## canali.due
Altri tre rami. Uno vale l'altro, a guardare l'acqua.
## canali.tre
Ultima diramazione. In fondo si vede fumo di cucina.
## canali.sinistra
> A sinistra.
## canali.centro
> Al centro.
## canali.destra
> A destra.
## canali.lascia
>* Fermiamoci un momento.
berenice: Fermarsi è gratis!
## canali.secca
[suono:legno]
_: Un sobbalzo, un gorgoglio, e il battello si siede sulla sabbia. Un airone, in piedi lì accanto, si sposta di un passo per farci posto.
berenice: Ci stava in piedi dentro! In piedi! Indietro tutta, e guardi le zampe!
## canali.arriva
_: L'acqua torna profonda e verde. Fra gli alberi compaiono tetti di canna, orti in fila, e bambini che corrono lungo la riva.
berenice: Il villaggio. Io scarico le arance e sparisco. Ai Lumari dica che il debito della farina lo pago in primavera.
[atto:5 vai:villaggio]
## arance.prendi
Una sola. Ho lasciato una moneta nella cassa.
--
Due sarebbero un'abitudine.
## aironi.saluta
Un airone mi guarda con un occhio, poi con l'altro. Non cambia opinione.
--
Non si muove. Ha l'acqua a metà zampa.

## aerodromo.entra
_: Il campo d'aviazione è un prato in pendenza con un capannone. Accanto all'aereo di Zeno è seduto Pock, su una cassetta di ferro.
zeno: Eccola. Bella, vero? Le mancano solo il magnete, la libertà e un po' di vernice.
pock: Il colonnello dice che non deve muoversi. Finché non si muove, io sto seduto.
## zeno.ciao
zeno: Parli piano, che Pock ascolta. Non capisce, ma ascolta.
--
zeno: Dica.
## zeno.magnete
> Che cosa manca per partire?
zeno: Il magnete. Senza, il motore tossisce e basta. L'hanno chiuso in quella cassetta. Dove si è seduto Pock.
[!sai_magnete]
## zeno.campo
> Il campo è in discesa.
zeno: È il suo bello. Tolga quel cuneo dalla ruota, e la signora se ne va da sola verso il canale. Per questo c'è il cuneo.
[!sai_cuneo]
## zeno.vento
> Il vento è buono?
zeno: Guardi la manica. È buono per andare via.
## zeno.via
>* Vediamo che cosa si può fare.
zeno: Con naturalezza.
## pock4.ciao
pock: Professore! Contento che non è caduto dal ponte. Dico davvero.
Lo aveva sganciato lei, il vagone.
pock: Era un ordine. Io i vagoni li saluto.
--
pock: Sto seduto. Sono qui per quello.
## pock4.alza
> Non le fa male la schiena, lì seduto?
pock: Un po'. Ma mi alzo solo se l'aereo si muove. Me l'hanno fatto ripetere.
[!sai_pock]
## pock4.via
>* Stia comodo.
pock: È di ferro.
## cuneo.togli
_: Un calcetto distratto al cuneo. L'aereo ha un brivido, poi comincia a scendere, lento e dignitoso.
pock: Ehi! Ehi! Si muove! Non deve muoversi!
_: Pock corre, afferra la coda con tutte e due le braccia e la tiene. Pianta i piedi. L'aereo si ferma. La cassetta resta sola.
zeno: Però. Un'àncora con le scarpe.
[!cuneo_via]
## cassetta.no
pock: È occupata.
## cassetta.apri
Il lucchetto è chiuso, il coperchio no. Pock lo teneva giù col peso.
[+magnete]
--
Dentro c'è rimasto un mezzo biscotto. È di Pock, non lo tocco.
## aereo.presto
zeno: Senza magnete può girare l'elica fino a Pasqua.
## aereo.parte
_: Zeno infila il magnete, Amina gira l'elica, il motore tossisce, impreca e parte.
zeno: Tutti dentro! Pock, può lasciare!
pock: Non devo! Ho l'ordine!
zeno: Allora corra!
_: Pock corre per venti metri, attaccato alla coda. Poi lascia, si toglie il cappello e saluta. È un uomo educato.
_: Sotto di noi il canale asciutto taglia il deserto come una riga di matita. Dopo tre ore il motore cambia voce.
zeno: Benzina. Me l'hanno rubata, quei... quei militari. Scendo sulla gola, tenetevi al vostro vicino.
[-magnete vai:gola]
## hangar.apri
Chiuso. Dentro si sente una radio che dà il prezzo del cotone.
## fusti.batti
Vuoto. Vuoto. Vuoto. Questo è un po' meno vuoto, ma è acqua piovana.
## gola.entra
_: Un pianoro largo quanto un'ala, e poi la gola. Dall'altra parte c'è un deposito di Rusk con un fusto di benzina appeso alla teleferica.
zeno: Con quello arriviamo al Luma. Senza, arriviamo in fondo alla gola.
amina: Il cavo pende verso di noi. Se qualcosa tira il fusto, scende da solo.
## zeno2.ciao
zeno: Io intanto rammendo.
--
zeno: Dica, che ho l'ago in bocca.
## zeno2.fusto
> Come lo portiamo di qua?
zeno: Bisogna agganciarlo, che è fermo contro il suo gancio. Poi si toglie il freno all'argano e viene. Se si toglie solo il freno, resta lì a guardarci.
[!sai_fusto]
## zeno2.disegno
> Ha mai notato quel disegno nel deserto?
zeno: Ci passo sopra da anni. Un cerchio grande con tre figure. Una foglia, poi un'onda, poi un sole, e una freccia che gira. Lo uso per virare.
[!giro]
## zeno2.via
>* Buon rammendo.
zeno: Punto croce. Tiene di più.
## corda.prendi
Il ponte ha ceduto a metà. Questa metà è ancora un'ottima corda.
[+corda]
--
Se ne prendo altra, viene via anche il palo.
## rottami.fruga
Un carrello, due ruote, un uncino grande come la mia mano. L'uncino è sano.
[+uncino]
--
Il resto è ruggine che si finge ferro.
## rampino.fai
Corda, uncino, due nodi.
amina: Tre. Con due voli tu, non il rampino.
[-corda -uncino +rampino]
## fusto.lontano
Sono venti metri di niente. Con il braccio non ci arrivo, e sono anche braccia corte.
## fusto.uncino
L'uncino da solo lo lancio una volta sola. Poi l'ho lanciato.
## fusto.corda
La corda ci arriva, ma non si aggrappa a niente. Le manca la mano.
## fusto.aggancia
_: Il primo lancio va lungo. Il secondo va corto. Il terzo fa «clang».
amina: Preso! Tieni la corda. L'argano è ancora frenato.
[-rampino !agganciato]
## argano.solo
_: Tolgo il freno. Il cavo si allenta, il fusto non si muove: è appoggiato contro il suo gancio.
amina: Rimetti il freno. Prima bisogna prenderlo.
## argano.viene
[suono:ferro]
_: Tolgo il freno e tiriamo. Il fusto si stacca, dondola a metà gola, poi arriva di corsa e Zeno lo abbraccia.
zeno: Vieni qui, bella! Quaranta litri!
_: Si riparte. Un'ora dopo il deserto finisce di colpo e comincia un verde che non finisce più.
zeno: Quella è la valle. Quella è la pista. Quella... non è la pista.
[suono:colpo vai:relitto]
## gola.aereo
zeno: Vola benissimo. È quando smette, il problema.
## relitto.entra
_: Silenzio. Foglie. L'aereo è appoggiato fra due rami, a dieci metri dal fiume, e dondola.
zeno: Nessuno starnutisca. Io ho una gamba sotto il cruscotto. E il muso pesa.
amina: È una bilancia. Finché il muso pesa più della coda, chi va avanti fa cadere tutti.
## zeno3.ciao
zeno: Sono comodo, sono comodo. Non mi faccia ridere.
--
zeno: Ogni volta che parla dondola.
## zeno3.peso
> Che cosa possiamo spostare?
zeno: La tanica e gli attrezzi, che sono qui davanti con me. E poi servirebbe qualcuno seduto in fondo. Me, per favore, mi lasci per ultimo.
[!sai_peso]
## zeno3.via
>* Non si muova.
zeno: Contavo di uscire a ballare.
## bilico.menu
_: Ogni movimento, l'aereo risponde.
--
_: L'aereo si è riassestato. Da capo, piano.
## bilico.tanica
> Porto indietro la tanica.
_: La tanica scivola verso la coda. Il muso si alza di un dito.
## bilico.attrezzi
> Porto indietro gli attrezzi.
_: La cassa degli attrezzi gratta il pavimento fino in fondo. Il muso si alza ancora un po'.
## bilico.amina
> Amina, siediti sulla coda.
amina: Non commentare.
_: L'aereo scricchiola e pende un po' meno.
## bilico.zeno
> Vado a prendere Zeno.
## bilico.cade
_: Due passi avanti. Il muso si abbassa, i rami cedono, il fiume si avvicina con interesse.
zeno: Indietro! Indietro, indietro, indietro!
_: Torno dov'ero. Nella fretta è scivolato tutto in avanti, compresi noi.
amina: La coda deve pesare di più. Prima si sposta tutto il resto.
## bilico.salvo
_: Tre passi avanti. L'aereo ci pensa, e resta dov'è. Libero la gamba di Zeno, e poi via tutti dalla coda, uno per volta, giù per le liane.
[suono:colpo]
_: L'ultimo a scendere è Zeno. La penultima è una foglia. Poi l'aereo fa un inchino e si tuffa.
zeno: Era una grande signora.
amina: Galleggia.
zeno: Allora la vengo a riprendere!
_: Qualcuno sta ridendo, sulla riva. È una bambina, con una brocca d'acqua per noi.
[atto:5 vai:villaggio]
## bilico.via
>* Fermi un momento.
Fermi. Molto fermi.
## liane.tira
Reggono. Ci scenderemo da qui, quando avremo finito di dondolare.
`;
