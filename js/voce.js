// Voce del telefono (funziona anche senza rete se la lingua è installata): parla(testo) e zitto()
export const cè = () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';
export const zitto = () => { try { speechSynthesis.cancel(); } catch { } };
export function parla(s, o = {}) { if (!cè()) { o.poi?.(); return false; } try { zitto(); const u = new SpeechSynthesisUtterance(s); u.lang = o.lingua || 'it-IT'; u.rate = o.passo || 1; const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith(u.lang.slice(0, 2))); if (v) u.voice = v; let f = 0; const fine = () => { if (!f) { f = 1; o.poi?.(); } }; u.onend = fine; u.onerror = fine; speechSynthesis.speak(u); return true; } catch { o.poi?.(); return false; } }
