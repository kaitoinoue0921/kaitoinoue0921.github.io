// 1題を5つの画面でめくる共通の動き。題ごとの図は scene.js が受け持つ
const $=i=>document.getElementById(i),$$=(s,e=document)=>[...e.querySelectorAll(s)],still={matches:matchMedia('(prefers-reduced-motion:reduce)').matches};
// 動きを減らす設定の人には止めた図を見せ、押したときだけ動かす。選んだほうを覚えておく
try{const m=localStorage.getItem('dino-move');if(m)still.matches=m==='0'}catch(e){}
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=t=>{t=cl(t);return t*t*(3-2*t)};
let step=0,choice=-1;const wide=()=>innerWidth>=900,pick=[];
const mine=()=>choice<0?'':'予想：'+pick[choice];
// 数字のつまみを、ボタンを押したときはなめらかに動かす
const glide=(s,z,set)=>{const a=+s.value,at=step;if(still.matches)return set(z);let t0=0;const f=t=>{t0=t0||t;const u=Math.min(1,(t-t0)/900);if(step!==at||!s.isConnected)return;set(lerp(a,z,ss(u)));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
function start(S){const last=HS.length-1;
 const go=n=>{step=cl(n,0,last);const t=$('tpl').content.children;$('L').replaceChildren(...t[step*2].cloneNode(true).childNodes);$('Rr').replaceChildren(...t[step*2+1].cloneNode(true).childNodes);$('h').textContent=HS[step];$('cnt').textContent=(step+1)+' / '+(last+1);
  $('stage').className='stage s'+step;$('pv').disabled=!step;$('nx').hidden=step===last;$('nt').hidden=step!==last;if($('zl'))$('zl').hidden=step!==last;$$('#dots button').forEach((b,i)=>i===step?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
  if(!step)$$('#ch button').forEach((b,i)=>{pick[i]=b.dataset.t;b.setAttribute('aria-pressed',i===choice);b.onclick=()=>{choice=i;go(1);$('h').focus({preventScroll:true})}});
  S.enter()};
 const mo=()=>{$('mo').textContent=still.matches?'▶ 図を動かす':'❚❚ 止める';$('mo').classList.toggle('on',still.matches)};$('mo').onclick=()=>{still.matches=!still.matches;try{localStorage.setItem('dino-move',still.matches?'0':'1')}catch(e){}mo()};mo();
 const mv=d=>{go(step+d);if(!wide())scrollTo(0,0)};
 $('pv').onclick=()=>mv(-1);$('nx').onclick=()=>mv(1);$$('#dots button').forEach(b=>b.onclick=()=>go(+b.dataset.s));
 addEventListener('resize',()=>S.resize&&S.resize());addEventListener('keydown',e=>{if(e.target.matches('input')||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight')go(step+1);if(e.key==='ArrowLeft')go(step-1)});
 let prev=0;const loop=t=>{const dt=Math.min(.05,(t-prev)/1000||0);prev=t;if(!still.matches&&!document.hidden&&S.tick)S.tick(dt);requestAnimationFrame(loop)};
 go(0);requestAnimationFrame(loop);window.__go=go}
