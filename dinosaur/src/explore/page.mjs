const U='https://kaitoinoue0921.github.io/dinosaur/explore/';
export const explore=()=>`<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#f6f3ec">
<title>化石発見マップと恐竜復活研究室｜恐竜、なぜ分かる？</title>
<meta name="description" content="世界の化石発見地を地図で探検。恐竜の化石から何が分かる？ DNAから恐竜を復活させられる？を子ども向けに体験しながら学ぶ研究室。">
<link rel="canonical" href="${U}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@600&family=Zen+Kaku+Gothic+New:wght@500;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box} :root{--bg:#f6f3ec;--ink:#171717;--sub:#66645e;--line:#d8d2c5;--accent:#b3261e;--gold:#d58a28;--serif:"Shippori Mincho",serif;--sans:"Zen Kaku Gothic New",sans-serif}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.8 var(--sans)}a{color:inherit}button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;min-height:48px;border:1px solid var(--line);background:transparent;padding:9px 14px}button:focus-visible,a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.wrap{max-width:1120px;margin:auto;padding:20px clamp(18px,4vw,52px) 50px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:14px}header a{min-height:44px;display:flex;align-items:center}.eyebrow{margin-top:28px;font-size:12px;letter-spacing:.16em;color:var(--sub)}h1,h2,h3{font-family:var(--serif);line-height:1.5;margin:0}h1{font-size:clamp(32px,6vw,58px);max-width:12em}h2{font-size:clamp(24px,3vw,34px)}h3{font-size:21px}.intro{font:600 18px/1.9 var(--serif);max-width:42em;margin:18px 0 30px}.section{border-top:1px solid var(--ink);padding-top:22px;margin-top:48px}.section-head{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}.section-head small{font-size:12px;color:var(--sub);letter-spacing:.12em}.map-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(250px,.8fr);gap:22px;margin-top:20px;align-items:start}.mapbox{border:1px solid var(--line);background:#eeeadf;padding:8px;border-radius:12px}.mapbox svg{display:block;width:100%;height:auto;touch-action:pan-y}.land{fill:#d4cdbd;stroke:#c1b8a7;stroke-width:2}.graticule{fill:none;stroke:#fff;stroke-width:1.5;opacity:.8}.pin{cursor:pointer;outline:none}.pin circle{fill:var(--accent);stroke:#fff;stroke-width:4}.pin text{font:700 15px var(--sans);fill:var(--ink);paint-order:stroke;stroke:#eeeadf;stroke-width:5px;stroke-linejoin:round}.pin[aria-pressed=true] circle{fill:var(--gold);stroke:var(--ink);stroke-width:3}.map-hint{font-size:12px;color:var(--sub);margin:8px 4px 2px}.site-list{display:grid;gap:8px}.site-list button{text-align:left;border-radius:8px;background:#fbf9f3;display:grid;grid-template-columns:30px 1fr;align-items:center;gap:8px}.site-list button[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);background:#fff}.site-list b{display:block;font-size:15px}.site-list small{display:block;color:var(--sub);font-size:12px}.site-num{width:28px;height:28px;border-radius:50%;background:var(--ink);color:white;display:grid;place-items:center;font-size:12px}.detail{margin-top:16px;padding:18px;border:1px solid var(--ink);border-radius:10px;background:#fbf9f3;min-height:220px}.detail .place{font-size:12px;color:var(--sub);letter-spacing:.08em}.detail h3{margin:5px 0 8px}.detail p{margin:8px 0;font-size:15px}.tag{display:inline-block;border:1px solid var(--line);padding:3px 8px;border-radius:99px;font-size:12px;margin:3px 4px 0 0}.note{font-size:13px;color:var(--sub);margin-top:12px}.question{margin-top:22px;padding:18px;border:1px solid var(--line);border-radius:10px;background:#fbf9f3}.choices{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}.choices button{border-radius:8px;background:#f4f0e7}.choices button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}.answer{padding:14px 0 0;font-size:15px;min-height:72px}.science-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:18px}.science-card{border:1px solid var(--line);border-radius:10px;padding:16px;background:#fbf9f3}.science-card b{font-family:var(--serif);font-size:18px}.science-card p{font-size:14px;margin:8px 0 0}.source-list{display:grid;gap:8px;margin-top:18px}.source-list a{font-size:13px;text-underline-offset:3px}.back{display:inline-flex;align-items:center;min-height:48px;margin-top:28px}.foot{border-top:1px solid var(--line);margin-top:38px;padding-top:14px;color:var(--sub);font-size:12px}
@media(max-width:760px){.map-layout{grid-template-columns:1fr}.mapbox{padding:4px}.site-list{grid-template-columns:repeat(2,minmax(0,1fr))}.site-list button{padding:8px}.choices{grid-template-columns:1fr}.science-grid{grid-template-columns:1fr}.detail{min-height:0}.intro{font-size:16px}}
@media(hover:hover){button:hover{border-color:var(--ink)}.site-list button:hover{background:#fff}}

/* Visual direction: natural-history field journal */
:root{--bg:#f1eee5;--ink:#202b24;--sub:#6f7168;--line:#d1cabc;--accent:#a94f38;--gold:#c4a36b;--serif:"Shippori Mincho",serif;--sans:"Zen Kaku Gothic New",sans-serif}
body{background:var(--bg);color:var(--ink);letter-spacing:.005em}
.wrap{max-width:1280px;padding:20px clamp(18px,4.4vw,66px) 64px}
header{font-size:13px;color:#666c62;border-bottom:1px solid var(--line);padding-bottom:8px}
header a{text-decoration:none}
.hero{isolation:isolate;position:relative;overflow:hidden;margin:28px 0 62px;padding:clamp(28px,5.2vw,70px);min-height:310px;background:#1d2a23;color:#f3efe4}
.hero:before{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(115deg,rgba(20,31,25,.98) 0%,rgba(29,42,35,.96) 58%,rgba(47,61,48,.88) 100%),repeating-linear-gradient(0deg,transparent 0 38px,rgba(238,230,211,.045) 39px 40px),repeating-linear-gradient(90deg,transparent 0 38px,rgba(238,230,211,.045) 39px 40px)}
.hero:after{content:"";position:absolute;z-index:-1;width:min(42vw,520px);aspect-ratio:1;right:-7%;top:50%;transform:translateY(-50%);border:1px solid rgba(228,211,174,.22);border-radius:50%;box-shadow:0 0 0 34px rgba(228,211,174,.035),0 0 0 70px rgba(228,211,174,.025),0 0 0 110px rgba(228,211,174,.018)}
.hero-kicker,.hero-foot{display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;font:11px/1.5 var(--sans);letter-spacing:.18em;color:#c7b995}
.hero h1{max-width:11em;margin:30px 0 18px;font:600 clamp(38px,6.3vw,76px)/1.32 var(--serif);letter-spacing:.025em;color:#f5f0e5}
.hero h1 em{font-style:normal;color:#d3b780}
.hero .intro{max-width:39em;margin:0;font:500 clamp(15px,1.4vw,18px)/1.9 var(--sans);color:#ddd9cc}
.hero-foot{margin-top:38px;padding-top:12px;border-top:1px solid rgba(231,222,200,.2);color:#aaa58f}
.section{border-top:1px solid #aaa493;padding-top:20px;margin-top:62px}
.section-head{gap:18px}
.section-head h2{font-size:clamp(25px,3.2vw,37px);letter-spacing:.015em}
.section-head small{font:10px/1.5 var(--sans);letter-spacing:.2em;color:#888477}
.note{color:#77776d}
.era-filter{gap:0!important;border-bottom:1px solid var(--line);margin:18px 0 8px!important}
.era-filter button{min-height:42px;padding:8px 17px;border:0;border-bottom:2px solid transparent;font-size:13px;color:#75766e}
.era-filter button[aria-pressed=true]{color:var(--ink);border-bottom-color:var(--accent);font-weight:700}
.map-layout{grid-template-columns:minmax(0,1.55fr) minmax(275px,.85fr);gap:28px;margin-top:18px}
.mapbox{border:0;border-top:1px solid #bdb5a5;border-bottom:1px solid #bdb5a5;border-radius:0;background:#e8e4d9;padding:12px}
.mapbox svg{filter:drop-shadow(0 2px 1px rgba(45,50,39,.04))}
.land{fill:#c6c4b7;stroke:#aaa99d;stroke-width:1.5}
.graticule{stroke:#fff;opacity:.72;stroke-width:1}
.pin circle{fill:var(--accent);stroke:#f5f0e5;stroke-width:4;transition:fill .2s, r .2s}
.pin[aria-pressed=true] circle{fill:var(--gold);stroke:#26342b;stroke-width:3}
.pin text{font:700 14px var(--sans);fill:#28342c;stroke:#e8e4d9;stroke-width:5px}
.map-hint{font-size:11px}
.site-list{gap:0;border-top:1px solid #aaa493}
.site-list button{grid-template-columns:38px 1fr;gap:12px;padding:12px 8px;border:0;border-bottom:1px solid var(--line);border-radius:0;background:transparent}
.site-list button[aria-pressed=true]{background:#e7e1d4;box-shadow:inset 3px 0 0 var(--accent)}
.site-list b{font:600 17px/1.5 var(--serif)}
.site-list small{font-size:11px;letter-spacing:.025em}
.site-num{width:30px;height:30px;border:1px solid #aaa493;border-radius:0;background:transparent;color:#565d53;font:600 13px/1 var(--serif)}
.detail{margin-top:22px;padding:22px 24px;border:0;border-top:3px solid var(--gold);border-radius:0;background:#202d25;color:#f1eee4;min-height:0}
.detail .place{font:10px/1.5 var(--sans);letter-spacing:.18em;color:#c8b68f}
.detail h3{font-size:clamp(23px,2.3vw,30px);margin:8px 0 12px;color:#f4eedf}
.detail p{font-size:14px;line-height:1.9;color:#ddd9cd}
.detail .note{color:#d2c5a8;border-top:1px solid rgba(240,232,213,.18);padding-top:12px;margin-top:16px}
.tag{border:0;border-bottom:1px solid #827b69;border-radius:0;padding:2px 2px 3px;margin:4px 12px 0 0;color:#e0d4b8;font-size:11px}
.question{margin-top:22px;padding:22px 24px;border:0;border-left:3px solid var(--gold);border-radius:0;background:#e8e3d7}
.question h3{font-size:clamp(18px,2vw,23px)}
.choices{gap:0;border-top:1px solid #c9c2b3;border-bottom:1px solid #c9c2b3}
.choices button{border:0;border-right:1px solid #c9c2b3;border-radius:0;background:transparent;font-size:14px}
.choices button:last-child{border-right:0}
.choices button[aria-pressed=true]{background:#26362d;color:#f5f0e5}
.answer{color:#3a4038;line-height:1.9}
.science-grid{gap:22px;margin-top:22px}
.science-card{padding:16px 0 0;border:0;border-top:1px solid #aaa493;border-radius:0;background:transparent}
.science-card b{font:600 20px/1.5 var(--serif);color:#29372d}
.science-card p{font-size:14px;line-height:1.9;color:#5f6259}
.source-list{gap:0;border-top:1px solid var(--line)}
.source-list a{display:block;padding:10px 0;border-bottom:1px solid var(--line);font-size:13px;text-decoration:none}
.source-list a:after{content:" ↗";color:var(--accent)}
.back{margin-top:36px;text-decoration-thickness:1px}
.foot{border-top:1px solid var(--line);color:#7a786f;padding-top:16px}
@media(max-width:760px){
 .hero{margin:18px 0 44px;min-height:0;padding:28px 22px 24px}
 .hero:after{width:76vw;right:-35%;opacity:.7}
 .hero h1{font-size:clamp(36px,10vw,54px);margin:26px 0 15px}
 .hero .intro{font-size:15px}
 .hero-foot{margin-top:27px}
 .section{margin-top:46px}
 .map-layout{grid-template-columns:1fr;gap:18px}
 .site-list{grid-template-columns:1fr 1fr}
 .site-list button{grid-template-columns:28px 1fr;gap:7px;padding:10px 5px}
 .site-list b{font-size:14px}
 .site-list small{font-size:10px}
 .site-num{width:24px;height:24px;font-size:11px}
 .detail{margin-top:14px;padding:18px}
 .science-grid{grid-template-columns:1fr;gap:14px}
 .choices button{border-right:0;border-bottom:1px solid #c9c2b3}
 .choices button:last-child{border-bottom:0}
}

</style></head><body><div class="wrap">
<header><a href="/dinosaur/">← 恐竜、なぜ分かる？</a><a href="/dinosaur/zukan/">骨格でくらべる図鑑 →</a></header>
<section class="hero" aria-labelledby="hero-title">
<div class="hero-kicker"><span>FIELD RESEARCH / 01</span><span>MESOZOIC ARCHIVE</span></div>
<h1 id="hero-title">化石を追え。<br><em>恐竜の謎を解け。</em></h1>
<p class="intro">大陸を越えて、太古の手がかりを探そう。地層に残された骨や足あとから、恐竜が生きた世界を読み解く。</p>
<div class="hero-foot"><span>FIELD NOTES</span><span>TRIASSIC — CRETACEOUS</span></div>
</section>
<section class="section" aria-labelledby="map-title"><div class="section-head"><h2 id="map-title">世界の化石発見マップ</h2><small>FOSSIL FIELD MAP</small></div>
<p class="note">地図の赤い点、または下の場所をタップ。地層や化石の特徴が表示されるよ。</p>
<div class="era-filter" role="group" aria-label="地質時代で発見地を絞り込む" style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0">
<button type="button" data-era-filter="all" aria-pressed="true">すべての時代</button>
<button type="button" data-era-filter="triassic" aria-pressed="false">三畳紀</button>
<button type="button" data-era-filter="jurassic" aria-pressed="false">ジュラ紀</button>
<button type="button" data-era-filter="cretaceous" aria-pressed="false">白亜紀</button>
</div>
<p class="note" id="era-count" aria-live="polite">6か所を表示中。時代を選ぶと、その時代の化石産地だけを見られるよ。</p>
<div class="map-layout"><div><div class="mapbox"><svg viewBox="0 0 1000 500" role="img" aria-label="世界のおもな恐竜化石発見地を示す模式地図">
<path class="graticule" d="M0 125H1000M0 250H1000M0 375H1000M250 0V500M500 0V500M750 0V500"/>
<path class="land" d="M80 80L150 35 245 45 290 95 270 140 235 155 220 210 180 245 150 220 115 190 95 135Z M220 255L265 280 285 345 260 430 225 470 205 400 190 330Z M430 80L500 45 580 60 620 100 680 95 735 120 790 95 870 125 920 180 875 215 820 205 790 250 740 235 710 185 660 170 625 200 590 170 550 190 515 155 470 165 435 130Z M515 205L570 220 600 280 585 360 545 425 515 350 490 270Z M800 310L865 300 900 330 880 365 820 360Z"/>
<g class="pin" data-site="morrison" data-era="jurassic" role="button" tabindex="0" aria-label="北アメリカ・モリソン層" aria-pressed="true"><circle cx="205" cy="170" r="13"/><text x="225" y="160">①</text></g>
<g class="pin" data-site="hell" data-era="cretaceous" role="button" tabindex="0" aria-label="北アメリカ・ヘルクリーク層" aria-pressed="false"><circle cx="240" cy="125" r="13"/><text x="260" y="115">②</text></g>
<g class="pin" data-site="jehol" data-era="cretaceous" role="button" tabindex="0" aria-label="中国・熱河生物群" aria-pressed="false"><circle cx="760" cy="160" r="13"/><text x="780" y="150">③</text></g>
<g class="pin" data-site="tendaguru" data-era="jurassic" role="button" tabindex="0" aria-label="タンザニア・テンダグル" aria-pressed="false"><circle cx="570" cy="320" r="13"/><text x="590" y="310">④</text></g>
<g class="pin" data-site="ischi" data-era="triassic" role="button" tabindex="0" aria-label="アルゼンチン・イスチグアラスト" aria-pressed="false"><circle cx="260" cy="375" r="13"/><text x="280" y="365">⑤</text></g>
<g class="pin" data-site="fukui" data-era="cretaceous" role="button" tabindex="0" aria-label="日本・福井県勝山市" aria-pressed="false"><circle cx="825" cy="185" r="13"/><text x="845" y="175">⑥</text></g>
</svg><p class="map-hint">※地形・位置は学習用の模式図。実際の発掘地点の精密な地図ではありません。</p></div></div>
<div><div class="site-list" id="site-list">
<button data-site="morrison" aria-pressed="true"><span class="site-num">1</span><span><b>モリソン層</b><small>アメリカ西部・ジュラ紀</small></span></button>
<button data-site="hell" aria-pressed="false"><span class="site-num">2</span><span><b>ヘルクリーク層</b><small>北米・白亜紀末</small></span></button>
<button data-site="jehol" aria-pressed="false"><span class="site-num">3</span><span><b>熱河生物群</b><small>中国・白亜紀前期</small></span></button>
<button data-site="tendaguru" aria-pressed="false"><span class="site-num">4</span><span><b>テンダグル</b><small>タンザニア・ジュラ紀</small></span></button>
<button data-site="ischi" aria-pressed="false"><span class="site-num">5</span><span><b>イスチグアラスト</b><small>アルゼンチン・三畳紀</small></span></button>
<button data-site="fukui" aria-pressed="false"><span class="site-num">6</span><span><b>福井県勝山市</b><small>日本・白亜紀前期</small></span></button>
</div>
<article class="detail" id="detail" aria-live="polite"><p class="place">① / UNITED STATES</p><h3>モリソン層</h3><p>アメリカ西部に広がる、ジュラ紀後期の地層。アロサウルス、ステゴサウルス、ディプロドクスなど、よく知られた恐竜の化石が見つかっている。</p><p><span class="tag">約1億6300万〜1億4500万年前</span><span class="tag">ジュラ紀後期</span></p><p class="note">化石から分かること：同じ地層から、肉食・植物食の恐竜が一緒に暮らしていた証拠が見つかる。</p></article></div></div>
</section>
<section class="section" aria-labelledby="revive-title"><div class="section-head"><h2 id="revive-title">恐竜は復活できる？</h2><small>THE DE-EXTINCTION LAB</small></div>
<p class="intro">映画では、琥珀の中の蚊から恐竜のDNAを取り出していた。現実の科学ではどうだろう？ まずは予想してみよう。</p>
<div class="question"><h3>Q. 今の科学で、ティラノサウルスをクローンとして復活させられる？</h3><div class="choices" id="choices"><button data-answer="yes" aria-pressed="false">できる</button><button data-answer="maybe" aria-pressed="false">もう少しでできる</button><button data-answer="no" aria-pressed="false">今はできない</button></div><div class="answer" id="answer" aria-live="polite">答えを選ぶと、理由が出てくるよ。</div></div>
<div class="science-grid"><article class="science-card"><b>① DNAは残る？</b><p>DNAは時間とともに壊れていく。恐竜が絶滅した約6600万年前までさかのぼる、使える恐竜DNAは見つかっていない。</p></article><article class="science-card"><b>② 鳥は恐竜の仲間</b><p>実は鳥は、獣脚類恐竜から進化した現生の恐竜。ニワトリも、恐竜の進化の枝の先にいる。</p></article><article class="science-card"><b>③ 似せることは？</b><p>鳥の遺伝子や発生を研究して、祖先の特徴を調べることはできる。でも、歯や長い尾を持つ鳥を作れても、ティラノサウルスそのものではない。</p></article></div>
<p class="note">「恐竜を復活させる」と「鳥の体のしくみから恐竜の特徴を研究する」は別の話。ここを区別するのが科学の第一歩。</p>
</section>
<section class="section"><div class="section-head"><h2>発掘者の目で考える</h2><small>THINK LIKE A PALEONTOLOGIST</small></div>
<p class="intro">化石は、恐竜の体だけでなく、足あと、卵、歯の跡、植物も残す。どんな証拠があれば、どんなことが言えるだろう？</p>
<div class="science-grid"><article class="science-card"><b>足あと</b><p>歩幅や足あとが続く向きから、移動のしかたを推定できる。ただし、足あとだけで正確な速さを決めるのは難しい。</p></article><article class="science-card"><b>歯の跡と治った骨</b><p>骨に歯の跡があり、その周りに治った痕跡があれば、生きている間に傷を負い、その後も生きた可能性がある。</p></article><article class="science-card"><b>卵と巣</b><p>卵の並びや殻、親の骨格が残れば、産卵や子育ての行動を考える手がかりになる。</p></article></div>
</section>
<section class="section"><h2>もっと調べるための資料</h2><div class="source-list">
<a href="https://www.nps.gov/subjects/fossils/jurassic-dinosaurs.htm" target="_blank" rel="noopener">米国国立公園局：ジュラ紀の恐竜とモリソン層</a>
<a href="https://www.nhm.ac.uk/our-science/services/collections/palaeontology/dinosaurs.html" target="_blank" rel="noopener">ロンドン自然史博物館：恐竜化石コレクションとテンダグル</a>
<a href="https://whc.unesco.org/en/tentativelists/7021/" target="_blank" rel="noopener">UNESCO：熱河生物群の化石産地（中国）</a>
<a href="https://www.nhm.ac.uk/discover/could-scientists-bring-dinosaurs-back.html" target="_blank" rel="noopener">ロンドン自然史博物館：恐竜を復活させることはできる？</a>
<a href="https://www.si.edu/stories/eos/do-we-really-want-bring-back-dinosaurs" target="_blank" rel="noopener">スミソニアン協会：恐竜を復活させられるのか</a>
</div></section>
<a class="back" href="/dinosaur/">← 恐竜の目次へ戻る</a><footer class="foot">地図は学習用の模式図です。研究の進展や学説の更新に合わせて内容を見直します。図鑑の図は模式図であり、復元には推定が含まれます。</footer>
</div>
<script>
const S={
morrison:{n:"モリソン層",c:"① / UNITED STATES",p:"アメリカ西部に広がる、ジュラ紀後期の地層。アロサウルス、ステゴサウルス、ディプロドクスなど、よく知られた恐竜の化石が見つかっている。",t:"約1億6300万〜1億4500万年前",era:"ジュラ紀後期",e:"同じ地層から、肉食・植物食の恐竜が一緒に暮らしていた証拠が見つかる。"},
hell:{n:"ヘルクリーク層",c:"② / NORTH AMERICA",p:"アメリカ北部からカナダにまたがる白亜紀末の地層。ティラノサウルス、トリケラトプス、エドモントサウルスなどが知られている。",t:"約6800万〜6600万年前",era:"白亜紀後期",e:"白亜紀末の生態系を知る重要な場所。異なる種類の恐竜の化石が同じ地層から見つかる。"},
jehol:{n:"熱河生物群",c:"③ / LIAONING, CHINA",p:"中国北東部の湖や火山活動があった地域。羽毛恐竜や初期の鳥の化石が、羽毛や皮ふなども残るほど良い状態で見つかることで有名。",t:"約1億2600万〜1億1900万年前",era:"白亜紀前期",e:"シノサウロプテリクスやミクロラプトルなど。恐竜から鳥への進化や、羽毛の変化を調べる手がかりになる。"},
tendaguru:{n:"テンダグル",c:"④ / TANZANIA",p:"タンザニア南部のジュラ紀後期の化石産地。巨大な竜脚類ギラッファティタンや、さまざまな植物食恐竜の化石が発掘された。",t:"約1億5000万年前",era:"ジュラ紀後期",e:"大型竜脚類が暮らした環境や、アフリカの恐竜の多様性を知る手がかり。"},
ischi:{n:"イスチグアラスト",c:"⑤ / ARGENTINA",p:"アルゼンチン北西部の三畳紀の地層。恐竜が現れた初期の時代を調べるうえで重要で、恐竜に近い動物や初期の恐竜の化石が見つかる。",t:"約2億3100万〜2億2500万年前",era:"三畳紀後期",e:"恐竜がどのように登場し、初期にどんな動物と共存していたかを考える材料になる。"},
fukui:{n:"福井県勝山市",c:"⑥ / FUKUI, JAPAN",p:"日本を代表する恐竜化石の産地。白亜紀前期の地層からフクイラプトルやフクイサウルスなど、日本で名前が付いた恐竜の化石が発見されている。",t:"約1億2000万年前",era:"白亜紀前期",e:"日本にも恐竜がいた証拠。発掘・クリーニング・研究を通して、新しい種や生態が明らかになってきた。"}
};
const eraNames={triassic:"三畳紀",jurassic:"ジュラ紀",cretaceous:"白亜紀"};
function filterEra(era){
 const pins=[...document.querySelectorAll(".pin[data-site]")];
 const rows=[...document.querySelectorAll("#site-list [data-site]")];
 const visible=id=>era==="all"||S[id].era.startsWith(eraNames[era]);
 pins.forEach(el=>{el.hidden=!visible(el.dataset.site)});
 rows.forEach(el=>{el.hidden=!visible(el.dataset.site)});
 document.querySelectorAll("[data-era-filter]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.eraFilter===era)));
 const count=rows.filter(el=>!el.hidden).length;
 document.querySelector("#era-count").textContent=count+"か所を表示中。"+(era==="all"?"すべての時代の発見地です。":eraNames[era]+"の化石産地です。");
 const current=document.querySelector('#site-list [data-site][aria-pressed="true"]');
 if(!current||current.hidden){const first=rows.find(el=>!el.hidden);if(first)selectSite(first.dataset.site);}
}
document.querySelectorAll("[data-era-filter]").forEach(el=>el.addEventListener("click",()=>filterEra(el.dataset.eraFilter)));
function selectSite(id){const d=S[id];if(!d)return;document.querySelectorAll("[data-site]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.site===id)));const n=Object.keys(S).indexOf(id)+1;document.querySelector("#detail").innerHTML='<p class="place">'+d.c+'</p><h3>'+d.n+'</h3><p>'+d.p+'</p><p><span class="tag">'+d.t+'</span><span class="tag">'+d.era+'</span></p><p class="note">化石から分かること：'+d.e+'</p>'}
document.querySelectorAll("[data-site]").forEach(el=>{el.addEventListener("click",()=>selectSite(el.dataset.site));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectSite(el.dataset.site)}})});
const answers={yes:"まだできない。恐竜のDNAは見つかっておらず、クローンを作るための設計図がない。琥珀の蚊から恐竜DNAを取り出すという映画の方法も、現実には確認されていない。",maybe:"「もう少し」ではない。DNAは時間とともに壊れる。現在知られている最古級のDNAと、恐竜が絶滅した時代の間には、とても大きな時間の差がある。",no:"正解。今の科学では、ティラノサウルスのクローンは作れない。けれど鳥のDNAや体の発生を研究して、恐竜から受けついだ特徴を調べることはできる。"};
document.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-answer]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));document.querySelector("#answer").textContent=answers[b.dataset.answer]}));
</script></body></html>`;
