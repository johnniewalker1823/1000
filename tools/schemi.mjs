// Prepara gli schemi 11×11 delle lingue straniere, solo con parole che hanno una definizione: node tools/schemi.mjs de 48 > righe da mettere in js/parole/schemi.txt
import { carica, uguale } from '../js/parole.js'; import { indice, denso, corse } from '../js/crucigen.js';
const l = process.argv[2], quanti = +process.argv[3] || 48, D = await carica(l);
const r = () => Math.random(); r.pick = a => a[Math.random() * a.length | 0]; r.int = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); r.shuffle = a => { for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// si cerca per un po' e si tengono gli schemi con meno parole di due lettere e meno ripetizioni
const I = indice(D.lex.filter(x => x.w.length < 9 && x.i < 7000 && (x.d || !uguale(x))).map(x => x.w)), L = [], fine = Date.now() + (+process.env.SEC || 50) * 1000;
for (const [dens, lib] of [{ en: [.2, .8], ru: [.24, 1.4], de: [.27, 2] }[l]]) { while (Date.now() < fine) { const q = denso(I, 11, r, { dens, lib, ms: 1500, passiMax: 400 }); if (q) { const P = corse(q.c, 11).map(x => x.p.map(i => q.c[i]).join('')); L.push({ c: q.c.map(x => x || '.').join(''), P, voto: P.filter(w => w.length < 3).length }); } } }
const usi = {}, S = []; while (S.length < quanti && L.length) { let b = 0, v = 1e9; L.forEach((x, i) => { const k = x.voto + x.P.reduce((a, w) => a + (usi[w] || 0) * (w.length > 2 ? 2 : .3), 0); if (k < v) { v = k; b = i; } }); const [x] = L.splice(b, 1); S.push(x); x.P.forEach(w => usi[w] = (usi[w] || 0) + 1); }
console.error(l, 'trovati', L.length + S.length, 'tenuti', S.length, 'parole di due lettere in media', (S.reduce((a, x) => a + x.voto, 0) / S.length).toFixed(1)); for (const x of S) console.log(`${l}:${x.c}`);
