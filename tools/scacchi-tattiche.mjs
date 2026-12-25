// Prepara gli esercizi di tattica del gioco. Uso: node tools/scacchi-tattiche.mjs seme secondi uscita.json
import { writeFileSync } from 'node:fs'; import { cerca } from '../js/creatattica.js'; import { rng } from '../js/util.js';
const [seme, sec, out] = process.argv.slice(2), r = rng(+seme), fine = Date.now() + sec * 1000, B = []; while (Date.now() < fine) { B.push(...cerca(r, fine)); writeFileSync(out, JSON.stringify(B)); }
