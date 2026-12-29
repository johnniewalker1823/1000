// I gruppi da imparare, dal più facile: [segno, suono, significato]. Le parole sono sanscrite, al tema o al nominativo come si trovano di solito citate.
const L = s => s.split(' ').map(x => x.split('=')), BASI = 'र न म त ग व ब क प ष ट ठ ड ढ ङ द ज च य घ ध भ स ख थ ल श ह ण छ झ ञ फ अ आ इ ई उ ऊ ए ऐ ओ औ ऋ'.split(' '), CIF = '१ २ ३ ४ ५ ६ ७ ८ ९ ०'.split(' ');
export const GRUPPI = [
  { n: 'Le prime cinque', d: 'Barra a destra e linea in alto: quasi tutte le lettere nascono così.', L: L('र=ra न=na म=ma त=ta ग=ga') },
  { n: 'Curve a sinistra', d: 'Una pancia attaccata alla barra.', L: L('व=va ब=ba क=ka प=pa ष=ṣa') },
  { n: 'Senza barra', d: 'Pendono dalla linea con un gambo corto.', L: L('ट=ṭa ठ=ṭha ड=ḍa ढ=ḍha ङ=ṅa द=da') },
  { n: 'Coppie da non confondere', d: 'घ e ध, भ e म: cambia l’attacco alla linea.', L: L('ज=ja च=ca य=ya घ=gha ध=dha भ=bha') },
  { n: 'Due parti', d: 'Prima la parte sinistra, poi il legame, poi la barra.', L: L('स=sa ख=kha थ=tha ल=la श=śa') },
  { n: 'Le più intricate', d: 'Un tratto lungo che gira più volte.', L: L('ह=ha ण=ṇa छ=cha झ=jha ञ=ña फ=pha') },
  { n: 'Vocali da sole', d: 'Si scrivono così quando la parola comincia con una vocale.', L: L('अ=a आ=ā इ=i ई=ī उ=u ऊ=ū') },
  { n: 'Vocali da sole, seconda parte', d: '', L: L('ए=e ऐ=ai ओ=o औ=au ऋ=ṛ') },
  { n: 'Vocali attaccate', d: 'La vocale diventa un segno attorno alla consonante. La i si scrive prima, ma si legge dopo.', s: 1, L: L('का=kā मि=mi नी=nī पु=pu भू=bhū कृ=kṛ') },
  { n: 'Vocali attaccate, in alto', d: '', s: 1, L: L('ते=te वै=vai गो=go सौ=sau दे=de यो=yo') },
  { n: 'Punti e segni', d: 'Il punto in alto è una nasale, i due punti un soffio, il taglio sotto toglie la a.', s: 1, L: L('तं=taṃ नः=naḥ हँ=ham̐ क्=k त्=t म्=m') },
  { n: 'Forme speciali', d: 'Con la u, la ū e la ṛ alcune lettere cambiano aspetto.', s: 1, L: L('रु=ru रू=rū हृ=hṛ शि=śi गृ=gṛ सु=su') },
  { n: 'Altre sillabe', d: '', s: 1, L: L('धै=dhai थि=thi ठी=ṭhī डु=ḍu बू=bū घो=gho लौ=lau णे=ṇe') },
  { n: 'Lettere unite', d: 'Senza vocale in mezzo, due consonanti si fondono. Alcune non si riconoscono più: vanno imparate.', s: 1, L: L('क्ष=kṣa ज्ञ=jña त्र=tra श्र=śra प्र=pra क्त=kta') },
  { n: 'Lettere unite, impilate', d: 'Una sotto l’altra, o una dentro l’altra.', s: 1, L: L('त्त=tta द्ध=ddha द्य=dya द्व=dva ह्म=hma ह्य=hya') },
  { n: 'Lettere unite, affiancate', d: 'La prima perde la barra e si appoggia alla seconda.', s: 1, L: L('स्त=sta स्थ=stha न्त=nta ष्ट=ṣṭa स्य=sya न्द=nda त्स=tsa') },
  { n: 'La r che si sposta', d: 'La r prima di una consonante vola in alto a destra; dopo, diventa un trattino sotto.', s: 1, L: L('र्म=rma ग्र=gra ब्र=bra द्र=dra श्च=śca') },
  { n: 'Le cifre', d: '', c: 1, L: L('१=1 २=2 ३=3 ४=4 ५=5 ६=6 ७=7 ८=8 ९=9 ०=0') },
  { n: 'Parole corte', d: 'Il corpo di tutte le lettere, poi una sola linea in alto.', p: 1, L: L('राम=rāma=Rāma नर=nara=uomo वन=vana=bosco जल=jala=acqua फल=phala=frutto देव=deva=dio गज=gaja=elefante दिन=dina=giorno') },
  { n: 'Parole in famiglia', d: '', p: 1, L: L('माता=mātā=madre पिता=pitā=padre योग=yoga=unione वेद=veda=sapere नदी=nadī=fiume राजा=rājā=re रानी=rānī=regina मुख=mukha=bocca गुरु=guru=maestro') },
  { n: 'Parole del mondo', d: '', p: 1, L: L('भूमि=bhūmi=terra वायु=vāyu=vento काल=kāla=tempo लोक=loka=mondo शिव=śiva=benevolo सुख=sukha=felicità ऋषि=ṛṣi=veggente भाषा=bhāṣā=lingua कमल=kamala=loto आकाश=ākāśa=spazio') },
  { n: 'Parole con lettere unite', d: '', p: 1, L: L('अग्नि=agni=fuoco पुत्र=putra=figlio मित्र=mitra=amico नेत्र=netra=occhio सूर्य=sūrya=sole चन्द्र=candra=luna धर्म=dharma=legge कर्म=karma=azione सत्य=satya=verità हस्त=hasta=mano') },
  { n: 'Parole difficili', d: '', p: 1, L: L('आत्मा=ātmā=sé ब्रह्म=brahma=assoluto शान्ति=śānti=pace ज्ञान=jñāna=conoscenza विद्या=vidyā=sapere मन्त्र=mantra=formula यज्ञ=yajña=sacrificio वृक्ष=vṛkṣa=albero रात्रि=rātri=notte पक्षी=pakṣī=uccello') },
  { n: 'Le più ardue', d: '', p: 1, L: L('अश्व=aśva=cavallo सिंह=siṃha=leone पुष्प=puṣpa=fiore अक्षर=akṣara=sillaba शब्द=śabda=suono दुःख=duḥkha=dolore बुद्ध=buddha=risvegliato विष्णु=viṣṇu=Viṣṇu कृष्ण=kṛṣṇa=nero पृथिवी=pṛthivī=terra लक्ष्मी=lakṣmī=fortuna संस्कृत=saṃskṛta=perfetto सरस्वती=sarasvatī=Sarasvatī') },
];
const SIL = GRUPPI.filter(g => g.s).flatMap(g => g.L.map(x => x[0]));
for (const g of GRUPPI) g.riv = g.p ? null : () => g.c ? CIF : g.s ? SIL : BASI;
export const TUTTI = GRUPPI.flatMap((g, i) => g.L.map(x => ({ s: x[0], t: x[1], w: x[2] || '', g: i }))), DI = Object.fromEntries(TUTTI.map(x => [x.s, x]));
