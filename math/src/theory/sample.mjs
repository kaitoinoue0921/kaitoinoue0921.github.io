// 見本のページを作る：node sample.mjs <原稿のJSON> <出力先>。公式・手順・注意・例題は公開中の単元のページから取り、書き写さない
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {loadKatex,makeTex} from '../../../tools/sheet/build_sheet.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../../..'),ch='trigratio',[,,src,out]=process.argv;
const tex=makeTex(loadKatex(path.join(root,'assets/katex'))),D=JSON.parse(fs.readFileSync(src,'utf8')),S=fs.readFileSync(path.join(root,'math',ch,'index.html'),'utf8');
const m=s=>s.replace(/\$\$(.+?)\$\$/g,(_,x)=>`<span class="dm">${tex(x)}</span>`).replace(/\$([^$]+)\$([。、」）]*)/g,(_,x,e)=>e&&x.length<34?`<span class="nw">${tex(x,false)}${e}</span>`:tex(x,false)+e).replace(/<summary>([\s\S]*?)<\/summary>/g,'<summary><span>$1</span></summary>');
const el=(s,i,tag)=>{let d=0;const re=new RegExp(`<(/?)${tag}\\b[^>]*>`,'g');re.lastIndex=i;let k;while(k=re.exec(s)){d+=k[1]?-1:1;if(!d)return s.slice(i,re.lastIndex)}throw Error(tag)};
const cut=(s,open,tag)=>{const i=s.indexOf(open);return i<0?'':el(s,i,tag)},inner=h=>h.replace(/^<[^>]+>/,'').replace(/<\/[^>]+>$/,'');
const abs=h=>h.replace(/href="\//g,'href="https://kaitoinoue0921.github.io/');
const items=[...S.matchAll(/<section class="it" id="([^"]+)" data-f="([^"]*)" data-n="([^"]*)" data-p="([^"]*)"/g)].map(k=>{const s=el(S,k.index,'section');return{id:k[1],f:k[2],n:k[3],p:k[4],t:s.match(/<h2>(.*?)<\/h2>/)[1],fx:cut(s,'<div class="fx">','div').replace(/<div class="fig">[\s\S]*?<\/svg><\/div>/,''),lab:/<h3>公式<\/h3>/.test(s)?'公式':'要点',stp:inner(cut(s,'<ol class="stp">','ol')),trap:(s.match(/<p class="trap"><b>[^<]*<\/b>([\s\S]*?)<\/p>(?=<\/div>)/)||[])[1]||'',q:cut(s,'<div class="rt">','div').replace(/^<div class="rt"><h3>例題<\/h3>/,'').replace(/<\/div>$/,'')}});
const groups=[...S.slice(S.indexOf('<nav class="rail"'),S.indexOf('</nav>',S.indexOf('<nav class="rail"'))).matchAll(/<h2>(.*?)<\/h2><ol>([\s\S]*?)<\/ol>/g)].map(g=>[g[1],[...g[2].matchAll(/href="#([^"]+)"/g)].map(x=>x[1])]);
if(items.length!==Object.keys(D.th).length)throw Error('項目の数');const at=Object.fromEntries(items.map((x,i)=>[x.id,i+1]));for(const k of [...Object.keys(D.th),...Object.keys(D.ex)])if(!at[k])throw Error(k);
const gname=id=>groups.find(g=>g[1].includes(id))[0],fig=(s,cap)=>`<figure class="fg">${s.replace(/<rect[^>]*stroke="var\(--line\)"[^>]*>/,'')}<figcaption>${cap}</figcaption></figure>`;
const th=(x,i)=>{const d=D.th[x.id];return `<section class="sp" id="${x.id}" data-f="${x.f}" data-n="${x.n}" data-p="${x.p}" data-t="${x.t.replace(/<[^>]+>/g,'')}" data-no="${i+1}">
<div class="p"><div class="lb">${gname(x.id)}</div><div class="ti"><h1>${x.t}</h1><button class="bt got" type="button" aria-pressed="false">覚えた</button></div><p class="sub">できるようになること　${m(d.goal)}</p><p class="fo">${m(d.focus)}</p>${fig(d.fig,d.cap)}${x.fx?`<div class="fw${(x.fx.match(/class="ln/g)||[]).length>6?' many':''}"><h2>${x.lab}</h2>${x.fx}</div>`:''}</div>
<div class="p"><div class="lb"></div><ol class="tx">${d.nums.map(n=>`<li>${m(n)}</li>`).join('')}</ol>${m(d.right)}<details class="wy"><summary><span>解き方の手順</span></summary><ol>${x.stp}</ol></details>${x.trap?`<p class="cau">${x.trap}</p>`:''}${d.back?`<p class="bk0">わからないとき　<a href="#${d.back[0]}">${d.back[1]}</a></p>`:''}
<h2 class="qh">確かめる</h2>${abs(x.q)}</div></section>`};
const dr=(x,i)=>{const d=D.ex[x.id];if(!d)return'';return `<section class="sp" id="x-${d.key}" data-t="演習　${d.title}" data-no="${i+1}" data-x="1">
<div class="p"><div class="lb">演習</div><div class="ti"><h1>${d.title}</h1></div><p class="sub">できるようになること　${m(d.goal)}</p><p class="qq">${m(d.q)}</p>${fig(d.fig,d.cap)}<div class="nb"><b>変わらないもの</b><p>${m(d.same)}</p></div><details class="wy"><summary><span>予想する　${m(d.guess[0])}</span></summary><p>${m(d.guess[1])}</p></details></div>
<div class="p"><div class="lb"></div><h2 class="qh">1段ずつ解く</h2><p class="sub">先に自分で解き、詰まった段だけ開く。</p><ol class="st">${d.step.map(([a,b])=>`<li><details><summary><span>${m(a)}</span></summary><div>${m(b)}</div></details></li>`).join('')}</ol><div class="q" data-q="x:${d.key}"><div class="mk"><button type="button" data-r="ok" aria-pressed="false">自力で解けた</button><button type="button" data-r="ng" aria-pressed="false">もう一度</button></div></div><p class="bk0">もとの項目　<a href="#${x.id}">${x.t}</a></p></div></section>`};
const pages=items.map((x,i)=>th(x,i)+dr(x,i)).join('\n');if(/\$/.test(pages.replace(/<svg[\s\S]*?<\/svg>/g,'')))throw Error('式が残っている');
const lead=S.match(/<p class="lead">(.*?)<\/p>/)[1];
const idx=`<section class="sp ix" id="top" data-t="目次" data-no="0"><div class="p"><div class="lb">数学I</div><div class="ti"><h1>図形と計量</h1></div><p class="fo">${lead}</p><p class="sub">左に図、右に同じ番号の説明。読んだら、下の問題で確かめる。<br>「演習」は、詰まった段だけ開いて解く。</p></div><div class="p"><div class="lb"></div>${groups.map(([g,l])=>`<h2>${g}</h2><ol class="ls">${l.map(id=>`<li><a href="#${id}"><i>${at[id]}</i><span>${items[at[id]-1].t}</span><b data-m="${id}"></b></a>${D.ex[id]?`<a class="xl" href="#x-${D.ex[id].key}">演習</a>`:''}</li>`).join('')}</ol>`).join('')}</div></section>`;
const nq=(pages.match(/<div class="q" data-q/g)||[]).length,B='https://kaitoinoue0921.github.io';
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>数学の見本：図形と計量</title>
<meta name="claude:search" content="高校数学I「図形と計量（三角比）」の見開き教材の見本。左に図、右に同じ番号の説明を置いた14項目と、1段ずつ開いて解く演習8問を、本のようにめくって読む。白地に明朝の見出し。">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=JetBrains+Mono:wght@400&display=swap"><link rel="stylesheet" href="katex/katex.css"><link rel="stylesheet" href="spread.css"></head>
<body data-subject="math" data-ch="${ch}" data-pat=""><i class="co" aria-hidden="true"></i><main>
<header class="hd"><nav><a href="${B}/math/">← 数学の星図</a><a href="#top">図形と計量</a></nav><nav><a href="${B}/math/formulas/#${ch}">公式一覧</a><a href="${B}/works/math-notes/items/#${ch}">ノート</a><a href="${B}/todai-math-map/n/#u-${ch}">受験数学マップ</a><button id="th" type="button">暗い表示</button></nav></header>
<nav class="no" aria-label="項目"><a href="#top">目次</a>${items.map((x,i)=>`<a href="#${x.id}" title="${x.t.replace(/<[^>]+>/g,'')}">${i+1}</a>${D.ex[x.id]?`<a class="x" href="#x-${D.ex[x.id].key}" title="演習　${D.ex[x.id].title}">演</a>`:''}`).join('')}</nav>
${idx}
${pages}
<footer class="pg"><button class="bt" id="pv" type="button"></button><span id="ps" aria-live="polite"></span><button class="bt" id="nx" type="button"></button></footer></main><script src="spread.js"></script></body></html>`;
fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'index.html'),html.replace(/<a (?=[^>]*href="https:)(?![^>]*target)/g,'<a target="_blank" rel="noopener" '));for(const f of ['spread.css','spread.js'])fs.copyFileSync(path.join(here,f),path.join(out,f));
if(!fs.existsSync(path.join(out,'katex'))){fs.mkdirSync(path.join(out,'katex'),{recursive:true});fs.cpSync(path.join(root,'assets/katex'),path.join(out,'katex'),{recursive:true})}
console.log(items.length,'項目',Object.keys(D.ex).length,'演習',nq,'問',(html.length/1024).toFixed(0)+'KB',items.filter(x=>!x.fx).map(x=>x.id+' 公式なし').join(' '));
