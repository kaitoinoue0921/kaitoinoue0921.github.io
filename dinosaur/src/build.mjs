import fs from 'fs';import {cover} from './deep/hero.mjs';import {page as deepPage} from './deep/shell.mjs';import run from './deep/run/topic.mjs';import nest from './deep/nest/topic.mjs';import grape from './deep/grape/topic.mjs';import dog from './deep/dog/topic.mjs';import spring from './deep/spring/topic.mjs';import polar from './deep/polar/topic.mjs';import days from './deep/days/topic.mjs';import neck from './deep/neck/topic.mjs';import geyser from './deep/geyser/topic.mjs';import spino from './deep/spino/topic.mjs';import swim from './deep/swim/topic.mjs';import baby from './deep/baby/topic.mjs';
import {zukan} from './zukan/page.mjs';import {explore} from './explore/page.mjs';import {AD,ldPage} from './seo.mjs';
// 動かして確かめる形に直した題。/dinosaur/<id>/ に1ページずつ作る
const deep=[run,nest,grape,dog,spring,polar,days,neck,geyser,spino,swim,baby],items=deep.map(t=>({id:t.id,q:t.title})),link=id=>'/dinosaur/'+id+'/';
// 題から図鑑への入口
const ZK={run:['rex','ティラノサウルス'],nest:['gig','ギガントラプトル'],grape:['tri','トリケラトプス'],polar:['edm','エドモントサウルス'],neck:['mam','マメンキサウルス'],spino:['spi','スピノサウルス'],baby:['rex','ティラノサウルス']};
const d=new URL('./',import.meta.url),rd=f=>fs.readFileSync(new URL(f,d),'utf8');
const TITLE='恐竜、なぜ分かる？';
const total=12,rest=total-items.length;
const body=`<div aria-hidden="true"><i class="cor"></i><i class="cor"></i><i class="cor"></i><i class="cor"></i></div><div class="wrap"><header><a href="/">← 小さな実験室</a><a href="#top">目次</a></header><main>
<section class="page" id="p-top"><div class="sp"><div class="left"><p class="eye0">恐竜 ${items.length}題</p><h1>${TITLE}</h1><p class="intro">骨と石に残った手がかりから、今の動物や人の体につながる所まで。1題ごとに、予想して、図を自分で動かして確かめます。</p><div class="figbox">${cover}</div></div>
<div class="right"><a class="zk" href="/dinosaur/zukan/"><b>恐竜図鑑</b><span>時代・系統・大きさで並べる。自分の身長や50m走ともくらべられる。</span></a><a class="zk" href="/dinosaur/explore/"><b>発掘マップ・恐竜復活研究室</b><span>世界の化石発見地を探検。恐竜のDNAは残っている？</span></a><a class="zk" href="/dinosaur/dig/"><b>化石を発掘する</b><span>iPadやスマホで、指を使って砂の下に眠る化石を探す。</span></a><nav class="toc" aria-label="目次">${items.map((t,i)=>`<a href="${link(t.id)}"><span>${i+1}</span>${t.q}</a>`).join('')}</nav>${rest>0?`<p class="later">あと${rest}題を足す予定です。</p>`:''}</div></div></section>
</main>
<footer class="site-footer"><p>図はすべて自作の模式図で、動物の形や色には想像を含みます。専門家の監修は受けていません。研究で意見が分かれる所は、各題の「たしかさ」に書きました。</p><p><a href="/">トップ</a>　<a href="/works/">作ったもの</a>　<a href="/about/">運営者情報</a>　<a href="/contact/">お問い合わせ</a></p></footer></div>`;
const URLP='https://kaitoinoue0921.github.io/dinosaur/',DESC='ティラノサウルスは全力で走れたか、2トンの恐竜は卵をどう抱いたか。恐竜の意外な話を、予想してから、骨格や森や川の図を自分で動かして確かめる読みものです。なぜ分かったかと、出典つき。';
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>${TITLE}速さ・卵・絶滅の謎を図で確かめる</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${DESC}">
<link rel="canonical" href="${URLP}"><meta property="og:type" content="website"><meta property="og:site_name" content="小さな実験室"><meta property="og:title" content="${TITLE}"><meta property="og:description" content="${DESC}"><meta property="og:url" content="${URLP}"><meta property="og:image" content="${URLP}ogp.png"><meta name="twitter:card" content="summary_large_image">
${ldPage(TITLE,DESC,'/dinosaur/','CollectionPage')}${AD}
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
{const o=new URL('../explore/',d);fs.mkdirSync(o,{recursive:true});const h=explore();fs.writeFileSync(new URL('index.html',o),h);console.log('explore',h.length)}
for(const t of deep){const o=new URL('../'+t.id+'/',d);fs.mkdirSync(o,{recursive:true});const i=items.findIndex(x=>x.id===t.id),n=items[i+1],to=n?link(n.id):'#top';const h=deepPage({...t,all:items,zk:ZK[t.id],next:[to[0]==='#'?'/dinosaur/'+to:to,n?'次の題':'目次']});fs.writeFileSync(new URL('index.html',o),h);console.log(t.id,h.length)}
// 図鑑と「自分とくらべる」。値は zukan/data.mjs だけに書く
{const o=new URL('../zukan/',d);fs.mkdirSync(o,{recursive:true});const h=zukan();fs.writeFileSync(new URL('index.html',o),h);console.log('zukan',h.length)}
// iPad向けタッチ発掘ミッション。HTMLソースをそのまま公開ディレクトリへコピーする。
{const o=new URL('../dig/',d);fs.mkdirSync(o,{recursive:true});fs.copyFileSync(new URL('dig/index.html',d),new URL('index.html',o));console.log('dig: copied')}
