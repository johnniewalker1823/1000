// Gli irkani: teste a piastre d'osso, quattro occhi stretti, mandibole che si aprono parlando. Uso: irkani chi bocca(0-2)
#include "base.h"
#define W 96
#define H 112
static int mP, mS, mO, mT, mM, mC; static float ap; static int chi;
static float mv(v3 p) {
  float s = fabsf(p.x); v3 q = V(s, p.y, p.z); float d = ell(p, V(0, .35f, -.2f), V(.72f, .95f, 1.0f)); d = smin(d, ell(p, V(0, -.25f, .25f), V(.5f, .7f, .62f)), .25f); d = smin(d, ell(q, V(.42f, .0f, .35f), V(.22f, .34f, .3f)), .15f); U(d + .03f, mS);
  // piastre: fronte, zigomi, naso
  float f = ell(q, V(.2f, .72f, .2f), V(.42f, .5f, .66f)); f = smax(f, .02f - s, .04f); U(f, mP); U(ell(q, V(.52f, -.02f, .4f), V(.2f, .36f, .34f)), mP); U(smin(cap(p, V(0, .42f, .84f), V(0, -.22f, 1.0f), .1f, .07f), cap(q, V(.05f, .4f, .82f), V(.5f, .5f, .52f), .07f, .05f), .08f), mP); U(ell(q, V(.66f, .45f, -.15f), V(.16f, .5f, .55f)), mP);
  // occhi: due per parte, stretti
  U(ell(rz(sub(q, V(.24f, .2f, .78f)), -.32f), V(0, 0, 0), V(.14f, .038f, .08f)), mO); U(ell(rz(sub(q, V(.38f, .02f, .7f)), -.5f), V(0, 0, 0), V(.09f, .026f, .07f)), mO);
  // mandibole
  float a = ap; v3 m0 = V(.42f + a * .3f, -.42f, .42f), m1 = V(.36f + a * .8f, -.78f, .68f), m2 = V(.08f + a * .75f, -.94f - a * .2f, .92f); U(smin(cap(q, m0, m1, .15f, .11f), cap(q, m1, m2, .11f, .03f), .06f), mP); U(ell(p, V(0, -.62f, .6f), V(.26f, .22f + a * .4f, .22f)), mS); U(cap(q, V(.1f, -.5f, .86f), V(.09f, -.74f - a * .2f, .88f), .05f, .02f), mP);
  // corna e creste: ognuno le sue
  if (chi == 0) for (int i = 0; i < 3; i++) U(cap(q, V(.3f + i * .16f, 1.0f - i * .16f, -.1f - i * .2f), V(.46f + i * .34f, 1.62f - i * .32f, -.5f - i * .16f), .1f, .015f), mP); if (chi == 1) U(smin(cap(q, V(.6f, .75f, -.1f), V(1.05f, 1.05f, -.05f), .13f, .1f), cap(q, V(1.05f, 1.05f, -.05f), V(1.05f, 1.6f, .3f), .1f, .015f), .08f), mP); if (chi == 2) { v3 z = sub(p, V(0, .95f, -.3f)); U(smax(fabsf(z.x) - .05f, len(V(0, z.y * 1.1f, z.z)) - .75f, .05f), mC); } if (chi == 3) U(cap(q, V(.55f, .6f, -.3f), V(1.1f, .2f, -.8f), .15f, .03f), mP); if (chi == 4) for (int i = 0; i < 7; i++) { float t = (i - 3) * .42f; U(cap(p, V(sinf(t) * .6f, .55f + cosf(t) * .65f, -.25f), V(sinf(t) * 1.12f, .55f + cosf(t) * 1.2f, -.35f), .09f, .02f), mC); }
  U(cap(p, V(0, -.7f, -.25f), V(0, -1.9f, -.4f), .4f, .5f), mS); for (int i = 0; i < 3; i++) { float y = -1.1f - i * .2f; U(ell(p, V(0, y, -.1f), V(.52f + i * .14f, .13f, .5f + i * .1f)), mP); }
  U(ell(p, V(0, -2.35f, -.35f), V(1.55f, .85f, .85f)), mT); U(ell(q, V(1.15f, -1.75f, -.3f), V(.55f, .3f, .55f)), mP); U(cap(q, V(1.2f, -1.6f, -.3f), V(1.45f, -1.0f, -.5f), .12f, .02f), mP); U(sph(p, V(0, -1.75f, .5f), .13f), mO); return cd;
}
static float ti(v3 p, v3 n, int m) { if (m == mP) return -.3f * (noise(mul(p, 9)) - .4f) - (fr(p.y * 5 + noise(mul(p, 3)) * 1.2f) < .07f ? .22f : 0) - .1f; if (m == mS) return -.25f * noise(mul(p, 14)); if (m == mT) return fr(p.x * 3) < .08f ? -.3f : 0; return 0; }
int main(int c, char **a) { chi = atoi(a[1]); int b0 = atoi(a[2]); ap = b0 * .11f; int R[5] = {BRONZO, FERRO, ROSSO, RAME, SABBIA}, T[5] = {ROSSO, NOTTE, VIOLA, LEGNO, ROSSO}; mP = mat(R[chi], .02f, .25f, 16, 0); mS = mat(chi == 1 ? NOTTE : BRONZO, -.55f, .1f, 10, 0); mO = mat(FUOCO, 0, 0, 1, .8f); mT = mat(T[chi], -.15f, .3f, 16, 0); mM = mat(FERRO, 0, .3f, 10, 0); mC = mat(chi == 4 ? FUOCO : ROSSO, -.1f, .3f, 16, 0);
  mappa = mv; tinta = ti; ambi = .13f; LU[nl++] = (Luce){nrm(V(-.6f, .7f, .55f)), .8f, 0, 1}; LU[nl++] = (Luce){nrm(V(.9f, -.1f, .1f)), .5f, 0, 1}; unsigned char b[W * H]; float an = .3f; Cam C = {V(sinf(an) * 8.2f, .1f, cosf(an) * 8.2f), V(0, -.2f, .1f), 250, 48, 58, 0, 14}; rendi(b, W, H, C, 3, 0, 0, W, H, .0012f); fwrite(b, 1, W * H, stdout); return 0; }
