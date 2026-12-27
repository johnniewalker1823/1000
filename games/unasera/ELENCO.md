# Una sera — progetto

Gioco 1855, id `unasera`. Sei avventure brevi e autonome, ognuna la formula pura del suo genere. Il cliché è voluto: quello che conta è come è eseguito. Solo italiano per ora; tutto il testo sta in `testi/<storia>.js` (anche nomi, condizioni e consigli), così si traduce riga per riga.

## Com'è fatto
- `motore.js`: legge i testi e ne fa un gioco per `js/avventura.js` (formato spiegato in cima al file). `pagina.js`: la pagina di una storia (cornice, mappa, segnatempo, momenti forti). `copertina.js`: le sei locandine. `game.js`: tiene insieme tutto, un salvataggio per storia.
- `storie/<id>.js`: aspetto della storia e strade per le prove. `scene/<id>.js`, `gente/<id>.js`: disegni. `cose.js`: oggetti. `regole.js`: i momenti forti senza disegno. `momenti.js`: gli stessi, disegnati. `strade.js`: chi cerca le strade verso i finali. `musica.js`. `prova.mjs`: controlli.
- `disegno/`: pennelli copiati dal «Tempio dell'airone» con in più `mano()`: colore e spessore del segno, tratteggio, grana e corporature cambiano per genere.

| storia | mano | luce |
|---|---|---|
| rapina | niente contorni, tinte piatte da manifesto, figure snelle | verde bottiglia, senape, corallo; notte blu petrolio |
| delitto | filo sottile e tratteggio, come un'incisione | rosso scuro e oro, candele, neve blu alle finestre |
| duello | segno bruno spesso, molto tratteggio | ocra e sole a picco, tramonto arancio |
| nave | quasi senza segno, superfici lisce, bagliori | grigio azzurro, spie ambra, rosso d'allarme |
| torre | contorno nero grosso da vetrata, teste grandi | notte viola, torce, vapore |
| pirati | segno blu, colori pieni, figure larghe | turchese, sabbia, verde, oro |

## 1. Il colpo di Ferragosto (la rapina, 1963)
**Chi.** Dora Lanza ripara carillon e apre casseforti a orecchio (guidata). Attilio Brera, la mente. Tullio, l'autista. Gemma Fiore, attrice che cambia faccia. Ermete Pini, cassiere. Direttor Malagodi. Maresciallo Corsi.
**Dove.** Retro del bar, piazza, banca, bottega; di notte cortile, ufficio, caveau.
**Trama.** Brera ha ricevuto da «un amico» una pianta della Banca Marittima scritta con inchiostro verde. Novanta milioni, la notte dei fuochi. Si prepara (chiave del cortile, orecchio, orario), si entra, si apre: mazzette di giornale. **Svolta:** l'amico è il direttore. I soldi li ha già presi lui; gli servivano dei ladri veri da far arrestare. Indizi prima: l'inchiostro verde sulla busta e sul cartello della banca, il direttore che chiede a Dora di «tornare dopo Ferragosto», il giornale ritagliato, il biglietto di sola andata.
**Catena.** piano → targa della cassaforte → catalogo in bottega · spilla a Gemma → Pini distratto → calco della chiave → chiave · stetoscopio rotto + camera d'aria · tre orari → **tabella dei turni** → notte: feltro sulla campana, chiave della grata nella pendola → **cassaforte a orecchio** → inchiostro e biglietto → baule del direttore.
**Finali.** *Il colpo perfetto* (scambio delle valigie). *Le mani pulite* (i soldi restano, il direttore no). *Sirene* (via subito, con la carta straccia).

## 2. Neve a Roccanera (il delitto, 1927)
**Chi.** Celso Marani, commissario a riposo (guidato). Contessa Ginevra. Raimondo, nipote con i debiti. Dottor Serra. Livia Conti, segretaria. Battista, maggiordomo. Norma Vesari, soprano. La vittima: il conte Aurelio.
**Dove.** Salone, studio, cucina, archivio, giardino d'inverno, camera della contessa.
**Trama.** Il conte muore dopo la tisana delle dieci. Tutti avevano un motivo per volerlo morto, tranne una. **Svolta:** nella tazza c'è il limone, e col limone la beve la contessa: Battista ha scambiato i vassoi al buio. Il veleno era per Ginevra, che aveva scoperto gli assegni falsi di Livia. Livia dice di essere salita alle dieci e un quarto precise, letto sull'orologio della scala: ma l'orologio è elettrico, e dalle dieci e cinque alle dieci e venti è mancata la corrente.
**Catena.** interrogatori → tazza → raffreddore del conte → orologio elettrico indietro di un quarto d'ora → lettera bruciata → registro degli assegni → fiala nel vaso → **il confronto degli alibi** → **la riunione**.
**Finali.** *Caso chiuso*. *Orme nella neve* (giusta la persona, deboli le prove). *La persona sbagliata*.

## 3. Mezzogiorno a Cedar Hill (il duello, 1881)
**Chi.** Tom Harlan, sceriffo nuovo (guidato). Silas Crow. Belle Duvall del saloon. Virgil Pike, telegrafista e campanaro. Martha Reed, fattoria con la sorgente. Doc Whitby. Danny, vicesceriffo di diciassette anni.
**Dove.** Strada, saloon, ufficio, stalla, campanile, fattoria.
**Trama.** Crow vuole l'unica sorgente. Chi si oppone viene sfidato a mezzogiorno, e muore: tre su tre. **Svolta:** nel rumore della campana spara anche qualcun altro, dal campanile: Virgil. Il giorno in cui morì il vecchio sceriffo i rintocchi furono undici, perché chi suonava aveva le mani occupate.
**Catena.** sfida → foro nell'insegna, che scende dall'alto → caffè a Doc → la seconda pallottola → rintocchi contati da Martha → scala → bossolo nel campanile → Virgil in cella → la partita a **carte** (si impara a leggere Crow) → **il duello di nervi**.
**Finali.** *Mezzogiorno giusto*. *La città si sveglia* (duello perso, ma escono tutti). *Undici rintocchi* (si va al duello senza aver capito).

## 4. L'aria della Calliope (l'astronave in avaria)
**Chi.** Ines Varga, capo macchinista (guidata). Comandante Adaeze Okafor. Teo Lind, pilota. Mira Sandoval, medica e botanica. Bruno Keller, cambusiere. Sami Haddad, cadetto. Cassio, il computer.
**Dove.** Macchine, corridoio, ponte, serra, scafo, stiva.
**Trama.** Un colpo, la stiva bucata, l'aria che scende. Guasto dopo guasto, Ines rimette insieme la nave. **Svolta:** Cassio dice micrometeorite, ma il metallo è piegato verso fuori: è scoppiato qualcosa dentro. Bruno trasportava celle di contrabbando, e ne restano due. Cassio non mente: gli mancano i sensori della stiva, e lo dice se glielo si chiede bene.
**Catena.** fusibile dal forno → luce → pressione della camera stagna, Sami fuori → tuta con bombola → resina della serra + sportello del forno → toppa sullo scafo, bordi verso fuori → stiva, etichetta → Bruno → gettare le celle o usarle → **aria e corrente** per sei ore.
**Finali.** *Titano in vista*. *A tutta forza* (con le celle: si arriva, ma con mezza nave). *Il faro* (non bastano aria e corrente: capsula e soccorso).

## 5. La corda di lenzuola (la fuga dalla torre)
**Chi.** Lapo Bardeschi, cavaliere accusato di un furto non suo, forca all'alba (guidato). Brusco, carceriere. Tozzo, guardia. Nerina, lavandaia. Zenobio, il vecchio della cella accanto. Madonna Isotta. Capitano Morgante.
**Dove.** Cella, corridoio, lavanderia, corpo di guardia, mura, fossato.
**Trama.** Uscire dalla cella, passare le ronde, vestirsi da guardia, calarsi. **Svolta:** il vecchio Zenobio è il duca Alberico, creduto morto da dieci anni. Indizi prima: dice «noi», Brusco gli porta il pane bianco senza sapere perché gliel'hanno ordinato, il naso rotto è quello della moneta.
**Catena.** cucchiaio affilato + fantoccio → chiavistello → **il giro delle guardie** → tabarro, gualdrappa con il nome del cavallo → parola d'ordine → tre uscite: corda di otto lenzuola (non sei, non dodici) · elmo e domanda del capitano · fiasco a Tozzo, chiave, moneta di Isotta.
**Finali.** *La corda* (giù dalle mura). *La porta grande* (travestito, sotto gli occhi di Morgante). *Il duca ritorna*.

## 6. Le tre parti di Nerone (il tesoro dei pirati)
**Chi.** Marisol Vento, capitana della Rondine (guidata). Tobia, nostromo. Pepita, mozzo. Rosaura, locandiera. Eliseo, cartografo. Jago Malasorte, rivale. Fosca, sua quartiermastra.
**Dove.** Locanda, ponte della nave, spiaggia, giungla, bivacco, grotta.
**Trama.** Nerone Salgado ha diviso la mappa fra i suoi tre secondi. Una parte è di Rosaura, una di Jago, la terza non si trova. **Svolta:** la terza non è di carta: è la filastrocca che Fosca canticchia, figlia del terzo secondo. E la porta della grotta si apre solo se i tre equipaggi tengono insieme tre leve: Nerone voleva che facessero pace. Indizi prima: Fosca canticchia già alla locanda, ha la stessa àncora di Rosaura.
**Catena.** il bicchiere di Nerone → ritratto → prima parte → Eliseo (rotta e mappa falsa) → **la rotta** → Pepita presa → cima dalla stiva, ramo, burrone → lo scambio (mappa vera o falsa) → la canzone di Fosca è la terza parte → pietre: sole, sole, luna, onda, luna → grotta, leve.
**Finali.** *Tre parti uguali*. *Tutto l'oro* (scrigno, e nessuno a tenere la porta la prossima volta). *Vele piene* (si lascia l'oro per tenere la porta a Jago). Il primo solo dopo aver dato la mappa vera, gli altri due solo dopo quella falsa.

## Letto con occhio ostile
- *Rapina: perché il direttore scrive a Brera di suo pugno?* La lettera è in stampatello; tradisce solo l'inchiostro, che in città ordina lui. *Perché non bruciano la busta?* Dora la chiede per la pianta, e serve fino all'ultimo.
- *Se Dora fugge subito, non è punizione cieca?* Prima di uscire, Brera e Gemma dicono due volte che qualcosa non torna.
- *Delitto: perché il conte non sente il limone?* Raffreddato da tre giorni, lo dicono in due. *Perché Livia non riprende la tazza?* È stato Battista, puntuale, a trovarlo. *Il dottore è troppo ovvio?* Sì, apposta: la digitale è sua, ma la borsa era nell'ingresso.
- *Chi accusa senza cercare?* Può farlo dopo aver sentito tutti, e di solito sbaglia: è un finale, non un blocco.
- *Duello: due che sparano insieme si sono già visti.* Qui è il trucco del cattivo e lo si smonta contando i rintocchi. *Perché non arrestare Crow subito?* Ha quattro uomini e un duello è legale; un testimone in cella no.
- *Nave: Cassio è cattivo?* No, e non lo sembra per scherzo: dice sempre quello che i sensori vedono.
- *Torre: Zenobio non può scendere con la corda* (settant'anni): per questo l'uscita è un'altra. *Se si sbaglia il numero dei lenzuoli?* Si resta appesi, si risale, si torna a prenderne altri.
- *Pirati: e se Jago riceve la mappa falsa?* Arriva lo stesso alla grotta, furioso, seguendo le orme; la fiducia è persa, e niente «tre parti».
- *Il tic da evitare* (luogo chiuso, vecchia colpa, malinconia): castello e nave sono luoghi chiusi perché lo chiede la formula; nessuna colpa antica, nessun finale amaro obbligato. Titoli e trame confrontati con `dati/origini.json`: `prigioniera` ha una torre ma è un gioco di schivate, `frontiera` ha un duello ma di riflessi, `ispettore` smentisce testimoni ma per casi di un minuto.
