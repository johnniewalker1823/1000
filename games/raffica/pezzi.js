// I pezzi dell'aereo e le sfide che li aprono. Solo dati: niente disegno.
// Ogni pezzo cambia il modo di volare e paga qualcosa in cambio.
export const ARMI = {
  mitraglia: { n: 'Mitragliatrice', d: 'Colpi fitti e dritti. Va bene da ogni distanza.', cad: 11, danno: 2, vel: 780, vita: .72, apre: .035, rinc: 3, r: 3 },
  trombone: { n: 'Doppietta', d: 'Una rosa di pallini: terribile da vicino, inutile da lontano. Il rinculo frena.', cad: 2.5, danno: 1.75, vel: 720, vita: .36, apre: .4, grani: 8, rinc: 95, r: 3 },
  cannone: { n: 'Cannone', d: 'Un colpo lento e pesante che attraversa tutto. Il rinculo spinge forte indietro.', cad: 1.15, danno: 13, vel: 920, vita: .9, apre: 0, rinc: 170, r: 9, passa: true },
  razzi: { n: 'Razzi', d: 'Partono piano e inseguono chi hai davanti. Chi è vicino li evita.', cad: 1.6, danno: 4, vel: 190, vita: 1.9, apre: .12, rinc: -8, r: 6, insegue: 3.3, scoppio: 50 },
  coda: { n: 'Mitraglie di coda', d: 'Sparano avanti e indietro insieme, con metà forza per lato.', cad: 10, danno: 2.05, vel: 740, vita: .68, apre: .05, rinc: 0, r: 3, dietro: true },
};
export const CORPI = {
  airone: { n: 'Airone', d: 'Il corpo di sempre: robusto quanto basta, gira bene.', vita: 100, rip: 24, gira: 1, peso: 1, res: 1 },
  testuggine: { n: 'Testuggine', d: 'Lamiera spessa: regge quasi il doppio, ma pesa e gira piano.', vita: 165, rip: 20, gira: .72, peso: 1.22, res: 1.08 },
  rostro: { n: 'Rostro', d: 'Muso d’acciaio: chi viene investito cade, quasi senza danni per l’aereo. I proiettili però fanno più male.', vita: 88, rip: 22, gira: 1, peso: 1.05, res: .94, urto: 20, pelle: 1.45 },
  bombe: { n: 'Portabombe', d: 'Ogni volta che stacchi il motore cade una bomba. Più lento a girare e più fragile.', vita: 86, rip: 22, gira: .86, peso: 1.1, res: 1.02, bombe: 1.1 },
  libellula: { n: 'Libellula', d: 'Tela e canne: gira in un attimo e si ripara in fretta. Bastano pochi colpi.', vita: 78, rip: 40, gira: 1.42, peso: .86, res: 1 },
};
export const MOTORI = {
  stella: { n: 'Stella', d: 'Motore a stella: spinta sicura in ogni momento.', spinta: 620, grav: 1, res: 1, ali: 1 },
  compressore: { n: 'Compressore', d: 'Velocissimo in linea retta. Finché spinge, l’aereo gira a fatica.', spinta: 960, grav: 1, res: 1.1, ali: 1.1, giraOn: .72, giraOff: 1.2 },
  scoppio: { n: 'Scoppio', d: 'Ogni accensione dà uno strappo in avanti. Tenerlo acceso serve a poco.', spinta: 370, grav: .96, res: .84, ali: .9, strappo: 265, ricarica: .5 },
  barca: { n: 'Scafo', d: 'Entra in mare senza danni, ci nuota dentro e salta fuori. In aria spinge meno.', spinta: 545, grav: 1, res: 1, ali: 1, nuota: true },
  aliante: { n: 'Aliante', d: 'Ali lunghe: plana e ripara a motore spento, anche sparando. In salita è debole.', spinta: 430, grav: .55, res: .86, ali: 1.5, plana: true },
};
export const TIPI = { arma: ARMI, corpo: CORPI, motore: MOTORI };
export const NOMI_TIPI = { arma: 'Arma', corpo: 'Corpo', motore: 'Motore' };
export const PRIMI = { arma: 'mitraglia', corpo: 'airone', motore: 'stella' };

// Sfide che aprono i pezzi. s = conti del volo; tot: si sommano fra un volo e l'altro
export const APRE = {
  trombone: { t: 'Abbatti 15 nemici da vicino', n: 15, v: s => s.vicino, tot: 1 },
  cannone: { t: 'Affonda 8 navi', n: 8, v: s => s.navi, tot: 1 },
  razzi: { t: 'Arriva a una serie di 12 in un volo', n: 12, v: s => s.serieMax },
  coda: { t: 'Resta in volo 100 secondi', n: 100, v: s => Math.floor(s.t) },
  testuggine: { t: 'Ripara del tutto l’aereo ridotto male, 6 volte', n: 6, v: s => s.riprese, tot: 1 },
  rostro: { t: 'Abbatti 12 nemici andandogli addosso', n: 12, v: s => s.urti, tot: 1 },
  bombe: { t: 'Affonda 5 sommergibili', n: 5, v: s => s.sommergibile, tot: 1 },
  libellula: { t: 'Abbatti 5 assi', n: 5, v: s => s.asso, tot: 1 },
  compressore: { t: 'Fai 10.000 punti in un volo', n: 10000, v: s => s.punti },
  scoppio: { t: 'Abbatti 30 nemici a motore spento', n: 30, v: s => s.spento, tot: 1 },
  barca: { t: 'Cadi in mare e torna in quota, 10 volte', n: 10, v: s => s.tuffi, tot: 1 },
  aliante: { t: 'Resta in aria 5 secondi a motore spento', n: 5, v: s => Math.floor(s.planata) },
};
// Un'impresa per pezzo, in un volo solo con quel pezzo montato: aprono i colori
export const IMPRESE = {
  mitraglia: { t: 'Arriva a una serie di 15', n: 15, v: s => s.serieMax },
  trombone: { t: 'Abbatti 12 nemici da vicino', n: 12, v: s => s.vicino },
  cannone: { t: 'Con un colpo solo abbattine due, 2 volte', n: 2, v: s => s.doppi },
  razzi: { t: 'Affonda una corazzata', n: 1, v: s => s.corazzata },
  coda: { t: 'Abbatti 8 nemici alle tue spalle', n: 8, v: s => s.dietro },
  airone: { t: 'Resta in volo 2 minuti e mezzo', n: 150, v: s => Math.floor(s.t) },
  testuggine: { t: 'Affonda 6 navi', n: 6, v: s => s.navi },
  rostro: { t: 'Abbatti 15 nemici andandogli addosso', n: 15, v: s => s.urti },
  bombe: { t: 'Affonda 3 navi con le bombe', n: 3, v: s => s.conBombe },
  libellula: { t: 'Vola 25 secondi senza prendere un colpo', n: 25, v: s => Math.floor(s.illeso) },
  stella: { t: 'Fai 20.000 punti', n: 20000, v: s => s.punti },
  compressore: { t: 'Abbatti 2 assi', n: 2, v: s => s.asso },
  scoppio: { t: 'Abbatti 15 nemici a motore spento', n: 15, v: s => s.spento },
  barca: { t: 'Abbatti 4 nemici sparando dall’acqua', n: 4, v: s => s.daSotto },
  aliante: { t: 'Resta in aria 10 secondi a motore spento', n: 10, v: s => Math.floor(s.planata) },
};
// colori dell'aereo: fusoliera, ala, fregio
export const COLORI = [
  { n: 'Corallo', c: ['#f0523d', '#c23327', '#fff1d0'], da: 0 }, { n: 'Limone', c: ['#ffc93c', '#d98e1f', '#1d4e6b'], da: 2 }, { n: 'Avorio', c: ['#fdf0d5', '#d6bd92', '#e0452f'], da: 5 },
  { n: 'Smeraldo', c: ['#2fae7d', '#1b7a5c', '#ffe08a'], da: 8 }, { n: 'Rosa', c: ['#f58ab0', '#c4527f', '#fff1d0'], da: 11 }, { n: 'Argento', c: ['#dfe8ec', '#93a8b5', '#f0523d'], da: 15 },
];

export const vuota = () => ({ aperti: ['mitraglia', 'airone', 'stella'], fatte: [], conti: {}, monta: { ...PRIMI }, colore: 0, voli: 0 });
// aggiorna l'officina coi conti del volo; dà l'elenco di ciò che si è appena aperto. finito = il volo è chiuso e i conti si sommano per sempre
export function verifica(off, s, monta, finito) {
  const nuovi = [];
  for (const [k, q] of Object.entries(APRE)) { if (off.aperti.includes(k)) continue; const base = q.tot ? off.conti[k] || 0 : 0, v = base + q.v(s); if (v >= q.n) { off.aperti.push(k); nuovi.push({ pezzo: k }); delete off.conti[k]; } else if (finito) off.conti[k] = q.tot ? v : Math.max(off.conti[k] || 0, v); }
  for (const k of [monta.arma, monta.corpo, monta.motore]) if (!off.fatte.includes(k) && IMPRESE[k].v(s) >= IMPRESE[k].n) { const prima = COLORI.filter(c => c.da <= off.fatte.length).length; off.fatte.push(k); const c = COLORI.filter(c => c.da <= off.fatte.length); nuovi.push({ impresa: k, colore: c.length > prima ? c.length - 1 : null }); }
  return nuovi;
}
