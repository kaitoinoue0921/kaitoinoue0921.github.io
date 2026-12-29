"""「数と式」の図"""
from geo import *

@fig('numexp-expand', 226, cap='縦 x＋a、横 x＋b の長方形を4つに分ける。')
def _(F):
    x, y, s, a, b = 90, 36, 104, 50, 74; F.r(x, y, s, s, 'body', None, rx=0); F.r(x, y, s + b, s + a, 'none', K, 2.4, rx=0); F.l(x + s, y, x + s, y + s + a, K, 1.6); F.l(x, y + s, x + s + b, y + s, K, 1.6)
    F.t(x + s / 2, y - 8, '$x$').t(x + s + b / 2, y - 8, '$b$').t(x - 12, y + s / 2 + 5, '$x$').t(x - 12, y + s + a / 2 + 5, '$a$'); F.t(x + s / 2 + 14, y + s / 2 + 5, '$x$²', b=True, halo=False); F.num(x + s / 2 - 12, y + s / 2, 1)
    F.t(x + s + b / 2, y + s / 2 + 26, '$bx$', b=True); F.num(x + s + b / 2, y + s / 2 - 8, 2); F.t(x + s / 2, y + s + a / 2 + 5, '$ax$', b=True); F.t(x + s + b / 2 + 13, y + s + a / 2 + 5, '$ab$', b=True); F.num(x + s + b / 2 - 12, y + s + a / 2, 3)

@fig('numexp-factor', 206, cap='6x²＋x−2 を分ける。斜めに掛けた2つを足す。')
def _(F):
    X = (90, 180, 290); Y = (62, 112)
    for i, (p, q, r) in enumerate((('2', '−1', '−3'), ('3', '2', '4'))): F.t(X[0], Y[i] + 6, p, b=True, z=18); F.t(X[1], Y[i] + 6, q, b=True, z=18); F.t(X[2], Y[i] + 6, r, z=18)
    seg(F, (104, 64), (164, 108), w=2); seg(F, (104, 108), (164, 64), w=2); F.a(200, 62, 268, 62, GR, 1.5, s=7); F.a(200, 112, 268, 112, GR, 1.5, s=7); F.l(60, 134, 326, 134, K, 1.8)
    F.t(X[0], 160, '6', b=True, z=18); F.t(X[1], 160, '−2', b=True, z=18); F.t(X[2], 160, '1', b=True, z=18); F.num(90, 28, 1); F.num(180, 28, 2); F.num(290, 28, 3); F.t(90, 186, '$x$² の係数', GR, z=13); F.t(180, 186, '定数項', GR, z=13); F.t(290, 186, '$x$ の係数', GR, z=13)

@fig('numexp-factor-lowest', 200, cap='x²＋xy−3x−2y＋2 を、y のある項とない項に分ける。')
def _(F):
    F.t(200, 34, '$x$² ＋ $xy$ − 3$x$ − 2$y$ ＋ 2', z=18, b=True); F.num(62, 28, 1)
    F.r(56, 62, 118, 40, 'none', K, 2, rx=0); F.t(115, 88, '$xy$ − 2$y$', z=17); F.r(206, 62, 140, 40, 'none', K, 2, rx=0); F.t(276, 88, '$x$² − 3$x$ ＋ 2', z=17); F.num(190, 82, 2)
    F.a(115, 106, 115, 128, GR, 1.5, s=7); F.a(276, 106, 276, 128, GR, 1.5, s=7); F.t(115, 150, '$y$（$x$−2）', z=17, b=True); F.t(276, 150, '（$x$−1）（$x$−2）', z=17, b=True); F.num(190, 178, 3); F.t(206, 183, '$x$−2 が共通', a='s')

@fig('numexp-symmetric', 236, cap='縦 a、横 b の長方形4枚を、風車の形に並べる。')
def _(F):
    x, y, a, b = 96, 22, 126, 66; s = a + b
    for r in ((x, y, a, b), (x + a, y, b, a), (x + b, y + a, a, b), (x, y + b, b, a)): F.r(*r, 'none', K, 2, rx=0)
    F.r(x + b, y + b, a - b, a - b, 'body', K, 2, rx=0); F.t(x + a / 2, y + b / 2 + 5, '$ab$').t(x + b / 2, y + b + a / 2 + 5, '$ab$').t(x + b + a / 2, y + a + b / 2 + 5, '$ab$'); F.num(x + a + b / 2, y + a / 2 + 0, 2); F.num(x + s / 2, y + s / 2, 3); F.num(x + s + 26, y + s / 2, 1); F.t(x + s + 42, y + s / 2 + 5, '1辺 $a$＋$b$', a='s', z=13)

@fig('numexp-abc', 178, cap='x³＋y³＋3xy−1 を、3文字の公式の形に合わせる。')
def _(F):
    for i, (p, q, r) in enumerate((('$a$³', '$x$³', 70), ('$b$³', '$y$³', 134), ('$c$³', '（−1）³', 208), ('−3$abc$', '3$xy$', 310))):
        F.t(r, 46, p, z=18, b=True); F.a(r, 58, r, 92, GR, 1.5, s=7); F.t(r, 116, q, z=18, b=True)
    F.t(102, 46, '＋', z=16).t(168, 46, '＋', z=16).t(102, 116, '＋', z=16).t(160, 116, '＋', z=16).t(262, 116, '＋', z=16); F.num(30, 40, 1); F.num(208, 150, 2); F.t(224, 155, '$c$＝−1', a='s'); F.num(336, 76, 3)

@fig('numexp-rational', 220, cap='面積 a の正方形から、面積 b の正方形を切り取って並べかえる。')
def _(F):
    a, b, x, y = 132, 74, 36, 36; c = a - b
    F.pg([(x, y), (x + a, y), (x + a, y + c), (x + b, y + c), (x + b, y + a), (x, y + a)] if 0 else [(x + b, y + b), (x + b, y), (x + a, y), (x + a, y + a), (x, y + a), (x, y + b)], 'body', K, 2.2); F.r(x, y, b, b, 'none', GR, 1.5, rx=0, dash='5 4'); F.d(x + b, y + b, x + a, y + b); F.t(x + b / 2, y + b / 2 + 24, '$b$'); F.num(x + b / 2, y + b / 2 - 4, 2); F.num(x + a / 2, y + a + 20, 1); F.t(x + a / 2 + 16, y + a + 25, '1辺 √$a$', a='s', z=13)
    F.a(184, 108, 212, 108, GR, 1.8, s=8); X, Y = 230, 66; H = c * .62; W = (a + b) * .62; F.r(X, Y + 14, W, H, 'body', K, 2.2, rx=0); F.d(X + a * .62, Y + 14, X + a * .62, Y + 14 + H); F.t(X + W / 2, Y + 4, '√$a$＋√$b$', b=True); F.t(X + W + 7, Y + 14 + H / 2 + 5, '√$a$−√$b$', a='s', z=13) if 0 else F.t(X + W / 2, Y + H + 36, '高さ √$a$−√$b$', z=13); F.num(X + W / 2, Y + H + 64, 3)

@fig('numexp-sqrt-abs', 226, cap='y＝√(x²) のグラフ。負の側で折れ曲がる。')
def _(F):
    C = Co(F, 200, 176, 36, -4.4, 4.6, -1, 4.3); C.f(lambda x: abs(x), -3.7, 3.7, w=TH, n=2); C.g(3, 3, '3', ''); C.g(-3, 3, '−3', ''); C.d((3, 3), (-3, 3)); C.n(3, 3, 1, 20, 6); C.n(-3, 3, 2, -20, 6); C.n(0, 3, 3, 18, -10); C.t(3.2, 2, '$y$＝$x$', 22, 0, a='s') if 0 else F.t(330, 130, '$y$＝$x$', a='s'); F.t(68, 130, '$y$＝−$x$', a='e')

@fig('numexp-intdec', 168, cap='√7 を、2と3の間に置く。')
def _(F):
    N_ = Num(F, 104, 40, 92, -.2, 3.7, (0, 1, 2, 3)); v = sqrt(7); N_.seg(0, 2).seg(2, v, 5, GR); N_.dot(2).dot(3, r=4).dot(v, True); F.t(N_.x(v), 88, '√7', b=True); N_.span(0, 2, 44, '整数部分', b=True); N_.span(2, v, 44, '小数部分', b=True) if 0 else F.t(N_.x(v) - 30, 146, '√7−2', b=True); F.num(N_.x(3) + 24, 82, 1); F.num(N_.x(1), 80, 2); F.num(N_.x(v) - 66, 141, 3)

@fig('numexp-double-root', 236, cap='1辺が √a＋√b の正方形を、4つに分ける。')
def _(F):
    x, y, a, b = 44, 26, 112, 72; s = a + b; F.r(x, y, a, a, 'body', None, rx=0).r(x + a, y + a, b, b, 'body', None, rx=0); F.r(x, y, s, s, 'none', K, 2.4, rx=0); F.l(x + a, y, x + a, y + s, K, 1.6); F.l(x, y + a, x + s, y + a, K, 1.6)
    F.t(x + a / 2, y + a / 2 + 5, '$a$', b=True, halo=False).t(x + a + b / 2, y + a + b / 2 + 5, '$b$', b=True, halo=False); F.t(x + a + b / 2, y + a / 2 + 5, '√$ab$').t(x + a / 2, y + a + b / 2 + 5, '√$ab$'); F.t(x + a / 2, y - 8, '√$a$', GR).t(x + a + b / 2, y - 8, '√$b$', GR)
    for k, yy, t, u in ((1, 60, '灰色の2枚', '$a$＋$b$'), (2, 118, '白の2枚', '2√$ab$'), (3, 176, '1辺', '√$a$＋√$b$')): F.num(254, yy, k); F.t(270, yy + 5, t, a='s', b=True); F.t(270, yy + 26, u, a='s')

@fig('numexp-abs-eq', 200, cap='−2 までの距離と、1 までの距離の和を見る。')
def _(F):
    N_ = Num(F, 96, 200, 42, -4.2, 4.4, (-3, -2, -1, 0, 1, 2)); N_.dot(-2).dot(1).dot(2, True).dot(-3, True); N_.span(-2, 1, 24, '3', b=True); F.num(N_.x(-.5) + 24, 60, 1)
    y = 144; F.a(N_.x(2), y, N_.x(1) + 1, y, K, 1.8, s=6); F.a(N_.x(2), y + 20, N_.x(-2) + 1, y + 20, K, 1.8, s=6); F.t(N_.x(1.5), y - 6, '1', z=13); F.t(N_.x(0), y + 38, '4', z=13); F.num(N_.x(2) + 20, y + 10, 2); F.num(N_.x(-3), 70, 3)

@fig('numexp-ineq1', 158, cap='2＜x＜a に入る整数が、ちょうど3個。')
def _(F):
    N_ = Num(F, 96, 20, 48, .8, 7.4, (1, 2, 3, 4, 5, 6, 7)); a = 5.6; N_.span(2, a, 26); N_.dot(3).dot(4).dot(5); N_.dot(2, True).dot(6, True, r=4); F.c(N_.x(a), 70, 5, 'figbg', K, 2).c(N_.x(2), 70, 5, 'figbg', K, 2); F.t(N_.x(a), 56, '$a$', b=True); F.num(N_.x(2) - 22, 66, 1); F.num(N_.x(4), 46, 2); F.num(N_.x(6) + 16, 60, 3)

@fig('numexp-set', 216, cap='全体を、4つの場所に分けて数える。')
def _(F):
    F.r(40, 20, 320, 180, 'none', K, 2, rx=0); F.c(160, 112, 66, 'none', K, 2).c(238, 112, 66, 'none', K, 2); h = sqrt(66**2 - 39**2); F.path(f'M199 {112-h:.1f}A66 66 0 0 1 199 {112+h:.1f}A66 66 0 0 1 199 {112-h:.1f}Z', K, 2, fill='body'); F.t(110, 48, '$A$', b=True); F.t(288, 48, '$B$', b=True); F.num(199, 112, 1); F.num(128, 112, 2); F.num(326, 178, 3); F.num(270, 112, 2) if 0 else None

@fig('numexp-condition', 212, cap='P は条件 p を満たすものの集まり、Q は条件 q の集まり。')
def _(F):
    F.el(200, 106, 150, 88, 'none', K, 2.2); F.el(158, 116, 78, 50, 'body', K, 2.2); F.t(98, 88, '$P$', b=True) if 0 else F.t(158, 88, '$P$', b=True, halo=False); F.t(268, 60, '$Q$', b=True); F.dot(150, 124); F.num(172, 122, 1); F.dot(290, 122); F.num(312, 120, 2); F.num(48, 40, 3)

@fig('numexp-contrapositive', 216, cap='P が Q の中に入っている図を、外側から見る。')
def _(F):
    F.r(30, 16, 340, 186, 'body', K, 2, rx=0); F.el(200, 109, 128, 76, 'figbg', K, 2.2); F.el(168, 116, 66, 42, 'none', K, 2.2); F.t(168, 94, '$P$', b=True); F.t(262, 74, '$Q$', b=True); F.dot(156, 126); F.num(178, 124, 1); F.dot(56, 178); F.num(80, 178, 2); F.num(340, 40, 3)

@fig('x-fac2', 150, cap='x² の係数、x の係数、残りに分けて書く')
def _(F):
    for i, (p, q) in enumerate((('$x$²', '2'), ('$x$', '$y$＋7'), ('残り', '−$y$²−2$y$＋3'))): x = 40 + i * 106; F.r(x, 30, 106, 34, 'body', K, 1.8, rx=0); F.r(x, 64, 106, 48, 'none', K, 1.8, rx=0); F.t(x + 53, 52, p, halo=False); F.t(x + 53, 94, q, b=True)

@fig('x-sym', 156, cap='2つの分数。分母と分子が入れかわっている')
def _(F):
    for x, n_, u, d in ((60, '$x$ ＝', '√5＋√3', '√5−√3'), (240, '$y$ ＝', '√5−√3', '√5＋√3')): F.t(x, 84, n_, z=18); F.t(x + 70, 66, u, z=17, b=True); F.l(x + 34, 78, x + 108, 78, K, 1.8, chk=False); F.t(x + 70, 100, d, z=17, b=True)

@fig('x-abs2', 130, cap='−1 と 2 からの距離の和')
def _(F):
    N_ = Num(F, 76, 170, 42, -3.4, 4.6, (-3, -2, -1, 0, 1, 2, 3)); N_.dot(-1).dot(2)

@fig('x-dec', 130, cap='√7 は、2と3の間にある')
def _(F):
    N_ = Num(F, 76, 40, 92, -.2, 3.7, (0, 1, 2, 3)); N_.dot(sqrt(7), True); F.t(N_.x(sqrt(7)), 58, '√7', b=True)

@fig('x-cnt', 130, cap='いちばん大きい整数が5になるようにする')
def _(F):
    N_ = Num(F, 76, 10, 48, .8, 7.6, (1, 2, 3, 4, 5, 6, 7)); N_.dot(5)

@fig('x-club', 150, cap='全体40人。英語25人、数学22人')
def _(F):
    k = 7.6; F.r(48, 30, 40 * k, 92, 'none', GR, 1.6, rx=0); F.r(48, 44, 25 * k, 26, 'body', K, 1.8, rx=0); F.t(48 + 12.5 * k, 62, '英語 25', halo=False); F.r(48 + 8 * k, 82, 22 * k, 26, 'body', K, 1.8, rx=0); F.t(48 + 19 * k, 100, '数学 22', halo=False); F.t(200, 142, '40', z=13)

@fig('x-ran', 150, cap='q：−2≦x≦5。p は 1 を中心に左右へ広がる')
def _(F):
    N_ = Num(F, 96, 158, 36, -3.6, 6.2, (-2, 0, 1, 5)); N_.span(-2, 5, 26, 'q', b=True); N_.dot(1); F.a(N_.x(1) + 8, 126, N_.x(1) + 64, 126, K, 1.8, s=7); F.a(N_.x(1) - 8, 126, N_.x(1) - 64, 126, K, 1.8, s=7); F.t(N_.x(1) + 76, 131, '$a$', a='s'); F.t(N_.x(1) - 76, 131, '$a$', a='e')

@fig('x-irr', 130, cap='有理数の部分と、√3 の部分に分ける')
def _(F):
    F.r(40, 34, 130, 50, 'body', K, 1.8, rx=0); F.r(200, 34, 130, 50, 'none', K, 1.8, rx=0); F.t(105, 65, '有理数', halo=False); F.t(265, 65, '有理数 × √3'); F.t(185, 65, '＋', z=16); F.t(350, 65, '＝ 0', a='s') if 0 else F.t(360, 65, '＝0', z=16)
