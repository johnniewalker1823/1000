// Microfono, riascolto, colpo che il microfono non vede, basi ritmiche. Tutto in memoria: nessun indirizzo di rete.
import { COLPO } from './attacchi.js';
const { min, max, abs, round, floor, sqrt, PI } = Math;
export class Microfono {
  constructor() { this.acceso = false; this.giro = 0; this.forza = 0; }
  // si accende solo quando serve. Risponde 'ok', 'no' (negato), 'manca' (non c'è), 'via' (nel frattempo si è spento)
  async accendi(x) {
    this.spegni(); const g = ++this.giro; if (!x || !navigator.mediaDevices?.getUserMedia) return 'manca'; let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }); } catch (e) { return g !== this.giro ? 'via' : ['NotAllowedError', 'SecurityError'].includes(e.name) ? 'no' : 'manca'; }
    const via = () => { st.getTracks().forEach(t => t.stop()); return 'via'; }; if (g !== this.giro) return via(); this.st = st; this.reg = null; const riceve = (t, v) => { if (g !== this.giro) return; let e = 0; for (const q of v) e += q * q; this.forza = max(sqrt(e / v.length), this.forza * .7); this.reg?.push([t, v]); };
    try { this.src = x.createMediaStreamSource(st); this.muto = x.createGain(); this.muto.gain.value = 0; this.muto.connect(x.destination); if (x.audioWorklet) { await (x.aparolaPronto ||= x.audioWorklet.addModule(new URL('./orecchia.js', import.meta.url))); if (g !== this.giro) return via(); this.nodo = new AudioWorkletNode(x, 'aparola-raccoglie', { numberOfInputs: 1, numberOfOutputs: 1 }); this.nodo.port.onmessage = m => riceve(m.data.t, m.data.x); } else { this.nodo = x.createScriptProcessor(1024, 1, 1); this.nodo.onaudioprocess = q => riceve(q.playbackTime - 1024 / x.sampleRate, new Float32Array(q.inputBuffer.getChannelData(0))); } this.src.connect(this.nodo); this.nodo.connect(this.muto); } catch { x.aparolaPronto = null; this.spegni(); return 'manca'; }
    st.getAudioTracks()[0]?.addEventListener('ended', () => { if (g === this.giro) { this.spegni(); this.perso?.(); } }); this.acceso = true; return 'ok';
  }
  registra() { this.reg = []; }
  // il pezzo registrato da a a b (istanti dell'audio)
  presa(a, b, sr) { const R = this.reg || []; this.reg = null; const n = max(1, round((b - a) * sr)), x = new Float32Array(n); for (const [t, v] of R) { const i = round((t - a) * sr); if (i >= n || i + v.length <= 0) continue; for (let j = max(0, -i); j < v.length && i + j < n; j++) x[i + j] = v[j]; } return { x, sr }; }
  spegni() { this.giro++; this.acceso = false; this.reg = null; this.forza = 0; try { this.nodo?.port?.postMessage(0); } catch { /* già chiuso */ } for (const k of ['src', 'nodo', 'muto']) { try { this[k]?.disconnect(); } catch { /* già staccato */ } this[k] = null; } this.st?.getTracks().forEach(t => t.stop()); this.st = null; }
}
// suona campioni { x, sr } dall'istante t0, saltando i primi da secondi. pari = il volume si alza se la voce è piano
export function suonaPresa(x, out, P, t0, { vol = .8, da = 0, pari = 0 } = {}) {
  const b = x.createBuffer(1, P.x.length, P.sr), s = x.createBufferSource(), g = x.createGain(); b.copyToChannel(P.x, 0); if (pari && P.g === undefined) { const c = []; for (let i = 0; i < P.x.length; i += 400) { let m = 0; for (let j = i; j < min(i + 400, P.x.length); j++) m = max(m, abs(P.x[j])); c.push(m); } c.sort((p, q) => p - q); P.g = min(14, .6 / max(.03, c[floor(c.length * .95)] || .03)); }
  const v = vol * (pari ? P.g : 1); g.gain.value = v; s.buffer = b; s.connect(g); g.connect(out); if (da < 0) { t0 -= da; da = 0; } s.start(t0, da); s.onended = () => g.disconnect(); return { ferma() { try { g.gain.setTargetAtTime(0, x.currentTime, .012); s.stop(x.currentTime + .07); } catch { /* già finito */ } } };
}
// il battito per chi non ha le cuffie: un colpetto di un suono solo, a 7000 Hz, che nasce e muore piano. L'orecchio lo sente, il rilevatore guarda sotto i 4300 e non lo vede (la prova è in prova.mjs)
export const ondaColpo = (sr, forte) => { const n = round(sr * .03), y = new Float32Array(n); for (let i = 0; i < n; i++) { const u = (i / n - .5) * 5; y[i] = Math.sin(2 * PI * COLPO * i / sr) * Math.exp(-u * u) * (forte ? 1 : .6); } return y; };
export function colpi(x, out, T, vol = .5) { return T.map(([t, forte]) => suonaPresa(x, out, { x: ondaColpo(x.sampleRate, forte), sr: x.sampleRate }, max(x.currentTime, t - .015), { vol })); }
