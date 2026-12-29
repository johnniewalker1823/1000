// Scopre i giochi in games/*/ e aggiorna games/index.json e sw.js. Uso: node tools/build.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
const root = join(import.meta.dirname, '..');
// quando è arrivato ogni gioco (dalla storia di git, in secondi): Novità li mostra tutti in quest'ordine. Se git non c'è, resta quello che era già scritto
const nato = {}; try { for (const g of JSON.parse(readFileSync(join(root, 'games/index.json'), 'utf8'))) if (g.nato) nato[g.id] = g.nato; } catch { }
try { let t = 0; for (const l of execFileSync('git', ['log', '--diff-filter=A', '--format=@%ct', '--name-only', '--', 'games/*/meta.json'], { cwd: root, encoding: 'utf8', maxBuffer: 1e8 }).split('\n')) if (l[0] === '@') t = +l.slice(1); else if (l) nato[l.split('/')[1]] = t; } catch { }
const games = readdirSync(join(root, 'games'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => {
  for (const f of ['meta.json', 'game.js', 'icon.svg']) if (!existsSync(join(root, 'games', d.name, f))) { if (process.env.BOZZE) return null; throw new Error(`games/${d.name}: manca ${f}`); };
  // una copertina malformata non compare: tutti i tag devono aprirsi e chiudersi, con un solo <svg>
  const svg = readFileSync(join(root, 'games', d.name, 'icon.svg'), 'utf8').trim(), pila = []; let fuori = false; for (const [, fine, tag, vuoto] of svg.matchAll(/<(\/?)([a-zA-Z]+)(?:"[^"]*"|'[^']*'|[^>"'])*?(\/?)>/g)) { if (fuori) throw new Error(`games/${d.name}/icon.svg: c’è qualcosa dopo la fine`); if (fine) { if (pila.pop() !== tag) throw new Error(`games/${d.name}/icon.svg: </${tag}> non torna`); if (!pila.length) fuori = true; } else if (!vuoto) pila.push(tag); } if (!fuori || pila.length || !svg.startsWith('<svg')) throw new Error(`games/${d.name}/icon.svg: non è un SVG completo`);
  return { id: d.name, ...JSON.parse(readFileSync(join(root, 'games', d.name, 'meta.json'), 'utf8')), nato: nato[d.name] ?? Math.floor(Date.now() / 1000) };
}).filter(Boolean).sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title));
writeFileSync(join(root, 'games/index.json'), JSON.stringify(games, null, 1) + '\n');
const walk = d => readdirSync(join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
const files = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'fonts', 'icons', 'games', 'quadri', 'dati', 'tarocchi'].filter(d => existsSync(join(root, d))).flatMap(walk), 'music/index.json'].sort();
// i brani registrati non entrano nella copia iniziale: pesano, si scaricano quando servono
for (const { id } of JSON.parse(readFileSync(join(root, 'music/index.json'), 'utf8'))) for (const e of ['json', 'ogg']) if (!existsSync(join(root, 'music', `${id}.${e}`))) throw new Error(`music/${id}.${e}: manca`);
const tpl = readFileSync(join(root, 'tools/sw.template.js'), 'utf8'), h = createHash('sha256').update(tpl);
const imp = f => createHash('sha256').update(readFileSync(join(root, f))).digest('hex').slice(0, 12), elenco = [['./', imp('index.html')], ...files.map(f => [f, imp(f)])]; h.update(JSON.stringify(elenco));
// la data cambia solo quando cambia qualcosa
const v = h.digest('hex').slice(0, 10), prima = existsSync(join(root, 'sw.js')) ? readFileSync(join(root, 'sw.js'), 'utf8') : '', data = prima.includes(`mille-${v}'`) && /DATA = '([^']+)'/.exec(prima)?.[1] || new Date().toISOString().slice(0, 16) + 'Z';
writeFileSync(join(root, 'sw.js'), tpl.replace('__VERSION__', v).replace('__DATA__', data).replace('__FILES__', () => JSON.stringify(elenco)));
console.log(`${games.length} giochi, ${files.length} file offline`);
// un difetto segnalato vale per tutti i giochi della stessa specie: senza il giro finito non si pubblica
if (existsSync(join(root, 'tests/difetti.json'))) { const { controlla } = await import('../tests/difetti.mjs'), K = controlla(root); if (K.length) { console.log('Giro dei difetti non finito:\n' + K.join('\n')); if (!process.env.BOZZE) process.exit(1); } }
// «Com'è nato»: ogni gioco ha la sua scheda in dati/origini.json (si accende e si spegne in js/origini.js)
const fo = join(root, 'dati/origini.json'); if (existsSync(fo)) { const O = JSON.parse(readFileSync(fo, 'utf8')), m = games.filter(g => !O[g.id]).map(g => g.id); if (m.length) console.log('senza «com’è nato»: ' + m.join(', ')); }
