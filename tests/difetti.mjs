// Registro dei difetti segnalati: ogni difetto vale per tutti i giochi della stessa specie, anche quelli che arriveranno.
// La pubblicazione (tools/build.mjs) si ferma finché un gioco della specie non ha il suo esito in tests/difetti.json, o se un controllo automatico ritrova il difetto.
// Voci: id, segnalato (in breve, con parole nostre), regola, quali {famiglie, usa: espressione cercata nei file, giochi, tranne}, vietato (espressione che non deve comparire), esiti {gioco: "corretto…" | "a posto…"}.
// Uso: node tests/difetti.mjs  → che cosa manca
import { readFileSync, readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'; import { pathToFileURL } from 'node:url';
const root = join(import.meta.dirname, '..');
export function controlla(base = root) {
  const D = JSON.parse(readFileSync(join(base, 'tests/difetti.json'), 'utf8')), G = readdirSync(join(base, 'games'), { withFileTypes: true }).filter(d => d.isDirectory() && existsSync(join(base, 'games', d.name, 'meta.json')) && existsSync(join(base, 'games', d.name, 'game.js'))).map(d => { const q = join(base, 'games', d.name); return { id: d.name, fam: JSON.parse(readFileSync(join(q, 'meta.json'), 'utf8')).family, t: readdirSync(q).filter(f => f.endsWith('.js')).map(f => readFileSync(join(q, f), 'utf8')).join('\n') }; }), K = [];
  for (const d of D) { const q = d.quali, u = q.usa && new RegExp(q.usa), v = d.vietato && new RegExp(d.vietato); for (const g of G) { if (v && v.test(g.t)) K.push(`${g.id}: ricompare «${d.id}». ${d.regola}`); if (q.tranne?.includes(g.id) || !(q.famiglie?.includes(g.fam) || q.giochi?.includes(g.id) || u?.test(g.t))) continue; if (!d.esiti?.[g.id]) K.push(`${g.id}: mai controllato per «${d.id}». ${d.regola}`); } }
  return K;
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) { const K = controlla(); console.log(K.length ? K.join('\n') : 'tutti i difetti segnalati hanno il loro giro finito'); process.exit(K.length ? 1 : 0); }
