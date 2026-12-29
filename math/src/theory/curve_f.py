"""「式と曲線」の図"""
from geo import *

def ell(C, a, b, x0=0, y0=0, c=K, w=TH, dash=None, t0=0, t1=360): C.F.pl([C.p(x0 + a * cos(rad(t0 + (t1 - t0) * i / 90)), y0 + b * sin(rad(t0 + (t1 - t0) * i / 90))) for i in range(91)], c, w, dash); return C
def hyp(C, a, b, t, x0=0, y0=0, c=K, w=TH, sg=(1, -1)):
    for s in sg: C.F.pl([C.p(x0 + s * a * math.cosh(-t + 2 * t * i / 60), y0 + b * math.sinh(-t + 2 * t * i / 60)) for i in range(61)], c, w)
    return C
def para(C, p, y0, y1, X=0, Y=0, c=K, w=TH, dash=None): C.F.pl([C.p(X + (y0 + (y1 - y0) * i / 60) ** 2 / (4 * p), Y + y0 + (y1 - y0) * i / 60) for i in range(61)], c, w, dash); return C

@fig('curve-parabola', 224, cap='点 F と、直線 x＝−p から同じ距離にある点。')
def _(F):
    C = Co(F, 130, 112, 38, -2, 6.2, -2.7, 2.75, o=False); para(C, 1, -2.6, 2.6 if 0 else 2.55); C.s((-1, -2.6), (-1, 2.6), GR, 2); P = (1.44, 2.4); P = (4 * .9 / 2.4 if 0 else 2.1 ** 2 / 4, 2.1); C.s((1, 0), P, K, 2.2).s(P, (-1, P[1]), K, 2.2); rt(F, C.p(-1, P[1]), C.p(-1, 0), C.p(*P)); C.d((1, 0), P, r=5); C.t(1, 0, 'F', 4, 20, b=True).t(*P, 'P', 4, -11, b=True); eqm(F, C.p(1, 0), C.p(*P)); eqm(F, C.p(-1, P[1]), C.p(*P)); C.n(1.05, 1.05, 1, 24, 2) if 0 else C.n(1.35, 1.05, 1, 12, 4); C.n(.45, P[1], 2, 0, 18) if 0 else C.n(-.4, P[1], 2, 0, 18); C.t(-1, 0, '−$p$', -14, 18, z=13); C.n(0, 0, 3, -14, 16)

@fig('curve-ellipse', 222, cap='2つの焦点からの距離の和が、いつも同じ点。')
def _(F):
    C = Co(F, 200, 112, 28, -6.4, 6.8, -3.7, 3.8, o=False); ell(C, 5, 3); P = (5 * cos(rad(58)), 3 * sin(rad(58))); C.s((-4, 0), P, K, 2.2).s((4, 0), P, K, 2.2); C.s((-4, 0), (0, 3), GR, 1.4, '5 4'); C.d((-4, 0), (4, 0), P, (0, 3), r=4.5); C.t(*P, 'P', 8, -8, b=True).t(-4, 0, "F′", 0, 20, z=13).t(4, 0, 'F', 0, 20, z=13).t(5, 0, '$a$', 11, 18, z=13).t(0, 3, '$b$', -12, -8, z=13); C.n(-.9, 1.28, 1, 0, 14); C.n(3.35, 1.25, 2, 12, 0); C.n(-2, 1.5, 3, -12, -12)

@fig('curve-hyperbola', 230, cap='長方形の対角線が、漸近線になる。')
def _(F):
    C = Co(F, 200, 114, 26, -6.6, 7, -4, 4.05, o=False); hyp(C, 2, 1.5, 1.6); m = .75; C.s((-5, -5 * m), (5, 5 * m), GR, 1.5, '5 4').s((-5, 5 * m), (5, -5 * m), GR, 1.5, '5 4'); F.pl([C.p(*q) for q in ((2, 1.5), (-2, 1.5), (-2, -1.5), (2, -1.5), (2, 1.5))], K, 1.6); C.d((2.5, 0), (-2.5, 0), r=5); C.t(2.5, 0, 'F', 10, 19, z=13).t(-2.5, 0, "F′", -10, 19, z=13); C.n(-.9, 1.5, 1, 0, -15); C.n(4.9, 4.9 * m, 2, 14, 0); C.n(3.6, -2.245, 3)

@fig('curve-shift', 208, cap='形はそのまま。中心ごと動かす。')
def _(F):
    C = Co(F, 120, 132, 30, -3.6, 8.4, -2.4, 4.2, o=False); ell(C, 3, 2, c=GR, w=1.8, dash='5 4'); ell(C, 3, 2, 4, 1.6); c = sqrt(5); C.d((c, 0), (0, 0), r=3.5); C.d((4, 1.6), (4 + c, 1.6), (4 - c, 1.6), r=4.5); F.a(*C.p(0, 0), *C.p(3.86, 1.54), K, 2.2, s=9); C.n(-2.2, .7, 1); C.n(.9, .36, 2, 10, 14); C.n(4 + c, 1.6, 3, 0, -18)

@fig('curve-locus-def', 176, cap='条件の言葉と、できる曲線。')
def _(F):
    F.pl([(66 + 46 * cos(rad(4 * i)), 74 + 32 * sin(rad(4 * i))) for i in range(91)], K, TH); p = (66 + 46 * cos(1.1), 74 - 32 * sin(1.1)); F.l(33, 74, *p, GR, 1.8); F.l(99, 74, *p, GR, 1.8); F.dot(33, 74).dot(99, 74).dot(*p)
    [F.pl([(200 + s * 18 * math.cosh(-1.4 + .07 * i), 74 + 26 * math.sinh(-1.4 + .07 * i)) for i in range(41)], K, TH) for s in (1, -1)]; q = (200 + 18 * math.cosh(1.0), 74 - 26 * math.sinh(1.0)); F.l(168, 74, *q, GR, 1.8); F.l(232, 74, *q, GR, 1.8); F.dot(168, 74).dot(232, 74).dot(*q)
    F.pl([(318 + y * y / 40, 74 + y) for y in range(-44, 45, 2)], K, TH); F.l(308, 24, 308, 124, GR, 2); r = (318 + 28 * 28 / 40, 46); F.l(308, 46, *r, GR, 1.8); F.l(328, 74, *r, GR, 1.8); F.dot(328, 74).dot(*r)
    for x, k, s in ((66, 1, '和が一定'), (200, 2, '差が一定'), (334, 3, '等しい')): F.num(x - 40, 154, k); F.t(x - 24, 159, s, a='s', z=13)

@fig('curve-eccentricity', 220, cap='焦点と準線は同じ。距離の比だけを変える。')
def _(F):
    ox, oy, d = 190, 110, 70; F.l(ox + d, 14, ox + d, 206, GR, 2); F.l(14, oy, ox + d + 14, oy, GR, 1.3, chk=False); F.dot(ox, oy, r=5); F.t(ox + 2, oy + 21, 'F', b=True)
    for e, a, c, w in ((.6, 180, K, 2), (1, 112, K, TH), (1.8, 104, GR, 2)):
        P = []
        for i in range(-90, 91): t = a * i / 90; r = e * d / (1 - e * cos(rad(t if a == 180 else 180 - t))) if a == 180 else e * d / (1 + e * cos(rad(t))) ; P.append((ox + r * cos(rad(t)) if a == 180 else ox - r * cos(rad(t)), oy - r * sin(rad(t))))
        F.pl([q for q in ((2 * ox - x, y) for x, y in P) if 4 < q[0] < 394 and 8 < q[1] < 214], c, w)
    F.num(98, 78, 1); F.num(138, 26, 2); F.num(212, 26, 3); F.t(ox + d + 10, 30, '$x$＝$d$', a='s')

@fig('curve-tangent', 208, cap='楕円上の点 P での接線。')
def _(F):
    C = Co(F, 176, 122, 50, -2.9, 4, -1.6, 2.15, o=False); ell(C, 2, 1); t = rad(40); P = (2 * cos(t), sin(t)); g_ = lambda x: (1 - x * P[0] / 4) / P[1]; C.f(g_, -.6, 3.4, K, 2.2, n=1); C.d(P, (4 / P[0], 0), (0, 1 / P[1]), r=5); C.t(*P, 'P', -12, 18, b=True); C.n(*P, 1, 14, -14); C.t(4 / P[0], 0, '4/$x$_1' if 0 else '', 0, 18, z=13) if 0 else None; C.n(4 / P[0], 0, 2, 4, 20); C.n(0, 1 / P[1], 3, -18, 0)

@fig('curve-intersect', 214, cap='傾き1の直線を、上へずらしていく。')
def _(F):
    C = Co(F, 200, 116, 42, -3.4, 3.8, -2.3, 2.5, o=False); ell(C, 2, 1); s5 = sqrt(5)
    for k, c, w, a, b in ((0.6, K, 2.2, -2.4, 1.6), (s5, K, 2.2, -3.2, .1), (3 if 0 else -1.2 - 1.6, GR, 1.6, .9, 3.3)): C.f(lambda x: x + k, a, b, c, w, n=1, dash='5 4' if c == GR else None)
    f = lambda x: x + .6; D = sqrt(16 * .36 - 5 * (4 * .36 - 4)); xs = [(-4 * .6 + D) / 5, (-4 * .6 - D) / 5]; C.d(*[(x, f(x)) for x in xs], r=4.5); M = sum(xs) / 2; F.c(*C.p(M, f(M)), 5, 'figbg', K, 2); C.d((-4 / s5, 1 / s5), r=5); C.n(1.6, 2.2, 1, 14, 0); C.n(-4 / s5, 1 / s5, 2, -18, -6); C.n(M, f(M), 3, 14, 14)

@fig('curve-param', 216, cap='半径3の円を、縦だけ 2/3 に縮める。')
def _(F):
    C = Co(F, 200, 108, 31, -4, 4.4, -3.2, 3.3, o=False); C.c(0, 0, 3, c=GR, w=1.6, dash='5 4'); ell(C, 3, 2); q = (3 * cos(rad(52)), 3 * sin(rad(52))); P = (q[0], q[1] * 2 / 3); C.s((0, 0), q, GR, 1.8).s(q, (q[0], 0), GR, 1.4, '5 4'); F.a(*C.p(*q), C.p(*P)[0], C.p(*P)[1] - 4, K, 2, s=8); C.d(q, P, r=5); F.arc(200, 108, 26, 0, 52, K, 1.6, lab='$θ$', lr=40); C.n(*q, 1, 16, -8); C.n(*P, 2, 18, 0); C.n(-3, 0, 3, -16, -14)

@fig('curve-cycloid', 178, cap='転がる円の、ふちの1点が通る道。')
def _(F):
    x0, y0, r = 34, 138, 50; X = lambda t: (x0 + r * (t - sin(t)), y0 - r * (1 - cos(t))); F.l(12, y0, 390, y0, GR, 1.6, chk=False); F.pl([X(2 * pi * i / 90) for i in range(91)], K, TH)
    for t in (1.9, pi): F.c(x0 + r * t, y0 - r, r, 'none', GR, 1.6); F.dot(x0 + r * t, y0 - r, GR, 3); F.l(x0 + r * t, y0 - r, *X(t), GR, 1.8); F.dot(*X(t), r=5)
    F.dot(*X(0), r=5); F.dot(*X(2 * pi), r=5); F.num(34, 160, 1); F.num(X(1.9)[0] - 14, X(1.9)[1] - 10, 2); F.num(X(pi)[0] + 4, X(pi)[1] - 18, 3)

@fig('curve-polar', 212, cap='同じ点を、2通りの組で表す。')
def _(F):
    C = Co(F, 100, 172, 42, -.6, 5.8, -.5, 3.75); P = (4, 3); C.s((0, 0), P, K, TH); C.s((4, 0), P, GR, 1.6, '5 4'); rt(F, C.p(4, 0), C.p(0, 0), C.p(*P)); C.d(P, r=5); C.t(*P, 'P', 12, -6, b=True); F.arc(100, 172, 40, 0, 36.87, K, 1.8, lab='$θ$', lr=56); C.t(1.9, 1.5, '$r$', -8, -6, b=True); C.n(2.5, 1.9, 1, -10, -8); C.n(2, 0, 2, 0, 20) if 0 else C.n(2.4, 0, 2, 0, 20); C.n(4, 1.5, 3, 16, 0)

@fig('curve-polar-eq', 208, cap='角 θ を決めると、原点からの長さ r が決まる。')
def _(F):
    C = Co(F, 120, 104, 44, -1.2, 5.6, -2.2, 2.2, o=False); C.c(2, 0, 2, c=K, w=TH); q = [(4 * cos(rad(t)) * cos(rad(t)), 4 * cos(rad(t)) * sin(rad(t))) for t in (0, 32, 62)]; [C.s((0, 0), p, GR, 1.8) for p in q[1:]]; C.s((0, 0), (4, 0), K, 2.4); C.d(*q, r=5); C.s(q[1], (4, 0), GR, 1.4, '5 4'); rt(F, C.p(*q[1]), C.p(0, 0), C.p(4, 0)); C.n(4, 0, 1, 16, 14); C.n(*q[1], 2, 14, -10); C.n(*q[2], 3, 0, -18); C.t(2, 0, '', 0, 0) if 0 else None

@fig('x-pf', 204, cap='放物線 y²＝4x と、焦点 F を通る傾き2の弦')
def _(F):
    C = Co(F, 140, 122, 28, -2, 8.4, -2.6, 4, o=False); para(C, 1, -2.4, 3.6); C.s((-1, -2.6), (-1, 3.8), GR, 2); A, B = [((3 + t * sqrt(5)) / 2, 1 + t * sqrt(5)) for t in (1, -1)]; C.s(A, B, K, 2.2); C.d(A, B, (1, 0), r=4.5); C.s(A, (-1, A[1]), GR, 1.4, '5 4').s(B, (-1, B[1]), GR, 1.4, '5 4'); C.t(*A, 'A', 12, 10, b=True).t(*B, 'B', 16, 4, b=True).t(1, 0, 'F', 14, 18, b=True)

@fig('x-tr', 176, cap='F と F′ は楕円の焦点。角 F′PF は60°')
def _(F):
    C = Co(F, 200, 88, 26, -6, 6.4, -2.3, 2.9, ax=False); ell(C, 5, 3); P = (4.507, 1.299); F.pg([C.p(-4, 0), C.p(4, 0), C.p(*P)], 'body', K, 2.2); C.d((-4, 0), (4, 0), P, r=4.5); C.t(-4, 0, "F′", 4, 20, b=True).t(4, 0, 'F', -4, 20, b=True).t(*P, 'P', 12, -8, b=True)

@fig('x-lc', 196, cap='円 C に外から接し、点 A を通る円。中心が P')
def _(F):
    C = Co(F, 190, 118, 22, -6, 8.4, -3.4, 5, o=False); C.c(-3, 0, 2, 'body', K, 2); P = (1.5, sqrt(10)); C.s((-3, 0), P, GR, 1.6, '5 4').s((3, 0), P, GR, 1.6, '5 4'); a = math.atan2(P[1], 4.5); F.arc(*C.p(*P), 77, 150, 330, K, 1.8) if 0 else F.pl([C.p(P[0] + 3.5 * cos(rad(t)), P[1] + 3.5 * sin(rad(t))) for t in range(-198, 20, 6)], K, 1.8); C.d((-3, 0), (3, 0), P, r=4.5); C.t(-3, 0, 'C', -8, 18, b=True).t(3, 0, 'A', 6, 19, b=True).t(*P, 'P', 12, 0, b=True)

@fig('x-ch', 176, cap='双曲線を、傾き2の直線が2点で切る')
def _(F):
    C = Co(F, 200, 90, 24, -5.2, 5.6, -3.4, 3.5, o=False); hyp(C, 1, 1, 1.9); C.f(lambda x: 2 * x - 3, -.1, 3.2, K, 2.2, n=1); r = [(6 + sqrt(6)) / 3, (6 - sqrt(6)) / 3]; C.d(*[(x, 2 * x - 3) for x in r], r=4.5); C.t(r[0], 2 * r[0] - 3, 'A', 14, 8, b=True).t(r[1], 2 * r[1] - 3, 'B', 14, 10, b=True)

@fig('x-ds', 186, cap='楕円の上の点から、直線までの距離')
def _(F):
    C = Co(F, 130, 108, 34, -2.9, 6.6, -2, 2.9, o=False); ell(C, 2, 1); C.f(lambda x: 5 - x - (0), 2.4, 6.4, GR, 2.2, n=1) if 0 else C.f(lambda x: (6 - x) / 2, .5, 5.4, GR, 2.2, n=1); P = (2 * cos(.5), sin(.5)); h = foot(C.p(*P), C.p(0, 3), C.p(6, 0)); F.l(*C.p(*P), *h, K, 2, '5 4'); rt(F, h, C.p(*P), C.p(6, 0)); C.d(P); C.t(*P, 'P', -8, -10, b=True)

@fig('x-pc', 186, cap='焦点を極にとった曲線')
def _(F):
    C = Co(F, 230, 94, 30, -5.2, 3.4, -2.6, 2.75, o=False) if 0 else Co(F, 160, 96, 36, -2, 5.4, -2.3, 2.45, o=False); q = lambda t: 3 / (2 - cos(rad(t))); F.pl([C.p(q(t) * cos(rad(t)), q(t) * sin(rad(t))) for t in range(0, 361, 4)], K, TH); t = 48; P = (q(t) * cos(rad(t)), q(t) * sin(rad(t))); C.s((0, 0), P, GR, 2); F.arc(160, 94, 22, 0, t, K, 1.6, lab='$θ$', lr=36); C.d((0, 0), P); C.t(*P, 'P', 8, -10, b=True); C.t(*mix((0, 0), P, .6), '$r$', -10, -4, b=True)

@fig('x-sh', 176, cap='平方完成すると、中心と形が読める')
def _(F): F.r(46, 30, 308, 40, 'body', K, 1.8, rx=0); F.t(200, 56, '$x$²−4$y$²−2$x$−16$y$−19＝0', b=True, halo=False); F.a(200, 80, 200, 108, K, 2.2, s=9); F.r(92, 118, 216, 40, 'none', K, 1.8, rx=0); F.t(200, 144, '（$x$−？）²　（$y$−？）²', b=True)

@fig('x-tn', 176, cap='点 (4，1) から、楕円に2本の接線を引く')
def _(F):
    C = Co(F, 140, 98, 42, -2.8, 5.4, -1.6, 2.1, o=False); ell(C, 2, 1); C.s((-1.4, 1), (4, 1), GR, 2).s((.9, -16 / 15), (4, 1), GR, 2); C.d((4, 1), (0, 1), (1.6, -.6)); C.t(4, 1, '(4，1)', 4, -12, z=13)
