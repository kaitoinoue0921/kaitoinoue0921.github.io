// スマホの目次（引き出し）
(function(){
  var R=document.documentElement,m=document.getElementById('menu'),s=document.getElementById('side'),v=document.getElementById('veil'),w=document.querySelector('.wrap');
  function set(o){R.classList.toggle('open',o);m.setAttribute('aria-expanded',o);v.hidden=!o;w.inert=o;if(o)s.querySelector('a').focus();}
  m.onclick=function(){set(!R.classList.contains('open'))};
  v.onclick=function(){set(false)};
  s.addEventListener('click',function(e){if(e.target.closest('a')&&R.classList.contains('open'))set(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&R.classList.contains('open')){set(false);m.focus()}});
  matchMedia('(min-width:1000px)').addEventListener('change',function(e){if(e.matches)set(false)});
})();
