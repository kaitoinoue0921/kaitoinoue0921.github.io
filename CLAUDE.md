# 小さな実験室（kaitoinoue0921.github.io）

個人サイト。GitHub Pages で main ブランチをそのまま配信している。ビルド工程はない（静的ファイル）。

## 公開の流れ（2026-12-09・ChatGPT も同じ）
まず公開し、間違いは後の PR で直す。
- ブランチを切って通常の PR を出す（draft にしない）。site-check が通ると auto-merge が main にマージし、Pages の配信まで自動で進む。
- 小さな文言の置換は Actions の「Chat site edit」を mode=publish で実行すると、検査して main に直接出る（draft は案のブランチを作るだけ）。
- 止めたいときは draft か hold ラベル。.github/ を変える PR は自動マージしない。

## 書き方のきまり
- コミットメッセージは日本語で、何をどう変えたかを1行で（例: `化学ノート: 単元マップを追加`）。
- 文章は大げさな言葉を使わず、状態を正直に書く（making/index.html の方針）。
- 新しいページを公開したら `sitemap.xml` に足す。中身の薄いページは `<meta name="robots" content="noindex">` にする（AdSense 審査のため）。
- 広告対象ページの head には AdSense（`ca-pub-1744436882685241`）、body の最後には GoatCounter（`kaitoinoue.goatcounter.com`）と共通フッター（`<footer class="site-footer">`）を入れる。
- `life.html` と `NEXT_SESSION.md` は .gitignore 済みの私的なファイル。公開しない。

## 主な場所
- `index.html` トップ / `works/` 作ったもの一覧 / `juken/` 受験・学習 / `about/` 運営者情報 / `support/` 寄付（Stripe）
- 恐竜（dinosaur/）と地理の資料の読み取り（juken/geo/）は広告あり。画面の下の小さい帯だけ（`data-overlays="collapsed-bottom"`）で、全画面に出る広告やポップアップは使わない（2027-01-01 本人の指示）。タグは dinosaur/src/seo.mjs と juken/geo/src/yomikata.py に1か所ずつ。
- 広告の決まりは `tools/ads/check.py` が点検する（PR の site-check と、毎朝の ads-check。サクッと英和・受験英語ノートも対象）。広告を置く場所を変えるときは本人の指示を受けてから `tools/ads/rules.json` を直す。点検を通すために緩めない。広告の入ったページを自動のブラウザで繰り返し開かない（無効なアクセスと見なされるため）。
- 受験の入口・解法ガイド・共通テスト形式の演習・高校ノート・受験数学マップは広告なし。解法ガイドは閲覧計測も行わない。
- juken/guide/content/*.json に自作の教材を追加し、python3 tools/build_study_guide.py を実行する。科目別HTML・検索索引・オフライン版・sitemap.xml が更新される。過去問は公式公開先と書誌情報を使う。
- `juken/geo/` 地理 資料の読み取りドリル。index.html は**手で直さない**。問題と解説は `juken/geo/src/questions.py`、画面は `template.html` を直して `python3 juken/geo/src/build.py`（気候区分などの検算つき）。データの取り直しは同じ場所で `python3 fetch_climate.py`・`fetch_stats.py`・`fetch_trade.py`（貿易）。地図は `fetch_maps.py`（国土地理院のタイルを切り抜く。要 Pillow）、`juken/geo/chishiki/` 知識の整理は `knowledge.py` を直して同じ build.py。都市の道路網・空中写真・都市人口率は `fetch_city.py`（→`city.json`）、景観写真は `fetch_photos.py`（→`photos.json`。Wikimedia Commons の CC0・PD・CC BY・CC BY-SA だけを使い、撮影者とライセンスを知識の整理の「写真の出典」に載せる）。地誌の地図・大陸の断面・地名入りの地図は `fetch_regions.py`（→`regions.json`。標高は Terrain Tiles、海岸線と国境は Natural Earth の日本の立場の版）。図法・海峡・海の区分の図と二酸化炭素の排出量は `fetch_world.py`（→`world.json`。要 matplotlib）。災害と防災の図と国ごとの災害の統計は `fetch_hazard.py`（→`hazard.json`。要 matplotlib。画像は `h-` で始まり、出典は build.py の `SRC` に画像の名前で書く）。知識の表に並べる図と写真は knowledge.py の `PICS`、地名入りの地図の名前は `REGMAP`。組み合わせ形式の問題は questions.py の `M`（選択肢6つと選択肢ごとの○×は build.py が作る）。入口の「出題範囲の全体マップ」は `units.py`（学習指導要領の項目の順。問題を足したら項目にも入れる。漏れると build.py が止まる。ほかのページの例題との対応は `SITES`。変えたら `python3 tools/build_study_guide.py` も実行すると、例題の側の戻るリンクもそろう。項目は `/juken/geo/#u-項目id` で直接開ける）、使い方のページ `juken/geo/tsukaikata/` は `howto.html`。過去問は年度と問題番号だけを示し、問題文や図は載せない。
- 医学部受験ロードマップ（/igakubu-roadmap/）は別リポジトリ `~/igakubu-roadmap` から配信。このリポジトリにあった古い写しは2026-11-22に削除
- `math/` 数学の星図（扉）・公式一覧・数学とは何か。HTML は**手で直さない**。`math/src/` を直して `node math/src/check.mjs`（検算）→ `node math/src/build.mjs`。部品は `tools/sheet/`（README あり、物理・化学と共通）。`math/kyotsu-2022-log/`（共通テスト2022の対数）は `math/src/log2022.mjs` から。答えの検算は `node math/src/log2022.check.mjs`。`math/vector/` などは単元のページ（公式・型・例題を1項目1見開きにまとめたもの）。22単元すべてが `math/章id/` にある。項目と手順は `math/src/units-1〜3.txt`（ベクトルは `unit.mjs` の `UNITS`）、単元どうしの前提は `unit.mjs` の `REL`。図と番号つきの説明・段階式の演習を持つ単元（`math/src/theory/data/<章id>.json` があるもの）は `math/src/theory/page.mjs` の見開きになる。原稿は `math/src/theory/<章id>.py`（図は `<章id>_f.py`）で、`python3 math/src/theory/build.py <章id>` → `build.mjs` の順に実行する。画面の検査は `tests/math/spread.cjs`。中身は公式一覧・パターン図鑑・ノート・解法ガイド・受験数学マップから組み立てるので、文を直すときは元の教材を直して build.mjs を実行する。
- `physics/` 物理の太陽系儀（扉）・公式一覧・物理とは何か。作り方は `math/` と同じ（`node physics/src/check.mjs` → `node physics/src/build.mjs`）。章の本文と問題は別リポジトリ physics-lab。
- `chemistry/` 化学の地底図（扉）・公式と反応式の一覧・化学とは何か。作り方は同じ（`node chemistry/src/check.mjs` で原子の数と電荷のつり合いを確かめる → `node chemistry/src/build.mjs`）。
- `dinosaur/` 恐竜、なぜ分かる？。index.html は**手で直さない**。1題は `dinosaur/src/deep/<id>/` の `topic.mjs`（文・出典）・`scene.js`（図の動き）・`scene.css`（図はすべて自作のSVG）を直して `node dinosaur/src/build.mjs`。動かして確かめる形の題は `dinosaur/<id>/` に1ページずつあり、文と図は `dinosaur/src/deep/<id>/`、5画面をめくる共通の動きは `deep/core.js`・`shell.mjs`。論文にない値を出すときは「目安」「計算値」と画面に書く。 図鑑と「自分とくらべる」は `dinosaur/src/zukan/`（値と出典は `data.mjs` だけに書く。骨格は各題の図を読む）。
- `works/{math,physics,eng-grammar}-notes/index.html` 高校ノート。別の場所でビルドした1ファイル版（1〜2MB）。元のソースはこのリポジトリにない。`works/chem-notes/` は /chem-lab/ への転送ページだけ。
- `tools/links/` 数学・物理・化学の全体マップの章と、ノート・パターン図鑑・解法ガイド・受験数学マップの対応表（units.json）。両側のリンクはここから作る。直し方は README。
- `assets/look.css` 学習ページの見た目の決まり（トップと同じ書体・線・余白）。各ページの `<html data-look="…">` で種類を選ぶ。解法ガイドは同じ値を `juken/guide/guide.css` の末尾に書いてある。数学・物理・化学の公式一覧は `math/assets/sheet.css`。明るい・暗いは `assets/look.js`（既定は明るい、`look-theme` に保存）。道具・ゲーム・地図・模試・Blue Note も同じ仕組み（種類は tmap・sai・obon・band・top・mock・idea・blue）。表示の切り替えボタンは `.look-here` があればその中、なければ上の帯に置く。アプリのサポートページ・まちのコエ・家系図には付けない。スタディスポットMAPも付けない（2027-01-01 本人の指示で元の見た目に戻した）。
- `assets/marks.js`・`juken/sync/` 「覚えた」「できた」の印を合言葉で端末の間にそろえる（数学・物理・化学・英語、東大数学の地図、共通テスト形式の演習。chem-lab・physics-lab・eigo-kouryaku・eigo-tango のページも同じファイルを読む）。合言葉を設定した端末だけが通信する。教科を足すときは marks.js の `SUBJECTS` に1行、形の違う記録は `rows` で1つ足し（つないだ端末では、足した分だけを初めてつなぐのと同じに扱う）、印を付けるページが `storage` イベントで読み直すことと、marks.js を読み込むこと（`math/assets/record.js` の末尾と同じ書き方）を確かめる。印の保存名を変えたら `SUBJECTS` も直す。検査は `node tests/marks/sync.test.cjs`。保存先の作りは `juken/sync/marks-schema.sql`（Supabase の study-map）。
- `works/*-notes/items/` ノートを1項目1ページに分けたもの。**手で直さない**。ノートを差し替えたら `python3 tools/build_note_pages.py` で作り直す（sitemap.xml の `/items/` 行と、`tools/links/back_links.py` が入れる単元の帯・戻るリンクも作り直される）。ノートを変えずに実行したときは差分が出ない。出たらコミットせず、原因を先に調べる。
- `todai-math-map/n/` 受験数学マップを1ノード1ページにしたもの。**手で直さない**。`python3 tools/build_mathmap_pages.py` で作り直す（入試問題の本文 pastexams/kakomon は項目ページに載せない）。`~/todai-math-map/` で数学マップを作り直して app.html を差し替えたときは、`python3 tools/build_mathmap_pages.py` も実行してからコミットする。
- `assets/katex/` 項目ページ用の KaTeX（ノートから抜き出したもの）
- `t/` 家庭教師の生徒用「今週の問題」（`weeks.json`）、`works/saitama-*` 埼玉大対策
- `study-map/` スタディスポットMAP（Supabase）

## 節約のきまり
- モデルは `.claude/settings.json` で `opusplan`（計画モードのときだけ Opus、作業は Sonnet）、考える量は medium、上限 high にしてある。
- 方針が決まった手作業（ページの一括生成、多数ファイルの編集、表示やリンクの確認）は、サブエージェント `worker`（Sonnet）に仕様を渡して任せる。Opus は方針決めと最後の確認だけ。
- 1つのセッションでは1つのテーマだけ。別のテーマは新しいセッションで。
- 1〜2MB の HTML は丸ごと読まない。`grep -o` や Python で必要な部分だけ取り出す。
- 見た目の確認: `python3 -m http.server 8765 --bind 127.0.0.1` を立て、`NODE_PATH=$(npm root -g) node` から Playwright（Chromium はインストール済み）でスクリーンショットを撮る。止めるときは `kill $(pgrep -f "[h]ttp.server 8765")`（`pkill -f` は自分のシェルも止める）。

## ローカルとクラウドの分担
- Search Console・AdSense・GoatCounter・Stripe など、ブラウザでログインして見る作業はローカル（Mac）の Claude がやる。やることの一覧は `.claude/local-tasks.md`。
- ローカルが書き出した Search Console の数字は `.claude/gsc/` に置かれる。クラウドではそれを読んで、タイトルや説明文を直す。
