// Di chi è il turno: una striscia sola per tutti i giochi, in cima allo schermo, sempre nello stesso posto e senza spostare niente.
// Il gioco risponde a chiTocca(): 'tu' · { n: nome, c: colore, t?: scritta intera } · '' fra un turno e l'altro (striscia vuota) · null niente striscia (pagine senza turni: il suo posto si libera).
// Nei giochi a pagina (js/tavolo.js) si guarda a ogni ridisegno (a ogni immagine se turnoVivo), in quelli disegnati (js/base.js) a ogni immagine. Nei giochi tv lo fa js/studio.js.
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
export function segna(G, T) {
  if (T === undefined) T = null; const k = T && T !== 'tu' ? T.n + '|' + T.c + '|' + T.t : T; if (G.segnoK === k && G.segnoK !== undefined) return; const prima = G.segnoT_; G.segnoK = k;
  if (T === null) { if (G.segnoT) G.segnoT.className = 'turno'; } else {
    if (!G.segnoT) { G.segnoT = document.createElement('div'); G.segnoT.setAttribute('aria-live', 'polite'); document.querySelector('#pause').before(G.segnoT); }
    const e = G.segnoT, mia = T === 'tu'; if (mia && prima !== 'tu') { e.className = ''; void e.offsetWidth; } e.className = 'turno su' + (mia ? (prima === 'tu' ? ' mia' : ' mia nuovo') : T ? ' sua' : ''); e.style.setProperty('--ct', T.c || '#f6ecd6'); e.innerHTML = T ? `<b>${mia ? 'Tocca a te' : T.t ? esc(T.t) : `Tocca a ${esc(T.n)}`}</b>` : '';
    // il turno torna a chi gioca: si vede, si sente e vibra
    if (mia && prima === 'altri') { G.api.buzz(30); G.play?.('pluck', 81, 0, .12, .25); }
  }
  if (T) G.segnoT_ = T === 'tu' ? 'tu' : 'altri'; G.el?.classList?.toggle('coturno', T !== null); G.el?.classList?.toggle('altrui', !!T && T !== 'tu');
}
export const togli = G => { G.segnoT?.remove(); G.segnoT = null; };
