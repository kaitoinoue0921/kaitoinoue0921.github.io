#!/usr/bin/env python3
"""都市の問題の図を作り、../img/ と city.json に保存する。要 Pillow。
街路: OpenStreetMap の道路だけを Overpass API から取って描く。空中写真: 地理院タイル(seamlessphoto)。都市人口率の推移と最大都市の割合: 世界銀行。"""
import json, math, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageDraw
import fetch_maps as F
H = Path(__file__).parent; IMG = H.parent/"img"; C = Path(tempfile.gettempdir())/"geo-osm"; C.mkdir(exist_ok=True)
UA = "geo-study-figures/1.0"; WH = (640, 480)
# 名前: 緯度, 経度, 図の横幅(km)
ROADS = {"paris": (48.8738, 2.2950, 2.4), "barcelona": (41.3925, 2.1620, 2.4), "fes": (34.0640, -4.9740, 1.6), "canberra": (-35.3080, 149.1260, 6),
         "washington": (38.9050, -77.0370, 3), "kyoto": (35.0050, 135.7600, 2.4), "sapporo": (43.0590, 141.3500, 2.4), "denen": (35.5965, 139.6640, 1.4)}
# 名前: 緯度, 経度, ズーム
PHOTO = {"marunouchi": (35.6805, 139.7645, 16), "kyojima": (35.7165, 139.8225, 17), "oi": (35.6060, 139.7560, 15), "yokkaichi": (34.9630, 136.6420, 16),
         "tamant": (35.6330, 139.4300, 16), "mall": (35.8780, 139.8270, 16)}
LINE = "JPN KOR CHN IND THA BRA NGA GBR FRA AUS ARG EGY".split()
WIDE = {"motorway": 7, "trunk": 7, "primary": 6, "secondary": 5, "tertiary": 4}; FOOT = ("footway", "path", "service", "steps")
def roads(k):
    la, lo, km = ROADS[k]; f = C/f"{k}.json"
    if not f.exists():
        dy, dx = km*.75/2/111.2, km/2/(111.3*math.cos(math.radians(la)))
        q = ('[out:json][timeout:40];way["highway"~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|pedestrian|road'
             + ("|"+"|".join(FOOT) if k == "fes" else "") + f')(_link)?$"]({la-dy},{lo-dx},{la+dy},{lo+dx});out geom tags;')
        t = subprocess.run(["curl", "-s", "-m", "50", "-A", UA, "--data-urlencode", "data="+q, "https://overpass-api.de/api/interpreter"], capture_output=True, text=True).stdout
        if not t.rstrip().endswith("}"): raise SystemExit(f"道路が取れない {k}。少し待ってやり直す")
        f.write_text(t)
    W, Hh = WH[0]*2, WH[1]*2; s = W/km; im = Image.new("RGB", (W, Hh), "#f3f1ec"); g = ImageDraw.Draw(im)
    for e in json.loads(f.read_text())["elements"]:
        t = e["tags"]["highway"].replace("_link", "")
        if e["tags"].get("area") == "yes" or e["tags"].get("tunnel"): continue
        g.line([(W/2+(n["lon"]-lo)*111.3*math.cos(math.radians(la))*s, Hh/2-(n["lat"]-la)*111.2*s) for n in e["geometry"]], fill="#2b3240", width=round(WIDE.get(t, 2 if t in FOOT else 3)*1.33), joint="curve")
    im.resize(WH, Image.LANCZOS).save(IMG/f"{k}.webp", quality=72, method=6)
def photo(k):
    la, lo, z = PHOTO[k]; F.crop("seamlessphoto", la, lo, z, F.S).save(IMG/f"{k}.webp", quality=80, method=6)
def wb(i):
    d = json.loads(subprocess.run(["curl", "-s", "-m", "40", f"https://api.worldbank.org/v2/country/{';'.join(LINE)}/indicator/{i}?format=json&date=1960:2030&per_page=5000"], capture_output=True, text=True).stdout)[1]
    r = {}
    for x in d:
        if x["value"] is not None: r.setdefault(x["countryiso3code"], {})[int(x["date"])] = round(x["value"], 1)
    return r
if __name__ == "__main__":
    with ThreadPoolExecutor(2) as ex: list(ex.map(roads, ROADS)); list(ex.map(photo, PHOTO))
    u, p = wb("SP.URB.TOTL.IN.ZS"), wb("EN.URB.LCTY.UR.ZS"); last = max(u["JPN"])
    assert all(sorted(u[c]) == list(range(1960, last+1)) for c in LINE)
    json.dump({"size": {**{k: WH for k in ROADS}, **{k: F.S for k in PHOTO}}, "last": last, "line": {c: [u[c][y] for y in range(1960, last+1)] for c in LINE},
               "prim": {c: [p[c][max(p[c])], str(max(p[c]))] for c in LINE}}, open(H/"city.json", "w"), ensure_ascii=False, separators=(",", ":"))
    print("最新", last, {k: (IMG/f"{k}.webp").stat().st_size//1024 for k in [*ROADS, *PHOTO]})
