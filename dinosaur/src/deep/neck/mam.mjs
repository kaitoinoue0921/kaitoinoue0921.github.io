import {B} from '../bonekit.mjs';
// 首の長い竜脚類（マメンキサウルスほど）。首15m。原点は腰の関節の真下の地面、右向き、単位 m
export const MA=(()=>{const {P,rad,n2,lerp,cl,ss,sm,poly,bone,FE,TI,FI,M3,VERT,along}=B;
const H=3.75,q=(d,k,b)=>`<path d="${d}" class="${k}"${b?` data-b="${b}"`:''}/>`;
const limb=(pts,wd,far)=>{const f=[],b=[];pts.forEach(([x,y],i)=>{const a=pts[Math.max(0,i-1)],c=pts[Math.min(pts.length-1,i+1)],dx=c[0]-a[0],dy=c[1]-a[1],L=Math.hypot(dx,dy);f.push([x-dy/L*wd[i][0],y+dx/L*wd[i][0]]);b.push([x+dy/L*wd[i][1],y-dx/L*wd[i][1]])});return sm([...f,...b.reverse()])};
const ph=(x,y,w,h)=>sm([[x-w*.5,y+h],[x+w*.45,y+h*.95],[x+w*.6,y+h*.3],[x+w*.55,y,1],[x-w*.55,y,1],[x-w*.6,y+h*.4]]);
// 後ろ足・前足（柱のようにまっすぐ）
const hind=(dx)=>{const h=[0,0],k=[.18+dx*.5,-1.62],a=[-.10+dx,-3.0],t=[.12+dx,-H+.10];return{fl:limb([[.0,.55],[.05,-.3],[.14+dx*.3,-1.0],[k[0],-1.7],[lerp(k[0],a[0],.5),-2.4],[a[0]+.02,-3.05],[a[0]+.08,-3.45],[a[0]+.12,-H+.0]],[[.8,.75],[.85,.78],[.62,.62],[.40,.46],[.33,.40],[.30,.34],[.36,.34],[.44,.36]]),b:bone(h,k,.15,FE)+'',t:bone([k[0]-.16,k[1]-.06],[a[0]-.14,a[1]+.03],.06,FI)+bone(k,a,.125,TI),f:[-.16,0,.16].map(d=>bone([a[0]+d*.8,a[1]-.10],[a[0]+d+.10,-H+.32],.075,M3)).join('')+[-.18,.02,.22].map(d=>ph(a[0]+d+.12,-H,.20,.26)).join('')}};
const SX=3.55,SY=-.32;
const fore=(dx)=>{const s=[SX,SY],e=[SX-.22+dx*.5,SY-1.42],w=[SX+.02+dx,SY-2.52],y0=-H;return{fl:limb([[SX+.0,SY+.5],[SX-.05,SY-.4],[e[0]+.02,SY-1.1],[e[0]+.02,e[1]-.15],[lerp(e[0],w[0],.6),SY-2.1],[w[0],w[1]-.1],[w[0]+.04,-H+.35],[w[0]+.06,-H]],[[.66,.62],[.62,.60],[.40,.44],[.30,.34],[.24,.26],[.23,.24],[.27,.26],[.32,.30]]),b:bone(s,e,.13,[[-.07,.3],[-.075,-.35],[-.03,-.95],[.05,-1.05],[.3,-.5],[.6,-.5],[.9,-.9],[1.04,-.7],[1.05,.5],[.95,.9],[.8,.55],[.62,.6],[.42,1.15],[.12,1.25],[-.03,.9]]),t:bone([e[0]-.10,e[1]+.08],[w[0]-.08,w[1]],.07,FI)+bone([e[0]+.08,e[1]],[w[0]+.07,w[1]],.055,M3),f:[-.13,0,.13].map(d=>bone([w[0]+d*.8,w[1]-.05],[w[0]+d,y0+.16],.062,M3)).join('')+[-.13,.02,.17].map(d=>ph(w[0]+d,y0,.16,.16)).join('')}};
// 背骨（胴12、腰5、尾）
const sy=x=>.34+.34*Math.sin(cl(x/4.4,0,1)*P*.62);
const V=[],rib=[],ribF=[];for(let i=0;i<5;i++)V.push([VERT(.24,.26,.42,-.05,.8),-.52+i*.24,.34,0]);
const nd=12,dd=.285;for(let i=0;i<nd;i++){const x=.76+i*dd,a=Math.atan2(sy(x+.05)-sy(x-.05),.1);V.push([VERT(dd,.30,.46-.012*i,-.06,.62),x,sy(x),a])}
const xb=.76+nd*dd-.14,yb=sy(xb)+.0;
for(let i=0;i<nd-1;i++){const x=.80+(nd-1-i)*dd,y=sy(x)+.02,L=[1.35,1.75,2.0,2.1,2.12,2.08,1.98,1.8,1.55,1.2,.8][i],sw=.08+.022*i,mk=(dx,k)=>`M${n2(x+dx)} ${n2(y)}C${n2(x+dx+.16)} ${n2(y-L*.35)} ${n2(x+dx+.02)} ${n2(y-L*.75)} ${n2(x+dx-sw*1.6)} ${n2(y-L*k)}`;rib.push(mk(0,1));ribF.push(mk(.14,.96))}
const tn=52,tl=[];{let x=-1.20;for(let i=0;i<tn;i++){const t=i/(tn-1),L=lerp(.27,.10,t);x-=L/2;tl.push({x,L,c:.27*Math.pow(1-t,.9)+.022,s:.40*Math.pow(1-t,1.6)+.003,ch:.42*Math.pow(1-t,1.4)+.006});x-=L/2}}
const tE=tl.at(-1).x,ty=x=>{const s=cl((-.6-x)/(-.6-tE),0,1);return .34-1.15*s+.75*s*s};
const tv=tl.map(v=>{const a=Math.atan2(ty(v.x+.04)-ty(v.x-.04),.08);return`<g transform="translate(${n2(v.x)} ${n2(ty(v.x))}) rotate(${n2(a*180/P)})">`+(v.ch>.05?q(poly([[-.02,-v.c*.5],[.03,-v.c*.5],[-.05-v.ch*.35,-v.c*.5-v.ch],[-.10-v.ch*.42,-v.c*.5-v.ch*.95]]),'b'):'')+q(VERT(v.L,v.c,v.s,-.4,.42),'b')+'</g>'}).join('');
const il=sm([[-1.0,.40],[-.96,.72],[-.55,.98],[.05,1.04],[.62,.90],[1.02,.56],[1.12,.22],[.98,.12],[.62,.30],[.42,.16],[.34,-.22],[.16,-.26],[.10,-.02],[-.06,.06],[-.20,-.02],[-.26,-.20],[-.40,-.12],[-.50,.18],[-.78,.30]]);
const pub=sm([[.18,-.22],[.42,-.18],[.62,-.55],[.84,-1.0],[1.0,-1.28],[.80,-1.40],[.56,-1.22],[.40,-.86],[.24,-.52]]),isc=sm([[-.18,-.20],[-.40,-.14],[-.62,-.50],[-.98,-.92],[-1.20,-1.12],[-1.10,-1.26],[-.82,-1.12],[-.42,-.70],[-.20,-.42]]);
const sca=sm([[SX+.18,SY+.10],[SX-.05,SY+.30],[SX-.42,SY+.78],[SX-.82,SY+1.18],[SX-1.16,SY+1.42],[SX-1.34,SY+1.24],[SX-1.06,SY+.92],[SX-.70,SY+.48],[SX-.38,SY-.02],[SX-.16,SY-.28],[SX+.22,SY-.40],[SX+.62,SY-.30],[SX+.66,SY-.04],[SX+.40,SY+.10]]);
const body=sm([[xb+.75,yb+.70],[3.6,1.34],[2.8,1.42],[1.8,1.32],[.6,1.16],[-.4,1.10],...[-1.4,-2.4,-3.6,-5,-6.6,-8.2,-9.6].map(x=>[x,ty(x)+.10+.86*Math.pow(1-(x+1.2)/(tE+1.2),1.25)]),[tE,ty(tE)+.05],[tE-.10,ty(tE)-.03],...[-9.6,-8.2,-6.6,-5,-3.6,-2.4,-1.5].map(x=>[x,ty(x)-.09-.98*Math.pow(1-(x+1.2)/(tE+1.2),1.3)]),[-.7,-1.16],[.5,-1.52],[1.6,-1.72],[2.7,-1.62],[3.5,-1.40],[4.25,-1.02],[xb+.75,yb-.80]]);
const A=hind(.42),Ab=hind(-.45),R=fore(-.10),Rb=fore(.52);
// 首。th は根もとの角度（度）。18個の骨を先へつないでいく
const NV=18,LN=15.0,LL=(()=>{const w=[...Array(NV)].map((_,i)=>.55+.62*Math.sin((i+1.5)/(NV+2)*P*.92)),s=w.reduce((a,b)=>a+b);return w.map(v=>v/s*LN)})();
let LK=1;const chain=th=>{let x=xb,y=yb,o=[];for(let i=0;i<NV;i++){const t=i/(NV-1),a=rad(lerp(14+th*.25,th,ss(cl(t/.22,0,1)))-ss(cl((t-.80)/.2,0,1))*Math.max(4,th*.32));const l=LL[i]*LK;o.push([x,y,a,l,t]);x+=Math.cos(a)*l;y+=Math.sin(a)*l}return{o,e:[x,y,o.at(-1)[2]]}};
// 首の骨1個：長さ1、横に長く、くぼみ（空気の入る穴）がある
const CV=sm([[-.02,-.10],[-.03,.10],[.06,.17],[.10,.36],[.20,.44],[.34,.40],[.46,.30],[.62,.30],[.76,.40],[.90,.52],[1.03,.50],[1.05,.38],[.95,.30],[.95,.18],[1.03,.12],[1.06,0],[1.02,-.12],[.90,-.17],[.6,-.10],[.3,-.12],[.1,-.17]]),CH=sm([[.18,.0],[.30,-.05],[.52,-.03],[.62,.04],[.50,.10],[.28,.10]])+sm([[.68,.02],[.76,-.05],[.86,-.02],[.86,.08],[.76,.11]]);
const HE={fl:sm([[-.22,-.24],[-.20,.14],[-.02,.30],[.18,.36],[.40,.30],[.62,.16],[.72,-.02],[.70,-.20],[.52,-.32],[.20,-.38],[-.04,-.36]]),cr:sm([[-.06,-.04],[-.03,.14],[.10,.25],[.26,.29],[.42,.21],[.56,.10],[.64,-.03],[.62,-.12],[.44,-.10],[.24,-.10],[.12,-.16],[.03,-.14]]),ho:[sm([[.10,.02],[.17,-.03],[.24,.04],[.23,.14],[.15,.16]]),sm([[.27,.18],[.33,.22],[.40,.17],[.36,.11],[.29,.12]]),sm([[.33,.0],[.40,-.02],[.43,.05],[.36,.08]])],ja:sm([[.02,-.18],[.14,-.20],[.26,-.145],[.44,-.145],[.60,-.155],[.62,-.22],[.46,-.25],[.26,-.265],[.08,-.27]])};
const thk=t=>lerp(.66,.22,Math.pow(t,.62));
const neck=(th,hot)=>{const{o,e}=chain(th),up=[],dn=[],P2=[...o,[e[0],e[1],e[2],0,1]];P2.forEach(([x,y,a,,t])=>{const k=thk(t),n=[-Math.sin(a),Math.cos(a)];up.push([x+n[0]*k*1.0,y+n[1]*k*1.0]);dn.push([x-n[0]*k*1.02,y-n[1]*k*1.02])});
 const fl=sm([[xb-1.3,yb+.55],[xb-.6,yb+.72],...up,...dn.reverse(),[xb+.2,yb-.98],[xb-.5,yb-1.35],[xb-1.4,yb-1.2]]),hd=c=>`<g transform="translate(${n2(e[0])} ${n2(e[1])}) rotate(${n2(e[2]*180/P-22-th*.25)}) scale(1.15)">${c}</g>`;
 let ribs='';for(let i=2;i<NV-1;i++){const[x,y,a,L,t]=o[i],k=thk(t)*.62,back=[];for(let d=0,j=i,acc=0;d<4;d++){const jj=Math.max(0,i-d),p=o[jj],n=[Math.sin(p[2]),-Math.cos(p[2])],kk=thk(p[4])*(.50+.10*(d%2));back.push([p[0]+n[0]*kk+Math.cos(p[2])*p[3]*.3,p[1]+n[1]*kk+Math.sin(p[2])*p[3]*.3]);if(jj===0)break}ribs+='M'+back.map(p=>n2(p[0])+' '+n2(p[1])).join('L')}
 return q(fl,'o')+hd(q(HE.fl,'o'))+q(fl,'k')+hd(q(HE.fl,'k'))+q(ribs,'cr')+o.map(([x,y,a,L,t],i)=>`<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a*180/P)}) scale(${n2(L*.965)} ${n2(lerp(.80,.30,t)*Math.pow(LK,.45))})">${q(CV,'b nk'+(hot&&hot(i)?' fd':''),'ce')}${q(CH,'h')}</g>`).join('')+hd(q(HE.ja,'b'+(hot?' fd':''),'ja')+q(HE.cr,'b'+(hot?' fd':''),'sk')+HE.ho.map(d=>q(d,'h')).join(''))};
const up=s=>`<g transform="translate(0 ${H})">${s}</g>`;
const back=()=>up([Ab,Rb].map(l=>q(l.fl,'kf')+q(l.t+l.f+l.b,'bf')).join('')+q(body,'o')),
 front=()=>up(q(body,'k')+ribF.map(d=>q(d,'rf')).join('')+tv+V.map(([d,x,y,t])=>`<path d="${d}" transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(t*180/P)})" class="b"/>`).join('')+rib.map(d=>q(d,'r')).join('')+q(isc,'b')+q(pub,'b')+[A,R].map((l,i)=>q(l.fl,'e')+q(l.fl,'k')+q(l.t,'b',i?'ra':'ti')+l.f.split('Z').slice(0,-1).map((d,j)=>q(d+'Z','b',j<3?(i?'mc':'mt'):(i?'fi':'to'))).join('')+q(l.b,'b',i?'hu':'fe')).join('')+q(il,'b','pe')+q(sca,'b','sc'));
const head=th=>{const e=chain(th).e;return[e[0],e[1]+H]};
return{back,front,len:k=>{LK=k},neck:(th,h)=>up(neck(th,h)),head,H,heart:[SX-.4,H-.75],base:[xb,yb+H],tail:tE,CV,CH}})();
