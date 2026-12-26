// Pagina "Fai musica": genere, atmosfera e tempo; ogni parte si può rifare o spegnere; i brani salvati si giocano.
import { audio, Player } from './audio.js';
import { store } from './store.js';
import { GENERI, MOOD, genera, casuale, idDi, daId, nuovoSeme } from './genera.js';
const PARTI = [['Melodia', 1, ['lead'], '#ffc233'], ['Accordi', 0, ['chords', 'arp'], '#6cc4ff'], ['Basso', 2, ['bass'], '#ff8fb8'], ['Batteria', 3, ['kick', 'snare', 'hat', 'open', 'perc', 'crash'], '#ff5a3c']];
const valido = id => { if (!/^gen(:[\w-]+){7}$/.test(id || '')) return null; const p = daId(id); return GENERI[p.g] && MOOD[p.m] && p.t >= 50 && p.t <= 200 && p.s.every(x => x > 0) ? p : null; };

export function paginaMusica({ view, nav, toast, esc, id, games }) {
  let p = valido(id && decodeURIComponent(id)) || casuale(), song = genera(p), pl = null, raf = 0, vivo = true, radio = false, muti = new Set(), mostra = null, avvio = 0;
  const $ = s => view.querySelector(s), chip = (a, v, l, on) => `<button class="chip" data-${a}="${v}" aria-pressed="${on}">${esc(l)}</button>`;
  view.innerHTML = `<div class="top"><button class="link" data-go="#/">Tutti i giochi</button></div><h1 style="font-size:52px;margin:10px 0 6px">Fai musica</h1>
  <canvas id="rullo" aria-hidden="true"></canvas><h2 id="tit" style="font-size:32px"></h2><p id="sub" style="color:var(--dim);margin:4px 0 14px"></p>
  <div class="duo"><button class="big" id="suona">Ascolta</button><button class="big alt" id="altro">A caso</button></div>
  <div class="opt"><b>Genere</b><div id="gen"></div></div><div class="opt"><b>Atmosfera</b><div id="moo"></div></div>
  <div class="opt"><b>Velocità: <span id="bpm"></span></b><input id="tempo" type="range" min="60" max="180" aria-label="Velocità"></div>
  <div class="opt"><b>Parti</b>${PARTI.map(([n, , , c], i) => `<div class="parte" style="--c:${c}"><i></i><b>${n}</b><button class="chip" data-muto="${i}" aria-pressed="false">Spegni</button><button class="chip" data-rifai="${i}">Rifai</button></div>`).join('')}</div>
  <div class="opt"><b>Radio</b><div><button class="chip" id="radio" aria-pressed="false">Brani nuovi senza fine</button></div></div>
  <div class="opt"><b>Salva</b><input class="nome" id="nome" maxlength="28" aria-label="Nome del brano"><button class="big" id="salva">Salva e usa nei giochi</button><button class="big alt" id="link" style="margin-top:10px">Condividi</button></div>
  <div id="miei"></div>`;
  const cv = $('#rullo'), g = cv.getContext('2d');
  const scrivi = () => {
    $('#tit').textContent = song.title; $('#sub').textContent = `${GENERI[p.g].n}, ${MOOD[p.m][0].toLowerCase()}, ${p.t} battiti al minuto`; $('#bpm').textContent = p.t; $('#tempo').value = p.t; $('#nome').value = song.title;
    $('#gen').innerHTML = Object.entries(GENERI).map(([k, x]) => chip('gen', k, x.n, k === p.g)).join(''); $('#moo').innerHTML = Object.entries(MOOD).map(([k, x]) => chip('moo', k, x[0], k === p.m)).join(''); $('#suona').textContent = pl ? 'Ferma' : 'Ascolta';
  };
  const mute = () => { if (pl) PARTI.forEach(([, , t], i) => t.forEach(k => pl.level(k, muti.has(i) ? 0 : 1))); };
  const ferma = () => { avvio++; pl?.stop(); pl = null; };
  // riparte dal punto in cui eri, così senti subito la differenza
  const parti = async (da = 0) => { const mio = ++avvio; await audio.unlock(); if (!vivo || mio !== avvio) return; pl?.stop(); pl = new Player(song, { loop: !radio, delay: .12, from: da }); mute(); scrivi(); cancelAnimationFrame(raf); disegna(); };
  const cambia = (capo = false) => { const b = pl ? Math.max(0, pl.beat(audio.ctx.currentTime + .12)) : 0; song = genera(p); scrivi(); if (pl) parti(capo ? 0 : b); else disegna(); };
  const disegna = () => {
    if (!vivo) return; const d = Math.min(devicePixelRatio || 1, 2), W = cv.clientWidth, H = cv.clientHeight; if (cv.width !== Math.round(W * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    const pos = pl ? pl.beat(audio.heard(performance.now())) : 16, b = pl && !radio ? ((pos % song.beats) + song.beats) % song.beats : pos, vb = 16, x = q => W * .25 + (q - b) / vb * W;
    for (let q = Math.floor(b - 4); q < b + vb; q++) if (q % 4 === 0) { g.fillStyle = '#163a3b'; g.fillRect(x(q), 0, 2, H); }
    PARTI.forEach(([, , ks, c], i) => { g.fillStyle = c; for (const k of ks) for (const [q, du, m] of song.tracks[k].notes) { if (q + du < b - 5 || q > b + vb) continue; const on = q <= b && b < q + Math.max(du, .2), y = i === 3 ? H - 12 - ks.indexOf(k) * 8 : H * .78 - (m - 30) / 62 * H * .74; g.globalAlpha = muti.has(i) ? .12 : on ? 1 : .55; g.fillRect(x(q), y, Math.max(3, du / vb * W - 1), i === 3 ? 6 : on ? 8 : 5); } });
    g.globalAlpha = 1; g.fillStyle = '#f6ecd6'; g.fillRect(W * .25 - 1, 0, 2, H);
    if (pl) { if (radio && pos > song.beats + 2) { nuovo(); return; } raf = requestAnimationFrame(disegna); }
  };
  const nuovo = () => { const q = casuale(); if (radio) q.g = p.g, q.t = Math.round(GENERI[p.g].bpm[0] + Math.random() * (GENERI[p.g].bpm[1] - GENERI[p.g].bpm[0])); p = q; cambia(true); };
  const miei = () => {
    const l = store.get('musica', []); $('#miei').innerHTML = l.length ? `<h2 class="fh">I tuoi brani <span>${l.length}</span></h2>` + l.map((x, i) => `<div class="sal"><b>${esc(x.n)}</b><div><button class="chip" data-apri="${i}">Ascolta</button><button class="chip" data-gioca="${i}" aria-pressed="${mostra === i}">Gioca</button><button class="chip" data-via="${i}">Elimina</button></div>${mostra === i ? `<div>${games.map(y => `<button class="chip" data-con="${y.id}">${esc(y.title)}</button>`).join('')}</div>` : ''}</div>`).join('') : '';
  };
  $('#suona').onclick = () => { if (pl) { ferma(); scrivi(); disegna(); } else parti(); };
  $('#altro').onclick = () => { nuovo(); parti(16); };
  $('#tempo').oninput = e => { $('#bpm').textContent = e.target.value; }; $('#tempo').onchange = e => { p.t = +e.target.value; cambia(); };
  $('#radio').onclick = e => { radio = !radio; e.target.setAttribute('aria-pressed', radio); if (pl || radio) parti(pl ? Math.max(0, pl.beat(audio.ctx.currentTime + .12)) % song.beats : 0); };
  $('#salva').onclick = () => { const l = store.get('musica', []), n = $('#nome').value.trim() || song.title, k = idDi(p), old = l.find(x => x.id === k); if (old) old.n = n; else l.unshift({ id: k, n }); store.set('musica', l); mostra = l.findIndex(x => x.id === k); miei(); toast('Salvato. Lo trovi nella scelta del brano dei giochi.'); $('#miei').scrollIntoView({ behavior: 'smooth' }); };
  $('#link').onclick = async () => { const url = new URL('#/musica/' + idDi(p), document.baseURI).href; try { if (navigator.share) await navigator.share({ title: song.title, url }); else { await navigator.clipboard.writeText(url); toast('Link copiato.'); } } catch { /* annullato */ } };
  const tocco = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.gen) { p.g = d.gen; const [lo, hi] = GENERI[p.g].bpm; if (p.t < lo || p.t > hi) p.t = Math.round((lo + hi) / 2); cambia(); if (!pl) parti(16); }
    else if (d.moo) { p.m = d.moo; cambia(); if (!pl) parti(16); }
    else if (d.muto) { const i = +d.muto; muti.has(i) ? muti.delete(i) : muti.add(i); b.setAttribute('aria-pressed', muti.has(i)); b.textContent = muti.has(i) ? 'Accendi' : 'Spegni'; mute(); if (!pl) disegna(); }
    else if (d.rifai) { p.s[PARTI[d.rifai][1]] = nuovoSeme(); cambia(); if (!pl) parti(16); }
    else if (d.apri) { p = daId(store.get('musica', [])[d.apri].id); song = genera(p); parti(); view.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (d.gioca) { mostra = mostra === +d.gioca ? null : +d.gioca; miei(); }
    else if (d.via) { const l = store.get('musica', []), [x] = l.splice(+d.via, 1); store.set('musica', l); mostra = null; miei(); toast(`«${x.n}» eliminato.`, 'Annulla', () => { const q = store.get('musica', []); q.splice(+d.via, 0, x); store.set('musica', q); if (vivo) miei(); }); }
    else if (d.con) { store.set('opt:' + d.con, { ...store.get('opt:' + d.con, {}), brano: store.get('musica', [])[mostra].id }); nav.go('#/g/' + d.con); }
  };
  view.addEventListener('click', tocco); scrivi(); miei(); disegna();
  const via = () => { if (document.hidden && pl && !radio) { ferma(); scrivi(); } }; document.addEventListener('visibilitychange', via);
  return () => { vivo = false; ferma(); cancelAnimationFrame(raf); view.removeEventListener('click', tocco); document.removeEventListener('visibilitychange', via); };
}
