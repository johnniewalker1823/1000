// Le carte originali in inglese: non stanno nel progetto. Le scarica chi gioca, dall'archivio npm (pacchetto cah-us, testi di Cards Against Humanity LLC, licenza CC BY-NC-SA), e restano sul suo telefono.
// Qui ci sono solo i sapori, per numero di carta: servono agli avversari per avere dei gusti anche con questo mazzo.
import { store } from '../../js/store.js';
const URL_ = 'https://registry.npmjs.org/cah-us/-/cah-us-0.0.6.tgz', K = 'puntini:vere';
export const SAPORI = { v: 'le volgarità', n: 'le cose macabre', p: 'i nomi famosi', g: 'le cose grandiose', b: 'le bestie', t: 'il cibo', i: 'le figuracce', a: 'le assurdità', o: 'la vita di tutti i giorni', s: 'le stoccate alla società' };
const Q = {
  v: '3 7 13 14 18 19 24 33 35 41 44 45 46 47 53 54 57 63 68 87 103 110 112 113 116 127 130 134 140 141 142 151 153 154 157 160 162 168 172 176 179 184 187 188 191 192 194 197 201 203 215 217 219 227 228 229 230 233 254 268 272 273 276 281 286 289 291 295 297 305 308 309 314 326 334 339 343 345 353 357 358 359 372 375 378 382 386 387 393 395 421 422 423 429 430 433 437 439 453 458',
  n: '0 9 34 38 64 66 71 77 79 90 95 99 104 119 136 155 156 159 173 178 189 199 204 207 208 210 216 232 243 252 284 300 332 333 354 355 361 362 363 370 380 391 398 410 413 418 436 456', p: '20 25 26 50 57 59 61 62 80 84 86 89 91 108 125 138 140 149 160 196 202 212 230 235 265 267 271 274 275 287 295 302 303 304 306 318 323 324 340 342 343 346 360 406 407 411 419 431 442 444 447 450 454',
  g: '48 56 76 93 101 102 109 114 115 133 139 165 167 174 200 205 210 213 218 220 245 247 259 264 269 282 285 298 301 310 322 324 330 337 349 364 371 377 383 411 413 424 451 452', b: '17 60 122 150 153 154 161 172 182 189 211 251 253 255 273 290 319 321 338 366 376 397 400 425 428', t: '4 11 27 29 31 39 83 122 123 147 224 261 262 265 266 294 303 323 328 432 434 440 441',
  i: '40 42 44 52 98 111 117 126 131 143 164 166 181 184 188 191 193 206 221 231 234 241 242 248 254 277 278 280 307 311 320 325 327 331 335 341 344 356 384 394 404 408 409 414 438 443 446', a: '9 11 22 23 25 39 48 55 60 65 73 81 91 92 95 101 107 120 129 146 150 152 161 190 195 200 214 223 226 229 238 239 245 250 263 265 278 293 312 317 319 349 352 365 367 373 376 391 415 428 445',
  o: '2 18 21 22 28 31 37 43 67 70 72 81 83 85 98 105 106 118 126 131 148 175 183 187 209 234 236 244 246 257 262 266 290 294 299 313 316 368 369 374 379 384 389 399 402 403 405 414 426 432 434 438 440 457', s: '1 5 6 8 10 12 15 16 30 32 36 49 67 69 70 74 75 78 82 85 88 94 96 100 109 118 121 124 128 132 135 137 139 144 145 163 165 169 170 171 174 177 185 198 218 222 237 240 249 256 258 270 279 283 292 299 316 322 329 333 347 348 351 374 381 390 392 396 401 412 417 420 435 455',
}, FR = 'vitoaossvapaipiipgosnapnpioigppvtsipoggvivsotgiapspooaptoigggaaspptvtoisvsantopgspganiaiov', VIA = [58, 225, 288, 385, 427, 448, 449]; // non si mettono: battute che toccano i bambini
export const ci = () => !!store.get(K);
export const togli = () => store.set(K, null);
// un archivio tar: blocchi da 512, nome e lunghezza (in ottale) nell'intestazione
function dalTar(b, nome) { const S = (a, n) => new TextDecoder().decode(b.subarray(a, a + n)).replace(/\0.*$/s, ''); for (let p = 0; p + 512 <= b.length;) { const n = S(p, 100), l = parseInt(S(p + 124, 12).trim() || '0', 8); if (!n) break; if (n.endsWith(nome)) return new TextDecoder().decode(b.subarray(p + 512, p + 512 + l)); p += 512 + Math.ceil(l / 512) * 512; } return null; }
export async function scarica() {
  const r = await fetch(URL_).catch(() => { throw new Error('Non riesco a raggiungere l’archivio. Controlla la connessione e riprova.'); }); if (!r.ok) throw new Error(`L’archivio non risponde (${r.status}). Riprova più tardi.`);
  const b = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), t = dalTar(b, 'cah-us.json'), d = t && JSON.parse(t); if (!d?.calls?.length || !d.responses?.length) throw new Error('Il pacchetto è arrivato rovinato. Riprova.');
  store.set(K, { c: d.calls.map(x => [String(x.text), +x.pick || 1]), r: d.responses.map(x => String(x.text ?? x)) }); if (!ci()) throw new Error('Sul telefono non c’è spazio per salvarle.');
}
const minu = t => /^(A|An|The|My|Our|Your|Her|Some|Being|[A-Z][a-z]+ing)\b/.test(t) && !/^The (Pope|Amish|Care|Boy|Jews|World|Force|KKK|South|Rev|Kool|Hamburglar|Little|Make|Rapture|Great|Holy|Three)/.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
export function mazzo() {
  const D = store.get(K); if (!D) return null; const S = {}; for (const k in Q) for (const i of Q[k].split(' ')) S[i] = (S[i] || '') + k;
  return { R: D.r.map((t, i) => ({ id: 'r' + i, t: minu(t.replace(/\.$/, '')), s: S[i] || '', g: 'm', n: 's', i })).filter(x => !VIA.includes(x.i)), F: D.c.map(([t, k], i) => { t = t.replace(/_\$|__+/g, '_').replace(/\s*\n+\s*/g, ' ').replace(/[{}]/g, ''); const n = (t.match(/_/g) || []).length; if (!n) t += ' ' + Array(k).fill('_').join(' / ') + '.'; return { id: 'f' + i, t, s: FR[i] || 'o', k: n || k }; }) };
}
