// caso: titolo, fatti, esito
import { scorta } from '../../js/scorta.js';
export const CASI = [
  ['Il furto alla gioielleria Orsi', 'Nella notte sono spariti dodici anelli dalla gioielleria Orsi. L’accusato è il ragazzo delle consegne, che aveva una copia della chiave.', 'La chiave, si scoprirà, l’aveva anche il testimone.'],
  ['L’incendio del magazzino', 'Un magazzino di tessuti è bruciato in un’ora. L’accusato è l’ex socio, che aveva litigato con il proprietario una settimana prima.', 'Il proprietario aveva raddoppiato l’assicurazione tre giorni prima dell’incendio.'],
  ['L’aggressione al notaio', 'Il notaio Ferri è stato colpito alle spalle davanti allo studio. L’accusato è il nipote, unico erede.', 'Il testamento, quella sera, il notaio lo stava per cambiare a sfavore del testimone.'],
  ['Il quadro scambiato', 'Il museo ha scoperto che un piccolo paesaggio del Seicento è una copia. L’accusato è il restauratore che l’aveva avuto in mano per ultima.', 'La copia era appesa già da mesi, e il testimone lo sapeva.'],
  ['L’auto nel canale', 'Un’auto aziendale è finita nel canale con dentro i registri contabili. L’accusato è il contabile, che dice di averla prestata.', 'I registri mancanti portavano la firma del testimone.'],
  ['La cassaforte del circolo', 'Dalla cassaforte del circolo nautico mancano quarantamila euro. L’accusato è il custode, l’unico in servizio quella notte.', 'La combinazione era stata cambiata due volte in un mese, sempre dalla stessa mano.'],
];
// frase falsa | precisazione | prova | testo della prova | crollo
export const BUGIE = `Era una notte di luna piena, si vedeva benissimo.|La luna era alta sopra il campanile. Per quello l’ho riconosciuto.|Almanacco|Quella notte c’era luna nuova: nessuna luna in cielo.|La luna… forse era un lampione. Non lo so più.
Ho sentito suonare le {h} dal campanile, quindi l’ora è sicura.|Ho contato i rintocchi, uno per uno.|Lettera del parroco|Le campane sono ferme per restauro da tre settimane.|Allora l’ho letta… no, me l’ha detta qualcuno.
L’ho visto dalla finestra della mia cucina.|La cucina dà proprio sulla strada.|Pianta dell’appartamento|La cucina ha una sola finestra, sul cortile interno.|Non era la cucina. Non ero in casa, va bene?
Aveva una giacca {col}, ne sono sicuro.|L’ho notata perché quel colore spicca anche da lontano.|Perizia sulla vista|Il testimone non distingue i colori dalla nascita.|Il colore me l’hanno suggerito prima di entrare.
Pioveva a dirotto, avevo l’ombrello aperto.|Ero bagnato fradicio, quando sono rientrato.|Bollettino meteo|Cielo sereno e nessuna pioggia per tutta la settimana.|Ho confuso le sere. O forse mi sono confuso su tutto.
Sono arrivato con l’autobus delle {h} e {m}.|La linea 9, quella che prendo sempre.|Avviso dell’azienda trasporti|Quel giorno la linea 9 era sospesa per sciopero dalla mattina.|Mi ha accompagnato una persona. Non posso dire chi.
Gli ho parlato al telefono pochi minuti prima.|Ho chiamato io, dal mio cellulare.|Tabulati telefonici|Dal telefono del testimone nessuna chiamata dalle 18 in poi.|Volevo solo sembrare credibile.
Ero solo, non c’era nessun altro con me.|Nessuno. Ero uscito a fare due passi.|Scontrino del bar|Alle {h} il testimone ha pagato due cene, tavolo per due.|Va bene, non ero solo. Ma lasciate fuori quella persona.
Non l’avevo mai visto prima di quella sera.|Mai. Un perfetto sconosciuto.|Fotografia|Il testimone e l’accusato abbracciati a un matrimonio, due anni fa.|Lo conosco. Mi deve dei soldi da allora.
È scappato di corsa verso la stazione.|Correva forte, come un atleta.|Cartella clinica|Quella settimana l’accusato aveva una gamba ingessata.|Non correva. Non so nemmeno se era lui.
L’ho riconosciuto dalla voce: ha gridato il mio nome.|L’ho sentito distintamente, ero vicino.|Apparecchio acustico|L’apparecchio del testimone era in riparazione quel giorno.|Non ho sentito niente. Ho immaginato che avesse gridato.
La porta era chiusa a chiave, l’ho controllata io.|Ho girato la maniglia due volte.|Fattura del fabbro|La serratura era stata tolta il giorno prima e montata il giorno dopo.|La porta era aperta. Ci sono entrato.
Teneva il coltello nella mano destra.|La destra, lo rivedo ancora.|Certificato medico|L’accusato ha la mano destra paralizzata da un incidente.|Il coltello non c’era. L’ho aggiunto io.
Ero a non più di dieci metri da lui.|Dieci metri, forse meno. Dall’altro lato della strada.|Rilievi della polizia|Fra il punto indicato dal testimone e la porta ci sono {dist} metri.|Da lì vedevo solo un’ombra.
Il lampione davanti all’ingresso era acceso.|Illuminava tutto, come di giorno.|Registro del Comune|Lampione di {via}: guasto segnalato da dieci giorni, non riparato.|Era buio. Non ho visto nessuna faccia.
Ho chiamato subito la polizia.|Appena ho visto, ho preso il telefono.|Registro della centrale|La chiamata del testimone è arrivata due ore e mezza dopo i fatti.|Prima dovevo mettere via una cosa. Una cosa mia.
Non bevo, ero lucidissimo.|Sono astemio da sempre.|Verbale dell’agente|L’agente annota un forte odore di vino e passi incerti del testimone.|Avevo bevuto. Un po’. Molto.
Ho visto l’auto dell’accusato parcheggiata lì davanti.|La sua, targa e tutto.|Ricevuta dell’officina|L’auto dell’accusato era smontata in officina dal lunedì al venerdì.|Era un’auto simile. La targa me l’hanno data dopo.
Il negozio accanto era ancora aperto, c’era gente.|C’era fila alla cassa.|Cartello di chiusura|Il negozio accanto era chiuso per lutto tutto il giorno.|Non c’era nessuno. Solo io.
Ero appena tornato dalle ferie, in treno.|Il treno del pomeriggio, sono sceso con la valigia.|Foglio delle presenze|Il testimone risulta al lavoro tutta la settimana, senza assenze.|Non ero in ferie. Sorvegliavo quel posto da giorni.
Ha rotto il vetro da fuori, l’ho sentito.|Un colpo secco, dalla strada.|Foto della scientifica|I pezzi di vetro sono tutti fuori, sul marciapiede.|Il vetro si è rotto da dentro. Dentro c’ero io.
Il cane del custode ha abbaiato per tutto il tempo.|Un baccano terribile.|Ricevuta del veterinario|Il cane del custode era ricoverato in clinica da due giorni.|Era silenzio. Fin troppo.`.split('\n').map(x => x.split('|'));
// frase vera e precisazione: nessuna prova la tocca
export const VERE = `Abito nel quartiere da nove anni.|Al numero 14, secondo piano.
Quella sera avevo finito tardi di lavorare.|Una consegna urgente, può chiedere al mio capo.
Mi sono fermato ad allacciarmi una scarpa.|Per questo mi trovavo lì, fermo.
Ho sentito un rumore metallico.|Come un secchio che cade.
In strada c’era poca gente.|Qualche coppia, un signore con il giornale.
Ho pensato subito che qualcosa non andasse.|È una sensazione, non so spiegarla meglio.
La persona che ho visto era più alta di me.|Di una spanna, direi.
Ha guardato indietro una volta sola.|Un attimo, poi ha proseguito.
Io non ho mai avuto problemi con la legge.|Una multa, anni fa. L’ho pagata.
Ne ho parlato con mia sorella il giorno dopo.|Mi ha consigliato lei di presentarmi.
Non ho ricevuto denaro per essere qui.|Né denaro né promesse.
Conosco bene quella strada.|La faccio a piedi quasi ogni giorno.
C’era odore di benzina.|Veniva dal garage in fondo.
Ho avuto paura, lo ammetto.|Chiunque ne avrebbe avuta.
Sono rimasto fermo per un po’.|Un minuto, forse due.
Teneva qualcosa sotto il braccio.|Un pacco, o una borsa piegata.
La saracinesca era abbassata a metà.|Non del tutto, si passava chinandosi.
Poi sono tornato a casa per la strada più lunga.|Non volevo incrociarlo.
Ho dormito male, quella notte.|Mi sono alzato tre volte.
Portava un cappello.|Scuro, calato sulla fronte.`.split('\n').map(x => x.split('|'));
export const INUTILI = [['Contratto d’affitto', 'L’accusato paga l’affitto regolarmente da quattro anni.'], ['Lettera anonima', 'Dice soltanto: «Guardate meglio». Nessuna impronta.'], ['Biglietto del cinema', 'Trovato in strada, di uno spettacolo del mese prima.'], ['Curriculum dell’accusato', 'Tre lavori in dieci anni, nessuna lamentela.'], ['Guanto di lana', 'Taglia media, senza nome, trovato a due isolati.'], ['Elenco dei vicini', 'Undici famiglie nello stabile, tre in vacanza.']];
scorta.banca('contro', BUGIE);
