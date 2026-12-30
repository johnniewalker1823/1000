// Foto vere delle strade (Google Maps), facoltative: foto dall'alto e foto all'altezza della strada.
// Google gira in una cornice isolata (js/vere.html, senza allow-same-origin): non vede salvataggi né altre chiavi. La chiave resta sul telefono e va solo a Google.
import { store } from './store.js';
import { ai } from './ai.js';
const TETTO = 3000, mese = () => new Date().toISOString().slice(0, 7); // aperture al mese dopo le quali l'app smette da sola: Google ne regala 10.000 dall'alto e 5.000 di strada
export const vere = {
  TETTO, get chiave() { return store.get('ai', {}).k_mappe || ''; }, metti(k) { ai.metti({ k_mappe: k }); this.visto = null; },
  conto() { const c = store.get('vere', {}); return c.mese === mese() ? c : { mese: mese(), mappa: 0, strada: 0 }; },
  segna(q) { const c = this.conto(); c[q]++; store.set('vere', c); this.visto = null; },
  // perché non si può, o ''
  manca(q) { const t = performance.now(), v = this.visto ||= {}; if (!v[q] || t - v[q][0] > 1000) v[q] = [t, this.guarda(q)]; return v[q][1]; }, // si chiede a ogni fotogramma: si rilegge una volta al secondo
  guarda(q) { return !this.chiave ? 'chiave' : this.conto()[q] >= TETTO ? 'tetto' : navigator.onLine === false ? 'rete' : ''; },
  DICE: { chiave: 'Google non accetta la chiave. Controllala nelle Opzioni dell’app, «Foto vere delle strade».', rete: 'Le foto non arrivano: serve la rete.', tetto: 'Per questo mese le aperture gratuite sono finite. Le foto tornano il mese prossimo.', altro: 'Google non ha dato la foto. Riprova più tardi.' },
};
export class Vere {
  constructor(dopo) { // dopo = la tela: la cornice le sta accanto
    this.stato = 'attesa'; this.guasto = ''; this.coda = []; this.n = 0; this.foto = null; this.nato = performance.now(); const f = this.f = document.createElement('iframe'); f.setAttribute('sandbox', 'allow-scripts allow-popups allow-popups-to-escape-sandbox'); f.title = 'Foto di Google'; f.src = new URL('./vere.html', import.meta.url).href; f.style.cssText = 'position:absolute;border:0;left:0;top:0;width:100%;height:100%;visibility:hidden';
    this.sente = e => { if (e.source !== f.contentWindow || !e.data?.vere) return; const d = e.data; if (d.t === 'pagina') f.contentWindow.postMessage({ t: 'avvia', k: vere.chiave }, '*'); else if (d.t === 'api') { this.stato = 'pronta'; for (const m of this.coda.splice(0)) this.manda(m); } else if (d.t === 'no') this.guasto = d.che; else if (d.t === 'mappa') { if (!this.mappa) this.mappa = { gira: d.gira }; } else if (d.t === 'pov') this.h = d.h; else if (d.t === 'aperta') vere.segna('strada'); else if (d.t === 'rifatta') vere.segna(d.che); else if ((d.t === 'posto' || d.t === 'vuoto') && d.n === this.n) this.foto = d; this.avviso?.(d); };
    addEventListener('message', this.sente); dopo.after(f);
  }
  manda(m) { if (this.stato !== 'pronta') { this.coda = this.coda.filter(q => q.t !== m.t); this.coda.push(m); } else this.f.contentWindow.postMessage(m, '*'); }
  // dove sta sullo schermo; sotto = la tela ci disegna sopra
  posto(x, y, w, h, sotto) { const k = [x, y, w, h, sotto].join(); if (k === this.k) return; this.k = k; Object.assign(this.f.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', zIndex: sotto ? -1 : 0, visibility: 'visible', pointerEvents: sotto ? 'none' : 'auto' }); }
  nascondi() { if (this.k === '') return; this.k = ''; this.f.style.visibility = 'hidden'; this.f.style.pointerEvents = 'none'; }
  camera(lat, lng, z, h) { const m = { lat, lng, z, h: (h % 360 + 360) % 360 }; if (!this.chiestaM) { this.chiestaM = true; vere.segna('mappa'); this.manda({ t: 'mappa', ...m }); } else if (this.mappa) this.manda({ t: 'cam', ...m }); }
  strada(lat, lng, h) { this.foto = null; this.h = h; this.manda({ t: 'strada', n: ++this.n, lat, lng, h: (h % 360 + 360) % 360 }); }
  via() { removeEventListener('message', this.sente); this.f.remove(); }
}
