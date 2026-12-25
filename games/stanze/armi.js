// Armi: d cadenza, c colpi nel caricatore, r ricarica, m munizioni in tutto (0 = infinite), p prezzo. s(S, a) spara verso l'angolo a.
const P = (S, a, v, dan, o) => S.tiro(S.x + Math.cos(a) * 14, S.y + Math.sin(a) * 14, a, v, dan * S.dm, { pas: S.ha('lente') ? 2 : 0, n: S.ha('gomma') ? 1 : 0, ...o });
const J = k => (Math.random() - .5) * k;
export const ARMI = {
  servizio: { n: 'Pistola d’ordinanza', d: .24, c: 10, r: .9, m: 0, p: 0, f: 'pistola', s: (S, a) => P(S, a + J(.06), 480, 3.2) },
  revolver: { n: 'Revolver', d: .36, c: 6, r: 1.1, m: 90, p: 30, f: 'fucile', s: (S, a) => P(S, a, 620, 8, { r: 5, l: 16 }) },
  doppietta: { n: 'Doppietta', d: .5, c: 2, r: .9, m: 70, p: 35, f: 'fucilone', sc: 6, s: (S, a) => { for (let i = 0; i < 8; i++) P(S, a + J(.5), 420 + J(90), 2.8, { life: .42 }); } },
  pompa: { n: 'Fucile a pompa', d: .62, c: 6, r: 1.5, m: 80, p: 40, f: 'fucilone', sc: 5, s: (S, a) => { for (let i = 0; i < 6; i++) P(S, a + (i - 2.5) * .08, 520, 3.4, { life: .55 }); } },
  mitra: { n: 'Mitra', d: .08, c: 32, r: 1.2, m: 420, p: 40, f: 'mitra', s: (S, a) => P(S, a + J(.2), 540, 1.9) },
  assalto: { n: 'Fucile d’assalto', d: .11, c: 30, r: 1.4, m: 330, p: 50, f: 'mitra', s: (S, a) => P(S, a + J(.07), 660, 2.8, { l: 15 }) },
  precisione: { n: 'Fucile di precisione', d: .85, c: 5, r: 1.6, m: 45, p: 45, f: 'fucile', sc: 5, s: (S, a) => P(S, a, 1100, 26, { pas: true, l: 40, c: '#fff' }) },
  balestra: { n: 'Balestra', d: .75, c: 1, r: .35, m: 60, p: 30, f: 'lama', s: (S, a) => P(S, a, 720, 20, { pas: 3, l: 24, c: '#d8a86a', r: 3 }) },
  granate: { n: 'Lanciagranate', d: .8, c: 6, r: 1.8, m: 50, p: 50, f: 'razzo', s: (S, a) => P(S, a, 300, 6, { r: 6, l: 6, c: '#7ac06a', life: .9, n: 2, fine: p => S.scoppio(p.x, p.y, 54, 15) }) },
  razzi: { n: 'Lanciarazzi', d: 1, c: 1, r: 1.3, m: 26, p: 60, f: 'razzo', sc: 6, s: (S, a) => P(S, a, 260, 10, { r: 6, l: 14, c: '#ff7a3a', fn: q => { q.v = Math.min(620, q.v + 14); }, fine: p => S.scoppio(p.x, p.y, 72, 26) }) },
  fiamme: { n: 'Lanciafiamme', d: .045, c: 90, r: 1.7, m: 700, p: 55, f: 'spruzzo', s: (S, a) => P(S, a + J(.3), 250 + J(60), .95, { r: 7, l: 2, c: Math.random() < .5 ? '#ff7a2a' : '#ffc233', life: .55, pas: true }) },
  chiodi: { n: 'Sparachiodi', d: .13, c: 24, r: 1, m: 300, p: 30, f: 'ferro', s: (S, a) => P(S, a + J(.05), 600, 2.3, { r: 2, l: 12, c: '#c8d0dc', n: 1 }) },
  rotante: { n: 'Mitragliatrice rotante', d: .05, c: 120, r: 2.6, m: 700, p: 70, f: 'mitra', lento: .7, s: (S, a) => P(S, a + J(.24), 600, 2) },
  gemelle: { n: 'Pistole gemelle', d: .13, c: 24, r: 1.2, m: 300, p: 40, f: 'pistola', s: (S, a) => { S.gem = -(S.gem || 1); S.tiro(S.x - Math.sin(a) * 9 * S.gem, S.y + Math.cos(a) * 9 * S.gem, a + J(.05), 540, 3 * S.dm); } },
  archibugio: { n: 'Archibugio', d: 1.1, c: 1, r: .8, m: 45, p: 35, f: 'fucilone', sc: 9, s: (S, a) => { for (let i = 0; i < 16; i++) P(S, a + J(.75), 380 + J(160), 3, { life: .36, c: '#ffcf8a' }); } },
  saldatore: { n: 'Arco voltaico', d: .09, c: 60, r: 1.6, m: 460, p: 60, f: 'laser', s: (S, a) => { const e = S.vicino(210); if (e) S.arco(e, 3); else P(S, a + J(.3), 500, .8, { life: .25, c: '#6cc4ff' }); } },
  inseguitori: { n: 'Lanciatore guidato', d: .3, c: 12, r: 1.6, m: 150, p: 60, f: 'razzo', s: (S, a) => P(S, a + J(.8), 300, 5.5, { cerca: 7, r: 4, l: 9, c: '#ff8ab8' }) },
  ferroviere: { n: 'Cannone a rotaia', d: 1.4, c: 3, r: 2, m: 30, p: 80, f: 'raggio', sc: 9, s: (S, a) => P(S, a, 1300, 48, { pas: true, r: 9, l: 70, c: '#6cc4ff' }) }
};
export const COSE = { lente: ['Punte temprate', 'I colpi attraversano un nemico', 45], gomma: ['Pallottole di gomma dura', 'I colpi rimbalzano una volta', 45], stivali: ['Stivali leggeri', 'Corri più veloce', 30], giubbotto: ['Giubbotto', 'Un cuore in più, e guarisci', 40], mirino: ['Canna lunga', 'Un quarto di danno in più', 50], guanti: ['Guanti da armiere', 'Ricarichi nella metà del tempo', 35], polvere: ['Bretella di petardi', 'La capriola lascia uno scoppio', 40], borsa: ['Borsa capiente', 'Trovi più denaro', 30], cartuccera: ['Cartuccera', 'Il doppio delle munizioni trovate', 35], bende: ['Bende', 'Una stanza su quattro ti ridà mezzo cuore', 45], riflessi: ['Riflessi', 'Al primo colpo di ogni stanza non perdi vita', 60], schegge: ['Schegge', 'I nemici abbattuti esplodono in pallottole', 50], nitro: ['Percussore veloce', 'Spari più in fretta', 50] };
