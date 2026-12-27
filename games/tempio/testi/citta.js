// Atto terzo: Ashkera.
export default `
## bazar.entra
_: Ashkera, venerdì. Torri di terra ocra, tende turchesi, e in mezzo alla piazza un canale largo come una strada, senza una goccia.
amina: Quello è il canale del Luma. Asciutto da sessant'anni, e lo spazzano ancora.
Cerchiamo una coppa per misurare l'acqua, con una mappa.
amina: La tavoletta dice coppa e dice strada. Che la mappa stia nella coppa è una tua idea.
È l'unica che ho. E vorrei sapere che cosa ha promesso Rusk, e a chi.
## bottega.entra
samir: Entrate, entrate! Tutto battuto a mano, tranne i prezzi, che sono fissi. Quasi.
mott: Io cerco una coppa sacra. Sacra, capisce? Dorata, integra, di fattura reale.
samir: Reale costa di più.
## cortile.entra
_: Dietro una porta azzurra, silenzio e acqua. Una coppa di rame galleggia in una vasca, si riempie da un forellino, affonda. Una donna anziana la tira su e mette un sassolino in una giara.
zohra: Un turno. Chi siete, e perché state in piedi?
## albergo.entra
faruk: Benvenuti al Miramonte! Il monte si vede dal tetto, se qualcuno sposta le lenzuola.
strand: Fate piano. Sto leggendo una mappa.

## amina3.ciao
amina: Che c'è?
--
amina: Dimmi, che qui il sole gira.
## amina3.coppa
> Come si prende una coppa promessa a qualcun altro?
amina: Dimostrando a Mott che non è quella che vuole. O facendoci un amico in famiglia. O aspettando che Lund venga a prenderla, e correndo più di lui.
Tu quale preferisci?
amina: Quella che non finisce in un canale.
## amina3.rusk
> Dove sarà Rusk?
amina: Dove c'è un ventilatore. Uno così scrive telegrammi, e chi scrive telegrammi lascia tracce sulla carta assorbente.
## amina3.buco
> A che cosa serve una coppa bucata?
amina: A misurare il tempo. La posi sull'acqua, si riempie da sotto, affonda. Un affondamento, un turno. Nel mio lavoro il buco è la parte più importante.
Quindi non è rotta.
amina: È la sola cosa intera di quella bottega. Per vedere come lavora ci vuole una vasca.
## amina3.piombi
> Mi presti i piombi del tuo filo?
amina: Per appesantire l'airone di Samir? Rusk pesa tutto. Ci vorranno tutti e quattro, dentro il collo.
amina: Li rivoglio.
[+piombi !pesa]
## amina3.via
>* Muoviamoci.
amina: Prima l'ombra, poi il resto.

## nadir.ciao
nadir: Zucche! Tre zucche al prezzo di due! Prima erano sei al prezzo di due, ma prima c'era l'acqua.
--
nadir: Ancora senza zucche? Mi preoccupa.
## nadir.acqua
> Che cosa è successo all'acqua?
nadir: Il mio turno si è accorciato. Da quando il signor Rusk è venuto qui la prima volta, venti giorni fa, ricevo cinque coppe, e me ne spettano di più. Quante, sta scritto sulla pietra. Io so le zucche, non i segni.
E chi conta?
nadir: Di giorno Zohra, che è giusta come una riga. Di notte un ragazzo. E quel ragazzo ha le scarpe nuove.
[!nadir_sai]
## nadir.samir
> Conosce Samir?
nadir: Il calderaio? È mio cognato. Mia sorella dice che venderebbe anche il gatto, ma se qualcuno mi rende il turno, lui a quel qualcuno regala la bottega. Lo ha detto a cena. C'erano testimoni.
[!sai_cognato]
## nadir.airone
> Crede all'usanza dell'airone?
nadir: Mia nonna diceva: chi tiene l'airone tiene l'acqua. Mia nonna diceva anche: bada a come lo tiene. Nessuno chiede mai la seconda parte.
## nadir.grazie
> Come va il turno?
nadir: Sette coppe, stanotte! Le zucche non se l'aspettavano.
## nadir.via
>* Niente zucche, grazie.
nadir: Ripasserà. Ripassano tutti.
## lund3.ciao
lund: Ottantuno gradini dalla stazione. Il professor Mott ha trovato una coppa. La ritiro alle undici.
--
lund: Le undici meno sette.
## lund3.coppa
> La coppa di Samir la prendiamo noi.
lund: È prenotata. Un sasso sul banco indica una prenotazione. L'ho messo io.
amina: Il sasso è suo. La coppa no.
lund: Allora anticipo il ritiro.
[suono:passo]
_: Lund entra da Samir, posa delle monete contate, esce con la coppa sotto il braccio e si mette a correre. Corre molto ordinato.
samir: Non era ancora in vendita! Fermatelo!
[+corsa]
## lund3.treno
> Ci avete sganciato la carrozza.
lund: Era in coda. Le cose in coda si staccano. Mi fa piacere che siate arrivati, avrei dovuto correggere il conto.
## lund3.via
>* Buona giornata.
lund: È cominciata alle sei e undici.
## corsa.menu
_: Vicolo dei tintori. Lund ha svoltato qui e non si vede più.
--
_: Di nuovo dai tintori. Le tracce sono ancora fresche.
## corsa.impronte
> Le impronte rosse, a destra.
_: Ha pestato una pozza di tintura. Le impronte sono tutte alla stessa distanza.
Un metro esatto. È lui.
## corsa.gatto
> A sinistra, dove dorme il gatto.
_: Il gatto apre un occhio. Di qui non è passato nessuno da stamattina.
amina: Se fosse passato di corsa, il gatto non dormirebbe. Torniamo ai tintori.
## corsa.scale
> Su per le scale.
_: Le scale finiscono su una terrazza piena di lenzuola. E di una signora che vuole sapere chi siamo.
amina: Scusi! Ettore, guarda per terra, la prossima volta.
## corsa.due
_: Il cortile dei tappeti. Non c'è vento. Quaranta tappeti stanno fermi e uno dondola.
## corsa.dondola
> Dietro il tappeto che dondola.
_: Dietro c'è una porticina, e dietro la porticina un uomo magro che corre.
lund: Centonove! Centodieci!
## corsa.grande
> Dietro il tappeto più grande.
_: Dietro il tappeto più grande c'è il muro più grande.
amina: Era quello che si muoveva! Rifacciamo il giro.
## corsa.porta
> Verso la porta della città.
_: Alla porta c'è solo un guardiano che gioca a dama da solo, e perde.
amina: Troppo presto. Rifacciamo il giro.
## corsa.tre
_: In fondo il vicolo si apre sul canale. Di qua c'è fango fresco, dove hanno rovesciato una botte. Di là c'è un ponticello pulito.
## corsa.ponticello
> Aspettiamolo al ponticello.
_: Lund arriva, guarda il fango, guarda le sue scarpe. Sceglie il ponticello.
Buongiorno.
lund: Avevo calcolato che sareste passati dal fango.
Lei ci sarebbe passato?
lund: No.
_: Posa la coppa sul parapetto. Riconta le monete che gli restituiamo.
[-corsa +coppa !coppa_presa !m3_azi]
## corsa.fango
> Tagliamo per il fango.
_: Il fango ci accoglie fino al ginocchio. Quando ne usciamo, Lund è lontano e pulito.
amina: Lui il fango lo evita. Dovevamo aspettarlo dall'altra parte. Da capo.

## samir.ciao
samir: Comandi! Vassoi, lampade, teiere. Le teiere a volte tengono anche l'acqua.
--
samir: Guardi con calma. Il rame ha pazienza.
## samir.coppa
> Quella coppa col buco è in vendita?
samir: Era uno scarto. Poi stamattina è entrato il signore dei libri, l'ha indicata da lontano e me l'ha prenotata. Non l'ha nemmeno girata.
Non sa che è bucata?
samir: Io ho detto «viene da molto lontano». Il buco non me l'ha chiesto.
[!coppa_vista]
## samir.registro
> Tiene un registro di quello che compra?
samir: È lì, sul banco. Tutto scritto, peso, misura, difetti. Sono un ladro onesto, dice mia moglie. Se le serve una pagina la prenda, la ricopio.
[!sai_registro]
## samir.nadir
> Suo cognato Nadir ha di nuovo il suo turno.
samir: Sette coppe? Zohra ha detto sette? Allora stasera a cena si parla d'altro!
samir: La coppa è vostra. Al signore dei libri dirò che è volata. Tanto lui scrive tutto.
[+coppa !coppa_presa !m3_com]
## samir.airone
> Saprebbe fare un airone d'oro?
samir: D'oro no. D'ottone lucido sì, e a tre passi nessuno piange. Mi servirebbe un disegno, però, che i miei hanno tutti la faccia da papera.
[!sai_copia]
## samir.fa
samir: Oh, questo è un disegno! La testa così, le ali strette. E vuoto dentro, che costa meno.
[suono:martello pausa suono:martello]
_: Samir batte per un'ora. Amina gli corregge una saldatura, lui le corregge la correzione.
samir: Ecco. Galleggia, anche. Tutto quello che faccio vuoto galleggia, è un mio difetto.
[+copia !copia_fatta]
## samir.fatto
samir: Un altro? Uno basta, professore. Con due la gente comincia a farsi domande.
## samir.via
>* Torno dopo.
samir: Dopo è già quasi adesso!
## mott3.ciao
mott: Lei è Landi. Ho recensito il suo articolo sui magazzini. L'ho trovato breve.
--
mott: Sono occupato a trovare una cosa.
## mott3.coppa
> Che coppa sta cercando?
mott: La Coppa della Regina delle Rane. Dorata, intatta. Nella tavoletta è scritto con assoluta chiarezza. Quasi.
E sarebbe quella sullo scaffale?
mott: Naturalmente. L'ho riconosciuta dall'aura.
[!mott_vuole]
## mott3.rane
> È sicuro delle rane?
mott: Ho una rana in ogni riga.
Quella è l'airone visto da davanti.
mott: Teoria interessante. La smentirò.
## mott3.rusk
> Come si trova con Rusk?
mott: Paga le note a piè di pagina. Lei sa quanto è raro.
## mott3.via
>* La lascio alla sua coppa.
mott: Regale coppa.
## mott3.inventario
mott: Che cos'è? Un inventario? Dia qua. «Coppa vecchia, forata, scarto». Forata?
Quella sullo scaffale. La giri.
mott: Un buco! In un oggetto regale! Mi volevano vendere un colino!
Riga sotto. «Coppa dorata, intatta. Venduta a un forestiero, albergo del porto.»
mott: Ashkera non ha un porto.
Ha un albergo che si chiama così. È a tre ore di cammello.
mott: Un cammello! Presto!
[-inventario +mott_via]
samir: È vero. L'albergo del porto. Il padrone soffre di nostalgia.
samir: Allora questa la prenda lei, professore. Per uno scarto, un prezzo da scarto.
[+coppa !coppa_presa !m3_ing]
amina: Hai usato la verità. È quasi scorretto.

## zohra.ciao
zohra: Parlate fra un sassolino e l'altro.
--
zohra: Sedetevi. Ne manca mezzo.
## zohra.usanza
> Il Consiglio firmerà davvero a chi porta l'airone?
zohra: L'usanza dice: chi tiene l'airone tiene l'acqua. L'ho giurata a vent'anni. Se quell'uomo entra con l'airone in mano, io firmo, e poi piango.
E se l'usanza dicesse altro?
zohra: È scritta su una pietra che nessuno sa più leggere. Portatemi le parole intere, davanti a testimoni, e il Consiglio seguirà le parole.
[!zohra_sai]
## zohra.misura
> Come funziona la coppa?
zohra: L'acqua entra dal foro. Quando è piena, affonda, e io metto un sassolino. Un sassolino, una coppa, per tutti uguale. Il re pagava la multa come gli altri.
## zohra.mappa
> Esiste una coppa con dentro una mappa?
zohra: Mia madre ne parlava. La coppa dei custodi. Diceva: guardala mentre beve, non quando è sazia.
[!sai_beve]
## zohra.nadir
> A Nadir manca dell'acqua.
zohra: Di giorno conto io. Di notte conta un ragazzo. Che cosa dice la pietra? Quante coppe spettano a Nadir?
## nadir.cinque
> Cinque.
zohra: Cinque sono i sassolini che ha ricevuto. Vi ho chiesto quello che gli spetta. Leggete la pietra.
## nadir.sette
> Sette.
zohra: Sulla pietra ci sono due barre e una goccia.
Una barra vale tre. Tre, e tre, e uno.
_: Zohra conta i sassolini nella giara. Li riconta. Poi si alza, e si capisce che non lo fa spesso.
zohra: Cinque. Due coppe a notte, da venti giorni. Il ragazzo mi porterà le sue scarpe nuove, e il nome di chi le ha pagate.
zohra: Nadir riavrà il suo turno stasera. E voi avete letto un segno che non leggeva più nessuno.
[!turno_ok]
## nadir.tre
> Tre.
zohra: Tre segni non sono tre coppe. Fareste morire di sete un geranio.
## nadir.aspetta
>* Torno quando ho letto la pietra.
zohra: La pietra vi aspetta. È brava in questo.
## zohra.canale
> Perché spazzate un canale asciutto?
zohra: Perché quando l'acqua torna deve trovare pulito.
## zohra.via
>* Grazie, maestra.
zohra: Sssh. Affonda.
## idris0.ciao
idris: Io con l'acqua non c'entro. Vengo per l'ombra. Mi occupo del sole.
--
idris: Il sole si è spostato di due dita, da quando mi parla.
## idris0.sole
> In che senso si occupa del sole?
idris: Tengo il vecchio osservatorio, fuori le mura. Un muro con tre fori. Il sole ci passa e dice ai contadini che stagione è. Adesso glielo dice la radio, e seminano tardi.
## idris0.via
>* Buona ombra.
idris: Ancora per un'ora.

## faruk.ciao
faruk: Camera con vista? Senza vista? Abbiamo anche una vista senza camera.
--
faruk: Eccomi, eccomi. Sono l'unico portiere, faccio anche la fila.
## faruk.scrivania
> Possiamo usare la scrivania?
faruk: È per i clienti, signore. Il signor Rusk ci scrive dodici telegrammi al giorno. Consuma più inchiostro lui di un liceo.
[!sai_scrivania]
## faruk.camera
> Prendiamo due camere.
faruk: La tre e la quattro. La tre ha il letto, la quattro ha la finestra. Firmi qui, e l'albergo è suo fino a domani.
amina: Io prendo quella con il letto.
[!ospite]
## faruk.rusk
> Il signor Rusk è in albergo?
faruk: È uscito con quattro automobili. Ha lasciato una mancia calcolata al centesimo.
## faruk.zeno
> Chi è l'uomo che dorme sulla poltrona?
faruk: Il signor Zeno, aviatore. Non dorme, aspetta che gli restituiscano l'aereo. Gliel'ha preso il colonnello.
## faruk.via
>* Grazie, Faruk.
faruk: Il signore suoni. Il campanello è rotto, ma io capisco il gesto.
## strand3.ciao
strand: Turisti?
Archeologia.
strand: Turisti con la pala.
--
strand: Sono occupato.
## strand3.cotone
> È lei che compra il cotone di Rusk?
strand: Il mio governo ha pagato ottocentomila divise. In anticipo. Il signor Rusk è un uomo di parola.
Quando le consegna?
strand: Appena c'è l'acqua. Perché me lo chiede?
[!strand_sai]
## strand3.acqua
> Sa che quell'acqua è di qualcuno?
strand: L'acqua è di chi la usa. Questo è scritto in tutti i manuali.
Nei suoi.
strand: I miei sono quelli rilegati.
## strand3.via
>* La lascio alla mappa.
strand: Era una buona idea fin dall'inizio.
## zeno0.ciao
zeno: Non dormo. Sono in attesa a occhi chiusi.
--
zeno: Novità del mio aereo? No? Allora richiudo.
## zeno0.aereo
> Che cosa è successo al suo aereo?
zeno: Requisito. Volevano che portassi dinamite nella valle. Ho detto che la mia signora non trasporta roba che scoppia. Adesso è al campo, con un cuneo sotto la ruota e un armadio di uomo seduto accanto.
## zeno0.via
>* Buona attesa.
zeno: È la mia specialità.
## tamar0.ciao
tamar: Se comprate sale, è là. Se comprate consigli, bevete prima di aver sete.
--
tamar: Dite.
## tamar0.carovana
> Dove va la carovana?
tamar: Verso il Luma, per la via dei pozzi. Partiamo quando i carichi sono pari. Mio fratello li fa a occhio, e i cammelli camminano in tondo.
## tamar0.via
>* Buona strada.
tamar: La strada è sempre buona. Sono le gambe.

## coppa.no
samir: Piano, piano! È prenotata. C'è il sasso.
[!coppa_vista]
--
C'è il sasso di Lund. Con le mani non la ottengo, con la testa forse.
## registro.presto
samir: Prima si chiede, poi si sfoglia. È un registro, non un giornale.
## registro.prendi
Pagina di marzo. «Coppa vecchia, forata, scarto.» Riga sotto: «Coppa dorata, intatta. Venduta a un forestiero, albergo del porto.»
amina: Due coppe. Quella di Mott è la seconda.
E non lo sa.
[+inventario !sai_registro]
--
La pagina che mi interessa ce l'ho già.
## coppa.cisterna
Posiamola sull'acqua. Zohra permette?
zohra: Quella coppa? Dove... Sì. Permetto. Guardatela mentre beve.
_: L'acqua sale dal foro. Dentro c'è un rilievo, colline e solchi, che a coppa vuota sembravano ammaccature. Tre tacche sul bordo: sole, foglia, onda.
amina: L'acqua riempie i solchi. Sta disegnando. Dimmi tu quando fermarla.
--
Di nuovo sull'acqua. A quale tacca la fermiamo?
## affonda.sole
> Alla tacca del sole.
_: Un filo d'acqua fra le colline. È un fiume, ma potrebbero essere cento fiumi.
amina: Troppo presto. Lasciala bere ancora.
## affonda.foglia
> Alla tacca della foglia.
_: Il filo diventa un fiume, il fiume un lago. In mezzo al lago resta asciutta un'isola, grande come un'unghia, a forma di airone.
La valle del Luma. Il lago, e il tempio sulla riva.
amina: «Alla semina si vede la strada.» Una carta che funziona solo se sai fermarti.
[!strada_]
zohra: Mia madre aveva ragione. Glielo dirò domani, le porto i fiori.
## affonda.onda
> Alla tacca dell'onda.
_: L'acqua copre colline, fiume, isola. Resta una coppa piena, che affonda.
amina: E questa è la piena. Bello, ma non ci si orienta. Rifacciamo.
## affonda.via
>* Tiriamola fuori.
La asciugo con la manica. Zohra guarda la manica.
## coppa.fontana
La fontana spruzza. Qui dentro la coppa balla, non misura. Ci vuole una vasca ferma.
## scrivania.no
faruk: Signore! La scrivania è per i clienti. Regola della casa, e mia.
[!sai_scrivania]
## assorbente.prendi
Penna, calamaio, busta. E sotto tutto la carta assorbente, piena di scritte di Rusk alla rovescia.
[+assorbente]
--
La carta assorbente l'ho presa. Restano una penna e una mosca.
## assorbente.specchio
_: Allo specchio le righe tornano dritte.
«Alla Banca del Delta. Incassato anticipo di Strand. Primo raccolto non prima di tre anni. Tacere a Strand.»
amina: Ha venduto cotone che non ha.
«Dorn: a consegna avvenuta, licenziare senza saldo. Ha firmato senza leggere pagina quattro.»
amina: C'è sempre una pagina quattro. Copialo tutto, bene.
[-assorbente +telegramma !contratto]
## specchio.pettina
Ho della sabbia fra i capelli. Più di stamattina.
--
Quello sono io, con la sabbia.
## fontana.bevi
Fresca. La fontana dei viandanti è l'unica che non hanno mai chiuso.
--
Bevo prima di aver sete. Me l'ha insegnato qualcuno.
## canale.scendi
Scendo. Pietre pulite, giunti perfetti. Una lucertola mi guarda come si guarda un turista.
--
Non c'è acqua nemmeno oggi. La lucertola sì.
## giara.conta
[!giara_vista]
Nella giara di Nadir ci sono i sassolini di stanotte. Uno, due, tre, quattro, cinque.
--
Cinque. Non sono aumentati.
## vista.turni
[!turno]
Ogni famiglia ha il suo segno e la sua misura. La zucca è Nadir: due barre e una goccia.
amina: Il grano è a occidente, tre barre. Il melograno, una goccia. Un albero solo, un turno piccolo. Mi piace.
--
La zucca: due barre e una goccia.

## porta.presto
amina: Non ancora. Ci serve sapere dove andiamo, e che cosa ha in mente Rusk.
E la coppa?
amina: E la coppa. Che sa dove andiamo.
## porta.mappa
amina: Il telegramma lo abbiamo. Manca la strada. Quella coppa va vista sull'acqua.
## porta.telegramma
amina: La strada la sappiamo. Ma se arriviamo laggiù senza prove, sarà la nostra parola contro il suo portafogli. Cerchiamo le sue carte in albergo.
## strade.apre
_: Porta della città. Le quattro automobili di Rusk hanno già lasciato una nuvola a sud.
amina: Loro fanno il giro lungo, sulla pista. Noi abbiamo tre modi per arrivare prima.
amina: C'è una galleria antica che comincia sotto l'osservatorio di Idris. C'è la carovana di Tamar. E c'è un aereo, se lo rubiamo a chi l'ha rubato.
--
amina: Galleria, carovana o aereo?
## strade.ing
amina: Io dico la galleria. Finora abbiamo aperto tutto con la testa.
## strade.com
amina: Io dico la carovana. Finora ci ha aiutati la gente, e non mi sembra un caso.
## strade.azi
amina: Io dico l'aereo. Tanto finora non abbiamo camminato una volta sola.
## strada.ing
> La galleria sotto l'osservatorio.
amina: Mille anni di ingegneria idraulica. Me lo sognavo da piccola.
Io sognavo il gelato.
[+via_ing atto:4 vai:osservatorio]
## strada.com
> La carovana di Tamar.
amina: Cinque giorni di cammello. Prenditi un cuscino.
[+via_com atto:4 vai:carovana]
## strada.azi
> L'aereo di Zeno.
amina: Ho visto come ripara le ali. Usa lo stesso filo con cui si cuce i calzini.
[+via_azi atto:4 vai:aerodromo]
## strada.aspetta
>* Non ancora.
amina: Come vuoi. Il sole e Rusk vanno avanti lo stesso.
`;
