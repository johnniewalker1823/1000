// Scultore a campi di distanza: ogni figura è una formula, la luce la calcola il programma, il risultato è già in numeri di tavolozza (vedi tela.js).
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct { float x, y, z; } v3;
static inline v3 V(float x, float y, float z) { v3 r = {x, y, z}; return r; }
static inline v3 add(v3 a, v3 b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline v3 sub(v3 a, v3 b) { return V(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline v3 mul(v3 a, float k) { return V(a.x * k, a.y * k, a.z * k); }
static inline float dot(v3 a, v3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline float len(v3 a) { return sqrtf(dot(a, a)); }
static inline v3 nrm(v3 a) { float l = len(a); return mul(a, 1 / (l > 1e-9f ? l : 1)); }
static inline v3 cross(v3 a, v3 b) { return V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
#define cl(v, a, b) fminf(fmaxf(v, a), b)
static inline float mixf(float a, float b, float k) { return a + (b - a) * k; }
static inline float ss(float a, float b, float x) { float t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
static inline float fr(float x) { return x - floorf(x); }
static inline float h1(float n) { return fr(sinf(n) * 43758.5453f); }
static float noise(v3 p) { v3 i = V(floorf(p.x), floorf(p.y), floorf(p.z)), f = V(p.x - i.x, p.y - i.y, p.z - i.z); f = V(f.x * f.x * (3 - 2 * f.x), f.y * f.y * (3 - 2 * f.y), f.z * f.z * (3 - 2 * f.z)); float n = i.x + i.y * 57 + i.z * 113; return mixf(mixf(mixf(h1(n), h1(n + 1), f.x), mixf(h1(n + 57), h1(n + 58), f.x), f.y), mixf(mixf(h1(n + 113), h1(n + 114), f.x), mixf(h1(n + 170), h1(n + 171), f.x), f.y), f.z); }
static inline float smin(float a, float b, float k) { float h = fmaxf(k - fabsf(a - b), 0) / k; return fminf(a, b) - h * h * k * .25f; }
static inline float smax(float a, float b, float k) { return -smin(-a, -b, k); }
static inline float sph(v3 p, v3 c, float r) { return len(sub(p, c)) - r; }
static inline float ell(v3 p, v3 c, v3 r) { p = sub(p, c); float k0 = len(V(p.x / r.x, p.y / r.y, p.z / r.z)), k1 = len(V(p.x / (r.x * r.x), p.y / (r.y * r.y), p.z / (r.z * r.z))); return k1 < 1e-6f ? -fminf(r.x, fminf(r.y, r.z)) : k0 * (k0 - 1) / k1; }
static inline float box(v3 p, v3 c, v3 b, float r) { p = sub(p, c); v3 q = V(fabsf(p.x) - b.x + r, fabsf(p.y) - b.y + r, fabsf(p.z) - b.z + r); return len(V(fmaxf(q.x, 0), fmaxf(q.y, 0), fmaxf(q.z, 0))) + fminf(fmaxf(q.x, fmaxf(q.y, q.z)), 0) - r; }
static inline float cap(v3 p, v3 a, v3 b, float r0, float r1) { v3 pa = sub(p, a), ba = sub(b, a); float h = cl(dot(pa, ba) / dot(ba, ba), 0, 1); return len(sub(pa, mul(ba, h))) - mixf(r0, r1, h); }
static inline float cily(v3 p, v3 c, float r, float h, float e) { p = sub(p, c); float a = sqrtf(p.x * p.x + p.z * p.z) - r + e, b = fabsf(p.y) - h + e; return fminf(fmaxf(a, b), 0) + sqrtf(fmaxf(a, 0) * fmaxf(a, 0) + fmaxf(b, 0) * fmaxf(b, 0)) - e; }
static inline float cilz(v3 p, v3 c, float r, float h, float e) { p = sub(p, c); return cily(V(p.x, p.z, p.y), V(0, 0, 0), r, h, e); }
static inline float cilx(v3 p, v3 c, float r, float h, float e) { p = sub(p, c); return cily(V(p.y, p.x, p.z), V(0, 0, 0), r, h, e); }
static inline v3 ry(v3 p, float a) { float c = cosf(a), s = sinf(a); return V(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); }
static inline v3 rx(v3 p, float a) { float c = cosf(a), s = sinf(a); return V(p.x, p.y * c - p.z * s, p.y * s + p.z * c); }
static inline v3 rz(v3 p, float a) { float c = cosf(a), s = sinf(a); return V(p.x * c - p.y * s, p.x * s + p.y * c, p.z); }
enum { FERRO, SABBIA, BLU, VERDE, RAME, ROSSO, BRONZO, VIOLA, PELLE1, PELLE2, PELLE3, LEGNO, FUOCO, NOTTE };
// materiale: rampa, chiarezza, lucido, durezza del lucido, luce propria
typedef struct { int r; float a, s, h, e; } Mat;
static Mat MA[64]; static int nm = 0; static int mat(int r, float a, float s, float h, float e) { MA[nm] = (Mat){r, a, s, h, e}; return nm++; }
static int cm; static float cd; // materiale e distanza più vicini
#define U(d, m) { float _d = (d); if (_d < cd) { cd = _d; cm = m; } }
typedef float (*Mappa)(v3); static Mappa mappa; typedef float (*Tinta)(v3, v3, int); static Tinta tinta = 0; // ritocco della chiarezza nel punto
typedef struct { v3 p; float k, r; int dir; } Luce; static Luce LU[8]; static int nl = 0; static float ambi = .12f; static v3 cie = {0, 1, 0};
static float D(v3 p) { cd = 1e9; cm = 0; return mappa(p); }
static v3 norm(v3 p, float e) { return nrm(V(D(add(p, V(e, 0, 0))) - D(sub(p, V(e, 0, 0))), D(add(p, V(0, e, 0))) - D(sub(p, V(0, e, 0))), D(add(p, V(0, 0, e))) - D(sub(p, V(0, 0, e))))); }
static float raggio(v3 o, v3 d, float tm, float pre) { float t = 0; for (int i = 0; i < 160 && t < tm; i++) { float h = D(add(o, mul(d, t))); if (h < pre) return t; t += h * .85f; } return -1; }
static float ombra(v3 o, v3 d, float tm, float k, float pre) { float r = 1, t = pre * 14; for (int i = 0; i < 44 && t < tm; i++) { float h = D(add(o, mul(d, t))); if (h < pre * .5f) return 0; r = fminf(r, k * h / t); t += cl(h, pre * 5, tm * .1f); } return cl(r, 0, 1); }
static float scala = 1; // grandezza tipica della scena, per ombre e contatti
static float luce(v3 p, v3 d, int m, v3 n) {
  Mat *M = &MA[m]; if (M->e > 0) return M->e + (tinta ? tinta(p, n, m) : 0); float ao = 0, w = 1; for (int i = 1; i <= 5; i++) { float h = .035f * i * i * scala * .5f; ao += (h - D(add(p, mul(n, h)))) * w; w *= .6f; } ao = cl(1 - 1.7f * ao / (scala * .5f), .12f, 1); float al = M->a + (tinta ? tinta(p, n, m) : 0), l = ambi * (.65f + .5f * dot(n, cie)) * ao * (1 + al), s = 0;
  for (int i = 0; i < nl; i++) { v3 L = LU[i].dir ? LU[i].p : sub(LU[i].p, p); float q = LU[i].dir ? 1e9 : len(L), at = LU[i].dir ? 1 : LU[i].r * LU[i].r / (LU[i].r * LU[i].r + q * q); L = nrm(L); float e = dot(n, L); if (e <= 0) continue; float o = ombra(add(p, mul(n, .012f * scala)), L, fminf(q, 7 * scala), 9, .002f * scala); v3 h = nrm(sub(L, d)); l += e * o * at * LU[i].k * (1 + al); s += powf(fmaxf(dot(n, h), 0), M->h) * M->s * o * at * LU[i].k; }
  return l * (.55f + .45f * ao) + s;
}
static const float BAY[16] = {0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5};
// macchina da presa: occhio, mira, lunghezza focale in punti; orto > 0 = proiezione piana (cabine: un punto = una unità)
typedef struct { v3 o, a; float fo, cx, cy; int orto; float tm; } Cam;
static void rendi(unsigned char *b, int W, int H, Cam c, int SS, int x0, int y0, int x1, int y1, float pre) {
  v3 f = nrm(sub(c.a, c.o)), r = nrm(cross(V(0, 1, 0), f)), u = cross(f, r); for (int y = y0; y < y1; y++) for (int x = x0; x < x1; x++) { float L = 0; int n = 0, cn[64] = {0}; for (int j = 0; j < SS; j++) for (int i = 0; i < SS; i++) { float px = x + (i + .5f) / SS, py = y + (j + .5f) / SS; v3 o, d; if (c.orto) { o = V(px, py, 400); d = V(0, 0, -1); } else { o = c.o; d = nrm(add(add(mul(r, (px - c.cx) / c.fo), mul(u, -(py - c.cy) / c.fo)), f)); } float t = raggio(o, d, c.tm, pre); if (t < 0) continue; v3 p = add(o, mul(d, t)); D(p); int m = cm; v3 N = norm(p, pre * 1.5f); L += luce(p, d, m, N); cn[m]++; n++; }
      if (n * 2 < SS * SS) { b[y * W + x] = 0; continue; } int m = 0; for (int i = 1; i < 64; i++) if (cn[i] > cn[m]) m = i; float l = L / n * 15 + BAY[(y & 3) * 4 + (x & 3)] / 16 * .95f; b[y * W + x] = 16 + MA[m].r * 16 + (int)cl(l, 1, 15); }
}
