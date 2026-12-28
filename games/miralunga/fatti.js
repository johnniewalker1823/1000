// Che cosa era successo: solo cose lette nella pagina di Wikipedia in inglese segnata in fondo (aperte il 28 dicembre 2026). [giorno, quali serie, testo in due righe, pagina]
// La causa si mostra solo se quel giorno cade nella parte che si è vista scorrere.
const G = s => Date.parse(s + 'T00:00:00Z') / 864e5, us = /^us:/, borse = /^(us:|eu:|ix:|fu:(SP|DOW|NASDAQ|RUSSELL|R1000|DAX|CAC|EURO|FTSE|SMI|AEX|IBEX|MIB|NIKKEI|TOPIX|US-|EU-|MSCI|HANG|KOSPI|OMX))/;
export const FATTI = [
  ['1980-03-27', /^fu:SILVER/, 'I fratelli Hunt avevano comprato montagne di argento a debito. Quando non riescono più a pagare le garanzie, il prezzo crolla.', 'Silver Thursday'],
  ['1987-10-19', /^(us:|ix:(SP500|DJ|NASDAQ)|fu:SP500)/, 'Lunedì nero: in un giorno solo il Dow Jones perde il 22,6% e l’indice S&P 500 circa il 20%.', 'Black Monday (1987)'],
  ['1990-01-04', /^(ix:NIKKEI|fu:NIKKEI)/, 'Il Nikkei ha appena toccato il suo massimo. La banca centrale giapponese ha alzato i tassi e la bolla comincia a sgonfiarsi.', 'Japanese asset price bubble'],
  ['1990-08-02', /^(fu:(CRUDE|BRENT|GASOIL|HEATOIL)|en:)/, 'L’Iraq invade il Kuwait. Manca all’improvviso una parte del petrolio del mondo: a ottobre il prezzo sarà più che raddoppiato.', '1990 oil price shock'],
  ['1992-09-16', /(GBP|^fu:FTSE|^ix:FTSE|\.L)/, 'Mercoledì nero: la Banca d’Inghilterra non riesce a difendere la sterlina, che esce dal sistema dei cambi europei.', 'Black Wednesday'],
  ['1994-02-04', /^fu:(US|BUND|GILT|CAD10|SOFR|FED)/, 'La banca centrale americana alza i tassi al 3,25%: comincia la caduta dei titoli di Stato di quell’anno.', '1994 bond market crisis'],
  ['1997-10-23', /^(ix:HSI|fu:HANG)/, 'Chi scommette contro il dollaro di Hong Kong spinge su i tassi, e in quattro giorni la Borsa perde il 23%.', '1997 Asian financial crisis'],
  ['2001-09-17', /^(us:|ix:(SP500|DJ|NASDAQ)|fu:(SP500|NASDAQ|SP400))/, 'La Borsa di New York riapre dopo gli attentati dell’11 settembre: era rimasta chiusa da allora.', 'Closings and cancellations following the September 11 attacks'],
  ['2008-09-15', borse, 'Fallisce la banca americana Lehman Brothers. Quel giorno il Dow Jones perde più del 4%.', 'Bankruptcy of Lehman Brothers'],
  ['2015-01-15', /CHF/, 'La banca centrale svizzera smette all’improvviso di tenere fermo il franco a 1,20 per euro. A fine giornata vale il 21% in più contro il dollaro.', 'Swiss franc'],
  ['2015-06-15', /^(ix:(SSEC|CSI)|fu:FTSECHINA)/, 'Si era comprato molto a debito. Il 12 giugno la bolla scoppia: in un mese se ne va un terzo del valore delle azioni di Shanghai.', '2015–2016 Chinese stock market turbulence'],
  ['2015-09-21', /VOW/, 'Tre giorni prima l’ente americano per l’ambiente ha accusato Volkswagen di aver truccato le prove sui gas di scarico. Il lunedì il titolo perde circa il 20%.', 'Volkswagen emissions scandal'],
  ['2016-06-24', /GBP/, 'Il Regno Unito ha votato per uscire dall’Unione europea. In un giorno la sterlina perde l’8% e scende al livello più basso dal 1985.', 'Aftermath of the 2016 United Kingdom European Union membership referendum'],
  ['2018-02-05', /VIX/, 'In un giorno solo l’indice della paura raddoppia: chiude a 37, più del doppio della sera prima.', 'VIX'],
  ['2020-03-09', /^(fu:(CRUDE|BRENT|GASOIL|HEATOIL|EU-OIL|US-ENERGY)|en:)/, 'La Russia ha rifiutato di tagliare la produzione, e l’8 marzo l’Arabia Saudita comincia una guerra dei prezzi. Il Brent perde circa il 30% in un giorno.', '2020 Russia–Saudi Arabia oil price war'],
  ['2020-02-24', borse, 'È il crollo del coronavirus, cominciato il 20 febbraio. Quel lunedì il Dow Jones e il FTSE 100 perdono più del 3%.', '2020 stock market crash'],
  ['2020-03-16', /VIX/, 'Nei giorni del coronavirus l’indice della paura chiude a 82,69: il valore più alto dal 1990.', 'VIX'],
  ['2022-02-03', /^us:META/, 'La società di Facebook ha appena pubblicato i conti. Il titolo perde circa il 27%: più o meno 230 miliardi di dollari.', 'Meta Platforms'],
  ['2022-02-24', /WHEAT/, 'La Russia invade l’Ucraina. Insieme vendevano più di un quarto del grano esportato nel mondo: i prezzi arrivano ai più alti dal 2008.', '2022 food crises'],
  ['2022-04-20', /^us:NFLX/, 'Dopo gli annunci della società di aprile 2022 il titolo perde il 35%.', 'Netflix'],
  ['2022-09-23', /(GBP|GILT)/, 'Il governo inglese presenta una manovra a sorpresa. La sterlina perde il 3%, e cinque giorni dopo la Banca d’Inghilterra deve comprare titoli di Stato.', 'September 2022 United Kingdom mini-budget'],
  ['2022-11-09', /(BITCOIN|ETHER|^cr:|^bin:)/, 'Crolla la piattaforma FTX, che l’11 novembre fallisce. Il bitcoin scende al prezzo più basso in due anni.', 'Bankruptcy of FTX'],
  ['2023-03-13', /^(us:(KEY|CFG|FITB|HBAN|MTB|PNC|RF|TFC|ZION|USB|CMA|SCHW)|fu:US-FINANCE)/, 'In tre giorni sono fallite due banche americane, Silicon Valley Bank e Signature Bank. Il lunedì cadono le azioni delle banche regionali.', '2023 United States banking crisis'],
].map(([g, s, t, p]) => ({ g: G(g), s, t, p }));
// il fatto che cade nel seguito di un pezzo, se c'è
export const fatto = (P, da) => FATTI.filter(f => f.s.test(P.serie) && f.g >= P.g[da] - 1 && f.g <= P.g[P.g.length - 1]).sort((a, b) => (borse === a.s) - (borse === b.s))[0] || null;
