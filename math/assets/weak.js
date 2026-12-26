// 「もう一度やる所」：ほかの教材で「詰まった」「わからない」とした記録と、章に付けた「苦手」の印を集める。
// 記録はこの端末の中だけ。読む所 … 解法ガイド juken-guide:review:v1:（result が retry）、化学の図鑑 chem-atlas-review-43（grade が 2 未満）
(function(){var sub=document.body.dataset.subject||'math',box=document.getElementById('weak'),L=JSON.parse(document.getElementById('weak-data').textContent),rec=Rec(sub),items=null;
if(!box)return;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}}
var ccs=[].slice.call(document.querySelectorAll('.cc'));
ccs.forEach(function(c){var ch=c.querySelector('.ct').dataset.ch,b=el('button','wk','苦手');b.type='button';b.setAttribute('aria-label',c.querySelector('h4 a').lastChild.textContent+'を苦手にする');
  b.addEventListener('click',function(){rec.reload();var d=rec.get();d.weak=d.weak||{};if(d.weak[ch])delete d.weak[ch];else d.weak[ch]=Date.now();rec.save();draw()});c.querySelector('h4').appendChild(b)});
function found(){var F={};ccs.forEach(function(c){var ch=c.querySelector('.ct').dataset.ch,a=[];
  (L[ch]||[]).forEach(function(x){if(read('juken-guide:review:v1:'+x[0]).result==='retry')a.push(['/juken/guide/'+sub+'/'+x[0]+'/','例題：'+x[1]])});var u=read(sub+'-unit-v1')[ch]||{},k=Object.keys(u).filter(function(i){return i.slice(0,2)!=='g:'&&u[i][0]==='ng'}).length;if(k)a.unshift(['/'+sub+'/'+ch+'/#again','単元のページ：もう一度 '+k+'問']);F[ch]=a});
  if(items){var m=read('chem-atlas-review-43');Object.keys(items).forEach(function(ch){items[ch].forEach(function(x){var n=x[2].filter(function(k){return m[k]&&m[k].grade<2}).length;if(n&&F[ch])F[ch].push(['/chem-lab/atlas/#i='+x[0],'図鑑：'+x[1]+(n>1?'（'+n+'問）':'')])})})}
  return F}
function draw(){var F=found(),w=rec.get().weak||{},ul=el('ul'),n=0;
  ccs.forEach(function(c){var ch=c.querySelector('.ct').dataset.ch,a=F[ch],on=!!w[ch],b=c.querySelector('.wk');b.setAttribute('aria-pressed',on);if(!on&&!a.length)return;n++;
    var li=el('li'),h=el('a','wn',c.querySelector('h4 a').lastChild.textContent);h.href='#u-'+ch;li.appendChild(h);if(on)li.appendChild(el('span','wt','苦手の印'));
    a.slice(0,6).forEach(function(x){var e=el('a','',x[1]);e.href=x[0];li.appendChild(e)});if(a.length>6)li.appendChild(el('span','wt','ほか'+(a.length-6)+'件'));ul.appendChild(li)});
  var p=box.querySelector('.wb');p.textContent='';p.appendChild(n?ul:el('p','own',box.dataset.empty))}
function load(){rec.reload();if(sub==='chemistry'&&!items&&Object.keys(read('chem-atlas-review-43')).length)fetch('items.json').then(function(r){return r.json()}).then(function(j){items=j;draw()}).catch(function(){});draw()}
load();addEventListener('storage',load);addEventListener('pageshow',function(e){if(e.persisted)load()});
})();
