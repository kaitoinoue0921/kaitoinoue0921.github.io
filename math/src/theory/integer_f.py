"""「整数の性質」の図"""
from geo import *
from data_f import cells

@fig('integer-divisor', 208, cap='72＝2³×3² の約数を、表に並べる。')
def _(F):
    x, y, w, h = 108, 56, 58, 38
    for i in range(4): F.t(x + i * w + w / 2, y - 10, ('1', '2', '2²', '2³')[i], b=True)
    for j in range(3): F.t(x - 20, y + j * h + 24, ('1', '3', '3²')[j], b=True); cells(F, x, y + j * h, w, h, [str(2**i * 3**j) for i in range(4)], (2,) if j == 1 else ())
    F.num(x + 2 * w, 22, 1); F.num(x - 56, y + 1.5 * h, 2); F.num(x + 2.5 * w + 22, y + 1.5 * h, 3) if 0 else F.num(x + 4 * w + 22, y + 1.5 * h, 3)

@fig('integer-gcd-lcm', 200, cap='12＝6×2、18＝6×3。重なりが最大公約数。')
def _(F):
    F.el(160, 96, 104, 66, 'none', K, 2.2); F.el(240, 96, 104, 66, 'none', K, 2.2); F.t(200, 88, '6', b=True, z=20); F.num(200, 112, 1); F.t(98, 88, '2', b=True, z=20); F.t(302, 88, '3', b=True, z=20); F.num(98, 112, 2); F.num(302, 112, 2) if 0 else None; F.t(84, 24, '12', b=True); F.t(316, 24, '18', b=True); F.dim(56, 176, 344, 176, '', 0, 0); F.num(200, 176, 3)

@fig('integer-euclid', 206, cap='縦12、横30の長方形を、正方形で埋める。')
def _(F):
    x, y, k = 44, 40, 10; F.r(x, y, 120, 120, 'none', K, 2, rx=0).r(x + 120, y, 120, 120, 'none', K, 2, rx=0).r(x + 240, y, 60, 60, 'body', K, 2, rx=0).r(x + 240, y + 60, 60, 60, 'body', K, 2, rx=0); F.t(x - 14, y + 65, '12', b=True); F.t(x + 60, y + 30, '12×12', z=13).t(x + 180, y + 30, '12×12', z=13); F.num(x + 120, y + 60, 1); F.dim(x + 240, y - 12, x + 300, y - 12, '6', 0, -7); F.num(x + 326, y - 12, 2); F.num(x + 270, y + 60, 3); F.dim(x, y + 134, x + 300, y + 134, '30', 0, 20)

@fig('integer-gcd-trick', 180, cap='2n＋1 と、n＋3 を2本。長さの差を見る。')
def _(F):
    F.r(40, 40, 230, 32, 'none', K, 2, rx=0); F.t(155, 61, '2$n$＋1', b=True); F.num(290, 56, 1); F.r(40, 90, 150, 32, 'none', K, 2, rx=0).r(190, 90, 150, 32, 'none', K, 2, rx=0); F.t(115, 111, '$n$＋3', b=True).t(240, 111, '$n$＋3', b=True); F.num(360, 106, 2); F.d(270, 72, 270, 138); F.d(340, 122, 340, 138); F.dim(270, 142, 340, 142, '5', 8, 20); F.num(294, 158, 3) if 0 else F.num(288, 159, 3)

@fig('integer-factorial', 196, cap='30! の中の、5の倍数。積み木1つが、素因数の5が1個。')
def _(F):
    for i, v in enumerate((5, 10, 15, 20, 25, 30)): x = 44 + i * 50; F.r(x, 108, 34, 28, 'body', K, 1.8, rx=0); F.t(x + 17, 127, '5', halo=False, b=True); F.t(x + 17, 156, str(v), z=13)
    F.r(244, 76, 34, 28, 'body', K, 1.8, rx=0); F.t(261, 95, '5', halo=False, b=True); F.num(366, 122, 1); F.t(200, 182, '30÷5＝6', z=13); F.num(300, 90, 2); F.t(316, 95, '30÷25', a='s', z=13); F.num(80, 46, 3); F.t(98, 51, '合わせて 6＋1＝7個', a='s', b=True)

@fig('integer-remainder', 214, cap='整数を、3つずつ折り返して並べる。')
def _(F):
    for j in range(4): cells(F, 110, 48 + 32 * j, 64, 32, [str(3 * j + i) for i in range(3)], (0,))
    for i, s in enumerate(('3$k$', '3$k$＋1', '3$k$＋2')): F.t(142 + 64 * i, 198, s, b=True); F.num(142 + 64 * i, 28, i + 1)

@fig('integer-congruence', 222, cap='3を掛けていったときの、一の位。')
def _(F):
    P = [(200, 40), (290, 112), (200, 184), (110, 112)]; V = ('3', '9', '7', '1')
    for i in range(4):
        p, q = P[i], P[(i + 1) % 4]; L = dist(p, q); a, b = mix(p, q, 26 / L), mix(p, q, 1 - 27 / L); F.a(*a, *b, K, 1.8, s=8)
        F.c(*p, 20, 'body' if i == 3 else 'none', K, 2); F.t(p[0], p[1] + 6, V[i], b=True, z=18, halo=False)
    F.t(264, 68, '×3', a='s', z=13); F.num(300, 62, 1) if 0 else F.num(304, 63, 1); F.num(72, 112, 2); F.t(200, 117, '4回で1周', z=13); F.num(330, 112, 3)

@fig('integer-fermat', 204, cap='1〜4 を2倍して、5で割った余りに直す。')
def _(F):
    X = lambda i: 92 + i * 66; M = (2, 4, 1, 3)
    for i in range(4): F.c(X(i), 46, 17, 'none', K, 2); F.t(X(i), 52, str(i + 1), b=True, z=16); F.c(X(i), 138, 17, 'body', K, 2); F.t(X(i), 144, str(i + 1), b=True, z=16, halo=False); p, q = (X(i), 46), (X(M[i] - 1), 138); L = dist(p, q); F.a(*mix(p, q, 20 / L), *mix(p, q, 1 - 21 / L), K, 1.6, s=7)
    F.num(330, 92, 1); F.t(346, 97, '×2', a='s'); F.num(330, 138, 2); F.num(118, 184, 3); F.t(136, 189, '全部掛けた値は、上と下で同じ余り', a='s', z=13)

@fig('integer-diophantine', 232, cap='直線 2x＋3y＝12 の上の、座標が整数の点。')
def _(F):
    C = Co(F, 90, 184, 30, -1.6, 9, -1, 5.6); C.s((-1.2, 4.8), (7.2, -.8), K, 1.8); C.d((0, 4), (3, 2), (6, 0), r=5); C.s((0, 4), (3, 4), GR, 1.6, '5 4').s((3, 4), (3, 2), GR, 1.6, '5 4').s((3, 2), (6, 2), GR, 1.6, '5 4').s((6, 2), (6, 0), GR, 1.6, '5 4'); C.n(0, 4, 1, -20, 4); C.n(1.5, 4, 2, 0, -14); C.t(1.5, 4, '右へ3', 38, -9, z=13); C.n(3, 3, 3, 16, 0); C.t(3, 3, '下へ2', 48, 5, z=13); C.t(6, 0, '6', 0, 20, z=13)

@fig('integer-product-form', 216, cap='縦 y＋a、横 x＋b の長方形から考える。')
def _(F):
    x, y, X, B, Y, A = 104, 36, 128, 60, 92, 44; F.r(x, y, X, Y, 'body', K, 2, rx=0).r(x + X, y, B, Y, 'none', K, 2, rx=0).r(x, y + Y, X, A, 'none', K, 2, rx=0).r(x + X, y + Y, B, A, 'none', GR, 1.8, rx=0, dash='5 4'); F.t(x + X / 2, y - 8, '$x$').t(x + X + B / 2, y - 8, '$b$').t(x - 13, y + Y / 2 + 5, '$y$').t(x - 13, y + Y + A / 2 + 5, '$a$'); F.t(x + X / 2 + 14, y + Y / 2 + 5, '$xy$', b=True, halo=False); F.num(x + X / 2 - 14, y + Y / 2, 1); F.t(x + X + B / 2, y + Y / 2 + 22, '$by$', b=True); F.num(x + X + B / 2, y + Y / 2 - 10, 2); F.t(x + X / 2, y + Y + A / 2 + 5, '$ax$', b=True); F.t(x + X + B / 2 + 13, y + Y + A / 2 + 5, '$ab$', b=True); F.num(x + X + B / 2 - 13, y + Y + A / 2, 3)

@fig('integer-bound', 176, cap='1を、3つに分ける。左がいちばん大きい。')
def _(F):
    x, w = 40, 318; a, b = .44 * w, .32 * w; F.r(x, 46, a, 38, 'body', K, 2, rx=0).r(x + a, 46, b, 38, 'none', K, 2, rx=0).r(x + a + b, 46, w - a - b, 38, 'none', K, 2, rx=0)
    for c, s in ((a / 2, '$x$'), (a + b / 2, '$y$'), ((a + b + w) / 2, '$z$')): F.t(x + c, 70, '1/' + s, b=True, halo=False)
    F.dim(x, 30, x + w, 30, '', 0, 0); F.num(x + w / 2, 30, 1); F.r(x, 104, w, 26, 'none', GR, 1.6, rx=0); F.l(x + w / 3, 104, x + w / 3, 130, GR, 1.6, chk=False).l(x + 2 * w / 3, 104, x + 2 * w / 3, 130, GR, 1.6, chk=False); F.t(x + w / 6, 122, '1/3', z=13); F.t(x + w / 2, 122, '1/3', z=13); F.t(x + 5 * w / 6, 122, '1/3', z=13); F.d(x + a, 84, x + a, 96); F.num(x + a + 16, 95, 2); F.num(96, 154, 3); F.t(114, 159, '1/$x$ は 1/3 以上', a='s', b=True)

@fig('integer-base', 200, cap='13 を2進法で表す。左は位の重み、右は割り算。')
def _(F):
    for i, (w, d) in enumerate(((8, 1), (4, 1), (2, 0), (1, 1))): x = 28 + 44 * i; F.r(x, 64, 40, 40, 'body' if d else 'none', K, 1.8, rx=0); F.t(x + 20, 90, str(d), b=True, z=18, halo=False); F.t(x + 20, 54, str(w), z=13)
    F.num(116, 28, 1); F.num(56, 134, 2); F.t(74, 139, '8＋4＋1＝13', a='s', b=True)
    for j, (q, r) in enumerate(((13, None), (6, 1), (3, 0), (1, 1), (0, 1))):
        F.t(270, 44 + 28 * j, str(q), a='e', b=True)
        if r is not None: F.t(330, 44 + 28 * j, str(r), b=True); F.t(286, 44 + 28 * j, '余り', a='s', z=13)
        if j < 4: F.t(236, 44 + 28 * j, '2 )', a='e', z=13)
    F.a(352, 158, 352, 62, K, 2, s=8); F.num(352, 178, 3)

@fig('x-dv', 126, cap='72 の約数は、2と3を何個使うかで決まる')
def _(F): F.t(200, 60, '72 ＝ 2³ × 3²', b=True, z=22); F.t(164, 92, '0〜3個', z=13); F.t(262, 92, '0〜2個', z=13)

@fig('x-gl', 150, cap='和が 60、最小公倍数が 72')
def _(F):
    F.r(40, 34, 128, 34, 'body', K, 2, rx=0).r(168, 34, 192, 34, 'none', K, 2, rx=0); F.t(104, 56, '$a$', b=True, halo=False).t(264, 56, '$b$', b=True); F.dim(40, 88, 360, 88, '60', 0, 22)

@fig('x-rm', 190, cap='3辺がどれも整数の、直角三角形')
def _(F):
    A, B, C_ = (110, 150), (300, 150), (300, 34); tri(F, A, B, C_, 'body'); rt(F, B, A, C_); F.t(205, 170, '$a$', b=True).t(316, 97, '$b$', b=True).t(192, 84, '$c$', b=True)

@fig('x-pw', 130, cap='7を掛けていったときの、下2桁')
def _(F):
    for i, s in enumerate(('07', '49', '43', '？')): F.c(70 + i * 84, 60, 23, 'body' if i == 3 else 'none', K, 2); F.t(70 + i * 84, 66, s, b=True, z=17, halo=False); (i < 3) and F.a(97 + i * 84, 60, 126 + i * 84, 60, K, 1.8, s=8)
    for i in range(4): F.t(70 + i * 84, 104, ('7', '7²', '7³', '7⁴')[i], GR, z=13)

@fig('x-cr', 156, cap='7ずつ進む列と、11ずつ進む列。重なる数を探す')
def _(F):
    X = lambda v: 28 + v * 11; F.a(X(0), 50, X(31), 50, GR, 1.5, s=7); F.a(X(0), 106, X(31), 106, GR, 1.5, s=7)
    for v in (3, 10, 17, 24): F.dot(X(v), 50, r=5); F.t(X(v), 34, str(v), z=13)
    for v in (5, 16, 27): F.dot(X(v), 106, r=5); F.t(X(v), 90, str(v), z=13)

@fig('x-pf', 126, cap='2つの分数の和が 1/6')
def _(F):
    F.r(60, 40, 170, 36, 'body', K, 2, rx=0).r(230, 40, 110, 36, 'none', K, 2, rx=0); F.t(145, 63, '1/$x$', b=True, halo=False).t(285, 63, '1/$y$', b=True); F.dim(60, 92, 340, 92, '1/6', 0, 20)

@fig('x-bd', 176, cap='x²、xy、y² の3枚。x が小さいほう')
def _(F):
    k = 30; F.r(50, 40 + 30, 60, 60, 'body', K, 2, rx=0).r(140, 40, 60, 90, 'none', K, 2, rx=0).r(230, 40, 90, 90, 'none', K, 2, rx=0); F.t(80, 105, '$x$²', b=True, halo=False).t(170, 90, '$xy$', b=True).t(275, 90, '$y$²', b=True); F.t(125, 105, '＋').t(215, 90, '＋'); F.t(350, 90, '＝19', b=True)

@fig('x-bs', 130, cap='5進法と7進法で、数字の並びが逆になる')
def _(F):
    cells(F, 46, 38, 40, 40, ('$a$', '$b$', '$c$'), (), 17); cells(F, 226, 38, 40, 40, ('$c$', '$b$', '$a$'), (), 17); F.t(196, 63, '＝', z=18); F.t(106, 104, '5進法', z=13).t(286, 104, '7進法', z=13)
