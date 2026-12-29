"""「場合の数と確率」の図"""
from geo import *
def box(F, x, y, w, h, s, on=False, z=15, b=False, sw=1.7): F.r(x, y, w, h, 'body' if on else 'none', K, sw, rx=0); F.t(x + w / 2, y + h / 2 + 5, s, b=b, z=z, halo=False) if s else None
def ball(F, x, y, s, r=13, on=False): F.c(x, y, r, 'body' if on else 'figbg', K, 1.7); F.t(x, y + 5, s, z=13, halo=False)

@fig('prob-sum-product', 224, cap='枝の数を数える。')
def _(F):
    F.t(30, 78, '上着', z=13) if 0 else None
    for i, y in enumerate((36, 84, 132)):
        F.l(44, 84, 104, y, K, 2, chk=False); F.dot(104, y); F.t(116, y - 9, 'ABC'[i], z=13)
        for d in (-13, 13): F.l(108, y, 176, y + d, K, 2, chk=False); F.dot(176, y + d, r=3.5)
    F.dot(44, 84); F.num(62, 38, 1); F.num(84, 178, 2); F.t(102, 183, '3×2＝6', a='s')
    F.l(212, 20, 212, 176, GR, 1.4, '5 4')
    for d in (-24, 0, 24): F.l(248, 84, 306, 84 + d, K, 2, chk=False); F.dot(306, 84 + d, r=3.5)
    F.dot(248, 84); F.t(276, 142, '4通り', z=13) if 0 else None
    F.num(240, 178, 3); F.t(258, 183, '6＋3＝9', a='s'); F.t(262, 36, '別の場合', a='s', z=13)

@fig('prob-perm', 180, cap='0から5の数字で、3けたの整数を作る。')
def _(F):
    for i, (t, u, s) in enumerate((('百の位', '5', '0は置けない'), ('十の位', '5', '0が使える'), ('一の位', '4', '残り'))):
        x = 40 + 118 * i; box(F, x, 56, 84, 56, u, i == 0, 24, True); F.t(x + 42, 44, t, z=13); F.num(x + 2, 140, i + 1); F.t(x + 16, 145, s, a='s', z=13)
        if i < 2: F.t(x + 101, 91, '×')

@fig('prob-comb', 206, cap='A・B・C の3人を選ぶとき。')
def _(F):
    for i, s in enumerate(('ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA')): box(F, 40 + 64 * (i % 2), 26 + 44 * (i // 2), 54, 34, s)
    F.num(99, 180, 1); F.t(117, 185, '3!＝6通り', a='s', z=13); F.a(182, 87, 244, 87, K, 2.2, s=9); F.num(212, 66, 2)
    F.c(306, 87, 46, 'body', K, 2); [F.t(x, y, s, b=True, halo=False) for x, y, s in ((306, 68, 'A'), (286, 104, 'B'), (326, 104, 'C'))]; F.num(262, 180, 3); F.t(280, 185, '1組', a='s', z=13)

@fig('prob-circle', 206, cap='4人が円に座る。')
def _(F):
    def ring(cx, s, fix=None):
        F.c(cx, 88, 34, 'none', GR, 1.5)
        for i, c in enumerate(s): x, y = on(cx, 88, 40, 90 - 90 * i); ball(F, x, y, c, on=c == fix)
    ring(62, 'ABCD'); ring(204, 'DABC'); F.t(133, 93, '＝', b=True); ring(330, 'A???', 'A'); F.num(88, 176, 1); F.t(104, 181, '回すと同じ', a='s', z=13); F.num(284, 176, 2); F.t(300, 181, 'Aを決める', a='s', z=13); F.num(384, 132, 3)

@fig('prob-same', 200, cap='A が2つ、N が1つ。')
def _(F):
    for i, (a, b) in enumerate((('$A_1$$A_2$N', '$A_2$$A_1$N'), ('$A_1$N$A_2$', '$A_2$N$A_1$'), ('N$A_1$$A_2$', 'N$A_2$$A_1$'))):
        y = 24 + 44 * i; box(F, 30, y, 78, 34, a.replace('$$', '')); box(F, 122, y, 78, 34, b.replace('$$', '')); F.a(212, y + 17, 256, y + 17, K, 2, s=8); box(F, 268, y, 78, 34, ('AAN', 'ANA', 'NAA')[i], True, b=True)
    F.num(82, 176, 1); F.t(98, 181, '区別して6', a='s', z=13); F.num(234, 24, 2); F.num(280, 176, 3); F.t(296, 181, '3通り', a='s', z=13)

@fig('prob-repeat', 206, cap='4人が、2つの部屋 A・B のどちらかを選ぶ。')
def _(F):
    for i in range(4):
        x = 62 + 62 * i; ball(F, x, 32, str(i + 1)); F.l(x - 4, 45, x - 14, 74, K, 1.8, chk=False).l(x + 4, 45, x + 14, 74, K, 1.8, chk=False); F.t(x - 15, 90, 'A', z=13).t(x + 15, 90, 'B', z=13)
    F.num(28, 32, 1); F.num(278, 62, 2); F.t(294, 67, '2×2×2×2', a='s', z=13)
    box(F, 48, 126, 128, 34, 'A A A A', True); box(F, 192, 126, 128, 34, 'B B B B', True); F.num(28, 143, 3); F.t(184, 184, '1部屋が空く2通りを引く', z=13)

@fig('prob-group', 200, cap='1・2・3・4 の4人を、2人ずつに分ける。')
def _(F):
    for y, k, a, b in ((38, 1, '1  2', '3  4'), (98, 2, '3  4', '1  2')): F.num(24, y + 17, k); box(F, 44, y, 66, 34, a); box(F, 122, y, 66, 34, b)
    F.t(77, 26, '部屋A', z=13).t(155, 26, '部屋B', z=13); F.a(202, 60, 250, 80, K, 2, s=9); F.a(202, 116, 250, 96, K, 2, s=9); box(F, 264, 71, 50, 34, '1  2', True); box(F, 322, 71, 50, 34, '3  4', True); F.num(264, 134, 3); F.t(280, 139, '同じ分け方', a='s', z=13); F.t(118, 166, '名前があれば別', z=13)

@fig('prob-dupcomb', 176, cap='x＋y＋z＝8 の1つの答え。')
def _(F):
    s = '○○○|○|○○○○'; x = 40
    for c in s:
        if c == '○': F.c(x + 12, 70, 11, 'body', K, 1.8)
        else: F.l(x + 12, 46, x + 12, 94, K, 3.4, chk=False)
        x += 32
    for a, b, t, k in ((0, 2, '$x$＝3', 1), (4, 4, '$y$＝1', 2), (6, 9, '$z$＝4', 3)): m = 52 + 32 * (a + b) / 2; F.t(m, 126, t); F.num(m, 26, k)

@fig('prob-basic', 226, cap='2個のさいころ。1ます1ますが、同じ起こりやすさ。')
def _(F):
    x0, y0, k = 82, 34, 27
    for i in range(6):
        F.t(x0 + k * i + k / 2, y0 - 8, str(i + 1), GR, z=13); F.t(x0 - 14, y0 + k * i + 19, str(i + 1), GR, z=13)
        for j in range(6): F.r(x0 + k * i, y0 + k * j, k, k, K if i + j == 5 else 'figbg', GR, 1.2, rx=0)
    F.num(x0 + 6 * k + 24, y0 + 20, 1); F.t(x0 + 6 * k + 40, y0 + 25, '全部で36', a='s', z=13); F.num(x0 + 6 * k + 24, y0 + 76, 2); F.t(x0 + 6 * k + 40, y0 + 81, '和が7は6', a='s', z=13); F.num(x0 + 6 * k + 24, y0 + 132, 3); F.t(x0 + 6 * k + 40, y0 + 137, '6÷36＝1/6', a='s', z=13)

@fig('prob-complement', 226, cap='さいころ2個。最大が5になるます。')
def _(F):
    x0, y0, k = 82, 34, 27
    for i in range(6):
        F.t(x0 + k * i + k / 2, y0 - 8, str(i + 1), GR, z=13); F.t(x0 - 14, y0 + k * i + 19, str(i + 1), GR, z=13)
        for j in range(6): F.r(x0 + k * i, y0 + k * j, k, k, 'body' if max(i, j) == 4 else 'figbg', GR, 1.2, rx=0)
    F.r(x0, y0, 5 * k, 5 * k, 'none', K, 3, rx=0).r(x0, y0, 4 * k, 4 * k, 'none', K, 2, rx=0, dash='6 4')
    X = x0 + 6 * k + 24; F.num(X, y0 + 20, 1); F.t(X + 16, y0 + 25, '5以下　25', a='s', z=13); F.num(X, y0 + 76, 2); F.t(X + 16, y0 + 81, '4以下　16', a='s', z=13); F.num(X, y0 + 132, 3); F.t(X + 16, y0 + 137, '差　9', a='s', z=13)

@fig('prob-binomial', 206, cap='5回のうち、ちょうど2回起こる。')
def _(F):
    for j, s in enumerate(('○○×××', '○×○××', '×××○○')):
        y = 24 + (0, 44, 104)[j]
        for i, c in enumerate(s): box(F, 44 + 40 * i, y, 34, 34, c, c == '○')
        F.t(258, y + 22, '$p$^2$q$^3'.replace('$p$^2$q$^3', '$p^2q^3$'), a='s')
    F.t(141, 121, '…'); F.num(326, 41, 1); F.num(22, 85, 2); F.t(44, 184, '並び方は $_5$C$_2$＝10'.replace('$_5$', '_{5}').replace('$_2$', '_{2}'), a='s', z=13); F.num(326, 145, 3) if 0 else F.num(300, 180, 3); F.t(316, 185, '10×$p^2q^3$', a='s', z=13)

@fig('prob-cond', 222, cap='赤4・白3の袋から、もどさずに2個取り出す。')
def _(F):
    x, y, w, h = 70, 40, 196, 140; a = w * 4 / 7
    F.r(x, y, a, h / 2, 'body', K, 1.8, rx=0).r(x, y + h / 2, a, h / 2, 'none', K, 1.8, rx=0).r(x + a, y, w - a, h * 2 / 3, 'body', K, 1.8, rx=0).r(x + a, y + h * 2 / 3, w - a, h / 3, 'none', K, 1.8, rx=0); F.r(x, y, a, h / 2, 'none', K, 3.6, rx=0)
    F.t(x + a / 2, y - 10, '1回目 赤', z=13).t(x + a + (w - a) / 2, y - 10, '白', z=13); F.t(x + a / 2, y + 48, '2回目も赤', z=13, halo=False).t(x + a + (w - a) / 2, y + 52, '2回目 赤', z=13, halo=False).t(x + a / 2, y + 110, '白', z=13, GR=None) if 0 else (F.t(x + a / 2, y + 44, '赤', halo=False), F.t(x + a + (w - a) / 2, y + 52, '赤', halo=False), F.t(x + a / 2, y + 110, '白', GR), F.t(x + a + (w - a) / 2, y + 122, '白', GR))
    F.num(48, y + 110, 1); F.num(290, y + 40, 2); F.t(306, y + 45, '2回目が赤', a='s', z=13); F.num(48, y + 34, 3)

@fig('prob-expect', 206, cap='賞金の場所に、確率と同じ重さをのせる。')
def _(F):
    X = lambda v: 80 + 2.4 * v; F.l(56, 130, 344, 130, K, 3, chk=False)
    for v, h, s in ((0, 72, '1/2'), (50, 48, '1/3'), (100, 24, '1/6')): F.r(X(v) - 17, 130 - h, 34, h, 'body', K, 1.8, rx=0); F.t(X(v), 124 - h, s, z=13); F.t(X(v), 150, f'{v}', GR, z=13)
    m = X(100 / 3); F.pg([(m, 132), (m - 13, 156), (m + 13, 156)], K); F.num(X(50) + 30, 146, 1); F.num(X(0) + 34, 80, 2); F.num(m - 30, 176, 3); F.t(m - 14, 181, '約33', a='s', z=13)

@fig('prob-markov2', 210, cap='今日と明日だけを見る。')
def _(F):
    for y, s, p in ((58, '晴', '$p_n$'), (146, '雨', '1−$p_n$')): F.c(120, y, 24, 'body' if s == '晴' else 'figbg', K, 2); F.t(120, y + 6, s, b=True, halo=False); F.t(88, y + 5, p, a='e')
    F.c(284, 58, 24, 'body', K, 2); F.t(284, 64, '晴', b=True, halo=False); F.t(318, 63, '$p_{n+1}$', a='s'); F.a(148, 58, 256, 58, K, 2.6, s=9); F.a(142, 134, 262, 74, K, 2.6, s=9); F.t(202, 48, '2/3', z=13).t(216, 122, '1/4', z=13); F.num(172, 38, 1); F.num(176, 134, 2) if 0 else F.num(236, 140, 2); F.num(284, 104, 3); F.t(120, 196, '$n$ 日目', z=13).t(284, 196, '$n$＋1 日目', z=13)

@fig('prob-markov3', 214, cap='正三角形の頂点を、1秒ごとに移る。')
def _(F):
    A, B, C = (200, 40), (104, 172), (296, 172)
    for p, s in ((A, 'A'), (B, 'B'), (C, 'C')): F.c(*p, 20, 'body' if s == 'A' else 'figbg', K, 2); F.t(p[0], p[1] + 5, s, b=True, halo=False)
    for p in (B, C): q, r = mix(p, A, .17), mix(p, A, .84); F.a(*q, *r, K, 2.8, s=10)
    F.l(128, 172, 272, 172, GR, 1.5, '5 4'); F.t(128, 104, '1/2', a='e', z=13).t(272, 104, '1/2', a='s', z=13); F.num(238, 36, 1); F.num(200, 190, 2); F.num(200, 118, 3)

@fig('prob-derangement', 206, cap='4人のプレゼント。1番の人がだれのを取るか。')
def _(F):
    for i in range(4): ball(F, 60 + 50 * i, 34, str(i + 1)); box(F, 47 + 50 * i, 120, 26, 26, str(i + 1), i == 1)
    F.a(64, 48, 104, 116, K, 2.8, s=10); F.a(106, 48, 66, 116, K, 2, s=9); F.num(28, 34, 1); F.t(250, 39, '選び方は3通り', a='s', z=13); F.num(250, 84, 2); F.t(266, 89, '2番が1番を取る', a='s', z=13); F.num(250, 132, 3); F.t(266, 137, '2番がほかを取る', a='s', z=13); F.t(200, 184, '②は残り2人、③は3人の同じ問題', z=13)

@fig('x-pm', 160, cap='1文字目から、自分より前にくる文字を数える。')
def _(F):
    for i, (c, n_) in enumerate(zip('CBEDA', (2, 1, 2, 1, 0))): box(F, 50 + 62 * i, 34, 50, 46, c, b=True, z=18); F.t(75 + 62 * i, 108, '前に', GR, z=13); F.t(75 + 62 * i, 130, '?' if i else '2', b=True)

@fig('x-cb', 214, cap='黒い点 P は、工事中で通れない。')
def _(F):
    x0, y0, k = 100, 180, 38
    for i in range(6): F.l(x0 + k * i, y0, x0 + k * i, y0 - 4 * k, GR, 1.4, chk=False)
    for j in range(5): F.l(x0, y0 - k * j, x0 + 5 * k, y0 - k * j, GR, 1.4, chk=False)
    F.dot(x0 + 2 * k, y0 - 2 * k, r=8); F.dot(x0, y0).dot(x0 + 5 * k, y0 - 4 * k); F.t(x0 - 14, y0 + 6, '$S$').t(x0 + 5 * k + 15, y0 - 4 * k + 5, '$G$').t(x0 + 2 * k + 16, y0 - 2 * k + 20, '$P$')

@fig('x-sm', 150, cap='A と B の場所だけを見ると、入れかえた2つが組になる。')
def _(F):
    for y, a, b in ((26, 'A', 'B'), (84, 'B', 'A')):
        for i in range(6): box(F, 78 + 42 * i, y, 36, 36, {1: a, 4: b}.get(i, ''), i in (1, 4), b=True)

@fig('x-gr', 160, cap='8人を、4人・2人・2人に分ける。')
def _(F):
    for x, w, n_ in ((36, 140, 4), (196, 76, 2), (292, 76, 2)): F.r(x, 40, w, 50, 'none', K, 2, rx=0); [F.c(x + 22 + 32 * i, 65, 11, 'body', K, 1.7) for i in range(n_)]; F.t(x + w / 2, 116, f'{n_}人', z=13)

@fig('x-dc', 150, cap='使わなかった分を入れる、4つ目の箱を足す。')
def _(F):
    for i, s in enumerate(('$x$', '$y$', '$z$', '残り')): box(F, 40 + 84 * i, 40, 68, 54, s, i == 3); F.t(74 + 84 * i, 118, ('2以上', '1以上', '0以上', '0以上')[i], GR, z=13)

@fig('x-cp', 200, cap='3回とも偶数でない場合と、3回とも3の倍数でない場合。')
def _(F):
    F.r(50, 20, 300, 160, 'none', K, 2, rx=0); F.c(162, 100, 62, 'none', K, 2.2).c(236, 100, 62, 'none', K, 2.2); F.t(132, 92, '2の倍数', z=13).t(132, 110, 'なし', z=13).t(268, 92, '3の倍数', z=13).t(268, 110, 'なし', z=13); F.t(322, 168, '?', b=True)

@fig('x-bn', 206, cap='1の目が出る回数と、その確率。')
def _(F):
    x0, y = 50, 164; F.l(36, y, 366, y, GR, 1.6, chk=False)
    for k_ in range(9): p = math.comb(20, k_) * 5 ** (20 - k_) / 6 ** 20; F.r(x0 + 34 * k_, y - 560 * p, 24, 560 * p, 'body', K, 1.6, rx=0); F.t(x0 + 34 * k_ + 12, y + 18, str(k_), z=13)
    F.t(354, 200, '回', GR, z=13)

@fig('x-cd', 190, cap='面積が、起こる割合を表す。灰色が不良品。')
def _(F):
    x, y, w, h = 70, 40, 260, 120; a = w * .6; F.r(x, y, a, h, 'none', K, 2, rx=0).r(x + a, y, w - a, h, 'none', K, 2, rx=0); F.r(x, y, a, 20, 'body', K, 1.8, rx=0).r(x + a, y, w - a, 30, 'body', K, 1.8, rx=0); F.t(x + a / 2, y - 10, 'A 60%', z=13).t(x + a + (w - a) / 2, y - 10, 'B 40%', z=13); F.t(x - 8, y + 16, '2%', a='e', z=13).t(x + w + 8, y + 20, '3%', a='s', z=13)

@fig('x-ev', 200, cap='大きいほうの目を、ますに書く。')
def _(F):
    x0, y0, k = 122, 30, 26
    for i in range(6):
        F.t(x0 + k * i + k / 2, y0 - 8, str(i + 1), GR, z=13); F.t(x0 - 14, y0 + k * i + 18, str(i + 1), GR, z=13)
        for j in range(6): m = max(i, j); F.r(x0 + k * i, y0 + k * j, k, k, 'body' if m == 2 else 'figbg', GR, 1.2, rx=0); F.t(x0 + k * i + k / 2, y0 + k * j + 18, str(m + 1), z=13, halo=False)

@fig('x-mt', 206, cap='となりへ1/3ずつ、その場に残るのも1/3。')
def _(F):
    P = dict(A=(140, 40), B=(140, 164), C=(264, 164), D=(264, 40)); F.pl([P[c] for c in 'ABCDA'], GR, 1.8, chk=False); F.d(152, 52, 252, 152) if 0 else None
    for c, p in P.items(): F.c(*p, 20, 'body' if c == 'A' else 'figbg', K, 2); F.t(p[0], p[1] + 5, c, b=True, halo=False)
    F.a(166, 28, 236, 28, K, 2.4, s=9); F.a(128, 66, 128, 136, K, 2.4, s=9); F.t(201, 20, '1/3', z=13).t(116, 106, '1/3', a='e', z=13); F.t(110, 28, '残る1/3', a='e', z=13)
