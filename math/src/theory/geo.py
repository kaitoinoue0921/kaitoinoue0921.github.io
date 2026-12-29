"""図の共通の部品：点・線・角・辺の文字。白黒で考え、太い線＝いま見る所、灰色＝補助"""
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
def inter(a, b, c, d):
    """直線 ab と cd の交点"""
    x1, y1, x2, y2, x3, y3, x4, y4 = *a, *b, *c, *d; D = (x1-x2)*(y3-y4) - (y1-y2)*(x3-x4); t = ((x1-x3)*(y3-y4) - (y1-y3)*(x3-x4)) / D; return x1 + t*(x2-x1), y1 + t*(y2-y1)
def ext(p, q, d):
    """p から q へ向かい、q を d だけ越えた点"""
    L = dist(p, q); return q[0] + (q[0]-p[0]) / L * d, q[1] + (q[1]-p[1]) / L * d
def circ(a, b, c):
    """外接円の中心と半径"""
    ax, ay, bx, by, cx, cy = *a, *b, *c; d = 2*(ax*(by-cy)+bx*(cy-ay)+cx*(ay-by)); A, B, C = ax*ax+ay*ay, bx*bx+by*by, cx*cx+cy*cy
    o = (A*(by-cy)+B*(cy-ay)+C*(ay-by))/d, (A*(cx-bx)+B*(ax-cx)+C*(bx-ax))/d; return o, dist(o, a)
def inc(a, b, c):
    """内接円の中心と半径"""
    x, y, z = dist(b, c), dist(c, a), dist(a, b); s = x+y+z; o = (x*a[0]+y*b[0]+z*c[0])/s, (x*a[1]+y*b[1]+z*c[1])/s; return o, dist(o, foot(o, a, b))
def lab(F, p, o, s, d=13, **k):
    """点 p の名前を、o から見て外側へ d だけ離して置く"""
    L = dist(p, o) or 1; return F.t(p[0] + (p[0]-o[0])/L*d, p[1] + (p[1]-o[1])/L*d + 5, s, **k)
def eqm(F, p, q, k=1, s=5):
    """長さが等しい印（短い線 k 本）"""
    L = dist(p, q); u = (q[0]-p[0])/L, (q[1]-p[1])/L; m = mix(p, q, .5)
    for i in range(k):
        e = (i - (k-1)/2) * 5; x, y = m[0]+u[0]*e, m[1]+u[1]*e; F.l(x-u[1]*s, y+u[0]*s, x+u[1]*s, y-u[0]*s, K, 1.5, chk=False)
    return F
class Co:
    """縦と横の目盛りがそろった座標。原点 (ox, oy)、1目盛り k px。軸は x0..x1、y0..y1"""
    def __init__(self, F, ox, oy, k, x0, x1, y0, y1, ax=True, o=True, xl='$x$', yl='$y$'):
        self.F, self.o, self.k = F, (ox, oy), k; self.r = (x0, x1, y0, y1)
        if ax:
            F.a(*self.p(x0, 0), *self.p(x1, 0), GR, 1.3, s=7); F.a(*self.p(0, y0), *self.p(0, y1), GR, 1.3, s=7); F.t(self.p(x1, 0)[0] - 3, oy + 16, xl, GR, z=13); F.t(ox + 6, self.p(0, y1)[1] + 9, yl, GR, a='s', z=13)
            if o: F.t(ox - 9, oy + 15, '$O$', GR, z=13)
    def p(self, x, y): return self.o[0] + x * self.k, self.o[1] - y * self.k
    def f(self, fn, a, b, c=K, w=2.2, n=60, dash=None):
        self.F.pl([self.p(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)], c, w, dash); return self
    def s(self, a, b, c=K, w=2.2, dash=None): self.F.l(*self.p(*a), *self.p(*b), c, w, dash); return self
    def c(self, x, y, r, fill='none', c=K, w=2, **k): self.F.c(*self.p(x, y), r * self.k, fill, c, w, **k); return self
    def d(self, *q, r=4): [self.F.dot(*self.p(*z), r=r) for z in q]; return self
    def t(self, x, y, s, dx=0, dy=5, **k): X, Y = self.p(x, y); self.F.t(X + dx, Y + dy, s, **k); return self
    def g(self, x, y, lx='', ly=''):
        """軸へ下ろした点線と、その目盛り"""
        X, Y = self.p(x, y); self.F.d(X, self.o[1], X, Y); self.F.d(self.o[0], Y, X, Y)
        if lx: self.F.t(X, self.o[1] + 17, lx, z=13)
        if ly: self.F.t(self.o[0] - 8, Y + 5, ly, a='e', z=13)
        return self
    def pg(self, q, fill='body'): self.F.pg([self.p(*z) for z in q], fill, None); return self
    def n(self, x, y, k, dx=0, dy=0): X, Y = self.p(x, y); self.F.num(X + dx, Y + dy, k); return self
class Num:
    """数直線。v→x 座標。x(v)=ox+k*v"""
    def __init__(self, F, y, ox, k, a, b, ticks=(), arrow=True):
        self.F, self.y, self.ox, self.k = F, y, ox, k; F.a(self.x(a), y, self.x(b), y, GR, 1.6, s=7)
        for v in ticks:
            v, s = v if isinstance(v, tuple) else (v, f'{v:g}'.replace('-', '−')); F.l(self.x(v), y - 4, self.x(v), y + 4, GR, 1.5, chk=False)
            if s: F.t(self.x(v), y + 21, s, z=13)
    def x(self, v): return self.ox + self.k * v
    def dot(self, v, open=False, r=5): self.F.c(self.x(v), self.y, r, 'figbg' if open else K, K, 2); return self
    def seg(self, a, b, w=5, c=K): self.F.l(self.x(a), self.y, self.x(b), self.y, c, w, chk=False); return self
    def span(self, a, b_, h, s='', c=K, w=2, **k):
        """a から b までを、線の上 h の高さで結ぶ"""
        y = self.y - h; self.F.l(self.x(a), y, self.x(b_), y, c, w); self.F.l(self.x(a), y - 4, self.x(a), y + 4, c, 1.5, chk=False); self.F.l(self.x(b_), y - 4, self.x(b_), y + 4, c, 1.5, chk=False)
        if s: self.F.t((self.x(a) + self.x(b_)) / 2, y - 8, s, **k)
        return self
