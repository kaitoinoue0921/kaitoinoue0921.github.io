// 動かして確かめる1題のページを作る。t = {id,title,desc,steps,src,note,stage,js,next}
import fs from 'fs';import {AD,TITLES,ldPage,readable,related} from '../seo.mjs';
const d=new URL('./',import.meta.url),rd=f=>fs.readFileSync(new URL(f,d),'utf8');
export const choices=c=>`<div class="ch" id="ch">${c.map((t,k)=>`<button data-t="${t}"><span>${'abc'[k]}</span>${t}</button>`).join('')}</div>`;
export const points=l=>`<ol class="pt">${l.map((p,k)=>`<li><i>${k+1}</i><p>${p}</p></li>`).join('')}</ol>`;
export const page=t=>{const U=`https://kaitoinoue0921.github.io/dinosaur/${t.id}/`;return `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>${TITLES[t.id]}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${t.desc}">
<link rel="canonical" href="${U}"><meta property="og:type" content="article"><meta property="og:site_name" content="小さな実験室"><meta property="og:title" content="${TITLES[t.id]}"><meta property="og:description" content="${t.desc}"><meta property="og:url" content="${U}"><meta property="og:image" content="https://kaitoinoue0921.github.io/dinosaur/ogp.png"><meta name="twitter:card" content="summary_large_image">
${ldPage(TITLES[t.id],t.desc,`/dinosaur/${t.id}/`)}${AD}
<link rel="icon" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@600&family=Zen+Kaku+Gothic+New:wght@500;700&family=JetBrains+Mono&display=swap">
<style>
${rd('core.css')}${rd(t.id+'/scene.css')}</style></head><body>
<!-- このファイルは dinosaur/src/build.mjs から作る。手で直さない -->
<div aria-hidden="true"><i class="cor"></i><i class="cor"></i><i class="cor"></i><i class="cor"></i></div>
<div class="wrap"><header><a href="/dinosaur/">← 恐竜、なぜ分かる？</a><span class="hr"><button id="mo"></button><span id="cnt"></span></span></header>
<main><h1 id="h" tabindex="-1">${t.title}</h1>
<div class="stage" id="stage">${t.stage}</div>
<div class="below"><div id="L"></div><div id="Rr"></div></div></main>
<nav class="nav" aria-label="画面"><button id="pv">← 前</button><ol id="dots">${t.steps.map((s,i)=>`<li><button data-s="${i}">${s.n}</button></li>`).join('')}</ol><button id="nx">次 →</button><a class="nx" id="nt" href="${t.next[0]}" hidden>${t.next[1]} →</a></nav>${t.zk?`<p class="zl" id="zl" hidden><a href="/dinosaur/zukan/#${t.zk[0]}">図鑑で${t.zk[1]}を見る</a></p>`:''}
${readable(t)}
<details><summary>出典</summary><ul>${t.src.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}${(t.note||[]).map(n=>`<li>${n}</li>`).join('')}</ul></details>
${related(t.all,t.id)}
<footer><p>図はすべて自作の模式図で、動物の形や色、動きには想像を含みます。専門家の監修は受けていません。</p><p><a href="/">トップ</a><a href="/dinosaur/">恐竜の目次</a><a href="/about/">運営者情報</a><a href="/contact/">お問い合わせ</a></p></footer></div>
<noscript><div class="wrap">図を動かすには JavaScript が必要です。</div></noscript>
<template id="tpl">${t.steps.map(s=>`<div>${s.t}</div><div>${s.b}</div>`).join('')}</template>
<script>{
const HS=${JSON.stringify(t.steps.map(s=>s.h))};
${rd('core.js')}
${t.js}}</script>
<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script></body></html>
`};
