// Tasti d'azione che si raggiungono solo scorrendo, coperti, o troppo piccoli per un dito: gioca da solo e misura, a 360×640 e (se il gioco lo permette) a 800×360.
// node tests/fuori.mjs [ONLY=a,b] [DA=n A=n] [PASSI=60] [VP=360x640] [FOTO=cartella] [OPT={...}] [ESITI=file.json] [TUTTO=1 anche ciò che è già stato guardato e ammesso]
// sotto = fuori dal riquadro quando la pagina è in cima · coperto = in vista ma sotto un'altra cosa · piccolo = meno di 40 px   (tasto(testo) misura ×volte)
// BASSO=48 finge i tasti di Android disegnati sopra la pagina: niente che si tocca può stare in quella fascia
// È d'azione un tasto che nella schermata è unico o quasi (meno di 4 con la stessa azione). Elenchi, griglie, tastiere e righe che scorrono di lato non contano.
import { createServer } from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const qui = process.env.RADICE || join(dirname(fileURLToPath(import.meta.url)), '..'), { chromium } = createRequire(join(qui, 'tests/x.mjs'))('playwright');
const M = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' }, E = process.env;
const srv = createServer(async (q, r) => { try { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p === '/') p = '/index.html'; const b = await readFile(join(qui, p)); r.writeHead(200, { 'content-type': M[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0), url = `http://localhost:${srv.address().port}/`;
const solo = E.ONLY?.split(','), G = JSON.parse(await readFile(join(qui, 'games/index.json'))).filter(g => !solo || solo.includes(g.id)).slice(+E.DA || 0, +E.A || undefined);
const lavori = G.flatMap(g => [[360, 640], [800, 360], ...(/^(360x640|800x360)?$/.test(E.VP || '') ? [] : [E.VP.split('x').map(Number)])].filter(([w, h]) => (w < h || !g.dritto) && (!E.VP || E.VP === `${w}x${h}`)).map(v => [g, v])), esiti = {}, br = await chromium.launch(); let male = 0;
if (E.FOTO) await mkdir(E.FOTO, { recursive: true });

// Già guardati uno per uno e lasciati così: contenuto che scorre con il tasto principale fermo in vista, segni disegnati sulla scena, tasti di un'ombra sotto i 40 px. Un gioco nuovo qui non si aggiunge senza averlo guardato.
const AMMESSI = { pianista: 'tasto', trasforma: 'tasto', tattico: 'tasto', mira: 'tasto', lettura: 'tasto', scuolalotta: 'tasto', cinquesecondi: 'tasto', squarci: 'tasto', focolaio: 'tasto', mondo: 'tasto', durak: 'mira', // tasti disegnati: bordi della tastiera, scritte che si possono toccare
  manopole: 'che', catena: 'leggi', bridge: 'info termine', burraco: 'regole gruppo', loggia: 'vel pausa', culla: 'des attesa leg', // spiegazioni e comandi secondari
  versodopo: 'cerca', scalata: 'taglia', preferans: 'problemi termini esci', squadra5: 'op', casarossa: 'soluzione come', quesiti: 'basta', ispettore: 'frase', stime: 'via', guarnigione: 'indaga meno piu raz scelta difesa', rearmato: 'carta', scoglio: 'pezzo', ottavia: 'pace', squadra: 'regole lingue', testalta: 'scelgo', diplomazia: 'dmz sos', piano13: 'ordina chiudi', corrente: 'p cade pres', giuramenti: 'crea riposa lega giura rinuncia segui viveri cura compi fuggi finisci cresci', settanta: 'crea assumi congeda', granmaestro: 'opera sera verso erede congeda pressa lettera modo fonda candid', piega: 'cella', equilibrio: 'contesta', padrone: 'scegli', occulto: 'corto punto' }; // elenchi e schede che scorrono

const misura = async ([PASSI, BASSO]) => {
  const R = __mille.run, G = R.game, el = G.el, dom = el?.classList?.contains('foglio'), out = {}, inizio = performance.now(), W = innerWidth, H = innerHeight - BASSO; R.paused = true; cancelAnimationFrame(R.raf); __mille.audio.play = () => {};
  let T = G.now || 0, viste = 0, vecchia = '';
  const segna = (tipo, chi, px, dove) => { const o = out[tipo + ' ' + chi] ??= { n: 0, px, html: '' }; o.n++; if (Math.abs(px) >= Math.abs(o.px) && (o.n === 1 || Math.abs(px) > Math.abs(o.px))) { o.px = px; if (dove) o.html = dove(); } };
  const daParte = e => { for (let p = e.parentElement; p && p !== el; p = p.parentElement) { const s = getComputedStyle(p); if (/auto|scroll/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 2 || /auto|scroll/.test(s.overflowY) && p.scrollHeight > p.clientHeight + 2 && !pagina(p)) return 1; } };
  const pagina = p => p.clientWidth > W * .45 && p.clientHeight > H * .45; // un riquadro grande che scorre è la pagina stessa (giochi tv): i suoi tasti contano
  const sopra = c => { for (; c && c !== el; c = c.parentElement) if (/absolute|fixed/.test(getComputedStyle(c).position) && c.offsetWidth * c.offsetHeight > W * H * .25) return 1; }; // una finestra aperta sopra la pagina copre apposta
  const calma = () => el.querySelectorAll('*').forEach(e => e.getAnimations?.().forEach(a => { try { a.finish(); } catch { a.cancel(); } }));
  const guarda = () => {
    if (!dom) { for (const b of G.ui || []) { if (!(b.w > 0) || b.off) continue; const t = String(b.t || b.label || b.id || 'tasto').slice(0, 24); if (b.x < -2 || b.y < -2 || b.x + b.w > W + 2 || b.y + b.h > H + 2) segna('sotto', t, Math.round(Math.max(b.y + b.h - H, b.x + b.w - W, -b.x, -b.y))); if (Math.min(b.w, b.h) < 40 && (G.ui.length < 10)) segna('piccolo', t, Math.round(Math.min(b.w, b.h))); } viste++; return; }
    const B = [...el.querySelectorAll('[data-a],[data-segue]')], f = B.map(b => b.dataset.a).join() + el.scrollHeight; if (f === vecchia) return; vecchia = f; viste++; const top = el.scrollTop; el.scrollTop = 0; el.querySelectorAll('div,section,main').forEach(e => { if (e.scrollTop && pagina(e)) e.scrollTop = 0; }); const n = {}; for (const b of B) n[b.dataset.a] = (n[b.dataset.a] || 0) + 1;
    for (const b of B) { if (b.disabled || n[b.dataset.a] > 3 || b.closest('details:not([open]),p,.pick') || !b.matches('button,[role=button],[data-segue]')) continue; const r = b.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || getComputedStyle(b).visibility === 'hidden' || daParte(b)) continue;
      const chi = `${b.dataset.a || 'segue'}(${(b.textContent || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 18)})`, h = () => el.innerHTML;
      if (r.bottom > H + 1 || r.top < -1 || r.right > W + 1 || r.left < -1) segna('sotto', chi, Math.round(Math.max(r.bottom - H, r.right - W, -r.left, -r.top)), h);
      else { const c = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (c && c !== b && !b.contains(c) && !c.contains(b) && el.contains(c) && !sopra(c)) segna('coperto', chi, Math.round(r.top), h); if (Math.min(r.width, r.height) < 39.5) segna('piccolo', chi, Math.round(Math.min(r.width, r.height)), h); } }
    el.scrollTop = top; };
  for (let i = 0; i < PASSI && !R.done && performance.now() - inizio < 7000; i++) {
    if (dom) { calma(); guarda(); G.passo?.(); if (R.done) break; calma(); guarda(); for (let z = 0; z < 80 && !R.done; z++) { T += 1 / 30; G.frame(T); } }
    else { document.querySelector('.pick')?.click(); for (let z = 0; z < 20 && !R.done; z++) { T += 1 / 60; try { G.demo?.(T); if (!R.done) G.frame(T); } catch { break; } } if (!R.done) guarda(); }
    if (!(i % 10)) await new Promise(f => setTimeout(f));
  }
  return { out, viste, dom };
};

await Promise.all([0, 1].map(async () => { while (lavori.length) {
  const [g, [width, height]] = lavori.shift(), f = `${width}x${height}`, cx = await br.newContext({ viewport: { width, height }, hasTouch: true, serviceWorkers: 'block' }), pg = await cx.newPage(); pg.setDefaultTimeout(15000); let riga;
  try {
    if (E.BASSO) await (await cx.newCDPSession(pg)).send('Emulation.setSafeAreaInsetsOverride', { insets: { bottom: +E.BASSO, bottomMax: +E.BASSO } });
    await pg.goto(url); await pg.waitForSelector('.tile'); await pg.evaluate(([id, o]) => { __mille.store.set('latency', .02); if (o) __mille.store.set('opt:' + id, o); }, [g.id, JSON.parse(E.OPT || 'null')]); await pg.goto(url + '#/g/' + g.id); await pg.click('#play'); await pg.waitForFunction(() => __mille.run?.game);
    const R = await pg.evaluate(misura, [+E.PASSI || 60, +E.BASSO || 0]), ok = E.TUTTO ? [] : (AMMESSI[g.id] || '').split(' '), v = Object.entries(R.out).filter(([k]) => !ok.includes(k.replace(/^\S+ /, '').split('(')[0])); (esiti[g.id] ??= {})[f] = Object.fromEntries(v.map(([k, x]) => [k, [x.px, x.n]]));
    if (v.length) male++; riga = v.length || solo ? `${g.id} ${f} [${R.viste}] ${v.map(([k, x]) => `${k} ${x.px} ×${x.n}`).join(' · ') || 'a posto'}` : '';
    if (E.FOTO && v.length && R.dom) { const x = v.sort((a, b) => b[1].px - a[1].px)[0][1]; await pg.evaluate(h => { const e = __mille.run.game.el; e.innerHTML = h; e.scrollTop = 0; e.lastElementChild?.classList.add('ult'); document.querySelector('.sheet,.overlay')?.remove(); }, x.html); await pg.screenshot({ path: join(E.FOTO, `${g.id}_${width}.png`) }); }
  } catch (e) { male++; riga = `${g.id} ${f} ERRORE ${e.message.slice(0, 120)}`; }
  if (riga) console.log(riga); await cx.close().catch(() => {});
} }));
if (E.ESITI) await writeFile(E.ESITI, JSON.stringify(esiti));
console.log(male, 'da guardare'); await br.close(); srv.close(); process.exitCode = male ? 1 : 0;
