const f1=v=>v.toFixed(1),rng=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;let who=0,off=-70,zt=0,heal=60,why=0,tm=0;
const D=['d1','d2','d3'].map($);D.forEach(e=>e.innerHTML=SP.art());
const put=(i,x,y,s,flip,nod=-8,jaw=9)=>{D[i].style.display='';D[i].setAttribute('transform',`translate(${f1(x)} ${f1(y)}) scale(${flip?-s:s} ${-s})`);SP.pose(D[i],nod,jaw)},off3=()=>D.forEach(e=>e.style.display='none');
// 夕方の川
const YW=()=>-58,sky=()=>{const w=wide(),y=YW(),R=rng(9);let o=`<rect x="-900" y="-460" width="1800" height="${460+y+6}" fill="url(#sk)"/><circle cx="${w?-470:-270}" cy="${y-86}" r="${w?46:38}" fill="#ffe7b0"/>`;
 let d=`M-900 ${y}`;for(let x=-900;x<=900;x+=50)d+=`L${x} ${f1(y-30-20*Math.sin(x*.005+2)-12*Math.sin(x*.019)-R()*6)}`;o+=`<path d="${d}L900 ${y}Z" fill="#8a6a68" opacity=".8"/>`;
 for(let i=0;i<(w?22:14);i++){const x=(w?-690:-400)+R()*(w?1380:800),h=46+R()*74,n=7;let t='';for(let j=0;j<n;j++){const a=(j/(n-1)-.5)*2.7,L=h*.42;t+=`M${f1(x)} ${f1(y-h)}Q${f1(x+Math.sin(a)*L*.7)} ${f1(y-h-Math.cos(a)*L*.7)} ${f1(x+Math.sin(a)*L*1.15)} ${f1(y-h-Math.cos(a)*L*.35+8)}`}o+=`<path d="M${f1(x)} ${y}Q${f1(x+4)} ${f1(y-h*.5)} ${f1(x)} ${f1(y-h)}${t}" fill="none" stroke="#4d4149" stroke-width="${f1(2.4+h*.02)}" stroke-linecap="round"/>`}$('bg').innerHTML=o};
const rip=[...Array(46)].map((_,i)=>{const R=rng(i*17+3);R();return[R(),R(),R()]});
const water=(rings=[])=>{const y=YW(),t=still.matches?1.2:tm,w=wide(),X=w?690:400;let o=`<rect x="-900" y="${y}" width="1800" height="140" fill="url(#wa)" opacity=".93"/><path d="M-900 ${y}H900" stroke="#f3cf9d" stroke-width="2" opacity=".8"/>`;rip.forEach(([a,b,c])=>{const yy=y+8+b*b*96,x=-X+((a+t*.006*(1+c))%1)*2*X;o+=`<path d="M${f1(x)} ${f1(yy)}q${f1(10+18*c)} -3 ${f1(20+36*c)} 0" class="rp" opacity="${(.25+.4*(1-b)).toFixed(2)}"/>`});
 rings.forEach(([x,r])=>{for(let k=0;k<3;k++){const u=(t*.35+k/3)%1;o+=`<ellipse cx="${f1(x)}" cy="${y+10}" rx="${f1(r*(.7+u*.8))}" ry="${f1(7+u*8)}" class="rn" opacity="${(.6*(1-u)).toFixed(2)}"/>`}});$('wt').innerHTML=o};
// あごの骨と、11の傷。x,y は模式図
const P7=[[-130,-22],[-60,-24],[10,-26],[80,-28],[-95,24],[-25,22],[45,20]],P4=[[138,-14],[118,30],[-182,2],[-152,40]],JAW=B.sm([[-224,-50],[-150,-60],[-40,-64],[90,-70],[190,-70],[226,-40],[214,0],[228,36],[190,52],[80,58],[-40,62],[-150,68],[-216,60],[-206,20],[-228,-10]]);
const pit=(x,y,k=1)=>`<ellipse cx="${x}" cy="${y}" rx="${14*k}" ry="${11*k}" class="pr"/><ellipse cx="${x}" cy="${f1(y+1.5)}" rx="${8.5*k}" ry="${6.4*k}" class="pi"/>`;
const jawBone=()=>`<path d="${JAW}" class="jb"/><path d="M-200 -34C-90 -46 60 -54 206 -54" class="jl"/>${P7.map(p=>pit(...p)).join('')}${P4.map(p=>pit(...p,.82)).join('')}`;
const CS=[{n:'大型の肉食恐竜',sh:'ナイフのようにうすい歯',m:P7.map(([x,y])=>[x,y]),bl:1},{n:'ワニに近い動物',sh:'丸い歯だが、頭が小さい',m:P7.map(([x,y])=>[x*.5,y*.6])},{n:'スピノサウルス',sh:'丸い歯',m:P7}];
const lens=(cx,cy,r,k,x,y)=>`<path d="M${f1(x)} ${f1(y)}L${f1(cx)} ${f1(cy)}" class="red"/><circle cx="${f1(x)}" cy="${f1(y)}" r="9" class="red"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#b3261e" stroke-width="2.5"/><g transform="translate(${cx} ${cy}) scale(${k})">${jawBone()}</g>`;
const intro=()=>{const w=wide(),s=w?74:52,x=w?-150:-6,y=YW()+1.2*s,t=still.matches?0:tm,n=-8+2*Math.sin(t*.8),j=9+7*Math.max(0,Math.sin(t*.8-1));put(0,x,y,s,0,n,j);water([[x+.2*s,1.1*s]]);
 const jx=x+5.95*s,jy=y-2.3*s;$('fg').innerHTML=lens(w?500:235,w?-318:-340,w?112:90,w?.44:.35,jx,jy)};
const match=()=>{const c=CS[who],o=off*2.2;if(c.bl)return[0,P7.filter(([x,y])=>c.m.some(m=>Math.abs(m[0]+o-x)<12&&Math.abs(m[1]-y)<14)).length];const n=P7.filter(([x,y])=>c.m.some(m=>Math.hypot(m[0]+o-x,m[1]-y)<13)).length;return[n,n]};
const tooth=(x,y,k,bl,sm)=>`<g transform="translate(${x} ${y}) scale(${k})">${bl?'<path d="M-24 0C-22 40 -8 84 16 112C24 78 26 36 24 0Z" class="th"/><path d="M-23 14C-20 48 -6 84 13 109M24 10C26 44 23 76 17 106" class="sr"/><ellipse cx="96" cy="56" rx="26" ry="9" class="th"/>':`<g transform="scale(${sm?.62:1})"><path d="M-19 0C-18 44 -7 86 5 114C14 84 20 42 19 0Z" class="th"/><path d="M-8 6C-7 44 -2 72 3 96M5 6C6 40 6 66 5 92" class="gr"/></g><circle cx="${sm?70:92}" cy="${sm?36:56}" r="${sm?12:19}" class="th"/>`}</g>`;
const bite=()=>{const w=wide(),k=w?1.75:1.42,cy=w?-190:-215,c=CS[who],o=off*2.2,[n,near]=match();
 const tx=w?-598:-330,ty=w?-262:-434,tk=w?1.15:.8;$('fg').innerHTML=`${tooth(tx,ty,tk,c.bl,who===1)}<text x="${tx}" y="${w?-282:0}" text-anchor="middle">${w?'横':''}</text><text x="${w?tx+(who===1?80:108):-215}" y="${w?-282:-380}" text-anchor="${w?'middle':'start'}">${w?'断面':'← 歯の横と断面'}</text><g transform="translate(0 ${cy}) scale(${k})">${jawBone()}<g transform="translate(${f1(o)} 0)">${c.m.map(([x,y])=>c.bl?`<ellipse cx="${x}" cy="${y}" rx="4.6" ry="19" transform="rotate(14 ${x} ${y})" class="mk"/>`:`<circle cx="${f1(x)}" cy="${f1(y)}" r="${who===1?9:13}" class="mk"/>`).join('')}</g></g><path d="M${w?-385:-318} ${w?-46:-92}h${f1(442*k*5/22)}m0 -7v14m${f1(-442*k*5/22)} -14v14" class="ln"/><text x="${f1((w?-385:-318)+442*k*5/22+14)}" y="${w?-39:-82}">5cm</text><text x="0" y="${w?6:-20}" text-anchor="middle"><tspan class="or">● </tspan><tspan class="nm">${c.n}の歯型</tspan>　${c.sh}</text>`;
 $('ct').textContent=n;const on=Math.abs(off)<7;$('say').textContent=who===0?(near>=6?'位置は合うのに、形が合わない。うすい歯なら、傷は細長くなるはず。':'歯型を動かして、傷に重ねてみよう。'):who===1?(on?'形は合う。でも頭が小さく、歯の間隔がせますぎる。':'歯型を動かして、傷に重ねてみよう。'):n===7?'7か所が、ぴったり重なった。':'歯型を動かして、傷に重ねてみよう。';
 $('say2').textContent=n===7?mine():''};
// 2頭の争い。z=0〜1
const fight=()=>{const w=wide(),s=w?116:76,y=YW()+1.25*s,z=zt,t=still.matches?0:tm,sm3=(a,b)=>ss((z-a)/(b-a)),near=sm3(.05,.42)-sm3(.72,1),cl1=sm3(.42,.52)-sm3(.66,.76),sh=cl1*(still.matches?0:Math.sin(t*9)*.05);
 const tip=6.35*s,gap=lerp(1.75,-.72,near)*s,xl=-gap/2-tip+sh*s,xr=gap/2+tip+sh*s;
 put(0,xr,y+2,s,1,lerp(-6,10,near)+sh*30,lerp(8,27,near)-3*cl1);put(1,xl,y,s,0,lerp(-6,-13,near)-1*cl1-sh*30,lerp(8,34,near)-13*cl1);water([[xl+3*s,1.3*s],[xr-3*s,1.3*s]]);
 let o='';if(cl1>.5)o=`<circle cx="${f1((.4+sh)*s)}" cy="${f1(y-2.3*s)}" r="${f1(.2*s)}" class="red" stroke-width="4"/>`;$('fg').innerHTML=o;
 $('ts').textContent=z<.3?'川に立つ2頭が、顔を向け合う。':z<.45?'口を大きく開けて、近づいていく。':z<.74?'左の丸い歯が、右の下あごにくいこむ。':'傷を負ったほうも、生きのびた。骨は治り、また争った。'};
// 骨の断面。左は生きていたとき、右は死んだあと
const sect=()=>{const w=wide(),u=heal/100,H=ss(u/.95),pw=w?560:372,ph=w?300:240,y0=w?-372:-400,blk=(x,live)=>{const h=live?H:0,dp=lerp(112,64,h),hw=lerp(34,58,h),cx=x+pw/2,top=y0+(w?96:78),R=rng(live?4:4);let o=`<clipPath id="q${live}"><rect x="${x}" y="${y0}" width="${pw}" height="${ph}"/></clipPath><g clip-path="url(#q${live})"><rect x="${x}" y="${y0}" width="${pw}" height="${ph}" fill="${live?'#f3e6e0':'#efece4'}"/>`;
  const rim=live?14*Math.sin(Math.min(1,u*1.25)*Math.PI)*.9+6*h:0,edge=live?lerp(3,34,h):2;
  const pitP=(d,W,e,r)=>`M${x-10} ${top}H${f1(cx-W-e-26)}Q${f1(cx-W-e*.6)} ${f1(top-r)} ${f1(cx-W)} ${f1(top+e*.35)}L${f1(cx-lerp(7,24,h))} ${f1(top+d-6)}Q${f1(cx)} ${f1(top+d+4)} ${f1(cx+lerp(7,24,h))} ${f1(top+d-6)}L${f1(cx+W)} ${f1(top+e*.35)}Q${f1(cx+W+e*.6)} ${f1(top-r)} ${f1(cx+W+e+26)} ${top}H${x+pw+10}`;
  o+=`<path d="${pitP(dp,hw,edge,rim)}V${y0+ph+10}H${x-10}Z" class="cx"/>`;
  for(let i=0;i<70;i++){const a=x+R()*pw,b=top+66+R()*(ph-150),q=Math.abs(a-cx)<hw*(1-(b-top)/dp)+14&&b<top+dp+12;if(!q)o+=`<ellipse cx="${f1(a)}" cy="${f1(b+20)}" rx="${f1(5+R()*9)}" ry="${f1(3+R()*5)}" class="mr"/>`}
  if(live&&u<.42){const k=1-u/.42;o+=`<path d="M${f1(cx-hw+2)} ${f1(top+4)}L${f1(cx-6)} ${f1(top+dp-6)}Q${f1(cx)} ${f1(top+dp+3)} ${f1(cx+6)} ${f1(top+dp-6)}L${f1(cx+hw-2)} ${f1(top+4)}Z" fill="#b3261e" opacity="${(.85*k).toFixed(2)}"/>`}
  if(live&&u>.12){const k=cl((u-.12)/.4);o+=`<path d="${pitP(dp,hw,edge,rim).replace(/^M[^H]+H[-\d.]+/,`M${f1(cx-hw-edge-26)} ${top}`).replace(/H[-\d.]+$/,'')}" fill="none" stroke="#e0912a" stroke-width="${f1(17*k)}" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>`}
  if(!live)o+=`<path d="M${cx-34} ${top+2}l-22 26l4 18M${cx+30} ${top+16}l24 20M${cx-8} ${top+106}l-10 26" class="ck"/>`;
  o+=`</g><rect x="${x}" y="${y0}" width="${pw}" height="${ph}" fill="none" stroke="#121212" stroke-width="1.5"/><text x="${x+16}" y="${y0+(w?32:36)}" class="nm">${live?'生きていたとき':'死んだあとの傷'}</text>`;return o};
 const a=w?-600:-386,b=w?40:14;$('fg').innerHTML=blk(a,1)+blk(b,0)+`<text x="${a}" y="${y0+ph+(w?34:44)}"><tspan class="or">● </tspan>あとからできた骨</text><text x="${b}" y="${y0+ph+(w?34:44)}">ふちはとがったまま</text>`;
 $('ks').textContent=u<.12?'かまれた直後。穴のふちはとがり、血がたまる。':u<.6?'1か月ほど。穴の内がわに、新しい骨ができはじめる。':'何か月もたつと、穴は浅くなり、ふちが丸くなる。'};
const reason=()=>{const w=wide();$$('[data-w]').forEach((e,j)=>e.setAttribute('aria-pressed',j===why));sky();off3();const s=w?66:40,y=YW()+1.2*s,t=still.matches?0:tm,j=10+12*Math.max(0,Math.sin(t*1.1)),X=w?690:400;let o='';
 const h=w?150:84,xl=-h-6.6*s,xr=h+6.6*s;
 if(!why)o=`<path d="M0 ${YW()-150}V${YW()+100}" class="bd"/><text x="0" y="${YW()-170}" text-anchor="middle" class="nm wh">ここから先は、自分の川</text>`;
 else{const q=s*.5;put(0,-3.2*q,YW()+.25*q,q,0,-4,4);o=`<text x="0" y="${f1(YW()-4.6*q)}" text-anchor="middle" class="nm wh">つがいの相手</text>`}
 put(1,xl,y,s,0,2,14+j);put(2,xr,y,s,1,2,12+j);water([[xl+.2*s,s],[xr-.2*s,s]]);
 $('fg').innerHTML=o;$('ws').textContent=why?'繁殖の季節に、つがいの相手をめぐって争った。これも考えられる理由の1つ。':'魚の多い川べりを、自分の縄張りとして守った。これは考えられる理由の1つ。'};
const draw=()=>{$('sv').setAttribute('viewBox',wide()?'-690 -440 1380 490':'-400 -440 800 490');$('bg').innerHTML=$('wt').innerHTML=$('fg').innerHTML='';off3();if(step===0){sky();intro()}if(step===1)bite();if(step===2){sky();fight()}if(step===3)sect();if(step===4)reason()};
let run=0;
start({enter(){why=0;who=choice<0?0:choice;off=-70;draw();
 if(step===1){const s=$('v'),set=x=>{off=+x;s.value=x;bite()};s.oninput=()=>set(+s.value);$$('[data-c]').forEach((b,i)=>b.onclick=()=>{who=i;$$('[data-c]').forEach((e,j)=>e.setAttribute('aria-pressed',j===i));set(-70);glide(s,0,set)});$$('[data-c]').forEach((e,j)=>e.setAttribute('aria-pressed',j===who))}
 if(step===2){$('fb').hidden=choice<0;$('fb').textContent=choice===2?'予想どおり、相手は同じスピノサウルスらしい。':'答えは、同じスピノサウルス。';const s=$('z');run=1;zt=still.matches?.58:0;s.value=zt*100;s.oninput=()=>{run=0;zt=s.value/100;fight()};fight()}
 if(step===3){const s=$('k'),set=x=>{heal=+x;s.value=x;sect()};s.oninput=()=>set(+s.value);$$('[data-v]').forEach(b=>b.onclick=()=>glide(s,+b.dataset.v,set));set(60)}
 if(step===4)$$('[data-w]').forEach((b,i)=>b.onclick=()=>{why=i;reason()})},
 resize:draw,tick(dt){tm+=dt;if(step===0)intro();if(step===2){if(run){zt+=dt/9;if(zt>1.12)zt=0;$('z').value=Math.min(100,zt*100)}const k=zt;zt=Math.min(1,zt);fight();zt=k}if(step===4)reasonT()}});
function reasonT(){const j=10+12*Math.max(0,Math.sin(tm*1.1)),j2=10+12*Math.max(0,Math.sin(tm*1.1-1.4));SP.pose(D[1],2,14+j);SP.pose(D[2],2,12+j2)}
