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
# 数学II・IIIの「微分法」「積分法」は、課程の名前を付けて分ける
GROUP = {m[1]: m[2].strip() for f in sorted((ROOT / 'math/src').glob('formulas*.txt'))
         for m in re.finditer(r'^## (\S+) \|[^|]+\| (.+)', f.read_text(), re.M)}
FULL = {s: {u: n + (f'（{GROUP[u]}）' if s == 'math' and list(NAME[s].values()).count(n) > 1 else '') for u, n in NAME[s].items()} for s in T}
assert all(set(T[s]) == set(NAME[s]) for s in T)


def put(path, block, anchor, after, A=A, Z=Z):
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
    return ' ／ '.join(f'<a href="/{s}/#u-{i}">{NAME[s][i]}</a>' for i in dict.fromkeys(ids))


def bar(s, u, cur, item, pat):
    """単元の帯。math/src/unit.mjs の ubar() と同じ並び"""
    tabs = [('unit', f'/{s}/{u}/' + (f'#{item}' if item else ''), '単元のページ'), ('sheet', f'/math/formulas/#{u}', '公式一覧'),
            ('note', f'/works/math-notes/items/#{u}', 'ノート'), *([('pat', f'/works/math-patterns/{pat}', '解き方の型')] if pat else []),
            ('map', f'/todai-math-map/n/#u-{u}', '受験数学マップ')]
    return ('<link rel="stylesheet" href="/math/assets/ubar.css"><nav class="ubar" aria-label="単元と教材">'
            f'<a class="hm" href="/{s}/">{MAP[s]}</a><i>›</i><a class="un" href="/{s}/{u}/">{FULL[s][u]}</a><span class="tb">'
            + ''.join(f'<a href="{h}"' + (' aria-current="true"' if k == cur else '') + f'>{t}</a>' for k, h, t in tabs) + '</span></nav>')


def bars():
    """単元のページがある章の教材（ノート・パターン図鑑・例題・受験数学マップ）の一番上に、同じ帯を入れる"""
    n = 0
    for u, t in T['math'].items():
        if not t.get('page'):
            continue
        page = (ROOT / t['page'].strip('/') / 'index.html').read_text()
        # 単元のページの見開き。data-n はその項目のもとになったノートの項目id（math/src/theory/page.mjs が書く）
        secs = {m[1]: m[0] for m in re.finditer(r'<section class="sp\b[^>]* id="([^"]+)"[\s\S]*?</section>', page)}
        assert len(secs) > 1, f'{t["page"]} に見開きが見つからない（ページの作りが変わった？）'
        of_note = {}
        for i, x in secs.items():
            for k in ''.join(re.findall(r' data-n="([^"]*)"', x.split('>', 1)[0])).split():
                of_note.setdefault(k, i)
        of_guide = lambda g: next((i for i, x in secs.items() if f'data-q="g:{g}"' in x), '')
        pat = t['pattern'][0][0] if t.get('pattern') else ''
        jobs = [(f, 'note', of_note.get(f.stem, '')) for f in sorted((ROOT / 'works/math-notes/items').glob('*.html'))
                if re.search(rf'<article class="item"[^>]*data-unit="{u}"', f.read_text())]
        jobs += [(ROOT / 'works/math-patterns' / pat, 'pat', '')] if pat else []
        jobs += [(ROOT / f'juken/guide/math/{g}/index.html', '', of_guide(g)) for g in t.get('guide', []) + t.get('setItems', [])]
        jobs += [(f, 'map', '') for f in sorted((ROOT / 'todai-math-map/n').glob('*.html')) if f'href="/math/#u-{u}"' in f.read_text()]
        for f, cur, item in jobs:
            b = bar('math', u, cur, item, pat)
            if cur == 'pat':  # 帯のある単元では、はじめから明るい表示にする
                b = "<script>try{if(!localStorage.getItem('pattern-theme'))document.documentElement.dataset.theme='light'}catch(e){}</script>" + b
            n += put(f, b, r'<body[^>]*>\n?', True, '<!--unit-bar-->', '<!--/unit-bar-->')
    print('単元の帯', n, 'ページを更新')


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
    bars()
