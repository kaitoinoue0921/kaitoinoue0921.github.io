#!/usr/bin/env python3
"""気象庁 ClimatView の平年値(1991-2020)を取り、climate.json に保存する。"""
import csv, io, json, subprocess, sys
sys.dont_write_bytecode = True
from questions import ST
IDS = [v[0] for v in ST.values()]
out = {}
for n in IDS:
    url = f"https://www.data.jma.go.jp/cpd/monitor/climatview/download.php?n={n}&ys=2025&ms=1&ye=2025&me=12"
    raw = subprocess.run(["curl", "-sL", "-m", "40", url], capture_output=True).stdout.decode("cp932", "replace")
    rows = list(csv.reader(io.StringIO(raw)))
    try:
        h = [c.strip() for c in rows[0]]
        body = [r for r in rows if r and r[0].strip() == "2025"]
        t = [float(r[6]) for r in body]; p = [float(r[7]) for r in body]
        assert len(t) == len(p) == 12
        out[n] = {"name": h[2], "country": h[3], "lat": h[4], "lon": h[5], "alt": h[6], "t": t, "p": p, "url": url}
        print(n, h[2], h[3], h[4], h[6], t, p)
    except Exception as e:
        print("NG", n, rows[0][:5] if rows else "", repr(e)[:80])
json.dump(out, open("climate.json", "w"), ensure_ascii=False, indent=1)
