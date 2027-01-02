import {AD,ldPage} from '../seo.mjs';import fs from 'fs';import {dinos,human,d3} from './data.mjs';import {person} from '../animals.mjs';
const d=new URL('./',import.meta.url),rd=f=>fs.readFileSync(new URL(f,d),'utf8'),ex=(f,n)=>rd(f).replace(/^import.*\n/gm,'').replace('export const '+n,'const '+n);
const U='https://kaitoinoue0921.github.io/dinosaur/zukan/',T='恐竜図鑑',DE='恐竜の骨格を、時代・系統・大きさで並べかえる図鑑。自分の身長で横に並び、体重・速さ・かむ力・目・骨のつくりを人とくらべられます。出典つき。';
export const zukan=()=>`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>${T}｜大きさ・時代・体重を骨格でくらべる</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${DE}">
<link rel="canonical" href="${U}"><meta property="og:type" content="article"><meta property="og:site_name" content="小さな実験室"><meta property="og:title" content="${T}"><meta property="og:description" content="${DE}"><meta property="og:url" content="${U}"><meta property="og:image" content="https://kaitoinoue0921.github.io/dinosaur/ogp.png"><meta name="twitter:card" content="summary_large_image">
${ldPage(T,DE,'/dinosaur/zukan/')}${AD}
<link rel="icon" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@600&family=Zen+Kaku+Gothic+New:wght@500;700&family=JetBrains+Mono&display=swap">
<style>
${rd('../deep/core.css')}${rd('zukan.css')}</style></head><body>
<!-- このファイルは dinosaur/src/build.mjs から作る。手で直さない -->
<div aria-hidden="true"><i class="cor"></i><i class="cor"></i><i class="cor"></i><i class="cor"></i></div>
<div class="wrap"><header><a href="/dinosaur/">← 恐竜、なぜ分かる？</a><span class="hr"><button id="mo"></button></span></header>
<div class="tabs" role="group" aria-label="見方"><button data-t="list">図鑑</button><button data-t="cmp">自分とくらべる</button></div>
<section class="era-guide" aria-labelledby="era-guide-title">
<h2 id="era-guide-title">恐竜が生きた3つの時代</h2>
<p class="sm">恐竜と赤い人（170cm）は、3枚とも同じ縮尺。大陸と植物は、おおまかな模式図。</p>
<div class="ers">
<article class="er" style="--ec:#b58b52"><h3>三畳紀<small>約2億5200万〜2億100万年前</small></h3><p class="el">恐竜が生まれた。まだ小さなものが多い。</p>
<svg data-era="tri0" viewBox="0 0 400 250" role="img" aria-label="三畳紀の場面。エオラプトル、コエロフィシス、プラテオサウルスと、翼竜、人を同じ縮尺で並べた図"></svg>
<div class="ep"><figure><svg data-globe="tri0" viewBox="-100 -56 200 112" aria-hidden="true"></svg><figcaption><b>大陸はひとつ</b></figcaption></figure><figure><svg data-plant="tri0" viewBox="0 0 200 112" aria-hidden="true"></svg><figcaption><b>シダ、ソテツ、針葉樹</b></figcaption></figure></div></article>
<article class="er" style="--ec:#668b68"><h3>ジュラ紀<small>約2億100万〜1億4500万年前</small></h3><p class="el">首の長い恐竜が、巨大になった。</p>
<svg data-era="jur" viewBox="0 0 400 250" role="img" aria-label="ジュラ紀の場面。ブラキオサウルス、アロサウルス、ステゴサウルスと、翼竜、人を同じ縮尺で並べた図"></svg>
<div class="ep"><figure><svg data-globe="jur" viewBox="-100 -56 200 112" aria-hidden="true"></svg><figcaption><b>北と南に分かれ始める</b></figcaption></figure><figure><svg data-plant="jur" viewBox="0 0 200 112" aria-hidden="true"></svg><figcaption><b>針葉樹などの森が広がる</b></figcaption></figure></div></article>
<article class="er" style="--ec:#9a7181"><h3>白亜紀<small>約1億4500万〜6600万年前</small></h3><p class="el">角、よろい、トサカ。姿がいろいろになった。</p>
<svg data-era="cre" viewBox="0 0 400 250" role="img" aria-label="白亜紀の終わりの場面。ティラノサウルス、トリケラトプス、アンキロサウルスと、落ちてくる小惑星、人を同じ縮尺で並べた図"></svg>
<div class="ep"><figure><svg data-globe="cre" viewBox="-100 -56 200 112" aria-hidden="true"></svg><figcaption><b>今の形に近づく</b></figcaption></figure><figure><svg data-plant="cre" viewBox="0 0 200 112" aria-hidden="true"></svg><figcaption><b>花のさく植物がふえる</b></figcaption></figure></div></article></div>
<svg data-line viewBox="0 0 1000 120" role="img" aria-label="三畳紀、ジュラ紀、白亜紀と、恐竜のあとの時代の長さ。三畳紀の終わりと白亜紀の終わりに大量絶滅があり、鳥だけが今まで続いた"></svg>
<details><summary>くわしく読む</summary><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:18px">
<article style="border-top:5px solid #b58b52;padding-top:10px"><p style="font:12px var(--mono);color:var(--sub);margin:0">約2億5200万〜2億100万年前</p><h3 style="font:600 21px/1.5 var(--serif);margin:2px 0 8px">三畳紀｜恐竜の誕生</h3>
<p style="font-size:15px;line-height:1.85">巨大な絶滅のあと、生態系が回復していく時代。恐竜はこの時代の中ごろから後半に現れました。初期の恐竜には、細身で二本足で歩く小型の種類もいました。</p>
<ul style="font-size:14.5px;line-height:1.8;padding-left:1.2em;list-style:disc">
<li><b>大陸：</b>陸地の大部分がパンゲアという超大陸につながっていた。</li><li><b>気候：</b>内陸には乾燥地帯が広がり、季節差の大きい地域もあった。</li><li><b>植物：</b>シダ、ソテツ類、イチョウ類、針葉樹など。花を咲かせる植物はまだ広がっていない。</li><li><b>代表的な恐竜：</b>エオラプトル、ヘレラサウルス、コエロフィシス、プラテオサウルス。</li><li><b>同時代の生き物：</b>ワニに近い祖先の仲間、初期の哺乳形類、翼竜などもいた。</li><li><b>次の時代へ：</b>約2億100万年前の三畳紀末に大きな絶滅が起こり、多くの動物群が姿を消した。</li></ul></article>
<article style="border-top:5px solid #668b68;padding-top:10px"><p style="font:12px var(--mono);color:var(--sub);margin:0">約2億100万〜1億4500万年前</p><h3 style="font:600 21px/1.5 var(--serif);margin:2px 0 8px">ジュラ紀｜巨大恐竜の時代</h3>
<p style="font-size:15px;line-height:1.85">長い首と尾を持つ竜脚類が巨大化し、大型肉食恐竜も繁栄。羽毛を持つ小型獣脚類や、初期の鳥類につながる仲間も多様化しました。</p>
<ul style="font-size:14.5px;line-height:1.8;padding-left:1.2em;list-style:disc">
<li><b>大陸：</b>パンゲアが分裂し始め、北のローラシアと南のゴンドワナへ分かれていった。</li><li><b>気候：</b>温暖な時期が多く、湿潤な地域には森林が広がった。地域差も大きい。</li><li><b>植物：</b>シダ、ソテツ類、イチョウ類、針葉樹が森林をつくった。</li><li><b>代表的な恐竜：</b>アロサウルス、ステゴサウルス、ブラキオサウルス、ディプロドクス、アパトサウルス。</li><li><b>空と海：</b>翼竜が空を飛び、海では首長竜や魚竜などの海生爬虫類が繁栄。これらは恐竜とは別のグループ。</li><li><b>進化：</b>始祖鳥など、鳥類に近い特徴を持つ動物が現れる。鳥類は獣脚類恐竜の系統から進化した。</li></ul></article>
<article style="border-top:5px solid #9a7181;padding-top:10px"><p style="font:12px var(--mono);color:var(--sub);margin:0">約1億4500万〜6600万年前</p><h3 style="font:600 21px/1.5 var(--serif);margin:2px 0 8px">白亜紀｜恐竜の多様化と終焉</h3>
<p style="font-size:15px;line-height:1.85">大陸がさらに分かれ、地域ごとに異なる恐竜の世界が広がりました。角竜、よろいを持つ曲竜、カモノハシ竜などが繁栄し、最後の時期にはティラノサウルスやトリケラトプスも登場します。</p>
<ul style="font-size:14.5px;line-height:1.8;padding-left:1.2em;list-style:disc">
<li><b>大陸：</b>大西洋が広がり、現在の大陸配置に近づいた。海面が高く、内陸に浅い海が入り込んだ地域もあった。</li><li><b>気候：</b>温暖な時期が多かったが、白亜紀全体を通じて一様ではない。</li><li><b>植物：</b>被子植物（花を咲かせる植物）が多様化。裸子植物やシダも引き続き重要だった。</li><li><b>代表的な恐竜：</b>ティラノサウルス、トリケラトプス、スピノサウルス、アンキロサウルス、ヴェロキラプトル、パラサウロロフス。</li><li><b>地域ごとの世界：</b>北アメリカ、アジア、南アメリカ、アフリカなどで異なる恐竜の組み合わせが見られた。</li><li><b>大量絶滅：</b>約6600万年前、小惑星衝突をきっかけに環境が急変。鳥類を除く恐竜を含む多くの生物が絶滅した。鳥類は恐竜の生き残った系統で、現在も生きている。</li></ul></article></div>
<div style="margin-top:18px;padding:14px 16px;background:rgba(18,18,18,.045);font-size:14.5px;line-height:1.85"><b>時代を通して覚えておきたいこと</b><br>「恐竜の時代」は一つの風景ではありません。大陸は動き、海岸線や気候は変わり、植物も入れ替わりました。ジュラ紀のステゴサウルスと白亜紀末のティラノサウルスは同時代ではなく、数千万年の隔たりがあります。</div>
<p style="font-size:12.5px;line-height:1.8;color:var(--sub);margin:12px 0 0">年代は国際層序委員会の地質年代に基づく概数です。気候・植生・生物相は地域によって異なります。参考：<a href="https://www.nhm.ac.uk/discover/dino-directory.html">ロンドン自然史博物館</a>、<a href="https://www.amnh.org/dinosaurs/types-of-dinosaurs">アメリカ自然史博物館</a>、<a href="https://stratigraphy.org/chart">国際層序委員会・地質年代表</a>。</p></details></section><main><div class="hd"><h1 id="h" tabindex="-1">${T}</h1><div id="hx"></div></div>
<div class="stage" id="stage"><svg id="sv" role="img" aria-label="恐竜の骨格"></svg></div><div id="d3"></div>
<div class="below"><div id="L"></div><div id="Rr"></div></div></main>
<div class="go dg"><a class="pri" href="/dinosaur/dig/">化石発掘ミッションで遊ぶ</a></div>
<div class="rel"><h2>発掘マップ・恐竜復活研究室</h2><ul><li><a href="/dinosaur/explore/">世界の化石発見地を探検する。恐竜は復活できる？</a></li></ul></div>
<details><summary>出典と、図の決まり</summary><div id="srcs"></div></details>
<footer><p>図はすべて自作の模式図で、動物の形や色、動きには想像を含みます。専門家の監修は受けていません。</p><p><a href="/">トップ</a><a href="/dinosaur/">恐竜の目次</a><a href="/about/">運営者情報</a><a href="/contact/">お問い合わせ</a></p></footer></div>
<noscript><div class="wrap">図鑑を見るには JavaScript が必要です。</div></noscript>
<script>{
const D3=${JSON.stringify(d3)},DN=${JSON.stringify(dinos)},HS=${JSON.stringify(human)},PSN=${JSON.stringify(person(0,0,100))};
${ex('../deep/bonekit.mjs','B')}${ex('human.mjs','HU')}${ex('../deep/run/rig.mjs','R')}${ex('../deep/polar/hadro.mjs','HD')}${ex('../deep/nest/ovi.mjs','O')}${ex('../deep/neck/mam.mjs','MA')}${ex('limb.mjs','LB')}${ex('tri.mjs','TR')}${ex('spi.mjs','SP')}${ex('shape.mjs','SH')}${rd('app.js')}}</script>
<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script></body></html>
`;
