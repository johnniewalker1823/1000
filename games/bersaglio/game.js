import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { scorta } from '../../js/scorta.js';
import { SCHEMI } from './schemi.js';
import { TIPI } from './legami.js';
import { legami, spiega, finali, chiave } from './regole.js';
import { extra, genera } from './crea-ai.js';
const ID = 'bersaglio', LIV = { facile: 'f', medio: 'm', difficile: 'd' }, COL = { s: '#5fe0b0', c: '#ff8f70', a: '#ffc845', l: '#8fc9ff', o: '#d3b2ff', f: '#ff9fc4', p: '#c9d86a' };
const TUTTI = () => [...SCHEMI, ...scorta.pacchetti(ID)], conF = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' e ' + L.at(-1), G = w => w.toUpperCase();
// il bersaglio disegnato: una freccia per ogni coppia trovata, sempre più vicina al centro
function bersaglio(k, tot, px, nuova) {
  const R = [46, 38, 29, 20, 11], a = i => i * 2.4 + .6, d = i => 40 * (1 - (i + 1) / tot) ** .8 + (i + 1 === tot ? 0 : 4);
  return `<svg viewBox="0 0 116 108" width="${px}" height="${px * .93}" aria-hidden="true"><ellipse cx="55" cy="58" rx="47" ry="47" fill="#061415" opacity=".55"/>${R.map((r, i) => `<circle cx="52" cy="54" r="${r}" fill="${i % 2 ? '#c8432e' : '#f6ecd6'}"/>`).join('')}<circle cx="52" cy="54" r="4.500" fill="#ffc845"/><path d="M52 8a46 46 0 0 1 46 46h-8a38 38 0 0 0-38-38z" fill="#fff" opacity=".22"/>${Array.from({ length: k }, (_, i) => { const x = 52 + Math.cos(a(i)) * d(i), y = 54 + Math.sin(a(i)) * d(i); return `<g${nuova && i === k - 1 ? ' class="be-fr"' : ''}><path d="M${x + 1.500} ${y + 2.500}l15-13" stroke="#0006" stroke-width="3"/><path d="M${x} ${y}l16-15" stroke="#3a2412" stroke-width="3.200" stroke-linecap="round"/><path d="M${x} ${y}l16-15" stroke="#e0a45a" stroke-width="1.500" stroke-linecap="round"/><path d="M${x + 12} ${y - 11}l1-7 5-4 0 5 5 0-4 5z" fill="${['#5fe0b0', '#ffc845', '#8fc9ff'][i % 3]}" stroke="#17292b" stroke-width="1"/></g>`; }).join('')}</svg>`;
}
const CSS = `<style>
.foglio.be-el{padding:6px max(8px,calc(50% - 290px)) var(--sotto,0px)}.foglio.be-el>*{max-width:none}
.foglio.be-el>.be-g{flex:1 1 0;min-height:0;margin:0;display:grid;gap:6px;padding-bottom:8px;grid-template:44px 96px minmax(0,1fr) auto/100%;grid-template-areas:"h" "m" "t" "z"}
.be-h{grid-area:h;display:flex;align-items:center;gap:8px;padding-right:58px}.be-h b{flex:1;font:800 20px/1.05 Display,sans-serif}.be-h .tb{min-height:44px;padding:4px 12px;font-size:15px}
.be-m{grid-area:m;display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:center;min-height:0;overflow:hidden}.be-m p{font-size:16px;line-height:1.27;margin:0}.be-m p b{letter-spacing:.01em}.be-ti{display:inline-block;border-radius:5px;padding:1px 8px;font:800 15px/1.4 Body,sans-serif;color:#17292b;margin-bottom:3px}
.be-t{grid-area:t;position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:minmax(44px,76px);gap:6px;align-content:center}
.be-c{min-width:0;padding:0 2px;border-radius:7px;background:#f6ecd6;color:#17292b;font-family:Display,sans-serif;font-weight:800;text-transform:uppercase;line-height:1;box-shadow:0 2px 0 #b9a87f,0 4px 8px #0005;touch-action:manipulation;overflow:hidden;position:relative}
.be-t .be-c:nth-child(3n+1):nth-last-child(2){grid-column:2}.be-c.q{background:#ffc845;box-shadow:0 2px 0 #a87a10,0 0 0 3px #fff6dd}.be-c.v{background:#12393a;color:#8fb0a6;box-shadow:inset 0 -4px 0 var(--k)}.be-c.v.q{box-shadow:inset 0 -4px 0 var(--k),0 0 0 3px #ffc845;color:#f6ecd6}.be-c.a{background:#a9dcb7;box-shadow:0 2px 0 #4d8a63,0 0 0 3px #17805a}.be-c.ap{animation:be-ap 1.3s}.be-c.no{animation:be-no .35s}
@keyframes be-ap{0%,55%{background:#f6ecd6;color:#17292b}}@keyframes be-no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.be-l{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2}.be-l path{fill:none;stroke-width:5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;opacity:0;animation:be-li 1.3s}@keyframes be-li{0%{stroke-dashoffset:1;opacity:1}40%{stroke-dashoffset:0;opacity:1}75%{opacity:1}100%{opacity:0}}
.be-fr{animation:be-fr .45s .35s backwards cubic-bezier(.2,.9,.3,1)}@keyframes be-fr{0%{transform:translate(80px,-70px);opacity:0}}
.be-z{grid-area:z;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.be-z .tb{min-height:48px;padding:4px 4px;font-size:16px}
.be-p{background:#f4e9cf;color:#2a2118;border-radius:8px;padding:14px;box-shadow:0 3px 12px #0007;display:flex;flex-direction:column;gap:9px}.be-p p{font-size:17px;line-height:1.36;margin:0}.be-p h3{font:800 21px/1.1 Display,sans-serif;text-transform:none}
.be-r{display:grid;grid-template-columns:1fr;gap:3px;padding:8px 0;border-top:1px solid #2a211830;font-size:16px;line-height:1.32}.be-r>span:first-child{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.be-w{background:#fffaf0;border:1px solid #2a211844;border-radius:5px;padding:3px 8px;font:800 18px/1.1 Display,sans-serif;text-transform:uppercase}
.be-es{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.be-es .be-c{height:52px;font-size:20px;display:grid;place-items:center}
.be-fi{position:relative;display:grid;place-items:center;min-height:200px}.be-fi>b{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#ffc845;color:#17292b;border-radius:8px;padding:9px 18px;font:800 30px/1 Display,sans-serif;text-transform:uppercase;box-shadow:0 3px 0 #a87a10,0 6px 14px #0008;white-space:nowrap}
@media (max-height:728px) and (orientation:portrait){.foglio.be-el>.be-g{gap:4px;padding-bottom:5px;grid-template-rows:44px 88px minmax(0,1fr) auto}.be-m p{font-size:15px}.be-z .tb{min-height:46px}.be-t{gap:5px}}
@media (orientation:landscape) and (max-height:560px){.foglio.be-el{padding:6px 10px 0}.foglio.be-el>.be-g{grid-template:44px minmax(0,1fr) auto/minmax(0,1.9fr) minmax(0,1fr);grid-template-areas:"t h" "t m" "t z";gap:6px 14px;padding-bottom:8px}.be-t{grid-template-columns:repeat(4,minmax(0,1fr))}.be-t .be-c:nth-child(3n+1):nth-last-child(2){grid-column:auto}.be-m{grid-template-columns:1fr;justify-items:center;text-align:center;align-content:center}.be-m svg{height:88px}.be-z{grid-template-columns:repeat(3,1fr)}.be-z .tb{font-size:15px}.be-h b{font-size:18px}.be-h .tb{font-size:14px;padding:4px 7px}}
</style>`;
// esempio della spiegazione
const ES = [
  ['gatto', 'ratto', 'volpe', 'torta', 'sale'],
  [[0, 1], [], 'Cinque parole: due coppie, e una che resta. GATTO e RATTO si legano, cambia una lettera. Sembra fatta, ma così VOLPE e TORTA restano sole: era una <b>falsa pista</b>.'],
  [[0, 2], [], 'VOLPE ha un solo legame possibile: il <b>gatto e la volpe</b>, i due imbroglioni di Pinocchio. Si comincia da chi ha una strada sola.'],
  [[1, 3], [0, 2], 'Adesso RATTO e TORTA: le stesse lettere in un altro ordine, un <b>anagramma</b>.'],
  [[], [0, 1, 2, 3], 'Resta <b>SALE</b>, che non si lega a niente: è il bersaglio.'],
];
export default class extends Tavolo {
  constructor(api) { super(api); this.el.classList.add('be-el'); this.pr = null; this.avvia(); }
  static async genera(ai) { let F = null; try { F = (await (await import('../../js/parole.js')).carica('it')).tutte; } catch { /* senza vocabolario le composte non si controllano */ } return genera(ai, F, TUTTI()); }
  nuova() { const s = { pagina: this.api.load('visto') ? 'gioco' : 'guida', pg: 0 }; this.s = s; this.nuovoSchema(); return s; }
  // gli schemi dell'AI hanno sette coppie: entrano fra i medi
  nuovoSchema() { const s = this.s, k = LIV[this.api.opt.livello] || 'f', L = TUTTI().filter(x => (x.k || (x.c.length < 6 ? 'f' : x.c.length > 8 ? 'd' : 'm')) === k), v = new Set(scorta.viste(ID)), n = L.filter(x => !v.has(x.id)), x = this.r.pick(n.length ? n : L); Object.assign(s, { id: x.id, W: this.r.shuffle([...x.c.flatMap(y => y.slice(0, 2)), x.z]), P: [], sel: -1, nu: 0, no: null, err: 0, aiuti: 0, h: null, m: '', t: 0, finito: 0 }); }
  get q_() { if (this.cq?.id !== this.s.id) { const x = TUTTI().find(y => y.id === this.s.id) || SCHEMI[0], e = x.x || x.c[0][2] ? extra(x) : null, W = this.s.W, con = {}; for (const [a, b] of x.c) { con[W.indexOf(a)] = W.indexOf(b); con[W.indexOf(b)] = W.indexOf(a); } this.cq = { id: this.s.id, x, e, con, z: W.indexOf(x.z) }; } return this.cq; }
  lega(i, j) { const W = this.s.W, x = legami(W[i], W[j], this.q_.e)[0]; return x && { ...x, T: TIPI[x.t], tx: spiega(x, W[i], W[j]) }; }
  coppia(i) { return this.s.P.find(p => p.includes(i)); }
  libere() { return this.s.W.map((_, i) => i).filter(i => !this.coppia(i)); }
  // ---- comandi
  a_w(i) {
    const s = this.s; i = +i; if (s.finito) return; s.nu = 0; s.no = null; s.m = ''; s.h = null; if (s.sel === i) { s.sel = -1; return; } if (this.coppia(i) || s.sel < 0 || this.coppia(s.sel)) { s.sel = i; return; }
    const j = s.sel, l = this.lega(j, i); if (!l) { s.err++; s.no = [i, j]; s.sel = -1; s.m = `Fra <b>${G(s.W[j])}</b> e <b>${G(s.W[i])}</b> non c’è un legame previsto.`; this.suono('no'); return; }
    if (this.api.opt.piste === 'subito' && this.q_.con[i] !== j) { s.err++; s.no = [i, j]; s.sel = -1; s.m = `Il legame c’è, ma è una falsa pista: una delle due serve a un’altra parola.`; this.suono('no'); return; }
    s.P.push([j, i]); s.sel = -1; s.nu = 1; this.suono('si');
    const R = this.libere(); if (R.length === 1) { s.finito = 1; s.pagina = 'fine'; s.nu = 0; scorta.segna(ID, s.id); this.suono('vinci'); return; }
    if (!R.some((a, x) => R.slice(x + 1).some(b => this.lega(a, b)))) s.m = `Restano ${R.length} parole che non si legano fra loro: c’è stata una falsa pista. Tocca una coppia già fatta per rivederla, o annulla.`;
  }
  a_annulla() { const s = this.s, k = s.sel >= 0 ? s.P.findIndex(p => p.includes(s.sel)) : -1; s.nu = 0; s.h = null; s.m = ''; if (!s.P.length) { s.m = 'Non c’è ancora nessuna coppia da sciogliere.'; return; } s.P.splice(k >= 0 ? k : s.P.length - 1, 1); s.sel = -1; s.no = null; this.suono('carta'); }
  a_ricomincia() { const s = this.s; if (!s.P.length) { s.m = 'Sei già all’inizio.'; return; } if (!s.si) { s.si = 1; s.m = 'Tocca ancora «Da capo» per rimettere tutte le parole.'; return; } Object.assign(s, { P: [], sel: -1, nu: 0, no: null, h: null, m: '', si: 0 }); }
  // aiuto: prima la parola da guardare e perché, poi la compagna
  a_aiuto() {
    const s = this.s, q = this.q_; s.nu = 0; s.no = null; s.aiuti++; s.sel = -1;
    if (s.h?.t === 'pista') { const p = s.P[s.h.k]; s.P.splice(s.h.k, 1); s.h = null; s.m = `Ho rimesso <b>${G(s.W[p[0]])}</b> e <b>${G(s.W[p[1]])}</b>: il legame c’è, ma ${p.includes(q.z) ? 'una resta per ultima' : 'servono a due parole diverse'}.`; return; }
    if (s.h?.t === 'una') { const a = s.h.i, b = q.con[a], l = this.lega(a, b); s.h = { t: 'due', i: a, j: b }; s.m = `<span class="be-ti" style="background:${COL[l.t]}">${l.T.n}</span><br>${l.tx}`; return; }
    const k = s.P.findIndex(([a, b]) => q.con[a] !== b); if (k >= 0) { const [a, b] = s.P[k]; s.h = { t: 'pista', k }; s.sel = a; const o = [a, b].map(i => q.con[i]).filter(i => i !== undefined && !this.coppia(i)); s.m = `Guarda <b>${G(s.W[a])}</b> e <b>${G(s.W[b])}</b>: si legano, ma ${o.length ? `così ${conF(o.map(i => G(s.W[i])))} non ${o.length > 1 ? 'trovano' : 'trova'} compagnia` : 'è una falsa pista'}. Tocca ancora Aiuto per rimetterle.`; return; }
    const R = this.libere().filter(i => i !== q.z), g = i => R.filter(j => j !== i && this.lega(i, j)).length, B = R.map(i => [g(i), i]).sort((x, y) => x[0] - y[0]), i = B[0][1], l = this.lega(i, q.con[i]); s.h = { t: 'una', i };
    s.m = `<b>${G(s.W[i])}</b> ha ${B[0][0] === 1 ? 'una sola strada' : `${B[0][0]} strade, ma una sola giusta`}: ${{ s: 'un sinonimo', c: 'un contrario', a: 'un anagramma', l: 'una lettera da cambiare', o: 'un titolo', f: 'una coppia famosa', p: 'una parola composta' }[l.t]}. Ancora Aiuto per vedere quale.`;
  }
  a_passo(d) { const s = this.s; s.pg = Math.max(0, s.pg + (+d || 1)); if (s.pg > 4) { this.api.save('visto', 1); s.pagina = 'gioco'; s.pg = 0; } this.el.scrollTop = 0; this.suono('carta'); }
  a_regole() { const s = this.s; s.pagina = 'guida'; s.pg = 0; s.nu = 0; }
  a_resa() { const s = this.s, q = this.q_; if (!s.arr) { s.arr = 1; s.m = 'Vuoi vedere la soluzione? Tocca ancora «Mi arrendo».'; return; } s.fatte = s.P.filter(([a, b]) => q.con[a] === b).length; s.finito = 2; s.pagina = 'fine'; scorta.segna(ID, s.id); }
  a_esci() { const s = this.s, q = this.q_, n = q.x.c.length, c = scorta.conto(ID, SCHEMI.length), t = `${s.t / 60 | 0}:${String(s.t % 60 | 0).padStart(2, '0')}`, ok = s.finito === 1; this.score = ok ? Math.max(40, n * 40 - s.err * 10 - s.aiuti * 20) : s.fatte * 10; this.fine(ok ? s.aiuti < 1 && s.err < 4 ? 3 : s.aiuti < 4 && s.err < 10 ? 2 : 1 : 0, [['Tempo', t], ['Tentativi a vuoto', s.err], ['Aiuti', s.aiuti], ['Schemi mai risolti', `${c.nuove} su ${c.t}`]], ok ? 'Centro' : 'Soluzione vista'); }
  tempo(now) { const s = this.s; if (s.pagina === 'gioco') s.t += Math.min(.2, Math.max(0, now - (this.pr ?? now))); this.pr = now; }
  // ---- pagine
  html() { return CSS + this['p_' + this.s.pagina](); }
  lettera(w) { const n = w.length; return `font-size:${Math.max(14, Math.min(22, Math.floor((Math.min(innerWidth, 590) / (innerWidth > (innerHeight - (self.BASSO || 0)) && (innerHeight - (self.BASSO || 0)) < 560 ? 5.2 : 3) - 14) / (n * .46))))}px`; }
  p_gioco() {
    const s = this.s, R = this.libere(), n = this.q_.x.c.length, vis = s.sel >= 0 ? this.coppia(s.sel) : null, ult = s.nu ? s.P.at(-1) : null, mostra = vis || ult; let m = s.m;
    if (mostra && !s.h && (!m || ult && !m)) { const l = this.lega(...mostra); m = `<span class="be-ti" style="background:${COL[l.t]}">${l.T.n}</span><br>${l.tx}${vis ? ' «Annulla» la scioglie.' : ''}`; }
    if (!m) m = s.sel >= 0 ? `<b>${G(s.W[s.sel])}</b>: con quale va?` : s.P.length ? 'Tocca altre due parole legate.' : 'Tocca due parole che hanno un legame.';
    return `<div class="be-g"><div class="be-h"><b>${R.length} parole in gioco</b>${bt('Come si gioca', 'regole')}</div><div class="be-m">${bersaglio(s.P.length, n, 88, !!s.nu)}<p>${m}</p></div><div class="be-t">${s.W.map((w, i) => { const p = this.coppia(i), c = (s.sel === i || vis?.includes(i) ? ' q' : '') + (p ? ' v' : '') + (ult?.includes(i) ? ' ap' : '') + (s.no?.includes(i) ? ' no' : '') + (s.h && (s.h.i === i || s.h.j === i) ? ' a' : ''); return `<button class="be-c${c}" data-a="w" data-v="${i}" style="${this.lettera(w)}${p ? `;--k:${COL[this.lega(...p).t]}` : ''}">${esc(w)}</button>`; }).join('')}<svg class="be-l"></svg></div><div class="be-z">${bt('Aiuto', 'aiuto', '', { c: 'c' })}${bt('Annulla', 'annulla', '', { c: 'c' })}${s.aiuti > 2 ? bt('Mi arrendo', 'resa', '', { c: 'c' }) : bt('Da capo', 'ricomincia', '', { c: 'c' })}</div></div>`;
  }
  p_guida() {
    const s = this.s, k = s.pg; if (!k) return `<h2 style="padding-right:58px;min-height:44px">Come si gioca</h2><div class="be-p"><p>Le parole spariscono <b>a due a due</b>, quando hanno un legame. Ne resta una sola: il bersaglio. I legami sono questi.</p>${Object.entries(TIPI).map(([t, T]) => `<div class="be-r"><span><span class="be-ti" style="background:${COL[t]}">${T.n}</span><span class="be-w">${T.e[0]}</span><span class="be-w">${T.e[1]}</span></span><span>${T.d}</span></div>`).join('')}</div><div class="fondo giu"><div class="g2">${bt('Lo so già', 'passo', 9, { c: 'c' })}${bt('Un esempio', 'passo', 1, { c: 'y c' })}</div></div>`;
    const [on, via, tx] = ES[k]; return `<h2 style="padding-right:58px;min-height:44px">Un esempio</h2><div class="be-es">${ES[0].map((w, i) => `<div class="be-c${on.includes(i) ? k === 1 ? ' q' : ' a' : via.includes(i) ? ' v' : k === 4 ? ' q' : ''}" style="--k:#5fe0b0">${w}</div>`).join('')}</div><div class="be-p" style="min-height:150px"><p>${tx}</p></div><div class="fondo giu"><div class="g2">${bt('Indietro', 'passo', -1, { c: 'c' })}${bt(k === 4 ? 'Comincia' : 'Avanti', 'passo', 1, { c: 'y c' })}</div></div>`;
  }
  p_fine() {
    const s = this.s, q = this.q_, n = q.x.c.length, P = s.finito === 1 ? s.P : q.x.c.map(([a, b]) => [s.W.indexOf(a), s.W.indexOf(b)]), fp = []; for (let i = 0; i < s.W.length; i++) for (let j = i + 1; j < s.W.length; j++) if (q.con[i] !== j && this.lega(i, j)) fp.push([i, j]);
    const r = ([a, b]) => { const l = this.lega(a, b); return `<div class="be-r"><span><span class="be-w">${esc(s.W[a])}</span><span class="be-w">${esc(s.W[b])}</span><span class="be-ti" style="background:${COL[l.t]};margin:0">${l.T.n}</span></span><span>${l.tx}</span></div>`; };
    return `<h2 style="padding-right:58px;min-height:44px">${s.finito === 1 ? 'Centro!' : 'La soluzione'}</h2><div class="be-fi">${bersaglio(s.finito === 1 ? n : s.fatte, n, 210)}<b>${esc(s.W[q.z])}</b></div><div class="be-p"><h3>Le coppie</h3>${P.map(r).join('')}</div>${fp.length ? `<div class="be-p"><h3>Le false piste</h3><p>Questi legami esistono, ma non portano in fondo.</p>${fp.slice(0, 12).map(r).join('')}</div>` : ''}<div class="fondo giu">${bt('Continua', 'esci', '', { c: 'y c' })}</div>`;
  }
  ferme() {}
  // la linea che unisce le due parole appena appaiate
  dopo() { const s = this.s, g = this.el.querySelector('.be-l'); if (!g || !s.nu) return; const [a, b] = s.P.at(-1), T = this.el.querySelectorAll('.be-t .be-c'), c = e => [e.offsetLeft + e.offsetWidth / 2, e.offsetTop + e.offsetHeight / 2], A = c(T[a]), B = c(T[b]); g.innerHTML = `<path pathLength="1" stroke="${COL[this.lega(a, b).t]}" d="M${A}L${B}"/>`; }
  mossa() { const s = this.s, q = this.q_; if (s.pagina === 'guida') return ['passo', s.pg ? 1 : 1]; if (s.pagina === 'fine') return ['esci']; const k = s.P.findIndex(([a, b]) => q.con[a] !== b); if (k >= 0) return ['annulla', '']; if (s.sel >= 0 && !this.coppia(s.sel) && s.sel !== q.z) return ['w', q.con[s.sel]]; return ['w', this.libere().find(i => i !== q.z && i !== s.sel)]; }
}
