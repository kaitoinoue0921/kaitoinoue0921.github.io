// 単元のページの見開き：めくる・覚えた・できた・もう一度だけ。記録の置き場所と名前は unit.js と同じ。演習は問い番号 x:<名前> で同じ所に残す
(function(){var D=document,R=D.documentElement,B=D.body,ch=B.dataset.ch,sub=B.dataset.subject,L=function(q,r){return [].slice.call((r||D).querySelectorAll(q))},$=function(i){return D.getElementById(i)},sps=L('.sp'),nos=L('.no a'),pv=$('pv'),nx=$('nx'),ag=$('again'),bk=$('bk'),cur=0;
function get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var SH='sci-sheet-v1-'+sub,NT=sub+':done',PT=sub+'-pat-'+B.dataset.pat,UN=sub+'-unit-v1',GD='juken-guide:review:v1:';
function day(n){var d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
// ひとつの項目に当たる印：[保存先, 項目id]
function marks(s){var a=[];(s.dataset.f||'').split(' ').forEach(function(f){if(f)a.push(['s',f])});if(s.dataset.n)a.push(['n',s.dataset.n]);if(s.dataset.p)a.push(['p',s.dataset.p]);return a}
function got(it){var s=get(SH).done||{},n=get(NT),p=get(PT),m=marks(it),k=m.filter(function(x){return x[0]==='s'?s[x[1]]:x[0]==='n'?n[x[1]]:p[x[1]]}).length;return m.length&&k===m.length?1:k?.5:0}
function setGot(it,on){var s=get(SH),n=get(NT),p=get(PT);s.done=s.done||{};marks(it).forEach(function(x){var o=x[0]==='s'?s.done:x[0]==='n'?n:p;if(on)o[x[1]]=x[0]==='s'?Date.now():x[0]==='n'?1:true;else delete o[x[1]]});set(SH,s);set(NT,n);if(B.dataset.pat)set(PT,p)}
function res(q){var id=q.dataset.q,r=((get(UN)[ch]||{})[id]||[])[0]||'';if(id.slice(0,2)==='g:'){var g=get(GD+id.slice(2)).result;if(g)r=g==='retry'?'ng':'ok'}return r}
function setRes(q,r){var id=q.dataset.q,u=get(UN);u[ch]=u[ch]||{};if(r)u[ch][id]=[r,Date.now()];else delete u[ch][id];set(UN,u);
  if(id.slice(0,2)==='g:'){var i=id.slice(2),g=get(GD+i);if(r||g.result){g.id=i;g.title=q.dataset.title;g.subject='数学';g.unit=q.dataset.unit;g.anchor='/juken/guide/'+sub+'/'+i+'/';
    if(r==='ng'){g.stage=-1;g.result='retry';g.due=day(1)}else if(r==='ok'){g.result='recall';g.stage=0;g.due=day(1)}else{delete g.result;delete g.due}
    if(g.due||g.memo||g.result==='retry')set(GD+i,g);else try{localStorage.removeItem(GD+i)}catch(e){}}}}
function paint(){var all=0;sps.forEach(function(s,i){var ng=0,ok=0;L('.q',s).forEach(function(q){var r=res(q);if(r==='ng')ng++;if(r==='ok')ok++;L('.mk button',q).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.r===r)})});all+=ng;
    var b=s.querySelector('.got'),g=b?got(s):0,on=b?g===1:ok>0;if(b)b.setAttribute('aria-pressed',g===1?'true':g?'mixed':'false');nos[i].classList.toggle('ng',ng>0);nos[i].classList.toggle('on',on||ng>0);
    var m=D.querySelector('[data-m="'+s.id+'"]');if(m)m.textContent=ng?'もう一度 '+ng:on?'覚えた':''});
  ag.querySelector('span').textContent=all?'（'+all+'）':'';ag.disabled=!all}
function show(i,push){cur=Math.max(0,Math.min(sps.length-1,i));sps.forEach(function(s,k){s.classList.toggle('cur',k===cur)});nos.forEach(function(a,k){if(k===cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  var n=nos[cur].parentNode,t=function(k){return sps[k]?sps[k].dataset.t:''};n.scrollLeft=nos[cur].offsetLeft-n.offsetLeft-n.clientWidth/2+20;
  pv.disabled=!cur;pv.innerHTML='← <i class="s">前</i><span class="t"></span>';pv.lastChild.textContent=t(cur-1);nx.disabled=cur===sps.length-1;nx.innerHTML='<span class="t"></span><i class="s">次</i> →';nx.firstChild.textContent=t(cur+1);$('ps').textContent=cur?sps[cur].dataset.no+' / '+sps[sps.length-1].dataset.no:'';
  if(push){history.pushState(null,'','#'+sps[cur].id);scrollTo(0,0)}}
function again(on){B.classList.toggle('ag',on);bk.hidden=!on;var n=0;sps.forEach(function(s){var k=0;L('.q',s).forEach(function(q){var b=on&&res(q)==='ng';q.classList.toggle('keep',b);if(b){k++;var d=q.querySelector('details');if(d)d.open=false}});s.classList.toggle('has',k>0);n+=k});D.querySelector('.none').hidden=!on||n>0}
function route(){var h=location.hash.slice(1);if(h==='again'){show(0);again(true);return}again(false);var i=sps.findIndex(function(s){return s.id===h});if(i<0&&h)i=sps.findIndex(function(s){return (s.dataset.f||'').split(' ').indexOf(h)>=0});show(Math.max(0,i))}
pv.onclick=function(){show(cur-1,1)};nx.onclick=function(){show(cur+1,1)};ag.onclick=function(){location.hash='again';scrollTo(0,0)};bk.onclick=function(){location.hash='top';scrollTo(0,0)};
D.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(a){var h=a.getAttribute('href').slice(1),i=sps.findIndex(function(s){return s.id===h});if(i>=0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();again(false);show(i,1)}return}
  var b=e.target.closest('button');if(!b)return;if(b.classList.contains('got'))setGot(b.closest('.sp'),b.getAttribute('aria-pressed')!=='true');else if(b.dataset.r)setRes(b.closest('.q'),b.getAttribute('aria-pressed')==='true'?'':b.dataset.r);else return;paint()});
D.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||B.classList.contains('ag')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'&&!nx.disabled)show(cur+1,1);if(e.key==='ArrowLeft'&&!pv.disabled)show(cur-1,1)});
var th=$('th');function look(){th.textContent=R.dataset.theme==='dark'?'明るい表示':'暗い表示'}look();th.onclick=function(){if(R.dataset.theme==='dark')delete R.dataset.theme;else R.dataset.theme='dark';look();try{localStorage.setItem('look-theme',R.dataset.theme||'light')}catch(e){}};
addEventListener('popstate',route);addEventListener('hashchange',route);addEventListener('storage',paint);addEventListener('pageshow',function(e){if(e.persisted)paint()});
paint();route()})();
/* 合言葉を設定した端末だけ、印をほかの端末とそろえる（/juken/sync/） */
(function(){try{if(/^http/.test(location.protocol)&&localStorage.getItem('marks-sync:v1')){var s=document.createElement('script');s.src='/assets/marks.js';document.head.appendChild(s)}}catch(e){}})();
