let wipe=50,found=new Set(),dogV=1,era=0,ef=0,tm=0,when=0,gene=0,gf=0;
const f1=v=>v.toFixed(1);
/* 葉と実 */
const leafy=()=>{$('hum').innerHTML=LV.svg};
const clipAt=x=>{$('w1').setAttribute('x',f1(x));$('w1').setAttribute('width',f1(Math.max(0,2000-x)))};
const setWipe=v=>{wipe=v;const W=wide()?690:400,x=lerp(-W,W,v/100);clipAt(x);$('bar').innerHTML=`<path d="M${f1(x)} -440V30" class="wb"/><circle cx="${f1(x)}" cy="-205" r="17" class="wk0"/><path d="M${f1(x-5)} -211l-6 6l6 6M${f1(x+5)} -211l6 6l-6 6" class="wa"/>`};
const labels=(a,b)=>$('cap').innerHTML=[[a,wide()?-680:-392,'start'],[b,wide()?680:392,'end']].filter(q=>q[0]).map(([t,x,k])=>`<g><rect x="${k==='start'?x:x-t.length*21-20}" y="-430" width="${t.length*21+20}" height="36" fill="#fff"/><text x="${k==='start'?x+10:x-10}" y="-405" text-anchor="${k}" class="nm">${t}</text></g>`).join('');
const vis=()=>wide()?LV.B.map((_,i)=>i):LV.M;
const marks=()=>$('mk').innerHTML=vis().map(i=>{const[x,y]=LV.B[i],h=found.has(i);return h?`<circle cx="${x}" cy="${y}" r="38" class="hit"/>`:`<circle cx="${x}" cy="${y}" r="40" class="tap" data-i="${i}" tabindex="0" role="button" aria-label="この辺りをさがす"/>`}).join('');
const game=()=>{const n=vis().length,k=vis().filter(i=>found.has(i)).length;$('sc').textContent=k+' / '+n;marks();$('say').textContent=k===n?'全部見つけた。人の目にもどすと、どれも目立つ赤だった。':dogV?'これが、犬の見え方に近い色。赤い実は、どこにある？':'人の目なら、すぐ見つかる。';
 $$('#mk .tap').forEach(c=>{const go=()=>{found.add(+c.dataset.i);game()};c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
 $$('[data-d]').forEach((b,i)=>b.setAttribute('aria-pressed',i===(dogV?0:1)));clipAt(dogV?-900:900)};
/* 時代と細胞 */
const ERA=[{c:[380,450,505,560],a:'early',k:0,t:'色を感じる細胞は4種類。多くの鳥は、今も4種類もつ。'},{c:[380,560],a:'night',k:1,t:'暗い所では、色を見分ける力があまり役に立たない。4種類のうち2種類がなくなった。'},{c:[429,555],a:'dog2',k:0,t:'犬は、2種類のまま。赤と緑の光を、同じ細胞で受ける。'},{c:[420,530,558],a:'monkey',k:0,t:'昼にくらすサルの仲間で、赤の細胞が2種類に分かれた。人も3種類。'}];
const hue=w=>w<400?'#7a5bb5':w<470?'#3f63c4':w<520?'#3a9a5c':w<545?'#6aa334':'#c9702b';
const curves=e=>{const X=w=>-260+(w-330)*1.62,pts=w=>{let d='';for(let l=330;l<=650;l+=5){const s=l<w?30+w*.02:44,y=Math.exp(-.5*((l-w)/s)**2);d+=(d?'L':'M')+f1(X(l))+' '+f1(-20-y*230)}return d};let o='';
 e.c.forEach(w=>o+=`<path d="${pts(w)}L${f1(X(650))} -20L${f1(X(330))} -20Z" fill="${hue(w)}" fill-opacity=".20"/><path d="${pts(w)}" fill="none" stroke="${hue(w)}" stroke-width="3.5"/>`);
 return o+`<path d="M${f1(X(330))} -20H${f1(X(650))}" class="gd"/><rect x="${f1(X(400))}" y="-14" width="${f1(X(650)-X(400))}" height="12" fill="url(#sp)"/><rect x="${f1(X(330))}" y="-14" width="${f1(X(400)-X(330))}" height="12" fill="#ddd6ea"/><text x="${f1(X(365))}" y="22" text-anchor="middle">紫外線</text><text x="${f1(X(455))}" y="22" text-anchor="middle">青</text><text x="${f1(X(535))}" y="22" text-anchor="middle">緑</text><text x="${f1(X(620))}" y="22" text-anchor="middle">赤</text>`};
const cell=(x,w)=>`<g transform="translate(${x} 0)"><path d="M-15 0C-15 -26 -9 -44 -5 -74Q0 -84 5 -74C9 -44 15 -26 15 0C15 22 9 30 6 44V60H-6V44C-9 30 -15 22 -15 0Z" fill="${hue(w)}"/><circle cy="14" r="7.5" fill="#fff" fill-opacity=".85"/></g>`;
const eraDraw=()=>{const i=era,e=ERA[i],w=wide(),n=e.c.length;$('sk').style.opacity=e.k;$('rx').style.display=e.k?'':'none';$$('#ans>g').forEach((g,j)=>g.style.display=j===i?'':'none');$('cv').innerHTML=`<text x="0" y="-388" text-anchor="middle" class="nm">色を感じる細胞　${n}種類</text><g transform="translate(0 -300)">${e.c.map((c,j)=>cell((j-(n-1)/2)*52,c)).join('')}</g>`+curves(e);$('et').textContent=e.t;$('ground').setAttribute('class',e.k?'gdw':'gd');$('ground').style.display=i===3?'none':'';
 $$('[data-e]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))};
const rexN=()=>{if(step!==2||!ERA[era].k)return;const f=R.frame(1.28,(tm/3.03)%1);for(const k in f.o){const el=rk[k];for(const a in f.o[k])el.setAttribute(a,f.o[k][a])}};
/* 系統の図：-2.5億年〜今 */
const TX=t=>lerp(wide()?-688:-392,wide()?686:392,(t+250)/250);
const TREE=(()=>{const rg=(s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296)(12),N=26,o=[],Y=i=>-395+i*13.6;const sw={3:-65.8,4:-48,8:-30,12:-62,13:-43,14:-43,15:-43,19:-24,22:-12,23:-52};// 昼に出た枝（位置は模式）
 const rec=(a,b,t,pt)=>{const y=(Y(a)+Y(b))/2;o.push({h:1,x0:pt,x1:a===b?0:t,y,id:a===b?a:-1});if(a===b)return;const m=a+Math.max(0,Math.min(b-a-1,Math.floor((b-a)*(.35+.3*rg()))));const t1=a===m?0:lerp(t,-18,.18+.34*rg()),t2=m+1===b?0:lerp(t,-18,.18+.34*rg());o.push({v:1,x:t,y0:(Y(a)+Y(m))/2,y1:(Y(m+1)+Y(b))/2});rec(a,m,t1,t);rec(m+1,b,t2,t)};rec(0,N-1,-185,-240);return{o,sw}})();
const treeDraw=()=>{const t=when;let o=`<rect x="${f1(TX(-250))}" y="-418" width="${f1(TX(-66)-TX(-250))}" height="378" class="dz"/><text x="${f1(TX(-245))}" y="-392" class="nm">恐竜の時代</text>`;
 TREE.o.forEach(b=>{if(b.v){if(b.x<=t)o+=`<path d="M${f1(TX(b.x))} ${f1(b.y0)}V${f1(b.y1)}" class="nt0"/>`;return}const x1=Math.min(b.x1,t);if(x1<=b.x0)return;const s=TREE.sw[b.id];if(s!==undefined&&s>b.x0&&s<x1){o+=`<path d="M${f1(TX(b.x0))} ${f1(b.y)}H${f1(TX(s))}" class="nt0"/><path d="M${f1(TX(s))} ${f1(b.y)}H${f1(TX(x1))}" class="dy"/>`}else{const d=s!==undefined&&s<=b.x0;o+=`<path d="M${f1(TX(b.x0))} ${f1(b.y)}H${f1(TX(x1))}" class="${d?'dy':'nt0'}"/>`}});
 o+=`<path d="M${f1(TX(-66))} -430V-26" class="ir"/><path d="M${f1(TX(-250))} -26H${f1(TX(0))}" class="gd"/>`+[-250,-200,-150,-100,-66,0].map(v=>`<path d="M${f1(TX(v))} -26v8" class="gd"/><text x="${f1(TX(v))}" y="6" text-anchor="${v===0?'end':v===-250?'start':'middle'}">${v===0?'今':v===-66?'6600万':v===-250||v===-200||v===-100||v===-150?({250:'2億5000万年前',200:wide()?'2億':'',150:'1億5000万',100:wide()?'1億':''})[-v]:''}</text>`).join('')+`<path d="M${f1(TX(t))} -436V-20" class="pl"/>`;$('tr').innerHTML=o};
/* 遺伝子のコピー */
const gb=(x,y,k,o=1,lab=1)=>`<g transform="translate(${f1(x)} ${f1(y)})" opacity="${f1(o)}"><path d="M-62 -24H44L64 0L44 24H-62Z" fill="${k==='r'?'#c9702b':k==='g'?'#6aa334':'url(#mix)'}" stroke="#161616" stroke-width="2"/>${lab?`<text y="8" x="-6" text-anchor="middle" class="gt">${k==='r'?'赤':k==='g'?'緑':'まざり'}</text>`:''}</g>`;
const chr=(y,a=1)=>{const W=wide()?400:340;return`<path d="M${-W} ${y}H${W}" class="ch0" opacity="${a}"/>`};
const geneDraw=()=>{const g=gf,s=wide()?1.2:.92,A=ss(cl(g)),B=ss(cl(g-1)),C=ss(cl(g-2));let o='';const k=150;
 if(g<=2.001){o=chr(-220)+gb(-k*.55*A-0,-220,'r')+(A>.01?gb(lerp(-k*.0,k*.62,A),lerp(-300,-220,A),B>.5?'g':'r',Math.min(1,A*2)):'')}
 else{// ずれて組み換え
  const d=lerp(0,k*1.17,C<.5?C*2:1),q=ss(cl(C*2-1));o=chr(-300)+chr(-140);
  if(q<.02){o+=gb(-k*.55-d/2,-300,'r')+gb(k*.62-d/2,-300,'g')+gb(-k*.55+d/2,-140,'r')+gb(k*.62+d/2,-140,'g')+(C>.45?`<path d="M-34 -268L34 -172M34 -268L-34 -172" class="xx"/>`:'')}
  else o+=gb(-k*1.12,-300,'r',1)+gb(0,-300,'m',1)+gb(k*1.12,-300,'g',1)+gb(0,-140,'m',1)+`<g opacity="${f1(q)}"><text x="${(wide()?415:0)}" y="${wide()?-292:-345}" text-anchor="${wide()?'start':'middle'}">3つに増えた</text><text x="${(wide()?415:0)}" y="${wide()?-132:-90}" text-anchor="${wide()?'start':'middle'}">1つに減った</text></g>`}
 $('gn').innerHTML=`<g transform="translate(${wide()?-30:0} ${wide()?50:0}) scale(${s})">${o}</g>`;const i=Math.round(g);$$('[data-g]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('gt').textContent=['もとは、赤の光を受ける細胞の遺伝子が1つ。','コピーされて、同じ遺伝子が2つ並んだ。','片方が少し変わり、緑の光を受けるようになった。2つは今も98%以上同じ。','そっくりなので、受けつぐときにずれて組み合わさることがある。数が変わると、赤と緑の見え方も変わる。'][i]};
let rk={};
const show0=a=>{for(const i of['lv','era','tr','gn'])$(i).style.display=a.includes(i)?'':'none'};
const place=()=>{const w=wide();$('sv').setAttribute('viewBox',w?'-690 -440 1380 490':step===2?'-400 -440 800 960':'-400 -440 800 490');$('cv').setAttribute('transform',w?'translate(400 0)':'translate(0 480)');$('es').setAttribute('transform',w?'':'translate(300 0)');$('ec').setAttribute('width',w?760:800)};
$('rx').innerHTML='<g class="rex" transform="scale(60 -60)">'+R.markup()+'</g>';$('rx').querySelectorAll('[data-k]').forEach(e=>rk[e.dataset.k]=e);leafy();
const geneTo=i=>{gene=i;if(still.matches){gf=i;geneDraw()}};
start({enter(){place();$('cap').innerHTML='';$('bar').innerHTML='';$('mk').innerHTML='';
 if(step===0){show0(['lv']);setWipe(wipe);labels('人の目','犬の目')}
 if(step===1){show0(['lv']);found=new Set();dogV=1;$('say2').textContent=mine();$$('[data-d]').forEach((b,i)=>b.onclick=()=>{dogV=i===0;game()});game()}
 if(step===2){show0(['era']);era=1;$('fb').textContent=['鼻はよい。でも、色が少ない理由は別にあった。','予想どおり。','肉食でないウマやウシも、2種類しかない。'][choice]||'';$('fb').hidden=choice<0;$$('[data-e]').forEach((b,i)=>b.onclick=()=>{era=i;eraDraw();rexN()});eraDraw();rexN()}
 if(step===3){show0(['tr']);const s=$('k'),set=x=>{s.value=x;when=lerp(-240,0,x/100);$('ks').textContent=when<-66.5?'枝は、どれも夜の色。昼に動く種は、まだ推定されない。':when<-52?'絶滅のあと、昼にも動く種が現れはじめる。':when<-33?'サルの仲間が、昼のくらしに移る。5200万〜3300万年前と推定されている。':'昼に動く枝が、あちこちで増えた。';s.setAttribute('aria-valuetext',Math.round(-when*100)+'万年前');treeDraw()};s.oninput=()=>set(+s.value);$$('.tick button').forEach(b=>b.onclick=()=>glide(s,+b.dataset.v,set));set(82)}
 if(step===4){show0(['gn']);gene=3;gf=still.matches?3:0;$$('[data-g]').forEach((b,i)=>b.onclick=()=>geneTo(i));geneDraw()}},
 resize(){place();if(step===0){setWipe(wipe);labels('人の目','犬の目')}if(step===1)game();if(step===2)eraDraw();if(step===3)treeDraw();if(step===4)geneDraw()},
 tick(dt){tm+=dt;if(step===2)rexN();if(step===4&&gf!==gene){gf+=cl(gene-gf,-dt*(gene<gf?4:.8),dt*.8);geneDraw()}}});
{const sv=$('sv');let on=false;const mvv=e=>{if(!on||step!==0)return;const r=sv.getBoundingClientRect();setWipe(cl((e.clientX-r.left)/r.width)*100);const q=$('wv');if(q)q.value=wipe};sv.addEventListener('pointerdown',e=>{if(step!==0)return;on=true;sv.setPointerCapture(e.pointerId);mvv(e)});sv.addEventListener('pointermove',mvv);sv.addEventListener('pointerup',()=>on=false);sv.addEventListener('pointercancel',()=>on=false)}
