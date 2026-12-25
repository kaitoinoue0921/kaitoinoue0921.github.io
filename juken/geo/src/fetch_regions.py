#!/usr/bin/env python3
"""地誌の地図と大陸の断面を作り、../img/ と regions.json に保存する。要 Pillow・numpy。
標高と水深: Terrain Tiles(terrarium)。海岸線・国境・川・湖: Natural Earth(国境は日本の立場の版)。
地図を足すときは MAPS に 名前: (中心の緯度, 中心の経度, 縦の幅(度), 印, 国境を描くか) を書く。印は {文字: (緯度, 経度)}。
断面は SEC、地名入りの地図は NAMED に書く。"""
import io, json, math, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
H = Path(__file__).parent; IMG = H.parent/"img"; C = Path(tempfile.gettempdir())/"geo-regions"; C.mkdir(exist_ok=True)
WH = (640, 480); BIG = (960, 720); Z = 5
VIEW = {"sam": (-22, -60, 72), "afr": (1, 18, 76), "asia": (22, 100, 64), "sea": (6, 110, 36), "sas": (21, 78, 34), "wasia": (30, 47, 36),
        "eur": (52, 14, 38), "nam": (43, -98, 62), "oce": (-27, 147, 46), "atl": (-15, -15, 78)}
# 名前: 範囲, 印, 国境
MAPS = {
 "r-sam": ("sam", {"A": (-12.0, -77.1), "B": (-16.5, -68.2), "C": (-34.6, -58.4), "D": (-53.0, -70.9)}, 0),
 "r-oce": ("oce", {"A": (-12.4, 130.9), "B": (-23.8, 133.9), "C": (-31.9, 116.0), "D": (-33.9, 151.2)}, 0),
 "r-nam": ("nam", {"A": (37.8, -122.4), "B": (39.8, -104.9), "C": (40.8, -74.0), "D": (25.8, -80.4)}, 0),
 "r-wasia": ("wasia", {"A": (39.9, 32.9), "B": (24.7, 46.7), "C": (35.7, 51.3), "D": (24.9, 67.1)}, 0),
 "r-eur3": ("eur", {"X": (51.5, -0.4), "Y": (60.3, 25.0), "Z": (40.4, -3.7)}, 0),
 "r-afr3": ("afr", {"X": (5.3, -3.9), "Y": (13.5, 2.2), "Z": (-33.9, 18.6)}, 0),
 "r-afr-p": ("afr", {"P": (23.0, 10.0)}, 0), "r-sam-p": ("sam", {"P": (-17.5, -68.5)}, 0), "r-oce-p": ("oce", {"P": (-25.3, 131.0)}, 0), "r-eur-p": ("eur", {"P": (51.9, 4.7)}, 0),
 "r-sea-n": ("sea", {"A": (15.8, 101.0), "B": (12.7, 108.2), "C": (-7.2, 110.0), "D": (16.8, 121.0)}, 1),
 "r-sas-n": ("sas", {"A": (29.5, 69.5), "B": (22.5, 78.5), "C": (24.0, 90.0), "D": (7.6, 80.7)}, 1),
 "r-afr-n": ("afr", {"A": (27.0, 30.0), "B": (9.5, 8.0), "C": (0.3, 37.8), "D": (-29.5, 23.5)}, 1),
 "r-eur-n": ("eur", {"A": (61.5, 9.0), "B": (52.2, 5.6), "C": (46.8, 8.2), "D": (52.2, 19.3)}, 1),
 "r-sam-n": ("sam", {"A": (4.0, -73.0), "B": (-10.0, -52.0), "C": (-24.5, -69.5), "D": (-35.5, -65.0)}, 1),
 "r-eur-l": ("eur", {"ア": (40.0, -3.7), "イ": (52.2, 19.3), "ウ": (61.5, 15.0)}, 1),
 "r-sea-l": ("sea", {"ア": (15.8, 101.0), "イ": (-7.2, 110.0), "ウ": (16.8, 121.0)}, 1),
 "r-nam-l": ("nam", {"ア": (37.4, -122.0), "イ": (42.3, -83.1), "ウ": (29.8, -95.4)}, 1),
 "r-wat-l": ("wasia", {"ア": (32.5, 55.0), "イ": (25.1, 55.2), "ウ": (26.0, 32.6)}, 1),
 "r-asia3": ("asia", {"X": (39.0, 82.0), "Y": (17.0, 121.0), "Z": (25.0, 110.4)}, 0),
 "r-sam3": ("sam", {"X": (-20.0, -67.6), "Y": (-4.0, -63.0), "Z": (-20.5, -46.0)}, 0),
}
# 断面: 問題の地図の範囲, 線P→Q(緯度, 経度), 比べる線 {鍵: (名前, 始点, 終点)}
SEC = {
 "sec-sam": ("sam", ((-18, -72.5), (-18, -38)), {"o1": ("南緯3度の断面", (-3, -81), (-3, -40)), "o2": ("南緯35度の断面", (-35, -73), (-35, -57))}),
 "sec-afr": ("afr", ((-3, 9), (-3, 41)), {"o1": ("北緯22度の断面", (22, -17), (22, 37)), "o2": ("南緯29度の断面", (-29, 16.5), (-29, 32))}),
 "sec-asia": ("asia", ((22, 85), (50, 85)), {"o1": ("東経115度の断面", (23, 115), (50, 115)), "o2": ("東経101度の断面", (13, 101), (50, 101))}),
 "sec-nam": ("nam", ((39, -123.5), (39, -75)), {"o1": ("北緯55度の断面", (55, -130), (55, -60)), "o2": ("北緯31度の断面", (31, -116), (31, -82))}),
 "sec-atl": ("atl", ((-20, -40), (-20, 13)), {"o1": ("日本海溝を横切る断面（北緯38度）", (38, 141), (38, 165)), "o2": ("チリ沖の海溝を横切る断面（南緯23度）", (-23, -90), (-23, -70.5)), "o3": ("ハワイ諸島の近くを横切る断面（北緯20度）", (20, -175), (20, -140))}),
}
# 地名入りの地図: 範囲, [(種類, 名前, 緯度, 経度)]。m=山地・高原, r=川, p=平野・盆地, d=砂漠, s=海流や海, c=都市
NAMED = {
 "k-easia": ("asia", [("m", "ヒマラヤ山脈", 27.5, 84), ("m", "チベット高原", 33, 88), ("d", "タクラマカン砂漠", 39, 82), ("d", "ゴビ砂漠", 43.5, 106), ("r", "黄河", 37.5, 110), ("r", "長江", 30, 113), ("r", "メコン川", 15.5, 105.5), ("p", "華北平原", 34, 119), ("c", "シェンチェン", 22.5, 114), ("m", "カリマンタン島", 0.5, 114)]),
 "k-sas": ("sas", [("m", "ヒマラヤ山脈", 29.5, 83), ("m", "デカン高原", 19, 77), ("p", "ヒンドスタン平原", 24, 82), ("r", "インダス川", 27.5, 67.5), ("r", "ガンジス川の三角州", 21.5, 90), ("d", "大インド砂漠", 26.2, 72.5), ("m", "西ガーツ山脈", 16, 72), ("p", "アッサム地方", 28.3, 94.5), ("c", "ベンガルール", 13, 77.6)]),
 "k-wasia": ("wasia", [("m", "アナトリア高原", 39, 33), ("m", "イラン高原", 32.5, 56), ("r", "ナイル川", 24, 30), ("r", "ティグリス川・ユーフラテス川", 34.8, 42.5), ("d", "ルブアルハリ砂漠", 20, 50), ("s", "ペルシア湾", 27.8, 50), ("s", "紅海", 19.5, 38), ("s", "カスピ海", 43, 50.5), ("s", "アラル海（ほぼ消えた）", 45.5, 60)]),
 "k-afr": ("afr", [("m", "アトラス山脈", 33, -3), ("d", "サハラ砂漠", 23, 8), ("p", "サヘル", 14.5, 8), ("r", "ナイル川", 26, 33), ("m", "エチオピア高原", 9.5, 40), ("p", "コンゴ盆地", -1.5, 18.5), ("m", "キリマンジャロ山", -3.5, 41), ("m", "大地溝帯", -9, 33), ("d", "ナミブ砂漠", -22, 13), ("s", "ギニア湾", 1.5, 2), ("m", "ドラケンスバーグ山脈", -30.5, 31)]),
 "k-eur": ("eur", [("m", "スカンディナヴィア山脈", 64, 13), ("m", "アルプス山脈", 46.3, 9), ("m", "ピレネー山脈", 42.7, 0), ("p", "東ヨーロッパ平原", 55, 37), ("r", "ライン川", 50.8, 6), ("r", "ドナウ川", 44.5, 24), ("s", "北海", 56.5, 3), ("s", "地中海", 36.5, 17), ("s", "北大西洋海流", 57.5, -16), ("s", "バルト海", 58, 21)]),
 "k-nam": ("nam", [("m", "ロッキー山脈", 45, -113), ("m", "アパラチア山脈", 40, -76), ("p", "グレートプレーンズ", 41, -102), ("p", "プレーリー", 36.5, -96), ("r", "ミシシッピ川", 32, -91), ("s", "五大湖", 47, -86), ("s", "メキシコ湾", 25, -91), ("s", "カリフォルニア海流", 33, -130), ("m", "メキシコ高原", 22.5, -103), ("p", "カナダ楯状地", 54, -80)]),
 "k-sam": ("sam", [("m", "アンデス山脈", -9, -75), ("p", "アマゾン盆地", -4, -62), ("m", "ブラジル高原", -16, -46), ("d", "アタカマ砂漠", -24.5, -72), ("p", "パンパ", -34, -63), ("m", "パタゴニア", -45, -68), ("r", "ラプラタ川", -37.5, -50), ("s", "ペルー海流", -17, -84), ("p", "リャノ", 7.5, -68), ("p", "カンポ・セラード", -11.5, -50)]),
 "k-oce": ("oce", [("m", "グレートディヴァイディング山脈", -31.5, 156), ("d", "グレートサンディー砂漠", -20.5, 125), ("d", "グレートヴィクトリア砂漠", -28, 128), ("p", "大鑽井盆地", -24, 142), ("s", "グレートバリアリーフ", -16.5, 151.5), ("m", "ピルバラ地区", -23, 118), ("r", "マリー川", -33.8, 142), ("m", "サザンアルプス山脈", -45.2, 170), ("m", "ニューギニア島", -5.5, 142), ("c", "キャンベラ", -35.3, 149.1)]),
}
NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/"
def get(url, f):
    f = C/f
    if not f.exists():
        r = subprocess.run(["curl", "-sfL", "-m", "90", "--retry", "2", url], capture_output=True)
        if r.returncode: raise SystemExit(f"取得できない: {url}")
        f.write_bytes(r.stdout)
    return f.read_bytes()
def tile(x, y):
    b = get(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png", f"t{Z}_{x}_{y}.png")
    a = np.asarray(Image.open(io.BytesIO(b)).convert("RGB")).astype(np.float32); return a[..., 0]*256+a[..., 1]+a[..., 2]/256-32768
_T = {}
def elev(la, lo):
    """緯度と経度の配列から標高(m、海は負)。"""
    n = 256*2**Z; X = ((lo+180) % 360)/360*n; Y = np.clip((1-np.arcsinh(np.tan(np.radians(la)))/math.pi)/2*n, 0, n-1)
    X, Y = X.astype(int) % n, Y.astype(int); tx, ty = X//256, Y//256
    need = [t for t in {(int(a), int(b)) for a, b in zip(tx.ravel()[::7], ty.ravel()[::7])} | {(int(a), int(b)) for a, b in zip(tx.ravel()[-1:], ty.ravel()[-1:])} if t not in _T]
    with ThreadPoolExecutor(6) as ex: _T.update(zip(need, ex.map(lambda t: tile(*t), need)))
    out = np.zeros(la.shape, np.float32)
    for t in np.unique(tx*10000+ty):
        k = (int(t)//10000, int(t) % 10000)
        if k not in _T: _T[k] = tile(*k)
        m = (tx == k[0]) & (ty == k[1]); out[m] = _T[k][Y[m] % 256, X[m] % 256]
    return out
class View:
    def __init__(s, v, wh):
        la, lo, hd = VIEW[v]; s.W, s.H = wh; s.k = wh[1]/hd; s.kx = s.k*math.cos(math.radians(la)); s.la, s.lo = la, lo
    def xy(s, la, lo): return s.W/2+(lo-s.lo)*s.kx, s.H/2-(la-s.la)*s.k
    def grid(s): x, y = np.meshgrid(np.arange(s.W)+.5, np.arange(s.H)+.5); return s.la-(y-s.H/2)/s.k, s.lo+(x-s.W/2)/s.kx
def shapes(f): return json.loads(get(NE+f, f))["features"]
def lines(g):
    t, c = g["type"], g["coordinates"]
    return {"Polygon": lambda: [c], "MultiPolygon": lambda: c, "LineString": lambda: [[c]], "MultiLineString": lambda: [[x] for x in c]}[t]() if g else []
LAND = [(0, "#dfe8cf"), (200, "#eee9c4"), (500, "#e6d3a1"), (1000, "#d4b07c"), (2000, "#b88857"), (3000, "#966541"), (4500, "#7b4d33")]
SEA = [(-99999, "#7f9fc2"), (-6000, "#9db8d5"), (-4500, "#b3cae1"), (-3000, "#c9dbec"), (-200, "#dfeaf4")]
rgb = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], np.float32)
_B = {}
def base(v, wh, border, deep=False):
    key = (v, wh, border, deep)
    if key in _B: return _B[key].copy()
    V = View(v, (wh[0]*2, wh[1]*2)); la, lo = V.grid(); e = elev(la, lo)
    mask = Image.new("L", (V.W, V.H), 0); g = ImageDraw.Draw(mask); C10 = shapes("ne_10m_admin_0_countries_jpn.geojson")
    P = []
    for f in C10:
        for poly in lines(f["geometry"]):
            r = [V.xy(b, a) for a, b in poly[0]]; xs = [p[0] for p in r]; ys = [p[1] for p in r]
            if max(xs) < 0 or min(xs) > V.W or max(ys) < 0 or min(ys) > V.H: continue
            g.polygon(r, fill=255); P.append(r)
    for f in shapes("ne_50m_lakes.geojson"):
        if (f["properties"].get("scalerank") or 0) > 3: continue
        for poly in lines(f["geometry"]): g.polygon([V.xy(b, a) for a, b in poly[0]], fill=0)
    land = np.asarray(mask) > 0; img = np.zeros((V.H, V.W, 3), np.float32); img[:] = rgb("#d5e5f2")
    if deep:
        for h, c in SEA: img[e >= h] = rgb(c)
    for h, c in LAND: img[land & (e >= h if h else True)] = rgb(c)
    ee = np.where(land | deep, e, 0); gy, gx = np.gradient(ee); sh = np.clip(1+(gx+gy)*(-.00022 if deep else -.0005)*wh[1]/480, .72, 1.18)
    img = np.where((land | deep)[..., None], img*sh[..., None], img); im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for f in shapes("ne_50m_rivers_lake_centerlines.geojson"):
        if (f["properties"].get("scalerank") or 9) > 4 or not f["geometry"]: continue
        for ln in lines(f["geometry"]): d.line([V.xy(b, a) for a, b in ln[0]], fill="#5d93c4", width=3, joint="curve")
    for r in P: d.line(r+[r[0]], fill="#6b6257" if border else "#8d9aa6", width=2) if border else None
    if not border:
        edge = np.asarray(mask).astype(int); q = (np.abs(np.diff(edge, axis=0, prepend=edge[:1])) + np.abs(np.diff(edge, axis=1, prepend=edge[:, :1]))) > 0
        a = np.asarray(im).copy(); a[q] = (110, 125, 140); im = Image.fromarray(a); d = ImageDraw.Draw(im)
    for lat in range(-60, 90, 30):  # 緯線は30度ごと
        y = V.xy(lat, 0)[1]
        if 0 < y < V.H:
            for x in range(0, V.W, 24): d.line([(x, y), (x+12, y)], fill="#4a4f59", width=2)
    im = im.resize(wh, Image.LANCZOS); d = ImageDraw.Draw(im); f = font(15*wh[1]//480)
    for lat in range(-60, 90, 30):
        y = View(v, wh).xy(lat, 0)[1]
        if 12 < y < wh[1]-22: s = "赤道" if lat == 0 else f"{'北' if lat > 0 else '南'}緯{abs(lat)}度"; d.text((wh[0]-d.textlength(s, font=f)-5 if v == "oce" else 5, y+1), s, font=f, fill="#333a45", stroke_width=3, stroke_fill="white")
    _B[key] = im; return im.copy()
def font(s, w=6):
    import unicodedata
    f = next((p for p in Path("/System/Library/Fonts").glob("*.ttc") if unicodedata.normalize("NFC", p.name) == f"ヒラギノ角ゴシック W{w}.ttc"), None)
    if not f: raise SystemExit("日本語の書体が無い")
    return ImageFont.truetype(str(f), s)
def mark(d, p, t, wh):
    x, y = p; d.ellipse((x-8, y-8, x+8, y+8), fill="#c2185b", outline="white", width=2)
    f = font(32); w = d.textlength(t, font=f); tx = x+10 if x+14+w < wh[0] else x-12-w; ty = y-38 if y > 44 else y+6
    d.text((tx, ty), t, font=f, fill="#c2185b", stroke_width=4, stroke_fill="white")
def section(a, b, k=81):
    """線を細かく測り、区間ごとに平均して81点にする。"""
    n = (k-1)*6+1; t = np.linspace(0, 1, n); la, lo = a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t; e = elev(la, lo)
    return [round(float(e[max(0, i*6-3):i*6+4].mean())) for i in range(k)]
COL = {"m": "#5b3417", "r": "#1c5c96", "s": "#1c5c96", "p": "#2f5d2a", "d": "#a3480f", "c": "#18202d"}
if __name__ == "__main__":
    out = {"size": {}, "prof": {}}
    def put(n, im): im.save(IMG/f"{n}.webp", quality=80, method=6); out["size"][n] = im.size
    for n, (v, pts, b) in MAPS.items():
        im = base(v, WH, b); d = ImageDraw.Draw(im); V = View(v, WH)
        for t, p in pts.items(): mark(d, V.xy(*p), t, WH)
        put(n, im)
    for n, (v, line, oth) in SEC.items():
        im = base(v, WH, 0, v == "atl"); d = ImageDraw.Draw(im); V = View(v, WH); p, q = V.xy(*line[0]), V.xy(*line[1])
        d.line((p, q), fill="white", width=6); d.line((p, q), fill="#c2185b", width=3); mark(d, p, "P", WH); mark(d, q, "Q", WH); put(n+"-b", im)
        sea = v == "atl"; fix = lambda h: h if sea else [max(0, x) for x in h]; h = fix(section(*line))
        out["prof"][n] = {"true": {"h": h}, "rev": {"h": h[::-1]}, **{k: {"name": nm, "h": fix(section(a, b))} for k, (nm, a, b) in oth.items()}}
    for n, (v, names) in NAMED.items():
        im = base(v, BIG, 0); d = ImageDraw.Draw(im); V = View(v, BIG); f = font(27)
        for t, s, la, lo in names:
            x, y = V.xy(la, lo); w = d.textlength(s, font=f); x = min(max(x, w/2+6), BIG[0]-w/2-6)
            if t == "c": d.ellipse((x-6, y-6, x+6, y+6), fill=COL[t], outline="white", width=2); y += 24
            d.text((x-w/2, y-16), s, font=f, fill=COL[t], stroke_width=4, stroke_fill="white")
        put(n, im)
    (H/"regions.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
    print(len(out["size"]), "枚", sum((IMG/f"{n}.webp").stat().st_size for n in out["size"])//1024, "KB")
    for k, v in out["prof"].items(): print(k, {a: (min(b["h"]), max(b["h"]), b["h"][::10]) for a, b in v.items()})
