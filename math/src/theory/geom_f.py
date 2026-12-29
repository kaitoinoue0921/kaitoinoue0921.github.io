"""「図形の性質」の図"""
from geo import *

@fig('geom-centers', 330, cap='同じ三角形で、4つの点がどの線の交点かを比べる。')
def _(F):
    for k, (ox, oy) in enumerate(((26, 24), (226, 24), (26, 190), (226, 190))):
        A, B, C = (ox + 58, oy), (ox, oy + 108), (ox + 142, oy + 108); F.num(ox - 8, oy + 2, k + 1); F.t(ox + 110, oy + 12, ('重心', '内心', '外心', '垂心')[k], b=True)
        if k < 2: tri(F, A, B, C)
        if k == 0:
            G = ((A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3)
            for p, q, r in ((A, B, C), (B, C, A), (C, A, B)): seg(F, p, mix(q, r, .5), w=1.5)
            [eqm(F, B, mix(B, C, .5)), eqm(F, mix(B, C, .5), C)]; F.dot(*G)
        if k == 1:
            I, r = inc(A, B, C); F.c(*I, r, 'body', GR, 1.4); [seg(F, p, I, w=1.5) for p in (A, B, C)]; seg(F, I, foot(I, B, C), GR, 1.4, '4 3'); rt(F, foot(I, B, C), I, C, 6); F.dot(*I); tri(F, A, B, C)
        if k == 2:
            O, r = circ(A, B, C); s = .74; A, B, C = [(ox + 71 + (p[0] - O[0]) * s, oy + 66 + (p[1] - O[1]) * s) for p in (A, B, C)]; O = (ox + 71, oy + 66); F.c(*O, r * s, 'none', GR, 1.4); tri(F, A, B, C); [seg(F, O, p, w=1.5) for p in (A, B, C)]; F.dot(*O)
        if k == 3:
            tri(F, A, B, C); D, E, H = foot(A, B, C), foot(B, C, A), foot(C, A, B); o = inter(A, D, B, E); [seg(F, p, q, w=1.5) for p, q in ((A, D), (B, E), (C, H))]; rt(F, D, A, C, 7); rt(F, E, B, C, 7); rt(F, H, C, B, 7); F.dot(*o)

@fig('geom-bisector', 256, cap='C を通り、AD に平行な線を引いて、BA の延長と交わらせる。')
def _(F):
    B, C, A = (70, 214), (290, 214), (170, 138); c, b, a = dist(A, B), dist(A, C), 220; D = mix(B, C, c / (b + c)); P = ext(B, A, b)
    tri(F, A, B, C); seg(F, A, D, w=TH); seg(F, A, P, GR, 1.6, '5 4'); seg(F, C, P, GR, 2); eqm(F, A, P, 2); eqm(F, A, C, 2)
    ang(F, A, B, D, 20); ang(F, A, D, C, 25); ang(F, P, A, C, 22); ang(F, C, P, A, 24)
    F.t(A[0] - 10, A[1] - 6, '$A$'); F.t(B[0] - 12, B[1] + 6, '$B$'); F.t(C[0] + 12, C[1] + 6, '$C$'); F.t(D[0], 234, '$D$'); F.t(P[0], P[1] - 8, '$F$', a='s')
    F.num(D[0] - 1, 180, 1); F.num(C[0] - 4, 132, 2); F.num(204, 92, 3)

@fig('geom-area', 196, cap='左は高さが同じ。右は角 A が同じ。')
def _(F):
    A, B, C, D = (84, 36), (20, 160), (180, 160), (80, 160); F.pg([A, B, D], 'body', None); tri(F, A, B, C); seg(F, A, D, w=2.2); F.num(20, 40, 1)
    F.t(84, 24, '$A$'); F.t(12, 176, '$B$'); F.t(80, 180, '$D$'); F.t(188, 176, '$C$')
    A, B, C = (290, 36), (220, 160), (380, 160); D, E = mix(A, B, .45), mix(A, C, .75); F.pg([A, D, E], 'body', None); tri(F, A, B, C); seg(F, D, E); seg(F, A, D, w=TH); seg(F, A, E, w=TH); ang(F, A, D, E, 20)
    F.t(290, 24, '$A$'); F.t(212, 176, '$B$'); F.t(388, 176, '$C$'); lab(F, D, E, '$D$', 12); lab(F, E, D, '$E$', 13); F.num(256, 48, 2); F.num(346, 78, 3)

@fig('geom-triangle-ineq', 224, cap='底辺の両端から、残りの2辺を回して近づける。')
def _(F):
    B, C = (60, 170), (320, 170); seg(F, B, C, w=TH); r1, r2 = 150, 170
    F.arc(*B, r1, 0, 82, GR, 1.4, dash='5 4'); F.arc(*C, r2, 98, 180, GR, 1.4, dash='5 4')
    x = (r1**2 - r2**2 + 260**2) / 520; A = (60 + x, 170 - sqrt(r1**2 - x*x)); seg(F, B, A); seg(F, C, A); F.dot(*A)
    F.num(190, 190, 1); F.t(206, 195, 'いちばん長い辺', a='s', z=13); side(F, B, A, '$c$', 14); side(F, A, C, '$b$', 14); F.t(148, 194, '$a$'); F.num(88, 92, 2); F.num(A[0] + 2, A[1] - 24, 3)

@fig('geom-ceva', 250, cap='1点 O で交わると、三角形は3つに分かれる。')
def _(F):
    A, B, C = (170, 24), (40, 214), (350, 214); O = (180, 142); D, E_, G = inter(A, O, B, C), inter(B, O, C, A), inter(C, O, A, B)
    F.pg([O, A, B], 'body', None); tri(F, A, B, C); [seg(F, p, q, w=1.7) for p, q in ((A, D), (B, E_), (C, G))]; [seg(F, O, p, w=2.6) for p in (A, B, C)]; F.dot(*O)
    F.t(170, 16, '$A$'); F.t(28, 220, '$B$'); F.t(364, 220, '$C$'); F.t(D[0] - 13, 233, '$D$'); lab(F, E_, B, '$E$', 13); lab(F, G, C, '$F$', 13); F.t(196, 160, '$O$')
    F.num(D[0] + 12, 229, 1); F.num(E_[0] + 32, E_[1] - 2, 2); F.num(G[0] - 32, G[1] - 6, 3); F.t(122, 132, 'ア', b=True); F.t(206, 192, 'イ', b=True); F.t(212, 92, 'ウ', b=True)

@fig('geom-menelaus', 250, cap='3つの頂点から、横切る直線へ垂線を下ろす。')
def _(F):
    A, B, C = (120, 26), (50, 178), (250, 178); P, R = mix(B, C, 1.42), mix(A, B, .6); Q = inter(P, R, A, C); L, M = ext(P, R, 40), ext(R, P, 14)
    tri(F, A, B, C); seg(F, C, P, GR, 1.6, '5 4'); seg(F, L, M, w=TH); H = [foot(p, L, M) for p in (A, B, C)]
    for p, h, s, k in zip((A, B, C), H, '$x$ $y$ $z$'.split(), (13, 13, -13)): seg(F, p, h, GR, 1.8, '4 3'); rt(F, h, p, M, 7); side(F, p, h, s, k, b=True)
    F.t(120, 18, '$A$'); F.t(40, 194, '$B$'); F.t(250, 197, '$C$'); F.t(P[0] + 4, 198, '$P$'); F.dot(*P).dot(*Q).dot(*R); F.t(Q[0] + 9, Q[1] - 8, '$Q$', a='s'); F.t(R[0] - 14, R[1] - 12, '$R$')
    F.num(300, 126, 1); F.num(A[0] + 50, 60, 2); F.num(160, 222, 3); F.t(176, 227, '比は垂線の比', a='s', z=13)

@fig('geom-inscribed', 262, cap='同じ弧 AB を、中心・円周・反対側の円周から見る。')
def _(F):
    O = (180, 126); r = 104; A, B, P, Q = on(*O, r, 215), on(*O, r, 325), on(*O, r, 75), on(*O, r, 255); F.c(*O, r, 'none', GR, 1.6)
    F.pg([O, A, B], 'body', None); F.pl([A, O, B], K, TH); F.pl([A, P, B], K, 2.2); F.pl([A, Q, B], GR, 1.6, '5 4'); F.dot(*O); ang(F, P, A, B, 24); ang(F, O, A, B, 18); ang(F, Q, A, B, 16)
    lab(F, A, O, '$A$'); lab(F, B, O, '$B$'); lab(F, P, O, '$P$'); lab(F, Q, O, '$Q$', 14); F.t(166, 120, '$O$'); F.num(180, 162, 1); F.num(193, 66, 2); F.num(118, 232, 3)

@fig('geom-tangent', 250, cap='接点 A を通る直径 AD を引く。')
def _(F):
    O = (210, 118); r = 94; A, D, B, C = on(*O, r, 270), on(*O, r, 90), on(*O, r, 340), on(*O, r, 140); F.c(*O, r, 'none', GR, 1.6); F.l(60, A[1], 370, A[1], K, 2.2)
    seg(F, A, B, w=TH); F.pl([A, D, B], K, 1.9); F.pl([A, C, B], GR, 1.6, '5 4'); ang(F, A, (370, A[1]), B, 28, double=True); ang(F, D, A, B, 26, double=True); ang(F, C, A, B, 24); rt(F, B, D, A, 8); rt(F, A, D, (60, A[1]), 9); F.dot(*O, r=3)
    F.t(210, 232, '$A$'); F.t(210, 16, '$D$'); lab(F, B, O, '$B$'); lab(F, C, O, '$C$'); F.t(362, 204, '$T$'); F.num(262, 200, 1); F.num(192, 130, 2); F.num(232, 58, 3)

@fig('geom-power', 250, cap='円の中の点 P で、2本の弦が交わる。')
def _(F):
    O = (200, 124); r = 104; A, B, C, D = on(*O, r, 160), on(*O, r, 335), on(*O, r, 228), on(*O, r, 50); P = inter(A, B, C, D); F.c(*O, r, 'none', GR, 1.6)
    F.pg([P, A, C], 'body', None).pg([P, D, B], 'body', None); seg(F, A, B); seg(F, C, D); seg(F, A, C, w=1.8); seg(F, D, B, w=1.8); F.dot(*P); ang(F, A, B, C, 24); ang(F, D, C, B, 24)
    [lab(F, p, O, f'${s}$') for p, s in ((A, 'A'), (B, 'B'), (C, 'C'), (D, 'D'))]; F.t(P[0] + 2, P[1] - 12, '$P$'); F.num(P[0] - 2, P[1] + 22, 1); F.num(A[0] + 30, A[1] + 24, 2); F.num(D[0] + 14, D[1] + 50, 3)

@fig('geom-ptolemy', 256, cap='BD の上に、∠BAE＝∠CAD となる点 E をとる。')
def _(F):
    O = (190, 126); r = 106; A, B, C, D = on(*O, r, 118), on(*O, r, 200), on(*O, r, 325), on(*O, r, 40); F.c(*O, r, 'none', GR, 1.6)
    t = math.atan2(B[1] - A[1], B[0] - A[0]); g = lambda p: math.atan2(p[1] - A[1], p[0] - A[0]); e = t - (g(C) - g(D)); E_ = inter(A, (A[0] + cos(e), A[1] + sin(e)), B, D)
    F.pg([A, B, E_], 'body', None); F.pl([A, B, C, D, A], K, 1.9); seg(F, A, C); seg(F, B, D); seg(F, A, E_, w=TH); F.dot(*E_); ang(F, A, B, E_, 24); ang(F, A, C, D, 28)
    [lab(F, p, O, f'${s}$') for p, s in ((A, 'A'), (B, 'B'), (C, 'C'), (D, 'D'))]; F.t(E_[0] + 4, E_[1] + 20, '$E$'); F.num(E_[0] + 26, E_[1] + 14, 1); F.num(B[0] + 38, B[1] - 34, 2); F.num(D[0] - 26, D[1] - 4, 3)

@fig('geom-two-circles', 232, cap='小さい円の中心から、接線に平行な線を引く。')
def _(F):
    y = 196; r, s = 78, 38; O, Q = (112, y - r), (300, y - s); F.c(*O, r, 'none', GR, 1.6).c(*Q, s, 'none', GR, 1.6); F.l(40, y, 370, y, K, 2.2); H = (112, y - s); F.pg([O, H, Q], 'body', None)
    seg(F, O, Q, w=TH); seg(F, O, (112, y)); seg(F, Q, (300, y)); seg(F, H, Q, K, 2, '5 4'); rt(F, H, O, Q); rt(F, (112, y), O, (300, y)); rt(F, (300, y), Q, (112, y)); F.dot(*O).dot(*Q)
    F.t(100, 112, '$O$'); F.t(314, 154, '$O′$'); F.num(206, 122, 1); F.t(222, 122, '$d$', b=True); F.num(84, 178, 2); F.t(98, 144, '$r−r′$', a='e', b=True); F.num(190, 174, 3); F.t(316, 182, '$r′$', a='s')

@fig('geom-solid', 214, cap='立方体で数える。1本の辺は、2つの面が分け合う。')
def _(F):
    x, y, a, u, v = 70, 72, 108, 44, 36; f = [(x, y), (x + a, y), (x + a, y + a), (x, y + a)]; b = [(p + u, q - v) for p, q in f]
    F.pg(f, 'body', None); F.pl(f + [f[0]], K, 2.2); F.pl([f[0], b[0], b[1], b[2], f[2]], K, 2.2); seg(F, f[1], b[1]); F.pl([f[3], b[3], b[2]], GR, 1.4, '5 4'); seg(F, b[0], b[3], GR, 1.4, '5 4'); seg(F, f[1], f[2], w=5); F.dot(*f[1], r=5.5)
    F.num(120, 126, 1); F.num(x + a - 16, 148, 2); F.num(x + a - 14, 88, 3)
    for k, yy, s, q in ((1, 56, '面の辺を全部数える', '4×6＝24'), (2, 110, '2つの面で1本', '24÷2＝12'), (3, 164, '3つの面で1つ', '24÷3＝8')): F.t(240, yy, s, a='s', c=GR, z=13); F.t(240, yy + 21, q, a='s', b=True)

@fig('geom-construct', 222, cap='1 と a をつないだ線分を、直径にする。')
def _(F):
    A, B = (60, 178), (340, 178); C = (130, 178); r = 140; h = sqrt(70 * 210); D = (130, 178 - h); F.arc(200, 178, r, 0, 180, GR, 1.6); F.pg([A, C, D], 'body', None); seg(F, A, B); F.pl([A, D, B], K, 1.7); seg(F, C, D, w=TH); rt(F, C, D, B); rt(F, D, A, B, 8); F.dot(200, 178, r=3)
    F.t(50, 194, '$A$'); F.t(352, 194, '$B$'); F.t(130, 198, '$C$'); F.t(124, D[1] - 9, '$D$'); F.t(95, 198, '1', b=True); F.t(236, 198, '$a$', b=True); F.num(290, 194, 1); F.num(306, 74, 2); F.num(146, 120, 3)

@fig('x-bis', 216, cap='AB＝8、BC＝7、CA＝6。内心を I とする')
def _(F):
    k = 34; B, C = (76, 180), (76 + 7 * k, 180); x = (64 + 49 - 36) / 14; A = (76 + x * k, 180 - sqrt(64 - x * x) * k * .8); D = (76 + 4 * k, 180); I = mix(A, D, 2 / 3); tri(F, A, B, C); seg(F, A, D, w=TH); seg(F, B, I, w=1.7); seg(F, C, I, w=1.7); F.dot(*I)
    F.t(A[0], A[1] - 9, '$A$'); F.t(64, 186, '$B$'); F.t(C[0] + 13, 186, '$C$'); F.t(D[0], 200, '$D$'); F.t(I[0] + 13, I[1] - 6, '$I$'); side(F, B, A, '8', 14, b=True); side(F, A, C, '6', 14, b=True)

@fig('x-cev', 236, cap='AP：PB＝1：2、AQ：QC＝3：2')
def _(F):
    A, B, C = (170, 24), (50, 204), (350, 204); P, Q = mix(A, B, 1 / 3), mix(A, C, 3 / 5); O = inter(B, Q, C, P); R = inter(A, O, B, C); tri(F, A, B, C); [seg(F, p, q, w=1.9) for p, q in ((A, R), (B, Q), (C, P))]; [F.dot(*p) for p in (O, P, Q, R)]
    F.t(170, 16, '$A$'); F.t(38, 210, '$B$'); F.t(364, 210, '$C$'); lab(F, P, Q, '$P$', 13); lab(F, Q, P, '$Q$', 14); F.t(R[0], 224, '$R$'); F.t(O[0] - 3, O[1] - 10, '$O$')

@fig('x-tri', 176, cap='3辺が x、x＋1、x＋2')
def _(F):
    B, C = (90, 140), (320, 140); A = (170, 40); tri(F, A, B, C); side(F, B, A, '$x$', 16, b=True); side(F, A, C, '$x$＋1', 24, b=True); F.t(205, 162, '$x$＋2', b=True)

@fig('x-foot', 236, cap='∠A＝50°、∠B＝70°。E、F は垂線の足')
def _(F):
    B, C = (70, 206), (310, 206); a = 240; c = a * sin(rad(60)) / sin(rad(50)); A = on(*B, c, 70); s = 180 / (206 - A[1]); A = (70 + (A[0] - 70) * s + 20, 26); B, C = (90, 206), (90 + 240 * s, 206); E_, G = foot(B, A, C), foot(C, A, B)
    tri(F, A, B, C); seg(F, B, E_, w=1.8); seg(F, C, G, w=1.8); seg(F, E_, G, w=TH); rt(F, E_, B, C, 8); rt(F, G, C, B, 8); F.t(A[0], 18, '$A$'); F.t(78, 214, '$B$'); F.t(C[0] + 12, 214, '$C$'); F.t(E_[0] + 14, E_[1], '$E$'); F.t(G[0] - 13, G[1], '$F$')

@fig('x-incirc', 192, cap='∠C＝90°、AC＝12、BC＝5。円は3辺に接する')
def _(F):
    k = 23; C, A, B = (60, 156), (60 + 12 * k, 156), (60, 156 - 5 * k); r = 2 * k; I = (60 + r, 156 - r); tri(F, A, B, C); F.c(*I, r, 'body', K, 2); F.dot(*I, r=3); T = foot(I, A, B); [F.dot(*p) for p in (T, (60 + r, 156), (60, 156 - r))]; F.t(48, 162, '$C$'); F.t(A[0] + 12, 162, '$A$'); F.t(48, B[1], '$B$'); F.t(210, 176, '12', b=True); F.t(42, 106, '5', b=True); F.t(T[0] + 8, T[1] - 8, '$R$', a='s'); rt(F, C, A, B)

@fig('x-pow', 228, cap='PA＝4、AB＝5。PT は接線、円の半径は 8')
def _(F):
    k = 13; O = (270, 114); P = (270 - 10 * k, 114); r = 8 * k; F.c(*O, r, 'none', GR, 1.8); F.dot(*O, r=3).dot(*P)
    d = sqrt(64 - 6.25) * k; h = math.asin(d / (10 * k)); u = (cos(h), sin(h)); A = (P[0] + 4 * k * u[0], P[1] + 4 * k * u[1]); B = (P[0] + 9 * k * u[0], P[1] + 9 * k * u[1]); t = math.asin(.8); T = (P[0] + 6 * k * cos(t), P[1] - 6 * k * sin(t))
    seg(F, P, B); seg(F, P, T, w=TH); F.dot(*A).dot(*B).dot(*T); F.t(P[0] - 13, 119, '$P$'); F.t(O[0] + 14, 119, '$O$'); lab(F, T, O, '$T$'); F.t(A[0] - 14, A[1] + 8, '$A$'); F.t(B[0] + 2, B[1] + 20, '$B$'); side(F, P, A, '4', -13, b=True); side(F, A, B, '5', -13, b=True)

@fig('x-ext', 222, cap='半径6と半径2の円が外接。直線は2つの円に接する')
def _(F):
    k = 14.5; y = 196; O, Q = (130, y - 6 * k), (130 + sqrt(48) * k, y - 2 * k); F.c(*O, 6 * k, 'none', K, 2).c(*Q, 2 * k, 'none', K, 2); F.l(30, y, 380, y, K, TH); F.dot(*O).dot(*Q); F.t(130, O[1] - 10, '$O$'); F.t(Q[0] + 4, Q[1] - 8, '$O′$', a='s'); F.dot(130, y).dot(Q[0], y); F.t(130, 214, '$S$'); F.t(Q[0], 214, '$T$')

@fig('x-oct', 226, cap='1辺が2の立方体。6つの面の中心を結ぶ')
def _(F):
    x, y, a, u, v = 112, 66, 126, 52, 40; f = [(x, y), (x + a, y), (x + a, y + a), (x, y + a)]; b = [(p + u, q - v) for p, q in f]; F.pl(f + [f[0]], GR, 1.6); F.pl([f[0], b[0], b[1], b[2], f[2]], GR, 1.6); seg(F, f[1], b[1], GR, 1.6); F.pl([f[3], b[3], b[2]], GR, 1.2, '5 4'); seg(F, b[0], b[3], GR, 1.2, '5 4')
    m = lambda *p: (sum(q[0] for q in p) / 4, sum(q[1] for q in p) / 4); Fr, Bk, L, R_, U, D = m(*f), m(*b), m(f[0], f[3], b[0], b[3]), m(f[1], f[2], b[1], b[2]), m(f[0], f[1], b[0], b[1]), m(f[2], f[3], b[2], b[3])
    F.pg([U, L, D, R_], 'body', None); F.pl([L, Bk, R_], GR, 1.3, '4 3'); seg(F, U, Bk, GR, 1.3, '4 3'); seg(F, D, Bk, GR, 1.3, '4 3'); F.pl([U, L, D, R_, U], K, 2.2); F.pl([L, Fr, R_], K, 2.2); seg(F, U, Fr); seg(F, D, Fr); [F.dot(*p) for p in (Fr, L, R_, U, D)]; F.t(x + a / 2, y + a + 20, '2', b=True)
