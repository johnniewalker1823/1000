// Le tre parti di Nerone. Formato: vedi motore.js
export default `
= titolo | Le tre parti di Nerone
= genere | Il tesoro
= epoca | Isole di Sopravento, 1718
= invito | Una mappa divisa in tre, due navi che la vogliono, un’isola che non sta sulle carte.
= atto1 | Porto Vecchio · La prima parte
= atto2 | L’isola · Lo scambio
= atto3 | La grotta · Tre leve
= fine.tre | Tre parti uguali | Tre equipaggi, tre leve, tre parti uguali: Nerone Salgado aveva scommesso, e vinse da morto. Rosaura rifece il tetto della locanda. Fosca comprò una nave e ci dipinse sopra il nome di suo padre. Jago Malasorte giurò che da quel giorno avrebbe rubato soltanto ai ricchi, e per lui era già un sacrificio. Marisol Vento spese la sua parte in vele nuove. Rosse, naturalmente.
= fine.oro | Tutto l’oro | Lo scrigno di Nerone entrò nella stiva della Rondine, e ci stava giusto. Marisol Vento pagò i debiti, il pane, il tetto di Rosaura e un cappello per Pepita. Per anni, nei porti, le offrirono da bere. Solo che adesso, quando la Rondine gettava l’ancora, le altre navi la levavano. L’oro bastò per tutto. Per la compagnia, no.
= fine.vele | Vele piene | La porta di pietra si chiuse sull’oro, e Jago Malasorte uscì dall’altra parte, vivo e senza stivali. Non disse grazie: disse «scema», che per lui era molto. Un mese dopo, una burrasca sorprese la Rondine senza albero, e una nave nera le lanciò una cima. «Siamo pari», gridò Jago. Marisol Vento non ebbe mai l’oro. Ebbe il mare, e qualcuno che la guardava da un’altra nave.

* locanda | La locanda del Dente d’Oro
chi: rosaura eliseo fosca?!isola
esce: ponte
* ponte | Il ponte della Rondine
chi: tobia pepita?!isola|salvata
esce: locanda?!isola spiaggia?isola
* spiaggia | La spiaggia
esce: ponte giungla
* giungla | La giungla
esce: spiaggia bivacco?passata grotta?aperta_via
* bivacco | Il bivacco di Jago
chi: jago?!trovati fosca?!trovati pepita?!salvata
esce: giungla
* grotta | La grotta delle tre leve
chi: jago?trovati fosca?trovati
esce: giungla

& milo | Marisol | #ffb060
& tobia | Tobia | #a8d0e8
g: Tobia, il mio nostromo. Trent’anni di mare, due orecchini, una sola paura: le secche.
& pepita | Pepita | #f8e070
g: Pepita, il mozzo. Undici anni, dice lei. Sale sugli alberi più in fretta delle scimmie e chiacchiera molto di più.
& rosaura | Rosaura | #f098a0
g: Rosaura, la padrona del Dente d’Oro. Sul polso ha tatuata un’ancora con tre stelle. Da giovane navigava con Nerone.
& eliseo | Eliseo | #a8e0b0
g: Eliseo, cartografo. Ha disegnato tutto il mare senza mai salirci: gli viene la nausea.
& jago | Jago | #f07860
g: Jago Malasorte. Giacca nera, denti d’oro, una cattiva reputazione che si è scritto da solo.
& fosca | Fosca | #c0a8f0
g: Fosca, la quartiermastra di Jago. Parla poco e canticchia sempre la stessa canzone. Sul collo ha un’ancora con tre stelle.
[!ancora]

@ locanda.bicchiere | Il bicchiere sulla mensola | Prendi ? !bicchiere+!parte1
g: Un bicchiere di vetro grosso, sotto una campana, come un santo. Sul fondo sono incise tre lettere: «N.S.R.».
[!iniziali]
u: Rosaura tossisce. Quando Rosaura tossisce, i marinai rimettono le cose al loro posto.
@ locanda.ritratto | Il ritratto di Nerone
g: Nerone Salgado. Barba a due punte, un pappagallo, tre persone accanto a lui. Rosaura da giovane, un ragazzo coi denti d’oro, e un uomo con un organetto.
[!tre_secondi]
u: Dietro il quadro c’è solo il muro. Ci hanno già guardato in tanti: il chiodo balla.
@ locanda.botte | La botte
g: La botte dell’acqua buona. A Porto Vecchio costa più del rum.
u: Ne bevo un mestolo. È fresca. Rosaura lo segna sul conto.
@ locanda.carte | Il tavolo delle carte | Cerca
g: Le carte nautiche di Eliseo, una sopra l’altra. Il mare, visto da qui, è un gran disordine.
u: Trovo le Isole di Sopravento. In mezzo c’è una macchia di caffè. O forse è un’isola.
@ ponte.timone | Il timone | Salpa ? !isola
g: Il timone della Rondine. Ha sette raggi: l’ottavo ce lo siamo giocato.
u: Le mani sul timone ce le ho. Adesso mi serve un posto dove andare.
@ ponte.bussola | La bussola di bordo
g: L’ago trema e poi si decide. È l’unico, a bordo, che non chiede un aumento.
u: Le do un colpetto. Nord. Ancora nord. Mi fido.
@ ponte.vela | La vela rossa
g: Rossa. Tutti dicono che si vede da lontano. Appunto.
u: Tiro una cima. La vela sbatte, contenta. Anche lei vorrebbe andare.
@ ponte.cannone | Il cannone
g: Si chiama Gertrude. Ha sparato una volta sola, dalla parte sbagliata.
u: Lo accarezzo. Tobia mi guarda le mani. Smetto.
@ ponte.stiva | La botola della stiva
g: Gallette, corde, un barile di aringhe e molto posto per un tesoro.
u: Cerco nella stiva. Trovo una corda buona, la arrotolo e la prendo.
[+cima]
@ spiaggia.scialuppa | La scialuppa di Jago
g: Una scialuppa nera, tirata in secco. Le orme vanno verso gli alberi. Tante grandi, due piccole.
[!orme]
u: È vuota, tranne un cestino. Dentro c’è mezzo panino con un morso piccolo.
[!orme]
@ spiaggia.palma | La palma storta
g: Una palma piegata sull’acqua, come se cercasse gli occhiali. Eliseo l’aveva disegnata così.
u: La scuoto. Cade una noce di cocco. Mi sposto in tempo. Cade la seconda.
@ spiaggia.granchi | I granchi
g: Una fila di granchi attraversa la sabbia, ognuno con molta fretta e nessuna idea.
u: Uno mi prende per lo stivale. Ci lasciamo da amici.
@ spiaggia.teschio | Lo scoglio a teschio
g: Uno scoglio con due buchi e un sorriso. Nerone aveva gusti semplici.
u: Ci infilo un braccio. Dentro ci sono una candela, asciutta, e un biglietto: «Fuochino». Firmato N.
[+candela]
@ giungla.sentiero | Il sentiero delle orme | Segui ? !passata
g: Le orme portano a un burrone. Dall’altra parte c’è del fumo.
u: Il burrone è largo tre salti. Io ne ho uno.
@ giungla.ramo | Il ramo sul burrone
g: Un ramo grosso, proprio sopra il burrone. Sembra lì apposta.
u: Ci arrivo appena con le dita. Per dondolare mi serve qualcosa da legarci.
@ giungla.pietre | Le pietre dei passi | Cammina ? !aperta_via
g: Un piazzale di pietre scolpite: soli, lune, onde. In fondo c’è una porta tra le radici.
[!pietre]
u: Metto un piede su una pietra. Si abbassa, e qualcosa, sotto, ride. Senza un ordine preciso non mi muovo.
[!pietre]
@ giungla.pappagallo | Il pappagallo
g: Un pappagallo rosso, vecchissimo. Mi guarda come se gli dovessi dei soldi.
u: «Insieme!» grida. «Insieme, zucconi!» Poi si gratta. Credo che lo abbia imparato da qualcuno.
[!pappagallo]
@ giungla.fiori | I fiori giganti
g: Fiori grandi come ombrelli. Profumano di miele e di guai.
u: Ne annuso uno. Starnutisco per un minuto. In lontananza, qualcun altro starnutisce.
@ bivacco.fuoco | Il fuoco
g: Un fuoco grande, uno stufato, sei ciotole. Jago fa il cattivo, ma cucina per tutti.
u: Assaggio. Manca il sale. Non glielo dico: ha una sciabola.
@ bivacco.baule | Il baule di Jago
g: Un baule con tre lucchetti. Dalla fessura spunta l’angolo di una carta vecchia.
[!vista2]
u: Jago ci si siede sopra. Fine dell’indagine.
[!vista2]
@ bivacco.tenda | La tenda
g: Una tenda nera con un teschio cucito a mano. Le cuciture sono precise. Qualcuno, qui, ha pazienza.
u: Sbircio. Una branda, un libro di ricette, una fila di stivali lucidi.
@ grotta.leve | Le tre leve
g: Tre leve di ferro, lontane tra loro. Sotto ognuna c’è un’ancora con una stella diversa. Nessuno può tirarne due da solo.
[!leve]
u: Tiro la prima. La porta sale di un palmo. Lascio la prima e corro alla seconda: la porta scende di un palmo.
[!leve]
@ grotta.porta | La porta di pietra
g: Una porta di pietra che sale dal pavimento. Sopra c’è scritto: «Tutti, o nessuno». Dalla fessura esce una luce gialla.
[!tutti]
u: Spingo. È come discutere con Tobia.
[!tutti]
@ grotta.scheletro | Lo scheletro
g: Uno scheletro seduto, con un cappello elegante e una mano tesa verso la seconda leva. Ci ha provato da solo.
u: Gli raddrizzo il cappello. Da una tasca cade un bottone. Glielo rimetto.
@ grotta.acqua | L’acqua
g: Il mare entra da sotto e fa brillare il soffitto. Quando sale, qui dentro restano solo i pesci.
u: Ci metto una mano. È tiepida e sale piano. Meglio non fare notte.

$ bicchiere | Il bicchiere di Nerone
i: Vetro grosso, iniziali sul fondo: «N.S.R.». A guardarci attraverso, le cose piccole diventano grandi.
o: Lì non c’è niente di piccolo da leggere. // Il fondo del bicchiere ingrandisce. Serve qualcosa scritto minuscolo.
$ parte1 | La prima parte della mappa
i: Un’isola senza nome, una palma storta, due scogli: il Dente Nero e l’Agugliera. Manca il resto.
o: Questa va mostrata a chi capisce le carte. // La rimetto in tasca, al sicuro.
$ rotta | La rotta di Eliseo
i: Dente Nero, Agugliera, baia con la palma. In rosso: «Attenzione alle secche». In piccolo: «Buona fortuna, io resto qui».
o: Una rotta serve al timone. // Qui la terraferma basta da sola.
$ cima | Una cima robusta
i: Canapa buona, dieci braccia. Regge Tobia, quindi regge tutto.
o: Qui non c’è niente da legare. // La cima è lunga e robusta: ci vuole un appiglio in alto.
$ candela | La candela di Nerone
i: Cera vecchia, stoppino asciutto. Dietro, un graffio: «Fuochino».
o: C’è abbastanza luce, qui. // La tengo per quando farà buio.
$ falsa | La mappa falsa
i: L’ha disegnata Eliseo in dieci minuti, con il caffè per farla sembrare vecchia. Porta dritta in una palude.
o: Questa è un regalo per una persona sola. // Meglio non farla vedere troppo: l’inchiostro è ancora un po’ fresco.
$ parte2 | La seconda parte della mappa
i: Un burrone, un piazzale di pietre, una porta tra le radici. In fondo c’è scritto: «I passi li canta il terzo».
o: È una mappa: indica dove, non come. // La guardo e la ripiego. Quella riga sul canto non mi va via dalla testa.

% iniziali | Sul bicchiere c’è scritto «N.S.R.»: Nerone Salgado e Rosaura.
% tre_secondi | Nerone aveva tre secondi: Rosaura, un ragazzo coi denti d’oro e un uomo con l’organetto.
% ancora | Fosca e Rosaura hanno la stessa ancora con tre stelle.
% canzone | Fosca canticchia sempre: «Sole, sole, luna in mare, onda, luna e poi all’altare».
% rapita | Jago ha preso Pepita. La vuole scambiare con la mia parte di mappa.
% orme | Dalla scialuppa di Jago partono delle orme. Due sono piccole.
% pappagallo | Il pappagallo di Nerone grida: «Insieme, zucconi!»
% vista2 | Jago tiene la seconda parte della mappa nel baule.
% patto | Ho dato a Jago la mappa vera. Lui mi ha ridato Pepita, e ha mantenuto la parola.
% inganno | Jago ha una mappa falsa. Prima o poi se ne accorgerà.
% terza | La terza parte della mappa è una canzone. L’ha scritta il padre di Fosca.
% pietre | Un piazzale di pietre: soli, lune, onde. Vanno pestate nell’ordine giusto.
% aperta_via | Le pietre hanno aperto la porta tra le radici: la grotta è di là.
% leve | Tre leve, troppo lontane per una persona sola. Ognuna ha la sua ancora.
% tutti | Sulla porta di pietra c’è scritto: «Tutti, o nessuno».

? parte | inizio | parte1 | Dov’è la prima parte della mappa? | Rosaura navigava con Nerone. | Quel bicchiere, sulla mensola, è di Nerone. E Rosaura non lo dà a chiunque. | Chiedi a Rosaura di Nerone, poi del bicchiere, e guarda con quello il ritratto.
? isola | parte1 | isola | Come si arriva all’isola? | Una mappa va tradotta in una rotta. | Eliseo sa leggere le carte. | Mostra la mappa a Eliseo, poi porta la rotta al timone.
? burrone | isola | passata | Come si passa il burrone? | C’è un ramo proprio sopra. | A bordo ci sono corde buone. | Prendi la cima dalla stiva della Rondine e legala al ramo.
? pepita | passata | salvata | Come riavere Pepita? | Jago vuole la mappa. | Puoi dargli quella vera, oppure quella che ha disegnato Eliseo. | Parla con Jago al bivacco e scegli lo scambio.
? passi | salvata | aperta_via | In che ordine si pestano le pietre? | La seconda parte dice: «I passi li canta il terzo». | C’è qualcuno che canta sempre la stessa canzone. | Chiedi a Fosca della canzone, poi cammina: sole, sole, luna, onda, luna.
? leve | aperta_via | fine_vicina | Come si apre la porta? | Le leve sono tre, e tu hai due mani. | Nerone voleva tre equipaggi. | Tocca le tre leve quando ci sono anche Jago e Fosca.

~ tobia
bicchiere: Quello è il bicchiere di Nerone! Rimettilo giù piano. Piano, ho detto.
parte1(sorpreso): Allora è vera. Mia madre diceva che era una storia per farmi dormire.
rotta: Secche a dritta, secche a sinistra. Eliseo questa la chiama rotta. Io la chiamo sfortuna.
cima: Buona canapa. Ci ho legato un toro, una volta. Il toro ha vinto, ma la cima ha tenuto.
falsa(ride): Quella macchia di caffè è bellissima.
parte2: Due pezzi su tre. Adesso comincia a prudermi la schiena.
candela: La candela di un morto? Lontano da me e dalle vele.
resto: Se non galleggia, non mi interessa. // Mettilo in stiva, capitana, che poi ci inciampo. // Bello. Pesa? Allora no.
~ pepita
bicchiere: Ci si vede tutto grande! Anche il naso di Tobia!
parte1: Posso tenerla io? No? E se la tengo solo un minuto?
rotta: Io so già la strada: dritto finché non si vede niente, poi un altro po’.
cima(sorride): So fare undici nodi! Dodici, ma uno non si scioglie più.
falsa: L’hai fatta tu? L’albero sembra un broccolo.
parte2: Io lo sapevo che era nel baule. L’ho visto dal buco del sacco.
candela: Se la accendo io, brucio solo una cosa piccola.
resto: Me lo regali? // Che cos’è? E a che serve? E quanto costa? // Io ne avevo uno uguale, ma è caduto in mare.
~ rosaura
bicchiere(calmo): Trattalo bene. L’ultima volta che ci bevve, rise tanto che si sentì dal porto.
parte1(triste): Ecco dov’era. L’ho spolverata per vent’anni, senza saperlo.
rotta: Portami una conchiglia. Una qualunque.
cima: Quella serve in mare, tesoro. Qui i clienti li lego al conto.
falsa(sorride): Eliseo ha usato il mio caffè. Lo riconosco dal colore: è quello annacquato.
resto: Qui si beve, si paga e si racconta. In quest’ordine. // Mettilo via, che poi me lo chiedono tutti. // Questo non lo prendo nemmeno come mancia.
~ eliseo
bicchiere: Una lente straordinaria! Un po’ appiccicosa.
rotta(orgoglioso): L’ho disegnata io. È precisa al braccio. Quasi tutta.
cima: Le corde mi fanno pensare alle navi. Le navi mi fanno pensare… scusami un momento.
falsa(furbo): La mia opera migliore. Peccato non poterla firmare.
resto: Affascinante. Però non è in scala. // Io mi occupo solo di cose piatte. // Se lo appoggi sulla carta, almeno appoggialo sull’oceano.
~ jago
parte1(furbo): Eccola. Bella. Fammela vedere più da vicino. Ancora più da vicino.
candela(dubbio): «Fuochino». Lo diceva sempre. Io mi arrabbiavo, avevo quindici anni.
parte2: È mia, quella. Cioè, era mia. Cioè, la rivoglio.
resto: Non è oro. Non è mappa. Che me ne faccio? // Ti sembro un rigattiere? // Jago Malasorte non accetta spiccioli. Quanto vale?
~ fosca
bicchiere: Mio padre ne aveva uno uguale. Con altre lettere.
parte1(calmo): Non mostrarla in giro. Nemmeno a me.
cima: Il nodo giusto è quello che si scioglie quando serve.
candela(triste): Cera d’api. Mio padre le faceva così.
parte2(pensoso): «I passi li canta il terzo.» Lo avevo letto. Non lo avevo capito.
falsa: Il caffè è ancora umido. Non dirò niente. Per adesso.
rotta: Bella mano. Eliseo dovrebbe vedere il mare, una volta.
resto: No, grazie. // Canticchia, guarda l’oggetto, e riprende a canticchiare. // Mettilo via. Qui le cose spariscono.

## inizio
_: Porto Vecchio, l’ora in cui il sole si siede sul mare. Al Dente d’Oro si beve, si perde e si racconta sempre la stessa storia.
rosaura(sorride): …e così Nerone Salgado divise la mappa in tre parti, una per ognuno dei suoi secondi. E poi morì, ridendo.
milo: E nessuno ha mai trovato il tesoro.
rosaura: Nessuno ha mai messo insieme le tre parti, capitana Vento.
_: La porta si apre con un calcio. Entra una giacca nera, con dentro Jago Malasorte.
jago(furbo): Perché la mia ce l’ho io, in un baule con tre lucchetti. Ne restano due. Marisol, mi dispiace per te.
milo(sorride): Anche a me, Jago. Per la porta: la dovrai ripagare.
_: Jago ride, prende da bere e se ne va verso la sua nave. La sua quartiermastra resta al banco, e canticchia piano.
tobia: Ha una nave più grande, capitana. E una parte più di noi.
milo(deciso): E noi abbiamo una sera intera. Cominciamo.
[!inizio]

## rosaura.ciao
rosaura: Che cosa ti porto? Rum, pesce o pettegolezzi?
--
rosaura: Eccomi, tesoro.
## rosaura.nerone ? !nerone
> Com’era Nerone?
rosaura(triste): Grande. Rumoroso. Ci amava tutti e tre, e noi tre litigavamo dalla mattina alla sera. Io, Jago, e Corvo con il suo organetto.
rosaura: Un giorno disse: «Vi lascio un tesoro che da soli non aprirete mai». Pensavamo che fosse ubriaco.
[!nerone] [!tre_secondi]
## rosaura.bicchiere ? nerone+iniziali+!bicchiere+!parte1
> Quel bicchiere sulla mensola era suo?
rosaura(sorpreso): Me lo lasciò lui. «Guardaci dentro», mi disse. Io ci ho guardato dentro per vent’anni. Era vuoto.
milo(pensoso): Dentro. O attraverso?
rosaura(sorride): Prendilo. Se lo rompi, ti rompo la nave.
[+bicchiere]
## rosaura.ancora
> E quell’ancora sul polso?
rosaura: Un’ancora e tre stelle. Ce la tatuammo insieme, noi tre secondi. Una stella a testa. Corvo la fece fare anche a sua figlia, da piccola. Lei non pianse. Cantava.
[!ancora]
## rosaura.corvo ? tre_secondi
> Che fine ha fatto Corvo?
rosaura(triste): Il mare. Dieci anni fa. La sua parte della mappa non l’ha mai trovata nessuno. Forse non gliel’hanno neanche data: lui perdeva tutto. Tutto, tranne le canzoni.
[!corvo]
## con.bicchiere.locanda.ritratto
_: Tengo il bicchiere davanti al quadro. Sul bavero di Nerone, quella che sembrava una decorazione diventa scrittura: «Dietro di me, sotto la vernice».
_: Rosaura gratta con un coltellino, con molta delicatezza e molte parolacce. Sotto la vernice c’è una pergamena sottile.
rosaura(sorpreso): Vent’anni. Lo spolveravo ogni domenica.
[-bicchiere] [+parte1]
## con.bicchiere.locanda.carte
Attraverso il bicchiere, la macchia di caffè è una macchia di caffè molto grande.
## guarda.locanda.ritratto@2 ? parte1|rotta
Nerone senza vernice sembra ancora più contento. Rosaura gli ha rimesso il chiodo dritto.
## con.parte1.rosaura
rosaura(triste): La sua calligrafia. Storta anche quella. Portala a Eliseo, prima che mi commuova: fa male agli affari.

## eliseo.ciao
eliseo: Piano! Hai appoggiato il gomito sul Mar dei Coralli.
--
eliseo: Dimmi. Ma senza ondeggiare.
## eliseo.mare
> Non sei mai salito su una nave?
eliseo(triste): Una volta. Era legata al molo. Ho avuto la nausea per tre giorni.
## eliseo.correnti ? parte1|rotta
> Che cosa devo sapere di quelle acque?
eliseo: In mezzo la corrente spinge a est. Più in alto spinge a ovest. In basso l’acqua è ferma. E le secche non si vedono finché non ci sei quasi sopra.
eliseo(calmo): Quindi: tratti brevi dove non conosci, lunghi dove hai già visto. Vale anche per la vita, ma lì non ho le carte.
## con.parte1.eliseo ? !rotta
eliseo(sorpreso): Oh. Oh! L’Isola dei Tre! Io l’avevo segnata come macchia di caffè.
_: Scrive, misura, cancella, scrive. In mezz’ora la mappa di Nerone è diventata una rotta.
eliseo: Dente Nero, Agugliera, e poi la baia con la palma. Consegna la rotta al timone, e la nave capirà.
eliseo(furbo): E se incontri Jago… ho avuto un’idea poco onesta. Una seconda mappa, sbagliata con cura. Prendi anche questa.
[+rotta] [+falsa]
## con.parte1.eliseo@2 ? rotta|isola
eliseo: La rotta ce l’hai già. Il resto è acqua.

## tobia.ciao
tobia: Capitana. L’acqua è a bordo, il vento è buono, e io non ho dormito.
--
tobia: Sì, capitana.
## tobia.ciao@2 ? rapita+!salvata
tobia(triste): L’avevo mandata a prendere l’acqua. Due minuti. Riportacela, capitana.
## tobia.ciao@3 ? salvata
tobia(sorride): Ha già mangiato due volte. Sta benissimo. Adesso l’oro, eh?
## tobia.jago
> Che cosa pensi di Jago?
tobia: Che ruba, che bara e che urla. Però una volta, a Capo Lungo, ripescò tutto il nostro equipaggio. Poi ci mandò il conto.
## tobia.nave
> Come sta la Rondine?
tobia: È vecchia, è lenta e perde da poppa. Non la cambierei con niente.
## pepita.ciao ? !rapita|salvata
pepita(sorride): Capitana! Ho visto una balena! O un’isola. Si muoveva.
--
pepita: Che facciamo? Che facciamo adesso?
## pepita.ciao@2 ? rapita+!salvata
pepita(offeso): Non ho paura! Lo stufato è buonissimo. Però adesso vorrei tornare a casa.
## pepita.ciao@3 ? salvata
pepita(orgoglioso): Ho morso Jago su una mano. Poi mi ha dato il dolce lo stesso.
## pepita.fosca ? !rapita|salvata
> Conosci Fosca?
pepita: Quella che canta? Canta sempre la stessa. «Sole, sole, luna in mare, onda, luna e poi all’altare.» Non ha molto senso, ma non mi esce più dalla testa.
[!canzone]
## pepita.sacco ? salvata
> Che cosa hai visto, al bivacco?
pepita: Che Jago la notte parla da solo. Dice: «Vecchio, avevi ragione tu, da solo non si apre niente.» Io facevo finta di dormire.
[!jago_sa]
## fosca.ciao
fosca(calmo): Capitana Vento. Il mio capitano è già salito a bordo. Io finisco la canzone.
--
fosca: Dica.
## fosca.ciao@2 ? isola+!trovati
fosca(calmo): La bambina sta bene. Me ne occupo io.
## fosca.ciao@3 ? trovati
fosca(sorride): Una leva a testa. Mio padre diceva che ero brava ad aspettare.
## fosca.canzone ? !isola
> Che cosa canti?
fosca: Una cosa di quando ero piccola. «Sole, sole, luna in mare…» Mio padre la cantava sempre, con l’organetto.
[!canzone]
## fosca.ancora ? !isola
> Bel tatuaggio.
fosca: Un’ancora e tre stelle. Me la fece fare mio padre. Non ho mai saputo perché tre.
[!ancora]

## con.rotta.ponte.timone
_: Tobia legge la rotta e si fa il segno della croce. Poi anche al contrario, per sicurezza.
tobia: Ai posti! Pepita, giù dall’albero! No, su! Sull’albero!
[!salpati] [prova:rotta]
## usa.ponte.timone@2 ? salpati+!isola
Le vele sono pronte. Si riprova.
[prova:rotta]
## prova.rotta.si
_: La Rondine scivola tra le secche ed entra in una baia tonda, blu, con una palma storta. In fondo c’è un’altra nave. Nera.
tobia(offeso): Malasorte. Ci ha seguiti. Con quella vela rossa ci ha seguiti anche mia nonna.
_: Tobia manda Pepita a riva, a riempire i barili. Dopo dieci minuti torna indietro solo un barile, con un coltello e un biglietto.
milo(offeso): «Ho il mozzo. Mangia tantissimo. Portami la tua mappa. J.»
[-rotta] [!isola] [!rapita] [atto:2] [vai:spiaggia]
## prova.rotta.no
tobia(triste): Tre passi avanti e un porto indietro. Rattoppiamo e ripartiamo, capitana.
## prova.rotta.oltre
tobia: Capitana, mi lasci il timone. Io le secche le sogno tutte le notti. Ormai ci conosciamo.
_: Tobia chiude gli occhi, e la Rondine passa. Baia tonda, palma storta. E una nave nera, già all’ancora.
tobia(offeso): Malasorte. Ci ha seguiti.
_: Pepita va a riva a riempire i barili. Torna solo un barile, con un coltello e un biglietto.
milo(offeso): «Ho il mozzo. Mangia tantissimo. Portami la tua mappa. J.»
[-rotta] [!isola] [!rapita] [atto:2] [vai:spiaggia]

## usa.ponte.stiva@2 ? cima|passata
Gallette, aringhe e posto vuoto. La corda buona l’ho già presa io.
## usa.spiaggia.teschio@2 ? candela
Due buchi e un sorriso. La candela l’ho già presa.
## con.cima.giungla.ramo ? !passata
_: Lego la cima al ramo, mi appendo e non guardo giù. Poi guardo giù. Poi sono dall’altra parte.
_: Di là c’è un tronco caduto. Lo spingo di traverso sul burrone, e adesso è un ponte.
[-cima] [!passata]
milo(orgoglioso): Così al ritorno si cammina. La mia schiena ringrazia.
## usa.giungla.ramo@2 ? passata
La cima è ancora legata al ramo, ma adesso c’è il tronco. Dondolare non serve più.
## guarda.giungla.ramo@2 ? passata
La mia cima dondola sul burrone. Il pappagallo la sta provando.
## con.candela.grotta.scheletro ? !accesa
_: Accendo la candela di Nerone accanto allo scheletro. Sul muro compare una scritta, a carboncino: «Fuocherello! Adesso chiamate gli altri. N.»
[-candela] [!accesa] [!tutti]
## guarda.grotta.scheletro@2 ? accesa
Alla luce della candela sembra quasi che rida. In fondo la battuta era buona.

## entra.bivacco
_: Oltre il burrone, un fuoco e una tenda nera. Jago Malasorte mescola uno stufato. Accanto a lui, seduta su un barile, Pepita mangia.
## jago.ciao
jago(furbo): Marisol! Giusto in tempo. La tua marinaia ha finito il pane.
--
jago: Parla. Lo stufato si attacca.
## jago.ciao@2 ? salvata+patto
jago(calmo): Un patto è un patto. Non dirlo in giro.
## jago.ciao@3 ? salvata+inganno+!trovati
jago(sorride): Bella mappa. Domattina la seguo. Che bel colore, sembra caffè.
## jago.ciao@4 ? trovati
jago(calmo): Sono qui. La leva è qui. Io sono pronto da vent’anni, a quanto pare.
## jago.bambina ? !salvata
> Hai rapito una bambina, Jago.
jago(offeso): Invitata. Con un sacco. Le ho dato la coperta buona.
## jago.nerone
> Tu eri uno dei secondi di Nerone.
jago(triste): Il più giovane. Mi insegnò a leggere le stelle e a cucinare. Il resto l’ho imparato da solo, e si vede.
[!tre_secondi]
## jago.scambio ? !salvata # resta
> Parliamo dello scambio.
jago: La tua parte, in cambio della bambina. Sulla mia parola. So che cosa pensi della mia parola.
[menu:scambio]
## scambio.vera ? parte1 # resta fine
> Ecco la mappa vera. Lascia andare Pepita.
_: Gliela do. Jago la guarda a lungo. Poi guarda me, ancora più a lungo.
jago(sorpreso): È quella vera. Mi hai dato quella vera.
milo: È una bambina, Jago. Non era un affare.
jago(dubbio): …Fosca, sciogli la piccola. E dalle il dolce. E, Marisol: ecco la mia parte. Copiala. Così siamo pari, e io odio i debiti.
[-parte1] [+parte2] [!patto] [!salvata]
_: Pepita corre verso la Rondine. Il dolce lo tiene con due mani.
## scambio.falsa ? falsa # resta fine
> Ecco la mia parte. (Gli do la mappa falsa.)
jago(furbo): Così, senza discutere? Sei diventata saggia.
_: Mentre Jago controluce studia una macchia di caffè, Pepita infila la mano nel baule. Poi mi strizza l’occhio.
jago: Prendila, prendila. Mangia come sei marinai.
[-falsa] [+parte2] [!inganno] [!salvata]
_: Pepita corre verso la Rondine. Nella manica aveva un pezzo di pergamena, e adesso ce l’ho io.
## scambio.dopo # resta fine
> Ci devo pensare.
jago: Pensa, pensa. Intanto la bambina ripulisce la pentola.
## con.parte1.jago ? !salvata
jago(furbo): Bella. Ma prima parliamo. Con calma. Non mi piacciono le cose fatte in fretta: dopo, di solito, c’è una trappola.
[menu:scambio]
## con.falsa.jago ? !salvata
_: Jago allunga la mano verso la mappa. La sua faccia è molto interessata.
[menu:scambio]
## fosca.terza ? parte2+!terza
> «I passi li canta il terzo.» Fosca, chi era tuo padre?
fosca(sorpreso): Si chiamava Corvo. Suonava l’organetto. Perdeva tutto.
milo: Non quella canzone. Cantala piano.
fosca(pensoso): «Sole, sole, luna in mare, onda, luna e poi all’altare.» …È un ordine. Sono passi. Me l’ha cantata tutte le sere perché non la perdessi.
fosca(triste): La terza parte ero io.
[!terza] [!canzone]
## fosca.bimba ? isola+!salvata
> Come sta Pepita?
fosca: Ha vinto a dadi due coltelli e un cappello. Dovremo restituirgliela in fretta.
## fosca.vieni ? terza+!trovati
> Vieni con noi alla grotta.
fosca(calmo): Vado dove va il mio capitano. Ma il mio capitano, credo, sta già allacciandosi gli stivali.

## usa.giungla.pietre@3 ? !passata
Le pietre sono di là dal burrone. Prima bisogna passare.
## usa.giungla.pietre@2 ? parte2+!aperta_via
Soli, lune, onde. Il piazzale aspetta il primo passo.
[!pietre] [menu:passo1]
## passo1.sole # resta fine
> Metto il piede sul sole.
[menu:passo2]
## passo1.luna # resta fine
> Metto il piede sulla luna.
La pietra affonda, e da sotto sale una risata meccanica. Salto indietro. Ci si riprova.
## passo1.onda # resta fine
> Metto il piede sull’onda.
Uno spruzzo d’acqua mi prende in piena faccia. Nerone aveva proprio gusti semplici.
## passo1.via # resta fine
> Torno indietro.
Meglio sapere l’ordine, prima.
## passo2.sole # resta fine
> Poi un altro sole.
[menu:passo3]
## passo2.luna # resta fine
> Poi la luna.
La pietra affonda, e da sotto sale una risata meccanica. Si ricomincia.
## passo2.onda # resta fine
> Poi l’onda.
Uno spruzzo d’acqua, puntuale. Si ricomincia, bagnati.
## passo3.luna # resta fine
> Poi la luna.
[menu:passo4]
## passo3.sole # resta fine
> Poi il sole.
La pietra affonda e ride. Si ricomincia.
## passo3.onda # resta fine
> Poi l’onda.
Lo spruzzo. Ancora lo spruzzo. Si ricomincia.
## passo4.onda # resta fine
> Poi l’onda.
_: Niente spruzzo. Resta una luna sola, l’ultima, larga come un altare. Ci metto sopra tutti e due i piedi.
_: Le radici si muovono, come dita che si aprono. Dietro c’è un’aria fredda, che sa di mare e di chiuso.
[!aperta_via] [atto:3]
## passo4.sole # resta fine
> Poi il sole.
La pietra affonda e ride. C’ero quasi.
## passo4.luna # resta fine
> Poi un’altra luna.
La pietra affonda e ride. C’ero quasi.
## guarda.giungla.pietre@2 ? canzone
Soli, lune, onde. «Sole, sole, luna in mare…» Non è una filastrocca. È una strada.
[!pietre]

## entra.grotta ? patto
_: La grotta è alta come una chiesa. In fondo, sotto una porta di pietra, una lama di luce gialla. Dietro di me, dei passi.
jago(calmo): Non ti ho seguita. Ho camminato nella stessa direzione.
fosca: Ha corso.
[!trovati]
## entra.grotta@2 ? inganno
_: La grotta è alta come una chiesa. In fondo, sotto una porta di pietra, una lama di luce gialla. Dietro di me, dei passi bagnati.
jago(offeso): Una palude, Marisol. Mi hai mandato in una palude. Ho perso uno stivale.
fosca(calmo): Abbiamo seguito le orme.
jago(deciso): Adesso stiamo tutti qui, e guardiamo chi è più svelto.
[!trovati]
## usa.grotta.leve@2 ? trovati
Tre leve, tre ancore, tre stelle. E noi, finalmente, siamo in tre.
[!leve] [menu:leve]
## leve.insieme ? patto # resta fine
> Una leva a testa. Insieme. E l’oro in tre parti.
jago(dubbio): Tre parti uguali? Senza trucchi?
milo: L’ultima volta ti ho dato la mappa vera.
jago(sorride): …È vero. Che fastidio. Fosca, quella con la tua stella.
_: Tre leve, tre mani. La porta sale tutta, senza fermarsi. Dentro, l’oro. E sul coperchio un foglio: «Era ora. N.»
[!fine_vicina] [pausa] [fine:tre]
## leve.sfiducia ? inganno+!corsa # resta fine
> Una leva a testa. Insieme. E l’oro in tre parti.
jago(offeso): Insieme? Con te? Dopo la palude? Io tiro la mia leva, ma appena si apre, chi arriva arriva.
[!corsa] [menu:leve]
## leve.corsa ? inganno+corsa # resta fine
> D’accordo: tiriamo, e poi chi arriva arriva.
_: Le tre leve scendono, la porta sale. Per un momento siamo tutti fermi. Poi corriamo tutti.
_: L’oro è lì, in uno scrigno solo. Ci mettiamo sopra le mani insieme, e la porta, senza più nessuno alle leve, comincia a scendere.
jago(paura): Lo stivale! Mi si è incastrato lo stivale!
[!fine_vicina] [menu:porta]
## leve.dopo # resta fine
> Aspettate. Voglio guardarmi attorno.
jago: Guarda, guarda. L’acqua sale, eh.
## porta.oro # resta fine
> Tiro fuori lo scrigno, e poi tiro fuori anche lui.
_: Lo scrigno passa. Fosca prende Jago per il colletto, e lo stivale resta dentro. Usciamo in quattro: tre persone e l’oro.
_: Fosca mi guarda. Non canta più. Lo scrigno è pesante, e nessuno mi aiuta a portarlo.
[pausa] [fine:oro]
## porta.vele # resta fine
> Lascio lo scrigno e tengo la porta.
_: Lascio l’oro. Metto la spalla sotto la pietra, e la pietra è molto più convinta di me.
milo(deciso): Esci, scemo! Lascia lo stivale!
_: Jago esce. La porta scende. La lama di luce gialla diventa un filo, poi niente.
jago(sorpreso): L’oro… perché?
[pausa] [fine:vele]
`;
