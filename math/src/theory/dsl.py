"""単元の原稿を書く部品。T＝理解する、X＝解く。build.py が data/<章id>.json に書き出し、page.mjs が画面に組む"""
import re
from kit import FIGS
TH, EX = {}, {}
def pic(k):
    F, cap = FIGS[k][-1]; F.label = cap; bad = F.lint(); assert not bad, (k, bad); return F.svg()
def why(t, *a): return f'<details class="wy"><summary>{t}</summary><ol>' + ''.join(f'<li>{x}</li>' for x in a) + '</ol></details>'
def ex(k, *a): return f'<div class="nb"><b>{k}</b>' + ''.join(f'<p>{x}</p>' for x in a) + '</div>'
def tbl(h, *rows):
    assert all(len(r) == len(h) for r in rows); return '<div class="tb"><table><tr>' + ''.join(f'<th scope="col">{x}</th>' for x in h) + '</tr>' + ''.join('<tr>' + ''.join(f'<{"th scope=row" if i == 0 else "td"}>{x}</{"th" if i == 0 else "td"}>' for i, x in enumerate(r)) + '</tr>' for r in rows) + '</table></div>'
def T(id, focus, goal, nums, right, back=None):
    svg = pic(id); n = re.findall(r'var\(--paper\)">(\d)</text>', svg); assert sorted(n) == [str(k) for k in range(1, len(nums) + 1)], (id, n)
    assert id not in TH; TH[id] = dict(focus=focus, goal=goal, fig=svg, cap=FIGS[id][-1][1], nums=nums, right=''.join(right), back=back)
def X(item, key, title, goal, q, same, guess, step):
    assert item not in EX; EX[item] = dict(key=key, title=title, goal=goal, q=q, same=same, guess=guess, step=step, fig=pic('x-' + key), cap=FIGS['x-' + key][-1][1])
