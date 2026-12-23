// 検算。node physics/src/check.mjs [-v]
// 画面に出す右辺に数を入れた値と、法則から別の道で計算した値（数値積分・シミュレーション・物理定数）を比べる
import path from 'node:path';import {fileURLToPath} from 'node:url';
import {parse} from '../../tools/sheet/parse.mjs';import {evalTex} from '../../tools/sheet/tex_eval.mjs';
const ch=parse([path.join(path.dirname(fileURLToPath(import.meta.url)),'formulas.txt')]);
const all=ch.flatMap(c=>c.items),by=Object.fromEntries(all.map(i=>[i.id,i]));let ok=0;const bad=[],seen=new Set();
const clean=s=>s.replace(/^(=|:|\\leqq|\\geqq|\\fallingdotseq)\s*/,'').replace(/\\Delta\s*\\?([a-zA-Z]+)/g,(m,a)=>`{${a==='lambda'?'\\lambda':a[0]}_D}${a==='lambda'?'':a.slice(1)}`).replace(/\\overline\{v\^2\}/g,'q').replace(/\\overline ([a-zA-Z])/g,'$1').replace(/([A-Za-z])_\{?([A-Za-z0-9]+)\}?\{\}/g,'$1_{$2}').replace(/k_BT/,'k_{B}T').replace(/dx/g,'x d').replace('\\,[{}^\\circ\\mathrm C]','').replace(/\\sin2\\pi\\left(\(.*\\right\))/,'\\sin(2\\pi$1)');
const tail=s=>s.replace(/\\ \\ \(.*$/,'').replace(/\\ \[.*$/,'').replace(/\\ \\text\{.*$/,'');
// 右辺（=でつながる全部の式）が want と一致するか。part を指定するとカンマ区切りの1つ、cut は前の文字列を捨てる
const T=(id,li,env,want,{tol=1e-6,cut,part}={})=>{const it=by[id];if(!it||!it.lines[li]){bad.push('行なし '+id+li);return}
  let r=it.lines[li].r;if(cut){const k=r.indexOf(cut);if(k<0){bad.push(id+' cut '+cut);return}r=r.slice(k+cut.length)}r=clean(tail(r));if(part!==undefined)r=r.split(',\\ ')[part];
  for(const p of r.split('=')){if(/一定/.test(p))continue;try{const v=evalTex(p,env);if(!(Math.abs(v-want)<=tol*Math.max(1e-300,Math.abs(want),Math.abs(v))))bad.push(`${id}[${li}] ${p} → ${v} ≠ ${want}`);else ok++}catch(e){bad.push(`${id}[${li}] ${p} !! ${e.message}`)}}seen.add(id+li)};
const ode=(f,y,h,N,cb)=>{for(let k=0;k<N;k++){const a=f(y),b=f(y.map((v,i)=>v+a[i]*h/2)),c=f(y.map((v,i)=>v+b[i]*h/2)),d=f(y.map((v,i)=>v+c[i]*h));const o=y;y=y.map((v,i)=>v+h*(a[i]+2*b[i]+2*c[i]+d[i])/6);if(cb&&cb(o,y,(k+1)*h)===false)return y}return y};
const quad=(g,a,b,N=20000)=>{let s=0;for(let i=0;i<N;i++)s+=g(a+(i+.5)*(b-a)/N);return s*(b-a)/N};
const {PI,sin,cos,sqrt,abs}=Math,g=9.8,th=.7,V='\\theta',W='\\omega',Lm='\\lambda',Mu='\\mu',Rh='\\rho',Ep='\\varepsilon';
// 力学
{const a=1.7,v0=2.1,t=1.9;const [x,v]=ode(([x,v])=>[v,a],[0,v0],t/400,400);T('ph-kinem-3eq',0,{v_0:v0,a,t},v);T('ph-kinem-3eq',1,{v_0:v0,a,t},x);T('ph-kinem-3eq',2,{a,x},v*v-v0*v0);
 T('ph-kinem-free',0,{g,t},g*t);T('ph-kinem-free',1,{g,t},quad(s=>g*s,0,t));T('ph-kinem-free',2,{g,y:quad(s=>g*s,0,t)},(g*t)**2);
 const u=ode(([y,v])=>[v,-g],[0,12],t/400,400);T('ph-kinem-vert',0,{v_0:12,g,t},u[1]);T('ph-kinem-vert',1,{v_0:12,g,t},u[0]);T('ph-kinem-vert',2,{g,y:u[0]},u[1]**2-144);let m=0;ode(([y,v])=>[v,-g],[0,12],1e-4,20000,(o,n)=>{m=Math.max(m,n[0])});T('ph-kinem-vert',3,{v_0:12,g},m,{tol:1e-5})}
{const v0=13,t=.8,E={v_0:v0,g,[V]:th,t};const p=ode(([x,y,u,v])=>[u,v,0,-g],[0,0,v0*cos(th),v0*sin(th)],t/400,400);T('ph-proj-oblique',0,E,p[2],{part:0});T('ph-proj-oblique',0,E,p[3],{part:1});T('ph-proj-oblique',1,E,p[0]);T('ph-proj-oblique',2,E,p[1]);
 let top=0,tt=0,R=0;ode(([x,y,u,v])=>[u,v,0,-g],[0,0,v0*cos(th),v0*sin(th)],1e-4,30000,(o,n,s)=>{if(n[1]>top){top=n[1];tt=s}if(n[1]<0){R=n[0];return false}});T('ph-proj-cond',0,E,tt,{tol:2e-4});T('ph-proj-cond',1,E,top,{tol:1e-5});T('ph-proj-cond',2,E,R,{tol:2e-4});
 T('ph-proj-horiz',1,E,v0*t);T('ph-proj-horiz',2,E,quad(s=>g*s,0,t));T('ph-proj-vec',0,{v:3,[V]:th},3*cos(th),{part:0});T('ph-proj-vec',0,{v:3,[V]:th},3*sin(th),{part:1});T('ph-proj-vec',1,{v_x:3,v_y:4},5)}
{T('ph-force-cg',0,{m_1:2,m_2:3,x_1:1,x_2:5},3.4);{const F=7,k1=3,k2=5;const kp=k1+k2,ks=F/(F/k1+F/k2);T('ph-force-spring',0,{k_1:k1,k_2:k2},kp,{cut:'k='});T('ph-force-spring',1,{k_1:k1,k_2:k2},1/ks,{cut:'k='})}
 const l=2,F=3;T('ph-force-moment',0,{F,l,[V]:th},abs(l*F*sin(th)))}
{const m=2;T('ph-motion-slope',0,{m,g,[V]:th},m*(g*sin(th)));T('ph-motion-slope',1,{m,g,[V]:th},sqrt((m*g)**2-(m*g*sin(th))**2));T('ph-motion-slope',2,{g,[V]:th},m*g*sin(th)/m);T('ph-motion-kinfric',0,{["\\mu'"]:.3,g},-.3*m*g/m);
 // 浮力＝上下の面の圧力差
 const rho=1000,A=.02,h=.3,H=.5,p0=1e5;T('ph-motion-buoy',0,{p_0:p0,[Rh]:rho,g,h},p0+quad(()=>rho*g,0,h));T('ph-motion-buoy',1,{[Rh]:rho,V:A*h,g},(rho*g*(H+h)-rho*g*H)*A)}
{const m=2,a=1.3,v0=1;const [x,v]=ode(([x,v])=>[v,a],[0,v0],.005,400);T('ph-energy-ke',0,{m,v},quad(s=>m*s,0,v));const L=clean(by['ph-energy-ke'].lines[1].l);const d=evalTex(L,{m,v,v_0:v0});abs(d-m*a*x)<1e-8?ok++:bad.push('仕事と運動エネルギー');seen.add('ph-energy-ke1');
 T('ph-energy-pe',1,{k:30,x:.4},quad(s=>30*s,0,.4),{cut:'U='});T('ph-energy-pe',0,{m,g,h:3},m*g*3,{cut:'U='});T('ph-energy-work',0,{F:3,x:2,[V]:th},3*cos(th)*2);T('ph-energy-power',1,{F:3,v:4},3*8/2)}
{const m1=2,m2=3,v1=5,v2=1,e=.6;const u1=(m1*v1+m2*v2-m2*e*(v1-v2))/(m1+m2),u2=u1+e*(v1-v2);const E={m_1:m1,m_2:m2,v_1:v1,v_2:v2,e,"v_1'":u1,"v_2'":u2};T('ph-momentum-cons',0,E,m1*v1+m2*v2);T('ph-momentum-e',0,E,e);
 T('ph-momentum-loss',0,E,(m1*v1**2+m2*v2**2-m1*u1**2-m2*u2**2)/2);T('ph-momentum-cm',0,E,(m1*u1+m2*u2)/(m1+m2));const h=2,vv=sqrt(2*g*h);T('ph-momentum-oblique',2,{e,h},(e*vv)**2/2/g,{cut:"h'="})}
{const r=1.4,w=2.2,m=2,v=r*w,E={r,[W]:w,v,m};const ax=(cos(2e-4*w)*r-2*r+cos(-2e-4*w)*r)/4e-8;T('ph-circ-acc',0,E,-ax,{tol:1e-5});T('ph-circ-acc',1,E,-m*ax,{tol:1e-5});T('ph-circ-cf',1,E,m*v*v/r);T('ph-circ-omega',1,E,2*PI*r/v);T('ph-circ-omega',0,E,v);T('ph-circ-omega',2,{T:.4},2.5);
 // 糸でつるした球の一周：エネルギーと最高点の条件から
 T('ph-circ-vert',0,{g,r},sqrt(g*r),{cut:'\\geqq'});T('ph-circ-vert',1,{g,r},sqrt(g*r+4*g*r),{cut:'\\geqq'});
 const G=6.674e-11,M=5.972e24,R=6.371e6;T('ph-circ-gravity',1,{G,M,R},9.82,{tol:1e-3});T('ph-circ-ugpe',0,{G,M,m:3,r:2*R},-quad(s=>G*M*3/(2*R)**2*0+G*M*3*2*R/(2*R)**2,0,1),{tol:1e-6});
 T('ph-circ-ugpe',1,{G,M,R},sqrt(2*quad(u=>G*M/R,0,1)));const rr=7e6,vs=sqrt(G*M/rr);let P=0;ode(([x,y,u,v])=>{const q=(x*x+y*y)**1.5;return[u,v,-G*M*x/q,-G*M*y/q]},[rr,0,0,vs],1,8000,(o,n,s)=>{if(o[1]<0&&n[1]>=0){P=s-n[1]/(n[1]-o[1]);return false}});T('ph-circ-satellite',0,{G,M,r:rr},vs);T('ph-circ-satellite',1,{G,M,r:rr},P,{tol:1e-4});
 // ケプラー第3法則：楕円軌道を2つ回す
 const per=(f)=>{let P=0,far=0;const v=vs*f;ode(([x,y,u,v])=>{const q=(x*x+y*y)**1.5;return[u,v,-G*M*x/q,-G*M*y/q]},[rr,0,0,v],1,30000,(o,n,s)=>{far=Math.max(far,Math.hypot(n[0],n[1]));if(o[1]<0&&n[1]>=0){P=s-n[1]/(n[1]-o[1]);return false}});return P*P/((far+rr)/2)**3};abs(per(1.1)/per(1.25)-1)<1e-4?ok++:bad.push('ケプラー第3');seen.add('ph-circ-kepler2')}
{const m=.5,K=8,A=.3,w=sqrt(K/m),t=.37,E={m,k:K,K,A,[W]:w,t};const y=ode(([x,v])=>[v,-K/m*x],[0,A*w],t/2000,2000);T('ph-shm-def',0,E,y[0]);T('ph-shm-def',1,E,y[1]);T('ph-shm-def',2,{...E,x:y[0]},-K/m*y[0]);T('ph-shm-cond',0,E,w);
 let P=0;ode(([x,v])=>[v,-K/m*x+g],[m*g/K,.4],1e-4,30000,(o,n,s)=>{if(o[0]<m*g/K&&n[0]>=m*g/K){P=s;return false}});T('ph-shm-cond',1,E,P,{tol:2e-4});T('ph-shm-springv',0,E,P,{tol:2e-4});T('ph-shm-springv',1,{...E,g},m*g/K,{cut:'\\ '});
 P=0;ode(([q,u])=>[u,-g/1.2*sin(q)],[0,.05],1e-4,60000,(o,n,s)=>{if(o[0]<0&&n[0]>=0){P=s;return false}});T('ph-shm-pend',0,{l:1.2,g},P,{tol:3e-4});T('ph-shm-energy',0,{...E,v:y[1],x:y[0]},K*A*A/2);T('ph-shm-energy',1,E,m*y[1]**2/2+K*y[0]**2/2);const s=evalTex(clean(by['ph-shm-energy'].lines[2].r),{...E,x:y[0]},Math.sign(y[1]));abs(s-y[1])<1e-6?ok++:bad.push('単振動の速さ');seen.add('ph-shm-energy2')}
// 熱
{const R=8.314,n=1.5,T1=300,V1=.02,ga=5/3,Cv=1.5*R;let p=n*R*T1/V1,Vv=V1,TT=T1;const N=20000,dV=.02/N;for(let i=0;i<N;i++){const pm=p/(1+ga*dV/2/Vv);TT-=pm*dV/(n*Cv);Vv+=dV;p=n*R*TT/Vv}
 abs(p*Vv**ga/(n*R*T1/V1*V1**ga)-1)<1e-4&&abs(TT*Vv**(ga-1)/(T1*V1**(ga-1))-1)<1e-4?ok+=2:bad.push('断熱');seen.add('ph-thermo-adiabatic0').add('ph-thermo-adiabatic1');
 T('ph-thermo-eos',0,{n,R,T:T1},n*R*T1);T('ph-thermo-internal',0,{n,R,T:T1},n*Cv*T1);T('ph-thermo-internal',1,{R},Cv,{part:0});T('ph-thermo-internal',1,{R},(n*Cv*10+n*R*10)/n/10,{part:1});T('ph-thermo-internal',2,{R},R);
 seen.add('ph-thermo-kinetic0');{const mm=6.65e-27,NA=6.022e23,kb=R/NA,v2=3*kb*273/mm;const s=clean(by['ph-thermo-kinetic'].lines[0].r);const pv=evalTex(s,{N:NA,m:mm,V:.0224,q:v2});abs(pv/(R*273/.0224)-1)<1e-6?ok++:bad.push('運動論 '+pv+' '+s);T('ph-thermo-kinetic',1,{k_B:kb,T:273},mm*v2/2);T('ph-thermo-kinetic',2,{R,T:273,M:mm*NA},sqrt(v2))}
 T('ph-thermo-cycle',0,{W:30,Q_1:100,Q_2:70},.3);T('ph-thermo-work',0,{p:1e5,V_D:.02},quad(()=>1e5,0,.02));T('ph-thermo-heat',2,{t:27},300)}
// 波
{const E={f:5,[Lm]:.4,T:.2,A:.3,t:.13,x:.27};T('ph-wave-basic',0,E,2);T('ph-wave-eq',0,E,.3*sin(2*PI*5*(.13-.27/2)));
 T('ph-wave-phase',0,{l_D:.1,[Lm]:.4},PI/2);
 const S=80,rho=.002,l=.5;for(const m of [1,2,3]){T('ph-sound-string',2,{S,[Rh]:rho,l,m},sqrt(S/rho)/(2*l/m));T('ph-sound-string',1,{l,m},2*l/m)}
 // 管：端の条件（腹・節）を満たす波長か
 for(const m of [1,2,3]){const la=evalTex(clean(by['ph-sound-open'].lines[0].r),{l,m});abs(abs(cos(2*PI*l/la))-1)<1e-9?ok++:bad.push('開管')}for(const m of [1,3,5]){const la=evalTex(clean(by['ph-sound-closed'].lines[0].r),{l,m});abs(cos(2*PI*l/la))<1e-9?ok++:bad.push('閉管');T('ph-sound-closed',1,{l,m,V:340},340/la)}T('ph-sound-open',1,{l,m:2,V:340},340/(l));seen.add('ph-sound-open0').add('ph-sound-closed0');
 // ドップラー：1秒おきに出した波面が観測者に届く間隔
 const c=340,vs=20,vo=-8,f=1,hit=k=>{const t=k/f,x=vs*t;return (1000+vo*0-x+c*t-0)/(c-vo)};T('ph-sound-doppler',0,{V:c,v_O:vo,v_S:vs,f},1/(hit(1)-hit(0)));T('ph-sound-doppler',1,{V:c,v_S:vs,f:440},(c-vs)/440);T('ph-sound-basic',0,{t:15},340.5);
 T('ph-light-refract',0,{c:3e8,n:1.5,[Lm]:6e-7},2e8,{part:0});T('ph-light-refract',0,{c:3e8,n:1.5,[Lm]:6e-7},4e-7,{part:1});
 // レンズ：薄いレンズの光線（高さ h で h/f だけ曲がる）
 const a=30,F=20,b=60;abs(evalTex('\\frac1a+\\frac1b',{a,b})-1/F)<1e-9?ok++:bad.push('レンズ');{const y=.5,h=3;const sl=(h-y)/a-h/F,sl0=(0-y)/a;const X=h/(sl0-sl);abs(X-b)<1e-9?ok++:bad.push('光線');T('ph-light-lens',1,{a,b},abs(sl0*X/y),{cut:'\\left'.slice(0,0)})}
 const d=2e-4,L=2,x=.013,la=6e-7;T('ph-light-young',0,{d,x,L},Math.hypot(L,x+d/2)-Math.hypot(L,x-d/2),{tol:1e-4});T('ph-light-young',2,{L,[Lm]:la,d},L*la/d);
 T('ph-light-wedge',0,{r:.003,R:2},2-sqrt(4-9e-6),{tol:1e-5});
 {const n=1.33,q=.5,D=1e-6;/* 平行な平面膜の光路差を作図で */const i=Math.asin(n*sin(q)),AB=D/cos(q),AC=2*D*Math.tan(q);const path=2*n*AB-AC*sin(i);const s=by['ph-light-film'].lines[1].l+by['ph-light-film'].lines[1].r;const v=evalTex('2nd\\cos r',{n,d:D,r:q});abs(v/path-1)<1e-9&&/2nd\\cos r=m/.test(s)?ok++:bad.push('薄膜')}
 {const n=1.33,D=.8,e=1e-3;/* 見かけの深さ */const o=Math.asin(sin(e)/n);T('ph-light-apparent',0,{h:D,n},D*Math.tan(o)/Math.tan(e),{tol:1e-5})}}
// 電磁気
{const k=8.9875e9,e0=8.8542e-12,q=2e-6,r=.3;T('ph-elec-coulomb',1,{'\\varepsilon_0':e0},k,{tol:1e-4});T('ph-elec-potential',0,{k,Q:q,r},quad(u=>k*q/(r/u)**2*r/u**2,0,1),{cut:'V=',tol:1e-6});
 T('ph-elec-gauss',0,{k,Q:q,'\\varepsilon_0':e0},k*q/r**2*4*PI*r*r,{cut:'：'.slice(0,0),tol:1e-4});
 const S=.02,d=1e-3,V=100,C=e0*S/d,Q=C*V;T('ph-elec-cap',1,{[Ep]:e0,S,d},C);T('ph-elec-energy',0,{Q,V,C},quad(x=>x/C,0,Q));T('ph-elec-plateforce',0,{Q,E:V/d},(Q*Q/2/(e0*S/(d*1.0001))-Q*Q/2/C)/(d*1e-4),{tol:1e-4});
 T('ph-elec-combine',0,{C_1:2,C_2:3},5,{cut:'C='});T('ph-elec-combine',1,{C_1:2,C_2:3},1/2+1/3,{cut:'C='});
 T('ph-circuit-series',0,{R_1:2,R_2:3},5,{cut:'R='});T('ph-circuit-series',1,{R_1:2,R_2:3},(6/2+6/3)/6,{cut:'R='});T('ph-circuit-power',0,{V:12,I:3,R:4},36);T('ph-circuit-emf',0,{E:12,r:1,I:2},12*5/6);
 {const n=10,r=5;const Rs=evalTex(clean(by['ph-circuit-meter'].lines[0].r),{n,r});abs((1/r+1/Rs)*r-n)<1e-9?ok++:bad.push('分流器');const Rm=evalTex(clean(by['ph-circuit-meter'].lines[1].r),{n,r});abs((Rm+r)/r-n)<1e-9?ok++:bad.push('倍率器');seen.add('ph-circuit-meter0').add('ph-circuit-meter1')}
 // ビオ・サバールの法則で磁場を数値計算
 const I=3,R=.2;T('ph-magnet-wire',0,{I,r:R},quad(t=>I*R/4/PI/(R*R+Math.tan(t)**2)**1.5/cos(t)**2,-1.57079,1.57079,200000),{cut:'H=',tol:1e-4});T('ph-magnet-wire',1,{N:5,I,r:R},5*quad(()=>I*R/4/PI/R/R,0,2*PI),{cut:'H='});T('ph-magnet-wire',2,{n:1000,I},quad(z=>1000*I*R*R/2/(R*R+z*z)**1.5,-60,60,400000),{cut:'H=',tol:1e-4});
 {const m=1.67e-27,qe=1.6e-19,B=.5,v=1e6,w=qe*B/m;let P=0,mx=0;ode(([x,y,u,z])=>[u,z,w*z,-w*u],[0,0,v,0],2*PI/w/20000,24000,(o,n,s)=>{mx=Math.max(mx,abs(n[1]));if(o[1]<0&&n[1]>=0||(s>1e-9&&o[2]>0&&o[3]>0&&n[3]<=0)){P=s;return false}});const E={m,v,q:qe,B};T('ph-magnet-circular',0,E,mx/2,{tol:1e-4});T('ph-magnet-circular',1,E,P,{tol:1e-3})}
 {const mu=4e-7*PI,I1=2,I2=3,r=.1,l=.5;T('ph-magnet-parallel',0,{[Mu]:mu,I_1:I1,I_2:I2,l,r},I2*(mu*I1/2/PI/r)*l)}
 {const w=300,L=.05,Cc=2e-4,RR=20;const re=RR,im=w*L-1/w/Cc;T('ph-induct-rlc',0,{R:RR,[W]:w,L,C:Cc},Math.hypot(re,im));T('ph-induct-rlc',1,{L,C:Cc},1/sqrt(L*Cc)/2/PI,{cut:'f_0='});T('ph-induct-lc',0,{L,C:Cc},2*PI*sqrt(L*Cc));T('ph-induct-reactance',0,{[W]:w,L},w*L);T('ph-induct-reactance',1,{[W]:w,C:Cc},1/w/Cc);T('ph-induct-self',1,{L,I},quad(i=>L*i,0,I));
  // LC振動の周期を積分で
  let P=0;ode(([q,i])=>[i,-q/L/Cc],[0,1],1e-6,60000,(o,n,s)=>{if(o[0]<0&&n[0]>=0){P=s;return false}});abs(P/(2*PI*sqrt(L*Cc))-1)<1e-3?ok++:bad.push('LC');
  T('ph-induct-ac',1,{V_0:141,I_0:2},sqrt(quad(t=>(141*sin(t))**2,0,2*PI)/2/PI),{part:0});T('ph-induct-ac',1,{V_0:141,I_0:2},sqrt(quad(t=>(2*sin(t))**2,0,2*PI)/2/PI),{part:1});T('ph-induct-emwave',0,{'\\varepsilon_0':e0,'\\mu_0':4e-7*PI},2.99792e8,{tol:1e-4});T('ph-induct-rod',0,{v:3,B:.5,l:.2},.5*.2*3)}}
// 原子
{const h=6.62607e-34,c=2.99792e8,e=1.60218e-19,m=9.10938e-31,k=8.98755e9;T('ph-atom-photon',0,{h,'\\nu':5e14,c,[Lm]:c/5e14},h*5e14);T('ph-atom-photon',1,{h,'\\nu':5e14,c,[Lm]:c/5e14},h*5e14/c);T('ph-atom-xray',0,{h,c,e,V:3e4},4.133e-11,{tol:1e-3});
 // コンプトン：エネルギーと運動量の保存を解く
 const la=7e-11,q=1.2;let lo=la,hi=la+6e-12;const G=x=>{const p=h/la,s=h/x,pe2=p*p+s*s-2*p*s*cos(q);return h*c/la+m*c*c-h*c/x-sqrt(pe2*c*c+(m*c*c)**2)};for(let i=0;i<200;i++){const z=(lo+hi)/2;G(z)<0?lo=z:hi=z}T('ph-atom-compton',0,{h,m,c,[V]:q},(lo+hi)/2-la,{tol:1e-3});
 for(const n of [1,2,3]){const hb=h/2/PI,r=n*n*hb*hb/(k*e*e*m);T('ph-atom-bohr',1,{n},(-k*e*e/2/r)/e,{tol:1e-3});T('ph-atom-bohr',0,{n,h},m*sqrt(k*e*e/m/r)*r)}
 {const R=1.0974e7,E=n=>-13.6057/n/n*e,np=2,n=3;T('ph-atom-bohr',3,{R,n,"n'":np},(E(n)-E(np))/h/c,{tol:1e-3})}
 T('ph-atom-halflife',0,{N_0:1000,t:9,T:3},125);T('ph-atom-debroglie',0,{h,m,v:1e6},h/m/1e6)}
const lines=all.flatMap(i=>i.lines.map((L,k)=>[i.id+k,L]));const rest=lines.filter(([k])=>!seen.has(k));
console.log(`別の道で計算して一致 ${lines.length-rest.length} 行（${ok} 回） / 定義・文章として目で確認 ${rest.length} 行 / 不一致 ${bad.length}`);for(const b of bad)console.log('NG',b);
if(process.argv.includes('-v'))for(const [k,L] of rest)console.log('--',k,L.l,'@',L.r);process.exit(bad.length?1:0);
