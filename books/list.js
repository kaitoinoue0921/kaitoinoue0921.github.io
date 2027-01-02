// 24冊の絞り込みと並び替え。条件はURLにだけ持ち、端末には何も残さない
(function(){
  function kata(t){return t.normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g,function(x){return String.fromCharCode(x.charCodeAt(0)+96)})}
  var $=function(i){return document.getElementById(i)},ul=$('list'),li=[].slice.call(ul.children),q=$('q'),c=$('c'),l=$('l'),s=$('s');
  function run(push){
    var w=kata(q.value).split(/\s+/).filter(Boolean),n=0;
    li.forEach(function(x){var d=x.dataset;x.k=x.k||kata(d.t);var ok=(!c.value||d.c===c.value)&&(!l.value||d.l.split(' ').indexOf(l.value)>=0)&&w.every(function(t){return x.k.indexOf(t)>=0});x.hidden=!ok;if(ok)n++});
    var k=s.value;
    li.slice().sort(function(a,b){var x=a.dataset,y=b.dataset;return(k==='new'?y['new'].localeCompare(x['new']):x[k]-y[k])||x.rank-y.rank}).forEach(function(x){ul.append(x)});
    $('n').textContent=n+'冊';$('none').hidden=n>0;$('clear').hidden=!(c.value||l.value||q.value);
    document.querySelectorAll('.side [data-c],.side [data-l]').forEach(function(a){a.classList.toggle('on',!!(a.dataset.c?a.dataset.c===c.value:a.dataset.l===l.value))});
    if(push){var p=new URLSearchParams();if(q.value)p.set('q',q.value);if(c.value)p.set('c',c.value);if(l.value)p.set('l',l.value);if(k!=='rank')p.set('s',k);history.replaceState(null,'',location.pathname+(p.toString()?'?'+p:''))}
  }
  var p=new URLSearchParams(location.search);
  q.value=p.get('q')||'';[[c,'c'],[l,'l'],[s,'s']].forEach(function(x){var v=p.get(x[1]);if(v&&[].some.call(x[0].options,function(o){return o.value===v}))x[0].value=v});
  $('find').addEventListener('input',function(){run(true)});
  $('find').addEventListener('submit',function(e){e.preventDefault()});
  $('clear').onclick=function(){q.value=c.value=l.value='';run(true);q.focus()};
  run(false);
})();
