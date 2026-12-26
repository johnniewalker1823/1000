// La scuola: sette passi che si fanno toccando. vedi = lettere e figure in fila; scelte, oppure lettere da dividere con uno spazio.
export const LEZIONI = [
  { t: 'Un rebus si legge ad alta voce: le lettere si dicono, le figure si chiamano per nome. Qui c’è una <b>M</b>, poi un <b>ago</b>. Che parola viene?', vedi: ['M', 'ago'], fig: { ago: 'sewing-needle' }, scelte: ['ago', 'mago', 'magro'], giusta: 1, poi: 'Sì: M + ago = mago. Lettera e figura, una attaccata all’altra.', no: 'Di’ prima la lettera, poi il nome della figura.' },
  { t: 'Le lettere possono stare prima e anche dopo. Si legge sempre da sinistra a destra.', vedi: ['C', 'ape', 'LLI'], scelte: ['capanne', 'cappelli', 'capelli'], giusta: 2, poi: 'Sì: C + ape + LLI = capelli.', no: 'C, poi il nome dell’insetto, poi LLI.' },
  { t: 'A volte non ci sono lettere: due figure di seguito bastano. Un <b>re</b>, poi il <b>mare</b>.', vedi: ['re', 'mare'], fig: { mare: 'big-wave' }, scelte: ['remare', 'reame', 'marea'], giusta: 0, poi: 'Sì: re + mare = remare. Un rebus senza lettere si chiama muto.', no: 'Unisci i due nomi senza aggiungere niente.' },
  { t: 'Ecco il trucco vero. Qui si legge <b>S tavola</b>, che non vuol dire niente. Ma se sposti lo spazio diventa una frase. Tocca il punto dove metterlo.', vedi: ['S', 'tavola'], lettere: 'STAVOLA', tagli: 5, poi: '«Stavo là». Le lettere non si sono mosse: è cambiato solo lo spazio.' },
  { t: 'Sotto ogni rebus c’è un <b>diagramma</b>: dice quante lettere ha ogni parola della frase. Qui si legge <b>treno MI</b>, e il diagramma dice <b>3 4</b>. Dove va lo spazio?', vedi: ['treno', 'MI'], lettere: 'TRENOMI', tagli: 3, poi: '«Tre nomi»: tre lettere, poi quattro. Il diagramma aiuta a capire dove tagliare.' },
  { t: 'C’è un altro tipo di rebus: conta <b>che cosa succede</b>. Chi porta le lettere si chiama così. <b>TO</b> mette un vaso su un tavolo, e il vaso è <b>RO</b>. Che cosa fa TO?', scena: 'topo', scelte: ['TO vede RO', 'TO pone RO', 'TO vaso RO'], giusta: 1, poi: '«TO pone RO», e spostando lo spazio: «topo nero».', no: 'Serve un verbo che voglia dire «mette».' },
  { t: 'Ultima cosa. Accenti, apostrofi e maiuscole non contano. Nella scena ci sono <b>latte</b> e <b>SA</b>. Che frase è?', vedi: ['latte', 'SA'], scelte: ['Latte salato', 'La tessa', 'L’attesa'], giusta: 2, poi: 'Sì: latte SA = L’attesa. Ora puoi provare con una scena vera.', no: 'Leggi tutto attaccato, poi cerca dove mettere lo spazio.' },
];
export const PAROLE = [
  ['Grafemi', 'Le lettere scritte sopra le cose. Dicono quali cose contano, e di solito sono anche un pezzo della frase. Vicine fra loro ce ne sono al massimo tre: meno sono, più il rebus è elegante.'],
  ['Chiave', 'Una cosa della scena insieme con le sue lettere, per esempio «FA rosa».'],
  ['Prima lettura', 'Tutte le chiavi lette in fila, da sinistra a destra. Non deve avere senso.'],
  ['Seconda lettura', 'Le stesse lettere, con gli spazi in altri punti: è la frase risolutiva, cioè la soluzione.'],
  ['Diagramma', 'I numeri sotto la scena. Dicono quante lettere ha ogni parola. Le riviste di solito danno solo quello della frase; qui puoi avere anche quello della prima lettura.'],
  ['Rebus di denominazione', 'Basta dire il nome delle cose. Si chiama anche statico.'],
  ['Rebus di relazione', 'Bisogna dire che cosa fa, o com’è, chi porta le lettere: «TO pone RO». Si chiama anche dinamico.'],
  ['Rebus muto', 'Non ha lettere. Un asterisco indica le cose da nominare, e a volte manca anche quello.'],
  ['Una buona soluzione', 'Le parole della prima lettura non devono essere parenti di quelle della frase, altrimenti la sorpresa si perde.'],
];
export const FONTE = 'Fonte delle regole: voce «Rebus» di Wikipedia in italiano, it.wikipedia.org/wiki/Rebus, testo con licenza CC BY-SA. I rebus e le scene sono originali.';
