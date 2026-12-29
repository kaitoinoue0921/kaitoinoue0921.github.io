// 扉「数学の星図」。22単元を7つの星座に置く。絵はすべて自作の線画
import {UNITS,REL,pre,nxt} from './unit.mjs';import {weakHtml} from '../../tools/links/more.mjs';import {TRIO,trio} from '../../tools/sheet/door.mjs';
import fs from 'node:fs';import path from 'node:path';
const n=v=>+v.toFixed(1),rad=d=>d*Math.PI/180;
const pl=(p,c)=>`<path class="${c}" d="M${p.map(q=>n(q[0])+' '+n(q[1])).join('L')}"/>`;
const arcp=(x,y,r,a,b,N=40)=>Array.from({length:N+1},(_,i)=>{const t=rad(a+(b-a)*i/N);return[x+r*Math.cos(t),y-r*Math.sin(t)]});
const bz=(p,N=24)=>Array.from({length:N+1},(_,i)=>{const t=i/N,u=1-t;return[0,1].map(k=>u**3*p[0][k]+3*u*u*t*p[1][k]+3*u*t*t*p[2][k]+t**3*p[3][k])});
// 星座：stars は [章, x, y]、art は絵（ローカル座標の点列 → 線）
const CON=[
 {id:'arch',name:'いしずえ座',sub:'数学I',stars:[['numexp',-150,0],['quad',-75,-130],['trigratio',75,-130],['data',150,0]],
  art:T=>[arcp(0,0,122,0,180),arcp(0,0,178,0,180),...[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=rad(i*180/11);return[[122*Math.cos(a),-122*Math.sin(a)],[178*Math.cos(a),-178*Math.sin(a)]]}),
   [[-200,0],[-110,0],[-110,62],[-200,62],[-200,0]],[[200,0],[110,0],[110,62],[200,62],[200,0]],[[-200,31],[-110,31]],[[200,31],[110,31]],[[-160,0],[-160,31]],[[160,0],[160,31]],[[-140,31],[-140,62]],[[140,31],[140,62]],[[-240,62],[240,62]]]},
 {id:'dice',name:'さいころ座',sub:'数学A',stars:[['prob',-78,-45],['geom',0,90],['integer',78,-45]],
  art:()=>[[[0,-90],[78,-45],[78,45],[0,90],[-78,45],[-78,-45],[0,-90]],[[-78,-45],[0,0],[78,-45]],[[0,0],[0,90]],
   ...[[0,-45,0]].map(([x,y])=>Array.from({length:17},(_,i)=>[x+15*Math.cos(i*Math.PI/8),y+8.6*Math.sin(i*Math.PI/8)])),
   ...[[-56,2],[-22,54]].map(([x,y])=>Array.from({length:13},(_,i)=>{const a=i*Math.PI/6;return[x+7*Math.cos(a),y+8*Math.sin(a)+4*Math.cos(a)]})),
   ...[[20,58],[39,23],[58,-10]].map(([x,y])=>Array.from({length:13},(_,i)=>{const a=i*Math.PI/6;return[x+7*Math.cos(a),y+8*Math.sin(a)-4*Math.cos(a)]}))]},
 {id:'bridge',name:'おおはし座',sub:'数学II',stars:[['eqproof',-325,150],['complexeq',-215,-20],['coord',-110,85],['trigfunc',0,122],['explog',110,85],['diff2',215,-20],['integ2',325,150]],
  art:()=>{const cab=x=>Math.abs(x)<=215?122-142*(x/215)**2:-20+170*((Math.abs(x)-215)/110)**.8;const h=[];for(let x=-300;x<=300;x+=20)if(Math.abs(Math.abs(x)-215)>8)h.push([[x,cab(x)],[x,150]]);
   const w=y=>Array.from({length:81},(_,i)=>{const x=-390+i*9.75;return[x,y+3*Math.sin(x/13)]});
   return[Array.from({length:65},(_,i)=>{const x=-325+i*650/64;return[x,cab(x)]}),...h,[[-380,150],[380,150]],[[-380,160],[380,160]],...[-215,215].flatMap(x=>[[[x-9,-34],[x-9,208]],[[x+9,-34],[x+9,208]],[[x-9,20],[x+9,20]],[[x-9,80],[x+9,80]],[[x-13,-34],[x+13,-34]],[[x-22,208],[x+22,208]]]),w(214),w(226).slice(12,66)]}},
 {id:'stairs',name:'かいだん座',sub:'数学B',stars:[['seq',-60,50],['stat',70,-60]],
  art:()=>{const s=[],b=[];for(let i=0;i<8;i++){const x=-118+i*28,y=100-i*24;s.push([x,y],[x,y-24],[x+28,y-24]);b.push([[x,y-24],[x+14,y-38]])}return[s,s.map(([x,y])=>[x+14,y-14]).slice(1),...b,[[-118,100],[106,100],[106,-92]]]}},
 {id:'arrow',name:'やじるし座',sub:'数学C',stars:[['vector',-135,56],['cplane',0,0],['curve',135,-56]],
  art:()=>{const u=[.923,-.383],v=[.383,.923],p=(a,b)=>[u[0]*a+v[0]*b,u[1]*a+v[1]*b];return[[p(-168,2),p(140,2)],[p(-168,-2),p(140,-2)],[p(178,0),p(136,17),p(148,0),p(136,-17),p(178,0)],...[-1,1].flatMap(s=>[[p(-168,2*s),p(-192,24*s),p(-134,24*s),p(-110,2*s)],...[0,1,2,3,4].map(i=>[p(-160+i*11,3*s),p(-184+i*11,23*s)])])]}},
 {id:'wave',name:'おおなみ座',sub:'数学III',stars:[['limit',-165,70],['diff3',5,-72],['integ3',175,52]],
  art:()=>{const o=[];for(let k=0;k<6;k++){const d=k*11;o.push([...bz([[-250-k*13,92+d*.35],[-150,96+d*.2],[-95,40+d],[-62,-12+d*.8]]),...bz([[-62,-12+d*.8],[-30,-66+d*.8],[30,-92+d*.9],[72-d*.5,-62+d*.7]])])}
   o.push([...bz([[72,-62],[104,-40],[96,2],[66,4]]),...bz([[66,4],[44,4],[40,-18],[56,-24]])]);o.push(bz([[46,-7],[24,40],[70,82],[140,74]]));o.push(bz([[140,74],[190,68],[250,36],[332,62]]));o.push(bz([[30,34],[48,86],[130,112],[332,92]]));
   for(const [x,y,r] of [[96,-74,3],[112,-58,2.2],[108,-84,1.8],[122,-74,2.6],[88,-90,2]])o.push(Array.from({length:9},(_,i)=>[x+r*Math.cos(i*Math.PI/4),y+r*Math.sin(i*Math.PI/4)]));return o}},
];
const SHORT={explog:'指数・対数',prob:'場合の数と確率',data:'データの分析',stat:'統計的な推測',integer:'整数の性質',geom:'図形の性質'};
// 単元のページがある章は、そちらへ進む
const at=(c,i)=>UNITS[c]?`${c}/${i?'#'+i:''}`:`formulas/#${i||c}`;
const G='αβγδεζη';
const CONOF=Object.fromEntries(CON.flatMap(c=>c.stars.map(([id])=>[id,c.id])));
const WIDE={w:1600,h:900,pole:[800,405],cls:'wide',at:{arch:[350,745,1],dice:[232,418,1],bridge:[965,640,1],stairs:[1408,498,1],arrow:[720,172,1],wave:[1240,232,1]},
 lab:{numexp:[-16,30,'e'],quad:[-14,-12,'e'],trigratio:[14,-12,'s'],data:[16,30,'s'],prob:[-8,-20,'m'],integer:[8,-20,'m'],geom:[16,20,'s'],eqproof:[0,34,'m'],complexeq:[-16,-6,'e'],coord:[0,-22,'m'],trigfunc:[0,-22,'m'],explog:[0,-22,'m'],diff2:[18,-6,'s'],integ2:[18,-8,'s'],seq:[-14,-12,'e'],stat:[-14,-14,'e'],vector:[12,30,'s'],cplane:[14,28,'s'],curve:[-4,-26,'e'],limit:[-4,-18,'e'],diff3:[-10,-20,'e'],integ3:[12,-16,'s']},
 cn:{arch:[0,-30],dice:[172,24],bridge:[0,-28],stairs:[8,136],arrow:[-128,-34],wave:[20,150]},fs:21,ps:26};
const TALL={w:390,h:1036,pole:[195,474],cls:'tall',at:{arch:[195,938,.62],dice:[70,466,.5],bridge:[195,678,.52],stairs:[318,488,.42],arrow:[104,318,.46],wave:[286,318,.42]},
 lab:{numexp:[-4,20,'m'],quad:[-8,-9,'e'],trigratio:[8,-9,'s'],data:[4,20,'m'],prob:[-17,-12,'s'],integer:[-22,-29,'s'],geom:[0,22,'m'],eqproof:[-12,24,'s'],complexeq:[-4,-13,'m'],coord:[0,22,'m'],trigfunc:[0,-13,'m'],explog:[0,22,'m'],diff2:[2,-13,'m'],integ2:[12,24,'e'],seq:[-6,-10,'e'],stat:[24,-13,'e'],vector:[-20,22,'s'],cplane:[6,19,'s'],curve:[8,-12,'m'],limit:[-10,20,'m'],diff3:[0,-13,'m'],integ3:[18,21,'e']},
 cn:{arch:[0,-12],dice:[0,84],bridge:[0,-34],stairs:[-6,70],arrow:[-40,-34],wave:[0,62]},fs:12.5,ps:15};
function plate(O,chs){
  const by=Object.fromEntries(chs.map(c=>[c.id,c])),P={},[px,py]=O.pole,big=O.cls==='wide';let seed=11;const rnd=()=>(seed=seed*48271%2147483647)/2147483647;
  let o=`<svg class="plate ${O.cls}" viewBox="0 0 ${O.w} ${O.h}" role="group" aria-label="数学の星図">`;
  const m=big?26:9,W=O.w,H=O.h,clip=`c-${O.cls}`;
  o+=`<defs><clipPath id="${clip}"><rect x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/></clipPath></defs><g clip-path="url(#${clip})">`;
  // 赤経・赤緯の線
  const st=big?105:66;for(let r=st;r<Math.hypot(W,H);r+=st)o+=`<circle class="gr" cx="${px}" cy="${py}" r="${r}"/>`;
  for(let a=0;a<360;a+=15){const t=rad(a);o+=`<path class="gr" d="M${n(px+st*Math.cos(t))} ${n(py+st*Math.sin(t))}L${n(px+2000*Math.cos(t))} ${n(py+2000*Math.sin(t))}"/>`}
  // 黄道
  o+=`<ellipse class="ec" cx="${n(px+(big?60:10))}" cy="${n(py+(big?70:50))}" rx="${big?640:178}" ry="${big?330:430}" transform="rotate(${big?-9:7} ${px} ${py})"/>`;
  // 天の川（点描）と小さな星
  let d1='',d2='';const N=big?1500:620;for(let i=0;i<N;i++){const t=rnd(),g=(rnd()+rnd()+rnd()-1.5)/1.5;const x=big?-40+t*1700:t*400-5,y=big?820-t*760+Math.sin(t*7)*60+g*150:40+t*960,xx=big?x:195+Math.sin(t*6)*90+g*95;d1+=`M${n(big?x:xx)} ${n(y)}h.01`}
  for(let i=0;i<(big?170:80);i++)d2+=`M${n(rnd()*W)} ${n(rnd()*H)}h.01`;
  o+=`<path class="mw" d="${d1}"/><path class="fs" d="${d2}"/>`;
  for(const c of CON){const[x,y,s]=O.at[c.id];const f=([a,b])=>[x+a*s,y+b*s];o+=`<g class="art">${c.art().map(p=>pl(p.map(f),'')).join('').replace(/ class=""/g,'')}</g>`;c.stars.forEach(([id,a,b])=>P[id]=f([a,b]))}
  for(const[a,b]of REL){const p=P[a],q=P[b],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,k=.35*Math.min(1,Math.hypot(q[0]-p[0],q[1]-p[1])/(big?620:260)),cx=mx+(px-mx)*k,cy=my+(py-my)*k;o+=`<path class="rt${CONOF[a]===CONOF[b]?' in':''}" data-a="${a}" data-b="${b}" d="M${n(p[0])} ${n(p[1])}Q${n(cx)} ${n(cy)} ${n(q[0])} ${n(q[1])}"/>`}
  for(const c of CON)for(let i=1;i<c.stars.length;i++){const a=c.stars[i-1][0],b=c.stars[i][0],p=P[a],q=P[b],l=Math.hypot(q[0]-p[0],q[1]-p[1]),g=big?13:8,u=[(q[0]-p[0])/l,(q[1]-p[1])/l];o+=`<path class="cl" data-a="${a}" data-b="${b}" d="M${n(p[0]+u[0]*g)} ${n(p[1]+u[1]*g)}L${n(q[0]-u[0]*g)} ${n(q[1]-u[1]*g)}"/>`}
  o+='</g>';
  for(const c of CON){const[x,y]=O.at[c.id],[a,b]=O.cn[c.id];o+=`<text class="cn" x="${n(x+a)}" y="${n(y+b)}">${c.name}<tspan class="cs" dx="${big?10:5}">${c.sub}</tspan></text>`}
  for(const c of CON)c.stars.forEach(([id],i)=>{const[x,y]=P[id],[a,b,an]=O.lab[id];const A={s:'start',m:'middle',e:'end'}[an];
    o+=`<a class="st" href="${at(id)}" data-ch="${id}" data-n="${by[id].items.length}"><circle class="hit" cx="${n(x)}" cy="${n(y)}" r="${big?30:20}"/><path class="ry" transform="translate(${n(x)} ${n(y)}) scale(${big?1:.62})" d="M0-22L1.7-1.7L22 0L1.7 1.7L0 22L-1.7 1.7L-22 0L-1.7-1.7Z"/><circle class="co" cx="${n(x)}" cy="${n(y)}" r="${big?6:4}"/><text class="lb" x="${n(x+a)}" y="${n(y+b)}" text-anchor="${A}"><tspan class="gk">${G[i]}</tspan><tspan dx="${big?6:3}">${SHORT[id]||by[id].name}</tspan></text></a>`});
  // 北極星＝「数学とは何か」
  o+=`<a class="pole" href="what/"><circle class="hit" cx="${px}" cy="${py}" r="${big?60:34}"/><circle class="pr" cx="${px}" cy="${py}" r="${big?30:19}"/><path class="pg" transform="translate(${px} ${py}) scale(${big?1.9:1.15})" d="M0-26L2.6-6.2L10.5-10.5L6.2-2.6L26 0L6.2 2.6L10.5 10.5L2.6 6.2L0 26L-2.6 6.2L-10.5 10.5L-6.2 2.6L-26 0L-6.2-2.6L-10.5-10.5L-2.6-6.2Z"/><text class="pt" x="${px}" y="${py+(big?82:50)}">数学とは何か</text><text class="ps" x="${px}" y="${py+(big?106:66)}">動かない星</text></a>`;
  // 縁の目盛り
  let tk='';const s1=big?10:6.5,s2=big?20:12;for(let x=m,i=0;x<=W-m+.1;x+=(W-2*m)/(big?144:36),i++){const l=i%6?(i%3?s1*.45:s1*.7):s1;tk+=`M${n(x)} ${m}v${n(l)}M${n(x)} ${H-m}v${n(-l)}`}for(let y=m,i=0;y<=H-m+.1;y+=(H-2*m)/(big?84:96),i++){const l=i%6?(i%3?s1*.45:s1*.7):s1;tk+=`M${m} ${n(y)}h${n(l)}M${W-m} ${n(y)}h${n(-l)}`}
  o+=`<rect class="fr" x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/><rect class="fr b" x="${m-(big?7:4)}" y="${m-(big?7:4)}" width="${W-2*m+(big?14:8)}" height="${H-2*m+(big?14:8)}"/><path class="tk" d="${tk}"/>`;
  if(big)for(let i=1;i<24;i++){const x=m+(W-2*m)*i/24;o+=`<text class="dg" x="${n(x)}" y="${m+26}">${(24-i)}<tspan dy="-5" class="hh">h</tspan></text>`}
  // 題
  o+=big?`<text class="ti" x="84" y="150">数学の星図</text><text class="ld" x="86" y="196">星は、はじめ、ばらばらに光っている。</text><text class="ld" x="86" y="226">線を引いた人がいて、星座になった。</text><text class="ld" x="86" y="256">式の一つひとつにも、線は引ける。</text>`
   :`<text class="ti" x="26" y="76">数学の星図</text><text class="ld" x="27" y="110">星は、はじめ、ばらばらに光っている。</text><text class="ld" x="27" y="131">線を引いた人がいて、星座になった。</text><text class="ld" x="27" y="152">式の一つひとつにも、線は引ける。</text>`;
  o+=big?`<a class="nx" href="formulas/"><text x="1516" y="846" text-anchor="end"><tspan class="nk">はじめの星　</tspan><tspan class="nn">数と式</tspan><tspan> →</tspan></text></a><g class="lg" transform="translate(86 846)"><text x="0" y="0">星の明るさ＝覚えた割合</text><g class="lk"><path class="pre" d="M0-34h34"/><text x="42" y="-29">前提</text><path class="nxt" d="M92-34h34"/><text x="134" y="-29">次に進む</text></g></g>`
   :`<a class="nx" href="formulas/"><rect x="26" y="172" width="338" height="42"/><text x="195" y="198" text-anchor="middle"><tspan class="nk">はじめの星　</tspan><tspan class="nn">数と式</tspan><tspan> →</tspan></text></a>`;
  return o+'</svg>'}
export default function({out,chs,COUNT,root,more={}}){
  const desc='高校数学の22単元を星座に見立てた入口。どの星からでも公式一覧と例題へ進めます。覚えた式が増えると星が明るくなり、1周すると線がつながります。';
  const NM=Object.fromEntries(chs.map(c=>[c.id,(SHORT[c.id]||c.name)+(chs.filter(x=>x.name===c.name).length>1?`（${c.group.replace('数学','')}）`:'')]));
  const groups=CON.map(c=>({c,chs:c.stars.map(([id])=>chs.find(x=>x.id===id))}));
  const html=`<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>数学の星図｜高校数学の22単元</title><meta name="description" content="${desc}"><meta name="theme-color" content="#0b2550">
<link rel="canonical" href="https://kaitoinoue0921.github.io/math/"><meta property="og:type" content="website"><meta property="og:title" content="数学の星図"><meta property="og:description" content="${desc}"><meta property="og:url" content="https://kaitoinoue0921.github.io/math/"><meta property="og:image" content="https://kaitoinoue0921.github.io/ogp.png">
<link rel="icon" href="/favicon.png" type="image/png"><link rel="stylesheet" href="/assets/katex/katex.css"><link rel="stylesheet" href="assets/door.css"></head>
<body><main><h1 class="vh">数学の星図</h1><p class="vh">高校数学の22単元の入口。</p>
<div class="sky">${plate(WIDE,chs)}${plate(TALL,chs)}</div>
<section class="idx" aria-labelledby="mokuji"><div class="wrap"><header class="ih"><h2 id="mokuji">星の目録</h2><nav aria-label="ほかの教材"><a href="what/">数学とは何か</a><a href="formulas/">公式一覧</a><a href="/works/math-patterns/">解き方の型</a><a href="/todai-math-map/">受験数学マップ</a><a href="/works/math-notes/">例題つきノート</a></nav></header>
${weakHtml('math')}
<div class="cols">${groups.map(({c,chs})=>`<section class="cg"><h3>${c.name}<small>${c.sub}</small></h3>${chs.map((h,i)=>`<div class="cc" id="u-${h.id}"><h4><a href="${at(h.id)}"><i>${G[i]}</i>${h.name}</a><span class="ct" data-ch="${h.id}" data-n="${h.items.length}"></span></h4><p>${h.items.map(t=>`<a href="${at(h.id,t.id)}">${t.title}</a>`).join('')}</p><p class="rel">${[['前提',pre(h.id)],['次',nxt(h.id)]].filter(x=>x[1].length).map(([t,l])=>`<span><b>${t}</b>${l.map(c=>`<a href="#u-${c}">${NM[c]}</a>`).join('')}</span>`).join('')}</p>${(more[h.id]||[]).length?`<div class="mr">${more[h.id].map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</div>`:''}</div>`).join('')}</section>`).join('')}</div>
<p class="own">星座の名前と絵、文章は、このページのために作ったものです。公式は書き起こして検算しています。記録はこの端末の中に残ります。合言葉でつないだときだけ、印を預けてほかの端末とそろえます。<a href="/juken/sync/">印をほかの端末とそろえる</a></p></div></section></main>
<footer class="site-footer"><ul>${TRIO.filter(([k])=>k!=="math"&&trio(root).includes(k)).map(([k,t])=>`<li><a href="/${k}/">${t}</a></li>`).join("")}<li><a href="/">トップ</a></li><li><a href="/juken/">受験・学習</a></li><li><a href="/about/">運営者情報</a></li><li><a href="/contact/">お問い合わせ</a></li></ul></footer>
<script src="assets/record.js"></script><script src="assets/door.js"></script><script src="assets/weak.js"></script>${COUNT}
</body></html>
`;fs.writeFileSync(path.join(out,'index.html'),html);console.log(`扉 ${(html.length/1024).toFixed(0)}KB`)}
