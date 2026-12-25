#!/usr/bin/env python3
"""世界地図の図法・海峡・海の区分の図と、二酸化炭素の排出量を作り、../img/ と world.json に保存する。要 matplotlib・Pillow。
陸の形: Natural Earth(1:110m、パブリックドメイン。国境は描かない)。排出量: Our World in Data co2-data(元の資料は Global Carbon Project)。"""
import csv, io, json, math, urllib.request
from pathlib import Path
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
from matplotlib.path import Path as MPath
from matplotlib.patches import PathPatch, Circle, Rectangle
from PIL import Image
H = Path(__file__).parent; IMG = H.parent/"img"; RAW = "https://raw.githubusercontent.com/"
get = lambda u: urllib.request.urlopen(RAW+u).read()
FP = next(f.fname for f in fm.fontManager.ttflist if "Noto Sans CJK JP" in f.name); plt.rcParams["font.family"] = fm.FontProperties(fname=FP).get_name()
SEA, LAND, LINE, INK, RED, BLUE = "#dce9f2", "#c9c4a8", "#9aa7b4", "#18202d", "#b8431f", "#2445a0"
R = 6371; TYO = (35.7, 139.7)
PLACE = {"A": ("サンフランシスコ", 37.8, -122.4), "B": ("ブエノスアイレス", -34.6, -58.4), "C": ("シドニー", -33.9, 151.2), "D": ("ナイロビ", -1.3, 36.8)}
STR = {"A": ("マラッカ海峡", 2.5, 101.3), "B": ("ホルムズ海峡", 26.6, 56.3), "C": ("スエズ運河", 30.5, 32.4), "D": ("パナマ運河", 9.1, -79.7)}
rings = [r for f in json.loads(get("nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson"))["features"]
         for p in ([f["geometry"]["coordinates"]] if f["geometry"]["type"] == "Polygon" else f["geometry"]["coordinates"]) for r in p[:1]]

def dist_dir(a, b):
    a1, o1, a2, o2 = map(math.radians, (*a, *b))
    d = math.acos(math.sin(a1)*math.sin(a2)+math.cos(a1)*math.cos(a2)*math.cos(o2-o1))
    t = math.atan2(math.sin(o2-o1)*math.cos(a2), math.cos(a1)*math.sin(a2)-math.sin(a1)*math.cos(a2)*math.cos(o2-o1))
    return d*R, math.degrees(t) % 360
def azim(la, lo): d, t = dist_dir(TYO, (la, lo)); return d*math.sin(math.radians(t)), d*math.cos(math.radians(t))
def merc(c):
    return lambda la, lo: ((lo-c+180) % 360-180, math.degrees(math.log(math.tan(math.pi/4+math.radians(max(-80, min(80, la)))/2))))
def moll(la, lo):
    p = math.radians(la); t = p
    for _ in range(60):
        k = 2+2*math.cos(2*t)
        if abs(k) < 1e-9: break
        t -= (2*t+math.sin(2*t)-math.pi*math.sin(p))/k
    return 2*math.sqrt(2)/math.pi*math.radians(lo)*math.cos(t), math.sqrt(2)*math.sin(t)
def dense(r, step=1.5):
    o = []
    for (x0, y0), (x1, y1) in zip(r, r[1:]):
        n = max(1, int(max(abs(x1-x0), abs(y1-y0))/step)); o += [(x0+(x1-x0)*i/n, y0+(y1-y0)*i/n) for i in range(n)]
    return o+[tuple(r[-1])]
def land(ax, f, wrap=None):
    for r in rings:
        q = [f(la, lo) for lo, la in dense(r)]
        if wrap:  # 地図の端をまたぐ陸は、続けて描いて左右にずらす
            u = [q[0]]
            for x, y in q[1:]:
                while x-u[-1][0] > wrap/2: x -= wrap
                while x-u[-1][0] < -wrap/2: x += wrap
                u.append((x, y))
            sets = [[(x+k*wrap, y) for x, y in u] for k in (-1, 0, 1)]
        else: sets = [q]
        for s in sets: ax.add_patch(PathPatch(MPath(s), fc=LAND, ec="#8f8a6c", lw=.6))
def lines(ax, f, lats, lons, lim=80, w=None, brk=None):
    for la in lats:
        p = [f(la, lo) for lo in range(-180, 181, 2)]
        if brk: p = sorted(p)
        ax.plot(*zip(*p), color=LINE, lw=.7, zorder=0 if w is None else w)
    for lo in lons: ax.plot(*zip(*[f(la, lo) for la in range(-lim, lim+1, 2)]), color=LINE, lw=.7, zorder=0 if w is None else w)
def fig(w, h): f = plt.figure(figsize=(w/100, h/100), dpi=100); return f
def axes(f, box, x, y):
    a = f.add_axes(box); a.set_xlim(*x); a.set_ylim(*y); a.set_aspect("equal"); a.axis("off"); return a
size = {}
def save(f, name):
    b = io.BytesIO(); f.savefig(b, format="png", facecolor="white"); plt.close(f); im = Image.open(b).convert("RGB"); im.save(IMG/f"{name}.webp", quality=88); size[name] = list(im.size)
def mark(ax, x, y, s, dx=0, dy=0):
    ax.plot(x, y, "o", ms=8, color=RED, mec="white", zorder=6); ax.annotate(s, (x, y), xytext=(dx or 9, dy or 7), textcoords="offset points", fontsize=17, weight="bold", color=INK, zorder=7, bbox=dict(fc="white", ec=INK, lw=.8, pad=2.5))
def az_base(ax, lab=True):
    M = math.pi*R; ax.add_patch(Circle((0, 0), M, fc=SEA, ec=INK, lw=1)); land(ax, azim)
    for r in (5000, 10000, 15000):
        ax.add_patch(Circle((0, 0), r, fc="none", ec=BLUE, lw=.8, ls=(0, (5, 4))))
        if lab: ax.text(0, -r, f"{r:,}km", ha="center", va="center", fontsize=10, color=BLUE, bbox=dict(fc="white", ec="none", alpha=.8, pad=1))
    ax.plot([-M, M], [0, 0], color=LINE, lw=.8); ax.plot([0, 0], [-M, M], color=LINE, lw=.8)

# 東京を中心とする正距方位図法
f = fig(640, 640); L = math.pi*R*1.04; ax = axes(f, [0, 0, 1, 1], (-L, L), (-L, L)); az_base(ax)
ax.plot(0, 0, "*", ms=16, color=INK, zorder=6); ax.annotate("東京", (0, 0), xytext=(-42, 8), textcoords="offset points", fontsize=14, weight="bold", zorder=7)
for k, (_, la, lo) in PLACE.items(): mark(ax, *azim(la, lo), k)
save(f, "g-azim")
# メルカトル図法: 東京とサンフランシスコを結ぶ2本の線
m = merc(180); f = fig(720, 480); ax = axes(f, [0, 0, 1, 1], (-90, 105), (-50, 80)); ax.set_facecolor(SEA); ax.add_patch(Rectangle((-180, -160), 360, 330, fc=SEA, zorder=-1)); land(ax, m, 360)
for la in (-30, 0, 30, 60):
    y = m(la, 180)[1]; ax.plot([-180, 180], [y, y], color=LINE, lw=.8); ax.text(-88, y+1, "赤道" if la == 0 else f"{'北' if la > 0 else '南'}緯{abs(la)}度", fontsize=11, color=INK)
for x in range(-180, 181, 30): ax.plot([x, x], [-160, 170], color=LINE, lw=.7)
S = PLACE["A"][1:]; a, b = m(*TYO), m(*S); ax.plot([a[0], b[0]], [a[1], b[1]], color=BLUE, lw=3)
v = lambda p: (math.cos(math.radians(p[0]))*math.cos(math.radians(p[1])), math.cos(math.radians(p[0]))*math.sin(math.radians(p[1])), math.sin(math.radians(p[0])))
w = dist_dir(TYO, S)[0]/R; gc = []
for i in range(61):
    t = i/60; q = [(math.sin((1-t)*w)*x+math.sin(t*w)*y)/math.sin(w) for x, y in zip(v(TYO), v(S))]; gc.append((math.degrees(math.asin(q[2])), math.degrees(math.atan2(q[1], q[0]))))
ax.plot(*zip(*[m(*p) for p in gc]), color=RED, lw=3)
for p, n, dx in ((a, "東京", -46), (b, "サンフランシスコ", 8)): ax.plot(*p, "o", ms=8, color=INK, zorder=6); ax.annotate(n, p, xytext=(dx, -18), textcoords="offset points", fontsize=12, weight="bold")
mid = m(*gc[30]); ax.text(mid[0], mid[1]+4, "Q", fontsize=19, weight="bold", color=RED, ha="center"); ax.text((a[0]+b[0])/2, (a[1]+b[1])/2-9, "P", fontsize=19, weight="bold", color=BLUE, ha="center")
save(f, "g-merc")
# 海峡と運河
pl = lambda la, lo: ((lo-20+180) % 360-180, la); f = fig(800, 420); ax = axes(f, [0, 0, 1, 1], (-125, 130), (-58, 76)); ax.add_patch(Rectangle((-180, -90), 360, 180, fc=SEA, zorder=-1)); land(ax, pl, 360)
for k, (_, la, lo) in STR.items(): mark(ax, *pl(la, lo), k, dx={"D": -26, "C": -26}.get(k, 9), dy={"A": -24}.get(k, 8))
save(f, "g-strait")
# 海の区分
def sea(name, lab):
    f = fig(800, 400); ax = f.add_axes([0, 0, 1, 1]); ax.set_xlim(0, 800); ax.set_ylim(0, 400); ax.axis("off")
    ax.add_patch(Rectangle((0, 0), 800, 400, fc="#f4f7fa")); ax.add_patch(Rectangle((0, 60), 800, 130, fc="#bcd8ea"))
    ax.fill([0, 0, 150, 205, 330, 470, 640, 800, 800], [0, 235, 230, 190, 150, 118, 86, 78, 0], fc=LAND, ec="#8f8a6c")
    ax.text(70, 125, "陸地", fontsize=17, ha="center", weight="bold")
    for x, t in ((205, "海岸（基線）"), (310, "12海里"), (630, "200海里")): ax.plot([x, x], [70, 345 if x == 310 else 292], color=INK, lw=1.2, ls=(0, (4, 3))); ax.text(x, 352 if x == 310 else 299, t, fontsize=13, ha="center")
    ax.plot([0, 310], [345, 345], color=INK, lw=.8, ls=(0, (2, 3)))
    for (x, y), t in zip(((257, 206), (470, 206), (715, 206), (70, 300)), lab): ax.text(x, y, t, fontsize=20 if len(t) == 1 else 14, weight="bold", ha="center", va="center", color=RED if len(t) == 1 else INK, bbox=dict(fc="white", ec=INK, lw=.8, pad=4))
    ax.text(400, 376, "横の長さは実際の比とは違う", fontsize=11, color="#5a6675", ha="left"); save(f, name)
sea("g-sea", "ABCD"); sea("k-sea", ["領海", "排他的経済水域", "公海", "領空"])
# 3つの図法に、地球上では同じ大きさの円を置く
f = fig(1080, 420); circ = [(la, lo) for la in (-60, -30, 0, 30, 60) for lo in range(-150, 181, 60)]
def ring(la, lo, r=700):
    o = []
    for i in range(37):
        t = math.radians(i*10); d = r/R; a = math.radians(la); y = math.asin(math.sin(a)*math.cos(d)+math.cos(a)*math.sin(d)*math.cos(t))
        o.append((math.degrees(y), lo+math.degrees(math.atan2(math.sin(t)*math.sin(d)*math.cos(a), math.cos(d)-math.sin(a)*math.sin(y)))))
    return o
P = [("メルカトル図法", "角度が正しい", [.01, .1, .3, .8], (-180, 180), (-140, 140), lambda la, lo: (lo, merc(0)(la, 0)[1]), "r"),
     ("モルワイデ図法", "面積が正しい", [.33, .1, .35, .8], (-2.9, 2.9), (-1.6, 1.6), moll, "e"),
     ("正距方位図法（東京が中心）", "中心からの距離と方位が正しい", [.69, .1, .3, .8], (-L, L), (-L, L), azim, "c")]
for n, sub, box, x, y, pf, k in P:
    ax = axes(f, box, x, y)
    if k == "r": ax.add_patch(Rectangle((-180, -140), 360, 280, fc=SEA, ec=INK, zorder=-1))
    if k == "e": ax.add_patch(matplotlib.patches.Ellipse((0, 0), 4*math.sqrt(2), 2*math.sqrt(2), fc=SEA, ec=INK, zorder=-1))
    if k == "c": ax.add_patch(Circle((0, 0), math.pi*R, fc=SEA, ec=INK, zorder=-1))
    land(ax, pf)
    for la, lo in circ:
        if k == "c" and dist_dir(TYO, (la, lo))[0] > 17500: continue
        ax.add_patch(PathPatch(MPath([pf(*p) for p in ring(la, lo)]), fc=RED, ec=RED, alpha=.55, lw=.5))
    cx = box[0]+box[2]/2; f.text(cx, .92, n, ha="center", fontsize=15, weight="bold"); f.text(cx, .03, sub, ha="center", fontsize=13)
save(f, "k-proj")
# 二酸化炭素
rows = list(csv.DictReader(io.StringIO(get("owid/co2-data/master/owid-co2-data.csv").decode()))); want = ("CHN", "USA", "IND", "JPN", "RUS", "DEU"); y = max(r["year"] for r in rows if r["iso_code"] == "JPN" and r["co2"])
co2 = {r["iso_code"]: [round(float(r["co2"])/100, 1), round(float(r["co2_per_capita"]), 1)] for r in rows if r["iso_code"] in want and r["year"] == y}
allr = sorted(((float(r["co2"]), r["iso_code"]) for r in rows if r["year"] == y and len(r["iso_code"]) == 3 and r["co2"]), reverse=True)
json.dump({"size": size, "year": int(y), "co2": co2, "rank": [c for _, c in allr[:5]], "azim": {k: [n, *map(round, dist_dir(TYO, (la, lo)))] for k, (n, la, lo) in PLACE.items()}, "strait": {k: v[0] for k, v in STR.items()}}, open(H/"world.json", "w"), ensure_ascii=False)
print(open(H/"world.json").read())
