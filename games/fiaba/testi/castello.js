// Parte prima: il castello. Trono, cortile, torre.
// ## nome del brano · > frase scelta (la dice chi si sta guidando) · >* scelta che non si dice · chi(espressione): battuta · senza «chi» racconta il narratore
// [ … ] regia: +oggetto −oggetto !fatto vai:scena suono:nome morte:m_nome atto:n · -- la volta dopo si legge quest'altro
export default `
## intro
C'era una volta un regno che si poteva attraversare a piedi in un giorno, purché nessuno si fermasse a parlare. Per questo, in un giorno, non l'aveva mai attraversato nessuno.
Si chiamava Valverde. Aveva un fiume, un mulino, un bosco che andava salutato entrando, e un re che conosceva per nome tutti i cani.
In fondo, dove finiva la terra, si vedeva una montagna di vetro. Di giorno sembrava una nuvola. Di sera, nessuno la guardava volentieri.
La notte del raccolto, mentre si ballava, il cielo si fece rosso dalla parte sbagliata.
[suono:drago]
Il drago Fulgor passò una volta sola. Spezzò la vetrata, spense le lanterne e portò via la principessa Elena, che stava leggendo.
[atto:1]
Il mattino dopo, nella sala del trono, erano rimasti in quattro.
re(triste): Chi mi riporta Elena avrà mezzo regno. Glielo do tutto, se ci tiene. Io non saprei che farmene.
ottone(orgoglioso): Maestà, tranquillo. Partirò io, Ottone di Montalto. Appena saranno pronti i bauli.
re(sorpreso): E tu, ragazzo? Rolando. Dei miei cavalieri sei rimasto tu solo.
r: Gli altri inseguono il drago a cavallo, maestà. Lui vola. Io vado a piedi, e so dove va.
morgana(triste): Rolando ed Elena rubavano ciliegie insieme, da piccoli. Che cuore. Ma che pena, mandarlo a morire.
r: Quelle ciliegie gliele devo ancora. Ne mangiava la metà, e io due terzi.
[pausa]
Il re si alzò, cosa che non faceva più da mesi, e andò a staccare una spada dal muro.
re: Era di tuo padre. Non è incantata, non ha un nome. Taglia, se la tieni dritta.
[+spada]
morgana(contento): E questo da parte mia. Vino caldo di more. Quando sarai stanco, bevine tutto d'un fiato, e dormirai benissimo.
[+vino]
Sul pavimento, fra i vetri rotti, c'era un nastro azzurro. Rolando lo raccolse prima che ci camminassero sopra.
[+nastro] [!partito]
re: Alla montagna si sale per la via del gigante. In cima alla sua porta di dietro ci sono tre pietre. Leggile, prima di salire. Nessuno le legge mai.
Così disse il re. E Rolando, che era educato, decise di leggerle.

## re.ciao
re: Rolando. Dimmi che hai già trovato qualcosa. O dimmi una cosa qualsiasi.
--
re(triste): Entra, entra. Fa rumore coi piedi, che qui c'è troppo silenzio.
--
re: Eccoti. Ogni volta che si apre la porta mi alzo a metà.
## re.notte
> Com'è andata, quella notte?
re(triste): Elena leggeva vicino alla vetrata. La musica era finita da poco. Ho sentito un fischio, sottile, come quando si chiama un cane.
r: Un fischio?
re: Poi i vetri. Lei non ha gridato. Ha detto: «Papà, tieni il segno». E mi ha tirato il libro.
re(pensoso): Lo tengo ancora, il segno. Pagina novantuno.
[!fischio_sai]
## re.regno
> Il mezzo regno non lo voglio, maestà.
re(sorpreso): Ma è la metà col fiume.
r: Riporto Elena. Del resto parliamo dopo.
re(contento): Tuo padre rispondeva nello stesso modo, e poi non se ne parlava più. Va bene. Dopo.
## re.regina
> La regina conosceva la montagna?
re(pensoso): Conosceva tutto, lei. La sera del suo compleanno saliva lassù da sola e tornava all'alba con i capelli che sapevano di camino.
r: E il drago?
re: Allora non se ne parlava male. Lei ha ricamato quell'arazzo. E cantava a Elena una ninna nanna, sempre quella, davanti alla finestra.
r: Come faceva?
re(triste): La musica non la so tenere. Era nel suo carillon, su nella torre. Parlava di una stella.
[!regina_sai]
## re.buio
> Elena avrà paura, lassù?
re: Elena aveva paura del buio, da piccola. Io le dicevo: «Il buio è il cielo che chiude gli occhi. Domani li riapre».
re(contento): Lo abbiamo detto tutte le sere fino a nove anni. Poi una sera l'ha detto lei a me. Era morta la mamma.
[!buio_sai]
## re.sonno
> Lei dorme, maestà?
re: Benissimo, e me ne vergogno. Morgana mi porta ogni sera un bicchiere di vino caldo. Chiudo gli occhi ed è già giorno.
re(pensoso): Poi la mattina firmo le carte che mi mette davanti. Leggere mi stanca.
[!vino_re]
## re.via
> Vado, maestà.
re: Torna in due.
--
> Riprendo la strada.
re: Il cancello lo tengo aperto. Anche la notte.

## morgana.ciao
morgana: Caro ragazzo. Ancora qui? Il drago non aspetta, e il vino si raffredda.
--
morgana: Parla piano. Il re riposa. Ha bisogno di qualcuno che pensi per lui.
--
morgana(contento): Di nuovo tu. Mi fa piacere vederti così in forma.
## morgana.vino
> Che vino è?
morgana: Di more. Una vecchia ricetta. Il re ne beve ogni sera e non ha più un pensiero.
Una goccia era caduta dal tappo sul mazzo di rose. Le rose si erano addormentate tutte, con la testa in giù.
[!vino_sai]
## morgana.manica
> Ha la manica bruciata.
morgana(sorpreso): Una candela. Leggo fino a tardi.
Rolando guardò le candele della sala. Erano tutte più alte di lei.
[!manica]
## morgana.monte
> Che cosa sa della montagna?
morgana: Quello che sanno tutti. È liscia, è alta, e la porta d'argento non si apre senza la chiave che hanno le sirene.
r: Una porta d'argento? Il re non me ne ha parlato.
morgana(imbarazzato): Lo dicono. Nelle canzoni.
r: In quali canzoni?
morgana: Quelle vecchie. Buon viaggio, Rolando.
[!chiave_sai] [!morgana_sa]
## morgana.trono
> Quella è la sedia della regina.
morgana: Mia sorella era una donna generosa. Non le dispiacerebbe, se mi riposassi un poco.
La volta prima stava dietro il trono del re. Adesso era sul gradino.
## morgana.via
> Buona giornata, signora.
morgana: Bevi, mi raccomando. Tutto d'un fiato.
--
> Con permesso.
morgana: Attento ai gradini. Sarebbe così sciocco cadere prima di partire.

## ottone.ciao
Il principe Ottone si guardava nello scudo e aspettava che lo scudo dicesse qualcosa.
ottone: Ah, il ragazzo del castello. Tienimi questo. No, non toccarlo.
--
ottone: Vedi quel baule? È quello dei guanti. L'altro pure.
--
ottone: Parto domani. Un'impresa si comincia riposati.
## ottone.piano
> Come pensa di salire sulla montagna?
ottone(orgoglioso): Con le scarpe. Ferro dorato. Le ho ordinate al nano della grotta, le migliori che abbia.
r: Le ha già pagate?
ottone(sorpreso): Pagate? Le porterò io. È lui che ci guadagna.
[!ottone_scarpe]
## ottone.drago
> E il drago?
ottone: Gli farò un discorso. Poi lo sconfiggerò. Il discorso è in rima, me l'ha scritto il precettore.
r: E se non ascolta?
ottone: Non mi è mai successo.
## ottone.elena
> Lei la conosce, Elena?
ottone: L'ho vista due volte. Alla prima le ho parlato del mio cavallo. Alla seconda pioveva.
r: E lei che cosa ha detto?
ottone(pensoso): Che il cavallo era bello. Una fanciulla che apprezza.
## ottone.vasca
> Porta anche una vasca da bagno?
ottone: Un principe che arriva sudato è uno qualunque. La portano in quattro. Il mio scudiero porta l'acqua.
Lo scudiero, dietro il carro, aveva sedici o diciassette anni, una livrea leggera e nessun mantello.
[!tobia_visto]
## ottone.via
> Buona partenza.
ottone: Se arrivi prima di me, aspettami. Non sta bene cominciare senza.
--
> La lascio ai bauli.
ottone: Fai piano, passando. C'è la vasca.

## guardia.ciao
guardia: Alto là. Chi va. Ah, sei tu. Devo dirlo lo stesso.
--
guardia: Alto là. Lo so, lo so.
--
guardia: Passa pure, Rolando. L'alto là te l'ho già detto oggi.
## guardia.notte
> Eri di guardia, quella notte?
guardia(imbarazzato): Ero alla porta. Tutti guardano le porte, e quello è arrivato dal cielo.
r: Hai visto qualcosa, prima?
guardia: La signora Morgana sul tetto. A prendere il fresco, mi ha detto. In quel momento i cani sono andati tutti sotto la tavola.
[!tetto]
## guardia.ferri
> Quei due ferri sopra la stalla mi servirebbero.
guardia(sospetto): Portano fortuna ai cavalli.
r: Hanno camminato tanto?
guardia: Erano di Baio. Ha fatto il giro del regno dodici volte, con in groppa il re giovane. Se riesci a staccarli, prendili. I chiodi li ho messi io, e i miei chiodi non vengono via con le mani.
[!ferri_permesso]
## guardia.vecchio
> Che cosa c'è di là dal ponte?
guardia: Il nano, il gigante, la palude, il mare. Ma sul ponte c'è il vecchio, e il vecchio fa domande.
r: Che domande?
guardia: Indovinelli. Due sono difficili. Il terzo è un'altra cosa, dicono: la terza volta è sempre un'altra cosa. Io sono tornato indietro alla prima.
[!terza_sai]
## guardia.via
> Buona guardia, Baldo.
guardia: Buona strada. Alto là. No, scusa, è l'abitudine.
--
> Ci vediamo.
guardia: Se torni di notte, fischia. Anzi no. Non fischiare.

## vino.bevi
>* Ne assaggia un sorso
Rolando svitò il tappo. Dalla fiaschetta salì un odore di more, e dietro le more un altro odore, come di stanza chiusa. Una mosca ci passò sopra e si addormentò volando.
Richiuse. La mosca russava piano, sul suo ginocchio.
--
>* Lo beve tutto d'un fiato
Lo bevve tutto d'un fiato, come gli era stato detto.
[morte:m_vino]
## pozzo.usa
Rolando si sporse. L'acqua era lontana come una moneta. Il bordo, dove tutti si appoggiano, era liscio e verde.
Ritirò il piede appena in tempo. Un sasso, al suo posto, ci mise molto ad arrivare.
--
Si sporse di nuovo, un poco di più.
[suono:tuffo] [morte:m_pozzo]
## corvo.usa
Il corvo aprì un occhio. Era giallo, e aveva l'aria di contare. Sotto il trespolo c'erano, in fila, un bottone, un anello e un dente da latte.
morgana: Non toccarlo, caro. Gli piacciono le compagnie. Ne cerca sempre una nuova.
--
Rolando allungò lo stesso un dito, per accarezzarlo.
[suono:corvo] [morte:m_corvo]
## ferri.mani
Tirò. I chiodi di Baldo non si mossero. Ci voleva qualcosa di lungo, da infilare sotto e fare leva.
## ferri.chiedi
La mano era già sul ferro. Baldo guardava da un'altra parte, con molta attenzione, come fa chi aspetta che gli si chieda.
## ferri.leva
[suono:ferro]
Rolando infilò la spada sotto i ferri e spinse. I chiodi di Baldo si lamentarono uno per uno. Poi vennero via tutti insieme.
[+ferri] [!ferri_stalla]
guardia: Di' al nano che sono di Baio. Li tratterà bene.
## diario.usa
Rolando girò solo l'ultima pagina. Gli sembrava già troppo.
«La zia Morgana chiede sempre dei draghi. Oggi voleva sapere come si chiamano. Le ho detto: Fulgor. Ha riso. Ha detto che quello è solo il nome che gli diamo noi.»
La pagina dopo era stata strappata. Lo strappo era dritto e preciso, come le cose che faceva Elena.
[!diario]
--
«Papà dice che il buio è il cielo che chiude gli occhi. Stasera l'ho detto io a lui.» Era una pagina vecchia, con le lettere ancora grandi.
[!buio_sai]
## carillon.usa
[suono:ninna]
Rolando girò la chiavetta. Uscì una musica piccola, tre note che salivano e una che si sedeva.
Sotto il coperchio, con l'inchiostro della regina, c'era la prima riga: «Vespero, chiudi le ali, che la notte è di tutti».
r(pensoso): Le stelle non hanno le ali.
[!ninna]
--
[suono:ninna]
Suonò ancora. «Vespero, chiudi le ali.» Sul coperchio c'era una stella d'argento, consumata nel mezzo da un pollice.
## scaglia2.prendi
[suono:ferro]
La scaglia era entrata nel davanzale come un coltello nel burro. Rolando la staccò. Era ancora tiepida. Dalla parte di dentro c'era inciso un segno.
[+scaglia2] [!scaglia2]
## letto.usa
Il letto era rifatto. Sul cuscino c'era la forma di un libro.
## vino.via
>* Lo rimette in tasca
Rolando rimise il tappo e lo girò due volte. Il corvo d'argento lo guardava con la chiave nel becco.
--
>* Lo rimette in tasca
La fiaschetta tornò in tasca. Era sempre un po' più fredda del resto.
## ferri.basta
Due ferri ce li aveva già. Quelli di Baio potevano restare a fare la fortuna della stalla.
`;
