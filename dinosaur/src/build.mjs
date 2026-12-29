import fs from 'fs';import {list} from './figs.mjs';import {cover,parade} from './deep/hero.mjs';import {items,next} from './text.mjs';import {page as deepPage} from './deep/shell.mjs';import run from './deep/run/topic.mjs';import nest from './deep/nest/topic.mjs';import grape from './deep/grape/topic.mjs';import dog from './deep/dog/topic.mjs';import spring from './deep/spring/topic.mjs';
// 動かして確かめる形に直した題。/dinosaur/<id>/ に1ページずつ作る
const deep=[run,nest,grape,dog,spring],isDeep=id=>deep.some(t=>t.id===id),link=id=>(isDeep(id)?'/dinosaur/'+id+'/':'#'+id);
const d=new URL('./',import.meta.url),rd=f=>fs.readFileSync(new URL(f,d),'utf8');
const TITLE='恐竜、なぜ分かる？';
const ctl={run:`<div class="ctl" data-k="running" data-for="f-run"><button aria-pressed="false">歩く</button><button aria-pressed="true">走る</button></div>`};
const qctl={dog:`<div class="ctl" data-k="dogeye" data-for="g-dog"><button aria-pressed="true">人の目</button><button aria-pressed="false">犬の目</button></div>`};
const pg=(t,i)=>`<section class="page" id="p-${t.id}" data-q data-ok="${t.ok}" hidden>
<div class="sp"><div class="left"><p class="eye0">${i+1} / ${items.length}</p><h2>${t.q}</h2>
<div class="figbox qfig"><div id="g-${t.id}">${list['q'+(i+1)]}</div>${qctl[t.id]||''}</div>
<div class="figbox afig" hidden><div id="f-${t.id}"${t.id==='run'?' class="running"':''}>${list['a'+(i+1)]}</div>${ctl[t.id]||''}</div></div>
<div class="right"><div class="askbox"><p class="ask">まず予想を選ぶと、答えが開きます。</p><div class="ch">${t.c.map((c,k)=>`<button data-t="${c}"><span>${'abc'[k]}</span>${c}</button>`).join('')}</div></div>
<div class="ans rise" hidden><p class="mine"></p><h3>${t.a}</h3><p class="lead">${t.lead}</p>
<ol class="pt">${t.li.map((l,k)=>`<li><i>${k+1}</i><p>${l}</p></li>`).join('')}</ol>${t.why?`<p class="why"><b>なぜ分かった</b>${t.why}</p>`:''}
<div class="so"><b>だから</b><p>${t.so}</p></div>
<p class="sure">たしかさ：${t.sure}</p>
<div class="foot"><details><summary>出典</summary><ul>${t.src.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul></details>
<button class="again">問いにもどる</button></div></div></div></div>
<nav class="nav"><a href="${i?link(items[i-1].id):'#top'}">← ${i?'前':'目次'}</a><span>${i+1} / ${items.length}</span><a href="${i<items.length-1?link(items[i+1].id):'#top'}">${i<items.length-1?'次 →':'目次 →'}</a></nav></section>`;
const total=12,rest=total-items.length;
const body=`<div aria-hidden="true"><i class="cor"></i><i class="cor"></i><i class="cor"></i><i class="cor"></i></div><div class="wrap"><header><a href="/">← 小さな実験室</a><a href="#top">目次</a></header><main>
<section class="page" id="p-top"><div class="sp"><div class="left"><p class="eye0">恐竜 ${items.length}題</p><h1>${TITLE}</h1><p class="intro">骨と石に残った手がかりから、今の動物や人の体につながる所まで。1題ごとに、予想して、図を自分で動かして確かめます。</p><div class="figbox narrow">${cover}</div></div>
<div class="right"><nav class="toc" aria-label="目次">${items.map((t,i)=>`<a href="${link(t.id)}"><span>${i+1}</span>${t.q}</a>`).join('')}</nav>${rest>0?`<p class="later">あと${rest}題を足す予定です。</p>`:''}</div></div><div class="wideonly">${parade}</div></section>
${items.map((t,i)=>isDeep(t.id)?'':pg(t,i)).join('\n')}</main>
<footer class="site-footer"><p>図はすべて自作の模式図で、動物の形や色には想像を含みます。専門家の監修は受けていません。研究で意見が分かれる所は「たしかさ」に書きました。</p><p><a href="/">トップ</a>　<a href="/works/">作ったもの</a>　<a href="/about/">運営者情報</a>　<a href="/contact/">お問い合わせ</a></p></footer></div>`;
const URLP='https://kaitoinoue0921.github.io/dinosaur/',DESC='ティラノサウルスは全力で走れたか、2トンの恐竜は卵をどう抱いたか。恐竜の意外な話を、予想してから、骨格や森や川の図を自分で動かして確かめる読みものです。なぜ分かったかと、出典つき。';
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>${TITLE} — 小さな実験室</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${DESC}">
<link rel="canonical" href="${URLP}"><meta property="og:type" content="website"><meta property="og:site_name" content="小さな実験室"><meta property="og:title" content="${TITLE}"><meta property="og:description" content="${DESC}"><meta property="og:url" content="${URLP}"><meta property="og:image" content="${URLP}ogp.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@600&family=Zen+Kaku+Gothic+New:wght@500;700&family=JetBrains+Mono&display=swap">
<style>
${rd('page.css')}${rd('fig.css')}${rd('deep/run/scene.css').split('\n').filter(l=>l.startsWith('.rex .k')).join('')}.rex{--hot:#e0912a}.rex .fl{fill:none;stroke:#77756e;stroke-width:.014}</style></head><body>
<!-- このファイルは dinosaur/src/build.mjs から作る。手で直さない -->
${body}
<script>
const DEEP=${JSON.stringify(deep.map(t=>t.id))};
${rd('app.js')}</script>
<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script></body></html>
`;
fs.writeFileSync(new URL('../index.html',d),html);console.log(items.length+'題',html.length);
for(const t of deep){const o=new URL('../'+t.id+'/',d);fs.mkdirSync(o,{recursive:true});const i=items.findIndex(x=>x.id===t.id),n=items[i+1],to=n?link(n.id):'#top';const h=deepPage({...t,next:[to[0]==='#'?'/dinosaur/'+to:to,n?'次の題':'目次']});fs.writeFileSync(new URL('index.html',o),h);console.log(t.id,h.length)}
