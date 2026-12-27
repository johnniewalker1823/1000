// La partita, senza disegno: legge i testi, tiene i giorni, il tempo, gli strumenti. Si prova con node (prova.mjs).
import * as K from './casa.js';
import t1 from './testi1.js'; import t2 from './testi2.js'; import t3 from './testi3.js';
export { K };
export const GENTE = { bice: 'Bice', nonna: 'Nonna Carla', ottavio: 'Ottavio', marina: 'Marina Corsi', maestra: 'La maestra', haddad: 'Haddad', tecnico: 'Il tecnico', dila: 'Dal muro' };
// ---- le frasi che la casa impara: z = zittire, a = ascoltare
export const FRASI = { noniente: ['z', 'Dormi, che domani c’è scuola.'], basta: ['z', 'Adesso basta, Bice.'], grande: ['z', 'Sei grande per queste cose.'], dopo: ['z', 'Dopo, Bice. Adesso no.'], fantasia: ['z', 'Te lo sei immaginato.'], muro: ['z', 'Di là non c’è nessuno.'], buonanotte: ['a', 'Buonanotte, Bice.'], racconta: ['a', 'Raccontami.'], quisono: ['a', 'Sono qui.'], cosadice: ['a', 'E lui che cosa dice?'], posto: ['a', 'Fammi un po’ di posto.'], insieme: ['a', 'Andiamo a vedere insieme.'] };
// ---- quello che resta scritto nel quaderno. Le regole hanno il segno §
export const APPUNTI = {
  quattro: 'Ottavio, nell’autunno del 1971, una sera contò quattro finestre accese al primo piano. Ce ne sono tre.', eco: 'Due colpi miei, tre di risposta: non è un’eco.', gradini: 'Di notte la scala aveva un gradino in più. Al mattino no.', marina: 'Marina Corsi, sette anni, sparì per due giorni nel 1971. Poi era in camera sua, che disegnava. «Di là», disse.',
  libero: 'Bice dice che lui chiama «libere» le stanze dove la sera non parla nessuno.', riga: 'Una riga di luce esce da sotto il muro in fondo alla camera di Bice. Non c’è fessura.', gas: 'Niente gas: il tecnico ha controllato ogni stanza.', giornale: 'Fantini, 1936: una stanza piccola di sopra, un metro e ottanta. Finestra murata, porta chiusa, mai usata. «Una stanza può aspettare.»', asse: 'La pianta vera sta sotto l’asse corta dello studio: «un metro e dieci dal muro che non si muove».',
  murata: 'Dietro l’armadio di Bice c’è il bordo di una finestra murata. Il resto è oltre il muro.', dis71: 'Il disegno di Marina Corsi, 1971: lo stesso rettangolo con le gambe e le mani aperte.', chiude: 'La sua porta si chiude da sola, e da dentro non si apre.', sedia: 'Fantini faceva mangiare la famiglia in ogni stanza che finiva. In questa casa gli avanzò una sedia.', porta: 'Di notte, in fondo alla camera di Bice, c’è una porta.', tempo: 'Dentro sono bastati sei disegni. Fuori era passata più di un’ora e mezza.',
  tiene: 'Marina: mai entrare senza qualcuno che tiene la porta da fuori.', mano: 'Il muro si muove piano, come un fianco che respira. Se gli si dice «piano», rallenta.', torna: 'Bice: «Non cresce. Torna».', serve: 'Bice: gli serve che uno apra la finestra, che ci lasci le scarpe e che nessuno chiuda la porta quando va via.', pianta36: 'Pianta del 1936, primo piano: 3,60 · 2,30 · 3,00 · 1,80.', mazzetta: 'Ho la mazzetta e lo scalpello di Ottavio.', a_tiene: '%A terrà la porta.', m_tiene: 'Marina viene stasera, con una sedia.', o_tiene: 'Ottavio verrà quando vedrà quattro luci.',
  r1: '§Non aggiunge niente: sposta. Fuori la casa è sempre 11,80. Quello che manca alle stanze del primo piano sta tutto in un posto solo.', r2: '§Prende dalle stanze dove la sera nessuno parla. Dove si parla, un po’ restituisce.', r3: '§Muove solo ciò che è casa: muri, finestre, ganci, gradini. Sedie, giochi e scatole le spostiamo noi.', r4: '§Dice solo parole già dette in questa casa. Le mie, soprattutto.', r5: '§La porta si apre solo da fuori. Finché è chiusa, dentro il tempo non passa: dieci minuti lì, due giorni qui.', r6: '§Non ruba: torna. Le misure scendono verso quelle del 1936. È la stanza di là.'
};
// ---- cose da fare di giorno. m = minuti
export const AZIONI = [
  { id: 'armadio', n: 'Monta l’armadio con %A', m: 0, i: 'casa', g: [1, 1], se: 'misbice & !armadio' },
  { id: 'togliarmadio', n: 'Sposta l’armadio di Bice', m: 30, i: 'casa', g: [6, 6] },
  { id: 'haddad', n: 'Fai lavorare Haddad', m: 60, i: 'casa', g: [10, 10], se: 'p_mura' },
  { id: 'b', n: 'Stai con Bice', m: 20, i: 'bice', g: [1, 10], ogni: 1 },
  { id: 'a', n: 'Parla con %A', m: 20, i: 'altro', g: [1, 9], ogni: 1 },
  { id: 'mostra', n: 'Mostra il quaderno a %A', m: 20, i: 'altro', g: [2, 10], se: 'daMostrare>=1', piu: 1 },
  { id: 'tieni', n: 'Chiedi a %A di tenere la porta', m: 10, i: 'altro', g: [10, 10], se: '!murato & !p_sere' },
  { id: 'giornale', n: 'Guarda dietro il lavatoio', m: 30, i: 'cerca', g: [5, 10], se: '!giornale' },
  { id: 'asse', n: 'Cerca l’asse corta nello studio', m: 20, i: 'cerca', g: [5, 10], se: 'giornale & !pianta36', piu: 1 },
  { id: 'b.regola', n: 'Gioca a indovinare con Bice', m: 20, i: 'bice', g: [5, 10], se: '!r2', ogni: 1, br: 'b.regola' },
  { id: 'marina', n: 'Telefona a Marina Corsi', m: 20, i: 'telefono', g: [7, 10], se: 'marina & !marinasa' },
  { id: 'o', n: 'Vai alla rete da Ottavio', m: 20, i: 'ottavio', g: [2, 9], ogni: 1 },
  { id: 'maestra', n: 'Telefona alla maestra', m: 20, i: 'telefono', g: [4, 4] },
  { id: 'n.g3', n: 'Telefona alla nonna', m: 10, i: 'telefono', g: [3, 4] },
  { id: 'chiamarina', n: 'Chiama Marina per stasera', m: 10, i: 'telefono', g: [10, 10], se: 'marinaviene & !murato & !p_sere' },
  { id: 'chiediottavio', n: 'Chiedi a Ottavio di venire stasera', m: 10, i: 'ottavio', g: [10, 10], se: 'ottavioqui & !murato & !p_sere' },
  { id: 'mazzetta', n: 'Fatti prestare la mazzetta', m: 10, i: 'ottavio', g: [10, 10], se: 'p_apri & !mazzetta' }
];
const EXTRA = `
## mazzetta
@fuori chi:io@fuori chi:ottavio@fuori
Ottavio ha già in mano la mazzetta e lo scalpello, avvolti in un sacco di tela.
ottavio(calmo): Le finestre murate le hanno chiuse da fuori. Da dentro vengono via meglio. {+mazzetta app:mazzetta}
## mostra.bene
@studio chi:io@studio chi:altro@studio
[crede<25] altro(pensa): Questo l’hai misurato due volte?
[crede<25] io: Due volte. Una prima e una dopo.
[crede<25] altro(calmo): Va bene. Non dico che ci credo. Dico che non so spiegarlo.
[crede>=25 & crede<50] {Davide|Marta} confronta le date con il dito e a un certo punto smette di appoggiarsi allo schienale.
[crede>=25 & crede<50] altro(paura): Mentre dormivamo.
[crede>=50] altro(calmo): Non serve che me lo dimostri più. Però fallo lo stesso. Mi piace vedere che resta scritto.
## mostra.male
@studio chi:io@studio chi:altro@studio
altro(pensa): Qui dici che è cambiato, e la misura è la stessa di prima.
io: Mi è sembrato.
altro(triste): Ecco. È questo che mi spaventa. Non la casa.
`;
// ---- lettura dei testi
const EFF = /^([+-][a-z0-9_]+|(fid|cop|crede|sonno|tempo)[+-]\d+|(foglio|suono|chi|luce|sera|app|detto|fine|vai):\S+|tutto)$/;
const conCoda = r => { const o = {}; for (let giri = 0; giri < 2; giri++) { let m = /\s*\[([^\]]+)\]\s*$/.exec(r); if (m) { o.se = m[1]; r = r.slice(0, m.index); } m = /\s*\{([^{}|]*)\}\s*$/.exec(r); if (m) { o.e = m[1].trim(); r = r.slice(0, m.index); } } return [r.trim(), o]; };
export function leggi(...T) {
  const B = {}; let b, op, sc; for (const t of T) for (const riga of t.split('\n')) {
    let s = riga.trim(); if (!s) continue; if (s.startsWith('## ')) { const id = s.slice(3).trim(); if (B[id]) throw Error('doppio ' + id); b = B[id] = []; b.id = id; op = sc = null; continue; }
    if (s === '---') { op = sc = null; continue; }
    if (s[0] === '>') { const [t, o] = conCoda(s.slice(1).trim()); if (!sc) { sc = { k: 'scelte', v: [] }; b.push(sc); } op = { t, ...o, l: [] }; sc.v.push(op); continue; }
    const L = op ? op.l : b, x = {}; let m = /^\[([^\]]+)\]\s*/.exec(s); if (m) { x.se = m[1]; s = s.slice(m[0].length); }
    if (s.startsWith('=> ')) { const [t, o] = conCoda(s.slice(3)); L.push({ k: 'vai', b: t, ...x, ...(o.se ? { se: o.se } : {}) }); continue; }
    if (s[0] === '*') { const [c, v] = s.slice(1).split(/\s+/); L.push({ k: 'fa', c, v, ...x }); continue; }
    if (s[0] === '@') { const [v, ...e] = s.slice(1).split(/\s+/); L.push({ k: 'e', e: ['vai:' + v, ...e].join(' '), ...x }); continue; }
    if (/^\{[^{}|]+\}$/.test(s)) { L.push({ k: 'e', e: s.slice(1, -1), ...x }); continue; }
    if (s.split(/\s+/).every(q => EFF.test(q))) { L.push({ k: 'e', e: s, ...x }); continue; }
    const [t, o] = conCoda(s); m = /^([a-z]+)(?:\(([a-z]+)\))?:\s*(.*)$/.exec(t); L.push(m ? { k: 'l', p: m[1], ...(m[2] ? { x: m[2] } : {}), t: m[3], ...x, ...(o.e ? { e: o.e } : {}) } : { k: 'l', t, ...x, ...(o.e ? { e: o.e } : {}) });
  } return B;
}
export const B = leggi(t1, t2, t3, EXTRA);
export const GIORNI = ['', 'Sabato 3', 'Domenica 4', 'Lunedì 5', 'Martedì 6', 'Mercoledì 7', 'Giovedì 8', 'Venerdì 9', 'Sabato 10', 'Domenica 11', 'Lunedì 12'];
export const FINALI = { stanza: ['La stanza di là', 3], sere: ['Una sera per stanza', 2], murata: ['Murata', 1], altrove: ['Altrove', 1], disegno: ['Il tempo di un disegno', 1], luce: ['La luce accesa', 0] };
const lim = x => Math.max(0, Math.min(100, x));
export class Partita {
  constructor(s, o = {}) {
    if (s) { this.s = s; return; } const seme = o.seme ?? Math.floor(Math.random() * 2e9), noto = {}; for (const k in K.STANZE) noto[k] = K.STANZE[k].w;
    this.s = { v: 1, io: o.io || 'marta', lv: o.lv || 'medio', g: 1, fase: 'scena', C: K.nuovaCasa(seme), noto, mis: [], foto: [], gesso: [], fogli: [], f: {}, n: { fid: 50, cop: 55, crede: 0, sonno: 0 }, tempo: 0, dove: 'ingresso', luce: 'giorno', chi: {}, detto: [], trovati: [], errori: 0, app: [], serate: {}, fatte: {}, coda: [], ora: null, scelte: null, vis: 'casa', viste: 0 };
    this.vai('g1.mattina'); this.avanti();
  }
  // ---- parole
  get maschio() { return this.s.io === 'marta'; } get altro() { return this.maschio ? 'Davide' : 'Marta'; }
  frase(i) { const s = this.s, D = s.detto, z = D.filter(k => FRASI[k][0] === 'z'), a = D.filter(k => FRASI[k][0] === 'a'), piu = z.length > a.length ? [z, a] : [a, z], k = i === 1 ? piu[0].at(-1) : piu[0].filter(x => x !== piu[0].at(-1)).at(-1) || piu[1].at(-1); return k ? FRASI[k][1] : i === 1 ? 'Buonanotte. Anche a te.' : 'Mancano due pezzi.'; }
  testo(t) { return t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, a, b) => this.maschio ? a : b).replace(/%A/g, this.altro).replace(/%I/g, this.maschio ? 'Marta' : 'Davide').replace(/%m/g, this.maschio ? 'mamma' : 'papà').replace(/%p/g, this.maschio ? 'papà' : 'mamma').replace(/%F([12])/g, (_, i) => this.frase(+i)); }
  nome(p) { return p === 'io' ? 'Tu' : p === 'altro' ? this.altro : GENTE[p] || p; }
  // ---- condizioni: a & b | c
  val(k) { const s = this.s; if (k in s.n) return s.n[k]; if (K.STANZE[k] && k !== 'studio') return s.C.w[k]; if (k === 'g') return s.g; if (k === 'manca') return K.manca(s.C); if (k === 'trovati') return s.trovati.length; if (k === 'daMostrare') return s.trovati.filter(x => !x.detto).length + (s.errori > (s.erroriDetti || 0) ? 1 : 0); return 0; }
  bool(k) { const s = this.s; if (k === 'marta' || k === 'davide') return s.io === k; if (k === 'mis1') return K.PIANI.primo.every(r => s.mis.some(m => m.s === r && m.muri && m.g > 1)); if (k === 'misbice') return s.mis.some(m => m.s === 'bice' && m.muri); if (k.startsWith('preso_')) return s.C.storia.some(x => x.g === s.g - 1 && x.id === 'muro:' + k.slice(6) && x.a < x.da); if (k === 'tutto') return !!s.f.tuttoFatto; return !!s.f[k]; }
  se(c) { return !c || c.split('|').some(p => p.split('&').every(x => { x = x.trim(); const m = /^(\w+)(>=|<=|=|<|>)(\d+)$/.exec(x); if (m) { const a = this.val(m[1]), b = +m[3]; return m[2] === '>=' ? a >= b : m[2] === '<=' ? a <= b : m[2] === '=' ? a === b : m[2] === '<' ? a < b : a > b; } return x[0] === '!' ? !this.bool(x.slice(1)) : this.bool(x); })); }
  // ---- effetti
  eff(e) {
    const s = this.s; for (const x of (e || '').split(/\s+/).filter(Boolean)) {
      let m; if ((m = /^(fid|cop|crede|sonno|tempo)([+-]\d+)$/.exec(x))) { if (m[1] === 'tempo') s.tempo = Math.max(0, s.tempo + +m[2]); else s.n[m[1]] = lim(s.n[m[1]] + +m[2]); }
      else if (x === 'tutto') s.f.tutto = 1; else if (x[0] === '+') s.f[x.slice(1)] = 1; else if (x[0] === '-') delete s.f[x.slice(1)];
      else { const i = x.indexOf(':'), a = x.slice(0, i), v = x.slice(i + 1);
        if (a === 'vai') s.dove = v; else if (a === 'luce') s.luce = v; else if (a === 'chi') { const [p, r] = v.split('@'); s.chi[p] = r; } else if (a === 'sera') s.serate[s.g] = v; else if (a === 'app') { if (!s.app.includes(v)) { s.app.push(v); (s.nuoviApp ??= []).push(v); } } else if (a === 'detto') s.detto.push(v); else if (a === 'suono') s.suono = v; else if (a === 'foglio') this.foglio(v); else if (a === 'fine') { s.coda = []; s.scelte = null; this.vai('fine.' + v); } else throw Error('effetto ' + x); }
    }
  }
  foglio(k) { const s = this.s, d = { k, g: s.g }; if (k === 'domani') { d.dove = this.domani(); if (!d.dove) return; } if (k === 'facciata') d.C = K.scatta(s.C, 'bice', s.g); s.fogli.push(d); s.mostraFoglio = s.fogli.length - 1; }
  // Bice sa che cosa farà stanotte: si prova la notte su una copia
  domani() { const s = this.s, C = JSON.parse(JSON.stringify(s.C)), L = K.notte(C, s.lv, s.g, this.vissute()), P = L.filter(x => x.id.startsWith('muro:') && K.STANZE[x.id.slice(5)].p === 'primo' && x.a < x.da).map(x => x.id.slice(5)), a = L.filter(x => !x.id.startsWith('muro:')).map(x => x.id); return P.length || a.length ? { muri: P, cose: a } : null; }
  vissute() { const v = this.s.serate[this.s.g]; return v ? [v] : []; }
  vai(b) { const L = B[b]; if (!L) throw Error('manca il brano ' + b); (this.s.letti ??= {})[b] = 1; this.s.coda.unshift(...JSON.parse(JSON.stringify(L))); }
  // un passo avanti nella scena: si ferma su una riga, su una scelta o su una fase da giocare
  avanti() {
    const s = this.s; s.ora = null; s.scelte = null; s.mostraFoglio = null; let giri = 0; while (s.coda.length) {
      if (++giri > 3000) throw Error('giro infinito'); const x = s.coda.shift(); if (x.k !== 'scelte' && !this.se(x.se)) continue;
      if (x.k === 'l') { if (x.e) this.eff(x.e); s.ora = { p: x.p, x: x.x, t: this.testo(x.t) }; s.fase = 'scena'; return; }
      if (x.k === 'e') { this.eff(x.e); if (s.mostraFoglio !== null && s.mostraFoglio !== undefined) { s.fase = 'foglio'; return; } continue; }
      if (x.k === 'vai') { this.vai(x.b); continue; }
      if (x.k === 'scelte') { const V = x.v.filter(o => this.se(o.se)); if (!V.length) throw Error('nessuna scelta'); s.scelte = V.map(o => ({ t: this.testo(o.t), e: o.e, l: o.l })); s.fase = 'scena'; return; }
      if (x.k === 'fa') { if (this['f_' + x.c](x.v) !== true) return; }
    }
    if (s.torna) { s.fase = 'giorno'; const t = s.torna; s.torna = null; this.posti(); s.vis = t === true ? 'casa' : t; return; } if (s.fase !== 'finito') throw Error('fine della coda, giorno ' + s.g);
  }
  scegli(i) { const s = this.s, o = s.scelte?.[i]; if (!o) return; s.scelte = null; s.coda.unshift(...o.l); this.eff(o.e); this.avanti(); }
  // ---- fasi da giocare
  f_giorno() { const s = this.s; s.fase = 'giorno'; s.vis = 'casa'; if (s.f.extra) { delete s.f.extra; s.tempo = 40; s.f.tardi = 1; s.luce = 'sera'; } else { const fest = [1, 2, 8, 9].includes(s.g); s.tempo = K.LIV[s.lv].tempo + (fest ? 30 : 0) - Math.min(40, Math.floor(s.n.sonno / 10) * 10); s.n.sonno = Math.max(0, s.n.sonno - 12); delete s.f.tardi; s.luce = 'giorno'; } this.posti(); }
  f_notte() {
    const s = this.s, L = K.notte(s.C, s.lv, s.g, this.vissute(), !!s.f.tutto); if (s.f.tutto) { delete s.f.tutto; s.f.tuttoFatto = 1; } s.cambi = L.length; s.piani = L.reduce((o, x) => { const p = K.STANZE[K.stanzaDi(x.id)].p; o[p] = (o[p] || 0) + 1; return o; }, {});
    // il gesso: rotto se nella notte quella cosa si è mossa
    for (const q of s.gesso) q.rotto = q.rotto || L.some(x => x.id === q.id); s.g++; s.chi = {}; s.coda = []; this.vai(`g${s.g}.mattina`); return true;
  }
  f_fine(v) { this.s.fase = 'finito'; this.s.finale = v; this.s.coda = []; }
  f_ascolta(v) { const s = this.s; s.fase = 'ascolta'; const r = K.sorte(s.C); s.asc = { v, p: v === 'colpi' ? 4 : r.int(2, 4), fatti: 0, prove: 0 }; delete s.f.udito; }
  f_gradini() { this.s.fase = 'gradini'; this.s.passi = 0; delete this.s.f.contato; }
  f_torcia() { this.s.fase = 'torcia'; }
  f_numero() { const s = this.s; s.fase = 'numero'; s.num = { v: '', prove: 0, chi: 'haddad' }; delete s.f.numero; }
  // orecchio al muro: cinque punti, uno solo è quello giusto; tre ascolti
  ascolta(i) { const s = this.s, a = s.asc; a.prove++; a.qui = i; if (i === a.p) { s.f.udito = 1; a.fatti++; if (a.fatti >= 2) return this.avanti(); } if (a.prove >= 5) this.avanti(); }
  gradino() { this.s.passi++; }
  dico(n) { const s = this.s; s.n19 = n; if (n === 19) s.f.contato = 1; else delete s.f.contato; this.avanti(); }
  // ---- il giorno
  ora() { const t = ([1, 2, 8, 9].includes(this.s.g) ? 13 * 60 : 19 * 60 + 30) - this.s.tempo; return this.s.f.tardi ? `22:${String(50 - this.s.tempo).padStart(2, '0')}` : `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; }
  azioni() { const s = this.s; if (s.f.tardi) return []; return AZIONI.filter(a => s.g >= a.g[0] && s.g <= a.g[1] && this.se(a.se) && (a.piu || !s.fatte[this.quale(a)]) && (!a.ogni || a.br || B[this.quale(a)])).map(a => ({ ...a, n: this.testo(a.n), si: s.tempo >= a.m })); }
  quale(a) { return a.ogni ? `${a.id}.g${this.s.g}` : a.id; }
  fa(id) {
    const s = this.s, a = this.azioni().find(x => x.id === id); if (!a || !a.si) return false; const q = this.quale(a); s.fatte[q] = 1; s.tempo -= a.m; s.torna = true; s.fase = 'scena';
    if (id === 'asse') { s.fase = 'asse'; s.asse = { muro: 'sx', cm: 0 }; return true; }
    if (id === 'mostra') { const N = s.trovati.filter(x => !x.detto), male = s.errori - (s.erroriDetti || 0); s.erroriDetti = s.errori; N.forEach(x => x.detto = 1); const p = N.reduce((t, x) => t + (x.prova ? 6 : 2), 0); s.n.crede = lim(s.n.crede + Math.min(20, p) - Math.min(12, male * 4)); this.vai(p > male * 4 ? 'mostra.bene' : 'mostra.male'); }
    else this.vai(a.br || q); this.avanti(); return true;
  }
  finisci() { const s = this.s; if (s.f.tardi) { delete s.f.tardi; s.torna = null; this.vai(`g${s.g}.notte`); return this.avanti(); } if (s.g === 1 && !s.f.armadio) s.f.armadio = 1; this.vai(s.g === 10 ? 'g10.sera' : `g${s.g}.sera`); this.s.coda.push(...(s.g < 9 ? [{ k: 'vai', b: `g${s.g}.notte` }] : [])); this.avanti(); }
  // dove sta ognuno mentre si gioca di giorno: cambia con l'ora
  posti() { const s = this.s, h = Math.floor(s.tempo / 40), r = K.sorte({ z: s.g * 101 + h * 7 }), via = s.f.tardi; s.chi = { bice: via ? 'bice' : r.pick(['bice', 'bice', 'soggiorno', 'cucina', 'bice']), altro: via ? 'genitori' : h < 1 ? 'cucina' : r.pick(['studio', 'lavanderia', 'soggiorno', 'cucina', 'genitori']), io: s.vis === 'casa' || s.vis === 'fuori' ? s.vis === 'fuori' ? 'fuori' : s.chi.io && K.STANZE[s.chi.io] ? s.chi.io : 'ingresso' : s.vis }; }
  entra(k) { const s = this.s; s.vis = k; s.chi.io = k === 'casa' ? s.chi.io : k; }
  spendi(m) { const s = this.s; if (s.tempo < m) return false; const h = Math.floor(s.tempo / 40); s.tempo -= m; if (Math.floor(s.tempo / 40) !== h) this.posti(); return true; }
  // ---- strumenti
  misura(a, b) {
    const s = this.s, r = s.vis, cm = K.tira(s.C, r, a, b); if (cm === null || a === b || !this.spendi(10)) return null; const muri = [a, b].sort().join() === 'dx,sx' || [a, b].sort().join() === 'angD,angS', P = K.punti(s.C, r), k = [a, b].sort().join('~'), prima = s.mis.filter(m => m.s === r && m.k === k).at(-1), pia = K.tiraPianta(r, a, b);
    const m = { g: s.g, s: r, k, cm, n: muri ? 'da muro a muro' : `${P.find(p => p.id === a).n} – ${P.find(p => p.id === b).n}`, pia, ...(muri ? { muri: 1 } : {}) }; s.mis.push(m); if (muri && r !== 'fuori') { s.noto[r] = cm; }
    if (r === 'fuori' && muri) s.f.fuori = 1; const era = prima ? prima.cm : pia; if (s.lv === 'facile' && muri && r !== 'fuori' && s.C.dif.some(d => d.id === 'muro:' + r)) this.dichiara('muro:' + r, true); return { ...m, era, diverso: era !== null && era !== undefined && era !== cm };
  }
  conta(id) { const s = this.s, c = K.cosa(s.C, id); if (!c.n || !this.spendi(5)) return null; const k = '#' + id, prima = s.mis.filter(m => m.k === k).at(-1), pia = c.pia ? K.COSE[id].n : null; const m = { g: s.g, s: c.s, k, cm: c.n, conta: c.nn, n: c.n1, pia }; s.mis.push(m); const era = prima ? prima.cm : pia; return { ...m, era, diverso: era !== null && era !== c.n }; }
  scatta() { const s = this.s; if (s.vis === 'casa' || s.vis === 'fuori' || !this.spendi(5)) return null; const F = K.scatta(s.C, s.vis, s.g); s.foto.push(F); while (s.foto.length > 24) s.foto.shift(); return F; }
  gessa(id) { const s = this.s, i = s.gesso.findIndex(q => q.id === id); if (i >= 0) { s.gesso.splice(i, 1); return 'via'; } if (s.gesso.filter(q => !q.rotto).length >= 3) return 'pieno'; if (!this.spendi(5)) return null; const c = id.startsWith('muro:') ? { x: K.muri(s.C, id.slice(5))[1] } : K.cosa(s.C, id); s.gesso.push({ id, g: s.g, x: c.x }); return 'si'; }
  // «è cambiato»: id di una cosa, o muro:stanza
  dichiara(id, gratis) {
    const s = this.s, i = s.C.dif.findIndex(d => d.id === id); if (i < 0) { if (s.trovati.some(t => t.id === id && t.g2 === s.g)) return { gia: 1 };
      // la cosa è ferma, ma rispetto ai muri no: chi se n'è accorto ha ragione
      if (K.COSE[id] && K.COSE[id].t !== 'gradini') { const st = K.COSE[id].s; if (s.C.dif.some(d => d.id === 'muro:' + st)) return { ...this.dichiara('muro:' + st), muro: 1 }; const a = K.distanze(s.C, id), b = (s.rif ??= {})[id] || K.distanze(K.pianta(), id); if (Math.abs(a[0] - b[0]) >= 5) { for (const k of K.inStanza(s.C, st)) if (K.COSE[k].t !== 'gradini') s.rif[k] = K.distanze(s.C, k); const d = { g: s.g - 1, id, tipo: 'muri', da: b[0], a: a[0] }; s.trovati.push({ ...d, g2: s.g, prova: this.provato(id, st, d) ? 1 : 0 }); return { ok: true, d }; } } if (!gratis) { s.errori++; this.spendi(Math.min(s.tempo, 10)); } return { ok: false }; }
    const D = s.C.dif.filter(d => d.id === id); s.C.dif = s.C.dif.filter(d => d.id !== id); const st = K.stanzaDi(id), d = D.at(-1); if (!id.startsWith('muro:')) (s.rif ??= {})[id] = K.distanze(s.C, id); else for (const k of K.inStanza(s.C, st)) if (K.COSE[k].t !== 'gradini' && !s.C.dif.some(x => x.id === k)) (s.rif ??= {})[k] = K.distanze(s.C, k); s.trovati.push({ ...d, g2: s.g, prova: this.provato(id, st, d) ? 1 : 0 }); if (id.startsWith('muro:') && K.STANZE[st].p === 'primo') s.f.muroPerso = 1; return { ok: true, d };
  }
  provato(id, st, d) { const s = this.s; if (s.foto.some(f => f.s === st && f.g <= d.g)) return true; const M = s.mis.filter(m => id.startsWith('muro:') ? m.s === st && m.muri : m.k.includes(id)); return M.some(m => m.g > d.g) && (M.some(m => m.g <= d.g) || M.some(m => m.pia !== null)); }
  // ---- i conti del primo piano
  conti() { const s = this.s, u = k => s.mis.filter(m => m.s === k && m.muri).at(-1); const R = K.PIANI.primo.map(k => ({ k, m: u(k) })), f = u('fuori'); return { f, R, pronto: !!f && R.every(x => x.m), somma: R.reduce((a, x) => a + (x.m?.cm || 0), 0), vecchie: R.filter(x => x.m && x.m.g !== s.g).map(x => x.k) }; }
  torna(n) { const s = this.s, m = K.manca(s.C), ok = m >= 6 && Math.abs(n - m) <= K.LIV[s.lv].toll; if (ok) { s.f.r1 = 1; s.conto = { n, g: s.g }; if (!s.app.includes('r1')) s.app.push('r1'); } return ok; }
  numero(n) { const s = this.s, m = K.manca(s.C) - 10, ok = Math.abs(n - m) <= K.LIV[s.lv].toll + 2; s.num.prove++; if (ok) { s.f.numero = 1; this.avanti(); return true; } if (s.num.prove >= 2) this.avanti(); return false; }
  alza() { const s = this.s, ok = s.asse.muro === 'dx' && Math.abs(s.asse.cm - 110) <= 5; if (ok) { s.fase = 'scena'; this.vai('pianta36'); this.avanti(); } else { s.fase = 'giorno'; s.torna = null; s.vis = 'studio'; } return ok; }
  punteggio() { const s = this.s; return { trovati: s.trovati.length, tutti: s.trovati.length + s.C.dif.length, regole: s.app.filter(k => /^r\d$/.test(k)).length }; }
}
