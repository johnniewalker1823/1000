// Base dei giochi di memoria con foto vere: fotocamera, scelta dei fotogrammi, domande preparate dall'AI.
import { Tavolo, bt, esc, segue, quanto } from './tavolo.js';
import { ai } from './ai.js';
import { store } from './store.js';
export { bt, esc, ai };
const SCHEMA = { type: 'object', additionalProperties: false, required: ['domande'], properties: { domande: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['fotogramma', 'domanda', 'risposta_giusta', 'risposte_sbagliate', 'spiegazione'], properties: { fotogramma: { type: 'integer' }, domanda: { type: 'string' }, risposta_giusta: { type: 'string' }, risposte_sbagliate: { type: 'array', items: { type: 'string' } }, spiegazione: { type: 'string' } } } } } };
export const LATO = 1024;
// riduce un'immagine o un fotogramma a un canvas con il lato lungo dato
export function riduci(src, w, h, lato = LATO) { const k = Math.min(1, lato / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c; }
// quanto è nitida (variazione fra punti vicini) e una miniatura 8x8 per riconoscere le foto quasi uguali
export function misura(src, w, h) { const c = riduci(src, w, h, 160), W = c.width, d = c.getContext('2d').getImageData(0, 0, W, c.height).data, L = i => d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11; let s = 0, m = 0, n = 0; const mini = new Array(64).fill(0), cn = new Array(64).fill(0); for (let y = 1; y < c.height - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x, v = L(i), q = 4 * v - L(i - 1) - L(i + 1) - L(i - W) - L(i + W); s += q * q; m += v; n++; const b = Math.floor(y / c.height * 8) * 8 + Math.floor(x / W * 8); mini[b] += v; cn[b]++; } m /= n; return { nit: m < 18 || m > 242 ? 0 : s / n, mini: mini.map((v, i) => v / (cn[i] || 1)) }; }
export const diverso = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / 64;
export class Foto extends Tavolo {
  constructor(api) { super(api); this.foto = []; this.vd = document.createElement('video'); Object.assign(this.vd, { muted: true, playsInline: true }); this.vd.setAttribute('playsinline', ''); this.vd.style.cssText = 'width:100%;border-radius:12px;background:#000;max-height:calc(var(--pieno,100dvh)*.62);object-fit:cover'; this.s = { fase: 'inizio', p: 0, giuste: 0 }; this.disegna(); }
  salva() {} // le foto non si salvano: niente partita da riprendere
  get testaq() { return `<div class="testa"><b>${this.s.p}</b><span>${this.s.dom ? `Domanda ${Math.min(this.s.i + 1, this.s.dom.length)} di ${this.s.dom.length}` : ''}</span></div>`; }
  // fotocamera
  async apri() { this.s.fase = 'mira'; this.s.err = ''; this.disegna(); try { if (!navigator.mediaDevices) throw 0; const st = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }); if (this.over || this.chiuso || this.s.fase !== 'mira') return st.getTracks().forEach(t => t.stop()); this.st = st; this.vd.srcObject = st; await this.vd.play(); this.pronto = true; } catch (e) { this.spegni(); this.s.fase = 'inizio'; this.s.err = e?.name === 'NotAllowedError' ? 'Non ho il permesso di usare la fotocamera. Puoi darlo dalle impostazioni del sito in Chrome.' : 'Non riesco ad aprire la fotocamera.'; } this.disegna(); }
  spegni() { this.st?.getTracks().forEach(t => t.stop()); this.st = null; this.pronto = false; this.vd.srcObject = null; this.wl?.release().catch(() => {}); this.wl = null; }
  async sveglio() { try { this.wl = await navigator.wakeLock?.request('screen'); } catch { /* il telefono può rifiutare */ } }
  scatta() { const v = this.vd; return v.videoWidth ? riduci(v, v.videoWidth, v.videoHeight) : null; }
  dopo() { const p = this.el.querySelector('#vd'); if (p && this.vd.parentNode !== p) { p.append(this.vd); this.vd.play().catch(() => {}); } }
  // domande
  aggiungi(c, o = {}) { this.foto.push({ url: c.toDataURL('image/jpeg', .82), ...o }); }
  async pensa() {
    const s = this.s, n = this.quante; s.fase = 'pensa'; s.err = ''; this.disegna(); const una = this.foto.length === 1, liv = this.api.opt.livello;
    const testo = `Queste immagini servono per un gioco di memoria in italiano. ${una ? 'Chi gioca ha guardato questa scena per poco tempo e ora non la vede più.' : 'Chi gioca ha fatto una passeggiata: i fotogrammi sono in ordine di tempo. Ora non li vede più.'}
Prepara ${n} domande su ciò che si vede davvero, come: «Che cappello aveva il signore con la giacca rossa davanti al panificio?».
- Ogni domanda ha una sola risposta giusta, ben visibile e sicura, e tre risposte sbagliate dello stesso tipo, plausibili e chiaramente diverse da quella giusta.
- Indica persona, oggetto o luogo in modo che non si confonda con altri${una ? '' : ', e aggancia la domanda a un punto riconoscibile del percorso; non nominare i fotogrammi, chi gioca non sa che esistono. Usa più fotogrammi diversi possibile'}.
- Varia: colori, vestiti, oggetti in mano, posizioni, quantità piccole, insegne, animali, veicoli, azioni.
- Nessuna domanda deve rivelare la risposta di un'altra, né si deve poter rispondere senza aver guardato.
- Livello: ${{ facile: 'facile, cose grandi e in primo piano', medio: 'medio, elementi evidenti ma non centrali', difficile: 'difficile, dettagli secondari ma comunque leggibili nell’immagine' }[liv]}.
- Niente domande su targhe, documenti, nomi di persone, numeri civici o schermi, e niente ipotesi su identità, origine, salute o idee delle persone.
- Domande brevi, risposte di poche parole, spiegazione di una frase. Se le immagini offrono poco, fai meno domande ma sicure. «fotogramma» è il numero dell'immagine, da 1.`;
    try { const j = await ai.chiedi(testo, this.foto.map(f => f.url.split(',')[1]), SCHEMA); if (this.over || this.chiuso) return; const dom = (j.domande || []).map(d => { const g = String(d.risposta_giusta || '').trim(), sb = [...new Set((d.risposte_sbagliate || []).map(x => String(x).trim()))].filter(x => x && x.toLowerCase() !== g.toLowerCase()).slice(0, 3); return { t: d.domanda, g, o: this.r.shuffle([g, ...sb]), f: Math.max(0, Math.min(this.foto.length - 1, (d.fotogramma | 0) - 1)), sp: d.spiegazione }; }).filter(d => d.t && d.g && d.o.length > 1).slice(0, n); if (!dom.length) throw new Error('In queste immagini non c’era abbastanza da chiedere. Prova con altre.'); s.dom = dom; s.i = 0; s.fase = 'domande'; this.suono('forte'); }
    catch (e) { if (this.over || this.chiuso) return; s.fase = 'errore'; s.err = e.message; } this.disegna();
  }
  get quante() { return +this.api.opt.domande || 5; }
  a_riprova() { this.pensa(); } a_opzioni() { location.hash = '#/opzioni'; }
  a_avviso() { store.set('avvisofoto', true); this.disegna(); }
  a_risp(j) { const s = this.s, d = s.dom[s.i]; if (d.r !== undefined) return; d.r = +j; const ok = d.o[j] === d.g; if (ok) { s.giuste++; s.p += 100; } this.score = s.p; this.suono(ok ? 'si' : 'no'); }
  a_poi() { const s = this.s; if (++s.i >= s.dom.length) { const a = s.giuste / s.dom.length; this.suono('vinci'); this.fine(a >= .85 ? 3 : a >= .6 ? 2 : a >= .4 ? 1 : 0, [['Risposte giuste', `${s.giuste} su ${s.dom.length}`]], a >= .85 ? 'Non ti sfugge niente' : a >= .6 ? 'Occhio attento' : 'Avevi la testa altrove'); } }
  // schermate comuni; null = la disegna il gioco
  comune() {
    const s = this.s, e = s.err ? `<p style="color:var(--red);font-weight:700">${esc(s.err)}</p>` : '';
    if (!ai.puo('foto')) return `<div class="testa"></div><h2>Serve un’AI</h2><p>Le domande le inventa un’AI guardando le tue foto. Per usarla serve una chiave tua, che resta su questo telefono: si mette una volta sola nelle Opzioni.</p><p class="dim">Gli altri giochi di Mille non ne hanno bisogno.</p><div class="giu">${bt('Apri le Opzioni', 'opzioni', '', { c: 'c y' })}</div>`;
    if (!store.get('avvisofoto')) return `<div class="testa"></div><h2>Prima di iniziare</h2><p>Le foto vengono mandate a ${ai.nome('foto')}, che prepara le domande. Mille non le salva e non le manda ad altri.</p><p>Sta a te non inquadrare dati sensibili, tuoi o di altri: documenti, schermi, targhe, volti da vicino.</p><p class="dim">In Passeggiata puoi attivare «Rivedi prima di inviare» per togliere i fotogrammi che non vuoi mandare. Così però li rivedi, e il gioco diventa più facile.</p><div class="giu">${segue('avviso')}</div>`;
    if (s.fase === 'pensa') return `<div class="testa"></div><h2 style="margin-top:calc(var(--pieno,100dvh)*.3);text-align:center">L’AI sta guardando</h2><p class="dim" style="text-align:center">Di solito bastano pochi secondi, a volte un minuto. Intanto prova a ricordare.</p>`;
    if (s.fase === 'errore') return `<div class="testa"></div><h2>Non ha funzionato</h2>${e}<p class="dim">Le foto sono ancora qui finché non esci dal gioco.</p><div class="giu col">${bt('Riprova', 'riprova', '', { c: 'c y' })}${bt('Apri le Opzioni', 'opzioni', '', { c: 'c' })}</div>`;
    if (s.fase === 'domande') { const d = s.dom[s.i], f = d.r !== undefined, ancora = s.dom.slice(s.i + 1).some(x => x.f === d.f), ph = this.foto[d.f]; return this.testaq + `<h2 style="text-transform:none;line-height:1.05;margin-top:8px">${esc(d.t)}</h2><div class="col">${d.o.map((o, j) => bt(esc(o), 'risp', j, { c: f ? (o === d.g ? 'm' : j === d.r ? 'r' : '') : '', off: f && o !== d.g && j !== d.r })).join('')}</div>${f ? `<p>${esc(d.sp || '')}</p>${ancora ? '<p class="dim">La foto la vedi più avanti: c’è ancora una domanda che la riguarda.</p>' : `<img src="${ph.url}" alt="La foto della domanda" style="border-radius:12px;max-height:calc(var(--pieno,100dvh)*.6);object-fit:contain">${ph.cr ? `<p class="dim pic">${esc(ph.cr)}</p>` : ''}`}<div class="fondo giu">${segue('poi', quanto(d.o[d.r] === d.g, d.sp) + (ancora ? 0 : 2.5))}</div>` : ''}`; }
    this.errore = e; return null;
  }
  html() { return this.comune() ?? this.pagina_(); }
  mossa() { const s = this.s; if (s.fase === 'domande') { const d = s.dom[s.i]; return d.r !== undefined ? ['poi'] : ['risp', this.r() < .7 ? d.o.indexOf(d.g) : 0]; } return ai.puo('foto') ? this.auto?.() || ['niente'] : ['niente']; }
  stop() { this.chiuso = true; this.spegni(); super.stop(); }
}
