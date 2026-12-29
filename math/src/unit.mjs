// 単元のページ /math/<章id>/ を作る。中身は書き写さず、今ある教材から組み立てる（build.mjs から呼ばれる）
//   公式 … formulas-*.txt　型・図・例題 … works/math-patterns/　例題・着眼点 … works/math-notes/items/
//   例題 … juken/guide/content/　型の無い項目の手順と図 … todai-math-map/n/
// ベクトル以外の項目は units-*.txt に書く。書き方（1項目ごと）
//   ## 章id | 章の説明　　# 小見出し　　項目id | 題 | p=型の番号; g=解法ガイドの例題; f=公式; n=ノート（- は「なし」）
//   - 手順　　! ひっかけ注意（書かなければノートの「注意」）　　@ 要点（書かなければノートの「着眼点」）
//   f を書かなければ、公式一覧でそのノートへつながっている公式が全部入る
// 項目：id（公式の項目idと同じものはそろえる）, t 題, f 公式の項目, n ノート, p パターン, m 数学マップ（手順を使う）, s・w 自分で書いた手順・注意, q 問題（p.番号 / n:ノートid.番号 / g:例題id）
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {lineHtml,inline} from '../../tools/sheet/build_sheet.mjs';import {spread} from './theory/page.mjs';
export const UNITS={vector:{pat:'vec',lead:'矢印を足す、内積で長さと角を出す、係数で位置を決める。この3つで解いていく単元です。',groups:[
 ['矢印と内積',[
  {id:'vector-basic',t:'成分と大きさ',f:['vector-basic'],n:'vector-basic',p:'p01',q:['p.1','p.2']},
  {id:'vector-dot',t:'内積となす角',f:['vector-dot'],n:'vector-dot',p:'p02',q:['p.1','p.2','n:vector-dot.1']},
  {id:'vector-perp',t:'垂直と平行',n:'vector-perp',p:'p03',q:['p.1','p.2','n:vector-basic.1','n:vector-perp.2','n:vector-perp.3']},
  {id:'vector-dot-figure',t:'大きさの2乗を開く',f:['vector-dot-figure'],n:'vector-dot-figure',p:'p04',q:['p.2','n:vector-dot.2','n:vector-dot-figure.1','n:vector-dot-figure.2']},
  {id:'vector-area',t:'三角形の面積',f:['vector-area-2'],n:'vector-area',p:'p06',q:['p.1','p.2','n:vector-area.1','n:vector-area.2']},
  {id:'vector-min',t:'大きさの最小',p:'p08',q:['n:vector-basic.2','p.2']}]],
 ['点の位置',[
  {id:'vector-division',t:'内分・外分・重心',f:['vector-division'],n:'vector-division',p:'p05',q:['p.1','p.2','n:vector-division.1','n:vector-division.2']},
  {id:'vector-intersect',t:'交点の位置ベクトル',n:'vector-intersect',p:'p07',q:['p.1','p.2','n:vector-intersect.1']},
  {id:'vector-foot',t:'垂線の足',f:['vector-foot'],n:'vector-foot',s:['Oから直線ABに下ろすとき、足Hは直線の上にあるので、$\\overrightarrow{OH}=\\vec a+t(\\vec b-\\vec a)$ と1文字で表す','$\\overrightarrow{OH}$ と直線の向き $\\vec b-\\vec a$ の内積を0とおく','$t$ を求めて、もとの式に戻す'],w:'「直線の上にある」と「垂直」の2つの条件を、両方使う。',q:['g:vector-foot','n:vector-foot.1']},
  {id:'vector-region',t:'点の動く範囲',f:['vector-region'],n:'vector-region',m:'mc-vec-region',q:['n:vector-region.1','n:vector-region.2']},
  {id:'vector-eq',t:'ベクトル方程式',f:['vector-eq'],n:'vector-eq',m:'mc-v11-vec-eq',q:['n:vector-eq.1','n:vector-eq.2']}]],
 ['空間',[
  {id:'vector-space-basic',t:'空間の成分と内積',f:['vector-space-basic'],n:'vector-space-basic',s:['平面のときの式に、$z$ 成分の積を足す','なす角は、内積と大きさから $\\cos\\theta$ を出す','2つのベクトルに垂直なベクトルは $(x,y,z)$ とおき、内積＝0の式を2本立てて、比を出す'],w:'単位ベクトルは、向きが逆のものも答えになる。$\\pm$ の2つを書く。',q:['n:vector-space-basic.1','n:vector-space-basic.2']},
  {id:'vector-coplanar',t:'同じ平面の上の点',f:['vector-coplanar'],n:'vector-coplanar',s:['点Pを、直線の上の点として1文字 $k$ で表す','平面を決める3点の位置ベクトルだけを使って、Pを書き直す','係数の和を1とおいて、$k$ を求める'],w:'係数の和が1になるのは、始点Oがその平面の上にないとき。',q:['n:vector-coplanar.1']},
  {id:'vector-sphere',t:'直線と球面',f:['vector-sphere'],n:'vector-sphere',m:'mc-v12-sphere',q:['n:vector-sphere.1','n:vector-sphere.2']},
  {id:'vector-plane-eq',t:'平面の方程式',f:['vector-plane-eq'],n:'vector-plane-eq',m:'mc-v06-plane-dist',q:['n:vector-plane-eq.1']}]]]}};
{const here=path.dirname(fileURLToPath(import.meta.url));let U,it;
 for(const f of [1,2,3])for(const l of fs.readFileSync(path.join(here,`units-${f}.txt`),'utf8').split('\n').map(x=>x.trim()).filter(Boolean)){
  const c=l[0],r=l.replace(/^(##|[#\-!@])\s+/,'');
  if(l.startsWith('## ')){const [id,lead]=r.split('|').map(x=>x.trim());U=UNITS[id]={lead,groups:[]}}
  else if(c==='#')U.groups.push([r,[]]);
  else if(c==='-')(it.s??=[]).push(r);else if(c==='!')it.w=r;else if(c==='@')it.gist=r;
  else{const [id,t,o='']=l.split('|').map(x=>x.trim());it={id,t,auto:true};for(const kv of o.split(';').filter(Boolean)){const [k,v]=kv.split('=').map(x=>x.trim());it[k]=v}U.groups.at(-1)[1].push(it)}}}
// 単元のつながり：[前提, 次]。星図の線、目録の「前提・次」、単元のページの「つながる単元」で使う
export const REL=[['numexp','quad'],['numexp','eqproof'],['numexp','integer'],['quad','complexeq'],['quad','coord'],['quad','diff2'],['geom','trigratio'],['trigratio','trigfunc'],['trigratio','vector'],['prob','eqproof'],['prob','stat'],['data','stat'],['eqproof','complexeq'],['complexeq','cplane'],['coord','curve'],['coord','vector'],['trigfunc','cplane'],['trigfunc','diff3'],['explog','diff3'],['diff2','integ2'],['diff2','diff3'],['integ2','integ3'],['diff3','integ3'],['seq','limit'],['limit','diff3']];
export const pre=c=>REL.filter(r=>r[1]===c).map(r=>r[0]),nxt=c=>REL.filter(r=>r[0]===c).map(r=>r[1]);
const un=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/&amp;/g,'&');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const one=(s,re,what)=>{const m=s.match(re);if(!m)throw Error('見つからない '+what);return m[1]};
// 入れ子を数えて、開始タグの位置から要素ひとつを取り出す
function el(s,i,tag){let d=0;const re=new RegExp(`<(/?)${tag}\\b[^>]*>`,'g');re.lastIndex=i;let m;while(m=re.exec(s)){d+=m[1]?-1:1;if(!d)return s.slice(i,re.lastIndex)}throw Error('閉じていない '+tag)}
const inner=h=>h.replace(/^<[^>]+>/,'').replace(/<\/[^>]+>$/,'');
// パターン図鑑の a⃗ を、ノートと同じ数式の書き方にそろえる（図の中はそのまま）
const arrows=(h,tex)=>h.split(/(<svg[\s\S]*?<\/svg>)/).map((p,i)=>i%2?p:p.replace(/<i class="v">([A-Za-z])<\/i>\u20d7|([A-Z]{2}|[A-Za-z0])\u20d7/g,(_,a,b)=>{const x=a||b;return tex(x.length>1?`\\overrightarrow{${x}}`:`\\vec{${x}}`,false)})).join('');
export default function({out,tex,chs,figs,COUNT,root,extra={}}){
  const LK=JSON.parse(fs.readFileSync(path.join(root,'tools/links/units.json'),'utf8')).math,nameOf=Object.fromEntries(chs.map(c=>[c.id,c.name+(chs.filter(x=>x.name===c.name).length>1?`（${c.group}）`:'')]));let total=0;
  const rd=f=>fs.readFileSync(path.join(root,f),'utf8');
  const math=h=>h.replace(/<span class="tx" data-d="(\d)">([\s\S]*?)<\/span>/g,(_,d,x)=>d==='1'?`<span class="dm">${tex(un(x))}</span>`:tex(un(x),false));
  const guide={};const walk=x=>{if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'){if(x.id&&x.problem)guide[x.id]=x;Object.values(x).forEach(walk)}};
  for(const f of fs.readdirSync(path.join(root,'juken/guide/content')))if(f.endsWith('.json'))walk(JSON.parse(rd('juken/guide/content/'+f)));
  for(const [ch,U] of chs.filter(c=>UNITS[c.id]).map(c=>[c.id,UNITS[c.id]])){
    U.pat??=LK[ch].pattern?.[0][0].replace('.html','')||'';const C=chs.find(c=>c.id===ch),F=Object.fromEntries(C.items.map(i=>[i.id,i])),pat=U.pat?rd(`works/math-patterns/${U.pat}.html`):'',defs=(pat.match(/<defs>[\s\S]*?<\/defs>/)||[''])[0];
    const items=U.groups.flatMap(g=>g[1]);
    for(const it of items)if(it.auto){const has=fs.existsSync(path.join(root,`works/math-notes/items/${it.id}.html`));it.n=it.n==='-'?'':it.n||(has?it.id:'');
      it.f=it.f==='-'?[]:it.f?it.f.split(',').map(x=>x.trim()):C.items.filter(x=>x.link===it.id).map(x=>x.id);it.auto=2}
const miss=C.items.filter(i=>!items.some(x=>(x.f||[]).includes(i.id)));if(miss.length)throw Error('単元のページに無い公式 '+miss.map(x=>x.id));
    const P=id=>{const i=pat.indexOf(`<section class="sit" id="${id}"`);if(i<0)throw Error(id);return el(pat,i,'section')};
    const usedN=new Set();const allN=[];
    const N={},note=id=>N[id]??=(()=>{const s=rd(`works/math-notes/items/${id}.html`);const ex=[];let i=0;while((i=s.indexOf('<div class="ex">',i))>=0){const h=el(s,i,'div');ex.push({q:math(inner(el(h,h.indexOf('<div>'),'div'))),a:math(inner(el(h,h.indexOf('<div class="a">'),'div')))});i+=h.length}return {s,ex}})();
    let nq=0;
    for(const it of items)if(it.auto)it.q=[...(it.p?P(it.p).match(/<details class="pr">/g).map((_,i)=>'p.'+(i+1)):[]),...(it.g?[`g:${it.g}`]:[]),...(it.n?note(it.n).ex.map((_,i)=>`n:${it.n}.${i+1}`):[])];
    if(U.pat){const all=[...pat.matchAll(/<section class="sit" id="([^"]+)"/g)].map(m=>m[1]).filter(p=>!items.some(i=>i.p===p));if(all.length)console.log(`  ${ch}: 使っていない型 ${all.join(' ')}`)}
    const ques=(it,r)=>{let q,a,from,url,extra='';const [,k,id,n]=r.match(/^(p)()\.(\d+)$/)||r.match(/^(n):(.+)\.(\d+)$/)||r.match(/^(g):(.+)()$/)||[];nq++;
      if(k==='p'){const d=[...P(it.p).matchAll(/<details class="pr">[\s\S]*?<\/details>/g)][n-1];if(!d)throw Error(it.id+' '+r);q=one(d[0],/<span class="k">[^<]*<\/span><span>([\s\S]*?)<\/span><\/summary>/,r);a=one(d[0],/<div class="ans">([\s\S]*)<\/div><\/details>/,r);from='パターン図鑑';url=`/works/math-patterns/${U.pat}.html#${it.p}`}
      else if(k==='n'){const e=note(id).ex[n-1];if(!e)throw Error(it.id+' '+r);usedN.add(id+'.'+n);({q,a}=e);from='ノート';url=`/works/math-notes/items/${id}.html`}
      else{const g=guide[id];q=esc(g.problem);a=`<p>${esc(g.answer)}</p><p class="ck2"><b>確認</b>${esc(g.pitfall)}</p>`;from='解法ガイド';url=`/juken/guide/math/${id}/`;extra=` data-title="${esc(g.title)}" data-unit="${esc(g.unit)}"`}
      const qid=k==='p'?it.p+'.'+n:r;
      return `<div class="q" data-q="${qid}"${extra}><div class="qt">${q}</div><details><summary>答え</summary><div class="an">${a}</div><div class="mk"><button type="button" data-r="ok" aria-pressed="false">できた</button><button type="button" data-r="ng" aria-pressed="false">もう一度</button><a href="${url}">${from}で見る</a></div></details></div>`};
    const page=it=>{let cue='',steps='',fig='',trap='',why='',gist='';
      let warn='',nb='';
      if(it.n){const s=note(it.n).s;gist=it.gist?'':math(one(s,/<p class="focus"><b>着眼点<\/b>([\s\S]*?)<\/p>/,it.n));warn=math((s.match(/<div class="box warn"><b>注意<\/b>([\s\S]*?)<\/div>/)||[])[1]||'');const i=s.indexOf('<div class="body">');if(i>0)nb=math(inner(el(s,i,'div')))}
      if(it.gist)gist=inline(it.gist,tex);
      if(it.p){const s=P(it.p);cue=one(s,/<p class="cue">合図：([\s\S]*?)<\/p>/,it.p);gist=one(s,/<p class="gist"><b>([\s\S]*?)<\/b><\/p>/,it.p);steps=one(s,/<ol class="pt">([\s\S]*?)<\/ol>/,it.p);fig='<div class="pf">'+el(s,s.indexOf('<div class="stages">'),'div')+'</div>';why=one(s,/<p class="why">([\s\S]*?)<\/p>/,it.p);trap=one(s,/<p class="trap">([\s\S]*?)<\/p>/,it.p)}
      if(it.m){const s=rd(`todai-math-map/n/${it.m}.html`);steps=one(s,/<h2>手順<\/h2>\s*<ol class="steps">([\s\S]*?)<\/ol>/,it.m).replace(/<li>\d+\.\s*/g,'<li>');trap=(s.match(/<h2>落とし穴<\/h2>\s*<ul><li>([\s\S]*?)<\/li>/)||[])[1]||''}
      if(it.s){steps=it.s.map(x=>`<li>${inline(x,tex)}</li>`).join('');trap=it.w?inline(it.w,tex):trap||warn}
      const eq=(it.f||[]).map(id=>{const f=F[id];const g=f.fig&&!it.p?`<div class="fig"><svg viewBox="0 0 120 84" aria-hidden="true">${figs[f.fig]()}</svg></div>`:'';return `${g}${f.cond?`<p class="cond">${inline(f.cond,tex)}</p>`:''}${f.lines.map(l=>lineHtml(l,tex)).join('')}${f.notes.map(n=>`<p class="cond">${inline(n,tex)}</p>`).join('')}`}).join('')||((it.p&&P(it.p).match(/<div class="eq">([\s\S]*?)<\/div>/))||['',nb])[1];if(!steps)throw Error('手順がない '+it.id);if(!it.q.length)throw Error('例題がない '+it.id);
      return {cue,gist,eq,lab:(it.f||[]).length?'公式':'要点',steps,fig,why,trap,q:it.q.map(r=>ques(it,r)).join('\n')}};
    const old=it=>{const {cue,gist,eq,lab,steps,fig,why,trap,q}=page(it);
      return `<section class="it" id="${it.id}" data-f="${(it.f||[]).join(' ')}" data-n="${it.n||''}" data-p="${it.p||''}"><header><h2>${esc(it.t)}</h2><button class="got" type="button" aria-pressed="false">覚えた</button></header>
<div class="two"><div class="lf">${cue?`<p class="cue"><b>問題文の合図</b>${cue}</p>`:''}<p class="gist">${gist}</p>${eq?`<h3>${lab}</h3><div class="fx">${eq}</div>`:''}<h3>解き方の型</h3><ol class="stp">${steps}</ol>${fig}${why?`<details class="why"><summary>なぜそうなるか</summary><p>${why}</p></details>`:''}${trap?`<p class="trap"><b>ひっかけ注意</b>${trap}</p>`:''}</div>
<div class="rt"><h3>例題</h3>${q}</div></div></section>`};
    const dj=path.join(root,'math/src/theory/data',ch+'.json'),D=fs.existsSync(dj)&&JSON.parse(fs.readFileSync(dj,'utf8')),parts={};if(D)for(const it of items){parts[it.id]=page(it);for(const k in parts[it.id])parts[it.id][k]=arrows(parts[it.id][k],tex)}
    const body=D?Object.values(parts).map(x=>Object.values(x).join('')).join(''):arrows(items.map(old).join('\n'),tex);if(/\u20d7/.test(body.replace(/<svg[\s\S]*?<\/svg>/g,'')))throw Error('矢印が残っている');
    for(const it of items)if(it.n)note(it.n).ex.forEach((_,i)=>allN.push(it.n+'.'+(i+1)));const left=allN.filter(x=>!usedN.has(x));if(left.length)console.log(`  ${ch}: 使っていないノートの例題 ${left.join(' ')}`);
    const t=`${nameOf[ch]}｜公式・解き方の型・例題`,d=`高校数学の「${nameOf[ch]}」を${items.length}項目に分け、公式、解き方の型、例題を1見開きにまとめたページ。答えは隠してあり、間違えた問題だけを集めて解き直せます。`,u=`https://kaitoinoue0921.github.io/math/${ch}/`;
    const meta=`<title>${t}</title><meta name="description" content="${D?`高校数学の「${nameOf[ch]}」を${items.length}項目に分け、左に図、右に同じ番号の短い説明、公式と例題を1見開きにまとめたページ。1段ずつ開いて解く演習つき。間違えた問題だけを集めて解き直せます。`:d}"><link rel="canonical" href="${u}"><meta property="og:type" content="website"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:url" content="${u}"><meta property="og:image" content="https://kaitoinoue0921.github.io/ogp.png">`;
    if(D){const sets=[...(LK[ch].set?[[`/juken/guide/challenge/#${LK[ch].set}`,'類題セット']]:[]),...(extra[ch]||[])],r=spread({ch,name:nameOf[ch],U,C,parts,D,tex,defs:/<use|url\(#|class="ar[RABK]"/.test(body)?defs.replace(/--(red|amb)\)/g,'--ink)').replace(/--blue\)/g,'--sub)'):'',COUNT,meta,rel:[pre(ch),nxt(ch)].map(l=>l.map(c=>[`/math/${c}/`,nameOf[c]])),sets});fs.mkdirSync(path.join(out,ch),{recursive:true});fs.writeFileSync(path.join(out,ch,'index.html'),r.html);total+=nq;console.log(`単元 ${C.name} ${r.items}項目 ${nq}問 演習${r.drills} ${(r.html.length/1024).toFixed(0)}KB 見開き`);continue}
    const html=`<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${meta}
<link rel="icon" href="/favicon.png" type="image/png"><link rel="stylesheet" href="/assets/katex/katex.css"><link rel="stylesheet" href="/math/assets/ubar.css"><link rel="stylesheet" href="/math/assets/unit.css"></head>
<body data-subject="math" data-ch="${ch}" data-pat="${U.pat}"><svg width="0" height="0" style="position:absolute" aria-hidden="true">${defs}</svg>
${ubar('math',ch,nameOf[ch],'unit','',U.pat)}
<div class="lay"><nav class="rail" aria-label="${C.name}の項目"><h1>${C.name}</h1><p class="lead">${U.lead}</p>${U.groups.map(([g,l])=>`<h2>${g}</h2><ol>${l.map(it=>`<li><a href="#${it.id}">${esc(it.t)}<span class="dt" aria-hidden="true"></span></a></li>`).join('')}</ol>`).join('')}<button id="again" type="button" aria-pressed="false">もう一度の問題だけ<span></span></button><p class="lg"><i class="on"></i>覚えた　<i class="ng"></i>もう一度あり</p>${[['前提',pre(ch)],['次に進む',nxt(ch)]].filter(x=>x[1].length).map(([h,l])=>`<h2>${h}</h2><p class="rl">${l.map(c=>`<a href="/math/${c}/">${nameOf[c]}</a>`).join('')}</p>`).join('')}${LK[ch].set||extra[ch]?`<h2>まとめて解く</h2><p class="rl">${LK[ch].set?`<a href="/juken/guide/challenge/#${LK[ch].set}">類題セット</a>`:''}${(extra[ch]||[]).map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</p>`:''}</nav>
<main>${body}<p class="none" hidden>「もう一度」を付けた問題は、いまありません。</p><div class="pn"><button id="pv" type="button"></button><span id="ps" aria-live="polite"></span><button id="nx" type="button"></button></div></main></div>
<footer class="site-footer"><ul><li><a href="/math/">数学の星図</a></li><li><a href="/juken/">受験・学習</a></li><li><a href="/">トップ</a></li><li><a href="/about/">運営者情報</a></li><li><a href="/contact/">お問い合わせ</a></li></ul><p>記録はこの端末の中に残ります。合言葉でつないだときだけ、印を預けてほかの端末とそろえます。<a href="/juken/sync/">印をほかの端末とそろえる</a></p></footer>
<script src="/math/assets/record.js"></script><script src="/math/assets/unit.js"></script>${COUNT}
</body></html>
`;fs.mkdirSync(path.join(out,ch),{recursive:true});fs.writeFileSync(path.join(out,ch,'index.html'),html);total+=nq;console.log(`単元 ${C.name} ${items.length}項目 ${nq}問 ${(html.length/1024).toFixed(0)}KB`)}console.log(`単元のページ 計${total}問`)}
// 上の帯。どの教材でも同じ並びにする。同じものを tools/links/back_links.py の bar() も作る
export function ubar(s,ch,name,cur,item,pat){const T=[['unit',`/${s}/${ch}/${item?'#'+item:''}`,'単元のページ'],['sheet',`/math/formulas/#${ch}`,'公式一覧'],['note',`/works/math-notes/items/#${ch}`,'ノート'],...(pat?[['pat',`/works/math-patterns/${pat}.html`,'解き方の型']]:[]),['map',`/todai-math-map/n/#u-${ch}`,'受験数学マップ']];
  return `<nav class="ubar" aria-label="単元と教材"><a class="hm" href="/${s}/">数学の星図</a><i>›</i><a class="un" href="/${s}/${ch}/">${name}</a><span class="tb">${T.map(([k,u,t])=>`<a href="${u}"${k===cur?' aria-current="true"':''}>${t}</a>`).join('')}</span></nav>`}
