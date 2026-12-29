// 「〜とは何か」の見開きを組み立てる。3教科で同じ構成（問い・見方・答えの幅・流れ・正しさ・同じ一杯・医学・次へ）
const n=v=>+v.toFixed(1);
export const P=(pts,c='',z)=>`<path${c?` class="${c}"`:''} d="M${pts.map(p=>n(p[0])+' '+n(p[1])).join('L')}${z?'Z':''}"/>`;
export const C=(x,y,r,c='')=>`<circle${c?` class="${c}"`:''} cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
export const T=(x,y,s,c='')=>`<text${c?` class="${c}"`:''} x="${n(x)}" y="${n(y)}">${s}</text>`;
export const D=(d,c='')=>`<path${c?` class="${c}"`:''} d="${d}"/>`;
export const arc=(x,y,r,a,b,N=30)=>Array.from({length:N+1},(_,i)=>{const t=(a+(b-a)*i/N)*Math.PI/180;return[x+r*Math.cos(t),y-r*Math.sin(t)]});
export const fn=(f,a,b,N=60)=>Array.from({length:N+1},(_,i)=>{const x=a+(b-a)*i/N;return[x,f(x)]});
export const star=(x,y,k,c='f')=>`<path class="${c}" transform="translate(${n(x)} ${n(y)}) scale(${k})" d="M0-26L2.6-6.2L10.5-10.5L6.2-2.6L26 0L6.2 2.6L10.5 10.5L2.6 6.2L0 26L-2.6 6.2L-10.5 10.5L-6.2 2.6L-26 0L-6.2-2.6L-10.5-10.5L-2.6-6.2Z"/>`;
export const rings=(x=240,y=220,s=62)=>{let o='';for(let r=s;r<760;r+=s)o+=C(x,y,r,'g');for(let a=0;a<180;a+=15){const t=a*Math.PI/180,c=Math.cos(t)*760,d=Math.sin(t)*760;o+=P([[x-c,y-d],[x+c,y+d]],'g')}return o};
export const src=l=>`<p class="src">出典　${l.map(([t,u])=>`<a href="${u}">${t}</a>`).join('、')}</p>`;
export const years=l=>`<dl class="yr">${l.map(([y,t])=>`<dt>${y}</dt><dd>${t}</dd>`).join('')}</dl>`;
export const views=l=>`<dl>${l.map(([t,w,d])=>`<dt>${t}<small>${w}</small></dt><dd>${d}</dd>`).join('')}</dl>`;
// 正しさの決め方（3教科共通の表）
export const truth=me=>`<table><thead><tr><th></th><th>問い</th><th>確かめ方</th><th>見直すとき</th></tr></thead><tbody>${[
 ['math','数学','いつでも必ず成り立つか','理由をつないで証明する','反例が1つでも出たとき、証明に穴が見つかったとき'],
 ['phys','物理','自然はどんな決まりで動くか','予測を立て、測って比べる','予測と合わない測定が、くり返し確かめられたとき'],
 ['chem','化学','何からできて、どう変わるか','反応させ、分けて、つくってみる','できたものや量が、考えた式と合わないとき']].map(r=>`<tr${r[0]===me?' class="me"':''}><th scope="row">${r[1]}</th><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table>`;
export const truthFig=()=>rings()+(()=>{let o='';
 // 証明：鎖のようにつながる段
 for(let i=0;i<5;i++){const x=70+i*17,y=330-i*52;o+=`<rect class="fb" x="${x-28}" y="${y-15}" width="56" height="30" rx="2"/>`;if(i<4)o+=P([[x+5,y-15],[x+12,y-37]],'h')}o+=star(147,72,.42);o+=T(104,390,'証明','');
 // 物理：予測の線と測定点
 o+=P([[196,330],[196,150]],'t')+P([[196,330],[312,330]],'t')+P(fn(x=>318-.0118*(x-196)**2,196,308),'h');[[210,317],[226,306],[240,297],[256,276],[270,253],[286,224],[300,190]].forEach(([x,y])=>{o+=C(x,y,4,'fw')+P([[x,y-13],[x,y+13]],'t')});o+=T(254,390,'測定','');
 // 化学：つくる
 o+=D('M372 150h36M378 150v70l-38 92q-6 18 12 18h76q18 0 12-18l-38-92v-70')+D('M352 286h76l11 26q4 12-8 12h-82q-12 0-8-12Z','fg');[[372,300,5],[392,308,4],[408,297,6],[388,274,4],[396,252,5],[386,232,3.5]].forEach(([x,y,r])=>{o+=C(x,y,r)});o+=T(390,390,'実験と合成','');return o})();
// 同じ一杯（3教科共通）
export function cup(me){const S=[['math','数学の目'],['phys','物理の目'],['chem','化学の目']];
 const mug=D('M120 190h200v120q0 62-62 62h-76q-62 0-62-62Z')+D('M320 214h22q36 0 36 40t-36 40h-24')+`<ellipse cx="220" cy="190" rx="100" ry="21" class="fb"/><ellipse cx="220" cy="193" rx="88" ry="15" class="t"/>`+D('M84 386q136 26 272 0','t');
 const steam=[180,220,260].map((x,i)=>D(`M${x} 160q-16-22 0-44t0-${40+i%2*14}`,'t')).join('');
 let m='',p='',c='';
 // 数学：差が半分ずつ
 m+=P([[96,262],[420,262]],'t')+P([[96,262],[96,44]],'t')+P([[96,232],[420,232]],'d')+T(420,250,'室温','s en');const f=x=>232-170*2**(-(x-96)/88);m+=P(fn(f,96,412),'h');[0,1,2,3].forEach(k=>{const x=96+88*k;m+=P([[x,232],[x,f(x)]],'')+C(x,f(x),4.5,'f')+T(x,284,`${k*10}分`,'s')+T(x+11,[128,198,184,197][k],['60','30','15','7.5'][k]+'℃','n st')+D(`M${x-19} 340h38v20q0 14-14 14h-10q-14 0-14-14ZM${x+19} 345q12 0 12 9t-12 9`)+[-9,0,9].slice(0,3-k).map(d=>D(`M${x+d-(k?0:0)} 332q-5-7 0-${13-k*3}`,'t')).join('')});
 // 物理：熱の逃げ道
 const ar=(x,y,a,l,t,tx,ty)=>{const r=a*Math.PI/180,X=x+l*Math.cos(r),Y=y-l*Math.sin(r),h=q=>[X-11*Math.cos(r+q),Y+11*Math.sin(r+q)];return P([[x,y],[X,Y]],'h')+P([h(.45),[X,Y],h(-.45)],'h')+T(tx,ty,t,'')};
 p+=ar(160,172,105,78,'湯気が持ち去る',120,72)+ar(262,172,72,80,'空気が運ぶ',318,72)+ar(116,262,180,56,'光で出る',62,240)+ar(218,374,270,40,'机へ伝わる',218,434)+[0,1,2].map(i=>P(arc(220,190,118+i*13,160-6*i,186+4*i),'t')).join('');
 // 化学：水分子と水素結合
 const w=(x,y,a,s=1,k='')=>{const r=a*Math.PI/180,u=52*Math.PI/180,q=g=>[x+17*s*Math.cos(r+g),y-17*s*Math.sin(r+g)],[h1,h2]=[q(u),q(-u)];return P([[x,y],h1])+P([[x,y],h2])+C(...h1,5.5*s,'fw')+C(...h2,5.5*s,'fw')+C(x,y,9.5*s,k||'fg')};
 c+=C(230,232,196,'')+P(fn(x=>190+3*Math.sin(x/9),39,421),'')+P(fn(x=>196+3*Math.sin(x/9+1),44,416),'t');const M=[[130,250,20],[196,300,75],[262,262,160],[204,228,250],[310,318,120],[140,332,10],[236,368,60],[338,246,200]];
 [[130,250,196,300],[196,300,262,262],[262,262,204,228],[204,228,130,250],[262,262,310,318],[196,300,140,332],[310,318,236,368],[140,332,236,368],[262,262,338,246]].forEach(([a,b,d,e])=>c+=P([[a,b],[d,e]],'d'));M.forEach(q=>c+=w(...q));c+=w(214,146,90)+w(300,92,40)+w(160,86,130)+P([[262,196],[288,118]],'h')+P([[280,127],[288,118],[291,130]],'h')+T(352,156,'湯気になる','')+T(352,226,'','')+T(230,416,'点線は水素結合','s');
 const fig=rings()+`<g data-eye="phys">${steam}${mug}${p}</g><g data-eye="math">${m}</g><g data-eye="chem">${c}</g>`;
 const W={math:'室温との差は、同じ時間がたつごとに、ほぼ同じ割合で減る。差が60℃から30℃になるまでに10分かかるカップなら、次の10分で15℃、その次で7.5℃になる。この減り方が指数関数である。',
  phys:'熱は、温度の高いほうから低いほうへ移る。机へ伝わり、空気の流れに運ばれ、赤外線として出ていき、湯気が持ち去る。出ていく道を一つずつ数えると、ふたをすると冷めにくい理由も分かる。',
  chem:'水の分子は、たがいに水素結合で引き合っている。湯気になるには、それを振り切るエネルギーがいる。25℃の水なら、18gあたり約44kJ。飛び出した分子がそのぶんを持ち去るので、残った水は冷える。'};
 return {now:me,fig,h:'同じ一杯を、三つの目で見る',b:`<p>コーヒーが冷めていく。見る人によって、残すものと捨てるものが違う。</p><div class="eyes">${S.map(([k,t])=>`<button type="button" data-v="${k}" aria-pressed="${k===me}">${t}</button>`).join('')}</div>${S.map(([k])=>`<p data-eye="${k}">${W[k]}</p>`).join('')}<p class="src">数学の目の10分ごとの値は、説明のための例。実際のカップでは、湯面からの蒸発があるぶん、少しずれる。</p>`}}
export function whatHtml(o){return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${o.title}</title><meta name="description" content="${o.desc}"><link rel="canonical" href="${o.canonical}"><meta property="og:type" content="article"><meta property="og:title" content="${o.title}"><meta property="og:description" content="${o.desc}"><meta property="og:url" content="${o.canonical}"><meta property="og:image" content="https://kaitoinoue0921.github.io/ogp.png">
<link rel="icon" href="/favicon.png" type="image/png"><link rel="stylesheet" href="/assets/katex/katex.css"><link rel="stylesheet" href="${o.assets}what.css">${o.head||''}</head>
<body><main><h1 class="vh">${o.title}</h1>
${o.spreads.map((s,i)=>`<section class="sp"${s.now?` data-now="${s.now}"`:''}${i?' hidden':''}><figure class="pl"><svg viewBox="0 0 480 440" role="img" aria-label="${s.h}の図">${s.fig}</svg></figure><div class="tx"><div><h2>${s.h}</h2>${s.b}</div></div></section>`).join('\n')}
</main><footer class="foot"><span class="r"><a class="b" href="/">トップ</a><a class="b" href="${o.home}">${o.homeName}</a></span><span class="pg" id="pg" aria-live="polite">1／${o.spreads.length}</span><span class="r"><button id="prev" type="button">← 前へ</button><button id="next" type="button">次へ →</button></span></footer>
<script src="${o.assets}what.js"></script>${o.foot||''}
</body></html>
`}
