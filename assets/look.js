/* 明るい・暗いの切り替え。既定は明るい表示。数学・物理・化学の単元ページと同じ look-theme を使う（この端末の中だけの設定） */
(function(){
  var R=document.documentElement,K='look-theme';
  try{if(localStorage.getItem(K)==='dark')R.dataset.theme='dark'}catch(e){}
  document.addEventListener('DOMContentLoaded',function(){
    var tools=document.querySelector('.bar .tools'),box=tools||document.querySelector('.look-here')||document.querySelector('.site-footer ul,.site-footer nav')||document.querySelector('footer');
    if(!box)return;
    var b=document.createElement('button');b.type='button';b.className=tools?'tb wide':'look-th';
    function name(){b.textContent=R.dataset.theme==='dark'?'明るい表示':'暗い表示'}
    name();
    b.onclick=function(){if(R.dataset.theme==='dark')delete R.dataset.theme;else R.dataset.theme='dark';name();
      try{localStorage.setItem(K,R.dataset.theme||'light')}catch(e){}};
    if(box.tagName==='UL'){var li=document.createElement('li');li.append(b);box.append(li)}else box.append(b);
  });
})();
