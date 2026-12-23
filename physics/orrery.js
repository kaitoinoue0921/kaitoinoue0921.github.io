// 小さな玉を、周期の2乗が半径の3乗に比例する速さで回す。動きを減らす設定のときは止めたまま
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var L=[].map.call(document.querySelectorAll('.bead'),function(b){var s=b.closest('svg'),c=s.dataset.c.split(',').map(Number),r0=+s.querySelector('.bead').dataset.rx,r=+b.dataset.rx;return{b:b,s:s,c:c,r:r,t:b.dataset.t0*Math.PI/180,w:-2*Math.PI/(24*Math.pow(r/r0,1.5))}}),z=null;
function f(t){if(z!==null){var d=Math.min(.1,(t-z)/1000);L.forEach(function(o){if(!o.s.clientWidth&&!o.s.getBoundingClientRect().width)return;o.t+=o.w*d;o.b.setAttribute('cx',o.c[0]+o.r*Math.cos(o.t));o.b.setAttribute('cy',o.c[1]+o.r*o.c[2]*Math.sin(o.t))})}z=t;requestAnimationFrame(f)}
requestAnimationFrame(f)})();
