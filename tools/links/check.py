#!/usr/bin/env python3
"""全体マップの関連リンクと、章へ戻るリンクの行き先（ページと #）があるかを調べる。別リポジトリの分は公開中のページを見る。"""
import json, re, subprocess
from functools import cache
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
T = json.loads((ROOT / 'tools/links/units.json').read_text())


@cache
def text(p):
    if p.startswith(('/physics-lab/', '/chem-lab/')):
        r = subprocess.run(['curl', '-sf', 'https://kaitoinoue0921.github.io' + p], capture_output=True, text=True)
        return r.stdout if r.returncode == 0 else None
    f = ROOT / p.lstrip('/')
    f = f / 'index.html' if f.is_dir() else f
    return f.read_text() if f.is_file() else None


bad, n, back = [], 0, 0
for s in T:
    rows = re.findall(r'<div class="mr">', text(f'/{s}/'))
    if len(rows) != len(T[s]):
        bad.append(f'{s}: 関連リンクのある章が {len(rows)}/{len(T[s])}')
    for block in re.findall(r'<div class="mr">(.*?)</div>', text(f'/{s}/')):
        for h in re.findall(r'href="([^"]+)"', block):
            n += 1
            p, _, a = h.partition('#')
            t = text(p)
            ok = t is not None and (not a or (f'"{a[2:]}"' in t if a.startswith('u=') else f'id="{a}"' in t))
            if not ok:
                bad.append(h)
for d in ('works/math-notes/items', 'works/physics-notes/items', 'works/math-patterns', 'works/physics-patterns', 'todai-math-map/n', 'juken/guide'):
    for f in (ROOT / d).rglob('*.html'):
        for s, u in re.findall(r'href="/(math|physics|chemistry)/#u-([a-z0-9]+)"', f.read_text()):
            back += 1
            if f'id="u-{u}"' not in text(f'/{s}/'):
                bad.append(f'{f}: {s} {u}')
print('マップから', n, '本、戻り', back, '本、切れ', len(bad), bad[:10])
raise SystemExit(bool(bad))
