// Gli ostacoli, divisi in quattro viaggi. Ogni modo di passare dice che cosa serve (una o due cose) e a quale uso si riferisce:
// se l'oggetto è fatto proprio per quell'uso, è la strada solita; se no, è una trovata.
// via: [titolo, uso, che cosa serve («a b» una cosa, «a b+c» due cose), frase con {x} e {y}]
export const VIAGGI = { monte: ['Il passo di montagna', 'una baita dall’altra parte del valico'], castello: ['Il vecchio castello', 'la sala dell’archivio'], citta: ['La consegna di notte', 'l’ultimo piano di un palazzo'], mare: ['L’isola', 'la nave che passa al largo'] };
const D = [
  ['monte', 'torrente', 'Un torrente gelido', 'Largo tre metri, l’acqua arriva alla vita.', [
    ['Un ponte', 'ponte', 'lungo rigido regge', 'Appoggiare {x} da una riva all’altra e passarci sopra.'],
    ['A galla', 'galla', 'galla regge', 'Salire su, tenersi stretti e farsi portare di là: con {x} si può.'],
    ['Un sasso nel mezzo', 'riempie', 'peso rigido', 'Buttare in mezzo al torrente {x} e usarlo come sasso per saltare di là.'],
    ['All’asciutto', 'copre', 'molle ampio secco', 'Avvolgersi dalla vita in giù con {x} e guadare senza bagnarsi.'],
    ['Appesi al ramo', 'lega', 'lungo molle regge+aggancia', 'Legare insieme {x} e {y}, lanciare il gancio sul ramo e passare appesi.']]],
  ['monte', 'parete', 'Un gradone di roccia', 'Liscio, alto più di una persona.', [
    ['Appoggiato alla roccia', 'sale', 'lungo rigido regge', 'Appoggiare alla parete {x} e salire.'],
    ['Un gradino', 'sale', 'rigido regge', 'Spingere contro la roccia {x}, salirci sopra e arrivare al bordo.'],
    ['Lancio e tiro', 'lega', 'lungo molle regge+aggancia', 'Legare insieme {x} e {y}, lanciare il gancio in cima e tirarsi su.'],
    ['Appigli nuovi', 'scava', 'punta rigido', 'Scavare degli appigli nella roccia con {x} e arrampicarsi.'],
    ['Un rimbalzo', 'salta', 'elastico regge', 'Prendere la rincorsa e rimbalzare fino al bordo: per saltare c’è {x}.']]],
  ['monte', 'grotta', 'Una galleria buia', 'Cinquanta metri senza vedere niente.', [
    ['Una luce', 'luce', 'luce', 'Farsi luce con {x}.'],
    ['Il sole di rimbalzo', 'specchio', 'specchia', 'Dall’ingresso, mandare dentro la luce del sole con {x}.'],
    ['Un filo da seguire', 'lega', 'lungo molle', 'Fissare un capo all’ingresso e srotolare {x}: si ritrova sempre la strada.'],
    ['L’eco', 'suono', 'suono', 'Farsi guidare dall’eco: a ogni passo un colpo con {x}.'],
    ['Il bastone', 'tasta', 'lungo rigido', 'Tastare il terreno e le pareti con {x}.']]],
  ['monte', 'vespe', 'Un nido di vespe', 'Pende sul sentiero, all’altezza della testa.', [
    ['Il fumo', 'brucia', 'brucia', 'Dar fuoco a un pezzo e passare in mezzo al fumo: brucia {x}.'],
    ['Ben coperti', 'copre', 'ampio molle', 'Coprirsi dalla testa ai piedi con {x} e passare piano.'],
    ['Un’esca', 'mangia', 'buono', 'Lasciare lontano dal nido {x} e passare mentre le vespe sono là.'],
    ['Chiuse dentro', 'incolla', 'attacca', 'All’alba, quando dormono, tappare l’ingresso del nido con {x}.'],
    ['Sotto una campana', 'svuota', 'tiene rigido', 'Infilare il nido intero in un recipiente: ci sta dentro {x}.']]],
  ['monte', 'lupo', 'Un lupo sul sentiero', 'Ha fame, e non si sposta.', [
    ['Un boccone', 'mangia', 'buono', 'Lanciare lontano {x} e passare mentre mangia.'],
    ['Un fracasso', 'suono', 'suono', 'Spaventarlo facendo più rumore possibile con {x}.'],
    ['Negli occhi', 'luce', 'luce', 'Puntargli la luce negli occhi: di notte basta {x}.'],
    ['Al riparo', 'copre', 'ampio rigido', 'Avanzare piano tenendo davanti {x}.'],
    ['Più grandi di lui', 'copre', 'ampio molle', 'Alzare sopra la testa {x} per sembrare enormi.']]],
  ['monte', 'ghiaccio', 'Un laghetto ghiacciato', 'Il ghiaccio è sottile e scricchiola.', [
    ['Peso sparso', 'morbido', 'ampio regge', 'Stendersi sopra {x}: il peso si allarga e il ghiaccio tiene.'],
    ['Di traverso', 'ponte', 'lungo rigido', 'Tenere di traverso {x}: se il ghiaccio cede, resta appoggiato ai bordi.'],
    ['A prova di crepa', 'galla', 'galla', 'Strisciare con addosso {x}: se si finisce in acqua, si resta a galla.'],
    ['La corda di sicurezza', 'lega', 'lungo molle regge', 'Farsi tenere da riva: attorno alla vita {x}.'],
    ['Il più leggero passa', 'tasta', 'peso', 'Far scivolare avanti {x}: dove passa quel peso, passa anche una persona.']]],
  ['monte', 'rovi', 'Un muro di rovi', 'Spine lunghe un dito, per dieci metri.', [
    ['Un varco', 'taglia', 'taglia', 'Aprire un varco con {x}.'],
    ['Una passatoia', 'morbido', 'ampio morbido', 'Stendere sui rovi {x} e camminarci sopra.'],
    ['Schiacciati', 'riempie', 'peso', 'Rotolare o trascinare avanti {x} e schiacciare le spine.'],
    ['Rami spostati', 'tasta', 'lungo rigido', 'Spostare i rami uno alla volta con {x}.'],
    ['Una corazza', 'copre', 'ampio rigido', 'Spingersi avanti tenendo davanti al corpo {x}.']]],

  ['castello', 'ponte', 'Il ponte è alzato', 'Due funi lo tengono su. Sotto c’è il fossato.', [
    ['Giù le funi', 'taglia', 'taglia', 'Sporgersi, tagliare le funi con {x} e far cadere il ponte.'],
    ['Un gancio', 'lega', 'lungo molle+aggancia', 'Legare insieme {x} e {y}, agganciare il ponte e tirarlo giù.'],
    ['Come un messaggero', 'suono', 'suono', 'Annunciarsi come fa un messaggero, con {x}, e farsi aprire.'],
    ['Un altro ponte', 'ponte', 'lungo rigido regge', 'Lasciar perdere quello vero e gettare sul fossato {x}.'],
    ['A nuoto', 'galla', 'galla', 'Attraversare il fossato a nuoto, con {x} per stare a galla.']]],
  ['castello', 'guardia', 'La guardia dorme', 'Il corridoio è di pietra: ogni passo rimbomba.', [
    ['Passi muti', 'morbido', 'morbido', 'Camminare in silenzio mettendo sotto i piedi {x}.'],
    ['Un rumore altrove', 'suono', 'suono', 'Far rumore in fondo all’altro corridoio con {x} e passare mentre va a vedere.'],
    ['La colazione', 'mangia', 'buono', 'Lasciare nella stanza accanto {x}: si sveglia, sente il profumo e va.'],
    ['Travestimento', 'copre', 'ampio molle', 'Passare al buio sotto {x}, come un mobile coperto.'],
    ['Buio completo', 'svuota', 'tiene', 'Spegnere l’unica torcia rovesciandole sopra l’acqua: per portarla c’è {x}.']]],
  ['castello', 'porta', 'Una porta sprangata', 'Legno vecchio, serratura grossa, nessuna chiave.', [
    ['A spallate', 'colpisce', 'peso rigido', 'Prendere la rincorsa e sfondarla con {x}.'],
    ['Una leva', 'apre', 'rigido punta', 'Infilare sotto i cardini {x} e fare leva.'],
    ['La serratura', 'apre', 'sottile', 'Far girare la serratura con {x}.'],
    ['Un buco nel legno', 'taglia', 'taglia rigido', 'Aprire un passaggio nel legno con {x}.'],
    ['Alle fiamme', 'brucia', 'brucia', 'Appoggiare alla porta {x}, dargli fuoco e aspettare.']]],
  ['castello', 'frecce', 'Il pavimento a trappola', 'Chi pesta la lastra sbagliata fa partire le frecce.', [
    ['Tutte prima', 'riempie', 'peso', 'Trascinare sulle lastre {x} e far partire tutte le frecce prima di passare.'],
    ['Da lontano', 'tasta', 'lungo rigido', 'Premere le lastre da lontano con {x} e scoprire quelle sicure.'],
    ['Dietro un riparo', 'copre', 'ampio rigido', 'Passare tenendo di lato {x}: le frecce si piantano lì.'],
    ['Le fessure', 'semina', 'grani', 'Spargere a terra {x}: dove filtra nelle fessure, la lastra si muove.'],
    ['Al lampadario', 'lega', 'lungo molle regge+aggancia', 'Legare insieme {x} e {y}, agganciare il lampadario e passare sospesi.']]],
  ['castello', 'cane', 'Il cane da guardia', 'Grosso, sciolto, e abbaia già.', [
    ['Qualcosa da mangiare', 'mangia', 'buono', 'Offrirgli {x} e farselo amico.'],
    ['Riportalo!', 'gioca', 'elastico', 'Tirare in fondo al cortile {x}: corre a prenderlo.'],
    ['Al guinzaglio', 'lega', 'lungo molle', 'Legarlo alla colonna con {x}.'],
    ['Uno steccato', 'copre', 'ampio rigido', 'Tenere fra sé e il cane {x}, camminando lungo il muro.'],
    ['Pavimento scivoloso', 'mangia', 'unto', 'Ungere il pavimento con {x}: il cane pattina e resta indietro.']]],
  ['castello', 'allagato', 'La cantina allagata', 'Acqua nera fino al petto.', [
    ['Una barchetta', 'galla', 'galla regge', 'Attraversare la cantina a cavalcioni: a galla c’è {x}.'],
    ['Una passerella', 'ponte', 'lungo rigido regge', 'Posare da una scala all’altra {x} e passare.'],
    ['Secchio dopo secchio', 'svuota', 'tiene', 'Svuotare la cantina, un viaggio dopo l’altro, con {x}.'],
    ['Tappare la falla', 'incolla', 'attacca secco', 'Chiudere la crepa da cui entra l’acqua con {x} e aspettare che scoli.'],
    ['Un’isola', 'sale', 'rigido regge', 'Spingere avanti {x} e restarci in piedi sopra, un pezzo alla volta.']]],
  ['castello', 'finestra', 'La finestra sul cortile', 'Quattro metri fino alle pietre di sotto.', [
    ['Appesi e giù', 'lega', 'lungo molle regge', 'Legare alla colonna {x} e calarsi.'],
    ['Un atterraggio comodo', 'morbido', 'morbido ampio', 'Buttare di sotto {x} e saltarci sopra.'],
    ['Gradino per gradino', 'sale', 'lungo rigido regge', 'Calare fuori {x}, appoggiarlo al muro e scendere.'],
    ['Un salto e un rimbalzo', 'salta', 'elastico regge', 'Buttare di sotto {x}, saltare e rimbalzare.'],
    ['Lungo il cavo', 'appende', 'aggancia rigido', 'Agganciare al cavo che scende in cortile {x} e lasciarsi scivolare.']]],

  ['citta', 'cancello', 'Il cancello chiuso', 'Catena, lucchetto e punte di ferro in cima.', [
    ['Una leva', 'apre', 'rigido punta', 'Infilare nella catena {x} e torcere finché cede.'],
    ['Il lucchetto', 'apre', 'sottile rigido', 'Aprire il lucchetto con {x}.'],
    ['Sopra le punte', 'morbido', 'morbido', 'Mettere sulle punte {x} e scavalcare.'],
    ['Oltre il cancello', 'sale', 'lungo rigido regge', 'Appoggiare al cancello {x}, salire e saltare di là.'],
    ['Fra le sbarre', 'mangia', 'unto', 'Ungere le sbarre con {x} e scivolare in mezzo.']]],
  ['citta', 'telecamera', 'La telecamera', 'Gira piano, e non perde un angolo.', [
    ['Occhio tappato', 'incolla', 'attacca', 'Coprire l’obiettivo con {x}.'],
    ['Vede solo sé stessa', 'specchio', 'specchia', 'Mettere davanti all’obiettivo {x}.'],
    ['Abbagliata', 'luce', 'luce', 'Puntarle addosso {x}: vede tutto bianco.'],
    ['Voltata verso il muro', 'tasta', 'lungo rigido', 'Spingerla verso il muro, da sotto, con {x}.'],
    ['Nascosti', 'copre', 'ampio', 'Camminare piano, fermandosi quando gira, dietro {x}.']]],
  ['citta', 'buca', 'Lavori in corso', 'Una buca larga quanto la strada.', [
    ['Una passerella', 'ponte', 'lungo rigido regge', 'Posare sopra la buca {x} e passare.'],
    ['Un salto', 'salta', 'elastico regge', 'Rincorsa e rimbalzo: sul bordo della buca c’è {x}.'],
    ['Giù e su', 'lega', 'lungo molle regge', 'Legare alla transenna {x}, calarsi e risalire di là.'],
    ['Riempita', 'riempie', 'grani peso', 'Vuotare nella buca {x} e farne un gradino.'],
    ['La rampa', 'porta', 'ruote+rigido ampio', 'Prendere velocità con {x} e saltare dalla rampa: la fa {y}.']]],
  ['citta', 'salita', 'La salita con la cassa', 'Ottanta chili da portare in cima.', [
    ['Sulle ruote', 'porta', 'ruote', 'Caricare la cassa su qualcosa che corre: {x}.'],
    ['Tirata da sopra', 'lega', 'lungo molle regge', 'Salire, poi tirare su la cassa con {x}.'],
    ['Come una slitta', 'copre', 'ampio molle', 'Metterla su un telo e trascinarla: va bene {x}.'],
    ['Scivolosa', 'mangia', 'unto', 'Ungere il fondo della cassa con {x} e spingere.'],
    ['In due', 'tasta', 'lungo rigido regge', 'Appenderla in mezzo a {x} e portarla a spalla in due.']]],
  ['citta', 'gatto', 'Il gatto sul ramo', 'La signora non apre finché non scende.', [
    ['L’invito', 'mangia', 'buono', 'Farlo scendere con il profumo: in fondo al tronco c’è {x}.'],
    ['A prenderlo', 'sale', 'lungo rigido regge', 'Appoggiare al ramo {x} e salire a prenderlo.'],
    ['Al volo', 'morbido', 'ampio molle', 'Tendere sotto il ramo {x} e farlo saltare.'],
    ['La lucina', 'luce', 'luce', 'Fargli inseguire la luce lungo il tronco con {x}.'],
    ['L’ascensore', 'svuota', 'tiene+lungo molle', 'Far salire fino al ramo {x} tirando {y}, e aspettare che ci entri.']]],
  ['citta', 'idrante', 'L’idrante rotto', 'Un getto d’acqua chiude il marciapiede.', [
    ['Al riparo', 'copre', 'ampio secco', 'Attraversare il getto dietro {x}.'],
    ['Schiacciato', 'riempie', 'peso', 'Mettere sopra il getto {x}.'],
    ['Una toppa', 'incolla', 'attacca secco', 'Asciugare il tubo e chiudere la crepa con {x}.'],
    ['Con il coperchio', 'svuota', 'tiene rigido', 'Rovesciare sul getto {x} e passare di lato.'],
    ['Fasciato', 'asciuga', 'molle assorbe', 'Avvolgere stretto attorno al tubo {x} finché il getto cala.']]],
  ['citta', 'citofono', 'Il citofono non va', 'Chi deve aprire dorme al terzo piano.', [
    ['Una serenata', 'suono', 'suono', 'Suonare sotto la finestra con {x}.'],
    ['Una luce alla finestra', 'luce', 'luce', 'Far lampeggiare contro i vetri {x}.'],
    ['Contro i vetri', 'semina', 'grani', 'Tirare ai vetri una manciata presa da {x}.'],
    ['Il lampione', 'specchio', 'specchia', 'Mandargli in faccia la luce del lampione con {x}.'],
    ['Una palla al terzo piano', 'gioca', 'elastico', 'Far rimbalzare contro la finestra {x}.']]],

  ['mare', 'falla', 'Una falla nella barca', 'L’acqua entra più in fretta di quanto esce.', [
    ['Una toppa', 'incolla', 'attacca', 'Chiudere la falla con {x}.'],
    ['Fuori l’acqua', 'svuota', 'tiene', 'Buttare fuori l’acqua senza fermarsi mai, con {x}.'],
    ['Un tappo', 'morbido', 'morbido', 'Spingere dentro la falla {x} e premere forte.'],
    ['Non affonda', 'galla', 'galla', 'Legare al fianco della barca {x}: anche piena, resta su.'],
    ['Una fascia sotto lo scafo', 'copre', 'ampio secco', 'Passare sotto lo scafo {x}, legarlo stretto e coprire la falla.']]],
  ['mare', 'bonaccia', 'Niente vento, niente motore', 'La barca è ferma da un’ora.', [
    ['A forza di braccia', 'rema', 'lungo rigido', 'Remare con {x}.'],
    ['Una vela', 'copre', 'ampio molle', 'Tenere alzato {x} e aspettare il primo soffio.'],
    ['A pagaiate', 'rema', 'ampio rigido', 'Spingere indietro l’acqua con {x}.'],
    ['Un segnale col sole', 'specchio', 'specchia', 'Far segnali con {x} a un peschereccio e farsi trainare.'],
    ['Di scoglio in scoglio', 'lega', 'lungo molle+aggancia', 'Legare insieme {x} e {y}, agganciare uno scoglio e tirarsi avanti.']]],
  ['mare', 'squalo', 'Una pinna fra la barca e la riva', 'Gira in tondo. Alla riva mancano cento metri.', [
    ['Il suo pranzo', 'mangia', 'buono', 'Buttare dall’altra parte {x} e andare.'],
    ['Fuori dall’acqua', 'galla', 'galla regge', 'Raggiungere la riva senza toccare l’acqua, su {x}.'],
    ['Colpi sott’acqua', 'suono', 'suono', 'Battere sott’acqua {x} finché si allontana.'],
    ['A distanza', 'tasta', 'lungo rigido', 'Spingerlo sul muso, da lontano, con {x}.'],
    ['Una gabbia', 'pesca', 'ampio regge', 'Nuotare tenendo fra sé e lo squalo {x}.']]],
  ['mare', 'sabbie', 'Le sabbie mobili', 'Già alle caviglie, dopo due passi.', [
    ['Peso sparso', 'morbido', 'ampio', 'Sdraiarsi sopra {x} e strisciare.'],
    ['Tirati fuori', 'lega', 'lungo molle regge', 'Legare alla palma {x} e tirarsi, un braccio alla volta.'],
    ['Una passerella', 'ponte', 'lungo rigido regge', 'Stendere sulla sabbia {x} e passare.'],
    ['Come nell’acqua', 'galla', 'galla', 'Nella sabbia piena d’acqua si galleggia: abbracciare {x}.'],
    ['Sabbia asciutta', 'riempie', 'grani', 'Rovesciare davanti ai piedi {x}: asciutta, regge.']]],
  ['mare', 'alghe', 'Gli scogli coperti di alghe', 'Si scivola a ogni passo, e sotto ci sono le onde.', [
    ['Terreno ruvido', 'semina', 'grani', 'Spargere sulle alghe {x} e camminare.'],
    ['Raschiate via', 'taglia', 'taglia', 'Raschiare via le alghe con {x}.'],
    ['Un bastone', 'tasta', 'lungo rigido', 'Puntellarsi fra uno scoglio e l’altro con {x}.'],
    ['Un corrimano', 'lega', 'lungo molle regge', 'Tendere fra due scogli {x} e tenersi.'],
    ['Asciugate', 'asciuga', 'assorbe', 'Asciugare la roccia dove si mettono i piedi con {x}.']]],
  ['mare', 'sete', 'Niente acqua da bere', 'Solo palme, sabbia e una nuvola lontana.', [
    ['La pioggia', 'svuota', 'tiene', 'Aspettare la nuvola e raccogliere la pioggia: dentro {x}.'],
    ['Un imbuto grande', 'copre', 'ampio secco', 'Stendere fra due palme {x} e far colare la rugiada nel mezzo.'],
    ['L’erba all’alba', 'asciuga', 'assorbe', 'Passare sull’erba bagnata {x} e strizzare.'],
    ['Aprire un cocco', 'taglia', 'taglia', 'Aprire le noci di cocco con {x}.'],
    ['Rompere un cocco', 'colpisce', 'peso', 'Rompere le noci di cocco con {x}.']]],
  ['mare', 'nave', 'La nave è lontana', 'Passa adesso. Bisogna farsi vedere.', [
    ['Lampi di sole', 'specchio', 'specchia', 'Mandare lampi di sole verso il ponte con {x}.'],
    ['Il fumo', 'brucia', 'brucia', 'Accendere un fuoco che faccia molto fumo: brucia {x}.'],
    ['Una bandiera', 'copre', 'ampio molle', 'Sventolare dallo scoglio più alto {x}.'],
    ['Un richiamo', 'suono', 'suono', 'Farsi sentire con {x}: sull’acqua il suono corre.'],
    ['Una bandiera in cima', 'tasta', 'lungo rigido+molle', 'Legare in cima a {x} qualcosa che sventola: {y}.']]],
];
export const OST = Object.fromEntries(D.map(([g, id, n, d, V]) => [id, { id, g, n, d, vie: V.map(([t, k, s, f]) => ({ t, k, s: s.split('+').map(x => x.split(' ')), f })) }]));
export const TUTTI = Object.keys(OST);
