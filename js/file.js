// Scegliere un file: un punto solo per tutta l'app. Intercetta ogni <input type="file">, anche quelli dei giochi, e apre i file nel modo scelto da chi gioca.
// La scelta si fa la prima volta, vale dappertutto e si cambia tenendo premuto un tasto che apre i file (le label con dentro l'input, o i tasti con data-apre-file).
import { store } from './store.js';
const NO = 'input[type=file]', haGestore = () => typeof self.showOpenFilePicker === 'function';
const MODI = () => [...(haGestore() ? [['gestore', 'Gestore dei file', 'Riparte dall’ultima cartella usata. Dal menu ☰ si passa agli altri gestori installati, se si fanno vedere lì.']] : []), ['app', 'Un’altra app', 'Android mostra le app che possono dare un file: tocca il tuo gestore.'], ['media', 'Foto, video e registratore', 'Come fa di solito Android per quel tipo di file.']];
export const modo = () => { const m = store.get('file.modo', ''); return MODI().some(x => x[0] === m) ? m : ''; }, nomeModo = () => MODI().find(x => x[0] === modo())?.[1] || 'Da scegliere';
// il file è del tipo chiesto? Le app che ignorano il filtro possono dare qualunque cosa
const EST = { audio: /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|wma|webm|mp4)$/i, image: /\.(jpe?g|png|webp|gif|heic|heif|avif|bmp)$/i };
export const adatto = (f, accept) => { const A = (accept || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean); return !A.length || A.some(a => a === '*/*' || (a[0] === '.' ? f.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? f.type.startsWith(a.slice(0, -1)) || EST[a.slice(0, -2)]?.test(f.name) : f.type === a)); };
let foglio = null; const chiudi = () => { foglio?.remove(); foglio = null; };
export function scegliModo(poi) {
  chiudi(); const m = modo(), d = foglio = document.createElement('div'); d.className = 'sf-v'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Con che cosa aprire i file'); d.innerHTML = `<style>.sf-v{position:fixed;inset:0 0 var(--basso,0px);z-index:9999;background:#000a;display:flex;align-items:flex-end;justify-content:center;touch-action:none}.sf-f{width:min(560px,100%);max-height:100%;overflow-y:auto;touch-action:pan-y;background:#153231;color:#f6ecd6;border-radius:18px 18px 0 0;padding:18px 16px;display:grid;gap:10px}.sf-f h2{font:800 25px/1.05 Display,sans-serif;margin:0}.sf-f p{margin:0;font-size:16px;line-height:1.35;color:#c3d3ca}.sf-f button{min-height:60px;border-radius:13px;background:#24504d;color:#f6ecd6;text-align:left;padding:9px 14px;font-size:15px;line-height:1.3;border:3px solid #0000}.sf-f button b{display:block;font:800 20px/1.15 Display,sans-serif}.sf-f button.on{border-color:#ffc233}</style><div class="sf-f"><h2>Con che cosa apro i file?</h2>${MODI().map(([k, n, t]) => `<button data-sf="${k}" class="${k === m ? 'on' : ''}"><b>${n}</b>${t}</button>`).join('')}<p>Vale per tutta l’app. Per cambiarla tieni premuto un tasto che apre i file.</p></div>`;
  d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-sf]'); if (!b && e.target !== d) return; chiudi(); if (!b) return; store.set('file.modo', b.dataset.sf); dispatchEvent(new Event('modofile')); poi?.(); }); for (const n of ['pointerdown', 'pointerup', 'touchstart', 'touchend']) d.addEventListener(n, e => e.stopPropagation()); document.body.append(d);
}
const avviso = t => dispatchEvent(new CustomEvent('avviso', { detail: t }));
async function apri(i) {
  const m = modo(); if (m === 'gestore') { let L; try { L = await Promise.all((await self.showOpenFilePicker({ id: 'mille', multiple: i.multiple })).map(h => h.getFile())); } catch (e) { if (e?.name !== 'AbortError') avviso('Il gestore dei file non si è aperto. Tieni premuto il tasto e scegli un altro modo.'); return; } const D = new DataTransfer(); for (const f of L) D.items.add(f); if (!D.files.length) return; i.files = D.files; i.dispatchEvent(new Event('change', { bubbles: true })); return; }
  const a = i.getAttribute('accept'); if (m === 'app') { i._acc = a; i.removeAttribute('accept'); } if (!i.isConnected) { i.hidden = true; document.body.append(i); }
  // dentro il proprio clic un input non si può cliccare di nuovo: si chiede la finestra direttamente
  try { i.showPicker(); } catch { setTimeout(() => { i._sf = 1; i.click(); i._sf = 0; }); } if (m === 'app' && a !== null) setTimeout(() => i.setAttribute('accept', a), 300);
}
export function ascolta() {
  // il tocco che apre un file, da un tasto, da una label o dal codice di un gioco
  addEventListener('click', e => { const i = e.target; if (!i.matches?.(NO) || i._sf || i.webkitdirectory) return; e.preventDefault(); e.stopImmediatePropagation(); if (modo()) apri(i); else scegliModo(() => apri(i)); }, true);
  addEventListener('change', e => { const i = e.target; if (!i.matches?.(NO) || !i.files.length) return; const a = i._acc ?? i.getAttribute('accept'), L = [...i.files], B = L.filter(f => adatto(f, a)); if (B.length === L.length) return; if (!B.length) { e.stopImmediatePropagation(); i.value = ''; avviso('Questo tipo di file qui non si può usare.'); return; } const D = new DataTransfer(); for (const f of B) D.items.add(f); i.files = D.files; }, true);
  // tenuto premuto: cambia il modo, e il clic che segue non conta
  let t = 0, x = 0, y = 0, muto = 0; const tasto = e => { const b = e.target.closest?.('[data-apre-file],label'); return b && (b.hasAttribute('data-apre-file') || b.querySelector(NO) || b.control?.matches?.(NO)) ? b : null; }, molla = () => { clearTimeout(t); t = 0; };
  addEventListener('pointerdown', e => { molla(); muto = 0; if (!tasto(e)) return; x = e.clientX; y = e.clientY; t = setTimeout(() => { t = 0; muto = 1; navigator.vibrate?.(12); scegliModo(); }, 520); }, true);
  addEventListener('pointermove', e => { if (t && Math.hypot(e.clientX - x, e.clientY - y) > 18) molla(); }, true); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, molla, true);
  addEventListener('contextmenu', e => { if (!tasto(e)) return; e.preventDefault(); if (t) { molla(); muto = 1; navigator.vibrate?.(12); scegliModo(); } }, true); addEventListener('click', e => { if (!muto) return; muto = 0; e.preventDefault(); e.stopImmediatePropagation(); }, true);
}
