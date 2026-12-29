"""「数列」の図"""
from geo import *
def box(F, x, y, w, h, s, on=False, z=15, b=False, dash=None): F.r(x, y, w, h, 'body' if on else 'none', K, 1.7, rx=0, dash=dash); F.t(x + w / 2, y + h / 2 + 5, s, b=b, z=z, halo=False) if s else None

@fig('seq-arith', 206, cap='3, 5, 7, 9, 11 を棒にして並べる。')
def _(F):
    k = 10; y = 156; F.l(30, y, 372, y, GR, 1.5, chk=False)
    for i in range(5): h = (3 + 2 * i) * k; F.r(46 + 34 * i, y - h, 26, h, 'body', K, 1.6, rx=0); F.t(59 + 34 * i, y + 18, str(3 + 2 * i), z=13)
    F.num(47, y - 50, 1) if 0 else F.num(59, y - 48, 1); F.a(110, y - 52, 110, y - 68, K, 1.8, s=6); F.num(93, y - 82, 2) if 0 else F.num(96, y - 78, 2)
    for i in range(5): a = (3 + 2 * i) * 8; F.r(250 + 22 * i, y - a, 22, a, 'body', K, 1.4, rx=0); F.r(250 + 22 * i, y - 14 * 8, 22, 14 * 8 - a, 'none', K, 1.4, rx=0)
    F.num(232, y - 56, 3); F.t(305, y - 122, '同じものを逆さに', z=13)

@fig('seq-geo', 196, cap='S と 2S を、1つずらして並べる。')
def _(F):
    for j, (l, v, x0) in enumerate((('$S$', ('1', '2', '4', '8', ''), 0), ('2$S$', ('', '2', '4', '8', '16'), 0))):
        y = 30 + 54 * j; F.t(36, y + 24, l); F.t(60, y + 24, '＝')
        for i, s in enumerate(v):
            if s: box(F, 78 + 58 * i, y, 46, 36, s, (j == 0 and i == 0) or (j == 1 and i == 4), b=True)
    for i in (1, 2, 3): F.l(82 + 58 * i, 148, 120 + 58 * i, 24, GR, 1.4, chk=False) if 0 else None
    F.l(30, 130, 372, 130, K, 1.6, chk=False); F.num(376, 48, 1) if 0 else F.num(342, 48, 1); F.num(196, 152, 2); F.t(212, 157, '真ん中は消える', a='s', z=13); F.num(78, 178, 3); F.t(94, 183, '残るのは 16−1', a='s', z=13)

@fig('seq-mean', 190, cap='等差は「差」が同じ。等比は「比」が同じ。')
def _(F):
    F.l(40, 66, 190, 66, K, 2, chk=False)
    for x, s in ((56, '$b$−$d$'), (115, '$b$'), (174, '$b$＋$d$')): F.dot(x, 66, r=5); F.t(x, 92, s)
    F.t(86, 52, '＋$d$', z=13).t(146, 52, '＋$d$', z=13); F.num(115, 130, 1); F.t(131, 135, '等差', a='s', z=13)
    for x, h, s in ((240, 16, '2'), (290, 30, '6'), (344, 74, '18')): F.r(x - 13, 112 - h, 26, h, 'body', K, 1.6, rx=0); F.t(x, 130, s, b=True)
    F.t(264, 74, '×3', z=13).t(312, 62, '×3', z=13); F.num(290, 158, 2); F.t(306, 163, '等比', a='s', z=13); F.num(115, 26, 3)

@fig('seq-sigma', 206, cap='1＋2＋3＋4＋5 を、階段の形で数える。')
def _(F):
    x, y, k = 96, 176, 26
    for i in range(5):
        for j in range(i + 1): F.r(x + k * i, y - k * (j + 1), k, k, 'body', K, 1.3, rx=0)
        for j in range(i + 1, 6): F.r(x + k * i, y - k * (j + 1), k, k, 'none', GR, 1.1, rx=0)
    F.r(x, y - 6 * k, 5 * k, 6 * k, 'none', K, 2.4, rx=0); F.num(x + 5 * k + 22, y - 30, 1); F.num(x - 20, y - 110, 2); F.num(x + 5 * k + 22, y - 110, 3); F.t(x + 5 * k + 40, y - 105, '横 $n$、縦 $n$＋1', a='s', z=13); F.t(x + 5 * k + 40, y - 25, '灰色が和', a='s', z=13)

@fig('seq-diff', 180, cap='1, 2, 5, 10 の、となりとの差を見る。')
def _(F):
    for i, s in enumerate(('1', '2', '5', '10')): box(F, 48 + 86 * i, 52, 48, 40, s, i == 0, 17, True)
    for i, s in enumerate(('＋1', '＋3', '＋5')): x = 115 + 86 * i; F.path(f'M{x - 30} 98 Q{x} 124 {x + 28} 98', K, 1.8); F.t(x, 134, s, b=True)
    F.num(72, 32, 1); F.num(201, 158, 2); F.num(330, 32, 3); F.t(217, 163, '差は3つ', a='s', z=13)

@fig('seq-sn', 180, cap='4番目までの和から、3番目までの和を引く。')
def _(F):
    w = (40, 56, 72, 88); x = 60
    for i, a in enumerate(w): F.r(x, 36, a, 32, 'body' if i == 3 else 'none', K, 1.7, rx=0); F.t(x + a / 2, 57, f'$a_{i + 1}$', halo=False); x += a
    F.l(60, 96, 316, 96, K, 2.4, chk=False); F.num(336, 96, 1); F.t(188, 88, '$S_4$'); F.l(60, 130, 228, 130, K, 2.4, chk=False); F.num(248, 130, 2); F.t(144, 122, '$S_3$'); F.num(272, 20, 3)

@fig('seq-telescope', 170, cap='1つの分数を、差に分けて縦に並べる。')
def _(F):
    for i, (a, b) in enumerate((('1', '1/3'), ('1/3', '1/5'), ('1/5', '1/7'))):
        x = 56 + 84 * i; y = 24 + 38 * i; box(F, x, y, 48, 30, a, i == 0, 14, True); F.t(x + 60, y + 20, '−'); box(F, x + 84 - 12, y, 48, 30, b, i == 2, 14, True)
        if i: F.l(x - 6, y - 8, x + 54, y + 34, GR, 1.4, chk=False) if 0 else None
    F.num(36, 39, 1); F.num(212, 40, 2) if 0 else F.num(210, 38, 2); F.t(226, 43, '上下で消える', a='s', z=13); F.num(362, 115, 3)

@fig('seq-agp', 190, cap='1つ右にずらして、上から下を引く。')
def _(F):
    for y, l, v in ((26, '$S$', ('1', '2・2', '3・4', '4・8', '')), (72, '2$S$', ('', '1・2', '2・4', '3・8', '4・16'))):
        F.t(32, y + 22, l)
        for i, s in enumerate(v): box(F, 54 + 64 * i, y, 58, 32, s, False, 14) if s else None
    F.l(24, 116, 376, 116, K, 1.6, chk=False)
    for i, s in enumerate(('1', '2', '4', '8', '−4・16')): box(F, 54 + 64 * i, 126, 58, 32, s, i < 4, 14, True) if i < 4 else box(F, 54 + 64 * i, 126, 62, 32, s, False, 14, True)
    F.num(380, 42, 1) if 0 else F.num(339, 42, 1); F.num(179, 176, 2); F.num(341, 176, 3)

@fig('seq-group', 176, cap='1個、2個、3個、4個ずつ、仕切りを入れる。')
def _(F):
    n_ = 1; x = 34
    for g in range(1, 5):
        a = x
        for j in range(g): F.t(x + 13, 82, str(n_), b=(j == g - 1), z=15); n_ += 1; x += 26
        F.l(a + 4, 98, x - 4, 98, K, 1.8, chk=False); F.t((a + x) / 2, 118, f'第{g}群', z=13) if g > 1 else F.t(a + 10, 118, '第1群', z=13); x += 22
        if g < 4: F.l(x - 11, 58, x - 11, 104, K, 2.6, chk=False)
    F.num(268, 38, 1) if 0 else F.num(60, 38, 1); F.num(218, 46, 2); F.t(234, 51, '3群まで6個', a='s', z=13); F.num(256, 146, 3); F.t(272, 151, '最初は6＋1番目', a='s', z=13)

@fig('seq-rec-basic', 214, cap='2 からの離れ方が、毎回3倍になる。')
def _(F):
    X = lambda v: 300 + 26 * v; F.a(376, 40, 376, 40, GR) if 0 else None; F.l(40, 74, 380, 74, GR, 1.6, chk=False); F.l(X(2), 40, X(2), 196, K, 1.8, '6 4', chk=False); F.t(X(2), 30, '2', b=True)
    for i, (v, y) in enumerate(((1, 74), (-1, 120), (-7, 166))): F.l(40, y, 380, y, GR, 1.4, chk=False); F.l(X(v), y, X(2), y, K, 5, chk=False); F.dot(X(v), y, r=6); F.t(X(v), y - 14, str(v).replace('-', '−'), b=True) if i != 0 else F.t(X(v) - 2, y - 14, '1', b=True)
    F.num(X(2) + 22, 58, 1); F.num(X(.4), 142, 2); F.t(X(.4) - 16, 147, '3倍', a='e', z=13); F.num(X(-7) - 24, 188, 3) if 0 else F.num(60, 188, 3); F.t(76, 193, '差が等比', a='s', z=13)

@fig('seq-rec-n', 190, cap='両辺を 3 の累乗で割って、じゃまな項を数に変える。')
def _(F):
    box(F, 60, 22, 280, 38, '$a_{n+1}$ ＝ 2$a_n$ ＋ $3^n$'); F.num(38, 41, 1); F.a(200, 64, 200, 84, K, 2.2, s=8); F.t(216, 79, '$3^{n+1}$ で割る', a='s', z=13); box(F, 60, 90, 280, 38, '$b_{n+1}$ ＝ 2/3・$b_n$ ＋ 1/3', True); F.num(38, 109, 2); F.a(200, 132, 200, 150, K, 2.2, s=8); F.num(152, 168, 3); F.t(168, 173, '解いて $a_n$＝$3^nb_n$', a='s', z=13)

@fig('seq-rec-recip', 186, cap='上は数列そのもの、下はその逆数。')
def _(F):
    for i, (a, b) in enumerate((('1', '1'), ('1/3', '3'), ('1/5', '5'), ('1/7', '7'))):
        x = 56 + 80 * i; box(F, x, 26, 52, 36, a, False, 15); F.a(x + 26, 66, x + 26, 88, GR, 1.6, s=6); box(F, x, 94, 52, 36, b, True, 16, True)
        if i < 3: F.t(x + 66, 152, '＋2', z=13); F.path(f'M{x + 34} 134 Q{x + 66} 146 {x + 98} 134', K, 1.6)
    F.num(34, 44, 1); F.num(34, 112, 2); F.num(330, 152, 3)

@fig('seq-rec-3term', 186, cap='となりどうしの差を作ると、等比数列になる。')
def _(F):
    for i, s in enumerate(('1', '4', '14', '46')): box(F, 44 + 88 * i, 24, 50, 36, s, False, 16, True)
    for i, (s, t) in enumerate((('2', '1'), ('6', '2'), ('18', '4'))): x = 113 + 88 * i; F.t(x, 98, s, b=True); F.t(x, 148, t, b=True); F.path(f'M{x - 38} 64 Q{x} 88 {x + 38} 64', K, 1.6)
    F.t(40, 98, '2倍を引く', z=13, a='s') if 0 else None; F.num(28, 93, 1); F.t(42, 98, '−2倍', a='s', z=13); F.num(28, 143, 2); F.t(42, 148, '−3倍', a='s', z=13); F.num(340, 118, 3); F.t(356, 123, '引く', a='s', z=13); F.t(157, 98, '×3', GR, z=13).t(245, 98, '×3', GR, z=13).t(157, 148, '×2', GR, z=13).t(245, 148, '×2', GR, z=13)

@fig('seq-rec-Sn', 176, cap='1つずらした式を、上下に並べて引く。')
def _(F):
    box(F, 80, 22, 250, 34, '$S_{n+1}$ ＝ 2$a_{n+1}$ − ($n$＋1)'); box(F, 80, 66, 250, 34, '$S_n$ ＝ 2$a_n$ − $n$'); F.l(70, 112, 340, 112, K, 1.6, chk=False); box(F, 80, 122, 250, 34, '$a_{n+1}$ ＝ 2$a_{n+1}$ − 2$a_n$ − 1', True); F.num(56, 39, 1); F.num(56, 83, 2); F.num(56, 139, 3)

@fig('seq-induction', 190, cap='ドミノの1枚目と、次を倒すしくみ。')
def _(F):
    F.l(30, 150, 372, 150, K, 2, chk=False)
    for i, a in enumerate((52, 26, 8, 0, 0, 0, 0)): bx = 66 + 44 * i; h, w = 86, 11; ca, sa = cos(rad(a)), sin(rad(a)); F.pg([(bx + w, 150), (bx + w + h * sa, 150 - h * ca), (bx + w + h * sa - w * ca, 150 - h * ca - w * sa), (bx + w - w * ca, 150 - w * sa)], 'body' if i < 3 else 'figbg', K, 1.7)
    F.num(58, 60, 1); F.num(186, 40, 2); F.num(330, 40, 3); F.t(65, 174, '1枚目', z=13).t(190, 174, '$k$ 枚目が次を倒す', z=13)

@fig('x-mx', 200, cap='2つの等差数列の、共通な数を探す。')
def _(F):
    N_ = Num(F, 110, 30, 11.5, 0, 30, ()); 
    for v in range(2, 30, 3): F.dot(N_.x(v), 88, r=5)
    for v in range(3, 30, 4): F.c(N_.x(v), 132, 5, 'figbg', K, 1.8)
    for v in (11, 23): F.l(N_.x(v), 60, N_.x(v), 158, K, 1.6, '4 3', chk=False); F.t(N_.x(v), 52, str(v), b=True)
    F.t(N_.x(17), 180, '12ごと', z=13); F.l(N_.x(11), 164, N_.x(23), 164, K, 1.8, chk=False)

@fig('x-ln', 190, cap='毎年のはじめに積み立てたお金の、最後の額（6年分だけかいた図）。')
def _(F):
    F.l(40, 156, 370, 156, GR, 1.5, chk=False)
    for i in range(6): h = 60 * 1.13 ** (6 - i); F.r(54 + 52 * i, 156 - h, 34, h, 'body', K, 1.6, rx=0); F.r(54 + 52 * i, 96, 34, 60, 'none', K, 1.4, rx=0, dash='4 3'); F.t(71 + 52 * i, 174, f'{i + 1}年目', z=13)

@fig('x-sg', 190, cap='n＝4 のとき。縦に k、横に 4−k＋1 個ずつ。')
def _(F):
    x = 36; k_ = 18
    for k in range(1, 5):
        for i in range(k):
            for j in range(5 - k): F.r(x + k_ * j, 116 - k_ * (i + 1), k_, k_, 'body', K, 1.3, rx=0)
        F.t(x + k_ * (5 - k) / 2, 140, f'{k}×{5 - k}', z=14); x += k_ * (5 - k) + 48

@fig('x-gp', 190, cap='分母が同じ分数を、1つの群にする。')
def _(F):
    y = 34
    for g in range(1, 5):
        for j in range(g): box(F, 90 + 58 * j, y, 50, 28, f'{j + 1}/{g + 1}', g == 4, 14)
        F.t(70, y + 20, f'第{g}群', a='e', z=13); y += 36

@fig('x-tl', 170, cap='3つの積の分数を、2つの積の分数の差に分ける。')
def _(F): box(F, 122, 20, 156, 38, '1 ／ $k$($k$＋1)($k$＋2)', True, 14); F.a(200, 62, 200, 88, K, 2.2, s=8); box(F, 40, 96, 136, 38, '1 ／ $k$($k$＋1)', False, 14); F.t(200, 121, '−', b=True); box(F, 224, 96, 150, 38, '1 ／ ($k$＋1)($k$＋2)', False, 14)

@fig('x-lv', 190, cap='右の端の置き方は、3通りある。')
def _(F):
    for i in range(3):
        x = 30 + 122 * i; F.r(x, 34, 104, 60, 'none', GR, 1.5, rx=0); F.t(x + (37 if i == 0 else 22), 70, ('$n$−1' if i == 0 else '$n$−2'), GR)
        if i == 0: F.r(x + 74, 34, 30, 60, 'body', K, 2, rx=0)
        if i == 1: F.r(x + 44, 34, 60, 30, 'body', K, 2, rx=0).r(x + 44, 64, 60, 30, 'body', K, 2, rx=0)
        if i == 2: F.r(x + 44, 34, 60, 60, 'body', K, 2, rx=0)
        F.t(x + 52, 120, ('縦向き1枚', '横向き2枚', '正方形1枚')[i], z=13)
    F.t(200, 162, '縦2、横 $n$ の長方形', z=13)

@fig('x-sn', 160, cap='和が分かっている数列。')
def _(F):
    x = 60
    for i, a in enumerate((34, 48, 66, 90)): F.r(x, 46, a, 36, 'body' if i == 3 else 'none', K, 1.7, rx=0); F.t(x + a / 2, 69, f'$a_{i + 1}$', halo=False); x += a
    F.l(60, 104, x, 104, K, 2, chk=False); F.t((60 + x) / 2, 130, '$S_4$ ＝ 3$a_4$ − 4')

@fig('x-in', 190, cap='n 本の直線で、平面はいくつに分かれるか。')
def _(F):
    F.l(80, 40, 330, 150, K, 2.2, chk=False).l(70, 130, 330, 60, K, 2.2, chk=False).l(120, 24, 210, 176, K, 2.2, chk=False); F.l(306, 34, 236, 178, K, 2.8, '7 5', chk=False); F.t(340, 172, '4本目', z=13) if 0 else F.t(334, 36, '4本目', z=13)
