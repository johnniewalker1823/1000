// La cornice per il computer. L'app sta in un riquadro con misure da telefono, ingrandito: così ogni gioco si vede grande ed è disposto come sul telefono, senza cambiarne nessuno.
// Il menu occupa tutta la finestra; un gioco fatto per lo schermo verticale sta in un riquadro alto, gli altri in uno largo, e si può cambiare dalla barra in basso.
import { store } from './store.js';
import { legenda } from './tastiera.js';
const BARRA = 44, ALTO = [400, 700], LARGO = [1020, 540]; // misure, viste dal gioco, dei due riquadri
document.body.innerHTML = ''; document.body.className = 'pc';
const f = document.createElement('iframe'), b = document.createElement('div'); f.title = 'Mille'; f.allow = 'microphone; camera; fullscreen; screen-wake-lock; clipboard-write; autoplay; accelerometer; gyroscope; midi'; b.className = 'pc-b'; b.hidden = true; document.body.append(f, b);
let gioco = null; const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const alto = () => gioco && (gioco.dritto || (store.get('pc:forma', {})[gioco.id] ?? 'largo') === 'alto');
function misura() {
  const W = innerWidth, H = innerHeight - (gioco ? BARRA : 0); let z, w, h;
  if (!gioco) { z = Math.max(1, Math.min(2, Math.min(W / 1280, H / 800))); w = W; h = H; }
  else if (alto()) { z = Math.min(H / ALTO[1], W / ALTO[0]); w = ALTO[0] * z; h = ALTO[1] * z; }
  else { z = Math.min(H / LARGO[1], W / 860); w = Math.min(W, LARGO[0] * z); h = Math.min(H, w / z * .75 * z); }
  cornice.zoom = z; f.style.cssText = `width:${Math.round(w / z)}px;height:${Math.round(h / z)}px;transform:translate(${Math.round((W - w) / 2)}px,${Math.round((H - h) / 2)}px) scale(${z})`; f.getBoundingClientRect();
}
function barra() {
  b.hidden = !gioco; if (!gioco) return; const a = alto(), L = legenda(gioco.id);
  b.innerHTML = `<p>${L.map(([k, t]) => `<span>${k.split(' ').map(x => `<kbd>${esc(x)}</kbd>`).join('')} ${esc(t)}</span>`).join('')}</p>${gioco.dritto ? '' : `<button data-a="forma">${a ? 'Mettilo largo' : 'Mettilo alto'}</button>`}<button data-a="intero">${document.fullscreenElement ? 'Esci da schermo intero' : 'Schermo intero'}</button>`;
  const p = b.firstChild; p.style.fontSize = ''; if (p.scrollWidth > p.clientWidth) { const q = parseFloat(getComputedStyle(p).fontSize); p.style.fontSize = Math.max(12, q * p.clientWidth / p.scrollWidth * .97) + 'px'; } // tutta la legenda in una riga
}
b.onclick = e => {
  const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
  if (a === 'forma') { store.set('pc:forma', { ...store.get('pc:forma', {}), [gioco.id]: alto() ? 'largo' : 'alto' }); misura(); barra(); }
  else if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {});
  f.contentWindow.focus();
};
// quello che l'app dentro il riquadro può chiedere alla cornice
const cornice = self.cornice = { zoom: 1, gioco(m) { if (gioco?.id === m?.id) return; gioco = m; misura(); barra(); f.contentWindow.focus(); } };
addEventListener('resize', () => { misura(); barra(); }); document.addEventListener('fullscreenchange', () => { misura(); barra(); });
addEventListener('focus', () => f.contentWindow?.focus());
misura(); f.src = 'index.html' + location.hash; f.onload = () => f.contentWindow.focus();
