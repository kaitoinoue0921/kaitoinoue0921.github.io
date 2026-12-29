"""「統計的な推測」の図"""
from geo import *
from data_f import cells
def bars(F, x0, y0, w, k, ps, labs=None, gap=8, dark=()):
    """棒グラフ。w は1本の間隔、k は確率1あたりの高さ"""
    for i, p in enumerate(ps):
        F.r(x0 + i * w + gap / 2, y0 - p * k, w - gap, max(p * k, 1.2), K if i in dark else 'body', K, 1.5, rx=0)
        if labs: F.t(x0 + i * w + w / 2, y0 + 18, labs[i], z=13)
    F.l(x0 - 6, y0, x0 + len(ps) * w + 6, y0, GR, 1.5, chk=False)
g = lambda z: exp(-z * z / 2)
def bell(F, cx, y0, s, h, a=-3.2, b=3.2, c=K, w=2.4, dash=None): F.pl([(cx + s * z, y0 - h * g(z)) for z in [a + (b - a) * i / 70 for i in range(71)]], c, w, dash, chk=False)
def area(F, cx, y0, s, h, a, b, fill='body'): F.pg([(cx + s * a, y0)] + [(cx + s * z, y0 - h * g(z)) for z in [a + (b - a) * i / 30 for i in range(31)]] + [(cx + s * b, y0)], fill)

@fig('stat-rv', 214, cap='硬貨を3枚投げたとき、表の枚数 X の確率。')
def _(F):
    bars(F, 88, 150, 56, 250, (1/8, 3/8, 3/8, 1/8), '0123', 16); F.num(60, 164, 1)
    for i, s in enumerate(('1/8', '3/8', '3/8', '1/8')): F.t(116 + 56 * i, 150 - (31, 94, 94, 31)[i] - 7, s, z=13)
    F.num(330, 100, 2); F.t(346, 105, '高さの', a='s', z=13); F.t(346, 124, '合計 1', a='s', z=13); X = 200; F.pg([(X, 172), (X - 8, 187), (X + 8, 187)], K); F.num(224, 182, 3); F.t(240, 187, '$E$（$X$）＝1.5', a='s', b=True, z=13)

@fig('stat-var', 206, cap='期待値が同じ2つの分布。')
def _(F):
    bars(F, 30, 150, 30, 160, (0, .25, .5, .25, 0), '01234', 8); bars(F, 220, 150, 30, 160, (.25, 0, .5, 0, .25), '01234', 8); F.d(105, 40, 105, 150); F.d(295, 40, 295, 150); F.num(105, 28, 1); F.num(295, 28, 1) if 0 else F.t(295, 33, '2', b=True); F.t(126, 33, '2', b=True); F.num(62, 192, 2); F.t(78, 197, '分散 0.5', a='s', z=13); F.num(252, 192, 3); F.t(268, 197, '分散 2', a='s', z=13)

@fig('stat-linear', 218, cap='X の分布を、ずらす。広げる。')
def _(F):
    for i, (y, xs, s) in enumerate(((62, (0, 1, 2), '$X$'), (128, (2, 3, 4), '$X$＋2'), (194, (0, 3, 6), '3$X$'))):
        N_ = Num(F, y, 96, 38, -.6, 6.9, (), True); F.t(66, y - 8, s, a='e', b=True)
        for v in xs: F.r(N_.x(v) - 9, y - (18, 36, 18)[xs.index(v)], 18, (18, 36, 18)[xs.index(v)], 'body', K, 1.6, rx=0)
        for v in range(7): F.t(N_.x(v), y + 16, str(v), GR, z=13)
        F.num(380, y - 14, i + 1)

@fig('stat-sum', 200, cap='独立なときの標準偏差。直角三角形の辺で考える。')
def _(F):
    A, B, C_ = (90, 160), (258, 160), (258, 34); tri(F, A, B, C_, 'body'); rt(F, B, A, C_); F.num(174, 178, 1); F.t(190, 183, '$σ$（$X$）', a='s', b=True, z=13); F.num(278, 97, 2); F.t(294, 102, '$σ$（$Y$）', a='s', b=True, z=13); F.num(162, 84, 3); F.t(146, 89, '$σ$（$X$＋$Y$）', a='e', b=True, z=13)

@fig('stat-binom', 232, cap='確率 0.4 で起こることを、5回くり返す。')
def _(F):
    for i, s in enumerate('○×○××'): F.r(70 + 42 * i, 16, 36, 32, 'body' if s == '○' else 'none', K, 1.6, rx=0); (F.c(88 + 42 * i, 32, 8, 'none', K, 2) if s == '○' else F.l(81 + 42 * i, 25, 95 + 42 * i, 39, K, 2, chk=False).l(95 + 42 * i, 25, 81 + 42 * i, 39, K, 2, chk=False))
    F.num(46, 32, 1); P = [math.comb(5, k) * .4**k * .6**(5 - k) for k in range(6)]; bars(F, 70, 196, 40, 300, P, '012345', 10); F.num(170, 76, 2); F.num(334, 190, 3) if 0 else F.pg([(170, 218), (163, 229), (177, 229)], K); F.num(330, 176, 3); F.t(346, 181, '平均 2', a='s', z=13)

@fig('stat-continuous', 206, cap='密度関数 f(x)＝x/2（0≦x≦2）。面積が確率。')
def _(F):
    C = Co(F, 90, 164, 104, -.3, 2.6, -.1, 1.3); C.pg([(1, 0), (2, 0), (2, 1), (1, .5)]); C.s((0, 0), (2, 1), K, 2.4).s((2, 0), (2, 1), K, 1.8).s((1, 0), (1, .5), K, 1.6); C.t(1, 0, '1', 0, 19, z=13).t(2, 0, '2', 0, 19, z=13).t(0, 1, '1', -10, 5, z=13); C.s((0, 1), (2, 1), GR, 1.4, '5 4'); C.n(.62, .16, 1); C.n(1.55, .36, 2); X, Y = C.p(4/3, 0); F.pg([(X, Y + 3), (X - 7, Y + 16), (X + 7, Y + 16)], K); F.num(X, Y + 28, 3)

@fig('stat-normal', 220, cap='平均 m、標準偏差 σ の正規分布。下は標準化した目盛り。')
def _(F):
    cx, s, y = 200, 50, 136; area(F, cx, y, s, 100, 0, 1); bell(F, cx, y, s, 100); F.a(24, y, 380, y, GR, 1.5, s=7); F.a(24, 184, 380, 184, GR, 1.5, s=7); F.l(cx, y, cx, y - 100, K, 1.6); F.num(cx, 22, 1); F.l(cx + s, y, cx + s, y - 60.6, K, 1.6); F.num(cx + 25, y - 34, 2)
    for z, u in ((-2, '$m$−2$σ$'), (-1, '$m$−$σ$'), (0, '$m$'), (1, '$m$＋$σ$'), (2, '$m$＋2$σ$')): F.l(cx + s * z, y - 3, cx + s * z, y + 3, GR, 1.4, chk=False); F.t(cx + s * z, y + 18, u, z=13); F.l(cx + s * z, 181, cx + s * z, 187, GR, 1.4, chk=False); F.t(cx + s * z, 203, f'{z}'.replace('-', '−'), z=13)
    F.num(40, 170, 3); F.t(366, 203, '$Z$', z=13)

@fig('stat-binom-normal', 212, cap='硬貨を16回投げたときの表の回数と、正規分布の曲線。')
def _(F):
    P = [math.comb(16, k) / 65536 for k in range(17)]; w = 19; x0 = 38; y = 166
    for i, p in enumerate(P): F.r(x0 + i * w, y - p * 660, w, max(1, p * 660), 'body' if i < 10 else K, GR, 1.1, rx=0)
    bell(F, x0 + 8.5 * w, y, 2 * w, .19947 * 660, -4, 4); F.l(24, y, 372, y, GR, 1.5, chk=False); [F.t(x0 + (k + .5) * w, y + 18, str(k), z=13) for k in (0, 4, 8, 12, 16)]; F.num(x0 + 5.5 * w, y - 30, 1); F.num(x0 + 8.5 * w, 20, 2); F.num(x0 + 12.6 * w, y - 56, 3)

@fig('stat-sample-mean', 208, cap='標本平均の分布。n を1, 4, 16と増やす。')
def _(F):
    y = 170; F.a(20, y, 384, y, GR, 1.5, s=7); bell(F, 200, y, 60, 36, -2.9, 2.9, GR, 2); bell(F, 200, y, 30, 72, -4, 4, K, 2); bell(F, 200, y, 15, 144, -4, 4, K, 3); F.d(200, 18, 200, y); F.t(200, y + 20, '母平均 $m$', b=True, z=13); F.num(94, 136, 1); F.t(78, 141, '$n$＝1', a='e', z=13); F.num(252, 120, 2); F.t(268, 125, '$n$＝4', a='s', z=13); F.num(230, 56, 3); F.t(246, 61, '$n$＝16', a='s', z=13)

@fig('stat-lln', 206, cap='横は標本の大きさ n。縦は標本平均が入りやすい幅。')
def _(F):
    x0, y0, s = 60, 100, 78; X = lambda n: x0 + (n - 1) * 17.5; up = [(X(1 + i * .25), y0 - s / sqrt(1 + i * .25)) for i in range(69)]; dn = [(X(1 + i * .25), y0 + s / sqrt(1 + i * .25)) for i in range(69)]; F.pg(up + dn[::-1], 'body'); F.pl(up, K, 2.2); F.pl(dn, K, 2.2); F.l(x0 - 14, y0, 376, y0, K, 1.6, '5 4'); F.t(34, y0 + 5, '$m$', b=True)
    for n in (1, 4, 16): F.l(X(n), y0 - s / sqrt(n), X(n), y0 + s / sqrt(n), K, 1.8); F.t(X(n), 196, f'$n$＝{n}', z=13)
    F.num(X(1), 62, 1) if 0 else F.num(X(1) + 18, 100, 1); F.num(X(4), 100, 2); F.num(X(16), 100, 3)

@fig('stat-estimate', 226, cap='標本をとるたびに、区間を1つ作る。')
def _(F):
    m = 200; F.l(m, 14, m, 196, K, 2, '5 4'); F.t(m, 214, '母平均 $m$', b=True, z=13)
    for i, (d, ok) in enumerate(((-14, 1), (22, 1), (6, 1), (-28, 1), (58, 0), (12, 1), (-8, 1))): y = 26 + i * 25; F.l(m + d - 46, y, m + d + 46, y, K if ok else GR, 3 if ok else 3); F.dot(m + d, y, K if ok else GR, r=4)
    F.num(m + 118, 26, 1) if 0 else F.num(m - 80, 26, 1); F.dim(m - 14, 40, m + 32, 40, '', 0, 0) if 0 else None; F.num(m + 86, 51, 2); F.num(m + 122, 126, 3); F.t(m + 138, 131, '外れ', a='s', z=13)

@fig('stat-prop', 160, cap='標本比率 R を中心に、左右へ同じ幅をとる。')
def _(F):
    X = lambda v: 24 + v * 350; F.a(10, 100, 392, 100, GR, 1.6, s=7)
    for v in (0, .5, 1): F.l(X(v), 96, X(v), 104, GR, 1.5, chk=False); F.t(X(v), 122, f'{v:g}', z=13)
    F.l(X(.36), 100, X(.6), 100, K, 5, chk=False); F.dot(X(.48), 100, r=6); F.d(X(.48), 60, X(.48), 100); F.t(X(.48), 38, '$R$', b=True); F.num(X(.48) + 18, 33, 1); F.dim(X(.48), 72, X(.6), 72, '', 0, 0); F.num(X(.6) + 16, 72, 2); F.num(X(.36), 142, 3)

@fig('stat-test', 206, cap='仮説が正しいとしたときの、Z の分布。')
def _(F):
    cx, s, y = 200, 52, 150; area(F, cx, y, s, 108, 1.96, 3.2, K); area(F, cx, y, s, 108, -3.2, -1.96, K); bell(F, cx, y, s, 108); F.a(24, y, 384, y, GR, 1.5, s=7); [F.t(cx + s * z, y + 19, u, z=13) for z, u in ((0, '0'), (1.96, '1.96'), (-1.96, '−1.96'))]; F.num(cx, 88, 1); F.num(cx + s * 2.4, 116, 2); F.t(cx + s * 2.4 + 16, 121, '2.5%', a='s', z=13); F.num(cx - s * 2.4, 116, 2) if 0 else F.t(cx - s * 2.4, 121, '2.5%', z=13); X = cx + s * 2.6; F.a(X, 194, X, 156, K, 2, s=8); F.num(X + 18, 184, 3)

@fig('x-gm', 124, cap='1回だけ振り直せるさいころ')
def _(F): cells(F, 74, 40, 42, 42, '123456', (), 18)

@fig('x-mx', 124, cap='4枚から2枚を引き、大きいほうを X とする')
def _(F): [F.r(80 + 64 * i, 28, 46, 62, 'none', K, 1.8, rx=4) and F.t(103 + 64 * i, 66, str(i + 1), b=True, z=20) for i in range(4)]

@fig('x-tr', 126, cap='左は1個の目を3倍、右は3個の目の和')
def _(F):
    F.r(50, 40, 40, 40, 'body', K, 2, rx=5); F.t(70, 66, '$X$', b=True, halo=False); F.t(114, 66, '×3', b=True, z=17); [F.r(196 + 58 * i, 40, 40, 40, 'none', K, 2, rx=5) and F.t(216 + 58 * i, 66, '$X_' + str(i + 1) + '$', b=True) for i in range(3)]; F.t(245, 66, '＋').t(303, 66, '＋')

@fig('x-bp', 124, cap='分かっているのは、平均4と分散 8/3')
def _(F): F.r(60, 38, 130, 44, 'body', K, 2, rx=0).r(210, 38, 130, 44, 'none', K, 2, rx=0); F.t(125, 65, '$np$＝4', b=True, halo=False).t(275, 65, '$npq$＝8/3', b=True)

@fig('x-nm', 172, cap='平均60点、標準偏差15点の正規分布')
def _(F):
    cx, s, y = 200, 52, 134; bell(F, cx, y, s, 100); F.a(24, y, 384, y, GR, 1.5, s=7); [F.t(cx + s * z, y + 19, str(60 + 15 * z), z=13) for z in (-2, -1, 0, 1, 2)]; F.d(cx, 34, cx, y)

@fig('x-ss', 172, cap='標本平均を、48から52の間に95%の確率で入れる')
def _(F):
    cx, s, y = 200, 40, 134; area(F, cx, y, s, 100, -1.96, 1.96); bell(F, cx, y, s, 100); F.a(24, y, 384, y, GR, 1.5, s=7); F.t(cx, y + 19, '50', z=13).t(cx - 78, y + 19, '48', z=13).t(cx + 78, y + 19, '52', z=13); F.t(cx, 104, '95%', b=True, halo=False)

@fig('x-wd', 126, cap='100個の標本から作った95%の区間')
def _(F):
    F.a(30, 66, 376, 66, GR, 1.5, s=7); F.l(100, 66, 300, 66, K, 5, chk=False); F.d(100, 50, 100, 66); F.d(300, 50, 300, 66); F.t(100, 44, '48.04', z=13).t(300, 44, '51.96', z=13)

@fig('x-ts', 172, cap='発芽率0.6が正しいとしたときの、発芽した数の分布')
def _(F):
    cx, s, y = 200, 52, 134; bell(F, cx, y, s, 100); F.a(24, y, 384, y, GR, 1.5, s=7); F.t(cx, y + 19, '？', b=True); F.d(cx, 34, cx, y); F.dim(cx, 88, cx + s, 88, '？', 0, -7)
