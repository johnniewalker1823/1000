// Regole dei quattro tavoli, senza disegno: missioni, multipalla, bonus, inclinazione, album. Lo stato si salva in JSON.
import { Mondo, DT } from './fisica.js';
import { FAI } from './tavoli.js';
const { min, max, floor, abs, hypot } = Math;
export const LIVELLI = { facile: { pend: .86, palle: 4, salva: 14, largo: 1.3 }, medio: { pend: 1, palle: 3, salva: 9, largo: 1 }, difficile: { pend: 1.16, palle: 3, salva: 5, largo: .8 } };
const tutti = (...tag) => ({ t: 'tutti', tag }), n = (q, ...tag) => ({ t: 'n', q, tag }), fila = (...tag) => ({ t: 'fila', tag });
// tipo: contratti (si scelgono, senza tempo, la palla persa li annulla) · gara (tiro alla fune con i rivali) · immersione (l'aria finisce) · apparizioni (il bersaglio si sposta)
export const TAVOLI = [
  { id: 'frontiera', nome: 'Frontiera', sotto: 'Bersagli da abbattere', tipo: 'contratti', avvio: 'sceriffo', invito: 'Tira dallo sceriffo, a destra', come: 'Lo sceriffo, in alto a destra, offre i contratti: scegli tu quale. Non c’è fretta, ma se perdi la palla il contratto salta.',
    nomi: { orbita: 'corsia del mulino', taglia: 'taglie', ferrovia: 'ferrovia', carro: 'carri', sceriffo: 'sceriffo', stella: 'stelle', stella1: 'stella 1, a sinistra', stella2: 'stella 2, a destra', botte: 'botti' }, molt: { tag: ['alta1', 'alta2', 'alta3'], tutte: 1 }, molti: { nome: 'Fuga della mandria', conta: ['taglia', 'carro'], n: 9, via: 'ferrovia', palle: 2, premio: ['orbita', 'sceriffo'], chiede: 'Abbatti taglie e carri' },
    miss: [{ nome: 'Quattro taglie', che: 'Abbatti le taglie, poi lo sceriffo', passi: [tutti('taglia1', 'taglia2', 'taglia3', 'taglia4'), n(1, 'sceriffo')], alza: ['taglia'] }, { nome: 'Il treno delle paghe', che: 'Tre viaggi sulla ferrovia', passi: [n(3, 'ferrovia')] }, { nome: 'Carri al guado', che: 'Quattro carri, poi il mulino', passi: [n(4, 'carro'), n(1, 'orbita')], alza: ['carro'] }, { nome: 'La mandria', che: 'Mulino, quattro botti, mulino', passi: [n(1, 'orbita'), n(4, 'botte'), n(1, 'orbita')] }, { nome: 'Il duello', che: 'Stelle: 1, 2, 1, poi ferrovia', passi: [fila('stella1', 'stella2', 'stella1'), n(1, 'ferrovia')] }],
    fine: { nome: 'L’assalto al treno', che: 'Tre palle: tutto, poi due ferrovie', palle: 3, passi: [tutti('orbita', 'taglia', 'ferrovia', 'carro', 'stella', 'sceriffo'), n(2, 'ferrovia')] } },
  { id: 'granpremio', nome: 'Gran Premio', sotto: 'Anelli e sopraelevate', tipo: 'gara', avvio: 'box', invito: 'Tira nei box, al centro', come: 'Si parte sesti. Ogni tiro acceso è un sorpasso, ma i rivali spingono: se tardi ti ripassano. Si vince arrivando primi, si perde scendendo sotto l’ottavo posto.',
    nomi: { anelloS: 'anello di sinistra', anelloD: 'anello di destra', rampaS: 'rampa di sinistra', rampaD: 'rampa di destra', box: 'box', mecc1: 'meccanici', mecc2: 'meccanici', mecc: 'meccanici', segn1: 'bandiera', segn2: 'bandiera', segn: 'bandiere', gomma: 'gomme' }, molt: { tag: ['gomma'], n: 25 }, molti: { nome: 'Doppiaggio', conta: ['mecc', 'segn'], n: 8, via: 'box', palle: 3, premio: ['rampaS', 'rampaD'], chiede: 'Colpisci meccanici e bandiere' },
    miss: [{ nome: 'Circuito del lago', che: 'Le due sopraelevate', giri: ['rampaS', 'rampaD'], ogni: 11 }, { nome: 'Vecchia pista ovale', che: 'I due anelli esterni', giri: ['anelloS', 'anelloD'], ogni: 11 }, { nome: 'Salita del monte', che: 'Una curva alla volta: segui la luce', giri: ['rampaS', 'anelloD', 'rampaD', 'anelloS'], uno: 1, ogni: 13 }, { nome: 'Pista bagnata', che: 'Meccanici e bandiere, uno per volta', giri: ['mecc1', 'mecc2', 'segn1', 'segn2'], altro: 1, ogni: 9 }, { nome: 'Corsa di notte', che: 'Una luce sola, ogni volta altrove', giri: ['rampaS', 'box', 'anelloD', 'segn1', 'rampaD', 'anelloS', 'segn2'], uno: 1, ogni: 13 }],
    fine: { nome: 'La gara del titolo', che: 'Due palle, si parte decimi', palle: 2, giri: ['rampaS', 'rampaD', 'anelloS', 'anelloD', 'box'], altro: 1, ogni: 8, da: 10, peggio: 12 } },
  { id: 'abissi', nome: 'Abissi', sotto: 'Tre palette, poca aria', tipo: 'immersione', avvio: 'campana', invito: 'Tira nella campana, al centro', come: 'Dalla campana parte l’immersione e l’aria cala. Ogni compito fatto ne ridà un po’, la campana di più; le meduse ne tolgono. La terza paletta, in alto a destra, tira verso il relitto.',
    nomi: { corrente: 'corrente a sinistra', perla: 'perle', relitto: 'relitto', canale: 'canale', campana: 'campana', corallo: 'coralli', corallo1: 'corallo basso', corallo2: 'corallo alto', medusa: 'meduse' }, molt: { tag: ['medusa'], n: 25 }, molti: { nome: 'Il tesoro affonda', conta: ['corallo'], n: 5, via: 'relitto', palle: 3, premio: ['canale'], chiede: 'Colpisci i coralli' },
    miss: [{ nome: 'Banco di perle', che: 'Le quattro perle, poi la campana', aria: 60, passi: [tutti('perla1', 'perla2', 'perla3', 'perla4'), n(1, 'campana')], alza: ['perla'] }, { nome: 'Contro corrente', che: 'Due volte il canale, poi la corrente', aria: 55, passi: [n(2, 'canale'), n(1, 'corrente')] }, { nome: 'Giardino di coralli', che: 'I due coralli, due volte', aria: 55, passi: [tutti('corallo1', 'corallo2'), tutti('corallo1', 'corallo2')] }, { nome: 'Il relitto', che: 'Dal canale al relitto, due volte', aria: 60, passi: [fila('canale', 'relitto'), fila('canale', 'relitto')] }, { nome: 'La dorsale', che: 'Corrente, canale, coralli, campana', aria: 65, passi: [n(1, 'corrente'), n(1, 'canale'), n(1, 'corallo'), n(1, 'campana')] }],
    fine: { nome: 'La grande fossa', che: 'Tre palle: tutto, poi due relitti', palle: 3, aria: 90, passi: [tutti('perla', 'canale', 'corrente', 'corallo', 'campana', 'relitto'), n(2, 'relitto')] } },
  { id: 'villa', nome: 'Villa Corvina', sotto: 'Caccia nella notte', tipo: 'apparizioni', avvio: 'cantina', porta: 'portone', invito: 'Abbatti il portone della villa', invito2: 'Portone aperto: tira in cantina', come: 'Abbatti il portone ed entra: qualcosa si sveglia. Appare in un punto e dopo un po’ si sposta: colpiscila dove la vedi, prima dell’alba.',
    nomi: { giardino: 'viale di destra', scala: 'scala', portone: 'portone', cantina: 'cantina', rintocco: 'campana', soffitta: 'soffitta', candela: 'candele', candela1: 'candela', candela2: 'candela', candela3: 'candela', candela4: 'candela', lanterna: 'lanterne' }, molt: { tag: ['lanterna'], n: 25 }, molti: { nome: 'Tutti svegli', conta: ['candela'], n: 7, via: 'scala', palle: 2, premio: ['giardino', 'rintocco'], chiede: 'Accendi le candele' },
    miss: [{ nome: 'Passi sulla scala', che: 'Tre volte fra scala e candele', luoghi: ['scala', 'candela1', 'candela3'], q: 3, resta: 14, tempo: 80 }, { nome: 'Il viale', che: 'Due volte fra viale e campana', luoghi: ['giardino', 'candela4', 'rintocco'], q: 2, resta: 20, tempo: 100 }, { nome: 'Le lanterne', che: 'Fra lanterne e candele, tre volte', luoghi: ['lanterna', 'candela3', 'candela2'], q: 3, resta: 13, tempo: 80 }, { nome: 'Il campanile', che: 'La campana e la scala, tre volte', luoghi: ['rintocco', 'scala'], q: 3, resta: 18, tempo: 95 }, { nome: 'La lunga veglia', che: 'Dappertutto, quattro volte', luoghi: ['scala', 'candela1', 'giardino', 'candela3', 'rintocco', 'portone'], q: 4, resta: 14, tempo: 100 }],
    fine: { nome: 'Mezzanotte', che: 'Due palle, sette apparizioni', palle: 2, luoghi: ['scala', 'candela1', 'giardino', 'candela3', 'rintocco', 'lanterna', 'portone', 'candela4'], q: 7, resta: 14, tempo: 150 } }];
const corto = (L, m) => L.length > 1 && L.join(', ').length > m ? L[0] + ' o altre luci' : L.join(', ');
const fam = t => t.replace(/\d+$/, ''), vale = (m, t) => m === t || m === fam(t);
const PUNTI = { fungo: 100, fionda: 20, cade: 500, fisso: 400, buca: 1000, via: 2500, giro: 3000, gira: 60, passa: 50 };
const banchi = {}; export const banco = (i, facile) => banchi[i + (facile ? 'f' : '')] ??= FAI[i]({ paletto: facile });
export const nuovoAlbum = () => ({ giro: 1, fatte: [0, 0, 0, 0, 0], vinte: 0, record: 0 });

export class Partita {
  constructor(i, livello = 'medio', album = nuovoAlbum(), o = {}) {
    this.i = i; this.D = TAVOLI[i]; this.liv = livello; this.K = LIVELLI[livello]; this.album = album; this.w = new Mondo(banco(i, livello === 'facile'), { pend: this.K.pend }); this.caso = o.caso || Math.random; this.note = []; this.res = 0;
    this.s = { punti: 0, palla: 1, extra: 0, dataExtra: 0, salva: 0, usato: 0, bonus: 0, molt: 1, mc: 0, alte: [], mis: null, multi: null, mconta: 0, mpronta: 0, vinte: 0, tentate: 0, finale: 0, tilt: 0, avvisi: 0, attese: [], fase: 'lancio', t: 0, tf: 0, rip: 0, giocate: 0, stelle: 0 };
    this.w.metteInCorsia(); if (o.da) this.riprendi(o.da);
  }
  salva() { return { i: this.i, liv: this.liv, s: JSON.parse(JSON.stringify(this.s)), w: this.w.stato() }; }
  riprendi(d) { this.s = { ...this.s, ...JSON.parse(JSON.stringify(d.s)) }; this.w.metti(d.w); }
  dici(k, o = {}) { this.note.push({ k, ...o }); }
  fra(s, che) { this.s.attese.push([s, che]); }
  dai(p, e) { const v = p * (this.s.multi ? 2 : 1); this.s.punti += v; if (e && p >= 1000) this.dici('punti', { v, x: e.x, y: e.y }); }
  // ---------- comandi
  premi(lato, on) { if (this.s.fase === 'fine') return; if (on && !this.w.T.P.every((p, i) => p.lato !== lato || this.w.P[i].on)) { const a = this.s.alte; if (this.D.molt.tutte && a.length && a.length < 3) this.s.alte = a.map(x => (x + (lato ? 1 : 2)) % 3); } this.w.premi(lato, on); }
  lancia(k) { const b = this.w.pronta(); if (!b) return false; this.w.lancia(k, b); return true; }
  scossa(dx, dy) { const s = this.s; if (s.tilt || !['gioco', 'scelta'].includes(s.fase)) return; this.w.scossa(dx, dy); const p = this.w.pendolo; if (p > 2.3 || (p > 1.65 && s.avvisi >= 3)) { s.tilt = 1; this.w.spente = true; s.mis = null; s.multi = null; s.salva = 0; this.dici('tilt'); } else if (p > 1.65) { s.avvisi++; this.dici('avviso', { n: s.avvisi }); } }
  scegli(k) { const s = this.s; if (s.fase !== 'scelta') return; s.fase = 'gioco'; this.comincia(k); this.fra(.7, ['sputa', this.D.avvio]); }
  // ---------- missioni
  get libere() { return this.album.fatte.map((f, i) => f ? -1 : i).filter(i => i >= 0); }
  get finalePronto() { return !this.libere.length && this.s.vinte >= 3 && !this.s.mis; }
  comincia(k) {
    const s = this.s, d = k === 'fine' ? this.D.fine : this.D.miss[k], L = this.K.largo * (1 - .12 * (this.album.giro - 1)), m = { k, p: 0, n: 0, fatti: [], t: 0 }; s.mis = m; s.tentate++;
    if (d.alza) d.alza.forEach(g => this.w.alza(g)); if (d.giri) { m.pos = d.da || 6; m.i = 0; m.ogni = m.resta = d.ogni * L; } if (d.aria) m.aria = m.pieno = d.aria * L; if (d.luoghi) { m.i = floor(this.caso() * d.luoghi.length); m.sta = d.resta * L; m.tempo = m.pieno = d.tempo * L; m.q = d.q + this.album.giro - 1; }
    s.salva = max(s.salva, 7 * this.K.largo); this.dici('missione', { nome: d.nome, che: d.che, fine: k === 'fine' }); if (d.palle) { s.salva = max(s.salva, 12 * this.K.largo); for (let j = 1; j < d.palle; j++) this.fra(.6 + j * 1.1, ['palla']); }
  }
  get dm() { const m = this.s.mis; return m && (m.k === 'fine' ? this.D.fine : this.D.miss[m.k]); }
  quanti(st) { return st.q + (st.q > 1 && st.q < 10 ? this.album.giro - 1 : 0); }
  vinta(e) {
    const s = this.s, m = s.mis, d = this.dm; s.mis = null; if (m.k === 'fine') { s.finale = 1; this.album.vinte++; this.album.giro = min(3, this.album.giro + 1); this.album.fatte = [0, 0, 0, 0, 0]; this.dai(1000000 * this.album.vinte, e); this.dici('finale', { nome: d.nome }); return; }
    s.vinte++; const prima = !this.album.fatte[m.k]; this.album.fatte[m.k] = 1; const v = 40000 + 10000 * s.vinte; this.dai(v, null); this.dici('vinta', { nome: d.nome, v, prima }); if (s.vinte === 2 && !s.dataExtra) { s.dataExtra = 1; s.extra++; this.dici('extra'); }
  }
  fallita(perche) { const d = this.dm; if (!d) return; this.s.mis = null; this.dici('fallita', { nome: d.nome, perche }); }
  // a che cosa mirare adesso
  mira() {
    const s = this.s, m = s.mis, d = this.dm, out = []; if (s.tilt) return out;
    if (m && d.passi) { const st = d.passi[m.p]; if (st.t === 'tutti') out.push(...st.tag.filter(t => !m.fatti.includes(t))); else if (st.t === 'fila') out.push(st.tag[m.n]); else out.push(...st.tag); }
    else if (m && d.giri) out.push(...(d.uno ? [d.giri[m.i % d.giri.length]] : d.giri.filter(t => t !== m.ult)));
    else if (m && d.luoghi) out.push(d.luoghi[m.i]);
    else if (this.D.porta && !this.w.gruppoGiu(this.D.porta)) out.push(this.D.porta); else out.push(this.D.avvio);
    if (s.multi) out.push(...this.D.molti.premio); else if (s.mpronta && !m) out.push(this.D.molti.via); return [...new Set(out)];
  }
  // riquadro: [titolo, che cosa fare, quota 0..1 o null]
  testo() {
    const s = this.s, m = s.mis, d = this.dm, N = t => this.D.nomi[t] || this.D.nomi[fam(t)] || t; if (s.tilt) return ['Inclinato', 'Il tavolo si è bloccato: palla persa', null]; if (s.fase === 'lancio') return ['Palla ' + s.palla, 'Tira giù la molla e lascia', null];
    if (m && d.passi) { const st = d.passi[m.p], fatto = st.t === 'tutti' ? `${m.fatti.length} su ${st.tag.length}` : st.t === 'fila' ? `${m.n} su ${st.tag.length}` : `${m.n} su ${this.quanti(st)}`, q = this.mira(), chi = st.t === 'tutti' ? corto([...new Set(st.tag.filter(t => !m.fatti.includes(t)).map(N))].slice(0, 2), 22) : N(q[0]); return [d.nome, `Ora: ${chi}, ${fatto}`, m.aria !== undefined ? m.aria / m.pieno : null]; }
    if (m && d.giri) return [`${d.nome}: ${m.pos}° posto`, 'Ora: ' + (d.uno ? N(this.mira()[0]) : corto([...new Set(this.mira().filter(t => d.giri.includes(t)).map(N))].slice(0, 2), 31)), max(0, m.resta / m.ogni)];
    if (m && d.luoghi) return [`${d.nome}: ${m.n} su ${m.q}`, 'È qui: ' + N(d.luoghi[m.i]), max(0, m.tempo / m.pieno)];
    if (s.multi) return [this.D.molti.nome, 'Premio: ' + corto(this.D.molti.premio.map(N), 28), null]; if (this.finalePronto) return ['Prova finale pronta', this.D.porta && !this.w.gruppoGiu(this.D.porta) ? this.D.invito : this.D.invito2 || this.D.invito, null];
    if (s.mpronta) return [this.D.molti.nome + ' pronta', 'Più palle: tira a ' + N(this.D.molti.via), null]; const giu = this.D.porta && this.w.gruppoGiu(this.D.porta); return [`Missioni ${this.album.fatte.filter(Boolean).length} su 5`, giu ? this.D.invito2 : this.D.invito, null];
  }
  segno(tag, e) { // un tiro riuscito: avanza la missione in corso
    const s = this.s, m = s.mis, d = this.dm; if (!m || s.tilt) return;
    if (d.aria) { if (tag === 'medusa') { m.aria -= .5; return; } if (tag === 'campana') { m.aria = min(m.pieno, m.aria + 15); this.dici('aria'); } }
    if (d.passi) {
      const st = d.passi[m.p]; let ok = false, fine = false; if (st.t === 'tutti') { const t = st.tag.find(t => vale(t, tag) && !m.fatti.includes(t)); if (t) { m.fatti.push(t); ok = true; fine = m.fatti.length === st.tag.length; } } else if (st.t === 'fila') { if (vale(st.tag[m.n], tag)) { m.n++; ok = true; fine = m.n === st.tag.length; } } else if (st.tag.some(t => vale(t, tag))) { m.n++; ok = true; fine = m.n >= this.quanti(st); }
      if (!ok) return; if (tag !== 'botte' || fine) { this.dai(tag === 'botte' ? 500 : 5000, e); this.dici('passo', { x: e.x, y: e.y, tag }); } if (m.aria !== undefined) m.aria = min(m.pieno, m.aria + 8); if (fine) { m.p++; m.n = 0; m.fatti = []; if (m.p >= d.passi.length) this.vinta(e); else { (d.alza || []).forEach(g => this.w.alza(g)); this.dici('tappa', { che: this.testo()[1] }); } }
    } else if (d.giri) { if (!this.mira().some(t => d.giri.includes(t) && vale(t, tag))) return; m.pos--; m.i++; m.resta = m.ogni; if (d.altro) m.ult = d.giri.find(t => vale(t, tag)); this.dai(6000, e); this.dici('sorpasso', { pos: m.pos, x: e.x, y: e.y }); if (m.pos <= 1) this.vinta(e); }
    else if (d.luoghi && vale(d.luoghi[m.i], tag)) { m.n++; this.dai(7000, e); this.dici('presa', { x: e.x, y: e.y }); if (m.n >= m.q) this.vinta(e); else this.sposta(); }
  }
  sposta() { const m = this.s.mis, d = this.dm; let j; do j = floor(this.caso() * d.luoghi.length); while (j === m.i); m.i = j; m.sta = d.resta * this.K.largo; if (d.luoghi[j] === 'portone') this.w.alza('portone'); this.dici('sposta', { tag: d.luoghi[j] }); }
  // ---------- quello che succede sul tavolo
  evento(e) {
    const s = this.s, D = this.D, w = this.w;
    if (e.k === 'persa') return this.persa(e); if (e.k === 'lancio') { if (s.fase === 'lancio') { s.fase = 'gioco'; s.salva = s.usato ? 0 : this.K.salva + 2.5; s.avvisi = 0; } return this.dici('suono', { che: 'lancio', v: e.v }); }
    this.dici('fisica', { e }); if (s.tilt) { if (e.k === 'buca') this.fra(.8, ['sputa', e.tag]); return; } const p = PUNTI[e.k]; if (p && !(e.k === 'passa' && /^(cima|salita|curva|corr|rett)/.test(e.tag))) { this.dai(p, e); if (p >= 400) s.bonus += 1; if (p >= 400 && e.tag) s.giocate++; }
    if (!['fungo', 'cade', 'fisso', 'buca', 'via', 'giro', 'passa'].includes(e.k)) return; const t = e.tag;
    if (/^dentro/.test(t)) s.bonus += 1;
    if (D.molt.tutte) { const j = D.molt.tag.indexOf(t); if (j >= 0) { if (!s.alte.includes(j)) { s.alte = [...s.alte, j]; this.dici('luce'); } if (s.alte.length === 3) { s.alte = []; this.moltiplica(); } } } else if (vale(D.molt.tag[0], t) && ++s.mc >= D.molt.n) { s.mc = 0; this.moltiplica(); }
    if (e.k === 'cade' && w.gruppoGiu(e.gruppo)) { this.dai(3000, e); this.dici('gruppo', { gruppo: e.gruppo }); if (e.gruppo !== D.porta) this.fra(.9, ['alza', e.gruppo]); }
    if (s.multi && D.molti.premio.some(q => vale(q, t))) { this.dai(15000 * (1 + s.multi.n), e); s.multi.n++; this.dici('premio', { x: e.x, y: e.y }); }
    if (!s.multi && !s.mpronta && !s.mis && D.molti.conta.some(q => vale(q, t)) && ++s.mconta >= D.molti.n + (this.album.giro - 1) * 2) { s.mpronta = 1; s.mconta = 0; this.dici('pronta', { nome: D.molti.nome }); }
    const prima = s.mis; let trattiene = e.k === 'buca' ? .8 : 0; this.segno(t, e);
    if (s.mpronta && !s.mis && !prima && t === D.molti.via) { s.mpronta = 0; s.multi = { n: 0 }; s.salva = max(s.salva, 9 * this.K.largo); this.dici('multi', { nome: D.molti.nome }); for (let j = 1; j < D.molti.palle; j++) this.fra(.3 + j * 1.1, ['palla']); trattiene &&= 1.6; }
    else if (t === D.avvio && !s.mis && !prima && !s.multi && w.libere.length === 1) { if (this.finalePronto) { this.comincia('fine'); trattiene = 2; } else if (this.libere.length) { if (D.tipo === 'contratti' && this.libere.length > 1) { s.fase = 'scelta'; this.dici('scelta'); return; } this.comincia(this.libere[s.tentate % this.libere.length]); trattiene = 1.9; } else this.comincia(floor(this.caso() * 5)); }
    if (e.k === 'buca') { this.fra(trattiene || .8, ['sputa', t]); if (t === D.avvio && D.porta) this.fra(trattiene + 1.6, ['alza', D.porta]); }
  }
  moltiplica() { if (this.s.molt < 6) this.s.molt++; this.dai(2000); this.dici('molt', { n: this.s.molt }); }
  persa(e) {
    const s = this.s, w = this.w; if (w.libere.length || s.attese.some(a => a[1][0] === 'palla')) { if (s.salva > 0) { this.fra(.4, ['palla']); this.dici('salvata'); } else if (w.libere.length === 1 && !s.attese.some(a => a[1][0] === 'palla') && s.multi) { s.multi = null; this.dici('multifine'); } return; }
    if (s.salva > 0 && !s.tilt) { s.salva = 0; s.usato = 1; w.metteInCorsia(); s.fase = 'lancio'; this.dici('salvata'); return; }
    const m = s.mis, d = this.dm; s.multi = null; if (m) { if (d.giri && m.k !== 'fine') { m.pos++; m.resta = m.ogni; if (m.pos > (d.peggio || 8)) this.fallita('palla'); } else if (d.aria && m.k !== 'fine' && m.aria > 26) m.aria -= 15; else this.fallita('palla'); }
    s.uBonus = s.tilt ? 0 : s.bonus * 300 * s.molt; s.uMolt = s.molt; s.punti += s.uBonus; s.fase = 'conto'; s.tf = 0; this.dici('persa', { bonus: s.uBonus, tilt: s.tilt });
  }
  prossima() { const s = this.s, w = this.w; if (s.extra > 0) { s.extra--; this.dici('ancora'); } else s.palla++; if (s.palla > this.K.palle) { s.palla = this.K.palle; s.fase = 'fine'; s.stelle = s.finale ? 3 : s.vinte >= 3 ? 2 : s.vinte ? 1 : 0; this.album.record = max(this.album.record, s.punti); this.dici('fine'); return; } Object.assign(s, { bonus: 0, molt: 1, mc: 0, alte: [], tilt: 0, avvisi: 0, usato: 0, salva: 0, fase: 'lancio' }); s.attese = []; w.spente = false; if (this.D.porta && this.w.gruppoGiu(this.D.porta)) this.w.alza(this.D.porta); for (const g of new Set(w.T.F.filter(f => f.k === 'cade' && f.gruppo !== this.D.porta).map(f => f.gruppo))) if (w.gruppoGiu(g)) w.alza(g); w.metteInCorsia(); }
  // un pezzetto di tempo (secondi veri): la fisica va sempre a passi uguali
  avanza(dt) {
    const s = this.s, w = this.w; if (s.fase === 'fine') return; this.res += dt; while (this.res >= DT) { this.res -= DT; w.passo(); if (w.ev.length) { const E = w.ev; w.ev = []; for (const e of E) this.evento(e); if (s.fase === 'fine') return; } }
    s.t += dt; if (s.fase === 'conto') { s.tf += dt; if (s.tf > 2.2) this.prossima(); return; } if (s.fase === 'scelta') return;
    const gira = s.fase === 'gioco' && w.palle.some(b => !b.prig && b.buca < 0 && !w.inCorsia(b)); if (s.salva > 0 && gira) s.salva = max(0, s.salva - dt);
    for (const a of [...s.attese]) if ((a[0] -= dt) <= 0) { const [c, x] = a[1]; let ok = true; if (c === 'sputa') { const b = w.palle.find(b => b.buca >= 0 && w.T.B[b.buca].tag === x); if (b && w.palle.some(q => q !== b && !q.prig && hypot(q.x - b.x, q.y - b.y) < 26)) ok = false; else w.sputa(x, .95 + this.caso() * .1, (this.caso() - .5) * .09); } else if (c === 'alza') ok = w.alza(x); else if (c === 'palla') { if (w.palle.some(b => w.inCorsia(b))) ok = false; else { const b = w.metteInCorsia(); b.y = 640; w.lancia(.45 + this.caso() * .4, b); this.dici('suono', { che: 'lancio', v: .7 }); } } if (ok) s.attese.splice(s.attese.indexOf(a), 1); else a[0] = .25; }
    const m = s.mis, d = this.dm; if (m && gira && !s.tilt) { m.t += dt; if (d.giri) { m.resta -= dt; if (m.resta <= 0) { m.pos++; m.resta = m.ogni; if (m.pos > (d.peggio || 8)) this.fallita('tempo'); else this.dici('ripassa', { pos: m.pos }); } } if (m.aria !== undefined && (m.aria -= dt) <= 0) this.fallita('aria'); if (d.luoghi && this.s.mis) { m.tempo -= dt; if (m.tempo <= 0) this.fallita('alba'); else if ((m.sta -= dt) <= 0) this.sposta(); } }
    // la palla non resta mai ferma da nessuna parte, tranne dove la tiene chi gioca
    for (const b of w.palle) { if (b.prig || b.buca >= 0 || b.via >= 0 || w.inCorsia(b)) { b.ferma = 0; continue; } const mosso = hypot(b.x - (b.fx ?? -99), b.y - (b.fy ?? -99)); if (mosso > 5) { b.fx = b.x; b.fy = b.y; b.ferma = 0; } else if (!w.P.some((q, i) => q.on && hypot(w.T.P[i].x - b.x, w.T.P[i].y - b.y) < 90) || s.tilt) { b.ferma += dt; if (b.ferma > 3) { b.vx += (this.caso() - .5) * 420; b.vy -= 160 + this.caso() * 200; b.ferma = 0; s.rip++; this.dici('sblocca'); } } }
    if (s.fase === 'gioco' && !s.usato && w.pronta() && w.libere.length === 1 && !s.attese.length) s.fase = 'lancio'; // tornata indietro nella corsia: si rilancia
  }
}
