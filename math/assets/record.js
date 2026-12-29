// 覚えた式と周回の記録（この端末の中に保存）。扉と公式一覧の両方で使う
window.Rec=function(subject){
  var key='sci-sheet-v1-'+subject,d;
  function load(){try{d=JSON.parse(localStorage.getItem(key))||{}}catch(e){d={}}d.done=d.done||{};d.laps=d.laps||{};d.set=d.set||{};return d}
  load();
  function save(){try{localStorage.setItem(key,JSON.stringify(d))}catch(e){}}
  return{get:function(){return d},reload:load,save:save,
    toggle:function(id){load();if(d.done[id])delete d.done[id];else d.done[id]=Date.now();save();return !!d.done[id]},
    lap:function(ch){load();(d.laps[ch]=d.laps[ch]||[]).push(Date.now());save();return d.laps[ch].length},
    unlap:function(ch){load();(d.laps[ch]||[]).pop();save();return (d.laps[ch]||[]).length},
    laps:function(ch){return (d.laps[ch]||[]).length}};
};
// 「正」の字で数える
window.Tally=function(n){var S=['M3 3.5H21','M12 3.5V21','M12 11.5H19.5','M6 10.5V21','M2 21H22'],o='',k=Math.max(1,Math.ceil(n/5));
  for(var i=0;i<k;i++){o+='<svg viewBox="0 0 24 24" aria-hidden="true">';for(var j=0;j<5;j++)o+='<path '+(i*5+j<n?'':'class="off" ')+'d="'+S[j]+'"/>';o+='</svg>'}return o};
/* 合言葉を設定した端末だけ、印をほかの端末とそろえる（/juken/sync/） */
(function(){try{if(/^http/.test(location.protocol)&&localStorage.getItem('marks-sync:v1')){var s=document.createElement('script');s.src='/assets/marks.js';document.head.appendChild(s)}}catch(e){}})();
