// Il velo: la logica, senza disegno. Dodici persone, sei leggi, cinque anni. Le leggi cambiano il raccolto, chi paga e che cosa spetta a ognuno.
import { rng, clamp } from '../../js/util.js';
export const BENI = [['pane', 'Pane'], ['liberta', 'Libertà'], ['occasioni', 'Occasioni'], ['rispetto', 'Rispetto']], MINIMO = 3;
/* ---------- i luoghi: da 0 (poco) a 2 (molto) ---------- */
// terra = quanto rende, malanni, mare = commerci, duro = lavori pericolosi, fuori = gente venuta da altrove, vicini = minaccia, fedi = fedi diverse, divario = quanto è disuguale chi parte
export const LUOGHI = {
  valle: { n: 'La valle dei mulini', terra: 2, malanni: 0, mare: 0, duro: 0, fuori: 0, vicini: 1, fedi: 1, divario: 2 },
  porto: { n: 'Il porto vecchio', terra: 1, malanni: 1, mare: 2, duro: 1, fuori: 2, vicini: 0, fedi: 1, divario: 1 },
  miniera: { n: 'La montagna di ferro', terra: 0, malanni: 1, mare: 1, duro: 2, fuori: 1, vicini: 0, fedi: 0, divario: 2 },
  altopiano: { n: 'L’altopiano freddo', terra: 0, malanni: 1, mare: 0, duro: 0, fuori: 0, vicini: 2, fedi: 0, divario: 0 },
  fiume: { n: 'Le terre del fiume', terra: 2, malanni: 2, mare: 1, duro: 0, fuori: 1, vicini: 0, fedi: 0, divario: 1 },
  duetorri: { n: 'Il paese dei due campanili', terra: 1, malanni: 0, mare: 1, duro: 0, fuori: 0, vicini: 1, fedi: 2, divario: 1 },
  telai: { n: 'La città dei telai', terra: 1, malanni: 1, mare: 2, duro: 2, fuori: 1, vicini: 0, fedi: 0, divario: 2 },
  frontiera: { n: 'La frontiera', terra: 1, malanni: 0, mare: 0, duro: 1, fuori: 2, vicini: 2, fedi: 1, divario: 0 },
  isole: { n: 'Le isole basse', terra: 0, malanni: 0, mare: 2, duro: 1, fuori: 0, vicini: 0, fedi: 0, divario: 1 },
  palude: { n: 'La palude bonificata', terra: 1, malanni: 2, mare: 0, duro: 2, fuori: 1, vicini: 0, fedi: 0, divario: 1 },
};
export const FATTI = {
  terra0: 'La terra rende poco: ogni braccio che si ferma si sente.', terra2: 'La terra rende molto, anche quando si lavora senza fretta.',
  malanni2: 'Le febbri tornano quasi ogni anno.', malanni0: 'L’aria è buona e ci si ammala di rado.', mare2: 'I commerci vanno bene, e chi sa fare guadagna in fretta.',
  duro2: 'C’è molto lavoro pericoloso, e qualcuno lo deve fare.', fuori2: 'Molte famiglie sono arrivate da altrove.', vicini2: 'I vicini sono armati e il confine è vicino.',
  fedi2: 'Si prega in due modi diversi, e le due parti si sopportano appena.', divario2: 'Poche famiglie possiedono quasi tutto.', divario0: 'Si parte tutti più o meno con lo stesso.',
};
export const fatti = P => Object.keys(FATTI).filter(k => P[k.slice(0, -1)] === +k.at(-1));
/* ---------- le leggi ---------- */
// pr: quanto piace a chi guarda [la somma, chi sta peggio, la libertà, il merito, l'ordine, l'uguaglianza]; fa: fatti che la sostengono
export const VOCI = ['somma', 'peggio', 'liberta', 'merito', 'ordine', 'uguali'];
export const LEGGI = {
  tasse: { q: 'Quanto versa chi raccoglie di più?', f: 'coins', o: [
    ['Un decimo', 'Al comune resta poco. Chi è bravo lavora di lena.', [1, -2, 2, 2, 0, -2], ['terra0', 'mare2']], ['Un quarto', 'Basta per una o due cose fatte bene.', [2, 1, 0, 0, 1, 0], []], ['Quasi metà', 'Il comune può molto. Qualcuno lavora di meno.', [-1, 2, -2, -2, 0, 2], ['terra2', 'divario2', 'malanni2']]] },
  terra: { q: 'Di chi è la terra?', f: 'wheat', o: [
    ['Di chi ce l’ha già', 'Rende bene, e chi non ne ha lavora per altri.', [1, -2, 2, 1, 2, -2], ['divario0', 'terra0']], ['A tutti un pezzo uguale', 'Rende un po’ meno. Ognuno parte con qualcosa.', [0, 1, 0, 0, -1, 2], ['divario2']], ['Di tutti insieme', 'Si divide il raccolto. L’impegno cala.', [-2, 1, -2, -2, 0, 2], ['terra2']]] },
  cure: { q: 'Chi paga il medico?', f: 'healing', o: [
    ['Chi si ammala', 'Il comune non spende. Chi è povero aspetta.', [0, -2, 2, 1, 0, -2], ['malanni0']], ['Il comune, per chi lavora', 'Costa la metà. Vecchi, bambini e malati cronici restano fuori.', [2, -1, 0, 2, 1, -1], ['terra0']], ['Il comune, per tutti', 'Costa, e molto dove ci si ammala spesso.', [1, 2, -1, -1, 0, 2], ['malanni2', 'duro2']]] },
  scuola: { q: 'Chi può studiare?', f: 'graduate-cap', o: [
    ['Chi può pagarla', 'Il comune non spende. Molto ingegno va sprecato.', [-1, -2, 1, 0, 1, -2], []], ['Tutti, per tre anni', 'Costa poco. Tutti leggono e fanno di conto.', [1, 1, 0, 0, 1, 2], ['terra0', 'divario0']], ['Tre anni a tutti, poi i più bravi', 'Costa di più. Chi ha ingegno arriva in alto, da qualunque casa venga.', [2, 0, 0, 2, 0, 0], ['mare2', 'divario2']]] },
  aiuto: { q: 'E chi non può lavorare?', f: 'sliced-bread', o: [
    ['Ci pensa la famiglia', 'Il comune non spende. Chi è solo, è solo.', [0, -2, 2, 1, 1, -2], ['terra0']], ['Pane e un tetto', 'Costa il giusto. Non è molto, ma nessuno ha fame.', [1, 2, 0, 0, 1, 0], ['malanni2', 'divario2']], ['Quanto chi lavora', 'Costa molto, e qualcuno smette di lavorare.', [-2, 2, -1, -2, -1, 2], ['terra2']]] },
  voto: { q: 'Chi decide sulle leggi nuove?', f: 'papers', o: [
    ['Chi possiede qualcosa', 'Decisioni svelte. Gli altri obbediscono.', [0, -2, -1, 1, 2, -2], ['vicini2']], ['La maggioranza, su tutto', 'Tutti votano. Chi è in pochi può perdere ogni volta.', [2, 0, 0, 0, 0, 1], ['divario0']], ['La maggioranza, ma certi diritti non si toccano', 'Decidere è più lento. Nessuno può essere schiacciato.', [0, 2, 2, 0, -1, 1], ['fedi2', 'fuori2']]] },
  culto: { q: 'Come si prega?', f: 'church', o: [
    ['In un modo solo', 'Il paese è unito. Chi crede altro tace.', [0, -2, -2, 0, 2, 0], ['vicini2']], ['In uno ufficiale, gli altri a casa propria', 'Poche liti. Qualcuno resta di seconda fila.', [1, 0, 0, 0, 2, -1], []], ['Ognuno a modo suo', 'Tutti liberi. All’inizio si litiga di più.', [0, 2, 2, 1, -2, 2], ['fedi2', 'fuori2']]] },
  fuori: { q: 'Che cosa spetta a chi viene da altrove?', f: 'footsteps', o: [
    ['Un lavoro, e basta', 'Costano poco. Non votano e non possiedono.', [1, -2, -1, -1, 1, -2], ['vicini2']], ['Tutto, dopo cinque anni', 'Per cinque anni restano sotto gli altri.', [2, 0, 0, 1, 1, 0], []], ['Tutto, dal primo giorno', 'Servono subito case e attrezzi per loro. Qualcuno protesta.', [0, 2, 2, 1, -2, 2], ['fuori2', 'mare2']]] },
  duro: { q: 'Chi fa il lavoro pericoloso?', f: 'miner', o: [
    ['Chi non trova altro', 'Costa poco. Tocca sempre agli stessi.', [1, -2, 0, 0, 0, -2], ['terra0']], ['Un po’ per uno, a turno', 'Nessuno è escluso. Si lavora peggio.', [-1, 1, -2, -1, 0, 2], ['duro2']], ['Chi vuole, pagato il doppio', 'Costa al comune. Chi rischia è rispettato.', [0, 1, 2, 2, 0, 0], ['mare2']]] },
  eredi: { q: 'Che cosa passa ai figli?', f: 'family-tree', o: [
    ['Tutto', 'Le famiglie forti restano forti.', [0, -1, 2, -1, 2, -2], ['divario0']], ['Metà, il resto al comune', 'Il comune incassa. Si parte meno lontani.', [1, 1, 0, 1, 0, 1], ['divario2']], ['Niente: si riparte da capo', 'Tutti partono uguali. Chi ha figli risparmia meno.', [-1, 1, -2, 2, -2, 2], ['terra2']]] },
  parola: { q: 'Si può criticare il consiglio?', f: 'public-speaker', o: [
    ['No, porta disordine', 'Il paese è quieto. Gli errori non li dice nessuno.', [-1, -1, -2, 0, 2, 0], ['vicini2']], ['Sì, tranne che in guerra', 'Un freno solo quando c’è pericolo.', [1, 0, 0, 0, 1, 0], []], ['Sempre', 'Gli errori si scoprono presto. Si discute su tutto.', [1, 1, 2, 1, -2, 1], ['fedi2']]] },
  difesa: { q: 'Chi difende il paese?', f: 'attached-shield', o: [
    ['Soldati pagati', 'Costano. Gli altri lavorano in pace.', [1, 0, 2, 1, 0, 0], ['mare2']], ['Tirati a sorte', 'Non costa. Può toccare a chiunque.', [0, 0, -2, 0, 2, 2], ['vicini2', 'terra0']], ['Chi si offre', 'Non costa. Potrebbero essere pochi.', [0, 0, 2, 1, -2, 0], []]] },
  debiti: { q: 'E chi non riesce a pagare un debito?', f: 'handcuffs', o: [
    ['Lavora per il creditore finché ha pagato', 'Chi presta è sicuro. Si può perdere la libertà.', [1, -2, -1, 0, 2, -2], ['mare2']], ['Perde la casa, non la libertà', 'Chi presta rischia un po’.', [1, 0, 1, 1, 0, 0], []], ['Dopo sette anni il debito cade', 'Si presta di meno. Nessuno resta in fondo per sempre.', [-1, 2, 0, -1, -1, 1], ['malanni2', 'divario2']]] },
};
const VUOTO = { culto: 1, fuori: 1, parola: 1, difesa: 2, debiti: 1, duro: 0, eredi: 0, terra: 0, voto: 1, cure: 0, scuola: 0, aiuto: 0, tasse: 1 }; // l'uso del posto, dove non si scrive una legge
/* ---------- la gente ---------- */
const NF = 'Ada Berta Cesira Delia Emma Fosca Gilda Irma Lea Mira Nora Ottavia Pina Rosa Sara Tea Velia Zoe Agnese Clelia'.split(' '), NM = 'Aldo Berto Cino Duilio Elio Furio Gino Ivo Lello Mino Nino Oreste Pietro Remo Sandro Tito Ugo Valerio Zeno Amos'.split(' ');
const media = L => L.reduce((a, b) => a + b, 0) / (L.length || 1);
export function societa(k, seme) {
  const P = LUOGHI[k], r = rng(seme), n = 12, nomi = new Set(), G = []; const nome = f => { let x; do x = r.pick(f ? NF : NM); while (nomi.has(x)); nomi.add(x); return x; };
  const ruoli = r.shuffle(['b', 'b', 'v', 'v', ...Array(8).fill('a')]), quota = (q, da = ruoli.map((_, i) => i)) => new Set(r.shuffle([...da]).slice(0, q));
  const adulti = ruoli.map((x, i) => x === 'a' ? i : -1).filter(i => i >= 0), mal = quota([1, 2, 3][P.malanni]), fuo = quota([1, 2, 4][P.fuori]), fed = quota([0, 2, 5][P.fedi]), ric = quota([6, 4, 2][P.divario]), soli = quota(4), T = r.shuffle(Array.from({ length: n }, (_, i) => (i + .5) / n));
  for (let i = 0; i < n; i++) { const f = r() < .5, ru = ruoli[i], w = ric.has(i) ? [.55, .8, 1][P.divario] : r() * [.35, .25, .12][P.divario]; G.push({ i, f, n: nome(f), seme: r.int(1, 9e6), eta: ru === 'b' ? r.int(7, 13) : ru === 'v' ? r.int(66, 79) : r.int(20, 54), ru, t: T[i], w, m: mal.has(i), fu: fuo.has(i) && !ric.has(i), fe: fed.has(i), so: soli.has(i) && !ric.has(i) }); }
  const poveri = adulti.filter(i => !G[i].m).sort((a, b) => G[a].w + G[a].t * .5 - G[b].w - G[b].t * .5).slice(0, [0, 2, 4][P.duro]); for (const i of poveri) G[i].du = 1;
  return { k, seme, G, P };
}
const ME = [[.85, 'ha idee e mani d’oro'], [.65, 'sa fare bene il suo mestiere'], [.4, 'fa un mestiere qualunque'], [0, 'non ha un mestiere']];
export const descrivi = p => { const L = []; if (p.ru === 'b') L.push(p.t > .65 ? 'impara tutto al volo' : 'va ancora a giocare al fiume'); else if (p.ru === 'v') L.push('non può più lavorare'); else L.push(p.du ? 'fa il lavoro pericoloso' : ME.find(x => p.t >= x[0])[1]); L.push(p.w > .5 ? 'la sua famiglia possiede molto' : p.w > .2 ? 'ha un piccolo campo' : 'non possiede niente'); if (p.m) L.push('ha una salute fragile'); if (p.fu) L.push('viene da altrove'); if (p.fe) L.push('prega in un altro modo'); if (p.so) L.push('non ha parenti'); return L; };
const TU = { 'impara tutto al volo': 'impari tutto al volo', 'va ancora a giocare al fiume': 'vai ancora a giocare al fiume', 'non può più lavorare': 'non puoi più lavorare', 'fa il lavoro pericoloso': 'fai il lavoro pericoloso', 'ha idee e mani d’oro': 'hai idee e mani d’oro', 'sa fare bene il suo mestiere': 'sai fare bene il tuo mestiere', 'fa un mestiere qualunque': 'fai un mestiere qualunque', 'non ha un mestiere': 'non hai un mestiere', 'la sua famiglia possiede molto': 'la tua famiglia possiede molto', 'ha un piccolo campo': 'hai un piccolo campo', 'non possiede niente': 'non possiedi niente', 'ha una salute fragile': 'hai una salute fragile', 'viene da altrove': 'vieni da altrove', 'prega in un altro modo': 'preghi in un altro modo', 'non ha parenti': 'non hai parenti' };
export const descriviTi = p => descrivi(p).map(x => TU[x] || x);
/* ---------- l'anno normale ---------- */
export function conti(S, legge) {
  const { P, G } = S, l = { ...VUOTO, ...legge }, r = [.1, .25, .45][l.tasse], B = {};
  let lena = 1 - r * (.36 + .17 * P.mare) - [0, .05, .17][l.terra] - (l.aiuto === 2 ? .06 : 0) - (l.eredi === 2 ? .05 : 0) - (l.debiti === 2 ? .03 : 0) + (l.parola === 2 ? .02 : l.parola === 0 ? -.04 : 0) - (l.voto === 2 ? .02 : 0);
  if (l.cure === 0) lena -= .05 * P.malanni; else if (l.cure === 1) lena -= .015 * P.malanni; const fert = [.7, .95, 1.25][P.terra];
  const colto = p => l.scuola === 0 ? (p.w > .5 ? .3 : 0) : l.scuola === 1 ? .16 : .16 + (p.t > .6 ? .3 : 0);
  const lavora = p => (p.ru === 'b' ? 0 : p.ru === 'v' ? .15 : 1) * (p.m ? (l.cure === 2 ? .7 : l.cure === 1 && p.ru === 'a' ? .65 : .35) : 1);
  let campi = G.map(p => p.w); if (l.eredi === 1) campi = campi.map(w => w * .75 + .06); if (l.eredi === 2) campi = campi.map(w => w * .45 + .16); const tw = campi.reduce((a, b) => a + b, 0);
  const frutto = G.map((p, i) => lavora(p) * (.3 + p.t * (.9 + .45 * P.mare)) * (1 + colto(p)) * lena * (.55 + fert * .45)), rendita = 4.2 * fert * lena * (l.terra === 0 ? 1 : .94);
  const senza = l.fuori === 0, terra = G.map((p, i) => l.terra === 0 ? (senza && p.fu ? 0 : campi[i] / tw * rendita) : rendita / 12);
  if (l.fuori === 0) G.forEach((p, i) => { if (p.fu) frutto[i] *= .6; }); else if (l.fuori === 1) G.forEach((p, i) => { if (p.fu) frutto[i] *= .85; });
  if (P.duro) G.forEach((p, i) => { if (p.du) frutto[i] *= [.75, .95, 1.5][l.duro]; else if (l.duro === 1) frutto[i] *= .96; });
  let lordo = G.map((p, i) => frutto[i] + terra[i]); if (l.terra === 2) { const m = media(lordo); lordo = lordo.map(x => x * .4 + m * .6); }
  const tot = lordo.reduce((a, b) => a + b, 0), mm = tot / 12, tassa = lordo.map(x => x * r * clamp(.35 + .65 * x / mm, .35, 1.25)), cassa = tassa.reduce((a, b) => a + b, 0) + (l.eredi ? [0, .35, .6][l.eredi] : 0);
  const fermi = G.filter(p => p.ru !== 'a' || p.m).length, costi = { cure: [0, .32, .72][l.cure] * (.6 + .55 * P.malanni), scuola: [0, .5, 1.35][l.scuola], aiuto: [0, .26, .46][l.aiuto] * fermi, difesa: l.difesa === 0 ? .35 + .4 * P.vicini : 0, duro: P.duro && l.duro === 2 ? .5 * P.duro : 0, fuori: [0, .12, .4][l.fuori] * P.fuori, voto: l.voto === 2 ? .15 : 0 };
  const spesa = Object.values(costi).reduce((a, b) => a + b, 0), q = spesa ? Math.min(1, cassa / spesa) : 1, resto = Math.max(0, cassa - spesa) * .8 / 12, netto = lordo.map((x, i) => x - tassa[i] + resto);
  // chi non lavora vive con la famiglia: chi ha parenti prende qualcosa da chi raccoglie
  const casa = p => p.so ? .06 : .3 + .3 * p.w, dati = G.map(p => { const f = p.ru !== 'a' || p.m; if (!f) return 0; return Math.max(casa(p), [0, .44, .95][l.aiuto] * q + (p.so ? 0 : .1)); });
  const pane = netto.map((x, i) => { const y = Math.max(x + (G[i].ru === 'a' && !G[i].m ? 0 : dati[i]), 0); return 10 * y / (y + .7); }), alto = Math.max(...pane), stac = alto - media(pane);
  const V = G.map((p, i) => {
    let li = 8.4, oc = 0, ri = 6.2; const po = pane[i]; if (l.tasse === 2) li -= p.w > .5 ? 1.6 : .4; if (l.terra === 2) li -= 1.4;
    const vota = l.voto !== 0 || campi[i] > .2 && !(p.fu && l.fuori === 0); if (!vota) { li -= 2.1; ri -= 1.4; } if (l.voto === 1 && (p.fe || p.fu)) { li -= 1.5; ri -= .8; } if (l.voto === 2) li += .5;
    if (p.fe) { li -= [4.6, 1.6, 0][l.culto]; ri -= [2.8, 1.7, 0][l.culto]; } else if (l.culto === 0) li -= 1; else if (l.culto === 2 && P.fedi === 2) ri -= .7;
    if (p.fu) { li -= [3.6, 1.6, 0][l.fuori]; ri -= [3, 1.2, 0][l.fuori]; } else if (l.fuori === 2 && P.fuori === 2) ri -= .5;
    li -= [2.4, .6, 0][l.parola]; ri += [-.5, 0, .4][l.parola]; if (l.difesa === 1 && p.ru === 'a') li -= 1 + .5 * P.vicini; if (P.duro && l.duro === 1 && p.ru === 'a') li -= 1; if (p.du) { li -= l.duro === 0 ? 1.2 : 0; ri += [-2.7, .8, 1.3][l.duro]; }
    if (l.debiti === 0 && po < 4.4) { li -= 3; ri -= 1; } if (l.debiti === 1 && po < 3.4) ri -= .8;
    const cas = clamp(campi[i] * 1.2 + (l.terra === 0 ? 0 : .15), 0, 1); oc = l.scuola === 0 ? 1.4 + 6 * cas + 1.5 * p.t : l.scuola === 1 ? (3.4 + 2.6 * cas + 1.4 * p.t) : 3 + 2.2 * cas + 4 * p.t; if (l.scuola) oc -= (1 - q) * 2.4; oc += P.mare * .4 + [0, .5, 1][l.eredi] * (cas < .4 ? 1 : -.8); if (p.fu) oc -= [2.6, 1, 0][l.fuori]; if (p.ru === 'v') oc = oc * .5 + 2.6; if (p.m) oc -= [2, p.ru === 'a' ? .8 : 1.8, .6][l.cure];
    if (p.ru !== 'a' || p.m) ri += [-1.4, -.1, .9][l.aiuto] * (p.ru === 'b' ? .5 : 1); if (p.so) ri -= .4; ri += (po - 5) * .16 - Math.max(0, stac - 2.6) * .3; if (l.terra === 1) ri += .5;
    return [po, li, oc, ri].map(x => clamp(x, 0, 10));
  });
  return { V, q, cassa, spesa, costi, lena, tot, l };
}
/* ---------- quello che succede ---------- */
// peso(S): quanto è probabile; t(l): che cosa accade; a(p, l, P, q): quanto cambia per ognuno [pane, libertà, occasioni, rispetto]; tu(p, l): che cosa vuol dire per chi lo vive; s(p, l): due strade
const Z = [0, 0, 0, 0], ferm = p => p.ru !== 'a' || p.m, pov = p => p.w < .2;
export const EVENTI = {
  febbre: { f: 'poison-cloud', n: 'Le febbri', peso: P => .5 + P.malanni * 1.5, chi: p => p.m || p.ru !== 'a' || p.i % 4 === 0, t: l => ['Il medico passa solo da chi può pagarlo.', 'Il medico cura chi lavora. Gli altri aspettano.', 'Il medico passa casa per casa.'][l.cure],
    a: (p, l, P, q, x) => !x ? [-.2, 0, 0, 0] : l.cure === 2 ? [-.6 - (1 - q) * 2, 0, 0, .2] : l.cure === 1 ? (p.ru === 'a' ? [-.7, 0, 0, 0] : [-1.7, 0, -.8, -.9]) : pov(p) ? [-2.4, 0, -1, -1] : [-1.2, 0, 0, 0],
    tu: (p, l, x) => !x ? 'La febbre non entra in casa tua. Dai vicini sì.' : l.cure === 2 ? 'Febbre alta per otto giorni. Il medico viene, e non chiede niente.' : l.cure === 1 && p.ru !== 'a' ? 'Febbre alta. Il medico non può passare: non sei tra chi lavora.' : pov(p) && l.cure === 0 ? 'Febbre alta. Il medico costa quanto un inverno di pane.' : 'Febbre alta. Il medico viene, e il conto si sente.',
    s: (p, l, x) => x ? [['Riposare finché passa', [-.4, 0, 0, .3], 'Ti rimetti piano. Il lavoro resta indietro.'], ['Alzarsi e andare avanti', p.m || p.ru === 'v' ? [-.9, 0, 0, .1] : [.5, 0, 0, 0], p.m || p.ru === 'v' ? 'Il corpo non regge. Una settimana dopo si ricomincia da capo.' : 'Va bene, ma per un soffio.']] : [['Portare la zuppa ai vicini', [-.3, 0, 0, .9], 'Se ne ricorderanno.'], ['Chiudere la porta', [.1, 0, 0, -.4], 'Nessun contagio. E nessun saluto, per un po’.']] },
  carestia: { f: 'falling-leaf', n: 'Un raccolto magro', peso: P => 1.6 - P.terra * .6, chi: p => p.w < .5, t: l => ['Il grano finisce a febbraio. Chi ne ha lo vende caro.', 'Il comune apre il granaio: una pagnotta al giorno a chi non ne ha.', 'Il granaio del comune si divide in parti uguali.'][l.aiuto],
    a: (p, l, P, q, x) => l.aiuto === 0 ? (x ? [-1.9, 0, 0, -.6] : [.4, 0, 0, 0]) : l.aiuto === 1 ? (x ? [-.8 - (1 - q), 0, 0, 0] : [-.5, 0, 0, 0]) : [-1 - (1 - q), 0, 0, .3],
    tu: (p, l, x) => !x ? 'La tua dispensa è piena. Alla porta c’è già la fila.' : l.aiuto === 0 ? 'A febbraio resta mezzo sacco. Mancano tre mesi al raccolto.' : 'Si mangia meno, ma si mangia tutti i giorni.',
    s: (p, l, x) => x ? [['Chiedere un prestito', l.debiti === 0 ? [1.4, -2.2, 0, -.7] : l.debiti === 1 ? [1.1, 0, -.5, -.2] : [.8, 0, 0, 0], ['Il pane c’è. Ma il debito non si chiude, e adesso lavori per chi te l’ha dato.', 'Il pane c’è. In primavera se ne va il pezzo di casa migliore.', 'Ti prestano poco, ma basta. Fra sette anni nessuno lo ricorderà.'][l.debiti]], ['Stringere la cinghia', [-.6, 0, 0, .3], 'È un inverno lungo.']] : [['Vendere caro', [1.1, 0, 0, -1.3], 'Il guadagno è buono. Il saluto, per strada, no.'], ['Vendere al prezzo di sempre', [-.2, 0, 0, 1.1], 'La gente se lo ricorda.']] },
  crollo: { f: 'mine-wagon', n: 'Un crollo sul lavoro', peso: P => P.duro * 1.4, chi: p => p.du, t: l => ['Era il turno dei soliti: chi non trova altro.', 'Quella settimana il turno era toccato a gente di ogni casa.', 'Avevano scelto quel lavoro, e la paga era doppia.'][l.duro],
    a: (p, l, P, q, x) => l.duro === 1 ? (p.ru === 'a' ? [-.7, 0, 0, .3] : Z) : x ? (l.duro === 0 ? [-2, 0, -1, -1] : [-.7, 0, 0, .5]) : Z,
    tu: (p, l, x) => x && l.duro !== 1 ? (l.duro ? 'Eri là sotto. Il comune paga la gamba rotta, e la gente si toglie il cappello.' : 'Eri là sotto. Per tre mesi non si lavora, e non si mangia.') : l.duro === 1 && p.ru === 'a' ? 'Poteva essere il tuo turno. Era quello di chi abita qui accanto.' : 'Si sente il tonfo fin da casa tua.',
    s: (p, l) => [['Chiedere travi nuove al consiglio', l.parola === 0 ? [0, -1.4, 0, -.2] : [.2, 0, 0, .9], l.parola === 0 ? 'Ti dicono che criticare il consiglio è vietato. Passi una notte al fresco.' : 'Il consiglio ascolta. Le travi arrivano in un mese.'], ['Dare una mano a scavare', [-.3, 0, 0, .7], 'Li tirano fuori tutti.']] },
  guerra: { f: 'crossed-swords', n: 'I vicini passano il confine', peso: P => P.vicini * 1.3, chi: p => p.ru === 'a' && !p.m, t: l => ['I soldati pagati tengono il ponte.', 'Si tira a sorte: un nome ogni tre.', 'Si presenta chi vuole. Non bastano, e il ponte cade.'][l.difesa],
    a: (p, l, P, q, x) => l.difesa === 0 ? [-.4, 0, 0, 0] : l.difesa === 1 ? (x ? (p.i % 3 === 0 ? [-1.2, -1.4, -.6, .8] : [-.4, -.4, 0, 0]) : [-.3, 0, 0, 0]) : [-1.3, -.8, -.3, 0],
    tu: (p, l, x) => l.difesa === 0 ? 'Il confine tiene. Da casa tua si vedono solo i fuochi.' : l.difesa === 1 ? (x && p.i % 3 === 0 ? 'Esce il tuo nome. Hai due giorni per preparare la sacca.' : x ? 'Il tuo nome resta nell’urna. Questa volta.' : 'Dal paese parte un nome ogni tre. Il tuo non è fra quelli da tirare.') : 'Entrano di notte. Prendono le bestie e metà del grano.',
    s: (p, l, x) => x ? [['Andare al ponte', [-.6, 0, 0, 1.3], 'Torni con una cicatrice, e ti fanno posto alla fontana.'], ['Nascondere il grano', [.6, 0, 0, -.7], 'Il grano è salvo. Qualcuno ti ha visto.']] : [['Ospitare chi ha perso la casa', [-.5, 0, 0, 1], 'Si sta stretti, e si sta insieme.'], ['Restare in casa', Z, 'Passa anche questa.']] },
  festa: { f: 'candle-light', n: 'Il giorno di festa', peso: P => .3 + P.fedi * 1.2, chi: p => p.fe, t: l => ['La processione è una sola. Chi non viene, si nota.', 'La piazza è per la fede ufficiale. Gli altri pregano con le finestre chiuse.', 'Due processioni, due strade, e un ingorgo alla fontana.'][l.culto],
    a: (p, l, P, q, x) => l.culto === 0 ? (x ? [0, -1.4, 0, -1.1] : [0, 0, 0, .3]) : l.culto === 1 ? (x ? [0, -.4, 0, -.6] : [0, 0, 0, .2]) : [0, 0, 0, P.fedi === 2 && !x ? -.2 : .3],
    tu: (p, l, x) => x ? ['Dietro la processione ci vai anche tu, e muovi le labbra.', 'La tua preghiera si dice piano, con le tende tirate.', 'Per la prima volta canti in mezzo alla strada.'][l.culto] : ['Cammini davanti, con il vestito buono.', 'La piazza è vostra, come ogni anno.', 'L’altra processione vi taglia la strada. Qualcuno ride, qualcuno no.'][l.culto],
    s: (p, l, x) => x ? [['Pregare a modo proprio', l.culto === 0 ? [-.4, -1.2, 0, 1] : [0, .3, 0, .4], l.culto === 0 ? 'Arriva la multa. Ma alla porta, di notte, qualcuno lascia un fiore.' : 'Nessuno dice niente. È già molto.'], ['Non farsi notare', [0, -.3, 0, -.4], 'La giornata passa.']] : [['Salutare quelli dell’altra strada', [0, 0, 0, .5], 'Due rispondono. È un inizio.'], ['Tirare dritto', Z, 'La festa finisce come sempre.']] },
  bravo: { f: 'book-pile', n: 'Un posto alla scuola grande', peso: P => .6 + P.mare * .6, chi: p => p.t > .6, t: l => ['Il posto va a chi può pagare tre anni di retta.', 'Nessun aiuto dopo i tre anni di base. Chi vuole continuare paga.', 'Il comune paga gli studi a chi ha più ingegno.'][l.scuola],
    a: (p, l, P, q, x) => l.scuola === 2 ? (x ? [.7, 0, 1.6 * q, .5] : [.2, 0, 0, 0]) : p.w > .5 ? [.3, 0, 1, .3] : x ? [0, 0, -1, -.4] : Z,
    tu: (p, l, x) => x && l.scuola === 2 ? 'Il tuo nome è in cima alla lista. La casa da cui vieni non conta.' : p.w > .5 && l.scuola !== 2 ? 'La retta è pagata prima ancora di chiedere se il posto ti piace.' : x ? 'Sapresti fare tutto quello che chiedono. La retta costa più della casa.' : 'Il posto non è per te. Però il ponte nuovo lo progetta chi ci è andato.',
    s: (p, l, x) => x && p.w <= .5 && l.scuola !== 2 ? [['Studiare di notte', [-.6, 0, 1.2, .4], 'Le candele costano, ma i libri restano.'], ['Lasciar perdere', [.3, 0, -.5, -.3], 'C’è da lavorare.']] : [['Imparare qualcosa di nuovo', [-.2, 0, .7, .1], 'Serve sempre.'], ['Pensare al lavoro', [.4, 0, 0, 0], 'La stagione è buona.']] },
  mercanti: { f: 'swap-bag', n: 'La nave dei mercanti', peso: P => P.mare * 1.1, chi: p => p.t > .5 && p.ru === 'a', t: l => ['Affari d’oro per chi sa fare: al comune resta un decimo.', 'Buoni affari, e il comune ripara la strada.', 'Buoni affari, ma quasi metà va al comune.'][l.tasse],
    a: (p, l, P, q, x) => x ? [[1.5, 1.1, .5][l.tasse], 0, .4, [.3, .3, .1][l.tasse]] : [[0, .3, .6][l.tasse], 0, 0, [-.3, 0, .1][l.tasse]],
    tu: (p, l, x) => x ? 'Vendi in un giorno quello che di solito vendi in un anno.' : l.tasse === 0 ? 'Sul molo girano monete. Vicino a casa tua, no.' : 'Tu non hai niente da vendere, ma con quei soldi il comune sistema il pozzo.',
    s: () => [['Comprare merce da rivendere', [.4, 0, .4, 0], 'Un po’ si vende, un po’ resta.'], ['Mettere da parte', [.5, 0, 0, 0], 'Le monete fanno poco rumore, sotto l’asse.']] },
  accusa: { f: 'uncertainty', n: 'È sparito un cavallo', peso: P => .3 + P.fuori * 1.2, chi: p => p.fu, t: l => ['La colpa cade su chi viene da altrove. Senza diritti, non possono rispondere.', 'La colpa cade su chi viene da altrove. In piazza si vota, e si vota in fretta.', 'La colpa cade su chi viene da altrove. Ma ci vuole un processo, e il cavallo salta fuori.'][l.fuori === 0 ? 0 : l.voto === 2 || l.fuori === 2 ? 2 : 1],
    a: (p, l, P, q, x) => { const k = l.fuori === 0 ? 0 : l.voto === 2 || l.fuori === 2 ? 2 : 1; return x ? [[-.8, -1.7, 0, -1.4], [-.4, -.9, 0, -1], [0, 0, 0, .1]][k] : Z; },
    tu: (p, l, x) => x ? 'Alla fontana smettono di parlare quando arrivi.' : 'Tu non c’entri. Ma ti chiedono che cosa ne pensi.',
    s: (p, l, x) => [[x ? 'Difendersi davanti a tutti' : 'Dire che mancano le prove', l.parola === 0 ? [0, -1, 0, .5] : [0, 0, 0, 1], l.parola === 0 ? 'Il consiglio non gradisce. Però qualcuno ci ripensa.' : 'La piazza si calma.'], ['Tacere', [0, 0, 0, x ? -.7 : -.4], 'La voce gira ancora per mesi.']] },
  errore: { f: 'stone-bridge', n: 'Il consiglio sbaglia', peso: () => 1, chi: p => pov(p), t: l => ['Il ponte nuovo è storto. Lo sanno tutti, non lo dice nessuno. Cade a novembre.', 'Il ponte nuovo è storto. Qualcuno lo dice, tardi, e metà va rifatta.', 'Il ponte nuovo è storto. Lo gridano il primo giorno, e si rimedia con poco.'][l.parola],
    a: (p, l) => [[-1.2, 0, 0, -.3], [-.5, 0, 0, 0], [0, 0, 0, .3]][l.parola], tu: (p, l) => ['Il ponte era la tua strada per i campi.', 'Per due mesi si gira dal guado.', 'Si discute fino a notte. Il giorno dopo il pilone è dritto.'][l.parola],
    s: (p, l) => [['Dire di chi è la colpa', [[0, -1.6, 0, .6], [0, 0, 0, .6], [0, 0, 0, .5]][l.parola], ['Una settimana in cella. Quando esci, ti offrono da bere.', 'Mugugnano, ma prendono nota.', 'La prossima volta ti chiedono prima.'][l.parola]], ['Aiutare a rifarlo', [-.3, 0, 0, .7], 'Pietra su pietra.']] },
  tassan: { f: 'gavel', n: 'Si vota una legge nuova', peso: () => 1, chi: p => p.fe || p.fu || pov(p), t: l => ['Chi possiede qualcosa vota: d’ora in poi il bosco è chiuso a chi non ha terra.', 'Per nove voti a tre: il mercato si sposta lontano dalle case di chi è in minoranza.', 'Si vota di spostare il mercato, ma i diritti di chi è in minoranza non si toccano. Si trova un posto a metà.'][l.voto],
    a: (p, l) => l.voto === 0 ? (pov(p) ? [-.9, -.5, 0, -.5] : [.4, 0, 0, 0]) : l.voto === 1 ? (p.fe || p.fu ? [-.7, -.7, 0, -.6] : [.3, 0, 0, 0]) : [0, .2, 0, .2],
    tu: (p, l) => l.voto === 0 ? (pov(p) ? 'Senza bosco non c’è legna. Nessuno ti ha chiesto niente.' : 'Hai votato anche tu.') : l.voto === 1 ? (p.fe || p.fu ? 'Alzi la mano. Siete sempre troppo pochi.' : 'Alzi la mano con gli altri. In fondo alla sala qualcuno esce.') : 'Ci sono volute quattro sere, ma nessuno esce sbattendo la porta.',
    s: (p, l) => [['Parlare in assemblea', l.parola === 0 ? [0, -.8, 0, .3] : [0, .2, 0, .7], l.parola === 0 ? 'Ti fanno sedere prima della fine.' : 'Qualcuno, uscendo, ti dà ragione.'], ['Adattarsi', [.2, 0, 0, -.4], 'Si trova sempre un modo.']] },
  figli: { f: 'house-keys', n: 'Una casa cambia padrone', peso: P => .7 + P.divario * .4, chi: p => p.w > .5, t: l => ['Muore il più ricco del paese. Tutto passa ai figli.', 'Muore il più ricco del paese. Metà ai figli, metà al comune.', 'Muore il più ricco del paese. La casa grande diventa scuola e granaio.'][l.eredi],
    a: (p, l, P, q, x) => l.eredi === 0 ? (x ? [.7, 0, .4, .2] : [0, 0, -.4, -.3]) : l.eredi === 1 ? (x ? [.1, 0, 0, 0] : [.3, 0, .2, 0]) : x ? [-.8, -.4, -.3, -.2] : [.4, 0, .5, .2],
    tu: (p, l, x) => x ? ['Un altro campo si aggiunge ai tuoi.', 'Un campo a te, uno al comune.', 'Di quella casa a te resta un orologio.'][l.eredi] : ['Le chiavi passano di mano. Non nella tua.', 'Nel campo del comune puoi mettere due file di fagioli.', 'Nella sala dei banchetti adesso si impara a leggere.'][l.eredi],
    s: () => [['Mettere radici: riparare la casa', [-.3, 0, .2, .5], 'Il tetto non perde più.'], ['Lavorare di più', [.6, 0, 0, -.1], 'Le mani si lamentano, la dispensa no.']] },
};
export function trama(S) { const r = rng(S.seme * 7 + 5), L = Object.entries(EVENTI).map(([k, e]) => [k, e.peso(S.P)]), O = []; while (O.length < 5) { const T = L.filter(([k]) => !O.includes(k)), s = T.reduce((a, x) => a + x[1], 0); let u = r() * s; for (const [k, p] of T) if ((u -= p) <= 0) { O.push(k); break; } } return O; }
// tutta la storia fino all'anno `anni`: scelte[i] = strada presa da chi gioca
export function storia(S, legge, tr, tu = -1, scelte = [], anni = 5) {
  const c = conti(S, legge), V = c.V.map(v => [...v]); for (let a = 0; a < Math.min(anni, tr.length); a++) { const E = EVENTI[tr[a]]; S.G.forEach((p, i) => { const x = !!E.chi(p), d = E.a(p, c.l, S.P, c.q, x); let w = Z; if (i === tu && scelte[a] !== undefined) w = E.s(p, c.l, x)[scelte[a]][1]; for (let k = 0; k < 4; k++) V[i][k] = clamp(V[i][k] + d[k] * (d[k] < 0 ? .55 : .7) + w[k] * .8, 0, 10); }); }
  return { ...c, V, base: c.V };
}
export const peggio = v => Math.min(...v), sotto = v => peggio(v) < MINIMO, stato = v => { const m = (media(v) + peggio(v)) / 2; return sotto(v) ? 0 : m < 4.9 ? 1 : m < 6.1 ? 2 : 3; };
export function esito(H, tu) { const giu = H.V.map((v, i) => sotto(v) ? i : -1).filter(i => i >= 0), pane = media(H.V.map(v => v[0])), tutto = media(H.V.map(media)); return { giu, pane, tutto, tua: tu >= 0 && !sotto(H.V[tu]), media }; }
const QT = { facile: [.08, .68], medio: [.022, .85], difficile: [.008, .92] };
// i traguardi si misurano provando tutte le leggi possibili in quel posto: si può sempre arrivarci
export function traguardi(S, O, tr, liv = 'medio') { const A = [], N = 3 ** O.length; for (let c = 0; c < N; c++) { let x = c; const l = {}; for (const k of O) { l[k] = x % 3; x = x / 3 | 0; } const e = esito(storia(S, l, tr), -1); A.push([e.giu.length, e.pane]); } const g = A.map(a => a[0]).sort((a, b) => a - b), p = A.map(a => a[1]).sort((a, b) => a - b), T = { giu: g[N * QT[liv][0] | 0], pane: Math.round(p[N * QT[liv][1] | 0] * 10) / 10, dura: g[N * .4 | 0] }; T.tutti = A.filter(a => a[0] <= T.giu && a[1] >= T.pane).length / N; return T; }
/* ---------- quali leggi si discutono ---------- */
export function ordine(S) { const P = S.P, r = rng(S.seme * 3 + 1), pesi = { terra: 1 + P.divario * .6, cure: .8 + P.malanni, scuola: 1 + P.mare * .5, aiuto: 1.4, voto: 1.1, culto: P.fedi * 1.4, fuori: P.fuori * 1.3, duro: P.duro * 1.3, eredi: .3 + P.divario * .7, parola: .7, difesa: P.vicini * 1.1, debiti: .7 }, L = Object.entries(pesi).map(([k, w]) => [k, w * (.7 + r() * .6)]).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]); return ['tasse', ...Object.keys(LEGGI).filter(k => L.includes(k))]; }
/* ---------- chi siede nel consiglio ---------- */
export const TESTE = {
  somma: { n: 'Olga', f: 1, c: '#ffc766', d: 'Fa i conti per tutto il paese', dice: 'A me interessa quanto si sta bene in tutto, sommando tutti.' }, peggio: { n: 'Bruno', f: 0, c: '#6fd3dd', d: 'Guarda sempre chi sta peggio', dice: 'Potrei essere l’ultimo della fila. Voglio che anche l’ultimo se la cavi.' },
  liberta: { n: 'Livia', f: 1, c: '#a5e07a', d: 'Non vuole padroni', dice: 'Lasciate in pace la gente. Ognuno faccia della sua vita ciò che vuole.' }, merito: { n: 'Corrado', f: 0, c: '#ff9a8c', d: 'A ciascuno secondo il suo impegno', dice: 'Chi fa di più deve avere di più. Il resto è ingiusto.' },
  ordine: { n: 'Ersilia', f: 1, c: '#c3b6f2', d: 'Teme le liti più di tutto', dice: 'Un paese che litiga non arriva alla primavera.' }, uguali: { n: 'Tobia', f: 0, c: '#ff9fc4', d: 'Vuole che nessuno stia sopra', dice: 'Non sopporto che uno abbassi gli occhi davanti a un altro.' },
};
export const piace = (v, k, o) => LEGGI[k].o[o][2][VOCI.indexOf(v)];
export const preferita = (v, k) => { let b = 0; for (let o = 1; o < 3; o++) if (piace(v, k, o) > piace(v, k, b)) b = o; return b; };
export const daccordo = (v, k, o) => piace(v, k, o) >= 1 || piace(v, k, o) === piace(v, k, preferita(v, k));
// un fatto del posto convince chi non è troppo lontano, se sostiene davvero quella legge
export const convince = (v, k, o, fatto) => LEGGI[k].o[o][3].includes(fatto) && piace(v, k, o) >= -1;
export const consiglio = seme => rng(seme * 11 + 3).shuffle([...VOCI]).slice(0, 3);

// di quale legge ha sofferto di più una persona: si prova a cambiarne una alla volta
export function perche(S, legge, tr, tu, scelte, i) { const v0 = storia(S, legge, tr, tu, scelte).V[i], b = peggio(v0), k = v0.indexOf(b); let m = null; for (const q in legge) for (let o = 0; o < 3; o++) if (o !== legge[q]) { const d = peggio(storia(S, { ...legge, [q]: o }, tr, tu, scelte).V[i]) - b; if (d > .35 && (!m || d > m.d)) m = { q, o, d }; } return { k, b, m }; }
// a quale idea di giustizia somigliano le leggi scritte
export function somiglia(LL) { const Q = VOCI.map(() => []); for (const l of LL) for (const q in l) { const T = LEGGI[q].o; VOCI.forEach((v, j) => { const x = T.map(o => o[2][j]), a = Math.min(...x), b = Math.max(...x); if (b > a) Q[j].push((x[l[q]] - a) / (b - a)); }); } return VOCI.map((v, j) => [v, media(Q[j])]).sort((a, b) => b[1] - a[1]); }
