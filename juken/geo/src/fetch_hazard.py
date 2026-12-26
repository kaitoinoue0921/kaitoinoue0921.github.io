#!/usr/bin/env python3
"""災害と防災の図と、国ごとの災害の統計を作り、../img/h-*.webp と hazard.json に保存する。要 matplotlib・Pillow。
火山: Smithsonian Institution, Global Volcanism Program（完新世の火山）。地震: USGS。熱帯低気圧の経路: NOAA IBTrACS v04r01 の直近3年分。
死者数: EM-DAT（Our World in Data の集計）。被害額: 同じく EM-DAT の対GDP比に、世界銀行のその年の名目GDPを掛けた概算。
浸水想定・土砂災害警戒区域: 国土交通省「重ねるハザードマップ」。模式図は手で描いた形で、実在の場所ではない。"""
import csv, io, json, math, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
from matplotlib.path import Path as MPath
from matplotlib.patches import PathPatch, Circle, Rectangle, Polygon, Ellipse
from PIL import Image, ImageDraw, ImageFont
import fetch_maps as F
H = Path(__file__).parent; IMG = H.parent/"img"; C = Path(tempfile.gettempdir())/"geo-hazard"; C.mkdir(exist_ok=True)
FP = next(f.fname for n in ("Noto Sans CJK JP", "Hiragino Sans") for f in fm.fontManager.ttflist if n in f.name); plt.rcParams["font.family"] = fm.FontProperties(fname=FP).get_name()
SEA, LAND, LINE, INK, RED, BLUE = "#dce9f2", "#c9c4a8", "#9aa7b4", "#18202d", "#b8431f", "#2445a0"
Y0, Y1 = 1990, 2025
CS = "JPN PHL IDN BGD USA HTI TUR CHL VNM NZL".split()
def eq(m, box): return "https://earthquake.usgs.gov/fdsnws/event/1/query?format=csv&starttime=2006-01-01&endtime=2026-01-01&minmagnitude="+str(m)+("&minlatitude=%s&maxlatitude=%s&minlongitude=%s&maxlongitude=%s" % box if box else "")
SEC = {"h-sec-jpn": (37, 40, 130, 146), "h-sec-chl": (-24, -20, -76, -60), "h-sec-atl": (-20, -6, -22, -6)}
U = {"land": "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson",
     "volc": "https://webservices.volcano.si.edu/geoserver/GVP-VOTW/ows?service=WFS&version=2.0.0&request=GetFeature&typeName=GVP-VOTW:Smithsonian_VOTW_Holocene_Volcanoes&propertyName=GeoLocation,Volcano_Name,Country&outputFormat=application/json",
     "eq": eq(6.2, None), **{k: eq(4.5, b) for k, b in SEC.items()},
     "cyc": "https://www.ncei.noaa.gov/data/international-best-track-archive-for-climate-stewardship-ibtracs/v04r01/access/csv/ibtracs.last3years.list.v04r01.csv",
     "dead": "https://ourworldindata.org/grapher/number-of-deaths-from-natural-disasters.csv", "dmg": "https://ourworldindata.org/grapher/economic-damages-from-natural-disasters-as-a-share-of-gdp.csv",
     "gdp": f"https://api.worldbank.org/v2/country/{';'.join(CS)}/indicator/NY.GDP.MKTP.CD?format=json&date={Y0}:{Y1}&per_page=2000"}
def fetch(k):
    f = C/k
    if not f.exists():
        r = subprocess.run(["curl", "-sfL", "-m", "110", U[k]], capture_output=True)
        if r.returncode or len(r.stdout) < 2000: raise SystemExit(f"取得できない: {k}")
        f.write_bytes(r.stdout)
    return f.read_text()
with ThreadPoolExecutor(4) as ex: T = dict(zip(U, ex.map(fetch, U)))
rows = lambda k: list(csv.DictReader(io.StringIO(T[k])))
size = {}; out = {}
def save(im, name):
    if not isinstance(im, Image.Image): b = io.BytesIO(); im.savefig(b, format="png", facecolor="white"); plt.close(im); im = Image.open(b)
    im = im.convert("RGB"); im.save(IMG/f"{name}.webp", quality=84, method=6); size[name] = list(im.size)
def fig(w, h): return plt.figure(figsize=(w/100, h/100), dpi=100)
def plain(w, h):
    f = fig(w, h); a = f.add_axes([0, 0, 1, 1]); a.set_xlim(0, w); a.set_ylim(0, h); a.axis("off"); return f, a
def tag(a, x, y, s, dx=9, dy=8, fs=17): a.plot(x, y, "o", ms=9, color=RED, mec="white", zorder=8); a.annotate(s, (x, y), xytext=(dx, dy), textcoords="offset points", fontsize=fs, weight="bold", color=INK, zorder=9, bbox=dict(fc="white", ec=INK, lw=.8, pad=2.5))
def arrow(a, p, q, c=INK, w=2.5): a.annotate("", q, p, arrowprops=dict(arrowstyle="-|>", color=c, lw=w, mutation_scale=20), zorder=7)

# ---- 世界地図（中央は東経150度）
volc = [tuple(f["geometry"]["coordinates"][:2]) for f in json.loads(T["volc"])["features"]]
quake = [(float(r["longitude"]), float(r["latitude"])) for r in rows("eq")]
storm = {}
for r in rows("cyc")[1:]:
    if r["NATURE"] in ("TS", "NR", "MX") and r["TRACK_TYPE"] != "spur": storm.setdefault(r["SID"], []).append((float(r["LON"]), float(r["LAT"])))
X = lambda lo: (lo-150+180) % 360-180
rings = [r for f in json.loads(T["land"])["features"] for p in ([f["geometry"]["coordinates"]] if f["geometry"]["type"] == "Polygon" else f["geometry"]["coordinates"]) for r in p[:1]]
def cont(q):
    u = [q[0]]
    for x, y in q[1:]:
        while x-u[-1][0] > 180: x -= 360
        while x-u[-1][0] < -180: x += 360
        u.append((x, y))
    return u
def world(w=720, h=300):
    f = fig(w, h); a = f.add_axes([0, 0, 1, 1]); a.set_xlim(-180, 180); a.set_ylim(-62, 82); a.axis("off"); a.add_patch(Rectangle((-180, -90), 360, 180, fc=SEA, zorder=-1))
    for r in rings:
        u = cont([(X(lo), la) for lo, la in r])
        for k in (-360, 0, 360): a.add_patch(PathPatch(MPath([(x+k, y) for x, y in u]), fc=LAND, ec="#8f8a6c", lw=.5))
    a.axhline(0, color=LINE, lw=.9); a.text(-177, 1.5, "赤道", fontsize=10, color=INK); return f, a
def tracks(a):
    for t in storm.values():
        u = cont([(X(lo), la) for lo, la in t])
        for k in (-360, 0, 360): a.plot([x+k for x, _ in u], [y for _, y in u], color=BLUE, lw=.9, alpha=.75)
PT = {"A": (15, 121), "B": (65, -18), "C": (26, -80.5), "D": (-10, -41)}
f, a = world(720, 320)
for k, (la, lo) in PT.items(): tag(a, X(lo), la, k, dx=-28 if k == "D" else 9)
save(f, "h-map")
f, a = world(); a.scatter([X(x) for x, _ in volc], [y for _, y in volc], s=13, marker="^", color=RED, lw=0); save(f, "h-volc")
f, a = world(); a.scatter([X(x) for x, _ in quake], [y for _, y in quake], s=7, color="#7a1f5c", lw=0, alpha=.7); save(f, "h-quake")
f, a = world(); tracks(a); save(f, "h-cyc")
PP = (-12, -95); f, a = world(720, 320); tracks(a); tag(a, X(PP[1]), PP[0], "P"); save(f, "h-cyc-p")
def km(a, b): a1, o1, a2, o2 = map(math.radians, (*a, *b)); return 6371*math.acos(min(1, math.sin(a1)*math.sin(a2)+math.cos(a1)*math.cos(a2)*math.cos(o2-o1)))
near = lambda p, d: [sum(km(p, (y, x)) < d for x, y in volc), sum(any(km(p, (y, x)) < d for x, y in t) for t in storm.values())]
out["near"] = {**{k: near(p, 400) for k, p in PT.items()}, "P": near(PP, 1000)}; out["n"] = [len(volc), len(quake), len(storm)]
# ---- 震源の深さの断面
out["deep"] = {}
for k, (s, n, w, e) in SEC.items():
    r = [((float(q["longitude"])-w)*111.3*math.cos(math.radians((s+n)/2)), float(q["depth"])) for q in rows(k) if q["depth"]]
    f = fig(480, 320); a = f.add_axes([.15, .05, .82, .76]); a.scatter(*zip(*r), s=9, color="#7a1f5c", lw=0, alpha=.6); a.set_xlim(0, 1700); a.set_ylim(700, 0); a.xaxis.tick_top(); a.set_xticks([0, 500, 1000, 1500]); a.set_ylabel("深さ（km）", fontsize=12); a.grid(color="#d9dfe6"); a.tick_params(labelsize=11)
    f.text(.15, .925, "← 西", fontsize=13, weight="bold"); f.text(.56, .925, "距離（km）", fontsize=12, ha="center"); f.text(.97, .925, "東 →", fontsize=13, weight="bold", ha="right"); save(f, k)
    d = [x for x, z in r if z > 150]; m = sum(x for x, z in r if z < 60)/max(1, sum(z < 60 for _, z in r)); out["deep"][k] = 0 if not d else -1 if sum(d)/len(d) < m else 1
# ---- 国ごとの統計
gdp = {(x["countryiso3code"], x["date"]): x["value"] for x in json.loads(T["gdp"])[1] if x["value"]}
D = [r for r in rows("dead") if Y0 <= int(r["Year"]) <= Y1]; G = [r for r in rows("dmg") if Y0 <= int(r["Year"]) <= Y1]
S = lambda c, k: round(sum(float(r[k] or 0) for r in D if r["Code"] == c))
out["st"] = {"dq": {c: S(c, "Earthquakes") for c in CS}, "ds": {c: S(c, "Storms") for c in CS},
             "dm": {c: round(sum(float(r["All disasters"] or 0)/100*gdp[c, r["Year"]] for r in G if r["Code"] == c and (c, r["Year"]) in gdp)/1e8) for c in CS}}
out["span"] = f"{Y0}〜{Y1}"
b = {y: round(sum(float(r["Storms"] or 0) for r in rows("dead") if r["Code"] == "BGD" and y <= int(r["Year"]) < y+10)) for y in range(1960, 2020, 10)}; out["bgd"] = b
f = fig(640, 320); a = f.add_axes([.12, .13, .86, .76]); a.bar([f"{y}年代" for y in b], [v/1e4 for v in b.values()], color=BLUE, width=.6); a.set_title("暴風雨による死者・行方不明者（万人）", fontsize=13, loc="left"); a.tick_params(labelsize=11); a.spines[["top", "right"]].set_visible(False); a.set_ylim(0, 34)
for i, v in enumerate(b.values()): a.text(i, v/1e4+.6, f"{v/1e4:.1f}" if v >= 1000 else "0.1未満", ha="center", fontsize=11)
save(f, "h-bgd")
# ---- 川の水位（模式図）
def curve(t, t0, tp, h, k): x = (t-t0)/(tp-t0); return 0 if x <= 0 else h*(x*math.exp(1-x))**k
ts = [i/10 for i in range(0, 241)]
f = fig(640, 380); a = f.add_axes([.09, .1, .88, .84]); a.bar([2, 3, 4], [18, 30, 14], width=.9, color="#8fb8dc"); a.text(5, 22, "雨の量", fontsize=13, color="#3c6c98")
for t0, tp, h, k, ls, n, (x, y) in ((2.2, 5.2, 88, 2.4, "-", "Y", (6.6, 80)), (2.2, 10, 52, 2.0, (0, (6, 3)), "X", (13, 63))):
    a.plot(ts, [8+curve(t, t0, tp, h, k) for t in ts], color=RED if n == "Y" else INK, lw=3, ls=ls); a.text(x, y, n, fontsize=20, weight="bold", color=RED if n == "Y" else INK)
a.set_xlim(0, 24); a.set_ylim(0, 105); a.set_xticks([]); a.set_yticks([]); a.set_xlabel("時間 →", fontsize=13); a.set_ylabel("川の水位 →", fontsize=13); a.spines[["top", "right"]].set_visible(False); save(f, "h-flood")
f = fig(640, 380); a = f.add_axes([.09, .1, .88, .84])
for t0, tp, h, k, ls, c, n, (x, y) in ((1, 13, 62, 2.6, "-", BLUE, "ア", (17, 67)), (1, 3.6, 70, 2.2, (0, (6, 3)), RED, "イ", (4.2, 84)), (1, 7.4, 66, 2.4, (0, (1.5, 1.5)), INK, "ウ", (8.6, 77))):
    a.plot(ts, [6+curve(t, t0, tp, h, k) for t in ts], color=c, lw=3, ls=ls); a.text(x, y, n, fontsize=20, weight="bold", color=c)
a.set_xlim(0, 24); a.set_ylim(0, 100); a.set_xticks([]); a.set_yticks([]); a.set_xlabel("時間 →", fontsize=13); a.set_ylabel("ふだんからの水位の上昇 →", fontsize=13); a.spines[["top", "right"]].set_visible(False); save(f, "h-river")
# ---- 本物のハザードマップ（洪水の想定最大規模と、土石流の警戒区域）
B = "https://disaportaldata.gsi.go.jp/raster/"; FL, DB = "01_flood_l2_shinsuishin_data", "05_dosekiryukeikaikuiki"; LA, LO, Z, WH = 34.478, 132.497, 15, (640, 480)
def layer(l):
    x0, y0 = F.origin(LA, LO, Z, WH); im = Image.new("RGBA", WH)
    for x in range(x0//256, (x0+WH[0]-1)//256+1):
        for y in range(y0//256, (y0+WH[1]-1)//256+1):
            t = F.get(f"{B}{l}/{Z}/{x}/{y}.png", f"{l}_{Z}_{x}_{y}.png")
            if t[:4] == b"\x89PNG": im.paste(Image.open(io.BytesIO(t)).convert("RGBA"), (x*256-x0, y*256-y0))
    return im
flood, debris = layer(FL), layer(DB); im = F.crop("pale", LA, LO, Z, WH).convert("RGBA")
for l in (flood, debris): l = l.copy(); l.putalpha(l.getchannel("A").point(lambda v: int(v*.6))); im = Image.alpha_composite(im, l)
HP = {"A": (150, 178), "B": (205, 385), "C": (452, 398), "D": (590, 150)}; cv = Image.new("RGB", (640, 550), "white"); cv.paste(im.convert("RGB"), (0, 0)); d = ImageDraw.Draw(cv)
for k, p in HP.items(): F.mark(d, p, k)
jf = ImageFont.truetype(FP, 15); mix = lambda c: tuple(round(255-(255-v)*.6) for v in c)
yel = debris.getpixel(HP["A"])[:3]
for (x, y), c, t in (((12, 490), yel, "土石流の警戒区域"), ((12, 520), (255, 216, 192), "浸水 0.5〜3m"), ((220, 490), (255, 183, 183), "浸水 3〜5m"), ((220, 520), (255, 145, 145), "浸水 5〜10m"), ((400, 490), (242, 133, 201), "浸水 10〜20m")): d.rectangle((x, y, x+26, y+18), fill=mix(c), outline="#555"); d.text((x+34, y), t, font=jf, fill=INK)
d.text((400, 520), "色なし：どちらの指定も無い", font=jf, fill=INK); save(cv, "h-hz")
def ll(p): x0, y0 = F.origin(LA, LO, Z, WH); n = 256*2**Z; return math.degrees(math.atan(math.sinh(math.pi*(1-2*(y0+p[1])/n)))), (x0+p[0])/n*360-180
out["hz"] = {k: [round(F.dem(*ll(p))), int(debris.getpixel(p)[3] > 0), "#%02x%02x%02x" % flood.getpixel(p)[:3] if flood.getpixel(p)[3] else ""] for k, p in HP.items()}
# ---- 津波の避難（模式図）
f, a = plain(640, 500); a.add_patch(Rectangle((0, 0), 640, 446, fc="#f3f1e6")); a.add_patch(Polygon([(0, 0), (640, 0), (640, 95), (430, 80), (250, 100), (0, 85)], fc="#bcd8ea"))
a.add_patch(Polygon([(0, 85), (250, 100), (430, 80), (640, 95), (640, 262), (480, 250), (300, 275), (120, 255), (0, 270)], fc="#e88f8f", alpha=.55, ec=RED, lw=1.2)); a.text(320, 36, "海", fontsize=18, weight="bold", ha="center", color="#2d5c85")
for x, y in ((165, 215), (330, 335)): a.add_patch(Circle((x, y), 105, fc="none", ec=BLUE, lw=2.2, ls=(0, (5, 3)))); a.plot(x, y, "s", ms=13, color=BLUE, mec="white")
for k, p in dict(A=(118, 160), B=(545, 175), C=(395, 370), D=(560, 345)).items(): tag(a, *p, k)
a.text(8, 478, "赤い範囲：津波の浸水が想定される区域　　■：津波避難場所", fontsize=12, color=INK); a.text(8, 456, "点線の円：避難場所まで歩いて間に合う範囲", fontsize=12, color=INK); save(f, "h-evac")
# ---- 火山（模式図）
f, a = plain(640, 440); a.add_patch(Rectangle((0, 0), 640, 440, fc="#e9efdc"))
for r, c in ((150, "#d9d6b4"), (112, "#c9b98e"), (76, "#b89c70")): a.add_patch(Ellipse((320, 225), r*2.1, r*1.9, fc=c, ec="#8f7a52", lw=.8))
a.add_patch(Ellipse((320, 225), 92, 84, fc="white", ec="#9aa7b4", lw=1)); a.plot(320, 225, "^", ms=16, color=RED); a.text(320, 192, "雪", fontsize=12, ha="center")
for q in ([(282, 214), (225, 190), (170, 178), (110, 140), (0, 118)], [(340, 188), (362, 130), (400, 80), (420, 0)]): a.plot(*zip(*q), color="#3f7fb5", lw=5, solid_joinstyle="round")
for k, p, o in (("A", (100, 152), (9, 8)), ("B", (545, 240), (9, 8)), ("C", (300, 408), (9, -4)), ("D", (70, 330), (9, 8))): tag(a, *p, k, *o)
arrow(a, (470, 398), (585, 398), BLUE, 4); a.text(462, 398, "上空の風", fontsize=13, ha="right", va="center", color=BLUE); a.text(12, 82, "青い線：火口の近くから\n続く谷と川", fontsize=12, va="top"); a.text(628, 12, "上が北", fontsize=12, ha="right"); save(f, "h-kazan")
# ---- 地形ごとの危険（模式図）
f, a = plain(640, 420); a.add_patch(Rectangle((0, 0), 640, 420, fc="#dfecc9"))
a.add_patch(Polygon([(0, 420), (0, 255), (90, 285), (175, 300), (205, 340), (240, 300), (330, 290), (420, 330), (470, 420)], fc="#b9a77c", ec="#7d6c45")); a.text(80, 365, "山地", fontsize=15, weight="bold")
a.add_patch(Polygon([(205, 335), (120, 225), (165, 200), (215, 193), (262, 202), (300, 228)], fc="#f0d9a0", ec="#a98d4d")); a.plot([205, 205], [420, 335], color="#3f7fb5", lw=3)
a.add_patch(Polygon([(640, 420), (520, 420), (490, 330), (505, 240), (560, 190), (640, 175)], fc="#d9b98f", ec="#7d6c45")); a.text(585, 330, "台地", fontsize=15, weight="bold", ha="center")
e = [(520, 420), (490, 330), (505, 240), (560, 190), (640, 175)]
for (x0, y0), (x1, y1) in zip(e, e[1:]):
    for i in range(6): t = i/6; x, y = x0+(x1-x0)*t, y0+(y1-y0)*t; n = math.hypot(x1-x0, y1-y0); a.plot([x, x+(y1-y0)/n*9], [y, y-(x1-x0)/n*9], color="#7d6c45", lw=1.4)
a.plot([0, 110, 230, 360, 480, 640], [95, 60, 78, 50, 72, 40], color="#3f7fb5", lw=13, solid_joinstyle="round")
a.plot([150, 190, 245, 310, 350, 375], [70, 122, 146, 136, 100, 58], color="#a9c98f", lw=17, solid_joinstyle="round"); a.plot([150, 190, 245, 310, 350, 375], [70, 122, 146, 136, 100, 58], color="#6c8c55", lw=1.2, ls=(0, (4, 3)))
for k, p, o in (("ア", (208, 268), (10, 6)), ("イ", (474, 292), (-34, 8)), ("ウ", (270, 145), (8, 10))): tag(a, *p, k, *o)
a.text(22, 48, "川", fontsize=15, weight="bold", color="#2d5c85"); a.text(12, 200, "低地", fontsize=15, weight="bold"); a.text(196, 96, "昔の川の跡", fontsize=12); a.text(272, 212, "扇状地", fontsize=12); save(f, "h-land")
json.dump({"size": size, **out}, open(H/"hazard.json", "w"), ensure_ascii=False, separators=(",", ":")); print(open(H/"hazard.json").read())
