/* /juken/sync/ の画面。送り受けの本体は /assets/marks.js */
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},M=window.Marks,want='';
var WHY={net:'通信できませんでした。電波を確かめて、もう一度押してください。',none:'この合言葉の印は見つかりません。文字の間違いか、預けた印が消されています。',busy:'いま新しい合言葉を出せません。時間をおいて、もう一度押してください。',full:'預けられる量を超えました。'};
function say(t,ng){$('msg').textContent=t||'';$('msg').classList.toggle('ng',!!ng)}
function fail(e){var s=M.state();if(s&&s.err==='none'&&e.message==='none'&&!want){draw();return}say(WHY[e.message]||'うまくいきませんでした。もう一度押してください。',1)}
function busy(b,p){b.disabled=true;return p.catch(fail).then(function(){b.disabled=false})}
function when(t){var d=new Date(t),n=new Date();return (d.toDateString()===n.toDateString()?'今日 ':(d.getMonth()+1)+'月'+d.getDate()+'日 ')+d.getHours()+':'+('0'+d.getMinutes()).slice(-2)}
function draw(){var s=M.state(),n=M.count();[].forEach.call(document.querySelectorAll('.n'),function(e){e.textContent=n});
  $('off').hidden=!!s||!!want;$('ask').hidden=!want;$('on').hidden=!s||!!want;$('end').hidden=$('endn').hidden=!s||!!want;
  if(s&&!want){$('code').textContent=M.show(s.code);$('at').textContent=s.at?'最後にそろえた時刻：'+when(s.at)+'（この端末の印 '+n+'件）':'';
    var q=QR(location.origin+'/juken/sync/#'+s.code);$('qr').setAttribute('viewBox','0 0 '+q.size+' '+q.size);$('qr').innerHTML='<path fill="#000" d="'+q.path+'"/>';
    if(s.err==='none')say('預けた印が、ほかの端末から消されています。続けるには「この端末をはずす」を押して、合言葉を出し直してください。',1)}}
function ask(t){var c=M.valid(t);if(!c){say('合言葉は12文字です。0・1・I・O は使っていません。',1);return Promise.resolve()}
  var s=M.state();if(s&&s.code===c&&!s.err){want='';say('この端末は、もうつながっています。');draw();return Promise.resolve()}
  return M.peek(c).then(function(n){want=c;$('ac').textContent=M.show(c);$('an').textContent=n;say(s?'つなぐと、この端末のいまの合言葉（'+M.show(s.code)+'）からは外れます。':'');draw();$('join').focus()})}
$('make').onclick=function(){busy(this,M.create().then(function(){say('印を預けました。もう1台でQRコードを読んでください。');draw()}))};
$('f').onsubmit=function(e){e.preventDefault();busy(this.querySelector('button'),ask($('c').value))};
$('join').onclick=function(){var c=want;busy(this,M.join(c).then(function(r){want='';say('つながりました。ほかの端末の印を '+(r?r.got:0)+'件 受け取りました。');draw()},function(e){draw();throw e}))};
$('no').onclick=function(){want='';say('');draw()};
$('now').onclick=function(){busy(this,M.sync().then(function(r){if(r)say(r.sent||r.got?'そろえました。送った印 '+r.sent+'件、受け取った印 '+r.got+'件。':'もうそろっています。');draw()}).catch(function(e){draw();throw e}))};
$('copy').onclick=function(){var s=M.state();navigator.clipboard.writeText(M.show(s.code)).then(function(){say('合言葉をコピーしました。')},function(){say('コピーできませんでした。画面の文字を控えてください。',1)})};
$('leave').onclick=function(){M.leave();say('この端末をはずしました。預けた印と、この端末の中の印は残っています。');draw()};
$('del').onclick=function(){var b=this;if(!b.dataset.ok){b.dataset.ok='1';b.textContent='もう一度押すと消えます';setTimeout(function(){delete b.dataset.ok;b.textContent='預けた印を消す'},5000);return}
  busy(b,M.remove().then(function(){say('預けた印を消しました。端末の中の印は残っています。');draw()}))};
var h=location.hash.slice(1);if(h)history.replaceState(null,'',location.pathname);
draw();if(h)ask(h).catch(fail);else{var s=M.state();if(s&&!s.err)M.sync().then(draw,function(e){draw();fail(e)})}
addEventListener('hashchange',function(){var h=location.hash.slice(1);if(h){history.replaceState(null,'',location.pathname);ask(h).catch(fail)}});
})();
