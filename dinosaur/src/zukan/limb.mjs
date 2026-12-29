import {B} from '../deep/bonekit.mjs';
// 手足を、関節の点と「節ごとの形」から組み立てる共通の道具（単位 m、x が前、y が上）
export const LB=(()=>{const {P,n2,cl,sm,bone,FE,TI,FI,M3}=B;
const q=(d,k,b)=>`<path d="${d}" class="${k}"${b?` data-b="${b}"`:''}/>`;
// 肉の形：[長さの割合, 前がわの厚み, 後ろがわの厚み]
const fl=(L,p)=>sm([...p.map(a=>[a[0]*L,a[1]]),...p.slice().reverse().map(a=>[a[0]*L,-a[2]])]);
// 指の骨1本と、つめ
const ph=(x0,y0,x1,y1,h)=>bone([x0,y0],[x1,y1],h,[[0,-.8],[.1,-1],[.5,-.6],[.9,-.95],[1,-.7],[1,.7],[.9,.95],[.5,.6],[.1,1],[0,.8]]);
const claw=(x,y,a,L,w,c=.5)=>{const C=Math.cos(a),S=Math.sin(a);return sm([[0,w],[L*.45,w*.95],[L,-w*c*2.2,1],[L*.5,-w*.55],[0,-w]].map(p=>[x+p[0]*C-p[1]*S,y+p[0]*S+p[1]*C,p[2]]))};
const ik=(o,t,a,b,s)=>{const x=t[0]-o[0],y=t[1]-o[1],D=Math.min(Math.hypot(x,y),(a+b)*.998),k=Math.atan2(y,x)+s*Math.acos(cl((a*a+D*D-b*b)/(2*a*D),-1,1));return[o[0]+a*Math.cos(k),o[1]+a*Math.sin(k)]};
const at=(a,b,g)=>`<g transform="translate(${n2(a[0])} ${n2(a[1])}) rotate(${n2(Math.atan2(b[1]-a[1],b[0]-a[0])*180/P)})">${g}</g>`;
// S: [{f:肉, b:骨, n:骨の名前}], pts: 関節の点, end: 足先 {f,b,n}
const limb=(S,pts,end,rot,far)=>{const L=(i,c,nm)=>S.map((s,j)=>at(pts[j],pts[j+1],q(s[i],c,nm&&s.n))).join('')+`<g transform="translate(${n2(pts.at(-1)[0])} ${n2(pts.at(-1)[1])}) rotate(${n2(rot)})">${q(end[i],c,nm&&end.n)}</g>`;return far?L('f','kf')+L('b','bf'):L('f','e')+L('f','k')+L('b','b',1)};
const vert=(d,x,y,a=0)=>`<path d="${d}" transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a*180/P)})" class="b"/>`;
return{q,fl,ph,claw,ik,at,limb,vert}})();
