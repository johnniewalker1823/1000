// per guardare le immagini senza browser: scrive una tela in un file png, ingrandita k volte
import { deflateSync, crc32 } from 'node:zlib'; import { writeFileSync } from 'node:fs';
export function png(file, L, k = 2, col = 3, gap = 4) { // L = [[tela, tavolozza], …] affiancate
  const w = L[0][0].w, h = L[0][0].h, c = Math.min(col, L.length), r = Math.ceil(L.length / c), W = (w * k + gap) * c, H = (h * k + gap) * r, b = Buffer.alloc((W * 3 + 1) * H, 40); for (let y = 0; y < H; y++) b[y * (W * 3 + 1)] = 0;
  L.forEach(([t, P], n) => { const ox = n % c * (w * k + gap), oy = (n / c | 0) * (h * k + gap); for (let y = 0; y < h * k; y++) for (let x = 0; x < w * k; x++) { const v = P.col[t.p[(y / k | 0) * w + (x / k | 0)]], i = (y + oy) * (W * 3 + 1) + 1 + (x + ox) * 3; b[i] = v & 255; b[i + 1] = v >> 8 & 255; b[i + 2] = v >> 16 & 255; } });
  const pz = (t, d) => { const q = Buffer.concat([Buffer.from(t), d]), o = Buffer.alloc(8 + q.length); o.writeUInt32BE(d.length, 0); q.copy(o, 4); o.writeUInt32BE(crc32(q), 4 + q.length); return o; }, ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2;
  writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pz('IHDR', ih), pz('IDAT', deflateSync(b)), pz('IEND', Buffer.alloc(0))]));
}
