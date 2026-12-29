"""物理の図を描く部品。横400で考え、文字は13px以上。色は CSS の変数（明暗の両方に合わせる）。
色の約束：力＝赤、速度＝青、加速度＝橙、長さ・位置や補助線＝灰、物体＝薄い青、強調＝緑。
文字の書き方：'$v_0$ = 4 m/s' の $…$ の中は斜体。_x ^2 _{ab} で下付き・上付き。"""
import math, re, unicodedata
from html import escape
R, B, A, G, P = 'red', 'blue', 'amb', 'grn', 'pur'
INK, SUB, LINE, BODY, BG = 'ink', 'sub', 'line', 'body', 'figbg'
sin, cos, tan, pi, sqrt, exp = math.sin, math.cos, math.tan, math.pi, math.sqrt, math.exp

def n(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s
def col(c): return 'none' if c == 'none' else f'var(--{c})'
def sty(fill='none', stroke=None, w=2, dash=None, op=None):
    s = f'fill:{col(fill)}'
    if stroke: s += f';stroke:{col(stroke)};stroke-width:{w}'
    if dash: s += f';stroke-dasharray:{dash}'
    if op is not None: s += f';fill-opacity:{op}'
    return f' style="{s}"'

def runs(s):
    """文字列を (文字, 斜体か, 位置) の並びに分ける。位置は '' '_' '^'"""
    out, it = [], False
    i = 0
    while i < len(s):
        c = s[i]
        if c == '$': it = not it; i += 1; continue
        if c in '_^' and it or (c in '_^' and i + 1 < len(s) and s[i+1] == '{'):
            if s[i+1] == '{': j = s.index('}', i); out.append((s[i+2:j], it, c)); i = j + 1
            else: out.append((s[i+1], it, c)); i += 2
            continue
        if out and out[-1][1] == it and out[-1][2] == '': out[-1] = (out[-1][0] + c, it, '')
        else: out.append((c, it, ''))
        i += 1
    return out
def cw(c): return .95 if c in '½×÷' else .8 if c == '−' else 1.0 if unicodedata.east_asian_width(c) in 'FWA' and c not in '−×÷°θαβγλμωρφπΔΩνεστ·′' else (.32 if c in " .,:;|il'" else .57)
def tw(s, size): return sum(sum(cw(c) for c in t) * size * (.72 if p else 1) for t, _, p in runs(s))

class Fig:
    def __init__(self, h=230, w=400, label=''):
        self.w, self.h, self.label, self.o, self.tb, self.ln, self.bad = w, h, label, [], [], [], []
    def raw(self, s): self.o.append(s); return self
    # --- 文字
    def t(self, x, y, s, c=INK, a='m', z=14, b=False, halo=True, ok=False):
        for k, l in enumerate(str(s).split('\n')):
            yy = y + k * z * 1.35
            d, body = 0, ''
            for txt, it, pos in runs(l):
                nd = {'': 0, '_': .24, '^': -.36}[pos] * z
                at = f' dy="{n(nd-d)}"' if abs(nd - d) > .01 else ''
                d = nd
                if pos: at += f' font-size="{n(z*.72)}"'
                if it: at += ' class="i"'
                body += f'<tspan{at}>{escape(txt, False)}</tspan>' if at else escape(txt, False)
            anc = {'m': 'middle', 's': 'start', 'e': 'end'}[a]
            self.o.append(f'<text x="{n(x)}" y="{n(yy)}" font-size="{z}" text-anchor="{anc}"{" font-weight=%s700%s" % (chr(34), chr(34)) if b else ""}{" class=%sh%s" % (chr(34), chr(34)) if halo else ""} style="fill:{col(c)}">{body}</text>')
            w = tw(l, z); x0 = {'m': x - w / 2, 's': x, 'e': x - w}[a]
            bx = (x0, yy - z * .8, x0 + w, yy + z * .14)
            if z < 13: self.bad.append(f'小さい文字: {l}')
            if bx[0] < 3 or bx[2] > self.w - 3 or bx[1] < 1 or bx[3] > self.h - 2: self.bad.append(f'はみ出し: {l} {bx[0]:.0f}..{bx[2]:.0f} y{bx[1]:.0f}..{bx[3]:.0f}')
            if not ok:
                for c2, u in self.tb:
                    if min(bx[2], c2[2]) - max(bx[0], c2[0]) > 1 and min(bx[3], c2[3]) - max(bx[1], c2[1]) > 1.5: self.bad.append(f'文字の重なり: {l} / {u}')
            self.tb.append((bx, '' if ok else l))
        return self
    # --- 線と形
    def l(self, x1, y1, x2, y2, c=INK, w=2, dash=None, chk=True):
        self.o.append(f'<path d="M{n(x1)} {n(y1)}L{n(x2)} {n(y2)}"{sty("none", c, w, dash)}/>')
        if chk: self.ln.append((x1, y1, x2, y2))
        for x, y in ((x1, y1), (x2, y2)):
            if not (0 <= x <= self.w and 0 <= y <= self.h): self.bad.append(f'線が枠の外: ({x:.0f},{y:.0f})')
        return self
    def d(self, x1, y1, x2, y2, c=SUB): return self.l(x1, y1, x2, y2, c, 1.4, '5 4')
    def path(self, d, c=INK, w=2, fill='none', dash=None, op=None):
        self.o.append(f'<path d="{d}"{sty(fill, c, w, dash, op)}/>'); return self
    def pl(self, pts, c=INK, w=2.4, dash=None, chk=True):
        self.o.append(f'<polyline points="{" ".join(n(x)+","+n(y) for x, y in pts)}"{sty("none", c, w, dash)}/>')
        if chk: self.ln += [(*p, *q) for p, q in zip(pts, pts[1:])]
        return self
    def pg(self, pts, fill=BODY, c=None, w=1.6, op=None):
        self.o.append(f'<polygon points="{" ".join(n(x)+","+n(y) for x, y in pts)}"{sty(fill, c, w, None, op)}/>'); return self
    def r(self, x, y, w, h, fill=BODY, c=INK, sw=1.8, rx=3, op=None, dash=None):
        self.o.append(f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" rx="{rx}"{sty(fill, c, sw, dash, op)}/>'); return self
    def c(self, x, y, r, fill=BODY, c=INK, w=1.8, op=None, dash=None):
        self.o.append(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}"{sty(fill, c, w, dash, op)}/>'); return self
    def dot(self, x, y, c=INK, r=4): return self.c(x, y, r, c, None)
    def el(self, x, y, rx, ry, fill=BODY, c=INK, w=1.8, op=None, dash=None):
        self.o.append(f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(rx)}" ry="{n(ry)}"{sty(fill, c, w, dash, op)}/>'); return self
    def head(self, x, y, ang, c, s=9):
        ca, sa = cos(ang), sin(ang)
        p = [(x, y)] + [(x - s * ca - dy * sa, y - s * sa + dy * ca) for dy in (-s * .5, s * .5)]
        return self.pg(p, c)
    def a(self, x1, y1, x2, y2, c=R, w=2.6, lab=None, dx=0, dy=0, an='m', dash=None, both=False, s=9, z=14):
        """矢印。lab は先端から (dx,dy) ずらして置く"""
        th = math.atan2(y2 - y1, x2 - x1); k = s * .8
        self.l(x1 + (k * cos(th) if both else 0), y1 + (k * sin(th) if both else 0), x2 - k * cos(th), y2 - k * sin(th), c, w, dash)
        self.head(x2, y2, th, c, s)
        if both: self.head(x1, y1, th + pi, c, s)
        if lab: self.t(x2 + dx, y2 + dy, lab, c, an, z)
        return self
    def dim(self, x1, y1, x2, y2, lab, dx=0, dy=0, an='m', c=SUB):
        """寸法線（両矢印）。文字は中点から (dx,dy)"""
        self.a(x1, y1, x2, y2, c, 1.4, both=True, s=7)
        return self.t((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, lab, c if c != SUB else INK, an)
    def arc(self, x, y, r, a1, a2, c=SUB, w=1.5, lab=None, lr=None, arrow=False, z=14, dash=None, lc=None):
        """角の弧（度、反時計回りが正）"""
        p, q = math.radians(a1), math.radians(a2)
        X = lambda t, rr=r: (x + rr * cos(t), y - rr * sin(t))
        x1, y1 = X(p); e = q - (math.copysign(7 / r, q - p) if arrow else 0); x2, y2 = X(e)
        self.path(f'M{n(x1)} {n(y1)}A{n(r)} {n(r)} 0 {int(abs(a2-a1)>180)} {0 if a2>a1 else 1} {n(x2)} {n(y2)}', c, w, dash=dash)
        if arrow:
            xe, ye = X(q); s = 1 if a2 > a1 else -1
            self.head(xe, ye, math.atan2(-cos(q) * s, -sin(q) * s) + s * .12, c, 8)
        if lab:
            m = (p + q) / 2; rr = lr or r + 13
            self.t(x + rr * cos(m), y - rr * sin(m) + 5, lab, lc or (c if c != SUB else INK), z=z)
        return self
    # --- 物理の小物
    def floor(self, x1, x2, y, c=SUB, up=False):
        self.l(x1, y, x2, y, INK, 2); s = -1 if up else 1
        for k in range(int(x1) + 8, int(x2) + 1, 12): self.l(k, y, k - 7, y + 7 * s, c, 1.1, chk=False)
        return self
    def wall(self, x, y1, y2, left=True):
        self.l(x, y1, x, y2, INK, 2); s = -1 if left else 1
        for k in range(int(y1) + 4, int(y2) - 2, 12): self.l(x, k, x + 7 * s, k + 7, SUB, 1.1, chk=False)
        return self
    def box(self, x, y, w, h, lab='', ang=0, fill=BODY, c=INK, z=14, lc=INK):
        """(x,y) は底面の中央。ang 度だけ反時計回りに傾ける"""
        self.o.append(f'<g transform="translate({n(x)},{n(y)}) rotate({n(-ang)})"><rect x="{n(-w/2)}" y="{n(-h)}" width="{n(w)}" height="{n(h)}" rx="3"{sty(fill, c, 1.8)}/></g>')
        if lab:
            t = math.radians(ang); self.t(x - h / 2 * sin(t), y - h / 2 * cos(t) + 5, lab, lc, z=z, halo=False)
        return self
    def spring(self, x1, y1, x2, y2, k=7, amp=7, c=INK, w=1.8):
        L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L; e = min(9, L * .12)
        p = [(x1, y1), (x1 + ux * e, y1 + uy * e)]
        for i in range(2 * k):
            s = e + (L - 2 * e) * (i + .5) / (2 * k); g = amp * (1 if i % 2 else -1)
            p.append((x1 + ux * s - uy * g, y1 + uy * s + ux * g))
        p += [(x2 - ux * e, y2 - uy * e), (x2, y2)]
        return self.pl(p, c, w, chk=False)
    def slope(self, x0, y0, L, ang, lab='$θ$', flip=False, fill='soft'):
        """直角三角の斜面。(x0,y0) は角のある下の端。flip で左右反転。返り値は 斜面上の点を返す関数 P(s, h)"""
        t = math.radians(ang); s = -1 if flip else 1
        x1, y1 = x0 + s * L * cos(t), y0 - L * sin(t)
        self.pg([(x0, y0), (x1, y1), (x1, y0)], fill, INK, 2)
        if lab:
            if flip: self.arc(x0, y0, 30, 180, 180 - ang, lab=lab, lr=44)
            else: self.arc(x0, y0, 30, 0, ang, lab=lab, lr=44)
        return lambda q, hh=0: (x0 + s * (q * cos(t) - hh * sin(t)), y0 - q * sin(t) - hh * cos(t))
    def person(self, x, y, s=1, c=INK):
        """足もとが (x,y)"""
        self.c(x, y - 40 * s, 6 * s, BODY, c, 1.8); self.l(x, y - 34 * s, x, y - 15 * s, c, 2, chk=False)
        for a_, b_ in ((-7, 0), (7, 0)): self.l(x, y - 15 * s, x + a_ * s, y, c, 2, chk=False)
        for a_ in (-8, 8): self.l(x, y - 30 * s, x + a_ * s, y - 20 * s, c, 2, chk=False)
        return self
    def car(self, x, y, w=70, lab='', c=INK, fill=BODY):
        """車輪の底の中央が (x,y)"""
        self.r(x - w / 2, y - 26, w, 18, fill, c)
        for s in (-1, 1): self.c(x + s * w * .3, y - 6, 6, BG, c)
        if lab: self.t(x, y - 12, lab, halo=False)
        return self
    def pill(self, x, y, s, c=B, z=13):
        w = tw(s, z) + 16; self.r(x - w / 2, y - 12, w, 22, c, None, rx=11)
        return self.t(x, y + 4, s, BG, z=z, b=True, halo=False)
    def num(self, x, y, k):
        """図の下の説明 ①②③ と同じ番号の丸。(x,y) は丸の中心"""
        self.c(x, y, 9.5, 'ac', BG, 1.6); return self.t(x, y + 4.8, str(k), 'paper', z=13, b=True, halo=False, ok=True)
    def note(self, x, y, s, c=G, z=14, a='m'): return self.t(x, y, s, c, a, z, True)
    # --- 書き出し
    def lint(self):
        bad = list(self.bad)
        for (x0, y0, x1, y1), s in self.tb:
            if self.h and s:
                for a_, b_, c_, d_ in self.ln:
                    if cross(a_, b_, c_, d_, x0 + 2, y0 + 2, x1 - 2, y1 - 1): bad.append(f'線が文字を通る: {s} ({a_:.0f},{b_:.0f})-({c_:.0f},{d_:.0f})'); break
        return bad
    def svg(self):
        return f'<svg class="fig" viewBox="0 0 {self.w} {self.h}" role="img" aria-label="{escape(self.label)}">' + ''.join(self.o) + '</svg>'

def cross(x1, y1, x2, y2, l, t, r, b):
    """線分が長方形を通るか（Liang–Barsky）"""
    dx, dy, u, v = x2 - x1, y2 - y1, 0., 1.
    for p, q in ((-dx, x1 - l), (dx, r - x1), (-dy, y1 - t), (dy, b - y1)):
        if p == 0:
            if q < 0: return False
        else:
            k = q / p
            if p < 0: u = max(u, k)
            else: v = min(v, k)
    return u < v

class Plot:
    """グラフ。box=(左,上,右,下) に x:[x0,x1] y:[y0,y1] を割り当てる"""
    def __init__(self, F, box, xr, yr, xl='', yl='', xt=(), yt=(), grid=False, xly=None):
        self.F, self.b, self.xr, self.yr = F, box, xr, yr
        L, T, Rr, Bo = box
        ox, oy = self.X(min(max(0, xr[0]), xr[1])), self.Y(min(max(0, yr[0]), yr[1]))
        for v in xt:
            v, s = v if isinstance(v, tuple) else (v, f'{v:g}'.replace('-', '−'))
            if grid: F.l(self.X(v), T, self.X(v), Bo, LINE, 1, chk=False)
            else: F.l(self.X(v), oy - 3, self.X(v), oy + 3, INK, 1.4, chk=False)
            if s: F.t(self.X(v), oy + 17, s, z=13)
        for v in yt:
            v, s = v if isinstance(v, tuple) else (v, f'{v:g}'.replace('-', '−'))
            if grid: F.l(L, self.Y(v), Rr, self.Y(v), LINE, 1, chk=False)
            else: F.l(ox - 3, self.Y(v), ox + 3, self.Y(v), INK, 1.4, chk=False)
            if s: F.t(ox - 7, self.Y(v) + 5, s, a='e', z=13)
        F.a(L - 4, oy, Rr + 12, oy, INK, 1.6, s=7); F.a(ox, Bo + 4, ox, T - 12, INK, 1.6, s=7)
        if xl: F.t(Rr + 12, oy + (xly if xly is not None else -8), xl, a='e', z=13)
        if yl: F.t(ox + 8, T - 4, yl, a='s', z=13)
    def X(self, x): return self.b[0] + (x - self.xr[0]) / (self.xr[1] - self.xr[0]) * (self.b[2] - self.b[0])
    def Y(self, y): return self.b[3] - (y - self.yr[0]) / (self.yr[1] - self.yr[0]) * (self.b[3] - self.b[1])
    def f(self, fn, a=None, b=None, c=B, w=2.6, k=80, dash=None):
        a = self.xr[0] if a is None else a; b = self.xr[1] if b is None else b
        self.F.pl([(self.X(a + (b - a) * i / k), self.Y(fn(a + (b - a) * i / k))) for i in range(k + 1)], c, w, dash); return self
    def pl(self, pts, c=B, w=2.6, dash=None): self.F.pl([(self.X(x), self.Y(y)) for x, y in pts], c, w, dash); return self
    def area(self, pts, c=B, op=.16): self.F.pg([(self.X(x), self.Y(y)) for x, y in pts], c, op=op); return self
    def dot(self, x, y, c=R, r=4): self.F.dot(self.X(x), self.Y(y), c, r); return self
    def g(self, x, y):
        ox, oy = self.X(min(max(0, self.xr[0]), self.xr[1])), self.Y(min(max(0, self.yr[0]), self.yr[1]))
        self.F.d(self.X(x), oy, self.X(x), self.Y(y)); self.F.d(ox, self.Y(y), self.X(x), self.Y(y)); return self
    def t(self, x, y, s, c=INK, a='m', dx=0, dy=0, z=14, b=False): self.F.t(self.X(x) + dx, self.Y(y) + dy, s, c, a, z, b); return self
    def a(self, x1, y1, x2, y2, c=R, **k): self.F.a(self.X(x1), self.Y(y1), self.X(x2), self.Y(y2), c, **k); return self
FIGS = {}
def fig(id, h=230, w=400, cap='', label=''):
    """関数の飾り。FIGS[id] = (描いた Fig, 図の下に置く説明)"""
    def deco(fn):
        F = Fig(h, w, label or re.sub(r'<[^>]+>|\\[()]', '', cap)[:80]); fn(F); FIGS.setdefault(id, []).append((F, cap)); return fn
    return deco
CH, ADD = {}, {}
def chapter(lead, core, cues):
    """章のとびら。lead＝一言、core＝[(見出し, 説明)]、cues＝[(問題文の言葉, 項目id)]"""
    CH.update(lead=lead, core=core, cues=cues)
def prob(id, q, a, k='問'): ADD.setdefault(id, []).append(dict(k=k, q=q, a=a))


def sn(F, x0, y0, L, A, a, b, c=B, w=2.8, ph=0, sg=1, dash=None):
    """x=a..b に正弦曲線。L 波長(px) ph 位相(rad)"""
    n = 90; pts = [(a + (b - a) * i / n, y0 - sg * A * math.sin(2 * math.pi * (a + (b - a) * i / n - x0) / L + ph)) for i in range(n + 1)]
    return F.path('M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts), c, w, dash=dash)


# --- 回路の記号。v=True で縦の導線の上に置く
def wire(F, *p, c=INK, w=2.2): return F.pl(list(p), c, w)
def res(F, x, y, l='', v=False, dx=None, dy=None, c=INK, a='m'):
    w, h = (14, 38) if v else (38, 14); F.r(x - w / 2, y - h / 2, w, h, BG, INK, 2.2, rx=0)
    if l: F.t(x + (0 if dx is None else dx), y + (-14 if dy is None else dy), l, c, a)
    return F
def _gap(F, x, y, v, g): return F.r(x - (9 if v else g), y - (g if v else 9), 18 if v else 2 * g, 2 * g if v else 18, BG, None, rx=0)
def bat(F, x, y, v=False, plus=1, l='', dx=0, dy=-22, c=INK, a='m'):
    """plus=1 で＋極（長い線）が右／上、−1 で左／下"""
    _gap(F, x, y, v, 4); s = plus * 4
    if v: F.l(x - 15, y - s, x + 15, y - s, INK, 2.2).l(x - 8, y + s, x + 8, y + s, INK, 5)
    else: F.l(x + s, y - 15, x + s, y + 15, INK, 2.2).l(x - s, y - 8, x - s, y + 8, INK, 5)
    return F.t(x + dx, y + dy, l, c, a) if l else F
def capa(F, x, y, v=False, l='', dx=0, dy=-22, c=INK, a='m'):
    _gap(F, x, y, v, 5)
    if v: F.l(x - 15, y - 5, x + 15, y - 5, INK, 3).l(x - 15, y + 5, x + 15, y + 5, INK, 3)
    else: F.l(x - 5, y - 15, x - 5, y + 15, INK, 3).l(x + 5, y - 15, x + 5, y + 15, INK, 3)
    return F.t(x + dx, y + dy, l, c, a) if l else F
def meter(F, x, y, l): return F.c(x, y, 14, BG).t(x, y + 5, l, halo=False, b=True, ok=True)
def chg(F, x, y, s, r=13, c=None): return F.c(x, y, r, c or (R if s in '+＋' else B), None, op=.9) .l(x - r * .5, y, x + r * .5, y, BG, 2.6) if s not in '+＋' else F.c(x, y, r, c or R, None, op=.9).l(x - r * .5, y, x + r * .5, y, BG, 2.6).l(x, y - r * .5, x, y + r * .5, BG, 2.6)
def outp(F, x, y, c=INK, r=8): return F.c(x, y, r, BG, c, 2).c(x, y, r * .3, c, None)          # 手前へ
def inp(F, x, y, c=INK, r=8): k = r * .62; return F.c(x, y, r, BG, c, 2).l(x - k, y - k, x + k, y + k, c, 2).l(x - k, y + k, x + k, y - k, c, 2)  # 奥へ
