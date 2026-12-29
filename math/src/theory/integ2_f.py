"""「積分法（数学II）」の図"""
from geo import *
from integ3_f import under
def box(F, x, y, w, h, s, on=False, z=15, b=False): F.r(x, y, w, h, 'body' if on else 'none', K, 1.7, rx=0); F.t(x + w / 2, y + h / 2 + 5, s, b=b, z=z, halo=False) if s else None

@fig('integ2-indef', 214, cap='同じ導関数をもつ、3つのグラフ。')
def _(F):
    C = Co(F, 150, 176, 34, -2.6, 5, -.6, 4.7, o=False); f = lambda x: .5 * x * x
    for c, w, col in ((0, 1.8, GR), (1.2, TH, K), (2.4, 1.8, GR)): e = sqrt((4.4 - c) * 2); C.f(lambda x: f(x) + c, -min(e, 2.2), min(e, 2.6), col, w)
    a = 1.4; [C.s((a - .6, f(a) + c - .6 * a), (a + .6, f(a) + c + .6 * a), K, 1.6) for c in (0, 1.2, 2.4)]; C.s((a, 0), (a, f(a) + 2.4), GR, 1.3, '4 3'); C.d((2.2, f(2.2) + 1.2), r=5.5); C.n(a, f(a), 1, 28, 14); F.a(C.p(3.4, 0)[0], C.p(0, 1.4)[1], C.p(3.4, 0)[0], C.p(0, 2.6)[1], K, 2, s=8); C.n(3.4, 2, 2, 20, 0); C.n(2.2, f(2.2) + 1.2, 3, 22, 4)

@fig('integ2-def', 206, cap='0から測った面積を、引き算する。')
def _(F):
    C = Co(F, 70, 170, 44, -.7, 6.4, -.4, 3.5, o=False); f = lambda x: .1 * x * x + .7; under(C, f, 1.6, 4.4); under(C, f, 0, 1.6, 'figbg'); C.f(f, -.4, 5, K, TH)
    for v, s in ((1.6, '$a$'), (4.4, '$b$')): C.s((v, 0), (v, f(v)), K, 1.8); C.t(v, 0, s, 0, 18)
    C.n(3, .8, 3); C.n(.8, .42, 2); F.l(C.p(0, 0)[0], 26, C.p(4.4, 0)[0], 26, K, 1.8, chk=False).l(C.p(0, 0)[0], 20, C.p(0, 0)[0], 32, K, 1.6, chk=False).l(C.p(4.4, 0)[0], 20, C.p(4.4, 0)[0], 32, K, 1.6, chk=False); F.num(C.p(2.2, 0)[0], 44, 1)

@fig('integ2-abs', 214, cap='y＝x²−2x の、横軸より下を折り返す。')
def _(F):
    C = Co(F, 120, 150, 52, -1.3, 4.6, -1, 2.6, o=False); f = lambda x: x * x - 2 * x; g = lambda x: abs(f(x)); under(C, g, 0, 2); under(C, g, 2, 3) if 0 else None; C.pg([(2 + .5 * i / 20, f(2 + .5 * i / 20)) for i in range(21)] + [(2.5, 0)]); C.f(f, 0, 2, GR, 1.8, dash='5 4').f(g, -.55, 2.9, K, TH); C.s((2.5, 0), (2.5, f(2.5)), K, 1.6); C.t(2, 0, '2', -2, 20, z=13); C.n(1, -1, 1, 26, 0) if 0 else C.n(1, -.62, 1, 0, 4); C.n(1, 1, 2, 0, -18); C.n(2.5, 0, 3, 14, 18)

@fig('integ2-minint', 200, cap='y＝|x−a| の下の面積。0から1まで。')
def _(F):
    C = Co(F, 110, 160, 180, -.2, 1.35, -.12, .78, o=False); a = .42; g = lambda x: abs(x - a); C.pg([(0, 0), (0, a), (a, 0)]).pg([(1, 0), (1, 1 - a), (a, 0)]); C.f(g, 0, 1, K, TH); C.s((1, 0), (1, 1 - a), K, 1.8); C.t(a, 0, '$a$', 0, 20).t(1, 0, '1', 0, 20, z=13); C.n(.12, .12, 1); C.n(.84, .16, 2); C.n(a, 0, 3, 0, -34)

@fig('integ2-area-basic', 214, cap='2つのグラフの間を、細い帯に分ける。')
def _(F):
    C = Co(F, 150, 176, 32, -2.6, 5, -.6, 4.8, o=False); f = lambda x: .5 * x * x; g = lambda x: .5 * x + 2; a, b = (1 - sqrt(17)) / 2, (1 + sqrt(17)) / 2; under(C, g, a, b, 'body', f); C.f(f, -2.3, 2.95, K, TH); C.s((-2.4, g(-2.4)), (3.6, g(3.6)), K, 2.4); C.d((a, f(a)), (b, f(b)), r=5); X = .8; F.r(C.p(X, 0)[0] - 5, C.p(0, g(X))[1], 10, (g(X) - f(X)) * 32, K, None, 0, rx=0); C.n(a, f(a), 1, -20, 0) if 0 else C.n(b, f(b), 1, 18, 8); C.n(X, g(X), 2, 0, -18); C.n(-.5, 1.1, 3)

@fig('integ2-sixth', 206, cap='差だけを取り出すと、横軸と放物線の形になる。')
def _(F):
    C = Co(F, 62, 170, 30, -1.2, 4.4, -.4, 4.6, o=False, xl='', yl=''); f = lambda x: .6 * (x - 1.3) ** 2 + .5; g = lambda x: .5 * x + 1.4; D = sqrt(2.06 ** 2 - 4 * .6 * .114); 
    p, q, r = .6, -1.56 - .5, .6 * 1.69 + .5 - 1.4; D = sqrt(q * q - 4 * p * r); a, b = (-q - D) / 2 / p, (-q + D) / 2 / p; under(C, g, a, b, 'body', f); C.f(f, -.9, 3.75, K, TH); C.s((-.8, g(-.8)), (4.2, g(4.2)), K, 2.2)
    F.a(192, 104, 222, 104, K, 2.4, s=9); F.num(207, 82, 1); E_ = Co(F, 256, 132, 30, -.7, 4.3, -.2, 2.6, o=False, xl='', yl=''); h = lambda x: g(x) - f(x); under(E_, h, a, b); E_.f(h, a, b, K, TH); E_.d((a, 0), (b, 0), r=5); E_.t(a, 0, '$α$', 13, 20).t(b, 0, '$β$', 0, 20); F.l(E_.p(a, 0)[0], 166, E_.p(b, 0)[0], 166, K, 2, chk=False); F.num(E_.p((a + b) / 2, 0)[0], 184, 2); E_.n((a + b) / 2, .62, 3)

@fig('integ2-tangent-area', 222, cap='放物線と、2本の接線で囲む部分。')
def _(F):
    C = Co(F, 170, 128, 34, -3.6, 5.4, -2.4, 3.6, o=False); f = lambda x: .35 * x * x; a, b = -1.4, 2.6; t = lambda s: (lambda x: .7 * s * x - f(s)); m = (a + b) / 2; under(C, f, a, m, 'body', t(a)); under(C, f, m, b, 'body', t(b)); C.f(f, -2.9, 3.1, K, TH); C.s((-2.5, t(a)(-2.5)), (1.4, t(a)(1.4)), K, 1.8).s((-.1, t(b)(-.1)), (3.3, t(b)(3.3)), K, 1.8); C.d((a, f(a)), (b, f(b)), (m, t(a)(m)), r=5); C.s((m, t(a)(m)), (m, f(m)), GR, 1.4, '4 3'); C.n(b, f(b), 1, 20, 8); C.n(m, t(a)(m), 2, 0, 22); C.n(1.36, .2, 3, 10, 12) if 0 else C.n(a, f(a), 3, -14, -18)

@fig('integ2-cubic-area', 216, cap='y＝x³−3x と、x＝−1 での接線。')
def _(F):
    X = lambda x: 180 + 56 * x; Y = lambda v: 118 - 32 * v; f = lambda x: x ** 3 - 3 * x; F.a(50, 118, 360, 118, GR, 1.3, s=7); F.pg([(X(-1 + 3 * k / 60), Y(f(-1 + 3 * k / 60))) for k in range(61)], 'body'); F.pl([(X(x), Y(f(x))) for x in [-2.1 + 4.24 * k / 80 for k in range(81)]], K, TH); F.l(56, Y(2), 350, Y(2), K, 2.2); F.dot(X(-1), Y(2), r=5.5).dot(X(2), Y(2), r=5.5); F.num(X(-1), Y(2) - 20, 1); F.num(X(2) + 24, Y(2) + 18, 2); F.num(X(.75), Y(-.6), 3); F.t(X(-1), 136, '−1', z=13).t(X(2) + 2, 136, '2', z=13)

@fig('integ2-bisect', 206, cap='山の部分を、原点を通る直線で切る。')
def _(F):
    C = Co(F, 100, 170, 100, -.4, 2.6, -.18, 1.5, o=False); f = lambda x: 2 * x - x * x; a = 2 - 4 ** (1 / 3); q = 2 - a; under(C, f, 0, q, 'body', lambda x: a * x); C.f(f, -.08, 2.08, K, TH); C.s((-.2, -.2 * a), (2.3, 2.3 * a), K, 2.2); C.d((0, 0), (q, a * q), r=5); C.t(2, 0, '2', 14, -8, z=13); C.t(2.3, 2.3 * a, '$y$＝$ax$', -6, -10, a='s', z=13); C.n(1, 1, 1, 60, -20) if 0 else C.n(.72, 1.08, 1, 0, -14); C.n(.95, .66, 2); C.n(1.25, .22, 3)

@fig('integ2-proof', 214, cap='放物線の上の2点 A、B を結ぶ。')
def _(F):
    C = Co(F, 170, 176, 34, -3.2, 5.4, -.6, 4.7, o=False); f = lambda x: .5 * x * x; a, b = -1.6, 2.7; g = lambda x: (f(b) - f(a)) / (b - a) * (x - a) + f(a); under(C, g, a, b, 'body', f); C.f(f, -2.7, 3, K, TH); C.s((a, f(a)), (b, f(b)), K, 2.4); C.d((a, f(a)), (b, f(b)), r=5.5); C.t(a, f(a), '$A$', -14, 8).t(b, f(b), '$B$', -14, -4); C.s((a, 0), (a, f(a)), GR, 1.3, '4 3').s((b, 0), (b, f(b)), GR, 1.3, '4 3'); C.t(a, 0, '$α$', 0, 18).t(b, 0, '$β$', 0, 18); C.n(b, f(b), 1, 20, 0); C.n(.9, 1.2, 2); F.l(C.p(a, 0)[0], 176, C.p(b, 0)[0], 176, K, 4, chk=False); C.n(.6, 0, 3, 0, 18)

@fig('integ2-const', 190, cap='面積の値 k が、もとの式に戻ってくる。')
def _(F):
    box(F, 30, 62, 84, 50, '$k$＝数', True); box(F, 158, 62, 100, 50, '$f$＝$x^2$＋2$k$'); box(F, 302, 62, 70, 50, '積分'); F.a(118, 87, 154, 87, K, 2.2, s=8); F.a(262, 87, 298, 87, K, 2.2, s=8); F.pl([(337, 116), (337, 150), (72, 150)], K, 2.2, chk=False); F.a(72, 150, 72, 117, K, 2.2, s=8); F.num(72, 42, 1); F.num(208, 42, 2); F.num(204, 168, 3); F.t(222, 173, '同じ $k$', a='s', z=13)

@fig('integ2-varlimit', 206, cap='右端の x を、少しだけ動かす。')
def _(F):
    C = Co(F, 70, 168, 44, -.6, 6.6, -.4, 3.4, o=False, xl='$t$', yl=''); f = lambda x: .55 * sin(x * .9) + .22 * x + 1.1; under(C, f, .8, 3.9); C.pg([(3.9, 0), (3.9, f(3.9)), (4.4, f(4.4)), (4.4, 0)], K); C.f(f, .1, 5.6, K, TH); C.s((.8, 0), (.8, f(.8)), K, 1.6).s((3.9, 0), (3.9, f(3.9)), K, 1.6); C.t(.8, 0, '$a$', 0, 18).t(3.9, 0, '$x$', -2, 18); C.n(2.3, .8, 1); C.n(4.4, .9, 2, 18, 0); C.n(4.15, f(4.15), 3, 4, -20)

@fig('integ2-varlimit-x', 196, cap='x を外に出してから、2回微分する。')
def _(F):
    for i, (s, w) in enumerate((('$x$×（$f$ の積分）−（$t$$f$ の積分）'.replace('$t$$f$', '$tf$'), 300), ('（$f$ の積分）', 150), ('$f$', 60))):
        y = 18 + 60 * i; box(F, 70, y, w, 38, s, i == 0 or i == 2); F.num(46, y + 19, i + 1)
        if i < 2: F.a(100, y + 42, 100, y + 57, K, 2, s=7); F.t(116, y + 54, '微分', a='s', z=13)

@fig('integ2-varlimit-max', 214, cap='y＝t²−4t＋3 のグラフと、面積の符号。')
def _(F):
    C = Co(F, 90, 132, 44, -.6, 6, -1.5, 2.7, o=False, xl='$t$', yl=''); f = lambda t: (t - 1) * (t - 3) * .85; under(C, f, 0, 1).pg([(1 + 2 * k / 30, f(1 + 2 * k / 30)) for k in range(31)], 'figbg'); under(C, f, 3, 4); C.f(f, -.02, 4.06, K, TH); C.d((1, 0), (3, 0), r=5.5); C.t(1, 0, '1', 12, -10, z=13).t(3, 0, '3', -12, -10, z=13); C.t(.32, .5, '＋', b=True, dx=0, dy=8, halo=False).t(3.72, .28, '＋', b=True, dy=6, halo=False).t(2, -.34, '−', b=True, dy=6); C.n(1, 0, 1, 26, -34) if 0 else C.n(.5, 1.6, 1, 10, -8); C.n(2, -.85, 2, 0, 20); C.n(3.9, 1.6, 3, -34, 0)

@fig('x-df', 180, cap='−1 から 1 までの、2種類の関数。')
def _(F):
    for ox, g, s in ((110, lambda x: .9 * x, '奇数次は消える'), (300, lambda x: 1.0 * x * x, '偶数次は2倍')):
        C = Co(F, ox, 96, 56, -1.35, 1.45, -1.05, 1.2, o=False, xl='', yl=''); under(C, g, -1, 0); under(C, g, 0, 1); C.f(g, -1, 1, K, TH); F.t(ox, 170, s, z=13)

@fig('x-sx', 214, cap='折り返した放物線と、直線。')
def _(F):
    C = Co(F, 170, 176, 32, -3.6, 5, -.6, 4.9, o=False); f = lambda x: abs(x * x - 4) * .8; g = lambda x: (x + 2) * .8; under(C, f, -2, 1, 'body', g); under(C, g, 1, 2, 'body', f); under(C, g, 2, 3, 'body', f); C.f(f, -2.9, 3.1, K, TH); C.s((-2.8, g(-2.8)), (3.7, g(3.7)), K, 2.2); C.d((-2, 0), (1, g(1)), (3, g(3)), r=5); C.t(-2, 0, '−2', -6, 20, z=13).t(2, 0, '2', 0, 20, z=13)

@fig('x-ab', 210, cap='a を動かすと、2つの面積が入れかわる。')
def _(F):
    C = Co(F, 90, 168, 90, -.25, 2.7, -.15, 1.6, o=False); a = 1.05; f = lambda x: abs(x * x - a * a) * .5; under(C, f, 0, a); under(C, f, a, 2); C.f(f, 0, 2, K, TH); C.s((2, 0), (2, f(2)), K, 1.8); C.t(a, 0, '$a$', 0, 20).t(2, 0, '2', 0, 20, z=13)

@fig('x-ta', 216, cap='接点を動かしても、面積は変わらない。')
def _(F):
    C = Co(F, 180, 120, 30, -4, 5.6, -2.6, 3.6, o=False); f = lambda x: .5 * x * x; g = lambda x: f(x) - 1.5; s = .8; t = lambda x: s * x - f(s); d = sqrt(3); under(C, t, s - d, s + d, 'body', g); C.f(f, -2.6, 2.6, K, 2.4).f(g, -3, 3.1, K, TH); C.s((-1.9, t(-1.9)), (3.6, t(3.6)), K, 2); C.d((s, f(s)), r=5.5)

@fig('x-cb', 214, cap='3次関数と、点 (a, a³) での接線。')
def _(F):
    X = lambda x: 230 + 60 * x; Y = lambda v: 110 - 11 * v; f = lambda x: x ** 3; a = 1; t = lambda x: 3 * x - 2; F.a(50, 110, 372, 110, GR, 1.3, s=7); F.pg([(X(-2 + 3 * k / 60), Y(f(-2 + 3 * k / 60))) for k in range(61)], 'body'); F.pl([(X(x), Y(f(x))) for x in [-2.08 + 4.0 * k / 80 for k in range(81)]], K, TH); F.l(X(-2.1), Y(t(-2.1)), X(1.9), Y(t(1.9)), K, 2.2); F.dot(X(1), Y(1), r=5.5).dot(X(-2), Y(-8), r=5.5); F.d(X(1), 110, X(1), Y(1)); F.t(X(1), 128, '$a$')

@fig('x-cs', 160, cap='中の x を外に出すと、数が2つ出てくる。')
def _(F): box(F, 40, 50, 130, 50, '$x$×$A$', True); F.t(200, 81, '−', b=True); box(F, 230, 50, 130, 50, '$B$', True); F.t(105, 128, '$f$ の積分', z=13).t(295, 128, '$tf$ の積分', z=13)

@fig('x-vl', 150, cap='上の端が x の積分と、数だけの積分。')
def _(F): box(F, 40, 40, 140, 54, '1から $x$', False); box(F, 220, 40, 140, 54, '0から2', True); F.t(110, 122, '$x$ の関数', z=13).t(290, 122, 'ただの数', z=13)

@fig('x-vm', 210, cap='幅1の区間を、左右に動かす。')
def _(F):
    C = Co(F, 120, 92, 62, -1, 3.6, -1.7, 1.3, o=False, xl='$t$', yl=''); f = lambda t: t * t - 2 * t; a = .22; C.pg([(a + k / 30, f(a + k / 30)) for k in range(31)] + [(a + 1, 0), (a, 0)]); C.f(f, -.45, 2.45, K, TH); C.s((a, 0), (a, f(a)), K, 1.8).s((a + 1, 0), (a + 1, f(a + 1)), K, 1.8); C.t(a, 0, '$x$', 0, -8).t(a + 1, 0, '$x$＋1', 0, -8)
