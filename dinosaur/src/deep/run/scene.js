$('rex').innerHTML=R.markup();const key={};$('rex').querySelectorAll('[data-k]').forEach(e=>key[e.dataset.k]=e);
// 遠くの木と、足もとのシダ
const rnd=(s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296)(7);
let bg='';for(let i=0;i<20;i++){const x=i*169+rnd()*90,h=120+rnd()*170,w=h*(.2+rnd()*.05),n=7,L=[],Q=[];for(let k=0;k<n;k++){const y=-h*(.12+.84*k/n),ww=w*(1-k/n)*(.88+rnd()*.24),y2=-h*(.12+.84*(k+1)/n);L.push([x-ww,y+h*.03],[x-ww*.38,y2+h*.02]);Q.push([x+ww,y+h*.03],[x+ww*.38,y2+h*.02])}
 bg+=`<path d="M${[...L,[x,-h],...Q.reverse()].map(p=>p[0].toFixed(0)+' '+p[1].toFixed(0)).join('L')}ZM${(x-w*.09).toFixed(0)} 0V${(-h*.2).toFixed(0)}H${(x+w*.09).toFixed(0)}V0Z" class="tree"/>`}
const BW=20*169;$('bgd').innerHTML=`<g>${bg}</g><g transform="translate(${BW} 0)">${bg}</g>`;
let tk='',fn='';const TW=4000;for(let i=0;i<40;i++)tk+=`<path d="M${i*100} 0v${i%5?7:14}" class="tk"/>`;for(let i=0;i<11;i++){const x=120+i*360+rnd()*150,h=24+rnd()*22;for(let k=-3;k<4;k++)fn+=`<path d="M${x.toFixed(0)} 0q${k*4} ${(-h*(1-Math.abs(k)*.1)).toFixed(0)} ${k*13} ${(-h*(1.05-Math.abs(k)*.22)).toFixed(0)}" class="fern"/>`}
$('tk').innerHTML=`<g>${tk}</g><g transform="translate(${TW} 0)">${tk}</g>`;$('fn').innerHTML=`<g>${fn}</g><g transform="translate(${TW} 0)">${fn}</g>`;
let v=1.28,ph=.12,dist=0,slow=1,scale=1;
const put=()=>{const f=R.frame(v,ph);for(const k in f.o){const e=key[k];for(const a in f.o[k])e.setAttribute(a,f.o[k][a])}
 $('rex').setAttribute('transform',`scale(${100*scale} ${-100*scale})`);
 const run=f.g.run,over=v>5.56,br=v>7.55;
 $('rex').classList.toggle('broke',br&&f.A.stance);
 $('rex').style.setProperty('--hot',br?'#b3261e':over?'#d2502a':'#e0912a');
 $('tk').setAttribute('transform',`translate(${(-1500-(dist*100*scale)%TW).toFixed(1)} 0)`);$('fn').setAttribute('transform',$('tk').getAttribute('transform'));$('bgd').setAttribute('transform',`translate(${(-900-(dist*22)%BW).toFixed(1)} 0)`);
 let h='';if(over)for(const l of[f.A,f.B])if(l.stance&&l.u<.32){const x=(l.f[0]+.2)*100*scale,k=(1-l.u/.32);for(const[a,r]of[[-70,1],[-35,1.15],[215,1.15],[250,1]]){const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);const r0=52+30*(1-k),r1=r0+34*r*k*(.6+run*.6);h+=`<path d="M${(x+c*r0*1.5).toFixed(1)} ${(-8+s*r0*.45).toFixed(1)}L${(x+c*r1*1.5).toFixed(1)} ${(-8+s*r1*.45).toFixed(1)}" class="hitl" opacity="${k.toFixed(2)}"/>`}}
 $('hit').innerHTML=step===4||step===0?'':h;
 const pl=$('play');if(pl)pl.setAttribute('x1',40+480*(((ph*1)%1))),pl.setAttribute('x2',40+480*(ph%1));};
const hud=()=>{const k=Math.round(v*3.6),g=R.gait(v),over=v>5.56,br=v>7.55;$('km').textContent=k;$('mode').textContent=v<2?'ふだんの歩き':!over?'速歩き':br?'走り（計算上の最高）':'走り';
 $('fill').style.width=(br?76:over?lerp(44,60,cl((v-5.56)/2,0,1)):lerp(17,34,(v-1.28)/4.22))+'%';$('gauge').classList.toggle('over',over);
 if(step===1)$('say').textContent=br?'2トンを超えた。骨がこわれる目安に届いてしまう。':over?'体が浮いた。着地のたびに、力がはね上がる。':v>4.6?'速歩きの限界に近い。力は、ゆとりの限度いっぱい。':v>1.5?'まだ大丈夫。どちらかの足が、いつも地面にある。':'つまみを右へ動かして、オレンジ色の「足の甲の骨」を見てみよう。'};
const V=x=>x<=66?lerp(1.28,5.5,x/66):lerp(5.5,7.7,(x-66)/34);
// 足が地面についている時間の帯
const bars=()=>{const g=R.gait(v),X=p=>40+480*p,bar=(y,s)=>{let o='';for(const k of[-1,0,1]){const a=cl(s+k,0,1),b=cl(s+k+g.duty,0,1);if(b>a)o+=`<rect x="${X(a)}" y="${y}" width="${480*(b-a)}" height="20" fill="${y<30?'#161616':'#9a978f'}"/>`}return o};
 let air='';if(g.duty<.5)for(const a of[g.duty,g.duty+.5])air+=`<rect x="${X(a)}" y="4" width="${480*(.5-g.duty)}" height="62" class="ab"/><text x="${X(a+(.5-g.duty)/2)}" y="84" text-anchor="middle" class="air">浮く</text>`;
 $('gd').innerHTML=`<svg viewBox="0 0 530 92" role="img" aria-label="${g.duty<.5?'両足が地面から離れる時間がある':'いつもどちらかの足が地面についている'}">${air}<text x="0" y="24">右足</text><text x="0" y="56">左足</text>${bar(10,0)}${bar(42,.5)}${g.duty>=.5?'<text x="280" y="84" text-anchor="middle">帯が重なり、すき間がない（帯＝足が地面についている時間）</text>':''}<line id="play" y1="2" y2="68" stroke="#e0912a" stroke-width="3"/></svg>`};
const iso=(k)=>{const s=26*k,c=.866,o=[60,88],p=(x,y,z)=>[o[0]+(x-y)*c*s,o[1]+(x+y)*.5*s-z*s*1.0].map(n=>n.toFixed(1)).join(' ');let q='';const f=(a,b,d,e,fill)=>`<path d="M${a}L${b}L${d}L${e}Z" fill="${fill}" stroke="#fff" stroke-width="1.2"/>`;const n=k>1.96?2:1,u=1/n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){q+=f(p(i*u-.5,j*u-.5,1),p((i+1)*u-.5,j*u-.5,1),p((i+1)*u-.5,(j+1)*u-.5,1),p(i*u-.5,(j+1)*u-.5,1),'#6b6b6b');q+=f(p(i*u-.5,.5,j*u),p((i+1)*u-.5,.5,j*u),p((i+1)*u-.5,.5,(j+1)*u),p(i*u-.5,.5,(j+1)*u),'#161616');q+=f(p(.5,i*u-.5,j*u),p(.5,(i+1)*u-.5,j*u),p(.5,(i+1)*u-.5,(j+1)*u),p(.5,i*u-.5,(j+1)*u),'#3a3a3a')}return q};
const size=k=>{scale=k/2;$('cube').innerHTML=iso(k);const r=26*k;$('disc').innerHTML=`<circle cx="60" cy="60" r="${r.toFixed(1)}" fill="#e0912a" stroke="#161616" stroke-width="1.5"/><circle cx="60" cy="60" r="${(r*.36).toFixed(1)}" fill="#fff" stroke="#161616" stroke-width="1.2"/>`;
 const h=36*k;$('load').innerHTML=`<rect x="34" y="${(92-h).toFixed(1)}" width="52" height="${h.toFixed(1)}" fill="#161616"/><path d="M34 56h52" stroke="#fff" stroke-width="${k>1.02?1.5:0}" stroke-dasharray="4 3"/><rect x="34" y="92" width="52" height="16" fill="${k>1.7?'#b3261e':'#e0912a'}" stroke="#161616" stroke-width="1.5"/>`;
 const f=n=>(Math.abs(n-Math.round(n))<.02?Math.round(n):n.toFixed(1))+'倍';$('n3').textContent=f(k**3);$('n2').textContent=f(k*k);$('n1').textContent=f(k);
 $('ks').textContent=k<1.02?'今は、おとな（うすい影）の半分の大きさ。体重は約0.9トン。':k>1.98?'おとなの大きさ。体重は約7.2トン。骨には、半分の大きさのときの2倍の重さがかかる。':'体重は約'+(7.2*(k/2)**3).toFixed(1)+'トン。';
 put()};
const view=()=>{const w=innerWidth<900;$('sv').setAttribute('viewBox',step===4?(w?'-540 -430 2070 640':'-790 -430 3000 560'):w?'-330 -440 910 490':'-780 -440 1380 490')};
const cap=()=>{const w=innerWidth<900,z=w?74:36,o=w?-700:0;$('cap').innerHTML=step===4?[[0,'ティラノサウルス','約20km/h（計算）'],[880,w?'':'トリケラトプス',w?'':'不明'],[1620+o,'アフリカゾウ','約25km/h'],[2090+o,'人','24km/h']].map(a=>`<text x="${a[0]}" y="${z+14}" text-anchor="middle" style="font-size:${z}px"><tspan class="nm">${a[1]}</tspan><tspan x="${a[0]}" dy="1.35em">${a[2]}</tspan></text>`).join(''):''};
const enter=()=>{
 scale=1;slow=1;v=1.28;$('ghost').innerHTML='';view();cap();
 if(step===1){const s=$('v'),set=x=>{s.value=x;v=V(+x);s.setAttribute('aria-valuetext','時速'+Math.round(v*3.6)+'キロ');hud();if(still.matches)pose()};s.oninput=()=>set(+s.value);document.querySelectorAll('.tick button').forEach(b=>b.onclick=()=>{const a=+s.value,z=+b.dataset.v;if(still.matches)return set(z);let t0=0;const f=t=>{t0=t0||t;const u=Math.min(1,(t-t0)/900);if(step!==1)return;set(lerp(a,z,u));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
  $('mine').textContent=mine();set(0)}
 if(step===2){$('fb').textContent=['予想より、ずっと遅い。','速さは人に近い。でも、走ってはいない。','予想どおり。'][choice]||'';$('fb').hidden=choice<0;slow=.3;const set=g=>{v=g?7.7:5.0;ph=g?.42:.1;document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.g===g)));document.querySelectorAll('[data-hi]').forEach(l=>l.classList.toggle('dim',+l.dataset.hi!==g));bars();hud();put()};document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>set(+b.dataset.g));set(1)}
 if(step===3){v=2.2;slow=.6;const k=$('k');k.oninput=()=>size(1+k.value/100);ph=.12;put();$('ghost').innerHTML='<g class="rex" transform="scale(100 -100)">'+$('rex').innerHTML+'</g>';$('ghost').querySelectorAll('.crack').forEach(e=>e.remove());size(1)}
 hud();put()};
const pose=()=>{ph=v>5.56?.44:.12;put()};
const tick=dt=>{const g=R.gait(v);ph=(ph+dt*slow/g.T)%1;dist+=v*dt*slow/(step===3?scale:1);put()};
start({enter:()=>{enter();if(still.matches&&step!==2)pose()},resize:()=>{view();cap()},tick});
