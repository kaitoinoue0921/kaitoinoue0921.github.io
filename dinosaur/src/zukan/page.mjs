import {AD,ldPage} from '../seo.mjs';import fs from 'fs';import {dinos,human} from './data.mjs';import {person} from '../animals.mjs';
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
<div class="go"><a class="pri" href="/dinosaur/dig/">化石発掘ミッションで遊ぶ</a></div>
<div class="rel"><h2>発掘マップ・恐竜復活研究室</h2><ul><li><a href="/dinosaur/explore/">世界の化石発見地を探検する。恐竜は復活できる？</a></li></ul></div>
<main><div class="hd"><h1 id="h" tabindex="-1">${T}</h1><div id="hx"></div></div>
<div class="stage" id="stage"><svg id="sv" role="img" aria-label="恐竜の骨格"></svg></div>
<div class="below"><div id="L"></div><div id="Rr"></div></div></main>
<details><summary>出典と、図の決まり</summary><div id="srcs"></div></details>
<footer><p>図はすべて自作の模式図で、動物の形や色、動きには想像を含みます。専門家の監修は受けていません。</p><p><a href="/">トップ</a><a href="/dinosaur/">恐竜の目次</a><a href="/about/">運営者情報</a><a href="/contact/">お問い合わせ</a></p></footer></div>
<noscript><div class="wrap">図鑑を見るには JavaScript が必要です。</div></noscript>
<script>{
const DN=${JSON.stringify(dinos)},HS=${JSON.stringify(human)},PSN=${JSON.stringify(person(0,0,100))};
${ex('../deep/bonekit.mjs','B')}${ex('human.mjs','HU')}${ex('../deep/run/rig.mjs','R')}${ex('../deep/polar/hadro.mjs','HD')}${ex('../deep/nest/ovi.mjs','O')}${ex('../deep/neck/mam.mjs','MA')}${ex('limb.mjs','LB')}${ex('tri.mjs','TR')}${ex('spi.mjs','SP')}${rd('app.js')}}</script>
<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script></body></html>
`;
