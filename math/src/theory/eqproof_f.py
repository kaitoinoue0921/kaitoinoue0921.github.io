"""「式と証明」の図"""
from geo import *
from data_f import cells
def pick(F, x0, y, w, names, sel, z=17):
    """かっこを横に並べ、選んだ文字を濃くする"""
    for i, s in enumerate(sel):
        x = x0 + i * w; F.r(x, y, w - 12, 26 * len(names) + 8, 'none', K, 1.8, rx=0)
        for j, c in enumerate(names):
            if c == s: F.r(x + 5, y + 5 + 26 * j, w - 22, 25, 'body', None, rx=0)
            F.t(x + (w - 12) / 2, y + 23 + 26 * j, f'${c}$', K if c == s else GR, b=c == s, z=z, halo=False)

@fig('eqproof-binom', 190, cap='（a＋b）の5乗。5つのかっこから、1つずつ選ぶ。')
def _(F):
    pick(F, 46, 44, 64, 'ab', 'aabab'); F.num(24, 74, 1); F.num(202, 24, 2) if 0 else F.num(192, 26, 2); F.num(96, 142, 3); F.t(114, 147, '$b$ の2か所の選び方　10通り', a='s', b=True)

@fig('eqproof-multinom', 212, cap='（x＋y＋z）の4乗。4つのかっこから、1つずつ選ぶ。')
def _(F): pick(F, 74, 36, 66, 'xyz', 'xyxz'); F.num(50, 78, 1); F.num(200, 20, 2); F.num(96, 168, 3); F.t(114, 173, '$x$, $x$, $y$, $z$ の並べ方', a='s', b=True)

@fig('eqproof-binom-sum', 232, cap='展開の係数を並べる。1段が1つの展開。')
def _(F):
    for i, r in enumerate(((1,), (1, 1), (1, 2, 1), (1, 3, 3, 1), (1, 4, 6, 4, 1))):
        for j, v in enumerate(r): F.t(158 + (j - i / 2) * 44, 32 + 41 * i, str(v), b=True, z=16)
        F.a(268, 27 + 41 * i, 292, 27 + 41 * i, GR, 1.4, s=6); F.t(318, 32 + 41 * i, str(2**i), b=True, z=16)
    F.num(36, 190, 1); F.num(180, 129, 2); F.num(364, 109, 3); F.t(318, 219, '横の和', GR, z=13)

@fig('eqproof-division', 236, cap='x³＋x−4 を x−1 で割る。係数だけを書いた筆算。')
def _(F):
    X = lambda c: 150 + 48 * c
    F.t(X(1), 30, '1', b=True).t(X(2), 30, '1', b=True).t(X(3), 30, '2', b=True); F.l(126, 40, 320, 40, K, 1.8, chk=False); F.path('M126 40Q136 54 126 68', K, 1.8); F.t(92, 60, '1　−1', b=True)
    for r, (c, vs) in enumerate(((0, (1, 0, 1, -4)), (0, (1, -1)), (1, (1, 1)), (1, (1, -1)), (2, (2, -4)), (2, (2, -2)), (3, (-2,)))):
        for i, v in enumerate(vs): F.t(X(c + i), 60 + 26 * r, str(v).replace('-', '−'), b=r in (0, 6))
        if r in (1, 3, 5): F.l(X(c) - 16, 67 + 26 * r, X(c + 1) + 18, 67 + 26 * r, GR, 1.3, chk=False)
    F.num(X(1), 54 + 0, 1) if 0 else F.num(X(1) + 24, 55, 1); F.num(X(0) - 32, 81, 2); F.num(X(3) + 30, 211, 3)

@fig('eqproof-remainder', 214, cap='y＝P(x) のグラフ。x＝a での高さを見る。')
def _(F):
    C = Co(F, 110, 172, 34, -1.6, 6.4, -.8, 4.6); f = lambda x: .28 * (x - .5) * (x - 2.6) * (x - 4.6) + 1.6; C.f(f, .02, 5.15); v = f(3.6); C.s((3.6, 0), (3.6, v), K, TH); C.d((3.6, v)); C.t(3.6, 0, '$a$', 0, 19); C.n(3.6, 0, 2, 22, 15); C.n(3.6, v / 2, 3, -17, 0); C.t(3.6, v / 2, '余り', 28, 5, b=True); F.num(158, 28, 1); F.t(176, 33, '$P$（$x$）＝（$x$−$a$）$Q$（$x$）＋余り', a='s', z=13)

@fig('eqproof-remainder-2nd', 176, cap='P(x) を、3つの部分に分けて書く。')
def _(F):
    x, y = 28, 54; F.r(x, y, 156, 44, 'body', K, 2, rx=0).r(x + 156, y, 104, 44, 'body', K, 2, rx=0).r(x + 260, y, 84, 44, 'none', K, 2, rx=0); F.t(x + 78, y + 28, '（$x$−1）²（$x$−2）$Q$', b=True, z=13, halo=False); F.t(x + 208, y + 28, '$k$（$x$−1）²', b=True, z=13, halo=False); F.t(x + 302, y + 28, '2$x$＋1', b=True)
    F.pl([(x, 108), (x, 116), (x + 256, 116), (x + 256, 108)], K, 1.8, chk=False); F.num(x + 48, 136, 1); F.t(x + 66, 141, '（$x$−1）² で割り切れる', a='s', z=13); F.num(x + 302, 118, 2); F.num(x + 78, 34, 3); F.t(x + 96, 39, '$x$＝2 で 0', a='s', z=13)

@fig('eqproof-factor-thm', 226, cap='y＝x³−x²−4x＋4 のグラフ。')
def _(F):
    C = Co(F, 200, 156, 40, -3, 3.4, -1, 3.6) if 0 else Co(F, 190, 158, 38, -3.4, 3.8, -1.2, 3.7); f = lambda x: (x**3 - x**2 - 4 * x + 4) / 2; C.f(f, -2.32, 2.78); C.d((-2, 0), (1, 0), (2, 0), (0, 2)); C.t(-2, 0, '−2', -14, 19, z=13).t(1, 0, '1', -4, 19, z=13).t(2, 0, '2', 10, 19, z=13); C.n(1, 0, 1, 12, -18); C.n(-2, 0, 2, -18, -14); C.t(0, 2, '4', -12, 4, z=13); C.n(0, 2, 3, 22, 0)

@fig('eqproof-fraction', 166, cap='1、1/2、1/3、1/4 を数直線に置く。')
def _(F):
    X = lambda v: 24 + v * 330; F.a(14, 96, 384, 96, GR, 1.6, s=7)
    for v, s in ((1, '1'), (1 / 2, '1/2'), (1 / 3, '1/3'), (1 / 4, '1/4')): F.dot(X(v), 96); F.t(X(v), 122, s, z=13, ok=True) if 0 else F.t(X(v) + {1/3: 5, 1/4: -7}.get(v, 0), 122, s, z=13)
    F.t(X(0), 122, '0', z=13); F.dim(X(1 / 2), 66, X(1), 66, '', 0, 0); F.num(X(.75), 66, 1); F.dim(X(1 / 3), 66, X(1 / 2), 66, '', 0, 0); F.num(X(5 / 12), 66, 2) if 0 else F.num(X(5 / 12), 46, 2); F.dim(X(1 / 4), 66, X(1 / 3), 66, '', 0, 0); F.dim(X(1 / 4), 146, X(1), 146, '', 0, 0); F.num(X(.625), 146, 3)

@fig('eqproof-identity', 210, cap='左は方程式、右は恒等式。')
def _(F):
    A = Co(F, 104, 160, 30, -2.6, 2.8, -.6, 4.4, o=False); A.f(lambda x: x * x, -1.95, 1.95); A.f(lambda x: x + 2, -2.3, 2, GR, 2); A.d((-1, 1), (2, 4)); B = Co(F, 296, 160, 30, -2.6, 2.8, -.6, 4.4, o=False); B.f(lambda x: x * x, -1.95, 1.95, w=6, c=GR); B.f(lambda x: x * x, -1.95, 1.95, w=2, c='figbg', dash='6 5'); B.d((-1, 1), (0, 0), (1.5, 2.25)); F.num(52, 194, 1); F.t(68, 199, '2点だけで一致', a='s', z=13); F.num(238, 194, 2); F.t(254, 199, 'いつでも一致', a='s', z=13); B.n(1.5, 2.25, 3, 24, 0)

@fig('eqproof-eq-proof', 214, cap='点（b, a）と（d, c）を、同じ傾き k の直線に置く。')
def _(F):
    C = Co(F, 76, 180, 34, -.6, 8.4, -.5, 4.6); C.f(lambda x: x * .55, 0, 8, n=1); C.g(2.6, 1.43, '$b$', '$a$'); C.g(4.4, 2.42, '$d$', '$c$'); C.s((2.6, 0), (2.6, 1.43), K, TH).s((4.4, 0), (4.4, 2.42), K, TH); C.d((2.6, 1.43), (4.4, 2.42), (7, 3.85)); C.n(2.6, .7, 1, 17, 0); C.n(4.4, 1.2, 2, 17, 0); C.t(7, 3.85, '（$b$＋$d$, $a$＋$c$）', -10, -10, a='e', z=13); C.n(7, 3.85, 3, 20, 10)

@fig('eqproof-ineq-proof', 226, cap='1辺 a の正方形に、幅 b の帯を2本置く。')
def _(F):
    x, y, a, b = 80, 34, 160, 58; F.r(x, y, a - b, a - b, 'body', None, rx=0); F.r(x, y, a, a, 'none', K, 2.4, rx=0); F.l(x + a - b, y, x + a - b, y + a, K, 1.6); F.l(x, y + a - b, x + a, y + a - b, K, 1.6); F.dim(x, y - 12, x + a, y - 12, '$a$', 0, -5); F.t(x + a - b / 2, y + 50, '$ab$') if 0 else None; F.num(x + a - b / 2, y + 50, 1); F.num(x + 50, y + a - b / 2, 1) if 0 else F.t(x + 50, y + a - b / 2 + 5, '帯 $ab$', z=13); F.num(x + a - b / 2, y + a - b / 2 - 2, 2); F.num(x + 50, y + 50, 3); F.t(x + a + 8, y + a - b / 2 + 5, '$b$', a='s'); F.t(268, 74, '残りは', a='s', z=13); F.t(268, 98, '（$a$−$b$）²', a='s', b=True)

@fig('eqproof-amgm', 218, cap='直径 a＋b の半円。境目から垂直に立てる。')
def _(F):
    o, r = (200, 172), 130; F.arc(*o, r, 0, 180, K, 2.2); F.l(70, 172, 330, 172, K, 2.2); hx = 200 + 62; hy = 172 - sqrt(r * r - 62**2); F.l(hx, 172, hx, hy, K, TH); F.l(200, 172, 200, 42, GR, 2, '5 4'); F.d(70, 172, hx, hy); F.d(330, 172, hx, hy); F.dot(hx, hy).dot(200, 172).dot(hx, 172); F.t(166, 194, '$a$', b=True).t(296, 194, '$b$', b=True); F.num(200, 104, 1); None; F.num(hx, 116, 2); F.t(hx - 16, 150, '√$ab$', b=True, z=13); F.num(200, 24, 3)

@fig('eqproof-cauchy', 200, cap='2つの矢印（a, b）と（x, y）。')
def _(F):
    o = (70, 160); p, q = (310, 112), (210, 34); F.a(*o, *p, K, 2.8, s=11); F.a(*o, *q, K, 2.8, s=11); f = foot(q, o, p); F.d(*q, *f); rt(F, f, q, o); ang(F, o, p, q, 30); F.t(322, 110, '（$a$, $b$）', a='s', z=13); F.t(212, 24, '（$x$, $y$）', z=13); F.num(292, 134, 1); F.num(124, 88, 2); side(F, o, f, '', 0); F.pl([(o[0] + 3, o[1] + 14), (f[0] + 3, f[1] + 14)], K, TH, chk=False); F.num(166, 170, 3)

@fig('x-bi', 150, cap='6つのかっこから、1つずつ選ぶ')
def _(F):
    for i in range(6): x = 26 + i * 59; F.r(x, 34, 50, 66, 'none', K, 1.8, rx=0); F.t(x + 25, 58, '$x$²', b=True); F.t(x + 25, 88, '−2/$x$', b=True)

@fig('x-sm', 130, cap='9個の二項係数。1, 8, 28, … と並ぶ')
def _(F): cells(F, 38, 46, 36, 34, [str(math.comb(8, k)) for k in range(9)], (), 14)

@fig('x-rr', 170, cap='余りの1次式を、直線として見る')
def _(F):
    C = Co(F, 200, 90, 26, -4.6, 5, -2.6, 2.8); C.g(1, 1, '1', ''); C.g(-2, -1.7, '', ''); C.t(-2, 0, '−2', 0, -8, z=13); C.d((1, 1), (-2, -1.7)); C.t(1, 1, '？', 14, -4).t(-2, -1.7, '？', -14, 8)

@fig('x-fc', 116, cap='3次式から、1次式を2つ取り出す')
def _(F): F.r(34, 36, 106, 40, 'body', K, 2, rx=0).r(148, 36, 106, 40, 'body', K, 2, rx=0).r(262, 36, 106, 40, 'none', K, 2, rx=0, dash='5 4'); F.t(87, 61, '$x$−1', b=True, halo=False).t(201, 61, '$x$−2', b=True, halo=False).t(315, 61, '？', b=True)

@fig('x-pt', 110, cap='分母は、2つ違いの奇数の積')
def _(F):
    for i, (a, b) in enumerate(((1, 3), (3, 5), (5, 7), (7, 9))):
        x = 60 + i * 90; F.t(x, 44, '1', b=True, z=17); F.l(x - 24, 52, x + 24, 52, K, 1.8, chk=False); F.t(x, 74, f'{a}・{b}', b=True, z=17)
        if i: F.t(x - 45, 58, '＋', z=16)

@fig('x-kk', 180, cap='2つずつの和が、5：7：6')
def _(F):
    A, B, C_ = (200, 34), (96, 142), (304, 142); F.pl([A, B, C_, A], K, 1.8, chk=False); [F.c(*p, 17, 'figbg', K, 2) for p in (A, B, C_)]; F.t(200, 40, '$x$', b=True).t(96, 148, '$y$', b=True).t(304, 148, '$z$', b=True); F.t(130, 84, '5', b=True, z=17).t(200, 164, '7', b=True, z=17).t(270, 84, '6', b=True, z=17)

@fig('x-am', 176, cap='壁ぎわの囲い。柵は3辺だけ、面積は18')
def _(F):
    F.floor(60, 340, 40, up=True); F.r(110, 40, 180, 90, 'body', None, rx=0); F.pl([(110, 40), (110, 130), (290, 130), (290, 40)], K, TH); F.t(96, 90, '$x$', b=True).t(304, 90, '$x$', b=True).t(200, 152, '$y$', b=True); F.t(200, 90, '面積 18', halo=False)

@fig('x-iq', 120, cap='a も b も、−1と1の間')
def _(F):
    N_ = Num(F, 66, 200, 110, -1.5, 1.6, (-1, 0, 1)); N_.span(-1, 1, 20); N_.dot(-1, True).dot(1, True); F.dot(N_.x(.4), 66); F.dot(N_.x(-.5), 66); F.t(N_.x(.4), 87, '$a$', b=True).t(N_.x(-.5), 87, '$b$', b=True)
