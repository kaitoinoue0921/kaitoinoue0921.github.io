// 見開きをめくる・覚えた・できた。記録の置き場所と項目の名前は、公開中の単元のページ（math/assets/unit.js）と同じ
(function(){var D=document,R=D.documentElement,B=D.body,ch=B.dataset.ch,sps=[].slice.call(D.querySelectorAll('.sp')),nos=[].slice.call(D.querySelectorAll('.no a')),pv=D.getElementById('pv'),nx=D.getElementById('nx'),ps=D.getElementById('ps'),cur=0;
function get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}}function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var SH='sci-sheet-v1-math',NT='math:done',UN='math-unit-v1';
function marks(s){var a=[];(s.dataset.f||'').split(' ').forEach(function(f){if(f)a.push(['s',f])});if(s.dataset.n)a.push(['n',s.dataset.n]);return a}
function got(s){var d=get(SH).done||{},n=get(NT),m=marks(s);return m.length>0&&m.every(function(x){return x[0]==='s'?d[x[1]]:n[x[1]]})}
function setGot(s,on){var h=get(SH),n=get(NT);h.done=h.done||{};marks(s).forEach(function(x){var o=x[0]==='s'?h.done:n;if(on)o[x[1]]=x[0]==='s'?Date.now():1;else delete o[x[1]]});set(SH,h);set(NT,n)}
function res(q){return ((get(UN)[ch]||{})[q.dataset.q]||[])[0]||''}
function setRes(q,r){var u=get(UN);u[ch]=u[ch]||{};if(r)u[ch][q.dataset.q]=[r,Date.now()];else delete u[ch][q.dataset.q];set(UN,u)}
function paint(){sps.forEach(function(s,i){var qs=[].slice.call(s.querySelectorAll('.q')),ng=0,ok=0;qs.forEach(function(q){var r=res(q);if(r==='ng')ng++;if(r==='ok')ok++;[].forEach.call(q.querySelectorAll('.mk button'),function(b){b.setAttribute('aria-pressed',b.dataset.r===r)})});
  var g=s.querySelector('.got'),on=g?got(s):ok>0;if(g)g.setAttribute('aria-pressed',on);nos[i].classList.toggle('ng',ng>0);nos[i].classList.toggle('on',on||ng>0);var m=D.querySelector('[data-m="'+s.id+'"]');if(m)m.textContent=ng?'もう一度 '+ng:on?'覚えた':''})}
function show(i,push){cur=Math.max(0,Math.min(sps.length-1,i));sps.forEach(function(s,k){s.classList.toggle('cur',k===cur)});nos.forEach(function(a,k){if(k===cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  var n=nos[cur].parentNode;n.scrollLeft=nos[cur].offsetLeft-n.clientWidth/2;var t=function(k){return sps[k]?sps[k].dataset.t:''};pv.disabled=!cur;pv.innerHTML='← <i class="s">前</i><span class="t"></span>';pv.lastChild.textContent=t(cur-1);nx.disabled=cur===sps.length-1;nx.innerHTML='<span class="t"></span><i class="s">次</i> →';nx.firstChild.textContent=t(cur+1);ps.textContent=cur?sps[cur].dataset.no+' / '+sps[sps.length-1].dataset.no:'';
  if(push){if(location.hash.slice(1)!==sps[cur].id)location.hash=sps[cur].id;scrollTo(0,0)}}
function route(){var h=location.hash.slice(1),i=sps.findIndex(function(s){return s.id===h});show(i<0?0:i);scrollTo(0,0)}
pv.onclick=function(){show(cur-1,1)};nx.onclick=function(){show(cur+1,1)};addEventListener('hashchange',route);
D.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var s=b.closest('.sp');if(b.classList.contains('got'))setGot(s,b.getAttribute('aria-pressed')!=='true');else if(b.dataset.r)setRes(b.closest('.q'),b.getAttribute('aria-pressed')==='true'?'':b.dataset.r);else return;paint()});
D.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight'&&!nx.disabled)show(cur+1,1);if(e.key==='ArrowLeft'&&!pv.disabled)show(cur-1,1)});
var th=D.getElementById('th');function look(d){R.dataset.theme=d?'dark':'light';th.textContent=d?'明るい表示':'暗い表示'}var kept='';try{kept=localStorage.getItem('look-theme')}catch(e){}look(kept==='dark');th.onclick=function(){var d=R.dataset.theme!=='dark';look(d);try{localStorage.setItem('look-theme',d?'dark':'light')}catch(e){}};
addEventListener('storage',paint);paint();route()})();
