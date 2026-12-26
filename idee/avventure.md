# Punta e tocca

Famiglia nuova `avventura` («Punta e tocca»), ordini da 1850. Giochi interi, non prove. Amati da chi gioca: Monkey Island, Day of the Tentacle, King's Quest, Indiana Jones. Paura dichiarata: non ritrovare la stessa immersione, lo stesso mood, lo stesso divertimento. Il lavoro si misura su questo.

Da fare: 1850 L'esame dei ladri (qui sotto) · 1851 la fiaba (tipo King's Quest) · 1852 la cartografa e l'isola che non esiste · 1853 il signore del castello (vampiro; da discutere) · poi tre epoche e le tascabili. Le ambientazioni A–V sono rifiutate.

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

# 1853. Il signore del castello (titolo da trovare) — in discussione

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

## Bozza
Provincia di un impero stanco, circa 1900: ferrovia in arrivo, sindaco eletto, giornale, gendarmi, un medico giovane. Il conte ha tre secoli e mezzo e ufficialmente è il quarto con quel nome: ogni cinquant'anni muore, ed eredita da sé stesso. Ha ancora il mulino, il bosco, il ponte e un banco in chiesa dove nessuno l'ha mai visto.
- **Le notti.** Ogni notte ha poche ore. Si va, si parla, si combina, ci si nutre (di chi, come, e che cosa ne resta il giorno dopo), si torna prima dell'alba.
- **Dicono di me.** Le voci si raccolgono: vere, esagerate, inventate. Si smentiscono, si lasciano correre, si coprono con una più grossa. Una voce inventata ha una sua utilità.
- **Regole da vampiro come enigmi:** senza invito non si entra; niente specchi né fotografie; niente giorno, quindi scuse per ogni riunione; acqua corrente; l'aglio della cuoca del sindaco; la stessa faccia nei quadri di tre secoli.
- **Affari:** la ferrovia vuole passare dove c'è la cripta; tassa di successione; l'amministratore che ruba (e a cui conviene lasciar rubare); una cugina che rivendica il castello con documenti veri.
- Le scelte pesano: si può essere un signore quasi per bene o un mostro educato, e il gioco non commenta.
