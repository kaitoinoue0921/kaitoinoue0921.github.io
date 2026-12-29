// 巣の図。side=横から、plan=真上から。1m=100
const BD=2.36,OD=3.3,EL=.46,EGGS=30;let hd=.1,sz=1;
const f1=v=>v.toFixed(1),fx3=v=>v.toFixed(3);
const eggE=(x,y,l,a,c='egg')=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(l/2)}" ry="${f1(l*.2)}" transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})" class="${c}"/>`;
// 穴の直径 d(m) のまわりへ、卵30個を内側から並べる
const rings=(d,l)=>{const o=[];let n=EGGS,r=d/2+l*.5;while(n>0){const m=Math.min(n,Math.max(5,Math.floor(2*Math.PI*r/(l*.46))));o.push([r,m]);n-=m;r+=l*.62}return o};
// 真上から見た親。羽を1枚ずつ重ねた形
const fe=(x,y,a,l,b)=>`<path d="M0 ${-b*.45}Q${l*.5} ${-b} ${l*.92} ${f1(-b*.55)}Q${l*1.04} 0 ${l*.92} ${f1(b*.55)}Q${l*.5} ${b} 0 ${b*.45}Z" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"/>`;
const TB=(()=>{let o='';for(let i=0;i<9;i++){const t=i/8*2-1;o+=fe(-128,0,180+t*30,72,9)}for(const k of[-1,1])for(let i=0;i<12;i++){const t=i/11;o+=fe(lerp(34,78,t),k*lerp(30,104,t),k*lerp(128,52,t),lerp(46,58,Math.sin(t*3)),9.5)}
 o+=`<path d="M-140 -7C-110 -13 -80 -18 -58 -30C-36 -45 14 -47 44 -36C60 -58 72 -84 72 -108Q84 -112 90 -100C98 -72 92 -44 84 -24C100 -13 118 -11 136 -11C150 -13 162 -8 176 0C162 8 150 13 136 11C118 11 100 13 84 24C92 44 98 72 90 100Q84 112 72 108C72 84 60 58 44 36C14 47 -36 45 -58 30C-80 18 -110 13 -140 7Z"/>`;return o})();
const topBody=k=>`<g class="topb" transform="scale(${fx3(k*1.02)})">${TB}</g>`;
const plan=(d,l,bad,k)=>{const R=rings(d,l),out=R.at(-1)[0]+l*.5;let e='';for(let i=R.length-1;i>=0;i--){const[r,n]=R[i];for(let j=0;j<n;j++){const a=j/n*360+i*17,q=a*Math.PI/180;e+=eggE(Math.cos(q)*r*100,Math.sin(q)*r*100,l*100,a,bad&&r-l*.5<.95?'egg bad':'egg')}}
 return{out,svg:`<circle r="${f1(out*100+10)}" class="nestg"/>${d>.06?`<circle r="${f1(d*50)}" class="hole"/>`:''}${e}${topBody(k)}`}};
const need=1.9,load=()=>ss(cl((need-hd)/.5));
const crack=(x,y)=>`<path d="M${f1(x-16)} ${f1(y-9)}l9 7l-4 6l12 5l-2 6" class="ck"/>`;
const cross=(d,l,s,bad)=>{const R=rings(d,l);let e='';R.forEach(([r],i)=>{for(const k of[-1,1]){const x=55*s+k*r*100,y=-l*24-(R.length>2?(R.length-1-i)*3:0);e+=eggE(x,y,l*100,k*14,bad&&r<1.1?'egg bad':'egg');if(bad&&r<1.1)e+=crack(x,y)}});if(d<.3)e+=eggE(55*s,-l*24,l*100,0,bad?'egg bad':'egg')+(bad?crack(55*s,-l*24):'');return e};
const place=()=>{const w=wide();$('sv').setAttribute('viewBox',step===3?(w?'-690 -440 1380 490':'-400 -440 800 490'):step===1||step===2?(w?'-440 -440 1380 490':step===1?'-300 -360 760 750':'-300 -360 760 830'):w?'-440 -470 1380 520':'-330 -470 910 520');
 $('plan').setAttribute('transform',w?'translate(715 -205)':'translate(80 225)');$('gl').setAttribute('d',w&&(step===1||step===2)?'M-3000 0H470':'M-3000 0H4000')};
const side=(c,H,s,x=0)=>$('rex').innerHTML=`<g transform="translate(${x} 0) scale(${fx3(100*s)} ${fx3(-100*s)})">${O.art(c,H)}</g>`;
const no=(x,y,n)=>`<g class="no"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y+5.5}">${n}</text></g>`;
const try1=()=>{const L=load(),bad=L>.02;side(1,O.Hc+.20*L,1);$('eg').innerHTML=cross(hd,EL,1,bad);const p=plan(hd,EL,bad,1);$('plan').innerHTML=p.svg+`<text y="${f1(Math.min(p.out*100+44,232))}" text-anchor="middle" class="cp">真上から</text>`;
 $('big').textContent=Math.round(hd*100);$('la').style.width=(L*100)+'%';$('lb').style.width=((1-L)*100)+'%';
 $('say').textContent=L>.95?'卵が体の下にある。2トンの体で、つぶれてしまう。':bad?'まだ、内側の卵に体がのっている。':'体が真ん中の地面にのった。卵は、もうつぶれない。';$('say2').textContent=bad?mine():hd>2.3?'化石で見つかった巣も、大きいものは穴が236cmもある。':'穴をもっと広げて、化石の巣（236cm）と比べてみよう。'};
const KIND=[{n:'小さい種',s:.40,d:.12,l:.155,z:2.7,bar:.5},{n:'中くらいの種',s:.50,d:.20,l:.20,z:2.2,bar:.5},{n:'大きい種',s:1,d:2.36,l:EL,z:1,bar:1}];
let kf=0;const kinds=x=>{kf=x;const i=Math.min(1,Math.floor(x)),t=x-i,a=KIND[i],b=KIND[i+1],m=k=>Math.exp(lerp(Math.log(a[k]),Math.log(b[k]),t)),s=m('s'),d=m('d'),l=m('l'),z=m('z');
 side(1,O.Hc,s);$('eg').innerHTML=cross(d,l,s,false);const p=plan(d,l,false,s),q=KIND[Math.round(x)];
 $('plan').innerHTML=`<g transform="scale(${fx3(z)})" style="--sw:${fx3(1/z)}">${p.svg}</g><path d="M${f1(-q.bar*50*z)} 205h${f1(q.bar*100*z)}m0 -6v12m${f1(-q.bar*100*z)} -12v12" class="sb"/><text y="232" text-anchor="middle" class="cp">${q.bar<1?q.bar*100+'cm':'1m'}</text>`;
 $$('[data-k]').forEach((e,j)=>{e.setAttribute('aria-pressed',j===Math.round(x))});$$('[data-r]').forEach((e,j)=>e.classList.toggle('dim',j!==Math.round(x)))};
// 1辺10cmの箱＝水1リットル＝1kg
const boxes=(n,x,y,u,w)=>{let o='';const N=Math.floor(n),W=Math.min(w,Math.ceil(n));for(let i=0;i<Math.ceil(n);i++){const r=Math.floor(i/W),c=i%W,h=i<N?1:n-N,inr=Math.min(W,Math.ceil(n)-r*W);o+=`<rect x="${f1(x-inr*u/2+c*u+1)}" y="${f1(y-r*u-u*h+1)}" width="${f1(u-2)}" height="${f1(Math.max(1,u*h-2))}" class="box"/>`}return o};
const shell=k=>{const m=41.7*Math.pow(1563/41.7,k),g=197*Math.pow(6594/197,k),per=m/EGGS,l=.155*Math.pow(EL/.155,k),u=300,one=(x,L,n,c)=>eggE(x,-L*u*.2,L*u,0,c)+boxes(n,x,-L*u*.4,30,5);
 $('eg').innerHTML=one(wide()?-300:-250,.155,41.7/EGGS,'egg')+one(wide()?170:130,l,per,k>.55?'egg bad':'egg')+(k>.55?crack((wide()?170:130)+34,-l*u*.2):'');
 $('cap').innerHTML=[[wide()?-300:-250,'小さい種'+(wide()?'の卵':''),'約1.4kg'],[wide()?170:130,k>.98?'大きい種'+(wide()?'の卵':''):k<.02?'同じ大きさ':'大きくした卵','約'+(per<10?per.toFixed(1):Math.round(per))+'kg']].map(a=>`<text x="${a[0]}" y="38" text-anchor="middle"><tspan class="nm">${a[1]}</tspan><tspan>　${wide()?'1個に':''}${a[2]}</tspan></text>`).join('');
 const A=m/41.7,S=Math.pow(g/197,.78);$('n3').textContent=A<1.05?'1倍':(A<10?A.toFixed(1):Math.round(A))+'倍';$('n2').textContent=S<1.05?'1倍':(S<10?S.toFixed(1):Math.round(S))+'倍';$('b3').style.height=f1(A/37.5*100)+'%';$('b2').style.height=f1(S/37.5*100)+'%';
 $('ks').textContent='親の体重 約'+(m<100?Math.round(m):Math.round(m/10)*10)+'kg、卵 約'+(g<1000?Math.round(g/10)*10+'g':(g/1000).toFixed(1)+'kg')};
const cap5=()=>{const w=wide();$('cap').innerHTML=(w?[[30,'オヴィラプトロサウルス類','約1.5〜2トン'],[560,'エピオルニス','絶滅した鳥、約450kg'],[800,'人','']]:[[90,'オヴィラプトロサウルス類','約1.5〜2トン']]).map(a=>`<text x="${a[0]}" y="34" text-anchor="middle"${w?' style="font-size:20px"':''}><tspan class="nm">${a[1]}</tspan>${a[2]?`<tspan dx="12">${a[2]}</tspan>`:''}</text>`).join('')};
start({enter(){place();for(const i of['eg','plan','rex','cap','extra'])$(i).innerHTML='';
 if(step===0){side(0,O.Hs,1,-45);let e='';for(let i=0;i<30;i++){const r=i<12?0:i<21?1:i<27?2:3,c=i-[0,12,21,27][r],n=[12,9,6,3][r];e+=eggE((wide()?560:400)+(c-(n-1)/2)*30,-10-r*17,46,(i*37%50)-25)}$('eg').innerHTML=e;$('cap').innerHTML=wide()?'<text x="800" y="36" text-anchor="middle">人</text><text x="560" y="36" text-anchor="middle">卵 30個</text>':'<text x="400" y="36" text-anchor="middle">卵 30個</text>'}
 if(step===1){const s=$('v'),set=x=>{s.value=x;hd=lerp(.1,BD,x/100);s.setAttribute('aria-valuetext','穴の直径'+Math.round(hd*100)+'センチ');try1()};s.oninput=()=>set(+s.value);$$('.tick button').forEach(b=>b.onclick=()=>glide(s,+b.dataset.v,set));set(0)}
 if(step===2){$('fb').textContent=['立っておおうだけでは、なかった。','予想どおり。','卵に体重をのせず、穴の地面にのせた。'][choice]||'';$('fb').hidden=choice<0;const s={get value(){return kf},isConnected:true};$$('[data-k]').forEach((b,i)=>b.onclick=()=>glide(s,i,kinds));kinds(2)}
 if(step===3){const s=$('k');s.oninput=()=>shell(s.value/100);shell(.55)}
 if(step===4){side(1,O.Hc,1);$('eg').innerHTML=cross(BD,EL,1,false);cap5()}},
 resize(){place();if(step===1)try1();if(step===2)kinds(kf);if(step===3)shell($('k').value/100);if(step===4)cap5()}});
