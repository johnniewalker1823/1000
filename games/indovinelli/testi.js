import { scorta } from '../../js/scorta.js';
export const TEMI = ['la natura', 'la casa', 'il corpo', 'il tempo', 'gli animali', 'le parole e i numeri'];
const sf = `<svg viewBox="0 0 300 170" style="display:block;width:100%;border-radius:10px" role="img" aria-label="La sfinge"><defs><linearGradient id="sfc" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2b3f5e"/><stop offset=".7" stop-color="#c98f5c"/></linearGradient><linearGradient id="sfp" x1="0" x2="1"><stop offset="0" stop-color="#e0bd80"/><stop offset="1" stop-color="#9a7040"/></linearGradient></defs><rect width="300" height="170" fill="url(#sfc)"/><circle cx="244" cy="42" r="15" fill="#f6e4b8"/><path d="M0 130l52-52 52 52z" fill="#a87a48"/><path d="M52 78l52 52H66z" fill="#8a6038"/><rect y="128" width="300" height="42" fill="#c79a5e"/><path d="M96 136C100 104 128 100 148 102C190 100 244 102 262 126C270 138 268 150 262 152H88c-6-6-2-14 8-16z" fill="url(#sfp)" stroke="#5e4226" stroke-width="2"/><path d="M60 152c-6-10 2-14 16-13l54-4 4 17z" fill="#d3ab6c" stroke="#5e4226" stroke-width="2"/><path d="M92 112L88 58Q92 30 122 30T156 58L160 112Q140 124 124 122T92 112z" fill="#c49352" stroke="#5e4226" stroke-width="2"/><path d="M90 66l14 4M89 80l15 3M90 94l15 2M158 66l-14 4M159 80l-15 3M158 94l-15 2" stroke="#7a5630" stroke-width="3"/><path d="M104 60Q104 44 124 44T144 60Q146 84 138 96Q124 108 110 96Q102 84 104 60z" fill="#e6c68e" stroke="#5e4226" stroke-width="1.5"/><path d="M109 66q6-4 11 0q-6 4-11 0zM128 66q6-4 11 0q-6 4-11 0z" fill="#3a2614"/><path d="M107 59q7-4 13-1M128 58q7-3 13 1M124 66l-3 14h6M115 89q9 4 18 0" stroke="#5e4226" stroke-width="2.200" fill="none"/><path d="M262 130q26-6 20-26" stroke="#9a7040" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
const dr = `<svg viewBox="0 0 300 170" style="display:block;width:100%;border-radius:10px" role="img" aria-label="Il drago"><defs><radialGradient id="drg" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#7a3a22"/><stop offset="1" stop-color="#160e16"/></radialGradient><linearGradient id="drc" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4f7a5c"/><stop offset="1" stop-color="#1f3a34"/></linearGradient></defs><rect width="300" height="170" fill="url(#drg)"/><path d="M0 170Q40 132 96 146T210 138T300 170z" fill="#d9a63a"/><path d="M0 170Q60 150 120 158T300 164V170z" fill="#f2cf62"/>${[30, 70, 118, 160, 214, 252].map((x, i) => `<circle cx="${x}" cy="${156 - i % 3 * 4}" r="5" fill="#ffe796" stroke="#a87a20" stroke-width="1.500"/>`).join('')}<path d="M300 150C270 90 220 74 186 92C160 104 150 96 132 84L108 74C88 66 54 74 36 92C30 98 32 104 40 106C54 110 70 110 84 112C96 126 128 136 160 134C196 132 220 150 300 170z" fill="url(#drc)" stroke="#0e1f1c" stroke-width="3" stroke-linejoin="round"/><path d="M112 76Q118 44 150 34Q138 56 140 86zM132 84Q146 56 178 52Q160 70 156 96z" fill="#2c4a3e" stroke="#0e1f1c" stroke-width="2.500"/><path d="M196 88l8-18 10 20 10-16 8 24 12-12 6 26 14-8 4 26" fill="#2c4a3e" stroke="#0e1f1c" stroke-width="2.500" stroke-linejoin="round"/><path d="M84 82q12-10 26 0q-12 9-26 0z" fill="#ffcf3e" stroke="#0e1f1c" stroke-width="2"/><path d="M97 76v12" stroke="#160e16" stroke-width="3.500"/><path d="M80 76q14-10 32 0" stroke="#0e1f1c" stroke-width="4" fill="none"/><path d="M42 104q30 2 62-4" stroke="#0e1f1c" stroke-width="2.500" fill="none"/><path d="M50 104l4 8 4-8M64 104l4 8 4-9M80 102l4 8 4-9" fill="#f2ead0" stroke="#0e1f1c" stroke-width="1.500"/><circle cx="44" cy="92" r="2.800" fill="#0e1f1c"/><path d="M34 88q-10-12-2-24q6 10 0 24" fill="#8a8a92" opacity=".5"/></svg>`;
export const LUO = [
  { n: 'La vecchia al ponte', b: 'La vecchia', g: 'a', i: 'Il ponte è suo da sessant’anni. Non vuole monete. Vuole qualcuno che la faccia pensare.', no: ['Aspetta. Non me lo dire. … No. Non la so.', 'Mia madre l’avrebbe saputa. Io no.', 'Bella. Me la segno.'] },
  { n: 'Il drago del valico', b: 'Il drago', g: 'o', svg: dr, i: 'Ha letto tutti i libri dei viaggiatori che non sono passati. Si annoia da un secolo.', no: ['Il fumo gli esce piano dalle narici. «Non la conosco.»', '«Ripeti.» Ripeti. «No. Hai vinto questa.»', '«È un inganno?» Non lo è. «Allora non la so.»'] },
  { n: 'La sfinge', b: 'La sfinge', g: 'a', svg: sf, i: 'Prima di te sono passati in tre. L’ultimo, quattromila anni fa.', no: ['La sfinge tace. È la prima volta.', '«Mille risposte mi vengono in mente, e nessuna è giusta.»', '«Chi te l’ha insegnata?»'] },
];
// tema | difficoltà | indovinello | soluzione | tre sbagliate | spiegazione
export const I = `0|1|Corro senza gambe, mormoro senza bocca. / Ho un letto e non ci dormo mai.|il fiume|il vento;il treno;il bambino|Il letto del fiume, dove l’acqua corre sempre.
0|1|Quando arrivo vedi meno, / quando me ne vado ti svegli.|la notte|la grotta;la luna;la nebbia|Al buio si vede poco, e ci si sveglia quando finisce.
0|2|Ti cammino accanto a mezzogiorno, bassa come un cane. / Alla sera sono più alta di te. Al buio ti lascio.|l’ombra|la luna;la vecchiaia;la strada|Corta a mezzogiorno, lunga al tramonto, assente al buio.
0|2|Entro dalla finestra senza romperla, / attraverso l’acqua senza bagnarmi.|la luce|il vento;il pesce;il suono|La luce passa il vetro e l’acqua.
0|1|Vivo se mangio, muoio se bevo.|il fuoco|il sale;il deserto;la rosa|La legna lo nutre, l’acqua lo spegne.
1|2|Nasco alta, muoio bassa, / e piango mentre lavoro.|la candela|la nuvola;la vecchia;la scopa|Si accorcia bruciando, e la cera cola.
0|2|Ho una corona e non sono re, ho radici e non ho famiglia. / Mi spoglio proprio quando fa freddo.|l’albero|il cervo;il dente;il mendicante|Perde le foglie d’inverno.
0|3|Rispondo a tutti nella loro lingua e non ne so nessuna. / Parlo sempre per secondo.|l’eco|il pappagallo;l’interprete;lo specchio|Ripete l’ultima parola detta.
0|2|Una casa senza porta, bianca come il gesso. / Per uscire bisogna romperla.|l’uovo|la neve;la tomba;la conchiglia|Il pulcino esce rompendo il guscio.
0|3|Tutti mi pestano e io non mi offendo. / Se mi chiudi in un pugno, ti scivolo via.|la sabbia|l’acqua;l’uva;il tappeto|I granelli escono fra le dita.
0|2|Non ho mani e busso alle finestre, / non ho piedi e scendo di corsa dal tetto.|la pioggia|il gatto;il vento;il ladro|Batte sui vetri e scorre dalle grondaie.
1|1|Ho quattro gambe e non cammino, / ho una testa ma solo quando qualcuno dorme.|il letto|la sedia;il tavolo;il cavallo|La testa è quella di chi ci dorme.
1|1|Ho i denti e non mordo. / Mi passi fra i capelli ogni mattina.|il pettine|la sega;la forchetta;la chiave|I denti del pettine.
1|2|Più asciugo e più mi bagno.|l’asciugamano|la spugna;il sole;il fiume|Prende l’acqua che toglie.
1|2|Dico sempre la verità, e di me hai paura solo quando invecchi.|lo specchio|il medico;l’orologio;il diario|Mostra le cose come sono.
1|2|Entro per prima in casa tua e resto sempre sulla porta.|la chiave|la suocera;la luce;la polvere|Entra nella serratura prima di te.
1|3|Ho il cuore di ferro e la faccia di vetro, / due mani che non stringono, e ti dico quando andare.|l’orologio|il vigile;il robot;la nave|Le mani sono le lancette.
1|1|Mi compri per mangiare e non mi mangi mai.|il piatto|il sale;il pane;il tovagliolo|Serve per mangiare, non si mangia.
1|3|Sono piena di buchi, eppure l’acqua la tengo.|la spugna|la rete;il colino;la grattugia|I buchi della spugna trattengono l’acqua.
1|2|Se mi inclini piango, se mi appoggi taccio. / Mi scaldano per bene e poi aspetto le cinque.|la teiera|il violino;il bambino;la cornamusa|«Piange» versando il tè dal becco.
1|2|Sto in piedi se mi pieghi, cado se mi apri del tutto.|la scala|il libro;la sedia;l’ombrello|La scala a libretto regge solo se resta ad angolo.
2|1|Siamo due sorelle divise da un monte. / Vediamo tutto, ma mai l’una l’altra.|gli occhi|le mani;le orecchie;le finestre|Il monte è il naso.
2|2|Tutti la danno, pochi la mantengono. / Quando la rompi non fa rumore.|la promessa|la mano;la vetrina;la colpa|Si rompe una promessa in silenzio.
2|1|Cinque fratelli nella stessa casa. / Il più grosso abita per conto suo.|le dita|i sensi;i denti;i re|Il pollice sta staccato dagli altri.
2|2|Trentadue soldati bianchi in una caverna rossa. / Lavorano solo quando la porta si apre e si chiude.|i denti|gli scacchi;le stelle;le pecore|Quando mastichi.
2|2|È tuo, ma lo usano gli altri molto più di te.|il nome|il denaro;l’ombrello;il segreto|Ti chiamano gli altri.
2|3|Batte tutta la vita e non fa mai male a nessuno. / Se si ferma, il danno è tuo.|il cuore|il martello;il tamburo;l’onda|Batte finché vivi.
2|3|Ne hai sempre uno in bocca e non lo mastichi. / Quando lo perdi non sai più che dire.|il filo del discorso|il dente;il chiodo;il sapore|Si perde il filo mentre si parla.
2|2|Cresce sulla testa e non è un pensiero, / si taglia e non fa male.|il capello|l’idea;l’erba;la febbre|Tagliare i capelli non duole.
2|3|Quando lo trattieni soffri, / quando lo perdi del tutto è finita. / Una piuma lo sposta, un gigante non lo regge un’ora.|il respiro|l’amore;il segreto;il peso|Nessuno trattiene il fiato per un’ora.
3|1|Arriva sempre e non è mai qui.|il domani|il treno;il ritardo;la posta|Quando arriva si chiama oggi.
3|2|Mi ammazzi quando non sai che fare, / e quando ti servo non ci sono.|il tempo|la noia;la mosca;il sonno|Si dice «ammazzare il tempo».
3|2|Dodici fratelli in fila, uno zoppo. / Ogni quattro anni guarisce un po’.|i mesi|le ore;gli apostoli;le scale|Febbraio, che negli anni bisestili ha un giorno in più.
3|1|Più ne hai, meno ne vedi davanti.|gli anni|i debiti;i figli;i capelli|Più anni hai, meno ne restano.
3|2|Non ha peso, eppure si porta. / Non si vede, eppure si nasconde. / Con il tempo cresce anche se mangi poco.|l’età|il segreto;il nome;il dolore|L’età si porta, e qualcuno la nasconde.
3|3|Quello che c’era non lo tocchi, quello che verrà non lo vedi. / Io sto in mezzo, e mentre lo dici non ci sono più.|l’adesso|il ponte;la porta;il sogno|Il presente passa mentre lo nomini.
3|2|Mi capovolgi e ricomincio da capo. / Ho una vita sottile e dentro soltanto deserto.|la clessidra|la formica;la bottiglia;la ballerina|La sabbia passa per la strettoia.
4|1|Porto la casa sulle spalle e non pago l’affitto.|la lumaca|il facchino;il soldato;la formica|Il guscio.
4|2|Tesso senza telaio, caccio senza correre, / e chi viene a trovarmi non se ne va.|il ragno|il pescatore;il sarto;il gatto|La ragnatela.
4|1|Ho gli aghi e non so cucire.|il riccio|il pino;il sarto;l’ape|Gli aculei.
4|2|Dormo con la testa in giù e mi alzo quando tu vai a letto.|il pipistrello|la civetta;la lampada;il guardiano|Animale notturno.
4|2|Prima striscio, poi dormo chiusa, poi volo. / Nessuno mi riconosce.|la farfalla|la rana;la nuvola;la strega|Bruco, crisalide, farfalla.
4|3|Lavora tutta l’estate per un oro che altri mangiano, / e muore se si difende.|l’ape|il contadino;la gallina;il minatore|L’ape muore quando punge.
4|2|Ho sette vite e ne passo sei a dormire.|il gatto|il re;il ghiro;l’orso|Il gatto dorme gran parte del giorno.
4|3|Indosso l’abito buono tutto l’anno / e vivo dove nessuno fa feste.|il pinguino|il cameriere;il corvo;il direttore|Il frac, in mezzo ai ghiacci.
4|2|Nessuno mi ha insegnato a leggere, / eppure vivo nei libri e li divoro.|il tarlo|il topo;lo studente;il segnalibro|L’insetto che scava la carta.
5|1|Sto all’inizio della notte e alla fine del pan. / Nel giorno ci sono una volta, in un anno due.|la lettera N|la lettera O;la stella;il sonno|Notte comincia per N, pan finisce per N; una N in «giorno», due in «anno».
5|2|Se mi dici, non ci sono più.|il silenzio|il segreto;la bugia;la sorpresa|Dire «silenzio» lo rompe.
5|2|Se lo tieni è uno, se lo dividi non c’è più.|il segreto|il pane;il numero uno;il cuore|Un segreto diviso non è un segreto.
5|3|Ho città senza case, fiumi senz’acqua, / foreste senza un albero.|la mappa|il sogno;il deserto;il re|Sono tutte disegnate.
5|2|Ha foglie e non è pianta, ha dorso e non è bestia. / Parla solo a chi tace.|il libro|il tavolo;il cammello;il carciofo|I fogli, il dorso della copertina.
5|3|Metà di dodici è sette, se mi scrivi alla romana e mi tagli a metà.|il numero XII|il numero dodici;il numero VII;lo zero|Tagliando XII in orizzontale, la metà di sopra è VII.
5|2|Più ne togli e più diventa grande.|il buco|il debito;la fame;la montagna|Togliendo terra il buco cresce.
5|1|Quale parola tutti leggono «sbagliato», / anche i professori?|sbagliato|difficile;ghiaccio;congiuntivo|Si scrive proprio «sbagliato».
5|3|Con me il re va in prigione, / senza di me torna fra i suoi.|lo scacco matto|la chiave;la guerra;la corona|Dopo lo scacco matto la partita finisce.
5|2|Viaggio per il mondo restando sempre nel mio angolo.|il francobollo|il ragno;la bussola;la bandiera|È incollato nell’angolo della busta.`.split('\n').map(l => { const [t, d, q, a, no, p] = l.split('|'); return { t: +t, d: +d, q: q.replace('… e', ' e'), a, no: no.split(';'), p }; });
scorta.banca('indovinelli', I);
