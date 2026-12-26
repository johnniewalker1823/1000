// La storia: persone, tappe, sfide, chi si incontra per strada. File puro.
// Riga di dialogo: persona/espressione: testo · senza nome è il racconto · ? risposta > segno · [segno] o [!segno] davanti = solo se.
const A = (o) => ({ sport: 0, g: '#4a4a52', ...o });
export const G = {
  noa: { nome: 'Noa', ruolo: 'Quindici anni, Riva Bassa', col: '#5fe0b0', A: A({ f: 0, eta: 15, p: '#d9a078', h: '#2a1c18', t: 'caschetto', a: 'giacca', c: '#c8583c', c2: '#efe4cc', g: '#3f5560', giacca: 1, sp: .82, alt: .93 }) },
  tilde: { nome: 'Zia Tilde', ruolo: 'Ripara reti', col: '#ffc89a', A: A({ f: 1, eta: 54, p: '#d49a72', h: '#6a5a50', t: 'raccolti', a: 'grembiule', c: '#3f6f80', c2: '#efe6d2', go: 1, g: '#3f6f80', grembiule: 1 }) },
  osanna: { nome: 'Osanna Veltri', ruolo: 'Ha scritto il Quaderno', col: '#d8c0f0', A: A({ f: 1, eta: 63, p: '#ecc8a8', h: '#e4ded6', t: 'treccia', a: 'giacca', c: '#5a5a7a', c2: '#efe6d8', g: '#4a4038', giacca: 1, occ: 1 }) },
  livia: { nome: 'Livia Sorel', ruolo: 'Cammina per il Consorzio', col: '#8fd0ff', A: A({ f: 1, eta: 16, p: '#8a5a3c', h: '#1a1210', t: 'coda', a: 'giacca', c: '#2f5a8a', c2: '#f0e6d0', g: '#2c3444', giacca: 1, sp: .9, alt: .95 }) },
  brandt: { nome: 'Amedeo Brandt', ruolo: 'Dirige il Consorzio dei Pascoli', col: '#e0b080', A: A({ f: 0, eta: 58, p: '#e0ac86', h: '#8a8078', t: 'stempiati', a: 'giacca', c: '#5c4632', c2: '#d8ccb4', g: '#3c342c', giacca: 1, baffi: 1, sp: 1.1 }) },
  nedo: { nome: 'Nedo', ruolo: 'Soglia delle Barene. Raccoglie il sale', col: '#a8e0d8', A: A({ f: 0, eta: 71, p: '#b8805a', h: '#dcd6cc', t: 'stempiati', a: 'maglione', c: '#4f7a78', g: '#5a5040', cap: 'coppola', cc: '#6a5a44', barba: 1 }) },
  iride: { nome: 'Iride', ruolo: 'Soglia di Molini. Mugnaia', col: '#ffe08a', A: A({ f: 1, eta: 38, p: '#efc8a4', h: '#c07838', t: 'mossi', a: 'grembiule', c: '#c89a3c', c2: '#fbf4e4', go: 1, g: '#c89a3c', grembiule: 1 }) },
  saverio: { nome: 'Saverio', ruolo: 'Soglia del Bosco. Carbonaio', col: '#b8d89a', A: A({ f: 0, eta: 47, p: '#c08c64', h: '#241c18', t: 'corti', a: 'maglione', c: '#4a5a3a', g: '#38322c', barba: 1, sp: 1.12, alt: 1.05 }) },
  marzia: { nome: 'Marzia', ruolo: 'Soglia dei Calanchi. Cava la pietra', col: '#ffa884', A: A({ f: 1, eta: 34, p: '#a86c48', h: '#1c1412', t: 'ricci', a: 'maglietta', c: '#b8502c', g: '#5a4638', sp: 1.05 }) },
  ottone: { nome: 'Ottone', ruolo: 'Soglia delle Grotte. Accompagna sottoterra', col: '#c8c0e8', A: A({ f: 0, eta: 60, p: '#e4c0a4', h: '#a49c94', t: 'corti', a: 'giacca', c: '#6a5a8a', c2: '#d8d0e0', g: '#3a3444', giacca: 1, occ: 1 }) },
  selene: { nome: 'Selene', ruolo: 'Soglia del Lago. Traghetta', col: '#9ae0f0', A: A({ f: 1, eta: 29, p: '#f2d0b4', h: '#4a3a34', t: 'lunghi', a: 'maglione', c: '#3f8a9a', g: '#2c4450' }) },
  berta: { nome: 'Berta', ruolo: 'Soglia della Brughiera. Pastora', col: '#e8a8c0', A: A({ f: 1, eta: 51, p: '#d8a07c', h: '#8a6a50', t: 'treccia', a: 'maglione', c: '#8a4a64', g: '#4a4038', sp: 1.1 }) },
  ada: { nome: 'Ada', ruolo: 'La più vecchia di Ultimacasa', col: '#f0d8b8', A: A({ f: 1, eta: 88, p: '#e8c4a4', h: '#f4f0ea', t: 'raccolti', a: 'maglione', c: '#6a4a5a', go: 1, g: '#4a3844', alt: .88 }) },
  bimbo: { nome: 'Pepe', ruolo: 'Conta le barche', col: '#ffd070', A: A({ f: 0, eta: 9, p: '#c88c64', h: '#2c1c14', t: 'spettinati', a: 'maglietta', c: '#e8b03c', g: '#4f6a80', alt: .72 }) },
  mugnaio: { nome: 'Folco', ruolo: 'Porta i sacchi', col: '#d8d0b0', A: A({ f: 0, eta: 44, p: '#e4b48c', h: '#8a5a34', t: 'corti', a: 'maglietta', c: '#e4dcc8', g: '#6a5a48', sp: 1.12 }) },
  vecchia: { nome: 'Clelia', ruolo: 'Insegna ai bambini', col: '#e8b8d8', A: A({ f: 1, eta: 66, p: '#e8c0a0', h: '#b8a89c', t: 'caschetto', a: 'giacca', c: '#7a4a7a', go: 1, g: '#5a3a5c', giacca: 1 }) },
  scalpellina: { nome: 'Dina', ruolo: 'Scalpellina', col: '#f0b898', A: A({ f: 1, eta: 41, p: '#b87c54', h: '#3a241c', t: 'coda', a: 'grembiule', c: '#8a5a44', c2: '#c8b090', grembiule: 1, g: '#5a4a40' }) },
  pescatore: { nome: 'Remo', ruolo: 'Pesca sul pontile', col: '#a8d0c0', A: A({ f: 0, eta: 62, p: '#d49c74', h: '#c4bcb0', t: 'stempiati', a: 'maglione', c: '#5a7a6a', g: '#44504c', baffi: 1 }) },
  guida: { nome: 'Ruben', ruolo: 'Guida del ghiacciaio', col: '#b8c8f0', A: A({ f: 0, eta: 33, p: '#b07c58', h: '#1c1614', t: 'corti', a: 'giacca', c: '#c84a3c', c2: '#f0e8dc', g: '#2c3440', giacca: 1, barba: 1 }) },
};
const V = (nome, ruolo, col, o) => ({ nome, ruolo, col, A: A(o) });
Object.assign(G, {
  viand1: V('Gemma', 'Studia gli uccelli', '#c8e89a', { f: 1, eta: 24, p: '#f0c8a8', h: '#8a4a20', t: 'mossi', a: 'giacca', c: '#6a8a4a', c2: '#f0e8d0', giacca: 1 }),
  viand2: V('Duilio', 'Pastore senza gregge', '#e8c890', { f: 0, eta: 56, p: '#c88c60', h: '#a89c90', t: 'corti', a: 'maglione', c: '#7a5a3c', barba: 1 }),
  viand3: V('Teo', 'Garzone al mulino', '#a8d8f0', { f: 0, eta: 17, p: '#e8b890', h: '#c88a3c', t: 'spettinati', a: 'maglietta', c: '#4a8aa8' }),
  viand4: V('Orsola', 'Raccoglie funghi', '#e0b0a0', { f: 1, eta: 59, p: '#e4b490', h: '#6a5a54', t: 'raccolti', a: 'maglione', c: '#8a5040', go: 1, g: '#5c4438' }),
  viand5: V('Ivo', 'Segue le tracce', '#b8c890', { f: 0, eta: 29, p: '#8a5a3c', h: '#181210', t: 'ricci', a: 'giacca', c: '#4f5a34', c2: '#c8bc94', giacca: 1 }),
  viand6: V('Rosalba', 'Guardia del Consorzio', '#f0a890', { f: 1, eta: 31, p: '#d49870', h: '#2c1c18', t: 'corti', a: 'giacca', c: '#5c4632', c2: '#d8ccb4', giacca: 1 }),
  viand7: V('Cosma', 'Cerca fossili', '#e8d8a0', { f: 0, eta: 48, p: '#c4885c', h: '#5a4a40', t: 'stempiati', a: 'maglietta', c: '#c89a5c', occ: 1 }),
  viand8: V('Nives', 'Corre nei calanchi', '#ffc0a8', { f: 1, eta: 22, p: '#a87048', h: '#1c1412', t: 'treccia', a: 'maglietta', c: '#d8603c', g: '#3c3c4a' }),
  viand9: V('Bruno e la lampada', 'Disegna le grotte', '#d0c0f0', { f: 0, eta: 37, p: '#e8c0a0', h: '#3a2c28', t: 'mossi', a: 'giacca', c: '#4c4468', c2: '#e0d8e8', giacca: 1 }),
  viand10: V('Greta', 'Cresce cani da pastore', '#f0b8c8', { f: 1, eta: 26, p: '#f0ccb0', h: '#d8a850', t: 'coda', a: 'maglione', c: '#7a4a6a' }),
  viand11: V('Zeno', 'Suona il corno', '#c0d0a8', { f: 0, eta: 65, p: '#d09870', h: '#d8d0c4', t: 'corti', a: 'maglione', c: '#6a6a40', cap: 'coppola', cc: '#5a4a38', baffi: 1 }),
});
// le otto Soglie e gli altri incontri. car: foga (guarda più alle forze dell’altro), attesa (ama i colpi preparati), cura (protegge i suoi)
export const LOTTE = {
  livia1: { chi: 'livia', sq: ['brezza', 'lucerna'], ab: 'Colpisce subito e non si guarda indietro.', car: { foga: .25 }, liv: 0 },
  marea: { chi: 'nedo', reg: 'marea', sq: ['lentana', 'salmastro', 'giunchina', 'gorgana'], ab: 'Aspetta che la marea faccia il lavoro per lui.', car: { cura: .1 }, soglia: 1, consiglio: 'Il vento solleva l’acqua, e chi vola non si bagna. Guarda dove arriva l’onda, e lasciaci lui.' },
  pale: { chi: 'iride', reg: 'pale', sq: ['refola', 'ghiandina', 'lucerna', 'nocchia'], ab: 'Prepara i colpi contando i giri della pala.', car: { attesa: 1.5 }, soglia: 1, consiglio: 'Ogni due giri tutti scorrono: prepara il colpo dove l’altro sarà, non dove è adesso.' },
  livia2: { chi: 'livia', sq: ['brezza', 'coccia', 'lucerna', 'cornetta'], ab: 'Colpisce subito, ma adesso dà anche il cambio.', car: { foga: .2 } },
  silenzio: { chi: 'saverio', reg: 'silenzio', sq: ['setolara', 'corteccia', 'fogliarda', 'cornalta'], ab: 'Non spreca un gesto. Quando prepara, colpisce.', car: { attesa: 2.5 }, soglia: 1, consiglio: 'Qui i colpi rapidi valgono poco. Prepara, e quando prepara lui fatti trovare altrove.' },
  brandt: { chi: 'brandt', sq: ['dolmena', 'ginestrone', 'morena', 'coccia'], ab: 'Tiene la posizione. Non si sposta quasi mai.', car: { cura: .2 }, consiglio: 'I suoi stanno fermi: i colpi preparati li prendono sempre. Ma quando si chiudono, aspetta.' },
  sete: { chi: 'marzia', reg: 'sete', sq: ['meriggia', 'duna', 'arsura', 'ginestrone'], ab: 'Risparmia, poi spende tutto insieme.', car: { attesa: 1 }, soglia: 1, consiglio: 'Il fiato è poco: chi non fa mosse ne rende. Conta il suo prima di decidere il tuo.' },
  frana: { chi: 'ottone', reg: 'frana', sq: ['geoda', 'drusa', 'cunicola', 'vesperina'], ab: 'Sa sempre quale posto sarà chiuso fra due giri.', car: { cura: .15 }, soglia: 1, consiglio: 'Con due soli posti non si scappa: servono creature che spostano, attirano o coprono le altre.' },
  riflesso: { chi: 'selene', reg: 'riflesso', sq: null, ab: 'Usa la tua squadra. Dimmi come giochi e ti dirà chi sei.', car: {}, soglia: 1, consiglio: 'Ha le tue stesse creature. Scegli una squadra che sai usare tu meglio di chiunque.' },
  livia3: { chi: 'livia', reg: 'schiera', sq: ['raffica', 'meriggia', 'ardesia', 'tramontana', 'rovaia'], ab: 'Pensa due mosse avanti. Come te.', car: {} },
  schiera: { chi: 'berta', reg: 'schiera', sq: ['raffica', 'brezza', 'cornetta', 'errante', 'nevisca'], ab: 'Muove tutto il gregge insieme.', car: { foga: .1 }, soglia: 1, consiglio: 'Tre per parte: i colpi larghi prendono sempre qualcuno. Chi copre le amiche vale doppio.' },
  gelo: { chi: 'osanna', reg: 'gelo', sq: ['palcoverde', 'veliera', 'rupestra', 'lunaria'], ab: 'Ha scritto lei il Quaderno: conosce ogni creatura.', car: { cura: .1 }, soglia: 1, consiglio: 'Chi resta fermo gela: ogni turno, un gesto per tutti. Anche piccolo.' },
  capofila: { chi: null, nome: 'La Capofila', reg: 'capofila', sq: ['capofila'], ab: 'Non ti è nemica. Vuole sapere se resti.', car: { foga: .3 }, consiglio: 'Non colpirla. Resta davanti a lei a fine turno, copriti, e cambia chi è stanco.' },
  viand1: { chi: 'viand1', sq: ['giunchina', 'corteccia', 'veliera'], ab: 'Solo creature che volano.', car: {}, dono: 'La Giunchina non va cercata: siediti dove le canne sono alte e aspetta.' },
  viand2: { chi: 'viand2', sq: ['ghiandina', 'ginestra', 'cornetta'], ab: 'Sta sempre in gruppo.', car: { cura: .2 }, dono: 'Rivola vuole solo che qualcuno la segua. Lascia orme fresche lungo l’acqua.' },
  viand3: { chi: 'viand3', sq: ['nocchia', 'bruchina', 'sabbiola'], ab: 'Dà il cambio di continuo.', car: {}, dono: 'La Refola cade spesso vicino alla ruota, giù al Lento. Da sola non riparte.' },
  viand4: { chi: 'viand4', sq: ['bruchina', 'fogliarda', 'gorgana'], ab: 'Stringe e aspetta.', car: { attesa: 1 }, dono: 'La Corteccia esce di notte. Se gira la testa verso di te, fermati.' },
  viand5: { chi: 'viand5', sq: ['rovetta', 'sabbiola', 'nevisca', 'rivola'], ab: 'Colpisce chi è già stanco.', car: { foga: .3 }, dono: 'La Morena esce la sera, davanti alla tana. Non vuole cibo: vuole vedere quanto resisti.' },
  viand6: { chi: 'viand6', sq: ['coccia', 'scaglia', 'mugghia', 'ginestrone'], ab: 'Si chiude e ti lascia sfogare.', car: { cura: .3 }, dono: 'Le malate stanno meglio di notte. Il sale che hanno mangiato era rosa, non del nostro.' },
  viand7: { chi: 'viand7', sq: ['geoda', 'salmastro', 'lentana', 'ardesia'], ab: 'Solo gusci e corazze.', car: { cura: .2 }, dono: 'La Canicola segue le volpi della sabbia. Portane una con te, a mezzogiorno.' },
  viand8: { chi: 'viand8', sq: ['duna', 'sabbiola', 'rivola', 'canicola'], ab: 'Veloce, senza difese.', car: { foga: .4 }, dono: 'L’Arsura di notte cerca caldo. Resta lì un po’: viene lei.' },
  viand9: { chi: 'viand9', sq: ['biancofondo', 'spinella', 'vesperina', 'cunicola'], ab: 'Conosce il buio.', car: {}, dono: 'La Geoda va dove va il Biancofondo. Portane uno in squadra e guardala arrivare.' },
  viand10: { chi: 'viand10', sq: ['brezza', 'raffica', 'duna', 'rovaia'], ab: 'Le sue lavorano sempre in coppia.', car: { foga: .2 }, dono: 'Per una Brezza bisogna correre. Se ti stanchi, si offende.' },
  viand11: { chi: 'viand11', sq: ['dolmena', 'setolara', 'palcoverde', 'mugghia'], ab: 'Pochi colpi, tutti pesanti.', car: { attesa: 2 }, dono: 'La Dolmena si muove solo per chi non indietreggia.' },
  morena: { chi: null, nome: 'La Morena', sq: ['morena'], reg: 'prova', prova: 1, ab: 'Difende la tana.', car: {} },
  dolmena: { chi: null, nome: 'La Dolmena', sq: ['dolmena'], reg: 'prova', prova: 1, ab: 'Non si sposta per nessuno.', car: { attesa: 1 } },
};
export const VERSI = { marea: 'Volta le spalle al sale quando le giornate si allungano', pale: 'segui l’acqua finché macina', silenzio: 'dormi dove il carpine è doppio', sete: 'non bere dove la terra è rossa', frana: 'entra dove il monte respira', riflesso: 'al primo bivio tieni la pietra a destra, al secondo conta sette gocce', schiera: 'esci dove l’erba è già d’estate', gelo: 'e chi sta davanti non si volta' };
export const CAPITOLI = [['Capitolo 1', 'Quella rimasta indietro'], ['Capitolo 2', 'Finché macina'], ['Capitolo 3', 'Sale nel bosco'], ['Capitolo 4', 'Il recinto'], ['Capitolo 5', 'Dove il monte respira'], ['Capitolo 6', 'Acquaferma'], ['Capitolo 7', 'Verso il ghiaccio'], ['Capitolo 8', 'Chi sta davanti']];
// cap capitolo · in luogo · chi o p: dove si fa · ob che cosa fare · n compagne necessarie · lotta · ora: serve quell’ora · sa: verso imparato · apre: passaggio
export const TAPPE = [
  { id: 'tilde', cap: 0, in: 'riva', chi: 'tilde', ob: 'Parla con zia Tilde', d: `
Riva Bassa, fine marzo. Il vento gira da terra e porta odore di erba.
tilde/calmo: Eccoti, Noa. La tua Errina ha dato una testata al secchio, alla porta e a me.
noa/imbarazzo: Sente la primavera.
tilde/pensa: Sente le altre. Ogni anno a quest’epoca le Erranti lasciano le barene e salgono all’altopiano. Quest’anno sono partite, e lei è rimasta qui.
noa/triste: Era piccola. Sua madre l’ha aspettata due giorni.
tilde/calmo: E poi l’hai presa in casa tu, e adesso mangia le tende. Non può restare, lo sai.
noa/calmo: Lo so. Voglio riportarla alla sua mandria.
tilde/sorride: Allora c’è una persona che devi sentire. È arrivata stamattina, sta guardando le case dalla strada. Ha scritto il libro che tieni sotto il cuscino.` },
  { id: 'osanna1', cap: 0, in: 'riva', chi: 'osanna', ob: 'Ascolta Osanna Veltri, sulla strada in alto', fa: { quaderno: 1, amica: 'errina' }, d: `
osanna/sorride: Una Errina di quattro mesi, con il pelo pulito e gli zoccoli curati. Allora è vero quello che si dice in giro.
noa/stupore: Lei è Osanna Veltri.
osanna/ride: Nei giorni buoni. Ho una domanda per te: sai dov’è la mandria, adesso?
noa/calmo: Sull’altopiano. A quest’ora hanno passato il valico.
osanna/duro: No. Sono ferme ad Acquaferma, al lago, a metà strada. Da tre settimane. Hanno finito l’erba e non ripartono.
noa/paura: Perché?
osanna/pensa: È quello che cerco di capire. Tu portale la piccola. Una madre che ritrova una figlia a volte ricomincia a camminare.
osanna/calmo: Per arrivare al lago ci sono le Soglie. Otto passaggi, otto persone che ci abitano. Non sono guardie: guardano come tratti chi cammina con te, e decidono se il posto dopo può fidarsi.
osanna/sorride: Prendi questo. È il Quaderno, l’edizione con le pagine bianche. Le creature non si prendono, Noa. Si conoscono, e qualche volta vengono con te.
La Errina ti spinge il muso sotto il braccio. Ha già deciso.
osanna/calmo: Una sola non basta, però. Sulla spiaggia ce n’è un’altra che ha bisogno di mani.` },
  { id: 'seconda', cap: 0, in: 'riva', chi: 'livia', n: 2, ob: 'Trova una seconda compagna sulla spiaggia, poi parla con Livia', aspetta: `
livia/calmo: Con una sola compagna non si va da nessuna parte. Sulla spiaggia, a sinistra, c’è una Spumola che si lamenta da stamattina.`, d: `
livia/calmo: Quella è una Errina. Lo sai che appartiene ai pascoli?
noa/duro: Appartiene a sua madre.
livia/sorride: Risposta buona. Livia Sorel, cammino per il Consorzio dei Pascoli. Contiamo le mandrie, teniamo in ordine i recinti.
noa/pensa: Recinti per le Erranti?
livia/duro: Per chi ne ha bisogno. Senti, andiamo dalla stessa parte. Prima di trovarti fra i piedi per otto Soglie voglio vedere come ti muovi. Due contro due, qui.`, lotta: 'livia1', ok: `
livia/stupore: Hai aspettato che caricassi per spostarti.
noa/sorride: Si vede da lontano, quando prepari.
livia/imbarazzo: Me lo dicono. Ci vediamo alle Barene, Noa. Non farti spingere in acqua da Nedo.`, ko: `
livia/calmo: Guardavi la tua, non la mia. Quando una delle mie prepara un colpo, il posto si accende: togliti di lì, o falle perdere il passo.
livia/sorride: Riprova quando vuoi, io ho tempo.` },
  { id: 'nedo', cap: 0, in: 'barene', chi: 'nedo', n: 4, ob: 'Raggiungi Nedo alla Soglia delle Barene, con quattro compagne', aspetta: `
nedo/calmo: Alla Soglia si viene in quattro. Fra le canne c’è chi aspetta chi sa aspettare, e la Lentana dello stagno mangia lenticchia d’acqua.
nedo/sorride: E se dormi accanto al fuoco puoi svegliarti di notte. Di notte qui è un altro posto.`, d: `
nedo/calmo: Sale ne vuoi? No. Tutti di corsa, tutti verso il lago.
noa/calmo: Porto lei alla sua mandria.
nedo/pensa: Hm. Una volta a primavera le accompagnavamo noi. Mio nonno camminava con loro fino ai mulini, e lì le lasciava a un altro. Si cantava, per tenere il passo.
noa/stupore: E poi?
nedo/triste: Poi hanno fatto le strade, e le Erranti hanno imparato ad andare da sole. O così si diceva.
nedo/duro: Qui la regola la fa l’acqua. Un posto alla volta va sotto, per te e per me. Fammi vedere se guardi dove metti i piedi.`, lotta: 'marea', apre: 'marea', ok: `
nedo/sorride: Bene. Hai lasciato che si bagnassero i miei.
nedo/pensa: Senti, te lo do, tanto non serve più a nessuno. È il primo pezzo della conta di mio nonno.
nedo/chiusi: «Volta le spalle al sale quando le giornate si allungano…»
noa/pensa: E come continua?
nedo/ride: Non lo so. Il pezzo dopo lo sapeva quello dopo.`, ko: `
nedo/calmo: L’onda va avanti e indietro, sempre uguale. Chi la guarda la usa. Chi non la guarda la beve.` },
  { id: 'osanna2', cap: 1, in: 'fiume', chi: 'osanna', ob: 'Risali il Lento: Osanna è vicino alla ruota', fa: { cibo: 'noci' }, d: `
osanna/sorride: Hai le scarpe piene di sale. Vuol dire che Nedo ti ha fatto passare.
noa/calmo: Mi ha dato un pezzo di conta.
osanna/pensa: Ah. La conta. Le nonne la usavano per addormentare i bambini.
noa/pensa: Parla di una strada.
osanna/calmo: Tutte le filastrocche parlano di una strada, Noa. Tieni gli occhi sulle creature: quelle non inventano.
osanna/calmo: Una cosa utile: alcune le trovi solo a una certa ora. Accanto al fuoco scegli tu quando svegliarti. E le compagne cresciute non sono più forti: sono diverse. Guarda bene, prima di decidere.
Mentre parla si pulisce le mani in un fazzoletto. Sulla stoffa resta una polvere rosa.` },
  { id: 'molini', cap: 1, in: 'molini', chi: 'vecchia', ob: 'A Molini qualcuno insegna una conta ai bambini', d: `
vecchia/sorride: Uno due, macina il grano… Ah, scusa. Provo a insegnare la conta vecchia, ma ne so solo metà.
noa/stupore: «Volta le spalle al sale…»
vecchia/stupore: «…segui l’acqua finché macina»! Dove l’hai sentito?
noa/calmo: Alle Barene. Me l’ha dato Nedo.
vecchia/pensa: Allora erano pezzi della stessa cosa. Il mio l’ho sempre cantato da solo.
vecchia/calmo: Iride ne sa di più. Sua madre teneva la Soglia quando le mandrie passavano ancora in mezzo al paese, di notte, con le lanterne alle finestre.` },
  { id: 'iride', cap: 1, in: 'molini', chi: 'iride', n: 4, ob: 'Affronta Iride alla Soglia di Molini', d: `
iride/ride: Tu sei la persona con la Errina! Folco dice che ha mangiato mezzo covone.
noa/imbarazzo: Un quarto.
iride/calmo: Quando ero piccola le lanterne si accendevano per loro. Poi un anno hanno preso un’altra strada, più in alto. Dodici anni fa. Da allora non passano più di qui per salire.
noa/pensa: Un’altra strada? Perché?
iride/triste: Nessuno l’ha mai capito. Quell’anno sul ghiacciaio è successa una disgrazia, e di mandrie non si è più voluto parlare.
iride/duro: Avanti. Qui comanda la pala: ogni due giri tutti si spostano. Io la conto da quando so contare.`, lotta: 'pale', apre: 'pale', ok: `
iride/ride: Hai preparato il colpo dove stavo per arrivare! Mia madre faceva così.
iride/calmo: Il pezzo te l’ha già detto Clelia: «segui l’acqua finché macina». Vuol dire fino a qui. Dopo i mulini, il bosco.
noa/calmo: Dice dove andare. Un pezzo alla volta.
iride/pensa: E noi pensavamo che servisse a saltare la corda.`, ko: `
iride/calmo: Hai guardato dove stavano. Ma qui nessuno resta dove sta.` },
  { id: 'sale', cap: 2, in: 'bosco', chi: 'livia', ob: 'Nel Bosco dei Carpini, raggiungi Livia nella radura', d: `
livia/duro: Fermati lì. Tieni indietro la Errina.
In mezzo alla radura c’è un blocco rosa, leccato da tutte le parti. Il terreno intorno è pesto di zoccoli.
noa/stupore: Sale?
livia/pensa: Sale di cava. Non viene dalle barene. L’ha portato qualcuno, a mano, dove le mandrie non hanno motivo di stare.
noa/duro: Chi ha sale di cava, da queste parti? A Cavarossa la cava è del Consorzio.
livia/rabbia: Pensi che siamo noi?
? Lo penso, sì > accusa
? Non lo so. Dimmelo tu > ascolta
[accusa] livia/duro: Allora non c’è altro da dire. Ma questa radura la chiudo io, e tu passi solo se mi sposti.
[ascolta] livia/triste: Non lo so nemmeno io. Brandt non mi risponde da giorni. E questa cosa non mi piace.
[ascolta] livia/duro: Però non posso lasciare che ci entri con una piccola. Fammi vedere che sai proteggerla.`, lotta: 'livia2', ok: `
[accusa] livia/triste: Ecco. Hai avuto quello che volevi. Io vado a Cavarossa a chiederglielo in faccia.
[ascolta] livia/calmo: Va bene. Tu la tieni al sicuro meglio di quanto farei io.
livia/pensa: Io torno a Cavarossa. Se il sale è nostro, lo voglio sapere prima degli altri.
La Errina annusa l’aria, poi si volta. Il sale non le interessa: guarda verso nord.`, ko: `
livia/calmo: Così no. Se una ti si pianta davanti, dai il cambio: non è una resa.` },
  { id: 'saverio', cap: 2, in: 'bosco', chi: 'saverio', n: 4, ob: 'Affronta Saverio alla Soglia del Bosco', d: `
saverio/calmo: …
noa/imbarazzo: Buongiorno.
saverio/pensa: Hai camminato piano. Bene.
noa/calmo: Nella radura c’è del sale.
saverio/duro: Ce n’è in quattro radure. Lo mettono di notte. Una lampada sola, passo leggero. Non ho visto chi.
noa/pensa: E l’hai lasciato fare?
saverio/triste: Le bestie che si fermano qui non arrivano al ghiacciaio. Dodici anni fa ho aiutato a cercare chi c’era rimasto. Non ho avuto cuore di togliere il sale.
saverio/calmo: Preparati. Nel bosco chi ha fretta fa poco male.`, lotta: 'silenzio', apre: 'silenzio', ok: `
saverio/sorride: Sai aspettare.
saverio/chiusi: «Dormi dove il carpine è doppio.»
noa/stupore: Il terzo pezzo!
saverio/calmo: È a sinistra della strada. Due tronchi, una radice. Ci dormivano le Erranti. Se vuoi capire, dormici anche tu.`, ko: `
saverio/calmo: Troppi gesti. Uno solo, ma quello giusto.` },
  { id: 'doppio', cap: 2, in: 'bosco', p: [6.4, 14.2], ob: 'Dormi sotto il carpine doppio', fa: { ora: 'notte' }, d: `
Fra i due tronchi l’erba è schiacciata in una conca larga, vecchia, foderata di foglie. Ci stanno in venti. Ti stendi, e la Errina ti si mette contro la schiena.
Ti svegli nel buio. Lei è in piedi, con le orecchie dritte.
noa/pensa: Che c’è?
Fra i carpini passa una lampada. Non si ferma, non si abbassa: chi la porta conosce ogni radice. Dietro ha una creatura con le corna fiorite di foglie.
noa/paura: Ehi!
La luce si spegne. Quando arrivi sul posto trovi solo un filo d’erba piegato e un po’ di polvere rosa.
noa/pensa: Una lampada sola. Passo leggero.` },
  { id: 'malate', cap: 3, in: 'cava', chi: 'scalpellina', ob: 'A Cavarossa, chiedi del recinto', d: `
scalpellina/calmo: Il recinto? Lo sente tutto il paese. Di notte tossiscono.
noa/paura: Chi?
scalpellina/triste: Le Erranti. Undici, prese ad Acquaferma la settimana scorsa. Brandt ha pagato il doppio per il fieno e ha messo due guardie.
noa/rabbia: Le ha chiuse dentro.
scalpellina/pensa: Così pare. Però chiude a chiave anche il sale. Tutto quello della cava: non ne vende più un grammo da un mese. Strano, per uno che ci campa.` },
  { id: 'brandt', cap: 3, in: 'cava', chi: 'brandt', n: 4, ob: 'Affronta Amedeo Brandt davanti al recinto', d: `
Dietro le assi, undici Erranti stanno in piedi con la testa bassa. Una prova a venire verso la Errina, fa tre passi e si ferma.
noa/rabbia: Le apra. Adesso.
brandt/duro: No.
livia/duro: Signor Brandt, me lo dica a me, almeno. Il sale nei boschi è nostro?
brandt/triste: Era nostro. Ne hanno comprato sei carri, prima dell’inverno. Ho i registri. Il nome no: hanno pagato in contanti.
noa/duro: Parole. Lei tiene chiuse delle bestie malate.
brandt/duro: E tu vuoi lasciarle andare senza sapere di che cosa. Se ne esce una da questo cancello, passa prima da me.`, lotta: 'brandt', ok: `
brandt/triste: Va bene. Vuoi aprire? Guarda, prima.
Alza la testa di un’Errante con due mani, piano, come si fa con un bambino. Le gengive sono spaccate.
brandt/triste: È il sale. Un po’ fa bene. Leccarlo per tre settimane, senza muoversi, senza erba… bevono, non basta mai. Qui bevono acqua pulita e ne ho già rimesse in piedi quattro.
livia/triste: Perché non l’ha detto a nessuno?
brandt/imbarazzo: Perché il sale viene dalla mia cava. E perché dodici anni fa ho detto una cosa a tutti, e non mi ha creduto nessuno.
noa/pensa: Che cosa?
brandt/calmo: Che le Erranti non avevano cambiato strada da sole. Che qualcuno gliel’aveva tolta.
? Resto stanotte ad aiutare > aiuta
? Devo arrivare al lago in fretta > corre
[aiuta] Porti secchi d’acqua fino a mattina. All’alba un’altra Errante si rialza, e Brandt ti stringe la mano senza dire niente.
[corre] brandt/calmo: Vai. Io con loro ci resto comunque. Ma se trovi chi è stato, voglio esserci.`, ko: `
brandt/calmo: Rabbia ne hai. Ma i miei non si spostano per la rabbia. Prepara, e colpisci quando non sono coperti.` },
  { id: 'marzia', cap: 3, in: 'calanchi', chi: 'marzia', n: 4, ob: 'Attraversa i Calanchi e affronta Marzia', d: `
marzia/ride: Tutta questa strada a piedi con questo caldo? Bevi. No, non da quel pozzo.
noa/stupore: Perché?
marzia/calmo: «Non bere dove la terra è rossa.» Me lo diceva mia nonna. L’acqua dei calanchi è salata: più ne bevi, più hai sete.
noa/pensa: È il quarto pezzo. Avverte le mandrie. Non fermarti, tieni duro fino alle grotte.
marzia/pensa: Le grotte? Ma le Erranti passano dal ghiacciaio.
noa/calmo: Da dodici anni.
marzia/duro: Mi piaci. Vediamo se sai farti bastare quello che hai: qui il fiato arriva piano.`, lotta: 'sete', apre: 'sete', ok: `
marzia/ride: Mi hai lasciata senza fiato, e non è un modo di dire.
marzia/calmo: Ottone, alle grotte, non ci vede più bene. Parlagli da vicino. E chiedigli del muro.`, ko: `
marzia/calmo: Hai speso tutto subito. Io ho solo aspettato.` },
  { id: 'respiro', cap: 4, in: 'grotte', p: [27.4, 12], ob: 'Nelle Grotte, cerca il muro di cui parla Marzia', d: `
In fondo al ramo di destra la galleria finisce contro un muro. Pietre squadrate, calce, due travi in croce. Fatto bene.
La Errina ci appoggia il muso e resta lì. Dalle fessure esce aria fredda. Poi si ferma. Poi rientra.
noa/stupore: Respira. Il monte respira.
Fra due pietre c’è incastrato un pezzo di matita da disegno, consumato fino in fondo.` },
  { id: 'ottone', cap: 4, in: 'grotte', chi: 'ottone', n: 4, ob: 'Affronta Ottone alla Soglia delle Grotte', d: `
ottone/calmo: Quattro zampe, quattro zampe, sei zampe, e una persona che ha appena toccato il muro. Hai la calce sulle dita, si sente dall’odore.
noa/stupore: Chi l’ha costruito?
ottone/pensa: Io. Con altri due. Dodici anni fa, a febbraio. Ci dissero che la volta stava per cedere, e che ci sarebbe andato di mezzo qualcuno.
noa/duro: Chi ve lo disse?
ottone/imbarazzo: Una persona che di queste cose ne capiva. Aveva i disegni, le misure. Noi abbiamo murato, e basta.
ottone/triste: A marzo sono arrivate le Erranti. Hanno aspettato davanti al muro due giorni. Poi hanno preso per il ghiacciaio.
noa/paura: E lì è successa la disgrazia.
ottone/duro: Non parliamone qui sotto, che poi resta. Vieni. Un posto lo chiude la frana, gli altri due sono per noi.`, lotta: 'frana', apre: 'frana', ok: `
ottone/triste: Il quinto pezzo lo sai già. L’hai sentito con la mano.
noa/calmo: «Entra dove il monte respira.»
ottone/pensa: Lo cantavo mentre muravo. Ti rendi conto? Lo cantavo, e non ascoltavo.
ottone/calmo: Il muro si può togliere. Ma non da soli, e non prima di sapere se la volta tiene. Vai al lago. Quando avrai la risposta, chiamami.`, ko: `
ottone/calmo: Con due posti non si scappa. Allora sposta me, invece di spostarti tu.` },
  { id: 'mandria', cap: 5, in: 'lago', p: [8, 13.4], ob: 'Ad Acquaferma, porta la Errina dalla mandria', d: `
Eccole. Centoventi, forse di più, su una riva dove non è rimasto un filo d’erba. Nessuna alza la testa.
La Errina si pianta. Poi chiama, un verso lungo che non le avevi mai sentito fare.
In mezzo alla mandria si muove qualcosa di enorme. Ha il muschio sul dorso e un corno più scuro dell’altro. Viene avanti di dieci passi.
noa/stupore: È la Capofila.
Si guardano. La vecchia abbassa il muso sulla piccola, respira forte. Poi si gira e torna al blocco di sale.
noa/triste: Non è servito. L’ha riconosciuta, e non è servito.
selene/calmo: Non si muovono per nessuno. Ogni mattina il sale è lì, nuovo. Ho fatto la guardia tre notti e mi sono addormentata tre volte. Io sono Selene.
noa/duro: Stanotte la guardia la faccio io.` },
  { id: 'notte', cap: 5, in: 'lago', p: [10.6, 14.8], ora: 'notte', ob: 'Dormi al fuoco fino a notte, poi aspetta vicino al sale', d: `
La lampada arriva dal bosco, bassa. Un Palcoverde porta due sacche. Chi lo guida si inginocchia e posa il sale con cura, un blocco alla volta.
noa/paura: Signora Veltri?
osanna/triste: Ciao, Noa. Speravo che dormissi.
noa/rabbia: Lei! Mi ha mandato qui a cercare chi le fermava!
osanna/calmo: Ti ho mandato qui con una Errina, perché una madre ritrovasse una figlia. Quella parte era vera.
noa/rabbia: Stanno morendo di sete. Undici sono in un recinto a Cavarossa!
osanna/triste: Undici. Se partono, passano dal ponte di ghiaccio. L’ho misurato in ottobre: questa primavera non tiene. Sono centoventi.
noa/duro: E perché non l’ha detto?
osanna/duro: A chi? Alle Erranti? Loro sanno una strada sola. Quella che hanno imparato dalle ultime che l’hanno fatta.
Raccoglie la lampada. Le tremano le mani.
osanna/triste: L’osservatorio è aperto. Il registro di quell’anno è sul tavolo. Leggilo, prima di giudicarmi. O dopo, è uguale.` },
  { id: 'registro', cap: 5, in: 'lago', p: [27.8, 6.8], ob: 'Leggi il registro all’osservatorio', d: `
Un tavolo, una lampada, un quaderno rilegato. La scrittura è la stessa del tuo.
«Febbraio. La galleria che chiamano Respiro è un tesoro: pitture, ossa, una camera intera di cristalli. Ogni primavera le mandrie la calpestano. Se non la chiudo, fra dieci anni non resterà niente da studiare.»
«Ho detto agli uomini che la volta è pericolante. Non lo è.»
«Marzo. Le Erranti si sono fermate davanti al muro. Troveranno un’altra via. Gli animali la trovano sempre.»
Poi, tre pagine bianche.
«Le anziane sono salite sul ghiacciaio per prime. Mio fratello Tullio è andato avanti per farle tornare. Il ponte ha ceduto sotto di loro.»
«Le giovani sono passate dopo, da un’altra parte. Adesso conoscono solo quella.»
noa/piange: Le anziane sapevano la strada vecchia. E sono morte tutte quel giorno.
Sull’ultima pagina c’è una sola riga, ripassata tante volte: «Non deve succedere ancora.»
? Lo dico a tutti, subito > dice
? Prima voglio parlarne con lei > tace
[dice] Quella stessa notte bussi a sei porte. Nessuno grida. Remo il pescatore si siede sul gradino e dice soltanto: era mia moglie, la seconda guida.
[tace] Richiudi il registro e lo metti nello zaino. Pesa molto più di quello che è.` },
  { id: 'selene', cap: 5, in: 'lago', chi: 'selene', n: 4, ob: 'Affronta Selene alla Soglia del Lago', d: `
selene/triste: Sono partite. Un’ora fa, tutte insieme. Il sale nuovo non c’era, e la Capofila si è alzata.
noa/paura: Verso il ghiacciaio.
selene/calmo: Ci metteranno quattro giorni, sono deboli. Tu puoi fare prima. Ma dopo di me c’è la Brughiera, e là non si va senza sapere chi si è.
noa/duro: Non c’è tempo per questo.
selene/duro: Proprio perché non c’è tempo. Guarda l’acqua: dall’altra parte ci sei tu, con le tue stesse creature. Se ti batti, passi.`, lotta: 'riflesso', apre: 'riflesso', fa2: { cresce: 1 }, ok: `
selene/sorride: Ti conosci meglio di quanto pensi.
selene/calmo: Il mio pezzo è lungo, e non l’ho mai capito: «Al primo bivio tieni la pietra a destra, al secondo conta sette gocce.» Qui non ci sono bivi.
noa/stupore: Dentro il monte sì.
Alle tue spalle la Errina sbuffa. No: non è più una Errina. In questi giorni di cammino le gambe si sono allungate, e sul collo le è cresciuta la criniera scura.
noa/sorride: Guardati. Sei una di loro.`, ko: `
selene/calmo: Hai visto? Ha fatto quello che fai sempre. Adesso sai che cosa ti aspetti da te.` },
  { id: 'livia3', cap: 6, in: 'brughiera', chi: 'livia', n: 5, ob: 'Nella Brughiera Alta ti aspetta Livia. Servono cinque compagne', d: `
livia/fatica: Ti seguo da Cavarossa. Dormi mai?
[accusa] livia/imbarazzo: Avevi torto su di me. Volevo dirtelo di persona, e guardarti la faccia.
[accusa] noa/imbarazzo: Avevo torto. Scusa.
[ascolta] livia/sorride: Mi hai chiesto invece di accusare. Non capita spesso, a chi porta questa giacca.
noa/triste: È stata Osanna. Il muro, il sale, tutto.
livia/stupore: La Veltri? Ho imparato a leggere sul suo libro.
noa/calmo: Anch’io.
livia/duro: Berta ci fa passare solo se sappiamo muovere una schiera intera: tre alla volta, senza buchi. Io non l’ho mai fatto. Tu?
noa/pensa: No.
livia/sorride: Allora impariamo. Adesso, tu contro di me. Sul serio.`, lotta: 'livia3', ok: `
livia/ride: Tre alla volta, e non ne hai persa di vista una.
livia/calmo: Vengo con te fino al ghiaccio. Non per il Consorzio.`, ko: `
livia/calmo: Quando sono tre, un posto vuoto non c’è: se non puoi scansarti, copriti. Di nuovo.` },
  { id: 'berta', cap: 6, in: 'brughiera', chi: 'berta', n: 5, ob: 'Affronta Berta alla Soglia della Brughiera', d: `
berta/calmo: Sono passate ieri. Le ho contate: centonove.
noa/paura: Erano centoventi.
berta/triste: Qualcuna si è sdraiata e non si è rialzata. Le altre le giravano intorno.
livia/duro: Allora lasciaci andare!
berta/duro: Lassù, se una si spaventa, si spaventano tutte. Io devo sapere che tu ne tieni insieme tre mentre qualcuno ti viene addosso. Se non ne tieni tre, non ne tieni cento.`, lotta: 'schiera', apre: 'schiera', ok: `
berta/sorride: Nessuna lasciata sola. Va’.
berta/pensa: Mio padre diceva sempre una cosa, quando apriva l’ovile: «Esci dove l’erba è già d’estate.» Credevo parlasse delle pecore.
noa/stupore: È dall’altra parte del monte. È l’uscita!`, ko: `
berta/calmo: Ne guardavi una, e le altre due restavano sole. Il gregge è uno.` },
  { id: 'ada', cap: 6, in: 'ultima', chi: 'ada', ob: 'A Ultimacasa, chiedi alla persona più anziana', d: `
ada/sorride: Siediti, che hai la neve nelle orecchie.
noa/calmo: Sto cercando una conta. Ne ho sette pezzi.
ada/stupore: Dilla.
noa/chiusi: «Volta le spalle al sale quando le giornate si allungano, segui l’acqua finché macina, dormi dove il carpine è doppio, non bere dove la terra è rossa, entra dove il monte respira, al primo bivio tieni la pietra a destra, al secondo conta sette gocce, esci dove l’erba è già d’estate…»
ada/piange: Settant’anni che non la sento intera.
ada/calmo: Non è una conta. È la strada. La cantava chi camminava davanti, perché le Erranti la imparassero con le orecchie e con i piedi. Una persona per ogni pezzo, dal mare alla cima.
noa/pensa: E quando avete smesso di camminare con loro?
ada/triste: Le vecchie la sapevano a memoria, che bisogno c’era? Poi le vecchie sono morte tutte in un giorno.
ada/duro: Manca l’ultimo verso. Lo sapeva la famiglia Veltri. Ne è rimasta una, ed è salita stamattina.` },
  { id: 'gelo', cap: 6, in: 'ghiaccio', chi: 'osanna', n: 4, ob: 'Sul ghiacciaio, ferma Osanna', d: `
Osanna è in piedi davanti al ponte di ghiaccio, con la mandria a cento passi. Ha le braccia aperte, come se bastassero.
osanna/duro: Non venire avanti, Noa. Se passi tu, ti seguono.
noa/duro: C’è un’altra strada. Lei la conosce. L’ha murata.
osanna/triste: Sì.
livia/rabbia: Allora la apra!
osanna/piange: Dodici anni che ci penso. E se la volta adesso fosse davvero pericolante? E se ne muoiono altre cento perché ho sbagliato la seconda volta?
noa/calmo: Allora verrà a guardarla con me. Ma da qui si deve spostare.
osanna/duro: Fammi vedere che le tieni. Tutte, con questo freddo. Fammelo vedere, e ti credo.`, lotta: 'gelo', apre: 'gelo', ok: `
Un colpo secco, come una porta. Osanna si volta.
Il ponte di ghiaccio si apre nel mezzo. Scende piano, poi tutto insieme, e il rumore arriva dopo.
osanna/chiusi: Ecco.
Nessuna era sopra. La mandria indietreggia, si stringe. In testa, la Capofila non indietreggia: guarda il vuoto, e poi guarda te.
osanna/calmo: Vuole passare lo stesso. Non conosce altro. Non puoi spiegarglielo, Noa: devi farglielo vedere con il corpo. Mettiti davanti. E non colpirla mai.`, ko: `
osanna/calmo: Qualcuna è rimasta ferma troppo a lungo. Il gelo non fa rumore. Di nuovo.` },
  { id: 'capofila', cap: 6, in: 'ghiaccio', p: [16.6, 13.4], n: 4, ob: 'Resta davanti alla Capofila', d: `
Da vicino copre il cielo. Raspa la neve, abbassa le corna. Non è rabbia: è fretta, e paura, e dodici anni della stessa strada.
noa/calmo: Lo so. Ma di qui no.`, lotta: 'capofila', ok: `
La Capofila soffia. Il fiato ti gela sulle ciglia. Poi abbassa il muso fino a terra, piega il collo e lo appoggia contro la tua Errante.
Si annusano a lungo. Quando la vecchia si rialza, non guarda più il ghiaccio. Guarda te, e aspetta.
livia/piange: Ti segue. Noa, ti sta seguendo.
osanna/calmo: Giù alle grotte, allora. E per l’amor del cielo, chiamate tutti quelli che sanno tenere in mano un piccone.`, ko: `
osanna/calmo: Non ce l’ha con te. Resta davanti, copriti, dai il cambio a chi è stanca. E non rispondere ai colpi.` },
  { id: 'muro', cap: 7, in: 'grotte', porta: [19.6, 16], p: [27.4, 12], ob: 'Torna alle Grotte e apri il muro', apre: 'muro', fa: { ora: 'alba' }, d: `
Ottone è già lì, con la mano sulle pietre. Ci sono Nedo, con la pala da sale, e Iride, e Saverio che non dice niente. Marzia ha portato le mazze.
[aiuta] Arriva anche Brandt, con quattro uomini e trenta lanterne. «Per chi ha portato l’acqua», dice.
[corre] Più tardi arriva anche Brandt, da solo, con una lanterna. Posa la giacca e comincia a togliere pietre.
osanna/triste: La volta l’ho riguardata stanotte. Tiene. Ha sempre tenuto.
Nessuno risponde. Poi Ottone le mette in mano un piccone.
ottone/calmo: La prima pietra la togli tu.
Ci vogliono sei ore. Quando cade l’ultima, l’aria esce tutta insieme, fredda e pulita, e sa di erba.
Dietro di voi, nella galleria, centonove Erranti alzano la testa nello stesso momento.` },
  { id: 'bivio1', cap: 7, in: 'viavecchia', p: [15, 18.6], ob: 'Nel Respiro, trova il primo bivio', d: `
La galleria si divide. A sinistra una parete di pietra lavorata dall’acqua, a destra una colonna alta, dipinta: piccole figure con le corna, una dietro l’altra.
osanna/calmo: Queste le ho disegnate per un anno intero. Pensavo raccontassero una caccia.
noa/pensa: Raccontano una strada.`, prova: 'pietra', ok: `
La pietra dipinta ti scorre a destra, sotto la mano. Le figure continuano per tutta la parete. L’ultima ha accanto una persona.` },
  { id: 'bivio2', cap: 7, in: 'viavecchia', p: [19.4, 10.2], ob: 'Prosegui fino al secondo bivio', apre: 'gocce', d: `
Tre aperture uguali, e buio in tutte e tre. La mandria si ferma. Qualcuna comincia a tremare.
livia/paura: E adesso?
noa/calmo: Adesso si ascolta. Conta sette gocce.`, prova: 'gocce', ok: `
Dopo la settima goccia l’eco cambia: da una sola apertura torna indietro lunga, aperta, senza parete in fondo.
osanna/piange: «E chi sta davanti non si volta.» È l’ultimo verso, Noa. Mio fratello lo sapeva. Quel giorno si è voltato a cercarmi.
noa/calmo: Venga. Si cammina.` },
  { id: 'cima', cap: 7, in: 'altroprato', p: [22, 13.4], ob: 'Cammina sull’altopiano, fino alle pietre', d: `
Prima la luce, poi l’odore. Poi l’erba, alta fino al ginocchio, e fiori fin dove finisce l’occhio.
Le Erranti escono a una a una e restano ferme, come se non ci credessero. Poi la prima abbassa la testa, e mangia.
livia/ride: Centonove! Le ho contate due volte!
La Capofila attraversa il prato piano. Si ferma davanti alla tua Errante e le tocca la fronte. Poi si sdraia al sole, e chiude gli occhi.
osanna/calmo: È stanca. Non le guiderà lei, in autunno. Tocca a chi sa la strada.
noa/triste: La strada la sa lei. L’ha fatta con me, tutta.
L’Errante guarda la mandria. Guarda te. È cresciuta contro la tua schiena.
? Vai. Sono la tua gente > lascia
? Resta con me ancora un’estate > tiene
[lascia] Le togli il fazzoletto rosso dal collo. Lei fa dieci passi, venti. A metà prato rallenta.
[lascia] noa/piange: Non voltarti.
[lascia] E lei non si volta.
[tiene] Le stringi il collo e resti lì. Quando si alza il vento, la mandria si muove verso l’acqua, e lei gira le orecchie da quella parte.
[tiene] osanna/sorride: Tornerà lo stesso, sai. Ha due case, adesso.` },
  { id: 'autunno', cap: 7, in: 'riva', porta: [15, 6], chi: 'tilde', ob: 'È autunno: torna a Riva Bassa', fa: { ora: 'sera', finale: 1 }, d: `
Ottobre. Alle finestre di Molini hanno rimesso le lanterne.
tilde/calmo: Sono tutti giù alle barene da un’ora. Nedo dice che si sente la terra.
[dice] Osanna ha raccontato tutto in ogni paese, a voce, uno per uno. Adesso accompagna le classi a vedere le pitture del Respiro. Nessuno le stringe la mano, ma le fanno domande.
[tace] Osanna ha riaperto il registro lei stessa, in piazza, e ha letto ogni riga. Adesso accompagna le classi a vedere le pitture del Respiro.
Livia ha lasciato la giacca del Consorzio a Brandt, e lui le ha dato le chiavi dei recinti. Li ha tolti lei, un’asse alla volta.
tilde/sorride: Eccole.
Dal fondo delle barene arriva una fila lunga, grigia e lilla. In testa cammina un’Errante giovane, con il muso alto.
[lascia] Passa davanti a te senza rallentare. Poi, quando l’ultima è arrivata all’acqua, torna indietro da sola e ti dà una testata nello stomaco.
[tiene] Era partita con loro a settembre, una mattina, senza chiedere. Adesso viene dritta verso di te e ti dà una testata nello stomaco.
noa/ride: Bentornata.
Quella sera, sulla spiaggia, i bambini di Riva Bassa cantano la conta. Tutta, dal primo verso all’ultimo.` },
];
// quello che dice chi non ha una parte in quel momento: [dalla tappa, testo]
export const PAROLE = {
  tilde: [['tilde', 'tilde/calmo: Se torni a dormire, il fuoco è acceso.']], bimbo: [['tilde', 'bimbo/ride: Oggi ho contato nove barche e una Spumola!'], ['osanna1', 'bimbo/pensa: La Spumola a sinistra si è incastrata in una rete. Io non ci arrivo.'], ['nedo', 'bimbo/calmo: I granchi col sale mangiano le alghe. Li ho visti.']],
  nedo: [['osanna2', 'nedo/calmo: Ancora qui? L’acqua sale, sai.']], mugnaio: [['tilde', 'mugnaio/calmo: Le creature leccano i muri del magazzino. Lì dentro c’era sale, una volta.'], ['sale', 'mugnaio/pensa: Sei carri di sale rosa, a novembre. Sono passati di notte. Chi guidava ha pagato la farina in contanti.']],
  iride: [['sale', 'iride/ride: La pala gira anche senza di te! Torna quando vuoi.']], vecchia: [['iride', 'vecchia/sorride: Adesso i bambini vogliono sapere come continua.']], saverio: [['doppio', 'saverio/calmo: …Buona strada.']],
  scalpellina: [['brandt', 'scalpellina/calmo: La Lucerna dei gradoni? Muoviti solo quando non ti guarda.']], brandt: [['marzia', 'brandt/calmo: Un’altra in piedi. Piano piano.']], marzia: [['respiro', 'marzia/ride: Ancora qui? Le grotte sono di là!']],
  ottone: [['mandria', 'ottone/calmo: Al Biancofondo non serve parlare. Resta immobile vicino all’acqua, e lui arriva.']], selene: [['notte', 'selene/calmo: Di notte porta una coperta. Il lago è freddo.'], ['livia3', 'selene/sorride: Il lago adesso è più pulito.']],
  pescatore: [['tilde', 'pescatore/calmo: La Danzera viene all’alba. Se la segui senza fretta, ti fa ballare.'], ['selene', 'pescatore/triste: Quel giorno sul ghiaccio ero io quello che doveva andare. Avevo la febbre.']],
  berta: [['ada', 'berta/calmo: Tienile insieme.']], ada: [['gelo', 'ada/sorride: Cantala, mentre cammini. Serve anche a te.']], guida: [['tilde', 'guida/duro: Il ponte di ghiaccio scricchiola di giorno. Di solito lo fa solo di notte.'], ['muro', 'guida/stupore: Non c’è più. L’ho segnato sulla carta: qui non si passa.']],
  livia: [['tilde', 'livia/calmo: Ci si vede avanti.']], osanna: [['tilde', 'osanna/calmo: Guarda bene, e scrivi solo quello che hai visto.']],
};
// chi c’è e dove: [luogo, posto, dalla tappa, fino alla tappa compresa]
export const DOVE = {
  tilde: [['riva', 'tilde', 'tilde', '']], bimbo: [['riva', 'bimbo', 'tilde', '']], osanna: [['riva', 'osanna', 'tilde', 'seconda'], ['fiume', 'osanna', 'nedo', 'osanna2'], ['ghiaccio', 'osanna', 'ada', 'capofila'], ['viavecchia', [15.4, 19.6], 'bivio1', 'bivio2'], ['altroprato', 'osanna', 'cima', '']],
  livia: [['riva', 'livia', 'osanna1', 'seconda'], ['bosco', 'livia', 'sale', 'sale'], ['cava', 'livia', 'malate', 'brandt'], ['brughiera', 'livia', 'livia3', 'livia3'], ['ultima', 'livia', 'ada', 'ada'], ['ghiaccio', 'livia', 'gelo', 'capofila'], ['viavecchia', [13.6, 18.6], 'bivio1', 'bivio2'], ['altroprato', 'livia', 'cima', '']],
  nedo: [['barene', 'nedo', 'tilde', '']], iride: [['molini', 'iride', 'tilde', '']], vecchia: [['molini', 'vecchia', 'tilde', '']], mugnaio: [['molini', 'mugnaio', 'tilde', '']], saverio: [['bosco', 'saverio', 'tilde', '']], scalpellina: [['cava', 'scalpellina', 'tilde', '']], brandt: [['cava', 'brandt', 'tilde', '']], marzia: [['calanchi', 'marzia', 'tilde', '']], ottone: [['grotte', 'ottone', 'tilde', 'muro']], selene: [['lago', 'selene', 'tilde', '']], pescatore: [['lago', 'pescatore', 'tilde', '']], berta: [['brughiera', 'berta', 'tilde', '']], ada: [['ultima', 'ada', 'tilde', '']], guida: [['ultima', 'guida', 'tilde', '']],
};
for (const [id, m] of Object.entries({ viand1: 'barene', viand2: 'fiume', viand3: 'molini', viand4: 'bosco', viand5: 'roveto', viand6: 'cava', viand7: 'calanchi', viand8: 'calanchi', viand9: 'grotte', viand10: 'brughiera', viand11: 'brughiera' })) DOVE[id] = [[m, id, 'tilde', '']];
export const CIAO = { viand1: 'viand1/sorride: Ssh. Le vedi le canne che si muovono? Non è vento. Ti va una sfida, piano?', viand2: 'viand2/calmo: Il gregge l’ho venduto. Queste no, queste restano. Le vuoi vedere al lavoro?', viand3: 'viand3/ride: Iride dice che do il cambio troppo spesso. Secondo me ha torto. Proviamo?', viand4: 'viand4/calmo: Funghi pochi, pazienza tanta. Vuoi fare due passi di sfida?', viand5: 'viand5/duro: Hai lasciato orme fin dalla strada. Vediamo se combatti meglio di come cammini.', viand6: 'viand6/duro: Ordini di Brandt: si passa, ma piano. Se vuoi scaldarti, io ci sto.', viand7: 'viand7/sorride: Questa conchiglia ha più anni del monte. Le mie compagne quasi. Una sfida?', viand8: 'viand8/ride: Corro da qui alle grotte in un’ora. Riesci a starmi dietro?', viand9: 'viand9/calmo: Disegno quello che la lampada mi lascia vedere. Una sfida al lume?', viand10: 'viand10/ride: Le mie si capiscono senza che io dica niente. E le tue?', viand11: 'viand11/calmo: Il corno serve a chiamare. I colpi pesanti a farsi rispondere. Proviamo?' };
export const leggi = t => { const O = []; let sc = null; for (let r of (t || '').split('\n')) { r = r.trim(); if (!r) continue; let c = null; const q = /^\[(!?\w+)\]\s*(.*)$/.exec(r); if (q) { c = q[1]; r = q[2]; } if (r[0] === '?') { const [, x, s] = /^\?\s*(.*?)\s*>\s*(\w+)$/.exec(r); if (!sc) O.push(sc = { k: 'scelta', c, o: [] }); sc.o.push([x, s]); continue; } sc = null; const m = /^(\w+)\/(\w+): (.*)$/.exec(r); O.push(m && G[m[1]] ? { chi: m[1], es: m[2], t: m[3], c } : { t: r, c }); } return O; };
export const vale = (c, s) => !c || (c[0] === '!' ? !s[c.slice(1)] : !!s[c]);
