// Menu, schede dei giochi, impostazioni e palco su cui girano i giochi.
import { novita } from './novita.js';
import { scorri } from './scorri.js';
import { origini } from './origini.js';
import { store } from './store.js';
import { audio } from './audio.js';
import { Fx, clamp } from './util.js';
import { loadSong } from './music.js';
import { paginaMusica } from './musica.js';
import { ascolta as ascoltaFile, scegliModo, nomeModo } from './file.js';
import { miei, carica as caricaMiei, avvia as avviaMiei, scegliMio, paginaMiei } from './miei.js';
import { ai, SERVIZI, LAVORI } from './ai.js';
import { vere } from './vere.js';
import { riquadro, crea } from './scorta.js';

const $ = s => document.querySelector(s), casa = $('#casa'), view = $('#view'), stage = $('#stage'), cv = $('#cv'), over = $('#over');
const FAM = { ritmici: ['Giochi a ritmo', '--red'], musica: ['Musica', '--yel'], chord: ['Chord melody', '--ora'], azione: ['Azione', '--ora'], proiettili: ['Bullet hell', '--pink'], roguelike: ['Roguelike', '--sky'], fps: ['Sparatutto', '--ink'], sala: ['Sala giochi', '--red'], arene: ['Arene', '--mint'], corse: ['Corse', '--sky'], sport: ['Sport', '--mint'], difesa: ['Difesa', '--ora'], mazzi: ['Mazzi', '--yel'], carte: ['Carte', '--red'], tavolo: ['Giochi da tavolo', '--mint'], soldi: ['Soldi', '--yel'], scacchi: ['Scacchi', '--sky'], go: ['Go', '--ora'], telefonino: ['Telefonino', '--red'], feste: ['Feste in casa', '--yel'], vita: ['Una vita', '--mint'], scelte: ['Destra o sinistra', '--viola'], gdr: ['Avventure e ruolo', '--yel'], storie: ['Storie', '--pink'], guerra: ['Guerra', '--red'], strategia: ['Strategia', '--mint'], avventura: ['Punta e tocca', '--ora'], paura: ['Paura', '--red'], occulto: ['Occulto', '--viola'], testa: ['Numeri', '--sky'], politica: ['Politica', '--ora'], disegno: ['Disegni e gesti', '--mint'], memoria: ['Memoria', '--sky'], parole: ['Parole', '--ink'], enigmistica: ['Enigmistica', '--sky'], tv: ['Giochi tv', '--ora'], duelli: ['Duelli di parole', '--pink'], picchiaduro: ['Picchiaduro', '--red'], omini: ['Omini stilizzati', '--yel'], mestieri: ['Mestieri', '--mint'], immaginazione: ['Immaginazione', '--viola'], concentrazione: ['Concentrazione', '--ora'] };
// il menu ricorda categoria, ricerca e punto anche dopo la chiusura
const menu = store.get('menu', {});
let games = [], filter = menu.f || 'tutti', aperte = menu.a || [], query = menu.q || '', run = null;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// la pagina delle categorie: gruppi, e per ognuna il gioco che le fa da disegno
const CAT = [['Azione', 'azione:colposecco proiettili:petali fps:dite sala:flipper arene:lembi picchiaduro:karate omini:arcieri corse:kart sport:calcio telefonino:fionda'], ['Strategia', 'strategia:tribu guerra:squadra5 difesa:corona roguelike:pozzo soldi:miralunga politica:mandato'], ['Storie', 'storie:lettere avventura:fiaba gdr:terre vita:culla scelte:sala paura:hallam occulto:loggia'], ['Carte e tavolo', 'carte:briscola tavolo:mahjong mazzi:scalata scacchi:circolo go:goscuola feste:tombola'], ['Testa e parole', 'parole:scarabeo enigmistica:cruciverba testa:stime memoria:coppie concentrazione:occhio immaginazione:piega duelli:lama tv:raggiera'], ['Musica', 'ritmici:autostrada musica:pianista chord:vesti'], ['Mani', 'mestieri:barman disegno:pastelli']].map(([t, l]) => [t, l.split(' ').map(x => x.split(':'))]);
// dentro le categorie grandi i giochi sono divisi in gruppi (campo «sotto»)
const SOTTO = { 'Tieni il tempo': '--red', 'Ritmo puro': '--mint', 'Proiettili a tempo': '--pink', 'Mira e duelli a tempo': '--ink', 'Dungeon e strategia a tempo': '--sky', Suonare: '--ora', 'Allenare l’orecchio': '--yel', 'Vedere con la mente': '--viola', 'Sentire con la mente': '--sky', 'Ragionare a mente': '--mint', Inventare: '--yel', 'A occhi chiusi': '--pink', 'Nei panni di un altro': '--ora' };
const col = g => SOTTO[g.sotto] || fam(g)[1];
const fam = g => FAM[g.family] || [g.family, '--ink'];
const starStr = n => '★★★'.slice(0, n) + '☆☆☆'.slice(n);
const num = n => Math.round(n).toLocaleString('it-IT');

ascoltaFile(); addEventListener('avviso', e => toast(e.detail));
function toast(msg, action, fn) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t);
  if (action) { const b = document.createElement('button'); b.textContent = action; b.onclick = () => { t.classList.remove('on'); fn(); }; t.append(b); }
  toast.t = setTimeout(() => t.classList.remove('on'), action ? 12000 : 3000);
}

/* ---------- navigazione ---------- */
// Dentro un riquadro di un altro sito l'indirizzo non è nostro: teniamo la cronologia in memoria
// (la cornice per il computer, js/computer.js, è invece la nostra)
const pc = (() => { try { return self !== top && parent.cornice || null; } catch { return null; } })(); if (pc) { document.documentElement.classList.add('pc'); Object.defineProperty(self, 'devicePixelRatio', { get: () => (parent.devicePixelRatio || 1) * pc.zoom }); import('./tastiera.js').then(m => m.avvia(() => run && !run.paused && !run.done ? run : null, () => run)); }
const framed = self !== top && !pc, trail = ['#/'];
const nav = {
  get at() { return framed ? trail.at(-1) : location.hash; },
  go(h) { if (!framed) location.hash = h; else { trail.push(h); route(); } },
  replace(h) { if (!framed) location.replace(h); else { trail[trail.length - 1] = h; route(); } },
  back() { if (!framed) history.back(); else { if (trail.length > 1) trail.pop(); route(); } },
};

/* ---------- pagine ---------- */
// Il menu sta sempre in pagina, sotto le altre schermate, con uno scorrimento suo: tornando indietro è già lì, fermo dov'era, e non c'è niente da rifare o da rimettere a posto.
// (toglierlo e rimetterlo a ogni gioco dava uno scatto di assestamento al ritorno)
// Il margine in alto (fotocamera, barra di stato) deve lasciare il menu fermo sul vetro quando il telefono fa comparire o sparire le sue barre. Due casi: la barra passa sopra la pagina (cambia solo il margine: si tiene il più grande visto),
// oppure spinge giù tutta la pagina (il margine cala e la finestra si accorcia di altrettanto: si segue il margine, altrimenti si scende due volte).
const schermo = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches ? 'app' : 'web', barre = store.get('barre:' + schermo, {});
const sonda = document.createElement('i'); sonda.style.cssText = 'position:fixed;left:-9px;top:0;width:1px;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)'; document.body.append(sonda);
// Un gioco occupa sempre lo spazio che si vede in quel momento, né più né meno: si rimisura a ogni cambiamento (barre che compaiono o spariscono, rotazione, tastiera) e non si ricorda niente del momento prima.
// --alto e --basso: le parti coperte dalla fotocamera e dalle barre; --pieno: la finestra; --utile (UTILE): quello che resta al gioco.
const radice = document.documentElement, px = (k, v) => radice.style.setProperty(k, v + 'px');
let bordi = [0, 0]; const margine = () => {
  const c = getComputedStyle(sonda); bordi = [parseFloat(c.paddingTop) || 0, parseFloat(c.paddingBottom) || 0]; const o = innerWidth > innerHeight ? 'l' : 'p', b = barre[o] ||= { m: 0, h: 0 }, m = Math.max(b.m, bordi[0]), h = Math.max(b.h, innerHeight);
  if (m !== b.m || h !== b.h) { b.m = m; b.h = h; store.set('barre:' + schermo, barre); }
  // la fotocamera è sempre lì: se il telefono smette di dichiararla quando mostra la barra, il margine resta, a meno che non sia la finestra intera a essere scesa sotto la barra
  const giu = m - bordi[0], alto = giu > 0 && h - innerHeight >= giu - 2 ? bordi[0] : m;
  // con le barre sempre presenti (non a schermo intero) certi telefoni disegnano i loro tasti sopra la pagina senza dirlo: si capisce dalla finestra che arriva in fondo allo schermo pur avendo sopra la barra di stato.
  // A schermo intero no: lì la differenza è la fascia della fotocamera, e supporre una barra lasciava in basso una striscia vuota
  const su = Math.max(screen.height, screen.width) - innerHeight, coperto = schermo === 'app' && !matchMedia('(display-mode: fullscreen)').matches && !document.fullscreenElement && o === 'p' && /Android/.test(navigator.userAgent) && !bordi[0] && su >= 20 && su <= 44;
  const basso = bordi[1] || (coperto ? 48 : 0), utile = innerHeight - alto - basso, cambia = utile !== self.UTILE || innerWidth !== margine.w;
  margine.w = innerWidth; self.BASSO = basso; self.UTILE = utile; px('--basso', basso); px('--pieno', innerHeight); px('--utile', utile);
  for (const p of [casa, view, stage]) p.style.setProperty('--alto', alto + 'px'); if (cambia) run?.fit?.();
}; margine(); addEventListener('resize', margine); new ResizeObserver(margine).observe(sonda, { box: 'border-box' });
// lo scatto al ritorno sul menu si vede solo su certi telefoni: per un secondo e mezzo si segna che cosa cambia attorno alla pagina. Si legge in Opzioni, resta sul telefono.
let animato = '?'; addEventListener('popstate', e => { animato = e.hasUAVisualTransition ? 'sì' : 'no'; });
const misura = () => { const t0 = performance.now(), L = [], c = casa.querySelector('.menubar'); const g = () => { if (!inCasa || run) return; const x = [innerWidth, innerHeight, outerHeight, screenY, Math.round(visualViewport?.height ?? 0), Math.round(visualViewport?.offsetTop ?? 0), ...bordi.map(Math.round), Math.round(c?.getBoundingClientRect().top ?? 0)].join(' '); if (L.at(-1)?.[1] !== x) L.push([Math.round(performance.now() - t0), x]);
  if (performance.now() - t0 < 1500) requestAnimationFrame(g); else store.set('ritorni', [{ q: Date.now(), a: animato, L: L.slice(0, 8) }, ...store.get('ritorni', [])].slice(0, 4)); }; g(); };
let homeY = menu.y || 0, lascia = null, inCasa = false, fatta = ''; const visti = new Set();
const ricorda = () => { store.set('menu', { f: filter, q: query, y: homeY, a: aperte }); }, firma = () => [filter, query, store.get('fav', []).join(), games.length].join('|');
casa.addEventListener('scroll', () => { if (!inCasa || run) return; homeY = casa.scrollTop; clearTimeout(ricorda.t); ricorda.t = setTimeout(ricorda, 400); }, { passive: true });
addEventListener('pagehide', ricorda); document.addEventListener('visibilitychange', () => document.hidden && ricorda());
function route() {
  const stava = !!fatta && !inCasa, stava0 = inCasa;
  const [, page, id] = nav.at.split('/'); lascia?.(); lascia = null; if (page === 'g') visti.add(id);
  if (run && page !== 'gioca') endRun();
  const g = games.find(x => x.id === id);
  if (page === 'g' && g) detail(g);
  else if (page === 'gioca' && g) { if (!run) nav.replace('#/g/' + id); return; }
  else if (page === 'opzioni') settings();
  else if (page === 'categorie') categorie(stava0);
  else if (page === 'calibra') calibrate();
  else if (page === 'musica') lascia = paginaMusica({ view, nav, toast, esc, id, games: games.filter(conBrano) });
  else if (page === 'miamusica') lascia = paginaMiei({ view, toast, esc });
  else { home(); view.hidden = true; view.replaceChildren(); }
  inCasa = !['g', 'gioca', 'categorie', 'opzioni', 'calibra', 'musica', 'miamusica'].includes(page); casa.inert = !inCasa; if (!inCasa) { view.hidden = false; view.scrollTop = 0; } else if (stava) misura();
}
// cambiata categoria o ricerca, l'elenco riparte dall'inizio: la barra resta dov'è
const daCapo = () => { const t = casa.querySelector('.top'), y = t.offsetTop + t.offsetHeight; if (casa.scrollTop > y) casa.scrollTop = y; };
function home() {
  if (!['tutti', 'pref', 'novita', 'fabio'].includes(filter) && !games.some(g => g.family === filter)) filter = 'tutti';
  if (fatta) { // il menu c'è già: si aggiorna solo quello che è cambiato
    for (const id of visti) { const n = store.stars(id); if (n) casa.querySelectorAll(`[data-go="#/g/${id}"] .stl`).forEach(e => { const t = starStr(n); if (e.textContent !== t) e.textContent = t; }); } visti.clear(); if (fatta !== firma()) list(); return;
  }
  casa.innerHTML = `<div class="top"><h1>Mille</h1><div><button class="link" id="rnd">A caso</button> <button class="link" data-go="#/opzioni">Opzioni</button></div></div>
  <div class="menubar"><input class="search" type="search" placeholder="Cerca fra ${games.length} giochi" aria-label="Cerca un gioco" value="${esc(query)}">
  <div class="cats"><button class="chip tutte" data-go="#/categorie"><svg viewBox="0 0 20 20" width="17" height="17" fill="currentColor" aria-hidden="true"><rect x="1" y="1" width="8" height="8" rx="2"/><rect x="11" y="1" width="8" height="8" rx="2"/><rect x="1" y="11" width="8" height="8" rx="2"/><rect x="11" y="11" width="8" height="8" rx="2"/></svg>Categorie</button><div class="chips"></div></div></div><button class="fai" data-go="#/musica" hidden><b>Fai musica</b><span>Scegli un genere, l’app compone il brano e tu lo cambi. Poi lo giochi.</span></button><div id="list"></div>`;
  $('.search').oninput = e => { query = e.target.value; list(); daCapo(); ricorda(); }; $('.search').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
  $('#rnd').onclick = () => nav.go('#/g/' + games[Math.floor(Math.random() * games.length)].id);
  righe();
  list(); casa.scrollTop = homeY;
}
// la riga sotto la ricerca: i filtri e le ultime categorie aperte. Toccarne una non cambia l'ordine: cambia solo aprendone una nuova dalla pagina delle categorie
function righe() {
  if (FAM[filter] && !aperte.includes(filter)) aperte = [filter, ...aperte].slice(0, 5); const c = $('.chips');
  c.innerHTML = [['tutti', 'Tutti'], ['novita', 'Novità'], ['pref', 'Preferiti'], ['fabio', 'Fabio'], ...aperte.filter(f => FAM[f] && games.some(g => g.family === f)).map(f => [f, FAM[f][0]])].map(([v, l]) => `<button class="chip" data-f="${v}" aria-pressed="${v === filter}">${l}</button>`).join('');
  c.onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; filter = b.dataset.f; c.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); list(); daCapo(); ricorda(); };
  const sc = c.querySelector('[aria-pressed=true]'); if (sc) c.scrollLeft = sc.offsetLeft - c.offsetLeft - c.clientWidth / 2 + sc.offsetWidth / 2;
}
function categorie(daCasa) {
  const n = {}; for (const g of games) n[g.family] = (n[g.family] || 0) + 1; const messe = new Set(CAT.flatMap(x => x[1].map(y => y[0]))), altre = Object.keys(n).filter(f => !messe.has(f)).map(f => [f, games.find(g => g.family === f).id]);
  view.innerHTML = `<button class="link" data-go="#/">Tutti i giochi</button><h1 class="cat-h">Categorie</h1>` + [...CAT, ...(altre.length ? [['Altre', altre]] : [])].map(([t, l]) => `<h2 class="fh">${t}</h2><div class="cat-g">${l.filter(([f]) => n[f]).map(([f, id]) => `<button class="cat" data-cat="${f}" style="--c:var(${fam({ family: f })[1]})"${f === filter ? ' aria-current="true"' : ''}><img src="games/${id}/icon.svg" alt=""><span><b${/\S{12}/.test(fam({ family: f })[0]) ? ' style="font-size:17px"' : ''}>${esc(fam({ family: f })[0])}</b><small>${n[f]} giochi</small></span></button>`).join('')}</div>`).join('');
  view.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { filter = b.dataset.cat; query = ''; if (!fatta) home(); $('.search').value = ''; righe(); list(); daCapo(); ricorda(); if (daCasa) nav.back(); else nav.go('#/'); });
}
// ricerca: accenti, apostrofi e articoli non contano, le parole possono stare in qualsiasi ordine. 2 = titolo, descrizione, etichette o ispirazione; 1 = solo nominato in «Com'è nato»
const piatto = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), VUOTE = new Set('il lo la i gli le l un uno una di del dello della dei degli delle d da dal in nel nella a al alla e ed o the of and'.split(' '));
const cercate = q => { const p = piatto(q).split(' ').filter(Boolean), s = p.filter(x => !VUOTE.has(x)); return s.length ? s : p; };
const trova = (g, ps) => { const o = origini.cerca(g.id), t = ' ' + piatto([g.title, g.blurb, fam(g)[0], g.sotto || '', g.fabio ? 'Fabio' : '', ...g.tags, o.da].join(' ')), n = t + ' ' + piatto(o.nota); return ps.every(p => t.includes(p)) ? 2 : ps.every(p => n.includes(' ' + p)) ? 1 : 0; };
// i riquadri stanno a blocchi di tre file: il telefono disegna solo i blocchi vicini allo schermo (farlo riquadro per riquadro costava più di quanto faceva risparmiare)
let colonne = 0; const quante = () => Math.max(1, Math.floor((Math.min(casa.clientWidth, pc ? 1240 : 760) - 32 + 12) / 170));
const blocchi = (gs, tile) => { const n = colonne * 3; let h = ''; for (let i = 0; i < gs.length; i += n) { const p = gs.slice(i, i + n); h += `<div class="grid" style="--f:${Math.ceil(p.length / colonne)}">${p.map(tile).join('')}</div>`; } return h; };
function list() {
  colonne = quante(); fatta = firma(); const stelle = store.get('best', {}), quanteStelle = id => Math.max(0, ...Object.values(stelle[id] || {}).map(x => x.stars));
  const favs = store.get('fav', []), q = query.trim(), ps = cercate(q), voto = new Map(ps.length ? games.map(g => [g, trova(g, ps)]) : []);
  const qui = games.filter(g => (['tutti', 'novita'].includes(filter) || (filter === 'pref' ? favs.includes(g.id) : filter === 'fabio' ? g.fabio : g.family === filter)) && (!ps.length || voto.get(g))), altrove = ps.length && !qui.length, tutti = altrove ? games.filter(g => voto.get(g)) : qui, out = ps.length ? tutti.filter(g => voto.get(g) === 2) : tutti, citati = ps.length ? tutti.filter(g => voto.get(g) === 1) : []; // se nella categoria scelta non c'è niente, si guarda in tutte
  const tile = g => { const s = quanteStelle(g.id); return `<div class="tile" style="--c:var(${col(g)})"><button class="go" data-go="#/g/${g.id}"><img src="games/${g.id}/icon.svg" alt=""><h2${/\S{17}/.test(g.title) ? ' class="lungo piu"' : /\S{12}/.test(g.title) || g.title.length > 25 ? ' class="lungo"' : ''}>${esc(g.title)}</h2><span class="st">${esc(FAM[filter] && g.sotto || fam(g)[0])}</span><span class="stl">${s ? starStr(s) : ''}</span></button>
  <button class="fav" data-fav="${g.id}" aria-label="Preferito: ${esc(g.title)}" aria-pressed="${favs.includes(g.id)}"><svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z"/></svg></button></div>`; };
  const gruppi = [...new Set(out.map(g => g.sotto || ''))], divisi = FAM[filter] && gruppi.length > 1, titolo = gs => filter === 'novita' ? 'Arrivati il ' + giorno(gs[0]) : divisi ? gs[0].sotto || 'Altri' : fam(gs[0])[0];
  $('.fai').hidden = !['ritmici', 'musica', 'chord'].includes(filter);
  // Novità: tutti i giochi, dall'ultimo arrivato al primo, divisi per giorno (campo «nato», scritto da tools/build.mjs)
  const giorno = g => new Date(g.nato * 1000).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', ...(new Date(g.nato * 1000).getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }) }), arrivi = filter === 'novita' && [...out].sort((a, b) => b.nato - a.nato || a.order - b.order);
  const groups = arrivi ? [...new Set(arrivi.map(giorno))].map(d => [d, arrivi.filter(g => giorno(g) === d)]) : filter === 'fabio' ? [['', out]].filter(x => x[1].length) : divisi ? Object.keys(SOTTO).concat('').map(s => [s, out.filter(g => (g.sotto || '') === s)]).filter(x => x[1].length) : Object.keys(FAM).map(f => [f, out.filter(g => g.family === f)]).concat([[null, out.filter(g => !FAM[g.family])]]).filter(x => x[1].length);
  $('#list').style.setProperty('--col', colonne); $('#list').innerHTML = (altrove && tutti.length ? '<p class="empty" style="margin-bottom:0">Qui non c’è, ma l’ho trovato in altre categorie:</p>' : '') + groups.map(([f, gs]) => `${groups.length > 1 || arrivi || citati.length ? `<h2 class="fh">${esc(titolo(gs))} <span>${gs.length}</span></h2>` : ''}${blocchi(gs, tile)}`).join('') + (citati.length ? `<h2 class="fh">Nominato in «Com’è nato» <span>${citati.length}</span></h2>${blocchi(citati, tile)}` : '')
    || `<p class="empty">${filter === 'pref' && !q ? 'Tieni premuto un gioco, o toccane il cuore, per ritrovarlo qui.' : 'Nessun gioco trovato.'}</p>`;
}
// Scelta del brano: quelli del gioco, i tuoi e quelli registrati
let registrati = [];
const conBrano = g => g.options?.some(o => o.id === 'brano');
const completa = () => games.forEach(g => (g.options || []).forEach(o => {
  if (o.id !== 'brano' && o.id !== 'traccia') return; o.base ||= o.values; const fatti = store.get('musica', []).map(x => [x.id, x.n]), reg = g.registrati === false ? [] : registrati.map(x => ['reg:' + x.id, x.title]);
  o.mio = g.registrati !== false; const L = o.mio ? miei.lista().filter(b => !b.no) : []; o.groups = [['', o.base], ['La tua musica', L.length ? [['mio:caso', 'A caso fra i tuoi'], ...L.map(b => ['mio:' + b.id, miei.titolo(b)])] : []], ['Fatti da te', fatti], ['Registrati, di Kevin MacLeod', reg]].filter(x => x[1].length); o.values = o.groups.flatMap(x => x[1]);
}));
const optsOf = g => { const saved = store.get('opt:' + g.id, {}); return Object.fromEntries((g.options || []).map(o => [o.id, (q => o.values.some(v => v[0] === q) ? q : o.values[0][0])((o.comune && store.get('comune:' + o.comune)) || saved[o.id])])); };
// la vista non cambia il gioco: record e partite in corso sono gli stessi
const scelte = o => Object.entries(o).filter(x => x[0] !== 'vista' && x[0] !== 'traccia' && x[0] !== 'testo').map(x => x[1]).join('/'), keyOf = o => scelte(o) || '-';
// la partita lasciata a metà: ogni gioco la salva con un nome suo, che l'app si segna (campo «cont») per sapere quando scrivere «Continua»
const eMeta = k => /^(partita|(notte|viaggio|corsa)$|valle:)/.test(k), nomiMeta = (g, opt) => [`partita:${scelte(opt)}`, store.get(`g:${g.id}:cont:${scelte(opt)}`), 'partita', `partita:${JSON.stringify(opt)}`].filter(Boolean);
const partitaDi = (g, opt) => nomiMeta(g, opt).map(k => store.get(`g:${g.id}:${k}`)).find(Boolean);
// i brani di chi gioca possono essere centinaia: se ne vedono pochi, gli altri si cercano
const tuoi = (o, vs, ora) => { const u = store.get('mieiultimi', []).map(x => 'mio:' + x), primi = [vs[0], ...vs.slice(1).filter(v => v[0] === ora), ...vs.slice(1).filter(v => v[0] !== ora).sort((a, b) => (u.indexOf(b[0]) >= 0) - (u.indexOf(a[0]) >= 0))].slice(0, 7), c = ([v, l]) => `<button class="chip" role="radio" data-o="${o.id}" data-v="${v}" aria-checked="${ora === v}">${esc(l)}</button>`; return `<small>La tua musica</small><div id="mpochi">${primi.map(c).join('')}</div>${vs.length > 7 ? `<input class="search" id="mtrova" placeholder="Cerca fra ${vs.length - 1} brani" aria-label="Cerca fra i tuoi brani" style="margin-top:10px">` : ''}`; };
function detail(g) {
  completa(); setTimeout(() => { if (nav.at === '#/g/' + g.id) import(`../games/${g.id}/game.js`).catch(() => {}); }, 120); // intanto che si legge la scheda il gioco si prepara
  const opt = optsOf(g);
  // che cosa si gioca si sceglie in cima, prima delle spiegazioni: in fondo a un elenco non lo trovava nessuno
  const inCima = o => (o.id === 'modo' || o.id === 'gioco') && o.values.length > 2, riga = o => `<div class="opt" role="radiogroup" aria-label="${esc(o.label)}"><b>${esc(o.label)}</b>${(o.groups || [['', o.values]]).map(([t, vs]) => t === 'La tua musica' ? tuoi(o, vs, opt[o.id]) : `${t ? `<small>${t}</small>` : ''}<div>${vs.map(([v, l]) => `<button class="chip" role="radio" data-o="${o.id}" data-v="${v}" aria-checked="${opt[o.id] === v}">${esc(l)}</button>`).join('')}</div>`).join('')}${o.mio && !o.groups.some(x => x[0] === 'La tua musica') ? '<small>La tua musica</small><div><button class="chip" data-go="#/miamusica">Usa i miei brani</button></div>' : ''}</div>`;
  view.innerHTML = `<div class="top"><button class="link" data-go="#/">Tutti i giochi</button></div>
  <div class="hero" style="--c:var(${col(g)})"><img src="games/${g.id}/icon.svg" alt=""><div><h1>${esc(g.title)}</h1><p>${esc(g.blurb)}</p></div></div>
  ${(g.options || []).filter(inCima).map(riga).join('')}
  <div id="nato">${origini.html(g.id)}</div>
  <ul class="how">${g.how.map(h => `<li>${esc(h)}</li>`).join('')}</ul><div id="scorta">${riquadro(g)}</div>
  ${(g.options || []).filter(o => !inCima(o)).map(riga).join('')}
  <p class="best"></p><div class="stick"><button class="big" id="play">Gioca</button><button class="big alt" id="nuova" hidden>Nuova partita</button></div>`;
  if (!$('#nato').innerHTML) origini.riempi($('#nato'), g.id);
  const inCorso = () => partitaDi(g, opt);
  const best = () => { const c = !!inCorso(); $('#play').textContent = c ? 'Continua' : 'Gioca'; $('#nuova').hidden = !c; const b = store.best(g.id, keyOf(opt)); $('.best').innerHTML = b ? `Record <span class="num">${num(b.score)}</span> ${starStr(b.stars)}` : 'Nessun record con queste scelte.'; };
  best();
  const suScelta = b => {
    opt[b.dataset.o] = b.dataset.v; const cm = g.options.find(o => o.id === b.dataset.o)?.comune; if (cm) store.set('comune:' + cm, b.dataset.v); store.set('opt:' + g.id, opt); best();
    view.querySelectorAll(`[data-o="${b.dataset.o}"]`).forEach(x => x.setAttribute('aria-checked', x === b));
  }; view.onclick = null; for (const d of view.querySelectorAll('.opt')) d.onclick = e => { const b = e.target.closest('[data-o]'); if (b) suScelta(b); };
  if ($('#mtrova')) $('#mtrova').oninput = e => { const o = g.options.find(o => o.mio), q = e.target.value.trim().toLowerCase(), L = o.groups.find(x => x[0] === 'La tua musica')[1].filter(([v, l]) => !q || v === 'mio:caso' || l.toLowerCase().includes(q)).slice(0, q ? 30 : 7); $('#mpochi').innerHTML = L.map(([v, l]) => `<button class="chip" role="radio" data-o="${o.id}" data-v="${v}" aria-checked="${opt[o.id] === v}">${esc(l)}</button>`).join(''); };
  const legaSc = () => { const b = $('#scnuove'); if (b) b.onclick = async () => { b.disabled = true; $('#scmsg').textContent = 'L’AI sta scrivendo. Può volerci un minuto o due.'; let t; try { t = `Aggiunti al telefono: ${await crea(g)}. Si giocano anche senza rete.`; } catch (e) { t = e.message; } const q = $('#scorta'); if (!q || !location.hash.includes(g.id)) return; q.innerHTML = riquadro(g); legaSc(); $('#scmsg').textContent = t; }; }; legaSc();
  const via = nuova => {
    if (!g.muto && store.get('latency') === null && !store.get('skipcal')) { store.set('after', g.id); nav.go('#/calibra'); return; }
    launch(g, opt, nuova);
  };
  // un tocco dato mentre la pagina sta ancora scorrendo ferma lo scorrimento e il browser non lo conta come clic: qui vale lo stesso
  for (const [q, n] of [['#play'], ['#nuova', true]]) { const b = $(q); let giu = null, tardi = 0; b.onclick = () => { clearTimeout(tardi); if (n && !b.dataset.si && ['gdr', 'storie', 'avventura'].includes(g.family)) { b.dataset.si = 1; b.textContent = 'Tocca ancora: ricominci da capo'; return; } via(n); }; b.onpointerdown = e => { giu = [e.clientX, e.clientY]; }; b.onpointerup = e => { if (e.pointerType !== 'mouse' && giu && Math.hypot(e.clientX - giu[0], e.clientY - giu[1]) < 12) { clearTimeout(tardi); tardi = setTimeout(() => { if (b.isConnected && !run) b.click(); }, 90); } giu = null; }; b.onpointercancel = () => { giu = null; }; }
}
// Opzioni: in cima gli aggiornamenti, poi sezioni chiuse che dicono già com'è impostato. Quelle aperte lo restano finché l'app è aperta
const iaAperti = new Set(), opzAperte = new Set();
const sez = (k, n, ora, h) => `<details class="opz" data-opz="${k}"${opzAperte.has(k) ? ' open' : ''}><summary><b>${n}</b><span>${ora}</span></summary><div class="opz-d">${h}</div></details>`;
const voce = (n, d, h) => `<div class="opz-v"><h3>${n}</h3>${d ? `<p>${d}</p>` : ''}${h}</div>`, tasto = (id, si, a = 'Attiva', b = 'Spenta') => `<div class="chips" style="margin-bottom:0"><button class="chip" id="${id}" aria-pressed="${si}">${si ? a : b}</button></div>`;
function settings() {
  const y0 = view.querySelector('.opz') ? view.scrollTop : 0, ritmi = [['calmo', 'Calmo'], ['normale', 'Normale'], ['svelto', 'Svelto']], ritmo = store.get('ritmo', 'calmo'), sfo = store.get('sottofondo', false), vib = store.get('vibra', true), inst = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches, nk = Object.keys(SERVIZI).filter(k => ai.haChiave(k)).length, brani = miei.lista().length, lat = store.get('latency');
  view.innerHTML = `<div class="top"><button class="link" data-go="#/">Tutti i giochi</button></div><h1 style="font-size:52px;margin:10px 0">Opzioni</h1>
  <div class="agg"${framed ? ' hidden' : ''}><p id="agv"></p><div class="agg-b" hidden><i></i></div><p id="agm" aria-live="polite"></p><button class="big" id="agg"></button><p style="margin:12px 0 0;font-size:15px">Se si blocca: <a href="aggiorna.html">aggiorna a mano</a></p></div>
  ${sez('gioco', 'Gioco', `Ritmo ${ritmi.find(x => x[0] === ritmo)?.[1].toLowerCase() || ''}, vibrazione ${vib ? 'attiva' : 'spenta'}`, voce('Ritmo ai giochi da tavolo', 'Quanto vanno piano le mosse degli altri. Mentre si gioca puoi toccare il tavolo per non aspettare.', `<div class="chips" style="margin-bottom:0">${ritmi.map(([k, n]) => `<button class="chip" data-ritmo="${k}" aria-pressed="${ritmo === k}">${n}</button>`).join('')}</div>`)
    + voce('Vibrazione', '', tasto('vib', vib)) + (inst ? '' : voce('Schermo intero nel browser', 'Se lo attivi, a ogni partita il browser mostra per qualche secondo il suo avviso su come uscire. L’app installata è già a schermo intero, senza avviso.', tasto('int', store.get('intero', false), 'Attivo', 'Spento'))) + (origini.attivo ? voce('Com’è nato ogni gioco', 'Nella scheda di ogni gioco: a che cosa si ispira.', tasto('nat', origini.mostra, 'Visibile', 'Nascosto')) : ''))}
  ${sez('suono', 'Suono e musica', `Sottofondo ${sfo ? 'attivo' : 'spento'}, ${brani ? brani + ' brani tuoi' : 'nessun brano tuo'}`, voce('Volume', '', `<input id="vol" type="range" min="0" max="1" step=".05" value="${store.get('volume', .8)}" aria-label="Volume">`)
    + voce('Musica di sottofondo', 'Per i giochi che non sono musicali, come carte e corse. Gli effetti sonori restano.', tasto('sfo', sfo)) + voce('La tua musica', `Scegli una cartella di mp3: i suoi brani si possono usare in tutti i giochi che hanno bisogno di una canzone.${brani ? ` Ora: ${brani} brani.` : ''}`, `<button class="big alt" data-go="#/miamusica">${brani ? 'Apri la tua musica' : 'Scegli la tua musica'}</button>`)
    + voce('Sincronia', `Allinea suono e tocco. Rifallo se cambi cuffie o altoparlante.${lat !== null ? ` Ora: ${Math.round(lat * 1000)} ms.` : ''}`, '<button class="big alt" data-go="#/calibra">Calibra</button>') + `<div class="opz-v"><h3>Brani registrati</h3><p id="scar">Controllo…</p><button class="big alt" id="scarica">Scarica tutti</button></div>`)}
  ${sez('ia', 'Intelligenza artificiale', nk ? `${nk} ${nk > 1 ? 'chiavi salvate' : 'chiave salvata'}` : 'Facoltativa, nessuna chiave', `<div id="ia"><p>Serve solo ai giochi che hanno un’opzione con l’AI. Tutti gli altri ne fanno a meno.</p>
  <h3 class="ia-t">Le chiavi</h3><p>Restano su questo telefono, non entrano nei salvataggi esportati e ognuna va solo al suo servizio. Ne basta una; con più chiavi puoi dare a ogni servizio il lavoro che fa meglio.</p>
  ${Object.entries(SERVIZI).map(([k, x]) => `<details class="ia-r" data-ch="${k}"${iaAperti.has(k) ? ' open' : ''}><summary><b>${x.n}</b><span class="${ai.haChiave(k) ? 'si' : ''}">${ai.haChiave(k) ? 'Chiave salvata' : 'Nessuna chiave'}</span></summary><p>${x.nota} <a href="${x.dove}" target="_blank" rel="noopener">Crea una chiave</a></p><input class="search" type="password" autocomplete="off" placeholder="Incolla qui la chiave" aria-label="Chiave di ${x.n}"><div class="stack"><button class="big alt" data-aisalva="${k}">Salva e prova</button>${ai.haChiave(k) ? `<button class="big alt" data-aitogli="${k}">Togli la chiave</button>` : ''}</div></details>`).join('')}
  <h3 class="ia-t">Chi fa che cosa</h3>
  ${Object.entries(LAVORI).map(([l, x]) => { const q = ai.per(l), S = Object.keys(x.mod), M = x.mod[q.s]; return `<details class="ia-r" data-ch="l:${l}"${iaAperti.has('l:' + l) ? ' open' : ''}><summary><b>${x.n}</b><span class="${q.k ? 'si' : ''}">${SERVIZI[q.s].n}${q.k ? '' : ': manca la chiave'}</span></summary><p>${x.d}${x.no ? ' ' + x.no : ''}</p><small>Servizio</small><div class="chips">${S.map(s => `<button class="chip" data-ias="${l} ${s}" aria-pressed="${q.s === s}">${SERVIZI[s].n}</button>`).join('')}</div>${M.length > 1 ? `<small>Modello</small><div class="chips ia-m">${M.map(([m, n]) => `<button class="chip" data-iam="${l} ${q.s} ${m}" aria-pressed="${q.m === m}">${n}</button>`).join('')}</div>` : ''}${q.k ? '' : `<p class="ia-no">Manca la chiave di ${SERVIZI[q.s].n}.</p>`}</details>`; }).join('')}</div>`)}
  ${sez('vere', 'Foto vere delle strade', vere.chiave ? 'Chiave salvata' : 'Facoltative, nessuna chiave', `<p>Per il Tassista: la foto dall’alto sotto il taxi, il tasto «Guarda» e le corse di foto in foto. Le foto sono di Google e servono una chiave e la rete. Senza, si gioca con il disegno.</p>
  <p><b>Come si crea la chiave</b></p><ol style="padding-left:22px;line-height:1.45"><li>Apri la <a href="https://console.cloud.google.com/google/maps-apis" target="_blank" rel="noopener">pagina delle mappe di Google</a> ed entra con il tuo account.</li><li>Google chiede un metodo di pagamento. Ogni mese regala 10.000 aperture dall’alto e 5.000 di strada.</li><li>Attiva «Maps JavaScript API» e crea una chiave che valga solo per quella. Non limitarla a un sito, altrimenti qui non funziona.</li><li>Incollala qui sotto.</li></ol><p>Senza carta di pagamento c’è la <a href="https://developers.google.com/maps/documentation/javascript/demo-key" target="_blank" rel="noopener">chiave di prova</a>: secondo Google vale per le foto dall’alto, 100 aperture al giorno, e non per quelle di strada.</p>
  <p>L’app si ferma da sola a ${vere.TETTO.toLocaleString('it-IT')} aperture al mese per tipo, ben sotto la soglia. Questo mese: ${vere.conto().mappa} dall’alto, ${vere.conto().strada} di strada. Una partita ne usa al massimo una per tipo.</p><p>La chiave resta su questo telefono, non entra nei salvataggi esportati e va solo a Google.</p>
  <input id="kvere" class="search" type="password" autocomplete="off" placeholder="Incolla qui la chiave" aria-label="Chiave delle mappe di Google"><div class="stack"><button class="big alt" id="kvsalva">Salva</button>${vere.chiave ? '<button class="big alt" id="kvtogli">Togli la chiave</button>' : ''}</div>`)}
  ${sez('file', 'File del telefono', nomeModo(), '<p>Come si aprono le tue canzoni, i libri, le foto e i salvataggi, in tutta l’app. Si cambia anche tenendo premuto un tasto che apre i file.</p><div class="stack"><button class="big alt" id="modofile">Scegli come aprirli</button></div>')}
  ${framed ? '' : sez('salva', 'Salvataggi', 'Esporta o importa', `<p>Record e preferiti restano su questo telefono. Esportali per spostarli.</p><div class="stack"><button class="big alt" id="exp">Esporta</button><button class="big alt" id="imp" data-apre-file>Importa</button></div><input id="file" type="file" accept=".json,application/json" hidden>`)}
  ${store.get('ritorni', []).length ? sez('misure', 'Misure', 'Ritorno al menu', `<p>Misure degli ultimi ritorni, per capire lo scatto. Restano sul telefono.</p><p style="font-size:14px;line-height:1.5;overflow-wrap:anywhere">${store.get('ritorni', []).map(r => `<b>${new Date(r.q).toLocaleTimeString('it-IT')}</b> animazione del telefono: ${esc(r.a)}<br>${r.L.map(x => esc(`${x[0]} ms: ${x[1]}`)).join('<br>')}`).join('<br>')}</p>`) : ''}
  ${sez('crediti', 'Crediti', 'Fonti e licenze', `<p>Molte figure di carte, creature e oggetti vengono da <a href="https://game-icons.net">game-icons.net</a> (Lorc, Delapouite e altri autori), licenza <a href="https://creativecommons.org/licenses/by/3.0/deed.it">CC BY 3.0</a>, qui colorate e ombreggiate.</p><p>I segni di Scrivere il devanagari vengono da <a href="https://github.com/notofonts/devanagari">Noto Sans Devanagari</a>, licenza SIL Open Font License 1.1, ridotti alla linea centrale.</p><p>Strofe del Ṛgveda, analisi e accenti di Di voce in voce e La radice: <a href="https://github.com/VedaWebProject/vedaweb-data">VedaWeb</a>, Università di Colonia (annotazioni CC BY 4.0, testo di Aufrecht CC BY-NC-SA). Voce sintetica: Kokoro-82M, licenza Apache 2.0.</p><p>Quadri di pubblico dominio, riproduzioni da <a href="https://commons.wikimedia.org">Wikimedia Commons</a>. Le ricette del barista seguono quelle ufficiali della <a href="https://iba-world.com">International Bartenders Association</a>.</p><p>Voce italiana dell’app: SVOX Pico, © 2008-2009 SVOX AG, licenza <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>. Schizzi e riconoscimento dei disegni dai dati di <a href="https://quickdraw.withgoogle.com/data">Quick, Draw!</a>, resi disponibili da Google con licenza Creative Commons Attribuzione 4.0, selezionati e rielaborati. Lettere di Calligrafia: caratteri Hershey, disegnati da A. V. Hershey al National Bureau of Standards, nella versione di hersheytext (© 2014 James T, licenza MIT).</p><p>Brani registrati di Kevin MacLeod (<a href="https://incompetech.com">incompetech.com</a>), licenza <a href="https://creativecommons.org/licenses/by/4.0/deed.it">Creative Commons Attribuzione 4.0</a>, accorciati e compressi: ${registrati.map(x => esc(x.title)).join(', ')}.</p><p>Musica generata dall’app. Melodie classiche e popolari di pubblico dominio (Beethoven, Grieg, Offenbach, Petzold, Korobeiniki, Bella ciao e altri canti tradizionali), con arrangiamenti originali. Dizionari dei giochi di parole: Wiktionary, FrequencyWords, Leipzig Corpora, CC-CEDICT e ConceptNet Numberbatch 19.08, rielaborati, licenza <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.it">Creative Commons Attribuzione – Condividi allo stesso modo 4.0</a>; paroleitaliane, an-array-of-english-words, hsk3.1-syllabus, HanziJS e cjk-decomp, licenza MIT.</p><p>Caratteri Big Shoulders Display e Atkinson Hyperlegible, licenza SIL OFL.</p>`)}`;
  view.scrollTop = y0; view.querySelectorAll('[data-opz]').forEach(d => d.addEventListener('toggle', () => opzAperte[d.open ? 'add' : 'delete'](d.dataset.opz)));
  const stato = async () => { const n = await scaricati(), p = $('#scar'); if (p) p.textContent = n === registrati.length ? `Tutti i ${n} brani sono su questo telefono.` : `${n} su ${registrati.length} sono già su questo telefono, gli altri si scaricano quando li usi. In tutto circa ${PESO} MB.`; $('#scarica')?.toggleAttribute('hidden', n === registrati.length); }; stato();
  $('#scarica').onclick = async () => { $('#scarica').disabled = true; for (const x of registrati) { try { await prendi(x.id); } catch { toast('Connessione assente: riprova più tardi.'); break; } await stato(); } if ($('#scarica')) $('#scarica').disabled = false; };
  const agg = () => { if (!$('#agg')) return; $('#agv').textContent = novita.versione ? `Versione del ${novita.versione}. I record restano.` : 'I record restano.'; $('#agm').textContent = novita.messaggio; const q = novita.scarico, b = view.querySelector('.agg-b'); b.hidden = q === null; b.firstChild.style.width = (q || 0) * 100 + '%'; $('#agg').disabled = q !== null; $('#agg').textContent = novita.pronta ? 'Installa la nuova versione' : q === null ? 'Cerca aggiornamenti' : 'Scarico…'; }; novita.ascolta(agg); agg(); $('#agg').onclick = () => novita.cerca();
  $('#vol').oninput = async e => { audio.setVolume(+e.target.value); };
  $('#vol').onchange = async () => { await audio.unlock(); audio.play('pluck', 72); };
  // la pagina si rifà e resta dov'era
  const rifaIA = settings;
  view.querySelectorAll('[data-ch]').forEach(d => d.ontoggle = () => iaAperti[d.open ? 'add' : 'delete'](d.dataset.ch));
  view.querySelectorAll('[data-ias]').forEach(b => b.onclick = () => { const [l, s] = b.dataset.ias.split(' '); ai.scegli(l, s); rifaIA(); }); view.querySelectorAll('[data-iam]').forEach(b => b.onclick = () => { const [l, s, m] = b.dataset.iam.split(' '); ai.scegli(l, s, m); rifaIA(); });
  view.querySelectorAll('[data-aisalva]').forEach(b => b.onclick = async () => { const s = b.dataset.aisalva, k = b.closest('details').querySelector('input').value.trim(); if (k) ai.metti({ ['k_' + s]: k }); if (!ai.haChiave(s)) return toast('Incolla prima la chiave.'); b.disabled = true; try { toast(['La chiave funziona.', await ai.prova(s)].filter(Boolean).join(' ')); iaAperti.delete(s); } catch (e) { toast(e.message); } if (b.isConnected) rifaIA(); });
  $('#kvsalva').onclick = () => { const k = $('#kvere').value.trim(); if (!/^[\w-]{20,}$/.test(k)) return toast('Incolla la chiave intera.'); vere.metti(k); settings(); toast('Chiave salvata su questo telefono.'); }; if ($('#kvtogli')) $('#kvtogli').onclick = () => { vere.metti(''); settings(); toast('Chiave tolta da questo telefono.'); };
  view.querySelectorAll('[data-aitogli]').forEach(b => b.onclick = () => { ai.metti({ ['k_' + b.dataset.aitogli]: '' }); rifaIA(); toast('Chiave tolta da questo telefono.'); });
  document.querySelectorAll('[data-ritmo]').forEach(b => b.onclick = () => { store.set('ritmo', b.dataset.ritmo); settings(); });
  $('#sfo').onclick = () => { store.set('sottofondo', !store.get('sottofondo', false)); settings(); };
  if ($('#int')) $('#int').onclick = () => { store.set('intero', !store.get('intero', false)); settings(); };
  if ($('#nat')) $('#nat').onclick = () => { origini.metti(!origini.mostra); settings(); };
  $('#vib').onclick = () => { store.set('vibra', !store.get('vibra', true)); settings(); navigator.vibrate?.(store.get('vibra') ? 40 : 0); };
  if (framed) return;
  $('#exp').onclick = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([store.export()], { type: 'application/json' }));
    a.download = 'mille-salvataggi.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Salvataggi esportati nei download.');
  };
  $('#modofile').onclick = () => scegliModo(() => settings());
  $('#imp').onclick = () => $('#file').click();
  $('#file').onchange = async e => { try { store.import(await e.target.files[0].text()); settings(); toast('Salvataggi importati.'); } catch { toast('Questo file non contiene salvataggi di Mille.'); } };
}
function calibrate() {
  const after = store.get('after');
  view.innerHTML = `<div class="top"><button class="link" data-go="#/">Tutti i giochi</button></div><h1 style="font-size:46px;margin:10px 0">Sincronia</h1>
  <p>Ogni telefono fa sentire il suono con un piccolo ritardo. Tocca il riquadro insieme ai colpi che <b>senti</b>, per 16 volte. Usa le cuffie o l’altoparlante con cui giocherai.</p>
  <button id="tap"><span class="num">Inizia</span></button><div class="stack" id="calx"><button class="big alt" id="skip">Salta per ora</button></div>`;
  const tap = $('#tap'), lab = tap.firstElementChild; let t0 = 0, errs = [], n = 0, bus, timer; const spb = 0.6;
  const stop = () => { clearInterval(timer); bus?.disconnect(); bus = null; };
  const go = () => { store.set('after', null); const g = games.find(x => x.id === after); if (!g) return nav.replace('#/opzioni');
    // chi aveva premuto Gioca parte subito, senza doverlo premere di nuovo
    if (!framed) addEventListener('hashchange', () => $('#play')?.click(), { once: true }); nav.replace('#/g/' + after); if (framed) $('#play')?.click(); };
  $('#skip').onclick = () => { store.set('skipcal', true); go(); };
  tap.onpointerdown = async e => {
    const ts = e.timeStamp;
    if (!bus) {
      await audio.unlock(); if (!tap.isConnected) return;
      bus = audio.bus(1); errs = []; n = 0; t0 = audio.ctx.currentTime + 0.6; lab.textContent = 'Ascolta';
      timer = setInterval(() => { if (!tap.isConnected) return stop(); while (t0 + n * spb < audio.ctx.currentTime + 0.3) { audio.play('click', n % 4 ? 84 : 91, t0 + n * spb, .1, 1, bus); n++; } }, 80);
      return;
    }
    const x = audio.raw(ts) - t0 - 0.0, near = Math.round((x - 0.1) / spb); // si assume un ritardo fra -0,2 e +0,4 s
    if (near < 0) return;
    errs.push(x - near * spb); lab.textContent = `${errs.length}/16`;
    if (errs.length >= 16) {
      stop(); const v = errs.slice(4).sort((a, b) => a - b), med = (v[5] + v[6]) / 2, spread = v[9] - v[2];
      lab.textContent = 'Rifai';
      if (spread > 0.12) { toast('Tocchi troppo irregolari: riprova con calma.'); return; }
      store.set('latency', clamp(med, -0.05, 0.4));
      $('#calx').innerHTML = `<p>Fatto: compenso <b>${Math.round(med * 1000)} ms</b>.${med > 0.2 ? ' È un ritardo alto, tipico del Bluetooth: per i giochi in cui suoni tu è meglio il cavo o l’altoparlante.' : ''}</p><button class="big" id="ok">Continua</button>`;
      $('#ok').onclick = go;
    }
  };
}
for (const p of [casa, view]) p.addEventListener('click', e => {
  const go = e.target.closest('[data-go]'); if (go) { nav.go(go.dataset.go); return; }
  const f = e.target.closest('[data-fav]');
  if (f) preferito(f.dataset.fav);
});
function preferito(id) {
  const s = new Set(store.get('fav', [])), via = s.has(id), g = games.find(x => x.id === id); via ? s.delete(id) : s.add(id); store.set('fav', [...s]);
  if (filter === 'pref' && inCasa) list(); else casa.querySelector(`[data-fav="${id}"]`)?.setAttribute('aria-pressed', !via), fatta = firma();
  if (store.get('vibra', true)) navigator.vibrate?.(30); toast(`${g.title}: ${via ? 'tolto dai' : 'aggiunto ai'} preferiti.`);
}
// tenere premuto un gioco lo mette o lo toglie dai preferiti; il clic che segue non deve aprirlo, anche se il dito resta giù a lungo
let lungo = null, presa = false;
const molla = () => { clearTimeout(lungo?.t); lungo = null; }, scatta = () => { const id = lungo?.id; if (!id) return; molla(); presa = true; preferito(id); };
casa.addEventListener('pointerdown', e => { molla(); presa = false; const t = e.target.closest('.tile .go'); if (!t || e.button) return; lungo = { x: e.clientX, y: e.clientY, id: t.dataset.go.split('/')[2], t: setTimeout(scatta, 400) }; });
casa.addEventListener('click', e => { if (presa) { presa = false; e.stopPropagation(); e.preventDefault(); } }, true);
// il dito trema: conta come scorrimento solo se il browser scorre davvero (pointercancel) o se si va lontano
casa.addEventListener('pointermove', e => { if (lungo && Math.hypot(e.clientX - lungo.x, e.clientY - lungo.y) > 24) molla(); });
casa.addEventListener('pointercancel', () => { molla(); presa = false; }); casa.addEventListener('pointerup', () => { molla(); if (presa) setTimeout(() => { presa = false; }, 350); });
casa.addEventListener('contextmenu', e => { if (e.target.closest('.tile')) { e.preventDefault(); scatta(); } });

/* ---------- palco ---------- */
async function launch(meta, opt, nuova) {
  if (launch.busy) return; launch.busy = true; const qui = nav.at, tasti = [...view.querySelectorAll('#play, #nuova')], testo = tasti.map(b => b.textContent); tasti.forEach(b => { b.disabled = true; }); const scritta = setTimeout(() => { if (!/^(reg|mio):/.test(opt.brano || opt.traccia || '')) tasti.forEach(b => { b.textContent = 'Carico…'; }); }, 350); // la scritta solo se serve davvero aspettare
  try {
    const [mod, suona] = await Promise.all([import(`../games/${meta.id}/game.js`), audio.pronto(!meta.muto), Promise.race([document.fonts.load('800 20px Display').catch(() => {}), new Promise(f => setTimeout(f, 800))])]); if (nav.at !== qui) return;
    if (!suona) { toast('Il telefono non fa partire il suono, e questo gioco ne ha bisogno. Riprova.'); return; }
    for (const k of ['brano', 'traccia']) if (opt[k]?.startsWith('mio:')) { const b = $('#play'), v = scegliMio(opt[k]); if (!v) { toast('Non c’è ancora nessun brano tuo. Aggiungilo da Opzioni, La tua musica.'); return; } if (b) b.textContent = 'Preparo il brano…'; try { await loadSong(v, q => { if (b && q < 1) b.textContent = `Ascolto il brano… ${Math.round(q * 100)}%`; }); opt = { ...opt, [k]: v }; } catch (e) { toast({ permesso: 'Per leggere quel brano serve il permesso sulla cartella.', formato: 'Il telefono non riesce ad aprire quel brano.', ritmo: 'In quel brano non si trova un battito da seguire.' }[e.message] || 'Quel brano non si trova più. Controlla in Opzioni, La tua musica.'); return; } } else if (opt[k]?.startsWith('reg:')) { const b = $('#play'); if (b) b.textContent = 'Carico il brano…'; try { await loadSong(opt[k]); } catch { toast('Per scaricare questo brano la prima volta serve la connessione.'); return; } }
    await mod.default.prepara?.(opt);
    if (!pc && store.get('intero', false) && !matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
    await raddrizza(meta); if (nav.at !== qui) return sciogli();
    start(meta, { ...opt }, mod.default, nuova);
    if (!nav.at.startsWith('#/gioca')) nav.go('#/gioca/' + meta.id);
  } catch (e) { console.error(e); toast('Il gioco non si è caricato. Riprova.'); } finally { clearTimeout(scritta); launch.busy = false; tasti.forEach((b, i) => { b.disabled = false; b.textContent = testo[i]; }); }
}
// I giochi fatti per lo schermo verticale (dritto nel meta.json) restano verticali anche se si gira il telefono.
// Dove il browser non lo permette compare un invito a girarlo, e il gioco aspetta.
// (la tastiera aperta accorcia la pagina: perciò si guarda anche com'è girato lo schermo)
const coricato = () => innerWidth > innerHeight && innerHeight < 500 && !/^portrait/.test(screen.orientation?.type || '');
async function raddrizza(meta) {
  if (pc) { pc.gioco({ id: meta.id, dritto: meta.dritto }); await new Promise(f => setTimeout(f, 60)); return; }
  if (!meta.dritto) return; bloccato = true; try { await Promise.race([screen.orientation.lock('portrait'), new Promise(f => setTimeout(f, 700))]); for (let i = 0; i < 12 && coricato(); i++) await new Promise(f => setTimeout(f, 60)); } catch { /* si può solo nell'app installata o a schermo intero */ }
}
let bloccato = false; const sciogli = () => { if (!bloccato) return; bloccato = false; try { // solo se l'avevamo bloccato: chiederlo sempre può far riassestare la finestra
  screen.orientation.unlock(); } catch { /* non era bloccato */ } };
function storto() {
  const me = run, e = $('#gira'), si = !!me && me.meta.dritto && !pc && !me.comunque && !me.done && coricato(); if (e.hidden === !si) return; e.hidden = !si;
  if (si) { me.attesa = !me.paused; if (me.attesa) pause(); } else if (me?.attesa) { me.attesa = false; if (me.paused) riprendi(me); }
}
$('#gira button').onclick = () => { if (run) run.comunque = true; storto(); };
function start(meta, opt, Game, nuova) {
  run?.game.stop?.(); cancelAnimationFrame(run?.raf);
  stage.hidden = false; view.hidden = true; over.className = ''; over.innerHTML = '';
  stage.classList.toggle('conturno', !!Game.prototype.chiTocca && (!Game.prototype.html || !!Game.prototype.turnoVivo) && (!Game.turni || Game.turni(opt))); // chi è di turno si scrive in cima: il disegno comincia sotto la striscia (js/turno.js)
  // «Nuova partita» butta quella a metà anche nei giochi che non lo fanno da soli («concluso»: la storia è finita e il gioco tiene ciò che si è scoperto)
  if (nuova) for (const k of nomiMeta(meta, opt)) { const v = store.get(`g:${meta.id}:${k}`); if (v && !v.concluso) store.set(`g:${meta.id}:${k}`, null); }
  const me = run = { meta, opt, Game, paused: false, done: false };
  const api = me.api = {
    g: cv.getContext('2d'), W: 0, H: 0, opt, nuova, fx: new Fx(), audio,
    loadSong, brani: () => { completa(); return [...store.get('musica', []).map(x => [x.id, x.n]), ...registrati.map(x => ['reg:' + x.id, x.title]), ...miei.pronti().map(b => ['mio:' + b.id, miei.titolo(b)])]; },
    buzz: ms => { if (store.get('vibra', true)) navigator.vibrate?.(ms); },
    comune: (id, k, v) => { store.set('comune:' + k, v); store.set('opt:' + meta.id, { ...store.get('opt:' + meta.id, {}), [id]: v }); },
    load: k => store.get(`g:${meta.id}:${k}`), save: (k, v) => { store.set(`g:${meta.id}:${k}`, v); if (eMeta(k) && v) { const c = `g:${meta.id}:cont:${scelte(opt)}`; if (store.get(c) !== k) store.set(c, k); } },
    // Mostra delle scelte sopra il gioco: choose(titolo, [[nome, descrizione]]) → indice
    choose: (title, items) => new Promise(res => {
      over.innerHTML = `<div><h2>${esc(title)}</h2>${items.map((x, i) => `<button class="pick" data-i="${i}"><b>${esc(x[0])}</b>${esc(x[1])}</button>`).join('')}</div>`; over.classList.add('on');
      over.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; over.classList.remove('on'); over.onclick = null; res(+b.dataset.i); };
    }),
    finish: r => { if (run === me && !me.done) { me.done = true; results(me, r); } },
  };
  me.fit = () => {
    const d = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect(); api.W = r.width; api.H = r.height;
    cv.width = r.width * d; cv.height = r.height * d; api.g.setTransform(d, 0, 0, d, 0, 0); me.game?.resize?.();
  };
  // se il gioco non riesce ad aprirsi si toglie ciò che aveva messo sullo schermo; se la colpa è di una partita salvata tempo fa, la si mette da parte e se ne comincia una nuova
  const prima = new Set(stage.children); me.fit(); try { me.game = new Game(api); } catch (e) {
    console.error(e); for (const x of [...stage.children]) if (!prima.has(x)) x.remove(); run = null; const ch = nomiMeta(meta, opt).filter(k => store.get(`g:${meta.id}:${k}`));
    if (!nuova && ch.length) { store.set(`g:${meta.id}:daparte`, store.get(`g:${meta.id}:${ch[0]}`)); start(meta, opt, Game, true); toast('La partita a metà non si apriva più: ne comincia una nuova.'); return; }
    stage.hidden = true; view.hidden = false; throw e;
  }
  const loop = t => {
    if (run !== me || me.paused || me.done) return;
    const g = api.g; g.globalAlpha = 1; g.lineCap = 'butt'; me.game.frame(audio.heard(t || performance.now())); me.raf = requestAnimationFrame(loop);
  };
  me.loop = loop; loop(); wake(); storto();
}
function results(me, r) {
  me.game.stop?.(); const score = Math.round(r.score), stars = clamp(r.stars | 0, 0, 3);
  const isBest = store.record(me.meta.id, keyOf(me.opt), { score, stars });
  over.innerHTML = `<div class="esi"><h2>${esc(r.title || me.meta.title)}</h2><div class="num score${num(score).length > 6 ? num(score).length > 8 ? " lung2" : " lung" : ""}">${num(score)}</div><div class="starrow" aria-label="${stars} stelle su 3">${starStr(stars)}</div>${isBest && score > 0 ? '<p class="new">Nuovo record</p>' : ''}
  <dl>${(r.stats || []).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
  <div class="stack"><button class="big" data-a="again">Ancora</button><button class="big alt" data-a="quit">Esci</button></div></div>`;
  over.classList.add('on'); over.onclick = act;
}
function act(e) {
  const a = e.target.closest('[data-a]')?.dataset.a, me = run; if (!a || !me) return;
  if (a === 'quit') nav.back();
  else if (a === 'again') audio.pronto(!me.meta.muto).then(() => start(me.meta, me.opt, me.Game, true));
  else if (a === 'resume') riprendi(me);
}
function riprendi(me) { audio.pronto(false).then(() => { if (run !== me || !me.paused) return; me.paused = false; over.className = ''; over.innerHTML = ''; if (me.saved) { over.append(...me.saved); over.className = 'on'; over.onclick = me.savedClick; me.saved = null; } me.loop(); }); }
function pause() {
  if (!run || run.paused || run.done) return; run.paused = true; cancelAnimationFrame(run.raf); audio.suspend(); run.game.cancel?.();
  if (over.classList.contains('on')) { run.saved = [...over.childNodes]; run.savedClick = over.onclick; }
  over.innerHTML = `<div><h2>In pausa</h2><div class="stack"><button class="big" data-a="resume">Riprendi</button><button class="big alt" data-a="again">Ricomincia</button><button class="big alt" data-a="quit">Esci</button></div></div>`;
  over.className = 'on'; over.onclick = act;
}
function endRun() {
  const me = run; run = null; cancelAnimationFrame(me.raf);  if (!me.done) me.game.stop?.(); audio.resume();
  pc?.gioco(null); stage.hidden = true; cv.width = cv.height = 1; view.hidden = false; $('#gira').hidden = true; sciogli(); lock?.release().catch(() => {}); lock = null;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
let lock = null;
async function wake() { try { lock = await navigator.wakeLock?.request('screen'); } catch { /* non disponibile */ } }
$('#pause').onclick = pause;
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); else if (run) wake(); });
addEventListener('resize', () => { storto(); if (fatta && inCasa && quante() !== colonne) list(); });
const pt = e => ({ id: e.pointerId, x: e.clientX - stage.offsetLeft - cv.offsetLeft, y: e.clientY - stage.offsetTop - cv.offsetTop, t: audio.heard(e.timeStamp) });
const on = (ev, m) => cv.addEventListener(ev, e => { e.preventDefault(); if (run && !run.paused && !run.done) run.game[m]?.(pt(e)); });
on('pointerdown', 'down'); on('pointermove', 'move'); on('pointerup', 'up'); on('pointercancel', 'up');
cv.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if (!run || run.paused || run.done) return; if (e.key === 'Escape') pause(); else run.game.key?.(e.key, audio.heard(e.timeStamp), e.repeat); });

// Copia dei brani registrati per giocare offline: vive in una cache sua, che resta fra un aggiornamento e l'altro
const PESO = 17, files = id => [`music/${id}.json`, `music/${id}.ogg`];
async function scaricati() { if (!self.caches) return 0; const c = await caches.open('musica-1'), k = new Set((await c.keys()).map(r => r.url)); return registrati.filter(x => files(x.id).every(f => k.has(new URL(f, document.baseURI).href))).length; }
async function prendi(id) { const c = await caches.open('musica-1'); for (const f of files(id)) if (!await c.match(f)) await c.add(f); }

/* ---------- avvio ---------- */
if (!framed) addEventListener('hashchange', route);
[games, registrati] = await Promise.all(['games/index.json', 'music/index.json'].map(f => fetch(f).then(r => r.json()))); completa(); origini.carica()?.then?.(() => { if (query && inCasa && !run) list(); });
scorri(() => inCasa ? casa : view, () => run);
if (!framed && location.hash.startsWith('#/gioca')) history.replaceState(null, '', '#/');
route();
caricaMiei().then(L => { if (!L.length) return; completa(); if (nav.at.startsWith('#/g/') && !run) route(); setTimeout(avviaMiei, 4000); });
window.__mille = { get run() { return run; }, audio, store };
if (!framed) novita.avvia(() => !run && !location.hash.startsWith('#/g'), () => run ? 0 : toast('C’è una nuova versione.', 'Aggiorna', () => novita.installa()), () => run || toast('Pronto anche senza connessione.')).catch(() => {});
