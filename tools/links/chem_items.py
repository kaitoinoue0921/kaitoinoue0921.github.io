#!/usr/bin/env python3
"""化学の図鑑(chem-lab)の短問idが、どの章のどの項目かの表 chemistry/items.json を作る。
使い方: python3 tools/links/chem_items.py ../chem-lab  図鑑に項目や短問を足したら実行する。"""
import json, re, sys
from html import unescape
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
s = (Path(sys.argv[1]) / 'atlas/index.html').read_text()
T = json.loads((ROOT / 'tools/links/units.json').read_text())['chemistry']
out, n = {}, 0
units = [(m.start(), m[1]) for m in re.finditer(r'<section[^>]*data-unit="([bc]\d\w)"', s)]
arts = [(m.start(), m[0]) for m in re.finditer(r'<article\b[^>]*class="[^"]*\bitem\b[^"]*"[^>]*>', s)]
for k, (i, tag) in enumerate(arts):
    body = s[i:arts[k + 1][0] if k + 1 < len(arts) else len(s)]
    kz = list(dict.fromkeys(re.findall(r'class="[^"]*\bkz-q\b[^"]*"[^>]*data-kz="([^"]+)"|data-kz="([^"]+)"', body)))
    kz = [a or b for a, b in kz]
    iid = re.search(r'\bid="([^"]+)"', tag)[1]
    u = max((x for x in units if x[0] < i), default=(0, None))[1]
    t = re.search(r'<h[1-4][^>]*>(.*?)</h[1-4]>', body, re.S)
    if u in T and kz and t:
        out.setdefault(u, []).append([iid, unescape(re.sub(r'<[^>]+>', '', t[1])).strip(), kz]); n += len(kz)
print({u: len(v) for u, v in out.items()}, n, '問'); assert set(out) == set(T), set(T) - set(out)
(ROOT / 'chemistry/items.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')) + '\n')
