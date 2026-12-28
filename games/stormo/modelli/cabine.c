// Le quattro cabine, 320x200, viste piatte: un punto del disegno è un punto dello schermo. 0 = trasparente (si vede lo spazio). Uso: cabine rondine|gheppio|astore|albatro
// I vetri degli strumenti sono scavati qui; che cosa ci sta scritto lo disegna cabina.js, con gli stessi rettangoli.
#include "base.h"
#define W 320
#define H 200
static int A, B, S, K, R, L, N, T2; static int q; typedef struct { float x, y, w, h; int t; } Re; static Re RR[16]; static int nr; // t: 0 quadro, 1 tondo
static void re(float x, float y, float w, float h, int t) { RR[nr++] = (Re){x, y, w, h, t}; }
static float quadri(v3 p, float d, int cor, float z) { for (int i = 0; i < nr; i++) { Re *r = &RR[i]; v3 c = V(r->x + r->w / 2, r->y + r->h / 2, z); float f = r->t ? cilz(p, c, r->w / 2 + 3, 5, 1.5f) : box(p, c, V(r->w / 2 + 3, r->h / 2 + 3, 5), 3); float b = r->t ? cilz(p, c, r->w / 2, 40, .5f) : box(p, c, V(r->w / 2, r->h / 2, 40), 1.5f); d = fmaxf(d, -b); U(fmaxf(f, -b), cor); } return d; }
static float vetri(v3 p, float z) { for (int i = 0; i < nr; i++) { Re *r = &RR[i]; v3 c = V(r->x + r->w / 2, r->y + r->h / 2, z - 9); U(r->t ? cilz(p, c, r->w / 2 + 1, 2, .5f) : box(p, c, V(r->w / 2 + 1, r->h / 2 + 1, 2), .5f), N); } return 0; }
static float viti(v3 p, float x, float y, float z) { v3 c = V(x, y, z); float d = sph(p, c, 1.7f); return d; }
static float tasti(v3 p, float x, float y, int n, int m, float z) { v3 k = V(p.x - x - 7 * cl(roundf((p.x - x) / 7), 0, n - 1), p.y - y - 6 * cl(roundf((p.y - y) / 6), 0, m - 1), p.z - z); int i = roundf((p.x - x) / 7) + 9 * roundf((p.y - y) / 6); U(box(k, V(0, 0, 0), V(2.4f, 1.7f, 2), .8f), h1(i + q * 7) > .72f ? L : h1(i + 3 + q) > .7f ? R : S); return 0; }
static float mv(v3 p) {
  float s = fabsf(p.x - 160); v3 m = V(s, p.y, p.z);
  if (q == 0) { // Rondine: abitacolo stretto, un arco solo, cruscotto a goccia
    float ar = fabsf(len(V(s / 1.42f, (p.y - 118) / 1.0f, 0)) - 113) * .8f - 4.5f; ar = fmaxf(ar, fabsf(p.z - 30) - 6); ar = fmaxf(ar, p.y - 150); U(ar, A); U(fmaxf(fabsf(len(V(s / 1.42f, p.y - 118, 0)) - 113) * .8f - 1.2f, fabsf(p.z - 38) - 3), S);
    float y0 = 131 + 9 * powf(s / 62, 2) - 5 * expf(-powf(s / 26, 2)); float d = box(p, V(160, 232, 10), V(170, 100, 16), 6); d = smax(d, (y0 - p.y) * .75f, 7); float du = d; du = quadri(p, du, B, 27); U(du, A); U(fmaxf(fabsf(p.y - y0 - 1) - 2.2f, fabsf(p.z - 25) - 5), K); vetri(p, 27); tasti(p, 60, 188, 4, 1, 27); tasti(p, 239, 188, 4, 1, 27); U(viti(m, 50, 176, 26), S); U(viti(m, 28, 158, 26), S); U(cap(p, V(18, 200, 52), V(26, 170, 58), 7, 6), K); U(cap(p, V(26, 170, 58), V(28, 160, 60), 8, 8), R); }
  if (q == 1) { // Gheppio: due montanti inclinati, plancia larga e piatta, tettuccio basso
    U(fmaxf(cap(V(s, p.y, 0), V(116, 140, 0), V(76, -8, 0), 6.5f, 5), fabsf(p.z - 28) - 7), A); U(cap(m, V(116, 138, 37), V(77, -8, 37), 1.6f, 1.4f), S); U(box(p, V(160, 2, 28), V(200, 6, 9), 3), A); U(box(V(p.x - 40 * roundf((p.x - 160) / 40) - 0, p.y, p.z), V(160 - 40 * roundf(160 / 40.f) + 0, 4, 38), V(3, 2.5f, 3), 1), S); U(fmaxf(cap(V(s, p.y, 0), V(200, 74, 0), V(108, 108, 0), 3.5f, 4), fabsf(p.z - 26) - 5), A);
    float d = box(p, V(160, 236, 8), V(190, 104, 18), 5); d = smax(d, (138 - 10 * ss(66, 84, s) + 12 * ss(100, 160, s) - p.y) * .8f, 4); d = quadri(p, d, B, 27); U(d, A); vetri(p, 27); U(box(p, V(160, 138, 26), V(74, 3, 6), 2.5f), K); tasti(p, 131, 190, 9, 1, 27); for (int i = 0; i < 6; i++) U(viti(m, 26 + i * 25, 147 - 8 * (i == 2), 26), S); U(cap(p, V(300, 200, 50), V(296, 168, 58), 7, 6), K); U(box(p, V(295, 160, 60), V(9, 7, 7), 4), K); U(sph(p, V(292, 157, 67), 3.2f), R); }
  if (q == 2) { // Astore: goccia di vetro, solo un orlo basso, plancia centrale e due bracci
    float or1 = fabsf(len(V(s / 1.18f, (p.y - 210) / 1.42f, 0)) - 146) * .8f - 2.6f; U(fmaxf(or1, fabsf(p.z - 24) - 5), A); U(fmaxf(or1 + 1.8f, fabsf(p.z - 31) - 2), T2);
    float d = box(p, V(160, 240, 8), V(200, 110, 18), 7), y0 = 146 - 11 * ss(70, 50, s) + 16 * ss(50, 92, s) - 26 * ss(92, 150, s); d = smax(d, (y0 - p.y) * .7f, 8); d = quadri(p, d, B, 27); U(d, A); vetri(p, 27); U(cap(m, V(44, 198, 27), V(86, 198, 27), 1.3f, 1.3f), T2); tasti(p, 78, 188, 4, 1, 27); tasti(p, 218, 188, 4, 1, 27); U(viti(m, 60, 150, 24), S); }
  if (q == 3) { // Albatro: vetrata a telaio, trave sopra la testa piena di interruttori, plancia alta
    U(box(p, V(160, 3, 26), V(200, 17, 14), 5), A); for (int i = 0; i < 14; i++) U(cap(p, V(64 + i * 15, 10, 38), V(64 + i * 15, 14 - 4 * (h1(i) > .5f), 44), 1.6f, 1.2f), h1(i * 3) > .75f ? R : S); U(fmaxf(cap(V(s, p.y, 0), V(112, 150, 0), V(100, 10, 0), 6, 6), fabsf(p.z - 28) - 8), A); U(box(V(s, p.y - 24 * roundf(p.y / 24), p.z), V(106 + (p.y - 80) * .085f, 0, 37), V(1.8f, 1.8f, 2), 1.5f), S); U(fmaxf(cap(V(s, p.y, 0), V(104, 92, 0), V(200, 84, 0), 4.5f, 4.5f), fabsf(p.z - 26) - 6), A);
    float d = box(p, V(160, 232, 10), V(200, 104, 20), 4); d = smax(d, (132 + 6 * ss(88, 96, s) - p.y), 3); d = quadri(p, d, B, 31); U(d, A); vetri(p, 31); U(box(p, V(160, 131, 30), V(90, 3.4f, 7), 2.5f), K); U(box(p, V(160, 197, 32), V(150, 2, 2), 1), R); for (int i = 0; i < 9; i++) U(viti(m, 8 + i * 19, 136 + (s > 90) * 6, 30), S); }
  return cd;
}
static float ti(v3 p, v3 n, int m) { if (m == A) return (noise(V(p.x * .8f, p.y * .8f, 3)) - .5f) * .22f + (h1(floorf(p.x / 40) * 3 + floorf(p.y / 26) * 7) - .5f) * .08f - (fminf(fr(p.x / 40), fr(p.y / 26)) < .03f ? .25f : 0); if (m == K) return (noise(V(p.x, p.y, 1)) - .5f) * .3f; return 0; }
int main(int c, char **a) {
  const char *n[4] = {"rondine", "gheppio", "astore", "albatro"}; for (int i = 0; i < 4; i++) if (!strcmp(n[i], a[1])) q = i; int col[4] = {FERRO, FERRO, FERRO, SABBIA}, ac[4] = {RAME, BLU, ROSSO, RAME};
  A = mat(col[q], q == 3 ? -.42f : -.25f + (q == 2) * .1f, .22f, 14, 0); B = mat(FERRO, -.42f, .5f, 24, 0); S = mat(FERRO, .1f, .6f, 24, 0); K = mat(FERRO, -.62f, .15f, 10, 0); R = mat(ROSSO, 0, .5f, 20, 0); L = mat(FUOCO, 0, 0, 1, .72f); N = mat(NOTTE, -.8f, 0, 1, .07f); T2 = mat(ac[q], 0, .4f, 20, 0);
  // gli strumenti: gli stessi numeri di cabina.js
  if (q == 0) { re(136, 141, 48, 48, 1); re(76, 146, 50, 40, 0); re(194, 146, 50, 40, 0); }
  if (q == 1) { re(22, 150, 46, 46, 1); re(84, 148, 44, 38, 0); re(136, 146, 48, 40, 0); re(192, 148, 44, 38, 0); }
  if (q == 2) { re(118, 143, 40, 34, 0); re(162, 143, 40, 34, 0); re(26, 146, 44, 44, 1); re(250, 148, 46, 38, 0); re(118, 184, 84, 9, 0); }
  if (q == 3) { re(56, 144, 50, 50, 1); re(114, 144, 44, 36, 0); re(162, 144, 44, 36, 0); re(214, 144, 52, 42, 0); re(8, 150, 40, 38, 0); re(272, 150, 40, 38, 0); }
  mappa = mv; tinta = ti; scala = 26; ambi = .2f; cie = V(0, -.8f, .6f); LU[nl++] = (Luce){nrm(V(-.45f, -.75f, .7f)), .72f, 0, 1}; LU[nl++] = (Luce){nrm(V(.8f, -.1f, .5f)), .16f, 0, 1};
  static unsigned char b[W * H]; Cam C = {V(0, 0, 0), V(0, 0, 0), 1, 0, 0, 1, 460}; rendi(b, W, H, C, 2, 0, 0, W, H, .05f); fwrite(b, 1, W * H, stdout); return 0;
}
