(function(){var s=[].slice.call(document.querySelectorAll('.sp')),i=0,p=document.getElementById('prev'),n=document.getElementById('next'),g=document.getElementById('pg');
function go(k,keep){i=Math.max(0,Math.min(s.length-1,k));s.forEach(function(e,j){e.hidden=j!==i});p.disabled=!i;n.disabled=i===s.length-1;g.textContent=(i+1)+'／'+s.length;s[i].querySelector('.tx').scrollTop=0;if(!keep){scrollTo(0,0);history.replaceState(null,'','#'+(i+1))}}
p.onclick=function(){go(i-1)};n.onclick=function(){go(i+1)};
addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
var x=null,y;document.querySelector('main').addEventListener('touchstart',function(e){x=e.touches.length===1?e.touches[0].clientX:null;y=e.touches[0].clientY},{passive:true});
document.querySelector('main').addEventListener('touchend',function(e){if(x===null)return;var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>60&&Math.abs(dx)>2.2*Math.abs(dy))go(i+(dx<0?1:-1));x=null},{passive:true});
document.querySelectorAll('.eyes button').forEach(function(b){b.onclick=function(){var q=b.closest('.sp');q.dataset.now=b.dataset.v;q.querySelectorAll('.eyes button').forEach(function(o){o.setAttribute('aria-pressed',o===b)})}});
addEventListener('hashchange',function(){go((parseInt(location.hash.slice(1))||1)-1,true)});go((parseInt(location.hash.slice(1))||1)-1,true)})();
