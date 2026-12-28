import { Sali, bt, esc, segue, quanto } from '../../js/sali.js';
import { scorta } from '../../js/scorta.js';
import { EPISODI, FATTI, SERIE, FINE, vale, genera, testo, quando, punteggio, premio, giudicaOrdine, GETTONI, anno, cl } from './logica.js';
import { grafico } from './grafico.js';
import { scena, epoca, cosa } from './disegni.js';
import { STILE } from './stile.js';
const ID = 'cheanno'; scorta.banca(ID, EPISODI);
const gett = (x, y, a, si = 1) => si ? `<circle cx="${x}" cy="${y}" r="${a}" fill="#b97f14"/><circle cx="${x - a * .05}" cy="${y - a * .08}" r="${a * .86}" fill="#ffd23f"/><circle cx="${x}" cy="${y}" r="${a * .5}" fill="#dca62f"/>` : `<circle cx="${x}" cy="${y}" r="${a - 1.4}" fill="rgba(0,0,0,.25)" stroke="rgba(255,240,200,.55)" stroke-width="1.6" stroke-dasharray="3 3"/>`;
const gettoni = (n, l = 20, tot = GETTONI) => `<svg viewBox="0 0 ${tot * 22} 22" width="${tot * l}" height="${l}" role="img" aria-label="${n} gettoni" style="flex:none">${Array.from({ length: tot }, (_, i) => gett(11 + i * 22, 11, 9.5, i < n)).join('')}</svg>`;
// la finestra chiusa: dietro ci sono gli indizi
const persiane = n => { const anta = x => `<rect x="${x}" y="14" width="62" height="96" fill="#2f6a55"/><rect x="${x + 5}" y="19" width="52" height="40" fill="#24513f"/><rect x="${x + 5}" y="64" width="52" height="40" fill="#24513f"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${x + 7}" y="${21 + i * 6.3 + (i > 5 ? 7.4 : 0)}" width="48" height="4" fill="#3f8168"/>`).join(''); return `<svg viewBox="0 0 340 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-200" y="-100" width="740" height="340" fill="#d9a878"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${(i * 97) % 350 - 10}" y="${(i * 41) % 130}" width="26" height="8" rx="1" fill="#c8946a" opacity=".6"/>`).join('')}<rect x="96" y="6" width="148" height="112" fill="#efe2c4"/>${anta(106)}${anta(172)}<rect x="166" y="58" width="8" height="12" rx="2" fill="#c9a24a"/><rect x="84" y="112" width="172" height="13" rx="2" fill="#f6ecd2"/><rect x="84" y="121" width="172" height="5" fill="#c8b48a"/>${Array.from({ length: GETTONI }, (_, i) => gett(128 + i * 28, 101, 11, i < n)).join('')}<path d="M44 74h24l-4 30H48Z" fill="#b5593a"/><path d="M56 76C38 66 36 52 46 46C52 34 66 36 66 48C78 54 74 70 56 76Z" fill="#5a9a4c"/><circle cx="50" cy="54" r="4.500" fill="#e0506a"/><circle cx="62" cy="50" r="4.500" fill="#e0506a"/><circle cx="60" cy="63" r="4.500" fill="#e0506a"/></svg>`; };
const freccia = (v, c = '#a8402a') => `<svg viewBox="0 0 90 56" width="84" height="52" aria-hidden="true"><path d="M4 34L14 28L22 36L32 26L40 30" fill="none" stroke="#a8402a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="${v > 0 ? 'M42 28L76 8M62 6L78 7L72 22' : v < 0 ? 'M42 32L76 50M72 36L78 51L62 52' : 'M42 30H80M69 20L81 30L69 40'}" fill="none" stroke="#1f7f6a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const strada = `<svg viewBox="0 0 30 24" width="26" height="21" aria-hidden="true"><path d="M2 22V8h8v14M20 22V5h8v17" fill="#f6d9a0"/><path d="M11 22L14 9h2l3 13z" fill="#c9c4b8"/><path d="M4 11h4M4 15h4M22 9h4M22 13h4" stroke="#7a5a3a" stroke-width="2"/></svg>`, foglio = f => `<svg viewBox="0 0 30 24" width="26" height="21" aria-hidden="true"><path d="M3 2h24v20H3z" fill="#fffaf0"/><path d="M6 6h18" stroke="#2a2018" stroke-width="2.600"/><path d="M6 11h8v8H6z" fill="${f ? '#e8ae2a' : '#8fb0c0'}"/><path d="M17 12h7M17 15.500h7M17 19h5" stroke="#9a8a70" stroke-width="1.800"/>${f ? '<path d="M10 11.600l1.200 2.500 2.600.300-1.900 1.800.500 2.600-2.400-1.300z" fill="#fff"/>' : ''}</svg>`, orologio = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="2" y="4" width="20" height="18" rx="3" fill="#fffaf0"/><rect x="2" y="4" width="20" height="6" rx="3" fill="#d8502f"/><path d="M6 14h4M13 14h4M6 18h4" stroke="#9a8a70" stroke-width="2.400"/></svg>`;
// una regola alla volta, la prima volta che serve
const REGOLE = {
  anno: { t: 'Che anno era?', p: 'Il grafico è vero, ma mancano gli anni. Trascina la linea del tempo fino all’anno del punto rosso.', q: 'Un po’ di scarto è permesso: all’inizio tanto, poi sempre meno.', d: () => grafico({ s: 'fumetto', a: 1961, b: 1985, w: 300, h: 150, seg: 1974.65 }).svg },
  indizi: { t: 'Le finestre', p: 'Dietro ogni finestra c’è un indizio: la strada di quel momento, o un avvenimento vicino.', q: 'Ogni finestra aperta costa un gettone.', d: () => epoca(1955) },
  ordine: { t: 'Dal più vecchio al più nuovo', p: 'Tocca gli avvenimenti in ordine, cominciando da quello successo per primo.', d: () => `<div style="display:flex;gap:6px">${['biplano', 'luna', 'telefonino'].map(k => `<div style="flex:1;border-radius:8px;overflow:hidden">${scena(k)}</div>`).join('')}</div>` },
  due: { t: 'Quale grafico?', p: 'Un avvenimento e più grafici della stessa cosa, presi in momenti diversi. Uno solo è quello giusto: guarda il punto rosso.', d: () => `<div style="display:grid;gap:6px">${[[1990.79, 'petrolio'], [1998.95, 'petrolio']].map(([x, s]) => grafico({ s, a: x - 4, b: x + 5, w: 300, h: 84, seg: x, mini: 1 }).svg).join('')}</div>` },
  punto: { t: 'In che punto?', p: 'Qui l’avvenimento si vede già. Bisogna trovare quando è successo: tocca il punto giusto sulla linea.', q: 'Spesso è proprio lui che ha mosso il grafico.', d: () => grafico({ s: 'petrolio', a: 1996, b: 2013, w: 300, h: 150, seg: 2008.54, mini: 1 }).svg },
  dopo: { t: 'E poi?', p: 'Il grafico si ferma a metà. Che cosa è successo dopo: è salito, è rimasto lì, o è sceso?', q: 'Quello che è successo prima non basta per saperlo: conta la storia.', d: () => grafico({ s: 'borsa', a: 1921, b: 1932, w: 300, h: 150, ferma: 1926 }).svg },
};
export default class extends Sali {
  get via() { return 1; } get quante() { return 10; }
  get slancio() { return [2, 3, 4, 5]; }
  chiaveL() { return 'salita:misto'; }
  abbellisci() { }
  prova(l) {
    const V = this.api.load('regole') || {}, ult = this.s.C.at(-1)?.k || '', c = genera(this.r, l, new Set(scorta.viste(ID)), ult), A = [], serve = !V[c.k] ? c.k : c.k === 'anno' && !V.indizi ? 'indizi' : '';
    if (serve) { V[serve] = 1; this.api.save('regole', V); A.push({ k: 'avv', r: serve }); } if (c.e !== undefined) scorta.segna(ID, c.e); return [...A, c];
  }
  get w() { return Math.min(560, Math.max(300, this.W - 28)); }
  get basso() { return this.H < 700; }
  html() { this.GG = []; const c = this.c, s = this.s; return c ? STILE + this.testa() + (s.esito ? this.dopoRisposta(c, s.esito) : this['pag_' + c.k](c)) : ''; }
  mossa() { const c = this.c, s = this.s; if (!c) return ['nulla']; if (c.k === 'avv' || s.esito) return ['ok']; return this['bot_' + c.k](c); }
  fine(n, R, t) { return super.fine(n, [...R, ['Gettoni', `${this.s.oro || 0} su ${this.s.G.length * GETTONI}`]], t); }
  // ---------- una regola nuova
  pag_avv(c) { const R = REGOLE[c.r]; return `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:16px"><div style="border-radius:14px;overflow:hidden;box-shadow:0 7px 18px rgba(0,0,0,.4)${c.r === 'ordine' ? ';background:none;box-shadow:none' : ''}">${R.d().replace(/(<svg viewBox="[^"]+") width="300" height="\d+"/g, '$1 style="display:block;width:100%;height:auto"')}</div><h2 style="text-align:center;margin:0">${esc(R.t)}</h2><p style="margin:0;font-size:18px;text-align:center">${esc(R.p)}</p>${R.q ? `<p class="dim" style="margin:0;font-size:16px;text-align:center">${esc(R.q)}</p>` : ''}</div><div class="cha-u">${bt(c.r === 'anno' ? 'Si comincia' : 'Ho capito', 'ok', '', { c: 'm' })}</div>`; }
  // ---------- pezzi comuni
  carta(k, o, extra = '') { const S = SERIE[k]; return `<div class="cha-g"><button class="cha-n" data-a="info" aria-label="${esc(S.n)}: che cosa vuol dire">${cosa(k, 36)}<span>${esc(S.n)}</span><i>?</i></button>${grafico({ s: k, w: this.w, ...o }).svg}${extra}${this.s.info ? `<button class="cha-c" data-a="info" style="text-align:left">${esc(S.che)}</button>` : ''}</div>`; }
  a_info() { this.s.info = !this.s.info; }
  get resta() { return GETTONI - (this.s.ap || []).length; }
  a_vedi(i) { const s = this.s; if (s.esito) return; s.ap ||= []; i = +i; if (!s.ap.includes(i)) { s.ap.push(i); this.suono('carta'); } s.vi = i; }
  // indizi: [icona, nome, disegno]
  palco(c, y) {
    const s = this.s, v = s.vi, ap = s.ap || [], N = [[strada, 'La strada'], [foglio(0), 'Un fatto'], [foglio(1), 'Un fatto noto']], f = v > 0 ? FATTI[c.F[v - 1]] : null;
    return `<div class="cha-s">${v === undefined ? persiane(this.resta) : v === 0 ? epoca(y) + '<p>Così era una strada in quegli anni.</p>' : `<div class="cha-f"><div class="cha-i">${scena(f.d)}</div><span><b>${quando(f, y)}</b>${esc(f.t)}</span></div>`}</div>
    <div class="cha-h" style="grid-template-columns:repeat(3,1fr)">${N.map(([ic, t], i) => `<button data-a="vedi" data-v="${i}" class="${ap.includes(i) ? 'v' : ''} ${v === i ? 'o' : ''}">${ic}<span>${t}</span></button>`).join('')}</div>`;
  }
  uno(t) { const ap = this.s.ap?.length; return `<div class="cha-h" style="grid-template-columns:auto 1fr;align-items:center">${gettoni(this.resta)}${ap ? '<span></span>' : `<button data-a="vedi" data-v="0">${orologio}<span>${t}</span></button>`}</div>`; }
  fatto(i, y) { const f = FATTI[i]; return `<div class="cha-x"><div class="cha-i">${scena(f.d)}</div><span>${esc(f.t)}${y ? `<br><b style="color:#a8472a">${f.a}</b>` : ''}</span></div>`; }
  // ---------- in che anno siamo?
  pag_anno(c) {
    const s = this.s, e = EPISODI[c.e], [a, b] = c.R, w = this.w, X = y => 12 + (y - a) / (b - a) * (w - 24), y = s.y ?? Math.round((a + b) / 2), q = b - a > 80 ? 20 : 10, D = []; for (let d = Math.ceil(a / 10) * 10; d <= b; d += q) D.push([d, Math.min(d + q, b + 1)]); if (a % 10) D.unshift([a, D[0][0]]);
    return `${this.carta(e.s, { a: e.a, b: e.b, h: this.basso ? 148 : 190, seg: e.x, val: 1 })}${this.palco(c, c.y)}
    <div class="cha-t" id="chat">${D.map(([p, z]) => `<button data-a="anno" data-v="${Math.floor((p + z) / 2)}" aria-label="Anni dal ${p}" style="left:${X(p) / w * 100}%;width:${(X(z) - X(p)) / w * 100}%"></button>`).join('')}${D.filter(([p, z], i) => i || p % 10 === 0).map(([p]) => `<span style="left:${X(p) / w * 100}%">${p}</span>`).join('')}<div class="cha-m" style="left:${X(y) / w * 100}%"><b>${s.y ?? '?'}</b></div></div>
    <div class="cha-b">${bt('−', 'sposta', -1, { s: 'font-size:26px', off: s.y === undefined })}${bt(s.y === undefined ? 'Trascina la linea' : `È il ${s.y}`, 'dico', '', { c: 'm', off: s.y === undefined })}${bt('+', 'sposta', 1, { s: 'font-size:26px', off: s.y === undefined })}</div>`;
  }
  a_anno(y) { const s = this.s, c = this.c; if (s.esito || c.k !== 'anno') return; s.y = cl(+y, ...c.R); s.info = 0; this.suono('carta'); }
  a_sposta(d) { const s = this.s; if (s.esito || s.y === undefined) return; s.y = cl(s.y + +d, ...this.c.R); }
  a_dico() { const s = this.s, c = this.c; if (s.esito || s.y === undefined) return; this.esita(punteggio(c, s.y), { y: s.y }); }
  bot_anno(c) { const s = this.s; if ((s.ap || []).length < 1) return ['vedi', 0]; const y = this.bb?.i === s.i ? this.bb.y : (this.bb = { i: s.i, y: cl(c.y + Math.round((Math.random() - .5) * 2.4 * c.tol), ...c.R) }).y; if (s.y === undefined || Math.abs(s.y - y) > 12) { const q = c.R[1] - c.R[0] > 80 ? 20 : 10, p = Math.floor(y / q) * q; return ['anno', Math.min(c.R[1] - 1, Math.floor((p + Math.min(p + q, c.R[1] + 1)) / 2))]; } return s.y === y ? ['dico'] : ['sposta', s.y < y ? 1 : -1]; }
  // ---------- mettere in ordine
  pag_ordine(c) { const s = this.s, O = s.O || []; return `<h3 style="margin:0;text-transform:none;text-align:center">Che cosa è successo prima?</h3><div class="cha-l big${c.L.length > 4 ? ' p5' : ''}">${c.L.map(i => { const f = FATTI[i], k = O.indexOf(i); return `<button data-a="ord" data-v="${i}" class="${k < 0 ? '' : 'v'}"${this.basso ? '' : ` style="min-height:${Math.min(124, Math.floor((this.H - 290) / c.L.length))}px"`}><div class="cha-i">${scena(f.d)}</div><span>${esc(f.t)}${s.ap && i === c.ok[c.ok.length >> 1] ? ` <b>${f.a}</b>` : ''}</span><em>${k < 0 ? '' : k + 1}</em></button>`; }).join('')}</div>${this.uno('L’anno di uno')}<div class="cha-u">${bt('L’ordine è questo', 'ordina', '', { c: 'm', off: O.length < c.L.length })}</div>`; }
  a_ord(i) { const s = this.s, O = s.O ||= []; if (s.esito || this.c.k !== 'ordine') return; i = +i; const k = O.indexOf(i); if (k < 0) O.push(i); else O.splice(k); this.suono('carta'); }
  a_ordina() { const s = this.s, c = this.c; if (s.esito || (s.O || []).length < c.L.length) return; this.esita(giudicaOrdine(c, s.O), { O: s.O }); }
  bot_ordine(c) { const O = this.s.O || []; return O.length < c.ok.length ? ['ord', Math.random() < .9 ? c.ok.find(i => !O.includes(i)) : c.L.find(i => !O.includes(i))] : ['ordina']; }
  // ---------- quale grafico?
  pag_due(c) { const s = this.s, e = EPISODI[c.e], n = c.O.length, S = SERIE[e.s], w = n > 2 ? (this.w - 9) / 2 - 8 : this.w - 8, h = n > 2 ? (this.basso ? 122 : 160) : this.basso ? 138 : 175; return `${this.fatto(c.f, s.ap)}<div class="cha-g" style="flex:none"><button class="cha-n" data-a="info" style="padding-bottom:3px">${cosa(e.s, 36)}<span><span style="font-size:15px;font-weight:600;display:block">${esc(S.n)}</span>Quale grafico è di quel momento?</span><i>?</i></button>${s.info ? `<p style="margin:0;padding:4px 12px 10px;font-size:16px">${esc(S.che)}</p>` : ''}</div><div class="cha-o" style="${n > 2 ? 'grid-template-columns:1fr 1fr' : ''}">${c.O.map((i, j) => { const x = EPISODI[i].x; return `<button data-a="quale" data-v="${j}" aria-label="Grafico ${j + 1}"${n === 3 && j === 2 ? ' style="grid-column:1/-1;width:calc(50% - 5px);justify-self:center"' : ''}>${grafico({ s: e.s, a: x - c.q, b: x - c.q + c.W, w, h, seg: x, val: 1 }).svg}</button>`; }).join('')}</div>${this.uno('Quando è successo?')}`; }
  a_quale(j) { const c = this.c; if (this.s.esito || c.k !== 'due') return; this.esita(+j === c.ok ? 1 : 0, { j: +j }); }
  bot_due(c) { return ['quale', Math.random() < .8 ? c.ok : 0]; }
  // ---------- in che punto?
  pag_punto(c) { const e = EPISODI[c.e], s = this.s, h = cl(this.H - 404, 230, 360), o = { a: c.a, b: c.b, h, val: 1, anni: c.date || s.ap }, G = grafico({ s: e.s, w: this.w, ...o }); return `${this.fatto(c.f, c.date && s.ap)}<h3 style="margin:0;text-transform:none;text-align:center">In che punto è successo?</h3>${this.carta(e.s, o, c.D.map((x, i) => `<button class="cha-d" data-a="tocca" data-v="${i}" aria-label="Punto ${i + 1}" style="left:${G.X(x) / this.w * 100}%;top:calc(44px + (100% - 44px)*${G.Y(x) / h})"><b>${i + 1}</b></button>`).join(''))}<div style="flex:1"></div>${this.uno(c.date ? 'L’anno del fatto' : 'Gli anni sul grafico')}`; }
  a_tocca(j) { const c = this.c; if (this.s.esito || c.k !== 'punto') return; this.esita(+j === c.ok ? 1 : 0, { j: +j }); }
  bot_punto(c) { return ['tocca', Math.random() < .8 ? c.ok : 0]; }
  // ---------- e poi?
  pag_dopo(c) { const e = EPISODI[c.e]; return `${this.carta(e.s, { a: e.a, b: c.d[1], h: this.basso ? 160 : 210, ferma: c.d[0], val: 1 })}${this.palco(c, anno(c.d[0]))}<div class="cha-p">${[[1, 'Sale'], [0, 'Resta lì'], [-1, 'Scende']].map(([v, t]) => `<button data-a="poi" data-v="${v}">${freccia(v)}${t}</button>`).join('')}</div>`; }
  a_poi(v) { const c = this.c; if (this.s.esito || c.k !== 'dopo') return; this.esita(+v === c.ok ? 1 : 0, { j: +v }); }
  bot_dopo(c) { return ['poi', Math.random() < .8 ? c.ok : 0]; }
  // ---------- com'è andata
  esita(v, x) { const s = this.s, h = (s.ap || []).length; s.info = 0; s.esito = { ...x, v, ok: v > .7, h, g: premio(v, h) }; s.oro = (s.oro || 0) + s.esito.g; this.voto(v); }
  // con troppi indizi si resta dove si è: sale chi ci arriva ragionando
  voto(v) { const s = this.s, p = s.l, h = s.esito?.h || 0, c = this.c; super.voto(v); const lim = c.k === 'anno' || c.k === 'dopo' ? p < 12 ? 9 : p < 30 ? 2 : p < 48 ? 1 : 0 : p < 20 ? 9 : 0; if (s.au && v > .7 && h > lim) { s.l = p; s.d = 0; s.fila = 0; const k = this.chiaveL(), q = this.api.load(k) || {}; this.api.save(k, { ...q, l: p }); } }
  riga(e, t, sotto, y) { return `<div class="cha-e">${epoca(y)}<div><span><strong>${t}</strong><span>${sotto}</span></span>${e.g ? gettoni(e.g, 24, e.g) : ''}</div></div>`; }
  elenco(F, h = 62, vero) { return `<div class="cha-l${F.length > 4 ? ' p5' : ''}">${F.map((i, k) => { const f = FATTI[i]; return `<div class="cha-z" style="min-height:${h}px;animation-delay:${(.9 + k * .45).toFixed(2)}s"><div class="cha-i">${scena(f.d)}</div><span${vero ? ` style="color:${vero(i, k) ? '#1f6a4a' : '#2a2018'}"` : ''}><b>${f.a}</b> ${esc(f.t)}</span></div>`; }).join('')}</div>`; }
  avanti_(t, ok) { return `<div class="cha-u">${segue('ok', (q => q && q + 2.5)(quanto(ok, t)))}</div>`; }
  dopoRisposta(c, r) {
    const bene = r.v > .7 ? 'Giusto!' : r.v > .4 ? 'Quasi!' : 'No.', w = this.w;
    if (c.k === 'ordine') {
      const Y = c.ok.map(i => FATTI[i].x), m = (Y[0] + Y.at(-1)) / 2, L = Math.max(24, (Y.at(-1) - Y[0]) * 1.3), b = Math.min(FINE, m + L / 2), a = Math.max(1871.1, b - L), k = a > 1960 ? 'spesa' : a > 1901 ? 'nati' : 'borsa';
      return `${this.riga(r, bene, r.v > .7 ? 'L’ordine era questo' : r.v > .4 ? 'Solo due erano scambiati' : 'L’ordine era un altro', c.ok.length ? FATTI[c.ok.at(-1)].a : 2000)}${this.carta(k, { a, b, h: this.basso ? c.ok.length > 4 ? 142 : 168 : 230, anni: 1, F: c.ok })}${this.elenco(c.ok, c.ok.length > 4 ? this.basso ? 41 : 50 : 60, (i, j) => r.O[j] === i)}${this.avanti_(c.ok.map(i => FATTI[i].t).join(' ').slice(0, 170), r.ok)}`;
    }
    const e = EPISODI[c.e], S = SERIE[e.s], t = testo(e), y = c.k === 'dopo' ? anno(c.d[0]) : anno(e.x), F = [...new Set([...(e.f0 != null ? [e.f0] : []), ...(c.F || []).slice().reverse()])].filter(i => c.k !== 'dopo' || FATTI[i].x < c.d[1] + 3).slice(0, 3);
    let g, su, a0, b0; const largo = (a, b) => { const q = (b - a) * .45, z = Math.min(FINE, S.a, b + q); return [Math.max(S.da, a - q), z]; };
    if (c.k === 'anno') { [a0, b0] = largo(e.a, e.b); g = { a: a0, b: b0, dentro: [e.a, e.b], seg: e.x }; su = r.y === c.y ? 'Proprio quell’anno' : `Hai detto ${r.y}: ${Math.abs(r.y - c.y)} ${Math.abs(r.y - c.y) === 1 ? 'anno' : 'anni'} di differenza`; }
    else if (c.k === 'due') { const i = EPISODI[c.O[r.j]]; [a0, b0] = largo(e.x - c.q, e.x - c.q + c.W); g = { a: a0, b: b0, dentro: [e.x - c.q, e.x - c.q + c.W], seg: e.x }; su = r.ok ? 'Il grafico era quello' : `Il tuo grafico era del ${anno(i.x)}`; }
    else if (c.k === 'punto') { g = { a: c.a, b: c.b, seg: c.D[c.ok] }; su = r.ok ? 'Il punto era quello' : `Il tuo punto era nel ${anno(c.D[r.j])}`; }
    else { g = { a: e.a, b: c.d[1], ferma: c.d[0], poi: c.d }; su = `Poi ${{ 1: 'è salito', 0: 'è rimasto lì', '-1': 'è sceso' }[c.ok]}${r.ok ? '' : `, non ${{ 1: 'salito', 0: 'rimasto lì', '-1': 'sceso' }[r.j]}`}`; }
    const FF = F.filter(i => FATTI[i].x > g.a && FATTI[i].x < g.b), chiusi = FF.slice(0, this.basso ? 1 : 3);
    return `${this.riga(r, c.k === 'anno' ? `Era il ${y}` : r.ok ? `Giusto: ${y}` : `Era il ${y}`, su, y)}${this.carta(e.s, { h: this.basso ? 186 : 240, anni: 1, F: FF, vivo: [e.f0], ...g })}<div class="cha-k cha-z" style="animation-delay:.5s">${cosa(e.s, 44)}<span>${esc(t)}</span></div>${this.elenco(chiusi, 58)}${this.avanti_(t, r.ok)}`;
  }
  a_ok() { const s = this.s; delete s.y; delete s.ap; delete s.vi; delete s.O; delete s.info; super.a_ok(); }
  // ---------- la linea del tempo si trascina
  dopo() {
    super.dopo(); const T = this.el.querySelector?.('#chat'), c = this.c; if (!T || c?.k !== 'anno' || this.s.esito) return; const m = T.querySelector('.cha-m'), b = m.querySelector('b'), [a, z] = c.R;
    T.onpointerdown = e => {
      if (e.button) return; e.preventDefault(); e.stopPropagation(); this._dita.add(e.pointerId); try { T.setPointerCapture(e.pointerId); } catch { } const Q = T.getBoundingClientRect(), k = Q.width / this.w, su = p => { const y = cl(Math.round(a + ((p.clientX - Q.left) / k - 12) / (this.w - 24) * (z - a)), a, z); m.style.left = (12 + (y - a) / (z - a) * (this.w - 24)) / this.w * 100 + '%'; b.textContent = y; return y; }; let y = su(e);
      T.onpointermove = p => { y = su(p); }; const fine = u => { T.onpointermove = T.onpointerup = T.onpointercancel = null; this.zitto = Date.now(); if (u) this.fai('anno', y); else this.disegna(); }; T.onpointerup = () => fine(1); T.onpointercancel = () => fine(0);
    };
    // il dito ha già scelto l'anno: il tocco sul decennio sotto non deve cambiarlo
    T.addEventListener('click', e => { if (e.isTrusted && e.detail && Date.now() - (this.zitto || 0) < 600) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
}
