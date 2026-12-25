#!/usr/bin/env python3
"""ノートの項目ページとパターン図鑑に、全体マップの章へ戻るリンクを差し込む。何度実行しても同じ結果になる。
使い方: python3 tools/links/back_links.py [chem-lab のフォルダ]"""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
T = json.loads((ROOT / 'tools/links/units.json').read_text())
MAP = {'math': '数学の星図', 'physics': '物理の太陽系儀', 'chemistry': '化学の地底図'}
A, Z = '<!--unit-links-->', '<!--/unit-links-->'
NAME = {s: {m[1]: m[2].strip() for f in sorted((ROOT / s / 'src').glob('formulas*.txt'))
            for m in re.finditer(r'^## (\S+) \| ([^|]+)', f.read_text(), re.M)} for s in T}
assert all(set(T[s]) == set(NAME[s]) for s in T)


def put(path, block, anchor, after):
    s = path.read_text()
    t = re.sub(re.escape(A) + '.*?' + re.escape(Z) + '\n?', '', s, flags=re.S)
    m = list(re.finditer(anchor, t))
    assert len(m) == 1, (str(path), len(m))
    i = m[0].end() if after else m[0].start()
    t = t[:i] + A + block + Z + '\n' + t[i:]
    if t != s:
        path.write_text(t)
    return t != s


def links(s, ids):
    return ' ／ '.join(f'<a href="/{s}/#u-{i}">{NAME[s][i]}</a>' for i in ids)


def notes(s, folder, prefix):
    n = 0
    for f in sorted((ROOT / folder).glob('*.html')):
        m = re.search(r'<article class="item"[^>]*data-unit="([^"]+)"', f.read_text())
        if not m:
            continue
        u = m[1].removeprefix(prefix)
        n += put(f, f'<p class="back">この単元のほかの教材：<a href="/{s}/#u-{u}">{MAP[s]}の「{NAME[s][u]}」</a></p>',
                 r'<p class="back"><a href="\./">', False)
    print(folder, n, 'ページを更新')


def patterns(s, folder):
    use = {}
    for i, t in T[s].items():
        for f, _ in t.get('pattern', []):
            use.setdefault(f.split('#')[0], []).append(i)
    n = 0
    for f, ids in use.items():
        n += put(folder / f, f'<p class="howto">{MAP[s]}で見る：{links(s, ids)}</p>', r'<div class="crumbs">.*?</div>\n?', True)
    n += put(folder / 'index.html', f'<p class="howto">単元の全体は、<a href="/{s}/">{MAP[s]}</a>で見渡せます。</p>',
             r'<div class="footer">', False)
    print(folder, n, 'ページを更新')


if len(sys.argv) > 1:
    patterns('chemistry', Path(sys.argv[1]) / 'patterns')
else:
    notes('math', 'works/math-notes/items', '')
    notes('physics', 'works/physics-notes/items', 'ph-')
    patterns('math', ROOT / 'works/math-patterns')
    patterns('physics', ROOT / 'works/physics-patterns')
