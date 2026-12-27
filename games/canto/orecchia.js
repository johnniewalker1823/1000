// Gira accanto all'audio: raccoglie i campioni del microfono a pezzi e li passa alla pagina, con l'istante esatto. Niente esce dal telefono.
class Raccoglie extends AudioWorkletProcessor {
  constructor() { super(); this.x = new Float32Array(768); this.n = 0; this.t = 0; this.on = true; this.port.onmessage = () => { this.on = false; }; }
  process(I) { const c = I[0]?.[0]; if (!this.on) return false; if (c) { if (!this.n) this.t = currentTime; this.x.set(c, this.n); this.n += c.length; if (this.n >= 768) { this.port.postMessage({ t: this.t, x: this.x }, [this.x.buffer]); this.x = new Float32Array(768); this.n = 0; } } return true; }
}
registerProcessor('canto-raccoglie', Raccoglie);
