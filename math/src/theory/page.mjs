// 単元のページの見開き（左に図、右に同じ番号の説明。演習は1段ずつ開く）。unit.mjs から、data/<章id>.json がある単元だけ呼ばれる
//   data/<章id>.json は原稿 <章id>.py と <章id>_f.py から `python3 build.py <章id>` で作る。公式・手順・注意・例題は今までどおり unit.mjs が元の教材から集める
import fs from 'node:fs';import {ubar} from '../unit.mjs';
// 左の図と、その下の公式のつなぎ。図の例が公式のどの文字・どの式にあたるかを1文で書く（項目id → 文）
const LINK=JSON.parse(fs.readFileSync(new URL('link.json',import.meta.url),'utf8'));
const FONT='https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=JetBrains+Mono:wght@400&display=swap',plain=s=>s.replace(/<[^>]+>/g,'');
export function spread({ch,name,U,C,parts,D,tex,defs,COUNT,meta,rel,sets}){
  const items=U.groups.flatMap(g=>g[1]),at=Object.fromEntries(items.map((x,i)=>[x.id,i+1])),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  for(const k of [...Object.keys(D.th),...Object.keys(D.ex)])if(!at[k])throw Error('原稿の項目が単元に無い '+k);const no=items.filter(x=>!D.th[x.id]);if(no.length)throw Error('図と説明が無い項目 '+no.map(x=>x.id));
  // 短い式の後ろの句読点は、式と切り離さない
  const m=s=>s.replace(/\$<\/b>([。、」）]+)/g,(_,e)=>'$'+e+'</b>').replace(/\$([^$]+)\$([。、」）]*)/g,(_,x,e)=>e&&x.length<34?`<span class="nw">${tex(x,false)}${e}</span>`:tex(x,false)+e).replace(/<summary>([\s\S]*?)<\/summary>/g,'<summary><span>$1</span></summary>');
  const fig=(s,cap)=>`<figure class="fg">${s}<figcaption>${cap}</figcaption></figure>`,fold=(t,b)=>`<details class="wy"><summary><span>${t}</span></summary>${b}</details>`,gname=id=>U.groups.find(g=>g[1].some(x=>x.id===id))[0];
  const lk=id=>LINK[id]?`<p class="lk">${m(LINK[id])}</p>`:'';
  const go=id=>`<a class="go" href="#${id}">この項目を開く</a>`;
  const th=(x,i)=>{const d=D.th[x.id],p=parts[x.id],eq=p.eq.replace(/<div class="fig"><svg[\s\S]*?<\/svg><\/div>/g,'');return `<section class="sp" id="${x.id}" data-f="${(x.f||[]).join(' ')}" data-n="${x.n||''}" data-p="${x.p||''}" data-t="${esc(x.t)}" data-no="${i+1}">
<div class="p"><div class="lb">${gname(x.id)}</div><div class="ti"><h2>${esc(x.t)}</h2><button class="bt got" type="button" aria-pressed="false">覚えた</button>${go(x.id)}</div><p class="sub">できるようになること　${m(d.goal)}</p><p class="fo">${m(d.focus)}</p>${fig(d.fig,d.cap)}${eq?`<div class="fw${(eq.match(/class="ln/g)||[]).length>6&&x.id!=='trigfunc-sum-product'?' many':''}"><h3>${p.lab}</h3>${lk(x.id)}<div class="fx">${eq}</div></div>`:''}</div>
<div class="p"><div class="lb"></div><ol class="tx">${d.nums.map(n=>`<li>${m(n)}</li>`).join('')}</ol>${p.cue?`<div class="nb"><b>問題文の合図</b><p>${p.cue}</p></div>`:''}${m(d.right)}${p.why?fold('なぜそうなるか',`<p>${p.why}</p>`):''}${fold('解き方の手順',`${p.gist?`<p class="gs">${p.gist}</p>`:''}<ol>${p.steps}</ol>${p.fig||''}`)}${p.trap?`<p class="cau">${p.trap}</p>`:''}${d.back?`<p class="bk0">わからないとき　<a href="${at[d.back[0]]?'#'+d.back[0]:d.back[0]}">${d.back[1]}</a></p>`:''}
<h3 class="qh">確かめる</h3>${p.q}</div></section>`};
  const dr=(x,i)=>{const d=D.ex[x.id];if(!d)return'';return `<section class="sp" id="x-${d.key}" data-t="演習　${esc(d.title)}" data-no="${i+1}" data-x="1">
<div class="p"><div class="lb">演習</div><div class="ti"><h2>${esc(d.title)}</h2>${go('x-'+d.key)}</div><p class="sub">できるようになること　${m(d.goal)}</p><p class="qq">${m(d.q)}</p>${fig(d.fig,d.cap)}<div class="nb"><b>変わらないもの</b><p>${m(d.same)}</p></div>${fold('予想する　'+m(d.guess[0]),`<p>${m(d.guess[1])}</p>`)}</div>
<div class="p"><div class="lb"></div><h3 class="qh">1段ずつ解く</h3><p class="sub">先に自分で解き、詰まった段だけ開く。</p><ol class="st">${d.step.map(([a,b])=>`<li><details><summary><span>${m(a)}</span></summary><div>${m(b)}</div></details></li>`).join('')}</ol><div class="q" data-q="x:${d.key}"><div class="mk"><button type="button" data-r="ok" aria-pressed="false">自力で解けた</button><button type="button" data-r="ng" aria-pressed="false">もう一度</button></div></div><p class="bk0">もとの項目　<a href="#${x.id}">${esc(x.t)}</a></p></div></section>`};
  for(const x of items)if(LINK[x.id]&&!parts[x.id].eq)throw Error('公式が無いのに、図とのつなぎがある '+x.id);
  const pages=items.map((x,i)=>th(x,i)+dr(x,i)).join('\n');if(/\$/.test(pages.replace(/<svg[\s\S]*?<\/svg>/g,'')))throw Error('式が残っている '+ch);
  const nx=Object.keys(D.ex).length,links=(h,l)=>l.length?`<div class="nb"><b>${h}</b><p class="rl">${l.map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</p></div>`:'';
  const top=`<section class="sp ix" id="top" data-t="目次" data-no="0"><div class="p"><div class="lb">${C.group}</div><div class="ti"><h1>${C.name}</h1></div><p class="fo">${U.lead}</p><p class="sub">左に図、右に同じ番号の説明。読んだら、下の問題で確かめる。<br>「演習」は、詰まった段だけ開いて解く。矢印キーでもめくれる。</p>
<p class="ab"><button class="bt" id="again" type="button" aria-pressed="false">もう一度の問題だけ<span></span></button></p><p class="sub lg"><i></i>覚えた・解けた　<i class="ng"></i>もう一度あり</p>${links('前提',rel[0])}${links('次に進む',rel[1])}${links('まとめて解く',sets)}</div>
<div class="p"><div class="lb"></div>${U.groups.map(([g,l])=>`<h3>${g}</h3><ol class="ls">${l.map(({id,t})=>`<li><a href="#${id}"><i>${at[id]}</i><span>${esc(t)}</span><b data-m="${id}"></b></a>${D.ex[id]?`<a class="xl" href="#x-${D.ex[id].key}">演習</a>`:''}</li>`).join('')}</ol>`).join('')}</div></section>`;
  const bar=ubar('math',ch,name,'unit','',U.pat);
  return {items:items.length,drills:nx,html:`<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${meta}
<link rel="icon" href="/favicon.png" type="image/png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${FONT}"><link rel="stylesheet" href="/assets/katex/katex.css"><link rel="stylesheet" href="/math/assets/spread.css">
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('look-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script></head>
<body data-subject="math" data-ch="${ch}" data-pat="${U.pat}">${defs?`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${defs}</svg>`:''}<i class="co" aria-hidden="true"></i><main>
<header class="hd">${bar}<button id="th" type="button">暗い表示</button></header>
<nav class="no" aria-label="項目"><a href="#top">目次</a>${items.map((x,i)=>`<a href="#${x.id}" title="${esc(x.t)}">${i+1}</a>${D.ex[x.id]?`<a class="x" href="#x-${D.ex[x.id].key}" title="演習　${esc(D.ex[x.id].title)}">演</a>`:''}`).join('')}</nav>
<p class="none" hidden>「もう一度」を付けた問題は、いまありません。</p>
${top}
${pages}
<nav class="pg" aria-label="前と次"><button class="bt" id="bk" type="button" hidden>1項目ずつに戻る</button><button class="bt" id="pv" type="button"></button><span id="ps" aria-live="polite"></span><button class="bt" id="nx" type="button"></button></nav>
<footer class="ft"><a href="/math/">数学の星図</a><a href="/juken/">受験・学習</a><a href="/">トップ</a><a href="/about/">運営者情報</a><a href="/contact/">お問い合わせ</a><a href="/juken/sync/">印をほかの端末とそろえる</a><span>記録はこの端末の中に残ります。合言葉でつないだときだけ、印を預けてほかの端末とそろえます。</span></footer></main>
<script src="/math/assets/spread.js"></script>${COUNT}
</body></html>
`}}
