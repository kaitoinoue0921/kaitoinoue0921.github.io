(function(){
  var root=document.documentElement,B=document.body,rec=Rec(B.dataset.subject),book=document.querySelector('.book'),win=document.querySelector('.win'),flow=document.querySelector('.flow');
  var chs=[].slice.call(document.querySelectorAll('.ch')),sel=document.getElementById('sel'),pos=document.getElementById('pos'),prev=document.getElementById('prev'),next=document.getElementById('next');
  var cur=0,page=0,pages=1,step=0,q=function(s,e){return (e||document).querySelectorAll(s)};
  var each=function(l,f){Array.prototype.forEach.call(l,f)};
  function st(){return rec.get().set}
  // 記録
  function paint(ch){var n=0,its=q('.it',ch);each(its,function(it){var on=!!rec.get().done[it.id];it.classList.toggle('done',on);it.querySelector('.ck').setAttribute('aria-checked',on);n+=on});
    ch.classList.toggle('all',n===its.length);ch.querySelector('.cnt').textContent=n?'覚えた '+n+'／全'+its.length:'全'+its.length+'項目';
    var l=rec.laps(ch.id);ch.querySelector('.tally').innerHTML=Tally(l);ch.querySelector('.tally').setAttribute('aria-label',l+'周')}
  // 長い式だけ字を縮める
  function fit(ch){each(q('.ln',ch),function(ln){var w=ln.clientWidth-22;each(ln.children,function(s){var k=s.firstElementChild;if(!k)return;k.style.fontSize='';var ww=k.getBoundingClientRect().width;if(w>0&&ww>w)k.style.fontSize=Math.max(.68,1.1*w/ww-.01)+'em'})})}
  var sheet=function(){return B.classList.contains('sheet')};
  function layout(){
    if(sheet()){flow.removeAttribute('style');each(chs,function(c){c.hidden=false;fit(c)});return}
    each(chs,function(c,i){c.hidden=i!==cur});
    var W=win.clientWidth,two=W>760,gap=two?(book.clientWidth-W):32,cw=two?(W-gap)/2:W;
    flow.style.columnWidth=cw+'px';flow.style.columnGap=gap+'px';flow.style.width=W+'px';fit(chs[cur]);
    step=W+gap;pages=Math.max(1,Math.round((flow.scrollWidth+gap)/step+.24));page=Math.min(page,pages-1);move()}
  function move(){win.scrollLeft=0;win.scrollTop=0;flow.style.transform='translateX('+(-page*step)+'px)';
    each(q('.it',chs[cur]),function(it){var x=it.offsetLeft-flow.offsetLeft;it.inert=x<page*step-2||x>=(page+1)*step-2});
    pos.innerHTML='<b>'+chs[cur].dataset.name+'</b><br>'+(page+1)+'／'+pages+(win.clientWidth>760?' 見開き':' ページ');
    prev.disabled=!cur&&!page;next.disabled=cur===chs.length-1&&page===pages-1;
    prev.textContent=page?'← 前へ':'← 前の章';next.textContent=page<pages-1?'次へ →':'次の章 →';sel.value=chs[cur].id}
  function go(c,p,keep){cur=c;page=p||0;layout();if(p==='end'){page=pages-1;move()}if(!keep)history.replaceState(null,'','#'+chs[cur].id)}
  function fwd(){if(page<pages-1){page++;move()}else if(cur<chs.length-1)go(cur+1,0)}
  function back(){if(page){page--;move()}else if(cur)go(cur-1,'end')}
  function show(e){if(e&&e.offsetParent&&e.classList.contains('it')){page=Math.min(pages-1,Math.max(0,Math.floor((e.offsetLeft-flow.offsetLeft+2)/step)));move()}}
  function open(id){var e=id&&document.getElementById(id);if(!e)return false;var c=e.closest('.ch');if(!c)return false;
    if(sheet()){e.scrollIntoView();return true}cur=chs.indexOf(c);page=0;layout();if(e!==c){show(e);e.querySelector('.ck').focus({preventScroll:true})}return true}
  // 切り替え
  function press(id,cls,on){var b=document.getElementById(id);b.setAttribute('aria-pressed',on);B.classList.toggle(cls,on)}
  function apply(){press('t-hide','hide',!!st().hide);press('t-todo','todo',!!st().todo);press('t-sheet','sheet',!!st().sheet);
    each(q('.ln .r'),function(r){r.classList.remove('open');if(st().hide){r.tabIndex=0;r.setAttribute('role','button');r.setAttribute('aria-label','隠した式を見る')}else{r.removeAttribute('tabindex');r.removeAttribute('role');r.removeAttribute('aria-label')}});layout()}
  [['t-hide','hide'],['t-todo','todo'],['t-sheet','sheet']].forEach(function(a){document.getElementById(a[0]).onclick=function(){var its=[].slice.call(q('.it',chs[cur])).filter(function(i){return i.offsetParent&&!i.inert}),keep=(its[0]||chs[cur]).id;if(a[1]==='sheet')keep=chs[cur].id;st()[a[1]]=!st()[a[1]];rec.save();page=0;apply();if(a[1]==='sheet'){if(sheet())document.getElementById(keep).scrollIntoView();else scrollTo(0,0)}else if(!sheet())show(document.getElementById(keep))}});
  document.getElementById('t-print').onclick=function(){print()};
  addEventListener('beforeprint',function(){each(chs,function(c){c.hidden=false});flow.removeAttribute('style');each(q('.it'),function(i){i.inert=false});each(q('.ln .katex,.ln>span>*'),function(k){k.style.fontSize=''})});
  addEventListener('afterprint',layout);
  prev.onclick=back;next.onclick=fwd;sel.onchange=function(){if(sheet())document.getElementById(sel.value).scrollIntoView();else go(chs.findIndex(function(c){return c.id===sel.value}),0)};
  flow.addEventListener('click',function(e){var r=e.target.closest('.r'),k=e.target.closest('.ck'),l=e.target.closest('.lapb');
    if(r&&st().hide&&!e.target.closest('a')){r.classList.toggle('open');return}
    if(k){rec.toggle(k.closest('.it').id);paint(k.closest('.ch'));return}
    if(l){var c=l.closest('.ch');if(l.dataset.u){rec.unlap(c.id);l.dataset.u='';l.textContent='1周した'}else{rec.lap(c.id);l.dataset.u='1';l.textContent='取り消す';setTimeout(function(){if(l.dataset.u){l.dataset.u='';l.textContent='1周した'}},6000)}paint(c)}});
  addEventListener('keydown',function(e){if(e.target.matches('select,input'))return;if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('r')){e.preventDefault();e.target.classList.toggle('open');return}
    if(sheet()||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight'){fwd();e.preventDefault()}if(e.key==='ArrowLeft'){back();e.preventDefault()}});
  var tx=null,ty;win.addEventListener('touchstart',function(e){tx=e.touches.length===1?e.touches[0].clientX:null;ty=e.touches[0].clientY},{passive:true});
  win.addEventListener('touchend',function(e){if(tx===null||sheet())return;var dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy)){dx<0?fwd():back()}tx=null},{passive:true});
  var t,lw=0,lh=0;addEventListener('resize',function(){if(innerWidth===lw&&Math.abs(innerHeight-lh)<2)return;lw=innerWidth;lh=innerHeight;clearTimeout(t);t=setTimeout(layout,120)});
  win.addEventListener('scroll',function(){if(!sheet()&&win.scrollLeft){win.scrollLeft=0}});
  addEventListener('hashchange',function(){open(location.hash.slice(1))});
  addEventListener('storage',function(){rec.reload();chs.forEach(paint)});
  chs.forEach(paint);apply();if(!open(decodeURIComponent(location.hash.slice(1))))go(0,0,true);
  if(document.fonts)document.fonts.ready.then(function(){var h=location.hash.slice(1);layout();if(h)open(h)});
})();
