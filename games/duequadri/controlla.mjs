// Controllo a macchina delle frasi: node games/duequadri/controlla.mjs
import { FRASI, ABBINA } from './dati.js'; import { esamina, diagramma } from './regole.js';
let male = 0; const id = new Set(), E = new Set();
for (const f of [...FRASI, ...ABBINA]) { const M = esamina(f); if (id.has(f.id)) M.push('frase ripetuta'); if (E.has(f.e)) M.push('quadro ripetuto'); id.add(f.id); E.add(f.e); if (M.length) { male++; console.log(f.s, diagramma(f.s), '—', M.join('; ')); } }
const n = l => FRASI.filter(f => f.l === l).length; console.log(`${FRASI.length} frasi: ${n(1)} facili, ${n(2)} medie, ${n(3)} difficili, più ${ABBINA.length} per «Abbina»; ${male} da rivedere`); process.exitCode = male ? 1 : 0;
