// 単元のページ：項目をめくる・覚えた・もう一度。「覚えた」は公式一覧・ノート・パターン図鑑の印とそろえる
(function(){var B=document.body,ch=B.dataset.ch,sub=B.dataset.subject,D=document,its=[].slice.call(D.querySelectorAll('.it')),links=[].slice.call(D.querySelectorAll('.rail li a')),ag=D.getElementById('again'),pv=D.getElementById('pv'),nx=D.getElementById('nx'),cur=0;
D.documentElement.classList.add('js');
function get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var SH='sci-sheet-v1-'+sub,NT=sub+':done',PT=sub+'-pat-'+B.dataset.pat,UN=sub+'-unit-v1',GD='juken-guide:review:v1:';
function day(n){var d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
// ひとつの項目に当たる印：[保存先, 項目id]
function marks(it){var a=[];it.dataset.f.split(' ').forEach(function(f){if(f)a.push(['s',f])});if(it.dataset.n)a.push(['n',it.dataset.n]);if(it.dataset.p)a.push(['p',it.dataset.p]);return a}
function got(it){var s=get(SH).done||{},n=get(NT),p=get(PT),m=marks(it),k=m.filter(function(x){return x[0]==='s'?s[x[1]]:x[0]==='n'?n[x[1]]:p[x[1]]}).length;return k===m.length?1:k?.5:0}
function setGot(it,on){var s=get(SH),n=get(NT),p=get(PT);s.done=s.done||{};marks(it).forEach(function(x){var o=x[0]==='s'?s.done:x[0]==='n'?n:p;if(on)o[x[1]]=x[0]==='s'?Date.now():x[0]==='n'?1:true;else delete o[x[1]]});set(SH,s);set(NT,n);set(PT,p)}
function qs(it){return [].slice.call(it.querySelectorAll('.q'))}
function res(q){var id=q.dataset.q,r=((get(UN)[ch]||{})[id]||[])[0]||'';if(id.slice(0,2)==='g:'){var g=get(GD+id.slice(2)).result;if(g)r=g==='retry'?'ng':'ok'}return r}
function setRes(q,r){var id=q.dataset.q,u=get(UN);u[ch]=u[ch]||{};if(r)u[ch][id]=[r,Date.now()];else delete u[ch][id];set(UN,u);
  if(id.slice(0,2)==='g:'){var i=id.slice(2),g=get(GD+i);if(r||g.result){g.id=i;g.title=q.dataset.title;g.subject='数学';g.unit=q.dataset.unit;g.anchor='/juken/guide/'+sub+'/'+i+'/';
    if(r==='ng'){g.stage=-1;g.result='retry';g.due=day(1)}else if(r==='ok'){g.result='recall';g.stage=0;g.due=day(1)}else{delete g.result;delete g.due}
    if(g.due||g.memo||g.result==='retry')set(GD+i,g);else try{localStorage.removeItem(GD+i)}catch(e){}}}}
function paint(){var n=0;its.forEach(function(it,i){var g=got(it),bad=0;qs(it).forEach(function(q){var r=res(q);q.classList.toggle('ng',r==='ng');if(r==='ng')bad++;[].forEach.call(q.querySelectorAll('.mk button'),function(b){b.setAttribute('aria-pressed',b.dataset.r===r)})});n+=bad;
    it.querySelector('.got').setAttribute('aria-pressed',g===1?'true':g?'mixed':'false');links[i].classList.toggle('on',g===1&&!bad);links[i].classList.toggle('ng',bad>0)});
  ag.querySelector('span').textContent=n?'（'+n+'）':'';ag.disabled=!n&&ag.getAttribute('aria-pressed')!=='true'}
function show(i,push){cur=Math.max(0,Math.min(its.length-1,i));its.forEach(function(it,k){it.classList.toggle('cur',k===cur)});links.forEach(function(a,k){if(k===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  var t=function(k){return its[k]?its[k].querySelector('h2').textContent:''};pv.disabled=!cur;pv.textContent='← '+t(cur-1);nx.disabled=cur===its.length-1;nx.textContent=t(cur+1)+' →';D.getElementById('ps').textContent=(cur+1)+' / '+its.length;
  if(push){history.pushState(null,'','#'+its[cur].id);scrollTo(0,0)}}
function again(on){ag.setAttribute('aria-pressed',on);B.classList.toggle('ag',on);var n=0;its.forEach(function(it){var k=0;qs(it).forEach(function(q){var b=on&&res(q)==='ng';q.classList.toggle('keep',b);if(b){k++;q.querySelector('details').open=false}});it.classList.toggle('has',k>0);n+=k});D.querySelector('.none').hidden=!on||n>0;paint()}
function route(){var h=location.hash.slice(1);if(h==='again'){show(cur);again(true);return}again(false);var i=its.findIndex(function(x){return x.id===h||(h&&x.dataset.f.split(' ').indexOf(h)>=0)});if(i<0&&!h)i=its.findIndex(function(x){return got(x)!==1});show(i<0?0:i)}
pv.onclick=function(){show(cur-1,1)};nx.onclick=function(){show(cur+1,1)};
links.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();again(false);show(i,1)})});
ag.onclick=function(){var on=ag.getAttribute('aria-pressed')!=='true';history.pushState(null,'',on?'#again':'#'+its[cur].id);again(on);scrollTo(0,0)};
D.querySelector('main').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('got')){var it=b.closest('.it');setGot(it,b.getAttribute('aria-pressed')!=='true');paint()}
  else if(b.dataset.r){var q=b.closest('.q');setRes(q,b.getAttribute('aria-pressed')==='true'?'':b.dataset.r);paint()}});
D.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey||B.classList.contains('ag')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'&&!nx.disabled)show(cur+1,1);if(e.key==='ArrowLeft'&&!pv.disabled)show(cur-1,1)});
addEventListener('popstate',route);addEventListener('hashchange',route);addEventListener('storage',paint);addEventListener('pageshow',function(e){if(e.persisted)paint()});
route();paint()})();
