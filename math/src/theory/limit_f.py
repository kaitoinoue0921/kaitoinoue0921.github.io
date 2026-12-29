"""「極限」の図"""
from geo import *
from data_f import cells
NM = lambda F, x, y, k, s, c=K, **o: (F.num(x, y, k), F.t(x + 16, y + 5, s, c, 's', z=13, **o))

@fig('limit-seq-basic', 208, cap='n が大きくなるときの、3つの分数。')
def _(F):
    C = Co(F, 66, 158, 30, -.5, 10.2, -.4, 4.4, o=False, xl='$n$', yl=''); f1, f2, f3 = (lambda n: 3 / n), (lambda n: (3 * n - 1) / (2 * n + 1)), (lambda n: n * n / (2 * n + 6))
    for f, c, r in ((f1, GR, 3.5), (f2, K, 4.5), (f3, K, 3.5)):
        q = [(n, f(n)) for n in range(1, 10)]; C.f(f, 1, 9.4, c, 2.6 if f is f2 else 1.6, dash=None if f is f2 else '5 4'); C.d(*q, r=r)
    C.s((0, 1.5), (9.8, 1.5), GR, 1.3, '3 4'); F.t(56, 118, '3/2', a='e', z=13); C.n(9.9, .38, 1, 8, -4); C.n(9.9, 1.4, 2, 8, 0); C.n(9.9, 3.5, 3, 8, 0); F.t(66 + 290, 180, '$n$', GR, z=13) if 0 else None

@fig('limit-geom', 200, cap='公比 r を何度も掛けていく。')
def _(F):
    def one(x0, r, k, s):
        w = 15; F.l(x0 - 4, 100, x0 + 6 * w + 4, 100, GR, 1.4, chk=False)
        for n in range(6): h = 30 * r ** n; F.r(x0 + n * w + 2, 100 - max(h, 0), w - 4, max(abs(h), 1), 'body' if n else K, K, 1.3, rx=0)
        F.num(x0 + 34, 172, k); F.t(x0 + 44, 150, s, z=13, b=True)
    one(20, 1.2, 1, '$r$＝1.2'); one(150, .6, 2, '$r$＝0.6'); one(280, -1, 3, '$r$＝−1')

@fig('limit-squeeze', 208, cap='上下の線が、間にある点を挟む。')
def _(F):
    C = Co(F, 60, 104, 30, -.5, 10.6, -2.9, 2.9, o=False, xl='$n$', yl=''); f = lambda x: 2.6 / x; C.f(f, 1, 10.2, GR, 2).f(lambda x: -f(x), 1, 10.2, GR, 2); C.d(*[(n, 2.6 * sin(1.9 * n) / n) for n in range(1, 11)], r=4); C.n(2.2, 1.18, 1, 12, -12); C.n(2.2, -1.18, 2, 12, 12); C.n(9, 0, 3, 0, -34)

@fig('limit-recur', 224, cap='前の項から次の項を作る。直線 y＝x で横に戻す。')
def _(F):
    C = Co(F, 90, 190, 23, -.7, 8.4, -.6, 7.6); f = lambda x: x / 2 + 3; C.f(f, 0, 8, K, 2.2).f(lambda x: x, 0, 7.4, GR, 1.8); x = 1; q = [(1, 0)]
    for _i in range(4): q += [(x, f(x)), (f(x), f(x))]; x = f(x)
    F.pl([C.p(*z) for z in q], K, 1.5, '4 3', chk=False); C.d((6, 6), r=5); C.t(1, 0, '$a$_1', 0, 18, z=13) if 0 else F.t(C.p(1, 0)[0], 208, '1', z=13); C.n(1, 2.2, 1, -14, 0); C.n(4.4, 3.5, 2, 6, 2); C.n(6, 6, 3, 18, 12); C.g(6, 0, '6', '') if 0 else (C.s((6, 0), (6, 6), GR, 1.3, '5 4'), F.t(C.p(6, 0)[0], 208, '6', z=13))

@fig('limit-geom-series', 204, cap='1つの長方形を、半分ずつ塗っていく。')
def _(F):
    x, y, w, h = 110, 18, 236, 168; F.r(x, y, w, h, 'none', K, 2.4, rx=0); L = []; X, Y, W, H = x, y, w, h
    for i in range(7):
        if i % 2 == 0: a = (X, Y, W / 2, H); X += W / 2; W /= 2
        else: a = (X, Y + H / 2, W, H / 2); H /= 2
        F.r(*a, ('body', 'figbg')[i % 2], K, 1.3, rx=0); L.append(a)
    c = lambda a: (a[0] + a[2] / 2, a[1] + a[3] / 2); F.t(c(L[0])[0] + 14, 107, '1/2', b=True, halo=False); F.num(c(L[0])[0] - 18, 102, 1); F.t(c(L[1])[0] + 14, c(L[1])[1] + 5, '1/4', b=True, halo=False); F.num(c(L[1])[0] - 18, c(L[1])[1], 2); F.num(x + w + 22, y + 10, 3)

@fig('limit-telescoping', 176, cap='分数を差に分けて、となりと消し合わせる。')
def _(F):
    xs = [30, 104, 178, 252, 340]; r = [('1', '1/2'), ('1/2', '1/3'), ('1/3', '1/4')]
    for i, (a, b) in enumerate(r):
        x = 48 + 96 * i; F.r(x, 58, 78, 34, 'none', K, 1.6, rx=0); F.t(x + 18, 80, a, b=(i == 0), c=K if i == 0 else GR); F.t(x + 38, 80, '−'); F.t(x + 60, 80, b, c=GR)
        if i: F.path(f'M{x - 38} 98 Q{x - 10} 124 {x + 18} 98', K, 1.8); F.l(x + 9, 86, x + 27, 66, K, 1.4, chk=False)
        if i < 2: F.l(x + 50, 86, x + 70, 66, K, 1.4, chk=False)
    F.t(350, 80, '…'); F.num(86, 40, 1); F.num(134, 128, 2); F.r(48, 58, 30, 34, 'none', K, 3, rx=0); F.num(30, 75, 3); F.t(144 + 96 + 0, 160, '残るのは、最初の1と最後の1つ', z=13)

@fig('limit-func-basic', 208, cap='y＝(x²−4)/(x−2)。x＝2 だけ穴があく。')
def _(F):
    C = Co(F, 150, 176, 32, -2.6, 5.4, -.4, 5.1); C.f(lambda x: x + 2, -2.2, 2.9, K, TH); C.s((2, 0), (2, 4), GR, 1.4, '5 4').s((0, 4), (2, 4), GR, 1.4, '5 4'); F.c(*C.p(2, 4), 6, 'figbg', K, 2.2); C.t(2, 0, '2', 0, 18, z=13); F.t(C.p(0, 4)[0] - 9, C.p(0, 4)[1] + 5, '4', a='e', z=13); C.n(2, 4, 1, 22, 8); F.a(*C.p(1.05, 3.55), *C.p(1.62, 4.12), K, 1.8, s=8) if 0 else None; C.n(.7, 2.7, 2, 14, 10); C.n(0, 4, 3, -36, 0)

@fig('limit-coeff', 196, cap='分母が0に近づくとき、分子はどうなるか。')
def _(F):
    def one(x, a, b, k, s, dark):
        F.r(x, 34, 92, 36, 'body' if dark else 'none', K, 1.8, rx=0); F.l(x - 6, 82, x + 98, 82, K, 2.4); F.r(x, 94, 92, 36, 'none', K, 1.8, rx=0); F.t(x + 46, 57, a, b=True, halo=False); F.t(x + 46, 117, b, b=True); F.num(x + 8, 164, k); F.t(x + 24, 169, s, a='s', z=13)
    one(24, '→ 3', '→ 0', 1, '発散する', 0); one(154, '→ 0', '→ 0', 2, '有限になりうる', 1); F.a(262, 82, 292, 82, GR, 2, s=8); F.num(277, 60, 3); F.t(340, 76, '分子＝0', b=True); F.t(340, 98, 'とおける', z=13)

@fig('limit-sinx', 222, cap='半径1の扇形と、2つの三角形。角は x ラジアン。')
def _(F):
    O, r, a = (96, 186), 200, 38; A = (O[0] + r, O[1]); P = on(*O, r, a); T_ = (A[0], O[1] - r * tan(rad(a))); H = (P[0], O[1])
    F.pg([O, A, P], 'body'); tri(F, O, A, T_, None, 1.8); F.path(f'M{A[0]} {A[1]}A{r} {r} 0 0 0 {P[0]:.1f} {P[1]:.1f}', K, TH); F.l(*A, *P, K, 1.6); F.l(*P, *H, K, 2.4); rt(F, H, P, O); F.arc(*O, 34, 0, a, K, 1.6, lab='$x$', lr=48); F.num(H[0] - 14, 130, 1); mx = on(*O, r + 0, 17); F.num(mx[0] - 0, mx[1], 2); F.num(A[0] + 16, 110, 3); F.t(O[0] - 14, O[1] + 8, 'O').t(150, 204, '1', z=13); F.t(H[0] - 28, 160, 'sin$x$', a='e', z=13) if 0 else None

@fig('limit-e', 212, cap='年に100%増える。1年を n 回に分けて増やす。')
def _(F):
    v = [(1, 2), (2, 2.25), (4, 2.44), (12, 2.61), (365, 2.71)]; y = 172; k = 50; F.l(30, y, 340, y, GR, 1.5, chk=False)
    for i, (n_, h) in enumerate(v): x = 52 + 58 * i; F.r(x, y - h * k, 34, h * k, 'body' if i < 4 else K, K, 1.5, rx=0); F.t(x + 17, y + 18, str(n_), z=13); F.t(x + 17, y - h * k + 18, f'{h:g}', 'paper' if i == 4 else K, z=13, halo=False)
    F.l(36, y - 2.718 * k, 372, y - 2.718 * k, K, 1.4, '5 4', chk=False); F.t(360, y + 18, '回', z=13); F.num(28, 82, 1); F.num(127, 104, 2); F.num(362, 24, 3)

@fig('limit-onesided', 210, cap='y＝|x|/x。0 の右と左で、近づく先が違う。')
def _(F):
    C = Co(F, 190, 104, 54, -3, 3.2, -1.6, 1.7); C.s((0, 1), (2.8, 1), K, TH).s((-2.7, -1), (0, -1), K, TH); F.c(*C.p(0, 1), 6, 'figbg', K, 2.2).c(*C.p(0, -1), 6, 'figbg', K, 2.2); C.t(0, 1, '1', -14, 5, z=13).t(0, -1, '−1', 18, 5, z=13); F.a(300, 34, 224, 34, GR, 2, s=8); F.a(80, 176, 156, 176, GR, 2, s=8); F.num(316, 34, 1); F.num(64, 176, 2); F.num(236, 76, 3) if 0 else F.num(158, 78, 3)

@fig('limit-continuity', 210, cap='つなぎ目 x＝a の3つの値。')
def _(F):
    C = Co(F, 50, 172, 34, -.6, 9.4, -.4, 4.4); f, g_ = (lambda x: .12 * x * x + 1), (lambda x: 4.2 - .32 * x); a = 4; C.f(f, .3, 4, K, TH).f(g_, 4, 8.6, K, TH); C.s((4, 0), (4, f(4)), GR, 1.4, '5 4'); C.d((4, f(4)), r=6); C.t(4, 0, '$a$', 0, 18, z=13); F.a(*C.p(1.9, 2.3), *C.p(3.2, 3.05), GR, 2, s=8); F.a(*C.p(6.4, 3.05), *C.p(4.9, 3.45), GR, 2, s=8); C.n(1.7, 2.3, 1, -10, 0); C.n(6.7, 3.02, 2, 10, 0); C.n(4, f(4), 3, 0, -22)

@fig('limit-ivt', 206, cap='連続なグラフが、下から上へ行く。')
def _(F):
    C = Co(F, 60, 116, 40, -.6, 7.6, -1.9, 2.4); f = lambda x: .09 * (x - 1) * (x - 1.4) * (x - 2.2) * .5 + (x - 3.4) * .45; f = lambda x: -1.3 + .075 * x * x + .18 * sin(1.5 * x); C.f(f, 1, 6.2, K, TH); C.d((1, f(1)), (6.2, f(6.2)), r=5); C.s((1, 0), (1, f(1)), GR, 1.4, '5 4').s((6.2, 0), (6.2, f(6.2)), GR, 1.4, '5 4'); C.t(1, 0, '$a$', 0, -8, z=13).t(6.2, 0, '$b$', 0, 18, z=13); lo, hi = 1, 6.2
    for _i in range(40): m = (lo + hi) / 2; lo, hi = (m, hi) if f(m) < 0 else (lo, m)
    F.c(*C.p(lo, 0), 6, 'figbg', K, 2.4); C.t(lo, 0, '$c$', 4, 20, z=13); C.n(1, f(1), 1, 0, 22); C.n(6.2, f(6.2), 2, 20, 0); C.n(lo, 0, 3, -4, -22)

@fig('x-rt', 124, cap='2つの根号の差。どちらも限りなく大きくなる')
def _(F): F.r(50, 28, 270, 26, 'body', K, 1.8, rx=0).r(50, 70, 236, 26, 'none', K, 1.8, rx=0); F.t(185, 46, '√$n$²＋6$n$', b=True, halo=False).t(168, 88, '√$n$²＋2$n$', b=True); F.dim(286, 83, 320, 83, '？', 18 + 14, 5)

@fig('x-pw', 124, cap='分子と分母にある、3種類の底')
def _(F): [F.r(70 + 92 * i, 90 - h, 60, h, 'body' if i < 2 else K, K, 1.6, rx=0) and F.t(100 + 92 * i, 108, s, b=True) for i, (h, s) in enumerate(((18, '2^{n}'), (38, '3^{n}'), (68, '4^{n}')))]

@fig('x-sn', 176, cap='1辺4の正方形。各辺の中点を結ぶことをくり返す')
def _(F):
    q = [(130, 18), (270, 18), (270, 158), (130, 158)]
    for i in range(5): F.pg(q, ('none', 'body', 'none', 'body', 'none')[i] if i % 2 == 0 else 'body', K, 1.8) if i % 2 else F.pg(q, 'figbg', K, 1.8); q = [mix(q[j], q[(j + 1) % 4], .5) for j in range(4)]
    F.t(200, 172, '', z=13) if 0 else F.t(116, 93, '4', b=True)

@fig('x-ts', 118, cap='部分分数に分けると、2つ先の項と消し合う')
def _(F): cells(F, 58, 34, 56, 38, ['1', '1/2', '1/3', '1/4', '1/5'], (0, 1), 15); F.path('M86 76 Q142 108 198 76', K, 1.6).path('M142 76 Q198 108 254 76', K, 1.6)

@fig('x-ab', 176, cap='f(x)÷(x²−1) のグラフ。分かっているのは2か所だけ')
def _(F):
    C = Co(F, 60, 150, 30, -.6, 9.6, -.5, 4.4); C.s((0, 2), (9.4, 2), GR, 1.6, '5 4'); C.f(lambda x: 2 + 2 / (x + 1), .1, 9, K, 2.6); F.c(*C.p(1, 3), 6, 'figbg', K, 2.2); C.s((1, 0), (1, 2.78), GR, 1.4, '5 4'); C.t(1, 0, '1', 0, 18, z=13).t(1, 3, '3', 6, -12, z=13); C.t(0, 2, '2', -9, 5, a='e', z=13)

@fig('x-tr', 176, cap='半径1の円に内接する正 n 角形。図は n＝8')
def _(F): F.c(200, 88, 74, 'none', GR, 1.8); q = [on(200, 88, 74, 45 * i) for i in range(8)]; F.pg(q, 'body', K, 2); F.pg([(200, 88), q[0], q[1]], 'figbg', K, 1.8); F.t(262, 118, '1', z=13) if 0 else F.t(236, 102, '1', z=13)

@fig('x-ct', 176, cap='x＝1 で、放物線と直線をつなぐ')
def _(F):
    C = Co(F, 110, 150, 40, -1.4, 4.6, -.4, 3.4); C.f(lambda x: x * x + 1, -1, 1, K, TH); C.f(lambda x: .5 * x + 1.5, 1, 4.2, GR, TH, dash='7 5'); C.s((1, 0), (1, 2), GR, 1.4, '5 4'); C.t(1, 0, '1', 0, 18, z=13); C.d((1, 2)); C.t(3.2, 3.1, '？', 0, -8, b=True)

@fig('x-iv', 130, cap='整数を入れたときの、f(x) の符号を調べる')
def _(F):
    N_ = Num(F, 78, 120, 66, -1.4, 3.7, (-1, 0, 1, 2, 3)); [F.t(N_.x(v), 56, '？', b=True, z=17) for v in (-1, 0, 1, 2, 3)]
