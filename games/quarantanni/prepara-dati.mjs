// Rifà storico.js dai file originali. Uso: node prepara-dati.mjs <cartella>
// Nella cartella vanno i file scaricati da https://raw.githubusercontent.com/datasets/<raccolta>/main/data/<file>, con questi nomi:
//   sp.csv    s-and-p-500/data.csv          oro-m.csv  gold-prices/monthly.csv      wti.csv   oil-prices/wti-monthly.csv
//   fx.csv    exchange-rates/monthly.csv    case.csv   house-prices-us/fhfa-monthly.csv   cpi.csv  cpi/cpi.csv
import { readFileSync, writeFileSync } from 'node:fs'; import { join } from 'node:path';
const D = process.argv[2], csv = f => readFileSync(join(D, f), 'utf8').trim().split(/\r?\n/).slice(1).map(r => r.split(','));
const n = (x, c) => +(+x).toFixed(c), mese = (a, m) => `${a}-${String(m).padStart(2, '0')}`;
// una serie mensile deve essere senza buchi: se manca un mese ci si ferma, non si inventa
const serie = (R, da, nome) => { let [a, m] = da.split('-').map(Number); const V = [], per = new Map(R); while (per.has(mese(a, m))) { V.push(per.get(mese(a, m))); if (++m > 12) { m = 1; a++; } } const u = R.at(-1)[0]; if (mese(m > 1 ? a : a - 1, m > 1 ? m - 1 : 12) !== u) console.log(nome, 'si ferma prima di', u, 'a', mese(a, m)); return { da, v: V }; };
const sp = csv('sp.csv').filter(r => r[1] && r[2] && r[4] && r[5]), col = (i, c) => serie(sp.map(r => [r[0].slice(0, 7), n(r[i], c)]), '1871-01', 'borsa ' + i);
const S = { borsa: col(1, 2), dividendo: col(2, 3), prezzi: col(4, 2), tasso: col(5, 2),
  oro: serie(csv('oro-m.csv').map(r => [r[0], n(r[1], 1)]), '1960-01', 'oro'), petrolio: serie(csv('wti.csv').map(r => [r[0].slice(0, 7), n(r[1], 2)]), '1986-01', 'petrolio'),
  lira: serie(csv('fx.csv').filter(r => r[1] === 'Italy').map(r => [r[0].slice(0, 7), n(r[2], 1)]), '1971-01', 'lira'), yen: serie(csv('fx.csv').filter(r => r[1] === 'Japan').map(r => [r[0].slice(0, 7), n(r[2], 1)]), '1971-01', 'yen'),
  case_: serie(csv('case.csv').filter(r => r[1] === 'USA' || r[2] === 'USA').map(r => [r[0].slice(0, 7), n(r[3], 2)]), '1991-01', 'case') };
const it = csv('cpi.csv').filter(r => r[1] === 'ITA'), I = { da: +it[0][2], v: it.map(r => n(r[3], 2)) }; it.forEach((r, i) => { if (+r[2] !== I.da + i) throw Error('buco in Italia ' + r[2]); });
const T = {
  borsa: 'Le grandi aziende americane (indice Standard & Poor’s e, prima, le serie unite da Shiller): valore medio del mese, senza dividendi', dividendo: 'Dividendi di dodici mesi di quelle stesse aziende, nella stessa unità del valore',
  prezzi: 'Prezzi al consumo negli Stati Uniti (indice)', tasso: 'Interesse all’anno, in %, dei titoli di Stato americani a lunga scadenza (dieci anni dal 1953; prima, la serie lunga di Shiller)',
  oro: 'Oro, dollari all’oncia, media del mese', petrolio: 'Petrolio WTI, dollari al barile, media del mese', lira: 'Quante lire per un dollaro, media del mese (fino al 2001)', yen: 'Quanti yen per un dollaro, media del mese', case_: 'Case negli Stati Uniti: indice FHFA dei prezzi, solo acquisti, senza correzione per la stagione, gennaio 1991 = 100' };
let o = `// STORICO: dati veri, puliti, un mese dopo l'altro. File generato da prepara-dati.mjs: non correggerlo a mano.
// È indipendente dal gioco: nessun import, va bene anche per altri giochi e per le prove con node.
// Ogni serie mensile è { da: 'AAAA-MM' del primo valore, v: [un numero per mese, senza buchi] }. Con valore(serie, 'AAAA-MM') si legge un mese.
//
// FONTI (scaricate il 28 dicembre 2026 dalle raccolte di https://github.com/datasets, controllate riga per riga dal programma)
//  borsa, dividendo, prezzi, tasso: raccolta s-and-p-500, licenza ODC PDDL. Dati preparati da Robert Shiller (Yale), https://shillerdata.com/
//    Prima del 1926 i dividendi, e prima del 1953 il tasso, sono dati annuali distribuiti sui mesi: i singoli mesi sono indicativi.
//    I valori sono medie del mese: i crolli di un giorno solo si vedono attutiti.
//  oro: raccolta gold-prices, licenza ODC PDDL. Prezzi dal 1960: World Bank Commodity Markets, CC BY 4.0. Fino al 1971 il prezzo era quasi fisso.
//  petrolio: raccolta oil-prices, licenza ODC PDDL. Fonte: U.S. Energy Information Administration, dati pubblici.
//  lira, yen: raccolta exchange-rates, licenza ODC PDDL. Fonte: Federal Reserve Board, tabella H.10.
//  case_: raccolta house-prices-us, licenza ODC PDDL. Fonte: Federal Housing Finance Agency, dati pubblici. (La serie Case-Shiller non è usata: licenza non chiara.)
//  ITALIA: raccolta cpi, CC BY 4.0. World Bank, World Development Indicators FP.CPI.TOTL, da IMF International Financial Statistics; qui solo l'Italia, arrotondata.
// ATTENZIONE: «S&P 500» è un marchio di S&P Dow Jones Indices. Nel gioco si dice «la Borsa», senza loghi.
// Non trovate con una licenza chiara e una fonte raggiungibile: borsa italiana, titoli di Stato italiani, conti di risparmio.
export const STORICO = {\n`;
for (const k in S) { o += `  // ${T[k]}\n  ${k}: { da: '${S[k].da}', v: [${S[k].v.join(',')}] },\n`; console.log(k, S[k].da, S[k].v.length, S[k].v[0], S[k].v.at(-1)); }
o += `};\n// Prezzi al consumo in Italia, un valore all'anno (2010 = 100): v[0] è l'anno «da»\nexport const ITALIA = { da: ${I.da}, v: [${I.v.join(',')}] };
// 'AAAA-MM' → posizione nella serie, e il contrario
export const posto = (s, d) => { const [a, m] = d.split('-').map(Number), [b, n] = s.da.split('-').map(Number); return (a - b) * 12 + m - n; };
export const data = (s, i) => { const [b, n] = s.da.split('-').map(Number), t = b * 12 + n - 1 + i; return \`\${Math.floor(t / 12)}-\${String(t % 12 + 1).padStart(2, '0')}\`; };
export const valore = (s, d) => s.v[posto(s, d)];
// Rendimento di chi tiene le azioni e ricompra azioni con i dividendi: un numero per mese, il primo è 1
export function borsaTotale(s = STORICO) { const p = s.borsa.v, d = s.dividendo.v, o = [1]; for (let i = 1; i < p.length; i++) o.push(o[i - 1] * (p[i] + d[i] / 12) / p[i - 1]); return o; }
// Titoli di Stato a dieci anni, sempre rinnovati: ogni mese si incassa l'interesse e il titolo si rivaluta al tasso nuovo (tasso su = titolo giù)
export function statoTotale(s = STORICO) { const t = s.tasso.v, o = [1]; for (let i = 1; i < t.length; i++) { const c = t[i - 1] / 200, y = t[i] / 200; let p = 0; for (let k = 1; k <= 20; k++) p += c / (1 + y) ** k; p += 1 / (1 + y) ** 20; o.push(o[i - 1] * (p + c / 6)); } return o; }
`;
writeFileSync(join(import.meta.dirname, 'storico.js'), o); console.log(o.length);
