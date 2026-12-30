// Suoni di bocca costruiti con numeri scelti: servono da esempio («poco» e «tanto») e da prova per le misure di js/bocca.js.
// suono({ strati: [...] }) → Float32Array. Uno strato: { s:'giri'|'onda'|'aria', n: nota, scivola, sv: con che fretta, att, tiene, coda (ms), v, chiaro: Hz del filtro, q, alto: taglio sotto, vibra (centesimi), vibraHz, ruvido 0-1, ruvHz, mezzo 0-1 (un giro forte e uno piano), wah (ottave), wahHz, pulsa (dB), pulsaHz, forme: [[Hz, forza, larghezza]], da: ms, chiude: ottave di chiusura del filtro }
const { min, max, abs, exp, sin, cos, tanh, PI, round, floor, log } = Math, fq = m => 440 * 2 ** ((m - 69) / 12);
const caso = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
class Ris { constructor(sr) { this.sr = sr; this.a = this.b = 0; } // filtro a due poli che si può muovere (stato variabile)
  va(x, f, q) { const g = Math.tan(PI * min(f, this.sr * .45) / this.sr), k = 1 / q, a1 = 1 / (1 + g * (g + k)), v3 = x - this.b, v1 = a1 * this.a + g * a1 * v3, v2 = this.b + g * v1; this.a = 2 * v1 - this.a; this.b = 2 * v2 - this.b; this.bp = v1 * k; this.hp = x - k * v1 - v2; return v2; } }
export function suono(o, sr = 44100) {
  const S = o.strati || [o], fin = max(...S.map(s => (s.da || 0) + (s.att ?? 2) + (s.tiene ?? 0) + (s.coda ?? 60) * 1.7)) + 20, N = round(fin / 1000 * sr), y = new Float32Array(N), r = caso(o.seme ?? 7);
  for (const s of S) {
    const i0 = round((s.da || 0) / 1000 * sr), A = max(1, (s.att ?? 2) * 1.25 / 1000 * sr), T = (s.tiene ?? 0) / 1000 * sr, K = (s.coda ?? 60) / 1000 * sr / log(10), L = min(N - i0, round(A + T + K * 4.6)), F = new Ris(sr), F2 = new Ris(sr), H = new Ris(sr), W = (s.forme || []).map(f => [new Ris(sr), ...f]), v = s.v ?? 1; let fa = 0, giro = 0, bias = 0, fp = 0;
    for (let i = 0; i < L; i++) {
      const t = i / sr, ms = t * 1000, u = i / L; let e = i < A ? i / A : i < A + T ? 1 : exp(-(i - A - T) / K); if (L - i < 200) e *= (L - i) / 200;
      const sv = s.scivola ? s.scivola * (s.sv ? 1 - exp(-ms / s.sv) : min(1, i / max(1, A + T + K))) : 0; if (i % 441 === 0) bias += (r() - .5) * (s.trema || 0) - bias * .05; const n = (s.n ?? 48) + sv + (s.vibra ? s.vibra / 100 * sin(2 * PI * (s.vibraHz || 5) * t) : 0) + bias, f = fq(n); fa += f / sr; if (fa >= 1) { fa -= 1; giro++; }
      let x; if (s.s === 'aria') x = (r() * 2 - 1) * .8; else if (s.s === 'onda') x = sin(2 * PI * fa); else { const d = f / sr; x = 2 * fa - 1; if (fa < d) { const q = fa / d; x -= q + q - q * q - 1; } else if (fa > 1 - d) { const q = (fa - 1) / d; x -= q * q + q + q + 1; } x *= .7; if (s.mezzo && giro & 1) x *= 1 - s.mezzo; if (s.aria) x = x * (1 - s.aria) + (r() * 2 - 1) * s.aria; }
      if (s.ruvido) { const p = .5 + .5 * sin(2 * PI * (s.ruvHz || 32) * t); e *= 1 - s.ruvido * p; } if (s.pulsa) e *= 10 ** (-s.pulsa / 20 * (.5 - .5 * cos(2 * PI * (s.pulsaHz || 4) * t)));
      const ch = (s.chiaro || 8000) * 2 ** ((s.wah ? s.wah / 2 * sin(2 * PI * (s.wahHz || 3) * t - 1.5) : 0) - (s.chiude || 0) * u); let z = F.va(x, ch, s.q || .8); if (s.due !== 0) z = F2.va(z, ch, .7); if (W.length) { let w = z * .12; for (const [R, a, b, c] of W) { R.va(x, a, a / (c || 90)); w += R.bp * b; } z = w; } if (s.alto) { H.va(z, s.alto, .7); z = H.hp; } y[i0 + i] += z * e * v; void fp;
    }
  }
  let m = 0; for (const q of y) m = max(m, abs(q)); const g = m ? (o.forza ?? .7) / m : 1; for (let i = 0; i < N; i++) y[i] = tanh(y[i] * g * 1.1) * .92; return y;
}
export { caso };
