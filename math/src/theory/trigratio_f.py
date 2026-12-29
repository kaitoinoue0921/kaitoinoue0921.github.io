"""「図形と計量」の図。白黒で考え、太い線＝いま見る所、灰色＝補助。番号は右の説明と同じ順"""
from kit import *
K, GR, TH = INK, SUB, 3.6
rad = math.radians
def on(cx, cy, r, a): return cx + r * cos(rad(a)), cy - r * sin(rad(a))
def mix(p, q, t): return p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t
def dist(p, q): return math.dist(p, q)
def foot(p, a, b):
    t = ((p[0]-a[0])*(b[0]-a[0]) + (p[1]-a[1])*(b[1]-a[1])) / dist(a, b) ** 2; return mix(a, b, t)
def tri(F, A, B, C, fill=None, w=2.2, c=K):
    if fill: F.pg([A, B, C], fill, None)
    return F.pl([A, B, C, A], c, w)
def seg(F, p, q, c=K, w=2.2, dash=None): return F.l(*p, *q, c, w, dash)
def ang(F, v, p, q, r=20, lab=None, lr=None, w=1.6, double=False):
    """頂点 v で、p の向きから q の向きまでの小さいほうの角"""
    a = math.degrees(math.atan2(v[1]-p[1], p[0]-v[0])); b = math.degrees(math.atan2(v[1]-q[1], q[0]-v[0])); d = (b - a + 540) % 360 - 180
    if d < 0: a, d = b, -d
    F.arc(*v, r, a, a + d, K, w, lab=lab, lr=lr)
    if double: F.arc(*v, r + 4, a, a + d, K, w)
    return F
def rt(F, v, p, q, s=9):
    """直角の印"""
    u = lambda x: ((x[0]-v[0]) / dist(v, x) * s, (x[1]-v[1]) / dist(v, x) * s); a, b = u(p), u(q)
    return F.pl([(v[0]+a[0], v[1]+a[1]), (v[0]+a[0]+b[0], v[1]+a[1]+b[1]), (v[0]+b[0], v[1]+b[1])], GR, 1.3, chk=False)
def side(F, p, q, s, d=14, c=K, **k):
    """辺 pq の中点から、進む向きの左へ d だけ離して文字を置く"""
    L = dist(p, q); nx, ny = (q[1]-p[1]) / L, -(q[0]-p[0]) / L; m = mix(p, q, k.pop('at', .5)); return F.t(m[0] + nx * d, m[1] + ny * d + 5, s, c, **k)
def half(F, ox, oy, r, ax=True):
    if ax: F.a(ox - r - 14, oy, ox + r + 18, oy, GR, 1.3, s=6); F.a(ox, oy + 4, ox, oy - r - 20, GR, 1.3, s=6)
    return F.arc(ox, oy, r, 0, 180, K, 1.8)

@fig('trigratio-def', 236, cap='半径1の半円。横が cos、縦が sin。')
def _(F):
    O = (200, 200); r = 150; P, Q = on(*O, r, 40), on(*O, r, 140); half(F, *O, r)
    seg(F, O, P); seg(F, (P[0], 200), P, w=TH); seg(F, O, (P[0], 200), w=TH); seg(F, O, Q, GR, 1.6); seg(F, (Q[0], 200), Q, GR, 1.6, '5 4'); seg(F, P, Q, GR, 1.3, '5 4')
    F.dot(*P, r=5).dot(*Q, r=5); ang(F, O, (300, 200), P, 34, '$θ$', 48); rt(F, (P[0], 200), O, P)
    F.num(P[0] + 17, P[1] - 12, 1); F.t(258, 221, 'cos $θ$', b=True); F.t(P[0] + 8, 158, 'sin $θ$', a='s', b=True); F.num(212, 216, 2)
    F.num(Q[0] - 17, Q[1] - 12, 3); F.t(Q[0] + 30, 221, '−cos $θ$', GR); F.t(172, 143, '1', GR); F.t(252, 138, '1'); F.t(355, 217, '1', GR, z=13); F.t(44, 217, '−1', GR, z=13)

@fig('trigratio-relations', 236, cap='斜辺が1の直角三角形。同じ高さの点は左右に2つある。')
def _(F):
    O = (200, 200); r = 150; P, Q = on(*O, r, 32), on(*O, r, 148); half(F, *O, r)
    F.pg([O, (P[0], 200), P], 'body', None); tri(F, O, (P[0], 200), P); rt(F, (P[0], 200), O, P); F.num(248, 153, 1); F.t(272, 143, '1')
    F.t(262, 221, 'cos $θ$', b=True); F.t(P[0] + 6, 172, 'sin $θ$', a='s', b=True)
    F.d(46, P[1], 354, P[1]); F.dot(*P, r=5).dot(*Q, r=5); F.num(222, P[1] - 1, 2); F.num(Q[0] - 16, Q[1] - 16, 3)
    seg(F, O, Q, GR, 1.6); seg(F, (Q[0], 200), Q, GR, 1.6, '5 4'); F.t(136, 221, 'cos は負', GR)

@fig('trigratio-equation', 214, cap='sin は高さの線、cos は横の位置の線。')
def _(F):
    r = 78
    for ox, k in ((100, 0), (300, 1)):
        O = (ox, 168); half(F, *O, r)
        if not k:
            y = 168 - r * sqrt(3) / 2; F.l(ox - 92, y, ox + 92, y, K, TH); [F.dot(*on(*O, r, a), r=5) for a in (60, 120)]; [seg(F, O, on(*O, r, a), GR, 1.4) for a in (60, 120)]
            F.t(ox + 52, y - 10, '60°', a='s', b=True); F.t(ox - 52, y - 10, '120°', a='e', b=True); F.num(ox - 84, 34, 1); F.t(ox - 70, 39, 'sin $θ$ ＝ √3/2', a='s', b=True)
        else:
            x = ox - r / 2; p = on(*O, r, 120); F.l(x, 178, x, 74, K, TH); F.dot(*p, r=5); seg(F, O, p, GR, 1.4); F.arc(*O, r, 120, 180, K, 6)
            F.t(x - 8, p[1] - 10, '120°', a='e', b=True); F.t(x, 195, '−1/2', z=13); F.num(ox - 84, 34, 2); F.t(ox - 70, 39, 'cos $θ$ ＝ −1/2', a='s', b=True); F.num(ox - 91, 128, 3)
    F.t(100, 200, '高さの線', GR, z=13); F.t(330, 200, '縦の線', GR, z=13)

@fig('trigratio-sum-product', 236, cap='1辺が sinθ＋cosθ の正方形を、4つに分ける。')
def _(F):
    x, y, a, b = 40, 26, 112, 72; s = a + b
    F.r(x, y, a, a, 'body', None, rx=0).r(x + a, y + a, b, b, 'body', None, rx=0); F.r(x, y, s, s, 'none', K, 2.4, rx=0); F.l(x + a, y, x + a, y + s, K, 1.6); F.l(x, y + a, x + s, y + a, K, 1.6)
    F.t(x + a / 2, y + a / 2 + 5, 'sin²$θ$', b=True, halo=False).t(x + a + b / 2, y + a + b / 2 + 5, 'cos²$θ$', b=True, halo=False)
    F.t(x + a + b / 2, y + a / 2 + 5, 'sin$θ$cos$θ$', z=13); F.t(x + a / 2, y + a + b / 2 + 5, 'sin$θ$cos$θ$', z=13)
    F.t(x + a / 2, y - 8, 'sin $θ$', GR).t(x + a + b / 2, y - 8, 'cos $θ$', GR)
    X = 250
    for k, yy, t, u in ((1, 60, '全体', '（sin $θ$＋cos $θ$）²'), (2, 118, '灰色の2枚', '1'), (3, 176, '白の2枚', '2 sin $θ$ cos $θ$')): F.num(X, yy, k); F.t(X + 16, yy + 5, t, a='s', b=True); F.t(X + 16, yy + 26, u, a='s')

@fig('trigratio-sine-law', 250, cap='頂点を円周の上で動かしても、角は変わらない。')
def _(F):
    O = (150, 128); r = 104; B, C = on(*O, r, 215), on(*O, r, 325); D = on(*O, r, 35); A = on(*O, r, 100); F.c(*O, r, 'none', GR, 1.6)
    tri(F, A, B, C, c=GR, w=1.6); F.pl([B, D, C], K, 2.2); seg(F, B, C, w=TH); F.dot(*O, r=3.5); rt(F, C, B, D)
    ang(F, A, B, C, 18); ang(F, D, B, C, 18); F.t(A[0], A[1] - 8, '$A$'); F.t(D[0] + 12, D[1] - 1, '$A′$', a='s'); F.t(B[0] - 9, B[1] + 14, '$B$'); F.t(C[0] + 9, C[1] + 14, '$C$')
    F.t(150, B[1] + 19, '$a$', b=True); F.t(137, 121, '2$R$', b=True)
    F.num(278, 40, 1); F.t(294, 45, '向かい合う', a='s').t(294, 64, '辺 $a$ と角 $A$', a='s'); F.num(278, 98, 2); F.t(294, 103, '$BA′$ が直径に', a='s').t(294, 122, 'なるまで動かす', a='s'); F.num(278, 156, 3); F.t(294, 161, '直角三角形', a='s').t(294, 184, '$a$＝2$R$ sin $A$', a='s', b=True)

@fig('trigratio-cosine-law', 236, cap='頂点 C から、辺 AB へ垂線を下ろす。')
def _(F):
    A, B = (40, 190), (356, 190); C = on(*A, 188, 52); H = (C[0], 190); F.pg([H, B, C], 'body', None); tri(F, A, B, C); seg(F, C, H, w=TH); rt(F, H, B, C); ang(F, A, B, C, 26)
    F.t(28, 196, '$A$'); F.t(371, 196, '$B$'); F.t(C[0], C[1] - 9, '$C$'); F.t(74, 180, '$A$', z=13); side(F, A, C, '$b$', 14, b=True); side(F, C, B, '$a$', 14, b=True)
    F.num(C[0] + 15, 132, 1); F.t(C[0] + 30, 137, '$b$ sin $A$', a='s', halo=False)
    F.dim(42, 206, H[0] - 2, 206, '$b$ cos $A$', dy=18); F.dim(H[0] + 2, 206, 354, 206, '$c$ − $b$ cos $A$', dy=18, dx=8); F.num(H[0] + 30, 224, 2); F.num(300, 62, 3); F.t(316, 67, '三平方の', a='s').t(316, 85, '定理', a='s')

@fig('trigratio-which-law', 206, cap='太い線と印が、分かっているもの。')
def _(F):
    for i, (kn, an, t) in enumerate((((0,), (0, 1), '正弦定理'), ((1, 2), (0,), '余弦定理'), ((0, 1, 2), (), '余弦定理'))):
        x = 18 + i * 130; V = [(x + 8, 132), (x + 106, 132), (x + 40, 58)]; tri(F, *V, c=GR, w=1.4); E = [(1, 2), (2, 0), (0, 1)]
        for k in kn: seg(F, V[E[k][0]], V[E[k][1]], w=4.6)
        for k in an: ang(F, V[k], V[(k + 1) % 3], V[(k + 2) % 3], 17, w=3)
        F.num(x + 14, 28, i + 1); F.t(x + 60, 176, t, b=True); F.t(x + 60, 196, ('1組そろう', '間の角', '3辺')[i], GR, z=13)

@fig('trigratio-ambiguous', 236, cap='長さ a の辺が、底辺の2か所に届く。')
def _(F):
    A = (36, 190); C = on(*A, 190, 45); h = 190 - C[1]; a = 156; w = sqrt(a * a - h * h); P, Q = (C[0] - w, 190), (C[0] + w, 190); F.l(24, 190, 376, 190, GR, 1.6); seg(F, A, C, w=TH); ang(F, A, (300, 190), C, 28)
    t0 = math.degrees(math.asin(h / a)); F.arc(*C, a, 180 + t0 - 9, 360 - t0 + 9, GR, 1.4, dash='5 4'); seg(F, C, P); seg(F, C, Q); F.dot(*P, r=5).dot(*Q, r=5); F.d(C[0], C[1], C[0], 190); rt(F, (C[0], 190), Q, C)
    F.t(76, 179, '$A$', z=13); side(F, A, C, '$b$', 15, b=True); F.t(C[0], C[1] - 9, '$C$'); F.t(P[0] - 13, 209, '$B_1$'); F.t(Q[0] + 13, 209, '$B_2$'); side(F, C, Q, '$a$', 14, b=True); side(F, C, P, '$a$', 12, b=True, at=.6)
    F.num(62, 118, 1); F.num(268, 96, 2); F.num(C[0], 228 - 22, 3); F.t(C[0] + 5, 150, '$b$ sin $A$', GR, a='s', z=13)

@fig('trigratio-shape', 224, cap='C から垂線を下ろして、式の両側を見える長さにする。')
def _(F):
    A, B, C = (64, 176), (336, 176), (200, 40); H = (200, 176); tri(F, A, B, C); F.d(*C, *H); rt(F, H, B, C); seg(F, A, H, w=TH); seg(F, H, B, w=TH); ang(F, A, B, C, 24); ang(F, B, A, C, 24)
    F.t(50, 182, '$A$'); F.t(350, 182, '$B$'); F.t(200, 30, '$C$'); F.t(200, 196, '$H$'); side(F, A, C, '$b$', 14, b=True); side(F, C, B, '$a$', 14, b=True); F.num(216, 106, 1)
    F.t(132, 204, '$b$ cos $A$', b=True); F.t(268, 204, '$a$ cos $B$', b=True); F.num(90, 199, 2); F.num(326, 199, 3)

@fig('trigratio-area', 216, cap='高さを sin で作る。内心で分けると、高さはどれも r。')
def _(F):
    A, B = (24, 164), (188, 164); C = on(*A, 132, 58); H = (C[0], 164); tri(F, A, B, C); seg(F, C, H, w=TH); rt(F, H, B, C); ang(F, A, B, C, 22); side(F, A, C, '$b$', 13, b=True); F.t(120, 184, '$c$', b=True); F.t(55, 154, '$A$', z=13)
    F.num(C[0] + 15, 104, 1); F.t(C[0] + 8, 136, '$b$ sin $A$', a='s', z=13); F.num(38, 203, 2); F.t(54, 208, '$S$＝½ $c$ × $b$ sin $A$', a='s', b=True)
    A, B, C = (216, 164), (384, 164), (278, 48); a, b, c = dist(B, C), dist(C, A), dist(A, B); s = a + b + c; I = tuple((a * A[k] + b * B[k] + c * C[k]) / s for k in (0, 1)); r = 164 - I[1]; F.c(*I, r, 'body', GR, 1.4); tri(F, A, B, C)
    for V in (A, B, C): seg(F, I, V, GR, 1.4, '5 4')
    for p, q in ((A, B), (B, C), (C, A)): seg(F, I, foot(I, p, q), w=2.6)
    F.t(I[0] + 10, 150, '$r$', halo=False); F.num(230, 203, 3); F.t(246, 208, '高さが $r$ の三角形が3枚', a='s', z=13)

@fig('trigratio-heron', 240, cap='3辺が 5、7、8 の三角形と内接円。')
def _(F):
    k = 38; A = (34, 196); B = (A[0] + 8 * k, 196); x = (64 + 49 - 25) / 16; C = (A[0] + x * k, 196 - sqrt(49 - x * x) * k); a, b, c = 5, 7, 8; I = tuple((a * A[j] + b * B[j] + c * C[j]) / 20 for j in (0, 1)); F.c(*I, 196 - I[1], 'body', GR, 1.4)
    P, Q, R_ = foot(I, B, C), foot(I, C, A), foot(I, A, B); [seg(F, I, z, GR, 1.4, '5 4') for z in (P, Q, R_)]; tri(F, A, B, C, w=1.6); seg(F, A, R_, w=4.6); seg(F, A, Q, w=4.6); [F.dot(*z, r=4.5) for z in (P, Q, R_)]
    F.t(24, 212, '$A$'); F.t(B[0] + 10, 212, '$B$'); F.t(C[0] + 2, C[1] - 8, '$C$') if C[1] > 22 else F.t(C[0] + 16, C[1] + 6, '$C$')
    side(F, A, R_, '5', -18, b=True); side(F, R_, B, '3', -18, b=True); side(F, A, Q, '5', 14, b=True); side(F, Q, C, '2', 14, b=True); side(F, C, P, '2', 14, b=True); side(F, P, B, '3', 14, b=True)
    F.num(R_[0], 214, 1); F.num(300, 40, 2); F.t(316, 45, '$s$ ＝ 10', a='s').t(316, 63, '一周の半分', GR, a='s', z=13); F.num(300, 94, 3); F.t(316, 99, '$S$ ＝ 10√3', a='s', b=True)

@fig('trigratio-bisector', 232, cap='AB＝3、AC＝6、A＝120°。二等分線 AD の長さを x とおく。')
def _(F):
    k = 37; A = (150, 60); B = on(*A, 3 * k, 210); C = on(*A, 6 * k, 330); D = mix(B, C, 1 / 3); F.pg([A, B, D], 'body', None); tri(F, A, B, C); seg(F, A, D, w=TH); ang(F, A, B, D, 26, '60°', 42); ang(F, A, D, C, 32, '60°', 50)
    F.t(150, 48, '$A$'); F.t(B[0] - 12, B[1] + 6, '$B$'); F.t(C[0] + 12, C[1] + 6, '$C$'); F.t(D[0], D[1] + 20, '$D$'); side(F, B, A, '3', 14, b=True); side(F, A, C, '6', 14, b=True); F.t(D[0] + 9, D[1] - 14, '$x$', a='s', b=True, halo=False)
    F.num(262, 38, 1); F.t(278, 43, '全体', a='s', b=True); F.num(D[0] - 26, D[1] - 14, 2); F.num(D[0] + 58, D[1] + 0, 3)

def cyc(F, O, r, L, a0):
    """4辺の長さ L の内接四角形。半径は余弦定理から"""
    p, q, u, v = L; cA = (p * p + v * v - q * q - u * u) / (2 * (p * v + q * u)); bd = sqrt(p * p + v * v - 2 * p * v * cA); R2 = bd / sqrt(1 - cA * cA); t = a0; P = [on(*O, r, t)]
    for l_ in L[:3]: t += math.degrees(2 * math.asin(min(1, l_ / R2))); P.append(on(*O, r, t))
    return P
@fig('trigratio-cyclic', 246, cap='AB＝2、BC＝3、CD＝1、DA＝2。対角線 BD で2つに切る。')
def _(F):
    O = (140, 122); r = 100; A, B, C, D = cyc(F, O, r, (2, 3, 1, 2), 128); F.c(*O, r, 'none', GR, 1.4); F.pg([A, B, D], 'body', None); F.pl([A, B, C, D, A], K, 2.2); seg(F, B, D, w=TH); ang(F, A, B, D, 18); ang(F, C, B, D, 18, double=True)
    for V, s in ((A, 'A'), (B, 'B'), (C, 'C'), (D, 'D')): u = math.atan2(V[1] - O[1], V[0] - O[0]); F.t(V[0] + 13 * cos(u), V[1] + 13 * sin(u) + 5, f'${s}$')
    for p, q, s in ((A, B, '2'), (B, C, '3'), (C, D, '1'), (D, A, '2')): side(F, p, q, s, 10, b=True)
    m = mix(B, D, .5); F.num(m[0], m[1], 1); F.num(270, 72, 2); F.t(286, 77, '$A$＋$C$＝180°', a='s', b=True).t(286, 97, 'cos $C$＝−cos $A$', a='s', z=13); F.num(270, 142, 3); F.t(286, 147, '$BD$² を2通りに', a='s', b=True).t(286, 167, '書く', a='s', b=True)

@fig('trigratio-space', 236, cap='1辺6の正四面体。垂線の足を通る三角形を取り出す。')
def _(F):
    O, A, B, C = (112, 26), (22, 160), (96, 208), (206, 150); H = tuple((A[k] + B[k] + C[k]) / 3 for k in (0, 1)); F.pg([O, A, H], 'body', None); F.pl([O, A, B, C, O, B], K, 2); seg(F, A, C, GR, 1.4, '5 4'); seg(F, O, H, w=TH); seg(F, A, H, w=2.4); F.dot(*H, r=4); rt(F, H, A, O, 8)
    for V, s, dx, dy in ((O, 'O', 0, -8), (A, 'A', -10, 6), (B, 'B', 0, 17), (C, 'C', 11, 6), (H, 'H', 11, 8)): F.t(V[0] + dx, V[1] + dy, f'${s}$')
    F.num(H[0] + 15, H[1] - 26, 1); F.num(58, H[1] + 22, 2)
    F.a(222, 104, 250, 104, GR, 1.8, s=7); a, h, o = (268, 176), (354, 176), (354, 54); F.pg([a, h, o], 'body', None); tri(F, a, h, o); seg(F, o, h, w=TH); rt(F, h, a, o); F.t(258, 182, '$A$').t(367, 182, '$H$').t(354, 45, '$O$'); F.t(302, 110, '6', b=True); F.t(311, 196, '2√3', b=True); F.t(362, 120, '$h$', a='s', b=True); F.num(270, 60, 3)

# ---- 演習の図
@fig('x-eq', 196, cap='2 sin²θ − cosθ − 1 ＝ 0（0°≦θ≦180°）')
def _(F):
    O = (200, 160); half(F, *O, 112); F.t(330, 176, '1', GR, z=13).t(78, 176, '−1', GR, z=13); seg(F, O, on(*O, 112, 50), GR, 1.6); F.dot(*on(*O, 112, 50), r=5); ang(F, O, (300, 160), on(*O, 112, 50), 26, '$θ$', 40); F.t(200, 186, 'cos $θ$ は横の位置', GR, z=13)

@fig('x-sum', 196, cap='sinθ＋cosθ＝1/5 となる点は、どこにあるか')
def _(F):
    O = (200, 160); r = 112; half(F, *O, r); F.pl([(O[0] + r * x, O[1] - r * (.2 - x)) for x in (-.95, .3)], GR, 1.6, '5 4'); F.t(118, 26, '横＋縦＝1/5', GR, a='e', z=13); F.t(330, 176, '1', GR, z=13).t(78, 176, '−1', GR, z=13)

@fig('x-survey', 232, cap='A と B の2か所から、対岸の塔 P を見る')
def _(F):
    A, B = (70, 190), (300, 190); L = 230 * sin(rad(60)) / sin(rad(45)); s = .52; P = on(*A, L, 75); 
    k = 150 / (190 - P[1]); A, B = (120, 196), (120 + 230 * k, 196); P = on(*A, L * k, 75); F.r(24, 98, 200, 26, 'body', None, rx=0); F.t(44, 116, '川', GR, z=13, halo=False); tri(F, A, B, P); seg(F, A, B, w=TH); ang(F, A, B, P, 24, '75°', 42); ang(F, B, A, P, 24, '60°', 42)
    F.t(108, 202, '$A$'); F.t(B[0] + 13, 202, '$B$'); F.t(P[0] - 4, P[1] - 8, '$P$'); F.t((A[0] + B[0]) / 2, 218, '100 m', b=True)
    a, p = (282, 176), (378, 176); q = (378, 176 - 96 * tan(rad(30))); F.pg([a, p, q], 'body', None); tri(F, a, p, q); seg(F, p, q, w=TH); rt(F, p, a, q); ang(F, a, p, q, 26, '30°', 45); F.t(272, 182, '$A$'); F.t(378, 194, '$P$'); F.t(326, 84, '塔を横から見た図', GR, z=13); F.t(378, 113, '塔', b=True)

@fig('x-median', 210, cap='AB＝4、AC＝6、BC＝8。M は BC の中点')
def _(F):
    k = 38; B, C = (48, 172), (352, 172); x = (16 + 64 - 36) / 16; A = (48 + x * k, 172 - sqrt(16 - x * x) * k); M = (200, 172); tri(F, A, B, C); seg(F, A, M, w=TH); F.dot(*M, r=4); F.t(A[0], A[1] - 9, '$A$'); F.t(36, 178, '$B$'); F.t(364, 178, '$C$'); F.t(200, 192, '$M$'); side(F, B, A, '4', 13, b=True); side(F, A, C, '6', 13, b=True); F.t(124, 192, '4', b=True); F.t(276, 192, '4', b=True); ang(F, B, C, A, 24)
    side(F, M, A, '?', -12, b=True)

@fig('x-two', 214, cap='A＝60°、AB＝8、BC＝7。残りの辺 AC を求める')
def _(F):
    A = (118, 182); k = 19; B = on(*A, 8 * k, 60); F.l(84, 182, 330, 182, GR, 1.6); seg(F, A, B, w=TH); ang(F, A, (300, 182), B, 26, '60°', 46); E = on(*B, 7 * k, -32)
    seg(F, B, E, GR, 1.8, dash='5 4'); F.t(104, 200, '$A$'); F.t(B[0], B[1] - 9, '$B$'); side(F, A, B, '8', 14, b=True); side(F, B, E, '7', 14, b=True); F.t(236, 202, '$C$ は、この線の上', c=GR)

@fig('x-area', 206, cap='3辺が 7、8、13 の三角形')
def _(F):
    k = 24; B, C = (44, 160), (44 + 13 * k, 160); x = (64 + 169 - 49) / 26; A = (44 + x * k, 160 - sqrt(64 - x * x) * k); tri(F, A, B, C, 'body'); F.t(A[0], A[1] - 9, '$A$'); F.t(32, 166, '$B$'); F.t(368, 166, '$C$'); side(F, B, A, '8', 14, b=True); side(F, A, C, '7', 14, b=True); F.t(200, 180, '13', b=True); ang(F, A, B, C, 18)

@fig('x-cyc', 236, cap='円に内接する四角形。AB＝8、BC＝3、CD＝5、DA＝5')
def _(F):
    O = (200, 124); r = 98; A, B, C, D = cyc(F, O, r, (8, 3, 5, 5), 165); F.c(*O, r, 'none', GR, 1.4); F.pl([A, B, C, D, A], K, 2.4)
    for V, s in ((A, 'A'), (B, 'B'), (C, 'C'), (D, 'D')): u = math.atan2(V[1] - O[1], V[0] - O[0]); F.t(V[0] + 13 * cos(u), V[1] + 13 * sin(u) + 5, f'${s}$')
    for p, q, s in ((A, B, '8'), (B, C, '3'), (C, D, '5'), (D, A, '5')): side(F, p, q, s, 11, b=True)

@fig('x-tetra', 226, cap='1辺4の正四面体。M は BC の中点')
def _(F):
    O, A, B, C = (190, 28), (70, 150), (170, 198), (320, 138); M = mix(B, C, .5); F.pg([O, A, M], 'body', None); F.pl([O, A, B, C, O, B], K, 2); seg(F, A, C, GR, 1.4, '5 4'); seg(F, O, M, w=2.8); seg(F, A, M, w=2.8); F.dot(*M, r=4); ang(F, M, O, A, 22)
    for V, s, dx, dy in ((O, 'O', 0, -8), (A, 'A', -11, 6), (B, 'B', 0, 18), (C, 'C', 12, 6), (M, 'M', 10, 16)): F.t(V[0] + dx, V[1] + dy, f'${s}$')
    F.t(118, 82, '4', b=True); F.t(266, 78, '4', b=True)
