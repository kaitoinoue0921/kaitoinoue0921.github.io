import {smooth,path,T,num,rng,bone,r} from './kit.mjs';
import {rex,person,ovi,trike,shrew,dog,fish} from './animals.mjs';
const S=(h,inner,label,cls='')=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${label}" class="fig ${cls}">${inner}</svg>`;
const L=(x1,y1,x2,y2,c='ln')=>`<path d="M${x1} ${y1}L${x2} ${y2}" class="${c}"/>`;
const grd=(y,a=0,b=480)=>L(a,y,b,y,'gr');
const ar=(x1,y1,x2,y2,c='ln')=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<path d="M${x1} ${y1}L${x2} ${y2}M${r(x2-h*Math.cos(a-.5))} ${r(y2-h*Math.sin(a-.5))}L${x2} ${y2}L${r(x2-h*Math.cos(a+.5))} ${r(y2-h*Math.sin(a+.5))}" class="${c}"/>`};

/* ---- 果物と葉 ---- */
const leaf=(x,y,s,a,c='leaf')=>`<g transform="translate(${r(x)} ${r(y)}) rotate(${r(a)}) scale(${s})"><path d="M0 0C6 -9 20 -10 30 0C20 10 6 9 0 0Z" class="${c}"/><path d="M2 0L25 0" class="vein"/></g>`;
export function grapes(x,y,s,seed=3){const R=rng(seed);let o=`<path d="M${x} ${y-1.4*s}L${x} ${y-4.1*s}" class="twig"/>`;
  [5,5,4,3,2,1].forEach((n,i)=>{for(let k=0;k<n;k++){const cx=x+(k-(n-1)/2)*1.72*s+(R()-.5)*.25*s,cy=y+i*1.45*s;o+=`<circle cx="${r(cx)}" cy="${r(cy)}" r="${r(s*1.02)}" class="g${Math.floor(R()*3)}"/><circle cx="${r(cx-.32*s)}" cy="${r(cy-.36*s)}" r="${r(.2*s)}" class="shine"/>`}});return o}
export function apple(x,y,s,c='apple'){const m=p=>p.map(q=>[x+q[0]*s,y+q[1]*s]);
  return path(smooth(m([[0,-.72],[.55,-.98],[1.02,-.55],[1.02,.2],[.6,.95],[.2,1.02],[0,.94],[-.2,1.02],[-.6,.95],[-1.02,.2],[-1.02,-.55],[-.55,-.98]])),`class="${c}"`)+`<path d="M${r(x)} ${r(y-.7*s)}q${r(.08*s)} ${r(-.5*s)} ${r(.3*s)} ${r(-.65*s)}" class="twig"/>`+`<ellipse cx="${r(x-.5*s)}" cy="${r(y-.35*s)}" rx="${r(.14*s)}" ry="${r(.24*s)}" class="shine"/>`}
const banana=(x,y,s)=>{const m=p=>p.map(q=>[x+q[0]*s,y+q[1]*s,q[2]]);let o='';for(const a of[-22,0,22])o+=`<g transform="rotate(${a} ${x} ${r(y-1.2*s)})">`+path(smooth(m([[-.18,-1.25],[.18,-1.25],[.5,-.4],[.45,.5],[.05,1.3],[-.18,1.35],[-.1,.5],[-.12,-.4]])),'class="ban"')+`</g>`;return o+`<rect x="${r(x-.28*s)}" y="${r(y-1.5*s)}" width="${r(.56*s)}" height="${r(.4*s)}" class="twigf"/>`};

/* ---- 1 走る ---- */
const jeep=(x,y,s)=>{const m=p=>p.map(q=>[x+q[0]*s,y-q[1]*s,q[2]]);return `<g class="ink">`+path(smooth(m([[-2.1,.45,1],[-2.1,1.05],[-1.9,1.15],[-1.3,1.2],[-.95,1.75],[.5,1.78],[1.05,1.2],[1.9,1.05],[2.1,.85],[2.12,.45,1]])))+path(smooth(m([[-1.0,1.22,1],[-.75,1.6,1],[-.2,1.62,1],[-.2,1.22,1]])),'class="eye"')+path(smooth(m([[-.02,1.22,1],[-.02,1.62,1],[.42,1.62,1],[.78,1.22,1]])),'class="eye"')+[-1.25,1.25].map(k=>`<circle cx="${x+k*s}" cy="${y-.4*s}" r="${.42*s}" class="wheel"/><circle cx="${x+k*s}" cy="${y-.4*s}" r="${.14*s}" class="eye"/>`).join('')+'</g>'};
export const q1=S(300,rex(31,218,232,{pose:'run'})+jeep(431,231,20)+grd(233)+[0,1,2].map(i=>L(8+i*5,150+i*22,40+i*5,150+i*22,'speed')).join('')+T(240,275,'絵は大きさの比をそろえた想像図（全長 約12m）','note','text-anchor="middle"'),'車を追って走るティラノサウルスの想像図');
const gauge=(x,run)=>{const y0=246,h=run?178:82;return `<rect x="${x}" y="${y0-h}" width="38" height="${h}" class="${run?'bad':'okb'}"/>`};
export const a1=S(372,
  `<g class="pose walk">${rex(26,180,196,{pose:'walk',bones:true})}</g><g class="pose run">${rex(26,180,196,{pose:'run',bones:true})}</g>`+grd(197,0,330)+
  `<g class="pose walk">${T(20,232,'いつも、どちらかの足が地面にある','cap')}</g><g class="pose run">${T(20,232,'体が浮き、着地のたびに力がかかる','cap')}</g>`+
  L(222,178,248,178)+num(262,178,'3')+T(20,262,'③ 色のついた骨は、足の甲の骨','note')+`<g class="pose walk">${num(16,20,'1')+T(40,26,'歩く','cap b')}</g><g class="pose run">${num(16,20,'2')+T(40,26,'走る','cap b')}</g>`+
  `<g class="pose walk">${gauge(356,0)}</g><g class="pose run">${gauge(356,1)}</g>`+L(346,246,476,246)+L(346,96,476,96,'dash')+T(402,68,'こわれる','lim')+T(402,88,'目安','lim')+T(411,272,'骨にかかる力','cap','text-anchor="middle"')+
  // 正方形で3乗と2乗
  L(0,292,480,292,'gr')+T(0,322,'背が2倍になると','cap')+T(180,322,'重さ','cap')+Array.from({length:8},(_,i)=>`<rect x="${222+i*15}" y="308" width="12" height="16" class="inkf"/>`).join('')+T(350,322,'8倍','cap b')+T(180,354,'骨の強さ','cap')+Array.from({length:4},(_,i)=>`<rect x="${262+i*15}" y="340" width="12" height="16" class="hot"/>`).join('')+T(350,354,'4倍','cap b'),
  'ティラノサウルスの脚の骨にかかる力。歩くと目安より小さく、走ると目安を超える');

/* ---- 2 卵 ---- */
const egg=(x,y,l,a,c='egg')=>`<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(l/2)}" ry="${r(l*.21)}" transform="rotate(${r(a)} ${r(x)} ${r(y)})" class="${c}"/>`;
export const q2=S(300,ovi(39,208,246)+person(438,246,66)+grd(247)+[0,1,2,3,4].map(i=>egg(60+i*24,241-(i%2)*7,25,i%2?8:-8)).join('')+T(240,284,'体重2トンの種と、身長1.7mの人（想像図）','note','text-anchor="middle"'),'体重2トンほどのオヴィラプトロサウルス類と人の大きさ');
export const a2=S(430,`<g id="nest"></g>`+T(4,18,'真上から','note')+
  L(0,340,480,340,'gr')+T(4,362,'横から','note')+`<g id="side"></g>`,'卵を輪に並べ、真ん中に座る恐竜を真上から見た図と、横から見た断面');

/* ---- 3 ブドウ ---- */
export const q3=S(300,`<g>${leaf(80,54,1.6,205)}${leaf(80,54,1.7,-15)}${grapes(80,108,15)}</g>`+leaf(246,86,1.5,-28)+apple(240,150,50)+banana(396,152,56)+[['ブドウ',80],['リンゴ',240],['バナナ',396]].map(a=>T(a[1],262,a[0],'cap b','text-anchor="middle"')).join(''),'ブドウ、リンゴ、バナナ');
const trunk=(x,y,h,w,lean=0)=>`<path d="M${x-w} ${y}Q${x-w*.6+lean*.3} ${y-h*.5} ${x-w*.5+lean} ${y-h}L${x+w*.5+lean} ${y-h}Q${x+w*.6+lean*.3} ${y-h*.5} ${x+w} ${y}Z" class="trunk"/>`;
const crown=(x,y,R,sd,c='leafd')=>{const q=rng(sd);let pts=[];for(let i=0;i<12;i++){const a=i/12*6.283,k=R*(.86+.28*q());pts.push([x+Math.cos(a)*k*1.12,y+Math.sin(a)*k*.8])}return path(smooth(pts),`class="${c}"`)};
const vine=(x,y,h,w)=>{let d=`M${x-w} ${y}`;const n=6;for(let i=0;i<n;i++){const y1=y-h*(i+1)/n,s=i%2?-1:1;d+=`Q${x+s*w*1.7} ${r((y-h*i/n+y1)/2)} ${x+s*w*.4*-1} ${r(y1)}`}let o=`<path d="${d}" class="vine"/>`;for(let i=0;i<n;i++)o+=leaf(x+(i%2?-1:1)*w*1.1,y-h*(i+.5)/n,.62,i%2?200:-20,'leaf');return o};
export const a3=S(420,
  T(6,20,'恐竜がいたころ','cap b')+T(254,20,'恐竜が消えたあと','cap b')+
  `<svg x="0" y="32" width="226" height="250" viewBox="0 0 226 250"><rect width="226" height="250" class="skyA"/><path d="M96 0L176 0L212 226L34 226Z" class="beam"/>`+
  trunk(24,226,150,8)+crown(24,62,34,4)+trunk(212,226,150,6,2)+crown(208,62,28,9)+`<rect y="226" width="226" height="24" class="soilA"/>`+
  `<g transform="rotate(30 146 226)">${trunk(146,226,92,7)}${crown(146,122,24,6)}</g>`+trike(18.5,70,227)+leaf(30,226,.5,-80)+leaf(118,226,.4,-100)+`</svg>`+
  `<svg x="254" y="32" width="226" height="250" viewBox="0 0 226 250"><rect width="226" height="250" class="skyB"/>`+
  [[14,8],[62,7],[112,9],[160,7],[210,8]].map(([x,w],i)=>trunk(x,226,190,w)).join('')+`<rect y="226" width="226" height="24" class="soilB"/>`+
  [[6,40],[48,26],[92,40],[132,24],[176,40],[216,28],[28,64],[72,66],[150,66],[196,68]].map(([x,y],i)=>crown(x,y,32,i+11,i>5?'leafm':'leafd')).join('')+
  vine(112,226,150,9)+vine(210,226,140,8)+grapes(84,126,5.2,5)+grapes(186,118,4.6,8)+grapes(140,166,4.4,2)+shrew(4.6,52,227,1,'ink')+`</svg>`+
  num(200,244,'1')+num(272,300-20,'2')+num(424,150,'3')+
  // 年表
  L(6,360,474,360,'ln')+[[66,'絶滅',''],[66,'',''],[60,'','']].map(()=>'').join('')+
  `<path d="M96 344L96 376" class="hotln"/>`+T(96,332,'恐竜の絶滅 6600万年前','cap','text-anchor="middle"')+
  `<circle cx="104" cy="360" r="7" class="seed"/><circle cx="352" cy="360" r="7" class="seed"/>`+T(104,396,'インドの種','cap','text-anchor="middle"')+T(104,415,'約6600万年前','note','text-anchor="middle"')+T(352,396,'コロンビアの種','cap','text-anchor="middle"')+T(352,415,'約6000万年前','note','text-anchor="middle"'),
  '恐竜がいたころは木が倒されて明るい森、消えたあとは木が密に茂り、つるのブドウが幹を登る');

/* ---- 4 色 ---- */
{var R4=rng(21),lv='';for(let i=0;i<74;i++){const x=10+R4()*460,y=14+R4()*232;lv+=leaf(x,y,1.25+R4()*.7,R4()*360,['leaf','leafd','leafm'][i%3])}}
export const q4=S(300,`<svg x="0" y="0" width="480" height="262" viewBox="0 0 480 262" class="eyes"><rect width="480" height="262" class="bgleaf"/>${lv}${[[92,86,25],[212,176,28],[322,72,24],[410,170,26],[60,204,22]].map(a=>apple(a[0],a[1],a[2])).join('')}</svg>`+T(240,288,'犬の見え方は、2種類の細胞で見たときのおおよその色','note','text-anchor="middle"'),'葉の間に赤い実がなる木。人の見え方と犬の見え方を切り替えられる');
const cone=(x,y,c,on=1)=>`<circle cx="${x}" cy="${y}" r="13" class="${on?'c'+c:'coff'}"/>`+(on?'':`<path d="M${x-7} ${y-7}L${x+7} ${y+7}M${x+7} ${y-7}L${x-7} ${y+7}" class="x"/>`);
const bird=(x,y,s)=>{const m=p=>p.map(q=>[x+q[0]*s,y-q[1]*s,q[2]]);return `<g class="ink">`+path(smooth(m([[4.2,3.5,1],[3.5,3.9],[3.0,4.1],[2.45,3.75],[2.1,3.1],[1,2.8],[-.6,2.2],[-2.6,1.5,1],[-2.5,1.15,1],[-.6,1.25],[.6,.95],[1.8,1.2],[2.6,2.1],[3.0,3.0],[3.5,3.4]])))+`<path d="M${x+.6*s} ${y-s}L${x+.6*s} ${y}M${x+1.3*s} ${y-1.05*s}L${x+1.3*s} ${y}" stroke="#1a1a1a" stroke-width="2"/><circle cx="${x+3*s}" cy="${y-3.65*s}" r="${.14*s}" class="eye"/></g>`};
export const a4=S(420,
  // 上：もと
  num(16,24,'1')+T(40,30,'遠い祖先：色を感じる細胞は4種類','cap')+[1,2,3,4].map((c,i)=>cone(56+i*36,62,c)).join('')+bird(300,78,9)+T(352,68,'多くの鳥は今も4','note')+
  ar(110,84,110,104)+
  `<rect x="0" y="110" width="480" height="138" class="night"/><circle cx="440" cy="138" r="13" class="moon"/>`+[[30,132],[210,126],[260,150],[390,128],[402,152]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="1.6" class="star"/>`).join('')+
  num(16,130,'2')+T(40,136,'恐竜の時代：小さな祖先は夜に動く','capw')+[1,2,3,4].map((c,i)=>cone(56+i*36,174,c,c===1||c===4)).join('')+T(40,218,'明るさを優先し、2種類に減る','notew')+
  `<g class="ghost">${rex(13,372,240)}</g>`+shrew(7,300,240,-1,'white')+
  ar(80,250,80,286)+ar(290,250,290,286)+T(100,274,'昼に出たあと','note')+
  dog(12.5,62,382)+cone(50,306,1)+cone(86,306,4)+T(74,408,'犬は2種類のまま','cap','text-anchor="middle"')+
  num(236,306,'3')+cone(280,306,1)+cone(316,306,4)+cone(378,306,3)+ar(331,306,361,306,'hotar')+T(347,294,'コピー','lim2','text-anchor="middle"')+person(318,384,56)+T(333,356,'サルの仲間と人は','cap')+T(333,378,'1つ増えて3種類','cap'),
  '色を感じる細胞は、祖先の4種類から、恐竜の時代の夜に2種類へ減り、サルの仲間と人で3種類に戻った');

/* ---- 5 春 ---- */
export const q5=S(300,`<rect width="480" height="262" class="night"/>`+Array.from({length:26},((R)=>(_,i)=>`<circle cx="${r(R()*480)}" cy="${r(R()*170)}" r="${r(.8+R())}" class="star"/>`)(rng(5))).join('')+
  `<path d="M470 6L238 118L262 146Z" class="tail1"/><path d="M430 34L243 124L257 140Z" class="tail2"/><circle cx="246" cy="134" r="15" class="fire"/><circle cx="246" cy="134" r="8" class="fire2"/>`+
  `<path d="M0 236Q120 212 250 230T480 222L480 262L0 262Z" class="hill"/><g class="ghost2">${rex(9.5,96,230)}${rex(6,380,227,{flip:-1})}</g>`+T(240,288,'約6600万年前、メキシコのユカタン半島に落ちた（想像図）','note','text-anchor="middle"'),'夜空を落ちる隕石と、それを見る恐竜の想像図');
const ring=()=>{let o='';const w=[66,58,50,44];let x=8;w.forEach(k=>{o+=`<rect x="${x}" y="268" width="${k}" height="62" class="zone"/>`+[.3,.55,.8].map(q=>L(r(x+k*q),274,r(x+k*q),324,'cell')).join('')+`<rect x="${x+k}" y="263" width="7" height="72" class="lag"/>`;o+=T(x+k/2,354,'夏','note','text-anchor="middle"')+T(x+k+3.5,354,'冬','note b','text-anchor="middle"');x+=k+7});
  o+=`<rect x="${x}" y="268" width="17" height="62" class="zone last"/>`;return[o,x]};
const [rg,rx]=ring();
export const a5=S(420,
  fish(38,196,60)+`<circle cx="232" cy="72" r="17" class="lens"/><path d="M240 87L270 112" class="lnn"/><circle cx="314" cy="152" r="58" class="lensb"/>`+
  Array.from({length:7},(_,i)=>`<path d="M${268+i*14} ${r(110+Math.abs(3-i)*5)}Q${278+i*14} 152 ${268+i*14} ${r(196-Math.abs(3-i)*5)}" class="gill"/>`).join('')+[[290,134],[314,160],[330,128],[300,180],[344,154]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="6.5" class="bead"/><circle cx="${a[0]-2}" cy="${a[1]-2}" r="1.8" class="shine"/>`).join('')+
  num(396,120,'1')+T(382,158,'えらに','cap')+T(382,181,'ガラスの粒','cap')+
  `<g transform="translate(78 168)">${[56,48,39,28,15].map((k,i)=>`<ellipse rx="${k}" ry="${r(k*.78)}" class="${i==4?'marrow':'rg'}"/>`).join('')}<rect x="6" y="-7" width="54" height="14" class="lens"/></g>`+T(144,146,'骨の','cap')+T(144,168,'輪切り','cap')+
  `<path d="M84 175L8 262M138 175L${rx+17} 262" class="lnn"/>`+
  rg+num(23,389,'2')+T(46,395,'夏に太り、冬に止まる（黒い線）','cap')+
  `<path d="M${rx+17} 299L${rx+48} 299" class="hotar"/>`+num(rx+66,299,'3')+T(rx+88,292,'伸び始めで','cap')+T(rx+88,314,'終わる＝春','cap b'),
  '魚のえらのガラスの粒と、骨の輪。最後の輪は伸び始めで終わっている');
export const cover=`<svg viewBox="0 0 1200 420" role="img" aria-label="ティラノサウルスと人の大きさ" class="fig">${rex(78,590,398,{bones:true})}${person(1130,398,132)}<path d="M0 399L1200 399" class="gr"/></svg>`;
export const parade=`<svg viewBox="0 0 1200 272" role="img" aria-label="ティラノサウルス、オヴィラプトロサウルス類、トリケラトプス、人を同じ縮尺で並べた図" class="fig">${rex(38,268,226,{bones:true})}${person(516,226,65)}${ovi(38,742,226)}${trike(38,1040,226)}<path d="M0 227L1200 227" class="gr"/>${[['ティラノサウルス',268],['人',516],['大型のオヴィラプトロサウルス類',742],['トリケラトプス',1040]].map(a=>T(a[1],256,a[0],'note','text-anchor="middle"')).join('')}</svg>`;
export const list={q1,a1,q2,a2,q3,a3,q4,a4,q5,a5};
