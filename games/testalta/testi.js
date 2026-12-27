// I testi in italiano, una riga per frase: chiave e frase. Le traduzioni stanno in lingue/<lingua>.js con la stessa chiave; le unisce lingue.js.
// <a> è chi cresce accanto a chi gioca (Sami o Giada), <n> <m> numeri, <b> una squadra. {o|a} segue la scelta iniziale, che vale anche per <a> e Valenti.
const R = `
n.sami Sami
n.giada Giada
sq.sanrocco San Rocco
sq.montelago Montelago
sq.oratorio Oratorio
sq.aurora Aurora
sq.virtus Virtus Ponte
sq.rocca Rocca
sq.portovento Portovento
sq.valserena Valserena
sq.amici Gli amici del campetto
sq.prova La partita di prova
pe.nonno Nonno Elio
pe.mamma Mamma Carla
pe.papa Papà Renato
pe.irma Irma, che osserva
pe.elena Elena, del Montelago
pe.serpieri Serpieri, procuratore
u.titolo Testa alta
u.ragazza Ragazza
u.ragazzo Ragazzo
u.comincia Comincia
u.avanti Avanti
u.rivedi Rivedi
u.gioca In campo
u.riprova Ancora
u.anni <n> anni
u.guarda Oggi guardano
u.quaderno Il quaderno di Irma
u.partita Partita
u.allenamento Allenamento
u.alta Alta
u.scatto Scatto
u.proteggi Proteggi
u.contrasto Contrasto
u.minuto Minuto <n>
u.riusciti Riusciti: <n> su <m>
u.vinta Vinta
u.persa Persa
u.pari Pari
u.ruolo Dove giochi meglio
u.altro Un altro ruolo
u.strada Che strada prendi?
u.fine Fine
u.basta Basta così
u.ancora Un’altra partita
u.aspetto Un altro aspetto
u.via Tocca o traccia per cominciare
u.solo Partite senza fine
u.come Azioni sempre nuove. Se vinci, la partita dopo è più difficile e gli anni passano.
u.scelte Scelte
u.corse Corse
u.salta Salta
u.golnoi Intanto la tua squadra ha segnato.
u.golloro Intanto gli altri hanno segnato.
u.rigorecontro Rigore per gli altri, e gol.
u.ora Ora tocca a te.
u.traduci Traduci
i.1 Si comincia a nove anni, dietro la chiesa. Si finisce a diciotto.
i.2 In campo entri solo quando conta. Il tempo rallenta mentre decidi.
i.3 Traccia una linea dalla palla: un passaggio, o un tiro.
i.4 Traccia una linea altrove: la tua corsa.
g.passa Parti dalla palla e traccia fino a chi è libero. La punta è dove arriva la palla.
g.tira Traccia dalla palla fin dentro la porta. Più lontano finisce la linea, più il tiro è forte.
g.corri Senza palla traccia la tua corsa. Esci dall’ombra di chi ti marca.
g.porta Traccia lontano dalla palla per correre con la palla al piede.
g.scudo Tieni il dito su di te per coprire la palla con il corpo.
g.alta Con il tasto Alta la palla passa sopra gli avversari.
g.giro Se la linea è curva, la palla gira.
g.difendi Traccia dove vuoi andare. Mettiti fra la palla e la porta.
g.contrasto Contrasto solo quando la palla si stacca dal piede. Se sbagli, resti a terra.
g.fg Quando parte il passaggio, non stare più avanti della difesa. È fuorigioco.
sc.palla Hai la palla a centrocampo.
sc.uscita Palla tua, davanti alla tua porta. Portala fuori.
sc.fascia Hai la palla sulla fascia.
sc.limite Sei vicino alla porta. Tiri o passi?
sc.ricevi Ha la palla un’altra maglia come la tua. Fatti vedere.
sc.dietro C’è spazio dietro la difesa. Parti al momento giusto.
sc.contro Avanti in pochi, contro pochi. Veloci!
sc.punizione Punizione per voi.
sc.rigore Rigore. Tu e chi para.
sc.uno Uno contro uno. Non farti saltare.
sc.linea Chiudi il passaggio.
sc.rientro Scappano verso la vostra porta. Rallentali!
r.bene Riuscito.
r.passata Il passaggio è arrivato. Guarda il corpo di chi passa: gira prima verso il posto giusto.
r.gol Gol. L’hai fatto tu.
r.assist Gol! La palla buona era la tua.
r.insieme Gol della tua squadra.
r.fg Fuorigioco: quando è partita la palla eri già oltre la linea.
r.fgm Fuorigioco: chi hai servito era già oltre la linea.
r.fgaltri Fuorigioco dei tuoi.
r.doppio Hai coperto la palla troppo a lungo. Sono arrivati in due.
r.tolta Te l’hanno tolta: chi difende era già addosso.
r.alto Alto. Troppa forza.
r.largo Fuori di poco. Più forte tiri, meno preciso è il tiro.
r.lontano Da lì è quasi impossibile segnare. Porta la palla più vicino.
r.parata Parata. Mira più lontano da chi para.
r.murato Il tiro è finito addosso a chi difende.
r.quasi Occasione vera, e parata.
r.linea C’era un avversario sulla linea del passaggio.
r.corta Passaggio troppo debole.
r.lunga Passaggio troppo lungo.
r.meglio C’era una scelta migliore.
r.libero C’era spazio per il numero <n>.
r.tirare Potevi tirare.
r.compagno La tua palla era buona. Dopo, la squadra l’ha persa.
r.linealat Hai portato la palla fuori dal campo.
r.oltre Eri oltre la linea della difesa: passarti la palla era fuorigioco.
r.nascosto Eri dietro a chi ti marca: nessuno poteva passarti la palla.
r.sfuma L’azione è finita. Troppo tempo.
r.lento Hai aspettato troppo e la difesa è tornata.
r.fallo Fallo tuo. La palla non era lì.
r.fallosu Fallo su di te. Punizione.
r.saltato Il contrasto è arrivato tardi e l’avversario è andato via.
r.presto Hai deciso troppo presto da che parte andare.
r.subito Gol degli altri. Guarda dove si è aperto lo spazio.
r.letto Hai letto il passaggio e la palla è tua.
r.vinto Contrasto vinto.
r.squadra Hai chiuso lo spazio e la squadra ha ripreso la palla.
r.uscita Palla fuori dai guai, giocando.
r.occasione Una bella occasione, nata da te.
r.avanti La squadra è andata avanti grazie a te.
r.salvo Niente gol. Hai fatto perdere tempo agli altri.
q.scelte3 Vede prima degli altri chi è libero.
q.scelte2 Qualche volta passa a chi è vicino, non a chi è libero.
q.scelte1 Guarda la palla. Deve guardare il campo.
q.corse3 Si muove al momento giusto.
q.corse2 A volte si muove, a volte aspetta.
q.corse1 Senza palla resta dietro a chi marca.
q.difesa3 In difesa sa aspettare.
q.difesa2 In difesa corre bene, ma decide tardi.
q.difesa1 In difesa si butta troppo presto.
q.fg Parte troppo presto: fuorigioco.
q.gol Ha segnato, ma non è questo che scrivo.
x.cerca <a> ti cerca spesso con la palla.
x.ignora <a> non ti passa quasi mai la palla.
x.grida Papà grida: hai meno tempo per pensare.
x.fiducia Chi allena si fida: giochi di più.
x.panca Oggi giochi poco.
x.stanco Hai dormito poco: corri un po’ meno.
x.male Il ginocchio fa male: corri meno.
x.piccolo Gli altri sono più alti e più forti. Usa lo spazio.
x.grande Per ora sei più forte degli altri. Non durerà.
x.nonno Il nonno è al suo posto. Pensi con più calma.
reg.7 Sette contro sette, tre tempi. Il fuorigioco non c’è.
reg.9 Nove contro nove, tre tempi. Il fuorigioco vale solo vicino all’area.
reg.11 Undici contro undici, su un campo grande. Il fuorigioco vale da metà campo.
reg.fonte Regole del settore giovanile della Federcalcio, stagione 2025/26.
y.9 Un campetto, un pallone, l’estate.
y.10 Una maglia vera, un numero, un mister che non dice mai «bravo».
y.11 Il campo è più grande. Anche le voci dietro la rete.
y.12 Qualcuno ha cominciato a guardarti con un quaderno in mano.
y.13 In estate tutti sono cambiati. Le scarpe dell’anno scorso non entrano più.
y.14 Adesso si gioca sul serio. E si resta anche in panchina.
y.15 Autobus, libri, borsa. I giorni sono corti.
y.16 Al cancello del campo c’è gente nuova.
y.17 Tutti parlano di una lista.
y.18 L’ultimo anno con i ragazzi. Poi si sceglie.
a.dosare.t La forza giusta
a.dosare Passa la palla a chi si muove. La lunghezza della linea è la forza.
a.muro.t Il muro
a.muro Tieni il dito su di te e copri la palla. Quando arriva aiuto, passa.
a.triangolo.t Il triangolo
a.triangolo Passa, poi corri dietro l’avversario: la palla torna.
a.smarca.t Farsi vedere
a.smarca Chi marca ti copre. Traccia una corsa per uscire dalla sua ombra.
a.lancio.t Il lancio
a.lancio Tocca Alta e manda la palla dietro la difesa, dove il compagno arriva.
a.giro.t A giro
a.giro Traccia una linea curva: la palla passa accanto alla barriera e rientra.
a.leggi.t Leggere la difesa
a.leggi Chi ha la palla gira il corpo prima di passare. Guarda, e taglia il passaggio.
a.spazio.t Attaccare lo spazio
a.spazio Parti quando parte la palla. Un attimo prima è fuorigioco.
a.tre.t Tre contro due
a.tre Porta la palla verso chi difende. Quando viene da te, passa a chi è libero.
a.mira.t Mirare
a.mira Tira dove chi para non arriva. Non serve tirare forte.
a.fine3 Adesso lo sai fare. Provalo in partita.
a.fine2 Qualche volta riesce. In partita sarà più difficile.
a.fine1 Oggi non riesce. Capita a tutti: l’hai visto, e questo resta.
a.sblocca.lancio Da oggi in partita puoi alzare la palla.
a.sblocca.giro Da oggi in partita puoi dare effetto alla palla.
ru.difesa Difesa
ru.mezzo Centrocampo
ru.fascia Fascia
ru.punta Attacco
ru.difesa.d Leggi i passaggi degli altri prima che partano.
ru.mezzo.d Vedi il campo intero. La squadra passa da te.
ru.fascia.d Sulla fascia trovi sempre un po’ di spazio.
ru.punta.d Davanti alla porta non hai fretta.
ru.dice Chi allena guarda gli appunti di tre anni e dice: «Il tuo posto è questo.»
e.campetto Estate, il campetto dietro la chiesa. <a> ha un pallone un po’ sgonfio e ti guarda: «Giochi?»
e.campetto.1 «Sì. Passa!»
e.campetto.2 Chiamo anche il nonno a guardare.
e.campetto.r1 Giocate fino a sera. Da oggi, in campo, <a> ti cerca.
e.campetto.r2 Nonno Elio apre la sua sedia nell’angolo. Non cambierà mai posto.
e.compagno Nella squadra dell’oratorio c’è Nico, che perde sempre la palla. Nessuno gliela passa più.
e.compagno.1 Gliela passo io.
e.compagno.2 Faccio come gli altri.
e.compagno.3 Guardo dove si mette in campo.
e.compagno.r1 Nico la perde due volte. La terza la tiene, e ride.
e.compagno.r2 Nico non viene più. <a> non ti parla per un giorno.
e.compagno.r3 Nico è sempre libero, perché nessuno lo guarda. Lo spazio è lì.
e.barsotti Mister Barsotti ferma l’allenamento. «Guardi la palla. La palla non scappa. Testa alta!»
e.barsotti.1 Alzo la testa e riprovo.
e.barsotti.2 Rido con <a>.
e.barsotti.r1 Barsotti non dice niente. Con lui è un buon segno.
e.barsotti.r2 Due giri di campo, insieme. <a> ride ancora. Barsotti no.
e.compiti Domani c’è una verifica di matematica. <a> è già al campetto.
e.compiti.1 Prima studio.
e.compiti.2 Vado al campetto.
e.compiti.r1 Arrivi quando è quasi buio e giochi dieci minuti. La verifica va bene.
e.compiti.r2 Una bella serata. La verifica, meno.
e.rete Papà Renato grida da dietro la rete: «Tira! Corri! Passa!» Tutte e tre le cose insieme.
e.rete.1 «Papà, quando gridi non riesco a pensare.»
e.rete.2 Non dico niente.
e.rete.3 Ne parlo con il nonno.
e.rete.r1 Papà ci resta male. Poi ci pensa. La domenica dopo tiene le mani in tasca e la bocca chiusa.
e.rete.r2 Papà grida anche la domenica dopo. In campo hai meno tempo per pensare.
e.rete.r3 Nonno Elio prende papà per un braccio. Adesso guardano la partita dallo stesso angolo, in silenzio.
e.errore <a> sbaglia un rigore all’ultimo minuto. Nello spogliatoio nessuno parla.
e.errore.1 Mi siedo lì vicino.
e.errore.2 «Dovevo tirarlo io.»
e.errore.3 Chiedo a Barsotti come si tira.
e.errore.r1 Restate lì finché lo spogliatoio è vuoto. Poi <a> dice: «Il prossimo lo tiro ancora.»
e.errore.r2 <a> prende la borsa e va via. Per molte domeniche non ti passa la palla.
e.errore.r3 «Si guarda chi para, non la palla», dice Barsotti. <a> ascolta dalla porta.
e.valenti La partita è finita. Valenti, il numero dieci del Montelago, ti ferma: «Tu vedi il gioco. Peccato per la squadra.»
e.valenti.1 «Ci vediamo l’anno prossimo.»
e.valenti.2 Torno dai miei senza rispondere.
e.valenti.r1 Valenti ride e ti dà la mano. Adesso hai un nome da battere.
e.valenti.r2 <a> ha sentito tutto e ti dà una pacca sulla spalla.
e.provino Elena Riva, del Montelago, invita te e <a> a un provino. I posti sono pochi.
e.provino.1 Ci andiamo insieme.
e.provino.2 «Ognuno pensi per sé.»
e.provino.r1 In autobus <a> conta i semafori per non pensare. Li conti anche tu.
e.provino.r2 Stesso autobus, due posti lontani.
e.esito La telefonata arriva a cena: il Montelago ti vuole. A casa di <a> il telefono non ha suonato.
e.esito.1 Vado al Montelago.
e.esito.2 Resto al San Rocco.
e.esito.r1 Cambi maglia e autobus. <a> ti saluta con la mano, da lontano.
e.esito.r2 Elena Riva dice: «Ci rivedremo.» Barsotti ti dà una maglia nuova, senza una parola.
e.esitono Elena Riva telefona a cena: «Quest’anno no.» Anche per <a> è no.
e.esitono.1 Chiedo che cosa devo migliorare.
e.esitono.2 Torno al campetto con <a>.
e.esitono.r1 «Guarda prima di ricevere la palla», dice Elena. Lo scrivi su un foglio, sopra il letto.
e.esitono.r2 Giocate fino a sera, come a nove anni. Passa anche questa.
e.corpo A tredici anni gli altri sono diventati alti. Tu ancora no. Nei contrasti finisci a terra.
e.corpog A tredici anni sei più {alto|alta} di tutti. Vinci ogni contrasto. Gli altri, però, stanno crescendo.
e.corpo.1 Guardo di più e do via la palla prima.
e.corpo.2 Ne parlo con chi mi allena.
e.corpo.3 Faccio pesi di nascosto.
e.corpo.r1 Impari a passare un attimo prima che arrivino. Chi non ti tocca non ti ferma.
e.corpo.r2 «Il corpo arriva quando vuole. La testa la alleni tu.»
e.corpo.r3 Dopo un mese il ginocchio ti fa male. I pesi non fanno crescere prima.
e.casa Mamma Carla ha lavorato tutta la notte in ospedale e ti porta lo stesso al campo. Si addormenta in macchina.
e.casa.1 Dopo la partita cucino io.
e.casa.2 Le chiedo di arrivare prima, la prossima volta.
e.casa.r1 La pasta è cotta troppo. La mamma la mangia tutta.
e.casa.r2 La mamma dice di sì. Dormirà un’ora di meno.
e.panchina Terza domenica in panchina. Al tuo posto gioca chi ha un anno di più.
e.panchina.1 Guardo la partita e prendo appunti.
e.panchina.2 Protesto.
e.panchina.3 Aiuto chi entra in campo.
e.panchina.r1 Da fuori si vede tutto. Dopo dieci minuti sai già dove si apre lo spazio.
e.panchina.r2 La domenica dopo giochi ancora meno.
e.panchina.r3 Dici due parole a chi entra: «A sinistra sono lenti.» Il gol arriva da lì.
e.scuola La professoressa Marchi ti ferma nel corridoio: «Dormi sul banco. Così non va.»
e.scuola.1 Chiedo aiuto per recuperare.
e.scuola.2 «Adesso conta il pallone.»
e.scuola.r1 Due pomeriggi a settimana in biblioteca. Anche Marchi resta, con un libro.
e.scuola.r2 Studi di notte, all’ultimo momento. In campo arrivi già {stanco|stanca}.
e.ginocchio In allenamento senti un dolore forte al ginocchio. Nessuno ha visto niente.
e.ginocchio.1 Lo dico subito.
e.ginocchio.2 Continuo a giocare.
e.ginocchio.r1 Quattro settimane senza pallone. Poi torni, e il ginocchio è a posto.
e.ginocchio.r2 Giochi lo stesso. Ogni domenica il ginocchio fa un po’ più male.
e.nonno La sedia nell’angolo è vuota. Nonno Elio è in ospedale per qualche giorno.
e.nonno.1 Vado da lui e gli racconto la partita.
e.nonno.2 Vado all’allenamento.
e.nonno.r1 Gli disegni l’azione su un foglio. Lui sposta una croce: «Qui avevi spazio.»
e.nonno.r2 Il nonno torna dopo un mese. Chiede solo: «Hai guardato, prima di passare?»
e.serpieri Un signore gentile aspetta al cancello. «Serpieri, procuratore. Tu firma, al resto penso io.»
e.serpieri.1 Prendo il suo numero.
e.serpieri.2 Ne parlo a casa.
e.serpieri.3 «Quale mia partita ha visto?»
e.serpieri.r1 Serpieri telefona ogni settimana. È sempre gentile, e ha sempre fretta.
e.serpieri.r2 Papà legge il contratto due volte. «Se è una cosa buona, può aspettare.»
e.serpieri.r3 Serpieri ci pensa un po’. Non ne ha vista nessuna.
e.fascia Da oggi la fascia di capitano è tua. Nello spogliatoio tutti aspettano una parola.
e.fascia.1 Parlo prima con chi gioca meno.
e.fascia.2 «Facciamo quello che abbiamo provato.»
e.fascia.r1 Quella domenica, dalla panchina, chi gioca meno grida più di tutti.
e.fascia.r2 Un minuto di silenzio, poi in campo. Nessuno ha paura.
e.lista Arriva la lista della squadra della regione. C’è il tuo nome.
e.lista.1 Chiamo subito <a>.
e.lista.2 Chiamo Valenti.
e.lista.r1 «Lo sapevo dal primo giorno al campetto», dice <a>.
e.lista.r2 C’è anche Valenti. «Questa volta dalla stessa parte», dice.
e.listano Arriva la lista della squadra della regione. La leggi due volte. Il tuo nome non c’è.
e.listano.1 Vado lo stesso a vedere la partita.
e.listano.2 Passo la sera con i miei.
e.listano.r1 Dalla tribuna capisci che cosa hanno in più: guardano prima di ricevere.
e.listano.r2 Papà cucina, la mamma ride. Nessuno parla di calcio, e va bene così.
e.maturita Tre verifiche in una settimana, e domenica la partita più importante dell’anno.
e.maturita.1 Salto un allenamento e studio.
e.maturita.2 Studio in autobus.
e.maturita.r1 Le verifiche vanno bene tutte e tre. In squadra qualcuno non è contento.
e.maturita.r2 Impari la storia fra una fermata e l’altra. Qualcosa resta.
e.ultima Diciotto anni. Domani è l’ultima partita con questa maglia.
e.ultima.1 Vado al campetto con <a>, come allora.
e.ultima.2 Passo dal nonno.
e.ultima.r1 Il pallone è ancora sgonfio. Il campetto adesso sembra piccolo.
e.ultima.r2 Il nonno prepara la sua sedia. «Testa alta», dice. E basta.
f.dopo La tua ultima partita è finita. Queste sono le strade che hai aperto, partita dopo partita.
f.prima La prima squadra
f.prima.1 Un armadietto col tuo nome, in mezzo a gente che guardavi alla televisione.
f.prima.2 Entri a dieci minuti dalla fine. Il primo pallone lo passi semplice, a chi è libero.
f.prima.3 In un angolo della tribuna qualcuno ha portato una sedia da casa.
f.provincia Una squadra di provincia
f.provincia.1 Un contratto piccolo, uno stadio piccolo, trecento persone che sanno il tuo nome.
f.provincia.2 La mattina ti alleni, la sera mangi con la squadra. È un lavoro, ed è il tuo.
f.provincia.3 Il lunedì il panettiere ti spiega dove hai sbagliato. Qualche volta ha ragione.
f.studio Studio e pallone
f.studio.1 La mattina all’università, la sera al campo. Marchi ti ha aiutato a scegliere.
f.studio.2 Giochi la domenica con una squadra che perde spesso e ride molto.
f.studio.3 A volte, durante una lezione, vedi lo spazio fra due banchi. La testa è rimasta alta.
f.piccoli I piccoli
f.piccoli.1 Mister Barsotti ti lascia il fischietto e venti bambini di sette anni.
f.piccoli.2 Corrono tutti insieme dietro la palla. Aspetti, poi dici due parole: «Testa alta.»
f.piccoli.3 Il primo che si ferma a guardare è quello che perdeva sempre la palla.
f.quaderno Il quaderno
f.quaderno.1 Irma ti regala un quaderno vuoto. «Tu vedi le cose. Scrivile.»
f.quaderno.2 Ogni domenica un campo diverso. Non scrivi i gol: scrivi chi guarda prima.
f.quaderno.3 Un giorno, su un campo di fango, ti fermi davanti a un bambino che nessuno nota.
f.campetto Il campetto
f.campetto.1 Smetti di giocare la domenica. Non è una brutta notizia: è martedì, e siete in dieci.
f.campetto.2 <a> porta il pallone, tu porti le luci. Chi perde paga da bere.
f.campetto.3 Nessuno guarda, nessuno scrive. Il passaggio più bello della tua vita lo fai lì.
f.mani Le mani
f.mani.1 Il ginocchio dice basta, e questa volta lo ascolti.
f.mani.2 Studi per curare chi si fa male. Sai che cosa dire, perché l’hai vissuto.
f.mani.3 «Quanto tempo?», chiede una ragazza di quindici anni. Le dici la verità, e lei torna a giocare.
f.valigie Le valigie
f.valigie.1 Serpieri ha trovato una squadra lontana, in un paese di cui non sai la lingua.
f.valigie.2 La prima parola che impari è «passa». La seconda è «grazie».
f.valigie.3 Non è la squadra che lui ti aveva promesso. Ma il campo ha le stesse misure, e tu lo vedi tutto.
f.come Come hai giocato, dai nove ai diciotto anni
`;
export const TESTI = Object.fromEntries(R.trim().split('\n').map(r => { const i = r.indexOf(' '); return [r.slice(0, i), r.slice(i + 1)]; }));
