// 扉のページ（物理・化学で共通）。絵（plate）は各教科の src/door.mjs が作る。色は各教科の theme.css
import {weakHtml} from '../links/more.mjs';import fs from 'node:fs';import path from 'node:path';
export const n=v=>+v.toFixed(1);
export const TRIO=[['math','数学の星図'],['physics','物理の太陽系儀'],['chemistry','化学の地底図']];
export function doorHtml(o){ // {subject,title,desc,unit,what,index,plates,groups:[{name,sub,chs}],mark,links,own,theme,foot}
  const url=`https://kaitoinoue0921.github.io/${o.subject}/`,ready=o.trio||[];
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${o.title}｜${o.sub}</title><meta name="description" content="${o.desc}"><meta name="theme-color" content="${o.color}">
<link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${o.title}"><meta property="og:description" content="${o.desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="https://kaitoinoue0921.github.io/ogp.png">
<link rel="icon" href="/favicon.png" type="image/png"><link rel="stylesheet" href="/assets/katex/katex.css"><link rel="stylesheet" href="/math/assets/door.css"><link rel="stylesheet" href="theme.css"></head>
<body data-subject="${o.subject}" data-unit="${o.unit}" class="door"><main><h1 class="vh">${o.title}</h1><p class="vh">${o.sub}の入口。</p>
<div class="sky">${o.plates}</div>
<section class="idx" aria-labelledby="mokuji"><div class="wrap"><header class="ih"><h2 id="mokuji">${o.index}</h2><nav aria-label="ほかの教材"><a href="what/">${o.what}</a><a href="formulas/">公式一覧</a>${o.links.map(([t,u])=>`<a href="${u}">${t}</a>`).join('')}</nav></header>
${weakHtml(o.subject)}
<div class="cols">${o.groups.map(g=>`<section class="cg"><h3>${g.name}<small>${g.sub}</small></h3>${g.chs.map(h=>`<div class="cc" id="u-${h.id}"><h4><a href="formulas/#${h.id}"><i>${o.mark(h)}</i>${h.name}</a><span class="ct" data-ch="${h.id}" data-n="${h.items.length}"></span></h4><p>${h.items.map(t=>`<a href="formulas/#${t.id}">${t.title}</a>`).join('')}</p>${(o.more?.[h.id]||[]).length?`<div class="mr">${o.more[h.id].map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</div>`:''}</div>`).join('')}</section>`).join('')}</div>
<p class="own">${o.own}</p></div></section></main>
<footer class="site-footer"><ul>${TRIO.filter(([k])=>k!==o.subject&&ready.includes(k)).map(([k,t])=>`<li><a href="/${k}/">${t}</a></li>`).join('')}<li><a href="/">トップ</a></li><li><a href="/juken/">受験・学習</a></li><li><a href="/about/">運営者情報</a></li><li><a href="/contact/">お問い合わせ</a></li></ul></footer>
<script src="/math/assets/record.js"></script><script src="/math/assets/door.js"></script><script src="/math/assets/weak.js"></script>${o.foot||''}
</body></html>
`}
export const trio=root=>TRIO.map(([k])=>k).filter(k=>fs.existsSync(path.join(root,k,'index.html'))||fs.existsSync(path.join(root,k,'src/door.mjs')));
// 名札の置き場所を、重ならないように探す（種つきの乱数。結果は毎回同じ）
export function place({nodes,fs,W,H,pad=6,avoid=[],angle,pos,tries=6000,seed=5}){let sd=seed;const rnd=()=>(sd=sd*48271%2147483647)/2147483647;
  const box=(p,w,s,r)=>{const h=fs*1.25,g=r+fs*.35;return s==='r'?[p[0]+g,p[1]-h*.62,w,h]:s==='l'?[p[0]-g-w,p[1]-h*.62,w,h]:s==='u'?[p[0]-w/2,p[1]-g-h,w,h]:[p[0]-w/2,p[1]+g,w,h]};
  const ov=(a,b,m=pad)=>Math.max(0,Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0])+m)*Math.max(0,Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1])+m);
  const cost=S=>{let c=0;const B=S.map((q,i)=>box(q.p,nodes[i].w,q.s,nodes[i].g||nodes[i].r)),R=S.map((q,i)=>{const r=nodes[i].r;return[q.p[0]-r,q.p[1]-r,2*r,2*r]});
    for(let i=0;i<S.length;i++){const b=B[i];if(b[0]<pad*2)c+=900;if(b[0]+b[2]>W-pad*2)c+=900;if(b[1]<pad*2||b[1]+b[3]>H-pad*2)c+=900;for(const a of avoid)c+=ov(b,a)*3+ov(R[i],a)*3;
      for(let j=0;j<S.length;j++)if(i!==j){c+=ov(b,R[j]);if(j<i)c+=ov(b,B[j])+ov(R[i],R[j],pad*4)}}
    for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)if(nodes[i].ring===nodes[j].ring){let d=Math.abs(S[i].t-S[j].t)%360;d=Math.min(d,360-d);if(d<48)c+=(48-d)*6}return c};
  const mk=(nd,t,s)=>({t,s,p:pos(nd,t)});let S=nodes.map(nd=>mk(nd,rnd()*360,'rlud'[Math.floor(rnd()*4)])),c=cost(S),best=S,bc=c;
  for(let k=0;k<tries;k++){const i=Math.floor(rnd()*S.length),T=S.slice();T[i]=mk(nodes[i],rnd()<.5?rnd()*360:S[i].t+(rnd()-.5)*30,rnd()<.5?S[i].s:'rlud'[Math.floor(rnd()*4)]);const d=cost(T),temp=400*(1-k/tries)**2+.01;if(d<c||rnd()<Math.exp((c-d)/temp)){S=T;c=d;if(d<bc){best=T;bc=d}}}
  return {S:best,cost:bc}}
