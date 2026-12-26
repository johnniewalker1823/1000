// node scrivinote.mjs: scrive note.txt, le parole comuni con cui ragionano i suggerimenti (ogni parola: quante lettere tiene dalla precedente, in maiuscolo, e il resto)
import { NOTE } from './vocabolario.mjs'; import { writeFileSync } from 'node:fs';
let p = '', t = ''; for (const w of [...NOTE].sort()) { let k = 0; while (k < p.length && p[k] === w[k]) k++; t += String.fromCharCode(65 + k) + w.slice(k); p = w; } writeFileSync(new URL('note.txt', import.meta.url), t); console.log(NOTE.size, t.length);
