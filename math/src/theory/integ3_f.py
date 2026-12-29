"""「積分法（数学III）」の図"""
from geo import *
e_ = math.e; lg = math.log
def under(C, f, a, b, fill='body', g=None, n=40):
    """a から b まで、f と g（なければ軸）の間を塗る"""
    C.pg([(a + (b - a) * i / n, f(a + (b - a) * i / n)) for i in range(n + 1)] + [(b - (b - a) * i / n, g(b - (b - a) * i / n) if g else 0) for i in range(n + 1)], fill); return C

@fig('integ3-basic', 208, cap='微分すると同じ式になる、3つの関数。')
def _(F):
    C = Co(F, 60, 176, 42, -.5, 7, -.3, 3.8, o=False); f = lambda x: .5 + .35 * x - .12 * x * x + .017 * x ** 3; d = lambda x: .35 - .24 * x + .051 * x * x
    for c, w, col_ in ((0, 2.2, GR), (.95, TH, K), (1.9, 2.2, GR)): C.f(lambda x: f(x) + c, .2, 6.3, col_, w); x = 4.9; C.s((x - .7, f(x) + c - .7 * d(x)), (x + .7, f(x) + c + .7 * d(x)), K, 1.6) if 0 else None; C.d((4.4, f(4.4) + c), r=4.5)
    C.s((4.4, 0), (4.4, f(4.4) + 1.9), GR, 1.4, '5 4'); C.n(4.4, f(4.4), 1, 20, 14); C.n(4.4, f(4.4) + 1.9, 2, -4, -18); C.s((1.5, f(1.5)), (1.5, f(1.5) + .95), K, 2); C.n(1.5, f(1.5) + .47, 3, 18, 0)

@fig('integ3-linear', 196, cap='y＝sin x の山を、横に半分へ縮める。')
def _(F):
    C = Co(F, 50, 138, 74, -.2, 4.5, -.3, 1.6, o=False); under(C, lambda x: sin(2 * x), 0, pi / 2); C.f(sin, 0, pi, GR, 2.2).f(lambda x: sin(2 * x), 0, pi / 2, K, TH); C.t(pi, 0, '$π$', 0, 18, z=13).t(pi / 2, 0, '$π$/2', 0, 18, z=13); C.n(2.35, sin(2.35), 1, 16, -10); F.a(*C.p(2.55, .3), *C.p(1.75, .3), K, 2.2, s=9); C.n(2.75, .3, 2, 0, 0); C.n(.78, .42, 3)

@fig('integ3-fprime', 196, cap='中身と、その微分が、組になっている。')
def _(F):
    F.r(60, 22, 280, 50, 'none', K, 1.8, rx=0); F.t(136, 54, '2$x$ d$x$', b=True, z=18); F.t(252, 54, '1/（$x$²＋1）', b=True, z=18); F.l(82, 64, 192, 64, K, 2.4, chk=False); F.l(204, 64, 318, 64, K, 2.4, chk=False); F.a(137, 80, 137, 118, K, 2, s=9); F.a(262, 80, 262, 118, K, 2, s=9); F.r(60, 124, 280, 46, 'body', K, 1.8, rx=0); F.t(137, 154, 'd$u$', b=True, z=18, halo=False); F.t(262, 154, '1/$u$', b=True, z=18, halo=False); F.num(286, 98, 1); F.num(113, 98, 2); F.num(362, 147, 3)

@fig('integ3-trig', 192, cap='y＝sin²x のグラフ。0から π まで。')
def _(F):
    C = Co(F, 60, 146, 92, -.2, 3.6, -.25, 1.4, o=False); f = lambda x: sin(x) ** 2; under(C, f, 0, pi); C.f(f, 0, pi, K, TH); C.s((0, .5), (3.35, .5), GR, 1.8, '6 4'); C.t(pi, 0, '$π$', 0, 18, z=13); C.t(0, .5, '1/2', -9, 5, a='e', z=13).t(0, 1, '1', -9, 5, z=13); C.n(1.05, f(1.05), 1, -16, -8); C.n(3.35, .5, 2, 12, 0); C.n(pi / 2, .76, 3)

@fig('integ3-rational', 200, cap='x²÷(x²−1) を、積分できる形に分ける。')
def _(F):
    F.r(26, 22, 118, 44, 'body', K, 1.8, rx=0); F.t(85, 49, '$x$²/（$x$²−1）', b=True, halo=False, z=13); F.a(148, 44, 200, 44, K, 2.2, s=9); F.r(204, 22, 160, 44, 'none', K, 1.8, rx=0); F.t(284, 49, '1＋1/（$x$²−1）', b=True); F.a(284, 70, 284, 112, K, 2.2, s=9); F.r(170, 116, 206, 50, 'none', K, 1.8, rx=0); F.t(273, 138, '1＋½｛1/（$x$−1）', b=True, z=13); F.t(300, 157, '−1/（$x$＋1）｝', b=True, z=13); F.a(166, 141, 122, 141, K, 2.2, s=9); F.r(26, 118, 92, 46, 'body', K, 1.8, rx=0); F.t(72, 146, 'log が出る', b=True, halo=False, z=13); F.num(174, 26, 1); F.num(264, 90, 2); F.num(144, 162, 3)

@fig('integ3-subst', 212, cap='半径 a の円の、右上の4分の1。')
def _(F):
    C = Co(F, 120, 180, 150, -.2, 1.5, -.12, 1.1, o=False); t = rad(38); P = (sin(t), cos(t)); C.F.pg([C.p(0, 0)] + [C.p(sin(rad(i)), cos(rad(i))) for i in range(0, 91, 3)], 'body'); F.pl([C.p(sin(rad(i)), cos(rad(i))) for i in range(0, 91, 3)], K, TH); C.s((0, 0), P, K, 2.2).s((P[0], 0), P, K, 2.2); C.d(P, r=5); F.arc(120, 180, 44, 52, 90, K, 1.8, lab='$θ$', lr=58); C.t(P[0] / 2, P[1] / 2, '$a$', 10, 14, b=True); C.n(P[0] / 2, 0, 1, 0, 16); C.n(P[0], P[1] / 2, 2, 18, 0); C.n(.12, .52, 3, 22, 4) if 0 else C.n(.22, .72, 3, 0, 0)

@fig('integ3-parts', 214, cap='横に g、縦に f をとる。長方形は、2つの面積に分かれる。')
def _(F):
    C = Co(F, 90, 178, 48, -.3, 5.4, -.25, 3.5, o=False, xl='$g$', yl='$f$'); f = lambda x: .35 + .72 * x ** .92; b = 4; under(C, f, 0, b); C.f(f, 0, b, K, TH); C.F.pl([C.p(0, 0), C.p(b, 0), C.p(b, f(b)), C.p(0, f(b)), C.p(0, 0)], K, 1.8, chk=False); C.n(2.6, .9, 1); C.n(1.2, 2.4, 2); C.n(b, f(b), 3, 14, -10); C.t(3.35, .55, '$fg$′', 0, 5, b=True, halo=False).t(1.95, 2.55, '$f$′$g$', 0, 5, b=True)

@fig('integ3-ftc', 208, cap='左端は固定。右端 x を、少しだけ右へ動かす。')
def _(F):
    C = Co(F, 60, 168, 42, -.5, 7.2, -.3, 3.6, o=False, xl='$t$'); f = lambda x: 1.3 + .9 * sin(.7 * x) + .12 * x; under(C, f, .8, 4.4); under(C, f, 4.4, 4.95, K); C.f(f, .4, 6.3, K, TH); C.s((.8, 0), (.8, f(.8)), K, 1.8); C.t(.8, 0, '$a$', 0, 18, z=13).t(4.4, 0, '$x$', -4, 18, z=13); C.n(2.5, 1.1, 1); C.n(4.68, f(4.68), 2, 8, -22); C.s((4.4, f(4.4)), (6.4, f(4.4)), GR, 1.4, '5 4') if 0 else None; F.dim(C.p(5.3, 0)[0], C.p(0, 0)[1], C.p(5.3, 0)[0], C.p(0, f(4.95))[1], '', 0, 0); C.n(5.3, .8, 3, 18, 0)

@fig('integ3-riemann', 208, cap='0から1までを、n 等分する。')
def _(F):
    C = Co(F, 80, 170, 220, -.08, 1.28, -.07, .72, o=False); f = lambda x: .12 + .46 * x * x; n_ = 8
    for k in range(1, n_ + 1): x, y = C.p((k - 1) / n_, f(k / n_)); F.r(x, y, 220 / n_, f(k / n_) * 220, 'body' if k != 5 else K, K, 1.3, rx=0)
    C.f(f, 0, 1.1, K, TH); C.t(1, 0, '1', 0, 18, z=13).t(5 / 8, 0, '$k$/$n$', 0, 18, z=13); C.t(0, 0, '0', -8, 17, z=13); C.n(4.5 / 8, 0, 1, -34, 18); C.n(4.5 / 8, f(5 / 8), 2, -6, -20); C.n(1.08, .3, 3, 0, 0)

@fig('integ3-ineq', 206, cap='y＝1÷x と、幅1の長方形。')
def _(F):
    C = Co(F, 50, 172, 62, -.3, 5.4, -.2, 2.3, o=False); k_ = 1.9; f = lambda x: k_ / x
    for k in range(1, 5): x, y = C.p(k, f(k)); F.r(x, y, 62, f(k) * 62, 'body', K, 1.5, rx=0); C.t(k, 0, str(k), 0, 18, z=13)
    C.t(5, 0, '5', 0, 18, z=13); under(C, f, 1, 5, 'figbg'); C.f(f, .87, 5.2, K, TH); C.n(1.5, f(1), 1, 0, -16); C.n(2.5, .38, 2); C.n(1.72, 1.52, 3) 
    for k in range(2, 6): C.s((k, 0), (k, f(k)), GR, 1.2)

@fig('integ3-area', 204, cap='y＝sin x と y＝cos x で囲まれた部分。')
def _(F):
    C = Co(F, 60, 100, 60, -.3, 5.2, -1.4, 1.5, o=False); a, b = pi / 4, 5 * pi / 4; under(C, sin, a, b, 'body', cos); C.f(sin, 0, 4.7, K, TH).f(cos, 0, 4.7, GR, 2.4); C.d((a, sin(a)), (b, sin(b)), r=5); x = 2.1; F.a(*C.p(x, cos(x)), *C.p(x, sin(x)), K, 2.2, both=True, s=8); C.n(a, sin(a), 1, -4, -20); C.n(x, (sin(x) + cos(x)) / 2, 2, 20, 2); C.n(b, sin(b), 3, 4, 20); C.t(1.7, 1, 'sin', 26, -4, z=13).t(2.9, -1, 'cos', -14, 16, z=13)

@fig('integ3-param-area', 184, cap='サイクロイドと地面の間を、細い長方形に切る。')
def _(F):
    X = lambda t: (40 + 50 * (t - sin(t)), 144 - 50 * (1 - cos(t))); F.pg([X(2 * pi * i / 80) for i in range(81)], 'body'); F.a(16, 144, 392, 144, GR, 1.3, s=7); F.pl([X(2 * pi * i / 90) for i in range(91)], K, TH); p = X(2.2); F.r(p[0], p[1], 14, 144 - p[1], K, None, rx=0); F.num(p[0] + 7, 162, 1); F.num(p[0] + 30, 104, 2); q = X(3.6), X(4.4); F.a(q[0][0], q[0][1] - 14, q[1][0] + 8, q[1][1] - 12, GR, 2.2, s=9); F.num(q[1][0] + 26, q[1][1] - 6, 3)

@fig('integ3-volume', 208, cap='y＝√x を x 軸のまわりに回した立体。')
def _(F):
    C = Co(F, 70, 104, 62, -.4, 4.9, -1.55, 1.6, o=False); f = lambda x: .72 * sqrt(max(x, 0)) ; S = [(i / 20, f(i / 20)) for i in range(81)]; F.pg([C.p(*p) for p in S] + [C.p(x, -y) for x, y in S[::-1]], 'body'); C.f(f, 0, 4, K, TH, n=80).f(lambda x: -f(x), 0, 4, GR, 1.8, n=80); F.el(*C.p(4, 0), 14, f(4) * 62, 'figbg', K, 1.8); x = 2.2; F.el(*C.p(x, 0), 11, f(x) * 62, 'body', K, 2.2); F.el(C.p(x, 0)[0] + 9, 104, 11, f(x) * 62, 'none', K, 1.6); C.s((x, 0), (x, f(x)), K, 2.6); C.n(x, .5, 1, -18, 0); C.n(x + .07, f(x), 2, 0, -18); C.n(3.15, -.62, 3)

@fig('integ3-length', 206, cap='曲線を細かく切ると、小さな直角三角形になる。')
def _(F):
    C = Co(F, 60, 172, 42, -.5, 7.2, -.3, 3.7, o=False); f = lambda x: .06 * x * x + .5; C.f(f, .3, 6.7, K, TH); a, b = 3.2, 5.6; C.d((a, f(a)), (b, f(b)), r=5); C.s((a, f(a)), (b, f(a)), K, 2).s((b, f(a)), (b, f(b)), K, 2); rt(F, C.p(b, f(a)), C.p(a, f(a)), C.p(b, f(b))); C.n((a + b) / 2, f(a), 1, 0, 18); C.n(b, (f(a) + f(b)) / 2, 2, 18, 4); C.n((a + b) / 2, f(4.4), 3, -8, -20)

@fig('x-wl', 164, cap='y＝sin x を何乗もすると、山が細くなる')
def _(F):
    C = Co(F, 90, 134, 104, -.2, 2.4, -.15, 1.15, o=False); under(C, lambda x: sin(x) ** 5, 0, pi / 2); [C.f(lambda x: sin(x) ** n_, 0, pi / 2, c, w) for n_, c, w in ((1, GR, 1.6), (3, GR, 1.6), (5, K, TH))]; C.s((pi / 2, 0), (pi / 2, 1), GR, 1.4); C.t(pi / 2, 0, '$π$/2', 0, 18, z=13).t(0, 1, '1', -9, 5, z=13)

@fig('x-kg', 164, cap='y＝sin x÷(sin x＋cos x) のグラフ。0から π/2')
def _(F):
    C = Co(F, 100, 134, 104, -.2, 2.3, -.15, 1.15, o=False); f = lambda x: sin(x) / (sin(x) + cos(x)); under(C, f, 0, pi / 2); C.f(f, 0, pi / 2, K, TH); C.s((0, 1), (pi / 2, 1), GR, 1.6).s((pi / 2, 0), (pi / 2, 1), GR, 1.6); C.d((pi / 4, .5)); C.t(pi / 2, 0, '$π$/2', 0, 18, z=13).t(0, 1, '1', -9, 5, z=13)

@fig('x-rf', 124, cap='分母を因数に分けて、2つの分数にする')
def _(F): F.r(46, 34, 118, 46, 'body', K, 1.8, rx=0); F.t(105, 62, '1/（$x$²−1）', b=True, halo=False); F.a(170, 57, 206, 57, K, 2.2, s=9); F.r(212, 34, 142, 46, 'none', K, 1.8, rx=0); F.t(283, 62, '？/（$x$−1）＋？/（$x$＋1）', b=True, z=13) if 0 else F.t(283, 53, '？/（$x$−1）', b=True, z=13); F.t(283, 73, '＋？/（$x$＋1）', b=True, z=13)

@fig('x-fc', 124, cap='x は積分の中の t とは別の文字。外に出せる')
def _(F): F.r(50, 32, 300, 48, 'body', K, 1.8, rx=0); F.t(200, 62, '$x$・（$f$($t$) の積分）−（$t$$f$($t$) の積分）', b=True, halo=False)

@fig('x-rm', 164, cap='y＝log(1＋x) の下の面積。0から1')
def _(F):
    C = Co(F, 100, 134, 150, -.12, 1.4, -.1, .82, o=False); f = lambda x: lg(1 + x)
    for k in range(1, 7): x, y = C.p((k - 1) / 6, f(k / 6)); F.r(x, y, 25, f(k / 6) * 150, 'body', K, 1.2, rx=0)
    C.f(f, 0, 1.15, K, TH); C.t(1, 0, '1', 0, 18, z=13)

@fig('x-iq', 176, cap='y＝1÷√x と、幅1の長方形')
def _(F):
    C = Co(F, 50, 146, 60, -.3, 5.4, -.2, 2.1, o=False); f = lambda x: 1.6 / sqrt(x)
    for k in range(1, 5): x, y = C.p(k, f(k)); F.r(x, y, 60, f(k) * 60, 'body', K, 1.5, rx=0); C.t(k, 0, str(k), 0, 18, z=13)
    C.f(f, .72, 5.2, K, TH)

@fig('x-ar', 176, cap='y＝log x と、原点からの接線、x 軸で囲まれた部分')
def _(F):
    C = Co(F, 80, 128, 68, -.4, 4.2, -.55, 1.55); F.pg([C.p(0, 0), C.p(e_, 1)] + [C.p(e_ - (e_ - 1) * i / 40, lg(e_ - (e_ - 1) * i / 40)) for i in range(41)], 'body'); C.f(lg, .62, 4, K, TH); C.f(lambda x: x / e_, -.3, 3.7, K, 2, n=1); C.d((e_, 1), (1, 0), r=5); C.t(1, 0, '1', 4, 19, z=13)

@fig('x-vy', 190, cap='同じ部分を、y 軸のまわりに回す')
def _(F):
    C = Co(F, 196, 140, 57, -3.2, 3.3, -.5, 1.9, o=False); [F.pg([C.p(0, 0), C.p(s * e_, 1)] + [C.p(s * (e_ - (e_ - 1) * i / 40), lg(e_ - (e_ - 1) * i / 40)) for i in range(41)], 'body', K, 1.8) for s in (1, -1)]; F.el(*C.p(0, 1), e_ * 57, 14, 'none', K, 1.8); F.el(*C.p(0, 0), 57, 6, 'none', GR, 1.5, dash='4 3'); C.t(0, 1, '1', 9, -2, z=13)

@fig('x-as', 200, cap='x＝cos³t、y＝sin³t の曲線')
def _(F):
    C = Co(F, 200, 102, 76, -1.35, 1.5, -1.2, 1.25, o=False); q = [C.p(cos(rad(t)) ** 3, sin(rad(t)) ** 3) for t in range(0, 361, 3)]; F.pg([C.p(0, 0)] + q[:31], 'body'); F.pl(q, K, TH); C.t(1, 0, '1', 6, 18, z=13).t(0, 1, '1', -12, -2, z=13)
