#!/usr/bin/env python3
"""国土地理院の地理院タイルから問題の地図(../img/*.webp)を切り出し、断面と標高を maps.json に保存する。要 Pillow。
地図を足すときは MAPS、断面は PROF、標高を確かめる地点は PTS に書く。位置は切り出した画像の中の画素。"""
import io, json, math, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
H = Path(__file__).parent; IMG = H.parent/"img"; IMG.mkdir(exist_ok=True)
C = Path(tempfile.gettempdir())/"gsi-tiles"; C.mkdir(exist_ok=True)
S, B = (480, 360), (640, 480)
# 名前: 地図の種類, 緯度, 経度, 縮尺(ズーム), 大きさ
MAPS = {
 "momose": ("std", 35.462, 136.035, 14, S), "obitsu": ("std", 35.405, 139.905, 14, S), "shirone": ("std", 37.770, 139.030, 14, S),
 "akiyoshi": ("std", 34.240, 131.3128, 15, S), "numata": ("std", 36.640, 139.050, 14, S), "katsunuma": ("std", 35.640, 138.700, 14, S),
 "kujukuri": ("std", 35.540, 140.430, 14, S), "ago": ("std", 34.290, 136.810, 13, S), "hakodate": ("std", 41.768, 140.715, 13, S),
 "muroto": ("std", 33.285, 134.150, 14, S), "tonami": ("std", 36.610, 136.930, 14, S), "santome": ("std", 35.830, 139.490, 14, S), "kaizu": ("std", 35.150, 136.660, 14, S),
 "shirone-b": ("std", 37.770, 139.030, 14, B), "muroto-b": ("std", 33.285, 134.150, 15, B), "numata-b": ("std", 36.640, 139.050, 14, B),
 "hakodate-b": ("std", 41.768, 140.715, 13, B),
 "makuhari-old": ("ort_old10", 35.6583, 140.0555, 14, (640, 380)), "makuhari-new": ("std", 35.6583, 140.0555, 14, (640, 380)),
 "tama-old": ("ort_old10", 35.620, 139.425, 15, (640, 380)), "tama-new": ("std", 35.620, 139.425, 15, (640, 380)),
}
PTS = {"shirone-b": {"A": (112, 300), "B": (300, 120), "C": (125, 120), "D": (110, 400)},
       "muroto-b": {"A": (250, 120), "B": (445, 425), "C": (520, 195), "D": (405, 310)}}
# 断面: 地図, 問題の線, 比べる線(どれも同じ地図の上の実際の断面)
PROF = {"numata": ("numata-b", ((90, 250), (560, 250)), [((330, 20), (330, 440)), ((420, 440), (560, 60))]),
        "hakodate": ("hakodate-b", ((215, 330), (560, 130)), [((250, 420), (250, 180)), ((330, 270), (600, 110))])}
def get(url, f):
    f = C/f
    if not f.exists():
        r = subprocess.run(["curl", "-sf", "-m", "20", "--retry", "2", url], capture_output=True)
        if r.returncode not in (0, 22, 56): raise SystemExit(f"取得できない: {url}")
        f.write_bytes(r.stdout)
    return f.read_bytes()
def tile(l, z, x, y): e = "jpg" if l == "seamlessphoto" else "png"; return get(f"https://cyberjapandata.gsi.go.jp/xyz/{l}/{z}/{x}/{y}.{e}", f"{l}_{z}_{x}_{y}.{e}")
def origin(la, lo, z, wh):
    n = 256*2**z; s = math.radians(la)
    return round((lo+180)/360*n-wh[0]/2), round((1-math.asinh(math.tan(s))/math.pi)/2*n-wh[1]/2)
def crop(l, la, lo, z, wh):
    x0, y0 = origin(la, lo, z, wh); im = Image.new("RGB", wh, "#f0f")
    T = [(x, y) for x in range(x0//256, (x0+wh[0]-1)//256+1) for y in range(y0//256, (y0+wh[1]-1)//256+1)]
    with ThreadPoolExecutor(4) as ex: R = list(ex.map(lambda t: tile(l, z, *t), T))
    for (x, y), b in zip(T, R):
        if not b: raise SystemExit(f"タイルが無い {l} {z}/{x}/{y}")
        im.paste(Image.open(io.BytesIO(b)).convert("RGB"), (x*256-x0, y*256-y0))
    return im
def latlon(m, p):
    _, la, lo, z, wh = MAPS[m]; x0, y0 = origin(la, lo, z, wh); n = 256*2**z
    return math.degrees(math.atan(math.sinh(math.pi*(1-2*(y0+p[1])/n)))), (x0+p[0])/n*360-180
def dem(la, lo):
    """10mメッシュの標高タイル(dem_png)から読む。海などで値が無い所は0。"""
    n = 256*2**14; X = (lo+180)/360*n; Y = (1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
    b = tile("dem_png", 14, int(X)//256, int(Y)//256)
    if not b: return 0
    r, g, u = Image.open(io.BytesIO(b)).convert("RGB").getpixel((int(X) % 256, int(Y) % 256)); v = r*65536+g*256+u
    return 0 if v == 2**23 else round((v if v < 2**23 else v-2**24)*.01, 1)
def profile(m, line, k=81):
    (a, b), (c, d) = line; p, q = latlon(m, line[0]), latlon(m, line[1])
    km = math.hypot((p[0]-q[0])*111.2, (p[1]-q[1])*111.3*math.cos(math.radians(p[0])))
    h = [dem(*latlon(m, (a+(c-a)*i/(k-1), b+(d-b)*i/(k-1)))) for i in range(k)]
    return {"km": round(km, 1), "h": h}
FONT = next((f for f in ("/System/Library/Fonts/Helvetica.ttc", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf") if Path(f).exists()), None)
def mark(d, p, t):
    x, y = p; f = ImageFont.truetype(FONT, 36) if FONT else ImageFont.load_default(36)
    d.ellipse((x-8, y-8, x+8, y+8), fill="#c2185b", outline="white", width=2)
    d.text((x+10, y-38), t, font=f, fill="#c2185b", stroke_width=4, stroke_fill="white")
if __name__ == "__main__":
    out = {"pts": {}, "prof": {}, "size": {}}
    for m, (l, la, lo, z, wh) in MAPS.items():
        im = crop(l, la, lo, z, wh); d = ImageDraw.Draw(im)
        for t, p in PTS.get(m, {}).items():
            a, o = latlon(m, p)
            e = json.loads(subprocess.run(["curl", "-s", "-m", "20", f"https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php?lon={o:.6f}&lat={a:.6f}&outtype=JSON"], capture_output=True, text=True).stdout)
            out["pts"].setdefault(m, {})[t] = float(e["elevation"]); mark(d, p, t)
        for k, (mm, line, others) in PROF.items():
            if mm != m: continue
            d.line(line, fill="white", width=6); d.line(line, fill="#c2185b", width=3); mark(d, line[0], "P"); mark(d, line[1], "Q")
            t = profile(m, line); out["prof"][k] = {"true": t, "rev": {"km": t["km"], "h": t["h"][::-1]}, **{f"o{i+1}": profile(m, x) for i, x in enumerate(others)}}
        im.save(IMG/f"{m}.webp", quality=82, method=6); out["size"][m] = wh
    (H/"maps.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
    print(len(MAPS), "枚", sum(f.stat().st_size for f in IMG.glob("*.webp"))//1024, "KB", out["pts"])
