# 全体マップと既存ページの対応表

`units.json` が、数学の星図・物理の太陽系儀・化学の地底図の章と、ほかのページの対応を持つ。章idは `*/src/formulas*.txt` と同じ。
- `pattern` パターン図鑑（[ファイル, 一部の型だけのときの名前]）、`guide` 解法ガイドの例題、`set`/`setItems` 類題セット、`map` 受験数学マップの単元名
- 合うものが無い章には何も書かない。

直したら次の順に実行する。
1. `node math/src/build.mjs`、`node physics/src/build.mjs`、`node chemistry/src/build.mjs`（マップ → 各ページ）
2. `python3 tools/build_study_guide.py`、`python3 tools/build_mathmap_pages.py`（例題・数学マップ → 章）
3. `python3 tools/links/back_links.py`（ノートの項目ページ・パターン図鑑 → 章）。ノートを作り直したときも実行する。
4. `python3 tools/links/check.py`（リンク切れの検査）

章は `/math/#u-vector` の形で直接開ける。化学のパターン図鑑は別リポジトリ chem-lab にあり、`python3 tools/links/back_links.py ../chem-lab` で同じ戻るリンクが付く。

## もう一度やる所
3つのマップの `math/assets/weak.js` が、解法ガイドで「詰まった」とした例題、化学の図鑑で「わからない」「解説で理解」とした短問、章の「苦手」の印を集めて出す。
化学の図鑑に項目や短問を足したら `python3 tools/links/chem_items.py ../chem-lab` で `chemistry/items.json` を作り直す。
パターン図鑑・ノート・Physics Lab は「できた」しか記録しないので、集めていない。

## 単元のページ
章に `page` があると、マップからの関連リンクはその1本にまとまる。`back_links.py` が、その章のノート・パターン図鑑・例題・受験数学マップの一番上に同じ帯を入れる。
単元を増やす手順：`math/src/unit.mjs` の `UNITS` に章を足す → `units.json` の章に `"page": "/math/章id/"` を足す → 上の1〜4を実行 → `sitemap.xml` に足す。
公式がひとつでもページから漏れると、build.mjs が止まる。使っていないノートの例題は、実行時に表示される。
記録：「覚えた」は公式一覧・ノート・パターン図鑑の印と同じもの。問題ごとの「できた・もう一度」は `math-unit-v1`、解法ガイドの例題だけは解法ガイドの記録を使う。
