// Controllo dei rebus, lettera per lettera. node games/rebus/controlla.mjs   (con V=1 li elenca tutti)
import { REBUS, COSE } from './dati.js'; import { esamina, diagramma, prima } from './regole.js'; import { existsSync } from 'node:fs';
let male = 0; const c = {}, visti = new Set();
for (const r of REBUS) { const e = esamina(r); if (visti.has(r.id) || visti.has(r.f)) e.push('doppio'); visti.add(r.id).add(r.f); for (const k of r.k) if (!k[3] && !COSE[k[1]]) e.push('manca la parola ' + k[1]); if (r.l !== (r.k[0][3] ? 4 : Math.min(3, r.k.length))) e.push('livello'); c[r.l] = (c[r.l] || 0) + 1; if (e.length) { male++; console.log('NO', r.id, e.join('; ')); } if (process.env.V) console.log(`${r.l} ${r.id.padEnd(11)} ${prima(r)} = ${r.f}  (${diagramma(r)})${existsSync(new URL(`figure/${r.id}.webp`, import.meta.url)) ? '' : '  senza figura'}`); }
console.log(`${REBUS.length} rebus, per livello ${JSON.stringify(c)}, ${male} da correggere`); process.exitCode = male ? 1 : 0;
