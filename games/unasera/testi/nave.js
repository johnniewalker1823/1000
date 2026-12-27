// L'aria della Calliope. Formato: vedi motore.js
export default `
= titolo | L’aria della Calliope
= genere | L’avaria
= epoca | Oltre Saturno, 2187
= invito | Un colpo nella notte, e la Calliope perde aria. A bordo sono in sette, contando il computer.
= atto1 | Aria al sessanta per cento · Il colpo
= atto2 | Aria al trenta per cento · Verso fuori
= atto3 | Aria al venti per cento · Sei ore
= fine.titano | Titano in vista | La Calliope entrò in orbita con le luci basse e l’aria giusta per un brindisi. Bruno Keller consegnò la licenza al capitano del porto, prima ancora della merce. Sami fu promosso, Mira ripiantò la gomma, e Cassio chiese di avere un sensore nella stiva. Ines Varga dormì undici ore. Poi scese in macchina a sentire se il motore aveva sognato.
= fine.forza | A tutta forza | Con le celle attaccate al quadro, la Calliope volò come non aveva mai volato. A mezz’ora da Titano la seconda cella scoppiò, e si portò via la stiva, le cucine e tutta la farina. Arrivò metà nave, con dentro tutti quanti. Al porto la guardarono in silenzio. «È più leggera», disse Ines Varga. «Consuma meno.»
= fine.faro | Il faro | Accesero il faro e salirono in sette nella capsula, stretti come cucchiai. La Calliope rimase indietro, scura, con una sola lucina nella serra. Li trovò un rimorchiatore del ghiaccio, dopo trenta ore e quattrocento barzellette di Teo. Nessuno perse niente che non si potesse ricomprare. Ines Varga però tenne in tasca il fusibile del forno, e lo ha ancora.

* macchine | La sala macchine
chi: sami?sami
esce: corridoio
* corridoio | Il corridoio
chi: bruno
esce: macchine ponte serra scafo?vestita stiva?toppa_ok
* ponte | Il ponte di comando
chi: okafor teo cassio
esce: corridoio
* serra | La serra
chi: mira
esce: corridoio
* scafo | Fuori, sullo scafo
esce: corridoio
* stiva | La stiva
esce: corridoio

& milo | Ines | #ffb454
& okafor | La comandante Okafor | #8ab8ff
g: Adaeze Okafor, comandante. Ha un taglio sul sopracciglio e non se n’è ancora accorta. O fa finta.
& teo | Teo | #7fe0c0
g: Teo Lind, pilota. Quando va tutto bene fischia. Adesso parla, e parla troppo.
& mira | Mira | #a8e07a
g: Mira Sandoval, medica di bordo. Cura noi per contratto e le piante per amore.
& bruno | Bruno | #f0a088
g: Bruno Keller, cambusiere. Grembiule pulito, fronte sudata. Fa freddo, e lui suda.
& sami | Sami | #f0d878
g: Sami Haddad, cadetto. Diciannove anni, al primo viaggio. Batte i denti e sorride lo stesso.
& cassio | Cassio | #ffc060
g: Cassio, il computer di bordo. Per parlare con noi usa un vecchio manichino da manutenzione. Dice che così lo interrompiamo meno.

@ macchine.quadro | Il quadro elettrico | Ripara
g: Dodici fusibili, undici accesi. Il dodicesimo è nero come un dente cattivo. È quello delle luci e delle porte.
[!cerca]
u: Tiro fuori il fusibile bruciato. Trenta ampere, tipo largo. Nel cassetto dei ricambi non ce ne sono: li ho chiesti tre porti fa.
[!cerca]
@ macchine.banco | Il banco degli attrezzi | Cerca
g: Il mio banco. Ogni attrezzo ha la sua sagoma disegnata. Quasi tutti sono volati per terra.
u: Cerco a tentoni. Una chiave, una mela vecchia, un cacciavite. Prendo il cacciavite.
[+cacciavite]
@ macchine.motore | Il motore
g: Il cuore della Calliope. Batte piano, ma batte.
u: Appoggio la mano. Vibra come un gatto offeso. Va tenuto freddo, altrimenti si spegne da solo.
@ macchine.tubi | I tubi dell’aria
g: L’ago della pressione scende. Lo guardo per un po’. Scende proprio mentre lo guardo.
[!perde]
u: Stringo ogni giunto. Sono tutti sani. L’aria non se ne va da qui.
[!perde]
@ corridoio.forno | Il forno di Bruno | Smonta
g: Un forno da nave di prima classe. Sportello di lega, spesso un dito. Bruno lo lucida la domenica.
u: Lo sportello è avvitato, e anche il pannello dietro. Con le unghie non si fa niente.
@ corridoio.armadio | L’armadio delle tute
g: Una tuta sola, la mia. Le altre erano in lavanderia, che adesso è un cubo di ghiaccio.
u: La tuta è sana, ma l’attacco della bombola è vuoto. Fuori durerei quanto un respiro.
[!manca_aria]
@ corridoio.camera | La camera stagna | Apri ? !vestita
g: Dietro l’oblò rotondo c’è Sami. Bussa, e con la mano fa segno di no all’aria.
[!sami_chiuso]
u: Il pannello è spento. Senza corrente, questa porta non si apre nemmeno per un re.
[!sami_chiuso]
@ corridoio.portello | Il portello della stiva | Apri ? !toppa_ok
g: La spia è rossa: dall’altra parte non c’è aria. Qualcuno ci ha appeso un cartello: «Chiudere bene. B.»
u: La maniglia non si muove. Per fortuna: se si aprisse, usciremmo tutti a vedere le stelle.
@ ponte.mappa | La carta di Titano
g: Una palla arancione con un anello di luci: il porto. Sei ore, se il motore ci sta.
u: Allargo l’immagine. Si vede perfino il bar del porto. È chiuso il lunedì.
@ ponte.radio | La radio | Ascolta
g: L’altoparlante sputa rumore. Qualcosa, là fuori, le ha storto l’orecchio.
u: Giro la manopola. Fruscio, fruscio, un valzer lontano, fruscio. Così non chiamiamo nessuno.
[!muta_radio]
@ ponte.vetro | Il grande vetro
g: Saturno occupa mezzo cielo. Con quello che è successo, trovo un po’ sfacciato che sia così bello.
u: Ci appoggio la fronte. È freddo. Fuori non si vede nessun sasso, nessuna nuvola di polvere. Niente.
[!cielo_pulito]
@ serra.gomma | L’albero della gomma | Incidi
g: Un albero alto quanto me, con le foglie lucide. Mira gli parla in spagnolo.
u: Sotto la corteccia c’è una resina densa e gialla. Potrebbe servire, ma non incido niente senza chiederlo a Mira.
@ serra.pomodori | I pomodori | Assaggia
g: Pomodori rossi, sotto le lampade viola. L’unica cosa a bordo che non è preoccupata.
u: Ne mangio uno. Sa d’estate. Per un attimo non siamo in mezzo al niente.
@ serra.bombole | Le bombole mediche
g: Ossigeno per l’infermeria. Una bombola è piena, le altre sono vuote.
u: Sono di Mira, e sono contate. Prima glielo chiedo.
@ serra.acqua | La vasca
g: L’acqua fa le bolle. Le piante bevono, respirano e ci restituiscono l’aria. Senza farsi pagare.
u: Raddrizzo un tubicino. La serra ringrazia con uno sbuffo.
@ scafo.falla | Lo squarcio | Chiudi
g: Un buco grande come un vassoio, dalla parte della stiva. I bordi del metallo sono piegati verso di me. Cioè verso fuori.
[!fuori]
u: Ci passo il guanto davanti. L’aria spinge ancora. Mi serve qualcosa da metterci sopra, e qualcosa che la tenga.
[!fuori]
@ scafo.antenna | L’antenna | Raddrizza ? !antenna
g: Un pezzo di lamiera l’ha piegata a gancio. È per questo che la radio è sorda.
u: Punto i piedi e tiro. Un centimetro, due, tre. Nel casco sento una voce lontana, che legge i prezzi del ghiaccio.
[!antenna]
@ scafo.scheggia | Una scheggia che gira | Prendi ? !scheggia
g: Un pezzetto di metallo gira su sé stesso, impigliato in un cavo. È giallo.
u: Lo prendo al terzo tentativo. È metallo verniciato, e ci sono quattro lettere: «VOLT».
[+scheggia]
@ scafo.saturno | Saturno
g: Gli anelli passano sotto i miei stivali. Nessuno mi crederà mai, quando dirò che non ho guardato quasi niente.
u: Non si può toccare. Ma ho allungato la mano lo stesso, e non lo racconterò.
@ stiva.casse | Le casse di fagioli
g: Fagioli, fagioli, lenticchie, fagioli. Tre casse sono esplose. Il soffitto è un cielo di legumi.
u: Le sposo una per una. Dietro, la parete è bruciata a ventaglio. Il fuoco è partito da qui, non dalla falla.
[!da_dentro]
@ stiva.bruciato | La cassa sventrata | Fruga
g: Una cassa con scritto «Fagioli extra». Dentro è foderata di piombo. Non ho mai visto dei fagioli trattati così bene.
[!da_dentro]
u: In un angolo è rimasto un pezzo di etichetta gialla. «…A, celle ad alta carica. Vietate a bordo.»
[+etichetta]
@ stiva.farina | I sacchi di farina | Fruga
g: Due sacchi di farina, legati con cura. Molta cura, per della farina.
u: Sono pesanti. Troppo. Ma prima di infilarci le mani, vorrei sapere da chi li ha legati che cosa c’è dentro.
[!strana_farina]
@ stiva.scivolo | Lo scivolo dei rifiuti
g: Un tubo a doppio sportello. Quello che entra qui esce nello spazio, e non torna.
u: Funziona. Ci butto un fagiolo. Buon viaggio.
@ stiva.toppa_dentro | La toppa, vista da dentro
g: Lo sportello di un forno, incollato con la gomma di un albero. L’ho riparata io, e non sono sicura di volerlo raccontare.
u: Ci busso. Tiene. Per un po’.

$ cacciavite | Il cacciavite
i: Manico giallo, punta larga. Lo uso da dodici anni. Ha visto più bulloni di me.
o: Qui non c’è niente da svitare. // Ci passo la punta sopra. Meglio non cominciare qualcosa che non so finire.
$ fusibile | Il fusibile del forno
i: Trenta ampere, tipo largo. La nave vuole la luce, Bruno vuole la torta. Vince la nave.
o: Un fusibile va in un posto solo. Questo non è il posto. // Non è il forno, e non è il quadro.
$ sportello | Lo sportello del forno
i: Lega spessa un dito, liscia, larga come un vassoio. Regge quattrocento gradi. Speriamo che regga anche il contrario.
o: Da solo scivola via. Ha bisogno di qualcosa che lo tenga. // Lo appoggio e lo riprendo. È pesante.
$ resina | La resina
i: Un barattolo di resina gialla. È già tiepida e appiccicosa. Al freddo, dice Mira, diventa pietra.
o: Se la spalmo qui, resto attaccata anch’io. // Meglio non sprecarla: l’albero ne ha data poca.
$ toppa | La toppa
i: Lo sportello del forno, con la resina tutta attorno. È brutta, ma ha un bel carattere.
o: Qui non c’è nessun buco da chiudere. // La toppa va dove manca un pezzo di nave.
$ bombola | La bombola medica
i: Ossigeno per l’infermeria. Quaranta minuti, dice l’etichetta. Venti, se si ha paura.
o: Ossigeno sprecato. Non proprio oggi. // Questa va attaccata a qualcosa che si indossa.
$ scheggia | La scheggia gialla
i: Metallo giallo, strappato. Restano quattro lettere: «VOLT».
o: Da sola dice metà di una parola. // Mi serve l’altra metà.
$ etichetta | Il pezzo d’etichetta
i: «…A, celle ad alta carica. Vietate a bordo.» L’inizio della parola è rimasto da un’altra parte.
o: Vietate, sì. Ma vietate a chi? // Devo farla vedere a qualcuno che sa leggerla.
$ celle | Le due celle
i: Due cilindri gialli, tiepidi. Dentro c’è abbastanza corrente per un’altra nave. O per un altro buco.
o: No. Meno le sposto, meglio è. // Ci sono due posti giusti per queste: fuori di qui, oppure nel quadro.

% sfida_aria | La Calliope perde aria. Titano è a sei ore.
% cerca | Il fusibile delle luci e delle porte è bruciato. Ne serve uno da trenta ampere, largo.
% sami_chiuso | Sami è chiuso nella camera stagna. Senza corrente la porta non si apre.
% manca_aria | La mia tuta è sana, ma le manca la bombola.
% gomma_ok | Mira mi lascia incidere l’albero della gomma: la resina, col freddo, diventa dura come pietra.
% fuori | I bordi dello squarcio sono piegati verso fuori. Qualcosa è scoppiato dentro la nave.
% cielo_pulito | Dal ponte non si vede nessun sasso e nessuna polvere.
% cieco | Cassio non ha sensori nella stiva dal mese di marzo. Il meteorite era solo un’ipotesi.
% da_dentro | Nella stiva il fuoco è partito da una cassa di fagioli foderata di piombo.
% intera | La scheggia e l’etichetta insieme dicono «VOLTA»: celle ad alta carica, vietate a bordo.
% bruno | Bruno portava tre celle di contrabbando. Una è scoppiata. Due sono nella farina.
% antenna | L’antenna è dritta. Se serve, possiamo accendere il faro e chiamare soccorso.
% celle_via | Ho buttato le celle nello spazio. Abbiamo solo la nostra corrente.
% celle_usate | Le celle sono attaccate al quadro: molta corrente, e molta fortuna da consumare.

? luce | inizio | luce | Come faccio tornare la luce? | Serve un fusibile largo, da trenta ampere. | C’è un altro apparecchio, a bordo, che consuma quanto una nave: il forno. | Prendi il cacciavite dal banco, smonta il forno e metti il fusibile nel quadro.
? sami | luce | sami | Come esce Sami? | Adesso la porta ha corrente. | Dietro la porta non c’è aria: prima si pensa a quella. | Tocca la camera stagna, e fai entrare l’aria prima di aprire.
? tuta | sami | vestita | Come esco sullo scafo? | Alla tuta manca l’aria. | Mira ha una bombola per l’infermeria. | Chiedi la bombola a Mira e attaccala alla tuta, nell’armadio.
? toppa | vestita | toppa_ok | Come chiudo lo squarcio? | Serve una piastra, e una colla che non tema il freddo. | La piastra è un pezzo di forno. La colla cresce nella serra. | Svita lo sportello del forno, chiedi la resina a Mira, unisci le due cose e portale fuori.
? chi | toppa_ok | bruno | Che cosa è scoppiato? | Adesso nella stiva si può entrare. | Nella cassa sventrata c’è ancora un’etichetta. | Fruga nella cassa bruciata, e mostra l’etichetta a Bruno.
? celle | bruno | scelto | Che ne faccio delle celle? | Due strade: sicuri e scarichi, oppure veloci e fortunati. | Lo scivolo le butta fuori. Il quadro le usa. | Prendile dalla farina, poi portale allo scivolo della stiva oppure al quadro in sala macchine.
? rotta | scelto | fine_vicina | Come arriviamo a Titano? | Tocca a chi pilota. | La corrente non basta per tutto: va divisa ora per ora. | Parla con Teo, sul ponte.

~ okafor
cacciavite: Vedo che sei già al lavoro. Bene.
fusibile(sorride): Dal forno? Mettilo a verbale come sacrificio di Bruno.
sportello: Il forno intero, ormai. Continua così e cenerai con me: gallette.
toppa(deciso): Quella tiene fuori lo spazio? / Quella tiene dentro noi. / Mi basta.
bombola: Venti minuti, Varga. Non ventuno.
scheggia(sospetto): Giallo. Sulla mia nave non c’è niente di giallo.
etichetta(offeso): Celle. Sulla mia nave. Trova chi è stato, e poi mandalo da me. Con calma.
celle(paura): Mettile giù piano. No, non lì.
resto: Hai carta bianca, Varga. Usala. // Se serve alla nave, non chiedermelo. // Dopo. Prima l’aria.
~ teo
cacciavite: Il mio sedile cigola. Quando hai due minuti. Cioè, l’anno prossimo.
fusibile: Se è quello della macchina del caffè, mi dimetto.
sportello(ride): Hai smontato il forno di Bruno? E sei ancora viva?
resina: Che cos’è, miele? / Colla. / Meno male che ho chiesto.
toppa(sorpreso): Noi voliamo con quella? Va bene. Ho volato con meno. No, non è vero.
scheggia: Non è un sasso. I sassi non si verniciano.
etichetta: Celle Volta? Con quelle arrivi su Titano in quattro ore. O in quattro pezzi.
celle(paura): Io quelle non le ho viste. Ho visto tua cugina, non quelle.
resto: Bello. Se lo premi, fischia? // Tienilo lontano dai comandi, per favore. // Non è mio. Non ancora, almeno.
~ mira
cacciavite: Con le piante no. Con le piante si chiede per favore.
fusibile: Finché le mie lampade restano accese, prendi quello che vuoi.
sportello: Metallo pulito, senza ruggine. La resina ci si attacca bene.
resina(sorride): L’albero sta bene. Gliel’ho chiesto.
toppa: Un forno e un albero che salvano una nave. Mia nonna ci farebbe una canzone.
bombola: Attaccala alla tuta, non portarla a spasso.
scheggia: Se ti sei tagliata con quella, fammi vedere la mano.
etichetta(triste): Qualcuno ci dormiva sopra, Ines. Noi tutti ci dormivamo sopra.
celle(paura): Fuori dalla mia serra. Subito. Per favore, e subito.
resto: Non cresce e non respira. Non è roba mia. // Mettilo all’ombra. Funziona quasi sempre. // Bello, ma non è una medicina.
~ bruno
cacciavite(paura): Che cosa vuoi smontare? Non il forno. Dimmi che non è il forno.
fusibile(offeso): Quello è mio. C’è una torta, lì dentro. C’era una torta.
sportello(triste): Dodici anni di arrosti. Va bene. Va bene. Prendilo.
resina: Non si mangia. L’ho assaggiata al secondo mese.
toppa(sorpreso): Il mio sportello va nello spazio prima di me.
bombola: Vai fuori? Fuori… dalla parte della stiva?
scheggia(paura): Mai vista. È… vernice. Si scrostano tante cose, in una nave.
celle(paura): Piano. Piano. Tienile dritte. Io le cullavo.
resto: Non è un ingrediente. // Ho da fare. Ho tanto da fare. // Appoggialo lì. No, non lì.
~ sami
cacciavite: Quello me lo ricordo. È il primo che mi ha insegnato a restituire.
fusibile(sorride): Trenta ampere, tipo largo! L’ho studiato!
sportello: È quello del forno? Bruno lo sa?
toppa: Vengo io a metterla! / No. / Va bene. Meno male.
bombola: Controlla la guarnizione due volte, me l’hai insegnato tu.
scheggia(sorpreso): Ecco che cosa mi è passato davanti all’oblò! Una cosa gialla che usciva.
etichetta: Le celle Volta sono vietate da prima che nascessi. C’è una lezione intera, con le fotografie. Brutte.
celle(paura): Signora Varga… quelle sono nelle fotografie.
resto: Devo segnarmelo? // Non lo so. Però se me lo spiega, poi lo so. // Lo tengo io, se vuole. Con due mani.
~ cassio
cacciavite: Attrezzo manuale. Ne ammiro la semplicità.
fusibile: Provenienza: forno. Aggiorno il menu di stasera: insalata.
sportello: Resistenza sufficiente per nove ore e dodici minuti. Consiglio di arrivare in sei.
resina: Polimero vegetale. A meno centoventi gradi è più duro dello scafo. Le piante vincono spesso.
toppa: Bruttezza: alta. Tenuta: alta. Direi che è un buon affare.
bombola: Autonomia: venti minuti. Autonomia con chiacchiere: diciassette.
scheggia: Vernice gialla di sicurezza. Non fa parte della Calliope, e non fa parte di un meteorite.
etichetta: Celle Volta, alta carica. Non risultano nell’elenco del carico. Nemmeno la verità, a quanto pare.
celle: Contengono energia per sei ore comode, o per un istante molto luminoso.
resto: Oggetto riconosciuto. Utilità attuale: nessuna. // Lo aggiungo all’inventario. Fatto. // Potrei fingere interesse. Desidera che lo faccia?

## inizio
_: Notte di bordo. La Calliope scivola accanto a Saturno con le luci basse, sei persone a bordo e un computer che non dorme mai.
_: Poi un colpo. Uno solo. Le luci si spengono, e tutto quello che era sul tavolo impara a volare.
[suono:sparo]
cassio: Buongiorno. Abbiamo perso la corrente delle luci, un po’ di scafo e il diciotto per cento dell’aria.
milo(sorpreso): Buongiorno, Cassio. Che cosa ci ha colpiti?
cassio: Un micrometeorite, probabilmente. Consiglio di non respirare più del necessario.
milo(deciso): Prima la luce. Poi le porte. Poi troviamo il buco.
[!sfida_aria] [!inizio]

## guarda.macchine.quadro@2 ? luce
Dodici luci verdi. Una viene da un forno, e si vede: è la più orgogliosa.
## usa.macchine.quadro@2 ? luce
Funziona. In questa nave è già una buona ragione per non toccarlo.
## usa.macchine.quadro@3 ? celle_usate
Le celle cantano piano. È una nota che non mi piace. Tolgo la mano.
## con.fusibile.macchine.quadro
_: Il fusibile entra con uno scatto. Un secondo di niente. Poi la Calliope apre gli occhi, lampada dopo lampada.
[-fusibile] [!luce] [suono:oggetto]
cassio(sorride): Luci: sì. Porte: sì. Forno: condoglianze.
## con.celle.macchine.quadro
_: Collego le due celle, con tre dita e nessun respiro. Tutti gli aghi saltano in alto insieme.
[-celle] [!celle_usate] [!scelto] [atto:3]
cassio: Corrente disponibile: metà in più. Probabilità di arrivare: ottima. Probabilità di arrivare interi: ne riparliamo.
## usa.macchine.banco@2 ? cacciavite
Le altre sagome sono vuote. Mettere in ordine è un lusso da nave intera.
## usa.macchine.tubi@2 ? toppa_ok
L’ago è fermo. Lo guardo per un po’. È fermo proprio mentre lo guardo.
## guarda.macchine.tubi@2 ? toppa_ok
La pressione tiene. Poca, ma tutta nostra.

## con.cacciavite.corridoio.forno ? !fusibile+!luce
_: Quattro viti, poi il pannello. Bruno si copre gli occhi.
bruno(triste): Ci lievitava una torta, lì dentro.
milo: Trenta ampere, tipo largo. Mi dispiace, Bruno. Per la torta.
[+fusibile]
## con.cacciavite.corridoio.forno@2 ? luce+!sportello+!toppa+!toppa_ok
_: Altre sei viti, e lo sportello mi resta in mano. Pesa quanto un bambino, ed è molto più liscio.
bruno(offeso): Anche quello? Allora prenditi pure la teglia.
[+sportello]
## con.cacciavite.corridoio.forno@3 ? fusibile
Il fusibile ce l’ho. Un pezzo di forno alla volta.
## con.cacciavite.corridoio.forno@4 ? sportello|toppa|toppa_ok
Del forno resta la buona volontà. Lascio stare.
## guarda.corridoio.forno@2 ? sportello|toppa|toppa_ok
Un forno senza sportello è solo una mensola triste.
## usa.corridoio.forno@2 ? cacciavite+!sportello+!toppa+!toppa_ok
Le viti sono a taglio largo. Il cacciavite giusto ce l’ho in tasca.
## usa.corridoio.forno@3 ? sportello|toppa|toppa_ok
Non c’è più niente da smontare. Bruno me ne sarà grato, tra qualche anno.

## guarda.corridoio.camera@2 ? luce+!sami
Sami bussa ancora. Il pannello adesso è acceso: dentro la pressione è quasi zero.
## usa.corridoio.camera@2 ? luce+!sami
Il pannello si accende. Due leve: «Aria» e «Porta». Dietro l’oblò, Sami mi guarda le mani.
[menu:camera]
## camera.porta # resta
> Apro la porta.
cassio: Mi permetto di fermarla. Di là non c’è quasi aria. Se apre adesso, ne avremo poca anche di qua.
## camera.aria # fine
> Prima l’aria, poi la porta.
_: L’aria entra fischiando. L’ago sale. Quando è a metà del verde tiro la seconda leva.
_: Sami cade fuori, si siede per terra e respira come se lo pagassero.
sami(sorride): Buongiorno, signora Varga. Ho contato quattrocentododici rivetti.
milo: In sala macchine fa caldo. Siediti vicino al motore. È un ordine.
[!sami]
## camera.dopo # resta fine
> Un momento.
Tolgo le mani dalle leve. Sami, dietro il vetro, non è d’accordo.
## usa.corridoio.camera@3 ? sami
Oltre la seconda porta c’è il vuoto. Io ho una tuta, ma non ho ancora l’aria per usarla.
[!manca_aria]
## guarda.corridoio.camera@3 ? sami
La camera stagna è vuota. Sui rivetti ci sono le impronte di Sami, in ordine.
## con.bombola.corridoio.armadio
_: La bombola entra nell’attacco, un quarto di giro. Guarnizione. Ancora la guarnizione. Mi vesto.
[-bombola] [!vestita]
cassio: La camera stagna è pronta. Le ricordo che là fuori il pavimento è facoltativo.
## usa.corridoio.armadio@2 ? vestita
La tuta è pronta. La metto ogni volta che esco: a queste cose non si fa l’abitudine.
## guarda.corridoio.armadio@2 ? vestita
La mia tuta, con la bombola di Mira. Verde. Mi dona.
## con.bombola.corridoio.camera
La bombola da sola non mi porta fuori. Va attaccata alla tuta.

## unisci.sportello.resina
Spalmo la resina tutta attorno allo sportello, larga quattro dita. Ora ho un forno che si crede una porta.
[-sportello] [-resina] [+toppa]
## usa.serra.gomma@2 ? gomma_ok+!resina+!toppa+!toppa_ok
Un taglio piccolo, di traverso. La resina scende piano nel barattolo. L’albero sospira. O sono io.
[+resina]
## usa.serra.gomma@3 ? resina|toppa|toppa_ok
Ne ho abbastanza. L’albero anche.
## guarda.serra.gomma@2 ? resina|toppa|toppa_ok
Mira gli ha messo un cerotto. Un cerotto vero.
## usa.serra.bombole@2 ? bombola|vestita
Quella piena l’ho già presa io.
## guarda.serra.bombole@2 ? bombola|vestita
Restano quelle vuote. Suonano bene, se ci si batte sopra.

## entra.scafo
_: La seconda porta si apre, e il rumore finisce. Resta solo il mio respiro. Sotto gli stivali la Calliope; sotto la Calliope, niente.
## con.toppa.scafo.falla
_: Appoggio lo sportello sullo squarcio e spingo con tutte e due le mani. La resina tocca il freddo e diventa pietra, con uno schiocco che sento nelle ossa.
[-toppa] [!toppa_ok] [!fuori] [atto:2]
cassio: Perdita: zero. Le comunico che siamo di nuovo una nave.
milo(sospetto): Cassio, il metallo è piegato verso fuori. Un sasso lo piega verso dentro.
cassio: È un’osservazione corretta. Mi dispiace non averla fatta io.
## con.sportello.scafo.falla
Lo sportello copre il buco, ma l’aria lo spinge via. Ci vuole una colla che non tema il freddo.
## con.resina.scafo.falla
La resina da sola è troppo poca: il buco è grande come un vassoio. Ci vuole una piastra.
## guarda.scafo.falla@2 ? toppa_ok
Un forno, in mezzo allo scafo di un’astronave. Da qui si legge ancora: «Attenzione, scotta».
## usa.scafo.falla@2 ? toppa_ok
Premo i bordi. Pietra. Mira aveva ragione, e anche l’albero.

## entra.stiva
_: Il portello si apre con un sospiro. Dentro, i fagioli galleggiano ancora in un angolo, come mosche lente.
## guarda.stiva.bruciato@2 ? etichetta
La fodera di piombo ha tre posti, rotondi. Uno è scoppiato. Gli altri due sono vuoti.
[!da_dentro]
## usa.stiva.bruciato@2 ? etichetta
La fodera di piombo ha tre posti, rotondi. Una cella è scoppiata. E le altre due?
[!da_dentro]
## usa.stiva.farina@2 ? bruno+!celle+!celle_via+!celle_usate
_: Affondo le braccia fino al gomito. Farina, farina, e poi qualcosa di liscio e tiepido. Uno. Due.
milo(paura): Buone. Buone. Adesso decidiamo dove andate.
[+celle]
## usa.stiva.farina@3 ? celle|celle_via|celle_usate
Adesso è solo farina. Credo.
## guarda.stiva.farina@2 ? celle|celle_via|celle_usate
Due sacchi afflosciati. Così sembrano molto più onesti.
## con.celle.stiva.scivolo
_: Le appoggio nel tubo, una accanto all’altra, come due uova. Chiudo. Tiro la leva.
_: Dopo un minuto, lontano dietro di noi, si accende una stella piccola. Dura un secondo.
[-celle] [!celle_via] [!scelto] [atto:3]
milo: Meglio lì che qui.
cassio: Concordo. Adesso abbiamo solo la nostra corrente. Bisognerà dividerla bene.
## con.scheggia.stiva.bruciato ? !etichetta
La vernice è la stessa della cassa. Da qualche parte, qui dentro, dovrebbe esserci il resto della scritta.
## unisci.scheggia.etichetta
«VOLT» e «A». Volta. Celle Volta, alta carica, vietate a bordo. Non ci ha colpiti nessun sasso.
[!intera]

## okafor.ciao
okafor(calmo): Varga. Dimmi solo le cose che posso usare.
--
okafor: Ti ascolto.
## okafor.ciao@2 ? toppa_ok
okafor(sorride): Respiriamo. Brava. Adesso dimmi chi ci ha fatto questo.
## okafor.stato
> Come stiamo?
okafor: Il motore è acceso, la rotta è buona e l’aria no. Titano è a sei ore. Di aria, senza una toppa, ne abbiamo per tre.
okafor(deciso): Il resto è lavoro tuo. Il mio è fare in modo che nessuno te lo faccia di corsa.
## okafor.taglio
> Comandante, ha un taglio sulla fronte.
okafor(sorpreso): Ah. Ecco che cos’era. Lo dirò a Mira, quando avrà finito con le cose importanti.
## okafor.bruno ? bruno
> Era Bruno. Portava celle Volta, di nascosto.
okafor(offeso): Undici anni che cucina per me.
okafor(triste): Suo figlio studia su Titano. Costa caro. Poteva chiedermelo. Lo dirò al porto, e ci sarò anch’io, accanto a lui.
## okafor.celle ? bruno+!celle_via+!celle_usate
> Le celle rimaste: le usiamo o le buttiamo?
okafor(pensoso): Con quelle arriviamo comodi, se non scoppiano. Senza, arriviamo stanchi, se siamo bravi.
okafor: Il quadro è tuo, Varga. Decidi tu, e io dirò che l’ho deciso io.

## teo.ciao
teo: Ines! Finalmente una faccia che sa che cosa sta succedendo. Perché lo sai, vero?
--
teo: Dimmi tutto. Anzi, prima le cose belle.
## teo.ciao@2 ? celle_via|celle_usate
teo(deciso): Ho la rotta. Mi serve la corrente. Dimmi quando, e io smetto di parlare. Forse.
## teo.sasso
> Hai visto arrivare qualcosa?
teo(dubbio): No, ed è questo che non mi va giù. Ero sveglio. Un sasso così lascia una scia di polvere lunga chilometri. Io ho visto solo buio. Buio pulito.
[!cielo_pulito]
## teo.titano
> Quanto manca a Titano?
teo: Sei ore. Io ne farei cinque, ma il motore si scalda, e quando si scalda si offende.
## teo.barzelletta
> Raccontami una barzelletta.
teo(sorride): Un astronauta entra in un bar. Il bar esce.
milo: …
teo: È più bella con la gravità.
## teo.rotta ? celle_via|celle_usate # resta fine
> Sono pronta. Portiamola a Titano.
teo: Pompe, freddo, timone, serra. La corrente non basta per tutto. Cassio fa i conti insieme a te, un’ora alla volta.
[!fine_vicina] [prova:aria]
## teo.faro ? toppa_ok+antenna # resta fine
> E se accendessimo il faro, e lasciassimo la nave?
teo(triste): La capsula tiene trenta ore, e l’antenna adesso funziona. Qualcuno ci troverebbe. Ma la Calliope resterebbe qui.
[menu:faro]
## faro.si # resta fine
> Accendiamo il faro. Tutti nella capsula.
[!fine_vicina]
okafor(triste): Una nave si ricompra. Avete sentito Varga: in capsula. Portate le coperte.
mira: E la gomma! Non lascio qui la gomma!
_: Ines spegne le luci, una per una. Ne lascia accesa una, nella serra.
milo(triste): Grazie, vecchia mia.
[pausa] [fine:faro]
## faro.no # resta fine
> No. Non ancora.
teo(sorride): Bene. Quella capsula odora di piedi.

## prova.aria.si ? !celle_usate
_: Sei ore di aghi e di mezze parole. Poi una luce arancione riempie il vetro.
teo(orgoglioso): Signore, signori, Cassio: Titano.
okafor(sorride): Buongiorno, Titano. Qui Calliope. Siamo in sette, e abbiamo fame.
[pausa] [fine:titano]
## prova.aria.si@2 ? celle_usate
_: Cinque ore volano via. Alla sesta, sotto il pavimento, le celle cambiano nota.
cassio: Consiglio di spostarsi tutti a prua. Adesso. Anche lei, che discute.
milo(deciso): Chiudete il portello! Teo, dritto!
_: Un lampo giallo. Poi il silenzio. Poi Titano, enorme, davanti a mezza nave.
[pausa] [fine:forza]
## prova.aria.no
okafor(calmo): Era una prova sulla carta. Per questo si fanno. Quando vuoi, ricominciamo.
teo: Oppure c’è sempre la capsula. Io porto le barzellette.
## prova.aria.oltre ? !celle_usate
cassio: Se permette, i conti di questa rotta li ho già fatti. Aspettavo che me lo chiedesse qualcuno.
milo: E dirlo prima?
cassio: Sembrava che si divertisse.
_: Ora dopo ora, un numero dopo l’altro, la Calliope arriva dove deve arrivare.
[pausa] [fine:titano]
## prova.aria.oltre@2 ? celle_usate
cassio: Se permette, i conti di questa rotta li ho già fatti. Li può seguire, oppure può tenersi forte.
_: Cinque ore volano via. Alla sesta, le celle cambiano nota. Un lampo giallo, un portello chiuso in tempo, e Titano davanti a mezza nave.
[pausa] [fine:forza]

## mira.ciao
mira: Piano con la porta: le orchidee si spaventano. Sei ferita?
--
mira: Dimmi. Intanto annaffio.
## mira.ciao@2 ? toppa_ok
mira(sorride): L’aria sa di nuovo d’aria. Le foglie se ne sono accorte prima di me.
## mira.bombola ? sami+!bombola+!vestita
> Mi serve una bombola, per uscire sullo scafo.
mira(paura): Ne ho una piena. È per le emergenze.
milo: Mira.
mira(calmo): Sì. Hai ragione. Venti minuti, e torni con tutte le dita.
[+bombola]
## mira.sami ? sami_chiuso+!sami
> Sami è chiuso nella camera stagna.
mira(deciso): Allora non stare qui a guardare me! Dagli corrente, dagli aria, e poi portalo al caldo.
## mira.colla ? !gomma_ok+!toppa_ok
> Mi serve una colla che resista al freddo di fuori.
mira(pensoso): La resina della gomma. Qui è miele. A cento gradi sotto zero diventa pietra, e non si stacca più.
milo: Posso inciderlo?
mira: Un taglio piccolo. E digli grazie.
[!gomma_ok]
## mira.aria
> Quanta aria fanno le tue piante?
mira(sorride): Per tutti e sette no. Per uno, e mezzo. Ma se resto senza corrente alle lampade, neanche quella.
## mira.bruno ? toppa_ok
> Hai notato qualcosa di strano in Bruno?
mira(dubbio): Dorme male da quando siamo partiti da Encelado. Mi ha chiesto due volte se il cuore può scoppiare dalla paura. Io gli ho dato una camomilla.

## bruno.ciao
bruno(paura): Ines! Che spavento. Tutto a posto? Certo che non è tutto a posto. Vuoi una galletta?
--
bruno: Sì? Le gallette sono finite. Cioè no.
## bruno.ciao@2 ? bruno
bruno(triste): Sono qui. Dove vuoi che vada.
## bruno.stiva ? !bruno
> Che cosa c’era nella stiva?
bruno(dubbio): Fagioli. Farina. Lenticchie. Quello che c’è scritto.
milo: E basta?
bruno(paura): Che cosa vuoi che ci sia, in una stiva? Fagioli.
## bruno.forno ? cerca+!fusibile+!luce
> Il tuo forno ha un fusibile da trenta ampere?
bruno(paura): No! Sì. Ma sta cuocendo una torta. È il compleanno di Sami.
milo: Sami è chiuso al buio, senz’aria.
bruno(triste): …È dietro il pannello. Quattro viti.
## bruno.cartello ? !bruno
> Sul portello della stiva c’è un cartello firmato B.
bruno: Per i topi. Se resta aperto entrano i topi.
milo: Siamo nello spazio, Bruno.
bruno: Appunto. Di solito non ce ne sono.
## con.etichetta.bruno
_: Bruno guarda il pezzetto giallo. Si toglie il grembiule e lo piega in quattro, con molta attenzione.
bruno(triste): Tre. Erano tre. Mi hanno detto che bastava tenerle al fresco.
milo(offeso): Celle Volta, Bruno. Sotto le cuccette.
bruno: Mio figlio studia da medico, su Titano. È al secondo anno. Un viaggio così vale tutta la scuola.
bruno(deciso): Le altre due sono nella farina. Lo dico io alla comandante. Tu pensa a non farle scoppiare.
[!bruno] [!intera]
## bruno.dopo ? bruno
> La comandante lo sa.
bruno(sorpreso): E che cosa ha detto?
milo: Che potevi chiederlo a lei.
_: Bruno si siede sul forno senza sportello e non dice più niente per un po’.

## sami.ciao
sami: Signora Varga! Sto bene. Sento quasi tutte le dita.
--
sami: Presente!
## sami.colpo
> Che cosa hai sentito, al momento del colpo?
sami(pensoso): Ero nella camera stagna, per l’inventario. Prima ho sentito una spinta contro la schiena, dalla parte della stiva. Poi il botto. Prima dentro, poi fuori.
milo(dubbio): Prima dentro.
sami: Sì. Però Cassio dice che è un sasso, e Cassio ne sa più di me.
## sami.compleanno
> È vero che oggi è il tuo compleanno?
sami(sorride): Diciannove. Bruno mi aveva promesso una torta. Va bene lo stesso. Ho avuto l’aria.
## sami.motore
> Come sta il motore?
sami: Tiepido. Se tira troppo si scalda, e verso la fine peggiora. L’ultima parte del viaggio è quella che scotta. L’ho letto nel manuale. Due volte.

## cassio.ciao
cassio: Capo macchinista Varga. Il suo battito è alto. Il mio no, ma non è un merito.
--
cassio: Sono tutto microfoni.
## cassio.aria
> Quanta aria abbiamo?
cassio: Meno di prima. Più di dopo. Se preferisce, posso usare i numeri. Di solito non piacciono.
## cassio.sasso ? !cieco
> Sei sicuro che fosse un micrometeorite?
cassio: Al novantaquattro per cento. Quando in una nave si apre un buco, di solito è un sasso.
## cassio.sensori ? fuori|cielo_pulito+toppa_ok
> Che cosa hai visto, esattamente, dentro la stiva?
cassio: Niente.
milo: Niente di strano?
cassio: Niente. Nella stiva i miei sensori sono staccati dal mese di marzo. Ha firmato il signor Keller: «Disturbano i fagioli».
milo(offeso): E perché non l’hai detto?
cassio(triste): Mi avevate chiesto che cosa fosse successo. Nessuno mi aveva chiesto che cosa avessi visto. D’ora in poi le dirò tutte e due.
[!cieco]
## cassio.manichino
> Perché usi quel manichino?
cassio: Prima parlavo dal soffitto. Il signor Lind rispondeva guardando in alto e andava a sbattere.
`;
