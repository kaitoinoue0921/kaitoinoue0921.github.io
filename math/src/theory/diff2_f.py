"""「微分法（数学II）」の図"""
from geo import *
def box(F, x, y, w, h, s, on=False, z=15, b=False): F.r(x, y, w, h, 'body' if on else 'none', K, 1.7, rx=0); F.t(x + w / 2, y + h / 2 + 5, s, b=b, z=z, halo=False) if s else None

@fig('diff2-deriv', 210, cap='1辺 x の正方形を、少しだけ大きくする。')
def _(F):
    x, y, a, b = 110, 24, 124, 20; F.r(x, y, a, a, 'none', K, 2, rx=0).r(x + a, y, b, a, 'body', K, 1.8, rx=0).r(x, y + a, a, b, 'body', K, 1.8, rx=0).r(x + a, y + a, b, b, K, K, 1.4, rx=0); F.t(x + a / 2, y + a / 2 + 5, '$x^2$').t(x + a / 2, y + a + b + 20, '$x$').t(x + a + 10, y + a + b + 20, '$h$').t(x - 14, y + a / 2 + 5, '$x$'); F.num(x + a + b + 18, y + 40, 1); F.num(x - 34, y + a + 10, 2) if 0 else F.num(x - 18, y + a + 10, 2); F.num(x + a + b + 18, y + a + 10, 3)

@fig('diff2-def', 214, cap='幅 h を小さくしていく。')
def _(F):
    C = Co(F, 66, 180, 40, -.6, 6.4, -.4, 3.9, o=False); f = lambda x: .16 * x * x + .35; C.f(f, -.2, 4.6, K, TH); a = 1.5; g = lambda m, x: f(a) + m * (x - a)
    for b, w, d in ((4.1, 1.6, None), (2.9, 1.4, '5 4')): m = (f(b) - f(a)) / (b - a); C.s((.6, g(m, .6)), (min(b + .7, 5), g(m, min(b + .7, 5))), GR, w, d); C.d((b, f(b)), r=4.5)
    m = .32 * a; C.s((.1, g(m, .1)), (5.6, g(m, 5.6)), K, 2); C.d((a, f(a)), r=5.5); C.s((a, 0), (a, f(a)), GR, 1.3, '4 3').s((4.1, 0), (4.1, f(4.1)), GR, 1.3, '4 3'); C.t(a, 0, '$a$', 0, 18).t(4.1, 0, '$a$＋$h$', 0, 18); C.n(4.1, f(4.1), 1, -20, -8); C.n(2.9, f(2.9), 2, -8, -20); C.n(5.6, g(m, 5.6), 3, 16, 0)

@fig('diff2-tangent', 214, cap='接点と傾きで、直線が決まる。')
def _(F):
    C = Co(F, 90, 180, 40, -1, 6.4, -.4, 3.9, o=False); f = lambda x: .3 * x * x + .4; C.f(f, -.9, 3.3, K, TH); a = 2; m = 1.2; g = lambda x: f(a) + m * (x - a); n_ = lambda x: f(a) - (x - a) / m; C.s((.45, g(.45)), (3.6, g(3.6)), K, 2.2).s((.3, n_(.3)), (3.8, n_(3.8)), GR, 1.6, '6 4'); C.d((a, f(a)), r=5.5); rt(F, C.p(a, f(a)), C.p(3.6, g(3.6)), C.p(3.8, n_(3.8)), 10); C.n(a, f(a), 1, 0, -22); C.n(3.6, g(3.6), 2, 20, 2); C.n(3.8, n_(3.8), 3, 18, 2); C.s((a, 0), (a, f(a)), GR, 1.3, '4 3'); C.t(a, 0, '$a$', 0, 18)

@fig('diff2-tangent-from', 222, cap='放物線の外の点から、2本の接線を引く。')
def _(F):
    C = Co(F, 170, 150, 24, -4, 6.6, -2.7, 5.3, o=False); f = lambda x: .5 * x * x; C.f(f, -3.1, 3.1, K, TH); P = (1, -1.5)
    for t in (3, -1): g = lambda x: t * x - f(t); C.s((P[0] - (.35 if t > 0 else -.6), g(P[0] - (.35 if t > 0 else -.6))), (t + (.25 if t > 0 else -1.6), g(t + (.25 if t > 0 else -1.6))), K, 1.9); C.d((t, f(t)), r=5)
    C.d(P, r=6); C.n(3, 4.5, 1, 22, 4); C.n(1, -1.5, 2, 24, 0); C.n(-1, .5, 3, -8, 22) if 0 else C.n(-1, .5, 3, -20, 12)

@fig('diff2-common', 220, cap='1本の直線が、2つの放物線に接する。')
def _(F):
    C = Co(F, 120, 184, 24, -2.4, 9.6, -.7, 7, o=False); f = lambda x: .5 * x * x; q = lambda x: .5 * (x - 3.4) ** 2 + 2.6; s = 2.6 / 3.4 + 0; 
    s = 2.6 / 3.4; g = lambda x: s * x - f(s); u = 3.4 + s; C.f(f, -2.2, 3.5, K, 2.4).f(q, .7, 6.3, K, 2.4); C.s((-.6, g(-.6)), (8.4, g(8.4)), K, 1.9); C.d((s, f(s)), (u, q(u)), r=5.5); C.n(s, f(s), 1, 12, -18) if 0 else C.n(s, f(s), 1, 20, 12); C.n(u, q(u), 2, 14, 18); C.n(8.4, g(8.4), 3, 18, 0)

@fig('diff2-incdec', 214, cap='導関数の符号の順に、グラフが上がり下がりする。')
def _(F):
    xs = [40, 150, 250, 370]
    for a, b, s in zip(xs, xs[1:], '＋−＋'): F.r(a, 22, b - a, 34, 'body' if s == '＋' else 'none', K, 1.6, rx=0); F.t((a + b) / 2, 45, s, b=True, z=16, halo=False)
    F.num(20, 39, 1); f = lambda x: 130 - 46 * (lambda u: (u ** 3 - 3 * u) / 2)((x - 200) / 50); F.pl([(x, f(x)) for x in range(98, 300, 4)], K, TH)
    for x, k, dy in ((150, 2, -18), (250, 3, 18)): F.d(x, 60, x, f(x)); F.dot(x, f(x), r=5.5); F.num(x + (0 if k == 3 else 22), f(x) + dy + (0 if k == 3 else 12), k)

@fig('diff2-extcond', 200, cap='導関数が0になる所の数で、形が決まる。')
def _(F):
    for i, (c, s) in enumerate(((-3, '山と谷'), (0, '止まるだけ'), (2, '増え続ける'))):
        ox = 72 + 128 * i; g = lambda u: u ** 3 + c * u; m = 3.2 if c < 0 else 5.6; e = 2.0 if c < 0 else 1.6 if c == 0 else 1.25; F.pl([(ox + 24 * u, 92 - 58 * g(u) / m) for u in [-e + 2 * e * k / 60 for k in range(61)]], K, TH)
        if c < 0: F.dot(ox - 24, 92 - 58 * 2 / m, r=5).dot(ox + 24, 92 + 58 * 2 / m, r=5)
        if c == 0: F.dot(ox, 92, r=5)
        F.num(ox - 42, 178, i + 1); F.t(ox - 28, 183, s, a='s', z=13)

@fig('diff2-cubic-graph', 220, cap='y＝−x³＋3x＋2 のグラフ。')
def _(F):
    C = Co(F, 186, 176, 34, -3.4, 4.2, -1, 4.8, o=False); C.f(lambda x: -x ** 3 + 3 * x + 2, -2.07, 2.16, K, TH); C.d((1, 4), (-1, 0), (0, 2), (2, 0), r=5.5); C.n(1, 4, 1, 22, -4); C.n(0, 2, 2, 22, 8); C.n(2, 0, 3, 20, -14); C.t(-1, 0, '−1', 0, 20, z=13).t(2, 0, '2', -8, 20, z=13).t(0, 2, '2', -14, -2, z=13)

@fig('diff2-sym', 214, cap='極大の点と極小の点を結ぶ。')
def _(F):
    f = lambda u: 104 - 34 * (u ** 3 - 3 * u); X = lambda u: 190 + 62 * u; F.pl([(X(u), f(u)) for u in [-1.98 + 3.96 * k / 80 for k in range(81)]], K, TH); F.dot(X(-1), f(-1), r=5.5).dot(X(1), f(1), r=5.5).dot(X(0), f(0), r=5); F.l(X(-1), f(-1), X(1), f(1), GR, 1.4, '5 4'); F.d(X(-1), f(-1), X(-1), 196); F.d(X(1), f(1), X(1), 196); F.l(X(-1), 190, X(1), 190, K, 2, chk=False); F.num(X(0), 200, 1) if 0 else F.num(X(0) - 22, 180 - 6, 1); F.d(X(-1), f(-1), 344, f(-1)); F.d(X(1), f(1), 344, f(1)); F.a(340, 104, 340, f(-1) + 2, K, 1.8, s=7).a(340, 104, 340, f(1) - 2, K, 1.8, s=7); F.num(360, 104, 2); F.num(X(0) + 24, f(0) - 8, 3)

@fig('diff2-maxmin', 220, cap='−2 から 4 までの部分だけを見る。')
def _(F):
    X = lambda x: 146 + 40 * x; Y = lambda v: 72 - 4.4 * v; f = lambda x: x ** 3 - 3 * x * x - 9 * x + 2; F.a(40, 72, 372, 72, GR, 1.3, s=7); p = lambda a, b: [(X(a + (b - a) * k / 60), Y(f(a + (b - a) * k / 60))) for k in range(61)]; F.pl(p(-2, 4), K, TH); F.pl(p(4, 4.9), GR, 1.6); F.pl(p(-2.4, -2), GR, 1.6)
    for x in (-2, -1, 3, 4): F.dot(X(x), Y(f(x)), r=5.5)
    F.d(X(-2), 72, X(-2), 206); F.d(X(4), 60, X(4), 206); F.num(X(-1), Y(7) - 20, 1); F.num(X(-2) - 20, 88, 2); F.num(X(4) + 20, Y(-18), 2) if 0 else None; F.num(X(3) - 30, Y(-25) + 6, 3); F.t(X(-1) + 34, Y(7) - 14, '最大', z=13).t(X(3) + 2, Y(-25) + 20, '最小', z=13); F.t(X(-2), 217, '−2', z=13) if 0 else None

@fig('diff2-maxmin-app', 210, cap='1辺12の厚紙の四隅を切り取って、箱を作る。')
def _(F):
    x, y, a, c = 44, 24, 150, 32; F.r(x, y, a, a, 'none', K, 2.2, rx=0)
    for i in (0, 1):
        for j in (0, 1): F.r(x + i * (a - c), y + j * (a - c), c, c, 'body', K, 1.6, rx=0, dash='5 4')
    F.r(x + c, y + c, a - 2 * c, a - 2 * c, 'none', GR, 1.4, rx=0, dash='5 4'); F.t(x + c / 2, y + c / 2 + 5, '$x$', halo=False).t(x + a / 2, y + a / 2 + 5, '12−2$x$'); F.num(x + c / 2, y + c + 18, 1); F.num(x + a / 2, y + a / 2 + 26, 2)
    X = lambda v: 238 + 24 * v; Y = lambda v: 160 - .92 * v; V = lambda v: v * (12 - 2 * v) ** 2; F.a(232, 160, 392, 160, GR, 1.3, s=7); F.a(238, 170, 238, 24, GR, 1.3, s=7); F.pl([(X(v / 10), Y(V(v / 10))) for v in range(61)], K, TH); F.dot(X(2), Y(128), r=5.5); F.d(X(2), 160, X(2), Y(128)); F.t(X(2), 178, '2', z=13).t(X(6), 178, '6', z=13).t(256, 32, '$V$', GR); F.num(X(2) + 24, Y(128) - 2, 3)

@fig('diff2-subst', 216, cap='t＝sinθ とおいた、t の3次関数。')
def _(F):
    C = Co(F, 200, 118, 30, -3.4, 3.8, -2.9, 3.6, o=False, xl='$t$'); f = lambda t: 2 * t ** 3 - 3 * t * t + 3; k = 1.7; C.F.pl([C.p(k * t, f(t)) for t in [-1 + 2 * i / 60 for i in range(61)]], K, TH); C.F.pl([C.p(k * t, f(t)) for t in [1 + .5 * i / 30 for i in range(31)]], GR, 1.6); C.d((-k, -2), (0, 3), (k, 2), r=5.5); C.s((-k, 0), (-k, -2), GR, 1.4, '4 3').s((k, 0), (k, 2), GR, 1.4, '4 3'); C.t(-k, 0, '−1', 0, -8, z=13).t(k, 0, '1', 0, 18, z=13); C.n(0, 0, 1, -20, 16); C.n(0, 3, 2, -20, -6); C.n(-k, -2, 3, -20, 0); C.t(-k, -2, '最小', 26, 6, z=13)

@fig('diff2-roots', 222, cap='水平な線を、上から下へ動かす。')
def _(F):
    X = lambda x: 158 + 38 * x; Y = lambda v: 74 - 4.3 * v; f = lambda x: x ** 3 - 3 * x * x - 9 * x + 2; F.pl([(X(-2.75 + 7.72 * k / 100), Y(f(-2.75 + 7.72 * k / 100))) for k in range(101)], K, TH)
    for v, w, d, k in ((7, 1.8, '6 4', 1), (-9, 2.4, None, 2), (-25, 1.8, '6 4', 3)): F.l(34, Y(v), 366, Y(v), K, w, d, chk=False); F.num(382, Y(v), k) if k != 1 else F.num(382, Y(v), k)
    F.dot(X(-1), Y(7), r=5.5).dot(X(3), Y(-25), r=5.5); [F.dot(X(x), Y(-9), r=4.5) for x in (-2.236 - .0, 1, 4.236)] if 0 else [F.dot(X(x), Y(-9), r=5) for x in (-2.4641 + 0, 1, 4.4641)]; F.t(X(-1) + 6, Y(7) - 12, '7', z=13).t(X(3), Y(-25) + 20, '−25', z=13)

@fig('diff2-roots-param', 208, cap='横軸と3回交わるための条件。')
def _(F):
    X = lambda u: 190 + 58 * u; Y = lambda v: 104 - 32 * v; f = lambda u: u ** 3 - 3 * u; F.a(40, 104, 376, 104, GR, 1.3, s=7); F.pl([(X(u), Y(f(u))) for u in [-2.08 + 4.16 * k / 80 for k in range(81)]], K, TH); F.dot(X(-1), Y(2), r=5.5).dot(X(1), Y(-2), r=5.5); [F.dot(X(u), 104, r=4) for u in (-sqrt(3), 0, sqrt(3))]; F.d(X(-1), 104, X(-1), Y(2)); F.d(X(1), 104, X(1), Y(-2)); F.num(X(-1) - 26, Y(2), 1); F.num(X(1) - 26, Y(-2), 2); F.num(X(0) + 20, 84, 3); F.t(X(-1) + 18, Y(1.0), '＋', b=True).t(X(1) + 16, Y(-1.1), '−', b=True)

@fig('diff2-ineq', 210, cap='差 f(x)＝x³−12x＋16。x≧0 の部分。')
def _(F):
    C = Co(F, 110, 172, 46, -1.4, 5.2, -.4, 3.4, o=False); f = lambda x: (x - 2) ** 2 * (x + 4) / 6; C.f(f, -.45, 0, GR, 1.6).f(f, 0, 3.55, K, TH); C.d((0, f(0)), (2, 0), r=5.5); C.t(2, 0, '2', 0, 20, z=13).t(0, f(0), '16', -12, 5, a='e', z=13); C.n(0, f(0), 1, 20, -8); C.n(2, 0, 2, 0, -22); C.n(3.55, f(3.55), 3, 20, 4)

@fig('x-tg', 210, cap='傾き2の接線は、2本ある。')
def _(F):
    X = lambda x: 200 + 46 * x; Y = lambda v: 104 - 13 * v; f = lambda x: x ** 3 - x; F.a(60, 104, 350, 104, GR, 1.3, s=7); F.a(200, 200, 200, 10, GR, 1.3, s=7); F.pl([(X(x), Y(f(x))) for x in [-2.08 + 4.16 * k / 80 for k in range(81)]], K, TH)
    for c, a, b in ((-2, -2.4, 3.2), (2, -3.2, 2.4)): F.l(X(a), Y(2 * a + c), X(b), Y(2 * b + c), K, 1.6)
    F.dot(X(1), 104, r=5).dot(X(-1), 104, r=5)

@fig('x-nt', 200, cap='点の高さ k を変えると、接線の本数が変わる。')
def _(F):
    C = Co(F, 150, 40, 50, -1.4, 3.2, -2.9, .5, o=False, xl='$t$', yl=''); f = lambda t: (-2 * t ** 3 + 3 * t * t - 3) * 1; g = lambda t: f(t) + .6; C.f(lambda t: (-2 * t ** 3 + 3 * t * t) * 1.3 - 2.3, -.42, 1.62, K, TH); C.d((0, -2.3), (1, -1), r=5); C.s((-1.2, -1.65), (2.6, -1.65), K, 1.7, '6 4'); F.t(C.p(2.66, 0)[0], C.p(0, -1.65)[1] + 5, '$k$', a='s')

@fig('x-cm', 210, cap='同じ点で、同じ向きに重なる。')
def _(F):
    X = lambda x: 180 + 74 * x; Y = lambda v: 118 - 34 * v; F.a(50, 118, 350, 118, GR, 1.3, s=7); F.a(180, 200, 180, 14, GR, 1.3, s=7); p = lambda f, a, b: [(X(a + (b - a) * k / 60), Y(f(a + (b - a) * k / 60))) for k in range(61)]; F.pl(p(lambda x: x ** 3 - x, -1.45, 1.58), K, TH); F.pl(p(lambda x: x * x - 1, -1.5, 1.9), GR, 2.2); F.l(X(.1), Y(-1.8), X(2), Y(2), K, 1.6); F.dot(X(1), 118, r=5.5)

@fig('x-ec', 196, cap='山が x＝−1、谷が x＝2。')
def _(F):
    X = lambda x: 160 + 46 * x; f = lambda x: (x ** 3 - 1.5 * x * x - 6 * x) * 7; Y = lambda v: 76 - v; F.a(40, 100, 366, 100, GR, 1.3, s=7); F.pl([(X(x), Y(f(x))) for x in [-2.3 + 5.8 * k / 80 for k in range(81)]], K, TH); F.dot(X(-1), Y(f(-1)), r=5.5).dot(X(2), Y(f(2)), r=5.5); F.d(X(-1), 100, X(-1), Y(f(-1))); F.d(X(2), 100, X(2), Y(f(2))); F.t(X(-1), 118, '−1', z=13).t(X(2), 92, '2', z=13)

@fig('x-cn', 224, cap='半径3の球に入る円錐を、横から見る。')
def _(F):
    cx, cy, r = 200, 108, 90; F.c(cx, cy, r, 'none', GR, 1.8); d = 34; w = sqrt(r * r - d * d); A, B, C_ = (cx, cy - r), (cx - w, cy + d), (cx + w, cy + d); tri(F, A, B, C_, 'body', 2.4); F.el(cx, cy + d, w, 13, 'none', K, 1.6); F.l(cx, cy, cx, cy + d, K, 2.4); F.l(cx, cy, *C_, K, 1.8); F.dot(cx, cy); F.t(cx - 14, cy + 24, '$x$').t(cx + 44, cy + 6, '3'); F.d(cx, cy - r, cx, cy)

@fig('x-rt', 210, cap='3つの交点の、いちばん右を見る。')
def _(F):
    C = Co(F, 90, 176, 36, -.9, 6.6, -.5, 4.6, o=False); f = lambda x: x ** 3 - 6 * x * x + 9 * x; C.f(f, -.05, 4.06, K, TH); C.s((-.4, 1.8), (5.6, 1.8), K, 1.7, '6 4'); C.d((1, 4), (3, 0), r=5); C.t(5.6, 1.8, '$y$＝$k$', 8, 5, a='s', z=13).t(1, 4, '(1, 4)', 14, -2, a='s', z=13).t(3, 0, '3', 0, 20, z=13)

@fig('x-rp', 190, cap='山と谷が、横軸の上と下に分かれる。')
def _(F):
    X = lambda u: 190 + 58 * u; Y = lambda v: 94 - 28 * v; f = lambda u: u ** 3 - 3 * u; F.a(40, 94, 376, 94, GR, 1.3, s=7); F.pl([(X(u), Y(f(u))) for u in [-2.08 + 4.16 * k / 80 for k in range(81)]], K, TH); F.dot(X(-1), Y(2), r=5.5).dot(X(1), Y(-2), r=5.5); F.t(X(-1) + 40, Y(2) - 2, '極大値', z=13).t(X(1) - 42, Y(-2) + 10, '極小値', z=13)

@fig('x-iq', 196, cap='x＞0 での、いちばん低い点を見る。')
def _(F):
    C = Co(F, 100, 158, 50, -.9, 4.6, -.4, 2.7, o=False); a = 1.2; f = lambda x: (x ** 3 - 3 * a * a * x) * .3 + 1.6; C.f(f, 0, 2.72, K, TH); C.d((a, f(a)), r=5.5); C.s((a, 0), (a, f(a)), GR, 1.4, '4 3'); C.t(a, 0, '$a$', 0, 18); F.c(*C.p(0, f(0)), 5, 'figbg', K, 2)
