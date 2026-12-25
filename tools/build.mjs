// Scopre i giochi in games/*/ e aggiorna games/index.json e sw.js. Uso: node tools/build.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
const root = join(import.meta.dirname, '..');
const games = readdirSync(join(root, 'games'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => {
  for (const f of ['meta.json', 'game.js', 'icon.svg']) if (!existsSync(join(root, 'games', d.name, f))) throw new Error(`games/${d.name}: manca ${f}`);
  return { id: d.name, ...JSON.parse(readFileSync(join(root, 'games', d.name, 'meta.json'), 'utf8')) };
}).sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title));
writeFileSync(join(root, 'games/index.json'), JSON.stringify(games, null, 1) + '\n');
const walk = d => readdirSync(join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
const files = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'fonts', 'icons', 'games', 'quadri', 'dati'].filter(d => existsSync(join(root, d))).flatMap(walk), 'music/index.json'].sort();
// i brani registrati non entrano nella copia iniziale: pesano, si scaricano quando servono
for (const { id } of JSON.parse(readFileSync(join(root, 'music/index.json'), 'utf8'))) for (const e of ['json', 'ogg']) if (!existsSync(join(root, 'music', `${id}.${e}`))) throw new Error(`music/${id}.${e}: manca`);
const tpl = readFileSync(join(root, 'tools/sw.template.js'), 'utf8'), h = createHash('sha256').update(tpl);
for (const f of files) h.update(f).update(readFileSync(join(root, f)));
writeFileSync(join(root, 'sw.js'), tpl.replace('__VERSION__', h.digest('hex').slice(0, 10)).replace('__FILES__', JSON.stringify(['./', ...files])));
console.log(`${games.length} giochi, ${files.length} file offline`);
