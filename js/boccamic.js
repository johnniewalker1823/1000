// Microfono per i suoni di bocca: ascolta di continuo, taglia da solo ogni suono e lo consegna. Tutto resta nel telefono.
import { taglia, spettro } from './bocca.js';
const { min, max, sqrt, log2, round } = Math;
export class Bocca {
  // dico({ x, t0, sr, T, fondo, stanza }) a ogni gruppo di suoni finito (t0: quando comincia x, nel tempo dell'audio); vivo({ t, e, c, a }) a ogni pezzetto (e: forza, c: luce, a: forza della parte acuta)
  constructor({ dico, vivo, perso } = {}) { Object.assign(this, { dico, vivo, perso }); this.crudo = null; // crudo(x, t): ogni pezzetto così com'è, per chi registra
    this.acceso = false; this.giro = 0; this.sordo = 0; }
  async accendi(x) {
    this.spegni(); const g = ++this.giro; if (!x || !navigator.mediaDevices?.getUserMedia) return 'manca'; let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }); } catch (e) { return g !== this.giro ? 'via' : ['NotAllowedError', 'SecurityError'].includes(e.name) ? 'no' : 'manca'; }
    const via = () => { st.getTracks().forEach(t => t.stop()); return 'via'; }; if (g !== this.giro) return via(); this.st = st; this.x = x; this.prepara(x.sampleRate);
    try { this.src = x.createMediaStreamSource(st); this.muto = x.createGain(); this.muto.gain.value = 0; this.muto.connect(x.destination); if (x.audioWorklet) { await (x.cantoPronto ||= x.audioWorklet.addModule(new URL('../games/canto/orecchia.js', import.meta.url))); if (g !== this.giro) return via(); this.nodo = new AudioWorkletNode(x, 'canto-raccoglie', { numberOfInputs: 1, numberOfOutputs: 1 }); this.nodo.port.onmessage = m => g === this.giro && this.senti(m.data.x, m.data.t); } else { this.nodo = x.createScriptProcessor(1024, 1, 1); this.nodo.onaudioprocess = q => g === this.giro && this.senti(new Float32Array(q.inputBuffer.getChannelData(0)), q.playbackTime - 1024 / x.sampleRate); } this.src.connect(this.nodo); this.nodo.connect(this.muto); } catch { x.cantoPronto = null; this.spegni(); return 'manca'; }
    st.getAudioTracks()[0]?.addEventListener('ended', () => { if (g === this.giro) { this.spegni(); this.perso?.(); } }); this.acceso = true; return 'ok';
  }
  prepara(sr) { this.sr = sr; this.R = []; this.fondo = .004; this.att = 0; this.zitto = 0; this.n = 0; this.stanza = null; this.N = 2 ** round(log2(sr * .0215)); this.tenuti = 0; }
  // un pezzetto di campioni (circa 16 millesimi); t: quando è cominciato
  senti(x, t) {
    this.crudo?.(x, t);
    if (t < this.sordo) { this.R = []; this.att = 0; return; } let s = 0; for (const v of x) s += v * v; const e = sqrt(s / x.length), dt = x.length / this.sr; this.n++;
    if (!this.att) this.fondo = this.n < 12 ? (this.n === 1 ? e : this.fondo * .7 + e * .3) : e < this.fondo ? this.fondo * .85 + e * .15 : min(.05, this.fondo * 1.004);
    const su = max(this.fondo * 4, .007), giu = max(this.fondo * 2, su * .35); this.R.push(x); this.tenuti += x.length; this.fine_ = t + dt;
    if (this.n > 12) { if (!this.att && e > su) { this.att = 1; this.zitto = 0; this.lungo = 0; this.R = this.R.slice(-8); } else if (this.att) { this.lungo += dt; if (e < giu) this.zitto += dt; else this.zitto = 0; if (this.zitto > .17 || this.lungo > 9) this.chiudi(); } }
    if (!this.att) { if (this.R.length > 30) this.R.shift(); if (this.n % 6 === 0 && this.R.length > 3 && e < su * .8) { const P = spettro(this.unisci(this.R.slice(-2)), 0, this.N); this.stanza = this.stanza ? this.stanza.map((v, i) => v * .85 + P[i] * .15) : P; } }
    if (this.vivo) { const P = spettro(x, 0, 512), df = this.sr / 512; let w = 0, c = 0, m = 0; for (let k = 1; k < 240; k++) m = max(m, P[k]); for (let k = 1; k < 240; k++) if (P[k] > m * 1e-5) { const q = sqrt(P[k]); w += q; c += q * log2(k * df); } let q = 0; for (let k = round(3000 / df); k < 240; k++) q += P[k]; this.vivo({ t, e, c: w ? 2 ** (c / w) : 0, a: sqrt(q), dentro: this.att }); }
  }
  unisci(L) { const o = new Float32Array(L.reduce((s, v) => s + v.length, 0)); let i = 0; for (const v of L) { o.set(v, i); i += v.length; } return o; }
  chiudi() { const x = this.unisci(this.R), k = taglia(x, this.sr, { fondo: this.fondo }); this.att = 0; this.R = []; if (k.T.length) this.dico?.({ x, t0: this.fine_ - x.length / this.sr, sr: this.sr, T: k.T, fondo: this.fondo, stanza: this.stanza }); }
  spegni() { this.giro++; this.acceso = false; this.R = []; this.att = 0; try { this.nodo?.port?.postMessage(0); } catch { /* già chiuso */ } for (const k of ['src', 'nodo', 'muto']) { try { this[k]?.disconnect(); } catch { /* già staccato */ } this[k] = null; } this.st?.getTracks().forEach(t => t.stop()); this.st = null; }
}
// risuona dei campioni; il volume si pareggia
export function risuona(x, out, y, sr, t0, vol = .85) { const b = x.createBuffer(1, y.length, sr), s = x.createBufferSource(), g = x.createGain(); b.copyToChannel(y, 0); let m = 0; for (let i = 0; i < y.length; i++) m = max(m, Math.abs(y[i])); g.gain.value = min(30, vol / max(.01, m)); s.buffer = b; s.connect(g); g.connect(out); s.start(t0); s.onended = () => g.disconnect(); return { fine: t0 + y.length / sr, ferma() { try { g.gain.setTargetAtTime(0, x.currentTime, .01); s.stop(x.currentTime + .05); } catch { /* già finito */ } } }; }
// archivio del telefono, per i suoni messi da parte
const db = () => new Promise((si, no) => { const q = indexedDB.open('mille-bocca', 1); q.onupgradeneeded = () => q.result.createObjectStore('suoni'); q.onsuccess = () => si(q.result); q.onerror = () => no(q.error); }), fa = async (m, f) => { const d = await db(); try { return await new Promise((si, no) => { const t = d.transaction('suoni', m), r = f(t.objectStore('suoni')); t.oncomplete = () => si(r?.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } };
export const archivio = { metti: (id, x, sr) => fa('readwrite', s => s.put({ sr, y: Int16Array.from(x, v => max(-32767, min(32767, v * 32767))) }, id)), prendi: async id => { const v = await fa('readonly', s => s.get(id)); return v ? { sr: v.sr, x: Float32Array.from(v.y, q => q / 32767) } : null; }, togli: id => fa('readwrite', s => s.delete(id)) };
