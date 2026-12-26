// Scorrere in fretta le pagine lunghe: una maniglia sul bordo destro da trascinare (dice a che gruppo si è) e un tasto per tornare in cima.
// Compaiono mentre si scorre e spariscono da soli, così non coprono niente. Vale per ogni pagina fuori dai giochi.
export function scorri(pagina, occupato) { // pagina(): l'elemento che sta scorrendo adesso
  const m = document.createElement('div'), su = document.createElement('button'); m.id = 'mani'; m.setAttribute('aria-hidden', 'true');
  m.innerHTML = '<span></span><i><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9l5-5 5 5M7 15l5 5 5-5"/></svg></i>';
  su.id = 'su'; su.setAttribute('aria-label', 'Torna in cima'); su.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
  document.body.append(m, su); const H = 56, et = m.querySelector('span'); let via, giu = null, gruppi = [];
  let mis = 0, quando = -1e9, barra = 10, quandoA = -1e9; // l'altezza della pagina si misura di rado: chiederla a ogni fotogramma fa scattare lo scorrimento
  const tot = () => { const n = performance.now(); if (n - quando > 700) { quando = n; mis = pagina().scrollHeight - innerHeight; } return mis; }, alto = () => { const n = performance.now(); if (n - quandoA > 250) { quandoA = n; barra = (pagina().querySelector('.menubar')?.getBoundingClientRect().bottom ?? 0) + 10; } return barra; }, corsa = () => innerHeight - 96 - H - Math.max(10, alto());
  const metti = () => { const t = Math.max(10, alto()); m.style.transform = `translateY(${t + Math.min(1, pagina().scrollTop / Math.max(1, tot())) * corsa()}px)`; };
  const dove = () => { const y = pagina().scrollTop + innerHeight * .4; let n = ''; for (const [t, q] of gruppi) if (q <= y) n = t; else break; et.textContent = n || gruppi[0]?.[0] || ''; };
  const spegni = () => { clearTimeout(via); via = setTimeout(() => { if (!giu) { m.classList.remove('on'); su.classList.remove('on'); } }, 1800); };
  document.addEventListener('scroll', e => { if (e.target !== pagina() || occupato()) return; const lunga = tot() > innerHeight * 2; m.classList.toggle('on', lunga); su.classList.toggle('on', lunga && pagina().scrollTop > innerHeight); if (lunga) { metti(); if (giu) dove(); } spegni(); }, { passive: true, capture: true });
  m.onpointerdown = e => { if (!m.classList.contains('on')) return; e.preventDefault(); m.setPointerCapture(e.pointerId); const t = Math.max(10, alto()); giu = { d: e.clientY - t - Math.min(1, pagina().scrollTop / Math.max(1, tot())) * corsa() };
    gruppi = [...pagina().querySelectorAll('.fh')].map(h => [h.firstChild.textContent.trim(), h.getBoundingClientRect().top + pagina().scrollTop]); m.classList.add('tiene'); dove(); };
  m.onpointermove = e => { if (!giu) return; const t = Math.max(10, alto()), k = Math.max(0, Math.min(1, (e.clientY - giu.d - t) / corsa())); pagina().scrollTop = k * tot(); metti(); dove(); };
  m.onpointerup = m.onpointercancel = () => { giu = null; m.classList.remove('tiene'); spegni(); };
  su.onclick = () => { pagina().scrollTop = 0; su.classList.remove('on'); };
  addEventListener('hashchange', () => { quando = quandoA = -1e9; m.classList.remove('on'); su.classList.remove('on'); });
}
