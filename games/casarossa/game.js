import { Tavolo, bt, esc } from '../../js/tavolo.js';
import { viso } from '../../js/illustra.js';
import { crea, magro, passi, vuota, segna, risolvi, frase, chi, voce, LIVELLI } from './logica.js';
import { fig, segnoCat } from './disegni.js';
const X = c => `<svg class="cr-x" viewBox="0 0 24 24"><path d="M6 6L18 18M18 6L6 18" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/></svg>`, V = '<svg class="cr-v" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2f7a4c"/><path d="M6.500 12.500L10.500 16.500L17.500 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DIM = l => { const [K, n] = LIVELLI[l - 1]; return `${n} persone, ${K} categorie`; };
// l'esempio risolto della spiegazione
const ES = { n: 3, C: [{ id: 'chi', n: 'Persona', voci: [['Anna', 'Anna', 'v:Anna'], ['Bruno', 'Bruno', 'v:Bruno'], ['Carla', 'Carla', 'v:Carla']] }, { id: 'casa', n: 'Casa', v: 'abita', voci: [['nella casa rossa', 'rossa', 'c:casa:#d2452f'], ['nella casa gialla', 'gialla', 'c:casa:#e8b32c'], ['nella casa verde', 'verde', 'c:casa:#4f9a5c']] }], I: [] };
const LEZ = [
  ['Tre persone, tre case. Chi abita dove? A sinistra ci sono le persone, in alto le case.', {}, null],
  ['Primo indizio. In quell’incontro va una croce: basta un tocco.', { '1,3': -1 }, 'Bruno non abita nella casa rossa.'],
  ['Secondo indizio. È una cosa sicura: due tocchi, e compare il segno verde.', { '1,3': -1, '2,5': 1 }, 'Carla abita nella casa verde.'],
  ['Se la casa verde è di Carla, non è di nessun altro, e Carla non ha altre case. Queste croci si mettono da sole.', { '1,3': -1, '2,5': 1, '0,5': -2, '1,5': -2, '2,3': -2, '2,4': -2 }, null],
  ['Adesso guarda la riga di Bruno: resta una sola casella libera. Bruno abita nella casa gialla, e ad Anna resta la rossa.', { '1,3': -1, '2,5': 1, '0,5': -2, '1,5': -2, '2,3': -2, '2,4': -2, '1,4': 1, '0,4': -2, '0,3': 1 }, null],
  ['Con più categorie ci sono più tabelle: persone e case, persone e animali, case e animali. Se Anna abita nella casa rossa e nella casa rossa c’è il gatto, il gatto è di Anna.', null, null]];
const CSS = `<style>
.foglio.cr{padding-bottom:0}.cr>.cr-g{flex:1 0 auto!important;height:calc(100% - 8px);display:grid;gap:7px;grid-template-rows:44px auto auto minmax(96px,1fr) 46px;margin-bottom:0!important;max-width:560px}
.cr-h{display:flex;align-items:center;gap:8px;padding-right:58px;min-width:0}.cr-h h2{font-size:21px;line-height:1.02;min-width:0}
.cr-mi{display:grid;gap:5px;grid-template-columns:repeat(var(--q),minmax(0,1fr))}.cr-mi button{height:44px;border-radius:7px;background:var(--up);display:flex;align-items:center;justify-content:center;gap:4px;padding:0;min-width:0;touch-action:manipulation}.cr-mi button.on{background:#f4e9cf;box-shadow:0 0 0 2.5px var(--yel)}.cr-mi button.lu:not(.on){box-shadow:0 0 0 2px var(--yel)}.cr-mi button>span{display:grid;gap:1px}.cr-mi svg{display:block}
.cr-t{display:grid;grid-template-columns:78px repeat(var(--n),minmax(0,1fr));gap:2px;background:#cdbb92;border-radius:8px;padding:2px;color:#2a2118}
.cr-t>div,.cr-t>button{background:#f4e9cf;min-width:0;border-radius:3px}.cr-co{position:relative;font:700 14px/1 Body,sans-serif;color:#6b5a40;overflow:hidden}.cr-co i{position:absolute;font-style:normal}.cr-co i:first-of-type{right:4px;top:6px}.cr-co i:last-of-type{left:4px;bottom:6px}.cr-co svg{position:absolute;inset:0;width:100%;height:100%}
.cr-c{height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:700 16px/1 Display,sans-serif;letter-spacing:.01em;white-space:nowrap}.cr-c.pi{font-size:14px;letter-spacing:-.02em}.cr-r{display:flex;align-items:center;gap:4px;padding:0 2px 0 3px;font:700 16px/1 Display,sans-serif;white-space:nowrap;overflow:hidden}.cr-r svg,.cr-c svg,.cr-r .vs{flex:none}
.cr-lu{background:#ffdf8a!important}.cr-ce{height:44px;padding:0;display:flex;align-items:center;justify-content:center;touch-action:manipulation}.cr-ce.fi{background:#fbf1da}.cr-ce:active{background:#ffe9a8}.cr-ce.ag{box-shadow:inset 0 0 0 3px #e0962a;background:#fff3c8}.cr-ce.er{background:#f3b6a6;box-shadow:inset 0 0 0 3px #c2412c}
.cr-x{width:24px;height:24px}.cr-v{width:32px;height:32px}.cr-ce.nu svg{animation:cr-n .22s}@keyframes cr-n{from{transform:scale(.3)}}
.cr-p{background:#f4e9cf;color:#2a2118;border-radius:8px;overflow-y:auto;touch-action:pan-y;padding:4px 6px;min-height:0}
.cr-i{display:grid;grid-template-columns:40px 1fr;align-items:center;border-bottom:1px solid #2a211822;border-radius:6px}.cr-i:last-child{border:0}.cr-i.on{background:#ffdf8a}.cr-i button{touch-action:manipulation;color:inherit}.cr-i .k{height:44px;display:flex;align-items:center;justify-content:center;padding:0}.cr-i .k b{width:28px;height:28px;border-radius:50%;border:2px solid #6b5a40;font:800 17px/24px Display,sans-serif;text-align:center;color:#6b5a40}.cr-i.fa .k b{background:#2f7a4c;border-color:#2f7a4c;color:#fff}.cr-i .f{text-align:left;font:400 16px/1.27 Body,sans-serif;padding:6px 4px 6px 2px;min-height:44px}.cr-i.fa .f{opacity:.5}
.cr-ai{padding:6px 6px 8px;font-size:16px;line-height:1.35}.cr-ai b{display:block;font:800 20px/1.1 Display,sans-serif;margin-bottom:4px;color:#9c5a00}.cr-ai q{display:block;font-weight:700;margin:4px 0 6px;padding-left:9px;border-left:3px solid #e0962a;quotes:none}.cr-ai .no{color:#a8321e}
.cr-az{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.cr-az .tb{min-height:46px;padding:2px 3px;text-align:center;font-size:15px}
.cr-pg{background:#f4e9cf;color:#2a2118;border-radius:6px;padding:14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 3px 12px #0007}.cr-pg h2{font-size:28px;text-align:center}.cr-pg p{font-size:17px}.cr-pg h3{font-size:20px;border-bottom:1.5px solid #2a211844;padding-bottom:4px}
.cr-le{display:grid;gap:6px;border-top:1px solid #2a211822;padding-top:8px}.cr-le>b{font-size:15px}.cr-le>div{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:4px}.cr-le span.o{display:flex;flex-direction:column;align-items:center;gap:2px;font:700 15px/1 Display,sans-serif;white-space:nowrap}
.cr-ol{display:flex;flex-direction:column;gap:9px;margin:0;padding:0;list-style:none}.cr-ol li{display:grid;grid-template-columns:30px 1fr;gap:6px;font-size:17px;line-height:1.35}.cr-ol li b{width:28px;height:28px;border-radius:50%;border:2px solid #6b5a40;font:800 17px/24px Display,sans-serif;text-align:center;color:#6b5a40}
.cr-lv{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.cr-lv button{min-height:52px;border-radius:7px;background:#fffaf0;border:1.5px solid #2a211840;color:#2a2118;font:800 24px/1 Display,sans-serif}.cr-lv button.on{background:var(--yel);border-color:#2a2118}
.cr-so{display:grid;gap:7px}.cr-so>div{display:grid;grid-template-columns:60px 1fr;gap:6px;align-items:center;background:#fffaf0;border-radius:8px;padding:7px}.cr-so .chi{display:flex;flex-direction:column;align-items:center;font-weight:700;font-size:15px}.cr-so .co{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 6px}.cr-so .co>span{display:grid;grid-template-columns:30px 1fr;gap:5px;align-items:center;font-size:15px;line-height:1.15}
.cr-due{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cr-due .tb{text-align:center}
@media (min-height:768px) and (orientation:portrait){.cr>.cr-g{gap:10px}.cr-ce{height:50px}.cr-c{height:60px}}
@media (orientation:landscape) and (max-height:560px){.foglio.cr{padding:6px 12px 8px}.cr>.cr-g{max-width:none;height:calc(100% - 8px);grid-template:44px auto minmax(0,1fr) 46px/minmax(0,1.1fr) minmax(0,1fr);grid-template-areas:"h m" "t m" "t p" "t a";gap:5px 12px}.cr-h{grid-area:h;padding-right:0}.cr-mi{grid-area:m;padding-right:52px;align-self:start}.cr-t{grid-area:t;align-self:start}.cr-p{grid-area:p}.cr-az{grid-area:a}.cr-ce{height:43px}.cr-c{height:48px}.cr-so{grid-template-columns:1fr 1fr}.cr-lv{grid-template-columns:repeat(10,1fr)}}
</style>`;
export default class extends Tavolo {
  constructor(api) { super(api); this.el.classList.add('cr'); this.avvia(); this.score = this.s.pt || 0; if (this.s.pagina === 'prepara') this.prepara(this.s.cerca || 1); }
  nuova() { return { pagina: 'indice', liv: this.api.load('liv') || 1, pt: 0, fatti: 0, puliti: 0, aiu: 0, evita: [], passo: 0 }; }
  vai(p) { this.s.pagina = this.s.fase = p; }
  // ---- stato della tabella: ciò che è stato segnato più le croci automatiche
  get tutto() {
    const s = this.s, Q = s.Q, k = JSON.stringify(s.M) + this.api.opt.croci; if (this.mk === k && this.mQ === Q) return this.mm; const M = vuota(Q), n = Q.n, K = Q.C.length, N = n * K;
    for (const [q, v] of Object.entries(s.M)) { const [a, b] = q.split(',').map(Number); M[a * N + b] = M[b * N + a] = v; }
    if (this.api.opt.croci !== 'no') { const tutte = this.api.opt.croci === 'tutte'; for (let g = 0; g < 12; g++) { let q = 0; const met = (a, b, v) => { if ((a / n | 0) !== (b / n | 0) && !M[a * N + b]) { M[a * N + b] = M[b * N + a] = v; q++; } };
      for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) if (M[a * N + b] === 1) { for (let j = 0; j < n; j++) met(a, (b / n | 0) * n + j, -1); if (tutte) for (let x = 0; x < N; x++) if (M[b * N + x]) met(a, x, M[b * N + x]); } if (!q || !tutte && g) break; } }
    this.mk = k; this.mQ = Q; return this.mm = M;
  }
  giusto(a, b) { const Q = this.s.Q, n = Q.n, p = x => { const c = x / n | 0; return Q.S.findIndex(r => r[c] === x % n); }; return p(a) === p(b) ? 1 : -1; }
  sbagli() { return Object.entries(this.s.M).filter(([k, v]) => this.giusto(...k.split(',').map(Number)) !== v).map(x => x[0]); }
  // ---- comandi
  a_nuovo() { if (!this.api.load('visto')) return this.a_come(); this.avvio(this.s.liv); }
  a_come() { this.s.passo = 0; this.vai('come'); }
  a_avanti() { const s = this.s; if (++s.passo >= LEZ.length) { s.passo = 0; this.api.save('visto', 1); this.vai('indice'); this.avvio(s.liv); } this.suono('carta'); }
  a_dietro() { const s = this.s; if (s.passo) s.passo--; else this.vai(s.Q && !s.fatto ? 'indizi' : 'indice'); }
  a_liv(v) { this.s.liv = +v; }
  avvio(l) { const s = this.s; s.cerca = l; this.vai('prepara'); setTimeout(() => this.prepara(l), 30); }
  // si genera a pezzetti, così lo schermo non si blocca
  prepara(l) { if (this.over || this.s.pagina !== 'prepara') return; const Q = crea(l, this.r, this.s.evita, 1); if (!Q) return setTimeout(() => this.prepara(l), 12); this.monta(magro(Q)); this.salva(); this.disegna(); }
  monta(Q) { const s = this.s; Object.assign(s, { Q, M: {}, sel: [0, 1], ind: -1, usati: [], ag: null, er: [], st: [], aiQ: 0, fatto: 0, avv: '' }); s.evita = [Q.tema, ...s.evita].slice(0, 5); this.vai('indizi'); }
  a_tabella() { this.vai('gioco'); } a_leggi() { this.vai('indizi'); }
  a_coppia(v) { const s = this.s; s.sel = v.split(',').map(Number); if (s.avv && !s.er.length) s.avv = ''; }
  a_indizio(v) { const s = this.s, i = +v; if (s.ind === i) { s.ind = -1; return; } s.ind = i; const k = s.Q.I[i], n = s.Q.n, c = x => x / n | 0; let p; if (k.o !== undefined) p = [c(k.v[0]), k.o]; else if (k.t === 'coppia') p = [c(k.v[0]), c(k.v[2])]; else p = [c(k.v[0]), c(k.v[1])]; if (p[0] !== p[1]) s.sel = p.sort((a, b) => a - b); }
  a_usato(v) { const s = this.s, i = +v; s.usati = s.usati.includes(i) ? s.usati.filter(x => x !== i) : [...s.usati, i]; }
  a_cella(v) {
    const s = this.s, Q = s.Q, n = Q.n, N = n * Q.C.length, [a, b] = v.split(',').map(Number), man = s.M[v] || 0, tu = this.tutto[a * N + b]; s.er = []; s.ag = null; s.avv = '';
    if (!man && tu) { s.avv = tu < 0 ? 'Questa croce viene da un segno già messo. Per toglierla, togli quel segno.' : 'Questo segno si ricava da altri due. Per toglierlo, cambia quelli.'; this.suono('no'); return; }
    s.st.push(JSON.stringify(s.M)); if (s.st.length > 60) s.st.shift(); const nu = man === 0 ? -1 : man === -1 ? 1 : 0; delete s.M[v];
    if (nu === 1) for (const k of Object.keys(s.M)) { if (s.M[k] !== 1) continue; const [x, y] = k.split(',').map(Number), cc = z => z / n | 0; if (cc(x) === cc(a) && cc(y) === cc(b) && (x === a || y === b)) delete s.M[k]; } // un solo sì per fila
    if (nu) s.M[v] = nu; this.nu = v; this.suono(nu === 1 ? 'si' : 'carta'); this.vedi();
  }
  vedi() { // tutte le persone hanno tutto?
    const s = this.s, Q = s.Q, n = Q.n, N = n * Q.C.length, M = this.tutto; for (let a = 0; a < n; a++) for (let c = 1; c < Q.C.length; c++) { let q = 0; for (let j = 0; j < n; j++) if (M[a * N + c * n + j] === 1) q++; if (q !== 1) return; }
    if (this.sbagli().length) { s.avv = 'La tabella è piena, ma qualcosa non torna. «Controlla» mostra dove.'; this.suono('no'); return; }
    s.fatto = 1; const l = Q.liv, p = Math.max(20, l * 100 - s.aiQ * 25); s.pt += p; this.score = s.pt; s.fatti++; s.aiu += s.aiQ; if (!s.aiQ) s.puliti++; s.lp = l; if (s.liv === l) { s.liv = s.aiQ < 2 ? Math.min(10, l + 1) : s.aiQ > 6 ? Math.max(1, l - 1) : l; } this.api.save('liv', s.liv); this.api.save('tot', (this.api.load('tot') || 0) + 1); this.vai('risolto'); this.suono('vinci');
  }
  a_annulla() { const s = this.s, q = s.st.pop(); if (q) { s.M = JSON.parse(q); s.er = []; s.ag = null; s.avv = ''; } }
  a_controlla() { const s = this.s, E = this.sbagli(); s.ag = null; if (!E.length) { s.avv = Object.keys(s.M).length ? 'Fin qui è tutto giusto.' : 'Non c’è ancora niente da controllare.'; this.suono('si'); return; } s.aiQ++; s.er = E; s.avv = E.length === 1 ? 'Una casella è sbagliata: è quella rossa.' : `${E.length} caselle sono sbagliate: sono quelle rosse.`; if (!E.some(k => this.inVista(k))) this.mostra(E[0]); this.suono('no'); }
  inVista(k) { const n = this.s.Q.n, [a, b] = k.split(',').map(x => +x / n | 0); return this.s.sel[0] === a && this.s.sel[1] === b; }
  mostra(k) { const n = this.s.Q.n; this.s.sel = k.split(',').map(x => +x / n | 0).sort((a, b) => a - b); }
  // l'aiuto: prima dove guardare, poi perché, infine lo segna
  a_aiuto() {
    const s = this.s, Q = s.Q, E = this.sbagli(); s.avv = ''; if (E.length) { s.er = E.slice(0, 1); s.ag = { e: 1 }; this.mostra(E[0]); s.aiQ++; return; }
    if (s.ag?.F) { if (s.ag.l === 0) { s.ag.l = 1; s.aiQ++; return; } s.st.push(JSON.stringify(s.M)); for (const [a, b, v] of s.ag.F) { const k = a < b ? `${a},${b}` : `${b},${a}`; if (!this.tutto[a * Q.n * Q.C.length + b]) s.M[k] = v; } this.nu = s.ag.F.map(f => `${Math.min(f[0], f[1])},${Math.max(f[0], f[1])}`).join(' '); if (s.ag.i >= 0 && !s.usati.includes(s.ag.i) && this.finito(s.ag.i)) s.usati.push(s.ag.i); s.ag = null; this.suono('si'); this.vedi(); return; }
    const [p] = passi(Q, this.tutto, 4); if (!p) return; s.aiQ++; s.ag = { l: 0, i: p.i, t: p.t(), F: p.F, tipo: p.tipo }; if (p.i >= 0) s.ind = p.i; else s.ind = -1; this.mostra(p.F[0].slice(0, 2).join(','));
  }
  // un indizio è esaurito quando da solo non dà più niente
  finito(i) { const Q = this.s.Q; return !passi({ ...Q, I: [Q.I[i]] }, this.tutto, 4, 0).some(p => p.i === 0); }
  a_chiudi() { const s = this.s; s.ag = null; s.er = []; s.avv = ''; }
  a_soluzione() { const s = this.s, Q = s.Q, n = Q.n; s.arreso = 1; s.fatto = 1; s.M = {}; Q.S.forEach((r, i) => r.forEach((j, c) => { if (c) s.M[`${i},${c * n + j}`] = 1; })); this.vai('risolto'); }
  a_altro() { const s = this.s; s.arreso = 0; this.avvio(s.liv); }
  a_indice() { this.vai('indice'); }
  a_basta() { const s = this.s, q = s.fatti; this.fine(!q ? 0 : s.puliti >= q * .7 ? 3 : s.puliti >= q * .3 ? 2 : 1, [['Quesiti risolti', q], ['Senza aiuti', s.puliti], ['Aiuti chiesti', s.aiu], ['Livello raggiunto', s.liv]], q === 1 ? 'Un quesito risolto' : `${q} quesiti risolti`); }
  // ---- pagine
  html() { return CSS + this['pag_' + this.s.pagina](); }
  pag_indice() {
    const s = this.s, t = this.api.load('tot') || 0; return `<h2 style="padding-right:58px;min-height:40px">Chi abita nella casa rossa?</h2>${s.Q && !s.fatto ? bt(`Riprendi<small>${esc(s.Q.nome)}, livello ${s.Q.liv}</small>`, 'leggi', '', { c: 'm c' }) : ''}${bt(`Nuovo quesito<small>Livello ${s.liv}: ${DIM(s.liv)}</small>`, 'nuovo', '', { c: 'y c' })}<div class="cr-pg"><div style="display:flex;justify-content:center;gap:4px">${['#e8b32c', '#d2452f', '#5aa9d6'].map(c => fig('c:casa:' + c, 62)).join('')}</div><h3>Livello</h3><div class="cr-lv">${LIVELLI.map((_, i) => `<button data-a="liv" data-v="${i + 1}" class="${s.liv === i + 1 ? 'on' : ''}" aria-label="Livello ${i + 1}">${i + 1}</button>`).join('')}</div><p style="font-size:16px">Se risolvi con al massimo un aiuto, il livello sale da solo.${t ? ` Quesiti risolti finora: ${t}.` : ''}</p></div>${bt('Come si fa, con un esempio', 'come', '', { c: 'c' })}${s.fatti ? bt('Basta così', 'basta', '', { c: 'c' }) : ''}`;
  }
  pag_prepara() { return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:300px;text-align:center"><div>${['#e8b32c', '#d2452f', '#4f9a5c', '#5aa9d6'].map(c => fig('c:casa:' + c, 54)).join('')}</div><p>Preparo un quesito nuovo, con una sola soluzione.</p></div>`; }
  pag_come() {
    const s = this.s, [t, M, q] = LEZ[s.passo], u = s.passo === LEZ.length - 1; const g = u ? `<div style="display:grid;gap:12px;justify-items:center;padding:12px 0">${[['v:Anna', 'c:casa:#d2452f'], ['c:casa:#d2452f', 'e:🐱'], ['v:Anna', 'e:🐱']].map((x, i) => `<div style="display:flex;align-items:center;gap:14px">${fig(x[0], 56)}<span style="width:34px">${V}</span>${fig(x[1], 56)}<b style="width:70px">${['un indizio', 'un altro', 'quindi…'][i]}</b></div>`).join('')}</div>` : this.tab(ES, 0, 1, (a, b) => M[a + ',' + b] || 0, {}, 1);
    return `<h2 style="padding-right:58px;min-height:40px">Come si fa</h2><div class="cr-pg" style="flex:1 0 auto;justify-content:center"><div style="min-height:52px;display:flex;align-items:center;justify-content:center"><b style="font-size:18px;text-align:center">${q ? '«' + q + '»' : ''}</b></div>${g}<p style="min-height:100px">${t}</p></div><div class="cr-due fondo">${bt('Indietro', 'dietro', '', { c: 'c' })}${bt(u ? 'Comincia' : 'Avanti', 'avanti', '', { c: 'y c' })}</div>`;
  }
  pag_indizi() {
    const s = this.s, Q = s.Q, in_ = !Object.keys(s.M).length; return `<h2 style="padding-right:58px;min-height:44px;font-size:26px;line-height:1.02">${esc(Q.dom)}</h2><div class="cr-pg"><p>${esc(Q.apri)}</p><div style="display:flex;justify-content:space-around">${Q.C[0].voci.map(v => `<span style="display:flex;flex-direction:column;align-items:center;font-weight:700">${viso(v[0], 54)}${v[0]}</span>`).join('')}</div>${Q.C.slice(1).map(c => `<div class="cr-le"><b>${c.n}</b><div style="--n:${Q.n}">${c.voci.map(v => `<span class="o">${fig(v[2], 32)}${esc(v[1])}</span>`).join('')}</div></div>`).join('')}<h3>Gli indizi</h3><ol class="cr-ol">${Q.I.map((k, i) => `<li><b>${i + 1}</b><span${s.usati.includes(i) ? ' style="opacity:.5"' : ''}>${esc(k.s)}</span></li>`).join('')}</ol><p style="font-size:16px;color:#6b5a40">A ogni persona spetta una sola voce per categoria, e nessuna voce si ripete.</p></div>${bt('Mostrami la soluzione', 'soluzione', '', { c: 'c' })}<div class="cr-due fondo">${bt('Menu', 'indice', '', { c: 'c' })}${bt(in_ ? 'Alla tabella' : 'Torna alla tabella', 'tabella', '', { c: 'y c' })}</div>`;
  }
  // la tabella grande: righe della categoria a, colonne della b
  tab(Q, ca, cb, val, o = {}, fissa = 0) {
    const n = Q.n, A = Q.C[ca], B = Q.C[cb], lu = o.lu || [], R = Array.from({ length: n }, (_, i) => i), tg = fissa ? 'div' : 'button';
    return `<div class="cr-t" style="--n:${n}"><div class="cr-co"><svg viewBox="0 0 10 10" preserveAspectRatio="none"><path d="M0 0L10 10" stroke="#cdbb92" stroke-width=".3"/></svg><i>${B.n.slice(0, 9)}</i><i>${A.n.slice(0, 9)}</i></div>${R.map(j => `<div class="cr-c${B.voci[j][1].length > (n > 4 ? 6 : 8) ? ' pi' : ''}${lu.includes(cb * n + j) ? ' cr-lu' : ''}">${fig(B.voci[j][2], 30)}${esc(B.voci[j][1])}</div>`).join('')}${R.map(i => { const a = ca * n + i, v = A.voci[i]; return `<div class="cr-r${lu.includes(a) ? ' cr-lu' : ''}" ${v[1].length > 5 ? 'style="font-size:14px;letter-spacing:-.02em"' : ''}>${fig(v[2], v[1].length > 7 ? 24 : v[1].length > 5 ? 28 : 30)}${esc(v[1])}</div>` + R.map(j => { const b = cb * n + j, k = a + ',' + b, q = val(a, b); return `<${tg} class="cr-ce${lu.includes(a) || lu.includes(b) ? ' fi' : ''}${o.ag?.includes(k) ? ' ag' : ''}${o.er?.includes(k) ? ' er' : ''}${o.nu?.includes(k) ? ' nu' : ''}"${fissa ? '' : ` data-a="cella" data-v="${k}" aria-label="${esc(v[1])}, ${esc(B.voci[j][1])}: ${q === 1 ? 'sì' : q ? 'no' : 'vuota'}"`}>${q === 1 || q === 2 ? V : q === -1 ? X('#a8321e') : q === -2 ? X('#c3a98a') : ''}</${tg}>`; }).join(''); }).join('')}</div>`;
  }
  pag_gioco() {
    const s = this.s, Q = s.Q, n = Q.n, K = Q.C.length, N = n * K, M = this.tutto, val = (a, b) => { const v = M[a * N + b]; return !v ? 0 : s.M[a + ',' + b] ? v : v * 2; }, k = Q.I[s.ind], lu = k && k.v || [], CP = []; for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) CP.push([a, b]);
    const ag = s.ag?.F ? s.ag.F.map(f => `${Math.min(f[0], f[1])},${Math.max(f[0], f[1])}`) : [], nu = (this.nu || '').split(' '); this.nu = ''; const hot = ag.length ? ag : s.er;
    const mini = CP.map(([a, b]) => { const u = 36 / n, on = s.sel[0] === a && s.sel[1] === b; let g = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = M[(a * n + i) * N + b * n + j]; g += `<rect x="${j * u + .5}" y="${i * u + .5}" width="${u - 1}" height="${u - 1}" fill="${v === 1 ? '#3fae6c' : v ? on ? '#d8b8a0' : '#7a5248' : on ? '#fffaf0' : '#2f5c5c'}"/>`; } return `<button data-a="coppia" data-v="${a},${b}" class="${on ? 'on' : ''}${hot.some(q => { const [x, y] = q.split(','); return (x / n | 0) === a && (y / n | 0) === b; }) ? ' lu' : ''}" aria-label="${Q.C[a].n} e ${Q.C[b].n}"><svg viewBox="0 0 36 36" width="34" height="34">${g}</svg>${K < 5 || 1 ? `<span>${segnoCat(Q.C[a], 18)}${segnoCat(Q.C[b], 18)}</span>` : ''}</button>`; }).join('');
    const p = s.ag ? this.aiutoTesto() : s.avv ? `<div class="cr-ai"><b>${s.er.length ? 'Controllo' : 'Un momento'}</b>${esc(s.avv)}</div>` : Q.I.map((k, i) => `<div class="cr-i${s.ind === i ? ' on' : ''}${s.usati.includes(i) ? ' fa' : ''}" id="ci${i}"><button class="k" data-a="usato" data-v="${i}" aria-label="Indizio ${i + 1} già usato"><b>${s.usati.includes(i) ? '✓' : i + 1}</b></button><button class="f" data-a="indizio" data-v="${i}">${esc(k.s)}</button></div>`).join('');
    return `<div class="cr-g"><div class="cr-h"><h2>${esc(Q.dom)}</h2></div><div class="cr-mi" style="--q:${K === 5 ? 5 : CP.length}">${mini}</div>${this.tab(Q, s.sel[0], s.sel[1], val, { lu, ag, er: s.er, nu })}<div class="cr-p">${p}</div><div class="cr-az">${bt('Annulla', 'annulla', '', { off: !s.st.length })}${s.ag || s.avv ? bt('Indizi', 'chiudi') : bt('Leggi', 'leggi')}${bt('Controlla', 'controlla')}${bt(s.ag?.F ? s.ag.l ? 'Segna tu' : 'Perché?' : 'Aiuto', 'aiuto', '', { c: 'y' })}</div></div>`;
  }
  aiutoTesto() {
    const s = this.s, g = s.ag, Q = s.Q;
    if (g.e) { const [a, b] = s.er[0]?.split(',').map(Number) || []; return `<div class="cr-ai"><b class="no">Prima c’è un errore</b>${a === undefined ? '' : `La casella rossa dice che ${esc(frase(Q, a, b, this.s.M[s.er[0]] < 0))}. Non è vero: tocca la casella per cambiarla, e da lì si riparte.`}</div>`; }
    const dove = `${Q.C[s.sel[0]].n} e ${Q.C[s.sel[1]].n}`.toLowerCase();
    if (!g.l) return `<div class="cr-ai"><b>${g.i >= 0 ? `Guarda l’indizio ${g.i + 1}` : `Basta la tabella`}</b>${g.i >= 0 ? `<q>${esc(Q.I[g.i].s)}</q>Serve per ciò che ha il bordo arancione, nella tabella ${dove}.` : g.tipo === 'insieme' || g.tipo === 'niente' ? `Non serve un indizio nuovo: metti insieme due tabelle. Il bordo arancione è in ${dove}.` : `Non serve un indizio nuovo: guarda bene la fila con il bordo arancione, nella tabella ${dove}.`}</div>`;
    return `<div class="cr-ai"><b>Perché</b>${g.i >= 0 ? `<q>${esc(Q.I[g.i].s)}</q>` : ''}${esc(g.t)}.</div>`;
  }
  pag_risolto() {
    const s = this.s, Q = s.Q; return `<h2 style="padding-right:58px;min-height:40px">${s.arreso ? 'Ecco la soluzione' : 'Risolto!'}</h2><div class="cr-pg"><p style="font-weight:700">${esc(Q.dom)}</p><div class="cr-so">${Q.S.map((r, i) => `<div><span class="chi">${viso(Q.C[0].voci[i][0], 48)}${Q.C[0].voci[i][0]}</span><div class="co">${r.map((j, c) => c ? `<span>${fig(Q.C[c].voci[j][2], 30)}${esc(Q.C[c].voci[j][0])}</span>` : '').join('')}</div></div>`).join('')}</div><p style="font-size:16px">${s.arreso ? '' : s.aiQ ? `Aiuti usati: ${s.aiQ}. ` : 'Senza nessun aiuto. '}${s.liv > Q.liv ? `Adesso passi al livello ${s.liv}: ${DIM(s.liv)}.` : ''}</p></div><div class="cr-due fondo">${bt('Basta così', 'basta', '', { c: 'c' })}${bt('Un altro quesito', 'altro', '', { c: 'y c' })}</div>`;
  }
  dopo() { const s = this.s, p = this.el.querySelector('.cr-p'); if (!p) return; if (!s.ag && !s.avv) { p.scrollTop = this.sc || 0; const e = this.el.querySelector('.cr-i.on'); if (e && this.ui_ !== s.ind) { const a = e.offsetTop - p.offsetTop; if (a < p.scrollTop || a + e.offsetHeight > p.scrollTop + p.clientHeight) p.scrollTop = Math.max(0, a - 6); } this.ui_ = s.ind; p.onscroll = () => { this.sc = p.scrollTop; }; } }
  // ---- giocatore automatico
  mossa() {
    const s = this.s; if (s.pagina === 'indice') return s.fatti > 1 ? ['basta'] : ['nuovo']; if (s.pagina === 'come') return ['avanti']; if (s.pagina === 'prepara') return; if (s.pagina === 'indizi') return ['tabella']; if (s.pagina === 'risolto') return s.fatti > 1 ? ['basta'] : ['altro'];
    const Q = s.Q, n = Q.n, N = n * Q.C.length, M = this.tutto; if (!s.st.length && s.ind < 0) return ['indizio', '0']; if (s.st.length === 1 && !s.ag && !s.aiQ) return ['aiuto', '']; if (s.ag?.F) return ['aiuto', ''];
    for (let c = 1; c < Q.C.length; c++) for (let i = 0; i < n; i++) { const a = i, b = c * n + Q.S[i][c]; if (M[a * N + b] !== 1) return s.sel[0] === 0 && s.sel[1] === c ? ['cella', a + ',' + b] : ['coppia', '0,' + c]; }
  }
}
