// I testi in italiano, una riga per frase: chiave e frase. Le traduzioni stanno in lingue/<lingua>.js con la stessa chiave; le unisce lingue.js.
// Le frasi non danno mai del maschile o del femminile a chi gioca. <n> <m> numeri, <b> un brano.
const R = `
u.titolo Il collegio di musica
u.sotto Dai sei ai vent’anni, con uno strumento in mano.
u.comincia Comincia
u.scegli Che cosa suoni?
u.ragazza Ragazza
u.ragazzo Ragazzo
u.aspetto Un altro aspetto
u.anni <n> anni
u.brano Il brano di quest’anno
u.studia Suona questo
u.settimana La settimana
u.compito Lezione di <n>
u.voto Voto
u.tua La tua esibizione
u.vivi Comincia la settimana
u.uguale Tocca un’attività: va nel giorno acceso.
u.lezione Lezione
u.saggio Saggio
u.concorso Concorso
u.esame Esame
u.diploma Diploma
u.suona Suona
u.ascolta Ascolta
u.cancella Cancella
u.avanti Avanti
u.altro Un altro strumento
u.basta Basta così
u.giuste <n> note su <m>
u.frasi Le frasi studiate si accendono sullo strumento. Le altre si leggono e basta.
u.strada Che strada prendi?
u.voglia Voglia
u.fatica Fatica
u.soldi Soldi
u.ora Ora suona chi insegna
u.studiato Hai studiato
u.nostudio Non hai studiato
u.sala Sala prove
u.salat Suoni quello che vuoi. La difficoltà si adatta.
u.brani Repertorio
u.superato Esame superato
u.nonsuperato Esame non superato
u.dopo E gli altri
w.1 Lun
w.2 Mar
w.3 Mer
w.4 Gio
w.5 Ven
w.6 Sab
s.piano Pianoforte
s.violino Violino
s.tromba Tromba
a.tecnica Scale
a.brano Brano
a.solfeggio Solfeggio
a.insieme Musica insieme
a.scuola Scuola
a.amici Amici
a.casa Casa
a.bottega Bottega
a.piccoli Lezioni ai piccoli
a.serate Serate
ax.tecnica Le dita diventano sicure. Stanca.
ax.brano Impari due frasi del brano. Al saggio si sentirà.
ax.solfeggio Tempo, orecchio e lettura.
ax.insieme Si impara ad ascoltare gli altri. Fa bene all’umore.
ax.scuola I voti contano: aprono altre strade.
ax.amici Torna la voglia e passa un po’ di fatica.
ax.casa Riposo vero, e la famiglia è contenta.
ax.bottega Da Bruna si impara come nasce un suono.
ax.piccoli Chi insegna impara. E porta qualche soldo.
ax.serate Si suona la sera, si guadagna, si dorme meno.
t.scala Scale
t.ritmo Ritmo
t.orecchio Orecchio
t.lettura Lettura
t.espressione Espressione
t.brano Brano
tx.scala Suona le note una dopo l’altra, a tempo.
tx.ritmo Ascolta quattro battiti, poi rifalli. Conta solo il tempo: suona dove vuoi.
tx.orecchio Ascolta la frase, poi rifalla a memoria. Hai tutto il tempo. La prima nota è accesa.
tx.lettura Suona le note scritte, da sinistra a destra.
tx.lettura1 Suona le note scritte, a tempo.
tx.espressione.piano Tocca in alto sul tasto per suonare piano, in basso per suonare forte. Segui i colori delle note.
tx.espressione.violino Arco lento, suono piano. Arco veloce, suono forte. Segui i colori delle note.
tx.espressione.tromba Le note col punto sono corte: lascia subito. Le note con la linea vanno tenute fino in fondo.
tx.brano Segui il brano. Le note grigie le suona chi ti accompagna.
g.piano Tocca il tasto quando il cerchio si chiude.
g.violino Muovi il dito di lato, come un arco, sulla riga accesa. Per ogni nota cambia verso o cambia riga.
g.tromba Tieni il dito sulla posizione accesa per tutta la nota. Lascia per respirare.
g.sala Prova quanto vuoi: qui non conta.
n.brandi Maestra Brandi
n.salis Maestro Salis
n.ferrante Maestro Ferrante
n.valsecchi Irene Valsecchi
n.lauri Paolo Lauri
n.livia Livia
n.pietro Pietro Sala
n.riva Marco Riva
n.neri Giulia Neri
n.costa Anna Costa
y.6 Primo giorno al collegio Arrighi. Le scale sono alte, e da ogni porta esce una musica diversa.
y.7 Adesso conosci la strada. La terza porta a sinistra è la tua.
y.8 Le dita arrivano dove prima non arrivavano. Si comincia a suonare con gli altri.
y.9 Il professor Quinti entra in classe con un gesso e cinque righe.
y.10 A giugno c’è il primo esame. In corridoio non si parla d’altro.
y.11 Da quest’anno dormi in collegio. In cortile c’è la bottega di Bruna.
y.12 La voce cambia, le mani crescono, le scarpe non bastano mai.
y.13 Terza media. Di giorno i libri, di sera lo strumento.
y.14 L’anno della scelta. A giugno si entra al corso superiore, oppure no.
y.15 Un’aula nuova, più grande. I piccoli ti guardano passare.
y.16 La città chiama musica per feste e matrimoni. Il collegio chiede di più.
y.17 Qualcuno se ne va, qualcuno arriva. La tua porta è sempre la terza.
y.18 Finisce la scuola del mattino. Resta quella del pomeriggio.
y.19 L’ultimo anno intero. Si comincia a parlare di dopo.
y.20 Il diploma. Poi quella porta si apre dall’altra parte.
m.brandi.si Bene. Adesso so che ascolti prima di toccare.
m.brandi.si2 Questa me la porto a casa con il tè. È lavoro ben fatto.
m.brandi.cosi C’è quasi tutto. Il quasi lo sistemiamo la settimana prossima.
m.brandi.no Si sente che ci hai lavorato. Il risultato arriva dopo, abbi pazienza.
m.brandi.zero Il tasto non sa le scuse. Domani, dieci minuti, ma veri.
m.salis.si Ecco. Adesso canta anche quando ti fermi.
m.salis.si2 Ho smesso di contare gli errori: ascoltavo.
m.salis.cosi Il suono c’è. Ora dagli un posto dove andare.
m.salis.no Sbagliare così va bene: stavi cercando qualcosa.
m.salis.zero Il violino è rimasto nella custodia, vero? Non fa niente. Ma apriamola.
m.ferrante.si Questo sì che è fiato! L’hanno sentito fino in cucina.
m.ferrante.si2 Se suoni così alla festa, mi tolgo il cappello.
m.ferrante.cosi Buono. Adesso respira prima, non durante.
m.ferrante.no Hai studiato, lo sento. Le labbra vanno con calma, come il pane.
m.ferrante.zero La tromba non perdona chi la saluta una volta al mese. Ricominciamo piano.
m.valsecchi.si Questo si può portare davanti a un pubblico.
m.valsecchi.si2 Non aggiungo niente. È raro.
m.valsecchi.cosi Corretto. Ora mi dica che cosa vuole raccontare.
m.valsecchi.no Il lavoro c’è. Manca il sonno, credo. Riposi, e torni.
m.valsecchi.zero La pagina non è pronta, e lo sappiamo. La prossima volta decidiamo noi, non il caso.
m.lauri.si Così gli altri possono seguirti. È la cosa più difficile.
m.lauri.si2 Hai sentito? La sala ha smesso di tossire.
m.lauri.cosi Bene. Adesso immagina che accanto suonino altre trenta persone.
m.lauri.no Il lavoro si vede. Domani lo riprendiamo insieme agli altri.
m.lauri.zero Trenta persone contano su questa parte. Ti aspetto domani, preparazione compresa.
c.presto Corri un po’: arrivi prima del battito.
c.tardi Arrivi un attimo dopo il battito.
c.stonate Il tempo c’è. Cerca meglio le note.
c.perse Se perdi una nota, lasciala andare e riprendi dalla seguente.
c.troppe Meno note: solo quelle scritte.
c.forza Piano e forte devono essere più diversi.
c.lunghe Attenzione alle durate: corte le corte, lunghe le lunghe.
c.bello Tutto al suo posto.
c.stanco Le mani sono stanche, e si sente.
c.vuota Le frasi che non hai studiato si sentono: lì la mano cerca.
v.bene Un applauso lungo. In fondo qualcuno si alza in piedi.
v.medio Applausi. Qualche inciampo, e si riparte subito.
v.male Applausi gentili. La serata passa, e domani si ricomincia.
v.vinto La giuria fa il tuo nome.
v.nonvinto Il primo premio va a un’altra persona. Esci con il tuo voto in tasca.
v.esok La lista è appesa in atrio, e il tuo nome c’è.
v.esno Il tuo nome non c’è. Puoi restare da fuori: meno ore, stessa porta.
e.finestra Dalla finestra vedi gli altri che giocano in cortile. Mancano venti minuti alla fine dello studio.
e.finestra.1 Scendi a giocare
e.finestra.2 Resti fino alla fine
e.finestra.r1 Corri giù per le scale. Quella sera lo strumento ti sembra più simpatico.
e.finestra.r2 L’ultima volta ti riesce tutto di fila. In cortile ormai è buio.
e.nonna1 Nonna Ines canta nel coro da quarant’anni. Vuole sentire che cosa impari.
e.nonna1.1 Suoni per lei
e.nonna1.2 Cantate insieme
e.nonna1.r1 Ascolta con gli occhi chiusi. Poi chiede il bis, tre volte.
e.nonna1.r2 Lei fa la voce bassa, tu quella alta. Finite nello stesso momento.
e.emma1 In corridoio una bambina trascina un violoncello più grande di lei. Si chiama Emma.
e.emma1.1 Le porti lo strumento
e.emma1.2 Le chiedi di suonare insieme
e.emma1.r1 Tre piani di scale. In cima ridete senza fiato.
e.emma1.r2 Conoscete una canzone sola. La suonate undici volte.
e.gerardo1 Gerardo, il custode, ha le chiavi di tutte le aule. Dopo le sei sono vuote.
e.gerardo1.1 Gli chiedi una chiave
e.gerardo1.2 Lo inviti ad ascoltare
e.gerardo1.r1 Te ne dà una piccola, con un nastro rosso. «Ma le luci le spegni tu.»
e.gerardo1.r2 Si siede in ultima fila con la scopa. Batte il tempo con il piede.
e.vicino Il vicino batte sul muro. Sono le nove di sera.
e.vicino.1 Smetti per stasera
e.vicino.2 Vai a chiedergli un orario
e.vicino.r1 Studi con le dita sul tavolo, in silenzio. Serve più di quanto pensavi.
e.vicino.r2 Lavora di notte. Vi accordate: dalle quattro alle sei. Un mese dopo ti chiede una canzone.
e.tobia1 Tobia batte il tempo su tutto: banchi, porte, la tua cartella.
e.tobia1.1 Batti con lui
e.tobia1.2 Gli chiedi di smettere
e.tobia1.r1 Inventate un ritmo a due. La professoressa vi separa, ma sorride.
e.tobia1.r2 Smette. Dopo un minuto stai battendo il tempo tu.
e.strumento Ormai serve uno strumento migliore. Papà fa i conti sul tavolo della cucina.
e.strumento.1 Uno usato, da Bruna
e.strumento.2 Uno nuovo, a rate
e.strumento.3 Aspettiamo un anno
e.strumento.r1 Ha un graffio e un bel suono. Bruna te lo consegna come un gatto.
e.strumento.r2 Profuma di vernice. Mamma prende un turno in più al forno.
e.strumento.r3 Papà ti stringe la spalla. Con quello vecchio devi cercare ogni suono.
e.livia1 Livia Santoro suona il tuo stesso strumento. In classe non sbaglia mai.
e.livia1.1 Le chiedi come fa
e.livia1.2 Studi di più, per batterla
e.livia1.r1 «Lento», dice. «Più lento di così.» Nessuno glielo aveva mai chiesto.
e.livia1.r2 Per una settimana non pensi ad altro. Le dita corrono, la testa pure.
e.dino1 Dino, tuo fratello, ha disegnato un drago sullo spartito. A pennarello.
e.dino1.1 Ridi, e ricopi le note
e.dino1.2 Ti arrabbi
e.dino1.r1 Ricopiando impari tutto a memoria. Il drago resta sul leggio.
e.dino1.r2 Piange, poi bussa con un foglio nuovo. Ha ricopiato lui le righe, storte.
e.quinti1 Quinti detta dieci note. Livia consegna subito. Il tuo foglio ha due buchi.
e.quinti1.1 Consegni con i buchi
e.quinti1.2 Copi le due note da Livia
e.quinti1.r1 «Otto giuste e nessuna finta», scrive in rosso. Ti fa risentire le altre due.
e.quinti1.r2 Dieci. Poi Quinti ti chiede di cantarle, e una non viene.
e.pane Mamma apre il forno alle quattro. La domenica le manca un paio di mani.
e.pane.1 Ti alzi con lei
e.pane.2 La domenica studi
e.pane.r1 Farina fin sulle orecchie. Il pane, dice, ha un ritmo: impasti e aspetti.
e.pane.r2 Ti lascia una pagnotta calda vicino allo spartito.
e.coro Al coro della nonna manca chi accompagna. La prova è sabato.
e.coro.1 Vai tu
e.coro.2 Dici che non fa per te
e.coro.r1 Venti voci ti aspettano a ogni respiro. Impari a guardare, non solo a contare.
e.coro.r2 Cantano senza. La nonna dice che va bene lo stesso.
e.scherzo Tobia ha nascosto il metronomo di Quinti. Si sente ticchettare, ma nessuno lo trova.
e.scherzo.1 Non dici niente
e.scherzo.2 Lo riporti a Quinti
e.scherzo.r1 Quinti dirige tutta la lezione su quel ticchettio. Alla fine s’inchina a Tobia.
e.scherzo.r2 «Peccato», dice Quinti. «Andava così bene.»
e.convitto La prima sera in convitto. In valigia c’era posto per una cosa sola.
e.convitto.1 Il pane di casa
e.convitto.2 La foto di tutti
e.convitto.3 Il metronomo
e.convitto.r1 Lo dividi con la camera. In cinque minuti avete già i soprannomi.
e.convitto.r2 La metti sul comodino. Prima di dormire racconti chi sono.
e.convitto.r3 Ticchetta tutta la notte sotto il cuscino. La mattina il tempo ti cammina nei piedi.
e.notte Luci spente. Tobia ha scoperto che la porta del solaio è aperta.
e.notte.1 Sali con loro
e.notte.2 Resti a letto
e.notte.r1 Ci sono vecchi strumenti sotto i lenzuoli, e tutta la città dalla finestra.
e.notte.r2 Dormi nove ore. La mattina Tobia sbadiglia e ti racconta tutto.
e.emma2 Domani Emma ha l’esame e non riesce a stare ferma.
e.emma2.1 Provate insieme tutta la sera
e.emma2.2 Le dici che andrà bene
e.emma2.r1 All’ultima prova non sbaglia più. Il giorno dopo ti cerca con gli occhi, e attacca.
e.emma2.r2 Annuisce poco convinta. Va bene, ma di poco.
e.bruna1 Bruna batte con le nocche su una tavola di abete. «Senti? Questa canta. Quella no.»
e.bruna1.1 Provi anche tu
e.bruna1.2 Le chiedi come nasce uno strumento
e.bruna1.r1 Ne provi dieci. La settima ti fa girare la testa. «Quella», dice Bruna.
e.bruna1.r2 Ti mostra colla, morse e un pezzo di legno di vent’anni. «Il più è aspettare.»
e.livia2 Livia studia in piedi, da sola, all’ora di pranzo. Il quaderno dei tempi è scritto da sua madre.
e.livia2.1 Le porti un panino
e.livia2.2 Chiudi piano la porta
e.livia2.r1 Mangiate sulle scale. È la prima volta che la senti ridere.
e.livia2.r2 Dal corridoio senti la stessa battuta quaranta volte.
e.calcio La classe ha una partita, e manca chi sta in porta. Le mani, però, ti servono.
e.calcio.1 Giochi lo stesso
e.calcio.2 Tieni il tempo dalla panchina
e.calcio.r1 Tre a tre. Un dito gonfio per due giorni e un soprannome nuovo.
e.calcio.r2 Tu e Tobia fate un tamburo di due secchi. Vincono, e dicono che è merito vostro.
e.gruppo Tobia mette insieme una banda per la festa di piazza. Prova con quello che trova.
e.gruppo.1 Ci stai
e.gruppo.2 Hai il saggio da preparare
e.gruppo.r1 La gente balla davvero. Nessuno conta le note sbagliate, nemmeno tu.
e.gruppo.r2 Dalla finestra dell’aula senti la piazza. Il brano, però, cresce.
e.quinti2 Sul retro di un compito c’è una melodia tua. Quinti l’ha vista.
e.quinti2.1 Gli chiedi di correggerla
e.quinti2.2 Dici che era uno scherzo
e.quinti2.r1 Cambia una nota sola. Poi ti regala un quaderno a cinque righe. «Per le altre.»
e.quinti2.r2 «Peccato», dice, e ti rende il foglio piegato con cura.
e.papa1 Papà fa l’ultima corsa, e sull’autobus ci siete solo voi. «Ti piace ancora, suonare?»
e.papa1.1 Dici la verità, anche i giorni no
e.papa1.2 Dici di sì e basta
e.papa1.r1 Guida piano e ascolta. «Anche a me l’autobus piace quattro giorni su sei.»
e.papa1.r2 «Bene», dice. Poi accende la radio, bassa.
e.cuffie Una canzone gira per tutto il convitto. Emma vorrebbe suonarla, ma non c’è lo spartito.
e.cuffie.1 La scrivi a orecchio
e.cuffie.2 Dici che ci sono cose più serie
e.cuffie.r1 Due sere e tanti ascolti. Alla terza la suona tutto il piano.
e.cuffie.r2 Emma alza le spalle. La canticchi anche tu, sulle scale.
e.neve Nevica. In sala sono arrivate sei persone, con le scarpe bagnate.
e.neve.1 Suonate vicino a loro
e.neve.2 Meglio rimandare
e.neve.r1 Portate le sedie in cerchio. Una signora dice che non aveva mai visto respirare chi suona.
e.neve.r2 Le sei persone aiutano a spegnere le luci. Fuori, silenzio e neve.
e.sonno Ti addormenti sul libro di storia. Quando apri gli occhi, tutta la classe ti guarda.
e.sonno.1 Chiedi aiuto alla professoressa
e.sonno.2 Copi gli appunti di Emma
e.sonno.r1 Ti dà tre domande invece di trenta pagine. «Quelle giuste», dice.
e.sonno.r2 Emma scrive piccolissimo. Ma c’è tutto, anche i disegni.
e.spartito In biblioteca trovi uno spartito scritto a mano, dentro un atlante. Non c’è un nome.
e.spartito.1 Lo suoni piano, lì
e.spartito.2 Lo porti a Quinti
e.spartito.r1 È un valzer semplice, per qualcuno che imparava. La bibliotecaria smette di timbrare.
e.spartito.r2 Quinti riconosce la mano: un compito di trent’anni fa. «Buono, anche se gli diedi sette.»
e.maestro Il corso superiore si fa con un altro insegnante, se vuoi. Le lezioni di prova finiscono oggi.
e.maestro.1 Irene Valsecchi, che fa concerti
e.maestro.2 Paolo Lauri, che dirige l’orchestra
e.maestro.3 Resti con chi ti ha visto crescere
e.maestro.r1 Ascolta fino in fondo e segna tre cose. «Queste, per lunedì.»
e.maestro.r2 «Da me si suona in tanti», dice. «Porta orecchie, e una matita.»
e.maestro.r3 «Allora si fa sul serio», dice, e per una volta non trova gli occhiali.
e.tobia2 Il padre di Tobia ha trovato un posto per lui in officina. Tobia non sa come dire di no.
e.tobia2.1 Vai con lui a parlarne
e.tobia2.2 Gli chiedi che cosa vuole davvero
e.tobia2.r1 Suonate in officina, sui bidoni. Il padre incrocia le braccia, poi tiene il tempo.
e.tobia2.r2 Ci pensa due giorni. Mattina officina, sera tamburi. «Così va», dice.
e.emma3 Lauri cerca chi suoni da solo una pagina con l’orchestra. Emma è pronta, ma non lo dirà mai.
e.emma3.1 Fai il suo nome
e.emma3.2 Ti proponi tu
e.emma3.r1 Diventa rossa e ti pesta un piede. Poi suona, e la sala si ferma.
e.emma3.r2 Il posto è tuo. Emma ti gira le pagine, senza dire niente.
e.alex1 In terza fila c’è una persona che torna a ogni prova. Si chiama Alex.
e.alex1.1 Vai a parlarci
e.alex1.2 Suoni e non guardi
e.alex1.r1 Non sa niente di musica. Ti chiede perché chiudi gli occhi, e non sai rispondere.
e.alex1.r2 Suoni benissimo la pagina sbagliata.
e.alex2 Alex compie gli anni proprio la sera prima di una prova importante.
e.alex2.1 Vai, e torni presto
e.alex2.2 Mandi una registrazione
e.alex2.r1 Torni a mezzanotte, non proprio presto. La mattina dopo sorridi anche nelle pause.
e.alex2.r2 La fanno ascoltare a tutti. Alex ti scrive: «Era come se ci fossi».
e.dino2 Dino ha provato il tuo strumento di nascosto. Lo tradisce una corda, o forse la faccia.
e.dino2.1 Gli insegni una canzone
e.dino2.2 Gli dici di chiedere prima
e.dino2.r1 Impara a modo suo, al contrario. Spiegando, capisci una cosa anche tu.
e.dino2.r2 La volta dopo bussa. Tre colpi, perfettamente a tempo.
e.bruna2 Hanno buttato uno strumento rotto. Bruna lo gira fra le mani. «Si può salvare.»
e.bruna2.1 Lo riparate insieme
e.bruna2.2 Non hai tempo
e.bruna2.r1 Quattro pomeriggi di colla e pazienza. Quando suona, Bruna guarda te, non lui.
e.bruna2.r2 Un mese dopo è in vetrina. Ha un suono scuro, bellissimo.
e.livia3 Durante la prova Livia si ferma. Guarda la pagina e non trova più il punto.
e.livia3.1 Suoni piano la sua parte, finché rientra
e.livia3.2 Aspetti che riprenda
e.livia3.r1 Dopo due battute è di nuovo dentro. Alla fine ti stringe la mano forte.
e.livia3.r2 Riprende da sola. In corridoio non saluta nessuno.
e.paura Domani si suona, e le mani tremano. Il corridoio è lungo, e tutte le porte sono chiuse.
e.paura.1 Cammini con Gerardo
e.paura.2 Ripassi fino alle due
e.paura.3 Chiami casa
e.paura.r1 Spegne le luci una a una. «Tremano a tutti», dice. «Poi la prima nota passa.»
e.paura.r2 Alle due le note sono al loro posto. Tu un po’ meno.
e.paura.r3 Mamma ti racconta del forno, papà delle fermate. Dopo un po’ respiri come loro.
e.borsa C’è una borsa di studio. Servono buoni voti e una lettera scritta bene.
e.borsa.1 Scrivi la lettera con Quinti
e.borsa.2 Lasci il posto a Tobia
e.borsa.r1 Quinti toglie tre aggettivi e lascia te. La retta di quest’anno è pagata.
e.borsa.r2 Tobia non ci crede. Poi scrive la lettera, con te che togli gli errori.
e.matrimonio Cercano musica per un matrimonio in collina. Pagano bene, ma si finisce tardi.
e.matrimonio.1 Accetti
e.matrimonio.2 Preferisci riposare
e.matrimonio.r1 Suoni quattro ore e mangi due volte. La sposa ti chiede un valzer, e lo trovi.
e.matrimonio.r2 Dormi con la finestra aperta. La musica dalla collina arriva lo stesso.
e.nonna2 Nonna Ines non va più al coro: la voce si stanca. Chiede solo di sentire la sua canzone.
e.nonna2.1 Domenica vai da lei
e.nonna2.2 Le mandi una registrazione
e.nonna2.r1 A metà si mette a cantare, piano. Rallenti, e andate avanti insieme.
e.nonna2.r2 La ascolta ogni mattina, mentre fa il caffè. Il vicino ormai la sa a memoria.
e.viaggio L’orchestra parte per tre giorni. In treno ci sono due posti liberi.
e.viaggio.1 Accanto a Livia
e.viaggio.2 Accanto a Tobia
e.viaggio.r1 Vi raccontate la prima lezione. La sua cominciò con un cronometro, la tua con le scale.
e.viaggio.r2 Batte il tempo del treno sul finestrino. All’arrivo canta tutto il vagone.
e.forno2 Mamma si è fatta male a un braccio. Per un mese il forno ha bisogno di qualcuno.
e.forno2.1 Vai tu, la mattina presto
e.forno2.2 Chiedi aiuto a chi conosci
e.forno2.r1 Impasti alle quattro, suoni alle quattro. I clienti ormai chiedono di te.
e.forno2.r2 Vengono in cinque, a turno. Tobia inforna a tempo di marcia.
e.critica Tre righe sul giornale: «esecuzione corretta». Le rileggi molte volte.
e.critica.1 Chiedi a chi insegna che cosa manca
e.critica.2 Le ritagli e le appendi
e.critica.r1 «Corretta è il pavimento», ti risponde. «Adesso ci balliamo sopra.»
e.critica.r2 Emma ci disegna intorno una cornice. Dopo una settimana fa ridere anche te.
e.vecchio Chi ti ha insegnato le prime note va in pensione. Oggi l’aula è aperta a tutti.
e.vecchio.1 Vai a suonare il tuo primo brano
e.vecchio.2 Scrivi una lettera
e.vecchio.r1 Lo ascolta come la prima volta. «Il gomito», dice alla fine, e ridete.
e.vecchio.r2 La trovi mesi dopo, appesa vicino alla finestra dell’aula, fra i disegni dei piccoli.
e.emma4 Emma mette su un quartetto. Mancava una parte, e la parte è la tua.
e.emma4.1 Provi con loro
e.emma4.2 Hai troppi impegni
e.emma4.r1 Alla terza prova nessuno conta più. Partite guardandovi, e finite insieme.
e.emma4.r2 «Il posto resta lì», dice Emma, e ci appoggia sopra la giacca.
e.tobia3 Tobia suona il venerdì in un locale vicino al fiume. Ti tiene un posto sul palco.
e.tobia3.1 Vai a suonare
e.tobia3.2 Vai ad ascoltare
e.tobia3.r1 Non c’è lo spartito. Dopo un po’ non ti serve.
e.tobia3.r2 Lo vedi felice, con gli occhi chiusi. Ti indica con la bacchetta.
e.bruna3 «Fra qualche anno avrò bisogno di qualcuno», dice Bruna. «Non rispondere subito.»
e.bruna3.1 Passi l’estate in bottega
e.bruna3.2 Dici che ci penserai
e.bruna3.r1 A settembre il tuo primo ponticello è storto, il quinto è dritto, il nono canta.
e.bruna3.r2 «Bene», dice. «Il legno buono aspetta.»
e.piccoli1 I più piccoli hanno bisogno di una mano, il mercoledì. Sara tiene lo strumento al contrario.
e.piccoli1.1 La lasci provare a modo suo
e.piccoli1.2 Le mostri la posizione, piano
e.piccoli1.r1 Trova un suono terribile e ne è fiera. Poi chiede lei come si fa.
e.piccoli1.r2 Al terzo tentativo esce una nota. Sara si guarda intorno per vedere chi è stato.
e.scienze La professoressa di scienze ti ferma. «Con questa testa puoi fare anche altro. Ci hai pensato?»
e.scienze.1 Vai a vedere l’università
e.scienze.2 Dici che la musica ti basta
e.scienze.r1 Un’aula enorme, una lezione sul suono. Prendi quattro pagine di appunti.
e.scienze.r2 «Allora buona musica», dice. «Però la matematica la rimpiangerà.»
e.livia4 Livia ha deciso di fermarsi per un anno. A casa ancora non lo sanno.
e.livia4.1 Le dici che la capisci
e.livia4.2 Le chiedi di ripensarci
e.livia4.r1 Parlate fino a tardi. L’accompagni alla fermata, e papà vi fa salire gratis.
e.livia4.r2 Ti ascolta fino in fondo. «Hai ragione su tutto», dice, e parte lo stesso.
e.radio La radio cerca giovani che suonino. Cinque minuti, in diretta.
e.radio.1 Vai tu
e.radio.2 Vai con Emma
e.radio.r1 La luce rossa si accende e non c’è nessuno in sala. Suoni per una persona sola, in cucina.
e.radio.r2 Emma parte troppo veloce, tu le vai dietro. In diretta sembra fatto apposta.
e.polso Il polso ti fa male da una settimana. Non l’hai detto a nessuno.
e.polso.1 Lo dici, e ti riposi
e.polso.2 Stringi i denti
e.polso.r1 Dieci giorni senza suonare. Ascolti gli altri, e scopri quanto fanno rumore con i piedi.
e.polso.r2 Regge ancora un po’. La sera non riesci a chiudere la mano.
e.chiave Gerardo va in pensione. Sul mazzo resta una chiave con il nastro rosso.
e.chiave.1 La tieni
e.chiave.2 La dai a chi è appena arrivato
e.chiave.r1 «Le luci», ti ricorda. Le spegnete insieme, una a una.
e.chiave.r2 Un bambino la prende con due mani. Gerardo gli spiega delle luci.
e.papa2 Papà è in fondo alla sala, in divisa. Ha chiesto un cambio di turno.
e.papa2.1 Vai prima da lui
e.papa2.2 Lo saluti da lontano
e.papa2.r1 Non trova le parole, allora ti sistema il colletto. Fuori c’è l’autobus parcheggiato male.
e.papa2.r2 Lui alza il cappello. A casa troverai il programma, piegato nel suo portafoglio.
e.leggio Manca la prima parte, in orchestra. Il leggio davanti è vuoto.
e.leggio.1 Ti siedi lì
e.leggio.2 Resti dietro, e ascolti
e.leggio.r1 Da lì si sente tutto, soprattutto te. A metà del pezzo ti piace.
e.leggio.r2 Da dietro impari come entrano gli altri. Lauri se ne accorge.
e.gara Quest’anno c’è un concorso. Ci va anche Livia. L’iscrizione costa un po’.
e.gara.1 Partecipi
e.gara.2 Suoni solo al saggio
e.gara.r1 Il tuo nome è sulla lista. Il brano da portare è quello di quest’anno.
e.gara.r2 Vai lo stesso, ad ascoltare. Dalla platea si impara molto.
e.basta È da un po’ che apri lo strumento e lo richiudi. Oggi non lo apri proprio.
e.basta.1 Ne parli con chi insegna
e.basta.2 Ti fermi per qualche mese
e.basta.3 Smetti
e.basta.r1 «È successo anche a me», dice. Per due settimane suonate solo cose che vi piacciono.
e.basta.r2 Lo strumento resta nella custodia. In primavera sei tu a riaprirla.
e.basta.r3 Restituisci la chiave dell’aula. Gerardo la appende e dice solo: «Sai dov’è».
e.fermo Una mattina la mano non risponde. Il medico è chiaro: niente strumento per un po’.
e.fermo.1 Ti riposi davvero
e.fermo.2 Studi con la testa, senza suonare
e.fermo.r1 Dormi, cammini, vai a casa. Dopo un mese suoni tre minuti, e ti sembrano una festa.
e.fermo.r2 Leggi e canti tutto a mente. Quando torni a suonare, sai già dove andare.
e.pagella La pagella è brutta. Mamma la appoggia sul tavolo e aspetta che parli tu.
e.pagella.1 Chiedi un aiuto a Emma
e.pagella.2 Prometti di rimediare da te
e.pagella.r1 Matematica in cambio di compagnia. Dopo un mese i numeri stanno fermi.
e.pagella.r2 Studi sotto le coperte con la torcia. I voti salgono, gli occhi scendono.
e.retta La retta del collegio è scaduta. Papà non dice niente, ma ha ripreso a fare i conti.
e.retta.1 Cerchi qualche lavoretto
e.retta.2 Chiedi di pagare a rate
e.retta.r1 Suoni alle feste, porti il pane, giri le pagine agli altri. A maggio è tutto pagato.
e.retta.r2 In segreteria trovano una soluzione. Gerardo fa finta di non aver sentito.
f.solista In concerto
f.solista.x Un treno, una sala, un altro treno. Prima di ogni concerto cerchi la porta sul retro e saluti chi spegne le luci. Poi entri, e il silenzio è quello del collegio.
f.orchestra In orchestra
f.orchestra.x Terza fila, il tuo leggio, ogni sera la stessa sedia. Il pubblico non sa il tuo nome. Chi ti siede accanto sa quando respiri.
f.quartetto Il quartetto
f.quartetto.x Quattro persone, un furgone e discussioni infinite sulla velocità. Emma guida sempre troppo piano. Quando suonate non parla nessuno, e vi capite benissimo.
f.insegna La terza porta a sinistra
f.insegna.x L’aula è la stessa. Adesso apri tu la porta. Il primo giorno entra una persona di sei anni con uno strumento troppo grande, e tu abbassi lo sgabello.
f.liutaio La bottega
f.liutaio.x In vetrina ora ci sono due nomi. Batti le nocche sull’abete e ascolti. Ogni strumento che esce suona meglio di te, ed è la tua soddisfazione.
f.piazza La banda
f.piazza.x Feste, matrimoni, piazze con la pioggia. Tobia tiene il tempo e tu tieni la melodia. Nessuno resta seduto, ed è l’unico voto che vi interessa.
f.autore Il quaderno
f.autore.x Il quaderno a cinque righe è il numero ventitré. Scrivi la mattina, cancelli il pomeriggio. Una sera, per strada, senti qualcuno fischiare una cosa tua.
f.forno Pane e musica
f.forno.x Alle quattro accendi il forno, alle sei la musica. I clienti restano più del necessario. Il giovedì, abbassata la saracinesca, si suona fra i sacchi di farina.
f.studi Un’altra laurea
f.studi.x Studi come si comporta il suono nelle stanze. La sera suoni in un’orchestra di gente che di giorno fa altro. La sala nuova del collegio l’hai calcolata tu.
f.sempre Il giovedì sera
f.sempre.x Hai un mestiere che ti piace e uno strumento accanto al letto. Il giovedì suoni con gli amici, senza pubblico. A volte la finestra resta aperta e qualcuno si ferma.
f.ritorno La custodia
f.ritorno.x Per anni è rimasta sopra l’armadio. Poi Dino ha chiesto come si comincia. Hai aperto la custodia, e le dita sapevano ancora la strada.
p.emma.si Emma ti scrive ogni domenica. Firma sempre con una chiave di basso.
p.emma.no Emma suona in un’altra città. L’ultima cartolina è di un anno fa.
p.tobia.si Tobia ha dieci allievi e otto tamburi rotti. Il venerdì ti chiama sempre.
p.tobia.no Tobia batte ancora il tempo su tutto. Lo sai da chi lavora con lui.
p.livia.si Livia è tornata a suonare. Adesso ride anche durante le prove.
p.livia.no Livia vince ancora. Alla fine guarda sempre l’orologio.
p.bruna.si Bruna passa a sentire. Dice che ascolta il legno, non te.
p.maestro.si Chi ti ha insegnato le prime note tiene in tasca il programma del tuo diploma.
p.maestro.no La tua vecchia aula ha un nome nuovo sulla porta.
p.casa.si A casa c’è una sedia che nessuno sposta: è quella per quando vieni a suonare.
p.casa.no A casa tengono tutte le lettere del collegio. Anche quelle a cui non hai risposto.
`;
export const TESTI = Object.fromEntries(R.trim().split('\n').map(r => { const i = r.indexOf(' '); return [r.slice(0, i), r.slice(i + 1)]; }));
