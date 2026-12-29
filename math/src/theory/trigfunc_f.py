"""「三角関数」の図"""
from geo import *
def unit(F, cx, cy, r, m=1.28):
    F.a(cx - r * m, cy, cx + r * m, cy, GR, 1.3, s=7); F.a(cx, cy + r * m, cx, cy - r * m, GR, 1.3, s=7); F.c(cx, cy, r, 'none', GR, 1.8); return lambda a, q=1: on(cx, cy, r * q, a)
def arcp(F, cx, cy, r, a, b, w=5): F.arc(cx, cy, r, a, b, K, w); return F

@fig('trigfunc-radian', 210, cap='半径と同じ長さを、弧に巻きつける。')
def _(F):
    cx, cy, r = 128, 112, 78; F.c(cx, cy, r, 'none', GR, 1.6); d = 180 / pi; F.l(cx, cy, cx + r, cy, K, 2.6); F.arc(cx, cy, r, 0, d, K, 5); e = on(cx, cy, r, d); F.l(cx, cy, *e, K, 2); F.arc(cx, cy, 24, 0, d, K, 1.6, lab='1', lr=36)
    F.t(cx + 42, cy + 18, '$r$'); m = on(cx, cy, r + 15, 30); F.t(m[0], m[1] + 5, '$r$'); F.num(e[0] + 8, e[1] - 16, 1); F.l(cx - r, cy, cx, cy, GR, 1.4, '5 4')
    F.num(246, 62, 2); F.t(262, 67, '半周で $π$', a='s'); F.num(246, 106, 3); F.t(262, 111, '弧の長さ $rθ$', a='s')

@fig('trigfunc-unitcircle', 224, cap='半径1の円の上の点。')
def _(F):
    P = unit(F, 146, 112, 80); a = 40; p = P(a); q = (p[0], 112); F.l(146, 112, *p, K, 2.2); F.l(*q, *p, K, TH); F.l(146, 112, *q, K, TH); F.dot(*p, r=5); F.arc(146, 112, 22, 0, a, K, 1.6, lab='$θ$', lr=35)
    s = P(a + 180); F.l(146, 112, *s, GR, 1.6, '5 4'); F.dot(*s, r=5); F.num(146 + 34, 128, 1); F.num(p[0] + 18, 88, 2); F.num(s[0] - 14, s[1] + 14, 3); F.t(256, 66, '横 cos$θ$', a='s', z=13).t(256, 88, '縦 sin$θ$', a='s', z=13); F.t(256, 180, '半周先は両方 −1倍', a='s', z=13) if 0 else F.t(110, 214, '$θ$＋$π$', z=13)

@fig('trigfunc-graph', 210, cap='円の高さを、角の順に横へ並べる。')
def _(F):
    cx, cy, r = 62, 104, 44; F.c(cx, cy, r, 'none', GR, 1.8); x0, k = 132, 38; F.a(cx - r - 8, cy, 392, cy, GR, 1.3, s=7); a = 60; p = on(cx, cy, r, a); F.l(cx, cy, *p, K, 2); F.dot(*p, r=5)
    f = lambda t: cy - r * sin(t); F.pl([(x0 + k * t, f(t)) for t in [i * 2 * pi / 80 for i in range(81)]], K, TH); X = x0 + k * rad(a); F.d(*p, X, p[1]); F.dot(X, p[1], r=5); F.l(x0, cy - 52, x0, cy + 52, GR, 1.3)
    F.num(p[0] - 4, p[1] - 18, 1); F.num(X + 6, p[1] - 22, 2); e = x0 + k * 2 * pi; F.l(x0, 176, e, 176, K, 1.6, chk=False).l(x0, 170, x0, 182, K, 1.6, chk=False).l(e, 170, e, 182, K, 1.6, chk=False); F.num((x0 + e) / 2 - 24, 194, 3); F.t((x0 + e) / 2 - 8, 199, '周期 2$π$', a='s', z=13); F.t(x0 + k * pi + 4, cy + 18, '$π$', z=13)

@fig('trigfunc-addition', 226, cap='角 α、β の動径の先を、線で結ぶ。')
def _(F):
    cx, cy, r = 150, 186, 140; F.a(cx - 60, cy, cx + 178, cy, GR, 1.3, s=7); F.a(cx, cy + 14, cx, cy - 170, GR, 1.3, s=7); F.arc(cx, cy, r, 0, 100, GR, 1.6); A, B = on(cx, cy, r, 72), on(cx, cy, r, 25); F.pg([(cx, cy), A, B], 'body'); F.l(cx, cy, *A, K, 2.4).l(cx, cy, *B, K, 2.4).l(*A, *B, K, TH); F.dot(*A, r=5).dot(*B, r=5)
    F.t(A[0] + 14, A[1] - 6, '(cosα, sinα)', a='s', z=13).t(B[0] + 12, B[1] + 2, '(cosβ, sinβ)', a='s', z=13); F.arc(cx, cy, 40, 25, 72, K, 1.6, lab='$α$−$β$', lr=62); F.num(A[0] - 22, A[1] - 2, 1); m = mix(A, B, .5); F.num(m[0] + 17, m[1] - 6, 2); F.num(cx + 88, cy - 14, 3) if 0 else F.num(cx + 26, cy - 88, 3)

@fig('trigfunc-two-lines', 210, cap='傾きは、横軸となす角の tan。')
def _(F):
    C = Co(F, 90, 168, 46, -1.2, 5.4, -.5, 3.2); C.s((-.15, -.45), (1.03, 3.09), K, 2.6).s((-.8, -.4), (4.8, 2.4), K, 2.6); o = C.p(0, 0); a, b = 71.565, 26.565; F.arc(*o, 30, 0, a, GR, 1.5); F.arc(*o, 62, b, a, K, 2.6); F.arc(*o, 84, 0, b, GR, 1.5); q = on(*o, 82, 50); F.t(q[0], q[1] + 5, '$θ$', b=True); F.num(o[0] + 26, 34, 1); F.num(C.p(4.1, 0)[0], C.p(0, 2.05)[1] - 18, 2); F.num(q[0] + 22, q[1] - 8, 3); q = on(*o, 98, 12); F.t(q[0], q[1] + 5, '$β$', GR); F.t(o[0] + 40, o[1] - 14, '$α$', GR) if 0 else None

@fig('trigfunc-double', 214, cap='1つの角が 2α の二等辺三角形。等しい辺は1。')
def _(F):
    A, B, C_ = (200, 34), (92, 172), (308, 172); M = (200, 172); tri(F, A, B, C_, None, 2.6); F.pg([A, M, C_], 'body'); F.pl([A, M, C_, A], K, 2.4); rt(F, M, A, C_); ang(F, A, B, M, 26, '$α$', 40); ang(F, A, M, C_, 30, '$α$', 44); F.t(136, 100, '1').t(264, 100, '1'); F.num(76, 160, 1) if 0 else F.num(200, 18, 1); F.num(254, 190, 2); F.t(270, 195, 'sin$α$', a='s', z=13); F.num(184, 132, 3); F.t(170, 137, 'cos$α$', a='e', z=13)

@fig('trigfunc-synthesis', 214, cap='点 (a, b) までの距離と、角。')
def _(F):
    C = Co(F, 110, 176, 62, -.6, 3.6, -.3, 2.5); a, b = 2.3, 1.55; o = C.p(0, 0); p = C.p(a, b); F.l(*o, *p, K, TH); F.d(p[0], o[1], *p); F.d(o[0], p[1], *p); F.dot(*p, r=5.5); F.t(p[0], o[1] + 18, '$a$').t(o[0] - 12, p[1] + 5, '$b$'); F.arc(*o, 40, 0, math.degrees(math.atan2(b, a)), K, 1.8, lab='$α$', lr=54); F.num(p[0] + 16, p[1] - 12, 1); m = mix(o, p, .56); F.num(m[0] - 14, m[1] - 18, 2); F.num(o[0] + 78, o[1] - 14, 3)

@fig('trigfunc-sum-product', 196, cap='2つの加法定理を、縦に並べる。')
def _(F):
    for y, s, m in ((44, 'sin($α$＋$β$)', '＋'), (88, 'sin($α$−$β$)', '−')): F.t(118, y + 5, s, a='e'); F.t(130, y + 5, '＝'); F.r(146, y - 17, 92, 34, 'body', K, 1.8, rx=0); F.t(192, y + 5, 'sin$α$cos$β$', halo=False); F.t(254, y + 5, m, b=True); F.r(270, y - 17, 92, 34, 'none', K, 1.8, rx=0, dash='5 4'); F.t(316, y + 5, 'cos$α$sin$β$')
    F.num(22, 66, 1); F.l(40, 116, 366, 116, K, 1.6, chk=False); F.num(192, 136, 2); F.t(208, 141, '2倍になる', a='s', z=13); F.num(300, 160, 3); F.t(316, 165, '消える', a='s', z=13); F.t(120, 141, '足す', a='e', b=True)

@fig('trigfunc-equation', 224, cap='cosθ＝−√3/2 を、円で解く。')
def _(F):
    P = unit(F, 190, 112, 80); x = 190 - 80 * sqrt(3) / 2; F.l(x, 22, x, 202, K, 2.4); [F.l(190, 112, *P(a), K, 1.8) for a in (150, 210)]; [F.dot(*P(a), r=5.5) for a in (150, 210)]; F.num(x - 2, 14, 1) if 0 else F.num(x - 18, 34, 1); F.num(x - 20, 72, 2); F.num(x - 20, 152, 3); F.t(x - 34, 77, '5$π$/6', a='e', z=13).t(x - 34, 157, '7$π$/6', a='e', z=13); F.t(x + 10, 128, '−√3/2', a='s', z=13) if 0 else None

@fig('trigfunc-inequality', 224, cap='sinθ＞1/2 を、円で解く。')
def _(F):
    P = unit(F, 190, 112, 80); y = 112 - 40; F.l(92, y, 292, y, K, 1.8, '6 4'); F.arc(190, 112, 80, 30, 150, K, 5.5); [F.c(*P(a), 5.5, 'figbg', K, 2.2) for a in (30, 150)]; F.t(276, 66, '$π$/6', a='s', z=13).t(104, 66, '5$π$/6', a='e', z=13); F.num(306, 72 + 14, 1) if 0 else F.num(306, 86, 1); F.num(244, 30, 2); F.num(190 + 40, 164, 3) if 0 else F.num(248, 186, 3)

@fig('trigfunc-quadratic', 210, cap='t＝sinθ とおくと、t は −1 から 1 まで。')
def _(F):
    C = Co(F, 160, 118, 40, -2.2, 4.4, -2.1, 2.7, o=False, xl='$t$'); f = lambda t: -(t - 1) ** 2 + 2; C.f(f, -1.05, -1, GR, 1.6).f(f, 1, 3.05, GR, 1.6).f(f, -1, 1, K, TH); C.d((-1, -2), (1, 2), r=5.5); C.s((-1, 0), (-1, -2), GR, 1.4, '5 4').s((1, 0), (1, 2), GR, 1.4, '5 4'); C.t(-1, 0, '−1', 0, -8, z=13).t(1, 0, '1', 0, 18, z=13); C.n(0, 0, 1, -16, 16); C.n(1, 2, 2, 0, -18); C.n(-1, -2, 3, -20, 0); C.t(1, 2, '最大', 20, -10, a='s', z=13).t(-1, -2, '最小', -34, 5, a='e', z=13)

@fig('trigfunc-sincos-t', 224, cap='円の上の点で、x＋y の値をくらべる。')
def _(F):
    P = unit(F, 170, 112, 72, 1.36); r = 72
    for t, c, w, d in ((sqrt(2), K, 2.6, None), (.55, GR, 1.4, '5 4'), (-sqrt(2), K, 2.6, None)): T = t * r; m = T / 2; F.l(170 + m - 52, 112 - m - 52, 170 + m + 52, 112 - m + 52, c, w, d)
    F.dot(*P(45), r=5.5).dot(*P(225), r=5.5); F.num(170 + 86, 112 + 66, 1); F.num(P(45)[0] + 24, P(45)[1] - 14, 2); F.num(P(225)[0] - 24, P(225)[1] + 14, 3); F.t(P(45)[0] + 40, P(45)[1] - 9, '√2', a='s').t(P(225)[0] - 40, P(225)[1] + 19, '−√2', a='e')

@fig('trigfunc-homogeneous', 210, cap='θ が1周する間に、2θ の点は2周する。')
def _(F):
    for cx, s, n_ in ((96, '$θ$', 1), (300, '2$θ$', 2)):
        F.c(cx, 96, 58, 'none', GR, 1.8); F.a(cx - 74, 96, cx + 78, 96, GR, 1.3, s=6); a = 32 * n_; p = on(cx, 96, 58, a); F.l(cx, 96, *p, K, 2.6); F.dot(*p, r=5); F.arc(cx, 96, 20, 0, a, K, 1.8, lab=s, lr=36); F.num(cx - 28, 182, n_)
    F.t(84, 187, '2次の式', a='s', z=13).t(288, 187, '1次の式', a='s', z=13); F.a(180, 70, 216, 70, K, 2.4, s=9); F.num(198, 48, 3)

@fig('x-rd', 206, cap='まわりの長さが 12 の扇形。')
def _(F):
    o = (90, 170); a = 58; r = 150; p = on(*o, r, a); q = (o[0] + r, o[1]); F.path(f'M{o[0]} {o[1]}L{q[0]} {q[1]}A{r} {r} 0 0 0 {p[0]:.1f} {p[1]:.1f}Z', K, 2.8, 'body'); F.arc(*o, 26, 0, a, K, 1.6, lab='$θ$', lr=40); F.t(o[0] + 80, 190, '$r$').t(o[0] + 24, 96, '$r$'); m = on(*o, r + 30, 28); F.t(m[0], m[1], '12−2$r$')

@fig('x-gp', 200, cap='y＝a sin(bx−c) のグラフ。')
def _(F):
    x0, y, k, A = 90, 96, 46, 48; F.a(30, y, 384, y, GR, 1.3, s=7); F.a(x0, 176, x0, 18, GR, 1.3, s=7); f = lambda t: y - A * sin(2 * (t - pi / 6)); F.pl([(x0 + k * t, f(t)) for t in [-.9 + i * 6.8 / 120 for i in range(121)]], K, TH); a, b = x0 + k * 5 * pi / 12, x0 + k * 11 * pi / 12; F.d(a, y, a, y - A); F.d(b, y, b, y + A); F.dot(a, y - A, r=5).dot(b, y + A, r=5); F.d(x0, y - A, a, y - A); F.t(a, y + 19, '5$π$/12', z=13).t(b, y - 9, '11$π$/12', z=13).t(x0 - 10, y - A + 5, '3', a='e', z=13)

@fig('x-tn', 214, cap='高さ 8 m の像が、高さ 2 m の台にのっている。')
def _(F):
    x, y, k = 300, 186, 16; F.l(40, y, 360, y, K, 1.8, chk=False); F.r(x, y - 2 * k, 26, 2 * k, 'none', K, 2, rx=0).r(x, y - 10 * k, 26, 8 * k, 'body', K, 2, rx=0); e = (x - 4.47 * k * 2.6, y); F.l(*e, x, y - 10 * k, K, 2).l(*e, x, y - 2 * k, K, 2); F.dot(*e, r=5); ang(F, e, (x, y - 2 * k), (x, y - 10 * k), 46, '$θ$', 62); F.t(x + 36, y - 6 * k + 5, '8', a='s').t(x + 36, y - k + 5, '2', a='s').t((e[0] + x) / 2, y + 18, '$x$')

@fig('x-tp', 200, cap='1つの頂点の角が 36° の二等辺三角形。')
def _(F):
    A, B, C_ = (110, 178), (110 + 160 * cos(rad(36)) * 2 / 2 * 1.0, 178), None; L = 190; A = (90, 178); B = (A[0] + L, 178); C_ = on(*A, L, 36); tri(F, A, B, C_, 'body', 2.6); D = inter(C_, (C_[0] + cos(rad(-108)), C_[1] - sin(rad(-108))), A, B); ang(F, A, B, C_, 34, '36°', 56); F.t(196, 196, '1', z=14) if 0 else F.t(A[0] + L / 2, 196, '1').t(C_[0] - 90, C_[1] + 46, '1')

@fig('x-sy', 206, cap='半円の上を、点 P が動く。')
def _(F):
    cx, cy, r = 200, 170, 120; F.arc(cx, cy, r, 0, 180, K, 2.2); a = 62; A, B = (cx - r, cy), (cx + r, cy); P = on(cx, cy, r, a); tri(F, A, B, P, 'body', 2.4); rt(F, P, A, B); ang(F, A, B, P, 34, '$θ$', 50); F.t(A[0] - 14, cy + 6, '$A$').t(B[0] + 14, cy + 6, '$B$').t(P[0] + 10, P[1] - 10, '$P$').t(cx, cy + 20, '2')

@fig('x-eq', 210, cap='横の線を動かして、交わる点を数える。')
def _(F):
    C = Co(F, 180, 140, 58, -1.9, 2.4, -1, 2.1, o=False, xl='$t$'); f = lambda t: 2 * t * t - t; C.f(f, -.98, -.96, GR).f(f, -1 + .06, 1, K, TH) if 0 else C.f(lambda t: (2 * t * t - t) * .6, -1, 1, K, TH); C.d((-1, 1.8), (1, .6), r=5); C.s((-1.5, .3), (1.7, .3), K, 1.6, '6 4'); C.t(-1, 0, '−1', 0, 18, z=13).t(1, 0, '1', 0, 18, z=13).t(1.7, .3, '$y$＝$k$', 8, -4, a='s', z=13) if 0 else (C.t(-1, 0, '−1', 0, 18, z=13).t(1, 0, '1', 0, 18, z=13), F.t(C.p(1.72, 0)[0] + 8, C.p(0, .3)[1] - 2, '$y$＝$k$', a='s', z=13))

@fig('x-iq', 214, cap='2つの条件に合う弧を、円で選ぶ。')
def _(F):
    P = unit(F, 190, 107, 76); F.l(100, 107, 280, 107, GR, 1.4) if 0 else None; x = 190 + 38; F.l(x, 20, x, 194, K, 1.8, '6 4'); F.t(x + 8, 30, '1/2', a='s', z=13); F.t(284, 124, '$x$', GR, z=13)

@fig('x-sc', 200, cap='t の範囲が、いつもより狭くなる。')
def _(F):
    C = Co(F, 120, 128, 46, -1.6, 4.4, -1.2, 2.4, o=False, xl='$t$'); f = lambda t: t - (t * t - 1); C.f(f, -.7, 1, GR, 1.6).f(f, 1, 1.414, K, 5).f(f, 1.414, 1.95, GR, 1.6); C.d((1, 1), (1.414, f(1.414)), r=5); C.s((1, 0), (1, 1), GR, 1.4, '5 4').s((1.414, 0), (1.414, f(1.414)), GR, 1.4, '5 4'); F.t(C.p(1, 0)[0] - 5, 146, '1', z=13).t(C.p(1.414, 0)[0] + 9, 146, '√2', z=13)
