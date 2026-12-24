// Pentagramma: grafia corretta in base alla tonalità e disegno di note, pause e chiavi.
const NAT = [0, 2, 4, 5, 7, 9, 11], MJ = [0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6], MN = [0, 0, 1, 2, 2, 3, 3, 4, 4, 5, 6, 6], S = [[0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]];
const acc = (pc, l) => ((pc - NAT[l] + 18) % 12) - 6;
export function spell(m, tonic = 0, min = false) {
  const pc = m % 12, L = (min ? MN : MJ)[tonic], sc = S[+min], dg = sc.indexOf((pc - tonic + 12) % 12); let l, a;
  if (dg >= 0) { l = (L + dg) % 7; a = acc(pc, l); }
  else { const lo = sc.indexOf((pc - 1 - tonic + 24) % 12); l = (L + Math.max(0, lo)) % 7; a = acc(pc, l); if (lo < 0 || a > 1) { l = (l + 1) % 7; a = acc(pc, l); } }
  return { step: l + 7 * Math.round((m - a - NAT[l]) / 12), a };
}
const BOT = { violino: 2 + 35, basso: 4 + 21 }; // passo della linea più bassa: mi4, sol2 (do4 = 35)
export function staff(g, x, y, w, s, clef = 'violino', col = '#0d2526') { // y = linea più bassa, s = spazio
  g.strokeStyle = col; g.lineWidth = Math.max(1, s * .1); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x, y - i * s); g.lineTo(x + w, y - i * s); g.stroke(); }
  g.save(); g.translate(x + s * 2, clef === 'violino' ? y - s : y - 3 * s); g.scale(s, s); g.lineWidth = .24; g.lineCap = 'round'; g.beginPath();
  if (clef === 'violino') { g.moveTo(.1, .5); g.bezierCurveTo(-.9, .5, -.8, -.9, .2, -.9); g.bezierCurveTo(1.5, -.9, 1.4, 1.05, .1, 1.05); g.bezierCurveTo(-1.8, 1.05, -1.7, -1.1, -.5, -2.2); g.bezierCurveTo(.7, -3.3, .9, -3.8, .6, -4.6); g.bezierCurveTo(.3, -5.2, -.3, -4.4, -.2, -3.6); g.lineTo(.5, 1.9); g.bezierCurveTo(.6, 2.8, -.7, 2.8, -.6, 2); g.stroke(); }
  else { g.moveTo(-.9, .1); g.bezierCurveTo(-1, -1.3, 1, -1.4, 1, .2); g.bezierCurveTo(1, 1.5, 0, 2.3, -1.1, 2.8); g.stroke(); g.fillStyle = col; for (const [a, b, r] of [[-.75, .05, .3], [1.6, -.5, .17], [1.6, .5, .17]]) { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); } }
  g.restore(); g.lineCap = 'butt';
}
export function noteY(m, y, s, clef = 'violino', t, min) { return y - (spell(m, t, min).step - BOT[clef]) * s / 2; }
export function note(g, x, y, s, m, d = 1, col = '#0d2526', clef = 'violino', t = 0, min = false) {
  const { step, a } = spell(m, t, min), k = step - BOT[clef], ny = y - k * s / 2, up = k < 4; g.fillStyle = g.strokeStyle = col; g.lineWidth = Math.max(1, s * .12);
  for (let i = -2; i >= k; i -= 2) { g.beginPath(); g.moveTo(x - s, y - i * s / 2); g.lineTo(x + s, y - i * s / 2); g.stroke(); } for (let i = 10; i <= k; i += 2) { g.beginPath(); g.moveTo(x - s, y - i * s / 2); g.lineTo(x + s, y - i * s / 2); g.stroke(); }
  g.beginPath(); g.ellipse(x, ny, s * .62, s * .45, -.35, 0, 7); d >= 2 ? g.stroke() : g.fill(); const sx = x + (up ? s * .56 : -s * .56), dir = up ? -1 : 1; if (d < 4) { g.beginPath(); g.moveTo(sx, ny); g.lineTo(sx, ny + dir * s * 3.2); g.stroke(); }
  if (d < 1) for (let f = 0; f < (d < .5 ? 2 : 1); f++) { g.lineWidth = s * .22; g.beginPath(); g.moveTo(sx, ny + dir * s * (3.2 - f * .8)); g.quadraticCurveTo(sx + s * .9, ny + dir * s * (2.7 - f * .8), sx + s * .75, ny + dir * s * (1.7 - f * .8)); g.stroke(); }
  if (d === 1.5 || d === .75 || d === 3) { g.beginPath(); g.arc(x + s, ny - s * .2, s * .15, 0, 7); g.fill(); }
  if (a) { g.font = `700 ${s * 2.1}px Body, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(a > 0 ? '♯' : '♭', x - s * 1.45, ny - (a < 0 ? s * .3 : 0)); }
}
export const MAJN = ['do', 're♭', 're', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si'], MINN = ['do', 'do♯', 're', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'sol♯', 'la', 'si♭', 'si'];
export const keyName = (t, min) => `${(min ? MINN : MAJN)[t]} ${min ? 'minore' : 'maggiore'}`;

const NM = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'], AC = { '-2': '♭♭', '-1': '♭', 0: '', 1: '♯', 2: '♯♯' };
// nome della nota scritto come vuole la tonalità
export function nameOf(m, tonic = 0, min = false) { const { step, a } = spell(60 + m % 12, tonic, min); return NM[step % 7] + (AC[a] ?? ''); }
