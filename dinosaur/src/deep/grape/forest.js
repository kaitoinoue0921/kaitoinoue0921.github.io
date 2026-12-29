// 森。g=0 あかるい森〜1 すき間のない森。木は根もとを原点にして、大きさだけを変える
const FO=(()=>{const rg=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296,f=v=>v.toFixed(1);
 const blob=(x,y,r,R)=>{const n=9,p=[];for(let i=0;i<n;i++){const a=i/n*6.283,k=r*(.88+.24*R());p.push([x+Math.cos(a)*k*1.1,y+Math.sin(a)*k*.86])}let d='';for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n];if(!i)d='M'+f(b[0])+' '+f(b[1]);d+=`C${f(b[0]+(c[0]-a[0])/5)} ${f(b[1]+(c[1]-a[1])/5)} ${f(c[0]-(e[0]-b[0])/5)} ${f(c[1]-(e[1]-b[1])/5)} ${f(c[0])} ${f(c[1])}`}return d+'Z'};
 // 1本の木（高さ h）。幹、枝、葉のかたまり
 const tree=(sd,h,w,cls)=>{const R=rg(sd),ln=(R()-.5)*h*.08,ty=-h*.62;let br='',a='',b='';const tip=[];
  for(let i=0;i<5;i++){const t=.50+i*.09,s=i%2?1:-1,x0=ln*t,y0=-h*t*.95,x1=x0+s*h*(.13+.08*R()),y1=y0-h*(.10+.05*R());br+=`M${f(x0)} ${f(y0)}Q${f(x0+s*h*.05)} ${f(y0-h*.02)} ${f(x1)} ${f(y1)}`;tip.push([x1,y1])}
  tip.push([ln,-h*.88],[ln-h*.10,-h*.80],[ln+h*.11,-h*.82]);tip.forEach(([x,y],i)=>{const r=h*(.125+.035*R());a+=blob(x,y,r,R);b+=blob(x-r*.22,y-r*.30,r*.55,R)});
  return`<path d="M${f(-w)} 0Q${f(-w*.55)} ${f(-h*.05)} ${f(-w*.5+ln*.4)} ${f(-h*.4)}L${f(-w*.22+ln)} ${f(-h*.86)}L${f(w*.22+ln)} ${f(-h*.86)}L${f(w*.5+ln*.4)} ${f(-h*.4)}Q${f(w*.55)} ${f(-h*.05)} ${f(w)} 0Z" class="tr${cls}"/><path d="${br}" class="br${cls}" stroke-width="${f(w*.42)}"/><path d="${a}" class="cr${cls}"/><path d="${b}" class="hi${cls}"/>`};
 const fern=(x,h,sd)=>{const R=rg(sd);let d='';for(let k=-3;k<4;k++)d+=`M${f(x)} 0q${f(k*h*.14)} ${f(-h*(.9-Math.abs(k)*.08))} ${f(k*h*.36)} ${f(-h*(.95-Math.abs(k)*.2)+R()*4)}`;return d};
 // [x, 高さ, 幹, 生え始める g, 層]
 const T=[];{const R=rg(11);for(let i=0;i<15;i++)T.push([-690+i*99+R()*30,250+R()*70,7,i%4===1?-1:.05+R()*.55,0]);for(let i=0;i<9;i++)T.push([-650+i*162+R()*40,330+R()*50,11,[2,7].includes(i)?-1:.08+R()*.5,1])}
 const NEAR=[[-250,400,15,-1,2],[300,410,16,-1,2],[-585,400,14,.12,2],[-60,395,13,.22,2],[545,405,14,.16,2],[120,390,12,.38,2],[-420,385,12,.44,2],[425,392,12,.5,2]];
 const all=[...T,...NEAR];
 // つる：幹にそって巻き、上で葉を広げる
 const vine=(x,h,w,sd)=>{const n=8;let d=`M${f(x-w*1.6)} 0`,lv='',gr='';const R=rg(sd);for(let i=0;i<n;i++){const y0=-h*.80*i/n,y1=-h*.80*(i+1)/n,s=i%2?-1:1;d+=`C${f(x-s*w*1.7)} ${f(y0-(y0-y1)*.35)} ${f(x+s*w*1.7)} ${f(y1+(y0-y1)*.35)} ${f(x+s*w*1.1)} ${f(y1)}`;lv+=`<g class="lf" data-t="${(.12+i/n*.8).toFixed(2)}" transform="translate(${f(x+s*w*1.5)} ${f(y1+6)}) rotate(${f(s*20-10)})"><path d="${LEAF}"/></g>`}
  for(let i=0;i<9;i++){const a=i/8*2-1,X=x+a*h*.26,Y=-h*(.86-.10*a*a)-R()*18;lv+=`<g class="lf" data-t="${(.86+R()*.12).toFixed(2)}" transform="translate(${f(X)} ${f(Y)}) rotate(${f(R()*80-40)}) scale(1.25)"><path d="${LEAF}"/></g>`}
  [[-.15,.60],[.17,.58],[-.04,.70],[.27,.70],[-.26,.69]].forEach(([a,b],i)=>gr+=`<g class="gr" data-t="${.88+i*.02}" transform="translate(${f(x+a*h)} ${f(-h*b)})">${grape(i+sd)}</g>`);return`<path d="${d}" class="vn" pathLength="1"/>${lv}${gr}`};
 const LEAF='M0 0C-6 -2 -15 -3 -17 -11C-11 -11 -10 -13 -11 -19C-6 -18 -3 -20 0 -27C3 -20 6 -18 11 -19C10 -13 11 -11 17 -11C15 -3 6 -2 0 0Z';
 const grape=sd=>{const R=rg(sd+3);let o='<path d="M0 -12V0" class="st"/>';[4,5,4,3,2,1].forEach((n,i)=>{for(let k=0;k<n;k++){const x=(k-(n-1)/2)*8.4+R()*1.2,y=i*7.2;o+=`<circle cx="${f(x)}" cy="${f(y)}" r="5" class="gp${Math.floor(R()*3)}"/><circle cx="${f(x-1.5)}" cy="${f(y-1.7)}" r="1" fill="#fff" opacity=".7"/>`}});return o};
 const markup=(vines=[[-250,400,15],[300,410,16]])=>{const L=k=>all.map((t,i)=>t[4]===k?`<g data-tr="${i}">${tree(i*7+5,t[1],t[2],k)}</g>`:'').join('');let fr='';for(let i=0;i<22;i++)fr+=fern(-690+i*66+(i*37%30),16+(i*13%14),i+2);
  return`<rect x="-3000" y="-900" width="6000" height="900" class="sky"/><g id="beam"><path d="M-470 -520L-330 -520L-110 0L-400 0ZM30 -520L150 -520L290 0L70 0ZM440 -520L560 -520L700 0L480 0Z" fill="url(#bm)"/><g fill="url(#pl)"><ellipse cx="-255" cy="0" rx="190" ry="34"/><ellipse cx="180" cy="0" rx="150" ry="34"/><ellipse cx="590" cy="0" rx="150" ry="34"/></g></g>${L(0)}${L(1)}<g id="mid"></g><rect x="-3000" y="-900" width="6000" height="900" id="dim"/>${L(2)}<g id="vines">${vines.map((v,i)=>vine(...v,i+4)).join('')}</g><path d="M-3000 0H3000V200H-3000Z" class="soil"/><path d="${fr}" class="fern" id="ferns"/><path d="M-3000 0H3000" class="gd"/>`};
 let trs=null,vn=null,lfs=null;
 const bind=root=>{trs=[...root.querySelectorAll('[data-tr]')].map(e=>[e,all[+e.dataset.tr]]);vn=[...root.querySelectorAll('.vn')];lfs=[...root.querySelectorAll('.lf,.gr')].map(e=>[e.firstElementChild,+e.dataset.t,e])};
 const set=(g,time=0,vg=g)=>{trs.forEach(([e,t],i)=>{const k=t[3]<0?1:ss((g-t[3])/.42);e.setAttribute('transform',`translate(${f(t[0])} 0) scale(${(k*.999+.001).toFixed(3)}) rotate(${(Math.sin(time*.7+i*1.9)*.35).toFixed(2)})`);e.style.display=k<.01?'none':''});
  const v=cl((vg-.42)/.55);vn.forEach(e=>{e.style.strokeDashoffset=(1-v).toFixed(3);e.style.display=v<.005?'none':''});lfs.forEach(([c,t,e])=>{const k=ss((v-t)/.12);e.style.display=k<.02?'none':'';if(k<1||e.dataset.k!=='1'){e.dataset.k=k>=1?'1':'0';e.style.opacity=k.toFixed(2)}});
  $('dim').style.opacity=(g*.42).toFixed(3);$('beam').style.opacity=(1-g).toFixed(3);$('ferns').style.opacity=(1-g*.55).toFixed(2)};
 return{markup,bind,set,grape,LEAF,tree}})();
