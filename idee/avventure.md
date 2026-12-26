# Punta e tocca

Famiglia nuova `avventura` («Punta e tocca»), ordini da 1850. Giochi interi, non prove. Amati da chi gioca: Monkey Island, Day of the Tentacle, King's Quest, Indiana Jones. Paura dichiarata: non ritrovare la stessa immersione, lo stesso mood, lo stesso divertimento. Il lavoro si misura su questo.

Da fare: 1850 L'esame dei ladri (qui sotto) · 1853 Quarto di questo nome · 1851, 1852, 1854, 1855 e la paura in `coda.md`, con premesse classiche. Le ambientazioni A–V sono rifiutate.

## Regole di tutte le avventure
- **Mai bloccarsi per sempre**: nessuna mossa toglie la possibilità di finire. Lo dimostra una prova automatica che esplora gli stati.
- **Ogni enigma ha una logica che si capisce prima di risolverlo**: almeno due indizi in due posti diversi. Risolto, deve sembrare ovvio e divertente. Mai provare tutto con tutto.
- **Sempre tre o quattro cose aperte insieme**, così chi è fermo su una va avanti con un'altra.
- **Il mondo risponde.** Vietato «non funziona». Ogni cosa si guarda, e la seconda volta dice altro. Ogni oggetto usato su una persona ha una risposta scritta apposta; sulle cose, risposte per tipo, tante e varie.
- **Umorismo asciutto**: nessuno sa di essere in una commedia. Le persone vogliono qualcosa sul serio e hanno un modo di parlare loro. Vietati: battute che ammiccano a chi gioca, riferimenti alla cultura pop, elenchi di tre con l'ultimo assurdo, «ho un brutto presentimento», nomi buffi, spiegare la battuta. Una battuta che non serve si taglia.
- Il protagonista ha voce propria: commenta poco e bene. Dialoghi con scelte che fanno venire voglia di provarle tutte.
- **Musica: sì** (eccezione decisa per le avventure), temi originali suonati dal telefono con `AudioContext`, uno per luogo con la stessa famiglia di strumenti, che si trasformano passando da un luogo all'altro; interruttore nelle opzioni. Rumori d'ambiente ovunque.
- Si gioca con un dito, in verticale e in orizzontale. Aiuto facoltativo a gradini, dentro il mondo (una persona a cui chiedere).
- Cinque lingue (`js/lingue.js`), battute riscritte e non tradotte. Prima si approva l'italiano, poi si fanno le altre.

# 1850. L'esame dei ladri

**Premessa.** Ormeza, città di mare fantastica, fra vele e lanterne (circa Settecento, nessun paese vero). Milo Tarr, diciannove anni, figlio di un fabbro di serrature, vuole entrare nella gilda dei ladri. L'esame è lo stesso da duecento anni: rubare in una notte la campana del porto, il ritratto dell'ammiraglio e l'oca del giudice. I proprietari lo sanno e hanno la loro opinione sui candidati. Milo a rubare è negato: ha una faccia onesta e mani di legno. Però sa convincere la gente. È l'unica cosa che fa in tutto il gioco, e la fa sempre meglio.

## Persone
- **Milo Tarr**: ottimista, educato, testardo. Non si arrende e non si offende. Alto, magro, giacca troppo grande del padre.
- **Ottoline Brask**, maestra della gilda, settanta. Calma assoluta. Le manca un dito e nessuno osa chiedere; lei lo racconta ogni volta in modo diverso.
- **Perpetua Vane**, l'altra candidata, bravissima, impaziente. Ruba cose a Milo mentre gli parla e gliele rende, per tenersi in esercizio. Diventa alleata.
- **Nestor Quill**, campanaro. Vuole solo dormire.
- **Hesper Lowe**, vedova dell'ammiraglio. Allegra da quando è vedova. Del ritratto si libererebbe volentieri.
- **Giudice Amadeus Crane**. Insonne, applica la legge alla lettera anche a sé stesso.
- **Clotilde**, l'oca. Attacca chi si muove di soppiatto. Chi cammina normale non le interessa. Poi segue Milo per tutto il gioco.
- **Capitano Grole**, della guardia. Vanitoso, non arresta nessuno da undici anni, ne soffre.
- **Ismene**, banco dei pegni. Sa il prezzo di tutto e lo dice.
- **Barnaby**, pittore di insegne; è convinto di essere un ritrattista.
- **Tarr padre**, serrature. Il migliore della costa. Il mestiere del figlio lo addolora per ragioni professionali.
- **Lord Aldous Finch**, sta per diventare governatore. Gentile, generoso, ricorda i nomi di tutti. È lui.

## Atto primo: la notte dell'esame (non lineare)
Luoghi: taverna «Il gancio dritto» (con la gilda nel retro), molo, torre della campana, casa Lowe, giardino del giudice, vicolo del banco dei pegni, posto di guardia, bottega Tarr. Nessun tempo che scade: l'alba arriva quando hai le tre cose.

**La campana.** È incatenata, e Quill la ricompra ogni volta da Ismene per tre monete. Non si spezza la catena: si convince Quill che quella appesa è una copia, così la fa portare via lui. Prove da trovare: (1) la canzone dei marinai in taverna dice che la campana si crepò nella tempesta grande, e «canta rauca»; (2) quella appesa suona limpida, e Milo può farla suonare; (3) nel registro di Ismene (si legge solo impegnando qualcosa: i grimaldelli di Milo, che tanto non sa usare) trent'anni fa una campana fu ricomprata senza che nessuno l'avesse portata: è entrata una campana nuova. Il dialogo si vince portando le tre prove nell'ordine giusto alle obiezioni di Quill. **È vero**: è davvero una copia (vedi finale).

**Il ritratto.** Perpetua l'ha già preso. La vedova è contenta e non denuncia: ma un furto non denunciato all'esame non vale. Serve un ritratto a cui lei tenga. Barnaby ne dipinge uno nuovo se ha: un cappello d'ammiraglio (in taverna fa da paralume; si scambia con un paralume vero), un azzurro decente (cozze del molo pestate nel mortaio di Ismene) e uno che posi. Posa Grole, a cui si fa credere che sia per l'albo dei capitani illustri. Hesper guarda il nuovo ritratto e ci si affeziona subito. Quando sparisce, strilla davvero e corre a denunciarlo a Grole, che arrossisce. (I due si sposano nel finale.)

**L'oca.** Chi entra di soppiatto viene beccato: tre tentativi diversi, tre fughe diverse, sempre più indegne. Indizio: il postino entra ed esce tranquillo; il giudice dice che «l'animale riconosce la cattiva coscienza dal passo». Milo entra dal cancello, saluta. Ma il giudice, alla finestra, non dorme mai. Allora l'oca si convoca come testimone: modulo di citazione (posto di guardia), nome completo dell'oca (sulla medaglietta), timbro del capitano (l'impronta nella mollica di pane, inchiostro di seppia). Il giudice legge due volte, trova il modulo regolare, e consegna l'oca con il suo parere contrario.

**Chiusura.** Alla gilda, con tre cose che gli sono state date tutte. Applausi incerti. Ottoline apre la camera del tesoro per la firma: vuota. Tutti sospettano di tutti. Di uno solo si è sicuri: gli fanno rubare un cucchiaio davanti a tutti, e non ci riesce. L'incarico è suo.

## Atto secondo: la città di giorno
Gli stessi luoghi alla luce, con altra gente e altro umore, più camera del tesoro, mercato e isolotto del faro. Tre strade aperte insieme:
1. **Come.** Il pavimento della camera scatta se cambia il peso. Al posto del forziere ci sono sacchi di sabbia nera: viene solo dall'isolotto del faro. Per la barca: il pescatore non la presta («me la rubano sempre»), vuole un uovo d'oca; Clotilde fa l'uovo solo se sente la campana delle sei, quella di casa sua; e la campana ora ce l'hai tu.
2. **Che cosa c'era.** Quattro vecchi maestri, uno alla volta, credono di essere i soli ad avere svuotato il tesoro negli anni. A ciascuno va fatto credere che gli altri non sappiano, usando ciò che ha detto quello di prima. Conclusione: il tesoro è vuoto da quarant'anni. Nel forziere c'era solo il **registro degli esami**: duecento anni di candidati, cioè mezza città rispettabile.
3. **Perché.** Le persone perbene si comportano in modo strano: il giudice dà torto a chi ha ragione, la vedova regala soldi, il capitano libera i carcerati. Hanno ricevuto lettere. Tre lettere a confronto: stessa mano, stessa carta filigranata del palazzo. Chi ha il registro ha in mano la città.
Sull'isolotto: la barca di Finch, la sabbia, e il guardiano del faro che ha visto e crede che sia stato un brindisi.

## Atto terzo: casa Finch
Ricevimento per la nomina. Entrare: non da invitato, ma come quello che consegna l'oca per il pranzo; Clotilde non è d'accordo. Dentro quattro stanze, ospiti da tenere impegnati facendoli parlare fra loro (chi con chi si capisce da ciò che si sa di loro). Lo studio ha una serratura di Tarr padre, la migliore che abbia mai fatto. Milo non la scassina: suo padre si chiude fuori da solo da trent'anni, e lascia sempre un modo; l'ha detto nell'atto primo, brontolando, ed è la ninna nanna che fischia: le tacche vanno al ritmo. Nel forziere il registro c'è, e c'è anche una campana crepata, tenuta come un trofeo. Entra Finch, cortese. Milo finisce in cella con Perpetua. Se ne esce senza forzare niente: convincendo Grole, che è un uomo innamorato con una lettera di ricatto in tasca.

## Atto quarto: la nomina in piazza
Finch non legge i nomi: sorride alle persone, e loro tacciono. Bisogna che parlino tutte prima. Cinque persone da convincere, nell'ordine giusto, perché ognuna ha paura del giudizio di un'altra. Poi il confronto fra Milo e Finch: lui insinua, Milo risponde con ciò che ha raccolto su ognuno; chi è già stato difeso si alza e difende. Quando mezza piazza ha confessato, il registro non vale più niente. Ultimo colpo: nel registro c'è anche Aldous Finch, bocciato trent'anni fa. Rubò la campana e non la restituì mai: per questo Quill ne ricomprò una nuova. Si suona quella crepata, e Quill, mezzo sordo, si volta: la riconosce.

**Finale.** Ottoline fa i conti: Milo non ha mai rubato niente, gli hanno dato tutto. Bocciato. Due finali a scelta (restare come colui che parla per conto della gilda, o salpare con Perpetua), più uno nascosto se in tutto il gioco si è notato che cosa Perpetua ha preso e non ha reso: Milo se l'è ripreso senza che lei se ne accorgesse. Un furto. Promosso.

## Misure
15–18 luoghi (otto anche in versione diurna), 16 persone, circa 30 enigmi, 25 oggetti, 900–1200 battute in italiano, 3–4 ore la prima volta. Aiuto: Ottoline e poi Perpetua, tre gradini per ogni enigma aperto.

# 1853. Quarto di questo nome

Voce approvata da chi gioca il 26 dicembre («Sì va bene»).

Chiesto da chi gioca: vampiro nel suo castello, con un paese sotto; epoca abbastanza moderna, la nobiltà pesa ma non comanda; fare davvero cose da vampiro con discrezione, mentre la gente dice brutte cose, alcune vere, alcune inventate, alcune esagerate; e affari, intrighi, questioni, rivalità. **Tono: come «Магам можно всё» dei Djačenko, né comico né serio e realistico.** Estratto gratuito di LitRes letto il 26 dicembre (prologo, capitolo primo, inizio del secondo).

## Il tono, letto nel testo
- Prima persona. Chi racconta è vanitoso, pigro, spiritoso, cortesissimo; si guarda essere meschino e lo dice. L'ironia è sua, mai dell'autore sopra di lui.
- Cortesia usata come lama: formule fisse a cui tutti credono poco, inchini, titoli detti con disprezzo. Il divertimento sta fra ciò che si dice e ciò che si sa.
- La magia è amministrazione: gradi, commissioni, quote arretrate, moduli. Nessuno se ne stupisce.
- Paragoni domestici e concreti, corpi un po' ridicoli, oggetti precisi. Frasi lunghe che finiscono con una cosa piccola.
- Sulle dicerie: ne corrono di enormi, e la verità, meno vistosa, nessuno la crederebbe.
- **Sotto è scuro davvero.** Una cosa terribile arriva a metà di una pagina leggera, raccontata con la stessa voce, senza musica e senza commento: per questo fa male. Il potere rende la gente cattiva un poco alla volta, anche chi racconta.
- Mai ammiccare, mai battuta per la battuta, mai morale.
- **Da non prendere:** gufi, araldica, quesiti da libro di scuola, il padre tornato, la statuetta, i maghi. Solo il tono.

## Prova di voce approvata
> Il sindaco si informò della mia salute. Risposi che era ottima, cosa che lo addolorò.
> In paese si dice che io dorma in una bara. È falso: ci ho provato nel 1740, e per una settimana non ho potuto girare il collo. Si dice anche che la figlia del mugnaio sia morta per causa mia. Questo è vero, ma lo dicono sottovoce, e dopo la bara; sicché non ci crede nessuno.

## Premessa
Drasna, valle di confine di un impero stanco e inventato, autunno 1901. Il conte Kasimir Morvany ha tre secoli e mezzo ed è, per l'anagrafe, il quarto di questo nome: ogni cinquant'anni muore, si piange con misura ed eredita da sé stesso. Gli restano il castello, il mulino, il bosco, il ponte, e un banco in chiesa dove nessuno l'ha mai visto. Vuole una cosa sola: essere lasciato in pace. In dodici notti, dalla vendemmia alla prima neve, non gliela concede nessuno.

## Persone
- **Ludmila Pelz**, governante, 61 anni, in casa da quando ne aveva quattordici. Sa tutto e non lo nomina mai. È l'unica che invecchia davanti a lui.
- **Ignaz Toll**, amministratore. Ruba con metodo, sempre la stessa percentuale. Il conte lo sa, e gli va bene: un ladro prudente non fa domande.
- **Anton Breza**, sindaco e farmacista, eletto. Onesto. Lo detesta con ottime ragioni.
- **Vera Lindt**, medico, appena arrivata. Segna le anemie su una carta della valle, e il disegno che viene fuori ha un centro.
- **Emil Sax**, direttore del giornale: pubblica a puntate un romanzo su «il conte K.». Al conte non dà fastidio l'accusa, ma lo stile.
- **Hollar**, sergente dei gendarmi. Vuole il trasferimento, e per averlo gli serve un colpevole o una valle tranquilla.
- **Julius Rehm**, ingegnere della ferrovia. Non crede a niente, invita tutti ovunque, è simpatico.
- **Leopoldine Morvany-Thurn**, la cugina. Discende dal fratello che il conte fece sparire nel 1661 per avere tutto. I suoi documenti sono autentici. Umana, povera, spiritosa: si trovano simpatici.
- **Padre Matej**, parroco. Da trent'anni giocano a scacchi sulla soglia, lui dentro e il conte fuori. Sta morendo.
- **Jakob Orn**, mugnaio. Dodici anni fa morì sua figlia Anna: il conte bevve troppo, per distrazione. Jakob paga l'affitto puntuale, contato, senza una parola.
- **Klara Orn**, l'altra figlia, telegrafista. Lei la domanda la farà.
- **La vedova Sternau**, di là dal passo: una come lui, più vecchia, che scrive telegrammi affettuosi. La ferrovia le piace moltissimo: porterà viaggiatori.

## Come si gioca
Punta e tocca sul motore comune, ma diviso in notti. Ogni notte si gira liberamente, e le cose importanti consumano ore; all'alba si torna. Niente che si perde per sempre senza preavviso: ciò che si trascura cambia forma e si complica, non si chiude.
- **La sete.** Almeno una notte su due. Ogni modo ha un prezzo che si vede dopo: Ludmila offre il polso, e la mattina sale le scale più piano; il viandante che nessuno cerca; il ricco che racconterà un sogno; il macellaio che comincia a contare; chi accetta sapendo; più avanti, la dottoressa. Mai scene compiaciute, niente di sensuale: poche righe con la solita voce.
- **«Dicono di me».** Un quaderno di voci, ciascuna vera, esagerata o inventata, con chi la dice e quanto è creduta. Si usa come un oggetto: una voce si porta a una persona, si lascia correre, si smentisce (una smentita del conte la rafforza), si copre con una più grossa. Gli altri fanno lo stesso con lui.
- **Regole da vampiro come enigmi**, dette all'inizio e mai violate: senza invito non si entra (e l'invito si può farsi dare in molti modi); niente specchi, niente fotografie; niente giorno; l'acqua corrente si passa solo sul ponte, che è suo e che il comune vuole demolire; l'aglio.
- **Lo scuro.** Una volta per atto arriva una cosa irreparabile, a metà di una scena leggera, con la stessa voce.

## I fili
1. **La successione.** Il ministero vuole il quarto Kasimir di persona, a mezzogiorno, con fotografia. Servono un certificato medico (la dottoressa vuole visitarlo: niente polso), un sosia per il ritratto (l'attore della compagnia di giro, che ci prende gusto), e un funzionario che preferisca andare a pranzo.
2. **La ferrovia.** Il tracciato passa per la cripta di famiglia. Tre modi di spostarlo: la legge (un vincolo antico, ma va dimostrato con carte scritte dalla sua stessa mano di tre secoli fa), il denaro, il terrore. Ognuno lega le mani dopo.
3. **I morti della galleria.** Operai trovati senza vita, e la valle non ha dubbi. Il conte è offeso: non è stato lui. Non è stata nemmeno la vedova. È il gas nella galleria: la ferrovia lo sa e lascia parlare la leggenda, che costa meno di un'inchiesta. Tutto il paese crede alla cosa falsa e sussurra quella vera.
4. **La cugina.** Ha ragione su tutto. Le si può togliere le prove, comprarla, spaventarla, o dirle com'è andata.
5. **Anna.** Nessuno accusa. Il gioco non apre mai il discorso da solo: è chi gioca a poter andare al mulino.
6. **Ludmila e padre Matej.** Il tempo degli altri.

## Atti
- **Primo (notti 1–4):** gli affari. Si presentano tutti con una richiesta cortese. Si imparano le regole, si aprono i fili, primo morto in galleria.
- **Secondo (5–8):** la valle si convince. La carta della dottoressa ha un centro. La vedova Sternau viene in visita, impeccabile, e si serve. La partita a scacchi finisce.
- **Terzo (9–11):** o si va a fondo sulla galleria o si lascia che la leggenda faccia il suo lavoro. Per provare la colpa della ferrovia servono testimoni, e i testimoni vogliono sapere dov'era il conte quella notte. La risposta sincera è peggiore dell'accusa.
- **Quarto (12, prima neve):** l'inaugurazione, di sera, tutti alla stazione. Si decide con le voci raccolte: quale verità dire, su chi, e a quale prezzo.

## Finali
Almeno sei, secondo ciò che si è fatto e non da una domanda finale: morire ancora ed ereditare; lasciare tutto alla cugina; la leggenda accettata, colpe della ferrovia comprese, in cambio della valle; la giustizia per i morti della galleria pagata con la verità su Anna; la valle spartita con la vedova; l'alba guardata dal ponte. Il gioco non commenta nessuno.

## Misure
12 notti, 16 luoghi, 14 persone, circa 1200 battute, partita di 3–4 ore, da rifare. Cinque lingue; la versione russa è quella che più deve tenere il tono (resta al livello B1).

# 1851. La montagna di vetro (cartella `fiaba`)

La formula, dichiarata e fatta bene: un drago ha portato via la principessa, il re promette mezzo regno, un giovane cavaliere parte. Tipo King's Quest: si gira liberamente per un regno grande, si muore in molti modi e si riparte un attimo prima, quasi ogni ostacolo ha più di una soluzione, si fanno punti. Tono: fiaba vera, calda, avventurosa, con un narratore; spiritosa come un buon narratore, senza strizzare l'occhio, senza rovesciare la fiaba, senza battute moderne.

## Persone
- **Rolando** di Valverde, vent'anni, ultimo dei cavalieri del re: coraggioso, educato, un po' testardo. Vuole riportare a casa la principessa, che conosce da quando erano piccoli.
- **Principessa Elena.** Sveglia, impaziente, sa leggere la lingua dei draghi. Nella terza parte si gioca anche lei, dentro la montagna: i due si aiutano senza vedersi.
- **Re Guglielmo**, buono e disperato. **Morgana**, sorella della regina morta, che consola il re: è lei che ha chiamato il drago (l'antagonista classica; chi osserva lo capisce prima).
- **Fulgor**, il drago. **La strega del bosco** e la sua casa. **Il gigante Brom** e la sua arpa. **Le tre sirene.** **Il vecchio del ponte**, che fa indovinelli. **La volpe** ferita, che ricambia. **Barbarossa Tenaglia**, fabbro nano, brontolone e onesto. **Il principe Ottone**, rivale vanitoso con molto seguito.

## Struttura
1. **Il regno.** Il re affida l'impresa. Regno aperto di 12–14 luoghi: castello, villaggio, mulino, bosco incantato, casa della strega, ponte, palude, lago, fata della fonte, grotta, fianco del gigante, riva delle sirene. Servono tre cose, ciascuna custodita e con almeno due vie (astuzia o gentilezza dà più punti, forza ne dà meno): **lo scudo che non brucia** (gigante), **la chiave d'argento** (sirene), **le scarpe di ferro** per salire il vetro (nano).
2. **La strada.** Il passo, il mare, la montagna di vetro. Ottone bara, e poi ha bisogno di aiuto.
3. **Dentro la montagna.** Elena e Rolando, a turni liberi: lei dentro le stanze, lui sulle pareti; ciò che fa uno apre la strada all'altro. Il drago è legato da un giuramento a Morgana, scritto nella lingua dei draghi.
4. **Il ritorno.** Morgana ha quasi il trono. Prova finale al castello.

## Leggi delle fiabe, che sono la logica degli enigmi
La gentilezza torna indietro. Chi mangia da un ospite gli deve qualcosa. Chi conosce il nome vero comanda. La terza volta è diversa. Una promessa si mantiene, anche fatta a una rana. Tutto si impara giocando, da due indizi per ogni enigma.

## Morire
Almeno 30 morti, ciascuna con il suo disegno breve e una riga del narratore, mai crudele; si riparte un passo prima, senza perdere niente. Mai morti senza preavviso, mai partita bloccata: ciò che si spreca si ritrova.

## Finali
Tre, secondo il modo in cui si è giocato: il drago sconfitto, il drago liberato (serve il nome vero), e quello a punteggio pieno. Si finisce come deve finire una fiaba.

## Misure
Circa 20 luoghi, 30 enigmi, 800–1000 battute, 200 punti. Musica originale. Disegno da libro illustrato antico: acquerello caldo, contorni a inchiostro, cornice miniata, luce dorata. Italiano prima, poi le altre quattro lingue.
