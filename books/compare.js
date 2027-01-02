// 比較表の並び替えと、選んだ本だけの表示。選択は保存しない
(function(){
  var t=document.getElementById('tbl'),b=t.tBodies[0],tr=[].slice.call(b.rows),only=document.getElementById('only'),rs=document.getElementById('reset'),pk=document.getElementById('picked'),on=false;
  function draw(){
    var n=0;
    tr.forEach(function(r){var c=r.querySelector('input').checked;if(c)n++;r.classList.toggle('on',c);var a=document.querySelector('.fig a[data-id="'+r.dataset.id+'"]');if(a)a.classList.toggle('on',c)});
    if(!n)on=false;
    tr.forEach(function(r){r.hidden=on&&!r.classList.contains('on')});
    only.disabled=rs.disabled=!n;only.setAttribute('aria-pressed',on);only.textContent=on?'24冊すべてに戻す':'選んだ本だけにする';
    pk.textContent=n?n+'冊を選んでいます。図でも黒く示しています。':'左の四角で本を選べます。';
  }
  b.addEventListener('change',draw);
  only.onclick=function(){on=!on;draw()};
  rs.onclick=function(){tr.forEach(function(r){r.querySelector('input').checked=false});draw()};
  t.tHead.addEventListener('click',function(e){
    var k=e.target.dataset.k;if(!k)return;var h=e.target.parentNode,d=h.getAttribute('aria-sort')==='ascending'?-1:1;
    t.tHead.querySelectorAll('[aria-sort]').forEach(function(x){x.setAttribute('aria-sort','none')});h.setAttribute('aria-sort',d>0?'ascending':'descending');
    tr.slice().sort(function(x,y){x=x.dataset;y=y.dataset;return d*(k==='new'?x['new'].localeCompare(y['new']):x[k]-y[k])||x.rank-y.rank}).forEach(function(x){b.append(x)});
  });
})();
