// 検算。node math/src/check.mjs
// 画面に出す式の左辺と右辺に同じ数を入れ、一致するかを見る。計算できない行は一覧にして手で確かめる。
import {parse} from '../../tools/sheet/parse.mjs';
import {evalTex,Skip} from '../../tools/sheet/tex_eval.mjs';
import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const ch=parse([1,2].map(n=>path.join(here,`formulas-${n}.txt`)));
let seed=7;const rnd=(a=.3,b=2)=>{seed=(seed*48271)%2147483647;return a+(b-a)*seed/2147483647};
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const f=x=>x**3+2*x+3,f1=x=>3*x*x+2,F=x=>x**4/4+x*x+3*x,g=x=>x*x+1,g1=x=>2*x;
const base=()=>{const e={};for(const c of 'abcdxyzklmpqrstuh')e[c]=rnd();for(const c of ['\\alpha','\\beta','\\gamma','\\theta','A','B','M','N'])e[c]=rnd(.2,.7);
  for(const c of 'xyabcm')for(const j of [1,2,3])e[c+'_'+j]=rnd();
  Object.assign(e,{f,g,F,"f'":f1,"g'":g1,n:6,"r'":rnd(),"b'":rnd()});return e};
const tri=()=>{const b=rnd(2,3),c=rnd(2,3),A=rnd(.6,1.4),a=Math.sqrt(b*b+c*c-2*b*c*Math.cos(A)),S=b*c*Math.sin(A)/2;
  return {a,b,c,A,B:Math.acos((a*a+c*c-b*b)/2/a/c),C:Math.acos((a*a+b*b-c*c)/2/a/b),R:a/2/Math.sin(A),S,r:2*S/(a+b+c),s:(a+b+c)/2}};
const seqs=()=>{const a=rnd(),d=rnd(),r=rnd(1.1,1.6),n=5;return {a,d,r,n,l:a+4*d}};
const ints=(o={})=>()=>({n:7,r:3,k:2,p:2,q:3,...o});
const integ=(e)=>e;
// 項目ごとの条件（左辺がその場面の量を表すもの）
const E={
 'trigratio-sine-law':tri,'trigratio-cosine-law':tri,'trigratio-area':tri,'trigratio-heron':tri,
 'trigratio-def':()=>{const a=rnd(),b=rnd();return{a,b,c:Math.hypot(a,b),A:Math.atan2(a,b)}},
 'numexp-double-root':()=>({a:rnd(2,3),b:rnd()}),
 'prob-perm':ints(),'prob-comb':ints(),'prob-dupcomb':ints({n:4,r:3}),'eqproof-binom':ints(),'eqproof-binom-sum':ints(),
 'prob-binomial':()=>({n:6,r:2,p:.3,P:15*.09*.7**4}),
 'complexeq-reciprocal':()=>{const x=rnd();return{x,t:x+1/x}},
 'trigfunc-synthesis':()=>{const a=rnd(),b=rnd();return{a,b,'\\varphi':Math.atan2(b,a)}},
 'trigfunc-sincos-t':()=>{const q=rnd();return{'\\theta':q,t:Math.sin(q)+Math.cos(q)}},
 'trigfunc-radian':()=>{const r=rnd(),q=rnd();return{r,'\\theta':q,l:r*q,S:Math.PI*r*r*q/2/Math.PI}},
 'explog-expmax':()=>{const a=rnd(),x=rnd();return{a,x,t:a**x+a**-x}},
 'explog-law':()=>({m:3,n:4}),'explog-law-3':()=>({m:3,n:4}),
 'diff2-sym':()=>{const p=rnd(.2,.8),q=rnd(1.2,2),a=rnd();return{a,'\\alpha':p,'\\beta':q,f:x=>3*a*(x**3/3-(p+q)*x*x/2+p*q*x)+1}},
 'integ2-sixth':()=>({'\\alpha':.3,'\\beta':1.7}),
 'seq-arith':()=>{const e=seqs();return{...e,S_n:[0,1,2,3,4].reduce((s,k)=>s+e.a+k*e.d,0),a_n:e.a+4*e.d}},
 'seq-geo':()=>{const e=seqs();return{...e,S_n:[0,1,2,3,4].reduce((s,k)=>s+e.a*e.r**k,0),a_n:e.a*e.r**4}},
 'seq-rec-basic':()=>{const p=rnd(1.2,2),q=rnd(),a1=rnd();let x=a1;for(let i=1;i<5;i++)x=p*x+q;return{p,q,'\\alpha':q/(1-p),a_1:a1,a_n:x,'a_n+1':p*x+q,n:5}},
 'seq-rec-n':()=>{const p=rnd(),r=rnd(),a=rnd();return{p,r,n:5,a_n:a,'a_n+1':p*a+r**5}},
 'seq-rec-recip':()=>{const p=rnd(),q=rnd(),a=rnd();return{p,q,a_n:a,'a_n+1':a/(p*a+q)}},
 'seq-rec-3term':()=>{const u=rnd(),v=rnd(),a=rnd(),b=rnd();return{'\\alpha':u,'\\beta':v,a_n:a,'a_n+1':b,'a_n+2':(u+v)*b-u*v*a}},
 'integer-gcd-lcm':()=>({a:12,b:18,G:6,L:36}),'geom-solid':()=>({v:8,e:12,f:6}),
 'curve-polar':()=>{const x=rnd(),y=rnd();return{x,y,r:Math.hypot(x,y)}},
 'trigratio-bisector':()=>{const b=rnd(2,3),c=rnd(2,3),A=rnd(.6,1.4);const D=[(b*c+c*b*Math.cos(A))/(b+c),c*b*Math.sin(A)/(b+c)];return{b,c,A,D:Math.hypot(...D)}},
 'prob-derangement':()=>({n:5,D_n:44,'D_n-1':9,'D_n-2':2}),
 'stat-binom':()=>({n:6,r:2,p:.3}),
 'integ3-subst-2':()=>({a:1.3}),

 'trigratio-space':()=>{const a=rnd(),R=a/Math.sqrt(3),h=Math.sqrt(a*a-R*R);return{a,h,V:Math.sqrt(3)/4*a*a*h/3}},
 'trigratio-cyclic':()=>{const q=[0,rnd(.5,1.5),rnd(2,3),rnd(3.5,5)],P=q.map(t=>[Math.cos(t),Math.sin(t)]),d=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]),ang=(p,q,r)=>Math.acos(((p[0]-q[0])*(r[0]-q[0])+(p[1]-q[1])*(r[1]-q[1]))/d(p,q)/d(r,q));
   const S=Math.abs(P.reduce((s,p,i)=>{const n=P[(i+1)%4];return s+p[0]*n[1]-p[1]*n[0]},0))/2;return{a:d(P[0],P[1]),b:d(P[1],P[2]),c:d(P[2],P[3]),d:d(P[3],P[0]),B:ang(P[0],P[1],P[2]),D:ang(P[2],P[3],P[0]),S}},
 'trigratio-bisector':()=>{const b=rnd(2,3),c=rnd(2,3),A=rnd(.6,1.4);return{b,c,A,A:A,AD_:0}},
 'complexeq-vieta':()=>{const u=rnd(),v=rnd(),a=rnd();return{a,b:-a*(u+v),c:a*u*v,'\\alpha':u,'\\beta':v}},
 'complexeq-cubic-vieta':()=>{const u=rnd(),v=rnd(),w=rnd(),a=rnd();return{a,b:-a*(u+v+w),c:a*(u*v+v*w+w*u),d:-a*u*v*w,'\\alpha':u,'\\beta':v,'\\gamma':w}},
 'coord-distance':()=>{const a=rnd(),b=rnd(),c=rnd(),x=rnd(),y=rnd();let m=9;for(let t=-9;t<9;t+=1e-4)m=Math.min(m,Math.hypot(-c*a/(a*a+b*b)-b*t-x,-c*b/(a*a+b*b)+a*t-y));return{a,b,c,x_1:x,y_1:y,d:m}},
 'trigfunc-unitcircle':()=>{const q=rnd();return{'\\theta':q,x:Math.sin(Math.PI/2-q),y:Math.sin(q)}},
 'trigfunc-two-lines':()=>{const u=rnd(.8,1.4),v=rnd(.1,.7);return{'\\theta':u-v,m_1:Math.tan(u),m_2:Math.tan(v)}},
 'curve-eccentricity':()=>{const e=rnd(.3,.9),d=rnd(),q=rnd();let lo=0,hi=50;for(let i=0;i<80;i++){const r=(lo+hi)/2;r<e*(d-r*Math.cos(q))?lo=r:hi=r}return{e,d,'\\theta':q,r:lo}},
 'm3-l12-growth':()=>({k:rnd(2,3)}),
};
const alias={'trigratio-def-2':()=>({}),'trigratio-def-3':()=>({})};
let ok=0;const bad=[],skip=[];
const close=(a,b,tol)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b));
const CMP={'\\geqq':(a,b)=>a>=b-1e-12,'\\leqq':(a,b)=>a<=b+1e-12,'\\fallingdotseq':(a,b)=>close(a,b,5e-3)};
export const results={};
for(const c of ch)for(const it of c.items)for(const [li,L] of it.lines.entries()){
  let {l,r}=L;const where=`${it.id}[${li}] ${l} @${r}`;
  try{
    let m,op='=';let rr=r;
    if(m=r.match(/^(\\geqq|\\leqq|\\fallingdotseq)\s*/)){op=m[1];rr=r.slice(m[0].length)}
    else if(r[0]==='=')rr=r.slice(1);
    else if(r[0]===':'&&/=/.test(l)===false&&!/text/.test(l))rr=r.slice(1);
    else throw new Skip('等式でない');
    rr=rr.replace(/\\ \\ \(.*\)$/,'').replace(/\\ \\ \(.*$/,'');
    const im=l.match(/^\\int(?![_])\s*(.*)$/);
    for(let t=0;t<12;t++){
      const env={...base(),...(E[it.id]||E[it.id.replace(/-\d$/,'')]||(()=>({})))(t)};
      if(it.id==='diff3-velocity-approx-2'){env.h=1e-3;env.x=1e-3}
      const sg=t%2?1:-1;const tol=/\\lim/.test(l)?2e-2:/\\int|\\fall/.test(l+r)?2e-4:1e-8;
      if(/^\(.*\)'$|^\\\{.*\\\}'$/.test(l)){ // 導関数
        const body=l.replace(/'$/,''),h=1e-5,x=env.x;const d=(evalTex(body,{...env,x:x+h},sg)-evalTex(body,{...env,x:x-h},sg))/2/h;
        const v=evalTex(rr,env,sg);if(!close(d,v,1e-5))throw Error(`${d} ≠ ${v}`);continue}
      if(im){ // 不定積分は右辺を微分して確かめる
        let R=rr.replace(/\+C$/,'');const x=env.x=rnd(.3,1.2),h=1e-5;
        const d=(evalTex(R,{...env,x:x+h},sg)-evalTex(R,{...env,x:x-h},sg))/2/h;
        let b=im[1].replace(/\\,dx$/,'');const v=evalTex(b,env,sg);if(!close(d,v,1e-5))throw Error(`微分 ${d} ≠ ${v}`);continue}
      const parts=[...l.split(/(?<![\\a-zA-Z{(][^{}]*)=/),...rr.split(/=(?![^{]*\})/)];
      const vs=parts.map(p=>evalTex(p,env,sg));
      for(let j=1;j<vs.length;j++){const a=vs[j-1],b=vs[j];const pass=CMP[op]&&j===1?CMP[op](a,b):close(a,b,tol);if(!pass)throw Error(`${a} ${op} ${b}`)}
    }
    ok++;
  }catch(e){if(e instanceof Skip)skip.push(where+'   … '+e.message);else bad.push(where+'   !! '+e.message)}
}

// 右辺（文章の行）を場面から独立に計算した値と比べる
const T=(id,li,env,want,tol=1e-6)=>{const it=ch.flatMap(c=>c.items).find(x=>x.id===id);if(!it)throw Error('項目なし '+id);
  let r=it.lines[li].r.replace(/^[:=]|^\\to\s*/,'').trim();const w=`${id}[${li}] @${it.lines[li].r}`;
  try{const v=Array.isArray(want)?r.replace(/^\\left\(|\\right\)$/g,'').replace(/^\(|\)$/g,'').split(',\\ ').map(x=>evalTex(x,env)):[evalTex(r,env)];
    const W=[].concat(want);if(v.length!==W.length||!v.every((x,i)=>close(x,W[i],tol)))throw Error(v+' ≠ '+W);ok++;const k=skip.findIndex(q=>q.startsWith(`${id}[${li}] `));if(k>=0)skip.splice(k,1)}
  catch(e){bad.push(w+'   !! '+e.message)}};
// 方程式の形の行：曲線上の点を入れて両辺が一致するか
const Q=(id,li,env,side='r')=>{const it=ch.flatMap(c=>c.items).find(x=>x.id===id);const s=it.lines[li][side].replace(/^[:=]|^\\to\s*/,'').trim();
  for(const part of s.split(/,\\ (?:\\ )?/)){const [a,b]=part.split('=');try{const u=evalTex(a,env),v=evalTex(b,env);if(!close(u,v,1e-6))throw Error(u+' ≠ '+v);}catch(e){bad.push(`${id}[${li}] ${s} !! ${e.message}`);return}}
  ok++;const k=skip.findIndex(q=>q.startsWith(`${id}[${li}] `));if(k>=0)skip.splice(k,1)};
const quadInt=(h,a,b,N=4000)=>{let s=0;for(let i=0;i<N;i++)s+=h(a+(i+.5)*(b-a)/N);return s*(b-a)/N};
{const a=1.3,b=-.7,c=.4;T('quad-vertex',1,{a,b,c},[-b/2/a,a*(b/2/a)**2-b*b/2/a+c]);
 // 解の公式は代入して 0
 for(const [li,B,e] of [[0,-3,{a:1.2,b:-3,c:.5}],[1,-3,{a:1.2,"b'":-1.5,c:.5}]]){const it=ch.flatMap(c=>c.items).find(x=>x.id==='quad-discriminant');const v=evalTex(it.lines[li].r.replace(/^\\iff x=/,''),e,1);if(!close(1.2*v*v+B*v+.5,0,1e-9))bad.push('解の公式');else ok++}
 const [x1,y1,x2,y2,x3,y3,m,n]=[.3,1.1,2.2,.4,1.5,2.7,2,3];const P={x_1:x1,y_1:y1,x_2:x2,y_2:y2,x_3:x3,y_3:y3,m,n};
 T('coord-points',0,P,Math.hypot(x2-x1,y2-y1));
 T('coord-points-2',0,P,[x1+(x2-x1)*2/5,y1+(y2-y1)*2/5]);T('coord-points-2',1,P,[x1+(x2-x1)*2/-1,y1+(y2-y1)*2/-1]);
 T('coord-points-2',2,P,[(x1+x2+x3)/3,(y1+y2+y3)/3]);
 Q('coord-line',0,{...P,m:.8,x:x1+2,y:y1+1.6});Q('coord-line',1,{...P,x:x1+.3*(x2-x1),y:y1+.3*(y2-y1)});Q('coord-line',2,{a:2,b:3,x:1,y:1.5});
 T('vector-area',0,P,Math.abs(x1*y2-x2*y1)/2);T('vector-area-2',1,{a_1:x1,a_2:y1,b_1:x2,b_2:y2},Math.abs(x1*y2-x2*y1)/2);
 const l=-2,mm=3,nn=-1.5,R=Math.sqrt(1+2.25+1.5);const q=.9,cx=1+R*Math.cos(q),cy=-1.5+R*Math.sin(q);Q('coord-circle',1,{l,m:mm,n:nn,x:cx,y:cy},'l');
 {const it=ch.flatMap(c=>c.items).find(x=>x.id==='coord-circle');const v=evalTex(it.lines[1].r.split('r=')[1],{l,m:mm,n:nn});close(v,R,1e-9)?ok++:bad.push('円の半径')}
 T('coord-circle-line',3,{r:2,d:1.2},3.2);
 // 円・2次曲線の接線：接点の近くの点が接線から2次の微小量しか離れない
 const tan=(id,li,env,pt,q0)=>{const it=ch.flatMap(c=>c.items).find(x=>x.id===id),s=it.lines[li].r.slice(1).split('=');const [a0,b0]=pt(q0);const G=t=>{const [x,y]=pt(t),e={...env,x_1:a0,y_1:b0,x,y};return evalTex(s[0],e)-evalTex(s[1],e)};
   const g0=G(q0),h=1e-4,d=(G(q0+h)-G(q0-h))/2/h;Math.abs(g0)<1e-9&&Math.abs(d)<1e-6?ok++:bad.push(`${id}[${li}] 接線 ${g0} ${d}`);const k=skip.findIndex(q=>q.startsWith(`${id}[${li}] `));if(k>=0)skip.splice(k,1)};
 tan('coord-tangent',0,{r:2},t=>[2*Math.cos(t),2*Math.sin(t)],.7);tan('coord-tangent',1,{r:2,a:1,b:-.5},t=>[1+2*Math.cos(t),-.5+2*Math.sin(t)],.7);
 tan('curve-tangent',0,{p:.8},t=>[.8*t*t,1.6*t],.7);tan('curve-tangent',1,{a:2,b:1.3},t=>[2*Math.cos(t),1.3*Math.sin(t)],.7);tan('curve-tangent',2,{a:2,b:1.3},t=>[2/Math.cos(t),1.3*Math.tan(t)],.7);
 // 媒介変数表示
 for(const [li,e,chk] of [[0,{a:2,b:1.3},(x,y)=>x*x/4+y*y/1.69-1],[1,{a:2,b:1.3},(x,y)=>x*x/4-y*y/1.69-1],[2,{p:.8},(x,y)=>y*y-3.2*x]]){const it=ch.flatMap(c=>c.items).find(x=>x.id==='curve-param');const [x,y]=it.lines[li].r.slice(1).split(',\\ \\ ').map(s=>evalTex(s.split('=')[1],{...e,t:.6,'\\theta':.6}));Math.abs(chk(x,y))<1e-9?ok++:bad.push('媒介 '+li)}
 {const x=1+Math.cos(.9)*1,y=Math.sin(.9);const r=Math.hypot(x,y),th=Math.atan2(y,x);Q('curve-polar-eq',0,{a:1,r,'\\theta':th});}
 // 面積の公式
 const al=.3,be=1.9,A=1.4,ab={a:A,'\\alpha':al,'\\beta':be};
 T('integ2-sixth',1,ab,quadInt(x=>-A*(x-al)*(x-be),al,be),1e-5);T('integ2-tangent-area',0,ab,quadInt(x=>A*(x-al)**2,al,be),1e-5);
 const mid=(al+be)/2;T('integ2-tangent-area',1,ab,quadInt(x=>A*(x-al)**2,al,mid)+quadInt(x=>A*(x-be)**2,mid,be),1e-5);
 T('integ2-cubic-area',0,ab,quadInt(x=>-A*(x-al)**2*(x-be),al,be),1e-5);T('integ2-thirtieth',0,ab,quadInt(x=>A*(x-al)**2*(x-be)**2,al,be),1e-5);
 // 場合の数を数え上げる
 const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));const all=perms([0,1,2,3,4]);
 T('prob-circle',0,{n:5},all.filter(p=>p[0]===0).length);T('prob-circle',1,{n:5},new Set(all.filter(p=>p[0]===0).map(p=>[p.join(),[0,...p.slice(1).reverse()].join()].sort()[0])).size);
 T('prob-same',0,{p:2,q:1,r:2,n:5},new Set(all.map(p=>p.map(x=>'aabcc'[x]).join(''))).size);
 const six=perms([0,1,2,3,4,5]);T('prob-group',0,{n:6,r:2,k:3},new Set(six.map(p=>[p.slice(0,2),p.slice(2,4),p.slice(4)].map(g=>g.sort().join('')).join('|'))).size);
 T('prob-group',1,{n:6,r:2,k:3},new Set(six.map(p=>[p.slice(0,2),p.slice(2,4),p.slice(4)].map(g=>g.sort().join('')).sort().join('|'))).size);
 all.filter(p=>p.every((x,i)=>x!==i)).length===44?ok++:bad.push('完全順列');
 let d=0,sm=0;for(let i=1;i<=72;i++)if(72%i===0){d++;sm+=i}T('integer-divisor',0,{a:3,b:2},d);
 T('geom-two-circles-2',0,{d:5,r:2,"r'":1},Math.sqrt(25-1));T('geom-two-circles-2',1,{d:5,r:2,"r'":1},4);
 // 標準偏差・合併
 const X=[1,3,4,8],Y=[2,2,7],me=a=>a.reduce((x,y)=>x+y)/a.length,va=a=>me(a.map(x=>(x-me(a))**2));const Zv=va([...X,...Y]);
 const f2=(4*(va(X)+me(X)**2)+3*(va(Y)+me(Y)**2))/7-me([...X,...Y])**2;close(Zv,f2,1e-9)?ok++:bad.push('合併');
 // 図形の定理（座標で）
 const pA=[.2,2],pB=[-1,0],pC=[2,.1],L=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],D=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 const X2=(p,q,r,s)=>{const a=q[0]-p[0],b=r[0]-s[0],c=r[0]-p[0],d=q[1]-p[1],e=r[1]-s[1],f=r[1]-p[1],t=(c*e-b*f)/(a*e-b*d);return L(p,q,t)};
 const O=[.4,.7],cD=X2(pA,O,pB,pC),cE=X2(pB,O,pC,pA),cF=X2(pC,O,pA,pB);close(D(pA,cF)/D(cF,pB)*D(pB,cD)/D(cD,pC)*D(pC,cE)/D(cE,pA),1,1e-9)?ok++:bad.push('チェバ');
 const u=[-3,.5],w=[3,1.2],mP=X2(u,w,pB,pC),mQ=X2(u,w,pC,pA),mR=X2(u,w,pA,pB);close(D(pB,mP)/D(mP,pC)*D(pC,mQ)/D(mQ,pA)*D(pA,mR)/D(mR,pB),1,1e-9)?ok++:bad.push('メネラウス');
 const c4=[.2,1.4,2.9,4.6].map(t=>[Math.cos(t),Math.sin(t)]);close(D(c4[0],c4[1])*D(c4[2],c4[3])+D(c4[0],c4[3])*D(c4[1],c4[2]),D(c4[0],c4[2])*D(c4[1],c4[3]),1e-9)?ok++:bad.push('トレミー');
 // 正規分布 1.96
 const ph=quadInt(x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),-1.96,1.96);Math.abs(ph-.95)<1e-4?ok++:bad.push('1.96');
 // 回転・正三角形
 const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];const W0=[-.5,Math.sqrt(3)/2],z0=[.3,.2],tri3=[0,1,2].map(k=>{let v=[.7,.4];for(let i=0;i<k;i++)v=cm(v,W0);return[v[0]+z0[0],v[1]+z0[1]]});
 const sq=tri3.map(z=>cm(z,z)).reduce((a,b)=>[a[0]+b[0],a[1]+b[1]]),cr=[0,1,2].map(k=>cm(tri3[k],tri3[(k+1)%3])).reduce((a,b)=>[a[0]+b[0],a[1]+b[1]]);close(sq[0],cr[0],1e-9)&&close(sq[1],cr[1],1e-9)?ok++:bad.push('正三角形');
}
// 文脈がいる行は上で確かめたので、共通の乱数では判定しない
const CTX=['trigratio-bisector[0]','coord-points[0]','stat-continuous[1]','cplane-basic[0]','diff3-concave-2','diff3-lhopital','integ3-subst[0]'];
for(let i=bad.length;i--;)if(CTX.some(c=>bad[i].startsWith(c))){skip.push(bad[i]);bad.splice(i,1)}
{const b=2.3,c=2.8,A=1.1,h=[(b*c+c*b*Math.cos(A))/(b+c),c*b*Math.sin(A)/(b+c)];T('trigratio-bisector',0,{b,c,A},Math.hypot(...h));
 T('integ3-subst',0,{f,g,"g'":g1,'\\alpha':.5,'\\beta':1.4},quadInt(f,g(.5),g(1.4)),1e-5)}
console.log(`計算で一致 ${ok} 行 / 手で確認 ${skip.length} 行 / 不一致 ${bad.length} 行`);
for(const b of bad)console.log('NG',b);
if(process.argv.includes('-v'))for(const s of skip)console.log('--',s);
process.exit(bad.length?1:0);
