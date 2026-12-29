// 扉「物理の太陽系儀」。17章を5本の軌道に置く。惑星の並びは place() で名札が重ならない場所を探した
import fs from 'node:fs';import path from 'node:path';import {n,doorHtml,place,trio} from '../../tools/sheet/door.mjs';
const RINGS=[['kinem','proj','force','motion'],['energy','momentum','circ','shm'],['thermo','wave','sound','light'],['elec','circuit','magnet','induct'],['atom']];
const SHORT={kinem:'等加速度運動',proj:'放物運動',force:'力とつりあい',motion:'運動方程式',energy:'仕事とエネルギー',momentum:'運動量と力積',circ:'円運動と万有引力',shm:'単振動',thermo:'熱と気体',wave:'波の性質',sound:'音',light:'光',elec:'電場とコンデンサー',circuit:'直流回路',magnet:'電流と磁場',induct:'電磁誘導と交流',atom:'原子と原子核'};
const NAME=['力学 I','力学 II','熱と波','電磁気','原子'];
const SAT=['wave','magnet','momentum'],MOON=['circ','thermo','force','atom'];
const NO=Object.fromEntries(RINGS.flat().map((id,i)=>[id,i+1]));
const WIDE={cls:'wide',w:1600,h:900,c:[800,486],rx:[262,384,500,612,718],k:.36,fs:21,r:[15,17,19,21,18],avoid:[[70,90,470,190],[690,440,220,118],[1290,815,290,60],[60,815,330,60],[740,585,120,280]],seed:11};
const TALL={cls:'tall',w:390,h:900,c:[195,540],rx:[70,97,124,150,174],k:1.62,fs:12.5,r:[8,8.5,9.5,10.5,9],avoid:[[20,40,300,122],[24,166,342,52],[145,500,100,92]],seed:3};
const el=(cx,cy,rx,ry,c)=>`<ellipse class="${c}" cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}"/>`;
function plate(O,chs){
  const by=Object.fromEntries(chs.map(c=>[c.id,c])),big=O.cls==='wide',[cx,cy]=O.c,W=O.w,H=O.h,m=big?26:9;let sd=17;const rnd=()=>(sd=sd*48271%2147483647)/2147483647;
  const pos=(nd,t)=>[cx+O.rx[nd.ring]*Math.cos(t*Math.PI/180),cy+O.rx[nd.ring]*O.k*Math.sin(t*Math.PI/180)];
  const nodes=RINGS.flatMap((l,ring)=>l.map(id=>({id,ring,r:O.r[ring],g:O.r[ring]*(SAT.includes(id)?1.75:MOON.includes(id)?1.5:1),w:(SHORT[id].length+1.1)*O.fs*1.02})));
  let bst=null;for(let s=O.seed;s<O.seed+6;s++){const q=place({nodes,fs:O.fs,W,H,avoid:O.avoid,pos,seed:s*7919,tries:26000,pad:big?8:3});if(!bst||q.cost<bst.cost)bst=q}const S=bst.S;if(bst.cost>1)console.log('名札の重なり',O.cls,bst.cost.toFixed(0));
  const P=Object.fromEntries(nodes.map((nd,i)=>[nd.id,{...S[i],...nd}]));
  let o=`<svg class="plate ${O.cls}" viewBox="0 0 ${W} ${H}" role="group" aria-label="物理の太陽系儀" data-c="${cx},${cy},${O.k}">`;
  let d='';for(let i=0;i<(big?260:120);i++)d+=`M${n(rnd()*W)} ${n(rnd()*H)}h.01`;o+=`<path class="fs" d="${d}"/>`;
  // 目盛りの環
  const R0=O.rx[4]+(big?38:12),R1=R0+(big?13:5);let tk='';for(let i=0;i<360;i+=big?2:4){const a=i*Math.PI/180,q=i%30?(i%10?.45:.75):1,R=R0+(R1-R0)*q;tk+=`M${n(cx+R0*Math.cos(a))} ${n(cy+R0*O.k*Math.sin(a))}L${n(cx+R*Math.cos(a))} ${n(cy+R*O.k*Math.sin(a))}`}
  o+=el(cx,cy,R0,R0*O.k,'or')+el(cx,cy,R1,R1*O.k,'or b')+`<path class="tk" d="${tk}"/>`;
  if(big){ // 台と歯車
    const gear=(x,y,r,N,k=.3)=>{let p='';for(let i=0;i<N*4;i++){const a=i*Math.PI/2/N,R=i%4<2?r:r*.9;p+=`${i?'L':'M'}${n(x+R*Math.cos(a))} ${n(y+R*k*Math.sin(a))}`}let sp='';for(let i=0;i<6;i++){const a=i*Math.PI/3+.3;sp+=`M${n(x+r*.16*Math.cos(a))} ${n(y+r*.16*k*Math.sin(a))}L${n(x+r*.7*Math.cos(a))} ${n(y+r*.7*k*Math.sin(a))}`}return `<path d="${p}Z"/><path d="${p}Z" transform="translate(0 7)"/><path d="${sp}"/>`+el(x,y,r*.72,r*.72*k,'')+el(x,y,r*.16,r*.16*k,'')};
    o+=`<g class="art">${gear(800,778,96,32)}${gear(958,800,58,20)}${gear(664,803,44,15)}<path d="M790 512V772M810 512V772M786 700h28M783 640h34M790 786V832M810 786V832M720 850q0-16 70-18h20q70 2 70 18M700 850h200v14h-200zM958 806v26M664 808v24"/>${[0,1,2].map(i=>el(800,600+i*34,16+i*3,5+i,'')).join('')}</g>`}
  else o+=`<g class="art"><path d="M189 566V${H-m}M201 566V${H-m}"/></g>`;
  RINGS.forEach((l,i)=>{o+=el(cx,cy,O.rx[i],O.rx[i]*O.k,'orb')});
  // 腕
  for(const id in P)o+=`<path class="arm" d="M${cx} ${cy}L${n(P[id].p[0])} ${n(P[id].p[1])}"/>`;
  // 章の順につなぐ線（同じ軌道の弧）
  RINGS.forEach((l,i)=>{for(let k=1;k<l.length;k++){const a=P[l[k-1]].t,b=P[l[k]].t;let q=((b-a)%360+360)%360;if(q>180)q-=360;const pts=Array.from({length:25},(_,j)=>pos({ring:i},a+q*j/24));o+=`<path class="cl" data-a="${l[k-1]}" data-b="${l[k]}" d="M${pts.map(p=>n(p[0])+' '+n(p[1])).join('L')}"/>`}});
  // 小さな玉（ケプラーの第3法則の速さで回す：theme の orrery.js）
  RINGS.forEach((l,i)=>{const[x,y]=pos({ring:i},40+i*77);o+=`<circle class="bead" data-rx="${O.rx[i]}" data-t0="${40+i*77}" cx="${n(x)}" cy="${n(y)}" r="${big?3.4:2.2}"/>`});
  o+=`<a class="pole" href="what/"><circle class="hit" cx="${cx}" cy="${cy}" r="${big?64:36}"/>${Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,r0=big?34:21,r1=r0+(i%2?(big?8:5):(big?17:10));return`<path class="ray" d="M${n(cx+r0*Math.cos(a))} ${n(cy+r0*Math.sin(a))}L${n(cx+r1*Math.cos(a))} ${n(cy+r1*Math.sin(a))}"/>`}).join('')}<circle class="pg" cx="${cx}" cy="${cy}" r="${big?27:17}"/><text class="pt" x="${cx}" y="${cy+(big?80:47)}">物理とは何か</text></a>`;
  for(const id in P){const q=P[id],[x,y]=q.p,r=q.r,g=(q.s==='l'||q.s==='r'?q.g:r)+O.fs*.35,T={r:[x+g,y+O.fs*.36,'start'],l:[x-g,y+O.fs*.36,'end'],u:[x,y-g-O.fs*.22,'middle'],d:[x,y+g+O.fs*.98,'middle']}[q.s];
    // 惑星：濃淡の線を少しずつ変える
    const v=NO[id],tilt=(v*37)%60-30;let e='';for(const f of [[-.5,0,.45],[-.2,.35],[0,.55],[-.6,-.3,.1,.5]][v%4]){const w=r*Math.sqrt(1-f*f);e+=`M${n(-w)} ${n(r*f)}Q0 ${n(r*f+r*.28)} ${n(w)} ${n(r*f)}`}
    const ring=SAT.includes(id)?`<ellipse class="sr" cx="0" cy="0" rx="${n(r*1.75)}" ry="${n(r*.42)}"/>`:'',moon=MOON.includes(id)?`<circle class="mo" cx="${n(r*1.45)}" cy="${n(-r*.75)}" r="${n(r*.2)}"/>`:'';
    o+=`<a class="st" href="formulas/#${id}" data-ch="${id}" data-n="${by[id].items.length}"><circle class="hit" cx="${n(x)}" cy="${n(y)}" r="${big?34:21}"/><circle class="co" data-r="1" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/><g class="en" transform="translate(${n(x)} ${n(y)}) rotate(${tilt})"><path d="${e}"/>${ring}${moon}</g><text class="lb" x="${n(T[0])}" y="${n(T[1])}" text-anchor="${T[2]}"><tspan class="gk">${v}</tspan><tspan dx="${big?7:4}">${SHORT[id]}</tspan></text></a>`}
  o+=`<rect class="fr" x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/><rect class="fr b" x="${m-(big?7:4)}" y="${m-(big?7:4)}" width="${W-2*m+(big?14:8)}" height="${H-2*m+(big?14:8)}"/>`;
  const L=['落ちるりんごと、めぐる月。','べつべつに見えた動きが、','一つの式で結ばれた。'];
  o+=big?`<text class="ti" x="84" y="150">物理の太陽系儀</text>${L.map((s,i)=>`<text class="ld" x="86" y="${196+30*i}">${s}</text>`).join('')}<g class="lg"><text x="86" y="846">惑星の色＝覚えた割合</text></g><a class="nx" href="formulas/"><text x="1516" y="846" text-anchor="end"><tspan class="nk">はじめの惑星　</tspan><tspan class="nn">等加速度直線運動・落体</tspan><tspan> →</tspan></text></a>`
   :`<text class="ti" x="26" y="76">物理の太陽系儀</text>${L.map((s,i)=>`<text class="ld" x="27" y="${110+21*i}">${s}</text>`).join('')}<a class="nx" href="formulas/"><rect x="26" y="172" width="338" height="42"/><text x="195" y="198" text-anchor="middle"><tspan class="nk">はじめの惑星　</tspan><tspan class="nn">等加速度直線運動・落体</tspan><tspan> →</tspan></text></a>`;
  return o+'</svg>'}
export default function({out,chs,COUNT,root,more}){
  const g=[['力学','内側の2つの軌道',[...RINGS[0],...RINGS[1]]],['熱','',['thermo']],['波','',['wave','sound','light']],['電磁気','',RINGS[3]],['原子','',RINGS[4]]].map(([name,sub,l])=>({name,sub,chs:l.map(id=>chs.find(c=>c.id===id))}));
  const html=doorHtml({more,subject:'physics',title:'物理の太陽系儀',sub:'高校物理の17章',desc:'高校物理の17章を、太陽のまわりを回る惑星に見立てた入口。どの惑星からでも公式一覧と図つきの章へ進めます。覚えた式が増えると惑星が明るくなります。',color:'#0a2f29',unit:'惑星',what:'物理とは何か',index:'惑星の目録',plates:plate(WIDE,chs)+plate(TALL,chs),groups:g,mark:h=>NO[h.id],
    links:[['図と問題の見開き','/physics-lab/'],['解き方の型','/works/physics-patterns/'],['例題つきノート','/works/physics-notes/']],trio:trio(root),
    own:'小さな玉は、外側ほど遅く回ります。周期の2乗が半径の3乗に比例する、ケプラーの第3法則のとおりの速さです。惑星の絵と文章はこのページのために作ったもので、公式は書き起こして検算しています。記録はこの端末の中に残ります。合言葉でつないだときだけ、印を預けてほかの端末とそろえます。<a href="/juken/sync/">印をほかの端末とそろえる</a>',foot:'<script src="orrery.js"></script>'+COUNT});
  fs.writeFileSync(path.join(out,'index.html'),html);console.log(`扉 ${(html.length/1024).toFixed(0)}KB`)}
