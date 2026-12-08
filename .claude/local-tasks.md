# ローカル（Mac の Claude）でやること

クラウドのセッションには、ブラウザも Google のログインもない。Search Console・AdSense・GoatCounter・Stripe のように画面を開く作業は、ここに書いてローカルでやる。
終わった項目は `[x]` にしてコミットする（クラウド側がそれを見て次に進む）。

## 1. 公開（最初に1回）
- [x] `claude/bold-brahmagupta-qeg5jp` ブランチを main に取り込んで push する
  ```
  git fetch origin
  git checkout main && git pull
  git merge origin/claude/bold-brahmagupta-qeg5jp
  git push origin main
  ```
- [x] 1〜2分待って、次のページが開くことを確かめる
  - https://kaitoinoue0921.github.io/works/chem-notes/items/
  - https://kaitoinoue0921.github.io/works/chem-notes/items/ch-matter-pure.html（化学式が描画されているか）
  - https://kaitoinoue0921.github.io/works/math-notes/items/patterns.html（着眼点まとめ）

## 2. Google Search Console（公開した日に）
- [x] 「サイトマップ」で `sitemap.xml` を送信し直す。状態が「成功」になり、検出された URL が 1131 前後になることを確かめる
- [x] 「URL 検査」で次の URL を1つずつ入れ、「インデックス登録をリクエスト」を押す（1日の上限があるので、この順で入るところまで）
  1. https://kaitoinoue0921.github.io/juken/
  2. https://kaitoinoue0921.github.io/works/math-notes/items/
  3. https://kaitoinoue0921.github.io/works/chem-notes/items/
  4. https://kaitoinoue0921.github.io/works/physics-notes/items/
  5. https://kaitoinoue0921.github.io/works/eng-grammar-notes/items/
  6. 各ノートの `items/patterns.html`（4つ）
  7. https://kaitoinoue0921.github.io/todai-math-map/n/

## 3. Search Console（2〜3週間後）
- [x] 「ページ」レポートで、登録済みのページ数と「検出 - インデックス未登録」の数を下の記録欄に書く
- [ ] 「検索パフォーマンス」→ 期間「28日間」→「ページ」タブを、表示回数の多い順に上位30件 CSV でエクスポートし、`.claude/gsc/YYYY-MM-DD-pages.csv` に保存してコミットする
  - 「クエリ」タブは書き出さない（このリポジトリは公開なので、ページ別の数字だけにする）
  - クラウドの Claude がこれを読んで、表示はあるのにクリックされないページのタイトルと説明文を直す

## 4. そのほかの画面の確認
- [x] AdSense: 審査の状態と、ads.txt に警告が出ていないかを見て、記録欄に書く
- [x] GoatCounter（https://kaitoinoue.goatcounter.com）: `/items/` で始まるページの訪問数を週に1回、記録欄に書く

## 4b. AdSense の再審査（3. のあと）
- [ ] 「有用性の低いコンテンツ」の判定（最終更新 10/22）は、項目ページ約1,100枚を公開した 10/23 より前のもの。項目ページが検索に載るのを待ってから再審査を出す
  - 目安: Search Console の「ページ」レポートで、登録済みのページが数百を超えてから
  - AdSense の「サイト」→ kaitoinoue0921.github.io →「審査をリクエスト」。結果は記録欄に書く
  - 項目ページは noindex にしない（それが審査で見てほしい中身なので）

## 5. 人がやること（Claude には頼めない）
- [ ] コミルの土曜の質問を記録する。名前は書かず、1行に「日付・学年・科目・単元・質問の要旨・どこでつまずいたか」。たまったら、クラウドの Claude に貼って「パターン集を作って」と頼む
- [ ] コミルの契約で、自分で作った教材の扱いと副業の決まりを確認する
- [ ] 卒業後（義務年限中）にサイトの広告収入を続けてよいか、県の担当に確認する

## 記録欄
| 日付 | 登録済みページ数 | 表示回数（28日） | クリック（28日） | AdSense | メモ |
|---|---|---|---|---|---|
| 2026-10-23 | （未確認） | 3か月で34 | 3か月で11 | 再審査待ち | 930ページ化の前 |
| 2026-10-23（夕） | （未確認） | — | — | — | 1131ページ化をmainに取り込み公開（sitemap.xml は1131件を配信中）、サイトマップ再送信済み（送信直後で検出数は数日後に確認。画面上は直前の読み込みが「取得できませんでした」のまま）、URL検査は /juken/ を再リクエスト、残り7件は同日に8件リクエスト済みのため省略 |
| 2026-10-23（確認） | — | — | — | — | 公開確認: chem-notes/items/・ch-matter-pure.html・math-notes/items/patterns.html が200、化学式の描画エラーなし（.katex 10個、エラー0）。マージ済みで origin/main と一致 |
| 2026-10-25（確認） | — | — | — | 要確認（有用性の低いコンテンツ）、ads.txt は承認済み、最終更新10/22 | GoatCounter 直近1週間は45訪問。/items/ 系は ch-matter-pure.html 2、prob-basic.html 1、math-notes/items 1 で、まだ少ない。Google経由3、bing 2。GoatCounter のメール未認証の案内が出ている |
| 2026-10-25（GSC ページ） | 1 | — | — | — | 「ページ」レポート: 登録済み1、未登録0（理由なし）、問題は検出されず。グラフの更新は2026/10/12ごろまでで、1131ページ化の分はまだ反映されていない。数日〜1週間後にもう一度見る |
