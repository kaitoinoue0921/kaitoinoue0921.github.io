(function(){var rec=Rec(document.body.dataset.subject||'math'),q=function(s){return [].slice.call(document.querySelectorAll(s))};
fetchIds();
function fetchIds(){var d=rec.get(),done=d.done,ids={};
  // 目録のリンクから、章ごとの項目を集める
  q('.cc').forEach(function(c){var ch=c.querySelector('.ct').dataset.ch;ids[ch]=[].map.call(c.querySelectorAll('p:not(.rel) a'),function(a){return a.hash.slice(1)})});
  var best=null,any=false;
  Object.keys(ids).forEach(function(ch){var n=ids[ch].filter(function(i){return done[i]}).length,t=ids[ch].length,l=rec.laps(ch),r=n/t;any=any||n||l;
    q('.st[data-ch="'+ch+'"]').forEach(function(s){s.classList.toggle('lit',r>0);var big=!!s.closest('.wide'),k=big?1:.62;var co=s.querySelector('.co');if(co.dataset.r){co.style.setProperty('--r',Math.round(30+r*70)+'%');return}co.setAttribute('r',(big?6:4)+r*(big?4:2.6));var ry=s.querySelector('.ry');ry.setAttribute('transform',ry.getAttribute('transform').replace(/scale\([^)]*\)/,'scale('+(k*(.55+r*.95)).toFixed(2)+')'))});
    var e=document.querySelector('.ct[data-ch="'+ch+'"]');e.textContent=(n?'覚えた'+n+'／':'')+t+'項目'+(l?'・'+l+'周':'');
    if(!best||l<best.l||(l===best.l&&best.r===1&&r<1))best={ch:ch,l:l,r:r}});
  q('.cl').forEach(function(p){p.classList.toggle('on',rec.laps(p.dataset.a)>0&&rec.laps(p.dataset.b)>0)});
  if(best)q('.nx').forEach(function(a){var l=document.querySelector('.ct[data-ch="'+best.ch+'"]').parentNode.querySelector('a'),h=l.lastChild.textContent;a.setAttribute('href',l.getAttribute('href'));a.querySelector('.nn').textContent=h;a.querySelector('.nk').textContent=(any?'つぎの':'はじめの')+(document.body.dataset.unit||'星')+'　'})}
addEventListener('storage',function(){rec.reload();fetchIds()});addEventListener('pageshow',function(e){if(e.persisted){rec.reload();fetchIds()}});
// 星に触れたとき、前提の単元と次に進む単元を線でつなぐ
q('.plate').forEach(function(pl){var S=[].slice.call(pl.querySelectorAll('.st')),R=[].slice.call(pl.querySelectorAll('.rt'));if(!R.length||!document.querySelector('.rel'))return;
  function on(ch){var P={},N={};R.forEach(function(r){var a=r.dataset.a,b=r.dataset.b;r.classList.toggle('pre',b===ch);r.classList.toggle('nxt',a===ch);if(b===ch)P[a]=1;if(a===ch)N[b]=1});
    S.forEach(function(s){var c=s.dataset.ch;s.classList.toggle('me',c===ch);s.classList.toggle('pre',!!P[c]);s.classList.toggle('nxt',!!N[c])});pl.classList.toggle('sel',!!ch)}
  S.forEach(function(s){s.addEventListener('mouseenter',function(){on(s.dataset.ch)});s.addEventListener('mouseleave',function(){on('')});s.addEventListener('focus',function(){on(s.dataset.ch)});s.addEventListener('blur',function(){on('')})})});
})();
