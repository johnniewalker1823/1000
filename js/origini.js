// «Com'è nato»: nella scheda di ogni gioco, a che cosa si ispira e basta. I testi stanno in dati/origini.json: id → { da: ispirazione }, vuoto se non c'è un'opera dietro.
// La versione lunga NON sta qui né altrove nel progetto, che è pubblico: è in una pagina privata di chi gioca. Per rimetterla basta aggiungere «nota» alle voci. ATTIVO è l'interruttore generale.
import { store } from './store.js';
const ATTIVO = true;
let T = null; const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const origini = {
  attivo: ATTIVO, get mostra() { return ATTIVO && store.get('origini', true); }, metti(v) { store.set('origini', v); this.carica(); },
  carica() { return ATTIVO ? T ||= fetch('dati/origini.json').then(r => r.json()).then(j => T = j).catch(() => T = null) : null; },
  html(id) { const q = this.mostra && T && T[id]; return q?.da || q?.nota ? `<div class="nato"><b>Com’è nato</b>${q.da ? `<p><span>Ispirato a</span> ${esc(q.da)}</p>` : ''}${q.nota ? `<p>${esc(q.nota)}</p>` : ''}</div>` : ''; },
  // per la ricerca del menu: funziona anche quando il riquadro è nascosto
  cerca(id) { const q = ATTIVO && T && T[id]; return { da: q?.da || '', nota: q?.nota || '' }; },
  async riempi(el, id) { if (!el || !this.mostra) return; if (T instanceof Promise || !T) await this.carica(); if (el.isConnected) el.innerHTML = this.html(id); }
};
