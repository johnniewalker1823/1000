// I casi: per ogni cosa le condizioni che si possono pretendere e le variazioni. Riga: testo | condizioni che mancano | quanti di solito direbbero sì | figura.
// Il terzo numero serve solo a scegliere un caso difficile: non è mai una risposta giusta.
const T = (id, n, ph, art, base, cond, casi, extra = {}) => ({ id, n, ph, art, base, C: cond.split('\n').map(l => { const [k, t] = l.split('='); return { k, t }; }), casi: casi.trim().split('\n').map((l, i) => { const [t, no, p, f] = l.split('|'); return { i, t, no: no.trim() ? no.trim().split(' ') : [], p: +p, f: f || '' }; }), ...extra });
export const TEMI = [
  T('tazza', 'Una tazza', 'Per te è ancora una tazza?', 'Qualcosa è una tazza quando', '', `m=ha il manico
r=è di ceramica
a=è aperta sopra
f=ha il fondo chiuso
p=è fatta per bere
g=si tiene in mano
c=è cava
b=tiene un liquido
h=è larga più o meno quanto è alta
v=si può toccare davvero
t=è rotonda
i=è intera`, `
Non ha il manico, come quelle da tè giapponesi.|m|.85|nomanico
È quadrata.|t|.95|quadra
È di legno.|r|.95|legno
È di carta, e se la stringi si piega.|r|.7|carta
Ha un buco nel fondo: il caffè esce tutto.|f b|.5|buco
È grande come una piscina.|g p|.4|enorme
È piccola come un’unghia, per una casa di bambole.|g p|.5|minuscola
È sigillata sopra. Il caffè è dentro, ma nessuno può raggiungerlo.|a|.25|chiusa
È un blocco pieno di ceramica, con la forma di una tazza.|c a b p|.12|piena
È dipinta in un quadro.|v b g|.2|quadro
Da vent’anni ci stanno dentro le penne.||.9|penne
È nata come portapenne. È identica a una tazza, ma nessuno ha mai pensato di berci.|p|.6|penne2
È una conchiglia, e qualcuno la usa per bere.|m r p t|.2|conchiglia
È rotta in due pezzi sul tavolo.|i b a f|.35|rotta
È una scodella da minestra: larga, bassa, senza manico.|m p h|.2|scodella
È un bicchiere di vetro, alto e stretto.|m r h|.12|bicchiere
È di ghiaccio, e fra un’ora non ci sarà più.|r|.8|ghiaccio
Ha due manici.||.95|due
È foderata di pelliccia, dentro e fuori.|r|.6|pelliccia
Sta in un museo, dietro un vetro, e nessuno la userà mai più.||.95|vetrina`),
  T('sedia', 'Una sedia', 'Per te è ancora una sedia?', 'Qualcosa è una sedia quando', '', `z=ha lo schienale
g=ha le gambe
s=ci si può sedere
u=è per una persona sola
f=è fatta per sedersi
l=è leggera, senza imbottitura
a=il sedile è sollevato da terra
d=regge il peso
m=si può spostare
v=si può toccare davvero`, `
Non ha lo schienale.|z|.3|nosch
È imbottita e profonda, da sprofondarci.|l|.5|poltrona
È lunga: ci stanno in quattro.|u|.2|panca
È un tronco tagliato. Qualcuno ci si siede sempre.|z g f|.2|tronco
Pende dal soffitto con quattro corde.|g|.7|corde
È un blocco unico di cemento, a forma di sedia.|g l m|.65|blocco
È di cartone: se ti siedi si schiaccia.|s d|.5|cartone
Ha una gamba spezzata e sta appoggiata al muro.|s d|.8|spezzata
Ha il sedile pieno di chiodi con la punta in su.|s|.6|chiodi
È alta come un dito, per una bambola.|s d|.5|bambola
È alta tre metri: nessuno riesce a salirci.|s|.7|alta
È disegnata su un foglio.|v s d|.2|foglio
È d’oro, pesantissima, e ci si siede solo il re.|l m|.6|trono
È il sedile di un’automobile.|g l m|.35|auto
È un cuscino per terra.|z g a|.05|cuscino
Ha tre gambe.||.95|tre
Al posto delle gambe ha due grandi ruote.|g|.65|ruote
È capovolta sopra un tavolo, a locale chiuso.||.95|capovolta
È il gradino di una scala, e tu ci stai sopra.|z f g m|.04|scala`),
  T('triangolo', 'Un triangolo', 'Per te è ancora un triangolo?', 'Qualcosa è un triangolo quando', '', `t=ha tre lati
r=ha i lati uguali
d=ha i lati dritti
c=è chiuso
a=ha tre angoli
e=è tracciato con esattezza
v=si può vedere tutto
p=sta tutto su un piano
n=è fatto di linee`, `
È lungo e sottilissimo, come un ago.|r|.97|ago
I tre lati sono tutti diversi.|r|.99|storto
È disegnato a mano, con la linea che trema.|e r|.8|mano
Un angolo non si chiude, per un millimetro.|c|.4|aperto
I lati si gonfiano in fuori, come vele.|d|.3|curvo
Gli angoli sono arrotondati, come in un cartello stradale.|a e|.6|tondo
Sta su una palla: tre archi e tre angoli retti.|d p|.5|sfera
Ci sono solo tre puntini, senza linee.|t c d n|.25|punti
È così schiacciato che i tre angoli stanno sulla stessa retta.|a r|.15|piatto
Ha un quarto lato, piccolissimo: con gli occhi non si nota.|t a|.3|quarto
Non è disegnato da nessuna parte: è solo pensato.|v n|.85|pensato
È ritagliato nel cartone, tutto pieno.|n|.85|pieno
È metà nascosto dietro un foglio.|v|.9|coperto
È un quadrato.|t a|.01|quadrato
È grande come un continente: nessuno lo vede tutto.|v|.9|mappa
Le tre linee si incrociano e continuano oltre gli angoli.|e|.6|oltre
È fatto da tre file di formiche in marcia.|e n|.6|formiche
È formato da tre stelle lontanissime fra loro.|t c d n p v|.35|stelle`),
  T('faccia', 'Una faccia', 'Per te è ancora una faccia?', 'Qualcosa è una faccia quando', '', `o=ha due occhi
b=ha una bocca
n=ha un naso
u=è di una persona
s=è di un essere vivo
e=può cambiare espressione
g=guarda qualcuno
p=le parti sono al loro posto
f=è di qualcuno, vero o ritratto
d=sta davanti a una testa`, `
È quella di un gatto.|u|.85|gatto
È quella di un pesce.|u e n|.5|pesce
Sono due punti e una curva.|s n d u e f|.5|smile
È una presa elettrica: due buchi e una fessura.|s n b d u e g f|.1|presa
È il davanti di un’automobile, con due fari e la griglia.|s n u e d f|.2|auto
È scolpita nel marmo.|s e|.75|marmo
È una maschera appesa al muro.|s e d f|.45|maschera
Dorme, con gli occhi chiusi.|g|.97|dorme
Non ha la bocca.|b|.7|nobocca
Ha un occhio solo, in mezzo alla fronte.|o p|.8|ciclope
Gli occhi stanno sotto la bocca, il naso di lato.|p|.5|mischiata
È dipinta in un quadro.|s e d|.7|quadro
È il manichino di una vetrina: liscio, senza tratti.|o b n s e g f|.25|manichino
È sullo schermo di un robot, e sorride quando entri.|s u n|.55|robot
È quella di un’ape, vista da vicino.|u e n g|.4|ape
Non si muove più nessun muscolo: resta sempre uguale.|e|.97|ferma
È nelle macchie della luna.|s u e d n f|.15|luna
È una fotografia strappata a metà.|o p s e d|.5|strappata
È completamente coperta da un velo.|g|.8|velo`),
  T('casa', 'Una casa', 'Per te è ancora una casa?', 'Qualcosa è una casa quando', '', `t=ha un tetto
m=ha i muri
p=ha una porta
a=qualcuno ci abita
c=l’ha costruita qualcuno
f=sta ferma in un posto
g=ci si può entrare
r=ripara dal freddo e dalla pioggia
i=chi ci sta la sente sua
u=è per le persone`, `
È una grotta, e una famiglia ci vive da sempre.|p c|.5|grotta
È una tenda nel deserto, dove si vive tutto l’anno.|m f|.55|tenda
Ha le ruote e ogni mese è in una città diversa.|f|.65|camper
Galleggia sul fiume, legata alla riva.|f|.65|barca
È vuota da cent’anni.|a i|.85|vuota
È appena finita. Non ci è ancora entrato nessuno.|a i|.85|nuova
È per le bambole.|a g i u|.2|bambole
È la cuccia del cane.|u p|.3|cuccia
Ci vivono tre uova, e poi tre uccellini.|u t p m|.2|nido
È una stanza d’albergo, per una notte.|i|.15|albergo
È una stanza d’albergo, e la stessa persona ci vive da dieci anni.||.6|albergo
È la cella dove qualcuno è rinchiuso da vent’anni.|i|.2|cella
È un ufficio: di notte non c’è nessuno.|a i|.04|ufficio
Il temporale ha portato via il tetto.|t r|.6|scoperta
È disegnata per terra con il gesso, e due bambini ci giocano dentro.|t m p r c a|.12|gesso
È un guscio, con dentro la lumaca.|u c p m|.2|guscio
Sono cartoni sotto un ponte. Qualcuno ci dorme da un anno.|p r|.35|cartoni
Gira attorno alla Terra, con sei persone a bordo per sei mesi.|f i|.35|orbita
È stata demolita. Qualcuno la ricorda stanza per stanza.|t m p a g r|.3|demolita
Ha trecento stanze e ci abita una persona sola.||.75|castello`),
  T('colore', 'Un colore', 'Per te c’è ancora un colore?', 'C’è un colore quando', '', `e=occupa un po’ di spazio
h=ha una tinta
b=è più chiaro o più scuro
c=è il colore di una cosa
l=c’è luce
v=qualcuno lo vede
d=dura almeno un attimo
o=tutti lo vedono uguale`, `
È grande come un granello di sabbia.||.97|granello
Rimpicciolisce sempre, finché non occupa più nessuno spazio.|e|.08|zero
È l’azzurro del cielo.|c|.95|cielo
È grigio.|h|.75|grigio
È nero.|h|.65|nero
È un vetro perfettamente trasparente.|h b|.08|vetro
La stanza è illuminata, ma non c’è nessuno.|v|.85|vuota
È il rosso di una mela chiusa in un cassetto buio.|v l|.55|cassetto
È in un sogno.|c l o|.7|sogno
Hai fissato una lampada: chiudi gli occhi e la macchia è ancora lì.|c l o|.75|residua
Cambia così in fretta che nessun occhio può coglierlo.|d v|.25|svelto
Qualcuno lo vede rosso, qualcuno marrone.|o|.9|daltonico
È scritta la parola «rosso», in nero.|e h c l d|.03|parola
È quello che le api vedono sui petali e noi no.|v o|.5|api
È un suono, e chi lo sente dice che è giallo.|e c l o b|.15|suono
Riempie tutto quello che vedi, senza bordi e senza cose.|c|.85|pieno
È una luce, nel vuoto, che non tocca niente e nessuno la guarda.|e v c|.25|raggio`),
  T('melodia', 'Una melodia', 'Per te è ancora una melodia?', 'C’è una melodia quando', 'la', `p=ci sono più suoni
s=i suoni vengono uno dopo l’altro
m=i suoni salgono e scendono
v=le note sono proprio quelle
o=l’ordine è quello di partenza
r=ha un ritmo
i=chi ascolta tiene insieme i suoni
n=si sente davvero
c=qualcuno l’ha voluta così
a=i suoni hanno un’altezza precisa
f=arriva fino alla fine`, `
È tutta più in alto: ogni nota è diversa da prima.|v|.97|alta
Va quattro volte più piano.|r|.85|piano
Fra una nota e l’altra passa un’ora.|i r|.2|ore
Le note sono quelle, ma suonate tutte insieme.|s m r o|.08|insieme
Le note sono quelle, in un ordine qualunque.|o|.65|mischiata
È suonata al contrario, dall’ultima nota alla prima.|o|.75|contrario
C’è una nota sola.|p s m r|.06|una
È sempre la stessa nota, con il ritmo di prima.|m v|.35|uguale
Si batte soltanto il ritmo, sul tavolo.|a m v|.2|tavolo
La senti solo nella testa.|n|.8|testa
È scritta su un foglio, e nessuno l’ha mai suonata.|n i|.5|foglio
La canta un merlo.|c v|.65|merlo
Il vento soffia fra le canne.|c r o v|.3|vento
Le note le tira a caso un dado.|c o v|.45|dado
Tutte le note durano uguali.|r|.9|pari
È una sirena: un suono solo che sale e scende.|p v r|.3|sirena
La canta qualcuno molto stonato.|v a|.8|stonata
Si ferma prima dell’ultima nota.|f|.9|tronca
La suonano in due, una nota ciascuno.||.95|due`, { suono: 1 }),
  T('promessa', 'Una promessa', 'Per te è una promessa?', 'Qualcosa è una promessa quando', 'd:Domani vengo ad aiutarti.;p:e ci andrò', `d=è rivolta a qualcuno
f=riguarda il futuro
s=chi la fa intende mantenerla
i=chi la fa si sente impegnato
a=l’altro la vuole
l=è fatta liberamente
m=dipende da chi la fa
q=è una cosa possibile
k=viene mantenuta
w=è detta a parole`, `
Poi succede qualcosa, e non va.|k|.97|d:Domani vengo ad aiutarti.;p:e ci andrò;n:Il giorno dopo non arriva
Lo dice, ma sa già che non andrà.|s i k|.6|d:Domani vengo ad aiutarti.;p:non ci penso nemmeno
Lo dice solo a sé, davanti allo specchio.|d a|.5|d:Da domani smetto.;solo:1;o:specchio
Dice che domani piove.|m i a|.03|d:Domani pioverà.;p:guarda che nuvole
Il futuro c’è, l’impegno c’è, ma l’altro non lo vuole affatto.|a|.2|d:Domani vengo e ti spacco tutto.;p:lo faccio davvero;b:paura
Qualcuno lo minaccia finché non lo dice.|l i|.35|d:Va bene, domani vengo.;p:non ho scelta;b:rabbia
Promette una cosa che nessuno può fare.|q k|.5|d:Ti porto la luna.;p:le darei tutto;o:luna
Lo dice a un neonato, che non capisce.|a|.7|d:Ci sarò sempre.;p:sempre;b:neonato
Lo dice davanti a una tomba.|a|.7|d:Finirò il tuo libro.;p:lo finirò;b:tomba
Non parla: gli stringe la mano e fa sì con la testa.|w|.8|p:domani ci sarò;o:mano
È una battuta in uno spettacolo.|s i m k|.08|d:Tornerò, lo giuro!;p:adesso esco a sinistra;o:sipario
Lo dice ridendo, e ridono tutti e due.|s i k|.12|d:Sì, sì, domani scalo l’Everest!;p:ah ah;b:ride;ar:1
Dice «forse».|i|.08|d:Forse domani vengo.;p:vediamo
Parla di ieri.|f i|.02|d:Ieri sono venuto.;p:ero lì
Il giorno dopo non se ne ricorda più.|k i|.85|d:Domani vengo ad aiutarti.;p:e ci andrò;n:Il giorno dopo: vuoto
Lo ripete un pappagallo.|s i l k m|.02|d:Domani vengo!;o:pappagallo;solo:1
Lo dice in una lingua che l’altro non conosce.|a|.6|d:明天我来帮你。;p:e ci andrò;b:dubbio
Promette per conto di un altro, che non ne sa niente.|m|.3|d:Domani viene mio fratello.;p:glielo dirò
Lo firma davanti a un notaio.||.7|d:Firmo qui.;p:mi impegno;o:foglio
Lo dice dormendo.|s i l d|.04|d:Domani vengo...;solo:1;ad:1`),
  T('bugia', 'Una bugia', 'Per te è una bugia?', 'Qualcosa è una bugia quando', 'd:Il vaso? È stato il gatto.;p:l’ho rotto io', `f=quello che si fa credere è falso
c=chi parla sa che è falso
i=vuole ingannare
w=è detta a parole
a=l’altro ci casca
n=fa un danno a qualcuno
v=è rivolta a un altro
p=l’altro si aspetta la verità`, `
Lo crede davvero, e si sbaglia.|c i|.05|d:È stato il gatto.;p:l’avrà rotto lui
È convinto di dire il falso. Invece, senza saperlo, dice la verità.|f|.55|d:È stato il gatto.;p:non è vero, ma ci crederà;n:Era stato proprio il gatto
L’altro non ci crede nemmeno un momento.|a|.95|d:È stato il gatto.;p:l’ho rotto io;b:dubbio
Il regalo è orribile, ma non vuole ferire nessuno.|n|.9|d:Che bello, grazie!;p:è orrendo;b:ride
Fuori diluvia, e lo dice ridendo.|i a p n|.04|d:Che splendida giornata!;p:che tempo;ar:1;b:ride
Lo scrive in un romanzo.|i p n a|.04|d:Un drago viveva a Roma...;p:capitolo due;o:libro
Non dice niente, e lascia che l’altro creda una cosa falsa.|w|.5|p:pensa che sia stato il gatto
Dice solo cose vere, scelte in modo che l’altro capisca male.|c|.5|d:Il gatto era lì, accanto al vaso.;p:non dico che c’ero anch’io
Lo racconta a sé finché non se ne convince.|v p|.45|d:Non è colpa mia.;p:o forse sì;solo:1;o:specchio
Fa sparire una moneta davanti a chi ha pagato per vederlo.|p n w|.1|p:è nell’altra mano;o:moneta;b:stupore
A carte, punta tutto con niente in mano.|p w|.3|p:non ho niente;o:carte;b:dubbio
Lascia una valigia in vista, perché tutti credano che parta.|w|.45|p:crederanno che parto;o:valigia
Un assassino chiede dov’è il suo amico, che è nascosto in casa.|n|.85|d:È uscito da un’ora.;p:è di sopra;b:rabbia
Non sa se è vero, ma lo racconta come una cosa certa.|c|.35|d:Hanno litigato, è sicuro.;p:chi lo sa
L’orologio è fermo e segna l’ora sbagliata.|c i w|.01|o:orologio;solo:1
Ha tre anni, il viso pieno di cioccolata, e dice di no.|a n|.75|gi:1;d:Io no.;p:buona la torta;o:torta;b:ride
Una pubblicità dice che è il caffè più buono del mondo.|p n a|.4|d:Il più buono del mondo!;p:uno come tanti;o:tazza
Al telefono dice che è già per strada. È ancora a letto.|n|.92|d:Sono già per strada.;p:ora mi alzo;ad:1`),
  T('dono', 'Un dono', 'Per te è un dono?', 'Qualcosa è un dono quando', 'd:È per te.;o:pacco', `l=è dato liberamente
n=chi dà non vuole niente in cambio
p=chi dà ci rimette qualcosa
r=chi riceve lo accetta
c=chi riceve sa da chi viene
s=è per una persona precisa
v=piace a chi lo riceve
o=è una cosa che si tocca
m=era di chi lo dà`, `
Non si saprà mai chi l’ha mandato.|c|.9|o:pacco;solo:b
È un pomeriggio passato insieme.|o|.85|d:Oggi sto con te.;b:ride
L’altro non lo vuole e lo restituisce.|r v|.7|d:È per te.;o:pacco;b:rabbia
Tutti in ufficio sono obbligati a farne uno.|l|.4|d:È per te.;p:toccava farlo;o:pacco
Chi lo fa spera in un favore.|n|.35|d:È per te.;p:poi mi assume;o:pacco
A Natale se ne scambiano due, di pari valore.|n p|.7|d:Uno a te, uno a me.;o:pacco;b:ride
L’ha rubato la sera prima.|m p|.4|d:È per te.;p:nessuno mi ha visto;o:pacco
L’ha perso per strada, e l’altro l’ha trovato.|l s c|.03|p:dove l’avrò messo?;o:moneta;b:stupore
È sangue, dato in ospedale a chi ne avrà bisogno.|c s|.85|p:servirà a qualcuno;o:goccia
Lo butterebbe comunque: a casa occupa solo posto.|p|.5|d:Lo vuoi tu?;p:un ingombro in meno;o:pacco
È bruttissimo.|v|.88|d:È per te.;p:l’ho scelto con cura;o:quadro;b:dubbio
Arriva dopo la morte di chi l’ha lasciato.|p|.5|o:pacco;solo:b;n:Lasciato in un testamento
È un campione gratis, dato a chi passa.|n s p|.12|d:Provi, è gratis!;p:poi lo compra;o:pacco
È un sorriso, a chi ne ha bisogno.|o p|.55|b:ride;ar:1
Lo Stato lo chiede, e lui paga.|l s v|.02|p:anche quest’anno;o:moneta;b:neutro
L’altro gli doveva dei soldi. «Lascia stare», gli dice.|o|.6|d:Lascia stare, siamo pari.;b:stupore
Prestato, da ridare entro un mese.|p n|.03|d:Me lo ridai a marzo.;o:libro
Lo compra per sé.|s|.4|p:me lo merito;solo:1;o:pacco
È un segreto, che non aveva mai detto a nessuno.|o|.6|d:Non l’ho mai detto a nessuno.;b:stupore`),
  T('ricordo', 'Un ricordo', 'Per te è un ricordo?', 'Qualcosa è un ricordo quando', 'p:quel giorno al mare;o:mare;solo:1', `a=è successo davvero
i=c’eri tu
p=sai che è passato
v=lo vedi con la mente
c=è andata proprio così
s=ci credi
n=viene da quella volta, non da un racconto
e=è una scena, non una notizia`, `
Il mare c’era. Ma l’ombrellone era blu, e tu lo ricordi rosso.|c|.93|p:l’ombrellone rosso;o:mare;solo:1
Ne sei certo, ma non è mai successo.|a c n i|.4|p:quel giorno al mare;o:mare;solo:1;n:Quell’estate non ci andaste
Avevi un anno. L’hai sentito raccontare tante volte che ora lo vedi.|n|.4|p:avevo un anno;o:mare;solo:1
Sai la data di una battaglia.|i v e n|.25|p:1815, Waterloo;o:libro;solo:1
Sai andare in bicicletta.|v p e|.3|p:si pedala e basta;o:ruota;solo:1
Ti torna in mente un sogno di stanotte.|a|.55|p:volavo sul mare;o:mare;solo:1
Immagini le vacanze dell’anno prossimo.|a p c n|.02|p:l’anno prossimo;o:mare;solo:1
Sei qui per la prima volta, e ti sembra di conoscere già tutto.|a p n c|.1|p:questo posto l’ho già visto;solo:1;ar:0
Non sai dire se è successo o se l’hai sognato.|s|.5|p:era vero?;o:mare;solo:1
Un profumo, e di colpo sei triste. Non vedi niente.|v e|.55|p:...;o:fiore;solo:1
Una telecamera ha registrato tutto.|i v s p|.05|o:camera;solo:1
Una persona molto anziana crede di essere ancora là, a vent’anni.|p|.4|d:Mamma, esco!;p:è estate;solo:1;ve:1
Lo leggi nel diario di un altro.|i n v|.03|p:«Oggi siamo andati al mare»;o:libro;solo:1
Non ci pensavi da trent’anni. Torna per una canzone.||.95|p:quella sera;o:nota;solo:1
Ti resta solo un colore: arancione.|e c|.65|p:arancione;solo:1
Guardi una tua foto dell’asilo, e non ti dice niente.|v n s e|.1|p:sarò io?;o:quadro;solo:1
Ricordi di averlo ricordato, ma la scena è svanita.|v e|.45|p:c’era qualcosa, al mare;solo:1
Sai che quel giorno c’eri, perché te l’hanno detto.|v n e|.15|p:dicono che c’ero;solo:1`),
  T('gioco', 'Un gioco', 'Per te è un gioco?', 'Qualcosa è un gioco quando', 'o:carte;b:ride;ar:1;d:Tocca a te!', `r=ha delle regole
v=si può vincere
c=si è almeno in due
d=ci si diverte
l=si può smettere quando si vuole
f=non serve ad altro
i=chi lo fa sa che è un gioco
z=finisce`, `
Una persona sola, con un mazzo di carte.|c|.97|o:carte;solo:1
Un bambino tira la palla contro un muro, e la riprende.|r v c z|.7|o:palla;solo:1;gi:1
Una bambina fa parlare due bambole.|r v c z|.85|d:Buongiorno signora!;p:lei fa la dottoressa;solo:1;gi:1
È una partita di campionato, e i giocatori sono pagati.|f l|.8|o:palla;p:se vinco mi rinnovano;b:rabbia
Uno dei due non vorrebbe, ma lo costringono.|l d|.5|o:carte;p:fatemi andare via
Due computer giocano a scacchi, da soli, di notte.|d i l|.45|o:pedone;solo:2
Due gattini si rincorrono e si mordono piano.|r v i z|.7|o:gatti;solo:2
È una guerra vera.|d l f i|.01|o:spade;b:rabbia
Girano in tondo cantando, e alla fine tutti giù per terra.|v|.9|gi:1;d:Giro giro tondo!;ar:1;b:ride
Nella pistola c’è un colpo solo. Si gira il tamburo.|d l|.2|o:pistola;b:paura
Compra azioni in borsa e spera che salgano.|f i c|.12|p:sali, sali;o:moneta;solo:1
Chi vince è già deciso prima di cominciare.|v|.4|o:carte;p:tanto vince lui
È noiosissima, e nessuno vede l’ora che finisca.|d|.9|o:carte;p:che barba;b:neutro
Ogni tanto qualcuno cambia le regole, e nessuno protesta.|r v|.7|d:Ora vale doppio!;ar:1;b:ride;o:palla
Non finisce mai: si va sempre avanti.|z v c|.9|o:schermo;solo:1
È un esame, a punti, con una classifica.|d l f i|.02|o:foglio;p:mi manca un punto
Ballano.|r v i|.1|ar:1;b:ride;o:nota
Fa le pulizie contando quanto ci mette, per battere il record di ieri.|f c|.5|p:nove minuti!;solo:1;o:orologio
Uno racconta un indovinello, l’altro ci pensa.|z|.75|d:Che cos’è che sale e non scende?;p:gli anni;b:dubbio`),
];
export const TEMA = Object.fromEntries(TEMI.map(t => [t.id, t]));
