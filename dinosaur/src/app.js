{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const wide=matchMedia('(min-width:1000px)');
// 広い画面では左の図が答えの図に入れ替わり、狭い画面では答えの文の中に図が入る
const place=()=>$$('.page[data-q]').forEach(p=>{const f=$('.afig',p),open=p.classList.contains('open');
  if(wide.matches){$('.left',p).append(f);$('.qfig',p).hidden=open}else{$('.lead',p).after(f);$('.qfig',p).hidden=false}});
const nest=t=>{const n=nestSvg(t);$('#nest').innerHTML=n.top;$('#side').innerHTML=n.side;const kg=Math.round(50*Math.pow(40,t)/10)*10;$('#kg').textContent=kg>=1000?'約'+(kg/1000).toFixed(1).replace('.0','')+'トン':'約'+kg+'kg';$('#nl').textContent=n.lab};
const show=()=>{const id=location.hash.slice(1);if(DEEP.includes(id)){location.replace('/dinosaur/'+id+'/');return}const ps=$$('.page');const p=ps.find(x=>x.id==='p-'+id)||ps[0];ps.forEach(x=>x.hidden=x!==p);scrollTo(0,0)};
$$('.page[data-q]').forEach(p=>{const cs=$$('.ch button',p),ok=+p.dataset.ok;
  cs.forEach((b,i)=>b.addEventListener('click',()=>{p.classList.add('open');$('.askbox',p).hidden=true;$('.ans',p).hidden=false;$('.afig',p).hidden=false;
    $('.mine',p).textContent=(i===ok?'予想どおり：':'予想は「'+b.dataset.t+'」。答えは：');place();
    if(!wide.matches)$('.ans',p).scrollIntoView({block:'start',behavior:'smooth'})}));
  $('.again',p).addEventListener('click',()=>{p.classList.remove('open');$('.askbox',p).hidden=false;$('.ans',p).hidden=true;$('.afig',p).hidden=true;place()})});
$$('.ctl[data-k]').forEach(c=>{const f=$('#'+c.dataset.for);$$('button',c).forEach((b,i)=>b.addEventListener('click',()=>{f.classList.toggle(c.dataset.k,i===1);$$('button',c).forEach(x=>x.setAttribute('aria-pressed',x===b))}))});
const sl=$('#sl');sl.addEventListener('input',()=>nest(+sl.value/100));nest(1);
wide.addEventListener('change',place);place();addEventListener('hashchange',show);show();}
