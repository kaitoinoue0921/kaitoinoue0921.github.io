(function(){
  // 解けた印（この端末の中だけに残る）
  var rec=Rec('math-log2022'),all=function(s,e){return [].slice.call((e||document).querySelectorAll(s))},sp=all('.sp');
  function paint(){var d=rec.get().done;all('.q').forEach(function(q){q.querySelector('.ck').setAttribute('aria-checked',!!d[q.id])});
    all('[data-step]').forEach(function(a){var q=all('.q',sp[a.dataset.step-1]);a.classList.toggle('ok',q.length>0&&q.every(function(e){return d[e.id]}))})}
  document.addEventListener('click',function(e){var c=e.target.closest('.ck');if(c){rec.toggle(c.closest('.q').id);paint()}});
  addEventListener('storage',function(){rec.reload();paint()});addEventListener('hashchange',function(){scrollTo(0,0)});paint();
  // 底 a と b を動かす図
  var g=document.getElementById('lab'),r=document.querySelector('.lab input'),say=document.querySelector('.say'),a=2,b=4;
  var X=function(v){return 44+v*78},M='−',near=function(x,y){return Math.abs(x-y)<1e-6};
  var f=function(v){var s=Math.abs(v)<.005?'0':(Math.abs(v)>=99.5?'100以上':(+Math.abs(v).toFixed(2)).toString());return(v<0&&s!=='0'?M:'')+s};
  var nm=function(v){return near(v,1/3)?'1/3':near(v,.5)?'1/2':String(+v.toFixed(2))};
  var t=function(x,y,s,c){return '<text class="'+(c||'')+'" x="'+x+'" y="'+y+'">'+s+'</text>'},it=function(s){return '<tspan class="it">'+s+'</tspan>'},sb=function(s){return '<tspan class="sb" dy="5">'+s+'</tspan><tspan dy="-5"> </tspan>'};
  function draw(){var inv=1/a,lo=Math.min(a,inv),hi=Math.max(a,inv),seg=a>1?[[lo,1],[hi,5.12]]:[[0,lo],[1,hi]],y=170,o='';
    o+=t(240,46,it('a')+' ＝ '+nm(a)+' のとき','b')+'<path d="M'+X(0)+' '+y+'H452"/><path d="M443 '+(y-5)+'L453 '+y+'L443 '+(y+5)+'"/>';
    seg.forEach(function(s){o+='<path class="h3" d="M'+X(s[0])+' '+y+'H'+X(s[1])+'"/>'});
    [[0,'0'],[lo,a<1?it('a'):'1/'+it('a')],[1,'1'],[hi,a<1?'1/'+it('a'):it('a')]].forEach(function(p,k){o+='<circle class="fb" cx="'+X(p[0])+'" cy="'+y+'" r="5"/>'+t(X(p[0]),y+(k===1?52:30),p[1],'n')+(k===1?'<path class="d" d="M'+X(p[0])+' '+(y+8)+'V'+(y+36)+'"/>':'')});
    o+=t(240,92,'金色は、log'+sb(it('a'))+it('b')+' のほうが大きいところ','au');
    var one=near(b,1),u=Math.log(b)/Math.log(a),v=1/u,win=one?0:near(u,v)?0:u>v?1:-1;
    o+='<path class="h" d="M'+X(b)+' '+(y-6)+'V'+(y-28)+'"/><circle class="'+(win>0?'f':'fw')+'" cx="'+X(b)+'" cy="'+y+'" r="7"/>'+t(X(b),y-36,it('b'),'n');
    var cx=270,s=function(q){return Math.max(-4,Math.min(4,q))*40};
    o+='<path class="t" d="M'+cx+' 262V402"/>'+t(cx,424,'0','n dim');
    [[u,'log'+sb(it('a'))+it('b'),296,win>0],[v,'log'+sb(it('b'))+it('a'),362,win<0]].forEach(function(q){o+=t(20,q[2]+6,q[1],'b st');if(one)return;var w=s(q[0]);o+='<rect class="bar'+(q[3]?' on':'')+'" x="'+(w<0?cx+w:cx)+'" y="'+(q[2]-15)+'" width="'+Math.abs(w)+'" height="30"/>';var far=Math.abs(w)>110;o+='<text class="n '+(w<0?(far?'st':'en'):(far?'en':'st'))+'" x="'+(far?(w<0?cx+8:cx-8):(w<0?cx+w-8:cx+w+8))+'" y="'+(q[2]+6)+'">'+f(q[0])+'</text>'});
    g.innerHTML=o;
    var L='log<sub>a</sub> b',R='log<sub>b</sub> a';say.innerHTML='b＝'+nm(b)+'：'+(one?'b は 1 以外の数なので、ここは考えない。':L+'＝'+f(u)+'、'+R+'＝'+f(v)+'。'+(win>0?L+' のほうが大きい。':win<0?R+' のほうが大きい。':'2つは等しい。'));
    all('.pick button').forEach(function(p){p.setAttribute('aria-pressed',near(+p.dataset.a,a))})}
  all('.pick button').forEach(function(p){p.onclick=function(){a=+p.dataset.a;draw()}});r.oninput=function(){b=+r.value;draw()};
  ['keydown','touchstart','touchend'].forEach(function(n){r.addEventListener(n,function(e){e.stopPropagation()},{passive:true})});b=+r.value;draw();
})();
