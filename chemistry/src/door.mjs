// 扉「化学の地底図」。21章を地層に並べ、坑道でつなぐ。いちばん深い灯りが「化学とは何か」
import fs from 'node:fs';import path from 'node:path';import {n,doorHtml,trio} from '../../tools/sheet/door.mjs';
const LAY=[['化学基礎','地表のすぐ下',['b1a','b2a','b2b','b3a','b3b','b3c']],['理論化学','',['c1a','c1b','c1c','c2a','c2b','c2c','c2d','c2e','c2f']],['無機化学','鉱石の層',['c3a','c3b']],['有機化学','化石の層',['c4a','c4b']],['高分子化合物','',['c4c','c4d']]];
const SHORT={b1a:'物質と三態',b2a:'原子と周期表',b2b:'化学結合',b3a:'物質量',b3b:'酸と塩基',b3c:'酸化と還元',c1a:'気体と固体',c1b:'溶解平衡',c1c:'溶液の性質',c2a:'反応と熱',c2b:'電池',c2c:'電気分解',c2d:'反応速度',c2e:'化学平衡',c2f:'電離平衡',c3a:'典型元素',c3b:'遷移元素',c4a:'脂肪族',c4b:'芳香族',c4c:'合成高分子',c4d:'天然高分子'};
const ALL=LAY.flatMap(l=>l[2]),NO=Object.fromEntries(ALL.map((id,i)=>[id,i+1]));
// 行ごとの [y, [章, x]…]。進む向きは蛇行
const WIDE={cls:'wide',w:1600,h:900,surf:268,fs:21,r:17,rows:[[338,['b1a',330],['b2a',550],['b2b',770],['b3a',980],['b3b',1190],['b3c',1400]],[446,['c1a',1400],['c1b',1160],['c1c',920],['c2a',680],['c2b',440]],[548,['c2c',330],['c2d',610],['c2e',890],['c2f',1170]],[650,['c3a',1290],['c3b',980]],[650,['c4a',640],['c4b',330]],[752,['c4c',330],['c4d',560]]],
 cut:[[392,0],[600,1],[704,2]],core:[800,900,150],pole:[800,812]};
const TALL={cls:'tall',w:390,h:1130,surf:262,fs:12.5,r:10.5,rows:[[312,['b1a',72],['b2a',195],['b2b',318]],[388,['b3a',318],['b3b',195],['b3c',72]],[472,['c1a',72],['c1b',195],['c1c',318]],[548,['c2a',318],['c2b',195],['c2c',72]],[624,['c2d',72],['c2e',195],['c2f',318]],[708,['c3a',300],['c3b',110]],[792,['c4a',110],['c4b',300]],[876,['c4c',300],['c4d',110]]],
 cut:[[432,0],[668,1],[752,2],[836,3]],core:[195,1130,150],pole:[195,1026]};
function plate(O,chs){
  const by=Object.fromEntries(chs.map(c=>[c.id,c])),big=O.cls==='wide',W=O.w,H=O.h,m=big?26:9,P={};let sd=23;const rnd=()=>(sd=sd*48271%2147483647)/2147483647;
  for(const r of O.rows)for(const[id,x]of r.slice(1))P[id]=[x,r[0]+(big?8:3)*Math.sin(x/(big?90:33))];
  const wav=(y,a,ph)=>x=>y+a*Math.sin(x/(big?190:70)+ph)+a*.4*Math.sin(x/(big?71:29)+ph*2),line=(f,s=big?16:8)=>{const p=[];for(let x=-s;x<=W+s;x+=s)p.push(`${n(x)} ${n(f(x))}`);return p.join('L')};
  let o=`<svg class="plate ${O.cls}" viewBox="0 0 ${W} ${H}" role="group" aria-label="化学の地底図"><defs><radialGradient id="k-${O.cls}"><stop offset="0" stop-color="#fff3cf"/><stop offset=".3" stop-color="#ffcf73"/><stop offset=".62" stop-color="#d9662c" stop-opacity=".75"/><stop offset="1" stop-color="#8a3318" stop-opacity="0"/></radialGradient><clipPath id="c-${O.cls}"><rect x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/></clipPath></defs><g clip-path="url(#c-${O.cls})">`;
  // 夜空と地表
  let d='';for(let i=0;i<(big?150:70);i++)d+=`M${n(rnd()*W)} ${n(rnd()*(O.surf-20))}h.01`;o+=`<path class="fs" d="${d}"/>`;
  const S=wav(O.surf,big?9:4,.6);
  const F=[S,...O.cut.map(([y],i)=>wav(y,big?10:5,1.7*i+1))];
  F.forEach((f,i)=>{o+=`<path class="ly l${i}" d="M${line(f)}L${W+20} ${H}L-20 ${H}Z"/>`});
  // 灯り
  const[cx,cy,cr]=O.core;o+=`<ellipse cx="${cx}" cy="${cy}" rx="${cr*(big?3.2:1.9)}" ry="${cr*1.25}" style="fill:url(#k-${O.cls})"/>`;for(let k=1;k<4;k++)o+=`<ellipse class="cg0" cx="${cx}" cy="${cy}" rx="${cr*(big?1.5:.95)+k*(big?62:26)}" ry="${cr*.62+k*(big?22:16)}"/>`;
  // 地層の模様：章と名札のまわりは空ける
  const near=(x,y)=>Object.values(P).some(([a,b])=>Math.abs(x-a)<(big?92:46)&&y>b-(big?32:20)&&y<b+(big?52:32))||Math.hypot((x-cx)/(big?2.2:1.6),y-cy)<cr*1.1||y>H-(big?92:20);
  const layer=y=>{let i=-1;F.forEach((f,k)=>{if(y[1]>f(y[0])+(big?7:4))i=k});return i};let mk=['','','','',''];
  const N=big?1900:900;for(let i=0;i<N;i++){const x=rnd()*W,y=O.surf+rnd()*(H-O.surf);if(near(x,y)||F.some(f=>Math.abs(f(x)-y)<(big?8:5)))continue;const k=layer([x,y]),s=(big?1:.62)*(.7+rnd()*.7);if(k<0)continue;
    if(k===0){if(i%3)mk[0]+=`M${n(x)} ${n(y)}h.01`;else{const a=7*s,b=4*s;mk[0]+=`M${n(x-a)} ${n(y)}a${n(a)} ${n(b)} 0 1 0 ${n(2*a)} 0a${n(a)} ${n(b)} 0 1 0 ${n(-2*a)} 0`}}
    else if(k===1){mk[1]+=i%2?`M${n(x)} ${n(y)}h${n(16*s)}`:`M${n(x)} ${n(y)}h.01`}
    else if(k===2){if(i%3)continue;const r=9*s,q=rnd()*6;const p=Array.from({length:5},(_,j)=>[x+r*(j===0?1.7:1)*Math.cos(q+j*1.256),y+r*(j===0?1.7:1)*Math.sin(q+j*1.256)]);mk[2]+='M'+p.map(v=>n(v[0])+' '+n(v[1])).join('L')+'Z'+`M${n(x)} ${n(y)}L${n(p[0][0])} ${n(p[0][1])}M${n(x)} ${n(y)}L${n(p[2][0])} ${n(p[2][1])}M${n(x)} ${n(y)}L${n(p[3][0])} ${n(p[3][1])}`}
    else{if(i%4===0){const w=11*s;mk[3]+=`M${n(x-w)} ${n(y)}h${n(2*w)}M${n(x-w*.6)} ${n(y+4*s)}h${n(1.2*w)}`}else if(i%23===1){let p='';for(let t=0;t<=26;t++){const r=(1.6+t*.5)*s*1.5,a=t*.48;p+=`${t?'L':'M'}${n(x+r*Math.cos(a))} ${n(y+r*Math.sin(a))}`}mk[4]+=p}}}
  o+=`<g class="pt0">${mk.map((q,i)=>`<path class="m${i}" d="${q}"/>`).join('')}</g>`;
  F.forEach((f,i)=>{o+=`<path class="bd${i?'':' sf'}" d="M${line(f)}"/>`});
  // 地表の木・やぐら・家
  const fx=O.rows[0][1][1]-(big?110:38),u=big?1:.5,g0=x=>S(x);
  const tree=(x,h)=>{const y=g0(x);let p=`M${n(x)} ${n(y)}v${n(-h*u)}`;for(let k=1;k<4;k++){const yy=y-h*u*(.3+k*.2),w=h*u*(.34-k*.07);p+=`M${n(x-w)} ${n(yy+w*.55)}L${n(x)} ${n(yy)}L${n(x+w)} ${n(yy+w*.55)}`}return p};
  let a='';for(const x of big?[640,672,716,1010,1046,1310,1342,1386,1500,1532]:[150,164,250,336,352])a+=tree(x,38+((x*7)%19));
  const ty=g0(fx);a+=`M${n(fx-24*u)} ${n(ty)}L${n(fx-7*u)} ${n(ty-72*u)}h${n(14*u)}L${n(fx+24*u)} ${n(ty)}M${n(fx-19*u)} ${n(ty-22*u)}h${n(38*u)}M${n(fx-13*u)} ${n(ty-46*u)}h${n(26*u)}M${n(fx-19*u)} ${n(ty-22*u)}L${n(fx+13*u)} ${n(ty-46*u)}`;
  o+=`<path class="gd" d="${a}"/><circle class="gd" cx="${n(fx)}" cy="${n(ty-80*u)}" r="${9*u}"/>`;
  // 坑道
  const pts=[[fx,ty],[fx,P.b1a[1]]].concat(ALL.map(id=>P[id])),tun=(p,q)=>{if(Math.abs(p[1]-q[1])<(big?30:14)||p[0]===q[0])return`M${n(p[0])} ${n(p[1])}Q${n((p[0]+q[0])/2)} ${n((p[1]+q[1])/2+(big?6:3))} ${n(q[0])} ${n(q[1])}`;return`M${n(p[0])} ${n(p[1])}C${n(p[0]+(q[0]>=p[0]?1:-1)*(big?40:10))} ${n((p[1]*.4+q[1]*.6))} ${n(q[0])} ${n(p[1]*.55+q[1]*.45)} ${n(q[0])} ${n(q[1])}`};
  o+=`<path class="tn" d="M${n(fx)} ${n(ty+(big?13:7))}V${n(P.b1a[1])}H${n(P.b1a[0])}"/>`;let lad='';for(let y=ty+(big?10:6);y<P.b1a[1]-4;y+=big?10:6)lad+=`M${n(fx-5*u-1)} ${n(y)}h${n(10*u+2)}`;
  const Q=[];for(let i=1;i<ALL.length;i++)Q.push([ALL[i-1],ALL[i],tun(P[ALL[i-1]],P[ALL[i]])]);const last=P.c4d,end=big?[cx-34,O.pole[1]-18]:[cx-22,O.pole[1]-30];const tail=big?`M${n(last[0])} ${n(last[1])}Q${n(last[0]+90)} ${n(last[1]+44)} ${end[0]} ${end[1]}`:`M${n(last[0])} ${n(last[1])}Q${n(last[0]-4)} ${n(last[1]+60)} ${end[0]} ${end[1]}`;
  o+=Q.map(q=>`<path class="tn" d="${q[2]}"/>`).join('')+`<path class="tn" d="${tail}"/><path class="gd" d="${lad}"/><path class="cl" d="M${n(fx)} ${n(ty)}V${n(P.b1a[1])}H${n(P.b1a[0])}" data-a="b1a" data-b="b1a"/>`+Q.map(q=>`<path class="cl" data-a="${q[0]}" data-b="${q[1]}" d="${q[2]}"/>`).join('')+`<path class="cl" data-a="c4d" data-b="c4d" d="${tail}"/></g>`;
  // 地層の名前
  const nm=big?[['化学基礎',O.rows[0][0]+6],['理論化学',446],['無機・有機',656],['高分子',758]]:[['化学基礎',O.surf+22],['理論化学',451],['無機化学',688],['有機化学',771],['高分子',855]];
  o+=nm.map(([s,y])=>`<text class="cn" x="${big?56:W-17}" y="${n(y)}" style="text-anchor:${big?'start':'end'}">${s}</text>`).join('');
  // 灯り＝化学とは何か
  o+=`<a class="pole" href="what/"><circle class="hit" cx="${O.pole[0]}" cy="${O.pole[1]}" r="${big?70:44}"/>${(()=>{const[x,y]=[O.pole[0],O.pole[1]-(big?22:28)],k=big?1:.72;return`<g transform="translate(${x} ${y}) scale(${k})"><path class="lm" d="M-9 -20h18M-12 -14h24l5 26h-34zM-14 12h28v7h-28zM0 -20v-8M-7 -28a7 7 0 0 1 14 0"/><path class="lf" d="M0 8c-7 0-8-7-3-12c1 3 3 2 3-4c5 4 9 16 0 16"/></g>`})()}<text class="pt" x="${O.pole[0]}" y="${O.pole[1]+(big?30:14)}">化学とは何か</text></a>`;
  for(const id of ALL){const[x,y]=P[id],r=O.r;const hx=q=>Array.from({length:6},(_,k)=>{const t=(60*k+30)*Math.PI/180;return n(x+q*Math.cos(t))+' '+n(y+q*Math.sin(t))}).join('L');
    o+=`<a class="st" href="formulas/#${id}" data-ch="${id}" data-n="${by[id].items.length}"><circle class="hit" cx="${n(x)}" cy="${n(y+(big?10:6))}" r="${big?36:24}"/><circle class="gw" cx="${n(x)}" cy="${n(y)}" r="${r*2.1}"/><path class="co" data-r="1" d="M${hx(r)}Z"/><path class="ce" d="M${n(x)} ${n(y)}L${hx(r).split('L')[0]}M${n(x)} ${n(y)}L${hx(r).split('L')[2]}M${n(x)} ${n(y)}L${hx(r).split('L')[4]}"/><text class="lb" x="${n(x)}" y="${n(y+r+O.fs*1.12)}" text-anchor="middle"><tspan class="gk">${NO[id]}</tspan><tspan dx="${big?6:3}">${SHORT[id]}</tspan></text></a>`}
  o+=`<rect class="fr" x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/><rect class="fr b" x="${m-(big?7:4)}" y="${m-(big?7:4)}" width="${W-2*m+(big?14:8)}" height="${H-2*m+(big?14:8)}"/>`;
  const L=['石も、空気も、からだも、','もとは同じ、百あまりの元素。','掘るほどに、つながりが見える。'];
  o+=big?`<text class="ti" x="84" y="140">化学の地底図</text>${L.map((s,i)=>`<text class="ld" x="560" y="${96+28*i}">${s}</text>`).join('')}<g class="lg"><text x="56" y="850">灯りの明るさ＝覚えた割合</text></g><a class="nx" href="formulas/"><text x="1544" y="850" text-anchor="end"><tspan class="nk">はじめの部屋　</tspan><tspan class="nn">物質の分離と三態</tspan><tspan> →</tspan></text></a>`
   :`<text class="ti" x="26" y="72">化学の地底図</text>${L.map((s,i)=>`<text class="ld" x="27" y="${102+21*i}">${s}</text>`).join('')}<a class="nx" href="formulas/"><rect x="26" y="160" width="338" height="42"/><text x="195" y="186" text-anchor="middle"><tspan class="nk">はじめの部屋　</tspan><tspan class="nn">物質の分離と三態</tspan><tspan> →</tspan></text></a>`;
  return o+'</svg>'}
export default function({out,chs,COUNT,root,more}){
  const g=LAY.map(([name,sub,l])=>({name,sub,chs:l.map(id=>chs.find(c=>c.id===id))}));
  const html=doorHtml({more,subject:'chemistry',title:'化学の地底図',sub:'高校化学の21章',desc:'高校化学の21章を、地層と坑道に見立てた入口。どの部屋からでも公式・反応式の一覧と解説へ進めます。覚えた式が増えると、部屋の灯りが明るくなります。',color:'#260f0a',unit:'部屋',what:'化学とは何か',index:'部屋の目録',plates:plate(WIDE,chs)+plate(TALL,chs),groups:g,mark:h=>NO[h.id],
    links:[['化学の図鑑（解説）','/chem-lab/atlas/'],['解き方の型','/chem-lab/patterns/'],['共通テストの問われ方','/chem-lab/patterns/kyotsu.html']],trio:trio(root),
    own:'地底図の絵と文章はこのページのために作ったものです。公式と反応式は書き起こし、反応式は原子の数と電荷のつり合いを確かめています。記録はこの端末の中に残ります。合言葉でつないだときだけ、印を預けてほかの端末とそろえます。<a href="/juken/sync/">印をほかの端末とそろえる</a>',foot:COUNT});
  fs.writeFileSync(path.join(out,'index.html'),html);console.log(`扉 ${(html.length/1024).toFixed(0)}KB ${/NaN|undefined/.test(html)?'NG':''}`)}
