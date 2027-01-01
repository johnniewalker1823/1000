// Aggiornamenti dell'app: controllo all'apertura, al ritorno in primo piano e dal pulsante nelle Opzioni.
let reg = null, ultimo = 0, vers = '', messaggio = '', quota = null, dico = () => {};
const sw = globalThis.navigator?.serviceWorker, di = (t, q = null) => { messaggio = t; quota = q; dico(t); };
export const novita = {
  get versione() { return vers ? new Date(vers).toLocaleString('it-IT', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : ''; },
  get messaggio() { return messaggio; }, get scarico() { return quota; }, // da 0 a 1 mentre si scarica, altrimenti null
  ascolta(f) { dico = f; }, get pronta() { return !!reg?.waiting; },
  installa() { const w = reg?.waiting; if (!w) return; sw.addEventListener('controllerchange', () => { try { if (self !== top && parent.cornice) return parent.location.reload(); } catch { /* il riquadro è di un altro sito */ } location.reload(); }, { once: true }); w.postMessage('aggiorna'); },
  // libero() dice se si può ricaricare senza disturbare; offri() mostra l'avviso
  async avvia(libero, offri, pronto) {
    if (!sw) return; sw.addEventListener('message', ({ data: d }) => { if (d.versione) { vers = d.versione; dico(messaggio); } if (d.scarico) di(`Scarico la nuova versione: ${Math.round(d.scarico * 100)}%`, d.scarico); if (d.guasto) di('La connessione si è interrotta. Quello che ho già scaricato resta: riprova.'); });
    const aperta = !!sw.controller; reg = await sw.register('sw.js', { updateViaCache: 'none' }); ultimo = Date.now(); sw.controller?.postMessage('versione');
    if (reg.waiting && aperta) return libero() ? this.installa() : offri();
    // il telefono che scarica e scorre insieme va a scatti: chi scarica sa quando si tocca lo schermo e quando si sta giocando
    let detto = 0; const tocca = () => { const t = Date.now(), w = reg.installing; if (w && t - detto > 250) { detto = t; w.postMessage('tocco'); w.postMessage({ gioca: !libero() }); } }; for (const e of ['pointerdown', 'touchmove', 'scroll']) addEventListener(e, tocca, { passive: true, capture: true });
    const segui = w => w?.addEventListener('statechange', () => { if (w.state !== 'installed') return; if (sw.controller) { di('La nuova versione è pronta.'); offri(); } else pronto(); }); segui(reg.installing); reg.addEventListener('updatefound', () => { di('Scarico la nuova versione…', 0); segui(reg.installing); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Date.now() - ultimo > 6e5) { ultimo = Date.now(); reg.update().catch(() => {}); } });
  },
  async cerca() {
    if (!reg) return di('Gli aggiornamenti non sono disponibili in questo browser.'); if (reg.waiting) return this.installa(); if (!navigator.onLine) return di('Sei senza connessione.'); di('Controllo…'); ultimo = Date.now();
    try { await reg.update(); } catch { return di('Non riesco a controllare. Riprova fra poco.'); }
    if (reg.waiting) return this.installa(); reg.installing?.postMessage('corsa'); if (!reg.installing) di('Hai già l’ultima versione. Una versione appena pubblicata può metterci fino a dieci minuti ad arrivare.');
  },
};
